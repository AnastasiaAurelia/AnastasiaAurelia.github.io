## 19.1 A loan officer, a rulebook and a dataset

A bank receives a hundred loan applications a day. For each one somebody must decide: accept or reject. Suppose the bank already has a rulebook, "accept if income is at least a certain level and debt is below a certain fraction of income", and a program that applies it. Nothing mysterious has happened: a human rule has been written down and a computer executes it. John Hull, in the lecture this chapter follows (18.642, Lecture 23), calls this **digitization** and attaches it to the *third* industrial revolution. Payroll, invoices and regional sales summaries are the same kind of thing: the rules are known, the computer only applies them faster.

Now change the situation. Suppose the rules are *not* written down, because they live in the heads of experienced loan officers. Hull's first step is that a program could be shown many past applications together with the officers' decisions and **learn** the rules. His second step goes further: collect data on how the decisions *worked out* (who repaid, who defaulted) and use it to improve on the rules. At that point the computer is no longer copying human intelligence; it is producing some. That, in Hull's wording, is what makes machine learning central to the *fourth* industrial revolution.

This chapter builds the mathematics behind that one idea. Four questions organise it.

1. What exactly does it mean to learn from examples, and how do you know whether what was learned is any good? (Sections 19.2 and 19.3: features, targets, loss, training/validation/test sets, overfitting.)
2. How does a computer find the best parameters? (Section 19.4: gradient descent, and a precise statement of when and how fast it converges.)
3. What is a neural network, and how is it trained? (Section 19.5: layers, activation functions, back-propagation.)
4. What is it used for in finance, and what changes when the problem is a *sequence* of decisions rather than one prediction? (Sections 19.6 and 19.7: option pricing, volatility surfaces, reinforcement learning, hedging.)

Throughout, every claim about the lecture is tied to the lecture's slides or Hull's spoken explanation. Where this chapter goes beyond the course (extra numbers, exact calculations, proofs the lecture does not give), it says so.

### Machine learning versus statistics

The lecture contrasts two workflows, and the contrast is worth taking seriously because it explains why machine learning needs extra safeguards.

In classical statistics you develop a hypothesis *first*, then collect data, then test the hypothesis. Hull's phrasing of the rule is that you are "not supposed to collect the data first". In machine learning the order is reversed: you collect data, try different models, and look for patterns or build a predictive tool. Nothing is wrong with that, but notice what it removes. A pre-registered hypothesis test has a built-in guard against fooling yourself, because the question was fixed before the data was seen. If you try thirty models on the same data and report the best one, there is no such guard. The remedy the lecture prescribes is the split of the data into training, validation and test sets, which Section 19.2 develops. Everything in the chapter about honest evaluation exists to replace the missing guard.

The lecture also warns that the vocabulary differs. Statisticians say *dependent variable* and *independent variables*; machine learning says **target** (the thing to be predicted) and **features** (the inputs it is predicted from). A **label** is the known value of the target for one observation. Hull remarks that the terminology was confusing when he first met it, and that unfamiliar words such as *activation function* turn up quickly. This chapter defines each term at first use.

### Three kinds of machine learning

The lecture's slide "Types of Machine Learning Algorithms" lists three families.

- **Unsupervised learning** looks for structure without any target. The typical task is clustering: divide observations into groups so that those in the same group have similar feature values. Hull's example is a company that records about ten attributes of each customer (annual spend, number of products bought, location) and lets software find clusters, sometimes groups the company had never thought of as a group. The word "unsupervised" reflects that nobody tells the software what to look for.
- **Supervised learning** predicts a numerical value (regression) or a category (classification) from features, using examples where the right answer is known. It needs "supervision" in the sense that you must tell the computer what to predict. Sections 19.2 to 19.6 are about this family.
- **Reinforcement learning** is multi-stage decision making: a strategy for a *series* of decisions in an environment that changes. Section 19.7 treats it.

> **Key idea: what the lecture adds to a statistics course**
>
> Machine learning fits flexible models to data collected first, and judges them on data the fitting never touched. The training/validation/test split is not a technicality; it is the replacement for the hypothesis that classical statistics fixes in advance.

## 19.2 Supervised learning: training, validation and test sets

### The problem

You want to predict a number from some inputs, for example the salary of a person in a given profession and region from their age. You have examples $(x_i, y_i)$, $i = 1, \dots, n$: the **feature** $x_i$ (here, age) and the **target** $y_i$ (the salary actually observed). You also have a family of candidate predictors $\hat y = f_\theta(x)$ indexed by **parameters** $\theta$. A predictor is judged by a **loss function**. The standard choice for numerical targets is the **mean squared error**

$$
\mathrm{MSE}(\theta) = \frac{1}{n}\sum_{i=1}^{n} \big(f_\theta(x_i) - y_i\big)^2 .
$$

Here $f_\theta(x_i)$ is the prediction for observation $i$, $y_i$ its label, and the average runs over whichever set of observations you are scoring. Training means choosing $\theta$ to make the MSE on the *training observations* small. Section 19.4 explains how a computer does this. First we need to understand why small training MSE is not enough.

### Why training error lies

Imagine a student who memorises last year's exam paper word for word. Their score on last year's paper is perfect; their score on this year's paper says nothing about their understanding. A model with enough freedom can do the same thing with data: reproduce the training labels exactly while learning nothing that transfers. The analogy breaks in one respect: the model is not cheating, it is only minimising the number you asked it to minimise. The fault is in what was asked.

A precise version of the memorisation claim is a theorem you already know from interpolation.

> **Theorem 19.1 (a flexible enough model fits any training set)**
>
> If $x_1, \dots, x_n$ are distinct, there is a polynomial of degree at most $n - 1$ with $p(x_i) = y_i$ for every $i$. So a polynomial model of degree $n - 1$ always achieves training MSE equal to zero, whatever the labels are.

**Proof.** Write $p(x) = a_0 + a_1 x + \dots + a_{n-1}x^{n-1}$. The conditions $p(x_i) = y_i$ form $n$ linear equations in the $n$ unknowns $a_0, \dots, a_{n-1}$, with coefficient matrix $V$ whose $(i, j)$ entry is $x_i^{\,j-1}$ (a Vandermonde matrix). Its determinant is $\prod_{i<j}(x_j - x_i)$, which is nonzero because the $x_i$ are distinct, so $V$ is invertible and the system has exactly one solution. ∎

So training MSE alone cannot tell a model that has found a real pattern from one that has merely used up all its freedom. The lecture's answer is to hold data back.

### The three sets

The lecture divides the data into three sets.

- The **training set** is used to determine the parameters $\theta$ of each candidate model.
- The **validation set** is used to *compare* candidate models (and to decide how complex a model to use). No parameter is fitted on it.
- The **test set** is kept aside and "not involved in the selection of the model"; it gives a final out-of-sample indication of how well the chosen model works.

Hull's spoken guidance gives the usual proportions: about 60% training, 20% validation, 20% test, "and hopefully you've got quite a lot of data". The rule of thumb on the slide is to **increase model complexity until the model starts to perform worse on the validation set**.

Why three sets and not two? Choosing the best of several models by validation error is itself a kind of fitting: the winner is partly the one that was lucky on the validation set. Its validation error is therefore optimistic. Only a set that played no part in any choice gives an unbiased report. The worked example below shows this effect in numbers.

### Worked example: predicting salaries from age

The lecture's example (from Hull's book) predicts salaries in one profession and area as a function of age, comparing polynomial models of age. The lecture's data are shown only as a graph, so the numbers below are **author-created** and only the design follows the lecture. Salaries are in thousands of dollars.

