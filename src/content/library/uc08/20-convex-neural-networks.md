## 20.1 Training a network is a problem we cannot certify

A neural network is a function $f(x;\Theta)$ built by alternating linear maps with a fixed nonlinearity, and *training* means choosing the weights $\Theta$ so that the function fits data. For $N$ examples $(x_n, y_n)$, $n = 1, \dots, N$, the most common recipe is to minimise a sum of per-example losses,

$$
\min_{\Theta}\ \sum_{n=1}^{N} R_n(\Theta), \qquad R_n(\Theta) = \bigl(y_n - f(x_n;\Theta)\bigr)^2 \ \text{ (regression)},
$$

and then to run gradient descent on it. Everything you have studied in this course, from subgradients to interior-point methods, comes with a guarantee when the problem is convex: a point that looks optimal *is* optimal, the answer does not depend on where you start, and a dual problem tells you how far you can still be from the best possible value. Network training has none of these guarantees. Chapter 5 already showed what gradient descent can and cannot promise on nonconvex functions; this chapter shows that, for a large and important family of networks, the nonconvexity is a matter of *how the problem is written*, not of what it is.

Start with the smallest example of why training is nonconvex. Take a "network" with one input, one hidden neuron with linear activation and one output: $f(x) = a\,b\,x$ with two scalar weights $a$ and $b$. Fit the single data point $(x, y) = (1, 1)$ with squared loss:

$$
\ell(a, b) = (ab - 1)^2 .
$$

Both $(a, b) = (1, 1)$ and $(a, b) = (-1, -1)$ give $\ell = 0$, the best possible value. Their midpoint is $(0, 0)$, where $\ell = 1$. A convex function never exceeds the average of its values at two points when evaluated at the midpoint, and here $1 > \tfrac12(0 + 0)$, so $\ell$ is not convex. The Hessian at the origin confirms it: $\partial^2\ell/\partial a^2 = 2b^2 = 0$ and $\partial^2\ell/\partial a\,\partial b = 4ab - 2 = -2$ there, so

$$
\nabla^2 \ell(0,0) = \begin{bmatrix} 0 & -2\\ -2 & 0\end{bmatrix}, \qquad \text{eigenvalues } +2 \text{ and } -2 .
$$

An indefinite Hessian means the origin is a saddle point. In this toy case the two minimisers are mirror images, so no harm is done, but a real network has millions of such symmetries and many genuinely different local valleys.

The slides for this lecture (EE364b, *Convex Optimization for Neural Networks*, p. 13) list the practical consequences of nonconvex training: results are sensitive to initialisation, step sizes, mini-batching and the choice of optimiser; training needs "babysitting"; and the trained network is a black box that is hard to interpret. The slides' conclusion is that neural networks can in fact be trained by convex optimisation, with guaranteed global optimality, at the price of a larger optimisation problem and with a model that is easier to interpret. Sections 20.2 to 20.4 set the stage (backpropagation, the optimisers used in practice, and the convex tools we will use). Sections 20.5 to 20.10 build the central result for two-layer ReLU networks. Sections 20.11 to 20.15 compare against stochastic gradient methods and extend the idea to polynomial activations, batch normalisation, three layers, and generative adversarial networks.

> **Key idea: a convex problem hiding inside a nonconvex one**
>
> Training a two-layer ReLU network with weight decay is a nonconvex problem in the weights $(W_1, W_2)$. We will show that it has exactly the same optimal value, and a simple map between optimal solutions, as a *convex* problem (a group-lasso problem with sign constraints) in a different, higher-dimensional set of variables. The hard part of training is not the network; it is the choice of coordinates.

## 20.2 Multilayer networks and backpropagation

### The network

An $L$-layer fully connected network takes an input vector $x$, calls it the layer-0 activation, and then for each layer $l = 1, \dots, L$ computes

$$
z^{(0)} = x, \qquad a^{(l)}_j = \sum_i W^{(l)}_{ij}\, z^{(l-1)}_i, \qquad z^{(l)}_j = \sigma\bigl(a^{(l)}_j\bigr).
$$

Here $\sigma$ is the **activation function** (applied to each number separately), $a^{(l)}_j$ is the **pre-activation** of neuron $j$ in layer $l$ (the number before the nonlinearity is applied), $z^{(l)}_j$ is its activation, and $W^{(l)}_{ij}$ is the weight connecting neuron $i$ of layer $l-1$ to neuron $j$ of layer $l$. All the weights together are $\Theta = (W^{(1)}, \dots, W^{(L)})$ (slides, p. 4 and 5). In the networks we study for most of this chapter the last layer is linear, so the output is $a^{(L)}$, and the main activation is the **ReLU**, $\sigma(t) = \max(0, t) = (t)_+$.

For regression the slides use the squared loss, and for classification the cross-entropy loss $-\sum_n \sum_k y_{nk}\log f_k(x_n)$. Both are sums over data points of a loss $R_n(\Theta)$, and a *stochastic* gradient step uses only a mini-batch $B$ of the examples:

$$
\Theta_{t+1} = \Theta_t - \alpha \sum_{n \in B} \frac{\partial R_n(\Theta_t)}{\partial \Theta} ,
$$

with step size $\alpha > 0$. (The slide prints the update with a typo in the subscripts and without the step size; the formula above is the intended rule.) The question is how to compute $\partial R_n/\partial\Theta$ cheaply.

### Backpropagation

Fix one example and drop the index $n$. The loss depends on $W^{(l)}_{ij}$ only through the pre-activation $a^{(l)}_j$, because $a^{(l)}_j = \sum_i W^{(l)}_{ij} z^{(l-1)}_i$. By the chain rule

$$
\frac{\partial R}{\partial W^{(l)}_{ij}} = \frac{\partial R}{\partial a^{(l)}_j}\,\frac{\partial a^{(l)}_j}{\partial W^{(l)}_{ij}} = \delta^{(l)}_j\, z^{(l-1)}_i ,
\qquad \delta^{(l)}_j := \frac{\partial R}{\partial a^{(l)}_j} .
$$

The numbers $\delta^{(l)}_j$ are the **deltas**. The activations $z^{(l-1)}_i$ are known from the forward pass, so everything hinges on computing the deltas. They satisfy a recursion that runs backwards through the network. The pre-activation $a^{(l)}_j$ influences the loss only through the pre-activations $a^{(l+1)}_k$ of the next layer, so

$$
\delta^{(l)}_j = \sum_k \frac{\partial R}{\partial a^{(l+1)}_k}\,\frac{\partial a^{(l+1)}_k}{\partial a^{(l)}_j} = \sum_k \delta^{(l+1)}_k\, W^{(l+1)}_{jk}\,\sigma'\bigl(a^{(l)}_j\bigr) .
$$

The last factor comes from $a^{(l+1)}_k = \sum_r W^{(l+1)}_{rk}\,\sigma(a^{(l)}_r)$, in which only the term $r = j$ depends on $a^{(l)}_j$. At the output layer, with squared loss $R = (a^{(L)} - y)^2$ and a scalar output, $\delta^{(L)} = 2\,(a^{(L)} - y)$ (slides, p. 6 and 7). This one backward sweep produces every gradient at roughly the cost of one forward pass.

> **Worked example 20.1: backpropagation by hand, and a numerical check**
>
> Take input $x = (1, 2)$, one hidden layer of two ReLU neurons, a linear output, target $y = 1$, and weights
> $W^{(1)} = \begin{bmatrix} 1 & -1\\ 0.5 & 2\end{bmatrix}$ (row $i$ is the input coordinate, column $j$ the hidden neuron), $W^{(2)} = (1, -0.5)$.
>
> Forward pass: $a^{(1)}_1 = 1\cdot 1 + 0.5\cdot 2 = 2$ and $a^{(1)}_2 = -1\cdot 1 + 2\cdot 2 = 3$, both positive, so $z^{(1)} = (2, 3)$. The output is $2\cdot 1 + 3\cdot(-0.5) = 0.5$ and the loss is $(0.5 - 1)^2 = 0.25$.
>
> Backward pass: $\delta^{(2)} = 2(0.5 - 1) = -1$. The gradient of the output weights is $\delta^{(2)} z^{(1)} = (-2, -3)$. The hidden deltas are $\delta^{(1)}_j = \delta^{(2)} W^{(2)}_j \sigma'(a^{(1)}_j)$ with $\sigma' = 1$ for positive inputs, so $\delta^{(1)} = (-1\cdot 1,\ -1\cdot(-0.5)) = (-1,\ 0.5)$. The gradient of the first-layer weights is $\partial R/\partial W^{(1)}_{ij} = x_i\,\delta^{(1)}_j$, so $\nabla_{W^{(1)}} R = \begin{bmatrix} -1 & 0.5\\ -2 & 1\end{bmatrix}$.
>
> Check: perturbing $W^{(1)}_{11}$ from $1$ to $1.001$ changes $a^{(1)}_1$ to $2.001$, the output to $2.001 - 1.5 = 0.501$, and the loss to $0.249001$. The loss fell by $0.000999$ for a step of $0.001$, a slope of about $-1$, matching the entry $\partial R/\partial W^{(1)}_{11} = -1$. The verification script compares all six first-layer and output-layer entries with central finite differences.

Backpropagation computes exact gradients; it says nothing about whether following them leads to a global minimum. That is the subject of the next section and, after it, of the rest of the chapter.

## 20.3 The optimisers used in practice

Because gradients are cheap and the landscape is nonconvex, practitioners use several refinements of gradient descent. The slides (p. 8 to 12) list them; here is what each one does and the worked numbers for two of them.

**Momentum.** Keep a running direction $d_t$ and move along it:

$$
d_{t+1} = \rho\, d_t + \nabla f(x_t), \qquad x_{t+1} = x_t - \alpha\, d_{t+1},
$$

with step size $\alpha$ (for example $0.1$) and momentum parameter $\rho$ (for example $0.9$). For a nondifferentiable function one may replace the gradient by a subgradient. The slides note that progress is slow when the condition number is high. For $f(x) = x^2/2$ starting at $x_0 = 1$ with $\alpha = 0.1$, $\rho = 0.9$: $d_1 = 1$, $x_1 = 0.9$; $d_2 = 0.9\cdot 1 + 0.9 = 1.8$, $x_2 = 0.9 - 0.18 = 0.72$. Plain gradient descent would have given $x_2 = 0.81$; momentum has moved further because past gradients point the same way.

**Diagonal Hessian approximations.** Use a different step for each coordinate, $x_{t+1} = x_t - \alpha H_t^{-1}\nabla f(x_t)$, where $H_t$ is a diagonal matrix built from the history of gradients. AdaGrad (Duchi et al., 2011) takes $[H_t]_{jj} = \bigl(\sum_{i \le t} g_{ij}^2\bigr)^{1/2} + \delta$ with $g_{ij}$ the $j$-th gradient component at step $i$ and a small $\delta > 0$ (e.g. $10^{-7}$) to avoid dividing by zero. RMSProp (Tieleman and Hinton, 2012) replaces the growing sum by a decaying average $s_{t+1} = \gamma s_t + (1-\gamma) g_t^2$. Adam (Kingma and Ba, 2015) additionally keeps a weighted average of the gradients themselves, i.e. momentum.

> **Worked example 20.2: AdaGrad equalises coordinates of different scale**
>
> Minimise $f(x) = \tfrac12(x_1^2 + 100\,x_2^2)$ from $x_0 = (1, 1)$ with $\alpha = 0.5$. The gradient is $g = (x_1, 100\,x_2)$, so $g_0 = (1, 100)$: the second coordinate is a hundred times steeper. A plain gradient step gives $x_0 - 0.5\,g_0 = (0.5, -49)$, which overshoots wildly in $x_2$.
>
> AdaGrad divides each coordinate by the square root of its accumulated squared gradient. After the first gradient the accumulators are $(1, 10^4)$, the denominators are $(1, 100)$ (ignoring $\delta$), and $x_1 = (1,1) - 0.5\,(1/1,\ 100/100) = (0.5, 0.5)$. The second gradient is $(0.5, 50)$, the accumulators become $(1.25, 12500)$, and $x_2 = (0.5,\ 0.5) - 0.5\left(0.5/\sqrt{1.25},\ 50/\sqrt{12500}\right) = (0.2764,\ 0.2764)$.
>
> Both coordinates have shrunk by the same factor even though their curvatures differ by 100: AdaGrad has rescaled the problem coordinate by coordinate. This is a heuristic fix for ill-conditioning; it does not change the fact that the loss it minimises is nonconvex.

**Second-order methods.** For a sum of squares $\sum_i (f_x(a_i) - y_i)^2$ the Gauss–Newton method linearises the model around the current $x_t$ and solves the resulting least-squares problem,

$$
x_{t+1} = \arg\min_x \bigl\|\,f_{x_t}(A) + J_t\,(x - x_t) - y\bigr\|_2^2 ,
$$

where $J_t$ is the Jacobian, $(J_t)_{ij} = \partial f_x(a_i)/\partial x_j$ evaluated at $x_t$. When the model is linear in $x$ the linearisation is exact and one step solves the problem (the script checks this against a least-squares solve). For networks the Jacobian is huge, so the slides (p. 11 and 12) mention block-diagonal approximations, Kronecker-factored approximate curvature (KFAC; Martens and Grosse, 2015), sampling, and conjugate gradients to approximate the Gauss–Newton step. Chapter 12 explains why conjugate gradients is the right tool for such large linear systems.

All of these are *heuristics for a nonconvex problem*. They accelerate descent, but a trajectory that stops at a stationary point has not shown that the network is optimal. The remaining sections replace the heuristic by a problem with a certificate.

## 20.4 What convexity buys, and the regularised least-squares family

The slides (p. 14) list what a convex formulation provides. The optimal solution is global; solvers are reliable and efficient; solver internals such as initialisation, step size or batch size do not matter for the answer; optimality can be checked with the KKT conditions; the dual problem gives a lower bound and hence an optimality gap; and distributed and decentralised methods are well studied. The model problem for all of this is least squares.

### Least squares and ridge regression

$\min_x \|Ax - b\|_2^2$ is solved by conjugate gradients, preconditioned conjugate gradients, QR, Cholesky or the SVD. Adding a quadratic penalty gives *ridge regression*, $\min_x \|Ax - b\|_2^2 + \lambda\|x\|_2^2$ with $\lambda > 0$.

### The scalar case: two mechanical models

To see what a penalty does, take one variable and one data point $y$. We use the convention $\tfrac12(x - y)^2$ for the data term (the slides draw the same pictures with this convention).

For the $\ell_2$ penalty, $\min_x \tfrac12 (x - y)^2 + \tfrac12\lambda x^2$. Setting the derivative to zero, $(x - y) + \lambda x = 0$, so

$$
x_{\text{ridge}} = \frac{y}{1 + \lambda}.
$$

The slides' mechanical picture reads this as two springs pulling on a point, one with spring constant 1 anchored at $y$ and one with constant $\lambda$ anchored at 0; the point sits at the equilibrium between them. The result is a *shrunken* copy of $y$ that is never exactly zero unless $y = 0$.

