## 5.1 Which member of the model is closest to the truth?

Chapter 3 described a statistical experiment by a model $\big(E, (\mathbb{P}_\theta)_{\theta \in \Theta}\big)$: a sample space $E$ and a list of candidate distributions, one for each value of the parameter. If the model is well specified, one particular value, which from now on we write $\theta^\ast$ ("theta star"), produced the data: $X_1, \ldots, X_n$ are independent and identically distributed (i.i.d.) with distribution $\mathbb{P}_{\theta^\ast}$. Chapters 3 and 4 judged estimators that someone had already proposed. They never said where a good estimator comes from. For the Bernoulli and Poisson models the sample mean $\bar X_n$ was the obvious choice, but what is the obvious choice for a Pareto model, a Weibull model, or a model with several parameters at once? We need a *recipe*.

The course starts from a simple observation. The number $\theta^\ast$ is rarely interesting for its own sake. We want it because it tells us the distribution $\mathbb{P}_{\theta^\ast}$, and the distribution is what lets us compute probabilities: the chance that a server receives more than 10 requests in a second, that a bridge cable fails under a given load, that a drug works on a patient. So the real goal is to produce an estimator $\hat\theta$ for which the fitted distribution $\mathbb{P}_{\hat\theta}$ is *close* to the true distribution $\mathbb{P}_{\theta^\ast}$. In the slides of Lecture 3 this goal is written as: $|\mathbb{P}_{\hat\theta}(A) - \mathbb{P}_{\theta^\ast}(A)|$ should be small for every event $A$.

That sentence contains a whole programme:

- define a *distance* between probability distributions, so that "close" has a meaning (Section 5.2, total variation);
- notice that this distance cannot be estimated from data, and replace it by a cousin that can, the *Kullback–Leibler divergence* (Section 5.3);
- estimate the divergence from the truth to each candidate by an average, and minimize the estimate; the result is the **maximum likelihood estimator** (Sections 5.4 to 5.7);
- learn to carry out the minimization, by calculus when it works and by other arguments when it does not (Sections 5.6 and 5.8);
- prove that the recipe works: with more and more data the estimator approaches $\theta^\ast$ (Section 5.9).

Maximum likelihood is the most widely used estimation method in statistics. Logistic regression, the fitting of almost every probabilistic model in machine learning, the estimation of mutation rates in genetics and of failure rates in reliability engineering all use it. In the lecture, after all the machinery of divergences and optimization, Rigollet is pleased to see the recipe hand back the familiar averages for the familiar models. The same recipe also produces answers for models where no average suggests itself, as Section 5.8 and the exercises show.

## 5.2 Total variation distance

### Closeness of probabilities, event by event

Suppose a weather service and a betting company each publish a probability model for tomorrow's rainfall. When should we say that the two models "agree"? A strong answer is: whatever question you ask, whether "will it rain more than 5 mm?", "will it rain between 2 and 3 mm?" or any other event, the two models give nearly the same probability. The worst disagreement over all possible questions measures how far apart the models are.

> **Definition 5.1 (total variation distance)**
>
> The **total variation distance** between two probability distributions $\mathbb{P}$ and $\mathbb{Q}$ on the same sample space $E$ is the largest difference between the probabilities they assign to one event:
>
> $\mathrm{TV}(\mathbb{P}, \mathbb{Q}) = \max_{A \subset E} \big|\mathbb{P}(A) - \mathbb{Q}(A)\big|$.