> **Worked example 19.1: choosing the degree of a polynomial**
>
> Ten people, ages 22, 26, 30, 34, 38, 42, 46, 50, 54, 58, have salaries 124, 134, 145, 147, 159, 160, 163, 167, 161, 156. Split them as follows.
>
> - Training set (6 people): ages 22, 30, 34, 42, 50, 58 with salaries 124, 145, 147, 160, 167, 156.
> - Validation set (2 people): ages 26 and 46 with salaries 134 and 163.
> - Test set (2 people): ages 38 and 54 with salaries 159 and 161.
>
> Write $u = (\text{age} - 40)/10$. This rescaling keeps the numbers small, and Section 19.4 explains why that matters. For each degree $d = 0, 1, \dots, 5$ fit the polynomial in $u$ by least squares on the training set only, then compute the MSE on all three sets.
>
> For degree 2 the fitted model is $\hat s = 158.735 + 9.655\,u - 5.580\,u^2$. Its prediction for the 26-year-old ($u = -1.4$) is $158.735 - 13.517 - 10.937 = 134.28$, against a true 134, and for the 46-year-old ($u = 0.6$) it is $158.735 + 5.793 - 2.009 = 162.52$ against 163. The two squared errors are $0.28^2 = 0.08$ and $0.48^2 = 0.23$, so the validation MSE is about $0.16$.
>
> Doing the same for every degree gives:
>
> | Degree | Training MSE | Validation MSE | Test MSE |
> |---|---|---|---|
> | 0 (constant) | 189.14 | 212.03 | 104.36 |
> | 1 (line) | 58.41 | 29.14 | 57.79 |
> | 2 (quadratic) | 6.69 | 0.16 | 2.98 |
> | 3 (cubic) | 3.98 | 1.53 | 5.15 |
> | 4 | 1.05 | 3.86 | 27.44 |
> | 5 | 0.00 | 34.73 | 22.53 |
>
> The training MSE falls at every step and reaches exactly zero at degree 5: six points, six coefficients, Theorem 19.1. The validation MSE falls until degree 2 and then rises. The rule of thumb picks degree 2. The test MSE of that choice is 2.98, larger than its validation MSE of 0.16. That gap is what the optimism of the winner predicts, although with only two people in each set much of it is also plain chance.

The figure shows three of these fits on the same ten points.

<!-- visual:f19-1 -->

In the left panel the line is too stiff to follow the rise and levelling-off: **underfitting**, large error on every set. In the right panel the fifth-degree curve threads exactly through the six training points (the dots with solid outline). To do that it bends to follow every bump in those six salaries, noise included, and so it misses the two validation people (hollow dots): it overestimates the 26-year-old by 7.7 thousand and the 46-year-old by 3.1 thousand, where the quadratic missed by less than 0.5. That is **overfitting**. (Within the ages 22 to 58 the curve is still fairly smooth; it dives steeply only outside the data, below age 22.) The middle panel is the quadratic, in which salary rises and then tails off with age, which is the shape Hull's lecture found best for his data. Notice that nothing in the training MSE column points to the middle panel; only the held-out columns do.

Use the experiment below to move the same boundary yourself.

<!-- visual:i19-2 -->

### What the numbers do and do not show

Two honesty points about this example. First, with only two validation people the choice of degree 2 over degree 3 (0.16 versus 1.53) is fragile: swap one person and the order could change. The lecture's "hopefully you've got quite a lot of data" is not decoration. Second, the three error curves are one illustration of a general pattern, drawn in the next figure: training error never increases with complexity (each least-squares polynomial model contains the previous one, so it can always do at least as well on the training set), validation error is typically U-shaped, and the bottom of the U is the model to pick.

<!-- visual:f19-2 -->

> **Warning: the test set can be spent only once**
>
> If you look at test error, dislike it, and go back to change the model, the test set has become a second validation set and its error is optimistic too. In practice, finance has an added difficulty: data arrive in time order, and a random split can leak future information into the training set. Beyond the course: for time series, split by date, with training before validation before test.

## 19.3 Classification: the loan decision made precise

The lecture's first example is a classification: accept or reject. Regression predicts a number; **classification** predicts a category. The simplest probabilistic classifier for a two-category problem models the probability of the "bad" outcome with a sigmoid curve. The sigmoid (or *logistic*) function

$$
\sigma(z) = \frac{1}{1 + e^{-z}}
$$

takes any real number $z$ and returns a number strictly between 0 and 1, with $\sigma(0) = 1/2$. So $p = \sigma(z)$ can be read as a probability, where $z = \beta_0 + \beta_1 x_1 + \dots + \beta_m x_m$ is a linear score of the features. Here the $\beta$'s are parameters. The lecture introduces the sigmoid as an *activation function* (Section 19.5); the same function is the heart of logistic regression.

### From a probability to a decision

Producing a probability is only half of a loan decision. The decision depends on what is gained and lost. Suppose a loan that is repaid earns the bank a profit $g$ and a loan that defaults loses $L$ (both positive). If the probability of default is $p$, the expected profit of accepting is $(1 - p)g - pL$. The bank should accept exactly when that is positive.

> **Theorem 19.2 (the cost-sensitive threshold)**
>
> Accept the loan if and only if $p < \dfrac{g}{g + L}$. The correct cut-off is not $1/2$ unless $g = L$.

**Proof.** $(1 - p)g - pL > 0 \iff g > p(g + L) \iff p < g/(g + L)$, using $g + L > 0$. At $p = g/(g + L)$ exactly the expected profit is zero and the bank is indifferent. ∎

Sanity check: if $g = L$ the bank is indifferent at $p = 1/2$, as it should be. If a default costs five times the profit, the cut-off falls to $1/6$: repayment must be more than five times as likely as default, because $p < 1/6 \iff (1 - p)/p > 5$.

The theorem treats $p$ as the true probability of default. In practice $p$ comes from a model, so the threshold is only as good as the model's probabilities: if the model says 10% for applicants who in fact default 30% of the time, the cut-off is applied to the wrong numbers. A model whose stated probabilities match observed frequencies is called **calibrated**.

> **Worked example 19.2: a test set of eight loan applicants**
>
> Author-created. A trained model has score $z = -2 + 7d - 0.03\,I$, where $d$ is the debt-to-income ratio and $I$ the income in thousands of dollars, and gives $p = \sigma(z)$ as the probability of default. A repaid loan earns $g = \$2$ thousand; a default loses $L = \$10$ thousand, so the cut-off is $2/12 = 1/6 \approx 0.1667$.
>
> | Applicant | Income $I$ | Ratio $d$ | Score $z$ | $p$ | Outcome |
> |---|---|---|---|---|---|
> | 1 | 35 | 0.60 | 1.15 | 0.7595 | default |
> | 2 | 80 | 0.20 | -3.00 | 0.0474 | repaid |
> | 3 | 50 | 0.45 | -0.35 | 0.4134 | default |
> | 4 | 120 | 0.30 | -3.50 | 0.0293 | repaid |
> | 5 | 28 | 0.35 | -0.39 | 0.4037 | repaid |
> | 6 | 65 | 0.55 | -0.10 | 0.4750 | default |
> | 7 | 90 | 0.10 | -4.00 | 0.0180 | repaid |
> | 8 | 45 | 0.25 | -1.60 | 0.1680 | repaid |
>
> For applicant 8, $z = -2 + 7(0.25) - 0.03(45) = -2 + 1.75 - 1.35 = -1.60$ and $p = 1/(1 + e^{1.6}) = 0.1680$, just above $1/6$.
>
> Rule A (cut-off $1/6$) accepts applicants 2, 4 and 7, all of whom repaid: profit $3 \times 2 = \$6$ thousand. It rejects 5 and 8, who would also have repaid, a forgone \$4 thousand.
>
> Rule B (cut-off $1/2$) accepts all but applicant 1: applicants 2, 4, 5, 7, 8 repay (+\$10 thousand) and 3 and 6 default (−\$20 thousand): total −\$10 thousand.
>
> Accepting everyone gives five repayments and three defaults: $10 - 30 = -\$20$ thousand.
>
> The ordering is the point of the example: the *same* model, with a better decision threshold, turns a loss into a profit. Hull's phrase "improve upon the rules for accepting or rejecting loans" covers more than this, but the example shows one concrete ingredient: the objective (profit) must be in the decision rule, not only the prediction.

### Measuring a classifier

Accuracy (fraction right) is a poor measure when errors cost different amounts. A **confusion matrix** counts four outcomes, calling "default" the positive class and "flagged" a case the model would reject: true positives (TP, flagged and defaulted), false positives (FP, flagged but repaid), false negatives (FN, accepted but defaulted), true negatives (TN, accepted and repaid). Then **precision** is $\mathrm{TP}/(\mathrm{TP} + \mathrm{FP})$, the fraction of flagged cases that were truly bad, and **recall** is $\mathrm{TP}/(\mathrm{TP} + \mathrm{FN})$, the fraction of true defaulters that were flagged. In Worked example 19.2 with cut-off $1/6$: flagged are 1, 3, 5, 6, 8; defaulters are 1, 3, 6. So TP $= 3$, FP $= 2$, FN $= 0$, TN $= 3$, precision $3/5$ and recall $1$. Lowering the cut-off flags more applicants, so recall can only rise or stay the same; precision usually falls, though not always, because the newly flagged applicants may happen to be defaulters (Exercise 9 compares the two cut-offs of this example). Theorem 19.2 says where the bank's money says to stop.

## 19.4 Training: gradient descent, and when it converges

### The problem

