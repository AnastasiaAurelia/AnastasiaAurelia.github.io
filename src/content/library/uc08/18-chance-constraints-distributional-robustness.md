## 18.1 When a constraint may fail, but only rarely

A power-grid operator must keep enough reserve capacity to cover tomorrow's demand. A fund manager wants a portfolio whose return will not fall below a floor. An engineer sizes a beam for loads that are random. In each case the constraint involves data that are not known when the decision is made, and in each case "the constraint must hold for every conceivable value of the data" is the wrong requirement. Demand can in principle spike to any level; Gaussian returns can in principle be arbitrarily bad. Insisting on safety against *every* outcome either makes the problem infeasible or produces absurdly cautious decisions.

Chapter 17 handled uncertain data by choosing an uncertainty set $\mathcal{U}$ and demanding that the constraint hold for all $u \in \mathcal{U}$. This chapter takes the probabilistic view that the EE364b robust-optimization notes adopt in their Section 6 and that the slides "Chance constraints and distributionally robust optimization" develop: the data are a random vector $U$, and we ask that each constraint fail only with small probability. The course writes the problem as

$$
\begin{aligned}
\text{minimize}\quad & f_0(x)\\
\text{subject to}\quad & \mathbf{Prob}\big(f_i(x, U) > 0\big) \le \epsilon, \qquad i = 1, \ldots, m .
\end{aligned}
$$

Here is the notation, symbol by symbol.

- $x \in \mathbf{R}^n$ is the decision variable; $f_0$ is a convex objective.
- $U$ is a random vector (its values $u$ live in some set, usually $\mathbf{R}^k$); its probability distribution may be known exactly, known only partially, or known only through samples.
- $f_i(x, u)$ is a constraint function; throughout we assume it is convex in $x$ for every fixed $u$, so that for each outcome the constraint $f_i(x, u) \le 0$ describes a convex set of $x$.
- $\epsilon \in (0, 1)$ is the tolerated probability of failure; the notes mention values like $0.1$ or $0.01$.
- $\mathbf{Prob}(\cdot)$ is probability, $\mathbf{E}$ is expected value.

A constraint of this form is a **chance constraint** (Chapter 4 met it briefly as a reliability requirement in stochastic programming). The probability $\mathbf{Prob}(f_i(x, U) > 0)$ is the **probability of error** of the decision $x$ for constraint $i$.

The difficulty is that the chance constraint is, in general, not convex, even when every $f_i(x, u)$ is.

> **Worked example 18.1: a chance-constrained set that is not convex**
>
> Let $x \in \mathbf{R}^2$ and let the random vector $U$ take the value $e_1 = (1, 0)$ with probability $\tfrac12$ and $e_2 = (0, 1)$ with probability $\tfrac12$. Take $f(x, u) = u^Tx - 1$, which is linear (hence convex) in $x$ for each $u$. The probability of error is
>
> $\mathbf{Prob}(U^Tx > 1) = \tfrac12\,\mathbf{1}(x_1 > 1) + \tfrac12\,\mathbf{1}(x_2 > 1)$,
>
> where $\mathbf{1}(\text{statement})$ is $1$ if the statement is true and $0$ otherwise. With $\epsilon = \tfrac12$ the chance constraint says that *not both* coordinates exceed 1: the feasible set is $\{x \mid x_1 \le 1\} \cup \{x \mid x_2 \le 1\}$, an L-shaped union of two half-planes.
>
> The points $(3, 0)$ and $(0, 3)$ are feasible (error probability $\tfrac12$ each). Their midpoint $(1.5, 1.5)$ has error probability $\tfrac12 + \tfrac12 = 1 > \tfrac12$, so it is infeasible. A set that contains two points but not their midpoint is not convex.
>
> With $\epsilon = 0.4$ instead, neither coordinate may exceed 1 and the feasible set is the convex quadrant $\{x_1 \le 1, x_2 \le 1\}$. Convexity can appear or disappear as $\epsilon$ changes.

The example shows the mechanism. The chance constraint counts *how many* scenarios are violated, and a count is a step function; unions of convex sets ("violate this scenario or that one") are what you get. So the course's strategy is to replace each chance constraint by something convex that is *at least as strict*.

> **Definition: safe convex approximation**
>
> A convex function $g_i : \mathbf{R}^n \to \mathbf{R}$ is a **safe approximation** of the chance constraint $\mathbf{Prob}(f_i(x, U) > 0) \le \epsilon$ if $g_i(x) \le 0$ implies $\mathbf{Prob}(f_i(x, U) > 0) \le \epsilon$.

A safe approximation may reject some decisions that actually satisfy the chance constraint (it is conservative), but it never accepts one that violates it. Solving the problem with every chance constraint replaced by $g_i(x) \le 0$ gives a convex problem whose solutions are guaranteed feasible for the original problem, and whose optimal value is an upper bound on the true optimal value. The whole chapter is about building good $g_i$: safe, convex, tractable, and as little conservative as possible.

### The first construction: an uncertainty set with high probability

The slides start from the bridge to Chapter 17.

> **Theorem 18.1 (uncertainty sets give safe approximations)**
>
> Let $\mathcal{U}$ be a set with $\mathbf{Prob}(U \in \mathcal{U}) \ge 1 - \epsilon$, and define $g(x) = \sup_{u \in \mathcal{U}} f(x, u)$ (if this supremum is $+\infty$ at some $x$, then $g(x) \le 0$ simply fails there; for bounded $\mathcal{U}$ and continuous $f$ it is finite). Then $g$ is convex, and $g(x) \le 0$ implies $\mathbf{Prob}(f(x, U) > 0) \le \epsilon$.

**Proof.** Convexity: for each fixed $u$, $x \mapsto f(x, u)$ is convex, and a pointwise supremum of convex functions is convex (its epigraph is the intersection of the epigraphs). Safety: suppose $g(x) \le 0$. Whenever the outcome satisfies $U \in \mathcal{U}$ we have $f(x, U) \le \sup_{u \in \mathcal{U}} f(x, u) = g(x) \le 0$. So the event $\{f(x, U) > 0\}$ can only happen when $U \notin \mathcal{U}$, that is, $\{f(x, U) > 0\} \subseteq \{U \notin \mathcal{U}\}$. Probabilities respect inclusion, so $\mathbf{Prob}(f(x, U) > 0) \le \mathbf{Prob}(U \notin \mathcal{U}) \le \epsilon$. ∎

This lets us reuse every robust counterpart of Chapter 17. The notes stress that the set should be as small as possible while still having probability at least $1 - \epsilon$, because a bigger set means a more conservative constraint. The next example shows how much is lost even with a natural choice.

> **Worked example 18.2: a probability-$0.95$ ball for a Gaussian vector**
>
> Let $U \sim \mathcal{N}(\mu, I)$ in $\mathbf{R}^{10}$ (independent coordinates, each with variance 1), and consider the linear chance constraint $\mathbf{Prob}(U^Tx > b) \le 0.05$, that is $f(x, u) = u^Tx - b$.
>
> *The set.* The squared distance $\|U - \mu\|_2^2$ is a sum of 10 squared standard normals, a chi-square variable with 10 degrees of freedom. Its 0.95 quantile is $18.307$, so the ball $\mathcal{U} = \{u \mid \|u - \mu\|_2 \le r\}$ with $r = \sqrt{18.307} = 4.2787$ has probability exactly $0.95$.
>
> *The robust counterpart.* $\sup_{\|u - \mu\|_2 \le r} u^Tx = \mu^Tx + \sup_{\|v\|_2 \le r} v^Tx = \mu^Tx + r\|x\|_2$, by the Cauchy–Schwarz inequality with equality at $v = r x/\|x\|_2$. Theorem 18.1 gives the safe constraint $\mu^Tx + 4.2787\,\|x\|_2 \le b$.
>
> *How safe is it really?* For a fixed $x \ne 0$, $U^Tx$ is a single normal variable with mean $\mu^Tx$ and standard deviation $\|x\|_2$. If the safe constraint holds with equality, $\mathbf{Prob}(U^Tx > b) = \mathbf{Prob}(\mathcal{N}(0, 1) > 4.2787) = 9.4 \times 10^{-6}$. We asked for $0.05$ and got a failure probability more than 5000 times smaller. Section 18.2 shows that the exact condition is $\mu^Tx + 1.6449\,\|x\|_2 \le b$: the ball inflated the safety margin by a factor $4.2787/1.6449 = 2.60$.

The reason is geometric. The ball has to contain $U$ in *every* direction at once, but the constraint only cares about the single direction $x$. In high dimension, a set that captures a random vector with probability $0.95$ is far larger than what any one linear constraint needs. The rest of the chapter avoids this by bounding the probability of error directly.

## 18.2 Value at risk

### Definition

The slides introduce a quantity that turns a probability statement into a statement about a number.

> **Definition: value at risk**
>
> For a random variable $Z$ and $\epsilon \in (0, 1)$, the **value at risk** at level $\epsilon$ is
>
> $\operatorname{VaR}(Z; \epsilon) = \inf\{\gamma \mid \mathbf{Prob}(Z \le \gamma) \ge 1 - \epsilon\} = \inf\{\gamma \mid \mathbf{Prob}(Z > \gamma) \le \epsilon\}$.

In words: $\operatorname{VaR}(Z; \epsilon)$ is the smallest level $\gamma$ that $Z$ stays at or below with probability at least $1 - \epsilon$; equivalently, the smallest $\gamma$ that $Z$ exceeds with probability at most $\epsilon$. It is the $(1 - \epsilon)$-quantile of $Z$. Think of $Z$ as a loss: $\operatorname{VaR}(Z; 0.05)$ is the loss you will not exceed on 95 days out of 100.

The two sets in the definition are the same set, because $\mathbf{Prob}(Z \le \gamma) = 1 - \mathbf{Prob}(Z > \gamma)$, so $\mathbf{Prob}(Z \le \gamma) \ge 1 - \epsilon$ is the same statement as $\mathbf{Prob}(Z > \gamma) \le \epsilon$.

A warning the notes give in a footnote: different books flip $\epsilon$ and $1 - \epsilon$, and in finance one usually works with returns rather than losses and the *lower* quantile. Always check which convention a paper uses. Here $Z$ is something we want to be small (a constraint value $f(x, U)$, a loss), and $\epsilon$ is small.

### VaR and the chance constraint are the same thing

> **Theorem 18.2 (VaR form of a chance constraint)**
>
> For every random variable $Z$, $\operatorname{VaR}(Z; \epsilon) \le 0$ if and only if $\mathbf{Prob}(Z > 0) \le \epsilon$.

**Proof.** Write $F(\gamma) = \mathbf{Prob}(Z \le \gamma)$ for the distribution function of $Z$. It is nondecreasing and *right-continuous*: if $\gamma_k$ decreases to $\gamma$, the events $\{Z \le \gamma_k\}$ shrink to $\{Z \le \gamma\}$ and their probabilities decrease to $F(\gamma)$.

If $\mathbf{Prob}(Z > 0) \le \epsilon$, then $\gamma = 0$ belongs to the set in the definition, so the infimum is at most 0.

Conversely, suppose $v = \operatorname{VaR}(Z; \epsilon) \le 0$. Pick points $\gamma_k$ of the set decreasing to $v$; each has $F(\gamma_k) \ge 1 - \epsilon$, and right-continuity gives $F(v) \ge 1 - \epsilon$. (So the infimum is attained, and $v$ itself is in the set.) Since $F$ is nondecreasing and $0 \ge v$, $F(0) \ge F(v) \ge 1 - \epsilon$, which is $\mathbf{Prob}(Z > 0) \le \epsilon$. ∎

So the chance constraint $\mathbf{Prob}(f(x, U) > 0) \le \epsilon$ is the same as $\operatorname{VaR}(f(x, U); \epsilon) \le 0$. This changes nothing about difficulty, but it focuses attention on a function of $x$, and the question becomes: when is $x \mapsto \operatorname{VaR}(f(x, U); \epsilon)$ convex? The notes' answer is "except in very special cases, it is not."

> **Worked example 18.3: computing VaR, and VaR failing to be convex**
>
> *A discrete loss.* Let $Z$ take the values $-2, -1, 0, 1, 3$ with probabilities $0.3, 0.3, 0.2, 0.15, 0.05$. The exceedance probabilities are $\mathbf{Prob}(Z > \gamma) = 0.7$ for $\gamma \in [-2, -1)$, $0.4$ on $[-1, 0)$, $0.2$ on $[0, 1)$, $0.05$ on $[1, 3)$ and $0$ from 3 on.
>
> For $\epsilon = 0.2$: the smallest $\gamma$ with exceedance at most $0.2$ is $\gamma = 0$, so $\operatorname{VaR}(Z; 0.2) = 0$ and, by Theorem 18.2, $\mathbf{Prob}(Z > 0) \le 0.2$ (indeed it equals $0.2$). For $\epsilon = 0.1$ and for $\epsilon = 0.05$: exceedance on $[0, 1)$ is $0.2$, too large, and on $[1, 3)$ it is $0.05$, so $\operatorname{VaR} = 1$ in both cases. For $\epsilon = 0.04$: even $0.05 > 0.04$, so $\operatorname{VaR}(Z; 0.04) = 3$. VaR jumps between atoms of the distribution.
>
> *Non-convexity.* Let $Z_1, Z_2$ be independent, each equal to 1 with probability $0.04$ and 0 otherwise (think: two loans, each defaulting with probability 4%). At $\epsilon = 0.05$, $\mathbf{Prob}(Z_k > 0) = 0.04 \le 0.05$, so $\operatorname{VaR}(Z_1; 0.05) = \operatorname{VaR}(Z_2; 0.05) = 0$. The sum $Z_1 + Z_2$ is positive with probability $1 - 0.96^2 = 0.0784 > 0.05$, while $\mathbf{Prob}(Z_1 + Z_2 > 1) = 0.04^2 = 0.0016$; so $\operatorname{VaR}(Z_1 + Z_2; 0.05) = 1$. Now take the "portfolio" $\tfrac12 Z_1 + \tfrac12 Z_2$: its VaR is $\tfrac12$, larger than the average $\tfrac12 \cdot 0 + \tfrac12 \cdot 0 = 0$ of the two VaRs. Diversifying *increased* VaR. As a function of the weights $(w_1, w_2) \mapsto \operatorname{VaR}(w_1Z_1 + w_2Z_2; 0.05)$, VaR takes the value 0 at $(1, 0)$ and $(0, 1)$ but $\tfrac12$ at the midpoint: it is not convex.

### The Gaussian exception

There is one important case where the chance constraint is exactly convex: linear constraints with Gaussian data. The slides state it for $U \sim \mathcal{N}(\mu, \Sigma)$, a Gaussian vector with mean $\mu$ and covariance matrix $\Sigma \succeq 0$.

For fixed $x$ and $\gamma$, the number $x^TU - \gamma$ is a linear function of a Gaussian vector, hence Gaussian, with mean $\mu^Tx - \gamma$ and variance $x^T\Sigma x = \|\Sigma^{1/2}x\|_2^2$. Assume $x^T\Sigma x > 0$ and standardize: $Y = (x^TU - \mu^Tx)/\|\Sigma^{1/2}x\|_2$ is standard normal, with distribution function $\Phi$. Then

$$
\mathbf{Prob}(x^TU \le \gamma) = \mathbf{Prob}\Big(Y \le \frac{\gamma - \mu^Tx}{\|\Sigma^{1/2}x\|_2}\Big) = \Phi\Big(\frac{\gamma - \mu^Tx}{\|\Sigma^{1/2}x\|_2}\Big).
$$

(The slide prints the numerator as $\gamma - x^TU$; the mean $\mu^Tx$ is what belongs there.) The chance constraint $\mathbf{Prob}(x^TU > \gamma) \le \epsilon$ asks this to be at least $1 - \epsilon$. Since $\Phi$ is continuous and strictly increasing, we may apply its inverse $\Phi^{-1}$ to both sides without changing the inequality:

$$
\frac{\gamma - \mu^Tx}{\|\Sigma^{1/2}x\|_2} \ge \Phi^{-1}(1 - \epsilon)
\quad\Longleftrightarrow\quad
\gamma \ge \mu^Tx + \Phi^{-1}(1 - \epsilon)\,\|\Sigma^{1/2}x\|_2 .
$$

> **Theorem 18.3 (Gaussian linear chance constraints)**
>
> If $U \sim \mathcal{N}(\mu, \Sigma)$, then $\operatorname{VaR}(U^Tx - \gamma; \epsilon) \le 0$ if and only if $\gamma \ge \mu^Tx + \Phi^{-1}(1 - \epsilon)\,\|\Sigma^{1/2}x\|_2$. For $\epsilon \le \tfrac12$ this is a second-order cone constraint in $(x, \gamma)$, hence convex.

**Proof.** The derivation above covers $x^T\Sigma x > 0$. If $x^T\Sigma x = 0$, then $x^TU = \mu^Tx$ with probability one, the error probability is 0 or 1 according to whether $\mu^Tx \le \gamma$, and the formula reads $\gamma \ge \mu^Tx$: the same answer. For convexity, $\|\Sigma^{1/2}x\|_2$ is a norm of a linear function of $x$, hence convex, and $\Phi^{-1}(1 - \epsilon) \ge 0$ exactly when $1 - \epsilon \ge \tfrac12$, i.e. $\epsilon \le \tfrac12$. A nonnegative multiple of a convex function plus a linear function is convex, and $\{(x, \gamma) \mid \mu^Tx + \kappa\|\Sigma^{1/2}x\|_2 \le \gamma\}$ with $\kappa \ge 0$ is a second-order cone constraint. ∎

When $\epsilon > \tfrac12$ the coefficient $\Phi^{-1}(1 - \epsilon)$ is negative, the norm enters with a minus sign, and the constraint set is generally not convex (Exercise 3 gives a concrete instance). The slides summarize this as "convex iff $\epsilon \le 1/2$". Fortunately, $\epsilon \le \tfrac12$ is the only interesting regime: who would accept failing more often than not?

Notice the structure: mean plus a multiple $\kappa$ of the standard deviation. Every safe approximation in this chapter for linear constraints with independent or Gaussian data will have the same shape, $\mu^Tx + \kappa\,\|(\text{scale})\,x\|_2 \le \gamma$, with different multipliers $\kappa$. The exact Gaussian multiplier $\Phi^{-1}(1 - \epsilon)$ is the benchmark: $1.2816$ for $\epsilon = 0.1$, $1.6449$ for $\epsilon = 0.05$, $2.3263$ for $\epsilon = 0.01$.

