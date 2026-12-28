## 1.1 A drug, a kiss and a dike

A drug is tested on 100 patients. Fifty-six are cured and 44 show no improvement. Is the drug effective?

Notice how much is hidden in that question. "Effective" is not a number. Fifty-six out of 100 is a fact about these 100 people, but you want a statement about the next patient, or the next thousand. Would a second trial give 56 again? Would it give 49, or 63? Would 56 be impressive if untreated patients recover 50% of the time on their own? Nothing in the data answers these questions by itself. To answer them you must first say, in mathematics, what you think produced the data.

Lecture 1 of MIT 18.650 (Statistics for Applications, Fall 2016, taught by Philippe Rigollet) opens with this kind of question. The slides list three situations that look unrelated:

- **Hydrology.** The Dutch, the lecture says, began building dams and dykes in the 10th century. A dyke should be high enough to survive most floods and low enough to be affordable.
- **Insurance.** Given your driving record and your car, what is a fair premium?
- **Clinical trials.** The 100-patient trial above.

The lecture then asks what these examples have in common, and answers in one word: **randomness**. Each question involves an average ("a fair premium"), a chance ("most floods"), and a measure of reliability ("is 56 out of 100 significant?"). This course is about how to answer such questions with mathematics that you can defend line by line.

This chapter does four jobs.

1. It explains what randomness means in a statistical model, and why a random model is a statement about *our information*, not necessarily about the world.
2. It separates **probability** (the parameters are known and you predict data) from **statistics** (the data are known and you learn the parameters).
3. It walks through one complete example, the "kissing study" of the lecture, from a table of 0s and 1s to a model with an estimator and an accuracy question.
4. It repeats the same recipe for numbers on a continuous scale (a Gaussian model for exam scores) and for positive durations (an exponential model for waiting times).

The accuracy question that we raise here is *answered* in the next chapter, with the law of large numbers and the central limit theorem. Here we only learn to ask it correctly. Asking it correctly is already most of the work: a statistician who has written down the model has usually decided what the answer will look like.

> **Key idea: the shape of the course**
>
> Real situation → data → a **model** (assumptions about where the data came from) → an **estimator** (a recipe that turns data into a guess for an unknown number) → an **accuracy question** (how far is the guess likely to be from the truth?). Every chapter of this book is a refinement of one link in that chain.

## 1.2 Randomness is a model of missing information

### The real problem

Suppose you could watch every couple that kisses in a railway station for a day. You would not see a "random" process. Each person turns their head because of a mixture of handedness, habit, the position of the other person, a bag in one hand, a glance at the clock. If you knew all of that, you could, in principle, predict the direction.

You do not know it. So you describe the outcome as a coin flip with some probability of "right". The lecture states the idea plainly: randomness is a way of modeling lack of information. With perfect information about the conditions of kissing, "physics or sociology would allow us to predict the outcome".

### An analogy, and where it breaks

A weather forecast that says "30% chance of rain" does not mean the atmosphere is flipping a coin. It means: given the measurements we have, 30% of days that look like today turn out wet. Add more satellites and the 30% moves toward 0% or 100%. The probability changes because our information changes, not because the sky changed.

The analogy breaks in two ways. First, a forecaster can always collect more measurements, whereas for some phenomena (the exact thoughts of the kissers, the molecule-level state of a die) more information is practically or physically unavailable. Second, in some systems, such as the measurement noise of a physical instrument, there may be real randomness. The lecture lists both kinds: "real randomness (random student, biased coin, measurement error)" and "deterministic but too complex" phenomena, and treats them the same way. A statistical model does not need to settle which one you face.

### The modeling slogan

The slides condense the position into one line:

$$
\text{complicated process} \;\approx\; \text{simple process} + \text{random noise}.
$$

Good modeling, in the lecture's words, is choosing a *plausible simple process* and a *noise distribution*. The two choices are the model. The word "simple" matters: a simple process has few unknown numbers, and few unknown numbers can be learned from limited data.

## 1.3 Probability and statistics: two directions along one road

### Probability goes forward

When the random mechanism is fully known, you can compute with it. Dice, cards, roulette and fair coins are the classic cases: the chance of each face is 1/6 and the dice do not influence each other.

> **Worked example 1.1: two games with a fair die**
>
> Game A: you receive \$2 if one roll shows 1 or 2, and nothing otherwise. Game B: you receive \$1 if the roll is even, and nothing otherwise. Which game do you want?
>
> The die has six equally likely faces. In Game A the chance of winning is $2/6 = 1/3$, so the expected gain is $2 \cdot \tfrac13 = \tfrac23 \approx 0.667$ dollars. In Game B the chance is $3/6 = 1/2$, so the expected gain is $1 \cdot \tfrac12 = 0.5$ dollars. Game A is better in expectation, even though you win less often.
>
> Now roll two dice and win \$100 if you correctly name the sum $z$ of the two faces. The number of ordered pairs of faces with sum $z$ is $6 - |z - 7|$ for $z = 2, \ldots, 12$, out of 36 equally likely pairs. This is largest for $z = 7$, where it is 6, so $P(\text{sum} = 7) = 6/36 = 1/6$ and the expected prize is $100/6 \approx 16.67$ dollars. Picking $z = 12$ gives only $100/36 \approx 2.78$ dollars.

Everything in this example was deduced from the model "each face has probability 1/6, rolls are independent". No data was used. This is **probability**: from known parameters to predictions about data.

### Statistics goes backward

Now imagine a statistician who has arrived from another planet, has never seen a die, and wants to find its face probabilities. The lecture describes exactly this person: they would roll the die many times, record the counts, and might report that face 1 has probability $1/6 + 0.001$ and face 2 has probability $1/6 - 0.005$.

How big are such fluctuations by chance alone? After 600 rolls of a perfectly fair die, the count of ones is a Binomial$(600, 1/6)$ variable with standard deviation $\sqrt{600 \cdot \tfrac16 \cdot \tfrac56} \approx 9.13$, so the *frequency* of ones has standard deviation $9.13/600 \approx 0.0152$. Deviations of $0.001$ or $0.005$ from $1/6$ are well within one standard deviation, so chance alone easily explains them. The statistician's job, in the lecture's words, is to say: this model with six free numbers is too complicated for the evidence, and the faces should share the same probability. That is a **simplifying assumption**. If it is false (a loaded die), the model has an error, and, as the lecture says, "that's going to be the price to pay to be able to extract anything from our data".

> **Key idea: forward and backward**
>
> Probability: parameters known, data random, predict what the data will look like. Statistics: data known, parameters unknown, infer which parameters could have produced the data. Statistics needs probability because to ask "which truths could have produced this?" you must be able to compute what each candidate truth would produce.

### The drug example, both ways

The lecture puts the two directions side by side with a drug trial.

Probability. Previous studies showed the drug cures 80% of patients, so $p = 0.8$ is given. For a new trial on $n = 100$ patients, let $X$ be the number cured. If patients are independent, $X$ has the Binomial$(100, 0.8)$ distribution. Its mean is $np = 80$ and its standard deviation is $\sqrt{np(1-p)} = \sqrt{100 \cdot 0.8 \cdot 0.2} = 4$. The chance of at least 65 cures can be computed exactly from the binomial formula: $P(X \ge 65) \approx 0.99985$. So we can say that at least 65 patients are cured in about 99.985% of such trials. (The slide rounds this to "99.99%".) These are statements about *future data sets*, not about any individual patient.