For a model with parameters $\theta$ and a loss $L(\theta)$ (for instance the training MSE; from here on $L$ denotes this loss function, not the default loss of Section 19.3), we want the $\theta$ that makes $L$ small. For polynomials with squared loss there is a closed-form answer. For a neural network there is none. The lecture's method is **gradient descent**, which the slide compares to "stepping down a valley".

### The method

Choose a starting $\theta_0$ and a positive number $\eta$, the **learning rate**. The gradient $\nabla L(\theta)$, the vector of partial derivatives, points in the direction in which $L$ increases fastest, so $-\nabla L$ is the direction of fastest decrease. Step that way:

$$
\theta_{k+1} = \theta_k - \eta\, \nabla L(\theta_k).
$$

In words, as on the slide: reduce each parameter by its gradient times the learning rate, recompute the gradients, and repeat.

> **Worked example 19.3: the lecture's valley**
>
> The lecture minimises $y = x^2 - 8x + 20$ starting at $x = 1$. The derivative is $g(x) = 2x - 8$, so $g(1) = -6$. The lecture's picture shows the first step landing at $x = 2.2$ and the second at $x = 2.92$; those match a learning rate $\eta = 0.2$ (the slide text does not state it, so this is inferred and checked):
>
> $x_1 = 1 - 0.2(-6) = 1 + 1.2 = 2.2$. Then $g(2.2) = -3.6$ and $x_2 = 2.2 + 0.72 = 2.92$. Then $g(2.92) = -2.16$ and $x_3 = 2.92 + 0.432 = 3.352$.
>
> The true minimum is at $x = 4$ ($g(4) = 0$), where $y = 4$. The values of $y$ along the way are 13, 7.24, 5.1664, 4.4199, decreasing towards 4. Each step is smaller than the last because the slope shrinks as the bottom is approached.

<!-- visual:f19-4 -->

The picture shows the parabola with the three steps as arrows. Watch how the step length (a slope times 0.2) shortens at every move: the method slows down by itself near the minimum, which is what lets it stop smoothly, and also what makes it slow.

### A convergence theorem for the quadratic valley

How fast does this converge, and when does it fail? The quadratic case answers both exactly, and it is the model for the general case: by Taylor's theorem, near a minimum $\theta^\ast$ with $L''(\theta^\ast) > 0$ a smooth loss is approximately $L(\theta^\ast) + \tfrac12 L''(\theta^\ast)(\theta - \theta^\ast)^2$, a quadratic with curvature $\lambda = L''(\theta^\ast)$. (If the second derivative is zero at the minimum, as for $\theta^4$, this approximation fails and convergence can be much slower.)

> **Theorem 19.3 (gradient descent on a one-dimensional quadratic)**
>
> Let $L(\theta) = \tfrac12\lambda(\theta - \theta^\ast)^2 + c$ with curvature $\lambda > 0$. Gradient descent with learning rate $\eta$ satisfies $\theta_k - \theta^\ast = (1 - \eta\lambda)^k(\theta_0 - \theta^\ast)$. Hence it converges to $\theta^\ast$ for every starting point if and only if $0 < \eta < 2/\lambda$. If $0 < \eta\lambda < 1$ the error shrinks without changing sign; if $\eta\lambda = 1$ the first step lands exactly on $\theta^\ast$; if $1 < \eta\lambda < 2$ it shrinks while alternating sign; if $\eta\lambda = 2$ it flips sign forever without shrinking; if $\eta\lambda > 2$ it grows.

**Proof.** The gradient is $L'(\theta) = \lambda(\theta - \theta^\ast)$. Subtracting $\theta^\ast$ from both sides of $\theta_{k+1} = \theta_k - \eta L'(\theta_k)$ gives $\theta_{k+1} - \theta^\ast = (\theta_k - \theta^\ast) - \eta\lambda(\theta_k - \theta^\ast) = (1 - \eta\lambda)(\theta_k - \theta^\ast)$. Repeating $k$ times gives the formula. If $\theta_0 = \theta^\ast$ every iterate equals $\theta^\ast$, so the question is about $\theta_0 \neq \theta^\ast$; then the error tends to 0 exactly when the power $r^k$ does, which happens exactly when $|r| < 1$, and $|1 - \eta\lambda| < 1 \iff 0 < \eta\lambda < 2$. The sign statements follow from the sign of $r = 1 - \eta\lambda$. ∎

Check against the lecture's valley: $y = x^2 - 8x + 20 = (x - 4)^2 + 4$, so $\lambda = 2$ (because $\tfrac12\lambda = 1$) and $\theta^\ast = 4$. The factor is $1 - 0.2 \cdot 2 = 0.6$. The error starts at $1 - 4 = -3$, after one step it is $-1.8$ (that is $x = 2.2$), after two it is $-1.08$ ($x = 2.92$). The theorem predicts $x_k = 4 - 3(0.6)^k$, and indeed $x_3 = 4 - 3(0.216) = 3.352$. The method converges iff $0 < \eta < 1$: with $\eta = 1$ the factor is $-1$ and the iterates bounce between 1 and 7 forever; with $\eta = 1.1$ the factor is $-1.2$ and they run away. The best choice is $\eta = 0.5$ (factor 0), which lands on the minimum in one step; that only happens because the valley is a perfect parabola.

This is **geometric (linear) convergence**: the error is multiplied by a fixed factor every step. To shrink the initial error below $\varepsilon$ of its original size takes $k > \ln(1/\varepsilon)/\ln(1/|1 - \eta\lambda|)$ steps. For the lecture's valley, reducing the error $3$ to below $0.01$ needs $3(0.6)^k < 0.01$, so $k > \ln 300/\ln(1/0.6) = 11.17$, i.e. 12 steps.

### Gradient descent for a regression

The same theorem governs a real supervised problem. Take the model $\hat y = w x$ (a line through the origin) and the loss $L(w) = \frac1n\sum_i (w x_i - y_i)^2$. Differentiate:

$$
L'(w) = \frac{2}{n}\sum_i x_i (w x_i - y_i) = \lambda (w - w^\ast), \qquad \lambda = \frac{2}{n}\sum_i x_i^2, \quad w^\ast = \frac{\sum_i x_i y_i}{\sum_i x_i^2}.
$$

So $L$ is exactly a quadratic of the kind in Theorem 19.3.

> **Worked example 19.4: gradient descent on three data points**
>
> Data $(x, y) = (1, 2), (2, 3), (3, 5)$. Then $\sum x y = 2 + 6 + 15 = 23$ and $\sum x^2 = 14$, so $w^\ast = 23/14 = 1.6429$ and $\lambda = \tfrac23 \cdot 14 = 28/3 = 9.333$. Gradient descent is stable for $\eta < 2/\lambda = 3/14 = 0.2143$.
>
> Take $\eta = 0.05$ and $w_0 = 0$. The factor is $1 - 0.05 \cdot 28/3 = 1 - 7/15 = 8/15 = 0.5333$. Directly: $L'(0) = -\tfrac23 \cdot 23 = -15.333$, so $w_1 = 0 + 0.05 \cdot 15.333 = 0.7667$. The theorem gives $w_1 = w^\ast(1 - 8/15) = (23/14)(7/15) = 23/30 = 0.7667$. Both agree. After the second step $w_2 = w^\ast(1 - (8/15)^2) = 1.1756$. The initial error $1.6429$ falls below $0.01$ when $(8/15)^k \cdot 1.6429 < 0.01$, i.e. at $k = 9$.
>
> With $\eta = 0.25 > 3/14$ the factor is $1 - 0.25 \cdot 28/3 = -4/3$ and the error grows by one third in size, changing sign, at every step. Each step still starts off in the downhill direction, but it is so long that it overshoots the bottom and lands higher up the other side, so the loss *increases* at every step.

### The learning rate, scaling and more than one parameter

The lecture says "choosing learning rate is important". Theorem 19.3 is the reason: too small and convergence is painfully slow, too large and it diverges. With several parameters the loss near a minimum is a quadratic bowl with several curvatures $\lambda_1 \geq \dots \geq \lambda_m > 0$, one for each of $m$ mutually perpendicular axes of the bowl (beyond the course: these are the eigenvalues and eigenvectors of the matrix of second derivatives). Along axis $j$ the error is multiplied by its own factor $1 - \eta\lambda_j$ at every step, exactly as in Theorem 19.3. Stability needs every $|1 - \eta\lambda_j| < 1$, that is $\eta < 2/\lambda_{\max}$. The overall speed is set by whichever factor is largest in absolute value; for a learning rate below $1/\lambda_{\max}$ (all factors positive) that is the flattest axis, with factor $1 - \eta\lambda_{\min}$.

