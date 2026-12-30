## 12.1 A random walk that works at every time scale

Chapter 5 modelled a price as a random walk: at each tick the price moves up or down by a random step, and the position after $n$ steps is the sum $S_n = X_1 + \cdots + X_n$. That model has a built-in clock. Somebody has to decide how long a step lasts (a second? a day?) and what a single step looks like. For many questions in finance that choice is arbitrary, and it is uncomfortable when the answer to a question depends on it.

Here is the difficulty in concrete form. Suppose a trader models daily log-price changes as independent normal random variables with mean 0 and standard deviation 1.2%. A risk manager in the same firm wants a model for ten-minute changes, and a pension fund wants one for annual changes. Ideally all three should be *the same model viewed at different magnifications*, so that adding up the ten-minute changes in a day gives exactly the daily model, and adding up the daily changes in a year gives exactly the annual one. A random walk with steps of one fixed size cannot do that: a sum of $\pm 1$ steps is not itself a $\pm 1$ step.

Normal random variables can. If two independent normal changes are added, the result is again normal, and the variances add (Chapter 4). So if the change over any time interval of length $\Delta t$ is normal with variance proportional to $\Delta t$, then the change over two consecutive intervals is normal with variance proportional to $2\Delta t$, which is exactly what the rule predicts for an interval of length $2\Delta t$. The rule is consistent at every time scale at once. A process with these properties, and with paths that have no jumps, is a **Brownian motion**, the subject of Lecture 14 of MIT 18.642 and the foundation of everything the course later does with continuous-time models: Itô calculus, stochastic differential equations and the Black–Scholes equation.

This chapter answers four questions in the order the lecture takes them. What exactly is a Brownian motion, and which properties follow from the definition? What does its probability density look like, and why does it satisfy the *diffusion equation*? Why is Brownian motion the inevitable limit of random walks, whatever the distribution of their steps? And how do we add a trend (drift), change the magnification (scaling), and move into two dimensions? Chapter 13 then studies functionals of the path: the running maximum, hitting times, reflection and quadratic variation.

## 12.2 From pollen grains to bond prices

The lecture opens with a short history, and the history explains why one mathematical object serves physicists and financiers alike (18.642, Lecture 14, slide "History").

- 1827: the English botanist Robert Brown watched pollen grains suspended in water through a microscope and saw them move in a ceaseless zig-zag, with no apparent cause.
- 1900: the French mathematician Louis Bachelier, in his doctoral thesis, used the same kind of random motion to model price movements in the French bond market. Finance had Brownian motion five years before physics did.
- 1904–1905: Albert Einstein explained Brown's observation as the result of continuous bombardment of the pollen by water molecules, and described it as a diffusion process (the slide dates this 1904; Einstein's paper on the subject appeared in 1905).
- 1923: the MIT mathematician Norbert Wiener gave the mathematical foundation: he proved that a random process with the required properties really exists. For this reason Brownian motion is also called the **Wiener process**, and later chapters write $W(t)$ for it as often as $B(t)$.

The lecturer then shows a simulation in two dimensions (Lecture 14_2, "Two-Dimensional Brownian Motion"). A particle starts at the origin. At every step it makes an independent Gaussian move in the horizontal direction and an independent Gaussian move in the vertical direction. Paging through the frames, from a path of 10 steps to a path of 2,000 steps, one sees the behaviour Brown saw: the motion is jagged and unpredictable in direction, and, as the lecturer stresses, it has no tendency to drift left, right, up or down. The movements are symmetric. Section 12.10 returns to this picture with the tools to describe it exactly. First we need the one-dimensional object, since a two-dimensional Brownian motion is simply two independent one-dimensional ones, one for each coordinate.

## 12.3 The definition of Brownian motion

### What we want from the model

Before the formal definition, here is what we want, in words. We want a random function of time $t \ge 0$, starting at 0, whose change over any time interval is

- unpredictable from the past (independent of what happened before),
- centred (no systematic tendency up or down),
- normally distributed, with a variance that grows in proportion to the length of the interval,
- and continuous: the path can be drawn without lifting the pen.

The analogy is a drunkard walking along a line who takes so many tiny steps that we only ever see the blurred result. The analogy is useful for intuition but breaks down in one important way: a drunkard's path, viewed closely enough, is made of straight segments, while a Brownian path is jagged at *every* magnification. Section 12.9 makes this precise.

### The formal definition

A **stochastic process** in continuous time is a family of random variables $\{B(t), t \ge 0\}$, one for each time $t$, all defined on the same probability space. For each outcome $\omega$ of the underlying experiment, the function $t \mapsto B(t)$ is one *sample path* (or *realization*) of the process. The lecture describes Brownian motion as a continuous-time, continuous-state-space Markov process and defines it by four properties.

> **Definition 12.1 (Brownian motion)**
>
> A stochastic process $\{B(t), t \ge 0\}$ is a **Brownian motion with diffusion coefficient** $\sigma^2 > 0$ if
>
> 1. (Start) $B(0) = 0$.
>
> 2. (Normal increments) For every time $t \ge 0$ and every time increment $\Delta t > 0$, $B(t + \Delta t) - B(t) \sim N(0, \sigma^2\Delta t)$.
>
> 3. (Independent increments) For all times $0 \le t_1 < t_2 \le t_3 < t_4$, the increments $B(t_2) - B(t_1)$ and $B(t_4) - B(t_3)$ are independent random variables. More generally, increments over any finite number of non-overlapping intervals are mutually independent.
>
> 4. (Continuity) $B(t)$ is a continuous function of $t$.
>
> When $\sigma^2 = 1$ the process is called **standard Brownian motion**.

Let us unpack the notation. $N(m, v)$ denotes the normal distribution with mean $m$ and variance $v$; the second argument is a *variance*, not a standard deviation. The **increment** $B(t + \Delta t) - B(t)$ is the vertical change of the path over the time interval from $t$ to $t + \Delta t$. The **diffusion coefficient** $\sigma^2$ is the variance per unit time: over an interval of length $\Delta t$ the increment has variance $\sigma^2\Delta t$ and standard deviation $\sigma\sqrt{\Delta t}$. In the lecture's words, larger time increments have greater variation in the vertical increment.

Three remarks explain why each clause is there.

*Condition 2 says that the distribution of an increment depends only on the length of the interval*, not on where the interval sits on the time axis. The increment from $t = 3$ to $t = 3.5$ has the same distribution as the increment from $t = 100$ to $t = 100.5$. This property is called *stationary increments*.

*Condition 3 is the "no memory" requirement.* The condition $t_2 \le t_3$ allows the two intervals to touch at an endpoint ($t_2 = t_3$) but not to overlap. Overlapping increments are *not* independent: the increments over $[0, 2]$ and $[1, 3]$ share the piece over $[1, 2]$.

*Condition 4 rules out jumps.* It is not implied by the other three in a usable way; one can build pathological processes that satisfy conditions 1 to 3 but have discontinuous paths (for example, take a Brownian motion and change its value at one independently chosen random time; no finite set of times ever sees the change, so the distributions in conditions 1 to 3 are untouched). What the theory shows is that a version with continuous paths always exists, and the definition insists on that version.

Is there any process at all that satisfies all four conditions? This is a real mathematical question: the conditions constrain uncountably many random variables at once, and it is not obvious that they are consistent. Wiener's 1923 achievement was to prove existence. Section 12.6 gives the construction the course uses: Brownian motion is the limit of rescaled random walks.

### Notation for normal random variables

The lecture fixes notation that the rest of the course uses constantly. For a standard normal random variable $Z \sim N(0, 1)$, the probability density function (pdf) and cumulative distribution function (cdf) are

$$
\varphi(z) = \frac{1}{\sqrt{2\pi}}\,e^{-z^2/2}, \qquad \Phi(c) = P(Z \le c) = \int_{-\infty}^{c}\varphi(z)\,dz, \qquad -\infty < z, c < +\infty .
$$

Lower-case $\varphi$ ("phi") is the density, upper-case $\Phi$ the cdf. For a normal random variable $Y \sim N(\mu, \tau^2)$ with mean $\mu$ and standard deviation $\tau > 0$, write $Y = \mu + \tau Z$. Then $Y \le c$ exactly when $Z \le (c - \mu)/\tau$, so

$$
F_Y(c) = P(Y \le c) = \Phi\Big(\frac{c - \mu}{\tau}\Big), \qquad p(y) = \frac{d}{dy}F_Y(y) = \frac{1}{\tau}\,\varphi\Big(\frac{y - \mu}{\tau}\Big).
$$

The factor $1/\tau$ in the density comes from the chain rule: differentiating $\Phi((y - \mu)/\tau)$ with respect to $y$ gives $\varphi((y - \mu)/\tau)$ times the derivative of the inside, $1/\tau$. Every probability about a Brownian motion at a single time reduces to an evaluation of $\Phi$ through this standardization. The symmetry $\varphi(-z) = \varphi(z)$ gives the identity $\Phi(-c) = 1 - \Phi(c)$, which we use repeatedly.

## 12.4 Properties that follow from the definition

### The Markov property

Fix a time $t$ and a later time $t + \Delta t$. Write the future value as the present value plus an increment:

$$
B(t + \Delta t) = B(t) + \big[B(t + \Delta t) - B(t)\big] .
$$

The bracket is independent of everything that happened up to time $t$. Why? The past values $B(s)$, $s \le t$, are all sums of increments over intervals inside $[0, t]$ (because $B(s) = B(s) - B(0)$), and those intervals do not overlap $[t, t + \Delta t]$. By condition 3, the bracket is therefore independent of any finite collection of past values; a standard measure-theoretic extension (not needed in this book) upgrades this to independence from the whole past path. So the future is "the present plus fresh, independent noise".

To state this precisely the lecture introduces the **information set** $\mathcal{F}_t$: the information contained in the path $\{B(s), s \le t\}$ up to time $t$. (In measure-theoretic language $\mathcal{F}_t$ is the $\sigma$-field generated by these random variables, and the increasing family $\{\mathcal{F}_t\}$ is the *filtration* of the process; Chapter 5 used the discrete-time version $\mathcal{F}_n$.) The **Markov property** says

$$
\text{the conditional distribution of } B(t + \Delta t) \text{ given } \mathcal{F}_t \ \text{ equals the conditional distribution of } B(t + \Delta t) \text{ given } B(t) .
$$

In the lecture's phrase, displacements are independent of the past, apart from the last value of the past. Knowing how the path arrived at $B(t)$ adds nothing beyond knowing $B(t)$ itself.

### Mean, variance and the square-root law

Take $t > 0$. Since $B(0) = 0$, the value $B(t) = B(t) - B(0)$ is an increment over $[0, t]$, so condition 2 with $\Delta t = t$ gives $B(t) \sim N(0, \sigma^2 t)$. Therefore

$$
E[B(t)] = 0, \qquad \mathrm{Var}[B(t)] = E[B(t)^2] = \sigma^2 t, \qquad \mathrm{SD}[B(t)] = \sigma\sqrt{t} .
$$

(The variance equals $E[B(t)^2]$ because the mean is 0: $\mathrm{Var}[X] = E[X^2] - (E[X])^2$.) The mean stays at 0 forever, but the spread grows. Drawing the curves $\pm\sigma\sqrt{t}$, as the lecturer does, gives a pair of sideways parabolas that contain any particular path about 68% of the time at a fixed $t$; the curves $\pm 2\sigma\sqrt{t}$ contain it about 95% of the time. This is the continuous-time version of the square-root law for random walks in Chapter 5.

### The covariance function

How strongly is the value at one time tied to the value at another? Take $s < t$. The path up to time $t$ contains the path up to time $s$, plus an independent increment. Following the lecture,

$$
\begin{aligned}
\mathrm{Cov}[B(s), B(t)] &= E[B(s)B(t)] && \text{(both means are 0)}\\
&= E\big[B(s)\big(B(s) + [B(t) - B(s)]\big)\big] && \text{(split } B(t)\text{)}\\
&= E[B(s)^2] + E\big[B(s)\,[B(t) - B(s)]\big] && \text{(linearity)}\\
&= E[B(s)^2] + E[B(s)]\,E[B(t) - B(s)] && \text{(independence of } [0,s] \text{ and } [s,t] \text{ increments)}\\
&= \sigma^2 s + 0 .
\end{aligned}
$$

The fourth line uses the fact that the expectation of a product of *independent* random variables is the product of the expectations. Since $s < t$, we can write the result symmetrically:

$$
\mathrm{Cov}[B(s), B(t)] = \sigma^2\min(s, t) \quad \text{for all } s, t \ge 0 .
$$

The covariance is the variance of the *shared* part of the two values, the part of the path over $[0, \min(s, t)]$. Dividing by the standard deviations gives the correlation

$$
\mathrm{Corr}[B(s), B(t)] = \frac{\sigma^2 s}{\sigma\sqrt{s}\,\sigma\sqrt{t}} = \sqrt{\frac{s}{t}} \qquad (0 < s \le t),
$$

which is close to 1 when $s$ and $t$ are close together and decays as the gap grows. Note that $\sigma$ cancels: correlation does not depend on the diffusion coefficient.

### The whole path at finitely many times

The covariance formula and the normality of increments together pin down the joint distribution of the process at any finite set of times $0 < t_1 < t_2 < \cdots < t_n$. Write each value as a running sum of increments:

$$
B(t_k) = \sum_{j=1}^{k}\big[B(t_j) - B(t_{j-1})\big], \qquad t_0 = 0 .
$$