Statistics. The trial of Section 1.1 gave 56 cures out of 100. What can we say about the cure probability $p$ of the drug, which now is the unknown? We will see in Chapters 2 and 4 that a standard method gives the 95% interval
$$
0.56 \pm 1.96\sqrt{\frac{0.56\,(1 - 0.56)}{100}} \approx [0.463,\ 0.657].
$$
The interval says that values of $p$ from about 0.46 to 0.66 are plausible given the data. It does not say 0.5 is excluded, so "is the drug better than no treatment?" remains undecided for a placebo rate of 50%. The lecture's own slide runs the same calculation on 78 cures in 100 and reports roughly 69.9% to 86.1%.

<!-- visual:f1-1 -->

The figure draws the two directions as two arrows between the same two boxes, "parameter $p$" and "data". Notice that the arrows are not inverses of each other. Going forward from $p$ gives a *distribution* of possible data sets; going backward from one data set gives a *set* of plausible values of $p$.

## 1.4 What this course is for, and what it is not

The slides state three goals. After the course you should be able to:

1. take a real-life situation and **formulate a statistical problem** in mathematical terms;
2. **select** appropriate statistical methods for it;
3. **understand the implications and limitations** of the methods.

The slides also say what the course is about: the mathematics behind statistical methods, justifying quantitative statements given modeling assumptions, interesting mathematics that arises in statistics, and a toolbox that extends to other models. It is *not* about applied statistical thinking, computational implementation, or a "laundry list of methods".

For you as a reader this has a concrete consequence. When this book says "the estimator is the sample mean", it will always follow with *why* that choice is reasonable, *what* is being assumed, and *how accurate* it is. A formula without those three things is a recipe, and recipes fail silently when their hidden assumptions fail.

The lecture also issues a warning about honest use of data: the theory it builds is "for a very clean use of data". If you try a hypothesis on a data set, find it does not work, and try another hypothesis on the same data, the guarantees of the theory no longer hold as stated. Keep that in mind: the accuracy statements in this book are valid for a procedure and a model chosen before looking at the data.

## 1.5 The kissing study: from data to a model

### The question and the data

A paper in *Nature* (2003) studied whether couples turn their heads to the right when kissing. Let $p$ denote the proportion of all couples that turn right. This $p$ is a single unknown number between 0 and 1. The experiment, as the slides describe it: observe $n$ kissing couples and record 1 for RIGHT and 0 for LEFT; estimate $p$ by the proportion of RIGHT. In the study, $n = 124$ couples were observed and 80 turned right, so

$$
\hat p = \frac{80}{124} \approx 0.645 .
$$

The hat on $\hat p$ is the standard way to mark "an estimate of $p$ computed from data".

### Why 64.5% is not yet an answer

The estimate is above 50%, which suggests a right-turning preference. But what if the data had been RIGHT, RIGHT, LEFT? That is $2/3 \approx 66.7\%$ to the right, which is even larger. Nobody would believe three couples. The lecture's conclusion: "we need a large enough sample size $n$ to make a call", and we need **mathematical modeling** to say how large.

### Step 1: turn the data into numbers

For $i = 1, \ldots, n$ define

$$
R_i = \begin{cases} 1 & \text{if the } i\text{th couple turns to the right},\\ 0 & \text{otherwise.}\end{cases}
$$

A variable that records whether something happened is called an **indicator**. The whole data set is now a list of 0s and 1s, for example $0, 1, 0, 0, 1, \ldots$ with 124 entries. For the question we ask, we do not even need the order: the lecture notes that the first couple is no different from the fifteenth, there is "no time effect", so only the *number of 1s* matters. That observation (that the order carries no information) is itself a modeling assumption. We make it precise next.

### Step 2: the estimator

The **sample average** of the $R_i$ is

$$
\bar R_n = \frac{1}{n}\sum_{i=1}^{n} R_i .
$$

Here $\sum_{i=1}^n R_i$ means $R_1 + R_2 + \cdots + R_n$. Because each $R_i$ is 0 or 1, the sum counts the 1s, so $\bar R_n$ is exactly the proportion of RIGHT. The bar over a letter always means "average of $n$ copies"; the same notation will appear as $\bar X_n$, $\bar T_n$, and so on. We use $\hat p = \bar R_n$ as the **estimator** of $p$.

There is a distinction that the lecture insists on, and that beginners often miss.

- An **estimator** is a *recipe*: a function of the observations $R_1, \ldots, R_n$, written with the variables left free. If the $R_i$ are random, so is $\hat p$. It has a distribution.
- An **estimate** is the *number* you get when you plug in the observed values. In the study, the estimate is $0.645$.

An estimate is one realization of the estimator, in the same way that "the die showed 4" is one realization of "the die roll". The next paragraphs only make sense when you remember which one is random.

### Step 3: the model

To ask how accurate $\hat p$ is, we need to say how the $R_i$ behave from one repetition of the study to another. The lecture proposes three assumptions.

1. Each $R_i$ is a random variable.
2. Each $R_i$ is Bernoulli with the same parameter $p$: $R_i \sim \mathrm{Ber}(p)$.
3. $R_1, \ldots, R_n$ are mutually independent.

A random variable that is Bernoulli with parameter $p$ takes the value 1 with probability $p$ and the value 0 with probability $1 - p$. Together, assumptions 2 and 3 say that $R_1, \ldots, R_n$ are **independent and identically distributed**, abbreviated **i.i.d.**. "Identically distributed" refers to the common $p$; "independent" is assumption 3. This is the single most common model in statistics, and we will meet it again and again.

### Why each assumption is (or is not) reasonable

**Assumption 1: randomness.** This is the position of Section 1.2: we sweep what we do not know about each couple into a probabilistic description. Rigollet describes this as sweeping under the rug everything we do not understand about the couples.

**Assumption 2: Bernoulli, with one common $p$.** There are two separate claims here.

The Bernoulli claim costs us nothing. Any random variable that takes only the two values 0 and 1 is a Bernoulli random variable, whatever else is true. If $P(R_i = 1) = q$, then $R_i$ is Bernoulli with parameter $q$, by definition. In the lecture's words this is "where you have to do the least statistical modeling".

The common-parameter claim is a real assumption. In principle, each couple $i$ could have its own probability $p_i$ of turning right. But then what would the data tell us about $p_i$? Each couple appears once, giving one 0 or 1. The best guess for $p_i$ would be $1$ if couple $i$ turned right and $0$ if they turned left, which is no learning at all: 124 observations, 124 unknowns, and nothing to average. Setting $p_i = p$ for all $i$ is what lets us **pool information across couples**. The price is the assumption that the population is homogeneous: we make a statement about the population, not about any particular person. If young couples and older couples really differ, a finer model with two parameters would be needed, and with more data we could afford it.

**Assumption 3: independence.** It is reasonable if the couples were observed at different places and times and did not influence each other. It fails in the lecture's picture of a flash mob, where everybody has agreed to turn the same way. It would also fail if, say, the experimenter filmed couples at the same wedding dance floor after a choreographed routine.

> **Key idea: modeling is a trade**
>
> Each simplifying assumption (same $p$ for everyone; independence) buys the ability to say something about $p$ from the data. Each also creates a way for the conclusion to be wrong. Good modeling means choosing assumptions that are plausible *and* strong enough to let you learn, then stating them out loud, so a reader can see where the conclusions would break.

