## 21.1 Drawing samples instead of finding a minimum

Everything in this course so far has asked for a *point*: the minimiser of a convex function, a saddle point, a feasible plan. Many modern problems ask for something different: a *random sample* from a distribution. A Bayesian statistician wants draws from a posterior density that is known only up to a constant. A machine-learning engineer wants a program that produces new, realistic images or audio clips after seeing a million examples. There is no minimiser to report, because the answer is supposed to be different every time, and to follow a given probability distribution.

The last lecture of EE364B in our source set (Mert Pilanci's slides "Diffusion Models", 2023) shows that these sampling problems can be attacked with the very tool the course has been building: the gradient step. The idea is to add *noise* to gradient descent. The noisy iteration no longer settles at the minimiser; it wanders around it, spending more time where the objective is small. If the noise is calibrated correctly, the long-run picture of where it wanders is a probability density approximately proportional to $e^{-f(x)}$, and exactly so in the limit of small steps. Gradient descent for optimisation and noisy gradient descent for sampling are two settings of one dial.

The chapter then follows the lecture's chain of ideas:

- Sections 21.2 to 21.5: from stochastic gradient descent to the Langevin sampler, an exact analysis on a quadratic, and the lecture's variants of the sampler.
- Sections 21.6 and 21.7: the *score function* $\nabla \log p$, what it looks like for Gaussians and mixtures, and why fitting it to data is hard.
- Sections 21.8 to 21.10: *denoising score matching*, the trick that makes the fit possible, and the use of several noise levels.
- Sections 21.11 and 21.12: *annealed Langevin dynamics* and the *denoising diffusion model*, which is annealed Langevin with a single step per noise level.

> **A warning about the source.** The slides are terse, and a few formulas in them carry slips or mix conventions: the sign in front of the score changes between pages, the quadratic example drops the factor $\tfrac12$ in front of the gradient, the noise levels are ordered one way on one page and the other way on the next, and the annealing page says to start at the smallest noise level while annealing *down*. The chapter flags each where it occurs and uses one consistent set of conventions, listed in Section 21.6. (Some formulas look wrong in a plain-text extraction of the slides, for example a step size that reads like $\epsilon_i^2$ or a target that reads like $n/\sigma^2$; the typeset slides show $\epsilon_i/2$ and $n/\sigma$, so these are not slips.) Where the slides state complexity bounds whose exponents the text extraction has lost, we say so and do not guess.

## 21.2 From stochastic gradient descent to Langevin Monte Carlo

### Stochastic gradient descent, in one paragraph

The lecture opens with a reminder of stochastic gradient descent (Chapter 4 of this book treats it in full):

$$
x_{t+1} = x_t - \alpha_t g_t, \qquad \mathbb{E}[g_t] \in \partial f(x_t).
$$

Here $x_t \in \mathbb{R}^d$ is the iterate at time $t$, $\alpha_t > 0$ is the step size, and $g_t$ is a random vector whose *average* is a subgradient of $f$ at $x_t$ (the symbol $\mathbb{E}$ means expectation, the average over the randomness). The slide records the two guarantees you already know: for convex $f$ and suitable step sizes the iterates end up near a global optimum, and for non-convex differentiable $f$ with, for example, Lipschitz gradients they end up near a stationary point $\nabla f(x) = 0$. In both cases the *noise is a nuisance*: it is the price of using a cheap gradient estimate, and the step sizes $\alpha_t$ are shrunk to make it go away.

### Turning the nuisance into the product

Langevin Monte Carlo keeps a noise term on purpose and does *not* shrink it to zero. For a differentiable function $f$ and a small step size $\epsilon > 0$, the iteration is

$$
x_{t+1} = x_t - \frac{\epsilon}{2}\,\nabla f(x_t) + \sqrt{\epsilon}\, z_t, \qquad z_t \sim \mathcal{N}(0, I).
\tag{21.1}
$$

Every symbol: $x_t \in \mathbb{R}^d$ is the current point; $\nabla f(x_t)$ is the gradient, so the middle term is an ordinary gradient step of length $\epsilon/2$; $z_t$ is a fresh random vector drawn independently at each step, with $\mathcal{N}(0, I)$ meaning a Gaussian ("bell-curve") vector whose $d$ coordinates are independent, each with mean 0 and variance 1; $\sqrt{\epsilon}$ scales it so that each coordinate of the noise added in one step has *standard deviation* $\sqrt{\epsilon}$, that is, variance $\epsilon$.

The slide states the central claim: under assumptions on $f$ (the footnote names convexity as an example), the distribution of $x_t$ converges to the distribution with density proportional to $e^{-f(x)}$ as $t \to \infty$ and $\epsilon \to 0$. This is the **Langevin Monte Carlo** method, also called the **Langevin diffusion** iteration or the *unadjusted Langevin algorithm*. "Proportional to" matters: the density is $e^{-f(x)}/Z$ with $Z = \int e^{-f(u)}\,du$, and the sampler never needs $Z$. That is the practical point. Computing $Z$ in high dimension is intractable, but computing $\nabla f$ does not involve it.

### Why the powers of $\epsilon$ are $\epsilon/2$ and $\sqrt{\epsilon}$

The two scalings are not arbitrary. The drift per step is proportional to $\epsilon$, the noise *standard deviation* to $\sqrt{\epsilon}$, so the noise *variance* is proportional to $\epsilon$ as well. Over a total time $\tau = n\epsilon$ made of $n$ steps the drift adds up to a displacement proportional to $\tau$, and the noise, being a sum of $n$ independent pieces of variance $\epsilon$, adds up to variance $n\epsilon = \tau$. Drift and noise both scale with the elapsed time $\tau$, not with the number of steps, so in the limit $\epsilon \to 0$ the iteration converges to a well-defined continuous-time process (a diffusion: Brownian motion plus a drift that depends on the current position) whatever the step size you chose to discretise it with. If the noise were $\epsilon z_t$ instead, its variance would be $\epsilon^2$, the noise would vanish as $\epsilon \to 0$ and the iteration would collapse to plain gradient descent; if it were $z_t$ unscaled, it would swamp the drift.

The particular constant $\tfrac12$ in front of the gradient is a convention that makes the stationary density exactly $e^{-f}$ rather than $e^{-2f}$ or $e^{-f/2}$. Section 21.4 shows this, and Section 21.3 checks it by hand on a quadratic.

> **Key idea: noise as a feature.** SGD uses a random gradient and shrinks the step to remove the randomness. Langevin Monte Carlo adds randomness of a prescribed size to an exact gradient and keeps the step small and fixed. The first converges to *a point*, the second to *a distribution*.

## 21.3 Noisy versus ordinary gradient descent on a quadratic

### The comparison on the slides

The lecture compares the two iterations on a quadratic function. Let $\mu \in \mathbb{R}^d$ be a known mean vector and $\Sigma$ a symmetric positive definite covariance matrix (the slide says "p.s.d.", positive semidefinite; we need it to be invertible, so we take positive definite), and set

$$
f(x) = \tfrac12\,(x - \mu)^{T}\Sigma^{-1}(x - \mu).
$$

The slide notes that this is an ordinary least-squares objective $\tfrac12\|Ax - b\|_2^2$ with $A = \Sigma^{-1/2}$ and $b = \Sigma^{-1/2}\mu$, and writes the gradient $\nabla f(x) = \Sigma^{-1}(x - \mu)$. Ordinary gradient descent is $x_{t+1} = x_t - \epsilon\,\Sigma^{-1}(x_t - \mu)$, and the noisy version adds $\sqrt{\epsilon}\,z_t$. The slides show pictures of both: the ordinary iterates slide to the single point $\mu$; the noisy ones fill out a cloud around it.

Write $A := \Sigma^{-1}$ (not to be confused with the least-squares matrix above; we use $A$ for the *precision matrix* from now on). Then $\nabla f(x) = A(x - \mu)$ and the density $e^{-f(x)}$ is $\exp\!\big(-\tfrac12 (x-\mu)^{T}A(x-\mu)\big)$, which is the multivariate Gaussian $\mathcal{N}(\mu, \Sigma)$. So the target is exactly the Gaussian with the mean and covariance named in the slide, and we can test the claim "Langevin converges to $e^{-f}$" against a known answer.

### An exact analysis

Because $f$ is quadratic, the Langevin step (21.1) is an affine map plus Gaussian noise, so $x_t$ stays Gaussian for all $t$ if it starts Gaussian or at a point. We can track its mean and covariance exactly.

> **Theorem 21.1 (Langevin on a quadratic)**
>
> Let $A \succ 0$ be a symmetric positive definite matrix with largest eigenvalue $\lambda_{\max}$, let $f(x) = \tfrac12 (x-\mu)^T A (x-\mu)$, and run (21.1) with $0 < \epsilon < 4/\lambda_{\max}$. Then for every starting point the mean of $x_t$ converges to $\mu$, the covariance of $x_t$ converges to
>
> $P_\epsilon = A^{-1}\Big(I - \tfrac{\epsilon}{4}A\Big)^{-1} = \Sigma\Big(I - \tfrac{\epsilon}{4}\Sigma^{-1}\Big)^{-1},$
>
> and $x_t$ converges in distribution to $\mathcal{N}(\mu, P_\epsilon)$. In particular $P_\epsilon \to \Sigma$ as $\epsilon \to 0$. For $\epsilon \ge 4/\lambda_{\max}$ the iteration does not converge.

**Proof.** Put $B = I - \tfrac{\epsilon}{2}A$. Then $x_{t+1} - \mu = B(x_t - \mu) + \sqrt{\epsilon}\,z_t$. Since $z_t$ has mean zero, the mean $m_t = \mathbb{E}[x_t]$ obeys $m_{t+1} - \mu = B(m_t - \mu)$, so $m_t - \mu = B^t(m_0 - \mu)$. The matrix $B$ is symmetric with eigenvalues $1 - \tfrac{\epsilon}{2}\lambda_i$ where $\lambda_i > 0$ are the eigenvalues of $A$. These all have absolute value below 1 exactly when $0 < \epsilon\lambda_i < 4$ for every $i$, i.e. $\epsilon < 4/\lambda_{\max}$. Then $B^t \to 0$ and the mean converges to $\mu$. If $\epsilon\lambda_{\max} \ge 4$, the eigenvalue $1 - \tfrac{\epsilon}{2}\lambda_{\max} \le -1$ has absolute value at least 1 and the mean does not converge to $\mu$ for starting means with a component along that eigenvector. Whatever the start, the iteration then still fails to converge in distribution: in that eigendirection (unit eigenvector $u$, eigenvalue $b$ of $B$ with $b^2 \ge 1$) the variance $p_t = u^T P_t u$ obeys $p_{t+1} = b^2 p_t + \epsilon \ge p_t + \epsilon$ (by the covariance recursion below), so $p_t \to \infty$.

For the covariance $P_t = \mathrm{Cov}(x_t)$, independence of $z_t$ from $x_t$ gives $P_{t+1} = B P_t B + \epsilon I$ (the noise adds covariance $\epsilon I$). A fixed point $P$ satisfies $P = BPB + \epsilon I$. Look for a $P$ that is a function of $A$, so it commutes with $B$: then $P(I - B^2) = \epsilon I$. Now
$$
I - B^2 = I - \Big(I - \epsilon A + \tfrac{\epsilon^2}{4}A^2\Big) = \epsilon A\Big(I - \tfrac{\epsilon}{4}A\Big),
$$
so $P = A^{-1}(I - \tfrac{\epsilon}{4}A)^{-1}$, which is well defined and positive definite because $\epsilon\lambda_i < 4$. Subtracting the fixed-point equation from the recursion gives $P_{t+1} - P = B(P_t - P)B$, hence $P_t - P = B^t(P_0 - P)B^t$, which tends to zero because every eigenvalue of $B$ lies strictly between $-1$ and $1$; so $P_t \to P$ (and $P$ is the only fixed point). A Gaussian is determined by its mean and covariance, so $x_t \to \mathcal{N}(\mu, P_\epsilon)$ in distribution. ∎

Look at what the theorem says. The target covariance is $\Sigma = A^{-1}$ and the sampler delivers $\Sigma(I - \tfrac{\epsilon}{4}A)^{-1}$. Each eigendirection with precision $\lambda$ has its variance inflated by the factor $1/(1 - \epsilon\lambda/4)$, which is larger than 1, tends to 1 as $\epsilon \to 0$, and *blows up* as $\epsilon\lambda \to 4$. This is the **discretisation bias** of Langevin Monte Carlo: for any fixed $\epsilon > 0$ the sampler is slightly wrong, and the slide's "as $\epsilon \to 0$" is not decoration.

> **Worked example 21.1: one coordinate, by hand**
>
> Take $d = 1$, $\mu = 0$ and $\Sigma = 4$, so $A = 1/4$, and choose the step size $\epsilon = 0.5$.
>
> The update is $x_{t+1} = (1 - 0.0625)\,x_t + \sqrt{0.5}\,z_t = 0.9375\,x_t + 0.7071\,z_t$. Here $B = 1 - \epsilon A/2 = 1 - 0.5\cdot 0.25/2 = 0.9375$.
>
> The stationary variance solves $P = 0.9375^2 P + 0.5$, so $P = 0.5/(1 - 0.87890625) = 0.5/0.12109375 = 4.129032$. The formula of Theorem 21.1 gives the same: $P_\epsilon = 4/(1 - 0.5\cdot 0.25/4) = 4/0.96875 = 4.129032$.
>
> The target variance is 4, so the sampler's variance is too big by $3.2\%$. After $t$ steps from $x_0 = 10$ the mean is $10 \cdot 0.9375^t$: about $5.2$ after 10 steps and $0.4$ after 50. Ordinary gradient descent with the same step instead goes from $10$ to the single point $0$ and stays there, with variance $0$ — a point, not a distribution.

### What the slide's version actually targets

The slides print the noisy iteration for the quadratic as $x_{t+1} = x_t - \epsilon\Sigma^{-1}(x_t - \mu) + \sqrt{\epsilon}z_t$, with *no* factor $\tfrac12$ in front of the gradient (slide pages 5 and 7). Repeat the proof with $B' = I - \epsilon A$: $I - B'^2 = 2\epsilon A - \epsilon^2A^2 = \epsilon A(2I - \epsilon A)$, hence the stationary covariance is $A^{-1}(2I - \epsilon A)^{-1} = \tfrac12\Sigma(I - \tfrac{\epsilon}{2}A)^{-1}$. As $\epsilon \to 0$ this tends to $\tfrac12\Sigma$, *not* $\Sigma$. The slide's quadratic example is therefore a sampler for $e^{-2f}$ and the factor $\tfrac12$ of (21.1) matters. For $\Sigma = 4$ and $\epsilon = 0.5$ the slide's version has variance $1/(0.25\cdot(2 - 0.125)) = 2.1333$, close to $\Sigma/2 = 2$, while (21.1) gives $4.129$, close to $\Sigma = 4$. The qualitative picture on the slide (a cloud around $\mu$) is unaffected.

### Figure: the cloud against the point

<!-- visual:f21-1 -->

The figure runs both iterations on the one-dimensional quadratic of Worked example 21.1 from the same start $x_0 = 10$. The left panel shows the ordinary gradient descent path: a smooth curve to 0. The middle panel shows three Langevin paths: they fall at the same rate, then jitter around 0. The right panel shows the histogram of $x_t$ for large $t$ together with the target $\mathcal{N}(0, 4)$ and the slightly wider exact stationary density $\mathcal{N}(0, 4.129)$. Notice that the histogram follows the wider curve, not the target; the gap is the discretisation bias.

### Interactive: how step size distorts the sampler

<!-- visual:i21-1 -->

Move the step-size slider and watch three quantities: the speed at which the mean forgets its start ($B = 1 - \epsilon A/2$), the stationary variance $P_\epsilon$, and the simulated histogram. Small $\epsilon$ gives an accurate but slowly mixing sampler. Increasing $\epsilon$ speeds up forgetting until $\epsilon = 2/\lambda$, where $B = 0$; beyond that $B$ turns negative, $|B|$ grows back towards 1 (the mean oscillates in sign while it decays) and the variance inflates without bound as $\epsilon \to 4/\lambda$, so the region near $4/\lambda$ is both slow and badly biased. Notice that no step size is simultaneously fast and exact. This trade-off is the central tension of all Langevin samplers.

> **Worked example 21.2: a two-dimensional covariance, direction by direction**
>
> Let $\mu = 0$ and $\Sigma = \mathrm{diag}(4, 1)$, so $A = \mathrm{diag}(0.25, 1)$ and $\lambda_{\max} = 1$. Stability needs $\epsilon < 4$. Choose $\epsilon = 1$. Since $A$ is diagonal, the two coordinates evolve independently.
>
> Coordinate 1 ($\lambda = 0.25$): $B_1 = 1 - 0.125 = 0.875$, variance $P_1 = 4/(1 - 0.0625) = 4.266667$.
>
> Coordinate 2 ($\lambda = 1$): $B_2 = 1 - 0.5 = 0.5$, variance $P_2 = 1/(1 - 0.25) = 1.333333$.
>
> The relative bias is $6.7\%$ for coordinate 1 and $33.3\%$ for coordinate 2: the *stiffer* direction (large precision, small variance) is the more distorted one, because the step is long compared with the length scale $1/\sqrt{\lambda}$ of that direction. Conversely, coordinate 1 forgets its start at the rate $0.875^t$, much more slowly than $0.5^t$. The step size is limited by the stiff direction (stability and bias) while the speed is limited by the soft direction. We meet this ill-conditioning again in Section 21.5.

## 21.4 Why $e^{-f}$? The continuous-time picture

Theorem 21.1 verified the claim of Section 21.2 for Gaussians. For a general $f$ the exact discrete statement is hard, but the *continuous-time* limit of (21.1) is easy to analyse and explains the factor $\tfrac12$.

As $\epsilon \to 0$, (21.1) becomes the stochastic differential equation
$$
dX_s = -\tfrac12\,\nabla f(X_s)\,ds + dW_s,
$$
where $W_s$ is a standard Brownian motion (the continuous limit of the sum of $\sqrt{\epsilon}z_t$). If the density of $X_s$ is $\rho(x, s)$, the standard Fokker–Planck equation, which is a bookkeeping of probability flowing in space, says
$$
\frac{\partial\rho}{\partial s} = -\nabla\!\cdot\!\Big(\rho\,\big(-\tfrac12\nabla f\big)\Big) + \tfrac12\,\Delta\rho = \nabla\!\cdot\!\Big(\tfrac12\rho\,\nabla f + \tfrac12\nabla\rho\Big).
$$
The first term moves probability along the drift, the second term diffuses it ($\Delta$ is the sum of second derivatives). We quote this equation without derivation; it is standard stochastic calculus, beyond the course.

A density is *stationary* when the right-hand side vanishes. It certainly vanishes if the quantity inside the divergence (the probability flux) is zero. Try $\rho = e^{-f}$. Then $\nabla\rho = -e^{-f}\nabla f = -\rho\nabla f$, and
$$
\tfrac12\rho\,\nabla f + \tfrac12\nabla\rho = \tfrac12\rho\nabla f - \tfrac12\rho\nabla f = 0.
$$
So $e^{-f}/Z$ is stationary, and the factor $\tfrac12$ in the drift is exactly what balances the unit diffusion coefficient. Had the drift been $-\nabla f$ with the same noise, the same calculation would give $e^{-2f}$ — the slide's quadratic case.

A sanity check with numbers: $d = 1$, $f(x) = x^2/8$ (variance 4). Then $\rho = e^{-x^2/8}$, $\rho' = -\tfrac{x}{4}\rho$, $f' = x/4$, and $\tfrac12\rho f' + \tfrac12\rho' = \tfrac{x}{8}\rho - \tfrac{x}{8}\rho = 0$. ✓.

**What this does and does not prove.** Stationarity says $e^{-f}$ is *a* fixed point of the continuous process; that the process actually *converges* to it needs assumptions on $f$ (the slide's footnote names convexity), and the discrete iteration (21.1) has the bias seen in Theorem 21.1, which is why the claim also needs $\epsilon \to 0$. Without any assumption on $f$ the density $e^{-f}$ may not even be normalisable ($Z = \infty$), for example $f = 0$.

## 21.5 Variants of the Langevin sampler and what is known about convergence

Because (21.1) is gradient descent plus noise, every refinement of gradient descent from the earlier chapters has a Langevin cousin. The slides list them on one page; here is each with the reasoning.

### Plain, second-order and proximal Langevin

The slides give (page 8):

$$
\begin{aligned}
\text{plain:}\quad & x_{t+1} = x_t - \tfrac{\epsilon}{2}\nabla f(x_t) + \sqrt{\epsilon}\,z_t,\\
\text{second-order:}\quad & x_{t+1} = x_t - \tfrac{\epsilon}{2}\big(\nabla^2 f(x)\big)^{-1}\nabla f(x_t) + \big(\nabla^2 f(x)\big)^{-1/2}\sqrt{\epsilon}\,z_t,\\
\text{proximal:}\quad & x_{t+1} = \mathrm{prox}_{\lambda g}\Big(x_t - \tfrac{\epsilon}{2}\nabla f(x_t) + \sqrt{\epsilon}\,z_t\Big).
\end{aligned}
$$

**Second-order (preconditioned) Langevin** is the analogue of Newton's method (Chapter 11). The Hessian $\nabla^2 f$ plays the role of a metric: the gradient is multiplied by $H^{-1}$ and the noise by $H^{-1/2}$, where $H = \nabla^2 f$. The same matrix must appear in both places: $H^{-1}$ in the drift and $H^{-1/2}$ in the noise (noise covariance $\epsilon H^{-1}$), because that is what keeps the drift and diffusion balanced as in Section 21.4. For a *constant* $H$ the check is one line: the continuous-time flux becomes $\tfrac12 H^{-1}(\rho\nabla f + \nabla\rho)$, which vanishes for $\rho = e^{-f}$ exactly as before. For a Hessian that changes with $x$ this is no longer enough: even in continuous time the drift needs an extra correction term built from the derivatives of $H^{-1}(x)$, and without it the stationary density is not exactly $e^{-f}$. (This correction is standard in the literature on Riemannian-manifold Langevin methods, which is beyond the course; the slide's update omits it.)

**Proximal Langevin** is for targets $e^{-f(x) - g(x)}$ where $f$ is smooth and $g$ is convex but not differentiable, such as $g(x) = \beta\|x\|_1$ with $\beta > 0$ (a Laplace-type factor $e^{-\beta\|x\|_1}$), the exact analogue of the proximal gradient method of Chapter 10. The prox operator $\mathrm{prox}_{\lambda g}(v) = \arg\min_u\{g(u) + \tfrac{1}{2\lambda}\|u - v\|_2^2\}$ replaces the missing gradient of $g$. The slide leaves the relation between $\lambda$ and $\epsilon$ open. Where $g$ is differentiable, $\mathrm{prox}_{\lambda g}(v) \approx v - \lambda\nabla g(v)$ for small $\lambda$, so the step takes $\tfrac{\epsilon}{2}$ along $-\nabla f$ and $\lambda$ along $-\nabla g$; to treat $f$ and $g$ alike, as the target $e^{-f-g}$ requires, choose $\lambda = \epsilon/2$. (With $\lambda = \epsilon$ the sampler would target approximately $e^{-f-2g}$.) Treat that choice as our reading, not a statement from the slide.

> **Worked example 21.3: one proximal Langevin step**
>
> Take $d = 1$, $f(x) = x^2/2$, $g(x) = |x|$ (target $\propto e^{-x^2/2 - |x|}$), $\epsilon = 0.5$ and the prox parameter $\lambda = \epsilon/2 = 0.25$, so $\lambda g = 0.25|x|$ and $\mathrm{prox}_{\lambda g}$ is soft thresholding at level $0.25$: $\mathrm{prox}(v) = \mathrm{sign}(v)\max(|v| - 0.25, 0)$.
>
> Start at $x_t = 1$ and suppose the random draw is $z_t = 0.8$. The inner point is $v = 1 - 0.25\cdot 1 + \sqrt{0.5}\cdot 0.8 = 0.75 + 0.565685 = 1.315685$. Soft thresholding gives $x_{t+1} = 1.315685 - 0.25 = 1.065685$.
>
> If instead $z_t = -1.5$, then $v = 0.75 - 1.060660 = -0.310660$ and $x_{t+1} = -(0.310660 - 0.25) = -0.060660$. If $z_t = -1.2$, then $v = 0.75 - 0.848528 = -0.098528$, $|v| < 0.25$, and $x_{t+1} = 0$ exactly: the sampler lands *on* the kink at 0. Note what this does and does not mean. The target has a sharp peak at 0 but no point mass there (the probability of hitting exactly 0 is zero), so the positive probability with which the proximal sampler lands exactly on 0 is a discretisation artefact. It happens when the inner point falls in an interval of width $2\lambda = \epsilon$, while the noise spreads over a width of order $\sqrt\epsilon$, so it has probability of order $\sqrt{\epsilon}$ and disappears as $\epsilon \to 0$.

### Primal–dual and mirror Langevin

For targets $e^{-f(x) - g(Dx)}$ with a linear map $D$ inside the non-smooth term (for instance total variation, $g = \|\cdot\|_1$, $D$ = difference matrix) the slides give a primal–dual iteration (page 9): the $x$ update is a prox step with the noise injected, and the dual variable $u$ is updated exactly as in a primal–dual splitting. The slides call it the analogue of Douglas–Rachford splitting and ADMM (Chapter 10). **Mirror Langevin** is the analogue of mirror descent (Chapter 3): the gradient step happens in a dual coordinate system defined by a convex potential, with noise adjusted correspondingly. We list these for orientation; the slides give no analysis for them beyond the update, and neither do we.

### Preconditioning on an ill-conditioned quadratic

The reason to want second-order Langevin can be seen on a quadratic, where $H = A$ is constant. Then the second-order update is $x_{t+1} = x_t - \tfrac{\epsilon}{2}(x_t - \mu) + \sqrt{\epsilon}A^{-1/2}z_t$, whose matrix $B = (1 - \epsilon/2) I$ is the *same in all directions*.

> **Worked example 21.4: plain versus second-order Langevin on an ill-conditioned Gaussian**
>
> Let $\mu = 0$ and $\Sigma = \mathrm{diag}(100, 0.01)$, so the precisions are $\lambda = 0.01$ (soft direction) and $\lambda = 100$ (stiff direction), a condition number of $10^4$. Use $\epsilon = 0.03$.
>
> Plain Langevin needs $\epsilon < 4/100 = 0.04$ for stability, so $0.03$ is already three quarters of the stability limit. Stiff direction: $B = 1 - 0.03\cdot 100/2 = -0.5$, stable, and the variance is $0.01/(1 - 0.03\cdot 100/4) = 0.01/0.25 = 0.04$: **four times too large**. Soft direction: $B = 1 - 0.03\cdot 0.01/2 = 0.99985$; the mean forgets its start by a factor $e$ every $1/(-\ln 0.99985) \approx 6667$ steps.
>
> Second-order Langevin with the same $\epsilon$: $B = 1 - 0.015 = 0.985$ in both directions, so a factor $e$ every $1/(-\ln 0.985) \approx 66$ steps; the variance in both directions is $\Sigma_{ii}/(1 - \epsilon/4) = \Sigma_{ii}/0.9925$, a bias of $0.76\%$ in both. Preconditioning removes the condition number from both the speed and the bias, as Newton's method removes it from optimisation. The price is a Hessian solve per step; the slide's version uses $\nabla^2 f(x)$ at the current point, which for non-quadratic $f$ needs the correction term mentioned above, something the slides do not analyse.

### What is known about convergence

The slides summarise convergence of plain Langevin later, on page 16 ("Sampling using the learned score function"). For log-concave densities $p$ (that is, $-\log p = f$ convex; the multivariate Gaussian is the standard example) the empirical distribution of the samples converges to $p$ as $t \to \infty$ and $\epsilon \to 0$ in Wasserstein distance, a way of measuring the distance between distributions by the cost of moving one into the other. The slide then quotes the number of iterations needed to reach a KL divergence below $\varepsilon$ in the concave case and in the *strongly* concave case (where the condition number $\kappa$ enters, together with a $\log(1/\varepsilon)$ factor). The text extraction of those two lines has lost the exponents, so **we do not reproduce them**; what can be said from the slide is qualitative: both counts are polynomial in the dimension $d$ and in $1/\varepsilon$, and the strongly concave count is the smaller one, with a smaller power of $1/\varepsilon$, a factor $\kappa$ and an extra $\log(1/\varepsilon)$. Unlike gradient descent on strongly convex functions, the count is not merely logarithmic in $1/\varepsilon$: the fixed-step bias of Theorem 21.1 forces the step size itself to shrink with the accuracy, as the Gaussian case below shows. For *non-concave* $\log p$ the slide says only that the iterates converge near stationarity, i.e. the score nearly vanishes, in analogy with SGD on non-convex functions.

The Gaussian case of Theorem 21.1 shows the shape of such a result exactly. The mean error shrinks like $(1 - \epsilon\lambda_{\min}/2)^t$, so reducing it by a factor $\delta$ needs about $\tfrac{2}{\epsilon\lambda_{\min}}\ln(1/\delta)$ steps (using $-\ln(1-u) \approx u$ for small $u$). The relative error in the variance of the stiff direction is about $\epsilon\lambda_{\max}/4$, so keeping it below $\delta$ needs $\epsilon \approx 4\delta/\lambda_{\max}$. Together: about $\tfrac{\kappa}{2\delta}\ln(1/\delta)$ steps, with $\kappa = \lambda_{\max}/\lambda_{\min}$, which is linear in the condition number and polynomial (not logarithmic) in $1/\delta$. The slide's references (Chewi's lecture notes on log-concave sampling; Lau, Liu and Pock on non-log-concave and non-smooth sampling) are where the sharp statements live.