> **Worked example 18.4: a two-asset portfolio with a shortfall constraint**
>
> Two assets have independent Gaussian gross returns (wealth multipliers): asset 1 with mean $1.12$ and standard deviation $0.12$, asset 2 with mean $1.04$ and standard deviation $0.05$. Invest the fraction $\theta \in [0, 1]$ in asset 1 and $1 - \theta$ in asset 2. We want the largest level $t$ such that the portfolio return falls below $t$ with probability at most $\epsilon = 0.05$:
>
> maximize $t$ subject to $\mathbf{Prob}(R^Tx < t) \le 0.05$, $x = (\theta, 1 - \theta)$.
>
> *Reduce to Theorem 18.3.* The constraint is a chance constraint for $Z = t - R^Tx$, i.e. $U = -R$. The return $R^Tx$ has mean $m(\theta) = 1.04 + 0.08\theta$ and standard deviation $s(\theta) = \sqrt{a\theta^2 + b(1 - \theta)^2}$ with $a = 0.12^2 = 0.0144$ and $b = 0.05^2 = 0.0025$. Theorem 18.3 turns the constraint into $t \le m(\theta) - \kappa\,s(\theta)$ with $\kappa = \Phi^{-1}(0.95) = 1.6449$. So we maximize the concave function $T(\theta) = 1.04 + 0.08\theta - \kappa\,s(\theta)$.
>
> *Stationarity.* Write $c = 0.08$ and $S = a + b = 0.0169$. Setting $T'(\theta) = 0$ gives $c\,s(\theta) = \kappa(a\theta - b(1 - \theta)) = \kappa(S\theta - b)$. Squaring, $c^2(S\theta^2 - 2b\theta + b) = \kappa^2(S\theta - b)^2$. Collect terms: $S D\theta^2 - 2bD\theta + b(\kappa^2b - c^2) = 0$ with $D = \kappa^2S - c^2$. The quadratic formula, with the discriminant simplified using $S - b = a$, gives $\theta = \big(b \pm c\sqrt{ab/D}\big)/S$; the sign must be $+$ because the right side $\kappa(S\theta - b)$ has to be positive.
>
> *Numbers.* $\kappa^2 = 2.7055$, $D = 2.7055 \times 0.0169 - 0.0064 = 0.03932$, $\sqrt{ab/D} = \sqrt{0.000036/0.03932} = 0.03026$, so $\theta^\star = (0.0025 + 0.08 \times 0.03026)/0.0169 = 0.2912$. At this allocation $m = 1.0633$, $s = 0.0498$, and $t^\star = 1.0633 - 1.6449 \times 0.0498 = 0.9814$.
>
> *Reading.* Put 29.1% in the risky asset; then with probability 95% the portfolio keeps at least 98.14% of its value. The guarantee is exact, because the Gaussian chance constraint was converted without loss. Sanity check: at $\theta = 0$ the guaranteed level is $1.04 - 1.6449 \times 0.05 = 0.9578$, and at $\theta = 1$ it is $1.12 - 1.6449 \times 0.12 = 0.9226$; the optimum $0.9814$ beats both because diversification lowers $s$ faster than it lowers $m$.

The formula is only needed while it lands inside $[0, 1]$. A concave function on an interval is maximized at its stationary point clipped to the interval, so check the right end: $T'(1) = c - \kappa a/\sqrt{a} = c - \kappa\sqrt{a}$, which is $\ge 0$ exactly when $\kappa \le c/\sqrt{a} = 0.08/0.12 = 0.6667$. For such small multipliers (here: $\epsilon \ge 0.2525$) the best allocation is the corner $\theta = 1$, everything in the risky asset; the formula would give $\theta^\star \ge 1$ there, or no real root at all once $D \le 0$, i.e. $\kappa \le c/\sqrt{S} = 0.6154$. The interactive in Section 18.5 lets you watch this.

## 18.3 Safe convex approximations from bounds on the indicator

Outside the Gaussian case we cannot compute the probability of error, let alone use it as a convex constraint. The slides' "sometimes more usable idea" is to bound it from above by something convex.

### Majorizing the indicator

A probability is the expected value of an indicator: $\mathbf{Prob}(Z \ge 0) = \mathbf{E}\,\mathbf{1}(Z \ge 0)$. The indicator $z \mapsto \mathbf{1}(z \ge 0)$ is a step, the worst possible function for optimization. Replace the step by a function that lies above it.

Let $\varphi : \mathbf{R} \to \mathbf{R}$ be nonnegative and nondecreasing with $\varphi(0) \ge 1$. Then $\mathbf{1}(z \ge 0) \le \varphi(z)$ for every $z$: for $z < 0$ the left side is $0 \le \varphi(z)$; for $z \ge 0$ the left side is $1 \le \varphi(0) \le \varphi(z)$. (The slides phrase the hypothesis as "$\varphi$ non-negative, non-decreasing with $\mathbf{1}(z \ge 0) \le \varphi(z)$"; the conditions are the same.)

> **Lemma 18.4 (convex bound on the probability of error)**
>
> If $\mathbf{1}(z \ge 0) \le \varphi(z)$ for all $z$, then for every $\alpha > 0$, $\mathbf{Prob}(Z \ge 0) \le \mathbf{E}\,\varphi(Z/\alpha)$. Consequently $\mathbf{E}\,\varphi(Z/\alpha) \le \epsilon$ implies $\mathbf{Prob}(Z \ge 0) \le \epsilon$.

**Proof.** Dividing by $\alpha > 0$ does not change the sign of a number, so $\mathbf{1}(Z \ge 0) = \mathbf{1}(Z/\alpha \ge 0) \le \varphi(Z/\alpha)$ holds for every outcome. Expectation preserves pointwise inequalities. ∎

The scale $\alpha$ matters a great deal. The bound compares the step with $\varphi$ stretched horizontally by the factor $\alpha$; a well-chosen stretch hugs the step where the distribution of $Z$ has its mass.

If in addition $\varphi$ is convex, then for $Z = f(x, U)$ with $f$ convex in $x$ the bound is a convex function of $x$. The reason is the composition rule: if $f(\cdot, u)$ is convex and $\varphi$ is convex and nondecreasing, then for $x, y$ and $\theta \in [0, 1]$,

$$
\varphi\big(f(\theta x + (1 - \theta)y, u)\big) \le \varphi\big(\theta f(x, u) + (1 - \theta)f(y, u)\big) \le \theta\varphi(f(x, u)) + (1 - \theta)\varphi(f(y, u)),
$$

where the first step uses convexity of $f$ and monotonicity of $\varphi$, the second convexity of $\varphi$. Taking expectations (a nonnegative weighted average) keeps convexity. So for each fixed $\alpha > 0$, $\mathbf{E}\,\varphi(f(x, U)/\alpha) \le \epsilon$ is a convex, safe constraint on $x$.

### Choosing the scale by convex optimization: the perspective

We would like to choose $\alpha$ as well as $x$. But $(x, \alpha) \mapsto \mathbf{E}\,\varphi(f(x, U)/\alpha)$ is not jointly convex in general. The fix in the slides is to multiply the constraint by $\alpha > 0$, which does not change it, and to recognize a perspective.

> **Definition: perspective**
>
> The **perspective** of $h : \mathbf{R}^n \to \mathbf{R}$ is $h_{\rm per}(w, \lambda) = \lambda\,h(w/\lambda)$, defined for $\lambda > 0$.

> **Theorem 18.5 (perspectives preserve convexity)**
>
> If $h$ is convex, its perspective $h_{\rm per}$ is jointly convex in $(w, \lambda)$ on $\mathbf{R}^n \times (0, \infty)$.

**Proof.** Take $(w_1, \lambda_1)$, $(w_2, \lambda_2)$ with $\lambda_1, \lambda_2 > 0$ and $\theta \in [0, 1]$, and put $\lambda = \theta\lambda_1 + (1 - \theta)\lambda_2 > 0$, $w = \theta w_1 + (1 - \theta)w_2$. The key is to write $w/\lambda$ as a convex combination of $w_1/\lambda_1$ and $w_2/\lambda_2$:

$$
\frac{w}{\lambda} = \frac{\theta\lambda_1}{\lambda}\cdot\frac{w_1}{\lambda_1} + \frac{(1 - \theta)\lambda_2}{\lambda}\cdot\frac{w_2}{\lambda_2},
\qquad \frac{\theta\lambda_1}{\lambda} + \frac{(1 - \theta)\lambda_2}{\lambda} = 1 .
$$

The two weights are nonnegative and sum to 1, so convexity of $h$ gives $h(w/\lambda) \le \frac{\theta\lambda_1}{\lambda}h(w_1/\lambda_1) + \frac{(1 - \theta)\lambda_2}{\lambda}h(w_2/\lambda_2)$. Multiply by $\lambda > 0$: $\lambda h(w/\lambda) \le \theta\lambda_1h(w_1/\lambda_1) + (1 - \theta)\lambda_2h(w_2/\lambda_2)$, which is the convexity inequality for $h_{\rm per}$. ∎

Apply this with $h = \varphi$ on $\mathbf{R}$: $(w, \alpha) \mapsto \alpha\varphi(w/\alpha)$ is jointly convex, and it is nondecreasing in $w$ because $\varphi$ is. Substituting $w = f(x, u)$, a convex function of $x$, and repeating the composition argument above (with the pair $(w, \alpha)$ in place of $w$) shows that $(x, \alpha) \mapsto \alpha\varphi(f(x, u)/\alpha)$ is jointly convex. Taking expectations, the constraint

$$
\alpha\,\mathbf{E}\,\varphi\Big(\frac{f(x, U)}{\alpha}\Big) \le \alpha\epsilon
$$

is jointly convex in $(x, \alpha)$ for $\alpha > 0$, and by Lemma 18.4 it guarantees $\mathbf{Prob}(f(x, U) \ge 0) \le \epsilon$. Since we only need *some* good $\alpha$, the course writes the best version as

$$
\inf_{\alpha > 0}\Big\{\alpha\,\mathbf{E}\,\varphi\Big(\frac{f(x, U)}{\alpha}\Big) - \alpha\epsilon\Big\} \le 0 .
$$

The left side is a partial minimization of a jointly convex function over $\alpha$, hence convex in $x$. In practice you do not compute the infimum separately: you keep $\alpha$ as an extra optimization variable, and the solver returns an $\alpha > 0$ that certifies the constraint. (A small technical point the slides pass over: if the infimum equals 0 but is not attained by any $\alpha > 0$, Lemma 18.4 does not apply directly. For the hinge function of Section 18.4 the conclusion still holds, by Theorem 18.7(d), even if the infimum is reached only at $\alpha = 0$; for other majorants, requiring a strictly negative value or keeping $\alpha$ as a variable avoids the issue.)

> **Worked example 18.5: two majorants for one small probability**
>
> Let $Z \sim \mathcal{N}(-2, 1)$. The true probability is $\mathbf{Prob}(Z \ge 0) = \Phi(-2) = 0.0228$. Pretend we do not know this and use two majorants.
>
> *Exponential, $\varphi(z) = e^z$.* With $s = 1/\alpha$, the Gaussian moment generating function gives $\mathbf{E}\,e^{sZ} = \exp(-2s + s^2/2)$. The exponent is minimized where its derivative $-2 + s$ vanishes, $s = 2$ (so $\alpha = 0.5$), giving the bound $e^{-4 + 2} = e^{-2} = 0.1353$.
>
> *Hinge, $\varphi(z) = [1 + z]_+ = \max\{1 + z, 0\}$.* For $\alpha > 0$, $\mathbf{E}[1 + Z/\alpha]_+ = \mathbf{E}[Z + \alpha]_+/\alpha$. Since $Z + \alpha \sim \mathcal{N}(\alpha - 2, 1)$, the standard formula $\mathbf{E}[Y]_+ = m\Phi(m) + \phi(m)$ for $Y \sim \mathcal{N}(m, 1)$ (with $\phi$ the standard normal density) gives $g(\alpha) = \big((\alpha - 2)\Phi(\alpha - 2) + \phi(\alpha - 2)\big)/\alpha$. Some values: $g(4) = 0.502$, $g(2) = 0.199$, $g(1) = 0.0833$, $g(0.5) = 0.0586$. Minimizing numerically gives $\alpha^\star = 0.4281$ and the bound $0.0580$.
>
> *Comparison.* True value $0.0228$; best hinge bound $0.0580$; best exponential bound $0.1353$. Both are safe, the hinge bound is 2.3 times smaller than the exponential one. If we needed $\epsilon = 0.1$, the hinge bound would certify this $Z$ and the exponential bound would not.

<!-- visual:f18-1 -->

The figure shows both ideas. On the left, the step $\mathbf{1}(z \ge 0)$ and its majorants: hinges $[1 + z/\alpha]_+$ for several scales (smaller $\alpha$ makes a steeper ramp that hugs the step more closely on the left) and the exponential $e^{z/\alpha}$, which never touches zero. On the right, the two bounds of Worked example 18.5 as functions of $\alpha$, with their minima marked and the true probability as a horizontal line. Notice that every curve stays above the true value, and that the best hinge bound is well below the best exponential bound.

## 18.4 The tightest convex bound: conditional value at risk

### The hinge is the best convex majorant

Worked example 18.5 was not an accident. The slides call the hinge choice the "tightest convex relaxation", and the course's Exercise 12.3 asks you to prove why. Here is the argument.

> **Theorem 18.6 (sharpest convex bounds)**
>
> Let $\varphi : \mathbf{R} \to \mathbf{R}$ be convex and nonnegative with $\varphi(z) \ge \mathbf{1}(z \ge 0)$ for all $z$. Then there is $\alpha \in (0, \infty]$ such that
>
> $\varphi(z) \ge [1 + z/\alpha]_+ \ge \mathbf{1}(z \ge 0)$ for all $z \in \mathbf{R}$,
>
> where for $\alpha = \infty$ the middle function is the constant 1.

**Proof.** A convex function that is finite on all of $\mathbf{R}$ has a subgradient at every point; let $g$ be a subgradient of $\varphi$ at 0, so $\varphi(z) \ge \varphi(0) + gz$ for all $z$. Since $\varphi(0) \ge \mathbf{1}(0 \ge 0) = 1$, we get $\varphi(z) \ge 1 + gz$. Also $\varphi(z) \ge 0$. Together, $\varphi(z) \ge \max\{1 + gz, 0\} = [1 + gz]_+$.

Case $g > 0$: put $\alpha = 1/g$. Then $\varphi(z) \ge [1 + z/\alpha]_+$, and $[1 + z/\alpha]_+ \ge \mathbf{1}(z \ge 0)$ because for $z \ge 0$ the hinge is at least 1 and for $z < 0$ it is at least 0.

Case $g \le 0$: for $z \le 0$ we have $gz \ge 0$, so $\varphi(z) \ge 1 + gz \ge 1$; for $z \ge 0$ the hypothesis gives $\varphi(z) \ge 1$. So $\varphi \ge 1$ everywhere, which is the claim with $\alpha = \infty$. ∎

Taking expectations: for any convex majorant $\varphi$ and any random $Z$, some hinge gives a bound $\mathbf{E}[1 + Z/\alpha]_+ \le \mathbf{E}\,\varphi(Z)$ that is at least as good. Optimizing over the hinge family therefore beats every convex $\varphi$, including all its rescalings. The hinge is also what you would draw by hand: the steepest line through $(0, 1)$ that a convex function above the step can afford, cut off at zero.

### From the hinge bound to CVaR

Put $\varphi(z) = [1 + z]_+$ into the perspective constraint. For $\alpha > 0$, $\alpha[1 + w/\alpha]_+ = [\alpha + w]_+$ (multiply inside the max by $\alpha > 0$), so the constraint becomes, as in the slides and in equation (14) of the notes,

$$
\inf_{\alpha \ge 0}\Big\{\mathbf{E}\,[f(x, U) + \alpha]_+ - \alpha\epsilon\Big\} \le 0 .
$$

Including $\alpha = 0$ is harmless: there the expression is $\mathbf{E}[f(x, U)]_+$, which is $\le 0$ only if $f(x, U) \le 0$ with probability one, a case where the chance constraint certainly holds.

> **Definition: conditional value at risk**
>
> For a random variable $Z$ with $\mathbf{E}|Z| < \infty$ and $\epsilon \in (0, 1)$, the **conditional value at risk** (also called average value at risk) is
>
> $\operatorname{CVaR}(Z; \epsilon) = \inf_{\beta \in \mathbf{R}}\Big\{\beta + \frac{1}{\epsilon}\,\mathbf{E}[Z - \beta]_+\Big\}$.

To connect the two, substitute $\beta = -\alpha$ in the hinge constraint and divide by $\epsilon > 0$: it reads $\inf_{\beta \le 0}\{\beta + \frac1\epsilon\mathbf{E}[f(x, U) - \beta]_+\} \le 0$. This is the CVaR expression, except that $\beta$ is restricted to be $\le 0$. The notes remark that the restriction can be dropped; Theorem 18.7 below shows why, so that

$$
\inf_{\alpha \ge 0}\Big\{\mathbf{E}\,[f(x, U) + \alpha]_+ - \alpha\epsilon\Big\} \le 0
\quad\Longleftrightarrow\quad
\operatorname{CVaR}(f(x, U); \epsilon) \le 0 .
$$

### What CVaR is

> **Theorem 18.7 (CVaR minimizer and basic inequalities)**
>
> Let $\mathbf{E}|Z| < \infty$, let $h(\beta) = \beta + \frac1\epsilon\mathbf{E}[Z - \beta]_+$ and $v = \operatorname{VaR}(Z; \epsilon)$. Then (a) $h$ is convex and $v$ minimizes it, so $\operatorname{CVaR}(Z; \epsilon) = \operatorname{VaR}(Z; \epsilon) + \frac1\epsilon\mathbf{E}[Z - \operatorname{VaR}(Z; \epsilon)]_+$; (b) $\operatorname{CVaR}(Z; \epsilon) \ge \operatorname{VaR}(Z; \epsilon)$; (c) $\operatorname{CVaR}(Z; \epsilon) \ge \mathbf{E}Z$; (d) if $\operatorname{CVaR}(Z; \epsilon) \le 0$ then $\mathbf{Prob}(Z > 0) \le \epsilon$.

**Proof.** (a) For each outcome, $\beta \mapsto [Z - \beta]_+$ is convex (a maximum of two affine functions of $\beta$), and averages of convex functions are convex, so $h$ is convex. Its one-sided derivatives: moving $\beta$ slightly to the right lowers $[z - \beta]_+$ at rate 1 if $z > \beta$ and leaves it at 0 if $z \le \beta$, so the right derivative of $[z - \beta]_+$ is $-\mathbf{1}(z > \beta)$; moving to the left raises it at rate 1 exactly when $z \ge \beta$, so the left derivative is $-\mathbf{1}(z \ge \beta)$. Difference quotients of $[z - \beta]_+$ are bounded by 1 in absolute value, so we may take expectations inside the limits (dominated convergence):

$$
h'_+(\beta) = 1 - \frac{\mathbf{Prob}(Z > \beta)}{\epsilon},
\qquad
h'_-(\beta) = 1 - \frac{\mathbf{Prob}(Z \ge \beta)}{\epsilon} .
$$

By Theorem 18.2's proof, $v$ belongs to the set $\{\gamma \mid \mathbf{Prob}(Z > \gamma) \le \epsilon\}$, so $h'_+(v) \ge 0$; a convex function lies above its right tangent line on the right, so $h(\beta) \ge h(v) + h'_+(v)(\beta - v) \ge h(v)$ for $\beta \ge v$. For $\beta < v$, $\beta$ is not in that set (it is below the infimum), so $\mathbf{Prob}(Z > \beta) > \epsilon$ and $h'_+(\beta) < 0$: $h$ is decreasing on $(-\infty, v)$, and by continuity $h(\beta) \ge h(v)$ there too. Hence $v$ minimizes $h$ and $\operatorname{CVaR} = h(v)$.