### What a second study would look like

Suppose the truth is $p = 0.6$. Then $E[R_i] = 0.6$ and, as we will show in Section 1.7, $\hat p$ has mean 0.6 and standard deviation $\sqrt{0.6 \cdot 0.4/124} \approx 0.044$. A second study of 124 couples would thus most likely produce an estimate between about 0.51 and 0.69 (two standard deviations on each side), not exactly 0.6. The observed 0.645 is only about one standard deviation from 0.6, so it is easily consistent with $p = 0.6$; it is also about 1.3 standard deviations from $p = 0.7$. By contrast, if $p$ were 0.5 the standard deviation would be $\sqrt{0.25/124} \approx 0.045$ and 0.645 would sit more than three standard deviations above it. Measuring a deviation in units of the estimator's standard deviation like this is what "accuracy of the estimator" is asking.


## 1.6 What a statistical model is

### The real problem

"Bernoulli with unknown $p$" is more than a sentence. If you want to write a program, prove a theorem, or compare two models, you need a precise object. A **statistical model** has two ingredients:

- a **sample space** $E$: the set of values a single observation can take;
- a family of probability distributions $\{P_\theta : \theta \in \Theta\}$ on $E$, one distribution for each value of an unknown **parameter** $\theta$, where $\Theta$ is the **parameter space**: the set of values we consider possible.

Rigollet formalizes this at the start of the next lecture, using the same examples we have here (Lecture 2). We use the notation early because it forces you to answer two questions that are easy to skip: *what values can one observation take*, and *which numbers are we trying to learn*?

The true parameter, written $\theta^\ast$, is one fixed unknown element of $\Theta$ (the star marks "the truth"). Data are then generated by $P_{\theta^\ast}$. The goal of estimation is to use data to guess $\theta^\ast$.

### Three models

| Situation | Observation | Sample space $E$ | Family | Parameter space |
|---|---|---|---|---|
| Head-turning, yes or no | $R_i$ | $\{0, 1\}$ | Bernoulli, $P(R_i = 1) = p$ | $p \in (0, 1)$ |
| Exam score | $X_i$ | $\mathbb R$ | Gaussian $\mathcal N(\mu, \sigma^2)$ | $\mu \in \mathbb R,\ \sigma^2 > 0$ |
| Waiting time | $T_i$ | $(0, \infty)$ | Exponential with rate $\lambda$ | $\lambda > 0$ |

In each row the observations are modeled as **i.i.d.** copies from the same member of the family: $R_1, \ldots, R_n$ i.i.d. $\mathrm{Ber}(p)$, $X_1, \ldots, X_n$ i.i.d. $\mathcal N(\mu, \sigma^2)$, $T_1, \ldots, T_n$ i.i.d. $\mathrm{Exp}(\lambda)$. The three rows are the three models of this chapter.

Two details deserve a comment. The Bernoulli parameter space is the *open* interval $(0, 1)$, not $[0, 1]$. The lecture's reason is that if you expected everybody to turn right, or everybody to turn left, you would not be running the study. The sample space of the exponential is $(0, \infty)$ because a waiting time is never negative, and the model should say so.

A model is **well specified** if the true distribution really is a member of the family. No real model is exactly well specified; the question is whether it is close enough for the conclusion you want. We come back to this in Section 1.10.

## 1.7 Accuracy: what makes an estimator good?

### Estimators are random variables

Fix the kissing model. The estimator $\hat p = \bar R_n$ is a function of random variables, so it is a random variable. Run the experiment twice and you get two estimates, not one. Think of the probability distribution of $\hat p$ as the histogram you would see after repeating the whole study thousands of times with fresh couples. Statisticians call this the **sampling distribution** of the estimator.

Rigollet raises two qualities we would like this distribution to have, and illustrates both with silly estimators.

- **Not too volatile.** An estimator that throws away 122 of the 124 couples and averages the remaining two is a legitimate estimator. But with another two couples you would probably get a completely different number. We want the sampling distribution to be narrow. The spread is measured by the **variance**.
- **Centered in the right place.** Suppose a "statistician" answers "72%" no matter what the data say. This estimator is wonderfully stable: every study gives 72%. But it is probably not close to the number being estimated. We want the sampling distribution to be located near the true $p$. The signed difference $E[\hat p] - p$ between the center of the distribution and the truth is the **bias**: it is positive when the estimator overshoots on average and negative when it undershoots.

### Computing the mean and variance of $\hat p$

> **Theorem 1.1 (mean and variance of the sample proportion)**
>
> If $R_1, \ldots, R_n$ are i.i.d. Bernoulli$(p)$, then $E[\hat p] = p$ and $\mathrm{Var}(\hat p) = p(1-p)/n$.

**Proof.** Each $R_i$ equals 1 with probability $p$ and 0 with probability $1 - p$, so
$$
E[R_i] = 1 \cdot p + 0 \cdot (1 - p) = p .
$$
Since $R_i$ is 0 or 1, $R_i^2 = R_i$, hence $E[R_i^2] = p$ and
$$
\mathrm{Var}(R_i) = E[R_i^2] - (E[R_i])^2 = p - p^2 = p(1 - p).
$$
By linearity of expectation (the expectation of a sum is the sum of expectations, whether or not the terms are independent),
$$
E[\hat p] = \frac1n \sum_{i=1}^n E[R_i] = \frac1n \cdot np = p .
$$
For the variance we use that the variance of a *sum of independent* variables is the sum of the variances, and that $\mathrm{Var}(cY) = c^2\,\mathrm{Var}(Y)$:
$$
\mathrm{Var}(\hat p) = \frac{1}{n^2}\sum_{i=1}^n \mathrm{Var}(R_i) = \frac{1}{n^2}\cdot n\,p(1-p) = \frac{p(1-p)}{n}. \qquad \blacksquare
$$

Look at where the hypotheses were used. Identical distribution gave the same $p$ for every term. Independence was used *only* in the variance step, to say that there are no cross terms. If the couples were a flash mob, the mean calculation would still hold but the variance formula would be wrong, and typically much too small. That is exactly why Assumption 3 of Section 1.5 matters for accuracy statements.

Sanity check with $p = 0.6$ and $n = 124$: $\mathrm{Var}(\hat p) = 0.24/124 \approx 0.001935$, so the standard deviation is $\approx 0.0440$, the number used in Section 1.5. For $n = 2$ it is $\sqrt{0.24/2} \approx 0.346$: the two-couple estimator is nearly eight times more volatile.

The variance depends on the unknown $p$, but it never exceeds a fixed bound, because
$$
p(1-p) = \frac14 - \left(p - \frac12\right)^2 \le \frac14 .
$$
So $\mathrm{Var}(\hat p) \le 1/(4n)$ whatever $p$ is. This fact returns in Section 1.10.

### Combining the two qualities

A single number that charges for both volatility and bias is the **mean squared error** of an estimator $\hat\theta$ of $\theta$. Here $\theta$ stands for the true value $\theta^\ast$ of Section 1.6: a fixed number, not random. We drop the star when no confusion is possible.
$$
\mathrm{MSE}(\hat\theta) = E\big[(\hat\theta - \theta)^2\big] = \mathrm{Var}(\hat\theta) + \big(E[\hat\theta] - \theta\big)^2 .
$$
The second equality follows by writing $\hat\theta - \theta = (\hat\theta - E\hat\theta) + (E\hat\theta - \theta)$ and squaring: the cross term has expectation $2(E\hat\theta - \theta)\,E[\hat\theta - E\hat\theta] = 0$.