Here $A$ runs over all events, that is, all subsets of $E$ to which probabilities can be assigned. (For continuous sample spaces this means the measurable subsets; nothing in this chapter depends on that technicality. The maximum is attained, as Theorem 5.1 shows, so we may write max rather than sup.) The notation $\mathrm{TV}(\mathbb{P}_\theta, \mathbb{P}_{\theta'})$ compares two members of a model.

The meaning is concrete. In the lecture Rigollet takes a bound $\mathrm{TV}(\mathbb{P}_{\hat\theta}, \mathbb{P}_{\theta^\ast}) \le 0.01$. Then every probability computed with the fitted model lies within $0.01$ of the probability we really wanted, simultaneously for every event: $\mathbb{P}_{\hat\theta}(A) \in [\mathbb{P}_{\theta^\ast}(A) - 0.01, \mathbb{P}_{\theta^\ast}(A) + 0.01]$. Rigollet stresses that this is not a confidence interval; it is a guaranteed error bound on every computation at once, and it holds *for all* $A$ at the same time because of the maximum.

The definition is also, as the lecture admits, hard to use directly. There are infinitely many events, far more than there are intervals, and nobody can search through all of them. The next theorem replaces the search by a formula.

### A formula you can compute: half the distance between the pmfs

When $E$ is **discrete** (finite or countable, as for Bernoulli, binomial and Poisson variables), a distribution is described by its **probability mass function** (pmf) $p(x) = \mathbb{P}(X = x)$, with $p(x) \ge 0$ and $\sum_{x \in E} p(x) = 1$. When $E$ is **continuous** and the distribution has a **density** $f$, probabilities are areas: $\mathbb{P}(X \in A) = \int_A f(x)\,dx$, with $f \ge 0$ and $\int_E f(x)\,dx = 1$. The lecture repeats a rule that holds throughout the chapter: whatever is a sum for pmfs becomes an integral for densities.

> **Theorem 5.1 (total variation in terms of pmfs or densities)**
>
> If $\mathbb{P}$ and $\mathbb{Q}$ have pmfs $p$ and $q$ on a discrete space $E$, then $\mathrm{TV}(\mathbb{P}, \mathbb{Q}) = \tfrac12 \sum_{x \in E} |p(x) - q(x)|$. If they have densities $f$ and $g$, then $\mathrm{TV}(\mathbb{P}, \mathbb{Q}) = \tfrac12 \int_E |f(x) - g(x)|\,dx$. In both cases the maximum in Definition 5.1 is attained at the event $A^\ast = \{x : p(x) > q(x)\}$ (respectively $\{x : f(x) > g(x)\}$), where $\mathrm{TV}(\mathbb{P}, \mathbb{Q}) = \mathbb{P}(A^\ast) - \mathbb{Q}(A^\ast)$.

**Proof.** We follow the argument Rigollet gives on the board, for densities; for pmfs replace every integral by a sum. Write $\delta(x) = f(x) - g(x)$ and $A^\ast = \{x : \delta(x) > 0\}$; its complement $(A^\ast)^c$ is the set where $\delta(x) \le 0$.

*Step 1: split the absolute value.* On $A^\ast$, $|\delta| = \delta$; on the complement, $|\delta| = -\delta$. Hence

$$
\frac12 \int_E |f - g| = \frac12 \int_{A^\ast} (f - g) + \frac12 \int_{(A^\ast)^c} (g - f) .
$$

*Step 2: the two pieces are equal.* Both densities integrate to 1, so $\int_E (f - g) = 1 - 1 = 0$. Splitting this integral over $A^\ast$ and its complement gives $\int_{A^\ast}(f - g) + \int_{(A^\ast)^c}(f - g) = 0$, that is, $\int_{(A^\ast)^c}(g - f) = \int_{A^\ast}(f - g)$. Substituting into Step 1,

$$
\frac12 \int_E |f - g| = \int_{A^\ast} (f - g) = \mathbb{P}(A^\ast) - \mathbb{Q}(A^\ast) .
$$

This number is non-negative, because the integrand is positive on $A^\ast$. Since $A^\ast$ is one particular event, it is at most the maximum over all events: $\tfrac12 \int |f - g| \le \max_A |\mathbb{P}(A) - \mathbb{Q}(A)|$.

*Step 3: no event does better than $A^\ast$.* Take any event $A$. Then $\mathbb{P}(A) - \mathbb{Q}(A) = \int_A \delta$. Remove from $A$ the points where $\delta \le 0$ and add the points of $A^\ast$ that $A$ is missing: the first change removes non-positive contributions and the second adds positive ones, so neither can decrease the integral. Formally, $\int_A \delta = \int_{A \cap A^\ast} \delta + \int_{A \setminus A^\ast} \delta \le \int_{A \cap A^\ast} \delta \le \int_{A^\ast} \delta$. So $\mathbb{P}(A) - \mathbb{Q}(A) \le \mathbb{P}(A^\ast) - \mathbb{Q}(A^\ast)$. The same argument with the roles of $f$ and $g$ exchanged gives $\mathbb{Q}(A) - \mathbb{P}(A) \le \mathbb{Q}(B^\ast) - \mathbb{P}(B^\ast)$ with $B^\ast = \{g > f\}$, and by Step 2 (with $f$ and $g$ exchanged) the right-hand side is the same number $\tfrac12\int|f - g|$. Therefore $|\mathbb{P}(A) - \mathbb{Q}(A)| \le \tfrac12 \int |f - g|$ for every $A$, so the maximum is at most $\tfrac12\int|f - g|$.

Steps 2 and 3 give the two inequalities, so the maximum equals $\tfrac12 \int |f - g|$ and is attained at $A^\ast$. ∎

The factor $\tfrac12$ is there only to make the two definitions agree. Geometrically, $\int |f - g|$ is the area *between* the two density curves; Step 2 says that this area splits into two equal halves, the part where $f$ is above $g$ and the part where $g$ is above $f$. The total variation is one of those halves.

> **Worked example 5.1: total variation on three points, by brute force and by formula**
>
> Let $E = \{0, 1, 2\}$, with $p = (0.5, 0.3, 0.2)$ and $q = (0.2, 0.5, 0.3)$, listing the values at $0, 1, 2$.
>
> Formula: $\tfrac12\big(|0.5 - 0.2| + |0.3 - 0.5| + |0.2 - 0.3|\big) = \tfrac12(0.3 + 0.2 + 0.1) = 0.3$.
>
> Brute force: $E$ has $2^3 = 8$ subsets. The differences $\mathbb{P}(A) - \mathbb{Q}(A)$ are: $\emptyset$: $0$; $\{0\}$: $0.3$; $\{1\}$: $-0.2$; $\{2\}$: $-0.1$; $\{0, 1\}$: $0.1$; $\{0, 2\}$: $0.2$; $\{1, 2\}$: $-0.3$; $E$: $0$. The largest absolute value is $0.3$, attained at $A^\ast = \{0\}$, the set where $p > q$, and also at its complement $\{1, 2\}$, where $q \ge p$.
>
> Check of Step 2: the positive parts of $p - q$ add up to $0.3$ and the negative parts to $-0.2 - 0.1 = -0.3$. They cancel, as they must, since both pmfs sum to 1.

For three points the brute force takes eight lines; for 30 points it would take more than a billion. The formula takes 30 subtractions.

> **Worked example 5.2: two exponential distributions**
>
> Let $\mathbb{P} = \mathrm{Exp}(1)$ with density $f(x) = e^{-x}$ and $\mathbb{Q} = \mathrm{Exp}(2)$ with density $g(x) = 2e^{-2x}$, both on $E = [0, \infty)$.
>
> Where is $f > g$? We need $e^{-x} > 2e^{-2x}$. Multiply both sides by the positive number $e^{2x}$: $e^{x} > 2$, that is, $x > \log 2 \approx 0.693$. (Throughout this book $\log$ is the natural logarithm.) So $A^\ast = (\log 2, \infty)$.
>
> By Theorem 5.1, $\mathrm{TV} = \mathbb{P}(X > \log 2) - \mathbb{Q}(X > \log 2) = e^{-\log 2} - e^{-2\log 2} = \tfrac12 - \tfrac14 = \tfrac14$.
>
> Reading: whatever question you ask about one waiting time, the two models never disagree by more than 25 percentage points, and they disagree by exactly that much on the question "is the waiting time longer than $\log 2$?".

> **Worked example 5.3: two Gaussians that differ only in their mean**
>
> Let $\mathbb{P} = \mathcal{N}(0, 1)$ and $\mathbb{Q} = \mathcal{N}(\theta, 1)$ with $\theta > 0$. The densities are $\varphi(x)$ and $\varphi(x - \theta)$, where $\varphi(x) = e^{-x^2/2}/\sqrt{2\pi}$. Since $\varphi(x) > \varphi(x - \theta)$ exactly when $x^2 < (x - \theta)^2$, that is $0 < -2x\theta + \theta^2$, the set where the first density is above the second is $A^\ast = (-\infty, \theta/2)$: the left of the midpoint between the two means, as symmetry suggests.
>
> With $\Phi$ the standard normal cdf, $\mathbb{P}(A^\ast) = \Phi(\theta/2)$ and $\mathbb{Q}(A^\ast) = \Phi(\theta/2 - \theta) = \Phi(-\theta/2) = 1 - \Phi(\theta/2)$. Hence $\mathrm{TV}\big(\mathcal{N}(0, 1), \mathcal{N}(\theta, 1)\big) = 2\Phi(\theta/2) - 1$.
>
> Numbers: $\theta = 0.5$ gives $2\Phi(0.25) - 1 \approx 0.1974$; $\theta = 1$ gives $2\Phi(0.5) - 1 \approx 0.3829$; $\theta = 2$ gives $2\Phi(1) - 1 \approx 0.6827$; $\theta = 3$ gives $\approx 0.8664$. The distance approaches 1 as the bells separate, and it is never larger than 1.

Here we were lucky: equal variances made $A^\ast$ a half-line. In the lecture Rigollet challenges the class to compute the total variation between two general Gaussians and to stop after six minutes; with unequal variances the curves cross twice and the answer still has to be read off with $\Phi$ at awkward points (Exercise 7 asks only for the KL divergence for that reason). The figure below shows the example with $\theta = 1$.

<!-- visual:f5-1 -->

Look at the two shaded regions in the left panel. Their areas are equal, each is $0.3829$, and each one is the total variation. The right panel shows Worked example 5.1 as bars, with the excess of $p$ over $q$ at the point 0 equal to the deficit at points 1 and 2.

### Total variation is a distance

> **Theorem 5.2 (properties of total variation)**
>
> For distributions $\mathbb{P}$, $\mathbb{Q}$, $\mathbb{R}$ on the same space:
>
> 1. $\mathrm{TV}(\mathbb{P}, \mathbb{Q}) = \mathrm{TV}(\mathbb{Q}, \mathbb{P})$ (symmetric);
> 2. $0 \le \mathrm{TV}(\mathbb{P}, \mathbb{Q}) \le 1$ (non-negative and bounded);
> 3. $\mathrm{TV}(\mathbb{P}, \mathbb{Q}) = 0$ if and only if $\mathbb{P} = \mathbb{Q}$ (definite);
> 4. $\mathrm{TV}(\mathbb{P}, \mathbb{Q}) \le \mathrm{TV}(\mathbb{P}, \mathbb{R}) + \mathrm{TV}(\mathbb{R}, \mathbb{Q})$ (triangle inequality).

**Proof.** (1) $|\mathbb{P}(A) - \mathbb{Q}(A)| = |\mathbb{Q}(A) - \mathbb{P}(A)|$ for every $A$, so the maxima agree. (2) An absolute value is non-negative, and both probabilities lie in $[0, 1]$, so their difference lies in $[-1, 1]$. (3) The lecture gives two arguments and prefers the second. A maximum of non-negative numbers is zero only if every number is zero, so $\mathbb{P}(A) = \mathbb{Q}(A)$ for every event $A$, which is exactly what $\mathbb{P} = \mathbb{Q}$ means; conversely, $\mathbb{P} = \mathbb{Q}$ makes every difference 0. (The first argument, that $\int |f - g| = 0$ forces $f = g$, needs the qualifier "except on a set of zero length", which is why the event-based proof is cleaner.) (4) For every $A$, the triangle inequality for real numbers gives $|\mathbb{P}(A) - \mathbb{Q}(A)| \le |\mathbb{P}(A) - \mathbb{R}(A)| + |\mathbb{R}(A) - \mathbb{Q}(A)| \le \mathrm{TV}(\mathbb{P}, \mathbb{R}) + \mathrm{TV}(\mathbb{R}, \mathbb{Q})$. The right-hand side does not depend on $A$, so we may take the maximum over $A$ on the left. ∎

These four properties are exactly the axioms of a distance (a *metric*) in mathematics, which is why the lecture concludes that total variation is a distance between probability distributions. Property 2 can be sharpened: $\mathrm{TV} = 1$ exactly when there is an event $A$ with $\mathbb{P}(A) = 1$ and $\mathbb{Q}(A) = 0$, that is, when the two distributions live on disjoint sets.

### An estimation strategy that stalls

Now return to statistics. Consider the function $\theta \mapsto \mathrm{TV}(\mathbb{P}_\theta, \mathbb{P}_{\theta^\ast})$ on $\Theta$. It is never negative, it equals 0 at $\theta = \theta^\ast$, and if the model is identified (Chapter 3: $\theta \mapsto \mathbb{P}_\theta$ is injective) it is strictly positive at every other $\theta$, by definiteness. So $\theta^\ast$ is its unique minimizer. The slides propose the natural strategy: build an estimator $\widehat{\mathrm{TV}}(\mathbb{P}_\theta, \mathbb{P}_{\theta^\ast})$ of this function for every $\theta$ from the data, and let $\hat\theta$ be the minimizer of the estimate. If the estimated curve is uniformly close to the true one, their minimizers should be close too.

The slides end the page with the obstacle: "Unclear how to build" the estimator (Lecture 3 slides). In the lecture Rigollet explains why. Our standard estimation trick, used since Chapter 2, is to write an unknown quantity as an *expectation* under $\mathbb{P}_{\theta^\ast}$ and replace it by an *average* of the data, which the law of large numbers (LLN) justifies. The total variation, a maximum over events of a difference of probabilities, or half the integral of an absolute difference of densities, is not the expectation of anything we can evaluate at the data points.

> **Beyond the course: the obvious plug-in fails for continuous models**
>
> One might replace $\mathbb{P}_{\theta^\ast}$ by the *empirical distribution* $\hat{\mathbb{P}}_n$, which puts mass $1/n$ on each observation. But for a model with densities, $\mathbb{P}_\theta$ gives probability 0 to the finite set $\{X_1, \ldots, X_n\}$, while $\hat{\mathbb{P}}_n$ gives it probability 1. So $\mathrm{TV}(\hat{\mathbb{P}}_n, \mathbb{P}_\theta) = 1$ for every $\theta$: the estimated curve is flat and has no informative minimizer. Total variation is too strict to compare a cloud of points with a smooth density.

The way out, says the lecture, is to change the notion of closeness to one that keeps the essential features of total variation (non-negative, zero only for identical distributions) but *is* an expectation.

## 5.3 The Kullback–Leibler divergence

### Definition

> **Definition 5.2 (Kullback–Leibler divergence)**
>
> The **Kullback–Leibler (KL) divergence** from $\mathbb{P}$ to $\mathbb{Q}$ is
>
> $\mathrm{KL}(\mathbb{P}, \mathbb{Q}) = \sum_{x \in E} p(x) \log \dfrac{p(x)}{q(x)}$ if $E$ is discrete, and $\mathrm{KL}(\mathbb{P}, \mathbb{Q}) = \int_E f(x) \log \dfrac{f(x)}{g(x)}\,dx$ if the distributions have densities $f$ and $g$.

Compare it with Theorem 5.1. The total variation sums $\tfrac12|p - q|$; the KL divergence sums $p \log(p/q)$, a function Rigollet calls "weird" when he first writes it. The order of the arguments matters, as we will see, so always say which distribution comes first.

Two conventions make the definition complete. Points where $p(x) = 0$ contribute nothing ($0 \log(0/q) = 0$, the limit of $t\log t$ as $t \to 0$), so the sum really runs over the points where $p > 0$. And if there is a point with $p(x) > 0$ but $q(x) = 0$, the term is $+\infty$, so $\mathrm{KL}(\mathbb{P}, \mathbb{Q}) = +\infty$: if $\mathbb{P}$ can produce an outcome that $\mathbb{Q}$ declares impossible, the divergence from $\mathbb{P}$ to $\mathbb{Q}$ is infinite. In the models of this chapter where all candidates share the same support this never happens; Section 5.8 shows what goes on when it does.

The name and the logarithm come from information theory, which the lecture mentions without developing. *Beyond the course*, one interpretation: if you design a code for messages drawn from $\mathbb{Q}$ but the messages actually come from $\mathbb{P}$, you waste on average $\mathrm{KL}(\mathbb{P}, \mathbb{Q})$ units of information per message (nats with the natural log, bits with $\log_2$).

> **Worked example 5.4: KL in both directions on three points**
>
> Use the pmfs of Worked example 5.1, $p = (0.5, 0.3, 0.2)$ and $q = (0.2, 0.5, 0.3)$.
>
> $\mathrm{KL}(\mathbb{P}, \mathbb{Q}) = 0.5\log 2.5 + 0.3 \log 0.6 + 0.2 \log \tfrac23$. With $\log 2.5 \approx 0.91629$, $\log 0.6 \approx -0.51083$, $\log \tfrac23 \approx -0.40547$, the three terms are $0.45815$, $-0.15325$ and $-0.08109$, and the sum is $\approx 0.22380$.
>
> $\mathrm{KL}(\mathbb{Q}, \mathbb{P}) = 0.2 \log 0.4 + 0.5 \log \tfrac53 + 0.3 \log 1.5 \approx -0.18326 + 0.25541 + 0.12164 \approx 0.19379$.
>
> Three lessons. Individual terms can be negative; only the total is guaranteed non-negative (Theorem 5.3 below). The two directions differ: $0.2238 \ne 0.1938$. And neither number has the clean meaning of the total variation $0.3$; as Rigollet puts it, a total variation of $0.01$ has a very specific meaning, while for a KL divergence of $0.01$ "it's not clear what it means".

> **Worked example 5.5: two Gaussians with the same variance (Problem Set 3, Problem 3, part 1)**
>
> Let $\mathbb{P} = \mathcal{N}(a, \sigma^2)$ and $\mathbb{Q} = \mathcal{N}(b, \sigma^2)$. The densities are $f(x) = \frac{1}{\sigma\sqrt{2\pi}} e^{-(x - a)^2/(2\sigma^2)}$ and $g(x) = \frac{1}{\sigma\sqrt{2\pi}} e^{-(x - b)^2/(2\sigma^2)}$. The constants cancel in the ratio, and the log of a ratio of exponentials is the difference of the exponents:
>
> $\log \dfrac{f(x)}{g(x)} = \dfrac{(x - b)^2 - (x - a)^2}{2\sigma^2} = \dfrac{2(a - b)x + b^2 - a^2}{2\sigma^2}$, expanding both squares.
>
> The KL divergence is the integral of this against $f$, that is, its expectation when $X \sim \mathcal{N}(a, \sigma^2)$. The expression is linear in $x$ and $\mathbb{E}[X] = a$, so $\mathrm{KL}(\mathbb{P}, \mathbb{Q}) = \dfrac{2(a - b)a + b^2 - a^2}{2\sigma^2} = \dfrac{a^2 - 2ab + b^2}{2\sigma^2} = \dfrac{(a - b)^2}{2\sigma^2}$.
>
> Sanity checks: it is 0 when $a = b$; it grows with the squared distance between the means, measured in units of $\sigma$; and for $a = 0$, $b = 1$, $\sigma = 1$ it gives $0.5$, to compare with $\mathrm{TV} \approx 0.3829$ from Worked example 5.3. This formula is the "theta minus theta prime squared" that Rigollet quotes as the reason people prefer KL: compared with the total variation, it is effortless.

The Gaussian shift is a special case in which the two directions agree, since $(a - b)^2 = (b - a)^2$. That is a coincidence of this family, not a property of KL.

### Properties: what is kept, what is lost

> **Theorem 5.3 (non-negativity and definiteness of KL)**
>
> For any two distributions on the same space, $\mathrm{KL}(\mathbb{P}, \mathbb{Q}) \ge 0$, and $\mathrm{KL}(\mathbb{P}, \mathbb{Q}) = 0$ if and only if $\mathbb{P} = \mathbb{Q}$.

The lecture proves non-negativity in one step with Jensen's inequality, which says that $\mathbb{E}[\varphi(Y)] \le \varphi(\mathbb{E}[Y])$ for a concave function $\varphi$, and leaves the details as an exercise. We give an elementary proof that needs only one fact about logarithms.

**Lemma.** For every $t > 0$, $\log t \le t - 1$, with equality only at $t = 1$.

*Proof of the lemma.* Let $h(t) = t - 1 - \log t$ on $(0, \infty)$. Then $h'(t) = 1 - 1/t$, which is negative for $t < 1$ and positive for $t > 1$, so $h$ decreases and then increases, and its unique minimum is $h(1) = 0$. Hence $h(t) > 0$ for every $t \ne 1$. ∎

**Proof of Theorem 5.3** (discrete case; for densities replace sums by integrals). If KL is $+\infty$ there is nothing to prove, so suppose it is finite; then $q(x) > 0$ wherever $p(x) > 0$. Let $S = \{x : p(x) > 0\}$. Apply the lemma with $t = q(x)/p(x)$ for each $x \in S$:

$$
-\mathrm{KL}(\mathbb{P}, \mathbb{Q}) = \sum_{x \in S} p(x) \log \frac{q(x)}{p(x)} \le \sum_{x \in S} p(x)\Big(\frac{q(x)}{p(x)} - 1\Big) = \sum_{x \in S} q(x) - \sum_{x \in S} p(x) \le 1 - 1 = 0 .
$$

The first equality uses $\log(p/q) = -\log(q/p)$; the inequality is the lemma multiplied by $p(x) > 0$; the last step uses $\sum_{x \in S} q(x) \le 1$ (a pmf summed over part of the space) and $\sum_{x \in S} p(x) = 1$. So $\mathrm{KL} \ge 0$.

If $\mathrm{KL}(\mathbb{P}, \mathbb{Q}) = 0$, both inequalities are equalities. The first one is an equality only if $q(x)/p(x) = 1$ for every $x \in S$, by the equality case of the lemma. So $q = p$ on $S$ (for densities: except on a set of zero length, which does not change the distributions), and since $p$ sums to 1 on $S$, so does $q$, which leaves no mass for $q$ outside $S$: $q = p$ everywhere. Conversely, if $\mathbb{P} = \mathbb{Q}$ every term is $p \log 1 = 0$. ∎

The other two properties of a distance fail.

**Not symmetric.** Worked example 5.4 already showed $\mathrm{KL}(\mathbb{P}, \mathbb{Q}) \ne \mathrm{KL}(\mathbb{Q}, \mathbb{P})$ in general. An extreme case: for $\mathbb{P}$ uniform on $[0, 1]$ and $\mathbb{Q}$ uniform on $[0, 2]$, $\mathrm{KL}(\mathbb{P}, \mathbb{Q}) = \int_0^1 1 \cdot \log\frac{1}{1/2}\,dx = \log 2$, but $\mathrm{KL}(\mathbb{Q}, \mathbb{P}) = +\infty$, since $\mathbb{Q}$ puts probability $\tfrac12$ on $(1, 2]$, where $\mathbb{P}$ has density 0.

**No triangle inequality.** Take $\mathbb{P} = \mathcal{N}(0, 1)$, $\mathbb{R} = \mathcal{N}(1, 1)$, $\mathbb{Q} = \mathcal{N}(2, 1)$. By Worked example 5.5, $\mathrm{KL}(\mathbb{P}, \mathbb{Q}) = 2^2/2 = 2$, while $\mathrm{KL}(\mathbb{P}, \mathbb{R}) + \mathrm{KL}(\mathbb{R}, \mathbb{Q}) = \tfrac12 + \tfrac12 = 1$. Going through the midpoint is "shorter" than going directly, which no distance allows. The reason is visible in the formula: KL behaves like a *squared* distance, and squares of distances do not satisfy the triangle inequality ($2^2 > 1^2 + 1^2$).

Rigollet admits that the asymmetry annoyed him when he first met it, and that averaging the two directions does not help: the symmetrized version still violates the triangle inequality (Exercise 8 checks this on the same Gaussians). So the slides draw the conclusion: KL is "not a distance"; it is called a **divergence**. A divergence keeps only non-negativity and definiteness, and as the lecture says, that is all we will need. The slides add a remark that will make sense in a moment: "Asymmetry is the key to our ability to estimate it!"

> **Beyond the course: small KL forces small total variation**
>
> A classical result, Pinsker's inequality, states $\mathrm{TV}(\mathbb{P}, \mathbb{Q}) \le \sqrt{\mathrm{KL}(\mathbb{P}, \mathbb{Q})/2}$. We do not prove it here, but it justifies the switch from TV to KL: driving the KL divergence to 0 drives the total variation to 0, so closeness in KL is closeness in the sense we originally wanted. Checks: in Worked example 5.4, $\sqrt{0.2238/2} \approx 0.3345 \ge 0.3$; for the Gaussian shift by $\theta$, $\sqrt{(\theta^2/2)/2} = \theta/2$, and $2\Phi(\theta/2) - 1 \le \theta/2$ (for $\theta = 1$, $0.3829 \le 0.5$). The converse fails: small total variation does not force small KL. Take $\mathbb{P}$ uniform on $[0, 1]$ and $\mathbb{Q}$ uniform on $[0, 1 + \varepsilon]$; by Exercise 3, $\mathrm{TV} = 1 - \frac{1}{1 + \varepsilon} = \frac{\varepsilon}{1 + \varepsilon}$, tiny for small $\varepsilon$, yet $\mathrm{KL}(\mathbb{Q}, \mathbb{P}) = +\infty$ because $\mathbb{Q}$ charges $(1, 1 + \varepsilon]$ where $\mathbb{P}$ has density 0.

The interactive below lets you compare the three numbers $\mathrm{TV}$, $\mathrm{KL}(\mathbb{P}, \mathbb{Q})$ and $\mathrm{KL}(\mathbb{Q}, \mathbb{P})$ for Bernoulli, Poisson and Gaussian pairs.

<!-- visual:i5-1 -->

Try three things. First, with the default pair $\mathrm{Ber}(0.5)$ and $\mathrm{Ber}(0.9)$, note that $\mathrm{KL}(\mathbb{P}, \mathbb{Q}) \approx 0.5108$ and $\mathrm{KL}(\mathbb{Q}, \mathbb{P}) \approx 0.3681$ differ, while $\mathrm{TV} = 0.4$ is one number. Second, switch to two Gaussians with equal variances and see the two KL readouts lock together. Third, give the Gaussians different variances: the asymmetry returns, and the Pinsker bound stays above the total variation in every case.

## 5.4 From the KL divergence to the maximum likelihood principle

### The truth goes first

Fix the true parameter $\theta^\ast$ and look at the KL divergence from the truth to a candidate, as a function of the candidate $\theta$. For a discrete model, Definition 5.2 with $\mathbb{P} = \mathbb{P}_{\theta^\ast}$ and $\mathbb{Q} = \mathbb{P}_\theta$ reads $\sum_x p_{\theta^\ast}(x) \log\frac{p_{\theta^\ast}(x)}{p_\theta(x)}$. A sum of a function of $x$ weighted by the pmf $p_{\theta^\ast}$ is an expectation under $\mathbb{P}_{\theta^\ast}$, which we write $\mathbb{E}_{\theta^\ast}$. And the logarithm turns the ratio into a difference. So

$$
\mathrm{KL}(\mathbb{P}_{\theta^\ast}, \mathbb{P}_\theta) = \mathbb{E}_{\theta^\ast}\Big[\log \frac{p_{\theta^\ast}(X)}{p_\theta(X)}\Big] = \underbrace{\mathbb{E}_{\theta^\ast}\big[\log p_{\theta^\ast}(X)\big]}_{\text{does not depend on } \theta} - \ \mathbb{E}_{\theta^\ast}\big[\log p_\theta(X)\big] ,
$$

where $X$ is one random observation with distribution $\mathbb{P}_{\theta^\ast}$. For densities replace $p$ by $f$; the formula is the same. (We assume these expectations are finite, as they are in every standard model.) The first term is a fixed number: Rigollet identifies it as minus the *entropy* of $\mathbb{P}_{\theta^\ast}$. We do not know it, because we do not know $\theta^\ast$, but it does not move when $\theta$ moves. Only the second term carries information about which candidate is close to the truth.

Now we can see why "asymmetry is the key". The expectation is taken under the *first* argument. With the truth in the first slot, the expectation is under the distribution that generated our data, and expectations under the data distribution are what averages estimate. Had we used $\mathrm{KL}(\mathbb{P}_\theta, \mathbb{P}_{\theta^\ast}) = \mathbb{E}_\theta[\log p_\theta(X)] - \mathbb{E}_\theta[\log p_{\theta^\ast}(X)]$, the second term would ask us to average the unknown function $\log p_{\theta^\ast}$ over draws from a candidate, and we have neither the function nor the draws. The second property the lecture emphasizes is specific to the logarithm: the log of a ratio is a difference of logs, which separates the unknown truth from the candidate.

### The truth is the minimizer

> **Theorem 5.4 (the true parameter minimizes the divergence from the truth)**
>
> Suppose the model is identified and $\mathrm{KL}(\mathbb{P}_{\theta^\ast}, \mathbb{P}_\theta)$ is defined for every $\theta \in \Theta$. Then $\theta^\ast$ is the unique minimizer of the function $\theta \mapsto \mathrm{KL}(\mathbb{P}_{\theta^\ast}, \mathbb{P}_\theta)$, and the minimum value is 0.

**Proof.** By Theorem 5.3 the function is $\ge 0$ everywhere and equals 0 at $\theta = \theta^\ast$, so $\theta^\ast$ is a minimizer. Suppose $\theta$ is another minimizer. Then $\mathrm{KL}(\mathbb{P}_{\theta^\ast}, \mathbb{P}_\theta) = 0$, so by definiteness $\mathbb{P}_\theta = \mathbb{P}_{\theta^\ast}$, and by identifiability $\theta = \theta^\ast$. ∎

The lecture describes the proof as composing two injective maps. Definiteness says that the *distribution* minimizing the divergence is unique; identifiability says that this distribution has a unique *label*. Without identifiability the divergence still has minimum 0, but it is attained at every label of the true distribution, and no method could choose between them, as Chapter 3 explained.

### Replace the expectation by an average

The function we want to minimize is "a constant minus $\mathbb{E}_{\theta^\ast}[\log p_\theta(X)]$". We cannot compute the expectation, but we have $n$ i.i.d. draws from $\mathbb{P}_{\theta^\ast}$. By the law of large numbers, for each fixed $\theta$,

$$
\frac1n \sum_{i=1}^n \log p_\theta(X_i) \xrightarrow[n \to \infty]{} \mathbb{E}_{\theta^\ast}\big[\log p_\theta(X)\big] \quad \text{in probability (indeed almost surely)}.
$$

So the slides define an estimator of the whole function,

$$
\widehat{\mathrm{KL}}(\mathbb{P}_{\theta^\ast}, \mathbb{P}_\theta) = \text{"constant"} - \frac1n \sum_{i=1}^n \log p_\theta(X_i) .
$$

The hat over KL does not mean a known formula; as Rigollet says, it only means "replace the expectation by the average". The constant is still unknown, but for every candidate $\theta$ the second term can be computed from the data, since we know the formula for $p_\theta$. The estimation strategy is: choose $\hat\theta$ to minimize $\widehat{\mathrm{KL}}$. Its value depends on the unknown constant; its *minimizer* does not, because shifting a function up or down does not move its lowest point.

We now turn this minimization into a cleaner equivalent problem. The steps use three facts about the set of maximizers, $\operatorname{argmax}_{\theta \in \Theta} h(\theta) = \{\theta \in \Theta : h(\theta) \ge h(\theta') \text{ for all } \theta' \in \Theta\}$, and its mirror image $\operatorname{argmin}$.

> **Lemma 5.5 (operations that do not move the maximizers)**
>
> Let $h : \Theta \to \mathbb{R}$, let $c$ be a constant and $a > 0$. Then $\operatorname{argmin}(c - h) = \operatorname{argmax} h$ and $\operatorname{argmax}(a h) = \operatorname{argmax} h$. If $\phi$ is strictly increasing on a set containing the values of $h$, then $\operatorname{argmax}(\phi \circ h) = \operatorname{argmax} h$.

**Proof.** $c - h(\theta) \le c - h(\theta')$ for all $\theta'$ if and only if $h(\theta) \ge h(\theta')$ for all $\theta'$. Multiplying an inequality by $a > 0$ keeps its direction. A strictly increasing $\phi$ satisfies $\phi(u) \ge \phi(v) \iff u \ge v$, so $\phi(h(\theta)) \ge \phi(h(\theta'))$ for all $\theta'$ exactly when $h(\theta) \ge h(\theta')$ for all $\theta'$. ∎

Now the chain of equivalences on the slides follows step by step:

$$
\begin{aligned}
\min_{\theta \in \Theta} \widehat{\mathrm{KL}}(\mathbb{P}_{\theta^\ast}, \mathbb{P}_\theta)
&\iff \min_{\theta \in \Theta} \Big(-\frac1n \sum_{i=1}^n \log p_\theta(X_i)\Big) && \text{(drop the constant)}\\
&\iff \max_{\theta \in \Theta} \frac1n \sum_{i=1}^n \log p_\theta(X_i) && \text{(minimizing } -h \text{ is maximizing } h)\\
&\iff \max_{\theta \in \Theta} \sum_{i=1}^n \log p_\theta(X_i) && \text{(multiply by } a = n > 0)\\
&\iff \max_{\theta \in \Theta} \prod_{i=1}^n p_\theta(X_i) && \text{(sum of logs is log of product; apply } \phi = \exp\text{)} .
\end{aligned}
$$

Here "$\iff$" means "has the same minimizers or maximizers". In the last step, the sum of logs is the log of the product, and $\exp$ is strictly increasing, so the product has the same maximizers as its logarithm (we need every $p_\theta(X_i) > 0$ for the logs to exist; candidates that give some observation probability zero have product 0 and can never win).

> **Key idea: the maximum likelihood principle**
>
> Minimizing the estimated KL divergence from the true distribution to the candidate $\mathbb{P}_\theta$ is the same as maximizing $\prod_{i=1}^n p_\theta(X_i)$ (or $\prod_{i=1}^n f_\theta(X_i)$ for densities) over $\theta \in \Theta$. Choose the parameter under which the observed data are most probable.

The word *maximum* in "maximum likelihood" comes from the minus sign in front of the average: we started by minimizing a divergence and ended by maximizing a product. The product is called the *likelihood*; Section 5.5 defines it properly.

> **Worked example 5.6: the KL curve of a Poisson model and its estimate**
>
> Take the Poisson model with $p_\lambda(x) = e^{-\lambda}\lambda^x/x!$ for $x = 0, 1, 2, \ldots$ and suppose $\lambda^\ast = 3$.
>
> The true curve. The ratio of pmfs is $p_{\lambda^\ast}(x)/p_\lambda(x) = e^{-\lambda^\ast + \lambda}(\lambda^\ast/\lambda)^x$ (the $x!$ cancels), so $\log\frac{p_{\lambda^\ast}(x)}{p_\lambda(x)} = x\log\frac{\lambda^\ast}{\lambda} - \lambda^\ast + \lambda$. Taking the expectation with $\mathbb{E}_{\lambda^\ast}[X] = \lambda^\ast$: $\mathrm{KL}(\mathrm{Poi}(\lambda^\ast), \mathrm{Poi}(\lambda)) = \lambda^\ast \log\frac{\lambda^\ast}{\lambda} + \lambda - \lambda^\ast$. With $\lambda^\ast = 3$: at $\lambda = 2$, $3\log 1.5 - 1 \approx 0.2164$; at $\lambda = 4$, $3\log 0.75 + 1 \approx 0.1370$; at $\lambda = 2.5$, $\approx 0.0470$; at $\lambda = 3.5$, $\approx 0.0375$; at $\lambda = 3$, exactly 0. The curve is not symmetric about 3: it rises faster to the left.
>
> The estimate. Averaging the same log-ratio over the data replaces $\lambda^\ast$ in the factor $x$ by $\bar X_n$: $\frac1n\sum_i \log\frac{p_{\lambda^\ast}(X_i)}{p_\lambda(X_i)} = (\lambda - \lambda^\ast) + \bar X_n \log\frac{\lambda^\ast}{\lambda}$. (This "oracle" version replaces the unknown constant of Section 5.4 by the sample average of $\log p_{\lambda^\ast}(X_i)$, which does not involve $\lambda$; it therefore differs from $\widehat{\mathrm{KL}}$ only by a number that does not depend on $\lambda$, is computable only because we chose $\lambda^\ast = 3$ for the illustration, and has the same minimizer.) Its derivative in $\lambda$ is $1 - \bar X_n/\lambda$, which is negative for $\lambda < \bar X_n$ and positive for $\lambda > \bar X_n$, so the estimated curve is minimized at $\lambda = \bar X_n$.
>
> Numbers: a sample of size 10 with $\bar X_{10} = 2.6$ gives estimated values $0.0542$ at $\lambda = 2$, $0$ at $\lambda = 3$, $0.2520$ at $\lambda = 4$, and a minimum of $\approx -0.0279$ at $\lambda = 2.6$. The estimate of a divergence can be *negative*; it is an estimate, not a divergence. With $\bar X_{100} = 3.15$ the minimum is $\approx -0.0037$ at $3.15$, and with $\bar X_{1000} = 2.98$ it is $\approx -0.00007$ at $2.98$.

The figure shows the true KL curve of Worked example 5.6 together with the three estimated curves.

<!-- visual:f5-2 -->

Notice two things. Each estimated curve has the same shape as the true one and crosses it at $\lambda^\ast = 3$, where both are zero by construction. And as $n$ grows from 10 to 1000, the estimated curves hug the true curve more tightly, so their lowest points (marked) slide toward $\lambda^\ast = 3$. That picture is the whole idea of maximum likelihood, and Section 5.9 turns it into a theorem.

### A picture with one observation

Rigollet also gives a direct picture. Take the model $\mathcal{N}(\theta, 1)$, $\theta \in \mathbb{R}$, and a single observation $x_1$. The density $f_\theta$ is a bell centred at $\theta$, and the principle asks for the $\theta$ that makes the height of the bell at $x_1$ as large as possible. Slide the bell until its peak sits over $x_1$: the maximum likelihood estimate is $\hat\theta = x_1$, which is all one observation can tell us. With $n$ observations we look at all $n$ heights $f_\theta(x_1), \ldots, f_\theta(x_n)$ and make their product large. A bell centred far from the data gives every point a tiny tail value; as the bell moves over the cloud of points, all the heights rise together. Why the product, rather than, say, the sum of the heights? Because the product is what the KL argument produced, and, as the lecture adds, because for independent observations the product of the densities is the *joint density* of $(X_1, \ldots, X_n)$ on $\mathbb{R}^n$.

An analogy, with its limit: the likelihood works like a detective comparing suspects by asking "if this suspect did it, how probable would this evidence be?". The detective picks the suspect under whom the evidence is least surprising. The analogy breaks if you read the answer as "the suspect who most probably did it": the likelihood is a probability *of the data*, computed under each candidate, and it is not a probability distribution over the candidates. Turning it into one requires a prior distribution on $\theta$, which is the Bayesian approach of a later chapter.

## 5.5 The likelihood

### Discrete models

> **Definition 5.3 (likelihood, discrete case)**
>
> Let $\big(E, (\mathbb{P}_\theta)_{\theta \in \Theta}\big)$ be a statistical model for an i.i.d. sample $X_1, \ldots, X_n$, with $E$ discrete. The **likelihood** of the model is the function $L_n : E^n \times \Theta \to \mathbb{R}$,
>
> $L_n(x_1, \ldots, x_n; \theta) = \mathbb{P}_\theta[X_1 = x_1, \ldots, X_n = x_n] = \prod_{i=1}^n p_\theta(x_i)$.

The second equality is independence: the probability that all the events $\{X_i = x_i\}$ happen is the product of their probabilities. The lecture points out that the first expression makes sense for dependent observations too, but in this course observations are always independent, and from here on we go straight to the product.

The notation needs a word of care, which the lecture gives explicitly. The arguments $x_1, \ldots, x_n$ are lower-case generic points, exactly like the $x$ in "$f(x) = x^2$"; they are not "the realized values" of anything. The likelihood is an ordinary function of the $n$ data arguments and the parameter (some authors separate the data arguments from $\theta$ by a semicolon, as we do). Statistics enters when we plug in the random sample: $L_n(X_1, \ldots, X_n; \theta)$ is a random function of $\theta$, and Rigollet's advice is to keep the $X_i$ random for as long as possible, because the randomness is what we will study, and to insert numbers only at the very end.

**Bernoulli trials.** For $\mathrm{Ber}(p)$, $E = \{0, 1\}$ and $\Theta = (0, 1)$. The pmf has two values, $p$ at 1 and $1 - p$ at 0, and the lecture writes both at once as

$$
p_p(x) = p^x (1 - p)^{1 - x}, \qquad x \in \{0, 1\}.
$$

Check: $x = 1$ gives $p^1(1 - p)^0 = p$, and $x = 0$ gives $p^0(1 - p)^1 = 1 - p$. The point of this compact form is that it multiplies well. For $(x_1, \ldots, x_n) \in \{0, 1\}^n$, collecting powers,

$$
L_n(x_1, \ldots, x_n; p) = \prod_{i=1}^n p^{x_i}(1 - p)^{1 - x_i} = p^{\sum_{i=1}^n x_i}\,(1 - p)^{\,n - \sum_{i=1}^n x_i} .
$$

The likelihood depends on the data only through the number of ones, $\sum x_i$: the order of the successes is irrelevant.

**Poisson model.** For $\mathrm{Poi}(\lambda)$, $E = \mathbb{N} = \{0, 1, 2, \ldots\}$ and $\Theta = (0, \infty)$. With $p_\lambda(x) = e^{-\lambda}\lambda^x/x!$,

$$
L_n(x_1, \ldots, x_n; \lambda) = \prod_{i=1}^n e^{-\lambda}\frac{\lambda^{x_i}}{x_i!} = e^{-n\lambda}\,\frac{\lambda^{\sum_{i=1}^n x_i}}{x_1!\cdots x_n!} .
$$

Each factor contributes one $e^{-\lambda}$, giving $e^{-n\lambda}$; the powers of $\lambda$ add; the factorials stay in the denominator. As Rigollet notes, the factorials might look alarming, but they do not involve $\lambda$, and dividing by a positive constant does not move the maximizer (Lemma 5.5).

### Continuous models

For a density model the definition above is useless: $\mathbb{P}_\theta[X_1 = x_1, \ldots, X_n = x_n] = 0$ for every $\theta$, as the lecture points out, and a function that is identically 0 has no informative maximum. We use the densities instead.

> **Definition 5.4 (likelihood, continuous case)**
>
> If every $\mathbb{P}_\theta$ has a density $f_\theta$, the likelihood is $L_n(x_1, \ldots, x_n; \theta) = \prod_{i=1}^n f_\theta(x_i)$, for $(x_1, \ldots, x_n) \in E^n$ and $\theta \in \Theta$.

This is not an arbitrary jump. It is exactly the product that the KL argument of Section 5.4 produced for densities, and it is the joint density of the independent sample. A third way to see it: the probability that $X_i$ falls in a small window $[x_i, x_i + w]$ is about $f_\theta(x_i)\,w$, so the probability that every observation falls in its window is about $w^n \prod_i f_\theta(x_i)$. The factor $w^n$ is the same for every $\theta$, so comparing these probabilities across $\theta$ is comparing the products of densities.

**Gaussian model.** For $\mathcal{N}(\mu, \sigma^2)$ with both parameters unknown, $E = \mathbb{R}$ and $\Theta = \mathbb{R} \times (0, \infty)$. For $(x_1, \ldots, x_n) \in \mathbb{R}^n$, pulling the constant $1/(\sigma\sqrt{2\pi})$ out of each factor and using that a product of exponentials is the exponential of the sum,

$$
L_n(x_1, \ldots, x_n; \mu, \sigma^2) = \prod_{i=1}^n \frac{1}{\sigma\sqrt{2\pi}} e^{-\frac{(x_i - \mu)^2}{2\sigma^2}} = \frac{1}{(\sigma\sqrt{2\pi})^n}\exp\Big(-\frac{1}{2\sigma^2}\sum_{i=1}^n (x_i - \mu)^2\Big) .
$$

### The log-likelihood

The **log-likelihood** is $\ell_n(\theta) = \log L_n(X_1, \ldots, X_n; \theta) = \sum_{i=1}^n \log p_\theta(X_i)$ (or $\sum_i \log f_\theta(X_i)$). It has the same maximizers as $L_n$ by Lemma 5.5, and it is easier to handle for three reasons.

1. Products become sums, and derivatives of sums are sums of derivatives.
2. Many distributions are "an exponential of something" (Gaussian) or "something to a power" (Bernoulli, Poisson); the log removes the exponential and brings the powers down. This is the reason the lecture gives.
3. *Beyond the course:* products of many numbers below 1 are too small for a computer. For 1000 observations from $\mathcal{N}(0, 1)$ evaluated at the true parameter, each $\log\varphi(X_i)$ has expectation $-\tfrac12\log(2\pi) - \tfrac12 \approx -1.4189$, so the likelihood is about $e^{-1419}$. The smallest positive normal double-precision number is about $2.2 \times 10^{-308} \approx e^{-708.4}$, so the product would be rounded to 0, while the log-likelihood $\approx -1418.9$ is a perfectly ordinary number.

The lecture notes one more convenience: the log-likelihood is "the sum of the logs of whatever the model gives you", pmf or density, so the same code handles both.

Explicitly, for the three examples:

$$
\begin{aligned}
\text{Bernoulli:}\quad & \ell_n(p) = \Big(\sum_i X_i\Big)\log p + \Big(n - \sum_i X_i\Big)\log(1 - p),\\
\text{Poisson:}\quad & \ell_n(\lambda) = -n\lambda + \Big(\sum_i X_i\Big)\log\lambda - \sum_i \log(X_i!),\\
\text{Gaussian:}\quad & \ell_n(\mu, \sigma^2) = -\frac n2 \log(2\pi) - \frac n2\log\sigma^2 - \frac{1}{2\sigma^2}\sum_i (X_i - \mu)^2 .
\end{aligned}
$$

> **Worked example 5.7: ten tosses, seven heads**
>
> A coin is tossed 10 times and shows 7 heads (ones) and 3 tails. Under the Bernoulli model, $L(p) = p^7(1 - p)^3$.
>
> At $p = 0.5$: $L = 0.5^{10} = 0.0009766$. At $p = 0.7$: $L = 0.7^7 \times 0.3^3 = 0.0823543 \times 0.027 \approx 0.0022236$. The ratio is $\approx 2.277$.
>
> The log-likelihood $\ell(p) = 7\log p + 3\log(1 - p)$ at $p = 0.3, 0.5, 0.6, 0.7, 0.8, 0.9$ equals $-9.4978$, $-6.9315$, $-6.3247$, $-6.1086$, $-6.3903$, $-7.6453$. It rises to $p = 0.7$ and falls after it; Section 5.7 proves that $0.7 = 7/10$ is the exact maximizer.
>
> Correct reading: the observed sequence is about 2.28 times as probable if $p = 0.7$ as if $p = 0.5$. Incorrect reading: "$p = 0.7$ is 2.28 times as probable as $p = 0.5$". The parameter is a fixed unknown number, not a random variable, and $L$ is not a distribution over $p$; for instance, $\int_0^1 p^7(1 - p)^3\,dp = 1/1320$, not 1.

The interactive below reproduces the lecture's picture for the model $\mathcal{N}(\theta, 1)$ with five data points.

<!-- visual:i5-2 -->

Drag $\theta$ and watch the five vertical segments, whose lengths are the densities $f_\theta(x_i)$ at the data points. At the default $\theta = 1$ the segment at $x = 4.3$ is almost invisible ($\approx 0.0017$) and the product is $\approx 7.2 \times 10^{-7}$. At $\theta = 2.5$, the mean of the five points, no segment is tiny and the product is $\approx 1.99 \times 10^{-4}$, about 277 times larger. The lower panel plots the log-likelihood, a downward parabola with its top at the sample mean. Then drag a data point and watch the top of the parabola follow the mean.

## 5.6 Interlude: maximizing functions

### Maximizing versus minimizing

The maximum likelihood principle asks us to maximize a function of $\theta$. Books on optimization almost always talk about *minimizing*, but by Lemma 5.5 the two are the same problem: $\min_\theta (-h(\theta))$ and $\max_\theta h(\theta)$ have the same solutions. Following the course we speak of maximizing.

### Why an arbitrary function is hard to maximize

The calculus recipe "set the derivative to zero, check the second derivative" finds *local* maxima: points that are higher than their immediate neighbours. A function with many bumps has many such points, and the recipe cannot tell which is the highest. The slides illustrate this with $\theta \mapsto \prod_{i=1}^n (\theta - X_i)$, a polynomial of degree $n$ with a root at every data point. Between two consecutive roots it has a bump, up or down, so it can have up to $n - 1$ critical points. In Rigollet's words, a general algorithm "has to check all candidates", and with a million candidates that might take forever.

What saves statistics, says the lecture, is that the likelihoods of the classical models are not arbitrary functions: their logarithms are **concave**.

### Concave functions of one variable

> **Definition 5.5 (concave and convex functions)**
>
> Let $\Theta \subset \mathbb{R}$ be an interval and $h : \Theta \to \mathbb{R}$ twice differentiable. Then $h$ is **concave** if $h''(\theta) \le 0$ for all $\theta \in \Theta$, and **strictly concave** if $h''(\theta) < 0$ for all $\theta \in \Theta$. It is (strictly) **convex** if $-h$ is (strictly) concave, that is, $h'' \ge 0$ ($h'' > 0$).

The condition is on the *whole* domain, not only near the top, as the lecture stresses. A concave function has a slope $h'$ that never increases: going from left to right it can climb, then level off, then fall, but never climb again. The picture to keep in mind is the downward parabola $-\theta^2$. (Concavity can also be defined without derivatives, by requiring every chord to lie below the graph; the second-derivative version is enough here.)

The slides list five examples. Each is checked by differentiating twice.

| Function | Domain $\Theta$ | $h'(\theta)$ | $h''(\theta)$ | Verdict |
|---|---|---|---|---|
| $-\theta^2$ | $\mathbb{R}$ | $-2\theta$ | $-2$ | strictly concave |
| $\sqrt\theta$ | $(0, \infty)$ | $\frac{1}{2}\theta^{-1/2}$ | $-\frac14\theta^{-3/2}$ | strictly concave |
| $\log\theta$ | $(0, \infty)$ | $1/\theta$ | $-1/\theta^2$ | strictly concave |
| $\sin\theta$ | $[0, \pi]$ | $\cos\theta$ | $-\sin\theta$ | concave; $h'' < 0$ on $(0, \pi)$ |
| $2\theta - 3$ | $\mathbb{R}$ | $2$ | $0$ | concave and convex, not strictly |

For $\sqrt\theta$ and $\log\theta$ the domain must exclude 0, where the derivatives blow up (and $\log$ is undefined). For $\sin$ the domain matters: on $[0, \pi]$, $\sin\theta \ge 0$, so $h'' = -\sin\theta \le 0$, but beyond $\pi$ the sine turns and climbs again and is no longer concave. A linear function is the borderline case: its second derivative is 0, so it is both concave and convex, and strictly neither.

A warning from the lecture, raised by a student. The domain must be an interval. On a union of two disjoint intervals one could glue two separate downward parabolas, each with $h'' < 0$, and get two global maxima of equal height. Requiring $\Theta$ to be an interval (in several dimensions, a *convex set*) rules this out.

> **Theorem 5.6 (maximizing a strictly concave function)**
>
> Let $h$ be twice differentiable and strictly concave on an interval $\Theta$. If $\hat\theta$ is an interior point of $\Theta$ with $h'(\hat\theta) = 0$, then $\hat\theta$ is the unique global maximizer of $h$ on $\Theta$: $h(\theta) < h(\hat\theta)$ for every $\theta \ne \hat\theta$. If $h$ is only concave, a critical point is still a global maximizer, but there may be others.

**Proof.** Since $h'' < 0$, the derivative $h'$ is strictly decreasing on $\Theta$. As $h'(\hat\theta) = 0$, we get $h'(\theta) > 0$ for $\theta < \hat\theta$ and $h'(\theta) < 0$ for $\theta > \hat\theta$. So $h$ is strictly increasing on the part of $\Theta$ left of $\hat\theta$ and strictly decreasing on the part to the right. (By the mean value theorem: for $\theta < \hat\theta$, $h(\hat\theta) - h(\theta) = h'(c)(\hat\theta - \theta)$ for some $c$ between them, and $h'(c) > 0$; similarly on the right.) Hence $h(\theta) < h(\hat\theta)$ for every $\theta \ne \hat\theta$. If $h'' \le 0$ only, $h'$ is non-increasing and the same argument gives $h(\theta) \le h(\hat\theta)$. ∎

Two cautions. First, a strictly concave function need not have a maximum at all: $\sqrt\theta$ and $\log\theta$ on $(0, \infty)$ increase forever, and the equation $h'(\theta) = 0$ has no solution. The theorem says what happens *if* a critical point exists. Second, a non-strict concave function can have a flat top, as the linear example (no maximum at all) and Section 5.8's Laplace example (a whole interval of maximizers) show.

### Functions of several parameters

When $\theta = (\theta_1, \ldots, \theta_d) \in \Theta \subset \mathbb{R}^d$, the derivative is replaced by the **gradient** and the second derivative by the **Hessian matrix**:

$$
\nabla h(\theta) = \begin{bmatrix} \frac{\partial h}{\partial\theta_1}(\theta) \\ \vdots \\ \frac{\partial h}{\partial\theta_d}(\theta)\end{bmatrix} \in \mathbb{R}^d, \qquad
\nabla^2 h(\theta) = \begin{bmatrix} \frac{\partial^2 h}{\partial\theta_1\partial\theta_1}(\theta) & \cdots & \frac{\partial^2 h}{\partial\theta_1\partial\theta_d}(\theta) \\ \vdots & & \vdots \\ \frac{\partial^2 h}{\partial\theta_d\partial\theta_1}(\theta) & \cdots & \frac{\partial^2 h}{\partial\theta_d\partial\theta_d}(\theta)\end{bmatrix} \in \mathbb{R}^{d \times d} .
$$

The Hessian is symmetric when the second partial derivatives are continuous. A matrix is "$\le 0$" in the sense needed here when its quadratic form is: with $\Theta$ convex, $h$ is **concave** if $\mathbf{x}^\top \nabla^2 h(\theta)\,\mathbf{x} \le 0$ for all $\mathbf{x} \in \mathbb{R}^d$ and $\theta \in \Theta$, and **strictly concave** if $\mathbf{x}^\top \nabla^2 h(\theta)\,\mathbf{x} < 0$ for all $\mathbf{x} \ne \mathbf{0}$. In dimension 1 the quadratic form is $h''(\theta)x^2$, and the definition reduces to the earlier one; the lecture adds that $\mathbf{x} = \mathbf{0}$ must be excluded in the strict version, because it always gives 0. The first-order condition becomes $\nabla h(\hat\theta) = \mathbf{0}$, one equation per coordinate, and for a concave $h$ on a convex set a point where the gradient vanishes is a global maximizer, unique if $h$ is strictly concave (the proof applies Theorem 5.6 along each line segment through $\hat\theta$).

The slides give three two-parameter examples on $\Theta = \mathbb{R}^2$ (the third on the half-plane $\theta_1 + \theta_2 > 0$).

1. $h(\theta) = -\theta_1^2 - 2\theta_2^2$. Gradient $(-2\theta_1, -4\theta_2)$. Hessian $\begin{bmatrix} -2 & 0 \\ 0 & -4\end{bmatrix}$, quadratic form $-2x_1^2 - 4x_2^2$, which is negative unless $x_1 = x_2 = 0$. Strictly concave: a parabolic bowl turned upside down, stretched in one direction, as the lecture puts it.
2. $h(\theta) = -(\theta_1 - \theta_2)^2$. Gradient $(-2(\theta_1 - \theta_2), 2(\theta_1 - \theta_2))$. Hessian $\begin{bmatrix} -2 & 2 \\ 2 & -2\end{bmatrix}$, quadratic form $-2x_1^2 + 4x_1x_2 - 2x_2^2 = -2(x_1 - x_2)^2 \le 0$. Concave, but not strictly: the form is 0 for $\mathbf{x} = (1, 1)$, and indeed $h$ is constant (equal to its maximum 0) along the whole line $\theta_1 = \theta_2$.
3. $h(\theta) = \log(\theta_1 + \theta_2)$. With $s = \theta_1 + \theta_2$, every second partial derivative equals $-1/s^2$, so the quadratic form is $-(x_1 + x_2)^2/s^2 \le 0$. Concave, not strictly (zero for $\mathbf{x} = (1, -1)$).

The lecture then shares a shortcut that saves all these computations: examples 2 and 3 are *a concave function of a linear combination of the parameters*, and such functions are always concave. Indeed, if $h(\theta) = g(\mathbf{a}^\top\theta + b)$ with $g$ concave on an interval, the chain rule gives $\nabla^2 h(\theta) = g''(\mathbf{a}^\top\theta + b)\,\mathbf{a}\mathbf{a}^\top$, so $\mathbf{x}^\top\nabla^2 h\,\mathbf{x} = g''(\cdot)\,(\mathbf{a}^\top\mathbf{x})^2 \le 0$. One more rule, which we will use constantly: *a sum of concave functions is concave*, since Hessians add. A log-likelihood is a sum of $n$ terms $\log p_\theta(X_i)$, so it is concave as soon as each term is.

### Solving the equations

Setting the gradient to zero gives equations, but writing an equation is not solving it: the lecture warns that it can be a nasty mixture of polynomials, exponentials and logarithms. For concave functions, where the critical point is known to be the global maximum, the theory of *convex optimization* supplies fast numerical algorithms; Rigollet mentions problems with $d = 10\,000$ parameters solved in about a second, the daily business of machine learning. The one-dimensional idea is simple. Query the derivative at the current guess. If it is positive, the maximizer is to the right (Theorem 5.6's proof: $h' > 0$ left of $\hat\theta$); if negative, it is to the left; if zero, stop. How far to move is, in Rigollet's phrase, why people write books. In $d$ dimensions the gradient points into a half-space of uphill directions, which is the starting point of gradient ascent. In this course the maximum likelihood equations usually have a closed-form solution, and we now solve them.

The figure collects the concave examples of this section and contrasts them with a polynomial that has many critical points.

<!-- visual:f5-3 -->

In every concave panel, a horizontal tangent can occur at most at one level, the top. In the last panel, five horizontal tangents mark five candidates, and only a global comparison reveals the highest.

## 5.7 The maximum likelihood estimator

### Definition

> **Definition 5.6 (maximum likelihood estimator)**
>
> Let $X_1, \ldots, X_n$ be an i.i.d. sample from a statistical model $\big(E, (\mathbb{P}_\theta)_{\theta \in \Theta}\big)$ with likelihood $L_n$. The **maximum likelihood estimator** (MLE) of $\theta$ is
>
> $\hat\theta_n^{\mathrm{MLE}} = \operatorname{argmax}_{\theta \in \Theta} L_n(X_1, \ldots, X_n; \theta)$,
>
> provided the maximum exists. Equivalently (Lemma 5.5), $\hat\theta_n^{\mathrm{MLE}} = \operatorname{argmax}_{\theta \in \Theta} \ell_n(\theta)$ with $\ell_n = \log L_n$.

The data enter as the random variables $X_i$, so $\hat\theta_n^{\mathrm{MLE}}$ is a random variable, a function of the sample that does not involve $\theta^\ast$: an estimator in the sense of Chapter 3. The phrase "provided it exists" is not decoration. The lecture mentions that there is research on when the MLE exists, that problems arise with infinite parameter sets on which the likelihood keeps increasing, and that the cure is usually to restrict $\Theta$. When the maximizer is not unique, any measurable choice among the maximizers is called an MLE.

The recipe for a smooth one-parameter model:

1. write the likelihood and take its logarithm, simplifying until the dependence on $\theta$ is clear;
2. drop additive terms that do not involve $\theta$;
3. differentiate, set the derivative to zero, and solve for $\hat\theta$;
4. confirm that the solution is the global maximum, ideally by concavity (Theorem 5.6), otherwise by the sign of the derivative on each side;
5. check the edge cases: data for which the equation has no solution inside $\Theta$.

### Bernoulli trials

Write $S = \sum_{i=1}^n X_i$, the number of ones. From Section 5.5, $\ell_n(p) = S\log p + (n - S)\log(1 - p)$ on $\Theta = (0, 1)$.

*Step 3.* The derivative of $\log(1 - p)$ is $-1/(1 - p)$ by the chain rule, so

$$
\ell_n'(p) = \frac{S}{p} - \frac{n - S}{1 - p} .
$$

Setting it to 0 and multiplying by $p(1 - p) > 0$: $S(1 - p) = (n - S)p$, that is, $S - Sp = np - Sp$, so $S = np$ and

$$
\hat p_n^{\mathrm{MLE}} = \frac{S}{n} = \bar X_n .
$$

*Step 4.* $\ell_n''(p) = -\frac{S}{p^2} - \frac{n - S}{(1 - p)^2}$. If $0 < S < n$ both terms are strictly negative, so $\ell_n$ is strictly concave on the interval $(0, 1)$ and, by Theorem 5.6, $\bar X_n$ is its unique global maximizer.

*Step 5.* If $S = 0$ (all zeros), $\ell_n(p) = n\log(1 - p)$, which strictly decreases on $(0, 1)$: the supremum is approached as $p \to 0$ but not attained, and no MLE exists in the open interval. If the model allows $\Theta = [0, 1]$, the likelihood $(1 - p)^n$ is maximized at $p = 0 = \bar X_n$. The case $S = n$ is symmetric, with $\hat p = 1$. So on $[0, 1]$ the formula $\hat p = \bar X_n$ covers every sample.

For the 7 heads in 10 tosses of Worked example 5.7, $\hat p = 0.7$, the top of the table there. After all the machinery, the MLE is the sample proportion, the estimator we had been using since Chapter 1.

### The Poisson model

With $S = \sum_i X_i$, $\ell_n(\lambda) = -n\lambda + S\log\lambda - \sum_i \log(X_i!)$, and the last term does not involve $\lambda$. Then $\ell_n'(\lambda) = -n + S/\lambda$, which is zero at $\hat\lambda = S/n = \bar X_n$, and $\ell_n''(\lambda) = -S/\lambda^2 < 0$ when $S > 0$. So

$$
\hat\lambda_n^{\mathrm{MLE}} = \bar X_n \qquad \text{(when } S > 0\text{)}.
$$

If every observation is 0, $\ell_n(\lambda) = -n\lambda$ decreases on $(0, \infty)$ and no maximizer exists in the open parameter set; this is the event of probability $e^{-n\lambda^\ast}$, which vanishes as $n$ grows.

> **Worked example 5.8: emails per hour**
>
> Over 8 one-hour periods, a mailbox receives $2, 0, 3, 1, 4, 2, 2, 1$ messages. Model: i.i.d. $\mathrm{Poi}(\lambda)$. Then $S = 15$, $n = 8$ and $\hat\lambda = 15/8 = 1.875$ messages per hour.
>
> Check the maximum numerically with $\ell_8(\lambda) = -8\lambda + 15\log\lambda - \sum_i\log(x_i!)$, where $\sum_i \log(x_i!) = \log(2 \cdot 1 \cdot 6 \cdot 1 \cdot 24 \cdot 2 \cdot 2 \cdot 1) = \log 1152 \approx 7.0493$. Then $\ell_8(1.875) \approx -12.6201$, $\ell_8(1.5) \approx -12.9673$ and $\ell_8(2.5) \approx -13.3049$. Both neighbours are lower, as concavity guarantees.
>
> Using the fit: the estimated probability of a quiet hour is $e^{-\hat\lambda} = e^{-1.875} \approx 0.1534$. One of the 8 hours, a fraction $0.125$, was quiet.

### The Gaussian model, both parameters unknown

The lecture leaves this case as an exercise ("one more line than those guys"); here it is in full, because it shows a subtlety the one-parameter examples hide. Write $v = \sigma^2$ for the variance, the parameter the course uses. From Section 5.5,

$$
\ell_n(\mu, v) = -\frac n2\log(2\pi) - \frac n2\log v - \frac{1}{2v}\sum_{i=1}^n (X_i - \mu)^2, \qquad (\mu, v) \in \mathbb{R} \times (0, \infty).
$$

*The gradient.* Differentiating in $\mu$ with $v$ fixed, then in $v$ with $\mu$ fixed:

$$
\frac{\partial \ell_n}{\partial\mu} = \frac1v\sum_{i=1}^n (X_i - \mu), \qquad \frac{\partial\ell_n}{\partial v} = -\frac{n}{2v} + \frac{1}{2v^2}\sum_{i=1}^n (X_i - \mu)^2 .
$$

The first is zero exactly when $\sum_i X_i = n\mu$, that is, $\mu = \bar X_n$. Putting this into the second and multiplying by $2v^2/n$: $v = \frac1n\sum_i (X_i - \bar X_n)^2$. So the only critical point is

$$
\hat\mu_n = \bar X_n, \qquad \hat\sigma_n^2 = S_n = \frac1n\sum_{i=1}^n (X_i - \bar X_n)^2 ,
$$

the pair on the slides.

*Is it the global maximum?* Here Theorem 5.6 does not apply directly, because $\ell_n$ is *not* concave in $(\mu, v)$: the entry $\frac{\partial^2\ell_n}{\partial v^2} = \frac{n}{2v^2} - \frac{1}{v^3}\sum_i (X_i - \mu)^2$ is positive whenever $v > \frac2n\sum_i(X_i - \mu)^2$, and a concave function needs non-positive diagonal Hessian entries (take $\mathbf{x} = (0, 1)$ in the quadratic form). We argue in two stages instead, maximizing first over $\mu$ and then over $v$.

Stage 1. For every $\mu$,

$$
\sum_{i=1}^n (X_i - \mu)^2 = \sum_{i=1}^n \big((X_i - \bar X_n) + (\bar X_n - \mu)\big)^2 = \sum_{i=1}^n (X_i - \bar X_n)^2 + n(\bar X_n - \mu)^2 ,
$$

because the cross term $2(\bar X_n - \mu)\sum_i (X_i - \bar X_n)$ vanishes ($\sum_i X_i = n\bar X_n$). So for every fixed $v$ the sum of squares, and hence $-\ell_n$, is smallest at $\mu = \bar X_n$: $\ell_n(\mu, v) \le \ell_n(\bar X_n, v)$, with equality only if $\mu = \bar X_n$.

Stage 2. The function $g(v) = \ell_n(\bar X_n, v) = -\frac n2\log(2\pi) - \frac n2\log v - \frac{nS_n}{2v}$ has $g'(v) = -\frac{n}{2v} + \frac{nS_n}{2v^2} = \frac{n}{2v^2}(S_n - v)$. If $S_n > 0$, this is positive for $v < S_n$ and negative for $v > S_n$, so $g$ has its unique maximum at $v = S_n$.

Combining, $\ell_n(\mu, v) \le g(v) \le g(S_n)$ for all $(\mu, v)$, with equality only at $(\bar X_n, S_n)$. The maximum value is $\ell_n(\bar X_n, S_n) = -\frac n2\log(2\piS_n) - \frac n2$. (If all observations are equal, $S_n = 0$ and the likelihood grows without bound as $v \to 0$: no MLE. For continuous data this has probability 0.)

> **Worked example 5.9: five measurements**
>
> A length is measured five times: $9.8, 10.4, 10.1, 9.6, 10.6$ (in mm). Model: i.i.d. $\mathcal{N}(\mu, \sigma^2)$.
>
> $\hat\mu = 50.5/5 = 10.1$. The deviations are $-0.3, 0.3, 0, -0.5, 0.5$, with squares $0.09, 0.09, 0, 0.25, 0.25$ summing to $0.68$. So $\hat\sigma^2 = 0.68/5 = 0.136$ and $\hat\sigma = \sqrt{0.136} \approx 0.3688$ mm.
>
> The maximum log-likelihood is $-\tfrac52\log(2\pi \times 0.136) - \tfrac52 \approx -2.1069$. For comparison, the unbiased variance estimate $0.68/4 = 0.17$ gives $\ell(10.1, 0.17) = -\tfrac52\log(2\pi\times 0.17) - \tfrac{0.68}{2 \times 0.17} \approx -2.1648$, lower, as it must be.

Two lessons. First, *the MLE need not be unbiased*: Chapter 3 showed that $\mathbb{E}[S_n] = \frac{n-1}{n}\sigma^2$. Maximum likelihood optimizes fit to the data, not the average error. Second, *the MLE of a function of the parameter is the function of the MLE*: the MLE of $\sigma = \sqrt v$ is $\sqrt{S_n}$. *Beyond the course*, the general statement: if $\eta = g(\theta)$ with $g$ one-to-one, the likelihood written in terms of $\eta$ is $\eta \mapsto L_n(g^{-1}(\eta))$, which is maximized exactly at $\eta = g(\hat\theta)$. This is called the invariance of the MLE, and it is what justified $e^{-\hat\lambda}$ in Worked example 5.8 as the MLE of the probability of a quiet hour (the map $\lambda \mapsto e^{-\lambda}$ is one-to-one on $(0, \infty)$).

## 5.8 When calculus is not enough: boundaries, supports and corners

The recipe "differentiate and set to zero" works, in the lecture's estimate, about 80% of the time. Rigollet's advice for the rest is to draw the function, or at least picture it, before differentiating: likelihoods are built from squares, square roots and logs, whose shapes you know. If the picture does not go up and then come down inside $\Theta$, the maximum is on the boundary, and a symptom of having missed this is an equation like "$1/\hat\theta = 0$", which has no solution.

### The uniform model: the maximum sits on a jump

Let $X_1, \ldots, X_n$ be i.i.d. uniform on $[0, \theta]$, $\theta \in (0, \infty)$, with density $f_\theta(x) = \frac1\theta\mathbb{1}(0 \le x \le \theta)$. The indicator $\mathbb{1}(\cdot)$ equals 1 when the condition holds and 0 otherwise. For non-negative data,

$$
L_n(x_1, \ldots, x_n; \theta) = \prod_{i=1}^n \frac1\theta\mathbb{1}(x_i \le \theta) = \theta^{-n}\,\mathbb{1}\big(\theta \ge \max_i x_i\big),
$$

because all $n$ conditions $x_i \le \theta$ hold exactly when the largest $x_i$ is at most $\theta$. So the likelihood is 0 for $\theta < \max_i x_i$ (a parameter that declares an observed value impossible is ruled out), and it equals $\theta^{-n}$, a strictly decreasing function, for $\theta \ge \max_i x_i$. The largest value is at the left end of that range:

$$
\hat\theta_n^{\mathrm{MLE}} = \max_{1 \le i \le n} X_i =: M_n .
$$

The derivative of $\theta^{-n}$ is $-n\theta^{-n-1}$, which is never zero; solving $\ell_n'(\theta) = -n/\theta = 0$ leads to exactly the impossible "$1/\hat\theta = 0$" of the lecture. The maximum is at a point where the likelihood *jumps*, and calculus cannot see jumps.

> **Worked example 5.10: the uniform model on five points**
>
> Data: $0.8, 2.3, 1.7, 3.1, 0.4$. The likelihood is $0$ for $\theta < 3.1$ and $\theta^{-5}$ for $\theta \ge 3.1$. Values: $L(3.0) = 0$; $L(3.1) = 3.1^{-5} \approx 0.003493$; $L(3.5) \approx 0.001904$; $L(4) = 4^{-5} \approx 0.000977$. So $\hat\theta = 3.1$.
>
> Notice that the MLE can only be too small: $M_n \le \theta^\ast$ always. Chapter 3 computed its bias, $-\theta/(n+1)$, and showed that the rescaled maximum $\frac{n+1}{n}M_n$ is unbiased. The MLE gives up unbiasedness here too.

The figure shows this likelihood next to a smooth concave one.

<!-- visual:f5-4 -->

In the left panel the curve is zero up to the largest observation, jumps, and then decreases; the maximum is the top of the jump, where the slope is not zero but undefined. In the right panel, the Bernoulli log-likelihood of Worked example 5.7, the maximum is a smooth hilltop with a horizontal tangent.

The same thing happens whenever the support of $f_\theta$ moves with $\theta$. For the *shifted exponential* density $f_\theta(x) = e^{-(x - \theta)}\mathbb{1}(x \ge \theta)$, $\theta \in \mathbb{R}$, the likelihood is $e^{n\theta - \sum_i x_i}\,\mathbb{1}(\theta \le \min_i x_i)$, increasing up to the smallest observation and zero after it. So $\hat\theta = \min_i X_i$; for the data $5.3, 4.9, 6.2, 5.0$, $\hat\theta = 4.9$. Problem Set 3 contains a Pareto-type version of this (Exercise 11).

### A parameter set with an edge

A maximum can also be on the boundary because $\Theta$ stops. Suppose the coin of Worked example 5.7 is known not to favour heads, so $\Theta = [0, 0.5]$. The log-likelihood $7\log p + 3\log(1 - p)$ has derivative $7/p - 3/(1 - p)$, which is positive for every $p < 0.7$, so on $[0, 0.5]$ it increases all the way and the MLE is the endpoint $\hat p = 0.5$, where the derivative is $14 - 6 = 8 \ne 0$. In general this constrained MLE is $\min(\bar X_n, 0.5)$. This is the lecture's picture of a log-likelihood increasing on a finite interval, whose maximum is attained at the right end.

### A corner: the Laplace model and the median

For the *Laplace* (double exponential) location model, $f_\theta(x) = \frac12 e^{-|x - \theta|}$, $\theta \in \mathbb{R}$, the log-likelihood is

$$
\ell_n(\theta) = -n\log 2 - \sum_{i=1}^n |X_i - \theta| ,
$$

so maximizing the likelihood means minimizing the sum of absolute deviations $\sum_i |X_i - \theta|$. Each $-|X_i - \theta|$ is concave (a downward "V"), so $\ell_n$ is concave, but it has corners at the data points and no derivative there. Between data points the slope is easy to count: $-|x - \theta|$ has slope $+1$ if $x > \theta$ and $-1$ if $x < \theta$, so

$$
\ell_n'(\theta) = \#\{i : X_i > \theta\} - \#\{i : X_i < \theta\} \qquad (\theta \text{ not a data point}).
$$

The slope is positive while more than half of the points lie above $\theta$ and negative once more than half lie below. The log-likelihood therefore climbs until $\theta$ reaches the middle of the data and falls after it: the MLE is the **sample median**. If $n$ is odd it is the unique middle observation. If $n$ is even, the slope is exactly 0 between the two middle observations, and *every* point of that interval is a maximizer: the MLE exists but is not unique, as Theorem 5.6 allows for a concave, not strictly concave, function.

> **Worked example 5.11: Laplace data, odd and even**
>
> Five observations: $1.2, -0.4, 3.5, 0.9, 2.0$. Sorted: $-0.4, 0.9, 1.2, 2.0, 3.5$; the median is $1.2$. The sum of absolute deviations is $5.0$ at $\theta = 1.2$, against $5.3$ at $\theta = 0.9$, $5.3$ at $\theta = 1.5$ and $5.8$ at $\theta = 2.0$. So $\hat\theta = 1.2$.
>
> Add a sixth observation, $5.0$. The two middle values are now $1.2$ and $2.0$, and the sum of absolute deviations equals $8.8$ at every $\theta \in [1.2, 2.0]$ (for instance at $1.2$, $1.6$ and $2.0$), while it is $9.4$ at $0.9$ and $9.8$ at $2.5$. Every point of $[1.2, 2.0]$ is an MLE.

The Laplace model is a useful contrast with the Gaussian. The Gaussian log-likelihood penalizes squared deviations and is maximized by the mean; the Laplace one penalizes absolute deviations and is maximized by the median, which is much less sensitive to a single wild observation. The choice of model *is* the choice of estimator.

## 5.9 Consistency of the maximum likelihood estimator

### The theorem of the course

We built the MLE by minimizing an *estimate* of the function $\theta \mapsto \mathrm{KL}(\mathbb{P}_{\theta^\ast}, \mathbb{P}_\theta)$, whose minimizer is $\theta^\ast$ (Theorem 5.4). As $n$ grows, the estimate approaches the function, so we expect the minimizer of the estimate to approach $\theta^\ast$. That is the content of the first half of the main theorem of Lecture 3.

> **Theorem 5.7 (consistency and asymptotic normality of the MLE, Lecture 3 slides)**
>
> Let $\theta^\ast \in \Theta$ be the true parameter. Assume: (1) the model is identified; (2) for all $\theta \in \Theta$, the support of $\mathbb{P}_\theta$ does not depend on $\theta$; (3) $\theta^\ast$ is not on the boundary of $\Theta$; (4) the Fisher information $I(\theta)$ is invertible in a neighbourhood of $\theta^\ast$; (5) a few more technical conditions. Then $\hat\theta_n^{\mathrm{MLE}} \to \theta^\ast$ in probability with respect to $\mathbb{P}_{\theta^\ast}$, and $\sqrt n\,\big(\hat\theta_n^{\mathrm{MLE}} - \theta^\ast\big) \xrightarrow{(d)} \mathcal{N}\big(0, I(\theta^\ast)^{-1}\big)$.

The second conclusion, and the Fisher information $I(\theta)$ that appears in condition (4), are the subject of Chapter 6. Here we concentrate on the first conclusion: the MLE is (weakly) **consistent**, in the sense of Chapter 3: for every $\varepsilon > 0$, $\mathbb{P}_{\theta^\ast}\big(|\hat\theta_n - \theta^\ast| > \varepsilon\big) \to 0$. The course does not prove the theorem in general, and its "technical conditions" are left unstated. We do three things instead: verify consistency directly in the examples, explain why it should hold, and prove it completely in two important special cases.

### Consistency in the examples

- **Bernoulli and Poisson.** $\hat\theta = \bar X_n \to \mathbb{E}_{\theta^\ast}[X] = \theta^\ast$ by the law of large numbers (Chapter 2), almost surely and therefore in probability.
- **Gaussian.** $\hat\mu = \bar X_n \to \mu$ by the LLN. For the variance, expand the square: $S_n = \frac1n\sum_i X_i^2 - \bar X_n^2$. The LLN gives $\frac1n\sum_i X_i^2 \to \mathbb{E}[X^2] = \sigma^2 + \mu^2$ and $\bar X_n \to \mu$, and the continuous mapping theorem (Chapter 2) gives $S_n \to \sigma^2 + \mu^2 - \mu^2 = \sigma^2$.
- **Uniform.** The MLE $M_n = \max_i X_i$ is never above $\theta^\ast$, and for $0 < \varepsilon < \theta^\ast$ it is below $\theta^\ast - \varepsilon$ only if every observation is, so by independence $\mathbb{P}(|M_n - \theta^\ast| > \varepsilon) = \mathbb{P}(M_n < \theta^\ast - \varepsilon) = (1 - \varepsilon/\theta^\ast)^n \to 0$. With $\theta^\ast = 2$ and $\varepsilon = 0.1$ the probability is $0.95^n$: about $0.5987$ for $n = 10$, $0.0769$ for $n = 50$ and $0.0059$ for $n = 100$.

The uniform model violates condition (2) of Theorem 5.7, since the support $[0, \theta]$ moves with $\theta$, and yet its MLE is consistent. The conditions of the theorem are *sufficient*, not necessary. (Condition (2) matters for the second conclusion: Chapter 3 showed that $M_n$ approaches $\theta^\ast$ at the rate $1/n$, not $1/\sqrt n$, so the Gaussian limit fails.)

### Why maximum likelihood is consistent

Divide the log-likelihood by $n$. For each fixed $\theta$, the LLN gives

$$
\frac1n\ell_n(\theta) = \frac1n\sum_{i=1}^n \log p_\theta(X_i) \xrightarrow[n \to \infty]{} \mathbb{E}_{\theta^\ast}\big[\log p_\theta(X)\big] = \mathbb{E}_{\theta^\ast}\big[\log p_{\theta^\ast}(X)\big] - \mathrm{KL}(\mathbb{P}_{\theta^\ast}, \mathbb{P}_\theta) .
$$

The random curve $\theta \mapsto \frac1n\ell_n(\theta)$, whose maximizer is the MLE, approaches the deterministic curve "constant minus KL", whose unique maximizer is $\theta^\ast$. This is the convergence you saw in Figure f5-2. The gap in the argument is that the LLN holds *for each $\theta$ separately*, while the maximizer depends on the whole curve: in principle the random curve could stay close to the limit at every fixed point and still have a far-away spike. The "technical conditions" of the theorem exist to rule this out. In two cases the gap closes with elementary tools.

> **Theorem 5.8 (consistency for a finite parameter set)**
>
> Suppose $\Theta$ is finite, the model is identified, and $\mathbb{E}_{\theta^\ast}|\log p_\theta(X)|$ is finite for every $\theta \in \Theta$. Then $\mathbb{P}_{\theta^\ast}\big(\theta^\ast \text{ is the unique maximizer of } \ell_n\big) \to 1$. In particular the MLE exists with probability tending to 1 and $\mathbb{P}_{\theta^\ast}(\hat\theta_n^{\mathrm{MLE}} = \theta^\ast) \to 1$.

**Proof.** Fix $\theta \ne \theta^\ast$ and consider the average log-likelihood ratio $D_n(\theta) = \frac1n\big(\ell_n(\theta) - \ell_n(\theta^\ast)\big) = \frac1n\sum_{i=1}^n \log\frac{p_\theta(X_i)}{p_{\theta^\ast}(X_i)}$. It is an average of i.i.d. terms with finite expectation $\mathbb{E}_{\theta^\ast}\big[\log\frac{p_\theta(X)}{p_{\theta^\ast}(X)}\big] = -\mathrm{KL}(\mathbb{P}_{\theta^\ast}, \mathbb{P}_\theta)$, which is strictly negative by Theorem 5.4. Call it $-k_\theta$ with $k_\theta > 0$. By the LLN, $D_n(\theta) \to -k_\theta$ in probability, so

$$
\mathbb{P}_{\theta^\ast}\big(\ell_n(\theta) \ge \ell_n(\theta^\ast)\big) = \mathbb{P}_{\theta^\ast}\big(D_n(\theta) \ge 0\big) \le \mathbb{P}_{\theta^\ast}\big(|D_n(\theta) + k_\theta| \ge k_\theta\big) \xrightarrow[n \to \infty]{} 0 .
$$

(If $D_n(\theta) \ge 0$, then $D_n(\theta) + k_\theta \ge k_\theta$.) The point $\theta^\ast$ fails to be the unique maximizer only if $\ell_n(\theta) \ge \ell_n(\theta^\ast)$ for at least one $\theta \ne \theta^\ast$. By the union bound, the probability of that is at most $\sum_{\theta \ne \theta^\ast}\mathbb{P}_{\theta^\ast}\big(\ell_n(\theta) \ge \ell_n(\theta^\ast)\big)$, a *finite* sum of terms that each tend to 0. ∎

Finiteness is used exactly once, in the union bound: with infinitely many competitors, each improbable individually, one of them could still win. The second case replaces finiteness by concavity, which covers most models of this chapter.

> **Theorem 5.9 (consistency for concave log-likelihoods in one dimension)**
>
> Suppose $\Theta$ is an open interval of $\mathbb{R}$, the model is identified, $\mathbb{E}_{\theta^\ast}|\log p_\theta(X)|$ (or the same with $f_\theta$) is finite for every $\theta \in \Theta$, and for every possible sample the log-likelihood $\theta \mapsto \ell_n(\theta)$ is real-valued (finite) and concave on $\Theta$. (Finiteness holds for the Bernoulli, Poisson and Laplace models below; it is what makes $\ell_n$ continuous in the existence step of the proof.) Then for every $\varepsilon > 0$, with probability tending to 1, the MLE exists and every maximizer of $\ell_n$ lies in $(\theta^\ast - \varepsilon, \theta^\ast + \varepsilon)$. In particular the MLE is consistent.

We use concavity in its *chord form*: for $u, w \in \Theta$ and $t \in [0, 1]$,

$$
h\big(tu + (1 - t)w\big) \ge t\,h(u) + (1 - t)\,h(w) ,
$$

which says that the graph lies above each of its chords. If $h'' \le 0$ this follows from Definition 5.5: the function $D(t) = h(tu + (1 - t)w) - t\,h(u) - (1 - t)\,h(w)$ satisfies $D(0) = D(1) = 0$ and $D''(t) = (u - w)^2 h''(\cdot) \le 0$, so $D'$ is non-increasing; by the mean value theorem $D'(c) = 0$ for some $c \in (0, 1)$, so $D' \ge 0$ on $[0, c]$ and $D' \le 0$ on $[c, 1]$, which makes $D \ge D(0) = 0$ on $[0, c]$ and $D \ge D(1) = 0$ on $[c, 1]$. For non-differentiable concave functions such as the Laplace log-likelihood, the chord form is the definition.

**Proof of Theorem 5.9.** Shrinking $\varepsilon$ only strengthens the conclusion, so assume $a = \theta^\ast - \varepsilon$ and $b = \theta^\ast + \varepsilon$ both lie in $\Theta$ (possible because $\Theta$ is open). Let $G_n$ be the event $\{\ell_n(a) < \ell_n(\theta^\ast) \text{ and } \ell_n(b) < \ell_n(\theta^\ast)\}$. The proof of Theorem 5.8, applied to the two competitors $a$ and $b$, shows $\mathbb{P}_{\theta^\ast}(G_n) \to 1$. We show that on $G_n$ the conclusion holds.

*No maximizer outside $(a, b)$.* Take $\theta > b$. Then $b$ lies strictly between $\theta^\ast$ and $\theta$, so $b = t\theta^\ast + (1 - t)\theta$ with $t = (\theta - b)/(\theta - \theta^\ast) \in (0, 1)$. If we had $\ell_n(\theta) \ge \ell_n(\theta^\ast)$, the chord inequality would give $\ell_n(b) \ge t\,\ell_n(\theta^\ast) + (1 - t)\,\ell_n(\theta) \ge \ell_n(\theta^\ast)$, contradicting $G_n$. So $\ell_n(\theta) < \ell_n(\theta^\ast)$ for every $\theta > b$, and symmetrically for every $\theta < a$. No point outside $(a, b)$ can be a maximizer, and neither can $a$ or $b$ themselves.

*A maximizer exists.* A concave function on an open interval is continuous, so $\ell_n$ attains a largest value on the closed interval $[a, b]$, at some point $\hat\theta$. That value is at least $\ell_n(\theta^\ast)$, which beats every point outside $(a, b)$; so $\hat\theta$ is a global maximizer, and it lies in $(a, b)$.

Hence on $G_n$ the MLE exists and $|\hat\theta_n - \theta^\ast| < \varepsilon$, so $\mathbb{P}_{\theta^\ast}(|\hat\theta_n - \theta^\ast| < \varepsilon) \ge \mathbb{P}_{\theta^\ast}(G_n) \to 1$. ∎

The theorem applies to the Bernoulli and Poisson models (log-likelihoods $S\log p + (n - S)\log(1 - p)$ and $-n\lambda + S\log\lambda - \text{const}$ are sums of concave functions), to the Gaussian mean with known variance, to the Laplace model (so the sample median is consistent for the centre of a Laplace distribution), and to several models of Problem Set 3 (Exercises 10 and 14). Notice what it does *not* need: no closed-form formula for the MLE and no differentiability. Concavity plus the law of large numbers at just three points, $a$, $\theta^\ast$ and $b$, is enough.

### Limitations

Consistency is a statement about the *right* model. *Beyond the course*, if the data actually come from a distribution $\mathbb{P}$ that is not in the model, the same LLN argument shows that $\frac1n\ell_n(\theta) \to \mathbb{E}_{\mathbb{P}}[\log p_\theta(X)] = \text{const} - \mathrm{KL}(\mathbb{P}, \mathbb{P}_\theta)$, so the MLE heads for the member of the model *closest to the truth in KL divergence*, which is a sensible target but not a "true parameter". For example, fitting a Poisson model to counts with mean $m$ that are not Poisson, $\hat\lambda = \bar X_n \to m$: the MLE finds the Poisson distribution with the right mean. Consistency can also fail when the number of parameters grows with the sample size; Exercise 18 shows the classical example, in which the MLE of a variance converges to half of the true value. And consistency says nothing about *how fast* the MLE approaches $\theta^\ast$ or how large its error is for a given $n$; that is the second conclusion of Theorem 5.7 and the subject of the next chapter.

## 5.10 Exercises

1. **(Concept)** (a) A fitted model satisfies $\mathrm{TV}(\mathbb{P}_{\hat\theta}, \mathbb{P}_{\theta^\ast}) \le 0.05$, and the true probability of the event $\{X > 7\}$ is $0.30$. What can you say about the fitted probability $\mathbb{P}_{\hat\theta}(X > 7)$? (b) What can you say if instead you only know $\mathrm{KL}(\mathbb{P}_{\theta^\ast}, \mathbb{P}_{\hat\theta}) \le 0.05$? Use Pinsker's inequality from Section 5.3. (c) A classmate computes $L(0.7) \approx 0.0022$ in Worked example 5.7 and concludes "there is a 0.22% chance that $p = 0.7$". Explain the error.
2. **(Computation)** (Adapted from Problem Set 3, Problem 4.2.) For $p, q \in [0, 1]$, compute $\mathrm{TV}(\mathrm{Ber}(p), \mathrm{Ber}(q))$, once with the formula of Theorem 5.1 and once by listing all events.
3. **(Computation)** (Adapted from Problem Set 3, Problem 4.1.) Compute the total variation distance between the uniform distributions on $[0, s]$ and $[0, t]$, where $0 < s \le t$. Identify the event $A^\ast$ and evaluate for $s = 1$, $t = 4$.
4. **(Proof)** (Adapted from Problem Set 3, Problem 4.3.) Let $X_1, \ldots, X_n$ be i.i.d. $\mathrm{Ber}(p)$, $p \in [0, 1]$. Show that $\mathrm{TV}(\mathrm{Ber}(\bar X_n), \mathrm{Ber}(p)) \to 0$ in probability.
5. **(Proof)** (Adapted from Problem Set 3, Problem 4.4.) Show that $\mathrm{Poi}(1/n)$ converges in total variation to the Dirac distribution $\delta_0$ (the law of a variable that always equals 0). Give the exact distance for $n = 1, 10, 100$.
6. **(Computation)** (Adapted from Problem Set 3, Problem 3.2.) Compute $\mathrm{KL}(\mathrm{Ber}(a), \mathrm{Ber}(b))$ for $a, b \in (0, 1)$. Evaluate both $\mathrm{KL}(\mathrm{Ber}(0.5), \mathrm{Ber}(0.9))$ and $\mathrm{KL}(\mathrm{Ber}(0.9), \mathrm{Ber}(0.5))$, and say what happens as $b \to 0$ with $a$ fixed.
7. **(Computation)** Generalizing Problem Set 3, Problem 3.1: compute $\mathrm{KL}\big(\mathcal{N}(\mu_1, \sigma_1^2), \mathcal{N}(\mu_2, \sigma_2^2)\big)$. Check that it reduces to Worked example 5.5 when $\sigma_1 = \sigma_2$, and evaluate it for $\mathcal{N}(0, 1)$ and $\mathcal{N}(0, 4)$ in both orders.
8. **(Proof)** (a) For $\mathbb{P}$ uniform on $[0, 1]$ and $\mathbb{Q}$ uniform on $[0, 2]$, compute $\mathrm{TV}(\mathbb{P}, \mathbb{Q})$, $\mathrm{KL}(\mathbb{P}, \mathbb{Q})$ and $\mathrm{KL}(\mathbb{Q}, \mathbb{P})$. (b) Let $J(\mathbb{P}, \mathbb{Q}) = \tfrac12\big(\mathrm{KL}(\mathbb{P}, \mathbb{Q}) + \mathrm{KL}(\mathbb{Q}, \mathbb{P})\big)$, the symmetrized divergence. Show that $J$ is symmetric but violates the triangle inequality, using $\mathcal{N}(0, 1)$, $\mathcal{N}(1, 1)$, $\mathcal{N}(2, 1)$.
9. **(Computation)** Decide whether each function on the given domain is concave, strictly concave, or neither, using the Hessian; find its critical points and say whether they are global maxima. (a) $h(\theta) = -\theta_1^2 + \theta_1\theta_2 - \theta_2^2$ on $\mathbb{R}^2$. (b) $h(\theta) = \theta_1\theta_2$ on $\mathbb{R}^2$. (c) $h(\theta) = \log\theta_1 + \log\theta_2 - \theta_1 - \theta_2$ on $(0, \infty)^2$.
10. **(Computation)** (Adapted from Problem Set 3, Problem 1.1.) Find the MLE of $\theta > 0$ for the Pareto density $f_\theta(x) = \theta\tau^\theta x^{-(\theta + 1)}\mathbb{1}(x \ge \tau)$, with $\tau > 0$ known. Evaluate it for $\tau = 1$ and the data $1.5, 2.0, 1.2, 3.0$, and show that it is consistent.
11. **(Computation)** (Adapted from Problem Set 3, Problem 1.2.) Find the MLE of $\theta > 0$ for $f_\theta(x) = \tau\theta^\tau x^{-(\tau + 1)}\mathbb{1}(x \ge \theta)$, with $\tau > 0$ known. Evaluate it for $\tau = 2$ and the data $3.2, 2.5, 4.1$.
12. **(Computation)** (Adapted from Problem Set 3, Problem 1.3.) Find the MLE of $\theta > 0$ for $f_\theta(x) = \sqrt\theta\,x^{\sqrt\theta - 1}\mathbb{1}(0 \le x \le 1)$. Show that the log-likelihood is not concave in $\theta$ for every sample, yet the critical point is the global maximum. Evaluate for the data $0.5, 0.8, 0.9, 0.6$.
13. **(Computation)** (Adapted from Problem Set 3, Problem 1.4.) Find the MLE of $\theta > 0$ for the Rayleigh density $f_\theta(x) = \frac{x}{\theta^2}\exp\big(-\frac{x^2}{2\theta^2}\big)\mathbb{1}(x \ge 0)$. Evaluate for the data $1.0, 2.0, 1.5, 0.5$.
14. **(Computation)** (Adapted from Problem Set 3, Problem 1.5.) Find the MLE of $\theta > 0$ for the Weibull-type density $f_\theta(x) = \theta\tau x^{\tau - 1}\exp(-\theta x^\tau)\mathbb{1}(x \ge 0)$, with $\tau > 0$ known. Evaluate for $\tau = 2$ and the data $0.5, 1.0, 1.5$.
15. **(Proof)** (Adapted from Problem Set 3, Problem 2.) Let $X_1, \ldots, X_n$ be i.i.d. $\mathcal{N}(\theta, \theta)$ for an unknown $\theta > 0$ (mean and variance both equal $\theta$). Compute the MLE, prove that it is the global maximizer, show that it is consistent, and evaluate it for the data $1.8, 3.1, 0.7, 2.4$.
16. **(Proof)** Uniform model on $[0, \theta]$. (a) Compute $\mathrm{KL}(\mathrm{Unif}[0, \theta^\ast], \mathrm{Unif}[0, \theta])$ for all $\theta > 0$ and check Theorem 5.4. (b) Show that the estimated divergence "constant $- \frac1n\sum_i \log f_\theta(X_i)$" is minimized at $M_n = \max_i X_i$. (c) How large must $n$ be for $\mathbb{P}(M_n < 0.99\,\theta^\ast) \le 0.05$?
17. **(Application)** Beyond the course: genetics. Under Hardy–Weinberg equilibrium, the genotypes AA, Aa, aa occur with probabilities $\theta^2$, $2\theta(1 - \theta)$, $(1 - \theta)^2$, where $\theta$ is the frequency of allele A. A sample of 100 individuals contains 40 AA, 44 Aa and 16 aa. Find the MLE of $\theta$, explain it as an allele count, and compute the expected genotype counts under the fitted model.
18. **(Proof)** Beyond the course: an inconsistent MLE (Neyman and Scott). For $i = 1, \ldots, n$ we observe two independent measurements $X_{i1}, X_{i2} \sim \mathcal{N}(\mu_i, \sigma^2)$ of item $i$, all $2n$ variables independent; the unknown parameters are $\mu_1, \ldots, \mu_n$ and $\sigma^2$. Find the MLE of $\sigma^2$, show that it converges in probability to $\sigma^2/2$, and explain why Theorem 5.7 does not apply.

### Solutions

> **Solution 5.1**
>
> (a) By Definition 5.1, $|\mathbb{P}_{\hat\theta}(A) - \mathbb{P}_{\theta^\ast}(A)| \le 0.05$ for every event, so $\mathbb{P}_{\hat\theta}(X > 7) \in [0.25, 0.35]$.
>
> (b) The KL value has no direct reading as a bound on probabilities. With Pinsker's inequality, $\mathrm{TV} \le \sqrt{0.05/2} = \sqrt{0.025} \approx 0.1581$, so $\mathbb{P}_{\hat\theta}(X > 7) \in [0.1419, 0.4581]$: a much weaker statement, obtained only through an inequality the course does not cover.
>
> (c) $L(0.7)$ is the probability of the *observed sequence* computed under the assumption $p = 0.7$; it is not a probability of $p$. The parameter is a fixed unknown number, and $p \mapsto L(p)$ is not a probability distribution: its integral over $[0, 1]$ is $1/1320$, not 1. What the likelihood supports are comparisons: the data are about 2.28 times as probable under $p = 0.7$ as under $p = 0.5$.

> **Solution 5.2**
>
> The pmfs on $E = \{0, 1\}$ are $(1 - p, p)$ and $(1 - q, q)$. Formula: $\tfrac12\big(|(1 - p) - (1 - q)| + |p - q|\big) = \tfrac12(|q - p| + |p - q|) = |p - q|$.
>
> Events: $\emptyset$ and $E$ give difference 0; $\{1\}$ gives $p - q$; $\{0\}$ gives $(1 - p) - (1 - q) = q - p$. The largest absolute value is $|p - q|$. So $\mathrm{TV}(\mathrm{Ber}(p), \mathrm{Ber}(q)) = |p - q|$; for example $0.4$ for $p = 0.5$, $q = 0.9$.

> **Solution 5.3**
>
> Densities: $f = \frac1s$ on $[0, s]$, $g = \frac1t$ on $[0, t]$. If $s = t$ the distance is 0. If $s < t$, then $f > g$ exactly on $A^\ast = [0, s]$ (where $\frac1s > \frac1t$), and $f = 0 < g$ on $(s, t]$.
>
> By Theorem 5.1, $\mathrm{TV} = \mathbb{P}(A^\ast) - \mathbb{Q}(A^\ast) = 1 - \frac st$. Check with the integral: $\tfrac12\big(\int_0^s (\tfrac1s - \tfrac1t)\,dx + \int_s^t \tfrac1t\,dx\big) = \tfrac12\big((1 - \tfrac st) + \tfrac{t - s}{t}\big) = 1 - \tfrac st$. The formula also gives 0 when $s = t$.
>
> For $s = 1$, $t = 4$: $\mathrm{TV} = 0.75$. The event "$X \le 1$" has probability 1 under the first law and $0.25$ under the second.

> **Solution 5.4**
>
> Since $\bar X_n \in [0, 1]$, $\mathrm{Ber}(\bar X_n)$ is a well-defined (random) distribution, and by Exercise 2, $\mathrm{TV}(\mathrm{Ber}(\bar X_n), \mathrm{Ber}(p)) = |\bar X_n - p|$.
>
> By the law of large numbers, $\bar X_n \to \mathbb{E}[X_1] = p$ in probability: for every $\varepsilon > 0$, $\mathbb{P}(|\bar X_n - p| > \varepsilon) \to 0$. That is exactly the statement that the total variation converges to 0 in probability. (A quantitative version: Chebyshev's inequality gives $\mathbb{P}(|\bar X_n - p| > \varepsilon) \le \frac{p(1 - p)}{n\varepsilon^2} \le \frac{1}{4n\varepsilon^2}$.) In words: the fitted Bernoulli model gets every probability right up to an error that vanishes as $n$ grows.

> **Solution 5.5**
>
> The pmf of $\mathrm{Poi}(1/n)$ is $p_n(k) = e^{-1/n}(1/n)^k/k!$; the pmf of $\delta_0$ is $q(0) = 1$ and $q(k) = 0$ for $k \ge 1$. By Theorem 5.1,
>
> $\mathrm{TV} = \tfrac12\Big(|p_n(0) - 1| + \sum_{k \ge 1} p_n(k)\Big) = \tfrac12\Big((1 - e^{-1/n}) + (1 - e^{-1/n})\Big) = 1 - e^{-1/n}$,
>
> using $\sum_{k \ge 1} p_n(k) = 1 - p_n(0)$.
>
> Since $e^{-x} \ge 1 - x$ for $x \ge 0$ (the function $e^{-x} - 1 + x$ is 0 at $x = 0$ and has derivative $1 - e^{-x} \ge 0$), we get $0 \le \mathrm{TV} \le 1/n \to 0$.
>
> Values: $1 - e^{-1} \approx 0.6321$ for $n = 1$, $1 - e^{-0.1} \approx 0.0952$ for $n = 10$, $1 - e^{-0.01} \approx 0.00995$ for $n = 100$. The maximizing event is $A^\ast = \{1, 2, \ldots\}$, where the Poisson law has more mass than $\delta_0$: $\mathrm{Poi}(1/n)$ gives it probability $1 - e^{-1/n}$ and $\delta_0$ gives it 0.

> **Solution 5.6**
>
> On $\{0, 1\}$ the pmfs are $(1 - a, a)$ and $(1 - b, b)$, so by Definition 5.2
>
> $\mathrm{KL}(\mathrm{Ber}(a), \mathrm{Ber}(b)) = a\log\dfrac ab + (1 - a)\log\dfrac{1 - a}{1 - b}$.
>
> With $a = 0.5$, $b = 0.9$: $0.5\log\frac{0.5}{0.9} + 0.5\log\frac{0.5}{0.1} = 0.5(-0.58779) + 0.5(1.60944) \approx 0.5108$.
>
> With $a = 0.9$, $b = 0.5$: $0.9\log 1.8 + 0.1\log 0.2 = 0.9(0.58779) + 0.1(-1.60944) \approx 0.5290 - 0.1609 = 0.3681$.
>
> The two directions differ, as in the interactive i5-1. By Theorem 5.3, the divergence is 0 only when $a = b$. As $b \to 0$ with $a > 0$ fixed, the term $a\log(a/b) \to +\infty$ while the other term stays bounded, so the divergence blows up: a model that makes "1" almost impossible is infinitely far, in KL, from a truth that produces ones.

> **Solution 5.7**
>
> With $f$ the $\mathcal{N}(\mu_1, \sigma_1^2)$ density and $g$ the $\mathcal{N}(\mu_2, \sigma_2^2)$ density,
>
> $\log\dfrac{f(x)}{g(x)} = \log\dfrac{\sigma_2}{\sigma_1} - \dfrac{(x - \mu_1)^2}{2\sigma_1^2} + \dfrac{(x - \mu_2)^2}{2\sigma_2^2}$.
>
> Take the expectation under $X \sim \mathcal{N}(\mu_1, \sigma_1^2)$. First, $\mathbb{E}[(X - \mu_1)^2] = \sigma_1^2$. Second, writing $X - \mu_2 = (X - \mu_1) + (\mu_1 - \mu_2)$ and expanding, the cross term has expectation 0, so $\mathbb{E}[(X - \mu_2)^2] = \sigma_1^2 + (\mu_1 - \mu_2)^2$. Hence
>
> $\mathrm{KL} = \log\dfrac{\sigma_2}{\sigma_1} + \dfrac{\sigma_1^2 + (\mu_1 - \mu_2)^2}{2\sigma_2^2} - \dfrac12$.
>
> If $\sigma_1 = \sigma_2 = \sigma$: the log is 0 and $\frac{\sigma^2}{2\sigma^2} - \frac12 = 0$, leaving $\frac{(\mu_1 - \mu_2)^2}{2\sigma^2}$, as in Worked example 5.5.
>
> $\mathrm{KL}(\mathcal{N}(0, 1), \mathcal{N}(0, 4))$: $\sigma_1 = 1$, $\sigma_2 = 2$, so $\log 2 + \frac18 - \frac12 \approx 0.6931 - 0.375 = 0.3181$. Reverse: $\sigma_1 = 2$, $\sigma_2 = 1$, so $\log\frac12 + \frac42 - \frac12 \approx -0.6931 + 1.5 = 0.8069$. Fitting a narrow model to wide data (second number) costs more than fitting a wide model to narrow data: the narrow model assigns tiny density to the wide data's frequent large values.

> **Solution 5.8**
>
> (a) Densities $f = 1$ on $[0, 1]$, $g = \tfrac12$ on $[0, 2]$. By Exercise 3 with $s = 1$, $t = 2$, $\mathrm{TV} = \tfrac12$. $\mathrm{KL}(\mathbb{P}, \mathbb{Q}) = \int_0^1 1\cdot\log\frac{1}{1/2}\,dx = \log 2 \approx 0.6931$. $\mathrm{KL}(\mathbb{Q}, \mathbb{P}) = +\infty$, because $\mathbb{Q}$ gives probability $\tfrac12$ to $(1, 2]$, where $f = 0$, so the integrand $g\log(g/f)$ is infinite on a set of positive $\mathbb{Q}$-probability.
>
> (b) $J$ is symmetric by construction. For $\mathcal{N}(a, \sigma^2)$ and $\mathcal{N}(b, \sigma^2)$ both KL directions equal $\frac{(a - b)^2}{2\sigma^2}$ (Worked example 5.5), so $J$ equals the same value. Then $J(\mathcal{N}(0, 1), \mathcal{N}(2, 1)) = 2$, while $J(\mathcal{N}(0, 1), \mathcal{N}(1, 1)) + J(\mathcal{N}(1, 1), \mathcal{N}(2, 1)) = \tfrac12 + \tfrac12 = 1 < 2$. The triangle inequality fails, confirming the lecture's remark that symmetrizing does not turn KL into a distance.

> **Solution 5.9**
>
> (a) Gradient $(-2\theta_1 + \theta_2,\ \theta_1 - 2\theta_2)$. Hessian $\begin{bmatrix} -2 & 1\\ 1 & -2\end{bmatrix}$ (constant). Quadratic form: $-2x_1^2 + 2x_1x_2 - 2x_2^2 = -\big(x_1^2 + x_2^2 + (x_1 - x_2)^2\big)$, which is negative unless $x_1 = x_2 = 0$. Strictly concave. The gradient vanishes when $\theta_2 = 2\theta_1$ and $\theta_1 = 2\theta_2$, so $\theta_1 = 4\theta_1$, giving the unique critical point $(0, 0)$: the global maximum, with value 0.
>
> (b) Gradient $(\theta_2, \theta_1)$, Hessian $\begin{bmatrix} 0 & 1\\ 1 & 0\end{bmatrix}$, quadratic form $2x_1x_2$: equal to $2$ at $\mathbf{x} = (1, 1)$ and $-2$ at $(1, -1)$. Neither concave nor convex. The critical point $(0, 0)$ is not a maximum: $h(t, t) = t^2 > 0 = h(0, 0)$ for $t \ne 0$. It is a saddle point, the reason the first-order condition alone is not enough without concavity.
>
> (c) Gradient $(1/\theta_1 - 1,\ 1/\theta_2 - 1)$. Hessian $\begin{bmatrix} -1/\theta_1^2 & 0\\ 0 & -1/\theta_2^2\end{bmatrix}$, quadratic form $-x_1^2/\theta_1^2 - x_2^2/\theta_2^2 < 0$ for $\mathbf{x} \ne \mathbf{0}$. Strictly concave on the convex set $(0, \infty)^2$. Unique critical point $(1, 1)$, the global maximum, value $0 + 0 - 1 - 1 = -2$. (It is a sum of two concave functions of one variable each, which is another way to see concavity.)

> **Solution 5.10**
>
> All observations satisfy $X_i \ge \tau$, so the indicators equal 1. The log-likelihood is
>
> $\ell_n(\theta) = n\log\theta + n\theta\log\tau - (\theta + 1)\sum_i\log X_i$.
>
> Derivative: $\ell_n'(\theta) = \frac n\theta + n\log\tau - \sum_i\log X_i = \frac n\theta - \sum_i\log\frac{X_i}{\tau}$. Setting it to 0: $\hat\theta = \dfrac{n}{\sum_{i=1}^n \log(X_i/\tau)}$. Since $\ell_n''(\theta) = -n/\theta^2 < 0$, the log-likelihood is strictly concave and this is the unique global maximum. (We need $\sum_i\log(X_i/\tau) > 0$, which holds with probability 1 because $X_i > \tau$ almost surely.)
>
> Data with $\tau = 1$: $\log 1.5 + \log 2 + \log 1.2 + \log 3 \approx 0.4055 + 0.6931 + 0.1823 + 1.0986 = 2.3795$, so $\hat\theta = 4/2.3795 \approx 1.6810$.
>
> Consistency: $Y = \log(X/\tau)$ satisfies $\mathbb{P}(Y > y) = \mathbb{P}(X > \tau e^y) = \int_{\tau e^y}^\infty \theta\tau^\theta x^{-\theta - 1}\,dx = (\tau/(\tau e^y))^\theta = e^{-\theta y}$ for $y \ge 0$, so $Y \sim \mathrm{Exp}(\theta)$ with mean $1/\theta$. By the LLN, $\frac1n\sum_i Y_i \to 1/\theta$, and by the continuous mapping theorem ($u \mapsto 1/u$ is continuous at $1/\theta > 0$), $\hat\theta \to \theta$ in probability. Theorem 5.9 gives the same conclusion from concavity alone.

> **Solution 5.11**
>
> $L_n(\theta) = \prod_i \tau\theta^\tau X_i^{-(\tau + 1)}\mathbb{1}(X_i \ge \theta) = \tau^n\,\theta^{n\tau}\prod_i X_i^{-(\tau + 1)}\cdot\mathbb{1}\big(\theta \le \min_i X_i\big)$.
>
> For $\theta > \min_i X_i$ the likelihood is 0. For $0 < \theta \le \min_i X_i$ it equals a positive constant times $\theta^{n\tau}$, which is strictly increasing in $\theta$. So the maximum is at the right end: $\hat\theta = \min_i X_i$. Setting a derivative to 0 would give $n\tau/\theta = 0$, with no solution: the lecture's warning sign. The support $[\theta, \infty)$ moves with $\theta$, exactly as in the uniform and shifted-exponential examples of Section 5.8.
>
> Data: $\min(3.2, 2.5, 4.1) = 2.5$, so $\hat\theta = 2.5$ (the value of $\tau$ does not matter).

> **Solution 5.12**
>
> On $(0, 1)$ (the data lie there with probability 1), with $S = \sum_i \log X_i < 0$:
>
> $\ell_n(\theta) = \frac n2\log\theta + (\sqrt\theta - 1)S$, and $\ell_n'(\theta) = \dfrac{n}{2\theta} + \dfrac{S}{2\sqrt\theta} = \dfrac{1}{2\sqrt\theta}\Big(\dfrac{n}{\sqrt\theta} + S\Big)$.
>
> The bracket is positive when $\sqrt\theta < -n/S$ and negative when $\sqrt\theta > -n/S$. So $\ell_n$ increases and then decreases, and its unique global maximum is at $\sqrt{\hat\theta} = -n/S$:
>
> $\hat\theta = \Big(\dfrac{n}{\sum_i \log X_i}\Big)^2 = \Big(\dfrac{1}{\frac1n\sum_i(-\log X_i)}\Big)^2$.
>
> Not concave: $\ell_n''(\theta) = -\dfrac{n}{2\theta^2} - \dfrac{S}{4\theta^{3/2}} = -\dfrac{n}{2\theta^2} + \dfrac{|S|}{4\theta^{3/2}}$, which is positive when $\sqrt\theta > 2n/|S|$, that is $\theta > (2n/|S|)^2$. So the second-derivative test of concavity fails for large $\theta$, but the sign argument above settles the question. Alternatively, reparametrize with $u = \sqrt\theta$: $\ell = n\log u + (u - 1)S$ is strictly concave in $u$ with maximizer $u = -n/S$, and by invariance $\hat\theta = \hat u^2$.
>
> Data: $S = \log 0.5 + \log 0.8 + \log 0.9 + \log 0.6 \approx -0.6931 - 0.2231 - 0.1054 - 0.5108 = -1.5325$. Then $\sqrt{\hat\theta} = 4/1.5325 \approx 2.6102$ and $\hat\theta \approx 6.8129$. For this sample, $\ell_4$ is convex beyond $\theta \approx 27.25$.

> **Solution 5.13**
>
> $\ell_n(\theta) = \sum_i\log X_i - 2n\log\theta - \dfrac{1}{2\theta^2}\sum_i X_i^2$. Derivative: $\ell_n'(\theta) = -\dfrac{2n}{\theta} + \dfrac{\sum_i X_i^2}{\theta^3} = \dfrac{1}{\theta^3}\Big(\sum_i X_i^2 - 2n\theta^2\Big)$.
>
> This is positive for $\theta^2 < \sum_i X_i^2/(2n)$ and negative after, so the unique global maximum is $\hat\theta = \sqrt{\dfrac{1}{2n}\sum_{i=1}^n X_i^2}$. (The function is not concave everywhere: $\ell_n''(\theta) = \frac{2n}{\theta^2} - \frac{3\sum X_i^2}{\theta^4}$ is positive for large $\theta$, so again the sign of $\ell_n'$ does the work.)
>
> Data: $\sum x_i^2 = 1 + 4 + 2.25 + 0.25 = 7.5$, so $\hat\theta = \sqrt{7.5/8} = \sqrt{0.9375} \approx 0.9682$.

> **Solution 5.14**
>
> $\ell_n(\theta) = n\log\theta + n\log\tau + (\tau - 1)\sum_i\log X_i - \theta\sum_i X_i^\tau$. Derivative $\ell_n'(\theta) = \frac n\theta - \sum_i X_i^\tau$, second derivative $-n/\theta^2 < 0$: strictly concave. Unique maximizer
>
> $\hat\theta = \dfrac{n}{\sum_{i=1}^n X_i^\tau}$.
>
> Interpretation: $Y = X^\tau$ has $\mathbb{P}(Y > y) = \mathbb{P}(X > y^{1/\tau}) = e^{-\theta y}$, so $Y \sim \mathrm{Exp}(\theta)$, and $\hat\theta = 1/\bar Y_n$ is the exponential-rate MLE applied to the $Y_i$.
>
> Data with $\tau = 2$: $\sum x_i^2 = 0.25 + 1 + 2.25 = 3.5$, so $\hat\theta = 3/3.5 \approx 0.8571$.

> **Solution 5.15**
>
> The density is $f_\theta(x) = \frac{1}{\sqrt{2\pi\theta}}e^{-(x - \theta)^2/(2\theta)}$. Write $m_2 = \frac1n\sum_i X_i^2$. Then
>
> $\ell_n(\theta) = -\frac n2\log(2\pi) - \frac n2\log\theta - \frac{1}{2\theta}\sum_i (X_i - \theta)^2$.
>
> Expand $\sum_i(X_i - \theta)^2 = nm_2 - 2\theta\sum_i X_i + n\theta^2$, so $\frac{1}{2\theta}\sum_i(X_i - \theta)^2 = \frac{nm_2}{2\theta} - \sum_i X_i + \frac{n\theta}{2}$. The middle term does not involve $\theta$. Hence, up to a constant, $\ell_n(\theta) = -\frac n2\log\theta - \frac{nm_2}{2\theta} - \frac{n\theta}{2}$, and
>
> $\ell_n'(\theta) = -\dfrac{n}{2\theta} + \dfrac{nm_2}{2\theta^2} - \dfrac n2 = \dfrac{n}{2\theta^2}\big(m_2 - \theta - \theta^2\big)$.
>
> The function $\theta + \theta^2$ is strictly increasing on $(0, \infty)$, from 0 to $\infty$, so (for $m_2 > 0$, which holds with probability 1) there is exactly one $\hat\theta > 0$ with $\hat\theta^2 + \hat\theta = m_2$; $\ell_n' > 0$ to its left and $< 0$ to its right, so it is the global maximum. The quadratic formula (positive root) gives
>
> $\hat\theta = \dfrac{-1 + \sqrt{1 + 4m_2}}{2}$.
>
> Consistency: by the LLN, $m_2 \to \mathbb{E}[X^2] = \mathrm{Var}(X) + (\mathbb{E}X)^2 = \theta + \theta^2$ in probability. The map $g(m) = (-1 + \sqrt{1 + 4m})/2$ is continuous on $[0, \infty)$, so by the continuous mapping theorem $\hat\theta \to g(\theta + \theta^2) = \frac{-1 + \sqrt{(1 + 2\theta)^2}}{2} = \frac{-1 + 1 + 2\theta}{2} = \theta$.
>
> Data: $m_2 = (3.24 + 9.61 + 0.49 + 5.76)/4 = 19.1/4 = 4.775$, so $\hat\theta = (-1 + \sqrt{20.1})/2 \approx (-1 + 4.4833)/2 \approx 1.7417$. (Compare: $\bar X = 2.0$ and the variance MLE $S_n = 0.775$; the MLE balances the two pieces of information about $\theta$.)

> **Solution 5.16**
>
> (a) For $\theta \ge \theta^\ast$: $\mathrm{KL} = \int_0^{\theta^\ast}\frac{1}{\theta^\ast}\log\frac{1/\theta^\ast}{1/\theta}\,dx = \log\frac{\theta}{\theta^\ast}$, which is 0 at $\theta = \theta^\ast$ and increasing. For $\theta < \theta^\ast$, the truth gives probability $1 - \theta/\theta^\ast > 0$ to $(\theta, \theta^\ast]$, where $f_\theta = 0$: $\mathrm{KL} = +\infty$. So $\theta^\ast$ is the unique minimizer, as Theorem 5.4 says.
>
> (b) $-\frac1n\sum_i \log f_\theta(X_i)$ equals $\log\theta$ when every $X_i \le \theta$, that is $\theta \ge M_n$, and $+\infty$ when some $f_\theta(X_i) = 0$, that is $\theta < M_n$. On $[M_n, \infty)$, $\log\theta$ is increasing, so the minimum is at $\theta = M_n$: the KL recipe gives the MLE of Section 5.8 even though the support depends on $\theta$.
>
> (c) $\mathbb{P}(M_n < 0.99\,\theta^\ast) = 0.99^n$. We need $n\log 0.99 \le \log 0.05$, that is, $n \ge \log 0.05/\log 0.99 \approx 298.07$, so $n = 299$. Check: $0.99^{298} \approx 0.0500$ (just above $0.05$) and $0.99^{299} \approx 0.0495$.

> **Solution 5.17**
>
> The likelihood of the counts (a multinomial sample; the multinomial coefficient does not involve $\theta$) is proportional to $(\theta^2)^{40}\,(2\theta(1 - \theta))^{44}\,((1 - \theta)^2)^{16}$. Its log is, up to a constant,
>
> $\ell(\theta) = (2\cdot 40 + 44)\log\theta + (44 + 2\cdot 16)\log(1 - \theta) = 124\log\theta + 76\log(1 - \theta)$.
>
> This has the Bernoulli form, strictly concave on $(0, 1)$, and $\ell'(\theta) = 124/\theta - 76/(1 - \theta) = 0$ gives $\hat\theta = 124/200 = 0.62$.
>
> Interpretation: the 100 people carry 200 alleles; each AA person carries two A's and each Aa person one, so there are $2\cdot 40 + 44 = 124$ A alleles, and $\hat\theta$ is their proportion.
>
> Expected counts: AA $100 \times 0.62^2 = 38.44$; Aa $100 \times 2 \times 0.62 \times 0.38 = 47.12$; aa $100 \times 0.38^2 = 14.44$; total 100. The observed $40, 44, 16$ are close; Chapter 10's goodness-of-fit tests make "close" precise.

> **Solution 5.18**
>
> With $v = \sigma^2$, the $2n$ independent Gaussian observations give
>
> $\ell(\mu_1, \ldots, \mu_n, v) = -n\log(2\pi) - n\log v - \dfrac{1}{2v}\sum_{i=1}^n\big((X_{i1} - \mu_i)^2 + (X_{i2} - \mu_i)^2\big)$.
>
> Stage 1 (as for the Gaussian MLE in Section 5.7, applied to each pair): for fixed $v$, each $\mu_i$ appears only in its own term, which is minimized at $\hat\mu_i = \bar X_i = (X_{i1} + X_{i2})/2$. The minimal value of that term is $(X_{i1} - \bar X_i)^2 + (X_{i2} - \bar X_i)^2 = 2\big(\frac{X_{i1} - X_{i2}}{2}\big)^2 = \frac{D_i^2}{2}$, with $D_i = X_{i1} - X_{i2}$.
>
> Stage 2: maximize $g(v) = -n\log v - \frac{R}{2v}$ with $R = \sum_i D_i^2/2$. $g'(v) = -\frac nv + \frac{R}{2v^2}$ is positive for $v < R/(2n)$ and negative after, so
>
> $\hat\sigma^2 = \dfrac{R}{2n} = \dfrac{1}{4n}\sum_{i=1}^n D_i^2$.
>
> Each $D_i \sim \mathcal{N}(0, 2\sigma^2)$ (difference of independent variables with equal means), so $\mathbb{E}[D_i^2] = 2\sigma^2$, and the $D_i$ are i.i.d. By the LLN, $\frac1n\sum_i D_i^2 \to 2\sigma^2$, hence $\hat\sigma^2 \to \frac{2\sigma^2}{4} = \frac{\sigma^2}{2}$ in probability. The MLE is inconsistent: it underestimates the variance by half, however much data we collect.
>
> Why Theorem 5.7 does not apply: it concerns a fixed parameter space $\Theta \subset \mathbb{R}^d$ and an i.i.d. sample from one $\mathbb{P}_\theta$. Here the dimension $n + 1$ grows with the sample, the pairs are not identically distributed, and each nuisance mean $\mu_i$ is estimated from only two observations, so its error never shrinks. Within one pair, the residual sum of squares $D_i^2/2$ has expectation $\sigma^2$, but the MLE divides it by 2, the number of observations in the pair: this is the bias factor $\frac{n-1}{n}$ of Chapter 3's variance MLE with $n = 2$, and it never fades because every pair stays of size 2. The repaired estimator $2\hat\sigma^2 = \frac{1}{2n}\sum_i D_i^2$ is consistent.

## 5.11 Summary

The chapter turned the vague goal "find a member of the model close to the truth" into a recipe. **Total variation**, $\mathrm{TV}(\mathbb{P}, \mathbb{Q}) = \max_A |\mathbb{P}(A) - \mathbb{Q}(A)| = \tfrac12\sum_x |p(x) - q(x)|$ (or $\tfrac12\int|f - g|$), is the natural distance: a bound on it bounds the error of every probability computed from the fitted model. It is a genuine distance, but it is not an expectation, so it cannot be estimated by averages.

The **Kullback–Leibler divergence** $\mathrm{KL}(\mathbb{P}, \mathbb{Q}) = \mathbb{E}_{\mathbb{P}}[\log(p(X)/q(X))]$ keeps the two properties that matter, non-negativity and definiteness, and loses symmetry and the triangle inequality; it is a divergence, not a distance. With the truth in the first slot, it splits into a constant minus $\mathbb{E}_{\theta^\ast}[\log p_\theta(X)]$. Replacing that expectation by an average and simplifying shows that minimizing the estimated divergence is the same as maximizing the **likelihood** $L_n(\theta) = \prod_i p_\theta(X_i)$ (or $\prod_i f_\theta(X_i)$), or its logarithm.

Computing the **MLE** is an optimization problem. For concave log-likelihoods a critical point is the global maximum; for Bernoulli, Poisson and Gaussian data the MLEs are $\bar X_n$, $\bar X_n$ and $(\bar X_n, S_n)$. When the support moves with the parameter, or $\Theta$ has an edge, or the log-likelihood has corners, the maximum is found by looking at the shape of the function, not by setting a derivative to 0: $\max_i X_i$ for the uniform model, the sample median for the Laplace model. Under regularity conditions the MLE is **consistent**, because the average log-likelihood converges to "constant minus KL", whose unique maximizer is $\theta^\ast$.

- $\mathrm{TV}$ is half the $L^1$ distance between pmfs or densities; the maximizing event is $\{p > q\}$.
- $\mathrm{KL} \ge 0$, with equality only for equal distributions; it is asymmetric, can be infinite, and violates the triangle inequality.
- Identifiability plus definiteness make $\theta^\ast$ the unique minimizer of $\theta \mapsto \mathrm{KL}(\mathbb{P}_{\theta^\ast}, \mathbb{P}_\theta)$.
- Adding constants, multiplying by positive constants and applying increasing functions do not move maximizers; hence KL minimization becomes likelihood maximization.
- Likelihood is a probability (or density) of the data under each candidate, not a probability of the parameter.
- Strict concavity makes the first-order condition sufficient and the maximizer unique; always check the edge cases where no critical point exists.
- The MLE need not be unbiased, need not be unique, need not exist, and can be inconsistent when parameters multiply with the data; in regular fixed-dimension models it is consistent, and Chapter 6 describes its fluctuations.

## Sources

- MIT OpenCourseWare, 18.650 Statistics for Applications, Fall 2016 (Philippe Rigollet): [https://ocw.mit.edu/courses/18-650-statistics-for-applications-fall-2016/](https://ocw.mit.edu/courses/18-650-statistics-for-applications-fall-2016/).
- Lecture 3 slides, "Maximum Likelihood Estimation" (Chapter 3 of the lecture notes): the statistician's goal in terms of events, total variation and its discrete and continuous formulas and properties, the stalled TV strategy, the KL divergence and its properties, the chain of equivalences leading to the maximum likelihood principle, the interlude on concave functions with its examples, the discrete and continuous likelihoods for the Bernoulli, Poisson and Gaussian models, the definition of the MLE and its closed forms, and the consistency and asymptotic normality theorem (primary).
- Lecture video transcripts on maximum likelihood estimation (primary): the motivation of total variation through the 0.01 bound, the board proof that the maximum over events equals half the $L^1$ distance, the properties of TV, the introduction of KL as a surrogate and its non-negativity by Jensen's inequality, the comment on symmetrization, the entropy constant, the replacement of expectations by averages, the role of definiteness and identifiability, the one-observation Gaussian picture, the concavity examples and the student's question about non-convex domains, the gradient and Hessian examples, the remark on convex optimization, the likelihood computations for Bernoulli, Poisson and Gaussian models, the Bernoulli and Poisson MLEs, and the warning about maxima on the boundary.
- Problem Set 3, adapted: Problem 1 (MLEs for five densities, Exercises 10 to 14), Problem 2 (consistency of the MLE for $\mathcal{N}(\theta, \theta)$, Exercise 15), Problem 3 (KL divergence between Gaussians, Worked example 5.5 and Exercise 7, and between Bernoullis, Exercise 6), Problem 4 (total variation computations, Exercises 2 to 5). All solutions are the author's own.
- Author-created material beyond the course: the numerical examples and data sets; the exponential and Gaussian TV computations (Worked examples 5.2, 5.3); the empirical-distribution remark; the elementary proof of Theorem 5.3 via $\log t \le t - 1$; Pinsker's inequality (stated, not proved); the information-theory reading of KL; the Poisson KL curve (Worked example 5.6); the window argument for continuous likelihoods; the numerical-underflow remark; the full Gaussian two-parameter derivation with the non-concavity remark; the invariance property; the shifted exponential, the constrained Bernoulli and the Laplace examples; Theorems 5.8 and 5.9 with their proofs; the misspecification remark; Exercises 1, 8, 9, 16, 17 and 18.
- Supplementary references: T. M. Cover and J. A. Thomas, *Elements of Information Theory*, 2nd ed., Wiley, 2006 (KL divergence and its coding interpretation); A. B. Tsybakov, *Introduction to Nonparametric Estimation*, Springer, 2009 (Pinsker's inequality); J. Neyman and E. L. Scott, "Consistent estimates based on partially consistent observations", *Econometrica* 16 (1948), 1–32 (Exercise 18).
