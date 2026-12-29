## 19.1 Steering a system you cannot undo

A chemical plant has tanks that fill and drain, a supply chain has warehouses that stock up and empty out, an aircraft has a position and a velocity. In each case the thing you care about, the **state**, does not respond to what you do instantly. What you do now changes where the system will be next, and where it will be next limits what you can do afterwards. Choosing a good action therefore means choosing a good *sequence* of actions, under rules (a valve opens only so far, a warehouse holds only so much) and with a cost that adds up over time.

Chapters 1 to 18 of this book gave you ways to solve one convex optimization problem. This chapter, based on two EE364b lectures by Stephen Boyd (Model Predictive Control, and Stochastic Model Predictive Control) and a problem on output tracking, asks a different question: what if the problem has to be solved *again and again*, every few milliseconds or every day, while the world moves on? The answer, **model predictive control (MPC)**, is one of the most widely used applications of convex optimization in industry, and it is built from tools you already have: convex problems, dynamic programming ideas, structured Newton steps (Chapter 11) and sparse linear algebra (Chapter 12).

The plan of the chapter:

- Sections 19.2 to 19.5 set up linear convex optimal control, show why the obvious "do the best thing right now" rule fails, and derive the exact solution by dynamic programming, including the linear quadratic regulator.
- Sections 19.6 to 19.10 replace the infinite horizon by a finite one, define MPC and its variations, and explain explicit and fast MPC.
- Sections 19.11 and 19.12 treat a supply-chain example and an output-tracking example with real numbers.
- Sections 19.13 to 19.15 add randomness: stochastic control, its dynamic-programming solution, and the practical shortcut called certainty-equivalent MPC.

Throughout, the scalar system $x(t+1) = x(t) + u(t)$ is our laboratory. It is small enough to do by hand and rich enough to show every phenomenon in the lectures.

## 19.2 Linear convex optimal control

### The problem

The lecture's basic problem is the following. A state $x(t) \in \mathbf{R}^n$ evolves in discrete time $t = 0, 1, 2, \ldots$ according to a linear rule driven by an input $u(t) \in \mathbf{R}^m$:

$$
x(t+1) = A x(t) + B u(t), \qquad x(0) = z .
$$

Here $A \in \mathbf{R}^{n \times n}$ says how the state moves on its own and $B \in \mathbf{R}^{n \times m}$ says how the input pushes it. The vector $z$ is the **initial state**. We choose the whole input sequence to minimize the total cost

$$
J = \sum_{t=0}^{\infty} \ell\big(x(t), u(t)\big),
$$

where $\ell : \mathbf{R}^n \times \mathbf{R}^m \to \mathbf{R}$ is a **convex stage cost** with $\ell(0,0) = 0$ and, throughout this chapter, $\ell \ge 0$ (the slide does not state this, but every cost we use satisfies it, and it guarantees that the infinite sum is well defined, possibly $+\infty$), subject to the convex constraints $u(t) \in \mathcal{U}$ and $x(t) \in \mathcal{X}$ for all $t$. The sets $\mathcal{U}$ (allowed inputs) and $\mathcal{X}$ (allowed states) are convex and contain $0$, and we assume $z \in \mathcal{X}$.

Two details deserve a comment. First, $\ell(0,0) = 0$ and $0 \in \mathcal{X}, 0 \in \mathcal{U}$ mean that "state zero, input zero" is a free, allowed resting point. For a cost such as $x^2 + u^2$ that is positive away from $(0,0)$, the sum can only be finite if the state is steered towards that point, $x(t) \to 0$. Second, the problem is convex *because the dynamics are linear*: the equality constraints $x(t+1) = Ax(t) + Bu(t)$ are affine, the objective is a sum of convex functions, and the constraint sets are convex. If the dynamics were nonlinear, none of this would hold.

> **Key idea: what linear convex control is**
>
> It is an optimization problem whose variables are entire trajectories $x(0), x(1), \ldots$ and $u(0), u(1), \ldots$. The trajectory must obey a linear dynamical law. It is convex, but it has infinitely many variables.

### Open loop and closed loop

You can interpret a solution in two ways. An **open-loop** solution is a list of numbers $u(0), u(1), \ldots$ computed once at time zero. A **closed-loop** or **state-feedback** solution is a rule $u(t) = \varphi(x(t))$ that looks at the state when it arrives. In a perfectly known deterministic system the two coincide: the feedback rule applied from $x(0) = z$ regenerates the open-loop list. Their difference becomes essential when something unexpected happens (a disturbance, a modelling error), because only the feedback rule can react. Sections 19.7 and 19.12 return to this point.

### A running example

Take $n = m = 1$, $A = B = 1$, so that $x(t+1) = x(t) + u(t)$: a stock that you can raise or lower by $u(t)$. Use the quadratic stage cost $\ell(x, u) = x^2 + u^2$ and, for now, no constraints ($\mathcal{X} = \mathcal{U} = \mathbf{R}$). A nonzero state costs something every period, and so does every unit of effort. If $z = 1$ you want to bring the state to zero, but not by a violent jump.

## 19.3 Greedy control and why it fails

The simplest rule you might invent is *greedy control*: at each time, pick the input that minimizes the cost incurred right now, subject to staying feasible,

$$
u(t) = \operatorname*{argmin}_{w}\ \big\{\ \ell(x(t), w) \;:\; w \in \mathcal{U},\ A x(t) + B w \in \mathcal{X} \big\}.
$$

Here $\operatorname{argmin}_w$ means "the value of $w$ that gives the smallest result". The rule looks only at the stage cost of the present step and ignores what the choice $w$ does to the future, except that the next state must lie in $\mathcal{X}$. The lecture's verdict is blunt: greedy control "typically works very poorly" and can give $J = \infty$ even when a different input sequence gives a finite $J$.

> **Worked example 19.1: greedy control does nothing**
>
> In the running example $\ell(x, u) = x^2 + u^2$ and there are no constraints. At time $t$ the state $x(t)$ is already fixed, so $x(t)^2$ is a constant that no choice of $w$ can change. Minimizing $x(t)^2 + w^2$ over $w$ gives $w = 0$. So greedy control sets $u(t) = 0$ for all $t$.
>
> Starting from $z = 1$ the state stays at $x(t) = 1$ forever, and the cost is $J = \sum_{t=0}^{\infty} 1^2 = \infty$.
>
> Compare the best possible behaviour. Using $u(t) = -0.618\,x(t)$ (Section 19.5 derives this number) the state is multiplied by $1 - 0.618 = 0.382$ every step, so $x(t) = 0.382^t$. The cost is $\sum_t (x(t)^2 + u(t)^2) = (1 + 0.618^2) \sum_t 0.382^{2t} = 1.382 / (1 - 0.146) = 1.618$. Finite, and, as we will see, optimal.

The lesson is that the stage cost $\ell(x(t), u(t))$ does not know that $u(t)$ determines $x(t+1)$, which will be charged next. Greedy control prices the present step correctly and every later step at zero. What is missing is a function that tells us what each future state is *worth*. That function is the subject of the next section.

The figure shows the two behaviours side by side for the running example. Notice that the greedy state never moves, while the optimal state decays geometrically; the optimal input is nonzero precisely because it pays a small price now to avoid a large price later.

<!-- visual:f19-1 -->

## 19.4 Dynamic programming: the value function

### The idea

Suppose someone told you, for every possible state $z$, the best total cost $V(z)$ achievable starting there. Then deciding the first action would be easy: try each candidate action $w$, pay its immediate stage cost, land in a new state $Az + Bw$, and add what that state is worth, $V(Az + Bw)$. Pick the best candidate. This is the principle of **dynamic programming**, due to Bellman.

### Definition and Bellman equation

The **value function** (or cost-to-go) is

$$
V(z) = \inf \Big\{ \sum_{t=0}^{\infty} \ell(x(t), u(t)) \;:\; \text{constraints hold},\ x(0) = z \Big\}.
$$

The symbol $\inf$ ("infimum") is the greatest lower bound; it equals the minimum when a minimizer exists, and it equals $+\infty$ when no feasible sequence has finite cost. The function $V$ satisfies the **Bellman (dynamic programming) equation**

$$
V(z) = \inf_{w}\ \big\{ \ell(z, w) + V(Az + Bw) \;:\; w \in \mathcal{U},\ Az + Bw \in \mathcal{X} \big\}.
$$

*Why it holds.* Take any feasible trajectory from $z$ and call its first input $w$. Its first step costs $\ell(z, w)$ and it arrives at $x(1) = Az + Bw$. What remains is a feasible trajectory starting from $x(1)$, so the remaining cost is at least $V(x(1))$. Hence the total is at least $\ell(z, w) + V(Az + Bw)$, and taking the infimum over trajectories gives "$\ge$". Conversely, for any $w$ and any near-optimal trajectory from $Az + Bw$, put $w$ in front of it; the result is a feasible trajectory from $z$ with cost $\ell(z,w)$ plus the tail cost, which gives "$\le$". The argument uses that the dynamics, costs and constraints do not change with time: the problem that starts at $t = 1$ looks exactly like the one that starts at $t = 0$.

### Optimal control from V

Once $V$ is known the optimal input at any time is

$$
u^\star(t) = \operatorname*{argmin}_{w \in \mathcal{U},\ Ax(t) + Bw \in \mathcal{X}} \big( \ell(x(t), w) + V(Ax(t) + Bw) \big).
$$

Compare with greedy control: the only change is the extra term $V(Ax(t) + Bw)$, which "properly accounts for future costs due to current action $w$". It is the missing piece of Section 19.3. Because $u^\star(t)$ depends only on the current state, the optimal input has **state-feedback form** $u^\star(t) = \varphi(x(t))$.

### V is convex

> **Theorem 19.1 (the value function is convex)**
>
> In linear convex optimal control, $V$ is a convex function of $z$ (with values in $\mathbf{R} \cup \{+\infty\}$).

**Proof.** Let $z_1, z_2$ be initial states with $V(z_1), V(z_2) < \infty$, let $\theta \in [0, 1]$ and let $\epsilon > 0$. Choose feasible trajectories $(x_1, u_1)$ from $z_1$ and $(x_2, u_2)$ from $z_2$ with costs at most $V(z_i) + \epsilon$. Form the convex combinations $x = \theta x_1 + (1-\theta) x_2$ and $u = \theta u_1 + (1-\theta) u_2$. They satisfy $x(0) = \theta z_1 + (1-\theta) z_2$. They obey the dynamics, because the dynamics are linear: $x(t+1) = \theta(Ax_1 + Bu_1) + (1-\theta)(Ax_2 + Bu_2) = Ax(t) + Bu(t)$. They satisfy the constraints, because $\mathcal{X}$ and $\mathcal{U}$ are convex. Finally, convexity of $\ell$ gives $\ell(x(t), u(t)) \le \theta\, \ell(x_1(t), u_1(t)) + (1-\theta)\, \ell(x_2(t), u_2(t))$ for every $t$, and summing over $t$ shows that the cost of the combined trajectory is at most $\theta V(z_1) + (1-\theta) V(z_2) + \epsilon$. So $V(\theta z_1 + (1-\theta) z_2) \le \theta V(z_1) + (1-\theta) V(z_2) + \epsilon$ for every $\epsilon > 0$. If one of $V(z_1), V(z_2)$ is $+\infty$ the inequality is trivial. $\blacksquare$

Convexity of $V$ is what makes everything downstream tractable: the one-step problem inside the Bellman equation is itself a convex program, so each evaluation of the optimal policy is an ordinary convex optimization.

### The catch

The Bellman equation is exact, but a function of a vector $z \in \mathbf{R}^n$ cannot in general be stored or computed (it suffers the "curse of dimensionality"). The slide titles the idea "solution via dynamic programming" with quotation marks around *solution* for this reason. There is one famous family where $V$ has a closed form: quadratic costs and no constraints.

## 19.5 The linear quadratic regulator

### The special case

The **linear quadratic regulator (LQR)** is linear convex control with no constraints, $\mathcal{U} = \mathbf{R}^m$ and $\mathcal{X} = \mathbf{R}^n$, and the quadratic stage cost

$$
\ell(x, u) = x^{\mathsf T} Q x + u^{\mathsf T} R u, \qquad Q \succeq 0,\ R \succ 0 .
$$