> **Worked example 1.2: three estimators of $p$**
>
> Take $n = 124$ couples and compare three estimators of $p$.
>
> - $A$: the sample proportion $\hat p = \bar R_n$ of all 124 couples.
> - $B$: the average of the first two couples only, $(R_1 + R_2)/2$.
> - $C$: the constant $0.72$, whatever the data.
>
> For $A$: bias 0 and variance $p(1-p)/124$. For $B$: bias 0 and variance $p(1-p)/2$ (Theorem 1.1 with $n = 2$). For $C$: variance 0 and bias $0.72 - p$.
>
> If the truth is $p = 0.6$: $\mathrm{MSE}(A) = 0.24/124 \approx 0.00194$; $\mathrm{MSE}(B) = 0.24/2 = 0.12$; $\mathrm{MSE}(C) = (0.72 - 0.6)^2 = 0.0144$. Estimator $A$ is the best of the three, $C$ is about 7.4 times worse, and $B$ is about 62 times worse.
>
> If the truth is $p = 0.7$: $\mathrm{MSE}(A) = 0.21/124 \approx 0.00169$, $\mathrm{MSE}(C) = (0.02)^2 = 0.0004$. Now the constant beats the sample proportion! (If the truth is exactly 0.72, $C$ has error zero.)
>
> The lesson is not that $C$ is good. It is that a guarantee must hold *whatever the true $p$ is*. $C$ is brilliant for $p$ near 0.72 and terrible elsewhere ($p = 0.3$ gives MSE $0.1764$), while $A$'s MSE never exceeds $1/(4 \cdot 124) \approx 0.00202$ anywhere.

The figure below shows the three sampling distributions for $p = 0.6$. Look at two things: how wide each curve is, and where its center sits relative to the dashed line at the truth.

<!-- visual:f1-2 -->

You can explore the same picture yourself: change $p$ and $n$ and see how the distribution of $\hat p$ narrows and where it concentrates.

<!-- visual:i1-1 -->

In the interactive, notice what changes when you multiply $n$ by 4 (the spread halves, in agreement with the $1/\sqrt n$ in the standard deviation) and what does *not* change when you move $p$ (the center of $\hat p$ follows $p$ exactly: there is no bias). At $p = 0.5$ the spread is largest.

### The accuracy question

We can now state the question this course keeps returning to. Given a model and an estimator $\hat\theta$, **how far from the true $\theta$ is $\hat\theta$ likely to be, as a function of $n$ and of the unknown parameters?** In the kissing study, the mean and variance alone give only crude bounds on such probabilities. A sharp answer needs the whole distribution of $\hat p$, or a good approximation to it. How many couples do we need before a deviation from 50% means something? Chapter 2 (limit theorems) and Chapter 4 (confidence intervals) supply the tools.

## 1.8 A second model: Gaussian scores

### The problem

A professor has graded 15 exams from a class that is much larger than 15, and wants to describe the distribution of grades in the whole class from this sample. The observations $X_1, \ldots, X_{15}$ are no longer 0 or 1. They can be any numbers. The lecture's modeling choice is: $X_i$ is Gaussian (normal) with mean $\mu$ and variance $\sigma^2$, i.i.d.

### Is it a good model?

The lecture is candid. Nothing says that nature draws grades from a normal distribution. The central limit theorem is "in the background", suggesting that sums of many small effects look Gaussian, but "this is really a matter of convenience". The model is also visibly wrong in one way: a Gaussian puts a positive probability on negative scores, which are impossible. The lecturer's judgment is that the probability is so small that the model is good enough. We will check this with numbers below.

This is the general attitude to take: *a model is a tool with a known defect, and you accept the defect if it is small compared with what you gain*.

### Estimators by replacement: the lecture's motto

What are $\mu$ and $\sigma^2$? By definition $\mu = E[X]$ and $\sigma^2 = E[(X - E[X])^2]$. We do not know these expectations, but we have 15 values drawn from the distribution. The lecture's central slogan (it calls it what "99.9% of statistics is") is:

> **Key idea: replace expectations by averages**
>
> Whenever a method asks for an expectation of something, compute the average of that thing over the sample instead. This is often called the **plug-in principle**. Everything fancier in statistics (minimizing something, correcting for bias, plugging in other estimates) refines this step.

The sample version of the mean is
$$
\hat\mu = \bar X_n = \frac1n \sum_{i=1}^n X_i .
$$
The sample version of the variance replaces the outer expectation by an average and the inner $E[X]$ by $\hat\mu$:
$$
\hat\sigma^2 = \frac1n \sum_{i=1}^n \big(X_i - \bar X_n\big)^2 .
$$
Notice that the kissing estimator was the same thing in disguise: $p = E[R_i]$, so the plug-in estimator is $\bar R_n$. Many calculators use $n - 1$ instead of $n$ in the denominator, to remove a small bias, as the lecture mentions in passing. That correction is studied later; for now we use the plug-in version with $n$, as the lecture does.

A useful algebraic identity: $\hat\sigma^2 = \frac1n\sum X_i^2 - \bar X_n^2$. It is the sample analogue of $\mathrm{Var}(X) = E[X^2] - (E[X])^2$ and is proved in Exercise 11.

> **Worked example 1.3: fifteen exam scores**
>
> The scores transcribed from the lecture are
> $65,\ 41,\ 70,\ 90,\ 58,\ 82,\ 76,\ 78,\ 59,\ 59,\ 84,\ 89,\ 134,\ 51,\ 72.$
> (The 134 is possible because of bonus points.)
>
> The sum is $1108$, so $\hat\mu = 1108/15 \approx 73.87$.
>
> For $\hat\sigma^2$, sum the squared deviations from $73.87$; the result is $\sum_i (x_i - \hat\mu)^2 \approx 6689.7$, so $\hat\sigma^2 = 6689.7/15 \approx 445.98$ and $\hat\sigma = \sqrt{445.98} \approx 21.12$. (With $n - 1 = 14$ in the denominator, $s \approx 21.86$.)
>
> *Check against the lecture.* The transcript states an estimate of 67.5 for $\mu$ and "18" for $\sigma$. The list printed in the transcript does not reproduce those values (we recomputed them from the 15 numbers above); the spoken transcript is a lossy record of a live lecture, so some of the numbers were probably mis-transcribed. The procedure is what matters here, and we use the list as given.
>
> *One extreme value.* Remove the 134 and recompute with the 14 remaining scores: sum $974$, $\hat\mu = 974/14 \approx 69.57$, $\hat\sigma \approx 14.18$. A single observation moves the mean by about 4.3 points and the standard deviation by about 7 points. This sensitivity is a warning about the plug-in estimators of the Gaussian model: they are not robust to outliers, and the i.i.d. Gaussian assumption is at odds with data containing a bonus-point outlier.
>
> *Does the model put much probability below 0?* Under $\mathcal N(73.87,\ 21.12^2)$ the probability of a negative score is $P(Z < -73.87/21.12) = P(Z < -3.50) \approx 2.3 \times 10^{-4}$, about 1 in 4300. The lecturer guessed "probably 10 to the minus 12"; under the model fitted to these scores the probability is much larger than that. It is small but not astronomically small: the model's defect is real but mild.