For the $\ell_1$ penalty, $\min_x \tfrac12(x - y)^2 + \lambda|x|$, the picture changes: the second term is a potential energy with a constant slope $\lambda$ on each side of zero, like a ball of mass $\lambda$ on a V-shaped valley. A spring of constant 1 pulls the ball toward $y$. If the pull $|y|$ is no larger than the constant slope $\lambda$, the constant restoring force wins and the ball stays at the bottom, $x = 0$. Otherwise it moves $\lambda$ closer to $y$. In symbols this is **soft thresholding**:

$$
x_{\text{lasso}} = \operatorname{soft}(y, \lambda) := \operatorname{sign}(y)\,\max(|y| - \lambda,\ 0) .
$$

*Derivation.* For $x > 0$ the objective is differentiable with derivative $(x - y) + \lambda$, which vanishes at $x = y - \lambda$; this is positive, hence admissible, exactly when $y > \lambda$. For $x < 0$ the derivative is $(x - y) - \lambda$, vanishing at $x = y + \lambda$, admissible when $y < -\lambda$. If $|y| \le \lambda$ the derivative is $\ge 0$ for all small positive $x$ and $\le 0$ for all small negative $x$, so $0$ is the minimiser; formally, $0 \in (0 - y) + \lambda\,\partial|x|\big|_{x=0} = [-y - \lambda,\ -y + \lambda]$ exactly when $|y| \le \lambda$. $\square$

With $\lambda$ large the ball never leaves zero: the $\ell_1$ penalty produces *exact* zeros, the $\ell_2$ penalty does not. This is why $\ell_1$ regularisation "encourages sparsity" (slides p. 19, and Chapter 13 for the full story about the $\ell_1$ heuristic).

### Group sparsity

For a vector split into blocks, $\min_x \bigl\|\sum_{i=1}^k A_i x_i - y\bigr\|_2^2 + \lambda\sum_{i=1}^k\|x_i\|_2$ is **group lasso** (slides, p. 20). The penalty $\|x_i\|_2$ is *not* squared, so it behaves like $|x|$ at the level of whole blocks and sets entire blocks $x_i$ to zero. Its proximal map (Chapter 10) is closed form: block soft thresholding,

$$
\operatorname{prox}(q) = \max\Bigl(1 - \frac{\lambda}{\|q\|_2},\ 0\Bigr)\, q .
$$

> **Worked example 20.3: three kinds of shrinkage**
>
> Take $y = (3,\ -0.5,\ 1.2)$ and $\lambda = 1$, solving each coordinate separately with the convention $\tfrac12(x-y)^2$. Ridge: $y/(1+\lambda) = (1.5,\ -0.25,\ 0.6)$, nothing is zero. Lasso: $\operatorname{soft}(y, 1) = (2,\ 0,\ 0.2)$, the coordinate with $|y| = 0.5 \le 1$ is exactly zero and the others are moved by exactly $1$ toward zero.
>
> Group: the block $q = (3, 4)$ has norm $5$, so with $\lambda = 2$ the factor is $1 - 2/5 = 0.6$ and the block becomes $(1.8, 2.4)$, shortened by $2$ along its own direction. The block $(0.6, 0.8)$ has norm $1 \le 2$ and becomes $(0, 0)$.

Use the next interactive to see how the minimiser of each problem moves.

<!-- visual:i20-1 -->

The interactive shows the scalar objective (data term plus penalty) as a curve for each penalty, with the minimiser marked. Notice that as you raise $\lambda$ the lasso minimiser slides toward zero and then *stops* at $0$ once $\lambda \ge |y|$, while the ridge minimiser shrinks smoothly and never arrives. A large enough $\ell_1$-type penalty switches a variable off. That switching-off will be how convex neural networks choose *how many neurons they need*.

## 20.5 A neural network is a convex regularizer

Return to the two-layer network with $m$ hidden ReLU neurons and a scalar output. The data are $X \in \mathbb{R}^{n\times d}$ (one example per row) and $y \in \mathbb{R}^n$; the first-layer weights are the columns of $W_1 \in \mathbb{R}^{d\times m}$, the output weights $W_2 \in \mathbb{R}^{m}$; the prediction on the training set is $\sigma(XW_1)\,W_2$ with $\sigma$ applied entrywise. With a loss $L$ and weight decay,

$$
p_{\text{non-convex}} := \min_{W_1,\ W_2}\ L\bigl(\sigma(XW_1)W_2,\ y\bigr) + \lambda\bigl(\|W_1\|_F^2 + \|W_2\|_2^2\bigr), \qquad \sigma(u) = \max(0, u)
$$

(slides, p. 21). Here $\|W_1\|_F^2$ is the sum of squares of all entries (Frobenius norm). The slides then state the result at the heart of the lecture (p. 22 to 24; Pilanci and Ergen, ICML 2020):

> **Theorem 20.1 (two-layer ReLU networks are convex regularizers; statement from the slides)**
>
> There is a convex regulariser $R$ and a convex set $K$ such that, provided the number of neurons $m$ is large enough (made precise in Theorem 20.4),
> $p_{\text{non-convex}} = p_{\text{convex}} := \min_{Z \in K} L(Z, y) + \lambda R(Z)$,
> and an optimal solution of the nonconvex problem can be obtained from an optimal solution of the convex one.

The slides' abstract $Z$ is the vector of predictions. The concrete form (p. 24), for squared loss, is the one we will derive: with fixed diagonal 0/1 matrices $D_1, \dots, D_P$ (to be defined in Section 20.6),

$$
p_{\text{convex}} = \min_{u_i,\ v_i \in K_i}\ \Bigl\|\sum_{i=1}^{P} D_i X (u_i - v_i) - y\Bigr\|_2^2 + \lambda\sum_{i=1}^{P}\bigl(\|u_i\|_2 + \|v_i\|_2\bigr).
$$

The sets $K_i$ are polyhedral cones, also defined in Section 20.6. A note on constants: the slides print the nonconvex problem with loss $\|\cdot\|_2^2$ and weight decay $\lambda(\ldots)$, and the convex problem with penalty $\lambda\sum(\ldots)$. When we carry out the derivation, the loss passes through unchanged (whatever its constant), but the weight decay $\lambda(\ldots)$ turns into the penalty $2\lambda\sum(\ldots)$ (Lemma 20.3 below). So the two displays match only if the weight decay is $\tfrac{\lambda}{2}(\ldots)$. Throughout this chapter we use the loss $\tfrac12\|\cdot\|_2^2$ and weight decay $\tfrac\lambda2(\ldots)$, for which the convex program reads $\tfrac12\|\cdot\|_2^2 + \lambda\sum(\|u_i\|_2 + \|v_i\|_2)$ with no stray constants. Every numerical claim below was checked in this normalisation.

Three steps prove it:

1. Rewrite weight decay as an $\ell_1$ penalty on the output weights by rescaling each neuron (Section 20.7).
2. For fixed first-layer weights the remaining problem is convex in $W_2$; take its dual and see that the first layer now appears only inside an infinite family of constraints (Section 20.8).
3. Group the constraints by the on/off pattern of the ReLUs, which turns the infinite family into finitely many, and dualise again (Section 20.8).

The role of "the on/off pattern" needs a geometric idea first.

## 20.6 Activation patterns and hyperplane arrangements

### The real problem: the ReLU is not linear, but it is *piecewise* linear

The difficulty in $\sigma(Xw)$ with $\sigma(t) = \max(0, t)$ is the kink at zero. Look at what the kink does to one neuron with weight vector $w \in \mathbb{R}^d$ on the $n$ data points $x_1, \dots, x_n$ (the rows of $X$). Neuron output on point $j$ is $x_j^\top w$ if that number is nonnegative and $0$ otherwise. Collect the "on/off" decisions in a diagonal matrix:

$$
D(w) := \operatorname{diag}\bigl(\mathbf 1[x_1^\top w \ge 0],\ \dots,\ \mathbf 1[x_n^\top w \ge 0]\bigr), \qquad (Xw)_+ = D(w)\,X w .
$$

The second equality is a restatement of the definition: $D(w)$ keeps the entries of $Xw$ that are nonnegative and zeroes the others. It looks useless, because $D(w)$ itself depends on $w$. The key observation is that $D(w)$ can take only *finitely many* values, because it only records signs, and it stays constant while $w$ moves inside a region where no $x_j^\top w$ changes sign.

### Definitions and notation

The **activation pattern** of $w$ is the 0/1 vector on the diagonal of $D(w)$ (slides, p. 31 and 50 call these the sign patterns $\{\operatorname{sign}(Xw) : w \in \mathbb{R}^d\}$). Call $w$ *generic* if no data point lies exactly on its kink, i.e. $x_j^\top w \neq 0$ for every $j$. List the distinct matrices $D(w)$ over generic $w$ as $D_1, \dots, D_P$; these are the patterns we count and use. (Non-generic $w$ can produce extra 0/1 matrices, for example $w = 0$ always gives $D(0) = I$, but they add nothing, as the covering fact below shows.) For each $D_i$ define the polyhedral cone

$$
K_i := \bigl\{\,w \in \mathbb{R}^d : (2D_i - I)\,Xw \ge 0\,\bigr\}
$$

(componentwise). Row $j$ of this condition says $x_j^\top w \ge 0$ if $D_i$ has a 1 in position $j$, and $x_j^\top w \le 0$ if it has a 0. (The slide on p. 50 prints the second family of conditions as $(I - D_k)XW_k \ge 0$; for the points that are off the sign must be $\le$, which is what $(2D_i - I)Xw \ge 0$ says.) Two facts matter. First, the cones $K_1, \dots, K_P$ cover all of $\mathbb{R}^d$: a generic $w$ lies in the cone of its own pattern, and every $w$ is a limit of generic points (the hyperplanes $x_j^\top w = 0$ are thin sets), so it lies in one of the finitely many closed cones that contain those points. Second, on the cone $K_i$ the ReLU is *linear*: $(Xw)_+ = D_i X w$ for every $w \in K_i$. (Where $x_j^\top w = 0$ exactly, both tie conventions give $0$, so nothing changes.) The cones are the closed regions cut out of $\mathbb{R}^d$ by the hyperplanes $\{w : x_j^\top w = 0\}$, one per data point. This family of hyperplanes through the origin is a **hyperplane arrangement**, and its regions are the possible patterns.

### How many patterns are there?

The convex program of Section 20.5 has $2P$ blocks of variables, so $P$ matters a great deal.

> **Theorem 20.2 (number of patterns; slides p. 31)**
>
> If $X \in \mathbb{R}^{n\times d}$ has rank $r$, the number $P$ of activation patterns is at most $2\sum_{k=0}^{r-1}\binom{n-1}{k}$, which the slides write as $O\bigl((n/r)^{r}\bigr)$. Equality holds when the rows of $X$ are in general position (every $r$ of them are linearly independent).

