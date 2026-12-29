## 4.1 When the subgradient itself is uncertain

Chapters 1 and 2 assumed something that sounds harmless: at any point $x$ we can compute the value $f(x)$ and an exact subgradient $g \in \partial f(x)$. In many of the problems people most want to solve, that assumption is false.

Think of a company choosing how much stock $x$ to order before it knows the demand $w$. The cost of a decision depends on the demand that actually arrives, $F(x, w)$, and the quantity worth minimizing is the *average* cost $f(x) = \mathbf{E}\,F(x, w)$. Unless the probability distribution of $w$ is very simple, nobody can evaluate this expectation exactly; it is an integral over every possible future. What we *can* do is draw a sample of $w$ (from a simulator, from historical records, or from the next customer who walks in) and compute the cost and its slope for that one sample. That slope is not a subgradient of $f$. It is a random vector that is right *on average*.

The same situation appears with data. A model trained on a million examples has an objective of the form $f(x) = \frac{1}{m}\sum_{i=1}^m F(x; i)$, an average over the examples. An exact subgradient costs a pass over all million examples. The subgradient of a single randomly chosen term costs a millionth of that, and again it is right on average.

The EE364b notes *Stochastic Subgradient Methods* (Boyd and Mutapcic, with additions by Duchi) answer the obvious question: what happens if we run the subgradient method of Chapter 1 with these cheap, noisy, but unbiased subgradients? The answer is pleasantly surprising. The notes observe that the subgradient method's slowness, its weakness in Chapter 1, becomes a strength here: the method takes so many small steps that the random errors "average out". Under the same kind of step-size rules as before, the method still converges, in a precise probabilistic sense, and the price of the noise can be read off from a single constant in the convergence bound.

This chapter develops that answer in full. Section 4.2 defines noisy unbiased subgradients. Sections 4.3 and 4.4 state the stochastic subgradient method and prove that it converges in expectation and in probability. Section 4.5 shows a numerical experiment. Sections 4.6 to 4.9 turn to the applications that make the method important: stochastic programming, expected constraint violation, on-line learning, support vector machines, portfolio choice and large datasets. Sections 4.10 and 4.11 treat two variants from the course exercises, dual averaging and the randomized Kaczmarz method, the second of which converges much faster than the general theory promises, for a reason worth understanding.

## 4.2 Noisy unbiased subgradients

### The definition

Recall from Chapter 1 that $g$ is a subgradient of a convex function $f : \mathbf{R}^n \to \mathbf{R}$ at $x$ if the affine function $f(x) + g^T(z - x)$ lies below $f$ everywhere:

$$
f(z) \ge f(x) + g^T(z - x) \quad\text{for all } z .
$$

The set of all subgradients at $x$ is the subdifferential $\partial f(x)$.

> **Definition 4.1 (noisy unbiased subgradient)**
>
> Let $f : \mathbf{R}^n \to \mathbf{R}$ be convex. A random vector $\tilde g \in \mathbf{R}^n$ is a **noisy unbiased subgradient** of $f$ at $x$ if its expected value is a subgradient: $\mathbf{E}\,\tilde g \in \partial f(x)$, that is, $f(z) \ge f(x) + (\mathbf{E}\,\tilde g)^T(z - x)$ for all $z$.

The tilde on $\tilde g$ is a reminder that the vector is random. The bold $\mathbf{E}$ denotes expected value (the probability-weighted average). If you have not met random vectors before: a random vector is simply a vector whose entries are random numbers, and its expected value is the vector of the entries' expected values.

An equivalent way to say the same thing, used throughout the notes, is to split $\tilde g$ into a true subgradient plus noise:

$$
\tilde g = g + v, \qquad g \in \partial f(x), \qquad \mathbf{E}\,v = 0 .
$$

Given $\tilde g$ with $\mathbf{E}\,\tilde g \in \partial f(x)$, set $g = \mathbf{E}\,\tilde g$ and $v = \tilde g - g$; then $\mathbf{E}\,v = \mathbf{E}\,\tilde g - g = 0$. Conversely, if $\tilde g = g + v$ with $\mathbf{E}\,v = 0$, then $\mathbf{E}\,\tilde g = g \in \partial f(x)$. The noise $v$ can be large, and it does not have to have any particular distribution. The only requirement is that it has no systematic direction: it is zero on average. That is what *unbiased* means.

An analogy helps. Imagine walking downhill in fog, guided by a crowd of people who each shout a direction. Each individual shout may be badly wrong, but if the crowd is honest on average (no one is systematically pointing uphill), following many small steps in the shouted directions still takes you down. The analogy breaks in one important way: in the method we follow one shout per step, and nothing guarantees any particular step goes downhill. Progress is a statement about averages, never about a single step.

### When the point is random too

In an algorithm, the point $x^{(k)}$ at which we ask for a subgradient is itself random, because it was computed from earlier noisy subgradients. The definition then has to be conditional. We say that $\tilde g$ is a noisy subgradient of $f$ at the random point $x$ if, for every possible value of $x$,

$$
f(z) \ge f(x) + \mathbf{E}(\tilde g \mid x)^T(z - x) \quad\text{for all } z ,
$$

which the notes write compactly as $\mathbf{E}(\tilde g \mid x) \in \partial f(x)$. Here $\mathbf{E}(\tilde g \mid x)$, the **conditional expectation** of $\tilde g$ given $x$, is the average of $\tilde g$ computed as if the value of $x$ were known and fixed. It is itself a function of $x$, hence random. The notes add that the inclusion is meant to hold "almost surely", which means with probability one; events of probability zero can be ignored throughout.

In words: whatever point the algorithm has reached, the oracle's answer at that point is unbiased for that point.

### Where the noise comes from

The notes list three sources of noise:

- a (presumably small) error in computing a true subgradient, for example from rounding or an inexact inner solver;
- Monte Carlo error, when $f$ is defined as an expected value and its subgradient is estimated from random samples (Section 4.6);
- measurement error, when the slope is obtained from a physical experiment or sensor.

A fourth source has become the most important in practice, and the notes treat it in their section on large datasets (Section 4.9 here): we *deliberately* compute the subgradient of a randomly chosen piece of a sum, because it is far cheaper than the full subgradient.

> **Worked example 4.1: three oracles for the absolute value**
>
> Let $f(x) = |x|$ on $\mathbf{R}$. Its subdifferential is $\{-1\}$ for $x < 0$, the interval $[-1, 1]$ at $x = 0$, and $\{1\}$ for $x > 0$. Write $\operatorname{sign}(x)$ for $-1$, $0$, $1$ according as $x$ is negative, zero, positive; $\operatorname{sign}(x) \in \partial f(x)$ always.
>
> *Oracle A (coin-flip noise).* Return $\tilde g = \operatorname{sign}(x) + v$, where $v = +1$ or $-1$ with probability $\tfrac12$ each. Then $\mathbf{E}\,v = \tfrac12(1) + \tfrac12(-1) = 0$, so $\mathbf{E}\,\tilde g = \operatorname{sign}(x) \in \partial f(x)$: unbiased. At $x = 0.7$ this oracle answers $0$ or $2$, never the true slope $1$. Half the time it says "do not move", half the time it says "the slope is twice as steep as it is".
>
> *Oracle B (random component).* Write $|x| = \tfrac12|x| + \tfrac12|x|$ and pretend the two halves are different functions $f_1 = f_2 = \tfrac12|x|$. Pick one index $i \in \{1, 2\}$ at random and return $2\,g_i$, where $g_i = \tfrac12\operatorname{sign}(x)$ is a subgradient of $f_i$. The factor 2 compensates for the probability $\tfrac12$: $\mathbf{E}\,\tilde g = \tfrac12(2g_1) + \tfrac12(2g_2) = g_1 + g_2 = \operatorname{sign}(x)$. This is the template for the large-dataset oracle of Section 4.9.
>
> *Oracle C (clipped noise), which fails.* Return the number $\operatorname{sign}(x) + u$ clipped to the interval $[-1, 1]$, where $u$ is uniform on $[-1, 1]$. Clipping seems sensible, since every subgradient of $|x|$ lies in $[-1, 1]$. But at $x > 0$ the value $1 + u$ lies in $[0, 2]$ and clipping replaces everything above $1$ by $1$. If $u < 0$ (probability $\tfrac12$) the answer is $1 + u$, whose average over $u \in [-1, 0]$ is $\tfrac12$; if $u \ge 0$ the answer is $1$. So $\mathbf{E}\,\tilde g = \tfrac12\cdot\tfrac12 + \tfrac12\cdot 1 = \tfrac34 \notin \partial f(x) = \{1\}$. The oracle is biased: it systematically understates the slope. Bias, not noise, is what breaks the theory.

The lesson of oracle C deserves a warning box, because the temptation to "clean up" noisy estimates is strong.

> **Warning: unbiasedness is fragile under nonlinear processing**
>
> Averaging unbiased subgradients keeps them unbiased, and so does multiplying them by a fixed positive number. Almost any *nonlinear* treatment of a noisy subgradient (clipping, normalizing to unit length, taking signs of entries, keeping only the largest entry) destroys unbiasedness in general, because the expected value of a nonlinear function is not the function of the expected value.

### Second moments: how noise enters the analysis

The convergence theory will need a bound on the average squared length of the noisy subgradient. Here is the computation that shows exactly how noise contributes. Let $\tilde g = g + v$ with $g$ fixed and $\mathbf{E}\,v = 0$. Expanding the squared norm,

$$
\|\tilde g\|_2^2 = (g + v)^T(g + v) = \|g\|_2^2 + 2g^Tv + \|v\|_2^2 .
$$

Taking expectations, and using that $g$ is fixed so $\mathbf{E}(g^Tv) = g^T\mathbf{E}\,v = 0$,

$$
\mathbf{E}\,\|\tilde g\|_2^2 = \|g\|_2^2 + \mathbf{E}\,\|v\|_2^2 .
$$

The mean squared length of the noisy subgradient is the squared length of the true subgradient plus the mean squared size of the noise; the cross term vanishes because the noise is unbiased. For oracle A at $x \ne 0$: $\mathbf{E}\,\tilde g^2 = 1 + 1 = 2$, which you can confirm directly, $\tfrac12\cdot 0^2 + \tfrac12\cdot 2^2 = 2$. If $v$ has independent entries with mean $0$ and variance $\sigma^2$, then $\mathbf{E}\,\|v\|_2^2 = n\sigma^2$, so a bound $\|g\|_2^2 \le G_0^2$ on true subgradients becomes the bound

$$
\mathbf{E}\,\|\tilde g\|_2^2 \le G_0^2 + n\sigma^2
$$

on noisy ones. Remember this sum: in Section 4.4 it is the entire price of the noise.

## 4.3 The stochastic subgradient method

### The update

The notes describe the stochastic subgradient method as "essentially the subgradient method", with noisy subgradients and a more limited choice of step sizes. For the simplest case, unconstrained minimization of a convex $f : \mathbf{R}^n \to \mathbf{R}$, the update is

$$
x^{(k+1)} = x^{(k)} - \alpha_k\,\tilde g^{(k)}, \qquad \mathbf{E}\big(\tilde g^{(k)} \mid x^{(k)}\big) = g^{(k)} \in \partial f(x^{(k)}) .
$$

Here $x^{(k)}$ is the $k$th iterate, $\alpha_k > 0$ is the $k$th step size, and $\tilde g^{(k)}$ is a noisy subgradient of $f$ at $x^{(k)}$, in the conditional sense of Section 4.2. We also insist that the noise be *fresh* at each step: the oracle's answer at step $k$ is unbiased given $x^{(k)}$, whatever happened earlier. In the applications this holds because each step uses new, independent samples.

When there is a constraint $x \in C$ with $C$ closed and convex, we use the projected version from Chapter 2, $x^{(k+1)} = \Pi_C(x^{(k)} - \alpha_k\tilde g^{(k)})$, where $\Pi_C$ is Euclidean projection onto $C$. Several applications in this chapter need it.

### The best point is now a random quantity

Even with exact subgradients the subgradient method is not a descent method, which is why Chapter 1 tracked the best value so far. With noise the objective can go up even more often; with oracle A, two of the seven steps of Worked example 4.2 below do not move at all and several others overshoot the minimizer. So we again record

$$
f_{\mathrm{best}}^{(k)} = \min\{f(x^{(1)}), \dots, f(x^{(k)})\}
$$

and the point that achieved it. The notes point out that the sequences $x^{(k)}$, $\tilde g^{(k)}$ and $f_{\mathrm{best}}^{(k)}$ are now stochastic processes: run the algorithm twice and you get two different sequences. Every statement about convergence must therefore say in what probabilistic sense it holds.

There is also a practical catch that the notes' examples handle explicitly. In stochastic programming we usually *cannot* evaluate $f(x)$ exactly, so $f_{\mathrm{best}}^{(k)}$ is not computable either. The notes' experiments estimate $f$ by Monte Carlo with many samples whenever they need it, which costs far more than a step of the method. Section 4.4 gives an alternative that needs no function values at all: average the iterates.

### Which step-size rules survive

Chapter 1 offered five step-size rules: constant step size, constant step length $\alpha_k = \gamma/\|g^{(k)}\|_2$, square summable but not summable, nonsummable diminishing, and Polyak's step. The notes say that the stochastic method uses "a more limited set". They prove convergence for one rule, square summable but not summable:

$$
\alpha_k \ge 0, \qquad \sum_{k=1}^\infty \alpha_k^2 < \infty, \qquad \sum_{k=1}^\infty \alpha_k = \infty ,
$$

with $\alpha_k = a/k$ for a constant $a > 0$ as the standard example (the notes use $a = 1$). The notes do not spell out why other rules drop out, so here is the reasoning. Polyak's step needs $f(x^{(k)}) - f^\star$, and we may not be able to evaluate $f$ at all. The constant step length rule divides by $\|\tilde g^{(k)}\|_2$, a nonlinear operation on the noisy subgradient, and the warning of Section 4.2 applies.

> **Worked example: normalized steps can lose their direction entirely**
>
> Take $f(x) = |x|$ at a point $x > 0$, and an oracle $\tilde g = 1 + v$ with $v = \pm 3$ with probability $\tfrac12$ each. It is unbiased: $\mathbf{E}\,\tilde g = 1$. Its two possible answers are $4$ and $-2$. A constant-step-length method moves by $-\gamma\,\tilde g/|\tilde g|$, which is $-\gamma$ or $+\gamma$ with probability $\tfrac12$ each. The expected move is zero: on the right half-line the method is a pure random walk with no drift toward the minimizer. The unnormalized step $-\alpha\tilde g$ has expected value $-\alpha$, which does point toward the minimizer.

Rules whose steps are chosen in advance, independent of the noisy quantities, avoid this problem. The bound we prove in Section 4.4 holds for any such positive sequence; the square summable rule is the one that makes it go to zero, and the bound also tells us how to pick a constant step for a fixed iteration budget.

> **Worked example 4.2: the method by hand, with and without noise**
>
> Minimize $f(x) = |x|$ from $x^{(1)} = 1.6$ with $\alpha_k = 1/k$ and oracle A of Worked example 4.1. Suppose the coin flips come out $v^{(1)}, \dots, v^{(7)} = +1, -1, -1, +1, +1, +1, -1$. Each step computes $\tilde g^{(k)} = \operatorname{sign}(x^{(k)}) + v^{(k)}$ and $x^{(k+1)} = x^{(k)} - \tilde g^{(k)}/k$:
>
> | $k$ | $x^{(k)}$ | $\operatorname{sign}$ | $v^{(k)}$ | $\tilde g^{(k)}$ | $\alpha_k$ | $x^{(k+1)}$ | $f_{\mathrm{best}}^{(k+1)}$ |
> |---|---|---|---|---|---|---|---|
> | 1 | 1.6 | 1 | +1 | 2 | 1 | -0.4 | 0.4 |
> | 2 | -0.4 | -1 | -1 | -2 | 1/2 | 0.6 | 0.4 |
> | 3 | 0.6 | 1 | -1 | 0 | 1/3 | 0.6 | 0.4 |
> | 4 | 0.6 | 1 | +1 | 2 | 1/4 | 0.1 | 0.1 |
> | 5 | 0.1 | 1 | +1 | 2 | 1/5 | -0.3 | 0.1 |
> | 6 | -0.3 | -1 | +1 | 0 | 1/6 | -0.3 | 0.1 |
> | 7 | -0.3 | -1 | -1 | -2 | 1/7 | -1/70 | 1/70 |
>
> For instance, step 7: $x^{(8)} = -0.3 + 2/7 = (-21 + 20)/70 = -1/70 \approx -0.0143$. Two of the seven steps did not move at all and two overshot the minimizer badly, yet $f_{\mathrm{best}}^{(8)} = 1/70 \approx 0.0143$.
>
> Without noise ($\tilde g = \operatorname{sign}(x)$) the same rule gives $1.6,\ 0.6,\ 0.1,\ -0.2333,\ 0.0167,\ -0.1833,\ -0.0167,\ 0.1262$, so $f_{\mathrm{best}}^{(8)} = 1/60 \approx 0.0167$. This particular noisy run happened to end slightly better; another sequence of coin flips could end worse. Only averages over many runs are meaningful, which is the business of the next section.

## 4.4 Convergence in expectation

### The assumptions

The notes prove "a very basic convergence result" under three assumptions:

1. There is a minimizer $x^\star$ of $f$; write $f^\star = f(x^\star)$.
2. There is a constant $G$ with $\mathbf{E}\,\|\tilde g^{(k)}\|_2^2 \le G^2$ for all $k$.
3. There is a constant $R$ with $\mathbf{E}\,\|x^{(1)} - x^\star\|_2^2 \le R^2$.

Compare Chapter 1, where $G$ bounded every subgradient and $R$ bounded the starting distance. Here both bounds are on *averages of squares*, which is all the proof needs. (The notes state the second assumption for $g^{(k)}$ but use it, as we will, for the noisy $\tilde g^{(k)}$; by Section 4.2 the noisy bound is the larger one, $\|g\|^2 + \mathbf{E}\|v\|^2$.) Assumption 3 allows a random starting point; for a fixed start it says $\|x^{(1)} - x^\star\|_2 \le R$.

### Four tools from probability