The increments are independent normals with variances $\sigma^2(t_j - t_{j-1})$, so the vector $(B(t_1), \ldots, B(t_n))$ is a fixed linear transformation (a lower-triangular matrix of ones) applied to a vector of independent normals. Such a vector is **jointly normal** (also called *multivariate normal* or *Gaussian*): every linear combination $a_1B(t_1) + \cdots + a_nB(t_n)$ is a normal random variable. A jointly normal vector is completely determined by its mean vector and covariance matrix. For Brownian motion the means are all 0 and the covariances are $\sigma^2\min(t_i, t_j)$. These joint distributions are the **finite-dimensional distributions** of the process; Problem Set 4 uses them in the scaling problem of Section 12.9.

### Brownian motion started elsewhere

Nothing above depended on the starting value being 0 except the bookkeeping. If we set $B(0) = x$ for a fixed number $x$ and keep conditions 2 to 4, all the properties survive with means shifted by $x$: $B(t) \sim N(x, \sigma^2 t)$ and the covariances are unchanged. The lecture calls this "Brownian motion starting at $x$". It is the natural object once we condition on the present: by the Markov property, after time $s$ the process behaves like a Brownian motion starting at $B(s)$.

> **Worked example 12.1: one path seen at two times**
>
> Let $B$ be a standard Brownian motion ($\sigma = 1$). Consider the values at $s = 1$ and $t = 3$.
>
> *Moments.* $B(1) \sim N(0, 1)$ and $B(3) \sim N(0, 3)$. The covariance is $\min(1, 3) = 1$ and the correlation is $\sqrt{1/3} = 0.5774$.
>
> *Unconditional probability.* $P(B(3) > 2) = 1 - \Phi(2/\sqrt{3}) = 1 - \Phi(1.1547) = 0.1241$.
>
> *Conditional probability.* Suppose we have observed $B(1) = 1$. By the Markov property only this value matters, and $B(3) = 1 + [B(3) - B(1)]$ where the increment is $N(0, 2)$, independent of $B(1)$. So, given $B(1) = 1$, $B(3) \sim N(1, 2)$ and
>
> $P\big(B(3) > 2 \mid B(1) = 1\big) = P\big(B(3) - B(1) > 1\big) = 1 - \Phi\Big(\frac{1}{\sqrt{2}}\Big) = 1 - \Phi(0.7071) = 0.2398$.
>
> Observing a value of 1 at time 1 nearly doubles the probability of being above 2 at time 3 (from 0.1241 to 0.2398). That is the positive correlation at work: half of the required distance has already been covered, and the remaining increment has only two units of time to supply the other half.
>
> *Sanity check.* By the law of total probability the unconditional 0.1241 must be the average of the conditional probability $1 - \Phi\big((2 - b)/\sqrt{2}\big)$ over $b \sim N(0, 1)$. Integrating numerically gives 0.1241, as it must (the verification script performs this integral).

## 12.5 The probability model as a diffusion

### The transition density

The lecture next writes the probability model of the whole process in one formula. Take times $s < t$ and let $X = B(s)$ and $Y = B(t)$. Given $X = x$, the value $Y$ is $x$ plus an independent $N(0, \sigma^2(t - s))$ increment, so

$$
[\,Y \mid X = x\,] \sim N\big(x, \sigma^2(t - s)\big), \qquad t > s .
$$

Applying the density formula of Section 12.3 with mean $x$ and variance $\tau^2 = \sigma^2(t - s)$ gives the **transition density**

$$
p(y, t \mid x) = \frac{1}{\sqrt{2\pi\sigma^2(t - s)}}\,\exp\Big(-\frac{(y - x)^2}{2\sigma^2(t - s)}\Big) .
$$

Read $p(y, t \mid x)$ as "the density of being at level $y$ at time $t$, given level $x$ at the earlier time $s$". The starting time $s$ is kept fixed and left out of the notation. It is a Gaussian bump centred at the starting level $x$ whose width $\sigma\sqrt{t - s}$ grows with elapsed time. Because of the Markov property and independent increments, these transition densities determine the whole process: the joint density of the values at times $t_1 < \cdots < t_n$ is the product of the transition densities from each time to the next.

### The diffusion equation

The lecture then states a remarkable fact: as a function of $(y, t)$, the transition density solves a partial differential equation.

> **Theorem 12.1 (the diffusion equation)**
>
> For fixed $x$ and $s$, the transition density $p(y, t \mid x)$ of Brownian motion with diffusion coefficient $\sigma^2$ satisfies, for all $y$ and all $t > s$,
>
> $\frac{\partial p}{\partial t} = \frac{1}{2}\,\sigma^2\,\frac{\partial^2 p}{\partial y^2}$.

The left side is the rate at which the density at a fixed level $y$ changes with time. The right side is proportional to the *curvature* of the density in $y$. The lecturer calls the identity easy to verify for $s = 0$ and $\sigma = 1$; let us verify it in that case with every step, then deduce the general case.

**Proof for $s = 0$, $\sigma = 1$, $x = 0$.** Here $p(y, t) = (2\pi t)^{-1/2}e^{-y^2/(2t)}$ for $t > 0$. The cleanest route is through the logarithm, $\ln p = -\tfrac12\ln(2\pi) - \tfrac12\ln t - y^2/(2t)$.

*Time derivative.* Differentiate $\ln p$ in $t$, holding $y$ fixed: $\partial_t \ln p = -\dfrac{1}{2t} + \dfrac{y^2}{2t^2}$. Since $\partial_t p = p\,\partial_t\ln p$,

$$
\frac{\partial p}{\partial t} = p\,\Big(\frac{y^2}{2t^2} - \frac{1}{2t}\Big) = p\,\frac{y^2 - t}{2t^2} .
$$

*First space derivative.* $\partial_y \ln p = -y/t$, so $\partial_y p = -\dfrac{y}{t}\,p$.

*Second space derivative.* Apply the product rule to $-\tfrac{y}{t}\,p$:

$$
\frac{\partial^2 p}{\partial y^2} = -\frac{1}{t}\,p - \frac{y}{t}\,\frac{\partial p}{\partial y} = -\frac{1}{t}\,p + \frac{y^2}{t^2}\,p = p\,\frac{y^2 - t}{t^2} .
$$

Comparing the two displayed results, $\partial_t p = \tfrac12\,\partial_{yy}p$. ∎

**General case.** Let $\tau = \sigma^2(t - s)$. Then $p(y, t \mid x) = (2\pi\tau)^{-1/2}e^{-(y - x)^2/(2\tau)}$, which is the special case above with $t$ replaced by $\tau$ and $y$ replaced by $u = y - x$. The special case gives $\partial p/\partial\tau = \tfrac12\,\partial^2 p/\partial u^2$. Now $\partial u/\partial y = 1$, so $\partial^2 p/\partial y^2 = \partial^2 p/\partial u^2$; and by the chain rule $\partial p/\partial t = (\partial p/\partial\tau)(d\tau/dt) = \sigma^2\,\partial p/\partial\tau$. Hence $\partial p/\partial t = \sigma^2\cdot\tfrac12\,\partial^2p/\partial y^2$. ∎

### What the equation says about the shape

The two formulas in the proof carry more information than the equation itself. With $\sigma = 1$ and start at 0,

$$
\frac{\partial p}{\partial t} = p\,\frac{y^2 - t}{2t^2}
\quad\begin{cases} < 0 & \text{if } |y| < \sqrt{t} \ \text{(near the middle)},\\ = 0 & \text{if } |y| = \sqrt{t},\\ > 0 & \text{if } |y| > \sqrt{t} \ \text{(in the tails)}. \end{cases}
$$

As time passes the density *falls in the middle and rises in the tails*: probability flows outwards, from where the curve is concave (curvature negative) to where it is convex (curvature positive). The boundary between the two regions is at $y = \pm\sqrt{t}$, one standard deviation from the centre, and these are exactly the inflection points of the normal density, where the curvature changes sign. The lecturer makes this point while paging through the slides of Lecture 14_3 ("Diffusion Normal Density"), which plot the density of $B(t)$ for $t = 1, 1.5, 2, \ldots, 10$ on the common range $-10 \le x \le 10$. Figure 12.1 reproduces that sequence and adds a panel showing $\partial p/\partial t$ at $t = 1$.

<!-- visual:f12-1 -->

In Figure 12.1 the left panel shows the densities for nineteen times from $t = 1$ (tallest, narrowest, peak height $1/\sqrt{2\pi} = 0.3989$) to $t = 10$ (flattest, peak height $1/\sqrt{20\pi} = 0.1262$). Notice that every curve encloses area 1 and that two consecutive curves, for times $t_1 < t_2$, cross where $y^2 = \frac{t_1t_2}{t_2 - t_1}\ln(t_2/t_1)$: at $|y| = 1.10$ for the pair $t = 1, 1.5$ and at $|y| = 3.12$ for the pair $t = 9.5, 10$. Inside the crossing points the later curve is lower, outside it is higher: the height lost in the middle reappears in the tails. The right panel shows the rate of change $\partial p/\partial t$ at $t = 1$; it is negative on $(-1, 1)$ and positive outside, with zeros exactly at the inflection points $\pm 1$.

> **Worked example 12.2: checking the diffusion equation with numbers**
>
> Take standard Brownian motion from 0, at time $t = 1$.
>
> *At the centre, $y = 0$.* $p(0, 1) = 1/\sqrt{2\pi} = 0.39894$. The formula gives $\partial_{yy}p = p\,(0 - 1)/1 = -0.39894$ and $\partial_t p = p\,(0 - 1)/2 = -0.19947$, which is indeed half of $\partial_{yy}p$. A finite-difference check: $p(0, 1.01) = 0.396962$ and $p(0, 0.99) = 0.400952$, so $[p(0, 1.01) - p(0, 0.99)]/0.02 = -0.19948$, agreeing to four decimals.
>
> *In the tail, $y = 2$.* $p(2, 1) = e^{-2}/\sqrt{2\pi} = 0.05399$. Then $\partial_{yy}p = p\,(4 - 1) = 0.16197$ and $\partial_t p = p\,(4 - 1)/2 = 0.08099 > 0$. The central difference $[p(2, 1.01) - p(2, 0.99)]/0.02$ gives 0.08099.
>
> *Interpretation.* At $t = 1$ the density at the centre is losing height at rate 0.19947 per unit time while the density at level 2 is gaining 0.08099. Over the next 0.1 units of time, the linear prediction $0.39894 - 0.1 \times 0.19947 = 0.37900$ compares with the exact $p(0, 1.1) = 0.38038$; the small gap is the second-order term, since $\partial_t p$ itself changes over the interval.

### Conservation, initial condition and uniqueness

Two further properties single out the transition density among all solutions of the diffusion equation, and the lecture lists both.

*Conservation of probability.* For every starting level $x$ and every $t > s$, $\int_{-\infty}^{+\infty}p(y, t \mid x)\,dy = 1$: probability is neither created nor destroyed, only redistributed. The lecturer likens it to conservation of energy. The diffusion equation is consistent with this: differentiating under the integral, $\frac{d}{dt}\int p\,dy = \tfrac12\sigma^2\int \partial_{yy}p\,dy = \tfrac12\sigma^2\big[\partial_y p\big]_{-\infty}^{+\infty} = 0$, because $\partial_y p \to 0$ in both tails (Exercise 11 asks you to justify each step).

*Initial condition.* The path is continuous and starts at $x$, so $B(t) \to x$ as $t \downarrow s$. Correspondingly $p(y, t \mid x) \to 0$ for every $y \ne x$, while the total area stays 1: the density collapses into an infinitely tall spike at $x$. (Physicists write this limit as the Dirac delta $\delta(y - x)$.)

*Uniqueness.* The lecture states that $p(y, t \mid x)$ is the unique solution of the diffusion equation with these properties. We take this from the course without proof; it is a standard theorem about the heat equation, valid under mild growth restrictions on the solution. The lecturer stresses why such statements matter: a model is only useful if its equations have solutions and if those solutions are unique.

### Other names for the same equation

The same equation appears in several disciplines, under different names that the lecture lists: the **heat equation** of physics, where $p$ is temperature and heat flows from hot to cold just as probability flows from the concave centre to the convex tails; the **Fokker–Planck equation**; and the **Kolmogorov forward equation**, "forward" because it describes how the density evolves forward in the variable $t$ for a fixed starting point. The lecturer remarks that the diffusion equation will arise again and again in the course, especially in the valuation of derivatives. Chapter 18's Black–Scholes equation is a diffusion equation in disguise.

> **Key idea: Brownian motion is a diffusion**
>
> The density of a Brownian motion that started at $x$ is a normal bump of variance $\sigma^2(t - s)$ centred at $x$. It obeys $\partial_t p = \tfrac12\sigma^2\partial_{yy}p$: where the density is concave it falls, where it is convex it rises, and the switch happens one standard deviation from the centre. Total probability stays 1, and the density starts as a spike at $x$.

## 12.6 Brownian motion as the limit of random walks

### Why a construction is needed

Definition 12.1 lists properties, but it does not say how to build a process that has them. The lecturer puts the question this way: how do we really define Brownian motion formally as a stochastic process? The answer the course gives is that Brownian motion is the *limiting* stochastic process of a random walk, suitably rescaled. This answer does three jobs at once. It shows that Brownian motion exists. It explains why the normal distribution appears, through the central limit theorem. And it justifies using Brownian motion as a model even when the underlying small moves are not normal at all.

### The central limit theorem, restated for walks