The lecture also says the method "works best when variables have been scaled". Here is why. If one feature is measured in millions and another in fractions, their curvatures differ enormously. For example with $\lambda_{\max} = 100$ and $\lambda_{\min} = 1$, stability demands $\eta < 0.02$; at $\eta = 0.019$ the steep axis has factor $1 - 1.9 = -0.9$ and the flat axis has factor $0.981$, which is larger in size and so sets the speed: it needs $\ln 0.01/\ln 0.981 \approx 240$ steps to shrink 100-fold, whereas if scaling made both curvatures equal to 1 the same shrinkage would take one step at $\eta = 1$. Rescaling the age in Worked example 19.1 into $u$ is the small-scale version of this.

> **Warning: general losses are not quadratic**
>
> For a neural network the loss is not a single bowl; it can have several valleys and flat regions, and gradient descent finds *a* valley bottom near its start, not necessarily the lowest one. Theorem 19.3 describes the behaviour near a minimum only. The lecture's remark about choosing initial values and a learning rate reflects this.

<!-- visual:i19-1 -->

### When to stop

The lecture's rule: continue training "until results for the validation set diverge from those for the training set". Training loss normally keeps decreasing as training goes on; validation loss decreases and then starts to rise as the model begins to memorise noise. The same picture as Figure 19.2 applies with the number of training steps (**epochs**, passes through the training data) on the horizontal axis instead of model degree. Stopping at the bottom of the validation curve is called **early stopping**. In the lecture's option-pricing example the validation error curve is noisy, so it is smoothed with a moving average over 50 epochs and training is stopped after 2,575 epochs; in the volatility example training stopped after 5,826 epochs.

```
choose theta_0, learning rate eta
best_val = infinity
repeat for each epoch:
    compute gradient of training loss, update theta
    compute smoothed validation loss (moving average over 50 epochs)
    if smoothed validation loss is lowest so far: remember theta and the epoch
    if it has not improved for a long while: stop
return the remembered theta
```

## 19.5 Neural networks

### The problem

A line or a polynomial predicts the output from the input "in one go", as Hull puts it: one formula, a few coefficients. When the relationship is complicated and you have many inputs, choosing the right formula by hand becomes the bottleneck. A neural network replaces the choice of formula by a *structure* that is flexible enough to represent many formulas, and lets training choose the parameters.

### The structure

An **artificial neural network** (ANN) arranges values in layers. The **input layer** holds the features you know. The **output layer** holds what you want to predict (often a single number). In between are **hidden layers**. The key idea in the lecture is that the output is not computed in one go: the input layer is used to compute the values $V_{1,1}, V_{1,2}, \dots$ of the first hidden layer, those are used for the second hidden layer, and so on. The network goes through "a number of stages" and this makes the model "a lot more flexible".

Each value, called a **neuron**, is related to the previous layer by a *linear combination passed through an activation function*:

$$
V_{\ell,j} = a\Big(b_{\ell,j} + \sum_{m} w_{\ell,j,m}\, V_{\ell-1,m}\Big).
$$

Here $V_{\ell,j}$ is neuron $j$ in layer $\ell$, the $w$'s are **weights** (one per connection), $b$ is a **bias** (an additive constant per neuron), and $a$ is the **activation function**. The weights and biases are the parameters $\theta$ that training must choose. The slide lists four popular activation functions:

| Name | Formula | Range |
|---|---|---|
| Identity | $a(z) = z$ | all reals |
| Sigmoid | $a(z) = 1/(1 + e^{-z})$ | between 0 and 1 |
| Hyperbolic tangent | $a(z) = (e^z - e^{-z})/(e^z + e^{-z})$ | between $-1$ and 1 |
| ReLU | $a(z) = \max(z, 0)$ | 0 and above |

For example $\sigma(0) = 0.5$, $\sigma(-2) = 0.1192$, $\sigma(1.5) = 0.8176$, $\tanh(1.5) = 0.9051$, $\mathrm{ReLU}(-2) = 0$ and $\mathrm{ReLU}(1.5) = 1.5$.

Why is an activation needed at all? If every neuron used the identity, each layer would be a linear map of the previous one plus a constant (the biases), and a composition of such maps is again a single map of that form. The whole network would be a linear regression in disguise, however many layers it had. A non-linear activation is what lets extra layers add expressive power. In regression problems the final layer typically uses the identity so that the output can be any number; the lecture's option-pricing network uses the sigmoid everywhere "except final layer".

### Counting parameters

A layer with $m$ inputs and $k$ neurons has $mk$ weights and $k$ biases. Take the network used in the lecture, with three hidden layers of 20 neurons. If it has $m_0$ inputs and one output neuron, the number of parameters is

$$
20(m_0 + 1) + 2 \times 20(20 + 1) + (20 + 1) = 20 m_0 + 20 + 840 + 21 .
$$

With the five inputs the lecture lists for option pricing ($S$, $K$, $r$, $\sigma$, $T$) that is 981 parameters. With the three inputs of the volatility example (return, delta, time to maturity) it is 941. The first example has 6,000 training observations, only about six per parameter, so these networks have real capacity to overfit. That is why the validation set decides when to stop.

### A forward pass and one step of training, by hand

Training uses gradient descent (Section 19.4) on a loss. The gradients are computed by the **chain rule** applied layer by layer from the output backwards; the lecture calls this **backpropagation**. Here it is on a network small enough to do by hand.

> **Worked example 19.5: one forward pass, one backward pass, one step**
>
> Author-created. Inputs $x = (x_1, x_2) = (1, 2)$, target $y = 1$. One hidden layer of two neurons with sigmoid activation, then one output neuron with identity activation. In the notation of the formula above, the hidden values $h_j = V_{1,j}$ are $h_j = \sigma(z_j)$ with $z_j = W_{j1}x_1 + W_{j2}x_2 + b_j$, and the output is $\hat y = v_1 h_1 + v_2 h_2 + c$. The parameters are $W = \begin{bmatrix} 0.5 & -0.25\\ -0.4 & 0.3\end{bmatrix}$, $b = (0.1, 0)$, $v = (0.8, -0.5)$ and $c = 0.2$.
>
> **Forward pass.** $z_1 = 0.5(1) - 0.25(2) + 0.1 = 0.1$ and $z_2 = -0.4(1) + 0.3(2) + 0 = 0.2$, so $h_1 = \sigma(0.1) = 0.5250$ and $h_2 = \sigma(0.2) = 0.5498$.
>
> Output: $\hat y = 0.8 h_1 - 0.5 h_2 + 0.2 = 0.4200 - 0.2749 + 0.2 = 0.3451$. Loss $L = (\hat y - y)^2 = (-0.6549)^2 = 0.4289$.
>
> **Backward pass.** Let $\delta = \partial L/\partial \hat y = 2(\hat y - y) = -1.3099$. The output weights: $\partial L/\partial v_j = \delta h_j$, so $(-0.6877, -0.7202)$, and $\partial L/\partial c = \delta = -1.3099$. For the hidden layer the chain rule passes through the sigmoid, whose derivative is $\sigma'(z) = \sigma(z)(1 - \sigma(z))$ (Exercise 13). The loss depends on $z_j$ only through the chain $z_j \to h_j \to \hat y \to L$, whose links have derivatives $\sigma'(z_j) = h_j(1 - h_j)$, $\partial \hat y/\partial h_j = v_j$ and $\delta$; multiplying them gives $\partial L/\partial z_j = \delta\, v_j\, h_j(1 - h_j)$. This is $-1.3099 \times 0.8 \times 0.2494 = -0.2613$ for neuron 1 and $-1.3099 \times (-0.5) \times 0.2475 = 0.1621$ for neuron 2. Since $\partial z_j/\partial W_{jk} = x_k$, the weight gradients are these times the inputs, $\partial L/\partial W_{jk} = (\partial L/\partial z_j)\,x_k$: $\partial L/\partial W = \begin{bmatrix} -0.2613 & -0.5226\\ 0.1621 & 0.3242\end{bmatrix}$, and the hidden bias gradients are $-0.2613$ and $0.1621$.
>
> **One gradient step** with $\eta = 0.5$: every parameter is reduced by $0.5$ times its gradient. The new loss, recomputed with the updated parameters, is $0.3652$, down from $0.4289$.
>
> A finite-difference check is the standard sanity test for hand-written backpropagation: nudging one parameter by $10^{-6}$ and recomputing the loss reproduces each gradient above (done in the verification script).

<!-- visual:f19-3 -->