(For $2 \le r \le n$ the standard estimate $\sum_{k\le s}\binom{N}{k} \le (eN/s)^s$, valid for $1 \le s \le N$, gives the explicit bound $P \le 2\bigl(e(n-1)/(r-1)\bigr)^{r-1}$: for fixed $r$ a polynomial in $n$ of degree $r - 1$. The slides' $O((n/r)^r)$ is a slightly coarser way of saying the same thing, with constants depending on $r$.)

*Proof of the formula in general position.* First, only the row space of $X$ matters: if $w''$ is in the null space of $X$ then $X(w' + w'') = Xw'$, so the patterns of $X$ are the regions cut out by $n$ hyperplanes through the origin of the $r$-dimensional row space, with normal vectors $x_1, \dots, x_n$. Write $R(n, r)$ for the number of regions cut out by $n$ hyperplanes through the origin of an $r$-dimensional space whose normals are in general position (any $\min(n, r)$ of them linearly independent). Two cases are trivial. If $r = 1$, the space is a line, every hyperplane is the single point $0$, and the line has two halves: $R(n, 1) = 2$. If $n = 1$, one hyperplane splits the space in two: $R(1, r) = 2$.

For the general step ($n, r \ge 2$) add the hyperplane $H_n = \{w: x_n^\top w = 0\}$ to an arrangement of the first $n-1$ hyperplanes. A region of the old arrangement is split in two by $H_n$ exactly when $H_n$ passes through it; otherwise it stays whole. The regions that $H_n$ passes through correspond one-to-one with the regions of the old arrangement *restricted to* $H_n$. Inside $H_n$, a space of dimension $r - 1$, the other $n-1$ hyperplanes cut out the hyperplanes $H_j \cap H_n$, whose normals are the projections of $x_j$ onto $H_n$. These projections are again in general position: if some $x_{j_1}, \dots, x_{j_k}$ together with $x_n$ are independent, their projections onto $H_n$ are independent. So the restricted arrangement has $R(n-1, r-1)$ regions. Therefore

$$
R(n, r) = R(n-1, r) + R(n-1, r-1).
$$

The formula $2\sum_{k<r}\binom{n-1}{k}$ satisfies the same recursion and the same boundary values: with $S(n, r) = \sum_{k<r}\binom{n-1}{k}$, Pascal's rule $\binom{n-1}{k} = \binom{n-2}{k} + \binom{n-2}{k-1}$ gives $S(n, r) = S(n-1, r) + S(n-1, r-1)$ term by term. So the two agree for all $n, r$. $\square$

When the rows are *not* in general position some hyperplanes coincide or intersect specially, and there are fewer regions; this is why the slides write "at most". In the plane ($d = 2$, $n$ distinct lines through the origin) the formula gives $2n$, which you can see directly: each line contributes two rays, there are $2n$ rays from the origin, and consecutive rays bound $2n$ sectors. Numerical checks in the verification script confirm $2n$ for random planar data ($n = 4, 5, 8$) and the counts $14$, $22$ and $32$ for $n = 4, 5, 6$ random points in $\mathbb{R}^3$, matching $2\sum_{k<3}\binom{n-1}{k}$.

> **Worked example 20.4: the slides' $n = 3$, $d = 2$ example**
>
> Take $x_1 = (2, 2)$, $x_2 = (3, 3)$, $x_3 = (1, 0)$, so $X = \begin{bmatrix} 2 & 2\\ 3 & 3\\ 1 & 0\end{bmatrix}$ (slides, p. 26 to 30). Write $s = w_1 + w_2$. Then $Xw = (2s,\ 3s,\ w_1)$.
>
> The first two data points are parallel, so their hyperplanes (here, lines in the $w$-plane) coincide: $\{s = 0\}$. The third gives the line $\{w_1 = 0\}$. Two distinct lines through the origin cut the plane into four sectors, and the signs of $(s, w_1)$ give four patterns:
>
> | Region | Signs | Active neurons | Pattern matrix $D$ |
> |---|---|---|---|
> | $s \ge 0,\ w_1 \ge 0$ | on, on, on | 1, 2, 3 | $D_1 = I$ |
> | $s \ge 0,\ w_1 \le 0$ | on, on, off | 1, 2 | $D_2 = \operatorname{diag}(1,1,0)$ |
> | $s \le 0,\ w_1 \ge 0$ | off, off, on | 3 | $D_4 = \operatorname{diag}(0,0,1)$ |
> | $s \le 0,\ w_1 \le 0$ | off, off, off | none | $D_3 = 0$ |
>
> (The labelling $D_1, D_2, D_3, D_4$ follows the slides.) The general-position bound $2(1 + 2) = 6$ is not reached because the first two rows are parallel; only $4$ patterns exist. The pattern $D_3 = 0$ makes the neuron identically zero, so it adds nothing to the model and the slides' convex program (p. 30) keeps only the three blocks $D_1$, $D_2$, $D_4$. Write $A_1 = D_1X = X$, $A_2 = D_2X = \begin{bmatrix}2&2\\3&3\\0&0\end{bmatrix}$ and $A_3 = D_4X = \begin{bmatrix}0&0\\0&0\\1&0\end{bmatrix}$. The program is
>
> minimise $\tfrac12\bigl\|\sum_{i=1}^3 A_i(u_i - v_i) - y\bigr\|_2^2 + \lambda\sum_{i=1}^3\bigl(\|u_i\|_2 + \|v_i\|_2\bigr)$ over $u_i, v_i\in\mathbb{R}^2$
>
> (in this chapter's normalisation; the slide prints the data term without the $\tfrac12$),
>
> subject to $u_i, v_i \in K_i$: $\ u_1, v_1$ in $\{s \ge 0, w_1 \ge 0\}$; $\ u_2, v_2$ in $\{s \ge 0, w_1 \le 0\}$; $\ u_3, v_3$ in $\{s \le 0, w_1 \ge 0\}$. (The third block is $D_4$'s; the slides' notation $D_4X u_3$ pairs block 3 with pattern $D_4$.) Every feasible point is a network: $u_i$ is a neuron with positive output weight that is on exactly where $D_i$ says, and $v_i$ is its negative twin.

The figure shows this arrangement in the $w$-plane. Each region carries its pattern matrix.

<!-- visual:f20-1 -->

Notice in the figure that the two lines meet only at the origin and that rotating a unit vector $w$ once around the circle visits the four regions in a fixed cyclic order. Nothing else changes the pattern: only crossing a line does. The interactive below lets you drag $w$ yourself and watch which data points switch on and off.

<!-- visual:i20-2 -->

## 20.7 Scaling variables: weight decay becomes an $\ell_1$ penalty

The nonconvex problem penalises the *squared* size of every weight. The convex program penalises *unsquared* group norms. The bridge is a rescaling symmetry of ReLU networks. The ReLU is **positively homogeneous**: $\sigma(t z) = t\,\sigma(z)$ for $t > 0$. So multiplying a neuron's input weights by $1/\alpha$ and its output weight by $\alpha$ leaves the function unchanged:

$$
\sigma\!\bigl(X w_j/\alpha\bigr)\,(a_j\alpha) = \sigma(Xw_j)\,a_j \qquad (\alpha > 0).
$$

Here and below we write $w_j$ for column $j$ of $W_1$ and $a_j$ for the entry $j$ of $W_2$. The slides call $w_j/\alpha_j$ and $a_j\alpha_j$ the scaled variables (p. 46).

> **Lemma 20.3 (weight decay equals an $\ell_1$ penalty; slides p. 45 to 47)**
>
> The minimum over all $W_1, W_2$ of $\tfrac12\bigl\|\sum_{j=1}^m \sigma(Xw_j)\,a_j - y\bigr\|_2^2 + \tfrac\lambda2\sum_{j=1}^m\bigl(\|w_j\|_2^2 + a_j^2\bigr)$ equals the minimum, over unit vectors $w_1, \dots, w_m$ and all $a\in\mathbb{R}^m$, of $\tfrac12\bigl\|\sum_{j=1}^m \sigma(Xw_j)\,a_j - y\bigr\|_2^2 + \lambda\sum_{j=1}^m |a_j|$.

*Proof.* Neurons with $w_j = 0$ contribute nothing to the output and only cost, so we may discard them. For a neuron with $w_j \neq 0$ and $a_j \neq 0$ the output depends on the pair $(w_j, a_j)$ only through the product, in the sense that all rescalings $(w_j/\alpha, a_j\alpha)$ with $\alpha > 0$ give the same output. Among them, the penalty is $\tfrac\lambda2\bigl(\|w_j\|^2/\alpha^2 + a_j^2\alpha^2\bigr)$. For two positive numbers $p, q$ we have $p + q \ge 2\sqrt{pq}$ (because $(\sqrt p - \sqrt q)^2 \ge 0$), with equality exactly when $p = q$. Taking $p = \|w_j\|^2/\alpha^2$ and $q = a_j^2\alpha^2$,

$$
\frac{\|w_j\|^2}{\alpha^2} + a_j^2\alpha^2 \ \ge\ 2\,\|w_j\|\,|a_j|, \qquad \text{with equality when } \alpha^2 = \frac{\|w_j\|}{|a_j|}.
$$

So for fixed output the cheapest penalty is $\lambda\,\|w_j\|\,|a_j|$ per neuron. Now we compare the two problems directly; call the weight-decay problem (A) and the $\ell_1$ problem (B).

*(A) is at least (B).* Take any $(W_1, W_2)$. For a neuron with $w_j \neq 0$ put $\hat w_j = w_j/\|w_j\|$ and $a_j' = \|w_j\|\,a_j$; for a neuron with $w_j = 0$ take any unit vector $\hat w_j$ and $a_j' = 0$. By homogeneity $\sigma(Xw_j)a_j = \sigma(X\hat w_j)\,a_j'$ in both cases (both sides are $0$ when $w_j = 0$), so the data term is unchanged. The penalty can only go down: $\tfrac\lambda2(\|w_j\|^2 + a_j^2) \ge \lambda\|w_j\|\,|a_j| = \lambda|a_j'|$ by the inequality $p + q \ge 2\sqrt{pq}$ above (with $\alpha = 1$). So every point of (A) gives a point of (B) with an objective no larger.

*(B) is at least (A).* Take unit vectors $\hat w_j$ and any $a'$. Put $w_j = \sqrt{|a_j'|}\,\hat w_j$ and $a_j = a_j'/\sqrt{|a_j'|}$ (both $0$ if $a_j' = 0$). Then $\sigma(Xw_j)a_j = \sigma(X\hat w_j)\sqrt{|a_j'|}\cdot a_j'/\sqrt{|a_j'|} = \sigma(X\hat w_j)a_j'$, and $\tfrac\lambda2(\|w_j\|^2 + a_j^2) = \tfrac\lambda2(|a_j'| + |a_j'|) = \lambda|a_j'|$. So every point of (B) gives a point of (A) with the same objective.

The two inequalities together give equality of the minima (both are attained: each objective is continuous and grows without bound as the free weights grow). $\square$

(The slides, p. 45, print the weight decay as $\lambda(\|W_1\|_F^2 + \|W_2\|_F^2)$; with that constant the right side would carry $2\lambda\sum_j|a_j|$. The $\tfrac\lambda2$ above is what makes the stated equality exact.)

> **Worked example 20.5: the rescaling in numbers**
>
> One neuron with $w = (6, 8)$ and $a = 0.5$ (so $\|w\| = 10$). Its weight-decay cost is $\|w\|^2 + a^2 = 100 + 0.25 = 100.25$. Rescale with $\alpha = 10$ to unit input weight: $\tilde w = (0.6, 0.8)$ and $\tilde a = 5$; the output is unchanged (for any $x$, $\sigma(x^\top w)\cdot 0.5 = \sigma(x^\top\tilde w)\cdot 5$) and the cost is $1 + 25 = 26$. The balanced rescaling is $\alpha^2 = \|w\|/|a| = 20$: then $\|w\|^2/\alpha^2 = 5$ and $a^2\alpha^2 = 5$, cost $10 = 2\|w\||a|$, the minimum. In the unit-norm form this neuron costs $\lambda|a'| = 5\lambda$, which is exactly $\tfrac\lambda2\cdot 10$.

The lemma explains the shape of the convex program. The factor $|a_j|$ is an $\ell_1$ norm of the output weights; $\ell_1$ norms switch coordinates off exactly (Section 20.4), so the optimal network will use *few* neurons. It also moves the first-layer weights to the unit sphere, where they appear inside the constraints of the next section.

## 20.8 Convex duality of neural networks

### Step 1: fix the first layer, dualise the rest

By Lemma 20.3 we want

$$
p_{\text{non-convex}} = \min_{\|w_j\|_2=1}\ \underbrace{\min_{a\in\mathbb{R}^m}\ \tfrac12\|B a - y\|_2^2 + \lambda\|a\|_1}_{P(w_1,\dots,w_m)},
\qquad B = \bigl[(Xw_1)_+,\ \dots,\ (Xw_m)_+\bigr]\in\mathbb{R}^{n\times m}.
$$

For fixed $w_j$ the inner problem is a lasso problem in $a$ (slides p. 44, "inner minimisation over $W_2$ is convex for fixed $W_1$, but not jointly convex"). Introduce the prediction vector $r = Ba$ as a new variable with the constraint $r = Ba$, and a multiplier $\nu\in\mathbb{R}^n$ for it. The Lagrangian is $\tfrac12\|r - y\|^2 + \lambda\|a\|_1 + \nu^\top(Ba - r)$, and the dual function is the minimum over $(r, a)$.

*Minimise over $r$:* the derivative $r - y - \nu = 0$ gives $r = y + \nu$, and the value is $\tfrac12\|\nu\|^2 - \nu^\top(y + \nu) = -\tfrac12\|\nu\|^2 - \nu^\top y$.