## 21.6 Score functions

### The problem

Langevin Monte Carlo needs $\nabla f = -\nabla\log p$ for the density $p$ you want to sample. In optimisation $f$ is given by a formula. In generative modelling the density $p$ of "all photographs" is *not* given: you only own a data set of samples from it. To sample from $p$ you must first *estimate* $\nabla \log p$ from the data.

### Definition and conventions

> **Definition (score function).** For a differentiable density $p$ on $\mathbb{R}^d$, the **score function** is $s(x) = \nabla_x \log p(x)$, the gradient of the log-density.

Taking $f = -\log p$ in (21.1) turns plain Langevin into
$$
x_{t+1} = x_t + \tfrac{\epsilon}{2}\,s(x_t) + \sqrt{\epsilon}\,z_t, \qquad z_t \sim \mathcal{N}(0, I).
\tag{21.2}
$$
Read this as hill *climbing* on $\log p$ (the score points uphill in density) plus noise. The normalising constant does not matter: because $\log(p/Z) = \log p - \log Z$ and $Z$ does not depend on $x$, the score of an unnormalised density is the same as that of the normalised one. That is why score models bypass the normalising constant.

> **Sign conventions in the slides.** Page 10 writes $f := \log p$ and then $x_{t+1} = x_t - \epsilon\nabla\log p(x) + \sqrt{\epsilon}z_t$, and pages 15 and 16 write $x_{t+1} = x_t - \epsilon s_\theta(x_t) + \sqrt{\epsilon}z_t$ with $s_\theta \approx \nabla\log p$. Taken literally these descend the log-density and would push samples *away* from high-density regions; the slides also use $\epsilon$ where (21.1) has $\epsilon/2$. We use (21.2), which follows from $f = -\log p$ (it is also, to our knowledge, the form used in Song and Ermon's paper that the slides cite, which we have not consulted). With the opposite sign convention $s := -\nabla\log p$ the slides' samplers do climb the density, and that reading is also the one consistent with the slides' later training loss $\|\sigma s_\theta(x + \sigma n, \sigma) - n\|^2$ (Section 21.10): that loss drives $s_\theta(x + \sigma n, \sigma)$ towards $+n/\sigma$, which is *minus* the conditional score $-n/\sigma$ of (21.5) below, so the slides' trained $s_\theta$ approximates minus the score, and their annealed sampler $x - \tfrac{\epsilon_i}{2}s_\theta$ (pages 31 and 32) then climbs the density correctly. The slips are therefore the pages that define $s_\theta = +\nabla\log p$ and then descend along it (pages 10, 15, 16), and page 12 (below), which prints the Gaussian score with the sign of the other convention.

### Intuition and reading the score

The slide (page 11) gives the intuition: the score "scores" a point $x$ by how the log-likelihood changes around it. A score near zero is "good": you are at a stationary point of the log-density, the place where $\arg\max_x p(x) = \arg\max_x\log p(x)$ is found by solving $\nabla\log p(x) = 0$. A score far from zero tells you which way to move, and how urgently.

### Examples

For the one-dimensional Gaussian $p(x) = \frac{1}{\sqrt{2\pi}\sigma}e^{-(x-\mu)^2/(2\sigma^2)}$, $\log p = -\frac{(x-\mu)^2}{2\sigma^2} - \log(\sqrt{2\pi}\sigma)$, so
$$
s(x) = -\frac{x - \mu}{\sigma^2}.
$$
For the multivariate Gaussian, $s(x) = -\Sigma^{-1}(x - \mu)$. (The slide prints $s(x) = +\frac{x - \mu}{\sigma^2}$ and $+\Sigma^{-1}(x-\mu)$, the negative of ours; that is the other sign convention above.) In both cases $s$ is *linear* and vanishes at $\mu$. Check: $\sigma = 2$, $\mu = 0$ and $x = 3$ give $s(3) = -3/4$, a pull towards 0 of strength $0.75$.

### Mixtures: the score of a piecewise density

Page 13 considers a mixture of densities with *disjoint supports*:
$$
p(x) = \begin{cases}\pi_1 p_1(x) & x \in C_1,\\ \pi_2 p_2(x) & x \in C_2,\end{cases}
$$
with $C_1, C_2$ disjoint and $\pi_1 + \pi_2 = 1$. In the interior of $C_1$, $\log p = \log\pi_1 + \log p_1$ and the constant $\log \pi_1$ disappears on differentiation, so $s = \nabla\log p_1$ there, and likewise in $C_2$. The slide's conclusion: the score is a patchwork of the component scores, and **the mixing weights $\pi_1$ and $\pi_2$ are lost**. A footnote adds that at the boundary the indicator functions are not differentiable (Clarke subdifferentials exist). The consequence for sampling is serious: a Langevin chain that starts in $C_1$ and never crosses to $C_2$ cannot learn from the score what fraction of time it ought to spend in each region.

### A Gaussian mixture, in full

Page 14 plots a one-dimensional Gaussian mixture and its score and notes that for almost disjoint components the score is locally linear. Let us compute one. Take two components with means $\mp m$, common variance $v$ (we shall use $v = 1$ for the data and $v = 1 + \sigma^2$ for noisy versions later) and weights $1-\pi$ and $\pi$, so $p(x) = (1-\pi)\mathcal{N}(x; -m, v) + \pi\mathcal{N}(x; m, v)$. The score is the *posterior-weighted average* of the component scores:
$$
s(x) = \sum_k r_k(x)\Big(-\frac{x - \mu_k}{v}\Big), \qquad r_k(x) = \frac{\pi_k p_k(x)}{p(x)}.
$$
Here the components are $p_1 = \mathcal{N}(\cdot; -m, v)$ and $p_2 = \mathcal{N}(\cdot; m, v)$ with means $\mu_1 = -m$, $\mu_2 = m$ and weights $\pi_1 = 1 - \pi$, $\pi_2 = \pi$; we write $r_- = r_1$ and $r_+ = r_2$ for the two posterior weights, which satisfy $r_- + r_+ = 1$. (Differentiating $\log p$ gives $\nabla p / p$, and $\nabla p = \sum_k\pi_k\nabla p_k = \sum_k\pi_k p_k\nabla\log p_k$.) Simplifying with the two means,
$$
s(x) = -\frac{x}{v} + \frac{m}{v}\tanh\!\Big(\frac{m x}{v} + \tfrac12\ln\frac{\pi}{1-\pi}\Big).
\tag{21.3}
$$
To see this, note that $r_+/r_- = \frac{\pi}{1-\pi}e^{2mx/v} = e^{2y}$ with $y = \tfrac{mx}{v} + \tfrac12\ln\frac{\pi}{1-\pi}$, so, using $r_- + r_+ = 1$, $r_+ - r_- = \frac{e^{2y} - 1}{e^{2y} + 1} = \tanh y$; and $s(x) = -\frac{x}{v} + \frac1v\sum_k r_k\mu_k$ with $\sum_k r_k\mu_k = m(r_+ - r_-)$.

> **Worked example 21.5: scores of a two-mode mixture with equal and unequal weights**
>
> Take $m = 4$, $v = 1$. For equal weights ($\pi = 0.5$) (21.3) is $s(x) = -x + 4\tanh(4x)$. Then:
>
> - $s(0) = 0$, but this zero is a *density minimum*, not a mode: $p(0) = 1.3\cdot 10^{-4}$ against $p(4) = 0.1995$. The slope at 0 is $s'(0) = -1 + 16\cdot 1 = 15 > 0$ (positive slope means the flow of (21.2) moves *away* from 0).
> - $s(1) = -1 + 4\tanh 4 = 2.997$ and $s(-1) = -2.997$: from the valley, the score pushes hard towards the nearer mode.
> - $s(\pm 4) \approx 0$: the modes.
>
> Now take $\pi = 0.1$ (the right mode has weight $0.1$, the left $0.9$). Then at $x = -3$: $s = 3 + 4\tanh(-12 - 1.0986)\approx -1.000$ for both weightings, to nine decimals. Deep inside a mode, the weights are invisible. At the valley point $x = 0$ though, $s = 4\tanh(-1.0986) = 4(-0.8) = -3.2$ instead of 0: the valley floor is where the weights show up, as a displacement of the zero of the score towards the lighter mode.
>
> So the slide's statement is exactly right inside the separated regions and the weights hide only in the thin boundary layer, which a data-fitted model sees through very few samples.

The figure shows the density, the score and the effect of the weights.

<!-- visual:f21-2 -->

Notice three things in it: the score is a *straight line of slope $-1$* near each mode (the local Gaussian); it changes sign at the valley with a steep positive slope; and the two weightings give almost identical scores except in a narrow window around $x = 0$.

## 21.7 Learning the score, and why the obvious loss fails

### The explicit score-matching objective

To model the score the slides (page 15) use a neural network, $s_\theta(x) \approx W_L\cdots\sigma(W_2\sigma(W_1x))$, with weights $\theta = \{W_1,\ldots,W_L\}$ learned by gradient descent, and then sample with (21.2). The obvious loss (page 17) is

$$
\min_\theta\ \mathbb{E}_{x\sim p}\,\big\|s_\theta(x) - \nabla\log p(x)\big\|_2^2 .
\tag{21.4}
$$

Here $\mathbb{E}_{x\sim p}$ means an average over $x$ drawn from the data distribution. It has two problems.

1. **It needs what we do not have.** The target $\nabla\log p(x)$ is the unknown score. (There is a classical integration-by-parts rewriting of (21.4) that avoids the unknown score, but it needs second derivatives of the model; the slides move straight to denoising instead.)
2. **It is blind where the sampler needs sight.** The loss weights each point by $p(x)$. Page 17 notes that for natural signals such as images and audio, the density is zero over most of the space, so errors there cost nothing and are never trained. Yet Langevin (21.2) *starts* from a point that is typically far from the data (a random noise image) and must be steered in by the score in exactly these low-density regions.

The same blindness already appears in the valley of our mixture.

> **Worked example 21.6: how much does an error in the valley cost?**
>
> Use the equal-weight mixture of Worked example 21.5 ($m = 4$). The probability that a data point lies in $|x| < 1$ is $0.00135$. Replace the true score on $|x|<1$ by a model that outputs $0$ there and is correct elsewhere. The loss (21.4) increases by $\int_{-1}^1 s(x)^2p(x)\,dx = 0.01308$.
>
> Compare with a model that is off by $5\%$ of the score everywhere (error $0.05\,s(x)$): the loss is $0.05^2\,\mathbb{E}[s^2] = 0.002496$. The total mean squared score is $\mathbb{E}[s^2] = 0.9984$.
>
> So the loss ranks "throws away the score on the valley, the one place where a chain must cross" ($0.0131$, about $1.3\%$ of the signal) only about five times worse than a mild global $5\%$ miscalibration ($0.0025$), and it has no real incentive to get the valley right.

The slide's remedy (page 17) is to smooth the signal by adding Gaussian noise, $x + n$ with $n \sim\mathcal{N}(0, \sigma^2I)$, which "makes the density better behaved": the noisy density is positive everywhere. This is the idea behind the next section.

## 21.8 Denoising score matching

### The setup

Corrupt each data point $x\sim p$ with a Gaussian channel (page 18):
$$
p(x) \;\to\; q_\sigma(\tilde x\mid x) = \mathcal{N}(\tilde x;\, x,\, \sigma^2 I) \;\to\; q_\sigma(\tilde x) = \int q_\sigma(\tilde x\mid x)\,p(x)\,dx .
$$
That is, $\tilde x = x + n$ with $n = \sigma\nu$ and $\nu \sim\mathcal{N}(0, I)$; the marginal $q_\sigma$ is the density of the noisy points. Since $\log q_\sigma(\tilde x\mid x) = -\frac{\|\tilde x - x\|^2}{2\sigma^2} + \text{const}$,

$$
\nabla_{\tilde x}\log q_\sigma(\tilde x\mid x) = -\frac{\tilde x - x}{\sigma^2} = -\frac{\nu}{\sigma}.
\tag{21.5}
$$

The *conditional* score is explicit and trivial. The slide's goal is to fit the *marginal* score $\nabla\log q_\sigma(\tilde x)$, which is as hard as before. A short derivation (the slide says "requires a short derivation" and omits it) shows that fitting the trivial one is enough.

### The equivalence theorem

> **Theorem 21.2 (denoising score matching)**
>
> Define, for a model $s_\theta$,
>
> $J_{\mathrm{exp}}(\theta) = \mathbb{E}_{\tilde x\sim q_\sigma}\big\|s_\theta(\tilde x) - \nabla\log q_\sigma(\tilde x)\big\|^2,\qquad$
> $J_{\mathrm{DSM}}(\theta) = \mathbb{E}_{x\sim p}\,\mathbb{E}_{\tilde x\sim q_\sigma(\cdot\mid x)}\big\|s_\theta(\tilde x) - \nabla_{\tilde x}\log q_\sigma(\tilde x\mid x)\big\|^2 .$
>
> If the quantities are finite and differentiation may be exchanged with integration, then $J_{\mathrm{DSM}}(\theta) = J_{\mathrm{exp}}(\theta) + C$ for a constant $C \ge 0$ that does not depend on $\theta$. Hence both objectives have the same minimisers. For Gaussian corruption the DSM objective is $\mathbb{E}\|s_\theta(x + \sigma\nu) + \nu/\sigma\|^2$.

**Proof.** Expand both squares: $\|a - b\|^2 = \|a\|^2 - 2\langle a, b\rangle + \|b\|^2$ with $a = s_\theta(\tilde x)$. The terms $\mathbb{E}\|s_\theta(\tilde x)\|^2$ are equal for the two objectives because in both $\tilde x$ has marginal density $q_\sigma$. The terms $\mathbb{E}\|b\|^2$ do not involve $\theta$; call them $B_{\mathrm{exp}}$ and $B_{\mathrm{DSM}}$. It remains to compare the cross terms. For DSM,
$$
\mathbb{E}\langle s_\theta(\tilde x), \nabla\log q_\sigma(\tilde x\mid x)\rangle
= \iint p(x)\,q_\sigma(\tilde x\mid x)\,\Big\langle s_\theta(\tilde x), \frac{\nabla_{\tilde x}q_\sigma(\tilde x\mid x)}{q_\sigma(\tilde x\mid x)}\Big\rangle\,dx\,d\tilde x
= \int\Big\langle s_\theta(\tilde x),\ \nabla_{\tilde x}\!\int p(x)q_\sigma(\tilde x\mid x)\,dx\Big\rangle d\tilde x .
$$
The step uses $\nabla\log u = \nabla u/u$ (so $q_\sigma$ cancels) and then moves the gradient outside the integral over $x$. The inner integral is $q_\sigma(\tilde x)$, so the cross term equals $\int\langle s_\theta, \nabla q_\sigma\rangle d\tilde x = \int q_\sigma\langle s_\theta, \nabla\log q_\sigma\rangle d\tilde x$, which is exactly the cross term of $J_{\mathrm{exp}}$. Therefore $J_{\mathrm{DSM}} - J_{\mathrm{exp}} = B_{\mathrm{DSM}} - B_{\mathrm{exp}} =: C$. The cross-term identity says that $\mathbb{E}[\nabla\log q_\sigma(\tilde x\mid x)\mid\tilde x] = \nabla\log q_\sigma(\tilde x)$ (the conditional mean of the target is the true marginal score), and Jensen's inequality (the mean square of a conditional mean is at most the conditional mean of the square) gives $B_{\mathrm{exp}} \le B_{\mathrm{DSM}}$, so $C\ge 0$. ∎

The practical content of Theorem 21.2: **to learn the score of the noisy distribution, regress the network on the conditional score $-\nu/\sigma$ of the noise channel**. Everything on the right is known, because we add the noise ourselves. Page 18 of the slides states the conditional score with our sign, $-(\tilde x - x)/\sigma^2$, but page 19 then regresses on $+(\tilde x - x)/\sigma^2$ and the "alternatively" form on page 20 is $\|s_\theta(x + \sigma n) - n/\sigma\|_2^2$ with $n$ a unit Gaussian: the size $n/\sigma$ agrees with (21.5) (since $\tilde x - x = \sigma n$), the sign is that of the other convention ($s_\theta \approx$ minus the score), and the later pages 27 to 29 keep that convention. We use the form $-\nu/\sigma$, which matches the definition $s = \nabla\log q_\sigma$. The sentence the slide attaches to this formula, "the score function predicts the noise from noisy samples", is exactly right: the network sees $\tilde x$ and outputs (a multiple of) the noise that was added.

### What the optimal denoiser is

The minimiser of $J_{\mathrm{DSM}}$ over all functions is the conditional mean of the target given $\tilde x$: $s^\star(\tilde x) = \mathbb{E}\big[-\tfrac{\tilde x - x}{\sigma^2}\,\big|\,\tilde x\big]$. Since the DSM minimiser is the exact score of $q_\sigma$,

$$
\nabla\log q_\sigma(\tilde x) = \frac{\mathbb{E}[x\mid\tilde x] - \tilde x}{\sigma^2}
\qquad\Longleftrightarrow\qquad
\mathbb{E}[x\mid\tilde x] = \tilde x + \sigma^2\,\nabla\log q_\sigma(\tilde x).
\tag{21.6}
$$

The right-hand identity is *Tweedie's formula*, a classical statistics result (supplementary to the course): the best guess of the clean signal given the noisy one equals the noisy point plus $\sigma^2$ times the score. This is why score models can be interpreted as **denoisers**, the interpretation the slides use in Section 21.12.

> **Worked example 21.7: Gaussian data, everything in closed form**
>
> Let the data be one-dimensional $p = \mathcal{N}(0, \tau^2)$ with $\tau = 2$ and corrupt with $\sigma = 1$. Then $\tilde x = x + \sigma\nu \sim\mathcal{N}(0, \tau^2 + \sigma^2) = \mathcal{N}(0, 5)$ and the true score of the noisy density is $-\tilde x/5$.
>
> Posterior of the clean value: for jointly Gaussian variables $\mathbb{E}[x\mid\tilde x] = \frac{\tau^2}{\tau^2 + \sigma^2}\tilde x = 0.8\tilde x$. Then (21.6) gives $\tilde x + 1\cdot(-\tilde x/5) = 0.8\tilde x$ ✓.
>
> Fit a linear model $s_w(\tilde x) = -w\tilde x$ by DSM. The loss is $\mathbb{E}\big(-w\tilde x + \nu/\sigma\big)^2 = w^2\,\mathbb{E}\tilde x^2 - 2w\,\mathbb{E}[\tilde x\nu]/\sigma + 1/\sigma^2$. With $\mathbb{E}\tilde x^2 = 5$ and $\mathbb{E}[\tilde x\nu] = \sigma = 1$ this is $5w^2 - 2w + 1$. Its minimum is at $w = 2/10 = 0.2 = 1/(\tau^2+\sigma^2)$ and equals $1 - 0.2 = 0.8$.
>
> So DSM recovers the exact score $-0.2\tilde x$, and the minimal loss $0.8 = 1/\sigma^2 - 1/(\tau^2 + \sigma^2)$ equals the constant $C$ of Theorem 21.2: $J_{\mathrm{exp}}$ is $0$ at the optimum, $J_{\mathrm{DSM}}$ is not. A DSM loss that stays well above zero is normal and is *not* a sign of failure.
>
> Denoise the observation $\tilde x = 3$: $\mathbb{E}[x\mid\tilde x] = 0.8\cdot 3 = 2.4$, and by Tweedie $3 + 1\cdot(-3/5) = 2.4$.

<!-- visual:f21-3 -->

The figure draws this example: noisy samples as dots, the true score line $-\tilde x/5$, the fitted DSM line, and the denoising arrow from $\tilde x = 3$ to $2.4$. The score line points back towards the origin, and its length is exactly the correction $\sigma^2 s$ that undoes, on average, the noise.

### The numerical example in the slides

Pages 21 and 22 show, with credit to Kevin Murphy, a *swiss roll* data set (points on a two-dimensional spiral), the score field learned by a ReLU network (page 21), and three Langevin trajectories generated with the learned score (page 22). The slides give no numbers for these figures and the pictures are not part of the text extraction, so we do not reproduce them; what they demonstrate is that (21.2) with a *learned* score drives random starting points onto the spiral. The chapter's own numerical experiments, in Sections 21.9 and 21.11, use mixtures where the exact score is known, so every number can be checked.

## 21.9 What goes wrong with one noise level

Pages 23 and 24 list three problems with denoising score matching at a single $\sigma$:

1. **Low-density regions.** The score fit is less accurate where there are few samples, for the reason of Worked example 21.6. Noise helps by filling in those regions with samples.
2. **A noise trade-off.** Increasing $\sigma$ gives a better-estimated score, but of a noisier distribution $q_\sigma$ instead of $p$. As $\sigma \to 0$ we recover $p$ but the problems of Section 21.7 return.
3. **Isolated modes.** Sampling can get stuck at isolated modes: a chain started in one mode of a multimodal density will, for small step sizes, stay there.

The third point deserves numbers.

> **Worked example 21.8: how isolated is isolated?**
>
> For the equal-weight mixture with means $\pm m$ and variance $v$, the density at the valley floor is $p(0) = e^{-m^2/(2v)}/\sqrt{2\pi v}$ and at a mode $p(m) = \tfrac12\big(1 + e^{-2m^2/v}\big)/\sqrt{2\pi v}$, so
>
> $\frac{p(0)}{p(m)} = \frac{2e^{-m^2/(2v)}}{1 + e^{-2m^2/v}} .$
>
> Take $m = 4$. With $v = 1$: $p(0)/p(4) = 6.7\cdot 10^{-4}$. With the noisy density at level $\sigma = 1$ ($v = 1 + \sigma^2 = 2$): $0.0366$. At $\sigma = 2$ ($v = 5$): $0.403$. At $\sigma^2 = 16$ ($v = 17$): $1.084 > 1$, so the valley is now *higher* than the modes and the two modes have merged.
>
> More precisely, the origin stops being a local minimum when $p''(0)$ changes sign. For the equal-weight mixture $p''(0)\propto m^2/v^2 - 1/v$, which is positive iff $m^2 > v$: the density is bimodal at the origin exactly when the component variance $v$ is below $m^2$. With $m = 4$ and $v = 1 + \sigma^2$ the modes merge at $\sigma^2 = 15$, $\sigma = 3.873$.

The mixtures at noise levels $\sigma = 0, 1, 2, 3.87, 4$ are drawn in the next figure of Section 21.10. The point to keep: a large noise level removes the barrier between modes, so a chain *can* cross; the price is that it then samples a blurred density.

The slide's idea (page 24, from Song and Ermon, 2019): *use multiple scales of noise*, getting the benefits of large $\sigma$ (global structure and mode crossing) and of small $\sigma$ (fidelity) by combining them.

## 21.10 Multiple noise scales and the noise-conditional score model

### Definition

Choose $L$ noise standard deviations. The slides (pages 25 and 26) order them $\sigma_1\le\sigma_2\le\ldots\le\sigma_L$ but the numerical example on page 29 and the algorithm on page 31 count them from the *largest* down ($\sigma_1 = 1$, ..., $\sigma_{10} = 0.01$; the step size $\epsilon_i = \epsilon_0\sigma_i^2/\sigma_L^2$ is normalised by the *smallest* level $\sigma_L$). We adopt the second reading, which is Song and Ermon's:
$$
\sigma_1 > \sigma_2 > \cdots > \sigma_L > 0 .
$$
For each data point $x$ we can generate $x + \sigma_i\nu$ at every level. A single network $s_\theta(\tilde x, \sigma)$ takes the noise level as a second input and is asked to approximate $\nabla\log q_{\sigma_i}(\tilde x)$ at all levels at once. It is called a **noise-conditional score model**.

### The loss and the choice of weights

The slides (pages 27 and 28) minimise a weighted sum of denoising score matching losses, one per level:
$$
\min_\theta\ \sum_{i=1}^L\lambda_i\,\mathbb{E}_{x\sim p}\,\mathbb{E}_{\nu\sim\mathcal{N}(0,I)}\Big\|s_\theta(x + \sigma_i\nu, \sigma_i) + \frac{\nu}{\sigma_i}\Big\|_2^2 ,
$$
(with our sign; the slide writes $-n/\sigma_i$). The slide picks weights proportional to the variance, $\lambda_i = \sigma_i^2$, which makes the loss

$$
\sum_{i=1}^L\mathbb{E}\,\big\|\sigma_i\,s_\theta(x + \sigma_i\nu, \sigma_i) + \nu\big\|_2^2 .
\tag{21.7}
$$

Because $\sigma_i^2\|s + \nu/\sigma_i\|^2 = \|\sigma_is + \nu\|^2$, nothing is lost. Define the *noise predictor* $e_\theta(\tilde x, \sigma) := -\sigma s_\theta(\tilde x, \sigma)$. Then (21.7) is $\sum_i\mathbb{E}\|e_\theta(x + \sigma_i\nu, \sigma_i) - \nu\|^2$, a regression of the network on the noise vector $\nu$ itself ("the score predicts the noise"), which is the form the slides write on page 28 with their sign for $s_\theta$.

### Why $\lambda_i = \sigma_i^2$?

> **Worked example 21.9: balancing the levels**
>
> For Gaussian data $\mathcal{N}(0, \tau^2)$, $\tau = 2$, the minimal DSM loss at level $\sigma$ is (Worked example 21.7) $1/\sigma^2 - 1/(\tau^2 + \sigma^2)$. Unweighted, the levels would contribute
>
> | $\sigma$ | unweighted minimum | with $\lambda = \sigma^2$ |
> |---|---|---|
> | 1 | 0.8 | 0.8 |
> | 0.5 | 3.764706 | 0.941176 |
> | 0.1 | 99.750623 | 0.997506 |
> | 0.01 | 9999.750006 | 0.999975 |
>
> The unweighted loss is dominated by the smallest $\sigma$, by a factor of $10^4$, so a shared network would be trained almost only on the lowest noise level. With $\lambda = \sigma^2$ every level contributes a number in $[0.8, 1)$ (in general $\tau^2/(\tau^2 + \sigma^2)$) and all levels are trained with comparable weight. The reason: the regression target $-\nu/\sigma$ has mean square exactly $d/\sigma^2$ (here $d = 1$), and the minimal loss is that number minus a smaller one ($B_{\mathrm{DSM}} - B_{\mathrm{exp}}$ in Theorem 21.2), so it grows like $1/\sigma^2$; after multiplying by $\sigma^2$ the target of $\sigma s_\theta$ is $-\nu$, of unit size at every level.

### The training algorithm

Page 29 gives the recipe. In words, with a batch of size $N$:

```
choose decaying noise levels, e.g. sigma_1 = 1 ... sigma_L = 0.01 (L = 10)
repeat until converged:
    draw data x_1..x_N from the training set
    draw Gaussian noise nu_1..nu_N ~ N(0, I)
    draw level indices i_1..i_N uniformly from {1,...,L}
    loss = (1/N) * sum_k || sigma_{i_k} * s_theta(x_k + sigma_{i_k} * nu_k, sigma_{i_k}) + nu_k ||^2
    take a gradient step on theta (any SGD variant)
```

Each step is ordinary stochastic gradient descent in the sense of Section 21.2, applied to a loss that is an *average* over randomly chosen data, noise and levels — the mini-batch loss is an unbiased estimate of $\tfrac1L$ times the full loss (21.7), because the level index is drawn uniformly from $L$ values. The slide remarks that $\sigma = 0.01$ "is almost indistinguishable to human eyes for images". A geometric ladder of ten levels from 1 down to $0.01$ has ratio $0.01^{1/9} = 0.599484$ and values $1, 0.5995, 0.3594, 0.2154, 0.1292, 0.0774, 0.0464, 0.0278, 0.0167, 0.01$; the slide's "$1, 0.5, \ldots, 0.01$" is a schematic, not an exact geometric sequence ($0.5^9 = 0.002$).

<!-- visual:f21-4 -->

The figure shows the noisy mixture densities at the levels of Worked example 21.8. Observe how, as the noise grows, the valley between the modes fills, the density becomes a single hump, and the gradient of $\log q_\sigma$ around the origin changes from pushing away from 0 to pulling towards it.

## 21.11 Annealed Langevin dynamics

### The problem, and the idea

Suppose a noise-conditional score model $s_\theta(x, \sigma_i)$ has been trained. We want samples from the *clean* distribution $p\approx q_{\sigma_L}$ (the smallest noise level), but a Langevin chain on $q_{\sigma_L}$ alone has the isolated-mode problem of Section 21.9, and it needs a starting point in the right region. The slides (page 30) fix both with a ladder: sample at the *large* noise level first, where the density is smooth and a chain moves freely, then **anneal** (gradually lower) the noise, using the sample from one level as the starting point of the next. The word is borrowed from metallurgy and from simulated annealing: you cool slowly so the system finds a good configuration. (Page 30 literally says to "begin by sampling using the Langevin process using the smallest noise scale" and then to "anneal down the noise level"; the two instructions contradict each other, and only "start at the largest level and anneal down" makes sense of the step-size rule and of the reason for annealing, so that is the reading we use.)

### The algorithm

Page 31 gives the nested loop. The slide prints the update as $x_t = x_{t-1} - \tfrac{\epsilon_i}{2}s_\theta(x_{t-1}, \sigma_i) + \sqrt{\epsilon_i}z_{t-1}$, with the minus sign of its convention $s_\theta \approx -\nabla\log q_{\sigma_i}$ (Section 21.6); with our sign the update is the Langevin form (21.2) at level $i$:

```
x_0 drawn from a broad initial distribution (e.g. Gaussian with large variance)
for i = 1, ..., L:                       # noise levels, largest first
    eps_i = eps_0 * sigma_i^2 / sigma_L^2
    for t = 1, ..., T:
        z ~ N(0, I)
        x <- x + (eps_i / 2) * s_theta(x, sigma_i) + sqrt(eps_i) * z
    # the final x is the starting point at level i+1
return x
```

Each pass of the inner loop is exactly Langevin Monte Carlo (21.2) applied to the noisy density $q_{\sigma_i}$ with the learned score. The outer loop passes the sample down the ladder. In the last level the sampler targets (approximately) the data density itself.

### Why the step size scales as $\sigma_i^2$

The rule $\epsilon_i = \epsilon_0\sigma_i^2/\sigma_L^2$ looks arbitrary. It has a reason: it keeps the *ratio of drift to noise* the same at every level, under a working assumption about the size of the score. The assumption is that at level $i$ the score of a typical noisy point has size of order $1/\sigma_i$, the size of the regression target $-\nu/\sigma_i$. This is a heuristic, not a theorem. It is reasonable when the data occupy a thin set compared with $\sigma_i$ (as natural images do, and as the narrow modes of our mixtures do once $\sigma_i$ is large compared with their width), and it fails for broad data at small noise: in Worked example 21.7 the score is $-\tilde x/(\tau^2+\sigma^2)$ with $|\tilde x|$ of order $\sqrt{\tau^2 + \sigma^2}$, so its size is $1/\sqrt{\tau^2 + \sigma^2}$, close to $1/\sigma$ only when $\sigma \gg \tau$. Granting the assumption, one step moves the point by drift $\tfrac{\epsilon_i}{2}\cdot\tfrac1{\sigma_i}$ and by noise of size $\sqrt{\epsilon_i}$. Their ratio is
$$
\frac{\epsilon_i/(2\sigma_i)}{\sqrt{\epsilon_i}} = \frac{\sqrt{\epsilon_i}}{2\sigma_i} = \frac{\sqrt{\epsilon_0}}{2\sigma_L},
$$
independent of $i$ when $\epsilon_i\propto\sigma_i^2$. Without the scaling a step that is right for the finest level would be a negligible fraction of the large-noise region, and a step right for the coarse level would shoot far past the narrow clean distribution.

> **Worked example 21.10: annealing against plain Langevin on an unbalanced mixture (Beyond the course)**
>
> The slides describe the algorithm but give no numerical test. We built one whose exact answer is known, so the learned score can be replaced by the *exact* score and the sampler judged alone.
>
> Target: $p = 0.8\,\mathcal{N}(-4, 1) + 0.2\,\mathcal{N}(4, 1)$. The noisy density at level $\sigma$ is the mixture with the same weights and variance $1 + \sigma^2$, whose score is (21.3) with $v = 1 + \sigma^2$ and $\pi = 0.2$ (the right-hand component). The quantity we measure is the fraction of $20\,000$ chains that finish with $x > 0$; the correct value is $0.2$. (All runs use a fixed random seed; the numbers below are reproduced by the chapter's verification script.)
>
> - **Plain Langevin**, $\sigma = 0.1$ throughout, $\epsilon = 0.01$, $1000$ steps, all chains started at the left mode $x = -4$: fraction $0.00085$, i.e. under $0.1\%$ (17 chains out of 20 000). The chains almost never leave their starting mode: the barrier $p(0)/p(4)\approx 10^{-3}$ is too high for the step size.
> - **Annealed Langevin**, $L = 10$ levels from $\sigma_1 = 10$ down to $\sigma_L = 0.1$ (geometric), $\epsilon_0 = 0.01$ so $\epsilon_i = \sigma_i^2$, $T = 100$ steps per level, starting from $\mathcal{N}(0, 10^2)$: fraction $0.210$. The correct weight is recovered to within about a percentage point, and the mean of the right-hand samples is $3.97$ (the mode is at $4$) and of the left-hand ones $-3.999$.
> - **One step per level** (the diffusion model of the next section), same ten levels, $T = 1$: fraction $0.381$. The sample is on both modes, but the weights are visibly wrong.
> - **One step per level, $L = 50$ levels** from $10$ to $0.1$: fraction $0.261$, closer to $0.2$ than with 10 levels.
>
> The lesson: the large noise levels let the chains cross between modes (at $\sigma = 10$ the noisy mixture has variance $101$ and is a single broad hump); the small levels then sharpen the sample. The annealing ladder and the number of steps per level together decide how accurately the *weights* come out. We did not analyse the error of the $T = 1$ chains in closed form; the experiment shows only that it shrinks as levels are added.

### Figure and interactive

The interactive reproduces the experiment in the browser.

<!-- visual:i21-2 -->

Choose the largest noise level, the number of levels $L$, the steps $T$ per level and $\epsilon_0$, and watch the histogram of the chains after each level against the exact target. With $T = 1$ and $L = 10$ the histogram has the wrong weights; raise $L$ or $T$ and the weights move towards $(0.8, 0.2)$. Switch the mode toggle to *plain* (all chains start at $-4$ and use only the smallest noise level) to recover plain Langevin and watch the right-hand mode stay almost empty. The readouts under the plot are exact quantities (the per-level mode barrier $p(0)/p(m)$ and the per-step drift-to-noise ratio), not simulation noise.

## 21.12 Denoising diffusion models

### The simplification

Page 32 simplifies annealed Langevin by taking a single inner step, $T = 1$:

```
for i = 1, ..., L:
    z ~ N(0, I)
    x <- x + (eps_i / 2) * s_theta(x, sigma_i) + sqrt(eps_i) * z
```

(again in our sign; the slide prints $-\tfrac{\epsilon_i}{2}s_\theta$ with its opposite sign convention for $s_\theta$). One pass through the ladder of $L$ noise levels, one network evaluation per level, produces a sample. This is the **denoising diffusion model** in the form the lecture presents it. The slide's interpretation is the important sentence: "each step of applying the score function can be viewed as denoising, i.e. reversing the noise corruption process."

### Why "denoising"

By Tweedie's formula (21.6), $\mathbb{E}[x\mid\tilde x] = \tilde x + \sigma^2 s(\tilde x)$ is the best estimate of the clean point behind a noisy observation $\tilde x$ with noise level $\sigma$. A step $\tilde x\mapsto\tilde x + \tfrac{\epsilon}{2}s(\tilde x)$ is therefore a *partial* move of size $\tfrac{\epsilon}{2\sigma^2}$ towards that estimate: it removes a fraction of the noise. With the scaling of Section 21.11, $\tfrac{\epsilon_i}{2\sigma_i^2} = \tfrac{\epsilon_0}{2\sigma_L^2}$ is the same at every level. The added $\sqrt{\epsilon_i}z$ then puts back a little fresh noise, so that the chain does not collapse to a single point (the mean of the posterior) but keeps the right amount of randomness.

> **Worked example 21.11: one denoising step with the exact score**
>
> Gaussian data $\mathcal{N}(0, \tau^2)$ with $\tau = 2$, noise level $\sigma = 1$, observation $\tilde x = 3$. The exact score is $s(3) = -3/5 = -0.6$. A full denoising move $\tilde x + \sigma^2 s = 2.4$ gives the posterior mean $\mathbb{E}[x\mid\tilde x] = 0.8\cdot 3$. The posterior variance (for jointly Gaussian variables $\tau^2\sigma^2/(\tau^2 + \sigma^2)$) is $0.8$, so the clean value is $2.4\pm0.894$ (one standard deviation).
>
> Now take a Langevin step with $\epsilon = 0.1$ at this level, with random draw $z = 0.5$: $x_{\text{new}} = 3 + 0.05\cdot(-0.6) + \sqrt{0.1}\cdot 0.5 = 3 - 0.03 + 0.158114 = 3.128114$. One step moves the point by the *small* drift $-0.03$ (a $5\%$ fraction $\epsilon/(2\sigma^2) = 0.05$ of the distance $0.6$ to the posterior mean) and a random kick $0.158$ that is larger than the drift. This is the regime a diffusion model works in: a long ladder of tiny denoising moves, each dominated by noise, whose net effect over many levels is to bring a pure-noise start onto the data distribution.

### Image generation and what the course does not cover

The slides' page 33 is titled "Image generation" and contains only generated images (no extractable text), and page 34 lists references: Stanford CS236 on deep generative models, Chewi's notes *Log-Concave Sampling*, Kevin Murphy's *Probabilistic Machine Learning: Advanced Topics* (2023), and Lau, Liu and Pock on non-log-concave and non-smooth sampling by Langevin methods. The following belongs to the wider literature and is **beyond the course**, offered as orientation only: the diffusion models behind current image generators (Ho, Jain and Abbeel's DDPM, 2020; Song and co-authors' score-based stochastic differential equation framework) use a Markov forward noising chain and a particular parameterisation of the step sizes, so their sampler is related to, but not literally, the loop above. What the lecture establishes, and what is verified numerically here, is the *mechanism*: a learned score at several noise levels, plus Langevin-type steps, turns noise into samples.

> **Limitations to remember.** (1) The theory of Section 21.5 is for log-concave $p$; the sampler's behaviour on multimodal densities rests on the annealing heuristic and on experiments such as Worked example 21.10, not on a theorem in the slides. (2) We replaced the learned score by an exact score; a real model has estimation error, largest where data are scarce (Section 21.7). (3) Langevin with a fixed $\epsilon$ is biased (Theorem 21.1); the slides do not discuss a Metropolis correction. (4) The slides' formulas carry the sign and scaling slips flagged in Sections 21.3, 21.6, 21.8 and 21.11, and we have corrected them by derivation, not by consulting the original paper.

## 21.13 Exercises

1. **(Concept and computation)** Explain in two sentences why ordinary gradient descent on $f(x) = \tfrac12 x^2$ cannot be a sampler, while Langevin Monte Carlo with $f(x) = \tfrac12x^2$ can. For (21.1) with $\epsilon = 1$ give the contraction factor $B$ of the mean and the stationary variance, and compare with the target variance $1$.
2. **(Computation)** For $f(x) = x^2$ (so $A = 2$, target variance $0.5$) and $\epsilon = 0.4$, compute the stationary variance of (21.1) and its relative error. What step size gives a $10\%$ error? What is the largest stable step size?
3. **(Computation)** The slides' quadratic example drops the factor $\tfrac12$. For $\Sigma = 3$ and $\epsilon = 0.2$ compute the stationary variance of $x_{t+1} = x_t - \epsilon\Sigma^{-1}x_t + \sqrt{\epsilon}z_t$ and compare it with $\Sigma$ and with $\Sigma/2$.
4. **(Computation)** Let $\mu = 0$, $\Sigma = \mathrm{diag}(25, 1)$ and $\epsilon = 1$. For plain and for second-order Langevin give the contraction factors, the stationary variances, and the number of steps for the mean to shrink by a factor $e$ in the slow direction.
5. **(Computation)** One proximal Langevin step as in Worked example 21.3 with $f(x) = x^2/2$, $g(x) = |x|$, $\epsilon = 0.5$, $\lambda = \epsilon/2 = 0.25$ from $x_t = 2$ for the draws $z_t = -0.5$ and $z_t = -2.5$.
6. **(Proof)** (a) Show that if $p = e^{-f}/Z$ then $\nabla\log p = -\nabla f$ for any constant $Z$. (b) Show that if $p(x, y) = p_1(x)p_2(y)$ the score is $(\nabla\log p_1(x), \nabla\log p_2(y))$. (c) Compute the score of $p(x, y)\propto\exp(-x^2/2 - y^4/4)$ at $(1, 2)$.
7. **(Computation)** For the equal-weight mixture $\tfrac12\mathcal{N}(-2, 1) + \tfrac12\mathcal{N}(2, 1)$ derive $s(x) = -x + 2\tanh 2x$, evaluate $s(-1)$ and $s'(0)$, and locate the positive zero of $s$. Is it exactly at the component mean 2?
8. **(Concept and computation)** With $m = 4$, $v = 1$ and right-hand weight $\pi = 0.25$, compute $s(0)$ and $s(-3)$. By how much do they differ from the equal-weight values? What does this say about what a score model can learn about the weights?
9. **(Proof)** Prove Tweedie's formula $\nabla\log q_\sigma(\tilde x) = (\mathbb{E}[x\mid\tilde x] - \tilde x)/\sigma^2$ directly from $q_\sigma(\tilde x) = \int p(x)\mathcal{N}(\tilde x; x, \sigma^2)\,dx$ in one dimension.
10. **(Computation)** Gaussian data $\mathcal{N}(0, 9)$ and noise $\sigma = 2$. Give the noisy density, its score, the DSM-optimal slope $w$ in $s(\tilde x) = -w\tilde x$, the minimal DSM loss, and the denoised value of $\tilde x = 5$.
11. **(Computation)** For the data of Exercise 10, tabulate the minimal DSM loss at $\sigma = 2, 1, 0.1$ with weights $\lambda = 1$ and $\lambda = \sigma^2$, and explain which weighting balances the levels.
12. **(Application)** You design an annealing ladder with $L = 8$ geometric levels from $\sigma_1 = 2$ to $\sigma_8 = 0.02$ and $\epsilon_0 = 2\cdot10^{-5}$. List the levels and the step sizes $\epsilon_i = \epsilon_0\sigma_i^2/\sigma_L^2$, and verify that the drift-to-noise ratio $\sqrt{\epsilon_i}/(2\sigma_i)$ is the same at all levels.
13. **(Computation)** For Gaussian data $\mathcal{N}(0, 1)$ and exact scores, give the per-step contraction factor $1 - \epsilon_i a_i/2$ of the annealed chain at $\sigma = 1$, $0.1$ and $0.01$ when $\epsilon_0 = 2\cdot10^{-5}$, $\sigma_L = 0.01$ ($a_i = 1/(1+\sigma_i^2)$), and the number of steps to shrink the mean by a factor $e$. What does it say about $T$ at small levels?
14. **(Concept)** The slides reduce annealed Langevin to $T = 1$ steps per level. Using Worked example 21.10, state what $T = 1$ and $L = 10$ gets right, what it gets wrong, and what changes with $L = 50$. List three slips or inconsistencies in the slides that this chapter corrects.
15. **(Proof)** For $p = \tfrac12\mathcal{N}(-m, v) + \tfrac12\mathcal{N}(m, v)$ show that $p''(0) = \dfrac{e^{-m^2/(2v)}}{\sqrt{2\pi v}}\Big(\dfrac{m^2}{v^2} - \dfrac1v\Big)$ and that the origin is a local minimum iff $m^2 > v$. For components $\mathcal{N}(\mp3, 0.25)$ convolved with noise $\sigma$ find the noise level where the valley disappears.
16. **(Application)** Gaussian data $\mathcal{N}(0, 4)$, level $\sigma = 1$, exact score, step $\epsilon = 0.1$. Find the stationary variance of the Langevin chain on $q_\sigma$ and its relative error against $5$, and the number of steps for the mean to shrink by a factor $e$.

### Solutions

> **Solution 21.1**
>
> Ordinary gradient descent $x_{t+1} = (1-\epsilon)x_t$ is deterministic and converges to the single minimiser $0$: its "distribution" is a point mass, not a bell curve. Langevin adds fresh noise at every step, so the iterate keeps fluctuating around $0$ and its long-run distribution is spread out like $e^{-f}$.
>
> Here $A = 1$ and $\epsilon = 1$. The mean contracts by $B = 1 - \epsilon A/2 = 0.5$. The stationary variance solves $P = B^2P + \epsilon = 0.25P + 1$, so $P = 1/0.75 = 4/3 = 1.3333$; Theorem 21.1 gives $1/(1\cdot(1 - 1/4)) = 1.3333$. The target variance is 1, so the sampler is $33\%$ too wide, because $\epsilon = 1$ is a long step.

> **Solution 21.2**
>
> $f(x) = x^2 = \tfrac12\cdot 2x^2$ so $A = 2$ and the target is $\mathcal{N}(0, 1/2)$. With $\epsilon = 0.4$: $\epsilon A/4 = 0.2$ and $P = (1/2)/(1 - 0.2) = 0.625$, a relative error of $0.625/0.5 - 1 = 25\%$.
>
> For a $10\%$ error we need $1/(1 - \epsilon A/4) = 1.1$, so $\epsilon A/4 = 1/11$ and $\epsilon = 4/(11\cdot 2) = 2/11 = 0.1818$. Stability needs $\epsilon A < 4$, so $\epsilon < 2$; at $\epsilon = 2$, $B = 1 - 2 = -1$ and the mean oscillates forever.

> **Solution 21.3**
>
> Here $A = 1/3$ and $B' = 1 - \epsilon A = 1 - 0.2/3 = 0.93333$. The variance solves $P = B'^2P + \epsilon$, so $P = 0.2/(1 - 0.871111) = 0.2/0.128889 = 1.5517$. Equivalently $P = 1/(A(2 - \epsilon A)) = 3/(2 - 0.066667) = 1.5517$. Compared with $\Sigma = 3$ this is about half; compared with $\Sigma/2 = 1.5$ it is $3.4\%$ larger, the discretisation bias. The slides' iteration samples from $e^{-2f}$.

> **Solution 21.4**
>
> Precisions $A = \mathrm{diag}(0.04, 1)$, $\epsilon = 1$ (stable since $\epsilon\lambda_{\max} = 1 < 4$).
>
> Plain Langevin: $B = \mathrm{diag}(1 - 0.02, 1 - 0.5) = \mathrm{diag}(0.98, 0.5)$. Variances $P_1 = 25/(1 - 0.01) = 25.2525$ and $P_2 = 1/(1 - 0.25) = 1.3333$. Slow direction: an $e$-fold takes $1/(-\ln 0.98) = 49.5$ steps.
>
> Second-order Langevin: $B = (1 - \epsilon/2)I = 0.5I$ for both directions; variances $\Sigma_{ii}/(1 - 1/4)$: $33.333$ and $1.3333$; an $e$-fold takes $1/(-\ln 0.5) = 1.44$ steps. The second-order sampler is about 34 times faster in the slow direction but, at this large $\epsilon$, has a $33\%$ bias in *both* directions (the plain sampler's bias is $1\%$ in the slow direction and $33\%$ in the fast direction). With $\epsilon = 0.1$ the second-order bias would fall to $2.6\%$ in both and the mixing would still be fast.

> **Solution 21.5**
>
> Since $\lambda g = 0.25|x|$, the soft threshold is at $0.25$. Inner point: $v = x - \tfrac{\epsilon}{2}\nabla f + \sqrt{\epsilon}z = 2 - 0.25\cdot 2 + \sqrt{0.5}z = 1.5 + 0.707107z$.
>
> $z = -0.5$: $v = 1.5 - 0.353553 = 1.146447$, prox gives $1.146447 - 0.25 = 0.896447$.
>
> $z = -2.5$: $v = 1.5 - 1.767767 = -0.267767$; $|v| > 0.25$, so prox gives $-(0.267767 - 0.25) = -0.017767$, just across zero with the shrunk magnitude.

> **Solution 21.6**
>
> (a) $\log p = -f - \log Z$ and $\log Z$ is a constant of $x$, so $\nabla\log p = -\nabla f$.
>
> (b) $\log p(x, y) = \log p_1(x) + \log p_2(y)$. The gradient with respect to $x$ is $\nabla\log p_1(x)$ (the second term does not depend on $x$), and similarly for $y$.
>
> (c) $\log p = -x^2/2 - y^4/4 + \text{const}$, so the score is $(-x, -y^3)$; at $(1, 2)$ it is $(-1, -8)$.

> **Solution 21.7**
>
> By (21.3) with $m = 2$, $v = 1$, $\pi = \tfrac12$: $s(x) = -x + 2\tanh(2x)$. Derivation: the component scores are $-(x \mp 2)$ and the posterior weights are $r_\pm$ with $r_+ - r_- = \tanh(2x)$ and $\sum_kr_k\mu_k = 2(r_+ - r_-)$; then $s = -x + 2\tanh 2x$.
>
> $s(-1) = 1 + 2\tanh(-2) = 1 - 1.928055 = -0.928055$. $s'(x) = -1 + 4\,\mathrm{sech}^2(2x)$, so $s'(0) = -1 + 4 = 3 > 0$ (the origin is repelling: a density minimum).
>
> The positive zero solves $x = 2\tanh 2x$; numerically $x = 1.99865$. It is *not* exactly the component mean 2: the overlap of the two components pulls the mode of the mixture slightly towards the origin ($2 - 1.99865 = 0.00135$).

> **Solution 21.8**
>
> $s(x) = -x + 4\tanh\big(4x + \tfrac12\ln\tfrac{0.25}{0.75}\big)$. At $x = 0$: $\tfrac12\ln\tfrac13 = -0.549306$ and $\tanh(-0.549306) = -0.5$ (indeed $\tanh(\tfrac12\ln r) = (r-1)/(r+1) = (\tfrac13 - 1)/(\tfrac13 + 1) = -0.5$), so $s(0) = -2$, against $0$ for equal weights: a shift of $2$. At $x = -3$: $\tanh(-12 - 0.5493)\approx-1$, so $s(-3) = 3 - 4 = -1$ to within $10^{-9}$, the same as for equal weights (difference $2\cdot10^{-10}$).
>
> A score model can learn the weights only from points near the valley, where the score differs; deep inside the modes the scores are identical for every weighting. Since almost no training samples lie near the valley (Worked example 21.6), the weights are hard to learn, which is the point of the slide on mixtures.

> **Solution 21.9**
>
> Write $q(\tilde x) = \int p(x)\,k(\tilde x - x)\,dx$ with $k(u) = (2\pi\sigma^2)^{-1/2}e^{-u^2/(2\sigma^2)}$, so $k'(u) = -\tfrac{u}{\sigma^2}k(u)$. Differentiating under the integral sign,
> $q'(\tilde x) = \int p(x)\Big(-\frac{\tilde x - x}{\sigma^2}\Big)k(\tilde x - x)\,dx .$
> Divide by $q(\tilde x)$. By Bayes' rule $p(x)k(\tilde x - x)/q(\tilde x)$ is the posterior density of $x$ given $\tilde x$, so
> $\frac{q'(\tilde x)}{q(\tilde x)} = -\frac{1}{\sigma^2}\,\mathbb{E}\big[\tilde x - x\mid\tilde x\big] = \frac{\mathbb{E}[x\mid\tilde x] - \tilde x}{\sigma^2}. \qquad\blacksquare$
> Check: Gaussian data $\mathcal{N}(0, 4)$, $\sigma = 1$, $\tilde x = 3$: $(2.4 - 3)/1 = -0.6 = -3/5$ ✓.

> **Solution 21.10**
>
> $\tilde x\sim\mathcal{N}(0, 9 + 4) = \mathcal{N}(0, 13)$, score $-\tilde x/13$. DSM with $s(\tilde x) = -w\tilde x$ has loss $w^2\cdot 13 - 2w\,\mathbb{E}[\tilde x\nu]/\sigma + 1/\sigma^2$, and $\mathbb{E}[\tilde x\nu] = \sigma = 2$, so the loss is $13w^2 - 2w + \tfrac14$, minimised at $w = 1/13 = 0.076923$ with value $\tfrac14 - \tfrac1{13} = 0.173077$. Denoised value: $\mathbb{E}[x\mid\tilde x] = \tfrac{9}{13}\cdot 5 = 3.461538$; via Tweedie, $5 + 4\cdot(-5/13) = 3.461538$ ✓.

> **Solution 21.11**
>
> The minimal DSM loss at level $\sigma$ is $1/\sigma^2 - 1/(9 + \sigma^2)$; times $\sigma^2$ it is $9/(9+\sigma^2)$.
>
> | $\sigma$ | $\lambda = 1$ | $\lambda = \sigma^2$ |
> |---|---|---|
> | 2 | 0.173077 | 0.692308 |
> | 1 | 0.9 | 0.9 |
> | 0.1 | 99.889012 | 0.998890 |
>
> Unweighted, the level $\sigma = 0.1$ contributes about 577 times as much as $\sigma = 2$ and would dominate training. With $\lambda = \sigma^2$ all three lie between $0.69$ and $1$, so the weighting balances the levels.

> **Solution 21.12**
>
> The ratio is $(0.02/2)^{1/7} = 0.01^{1/7} = 0.517947$, so the levels are $\sigma_i = 2\cdot0.517947^{i-1}$: $2,\ 1.035895,\ 0.536539,\ 0.277899,\ 0.143937,\ 0.074552,\ 0.038614,\ 0.02$. Step sizes $\epsilon_i = 2\cdot10^{-5}\sigma_i^2/0.02^2 = 0.05\,\sigma_i^2$: $0.2,\ 0.053654,\ 0.014394,\ 0.003861,\ 0.001036,\ 2.78\cdot10^{-4},\ 7.46\cdot10^{-5},\ 2\cdot10^{-5}$. The drift-to-noise ratio is $\sqrt{\epsilon_i}/(2\sigma_i) = \sqrt{0.05}\,\sigma_i/(2\sigma_i) = \sqrt{0.05}/2 = 0.111803$ at every level (the same as $\sqrt{\epsilon_0}/(2\sigma_L) = 0.004472/0.04$).

> **Solution 21.13**
>
> $\epsilon_i = 2\cdot10^{-5}\sigma_i^2/10^{-4} = 0.2\sigma_i^2$.
>
> $\sigma = 1$: $\epsilon = 0.2$, $a = 1/2$, factor $1 - 0.2\cdot0.5/2 = 0.95$, $e$-fold in $1/(-\ln 0.95) = 19.5$ steps.
>
> $\sigma = 0.1$: $\epsilon = 0.002$, $a = 1/1.01$, factor $1 - 0.001/1.01 = 0.999010$, about $1009$ steps.
>
> $\sigma = 0.01$: $\epsilon = 2\cdot10^{-5}$, $a = 1/1.0001$, factor $0.99999$, about $100\,009$ steps.
>
> When the noise is smaller than the data spread, the score is almost that of the data, the contraction factor is nearly $1$, and a large number of steps $T$ would be needed for equilibrium *of the mean* at that level; in annealing this is tolerable because the sample arriving from the previous level is already close to the data distribution, so little remains to be corrected.

> **Solution 21.14**
>
> With $T = 1$ and $L = 10$ the chains finish on both modes (right-hand fraction $0.381$) so mode crossing works, but the weights are wrong: $0.38$ against the true $0.2$. With $L = 50$ the fraction is $0.261$, closer to $0.2$; more levels means more total steps and each level changes the distribution less. Annealed Langevin with $T = 100$ steps gives $0.210$.
>
> The slips: (i) the sign in front of the score in the sampler (pages 10, 15, 16 write $-\epsilon s$ with $s = \nabla\log p$, which would descend the density; the later pages 19 to 32 consistently use the opposite convention $s_\theta \approx -\nabla\log q_\sigma$, under which their formulas are right, and page 12 prints the Gaussian score with that opposite sign); (ii) the missing factor $\tfrac12$ in the gradient term of the quadratic example (pages 5 and 7), which changes the target to $e^{-2f}$; (iii) the ordering of the noise levels: $\sigma_1\le\cdots\le\sigma_L$ on pages 25 and 26 against the decreasing example on page 29, and page 30's instruction to begin at the *smallest* noise scale and then anneal *down*. (The annealing step size $\epsilon_i/2$ on pages 31 and 32 and the target $n/\sigma$ on page 20 are correct in the typeset slides, even though a plain-text extraction can make them look like $\epsilon_i^2$ and $n/\sigma^2$.)

> **Solution 21.15**
>
> $p(x) = \tfrac12 g(x + m) + \tfrac12 g(x - m)$ with $g(u) = (2\pi v)^{-1/2}e^{-u^2/(2v)}$ and $g''(u) = (u^2/v^2 - 1/v)g(u)$. At $x = 0$ both terms equal $(m^2/v^2 - 1/v)g(m)$ (since $g$ is even), so $p''(0) = (m^2/v^2 - 1/v)\,e^{-m^2/(2v)}/\sqrt{2\pi v}$. The factor in front is positive, so $p''(0) > 0$ (a local minimum, a valley) iff $m^2/v^2 > 1/v$, i.e. $m^2 > v$.
>
> With components $\mathcal{N}(\mp3, 0.25)$ and Gaussian noise of standard deviation $\sigma$, the noisy component variance is $v = 0.25 + \sigma^2$. The valley disappears at $v = m^2 = 9$, so $\sigma^2 = 8.75$ and $\sigma = 2.958040$. (This shows that the local minimum at the origin disappears; the statement that the mixture is then unimodal is the classical result for equal-weight, equal-variance mixtures, which we did not prove here.)

> **Solution 21.16**
>
> Here $q_\sigma = \mathcal{N}(0, 5)$, $a = 1/5$, $\epsilon = 0.1$. Stationary variance $P = 5/(1 - \epsilon a/4) = 5/(1 - 0.005) = 5.025126$, a relative error of $0.5\%$. The mean contracts by $B = 1 - \epsilon a/2 = 0.99$ per step, so an $e$-fold takes $1/(-\ln 0.99) = 99.5$ steps.

## 21.14 Summary

Langevin Monte Carlo is gradient descent with a calibrated Gaussian noise: $x_{t+1} = x_t - \tfrac{\epsilon}{2}\nabla f(x_t) + \sqrt{\epsilon}z_t$ samples (approximately) from $e^{-f}$. For a quadratic the bias of a fixed step size is exactly computable, $P_\epsilon = \Sigma(I - \tfrac{\epsilon}{4}\Sigma^{-1})^{-1}$, and the continuous-time limit has $e^{-f}$ as an exact stationary density. The Langevin family has preconditioned, proximal, primal–dual and mirror versions that parallel Newton, proximal gradient, splitting methods and mirror descent. To sample from a distribution known only through data one needs its score $\nabla\log p$; fitting it directly is unreliable in low-density regions, and for separated modes the mixing weights are invisible to the score. Denoising score matching turns the problem into regression on the known noise, with the exact equivalence of Theorem 21.2, and the optimal model is a denoiser (Tweedie's formula). Several noise levels with weights $\sigma^2$ balance the training; annealed Langevin dynamics then sample from the largest noise level downwards, and the diffusion model is the one-step-per-level version.

- Langevin: $x_{t+1} = x_t - \tfrac{\epsilon}{2}\nabla f + \sqrt{\epsilon}z$; target $e^{-f}$; bias of order $\epsilon$; step limited by $\epsilon\lambda_{\max} < 4$.
- Score: $s = \nabla\log p$; independent of normalisation; for separated mixtures independent of the weights; sampler $x \leftarrow x + \tfrac{\epsilon}{2}s + \sqrt{\epsilon}z$.
- Denoising score matching: minimise $\mathbb{E}\|s_\theta(x + \sigma\nu) + \nu/\sigma\|^2$; equals explicit score matching up to a constant; Tweedie: $\mathbb{E}[x\mid\tilde x] = \tilde x + \sigma^2 s$.
- Noise-conditional model with loss weights $\sigma_i^2$: $\sum_i\mathbb{E}\|\sigma_is_\theta(x + \sigma_i\nu, \sigma_i) + \nu\|^2$.
- Annealed Langevin: levels from large to small, $\epsilon_i = \epsilon_0\sigma_i^2/\sigma_L^2$; diffusion model: one step per level.

## Sources

- Stanford EE364B, *Convex Optimization II* (course page: https://web.stanford.edu/class/ee364b/): lecture slides "Diffusion Models" (M. Pilanci, May 30, 2023): stochastic gradient descent, Langevin diffusion, noisy versus ordinary gradient descent, variants of the Langevin sampler, score functions and their examples, learned score sampling, denoising score matching, multiple noise scales, annealed Langevin dynamics, denoising diffusion models, and the reference list. Slide pages 21 and 22 (numerical swiss-roll example) and 33 (image generation) are figures without extractable text and are only described.
- Supplementary (named on the slides, not consulted): Y. Song and S. Ermon, "Generative Modeling by Estimating Gradients of the Data Distribution", NeurIPS 2019; S. Chewi, *Log-Concave Sampling*; K. Murphy, *Probabilistic Machine Learning: Advanced Topics* (2023); T. Lau, H. Liu and T. Pock, *Non-Log-Concave and Nonsmooth Sampling via Langevin Monte Carlo Algorithms* (2023).
- Beyond the course, from general knowledge and not consulted: the Fokker–Planck equation (Section 21.4), Tweedie's formula (Section 21.8) and the mention of DDPM and score-based SDE models (Section 21.12).
- Author-created beyond the course: Theorem 21.1 and its proof, the exact discretisation-bias formulas and Worked examples 21.1, 21.2 and 21.4, the proof of Theorem 21.2 (the slide states that a short derivation exists and omits it), Worked examples 21.5 to 21.11 (the mixture analysis, the Gaussian denoising example, the balancing table and the annealing experiment with exact scores), and Exercises 21.1 to 21.16. Mistakes of sign and scale in the slides were identified and corrected by derivation.