In the figure the numbers on the nodes are the values from the forward pass and the numbers on the arrows from hidden to output are the gradients from the backward pass. Notice that the same quantity $\delta$ is reused for every parameter upstream of the output: that reuse is why backpropagation is cheap. It computes all the partial derivatives in about the cost of two passes through the network, instead of one separate pass per parameter.

The sigmoid derivative has a maximum of $1/4$ (at $z = 0$). Backpropagating through many sigmoid layers multiplies several factors that are at most $0.25$ (times weights), which is one reason gradients can become very small in deep networks and training slows. The lecture does not discuss this; treat it as a pointer beyond the course.

## 19.6 Machine learning in finance: learning an option pricer and a volatility surface

The lecture gives three finance applications of supervised learning with neural networks. Each shows a different reason to use a model that is "just" a flexible function.

### Imitating Black–Scholes–Merton from noisy data

Hull's first experiment generates 10,000 call-option prices from the Black–Scholes–Merton (BSM) formula, adds noise to each, and trains a network to recover the pricing function from the noisy examples.

- Noise: normally distributed with mean 0 and standard deviation 0.15 added to each price.
- Inputs sampled at random: $S$ between 40 and 60, $K$ between $0.5S$ and $1.5S$, $r$ between 0 and 5%, $\sigma$ between 10% and 40%, $T$ between 0.25 and 2 years.
- Network: three hidden layers, 20 neurons each, sigmoid activation (except the last layer).
- Data split: 6,000 training, 2,000 validation, 2,000 test observations, the 60/20/20 rule.
- Result: "with only 10,000 observations the neural network imitated the BSM model very well" and it "overcame the random noise".

To see what a noise level of 0.15 means, take $S = K = 50$, $r = 3\%$, $\sigma = 25\%$, $T = 1$. The BSM price is $5.6742$, so the noise has standard deviation about 2.6% of the price. Why can a network "overcome" such noise? Because the noise has mean zero and is independent of the features, the best prediction for the *noisy* label is the true price. Write a noisy label as $y = f + \varepsilon$, with $f$ the true price at the option's inputs and $\varepsilon$ noise with mean 0 and variance $s^2$. Let $\hat f$ be a predictor's output at the same inputs, and suppose the noise is independent of both the inputs and the predictor, which holds when the predictor is scored on a test observation it never saw. Then expanding $(\hat f - y)^2 = \big((\hat f - f) - \varepsilon\big)^2$ gives $E[(\hat f - y)^2] = E[(\hat f - f)^2] - 2E[(\hat f - f)\varepsilon] + E[\varepsilon^2] = E[(\hat f - f)^2] + s^2$, because the cross term factorises by independence as $-2E[\hat f - f]\,E[\varepsilon] = 0$. (On the *training* observations the hypothesis fails: the fitted $\hat f$ has seen those very noise values and can partly reproduce them, which is why training MSE can fall below $s^2$.) So on noisy test data even a perfect model has MSE $s^2 = 0.15^2 = 0.0225$, and anything above that is genuine model error (Exercise 15). Fitting the noise would increase the error against the true function, which is what early stopping is designed to limit.

### Fast pricing of exotic derivatives

Some exotic derivatives are traditionally valued by Monte Carlo simulation, which is slow. The lecture's recipe: run the slow valuation many times offline to generate a large dataset relating prices to inputs, train a network to replicate those prices, and then price by "working forward through the network", a fixed small number of multiplications and additions. This is useful for scenario analysis, where you need thousands of re-valuations. Beyond the course: the price of this speed is training effort and the risk that the network is inaccurate outside the region of inputs it was trained on.

### Understanding volatility-surface movements

The **volatility surface** shows implied volatilities as a function of moneyness and time to maturity $T$. The lecture notes that implied-volatility changes are correlated with asset-price changes, so computing a delta with the *current* implied volatility "may be suboptimal". To learn the relationship Hull's team built a network on S&P 500 call options:

- Inputs (three): daily asset-price return, moneyness measured by delta, time to maturity. Output: the change in implied volatility.
- Network: three hidden layers, 20 neurons per layer; sigmoid worked best among the activation functions tried.
- Data: 2014 to 2019, 100 randomly sampled options per day, 125,700 options in total, split 60% / 20% / 20%, that is 75,420 / 25,140 / 25,140.
- Training stopped after 5,826 epochs, chosen by the validation curve.

Results on the test set: a "modest 11% improvement" over a simple analytic model proposed by Hull and White in 2017; but when the VIX index on day $t$ was added as a feature to predict changes between day $t$ and day $t + 1$, there was a further improvement of over 60%. The lecture draws the lesson that the behaviour of the volatility surface differs in high and low volatility environments. Notice what a flexible model bought here: the discovery that a missing feature mattered. Machine learning did not replace the analytic model with a black box so much as test, cheaply, whether more information would help.

## 19.7 Reinforcement learning

### The problem

Supervised learning predicts once. Many financial problems are sequences: hedge an option over many days, execute an order over many minutes, manage a portfolio over many months. A decision now changes the situation that later decisions face, and the environment "is usually changing unpredictably". **Reinforcement learning** (RL) is the family of methods for finding a *strategy* for such a series of decisions. The lecture notes it has been used to build software that beats the best human chess and Go players.

### The model: states, actions, rewards

The slide's general model is a loop. The system is in a **state** $S_t$; you take an **action** $A_t$; you receive a **reward** $R_{t+1}$ and the system moves to a new state $S_{t+1}$; and so on. The aim is a rule for choosing actions that makes the total reward large.

The central object is the **action-value function** $Q(S, A)$: the value of taking action $A$ in state $S$ (and behaving well afterwards). If you knew $Q$ exactly, the best strategy would simply be to pick, in each state, the action with the largest $Q$. Learning $Q$ from experience is the whole problem.

### A game small enough to solve: Nim

The lecture's example: a pile of $n$ matches, two players, each picks up 1, 2 or 3 matches in turn, and the player who picks up the last match loses. The lecture takes $n = 8$ with reward $+1$ for winning and $-1$ for losing, and an opponent who behaves randomly. The state is the number of matches in the pile when it is your turn, the action is the number you pick up, and initially every $Q(S, A)$ is zero.

Because this game is tiny, we can compute the true $Q$ exactly. Beyond the course: the lecture shows learned tables whose digits did not survive text extraction, so the exact values here are our own computation, taking "random" to mean uniform over the legal moves. Let $V(n) = \max_a Q(n, a)$ be the value of facing $n$ matches. Taking $a = n$ loses: $Q(n, n) = -1$. Otherwise $m = n - a$ matches remain for the opponent, who picks $b$ uniformly from $1, \dots, \min(3, m)$; if $b = m$ you win (+1), otherwise you face $m - b$ matches. So

$$
Q(n, a) = \frac{1}{\min(3, m)}\sum_{b=1}^{\min(3, m)} q_b, \qquad q_b = \begin{cases} +1 & b = m\\ V(m - b) & b < m \end{cases}, \qquad m = n - a < n.
$$

Working upwards from $n = 1$ (where $V(1) = -1$, you are forced to take the last match):

| $n$ | $Q(n,1)$ | $Q(n,2)$ | $Q(n,3)$ | $V(n)$ |
|---|---|---|---|---|
| 1 | −1 | | | −1 |
| 2 | 1 | −1 | | 1 |
| 3 | 0 | 1 | −1 | 1 |
| 4 | 1/3 | 0 | 1 | 1 |
| 5 | 1/3 | 1/3 | 0 | 1/3 |
| 6 | 1 | 1/3 | 1/3 | 1 |
| 7 | 7/9 | 1 | 1/3 | 1 |
| 8 | 7/9 | 7/9 | 1 | 1 |

For example $Q(2, 1)$: you leave 1 match, the opponent must take it, so you win with $+1$. $Q(8, 1)$: you leave 7; the opponent leaves 6, 5 or 4 with probability $1/3$ each; $V(6) = 1$, $V(5) = 1/3$, $V(4) = 1$, average $7/9$. The best first move from 8 is to take 3, leaving 5: every opponent reply leaves you 4, 3 or 2 matches, each of which you win by leaving exactly one match. In general, leaving a pile of $4j + 1$ matches is the winning idea.

Strategy learning means getting a computer to find this table by playing, without being given the analysis.

### Learning Q by playing: the update rule

On each game (a "trial") you observe the states you visited and the actions you took. For every pair $(S, A)$ you visited you nudge the estimate towards the **gain** $G$ obtained on that trial:

$$
Q_{\text{new}}(S, A) = Q_{\text{old}}(S, A) + \alpha\big[G - Q_{\text{old}}(S, A)\big].
$$