(b) $h(v) = v + \frac1\epsilon\mathbf{E}[Z - v]_+ \ge v$ because the expectation of a nonnegative variable is nonnegative.

(c) For every $\beta$, since $\epsilon \le 1$ and $[y]_+ \ge y$: $h(\beta) \ge \beta + \mathbf{E}[Z - \beta]_+ \ge \beta + \mathbf{E}(Z - \beta) = \mathbf{E}Z$. Take the infimum over $\beta$.

(d) By (b), $\operatorname{VaR}(Z; \epsilon) \le \operatorname{CVaR}(Z; \epsilon) \le 0$, and Theorem 18.2 finishes. ∎

Part (a) also settles the restriction $\beta \le 0$ above: if $\operatorname{CVaR} \le 0$, the minimizer $v = \operatorname{VaR}$ is $\le \operatorname{CVaR} \le 0$, so restricting to $\beta \le 0$ does not raise the infimum; and conversely an infimum over the smaller set $\beta \le 0$ is never below the full infimum. The slides derive the same minimizer by setting the derivative $1 - \frac1\epsilon\mathbf{Prob}(Z \ge \alpha)$ to zero, which is exactly right when $Z$ has a continuous distribution (then the left and right derivatives coincide).

The slides also record a "key inequality" linking probability of error and CVaR. The precise statement that follows from Lemma 18.4 with the hinge is the scaled one: for every $a > 0$,

$$
a\big(\mathbf{Prob}(Z \ge 0) - \epsilon\big) \le \mathbf{E}[Z + a]_+ - a\epsilon ,
$$

obtained by multiplying $\mathbf{Prob}(Z \ge 0) \le \mathbf{E}[1 + Z/a]_+$ by $a$. Without the scale $a$ the inequality can fail: for the constant $Z \equiv 0.01$ and $\epsilon = 0.1$, $\mathbf{Prob}(Z \ge 0) - \epsilon = 0.9$ while $\epsilon\operatorname{CVaR}(Z; \epsilon) = 0.001$. What survives in every case is the implication (d).

**Interpretation.** Part (a) says $\operatorname{CVaR}(Z; \epsilon) = \operatorname{VaR}(Z; \epsilon) + \frac1\epsilon\mathbf{E}[Z - \operatorname{VaR}]_+$: the quantile, plus a penalty for how far $Z$ goes *beyond* the quantile, averaged and magnified by $1/\epsilon$. If $\mathbf{Prob}(Z \ge v) = \epsilon$ exactly (true for continuous distributions), then $\mathbf{E}[(Z - v)\mathbf{1}(Z \ge v)] = \mathbf{E}[Z - v]_+$ and

$$
\mathbf{E}[Z \mid Z \ge v] = v + \frac{\mathbf{E}[(Z - v)\mathbf{1}(Z \ge v)]}{\mathbf{Prob}(Z \ge v)} = v + \frac{\mathbf{E}[Z - v]_+}{\epsilon} = \operatorname{CVaR}(Z; \epsilon) .
$$

CVaR is the average of the worst $\epsilon$-fraction of outcomes. VaR asks "how bad is the boundary of the bad region?"; CVaR asks "how bad is the bad region on average?". Minimizing CVaR therefore controls the size of tail losses, not only their frequency.

For a Gaussian the computation is explicit. If $Z = m + sY$ with $Y \sim \mathcal{N}(0, 1)$ and $s > 0$, write $z_\epsilon = \Phi^{-1}(1 - \epsilon)$, so $v = m + sz_\epsilon$. Because $\phi'(y) = -y\phi(y)$, we have $\int_{z}^{\infty} y\,\phi(y)\,dy = \phi(z)$, hence $\mathbf{E}[Y - z_\epsilon]_+ = \phi(z_\epsilon) - z_\epsilon(1 - \Phi(z_\epsilon)) = \phi(z_\epsilon) - z_\epsilon\epsilon$, and

$$
\operatorname{CVaR}(Z; \epsilon) = m + sz_\epsilon + \frac{s(\phi(z_\epsilon) - z_\epsilon\epsilon)}{\epsilon} = m + s\,\frac{\phi(z_\epsilon)}{\epsilon} .
$$

So for Gaussians the CVaR constraint is again "mean plus multiple of standard deviation", with multiplier $\phi(z_\epsilon)/\epsilon$ instead of $z_\epsilon$. For $\mathcal{N}(0, 1)$ at $\epsilon = 0.1$: $\operatorname{VaR} = 1.2816$ and $\operatorname{CVaR} = \phi(1.2816)/0.1 = 1.7550$.

<!-- visual:f18-2 -->

The figure draws the standard normal density with the worst 10% shaded. The dashed line at $1.2816$ is VaR, the left edge of the shaded tail; the solid line at $1.7550$ is CVaR, the balance point (centre of mass) of the shaded region. CVaR sits inside the tail because it averages it.

This also explains Worked example 18.5: the best hinge bound $0.0580$ is the level $p$ at which $\operatorname{CVaR}(Z; p) = 0$ for $Z \sim \mathcal{N}(-2, 1)$, that is $-2 + \phi(z_p)/p = 0$, and its optimal scale $\alpha^\star = 0.4281$ equals $-\operatorname{VaR}(Z; p) = 2 - z_p$.

> **Worked example 18.6: CVaR as a tail average, and an atom to watch**
>
> Return to the loss of Worked example 18.3: values $-2, -1, 0, 1, 3$ with probabilities $0.3, 0.3, 0.2, 0.15, 0.05$, mean $\mathbf{E}Z = -0.6$.
>
> $\epsilon = 0.1$: $\operatorname{VaR} = 1$ and $\mathbf{E}[Z - 1]_+ = 0.05 \times 2 = 0.1$, so $\operatorname{CVaR} = 1 + 0.1/0.1 = 2$. Tail average: the worst 10% consists of the 5% at 3 and 5% of the 15% atom at 1, average $(0.05 \times 3 + 0.05 \times 1)/0.1 = 2$. Agreed.
>
> $\epsilon = 0.2$: $\operatorname{VaR} = 0$ and $\mathbf{E}[Z]_+ = 0.15 \times 1 + 0.05 \times 3 = 0.3$, so $\operatorname{CVaR} = 0.3/0.2 = 1.5$. The worst 20% is the 15% at 1 and the 5% at 3, average $1.5$. Agreed.
>
> *The atom.* The conditional expectation formula needs $\mathbf{Prob}(Z \ge \operatorname{VaR}) = \epsilon$. Here $\mathbf{Prob}(Z \ge 0) = 0.4 \ne 0.2$ because of the atom at 0, and $\mathbf{E}[Z \mid Z \ge 0] = 0.3/0.4 = 0.75$, not CVaR. The robust description is "average of the worst $\epsilon$-fraction, splitting an atom if necessary", and the variational formula handles that automatically. Sanity checks: $\operatorname{VaR} \le \operatorname{CVaR}$ ($0 \le 1.5$, $1 \le 2$) and $\operatorname{CVaR} \ge \mathbf{E}Z = -0.6$.

### CVaR constraints are convex, and easy to sample

> **Corollary 18.8 (convexity of the CVaR constraint)**
>
> If $f(x, u)$ is convex in $x$ for every $u$ and $\mathbf{E}|f(x, U)| < \infty$ for every $x$, then $x \mapsto \operatorname{CVaR}(f(x, U); \epsilon)$ is convex. So $\operatorname{CVaR}(f(x, U); \epsilon) \le 0$ is a safe convex approximation of the chance constraint.

**Proof.** The function $(x, \beta) \mapsto \beta + \frac1\epsilon\mathbf{E}[f(x, U) - \beta]_+$ is jointly convex: $f(x, u) - \beta$ is jointly convex in $(x, \beta)$, the map $w \mapsto [w]_+$ is convex and nondecreasing, so the composition is convex, and expectation and adding $\beta$ preserve convexity. Minimizing a jointly convex function over one block of variables gives a convex function of the rest. Safety is Theorem 18.7(d). ∎

The convex function is rarely available in closed form. What the course recommends (slide "Benefits and drawbacks of CVaR") is Monte Carlo: draw samples $u_1, \ldots, u_N$ of $U$, replace the expectation by the sample average, and solve

$$
\begin{aligned}
\text{minimize}\quad & f_0(x)\\
\text{subject to}\quad & \beta + \frac{1}{\epsilon N}\sum_{j = 1}^{N} s_j \le 0, \qquad s_j \ge f(x, u_j) - \beta, \qquad s_j \ge 0, \quad j = 1, \ldots, N,
\end{aligned}
$$

with extra variables $\beta \in \mathbf{R}$ and $s \in \mathbf{R}^N$. At the optimum each $s_j$ equals $[f(x, u_j) - \beta]_+$ (it is pushed down onto the larger of its two lower bounds). If $f$ is affine in $x$, this is a linear program: the formulation the notes cite from Rockafellar and Uryasev. For a fixed $x$, the sample CVaR is the average of the largest $\epsilon N$ sample values when $\epsilon N$ is an integer.

> **Worked example 18.7: sample CVaR by hand**
>
> Eight simulated losses: $-1.2, 0.4, 2.5, -0.3, 1.1, 3.6, 0.0, -2.0$; $\epsilon = 0.25$, so $\epsilon N = 2$. The sample objective is $h(\beta) = \beta + \frac12\sum_j[z_j - \beta]_+$.
>
> *Slopes.* $h$ is piecewise linear with slope $1 - \frac12\#\{j \mid z_j > \beta\}$. For $\beta \in (2.5, 3.6)$ one sample exceeds $\beta$: slope $\tfrac12 > 0$. For $\beta \in (1.1, 2.5)$ two exceed: slope 0. For $\beta < 1.1$ at least three exceed: slope $\le -\tfrac12$. So every $\beta \in [1.1, 2.5]$ is a minimizer.
>
> *Value.* At $\beta = 2.5$: $h = 2.5 + \frac12(3.6 - 2.5) = 3.05$. At $\beta = 1.1$: $h = 1.1 + \frac12\big((2.5 - 1.1) + (3.6 - 1.1)\big) = 1.1 + 1.95 = 3.05$. The sample CVaR is $3.05$, the average of the two largest losses $(3.6 + 2.5)/2$.
>
> *VaR.* The sample VaR (the smallest $\gamma$ exceeded by at most 25% of samples) is $1.1$, the left end of the minimizing interval, as Theorem 18.7 predicts. The minimizer is not unique because $\epsilon N$ is an integer; a solver may return any point of $[1.1, 2.5]$ as $\beta$.

The drawback, in the slides' words: CVaR is "typically hard to evaluate exactly". Even for $f(x, U) = U^Tx$ with $U$ uniform on the sign vectors $\{-1, 1\}^n$, $\mathbf{E}[U^Tx - \beta]_+$ is a sum over all $2^n$ sign patterns, about $1.1 \times 10^{15}$ terms for $n = 50$. Monte Carlo with $N$ samples replaces this by $N$ terms, at the price of a sampling error and of $N$ extra variables and constraints, which the notes point out can become expensive for large problems. That motivates analytic bounds.

## 18.5 Analytic approximations with moment generating functions

### The exponential majorant

Choose $\varphi(z) = e^z$, which is convex, positive, increasing and equal to 1 at 0. Lemma 18.4 gives the **Chernoff bound** $\mathbf{Prob}(Z \ge 0) \le \mathbf{E}\,e^{Z/\alpha}$, and the constraint $\mathbf{E}\exp(f(x, U)/\alpha) \le \epsilon$ is a safe approximation. Theorem 18.6 already tells us this is weaker than the hinge; its advantage is that the expectation of an exponential often has a formula.

The notes observe that the raw form is numerically unstable (exponentials of large numbers overflow), and pass to logarithms. The function $\log\mathbf{E}\,e^{W}$ of a random variable $W$ is its **cumulant generating function** evaluated at 1; $\lambda \mapsto \mathbf{E}\,e^{\lambda W}$ is the **moment generating function** (MGF).

> **Theorem 18.9 (the log-MGF is convex)**
>
> If $f(x, u)$ is convex in $x$ for every $u$, then $x \mapsto \log\mathbf{E}\exp(f(x, U))$ is convex.

**Proof.** Let $\lambda \in (0, 1)$. By convexity of $f$ and monotonicity of $\exp$,

$$
\begin{aligned}
\log\mathbf{E}\,e^{f(\lambda x + (1 - \lambda)y, U)}
&\le \log\mathbf{E}\Big[\big(e^{f(x, U)}\big)^{\lambda}\big(e^{f(y, U)}\big)^{1 - \lambda}\Big]\\
&\le \log\Big[\big(\mathbf{E}\,e^{f(x, U)}\big)^{\lambda}\big(\mathbf{E}\,e^{f(y, U)}\big)^{1 - \lambda}\Big]
= \lambda\log\mathbf{E}\,e^{f(x, U)} + (1 - \lambda)\log\mathbf{E}\,e^{f(y, U)} .
\end{aligned}
$$

The second line is **Hölder's inequality** $\mathbf{E}[XY] \le (\mathbf{E}X^p)^{1/p}(\mathbf{E}Y^q)^{1/q}$ for nonnegative $X, Y$ and $1/p + 1/q = 1$, used with $X = e^{\lambda f(x, U)}$, $Y = e^{(1 - \lambda)f(y, U)}$, $p = 1/\lambda$, $q = 1/(1 - \lambda)$, so that $X^p = e^{f(x, U)}$ and $Y^q = e^{f(y, U)}$. ∎

Taking logarithms and multiplying by $\alpha > 0$, the Chernoff constraint becomes $\alpha\log\mathbf{E}\exp(f(x, U)/\alpha) + \alpha\log(1/\epsilon) \le 0$. The map $(W, \alpha) \mapsto \alpha\log\mathbf{E}\,e^{W/\alpha}$ is the perspective of the convex, nondecreasing functional $W \mapsto \log\mathbf{E}\,e^{W}$ (convex by the same Hölder argument), so the composition argument of Section 18.3 makes it jointly convex in $(x, \alpha)$ when $W = f(x, U)$. Optimizing the scale gives the course's conservative approximation, equation (16) of the notes:

$$
\inf_{\alpha > 0}\Big\{\alpha\log\mathbf{E}\exp\Big(\frac{f(x, U)}{\alpha}\Big) + \alpha\log\frac1\epsilon\Big\} \le 0 .
$$

> **Corollary 18.10 (the approximations are nested)**
>
> If $x$ satisfies the MGF constraint (16) with some $\alpha > 0$, it satisfies the CVaR constraint, and hence the chance constraint.

**Proof.** For every real $w$, $e^w \ge 1 + w$ (the exponential lies above its tangent at 0) and $e^w > 0$, so $e^w \ge [1 + w]_+$. With $w = f(x, U)/\alpha$: $\mathbf{E}[1 + f(x, U)/\alpha]_+ \le \mathbf{E}\,e^{f(x, U)/\alpha} \le \epsilon$. Multiplying by $\alpha$ gives $\mathbf{E}[f(x, U) + \alpha]_+ - \alpha\epsilon \le 0$, which is the hinge constraint, equivalent to $\operatorname{CVaR}(f(x, U); \epsilon) \le 0$. Theorem 18.7(d) gives the chance constraint. ∎

So the feasible sets are nested: MGF-feasible $\subseteq$ CVaR-feasible $\subseteq$ chance-feasible. The MGF is the most conservative of the three; what it buys is tractability.

### Sub-Gaussian data give second-order cone constraints

The formula (16) needs $\log\mathbf{E}\exp(f(x, U))$, which may itself be hard to compute. But any convex *upper bound* on it still gives a safe approximation. The notes focus on uncertain linear constraints and on the following property.

> **Definition: sub-Gaussian random variable**
>
> A random variable $V$ with $\mathbf{E}V = 0$ is **sub-Gaussian with parameter** $\sigma^2$ if $\mathbf{E}\,e^{\lambda V} \le \exp(\lambda^2\sigma^2/2)$ for every $\lambda \in \mathbf{R}$.