<!-- visual:f1-3 -->

The figure shows the 15 scores as dots on a line with the fitted Gaussian curve above them. Notice the single dot at 134 far to the right, and the way the curve is widened by it, compared with the curve fitted without it.

What does "accuracy" mean in this model? Both $\hat\mu$ and $\hat\sigma^2$ are random variables, and we want to know how close they are to $\mu$ and $\sigma^2$. For $\hat\mu$ the same argument as Theorem 1.1 gives $E[\hat\mu] = \mu$ and $\mathrm{Var}(\hat\mu) = \sigma^2/n$ (Exercise 6). With 15 observations and $\sigma \approx 21$, the standard deviation of $\hat\mu$ is about $21.12/\sqrt{15} \approx 5.45$ points. So the class average, estimated from 15 exams, is uncertain by several points, which is worth knowing before announcing "the class average is 73.87".

## 1.9 A third model: exponential waiting times

### The problem

Customers arrive at a service desk. You record the time $T_i$, in minutes, between the arrival of customer $i - 1$ and customer $i$, for $i = 1, \ldots, n$. Each $T_i$ is strictly positive. The aim is to describe a typical waiting time and to predict, for example, how often two arrivals are more than three minutes apart.

### The model

A Gaussian could be used for positive data, and it is sometimes used, but a model whose sample space is the whole real line is a poor fit for a quantity that cannot be negative, especially when most values are small and a few are large. The standard choice for waiting times is the **exponential distribution** with rate $\lambda > 0$, which has density
$$
f_\lambda(t) = \lambda e^{-\lambda t}, \qquad t > 0,
$$
and $f_\lambda(t) = 0$ for $t \le 0$. The parameter $\lambda$ is the **rate**: arrivals per minute. The model is $T_1, \ldots, T_n$ i.i.d. $\mathrm{Exp}(\lambda)$ with sample space $E = (0, \infty)$ and parameter space $\lambda > 0$, as in the table of Section 1.6. Exponential distributions are the standard model for inter-arrival times of a Poisson process, a fact from your probability course.

### An estimator by plug-in

How do we estimate $\lambda$? Apply the motto. First find a quantity that is an *expectation* and involves $\lambda$. The mean of the exponential is
$$
E[T] = \int_0^\infty t\,\lambda e^{-\lambda t}\,dt .
$$
Integrate by parts with $u = t$ and $dv = \lambda e^{-\lambda t} dt$, so $v = -e^{-\lambda t}$:
$$
E[T] = \Big[-t e^{-\lambda t}\Big]_0^\infty + \int_0^\infty e^{-\lambda t}\,dt = 0 + \frac1\lambda = \frac1\lambda .
$$
(The boundary term vanishes because $t e^{-\lambda t} \to 0$ as $t \to \infty$.) So $\lambda = 1/E[T]$. Replace the expectation by the average:
$$
\hat\lambda = \frac{1}{\bar T_n}, \qquad \bar T_n = \frac1n\sum_{i=1}^n T_i .
$$

> **Worked example 1.4: eight gaps between customers**
>
> The observed gaps, in minutes, are $2.1,\ 0.7,\ 4.5,\ 1.2,\ 0.3,\ 3.0,\ 1.8,\ 0.8$. The sum is $14.4$, so $\bar T_8 = 14.4/8 = 1.8$ minutes and $\hat\lambda = 1/1.8 \approx 0.556$ arrivals per minute.
>
> Under the fitted model, the chance that a gap exceeds 3 minutes is $P(T > 3) = e^{-3\hat\lambda} = e^{-1.667} \approx 0.189$. In the data, only one gap out of 8 exceeds 3 minutes (the 4.5; the 3.0 is not above 3), a fraction of 0.125. With only 8 observations, 0.125 and 0.189 are not in conflict. The median gap under the model solves $e^{-\hat\lambda m} = 1/2$, so $m = \ln 2/\hat\lambda = 1.8\ln 2 \approx 1.25$ minutes, below the mean of 1.8: the distribution is right-skewed.

<!-- visual:f1-4 -->

The figure overlays the fitted density $\hat\lambda e^{-\hat\lambda t}$ on the eight observed gaps, drawn as ticks on the time axis. Notice the heavy concentration of short gaps and the long tail to the right.

### Accuracy, with a surprise

Even for this model the accuracy question is open, and a new feature appears: $\hat\lambda = 1/\bar T_n$ is a *nonlinear* function of an average. The average $\bar T_n$ is unbiased for $1/\lambda$, but $1/\bar T_n$ is not unbiased for $\lambda$. Chapter 3 studies bias and risk; for this estimator one can show (Gamma distribution of the sum) that $E[\hat\lambda] = \frac{n}{n-1}\lambda$ for $n \ge 2$ (we state this without proof here; the simulation below lets you check it), so for small $n$ the estimator overshoots on average: for $n = 5$ it is 25% too high. For $n = 124$ the overshoot is under 1%. The simulation below lets you see it.

<!-- visual:i1-2 -->

The interactive draws many samples of $n$ waiting times from an exponential distribution with a rate you choose, computes $\hat\lambda$ for each, and shows the histogram of the estimates with a marker at the true $\lambda$ and at the average of the estimates. Watch the two markers separate for small $n$ and merge as $n$ grows.

*Evidence note.* The sample-space and parameter-space description of the exponential model (Section 1.6) follows Lecture 2 of the course. The service-desk example, the plug-in derivation of $\hat\lambda$, the numbers, and the bias remark are the author's illustration of the modeling recipe ("Beyond the course"), not an example worked in the lecture.

## 1.10 What the model buys, and what it costs

### A preview of the accuracy answer

The kissing example shows what the course will eventually deliver. Two limit theorems from probability (the lecture lists them as "two important tools") say, for i.i.d. variables with mean $\mu$ and variance $\sigma^2$:

- **Law of large numbers.** $\bar X_n \to \mu$ as $n \to \infty$, in probability and almost surely. For the kissing study this says $\bar R_n \to p$, so $\hat p$ is *consistent*.
- **Central limit theorem.** $\sqrt n\,(\bar X_n - \mu)/\sigma$ is approximately $\mathcal N(0, 1)$ when $n$ is large.

Applied to $R_i$, whose variance is $p(1-p) \le 1/4$, the CLT gives, for a chosen error level $\alpha$ and the number $q_{\alpha/2}$ that a standard Gaussian exceeds with probability $\alpha/2$, the approximate statement
$$
P\left(p \in \left[\hat p - \frac{q_{\alpha/2}}{2\sqrt n},\ \hat p + \frac{q_{\alpha/2}}{2\sqrt n}\right]\right) \gtrsim 1 - \alpha .
$$
For $\alpha = 0.05$, $q_{\alpha/2} = 1.96$. With $n = 124$ and $\hat p = 0.645$ the half-width is $1.96/(2\sqrt{124}) \approx 0.088$, giving the interval $[0.557,\ 0.733]$ (the lecture rounds to $[0.56, 0.73]$). Since the whole interval is above $0.5$, we have evidence for a right-turning preference; and the width, 0.176, is the answer to "how accurate is this?".

The same recipe on the three-couple data (two out of three to the right) gives $2/3 \pm 1.96/(2\sqrt3) \approx [0.10,\ 1.23]$. The upper end exceeds 1, which is impossible for a proportion. The lecture's comment: the CLT is not valid at such a small $n$, and exact computations are needed. The accuracy answer is therefore itself conditional on assumptions, here on $n$ being large enough. We prove all of this in Chapters 2 and 4; the point now is that a *model* was needed before any such statement could even be written.