The number $\alpha$ is the learning rate (the lecture suggests 0.05, chosen by trial and error). The lecture's trace: you pick up 1 (the opponent picks 3), you pick up 1 (the opponent picks 3), and you win. The visited pairs are $(8, 1)$ and $(4, 1)$, so with $G = 1$ and $Q = 0$ we get $Q(8, 1) = Q(4, 1) = 0 + 0.05(1 - 0) = 0.05$, as the slide states.

The update is an exponential moving average. Rewriting it, $Q_{\text{new}} = (1 - \alpha)Q_{\text{old}} + \alpha G$. If the gain were always $G = 1$ and the start were 0, then $Q_n = 1 - (1 - \alpha)^n$ (induction: $(1 - \alpha)(1 - (1-\alpha)^n) + \alpha = 1 - (1-\alpha)^{n+1}$). The error $1 - Q_n$ decays geometrically with factor $1 - \alpha$, the same mechanism as Theorem 19.3, with $\alpha$ playing the role of $\eta\lambda$. With $\alpha = 0.05$ it takes 14 updates to pass $0.5$: $1 - 0.95^{14} = 0.5123$.

What is the gain? The lecture gives two choices.

- **Monte Carlo method**: $G$ is the *final reward* of the trial (+1 or −1).
- **Temporal difference (TD) learning**, also called **Q-learning**: $G$ is the value at the next state, assuming the best decision is taken there, that is $\max_{A'} Q(S', A')$, where $S'$ is the state at your next turn. If the game ends before you move again, there is no next state and the gain is the final reward. Information flows backwards through the table one step per visit, instead of waiting for the end of the game.

> **Worked example 19.6: the same visit, two gains**
>
> Author-created continuation of the lecture's trace: $Q(8, 1) = 0.05$ and all entries at the next state are still 0. On another trial you pick up 1 from 8 again, the opponent picks 2, and you face 5 matches. Suppose you eventually lose this trial.
>
> Monte Carlo: $G = -1$, so $Q(8, 1) = 0.05 + 0.05(-1 - 0.05) = 0.05 - 0.0525 = -0.0025$.
>
> Temporal difference: $G = \max_A Q(5, A) = 0$ (nothing learned yet at 5), so $Q(8, 1) = 0.05 + 0.05(0 - 0.05) = 0.0475$.
>
> Monte Carlo uses the real outcome of this one random game, which is noisy; TD uses the current table, which may be wrong but changes less from game to game. The lecture's slides show the learned table after 1,000, 5,000 and 10,000 trials for each method.

### Exploration versus exploitation

If you always played the action with the largest current $Q$, an unlucky early estimate could make you ignore a good action forever. The lecture's remedy: with probability $\varepsilon$ choose a random action (**exploration**), with probability $1 - \varepsilon$ the best known action (**exploitation**). Typically $\varepsilon$ starts at 1 and falls as trials accumulate: its value on one trial is its value on the previous trial times a **decay factor** $\delta$ (for example 0.995), a **hyperparameter**, meaning a setting chosen by trial and error rather than by training. So $\varepsilon_n = \delta^n$ after $n$ trials.

The Nim experiment uses $\delta = 0.9995$:

| Trials $n$ | $\varepsilon_n = 0.9995^n$ |
|---|---|
| 1,000 | 0.6065 |
| 5,000 | 0.0820 |
| 10,000 | 0.0067 |

So after 1,000 trials the player still explores 61% of the time, and after 10,000 less than 1%. The half-life is $\ln 0.5/\ln 0.9995 = 1{,}386$ trials. Summing the exploration probabilities over all trials, starting from $\varepsilon_0 = 1$, gives $\sum_{n \geq 0} \delta^n = 1/(1 - \delta) = 2{,}000$, and the first 10,000 trials contribute $\sum_{n=0}^{9999} \delta^n = 2000(1 - 0.9995^{10000}) = 1{,}986.5$ of it. If each trial made one decision, this sum would be the expected number of random (exploratory) decisions; a trial with several decisions multiplies it accordingly. Either way, almost all the exploration happens in the first 10,000 trials. The decay trades off two risks: too fast and the table is filled in from too few experiments, too slow and many trials are wasted on random play.

<!-- visual:f19-5 -->

### When tables are too big: deep Q-learning

For Nim there are 8 states and at most 3 actions. For a financial problem, with continuous prices and many possible positions, the cells of the table "do not get filled in very quickly". The lecture's solution is to estimate the whole function $Q(S, A)$ from observed values with a neural network, minimising the sum of squared errors between the network's estimates and the target values: **deep Q-learning** or deep reinforcement learning. Section 19.5 supplies the network; Section 19.4 supplies the training.

### Application: hedging derivatives

The traditional hedge uses the Greek letters (delta, gamma, vega). The lecture asks whether RL, which looks several periods ahead, can improve on it. Hull's stated conclusions (the lecture refers to his papers for details):

- For vanilla options RL saves transaction costs.
- For some exotics, such as barrier options, it gives superior results even with no transaction costs.
- The user can choose the objective function, for example VaR at 95% or CVaR at 95%.
- It is robust and gives good results in stressed periods.
- Disadvantage: it is much more computationally demanding than the traditional approach.

Beyond the course: a natural state would be time to maturity, the asset price and the current hedge position; the action is how much to rebalance; the reward penalises costs and the variation of the hedged portfolio. Exercise 16 shows how quickly a table for even a coarsely discretised version of this problem becomes large.

## 19.8 Limits and cautions

- **Data first is not free.** Because machine learning begins with data rather than a hypothesis, the discipline of Section 19.2 is the only protection against reporting a lucky model. Keep the test set untouched until the end.
- **Noise.** The lecture's option example works because the noise is independent and mean zero. Financial data are noisy and their behaviour changes with time; the volatility example itself finds that the surface behaves differently in high and low volatility regimes.
- **Hyperparameters are chosen by trial and error.** The learning rate, the decay factor, the number of neurons and layers and the choice of activation function are not determined by the training data; they are tuned on the validation set, and each tuning decision uses up some of its independence.
- **Cost.** RL hedging, per the lecture's own conclusion, is much more computationally demanding than the Greeks.
- **Scope of this chapter.** The lecture surveys clustering, supervised learning, neural networks and Q-learning. The Nim tables and the loss curves of the two finance examples are figures whose numbers did not extract as text, so the chapter uses only quantities stated in text and labels all author-created numbers.

## 19.9 Exercises

1. **(Concept)** Classify each task as unsupervised, supervised (regression or classification) or reinforcement learning, and name the features and target where they exist. (a) Group 50,000 credit-card customers by their spending pattern with no pre-set categories. (b) Predict the next-day change in an option's implied volatility from today's return, delta and maturity. (c) Decide, day by day, how much of an asset to buy to hedge a barrier option, learning from simulated paths. (d) Decide whether an e-mail is fraudulent from past labelled e-mails.
2. **(Computation)** A dataset has 125,700 observations. (a) Split it 60/20/20 and give the three sizes. (b) A network has three hidden layers of 20 neurons and 3 inputs with one output. How many parameters does it have? (c) How many observations per parameter are in the training set?
3. **(Computation)** Compute $\sigma(-2)$, $\sigma(1.5)$, $\tanh(1.5)$, $\mathrm{ReLU}(-2)$ and $\mathrm{ReLU}(1.5)$ to four decimal places, and check that $\sigma(z) + \sigma(-z) = 1$ for $z = 1.5$.
4. **(Computation)** Gradient descent on $y = x^2 - 6x + 13$ with $x_0 = 0$ and $\eta = 0.25$. Compute $x_1, x_2, x_3$ and the closed form for $x_k$.
5. **(Proof)** For $y = x^2 - 8x + 20$ show that gradient descent satisfies $x_{k+1} - 4 = (1 - 2\eta)(x_k - 4)$. For which $\eta$ does it converge for every starting point? Which $\eta$ lands on the minimum in one step? What happens for $\eta = 1$?
6. **(Computation)** Fit $\hat y = wx$ to $(1, 1), (2, 3), (4, 5)$ by gradient descent on the MSE. Find $w^\ast$, the curvature $\lambda$, the range of learning rates $\eta$ for which gradient descent converges, and then $w_1, w_2$ for $\eta = 0.05$, $w_0 = 0$.
7. **(Concept and computation)** Five polynomial models give (training MSE, validation MSE) of (8.0, 9.5), (3.1, 3.0), (1.9, 2.6), (0.8, 4.4), (0.1, 12.0) for degrees 1 to 5. Which degree does the rule of thumb choose? A colleague says degree 5 is best because its training error is lowest. Respond. The chosen model's test MSE comes out at 3.4: is it surprising that it exceeds 3.0?
8. **(Proof and computation)** A loan earns $g$ if repaid and loses $L$ on default, and the probability of default is $p$. (a) Prove that accepting maximises expected profit iff $p < g/(g + L)$. (b) With $g = 3$ and $L = 12$, which of the applicants with $p = 0.15, 0.20, 0.25$ are accepted? What is the expected profit of the first?
9. **(Computation)** In Worked example 19.2 use the cut-off $1/2$ instead (flag an applicant when $p \geq 1/2$). Give the confusion matrix, accuracy, precision and recall. Compare the recall with the one in the text for cut-off $1/6$.
10. **(Computation)** An exploration schedule has $\varepsilon_0 = 1$ and decay factor $0.995$. Find $\varepsilon_{100}$, and the smallest $n$ for which $\varepsilon_n < 0.05$. How does the half-life compare with that of $0.9995$?
11. **(Computation)** In a Q-table $Q(6, 2) = 0.2$ and $\alpha = 0.05$. After visiting $(6, 2)$ on a trial that ends in a loss, update $Q(6, 2)$ (a) with the Monte Carlo gain and (b) with a temporal-difference gain, where the best $Q$ at the next state is $0.5$.
12. **(Computation)** Using the recursion of Section 19.7, compute $Q(4, a)$ and $Q(5, a)$ for all legal $a$, given $V(1) = -1$, $V(2) = 1$, $V(3) = 1$. Which first move do you recommend from 5 and why is its value smaller than from 4?
13. **(Proof)** (a) Prove $\sigma'(z) = \sigma(z)(1 - \sigma(z))$. (b) Prove its maximum is $1/4$, at $z = 0$. (c) Prove $\sigma(z) = \tfrac12\big(1 + \tanh(z/2)\big)$.
14. **(Derivation and computation)** A network is $\hat y = v\,\sigma(wx + b) + c$ with $x = 2$, $w = 0.5$, $b = -1$, $v = 2$, $c = 0$, target $y = 3$, loss $(\hat y - y)^2$. Compute $\hat y$, the loss, the four gradients by the chain rule, and the loss after one gradient step with $\eta = 0.1$.
15. **(Application)** In the Black–Scholes–Merton experiment the noise has standard deviation $0.15$. (a) Show that the test MSE measured against noisy prices of the *true* pricing function would be about $0.0225$. (b) A trained network has test MSE $0.0240$ against noisy prices. Estimate its root-mean-square error against the true prices. (c) Why does a training MSE far below $0.0225$ signal a problem?
16. **(Application)** A hedging problem is discretised: 40 asset-price levels, 21 hedge-position levels and 10 time steps for the state, and 5 rebalancing actions. (a) How many entries does the $Q$ table have? (b) If each entry needs about 20 visits to settle, how many state-action visits are needed? (c) Explain in two sentences why the lecture then uses a neural network.

### Solutions

> **Solution 19.1**
>
> (a) Unsupervised (clustering): there is no target; the features are the spending attributes. (b) Supervised regression: features are the return, delta and maturity; target is the change in implied volatility. (c) Reinforcement learning: a series of decisions in a changing environment, with state (price, time, position), action (amount to buy) and reward (cost and hedging error). (d) Supervised classification: features are properties of the e-mail, target is the label fraudulent or not.

> **Solution 19.2**
>
> (a) $0.6 \times 125{,}700 = 75{,}420$ for training and $0.2 \times 125{,}700 = 25{,}140$ each for validation and test; the sum is 125,700.
>
> (b) First hidden layer: $3 \times 20 + 20 = 80$. Second and third: $20 \times 20 + 20 = 420$ each. Output: $20 + 1 = 21$. Total $80 + 840 + 21 = 941$.
>
> (c) $75{,}420/941 = 80.1$ observations per parameter.

> **Solution 19.3**
>
> $\sigma(-2) = 1/(1 + e^{2}) = 1/8.3891 = 0.1192$. $\sigma(1.5) = 1/(1 + e^{-1.5}) = 1/1.2231 = 0.8176$. $\tanh(1.5) = (e^{1.5} - e^{-1.5})/(e^{1.5} + e^{-1.5}) = 4.2586/4.7048 = 0.9051$. $\mathrm{ReLU}(-2) = 0$ and $\mathrm{ReLU}(1.5) = 1.5$.
>
> Check: $\sigma(-1.5) = 1/(1 + e^{1.5}) = 1/5.4817 = 0.1824$ and $0.8176 + 0.1824 = 1$. In general $1 - \sigma(z) = e^{-z}/(1 + e^{-z}) = 1/(e^{z} + 1) = \sigma(-z)$.

> **Solution 19.4**
>
> The derivative is $2x - 6$. $x_1 = 0 - 0.25(-6) = 1.5$. $x_2 = 1.5 - 0.25(2\cdot 1.5 - 6) = 1.5 + 0.75 = 2.25$. $x_3 = 2.25 - 0.25(4.5 - 6) = 2.25 + 0.375 = 2.625$.
>
> Write $y = (x - 3)^2 + 4$, so $\lambda = 2$, $x^\ast = 3$, factor $1 - 0.25 \cdot 2 = 0.5$ and $x_k = 3 - 3(0.5)^k$. Check: $k = 3$ gives $3 - 0.375 = 2.625$.

> **Solution 19.5**
>
> The derivative is $2x - 8 = 2(x - 4)$. So $x_{k+1} = x_k - 2\eta(x_k - 4)$, and subtracting 4 from both sides: $x_{k+1} - 4 = (x_k - 4)(1 - 2\eta)$. Hence $x_k - 4 = (1 - 2\eta)^k(x_0 - 4)$, which tends to 0 for every $x_0$ iff $|1 - 2\eta| < 1$, that is $0 < \eta < 1$. The factor is 0 for $\eta = 1/2$: one step lands on $x = 4$. For $\eta = 1$ the factor is $-1$ and the iterates alternate between $x_0$ and $8 - x_0$ forever: no convergence.

> **Solution 19.6**
>
> $\sum xy = 1 + 6 + 20 = 27$, $\sum x^2 = 1 + 4 + 16 = 21$, so $w^\ast = 27/21 = 9/7 = 1.2857$. $\lambda = (2/3)(21) = 14$. Stable iff $\eta < 2/14 = 1/7 = 0.1429$.
>
> With $\eta = 0.05$: the factor is $1 - 0.05 \cdot 14 = 0.3$. $L'(0) = -(2/3)(27) = -18$, so $w_1 = 0.9$. The theorem agrees: $w_1 = w^\ast(1 - 0.3) = 0.9$. Then $w_2 = w^\ast(1 - 0.09) = 1.1700$ (direct: $L'(0.9) = 14(0.9 - 9/7) = -5.4$, so $w_2 = 0.9 + 0.27 = 1.17$).