The notation $Q \succeq 0$ means $Q$ is symmetric positive semidefinite (all $x^{\mathsf T} Q x \ge 0$), and $R \succ 0$ means positive definite ($u^{\mathsf T} R u > 0$ for $u \neq 0$). $Q$ penalizes the state being away from zero and $R$ penalizes control effort.

### Derivation of the Riccati equation

The lecture states that the value function is quadratic, $V(z) = z^{\mathsf T} P z$ with $P \succeq 0$. Let us see why that is consistent with the Bellman equation, and derive the equation $P$ must obey. Insert the guess $V(z) = z^{\mathsf T} P z$ on the right side of the Bellman equation:

$$
V(z) = \min_w \Big\{ z^{\mathsf T} Q z + w^{\mathsf T} R w + (Az + Bw)^{\mathsf T} P (Az + Bw) \Big\}.
$$

Expand the last term and collect everything that involves $w$:

$$
w^{\mathsf T} (R + B^{\mathsf T} P B)\, w \;+\; 2\, w^{\mathsf T} B^{\mathsf T} P A z \;+\; z^{\mathsf T} (Q + A^{\mathsf T} P A) z .
$$

Write $S = R + B^{\mathsf T} P B$. Because $R \succ 0$ and $B^{\mathsf T} P B \succeq 0$, $S \succ 0$, so this is a strictly convex quadratic in $w$ and its unique minimizer is where the gradient $2 S w + 2 B^{\mathsf T} P A z$ vanishes:

$$
w^\star = -S^{-1} B^{\mathsf T} P A z = K z, \qquad K = -(R + B^{\mathsf T} P B)^{-1} B^{\mathsf T} P A .
$$

The minimum of $w^{\mathsf T} S w + 2 w^{\mathsf T} c$ is $-c^{\mathsf T} S^{-1} c$ (substitute $w = -S^{-1}c$), with $c = B^{\mathsf T} P A z$. Therefore

$$
V(z) = z^{\mathsf T}\Big( Q + A^{\mathsf T} P A - A^{\mathsf T} P B (R + B^{\mathsf T} P B)^{-1} B^{\mathsf T} P A \Big) z .
$$

This is again a quadratic form in $z$, which confirms the guess is self-consistent, and equating it with $z^{\mathsf T} P z$ gives the **algebraic Riccati equation (ARE)**:

$$
P = Q + A^{\mathsf T} P A - A^{\mathsf T} P B (R + B^{\mathsf T} P B)^{-1} B^{\mathsf T} P A .
$$

The optimal policy is the **linear state feedback** $u^\star(t) = K x(t)$ with $K$ as above. The same $K$ regulates the state from any initial condition. (Existence of a suitable solution $P \succeq 0$ requires conditions on $(A, B, Q)$ that the lecture does not discuss; we only use cases where we exhibit $P$ directly.)

> **Worked example 19.2: the scalar ARE gives the golden ratio**
>
> Take $A = B = Q = R = 1$. The ARE reads $P = 1 + P - P^2/(1 + P)$, which simplifies to $P^2/(1 + P) = 1$, that is $P^2 - P - 1 = 0$. The positive root is $P = (1 + \sqrt 5)/2 = 1.618034$.
>
> The feedback gain is $K = -P/(1 + P) = -1.618034 / 2.618034 = -0.618034$, and the closed-loop state multiplier is $A + BK = 0.381966$. This is where the numbers of Worked example 19.1 came from. The optimal cost from $z = 1$ is $V(1) = P = 1.618$, matching the cost $1.382 / 0.854 = 1.618$ computed there by summing the series.
>
> A numerical sanity check of the Bellman equation at $z = 1$: $\min_w \{1 + w^2 + 1.618\,(1 + w)^2\}$. The derivative $2w + 3.236(1 + w) = 0$ gives $w = -0.618$, and the value is $1 + 0.382 + 1.618 \times 0.146 = 1.618$. It reproduces $V(1)$.

### Finite-horizon LQR: the same recursion, run backwards

If the horizon is finite, $t = 0, \ldots, T-1$ with a terminal cost $x(T)^{\mathsf T} Q_T x(T)$, the same derivation applies one step at a time, starting from $P_T = Q_T$ and working backwards:

$$
P_t = Q + A^{\mathsf T} P_{t+1} A - A^{\mathsf T} P_{t+1} B (R + B^{\mathsf T} P_{t+1} B)^{-1} B^{\mathsf T} P_{t+1} A, \qquad K_t = -(R + B^{\mathsf T} P_{t+1} B)^{-1} B^{\mathsf T} P_{t+1} A,
$$

and the optimal cost from state $z$ at time $t$ is $z^{\mathsf T} P_t z$. This is the form that Section 19.13 generalizes to randomness.

> **Worked example 19.3: a double integrator, three backward steps**
>
> Let $A = \begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix}$, $B = \begin{bmatrix} 0 \\ 1 \end{bmatrix}$ (position and velocity; the input changes the velocity), $Q = I$, $R = 1$, $Q_T = I$, $T = 3$.
>
> Step $t = 2$. With $P_3 = I$: $B^{\mathsf T} P_3 B + R = 1 + 1 = 2$, $B^{\mathsf T} P_3 A = \begin{bmatrix} 0 & 1 \end{bmatrix}$, and $A^{\mathsf T} P_3 A = \begin{bmatrix} 1 & 1 \\ 1 & 2 \end{bmatrix}$. So $K_2 = -\tfrac12 \begin{bmatrix} 0 & 1 \end{bmatrix} = \begin{bmatrix} 0 & -\tfrac12 \end{bmatrix}$, and
>
> $\displaystyle P_2 = \begin{bmatrix} 1 & 1 \\ 1 & 2 \end{bmatrix} - \begin{bmatrix} 0 & 0 \\ 0 & \tfrac12 \end{bmatrix} + I = \begin{bmatrix} 2 & 1 \\ 1 & \tfrac52 \end{bmatrix}$.
>
> Step $t = 1$ gives $P_1 = \begin{bmatrix} 19/7 & 2 \\ 2 & 4 \end{bmatrix}$ and $K_1 = \begin{bmatrix} -2/7 & -1 \end{bmatrix}$ (Exercise 19.2 asks you to derive them). Step $t = 0$ gives $K_0 = \begin{bmatrix} -0.4 & -1.2 \end{bmatrix}$ and $P_0 = \tfrac{1}{35}\begin{bmatrix} 102 & 81 \\ 81 & 158 \end{bmatrix}$.
>
> From the state $z = (1, -0.5)$ the optimal total cost over the three steps is $z^{\mathsf T} P_0 z = (102 - 81 + 158/4)/35 = 121/70 = 1.7286$, and the first input is $K_0 z = -0.4 + 0.6 = 0.2$.

### Why this is only part of the story

LQR is beautiful but cannot represent a limit like "the valve opens at most 50 percent" or "the stock never exceeds the shelf". Once $\mathcal{U}$ or $\mathcal{X}$ is a proper subset, $V$ is no longer quadratic and has no closed form. The remaining sections show how to keep the power of feedback while keeping constraints.

## 19.6 Finite-horizon approximation

### The approximation

An infinite sum cannot be fed to a solver. The lecture's first approximation truncates the sum at a horizon $T$ and forces the state to rest at the end:

$$
\begin{aligned}
\text{minimize}\quad & \sum_{t=0}^{T-1} \ell\big(x(t), u(t)\big) \\
\text{subject to}\quad & u(t) \in \mathcal{U},\ x(t) \in \mathcal{X}, \quad x(t+1) = Ax(t) + Bu(t), \quad x(0) = z,\ x(T) = 0 .
\end{aligned}
$$

We then apply $u(0), \ldots, u(T-1)$, followed by $0, 0, \ldots$ forever. Since $x(T) = 0$ and $\ell(0,0) = 0$ nothing is charged after $T$, so the infinite-horizon cost of this input sequence equals the finite sum. It is a finite-dimensional convex problem with about $T(n + m)$ variables, and it gives a *suboptimal* input for the original problem: any plan that reaches zero at time $T$ is a feasible input for the infinite problem, hence its cost is at least $V(z)$.

Write $V_{\mathrm{fha}}(z)$ for the optimal value of this finite-horizon problem. Two things happen as $T$ grows. The problem may be *infeasible* for small $T$ (the state cannot be driven to zero in so few steps), and once it is feasible, $V_{\mathrm{fha}}(z)$ can never increase with $T$, because a feasible plan for horizon $T$ followed by one extra zero input is a feasible plan for horizon $T+1$ with the same cost. In the examples below it approaches $V(z)$, since a longer horizon allows a gentler plan; that it always converges to $V(z)$ is not claimed by the lecture and is not true without further conditions.

> **Worked example 19.4: cost versus horizon, by hand**
>
> Running example, no constraints, $z = 1$. The terminal condition $x(T) = 0$ means $\sum_{t<T} u(t) = -1$.
>
> $T = 1$: the only choice is $u(0) = -1$. Cost: $x(0)^2 + u(0)^2 = 1 + 1 = 2$.
>
> $T = 2$: write $u(0) = a$, so $x(1) = 1 + a$ and $u(1) = -(1 + a)$. Cost $= 1 + a^2 + (1+a)^2 + (1+a)^2 = 1 + a^2 + 2(1+a)^2$. The derivative $2a + 4(1+a) = 0$ gives $a = -2/3$. Cost $= 1 + 4/9 + 2/9 = 5/3 = 1.6667$.
>
> Continuing the same computation for $T = 3$ and $T = 4$ (verified numerically) gives the costs $13/8 = 1.625$ and $34/21 = 1.6190$. Compare $V(1) = 1.618034$:
>
> | horizon $T$ | $V_{\mathrm{fha}}(1)$ | excess over $V(1)$ |
> |---|---|---|
> | 1 | 2.0000 | 0.3820 |
> | 2 | 1.6667 | 0.0486 |
> | 3 | 1.6250 | 0.0070 |
> | 4 | 1.6190 | 0.0010 |
>
> The excess shrinks by a factor of about 7 per extra step. Even $T = 4$ is within 0.1 percent of optimal. The costs are ratios of Fibonacci numbers, $2/1, 5/3, 13/8, 34/21, 89/55, \ldots$, which approach the golden ratio $1.618034$; we noticed this pattern numerically and do not need it below.

With a constraint the picture changes. Add $|u(t)| \le 0.3$ to the running example. Reaching zero from $z = 1$ needs $\sum u = -1$, which is impossible in fewer than $\lceil 1/0.3 \rceil = 4$ steps. So for $T \le 3$ the finite-horizon problem is infeasible. The lecture's random $3$-state example shows exactly this: its finite-horizon problem is infeasible for $T \le 9$ and then settles towards $V(z) = 8.83$ as $T$ grows. (That example uses random $A$ and $B$ that the slides do not list, so we cannot reproduce its numbers; our scalar example shows the same shape.) For $T \ge 4$ our constrained example has $V_{\mathrm{fha}}(1) = 1.93667,\ 1.93000,\ 1.92905,\ 1.92889$ for $T = 4, 5, 6, 8$, and stays at $1.92889$ beyond.

<!-- visual:f19-2 -->

The figure plots $V_{\mathrm{fha}}$ against $T$ for both versions of the example. In the unconstrained curve the cost falls from $2$ to the dashed line $V(z)$. In the constrained curve there is no point at all for $T \le 3$: the horizon is simply too short, and a solver would report infeasibility. Notice that the constrained curve levels off at a *higher* value, because limited effort makes control more expensive.

> **Warning: a terminal constraint can make the problem infeasible**
>
> Forcing $x(T) = 0$ asks the controller to finish in exactly $T$ steps. If $z$ is too far from zero for the input limits, there is no feasible plan. Section 19.8 describes the standard remedies (terminal cost instead of a terminal constraint, or penalties instead of hard constraints).

## 19.7 Model predictive control

### Plan, act once, plan again

The finite-horizon plan of Section 19.6 is computed once, at time zero, and then followed blindly. In practice nothing is exactly as modelled, and even in a perfect model the plan was computed with a short horizon that ignores what happens after $T$. **Model predictive control (MPC)** repairs both weaknesses with one idea: at *every* time step, re-solve a planning problem starting from the state you actually have, carry out only the first move, and then plan again.

At time $t$, with the measured state $x(t)$, solve

$$
\begin{aligned}
\text{minimize}\quad & \sum_{\tau=t}^{t+T-1} \ell\big(x(\tau), u(\tau)\big) \\
\text{subject to}\quad & u(\tau) \in \mathcal{U},\ x(\tau) \in \mathcal{X}, \quad x(\tau+1) = Ax(\tau) + Bu(\tau), \quad x(t+T) = 0,
\end{aligned}
$$