### Where models fail

The Bernoulli, Gaussian and exponential models share a property: independent observations from a common distribution. In practice the weak points are usually these.

- **Dependence.** Observations that influence each other (a flash mob; exam scores of friends who studied together; arrival times at a desk during a rush hour) make the variance formula wrong, as noted after Theorem 1.1. With positive dependence, the true variance of $\hat p$ is typically larger than $p(1-p)/n$.
- **Heterogeneity.** If the population is a mixture (young and older couples with different $p$), a single $p$ describes the average and nothing finer. Estimates may still be fine for the population average, but not for subgroups.
- **Selection of the sample.** The i.i.d. model of a population is justified by random sampling, in which each member of the population has the same chance of being observed. A poll that reaches only people who answer the phone, or a study of kissing couples at one railway station, estimates the proportion for the people it reached. *Beyond the course:* this is a main reason polls miss. The mathematics of this chapter measures the random error of a sample; it does not measure the systematic error from who got into the sample.
- **Wrong shape.** A Gaussian for scores with bonus points, an exponential for waiting times with a rush hour: the family itself may be wrong.

> **Warning: the accuracy of an estimator is accuracy inside the model**
>
> Every statement of the form "with probability 95%, the interval contains $p$" is a statement about the model. If the model is wrong, the mathematics is still correct but it answers a question about a world that does not exist. The remedy is not to avoid modeling (it is the only way to extract anything from data, as the lecture insists) but to state the assumptions explicitly, to test them where possible, and to prefer simple, checkable assumptions.

### A modeling checklist

For any new problem, write down, in this order:

1. What is one observation, and what values can it take? (The sample space.)
2. What is the unknown number you want to learn, in terms of the world? (The parameter.)
3. What distribution family describes one observation, with what free parameters?
4. What do you assume about how observations relate: independent? identically distributed?
5. What is the estimator, and which expectation is it replacing by an average?
6. How would you quantify the accuracy of the estimator, and which assumptions does that rely on?

If you can answer all six you have formulated a statistical problem in mathematical terms, which is the first of the three goals of the course.

## 1.11 Exercises

1. **(Concept)** Classify each question as probability (parameters given, predict data) or statistics (data given, learn parameters), and say what the "parameter" is. (a) A fair coin is tossed 10 times; what is the chance of at least 8 heads? (b) A coin lands heads 8 times in 10 tosses; is it fair? (c) A factory's bolts have lengths that are Gaussian with known mean 5.00 cm and standard deviation 0.02 cm; what fraction of bolts is longer than 5.04 cm? (d) You measure 30 bolts and want to know the mean length of the whole production.
2. **(Computation)** One fair die is rolled. Carla receives \$3 if the roll is 5 or 6, and nothing otherwise. Dev receives \$1 if the roll is not 1. Compute each player's expected gain and decide whom you would rather be. Then, for two fair dice, find the probability that the sum is at least 10 and the probability that the sum is 7 or 11.
3. **(Computation)** A drug is known from earlier studies to cure 80% of patients. A new trial treats 50 patients independently. (a) Give the distribution of the number cured $X$, its mean and its standard deviation. (b) Compute exactly $P(X \ge 32)$. (c) Explain why this is a probability question and not a statistics question.
4. **(Application)** A poll asks $n = 400$ randomly chosen voters whether they support a proposal; 212 say yes. (a) Define the observations $R_i$ and write the model. (b) Compute the estimate $\hat p$ and the estimated standard deviation $\sqrt{\hat p(1 - \hat p)/n}$ of the estimator. (c) Using the interval of Section 1.10 with $q_{0.025} = 1.96$, give an interval for $p$, and say whether it contains $0.5$. (d) How many voters would be needed so that the half-width $1.96/(2\sqrt n)$ is at most $0.02$?
5. **(Concept)** In the kissing study, which of the following are random variables, and which are numbers: $\hat p$ as a formula in $R_1, \ldots, R_{124}$; the value $80/124$; $p$; $R_{17}$ before the experiment; $R_{17}$ after it?
6. **(Proof)** Let $X_1, \ldots, X_n$ be i.i.d. with mean $\mu$ and variance $\sigma^2$. Prove that $E[\bar X_n] = \mu$ and $\mathrm{Var}(\bar X_n) = \sigma^2/n$. For $\sigma = 21.12$ and $n = 15$, compute the standard deviation of $\bar X_n$.
7. **(Computation)** Let $n = 50$ and compare three estimators of a Bernoulli parameter $p$: $A$ is the sample proportion of all 50 observations, $B$ is the proportion among the first 5 observations, and $C$ is the constant $0.4$. (a) Compute the mean squared error of each when $p = 0.5$. (b) Find all $p$ for which $C$ has a smaller mean squared error than $A$. (c) Why is $C$ nevertheless not a good estimator?
8. **(Concept)** For each study, name the assumption of Section 1.5 that is most threatened (randomness, Bernoulli, common parameter, independence) and explain how. (a) A survey asks 30 students, drawn as five complete friend groups of six, whether they like a new cafeteria menu. (b) Couples are filmed at one wedding where the photographer asks everybody to turn left. (c) A hospital records whether each patient is cured; half of the patients have a mild form of the disease and half a severe form, with very different cure rates.
9. **(Computation)** Six scores are $10, 12, 14, 16, 18, 20$. Compute $\hat\mu$, the plug-in $\hat\sigma^2$ (denominator $n$), and the version with denominator $n - 1$.
10. **(Computation)** In Worked example 1.3, suppose the score 134 is capped at 100 (so the sample sum becomes 1074). Compute $\hat\mu$ and $\hat\sigma$ and compare with the values for the original data and for the data with the 134 removed.
11. **(Proof)** Prove that $\frac1n\sum_{i=1}^n (x_i - \bar x)^2 = \frac1n\sum_{i=1}^n x_i^2 - \bar x^2$ for any numbers $x_1, \ldots, x_n$ with average $\bar x$. Check it on the data of Exercise 9.
12. **(Computation)** Six waiting times for a bus, in minutes, are $12, 7, 15, 9, 20, 11$. Model them as i.i.d. exponential with rate $\lambda$. (a) Compute $\hat\lambda = 1/\bar T_6$. (b) Using the fitted model, compute the probability that a wait exceeds 15 minutes, and the median wait. (c) Name two reasons why the exponential model may be questionable for a bus that runs on a timetable.
13. **(Proof)** For i.i.d. Bernoulli observations, (a) show that $\mathrm{Var}(\hat p) \le 1/(4n)$ with equality only when $p = 1/2$, and (b) find the smallest $n$ guaranteeing that the standard deviation of $\hat p$ is at most $0.01$ for every $p$.
14. **(Application)** *Beyond the course.* A hydrologist records the amounts by which ten past floods exceeded a reference water level, in metres: $0.4, 1.1, 0.2, 0.7, 2.3, 0.5, 0.9, 0.3, 1.4, 0.6$. Model the excesses as i.i.d. exponential. (a) Compute $\hat\lambda$. (b) Under the fitted model, what is the probability that a flood exceeds the reference by more than 3 m? (c) A dyke must be high enough that only 1% of floods exceed it; what height does the model suggest? (d) Why should this number be treated with caution?
15. **(Concept)** In the kissing model, suppose we allowed a separate parameter $p_i$ for every couple. (a) What would be the best guess of $p_i$ from the single observation $R_i$, and why is that not useful? (b) The population is actually two groups with different values of $p$. What does the single-parameter model estimate, and what does it hide?