A $\mathcal{N}(0, \sigma^2)$ variable satisfies this with equality. A mean-zero variable with values in $[-\sigma, \sigma]$ satisfies it too (Hoeffding's lemma, Section 18.6). The name says the tails are no heavier than those of a Gaussian with variance $\sigma^2$.

Suppose $U = \mu + V$ where the $V_i$ are independent, mean zero, sub-Gaussian with parameters $\sigma_i^2$, and consider $f(x, t; U) = U^Tx - t$. For $\alpha > 0$, independence turns the expectation of a product into a product of expectations, so

$$
\log\mathbf{E}\exp\Big(\frac{U^Tx - t}{\alpha}\Big)
= \frac{\mu^Tx - t}{\alpha} + \sum_{i = 1}^{n}\log\mathbf{E}\exp\Big(\frac{x_iV_i}{\alpha}\Big)
\le \frac{\mu^Tx - t}{\alpha} + \sum_{i = 1}^{n}\frac{x_i^2\sigma_i^2}{2\alpha^2},
$$

using the sub-Gaussian bound with $\lambda = x_i/\alpha$. Multiply by $\alpha$ and add $\alpha\log(1/\epsilon)$; constraint (16) is implied by

$$
\mu^Tx - t + \inf_{\alpha > 0}\Big\{\frac{\|\operatorname{diag}(\sigma)x\|_2^2}{2\alpha} + \alpha\log\frac1\epsilon\Big\} \le 0 .
$$

The infimum has a closed form. For $A > 0$ and $B > 0$, the arithmetic–geometric mean inequality $p + q \ge 2\sqrt{pq}$ gives $\frac{A}{2\alpha} + B\alpha \ge 2\sqrt{AB/2} = \sqrt{2AB}$, with equality when $\frac{A}{2\alpha} = B\alpha$, i.e. $\alpha = \sqrt{A/(2B)}$. With $A = \|\operatorname{diag}(\sigma)x\|_2^2$ and $B = \log(1/\epsilon)$, the safe approximation is the second-order cone constraint

$$
\mu^Tx + \sqrt{2\log(1/\epsilon)}\;\|\operatorname{diag}(\sigma)x\|_2 \le t .
$$

(If $A = 0$ the infimum is 0, not attained; but then each $x_iV_i$ has $\mathbf{E}\,e^{\lambda x_iV_i} \le 1 = e^{\lambda\mathbf{E}x_iV_i}$ for all $\lambda$, which by Jensen's inequality forces $x_iV_i = 0$ almost surely, the constraint is deterministic, and $\mu^Tx \le t$ is exact.)

Same shape as Theorem 18.3, with multiplier $\kappa_{\rm MGF} = \sqrt{2\log(1/\epsilon)}$. For bounded variables, the notes' Example 5: if the $U_i$ are independent with $\mathbf{E}U_i = \mu_i$ and $U_i \in [a_i, b_i]$, Hoeffding's lemma gives sub-Gaussian parameter $\sigma_i = (b_i - a_i)/2$, and since $\sqrt{2\log(1/\epsilon)}\cdot\tfrac12 = \sqrt{\tfrac12\log(1/\epsilon)}$, a safe approximation to $\mathbf{Prob}(U^Tx > 0) \le \epsilon$ is

$$
\mu^Tx + \sqrt{\tfrac12\log(1/\epsilon)}\;\|\operatorname{diag}(b - a)x\|_2 \le 0 .
$$

The slides apply this to a portfolio with returns $R_i \in [\mu_i - u_i, \mu_i + u_i]$ and write the constraint with $\|\operatorname{diag}(u)x\|_2$; to be consistent with Example 5 the vector inside the norm must be the full width $b - a$ of each interval, which is $2u_i$ in that parametrization. The notes' own version of the experiment avoids the ambiguity by letting $\sigma_i$ denote the width of the range.

> **Worked example 18.8: analytic versus Monte Carlo, reproduced**
>
> The notes (Example 6) compare the two approaches on a portfolio: $n = 15$ assets, means $\mu_i = 1.05 + 0.3/i$, returns $R_i \in [\mu_i - 0.6/i, \mu_i + 0.6/i]$ (so the riskiest assets have the highest means), range width $\sigma_i = 1.2/i$, $\epsilon = 0.1$, and $m = 2000$ samples for the Monte Carlo CVaR constraint. Both problems maximize $t$ subject to $x \succeq 0$, $\mathbf{1}^Tx = 1$, and either
>
> $\inf_{\alpha \ge 0}\big\{\mathbf{E}[t - R^Tx + \alpha]_+ - \alpha\epsilon\big\} \le 0$ (sampled) or $t - \mu^Tx + \sqrt{\tfrac12\log(1/\epsilon)}\,\|\operatorname{diag}(\sigma)x\|_2 \le 0$ (analytic).
>
> The notes report that the resulting portfolios had $R^Tx^\star \le t^\star$ (the guarantee failed) with probability approximately $0.02$ for the analytic solution and $0.06$ for the Monte Carlo solution, and conclude that the analytic approximation is more conservative. The notes do not say which distribution on the intervals they used.
>
> *Beyond the course: our reproduction.* We took independent uniform returns on the intervals, random seed 18 for the $2000$ samples, solved the Monte Carlo version as a linear program and the analytic version as a concave maximization ($\sqrt{\tfrac12\log 10} = 1.0730$), and tested on $100{,}000$ fresh samples:
>
> | method | guaranteed level $t^\star$ | expected return $\mu^Tx^\star$ | fraction of fresh samples with $R^Tx^\star \le t^\star$ |
> |---|---|---|---|
> | analytic (MGF, SOCP) | 1.0460 | 1.0865 | 0.00003 |
> | Monte Carlo CVaR (LP) | 1.0713 | 1.1094 | 0.0380 |
>
> Both are safe for $\epsilon = 0.1$. The analytic portfolio is far more conservative: it spreads money with weights increasing in $i$ (toward the safe assets), while the CVaR portfolio spreads its money over the first thirteen assets and holds none of the two safest ones. Our numbers differ from the notes' because the distribution differs (uniform returns have light tails, which makes the sub-Gaussian bound very loose), but the ordering is the same, as Corollary 18.10 predicts (the corollary compares the analytic constraint with the exact CVaR constraint; the Monte Carlo level is a sample estimate of the latter, so the ordering is expected, not guaranteed, for any one seed).

### How conservative is the MGF bound for Gaussians?

For Gaussian data the sub-Gaussian bound is an equality, so the MGF constraint is exactly $\mu^Tx + \sqrt{2\log(1/\epsilon)}\,\|\operatorname{diag}(\sigma)x\|_2 \le t$ (the notes' Example 7). We now have three multipliers for the same Gaussian linear constraint:

$$
\kappa_{\rm exact} = \Phi^{-1}(1 - \epsilon),\qquad
\kappa_{\rm CVaR} = \frac{\phi(\Phi^{-1}(1 - \epsilon))}{\epsilon},\qquad
\kappa_{\rm MGF} = \sqrt{2\log(1/\epsilon)} .
$$

| $\epsilon$ | $\kappa_{\rm exact}$ | $\kappa_{\rm CVaR}$ | $\kappa_{\rm MGF}$ | true error of MGF solution $\Phi(-\kappa_{\rm MGF})$ |
|---|---|---|---|---|
| 0.5 | 0 | 0.7979 | 1.1774 | 0.1195 |
| 0.1 | 1.2816 | 1.7550 | 2.1460 | 0.0159 |
| 0.05 | 1.6449 | 2.0627 | 2.4477 | 0.0072 |
| 0.01 | 2.3263 | 2.6652 | 3.0349 | 0.0012 |
| 0.001 | 3.0902 | 3.3671 | 3.7169 | 0.00010 |
| $10^{-6}$ | 4.7534 | 4.9483 | 5.2565 | $7.3 \times 10^{-8}$ |

<!-- visual:f18-3 -->

The figure plots the three multipliers against $\epsilon$ on a logarithmic axis (the notes' Figure 6 shows the exact and MGF curves; the CVaR curve is added here). The ordering exact < CVaR < MGF holds at every $\epsilon$, as Corollary 18.10 and Theorem 18.7(b) predict. As the notes say, the MGF curve "broadly tracks" the exact one, but for reasonable $\epsilon$ (say $\epsilon \ge 10^{-2}$) it is substantially more conservative: at $\epsilon = 0.05$ the MGF portfolio is designed for error probability $0.05$ but actually achieves $0.0072$. For very small $\epsilon$ the relative gap shrinks (the ratio is $1.106$ at $\epsilon = 10^{-6}$), because both quantities grow like $\sqrt{2\log(1/\epsilon)}$ to leading order.

<!-- visual:i18-1 -->

The interactive applies the three multipliers to the two-asset portfolio of Worked example 18.4. Move the slider for $\epsilon$ and watch three curves $T_\kappa(\theta) = m(\theta) - \kappa s(\theta)$, the guaranteed level as a function of the allocation, each with its maximizer marked. Things to notice: the exact curve is always on top, so its optimum is the best guarantee that is still true; all three optimal allocations move toward the safe asset as $\epsilon$ shrinks; the readout of the *true* error probability $\Phi(-\kappa)$ shows that CVaR and MGF solutions over-deliver safety, by a factor of about 2.6 and 7 at $\epsilon = 0.05$; and for $\epsilon \ge 0.2525$ the exact solution sits at the corner "everything in asset 1".

## 18.6 Tail bounds: Markov, Chebyshev, Chernoff and Hoeffding

Section 7 of the notes collects the probabilistic tools behind these approximations. The common target is a probability $\mathbf{Prob}(\sum_i z_iU_i \ge t)$, where the $z_i$ are fixed (in our use, the decision variables). Two strategies are available: find a set $\mathcal{U}$ containing $U$ with probability at least $1 - \epsilon$ (Theorem 18.1), or find $t$ directly such that $U^Tz < t$ with probability at least $1 - \epsilon$. Tail bounds serve both.

### Markov, Chebyshev and Chernoff

**Markov's inequality.** If $U \ge 0$ and $a > 0$, then $\mathbf{Prob}(U \ge a) \le \mathbf{E}U/a$. *Proof:* pointwise $a\,\mathbf{1}(U \ge a) \le U$ (if $U \ge a$ the left side is $a \le U$, otherwise it is $0 \le U$); take expectations and divide by $a$. In the language of Lemma 18.4 it is the hinge bound with scale $a$ applied to $Z = U - a$: because $U \ge 0$, $[1 + Z/a]_+ = U/a$.

**Chebyshev's inequality.** For $t > 0$, $\mathbf{Prob}(U \ge \mathbf{E}U + t) \le \mathbf{Prob}((U - \mathbf{E}U)^2 \ge t^2) \le \mathbf{E}(U - \mathbf{E}U)^2/t^2$. The first step holds because the event on the left is contained in the event in the middle; the second is Markov applied to the nonnegative $(U - \mathbf{E}U)^2$ with $a = t^2$.

**The Chernoff bound.** For any $U$, any $t$ and $\lambda > 0$, $\mathbf{Prob}(U \ge t) = \mathbf{Prob}(e^{\lambda U} \ge e^{\lambda t}) \le \mathbf{E}\,e^{\lambda U}e^{-\lambda t}$, by Markov applied to $e^{\lambda U}$. Optimizing, $\mathbf{Prob}(U \ge t) \le \inf_{\lambda \ge 0}\mathbf{E}\,e^{\lambda U}e^{-\lambda t}$. The notes call the key step "carefully upper bound the moment generating function".

*Gaussian (the notes' Example 8).* If $Z \sim \mathcal{N}(0, \sigma^2)$, $\mathbf{E}\,e^{\lambda Z} = e^{\lambda^2\sigma^2/2}$. The exponent $\lambda^2\sigma^2/2 - \lambda t$ has derivative $\lambda\sigma^2 - t$, zero at $\lambda = t/\sigma^2 \ge 0$ (for $t \ge 0$), where its value is $t^2/(2\sigma^2) - t^2/\sigma^2 = -t^2/(2\sigma^2)$. So $\mathbf{Prob}(Z \ge t) \le \exp(-t^2/(2\sigma^2))$. For $\sigma = 1$, $t = 2$: the bound is $e^{-2} = 0.1353$ against the truth $0.0228$, the same numbers as Worked example 18.5 (which was the same computation in disguise).

### Hoeffding's inequality and Hoeffding's lemma

> **Theorem 18.11 (Hoeffding's inequality, sub-Gaussian form)**
>
> Let $V_1, \ldots, V_n$ be independent, mean zero, sub-Gaussian with parameters $\sigma_1^2, \ldots, \sigma_n^2$. Then for $t \ge 0$, $\mathbf{Prob}\big(\sum_i V_i \ge t\big) \le \exp\big(-t^2/(2\|\sigma\|_2^2)\big)$.

**Proof.** Let $S = \sum_i V_i$. Independence gives $\mathbf{E}\,e^{\lambda S} = \prod_i\mathbf{E}\,e^{\lambda V_i} \le \exp(\lambda^2\|\sigma\|_2^2/2)$: the sum is sub-Gaussian with parameter $\|\sigma\|_2^2$. Chernoff gives $\mathbf{Prob}(S \ge t) \le \exp(\lambda^2\|\sigma\|_2^2/2 - \lambda t)$, and minimizing over $\lambda \ge 0$ exactly as in the Gaussian example gives the result. ∎

> **Theorem 18.12 (Hoeffding's lemma)**
>
> If $\mathbf{E}U = 0$ and $U \in [a, b]$ (so $a \le 0 \le b$), then $\mathbf{E}\,e^{\lambda U} \le \exp\big(\lambda^2(b - a)^2/8\big)$ for all $\lambda$: $U$ is sub-Gaussian with parameter $(b - a)^2/4$.

**Proof** (following the notes, with every step). If $a = b$ then $U = 0$ and there is nothing to prove; assume $a < b$. *Step 1: chord above the exponential.* For $u \in [a, b]$ write $u$ as the convex combination $u = \frac{b - u}{b - a}a + \frac{u - a}{b - a}b$. Convexity of $u \mapsto e^{\lambda u}$ gives

$$
e^{\lambda u} \le \frac{b - u}{b - a}e^{\lambda a} + \frac{u - a}{b - a}e^{\lambda b} .
$$

*Step 2: take expectations.* Since $\mathbf{E}U = 0$, the right side averages to $\frac{b}{b - a}e^{\lambda a} + \frac{-a}{b - a}e^{\lambda b}$.

*Step 3: change variables.* Put $p = \frac{b}{b - a} \in [0, 1]$ (so $1 - p = \frac{-a}{b - a}$) and $z = \lambda(b - a)$. Then $\lambda b = pz$ and $\lambda a = -(1 - p)z$, so the bound is $pe^{-(1 - p)z} + (1 - p)e^{pz} = e^{(p - 1)z}\big(p + (1 - p)e^{z}\big) = e^{f(z)}$ with

$$
f(z) = (p - 1)z + \log\big(p + (1 - p)e^{z}\big) .
$$

*Step 4: Taylor expansion of $f$.* $f(0) = \log 1 = 0$. Differentiating, $f'(z) = (p - 1) + \frac{(1 - p)e^z}{p + (1 - p)e^z} = (p - 1) + \frac{1 - p}{pe^{-z} + 1 - p}$, so $f'(0) = 0$. Differentiating again,

$$
f''(z) = \frac{p(1 - p)e^{-z}}{(pe^{-z} + 1 - p)^2} = \frac{AB}{(A + B)^2} \le \frac14,
\qquad A = pe^{-z},\ B = 1 - p,
$$

because $(A + B)^2 - 4AB = (A - B)^2 \ge 0$. Taylor's theorem with the Lagrange remainder says $f(z) = f(0) + f'(0)z + \tfrac12 f''(\xi)z^2$ for some $\xi$ between 0 and $z$, hence $f(z) \le z^2/8$.

*Step 5.* $\mathbf{E}\,e^{\lambda U} \le e^{f(z)} \le e^{z^2/8} = \exp(\lambda^2(b - a)^2/8)$. ∎

For symmetric ranges $b = -a$ the notes give a shorter argument: the chord bound becomes $\mathbf{E}\,e^{\lambda U} \le \frac12e^{-\lambda b} + \frac12e^{\lambda b} = \cosh(\lambda b) = \sum_{k \ge 0}\frac{(\lambda b)^{2k}}{(2k)!}$, and since $(2k)! = \prod_{j = 1}^{k}(2j)(2j - 1) \ge \prod_{j = 1}^{k}2j = 2^kk!$, this is at most $\sum_{k \ge 0}\frac{(\lambda^2b^2/2)^k}{k!} = \exp(\lambda^2b^2/2)$, which is the lemma with $(b - a)^2/8 = b^2/2$.

Combining the two theorems: if $U_1, \ldots, U_n$ are independent with $U_i \in [a_i, b_i]$ and mean zero, the parameters are $\sigma_i = (b_i - a_i)/2$, $\|\sigma\|_2^2 = \frac14\sum_i(b_i - a_i)^2$, and

$$
\mathbf{Prob}\Big(\sum_{i = 1}^{n}U_i \ge t\Big) \le \exp\Big(-\frac{2t^2}{\sum_{i = 1}^{n}(b_i - a_i)^2}\Big),
$$

the classical Hoeffding inequality.

### Second-order cones arise naturally

Apply Theorem 18.11 to $V_i = U_ix_i$ with $U_i$ mean zero and $\sigma_i^2$-sub-Gaussian: $\log\mathbf{E}\,e^{\lambda U_ix_i} \le \lambda^2x_i^2\sigma_i^2/2$, so $U^Tx$ is sub-Gaussian with parameter $\|\operatorname{diag}(\sigma)x\|_2^2$ and $\mathbf{Prob}(U^Tx > t) \le \exp(-t^2/(2\|\operatorname{diag}(\sigma)x\|_2^2))$. Setting $t = \sqrt{2\log(1/\epsilon)}\,\|\operatorname{diag}(\sigma)x\|_2$ makes the right side $\exp(-\log(1/\epsilon)) = \epsilon$. Hence

$$
U^Tx \le \sqrt{2\log(1/\epsilon)}\;\|\operatorname{diag}(\sigma)x\|_2 \quad\text{with probability at least } 1 - \epsilon .
$$

This is the same SOC constraint as in Section 18.5, now derived from a tail bound. The notes' closing remark is that guaranteeing $U_i \in \mathcal{U}_i$ coordinate by coordinate would force much more conservative bounds. The next example measures how much.

> **Worked example 18.9: a box versus a tail bound, in 100 dimensions**
>
> Let $U_1, \ldots, U_{100}$ be independent, mean zero, with values in $[-1, 1]$, and let $x_i = 1/100$ (an equally weighted portfolio of 100 independent risks). Target $\epsilon = 0.01$.
>
> *Box.* The box $[-1, 1]^{100}$ contains $U$ with probability 1, and its robust counterpart is $\sup_{\|u\|_\infty \le 1}u^Tx = \|x\|_1 = 1$. Constraint: $t \ge 1$.
>
> *Tail bound.* By Hoeffding's lemma $\sigma_i = 1$; $\|x\|_2 = \sqrt{100 \times 10^{-4}} = 0.1$ and $\sqrt{2\log 100} = 3.0349$. Constraint: $t \ge 0.3035$. The box is $3.3$ times more conservative, and the factor grows like $\sqrt{n}$: the box adds the worst cases of all coordinates, while independent errors cancel.
>
> *A surprise.* The tail-bound constraint equals the robust counterpart of the ball $\{u \mid \|u\|_2 \le 3.0349\}$, because $\sup_{\|u\|_2 \le r}u^Tx = r\|x\|_2$. Does that ball contain $U$ with high probability? Far from it. If the $U_i$ are uniform on $[-1, 1]$, $\mathbf{E}\|U\|_2^2 = 100/3 = 33.33$, while the ball needs $\|U\|_2^2 \le 9.21$. Hoeffding applied to the bounded variables $U_i^2 \in [0, 1]$ gives $\mathbf{Prob}(\|U\|_2^2 \le 9.21) \le \exp(-2 \times 24.12^2/100) = 8.8 \times 10^{-6}$. The ball almost never contains $U$, yet the constraint built from it is safe: Theorem 18.1's sufficient condition is far from necessary, because a single linear constraint only "sees" the component of $U$ along $x$.

<!-- visual:i18-2 -->

The interactive compares the bounds on a concrete sum: $S_n = U_1 + \cdots + U_n$ with independent random signs $U_i = \pm 1$ (each with probability $\tfrac12$, the "Uniform$\{-1, 1\}^n$" distribution of the CVaR slide). Choose $n$ and the threshold $t$; it shows the exact binomial tail $\mathbf{Prob}(S_n \ge t)$, the Hoeffding bound $\exp(-t^2/(2n))$, the Chebyshev-type bound $n/(n + t^2)$ (Cantelli's one-sided form, Exercise 13) and the Gaussian approximation $\Phi(-t/\sqrt{n})$. At the default $n = 50$, $t = 15$: exact $0.0164$, Gaussian approximation $0.0169$, Hoeffding $0.1054$, Cantelli $0.1818$. Notice that Hoeffding decays exponentially in $t^2/n$ while Chebyshev decays only like $1/t^2$, and that the Gaussian approximation is close but is not a bound (it can fall below the truth).

## 18.7 Distributionally robust optimization

### Not knowing the distribution

Everything so far assumed that the distribution of $U$ is known, or at least that we can sample from it. In practice the distribution is itself an estimate: a fitted Gaussian, a historical sample, an expert's guess. The second half of the slides asks what to do about that. Start with a **stochastic optimization problem**, in the slides' notation with random data $S$ drawn from a distribution $P$:

$$
\text{minimize}_x\quad \mathbf{E}_P\,f(x, S) = \int f(x, s)\,dP(s) .
$$

The **distributionally robust** formulation replaces the single $P$ by a family $\mathcal{P}$ of plausible distributions and minimizes the worst-case expectation:

$$
\text{minimize}_x\quad \sup_{P \in \mathcal{P}}\mathbf{E}_P\,f(x, S) = \sup_{P \in \mathcal{P}}\int f(x, s)\,dP(s) .
$$

If $f(x, s)$ is convex in $x$ for each $s$, the objective is convex: each $\mathbf{E}_P f(x, S)$ is convex in $x$, and a supremum of convex functions is convex. So the formulation costs nothing in convexity; the work is in evaluating the supremum. The same idea applies to constraints: $\sup_{P \in \mathcal{P}}\mathbf{Prob}_P(f(x, S) > 0) \le \epsilon$ is a *distributionally robust chance constraint*.

An analogy: you are playing a game against "nature", who picks the distribution after seeing your decision, but must choose from $\mathcal{P}$. Robust optimization (Chapter 17) lets nature pick a single worst *outcome* from $\mathcal{U}$; stochastic optimization lets nature pick nothing; distributionally robust optimization sits in between, letting nature pick a worst *distribution*. The analogy breaks in one place: nature here is not trying to win, it is a modelling device for our ignorance, and choosing $\mathcal{P}$ is a statistical question rather than a game-theoretic one. The slides put it plainly: the new question is how we should choose $\mathcal{P}$.

The slides list two families:

- **moment-based** sets, $\mathcal{P} = \{P \mid \mathbf{E}_P[h_i(S)] \preceq b_i\}$ for given functions $h_i$ (known bounds on means, variances, and so on);
- **nonparametric** sets built from divergence-like quantities, such as $\mathcal{P} = \{P \mid D_{\rm kl}(P \| P_0) \le \rho\}$, all distributions within a given "distance" of a nominal $P_0$.

In both families the ingredients ($b_i$, $P_0$, $\rho$) are often estimated from a sample $S_1, \ldots, S_m$.

### Moment-based uncertainty and its dual

Let $K_i \subseteq \mathbf{R}^{n_i}$ be convex cones, $h_i : \mathcal{S} \to \mathbf{R}^{n_i}$ functions on the sample space $\mathcal{S}$, and

$$
\mathcal{P} = \Big\{P \text{ a probability distribution on } \mathcal{S} \;\Big|\; \int h_i(s)\,dP(s) \preceq_{K_i} b_i,\ i = 1, \ldots, m\Big\},
$$

where $c \preceq_{K} b$ means $b - c \in K$ (for $K = \mathbf{R}_+$ this is the ordinary $c \le b$; for the cone of positive semidefinite matrices it bounds a second-moment matrix). The worst-case expectation $\sup_{P \in \mathcal{P}}\int f\,dP$ is an optimization problem over distributions: linear in $P$, with linear constraints. Its Lagrange dual has one multiplier $r \in \mathbf{R}$ for $\int dP = 1$ and one multiplier $z_i$ in the dual cone $K_i^\ast = \{z \mid z^Tc \ge 0 \text{ for all } c \in K_i\}$ for each moment constraint:

$$
\sup_{P \in \mathcal{P}}\int f(s)\,dP(s) \;\le\; \inf_{r,\ z_i \in K_i^\ast}\Big\{r + \sum_i z_i^Tb_i \;\Big|\; r + \sum_i z_i^Th_i(s) \ge f(s) \text{ for all } s \in \mathcal{S}\Big\} .
$$

**Proof of the inequality (weak duality).** Take any dual-feasible $(r, z)$ and any $P \in \mathcal{P}$. Integrate the pointwise constraint against $P$, which is legal because $P$ is a nonnegative measure of total mass 1: $\int f\,dP \le r + \sum_i z_i^T\int h_i\,dP$. Since $b_i - \int h_i\,dP \in K_i$ and $z_i \in K_i^\ast$, $z_i^T\big(b_i - \int h_i\,dP\big) \ge 0$, so $z_i^T\int h_i\,dP \le z_i^Tb_i$. Together, $\int f\,dP \le r + \sum_i z_i^Tb_i$. Take the supremum over $P$ and the infimum over $(r, z)$. ∎

The slides state that equality holds under a constraint qualification, citing Rockafellar (1970), Isii (1963), Shapiro (2001) and Delage and Ye (2010); the slide's version of the dual carries additional auxiliary variables, and the compact form above is the one we derive. The dual is a *semi-infinite* program: finitely many variables, one constraint for every $s$. It is tractable when $\mathcal{S}$ is finite, or when $f$ and $h_i$ are simple enough that "$r + \sum_i z_i^Th_i(s) - f(s) \ge 0$ for all $s$" can be written as a linear matrix inequality (for quadratics, via the S-lemma of the robust-optimization notes' appendix).

The intuition for the dual: the function $s \mapsto r + \sum_i z_i^Th_i(s)$ is a *majorant* of $f$ built only from the functions whose expectations we know. Its expectation is computable from the moment information alone, and the best majorant gives the worst-case expectation. This is the same idea as Section 18.3, where convex majorants of the indicator bounded probabilities.

> **Worked example 18.10: Markov's inequality is a worst case**
>
> Let $\mathcal{S} = [0, \infty)$ and let $\mathcal{P}$ be all distributions of a nonnegative $S$ with $\mathbf{E}S \le m$; we ask for the worst-case probability $\sup_{P \in \mathcal{P}}\mathbf{Prob}_P(S \ge a)$, with $a \ge m > 0$. Take $m = 2$, $a = 5$.
>
> *Dual.* Here $f(s) = \mathbf{1}(s \ge a)$, $h(s) = s$, $K = \mathbf{R}_+$, $b = m$: minimize $r + zm$ over $r \in \mathbf{R}$, $z \ge 0$ with $r + zs \ge \mathbf{1}(s \ge a)$ for all $s \ge 0$. Because $r + zs$ is nondecreasing in $s$, the infinitely many constraints reduce to two: $r \ge 0$ (at $s = 0$, covering $[0, a)$) and $r + za \ge 1$ (at $s = a$, covering $[a, \infty)$). This is a two-variable LP; its candidate vertices are $(r, z) = (1, 0)$ with value 1 and $(0, 1/a)$ with value $m/a$. Since $m \le a$, the minimum is $m/a = 0.4$.
>
> *Primal.* The distribution with $\mathbf{Prob}(S = 5) = 0.4$ and $\mathbf{Prob}(S = 0) = 0.6$ has mean $2$ and $\mathbf{Prob}(S \ge 5) = 0.4$. So the supremum is at least $0.4$, and by weak duality at most $0.4$: it equals $0.4$, which is Markov's bound $\mathbf{E}S/a$.
>
> *Moral.* Markov's inequality is not a loose estimate; it is the exact worst case over all distributions with the given mean. Tail bounds are DRO problems with moment sets. Exercise 13 does the same for mean and variance and obtains Cantelli's inequality.

*Beyond the course: a distributionally robust chance constraint.* Exercise 13 shows that over all distributions of a scalar $Z$ with mean $\bar z$ and variance $\sigma^2$, the largest possible $\mathbf{Prob}(Z \ge \bar z + t)$ is $\sigma^2/(\sigma^2 + t^2)$. Requiring this to be at most $\epsilon$ gives $t \ge \sigma\sqrt{(1 - \epsilon)/\epsilon}$. For a linear constraint with $Z = U^Tx$, every distribution of $U$ with mean $\mu$ and covariance $\Sigma$ makes $Z$ have mean $\mu^Tx$ and variance $x^T\Sigma x$, so

$$
\mu^Tx + \sqrt{\frac{1 - \epsilon}{\epsilon}}\,\|\Sigma^{1/2}x\|_2 \le \gamma
$$

guarantees $\mathbf{Prob}(U^Tx \ge \gamma) \le \epsilon$ for *every* such distribution (this condition is known to be exact; see El Ghaoui, Oks and Oustry in the Sources). Same shape again, now with $\kappa = \sqrt{19} = 4.3589$ at $\epsilon = 0.05$, against $1.6449$ if we trust the Gaussian model. That ratio of $2.65$ is the price of knowing only two moments.

## 18.8 Confidence sets from the central limit theorem and from divergences

### Uncertainty from the central limit theorem

The slides' "typical idea" is to start from a probabilistic understanding and work towards an uncertainty set. The central limit theorem says that for i.i.d. real $S_1, S_2, \ldots$ with finite variance,

$$
\mathbf{Prob}\Big(\frac1m\sum_{i = 1}^{m}S_i \ge \mathbf{E}S + \frac{t}{\sqrt{m}}\sqrt{\operatorname{Var}(S)}\Big) \to \Phi(-t) \qquad (m \to \infty) .
$$

Now consider the set of vectors $U_\rho = \{u \in \mathbf{R}^m \mid \mathbf{1}^Tu = 0,\ \|u\|_2 \le \rho\}$ and the reweighted averages $\frac1m\sum_i S_i + \frac1m\sum_i u_iS_i = \frac1m\sum_i(1 + u_i)S_i$. Write $\bar S_m = \frac1m\sum_iS_i$ and $\operatorname{Var}_m(S) = \frac1m\sum_i(S_i - \bar S_m)^2$.

*Claim:* $\{\bar S_m + \frac1mu^TS \mid u \in U_\rho\} = \big[\bar S_m - \frac{\rho}{\sqrt m}\sqrt{\operatorname{Var}_m(S)},\ \bar S_m + \frac{\rho}{\sqrt m}\sqrt{\operatorname{Var}_m(S)}\big]$.

*Derivation.* Because $\mathbf{1}^Tu = 0$, $u^TS = u^T(S - \bar S_m\mathbf{1})$. By Cauchy–Schwarz, $|u^T(S - \bar S_m\mathbf{1})| \le \rho\,\|S - \bar S_m\mathbf{1}\|_2 = \rho\sqrt{m\operatorname{Var}_m(S)}$, and dividing by $m$ gives the half-width $\frac{\rho}{\sqrt m}\sqrt{\operatorname{Var}_m(S)}$. The extremes are attained at $u = \pm\rho(S - \bar S_m\mathbf{1})/\|S - \bar S_m\mathbf{1}\|_2$, which do sum to zero because $S - \bar S_m\mathbf{1}$ does. The set $U_\rho$ is convex, its image under a linear map is an interval, and so every value in between is attained.

A slight extension of the CLT (replacing the true variance by $\operatorname{Var}_m$, which converges to it) then gives

$$
\mathbf{Prob}\Big(\mathbf{E}S \in \Big\{\bar S_m + \tfrac1mu^TS \;\Big|\; u \in U_\rho\Big\}\Big) \to \mathbf{Prob}(-\rho \le \mathcal{N}(0, 1) \le \rho) = \Phi(\rho) - \Phi(-\rho) .
$$

With $\rho = 1.96$ this is the familiar 95% confidence interval for a mean, written as a robust set of reweightings of the sample. Writing $p_i = (1 + u_i)/m$ turns it into a set of probability vectors on the sample, the slides' natural confidence set for distributionally robust optimization:

$$
\mathcal{P}_{m, \rho} = \Big\{p \in \mathbf{R}^m \;\Big|\; \mathbf{1}^Tp = 1,\ \big\|p - \tfrac1m\mathbf{1}\big\|_2 \le \tfrac{\rho}{m}\Big\},
\qquad
\sup_{p \in \mathcal{P}_{m, \rho}}\sum_{i = 1}^{m}p_if(x, S_i) .
$$

By the claim, applied to the numbers $f(x, S_i)$, the supremum equals $\frac1m\sum_if(x, S_i) + \frac{\rho}{\sqrt m}\sqrt{\operatorname{Var}_m(f(x, S))}$: the empirical mean plus a multiple of the empirical standard deviation. Distributional robustness over this set is *variance regularization*.

One detail the slide leaves implicit: probability vectors also need $p \succeq 0$. If $\rho \le 1$ this is automatic, because $|p_i - \frac1m| \le \|p - \frac1m\mathbf{1}\|_2 \le \frac{\rho}{m} \le \frac1m$. It matters for convexity too: with $p \succeq 0$ the objective $x \mapsto \sum_ip_if(x, S_i)$ is convex for each $p$, so the supremum is convex; "mean plus standard deviation" of convex functions is not convex in general without it. For larger $\rho$ one keeps the constraint $p \succeq 0$ explicitly (Exercise 17).

### Divergence-based confidence sets

The general form in the slides uses **$\varphi$-divergences**. For a convex $\varphi : \mathbf{R}_+ \to \mathbf{R}$ with $\varphi(1) = 0$ and distributions $P, Q$ with densities (or probability vectors) $p, q$,

$$
D_\varphi(P \| Q) = \int\varphi\Big(\frac{p(s)}{q(s)}\Big)q(s)\,ds .
$$

By Jensen's inequality $D_\varphi(P \| Q) \ge \varphi\big(\int\frac{p}{q}q\big) = \varphi(1) = 0$, with equality when $P = Q$: it behaves like a (non-symmetric) distance. The slides' examples:

- $\varphi(t) = (t - 1)^2$: the $\chi^2$-divergence $\sum_i(p_i - q_i)^2/q_i$;
- $\varphi(t) = t\log t$: the Kullback–Leibler divergence $D_{\rm kl}(P \| Q) = \sum_ip_i\log(p_i/q_i)$;
- $\varphi(t) = -\log t$: the reverse divergence $\sum_iq_i\log(q_i/p_i)$, the one behind empirical likelihood ("EL" in the slides' portfolio plot).

With the empirical distribution $P_m = \frac1m\sum_i\delta_{S_i}$ (mass $\frac1m$ on each sample) as the centre, the slides' uncertainty set is

$$
\mathcal{P}_m = \big\{P \;\big|\; D_\varphi(P \| P_m) \le \rho/m\big\} .
$$

For the first two examples $D_\varphi(P \| P_m)$ is infinite unless $P$ puts all its mass on the observed samples, so $\mathcal{P}_m$ consists of *reweightings* of the data, exactly like $\mathcal{P}_{m, \rho}$. In fact for $\varphi(t) = (t - 1)^2$ and $q_i = \frac1m$,

$$
D_\varphi(p \| \tfrac1m\mathbf{1}) = \sum_{i = 1}^{m}\frac1m(mp_i - 1)^2 = m\,\big\|p - \tfrac1m\mathbf{1}\big\|_2^2,
$$

so $D_\varphi \le \rho/m$ is the same as $\|p - \frac1m\mathbf{1}\|_2 \le \sqrt\rho/m$: the $\chi^2$ set with radius $\rho/m$ is $\mathcal{P}_{m, \sqrt\rho}$ (plus $p \succeq 0$), and its worst-case expectation is

$$
\sup_{P \in \mathcal{P}_m}\mathbf{E}_Pf(x, S) = \frac1m\sum_{i = 1}^{m}f(x, S_i) + \sqrt{\frac{\rho}{m}}\,\sqrt{\operatorname{Var}_m(f(x, S))}
\qquad\text{(when } p \succeq 0 \text{ is inactive).}
$$

**Why the radius $\rho/m$.** For one fixed $x$, the CLT gives $\mathbf{Prob}\big(\bar f_m + \sqrt{\rho/m}\,\mathrm{sd}_m \le \mathbf{E}f\big) \to \Phi(-\sqrt\rho)$, where $\bar f_m$ and $\mathrm{sd}_m$ are the sample mean and standard deviation of $f(x, S_i)$. So the robust objective is an upper confidence bound on the true expected cost, with asymptotic confidence $1 - \Phi(-\sqrt\rho)$, and the radius must shrink like $1/m$ to keep the confidence level fixed. The slides cite a stronger result of Duchi, Glynn and Namkoong: for divergences with curvature 2 at $t = 1$ (like $(t - 1)^2$), $\mathbf{Prob}(\sup_{P \in \mathcal{P}_m}\mathbf{E}_Pf(x, S) \le \mathbf{E}_{P_0}f(x, S))$ converges, with versions uniform in $x$; the slide writes the limit as $\Phi(-\rho)$, which corresponds to measuring the radius as $\rho^2/m$ rather than $\rho/m$. The elementary computation above shows the scaling and is what we use; the uniform-in-$x$ version, which is what justifies using the bound at a data-chosen $x$, is the deep part of their result.

### The dual representation

For a general $\varphi$-divergence, the worst-case expectation has a dual that involves only the nominal distribution.

> **Theorem 18.13 (dual representation of divergence balls)**
>
> Let $P_0$ have finite support $\{s_1, \ldots, s_k\}$ with probabilities $q_i > 0$, let $Z$ be a random variable with values $z_i$, let $\rho > 0$, and let $\varphi^\ast(v) = \sup_{t \ge 0}\{vt - \varphi(t)\}$ be the convex conjugate of $\varphi$ (restricted to $t \ge 0$; assume it is finite, as for the examples below). Then, with the supremum taken over distributions $P$ supported on $\{s_1, \ldots, s_k\}$ (for $\chi^2$ and KL every $P$ with finite divergence is of this form; for divergences that charge mass outside the support, the formula describes only the reweightings),
>
> $\displaystyle\sup_{D_\varphi(P \| P_0) \le \rho}\mathbf{E}_PZ = \inf_{\alpha \ge 0,\ \eta \in \mathbf{R}}\Big\{\alpha\,\mathbf{E}_{P_0}\varphi^\ast\Big(\frac{Z - \eta}{\alpha}\Big) + \rho\alpha + \eta\Big\}$.

**Proof.** Parametrize $P$ by the likelihood ratios $w_i = p_i/q_i \ge 0$. The primal problem is: maximize $\sum_iq_iw_iz_i$ subject to $\sum_iq_iw_i = 1$, $\sum_iq_i\varphi(w_i) \le \rho$, $w \succeq 0$. It is a convex problem (linear objective, convex constraints). Attach $\eta$ to the equality and $\alpha \ge 0$ to the divergence constraint. The Lagrangian is

$$
L(w, \alpha, \eta) = \sum_iq_iw_iz_i - \eta\Big(\sum_iq_iw_i - 1\Big) - \alpha\Big(\sum_iq_i\varphi(w_i) - \rho\Big)
= \eta + \alpha\rho + \sum_iq_i\big(w_i(z_i - \eta) - \alpha\varphi(w_i)\big) .
$$

Maximizing over $w \succeq 0$ separates into one scalar problem per $i$. For $\alpha > 0$, $\sup_{w_i \ge 0}\{w_i(z_i - \eta) - \alpha\varphi(w_i)\} = \alpha\sup_{w_i \ge 0}\{w_i\tfrac{z_i - \eta}{\alpha} - \varphi(w_i)\} = \alpha\varphi^\ast\big(\tfrac{z_i - \eta}{\alpha}\big)$. So the dual function is $\eta + \alpha\rho + \alpha\,\mathbf{E}_{P_0}\varphi^\ast((Z - \eta)/\alpha)$ (at $\alpha = 0$ read it as its limit). Weak duality says the primal value is at most the dual function for every $\alpha \ge 0$, $\eta$. The point $w = \mathbf{1}$ ($P = P_0$) is strictly feasible, because $\sum_iq_i\varphi(1) = 0 < \rho$; by Slater's condition strong duality holds and the infimum of the dual function equals the primal supremum. ∎

The slides state the same formula for general $P_0$. Two consequences:

**The slides' example $\varphi(t) = \frac12(t^2 - 1)$.** Here $\varphi^\ast(v) = \sup_{t \ge 0}\{vt - \frac12t^2 + \frac12\}$; for $v \ge 0$ the maximizer is $t = v$, for $v < 0$ it is $t = 0$, so $\varphi^\ast(v) = \frac12(v)_+^2 + \frac12$, where $(v)_+ = \max\{v, 0\}$. Substituting,

$$
\sup_{P}\mathbf{E}_PZ = \inf_{\eta}\inf_{\alpha > 0}\Big\{\frac{\mathbf{E}_{P_0}(Z - \eta)_+^2}{2\alpha} + \alpha\big(\tfrac12 + \rho\big) + \eta\Big\}
= \inf_\eta\Big\{\sqrt{1 + 2\rho}\,\big(\mathbf{E}_{P_0}(Z - \eta)_+^2\big)^{1/2} + \eta\Big\},
$$

using the same AM–GM step as in Section 18.5 ($\inf_\alpha\{A/(2\alpha) + B\alpha\} = \sqrt{2AB}$ with $B = \frac12 + \rho$). Since $\mathbf{E}_{P_0}w^2 - 1 = \mathbf{E}_{P_0}(w - 1)^2$ when $\mathbf{E}_{P_0}w = 1$, this divergence is half the $\chi^2$-divergence. The result is a one-dimensional convex minimization in $\eta$ that touches only the nominal distribution: with $Z = f(x, S)$ it is jointly convex in $(x, \eta)$ when $f$ is convex in $x$, so the distributionally robust problem becomes an ordinary stochastic program, solvable by the sampling methods of Chapter 4.

**Kullback–Leibler.** For $\varphi(t) = t\log t - t + 1$ (KL up to terms that vanish when $\sum p_i = \sum q_i$), the dual becomes $\inf_{\alpha > 0}\{\alpha\log\mathbf{E}_{P_0}e^{Z/\alpha} + \alpha\rho\}$ (Exercise 15). Compare with the MGF constraint (16): the same perspective of the log-MGF appears, with $\log(1/\epsilon)$ in place of $\rho$. Chance-constraint approximations and divergence-based DRO are two faces of one convex-analytic object.

> **Worked example 18.11: worst-case reweighting of five samples**
>
> Five observed costs $f_i = 1, 2, 4, 3, 10$ (for one fixed decision $x$), $\chi^2$-divergence $\varphi(t) = (t - 1)^2$, radius $\rho/m$ with $\rho = 1$, $m = 5$.
>
> *Closed form.* Mean $4$; deviations $-3, -2, 0, -1, 6$ with squares summing to $50$; $\operatorname{Var}_5 = 10$, standard deviation $3.1623$. The worst case is $4 + \sqrt{1/5}\times 3.1623 = 4 + 1.4142 = 5.4142$.
>
> *Worst-case weights.* $p^\star = \frac15\mathbf{1} + \frac{\sqrt\rho}{m}\cdot\frac{f - 4\cdot\mathbf{1}}{\|f - 4\cdot\mathbf{1}\|_2} = 0.2 + 0.2\times\frac{(-3, -2, 0, -1, 6)}{7.0711} = (0.1151, 0.1434, 0.2, 0.1717, 0.3697)$. All weights are positive, so $p \succeq 0$ is inactive, and $\sum_ip^\star_if_i = 5.4142$. Nature moves weight toward the expensive outcome 10 and away from the cheap ones.
>
> *Dual check.* For $\varphi(t) = (t - 1)^2$ on $t \ge 0$: the maximizer of $vt - (t - 1)^2$ is $t = 1 + v/2$ when $v \ge -2$, giving $\varphi^\ast(v) = v + v^2/4$ (and $-1$ for $v < -2$). With $\eta = 4$ and $\alpha = \sqrt{\operatorname{Var}/(4\rho/m)} = \sqrt{10/0.8} = 3.5355$, every $v_i = (f_i - 4)/\alpha \ge -2$, $\mathbf{E}v = 0$ and $\mathbf{E}v^2 = 10/12.5 = 0.8$, so the dual objective is $3.5355\times 0.2 + 0.2\times 3.5355 + 4 = 0.7071 + 0.7071 + 4 = 5.4142$. Primal and dual agree, as Theorem 18.13 promises.
>
> *The slides' form.* The same set is $\{\frac12\chi^2 \le 0.1\}$, i.e. $\varphi(t) = \frac12(t^2 - 1)$ with radius $0.1$. Minimizing $\sqrt{1.2}\,\big(\mathbf{E}(f - \eta)_+^2\big)^{1/2} + \eta$ numerically gives $\eta^\star = -3.0711$ and the value $5.4142$ again.

## 18.9 Portfolio optimization revisited: does the robust bound cover the truth?

The slides close with a portfolio experiment. Returns $R \in \mathbf{R}^n$ with $n = 20$ are Gaussian, $R \sim \mathcal{N}(\mu, \Sigma)$, with $\mu$ and $\Sigma$ chosen randomly in the simulation; the feasible set is $\mathcal{X} = \{x \in \mathbf{R}^n \mid \mathbf{1}^Tx = 1,\ x \in [-10, 10]^n\}$, so leverage (short positions) is allowed. Given $m$ sampled returns $R_1, \ldots, R_m$, the slides recall the Markowitz-type problem

$$
\text{maximize}_{x \in \mathcal{X}}\quad \frac1m\sum_{i = 1}^{m}R_i^Tx - \sqrt{\rho/m}\,\sqrt{x^T\Sigma_mx},
\qquad
\Sigma_m = \frac1m\sum_{i = 1}^{m}(R_i - \bar R_m)(R_i - \bar R_m)^T .
$$

Section 18.8 explains where it comes from. The empirical variance of the portfolio returns $R_i^Tx$ is exactly $x^T\Sigma_mx$, so by the $\chi^2$ computation the objective is the *worst-case expected return* $\inf_{P \in \mathcal{P}_m}\mathbf{E}_P R^Tx$ over the $\chi^2$ ball of radius $\rho/m$ (whenever the nonnegativity of the weights is inactive): maximizing it is distributionally robust optimization, and its optimal value is a certified lower confidence bound on the expected return of the chosen portfolio. The slides compare, as the number of samples grows from 20 to $10^4$, the returns certified by the sample average approximation (SAA, which simply maximizes the sample mean), by this Markowitz/DRO problem, by the empirical-likelihood set ($\varphi = -\log t$), and by the true Gaussian model, at 95% confidence. Our copy of the slide preserves the axes and legend but not the curves, so instead of describing them we run a small version ourselves.

> **Worked example 18.12: coverage of SAA versus distributionally robust portfolios (beyond the course)**
>
> *Set-up.* Two assets with $\mu = (1.06, 1.04)$ and $\Sigma = \begin{bmatrix}0.04 & 0.006\\ 0.006 & 0.01\end{bmatrix}$; portfolios $x = (\theta, 1 - \theta)$ with $x \in [-10, 10]^2$, i.e. $\theta \in [-9, 10]$. For each sample size $m$ we draw 4000 independent data sets (seed 364). On each data set, SAA maximizes the sample mean (a linear function of $\theta$, so it picks an end point) and certifies that sample mean; DRO maximizes $\bar R_m^Tx - (1.6449/\sqrt m)\sqrt{x^T\Sigma_mx}$, i.e. $\sqrt\rho = \Phi^{-1}(0.95)$, and certifies that value. A data set is *covered* if the true expected return $\mu^Tx$ of the chosen portfolio is at least the certified value.
>
> | $m$ | SAA coverage | DRO coverage | SAA mean (certified $-$ true) | SAA mean true return | DRO mean true return |
> |---|---|---|---|---|---|
> | 20 | 0.178 | 0.829 | 0.298 | 1.113 | 1.068 |
> | 50 | 0.257 | 0.870 | 0.166 | 1.152 | 1.082 |
> | 100 | 0.338 | 0.910 | 0.089 | 1.185 | 1.102 |
> | 200 | 0.418 | 0.933 | 0.038 | 1.210 | 1.132 |
> | 500 | 0.496 | 0.949 | 0.002 | 1.236 | 1.191 |
> | 1000 | 0.483 | 0.950 | 0.002 | 1.240 | 1.230 |
> | 5000 | 0.501 | 0.947 | 0.000 | 1.240 | 1.240 |
>
> *Reading.* SAA's certificate is wrong more often than right: with 20 samples it overstates the return in 82% of data sets, and the certified value exceeds the true one by $0.30$ on average. This is the **optimizer's curse**: choosing the portfolio with the best sample mean selects the data sets in which noise looks favourable. The DRO certificate approaches the nominal 95% as $m$ grows. At small $m$ it falls short (83% at $m = 20$), because the CLT is only approximate there and, more importantly, the bound is evaluated at a portfolio chosen from the same data. At $m = 5000$ both methods choose the maximally leveraged $\theta = 10$, with true mean $1.24$; only the DRO method reports it honestly.

<!-- visual:f18-4 -->

The figure plots the two coverage curves against $m$ on a logarithmic axis, with a dashed line at the nominal 0.95. Notice how far the SAA curve stays from 0.95 even with thousands of samples (its certificate is a point estimate, right half the time at best), and how the DRO curve climbs to the line.

## 18.10 Assumptions, limitations and good practice

The methods of this chapter are only as good as their hypotheses. The points worth remembering:

- Chance constraints are non-convex in general (Worked example 18.1); every convex method here is a safe *approximation*, and the gap between it and the true constraint is a real cost (Worked examples 18.2 and 18.9, the multiplier table of Section 18.5).
- The exact Gaussian reformulation requires a linear constraint, a jointly Gaussian $U$ and $\epsilon \le \frac12$. Joint chance constraints ($\mathbf{Prob}(\text{all } f_i \le 0) \ge 1 - \epsilon$) are not covered by it; a simple safe route is to split $\epsilon$ among the constraints (by the union bound), at a cost in conservatism.
- VaR conventions differ between texts (losses versus returns, $\epsilon$ versus $1 - \epsilon$); check before comparing numbers.
- CVaR needs $\mathbf{E}|Z| < \infty$. Its sampled version is an LP, but its guarantee holds for the *empirical* distribution; out of sample it is approximate, and the number of samples needed grows as $\epsilon$ shrinks (you need many samples in the tail).
- The MGF approximation needs exponential moments. Heavy-tailed data (for which $\mathbf{E}\,e^{\lambda U} = \infty$) are not sub-Gaussian, and the approach then gives nothing; CVaR and moment-based DRO still apply.
- Sub-Gaussian bounds use independence. With correlated data, replace $\|\operatorname{diag}(\sigma)x\|_2$ by a bound valid for the dependence structure (for Gaussians, $\|\Sigma^{1/2}x\|_2$).
- Divergence balls around the empirical distribution only reweight the observed samples; they cannot imagine outcomes never seen. Moment sets can, but are conservative and lead to semi-infinite duals.
- The radius $\rho/m$ makes the DRO value an asymptotic confidence bound. For small $m$, or when $x$ is chosen from the same data, coverage can fall short of nominal (Worked example 18.12).

## 18.11 Exercises

1. **(Concept)** Let $U$ take each of the values $e_1, e_2, e_3 \in \mathbf{R}^3$ with probability $\tfrac13$ and $f(x, u) = u^Tx - 1$. Describe the set $\{x \mid \mathbf{Prob}(f(x, U) > 0) \le \epsilon\}$ for every $\epsilon \in (0, 1)$ and decide for which $\epsilon$ it is convex. For $\epsilon = \tfrac23$, use Theorem 18.1 with a set of probability $\tfrac13$ to find a convex safe approximation.
2. **(Computation)** $Z$ takes the values $-3, -1, 0, 2, 5$ with probabilities $0.2, 0.35, 0.25, 0.15, 0.05$. Compute $\mathbf{E}Z$, and $\operatorname{VaR}(Z; \epsilon)$ and $\operatorname{CVaR}(Z; \epsilon)$ for $\epsilon = 0.05, 0.1, 0.2$, and check each CVaR against the "average of the worst $\epsilon$-fraction".
3. **(Computation)** The coefficient vector $a$ of a constraint $a^Tx \le 10$ is Gaussian with mean $(1, 2)$ and covariance $\operatorname{diag}(0.25, 1)$. (a) For $x = (2, 3)$ compute $\mathbf{Prob}(a^Tx > 10)$. (b) Is the chance constraint satisfied for $\epsilon = 0.3$? For $\epsilon = 0.05$? What right-hand side would $x$ need for $\epsilon = 0.05$? (c) Now take mean $(1, 0)$, covariance $I$, right-hand side 1 and $\epsilon = 0.6$. Show that $(5, 20)$ and $(5, -20)$ satisfy the chance constraint but their midpoint does not.
4. **(Proof)** (a) Give a random variable with $\mathbf{Prob}(Z > 0) \le \epsilon$ but $\mathbf{Prob}(Z \ge 0) > \epsilon$. (b) Prove that $\operatorname{VaR}(Z; \epsilon) < 0$ implies $\mathbf{Prob}(Z \ge 0) \le \epsilon$. (c) Prove $\operatorname{VaR}(Z + c; \epsilon) = \operatorname{VaR}(Z; \epsilon) + c$ and $\operatorname{VaR}(\lambda Z; \epsilon) = \lambda\operatorname{VaR}(Z; \epsilon)$ for $\lambda > 0$.
5. **(Proof)** (a) Compute the perspective of $h(w) = w^2$ and prove its joint convexity from its Hessian. (b) Show that the perspectives of $[1 + w]_+$ and $e^w$ are $[\lambda + w]_+$ and $\lambda e^{w/\lambda}$. (c) Show that $g(x, \alpha) = e^{x/\alpha}$ (no factor $\alpha$ in front) is *not* jointly convex on $\mathbf{R} \times (0, \infty)$ by finding two points whose midpoint violates the convexity inequality.
6. **(Proof)** (Adapted from Exercise 12.3.) (a) Let $\varphi : \mathbf{R} \to \mathbf{R}_+$ be convex with $\varphi(x) \ge \mathbf{1}(x \le 0)$. Show there is $\alpha \in (0, \infty]$ with $\varphi(x) \ge [1 - x/\alpha]_+ \ge \mathbf{1}(x \le 0)$ for all $x$. (b) For any random $U$, any function $f(x, u)$ and any convex $\varphi : \mathbf{R} \to \mathbf{R}_+$ with $\varphi(z) \ge \mathbf{1}(z \ge 0)$, show there is $\alpha \in (0, \infty]$ with $\mathbf{Prob}(f(x, U) \ge t) \le \mathbf{E}[1 + (f(x, U) - t)/\alpha]_+ \le \mathbf{E}\,\varphi(f(x, U) - t)$. (c) Which $\alpha$ does the proof produce for $\varphi(z) = e^z$?
7. **(Computation)** Let $Z$ be uniform on $[-3, 1]$, so $\mathbf{Prob}(Z \ge 0) = 0.25$. (a) Show that $\mathbf{E}[1 + Z/\alpha]_+ = (1 + \alpha)^2/(8\alpha)$ for $0 < \alpha \le 3$ and find the best hinge bound. (b) Find the best exponential bound $\inf_{s > 0}\mathbf{E}\,e^{sZ}$ numerically. (c) Compute $\operatorname{CVaR}(Z; \epsilon)$ and the smallest $\epsilon$ with $\operatorname{CVaR}(Z; \epsilon) \le 0$; compare with (a).
8. **(Proof)** Using the variational formula, prove: (a) $\operatorname{CVaR}(Z + c; \epsilon) = \operatorname{CVaR}(Z; \epsilon) + c$; (b) $\operatorname{CVaR}(\lambda Z; \epsilon) = \lambda\operatorname{CVaR}(Z; \epsilon)$ for $\lambda > 0$; (c) $\operatorname{CVaR}(Z_1 + Z_2; \epsilon) \le \operatorname{CVaR}(Z_1; \epsilon) + \operatorname{CVaR}(Z_2; \epsilon)$. (d) For the two loans of Worked example 18.3 compute $\operatorname{CVaR}(Z_1; 0.05)$, $\operatorname{CVaR}(Z_1 + Z_2; 0.05)$ and $\operatorname{CVaR}(\tfrac12Z_1 + \tfrac12Z_2; 0.05)$, and contrast with VaR.
9. **(Computation)** Ten samples of a loss: $4, -1, 2, 7, 0, 3, -2, 5, 1, 6$. (a) Write the sample-CVaR LP for $\epsilon = 0.3$, find all minimizing $\beta$, the sample CVaR and the sample VaR. (b) Repeat for $\epsilon = 0.25$, where $\epsilon N$ is not an integer, and interpret the answer as a tail average.
10. **(Computation)** Let $U$ be uniform on $\{-1, 1\}^3$ and $x = (1, 2, 3)$. (a) List the distribution of $Z = U^Tx$ and compute $\mathbf{E}[Z - 1]_+$. (b) Compute $\operatorname{VaR}(Z; 0.25)$ and $\operatorname{CVaR}(Z; 0.25)$. (c) Compute the level $t$ certified by the sub-Gaussian MGF bound, $t = \sqrt{2\log(1/\epsilon)}\,\|x\|_2$, and order the three levels. (d) How many terms does the exact sum for $\mathbf{E}[U^Tx - \beta]_+$ have when $n = 50$?
11. **(Proof)** (a) Prove that $\inf_{\alpha > 0}\{A/(2\alpha) + B\alpha\} = \sqrt{2AB}$ for $A, B > 0$ by calculus, and find the minimizer. (b) For independent Gaussian $U_i \sim \mathcal{N}(\mu_i, \sigma_i^2)$, show that the MGF constraint (16) for $f = U^Tx - t$ is *exactly* $\mu^Tx + \sqrt{2\log(1/\epsilon)}\,\|\operatorname{diag}(\sigma)x\|_2 \le t$. (c) Use Corollary 18.10 to deduce, without any numerical computation, that $\sqrt{2\log(1/\epsilon)} \ge \phi(z_\epsilon)/\epsilon \ge z_\epsilon$ for all $\epsilon \in (0, \tfrac12]$, where $z_\epsilon = \Phi^{-1}(1 - \epsilon)$.
12. **(Computation)** $U$ equals $-1$ with probability $\tfrac23$ and $2$ with probability $\tfrac13$. (a) Check $\mathbf{E}U = 0$ and compute $\operatorname{Var}U$. (b) Verify Hoeffding's lemma at $\lambda = 1$ and $\lambda = -1$. (c) For 50 independent copies, bound $\mathbf{Prob}(\sum_iU_i \ge 15)$ by Hoeffding's inequality and by Cantelli's bound $\operatorname{Var}/(\operatorname{Var} + t^2)$ (Exercise 13). (d) Repeat (c) for $t = 30$. Which bound is better, and why?
13. **(Proof)** (Cantelli's inequality as a moment DRO.) Let $Z$ have mean 0 and variance $\sigma^2 > 0$, and $t > 0$. (a) With $c = \sigma^2/t$, show that $q(z) = (z + c)^2/(t + c)^2$ satisfies $q(z) \ge \mathbf{1}(z \ge t)$ and $\mathbf{E}\,q(Z) = \sigma^2/(\sigma^2 + t^2)$, so $\mathbf{Prob}(Z \ge t) \le \sigma^2/(\sigma^2 + t^2)$. (b) Show that a two-point distribution attains the bound. (c) Evaluate for $\sigma = 1$, $t = 2$, and compare with Chebyshev and with the Gaussian value. (d) Deduce the multiplier $\kappa = \sqrt{(1 - \epsilon)/\epsilon}$ of Section 18.7 and evaluate it at $\epsilon = 0.05$ and $0.01$.
14. **(Computation)** Samples $S = (2, 5, 3, 8, 7)$, $\rho = 1.96$. (a) Compute the CLT confidence interval $\bar S_m \pm \frac{\rho}{\sqrt m}\sqrt{\operatorname{Var}_m(S)}$. (b) Find the vector $u \in U_\rho$ attaining the upper end, and the corresponding weights $p_i = (1 + u_i)/m$. (c) Are these weights a probability vector? What does this say about using $\mathcal{P}_{m, \rho}$ with $\rho > 1$ as a set of distributions?
15. **(Derivation)** (a) For $\varphi(t) = t\log t - t + 1$ show $\varphi^\ast(v) = e^v - 1$. (b) Use Theorem 18.13 and minimize over $\eta$ in closed form to show $\sup_{D_\varphi(P \| P_0) \le \rho}\mathbf{E}_PZ = \inf_{\alpha > 0}\{\alpha\log\mathbf{E}_{P_0}e^{Z/\alpha} + \alpha\rho\}$. (c) For $Z \in \{0, 1, 4\}$ with $P_0$-probabilities $(0.5, 0.3, 0.2)$ and $\rho = 0.1$, compute the worst-case expectation and the worst-case distribution, and check that its KL divergence from $P_0$ is $0.1$.
16. **(Application)** (Adapted from Exercise 12.4.) Two assets have independent Gaussian returns with means $(1.14, 1.05)$ and standard deviations $(0.15, 0.05)$; $x = (\theta, 1 - \theta)$ with $\theta \in [0, 1]$; maximize $t$ subject to $\mathbf{Prob}(R^Tx \le t) \le 0.05$. (a) Derive the three safe or exact formulations (MGF with $\varphi = e^w$, CVaR with $\varphi = (1 + w)_+$, exact Gaussian) and show each is "maximize $\mu^Tx - \kappa\,\|x\|_\Sigma$". (b) Solve each in closed form. (c) Give the true probability that $R^Tx^\star \le t^\star$ for each solution, and explain the results in two sentences.
17. **(Application)** Costs $f = (1, 2, 4, 3, 10)$ on five equally likely samples, $\chi^2$ set $\{p \succeq 0,\ \mathbf{1}^Tp = 1,\ m\|p - \frac1m\mathbf{1}\|_2^2 \le \rho/m\}$ with $\rho = 9$. (a) Show that the formula $\bar f + \sqrt{\rho/m}\,\mathrm{sd}$ corresponds to weights with a negative entry, and find the largest $\rho$ for which the formula is valid. (b) Solve the worst-case problem with $p_1 = 0$ and give the worst-case value and weights. (c) Verify optimality through the KKT conditions.

### Solutions

> **Solution 18.1**
>
> Let $k(x)$ be the number of coordinates with $x_i > 1$. Each coordinate is "tested" with probability $\tfrac13$, so $\mathbf{Prob}(U^Tx > 1) = k(x)/3$, and the chance constraint is $k(x) \le 3\epsilon$.
>
> For $\epsilon < \tfrac13$: $k(x) = 0$, i.e. $x_1, x_2, x_3 \le 1$, a convex set. For $\tfrac13 \le \epsilon < \tfrac23$: $k(x) \le 1$. Not convex: $(3, 0, 0)$ and $(0, 3, 0)$ have $k = 1$, their midpoint $(1.5, 1.5, 0)$ has $k = 2$. For $\tfrac23 \le \epsilon < 1$: $k(x) \le 2$. Not convex: $(3, 3, 0)$ and $(0, 3, 3)$ have $k = 2$, the midpoint $(1.5, 3, 1.5)$ has $k = 3$.
>
> For $\epsilon = \tfrac23$, the set $\mathcal{U} = \{e_1\}$ has probability $\tfrac13 = 1 - \epsilon$, and $\sup_{u \in \mathcal{U}}(u^Tx - 1) = x_1 - 1$. Theorem 18.1 says $x_1 \le 1$ is a convex safe approximation; indeed it forces $k(x) \le 2$. Any of the three choices $\{e_i\}$ works; none of them captures the whole feasible set.

> **Solution 18.2**
>
> $\mathbf{E}Z = 0.2(-3) + 0.35(-1) + 0 + 0.15(2) + 0.05(5) = -0.6 - 0.35 + 0.3 + 0.25 = -0.4$.
>
> Exceedance probabilities: $\mathbf{Prob}(Z > \gamma) = 0.8$ on $[-3, -1)$, $0.45$ on $[-1, 0)$, $0.2$ on $[0, 2)$, $0.05$ on $[2, 5)$, $0$ from 5.
>
> $\epsilon = 0.05$: smallest $\gamma$ with exceedance $\le 0.05$ is $2$, so $\operatorname{VaR} = 2$; $\mathbf{E}[Z - 2]_+ = 0.05 \times 3 = 0.15$, $\operatorname{CVaR} = 2 + 0.15/0.05 = 5$. Worst 5% is the atom at 5: average 5. ✓
>
> $\epsilon = 0.1$: exceedance on $[0, 2)$ is $0.2 > 0.1$, so again $\operatorname{VaR} = 2$; $\operatorname{CVaR} = 2 + 0.15/0.1 = 3.5$. Worst 10%: 5% at 5 and 5% at 2: $(0.25 + 0.1)/0.1 = 3.5$. ✓
>
> $\epsilon = 0.2$: exceedance at $\gamma = 0$ is exactly $0.2$, so $\operatorname{VaR} = 0$; $\mathbf{E}[Z]_+ = 0.15 \times 2 + 0.05 \times 5 = 0.55$, $\operatorname{CVaR} = 0.55/0.2 = 2.75$. Worst 20%: the atoms at 2 and 5, $(0.3 + 0.25)/0.2 = 2.75$. ✓ In every case $\mathbf{E}Z \le \operatorname{VaR} \le \operatorname{CVaR}$.

> **Solution 18.3**
>
> (a) $a^Tx$ has mean $1 \cdot 2 + 2 \cdot 3 = 8$ and variance $0.25 \cdot 4 + 1 \cdot 9 = 10$, standard deviation $\sqrt{10} = 3.1623$. So $\mathbf{Prob}(a^Tx > 10) = \Phi(-2/3.1623) = \Phi(-0.6325) = 0.2635$.
>
> (b) $0.2635 \le 0.3$: satisfied for $\epsilon = 0.3$. Not for $\epsilon = 0.05$. By Theorem 18.3 the right-hand side must be at least $8 + 1.6449 \times 3.1623 = 13.2015$.
>
> (c) With mean $(1, 0)$, $\Sigma = I$ and $\epsilon = 0.6$, Theorem 18.3 says the chance constraint is $x_1 + \Phi^{-1}(0.4)\|x\|_2 \le 1$ with $\Phi^{-1}(0.4) = -0.2533$. At $(5, \pm 20)$: $\|x\|_2 = \sqrt{425} = 20.616$ and $5 - 0.2533 \times 20.616 = -0.2229 \le 1$: feasible. At the midpoint $(5, 0)$: $5 - 0.2533 \times 5 = 3.7333 > 1$: infeasible. The negative multiplier makes the left side a concave function of $x$, whose sublevel sets need not be convex.

> **Solution 18.4**
>
> (a) $Z = 0$ with probability one: $\mathbf{Prob}(Z > 0) = 0 \le \epsilon$, but $\mathbf{Prob}(Z \ge 0) = 1$.
>
> (b) Let $v = \operatorname{VaR}(Z; \epsilon) < 0$. By the proof of Theorem 18.2, $\mathbf{Prob}(Z \le v) \ge 1 - \epsilon$. Since $v < 0$, $\{Z \ge 0\} \subseteq \{Z > v\}$, so $\mathbf{Prob}(Z \ge 0) \le \mathbf{Prob}(Z > v) = 1 - \mathbf{Prob}(Z \le v) \le \epsilon$.
>
> (c) $\mathbf{Prob}(Z + c > \gamma) = \mathbf{Prob}(Z > \gamma - c)$, so $\gamma$ is in the defining set for $Z + c$ iff $\gamma - c$ is in the set for $Z$; the infimum shifts by $c$. For $\lambda > 0$, $\mathbf{Prob}(\lambda Z > \gamma) = \mathbf{Prob}(Z > \gamma/\lambda)$, so the defining set for $\lambda Z$ is $\lambda$ times that for $Z$, and the infimum scales by $\lambda$. (So what fails in Worked example 18.3 is subadditivity, not homogeneity.)

> **Solution 18.5**
>
> (a) $h_{\rm per}(w, \lambda) = \lambda(w/\lambda)^2 = w^2/\lambda$. Its Hessian is $\begin{bmatrix}2/\lambda & -2w/\lambda^2\\ -2w/\lambda^2 & 2w^2/\lambda^3\end{bmatrix} = \frac{2}{\lambda^3}\begin{bmatrix}\lambda\\ -w\end{bmatrix}\begin{bmatrix}\lambda & -w\end{bmatrix}$, a nonnegative multiple of an outer product, hence positive semidefinite for $\lambda > 0$.
>
> (b) $\lambda[1 + w/\lambda]_+ = [\lambda + w]_+$ because multiplying by $\lambda > 0$ commutes with taking the maximum with 0. And $\lambda e^{w/\lambda}$ is the definition with $h = \exp$.
>
> (c) At $(0, 1)$, $g = 1$; its Hessian there is $\begin{bmatrix}1 & -1\\ -1 & 0\end{bmatrix}$ (in general $g_{xx} = g/\alpha^2$, $g_{x\alpha} = -g(1/\alpha^2 + x/\alpha^3)$, $g_{\alpha\alpha} = g(x^2/\alpha^4 + 2x/\alpha^3)$, and the determinant is $-g^2/\alpha^4 < 0$ everywhere). Along the direction $(1, 1)$ the curvature is $1 - 2 = -1 < 0$. Concretely, take $(0.5, 1.5)$ and $(-0.5, 0.5)$, with midpoint $(0, 1)$: $g(0.5, 1.5) = e^{1/3} = 1.3956$, $g(-0.5, 0.5) = e^{-1} = 0.3679$, average $0.8817 < g(0, 1) = 1$. The convexity inequality fails, which is why the slides multiply by $\alpha$ and use the perspective.

> **Solution 18.6**
>
> (a) Let $\psi(z) = \varphi(-z)$. It is convex, nonnegative, and $\psi(z) = \varphi(-z) \ge \mathbf{1}(-z \le 0) = \mathbf{1}(z \ge 0)$. Theorem 18.6 gives $\alpha \in (0, \infty]$ with $\psi(z) \ge [1 + z/\alpha]_+ \ge \mathbf{1}(z \ge 0)$. Substituting $z = -x$: $\varphi(x) \ge [1 - x/\alpha]_+ \ge \mathbf{1}(x \le 0)$.
>
> (b) Theorem 18.6 gives $\alpha$ with $\varphi(z) \ge [1 + z/\alpha]_+ \ge \mathbf{1}(z \ge 0)$ for all $z$. Put $z = f(x, U) - t$ and take expectations: $\mathbf{Prob}(f(x, U) \ge t) = \mathbf{E}\,\mathbf{1}(f(x, U) - t \ge 0) \le \mathbf{E}[1 + (f(x, U) - t)/\alpha]_+ \le \mathbf{E}\,\varphi(f(x, U) - t)$. (If $\alpha = \infty$ the middle term is 1, which trivially bounds a probability.) Nothing about $f$ or $U$ was used: the statement is pointwise before expectations.
>
> (c) The subgradient of $e^z$ at 0 is $g = 1$, so $\alpha = 1/g = 1$: $e^z \ge [1 + z]_+$, the inequality used in Corollary 18.10.

> **Solution 18.7**
>
> (a) For $0 < \alpha \le 3$: $Z + \alpha > 0$ exactly on $(-\alpha, 1]$, an interval inside $[-3, 1]$ where the density is $\tfrac14$. So $\mathbf{E}[Z + \alpha]_+ = \frac14\int_{-\alpha}^{1}(z + \alpha)\,dz = \frac14\cdot\frac{(1 + \alpha)^2}{2} = \frac{(1 + \alpha)^2}{8}$, and $\mathbf{E}[1 + Z/\alpha]_+ = (1 + \alpha)^2/(8\alpha)$. Its derivative is $\frac{2(1 + \alpha)\alpha - (1 + \alpha)^2}{8\alpha^2} = \frac{(1 + \alpha)(\alpha - 1)}{8\alpha^2}$, zero at $\alpha = 1$, giving $4/8 = 0.5$. For $\alpha > 3$, $Z + \alpha > 0$ always and the bound is $(\alpha - 1)/\alpha > \tfrac23$. Best hinge bound: $0.5$.
>
> (b) $\mathbf{E}\,e^{sZ} = \frac14\int_{-3}^{1}e^{sz}dz = \frac{e^{s} - e^{-3s}}{4s}$. Numerical minimization gives $s^\star = 0.8984$ ($\alpha = 1.1131$) and the bound $0.6646$, worse than the hinge, as Theorem 18.6 predicts.
>
> (c) $Z$ is continuous, so CVaR is the mean of the top $\epsilon$-fraction, the uniform interval $[1 - 4\epsilon, 1]$: $\operatorname{CVaR}(Z; \epsilon) = 1 - 2\epsilon$. It is $\le 0$ iff $\epsilon \ge 0.5$, matching (a): the best hinge bound is the smallest $\epsilon$ that the CVaR constraint certifies.

> **Solution 18.8**
>
> Write $h_Z(\beta) = \beta + \frac1\epsilon\mathbf{E}[Z - \beta]_+$.
>
> (a) $h_{Z + c}(\beta) = \beta + \frac1\epsilon\mathbf{E}[Z - (\beta - c)]_+ = h_Z(\beta - c) + c$. Infimum over $\beta$ (equivalently over $\beta - c$) gives the claim.
>
> (b) $h_{\lambda Z}(\beta) = \beta + \frac1\epsilon\mathbf{E}[\lambda Z - \beta]_+ = \lambda\big(\beta/\lambda + \frac1\epsilon\mathbf{E}[Z - \beta/\lambda]_+\big) = \lambda h_Z(\beta/\lambda)$, using $[\lambda y]_+ = \lambda[y]_+$.
>
> (c) For any $\beta_1, \beta_2$, since $[y_1 + y_2]_+ \le [y_1]_+ + [y_2]_+$: $h_{Z_1 + Z_2}(\beta_1 + \beta_2) \le h_{Z_1}(\beta_1) + h_{Z_2}(\beta_2)$. The left side is at least $\operatorname{CVaR}(Z_1 + Z_2)$; take infima over $\beta_1$ and $\beta_2$ on the right.
>
> (d) $Z_1$: $\operatorname{VaR} = 0$, $\mathbf{E}[Z_1]_+ = 0.04$, $\operatorname{CVaR} = 0.04/0.05 = 0.8$. $Z_1 + Z_2$ takes $0, 1, 2$ with probabilities $0.9216, 0.0768, 0.0016$; $\operatorname{VaR} = 1$, $\mathbf{E}[Z_1 + Z_2 - 1]_+ = 0.0016$, $\operatorname{CVaR} = 1 + 0.0016/0.05 = 1.032 \le 0.8 + 0.8 = 1.6$. By (b), $\operatorname{CVaR}(\tfrac12(Z_1 + Z_2)) = 0.516 \le 0.8$: diversification helps, unlike VaR, which went from 0 to $\tfrac12$.

> **Solution 18.9**
>
> (a) LP: minimize $\beta + \frac{1}{3}\sum_{j = 1}^{10}s_j$ subject to $s_j \ge z_j - \beta$, $s_j \ge 0$ (here $\epsilon N = 3$). Sorted samples: $7, 6, 5, 4, 3, 2, 1, 0, -1, -2$. The slope of $h(\beta) = \beta + \frac13\sum_j[z_j - \beta]_+$ is $1 - \frac13\#\{z_j > \beta\}$: it is $0$ for $\beta \in (4, 5)$ (three samples above), negative below 4, positive above 5. Minimizers: $\beta \in [4, 5]$. Value at $\beta = 5$: $5 + \frac13(2 + 1) = 6$; at $\beta = 4$: $4 + \frac13(3 + 2 + 1) = 6$. Sample CVaR $= 6 = (7 + 6 + 5)/3$; sample VaR $= 4$ (exceeded by 3 of 10 samples).
>
> (b) $\epsilon N = 2.5$: slope $1 - \#\{z_j > \beta\}/2.5$ is $-0.2$ when three samples exceed $\beta$ (for $\beta \in [4, 5)$) and $+0.2$ when two do ($\beta \in [5, 6)$), so $\beta = 5$ is the unique minimizer, with $h(5) = 5 + (2 + 1)/2.5 = 6.2$. Tail average of the worst 25%, i.e. 2.5 samples: $(7 + 6 + 0.5 \times 5)/2.5 = 15.5/2.5 = 6.2$. ✓ Half of the atom at 5 is counted, the "splitting an atom" rule of Worked example 18.6. The sample VaR is $5$.

> **Solution 18.10**
>
> (a) The eight sign patterns give $\pm1 \pm 2 \pm 3 \in \{6, 0, 2, -4, 4, -2, 0, -6\}$, each with probability $\tfrac18$: values $6, 4, 2$ once each, $0$ twice, $-2, -4, -6$ once each. $\mathbf{E}[Z - 1]_+ = (5 + 3 + 1)/8 = 1.125$.
>
> (b) $\mathbf{Prob}(Z > \gamma)$ is $\tfrac28 = 0.25$ for $\gamma \in [2, 4)$ and $\tfrac38$ for $\gamma \in [0, 2)$, so $\operatorname{VaR}(Z; 0.25) = 2$. $\mathbf{E}[Z - 2]_+ = (4 + 2)/8 = 0.75$, $\operatorname{CVaR} = 2 + 0.75/0.25 = 5$ (average of the top two outcomes, 6 and 4).
>
> (c) The signs are bounded in $[-1, 1]$ with mean 0, so $\sigma_i = 1$ and $t = \sqrt{2\log 4}\,\|x\|_2 = 1.6651 \times \sqrt{14} = 6.2303$. Order: $2 \le 5 \le 6.2303$. The MGF level exceeds even the largest possible value 6: safe, but useless here. The constants in sub-Gaussian bounds are meant for many summands, not three.
>
> (d) $2^{50} = 1.1259 \times 10^{15}$ sign patterns.

> **Solution 18.11**
>
> (a) $g(\alpha) = A/(2\alpha) + B\alpha$ has $g'(\alpha) = -A/(2\alpha^2) + B$, zero at $\alpha^\star = \sqrt{A/(2B)}$, and $g'' = A/\alpha^3 > 0$, so this is the minimum: $g(\alpha^\star) = \frac{A}{2}\sqrt{\frac{2B}{A}} + B\sqrt{\frac{A}{2B}} = \sqrt{\frac{AB}{2}} + \sqrt{\frac{AB}{2}} = \sqrt{2AB}$.
>
> (b) For Gaussians $\log\mathbf{E}\,e^{\lambda U_i} = \lambda\mu_i + \lambda^2\sigma_i^2/2$ exactly, so the inequality in the sub-Gaussian derivation of Section 18.5 is an equality: $\alpha\log\mathbf{E}\,e^{(U^Tx - t)/\alpha} = \mu^Tx - t + \|\operatorname{diag}(\sigma)x\|_2^2/(2\alpha)$. Adding $\alpha\log(1/\epsilon)$ and minimizing with (a) gives exactly $\mu^Tx - t + \sqrt{2\log(1/\epsilon)}\,\|\operatorname{diag}(\sigma)x\|_2$ (the case $\|\operatorname{diag}(\sigma)x\|_2 = 0$ is the deterministic case).
>
> (c) Fix $x$ with $s = \|\operatorname{diag}(\sigma)x\|_2 > 0$ and $\mu^Tx = 0$, so $Z = U^Tx - t \sim \mathcal{N}(-t, s^2)$. The three constraints are $\kappa s \le t$ with $\kappa = \kappa_{\rm MGF}$, $\kappa_{\rm CVaR} = \phi(z_\epsilon)/\epsilon$ (Section 18.4) and $\kappa_{\rm exact} = z_\epsilon$. Corollary 18.10 and Theorem 18.7(d) say MGF-feasible $\Rightarrow$ CVaR-feasible $\Rightarrow$ chance-feasible for *every* $t$. Take $t = \kappa_{\rm MGF}s$: it is MGF-feasible, hence $\kappa_{\rm CVaR}s \le \kappa_{\rm MGF}s$; similarly with $t = \kappa_{\rm CVaR}s$. Dividing by $s$ gives the chain.

> **Solution 18.12**
>
> (a) $\mathbf{E}U = \tfrac23(-1) + \tfrac13(2) = 0$; $\operatorname{Var}U = \mathbf{E}U^2 = \tfrac23 + \tfrac43 = 2$.
>
> (b) Here $b - a = 3$, so the lemma claims $\mathbf{E}\,e^{\lambda U} \le e^{9\lambda^2/8}$. At $\lambda = 1$: $\tfrac23e^{-1} + \tfrac13e^{2} = 0.2453 + 2.4630 = 2.7083 \le e^{1.125} = 3.0802$. At $\lambda = -1$: $\tfrac23e + \tfrac13e^{-2} = 1.8122 + 0.0451 = 1.8573 \le 3.0802$.
>
> (c) Hoeffding: $\exp(-2 \times 15^2/(50 \times 9)) = e^{-1} = 0.3679$. The sum has variance $50 \times 2 = 100$, and Cantelli gives $100/(100 + 225) = 0.3077$: better.
>
> (d) $t = 30$: Hoeffding $\exp(-2 \times 900/450) = e^{-4} = 0.0183$; Cantelli $100/1000 = 0.1$. Now Hoeffding is far better. Explanation: Hoeffding uses only the range (equivalent to variance $9/4 = 2.25$, slightly more than the true 2) but has exponential decay in $t^2$; Cantelli uses the exact variance but decays only like $1/t^2$. Near the centre the better constant wins; in the tail the better decay wins.

> **Solution 18.13**
>
> (a) $q \ge 0$ everywhere. For $z \ge t$: $z + c \ge t + c > 0$, so $q(z) \ge 1$. Hence $q(z) \ge \mathbf{1}(z \ge t)$. Expanding, $\mathbf{E}(Z + c)^2 = \sigma^2 + c^2$ (as $\mathbf{E}Z = 0$), so $\mathbf{E}\,q(Z) = (\sigma^2 + c^2)/(t + c)^2$. With $c = \sigma^2/t$: $\sigma^2 + c^2 = \sigma^2(t^2 + \sigma^2)/t^2$ and $(t + c)^2 = (t^2 + \sigma^2)^2/t^2$; the ratio is $\sigma^2/(\sigma^2 + t^2)$. Taking expectations of $q \ge \mathbf{1}(\cdot \ge t)$ gives the bound. (In the language of Section 18.7, $q$ is a dual-feasible quadratic majorant $r + z_1s + z_2s^2$.)
>
> (b) Let $Z = t$ with probability $p = \sigma^2/(\sigma^2 + t^2)$ and $Z = -\sigma^2/t$ with probability $1 - p = t^2/(\sigma^2 + t^2)$. Mean: $pt - (1 - p)\sigma^2/t = \frac{\sigma^2t - t\sigma^2}{\sigma^2 + t^2} = 0$. Variance: $pt^2 + (1 - p)\sigma^4/t^2 = \frac{\sigma^2t^2 + \sigma^4}{\sigma^2 + t^2} = \sigma^2$. And $\mathbf{Prob}(Z \ge t) = p$: the bound is attained, so it is the worst case over the moment set.
>
> (c) $\sigma = 1$, $t = 2$: Cantelli $1/5 = 0.2$; Chebyshev $1/4 = 0.25$; Gaussian $\Phi(-2) = 0.0228$.
>
> (d) $\sigma^2/(\sigma^2 + t^2) \le \epsilon \iff \sigma^2(1 - \epsilon) \le \epsilon t^2 \iff t \ge \sigma\sqrt{(1 - \epsilon)/\epsilon}$. At $\epsilon = 0.05$: $\sqrt{19} = 4.3589$; at $\epsilon = 0.01$: $\sqrt{99} = 9.9499$ (against $1.6449$ and $2.3263$ for a known Gaussian).

> **Solution 18.14**
>
> (a) $\bar S = 5$; deviations $-3, 0, -2, 3, 2$; squares sum to $26$; $\operatorname{Var}_5 = 5.2$, $\sqrt{5.2} = 2.2804$; half-width $\frac{1.96}{\sqrt5} \times 2.2804 = 0.8765 \times 2.2804 = 1.9988$. Interval $[3.0012, 6.9988]$.
>
> (b) $u = \rho(S - \bar S\mathbf{1})/\|S - \bar S\mathbf{1}\|_2 = 1.96\,(-3, 0, -2, 3, 2)/5.0990 = (-1.1532, 0, -0.7688, 1.1532, 0.7688)$, which sums to 0 and has norm $1.96$. Weights $p = (1 + u)/5 = (-0.0306, 0.2, 0.0462, 0.4306, 0.3538)$, and $\sum_ip_iS_i = 6.9988$. ✓
>
> (c) No: $p_1 < 0$. With $\rho > 1$ the set $\mathcal{P}_{m, \rho}$ contains vectors that are not probability distributions. For a confidence interval for the mean this does not matter, but as a DRO set one must add $p \succeq 0$, which lowers the worst case slightly and keeps the objective convex in $x$.

> **Solution 18.15**
>
> (a) $\varphi^\ast(v) = \sup_{t \ge 0}\{vt - t\log t + t - 1\}$. The derivative $v - \log t$ vanishes at $t = e^v$ (the function is concave in $t$), giving $ve^v - ve^v + e^v - 1 = e^v - 1$.
>
> (b) The dual objective is $G(\alpha, \eta) = \alpha\,\mathbf{E}(e^{(Z - \eta)/\alpha} - 1) + \alpha\rho + \eta$. For fixed $\alpha > 0$, $\partial G/\partial\eta = -\mathbf{E}\,e^{(Z - \eta)/\alpha} + 1 = 0$ gives $e^{\eta/\alpha} = \mathbf{E}\,e^{Z/\alpha}$, i.e. $\eta = \alpha\log\mathbf{E}\,e^{Z/\alpha}$ ($G$ is convex in $\eta$, so this is the minimum). Then $\mathbf{E}\,e^{(Z - \eta)/\alpha} = 1$ and $G = 0 + \alpha\rho + \alpha\log\mathbf{E}\,e^{Z/\alpha}$.
>
> (c) Minimizing $\alpha\log(0.5 + 0.3e^{1/\alpha} + 0.2e^{4/\alpha}) + 0.1\alpha$ numerically gives $\alpha^\star = 3.8292$ and the worst-case expectation $1.8267$ (the nominal mean is $1.1$). The worst case is the exponentially tilted distribution $p_i \propto q_ie^{z_i/\alpha^\star}$: $p = (0.3429, 0.2672, 0.3899)$, with $\mathbf{E}_pZ = 0.2672 + 4 \times 0.3899 = 1.8267$ and $\sum_ip_i\log(p_i/q_i) = 0.1000$.

> **Solution 18.16**
>
> (a) With $Z = t - R^Tx$, the chance constraint is $\mathbf{Prob}(Z \ge 0) \le \epsilon$. MGF: $\mathbf{E}\,e^{Z/\alpha} = \exp((t - \mu^Tx)/\alpha + \|x\|_\Sigma^2/(2\alpha^2))$, and the perspective constraint minimized over $\alpha$ (Exercise 11) is $t \le \mu^Tx - \sqrt{2\log(1/\epsilon)}\,\|x\|_\Sigma$. CVaR: $Z$ is Gaussian with mean $t - \mu^Tx$ and standard deviation $\|x\|_\Sigma$, and the CVaR constraint is $t - \mu^Tx + \frac{\phi(z_\epsilon)}{\epsilon}\|x\|_\Sigma \le 0$. Exact: Theorem 18.3 gives $t \le \mu^Tx - z_\epsilon\|x\|_\Sigma$. So each is: maximize $\mu^Tx - \kappa\|x\|_\Sigma$ with $\kappa = 2.4477, 2.0627, 1.6449$.
>
> (b) As in Worked example 18.4 with $a = 0.0225$, $b = 0.0025$, $S = 0.025$, $c = 0.09$: $\theta^\star = (b + c\sqrt{ab/D})/S$ with $D = \kappa^2S - c^2$. Exact: $D = 0.05954$, $\theta^\star = 0.2107$, $t^\star = 0.9858$. CVaR: $D = 0.09827$, $\theta^\star = 0.1861$, $t^\star = 0.9650$. MGF: $D = 0.14169$, $\theta^\star = 0.1717$, $t^\star = 0.9461$. All three have $D > 0$ and $\theta^\star \in [0, 1]$.
>
> (c) For a Gaussian, $\mathbf{Prob}(R^Tx \le \mu^Tx - \kappa\|x\|_\Sigma) = \Phi(-\kappa)$ whatever $x$ is: $0.05$, $0.0196$ and $0.0072$. Two-sentence explanation: all three methods produce a valid guarantee, but the safe approximations guarantee a lower floor than necessary and hold more of the safe asset, because their multiplier $\kappa$ exceeds the exact $1.6449$. The MGF bound is the most conservative, CVaR lies in between, exactly as Corollary 18.10 orders them.

> **Solution 18.17**
>
> (a) The formula's weights are $p = \frac15\mathbf{1} + \frac{\sqrt\rho}{5}\,\frac{f - 4\cdot\mathbf{1}}{\|f - 4\cdot\mathbf{1}\|_2}$ with $\|f - 4\cdot\mathbf{1}\|_2 = \sqrt{50}$. For $\rho = 9$: $p_1 = 0.2 + 0.6 \times (-3)/7.0711 = -0.0546 < 0$. The formula is valid while $p_1 \ge 0$, i.e. $\sqrt\rho \le 0.2 \times 5 \times \sqrt{50}/3$, $\rho \le 50/9 = 5.5556$. Its value for $\rho = 9$, $4 + \sqrt{9/5}\times\sqrt{10} = 8.2426$, is not attained by any distribution.
>
> (b) Fix $p_1 = 0$; then $(p_1 - 0.2)^2 = 0.04$ and the remaining weights $q = (p_2, \ldots, p_5)$ satisfy $\mathbf{1}^Tq = 1$, $\|q - 0.2\cdot\mathbf{1}\|_2^2 \le 0.36 - 0.04 = 0.32$ (the constraint $5\|p - 0.2\|^2 \le 9/5$ means $\|p - 0.2\|^2 \le 0.36$). Write $q = 0.25\cdot\mathbf{1} + v$ with $\mathbf{1}^Tv = 0$: then $\|q - 0.2\cdot\mathbf{1}\|_2^2 = 4(0.05)^2 + \|v\|_2^2$ (the cross term vanishes), so $\|v\|_2 \le \sqrt{0.31} = 0.5568$. The remaining costs $(2, 4, 3, 10)$ have mean $4.75$ and deviations $d = (-2.75, -0.75, -1.75, 5.25)$ with $\|d\|_2 = \sqrt{38.75} = 6.2249$. Maximizing $4.75 + d^Tv$ gives $v = 0.5568\,d/6.2249$, so $q = (0.0040, 0.1829, 0.0935, 0.7196)$, all positive, and the value $4.75 + 0.5568 \times 6.2249 = 8.2159$.
>
> (c) KKT for maximizing $f^Tp$ with multipliers $\lambda \ge 0$ (ball), $\tau$ (sum) and $\nu \succeq 0$ (signs): $f_i - 2\lambda(p_i - 0.2) - \tau + \nu_i = 0$, $\nu_ip_i = 0$. For $i = 2, \ldots, 5$ ($p_i > 0$, $\nu_i = 0$): $p_i - 0.2 = 0.05 + s(f_i - 4.75)$ with $s = 0.5568/6.2249 = 0.08944$, so $f_i = 2\lambda(p_i - 0.2) + \tau$ with $2\lambda = 1/s = 11.1803$ and $\tau = 4.75 - 11.1803 \times 0.05 = 4.1910$. For $i = 1$: $\nu_1 = 2\lambda(0 - 0.2) + \tau - f_1 = -2.2361 + 4.1910 - 1 = 0.9549 \ge 0$. The ball constraint is tight ($\lambda > 0$). All KKT conditions hold for this convex problem, so the point is optimal. Nature would like to give the cheapest outcome negative weight; the sign constraint stops it, and the worst case is $8.2159 < 8.2426$.

## 18.12 Summary

A chance constraint $\mathbf{Prob}(f(x, U) > 0) \le \epsilon$ asks a constraint to fail rarely rather than never. It is equivalent to $\operatorname{VaR}(f(x, U); \epsilon) \le 0$, and it is non-convex in general; for linear constraints with Gaussian data and $\epsilon \le \frac12$ it is exactly the second-order cone constraint $\mu^Tx + \Phi^{-1}(1 - \epsilon)\|\Sigma^{1/2}x\|_2 \le \gamma$. Otherwise we use *safe convex approximations*: convex constraints that imply the chance constraint. They come from uncertainty sets of probability $1 - \epsilon$ (often very conservative), or from convex majorants $\varphi$ of the indicator, optimized over a scale $\alpha$ through the perspective $\alpha\,\mathbf{E}\,\varphi(f/\alpha) \le \alpha\epsilon$.

- The hinge $\varphi(z) = [1 + z]_+$ is the sharpest convex majorant (Theorem 18.6); it yields the CVaR constraint $\operatorname{CVaR}(f(x, U); \epsilon) = \inf_\beta\{\beta + \frac1\epsilon\mathbf{E}[f - \beta]_+\} \le 0$, minimized at $\beta = \operatorname{VaR}$, equal to the mean of the worst $\epsilon$-fraction, convex in $x$, and an LP when sampled.
- The exponential $\varphi(z) = e^z$ gives the Chernoff/MGF approximation; with sub-Gaussian data it becomes $\mu^Tx + \sqrt{2\log(1/\epsilon)}\|\operatorname{diag}(\sigma)x\|_2 \le t$. It is the most conservative of the three (MGF-feasible implies CVaR-feasible implies chance-feasible) but needs no sampling.
- Markov, Chebyshev, Chernoff, Hoeffding's lemma and Hoeffding's inequality are the tools; for sums of independent bounded terms they give SOC constraints that are much less conservative than boxes.
- Distributionally robust optimization minimizes $\sup_{P \in \mathcal{P}}\mathbf{E}_Pf(x, S)$. Moment sets lead to semi-infinite duals over majorants (Markov and Cantelli are worst cases). CLT and $\varphi$-divergence sets of radius $\rho/m$ around the empirical distribution give variance-regularized objectives (mean plus $\sqrt{\rho/m}$ standard deviations for $\chi^2$) with asymptotic coverage $1 - \Phi(-\sqrt\rho)$, and a dual representation that involves only the nominal distribution.
- In the portfolio experiment, sample average certificates are optimistic (the optimizer's curse); distributionally robust certificates approach their nominal coverage.

What to remember: every approximation here has the shape "nominal value plus a safety margin", and the whole art lies in choosing the margin as small as the available information allows, and never smaller.

## Sources

Course materials used (Stanford EE364B, Convex Optimization II, https://web.stanford.edu/class/ee364b/):

- Lecture slides "Chance constraints and distributionally robust optimization": chance constraints and safe approximations via uncertainty sets; bounds on the probability of error and value at risk; the Gaussian case; convex bounds on the probability of error; perspective transforms; the tightest convex relaxation and CVaR; interpretation of CVaR; benefits and drawbacks of CVaR (the combinatorial sum); the portfolio example with the MGF approximation and the Monte Carlo CVaR comparison; distributionally robust optimization; choices of uncertainty sets; moment-based uncertainty (with the slide's citations of Rockafellar 1970, Isii 1963, Shapiro 2001, Delage and Ye 2010); uncertainty from central limit theorems; divergence-based confidence sets and the result attributed to Duchi, Glynn and Namkoong; the dual representation and the example $\varphi(t) = \frac12(t^2 - 1)$; portfolio optimization revisited and the coverage plot (SAA, Markowitz, EL, Normal).
- Notes "Optimization with Uncertain Data" (robust optimization notes), Section 6 (chance constraints and the choice of uncertainty sets; 6.1 value at risk with Example 4; 6.2 safe convex approximations; 6.3 tightest convex bounds and conditional value at risk; 6.4 analytic approximation using moment generating functions, with the Hölder proof and Examples 5, 6 and 7) and Section 7 (probability and tail bounds: Markov, Chebyshev, Chernoff, Examples 8, 9 and 10 with the proof of Hoeffding's lemma, and the closing remark on SOC constraints). The notes' references used here: Rockafellar and Uryasev, "Optimization of conditional value-at-risk", Journal of Risk 2(3), 2000; Ben-Tal, El Ghaoui and Nemirovski, *Robust Optimization*, 2009; Shapiro, Dentcheva and Ruszczyński, *Lectures on Stochastic Programming*, 2009.
- EE364b Exercises 12.3 (sharpest convex bounds on probabilistic constraints), adapted as Theorem 18.6 and Exercise 6, and 12.4 (portfolio optimization with chance constraints), adapted as Exercise 16 with a two-asset closed-form version replacing the course's data file and Monte Carlo step.
- Cross-references within this book: Chapter 4 (stochastic programming, expected-value and chance constraints, sampling methods) and Chapter 17 (robust optimization and uncertainty sets).

Supplementary (not course material): L. El Ghaoui, M. Oks and F. Oustry, "Worst-case value-at-risk and robust portfolio optimization: a conic programming approach", Operations Research 51(4), 2003, for the exactness of the mean–covariance multiplier $\sqrt{(1 - \epsilon)/\epsilon}$ mentioned in Section 18.7.

Author-created material (not from the course): all numerical examples (Worked examples 18.1 to 18.12), including the probability-0.95 ball, the discrete loss, the two-loan VaR counterexample, the two-asset portfolio and its closed-form optimum, the bounds for $\mathcal{N}(-2, 1)$, the Gaussian CVaR formula and the multiplier table with the CVaR column, the 100-dimensional box comparison, the Markov-as-DRO example, the five-sample $\chi^2$ example, the seeded reproduction of the notes' Example 6 with uniform returns (seed 18), and the two-asset coverage experiment (seed 364); the proof details of Theorems 18.2, 18.6, 18.7 and 18.13 and Corollaries 18.8 and 18.10 beyond the slides' outlines; the remarks on the scaled "key inequality", on the factor 2 in the slide's portfolio constraint, on $p \succeq 0$ and on the radius normalization in the Duchi–Glynn–Namkoong limit; and Exercises 1 to 5, 7 to 15 and 17.