with variables $x(t+1), \ldots, x(t+T)$ and $u(t), \ldots, u(t+T-1)$ and data $x(t), A, B, \ell, \mathcal{X}, \mathcal{U}$. (The lecture sums up to $\tau = t + T$; since the plan has come to rest at $t + T$, the extra stage contributes nothing, and we use the form that matches Section 19.6.) Call the solution $\tilde x(t+1), \ldots, \tilde x(t+T)$ and $\tilde u(t), \ldots, \tilde u(t+T-1)$. We read it as a *plan of action for the next $T$ steps*, but we commit only to its first element:

$$
u(t) = \tilde u(t) .
$$

At time $t + 1$ the state has moved to $x(t+1) = Ax(t) + Bu(t)$, and the whole procedure repeats with the window shifted one step forward. This is why MPC also goes by the names **receding horizon control**, rolling-horizon planning, dynamic matrix control and "dynamic linear programming" (the lecture lists these).

The result is a state-feedback rule $u(t) = \varphi_{\mathrm{mpc}}(x(t))$: the input is a function of the current state alone, because everything else in the planning problem (the model, the constraints, the horizon) is fixed. But $\varphi_{\mathrm{mpc}}$ is *complicated*: it is defined implicitly as the first element of the solution of an optimization problem.

> **Key idea: MPC**
>
> Feedback by repeated open-loop planning. The planner looks $T$ steps ahead, accounts for all constraints, and then throws away everything except its first move. Re-planning from the measured state is what turns an open-loop plan into closed-loop control.

> **Worked example 19.5: MPC on the running example**
>
> Running example without constraints and $T = 2$. From Worked example 19.4 the plan from state $z = 1$ starts with $\tilde u = -\tfrac23$. By scaling it is $-\tfrac23 x$ for any state $x$, because the problem is homogeneous: doubling $x$ doubles the optimal plan. So $\varphi_{\mathrm{mpc}}(x) = -\tfrac23 x$.
>
> Closed loop: $x(t+1) = x - \tfrac23 x = \tfrac13 x$, so $x(t) = 3^{-t}$ from $z = 1$ and the cost is
>
> $\displaystyle J_{\mathrm{mpc}} = \sum_{t=0}^{\infty} \Big(1 + \tfrac49\Big) 9^{-t} = \frac{13/9}{1 - 1/9} = \frac{13}{8} = 1.625$.
>
> Compare: the open-loop finite-horizon cost for $T = 2$ was $5/3 = 1.6667$ and the optimum is $V(1) = 1.6180$. MPC with a two-step window lands closer to the optimum than the two-step plan alone, because it re-plans after every step instead of forcing the state to hit zero at a fixed time.
>
> Doing the same for other horizons gives the table below. Here $k_T$ is the first-step gain, so $u = -k_T x$, and the closed-loop cost is $(1 + k_T^2)/(1 - (1 - k_T)^2)$.
>
> | $T$ | $k_T$ | $J_{\mathrm{mpc}}$ | $V_{\mathrm{fha}}(1)$ |
> |---|---|---|---|
> | 1 | 1 | 2.0000 | 2.0000 |
> | 2 | 2/3 | 1.6250 | 1.6667 |
> | 3 | 5/8 | 1.61818 | 1.6250 |
> | 4 | 13/21 | 1.61804 | 1.6190 |
>
> At $T = 4$ MPC is within $0.00001$ of $V(1) = 1.61803$. In this example the MPC cost with horizon $T$ equals the one-shot finite-horizon cost with horizon $2T - 1$; we observed this numerically for $T \le 4$ and do not claim it for other systems.

### Recursive feasibility and a cost guarantee

Does the re-planning ever run out of options? Assume the model is exact and that $\ell \ge 0$. Suppose the planning problem at time $t$ is feasible with solution $\tilde u(t), \ldots, \tilde u(t+T-1)$ and let $V_T(x)$ denote its optimal value as a function of the state. At time $t+1$ the state is $x(t+1) = \tilde x(t+1)$, and the *shifted plan* $\tilde u(t+1), \ldots, \tilde u(t+T-1), 0$ is feasible: it follows the old plan, whose states and inputs satisfy the constraints, reaches $\tilde x(t+T) = 0$, and the extra input $0 \in \mathcal{U}$ keeps the state at $A \cdot 0 + B \cdot 0 = 0 \in \mathcal{X}$. So feasibility at time $t$ implies feasibility at time $t+1$. The shifted plan costs $V_T(x(t)) - \ell(x(t), u(t))$ (we drop the first stage and add $\ell(0,0) = 0$), and the optimal plan can only do better:

$$
V_T\big(x(t+1)\big) \le V_T\big(x(t)\big) - \ell\big(x(t), u(t)\big) .
$$

Summing from $t = 0$ to $t = M$, the sum of stage costs is at most $V_T(z) - V_T(x(M+1)) \le V_T(z)$, because $V_T \ge 0$. Letting $M \to \infty$:

$$
J_{\mathrm{mpc}} \le V_{\mathrm{fha}}(z) .
$$

This is the dashed-versus-solid ordering in the lecture's "MPC performance versus horizon" plot, and it is consistent with the table above: $1.625 \le 1.6667$ and $1.61818 \le 1.6250$. It only says MPC is at least as good as the one-shot plan, not that it is optimal.

With the constraint $|u| \le 0.3$ on the running example, MPC with $T = 4$ costs $1.92889$, against $1.93667$ for the one-shot plan. For the longer horizons we computed ($T = 5, 6, 8$) MPC still costs $1.92889$, while the one-shot plan approaches that value from above ($1.93000$, $1.92905$, $1.92889$). The constrained optimum is, numerically, to saturate twice and then use LQR: $1 \to 0.7 \to 0.4$ with $u = -0.3$, after which the LQR input $-0.618 \times 0.4 = -0.247$ is within the limit, giving $1 + 0.09 + 0.49 + 0.09 + 1.618034 \times 0.16 = 1.92889$. So here a window of only four steps already gives the constrained optimum to five digits.

<!-- visual:i19-1 -->

The interactive lets you move $z$, the input limit and $T$, and shows the planned trajectory at each time step next to the executed trajectory. Notice two things: the plan at time $t$ and the executed path agree only on the first step, and shrinking $T$ until the planning problem is infeasible produces an explicit message instead of a number.

### Why MPC is popular, and its limits

The lecture notes that MPC is widely used in industries with slow dynamics, such as chemical process plants and supply chains, where there is time to solve an optimization problem between samples, and that it "typically works very well in practice, even with short $T$". It also notes that under some conditions one can give performance guarantees (the argument above is the simplest example). The price is computation: an optimization problem must be solved at *every* time step, which is the motivation for Sections 19.9 and 19.10.

## 19.8 Variations on MPC

The lecture lists several modifications of the basic scheme, each fixing a specific weakness.

**A final state cost.** Replace the terminal constraint $x(t+T) = 0$ by a penalty $\hat V(x(t+T))$ added to the objective. If you are lucky or clever enough to take $\hat V = V$ (the true cost-to-go of Section 19.4), MPC gives the *optimal* input. The reason is the Bellman equation: with $T = 1$ the planning problem is $\min_w \{\ell(x, w) + V(Ax + Bw)\}$, which is exactly the problem whose solution is $u^\star$. Longer horizons add nothing, because $V$ already contains the entire future. In practice $V$ is unknown, and $\hat V$ is a cheap approximation such as the LQR value $z^{\mathsf T} P z$.

> **Worked example 19.6: the right terminal cost makes one step enough**
>
> Running example with $\hat V(x) = P x^2$, where $P = 1.618034$ is the value of Worked example 19.2 (the golden ratio; we write $P$ rather than the usual $\varphi$ because $\varphi$ denotes a policy in this chapter). With $T = 1$ the planning problem at state $x$ is
>
> $\displaystyle \min_w\ \big\{ x^2 + w^2 + P (x + w)^2 \big\}$,
>
> whose minimizer solves $2w + 2P(x + w) = 0$, i.e. $w = -\frac{P}{1 + P}\,x = -0.618034\,x$. This equals the LQR feedback $Kx$. Without constraints, a single-step MPC with the exact terminal cost therefore reproduces the optimal infinite-horizon controller, and its cost from $z = 1$ is $1.618034$ (compare $1.625$ for the two-step terminal-constraint MPC).

**Penalties instead of hard constraints.** A planning problem can become infeasible: the state may be disturbed into a region from which the constraints cannot be satisfied in $T$ steps. Replacing each state constraint $g(x) \le 0$, and the terminal constraint $x(t+T) = 0$, by penalties such as $\lambda \max\{g(x), 0\}$ and $\lambda \|x(t+T)\|_1$ makes the planning problem feasible for every $x(t)$ (the input limits may stay hard, since any choice of inputs in $\mathcal{U}$ is then feasible), and the controller degrades gracefully by violating a constraint a little if it must.