> **Solution 19.7**
>
> The lowest validation MSE is 2.6, which is degree 3. (Degree 2 has 3.0.) The rule of thumb says increase complexity until validation error starts to rise: it falls through degree 3 and rises at degree 4 (4.4), so choose degree 3.
>
> The colleague is confusing fit with prediction. Degree 5 has validation error 12.0, the worst of all: its training error of 0.1 shows it has memorised noise.
>
> A test MSE of 3.4 above the validation 2.6 is not surprising: the validation set was used to pick the winner among five models, so the winner's validation error is optimistically low. The test set was not involved in the choice, so its error is the fair number.

> **Solution 19.8**
>
> (a) Expected profit of accepting is $(1 - p)g - pL$. This is positive iff $g - pg - pL > 0$ iff $g > p(g + L)$ iff $p < g/(g + L)$ (dividing by $g + L > 0$).
>
> (b) The cut-off is $3/15 = 0.2$. The applicant with $p = 0.15$ is accepted; $p = 0.20$ is exactly indifferent (expected profit 0), so reject or accept at will; $p = 0.25$ is rejected. For $p = 0.15$: $0.85 \cdot 3 - 0.15 \cdot 12 = 2.55 - 1.80 = 0.75$.

> **Solution 19.9**
>
> Flagged ($p \geq 0.5$): only applicant 1 ($p = 0.7595$; applicant 6 has $0.4750$). Defaulters: 1, 3, 6. So TP $= 1$, FP $= 0$, FN $= 2$ (applicants 3 and 6), TN $= 5$. Accuracy $= (1 + 5)/8 = 0.75$. Precision $= 1/1 = 1$. Recall $= 1/3$.
>
> At cut-off $1/6$ the recall was 1 (all three defaulters flagged), at the price of precision $3/5$. The high cut-off looks perfectly precise but misses two of three defaulters, who cost \$20 thousand.