*Minimise over $a$:* $\lambda\|a\|_1 + (B^\top\nu)^\top a$ equals $0$ if $\|B^\top\nu\|_\infty \le\lambda$ (take $a = 0$; every other $a$ gives something $\ge 0$ by Hölder's inequality $|(B^\top\nu)^\top a| \le \|B^\top\nu\|_\infty\|a\|_1$) and $-\infty$ otherwise.

Write $v = -\nu$ and complete the square, $-\tfrac12\|v\|^2 + v^\top y = \tfrac12\|y\|^2 - \tfrac12\|v - y\|^2$. The inner problem has only a linear equality constraint, so strong duality holds, and

$$
P(w_1,\dots,w_m) = \max_{v\in\mathbb{R}^n}\ \tfrac12\|y\|_2^2 - \tfrac12\|v - y\|_2^2 \quad\text{s.t.}\quad \bigl|v^\top (Xw_j)_+\bigr| \le \lambda,\ \ j = 1,\dots,m .
$$

(The slides print the dual objective as $-\tfrac12\|v - y\|^2$; the two differ by the constant $\tfrac12\|y\|^2$, which does not change the maximiser. We keep the constant so that dual values can be compared directly with primal values.)

### Step 2: swap min and max, and let the neurons range over the whole sphere

Now $p_{\text{non-convex}} = \min_{\|w_j\|=1}\max_{v \text{ feasible for } w}(\ldots)$. A minimum of maxima is at least a maximum of minima (this is weak duality). A vector $v$ that satisfies $|v^\top (Xw)_+| \le \lambda$ for *every* unit vector $w$ is feasible whichever neurons are chosen, so

$$
p_{\text{non-convex}} \ \ge\ D := \max_{v}\ \tfrac12\|y\|_2^2 - \tfrac12\|v - y\|_2^2 \quad\text{s.t.}\quad \bigl|v^\top (Xw)_+\bigr| \le \lambda \ \ \forall\, w:\ \|w\|_2 = 1 .
$$

(slides, p. 49). The problem for $D$ is convex: a concave function of $v$ over an intersection of slabs, one slab per $w$. It has $n$ variables and *infinitely many* constraints, a **semi-infinite program** (slides, p. 49). The number of neurons $m$ has disappeared.

### Step 3: finitely many constraints

Fix a pattern $D_i$ and its cone $K_i$. For $w \in K_i$ the constraint reads $|v^\top D_i X w| \le \lambda$. If it holds on the unit sphere it holds on the whole unit ball (scaling $w$ by $t \in [0,1]$ scales the left side by $t$). Since the cones $K_i$ cover $\mathbb{R}^d$, the infinitely many constraints are equivalent to $2P$ convex constraints, two for each pattern:

$$
\max_{w\in K_i,\ \|w\|_2\le 1}\ \pm\,v^\top D_i X w \ \le\ \lambda, \qquad i = 1,\dots,P .
$$

This is the content of the slides' "representing constraints" (p. 50).

### Step 4: dualise again (the bidual)

Attach a multiplier to every constraint of $D$. Because there are infinitely many constraints, the multipliers are nonnegative measures $\mu_+, \mu_-$ on the unit sphere. The Lagrangian is

$$
\mathcal L(v;\mu_\pm) = \tfrac12\|y\|^2 - \tfrac12\|v - y\|^2 + \int \bigl(\lambda - v^\top (Xw)_+\bigr)\,d\mu_+(w) + \int\bigl(\lambda + v^\top (Xw)_+\bigr)\,d\mu_-(w).
$$

Write $r = \int (Xw)_+\,d(\mu_+ - \mu_-)(w)$ for the "prediction vector" generated by the measures. The terms linear in $v$ are $-v^\top r$, so $\max_v\mathcal L$ is attained where $-(v - y) - r = 0$, i.e. $v = y - r$, and its value is

$$
\tfrac12\|y\|^2 - \tfrac12\|r\|^2 - (y - r)^\top r + \lambda\bigl(\|\mu_+\| + \|\mu_-\|\bigr) = \tfrac12\|r - y\|_2^2 + \lambda\bigl(\|\mu_+\| + \|\mu_-\|\bigr),
$$

where $\|\mu\|$ denotes total mass. So the dual of the dual is

$$
\min_{\mu_\pm\ge 0}\ \tfrac12\Bigl\|\int (Xw)_+\,d(\mu_+ - \mu_-)(w) - y\Bigr\|_2^2 + \lambda\bigl(\|\mu_+\| + \|\mu_-\|\bigr).
$$

This is an *infinitely wide* network: a mixture of ReLU neurons with positive weights $\mu_+$ and negative weights $\mu_-$, penalised by the total mass (an $\ell_1$ norm on the output weights). Now group by pattern. The cones overlap only on their boundaries, so split the sphere into disjoint pieces $S_1, \dots, S_P$ with $S_i \subseteq K_i$ (assign each boundary point to just one of the cones that contain it). Put $u_i = \int_{S_i} w\,d\mu_+(w)$ and $v_i = \int_{S_i} w\,d\mu_-(w)$ (we rename: these $v_i$ are cone vectors, not the dual variable above). Since $(Xw)_+ = D_iXw$ on $S_i \subseteq K_i$,

$$
\int_{S_i} (Xw)_+\,d\mu_\pm = D_iX\,u_i \ \text{ (resp. } D_iXv_i).
$$

Each $u_i$ lies in $K_i$, because it is a nonnegative combination of points of the closed convex cone $K_i$. The mass needed to produce a given $u_i$ is at least $\|u_i\|_2$, because $\|\int w\,d\mu\| \le \int\|w\|\,d\mu = \int d\mu$ on the unit sphere. And that mass is enough: put all of it on one point $u_i/\|u_i\|$ (which lies in the cone $K_i$) with weight $\|u_i\|$. Hence the infinite-dimensional problem collapses to the finite one,

$$
p_{\text{convex}} = \min_{u_i,\,v_i\in K_i}\ \tfrac12\Bigl\|\sum_{i=1}^P D_iX(u_i - v_i) - y\Bigr\|_2^2 + \lambda\sum_{i=1}^P\bigl(\|u_i\|_2 + \|v_i\|_2\bigr),
$$

the program announced in Theorem 20.1 (slides, p. 51).

> **Theorem 20.4 (exact convex reformulation; Pilanci and Ergen, ICML 2020, as presented in the slides)**
>
> Let $m$ be at least the number of nonzero blocks $u_i, v_i$ in some optimal solution of $p_{\text{convex}}$. Then $p_{\text{non-convex}} = D = p_{\text{convex}}$, and from an optimal $(u^\ast, v^\ast)$ an optimal network is obtained by one neuron per nonzero block: for a nonzero $u_i^\ast$ take $W_1 = u_i^\ast/\sqrt{\|u_i^\ast\|_2}$ and $W_2 = \sqrt{\|u_i^\ast\|_2}$; for a nonzero $v_i^\ast$ take $W_1 = v_i^\ast/\sqrt{\|v_i^\ast\|_2}$ and $W_2 = -\sqrt{\|v_i^\ast\|_2}$.

*Why the pieces fit.* The construction goes both ways. (1) Given any feasible $(u, v)$, the recovery map produces a network whose prediction is $\sum_i D_iX(u_i - v_i)$: indeed, for $u_i \in K_i$, $\sigma\bigl(X u_i/\sqrt{\|u_i\|}\bigr)\sqrt{\|u_i\|} = (Xu_i)_+ = D_iXu_i$, and its weight decay cost is $\tfrac\lambda2\bigl(\|u_i\|^2/\|u_i\| + \|u_i\|\bigr) = \lambda\|u_i\|$. So $p_{\text{non-convex}}(m) \le p_{\text{convex}}$ once $m$ is at least the number of nonzero blocks. (2) Step 2 gave $p_{\text{non-convex}}(m)\ge D$ for every $m$. (3) $D = p_{\text{convex}}$: the semi-infinite convex problem and its dual have no duality gap (slides, p. 49: "strong duality holds"). Chaining (1)–(3): $p_{\text{convex}} \ge p_{\text{non-convex}} \ge D = p_{\text{convex}}$, so all three are equal, and the network built in (1) from an optimal $(u^\ast, v^\ast)$ attains the common value, so it is optimal.

The slides cite (3) from the paper. Because Step 3 has already reduced $D$ to finitely many constraints, it follows from two standard facts, and we prove it here. Write $C_i = K_i\cap\{w : \|w\|_2\le 1\}$ and $h_i^\pm(v) = \max_{w\in C_i}\ \pm v^\top D_iXw$. By Step 3, $D$ is the finite convex program: maximise $f(v) = \tfrac12\|y\|^2 - \tfrac12\|v - y\|^2$ subject to $h_i^\pm(v)\le\lambda$, $i = 1,\dots,P$.

- *Slater's condition holds.* Each $h_i^\pm$ is a maximum of linear functions of $v$ over a compact set, hence convex and finite, and $v = 0$ satisfies every constraint strictly ($h_i^\pm(0) = 0 < \lambda$). So strong duality holds for this finite program: $D = \min_{\eta\ge 0}\max_v \mathcal L(v,\eta)$ with $\mathcal L(v,\eta) = f(v) + \sum_i\bigl[\eta_i^+(\lambda - h_i^+(v)) + \eta_i^-(\lambda - h_i^-(v))\bigr]$.
- *Computing the dual.* For $\eta\ge 0$, $\eta\,h_i^+(v) = \max_{u\in\eta C_i} v^\top D_iXu$ (scale $w$ by $\eta$), and similarly for $h_i^-$. Hence $\mathcal L(v,\eta)$ is the minimum, over $u_i\in\eta_i^+C_i$ and $u_i'\in\eta_i^-C_i$, of $\Phi = f(v) - v^\top\sum_i D_iX(u_i - u_i') + \lambda\sum_i(\eta_i^+ + \eta_i^-)$. The sets $\eta C_i$ are compact and convex, and $\Phi$ is concave in $v$ and linear in the $u$'s, so a minimax theorem (Sion's) lets us exchange $\max_v$ and $\min_u$. The maximum over $v$ is the computation in Step 4 above with $r = \sum_iD_iX(u_i - u_i')$, giving $\tfrac12\|r - y\|^2$. Finally $u_i\in\eta_i^+C_i$ means exactly $u_i\in K_i$ and $\|u_i\|\le\eta_i^+$, so the minimum over $\eta$ sets $\eta_i^+ = \|u_i\|$ and $\eta_i^- = \|u_i'\|$. What remains is $p_{\text{convex}}$ (with $u_i'$ playing the role of $v_i$).

So $D = p_{\text{convex}}$, and Theorem 20.4 is proved in full. (The measure computation above is the same calculation done with infinitely many multipliers; the finite version avoids having to justify duality for measures.) $\square$

> **Remark (how many neurons?).** Some optimal solution of $p_{\text{convex}}$ has at most $n + 1$ nonzero blocks, so $m = n + 1$ neurons always suffice (as does $m = 2P$, trivially). *Proof.* Let $(u^\ast, v^\ast)$ be optimal with penalty $t^\ast = \sum_i(\|u_i^\ast\| + \|v_i^\ast\|) > 0$ (if $t^\ast = 0$ the zero network is optimal) and prediction $r^\ast = \sum_iD_iX(u_i^\ast - v_i^\ast)$. Writing each nonzero block as its length times a unit vector, $r^\ast = \sum_k c_k s_k$ with $c_k > 0$, $\sum_k c_k = t^\ast$, and each $s_k$ of the form $\pm(Xw_k)_+$ with $w_k$ a unit vector in some cone. So $r^\ast/t^\ast$ lies in the convex hull of these finitely many points of $\mathbb{R}^n$, and by Carathéodory's theorem it is a convex combination of at most $n + 1$ of them: $r^\ast = t^\ast\sum_{k\in S}\theta_ks_k$ with $|S|\le n+1$, $\theta_k\ge 0$, $\sum\theta_k = 1$. Merge the neurons of $S$ that share a cone and a sign into one block, e.g. $u_i = \sum t^\ast\theta_kw_k$ over the positive neurons in $K_i$. This block lies in $K_i$ (a convex cone), produces $\sum t^\ast\theta_k(Xw_k)_+$, and has norm at most $\sum t^\ast\theta_k$ (triangle inequality). The new point has prediction $r^\ast$ and penalty at most $t^\ast$, so it is also optimal, and it has at most $n + 1$ nonzero blocks. $\square$ (In the 12-point experiment of Section 20.9, $n + 1 = 13$, and the largest number of nonzero blocks observed is $11$.)

> **Worked example 20.6: the whole chain on the slides' $X$, with $y = (1, 1, 2)$ and $\lambda = 1$**
>
> We solve the three-block program of Example 20.4 (the author's choice of $y$; the slides do not give labels). Numerically (ADMM, 20000 iterations, Chapter 10's method with a conic projection per block) the optimum is $p_{\text{convex}} = 1.6452$, with *one* nonzero block, $u = (0.6970,\ -0.2834)$ in the cone of $D_1 = I$, and all other blocks zero.
>
> - Prediction: $Xu = (2(0.4136),\ 3(0.4136),\ 0.6970) = (0.8272,\ 1.2408,\ 0.6970)$, all entries positive, so $u\in K_1$.
> - Objective: $\tfrac12\|Xu - y\|^2 = \tfrac12(0.1728^2 + 0.2408^2 + 1.3030^2) = 0.8928$ and $\lambda\|u\|_2 = 0.7524$; total $1.6452$.
> - Neuron: $\|u\| = 0.7524$, so $W_1 = u/\sqrt{0.7524} = (0.8035,\ -0.3267)$ and $W_2 = \sqrt{0.7524} = 0.8674$. Then $XW_1 = (0.9536,\ 1.4304,\ 0.8035)$, already positive, and multiplying by $0.8674$ returns $(0.8272,\ 1.2408,\ 0.6970)$. Its weight-decay cost is $\tfrac12(\|W_1\|^2 + W_2^2) = \tfrac12(0.7524 + 0.7524) = 0.7524$, matching $\lambda\|u\|$.
> - Dual certificate: $v = y - Xu = (0.1728,\ -0.2408,\ 1.3030)$. The constraint $\max_{\|w\|=1}|v^\top (Xw)_+|$ equals $1.0000 = \lambda$, attained at $w = u/\|u\|$, so the constraint is *tight exactly at the neuron we found* (complementary slackness). The dual value is $\tfrac12\|y\|^2 - \tfrac12\|Xu\|^2 = 3 - 1.3548 = 1.6452$, equal to the primal value: zero gap.
> - A gradient-trained network with $m = 3$ neurons, weight decay $\tfrac12\lambda(\ldots)$, momentum $0.9$, six random starts, ended at best at $1.6452$ as well, never below. No network can beat the convex value, since $p_{\text{non-convex}} \ge D = p_{\text{convex}}$.

<!-- visual:f20-2 -->

## 20.9 The regularization path and the largest useful $\lambda$

The optimal value $p(\lambda)$ of the convex program (or equivalently of the infinite-width network) is a minimum, over feasible points, of the functions $\lambda\mapsto \text{loss} + \lambda\cdot\text{penalty}$, each of which is *affine* in $\lambda$. A pointwise minimum of affine functions is concave. So $p(\lambda)$ is concave and nondecreasing in $\lambda$ (each affine piece has slope $\text{penalty}\ge 0$). If $(u^\ast, v^\ast)$ is optimal at $\lambda_0$, its affine function lies above $p$ and touches it at $\lambda_0$; so wherever $p$ is differentiable its slope equals the penalty $\sum_i(\|u_i^\ast\| + \|v_i^\ast\|)$ of the optimal solution. For $\lambda\to 0$, $p\to$ the best possible fit; for large $\lambda$, $p$ levels off at $\tfrac12\|y\|^2$, the cost of predicting zero.

When does the zero network become optimal? The zero solution has value $\tfrac12\|y\|^2$. The dual value $\tfrac12\|y\|^2 - \tfrac12\|v - y\|^2$ equals $\tfrac12\|y\|^2$ exactly at $v = y$, so zero is optimal precisely when $v = y$ is dual feasible:

$$
\lambda \ \ge\ \lambda_{\max} := \max_{\|w\|_2=1}\ \bigl|y^\top (Xw)_+\bigr| .
$$

For the slides' $X$ and $y = (1, 1, 2)$: $X^\top y = (7, 5)$. On the cone of $D_1 = I$ the quantity $y^\top Xw = (X^\top y)^\top w$ is maximised at the unit vector along $X^\top y$, namely $w = (7, 5)/\sqrt{74}$, which lies in that cone ($Xw > 0$). The maximum is $\|X^\top y\|_2 = \sqrt{74} = 8.6023$. The other cones give smaller values, and a numerical search over the circle gives the same number. So for $\lambda \ge 8.6023$ the optimal network is zero, and for any smaller $\lambda$ at least one neuron is on. The values below come from the convex program:

| $\lambda$ | 0.1 | 0.5 | 1 | 2 | 4 | 8 | $\ge 8.6023$ |
|---|---|---|---|---|---|---|---|
| $p(\lambda)$ | 0.2855 | 1.0753 | 1.6452 | 2.0984 | 2.5821 | 2.9930 | 3 |

(Figure 20.2 plots these values). The average slopes between consecutive grid points are $1.975$, $1.140$, $0.453$, $0.242$ and $0.103$, decreasing as concavity requires. They agree with the penalty $\|u^\ast\|_2$ of the optimal solution, which is the slope of $p$ at each grid point (wherever $p$ is differentiable there): it equals $2.3705$, $1.5839$, $0.7524$, $0.3187$ and $0.1863$ at $\lambda = 0.1, 0.5, 1, 2, 4$, and for the first four intervals each average slope lies between the penalties at the ends of its interval.

### A larger path (author's experiment)

*Beyond the course.* To see more than one neuron at a time I built a 12-point planar data set. Point $j = 0,\dots,11$ has angle $\theta_j = 2\pi(j + \tfrac12)/12 + 0.1\cos(7j)$ and radius $1 + 0.3\sin(3\theta_j)$, so the 12 points surround the origin and no two are parallel ($x_j = \text{radius}\cdot(\cos\theta_j, \sin\theta_j)$). The targets are $y = (Xw_a)_+ - 0.8\,(Xw_b)_+ + 0.5\,(Xw_c)_+$ with $w_a = (1, 0.5)$, $w_b = (-0.3, 1)$ and $w_c = (-1, -0.4)$ (a three-neuron teacher; $y_1,y_2,y_3 = 1.3331, 0.6732, 0.0107$). Generic planar data give $2n = 24$ patterns. Solving the convex program for a grid of $\lambda$:

| $\lambda$ | 0.001 | 0.01 | 0.05 | 0.1 | 0.2 | 0.4 | 0.8 | 1.6 | 3.2 |
|---|---|---|---|---|---|---|---|---|---|
| nonzero blocks (neurons) | 11 | 8 | 5 | 5 | 5 | 5 | 5 | 2 | 0 |
| $p(\lambda)$ | 0.0025 | 0.0247 | 0.1186 | 0.2274 | 0.4264 | 0.7594 | 1.2264 | 1.6737 | 1.9308 |

The largest useful value is $\lambda_{\max} = 2.8929$, so the last column is the zero network, with value $\tfrac12\|y\|^2 = 1.9308$. Read the first row from right to left: as $\lambda$ decreases from $\lambda_{\max}$, neurons appear (here $0 \to 2 \to 5 \to 8 \to 11$ on my coarse grid; the intermediate counts fall between grid points) and the training fit improves. The slides (p. 25) say that as $\lambda$ grows the number of nonzeros decreases and that solutions of the convex program trace out the optimal architectures with $m = 1, 2, \dots$ neurons. My grid is too coarse to see every size, and I make no claim about sizes that do not appear in the table; nor do I claim monotonicity beyond this grid.

<!-- visual:f20-4 -->

This is the interpretability payoff of the slides' conclusion. With a nonconvex network one trains a separate model for each width $m$ and hopes each run lands in a good valley. With the convex program a *single* family of problems, indexed by one number $\lambda$, produces the globally optimal network at each complexity level.

## 20.10 Computational complexity, convolutional arrangements, and approximations

### What the convex program costs

The convex program has one pair of blocks per activation pattern, so its size is set by $P$, and by Theorem 20.2 $P = O\bigl((n/r)^r\bigr)$ with $r = \operatorname{rank}(X)$. The slides (p. 32) compare three ways of training a network with $m$ ReLU neurons to global optimality: a combinatorial algorithm with cost $O(2^m n^{dm})$ (Arora et al., ICLR 2018), an approximate scheme with cost $O(2^{\sqrt m})$ (Goel et al., COLT 2017), and the convex program with cost $O\bigl((n/r)^r\bigr)$ times polynomial factors. The slides draw two conclusions: the convex program is polynomial in $n$ and $m$ for fixed rank $r$, and it is exponential in $d$ for full-rank data ($r = d$); the latter cannot be improved unless $\mathrm P = \mathrm{NP}$, even for $m = 1$.

Some numbers show what "polynomial for fixed $r$" means in practice. The pattern bound $2\sum_{k<r}\binom{n-1}{k}$ gives:

| $n$ | $r$ | pattern bound $P$ | order of magnitude |
|---|---|---|---|
| 100 | 5 | 7 852 352 | $10^{6.9}$ |
| 100 | 10 | 3 836 629 637 040 | $10^{12.6}$ |
| 1000 | 5 | 82 835 248 502 | $10^{10.9}$ |

For comparison the combinatorial formula with $m = 20$ neurons, $n = 100$ and $d = 5$ is $2^{20}\cdot 100^{100}\approx 10^{206}$. Both numbers are astronomically large next to the $100$ data points, but the first grows like a polynomial in $n$ of degree $r - 1$ (Theorem 20.2) and the second like an exponential in $m$. A fixed-degree polynomial is a very different animal from an exponential, and for small $r$ (planar or low-dimensional data) the convex program is entirely practical: for $d = 2$, $P \le 2n$.

### Convolutional networks

Image data have a very large ambient dimension but a very small filter. Partition the input as $X = [X_1, \dots, X_K]$ where each *patch matrix* $X_k\in\mathbb{R}^{n\times h}$ contains the $k$-th patch of every one of the $n$ images, and $h$ is the filter size. A convolutional neuron applies the *same* filter $w\in\mathbb{R}^h$ to every patch, so the relevant patterns are

$$
\bigl\{\bigl(\operatorname{sign}(X_k w)\bigr)_{k=1}^K : w\in\mathbb{R}^h\bigr\}.
$$

All $nK$ rows of the patch matrices are vectors in $\mathbb{R}^h$, and the patterns are the regions of an arrangement of $nK$ hyperplanes in $\mathbb{R}^h$, so Theorem 20.2 with rank $r = h$ bounds their number by $O\bigl((nK/h)^h\bigr)$ (slides, p. 33). The exponent is the *filter size*, not the image dimension $d = hK$. With $m = 1024$ filters of size $3\times 3$ ($h = 9$) the slides conclude that convolutional networks can be trained to global optimality in time polynomial in $n$, $m$ and $d$ (p. 34).

> **Worked example 20.7: convolutional patterns**
>
> Two images ($n = 2$), two patches each ($K = 2$), filter size $h = 2$, with patch matrices $X_1 = \begin{bmatrix}1&0\\0&1\end{bmatrix}$ and $X_2 = \begin{bmatrix}1&1\\-1&1\end{bmatrix}$ (row $j$ is image $j$). The four stacked rows $(1,0), (0,1), (1,1), (-1,1)$ are pairwise non-parallel, so they cut $\mathbb{R}^2$ into $2\cdot 4 = 8$ regions: $8$ patterns, as the formula $2nK$ predicts.
>
> Take $w = (1, -0.5)$. Patch 1 gives pre-activations $X_1w = (1, -0.5)$, so the pattern is $(1, 0)$; patch 2 gives $X_2 w = (0.5, -1.5)$, pattern $(1, 0)$. Summing the ReLU outputs over patches (sum pooling) gives image 1: $1 + 0.5 = 1.5$ and image 2: $0 + 0 = 0$. The same number comes from a *linear* formula inside the pattern's region: $\tilde X = \sum_k D_k X_k = \begin{bmatrix}1&0\\0&0\end{bmatrix} + \begin{bmatrix}1&1\\0&0\end{bmatrix} = \begin{bmatrix}2&1\\0&0\end{bmatrix}$ and $\tilde Xw = (1.5, 0)$.

*Beyond the course.* The slides state the pattern count and the polynomial-time conclusion for convolutional networks but not the convex program itself. The example suggests its shape for a sum-pooling architecture $f(x) = \sum_j a_j\sum_k \sigma(X_kw_j)$: on each region of the arrangement the model is linear in $w$, with design matrix $\tilde X_i = \sum_k D_{i,k}X_k$, so the program has the same form as in Section 20.8 with $D_iX$ replaced by $\tilde X_i$ and cones $(2D_{i,k} - I)X_kw\ge 0$ for every patch. I verified the linearity identity numerically, not the exactness of the reformulation; for that, follow the paper cited on the slides.

### Approximating the program

When $P$ is too large to list, the slides (p. 35) sample patterns instead: draw $u\sim\mathcal N(0, I)$ and use $D = \operatorname{diag}(\mathbf 1[Xu\ge 0])$, repeating until you have $p$ matrices, then solve the convex program restricted to those $p$ patterns. Restricting the feasible set can only raise the objective, so the sampled program gives an *upper bound* on $p_{\text{convex}}$ that improves as new patterns are found. The slides add that backpropagation on the nonconvex loss is itself a heuristic for the convex program (a descent method on a particular parametrisation of it).

*Beyond the course (author's experiment).* On the 12-point planar data of Section 20.9 with $\lambda = 0.05$ (optimum $0.11855$ using all $24$ patterns) I drew Gaussian directions, kept each new pattern with at least one active data point, and solved the restricted program:

| directions sampled | 3 | 5 | 10 | 50 | 200 |
|---|---|---|---|---|---|
| distinct patterns found (out of 24) | 2 | 4 | 6 | 20 | 23 |
| objective of restricted program | 1.0944 | 0.7548 | 0.1340 | 0.1186 | 0.1186 |

The objective falls monotonically and is already at the optimum to four digits with 20 of 24 patterns. Two patterns that cover very little of the circle are the last to be sampled; a pattern is found with probability proportional to the angular size of its region.

## 20.11 Numerical comparisons with gradient methods

### What the slides report

The slides (p. 36 to 38) summarise the experiments in four sentences. Backpropagation converges to a stationary point of the loss; the convex formulation returns the globally optimal network; the number of variables is larger in the convex formulation; and interior-point methods, proximal gradient and ADMM are very effective, the last two because the proximal map of the group-$\ell_1$ regulariser is closed form (the block soft thresholding of Section 20.4). Two figures follow.

The first (p. 37) is a toy planar data set ($d = 2$). It plots the training objective against iteration for ten random initialisations of stochastic gradient descent, with the convex program solved by an interior-point method as the reference "Optimal" line, once for $m = 8$ neurons and once for $m = 50$. The second (p. 38) is image classification on CIFAR-10 ($n = 50\,000$, $d = 3072$) and CIFAR-100, with test accuracy against wall-clock time; the legend lists SGD with step sizes $10^{-2}$, $5\cdot 10^{-3}$, $10^{-3}$, Adam with step sizes $5\cdot 10^{-4}$, $10^{-4}$, $5\cdot 10^{-5}$, and "Convex (Ours)". The text extraction of the slides keeps the axes and legends but not the curves, so I do not report final accuracies or claim which method wins on those plots; look at the figures themselves.

### An experiment you can check

*Beyond the course.* To get numbers I can verify I repeated the first experiment at small scale on the 12-point planar data set of Section 20.9, with $\lambda = 0.05$. The optimum of the convex program, which by Theorem 20.4 is also the best value any network of enough neurons can reach, is $0.11855$. I trained the nonconvex model $\tfrac12\|\sigma(XW_1)W_2 - y\|^2 + \tfrac\lambda2(\|W_1\|_F^2 + \|W_2\|_2^2)$ by full-batch gradient descent with momentum $0.9$, step $0.003$ and $20\,000$ iterations, from ten random initialisations (seeds $0, \dots, 9$, Gaussian initial weights scaled by $1/\sqrt d$ and $1/\sqrt m$):

| neurons $m$ | runs within $10^{-4}$ of the optimum | final values of the other runs |
|---|---|---|
| 3 | 6 of 10 | 0.5771, 0.5771, 1.5084, 1.5084 |
| 8 | 9 of 10 | 0.5491 |
| 50 | 10 of 10 | none |

Three observations. First, **no run ever went below $0.11855$**: the convex optimum is a lower bound for every network of every width, exactly as Section 20.8 says. Second, narrow networks get stuck: runs that stop at $0.5771$ or $1.5084$ stay there (continuing to $300\,000$ iterations changes the value only in the fifth decimal), far from optimal, and nothing in the training loss tells you so. They are not smooth stationary points: the gradient norm stays around $0.03$ to $0.2$ instead of shrinking, because some neuron has a data point sitting almost exactly on its kink ($|x_j^\top w|$ of order $10^{-4}$ to $10^{-3}$), where the loss is not differentiable, and the iterates chatter back and forth across the kink without making progress. Third, even $m = 8$ neurons, more than the number of nonzero blocks at the optimum (five at $\lambda = 0.05$), left one run stuck at $0.5491$. Having *enough* neurons for the optimum to exist is not enough for gradient descent to find it; very wide networks (here $m = 50$) are easier to train, as practitioners know.

The cost side is real as well. The nonconvex model with $m = 8$ has $(d + 1)m = 24$ variables; the convex program has $2Pd = 96$ variables and, in the code I used, $2P\cdot n$ sign constraints. Section 20.10 shows how the count scales.

<!-- visual:f20-3 -->

The figure shows each run's final objective as one dot, per width, against the convex optimum (the horizontal line). Notice that the stuck runs are the only dots above the line, none lie below it, and the number of stuck runs falls as the network widens.

## 20.12 Polynomial and quadratic activations

### Why a different treatment

For ReLU networks the combinatorial structure (patterns) is the price of exactness. A polynomial activation $\sigma(t) = at^2 + bt + c$ has no kinks and therefore no patterns; the convex reformulation is instead a *semidefinite program*, polynomial in $(n, d, m)$ (slides p. 39, Bartan and Pilanci, 2021, "Neural spectrahedra and semidefinite lifts"). The setting is the one we used in Lemma 20.3, with unit-norm first-layer weights and an $\ell_1$ penalty on the output weights:

$$
p_{\text{non-convex}} = \min_{\|w_j\|_2 = 1,\ a}\ L\bigl(\sigma(XW_1)\,a,\ y\bigr) + \lambda\|a\|_1 ,
$$

where $W_1 = [w_1, \dots, w_m]$ and $\sigma$ acts entrywise.

### The quadratic activation: nuclear norm

Take $\sigma(t) = t^2$. The prediction at a data point $x$ is

$$
\sum_{j=1}^m a_j (x^\top w_j)^2 = x^\top\Bigl(\sum_{j=1}^m a_j w_jw_j^\top\Bigr)x = \langle xx^\top, Z\rangle, \qquad Z := \sum_{j=1}^m a_j w_jw_j^\top .
$$

So the network is *linear* in the symmetric matrix $Z$. Every symmetric $Z$ arises this way: its eigendecomposition $Z = \sum_{i=1}^d \alpha_i q_iq_i^\top$ has unit eigenvectors $q_i$, so it is a network with $d$ neurons, $w_i = q_i$ and $a_i = \alpha_i$. The cheapest representation of a given $Z$ has penalty equal to its **nuclear norm** $\|Z\|_\ast$, the sum of the absolute values of the eigenvalues of a symmetric matrix.

> **Lemma 20.5 (cheapest representation)**
>
> For unit vectors $w_j$ and real numbers $a_j$, $\bigl\|\sum_j a_jw_jw_j^\top\bigr\|_\ast \le \sum_j|a_j|$, with equality for the eigendecomposition of $Z$.

*Proof.* The nuclear norm is a norm, so the triangle inequality gives $\|\sum_j a_jw_jw_j^\top\|_\ast \le \sum_j|a_j|\,\|w_jw_j^\top\|_\ast$. The matrix $w_jw_j^\top$ has one nonzero eigenvalue, equal to $\|w_j\|^2 = 1$, so its nuclear norm is $1$. For the eigendecomposition the eigenvalues are $\alpha_i$ and $\sum_i|\alpha_i| = \|Z\|_\ast$ by definition. $\square$

Therefore, provided the network has at least $m \ge d$ neurons (so that every symmetric $Z$, which has at most $d$ eigenvalues, is representable),

$$
p_{\text{non-convex}} = p_{\text{convex}} = \min_{Z\in\mathbb{S}^d}\ L(\hat y(Z), y) + \lambda\|Z\|_\ast, \qquad \hat y_i(Z) = x_i^\top Z x_i
$$

(the slides write it as $L(Z, y) + \lambda\|Z\|_\ast$, p. 40). With fewer neurons the network can only produce matrices of rank at most $m$, and the equality needs $m$ at least the rank of an optimal $Z$. The nuclear norm "promotes low-rank solutions" (the analogue of $\ell_1$ promoting sparse vectors; see Chapter 13), and a rank-$k$ solution is a $k$-neuron network. The weights are recovered from the eigenvalue decomposition $Z = \sum_i\alpha_iu_iu_i^\top$: first-layer weights $u_i$, output weights $\alpha_i$. For least squares the problem can be solved by proximal gradient, where the proximal map of $\lambda\|\cdot\|_\ast$ is soft thresholding of the eigenvalues.

> **Worked example 20.8: an exactly solvable quadratic network**
>
> Take the three inputs $x_1 = (1, 0)$, $x_2 = (0, 1)$, $x_3 = (1, 1)$ and targets $y = (1, -2, 3)$. For a symmetric $Z = \begin{bmatrix} z_{11} & z_{12}\\ z_{12} & z_{22}\end{bmatrix}$ the predictions are $x_1^\top Zx_1 = z_{11}$, $x_2^\top Zx_2 = z_{22}$ and $x_3^\top Zx_3 = z_{11} + 2z_{12} + z_{22}$. Requiring them to equal $y$ gives $z_{11} = 1$, $z_{22} = -2$ and $1 + 2z_{12} - 2 = 3$, so $z_{12} = 2$: the unique matrix is $Z = \begin{bmatrix}1&2\\2&-2\end{bmatrix}$. (Three independent equations in three unknowns, so there is no freedom for the nuclear norm to exploit; it only has to be computed. This is the exact-fit problem, i.e. the limit $\lambda \to 0$; with $\lambda > 0$ the penalised optimum would trade a little misfit for a smaller nuclear norm.)
>
> The eigenvalues satisfy $\operatorname{tr} Z = -1$ and $\det Z = -2 - 4 = -6$, so $\mu^2 + \mu - 6 = 0$ and $\mu = 2$ or $\mu = -3$. Eigenvectors: for $\mu = 2$, solving $(Z - 2I)q = \begin{bmatrix}-1&2\\2&-4\end{bmatrix}q = 0$ gives $q\propto(2, 1)$; for $\mu = -3$, $\begin{bmatrix}4&2\\2&1\end{bmatrix}q = 0$ gives $q\propto(-1, 2)$. Normalised, $w_1 = (2, 1)/\sqrt5$ with $a_1 = 2$ and $w_2 = (-1, 2)/\sqrt5$ with $a_2 = -3$. The nuclear norm is $2 + 3 = 5 = \|a\|_1$.
>
> Check: $f(x) = 2(x^\top w_1)^2 - 3(x^\top w_2)^2$ gives $f(x_1) = 2\cdot\tfrac45 - 3\cdot\tfrac15 = 1$, $f(x_2) = 2\cdot\tfrac15 - 3\cdot\tfrac45 = -2$, $f(x_3) = 2\cdot\tfrac95 - 3\cdot\tfrac15 = 3$, as required.

*Beyond the course (author's experiment).* The slides' toy problem (p. 42) has $n = 100$, $d = 10$ and $m = 10$ planted neurons. I built a similar one: Gaussian inputs, ten planted unit directions with Gaussian output weights, proximal gradient with eigenvalue soft thresholding, $\lambda = 10^{-3}$, $30\,000$ iterations. The recovered matrix has relative error $1.9\cdot 10^{-5}$ in Frobenius norm. Its nuclear norm is $6.70$ while the planted network's $\ell_1$ norm $\sum_j|a_j|$ is $8.16$: the convex solution represents the same function more cheaply, because the planted directions are not orthogonal and the eigendecomposition gives a different, cheaper set of neurons. So the convex solver does not return the *planted* neurons, it returns the cheapest ones. (With $n = 100$ above $d(d+1)/2 = 55$ unknowns the problem is overdetermined and recovery of $Z$ is mostly linear algebra; the nuclear norm matters when $n$ is smaller or the labels are noisy.)

### General polynomial activations: a semidefinite lift

For $\phi(t) = at^2 + bt + c$ the slides (p. 41) give the convex program

$$
\min_Z\ L(\hat y, y) + \lambda Z_4 \quad\text{s.t.}\quad \hat y_i = a\,x_i^\top Z_1x_i + b\,x_i^\top Z_2 + cZ_4,\ \ Z = \begin{bmatrix}Z_1 & Z_2\\ Z_2^\top & Z_4\end{bmatrix}\succeq 0,\ \ \operatorname{tr}(Z_1) = Z_4 .
$$

The reason it matches the network: if a network has unit $w_j$ and nonnegative output weights $\alpha_j\ge 0$, then $Z = \sum_j\alpha_j\begin{bmatrix}w_j\\1\end{bmatrix}\begin{bmatrix}w_j\\1\end{bmatrix}^\top$ is positive semidefinite, has blocks $Z_1 = \sum_j\alpha_jw_jw_j^\top$, $Z_2 = \sum_j\alpha_jw_j$, $Z_4 = \sum_j\alpha_j$, satisfies $\operatorname{tr}Z_1 = \sum_j\alpha_j\|w_j\|^2 = Z_4$, and its prediction $a\,x^\top Z_1x + b\,x^\top Z_2 + cZ_4 = \sum_j\alpha_j\phi(x^\top w_j)$ is the network's. The objective $\lambda Z_4 = \lambda\sum_j\alpha_j$ is the $\ell_1$ penalty. The verification script checks all these identities on random instances. For the special case $a = 1$, $b = c = 0$ the program reduces to $\hat y_i = x_i^\top Z_1x_i$ with $Z_1\succeq 0$ and penalty $\lambda\operatorname{tr}Z_1 = \lambda\|Z_1\|_\ast$, the positive-weight version of the quadratic case above.

> **Warning: limits of what I derived.**
> The direction "every network gives a feasible $Z$" is shown above. The converse (every feasible $Z$ is attained by a network with polynomially many neurons) is the theorem the slides cite and requires a rank-reduction argument I have not reproduced. Also, the lift as printed covers nonnegative output weights; how negative output weights are treated is not on the slides and I do not claim it here.

The slides' numerical pages (p. 42 and 43) show a quadratic-activation experiment ($n = 100$, $d = 10$, $m = 10$ planted neurons) in which a marker shows the time the convex solver took, and a polynomial-activation experiment; the curves are not recoverable from the text, so I report no numbers for them.

## 20.13 Batch normalisation, three layers, and interpretation

The slides' "extra slides" extend the same construction in three directions. I describe what they state and mark what I did not verify.

### Batch normalisation

A batch-norm layer transforms a batch of $n$ values $x$ to have mean zero and unit standard deviation (up to the conventional factor) and then applies two trainable parameters $\alpha$ and $\gamma$:

$$
\operatorname{BN}_{\alpha,\gamma}(x) = \frac{(I - \tfrac1n\mathbf 1\mathbf 1^\top)\,x}{\bigl\|(I - \tfrac1n\mathbf 1\mathbf 1^\top)x\bigr\|_2}\,\gamma + \alpha .
$$

> **Worked example 20.9: batch norm on one batch**
>
> For the batch $x = (1, 2, 6)$ the mean is $3$, the centred vector is $(-2, -1, 3)$ with norm $\sqrt{14}$, so $\operatorname{BN}_{0,1}(x) = (-0.5345,\ -0.2673,\ 0.8018)$: sum zero, norm one. With $\gamma = 2$ and $\alpha = 0.5$ the output is $(-0.5690,\ -0.0345,\ 2.1036)$.

For a two-layer ReLU network with batch norm after the hidden layer, the slides (p. 60, Ergen et al., "Demystifying batch normalization in ReLU networks", 2021) state the equivalent convex problem

$$
\min_{w_i, v_i\in K_i}\ \Bigl\|\sum_{i=1}^P U_i(w_i - v_i) - y\Bigr\|_2^2 + \lambda\sum_{i=1}^P\bigl(\|w_i\|_2 + \|v_i\|_2\bigr),\qquad D_iX = U_i\Sigma_iV_i^\top\ \text{(SVD)},
$$

and summarise it as "BatchNorm extracts singular vectors": the matrices $D_iX$ of the unnormalised problem are replaced by their orthonormal left singular factors $U_i$. I have not derived this and the slides give no further explanation, so I do not claim to explain *why* it helps training.

### Three-layer networks

For three layers the slides (p. 61, Ergen and Pilanci, ICLR 2021, "Convex optimization of two- and three-layer networks in polynomial time") give a convex problem in which every term is indexed by a *pair* of patterns, one from each ReLU layer:

$$
\min\ \tfrac12\Bigl\|\sum_{i,j=1}^{P} D_iD_jX\bigl(\tilde W_{ij} - \tilde W'_{ij}\bigr) - y\Bigr\|_2^2 + \tfrac\beta2\sum_{i,j=1}^{P}\bigl(\|\tilde W_{ij}\|_F + \|\tilde W'_{ij}\|_F\bigr),
$$

with the sign constraints $\{\tilde W_{ij}, \tilde W'_{ij}\}\in K$ of the first two layers. The number of blocks grows from $2P$ to about $2P^2$: depth multiplies the polynomial. The product $D_iD_j$ of two 0/1 diagonal matrices is again a 0/1 diagonal matrix (it keeps the data points that are on for both patterns), so each block is a convex problem of the same kind as before. The exact definition of the sets and the nonconvex objective are given in the paper; the printed slide is not legible enough in extraction for me to reproduce every symbol, so treat the display above as the slide's structure, not as a verified statement.

### Interpretation

The slides (p. 59) simply display the convex program under the heading "Interpreting neural networks". What the structure offers is this. Each block $(u_i, v_i)$ belongs to one activation pattern $D_i$, i.e. to a definite subset of the training data on which that neuron is "on". A nonzero block says: *this neuron fires exactly on this set of data points, with these weights*. In Example 20.6 the one neuron that survives fires on all three data points ($D_1 = I$). Compared with a trained black box this gives a readable list of "rules", one per nonzero block, which is the sense in which the slides call convex models transparent and interpretable (p. 52).

## 20.14 Convex generative adversarial networks

A **Wasserstein GAN** trains a generator $G_{\theta_g}$ and a discriminator $D_{\theta_d}$, both networks, by the game

$$
p^\ast = \min_{\theta_g}\max_{\theta_d}\ \mathbb{E}_{x\sim p_x}\bigl[D_{\theta_d}(x)\bigr] - \mathbb{E}_{z\sim p_z}\bigl[D_{\theta_d}(G_{\theta_g}(z))\bigr]
$$

(slides, p. 62). The discriminator tries to give high scores to real data $x$ and low scores to generated data $G(z)$; the generator tries to fool it. The slides take a two-layer ReLU generator $G(\tilde Z) = (\tilde Z\tilde W_1)_+\tilde W_2$ and a *quadratic-activation* discriminator $D(\tilde X) = (\tilde X\tilde V_1)^2\tilde V_2$ (p. 63), where tildes denote the data matrices. With a quadratic discriminator the game is convex-concave, and it is solved in two stages.

1. Find the generator *output* matrix $\tilde G^\ast = \arg\min\|\tilde G\|_F^2$ subject to $\|\tilde X^\top\tilde X - \tilde G^\top\tilde G\|_2\le\beta_d$. The constraint says the generated second-moment matrix must match the data's second-moment matrix to within $\beta_d$ in spectral norm, the discriminator's tolerance.
2. Find the weights of a ReLU network that produce this output, $\min\|\tilde W_1\|_F^2 + \|\tilde W_2\|_F^2$ subject to $\tilde G^\ast = (\tilde Z\tilde W_1)_+\tilde W_2$. This is a two-layer ReLU training problem, solved by the convex program of Section 20.8 ("as shown earlier", p. 64).

Stage 1 has a closed form (p. 64): if $\tilde X = \tilde U\tilde\Sigma\tilde V^\top$ is the SVD of $\tilde X$, then

$$
\tilde G^\ast = \bigl(\tilde\Sigma^2 - \beta_dI\bigr)_+^{1/2}\,\tilde V^\top ,
$$

so the generator keeps each singular direction of the data but shrinks its energy $\sigma_i^2$ by $\beta_d$ (and drops it entirely if $\sigma_i^2\le\beta_d$). This is *singular value thresholding*.

*Proof of optimality.* Let $S = \tilde X^\top\tilde X$ and $M = \tilde G^\top\tilde G\succeq 0$, so $\|\tilde G\|_F^2 = \operatorname{tr}M$. The constraint $\|S - M\|_2\le\beta_d$ implies $S - M\preceq\beta_dI$, i.e. $M\succeq S - \beta_dI$. Let $\Pi$ be the orthogonal projector onto the eigenspace of $S - \beta_dI$ with positive eigenvalues. Since $M\succeq 0$, $\operatorname{tr}M\ge\operatorname{tr}(\Pi M\Pi)$ (the dropped part, $\operatorname{tr}((I-\Pi)M)$, is $\ge0$), and since $M\succeq S - \beta_dI$, $\operatorname{tr}(\Pi M\Pi)\ge\operatorname{tr}(\Pi(S - \beta_dI)\Pi) = \operatorname{tr}\,(S - \beta_dI)_+$. So every feasible $M$ has trace at least $\operatorname{tr}(S - \beta_dI)_+$. The choice $M = \tilde V(\tilde\Sigma^2 - \beta_dI)_+\tilde V^\top$ attains it and is feasible, since $S - M = \tilde V\min(\tilde\Sigma^2,\beta_d)\tilde V^\top$ has spectral norm at most $\beta_d$. $\square$

> **Worked example 20.10: singular value thresholding**
>
> Let $\tilde X = \begin{bmatrix}2&1\\0&1\end{bmatrix}$ and $\beta_d = 1$. Then $S = \tilde X^\top\tilde X = \begin{bmatrix}4&2\\2&2\end{bmatrix}$ with $\operatorname{tr}S = 6$ and $\det S = 4$, so its eigenvalues solve $\mu^2 - 6\mu + 4 = 0$: $\mu = 3\pm\sqrt5 = 5.2361$ and $0.7639$. Subtracting $\beta_d = 1$ and keeping the positive part leaves $4.2361$ and $0$: $M$ has rank one and $\|\tilde G^\ast\|_F^2 = \operatorname{tr}M = 2 + \sqrt5 = 4.2361$. The constraint is tight: $S - M$ has eigenvalues $\min(5.2361, 1) = 1$ and $\min(0.7639, 1) = 0.7639$, so $\|S - M\|_2 = 1 = \beta_d$. With $\beta_d = 3$ only the large eigenvalue survives: $\operatorname{tr}M = 3 + \sqrt5 - 3 = \sqrt5\approx 2.236$.

The slides add two remarks: deeper architectures can be trained layerwise (Progressive GANs, p. 65), and a numerical experiment generates fake faces on the CelebA data set with a two-layer quadratic-activation discriminator and a *linear* generator, for which the whole problem has a closed-form solution (p. 66). They give no further numbers and I add none.

## 20.15 Signal prediction (the ECG example)

The last application in the slides (p. 54 to 58) is predicting an electrocardiogram signal. Turn a signal $x[1], x[2], \dots$ into a regression problem with a sliding window of $d$ past samples (the slides use $d = 15$): row $i$ of $X$ holds $x[i], \dots, x[i + d - 1]$ and the label is the next sample,

$$
X = \begin{bmatrix} x[1] & \cdots & x[d]\\ x[2] & \cdots & x[d+1]\\ \vdots & & \vdots\\ x[n] & \cdots & x[d+n-1]\end{bmatrix},\qquad y = \begin{bmatrix}x[d+1]\\ x[d+2]\\ \vdots\\ x[d+n]\end{bmatrix}.
$$

> **Worked example 20.11: building the window matrix**
>
> Take the signal $(2, 4, 3, 5, 7, 6)$ and $d = 3$, so $n = 3$ windows. Then $X = \begin{bmatrix}2&4&3\\4&3&5\\3&5&7\end{bmatrix}$ and $y = (5, 7, 6)$: each row shifts by one sample, and each label is the sample that follows its row.

A two-layer ReLU network is then a nonlinear autoregressive predictor, and the convex program of Section 20.8 trains it. The slides compare five runs of nonconvex SGD with the convex solution on the training objective and on test error, both against time (p. 56 and 57; both axes logarithmic for the error), and plot the predictions of SGD, the convex model and a linear model against the true signal (p. 58). From the text I can state only the design of the comparison, not which curve ends lowest.

## 20.16 What the theory does and does not give you

- **Exactness is for specific architectures.** The derivation of Section 20.8 covers a two-layer ReLU network with scalar output, squared loss and weight decay. The slides state analogous results for convolutional, polynomial, batch-norm, three-layer and GAN settings; I derived the quadratic case, the network-to-lift direction of the polynomial case, and the GAN's first stage, and described the others from the slides.
- **Exponential in the rank of the data.** For full-rank data in dimension $d$ the number of patterns, and so the program, grows like $(n/d)^d$; the slides' hardness remark says this cannot be avoided in general. Sampling patterns (Section 20.10) gives upper bounds with no guarantee on how many samples you need.
- **Zero duality gap is proved for the finite form.** The sandwich argument of Section 20.8 needs weak duality plus the absence of a gap between the semi-infinite program and its dual. The slides cite the latter; Section 20.8 derives it from Slater's condition and a minimax theorem, using the reduction to finitely many constraints.
- **Width.** The theorem needs enough neurons; the convex solution tells you how many, and $n + 1$ always suffice (Remark after Theorem 20.4). In the experiments here, smaller $\lambda$ asked for more.
- **Regularisation is part of the model.** The convex program has a penalty ($\lambda > 0$) built in. It is the solution of the *regularised* training problem, not of an unregularised one.
- **My experiments are tiny.** Every ReLU experiment that I verified is in dimension two with at most twelve data points, solved by a simple ADMM routine; the largest experiment of the chapter, the planted quadratic network, has $n = 100$ and $d = 10$. They illustrate the structure; they say nothing about CIFAR-scale performance.

## 20.17 Exercises

All exercises are original; none is adapted from a problem set. Numerical answers were recomputed by the chapter's verification script.

1. **(Concept)** Show that $\ell(a, b) = (ab - 1)^2$ is not convex by exhibiting two global minimisers whose midpoint is not a minimiser. Then show that for fixed $a$ the function is convex in $b$. Which part of Section 20.8 uses this second fact?
2. **(Computation)** A network has input $x = (2, -1)$, a hidden layer of two ReLU neurons with $W^{(1)} = \begin{bmatrix}1 & 0.5\\ -1 & 2\end{bmatrix}$ (row $i$ = input coordinate, column $j$ = hidden neuron), output weights $W^{(2)} = (2, 1)$ and a linear output. For the target $y = 5$ and squared loss $(a^{(2)} - y)^2$, compute the forward pass, all deltas, and the gradients with respect to $W^{(1)}$ and $W^{(2)}$. What do you notice about the second hidden neuron?
3. **(Computation)** With the convention $\tfrac12(x - y)^2$ for the data term and $\lambda = 1.5$, solve coordinatewise for $y = (-4,\ 0.3,\ 2.5,\ 1)$: (a) the lasso problem with penalty $\lambda|x|$; (b) the ridge problem with penalty $\tfrac12\lambda x^2$. (c) Apply the group-lasso proximal map with $\lambda = 4$ to the block $(-6, 8)$.
4. **(Proof)** Prove that the minimiser of $\tfrac12\|x - q\|_2^2 + \lambda\|x\|_2$ over $x\in\mathbb{R}^d$ is $x = \max(1 - \lambda/\|q\|_2,\ 0)\,q$ (with $x = 0$ if $q = 0$).
5. **(Computation)** A ReLU neuron has $w = (5, 12)$ and output weight $a = -2$. Compute its weight-decay cost $\|w\|^2 + a^2$; find the rescaling $\alpha$ that minimises the cost while keeping the neuron's output unchanged, and the minimal cost; then give the unit-norm form $(\hat w, a')$ of Lemma 20.3 and its $\ell_1$ cost $|a'|$.
6. **(Proof)** Prove that at any optimal solution of the weight-decay problem $\min \tfrac12\|\sum_j\sigma(Xw_j)a_j - y\|^2 + \tfrac\lambda2\sum_j(\|w_j\|^2 + a_j^2)$ every neuron with $w_j\neq0$ and $a_j\neq0$ is balanced: $\|w_j\| = |a_j|$.
7. **(Computation)** For $X = \begin{bmatrix}1&0\\0&1\\1&1\end{bmatrix}$ list all activation patterns $\{\mathbf 1[Xw\ge0]\}$ and describe the cone $K_i$ of the pattern $(1, 0, 1)$. Verify that $w = (1, -0.5)$ lies in it.
8. **(Computation)** How many activation patterns can $n = 6$ data points in general position have if (a) $d = 2$, (b) $d = 3$, (c) $d = 4$?
9. **(Computation)** In the convex program an optimal block is $u^\ast = (3, 4)$ with $\lambda = 0.2$ and $u^\ast\in K_i$ for a pattern in which the data point $x = (1, 1)$ is on. Give the neuron $(W_1, W_2)$ recovered from $u^\ast$, its weight-decay cost $\tfrac\lambda2(\|W_1\|^2 + W_2^2)$, the convex penalty $\lambda\|u^\ast\|$, and the network's output at $x$.
10. **(Computation)** Use the slides' $X = \begin{bmatrix}2&2\\3&3\\1&0\end{bmatrix}$ and $y = (2, 3, 1)$. (a) Find $\lambda_{\max}$. (b) For $\lambda = 5$ build a dual feasible point by scaling $y$ and compute the resulting lower bound on $p_{\text{convex}}$. (c) Build a primal feasible point from one neuron in the direction $X^\top y$ and compute the resulting upper bound.
11. **(Proof)** Let $B\in\mathbb{R}^{n\times m}$ and $\lambda > 0$. Prove directly (without Lagrangians) that every $v$ with $\|B^\top v\|_\infty\le\lambda$ and every $a\in\mathbb{R}^m$ satisfy $\tfrac12\|Ba - y\|^2 + \lambda\|a\|_1 \ge \tfrac12\|y\|^2 - \tfrac12\|v - y\|^2$.
12. **(Computation)** A quadratic-activation network is fitted at the inputs $x_1 = (1, 0)$, $x_2 = (0, 1)$, $x_3 = (1, -1)$ with targets $y = (2, -1, -1)$. Find the unique symmetric $Z$ that fits the data, its nuclear norm, and the neurons (unit directions and weights) it represents.
13. **(Proof and computation)** (a) Prove that if the unit vectors $w_1, \dots, w_k$ are mutually orthogonal, $\|\sum_j a_jw_jw_j^\top\|_\ast = \sum_j|a_j|$. (b) For $w_1 = (1, 0)$, $w_2 = (1, 1)/\sqrt2$, $a = (1, -1)$ compute $\|a_1w_1w_1^\top + a_2w_2w_2^\top\|_\ast$ and compare with $\|a\|_1$.
14. **(Computation)** For the generator problem of Section 20.14 with $\tilde X = \begin{bmatrix}3&0\\0&2\end{bmatrix}$, find $\tilde G^\ast$ for $\beta_d = 5$ and for $\beta_d = 2$, give $\|\tilde G^\ast\|_F^2$, and verify the constraint is tight in each case.
15. **(Application)** You have $n = 500$ two-dimensional data points in general position. (a) How many patterns and how many scalar variables does the convex program have? How many parameters does a two-layer ReLU network with $m = 50$ neurons have (no biases)? How much memory does the dense matrix mapping the variables to predictions need in double precision? (b) For $d = 10$ and full-rank data the pattern bound is about $10^{19}$. If you sample $2000$ patterns, how many variables and how much memory?
16. **(Application)** The signal is $(1, 3, 2, 5, 4, 7, 6, 9)$ and you use a window of $d = 3$. Write the matrix $X$ and the label vector $y$ for all $n = 5$ available windows.
17. **(Concept and computation)** (a) Apply batch normalisation with $\gamma = 3$ and $\alpha = 1$ to the batch $(4, 0, 2)$. (b) A two-layer ReLU network has $P = 20$ patterns. How many blocks does the convex program have? How many for the three-layer program of Section 20.13 if the second layer also has $20$ patterns?
18. **(Application)** From the path table of Section 20.9 (12-point data) compute the average slope of $p(\lambda)$ on $[0.1, 0.2]$, $[0.2, 0.4]$ and $[0.4, 0.8]$. Is $p$ concave on this part of the grid? Which quantity does the slope represent, and what does a decreasing slope say about the optimal networks as $\lambda$ grows?

### Solutions

> **Solution 20.1**
>
> $(a, b) = (2, \tfrac12)$ and $(a, b) = (-2, -\tfrac12)$ both give $ab = 1$, so $\ell = 0$: both are global minimisers (a square is never negative). Their midpoint is $(0, 0)$ with $\ell = 1 > 0 = \tfrac12(0 + 0)$, which violates convexity. So $\ell$ is not convex.
>
> For fixed $a$, $\ell$ is a quadratic in $b$ with $\partial^2\ell/\partial b^2 = 2a^2\ge 0$, hence convex in $b$ (and likewise in $a$ for fixed $b$). "Separately convex but not jointly convex" is exactly the situation of Section 20.8: for fixed first-layer weights the problem in the output weights $a$ is a lasso problem, convex, which is what lets us take its dual.

> **Solution 20.2**
>
> Forward: $a^{(1)}_1 = 1\cdot 2 + (-1)(-1) = 3$ and $a^{(1)}_2 = 0.5\cdot 2 + 2\cdot(-1) = -1$. So $z^{(1)} = (3, 0)$ (the second neuron is off). Output $a^{(2)} = 2\cdot 3 + 1\cdot 0 = 6$, loss $(6 - 5)^2 = 1$.
>
> Backward: $\delta^{(2)} = 2(6 - 5) = 2$. Output weights: $\delta^{(2)}z^{(1)} = (6, 0)$. Hidden deltas: $\delta^{(1)}_j = \delta^{(2)}W^{(2)}_j\sigma'(a^{(1)}_j)$, with $\sigma'(3) = 1$ and $\sigma'(-1) = 0$: $\delta^{(1)} = (2\cdot 2\cdot 1,\ 2\cdot 1\cdot 0) = (4, 0)$. First-layer gradient $x_i\delta^{(1)}_j$: $\nabla_{W^{(1)}} = \begin{bmatrix}2\cdot 4 & 0\\ -1\cdot 4 & 0\end{bmatrix} = \begin{bmatrix}8 & 0\\ -4 & 0\end{bmatrix}$.
>
> The second hidden neuron is *dead* on this example: its pre-activation is negative, so neither its input weights nor its output weight receive any gradient from this data point. A gradient method cannot revive it from this example alone. Central finite differences confirm all six entries.

> **Solution 20.3**
>
> (a) $\operatorname{soft}(y, 1.5)$: $-4\to -2.5$; $0.3\to 0$ (since $0.3\le 1.5$); $2.5\to 1$; $1\to 0$. Result $(-2.5,\ 0,\ 1,\ 0)$.
>
> (b) $y/(1 + 1.5) = y/2.5 = (-1.6,\ 0.12,\ 1,\ 0.4)$; no entry is zero.
>
> (c) $\|(-6, 8)\| = 10$, factor $1 - 4/10 = 0.6$, result $(-3.6,\ 4.8)$, a vector of length $6 = 10 - 4$.

> **Solution 20.4**
>
> Let $F(x) = \tfrac12\|x - q\|^2 + \lambda\|x\|$, a sum of convex functions, so a point is a minimiser exactly when $0\in\partial F(x)$. If $q = 0$, $F(x) = \tfrac12\|x\|^2 + \lambda\|x\|\ge 0$ with equality only at $x = 0$. Assume $q\ne 0$.
>
> *Case $x = 0$.* The subdifferential of $\|\cdot\|$ at $0$ is the unit ball, so $\partial F(0) = -q + \lambda B$ and $0\in\partial F(0)$ iff $\|q\|\le\lambda$.
>
> *Case $x\ne0$.* $F$ is differentiable, $\nabla F(x) = x - q + \lambda x/\|x\| = 0$ gives $x\,(1 + \lambda/\|x\|) = q$. The bracket is a positive scalar, so $x$ is a positive multiple of $q$; taking norms, $\|x\| + \lambda = \|q\|$, so $\|x\| = \|q\| - \lambda$, which is positive only if $\|q\| > \lambda$. Then $x = (\|q\| - \lambda)\,q/\|q\| = (1 - \lambda/\|q\|)\,q$.
>
> The two cases cover exactly $\|q\|\le\lambda$ and $\|q\|>\lambda$, and each gives the formula. For $q = (3, 4)$, $\lambda = 2$: $(1 - 0.4)q = (1.8, 2.4)$, which a numerical minimiser confirms. $\square$

> **Solution 20.5**
>
> Cost: $\|w\|^2 + a^2 = 169 + 4 = 173$ (since $\|w\| = 13$). The best $\alpha$ satisfies $\alpha^2 = \|w\|/|a| = 13/2 = 6.5$. Then $\|w\|^2/\alpha^2 = 169/6.5 = 26$ and $a^2\alpha^2 = 4\cdot 6.5 = 26$, total $52 = 2\|w\||a| = 2\cdot 13\cdot 2$. Unit-norm form: $\hat w = w/13 = (5/13,\ 12/13)$ and $a' = \|w\|a = -26$; the $\ell_1$ cost is $|a'| = 26$, and $\tfrac\lambda2\cdot 52 = 26\lambda$ matches $\lambda|a'|$.

> **Solution 20.6**
>
> Fix a neuron with $w_j\neq0$, $a_j\neq0$ and rescale it with $\alpha > 0$: $(w_j/\alpha,\ a_j\alpha)$ has the same output (positive homogeneity), so the data term is unchanged, and the weight-decay cost of the neuron becomes $f(\alpha) = \|w_j\|^2/\alpha^2 + a_j^2\alpha^2$. If $(w_j, a_j)$ is optimal then $\alpha = 1$ must minimise $f$, since otherwise a different $\alpha$ lowers the total objective. With $s = \alpha^2$, $f = \|w_j\|^2/s + a_j^2 s$ is strictly convex in $s > 0$ with derivative $-\|w_j\|^2/s^2 + a_j^2$, which vanishes only at $s = \|w_j\|/|a_j|$. Optimality at $s = 1$ forces $\|w_j\|/|a_j| = 1$. $\square$ (Check: the neuron of Exercise 5 has $\|w\| = 13\ne 2 = |a|$, so it is not balanced, and indeed rescaling lowers its cost from $173$ to $52$; after rescaling $\|\tilde w\|^2 = a^2\alpha^2 = 26$, balanced.)

> **Solution 20.7**
>
> $Xw = (w_1, w_2, w_1 + w_2)$, so the three lines are $w_1 = 0$, $w_2 = 0$, $w_1 + w_2 = 0$, pairwise non-parallel (general position, $2\cdot 3 = 6$ regions). The six patterns:
>
> | Region | Pattern |
> |---|---|
> | $w_1>0,\ w_2>0$ | $(1,1,1)$ |
> | $w_1>0,\ w_2<0,\ w_1+w_2>0$ | $(1,0,1)$ |
> | $w_1>0,\ w_2<0,\ w_1+w_2<0$ | $(1,0,0)$ |
> | $w_1<0,\ w_2<0$ | $(0,0,0)$ |
> | $w_1<0,\ w_2>0,\ w_1+w_2<0$ | $(0,1,0)$ |
> | $w_1<0,\ w_2>0,\ w_1+w_2>0$ | $(0,1,1)$ |
>
> The cone of $(1, 0, 1)$ is $K = \{w_1\ge 0,\ w_2\le 0,\ w_1 + w_2\ge 0\}$ (data points 1 and 3 on, point 2 off). For $w = (1, -0.5)$: $Xw = (1, -0.5, 0.5)$, so points 1 and 3 are on and point 2 is off: $w\in K$.

> **Solution 20.8**
>
> $R(n, r) = 2\sum_{k<r}\binom{n-1}{k}$ with $n - 1 = 5$ and binomials $1, 5, 10, 10$. (a) $r = 2$: $2(1 + 5) = 12 = 2n$. (b) $r = 3$: $2(1 + 5 + 10) = 32$. (c) $r = 4$: $2(1 + 5 + 10 + 10) = 52$. (Simulation of random data confirms $12$, $32$ for $d = 2, 3$.)

> **Solution 20.9**
>
> $\|u^\ast\| = 5$, so $W_1 = u^\ast/\sqrt5 = (3, 4)/\sqrt5$ and $W_2 = \sqrt5$. Weight-decay cost: $\|W_1\|^2 = 25/5 = 5$ and $W_2^2 = 5$, so $\tfrac{0.2}{2}(5 + 5) = 1.0$. Convex penalty: $\lambda\|u^\ast\| = 0.2\cdot 5 = 1.0$. They agree. Output at $x = (1, 1)$: $x^\top W_1 = 7/\sqrt5$, positive, so the neuron gives $(7/\sqrt5)\sqrt5 = 7$, which equals $x^\top u^\ast = 7$ (the data point is on, so $(Xu^\ast)_+$ equals $Xu^\ast$ at $x$).

> **Solution 20.10**
>
> (a) $X^\top y = (2\cdot 2 + 3\cdot 3 + 1\cdot 1,\ 2\cdot 2 + 3\cdot 3 + 0) = (14, 13)$, with norm $\sqrt{196 + 169} = \sqrt{365} = 19.105$. For $D = I$, $y^\top Xw = (X^\top y)^\top w$ is maximal at $w = (14, 13)/\sqrt{365}$, and this $w$ has $Xw>0$, so it lies in the cone of $D = I$. The next-best cone, $D_2 = \operatorname{diag}(1,1,0)$, gives at most $\|X^\top D_2y\| = \|(13, 13)\| = 18.385$, smaller. Hence $\lambda_{\max} = \sqrt{365}\approx 19.105$ (a numerical search over the circle agrees).
>
> (b) With $t = \lambda/\lambda_{\max} = 5/19.105 = 0.2617$ the vector $v = ty$ satisfies $|v^\top (Xw)_+| = t|y^\top (Xw)_+|\le t\lambda_{\max} = \lambda$ for all unit $w$, so it is dual feasible. The dual value is $\tfrac12\|y\|^2 - \tfrac12\|ty - y\|^2 = \tfrac12\|y\|^2\bigl(1 - (1 - t)^2\bigr) = 7\,(1 - 0.7383^2) = 3.1845$ (here $\|y\|^2 = 14$). So $p_{\text{convex}}\ge 3.1845$.
>
> (c) Let $\hat w = (14, 13)/\sqrt{365}$ and $g = X\hat w = (54, 81, 14)/\sqrt{365} = (2.8265,\ 4.2397,\ 0.7328)$, all positive, so $\hat w$ is in the cone of $D = I$. Use one neuron with $u = s\hat w$, $s\ge0$. Then $g^\top y = 365/\sqrt{365} = \sqrt{365} = 19.105$ and $\|g\|^2 = 9673/365 = 26.501$. The objective $\tfrac12\|sg - y\|^2 + \lambda s = \tfrac12\|y\|^2 - s(g^\top y - \lambda) + \tfrac12 s^2\|g\|^2$ is minimised at $s = (g^\top y - \lambda)/\|g\|^2 = 14.105/26.501 = 0.5322$, with value $7 - (g^\top y - \lambda)^2/(2\|g\|^2) = 7 - 198.95/53.003 = 3.2464$. So $p_{\text{convex}}\le 3.2464$. The true optimum, computed by the solver, is $3.2433$, between the bounds: $3.1845\le 3.2433\le 3.2464$.

> **Solution 20.11**
>
> Put $r = Ba$. By Hölder's inequality $|v^\top r| = |(B^\top v)^\top a|\le\|B^\top v\|_\infty\|a\|_1\le\lambda\|a\|_1$, so $\lambda\|a\|_1\ge v^\top r$. Therefore $\tfrac12\|r - y\|^2 + \lambda\|a\|_1 \ge \tfrac12\|r - y\|^2 + v^\top r$.
>
> The right side is a convex quadratic in $r$ with gradient $r - y + v$, minimised at $r = y - v$, where it equals $\tfrac12\|v\|^2 + v^\top(y - v) = v^\top y - \tfrac12\|v\|^2 = \tfrac12\|y\|^2 - \tfrac12\|v - y\|^2$ (complete the square). So for every $r$ the right side is at least this value, which proves the claim. $\square$ Equality requires $r = y - v$ and $\lambda\|a\|_1 = v^\top r$, the complementary-slackness structure seen in Example 20.6.

> **Solution 20.12**
>
> $x^\top Zx$ for $Z = \begin{bmatrix}z_{11}&z_{12}\\z_{12}&z_{22}\end{bmatrix}$ gives $z_{11}$, $z_{22}$ and $z_{11} - 2z_{12} + z_{22}$ at the three inputs. So $z_{11} = 2$, $z_{22} = -1$ and $2 - 2z_{12} - 1 = -1$, i.e. $z_{12} = 1$: $Z = \begin{bmatrix}2&1\\1&-1\end{bmatrix}$.
>
> $\operatorname{tr}Z = 1$, $\det Z = -2 - 1 = -3$, so $\mu^2 - \mu - 3 = 0$, $\mu = (1\pm\sqrt{13})/2 = 2.3028,\ -1.3028$. The nuclear norm is $2.3028 + 1.3028 = \sqrt{13} = 3.6056$ (for eigenvalues of opposite sign it equals $\mu_+ - \mu_- = \sqrt{(\operatorname{tr}Z)^2 - 4\det Z} = \sqrt{1 + 12}$).
>
> Eigenvectors: the first row of $(Z - \mu I)q = 0$ reads $(2 - \mu)q_1 + q_2 = 0$, so $q\propto(1,\ \mu - 2)$. For $\mu_+ = 2.3028$: $q\propto(1, 0.3028)$, normalised $w_1 = (0.9571,\ 0.2898)$; for $\mu_- = -1.3028$: $q\propto(1, -3.3028)$, normalised $w_2 = (0.2898,\ -0.9571)$ (orthogonal to $w_1$, as it must be). The network has two neurons, $f(x) = 2.3028\,(x^\top w_1)^2 - 1.3028\,(x^\top w_2)^2$. Check at $x_1 = (1, 0)$: $2.3028\cdot 0.9160 - 1.3028\cdot 0.0840 = 2.1094 - 0.1094 = 2.000$.

> **Solution 20.13**
>
> (a) The matrices $w_jw_j^\top$ with orthonormal $w_j$ are orthogonal projectors onto orthogonal lines, so $\sum_ja_jw_jw_j^\top$ has eigenvectors $w_j$ with eigenvalues $a_j$ (and $0$ on the rest). Its nuclear norm is $\sum_j|a_j|$. $\square$
>
> (b) $a_1w_1w_1^\top = \begin{bmatrix}1&0\\0&0\end{bmatrix}$ and $a_2w_2w_2^\top = -\tfrac12\begin{bmatrix}1&1\\1&1\end{bmatrix}$, so $Z = \begin{bmatrix}0.5&-0.5\\-0.5&-0.5\end{bmatrix}$ with $\operatorname{tr}Z = 0$ and $\det Z = -0.25 - 0.25 = -0.5$. Eigenvalues $\pm\sqrt{0.5}$, nuclear norm $2\sqrt{0.5} = \sqrt2 = 1.4142 < 2 = \|a\|_1$. The directions are not orthogonal, so the inequality of Lemma 20.5 is strict: the same function has a cheaper representation by two orthogonal neurons (the eigenvectors).

> **Solution 20.14**
>
> $S = \tilde X^\top\tilde X = \operatorname{diag}(9, 4)$, with singular vectors $\tilde V = I$.
>
> $\beta_d = 5$: $(S - 5I)_+ = \operatorname{diag}(4, 0)$, so $\tilde G^{\ast\top}\tilde G^\ast = \operatorname{diag}(4, 0)$ and $\tilde G^\ast = \operatorname{diag}(2, 0)$ (up to an orthogonal factor on the left), $\|\tilde G^\ast\|_F^2 = 4$. Then $S - M = \operatorname{diag}(5, 4)$ with spectral norm $5 = \beta_d$: tight.
>
> $\beta_d = 2$: $(S - 2I)_+ = \operatorname{diag}(7, 2)$, $\tilde G^\ast = \operatorname{diag}(\sqrt7, \sqrt2)$, $\|\tilde G^\ast\|_F^2 = 9$. $S - M = \operatorname{diag}(2, 2)$, spectral norm $2 = \beta_d$: tight.

> **Solution 20.15**
>
> (a) Planar data in general position: $P = 2n = 1000$ patterns, $2P = 2000$ blocks, each with $d = 2$ entries: $4000$ variables. The network has $(d + 1)m = 150$ parameters ($dm$ first-layer plus $m$ output). The matrix mapping the variables to the $n = 500$ predictions has $500\times4000 = 2\cdot10^6$ entries, $16$ MB in double precision. Tiny.
>
> (b) With $2000$ sampled patterns: $2\cdot2000\cdot10 = 40\,000$ variables, a $500\times40\,000 = 2\cdot10^7$ entry matrix, $160$ MB. Listing all $\approx10^{19}$ patterns would be impossible, which is why the slides sample; sampling carries no guarantee that the restricted program reaches the optimum.

> **Solution 20.16**
>
> Row $i$ is $(s_i, s_{i+1}, s_{i+2})$ and the label is $s_{i+3}$, for $i = 1, \dots, 5$: $X = \begin{bmatrix}1&3&2\\3&2&5\\2&5&4\\5&4&7\\4&7&6\end{bmatrix}$ and $y = (5,\ 4,\ 7,\ 6,\ 9)$.
>
> There are $8 - 3 = 5$ windows. Each row is the previous row shifted left by one sample (a Hankel structure).

> **Solution 20.17**
>
> (a) Mean $2$, centred $(2, -2, 0)$ with norm $\sqrt8 = 2\sqrt2$, normalised $(0.7071,\ -0.7071,\ 0)$, then $\gamma = 3$ and $\alpha = 1$: $3(0.7071, -0.7071, 0) + 1 = (3.1213,\ -1.1213,\ 1)$.
>
> (b) Two-layer: $2P = 40$ blocks. Three-layer: blocks are indexed by pairs, $2P^2 = 800$ blocks, twenty times as many.

> **Solution 20.18**
>
> From the table: $p(0.1) = 0.2274$, $p(0.2) = 0.4264$, $p(0.4) = 0.7594$, $p(0.8) = 1.2264$. Slopes: $(0.4264 - 0.2274)/0.1 = 1.990$; $(0.7594 - 0.4264)/0.2 = 1.665$; $(1.2264 - 0.7594)/0.4 = 1.1675$. They decrease, consistent with concavity ($p$ is a minimum of affine functions of $\lambda$). The slope is the penalty $\sum_i(\|u_i^\ast\| + \|v_i^\ast\|)$ of the optimal solution (the total weight-decay mass of the network). A decreasing slope says the optimal networks get *smaller in total weight* as $\lambda$ grows: the network is shrinking and eventually (at $\lambda_{\max}$) disappears, while the training error part of $p$ increases.

## 20.18 Summary

Training a neural network is nonconvex, and the tools of Section 20.3 (momentum, AdaGrad, RMSProp, Adam, Gauss–Newton and its approximations) are heuristics with no certificate of global optimality. For two-layer ReLU networks with weight decay, though, the nonconvexity is removable. The argument has four moves: (1) rescale each neuron so the weight decay becomes an $\ell_1$ penalty on the output weights with unit-norm input weights (Lemma 20.3); (2) dualise the convex inner problem and then let the input weights range over the whole sphere, obtaining a semi-infinite convex program; (3) split the sphere into the cones of a hyperplane arrangement, on each of which the ReLU is linear, so the infinitely many constraints become $2P$ finite convex ones; (4) dualise again to get a group-lasso problem with sign (cone) constraints, whose optimum equals the nonconvex optimum and from which an optimal network is read off neuron by neuron.

- The convex program is $\min\tfrac12\|\sum_iD_iX(u_i - v_i) - y\|^2 + \lambda\sum_i(\|u_i\| + \|v_i\|)$ over $u_i, v_i\in K_i$; a nonzero block is a neuron, with $W_1 = u/\sqrt{\|u\|}$, $W_2 = \pm\sqrt{\|u\|}$.
- The number of patterns is at most $2\sum_{k<r}\binom{n-1}{k}$ (the slides' $O((n/r)^r)$), polynomial for fixed rank and exponential in $d$ for full-rank data; convolutional filters of size $h$ give $O((nK/h)^h)$.
- The value $p(\lambda)$ is concave, the zero network is optimal exactly when $\lambda\ge\max_{\|w\|=1}|y^\top (Xw)_+|$, and the single parameter $\lambda$ sweeps out networks of increasing size.
- Gradient training can stall at points that are far from optimal; the convex value is a lower bound for every width, and some optimal network has at most $n + 1$ neurons. Sampling patterns gives approximations from above.
- Quadratic activations give a nuclear-norm problem in a symmetric matrix $Z$ solved by eigendecomposition; general polynomial activations give a semidefinite lift. Batch normalisation, three-layer networks and GANs follow the same pattern with products of patterns, singular vectors, or singular value thresholding.
- What is not shown here: the exactness proofs for convolutional networks, for the converse direction of the polynomial lift, for batch normalisation and for three layers, and any claim about large-scale benchmark results.

## Sources

- Stanford EE364b, Convex Optimization II (course page: https://web.stanford.edu/class/ee364b/): lecture slides *Convex Optimization for Neural Networks* (66 PDF pages). Page numbers cited as "slides, p. N" are PDF page numbers (the printed footer on each slide is one lower). Used: multilayer networks, backpropagation, momentum, AdaGrad, RMSProp, Adam, Gauss–Newton and KFAC (p. 4 to 12); limits of nonconvex training and advantages of convexity (p. 13 and 14); least squares, ridge, lasso and group lasso with mechanical models (p. 15 to 20); the convex-regulariser theorem and two-layer ReLU program (p. 21 to 25); the $n = 3$, $d = 2$ example and hyperplane arrangements (p. 26 to 31); complexity, convolutional arrangements, sampling, numerical results (p. 32 to 38); polynomial and quadratic activations (p. 39 to 43); scaling variables, duality, constraints, bidual (p. 44 to 51); conclusions (p. 52); extra slides on ECG prediction, interpretation, batch normalisation, three-layer networks, GANs and progressive GANs (p. 53 to 66).
- Papers named on the slides, cited as the slides cite them and not read for this chapter: Pilanci and Ergen, *Neural Networks are Convex Regularizers*, ICML 2020; Ergen and Pilanci, *Convex Optimization of Two- and Three-Layer Networks in Polynomial Time*, ICLR 2021; Bartan and Pilanci, *Neural Spectrahedra and Semidefinite Lifts*, 2021; Ergen et al., *Demystifying Batch Normalization in ReLU Networks*, 2021; Arora et al., ICLR 2018; Goel et al., COLT 2017; Duchi et al., 2011 (AdaGrad); Tieleman and Hinton, 2012 (RMSProp); Kingma and Ba, 2015 (Adam); Martens and Grosse, 2015 (KFAC).
- Author-created material beyond the course: the two-parameter example of Section 20.1, Worked examples 20.1 to 20.3, 20.5 to 20.11 (numbers original), the derivation of the dual and bidual with explicit constants, the sandwich proof of Theorem 20.4 with the Slater-and-minimax proof of the zero gap, the Carathéodory bound of $n + 1$ neurons, the 12-point regularisation-path and gradient-descent experiments (Sections 20.9 to 20.11), the sampling table, the convolutional pooling form, and the planted quadratic experiment. These were computed with the ADMM and proximal-gradient routines in this chapter's verification script, not taken from the slides.
- Related chapters of this book: Chapter 5 (nonconvex gradient descent), Chapter 10 (proximal operators and ADMM), Chapter 12 (conjugate gradients), Chapter 13 ($\ell_1$ and nuclear-norm heuristics), Chapter 15 (semidefinite relaxations).