Let $X_1, X_2, \ldots$ be independent and identically distributed (i.i.d.) random variables with $E[X_i] = 0$ and $\mathrm{Var}[X_i] = 1$, and let $S_n = X_1 + \cdots + X_n$ be the position of the walk after $n$ steps. Then $E[S_n] = 0$ and $\mathrm{Var}[S_n] = n$, so $S_n/\sqrt{n}$ has mean 0 and variance 1. The central limit theorem of Chapter 4 says much more:

$$
\lim_{n\to\infty} P\Big(\frac{S_n}{\sqrt{n}} \le c\Big) = \Phi(c) \qquad \text{for every real } c .
$$

The lecture draws the practical consequence $P(S_n \le x) \approx \Phi(x/\sqrt{n})$ for large $n$: the walk after $n$ steps is approximately $N(0, n)$.

This is a statement about one time, the end of the walk. Brownian motion is a statement about all times at once. The idea of the construction is to speed the walk up and shrink its steps, so that in one unit of time it takes $n$ steps, each of size about $1/\sqrt{n}$.

### The normalized random walk

> **Definition 12.2 (normalized random-walk process)**
>
> For each $n \ge 1$, define the process $\{B_n(t), t \ge 0\}$ by
>
> $B_n(t) = \frac{S_{\lfloor nt\rfloor}}{\sqrt{n}}, \qquad \lfloor nt\rfloor = \text{the largest integer} \le nt$,
>
> with $S_0 = 0$.

The notation $\lfloor nt\rfloor$ ("floor of $nt$") is what the slides write as $[nt]$. For example, with $n = 10$, $\lfloor 10 \times 0.37\rfloor = 3$, so $B_{10}(0.37) = S_3/\sqrt{10}$.

Look at what happens between steps. For times $t$ with $k/n \le t < k/n + 1/n$, we have $k \le nt < k + 1$, so $\lfloor nt\rfloor = k$ and $B_n(t) = S_k/\sqrt{n}$. The process is a *step function*: it stays constant on each interval $[k/n, (k + 1)/n)$ and jumps by $X_{k+1}/\sqrt{n}$ at time $(k + 1)/n$. Time is chopped into ticks of length $1/n$, and each tick moves the walk by a random amount of typical size $1/\sqrt{n}$.

*Why divide by $\sqrt{n}$ and not something else?* Suppose we divided by $n^{\alpha}$ instead. Then $\mathrm{Var}[S_{\lfloor nt\rfloor}/n^{\alpha}] = \lfloor nt\rfloor/n^{2\alpha}$, which behaves like $t\,n^{1 - 2\alpha}$. If $\alpha > \tfrac12$ the variance goes to 0 and the limit is the boring process that stays at 0. If $\alpha < \tfrac12$ the variance explodes. Only $\alpha = \tfrac12$ gives a finite, non-zero limit. Time steps of $1/n$ force space steps of $1/\sqrt{n}$: *space scales like the square root of time*. This single fact is behind the scaling relation of Section 12.9 and the jaggedness of Brownian paths.

### Moments of the normalized walk

The slides write the normalized walk as a product, which is the key to its limit. With $k = \lfloor nt\rfloor \ge 1$,

$$
B_n(t) = \frac{S_k}{\sqrt{n}} = \sqrt{\frac{\lfloor nt\rfloor}{n}}\;\times\;\frac{S_k}{\sqrt{k}} .
$$

The second factor is the standardized walk after $k$ steps; the first factor is a non-random number. Its moments are therefore

$$
E[B_n(t)] = 0, \qquad \mathrm{Var}[B_n(t)] = \frac{\lfloor nt\rfloor}{n} .
$$

Because $nt - 1 < \lfloor nt\rfloor \le nt$, dividing by $n$ gives $t - 1/n < \lfloor nt\rfloor/n \le t$. So the variance is within $1/n$ of $t$, and $\mathrm{Var}[B_n(t)] \to t$ as $n \to \infty$, which is the variance of standard Brownian motion at time $t$.

Increments behave equally well. For $s < t$,

$$
B_n(t) - B_n(s) = \frac{X_{\lfloor ns\rfloor + 1} + X_{\lfloor ns\rfloor + 2} + \cdots + X_{\lfloor nt\rfloor}}{\sqrt{n}} ,
$$

the sum of the steps taken during $(s, t]$, divided by $\sqrt{n}$ (an empty sum is 0). Its variance is $(\lfloor nt\rfloor - \lfloor ns\rfloor)/n$, which tends to $t - s$. And if two time intervals do not overlap, their increments are built from *different* steps $X_i$, so for every $n$ they are exactly independent. The normalized walk therefore already has independent increments, mean 0 and variance approximately proportional to elapsed time. What it lacks, for finite $n$, is normality and continuity.

> **Theorem 12.2 (the normalized walk at a fixed time)**
>
> If $X_1, X_2, \ldots$ are i.i.d. with mean 0 and variance 1, then for every fixed $t > 0$, $B_n(t)$ converges in distribution to $N(0, t)$: $P(B_n(t) \le x) \to \Phi(x/\sqrt{t})$ for every $x$. More generally, for fixed times $0 \le t_0 < t_1 < \cdots < t_m$, the increments $B_n(t_j) - B_n(t_{j-1})$, $j = 1, \ldots, m$, converge jointly to independent $N(0, t_j - t_{j-1})$ random variables.