> **Solution 19.10**
>
> $\varepsilon_{100} = 0.995^{100} = 0.6058$. For $0.995^n < 0.05$: $n > \ln 0.05/\ln 0.995 = (-2.9957)/(-0.0050125) = 597.6$, so $n = 598$. The half-life is $\ln 0.5/\ln 0.995 = 138.3$ trials, compared with $1{,}386$ for $0.9995$: ten times faster.

> **Solution 19.11**
>
> (a) Monte Carlo: $G = -1$, so $0.2 + 0.05(-1 - 0.2) = 0.2 - 0.06 = 0.14$.
>
> (b) Temporal difference: $G = 0.5$, so $0.2 + 0.05(0.5 - 0.2) = 0.2 + 0.015 = 0.215$.

> **Solution 19.12**
>
> $n = 4$: $a = 1$ leaves $m = 3$; the opponent picks $b = 1, 2, 3$, giving you $V(2) = 1$, $V(1) = -1$, and, for $b = 3 = m$, a win $+1$: average $(1 - 1 + 1)/3 = 1/3$. $a = 2$ leaves $m = 2$; $b = 1$ leaves you $V(1) = -1$ and $b = 2 = m$ is a win $+1$: average $0$. $a = 3$ leaves $m = 1$: the opponent must take it, you win: $Q = 1$. So $Q(4, \cdot) = (1/3, 0, 1)$ and $V(4) = 1$.
>
> $n = 5$: $a = 1$ leaves $m = 4$; $b = 1, 2, 3$ give $V(3) = 1$, $V(2) = 1$, $V(1) = -1$: average $1/3$. $a = 2$ leaves $m = 3$; $b = 1, 2$ give $V(2) = 1$, $V(1) = -1$ and $b = 3$ wins: average $1/3$. $a = 3$ leaves $m = 2$: $b = 1$ gives $V(1) = -1$, $b = 2$ wins: average 0. So $Q(5, \cdot) = (1/3, 1/3, 0)$, $V(5) = 1/3$.
>
> From 5 take 1 or 2 (tied at $1/3$). The value is smaller than from 4 because 5 is of the form $4j + 1$: no move leaves the opponent with a single match, so you win only if the random opponent errs.

> **Solution 19.13**
>
> (a) $\sigma(z) = (1 + e^{-z})^{-1}$, so $\sigma'(z) = e^{-z}(1 + e^{-z})^{-2} = \frac{1}{1 + e^{-z}}\cdot\frac{e^{-z}}{1 + e^{-z}} = \sigma(z)(1 - \sigma(z))$, since $1 - \sigma = e^{-z}/(1 + e^{-z})$.
>
> (b) With $s = \sigma(z) \in (0, 1)$, $\sigma' = s(1 - s) = \tfrac14 - (s - \tfrac12)^2 \leq \tfrac14$, with equality iff $s = 1/2$, that is $z = 0$.
>
> (c) $\tanh(z/2) = (e^{z/2} - e^{-z/2})/(e^{z/2} + e^{-z/2})$; multiplying numerator and denominator by $e^{z/2}$ gives $(e^{z} - 1)/(e^{z} + 1)$. Then $\tfrac12(1 + \tanh(z/2)) = \tfrac12\cdot\frac{2e^{z}}{e^{z} + 1} = \frac{e^{z}}{e^{z} + 1} = \frac{1}{1 + e^{-z}} = \sigma(z)$.

> **Solution 19.14**
>
> Forward: $z = 0.5 \cdot 2 - 1 = 0$, $h = \sigma(0) = 0.5$, $\hat y = 2 \cdot 0.5 + 0 = 1$, loss $(1 - 3)^2 = 4$.
>
> Backward: $\delta = 2(\hat y - y) = -4$. $\partial L/\partial c = -4$. $\partial L/\partial v = \delta h = -2$. $\partial L/\partial z = \delta\, v\, h(1 - h) = -4 \cdot 2 \cdot 0.25 = -2$. So $\partial L/\partial b = -2$ and $\partial L/\partial w = -2 \cdot x = -4$.
>
> Step $\eta = 0.1$: $w = 0.5 + 0.4 = 0.9$, $b = -1 + 0.2 = -0.8$, $v = 2 + 0.2 = 2.2$, $c = 0 + 0.4 = 0.4$. New $z = 0.9 \cdot 2 - 0.8 = 1.0$, $h = \sigma(1) = 0.7311$, $\hat y = 2.2 \cdot 0.7311 + 0.4 = 2.0083$, loss $(2.0083 - 3)^2 = 0.9834$, down from 4.

> **Solution 19.15**
>
> (a) With $\hat f = f$, $E[(f - y)^2] = E[\varepsilon^2] = 0.15^2 = 0.0225$.
>
> (b) $E[(\hat f - y)^2] = E[(\hat f - f)^2] + 0.0225$, so $E[(\hat f - f)^2] \approx 0.0240 - 0.0225 = 0.0015$ and the RMS error against the true prices is $\sqrt{0.0015} = 0.0387$, about 3.9 cents on a price scale where the noise is 15 cents.
>
> (c) Since even the true function would score $0.0225$ on noisy labels, a training MSE far below that means the network is reproducing the noise in the training labels, that is, overfitting. The validation error will show it.

> **Solution 19.16**
>
> (a) States: $40 \times 21 \times 10 = 8{,}400$; with 5 actions, $42{,}000$ entries.
>
> (b) $20 \times 42{,}000 = 840{,}000$ visits.
>
> (c) Most cells would be visited rarely, so the table fills in too slowly (and a finer grid multiplies the size again). A neural network estimates the whole function $Q(S, A)$ from observed values and generalises between neighbouring states, which is deep Q-learning.

## 19.10 Summary

Machine learning, in this lecture, means giving a program a lot of data and letting it learn relationships and make predictions. In supervised learning you split the data into training, validation and test sets, fit candidate models on the training set, choose among them (and choose how long to train) on the validation set, and report the test set once. Training error always favours the most flexible model; only held-out error detects overfitting. Training itself is gradient descent: for a quadratic valley the error shrinks by the factor $1 - \eta\lambda$ per step and the method is stable exactly when $\eta < 2/\lambda$; scaling the features keeps the curvatures similar. Neural networks stack linear combinations and activation functions and are trained by gradient descent with the gradients supplied by backpropagation. In finance they have been used to imitate and speed up option pricing and to model movements of the volatility surface. Reinforcement learning handles sequences of decisions by learning the action-value function $Q(S, A)$, updating it by $Q \leftarrow Q + \alpha(G - Q)$, with an exploration probability that decays geometrically; with many states, a network estimates $Q$.

- The cost-sensitive decision rule is accept iff $p < g/(g + L)$.
- Gradient descent on a quadratic: $\theta_k - \theta^\ast = (1 - \eta\lambda)^k(\theta_0 - \theta^\ast)$.
- A polynomial of degree $n - 1$ fits any $n$ distinct points exactly, so training error cannot choose the model.
- The Q update is an exponential moving average with error factor $1 - \alpha$; the exploration probability decays as $\delta^n$.
- Hull's reported RL hedging conclusions: saves costs for vanilla options, better for some exotics, flexible objective, robust in stress, but much more computation.

## Sources

- MIT OpenCourseWare, 18.642 Topics in Mathematics with Applications in Finance, Fall 2024, Lecture 23: Introduction to Machine Learning (slides by John Hull, Rotman School of Management, University of Toronto), https://ocw.mit.edu/courses/18-642-topics-in-mathematics-with-applications-in-finance-fall-2024/. Used for: the three types of learning, traditional statistics versus machine learning, training/validation/test sets, the salary overfitting example, activation functions, gradient descent and the example $y = x^2 - 8x + 20$, the Black–Scholes–Merton and volatility-surface applications, reinforcement learning, Nim, exploration decay and hedging conclusions.
- Video transcript, 18.642 Lecture 23 (John Hull): used for Hull's spoken explanations of the loan example, the statistics contrast, terminology, the 60/20/20 split and the salary example.
- John Hull, Machine Learning in Business: An Introduction to the World of Data Science (3rd edition), cited in the lecture as the basis of the slides; not consulted directly.
- Beyond the course (author-created): all numerical data in Worked examples 19.1, 19.2, 19.4, 19.5 and 19.6, the convergence theorem and proofs in Section 19.4, the exact Nim $Q$ values, the noise decomposition and the exercises. Exercises 1 to 16 are original; none is adapted from a course problem set.
