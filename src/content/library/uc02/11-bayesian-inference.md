## 11.1 Learning what you cannot see

A polling company asks a thousand people a question and must say something about a country of fifty million. A pharmaceutical trial gives a new drug to two hundred patients and must decide whether the drug works. A radio receiver hears a hiss-filled signal and must decide which message was sent. A recommendation service holds a huge, mostly empty table of who rated which film, and must guess how much you would like a film you have never seen. Centuries earlier, astronomers had a handful of imperfect sightings of a comet and wanted the curve it was following.

Each of these is an **inference** problem. Something is unknown. We observe data that depend on the unknown, but the data are blurred by noise or by the randomness of sampling. From the data we must say something useful about the unknown.

Lecture 21 of 6.041 opens the subject with an observation worth taking seriously. Mathematically, nothing in inference is new: every calculation in this chapter is an application of tools from earlier chapters, chiefly Bayes' rule (Sections 2.5 and 6.6), conditional expectation (Section 7.5) and the laws of iterated expectations and total variance (Sections 7.6 and 7.7). What *is* new is that inference questions have no single correct answer. A probability question, posed precisely, has exactly one right answer, fixed by the axioms. An inference question ("what is the best estimate of the comet's orbit?") does not, until you say what "best" means. Different reasonable people choose different methods, each with its own guarantees. The job of this chapter is to make the choices explicit: to say what each method optimises, how to compute it, and what it costs.

### Three ways to classify an inference problem

The lecture sorts inference problems along three axes.

**Model building versus inferring an unknown variable.** Suppose a transmitter sends a signal $S$ through a medium that scales it by a factor $a$, and the receiver sees

$$
X = aS + W ,
$$

where $W$ is random noise. If the engineer knows the signal $S$ (she sent a known test tone) and wants $a$, she is *building a model* of the medium; this is sometimes called system identification. If $a$ is already known and the receiver wants to recover an unknown message $S$, she is *estimating a variable*. The two problems look different in practice, but mathematically both say "a known linear relation, an unknown quantity, additive noise". The course treats them with the same tools, and so shall we.

**Hypothesis testing versus estimation.** In hypothesis testing the unknown takes one of a few values: a plane is there or it is not; the transmitted bit was 0 or 1; the patient has the disease or not. We must pick one, and the natural measure of quality is the *probability of making the wrong choice*. In estimation the unknown is a continuous quantity (a fraction of voters, a mass, a delay), and the natural measure is *how far* our guess is from the truth. Most problems fall clearly into one camp.

**Bayesian versus classical.** This is the philosophical split. In the *classical* (or frequentist) view, the unknown is a fixed number $\theta$, written in lower case to stress that nothing about it is random. The mass of the electron is what it is. In the *Bayesian* view, anything we do not know is modelled as a random variable $\Theta$ with a **prior distribution** that describes our beliefs before seeing data. The lecturer is careful here: the prior does not claim that nature is random; it is a description of the analyst's state of knowledge, perhaps informed by earlier experiments. Statisticians have argued about the two views for a century. This chapter is the Bayesian half; Chapter 12 develops the classical half.

| | Unknown is discrete | Unknown is continuous |
|---|---|---|
| Name of problem | hypothesis testing | estimation |
| Typical goal | small probability of error | small (squared) error |
| Bayesian tool of this chapter | MAP rule | LMS and linear LMS estimators |

### Estimates are random variables

Whatever the philosophy, the output of an inference procedure is computed from the data. If we observe $X$ and apply a function $g$ that we have designed, our **estimator** is

$$
\hat\Theta = g(X) .
$$

Because the data $X$ are random, $\hat\Theta$ is a random variable, even in the classical setting where the target $\theta$ is a constant. That is why estimators get capital letters and a hat ("Theta hat"); the hat is the universal mark of "an estimate of". Once the data are in and $X = x$ is a number, $g(x)$ is a number too, called the **estimate**. We will keep that distinction: estimator = the function (or the random variable $g(X)$), estimate = its value.

## 11.2 The Bayesian recipe: prior, likelihood, posterior

### The ingredients

A Bayesian model has two parts.

- The **prior**: the PMF $p_\Theta(\theta)$ or the PDF $f_\Theta(\theta)$ of the unknown $\Theta$, describing beliefs before the experiment.
- The **observation model**, or **likelihood**: the conditional PMF $p_{X \mid \Theta}(x \mid \theta)$ or PDF $f_{X \mid \Theta}(x \mid \theta)$, saying how the data would be distributed if the unknown had the value $\theta$. It is a model of the measuring apparatus: "if $\theta$ is true I expect data around here; if another $\theta$ is true, around there."

Multiplying the two gives the joint distribution of $(\Theta, X)$, so the model contains everything there is to know. When the data arrive we condition on them, and Bayes' rule hands us the **posterior distribution** of $\Theta$ given $X = x$.

### Bayes' rule in four forms

The unknown can be discrete or continuous, and so can the data. That gives four versions of the same rule, all derived in Section 6.6. Writing $p$ for PMFs and $f$ for PDFs:

$$
\begin{aligned}
&\Theta \text{ discrete},\ X \text{ discrete:} && p_{\Theta \mid X}(\theta \mid x) = \frac{p_\Theta(\theta)\, p_{X \mid \Theta}(x \mid \theta)}{\sum_{\theta'} p_\Theta(\theta')\, p_{X \mid \Theta}(x \mid \theta')},\\[4pt]
&\Theta \text{ discrete},\ X \text{ continuous:} && p_{\Theta \mid X}(\theta \mid x) = \frac{p_\Theta(\theta)\, f_{X \mid \Theta}(x \mid \theta)}{\sum_{\theta'} p_\Theta(\theta')\, f_{X \mid \Theta}(x \mid \theta')},\\[4pt]
&\Theta \text{ continuous},\ X \text{ discrete:} && f_{\Theta \mid X}(\theta \mid x) = \frac{f_\Theta(\theta)\, p_{X \mid \Theta}(x \mid \theta)}{\int f_\Theta(\theta')\, p_{X \mid \Theta}(x \mid \theta')\, d\theta'},\\[4pt]
&\Theta \text{ continuous},\ X \text{ continuous:} && f_{\Theta \mid X}(\theta \mid x) = \frac{f_\Theta(\theta)\, f_{X \mid \Theta}(x \mid \theta)}{\int f_\Theta(\theta')\, f_{X \mid \Theta}(x \mid \theta')\, d\theta'} .
\end{aligned}
$$

The pattern never changes. The numerator is prior times likelihood. The denominator is the same expression summed or integrated over all values of the unknown; by the total probability theorem it equals $p_X(x)$ or $f_X(x)$, the overall probability (or density) of the data we saw. The type of each symbol follows the variable: the unknown gets a $p$ if it is discrete and an $f$ if it is continuous, and so does the data.

The denominator does not depend on $\theta$. Once $x$ is fixed it is just a number that makes the posterior sum or integrate to 1. So the posterior's *shape* is fixed by the numerator alone, and we often write

$$
f_{\Theta \mid X}(\theta \mid x) \;\propto\; f_\Theta(\theta)\, f_{X \mid \Theta}(x \mid \theta) ,
$$

read "is proportional to, as a function of $\theta$". Compute the right side, then divide by its total.

### The posterior is the answer

Lecture 22 stresses that the posterior distribution is the *complete* answer to a Bayesian inference problem. Having seen $X = x$, the unknown is still unknown, still random: it might be here, or there, with the probabilities the posterior assigns. Everything we can say about $\Theta$ is a summary of that one function. If someone wants a single number, extra choices are needed (Section 11.3 onwards), and the lecturer's warning stands: a single number can mislead. A posterior with two humps, for instance, has a mean that may sit in the valley between them, at a value that is itself unlikely.

### Several observations

Usually we observe a whole vector $X = (X_1, \ldots, X_n)$. Nothing changes in principle; the likelihood is now a joint conditional PMF or PDF. The common modelling assumption is that the observations are **conditionally independent given $\Theta$**: if we knew $\theta$, the measurements would be independent, because the only thing linking them is the shared unknown. Then the likelihood factors,

$$
f_{X_1, \ldots, X_n \mid \Theta}(x_1, \ldots, x_n \mid \theta) = \prod_{i = 1}^{n} f_{X_i \mid \Theta}(x_i \mid \theta),
\qquad
f_{\Theta \mid X}(\theta \mid x_1, \ldots, x_n) \;\propto\; f_\Theta(\theta) \prod_{i = 1}^{n} f_{X_i \mid \Theta}(x_i \mid \theta) .
$$

Notice that the observations are *not* unconditionally independent. Seeing a large $X_1$ suggests a large $\Theta$, which makes a large $X_2$ more likely. Conditional independence is the right notion (Section 2.8).

The factorisation has a pleasant consequence: you can update **one observation at a time**. Start with the prior, multiply by the likelihood of $x_1$ and renormalise; this posterior is the new "prior" for $x_2$, and so on. The end result is the same as processing all the data at once, because multiplying the factors in stages or all together gives the same product and normalising constants cancel.

The unknown can be a vector too. Lecture 21 describes an object thrown near the Earth's surface, whose height at time $t$ is $Z_t = \Theta_0 + \Theta_1 t + \Theta_2 t^2$ with unknown coefficients, measured with noise as $X_t = Z_t + W_t$ for $t = 1, \ldots, n$. Bayes' rule then produces a joint posterior density of the triple $(\Theta_0, \Theta_1, \Theta_2)$ given all $n$ measurements. The recipe is unchanged; only the bookkeeping (and the integrals) grows.

> **Worked example 11.1: a coin with unknown bias**
>
> A coin has unknown probability of heads $Q$. Knowing nothing, we take a uniform prior, $f_Q(q) = 1$ for $0 \le q \le 1$. We toss the coin four times, independently given $Q$, and see the sequence H, H, T, H.
>
> *Likelihood.* For a given $q$, this particular sequence has probability $q \cdot q \cdot (1 - q) \cdot q = q^3 (1 - q)$.
>
> *Posterior shape.* Prior times likelihood is $1 \cdot q^3 (1 - q)$ on $[0, 1]$.
>
> *Normalising constant.* We need $\int_0^1 q^3 (1 - q)\, dq$. Problem Set 10 supplies a useful formula: for nonnegative integers $k$ and $m$, $\int_0^1 q^k (1 - q)^m\, dq = \dfrac{k!\, m!}{(k + m + 1)!}$. With $k = 3$, $m = 1$ this is $\dfrac{3!\, 1!}{5!} = \dfrac{6}{120} = \dfrac{1}{20}$. (Directly: $\int_0^1 (q^3 - q^4)\, dq = \frac14 - \frac15 = \frac{1}{20}$.)
>
> *Posterior.* $f_{Q \mid \text{data}}(q) = 20\, q^3 (1 - q)$ for $0 \le q \le 1$.
>
> *Summaries.* The peak: the derivative of $q^3 - q^4$ is $3q^2 - 4q^3 = q^2(3 - 4q)$, zero at $q = 3/4$, where the density is $20 \cdot \frac{27}{64} \cdot \frac14 = 2.109$. The mean: $\int_0^1 q \cdot 20 q^3 (1 - q)\, dq = 20 \cdot \frac{4!\,1!}{6!} = 20 \cdot \frac{24}{720} = \frac23$. The second moment is $20 \cdot \frac{5!\,1!}{7!} = 20\cdot\frac{120}{5040} = \frac{10}{21}$, so the posterior variance is $\frac{10}{21} - \frac49 = \frac{30 - 28}{63} = \frac{2}{63} \approx 0.0317$, a standard deviation of about $0.178$. The posterior probability that the coin favours heads is $P(Q > \frac12 \mid \text{data}) = 20\int_{1/2}^{1} (q^3 - q^4)\, dq = \frac{13}{16}$.
>
> *Sanity checks.* The binomial coefficient $\binom{4}{3}$ would appear if we recorded only "three heads in four tosses", but it is a constant and cancels in the normalisation, so the posterior is the same. And sequential updating agrees: after H, H, T the posterior is $\propto q^2(1 - q)$; one more H multiplies by $q$, giving $q^3(1 - q)$ again.

The figure shows the three functions of this example on one set of axes: the flat prior, the likelihood $q^3(1 - q)$ (rescaled so that its area is 1, which is legal because only its shape matters), and the posterior. With a uniform prior the posterior is just the normalised likelihood, so the second and third curves coincide. Notice the two marked points: the peak at $0.75$ and the mean at $0.667$. They differ because the posterior is skewed; the long tail towards small $q$ pulls the mean down. The next two sections explain why each of them is a sensible answer to a different question.

<!-- visual:f11-1 -->

The same calculation works for any prior. Recitation problem "Inferring a Continuous Random Variable from a Discrete Measurement" uses the prior $f_Q(q) = 6q(1 - q)$, a hump centred at $\frac12$ that encodes a belief that the coin is roughly fair. One head moves the posterior to $12 q^2 (1 - q)$, whose peak is at $\frac23$; one tail moves it to $12 q (1 - q)^2$, peaking at $\frac13$. All these densities are members of the *beta family*, densities proportional to $q^{\alpha - 1}(1 - q)^{\beta - 1}$; with a beta prior and coin-toss data the posterior is again beta, with each head adding 1 to $\alpha$ and each tail adding 1 to $\beta$. Exercise 3 explores this.

### Inferring a discrete quantity from a continuous measurement

The second form of Bayes' rule mixes a PMF for the unknown with a PDF for the data. It is the workhorse of digital communication, where a bit is sent and an analogue voltage is received.

> **Worked example 11.2: a bit in two-sided exponential noise**
>
> This follows the recitation problem "Inferring a Discrete Random Variable from a Continuous Measurement", with our own numbers. A transmitter sends $X = +1$ with probability $p$ and $X = -1$ with probability $1 - p$. The channel adds noise $Y$, independent of $X$, with the two-sided exponential (Laplace) density $f_Y(y) = \frac{\lambda}{2} e^{-\lambda |y|}$. The receiver sees $Z = X + Y$. Take $p = 0.3$ and $\lambda = 2$, and suppose $Z = 0.25$ is observed.
>
> *Likelihoods.* Given $X = 1$, $Z = 1 + Y$ is the noise density shifted right by 1: $f_{Z \mid X}(z \mid 1) = \frac{\lambda}{2} e^{-\lambda |z - 1|}$. Given $X = -1$ it is shifted left: $f_{Z \mid X}(z \mid -1) = \frac{\lambda}{2} e^{-\lambda |z + 1|}$.
>
> *Bayes' rule (discrete unknown, continuous data).*
>
> $\displaystyle P(X = 1 \mid Z = z) = \frac{p\, \frac{\lambda}{2} e^{-\lambda |z - 1|}}{p\, \frac{\lambda}{2} e^{-\lambda |z - 1|} + (1 - p)\, \frac{\lambda}{2} e^{-\lambda |z + 1|}} = \frac{p}{p + (1 - p)\, e^{-\lambda (|z + 1| - |z - 1|)}} ,$
>
> where we cancelled $\frac{\lambda}{2}$ and then multiplied top and bottom by $e^{\lambda |z - 1|}$.
>
> *Numbers.* For $z = 0.25$: $|z + 1| - |z - 1| = 1.25 - 0.75 = 0.5$, so the exponent is $-2 \times 0.5 = -1$ and $e^{-1} = 0.3679$. Then $P(X = 1 \mid Z = 0.25) = \dfrac{0.3}{0.3 + 0.7 \times 0.3679} = \dfrac{0.3}{0.5575} = 0.538$. A reading slightly above 0 has lifted the probability of $+1$ from $0.30$ to $0.54$.
>
> *Limiting checks, as in the recitation.* If $p \to 0$ the answer is 0 and if $p \to 1$ it is 1: data cannot overturn certainty. If $\lambda \to 0$ the noise is so spread out that the exponent vanishes and the answer is $p$: the measurement is uninformative. If $\lambda \to \infty$ the noise is a spike at 0 and the answer tends to 1 for $z > 0$ and to 0 for $z < 0$: the reading reveals the bit.

## 11.3 The MAP rule

### Reporting a single answer

Suppose the posterior PMF of a discrete unknown puts probability $0.35$ on one value, $0.25$ on another, and the remaining $0.40$ spread over four more values, none above $0.15$. Your manager does not want a bar chart; she wants a decision. Which value should you report?

If you report a value whose posterior probability is $0.25$, you are wrong with probability $0.75$. If you report the value with probability $0.35$, you are wrong with probability $0.65$. To be wrong as rarely as possible, report the value with the **largest posterior probability**. That is the whole idea.

> **Definition (maximum a posteriori probability rule)**
>
> Given the observation $X = x$, the **MAP estimate** $\hat\theta_{\text{MAP}}(x)$ is a value $\theta^\ast$ that maximises the posterior: $p_{\Theta \mid X}(\theta^\ast \mid x) = \max_\theta p_{\Theta \mid X}(\theta \mid x)$ for a discrete unknown, or $f_{\Theta \mid X}(\theta^\ast \mid x) = \max_\theta f_{\Theta \mid X}(\theta \mid x)$ for a continuous one. The **MAP estimator** is $\hat\Theta_{\text{MAP}} = \hat\theta_{\text{MAP}}(X)$.

Because the denominator of Bayes' rule does not depend on $\theta$, maximising the posterior is the same as maximising the numerator: the MAP estimate maximises $p_\Theta(\theta)\, p_{X \mid \Theta}(x \mid \theta)$ (or the corresponding product with $f$'s). You never need the normalising constant to find it, which is a real saving when the denominator is a hard integral.

### Why MAP minimises the probability of error

The manager argument was about one particular observation. The claim holds on average too.

> **Theorem 11.1 (optimality of the MAP rule)**
>
> Let $\Theta$ be discrete (and, if it takes infinitely many values, assume the maximum below is attained). Among all decision rules $\hat\Theta = g(X)$, the MAP rule maximises the probability of a correct decision $P(g(X) = \Theta)$, and so minimises the probability of error. It does so conditionally as well: for every $x$, it maximises $P(g(x) = \Theta \mid X = x)$.

**Proof.** Fix an observed value $x$ and any rule $g$. Given $X = x$, the rule reports the number $g(x)$, and it is correct exactly when $\Theta = g(x)$. So

$$
P\big(g(X) = \Theta \mid X = x\big) = p_{\Theta \mid X}\big(g(x) \mid x\big) \;\le\; \max_\theta p_{\Theta \mid X}(\theta \mid x) = P\big(\hat\Theta_{\text{MAP}} = \Theta \mid X = x\big) .
$$

The inequality holds for every $x$. Now average over $x$ with the total probability theorem. For discrete data,

$$
P\big(g(X) = \Theta\big) = \sum_x p_X(x)\, P\big(g(X) = \Theta \mid X = x\big) \;\le\; \sum_x p_X(x)\, P\big(\hat\Theta_{\text{MAP}} = \Theta \mid X = x\big) = P\big(\hat\Theta_{\text{MAP}} = \Theta\big),
$$

because each term on the left is at most the matching term on the right and the weights $p_X(x)$ are nonnegative. For continuous data the sum becomes $\int f_X(x)\,(\cdots)\,dx$ and the same argument applies. ∎

The proof has a shape we will meet again in Section 11.5: first show that a rule is best *for each observed value*, then average, and it is best overall. The conditional statement is the stronger and more useful one. Whatever data you happen to receive, nobody using any other rule can be right more often in that situation.

When several values tie for the maximum, any of them is a MAP estimate, and the probability of error is the same whichever you choose.

### Binary hypothesis testing

The most common case has two hypotheses, $\Theta \in \{0, 1\}$, with prior probabilities $p_\Theta(0)$ and $p_\Theta(1)$. The MAP rule compares the two numerators:

$$
\text{decide } \Theta = 1 \quad\text{if}\quad p_\Theta(1)\, f_{X \mid \Theta}(x \mid 1) > p_\Theta(0)\, f_{X \mid \Theta}(x \mid 0), \qquad\text{decide } \Theta = 0 \text{ otherwise}.
$$

Wherever $p_\Theta(1) > 0$ and $f_{X \mid \Theta}(x \mid 0) > 0$, dividing both sides by the positive quantity $p_\Theta(1)\, f_{X \mid \Theta}(x \mid 0)$ gives an equivalent form,

$$
\text{decide } \Theta = 1 \quad\text{if}\quad \frac{f_{X \mid \Theta}(x \mid 1)}{f_{X \mid \Theta}(x \mid 0)} > \frac{p_\Theta(0)}{p_\Theta(1)} .
$$

The left side, the **likelihood ratio**, measures how much better hypothesis 1 explains the data than hypothesis 0. The right side is a threshold set by the prior. A hypothesis that was unlikely to begin with needs stronger evidence. (Lecture 24 of the course revisits likelihood-ratio tests from the classical side; see Chapter 12.)

The overall probability of error of any rule that decides 1 on a set $R$ of observations and 0 elsewhere is

$$
P(\text{error}) = p_\Theta(0)\, P(X \in R \mid \Theta = 0) + p_\Theta(1)\, P(X \notin R \mid \Theta = 1) ,
$$

again by total probability: an error happens if the truth is 0 and the data land in $R$, or the truth is 1 and they do not.

> **Worked example 11.3: which coin is it?**
>
> (In the spirit of Problem Set 10, Problem 4, with our own numbers.) A box holds two coins that look identical. Coin A lands heads with probability $\frac14$, coin B with probability $\frac12$. A friend picks coin A with probability $\frac35$ and hands it over. You toss it four times and see $K$ heads. Which coin should you guess, and how often will you be right?
>
> *Likelihoods.* Given the coin, $K$ is binomial: $P(K = k \mid A) = \binom4k (\frac14)^k (\frac34)^{4 - k}$ and $P(K = k \mid B) = \binom4k (\frac12)^4$.
>
> *Likelihood ratio.* The binomial coefficients cancel: $\dfrac{P(K = k \mid A)}{P(K = k \mid B)} = \dfrac{3^{4 - k}/4^4}{1/2^4} = \dfrac{3^{4 - k}}{16}$.
>
> *MAP rule.* Decide A when the ratio exceeds $P(B)/P(A) = \frac{2/5}{3/5} = \frac23$, that is when $3^{4 - k} > \frac{32}{3} \approx 10.67$. Since $3^2 = 9$ and $3^3 = 27$, this holds exactly when $4 - k \ge 3$, i.e. $k \le 1$. Rule: **guess A if you see 0 or 1 heads, B if you see 2, 3 or 4.** (No ties occur, since $3^{4-k}$ never equals $\frac{32}{3}$.)
>
> *Posterior check at the boundary.* For $k = 2$: $P(A)P(K = 2 \mid A) = \frac35 \cdot 6 \cdot \frac{9}{256} = \frac{81}{640} = 0.1266$ and $P(B)P(K = 2 \mid B) = \frac25 \cdot \frac{6}{16} = 0.15$, so $P(A \mid K = 2) = 0.1266/0.2766 = 0.458 < \frac12$: B is the MAP choice. For $k = 1$ the same computation gives $P(A \mid K = 1) = 0.717$.
>
> *Probability of being right.* $P(K \le 1 \mid A) = (\frac34)^4 + 4 \cdot \frac14 (\frac34)^3 = \frac{81}{256} + \frac{108}{256} = \frac{189}{256}$ and $P(K \ge 2 \mid B) = 1 - \frac{1 + 4}{16} = \frac{11}{16}$. So
>
> $\displaystyle P(\text{correct}) = \tfrac35 \cdot \tfrac{189}{256} + \tfrac25 \cdot \tfrac{11}{16} = \tfrac{567}{1280} + \tfrac{352}{1280} = \tfrac{919}{1280} \approx 0.718 .$
>
> Without tossing, the best you can do is always guess the more likely coin A, right with probability $0.6$. Four tosses raise this to $0.718$; the probability of error drops from $0.4$ to $\frac{361}{1280} \approx 0.282$.

Now return to the noisy bit of Worked example 11.2 and ask the decision question. The MAP rule says: decide $+1$ when $P(X = 1 \mid Z = z) > \frac12$. From the formula there, this means $(1 - p)\, e^{-\lambda(|z + 1| - |z - 1|)} < p$. For $-1 \le z \le 1$ we have $|z + 1| - |z - 1| = (z + 1) - (1 - z) = 2z$, so the condition is $e^{-2\lambda z} < \frac{p}{1 - p}$, or

$$
z > z^\ast = \frac{1}{2\lambda} \ln\frac{1 - p}{p} .
$$

With $p = 0.3$ and $\lambda = 2$: $z^\ast = \frac14 \ln\frac{7}{3} = \frac14 \times 0.8473 = 0.212$. The observation $0.25$ lies just above it, which is why its posterior ($0.538$) was just above one half. The threshold is not at 0, the midpoint between the two signal levels: because $-1$ is more likely a priori, the receiver demands a reading somewhat above 0 before it believes $+1$.

How often is this receiver wrong? An error happens if $+1$ was sent and the noise pushed $Z$ below $z^\ast$, or $-1$ was sent and the noise pushed $Z$ above $z^\ast$. For the Laplace density, $P(Y < -t) = P(Y > t) = \frac12 e^{-\lambda t}$ for $t \ge 0$. So

$$
P(\text{error}) = p \cdot \tfrac12 e^{-\lambda (1 - z^\ast)} + (1 - p) \cdot \tfrac12 e^{-\lambda (1 + z^\ast)} .
$$

Since $e^{\lambda z^\ast} = \sqrt{(1 - p)/p}$, the two terms are both $\frac12 e^{-\lambda}\sqrt{p(1 - p)}$, and $P(\text{error}) = e^{-\lambda}\sqrt{p(1 - p)} = e^{-2}\sqrt{0.21} = 0.0620$. A receiver that naively uses the midpoint threshold 0 has error probability $p \cdot \frac12 e^{-\lambda} + (1 - p)\cdot\frac12 e^{-\lambda} = \frac12 e^{-2} = 0.0677$, about 9% more errors.

The interactive lets you vary $p$, $\lambda$ and the observed $z$. Watch three things: the posterior curve $P(X = 1 \mid Z = z)$ is an S-shaped ramp between $-1$ and $1$ and flat outside; the threshold $z^\ast$ slides away from the more probable signal level as you make the prior more lopsided; and when $|\ln\frac{1 - p}{p}| \ge 2\lambda$ the threshold leaves the interval $[-1, 1]$ altogether, and then the MAP receiver ignores the data and always picks the a priori more likely bit.

<!-- visual:i11-1 -->

### MAP for continuous unknowns, and its limits

For a continuous $\Theta$ the MAP estimate is the peak (the *mode*) of the posterior density, like the value $\frac34$ in Worked example 11.1. The lecturer points out that the justification is now weaker. In the discrete case the MAP value is the single most probable value. In the continuous case every single value has probability zero; the peak is only the place where small intervals of a given width carry the most probability. It is a reasonable report, and very widely used, but there is no longer a "probability of error" that it optimises. Three cautions follow.

- **Ties and plateaus.** If the posterior is flat on an interval (we will meet such a case in Section 11.5), every point of the interval is a MAP estimate and the rule gives no guidance.
- **Edges.** The peak may sit at the boundary of the allowed range, as in the Romeo and Juliet example of Section 11.9, where the MAP estimate is always the most optimistic value the data allow.
- **Beyond the course: dependence on units.** If you re-express the unknown, say estimate $\Phi = \Theta^2$ instead of $\Theta$, the posterior density of $\Phi$ picks up a Jacobian factor (Section 6.8), and its peak need not be the square of the peak for $\Theta$. Probabilities of events do not change under re-labelling, but densities do, and the mode follows the density.

These cautions motivate a second way to turn a posterior into a number: choose the estimate that is best for a clearly stated measure of error. That is the subject of the next three sections.

## 11.4 Least squares without data: the warm-up

Before using any data, consider the simplest possible estimation problem, the warm-up of Lecture 21. You know only the prior distribution of $\Theta$ and must announce a single number $c$ as your estimate. When the truth is revealed you pay the **squared error** $(\Theta - c)^2$. Squaring makes all errors count as positive and punishes large errors heavily: an error of 2 costs four times as much as an error of 1. We want to make the **mean squared error** $E[(\Theta - c)^2]$ as small as possible. What is the best $c$?

Expand the square and use linearity of expectation; $c$ is a constant, so it comes out of expectations:

$$
E\big[(\Theta - c)^2\big] = E[\Theta^2] - 2c\,E[\Theta] + c^2 .
$$

This is a quadratic in $c$ that opens upwards. Its derivative with respect to $c$ is $-2E[\Theta] + 2c$, which is zero at $c = E[\Theta]$. There is an even more transparent way to see it. Add and subtract $E[\Theta]$ inside the square:

$$
\begin{aligned}
E\big[(\Theta - c)^2\big] &= E\Big[\big((\Theta - E[\Theta]) + (E[\Theta] - c)\big)^2\Big]\\
&= E\big[(\Theta - E[\Theta])^2\big] + 2\,(E[\Theta] - c)\,E\big[\Theta - E[\Theta]\big] + (E[\Theta] - c)^2\\
&= \operatorname{var}(\Theta) + \big(E[\Theta] - c\big)^2 .
\end{aligned}
$$

The middle term vanished because $E[\Theta - E[\Theta]] = 0$. The first term does not depend on $c$; the second is a square, never negative, and zero exactly when $c = E[\Theta]$.

> **Key idea: the best constant**
>
> The constant $c$ that minimises $E[(\Theta - c)^2]$ is $c = E[\Theta]$, and the minimum mean squared error is $\operatorname{var}(\Theta)$. Any other choice costs an extra $(E[\Theta] - c)^2$.

For example, if $\Theta$ is uniform on $[0, 8]$, the best guess is $4$ and its mean squared error is the variance of a uniform on an interval of length 8, namely $8^2/12 = 16/3 \approx 5.33$. Guessing $5$ instead would cost $16/3 + 1 = 19/3$. (The lecture's version uses a uniform on $[4, 10]$, with best guess 7 and mean squared error 3.)

This also gives the variance a new meaning: it is the smallest mean squared error achievable when you have no information beyond the distribution. Every estimator that uses data will be judged against this baseline.

## 11.5 The LMS estimator: conditional expectation

### The same argument in a new universe

Now we observe $X = x$. The lecturer's slogan, repeated throughout the course, is that conditional probabilities are ordinary probabilities in a new universe, where the information has been taken into account. In that universe $\Theta$ has the posterior distribution, and we face exactly the warm-up problem again: choose a number $c$ to minimise the squared error, averaged now with respect to the posterior. The warm-up answer carries over word for word, with every expectation replaced by a conditional expectation:

$$
E\big[(\Theta - c)^2 \mid X = x\big] = \operatorname{var}(\Theta \mid X = x) + \big(E[\Theta \mid X = x] - c\big)^2 .
$$

(The derivation is identical: add and subtract $E[\Theta \mid X = x]$ and note that $E[\Theta - E[\Theta \mid X = x] \mid X = x] = 0$.) So the best number to report is the posterior mean $E[\Theta \mid X = x]$, the "centre of gravity" of the posterior.

> **Theorem 11.2 (the conditional expectation is the least mean squares estimator)**
>
> Assume $E[\Theta^2] < \infty$ (so that every mean squared error below is finite).
>
> (a) For each $x$, and for every number $c$, $E\big[(\Theta - E[\Theta \mid X = x])^2 \mid X = x\big] \le E\big[(\Theta - c)^2 \mid X = x\big]$.
>
> (b) For every estimator $g(X)$, $E\big[(\Theta - E[\Theta \mid X])^2\big] \le E\big[(\Theta - g(X))^2\big]$.
>
> The estimator $\hat\Theta_{\text{LMS}} = E[\Theta \mid X]$ is called the **least mean squares (LMS) estimator**.

**Proof.** Part (a) is the identity displayed just above: the right side exceeds the left by $(E[\Theta \mid X = x] - c)^2 \ge 0$.

For part (b), apply (a) with the particular number $c = g(x)$. For every value $x$,

$$
E\big[(\Theta - E[\Theta \mid X = x])^2 \mid X = x\big] \le E\big[(\Theta - g(x))^2 \mid X = x\big] .
$$

Read both sides as functions of $x$; replacing $x$ by the random variable $X$ gives an inequality between two random variables that holds whatever value $X$ takes. Take expectations of both sides. By the law of iterated expectations (Section 7.6), $E\big[E[\,Y \mid X\,]\big] = E[Y]$ for any $Y$, so the left side becomes $E[(\Theta - E[\Theta \mid X])^2]$ and the right side becomes $E[(\Theta - g(X))^2]$. Expectation preserves inequalities, so (b) follows. ∎

The lecture makes the logic vivid. You program one box to output $E[\Theta \mid X]$. A rival programs a box that outputs some other $g(X)$. For *every* possible data value you do at least as well as the rival in that conditional universe; so you also do at least as well after averaging over all data values. The conditional statement (a) is the stronger one: it says that the posterior mean is optimal *after* you have seen your data, not merely on average over data you might have seen.

### How good is it? Conditional and overall mean squared error

When you report $E[\Theta \mid X = x]$, your manager may ask how large an error to expect. The answer is the **conditional mean squared error**

$$
E\big[(\Theta - E[\Theta \mid X = x])^2 \mid X = x\big] = \operatorname{var}(\Theta \mid X = x) ,
$$

the variance of the posterior. It is the "variance in the new universe". The **overall mean squared error**, averaged over all data you might see, follows from iterated expectations:

$$
E\big[(\Theta - E[\Theta \mid X])^2\big] = E\big[\operatorname{var}(\Theta \mid X)\big] .
$$

For a general estimator $\hat\Theta = g(X)$ the conditional mean squared error is $E[(\Theta - g(x))^2 \mid X = x]$, which by the identity above equals $\operatorname{var}(\Theta \mid X = x) + (E[\Theta \mid X = x] - g(x))^2$: the LMS error plus a penalty for being off-centre. This formula is the quickest way to evaluate any other estimator once the LMS quantities are known, and we will use it repeatedly.

### A worked example with uniform noise

Lecture 22's example has a uniform prior and uniform measurement noise. We use our own numbers.

> **Worked example 11.4: a uniform unknown seen through uniform noise**
>
> Let $\Theta$ be uniform on $[0, 8]$, and let $X = \Theta + W$, where the noise $W$ is uniform on $[-1, 1]$ and independent of $\Theta$. So given $\Theta = \theta$, the measurement $X$ is uniform on $[\theta - 1, \theta + 1]$.
>
> *Joint density.* Prior times likelihood is $\frac18 \cdot \frac12 = \frac{1}{16}$, but only where both are positive: $0 \le \theta \le 8$ and $\theta - 1 \le x \le \theta + 1$. In the $(x, \theta)$ plane this is a slanted band (a parallelogram) of width 2 around the line $\theta = x$, running from $x = -1$ to $x = 9$. Its area is $8 \times 2 = 16$, consistent with the density $\frac{1}{16}$.
>
> *Posterior.* Fix $x$. The conditional density of $\Theta$ is a vertical slice through a flat joint density, so it is flat too: given $X = x$, $\Theta$ is uniform on the interval where the slice meets the band,
>
> $\displaystyle \big[\max(0, x - 1),\ \min(8, x + 1)\big] .$
>
> *LMS estimator.* The mean of a uniform is the midpoint of its interval:
>
> $\displaystyle E[\Theta \mid X = x] = \begin{cases} \dfrac{x + 1}{2}, & -1 \le x \le 1,\\[6pt] x, & 1 \le x \le 7,\\[6pt] \dfrac{x + 7}{2}, & 7 \le x \le 9. \end{cases}$
>
> In the middle range the slice is the full interval $[x - 1, x + 1]$, centred on $x$. Near the ends the slice is cut off by the prior range, and the estimate is pulled inwards. For instance, a reading $x = 0.5$ gives the posterior interval $[0, 1.5]$ and the estimate $0.75$, not $0.5$: values below 0 are impossible, so the estimate moves up.
>
> *Conditional mean squared error.* The variance of a uniform on an interval of length $\ell$ is $\ell^2/12$. The slice length is $x + 1$, then $2$, then $9 - x$, so
>
> $\displaystyle \operatorname{var}(\Theta \mid X = x) = \begin{cases} (x + 1)^2/12, & -1 \le x \le 1,\\ 4/12 = 1/3, & 1 \le x \le 7,\\ (9 - x)^2/12, & 7 \le x \le 9. \end{cases}$
>
> At $x = 0.5$ this is $1.5^2/12 = 0.1875$. At the extreme reading $x = -1$ it is 0: the only way to read $-1$ is $\Theta = 0$ with noise $-1$, so we know $\Theta$ exactly.
>
> *Overall mean squared error.* We need the density of $X$. Integrating the joint density over $\theta$ gives $\frac{1}{16}$ times the slice length: $f_X(x) = (x + 1)/16$ on $[-1, 1]$, $\frac{2}{16} = \frac18$ on $[1, 7]$, and $(9 - x)/16$ on $[7, 9]$. (Check: total area $\frac{1}{16} \cdot \frac{2 \cdot 2}{2} \cdot 2 + \frac18 \cdot 6 = \frac14 + \frac34 = 1$.) By symmetry the two end pieces contribute equally, so
>
> $\displaystyle E\big[\operatorname{var}(\Theta \mid X)\big] = 2\int_{-1}^{1} \frac{(x + 1)^2}{12} \cdot \frac{x + 1}{16}\, dx + \int_{1}^{7} \frac13 \cdot \frac18\, dx = 2 \cdot \frac{1}{192}\int_0^2 u^3\, du + \frac{6}{24} = \frac{2 \cdot 4}{192} + \frac14 = \frac{7}{24} \approx 0.292 ,$
>
> using the substitution $u = x + 1$. Compare the no-data baseline $\operatorname{var}(\Theta) = 16/3 \approx 5.33$: the measurement removes about 95% of the mean squared error.
>
> *MAP.* The posterior is flat on its interval, so every point of the interval maximises it. The MAP rule does not single out an estimate here. The LMS estimator has no such difficulty.

The figure shows the whole example at a glance. In the left panel the shaded parallelogram is the set of possible $(x, \theta)$ pairs; for any reading $x$, the vertical slice through it is the posterior's support, and the LMS curve runs through the midpoints of the slices. It is made of three straight pieces with kinks at $x = 1$ and $x = 7$, so it is *not* a linear function of $x$; the lecturer stresses that this is typical, and that in general the optimal estimator is some complicated curve. The dashed line is the best *linear* estimator, which Section 11.7 derives. The right panel plots the conditional mean squared error against $x$: it rises quadratically from 0 at the extreme readings to the plateau $\frac13$. Some observations are more informative than others; the error you should expect depends on what you actually observed.

<!-- visual:f11-2 -->

## 11.6 Properties of the LMS estimator

Conditional expectations are the cornerstone of Bayesian estimation and are used heavily in signal processing, communications and control. Lecture 22 derives a few of their theoretical properties. There is no new mathematics here, but the calculations are excellent practice with the two rules that drive everything: *when you condition on $X$, any function of $X$ behaves like a constant*, and *the law of iterated expectations*.

Write $\hat\Theta = E[\Theta \mid X]$ for the LMS estimator and, following the lecture, define the **estimation error**

$$
\tilde\Theta = \hat\Theta - \Theta .
$$

A positive $\tilde\Theta$ means we overestimated.

### The error has zero mean: the estimator is unbiased

> **Theorem 11.3 (properties of the LMS error)**
>
> Let $\hat\Theta = E[\Theta \mid X]$ and $\tilde\Theta = \hat\Theta - \Theta$. Then
>
> (a) $E[\tilde\Theta \mid X = x] = 0$ for every $x$, and hence $E[\tilde\Theta] = 0$;
>
> (b) $E[\tilde\Theta\, h(X)] = 0$ for every function $h$ (for which the expectation exists);
>
> (c) $\operatorname{cov}(\tilde\Theta, \hat\Theta) = 0$;
>
> (d) $\operatorname{var}(\Theta) = \operatorname{var}(\hat\Theta) + \operatorname{var}(\tilde\Theta)$.

**Proof of (a).** By linearity of conditional expectation,

$$
E[\tilde\Theta \mid X] = E[\hat\Theta \mid X] - E[\Theta \mid X] .
$$

Now $\hat\Theta$ is a function of $X$: once you know $X$ you know $\hat\Theta$. So in the conditional universe where $X$ is fixed, $\hat\Theta$ is a constant, and $E[\hat\Theta \mid X] = \hat\Theta$. The second term is $\hat\Theta$ by definition. The difference is 0. This is an equality between random variables, valid whatever value $X$ takes; that is the statement $E[\tilde\Theta \mid X = x] = 0$ for every $x$. Taking expectations and using iterated expectations gives $E[\tilde\Theta] = E\big[E[\tilde\Theta \mid X]\big] = 0$. ∎

The conditional statement is striking: *whatever you observe*, your error is zero on average in that situation. That does not mean the error is zero; it means positive and negative errors balance. An estimator whose error has zero mean is called **unbiased**: it has no systematic tendency to come out high or low.

**Proof of (b).** In the conditional universe where $X$ is known, $h(X)$ is a known constant and can be pulled out:

$$
E[\tilde\Theta\, h(X) \mid X] = h(X)\, E[\tilde\Theta \mid X] = h(X) \cdot 0 = 0 .
$$

Taking expectations of both sides and using iterated expectations, $E[\tilde\Theta\, h(X)] = 0$. ∎

**Proof of (c).** Use $\operatorname{cov}(U, V) = E[UV] - E[U]E[V]$. With $U = \tilde\Theta$ and $V = \hat\Theta$: the term $E[\tilde\Theta\hat\Theta]$ is zero by (b) with $h(X) = E[\Theta \mid X]$, and $E[\tilde\Theta] = 0$ by (a). So $\operatorname{cov}(\tilde\Theta, \hat\Theta) = 0$. More generally the same computation shows that the error is uncorrelated with *every* function of the data. ∎

Why is (c) interesting? Imagine an estimator whose error tended to be negative whenever the estimate was large. Then, on seeing a large estimate, you would say "it's probably too big" and would want to lower it, which means a better estimator existed. The LMS estimator is optimal, so no such correction can be possible, and (c) is the mathematical form of "seeing the estimate gives no hint about the sign of the error".

**Proof of (d).** Rearranging the definition of the error, $\Theta = \hat\Theta - \tilde\Theta$. The variance of a difference of two random variables is the sum of their variances minus twice their covariance (Section 7.4), and the covariance is 0 by (c). ∎

### Reading the variance decomposition

Statement (d) splits the uncertainty in $\Theta$ into two parts. $\operatorname{var}(\tilde\Theta)$ is the uncertainty left after estimation; since $E[\tilde\Theta] = 0$, it is exactly the mean squared error $E[\tilde\Theta^2] = E[\operatorname{var}(\Theta \mid X)]$. $\operatorname{var}(\hat\Theta)$ is the uncertainty the estimator has "absorbed". A good estimator tracks $\Theta$ closely, so it must move around as much as $\Theta$ does, and so it has large variance itself. In the ideal case $\hat\Theta = \Theta$, the error is zero and all of the uncertainty is in $\hat\Theta$.

Substituting $\hat\Theta = E[\Theta \mid X]$ and $\operatorname{var}(\tilde\Theta) = E[\operatorname{var}(\Theta \mid X)]$, statement (d) becomes

$$
\operatorname{var}(\Theta) = \operatorname{var}\big(E[\Theta \mid X]\big) + E\big[\operatorname{var}(\Theta \mid X)\big] ,
$$

which is the **law of total variance** of Section 7.7. The lecturer remarks that this gives the law an alternative interpretation: total uncertainty equals the uncertainty explained by the data plus the uncertainty that remains.

*Numerical check on Worked example 11.4.* There $\operatorname{var}(\Theta) = \frac{16}{3} = \frac{128}{24}$ and $E[\operatorname{var}(\Theta \mid X)] = \frac{7}{24}$, so the decomposition predicts $\operatorname{var}(E[\Theta \mid X]) = \frac{121}{24} \approx 5.042$. The verification script for this chapter computes $\operatorname{var}(E[\Theta \mid X])$ directly by integrating the square of the three-piece estimator against $f_X$, and obtains the same value. Unbiasedness checks too: by the symmetry of the example, $E[\hat\Theta] = 4 = E[\Theta]$.

> **Warning: what unbiased does and does not say**
>
> "Unbiased" here means $E[\tilde\Theta \mid X = x] = 0$, an average over the *posterior* of $\Theta$ for fixed data. It does not say that for a fixed true value $\theta$ the estimates average to $\theta$ over repeated data; that classical notion of unbiasedness is a different property (Chapter 12), and the LMS estimator usually does not have it. In Worked example 11.4, if the true value is $\theta = 0$, the readings fall in $[-1, 1]$ and every estimate $\frac{x + 1}{2}$ is positive, so the estimates average to $\frac12$, not 0.

## 11.7 Linear least mean squares estimation

### Why settle for less than the best?

The LMS estimator is optimal, but it can be hard to get. Computing $E[\Theta \mid X]$ needs the full posterior, and with many unknowns or many measurements that means multi-dimensional integrals. Even when it can be computed, the result is usually a complicated nonlinear function of the data, like the three-piece curve of Worked example 11.4. The lecturer's proposal: put yourself in a straitjacket. Allow only estimators that are **linear** in the data,

$$
\hat\Theta = aX + b ,
$$

and choose the constants $a$ and $b$ to make the mean squared error $E[(\Theta - aX - b)^2]$ as small as possible. The winner is the **linear LMS estimator**, written $\hat\Theta_L$.

An analogy: the LMS estimator is a custom-tailored suit, cut to the exact shape of the joint distribution; the linear LMS estimator is the best off-the-rack suit in a single cut. The off-the-rack suit needs only a few measurements (we will see exactly which), and it fits well when the body is close to the standard shape. The analogy breaks in one respect: a badly fitting estimator can produce values that are *impossible*, such as a negative estimate of a positive quantity, and a suit has no analogue of that.

### Deriving the coefficients

Write $\mu_\Theta = E[\Theta]$, $\mu_X = E[X]$, $\sigma_\Theta^2 = \operatorname{var}(\Theta)$, $\sigma_X^2 = \operatorname{var}(X) > 0$ and $\operatorname{cov}(\Theta, X)$ for the covariance. We minimise in two stages.

*Stage 1: the best $b$ for a fixed $a$.* For fixed $a$, the quantity $\Theta - aX$ is just a random variable, and we are choosing the constant $b$ to minimise $E[((\Theta - aX) - b)^2]$. By the warm-up of Section 11.4 the best constant is its mean,

$$
b = E[\Theta - aX] = \mu_\Theta - a\mu_X ,
$$

and the resulting mean squared error is its variance, $\operatorname{var}(\Theta - aX)$.

*Stage 2: the best $a$.* Expand the variance of the difference (Section 7.4):

$$
\operatorname{var}(\Theta - aX) = \sigma_\Theta^2 - 2a\,\operatorname{cov}(\Theta, X) + a^2\sigma_X^2 .
$$

This is a quadratic in $a$ with positive leading coefficient $\sigma_X^2$. Setting its derivative $-2\operatorname{cov}(\Theta, X) + 2a\sigma_X^2$ to zero gives

$$
a = \frac{\operatorname{cov}(\Theta, X)}{\sigma_X^2} .
$$

Putting the two stages together:

> **Theorem 11.4 (linear LMS estimator)**
>
> If $\operatorname{var}(X) > 0$, the linear estimator that minimises $E[(\Theta - aX - b)^2]$ is
>
> $\displaystyle \hat\Theta_L = E[\Theta] + \frac{\operatorname{cov}(\Theta, X)}{\operatorname{var}(X)}\big(X - E[X]\big),$
>
> and its mean squared error is
>
> $\displaystyle E\big[(\hat\Theta_L - \Theta)^2\big] = (1 - \rho^2)\,\sigma_\Theta^2, \qquad \rho = \frac{\operatorname{cov}(\Theta, X)}{\sigma_\Theta\sigma_X} .$

**Proof of the error formula.** The minimum value is $\operatorname{var}(\Theta - aX)$ at the optimal $a$. Substitute $a = \operatorname{cov}(\Theta, X)/\sigma_X^2$:

$$
\sigma_\Theta^2 - 2\frac{\operatorname{cov}(\Theta, X)^2}{\sigma_X^2} + \frac{\operatorname{cov}(\Theta, X)^2}{\sigma_X^4}\sigma_X^2 = \sigma_\Theta^2 - \frac{\operatorname{cov}(\Theta, X)^2}{\sigma_X^2} = \sigma_\Theta^2\Big(1 - \frac{\operatorname{cov}(\Theta, X)^2}{\sigma_\Theta^2\sigma_X^2}\Big) = (1 - \rho^2)\sigma_\Theta^2 . \ \text{∎}
$$

(If $\sigma_\Theta = 0$ the unknown is a constant, the error is 0, and $\rho$ need not be defined.)

### Reading the formula

The formula is worth reading slowly, as the lecturer does.

- $E[\Theta]$ is what you would report with no data (Section 11.4). It is the starting point.
- $X - E[X]$ is the **news** in the observation: how much the reading differs from what you expected it to be.
- The news is converted into a correction by the factor $\operatorname{cov}(\Theta, X)/\operatorname{var}(X)$. If $\Theta$ and $X$ are positively correlated, a reading above its average suggests that $\Theta$ is above its average too, and the estimate moves up. If they are uncorrelated, the data carry no *linear* information and the estimate stays at $E[\Theta]$.

The error formula shows the two extremes. If $|\rho| = 1$, $\Theta$ is an exact linear function of $X$ and the error is 0. If $\rho = 0$, the error is $\sigma_\Theta^2$, the no-data baseline. In between, the data remove the fraction $\rho^2$ of the prior variance.

Most important, **only means, variances and the covariance enter**. You do not need the full joint distribution. This is why linear estimation is so widely used: second-order statistics can often be estimated or modelled when complete distributions cannot.

Two further properties come from the derivation. The error $\hat\Theta_L - \Theta$ has mean zero (Stage 1 made $b$ the mean of $\Theta - aX$), and it is uncorrelated with $X$ (the derivative condition of Stage 2 says $\operatorname{cov}(\Theta - aX, X) = 0$). Compare Theorem 11.3: the LMS error is uncorrelated with *every* function of $X$; the linear LMS error is guaranteed to be uncorrelated only with $X$ itself. Exercise 10 shows the difference matters.

And of course, since $\hat\Theta_L$ is one particular estimator, Theorem 11.2 guarantees $E[(\hat\Theta_L - \Theta)^2] \ge E[\operatorname{var}(\Theta \mid X)]$. If the conditional expectation happens to be linear, the two estimators coincide.

> **Worked example 11.5: the linear estimator for uniform noise**
>
> Return to Worked example 11.4: $\Theta$ uniform on $[0, 8]$, $X = \Theta + W$ with $W$ uniform on $[-1, 1]$ and independent of $\Theta$.
>
> *Moments.* $E[\Theta] = 4$, $\operatorname{var}(\Theta) = 64/12 = 16/3$, $E[W] = 0$, $\operatorname{var}(W) = 4/12 = 1/3$. Hence $E[X] = 4$. By independence, $\operatorname{var}(X) = \frac{16}{3} + \frac13 = \frac{17}{3}$ and $\operatorname{cov}(\Theta, X) = \operatorname{cov}(\Theta, \Theta) + \operatorname{cov}(\Theta, W) = \frac{16}{3} + 0$.
>
> *Estimator.* $\hat\Theta_L = 4 + \dfrac{16/3}{17/3}(X - 4) = 4 + \dfrac{16}{17}(X - 4)$.
>
> *Error.* $\rho^2 = \dfrac{(16/3)^2}{(16/3)(17/3)} = \dfrac{16}{17}$, so $E[(\hat\Theta_L - \Theta)^2] = \dfrac{1}{17} \cdot \dfrac{16}{3} = \dfrac{16}{51} \approx 0.314$, slightly more than the LMS value $\dfrac{7}{24} \approx 0.292$.
>
> *Comparison at particular readings.* At $x = 3$: LMS gives 3, linear LMS gives $4 - \frac{16}{17} = 3.059$. At $x = 0.5$: LMS gives $0.75$, linear gives $4 - \frac{16}{17}(3.5) = \frac{12}{17} = 0.706$; its conditional mean squared error is $\operatorname{var}(\Theta \mid X = 0.5) + (0.706 - 0.75)^2 = 0.1875 + 0.0019 = 0.1894$. At $x = 8.6$: LMS gives $\frac{8.6 + 7}{2} = 7.8$, but linear LMS gives $4 + \frac{16}{17}(4.6) = 8.329$, *above 8*, a value the prior says is impossible.
>
> The slope $\frac{16}{17}$ is slightly less than 1: the linear estimator "shrinks" each reading towards the prior mean 4, by a factor that depends on how noisy the measurement is compared with the spread of the prior.

Use the interactive to explore this trade-off. You set the length $L$ of the prior interval, the half-width $a$ of the noise, and the observed reading $x$. The panel shows the joint support, the posterior interval for your $x$, the LMS curve, the linear LMS line, and the two overall mean squared errors, $a^2(L - a)/(3L)$ for LMS and $L^2a^2/(3(L^2 + 4a^2))$ for linear LMS (both formulas are derived in the verification script and reduce to $\frac{7}{24}$ and $\frac{16}{51}$ at the defaults). Try making the noise large compared with the prior ($a$ close to $L/2$): the kinks of the LMS curve move inwards, the linear line flattens towards the prior mean, and the gap between the two errors grows. Make the noise small and both errors shrink like $a^2/3$, the variance of the noise.

<!-- visual:i11-2 -->

## 11.8 Several observations, and choosing what to be linear in

### Linear LMS with multiple data

Suppose $\Theta$ is still a single number but we have $n$ measurements $X_1, \ldots, X_n$. The best estimator is still $E[\Theta \mid X_1, \ldots, X_n]$ (Theorem 11.2 holds with $X$ a vector, by the same proof), but now it involves an $n$-dimensional conditioning and is usually hard to compute. The linear alternative restricts to

$$
\hat\Theta = a_1X_1 + \cdots + a_nX_n + b
$$

and minimises $E[(a_1X_1 + \cdots + a_nX_n + b - \Theta)^2]$ over the $n + 1$ coefficients. Expanding the square and taking expectations leaves a quadratic function of the coefficients, whose own coefficients are numbers such as $E[X_iX_j]$, $E[X_i\Theta]$, $E[X_i]$ and $E[\Theta^2]$. Setting the partial derivatives to zero:

$$
\frac{\partial}{\partial b}: \ E\big[\hat\Theta - \Theta\big] = 0, \qquad \frac{\partial}{\partial a_j}: \ E\big[(\hat\Theta - \Theta)X_j\big] = 0 \quad (j = 1, \ldots, n).
$$

These $n + 1$ conditions are a system of linear equations in $b, a_1, \ldots, a_n$. In words: the optimal error has zero mean and is uncorrelated with every observation. (Given the first condition, the second is the same as $\operatorname{cov}(\hat\Theta - \Theta, X_j) = 0$.) The lecturer's two messages are that the system can be handed to any linear-equation solver, and that **only means, variances and covariances appear in it**. A closed form needs matrices and inverses; in one important case it is simple.

### The cleanest example: repeated noisy measurements

Measure a quantity $\Theta$ repeatedly in the laboratory: $X_i = \Theta + W_i$ for $i = 1, \ldots, n$. Assume the noises $W_i$ are independent of each other and of $\Theta$, with $E[W_i] = 0$ and known variances $\sigma_i^2$, and that $\Theta$ has prior mean $\mu$ and prior variance $\sigma_0^2$. Write $w_i = 1/\sigma_i^2$ for $i = 0, 1, \ldots, n$ (so $w_0 = 1/\sigma_0^2$ belongs to the prior) and $S = w_0 + w_1 + \cdots + w_n$.

> **Theorem 11.5 (linear LMS for repeated measurements)**
>
> Under these assumptions the linear LMS estimator and its mean squared error are
>
> $\displaystyle \hat\Theta_L = \frac{\mu/\sigma_0^2 + \sum_{i = 1}^{n} X_i/\sigma_i^2}{\sum_{i = 0}^{n} 1/\sigma_i^2} = \frac{w_0\mu + w_1X_1 + \cdots + w_nX_n}{S}, \qquad E\big[(\hat\Theta_L - \Theta)^2\big] = \frac{1}{S} .$
>
> If in addition $\Theta$ and all $W_i$ are normal, $\hat\Theta_L = E[\Theta \mid X_1, \ldots, X_n]$: the linear estimator is the LMS estimator.

**Proof.** The estimator is linear in the $X_i$, so it suffices to check the optimality conditions. Since $X_i - \Theta = W_i$ and the weights sum to $S$,

$$
\hat\Theta_L - \Theta = \frac{w_0(\mu - \Theta) + \sum_{i = 1}^n w_i(X_i - \Theta)}{S} = \frac{w_0(\mu - \Theta) + \sum_{i = 1}^n w_iW_i}{S} .
$$

Its mean is $\big(w_0(\mu - \mu) + 0\big)/S = 0$. For the covariance with $X_j = \Theta + W_j$, use independence: $\operatorname{cov}(\mu - \Theta, \Theta) = -\sigma_0^2$, $\operatorname{cov}(W_i, W_j) = \sigma_j^2$ if $i = j$ and 0 otherwise, and all cross-covariances between $\Theta$ and noises vanish. So

$$
\operatorname{cov}(\hat\Theta_L - \Theta, X_j) = \frac{w_0(-\sigma_0^2) + w_j\sigma_j^2}{S} = \frac{-1 + 1}{S} = 0 .
$$

Both optimality conditions hold. Because the mean squared error is a convex quadratic in the coefficients (a sum of expectations of squares), a point where all partial derivatives vanish is a minimum. The error is a weighted sum of the independent terms $\mu - \Theta, W_1, \ldots, W_n$, so

$$
E\big[(\hat\Theta_L - \Theta)^2\big] = \frac{w_0^2\sigma_0^2 + \sum_{i = 1}^n w_i^2\sigma_i^2}{S^2} = \frac{w_0 + \sum_{i = 1}^n w_i}{S^2} = \frac{1}{S} .
$$

For the normal case, the posterior density is proportional to the prior times the likelihoods:

$$
f_{\Theta \mid X}(\theta \mid x) \propto \exp\Big(-\frac{(\theta - \mu)^2}{2\sigma_0^2} - \sum_{i = 1}^n \frac{(x_i - \theta)^2}{2\sigma_i^2}\Big) .
$$

The exponent is a quadratic in $\theta$, with $\theta^2$ coefficient $-\frac12 S$ and $\theta$ coefficient $w_0\mu + \sum_i w_ix_i$. Completing the square, it equals $-\frac{S}{2}\big(\theta - \frac{w_0\mu + \sum_i w_ix_i}{S}\big)^2$ plus terms free of $\theta$. So the posterior is normal with mean $\frac{w_0\mu + \sum_i w_ix_i}{S}$ and variance $\frac1S$; its mean is the linear formula. ∎

Look at the structure. The estimate is a **weighted average** of the prior mean and the measurements, with weights that sum to 1 after dividing by $S$. (If $\mu$ and every $X_i$ equal 1, the estimate is 1, as an average must be.) Each measurement is weighted by the inverse of its noise variance: a noisy instrument gets a small weight, and two equally good instruments get equal weights. Most strikingly, **the prior mean is treated exactly like one more data point**, with "noise variance" $\sigma_0^2$. That is a good way to think about Bayesian estimation in general: the prior is information, on the same footing as measurements.

The normal case gives another reading of linear estimation, which the lecture points out: using the linear LMS estimator is essentially the same as pretending that all the random variables are normal.

> **Worked example 11.6: combining a prior with two thermometers**
>
> A room's temperature $\Theta$ has prior mean $20$ degrees and prior standard deviation $2$. Thermometer 1 has noise standard deviation 1 and reads $X_1 = 23$; thermometer 2 has noise standard deviation 2 and reads $X_2 = 18$. Noises are independent, zero-mean, and independent of $\Theta$.
>
> *Weights.* $w_0 = \frac14$, $w_1 = 1$, $w_2 = \frac14$, so $S = 1.5$.
>
> *Estimate.* $\hat\theta_L = \dfrac{\frac14 \cdot 20 + 1 \cdot 23 + \frac14 \cdot 18}{1.5} = \dfrac{5 + 23 + 4.5}{1.5} = \dfrac{32.5}{1.5} = 21.67$ degrees.
>
> *Error.* $1/S = 2/3$, a standard deviation of $0.816$ degrees. With the prior alone the mean squared error would be 4; with the prior and thermometer 1 only, $S = 1.25$, the estimate would be $\frac{5 + 23}{1.25} = 22.4$ with mean squared error $0.8$. The second, poorer thermometer still helps, from $0.8$ to $0.667$, and pulls the estimate towards its reading.
>
> *Sanity check.* The estimate lies between the smallest (18) and largest (23) inputs, closest to the most reliable one (23), as a weighted average should.

The figure draws the example as densities on a temperature axis: the prior and the two measurement likelihoods, each a normal curve centred on its value with its own spread, and the posterior, centred at $21.67$ and narrower than any of the three. The posterior's precision $S = 1.5$ is the sum of the three precisions $0.25 + 1 + 0.25$; notice how much narrower the posterior is than even the best single thermometer.

<!-- visual:f11-3 -->

### Transformations of the data: linear in what?

The lecture closes with a subtle point. Suppose your instrument reports $X^3$ instead of $X$. Since $X$ can be recovered from $X^3$ by taking a cube root, the two carry exactly the same information, the posterior given $X$ equals the posterior given $X^3$, and so $E[\Theta \mid X] = E[\Theta \mid X^3]$. **Transforming the data by an invertible function does not change the LMS estimator.**

It *does* change the linear LMS estimator. The best estimator of the form $aX + b$ and the best of the form $aX^3 + b$ are different functions of $X$, with different errors. So when using linear estimation you must decide *linear in what*. Practitioners face this whenever they choose between plotting data on an ordinary scale or a logarithmic one before fitting a line. You can also enlarge the family: use $X$, $X^2$, $X^3$ as three "observations" (they contain the same information, but they are different random variables) and fit $\hat\Theta = a_1X + a_2X^2 + a_3X^3 + b$. This is still linear estimation, linear in the coefficients, and the same normal equations apply; as a function of $X$ it is a cubic.

A small example shows how much the choice can matter. Let $X$ be uniform on $[-1, 1]$ and $\Theta = X^2$, an unknown that is a known but nonlinear function of the data. The LMS estimator is $E[\Theta \mid X] = X^2$, with error 0. The best estimator of the form $aX + b$ has $a = \operatorname{cov}(X^2, X)/\operatorname{var}(X) = E[X^3]/\operatorname{var}(X) = 0$ (since $X$ is symmetric about 0), so it is the constant $E[X^2] = \frac13$, with mean squared error $\operatorname{var}(X^2) = E[X^4] - \frac19 = \frac15 - \frac19 = \frac{4}{45}$. The best estimator linear in $X^2$ is $X^2$ itself, with error 0. The data were perfectly informative; the straight-line family simply could not see it. Here $\Theta$ and $X$ are *uncorrelated* even though $\Theta$ is a function of $X$: zero correlation means no *linear* relation, not independence.

## 11.9 A complete case study: Romeo, Juliet and an unknown lateness

Recitation 22 and the two recitation videos "Inferring a Parameter of Uniform" (Parts 1 and 2) work one problem through every idea of the chapter. We follow their structure and add numbers of our own.

Juliet is late for every date by a random amount $X$, uniform on $[0, \theta]$ hours. The parameter $\theta$ is unknown; Romeo models it as a random variable $\Theta$, uniform on $[0, 1]$.

### The posterior after one date

*Likelihood.* $f_{X \mid \Theta}(x \mid \theta) = 1/\theta$ for $0 \le x \le \theta$, and 0 otherwise.

*Denominator.* For $0 < x \le 1$, the joint density $1 \cdot \frac1\theta$ is positive only for $\theta \ge x$, so

$$
f_X(x) = \int_x^1 \frac1\theta\, d\theta = \ln 1 - \ln x = -\ln x = |\ln x| .
$$

($\ln x < 0$ for $0 < x < 1$, so $-\ln x$ is positive; the course writes it as $|\ln x|$.)

*Posterior.*

$$
f_{\Theta \mid X}(\theta \mid x) = \frac{1 \cdot \frac1\theta}{|\ln x|} = \frac{1}{\theta\,|\ln x|}, \qquad x \le \theta \le 1 .
$$

Interpret it as the recitation does. Observing a lateness of $x$ rules out every $\theta < x$: Juliet cannot be $x$ hours late if her lateness never exceeds $\theta$. Among the remaining values, smaller $\theta$ are more plausible, because a small $\theta$ concentrates the lateness on a short interval and so makes the observed value more likely; hence the decreasing $1/\theta$ shape.

### Several dates

Suppose the latenesses on $n$ dates, $X_1, \ldots, X_n$, are conditionally independent given $\Theta$, each uniform on $[0, \Theta]$. The likelihood is the product $\theta^{-n}$, but only if $\theta \ge x_i$ for every $i$, that is, $\theta \ge \bar x = \max_i x_i$. So

$$
f_{\Theta \mid X}(\theta \mid x_1, \ldots, x_n) = \frac{\theta^{-n}}{c(\bar x)}, \qquad \bar x \le \theta \le 1, \qquad c(\bar x) = \int_{\bar x}^1 \theta^{-n}\, d\theta .
$$

Only the largest lateness matters for the support, and the shape $\theta^{-n}$ grows steeper with every date: with more data Romeo becomes more certain, and the posterior piles up just above $\bar x$.

### MAP and LMS estimates

*MAP.* The posterior is decreasing on $[x, 1]$, so its peak is at the left end: $\hat\theta_{\text{MAP}}(x) = x$ (and $\bar x$ with $n$ dates). The recitation calls this an optimistic estimate: it gives Juliet the benefit of the doubt, assuming her observed lateness was the worst she could possibly do.

*LMS.*

$$
\hat\theta_{\text{LMS}}(x) = E[\Theta \mid X = x] = \int_x^1 \theta \cdot \frac{1}{\theta|\ln x|}\, d\theta = \frac{1 - x}{|\ln x|} .
$$

It always exceeds the MAP estimate, because the posterior has all its mass to the right of $x$.

### Conditional mean squared errors

For any estimate $\hat\theta$ (a number, once $x$ is fixed), expand the square and integrate term by term against the posterior. The three integrals are $\int_x^1 \frac{d\theta}{\theta|\ln x|} = 1$, $\int_x^1 \frac{\theta\, d\theta}{\theta|\ln x|} = \frac{1 - x}{|\ln x|}$ and $\int_x^1 \frac{\theta^2\, d\theta}{\theta|\ln x|} = \frac{1 - x^2}{2|\ln x|}$. So

$$
E\big[(\hat\theta - \Theta)^2 \mid X = x\big] = \hat\theta^2 - 2\hat\theta\,\frac{1 - x}{|\ln x|} + \frac{1 - x^2}{2|\ln x|} .
$$

Substituting $\hat\theta = x$ gives the MAP error; substituting $\hat\theta = (1 - x)/|\ln x|$ gives the LMS error, which simplifies to $\frac{1 - x^2}{2|\ln x|} - \big(\frac{1 - x}{|\ln x|}\big)^2$, the posterior variance.

### The linear LMS estimator

The ingredients come from the law of iterated expectations and the law of total variance, conditioning on $\Theta$:

- $E[\Theta] = \frac12$ and $\operatorname{var}(\Theta) = \frac{1}{12}$, so $E[\Theta^2] = \frac{1}{12} + \frac14 = \frac13$.
- $E[X \mid \Theta] = \Theta/2$, so $E[X] = E[\Theta]/2 = \frac14$.
- $\operatorname{var}(X \mid \Theta) = \Theta^2/12$, so $\operatorname{var}(X) = E[\Theta^2/12] + \operatorname{var}(\Theta/2) = \frac{1}{36} + \frac{1}{48} = \frac{4 + 3}{144} = \frac{7}{144}$.
- $E[\Theta X] = E\big[\Theta\, E[X \mid \Theta]\big] = E[\Theta^2/2] = \frac16$, so $\operatorname{cov}(\Theta, X) = \frac16 - \frac12\cdot\frac14 = \frac{1}{24}$.

Therefore

$$
\hat\Theta_L = \frac12 + \frac{1/24}{7/144}\Big(X - \frac14\Big) = \frac12 + \frac67\Big(X - \frac14\Big) = \frac67 X + \frac27 ,
$$

with $\rho^2 = \dfrac{(1/24)^2}{(1/12)(7/144)} = \dfrac37$ and overall mean squared error $(1 - \frac37)\cdot\frac{1}{12} = \frac{1}{21} \approx 0.0476$.

> **Worked example 11.7: Juliet is 24 minutes late**
>
> Romeo observes $x = 0.4$ hours. Then $|\ln 0.4| = 0.9163$.
>
> *Posterior.* $f_{\Theta \mid X}(\theta \mid 0.4) = \dfrac{1}{0.9163\,\theta}$ on $[0.4, 1]$.
>
> *Three estimates.* MAP: $0.4$. LMS: $\dfrac{0.6}{0.9163} = 0.6548$. Linear LMS: $\frac67(0.4) + \frac27 = \frac{4.4}{7} = 0.6286$.
>
> *Conditional mean squared errors.* The fixed pieces are $\frac{1 - x}{|\ln x|} = 0.6548$ and $\frac{1 - x^2}{2|\ln x|} = \frac{0.84}{1.8326} = 0.4584$. MAP: $0.16 - 2(0.4)(0.6548) + 0.4584 = 0.0945$. LMS: $0.4584 - 0.6548^2 = 0.0296$. Linear LMS: $0.0296 + (0.6286 - 0.6548)^2 = 0.0296 + 0.0007 = 0.0303$.
>
> LMS is best, as Theorem 11.2 promises; linear LMS is a close second; MAP is about three times worse in mean squared error. Of course MAP was never designed for squared error.
>
> *More dates.* If after five dates the largest lateness is $\bar x = 0.5$, then $c = \int_{0.5}^1 \theta^{-5}\, d\theta = \frac{2^4 - 1}{4} = \frac{15}{4}$, and $E[\Theta \mid \text{data}] = \frac{1}{c}\int_{0.5}^1 \theta^{-4}\, d\theta = \frac{4}{15}\cdot\frac{2^3 - 1}{3} = \frac{28}{45} = 0.622$, much closer to the MAP value $0.5$ than the single-date LMS estimate at the same reading, $\frac{1 - 0.5}{|\ln 0.5|} = 0.721$.

The figure compares the three estimators over all readings. In the left panel, MAP is the diagonal $\hat\theta = x$, the LMS curve lies above it and bends up to meet 1 as $x \to 1$, and the linear LMS line stays close to the LMS curve for most readings but keeps rising past 1: at $x = 1$ it gives $\frac87$, which the prior says is impossible (the recitation makes the same point). The right panel shows the conditional mean squared errors. LMS is lowest everywhere, as it must be; linear LMS nearly matches it for small and moderate $x$ but becomes worse than even MAP near $x = 1$, precisely because it overshoots; MAP is worst for most readings.

<!-- visual:f11-4 -->

Averaged over all readings, the three overall mean squared errors are: MAP $E[(X - \Theta)^2] = E\big[E[(X - \Theta)^2 \mid \Theta]\big] = E[\Theta^2/3] = \frac19 \approx 0.111$ (given $\Theta$, $\Theta - X$ is uniform on $[0, \Theta]$, with second moment $\Theta^2/3$); linear LMS $\frac{1}{21} \approx 0.0476$; and LMS $E[\operatorname{var}(\Theta \mid X)] = \frac13 - \ln\frac43 \approx 0.0457$. (The LMS value comes from integrating the posterior variance against $f_X(x) = |\ln x|$; the verification script checks it numerically.) The simple straight line gives up less than 5% relative to the optimal curve.

## 11.10 Comparing the three estimators

### A joint density on a region

Tutorial 11 asks for LMS and linear LMS estimates when the joint density is uniform over a region drawn in the plane. We work a modified region of our own.

> **Worked example 11.8: estimation on a bent strip**
>
> Let $(X, Y)$ be uniform on the region $R$ made of the triangle $\{0 \le x \le 1,\ 0 \le y \le x\}$ joined to the parallelogram $\{1 \le x \le 3,\ x - 1 \le y \le x\}$. The areas are $\frac12$ and $2$, so the joint density is $\frac{1}{5/2} = \frac25$ on $R$. We estimate $Y$ from $X$.
>
> *LMS estimator, read off the picture.* A vertical slice at $x$ is the interval $[0, x]$ for $0 \le x \le 1$ and $[x - 1, x]$ for $1 \le x \le 3$; the conditional density of $Y$ is flat on it, so the conditional mean is the midpoint:
>
> $\displaystyle g(x) = E[Y \mid X = x] = \begin{cases} x/2, & 0 \le x \le 1,\\ x - \tfrac12, & 1 \le x \le 3. \end{cases}$
>
> *Conditional and overall mean squared error.* Slice lengths $x$ and 1 give $\operatorname{var}(Y \mid X = x) = x^2/12$ on $[0, 1]$ and $\frac{1}{12}$ on $[1, 3]$. The marginal is $f_X(x) = \frac25 x$ on $[0, 1]$ and $\frac25$ on $[1, 3]$. So
>
> $\displaystyle E\big[(Y - g(X))^2\big] = E\big[\operatorname{var}(Y \mid X)\big] = \int_0^1 \frac{x^2}{12}\cdot\frac{2x}{5}\, dx + \int_1^3 \frac{1}{12}\cdot\frac25\, dx = \frac{1}{120} + \frac{1}{15} = \frac{3}{40} = 0.075 .$
>
> *Moments for the linear estimator.* $E[X] = \int_0^1 \frac25x^2\,dx + \int_1^3 \frac25x\,dx = \frac{2}{15} + \frac85 = \frac{26}{15}$. $E[X^2] = \int_0^1\frac25x^3\,dx + \int_1^3\frac25x^2\,dx = \frac{1}{10} + \frac{52}{15} = \frac{107}{30}$, so $\operatorname{var}(X) = \frac{107}{30} - \frac{676}{225} = \frac{253}{450}$. By iterated expectations $E[Y] = E[g(X)] = \frac{1}{15} + \frac65 = \frac{19}{15}$ and $E[XY] = E[X g(X)] = \frac{1}{20} + \frac83 = \frac{163}{60}$, so $\operatorname{cov}(X, Y) = \frac{163}{60} - \frac{26}{15}\cdot\frac{19}{15} = \frac{469}{900}$.
>
> *Linear LMS.* The slope is $\frac{469/900}{253/450} = \frac{469}{506} = 0.927$, so
>
> $\displaystyle \hat Y_L = \frac{19}{15} + \frac{469}{506}\Big(X - \frac{26}{15}\Big) \approx 0.927X - 0.340 .$
>
> Its error: $\operatorname{var}(Y) = E[\operatorname{var}(Y \mid X)] + \operatorname{var}(g(X)) = \frac{3}{40} + \frac{877}{1800} = \frac{253}{450}$, and $E[(Y - \hat Y_L)^2] = \operatorname{var}(Y) - \frac{\operatorname{cov}(X, Y)^2}{\operatorname{var}(X)} = \frac{481}{6072} \approx 0.0792$, slightly above the LMS value $0.075$, as it must be.
>
> *An impossible estimate.* At $x = 0.1$ the linear estimate is about $0.927(0.1) - 0.340 = -0.247$, although $Y \ge 0$ always. Tutorial 11 notes the same artefact: a straight line fitted to a bent relationship can leave the region of possible values.
>
> *MAP.* For each $x$ the conditional density is flat, so every point of the slice is a MAP estimate. As Tutorial 11 says, MAP gives no meaningful answer here.

### When data tell you nothing

Problem Set 10 contains a useful cautionary case. If the joint density factors, $f_{X,Y}(x, y) = f_X(x) f_Y(y)$, then $f_{X \mid Y}(x \mid y) = f_X(x)$ does not depend on $y$, and every estimator of $X$ based on $Y$ (LMS, MAP or linear) returns the same answer whatever $y$ is: the no-data answer. Independence means the observation is useless for inference, and the formulas confirm it. Exercise 12 works an example.

### Summary of the comparison

| | MAP | LMS | Linear LMS |
|---|---|---|---|
| Definition | peak of posterior | mean of posterior, $E[\Theta \mid X]$ | best $aX + b$ |
| Optimal for | probability of error (discrete $\Theta$) | mean squared error, among all estimators | mean squared error, among linear estimators |
| Needs | posterior up to a constant | full posterior (normalised) | means, variances, covariance |
| Typical shape | anything; may be undefined (flat posterior) | nonlinear curve | straight line |
| Pitfalls | ties, plateaus, boundary peaks | hard integrals | can leave the range of possible values |
| Coincides with another when | equals LMS if the posterior is symmetric with a single peak | equals MAP in that case | equals LMS if $E[\Theta \mid X]$ is linear (e.g. all normal) |

The last row has a precise reading. If the posterior is symmetric about its unique peak (a normal posterior, say), the mean and the peak coincide, so MAP and LMS agree. If $E[\Theta \mid X]$ happens to be linear in $X$, the linear LMS estimator equals it, because the LMS estimator is then itself in the linear family.

Lecture 22's closing slide lists the standard examples that the course returns to again and again: $X_i$ uniform on $[0, \theta]$ with a uniform prior on $\theta$ (Section 11.9), $X_i$ Bernoulli with a uniform or beta prior on the success probability (Worked example 11.1 and Exercise 13), and $X_i$ normal with mean $\theta$, known variance, and a normal prior on $\theta$ (Theorem 11.5). With the three estimation methods (MAP, LMS and linear LMS) they make a small grid that covers most of Bayesian estimation at this level.

## 11.11 Exercises

1. **(Concept)** For each problem, say whether it is hypothesis testing or estimation, and whether it is model building or inference of an unknown variable. (a) A known test tone $S$ is sent and the receiver measures $X = aS + W$ to learn the attenuation $a$. (b) With $a$ known, a receiver sees $X = aS + W$ and must decide whether the transmitted bit $S$ was $-1$ or $+1$. (c) A pollster estimates the fraction of voters favouring a candidate. (d) A trial must decide whether a drug is effective or not. (e) A physicist estimates the mass of the electron. For (e), describe how a classical and a Bayesian statistician would model the unknown differently.
2. **(Computation)** An unknown $\Theta$ takes the values 1, 2, 3 with prior probabilities $0.5$, $0.3$, $0.2$. Given $\Theta = \theta$, the observation $X$ is uniform on the integers $\{1, \ldots, \theta\}$. We observe $X = 2$. Find the posterior PMF, the MAP estimate and its conditional probability of error, the LMS estimate, and the conditional mean squared errors of both estimates.
3. **(Computation)** (Adapted from the recitation "Inferring a Continuous Random Variable from a Discrete Measurement".) A coin's bias $Q$ has prior density $f_Q(q) = 6q(1 - q)$ on $[0, 1]$. (a) Find the probability that two tosses both land heads. (b) Given two heads, find the posterior density, the MAP estimate and the LMS estimate. (c) Given one head and one tail, find the posterior and both estimates. (d) Compare (b) with Worked example 11.1 and explain the coincidence.
4. **(Computation)** (Adapted from Problem Set 10, Problem 4.) Coin 1 lands heads with probability $\frac13$ and coin 2 with probability $\frac23$. Alice sends Bob coin 1 with probability $p$ and coin 2 otherwise. Bob tosses it 4 times and sees $K$ heads. (a) Find $P(\text{coin 1} \mid K = k)$. (b) For which $k$ is this larger than $p$? (c) Find the MAP rule in the form "choose coin 1 if $k \le$ threshold". (d) For $p = \frac12$, find the probability that Bob guesses correctly, and compare with guessing without tossing. (e) For which $p$ will Bob never choose coin 1, and for which will he always choose it (break ties in favour of coin 1)?
5. **(Proof)** Binary hypotheses $\Theta \in \{0, 1\}$ with priors $p_0, p_1$ and continuous data with conditional densities $f_0(x)$, $f_1(x)$. A rule decides 1 when $x \in R$ and 0 otherwise. (a) Show that $P(\text{error}) = p_1 + \int_R \big(p_0 f_0(x) - p_1 f_1(x)\big)\, dx$. (b) Deduce, without using Theorem 11.1, that the error is minimised by $R = \{x : p_1 f_1(x) > p_0 f_0(x)\}$, the MAP rule.
6. **(Computation)** A bit $\Theta \in \{0, 1\}$ with $P(\Theta = 1) = \frac14$ is sent; the receiver sees $X = \Theta + W$ with $W$ normal, mean 0, standard deviation $0.5$, independent of $\Theta$. (a) Find the MAP rule as a threshold on $x$. (b) Find its probability of error. (c) Compare with the threshold $\frac12$ and with ignoring the data.
7. **(Computation)** $\Theta$ is equally likely to be 1, 2 or 6. (a) Find the constant $c$ minimising $E[(\Theta - c)^2]$ and the minimum value. (b) Compute $E[(\Theta - 2)^2]$ directly and check it against the formula $\operatorname{var}(\Theta) + (E[\Theta] - c)^2$. (c) Beyond the course: compute $E[|\Theta - 2|]$ and $E[|\Theta - 3|]$. Which is smaller, and what does this suggest about the best constant for absolute error?
8. **(Computation)** (Romeo and Juliet, continued.) Juliet's latenesses on two dates are $0.3$ and $0.5$ hours, with the model of Section 11.9. Find the posterior density, the MAP and LMS estimates, and the conditional mean squared error of each.
9. **(Proof)** Let $\hat\Theta = E[\Theta \mid X]$. (a) Show that for every estimator $g(X)$, $E[(\Theta - g(X))^2] = E[(\Theta - \hat\Theta)^2] + E[(\hat\Theta - g(X))^2]$. (b) Deduce Theorem 11.2(b) again. (c) Take $g$ to be the constant $E[\Theta]$ and obtain the law of total variance. (d) In Worked example 11.4, use (a) to find $E[(\hat\Theta - X)^2]$, then confirm it by direct integration.
10. **(Proof)** (a) From the formula of Theorem 11.4, show directly that the linear LMS error $\hat\Theta_L - \Theta$ has mean zero and is uncorrelated with $X$. (b) Let $X$ be uniform on $[-1, 1]$ and $\Theta = X^2$. Find $\hat\Theta_L$ and show that its error is uncorrelated with $X$ but not with $X^2$. (c) What does (b) say about whether $\hat\Theta_L$ could be improved?
11. **(Computation)** (Adapted from Tutorial 11.) $(X, Y)$ is uniform on the triangle $0 \le y \le x \le 2$. (a) Find the LMS estimator of $Y$ from $X$ and its conditional and overall mean squared errors. (b) Find the linear LMS estimator and its mean squared error. (c) Explain why the answers to (a) and (b) agree. (d) What happens if you try to use MAP?
12. **(Computation)** (Adapted from Problem Set 10, Problem 6.) The joint density of $X$ and $Y$ is $c\,x^2 y$ for $0 < x \le 1$, $0 < y \le 1$, and 0 otherwise. (a) Find $c$. (b) Find the LMS estimate of $X$ given $Y = y$ and its conditional mean squared error. (c) Is it different from your estimate before seeing $Y$? (d) Find the MAP estimate.
13. **(Computation)** (Adapted from Problem Set 10, Problem 5.) A Bernoulli process has unknown success probability $Q$, uniform on $[0, 1]$. Let $T_1$ be the time of the first success and $T_1, \ldots, T_k$ the first $k$ inter-arrival times; given $Q = q$ they are independent geometric with parameter $q$. (a) Find the PMF of $T_1$ and evaluate $P(T_1 = 3)$. (b) Find the LMS estimate of $Q$ given $T_1 = t$, and evaluate it for $t = 3$. (c) Given $T_1 = 3$, $T_2 = 1$, $T_3 = 6$, find the MAP and LMS estimates of $Q$.
14. **(Computation)** $\Theta$ has mean 5 and variance 4. We observe $X = 2\Theta + W$, where $W$ has mean 0, variance 9 and is independent of $\Theta$. (a) Find the linear LMS estimator, its mean squared error and $\rho^2$. (b) Evaluate the estimate when $X = 14$. (c) Under what extra assumption is this also the LMS estimator?
15. **(Application)** A part's length $\Theta$ (in mm) has prior mean 100 and prior standard deviation 5. Three gauges with independent zero-mean errors of standard deviations 2, 4 and 4 read 104, 97 and 101. (a) Find the linear LMS estimate and its mean squared error. (b) Using only the prior and gauges of standard deviation 4, how many gauges are needed to make the mean squared error at most 1?
16. **(Derivation)** (a) For one measurement $X = \Theta + W$ (prior mean $\mu$, variance $\sigma_0^2$; noise variance $\sigma_1^2$), derive the formula of Theorem 11.5 from Theorem 11.4, including the mean squared error. (b) Show that processing two measurements one at a time (use the estimate and error after $X_1$ as the prior mean and variance for $X_2$) gives the same answer as Theorem 11.5 with $n = 2$. (c) Check (b) on Worked example 11.6.
17. **(Application)** Let $X$ be uniform on $[-1, 1]$ and $\Theta = X^2 + W$, with $W$ independent of $X$, mean 0 and variance $0.01$. Find the mean squared error of: (a) the LMS estimator; (b) the best estimator of the form $aX + b$; (c) the best of the form $aX^2 + b$; (d) the best of the form $a_1X + a_2X^2 + b$. Explain the lesson about "linear in what".

### Solutions

> **Solution 11.1**
>
> (a) Estimation (the attenuation $a$ is continuous) and model building: we learn a parameter of the medium using a known input. (b) Hypothesis testing between two values, and inference of an unknown variable ($S$), since the model is already known. (c) Estimation of a continuous unknown (a fraction between 0 and 1). (d) Hypothesis testing: two possibilities, effective or not. (e) Estimation. A classical statistician treats the mass as a fixed unknown number $\theta$ and studies estimators through their behaviour over repeated experiments for each possible $\theta$. A Bayesian treats it as a random variable $\Theta$ whose prior expresses current beliefs (for instance, from earlier experiments), and computes the posterior given the new data. The prior is a statement about knowledge, not a claim that the mass fluctuates.

> **Solution 11.2**
>
> Likelihood of $X = 2$: zero if $\theta = 1$ (the observation cannot exceed $\theta$), $\frac12$ if $\theta = 2$, $\frac13$ if $\theta = 3$. Prior times likelihood: $0$, $0.3 \cdot \frac12 = \frac{3}{20}$, $0.2 \cdot \frac13 = \frac{1}{15}$. Their sum is $\frac{9}{60} + \frac{4}{60} = \frac{13}{60}$, so the posterior is $P(\Theta = 2 \mid X = 2) = \frac{9}{13} \approx 0.692$ and $P(\Theta = 3 \mid X = 2) = \frac{4}{13} \approx 0.308$.
>
> MAP: $\hat\theta = 2$, wrong with conditional probability $\frac{4}{13}$.
>
> LMS: $E[\Theta \mid X = 2] = 2\cdot\frac{9}{13} + 3\cdot\frac{4}{13} = \frac{30}{13} \approx 2.308$. It is not a possible value of $\Theta$; that is fine for squared error.
>
> Errors: $E[\Theta^2 \mid X = 2] = 4\cdot\frac{9}{13} + 9\cdot\frac{4}{13} = \frac{72}{13}$, so the LMS conditional mean squared error is $\operatorname{var}(\Theta \mid X = 2) = \frac{72}{13} - \frac{900}{169} = \frac{36}{169} \approx 0.213$. For MAP, $E[(\Theta - 2)^2 \mid X = 2] = 1 \cdot \frac{4}{13} = \frac{52}{169} \approx 0.308$. Check: $\frac{36}{169} + (\frac{30}{13} - 2)^2 = \frac{36}{169} + \frac{16}{169} = \frac{52}{169}$.

> **Solution 11.3**
>
> (a) Given $Q = q$ the probability of two heads is $q^2$, so by total probability $P(HH) = \int_0^1 6q(1 - q)q^2\, dq = 6\big(\frac14 - \frac15\big) = \frac{3}{10}$.
>
> (b) Posterior $= \dfrac{6q(1 - q)\cdot q^2}{3/10} = 20q^3(1 - q)$ on $[0, 1]$. As in Worked example 11.1, the MAP estimate is $\frac34$ and the LMS estimate is $\frac23$.
>
> (c) Prior times likelihood is $6q(1 - q)\cdot q(1 - q) = 6q^2(1 - q)^2$ (for either order, H then T or T then H; a factor 2 for "one of each in some order" would cancel). Its integral is $6\cdot\frac{2!\,2!}{5!} = \frac{24}{120} = \frac15$, so the posterior is $30q^2(1 - q)^2$. It is symmetric about $\frac12$ with a single peak there, so MAP and LMS both equal $\frac12$.
>
> (d) The prior $6q(1 - q)$ is exactly the posterior that a *uniform* prior produces after one head and one tail. So "prior $6q(1 - q)$ plus two heads" carries the same information as "uniform prior plus H, T, H, H", which is Worked example 11.1. Sequential updating does not care how the data are split between "prior" and "observations".

> **Solution 11.4**
>
> (a) By Bayes' rule with binomial likelihoods (the $\binom4k$ cancels):
>
> $\displaystyle P(\text{coin 1} \mid K = k) = \frac{p\,(\frac13)^k(\frac23)^{4 - k}}{p\,(\frac13)^k(\frac23)^{4 - k} + (1 - p)(\frac23)^k(\frac13)^{4 - k}} = \frac{2^{4 - k}p}{2^{4 - k}p + 2^k(1 - p)} ,$
>
> after multiplying top and bottom by $3^4$.
>
> (b) For $0 < p < 1$: the posterior exceeds $p$ iff $2^{4 - k} > 2^{4 - k}p + 2^k(1 - p)$, iff $2^{4 - k}(1 - p) > 2^k(1 - p)$, iff $4 - k > k$, iff $k < 2$. So $k = 0$ or $1$, independent of $p$. (For $p = 0$ or $1$ the posterior equals $p$ for every $k$.) Fewer heads favour the coin with the smaller heads probability.
>
> (c) Choose coin 1 iff $2^{4 - k}p \ge 2^k(1 - p)$, iff $2^{4 - 2k} \ge \frac{1 - p}{p}$, iff $4 - 2k \ge \log_2\frac{1 - p}{p}$, iff $k \le 2 + \frac12\log_2\frac{p}{1 - p}$.
>
> (d) For $p = \frac12$ the threshold is 2. At $k = 2$ the two posteriors tie; choose coin 1, say. Then $P(K \le 2 \mid \text{coin 1}) = 1 - 4(\frac13)^3(\frac23) - (\frac13)^4 = 1 - \frac{8}{81} - \frac{1}{81} = \frac89$, and $P(K \ge 3 \mid \text{coin 2}) = 4(\frac23)^3(\frac13) + (\frac23)^4 = \frac{32}{81} + \frac{16}{81} = \frac{16}{27}$. So $P(\text{correct}) = \frac12\big(\frac89 + \frac{16}{27}\big) = \frac12\cdot\frac{40}{27} = \frac{20}{27} \approx 0.741$. (Breaking the tie the other way gives $\frac12(\frac{48}{81} + \frac{72}{81}) = \frac{20}{27}$ too.) Without tossing, either guess is right with probability $\frac12$.
>
> (e) Never coin 1: even at $k = 0$ the condition fails, $2^4 p < 1 - p$, i.e. $p < \frac{1}{17}$. Always coin 1: even at $k = 4$ it holds, $2^{-4}p \ge 1 - p$, i.e. $p \ge \frac{16}{17}$. A sufficiently strong prior cannot be overturned by four tosses.

> **Solution 11.5**
>
> (a) An error occurs if $\Theta = 0$ and $X \in R$, or $\Theta = 1$ and $X \notin R$. By total probability,
>
> $\displaystyle P(\text{error}) = p_0\int_R f_0(x)\, dx + p_1\Big(1 - \int_R f_1(x)\, dx\Big) = p_1 + \int_R \big(p_0 f_0(x) - p_1 f_1(x)\big)\, dx .$
>
> (b) The first term does not depend on $R$. The integral adds up the integrand over the points we put in $R$. Including a point where the integrand is negative lowers the total; including a point where it is positive raises it. So the integral is smallest when $R$ contains exactly the points where $p_0 f_0(x) - p_1 f_1(x) < 0$, i.e. $p_1 f_1(x) > p_0 f_0(x)$ (points where the integrand is zero can go either way). This is the MAP rule, since $p_\Theta(\theta) f_{X \mid \Theta}(x \mid \theta)$ is proportional to the posterior.

> **Solution 11.6**
>
> (a) Decide 1 iff $\frac14\cdot\frac{1}{\sigma\sqrt{2\pi}}e^{-(x - 1)^2/(2\sigma^2)} > \frac34\cdot\frac{1}{\sigma\sqrt{2\pi}}e^{-x^2/(2\sigma^2)}$. Taking logarithms and cancelling: $\frac{x^2 - (x - 1)^2}{2\sigma^2} > \ln 3$, i.e. $\frac{2x - 1}{2\sigma^2} > \ln 3$, i.e. $x > x^\ast = \frac12 + \sigma^2\ln 3 = 0.5 + 0.25 \times 1.0986 = 0.7747$. The threshold sits above the midpoint because 0 is three times as likely a priori.
>
> (b) $P(\text{error}) = \frac34 P(W > x^\ast) + \frac14 P(W < x^\ast - 1) = \frac34\big(1 - \Phi(1.549)\big) + \frac14\Phi(-0.451) \approx \frac34(0.0607) + \frac14(0.3261) \approx 0.0455 + 0.0815 = 0.127$.
>
> (c) With threshold $\frac12$: $\frac34(1 - \Phi(1)) + \frac14\Phi(-1) = \Phi(-1) \approx 0.159$. Ignoring the data, the best guess is always 0, wrong with probability $0.25$. The MAP receiver beats both.

> **Solution 11.7**
>
> (a) $c = E[\Theta] = \frac{1 + 2 + 6}{3} = 3$, and the minimum is $\operatorname{var}(\Theta) = \frac{1 + 4 + 36}{3} - 9 = \frac{41}{3} - 9 = \frac{14}{3}$.
>
> (b) $E[(\Theta - 2)^2] = \frac{1 + 0 + 16}{3} = \frac{17}{3}$, and the formula gives $\frac{14}{3} + (3 - 2)^2 = \frac{17}{3}$.
>
> (c) $E[|\Theta - 2|] = \frac{1 + 0 + 4}{3} = \frac53$ and $E[|\Theta - 3|] = \frac{2 + 1 + 3}{3} = 2$. The *median* 2 does better than the mean 3 for absolute error. In fact (beyond the course) the median minimises $E[|\Theta - c|]$: different error measures lead to different "best" estimates, the point Lecture 21 makes about needing to state the rules of the game.

> **Solution 11.8**
>
> The largest lateness is $\bar x = 0.5$ and $n = 2$, so the posterior is proportional to $\theta^{-2}$ on $[0.5, 1]$. The constant: $\int_{0.5}^1 \theta^{-2}\, d\theta = \big[-\theta^{-1}\big]_{0.5}^{1} = -1 + 2 = 1$, so $f_{\Theta \mid X}(\theta \mid x) = \theta^{-2}$ on $[0.5, 1]$.
>
> MAP: the density decreases, so $\hat\theta_{\text{MAP}} = 0.5$.
>
> LMS: $\int_{0.5}^1 \theta\cdot\theta^{-2}\, d\theta = \ln 1 - \ln 0.5 = \ln 2 \approx 0.6931$.
>
> Errors: $E[\Theta^2 \mid \text{data}] = \int_{0.5}^1 1\, d\theta = 0.5$, so the LMS error is $0.5 - (\ln 2)^2 \approx 0.5 - 0.4805 = 0.0195$. The MAP error is $0.0195 + (0.5 - 0.6931)^2 = 0.01955 + 0.03731 = 0.0569$.

> **Solution 11.9**
>
> (a) Write $\Theta - g(X) = (\Theta - \hat\Theta) + (\hat\Theta - g(X))$ and expand:
>
> $\displaystyle E[(\Theta - g(X))^2] = E[(\Theta - \hat\Theta)^2] + 2E\big[(\Theta - \hat\Theta)(\hat\Theta - g(X))\big] + E[(\hat\Theta - g(X))^2] .$
>
> The factor $h(X) = \hat\Theta - g(X)$ is a function of $X$, and $\Theta - \hat\Theta = -\tilde\Theta$. By Theorem 11.3(b), $E[\tilde\Theta\, h(X)] = 0$, so the middle term vanishes.
>
> (b) The last term is nonnegative, so $E[(\Theta - g(X))^2] \ge E[(\Theta - \hat\Theta)^2]$, with equality only if $g(X) = \hat\Theta$ with probability 1.
>
> (c) With $g = E[\Theta]$: the left side is $\operatorname{var}(\Theta)$; the first term on the right is $E[\operatorname{var}(\Theta \mid X)]$; the last is $E[(\hat\Theta - E[\Theta])^2] = \operatorname{var}(\hat\Theta)$, since $E[\hat\Theta] = E[\Theta]$. This is the law of total variance. The identity is a Pythagorean theorem: the error of any estimator splits into two uncorrelated pieces.
>
> (d) With $g(X) = X$: $E[(\Theta - X)^2] = E[W^2] = \frac13$ and $E[(\Theta - \hat\Theta)^2] = \frac{7}{24}$, so $E[(\hat\Theta - X)^2] = \frac13 - \frac{7}{24} = \frac{1}{24}$. Directly: $\hat\Theta - X$ is 0 on $[1, 7]$ and equals $\frac{1 - x}{2}$ on $[-1, 1]$ (and, by symmetry, contributes equally on $[7, 9]$). So the expectation is $2\int_{-1}^{1}\frac{(1 - x)^2}{4}\cdot\frac{x + 1}{16}\, dx = \frac{1}{32}\int_0^2 u^2(2 - u)\, du = \frac{1}{32}\Big(\frac{16}{3} - 4\Big) = \frac{1}{32}\cdot\frac43 = \frac{1}{24}$, with $u = 1 - x$.

> **Solution 11.10**
>
> (a) Write $a = \operatorname{cov}(\Theta, X)/\operatorname{var}(X)$. Then $\hat\Theta_L - \Theta = (E[\Theta] - \Theta) + a(X - E[X])$, whose mean is $0 + 0 = 0$. Its covariance with $X$ is $-\operatorname{cov}(\Theta, X) + a\operatorname{var}(X) = -\operatorname{cov}(\Theta, X) + \operatorname{cov}(\Theta, X) = 0$.
>
> (b) $E[X] = 0$, $E[X^3] = 0$ by symmetry, so $\operatorname{cov}(\Theta, X) = E[X^3] - E[X^2]E[X] = 0$ and $\hat\Theta_L = E[\Theta] = E[X^2] = \frac13$. The error $\frac13 - X^2$ has $\operatorname{cov}(\frac13 - X^2, X) = -E[X^3] = 0$ but $\operatorname{cov}(\frac13 - X^2, X^2) = -\operatorname{var}(X^2) = -\big(\frac15 - \frac19\big) = -\frac{4}{45} \ne 0$.
>
> (c) Because the error is correlated with the function $X^2$ of the data, Theorem 11.3(b) fails, so $\hat\Theta_L$ is not the LMS estimator, and adding an $X^2$ term would improve it (here, all the way to zero error).

> **Solution 11.11**
>
> The triangle has area 2, so the density is $\frac12$. For $0 < x \le 2$ the slice is $[0, x]$, and $f_X(x) = \frac x2$.
>
> (a) Given $X = x$, $Y$ is uniform on $[0, x]$: $E[Y \mid X] = X/2$, conditional mean squared error $x^2/12$. Overall: $E[X^2]/12$ with $E[X^2] = \int_0^2 x^2\cdot\frac x2\, dx = 2$, so $\frac{2}{12} = \frac16$.
>
> (b) $E[X] = \int_0^2 \frac{x^2}{2}\, dx = \frac43$, $\operatorname{var}(X) = 2 - \frac{16}{9} = \frac29$. $E[Y] = E[X]/2 = \frac23$ and $E[XY] = E[X\cdot X/2] = 1$, so $\operatorname{cov}(X, Y) = 1 - \frac43\cdot\frac23 = \frac19$. Slope $\frac{1/9}{2/9} = \frac12$, intercept $\frac23 - \frac12\cdot\frac43 = 0$: $\hat Y_L = X/2$. For its error we need $\operatorname{var}(Y)$: $f_Y(y) = \frac{2 - y}{2}$ on $[0, 2]$, $E[Y^2] = \int_0^2 y^2\frac{2 - y}{2}\, dy = \frac12\big(\frac{16}{3} - 4\big) = \frac23$, $\operatorname{var}(Y) = \frac23 - \frac49 = \frac29$. Then $E[(Y - \hat Y_L)^2] = \frac29 - \frac{(1/9)^2}{2/9} = \frac29 - \frac{1}{18} = \frac16$.
>
> (c) The LMS estimator $X/2$ is already linear, so it belongs to the linear family and must be the best member of it.
>
> (d) For each $x$ the conditional density of $Y$ is flat on $[0, x]$, so every point is a MAP estimate: MAP is not unique and gives no useful answer.

> **Solution 11.12**
>
> (a) $\int_0^1\int_0^1 x^2y\, dy\, dx = \frac13\cdot\frac12 = \frac16$, so $c = 6$.
>
> (b) $f_Y(y) = \int_0^1 6x^2y\, dx = 2y$, so $f_{X \mid Y}(x \mid y) = \frac{6x^2y}{2y} = 3x^2$ on $(0, 1]$. Then $E[X \mid Y = y] = \int_0^1 3x^3\, dx = \frac34$, and since $E[X^2 \mid Y = y] = \int_0^1 3x^4\, dx = \frac35$ the conditional mean squared error is $\frac35 - \frac{9}{16} = \frac{3}{80}$.
>
> (c) No. The conditional density does not depend on $y$; $X$ and $Y$ are independent, and $f_X(x) = 3x^2$ gives the same estimate $\frac34$ without any data.
>
> (d) $3x^2$ increases on $(0, 1]$, so the MAP estimate is 1 for every $y$.

> **Solution 11.13**
>
> (a) Given $Q = q$, $P(T_1 = t \mid q) = (1 - q)^{t - 1}q$. By total probability and the integral formula, $p_{T_1}(t) = \int_0^1 q(1 - q)^{t - 1}\, dq = \frac{1!\,(t - 1)!}{(t + 1)!} = \frac{1}{t(t + 1)}$ for $t = 1, 2, \ldots$. So $P(T_1 = 3) = \frac{1}{12}$. (Check: $\sum_t \big(\frac1t - \frac{1}{t + 1}\big) = 1$.)
>
> (b) The posterior is $t(t + 1)q(1 - q)^{t - 1}$, so $E[Q \mid T_1 = t] = t(t + 1)\int_0^1 q^2(1 - q)^{t - 1}\, dq = t(t + 1)\frac{2!\,(t - 1)!}{(t + 2)!} = \frac{2}{t + 2}$. For $t = 3$: $\frac25$.
>
> (c) The likelihood is $\prod_i q(1 - q)^{t_i - 1} = q^3(1 - q)^{(3 + 1 + 6) - 3} = q^3(1 - q)^7$, and with a uniform prior the posterior is proportional to it. MAP: the derivative of $3\ln q + 7\ln(1 - q)$ is $\frac3q - \frac{7}{1 - q}$, zero at $q = \frac{3}{10}$, which is $k/\sum t_i$. LMS: $\dfrac{\int_0^1 q^4(1 - q)^7\, dq}{\int_0^1 q^3(1 - q)^7\, dq} = \dfrac{4!\,7!/12!}{3!\,7!/11!} = \dfrac{4}{12} = \dfrac13$, which is $(k + 1)/(\sum t_i + 2)$.

> **Solution 11.14**
>
> (a) $E[X] = 10$, $\operatorname{var}(X) = 4\cdot 4 + 9 = 25$, $\operatorname{cov}(\Theta, X) = 2\operatorname{var}(\Theta) = 8$. So $\hat\Theta_L = 5 + \frac{8}{25}(X - 10)$. $\rho^2 = \frac{64}{4\cdot 25} = 0.64$ and the mean squared error is $(1 - 0.64)\cdot 4 = 1.44$ (equivalently $4 - \frac{64}{25} = \frac{36}{25}$).
>
> (b) $5 + 0.32\times 4 = 6.28$.
>
> (c) If $\Theta$ and $W$ are independent normals, $(\Theta, X)$ is jointly normal, $E[\Theta \mid X]$ is linear, and $\hat\Theta_L$ is the LMS estimator. (Rescaling, $X/2 = \Theta + W/2$ fits Theorem 11.5 with noise variance $\frac94$.)

> **Solution 11.15**
>
> (a) Precisions: prior $\frac{1}{25} = 0.04$; gauges $\frac14 = 0.25$, $\frac{1}{16} = 0.0625$, $0.0625$. Sum $S = 0.415$. Estimate $\frac{0.04(100) + 0.25(104) + 0.0625(97) + 0.0625(101)}{0.415} = \frac{4 + 26 + 6.0625 + 6.3125}{0.415} = \frac{42.375}{0.415} \approx 102.11$ mm. Mean squared error $\frac{1}{0.415} \approx 2.41$ mm squared (standard deviation about $1.55$ mm).
>
> (b) With $n$ gauges of standard deviation 4 the error is $\frac{1}{0.04 + n/16}$. It is at most 1 iff $0.04 + \frac{n}{16} \ge 1$, iff $n \ge 15.36$: 16 gauges. One gauge of standard deviation 2 has the precision of four of standard deviation 4.

> **Solution 11.16**
>
> (a) $\operatorname{cov}(\Theta, X) = \sigma_0^2$ and $\operatorname{var}(X) = \sigma_0^2 + \sigma_1^2$. Theorem 11.4 gives $\hat\Theta_L = \mu + \frac{\sigma_0^2}{\sigma_0^2 + \sigma_1^2}(X - \mu) = \frac{\sigma_1^2\mu + \sigma_0^2X}{\sigma_0^2 + \sigma_1^2}$. Dividing top and bottom by $\sigma_0^2\sigma_1^2$ gives $\frac{\mu/\sigma_0^2 + X/\sigma_1^2}{1/\sigma_0^2 + 1/\sigma_1^2}$. The error is $\sigma_0^2 - \frac{\sigma_0^4}{\sigma_0^2 + \sigma_1^2} = \frac{\sigma_0^2\sigma_1^2}{\sigma_0^2 + \sigma_1^2} = \frac{1}{1/\sigma_0^2 + 1/\sigma_1^2}$.
>
> (b) After $X_1$: mean $m_1 = \frac{w_0\mu + w_1X_1}{w_0 + w_1}$ and error variance $\frac{1}{w_0 + w_1}$, i.e. precision $w_0 + w_1$. Using these as the prior for $X_2$, part (a) gives $\frac{(w_0 + w_1)m_1 + w_2X_2}{w_0 + w_1 + w_2} = \frac{w_0\mu + w_1X_1 + w_2X_2}{S}$ with error $\frac1S$, as in Theorem 11.5.
>
> (c) After thermometer 1: $22.4$ with variance $0.8$ (precision $1.25$). Then $\frac{1.25(22.4) + 0.25(18)}{1.5} = \frac{28 + 4.5}{1.5} = 21.67$ and variance $\frac{1}{1.5} = 0.667$, as before.

> **Solution 11.17**
>
> (a) $E[\Theta \mid X] = X^2 + E[W] = X^2$, so the error is $-W$ and the mean squared error is $0.01$.
>
> (b) $\operatorname{cov}(\Theta, X) = E[X^3] + E[WX] = 0$, so the best $aX + b$ is the constant $E[\Theta] = \frac13$, with error $\operatorname{var}(\Theta) = \operatorname{var}(X^2) + 0.01 = \frac{4}{45} + 0.01 \approx 0.0989$.
>
> (c) Treat $V = X^2$ as the observation: $a = \operatorname{cov}(\Theta, V)/\operatorname{var}(V) = \operatorname{var}(V)/\operatorname{var}(V) = 1$ and $b = E[\Theta] - E[V] = 0$, so the estimator is $X^2$, with error $0.01$.
>
> (d) No estimator beats the LMS error $0.01$, and $X^2$ belongs to this family, so the optimum is $a_1 = 0$, $a_2 = 1$, $b = 0$ with error $0.01$. Lesson: the same information ($X$) can be nearly useless or optimal for a linear estimator depending on which functions of the data you allow it to be linear in.

## 11.12 Summary

Bayesian inference treats an unknown as a random variable with a prior distribution. A model of the measurement supplies the likelihood, and Bayes' rule, in whichever of its four forms fits the discrete or continuous nature of the unknown and the data, turns prior and likelihood into the posterior distribution. The posterior is the complete answer. When a single number is required, we must say what we are trying to optimise.

For a discrete unknown, the MAP rule (report the most probable value) minimises the probability of error, both for every observation and on average. In binary hypothesis testing it compares a likelihood ratio with a threshold set by the prior. For a continuous unknown the MAP estimate is the posterior peak: easy to compute, but without the same optimality, and sometimes not unique.

For squared error, the best estimate is the posterior mean $E[\Theta \mid X = x]$. Its conditional mean squared error is the posterior variance, and its overall error is $E[\operatorname{var}(\Theta \mid X)]$. Its error has zero conditional mean and is uncorrelated with every function of the data, which gives the law of total variance a new reading. When the conditional expectation is hard to compute, the linear LMS estimator needs only first and second moments, loses a little accuracy, and may produce impossible values.

- Posterior $\propto$ prior $\times$ likelihood; the denominator only normalises.
- MAP: maximise $p_\Theta(\theta)\,p_{X \mid \Theta}(x \mid \theta)$; optimal for probability of error.
- No data: the best constant is $E[\Theta]$, with error $\operatorname{var}(\Theta)$.
- LMS: $\hat\Theta = E[\Theta \mid X]$; conditional error $\operatorname{var}(\Theta \mid X = x)$; overall error $E[\operatorname{var}(\Theta \mid X)]$.
- LMS error $\tilde\Theta$: $E[\tilde\Theta \mid X] = 0$, $\operatorname{cov}(\tilde\Theta, h(X)) = 0$, $\operatorname{var}(\Theta) = \operatorname{var}(\hat\Theta) + \operatorname{var}(\tilde\Theta)$.
- Linear LMS: $\hat\Theta_L = E[\Theta] + \frac{\operatorname{cov}(\Theta, X)}{\operatorname{var}(X)}(X - E[X])$, error $(1 - \rho^2)\sigma_\Theta^2$.
- Repeated measurements: weighted average of the prior mean and the data with weights $1/\sigma_i^2$; error $1/\sum_{i = 0}^{n} \sigma_i^{-2}$; equal to LMS when everything is normal.
- Invertible transformations of the data leave LMS unchanged but change linear LMS: decide what to be linear in.

## Sources

Course: MIT OpenCourseWare, 6.041SC Probabilistic Systems Analysis and Applied Probability, Fall 2013, Prof. John Tsitsiklis, [https://ocw.mit.edu/courses/6-041sc-probabilistic-systems-analysis-and-applied-probability-fall-2013/](https://ocw.mit.edu/courses/6-041sc-probabilistic-systems-analysis-and-applied-probability-fall-2013/).

- Lecture 21 slides and video transcripts (Fall 2013, and the Fall 2011 alternate delivery), "Bayesian Statistical Inference I": applications of inference, inference as applied probability without unique answers, the $X = aS + W$ example, model building versus variable estimation, hypothesis testing versus estimation, Bayesian versus classical, the four forms of Bayes' rule, the parabola example, the coin with unknown bias, the MAP rule and its rationale in the discrete and continuous cases, estimation without data, and the optimality of the conditional expectation (Sections 11.1 to 11.5).
- Lecture 22 slides and video transcripts (Fall 2013, and the Fall 2011 alternate delivery), "Bayesian Statistical Inference II": the uniform-prior, uniform-noise example and its conditional mean squared error, the properties of the LMS error, the link with the law of total variance, linear LMS and its error formula, linear LMS with multiple data, the repeated-measurement example and the normal case, transformations of the data, and the closing list of standard examples (Sections 11.5 to 11.8 and 11.10).
- Recitation 22 problems and solutions (Romeo and Juliet; the solutions refer to Examples 8.2, 8.7, 8.12 and 8.15 of the textbook) and the recitation videos "Inferring a Parameter of Uniform", Parts 1 and 2 (Section 11.9; Exercise 8).
- Recitation videos "Inferring a Discrete Random Variable from a Continuous Measurement" (Worked example 11.2 and the interactive) and "Inferring a Continuous Random Variable from a Discrete Measurement" (Section 11.2; Exercise 3 is adapted from it).
- Problem Set 10 and solutions: Problem 4 (Exercise 4 is adapted from it; Worked example 11.3 is in its spirit), Problem 5 (Exercise 13 is adapted from it; the integral formula used in Worked example 11.1 is stated there), Problem 6 (Exercise 12 is adapted from it). Problems 1 to 3 of that set concern the limit theorems of Chapter 10.
- Tutorial 11 problems and solutions, Problem 1, and the tutorial video "An Inference Example": LMS, conditional and overall mean squared error, linear LMS and the failure of MAP for a uniform joint density on a region (Worked example 11.8 uses a modified region; Exercise 11 is adapted from it). Problem 2 of Tutorial 11 concerns classical estimation and belongs to Chapter 12.
- Course textbook (the course lists Sections 8.1 and 8.2 as reading for Lecture 21, and pages 225 to 226 with Sections 8.3 and 8.4 for Lecture 22; not consulted directly for this chapter): D. P. Bertsekas and J. N. Tsitsiklis, *Introduction to Probability*, 2nd edition, Athena Scientific, 2008, Chapter 8.

All worked-example numbers and exercise variants are the author's own unless stated as adapted. Statements marked "Beyond the course" (the dependence of MAP on the choice of units in Section 11.3, and the median for absolute error in Exercise 7) are supplementary.