### Solutions

> **Solution 1.1**
>
> (a) Probability: the coin is known to be fair, and we predict data. The parameter, $P(\text{heads}) = 1/2$, is given. (b) Statistics: the data (8 heads in 10) are given and the parameter $P(\text{heads})$ is unknown. (c) Probability: the mean and standard deviation are given. (d) Statistics: the mean length of the production is the unknown parameter, estimated by the 30 measurements.
>
> A quick test: if a question starts with the parameter values and asks about data, it is probability; if it starts with data and asks what the parameter might be, it is statistics.

> **Solution 1.2**
>
> Carla wins with probability $2/6 = 1/3$, so her expected gain is $3 \cdot \tfrac13 = \$1$. Dev wins with probability $5/6$, so his expected gain is $1 \cdot \tfrac56 = \$0.833$. Carla is better in expectation, although she wins less often.
>
> Two dice: the pairs with sum at least 10 are $(4,6), (5,5), (6,4), (5,6), (6,5), (6,6)$, so $6/36 = 1/6$. The sum is 7 in $6$ pairs and 11 in $2$ pairs, $(5,6)$ and $(6,5)$, so $P(\text{sum} \in \{7, 11\}) = 8/36 = 2/9 \approx 0.222$.

> **Solution 1.3**
>
> (a) $X \sim \mathrm{Binomial}(50, 0.8)$ because each patient is cured with probability 0.8 independently. Its mean is $np = 40$ and its standard deviation is $\sqrt{np(1-p)} = \sqrt{50 \cdot 0.8 \cdot 0.2} = \sqrt{8} \approx 2.83$.
>
> (b) $P(X \ge 32) = \sum_{k=32}^{50} \binom{50}{k} 0.8^k 0.2^{50-k} \approx 0.9975$. So in about 99.75% of such trials at least 32 patients are cured. (As a check, 32 is $(40 - 32)/2.83 \approx 2.8$ standard deviations below the mean, a rare shortfall.)
>
> (c) The cure probability 0.8 is given, and we predict a feature of the data. Statistics would start from observed counts and ask what the cure probability is.

> **Solution 1.4**
>
> (a) $R_i = 1$ if voter $i$ says yes and $0$ otherwise, $i = 1, \ldots, 400$. The model: $R_1, \ldots, R_{400}$ are i.i.d. $\mathrm{Ber}(p)$, where $p$ is the proportion of yes-voters in the population. (Random selection is what makes independence and a common $p$ reasonable.)
>
> (b) $\hat p = 212/400 = 0.53$. The estimated standard deviation is $\sqrt{0.53 \cdot 0.47/400} = \sqrt{0.2491/400} \approx 0.02495$.
>
> (c) The half-width is $1.96/(2\sqrt{400}) = 1.96/40 = 0.049$, so the interval is $[0.53 - 0.049,\ 0.53 + 0.049] = [0.481,\ 0.579]$. It contains 0.5, so the poll does not show a clear majority. (The sharper plug-in half-width $1.96 \cdot 0.02495 = 0.0489$ gives nearly the same interval, because $\hat p$ is close to $1/2$.)
>
> (d) We need $1.96/(2\sqrt n) \le 0.02$, i.e. $\sqrt n \ge 1.96/0.04 = 49$, i.e. $n \ge 2401$.

> **Solution 1.5**
>
> $\hat p$ as a formula in $R_1, \ldots, R_{124}$ is a random variable (the estimator). $80/124$ is a number (the estimate). $p$ is an unknown but fixed number, not random in the frequentist model of this course. $R_{17}$ before the experiment is a random variable; after the experiment it is a number, 0 or 1 (a realization). The estimate is the realization of the estimator.

> **Solution 1.6**
>
> By linearity, $E[\bar X_n] = \frac1n\sum_{i=1}^n E[X_i] = \frac1n \cdot n\mu = \mu$. By independence the variance of the sum is the sum of the variances, and $\mathrm{Var}(cY) = c^2\mathrm{Var}(Y)$, so $\mathrm{Var}(\bar X_n) = \frac{1}{n^2}\cdot n\sigma^2 = \sigma^2/n$.
>
> For $\sigma = 21.12$, $n = 15$: the standard deviation is $21.12/\sqrt{15} = 21.12/3.873 \approx 5.45$.

> **Solution 1.7**
>
> (a) For $p = 0.5$: $A$ is unbiased with variance $0.25/50 = 0.005$, so $\mathrm{MSE}(A) = 0.005$. $B$ is unbiased with variance $0.25/5 = 0.05$. $C$ has variance 0 and bias $0.4 - 0.5 = -0.1$, so $\mathrm{MSE}(C) = 0.01$.
>
> (b) $\mathrm{MSE}(C) = (0.4 - p)^2$ and $\mathrm{MSE}(A) = p(1-p)/50$. The condition $(0.4 - p)^2 < p(1-p)/50$ becomes, after multiplying by 50, $50(0.16 - 0.8p + p^2) < p - p^2$, that is $8 - 40p + 50p^2 - p + p^2 < 0$, that is $51p^2 - 41p + 8 < 0$. The discriminant is $41^2 - 4 \cdot 51 \cdot 8 = 1681 - 1632 = 49$, so the roots are $p = (41 \pm 7)/102$, namely $1/3$ and $8/17 \approx 0.4706$. Hence $C$ beats $A$ exactly for $1/3 < p < 8/17$.
>
> (c) $C$ is better only on a narrow window of $p$ values, centered near its own guess. Outside the window it has a fixed error that does not shrink however much data we collect (for $p = 0.9$, MSE $= 0.25$, compared with $0.0018$ for $A$). A useful estimator must have small error whatever the unknown $p$ is.

> **Solution 1.8**
>
> (a) Independence (and the common parameter): friends share opinions and influence one another, so the six answers within a group are positively dependent, and the effective sample size is smaller than 30. (b) Independence: everybody follows the same instruction, which is the lecture's flash-mob case; the probability of right is also not the natural $p$ of the population. (c) The common parameter: the patients are two sub-populations with different cure probabilities, so there is no single $p_i = p$. (The Bernoulli assumption survives in every case; it costs nothing.)

> **Solution 1.9**
>
> $\hat\mu = (10 + 12 + 14 + 16 + 18 + 20)/6 = 90/6 = 15$. The deviations from 15 are $-5, -3, -1, 1, 3, 5$ with squares $25, 9, 1, 1, 9, 25$, whose sum is $70$. So the plug-in variance is $70/6 \approx 11.67$ and the version with denominator $n - 1 = 5$ is $70/5 = 14$.

> **Solution 1.10**
>
> With the 100 in place of the 134, $\hat\mu = 1074/15 = 71.6$. The squared deviations from 71.6 sum to $\approx 3679.5$, so $\hat\sigma^2 = 3679.5/15 \approx 245.3$ and $\hat\sigma \approx 15.66$. Compare: original data $\hat\mu = 73.87$, $\hat\sigma = 21.12$; with the 134 removed (14 scores) $\hat\mu = 69.57$, $\hat\sigma = 14.18$. Capping lands between the two, for both the mean and the spread: the standard deviation is the more sensitive of the two summaries.