The proof uses four facts, each simple.

**Linearity.** $\mathbf{E}(aX + bY) = a\,\mathbf{E}X + b\,\mathbf{E}Y$ for numbers $a$, $b$, and the same holds for conditional expectations given $x^{(k)}$. Anything that is a function of $x^{(k)}$ alone behaves like a constant inside $\mathbf{E}(\cdot \mid x^{(k)})$ and can be pulled out.

**The tower property.** $\mathbf{E}\big(\mathbf{E}(Y \mid X)\big) = \mathbf{E}\,Y$: averaging the conditional averages gives the overall average. For a discrete example, if $X$ takes values $x_j$ with probabilities $p_j$, the formula says $\sum_j p_j\,\mathbf{E}(Y \mid X = x_j) = \mathbf{E}\,Y$, the law of total expectation.

**Jensen's inequality.** For a concave function $\phi$ (one whose graph bends down, such as $\min$ or $\log$), $\mathbf{E}\,\phi(Y) \le \phi(\mathbf{E}\,Y)$; for a convex $\phi$ the inequality reverses. We need it for $\phi(y_1, \dots, y_k) = \min_i y_i$, which is concave as a minimum of linear functions: $\mathbf{E}\min_i Y_i \le \min_i \mathbf{E}\,Y_i$. For this $\phi$ there is a one-line proof: for each fixed $j$, $\min_i Y_i \le Y_j$, so $\mathbf{E}\min_i Y_i \le \mathbf{E}\,Y_j$, and taking the smallest right-hand side over $j$ gives the claim.

**Markov's inequality.** If $Y \ge 0$ and $\epsilon > 0$ then $\mathbf{Prob}(Y \ge \epsilon) \le \mathbf{E}\,Y/\epsilon$. Proof: $Y \ge \epsilon\cdot\mathbf{1}\{Y \ge \epsilon\}$ pointwise, where $\mathbf{1}\{\cdot\}$ is $1$ when the event happens and $0$ otherwise; take expectations.

### The theorem and its proof

> **Theorem 4.1 (convergence of the stochastic subgradient method)**
>
> Under assumptions 1 to 3, with any step sizes $\alpha_i > 0$, for every $k \ge 1$ both $\min_{i \le k}\big(\mathbf{E}\,f(x^{(i)}) - f^\star\big)$ and $\mathbf{E}\,f_{\mathrm{best}}^{(k)} - f^\star$ are at most $\dfrac{R^2 + G^2\sum_{i=1}^k \alpha_i^2}{2\sum_{i=1}^k \alpha_i}$.
>
> If the steps are square summable but not summable, then $\mathbf{E}\,f_{\mathrm{best}}^{(k)} \to f^\star$ (convergence in expectation) and, for every $\epsilon > 0$, $\mathbf{Prob}(f_{\mathrm{best}}^{(k)} \ge f^\star + \epsilon) \to 0$ (convergence in probability).

**Proof.** The proof follows the notes and tracks the same quantity as Chapter 1, the squared distance to $x^\star$, but now on average.

*Step 1: one step, conditioned on the current point.* Fix the value of $x^{(k)}$ and average only over the oracle's noise at step $k$. Substituting the update,

$$
\|x^{(k+1)} - x^\star\|_2^2 = \|x^{(k)} - \alpha_k\tilde g^{(k)} - x^\star\|_2^2 = \|x^{(k)} - x^\star\|_2^2 - 2\alpha_k\,\tilde g^{(k)T}(x^{(k)} - x^\star) + \alpha_k^2\|\tilde g^{(k)}\|_2^2 ,
$$

which is the expansion $\|a - b\|^2 = \|a\|^2 - 2b^Ta + \|b\|^2$ with $a = x^{(k)} - x^\star$ and $b = \alpha_k\tilde g^{(k)}$. Take the conditional expectation given $x^{(k)}$. The first term is a function of $x^{(k)}$, so it is unchanged. In the middle term, $x^{(k)} - x^\star$ is fixed given $x^{(k)}$ and comes out of the expectation:

$$
\mathbf{E}\big(\|x^{(k+1)} - x^\star\|_2^2 \mid x^{(k)}\big) = \|x^{(k)} - x^\star\|_2^2 - 2\alpha_k\,\mathbf{E}(\tilde g^{(k)} \mid x^{(k)})^T(x^{(k)} - x^\star) + \alpha_k^2\,\mathbf{E}\big(\|\tilde g^{(k)}\|_2^2 \mid x^{(k)}\big) .
$$

*Step 2: use the subgradient inequality.* The vector $\mathbf{E}(\tilde g^{(k)} \mid x^{(k)})$ is a subgradient of $f$ at $x^{(k)}$. The subgradient inequality at $z = x^\star$ reads $f^\star \ge f(x^{(k)}) + \mathbf{E}(\tilde g^{(k)} \mid x^{(k)})^T(x^\star - x^{(k)})$, which rearranges to

$$
\mathbf{E}(\tilde g^{(k)} \mid x^{(k)})^T(x^{(k)} - x^\star) \ge f(x^{(k)}) - f^\star .
$$

This is the only place unbiasedness is used. A biased oracle would put the wrong vector here, and the inequality could fail. Since $-2\alpha_k < 0$, replacing the inner product by something smaller makes the right-hand side larger, so

$$
\mathbf{E}\big(\|x^{(k+1)} - x^\star\|_2^2 \mid x^{(k)}\big) \le \|x^{(k)} - x^\star\|_2^2 - 2\alpha_k\big(f(x^{(k)}) - f^\star\big) + \alpha_k^2\,\mathbf{E}\big(\|\tilde g^{(k)}\|_2^2 \mid x^{(k)}\big) .
$$

*Step 3: average over everything.* Take the full expectation of both sides. By the tower property, the left side becomes $\mathbf{E}\|x^{(k+1)} - x^\star\|_2^2$ and the last term becomes $\alpha_k^2\,\mathbf{E}\|\tilde g^{(k)}\|_2^2 \le \alpha_k^2G^2$:

$$
\mathbf{E}\,\|x^{(k+1)} - x^\star\|_2^2 \le \mathbf{E}\,\|x^{(k)} - x^\star\|_2^2 - 2\alpha_k\big(\mathbf{E}\,f(x^{(k)}) - f^\star\big) + \alpha_k^2G^2 .
$$

*Step 4: telescope.* Write $D_i = \mathbf{E}\|x^{(i)} - x^\star\|_2^2$. The inequality says $D_{i+1} \le D_i - 2\alpha_i(\mathbf{E}f(x^{(i)}) - f^\star) + \alpha_i^2G^2$. Adding these for $i = 1, \dots, k$, the terms $D_2, \dots, D_k$ appear on both sides and cancel:

$$
D_{k+1} \le D_1 - 2\sum_{i=1}^k \alpha_i\big(\mathbf{E}\,f(x^{(i)}) - f^\star\big) + G^2\sum_{i=1}^k\alpha_i^2 .
$$

Now $D_{k+1} \ge 0$ and $D_1 \le R^2$, so

$$
2\sum_{i=1}^k \alpha_i\big(\mathbf{E}\,f(x^{(i)}) - f^\star\big) \le R^2 + G^2\sum_{i=1}^k\alpha_i^2 .
$$

*Step 5: from a weighted sum to a minimum.* Each $\mathbf{E}f(x^{(i)}) - f^\star$ is at least $\min_{j \le k}(\mathbf{E}f(x^{(j)}) - f^\star)$, and the weights $\alpha_i$ are positive, so the left side is at least $2\big(\sum_i\alpha_i\big)\min_j(\mathbf{E}f(x^{(j)}) - f^\star)$. Dividing by $2\sum_i\alpha_i > 0$ gives the first bound.

*Step 6: from $\min\mathbf{E}$ to $\mathbf{E}\min$.* By Jensen's inequality for the concave function $\min$, $\mathbf{E}f_{\mathrm{best}}^{(k)} = \mathbf{E}\min_i f(x^{(i)}) \le \min_i\mathbf{E}f(x^{(i)})$. Subtracting $f^\star$ gives the second bound.

*Step 7: the limits.* With square summable, nonsummable steps the numerator $R^2 + G^2\sum_{i \le k}\alpha_i^2$ stays below the finite number $R^2 + G^2\sum_{i=1}^\infty\alpha_i^2$ while the denominator grows without bound, so the bound tends to $0$; since $\mathbf{E}f_{\mathrm{best}}^{(k)} - f^\star \ge 0$, it tends to $0$ too. Finally $f_{\mathrm{best}}^{(k)} - f^\star \ge 0$, so Markov's inequality gives $\mathbf{Prob}(f_{\mathrm{best}}^{(k)} - f^\star \ge \epsilon) \le \mathbf{E}(f_{\mathrm{best}}^{(k)} - f^\star)/\epsilon \to 0$. ∎

**The projected method.** Theorem 4.1 is stated for the unconstrained update, but the applications of Sections 4.7 to 4.9 use $x^{(k+1)} = \Pi_C(x^{(k)} - \alpha_k\tilde g^{(k)})$, so we record that the same proof covers it. Let $x^\star$ now minimize $f$ over $C$ (so $f^\star = f(x^\star)$ and $x^\star \in C$), start at $x^{(1)} \in C$, and require $f$ to be finite and convex on a set containing $C$ (this is all the proof uses). Projection onto a closed convex set is nonexpansive and fixes points of $C$, so $\|\Pi_C(y) - x^\star\|_2 = \|\Pi_C(y) - \Pi_C(x^\star)\|_2 \le \|y - x^\star\|_2$. Hence in Step 1 the identity for $\|x^{(k+1)} - x^\star\|_2^2$ becomes an inequality "$\le$" with the same right-hand side, and Steps 2 to 7 go through unchanged, because every $x^{(i)} \in C$ gives $f(x^{(i)}) - f^\star \ge 0$ and the subgradient inequality at $z = x^\star$ is still available. The bound, Corollary 4.2 and the step-size conclusions therefore hold for the projected method, with $R$ and $G$ defined as before.

The bound has exactly the shape of the deterministic bound of Chapter 1, $f_{\mathrm{best}}^{(k)} - f^\star \le (R^2 + G^2\sum\alpha_i^2)/(2\sum\alpha_i)$. Noise changes two things only: the statement is about expected values, and $G^2$ now bounds the mean square of the *noisy* subgradient, which by Section 4.2 is the true part plus the noise part. The notes remark that more sophisticated arguments give almost sure convergence (convergence on every run except a set of runs of probability zero); we do not need it.

Convergence in probability is weaker than it sounds and stronger than it looks. It does not promise that a single run converges. It does promise that, for any tolerance $\epsilon$, the fraction of runs that are still $\epsilon$-bad at iteration $k$ shrinks to zero.

### Rates, and the exact price of noise

The bound holds for every positive step sequence, so we can optimize it. Fix a budget of $k$ iterations and use a constant step $\alpha_i = \alpha$. The bound becomes

$$
\frac{R^2 + G^2k\alpha^2}{2k\alpha} = \frac{R^2}{2k\alpha} + \frac{G^2\alpha}{2} .
$$

The first term falls and the second rises with $\alpha$. Setting the derivative $-R^2/(2k\alpha^2) + G^2/2$ to zero gives $\alpha = R/(G\sqrt{k})$, and then both terms equal $RG/(2\sqrt{k})$:

$$
\min_{i \le k}\mathbf{E}\,f(x^{(i)}) - f^\star \le \frac{RG}{\sqrt{k}} \qquad\text{with } \alpha = \frac{R}{G\sqrt{k}} .
$$

To guarantee accuracy $\epsilon$ we need $k \ge (RG/\epsilon)^2$ iterations. Now suppose the true subgradients satisfy $\|g\|_2^2 \le G_0^2$ and the noise has $\mathbf{E}\|v\|_2^2 \le \sigma_{\mathrm{tot}}^2$. Then $G^2 = G_0^2 + \sigma_{\mathrm{tot}}^2$, and

$$
\frac{\text{iterations needed with noise}}{\text{iterations needed without noise}} = \frac{G_0^2 + \sigma_{\mathrm{tot}}^2}{G_0^2} = 1 + \frac{\sigma_{\mathrm{tot}}^2}{G_0^2} .
$$

The noise multiplies the guaranteed iteration count by one plus the noise-to-signal ratio of the mean squares. Noise as large as the subgradient itself only doubles the worst-case work. This is the precise meaning of the notes' remark that the method's slow convergence "helps us": a method that already needs $(RG/\epsilon)^2$ steps loses little when $G^2$ grows by a moderate factor.

> **Worked example 4.3: the price of noise in numbers**
>
> Let $f(x) = |x_1| + 2|x_2|$ on $\mathbf{R}^2$, with minimizer $x^\star = 0$ and $f^\star = 0$, started at $x^{(1)} = (2, 1.5)$, so $R = \|x^{(1)}\|_2 = \sqrt{4 + 2.25} = 2.5$. The subgradients $(\operatorname{sign}x_1, 2\operatorname{sign}x_2)$ have $\|g\|_2^2 \le 1 + 4 = 5 = G_0^2$. Add noise $v$ with independent entries of mean $0$ and variance $\sigma^2 = 1$: $\mathbf{E}\|v\|_2^2 = 2$, so $G^2 = 7$.
>
> *Diminishing steps.* With $\alpha_k = 1/k$ and $k = 500$: $\sum_{i=1}^{500} 1/i \approx 6.7928$ and $\sum_{i=1}^{500}1/i^2 \approx 1.6429$, so the bound is $(6.25 + 7 \times 1.6429)/(2 \times 6.7928) \approx 17.7506/13.5856 \approx 1.3066$. Without noise ($G^2 = 5$) it would be $(6.25 + 8.2147)/13.5856 \approx 1.0647$. These bounds are loose (real runs do much better), but they decrease to zero, slowly, like $1/\log k$, because of the harmonic sum in the denominator.
>
> *Constant step for a budget.* To guarantee $\epsilon = 0.01$ with the tuned constant step we need $k = (RG/\epsilon)^2 = (2.5\sqrt7/0.01)^2 = 6.25 \times 7 \times 10^4 = 437{,}500$ iterations, with $\alpha = R/(G\sqrt k) = 2.5/(\sqrt7 \times 661.44) \approx 0.001429$. Without noise, $k = 6.25 \times 5 \times 10^4 = 312{,}500$. The ratio is $7/5 = 1.4 = 1 + 2/5$, as the formula above predicts.

### Averaging the iterates instead of tracking the best

Tracking $f_{\mathrm{best}}^{(k)}$ requires evaluating $f$, which in stochastic problems may be impossible. The telescoped inequality of Step 4 gives a way out. It is the averaged iterate, which needs no function values; the course uses this device in Exercise 4.4(e), and the following corollary is a direct consequence of the proof above.

> **Corollary 4.2 (the weighted average iterate)**
>
> Let $\bar x^{(k)} = \big(\sum_{i=1}^k\alpha_ix^{(i)}\big)/\sum_{i=1}^k\alpha_i$. Under the assumptions of Theorem 4.1, $\mathbf{E}\,f(\bar x^{(k)}) - f^\star \le \dfrac{R^2 + G^2\sum_{i=1}^k\alpha_i^2}{2\sum_{i=1}^k\alpha_i}$.