**Proof.** Fix $t > 0$ and let $k_n = \lfloor nt\rfloor$, which tends to infinity with $n$. By the central limit theorem $S_{k_n}/\sqrt{k_n}$ converges in distribution to $Z \sim N(0, 1)$. The other factor, $\sqrt{k_n/n}$, is a sequence of numbers converging to $\sqrt{t}$. A standard result (Slutsky's theorem, supplementary to the course) says that if $U_n \to U$ in distribution and $a_n \to a$ are numbers, then $a_nU_n \to aU$ in distribution. Hence $B_n(t) \to \sqrt{t}\,Z \sim N(0, t)$.

For the increments: for each $n$ they are independent, because they use disjoint blocks of steps. The $j$-th increment is a sum of $\lfloor nt_j\rfloor - \lfloor nt_{j-1}\rfloor$ i.i.d. steps divided by $\sqrt{n}$, and the same argument shows that it converges to $N(0, t_j - t_{j-1})$. Independent random variables that converge individually in distribution converge jointly to independent limits (their joint characteristic function factorizes for every $n$, hence in the limit). ∎

### The invariance principle

Theorem 12.2 shows that the normalized walk, observed at any finitely many times, looks more and more like a Brownian motion. The full statement that the course quotes concerns the whole path.

> **Theorem 12.3 (invariance principle)**
>
> Let $X_1, X_2, \ldots$ be i.i.d. with mean 0 and variance 1. As $n \to \infty$, the normalized random-walk process $\{B_n(t), t \ge 0\}$ converges to a standard Brownian motion $\{B(t), t \ge 0\}$. The limit is the same, standard Brownian motion, *whatever the distribution of the steps $X_i$*.

The lecture slide marks the last sentence with an exclamation mark: the limit is invariant(!) to the distribution of $X_i$. This is why the result is called an *invariance* principle. In the research literature it is known as **Donsker's theorem** (Monroe Donsker, 1951; supplementary to the course).

Two technical comments, both beyond what the course proves. First, "converges" here means convergence in distribution of the whole random path, viewed as a random function; Theorem 12.2 is the finite-dimensional part of it, and the remaining part ("tightness", which controls how wildly the paths can oscillate between fixed times) needs tools from measure theory. Second, $B_n$ has jumps, while Brownian motion is continuous. The usual fix is to join the points $(k/n, S_k/\sqrt{n})$ by straight lines instead of holding the value constant; the transcript describes defining a continuous path of $B_n$ between $k/n$ and $(k + 1)/n$ in this spirit. For bounded steps, say $|X_i| \le 1$, every jump of $B_n$ has size at most $1/\sqrt{n}$, which vanishes in the limit, so the two versions become indistinguishable.

### Bernoulli steps and Gaussian steps

Lecture 14_4 ("Limiting Random Walk") illustrates Theorem 12.3 with two cases side by side: **Bernoulli steps**, $X_i = \pm 1$ with probability $\tfrac12$ each, and **Gaussian steps**, $X_i \sim N(0, 1)$. Both have mean 0 and variance 1. The slides show $B_n(t)$ on $0 \le t \le 1$ for $n = 10, 20, 30, \ldots, 2000$. Figure 12.2 shows three frames of that sequence.

<!-- visual:f12-2 -->

In Figure 12.2 the top row uses Bernoulli steps and the bottom row Gaussian steps, for $n = 10$, $n = 100$ and $n = 2000$. At $n = 10$ the two rows look different: the Bernoulli path moves on a grid of spacing $1/\sqrt{10} = 0.316$ and every jump has exactly that size, while the Gaussian path has jumps of random size. By $n = 2000$ the grid spacing is $1/\sqrt{2000} = 0.022$, the individual jumps are invisible at this resolution, and you could not tell from the picture which row is which. That is the invariance principle. For Gaussian steps there is a further simplification: the sum of Gaussian steps is exactly Gaussian, so $B_n(k/n)$ is *exactly* $N(0, k/n)$ for every $n$. The Gaussian walk observed at the grid times is an exact sample of Brownian motion; only the in-between behaviour is approximate.

The lecturer draws the practical moral: the model may be useful in contexts where the individual increments have a non-Gaussian distribution, because over long periods the increments still follow the diffusion. Thousands of individually tiny, independent order-flow shocks in a trading day are a natural example.

Try it yourself in the interactive below. Choose a step distribution and a number of steps $n$; the panel simulates many independent normalized walks and compares the histogram of $B_n(1)$ with the $N(0, 1)$ density.

<!-- visual:i12-1 -->

In the interactive, notice two things. With Bernoulli steps and small $n$ the histogram is a comb: $B_n(1)$ can take only $n + 1$ values, spaced $2/\sqrt{n}$ apart. And with the skewed two-point step the histogram leans to one side for small $n$ but straightens out as $n$ grows. The readouts for the third and fourth moments show the speed of this convergence, which the next worked example computes exactly.

> **Worked example 12.3: how fast does a walk forget its steps?**
>
> *(a) A probability.* Take Bernoulli steps and $n = 50$. Find $P(B_{50}(1) \le 0.3)$ exactly, with the plain normal approximation, and with a continuity correction.
>
> $B_{50}(1) = S_{50}/\sqrt{50}$, so the event is $S_{50} \le 0.3\sqrt{50} = 2.121$. Write $S_{50} = 2K - 50$ where $K \sim \text{Binomial}(50, \tfrac12)$ counts the up-steps (Chapter 5). The walk takes only even values, so the event is $S_{50} \le 2$, that is $K \le 26$. Summing binomial probabilities gives $P(K \le 26) = 0.6641$.
>
> The plain normal approximation is $\Phi(0.3) = 0.6179$, which is off by 0.046. The reason is the lattice: the values of $S_{50}$ next to the boundary are 2 (included) and 4 (excluded). A continuity correction places the cut halfway, at 3, giving $\Phi(3/\sqrt{50}) = \Phi(0.4243) = 0.6643$, within 0.0002 of the exact value. For finite $n$, Brownian motion is an approximation whose quality depends on respecting the walk's discreteness.
>
> *(b) The fourth moment.* For a standard normal $Z$, $E[Z^4] = 3$. Let the steps have $E[X_i] = 0$, $E[X_i^2] = 1$ and $E[X_i^4] = m_4$. Expand
>
> $E[S_n^4] = \sum_{i, j, k, l = 1}^{n} E[X_iX_jX_kX_l]$.
>
> If one index differs from the other three, independence lets its factor split off with expectation $E[X_i] = 0$, so the term vanishes. The surviving terms have either all four indices equal ($n$ terms, each $m_4$) or two different indices each appearing twice. For the latter, there are 3 ways to split the four positions into two pairs and $n(n - 1)$ ordered choices of the two different index values, each term having expectation $E[X_i^2]E[X_j^2] = 1$. Therefore
>
> $E[S_n^4] = n\,m_4 + 3n(n - 1), \qquad E[B_n(1)^4] = \frac{E[S_n^4]}{n^2} = 3 + \frac{m_4 - 3}{n}$.
>
> For Bernoulli steps $m_4 = 1$, so $E[B_n(1)^4] = 3 - 2/n$: 2.8 at $n = 10$ and 2.98 at $n = 100$. For steps uniform on $[-\sqrt{3}, \sqrt{3}]$ (also mean 0, variance 1), $m_4 = 9/5$ and the values are 2.88 and 2.988. Whatever $m_4$ is, the fourth moment of the normalized walk approaches the normal value 3, with an error proportional to $1/n$. The step distribution's influence decays away: this is the invariance principle in miniature.

### Beyond the course: the diffusion equation from a random walk

The random-walk picture also explains *why* the density satisfies the diffusion equation. The following heuristic is in the spirit of Einstein's argument. Consider a walk that moves $\pm\Delta x$ with probability $\tfrac12$ each, every $\Delta t$ units of time, and let $p(y, t)$ approximate the density of its position. To be at $y$ at time $t + \Delta t$, the walk must have been at $y - \Delta x$ or $y + \Delta x$ one step earlier:

$$
p(y, t + \Delta t) = \tfrac12\,p(y - \Delta x, t) + \tfrac12\,p(y + \Delta x, t) .
$$

Expand both sides by Taylor's theorem. On the left, $p(y, t + \Delta t) = p + \Delta t\,\partial_t p + O(\Delta t^2)$. On the right, the odd powers of $\Delta x$ cancel between the two terms:

$$
\tfrac12\big[p - \Delta x\,\partial_y p + \tfrac12\Delta x^2\,\partial_{yy}p\big] + \tfrac12\big[p + \Delta x\,\partial_y p + \tfrac12\Delta x^2\,\partial_{yy}p\big] + O(\Delta x^4) = p + \tfrac12\Delta x^2\,\partial_{yy}p + O(\Delta x^4) .
$$

Subtract $p$ and divide by $\Delta t$: $\partial_t p = \tfrac12(\Delta x^2/\Delta t)\,\partial_{yy}p + O(\Delta t) + O(\Delta x^4/\Delta t)$. Now let $\Delta t \to 0$ with $\Delta x^2 = \sigma^2\Delta t$, which is exactly the square-root scaling of the normalized walk. The error terms vanish and $\partial_t p = \tfrac12\sigma^2\partial_{yy}p$ remains. Any other relation between $\Delta x$ and $\Delta t$ would make the ratio $\Delta x^2/\Delta t$ go to 0 or infinity, the same dichotomy we met when choosing the normalization.

> **Warning: what the invariance principle needs**
>
> Theorem 12.3 requires the steps to be independent, identically distributed and of *finite variance*. If the steps have heavy tails with infinite variance, the rescaled walk converges (under a different normalization) to a process with jumps, a Lévy stable process, not to Brownian motion; Chapter 17 meets this family. Strong dependence between steps, such as the volatility clustering met in Chapter 10 and modelled in Chapter 15, also breaks the simple form of the result. And for finite $n$ the approximation is only as good as worked example 12.3 suggests: excellent in the middle of the distribution, much weaker far in the tails.

## 12.7 Brownian motion with drift and volatility

### Adding a trend and a scale

A standard Brownian motion has no trend and unit variance per unit time. Prices of risky assets have both a trend (investors expect to be paid for bearing risk) and a characteristic level of noise. The lecture adds both with one formula.

> **Definition 12.3 (Brownian motion with drift)**
>
> Let $\{B(t), t \ge 0\}$ be a standard Brownian motion and let $\mu$ and $\sigma > 0$ be constants. The process
>
> $X(t) = \mu t + \sigma B(t), \qquad t \ge 0$,
>
> is a **Brownian motion with drift**. $\mu$ is the **drift parameter** and $\sigma$ the **volatility parameter**; $\sigma^2$ is called the variance parameter.

The path of $X$ is the straight line $\mu t$ with a Brownian wiggle of size $\sigma\sqrt{t}$ superimposed. Two special cases are worth naming: $\mu = 0$ gives $\sigma B(t)$, which is a Brownian motion with diffusion coefficient $\sigma^2$ in the sense of Definition 12.1 (multiplying a $N(0, \Delta t)$ increment by $\sigma$ gives a $N(0, \sigma^2\Delta t)$ increment); and $\mu = 0$, $\sigma = 1$ is standard Brownian motion again.

### Key properties

The increment of $X$ over $[s, t]$ is

$$
X(t) - X(s) = \mu(t - s) + \sigma\big[B(t) - B(s)\big] \sim N\big(\mu(t - s),\ \sigma^2(t - s)\big) .
$$

The deterministic part shifts the mean; the random part is a scaled Brownian increment. Hence, as the lecture lists:

- **Independent increments.** Increments of $X$ over non-overlapping intervals are functions of the corresponding non-overlapping increments of $B$, so they are independent.
- **Variance proportional to elapsed time.** $\mathrm{Var}[X(t) - X(s)] = \sigma^2|t - s|$, the same structure as for standard Brownian motion.
- **Non-zero mean increments.** Unlike standard Brownian motion, $E[X(t) - X(s)] = \mu(t - s) \ne 0$ when $\mu \ne 0$. In the lecturer's words, the drifted process has non-zero mean increments and increment variances proportional to the change in time, and each increment has an exact normal distribution.

Drift does not change covariances: $\mathrm{Cov}[X(s), X(t)] = \sigma^2\min(s, t)$, because adding the non-random function $\mu t$ moves means but not covariances.

### Infinitesimal one-step analysis

Chapter 13 will compute probabilities for $X$ by looking at what can happen during one very short time step, the continuous-time analogue of the first-step analysis of Chapter 5. The lecture prepares the ground. Over a short interval $[t, t + \Delta t]$,

$$
\begin{aligned}
X(t + \Delta t) &= \mu(t + \Delta t) + \sigma B(t + \Delta t)\\
&= \big[\mu t + \sigma B(t)\big] + \mu\Delta t + \sigma\big[B(t + \Delta t) - B(t)\big]\\
&= X(t) + \mu\Delta t + \sigma\,\Delta B ,
\end{aligned}
$$

where $\Delta B = B(t + \Delta t) - B(t) \sim N(0, \Delta t)$ is independent of the past. So the increment $\Delta X = X(t + \Delta t) - X(t) = \mu\Delta t + \sigma\Delta B$ satisfies

$$
E[\Delta X] = \mu\Delta t, \qquad \mathrm{Var}[\Delta X] = \sigma^2\Delta t, \qquad \Delta X \sim N(\mu\Delta t, \sigma^2\Delta t) \ \text{exactly}.
$$

For the analysis of small steps we also need the higher moments. The notation $o(\Delta t)$ ("little-o of $\Delta t$") means a quantity that, divided by $\Delta t$, tends to 0 as $\Delta t \to 0$; it is negligible compared with $\Delta t$. Then

$$
E\big[(\Delta X)^2 \mid X(t) = x\big] = \mathrm{Var}[\Delta X] + (E[\Delta X])^2 = \sigma^2\Delta t + (\mu\Delta t)^2 = \sigma^2\Delta t + o(\Delta t),
$$

since $(\mu\Delta t)^2/\Delta t = \mu^2\Delta t \to 0$. And for every power $c > 2$, $E\big[|\Delta X|^c \mid X(t) = x\big] = o(\Delta t)$. To see this, use the elementary inequality $|a + b|^c \le 2^{c-1}(|a|^c + |b|^c)$ (convexity of $u \mapsto |u|^c$) with $a = \mu\Delta t$ and $b = \sigma\sqrt{\Delta t}\,Z$:

$$
E|\Delta X|^c \le 2^{c-1}\Big(|\mu|^c\Delta t^{c} + \sigma^c E|Z|^c\,\Delta t^{c/2}\Big),
$$

and both powers of $\Delta t$ exceed 1 because $c > 2$. The conclusion is striking. Over a short step the *mean* of $\Delta X$ is of order $\Delta t$ but its typical *size* is of order $\sqrt{\Delta t}$, which is much larger. The squared increment, of order $\Delta t$, survives in the limit; all higher powers disappear. This is the seed of Itô's rule $(dB)^2 = dt$ in Chapter 20, and of the quadratic-variation theorem in Chapter 13.

### Drift versus noise

Over a horizon $t$, the drift contributes $\mu t$ and the noise contributes a standard deviation $\sigma\sqrt{t}$. The ratio

$$
\frac{\text{drift}}{\text{noise}} = \frac{\mu t}{\sigma\sqrt{t}} = \frac{\mu}{\sigma}\sqrt{t}
$$

grows like $\sqrt{t}$. Over short horizons noise dominates; over long horizons drift wins. The drift equals $k$ standard deviations when $\mu t = k\sigma\sqrt{t}$, that is at

$$
t^\ast_k = \frac{k^2\sigma^2}{\mu^2} .
$$

For $k = 2$ this is the continuous version of the crossover $n^\ast = 4\sigma^2/\mu^2$ of Chapter 5. The probability that $X$ ends below its starting level is

$$
P(X(t) < 0) = P\Big(Z < \frac{-\mu t}{\sigma\sqrt{t}}\Big) = \Phi\Big(-\frac{\mu}{\sigma}\sqrt{t}\Big),
$$

which decreases to 0 as $t$ grows when $\mu > 0$, but only slowly.

### Application: a continuous-time model for log prices

Chapter 5 modelled the log price of a stock as a random walk with drift. Brownian motion with drift is its continuous-time version: $\log S(t) = \log S(0) + \mu t + \sigma B(t)$. The log return over $[s, t]$ is then $N(\mu(t - s), \sigma^2(t - s))$ and returns over non-overlapping periods are independent. The price itself, $S(t) = S(0)e^{\mu t + \sigma B(t)}$, is geometric Brownian motion, the model of Chapters 18 and 20. Bachelier's original model put the Brownian motion on the price itself rather than on its logarithm; that version allows negative prices, a defect that the log model avoids.

> **Worked example 12.4: how long until the drift shows?**
>
> Model the annual log return of a stock index as Brownian motion with drift $\mu = 0.08$ and volatility $\sigma = 0.20$ per year (time in years). What is the probability that the cumulative log return is negative after $T = 1$, 10 and 25 years?
>
> Over $T$ years the log return is $N(0.08T, 0.04T)$, so $P(X(T) < 0) = \Phi(-0.08\sqrt{T}/0.20) = \Phi(-0.4\sqrt{T})$.
>
> - $T = 1$: mean 0.08, standard deviation 0.20, probability $\Phi(-0.4) = 0.3446$.
> - $T = 10$: mean 0.80, standard deviation $0.20\sqrt{10} = 0.6325$, probability $\Phi(-1.2649) = 0.1030$.
> - $T = 25$: mean 2.00, standard deviation 1.00, probability $\Phi(-2) = 0.0228$.
>
> The drift reaches one standard deviation at $t^\ast_1 = 0.04/0.0064 = 6.25$ years and two standard deviations at $t^\ast_2 = 4 \times 0.04/0.0064 = 25$ years, which is why the 25-year answer is exactly $\Phi(-2)$. Even with an 8% expected log return, a one-year investor loses money about one year in three. The model's assumptions (constant $\mu$ and $\sigma$, independent normal increments) are what make such long-horizon statements possible; Section 12.11 discusses how far to trust them.

The interactive below lets you change $\mu$, $\sigma$ and the horizon and watch the mean line escape the noise band.

<!-- visual:i12-2 -->

In the interactive, the shaded band is $\mu t \pm 2\sigma\sqrt{t}$ and the dotted vertical line marks $t^\ast_2$. Notice that the band's edges are curves, not lines: the upper edge rises quickly at first, the lower edge $\mu t - 2\sigma\sqrt{t}$ first dips below zero, turns upward at $t = \sigma^2/\mu^2$ (where its slope $\mu - \sigma/\sqrt{t}$ changes sign), and crosses back through zero at $t^\ast_2$. Doubling $\sigma$ moves $t^\ast_2$ four times further out; doubling $\mu$ brings it four times closer.

## 12.8 Conditional means, conditional variances and an exponential moment

Problem Set 4 opens with three computations that every later chapter uses. We prove them as a theorem and then put numbers in.

> **Theorem 12.4 (conditional moments)**
>
> Let $t > s \ge 0$.
>
> 1. For a standard Brownian motion, $E[B(t) \mid B(s)] = B(s)$ and $\mathrm{Var}[B(t) \mid B(s)] = t - s$.
>
> 2. For a Brownian motion with drift $\mu$ and volatility $\sigma$, $E[X(t) \mid X(s)] = X(s) + \mu(t - s)$ and $\mathrm{Var}[X(t) \mid X(s)] = \sigma^2(t - s)$. In particular, with $\sigma = 2$ the conditional variance is $4(t - s)$.
>
> 3. For a standard Brownian motion and any real constant $\theta$, $E\big[\exp\big(\theta(B(t) - B(s))\big)\big] = \exp\big(\tfrac12\theta^2(t - s)\big)$.

**Proof.** *Part 1.* Write $B(t) = B(s) + D$ with $D = B(t) - B(s) \sim N(0, t - s)$. Since $B(s) = B(s) - B(0)$ is the increment over $[0, s]$ and $D$ is the increment over $[s, t]$, they are independent. Conditioning on $B(s)$ treats $B(s)$ as a known constant and leaves the distribution of $D$ unchanged. So

$$
E[B(t) \mid B(s)] = B(s) + E[D] = B(s), \qquad \mathrm{Var}[B(t) \mid B(s)] = \mathrm{Var}[D] = t - s .
$$

(The conditional variance of "known constant plus independent noise" is the variance of the noise.) By the Markov property the same holds if we condition on the whole past $\mathcal{F}_s$: $E[B(t) \mid \mathcal{F}_s] = B(s)$. This makes standard Brownian motion a **martingale** in continuous time, the fair-game property of Chapter 5.

*Part 2.* $X(t) = X(s) + \mu(t - s) + \sigma D$ with the same $D$. Given $X(s)$, which is a function of $B(s)$ alone (and determines it, since $B(s) = (X(s) - \mu s)/\sigma$), the term $\sigma D$ is still independent noise with mean 0 and variance $\sigma^2(t - s)$. So $E[X(t) \mid X(s)] = X(s) + \mu(t - s)$ and $\mathrm{Var}[X(t) \mid X(s)] = \sigma^2(t - s)$; with $\sigma = 2$ this is $4(t - s)$.

*Part 3.* Let $\tau = t - s$, so $D \sim N(0, \tau)$ with density $(2\pi\tau)^{-1/2}e^{-u^2/(2\tau)}$. Then

$$
E[e^{\theta D}] = \int_{-\infty}^{\infty}\frac{1}{\sqrt{2\pi\tau}}\,\exp\Big(\theta u - \frac{u^2}{2\tau}\Big)\,du .
$$

Complete the square in the exponent:

$$
\theta u - \frac{u^2}{2\tau} = -\frac{1}{2\tau}\big(u^2 - 2\theta\tau u\big) = -\frac{(u - \theta\tau)^2}{2\tau} + \frac{\theta^2\tau}{2} .
$$

(Check by expanding: $-(u^2 - 2\theta\tau u + \theta^2\tau^2)/(2\tau) + \theta^2\tau/2 = -u^2/(2\tau) + \theta u$.) The factor $e^{\theta^2\tau/2}$ comes out of the integral, and what remains is the integral of the $N(\theta\tau, \tau)$ density, which is 1. Hence $E[e^{\theta D}] = e^{\theta^2\tau/2} = e^{\theta^2(t - s)/2}$. ∎

(The letter $\theta$ is an arbitrary real number here, not a volatility; the chapter's problem set writes it as $\sigma$, but a standard Brownian motion has $\sigma = 1$.)

Part 3 is the moment-generating function of a normal random variable (Chapter 4) evaluated at $\theta$. It has a lesson that recurs throughout finance: although $E[\theta D] = 0$, the expected *exponential* is larger than $e^0 = 1$. Convexity of the exponential (Jensen's inequality) turns symmetric noise in the log into an upward bias in the level. Dividing by that bias gives a fair game: the process $M(t) = \exp\big(\theta B(t) - \tfrac12\theta^2 t\big)$ satisfies $E[M(t) \mid \mathcal{F}_s] = M(s)$ (Exercise 9). The term $-\tfrac12\theta^2$ is the same correction Chapter 5 found for fair log-price walks, and it reappears (with $\theta = \sigma$) as the $-\sigma^2/2$ in geometric Brownian motion.

> **Worked example 12.5: forecasting from an observation**
>
> Let $X(t) = 0.1t + 2B(t)$ (drift 0.1, volatility 2), and suppose we observe $X(1) = 0.5$.
>
> *Forecast.* By Theorem 12.4, $E[X(3) \mid X(1) = 0.5] = 0.5 + 0.1 \times 2 = 0.7$ and $\mathrm{Var}[X(3) \mid X(1) = 0.5] = 4 \times 2 = 8$, a conditional standard deviation of $\sqrt{8} = 2.828$. The conditional standard deviation, 2.828, is about fourteen times the forecast change of $0.7 - 0.5 = 0.2$: the drift is barely visible over two units of time.
>
> *A probability.* Given $X(1) = 0.5$, $X(3) \sim N(0.7, 8)$, so $P(X(3) > 0.5 \mid X(1) = 0.5) = 1 - \Phi\big((0.5 - 0.7)/2.828\big) = \Phi(0.0707) = 0.5282$. The drift tilts the odds of ending higher only slightly above one half.
>
> *An exponential moment.* For standard Brownian motion, $E\big[e^{0.3(B(3) - B(1))}\big] = e^{0.09 \times 2/2} = e^{0.09} = 1.0942$, although the exponent has mean 0.

## 12.9 The Brownian scaling relation

### Zooming in on a path

Section 12.6 found that time steps of $1/n$ force space steps of $1/\sqrt{n}$. Brownian motion inherits this as an exact symmetry: if you speed up time by a factor $t$ and shrink space by a factor $\sqrt{t}$, a Brownian motion turns into another Brownian motion. Problem Set 4 asks for a proof; here is the statement.

> **Theorem 12.5 (Brownian scaling relation)**
>
> Let $\{B(t), t \ge 0\}$ be a standard Brownian motion with $B(0) = 0$, and fix $t > 0$.
>
> (a) The processes $\{B(st), s \ge 0\}$ and $\{t^{1/2}B(s), s \ge 0\}$ have the same distribution.
>
> (b) Equivalently, at the level of finite-dimensional distributions: for any times $s_1 < s_2 < \cdots < s_n$,
>
> $\big(B(s_1t), \ldots, B(s_nt)\big) \overset{d}{=} \big(t^{1/2}B(s_1), \ldots, t^{1/2}B(s_n)\big)$.

The symbol $\overset{d}{=}$ means "has the same distribution as". Read part (a) as follows: watching a Brownian motion over the long time window $[0, t]$ squeezed into $[0, 1]$ (the left side, with $s$ running over $[0, 1]$) looks statistically the same as watching it over $[0, 1]$ and magnifying the vertical axis by $\sqrt{t}$ (the right side).

**Proof of (a).** Define a new process $W(s) = t^{-1/2}B(st)$ for $s \ge 0$. We check the four conditions of Definition 12.1 with $\sigma^2 = 1$.

1. $W(0) = t^{-1/2}B(0) = 0$.
2. For $0 \le s_1 < s_2$, $W(s_2) - W(s_1) = t^{-1/2}\big[B(s_2t) - B(s_1t)\big]$. The bracket is a Brownian increment over an interval of length $(s_2 - s_1)t$, so it is $N(0, (s_2 - s_1)t)$. Multiplying by $t^{-1/2}$ divides the variance by $t$, so $W(s_2) - W(s_1) \sim N(0, s_2 - s_1)$.
3. Non-overlapping intervals $[s_1, s_2]$ and $[s_3, s_4]$ (with $s_2 \le s_3$) are mapped by $s \mapsto st$ to non-overlapping intervals $[s_1t, s_2t]$ and $[s_3t, s_4t]$, so the increments of $W$ are constant multiples of independent increments of $B$, hence independent. The same argument works for any finite number of intervals.
4. $s \mapsto B(st)$ is a continuous function composed with a continuous function, so $W$ is continuous.

So $W$ is a standard Brownian motion. All standard Brownian motions have the same distribution (the definition determines every finite-dimensional distribution, as Section 12.4 showed). Therefore $\{B(st)\} = \{t^{1/2}W(s)\} \overset{d}{=} \{t^{1/2}B(s)\}$. ∎

**Proof of (b).** Both vectors are jointly normal with mean 0: the left one because Brownian values at finitely many times are jointly normal (Section 12.4), the right one because it is a constant multiple of such a vector. A jointly normal distribution is fixed by its mean vector and covariance matrix, so it suffices to compare covariances. On the left, $\mathrm{Cov}[B(s_it), B(s_jt)] = \min(s_it, s_jt) = t\min(s_i, s_j)$. On the right, $\mathrm{Cov}[t^{1/2}B(s_i), t^{1/2}B(s_j)] = t\,\mathrm{Cov}[B(s_i), B(s_j)] = t\min(s_i, s_j)$. They agree, so the two vectors have the same distribution. ∎

Part (b) is in fact equivalent to part (a): two processes with continuous paths whose finite-dimensional distributions agree have the same distribution as processes. That is why the problem set says "more generally" and frames (b) as the precise meaning of (a).

The same theorem is often written with $c = 1/\sqrt{t}$: for any $c > 0$, $\{c\,B(s/c^2), s \ge 0\}$ is again a standard Brownian motion (Exercise 12). A Brownian path is **self-similar**: any piece of it, rescaled in time by $c^2$ and in space by $c$, is statistically indistinguishable from the whole. Figure 12.3 shows this.

<!-- visual:f12-3 -->

In Figure 12.3 the left panel is one simulated standard Brownian path on $[0, 1]$. The middle panel takes the first quarter of the same path, $[0, 0.25]$, stretches time by 4 and space by $\sqrt{4} = 2$; the right panel does the same to the first sixteenth with factors 16 and 4. The three panels are drawn on identical axes. Each zoom reveals new wiggles of the same kind, and nothing in the pictures tells you which is the "original". A smooth curve would look straighter and straighter under magnification; a Brownian path never does.

### Three consequences

*The square-root-of-time rule for volatility.* If daily log returns are independent with standard deviation $\sigma_{\text{day}}$, the scaling relation (or simply the additivity of variances) gives a standard deviation over $h$ days of $\sigma_{\text{day}}\sqrt{h}$. This is how practitioners annualize volatility, multiplying a daily figure by $\sqrt{252}$ for 252 trading days.

*Paths have no slope.* Take the difference quotient of a standard Brownian motion at 0: $B(h)/h$. By scaling, $B(h) \overset{d}{=} \sqrt{h}\,B(1)$, so $B(h)/h \overset{d}{=} Z/\sqrt{h}$ with $Z \sim N(0, 1)$. For any fixed bound $K$, $P(|B(h)/h| > K) = P(|Z| > K\sqrt{h}) \to 1$ as $h \to 0$. The difference quotient blows up, so the path cannot have a finite right-hand derivative at 0 (a finite derivative would make $B(h)/h$ converge, hence stay bounded with high probability). Chapter 13 states the course's theorem that, with probability 1, a Brownian path is differentiable nowhere.

*Drift breaks the symmetry.* For Brownian motion with drift, $X(ct) = \mu ct + \sigma B(ct) \overset{d}{=} \mu ct + \sigma\sqrt{c}\,B(t)$: the drift term grows by the factor $c$ and the noise term only by $\sqrt{c}$. There is no exact self-similarity, and at long time scales the drift dominates, which is the drift-versus-noise trade-off of Section 12.7 seen through the scaling lens.

Two further symmetries of standard Brownian motion are worth recording (they follow from Definition 12.1 by the same checking argument; Exercise 12 asks for them): the reflected process $-B(t)$ is a standard Brownian motion, and so is the restarted process $B(t_0 + s) - B(t_0)$, $s \ge 0$, for any fixed $t_0$. The second is the precise form of the Markov property's "fresh start".

> **Worked example 12.6: scaling a volatility**
>
> A stock's daily log return has standard deviation 1.2%, with negligible drift. Treat the log price as $\sigma B(t)$ with $t$ measured in trading days and $\sigma = 0.012$.
>
> *Annual volatility.* Over 252 trading days the standard deviation is $0.012\sqrt{252} = 0.1905$, that is 19.05%.
>
> *Ten-day volatility.* $0.012\sqrt{10} = 0.0379$, or 3.79%. (Beyond the course: ten trading days is the horizon in the Basel market-risk rules for banks, which historically allowed one-day risk figures to be scaled by $\sqrt{10}$, exactly this calculation.)
>
> *Hourly volatility.* With 6.5 trading hours in a day, the scaling relation run in reverse gives $0.012/\sqrt{6.5} = 0.0047$ per hour, or 0.47%.
>
> *A probability by scaling.* For standard Brownian motion, $P(B(4) > 1) = P(2B(1) > 1) = P(Z > 0.5) = 1 - \Phi(0.5) = 0.3085$.
>
> *Caution.* The square-root rule is only as good as the independence of returns. Positive autocorrelation makes the true multi-day volatility larger than $\sigma\sqrt{h}$; mean reversion makes it smaller (Chapter 10 measures autocorrelation).

## 12.10 Two-dimensional Brownian motion

### The definition and the lecture's simulation

Brown's pollen grains moved in a plane, and the lecture's first simulation is two-dimensional. The definition is the obvious one.

> **Definition 12.4 (two-dimensional Brownian motion)**
>
> A **standard two-dimensional Brownian motion** is a pair $\mathbf{B}(t) = \big(B_1(t), B_2(t)\big)$, $t \ge 0$, where $B_1$ and $B_2$ are *independent* standard Brownian motions.

The increment over $[t, t + \Delta t]$ is the vector $\Delta\mathbf{B} = (\Delta B_1, \Delta B_2)$ of two independent $N(0, \Delta t)$ variables. Equivalently, $\Delta\mathbf{B}$ is bivariate normal with mean $\mathbf{0}$ and covariance matrix $\Delta t\,I$, where $I$ is the 2 by 2 identity matrix. Increments over non-overlapping intervals are independent vectors.

Lecture 14_2 builds paths exactly this way: start at the origin, and at each step add an independent Gaussian move in the $X_1$ (horizontal) direction and an independent Gaussian move in the $X_2$ (vertical) direction. The slides show the same path growing from 10 to 2,000 steps in increments of 10, with a colour scale indicating time $t$. In the last frame the axes run from about $-20$ to $20$ horizontally and up to about 50 vertically. That is the expected order of magnitude: after 2,000 unit-variance steps, each coordinate has standard deviation $\sqrt{2000} = 44.7$.

### No preferred direction

The lecturer emphasizes that the simulated movements have no trend left, right, up or down: they are symmetric. The mathematical statement is stronger: two-dimensional Brownian motion looks the same in *every* direction.

> **Theorem 12.6 (rotation invariance)**
>
> If $\mathbf{B}(t)$ is a standard two-dimensional Brownian motion and $Q$ is any 2 by 2 orthogonal matrix ($Q^{\mathsf T}Q = I$, for example a rotation), then $Q\mathbf{B}(t)$ is again a standard two-dimensional Brownian motion.

**Proof.** $Q\mathbf{B}(0) = \mathbf{0}$ and $t \mapsto Q\mathbf{B}(t)$ is continuous. An increment of $Q\mathbf{B}$ is $Q\,\Delta\mathbf{B}$, a linear transformation of a bivariate normal vector, hence bivariate normal, with mean $Q\mathbf{0} = \mathbf{0}$ and covariance matrix $Q(\Delta t\,I)Q^{\mathsf T} = \Delta t\,QQ^{\mathsf T} = \Delta t\,I$. (For a square matrix, $Q^{\mathsf T}Q = I$ implies $QQ^{\mathsf T} = I$.) A covariance of $\Delta t\,I$ means the two coordinates of the increment are uncorrelated normals with variance $\Delta t$; for jointly normal variables, uncorrelated means independent. Increments of $Q\mathbf{B}$ over non-overlapping intervals are functions of independent increments of $\mathbf{B}$, so they are independent. Finally, the two coordinates of $Q\mathbf{B}$ are one-dimensional standard Brownian motions (each coordinate increment is $N(0, \Delta t)$, and each is continuous and starts at 0). They are independent processes: the increment vectors over non-overlapping intervals are independent of one another, and within one interval the two coordinates are independent, so every collection of coordinate increments over non-overlapping intervals consists of mutually independent variables. ∎

For example, with the rotation by 45 degrees, the processes $(B_1 + B_2)/\sqrt{2}$ and $(B_1 - B_2)/\sqrt{2}$ are two independent standard Brownian motions (Exercise 15).

### How far does the particle get?

Let $R(t) = \sqrt{B_1(t)^2 + B_2(t)^2}$ be the distance from the origin at time $t$. At a fixed time, $B_1(t) = \sqrt{t}\,Z_1$ and $B_2(t) = \sqrt{t}\,Z_2$ with $Z_1, Z_2$ independent standard normals. The joint density of $(B_1(t), B_2(t))$ is the product of the two normal densities,

$$
\frac{1}{2\pi t}\,\exp\Big(-\frac{x_1^2 + x_2^2}{2t}\Big),
$$

which depends only on the distance $\rho = \sqrt{x_1^2 + x_2^2}$; this is rotation invariance again. Integrate it over the region outside a circle of radius $r$, using polar coordinates $(\rho, \theta)$ with area element $\rho\,d\rho\,d\theta$:

$$
P(R(t) > r) = \int_0^{2\pi}\!\!\int_r^{\infty}\frac{1}{2\pi t}\,e^{-\rho^2/(2t)}\,\rho\,d\rho\,d\theta = \int_r^{\infty}\frac{\rho}{t}\,e^{-\rho^2/(2t)}\,d\rho = \Big[-e^{-\rho^2/(2t)}\Big]_r^{\infty} = e^{-r^2/(2t)} .
$$

So the distance has the survival function $e^{-r^2/(2t)}$ and density $(r/t)\,e^{-r^2/(2t)}$ for $r \ge 0$ (the *Rayleigh* distribution). Equivalently, $R(t)^2/t = Z_1^2 + Z_2^2$ is a chi-squared variable with 2 degrees of freedom, which is exponential with mean 2. From this:

$$
E[R(t)^2] = 2t, \qquad E[R(t)] = \sqrt{\frac{\pi t}{2}}, \qquad \text{median of } R(t) = \sqrt{2t\ln 2} .
$$

The mean follows from $E[R] = \int_0^{\infty}P(R > r)\,dr = \int_0^\infty e^{-r^2/(2t)}\,dr = \tfrac12\sqrt{2\pi t} = \sqrt{\pi t/2}$, half of a Gaussian integral; the median solves $e^{-r^2/(2t)} = \tfrac12$.

The first formula is the one Einstein's theory turned into an experiment (beyond the course): the *mean squared displacement* of a diffusing particle grows linearly in time, $E[R(t)^2] = 2\sigma^2t$ for a two-dimensional Brownian motion whose coordinates have diffusion coefficient $\sigma^2$. Measuring that slope under a microscope gave one of the first determinations of the size of molecules. Physicists usually write it as $4Dt$ with $D = \sigma^2/2$.

<!-- visual:f12-4 -->

Figure 12.4 shows one simulated two-dimensional path of 2,000 unit-variance Gaussian steps, coloured by time as in the lecture's slides, with two circles centred at the origin: the median radius $\sqrt{2 \times 2000 \times \ln 2} = 52.7$ and the 90% radius $\sqrt{2 \times 2000 \times \ln 10} = 96.0$. Notice how the path revisits regions, wanders off, and leaves no preferred direction; a particular path can end anywhere, but half of all paths end inside the inner circle.

> **Worked example 12.7: a particle at time 4**
>
> Let $\mathbf{B}$ be a standard two-dimensional Brownian motion and $t = 4$.
>
> *Distance probabilities.* $P(R(4) > 4) = e^{-16/8} = e^{-2} = 0.1353$. The median distance is $\sqrt{8\ln 2} = 2.355$ and the mean distance is $\sqrt{4\pi/2} = \sqrt{2\pi} = 2.507$. The root-mean-square distance is $\sqrt{E[R^2]} = \sqrt{8} = 2.828$. The three typical sizes are ordered median < mean < RMS, because the distribution of $R$ has a long right tail.
>
> *A disc is not a strip.* Compare with the probability that the *horizontal* coordinate alone is far out: $P(|B_1(4)| > 4) = 2\big(1 - \Phi(4/2)\big) = 2(1 - 0.97725) = 0.0455$. Leaving the disc of radius 4 is three times as likely as leaving the strip $|x_1| \le 4$, because the particle can escape through the top or bottom as well.

### The diffusion equation in two dimensions

Because the coordinates are independent, the transition density from the origin is the product $p(x_1, x_2, t) = p_1(x_1, t)\,p_1(x_2, t)$ of two one-dimensional densities. The product rule and Theorem 12.1 give

$$
\frac{\partial p}{\partial t} = \frac{\partial p_1(x_1, t)}{\partial t}\,p_1(x_2, t) + p_1(x_1, t)\,\frac{\partial p_1(x_2, t)}{\partial t} = \frac12\Big(\frac{\partial^2 p}{\partial x_1^2} + \frac{\partial^2 p}{\partial x_2^2}\Big),
$$

the two-dimensional diffusion (heat) equation. The sum of second derivatives is the *Laplacian*; it measures how the value at a point compares with the average of its neighbours in all directions, which is what spreads probability out evenly.

### Beyond the course: two correlated assets

Finance often needs two Brownian motions that are *not* independent, for example the log prices of two stocks in the same industry. Starting from independent $B_1, B_2$, set

$$
W_1(t) = B_1(t), \qquad W_2(t) = \rho\,B_1(t) + \sqrt{1 - \rho^2}\,B_2(t), \qquad -1 \le \rho \le 1 .
$$

Each $W_i$ is a standard Brownian motion (a combination of independent Brownian motions whose squared coefficients add to 1), and $\mathrm{Cov}[W_1(t), W_2(t)] = \rho\,\mathrm{Var}[B_1(t)] = \rho t$, so the two have correlation $\rho$ at every time. The coefficient matrix $\begin{bmatrix} 1 & 0\\ \rho & \sqrt{1 - \rho^2}\end{bmatrix}$ is the Cholesky factor of the correlation matrix $\begin{bmatrix} 1 & \rho\\ \rho & 1\end{bmatrix}$ (Chapter 9 meets the factorization $C = LL^{\mathsf T}$ in another setting). This is how multi-asset Brownian models are simulated in practice.

## 12.11 What the Brownian model assumes

Every property derived in this chapter rests on the four clauses of Definition 12.1 (plus a constant drift and volatility in Section 12.7). Before using Brownian motion for a price, it is worth listing what each clause claims about markets and where the claim is known to fail.

- **Independent increments.** Returns over non-overlapping periods are independent. Real returns show little linear autocorrelation, but their *sizes* are strongly dependent (volatility clustering, Chapters 10 and 15).
- **Stationary increments with constant volatility.** The distribution of a return depends only on the length of the period. In reality volatility changes over time, sometimes abruptly.
- **Normal increments.** Daily equity returns have fatter tails than the normal distribution. The invariance principle explains why sums of many small shocks are approximately normal, but it needs finite variance and weak dependence, and it is weakest in the far tails, exactly where risk management looks. Problem Set 5 introduces Lévy processes as the generalization that keeps independent, stationary increments while allowing other distributions (Chapter 17).
- **Continuous paths.** Prices jump at earnings announcements, defaults and policy surprises. A continuous model cannot represent a gap opening.
- **Infinitely fine structure.** By scaling, a Brownian path is jagged at every magnification. Real prices move on a grid of ticks; Brownian motion is a model of price behaviour at time scales well above the tick-by-tick level.
- **Arithmetic versus geometric.** A Brownian motion on the price itself can go negative; putting it on the log price (Section 12.7) fixes that.

None of these failures makes the model useless. Brownian motion is the reference model against which the alternatives in later chapters are defined: volatility models change the second clause, Lévy models the third and fourth. Knowing exactly which clause a refinement relaxes is the main reason to learn the clean model first.

## 12.12 Exercises

Throughout, $B$ is a standard Brownian motion unless stated otherwise, $Z \sim N(0, 1)$, and $\Phi$ is the standard normal cdf.

1. **(Concept)** Which of the following processes are standard Brownian motions? For each that is not, name a condition of Definition 12.1 that fails. (a) $X(t) = \sqrt{t}\,Z$ for a single standard normal $Z$. (b) $-B(t)$. (c) $B(2t)/\sqrt{2}$. (d) $B(t) + 1$. (e) The normalized walk $B_{100}(t)$ with Bernoulli steps. (f) $B(t + 1) - B(1)$.
2. **(Computation)** Compute $E[B(2)B(5)]$, $\mathrm{Var}[B(5) - B(2)]$, $\mathrm{Var}[B(2) + B(5)]$, $\mathrm{Corr}[B(2), B(5)]$ and $P(B(5) - B(2) > 1)$.
3. **(Computation)** Suppose $B(2) = 1$ has been observed. Find $E[B(4) \mid B(2) = 1]$, $\mathrm{Var}[B(4) \mid B(2) = 1]$, $P(B(4) > 3 \mid B(2) = 1)$ and $P(|B(4) - B(2)| < 1)$.
4. **(Computation)** For the normalized walk with Bernoulli steps and $n = 400$, find $P(B_{400}(1) \ge 0.2)$ exactly (as a binomial probability), with the plain normal approximation, and with a continuity correction.
5. **(Computation)** For the normalized walk with $n = 10$ and any steps of mean 0 and variance 1, compute $\mathrm{Var}[B_n(0.25)]$, $\mathrm{Var}[B_n(0.6)]$, $\mathrm{Cov}[B_n(0.25), B_n(0.6)]$ and the correlation. Compare each with its Brownian limit.
6. **(Proof)** For the normalized walk, show that increments over non-overlapping intervals are independent for every $n$, and that $\big|\mathrm{Var}[B_n(t) - B_n(s)] - (t - s)\big| < 1/n$ for $0 \le s < t$.
7. **(Derivation)** Let the steps have mean 0, variance 1 and third moment $m_3 = E[X_i^3]$. (a) Show $E[S_n^3] = n\,m_3$ and hence $E[B_n(1)^3] = m_3/\sqrt{n}$. (b) For the skewed step $P(X = 2) = 1/5$, $P(X = -1/2) = 4/5$, verify mean 0 and variance 1, and compute $m_3$ and $m_4$. (c) Compute $E[B_n(1)^3]$ and $E[B_n(1)^4]$ for $n = 25$ and $n = 100$, and say which moment approaches its normal value faster.
8. **(Computation)** (Adapted from Problem Set 4, Problem 1(b).) Let $X(t) = 0.5t + 2B(t)$. (a) Find $E[X(t) \mid X(s)]$ and $\mathrm{Var}[X(t) \mid X(s)]$ for $t > s$. (b) Given $X(1) = 3$, find the conditional mean and variance of $X(4)$ and $P(X(4) < 3 \mid X(1) = 3)$.
9. **(Proof)** (Adapted from Problem Set 4, Problem 1(c).) (a) Prove $E\big[e^{\theta(B(t) - B(s))}\big] = e^{\theta^2(t - s)/2}$ for $t > s \ge 0$ and real $\theta$. (b) Deduce that $M(t) = \exp\big(\theta B(t) - \tfrac12\theta^2t\big)$ satisfies $E[M(t) \mid \mathcal{F}_s] = M(s)$. (c) Evaluate the expectation in (a) for $\theta = 0.4$ and $t - s = 0.25$.
10. **(Computation)** For standard Brownian motion from 0 at time $t = 4$, compute $p(0, 4)$, $p(3, 4)$ and $\partial p/\partial t$ at $y = 0$ and $y = 3$. For which $y$ is the density rising at $t = 4$?
11. **(Proof)** (a) Show by substitution that $\int_{-\infty}^{\infty}p(y, t \mid x)\,dy = 1$. (b) Use the diffusion equation to show that $\frac{d}{dt}\int p\,dy = 0$, explaining why the boundary terms vanish. (c) Show that $p(y, t \mid x) \to 0$ as $t \downarrow s$ for every $y \ne x$, and evaluate $p$ for $x = 0$, $y = 1$, $\sigma = 1$, $t - s = 0.01$.
12. **(Proof)** (Adapted from Problem Set 4, Problem 2.) (a) For $c > 0$, prove that $W(s) = c\,B(s/c^2)$ is a standard Brownian motion. (b) Prove that $-B(t)$ is a standard Brownian motion. (c) Prove that $B(t_0 + s) - B(t_0)$, $s \ge 0$, is a standard Brownian motion for every fixed $t_0 \ge 0$.
13. **(Proof)** (Beyond the course: time inversion.) Let $W(0) = 0$ and $W(t) = t\,B(1/t)$ for $t > 0$. Show that $W$ has mean 0 and covariance $\mathrm{Cov}[W(s), W(t)] = \min(s, t)$, that its increments are normal with variance equal to the elapsed time, and that increments over non-overlapping intervals are independent.
14. **(Derivation)** (Beyond the course: Fokker–Planck with drift.) Show that the density of $X(t) = \mu t + \sigma B(t)$, $p(y, t) = (2\pi\sigma^2t)^{-1/2}\exp\big(-(y - \mu t)^2/(2\sigma^2t)\big)$, satisfies $\partial_t p = -\mu\,\partial_y p + \tfrac12\sigma^2\partial_{yy}p$. Check the equation numerically at $\mu = 1$, $\sigma = 1$, $t = 1$, $y = 2$.
15. **(Computation and proof)** Let $\mathbf{B}$ be a standard two-dimensional Brownian motion. (a) Find the radius $r$ with $P(R(9) > r) = 0.1$, and compute $E[R(9)]$. (b) Show that $(B_1 + B_2)/\sqrt{2}$ and $(B_1 - B_2)/\sqrt{2}$ are independent standard Brownian motions.
16. **(Application)** A portfolio's log value follows Brownian motion with drift $\mu = 0.07$ and volatility $\sigma = 0.18$ per year. Find the probability of a cumulative log loss after 1, 5 and 20 years, and the horizon at which the drift equals two standard deviations.
17. **(Application)** A trader estimates a daily volatility of 1.5% for log returns with zero drift. (a) Using the square-root-of-time rule with 252 trading days, find the annual and the five-day (weekly) volatility, and a 95% interval for a weekly log return. (b) Suppose instead that consecutive daily returns have correlation $\rho = 0.1$ and returns further apart are uncorrelated. Compute the true weekly volatility and comment on the square-root rule.

### Solutions

> **Solution 12.1**
>
> (a) Not Brownian motion. Each $X(t) \sim N(0, t)$ has the right distribution, but the increment $X(t) - X(s) = (\sqrt{t} - \sqrt{s})Z$ has variance $(\sqrt{t} - \sqrt{s})^2$, not $t - s$ (for $s = 1$, $t = 4$: 1 instead of 3), so condition 2 fails. Condition 3 fails too: all increments are multiples of the same $Z$, hence perfectly correlated. The whole path is determined by one random number.
>
> (b) Yes. $-B(0) = 0$, increments $-[B(t) - B(s)] \sim N(0, t - s)$ by the symmetry of the normal distribution, independence and continuity are inherited (Exercise 12).
>
> (c) Yes, by the scaling relation with $c = 1/\sqrt{2}$: increments $[B(2t) - B(2s)]/\sqrt{2}$ have variance $2(t - s)/2 = t - s$.
>
> (d) No: it starts at 1, so condition 1 fails. It is a Brownian motion *starting at 1*.
>
> (e) No: its increments take finitely many values (multiples of $1/10$ over a grid), so they are not normal, and its paths jump, so continuity fails.
>
> (f) Yes: this is the restarted process of Exercise 12(c) with $t_0 = 1$.

> **Solution 12.2**
>
> $E[B(2)B(5)] = \mathrm{Cov}[B(2), B(5)] = \min(2, 5) = 2$, because both means are 0. $\mathrm{Var}[B(5) - B(2)] = 5 - 2 = 3$ (condition 2).
>
> $\mathrm{Var}[B(2) + B(5)] = \mathrm{Var}[B(2)] + \mathrm{Var}[B(5)] + 2\,\mathrm{Cov}[B(2), B(5)] = 2 + 5 + 4 = 11$. Check another way: $B(2) + B(5) = 2B(2) + [B(5) - B(2)]$, a sum of independent terms with variances $4 \times 2 = 8$ and 3, total 11.
>
> $\mathrm{Corr} = 2/\sqrt{2 \times 5} = \sqrt{2/5} = 0.6325$.
>
> $B(5) - B(2) \sim N(0, 3)$, so $P(B(5) - B(2) > 1) = 1 - \Phi(1/\sqrt{3}) = 1 - \Phi(0.5774) = 0.2819$.

> **Solution 12.3**
>
> By the Markov property, given $B(2) = 1$, $B(4) = 1 + D$ with $D = B(4) - B(2) \sim N(0, 2)$ independent of $B(2)$. Hence $E[B(4) \mid B(2) = 1] = 1$ and $\mathrm{Var}[B(4) \mid B(2) = 1] = 2$.
>
> $P(B(4) > 3 \mid B(2) = 1) = P(D > 2) = 1 - \Phi(2/\sqrt{2}) = 1 - \Phi(1.4142) = 0.0786$.
>
> The last probability does not depend on the observation at all, since $D$ is independent of $B(2)$: $P(|D| < 1) = 2\Phi(1/\sqrt{2}) - 1 = 2\Phi(0.7071) - 1 = 0.5205$.

> **Solution 12.4**
>
> $B_{400}(1) = S_{400}/20$, so the event is $S_{400} \ge 4$. With $S_{400} = 2K - 400$ and $K \sim \text{Binomial}(400, \tfrac12)$, this is $K \ge 202$. Summing binomial probabilities: $P(K \ge 202) = 0.4404$.
>
> Plain normal approximation: $P(Z \ge 0.2) = 1 - \Phi(0.2) = 0.4207$, too small by 0.020.
>
> Continuity correction: $S_{400}$ is even, the nearest excluded value below 4 is 2, so the cut goes at 3: $1 - \Phi(3/20) = 1 - \Phi(0.15) = 0.4404$, matching the exact value to four decimals. Compare worked example 12.3: the lattice spacing $2/\sqrt{n} = 0.1$ is smaller than at $n = 50$ but still matters for a threshold this close to the centre.

> **Solution 12.5**
>
> $\lfloor 10 \times 0.25\rfloor = \lfloor 2.5\rfloor = 2$ and $\lfloor 10 \times 0.6\rfloor = 6$. So $B_{10}(0.25) = S_2/\sqrt{10}$ and $B_{10}(0.6) = S_6/\sqrt{10}$, giving $\mathrm{Var}[B_{10}(0.25)] = 2/10 = 0.2$ and $\mathrm{Var}[B_{10}(0.6)] = 6/10 = 0.6$.
>
> $S_6 = S_2 + (X_3 + \cdots + X_6)$ with the bracket independent of $S_2$, so $\mathrm{Cov}[S_2, S_6] = \mathrm{Var}[S_2] = 2$ and $\mathrm{Cov}[B_{10}(0.25), B_{10}(0.6)] = 2/10 = 0.2$. The correlation is $0.2/\sqrt{0.2 \times 0.6} = 0.5774$.
>
> Brownian limits: variances 0.25 and 0.6, covariance $\min(0.25, 0.6) = 0.25$, correlation $\sqrt{0.25/0.6} = 0.6455$. The walk's value at 0.25 has only two steps' worth of variance instead of 2.5; rounding down the time is what creates the discrepancy, and it vanishes like $1/n$.

> **Solution 12.6**
>
> For $s < t$, $B_n(t) - B_n(s) = n^{-1/2}\sum_{i \in I} X_i$ where $I = \{\lfloor ns\rfloor + 1, \ldots, \lfloor nt\rfloor\}$. If $[s_1, s_2]$ and $[s_3, s_4]$ do not overlap ($s_2 \le s_3$), then $\lfloor ns_2\rfloor \le \lfloor ns_3\rfloor$, so the index sets $\{\lfloor ns_1\rfloor + 1, \ldots, \lfloor ns_2\rfloor\}$ and $\{\lfloor ns_3\rfloor + 1, \ldots, \lfloor ns_4\rfloor\}$ are disjoint. Functions of disjoint groups of independent random variables are independent, so the increments are independent, for every $n$.
>
> The variance is the number of indices divided by $n$: $\mathrm{Var}[B_n(t) - B_n(s)] = (\lfloor nt\rfloor - \lfloor ns\rfloor)/n$. From $nt - 1 < \lfloor nt\rfloor \le nt$ and $ns - 1 < \lfloor ns\rfloor \le ns$, subtracting gives $n(t - s) - 1 < \lfloor nt\rfloor - \lfloor ns\rfloor < n(t - s) + 1$. Dividing by $n$ and subtracting $t - s$ gives $|\mathrm{Var} - (t - s)| < 1/n$.
>
> Numerical check: $n = 10$, $s = 0.25$, $t = 0.6$: $(6 - 2)/10 = 0.4$ versus $t - s = 0.35$, a difference of $0.05 < 0.1$.

> **Solution 12.7**
>
> (a) $E[S_n^3] = \sum_{i, j, k}E[X_iX_jX_k]$. If some index appears exactly once, independence splits off a factor $E[X_i] = 0$. With three positions, the only alternative is that all three indices are equal, giving $n$ terms each equal to $m_3$. So $E[S_n^3] = n\,m_3$ and $E[B_n(1)^3] = n\,m_3/n^{3/2} = m_3/\sqrt{n}$.
>
> (b) $E[X] = 2 \times \tfrac15 - \tfrac12 \times \tfrac45 = 0.4 - 0.4 = 0$. $E[X^2] = 4 \times \tfrac15 + \tfrac14 \times \tfrac45 = 0.8 + 0.2 = 1$. $m_3 = 8 \times \tfrac15 - \tfrac18 \times \tfrac45 = 1.6 - 0.1 = 1.5$. $m_4 = 16 \times \tfrac15 + \tfrac1{16} \times \tfrac45 = 3.2 + 0.05 = 3.25$.
>
> (c) Third moment $1.5/\sqrt{n}$: 0.3 at $n = 25$, 0.15 at $n = 100$. Fourth moment $3 + (3.25 - 3)/n$ (worked example 12.3): 3.01 at $n = 25$, 3.0025 at $n = 100$. The normal values are 0 and 3. The fourth moment is already very close because its error decays like $1/n$; the skewness error decays only like $1/\sqrt{n}$, so asymmetry of the steps is the slowest feature to wash out.

> **Solution 12.8**
>
> (a) $X(t) = X(s) + 0.5(t - s) + 2[B(t) - B(s)]$, with the Brownian increment independent of $X(s)$ (which is a function of $B(s)$). So $E[X(t) \mid X(s)] = X(s) + 0.5(t - s)$ and $\mathrm{Var}[X(t) \mid X(s)] = 2^2(t - s) = 4(t - s)$, as in Theorem 12.4.
>
> (b) With $t - s = 3$: conditional mean $3 + 1.5 = 4.5$, conditional variance 12, standard deviation $\sqrt{12} = 3.464$. Then $P(X(4) < 3 \mid X(1) = 3) = \Phi\big((3 - 4.5)/3.464\big) = \Phi(-0.4330) = 0.3325$.

> **Solution 12.9**
>
> (a) This is Part 3 of Theorem 12.4: with $D = B(t) - B(s) \sim N(0, \tau)$, $\tau = t - s$, complete the square $\theta u - u^2/(2\tau) = -(u - \theta\tau)^2/(2\tau) + \theta^2\tau/2$, pull $e^{\theta^2\tau/2}$ out of the integral and recognize the remaining integrand as the $N(\theta\tau, \tau)$ density, which integrates to 1.
>
> (b) $M(t) = M(s)\exp\big(\theta[B(t) - B(s)] - \tfrac12\theta^2(t - s)\big)$. The factor $M(s)$ is known at time $s$, and the increment is independent of $\mathcal{F}_s$, so
>
> $E[M(t) \mid \mathcal{F}_s] = M(s)\,e^{-\theta^2(t - s)/2}\,E\big[e^{\theta(B(t) - B(s))}\big] = M(s)\,e^{-\theta^2(t - s)/2}\,e^{\theta^2(t - s)/2} = M(s)$.
>
> Also $E|M(t)| = E[M(t)] = 1 < \infty$, so $M$ is a martingale.
>
> (c) $e^{0.16 \times 0.25/2} = e^{0.02} = 1.0202$.

> **Solution 12.10**
>
> $p(y, 4) = (8\pi)^{-1/2}e^{-y^2/8}$. So $p(0, 4) = 1/\sqrt{8\pi} = 0.19947$ and $p(3, 4) = 0.19947\,e^{-9/8} = 0.06476$.
>
> From Section 12.5, $\partial_t p = p\,(y^2 - t)/(2t^2) = p\,(y^2 - 4)/32$. At $y = 0$: $-4/32 \times 0.19947 = -0.02493$ (falling). At $y = 3$: $5/32 \times 0.06476 = 0.01012$ (rising).
>
> The density is rising where $y^2 > 4$, that is for $|y| > 2$, beyond one standard deviation $\sqrt{4} = 2$, and falling for $|y| < 2$. Compared with worked example 12.2 at $t = 1$, the rates are much smaller: at later times the density is flatter and changes more slowly.

> **Solution 12.11**
>
> Write $\tau = \sigma^2(t - s) > 0$.
>
> (a) Substitute $z = (y - x)/\sqrt{\tau}$, $dy = \sqrt{\tau}\,dz$: $\int (2\pi\tau)^{-1/2}e^{-(y - x)^2/(2\tau)}\,dy = \int (2\pi)^{-1/2}e^{-z^2/2}\,dz = 1$.
>
> (b) Differentiating under the integral sign (legitimate here because $\partial_t p$ is bounded by an integrable Gaussian-type function uniformly for $t$ in any interval bounded away from $s$), $\frac{d}{dt}\int p\,dy = \int \partial_t p\,dy = \tfrac12\sigma^2\int \partial_{yy}p\,dy = \tfrac12\sigma^2\big[\partial_y p\big]_{y=-\infty}^{y=+\infty}$ by the fundamental theorem of calculus. Since $\partial_y p = -\frac{y - x}{\tau}\,p$ and $|y - x|\,e^{-(y - x)^2/(2\tau)} \to 0$ as $|y| \to \infty$ (Gaussian decay beats linear growth), both boundary terms are 0. So the total probability is constant, consistent with (a).
>
> (c) For $y \ne x$ put $a = (y - x)^2/(2\sigma^2) > 0$ and $h = t - s$. Then $p = (2\pi\sigma^2h)^{-1/2}e^{-a/h}$. With $v = 1/h \to \infty$, $p = (2\pi\sigma^2)^{-1/2}\,v^{1/2}e^{-av} \to 0$, because the exponential decays faster than any power grows. For $x = 0$, $y = 1$, $\sigma = 1$, $h = 0.01$: $p = (0.02\pi)^{-1/2}e^{-50} = 3.989 \times 1.929 \times 10^{-22} = 7.69 \times 10^{-22}$. Meanwhile $p(0, s + 0.01 \mid 0) = 3.989$: the density is concentrating into a spike at $x$.

> **Solution 12.12**
>
> In each part we check the four conditions of Definition 12.1 with $\sigma^2 = 1$.
>
> (a) $W(0) = cB(0) = 0$. For $s_1 < s_2$, $W(s_2) - W(s_1) = c\,[B(s_2/c^2) - B(s_1/c^2)]$, a Brownian increment over an interval of length $(s_2 - s_1)/c^2$ multiplied by $c$, so it is $N(0, c^2(s_2 - s_1)/c^2) = N(0, s_2 - s_1)$. The map $s \mapsto s/c^2$ is increasing, so non-overlapping intervals go to non-overlapping intervals and independence is preserved. Continuity is preserved under composition with a continuous map. (With $c = t^{-1/2}$ this is Theorem 12.5.)
>
> (b) $-B(0) = 0$. Increments $-D$ with $D \sim N(0, \Delta t)$ are $N(0, \Delta t)$ because the normal density is symmetric. Negating independent variables keeps them independent, and $-B$ is continuous.
>
> (c) Let $W(s) = B(t_0 + s) - B(t_0)$. Then $W(0) = 0$; $W(s_2) - W(s_1) = B(t_0 + s_2) - B(t_0 + s_1) \sim N(0, s_2 - s_1)$; non-overlapping $s$-intervals correspond to non-overlapping intervals shifted by $t_0$, whose $B$-increments are independent; and $W$ is continuous. Moreover $W$ is independent of $\mathcal{F}_{t_0}$, since its increments live after time $t_0$.

> **Solution 12.13**
>
> $E[W(t)] = t\,E[B(1/t)] = 0$. For $0 < s \le t$, $1/t \le 1/s$, so
>
> $\mathrm{Cov}[W(s), W(t)] = st\,\mathrm{Cov}[B(1/s), B(1/t)] = st\,\min(1/s, 1/t) = st \cdot \frac1t = s = \min(s, t)$.
>
> The values $W(t_1), \ldots, W(t_n)$ are fixed multiples of the jointly normal values $B(1/t_1), \ldots, B(1/t_n)$, so they are jointly normal with the covariances of a standard Brownian motion. Hence every increment is normal with mean 0 and $\mathrm{Var}[W(t) - W(s)] = t + s - 2s = t - s$. For non-overlapping intervals $t_1 < t_2 \le t_3 < t_4$:
>
> $\mathrm{Cov}[W(t_2) - W(t_1), W(t_4) - W(t_3)] = \min(t_2, t_4) - \min(t_2, t_3) - \min(t_1, t_4) + \min(t_1, t_3) = t_2 - t_2 - t_1 + t_1 = 0$,
>
> and uncorrelated jointly normal variables are independent. Continuity for $t > 0$ is clear; continuity at 0 (that $tB(1/t) \to 0$ as $t \to 0$) is the statement $B(u)/u \to 0$ as $u \to \infty$, a law of large numbers for Brownian motion that we take as known. So $W$ is a standard Brownian motion.

> **Solution 12.14**
>
> Let $u = y - \mu t$, so $\partial u/\partial y = 1$ and $\partial u/\partial t = -\mu$. Then $\ln p = -\tfrac12\ln(2\pi\sigma^2t) - u^2/(2\sigma^2t)$.
>
> *Time derivative:* $\partial_t\ln p = -\dfrac{1}{2t} - \dfrac{2u(-\mu)}{2\sigma^2t} + \dfrac{u^2}{2\sigma^2t^2} = -\dfrac{1}{2t} + \dfrac{\mu u}{\sigma^2t} + \dfrac{u^2}{2\sigma^2t^2}$.
>
> *Space derivatives:* $\partial_y p = -\dfrac{u}{\sigma^2t}\,p$ and $\partial_{yy}p = -\dfrac{1}{\sigma^2t}\,p + \dfrac{u^2}{\sigma^4t^2}\,p$.
>
> *Right side:* $-\mu\,\partial_y p + \tfrac12\sigma^2\partial_{yy}p = p\Big(\dfrac{\mu u}{\sigma^2t} - \dfrac{1}{2t} + \dfrac{u^2}{2\sigma^2t^2}\Big)$, which equals $p\,\partial_t\ln p = \partial_t p$.
>
> *Numerical check* at $\mu = \sigma = t = 1$, $y = 2$: $u = 1$, $p = \varphi(1) = 0.24197$. Left side: $p(-0.5 + 1 + 0.5) = 0.24197$. Right side: $\partial_y p = -0.24197$, so $-\mu\partial_y p = 0.24197$, and $\partial_{yy}p = p(-1 + 1) = 0$. Both sides are 0.24197. The drift term $-\mu\,\partial_y p$ transports the bump to the right at speed $\mu$ while the second-derivative term spreads it.

> **Solution 12.15**
>
> (a) $P(R(9) > r) = e^{-r^2/18} = 0.1$ gives $r^2 = 18\ln 10$, so $r = \sqrt{41.447} = 6.438$. And $E[R(9)] = \sqrt{9\pi/2} = 3.760$.
>
> (b) The matrix $Q = \frac{1}{\sqrt2}\begin{bmatrix} 1 & 1\\ 1 & -1\end{bmatrix}$ satisfies $Q^{\mathsf T}Q = \tfrac12\begin{bmatrix} 2 & 0\\ 0 & 2\end{bmatrix} = I$, so by Theorem 12.6, $Q\mathbf{B} = \big((B_1 + B_2)/\sqrt2, (B_1 - B_2)/\sqrt2\big)$ is a standard two-dimensional Brownian motion: its coordinates are independent standard Brownian motions. Direct check of the key covariance: $\mathrm{Cov}[B_1(t) + B_2(t), B_1(t) - B_2(t)]/2 = (t - t)/2 = 0$, and each coordinate has variance $(t + t)/2 = t$.

> **Solution 12.16**
>
> $P(X(T) < 0) = \Phi(-\mu\sqrt{T}/\sigma) = \Phi(-0.3889\sqrt{T})$.
>
> - $T = 1$: $\Phi(-0.3889) = 0.3487$.
> - $T = 5$: $\Phi(-0.8696) = 0.1923$.
> - $T = 20$: $\Phi(-1.7392) = 0.0410$.
>
> The two-standard-deviation horizon is $t^\ast_2 = 4\sigma^2/\mu^2 = 4 \times 0.0324/0.0049 = 26.45$ years. Under the model, a cumulative log loss remains a realistic possibility for decades; the conclusion depends heavily on the assumed constant drift, which is the hardest parameter to estimate: with $\sigma = 0.18$, even 25 years of data give the sample mean annual log return a standard error of $0.18/\sqrt{25} = 0.036$, half the size of $\mu$ itself.

> **Solution 12.17**
>
> (a) Annual: $1.5\% \times \sqrt{252} = 23.81\%$. Weekly: $1.5\% \times \sqrt{5} = 3.354\%$. With zero drift the weekly log return is $N(0, 0.03354^2)$, so a 95% interval is $\pm 1.96 \times 3.354\% = \pm 6.574\%$.
>
> (b) Let $r_1, \ldots, r_5$ be the daily returns. Then $\mathrm{Var}\big[\sum r_i\big] = \sum_i\mathrm{Var}[r_i] + 2\sum_{i < j}\mathrm{Cov}[r_i, r_j]$. There are 4 adjacent pairs, each with covariance $\rho\sigma^2$, and no other non-zero covariances. So $\mathrm{Var} = \sigma^2(5 + 2 \times 4 \times 0.1) = 5.8\,\sigma^2$, and the weekly volatility is $1.5\% \times \sqrt{5.8} = 3.612\%$, about 8% higher than the square-root rule's 3.354%. The square-root rule is exact only under independent (more precisely, uncorrelated) increments, the clause of Definition 12.1 that it silently uses.

## 12.13 Summary

Brownian motion is the continuous-time model of pure, scale-free randomness. It is defined by four clauses: it starts at 0, its increments are normal with variance proportional to elapsed time, increments over non-overlapping intervals are independent, and its paths are continuous. From these clauses follow the Markov property, the mean 0 and variance $\sigma^2t$, the covariance $\sigma^2\min(s, t)$, and the joint normality of the path at any finite set of times.

Its transition density is a normal bump that spreads as time passes, and it satisfies the diffusion equation $\partial_t p = \tfrac12\sigma^2\partial_{yy}p$: the density falls where it is concave and rises where it is convex, with the switch one standard deviation from the centre. The same equation is the heat equation, the Fokker–Planck equation and the Kolmogorov forward equation.

Brownian motion exists, and is the natural model, because it is the limit of rescaled random walks. Speed a mean-zero, variance-one walk up to $n$ steps per unit time and shrink its steps by $\sqrt{n}$: the result converges to standard Brownian motion whatever the step distribution (the invariance principle). Space scales like the square root of time, a fact that reappears as the scaling relation, as the square-root-of-time rule for volatility, and as the roughness of Brownian paths.

Adding a drift gives $X(t) = \mu t + \sigma B(t)$, whose increments over short steps have mean $\mu\Delta t$ and mean square $\sigma^2\Delta t + o(\Delta t)$, with all higher moments negligible. Drift grows like $t$ and noise like $\sqrt{t}$. In two dimensions, independent coordinates produce a motion with no preferred direction whose squared distance from the origin grows like $2t$.

- Definition: $B(0) = 0$; $B(t + \Delta t) - B(t) \sim N(0, \sigma^2\Delta t)$; independent increments; continuous paths.
- Moments: $E[B(t)] = 0$, $\mathrm{Var}[B(t)] = \sigma^2t$, $\mathrm{Cov}[B(s), B(t)] = \sigma^2\min(s, t)$.
- Conditional: $E[B(t) \mid B(s)] = B(s)$, $\mathrm{Var}[B(t) \mid B(s)] = t - s$; $E[e^{\theta(B(t) - B(s))}] = e^{\theta^2(t - s)/2}$.
- Density: $p(y, t \mid x) = (2\pi\sigma^2(t - s))^{-1/2}e^{-(y - x)^2/(2\sigma^2(t - s))}$ solves $\partial_t p = \tfrac12\sigma^2\partial_{yy}p$.
- Random-walk limit: $B_n(t) = S_{\lfloor nt\rfloor}/\sqrt{n} \to B(t)$ for any i.i.d. steps with mean 0 and variance 1.
- Drift: $X(t) = \mu t + \sigma B(t)$, $\Delta X \sim N(\mu\Delta t, \sigma^2\Delta t)$, drift equals $k$ standard deviations at $t = k^2\sigma^2/\mu^2$.
- Scaling: $\{B(st)\}_{s \ge 0} \overset{d}{=} \{\sqrt{t}\,B(s)\}_{s \ge 0}$; equivalently $c\,B(s/c^2)$ is a standard Brownian motion.
- Two dimensions: independent coordinates, rotation invariant, $P(R(t) > r) = e^{-r^2/(2t)}$, $E[R(t)^2] = 2t$.

## Sources

- MIT OpenCourseWare, 18.642 Topics in Mathematics with Applications in Finance, Fall 2024, Dr. Peter Kempthorne: [course home page](https://ocw.mit.edu/courses/18-642-topics-in-mathematics-with-applications-in-finance-fall-2024/).
- 18.642 Lecture 14_1 slides, "Stochastic Processes II": history of Brownian motion; definition; Markov property, mean, variance and covariance; notation for normal random variables; probability model and transition density; the diffusion equation with conservation, initial condition, uniqueness and alternative names; Brownian motion as the limiting process of the random walk; the invariance principle; Brownian motion with drift and the infinitesimal one-step analysis (Sections 12.2–12.8).
- 18.642 Lecture 14_2, "Two-Dimensional Brownian Motion": simulated two-dimensional Gaussian-step paths of 10 to 2,000 steps (Sections 12.2 and 12.10, Figure 12.4).
- 18.642 Lecture 14_3, "Diffusion Normal Density": densities of $B(t)$ for $t = 1$ to 10 (Section 12.5, Figure 12.1).
- 18.642 Lecture 14_4, "Limiting Random Walk": normalized random walks with Bernoulli and Gaussian steps, $n = 10$ to 2,000 (Section 12.6, Figure 12.2).
- Video transcript, 18.642 Lecture 14 (the lecturer's explanations of the definition, the diffusion equation's shape, and the invariance principle quoted or paraphrased in Sections 12.2–12.7).
- 18.642 Problem Set 4, Problems 1 and 2: conditional moments, the exponential moment and the Brownian scaling relation (Theorems 12.4 and 12.5; Exercises 8, 9 and 12 are adapted from them). Problem Set 5 (introduction of Lévy processes, mentioned in Section 12.11).
- Supplementary (not course materials): L. Bachelier, *Théorie de la spéculation* (1900); A. Einstein, "On the motion of small particles suspended in liquids at rest required by the molecular-kinetic theory of heat" (1905); N. Wiener, "Differential space" (1923); M. Donsker, "An invariance principle for certain probability limit theorems" (1951). For Slutsky's theorem, Donsker's theorem and the properties of Brownian motion used without proof, see a graduate probability text such as R. Durrett, *Probability: Theory and Examples*.
- Author-created material marked "Beyond the course": the random-walk derivation of the diffusion equation (Section 12.6), the ten-day Basel remark (worked example 12.6), mean squared displacement in physics and correlated Brownian motions (Section 12.10), and Exercises 13 and 14.