> **Solution 1.11**
>
> Expand the square: $(x_i - \bar x)^2 = x_i^2 - 2\bar x x_i + \bar x^2$. Summing over $i$ and dividing by $n$,
> $\frac1n\sum x_i^2 - 2\bar x\cdot\frac1n\sum x_i + \bar x^2 = \frac1n\sum x_i^2 - 2\bar x^2 + \bar x^2 = \frac1n\sum x_i^2 - \bar x^2$, because $\frac1n\sum x_i = \bar x$.
>
> Check with Exercise 9: $\frac16(100 + 144 + 196 + 256 + 324 + 400) = 1420/6 \approx 236.67$ and $\bar x^2 = 225$. The difference is $11.67$, equal to the $70/6$ found before.

> **Solution 1.12**
>
> (a) The sum is $74$, so $\bar T_6 = 74/6 \approx 12.33$ minutes and $\hat\lambda = 6/74 \approx 0.0811$ per minute.
>
> (b) $P(T > 15) = e^{-15\hat\lambda} = e^{-15 \cdot 6/74} = e^{-1.2162} \approx 0.296$. The median solves $e^{-\hat\lambda m} = 1/2$, so $m = \ln 2/\hat\lambda = 12.33\ln 2 \approx 8.55$ minutes.
>
> (c) A bus on a timetable has waiting times that are not independent (a late bus is followed by a short gap as the next one catches up) and not nearly exponential: the exponential density is highest near 0, whereas timetabled waits cluster around the scheduled gap. The observed data (all between 7 and 20 minutes, none near 0) point the same way.

> **Solution 1.13**
>
> (a) $\mathrm{Var}(\hat p) = p(1-p)/n$ and $p(1-p) = \frac14 - (p - \frac12)^2$. (Expand the right side: $\frac14 - p^2 + p - \frac14 = p - p^2$.) The square $(p - 1/2)^2 \ge 0$ and equals 0 only for $p = 1/2$, so $p(1-p) \le 1/4$ with equality only at $p = 1/2$. Hence $\mathrm{Var}(\hat p) \le 1/(4n)$.
>
> (b) We need $\sqrt{p(1-p)/n} \le 0.01$ for all $p$; the worst case is $p = 1/2$, so $\frac{1}{2\sqrt n} \le 0.01$, i.e. $\sqrt n \ge 50$ and $n \ge 2500$. Check: $n = 2500$ gives $\sqrt{0.25/2500} = 0.01$.

> **Solution 1.14**
>
> (a) The sum of the excesses is $8.4$, so $\bar T_{10} = 0.84$ m and $\hat\lambda = 1/0.84 \approx 1.190$ per metre.
>
> (b) $P(T > 3) = e^{-3\hat\lambda} = e^{-3.571} \approx 0.0281$, about 2.8% of floods.
>
> (c) We need $e^{-\hat\lambda h} = 0.01$, so $h = \ln 100/\hat\lambda = 4.605 \cdot 0.84 \approx 3.87$ m.
>
> (d) The largest observed excess is 2.3 m; the answer 3.87 m is an extrapolation far beyond the data, which is the purpose of the model (the lecture describes this as guessing "what you have not seen yet"), but it relies entirely on the exponential shape of the tail, estimated from just ten points. Another family with a heavier tail could give a much larger height. Even inside the model the estimate is uncertain. The height estimator is $\hat h = \ln 100/\hat\lambda = \ln(100)\,\bar T_{10}$, a constant times an average, so it is unbiased for the true height $\ln 100/\lambda$ (Exercise 6); there is no systematic error here, even though $\hat\lambda$ itself overshoots on average (Section 1.9). Its standard deviation, however, is $\ln(100)\cdot(1/\lambda)/\sqrt{10}$, about $32\%$ of the true height, roughly $1.2$ m at the fitted value. A true 1% height well above 4.5 m is therefore entirely compatible with these data, and underestimating the height is the unsafe direction for a dyke.

> **Solution 1.15**
>
> (a) With a separate $p_i$ and a single observation $R_i \in \{0, 1\}$, the natural guess is $\hat p_i = R_i$: 1 if the couple turned right and 0 if left. This is a statement that every couple is certain to behave as observed. There are as many unknowns as observations, nothing is averaged, and the guess says nothing about the next couple.
>
> (b) If a fraction $w$ of the population has parameter $p_1$ and a fraction $1 - w$ has $p_2$, then a random couple turns right with probability $w p_1 + (1-w) p_2$, and the single-parameter model estimates this mixture value. The estimate is a correct description of the whole population but hides the difference between the groups; for a single person it could be badly wrong. With group labels and enough data one could fit two parameters.

## 1.12 Summary

Statistics starts from a real situation and needs a model before it can say anything quantitative. The model says what one observation looks like and treats unexplained variation as randomness: a description of missing information, not necessarily of the world. Probability goes forward from known parameters to data; statistics goes backward from data to parameters, and has to simplify (equal probabilities for the faces of a die, one $p$ for all couples) in order to average.

The kissing study set out the whole recipe: indicators $R_i$, estimator $\bar R_n$, assumptions i.i.d. $\mathrm{Ber}(p)$, and then the accuracy question. Estimators are random variables; estimates are numbers. Quality means small bias and small variance, combined in the mean squared error. For the sample proportion, $E[\hat p] = p$ and $\mathrm{Var}(\hat p) = p(1-p)/n \le 1/(4n)$.

- A statistical model is a sample space $E$ plus a family $\{P_\theta\}$ indexed by an unknown parameter.
- Bernoulli ($E = \{0,1\}$), Gaussian ($E = \mathbb R$) and exponential ($E = (0, \infty)$) are the three first models.
- Plug-in principle: replace each expectation by the corresponding sample average.
- $\mathrm{MSE} = \mathrm{variance} + \mathrm{bias}^2$, and a guarantee must hold for every value of the parameter.
- Accuracy statements hold inside the model; independence, a common parameter and the right family are assumptions that can fail.
- Next: limit theorems (Chapter 2) make the accuracy question precise for large $n$.

## Sources

Primary course materials (MIT OpenCourseWare, 18.650 Statistics for Applications, Fall 2016, Prof. Philippe Rigollet; https://ocw.mit.edu/courses/18-650-statistics-for-applications-fall-2016/):

- Lecture 1 slides, "Chapter 1: Introduction": goals, randomness, probability versus statistics, the kissing example (Nature, 2003; $n = 124$, 80 to the right), assumptions, the preview of LLN, CLT and the confidence interval.
- Lecture 1 video transcript: the die and two-dice examples, the statistician-who-has-never-seen-a-die discussion, estimator versus estimate, variance and bias, the Gaussian exam-score exercise and the plug-in motto.
- Lecture 2 video transcript (supplementary, for this chapter only the definitions of sample space and parameter space for the Bernoulli and exponential models).

Author-created material: the dice-game numbers, the three-estimator comparison (Worked example 1.2), the service-desk and bus waiting times, the flood-excess application (Exercise 14), and all exercises and solutions are original. Exercises 3 and 4 use the lecture's drug and polling settings with new numbers. The exam scores of Worked example 1.3 are the list as transcribed in the lecture video; the transcript's spoken results (67.5 and 18) could not be reproduced from that list, and we report our own computation.