**Re-planning every $K$ steps.** If solving the optimization is too slow to repeat every step, solve it every $K > 1$ steps and apply the first $K$ moves of the plan before re-planning. (Here, and in Exercise 19.16, $K$ is an integer, not the feedback gain of Section 19.5; we keep the lecture's letter.) This trades some feedback for computation.

**Variations of the control problem itself.** The slides also list time-varying costs, dynamics and constraints (for example a discounted cost, convergence to a nonzero desired state, or tracking a time-varying target), coupled constraints $(x(t), u(t)) \in \mathcal{P}$ as in the supply-chain problem of Section 19.11, and slew-rate constraints such as $\|u(t+1) - u(t)\|_\infty \le \Delta u_{\max}$. All of these remain convex and fit the same MPC loop. Section 19.12 treats tracking, and Sections 19.13 to 19.15 treat the case where the future is uncertain.

## 19.9 Explicit MPC

### The idea

The feedback rule $\varphi_{\mathrm{mpc}}$ is defined by an optimization, but it is only a *function of the state*. When the stage cost $\ell$ is quadratic and $\mathcal{X}$ and $\mathcal{U}$ are polyhedra (sets described by finitely many linear inequalities), the planning problem is a quadratic program (QP) whose data depend on the current state $x(t)$ only affinely. After eliminating the states with the dynamics (and, if the objective has a term linear in $x(t)$, a change of input variables), $x(t)$ enters only the right-hand side of the inequality constraints. The lecture states the key fact: the solution of such a QP is piecewise affine in the right-hand sides of the constraints. (Precisely, this holds when the QP is strictly convex in the inputs, which is the case for example if $R \succ 0$, so that the solution is unique.) Hence

$$
\varphi_{\mathrm{mpc}}(z) = K_j z + g_j \quad \text{for } z \in R_j,
$$

where $R_1, \ldots, R_N$ is a polyhedral partition of $\mathcal{X}$ (the lecture's phrasing; strictly, of the polyhedral set of states in $\mathcal{X}$ from which the planning problem is feasible). The matrices $K_j$, vectors $g_j$ and regions $R_j$ can be computed *off-line*, once. The on-line controller then only finds the region that contains $x(t)$ and evaluates one affine function: **explicit MPC**.

> **Worked example 19.7: explicit MPC in one dimension**
>
> Take the single-step MPC of Worked example 19.6 and add the input limit $|u| \le 0.5$. For fixed $x$ the objective $x^2 + w^2 + P(x+w)^2$ is a strictly convex quadratic in the scalar $w$ with unconstrained minimizer $w_0 = -0.618034\,x$. A one-dimensional convex quadratic restricted to an interval is minimized at the point of the interval closest to $w_0$, which is $w_0$ clipped to $[-0.5, 0.5]$. Therefore
>
> $\displaystyle \varphi_{\mathrm{mpc}}(x) = \begin{cases} -0.5 & x \ge 0.809017 \\ -0.618034\,x & |x| \le 0.809017 \\ +0.5 & x \le -0.809017 \end{cases}$
>
> with breakpoints $\pm 0.5 / 0.618034 = \pm 0.809017$. There are $N = 3$ regions, $K_j \in \{0, -0.618034, 0\}$ and $g_j \in \{-0.5, 0, 0.5\}$. At $x = 0.4$ the formula gives $u = -0.2472$; at $x = 1$ it gives $u = -0.5$ (saturated), and the next state is $0.5$, where $u = -0.309$.

<!-- visual:f19-3 -->

The figure plots $\varphi_{\mathrm{mpc}}$ against $x$. Look for the flat pieces: they are the regions where the input limit is active, and the slanted piece in the middle is ordinary LQR feedback. Explicit MPC is "LQR inside, saturation outside" in this one-dimensional case; in higher dimensions the pieces are polyhedra that fit together like a mosaic.

### When it works and when it does not

Explicit MPC can work well for very small $n$, $m$ and $T$. The number of regions $N$ grows *exponentially* in $n$, $m$ and $T$ (the lecture's statement), so storage explodes and finding the region containing $x(t)$ can be slower than just solving the QP. The lecture mentions simplification methods that reduce the number of regions while still giving good control. For larger problems the alternative is to make the on-line optimization itself fast.

## 19.10 MPC problem structure and fast MPC

### Where the structure comes from

Each planning problem has $T(n+m)$ variables, but they are tied together only through the one-step dynamics $x(\tau+1) = Ax(\tau) + Bu(\tau)$, and each stage cost and each constraint involves only one time step. Order the variables by time as $(u(t), x(t+1), u(t+1), x(t+2), \ldots)$. Then:

- the Hessian of the objective (and of the barrier terms in an interior-point method, Chapter 11) is **block diagonal**, because $\ell$ and the constraint sets are separable across time,
- the equality constraint matrix (the dynamics) is **block banded**, because each equation links only neighbouring time steps (the lecture points to Convex Optimization, section 10.3.4).

An interior-point method needs, at each iteration, a Newton step, which means solving a linear system with this structure. Using block elimination, the system reduces to a **Schur complement** that is block tridiagonal with $n \times n$ blocks, and it can be solved in a number of operations proportional to $T$. The lecture's count is of order $T (n+m)^3$ flops per Newton step. A generic dense solve of a system of dimension $N_{\mathrm{kkt}} = T(2n + m)$ (variables plus one multiplier per state equation) costs of order $N_{\mathrm{kkt}}^3$.

<!-- visual:f19-4 -->

> **Worked example 19.8: dense versus structured**
>
> Take $n = 10$, $m = 3$, $T = 30$. The dense system has dimension $T(2n + m) = 30 \times 23 = 690$, so $690^3 = 328{,}509{,}000$ (units of multiply-adds up to constants). The structured count is $T(n + m)^3 = 30 \times 13^3 = 65{,}910$. The ratio is $328{,}509{,}000 / 65{,}910 \approx 4{,}984$. Even though constants differ between the two methods, a factor of thousands explains why exploiting the structure is not optional.

### A connection to dynamic programming

For the *unconstrained* quadratic problem the structured solve is exactly the Riccati recursion of Section 19.5: the backward sweep computes $P_t$ and $K_t$ (this is the block elimination) and a forward sweep recovers the states. Each backward step costs of order $n^3$, again proportional to $T$. Constraints are handled by the interior-point loop, each iteration of which solves a problem of this same form.

### Fast MPC

The lecture suggests two further speed-ups: fix the barrier parameter and use a warm start from the previous plan (the new plan is close to the old one, shifted by one step), and sharply limit the total number of Newton steps, accepting an approximate solution of each planning problem. The result is a controller that solves a rough version of the problem every time, which suffices because the next sample brings another chance to correct. The lecture reports results for a simple C implementation, which we reproduce, adding the speed-up and rate columns that we computed. The QP sizes are copied unchanged from the slide; its variable counts equal $T(n+m-1)$ rather than the $T(n+m)$ of our formulation, a difference of counting convention that the slide does not explain:

| $n$ | $m$ | $T$ | QP variables | QP constraints | fast MPC (ms) | SDPT3 (ms) | speed-up | fast MPC rate |
|---|---|---|---|---|---|---|---|---|
| 4 | 2 | 10 | 50 | 160 | 0.3 | 150 | 500 | 3.3 kHz |
| 10 | 3 | 30 | 360 | 1080 | 4.0 | 1400 | 350 | 250 Hz |
| 16 | 4 | 30 | 570 | 1680 | 7.7 | 2600 | 338 | 130 Hz |
| 30 | 8 | 30 | 1110 | 3180 | 23.4 | 3400 | 145 | 43 Hz |

Read the table as the lecture does: "can run MPC at kilohertz rates", for small problems. The speed-up over a general-purpose solver (SDPT3) is more than two orders of magnitude, and it shrinks as the problem grows. We have not been given the details of the machine or code, so the absolute timings should not be extrapolated to other hardware.

## 19.11 Supply-chain management

### The model

A supply chain is a natural MPC problem: slow dynamics, hard physical limits, and costs that add up over time. The lecture models it as follows. There are $n$ **nodes** (warehouses or buffers) and $m$ unidirectional **links** between nodes and the outside world. The state $x_i(t)$ is the amount of a commodity at node $i$ in period $t$ and the input $u_j(t)$ is the amount shipped along link $j$ in that period. Two $n \times m$ **incidence matrices** record the topology:

$$
A^{\mathrm{in}}_{ij} = \begin{cases} 1 & \text{link } j \text{ enters node } i \\ 0 & \text{otherwise} \end{cases}, \qquad
A^{\mathrm{out}}_{ij} = \begin{cases} 1 & \text{link } j \text{ exits node } i \\ 0 & \text{otherwise} \end{cases}
$$

and the dynamics are $x(t+1) = x(t) + A^{\mathrm{in}} u(t) - A^{\mathrm{out}} u(t)$: stock at a node rises by what arrives and falls by what leaves. This is our standard form with $A = I$ and $B = A^{\mathrm{in}} - A^{\mathrm{out}}$. The constraints are buffer limits $0 \le x_i(t) \le x_{\max}$, link capacities $0 \le u_j(t) \le u_{\max}$, and $A^{\mathrm{out}} u(t) \preceq x(t)$ (componentwise): you cannot ship out what is not on hand. The objective is $\sum_t \big( S(u(t)) + W(x(t)) \big)$ with a shipping cost $S$ (which may include sales revenue or manufacturing cost, entering with the opposite sign) and a warehousing cost $W$. The constraint $A^{\mathrm{out}}u \preceq x$ involves $x$ and $u$ together, so it is of the coupled form $(x(t), u(t)) \in \mathcal{P}$ mentioned in Section 19.8.

> **Worked example 19.9: one step of a two-node chain**
>
> Let node 1 be supplied from outside by link 1, link 2 move goods from node 1 to node 2, and link 3 sell goods out of node 2 to the outside. Then
>
> $\displaystyle A^{\mathrm{in}} = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \end{bmatrix}, \qquad A^{\mathrm{out}} = \begin{bmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix}$.
>
> With $x(0) = (0.6, 0.2)$ and $u(0) = (0.05, 0.04, 0.03)$ the shipping constraint $A^{\mathrm{out}} u = (0.04, 0.03) \preceq (0.6, 0.2)$ holds, and
>
> $\displaystyle x(1) = (0.6, 0.2) + (0.05, 0.04) - (0.04, 0.03) = (0.61, 0.21)$.
>
> Take $S(u) = u_1 + u_2 - u_3$ (buy, move, minus revenue from the sale) and $W(x) = \sum_i (x_i + x_i^2)$. The stage cost at time $0$ is $S(u(0)) = 0.05 + 0.04 - 0.03 = 0.06$ plus $W(x(0)) = (0.6 + 0.36) + (0.2 + 0.04) = 1.20$, total $1.26$. The warehousing term dominates here, which is why a real MPC planner works to run stocks down without ever violating $A^{\mathrm{out}} u \preceq x$.

### The lecture's numerical example

The lecture's example has $n = 5$ nodes and $m = 9$ links (links 8 and 9 connect to the external world), $x_{\max} = 1$, $u_{\max} = 0.05$, storage cost $W(x) = \sum_i (x_i + x_i^2)$ (the slide's index starts at $0$, which we read as a misprint for $i = 1$), shipping cost $S(u) = u_1 + \cdots + u_7 - (u_8 + u_9)$ (transportation cost minus revenue), and initial stock $x(0) = (1, 0, 0, 1, 1)$. MPC runs with $T = 5$ and a final cost $\hat V(x(t+T)) = 10 \cdot \mathbf{1}^{\mathsf T} x(t+T)$, a price of $10$ per unit still in stock at the end of the window. The reported costs are $V(z) = 68.2$ for the optimal policy and $69.5$ for MPC: MPC is $1.3$ above optimal, which is $1.3/68.2 = 1.9$ percent. A five-step window plus a sensible terminal cost recovers almost all of the benefit of looking infinitely far ahead.

## 19.12 MPC for output tracking

### The problem

Sometimes the goal is not to drive the state to zero but to make an *output* follow a desired signal. The EE364b exercise set (Problem 13.1) considers

$$
x(t+1) = Ax(t) + Bu(t), \qquad y(t) = Cx(t), \qquad x(0) = 0,
$$

with output $y(t) \in \mathbf{R}^p$, and asks for the input sequence minimizing the tracking cost $J = \sum_{t=1}^{T} \|y(t) - y_{\mathrm{des}}(t)\|_2^2$ subject to $\|u(t)\|_\infty \le U_{\max}$. The instance has $n = 3$, $m = p = 1$:

$$
A = \begin{bmatrix} 1 & 1 & 0 \\ 0 & 1 & 1 \\ 0 & 0 & 1 \end{bmatrix}, \quad B = \begin{bmatrix} 0 \\ 0.5 \\ 1 \end{bmatrix}, \quad C = \begin{bmatrix} -1 & 0 & 1 \end{bmatrix}, \quad T = 100, \quad U_{\max} = 0.1,
$$

and the desired output is $0$ for $t < 30$, $10$ for $30 \le t < 70$ and $0$ for $t \ge 70$: a rectangular pulse.

### Condensing the dynamics

Because $x(0) = 0$ and the dynamics are linear, the output is a linear function of the inputs. Unrolling the recursion, $x(t) = \sum_{s=0}^{t-1} A^{t-1-s} B u(s)$, so

$$
y(t) = \sum_{s=0}^{t-1} h(t - 1 - s)\, u(s), \qquad h(k) = C A^{k} B .
$$

The numbers $h(k)$ are the **Markov parameters** (the output response to a single unit input $k+1$ steps earlier). For this instance: $h(0) = CB = 1$, $h(1) = CAB = 0.5$, $h(2) = CA^2 B = -1$, $h(3) = -3.5$, $h(4) = -7$, $h(5) = -11.5$. Check $h(1)$ by hand: $AB = (0.5, 1.5, 1)$, then $C(AB) = -0.5 + 1 = 0.5$. Stacking $y = (y(1), \ldots, y(T))$ and $u = (u(0), \ldots, u(T-1))$ gives $y = Gu$ with $G$ lower triangular and Toeplitz (constant along diagonals), with diagonal entries $h(0) = 1$, so $G$ is invertible. The tracking problem becomes the *box-constrained least-squares problem*

$$
\text{minimize}\ \|Gu - y_{\mathrm{des}}\|_2^2 \quad \text{subject to}\ \|u\|_\infty \le U_{\max},
$$

a convex QP. Since $G$ is invertible, without the input limit the problem would have the exact solution $u = G^{-1} y_{\mathrm{des}}$ and $J = 0$. Computing it (in exact rational arithmetic, because floating point is unreliable here) shows the trouble: the exact tracking input is astronomically large, of order $10^{25}$ at its peak, and it grows by a factor of about $2.28$ per step after the pulse starts (the exact values of $u(29), \ldots, u(33)$ are $10, 5, 17.5, 41.25, 94.375$). The reason is that the transfer function of this plant, $C(zI - A)^{-1}B = (2z^2 - 5z + 1)/(2(z-1)^3)$, has a zero at $z = (5 + \sqrt{17})/4 = 2.28$ outside the unit circle; inverting the plant turns that zero into an unstable mode. Exact tracking is impossible in practice, the limit $0.1$ binds heavily, and the question becomes how well one can track.

### Optimal input and rolling look-ahead

Solving the box-constrained problem numerically gives the optimal cost $J^\star = 112.478$, with the input at its bound at 35 of the 100 time steps. Now compare the MPC-like method of the exercise: at time $t$, choose $u(t), \ldots, u(t+N-1)$ to minimize $\sum_{\tau=t+1}^{t+N} \|y(\tau) - y_{\mathrm{des}}(\tau)\|_2^2$ subject to the dynamics from the current state $x(t)$ and the input limit, apply $u(t)$, and repeat. We read the window as truncated at $T = 100$ near the end. The integer $N$ is the **look-ahead**, the amount of the future desired signal that the controller may see.

| look-ahead $N$ | cost $J$ | ratio $J / J^\star$ |
|---|---|---|
| 4 | $1.84 \times 10^{6}$ | 16386 |
| 8 | 365.13 | 3.246 |
| 10 | 131.66 | 1.171 |
| 12 | 119.52 | 1.063 |
| 20 | 112.485 | 1.00006 |

The rows $N = 4$ and $N = 20$ are our additions to the three values the exercise asks for. The pattern is informative. The plant has a chain of three integrators, so to make the output rise to $10$ with an input never above $0.1$, the controller must start building up the state *many steps* before the pulse begins. The optimal input first leaves zero at $t = 15$, fifteen steps before the pulse. With $N = 8$ the controller starts too late and the output overshoots the target $10$ to a peak of $14.0$ and undershoots to $-4.0$ afterwards; with $N = 10$ the peak is $11.5$ and with $N = 12$ it is $10.8$, against $10.65$ for the optimal input (even the optimum does not follow the sharp edges of the pulse: it peaks at $10.65$ near $t = 64$ and dips to $-0.65$ at $t = 24$, before the pulse, while it builds up state with a bounded input). By $N = 12$ the controller is within 6.3 percent of the best possible cost; by $N = 20$ it is indistinguishable from the optimum. With $N = 4$ the look-ahead is so short that the closed loop is badly behaved. The look-ahead needed is set by how long the plant takes to turn input into output and by the input limit, not by an abstract rule.

<!-- visual:f19-5 -->

The figure shows $y(t)$ for the optimal input and for $N = 8, 10, 12$ against the pulse. Notice where each curve starts to rise relative to $t = 30$: the optimal input begins long before the pulse, and the shorter the look-ahead, the later (and more violently) the output reacts.

## 19.13 Stochastic control: when the future is not known

### The real problem

Everything so far assumed that the model was exact: given the state and the input, the next state is certain. A real plant is pushed by disturbances (demand you did not forecast, wind gusts, measurement noise). The lecture on stochastic MPC models this with a random **process noise** $w_t$:

$$
x_{t+1} = A x_t + B u_t + w_t, \qquad t = 0, \ldots, T-1,
$$

where $x_t \in \mathbf{R}^n$ is the state, $u_t \in \mathbf{R}^m$ the input and $w_t$ the process noise (or exogenous input). In this part of the chapter we write the time index as a subscript, as the lecture does, and the horizon $T$ is finite. The initial state $x_0$ and the noises $w_0, \ldots, w_{T-1}$ together form a random vector, so the cost is random, and we minimize its **expectation** $\mathbf{E}$ (the average over all outcomes).

### Causal state feedback and recourse

Let $X_t = (x_0, \ldots, x_t)$ be the state history up to time $t$. The input at time $t$ may use what has been observed so far but not the future, which is a **causal state-feedback** rule

$$
u_t = \varphi_t(X_t) = \psi_t(x_0, w_0, \ldots, w_{t-1}), \qquad t = 0, \ldots, T-1,
$$

where $\varphi_t$ is called the **control policy** at time $t$. The two forms are equivalent because, given $x_0$, the dynamics and the policies, the history $X_t$ and the noises $w_0, \ldots, w_{t-1}$ determine each other: $w_s = x_{s+1} - Ax_s - Bu_s$ with $u_s = \varphi_s(X_s)$, and conversely the noises generate the states step by step. The stochastic finite-horizon problem is

$$
\text{minimize}\quad J = \mathbf{E}\Big( \sum_{t=0}^{T-1} \ell_t(x_t, u_t) + \ell_T(x_T) \Big) \qquad \text{subject to}\quad u_t \in \mathcal{U}_t,\ t = 0, \ldots, T-1,
$$

with convex stage costs $\ell_t$, a convex terminal cost $\ell_T$ and convex input constraint sets $\mathcal{U}_t$; the variables are the policies $\varphi_0, \ldots, \varphi_{T-1}$.

There are two things to notice. First, **the variables are functions**, so the problem is infinite-dimensional; one can restrict the policies to a finite-dimensional family (the lecture suggests affine policies $\varphi_t$) to get something computable. Second, the key idea is **recourse** (also called feedback or closed-loop control): the input can change in response to the states actually observed. Compare the standard open-loop problem, where you commit to $u_0, \ldots, u_{T-1}$ ahead of time. In general, evaluating $J$ for a given set of policies requires Monte Carlo simulation: draw many random samples of $(x_0, w_0, \ldots, w_{T-1})$, run the closed loop for each and average the costs.

> **Key idea: recourse**
>
> With uncertainty, the unknown is not a sequence of inputs but a *rule* that maps what you have seen to what you do. A good rule can correct yesterday's surprises; a fixed list of inputs cannot.

## 19.14 Stochastic dynamic programming and linear quadratic stochastic control

### The Bellman recursion

Let $V_t(X_t)$ be the optimal value of the objective from time $t$ on, given the history $X_t$. At the end, $V_T(X_T) = \ell_T(x_T)$, and $J^\star = \mathbf{E}\, V_0(x_0)$. Going backwards, for $t = T-1, \ldots, 0$,

$$
V_t(X_t) = \inf_{v \in \mathcal{U}_t} \Big\{ \ell_t(x_t, v) + \mathbf{E}\big( V_{t+1}\big((X_t,\ A x_t + B v + w_t)\big) \,\big|\, X_t \big) \Big\}.
$$

The expression $\mathbf{E}(\cdot \mid X_t)$ is the conditional expectation given everything observed up to $t$. The formula says: choose $v$ to minimize the current cost plus the *average* of the cost-to-go at the random next state. The minimizing $v$ gives the optimal policy $\varphi_t^\star(X_t)$, which is causal state feedback by construction. The lecture adds that all $V_t$ are convex. That is true in the independent-noise case below, but it needs care in general: if the conditional distribution of $w_t$ depends nonlinearly on $X_t$, convexity can fail. (Example: $T = 1$, $A = B = 1$, $\ell_0 = x^2 + u^2$, $\ell_1 = x^2$ and $w_0 = -x_0 + 3\sin x_0$, a legitimate random vector $(x_0, w_0)$; minimizing over $v$ gives $V_0(x_0) = x_0^2 + 4.5 \sin^2 x_0$, whose second derivative $2 + 9\cos 2x_0$ is negative at $x_0 = \pi/2$.)

### Independent noise

If $x_0, w_0, \ldots, w_{T-1}$ are independent, the past tells you nothing about the future noise, so $V_t$ depends on the current state $x_t$ alone and the recursion simplifies to

$$
V_t(x_t) = \inf_{v \in \mathcal{U}_t} \big\{ \ell_t(x_t, v) + \mathbf{E}\, V_{t+1}(A x_t + B v + w_t) \big\}, \qquad V_T = \ell_T,
$$

with the optimal policy a function of the current state only: $\varphi_t^\star(x_t) = \operatorname{argmin}_{v \in \mathcal{U}_t} \{\ell_t(x_t, v) + \mathbf{E}\, V_{t+1}(A x_t + B v + w_t)\}$.

Here every $V_t$ is convex, by backward induction. $V_T = \ell_T$ is convex. If $V_{t+1}$ is convex, then for each fixed noise value $w$ the function $(x, v) \mapsto V_{t+1}(Ax + Bv + w)$ is convex (a convex function of an affine map), so its average over $w$ is convex; adding $\ell_t(x, v)$ keeps joint convexity in $(x, v)$, and minimizing a jointly convex function over $v$ in the convex set $\mathcal{U}_t$ leaves a convex function of $x$, exactly as in the proof of Theorem 19.1.

### Linear quadratic stochastic control

The one case solved in closed form is the stochastic cousin of LQR: $\mathcal{U}_t = \mathbf{R}^m$, independent $x_0, w_0, \ldots, w_{T-1}$ with zero means $\mathbf{E}\,x_0 = 0$, $\mathbf{E}\,w_t = 0$ and covariances $\mathbf{E}\,x_0 x_0^{\mathsf T} = \Sigma$, $\mathbf{E}\,w_t w_t^{\mathsf T} = W_t$, and quadratic costs $\ell_t(x, u) = x^{\mathsf T} Q_t x + u^{\mathsf T} R_t u$ with $Q_t \succeq 0$, $R_t \succ 0$ and $\ell_T(x) = x^{\mathsf T} Q_T x$.

Claim: $V_t(x) = x^{\mathsf T} P_t x + q_t$ with $P_t \succeq 0$. We argue by backward induction. It is true at $t = T$ with $P_T = Q_T \succeq 0$, $q_T = 0$. Suppose it holds at $t+1$. For a deterministic vector $a$ and a zero-mean random vector $w_t$ with covariance $W_t$ independent of $a$,

$$
\mathbf{E}\big[(a + w_t)^{\mathsf T} P_{t+1} (a + w_t)\big] = a^{\mathsf T} P_{t+1} a + 2 a^{\mathsf T} P_{t+1}\, \mathbf{E}\, w_t + \mathbf{E}\big[w_t^{\mathsf T} P_{t+1} w_t\big] = a^{\mathsf T} P_{t+1} a + \operatorname{Tr}(W_t P_{t+1}),
$$

where the middle term vanishes because $\mathbf{E}\, w_t = 0$ and the last equality uses $w^{\mathsf T} P w = \operatorname{Tr}(P\, w w^{\mathsf T})$ and linearity of expectation and trace. With $a = Az + Bv$ the inner minimization over $v$ becomes the deterministic LQR minimization of Section 19.5 with $P = P_{t+1}$, plus the constant $q_{t+1} + \operatorname{Tr}(W_t P_{t+1})$; it has a unique minimizer because $B^{\mathsf T} P_{t+1} B + R_t \succ 0$. The minimum value $z^{\mathsf T} P_t z$ is a minimum of non-negative quadratics, so $P_t \succeq 0$ and the induction continues. Therefore

$$
P_t = Q_t + A^{\mathsf T} P_{t+1} A - A^{\mathsf T} P_{t+1} B (B^{\mathsf T} P_{t+1} B + R_t)^{-1} B^{\mathsf T} P_{t+1} A, \qquad q_t = q_{t+1} + \operatorname{Tr}(W_t P_{t+1}),
$$

and the optimal policy is **linear state feedback**

$$
\varphi_t^\star(x_t) = K_t x_t, \qquad K_t = -(B^{\mathsf T} P_{t+1} B + R_t)^{-1} B^{\mathsf T} P_{t+1} A .
$$

The lecture points out the surprising feature: $K_t$ does *not* depend on $\Sigma$ or on $W_0, \ldots, W_{T-1}$. The noise raises the cost, through the constants $q_t$, but does not change the best action. The optimal cost is

$$
J^\star = \mathbf{E}\, V_0(x_0) = \operatorname{Tr}(\Sigma P_0) + q_0 = \operatorname{Tr}(\Sigma P_0) + \sum_{t=0}^{T-1} \operatorname{Tr}(W_t P_{t+1}).
$$

> **Worked example 19.10: scalar linear quadratic stochastic control**
>
> Let $A = B = Q_t = R_t = Q_T = 1$, $T = 3$, $\Sigma = 1$ and $W_t = 0.25$ (noise variance; standard deviation $0.5$). The recursion for $P_t$ is $P_t = 1 + P_{t+1} - P_{t+1}^2/(1 + P_{t+1})$.
>
> Backward: $P_3 = 1$; $P_2 = 1 + 1 - 1/2 = 1.5$; $P_1 = 1 + 1.5 - 2.25/2.5 = 1.6$; $P_0 = 1 + 1.6 - 2.56/2.6 = 21/13 = 1.61538$. The constants are $q_3 = 0$, $q_2 = 0 + 0.25 \times 1 = 0.25$, $q_1 = 0.25 + 0.25 \times 1.5 = 0.625$, $q_0 = 0.625 + 0.25 \times 1.6 = 1.025$.
>
> The gains are $K_2 = -P_3/(1 + P_3) = -0.5$, $K_1 = -1.5/2.5 = -0.6$, $K_0 = -1.6/2.6 = -0.61538$. The optimal cost is $J^\star = P_0 \Sigma + q_0 = 1.61538 + 1.025 = 2.64038$. If the noise variance is doubled to $0.5$, the gains stay exactly the same and $J^\star$ rises to $1.61538 + 2 \times 1.025 = 3.66538$, because $q_0$ is proportional to the noise variance.
>
> A Monte Carlo check (20000 simulated runs with the policy $K_t$ and a fixed random seed) gives an average cost within three standard errors of $2.640$; the verification script of this chapter performs it.

<!-- visual:i19-2 -->

The interactive recomputes $P_t$, $q_t$, $K_t$ and $J^\star$ as you change the system or the noise. Try raising the noise variance: the gains do not move and $J^\star$ grows linearly. Then raise $A$ above one (an unstable plant) and watch the gains and cost grow.

## 19.15 Certainty-equivalent model predictive control

### The practical shortcut

Stochastic dynamic programming is rarely tractable once input constraints, non-quadratic costs or a high-dimensional state enter. The lecture's workaround is the stochastic version of MPC. At every time $t$ we *pretend the future noise is known*, replacing it with a forecast, and solve a deterministic problem:

$$
\begin{aligned}
\text{minimize}\quad & \sum_{\tau=t}^{T-1} \ell_\tau(x_\tau, u_\tau) + \ell_T(x_T) \\
\text{subject to}\quad & u_\tau \in \mathcal{U}_\tau, \quad x_{\tau+1} = A x_\tau + B u_\tau + \hat w_{\tau|t}, \quad \tau = t, \ldots, T-1,
\end{aligned}
$$

with variables $x_{t+1}, \ldots, x_T$ and $u_t, \ldots, u_{T-1}$ and data $x_t$ and the predictions $\hat w_{t|t}, \ldots, \hat w_{T-1|t}$. The notation $\hat w_{\tau|t}$ means "the prediction of $w_\tau$ made using what we know at time $t$"; a natural choice is the conditional expectation $\mathbf{E}(w_\tau \mid X_t)$. We solve it, call the solution $\tilde x_{t+1}, \ldots, \tilde x_T, \tilde u_t, \ldots, \tilde u_{T-1}$, and use

$$
\varphi_{\mathrm{mpc}}(X_t) = \tilde u_t .
$$

It is a function of the history $X_t$ because the forecasts depend on it. Compared with Section 19.7 two things changed: the horizon now runs to the *fixed end* $T$ (shrinking as $t$ advances) instead of a sliding window, and the dynamics contain the forecast noise.

> **Warning: the approximations behind certainty equivalence**
>
> The lecture calls the method "based on (bad) approximations": future disturbances are assumed to be exactly as predicted, so there is no future uncertainty, and in the future no recourse is available (the plan treats later inputs as fixed numbers, not as responses to later surprises). It adds that the method is widely used, for example in revenue management, "yet, often works very well". The reason it can work is that re-planning at every step restores the recourse that each individual plan ignores.

### When certainty equivalence is exactly right

> **Theorem 19.2 (certainty equivalence in the linear quadratic case)**
>
> In the setting of Section 19.14 (independent zero-mean noise, no input constraints, quadratic costs), the certainty-equivalent MPC with forecasts $\hat w_{\tau|t} = 0$ applies exactly the optimal feedback: $\tilde u_t = K_t x_t$.

**Proof.** With $\hat w = 0$ the planning problem at time $t$ is a *deterministic* finite-horizon LQR problem from state $x_t$ over the steps $t, \ldots, T-1$ with terminal cost $x_T^{\mathsf T} Q_T x_T$. Its dynamic-programming solution is the same backward recursion for $P_\tau$ as in Section 19.14, but without the constants $q_\tau$ (there is no noise term), and it begins with $\tilde u_t = K_t x_t$ with $K_t$ built from $P_{t+1}$ exactly as above. The optimal stochastic policy has the same $K_t$. $\blacksquare$

The theorem explains why the lecture's remark that $K_t$ does not depend on the noise statistics matters: a controller that ignores the noise entirely is, in the LQ case, optimal. A numerical check is in Exercise 19.12. Once input constraints $u_t \in \mathcal{U}_t$ appear, the equality fails in general, because bounded inputs make the uncertainty matter (a plan that leaves no room to react to a large disturbance is dangerous). Then CE-MPC is merely a heuristic, and we can only measure how good it is.

### A numerical experiment

The lecture's example has $n = 3$, $m = 2$, $T = 50$ with random $A$ and $B$ (not listed), stage cost $\|x\|_2^2 + \|u\|_2^2$, final cost $\|x\|_2^2$, input constraint $\|u\|_\infty \le 0.5$, and $x_0, w_0, \ldots, w_{T-1}$ i.i.d. $\mathcal{N}(0, 0.25 I)$. It compares three costs ($J^{\mathrm{mpc}}$ is marked "via Monte Carlo" on the slide, which does not say how many runs were used):

- $J^{\mathrm{mpc}} = 224.7$, certainty-equivalent MPC with the constraint,
- $J^{\mathrm{sat}} = 271.5$, the optimal LQ policy with its input clipped ("saturated") to the allowed range,
- $J^{\mathrm{relax}} = 141.3$, the optimal cost when the input constraint is *dropped*.

Why is $J^{\mathrm{relax}}$ a bound? Removing the constraint $u_t \in \mathcal{U}_t$ enlarges the set of policies one may choose from, so the minimum over the larger set cannot be larger: $J^\star \ge J^{\mathrm{relax}}$. And the relaxed problem is linear quadratic stochastic control, so $J^{\mathrm{relax}} = \operatorname{Tr}(\Sigma P_0) + \sum_t \operatorname{Tr}(W_t P_{t+1})$ is computed exactly with no simulation. Every policy that respects the constraint, MPC and saturation included, has *expected* cost at least $J^{\mathrm{relax}}$. The bound is about averages: a single lucky run (small initial state, small disturbances) can cost less than $J^{\mathrm{relax}}$. So a reported MPC cost of $224.7$ means the best possible cost is between $141.3$ and $224.7$: MPC is at most $59$ percent above optimal (Exercise 19.13).

The lecture's matrices are random and not reproduced in the slides, so we cannot reproduce its numbers. Here is our own experiment with the same structure ("Beyond the course: author-built illustration"). The plant is an unstable rotation, $A = \begin{bmatrix} 1 & 0.5 \\ -0.5 & 1 \end{bmatrix}$ (eigenvalues of modulus $1.118$), driven through the second state, $B = (0, 1)$, with $Q = I$, $R = 1$, $Q_T = I$, horizon $T = 20$, input limit $|u_t| \le 0.5$, and $x_0 \sim \mathcal{N}(0, I)$, $w_t \sim \mathcal{N}(0, 0.25 I)$, all independent. We simulate $600$ runs from a fixed seed, using the *same* noise samples for every policy, and report:

| quantity | value |
|---|---|
| $J^{\mathrm{relax}}$ (exact, from the Riccati recursion) | 41.81 |
| unconstrained optimal policy, Monte Carlo average | 42.03 |
| $J^{\mathrm{sat}}$, saturated LQ policy | 248.3 |
| $J^{\mathrm{mpc}}$, certainty-equivalent MPC | 206.4 |
| median cost, saturation / MPC | 85.7 / 76.1 |
| largest cost over 600 runs, saturation / MPC | 3214 / 2604 |

Three observations. First, the Monte Carlo average of the unconstrained policy ($42.03$) agrees with the exact bound ($41.81$) within sampling error, which checks the Riccati computation. Second, the constraint is expensive: on average both constrained policies cost roughly five to six times more than the relaxed bound (although about a quarter of the individual runs, the easy ones, cost less than $41.81$), because with an unstable plant a bounded input sometimes cannot catch up with a large disturbance. Third, CE-MPC beats the saturated LQ policy, $206.4$ against $248.3$; the paired difference is $41.9$ with a standard error of $5.1$ (the noise samples are shared, so we can pair). MPC wins because it knows about the limit when it plans and therefore starts to act earlier, while the saturated policy discovers the limit only when it has already run into it. The costs have a heavy right tail (a few runs cost thousands, when a large disturbance pushes the unstable state beyond what the bounded input can recover), so means are much larger than medians and the sample mean fluctuates considerably from seed to seed.

<!-- visual:f19-6 -->

The figure shows the distribution of costs over the 600 runs for the saturated policy and for MPC, with the exact bound $J^{\mathrm{relax}}$ marked. Notice that the bulk of each histogram, and both means, lie to the right of the bound, while some easy runs fall to its left (the bound limits the average, not each run); that the MPC histogram has less mass in the far right tail; and that the two policies are very similar on easy runs.

## 19.16 Exercises

1. **(Concept)** (a) Show that greedy control for $x(t+1) = 2x(t) + u(t)$ with $\ell(x, u) = x^2 + u^2$ and no constraints gives $J = \infty$ from $x(0) = 1$. (b) Find the value $P$ in $V(z) = Pz^2$, the optimal gain $K$ and the closed-loop multiplier $2 + K$. (c) Verify the Bellman equation at $z = 1$.
2. **(Computation)** Using $P_2 = \begin{bmatrix} 2 & 1 \\ 1 & 5/2 \end{bmatrix}$ from Worked example 19.3, compute $K_1$, $P_1$, $K_0$ and $P_0$ by hand.
3. **(Proof)** Suppose $\ell(x, u) = x^2 + u^2$ and the MPC planning problem with terminal constraint is feasible at $t = 0$. Show that $J_{\mathrm{mpc}} \le V_{\mathrm{fha}}(z)$ and that $x(t) \to 0$ and $u(t) \to 0$.
4. **(Computation)** Running example ($A = B = 1$, $\ell = x^2 + u^2$) with $|u| \le 0.4$, $z = 1$, $T = 3$. Find the finite-horizon plan with $x(3) = 0$ and its cost. Which constraints are active? What is the smallest feasible $T$?
5. **(Computation)** Same system with $|u| \le 0.1$ and $z = 1$. Show that $T = 10$ is the smallest feasible horizon, that the plan is then unique, and compute its cost.
6. **(Application)** Consider $x(t+1) = 2x(t) + u(t)$ with $|u(t)| \le 1$ and $\ell = x^2 + u^2$. Use the one-step MPC with terminal cost $\hat V(x) = Px^2$, $P = 2 + \sqrt 5$, from Exercise 1. (a) Give $\varphi_{\mathrm{mpc}}$ in explicit form. (b) Simulate from $x = 0.9$ for three steps. (c) Explain what happens for $x(0) \ge 1$ and why no controller can do better.
7. **(Computation)** (a) For $n = 6$, $m = 2$, $T = 20$ compare a dense KKT solve, of order $(T(2n + m))^3$, with the structured count $T(n + m)^3$. (b) From the fast-MPC table, compare the ratio of $T(n+m)^3$ between the largest and smallest problems with the measured ratio of run times.
8. **(Computation)** A two-node chain as in Worked example 19.9 has $x(0) = (0.5, 0.3)$ and $u(0) = (0.04, 0.06, 0.02)$. (a) Check $A^{\mathrm{out}} u \preceq x$. (b) Compute $x(1)$ and show it equals $x + Bu$ with $B = A^{\mathrm{in}} - A^{\mathrm{out}}$. (c) Compute the stage cost with $S(u) = u_1 + u_2 - u_3$, $W(x) = \sum_i (x_i + x_i^2)$.
9. **(Computation)** For the tracking system of Section 19.12, (a) compute $h(3)$ and $h(4)$ by hand, (b) with $T = 3$ and $y_{\mathrm{des}} = (0, 1, 1)$ find the unconstrained input, (c) find the optimal input when $|u| \le 0.8$ and its cost.
10. **(Computation)** Stochastic LQ with $A = 2$, $B = 1$, $Q_t = R_t = Q_T = 1$, $T = 2$, $\Sigma = 1$, $W_t = 0.5$. Compute $P_t$, $K_t$, $q_t$ and $J^\star$.
11. **(Proof)** Let $w$ be a zero-mean random vector with covariance $W$, independent of the deterministic vector $a$. Prove $\mathbf{E}[(a + w)^{\mathsf T} P (a + w)] = a^{\mathsf T} P a + \operatorname{Tr}(WP)$, and use it to show that $K_t$ in Section 19.14 does not depend on $W_t$.
12. **(Computation)** For the system of Exercise 10, solve the certainty-equivalent problem at $t = 0$ with $x_0 = 1$ and $\hat w = 0$ by hand and confirm that $\tilde u_0 = K_0 x_0$.
13. **(Proof and application)** (a) Prove that $J^\star \ge J^{\mathrm{relax}}$. (b) With the lecture's numbers $J^{\mathrm{mpc}} = 224.7$, $J^{\mathrm{sat}} = 271.5$, $J^{\mathrm{relax}} = 141.3$, give the largest possible relative suboptimality of each policy and the relative saving of MPC over saturation.
14. **(Application)** Using any QP or bounded-least-squares solver, reproduce the rolling-look-ahead experiment of Section 19.12 for $N = 8, 10, 12$, and find the optimal cost $J^\star$. Describe the output plot for each $N$.
15. **(Concept)** True or false, with a reason. (a) With $\hat V = V$ and $T = 1$, MPC is optimal. (b) A longer horizon always gives a lower MPC cost. (c) Explicit MPC is the best choice for large systems. (d) Certainty-equivalent MPC is optimal whenever the noise has zero mean. (e) Greedy control can be optimal for a particular choice of stage cost.
16. **(Application)** A controller must run MPC every $1$ ms on the largest problem of the fast-MPC table ($23.4$ ms per solve). (a) Which rows of the table can be solved within $1$ ms? (b) For the largest problem, what is the smallest $K$ such that solving every $K$ steps fits the budget? What do you lose?

### Solutions

> **Solution 19.1**
>
> (a) The stage cost $x^2 + w^2$ is minimized over $w$ at $w = 0$, since $x(t)^2$ is already fixed. So $u(t) = 0$ and $x(t) = 2^t$; the cost $\sum_t 4^t$ diverges, $J = \infty$.
>
> (b) With $A = 2$, $B = Q = R = 1$ the Riccati equation is $P = 1 + 4P - 4P^2/(1 + P)$. Multiply by $1 + P$: $P + P^2 = (1 + P) + 4P(1 + P) - 4P^2 = 1 + 5P$, so $P^2 - 4P - 1 = 0$ and $P = 2 + \sqrt 5 = 4.23607$. Then $K = -2P/(1 + P) = -8.47214/5.23607 = -1.61803$ and $2 + K = 0.38197$.
>
> (c) The right side at $z = 1$ is $\min_w \{1 + w^2 + P(2 + w)^2\}$. Setting the derivative $2w + 2P(2 + w)$ to zero gives $w = -2P/(1 + P) = -1.61803$. The value is $1 + 2.61803 + 4.23607 \times (0.38197)^2 = 1 + 2.61803 + 0.61803 = 4.23607 = P$. ✓.

> **Solution 19.2**
>
> $B^{\mathsf T} P_2 B = 5/2$, so $S = 7/2$. $B^{\mathsf T} P_2 A = \begin{bmatrix} 0 & 1 \end{bmatrix} P_2 A = \begin{bmatrix} 1 & 5/2 \end{bmatrix} A = \begin{bmatrix} 1 & 7/2 \end{bmatrix}$. Hence $K_1 = -\tfrac27 \begin{bmatrix} 1 & 7/2 \end{bmatrix} = \begin{bmatrix} -2/7 & -1 \end{bmatrix}$.
>
> $A^{\mathsf T} P_2 A = \begin{bmatrix} 2 & 3 \\ 3 & 13/2 \end{bmatrix}$ and the correction term is $\tfrac27 \begin{bmatrix} 1 \\ 7/2 \end{bmatrix} \begin{bmatrix} 1 & 7/2 \end{bmatrix} = \begin{bmatrix} 2/7 & 1 \\ 1 & 7/2 \end{bmatrix}$. So $P_1 = \begin{bmatrix} 2 & 3 \\ 3 & 13/2 \end{bmatrix} - \begin{bmatrix} 2/7 & 1 \\ 1 & 7/2 \end{bmatrix} + I = \begin{bmatrix} 19/7 & 2 \\ 2 & 4 \end{bmatrix}$.
>
> Next, $B^{\mathsf T} P_1 B + 1 = 5$ and $B^{\mathsf T} P_1 A = \begin{bmatrix} 2 & 4 \end{bmatrix} A = \begin{bmatrix} 2 & 6 \end{bmatrix}$, so $K_0 = \begin{bmatrix} -2/5 & -6/5 \end{bmatrix}$. With $A^{\mathsf T} P_1 A = \tfrac17 \begin{bmatrix} 19 & 33 \\ 33 & 75 \end{bmatrix}$ and correction $\tfrac15 \begin{bmatrix} 4 & 12 \\ 12 & 36 \end{bmatrix}$,
>
> $P_0 = \tfrac17 \begin{bmatrix} 19 & 33 \\ 33 & 75 \end{bmatrix} - \tfrac15 \begin{bmatrix} 4 & 12 \\ 12 & 36 \end{bmatrix} + I = \tfrac1{35} \begin{bmatrix} 102 & 81 \\ 81 & 158 \end{bmatrix}$.

> **Solution 19.3**
>
> Let $V_T(x)$ be the optimal value of the planning problem at state $x$. By Section 19.7, $V_T(x(t+1)) \le V_T(x(t)) - \ell(x(t), u(t))$ along the closed loop (the shifted plan is feasible with that cost). Summing over $t = 0, \ldots, M$ gives $\sum_{t=0}^{M} \ell(x(t), u(t)) \le V_T(z) - V_T(x(M+1)) \le V_T(z)$, because $\ell \ge 0$ implies $V_T \ge 0$. Letting $M \to \infty$ gives $J_{\mathrm{mpc}} \le V_T(z) = V_{\mathrm{fha}}(z)$. Since the series of non-negative terms $x(t)^2 + u(t)^2$ has a finite sum, its terms tend to zero, so $x(t) \to 0$ and $u(t) \to 0$.

> **Solution 19.4**
>
> The constraint needs $u_0 + u_1 + u_2 = -1$ (since $x(3) = 1 + \sum u = 0$). Smallest feasible $T$: $\lceil 1/0.4 \rceil = 3$. The unconstrained $T = 3$ plan has $u_0 = -0.625$ (the MPC gain $5/8$ from Section 19.7), which violates $|u_0| \le 0.4$, so we try $u_0 = -0.4$. Then $x_1 = 0.6$. Write $u_1 = a$, $u_2 = -0.6 - a$, $x_2 = 0.6 + a$. The cost is $1 + 0.16 + 0.36 + (0.6 + a)^2 + a^2 + (0.6 + a)^2 = 1.52 + 2(0.6 + a)^2 + a^2$, minimized when $4(0.6 + a) + 2a = 0$, i.e. $a = -0.4$. Hence $u_1 = -0.4$, $u_2 = -0.2$, $x = (1, 0.6, 0.2, 0)$.
>
> Cost: $1 + 0.36 + 0.04 + 0.16 + 0.16 + 0.04 = 1.76$. Fixing $u_0 = -0.4$ was a guess, so check optimality with the KKT conditions. With $x_1 = 1 + u_0$ and $x_2 = 1 + u_0 + u_1$ the gradient of the cost is $(2u_0 + 2x_1 + 2x_2,\ 2u_1 + 2x_2,\ 2u_2) = (0.8, -0.4, -0.4)$. Stationarity with multiplier $\lambda$ for $\sum u = -1$ and $\mu_i \ge 0$ for the lower bounds $u_i \ge -0.4$ reads $0.8 + \lambda - \mu_0 = 0$, $-0.4 + \lambda - \mu_1 = 0$, $-0.4 + \lambda = 0$ ($u_2$ is strictly inside its bounds). So $\lambda = 0.4$, $\mu_0 = 1.2 \ge 0$, $\mu_1 = 0$: the KKT conditions hold and, the problem being convex, the plan is optimal. The first two inputs sit at their bounds, but only the bound on $u_0$ is pressed against ($\mu_1 = 0$); $u_2 = -0.2$ is inside. A brute-force search over a fine grid of feasible plans (in the verification script) finds nothing cheaper. Compare the unconstrained cost $13/8 = 1.625$: the constraint costs $0.135$.

> **Solution 19.5**
>
> $x(T) = 1 + \sum u = 0$ needs $\sum u = -1$, and $|u_t| \le 0.1$ gives $\sum u \ge -0.1\,T$. So $T \ge 10$. At $T = 10$ the only way to reach $-1$ is $u_t = -0.1$ for all $t$: unique. Then $x_t = 1 - 0.1\,t$ and the cost is $\sum_{t=0}^{9} (1 - 0.1\,t)^2 + 10 \times 0.01 = (0.01)(10^2 + 9^2 + \cdots + 1^2) + 0.1 = 3.85 + 0.1 = 3.95$.

> **Solution 19.6**
>
> (a) With $K = -2P/(1 + P) = -1.618034$ the unconstrained one-step minimizer is $Kx$, clipped to $[-1, 1]$: $\varphi_{\mathrm{mpc}}(x) = -1$ for $x \ge 0.618034$, $-1.618034\,x$ for $|x| \le 0.618034$, and $+1$ for $x \le -0.618034$.
>
> (b) From $x = 0.9$: $u = -1$, $x = 1.8 - 1 = 0.8$; then $u = -1$, $x = 1.6 - 1 = 0.6$; then $u = -0.97082$ (since $0.6 < 0.618$), $x = 1.2 - 0.97082 = 0.22918$. It is converging to zero.
>
> (c) At $x = 1$ the input is $-1$, giving $2 - 1 = 1$: the state stays at $1$ forever (an unstable equilibrium). For $x > 1$ the next state is $2x - 1 > x$ and it grows without bound. No controller can do better: for $|x| > 1$ and any $|u| \le 1$, $|2x + u| \ge 2|x| - 1 > |x|$, so $|x|$ strictly increases. The input limit makes the unstable plant controllable only on the interval $|x| < 1$ (plus the fixed point at $1$).

> **Solution 19.7**
>
> (a) Dense: dimension $T(2n + m) = 20 \times 14 = 280$, so $280^3 = 21{,}952{,}000$. Structured: $T(n + m)^3 = 20 \times 8^3 = 10{,}240$. The ratio is $21{,}952{,}000/10{,}240 = 2143.75$ (about $2.1 \times 10^3$).
>
> (b) Largest problem $n = 30, m = 8, T = 30$: $30 \times 38^3 = 30 \times 54{,}872 = 1{,}646{,}160$. Smallest $n = 4, m = 2, T = 10$: $10 \times 6^3 = 2160$. The ratio is $762.1$. The measured run times are $23.4$ and $0.3$ ms, a ratio of $78$. So the measured growth is much milder than the per-Newton-step flop count; the slides do not say why (different iteration counts, constants, and memory effects are all possible), so we cannot decide from this data.

> **Solution 19.8**
>
> (a) $A^{\mathrm{out}} u = (u_2, u_3) = (0.06, 0.02)$, and $(0.06, 0.02) \preceq (0.5, 0.3)$ holds.
>
> (b) $x(1) = (0.5 + 0.04 - 0.06,\ 0.3 + 0.06 - 0.02) = (0.48, 0.34)$. With $B = A^{\mathrm{in}} - A^{\mathrm{out}} = \begin{bmatrix} 1 & -1 & 0 \\ 0 & 1 & -1 \end{bmatrix}$, $Bu = (0.04 - 0.06,\ 0.06 - 0.02) = (-0.02, 0.04)$, and $x + Bu = (0.48, 0.34)$. ✓.
>
> (c) $S = 0.04 + 0.06 - 0.02 = 0.08$. $W = (0.5 + 0.25) + (0.3 + 0.09) = 1.14$. Total stage cost $1.22$.

> **Solution 19.9**
>
> (a) $A^2 B = A(0.5, 1.5, 1) = (2, 2.5, 1)$, $A^3 B = A(2, 2.5, 1) = (4.5, 3.5, 1)$, $A^4 B = (8, 4.5, 1)$. Applying $C = [-1\ 0\ 1]$: $h(2) = -2 + 1 = -1$, $h(3) = -4.5 + 1 = -3.5$, $h(4) = -8 + 1 = -7$.
>
> (b) $G = \begin{bmatrix} 1 & 0 & 0 \\ 0.5 & 1 & 0 \\ -1 & 0.5 & 1 \end{bmatrix}$. Solve $Gu = (0, 1, 1)$ by forward substitution: $u_0 = 0$; $0.5 \cdot 0 + u_1 = 1$ gives $u_1 = 1$; $-1 \cdot 0 + 0.5 \cdot 1 + u_2 = 1$ gives $u_2 = 0.5$. So $u = (0, 1, 0.5)$ with $J = 0$.
>
> (c) $u_1 = 1$ violates $|u| \le 0.8$. Try $u_1 = 0.8$ active. The residuals are $r_1 = u_0$, $r_2 = 0.5 u_0 + 0.8 - 1$, $r_3 = -u_0 + 0.4 + u_2 - 1$. Choose $u_2 = 0.6 + u_0$ to make $r_3 = 0$ (it is within the bound as long as $0.6 + u_0 \le 0.8$). The remaining cost $u_0^2 + (0.5 u_0 - 0.2)^2$ has derivative $2u_0 + (0.5 u_0 - 0.2) = 0$, so $u_0 = 0.08$ and $u_2 = 0.68$. The cost is $0.0064 + 0.0256 = 0.032$. Optimality check: the derivative of the cost with respect to $u_1$ is $2(r_2 h(0) + r_3 h(1)) = 2(-0.16) = -0.32 < 0$, so increasing $u_1$ would help but the bound blocks it; the derivatives with respect to $u_0$ and $u_2$, namely $2(r_1 + 0.5 r_2 - r_3) = 2(0.08 - 0.08 - 0) = 0$ and $2r_3 = 0$, vanish. So the Karush-Kuhn-Tucker conditions hold, and since the problem is convex this is optimal. Optimal input $(0.08, 0.8, 0.68)$, $J = 0.032$.

> **Solution 19.10**
>
> Here $T = 2$, so the recursion runs from $P_2$ down to $P_0$. Start with $P_2 = Q_T = 1$, $q_2 = 0$. Then $P_1 = 1 + 4 \cdot 1 - 4 \cdot 1/(1 + 1) = 3$, $K_1 = -A P_2 B/(B^2 P_2 + R) = -2/2 = -1$, and $q_1 = q_2 + 0.5 \cdot P_2 = 0.5$. Next $P_0 = 1 + 4 \cdot 3 - 4 \cdot 9/(3 + 1) = 1 + 12 - 9 = 4$, $K_0 = -2 \cdot 3/4 = -1.5$ and $q_0 = q_1 + 0.5 \cdot P_1 = 0.5 + 1.5 = 2$. Then $J^\star = P_0 \Sigma + q_0 = 4 + 2 = 6$.

> **Solution 19.11**
>
> Expand: $(a + w)^{\mathsf T} P (a + w) = a^{\mathsf T} P a + 2 a^{\mathsf T} P w + w^{\mathsf T} P w$. Take expectations: the cross term is $2 a^{\mathsf T} P\, \mathbf{E}\, w = 0$; and $w^{\mathsf T} P w = \operatorname{Tr}(P w w^{\mathsf T})$ so $\mathbf{E}\, w^{\mathsf T} P w = \operatorname{Tr}(P W)$. This proves the identity.
>
> For the gain: in the Bellman recursion the term $\mathbf{E}\, V_{t+1}(Az + Bv + w_t)$ equals $(Az + Bv)^{\mathsf T} P_{t+1} (Az + Bv) + \operatorname{Tr}(W_t P_{t+1}) + q_{t+1}$. The $\operatorname{Tr}$ term does not depend on $v$, so it does not change the minimizing $v$. The minimizer is therefore the same as in the noise-free problem and $K_t$ contains no $W_t$ (and, because $x_0$ enters only through the final expectation, no $\Sigma$).

> **Solution 19.12**
>
> With $x_0 = 1$ and $\hat w = 0$: $x_1 = 2 + u_0$, $x_2 = 2x_1 + u_1 = 4 + 2u_0 + u_1$. The cost is $1 + u_0^2 + x_1^2 + u_1^2 + x_2^2$. For fixed $u_0$, minimizing over $u_1$ gives $2u_1 + 2x_2 = 0$, i.e. $u_1 = -(4 + 2u_0)/2 = -2 - u_0$, which makes $x_2 = 2 + u_0$. The cost becomes $1 + u_0^2 + (2 + u_0)^2 + (2 + u_0)^2 + (2 + u_0)^2 = 1 + u_0^2 + 3(2 + u_0)^2$. Its derivative $2u_0 + 6(2 + u_0) = 0$ gives $u_0 = -12/8 = -1.5 = K_0 x_0$. ✓. (Here the noise variance $0.5$ of Exercise 10 never entered.)

> **Solution 19.13**
>
> (a) Let $\mathcal{C}$ be the set of causal policies satisfying $u_t \in \mathcal{U}_t$ and $\mathcal{C}'$ the set of causal policies with no input constraint. Then $\mathcal{C} \subseteq \mathcal{C}'$, and both problems minimize the same objective, so the minimum over the larger set is no larger: $J^{\mathrm{relax}} = \min_{\mathcal{C}'} J \le \min_{\mathcal{C}} J = J^\star$.
>
> (b) $J^\star \ge 141.3$ and $J^\star \le J^{\mathrm{mpc}} = 224.7$, so the suboptimality of MPC is at most $(224.7 - 141.3)/141.3 = 83.4/141.3 = 0.590$, i.e. 59.0 percent. For saturation: $(271.5 - 141.3)/141.3 = 130.2/141.3 = 0.921$, i.e. 92.1 percent. The saving of MPC relative to saturation is $(271.5 - 224.7)/271.5 = 46.8/271.5 = 0.172$, i.e. 17.2 percent. These are upper bounds on the true suboptimality, since $J^\star$ is somewhere in $[141.3, 224.7]$.

> **Solution 19.14**
>
> Condense the dynamics to $y = Gu + f(x)$ as in Section 19.12 and, at each time $t$, solve $\min \|G_N u - (y_{\mathrm{des}} - f)\|^2$ over $|u_i| \le 0.1$ for the next $N$ steps (the window truncated at $T = 100$), apply the first input, and update the state. Reference values: $J^\star = 112.478$; $J = 365.13$ for $N = 8$; $131.66$ for $N = 10$; $119.52$ for $N = 12$, with ratios $3.25$, $1.17$ and $1.06$ to $J^\star$. In the plots the output for every $N$ rises towards $10$ near $t = 30$ and falls back at $t = 70$; the shorter the look-ahead, the larger the overshoot and undershoot around the pulse. Peak outputs are $14.0$ ($N = 8$), $11.5$ ($N = 10$), $10.8$ ($N = 12$) and $10.65$ (optimal), and the lowest outputs are $-4.0$, $-1.5$, $-0.81$ and $-0.65$. At $N = 12$ the output is visually close to the optimal one.

> **Solution 19.15**
>
> (a) True. With $\hat V = V$ the one-step problem is the right-hand side of the Bellman equation, whose minimizer is $u^\star$. (b) False. Counterexample: with the terminal cost $\hat V = V$ of Section 19.8, MPC is optimal for every horizon, so a longer horizon gives exactly the same cost, not a lower one. More generally, no monotonicity of the MPC cost in $T$ has been proved here, and the lecture only says MPC works well even with short $T$; in our scalar examples it happened not to increase. Contrast the one-shot plan with terminal constraint: a feasible plan for horizon $T$ extended by one more zero input is feasible for horizon $T + 1$ with the same cost (because $\ell(0, 0) = 0$), so $V_{\mathrm{fha}}$ cannot increase with $T$ (though it need not strictly decrease either). (c) False: the number of regions grows exponentially with $n$, $m$ and $T$, so storage and lookup become impractical. (d) False: it is optimal in the unconstrained LQ case (Theorem 19.2) but not in general, for instance not with input constraints. (e) True. Example: $\ell(x, u) = u^2$ (convex, non-negative, $\ell(0,0) = 0$) with no constraints. Greedy control picks $u = 0$ and pays $J = 0$, which is optimal because $J \ge 0$ for every input. More generally, greedy control is optimal whenever $\ell(x, w)$ and $\ell(x, w) + V(Ax + Bw)$ have the same minimizer in $w$ (compare the formula for $u^\star$ in Section 19.4). For the stage cost $x^2 + u^2$ it fails (Worked example 19.1).

> **Solution 19.16**
>
> (a) Only the first row ($0.3$ ms) fits in $1$ ms; $4.0$, $7.7$ and $23.4$ ms do not. (b) We need $K \cdot 1\ \text{ms} \ge 23.4$ ms, so $K = 24$: re-plan every $24$ steps. What is lost is feedback: during $24$ steps the controller follows the plan blindly, so a disturbance occurring just after a re-plan goes uncorrected for up to $24$ ms. Another option is a faster approximate solver (fix the barrier parameter, limit Newton steps) or explicit MPC if the problem is small enough.

## 19.17 Summary

Linear convex optimal control chooses an input trajectory to minimize a sum of convex stage costs subject to linear dynamics and convex constraints. The obvious greedy rule, which minimizes only the present cost, can give infinite cost. Dynamic programming repairs it by adding the value function $V$ of the future state: $V$ is convex, satisfies the Bellman equation, and defines the optimal state feedback. In the unconstrained quadratic case $V(z) = z^{\mathsf T} P z$ with $P$ from the Riccati equation, and the feedback is linear.

With constraints $V$ is unknown, so MPC approximates it by a finite horizon: at every step, solve a planning problem from the measured state, apply the first move, and re-plan. With a terminal state constraint MPC is recursively feasible and costs no more than the one-shot plan; a terminal cost $\hat V = V$ makes it optimal. For quadratic costs and polyhedral constraints the feedback is piecewise affine and can be precomputed (explicit MPC), but the number of regions explodes with size. For larger problems one exploits the block structure of the planning problem (cost proportional to $T$) and solves it approximately, which allows kilohertz rates for small systems.

When the future is random, the unknown is a policy, not a sequence. Stochastic dynamic programming gives a recursion; in the linear quadratic case the optimal gain does not depend on the noise and the noise only adds the constants $\operatorname{Tr}(W_t P_{t+1})$ to the cost. Certainty-equivalent MPC replaces the future noise by a forecast and re-plans: exact in the linear quadratic case, heuristic otherwise, with the cost with the constraint dropped serving as a lower bound for judging it.

- Greedy control ignores the future; the value function $V$ puts a price on it.
- $V$ is convex; for LQR $V(z) = z^{\mathsf T} P z$ and $K = -(R + B^{\mathsf T} P B)^{-1} B^{\mathsf T} P A$.
- MPC: plan over $T$ steps, apply the first input, repeat; feasible forever if the shifted plan is feasible, and no worse than the one-shot plan.
- A terminal cost $\hat V = V$ with $T = 1$ is optimal; hard constraints can be softened into penalties.
- Explicit MPC is piecewise affine with exponentially many regions; fast MPC exploits block-banded structure at cost $T(n+m)^3$ per Newton step.
- Stochastic LQ: $P_t$ from Riccati, $q_t = q_{t+1} + \operatorname{Tr}(W_t P_{t+1})$, $J^\star = \operatorname{Tr}(\Sigma P_0) + q_0$, gains independent of the noise.
- Certainty-equivalent MPC is exact for LQ and a good heuristic with constraints; dropping the constraints gives the lower bound $J^{\mathrm{relax}}$.

## Sources

- Stanford EE364B, *Convex Optimization II* (course page: https://web.stanford.edu/class/ee364b/): Lecture slides "Model Predictive Control" (S. Boyd): linear convex optimal control, greedy control, dynamic programming, LQR, finite horizon approximation, MPC and its variations, explicit MPC, MPC problem structure, fast MPC and its timing table, supply-chain example, variations on optimal control.
- Stanford EE364B, lecture slides "Stochastic Model Predictive Control" (S. Boyd): causal state feedback, stochastic finite-horizon control, stochastic dynamic programming, linear quadratic stochastic control, certainty-equivalent MPC, the numerical example and the simple lower bound.
- Stanford EE364B exercises, Section 13, Problem 13.1 "MPC for output tracking" (adapted: the data are as given; our solution method, our extra look-ahead values $N = 4$ and $N = 20$ and all the numbers reported in Section 19.12 are our own computations).
- Supplementary: S. Boyd and L. Vandenberghe, *Convex Optimization*, section 10.3.4 (the structure of the planning problem; referred to by the lecture slides, not consulted in detail).
- Author-created beyond the course: the scalar running example and its Fibonacci-ratio horizon table, the explicit MPC of Worked example 19.7, the two-node supply chain of Worked example 19.9, the constrained scalar horizon study, the unstable-rotation Monte Carlo experiment of Section 19.15, and Exercises 19.1 to 19.8, 19.10 to 19.13, 19.15 and 19.16. Exercises 19.9 and 19.14 are adapted from Problem 13.1 of the EE364B exercises.