**Proof.** The weights $\lambda_i = \alpha_i/\sum_j\alpha_j$ are nonnegative and add to $1$, so convexity of $f$ (in its many-point form, Jensen's inequality for a convex function) gives $f(\bar x^{(k)}) \le \sum_i\lambda_if(x^{(i)})$. Take expectations and subtract $f^\star = \sum_i\lambda_if^\star$: $\mathbf{E}f(\bar x^{(k)}) - f^\star \le \sum_i\lambda_i(\mathbf{E}f(x^{(i)}) - f^\star)$. Step 4 of the proof says $\sum_i\alpha_i(\mathbf{E}f(x^{(i)}) - f^\star) \le (R^2 + G^2\sum_i\alpha_i^2)/2$; divide by $\sum_i\alpha_i$. ∎

The average is computed on the fly, $\bar x^{(k)} = \bar x^{(k-1)} + \frac{\alpha_k}{\sum_{i \le k}\alpha_i}(x^{(k)} - \bar x^{(k-1)})$, at the cost of one extra vector of memory. Averaging is also a second, independent way that the method "averages out" noise: individual iterates keep jittering, and their average jitters much less.

The interactive below runs the method on the function of Worked example 4.3. The left panel shows the contour lines of $f$ (diamonds, since $f$ is a weighted $\ell_1$ norm) and the path of the iterates; the right panel shows, on a log scale, the gap $f(x^{(k)}) - f^\star$ of the current iterate, $f_{\mathrm{best}}^{(k)} - f^\star$, the gap of the averaged iterate, and the bound of Theorem 4.1. With the default noise level $\sigma = 1$ and $\alpha_k = 1/k$, notice three things. First, the path is ragged, and individual iterates often move away from the optimum. Second, the best value and the averaged iterate still improve steadily, far below the bound (the default readout of the bound at $K = 500$ is $1.3066$). Third, switch to a constant step $\alpha = 0.1$: the current iterate's gap stops improving and hovers around a noise floor. Raise $\sigma$ to $3$ and the floor rises.

For this particular $f$ the floor can be predicted exactly. Because $f$ is positively homogeneous ($f(tx) = tf(x)$ for $t \ge 0$), its subgradient satisfies $g^Tx = f(x)$ away from the axes. Once the iterates have settled into a statistical steady state, $\mathbf{E}\|x^{(k)}\|_2^2$ no longer changes, so the expected change $-2\alpha\,\mathbf{E}\,g^{(k)T}x^{(k)} + \alpha^2\,\mathbf{E}\|\tilde g^{(k)}\|_2^2$ in the squared distance must be zero. That gives $\mathbf{E}f(x^{(k)}) \approx \alpha G^2/2$ with $G^2 = 5 + 2\sigma^2$, which is $0.35$ for $\sigma = 1$ and $1.15$ for $\sigma = 3$ when $\alpha = 0.1$. Our simulations (50 runs of 5000 steps) measured $0.350$ and $1.149$. With $\alpha_k = 1/k$ there is no floor: the step keeps shrinking, and so does the gap.

<!-- visual:i4-1 -->

## 4.5 A numerical experiment

The notes illustrate the method on the piecewise-linear problem used throughout the subgradient notes,

$$
\text{minimize}\quad f(x) = \max_{i = 1, \dots, m}(a_i^Tx + b_i),
$$

with $n = 20$ variables and $m = 100$ terms, data $a_i$ and $b_i$ drawn from a unit normal distribution, $x^{(1)} = 0$ and $\alpha_k = 1/k$. A subgradient at $x$ is $a_j$ for any index $j$ attaining the maximum (Chapter 1). The noisy oracle returns $a_j + v^{(k)}$ with independent zero-mean Gaussian noise. The notes compute $f^\star$ by linear programming, run 100 realizations, and report that "convergence is only a bit slower with subgradient noise".

We repeated the experiment on an instance of our own (data from NumPy's `default_rng(364)`, noise with independent zero-mean Gaussian entries of variance $0.5$, so $\mathbf{E}\|v\|_2^2 = 10$; the typical row norm is $\|a_i\|_2 \approx 4.4$, so $\|a_i\|_2^2 \approx 19$ and the noise adds roughly half again to $G^2$). The optimal value from the linear program is $f^\star \approx 1.0922$. The figure shows what happened.

<!-- visual:f4-1 -->

The left panel shows $f_{\mathrm{best}}^{(k)} - f^\star$ for the noise-free method and for two noisy runs; the right panel shows the mean and one-standard-deviation band over 100 noisy runs, sampled every 250 iterations, together with the noise-free curve. At $k = 250$, $1000$ and $5000$ the noise-free gap is about $0.051$, $0.023$ and $0.012$, and the noisy mean is about $0.221$, $0.079$ and $0.037$, with standard deviations $0.196$, $0.065$ and $0.025$. What to notice: the noisy curves fall at roughly the same rate as the noise-free one, offset upward by a factor of roughly three to four and a half in this instance (about $4.3$, $3.4$ and $3.1$ at the three sample points), and the spread across runs shrinks as $k$ grows; the band at $k = 5000$ is much narrower than at $k = 250$. That shrinking spread is convergence in probability made visible. The notes' own figures (their Figures 1 to 3, including histograms at $k = 250$, $1000$ and $5000$) show the same pattern.

## 4.6 Stochastic programming

### Optimization with random data

The notes now turn to the setting that produces noisy subgradients naturally. A **stochastic programming problem** has the form

$$
\begin{aligned}
\text{minimize}\quad & \mathbf{E}\,f_0(x, \omega)\\
\text{subject to}\quad & \mathbf{E}\,f_i(x, \omega) \le 0, \quad i = 1, \dots, m,
\end{aligned}
$$

where $x \in \mathbf{R}^n$ is the decision variable and $\omega$ is a random variable that models everything uncertain: demands, prices, material properties, measurement noise. The decision $x$ must be made before $\omega$ is revealed, so we judge it by its average performance. If each $f_i(x, \omega)$ is convex in $x$ for every value of $\omega$, the problem is a **convex stochastic programming problem**. Its objective and constraint functions are then convex, because an expectation is a nonnegative weighted average (a sum or integral with weights that add up to one) and nonnegative combinations of convex functions are convex.

### Measuring risk with expectations

At first sight, a formulation built only from expected values seems unable to express risk. The notes show two tricks that widen its reach. First, replace $\mathbf{E}f(x, \omega)$ by $\mathbf{E}\,\Phi(f(x, \omega))$, where $\Phi$ is convex and increasing; the composition is still convex in $x$. With $\Phi(u) = \max(u, 0) = u_+$, the positive part, we can write the constraint

$$
\mathbf{E}\,f_i(x, \omega)_+ \le \epsilon ,
$$

with $\epsilon > 0$ a parameter. The quantity $\mathbf{E}f_i(x, \omega)_+$ has a plain interpretation: the **expected violation** of the $i$th constraint. When $f_i(x, \omega) \le 0$ the constraint holds and contributes nothing; when it fails, it contributes the amount by which it fails. Second, combine constraints into a single **expected worst violation**,

$$
\mathbf{E}\max\big(f_1(x, \omega)_+, \dots, f_m(x, \omega)_+\big) \le \epsilon .
$$

A requirement of the form $\mathbf{Prob}(f_i(x, \omega) \le 0) \ge \eta$, that a constraint hold with probability at least $\eta$ (its *reliability*), is called a **chance constraint**. The notes point out that chance constraints cannot be handled directly by the trick above, but an expected-violation constraint is often a good approximation; and some chance constraints can be handled exactly, for example when $f(x, \omega) = (a + \omega)^Tx - b$ with $\omega$ Gaussian and $\eta \ge 0.5$.

### The certainty equivalent and a lower bound

The most common shortcut in practice is to replace the random variable by its average and solve the resulting deterministic problem:

$$
\begin{aligned}
\text{minimize}\quad & f_0(x, \mathbf{E}\,\omega)\\
\text{subject to}\quad & f_i(x, \mathbf{E}\,\omega) \le 0, \quad i = 1, \dots, m .
\end{aligned}
$$

This is sometimes called the **certainty equivalent** problem, even though, as the notes stress, it is equivalent to the stochastic problem only in very special cases. It is not useless, though: it gives a bound.

> **Proposition 4.3 (the certainty equivalent bounds the optimal value from below)**
>
> Suppose that, in addition to convexity in $x$, each $f_i(x, \omega)$ is convex in $\omega$ for every fixed $x$, for $i = 0, \dots, m$. Then the optimal value of the certainty equivalent problem is at most the optimal value of the stochastic problem.

**Proof.** Jensen's inequality for the convex function $\omega \mapsto f_i(x, \omega)$ gives $\mathbf{E}f_i(x, \omega) \ge f_i(x, \mathbf{E}\omega)$ for every $x$ and every $i$. So any $x$ feasible for the stochastic problem, with $\mathbf{E}f_i(x, \omega) \le 0$, also satisfies $f_i(x, \mathbf{E}\omega) \le 0$: the certainty equivalent feasible set is at least as large. On every point, its objective $f_0(x, \mathbf{E}\omega)$ is at most $\mathbf{E}f_0(x, \omega)$. Minimizing a smaller function over a larger set cannot give a larger value. ∎

The notes apply Jensen's inequality in this form without stating the extra hypothesis; it is needed, and it holds in all the examples of this chapter, where $\omega$ enters through affine expressions inside a maximum or an absolute value (such functions are convex in $\omega$). The notes also add that the bound "can be a poor bound", and the next worked example shows how poor, and how bad the certainty equivalent *point* can be.

### A noisy subgradient of an expected value

Here is the central computation of the notes. Let $F : \mathbf{R}^n \times \mathbf{R}^p \to \mathbf{R}$ with $F(x, w)$ convex in $x$ for each $w$, let $w$ be random with density $p$, and define

$$
f(x) = \mathbf{E}\,F(x, w) = \int F(x, w)\,p(w)\,dw .
$$

Think of $x$ as a design and $w$ as the uncertain parameters; $F(x, w)$ is the cost of design $x$ if the parameters turn out to be $w$, and $f(x)$ is the average cost. The dimension of $w$, the way it enters $F$, and its distribution are all unrestricted; we need only convexity in $x$ for each $w$.

Let $G(x, w)$ be any choice of subgradient of $F$ in its first argument, $G(x, w) \in \partial_xF(x, w)$ (if $F$ is differentiable in $x$, then $G = \nabla_xF$ necessarily).

> **Theorem 4.4 (the expected subgradient is a subgradient of the expectation)**
>
> With the notation above, $g = \mathbf{E}\,G(x, w) = \int G(x, w)\,p(w)\,dw$ is a subgradient of $f$ at $x$, provided the integrals exist.

**Proof.** For each $w$ and every $z$, the subgradient inequality for $F(\cdot, w)$ says $F(z, w) \ge F(x, w) + G(x, w)^T(z - x)$. Multiply both sides by $p(w) \ge 0$ (multiplying by a nonnegative number preserves the inequality) and integrate over $w$ (integration preserves inequalities between functions):

$$
\int F(z, w)\,p(w)\,dw \ge \int F(x, w)\,p(w)\,dw + \Big(\int G(x, w)\,p(w)\,dw\Big)^T(z - x) .
$$

The vector $z - x$ does not depend on $w$, so it comes out of the integral. The left side is $f(z)$ and the right side is $f(x) + g^T(z - x)$. This holds for every $z$, so $g \in \partial f(x)$. ∎

For a discrete distribution, with $w$ taking values $w_j$ with probabilities $p_j$, the same proof runs with sums: $\sum_jp_jF(z, w_j) \ge \sum_jp_jF(x, w_j) + (\sum_jp_jG(x, w_j))^T(z - x)$.

Now the algorithmic consequence. Draw independent samples $w_1, \dots, w_M$ and set

$$
\tilde g = \frac{1}{M}\sum_{i=1}^M G(x, w_i), \qquad \hat f(x) = \frac{1}{M}\sum_{i=1}^M F(x, w_i) .
$$

By linearity, $\mathbf{E}\,\tilde g = \frac1M\sum_i\mathbf{E}\,G(x, w_i) = \mathbf{E}\,G(x, w) = g$, which is a subgradient by Theorem 4.4. So $\tilde g$ is a noisy unbiased subgradient, for *every* $M$, including $M = 1$. With $M = 1$ we draw a single scenario and use the subgradient for that scenario. In the notes' words, such a vector "could hardly be called a good approximation" of a subgradient of $f$, but its mean is one, and that is all the convergence theory asks. With $M$ large, $\tilde g$ has small variance and is a good estimate of $g$.

The function estimate $\hat f(x)$ is the **Monte Carlo** estimate of $f(x)$. It is unbiased, $\mathbf{E}\hat f(x) = f(x)$, and its variance is $c/M$, where $c$ is the variance of $F(x, w)$. The reason: the variance of a sum of independent random variables is the sum of their variances, so $\mathbf{var}\big(\sum_iF(x, w_i)\big) = Mc$, and dividing the sum by $M$ divides the variance by $M^2$, leaving $c/M$. The standard deviation, the typical size of the error, therefore shrinks only like $1/\sqrt M$: a hundred times more samples for one more correct digit. The same computation applies to each entry of $\tilde g$.

> **Worked example 4.4: three scenarios, a median, and a misleading average**
>
> Let $w$ take the values $0$, $1$, $8$ with probability $\tfrac13$ each, and $F(x, w) = |x - w|$ (for instance, the distance a single service van at location $x$ must drive to a customer who appears at a random location $w$). Then $f(x) = \tfrac13\big(|x| + |x - 1| + |x - 8|\big)$.
>
> *The true optimum.* For $0 < x < 1$ the slope of $f$ is $\tfrac13(1 - 1 - 1) = -\tfrac13$; for $1 < x < 8$ it is $\tfrac13(1 + 1 - 1) = \tfrac13$. So $f$ decreases up to $x = 1$ and increases after it: $x^\star = 1$, the median, with $f^\star = \tfrac13(1 + 0 + 7) = \tfrac83 \approx 2.6667$.
>
> *The certainty equivalent.* $\mathbf{E}w = 3$, so the certainty equivalent problem minimizes $|x - 3|$, giving $x_{\mathrm{ce}} = 3$ with optimal value $0$. Proposition 4.3 applies ($|x - w|$ is convex in $w$), and indeed $0 \le \tfrac83$; but the bound is poor. Worse, the certainty equivalent decision has true cost $f(3) = \tfrac13(3 + 2 + 5) = \tfrac{10}{3} \approx 3.3333$, which is $25\%$ above the optimum.
>
> *A noisy subgradient at $x = 2$.* Take $G(x, w) = \operatorname{sign}(x - w)$. At $x = 2$ the three scenarios give $+1$, $+1$, $-1$, so $g = \mathbf{E}\,G(2, w) = \tfrac13$, which equals $f'(2)$, as Theorem 4.4 predicts ($f$ is differentiable at $2$). A single sample returns $+1$ with probability $\tfrac23$ and $-1$ with probability $\tfrac13$; its variance is $\mathbf{E}\,G^2 - g^2 = 1 - \tfrac19 = \tfrac89$. Averaging $M = 4$ independent samples cuts the variance to $\tfrac{8}{9 \cdot 4} = \tfrac29$.
>
> *A Monte Carlo value at $x = 2$.* $F(2, w)$ takes the values $2$, $1$, $6$ with mean $3 = f(2)$ and variance $\tfrac13(4 + 1 + 36) - 9 = \tfrac{41}{3} - 9 = \tfrac{14}{3}$, so $\hat f(2)$ from $M$ samples has variance $\tfrac{14}{3M}$; with $M = 1000$, a standard deviation of about $0.068$.

### The notes' example: expected piecewise-linear cost

The notes then take the piecewise-linear problem of Section 4.5 and make its data random:

$$
\text{minimize}\quad f(x) = \mathbf{E}\max_{i = 1, \dots, m}(a_i^Tx + b_i),
$$

where the $a_i$ and $b_i$ are Gaussian, centred on the fixed data of the earlier example. For each sample of the data, a subgradient of $\max_i(a_i^Tx + b_i)$ is the $a_j$ of an active term; by Theorem 4.4, this vector computed from one random sample is a noisy unbiased subgradient of $f$. The notes compare three decisions: $x_{\mathrm{stoch}}$ from the stochastic subgradient method ($\alpha_k = 1/k$, $x^{(1)} = 0$); the certainty equivalent solution $x_{\mathrm{ce}}$, which minimizes $f_{\mathrm{ce}}(x) = \max_i(\mathbf{E}a_i^Tx + \mathbf{E}b_i)$; and a heuristic $x_{\mathrm{heur}}$ that adds a penalty $\lambda\|x\|_2$ inside the maximum to account for the spread of $a_i^Tx$ (a second-order cone program, with $\lambda = 1$ chosen "after some experimentation"). They report certainty-equivalent values $f_{\mathrm{ce}} = 1.12$, $1.23$, $1.44$ and Monte Carlo estimates of the true objective (1000 samples) $f \approx 2.12$, $1.88$, $1.83$ for $x_{\mathrm{ce}}$, $x_{\mathrm{heur}}$, $x_{\mathrm{stoch}}$ respectively. The ranking is reversed: the point that looks best under averaged data is the worst under the real, random data.

We repeated the comparison on our own instance, with a third competitor from the course exercises in place of the heuristic. The figure shows the result.

<!-- visual:f4-2 -->

Our instance uses the same mean data as Section 4.5 ($n = 20$, $m = 100$), with every entry of $a_i$ and $b_i$ perturbed by independent $N(0, 1)$ noise. We compare $x_{\mathrm{ce}}$ (a linear program, $f_{\mathrm{ce}}(x_{\mathrm{ce}}) = 1.0922$, which by Proposition 4.3 is a lower bound on $f^\star$); $x_{\mathrm{stoch}}$, the average of the second half of $20{,}000$ stochastic subgradient iterates with $M = 1$ and $\alpha_k = 1/k$; and $x_{\mathrm{saa}}$, the exact minimizer of the average over $200$ fixed sampled scenarios (the "direct solution of sampled problem" of Exercise 4.1(c), also called *sample average approximation*, again a linear program). Each panel is a histogram, over $20{,}000$ fresh samples of the data, of the random cost $\max_i(a_i^Tx + b_i)$ for one decision; the solid vertical line marks the Monte Carlo mean, our estimate of $f(x)$, and the dotted line marks $f_{\mathrm{ce}}(x)$. The estimates are $f(x_{\mathrm{ce}}) \approx 4.116$, $f(x_{\mathrm{stoch}}) \approx 3.237$ and $f(x_{\mathrm{saa}}) \approx 3.256$, each with a standard error of about $0.005$. What to notice: the certainty equivalent decision has the smallest $f_{\mathrm{ce}}$ and by far the worst real cost, about $27\%$ above the stochastic solution; its whole histogram is shifted right. The stochastic decision is smaller in norm ($\|x_{\mathrm{stoch}}\|_2 \approx 0.32$ against $\|x_{\mathrm{ce}}\|_2 \approx 1.03$): with random coefficients, large entries of $x$ amplify the randomness in $a_i^Tx$, and the method learns to hedge. The gap between the lower bound $1.09$ and the achievable $3.24$ shows how poor the certainty-equivalent bound can be.

The notes also compare the convergence of the method with $M = 1$, $10$, $100$ and $1000$ samples per subgradient. Larger $M$ converges faster per iteration, as expected. But, they observe, if the cost of an iteration is proportional to $M$, then $M = 1$ "seems to be the best choice", and there seems little advantage in this example to $M$ larger than $10$. Section 4.9 explains this with the bound of Theorem 4.1.

## 4.7 Minimizing expected maximum violation

### The problem

The decision $x \in \mathbf{R}^n$ must satisfy some deterministic linear inequalities $Fx \preceq g$ (manufacturing limits, budgets), where $\preceq$ means componentwise $\le$. It should also satisfy random inequalities $Ax \preceq b$, where $A$ and $b$ are drawn from some distribution. Because $A$ and $b$ vary, there may be no $x$ with $Ax \preceq b$ almost surely. We want the random inequalities to hold often, and to be violated only slightly when they fail.

The most natural goal is to maximize the **yield** $\mathbf{Prob}(Ax \preceq b)$. The notes point out two problems: yield is convex-friendly only in special cases (for example $A$ deterministic and $b$ with a log-concave density), and it ignores how badly the inequalities are violated, treating a tiny violation the same as a huge one.

Instead, define the **maximum violation**

$$
\max\big((Ax - b)_+\big) = \max_i\,(a_i^Tx - b_i)_+ ,
$$

where $a_i^T$ are the rows of $A$ and $(\cdot)_+$ is applied entrywise. It is zero exactly when $Ax \preceq b$ and positive otherwise. The problem is

$$
\begin{aligned}
\text{minimize}\quad & \mathbf{E}\max_i\,(a_i^Tx - b_i)_+\\
\text{subject to}\quad & Fx \preceq g .
\end{aligned}
$$

The objective is convex for *any* distribution of $(A, b)$. For each fixed sample, $x \mapsto (a_i^Tx - b_i)_+ = \max(a_i^Tx - b_i, 0)$ is a maximum of two affine functions, hence convex; the maximum over $i$ of convex functions is convex; and an expectation of convex functions is convex. The notes mention other reasonable measures: the expected total violation $\mathbf{E}\,\mathbf{1}^T(Ax - b)_+$, the expected sum of squared violations $\mathbf{E}\,\|(Ax - b)_+\|_2^2$, and the *expected violation distance* $\mathbf{E}\,\mathbf{dist}(x, \{z \mid Az \preceq b\})$. All are convex in $x$.

### The stochastic projected subgradient method

To produce a noisy unbiased subgradient at a feasible point $x$, draw one sample $(A, b)$.

- If $Ax \preceq b$, every term $(a_i^Tx - b_i)_+$ is zero, the sampled function attains its minimum value $0$ at $x$, and so $0$ is a subgradient of it there: take $\tilde g = 0$.
- Otherwise choose $j$ with $a_j^Tx - b_j = \max_i(a_i^Tx - b_i)_+ > 0$, and take $\tilde g = a_j$, the gradient of the active term.

Then step and project: $x^{\mathrm{temp}} = x - \alpha_k\tilde g$, and $x^+$ is the projection of $x^{\mathrm{temp}}$ onto $\{x \mid Fx \preceq g\}$, which in general requires solving a small quadratic program. By Theorem 4.4, $\tilde g$ is a noisy unbiased subgradient of the objective. Averaging the subgradients of several samples also works, and the same samples give a Monte Carlo estimate of the expected maximum violation at the current point.

The notes make a subtle point about $\tilde g = 0$. In a deterministic method a zero subgradient means we are optimal and can stop. Here $\tilde g = 0$ only means that *this sample* happened to be satisfied. We simply do not move, and we do not stop. As a starting point the notes suggest a point well inside the certainty equivalent inequalities $\mathbf{E}A\,x \preceq \mathbf{E}b$ that also satisfies $Fx \preceq g$, such as an analytic, Chebyshev, or maximum volume ellipsoid center, or the point maximizing the margin.

Course Exercise 4.1 poses the same problem with the opposite sign convention, $\mathbf{E}\max(b - Ax)_+$, the constraint $\|x\|_\infty \le 1$ (whose projection simply clips each entry to $[-1, 1]$), and $3 \times 3$ data varying uniformly by $\pm 0.1$; it compares the stochastic solution with a maximum-margin heuristic and with the direct solution of a sampled problem. Exercise 9 at the end of this chapter works through pieces of it.

> **Worked example 4.5: one step with a box constraint**
>
> Take $n = 2$, the constraint $\|x\|_\infty \le 1$ (so $F$ and $g$ describe the box $-1 \le x_1, x_2 \le 1$), current point $x = (0.6, 0.9)$, step size $\alpha = 1$, and suppose the sampled data are $A = \begin{bmatrix} 2 & 1\\ -1 & 3\end{bmatrix}$ and $b = (1, 2)$.
>
> Then $Ax = (2(0.6) + 0.9,\ -0.6 + 3(0.9)) = (2.1, 2.1)$ and $Ax - b = (1.1, 0.1)$. Both inequalities are violated; the worst is row $j = 1$, with violation $1.1$. So $\tilde g = a_1 = (2, 1)$, and $x^{\mathrm{temp}} = (0.6 - 2,\ 0.9 - 1) = (-1.4, -0.1)$. Clipping to the box gives $x^+ = (-1, -0.1)$. For the same sample, $Ax^+ = (-2.1, 0.7)$ and $Ax^+ - b = (-3.1, -1.3)$: no violation. If the next sample happens to be satisfied at $x^+$, the next step has $\tilde g = 0$ and $x$ stays put.
>
> A single step with $\alpha = 1$ has overshot dramatically, in response to one sample. That is why the step sizes must shrink: the method should respond less and less to individual samples as evidence accumulates.

## 4.8 Learning from a stream: regression, classification, portfolios

### On-line learning and adaptive signal processing

Suppose pairs $(x, y) \in \mathbf{R}^n \times \mathbf{R}$ come from some joint distribution, and we want a weight vector $w$ for which $w^Tx$ predicts $y$ well (linear regression; appending a constant entry $1$ to $x$ allows an affine predictor $w^Tx + v$). The notes measure the quality of $w$ by

$$
J(w) = \mathbf{E}\,l(w^Tx - y),
$$

where $l : \mathbf{R} \to \mathbf{R}$ is a convex **loss function** applied to the prediction error. With $l(u) = u^2$, $J$ is the mean-square error; with $l(u) = |u|$, the mean absolute error. Other choices include the Huber function and a dead-zone loss such as $l(u) = \max\{|u| - 1, 0\}$. For the square loss there is a closed-form optimal $w$ in terms of the mean and covariance of $(x, y)$; the method below works for every convex loss. Since $l$ is convex and $w \mapsto w^Tx - y$ is affine, $J$ is convex.

In the **on-line** setting we do not know the distribution. At each step (often a time step) a new sample $(x^{(k+1)}, y^{(k+1)})$ arrives. One could store all samples and repeatedly minimize the empirical average loss, but that means unbounded storage and a growing problem to re-solve at every arrival. The notes instead take one stochastic subgradient step per arrival:

$$
w^{(k+1)} = w^{(k)} - \alpha_k\,l'\big(w^{(k)T}x^{(k+1)} - y^{(k+1)}\big)\,x^{(k+1)} ,
$$

with $l'$ the derivative of $l$ (any subgradient of $l$ if $l$ is not differentiable). Note that $w^{(k)T}x^{(k+1)} - y^{(k+1)}$ is the error in predicting the *new* sample with the *old* weights. Why is the step direction a noisy unbiased subgradient of $J$? For a fixed pair $(x, y)$, the function $w \mapsto l(w^Tx - y)$ is $l$ composed with an affine map, and $s\,x$ is a subgradient of it whenever $s \in \partial l(w^Tx - y)$: for any $z$, $l(z^Tx - y) \ge l(w^Tx - y) + s\,(z^Tx - y - (w^Tx - y)) = l(w^Tx - y) + (s\,x)^T(z - w)$. Now apply Theorem 4.4 with the random pair $(x, y)$ in the role of $w$ there. Because the new sample is independent of the current weights, the conditional version holds too.

The method needs essentially no memory beyond $w$ and very little computation; its disadvantage, the notes say plainly, is that it is slow. In adaptive signal processing this update is everywhere. With $l(u) = u^2$, so $l'(u) = 2u$, it is the **LMS** (least mean-square) algorithm. With $l(u) = |u|$, it becomes

$$
w^{(k+1)} = w^{(k)} - \alpha_k\,\operatorname{sign}\big(w^{(k)T}x^{(k+1)} - y^{(k+1)}\big)\,x^{(k+1)},
$$

which, with $\alpha_k = 1/k$, the notes say is called a *sign algorithm*. Their example has $n = 10$, $(x, y)$ jointly Gaussian with a random covariance (so that $\mathbf{E}y^2 \approx 12$), the absolute loss, and $5000$ iterations. Their Figure 6 plots the prediction error over the first $300$ iterations on a vertical axis running from $-40$ to $40$, and their Figure 7 shows the distribution of the final weight vector's prediction errors on an axis running from $-2$ to $2$.

> **Worked example 4.6: one step of three streaming algorithms**
>
> *Sign algorithm.* Current weights $w = (1, 0)$; new sample $x = (2, -1)$, $y = 1$; step $\alpha = 0.25$. The prediction error is $w^Tx - y = 2 - 1 = 1 > 0$, so $w^+ = (1, 0) - 0.25(2, -1) = (0.5, 0.25)$. The new error on the same sample is $0.5(2) + 0.25(-1) - 1 = -0.25$: the sign algorithm moves a fixed distance $\alpha\|x\|_2$ regardless of how large the error was, and here it overshot slightly.
>
> *LMS.* Same $w$, sample and error $u = 1$, now with $l'(u) = 2u = 2$ and $\alpha = 0.1$: $w^+ = (1, 0) - 0.1 \cdot 2 \cdot (2, -1) = (0.6, 0.2)$, and the new error is $1.2 - 0.2 - 1 = 0$. In general the LMS step changes the error on the current sample from $u$ to $u(1 - 2\alpha\|x\|_2^2)$; here $\|x\|_2^2 = 5$ and $2\alpha\|x\|_2^2 = 1$, which is why the error vanished exactly.
>
> *Support vector machine (see below).* With $\rho = 0.1$, $w = (0.5, -0.5)$, sample $x = (1, 2)$, $y = +1$ and $\alpha = 0.5$: the margin is $y\,w^Tx = 0.5 - 1 = -0.5 < 1$, so the hinge term is active and $\tilde g = -y\,x + \rho w = (-1, -2) + (0.05, -0.05) = (-0.95, -2.05)$. Then $w^+ = (0.5 + 0.475,\ -0.5 + 1.025) = (0.975, 0.525)$, with new margin $0.975 + 1.05 = 2.025$.

### Support vector machines, streaming

Course Exercise 4.2 applies the same idea to classification. Feature-label pairs $(x, y) \in \mathbf{R}^n \times \{-1, 1\}$ come from some distribution, and we predict $\hat y = \operatorname{sign}(w^Tx)$. The prediction is correct when $y\,w^Tx > 0$. Because this condition is unchanged if $w$ is scaled by a positive number, we may ask for the more demanding $y\,w^Tx \ge 1$, a *margin*. A **support vector machine** (SVM) chooses $w$ to minimize

$$
f(w) = \mathbf{E}\big(1 - y\,w^Tx\big)_+ + \frac{\rho}{2}\|w\|_2^2 ,
$$

with a parameter $\rho > 0$. The first term, the **hinge loss**, is zero when the margin is at least $1$ and grows linearly as the margin shrinks or becomes negative; the second is a quadratic regularizer that keeps $w$ small. For one sample, a subgradient is

$$
\tilde g = \begin{cases} -y\,x + \rho w, & y\,w^Tx < 1,\\ \rho w, & y\,w^Tx \ge 1, \end{cases}
$$

because $(1 - y\,w^Tx)_+$ has gradient $-y\,x$ where it is positive and has $0$ as a subgradient where the inner expression is $\le 0$, and the regularizer is differentiable with gradient $\rho w$. By Theorem 4.4 this is a noisy unbiased subgradient of $f$. The resulting method processes one example per step and stores no examples, so the exercise calls it a **streaming algorithm**; the samples are the *training data*. Its convergence can be monitored by Monte Carlo estimates of $f(w) - f^\star$ and of the error probability $\mathbf{Prob}(y\,w^Tx \le 0)$ on a large set of fresh samples, which, as the exercise warns, costs far more than the steps themselves.

> **Warning: the regularizer and assumption 2**
>
> The bound $\mathbf{E}\|\tilde g\|_2^2 \le G^2$ of Theorem 4.1 fails if $\|w\|$ is unbounded, because $\tilde g$ contains $\rho w$. A simple repair (beyond the course): since $f(0) = 1$, the minimizer satisfies $\tfrac{\rho}{2}\|w_{\mathrm{svm}}\|_2^2 \le f(w_{\mathrm{svm}}) \le 1$, so $\|w_{\mathrm{svm}}\|_2 \le \sqrt{2/\rho}$. Projecting onto the ball of that radius after every step does not cut off the solution, and on the ball $\|\tilde g\|_2 \le \|x\|_2 + \sqrt{2\rho}$; assumption 2 then holds whenever $\mathbf{E}\|x\|_2^2$ is finite.

### Log-optimal portfolios from a return oracle

Course Exercise 4.3 concerns investment. Let $r \in \mathbf{R}^n_{++}$ be the random vector of total returns of $n$ assets over one period (each $r_i > 0$; $r_i = 1.05$ means asset $i$ gains $5\%$), and let $x$ be the portfolio, the fractions of wealth in each asset, so $x \succeq 0$ and $\mathbf{1}^Tx = 1$. Wealth is multiplied by $r^Tx$. The **log-optimal portfolio** solves

$$
\begin{aligned}
\text{maximize}\quad & \mathbf{E}\log(r^Tx)\\
\text{subject to}\quad & \mathbf{1}^Tx = 1, \quad x \succeq 0 .
\end{aligned}
$$

The exercise notes (as an aside) that, with rebalancing every period and no transaction costs, this portfolio maximizes the long-term growth rate of wealth. The distribution of $r$ is unknown; we can only call an *oracle* that returns independent samples (from historical data, a simulation, or an assumed model).

To use our method, minimize the convex function $f(x) = \mathbf{E}\big({-\log(r^Tx)}\big)$; $-\log$ is convex and decreasing and $r^Tx$ is linear in $x$, so each $-\log(r^Tx)$ is convex in $x$. Its gradient for one sample is

$$
\tilde g = -\frac{r}{r^Tx},
$$

by the chain rule, and by Theorem 4.4 it is a noisy unbiased (sub)gradient of $f$. On the simplex $r^Tx > 0$ automatically, since $r \succ 0$ and $x$ has nonnegative entries adding up to $1$. The method is then $x^+ = \Pi_\Delta(x - \alpha_k\tilde g)$, where $\Delta = \{x \mid x \succeq 0,\ \mathbf{1}^Tx = 1\}$ is the probability simplex. Note that $-\alpha_k\tilde g = \alpha_kr/(r^Tx)$: the step increases every holding, most for the assets that did best in the sampled period, and the projection then subtracts a common threshold (setting small entries to zero) to return to the simplex.

### Projection onto the simplex

The projection $\Pi_\Delta(v) = \operatorname{argmin}\{\tfrac12\|x - v\|_2^2 \mid x \succeq 0,\ \mathbf{1}^Tx = 1\}$ appears again in Section 4.10, so we derive it carefully. It is a convex problem with linear constraints, so the KKT conditions are necessary and sufficient for optimality. With a multiplier $\theta$ for $\mathbf{1}^Tx = 1$ and multipliers $\mu_i \ge 0$ for $x_i \ge 0$, stationarity of the Lagrangian $\tfrac12\|x - v\|_2^2 + \theta(\mathbf{1}^Tx - 1) - \mu^Tx$ in $x_i$ reads

$$
x_i - v_i + \theta - \mu_i = 0, \qquad \mu_i \ge 0, \qquad \mu_ix_i = 0 .
$$

If $x_i > 0$ then $\mu_i = 0$ and $x_i = v_i - \theta$. If $x_i = 0$ then $\mu_i = \theta - v_i \ge 0$, so $v_i \le \theta$. Both cases are summarized by

$$
x_i = \max(v_i - \theta, 0) = (v_i - \theta)_+ ,
$$

where the threshold $\theta$ is fixed by $\sum_i(v_i - \theta)_+ = 1$. The left side is a continuous function of $\theta$, decreasing strictly wherever it is positive, from $+\infty$ to $0$, so exactly one $\theta$ works. To find it, sort the entries $u_1 \ge u_2 \ge \dots \ge u_n$. If exactly the top $q$ entries exceed $\theta$, then $\sum_{i \le q}(u_i - \theta) = 1$ gives $\theta = (\sum_{i \le q}u_i - 1)/q$. So try $q = 1, 2, \dots$: the correct $q$ is the one for which the resulting $\theta$ satisfies $u_q > \theta \ge u_{q + 1}$ (with $u_{n+1} = -\infty$). The cost is a sort, $O(n\log n)$.

> **Worked example 4.7: a simplex projection and a portfolio step**
>
> *Projection.* Let $v = (1.2, 0.5, -0.4)$, already sorted. Try $q = 1$: $\theta = 1.2 - 1 = 0.2$, but $u_2 = 0.5 > 0.2$, so more than one entry is positive. Try $q = 2$: $\theta = (1.2 + 0.5 - 1)/2 = 0.35$; now $u_2 = 0.5 > 0.35 \ge u_3 = -0.4$. So $\Pi_\Delta(v) = (0.85, 0.15, 0)$. Check: the entries are nonnegative and add to $1$.
>
> *Portfolio step.* Start from the equal-weight portfolio $x = (\tfrac13, \tfrac13, \tfrac13)$, and suppose the oracle returns $r = (1.5, 0.6, 1.0)$: asset 1 gained $50\%$, asset 2 lost $40\%$, asset 3 broke even. Then $r^Tx = 3.1/3 \approx 1.0333$ and $\tilde g = -r/(r^Tx) = -(45/31, 18/31, 30/31) \approx -(1.4516, 0.5806, 0.9677)$. With $\alpha = 1$, $v = x - \tilde g \approx (1.7849, 0.9140, 1.3011)$. Sorting, $u = (1.7849, 1.3011, 0.9140)$. $q = 1$ gives $\theta = 0.7849$, but $u_2 = 1.3011 > 0.7849$, so more than one entry is positive; $q = 2$ gives $\theta = (1.7849 + 1.3011 - 1)/2 \approx 1.0430$, and $1.3011 > 1.0430 \ge 0.9140$. So
>
> The new portfolio is $x^+ = (1.7849 - 1.0430,\ 0,\ 1.3011 - 1.0430) = \big(\tfrac{23}{31}, 0, \tfrac{8}{31}\big) \approx (0.7419, 0, 0.2581)$.
>
> One bad period for asset 2 removed it from the portfolio entirely. With $\alpha_k = 1/k$ later steps are much gentler, and asset 2 can return when it has good periods. This example also shows why the step size matters so much in practice; the exercise itself warns that you may need to experiment with the step sizes to get reasonable convergence.

## 4.9 Large datasets and Monte Carlo methods

### Subsampling a sum

The notes' final section returns to stochastic programming with a finite, very large sample: data pairs $(a_i, b_i)$, $i = 1, \dots, m$, and the objective

$$
f(x) = \frac{1}{m}\sum_{i=1}^m F\big(x; (a_i, b_i)\big),
$$

with each $F(\cdot\,; (a, b))$ convex. This is a stochastic program in which $\omega$ is a uniformly random index $i$, and the "distribution" is the dataset itself. Choose a **batch size** $m_0 \le m$, draw indices $i_1, \dots, i_{m_0}$ uniformly from $\{1, \dots, m\}$ (with or without replacement), and set

$$
\tilde g = \frac{1}{m_0}\sum_{j=1}^{m_0}G_{i_j}, \qquad G_{i_j} \in \partial_xF\big(x; (a_{i_j}, b_{i_j})\big) .
$$

Why is this unbiased, even without replacement? Each individual draw $i_j$, considered by itself, is equally likely to be any of the $m$ indices (by symmetry, also when sampling without replacement). So $\mathbf{E}\,G_{i_j} = \frac1m\sum_{i=1}^mG_i$, which is a subgradient of $f$ by the sum rule (or Theorem 4.4 with a discrete distribution). Averaging over $j$ keeps the mean. The cost is the point: $\tilde g$ costs $m_0$ subgradient evaluations instead of $m$, a saving by the factor $m/m_0$. The notes summarize why this matters: we often only want a moderately accurate solution, and then we can take $m_0 \ll m$ and still get substantial savings.

### How large should the batch be?

Let $\bar g = \frac1m\sum_iG_i$ and suppose the single-sample noise satisfies $\mathbf{E}\|G_i - \bar g\|_2^2 \le \sigma^2$ at every $x$ (here the expectation is over the random index $i$). With replacement, the $m_0$ noise vectors $G_{i_j} - \bar g$ are independent with mean zero, so the cross terms vanish when we expand the squared norm of their average:

$$
\mathbf{E}\Big\|\frac{1}{m_0}\sum_{j=1}^{m_0}(G_{i_j} - \bar g)\Big\|_2^2 = \frac{1}{m_0^2}\sum_{j=1}^{m_0}\mathbf{E}\|G_{i_j} - \bar g\|_2^2 \le \frac{\sigma^2}{m_0} .
$$

By the second-moment identity of Section 4.2, if $\|\bar g\|_2^2 \le G_0^2$ then $\mathbf{E}\|\tilde g\|_2^2 \le G_0^2 + \sigma^2/m_0$. Plug this into the iteration count $k = (RG/\epsilon)^2$ of Section 4.4. Measured in subgradient evaluations, which is $m_0$ per iteration, the work to guarantee accuracy $\epsilon$ is

$$
m_0\cdot\frac{R^2}{\epsilon^2}\Big(G_0^2 + \frac{\sigma^2}{m_0}\Big) = \frac{R^2}{\epsilon^2}\big(m_0G_0^2 + \sigma^2\big) .
$$

This calculation is ours, a direct consequence of Theorem 4.1; it explains the empirical observations in the notes. The total work *increases* with $m_0$. Larger batches buy less noise, but the bound can never fall below the noise-free $(RG_0/\epsilon)^2$ iterations, so once $\sigma^2/m_0$ is small compared with $G_0^2$ extra samples are wasted. By this guarantee, $m_0 = 1$ is the cheapest batch size, and batches with $\sigma^2/m_0 \gg G_0^2$ cost about the same per unit of progress as $m_0 = 1$. That matches the notes' finding in Section 4.6 that $M = 1$ seemed best and $M > 10$ bought little.

Two limitations keep this from being the whole story. It is a worst-case bound: on a particular problem, larger batches can do better than the bound predicts, especially for high accuracy, as the experiment below shows. And it counts evaluations, not time. *Beyond the course:* on parallel hardware such as GPUs, evaluating $m_0 = 100$ subgradients can take about as long as evaluating one, and then per-iteration progress is what matters; this is why machine learning practice uses mini-batches of moderate size.

### The notes' experiment, repeated

The notes' illustration is robust regression. Fix a unit vector $w^\star$, draw $a_i \sim N(0, I)$, and set $b_i = a_i^Tw^\star + \xi_i$ with $\xi_i$ drawn from the **Cauchy distribution**, a bell-shaped distribution with tails so heavy that it has no mean. With the absolute error $F(x; (a, b)) = |a^Tx - b|$, the objective $f(x) = \frac1m\|Ax - b\|_1$ is the mean $\ell_1$ error, a natural choice for heavy-tailed data because a few huge $\xi_i$ cannot dominate it as they would a sum of squares. A subgradient of one term is $a_i\operatorname{sign}(a_i^Tx - b_i)$, costing $O(n)$ operations. The notes use $m = 200$, the projected method $x^{(k+1)} = \Pi(x^{(k)} - \alpha_k\tilde g^{(k)})$ onto the unit $\ell_2$ ball, steps $\alpha_k = \alpha/\sqrt k$ with $\alpha$ tuned for each method, and batch sizes $m_0 = 1$, $10$ and $200$ (the full subgradient), averaging over 50 experiments.

We repeated it with $n = 10$ (data from `default_rng(2)`). The optimal value, computed by linear programming, is $f^\star \approx 1.9546$; in this instance the unconstrained minimizer has norm $0.912$, inside the ball, so it also solves the constrained problem. For each method $\alpha$ was chosen from $\{0.01, 0.02, 0.05, 0.1, 0.2, 0.5, 1\}$ to give the smallest final gap.

<!-- visual:f4-3 -->

The left panel plots the gap $f(x^{(k)}) - f^\star$ of the current iterate, averaged over 50 runs, against the iteration number for 400 iterations. Per iteration, bigger batches win clearly: at $k = 400$ the gaps are about $0.031$ ($m_0 = 1$), $0.0040$ ($m_0 = 10$) and $0.000014$ ($m_0 = 200$). The right panel plots the same gaps against the number of individual subgradient evaluations, up to $20{,}000$ (100 passes over the data). Now the picture changes. To bring the averaged gap below $0.1$, the single-sample method needed $189$ evaluations (less than one pass), $m_0 = 10$ needed $390$ and the full method $600$; below $0.05$, the counts were $506$, $1060$ and $1200$. For high accuracy the full method catches up and passes the others: after 100 passes the gaps are about $0.0014$, $0.0009$ and $0.00011$. What to notice: subsampling buys moderate accuracy at a fraction of the cost, which is the notes' conclusion, while for very high accuracy on a dataset of this modest size the exact subgradient method pulls ahead. The notes' own Figures 8 and 9 show the same per-iteration and per-computation contrast.

## 4.10 Dual averaging: averaging the subgradients instead

### The method

Course Exercises 4.4 and 4.5 introduce an alternative to the (sub)gradient step known as **dual averaging**. The name comes from what it averages: subgradients, which live in the "dual" space of linear functions, rather than points. Let $C \subseteq \mathbf{R}^n$ be closed and convex, let $\alpha_0 \ge \alpha_1 \ge \alpha_2 \ge \dots > 0$ be a nonincreasing sequence of step sizes, and let $f_1, f_2, \dots$ be convex functions (in the stochastic setting, $f_k(x) = F(x, \omega_k)$ for independent samples $\omega_k$). Start from $z^0 = 0$ and repeat, for $k = 1, 2, \dots$:

$$
\begin{aligned}
&\text{choose } g^k \in \partial f_k(x^k), \qquad z^k = \sum_{i=1}^k g^i = z^{k-1} + g^k,\\
&x^{k+1} = \operatorname*{argmin}_{x \in C}\Big\{\langle z^k, x\rangle + \frac{1}{2\alpha_k}\|x - x^0\|_2^2\Big\} .
\end{aligned}
$$

Here $\langle z, x\rangle = z^Tx$ is the inner product, and the exercise uses superscripts $x^k$ (not powers) for iterates. The linear function $\langle z^k, x\rangle$ is the sum of all the linear models of the $f_i$ collected so far (up to constants), a "somewhat global" linear approximation in the exercise's words, and the quadratic term keeps the new point from straying too far from the anchor $x^0$.

Two observations make the method concrete. First, completing the square,

$$
\langle z, x\rangle + \frac{1}{2\alpha}\|x - x^0\|_2^2 = \frac{1}{2\alpha}\|x - (x^0 - \alpha z)\|_2^2 - \frac{\alpha}{2}\|z\|_2^2 + \langle z, x^0\rangle ,
$$

and the last two terms do not depend on $x$, so

$$
x^{k+1} = \Pi_C\big(x^0 - \alpha_kz^k\big) .
$$

Dual averaging projects the anchor point moved by the *accumulated* subgradients. Second, if $C = \mathbf{R}^n$ and $\alpha_k = \alpha$ is constant, there is no projection and $x^{k+1} = x^0 - \alpha z^k = (x^0 - \alpha z^{k-1}) - \alpha g^k = x^k - \alpha g^k$: exactly the subgradient method with constant step. The methods differ only when there are constraints or varying steps. The projected subgradient method projects at every step, $x^{k+1} = \Pi_C(x^k - \alpha_kg^k)$, and so "forgets" whatever the projection cut off; dual averaging keeps the full history $z^k$ and projects only to produce the current point. People sometimes call the second scheme *lazy projection*.

For the analysis we may shift coordinates so that $x^0 = 0$, as the exercise assumes; then $x^{k+1} = \Pi_C(-\alpha_kz^k)$ and, with $z^0 = 0$, $x^1 = \Pi_C(0)$. (The exercise also assumes $0 \in C$; we will see that the proof needs only a weaker fact.)

### Regret

Exercise 4.4 analyses dual averaging in a setting more general than stochastic optimization. The functions $f_1, f_2, \dots$ may be *any* sequence of convex functions, even chosen by an adversary, as long as $f_k$ is revealed only after $x^k$ has been chosen. Performance is measured by the **regret** against a fixed comparator $x^\star \in C$,

$$
\sum_{i=1}^k\big(f_i(x^i) - f_i(x^\star)\big),
$$

the total extra loss compared with the best fixed decision in hindsight. If the regret grows more slowly than $k$, the average extra loss per step goes to zero.

The proof uses a function built from the regularizer. Let

$$
h_k^\ast(z) = \sup_{x \in C}\Big\{z^Tx - \frac{1}{2\alpha_k}\|x\|_2^2\Big\},
$$

the conjugate of $h_k(x) = \frac{1}{2\alpha_k}\|x\|_2^2$ restricted to $C$ (conjugate functions are the subject of the strong-convexity and smoothness duality in Chapter 3; we prove what we need directly).

> **Lemma 4.5 (the conjugate is smooth, and its gradient is the dual averaging point)**
>
> For $\alpha > 0$ let $h^\ast(z) = \sup_{x \in C}\{z^Tx - \frac{1}{2\alpha}\|x\|_2^2\}$. Then $h^\ast$ is differentiable with $\nabla h^\ast(z) = \Pi_C(\alpha z)$, and $\|\nabla h^\ast(z_1) - \nabla h^\ast(z_2)\|_2 \le \alpha\|z_1 - z_2\|_2$. Consequently, for all $y$, $z$, $h^\ast(y) \le h^\ast(z) + \nabla h^\ast(z)^T(y - z) + \frac{\alpha}{2}\|y - z\|_2^2$.

**Proof.** Completing the square, $z^Tx - \frac{1}{2\alpha}\|x\|^2 = \frac{\alpha}{2}\|z\|^2 - \frac{1}{2\alpha}\|x - \alpha z\|^2$. The supremum over $x \in C$ is attained at the point of $C$ nearest $\alpha z$, namely $\Pi_C(\alpha z)$, so

$$
h^\ast(z) = \frac{\alpha}{2}\|z\|_2^2 - \frac{1}{2\alpha}d(\alpha z)^2, \qquad d(y) = \|y - \Pi_C(y)\|_2 .
$$

*The squared distance is differentiable with gradient $2(y - \Pi_C(y))$.* Write $P = \Pi_C$. For any $y$, $y'$: since $P(y) \in C$ and $d(y')$ is the smallest distance from $y'$ to $C$,

$$
d(y')^2 \le \|y' - P(y)\|^2 = d(y)^2 + 2(y - P(y))^T(y' - y) + \|y' - y\|^2 .
$$

Swapping the roles of $y$ and $y'$ gives $d(y)^2 \le d(y')^2 + 2(y' - P(y'))^T(y - y') + \|y - y'\|^2$, that is,

$$
d(y')^2 - d(y)^2 - 2(y - P(y))^T(y' - y) \ge 2\big[(y' - y) - (P(y') - P(y))\big]^T(y' - y) - \|y' - y\|^2 \ge -\|y' - y\|^2 ,
$$

where the last step uses $(P(y') - P(y))^T(y' - y) \le \|P(y') - P(y)\|\,\|y' - y\| \le \|y' - y\|^2$ (Cauchy–Schwarz, and projection onto a convex set is nonexpansive, Chapter 2). Together: $|d(y')^2 - d(y)^2 - 2(y - P(y))^T(y' - y)| \le \|y' - y\|^2$. An error that is quadratic in $\|y' - y\|$ is exactly what differentiability with gradient $2(y - P(y))$ means.

*The gradient of $h^\ast$.* By the chain rule ($y = \alpha z$, so $dy = \alpha\,dz$), $\nabla h^\ast(z) = \alpha z - \frac{1}{2\alpha}\cdot 2(\alpha z - P(\alpha z))\cdot\alpha = P(\alpha z)$. Nonexpansiveness then gives $\|P(\alpha z_1) - P(\alpha z_2)\| \le \alpha\|z_1 - z_2\|$, the Lipschitz bound.

*The quadratic upper bound.* For any function $H$ whose gradient is $L$-Lipschitz, write $H(y) - H(z) = \int_0^1\nabla H(z + t(y - z))^T(y - z)\,dt$ (the fundamental theorem of calculus along the segment). Subtracting $\nabla H(z)^T(y - z)$ and using Cauchy–Schwarz and the Lipschitz bound, the remainder is at most $\int_0^1Lt\|y - z\|^2\,dt = \frac{L}{2}\|y - z\|^2$. Apply this with $H = h^\ast$, $L = \alpha$. ∎

With $\alpha = \alpha_k$, the lemma says $\nabla h_k^\ast(-z^k) = \Pi_C(-\alpha_kz^k) = x^{k+1}$, which is part (b) of the exercise. Now the main result.

> **Theorem 4.6 (regret of dual averaging)**
>
> For any convex functions $f_i$, any nonincreasing positive steps, and any $x^\star \in C$, the regret satisfies $\sum_{i=1}^k\big(f_i(x^i) - f_i(x^\star)\big) \le \sum_{i=1}^k\dfrac{\alpha_{i-1}}{2}\|g^i\|_2^2 + \dfrac{1}{2\alpha_k}\|x^\star\|_2^2$.

**Proof.** We justify each step of the chain in Exercise 4.4(c).

(i) Convexity: $f_i(x^\star) \ge f_i(x^i) + \langle g^i, x^\star - x^i\rangle$, so $f_i(x^i) - f_i(x^\star) \le \langle g^i, x^i - x^\star\rangle$. Summing, and using $\sum_i\langle g^i, x^\star\rangle = \langle z^k, x^\star\rangle$,

$$
\sum_{i=1}^k\big(f_i(x^i) - f_i(x^\star)\big) \le \sum_{i=1}^k\langle g^i, x^i\rangle - \langle z^k, x^\star\rangle = \sum_{i=1}^k\langle g^i, x^i\rangle - \langle z^k, x^\star\rangle - \frac{1}{2\alpha_k}\|x^\star\|^2 + \frac{1}{2\alpha_k}\|x^\star\|^2 .
$$

(ii) Since $x^\star \in C$, the quantity $\langle -z^k, x^\star\rangle - \frac{1}{2\alpha_k}\|x^\star\|^2$ is one of the values over which $h_k^\ast(-z^k)$ takes the supremum, so it is at most $h_k^\ast(-z^k)$. Define

$$
S_k = \sum_{i=1}^k\langle g^i, x^i\rangle + h_k^\ast(-z^k) .
$$

We have shown: regret $\le S_k + \frac{1}{2\alpha_k}\|x^\star\|^2$. It remains to bound $S_k$.

(iii) Since $\alpha_k \le \alpha_{k-1}$, we have $\frac{1}{2\alpha_k}\|x\|^2 \ge \frac{1}{2\alpha_{k-1}}\|x\|^2$ for every $x$, so every candidate value in the supremum defining $h_k^\ast$ is at most the corresponding value for $h_{k-1}^\ast$: $h_k^\ast(-z^k) \le h_{k-1}^\ast(-z^k)$.

(iv) Apply Lemma 4.5 to $h_{k-1}^\ast$ (gradient Lipschitz constant $\alpha_{k-1}$) at the point $-z^{k-1}$, moving to $-z^k = -z^{k-1} - g^k$:

$$
h_{k-1}^\ast(-z^k) \le h_{k-1}^\ast(-z^{k-1}) + \langle\nabla h_{k-1}^\ast(-z^{k-1}), -g^k\rangle + \frac{\alpha_{k-1}}{2}\|g^k\|_2^2 .
$$

(v) By the lemma, $\nabla h_{k-1}^\ast(-z^{k-1}) = x^k$, so the middle term is $-\langle g^k, x^k\rangle$, which cancels the $k$th term of $\sum_{i \le k}\langle g^i, x^i\rangle$. Putting (iii) to (v) together:

$$
S_k \le S_{k-1} + \frac{\alpha_{k-1}}{2}\|g^k\|_2^2 .
$$

Telescoping from $S_0 = h_0^\ast(-z^0) = h_0^\ast(0) = \sup_{x \in C}\{-\frac{1}{2\alpha_0}\|x\|^2\}$ gives $S_k \le S_0 + \sum_{i=1}^k\frac{\alpha_{i-1}}{2}\|g^i\|^2$. Finally $S_0 \le 0$, since every value inside the supremum is $\le 0$; if $0 \in C$, as the exercise assumes, then $S_0 = 0$ exactly (Exercise 4.4(d) asks why). ∎

With $\|g^i\|_2 \le G$, $\|x^\star\|_2 \le R$ and $\alpha_k = \alpha/\sqrt{k + 1}$, the sum $\sum_{i=1}^k\alpha_{i-1} = \alpha\sum_{i=1}^k1/\sqrt i \le 2\alpha\sqrt k$ (compare the sum with $\int_0^k t^{-1/2}\,dt$), so the regret is at most $\alpha G^2\sqrt k + R^2\sqrt{k + 1}/(2\alpha)$, which grows like $\sqrt k$. The average regret per step falls like $1/\sqrt k$, the familiar subgradient rate.

### The stochastic corollary

> **Corollary 4.7 (dual averaging for stochastic optimization, Exercise 4.4(e))**
>
> Let $\omega_1, \omega_2, \dots$ be independent samples, $f_i(x) = F(x, \omega_i)$ with $F$ convex in $x$, $f(x) = \mathbf{E}F(x, \omega)$, and $\bar x^k = \frac1k\sum_{i=1}^kx^i$. Then for every $x^\star \in C$, $\mathbf{E}\,f(\bar x^k) - f(x^\star) \le \dfrac{1}{2k\alpha_k}\|x^\star\|_2^2 + \dfrac1k\sum_{i=1}^k\dfrac{\alpha_{i-1}}{2}\mathbf{E}\|g^i\|_2^2$.

**Proof.** The point $x^i$ is computed from $\omega_1, \dots, \omega_{i-1}$ only, and $\omega_i$ is independent of them. So, conditioning on $x^i$, $\mathbf{E}(f_i(x^i) \mid x^i) = f(x^i)$, and by the tower property $\mathbf{E}f_i(x^i) = \mathbf{E}f(x^i)$; also $\mathbf{E}f_i(x^\star) = f(x^\star)$ since $x^\star$ is fixed. Take expectations in Theorem 4.6 and divide by $k$: $\frac1k\sum_i\mathbf{E}f(x^i) - f(x^\star) \le$ the right-hand side. Convexity gives $f(\bar x^k) \le \frac1k\sum_if(x^i)$. ∎

### Sparsity: where the two methods really differ

Exercise 4.5 compares projected stochastic subgradient descent with stochastic dual averaging on an SVM-type problem over the simplex,

$$
\text{minimize}\quad f(x) = \frac1N\sum_{i=1}^N\max\{1 - a_i^Tx, 0\} \quad\text{subject to}\quad x \in \Delta_n ,
$$

where the simplex constraint is used as a heuristic for finding a sparse $x^\star$, one with many zero entries. The two updates, with one sampled $a_i$ per step and the step sizes of the exercise, are

$$
\text{SGD: } x^{k+1} = \Pi_{\Delta_n}\big(x^k - \alpha_kg^k\big),\ \ \alpha_k = \frac{1}{\sqrt{nk}}; \qquad \text{DA: } x^{k+1} = \Pi_{\Delta_n}\big(-\alpha_kz^k\big),\ \ \alpha_k = \frac{1}{\sqrt k} .
$$

The exercise asks you to plot the gap and the number of nonzero entries and predicts that one method gives far fewer nonzeros. We ran it on an instance of our own (below), and dual averaging is the sparse one. Here is why. Simplex projection sets to zero every entry below the threshold $\theta$. In dual averaging, the vector being projected is $-\alpha_kz^k$, the scaled *sum* of all subgradients so far. A coordinate that is not useful accumulates a consistently worse total in $z^k$, and its entry of $-\alpha_kz^k$ falls further below the threshold as $k$ grows (the sum grows like $k$, the step shrinks only like $1/\sqrt k$, so the spread grows like $\sqrt k$). Once far below, a few noisy samples cannot lift it back. In projected SGD the vector being projected is $x^k - \alpha_kg^k$, a small random perturbation of the current point. A coordinate at zero is pushed up by the next sample that favours it, then pushed back down a few steps later: zeros are constantly made and unmade, and at any moment many coordinates are small but positive.

<!-- visual:f4-4 -->

The figure shows our instance: $n = 50$ features, $N = 1000$ examples generated (with `default_rng(5)`) so that only three features (numbers 3, 17 and 31, counting from 0) carry signal; the optimal solution, found by linear programming, has exactly those three nonzero entries, $f^\star \approx 0.2246$. Both methods start at $x^1 = \Pi_\Delta(0) = \frac1n\mathbf{1}$, use the same sampled example at each step, and run 200 steps; curves are averages over 20 runs. The left panel shows the gap $f(x^k) - f^\star$, the right the number of entries with $|x_j| \ge 10^{-5}$. After 200 steps the SGD iterate has about $26.8$ nonzeros on average and a gap of about $0.43$; dual averaging has about $2.65$ nonzeros and a gap of about $0.085$. What to notice: dual averaging identifies the small support almost immediately (about $2$ nonzeros after only 10 steps) and keeps it, while the SGD iterate becomes *less* sparse as it runs. With these step sizes dual averaging is also much more accurate; with SGD's smaller steps ($\frac{1}{\sqrt{n}} \approx 0.14$ times as large) its progress is slow.

## 4.11 The randomized Kaczmarz method

### Least squares, one equation at a time

Course Exercise 4.6 applies the stochastic method to the least squares problem

$$
\text{minimize}\quad f(x) = \frac{1}{2m}\sum_{i=1}^m\big(b_i - a_i^Tx\big)^2 ,
$$

where $a_1^T, \dots, a_m^T$ are the rows of a data matrix $A \in \mathbf{R}^{m \times n}$. The gradient is $\nabla f(x) = \frac1m\sum_i(a_i^Tx - b_i)a_i$. Pick an index $j$ at random with $\mathbf{Prob}(j = i) = p_i$, where $p_1, \dots, p_m > 0$ add up to $1$, and use

$$
\tilde g = \frac{a_j^Tx - b_j}{m\,p_j}\,a_j .
$$

It is unbiased: $\mathbf{E}\,\tilde g = \sum_ip_i\frac{a_i^Tx - b_i}{m\,p_i}a_i = \frac1m\sum_i(a_i^Tx - b_i)a_i = \nabla f(x)$. The division by $m\,p_j$ is an **importance weight**: rows that are sampled often are scaled down, rows sampled rarely are scaled up, so that on average each row contributes exactly its share. (Oracle B of Worked example 4.1 is the case $p_i = \frac12$, $m = 2$.)

Now make the specific choices of the exercise: sample rows in proportion to their squared lengths, $p_i = \|a_i\|_2^2/\|A\|_F^2$, where $\|A\|_F^2 = \sum_i\|a_i\|_2^2$ is the squared Frobenius norm (the sum of squares of all entries), and use the constant step $\alpha = m/\|A\|_F^2$. Then $\alpha\tilde g = \frac{m}{\|A\|_F^2}\cdot\frac{(a_j^Tx - b_j)\|A\|_F^2}{m\|a_j\|_2^2}a_j$, and the update simplifies to

$$
x^{t+1} = x^t - \frac{a_j^Tx^t - b_j}{\|a_j\|_2^2}\,a_j .
$$

This is the Euclidean projection of $x^t$ onto the hyperplane $\{x \mid a_j^Tx = b_j\}$ (check: $a_j^Tx^{t+1} = a_j^Tx^t - (a_j^Tx^t - b_j) = b_j$, and the move is along the normal $a_j$). Projecting onto the solution set of one randomly chosen equation at a time is the **randomized Kaczmarz method**. It is alternating projection (Chapter 1) with a random order.

### Linear convergence when the system is consistent

> **Theorem 4.8 (randomized Kaczmarz converges linearly)**
>
> Suppose $b = Ax^\star$ for some $x^\star$, and let $e^t = x^t - x^\star$. With the sampling and step above, $e^{t+1} = P_te^t$, where $P_t = I - a_ja_j^T/\|a_j\|_2^2$ is a random symmetric projection matrix with $\mathbf{E}P_t = I - A^TA/\|A\|_F^2$. With $\kappa = \sigma_{\min}(A)^2/\|A\|_F^2$, the error satisfies $\mathbf{E}\,\|e^{t+1}\|_2^2 \le (1 - \kappa)\,\mathbf{E}\,\|e^t\|_2^2$ and hence $\mathbf{E}\,\|e^t\|_2^2 \le (1 - \kappa)^t\|e^0\|_2^2$,
>
> where here $\sigma_{\min}(A)^2$ means the smallest eigenvalue $\lambda_{\min}(A^TA)$. For $m \ge n$ this is the square of the smallest singular value of $A$; for $m < n$ it is $0$ (and the theorem is then vacuous), whereas the smallest of the $m$ nonzero singular values would be the wrong quantity.

**Proof.** *The error recursion.* Because $b_j = a_j^Tx^\star$, the residual is $a_j^Tx^t - b_j = a_j^T(x^t - x^\star) = a_j^Te^t$. Subtract $x^\star$ from both sides of the update:

$$
e^{t+1} = e^t - \frac{a_j^Te^t}{\|a_j\|_2^2}a_j = \Big(I - \frac{a_ja_j^T}{\|a_j\|_2^2}\Big)e^t = P_te^t .
$$

*$P_t$ is a projection.* It is symmetric, and with $u = a_j/\|a_j\|_2$ (a unit vector), $P_t = I - uu^T$ and $P_t^2 = I - 2uu^T + u(u^Tu)u^T = I - uu^T = P_t$. So $P_t^TP_t = P_t^2 = P_t$: it projects onto the subspace orthogonal to $a_j$.

*Its expectation.* $\mathbf{E}P_t = I - \sum_ip_i\frac{a_ia_i^T}{\|a_i\|^2} = I - \sum_i\frac{\|a_i\|^2}{\|A\|_F^2}\cdot\frac{a_ia_i^T}{\|a_i\|^2} = I - \frac{1}{\|A\|_F^2}\sum_ia_ia_i^T = I - \frac{A^TA}{\|A\|_F^2}$, using $\sum_ia_ia_i^T = A^TA$.

*One step in expectation.* Given $e^t$, $\|e^{t+1}\|^2 = e^{tT}P_t^TP_te^t = e^{tT}P_te^t$, so

$$
\mathbf{E}\big(\|e^{t+1}\|_2^2 \mid e^t\big) = e^{tT}(\mathbf{E}P_t)e^t = \|e^t\|_2^2 - \frac{e^{tT}A^TAe^t}{\|A\|_F^2} \le \Big(1 - \frac{\sigma_{\min}(A)^2}{\|A\|_F^2}\Big)\|e^t\|_2^2 ,
$$

using $e^TA^TAe = \|Ae\|_2^2 \ge \sigma_{\min}(A)^2\|e\|_2^2$, the defining property of the smallest singular value. Take full expectations (tower property) and apply the inequality $t$ times. ∎

Write $\kappa = \sigma_{\min}(A)^2/\|A\|_F^2$. Since $\|A\|_F^2 = \sum_i\sigma_i(A)^2 \ge n\,\sigma_{\min}(A)^2$, we have $\kappa \le 1/n$: each step can remove at most about a $1/n$ fraction of the expected squared error, which is natural since each step uses one equation. If $A$ does not have full column rank then $\sigma_{\min}(A) = 0$ and the theorem says nothing (the solution is then not unique).

From $x^0 = 0$, $\|e^0\|_2^2 = \|x^\star\|_2^2$, so to guarantee $\mathbf{E}\|x^t - x^\star\|_2^2 \le \epsilon$ it suffices that $(1 - \kappa)^t\|x^\star\|_2^2 \le \epsilon$, i.e.

$$
t \ge \frac{\log(\|x^\star\|_2^2/\epsilon)}{-\log(1 - \kappa)}, \qquad\text{and since } -\log(1 - \kappa) \ge \kappa,\ \ t \ge \frac{\|A\|_F^2}{\sigma_{\min}(A)^2}\log\frac{\|x^\star\|_2^2}{\epsilon}\ \text{ suffices.}
$$

Each step costs $O(n)$ multiplications (one inner product and one vector update; sampling an index costs $O(\log m)$ comparisons with precomputed cumulative probabilities), so the total is $O\big(n\,\frac{\|A\|_F^2}{\sigma_{\min}(A)^2}\log\frac{\|x^\star\|_2^2}{\epsilon}\big)$ multiplications, independent of $m$ apart from the condition number.

### Why is this so much faster than Theorem 4.1?

The general theory gives an error that falls like $1/\sqrt k$; here it falls geometrically. The difference is that the system is consistent: $x^\star$ solves *every* equation, so at $x = x^\star$ every sampled gradient $\tilde g$ is exactly zero. The noise vanishes at the solution, and the step size never has to shrink to suppress it. In Theorem 4.1, by contrast, the noise variance stays positive at $x^\star$, and only a shrinking step can average it out. If $b$ is not exactly in the range of $A$, randomized Kaczmarz with constant step no longer converges to the least squares solution; it hovers in a neighbourhood whose size depends on the residuals.

> **Worked example 4.8: Kaczmarz on three equations in two unknowns**
>
> Let $A = \begin{bmatrix} 1 & 0\\ 1 & 1\\ 1 & -1\end{bmatrix}$ and $x^\star = (1, 2)$, so $b = Ax^\star = (1, 3, -1)$. The squared row norms are $1$, $2$, $2$, so $\|A\|_F^2 = 5$ and the sampling probabilities are $(0.2, 0.4, 0.4)$. Here $A^TA = \begin{bmatrix} 3 & 0\\ 0 & 2\end{bmatrix}$, so $\sigma_{\min}(A)^2 = 2$, $\kappa = 2/5$, and the guaranteed contraction factor is $1 - \kappa = 0.6$ per step.
>
> Start at $x^0 = 0$, so $e^0 = (-1, -2)$ and $\|e^0\|^2 = 5$. Suppose row 2 is drawn: the residual is $a_2^Tx^0 - b_2 = -3$, so $x^1 = 0 + \frac32(1, 1) = (1.5, 1.5)$, with $\|e^1\|^2 = 0.5^2 + 0.5^2 = 0.5$. Suppose row 3 is drawn next: the residual is $1.5 - 1.5 + 1 = 1$, so $x^2 = (1.5, 1.5) - \frac12(1, -1) = (1, 2) = x^\star$, exactly. (Rows 2 and 3 are orthogonal, so projecting onto the two lines in turn lands on their intersection.)
>
> In expectation over the first draw: row 1 gives $x^1 = (1, 0)$ and $\|e^1\|^2 = 4$; row 2 gives $0.5$; row 3 has residual $0 - (-1) = 1$, so $x^1 = -\frac12(1, -1) = (-0.5, 0.5)$ and $\|e^1\|^2 = 1.5^2 + 1.5^2 = 4.5$. So $\mathbf{E}\|e^1\|^2 = 0.2(4) + 0.4(0.5) + 0.4(4.5) = 2.8$, below the guarantee $0.6 \times 5 = 3$. The exact value from the proof is $\|e^0\|^2 - \|Ae^0\|^2/\|A\|_F^2 = 5 - (1 + 9 + 1)/5 = 2.8$, matching.
>
> To guarantee $\mathbf{E}\|x^t - x^\star\|^2 \le 10^{-5}$ from $x^0 = 0$: $t \ge \log(5 \times 10^5)/\log(1/0.6) \approx 13.122/0.5108 \approx 25.69$, so $26$ steps; the simpler sufficient condition gives $t \ge 2.5 \times 13.122 \approx 32.8$, so $33$ steps.

The interactive lets you watch this. The three lines $a_i^Tx = b_i$ meet at $x^\star$; each step drops the current point perpendicularly onto one randomly chosen line. Drag the starting point, change the sampling rule, and tilt the third row to see how the contraction factor $1 - \kappa$ depends on the geometry: nearly parallel lines make $\sigma_{\min}(A)$ small and the zig-zag between them slow, while mutually orthogonal lines give fast convergence.

<!-- visual:i4-2 -->

## 4.12 Exercises

1. **(Concept)** For $f(x) = |x|$ on $\mathbf{R}$, decide which oracles are noisy unbiased subgradients at every $x$, and for those that are, compute $\mathbf{E}\,\tilde g^2$ at $x \ne 0$. (a) $\tilde g = 3\operatorname{sign}(x)B$, where $B = 1$ with probability $\tfrac13$ and $B = 0$ otherwise. (b) $\tilde g = \operatorname{sign}(x + u)$ with $u$ uniform on $[-1, 1]$. (c) $\tilde g = \operatorname{sign}(x) + v$ with $v \sim N(0, 4)$. (d) At $x = 0$ only: $\tilde g = 5$ or $-5$ with probability $\tfrac12$ each.
2. **(Computation)** Let $f(x) = \max(-x, 2x)$, with the oracle $\tilde g = g + v$, where $g = 2$ for $x > 0$, $g = -1$ for $x < 0$, $g = 0$ at $x = 0$, and $v = \pm 1$. Run the stochastic subgradient method from $x^{(1)} = 1.5$ with $\alpha_k = 1/k$ for six steps, with noise $v^{(1)}, \dots, v^{(6)} = -1, +1, -1, +1, -1, +1$. Tabulate $x^{(k)}$, $f(x^{(k)})$ and $f_{\mathrm{best}}^{(k)}$ for $k = 1, \dots, 7$. Is the oracle unbiased at $x = 0$? Find a valid $G^2$ and evaluate the bound of Theorem 4.1 at $k = 6$ with $R = 1.5$.
3. **(Computation)** Suppose $R = 2$, true subgradients satisfy $\|g\|_2^2 \le 3$, and the noise has $\mathbf{E}\|v\|_2^2 \le 1$. (a) Give $G$. (b) Evaluate the bound of Theorem 4.1 at $k = 100$ for $\alpha_k = 0.5/k$. (c) For a budget of $k = 10^4$ iterations, give the best constant step and its guarantee. (d) How many iterations guarantee $\epsilon = 0.01$ with and without the noise?
4. **(Proof)** Let $\tilde g = g + v$ with $\mathbf{E}(v \mid x) = 0$ and $g \in \partial f(x)$ a function of $x$. (a) Prove $\mathbf{E}(\|\tilde g\|_2^2 \mid x) = \|g\|_2^2 + \mathbf{E}(\|v\|_2^2 \mid x)$. (b) Deduce that $\mathbf{E}\|\tilde g\|_2^2 \ge \|\mathbf{E}\tilde g\|_2^2$ for a fixed $x$, so noise can never make $G$ smaller. (c) If $\|g\|_2 \le G_0$ and $v$ has independent entries with mean $0$ and variance $\sigma^2$, show $G^2 = G_0^2 + n\sigma^2$ is valid.
5. **(Proof)** With a constant step $\alpha_i = \alpha$, show that the uniform average $\bar x^{(k)} = \frac1k\sum_{i=1}^kx^{(i)}$ satisfies $\mathbf{E}f(\bar x^{(k)}) - f^\star \le \frac{R^2}{2k\alpha} + \frac{G^2\alpha}{2}$. Evaluate the tuned guarantee for the data of Worked example 4.3 ($R = 2.5$, $G^2 = 7$) with $k = 10^4$, and give the step.
6. **(Concept)** (a) Give random variables $X$, $Y$ with $\mathbf{E}\min(X, Y) < \min(\mathbf{E}X, \mathbf{E}Y)$. (b) Suppose $\mathbf{E}f_{\mathrm{best}}^{(k)} - f^\star \le 0.04$. Bound $\mathbf{Prob}(f_{\mathrm{best}}^{(k)} - f^\star \ge 0.2)$. (c) Why does the argument need $f_{\mathrm{best}}^{(k)} - f^\star \ge 0$?
7. **(Application)** A newsvendor orders $x \ge 0$ papers at cost $1$ each and sells $\min(x, w)$ of them at price $3$, where demand $w$ is $10$, $20$ or $40$ with probabilities $0.3$, $0.5$, $0.2$. The cost is $F(x, w) = x - 3\min(x, w)$. (a) Show $F$ is convex in $x$ and in $w$. (b) Find $x^\star$ and $f^\star$ for $f(x) = \mathbf{E}F(x, w)$. (c) Solve the certainty equivalent problem and check Proposition 4.3. (d) What is the true expected cost of the certainty equivalent order? (e) Give the noisy subgradient from a single demand sample, and check that its mean at $x = 15$ is $f'(15)$.
8. **(Computation)** Let $w$ be uniform on $[0, 4]$ and $f(x) = \mathbf{E}|x - w|$. (a) Find $f(x)$ for $0 \le x \le 4$, and $x^\star$, $f^\star$. (b) At $x = 1$, find $f(1)$, $f'(1)$ and the variance of the single-sample subgradient $\operatorname{sign}(x - w)$. (c) How many samples $M$ make the standard deviation of the averaged subgradient at most $0.05$?
9. **(Computation)** (Adapted from Exercise 4.1.) Minimize $\mathbf{E}\max(b - Ax)_+$ subject to $\|x\|_\infty \le 1$, with $\mathbf{E}A = \begin{bmatrix} 1 & 0 & 0\\ 1 & 1/2 & 0\\ 1 & 1 & 1/2\end{bmatrix}$ and $\mathbf{E}b = (0.9, 1, 0.9)$. (a) What is a noisy unbiased subgradient for this sign convention? (b) Take two steps from $x^{(1)} = 0$ with $\alpha_k = 1/k$ when the samples are $A = \mathbf{E}A$ both times and $b = (0.95, 1.05, 0.85)$, then $b = (1.0, 0.95, 1.0)$. (c) The maximum-margin heuristic minimizes $\max(\mathbf{E}b - \mathbf{E}A\,x)$ over the box. Find its optimal value and all its minimizers. What does your answer say about the heuristic?
10. **(Computation)** Train an SVM with $\rho = 0.5$ and $\alpha_k = 1/(\rho k)$ from $w^{(1)} = 0$, with samples $(x, y) = ((1, 1), +1)$ then $((1, -2), -1)$. (a) Compute $w^{(2)}$ and $w^{(3)}$. (b) Show that with this step rule $w^{(k+1)} = (1 - \frac1k)w^{(k)} + \frac{1}{\rho k}\,y\,x\,\mathbf{1}\{y\,w^{(k)T}x < 1\}$.
11. **(Proof)** (a) Prove that $l'(w^Tx - y)\,x$ is a noisy unbiased subgradient of $J(w) = \mathbf{E}\,l(w^Tx - y)$ when $(x, y)$ is a fresh sample. (b) For $l(u) = u^2$, show that the expected LMS direction is $2(\Sigma_{xx}w - \sigma_{xy})$, where $\Sigma_{xx} = \mathbf{E}xx^T$ and $\sigma_{xy} = \mathbf{E}\,x\,y$, and conclude that the minimizers of $J$ satisfy $\Sigma_{xx}w = \sigma_{xy}$.
12. **(Computation)** Take one log-optimal portfolio step from $x = (0.5, 0.3, 0.2)$ with sampled return $r = (0.8, 1.3, 1.1)$ and $\alpha = 0.5$. Then prove: if no entry of $x - \alpha\tilde g$ is cut to zero by the projection, the projected step equals $x - \alpha(\tilde g - \bar g\mathbf{1})$, where $\bar g$ is the mean of the entries of $\tilde g$.
13. **(Computation)** Compute $\Pi_\Delta(v)$ for $v = (0.5, 1.4, -0.3, 0.9)$, showing the threshold search, and verify the KKT conditions.
14. **(Proof and computation)** (a) Show $h_0^\ast(0) = 0$ when $0 \in C$, and compute $h_0^\ast(0)$ for $C = \Delta_n$. (b) On $C = [-1, 1] \subset \mathbf{R}$ with $x^0 = 0$, constant $\alpha_k = 1$ and losses $f_k(x) = |x - c_k|$ with $c = (2, 2, -1)$, run three steps of dual averaging and of projected subgradient descent, with $g^k = \operatorname{sign}(x^k - c_k)$. (c) Compute the regret of dual averaging against $x^\star = 1$ and compare with Theorem 4.6.
15. **(Proof)** Randomized Kaczmarz with *uniform* sampling: draw $j$ with probability $1/m$ and project onto $\{x \mid a_j^Tx = b_j\}$. Let $u_i = a_i/\|a_i\|_2$ and $U$ the matrix with rows $u_i^T$. (a) Show $\mathbf{E}\|e^{t+1}\|_2^2 \le (1 - \lambda_{\min}(U^TU)/m)\,\mathbf{E}\|e^t\|_2^2$. (b) Compute the factor for the matrix of Worked example 4.8 and compare with $0.6$. (c) Of which least squares objective is the expected step a gradient step?
16. **(Computation)** (Adapted from Exercise 4.6.) For $A = \begin{bmatrix} 2 & 0\\ 0 & 1\\ 1 & 1\end{bmatrix}$ and $x^\star = (1, -1)$, compute $b$, the sampling probabilities, $\|A\|_F^2$, $\sigma_{\min}(A)^2$ and the contraction factor of Theorem 4.8. How many iterations from $x^0 = 0$ guarantee $\mathbf{E}\|x^t - x^\star\|_2^2 \le 10^{-5}$, by the exact and by the simplified formula? What is the cost in multiplications, in $O$ notation?
17. **(Application)** A dataset objective has $\|\bar g\|_2^2 \le G_0^2 = 4$ and single-sample noise $\sigma^2 = 36$; take $R = 1$ and target $\epsilon = 0.01$. Using the bound $k = (RG/\epsilon)^2$ with $G^2 = G_0^2 + \sigma^2/m_0$: (a) give the iterations and subgradient evaluations for $m_0 = 1$, $10$, $100$; (b) which batch size is best if cost is proportional to evaluations, and which if a batch of up to $100$ costs the same time as one evaluation? (c) Beyond which $m_0$ does the noise term fall below the signal term $G_0^2$?

### Solutions

> **Solution 4.1**
>
> (a) Unbiased: $\mathbf{E}\tilde g = 3\operatorname{sign}(x)\cdot\tfrac13 = \operatorname{sign}(x) \in \partial f(x)$ for every $x$ (at $x = 0$ it is $0 \in [-1, 1]$). At $x \ne 0$, $\mathbf{E}\tilde g^2 = 9\cdot\tfrac13 = 3$.
>
> (b) Biased in general. For $0 < x < 1$, $\mathbf{Prob}(x + u > 0) = \mathbf{Prob}(u > -x) = (1 + x)/2$, so $\mathbf{E}\tilde g = \frac{1 + x}{2} - \frac{1 - x}{2} = x \ne 1$. For example at $x = 0.5$ the mean is $0.5 \notin \{1\}$. (It is unbiased for $|x| \ge 1$ and at $x = 0$, but the definition must hold at every point the algorithm may visit.) This oracle is in fact the exact derivative of a smoothed version of $|x|$, a different function.
>
> (c) Unbiased: $\mathbf{E}v = 0$. By Section 4.2, $\mathbf{E}\tilde g^2 = 1 + 4 = 5$.
>
> (d) Unbiased at $0$: $\mathbf{E}\tilde g = 0 \in [-1, 1] = \partial f(0)$, even though neither possible value $\pm 5$ is a subgradient. $\mathbf{E}\tilde g^2 = 25$.

> **Solution 4.2**
>
> | $k$ | $x^{(k)}$ | $f(x^{(k)})$ | $g$ | $v$ | $\tilde g$ | $f_{\mathrm{best}}^{(k)}$ |
> |---|---|---|---|---|---|---|
> | 1 | 1.5 | 3 | 2 | -1 | 1 | 3 |
> | 2 | 0.5 | 1 | 2 | +1 | 3 | 1 |
> | 3 | -1 | 1 | -1 | -1 | -2 | 1 |
> | 4 | -1/3 | 1/3 | -1 | +1 | 0 | 1/3 |
> | 5 | -1/3 | 1/3 | -1 | -1 | -2 | 1/3 |
> | 6 | 1/15 | 2/15 | 2 | +1 | 3 | 2/15 |
> | 7 | -13/30 | 13/30 | | | | 2/15 |
>
> The updates: $x^{(2)} = 1.5 - 1 = 0.5$; $x^{(3)} = 0.5 - 3/2 = -1$; $x^{(4)} = -1 + 2/3 = -1/3$; $x^{(5)} = -1/3 - 0/4$; $x^{(6)} = -1/3 + 2/5 = 1/15$; $x^{(7)} = 1/15 - 3/6 = -13/30$. So $f_{\mathrm{best}}^{(7)} = 2/15 \approx 0.1333$.
>
> At $x = 0$, $\partial f(0) = [-1, 2]$ and $\mathbf{E}\tilde g = 0 + \mathbf{E}v = 0 \in [-1, 2]$: unbiased. Everywhere $\mathbf{E}\tilde g^2 = g^2 + 1 \le 4 + 1$, so $G^2 = 5$ works. At $k = 6$: $\sum_{i \le 6}1/i = 2.45$ and $\sum_{i \le 6}1/i^2 \approx 1.4914$, so the bound is $(2.25 + 5 \times 1.4914)/(2 \times 2.45) \approx 9.7069/4.9 \approx 1.9810$. The run's actual gap $2/15$ is far smaller.

> **Solution 4.3**
>
> (a) $G^2 = 3 + 1 = 4$, so $G = 2$.
>
> (b) $\sum_{i \le 100}\alpha_i = 0.5H_{100} \approx 0.5 \times 5.18738 = 2.59369$ and $\sum\alpha_i^2 = 0.25\sum_{i \le 100}1/i^2 \approx 0.25 \times 1.63498 = 0.40875$. The bound is $(4 + 4 \times 0.40875)/(2 \times 2.59369) \approx 5.6350/5.1874 \approx 1.0863$.
>
> (c) $\alpha = R/(G\sqrt k) = 2/(2 \times 100) = 0.01$, guarantee $RG/\sqrt k = 4/100 = 0.04$.
>
> (d) With noise $k = (RG/\epsilon)^2 = (4/0.01)^2 = 160{,}000$. Without noise $G_0^2 = 3$ and $k = R^2G_0^2/\epsilon^2 = 12/10^{-4} = 120{,}000$. The ratio is $4/3 = 1 + 1/3$.

> **Solution 4.4**
>
> (a) $\|\tilde g\|^2 = \|g\|^2 + 2g^Tv + \|v\|^2$. Given $x$, $g$ is fixed, so $\mathbf{E}(g^Tv \mid x) = g^T\mathbf{E}(v \mid x) = 0$. Taking conditional expectations gives the identity.
>
> (b) For fixed $x$, $\mathbf{E}\tilde g = g$, and (a) gives $\mathbf{E}\|\tilde g\|^2 = \|g\|^2 + \mathbf{E}\|v\|^2 \ge \|g\|^2 = \|\mathbf{E}\tilde g\|^2$. Any $G$ valid for the noisy oracle is at least as large as the true subgradient norms, so noise can only increase $G$.
>
> (c) $\mathbf{E}\|v\|^2 = \sum_{i=1}^n\mathbf{E}v_i^2 = \sum_i(\mathbf{var}\,v_i + (\mathbf{E}v_i)^2) = n\sigma^2$. Then $\mathbf{E}\|\tilde g\|^2 = \|g\|^2 + n\sigma^2 \le G_0^2 + n\sigma^2$ at every $x$; the tower property extends it to the unconditional expectation.

> **Solution 4.5**
>
> With $\alpha_i = \alpha$ the weights of Corollary 4.2 are all $1/k$, so $\bar x^{(k)}$ is the uniform average and the corollary gives $\mathbf{E}f(\bar x^{(k)}) - f^\star \le \frac{R^2 + G^2k\alpha^2}{2k\alpha} = \frac{R^2}{2k\alpha} + \frac{G^2\alpha}{2}$. Directly: by convexity $f(\bar x^{(k)}) \le \frac1k\sum_if(x^{(i)})$; Step 4 of Theorem 4.1 with $\alpha_i = \alpha$ gives $2\alpha\sum_i(\mathbf{E}f(x^{(i)}) - f^\star) \le R^2 + G^2k\alpha^2$; divide by $2\alpha k$.
>
> Minimizing over $\alpha$ as in Section 4.4: $\alpha = R/(G\sqrt k) = 2.5/(\sqrt7 \times 100) \approx 0.009449$ and guarantee $RG/\sqrt k = 2.5\sqrt7/100 \approx 0.066144$. Unlike $f_{\mathrm{best}}$, this needs no evaluations of $f$.

> **Solution 4.6**
>
> (a) Let $X = 0$ or $2$ with probability $\tfrac12$ each and $Y = 2 - X$. Then $\min(X, Y) = 0$ always, so $\mathbf{E}\min(X, Y) = 0$, while $\mathbf{E}X = \mathbf{E}Y = 1$ and $\min(\mathbf{E}X, \mathbf{E}Y) = 1$.
>
> (b) Markov: $\mathbf{Prob}(f_{\mathrm{best}}^{(k)} - f^\star \ge 0.2) \le 0.04/0.2 = 0.2$.
>
> (c) Markov's inequality rests on $Y \ge \epsilon\,\mathbf{1}\{Y \ge \epsilon\}$, which fails if $Y$ can be negative (a negative value would sit below $0 = \epsilon\cdot 0$ when $Y < \epsilon$). Here $f_{\mathrm{best}}^{(k)} \ge f^\star$ because $f^\star$ is the minimum of $f$.

> **Solution 4.7**
>
> (a) $F(x, w) = x + 3\max(-x, -w)$. For fixed $w$, $\max(-x, -w)$ is a maximum of affine functions of $x$, hence convex; the same expression is a maximum of affine functions of $w$ for fixed $x$. So $F$ is convex in each argument.
>
> (b) $f(x) = x - 3\,\mathbf{E}\min(x, w)$. The slope of $\mathbf{E}\min(x, w)$ at a non-breakpoint $x$ is $\mathbf{Prob}(w > x)$. So $f'(x) = 1 - 3\,\mathbf{Prob}(w > x)$: $1 - 3 = -2$ on $(0, 10)$, $1 - 3(0.7) = -1.1$ on $(10, 20)$, $1 - 3(0.2) = 0.4$ on $(20, 40)$, and $1$ beyond $40$. The slope changes sign at $20$, so $x^\star = 20$ and $f^\star = 20 - 3(0.3 \cdot 10 + 0.7 \cdot 20) = 20 - 51 = -31$ (a profit of $31$).
>
> (c) $\mathbf{E}w = 3 + 10 + 8 = 21$. The certainty equivalent minimizes $x - 3\min(x, 21)$, whose slope is $-2$ below $21$ and $1$ above: $x_{\mathrm{ce}} = 21$ with value $21 - 63 = -42$. Proposition 4.3 applies by (a), and indeed $-42 \le -31$.
>
> (d) $f(21) = 21 - 3(0.3 \cdot 10 + 0.5 \cdot 20 + 0.2 \cdot 21) = 21 - 3(17.2) = -30.6$, which is $0.4$ worse than $f^\star = -31$. The certainty equivalent promised a profit of $42$; the real expected profit of its decision is $30.6$.
>
> (e) $G(x, w) = 1 - 3\,\mathbf{1}\{w > x\}$ (for $x \ne w$). At $x = 15$ it equals $1$ when $w = 10$ and $-2$ when $w = 20$ or $40$; the mean is $0.3(1) + 0.7(-2) = -1.1 = f'(15)$.

> **Solution 4.8**
>
> (a) $f(x) = \frac14\int_0^4|x - w|\,dw = \frac14\big(\int_0^x(x - w)\,dw + \int_x^4(w - x)\,dw\big) = \frac14\big(\frac{x^2}{2} + \frac{(4 - x)^2}{2}\big) = \frac{x^2 + (4 - x)^2}{8}$. Its derivative $\frac{2x - 2(4 - x)}{8} = \frac{x}{2} - 1$ vanishes at $x^\star = 2$, the median, with $f^\star = (4 + 4)/8 = 1$.
>
> (b) $f(1) = (1 + 9)/8 = 1.25$ and $f'(1) = -0.5$. Also $\mathbf{E}\operatorname{sign}(1 - w) = \mathbf{Prob}(w < 1) - \mathbf{Prob}(w > 1) = 0.25 - 0.75 = -0.5$, agreeing with Theorem 4.4. The variance is $\mathbf{E}\operatorname{sign}^2 - (-0.5)^2 = 1 - 0.25 = 0.75$.
>
> (c) The average of $M$ samples has variance $0.75/M$; we need $\sqrt{0.75/M} \le 0.05$, i.e. $M \ge 0.75/0.0025 = 300$.

> **Solution 4.9**
>
> (a) For a sample, $\max_i(b_i - a_i^Tx)_+$ has subgradient $-a_j$ when $j$ attains a positive maximum violation $b_j - a_j^Tx > 0$, and $0$ when $b \preceq Ax$. By Theorem 4.4 this is a noisy unbiased subgradient.
>
> (b) Step 1: $b - Ax^{(1)} = b = (0.95, 1.05, 0.85)$, largest at $j = 2$ with value $1.05 > 0$. So $\tilde g = -a_2 = -(1, 0.5, 0)$ and $x^{(2)} = 0 + 1\cdot(1, 0.5, 0) = (1, 0.5, 0)$, inside the box. Step 2: $Ax^{(2)} = (1, 1.25, 1.5)$ and $b - Ax^{(2)} = (0, -0.3, -0.5)$. The maximum violation is $0$, so $\tilde g = 0$ and $x^{(3)} = (1, 0.5, 0)$.
>
> (c) Row 1 of $\mathbf{E}b - \mathbf{E}A\,x$ is $0.9 - x_1 \ge -0.1$ on the box, so the optimal value is at least $-0.1$; at $x = (1, 1, 1)$ the rows are $(-0.1, -0.5, -1.6)$, so it is exactly $-0.1$. The minimizers are the box points with $x_1 = 1$, $1 - 1 - 0.5x_2 \le -0.1$ (that is, $x_2 \ge 0.2$) and $0.9 - 1 - x_2 - 0.5x_3 \le -0.1$ (that is, $x_3 \ge -2x_2$). This is a whole polygon of points in the plane $x_1 = 1$, with vertices $(1, 0.2, -0.4)$, $(1, 0.2, 1)$, $(1, 1, 1)$, $(1, 1, -1)$ and $(1, 0.5, -1)$. The heuristic does not determine a decision: its value is set by row 1 alone, and it is blind to how the margins of rows 2 and 3, which matter under randomness, are chosen. The stochastic objective, by contrast, weighs every row by how often and how badly it is actually violated.

> **Solution 4.10**
>
> (a) $k = 1$: $\alpha_1 = 1/(0.5) = 2$. The margin is $y\,w^{(1)T}x = 0 < 1$, so $\tilde g = -(1, 1) + 0.5 \cdot 0 = (-1, -1)$ and $w^{(2)} = 0 - 2(-1, -1) = (2, 2)$. $k = 2$: $\alpha_2 = 1$. The margin is $-1 \cdot (2 - 4) = 2 \ge 1$, so only the regularizer acts: $\tilde g = 0.5(2, 2) = (1, 1)$ and $w^{(3)} = (2, 2) - (1, 1) = (1, 1)$.
>
> (b) $w^{(k+1)} = w^{(k)} - \frac{1}{\rho k}\big(\rho w^{(k)} - y\,x\,\mathbf{1}\{\cdot\}\big) = (1 - \frac1k)w^{(k)} + \frac{1}{\rho k}y\,x\,\mathbf{1}\{y\,w^{(k)T}x < 1\}$. Check: $k = 1$ gives $0 + 2(1, 1)$, $k = 2$ gives $\frac12(2, 2) + 0$. (This step rule, tuned to the strong convexity $\rho$, is beyond the course; it is the basis of the Pegasos SVM solver.)

> **Solution 4.11**
>
> (a) Fix $(x, y)$ and let $s \in \partial l(w^Tx - y)$. For any $z$, the subgradient inequality for $l$ at the point $w^Tx - y$, evaluated at $z^Tx - y$, gives $l(z^Tx - y) \ge l(w^Tx - y) + s\,(z - w)^Tx$, so $s\,x \in \partial_w\,l(w^Tx - y)$. With $F(w, (x, y)) = l(w^Tx - y)$ and $G = l'(w^Tx - y)\,x$, Theorem 4.4 says $\mathbf{E}\,G \in \partial J(w)$. In the algorithm, the new sample is independent of $w^{(k)}$, so the conditional version holds.
>
> (b) With $l'(u) = 2u$: $\mathbf{E}\big(2(w^Tx - y)x\big) = 2(\mathbf{E}xx^T)w - 2\,\mathbf{E}\,xy = 2(\Sigma_{xx}w - \sigma_{xy})$. Since $J$ is differentiable, this expected direction is $\nabla J(w)$ (also directly: $J(w) = w^T\Sigma_{xx}w - 2\sigma_{xy}^Tw + \mathbf{E}y^2$). A convex differentiable function is minimized exactly where its gradient vanishes, so the minimizers solve $\Sigma_{xx}w = \sigma_{xy}$, the closed-form solution mentioned in the notes.

> **Solution 4.12**
>
> $r^Tx = 0.4 + 0.39 + 0.22 = 1.01$ and $\tilde g = -r/1.01 \approx -(0.79208, 1.28713, 1.08911)$. Then $v = x - 0.5\tilde g \approx (0.89604, 0.94356, 0.74455)$. Try $q = 3$ (all entries positive): $\theta = (2.58416 - 1)/3 \approx 0.52805$, below the smallest entry $0.74455$, so nothing is cut: $x^+ \approx (0.36799, 0.41551, 0.21650)$, which sums to $1$. The weight moved toward asset 2, the best performer in the sample.
>
> Proof of the formula: if all entries of $v = x - \alpha\tilde g$ exceed $\theta$, then $x^+ = v - \theta\mathbf{1}$ with $\mathbf{1}^T(v - \theta\mathbf{1}) = 1$, so $\theta = (\mathbf{1}^Tv - 1)/n$. Because $\mathbf{1}^Tx = 1$, $\mathbf{1}^Tv = 1 - \alpha n\bar g$ and $\theta = -\alpha\bar g$. Hence $x^+ = x - \alpha\tilde g + \alpha\bar g\mathbf{1} = x - \alpha(\tilde g - \bar g\mathbf{1})$: the step uses the subgradient with its average removed, which is its projection onto the subspace $\mathbf{1}^Td = 0$ of directions that keep the budget. Check: $\bar g \approx -1.05611$ and $0.5 - 0.5(-0.79208 + 1.05611) \approx 0.36799$.

> **Solution 4.13**
>
> Sorted: $u = (1.4, 0.9, 0.5, -0.3)$. $q = 1$: $\theta = 0.4$, but $u_2 = 0.9 > 0.4$. $q = 2$: $\theta = (2.3 - 1)/2 = 0.65$, with $u_2 = 0.9 > 0.65 \ge u_3 = 0.5$. So $\theta = 0.65$ and $\Pi_\Delta(v) = (0, 0.75, 0, 0.25)$. (Checking $q = 3$: $\theta = (2.8 - 1)/3 = 0.6 > u_3 = 0.5$, inconsistent.)
>
> KKT: for the positive entries $x_i = v_i - \theta$, so $\mu_i = 0$: $1.4 - 0.65 = 0.75$ and $0.9 - 0.65 = 0.25$. For the zero entries $\mu_i = \theta - v_i \ge 0$: $0.65 - 0.5 = 0.15$ and $0.65 + 0.3 = 0.95$. The entries add to $1$. All conditions hold.

> **Solution 4.14**
>
> (a) $h_0^\ast(0) = \sup_{x \in C}\{-\frac{1}{2\alpha_0}\|x\|^2\} = -\frac{1}{2\alpha_0}\min_{x \in C}\|x\|^2$, which is $0$ when $0 \in C$. On the simplex, $\|x\|^2 \ge (\mathbf{1}^Tx)^2/n = 1/n$ by Cauchy–Schwarz, with equality at $x = \frac1n\mathbf{1}$, so $h_0^\ast(0) = -\frac{1}{2n\alpha_0} < 0$; the regret bound still holds, since the proof only needs $S_0 \le 0$.
>
> (b) Dual averaging: $x^1 = \Pi(0) = 0$. $g^1 = \operatorname{sign}(0 - 2) = -1$, $z^1 = -1$, $x^2 = \Pi(1) = 1$. $g^2 = \operatorname{sign}(1 - 2) = -1$, $z^2 = -2$, $x^3 = \Pi(2) = 1$. $g^3 = \operatorname{sign}(1 + 1) = 1$, $z^3 = -1$, $x^4 = \Pi(1) = 1$.
>
> Projected subgradient: $x^1 = 0$, $x^2 = \Pi(0 + 1) = 1$, $x^3 = \Pi(1 + 1) = 1$, $x^4 = \Pi(1 - 1) = 0$.
>
> The difference at step 4: the projected method lost the "overflow" when $2$ was clipped to $1$, so one contrary gradient pulls it back to $0$; dual averaging remembers $z^3 = -1$ and stays at $1$.
>
> (c) Losses of dual averaging: $f_1(0) = 2$, $f_2(1) = 1$, $f_3(1) = 2$, total $5$; of the comparator: $f_1(1) = 1$, $f_2(1) = 1$, $f_3(1) = 2$, total $4$. Regret $= 1$. Theorem 4.6: $\sum_{i=1}^3\frac{1}{2}(g^i)^2 + \frac{1}{2}(1)^2 = 1.5 + 0.5 = 2 \ge 1$.

> **Solution 4.15**
>
> (a) As in Theorem 4.8, $e^{t+1} = (I - u_ju_j^T)e^t$ and $\|e^{t+1}\|^2 = \|e^t\|^2 - (u_j^Te^t)^2$. With $\mathbf{Prob}(j = i) = 1/m$: $\mathbf{E}(\|e^{t+1}\|^2 \mid e^t) = \|e^t\|^2 - \frac1m\sum_i(u_i^Te^t)^2 = \|e^t\|^2 - \frac1m\|Ue^t\|^2 \le (1 - \lambda_{\min}(U^TU)/m)\|e^t\|^2$. Take expectations.
>
> (b) $u_1 = (1, 0)$, $u_2 = (1, 1)/\sqrt2$, $u_3 = (1, -1)/\sqrt2$, and $U^TU = \sum_iu_iu_i^T = \begin{bmatrix} 1 & 0\\ 0 & 0\end{bmatrix} + \frac12\begin{bmatrix} 1 & 1\\ 1 & 1\end{bmatrix} + \frac12\begin{bmatrix} 1 & -1\\ -1 & 1\end{bmatrix} = \begin{bmatrix} 2 & 0\\ 0 & 1\end{bmatrix}$. So $\lambda_{\min} = 1$ and the factor is $1 - 1/3 \approx 0.6667$, slightly worse than $0.6$ for norm-proportional sampling.
>
> (c) The expected step is $\frac1m\sum_i(u_i^Tx - b_i/\|a_i\|)u_i$, the gradient of $\frac{1}{2m}\sum_i(u_i^Tx - b_i/\|a_i\|)^2$: least squares with every equation scaled to a unit-norm row. When the system is consistent it has the same solution $x^\star$; otherwise the two least squares problems generally differ.

> **Solution 4.16**
>
> $b = Ax^\star = (2, -1, 0)$. Squared row norms $4$, $1$, $2$, so $\|A\|_F^2 = 7$ and $p = (4/7, 1/7, 2/7)$. $A^TA = \begin{bmatrix} 5 & 1\\ 1 & 2\end{bmatrix}$, with eigenvalues $\frac{7 \pm \sqrt{13}}{2}$, so $\sigma_{\min}(A)^2 = \frac{7 - \sqrt{13}}{2} \approx 1.6972$ and $\kappa \approx 1.6972/7 \approx 0.24246$; the factor is $1 - \kappa \approx 0.75754$.
>
> $\|e^0\|^2 = \|x^\star\|^2 = 2$. Exact: $t \ge \log(2 \times 10^5)/(-\log 0.75754) \approx 12.206/0.27768 \approx 43.96$, so $t = 44$. Simplified: $t \ge 12.206/0.24246 \approx 50.34$, so $t = 51$. Each step costs $O(n)$ multiplications, so the total is $O\big(n\frac{\|A\|_F^2}{\sigma_{\min}(A)^2}\log\frac{\|x^\star\|^2}{\epsilon}\big)$.

> **Solution 4.17**
>
> (a) $k = (R/\epsilon)^2(G_0^2 + \sigma^2/m_0) = 10^4(4 + 36/m_0)$. For $m_0 = 1$: $k = 400{,}000$ iterations and $400{,}000$ evaluations. For $m_0 = 10$: $k = 10^4 \times 7.6 = 76{,}000$ iterations and $760{,}000$ evaluations. For $m_0 = 100$: $k = 10^4 \times 4.36 = 43{,}600$ iterations and $4{,}360{,}000$ evaluations.
>
> (b) Per evaluation, $m_0 = 1$ is best, as the formula $(R/\epsilon)^2(m_0G_0^2 + \sigma^2)$ of Section 4.9 predicts. If a batch of up to 100 costs one time unit, the time is the iteration count, and $m_0 = 100$ is best: $43{,}600$ against $400{,}000$ units.
>
> (c) $\sigma^2/m_0 < G_0^2$ when $m_0 > 9$. Beyond about $m_0 = 9$, doubling the batch cuts the guaranteed iteration count by less than a factor of $4/3$ while doubling the evaluations per iteration; as $m_0 \to \infty$ the count approaches the noise-free $40{,}000$.

## 4.13 Summary

The stochastic subgradient method is the subgradient method of Chapter 1 run with a random direction $\tilde g^{(k)}$ that is correct only on average: $\mathbf{E}(\tilde g^{(k)} \mid x^{(k)}) \in \partial f(x^{(k)})$. The convergence proof is the deterministic proof with expectations inserted, and unbiasedness is used in exactly one line, the subgradient inequality. The noise enters the result only through $G^2$, the mean square of the noisy subgradient, which is the true part plus the noise part. With square summable, nonsummable steps, $\mathbf{E}f_{\mathrm{best}}^{(k)} \to f^\star$ and the probability of being $\epsilon$-suboptimal goes to zero; with a tuned constant step the guarantee is $RG/\sqrt k$, so noise multiplies the iteration count by $1 + \sigma_{\mathrm{tot}}^2/G_0^2$.

The method matters because noisy unbiased subgradients are easy to produce. For $f(x) = \mathbf{E}F(x, w)$, the subgradient of $F$ at one random sample is one (Theorem 4.4). That turns stochastic programs, expected-violation design, on-line regression, SVM training, log-optimal investment and huge finite sums into problems the method can attack with one sample per step and almost no memory. Solving the certainty equivalent problem instead gives a lower bound (when the data enter convexly) and often a poor decision.

- Definition: $\tilde g$ is a noisy unbiased subgradient at $x$ if $\mathbf{E}\tilde g \in \partial f(x)$, equivalently $\tilde g = g + v$ with $\mathbf{E}v = 0$; nonlinear post-processing usually breaks unbiasedness.
- Second moments: $\mathbf{E}\|\tilde g\|^2 = \|g\|^2 + \mathbf{E}\|v\|^2$.
- Theorem 4.1: $\mathbf{E}f_{\mathrm{best}}^{(k)} - f^\star \le (R^2 + G^2\sum\alpha_i^2)/(2\sum\alpha_i)$; the weighted average iterate obeys the same bound and needs no function values.
- Stochastic programming: $\mathbf{E}G(x, w) \in \partial\,\mathbf{E}F(x, w)$; any batch size $M \ge 1$ gives an unbiased subgradient; Monte Carlo error falls like $1/\sqrt M$.
- Large datasets: a batch of $m_0$ terms is $m/m_0$ times cheaper; the bound's total work $(R/\epsilon)^2(m_0G_0^2 + \sigma^2)$ favours small batches when cost counts evaluations.
- Dual averaging: $x^{k+1} = \Pi_C(x^0 - \alpha_kz^k)$ with $z^k$ the sum of subgradients; regret at most $\sum\frac{\alpha_{i-1}}{2}\|g^i\|^2 + \frac{\|x^\star\|^2}{2\alpha_k}$; on the simplex it finds sparse solutions.
- Randomized Kaczmarz: sampling rows with probability $\propto\|a_i\|^2$ and projecting onto one equation per step contracts the expected squared error by $1 - \sigma_{\min}(A)^2/\|A\|_F^2$ per step for consistent systems, because the noise vanishes at the solution.

## Sources

Course materials (Stanford EE364b, Convex Optimization II, [course website](https://web.stanford.edu/class/ee364b/)):

- S. Boyd and A. Mutapcic, with additions by J. Duchi, *Stochastic Subgradient Methods*, notes for EE364b, Stanford University, Spring 2017–2018 (dated April 12, 2018): noisy unbiased subgradients and their sources (Section 1); the stochastic subgradient method and $f_{\mathrm{best}}$ (Section 2); convergence in expectation and in probability with the square summable rule, Jensen and Markov steps (Section 3); the piecewise-linear example with noise (Section 4, Figures 1–3); stochastic programming, expected violation, chance constraints, the certainty equivalent bound, noisy subgradients of expected values and Monte Carlo, the expected piecewise-linear example with $x_{\mathrm{ce}}$, $x_{\mathrm{heur}}$, $x_{\mathrm{stoch}}$ and the comparison of $M$ (Section 5, Figures 4–5); minimizing expected maximum violation, on-line learning and adaptive signal processing (LMS, sign algorithm), large datasets and Monte Carlo methods with the robust regression experiment (Section 6, Figures 6–9). Used in Sections 4.1–4.9.
- *EE364b Exercises* (Boyd, Duchi, Pilanci, May 16, 2022), Section 4, Problems 4.1–4.6: minimizing expected maximum violation; SVM training via stochastic subgradient; log-optimal portfolio optimization using a return oracle; a subgradient method using averaged gradients (dual averaging and its regret bound); dual averaging versus gradient descent on the simplex; the stochastic Kaczmarz method for linear systems. Used in Sections 4.7–4.11.
- Exercises 9 and 16 are adapted from Exercises 4.1 and 4.6; Exercises 10, 12 and 15 build on Exercises 4.2, 4.3 and 4.6; Exercise 14 uses the setting of Exercise 4.4. The others are original. Theorem 4.6 and Corollary 4.7 are the results that Exercise 4.4 asks students to prove, with the proofs written here in full.
- All numerical experiments in this chapter (Figures 4.1–4.4 and the instances behind them) are author-built replications or analogues of the experiments in the notes and exercises, with their own random data; the numbers reported for the notes' own experiments are quoted from the notes. The step-size and batch-size cost calculations of Sections 4.4 and 4.9, Corollary 4.2, and the remark on projecting the SVM iterate are derived here from Theorem 4.1 and are marked as such in the text.

Supplementary references (as cited in the notes; not used directly):

- N. Z. Shor, *Nondifferentiable Optimization and Polynomial Problems*, Kluwer, 1998, Section 2.4 (supplementary).
- B. T. Polyak, *Introduction to Optimization*, Optimization Software, 1987, Chapter 5 (supplementary).
- J. R. Birge and F. Louveaux, *Introduction to Stochastic Programming*, Springer, 1997; A. Prékopa, *Stochastic Programming*, Kluwer, 1995; K. Marti, *Stochastic Optimization Methods*, Springer, 2005 (supplementary, general stochastic programming).
