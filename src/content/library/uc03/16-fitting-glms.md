## 16.1 A likelihood equation that algebra cannot solve

Chapter 15 built the generalized linear model: a response $Y_i$ whose conditional distribution given the covariates $\mathbf{x}_i$ belongs to a canonical exponential family, and a link function $g$ that ties the mean $\mu_i = \mathbb{E}[Y_i \mid \mathbf{x}_i]$ to a linear predictor, $g(\mu_i) = \mathbf{x}_i^\top\boldsymbol\beta$. The model is written down. The question that remains is the practical one every user of the model faces: given $n$ observed pairs $(\mathbf{x}_i, Y_i)$, what number does the computer print for $\boldsymbol\beta$?

For the linear model of Chapter 11 the answer was a formula. The maximum likelihood estimator under Gaussian noise is the least squares estimator, $\hat{\boldsymbol\beta} = (\mathbb{X}^\top\mathbb{X})^{-1}\mathbb{X}^\top\mathbf{Y}$, obtained by setting a gradient to zero and solving a linear system. Try the same thing for logistic regression. Chapter 15 found the gradient of the log-likelihood, $\nabla\ell_n(\boldsymbol\beta) = \sum_i (Y_i - p_i)\mathbf{x}_i$ with $p_i = e^{\mathbf{x}_i^\top\boldsymbol\beta}/(1 + e^{\mathbf{x}_i^\top\boldsymbol\beta})$. Setting it to zero gives $p$ equations in $p$ unknowns, but the unknowns sit inside exponentials inside fractions. There is no algebraic manipulation that isolates $\boldsymbol\beta$. Problem Set 8 of 18.650 says it plainly after asking students to write the logistic likelihood: in practice there is no closed form for the maximum likelihood estimator, but there are algorithms that approach it.

This chapter is about those algorithms. Rigollet's lecture on maximum likelihood in GLMs (18.650, Lecture 10 slides, "Computing the MLE") presents three of them, in order of decreasing generality:

1. **Newton–Raphson**, a general method for maximizing any smooth concave function, which uses the gradient and the Hessian (the matrix of second derivatives).
2. **Fisher scoring**, a statistical variant that replaces the Hessian of the log-likelihood by its expected value, the negative Fisher information.
3. **Iteratively reweighted least squares (IRLS)**, which rewrites each Fisher scoring step for a GLM as a *weighted least squares* problem, so that the whole fit can be done by repeatedly calling ordinary regression software.

The lecturer describes the third as a trick by statisticians to solve the Newton–Raphson updates without dedicated software, simply by reusing least squares software. The trick is so effective that it is what `glm` in R and its counterparts in other packages actually run. By the end of the chapter you will be able to carry out an IRLS fit by hand on a small data set, explain why each step is a weighted regression, and read off approximate standard errors for the coefficients from the last step.

We use one small data set throughout, so that every algorithm can be compared on the same problem. Six subjects receive a dose $x \in \{0, 1, 2, 3, 4, 5\}$ of some treatment and we record whether they respond ($Y = 1$) or not ($Y = 0$):

| subject $i$ | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| dose $x_i$ | 0 | 1 | 2 | 3 | 4 | 5 |
| response $Y_i$ | 0 | 0 | 1 | 0 | 1 | 1 |

The data are author-created for illustration. Higher doses tend to produce responses, but not perfectly: subject 3 responds at dose 2 while subject 4 does not at dose 3. That overlap matters, as Section 16.9 will show. We fit the logistic model $\log\frac{p_i}{1 - p_i} = \beta_0 + \beta_1 x_i$, with $\mathbf{x}_i = (1, x_i)^\top$, so $p = 2$ and the design matrix $\mathbb{X}$ has a column of ones and a column of doses.

## 16.2 The log-likelihood of a GLM as a function of beta

### From beta to theta: the function h

Recall the ingredients of Chapter 15. Conditionally on $\mathbf{x}_i$, the response has density (or mass function)

$$
f_{\theta_i}(y) = \exp\Big(\frac{y\,\theta_i - b(\theta_i)}{\phi} + c(y, \phi)\Big),
$$

where $\theta_i$ is the canonical parameter of observation $i$, $\phi > 0$ is the dispersion parameter (known in this course), and $b$ is the log-partition function. Chapter 15 showed that $b$ produces the mean and the variance:

$$
\mu_i = b'(\theta_i), \qquad \mathrm{Var}(Y_i \mid \mathbf{x}_i) = \phi\, b''(\theta_i).
$$

The model links the mean to the covariates by $g(\mu_i) = \mathbf{x}_i^\top\boldsymbol\beta$. We will write $\eta_i = \mathbf{x}_i^\top\boldsymbol\beta$ for the **linear predictor** of observation $i$.

The likelihood is written in terms of the $\theta_i$, but we want to maximize it over $\boldsymbol\beta$. So we need $\theta_i$ as a function of $\boldsymbol\beta$. Go in two steps. From the linear predictor to the mean, invert the link: $\mu_i = g^{-1}(\eta_i)$. From the mean to the canonical parameter, invert $b'$: $\theta_i = (b')^{-1}(\mu_i)$. Both inverses exist: $g$ is strictly monotone by Definition 15.4, and $b'$ is strictly increasing because its derivative $b'' = \mathrm{Var}(Y)/\phi$ is positive for a non-degenerate distribution. Following the lecture, give the composite a name:

$$
\theta_i = h(\eta_i), \qquad h = (b')^{-1} \circ g^{-1} = (g \circ b')^{-1}.
$$

(The little circle means composition: $(g \circ b')(\theta) = g(b'(\theta))$. Apply $b'$ first, then $g$. The inverse of a composition undoes the steps in the reverse order, first $g^{-1}$ and then $(b')^{-1}$. This $h$ is not the base function $h(x)$ of Definition 15.2; the lecture reuses the letter, and so do we, since the old one no longer appears.)

Taking the logarithm of the product of the $n$ conditional densities, the exponentials disappear and

$$
\ell_n(\boldsymbol\beta) = \sum_{i=1}^n \frac{Y_i\, h(\mathbf{x}_i^\top\boldsymbol\beta) - b\big(h(\mathbf{x}_i^\top\boldsymbol\beta)\big)}{\phi} + \sum_{i=1}^n c(Y_i, \phi).
$$

The last sum does not involve $\boldsymbol\beta$. Adding a constant to a function does not move its maximizer, so it plays no role in what follows, and the lecture drops it ("up to a constant term"). Dividing by the positive constant $\phi$ does not move the maximizer either.

Why is it essential that one $\boldsymbol\beta$ is shared by all observations? Rigollet makes the point at the start of the lecture: if each pair $(\mathbf{x}_i, Y_i)$ had its own parameter, nothing would average out and no statistics would be possible. Because the same $\boldsymbol\beta$ links every $\mathbf{x}_i$ to its $Y_i$, accumulating pairs gives more and more information about that single vector.

### The canonical case: the log-likelihood is concave

If $g$ is the canonical link, $g = (b')^{-1}$, then $g \circ b'$ is the identity map and so is its inverse: $h(\eta) = \eta$. The canonical parameter *is* the linear predictor, $\theta_i = \mathbf{x}_i^\top\boldsymbol\beta$, and the log-likelihood simplifies to

$$
\ell_n(\boldsymbol\beta) = \frac{1}{\phi}\sum_{i=1}^n \Big(Y_i\,\mathbf{x}_i^\top\boldsymbol\beta - b(\mathbf{x}_i^\top\boldsymbol\beta)\Big) + \text{constant}.
$$

The lecture reads off the shape of this function without computing anything. The first term, $\boldsymbol\beta \mapsto Y_i\,\mathbf{x}_i^\top\boldsymbol\beta$, is linear, and a linear function is both convex and concave, so adding it changes nothing about curvature. Everything depends on $b$. Its derivative $b'$ is the mean, which can be anything, but its second derivative $b''$ is the variance divided by $\phi$, which is strictly positive. So $b$ is strictly convex, $-b$ is strictly concave, and "linear plus concave is concave".

To make this precise we compute the Hessian, the $p \times p$ matrix of second partial derivatives (Section 16.3 recalls the definitions). Since $\partial(\mathbf{x}_i^\top\boldsymbol\beta)/\partial\beta_j = x_{ij}$, the $j$-th coordinate of $\mathbf{x}_i$, the chain rule gives

$$
\frac{\partial \ell_n}{\partial\beta_j} = \frac{1}{\phi}\sum_{i=1}^n \big(Y_i - b'(\mathbf{x}_i^\top\boldsymbol\beta)\big)x_{ij}, \qquad \frac{\partial^2 \ell_n}{\partial\beta_j\,\partial\beta_k} = -\frac{1}{\phi}\sum_{i=1}^n b''(\mathbf{x}_i^\top\boldsymbol\beta)\,x_{ij}\,x_{ik}.
$$

The number $x_{ij}x_{ik}$ is the $(j, k)$ entry of the outer product $\mathbf{x}_i\mathbf{x}_i^\top$, so in matrix form the Hessian is $H_{\ell_n}(\boldsymbol\beta) = -\frac1\phi\sum_i b''(\mathbf{x}_i^\top\boldsymbol\beta)\,\mathbf{x}_i\mathbf{x}_i^\top$.

> **Theorem 16.1 (the canonical GLM log-likelihood is strictly concave)**
>
> Suppose the link is canonical, $\phi > 0$, $b''(\theta) > 0$ for every $\theta$, and the $n \times p$ design matrix $\mathbb{X}$ has rank $p$. Then for every $\mathbf{v} \neq 0$ and every $\boldsymbol\beta$, $\mathbf{v}^\top H_{\ell_n}(\boldsymbol\beta)\,\mathbf{v} < 0$. Consequently $\ell_n$ is strictly concave, it has at most one maximizer, and any point where $\nabla\ell_n = 0$ is that unique global maximizer.

**Proof.** For $\mathbf{v} \in \mathbb{R}^p$, using $\mathbf{v}^\top\mathbf{x}_i\mathbf{x}_i^\top\mathbf{v} = (\mathbf{x}_i^\top\mathbf{v})^2$,

$$
\mathbf{v}^\top H_{\ell_n}(\boldsymbol\beta)\,\mathbf{v} = -\frac{1}{\phi}\sum_{i=1}^n b''(\mathbf{x}_i^\top\boldsymbol\beta)\,(\mathbf{x}_i^\top\mathbf{v})^2 .
$$

Every term of the sum is $\geq 0$, so the quadratic form is $\leq 0$. It equals zero only if every $\mathbf{x}_i^\top\mathbf{v} = 0$, because every weight $b''(\cdot)/\phi$ is strictly positive. The numbers $\mathbf{x}_i^\top\mathbf{v}$ are the coordinates of $\mathbb{X}\mathbf{v}$, so this means $\mathbb{X}\mathbf{v} = 0$, and rank $p$ forces $\mathbf{v} = 0$. So the Hessian is negative definite everywhere.

A function with a negative definite Hessian everywhere is strictly concave: along any line $t \mapsto \boldsymbol\beta + t\mathbf{v}$ its second derivative is $\mathbf{v}^\top H\mathbf{v} < 0$. If $\boldsymbol\beta^\ast$ is a stationary point and $\boldsymbol\beta \neq \boldsymbol\beta^\ast$, the one-variable function $\psi(t) = \ell_n(\boldsymbol\beta^\ast + t(\boldsymbol\beta - \boldsymbol\beta^\ast))$ (we call it $\psi$ because $\phi$ is the dispersion) has $\psi'(0) = \nabla\ell_n(\boldsymbol\beta^\ast)^\top(\boldsymbol\beta - \boldsymbol\beta^\ast) = 0$ and $\psi'' < 0$, so $\psi'$ is strictly decreasing, negative on $(0, 1]$, and $\psi(1) < \psi(0)$: that is, $\ell_n(\boldsymbol\beta) < \ell_n(\boldsymbol\beta^\ast)$. Two different maximizers would each have to be strictly larger than the other, which is impossible. ∎

(If the natural parameter space is not all of $\mathbb{R}$, as for the Gamma family where $\theta < 0$, read "every $\theta$" as "every $\theta$ in the natural parameter space" and restrict $\boldsymbol\beta$ to the convex set where every $\mathbf{x}_i^\top\boldsymbol\beta$ lies in it; the argument is unchanged.)

Two hypotheses deserve comment. The rank condition plays exactly the role it played for least squares in Chapter 11. The lecture's example: if every $\mathbf{x}_i$ were $(1, 1, \ldots, 1)$, then $\mathbf{x}_i^\top\boldsymbol\beta$ would be the sum of the coordinates of $\boldsymbol\beta$, and the likelihood could only see that sum, never the individual coordinates. Strict concavity in $\mathbf{x}_i^\top\boldsymbol\beta$ does not imply strict concavity in $\boldsymbol\beta$ unless the map $\boldsymbol\beta \mapsto \mathbb{X}\boldsymbol\beta$ is one-to-one.

Notice also what the theorem does *not* say: it does not say a maximizer exists. A strictly concave function can increase forever towards a supremum it never reaches, like $t \mapsto -e^{-t}$. For logistic regression this happens exactly when the data are perfectly separated, the case flagged in Chapter 15 and treated in Section 16.9.

For our dose-response data the rank condition holds (the two columns $(1, 1, 1, 1, 1, 1)$ and $(0, 1, 2, 3, 4, 5)$ are not proportional), and the logistic $b''(\theta) = e^\theta/(1 + e^\theta)^2$ is positive. Theorem 16.1 applies: the log-likelihood has at most one maximizer, and any stationary point we find is it. That is what makes it safe to hand the problem to an iterative algorithm. With a non-canonical link, $h$ is not the identity, $\ell_n$ need not be concave, and this guarantee is lost; Section 16.9 returns to that.

### Logistic regression with random covariates: the density of X drops out

So far $\mathbf{x}_i$ has been treated as fixed. In many applications the covariates are themselves random: we sample people, and their ages and blood pressures come with them. Problem 3 of Problem Set 8 asks whether that changes the estimator. It does not, and the reason is worth seeing once.

Suppose the pairs $(\mathbf{X}_1, Y_1), \ldots, (\mathbf{X}_n, Y_n)$ are independent, $Y_i \in \{0, 1\}$, $\mathbf{X}_i \in \mathbb{R}^p$ has an unknown density $f$, and

$$
\log\frac{\mathbb{P}[Y_i = 1 \mid \mathbf{X}_i]}{\mathbb{P}[Y_i = 0 \mid \mathbf{X}_i]} = \mathbf{X}_i^\top\boldsymbol\beta .
$$

Since the two conditional probabilities add to 1, writing $q = \mathbb{P}[Y_i = 1 \mid \mathbf{X}_i]$ the display says $q/(1 - q) = e^{\mathbf{X}_i^\top\boldsymbol\beta}$, so $q = e^{\mathbf{X}_i^\top\boldsymbol\beta}(1 - q)$ and

$$
\mathbb{P}[Y_i = 1 \mid \mathbf{X}_i] = \frac{e^{\mathbf{X}_i^\top\boldsymbol\beta}}{1 + e^{\mathbf{X}_i^\top\boldsymbol\beta}} .
$$

The joint distribution of a pair is "density of $\mathbf{X}$ times conditional mass function of $Y$ given $\mathbf{X}$". Writing $p_i(\boldsymbol\beta)$ for the probability just computed, the likelihood of the sample in terms of $\boldsymbol\beta$ and $f$ is

$$
L_n(\boldsymbol\beta, f) = \prod_{i=1}^n f(\mathbf{X}_i)\; p_i(\boldsymbol\beta)^{Y_i}\big(1 - p_i(\boldsymbol\beta)\big)^{1 - Y_i}, \qquad \log L_n(\boldsymbol\beta, f) = \sum_{i=1}^n \log f(\mathbf{X}_i) + \ell_n(\boldsymbol\beta),
$$

where $\ell_n(\boldsymbol\beta) = \sum_i [Y_i\log p_i + (1 - Y_i)\log(1 - p_i)] = \sum_i [Y_i\,\mathbf{X}_i^\top\boldsymbol\beta - \log(1 + e^{\mathbf{X}_i^\top\boldsymbol\beta})]$ is exactly the conditional log-likelihood of the fixed-design model. (The second form uses $\log p_i - \log(1 - p_i) = \mathbf{X}_i^\top\boldsymbol\beta$ and $\log(1 - p_i) = -\log(1 + e^{\mathbf{X}_i^\top\boldsymbol\beta})$.)

> **Proposition 16.2 (the MLE of beta does not depend on the covariate density)**
>
> In the model above, for any density $f$ (with $f(\mathbf{X}_i) > 0$ at the observed points), the values of $\boldsymbol\beta$ that maximize $L_n(\boldsymbol\beta, f)$ are exactly the values that maximize the conditional log-likelihood $\ell_n(\boldsymbol\beta)$. In particular the MLE of $\boldsymbol\beta$ can be computed without knowing $f$.

**Proof.** The term $\sum_i \log f(\mathbf{X}_i)$ is a finite number that does not involve $\boldsymbol\beta$. For any two values $\boldsymbol\beta$ and $\boldsymbol\beta'$, $\log L_n(\boldsymbol\beta, f) - \log L_n(\boldsymbol\beta', f) = \ell_n(\boldsymbol\beta) - \ell_n(\boldsymbol\beta')$, so the two functions order the candidate values of $\boldsymbol\beta$ identically and have the same maximizers. ∎

The same argument appears in Problem 2 of the same problem set for linear regression with random design (Chapter 11, Exercise 14), and it is the general reason why regression conditions on the covariates: when the parameter of interest lives only in the conditional distribution of $Y$ given $\mathbf{X}$, and the distribution of $\mathbf{X}$ does not involve that parameter, the marginal of $\mathbf{X}$ factors out of the likelihood. The problem set's closing remark, that there is no closed form for the maximizer, is the starting point of the next section.

## 16.3 Newton–Raphson

### Gradient and Hessian

Let $f : \mathbb{R}^m \to \mathbb{R}$ have two continuous derivatives. The **gradient** of $f$ at a point $\mathbf{x}$ is the column vector of first partial derivatives, and the **Hessian** is the $m \times m$ matrix of second partial derivatives:

$$
\nabla f(\mathbf{x}) = \Big(\frac{\partial f}{\partial x_1}(\mathbf{x}), \ldots, \frac{\partial f}{\partial x_m}(\mathbf{x})\Big)^\top, \qquad \big(H_f(\mathbf{x})\big)_{jk} = \frac{\partial^2 f}{\partial x_j\,\partial x_k}(\mathbf{x}).
$$

With continuous second derivatives the order of differentiation does not matter (Schwarz's theorem, which the lecturer invokes when a student asks), so $H_f(\mathbf{x})$ is symmetric. If $f$ is concave, $H_f(\mathbf{x})$ is negative semidefinite; the slides say "negative definite", which is the stronger property that we will actually have. A negative definite Hessian everywhere implies strict concavity, as we used in Theorem 16.1. (The converse can fail at isolated points: $-x^4$ is strictly concave but its second derivative vanishes at 0. This subtlety will not matter here.) The map $\mathbf{x} \mapsto H_f(\mathbf{x})$ is called the **Hessian map**.

### The quadratic approximation

Here is the idea behind Newton–Raphson, in the lecturer's words: it forms a quadratic approximation to your function and optimizes that at every step. The reason is that we can maximize a quadratic function in closed form. For a concave parabola $ax^2 + bx + c$ with $a < 0$, the derivative $2ax + b$ vanishes at $x = -b/(2a)$, and that is the maximum. For a general concave function no such formula exists. Setting $f'(x) = 0$ and "solving" gives $x = (f')^{-1}(0)$, which, as Rigollet notes, is only notation unless we know how to invert $f'$.

So approximate. Near a point $\mathbf{x}_0$ the second-order Taylor expansion says

$$
f(\mathbf{x}) \approx q(\mathbf{x}) = f(\mathbf{x}_0) + \nabla f(\mathbf{x}_0)^\top(\mathbf{x} - \mathbf{x}_0) + \tfrac12(\mathbf{x} - \mathbf{x}_0)^\top H_f(\mathbf{x}_0)(\mathbf{x} - \mathbf{x}_0).
$$

The right-hand side $q$ is a quadratic function of $\mathbf{x}$: a constant, plus a linear term, plus a quadratic form. In one dimension it is the parabola that has the same value, slope and curvature as $f$ at $x_0$.

<!-- visual:f16-1 -->

The figure shows this for a real log-likelihood: the intercept-only logistic model, in which all $n$ observations share one probability $\sigma(\beta) = e^\beta/(1 + e^\beta)$ and the log-likelihood divided by $n$ is $\bar Y\beta - \log(1 + e^\beta)$. With $\bar Y = 0.3$ the maximizer is $\log(0.3/0.7) = -0.8473$. The dark curve is the log-likelihood; the parabola touches it at the current point $\beta^{(0)} = 1$, with the same height, slope and curvature. The parabola's peak is the Newton update $\beta^{(1)}$. Notice that the parabola is a good copy of the curve near the touching point and a poor one far away; the closer we already are, the better the step.

### The Newton step

Maximize $q$ instead of $f$. Its gradient has three contributions. The constant $f(\mathbf{x}_0)$ contributes nothing. The linear term $\mathbf{c}^\top(\mathbf{x} - \mathbf{x}_0)$ with $\mathbf{c} = \nabla f(\mathbf{x}_0)$ contributes $\mathbf{c}$ (each partial derivative of $\sum_j c_j(x_j - x_{0j})$ picks out one $c_j$). The quadratic term $\frac12(\mathbf{x} - \mathbf{x}_0)^\top A(\mathbf{x} - \mathbf{x}_0)$ with symmetric $A = H_f(\mathbf{x}_0)$ contributes $A(\mathbf{x} - \mathbf{x}_0)$: the gradient of $\mathbf{u}^\top A\mathbf{u}$ is $2A\mathbf{u}$ (Chapter 11, Section 11.4), and the factor 2 cancels the $\frac12$. Hence

$$
\nabla q(\mathbf{x}) = \nabla f(\mathbf{x}_0) + H_f(\mathbf{x}_0)(\mathbf{x} - \mathbf{x}_0).
$$

This is also an approximation to the gradient of $f$ itself, the one on the slides: $\nabla f(\mathbf{x}) \approx \nabla f(\mathbf{x}_0) + H_f(\mathbf{x}_0)(\mathbf{x} - \mathbf{x}_0)$. At a maximizer $\mathbf{x}^\ast$ of $f$ the gradient vanishes. Setting the approximation to zero gives the linear system

$$
H_f(\mathbf{x}_0)\,\mathbf{x}^\ast = H_f(\mathbf{x}_0)\,\mathbf{x}_0 - \nabla f(\mathbf{x}_0),
$$

of the form $A\mathbf{x} = \mathbf{b}$, which the lecturer points out can be handled by Gaussian elimination or any of the many linear-system solvers. If $H_f(\mathbf{x}_0)$ is invertible, multiplying by its inverse gives the **Newton step**

$$
\mathbf{x}^\ast = \mathbf{x}_0 - H_f(\mathbf{x}_0)^{-1}\nabla f(\mathbf{x}_0).
$$

When the Hessian is negative definite, $q$ is a strictly concave quadratic and the stationary point $\mathbf{x}^\ast$ is its unique maximizer, by the argument of Theorem 16.1 applied to $q$. So the step is literally "jump to the top of the local parabola".

> **Definition 16.1 (Newton–Raphson iteration)**
>
> Starting from a value $\mathbf{x}^{(0)}$, define $\mathbf{x}^{(k+1)} = \mathbf{x}^{(k)} - H_f(\mathbf{x}^{(k)})^{-1}\nabla f(\mathbf{x}^{(k)})$ for $k = 0, 1, 2, \ldots$, and stop when successive iterates are close enough.

In one dimension this is $x^{(k+1)} = x^{(k)} - f'(x^{(k)})/f''(x^{(k)})$. You may know it as Newton's method for solving an equation $F(x) = 0$, namely $x^{(k+1)} = x^{(k)} - F(x^{(k)})/F'(x^{(k)})$: the lecturer remarks that many people learned it without knowing the word algorithm. Applied to $F = f'$ it finds a root of the derivative, which for a concave $f$ is the maximum.

In practice one never forms the inverse matrix. One solves the linear system $H_f(\mathbf{x}^{(k)})\,\boldsymbol\delta = -\nabla f(\mathbf{x}^{(k)})$ for the step $\boldsymbol\delta$ and sets $\mathbf{x}^{(k+1)} = \mathbf{x}^{(k)} + \boldsymbol\delta$. That is what Worked example 15.9 did.

> **Worked example 16.1: Newton on the intercept-only logistic model**
>
> Take $\bar Y = 0.3$ and $f(\beta) = 0.3\beta - \log(1 + e^\beta)$. With $\sigma(\beta) = e^\beta/(1 + e^\beta)$, the derivatives are $f'(\beta) = 0.3 - \sigma(\beta)$ and $f''(\beta) = -\sigma(\beta)(1 - \sigma(\beta))$, because $\frac{d}{d\beta}\log(1 + e^\beta) = \sigma(\beta)$ and $\sigma' = \sigma(1 - \sigma)$. The Newton update is $\beta^{(k+1)} = \beta^{(k)} + \frac{0.3 - \sigma(\beta^{(k)})}{\sigma(\beta^{(k)})(1 - \sigma(\beta^{(k)}))}$.
>
> Start at $\beta^{(0)} = 0$, where $\sigma = 0.5$ and $\sigma(1 - \sigma) = 0.25$: $\beta^{(1)} = 0 + (0.3 - 0.5)/0.25 = -0.8$.
>
> At $\beta^{(1)} = -0.8$: $\sigma = 1/(1 + e^{0.8}) = 0.310026$ and $\sigma(1 - \sigma) = 0.213910$, so $\beta^{(2)} = -0.8 + (0.3 - 0.310026)/0.213910 = -0.8 - 0.046868 = -0.846868$.
>
> One more step gives $\beta^{(3)} = -0.8472978$, and the exact maximizer is $\log(0.3/0.7) = -0.8472979$.
>
> The errors $|\beta^{(k)} - \hat\beta|$ are $0.847$, $0.0473$, $0.00043$, $3.7 \times 10^{-8}$. The number of correct digits roughly doubles at each step: 1, then 3, then 7.

### Newton as rescaled gradient ascent

The lecture connects the Newton step with the more familiar gradient method. Gradient ascent moves uphill along the gradient: $\mathbf{x}^{(k+1)} = \mathbf{x}^{(k)} + t\,\nabla f(\mathbf{x}^{(k)})$ for some step size $t > 0$. Rigollet asks the class: if you thought of $H$ as a number, would it be positive or negative? For a concave function it is negative, so $-H^{-1}$ is "positive", and the Newton step $\mathbf{x}^{(k)} + (-H^{-1})\nabla f$ is a gradient ascent step in which the scalar step size has been replaced by the positive definite matrix $-H^{-1}$. Newton, he says, tells you not to take the gradient for granted as the direction to go; it first does a change of coordinates according to what the Hessian looks like. The Hessian encodes the local geometry, so Newton automatically takes long steps where the function is flat and short steps where it is sharply curved, and turns the direction where the contours are elongated.

That is why such **second-order methods** converge in a handful of iterations where gradient ascent needs hundreds. The price is computing and solving with an $m \times m$ matrix at each step. For modern large-scale machine learning problems the lecturer notes this is too expensive, and people use quasi-Newton (he says "pseudo-Newton") methods that imitate $H$, for instance by pretending it is diagonal or by building it up from past gradients. For a GLM with a few dozen coefficients, solving a $p \times p$ system is cheap and Newton-type methods are the natural choice.

### How fast: quadratic convergence

The slides state that Newton–Raphson "is globally convergent at quadratic rate whenever $f$ is concave and has two continuous derivatives", and the lecture adds that it converges extremely fast, roughly doubling the number of correct digits at each step, as we just saw. Two claims are packed in there and they deserve to be separated, because one is a theorem and the other needs care.

*Quadratic rate near the maximizer.* Suppose (one dimension, for clarity) that $f$ has three continuous derivatives, $f'(x^\ast) = 0$ and $f''(x^\ast) < 0$. Write $e_k = x^{(k)} - x^\ast$ for the error. Taylor's theorem with remainder applied to $f'$ around $x^{(k)}$ gives, for some $\xi_k$ between $x^\ast$ and $x^{(k)}$,

$$
0 = f'(x^\ast) = f'(x^{(k)}) - f''(x^{(k)})\,e_k + \tfrac12 f'''(\xi_k)\,e_k^2 .
$$

Divide by $f''(x^{(k)})$ and rearrange: $e_k - f'(x^{(k)})/f''(x^{(k)}) = \frac{f'''(\xi_k)}{2f''(x^{(k)})}e_k^2$. The left side is exactly $x^{(k+1)} - x^\ast = e_{k+1}$. So

$$
e_{k+1} = \frac{f'''(\xi_k)}{2\,f''(x^{(k)})}\;e_k^2 .
$$

Suppose the iterate is close enough to $x^\ast$ that the fraction stays below some constant $C$ in absolute value for all points in a neighbourhood $|x - x^\ast| \le \rho$ with $C\rho < 1$. Then $|e_{k+1}| \leq C e_k^2 \le C\rho\,|e_k| < |e_k|$, so the next iterate stays in the neighbourhood too, and $|e_{k+1}| \leq C e_k^2$ at every later step. If $|e_k| = 10^{-3}$ and $C \approx 1$, then $|e_{k+1}| \approx 10^{-6}$: the exponent doubles. This is **quadratic convergence**, and it is the reason the lecture says that one step improves "by two digits" (more precisely, it doubles the number of correct digits once you are close). Exercise 16.5 asks you to verify the constant on Worked example 16.1.

*Global convergence.* Here the slide's statement is too strong as written. Concavity guarantees that every stationary point is the maximum, but it does not prevent the parabola fitted far from the maximum from sending the next iterate somewhere worse. The lecture's own caveat is that convergence holds "under minor conditions on $f$", and that those conditions are satisfied for the likelihoods in mind. The next example shows that the conditions are not vacuous even for logistic regression.

### When Newton fails, and the standard repair

> **Worked example 16.2: a Newton step that makes things worse (beyond the course)**
>
> Take the intercept-only logistic model with $\bar Y = 0.5$, so $f(\beta) = 0.5\beta - \log(1 + e^\beta)$, which is strictly concave with maximizer $\hat\beta = 0$. Start at $\beta^{(0)} = 3$.
>
> There $\sigma(3) = 0.952574$ and $\sigma(1 - \sigma) = 0.045177$. The Newton step is $(0.5 - 0.952574)/0.045177 = -10.0179$, so $\beta^{(1)} = -7.0179$.
>
> The log-likelihood has gone down, from $f(3) = 1.5 - \log(1 + e^3) = -1.5486$ to $f(-7.0179) = -3.5098$. The next step is worse still: at $-7.0179$ the curvature $\sigma(1 - \sigma) \approx 0.0009$ is tiny, the parabola is almost flat, and its peak is far away, at $\beta^{(2)} \approx 551$. After that the computation overflows.
>
> From $\beta^{(0)} = 1$ the same iteration gives $-0.1752$, $0.0009$, $-1.2 \times 10^{-10}$: fast convergence. The function is the same; only the starting point changed.
>
> The repair is **step-halving** (a simple line search): if the proposed point lowers the log-likelihood, try half the step, then a quarter, and so on, until the log-likelihood increases. Here half the step gives $3 + \frac12(-10.0179) = -2.0089$ with $f(-2.0089) = -1.1303 > -1.5486$, so it is accepted. With this safeguard the iterates increase $f$ at every step, and here they converge to the maximizer. (For a general guarantee, software requires a *sufficient* increase, not merely any increase; the details are beyond the course.)

What went wrong can be seen in the interactive below, which reproduces this example: at $\beta = 3$ the log-likelihood is nearly a straight line, its curvature is small, and the fitted parabola peaks very far away. Logistic log-likelihoods flatten out in the tails because $\sigma(1 - \sigma) \to 0$, and that is precisely where Newton's quadratic model is least trustworthy. Software implementations of GLM fitting guard against this with good starting values (Section 16.7) and with step-halving. Neither appears in the course's slides; both are standard practice.

<!-- visual:i16-1 -->

The interactive runs Newton–Raphson and Fisher scoring side by side on two one-parameter problems: the intercept-only logistic model of the last two examples and a Poisson model with a non-canonical link that Section 16.4 introduces. Drag the starting point and watch the parabolas, the iterates and the table of errors. For the logistic model, find the starting values from which plain Newton diverges, then switch on step-halving. The two methods coincide for the logistic model; the next section explains why, and shows a model where they do not.

## 16.4 Fisher scoring

### Replace the Hessian by its expected value

Newton–Raphson, the slides observe, "works for a deterministic case, which does not have to involve random data". It uses nothing about where $\ell_n$ came from. But a log-likelihood is not an arbitrary function, and the second method exploits that.

Recall from Chapter 5 why we maximize the likelihood at all. What we would really like to minimize is the Kullback–Leibler divergence between the true distribution and the model at a candidate parameter; up to a constant that does not depend on the candidate, it is minus the *expected* log-likelihood. We cannot compute an expectation under the unknown truth, so we replace it by an average over the data, and that average is the log-likelihood divided by $n$. The lecture adds that for GLMs, where the $Y_i$ are independent but not identically distributed, the same reasoning holds with the KL divergence between products of distributions: the expectation of $\frac1n\ell_n$ is $\frac1n\sum_i\mathbb{E}\log f_{\theta_i}(Y_i)$.

(In this subsection $\boldsymbol\theta$ is a generic parameter vector, as on the slides; for a GLM it will be $\boldsymbol\beta$, and it is not the canonical parameter $\theta_i$ of Section 16.2.) Now look at what Newton needs at the current iterate $\boldsymbol\theta^{(k)}$: the Hessian of the function being maximized. Rigollet's idea is to use, in place of the Hessian of the log-likelihood, the Hessian of the function we *wish* we were maximizing, the expected log-likelihood. To compute that expectation we need a distribution, and the only candidate available is the current one. So, as the lecturer puts it, we take a leap of faith and pretend that the current iterate is the true parameter. The expectation of the Hessian of the log-likelihood at $\boldsymbol\theta$, taken under the same $\boldsymbol\theta$, is the negative of the Fisher information, by the second form of the information in Chapter 6 (Theorem 6.4 and Theorem 6.8):

$$
\mathbb{E}_{\boldsymbol\theta}\big[H_{\ell_n}(\boldsymbol\theta)\big] = -I(\boldsymbol\theta).
$$

A word on normalization. In Chapter 6, for i.i.d. observations, $I(\theta)$ was the information of *one* observation and the sample carried $nI(\theta)$. In this chapter, as on the slides, $I(\boldsymbol\theta)$ denotes the information of the whole sample, $-\mathbb{E}[H_{\ell_n}]$, which for a GLM is a sum of $n$ different per-observation terms. The lecturer flags the same point when a student asks why $\ell_n$ rather than one observation appears: strictly one should look at $\ell_n/n$, and the factor $1/n$ cancels in the update.

Substituting $-I$ for $H$ in the Newton step changes the minus sign into a plus sign:

> **Definition 16.2 (Fisher scoring)**
>
> Starting from $\boldsymbol\theta^{(0)}$, define $\boldsymbol\theta^{(k+1)} = \boldsymbol\theta^{(k)} + I(\boldsymbol\theta^{(k)})^{-1}\nabla\ell_n(\boldsymbol\theta^{(k)})$, where $I(\boldsymbol\theta) = -\mathbb{E}_{\boldsymbol\theta}[H_{\ell_n}(\boldsymbol\theta)]$ is the Fisher information of the sample, the expectation being taken conditionally on the covariates.

The name comes from the two ingredients: the gradient of the log-likelihood is called the *score*, and the matrix that rescales it is Fisher's information. In a GLM "expectation" always means conditional expectation given $\mathbf{x}_1, \ldots, \mathbf{x}_n$, the lecture insists, because the only distributions in the model are those of $Y_i$ given $\mathbf{x}_i$.

### What the substitution buys, and what it costs

The slides make three claims: the information matrix is positive definite and can stand in for the Hessian; Fisher scoring has essentially the same convergence properties as Newton–Raphson; and it is often easier to compute $I$ than $H_{\ell_n}$.

*Positive definiteness.* By Theorem 6.8, $I(\boldsymbol\theta)$ is the covariance matrix of the score, so $\mathbf{v}^\top I\mathbf{v} = \mathrm{Var}(\mathbf{v}^\top\nabla\ell_n) \geq 0$ always; for a GLM with $\mathbb{X}$ of rank $p$ we will see in Section 16.5 that $I(\boldsymbol\beta) = \mathbb{X}^\top W\mathbb{X}$ with positive weights, which is positive definite by the argument of Theorem 16.1. The observed Hessian, by contrast, need not be negative definite away from the maximizer when the log-likelihood is not concave. Positive definiteness of $I$ has a useful consequence: the Fisher scoring direction $\mathbf{d} = I^{-1}\nabla\ell_n$ always points uphill, because the rate of change of $\ell_n$ in that direction is $\nabla\ell_n^\top\mathbf{d} = \nabla\ell_n^\top I^{-1}\nabla\ell_n > 0$ whenever the gradient is not zero (the inverse of a positive definite matrix is positive definite). So a short enough step in that direction increases the likelihood, and step-halving can always find one (Exercise 16.16).

*Ease of computation.* The Hessian of a log-likelihood is a derivative of a product, so it splits into two terms ("u prime v plus u v prime", in the lecture's phrase). We will see in Section 16.5 that one of the two has conditional expectation zero, so taking the expectation before inverting cuts the formula roughly in half.

*Convergence.* The lecture's comment is candid: one might think that using more information should help, but it does not necessarily, because the substitution pretends at every step that the current iterate is the truth, which is only approximately right once the iterate is close to the truth; "what I gained I lost again". In practice the two methods take a similar number of steps. (Beyond the course: near the maximizer, Fisher scoring converges at a linear rate whose constant measures the gap between the observed and expected information there; by the law of large numbers that gap is small for large $n$, so the rate is fast, but strictly it is not quadratic unless the two matrices coincide.)

### When the two methods coincide

For logistic regression with the logit link, Section 16.2 found the Hessian $H_{\ell_n}(\boldsymbol\beta) = -\sum_i p_i(1 - p_i)\mathbf{x}_i\mathbf{x}_i^\top$. The responses $Y_i$ do not appear. Conditionally on the covariates it is not random at all, so it equals its own expectation:

$$
H_{\ell_n}(\boldsymbol\beta) = \mathbb{E}\big[H_{\ell_n}(\boldsymbol\beta)\big] = -I(\boldsymbol\beta).
$$

Newton–Raphson and Fisher scoring are the same algorithm here. The lecture explains why this is no accident (answering a student's question): with any canonical link, $\ell_n = \frac1\phi\sum_i[Y_i\,\mathbf{x}_i^\top\boldsymbol\beta - b(\mathbf{x}_i^\top\boldsymbol\beta)]$, and the data enter only through the term that is linear in $\boldsymbol\beta$, which two derivatives annihilate. A Hessian that depends on $Y$ requires a non-canonical link, where $h$ is not the identity. Here is such a model, author-created to make the difference visible.

> **Worked example 16.3: Poisson regression with the identity link (author-created)**
>
> Counts $Y_i$ are Poisson with mean $\mu_i = \beta x_i$, for known positive exposures $x_i$ and an unknown rate $\beta > 0$. (Think of $x_i$ as the length of the $i$-th observation window and $\beta$ as events per unit length.) This is a GLM with one covariate, no intercept and the identity link $g(\mu) = \mu$, which is not the canonical log link.
>
> *Log-likelihood.* $\ell_n(\beta) = \sum_i[Y_i\log(\beta x_i) - \beta x_i] + \text{const}$, so $\ell_n'(\beta) = \frac{\sum_i Y_i}{\beta} - \sum_i x_i$ and $\ell_n''(\beta) = -\frac{\sum_i Y_i}{\beta^2}$. The Hessian contains the data.
>
> *Information.* Since $\mathbb{E}[Y_i] = \beta x_i$, $I(\beta) = -\mathbb{E}[\ell_n''(\beta)] = \frac{\sum_i \beta x_i}{\beta^2} = \frac{\sum_i x_i}{\beta}$.
>
> *MLE.* $\ell_n' = 0$ gives $\hat\beta = \sum_i Y_i/\sum_i x_i$ (when $\sum_i Y_i > 0$), and $\ell_n'' < 0$ for $\beta > 0$, so $\ell_n$ is strictly concave and this is the maximizer.
>
> *Fisher scoring:* $\beta + \frac{\sum Y_i/\beta - \sum x_i}{\sum x_i/\beta} = \beta + \frac{\sum Y_i - \beta\sum x_i}{\sum x_i} = \frac{\sum Y_i}{\sum x_i} = \hat\beta$. One step lands exactly on the MLE, from any start.
>
> *Newton–Raphson:* $\beta + \frac{\sum Y_i/\beta - \sum x_i}{\sum Y_i/\beta^2} = \beta + \beta - \frac{\beta^2\sum x_i}{\sum Y_i} = \beta\Big(2 - \frac{\beta}{\hat\beta}\Big)$. Subtracting $\hat\beta$ and simplifying, $\beta^{(k+1)} - \hat\beta = -\frac{(\beta^{(k)} - \hat\beta)^2}{\hat\beta}$.
>
> *Numbers.* Take $x = (1, 2, 3, 4)$ and $Y = (2, 3, 7, 8)$, so $\sum Y_i = 20$, $\sum x_i = 10$ and $\hat\beta = 2$. From $\beta^{(0)} = 1$, Fisher scoring gives $2$ at once. Newton gives $1.5$, $1.875$, $1.9921875$, $1.99996948$: errors $1$, $0.5$, $0.125$, $0.0078$, $0.00003$, each equal to the square of the previous one divided by 2, which is quadratic convergence in its purest form. From $\beta^{(0)} = 4.5$ Newton proposes $4.5(2 - 2.25) = -1.125$, a negative Poisson mean: the iteration leaves the parameter space although $\ell_n$ is strictly concave. Newton converges exactly for starts in $(0, 2\hat\beta) = (0, 4)$.
>
> *Observed versus expected information.* At $\beta = 1$ the observed information is $-\ell_n''(1) = 20$, the expected one is $I(1) = 10$. At $\hat\beta = 2$ both equal $5$ (because $\sum Y_i = \hat\beta\sum x_i$ there), which is why Newton, too, converges fast once it is close.

The example is extreme in one direction: Fisher scoring is exact in one step because here the scoring increment $\ell_n'(\beta)/I(\beta) = (\sum_i Y_i - \beta\sum_i x_i)/\sum_i x_i = \hat\beta - \beta$ is exactly the distance to the MLE. It is not typical; normally both methods need several steps. What is typical is the qualitative lesson: the two methods are different algorithms when the link is not canonical, both converge fast close to the maximizer, and the expected information is often simpler (here it does not involve the data at all) and better behaved (here it can never produce a negative rate from a positive start).

## 16.5 The score and the Fisher information of a GLM

We now do for a general GLM what we did for logistic regression: compute the gradient and the expected Hessian of $\ell_n(\boldsymbol\beta)$. The computation is the heart of the lecture, and its outcome is that the Fisher information takes the form $\mathbb{X}^\top W\mathbb{X}$ for a diagonal matrix of weights $W$, which is what will connect Fisher scoring with weighted least squares.

### Notation for this section

For observation $i$: the linear predictor $\eta_i = \mathbf{x}_i^\top\boldsymbol\beta$, the mean $\mu_i = g^{-1}(\eta_i)$, the canonical parameter $\theta_i = h(\eta_i)$, and

$$
V_i = \frac{d\mu_i}{d\theta_i} = b''(\theta_i),
$$

so that $\mathrm{Var}(Y_i \mid \mathbf{x}_i) = \phi V_i$. When $\phi = 1$, $V_i$ is the variance. Viewed as a function of the mean, $V(\mu) = b''\big((b')^{-1}(\mu)\big)$ is called the **variance function** of the family: $V(\mu) = \mu(1 - \mu)$ for Bernoulli, $V(\mu) = \mu$ for Poisson, $V(\mu) = 1$ for Gaussian and $V(\mu) = \mu^2$ for Gamma (Chapter 15, Section 15.5).

### The gradient, by the chain rule

The log-likelihood is a sum, $\ell_n = \sum_i \ell_i$ with $\ell_i = \frac{Y_i\theta_i - b(\theta_i)}{\phi}$ (plus a constant), and $\boldsymbol\beta$ influences $\ell_i$ only through $\theta_i$. So

$$
\frac{\partial\ell_n}{\partial\beta_j} = \sum_{i=1}^n \frac{\partial\ell_i}{\partial\theta_i}\,\frac{\partial\theta_i}{\partial\beta_j} = \sum_{i=1}^n \frac{Y_i - b'(\theta_i)}{\phi}\;h'(\mathbf{x}_i^\top\boldsymbol\beta)\,x_{ij} = \sum_{i=1}^n \frac{Y_i - \mu_i}{\phi}\;h'(\eta_i)\,x_{ij}.
$$

The first factor came from differentiating $Y_i\theta_i - b(\theta_i)$ in $\theta_i$; the second is the chain rule for $\theta_i = h(\eta_i)$ with $\partial\eta_i/\partial\beta_j = x_{ij}$.

Now comes a step that looks pointless and is not. Multiply and divide each term by $g'(\mu_i)$:

$$
\frac{\partial\ell_n}{\partial\beta_j} = \sum_{i=1}^n \big(g'(\mu_i)Y_i - g'(\mu_i)\mu_i\big)\;\frac{h'(\eta_i)}{g'(\mu_i)\,\phi}\;x_{ij} = \sum_{i=1}^n (\tilde Y_i - \tilde\mu_i)\,W_i\,x_{ij},
$$

with

$$
\tilde Y_i = g'(\mu_i)\,Y_i, \qquad \tilde\mu_i = g'(\mu_i)\,\mu_i, \qquad W_i = \frac{h'(\eta_i)}{g'(\mu_i)\,\phi}.
$$

Collect the $W_i$ in the diagonal matrix $W = \mathrm{diag}(W_1, \ldots, W_n)$ and the $\tilde Y_i$, $\tilde\mu_i$ in vectors $\tilde{\mathbf{Y}}$, $\tilde{\boldsymbol\mu}$. The $j$-th coordinate of $\mathbb{X}^\top\mathbf{u}$ is $\sum_i x_{ij}u_i$, so with $u_i = W_i(\tilde Y_i - \tilde\mu_i)$:

$$
\nabla\ell_n(\boldsymbol\beta) = \mathbb{X}^\top W\,(\tilde{\mathbf{Y}} - \tilde{\boldsymbol\mu}).
$$

As in the logistic case, the gradient is a weighted sum of the covariate vectors $\mathbf{x}_i$, which the lecture notes will always happen in a GLM, because the $\mathbf{x}_i$ come out of differentiating $\mathbf{x}_i^\top\boldsymbol\beta$. Rigollet admits that on this slide the factor $g'(\mu_i)$ "will make no sense"; its purpose is that the *same* $W$ will appear in the information matrix. In the following lecture he redoes the computation without the factor and shows that it reappears by itself in the Hessian.

### The Hessian

Differentiate $\frac{\partial\ell_n}{\partial\beta_j} = \frac1\phi\sum_i (Y_i - \mu_i)\,h'(\eta_i)\,x_{ij}$ with respect to $\beta_k$. The data $Y_i$ do not depend on $\boldsymbol\beta$; both $\mu_i$ and $h'(\eta_i)$ do. By the product rule,

$$
\frac{\partial^2\ell_n}{\partial\beta_j\,\partial\beta_k} = \frac1\phi\sum_{i=1}^n \Big[(Y_i - \mu_i)\,h''(\eta_i)\,x_{ik} - \frac{\partial\mu_i}{\partial\beta_k}\,h'(\eta_i)\Big]x_{ij}.
$$

For the derivative of the mean, use $\mu_i = b'(\theta_i) = b'(h(\eta_i))$ and the chain rule twice:

$$
\frac{\partial\mu_i}{\partial\beta_k} = b''(\theta_i)\,h'(\eta_i)\,x_{ik}.
$$

Substituting,

$$
\frac{\partial^2\ell_n}{\partial\beta_j\,\partial\beta_k} = \frac1\phi\sum_{i=1}^n \Big[(Y_i - \mu_i)\,h''(\eta_i) - b''(\theta_i)\,h'(\eta_i)^2\Big]x_{ij}\,x_{ik}.
$$

The Hessian has two pieces. The first contains the data through $Y_i - \mu_i$; the second does not.

### The expected Hessian

Take the conditional expectation given the covariates. Everything except $Y_i$ is a function of the covariates and $\boldsymbol\beta$, and $\mathbb{E}[Y_i - \mu_i \mid \mathbf{x}_i] = 0$ because $\mu_i$ is the conditional mean. The first piece disappears:

$$
\mathbb{E}\big[H_{\ell_n}(\boldsymbol\beta)\big] = -\frac1\phi\sum_{i=1}^n b''(\theta_i)\,h'(\eta_i)^2\,\mathbf{x}_i\mathbf{x}_i^\top.
$$

This is the "half of the formula that goes away" promised in Section 16.4. Note that in the canonical case $h'' = 0$ and the first piece was zero to begin with, which is Section 16.4's observation that Newton and Fisher scoring then coincide. (The lecture's live derivation dropped the minus sign and a student caught it; the sign must be negative, since $I = -\mathbb{E}[H]$ is positive semidefinite.)

To bring in the weights we need one identity.

> **Lemma 16.3 (the link identity)**
>
> Let $g$ be differentiable with $g' \neq 0$ (strictly monotone and smooth). With $h = (g \circ b')^{-1}$, for every $\eta$ in the range of the linear predictor, $b''(h(\eta))\,h'(\eta) = \dfrac{1}{g'(g^{-1}(\eta))}$. In the notation of this section, $V_i\,h'(\eta_i) = 1/g'(\mu_i)$.

**Proof.** Since $h$ is the inverse of $g \circ b'$, we have $g(b'(h(\eta))) = \eta$, so $b'(h(\eta)) = g^{-1}(\eta)$; in words, $b' \circ h = g^{-1}$ (both send the linear predictor to the mean). Differentiate both sides in $\eta$. On the left the chain rule gives $b''(h(\eta))h'(\eta)$. On the right, the derivative of an inverse function is one over the derivative of the function at the corresponding point: $(g^{-1})'(\eta) = 1/g'(g^{-1}(\eta))$. With $\eta = \eta_i$, $h(\eta_i) = \theta_i$ and $g^{-1}(\eta_i) = \mu_i$ this is the claim. ∎

Use the lemma on one of the two factors $h'(\eta_i)$ in $b''(\theta_i)h'(\eta_i)^2 = [b''(\theta_i)h'(\eta_i)]\,h'(\eta_i) = h'(\eta_i)/g'(\mu_i)$. Then

$$
I(\boldsymbol\beta) = -\mathbb{E}\big[H_{\ell_n}(\boldsymbol\beta)\big] = \sum_{i=1}^n \frac{h'(\eta_i)}{g'(\mu_i)\,\phi}\,\mathbf{x}_i\mathbf{x}_i^\top = \mathbb{X}^\top W\mathbb{X},
$$

with exactly the weights $W_i$ of the gradient. (The $(j, k)$ entry of $\mathbb{X}^\top W\mathbb{X}$ is $\sum_i x_{ij}W_ix_{ik}$, which is the $(j, k)$ entry of $\sum_i W_i\mathbf{x}_i\mathbf{x}_i^\top$.) This is the reason for the factor $g'(\mu_i)$ in the gradient: the weight matrix that the information matrix forces on us is $W$, and dividing by $g'$ in the gradient makes it appear there too.

> **Theorem 16.4 (score and Fisher information of a GLM)**
>
> For a GLM with canonical exponential family $(b, \phi)$, link $g$ and design $\mathbb{X}$, the score and the Fisher information of the sample at $\boldsymbol\beta$ are $\nabla\ell_n(\boldsymbol\beta) = \mathbb{X}^\top W(\tilde{\mathbf{Y}} - \tilde{\boldsymbol\mu})$ and $I(\boldsymbol\beta) = \mathbb{X}^\top W\mathbb{X}$, where $W = \mathrm{diag}(W_i)$ and, equivalently,
>
> $W_i = \dfrac{h'(\eta_i)}{g'(\mu_i)\,\phi} = \dfrac{1}{\phi\,V(\mu_i)\,g'(\mu_i)^2} = \dfrac{1}{\mathrm{Var}(Y_i \mid \mathbf{x}_i)\,g'(\mu_i)^2}.$

The second form follows from the lemma by writing $h'(\eta_i) = 1/(V_ig'(\mu_i))$, and the third from $\mathrm{Var}(Y_i \mid \mathbf{x}_i) = \phi V(\mu_i)$. The second form is the practical one: it needs only the link and the variance function. It also shows that every weight is positive, so by the argument of Theorem 16.1 the information is positive definite whenever $\mathbb{X}$ has rank $p$, whatever the link.

### The weights for the common models

| model | link $g(\mu)$ | $g'(\mu)$ | $V(\mu)$ | weight $W_i$ (with $\phi$) |
|---|---|---|---|---|
| Gaussian, identity | $\mu$ | $1$ | $1$ | $1/\sigma^2$ |
| Bernoulli, logit | $\log\frac{\mu}{1 - \mu}$ | $\frac{1}{\mu(1 - \mu)}$ | $\mu(1 - \mu)$ | $\mu_i(1 - \mu_i)$ |
| Poisson, log | $\log\mu$ | $1/\mu$ | $\mu$ | $\mu_i$ |
| Poisson, identity | $\mu$ | $1$ | $\mu$ | $1/\mu_i$ |
| Gamma, log | $\log\mu$ | $1/\mu$ | $\mu^2$ | $1/\phi$ |

Each entry is a one-line substitution into $1/(\phi Vg'^2)$. For instance, Bernoulli with logit: $\phi = 1$, $V g'^2 = \mu(1 - \mu)\cdot\frac{1}{\mu^2(1 - \mu)^2} = \frac{1}{\mu(1 - \mu)}$, so $W_i = \mu_i(1 - \mu_i)$, the weight in the logistic Hessian of Section 16.2. Poisson with identity link: $W_i = 1/\mu_i$, so $I(\beta) = \sum_i x_i^2/(\beta x_i) = \sum_i x_i/\beta$, which matches Worked example 16.3. For the dose-response data at $\boldsymbol\beta = 0$, every $p_i = \frac12$ and every $W_i = \frac14$, so

$$
I(\mathbf{0}) = \tfrac14\,\mathbb{X}^\top\mathbb{X} = \tfrac14\begin{bmatrix} 6 & 15\\ 15 & 55\end{bmatrix} = \begin{bmatrix} 1.5 & 3.75\\ 3.75 & 13.75\end{bmatrix},
$$

using $\sum_i 1 = 6$, $\sum_i x_i = 15$ and $\sum_i x_i^2 = 0 + 1 + 4 + 9 + 16 + 25 = 55$.

For a canonical link, $g = (b')^{-1}$ gives $g'(\mu) = 1/V(\mu)$, so $W_i = V(\mu_i)/\phi$: the weight is the variance function itself. The Gaussian row says that for the linear model all weights are equal; we will see that IRLS then reduces to a single ordinary least squares fit.

## 16.6 Weighted least squares

The slides now "open a parenthesis" on weighted least squares, and so do we. The formula we are about to derive is the second half of the bridge to IRLS. It is also a regression tool in its own right; Chapter 11 (Section 11.11) met it as generalized least squares, from Problem 1 of Problem Set 8.

### The problem: observations of unequal reliability

The lecturer draws a picture. Points on the left of a scatter plot have variance 100, points on the right variance 1. Ordinary least squares treats every residual equally and lets the wild left-hand points pull the line around. Common sense says: trust the precise points more. Weighted least squares does exactly that.

<!-- visual:f16-2 -->

The figure makes the lecture's sketch concrete with ten points (author-created): five noisy ones on the left with standard deviation 10, five precise ones on the right with standard deviation 1, all scattered around the same true line. Look at the two fitted lines. The ordinary least squares line (dashed) is dragged towards the noisy points, which happen to lie mostly above the true line, and ends up with a *negative* slope, $-0.37$. The weighted line (solid) passes close to the precise points and has slope $0.32$, much nearer the true $0.5$; it is still pulled a little by the noisy points, because they sit far to the left and a point far from the others has leverage even with a small weight. The weights are the reciprocals of the variances, $1/100$ and $1$.

### The model and its maximum likelihood estimator

Assume $\mathbf{Y} = \mathbb{X}\boldsymbol\beta + \boldsymbol\varepsilon$ with $\boldsymbol\varepsilon \sim \mathcal{N}_n(0, W^{-1})$, where $W = \mathrm{diag}(w_1, \ldots, w_n)$ is known and every $w_i > 0$. So the errors are independent, $\varepsilon_i \sim \mathcal{N}(0, 1/w_i)$: a large weight means a small variance. Unequal variances make the model **heteroscedastic** ("hetero", not the same; "scedastic", scale, as the lecturer explains).

The Gaussian density of $\mathbf{Y}$ is proportional to $\exp\big(-\frac12(\mathbf{Y} - \mathbb{X}\boldsymbol\beta)^\top W(\mathbf{Y} - \mathbb{X}\boldsymbol\beta)\big)$, with a normalizing constant that involves $\det W$ but not $\boldsymbol\beta$. So the log-likelihood is a constant minus $\frac12(\mathbf{Y} - \mathbb{X}\boldsymbol\beta)^\top W(\mathbf{Y} - \mathbb{X}\boldsymbol\beta)$, and maximizing it means solving the **weighted least squares** problem

$$
\min_{\boldsymbol\beta \in \mathbb{R}^p}\;(\mathbf{Y} - \mathbb{X}\boldsymbol\beta)^\top W(\mathbf{Y} - \mathbb{X}\boldsymbol\beta) = \min_{\boldsymbol\beta}\;\sum_{i=1}^n w_i\big(Y_i - \mathbf{x}_i^\top\boldsymbol\beta\big)^2 .
$$

> **Theorem 16.5 (weighted least squares)**
>
> If every $w_i > 0$ and $\mathbb{X}$ has rank $p$, the weighted least squares problem has the unique solution $\hat{\boldsymbol\beta}_W = (\mathbb{X}^\top W\mathbb{X})^{-1}\mathbb{X}^\top W\mathbf{Y}$.

**Proof (the lecture's "lazy" route).** Let $W^{1/2} = \mathrm{diag}(\sqrt{w_1}, \ldots, \sqrt{w_n})$, so that $W^{1/2}W^{1/2} = W$ and $(W^{1/2})^\top = W^{1/2}$. Then

$$
(\mathbf{Y} - \mathbb{X}\boldsymbol\beta)^\top W(\mathbf{Y} - \mathbb{X}\boldsymbol\beta) = \big(W^{1/2}\mathbf{Y} - W^{1/2}\mathbb{X}\boldsymbol\beta\big)^\top\big(W^{1/2}\mathbf{Y} - W^{1/2}\mathbb{X}\boldsymbol\beta\big) = \|\mathbf{Y}' - \mathbb{X}'\boldsymbol\beta\|^2,
$$

with $\mathbf{Y}' = W^{1/2}\mathbf{Y}$ and $\mathbb{X}' = W^{1/2}\mathbb{X}$. This is an ordinary least squares problem for the response $\mathbf{Y}'$ and design $\mathbb{X}'$. The design $\mathbb{X}'$ has rank $p$ because $W^{1/2}$ is invertible ($\mathbb{X}'\mathbf{v} = 0$ implies $\mathbb{X}\mathbf{v} = 0$ implies $\mathbf{v} = 0$). By the least squares theorem of Chapter 11 the unique solution is

$$
(\mathbb{X}'^\top\mathbb{X}')^{-1}\mathbb{X}'^\top\mathbf{Y}' = (\mathbb{X}^\top W^{1/2}W^{1/2}\mathbb{X})^{-1}\mathbb{X}^\top W^{1/2}W^{1/2}\mathbf{Y} = (\mathbb{X}^\top W\mathbb{X})^{-1}\mathbb{X}^\top W\mathbf{Y}. \;∎
$$

The rescaling has a plain meaning: dividing row $i$ of the problem by the standard deviation $1/\sqrt{w_i}$ of its error makes all errors have variance 1, and then ordinary least squares is the right tool. Exercise 16.7 derives the same formula from the normal equations $\mathbb{X}^\top W(\mathbf{Y} - \mathbb{X}\boldsymbol\beta) = 0$.

A note on the slides: the weighted least squares slide prints the solution as $(\mathbb{X}^\top W\mathbb{X})^{-1}\mathbb{X}^\top W(\mathbb{X}^\top W\mathbb{X})\mathbf{Y}$. A student asked about it in the next lecture, and Rigollet confirmed it is a typo: the product is not even dimensionally compatible, and the correct solution is the one in Theorem 16.5. He also stresses that nothing in the computation used the diagonal form of $W$; any symmetric positive definite $W$ works, and for correlated errors $W$ is the inverse covariance matrix.

> **Worked example 16.4: weighted versus ordinary least squares**
>
> Four points $x = (0, 1, 2, 3)$, $y = (1, 2, 2, 4)$, where the last two have a variance four times smaller than the first two, so their weights (reciprocal variances, up to a common factor) are $w = (1, 1, 4, 4)$. Fit $y = \beta_0 + \beta_1 x$.
>
> *Weighted sums.* $\sum w_i = 10$, $\sum w_ix_i = 0 + 1 + 8 + 12 = 21$, $\sum w_ix_i^2 = 0 + 1 + 16 + 36 = 53$, $\sum w_iy_i = 1 + 2 + 8 + 16 = 27$, $\sum w_ix_iy_i = 0 + 2 + 16 + 48 = 66$.
>
> *System.* $\mathbb{X}^\top W\mathbb{X} = \begin{bmatrix} 10 & 21\\ 21 & 53\end{bmatrix}$ with determinant $530 - 441 = 89$, and $\mathbb{X}^\top W\mathbf{y} = (27, 66)$. The inverse of a 2 by 2 matrix gives $\hat{\boldsymbol\beta}_W = \frac{1}{89}(53\cdot 27 - 21\cdot 66,\; -21\cdot 27 + 10\cdot 66) = \frac{1}{89}(45, 93) = (0.5056, 1.0449)$.
>
> *Ordinary least squares* for comparison: $\mathbb{X}^\top\mathbb{X} = \begin{bmatrix} 4 & 6\\ 6 & 14\end{bmatrix}$, $\mathbb{X}^\top\mathbf{y} = (9, 18)$, determinant 20, so $\hat{\boldsymbol\beta} = \frac{1}{20}(14\cdot 9 - 6\cdot 18,\; -6\cdot 9 + 4\cdot 18) = (0.9, 0.9)$.
>
> *Reading the difference.* The precise points $(2, 2)$ and $(3, 4)$ have slope 2 between them, the imprecise ones $(0, 1)$ and $(1, 2)$ slope 1. The weighted fit tilts towards the precise pair (slope $1.04$ instead of $0.9$). Its weighted sum of squared residuals is $\sum w_i(y_i - \hat y_i)^2 = 212/89 = 2.3820$, smaller than the value $53/20 = 2.65$ that the ordinary least squares line achieves for the same weighted criterion, as it must be.

Weighted least squares is, in the lecturer's words, routinely implemented in statistical software: every least squares routine accepts weights. That is the whole point of the next section.

## 16.7 Iteratively reweighted least squares

### Fisher scoring is a weighted least squares problem

Put Sections 16.4 and 16.5 together. The Fisher scoring update for a GLM is

$$
\boldsymbol\beta^{(k+1)} = \boldsymbol\beta^{(k)} + I(\boldsymbol\beta^{(k)})^{-1}\nabla\ell_n(\boldsymbol\beta^{(k)}) = \boldsymbol\beta^{(k)} + (\mathbb{X}^\top W^{(k)}\mathbb{X})^{-1}\mathbb{X}^\top W^{(k)}(\tilde{\mathbf{Y}}^{(k)} - \tilde{\boldsymbol\mu}^{(k)}),
$$

where the superscript $(k)$ means "evaluated at $\boldsymbol\beta^{(k)}$": the means $\mu_i^{(k)} = g^{-1}(\mathbf{x}_i^\top\boldsymbol\beta^{(k)})$, the weights $W^{(k)}$, and $\tilde Y_i^{(k)} - \tilde\mu_i^{(k)} = g'(\mu_i^{(k)})(Y_i - \mu_i^{(k)})$.

Now write $\boldsymbol\beta^{(k)}$ itself in the same form. Since $(\mathbb{X}^\top W^{(k)}\mathbb{X})^{-1}(\mathbb{X}^\top W^{(k)}\mathbb{X}) = I_p$, the identity matrix,

$$
\boldsymbol\beta^{(k)} = (\mathbb{X}^\top W^{(k)}\mathbb{X})^{-1}\mathbb{X}^\top W^{(k)}\,\mathbb{X}\boldsymbol\beta^{(k)} .
$$

Adding the two expressions, which share the factor $(\mathbb{X}^\top W^{(k)}\mathbb{X})^{-1}\mathbb{X}^\top W^{(k)}$ on the left,

$$
\boldsymbol\beta^{(k+1)} = (\mathbb{X}^\top W^{(k)}\mathbb{X})^{-1}\mathbb{X}^\top W^{(k)}\,\mathbf{Z}^{(k)}, \qquad \mathbf{Z}^{(k)} = \mathbb{X}\boldsymbol\beta^{(k)} + \tilde{\mathbf{Y}}^{(k)} - \tilde{\boldsymbol\mu}^{(k)} .
$$

Compare with Theorem 16.5. The right-hand side is precisely the weighted least squares estimator for the response $\mathbf{Z}^{(k)}$, the design $\mathbb{X}$ and the weights $W^{(k)}$. The slides put it in two lines: the update "reminds us of weighted least squares" with $W^{(k)}$ as weight matrix and $\tilde{\mathbf{Y}} - \tilde{\boldsymbol\mu} + \mathbb{X}\boldsymbol\beta^{(k)}$ as response, "so we can obtain $\boldsymbol\beta^{(k+1)}$ using any system for WLS". Coordinate by coordinate the response is

$$
Z_i^{(k)} = \eta_i^{(k)} + g'(\mu_i^{(k)})\,(Y_i - \mu_i^{(k)}), \qquad \eta_i^{(k)} = \mathbf{x}_i^\top\boldsymbol\beta^{(k)},
$$

called the **adjusted dependent response** (or *working response*).

> **Theorem 16.6 (Fisher scoring is iteratively reweighted least squares)**
>
> For a GLM, one step of Fisher scoring from $\boldsymbol\beta^{(k)}$ produces the weighted least squares fit of the adjusted responses $Z_i^{(k)}$ on the covariates $\mathbf{x}_i$ with weights $W_i^{(k)} = 1/\big(\phi\,V(\mu_i^{(k)})\,g'(\mu_i^{(k)})^2\big)$. If the link is canonical, the same is true of Newton–Raphson.

The proof is the display above, together with Theorem 16.4 for the forms of the gradient and the information and Section 16.4 for the canonical case.

The lecture presents a second, equivalent organization of the same step. Instead of folding $\boldsymbol\beta^{(k)}$ into the response, run weighted least squares on the response $\tilde{\mathbf{Y}}^{(k)} - \tilde{\boldsymbol\mu}^{(k)}$ alone; call the result $\hat{\mathbf{u}}^{(k+1)} = (\mathbb{X}^\top W^{(k)}\mathbb{X})^{-1}\mathbb{X}^\top W^{(k)}(\tilde{\mathbf{Y}}^{(k)} - \tilde{\boldsymbol\mu}^{(k)})$, and set $\boldsymbol\beta^{(k+1)} = \boldsymbol\beta^{(k)} + \hat{\mathbf{u}}^{(k+1)}$. The weighted least squares estimator is linear in the response, so the two routes give the same answer. The second shows the increment; the first is how the algorithm is usually coded.

### Why the adjusted response is the natural thing to regress

The algebra above is complete, but it hides a simple idea worth making explicit (this interpretation is standard, though the course does not spell it out). In a linear model we would regress $Y_i$ on $\mathbf{x}_i$. In a GLM it is $g(\mu_i)$, not $\mu_i$, that is linear in the covariates, so one might try regressing $g(Y_i)$ on $\mathbf{x}_i$. That fails at once for binary data, because $g(0) = \log 0 = -\infty$ for the logit. The adjusted response is the next best thing: the first-order Taylor expansion of $g(Y_i)$ around the current mean,

$$
g(Y_i) \approx g(\mu_i) + g'(\mu_i)(Y_i - \mu_i) = \eta_i + g'(\mu_i)(Y_i - \mu_i) = Z_i ,
$$

which is always finite. Under the model at the current parameter, $\mathbb{E}[Z_i] = \eta_i = \mathbf{x}_i^\top\boldsymbol\beta$, so $Z_i$ follows a linear model, and

$$
\mathrm{Var}(Z_i) = g'(\mu_i)^2\,\mathrm{Var}(Y_i) = g'(\mu_i)^2\,\phi\,V(\mu_i) = \frac{1}{W_i}.
$$

So the working responses follow a heteroscedastic linear model, $Z_i = \mathbf{x}_i^\top\boldsymbol\beta + \text{error}$ with error variance $1/W_i$, and Section 16.6 told us that the right estimator for such a model is weighted least squares with weights equal to the reciprocal variances. The GLM weights are not arbitrary: they are exactly the precisions of the linearized responses. Because $W$ and $\mathbf{Z}$ depend on the current $\boldsymbol\beta$, the linearization and the weights must be redone after each fit. That is the "iteratively reweighted" in the name.

### The algorithm

Following the slides ("IRLS procedure (1)"), one iteration takes $\boldsymbol\beta^{(k)}$ to $\boldsymbol\beta^{(k+1)}$ in four steps:

1. Fix $\boldsymbol\beta^{(k)}$ and compute $\eta_i^{(k)} = \mathbf{x}_i^\top\boldsymbol\beta^{(k)}$ and $\mu_i^{(k)} = g^{-1}(\eta_i^{(k)})$.
2. Compute the adjusted dependent responses $Z_i^{(k)} = \eta_i^{(k)} + g'(\mu_i^{(k)})(Y_i - \mu_i^{(k)})$.
3. Compute the weights $W_i^{(k)} = h'(\eta_i^{(k)})/(g'(\mu_i^{(k)})\phi) = 1/(\phi\,V(\mu_i^{(k)})\,g'(\mu_i^{(k)})^2)$.
4. Regress $\mathbf{Z}^{(k)}$ on the design $\mathbb{X}$ with weights $W^{(k)}$; the result is $\boldsymbol\beta^{(k+1)}$.

Repeat until convergence. In pseudo-code:

```
input: X (n x p), Y (n), link g with derivative g', variance function V
mu  <- starting means (e.g. adjusted Y, see below)
eta <- g(mu)
repeat:
    z   <- eta + g'(mu) * (Y - mu)          # working response
    w   <- 1 / (V(mu) * g'(mu)^2)           # working weights (phi omitted)
    beta_new <- weighted_least_squares(X, z, w)
    eta <- X beta_new ;  mu <- g_inverse(eta)
    stop if |beta_new - beta| is small enough
    beta <- beta_new
```

### Worked example: logistic regression on the dose-response data

> **Worked example 16.5: IRLS for the six-subject dose-response data**
>
> The logit link has $g'(\mu) = 1/(\mu(1 - \mu))$ and $V(\mu) = \mu(1 - \mu)$, $\phi = 1$, so $W_i = p_i(1 - p_i)$ and $Z_i = \eta_i + \frac{Y_i - p_i}{p_i(1 - p_i)}$.
>
> *Iteration 1, from $\boldsymbol\beta^{(0)} = (0, 0)$.* Every $\eta_i = 0$, $p_i = \frac12$, $W_i = \frac14$, and $Z_i = 0 + (Y_i - \frac12)/\frac14 = 4Y_i - 2$, so $\mathbf{Z} = (-2, -2, 2, -2, 2, 2)$. The weighted normal equations are $\mathbb{X}^\top W\mathbb{X}\,\boldsymbol\beta = \mathbb{X}^\top W\mathbf{Z}$. The matrix is $I(\mathbf{0})$ from Section 16.5, $\begin{bmatrix} 1.5 & 3.75\\ 3.75 & 13.75\end{bmatrix}$. The right side is $\frac14(\sum Z_i, \sum x_iZ_i) = \frac14(0,\; 0 - 2 + 4 - 6 + 8 + 10) = (0, 3.5)$. The first equation, $1.5\beta_0 + 3.75\beta_1 = 0$, gives $\beta_0 = -2.5\beta_1$; substituting into the second, $(13.75 - 9.375)\beta_1 = 4.375\beta_1 = 3.5$, so $\beta_1 = 0.8$ and $\boldsymbol\beta^{(1)} = (-2, 0.8)$.
>
> *Iteration 2, from $(-2, 0.8)$.* The linear predictors are $\eta = (-2, -1.2, -0.4, 0.4, 1.2, 2)$, the probabilities $p = (0.1192, 0.2315, 0.4013, 0.5987, 0.7685, 0.8808)$, the weights $W = (0.1050, 0.1779, 0.2403, 0.2403, 0.1779, 0.1050)$, and the working responses $\mathbf{Z} = (-3.1353, -2.5012, 2.0918, -2.0918, 2.5012, 3.1353)$. For instance, for subject 3, $Z_3 = -0.4 + (1 - 0.401312)/0.240261 = -0.4 + 2.491825 = 2.0918$. Weighted least squares gives $\boldsymbol\beta^{(2)} = (-2.7744, 1.1098)$.
>
> *Later iterations* are the same computation with new weights and working responses; the table below lists them.

| $k$ | $\beta_0^{(k)}$ | $\beta_1^{(k)}$ | $\ell_n(\boldsymbol\beta^{(k)})$ | distance to $\hat{\boldsymbol\beta}$ |
|---|---|---|---|---|
| 0 | 0 | 0 | $-4.158883$ | $3.27$ |
| 1 | $-2$ | $0.8$ | $-2.606451$ | $1.11$ |
| 2 | $-2.774439$ | $1.109776$ | $-2.484874$ | $0.281$ |
| 3 | $-3.015312$ | $1.206125$ | $-2.478024$ | $0.0213$ |
| 4 | $-3.034950$ | $1.213980$ | $-2.477987$ | $1.3 \times 10^{-4}$ |
| 5 | $-3.035069$ | $1.214028$ | $-2.477987$ | $4.7 \times 10^{-9}$ |

Here $\ell_n$ is the log-likelihood and the last column is the Euclidean distance to the final answer. The MLE is $\hat{\boldsymbol\beta} = (-3.0351, 1.2140)$. The log-likelihood increases at every step, and the error is roughly squared from one step to the next ($0.0213 \to 1.3 \times 10^{-4} \to 4.7 \times 10^{-9}$), as expected since with the canonical link IRLS is Newton–Raphson.

In terms of the data: each extra unit of dose multiplies the odds of responding by $e^{1.2140} = 3.367$, and the fitted probabilities are $(0.0459, 0.1393, 0.3527, 0.6473, 0.8607, 0.9541)$.

Two details of this example are worth noticing. First, the data are symmetric: the dose pattern and the response pattern are mirror images about $x = 2.5$ (subject $i$ and subject $7 - i$ have doses adding to 5 and responses adding to 1). As a result every iterate satisfies $\beta_0 = -2.5\beta_1$, the fitted probability at dose 2.5 is exactly $\frac12$, and the first coordinate of the gradient, $\sum_i(Y_i - p_i)$, is zero at every step. Second, at the MLE the canonical score equations hold: $\sum_i(Y_i - \hat p_i) = 0$ says that the fitted probabilities add up to the observed number of responders (here 3), and $\sum_i x_i(Y_i - \hat p_i) = 0$ says the same for the dose-weighted totals. Both can be checked on the fitted probabilities above.

<!-- visual:f16-3 -->

The figure compares the speed of IRLS with plain gradient ascent on the same log-likelihood. The vertical axis is the logarithm (base 10) of the distance to the MLE, so a straight downward line means a constant number of digits gained per step, and a curve that bends ever more steeply downward means the number of digits gained grows. IRLS (Newton) bends down: after five steps it is at $10^{-8}$. Gradient ascent with a fixed step size of 0.2 needs about 200 steps to get within $0.006$. The difference is the change of coordinates by the Hessian described in Section 16.3: the dose-response log-likelihood is much more curved in the direction of $\beta_1$ than of $\beta_0$, and only a method that knows the curvature can take the right-sized step in both directions.

### Step through IRLS yourself

<!-- visual:i16-2 -->

The interactive shows one IRLS iteration at a time on the dose-response data, in two linked panels. The left panel lives on the scale of the linear predictor: it shows the working responses $Z_i$ as points whose areas are proportional to the weights $W_i$, and the weighted regression line through them, which is the new linear predictor. The right panel lives on the probability scale: the data, and the fitted curve $p(x) = \sigma(\beta_0 + \beta_1x)$. Press "Step" and watch three things. The working responses of the outer subjects move further out (their probabilities approach 0 or 1, so $g'$ grows). Their weights shrink, because a probability near 0 or 1 has small variance $p(1 - p)$ and therefore a large-variance working response. And after four or five steps nothing moves any more: the regression of the working responses reproduces the line that generated them, which is what convergence means. Switch to the separated data set to see the opposite behaviour, discussed in Section 16.9.

### What IRLS needs, where to start, and when to stop

*What it needs.* The slides list the design $\mathbb{X}$, the responses $\mathbf{Y}$, the link function $g$ and the variance function $V(\mu) = b''(\theta)$. The weights $1/(\phi Vg'^2)$ also involve $\phi$, but $\phi$ is a common factor of all of them, and multiplying every weight by the same constant $c > 0$ does not change the weighted least squares solution: $(\mathbb{X}^\top cW\mathbb{X})^{-1}\mathbb{X}^\top cW\mathbf{Z} = c^{-1}c\,(\mathbb{X}^\top W\mathbb{X})^{-1}\mathbb{X}^\top W\mathbf{Z}$. So the estimate of $\boldsymbol\beta$ does not depend on $\phi$, which is why the pseudo-code omits it; $\phi$ matters only for standard errors (Section 16.8). In the lecture Rigollet wondered aloud whether the variance function is needed and said one needs $\phi$ instead; the weight formula settles it the other way round, with one nuance: for a canonical link $V = 1/g'$, so the link alone determines everything, while for a non-canonical link $V$ must be supplied separately.

*Where to start.* The slides suggest $\boldsymbol\mu^{(0)} = \mathbf{Y}$: the observations are the best available guess of their own means. The lecturer explains how this initializes $\boldsymbol\beta$: pass $\boldsymbol\mu^{(0)}$ through $g$ and regress, which is exactly step 4 of the algorithm with $\eta_i^{(0)} = g(\mu_i^{(0)})$ in step 2. There is a catch the slides do not mention. For 0/1 data $g(Y_i) = \log\frac{Y_i}{1 - Y_i}$ is infinite, and for a Poisson count $Y_i = 0$ the log link gives $-\infty$. Software therefore nudges the observations away from the boundary (beyond the course): R's `glm`, for instance, starts binary regressions at $\mu_i^{(0)} = (Y_i + \frac12)/2$, that is $\frac14$ or $\frac34$, and Poisson regressions at $\mu_i^{(0)} = Y_i + 0.1$. On the dose-response data this start gives $\eta^{(0)} = \pm\log 3 = \pm1.0986$, equal weights $\frac{3}{16}$, and a first iterate $\boldsymbol\beta^{(1)} = (-2.4319, 0.9728)$, already closer to the MLE than the iterate $(-2, 0.8)$ obtained from $\boldsymbol\beta^{(0)} = 0$ (Exercise 16.9).

*When to stop.* The lecture's answer is pragmatic. You set a threshold, because the iterates approach the MLE but never reach it exactly, and machine precision is pointless when the estimate itself has statistical error. A rule of thumb from the lecture: with $n$ observations, stop when the distance between two consecutive iterates is below $1/n$. (The statistical error of $\hat{\boldsymbol\beta}$ is typically of order $1/\sqrt n$, so an optimization error of order $1/n$ is negligible next to it.) On the dose-response data, $n = 6$: the distance from $\boldsymbol\beta^{(3)}$ to $\boldsymbol\beta^{(4)}$ is $0.0211 < 1/6$, so this rule stops after iteration 4. Software typically uses a stricter relative-change criterion on the log-likelihood.

*Why bother, if it is the same as Fisher scoring?* A student asks exactly this at the end of the lecture. The answer is computational. IRLS makes calls to a weighted least squares "oracle", something the machine is assumed to do very well; least squares routines are among the most optimized and numerically stable pieces of statistical software (they solve the problem by orthogonal factorizations rather than by inverting $\mathbb{X}^\top W\mathbb{X}$). At each step only $n$ weights and $n$ working responses change. The lecturer calls it one of the fastest ways to do this step, especially for large problems.

## 16.8 After the fit: standard errors and Wald inference

The slides that motivate GLMs list two goals: "model fitting and inferences in this framework", with maximum likelihood as the tool. This chapter has dealt with fitting. For inference, the retained course materials do not derive the large-sample distribution of $\hat{\boldsymbol\beta}$ in a GLM; what follows applies the maximum likelihood theory of Chapters 6 and 9 to the GLM likelihood, and the statements beyond those chapters are marked as going beyond the course.

### The approximate distribution of the MLE

Chapter 6 (Theorem 6.9) showed that for i.i.d. observations the MLE is approximately Gaussian, centred at the truth, with covariance equal to the inverse of the Fisher information of the sample. In a GLM the observations are independent but not identically distributed (each $Y_i$ has its own mean $\mu_i$), so Theorem 6.9 does not apply verbatim. Its conclusion nevertheless carries over, under conditions on the design that we state informally.

> **Theorem 16.7 (asymptotic normality of the GLM MLE; stated without proof, beyond the course)**
>
> Suppose the model is correct with true parameter $\boldsymbol\beta^\ast$, $\phi$ is known, and the design is well behaved as $n$ grows: $\frac1n\mathbb{X}^\top W(\boldsymbol\beta^\ast)\mathbb{X}$ converges to a positive definite matrix and no single observation dominates. Then with probability tending to one there is a solution $\hat{\boldsymbol\beta}$ of the likelihood equations that is consistent (with the canonical link it is the unique MLE, by Theorem 16.1), and $I(\boldsymbol\beta^\ast)^{1/2}(\hat{\boldsymbol\beta} - \boldsymbol\beta^\ast)$ converges in distribution to $\mathcal{N}_p(0, I_p)$. Informally, $\hat{\boldsymbol\beta} \approx \mathcal{N}_p\big(\boldsymbol\beta^\ast, (\mathbb{X}^\top W\mathbb{X})^{-1}\big)$.

Here is the heuristic behind it, which also connects it to the algorithms of this chapter. Expand the score around the truth: $0 = \nabla\ell_n(\hat{\boldsymbol\beta}) \approx \nabla\ell_n(\boldsymbol\beta^\ast) + H_{\ell_n}(\boldsymbol\beta^\ast)(\hat{\boldsymbol\beta} - \boldsymbol\beta^\ast)$, and replace the Hessian by its expectation $-I(\boldsymbol\beta^\ast)$, as Fisher scoring does. Then

$$
\hat{\boldsymbol\beta} \approx \boldsymbol\beta^\ast + I(\boldsymbol\beta^\ast)^{-1}\nabla\ell_n(\boldsymbol\beta^\ast),
$$

which is *one Fisher scoring step started at the true parameter*. The score $\nabla\ell_n(\boldsymbol\beta^\ast) = \sum_i \frac{Y_i - \mu_i}{\phi}h'(\eta_i)\mathbf{x}_i$ is a sum of independent terms with mean zero, and by Theorem 6.8 its covariance is $I(\boldsymbol\beta^\ast)$. A central limit theorem for independent, non-identical summands makes it approximately $\mathcal{N}_p(0, I(\boldsymbol\beta^\ast))$, and then $I^{-1}\nabla\ell_n$ has covariance $I^{-1}II^{-1} = I^{-1}$.

### Standard errors come free with IRLS

In practice $\boldsymbol\beta^\ast$ is unknown and we plug in $\hat{\boldsymbol\beta}$. The estimated covariance matrix is $(\mathbb{X}^\top\hat W\mathbb{X})^{-1}$, where $\hat W$ holds the weights at $\hat{\boldsymbol\beta}$. These are exactly the weights of the last IRLS iteration, and $\mathbb{X}^\top\hat W\mathbb{X}$ is the matrix that the last weighted least squares problem already formed. So the standard error of $\hat\beta_j$,

$$
\widehat{\mathrm{se}}(\hat\beta_j) = \sqrt{\big[(\mathbb{X}^\top\hat W\mathbb{X})^{-1}\big]_{jj}},
$$

costs nothing extra. The Wald test of Chapter 9 for $H_0 : \beta_j = 0$ compares $|\hat\beta_j|/\widehat{\mathrm{se}}(\hat\beta_j)$ with the Gaussian quantile $q_{\alpha/2}$, and $\hat\beta_j \pm q_{\alpha/2}\,\widehat{\mathrm{se}}(\hat\beta_j)$ is an asymptotic confidence interval of level $1 - \alpha$.

> **Worked example 16.6: standard errors for the dose-response fit**
>
> At $\hat{\boldsymbol\beta} = (-3.0351, 1.2140)$ the weights are $\hat W_i = \hat p_i(1 - \hat p_i) = (0.0438, 0.1199, 0.2283, 0.2283, 0.1199, 0.0438)$. Then $\sum\hat W_i = 0.7840$, $\sum\hat W_ix_i = 1.9599$, $\sum\hat W_ix_i^2 = 6.1005$, so
>
> $\mathbb{X}^\top\hat W\mathbb{X} = \begin{bmatrix} 0.7840 & 1.9599\\ 1.9599 & 6.1005\end{bmatrix}$, with inverse $\begin{bmatrix} 6.4807 & -2.0820\\ -2.0820 & 0.8328\end{bmatrix}$.
>
> The standard errors are $\sqrt{6.4807} = 2.5457$ for $\hat\beta_0$ and $\sqrt{0.8328} = 0.9126$ for $\hat\beta_1$. The Wald statistic for "dose has no effect" is $1.2140/0.9126 = 1.330 < 1.96$, so the test of level 5% does not reject, and the 95% interval for $\beta_1$ is $1.2140 \pm 1.96 \times 0.9126 = [-0.575, 3.003]$.
>
> With six observations the Gaussian approximation is very rough, and this conclusion should be read as an illustration of the mechanics, not as a trustworthy test. What it does show correctly is that six binary observations carry little information: the weights are at most $\frac14$ and the outer subjects contribute almost nothing.

The same computation gives an interval for a fitted probability (Exercise 16.15): the linear predictor at $\mathbf{x}_0$ has estimated variance $\mathbf{x}_0^\top(\mathbb{X}^\top\hat W\mathbb{X})^{-1}\mathbf{x}_0$, and an interval for $\eta_0$ can be mapped through $g^{-1}$ because $g^{-1}$ is increasing.

If $\phi$ is unknown, as for Gaussian or Gamma responses with unknown scale, it must be estimated before computing standard errors, because $I = \mathbb{X}^\top W\mathbb{X}$ contains $1/\phi$. The usual estimator (beyond the course) is a Pearson-type average $\hat\phi = \frac{1}{n - p}\sum_i (Y_i - \hat\mu_i)^2/V(\hat\mu_i)$, the GLM analogue of the unbiased variance estimator of Chapter 11. For Bernoulli and Poisson responses $\phi = 1$ is known.

## 16.9 Assumptions, edge cases and limitations

### Separation: when the MLE does not exist

Theorem 16.1 promises at most one maximizer; it does not promise one. For logistic regression, if some linear combination of the covariates separates the responders from the non-responders perfectly, the likelihood has no maximizer. Take the three-point data of Worked example 15.9: $x = (0, 1, 2)$, $Y = (0, 0, 1)$. Along the ray $\boldsymbol\beta = t\,(-1.5, 1)$, the linear predictors are $t(x_i - 1.5) = (-1.5t, -0.5t, 0.5t)$, negative for the two non-responders and positive for the responder. As $t$ grows every fitted probability approaches the observed response, and every term of the log-likelihood approaches $\log 1 = 0$. The log-likelihood along the ray takes the values $-1.150$, $-0.675$, $-0.158$, $-0.0134$ at $t = 1, 2, 5, 10$. It is always negative (each term $\log p_i$ or $\log(1 - p_i)$ is negative) and its supremum 0 is never reached.

<!-- visual:f16-4 -->

The figure shows the two situations side by side. Each curve is the log-likelihood along a line through the origin of the parameter plane on which the fitted curve stays centred between the groups: $\beta_0 = -2.5\beta_1$ for the dose-response data (the line containing its MLE, by the symmetry noted in Section 16.7) and $\beta_0 = -1.5\beta_1$ for the separated data, plotted against the slope $\beta_1$. For the overlapping data the curve has a peak at $\beta_1 = 1.2140$; for the separated data it climbs forever towards 0.

IRLS on separated data does not crash; it does something more dangerous, it appears to work. The iterates from $\boldsymbol\beta^{(0)} = 0$ are $(-2.67, 2.00)$, $(-5.05, 3.58)$, $(-8.15, 5.62)$, $(-11.30, 7.71)$, $(-14.37, 9.75)$, and so on, moving outwards by roughly the same amount (about 3 in the intercept and 2 in the slope) at every step, with no sign of settling down. The fitted probabilities approach 0 and 1, the weights $p_i(1 - p_i)$ shrink towards zero, the matrix $\mathbb{X}^\top W\mathbb{X}$ approaches a singular matrix, and the standard errors explode. Software stops after its maximum number of iterations or when the log-likelihood change becomes tiny, and reports huge coefficients with huge standard errors, usually with a warning that fitted probabilities numerically 0 or 1 occurred. The cure is not numerical: the data cannot identify a finite slope, and one needs more data, a simpler model, or a penalized or Bayesian fit (Chapter 13) that adds information.

### Rank deficiency

If $\mathbb{X}$ has rank less than $p$, then $\mathbb{X}^\top W\mathbb{X}$ is singular for every choice of positive weights (Exercise 16.7 shows that its null space is that of $\mathbb{X}$), the weighted least squares step has infinitely many solutions, and $\boldsymbol\beta$ is not identifiable, exactly as in Chapter 11. The lecture notes that invertibility of $\sum_i W_i\mathbf{x}_i\mathbf{x}_i^\top$ is a condition one needs, and that it holds in most cases when $n$ is large enough.

### Non-canonical links

With a non-canonical link the log-likelihood need not be concave, can have several stationary points, and the observed Hessian need not be negative definite away from the maximum. Fisher scoring and IRLS still point in an uphill direction at every step (Section 16.4; a full step may overshoot, which is why step-halving is used), but they can stall at a stationary point that is not the global maximum. Starting values then matter more, and fitting from several starts is a sensible check.

Some links also constrain the parameters. With the Poisson identity link, the means $\mathbf{x}_i^\top\boldsymbol\beta$ must stay positive; Worked example 16.3 showed Newton leaving the allowed region. With the Gamma canonical link $-1/\mu$ the linear predictor must stay negative. Software detects such steps and halves them, or reports failure.

### Newton's global convergence needs care

The slides' statement that Newton–Raphson is globally convergent for every concave function is too strong; Worked examples 16.2 and 16.3 are concave log-likelihoods on which plain Newton diverges or leaves the parameter space from a poor start. The quadratic convergence near the maximizer is a theorem; the "global" part requires safeguards such as step-halving, which every production implementation includes.

### What the asymptotic theory assumes

The standard errors of Section 16.8 assume that the GLM is correctly specified: the right family, the right link, the right linear predictor, independent observations, and known (or well-estimated) $\phi$. A classic failure is **overdispersion** (beyond the course): counts that vary more than a Poisson model allows, for example because of unmeasured heterogeneity. The estimate $\hat{\boldsymbol\beta}$ may still be sensible, but the Poisson standard errors are then too small.

## 16.10 Exercises

1. **(Concept)** (a) Show that for the Gaussian linear model with the identity link and known variance $\sigma^2$, the IRLS working responses are $Z_i = Y_i$ and the weights are all equal, whatever the current $\boldsymbol\beta^{(k)}$. Conclude that IRLS reaches the least squares estimator in one step from any start. (b) Explain in two or three sentences which two ingredients of IRLS change from step to step in logistic regression, and why that is the reason logistic regression has no closed-form MLE while each IRLS step does.
2. **(Computation)** In the intercept-only Poisson model with the log link, $\ell_n(\beta) = n(\bar Y\beta - e^\beta)$ up to a constant. (a) Write the Newton–Raphson update and show that Fisher scoring gives the same update. (b) With $\bar Y = 3$ and $\beta^{(0)} = 0$, compute four iterations and compare with the MLE $\log 3$. (c) Describe the path of the iterates (on which side of $\log 3$ they lie).
3. **(Computation)** Using $W_i = 1/(\phi\,V(\mu_i)\,g'(\mu_i)^2)$, find the IRLS weight for: (a) Bernoulli responses with the probit link $g = \Phi^{-1}$, expressed in terms of $\eta_i$, and its value at $\eta_i = 0$; (b) Gamma responses with the canonical link $g(\mu) = -1/\mu$; (c) Poisson responses with the square-root link $g(\mu) = \sqrt\mu$. What is special about (c)?
4. **(Computation)** Fit $y = \beta_0 + \beta_1x$ by weighted least squares to the points $x = (0, 1, 2)$, $y = (1, 1, 4)$ with weights $w = (2, 1, 1)$. Check the answer by rescaling the rows by $\sqrt{w_i}$ and applying ordinary least squares, and compare with the unweighted fit.
5. **(Proof)** (a) For a one-dimensional $f$ with three continuous derivatives, $f'(x^\ast) = 0$ and $f''(x^\ast) < 0$, show that the Newton errors satisfy $e_{k+1}/e_k^2 \to f'''(x^\ast)/(2f''(x^\ast))$ when the iterates converge to $x^\ast$. (b) For Worked example 16.1, compute this limit and compare with the ratios $e_{k+1}/e_k^2$ of the iterates found there.
6. **(Proof)** (a) Prove Lemma 16.3 for the Poisson model with the identity link by computing $b$, $h$, $h'$ and $g'$ explicitly. (b) Show that for any canonical link $W_i = V(\mu_i)/\phi$, and that for the Bernoulli family this gives $W_i = p_i(1 - p_i)$.
7. **(Proof)** Let $W = \mathrm{diag}(w_1, \ldots, w_n)$ with every $w_i > 0$. (a) Compute the gradient of $S(\boldsymbol\beta) = (\mathbf{Y} - \mathbb{X}\boldsymbol\beta)^\top W(\mathbf{Y} - \mathbb{X}\boldsymbol\beta)$ and derive the weighted normal equations. (b) Show that $\mathbb{X}^\top W\mathbb{X}\mathbf{v} = 0$ if and only if $\mathbb{X}\mathbf{v} = 0$, and deduce Theorem 16.5 directly. (c) Explain why the slide's expression $(\mathbb{X}^\top W\mathbb{X})^{-1}\mathbb{X}^\top W(\mathbb{X}^\top W\mathbb{X})\mathbf{Y}$ is not defined when $n \neq p$.
8. **(Proof)** (a) Show that the two organizations of an IRLS step in Section 16.7 (regressing $\mathbf{Z}^{(k)}$, or regressing $\tilde{\mathbf{Y}}^{(k)} - \tilde{\boldsymbol\mu}^{(k)}$ and adding the result to $\boldsymbol\beta^{(k)}$) give the same $\boldsymbol\beta^{(k+1)}$. (b) Show that $\boldsymbol\beta^{(k+1)} = \boldsymbol\beta^{(k)}$ if and only if $\nabla\ell_n(\boldsymbol\beta^{(k)}) = 0$, assuming $\mathbb{X}$ has rank $p$. So a fixed point of IRLS is exactly a solution of the likelihood equations.
9. **(Computation)** Start IRLS on the dose-response data of Section 16.1 from $\mu_i^{(0)} = (Y_i + \frac12)/2$. Compute $\eta^{(0)}$, the weights, the working responses and $\boldsymbol\beta^{(1)}$, and compare the distance from $\boldsymbol\beta^{(1)}$ to the MLE $(-3.0351, 1.2140)$ with that of the iterate $(-2, 0.8)$ obtained from $\boldsymbol\beta^{(0)} = 0$.
10. **(Computation)** Redo Worked example 16.3 for the data $x = (1, 1, 2, 4)$, $Y = (0, 3, 2, 7)$. (a) Find $\hat\beta$. (b) Run Fisher scoring and Newton–Raphson from $\beta^{(0)} = 0.5$ for four steps, with exact fractions for Newton's first three iterates. (c) Verify the error recursion $e_{k+1} = -e_k^2/\hat\beta$ on your numbers. (d) For which starting values does Newton converge?
11. **(Proof)** (a) Show from the Hessian formula of Section 16.5 that the Hessian of a GLM log-likelihood does not involve the responses when the link is canonical, and conclude that Newton–Raphson and Fisher scoring coincide. (b) In Worked example 16.3, compute the observed information $-\ell_n''(\beta)$ and the expected information $I(\beta)$ at $\beta = 1$, $2$ and $4$, and explain why they agree at $\beta = 2$.
12. **(Proof)** (Adapted from Problem Set 8, Problem 3.) Independent pairs $(\mathbf{X}_i, Y_i)$ have $Y_i \in \{0, 1\}$, $\mathbf{X}_i$ with an unknown density $f$, and $\mathbb{P}[Y_i = 1 \mid \mathbf{X}_i] = \Phi(\mathbf{X}_i^\top\boldsymbol\beta)$ (probit regression). (a) Write the likelihood in terms of $\boldsymbol\beta$ and $f$. (b) Show that the MLE of $\boldsymbol\beta$ does not depend on $f$. (c) Write the likelihood equations, and check that they agree with the GLM gradient $\sum_i(Y_i - \mu_i)h'(\eta_i)\mathbf{x}_i/\phi$. (d) Do Newton–Raphson and Fisher scoring coincide here?
13. **(Concept)** For the separated data $x = (0, 1, 2)$, $Y = (0, 0, 1)$: (a) show that $\ell_n(\boldsymbol\beta) < 0$ for every $\boldsymbol\beta$; (b) show that $\ell_n(t(-1.5, 1)) \to 0$ as $t \to \infty$; (c) conclude that no MLE exists; (d) compute the first IRLS step from $\boldsymbol\beta^{(0)} = 0$ and say what the following steps do to the weights.
14. **(Application)** (Beyond the course: illustrative data.) A help desk records the number of urgent tickets in five consecutive weeks after a software release, $Y = (2, 3, 6, 7, 12)$ for weeks $x = 0, 1, 2, 3, 4$. Fit the Poisson model $\log\mu_i = \beta_0 + \beta_1x_i$ by IRLS. (a) Starting from $\mu^{(0)} = \mathbf{Y}$, write down the first working responses and weights and compute $\boldsymbol\beta^{(1)}$. (b) The algorithm converges to $\hat{\boldsymbol\beta} = (0.7501, 0.4313)$; check the two score equations at the fitted means $\hat\mu = (2.1172, 3.2589, 5.0164, 7.7217, 11.8858)$. (c) Compute standard errors and a 95% Wald interval for the weekly growth factor $e^{\beta_1}$.
15. **(Computation)** For the dose-response fit, use the covariance matrix of Worked example 16.6 to give the fitted probability of response at dose $x_0 = 4$ and an approximate 95% interval for it, built on the scale of the linear predictor.
16. **(Proof)** (a) Let $I$ be positive definite and $\nabla\ell_n(\boldsymbol\beta) \neq 0$. Show that $\ell_n(\boldsymbol\beta + t\,I^{-1}\nabla\ell_n(\boldsymbol\beta)) > \ell_n(\boldsymbol\beta)$ for all sufficiently small $t > 0$, and deduce that step-halving (trying $t = 1, \frac12, \frac14, \ldots$) always finds an increase after finitely many halvings. (b) Show that if the Hessian at the current point is positive definite (a region where $\ell_n$ is convex), the Newton direction $-H^{-1}\nabla\ell_n$ points downhill.

### Solutions

> **Solution 16.1**
>
> (a) Identity link: $g(\mu) = \mu$, $g' = 1$, and $V = 1$, $\phi = \sigma^2$. So $Z_i = \eta_i + 1\cdot(Y_i - \mu_i) = Y_i$ because $\mu_i = \eta_i$, and $W_i = 1/\sigma^2$ for every $i$. The weighted least squares step is $(\mathbb{X}^\top\mathbb{X}/\sigma^2)^{-1}\mathbb{X}^\top\mathbf{Y}/\sigma^2 = (\mathbb{X}^\top\mathbb{X})^{-1}\mathbb{X}^\top\mathbf{Y}$, the least squares estimator, and it does not involve $\boldsymbol\beta^{(k)}$. So $\boldsymbol\beta^{(1)}$ is the MLE from any start, and $\boldsymbol\beta^{(2)} = \boldsymbol\beta^{(1)}$.
>
> (b) In logistic regression both the weights $p_i(1 - p_i)$ and the working responses $\eta_i + (Y_i - p_i)/(p_i(1 - p_i))$ depend on the current $\boldsymbol\beta$. For fixed weights and responses the weighted least squares problem is quadratic in $\boldsymbol\beta$, so it has a closed form. The likelihood equations themselves are not quadratic problems: the "weights" and "responses" they implicitly contain depend on the unknown, so one must iterate.

> **Solution 16.2**
>
> (a) $\ell_n' = n(\bar Y - e^\beta)$ and $\ell_n'' = -ne^\beta$, so Newton gives $\beta + \frac{\bar Y - e^\beta}{e^\beta} = \beta + \bar Ye^{-\beta} - 1$. The Hessian contains no data, so $I(\beta) = ne^\beta = -\ell_n''$ and Fisher scoring is the same update (the log link is canonical for Poisson).
>
> (b) $\beta^{(1)} = 0 + 3 - 1 = 2$; $\beta^{(2)} = 2 + 3e^{-2} - 1 = 1.406006$; $\beta^{(3)} = 1.406006 + 3e^{-1.406006} - 1 = 1.141367$; $\beta^{(4)} = 1.099513$. The MLE is $\log 3 = 1.098612$. The errors $0.9014$, $0.3074$, $0.0428$, $0.0009$ shrink quadratically (a fifth step gives an error of $4 \times 10^{-7}$).
>
> (c) The first step overshoots to the right of $\log 3$, and every later iterate stays to the right, decreasing towards $\log 3$. Indeed if $\beta > \log 3$ then with $u = \beta - \log 3 > 0$ the update gives $\beta^{\text{new}} - \log 3 = u + e^{-u} - 1 > 0$ (since $e^{-u} > 1 - u$) and smaller than $u$.

> **Solution 16.3**
>
> (a) Probit: $\mu = \Phi(\eta)$, so $g'(\mu) = 1/\Phi'(\Phi^{-1}(\mu)) = 1/\varphi(\eta)$, with $\varphi$ the standard normal density; $V(\mu) = \mu(1 - \mu)$ and $\phi = 1$. Hence $W_i = \dfrac{\varphi(\eta_i)^2}{\Phi(\eta_i)(1 - \Phi(\eta_i))}$. At $\eta_i = 0$: $\varphi(0)^2 = 1/(2\pi)$ and $\Phi(0)(1 - \Phi(0)) = \frac14$, so $W_i = 2/\pi = 0.6366$.
>
> (b) Gamma, canonical: $g'(\mu) = 1/\mu^2$, $V(\mu) = \mu^2$, so $W_i = 1/(\phi\,\mu_i^2\,\mu_i^{-4}) = \mu_i^2/\phi$, which agrees with the canonical-link rule $W = V/\phi$ of Exercise 16.6.
>
> (c) Square-root link: $g'(\mu) = 1/(2\sqrt\mu)$, $V = \mu$, $\phi = 1$, so $W_i = 1/(\mu_i\cdot\frac{1}{4\mu_i}) = 4$. The weights are constant: $\sqrt{Y}$ has approximately constant variance $\frac14$ for Poisson data (the square root is a variance-stabilizing transformation), so the working responses are homoscedastic. The working responses still change from step to step, so IRLS still iterates.

> **Solution 16.4**
>
> Weighted sums: $\sum w_i = 4$, $\sum w_ix_i = 0 + 1 + 2 = 3$, $\sum w_ix_i^2 = 0 + 1 + 4 = 5$, $\sum w_iy_i = 2 + 1 + 4 = 7$, $\sum w_ix_iy_i = 0 + 1 + 8 = 9$. Solve $\begin{bmatrix} 4 & 3\\ 3 & 5\end{bmatrix}\boldsymbol\beta = (7, 9)$: the determinant is $11$, so $\hat{\boldsymbol\beta}_W = \frac{1}{11}(5\cdot 7 - 3\cdot 9,\; -3\cdot 7 + 4\cdot 9) = (8/11, 15/11) = (0.7273, 1.3636)$.
>
> Rescaled rows: $\mathbb{X}' = \begin{bmatrix}\sqrt2 & 0\\ 1 & 1\\ 1 & 2\end{bmatrix}$, $\mathbf{y}' = (\sqrt2, 1, 4)$. Then $\mathbb{X}'^\top\mathbb{X}' = \begin{bmatrix} 2 + 1 + 1 & 0 + 1 + 2\\ 3 & 0 + 1 + 4\end{bmatrix} = \begin{bmatrix} 4 & 3\\ 3 & 5\end{bmatrix}$ and $\mathbb{X}'^\top\mathbf{y}' = (2 + 1 + 4, 0 + 1 + 8) = (7, 9)$: the same system, so the same solution.
>
> Unweighted: $\begin{bmatrix} 3 & 3\\ 3 & 5\end{bmatrix}\boldsymbol\beta = (6, 9)$, determinant 6, $\hat{\boldsymbol\beta} = \frac16(5\cdot 6 - 3\cdot 9, -3\cdot 6 + 3\cdot 9) = (0.5, 1.5)$. Doubling the weight of the point $(0, 1)$ pulls the intercept up towards 1 (from $0.5$ to $0.73$) and flattens the slope.

> **Solution 16.5**
>
> (a) From Section 16.3, $e_{k+1} = \frac{f'''(\xi_k)}{2f''(x^{(k)})}e_k^2$ with $\xi_k$ between $x^{(k)}$ and $x^\ast$. If $x^{(k)} \to x^\ast$ then $\xi_k \to x^\ast$, and by continuity of $f''$ and $f'''$ (with $f''(x^\ast) \neq 0$) the fraction tends to $f'''(x^\ast)/(2f''(x^\ast))$.
>
> (b) With $\sigma = \sigma(\beta)$: $f'' = -\sigma(1 - \sigma)$, and differentiating again using $\sigma' = \sigma(1 - \sigma)$, $f''' = -\sigma(1 - \sigma)(1 - 2\sigma)$. So the limit is $\frac{1 - 2\sigma}{2}$ at $\sigma(\hat\beta) = 0.3$, namely $0.2$. The iterates of Worked example 16.1 have errors $e_0 = 0.847298$, $e_1 = 0.047298$, $e_2 = 0.00042986$, $e_3 = 3.694 \times 10^{-8}$, with ratios $e_1/e_0^2 = 0.0659$, $e_2/e_1^2 = 0.1922$, $e_3/e_2^2 = 0.1999$. The first ratio is far from the limit because $\beta^{(0)} = 0$ is far from $\hat\beta$; the later ones approach $0.2$.

> **Solution 16.6**
>
> (a) Poisson: $b(\theta) = e^\theta$, so $b'(\theta) = b''(\theta) = e^\theta$ and $(b')^{-1}(\mu) = \log\mu$. Identity link: $g^{-1}(\eta) = \eta$, $g' = 1$. Then $h(\eta) = \log\eta$ (for $\eta > 0$), $h'(\eta) = 1/\eta$, $\theta = \log\eta$, and $b''(h(\eta))h'(\eta) = e^{\log\eta}\cdot\frac1\eta = 1 = 1/g'(\mu)$, as the lemma says.
>
> (b) Canonical: $g = (b')^{-1}$, so $g'(\mu) = 1/b''((b')^{-1}(\mu)) = 1/V(\mu)$ (derivative of an inverse). Then $W_i = 1/(\phi V(\mu_i)\cdot V(\mu_i)^{-2}) = V(\mu_i)/\phi$. Bernoulli: $V(\mu) = \mu(1 - \mu)$, $\phi = 1$, so $W_i = p_i(1 - p_i)$.

> **Solution 16.7**
>
> (a) Expand: $S(\boldsymbol\beta) = \mathbf{Y}^\top W\mathbf{Y} - 2\boldsymbol\beta^\top\mathbb{X}^\top W\mathbf{Y} + \boldsymbol\beta^\top\mathbb{X}^\top W\mathbb{X}\boldsymbol\beta$ (the two cross terms are equal numbers because $W$ is symmetric). With the rules $\nabla(\mathbf{c}^\top\boldsymbol\beta) = \mathbf{c}$ and $\nabla(\boldsymbol\beta^\top A\boldsymbol\beta) = 2A\boldsymbol\beta$ for symmetric $A$: $\nabla S = -2\mathbb{X}^\top W\mathbf{Y} + 2\mathbb{X}^\top W\mathbb{X}\boldsymbol\beta$. Setting it to zero gives $\mathbb{X}^\top W\mathbb{X}\boldsymbol\beta = \mathbb{X}^\top W\mathbf{Y}$, equivalently $\mathbb{X}^\top W(\mathbf{Y} - \mathbb{X}\boldsymbol\beta) = 0$.
>
> (b) If $\mathbb{X}\mathbf{v} = 0$ then clearly $\mathbb{X}^\top W\mathbb{X}\mathbf{v} = 0$. Conversely, if $\mathbb{X}^\top W\mathbb{X}\mathbf{v} = 0$ then $0 = \mathbf{v}^\top\mathbb{X}^\top W\mathbb{X}\mathbf{v} = \sum_i w_i(\mathbf{x}_i^\top\mathbf{v})^2$, and since every $w_i > 0$ each $\mathbf{x}_i^\top\mathbf{v} = 0$, so $\mathbb{X}\mathbf{v} = 0$. With rank $p$ this forces $\mathbf{v} = 0$, so $\mathbb{X}^\top W\mathbb{X}$ is invertible and the normal equations have the unique solution $(\mathbb{X}^\top W\mathbb{X})^{-1}\mathbb{X}^\top W\mathbf{Y}$. It is a minimum because $S$ is a convex quadratic: its Hessian $2\mathbb{X}^\top W\mathbb{X}$ is positive definite, by the computation just made.
>
> (c) $\mathbb{X}^\top W$ is $p \times n$ and $\mathbb{X}^\top W\mathbb{X}$ is $p \times p$. The product $(\mathbb{X}^\top W)(\mathbb{X}^\top W\mathbb{X})$ requires the number of columns of the first factor, $n$, to equal the number of rows of the second, $p$. So the expression is undefined unless $n = p$.

> **Solution 16.8**
>
> (a) Write $A = (\mathbb{X}^\top W^{(k)}\mathbb{X})^{-1}\mathbb{X}^\top W^{(k)}$, a $p \times n$ matrix. Route 1 gives $A\mathbf{Z}^{(k)} = A(\mathbb{X}\boldsymbol\beta^{(k)} + \tilde{\mathbf{Y}}^{(k)} - \tilde{\boldsymbol\mu}^{(k)}) = A\mathbb{X}\boldsymbol\beta^{(k)} + A(\tilde{\mathbf{Y}}^{(k)} - \tilde{\boldsymbol\mu}^{(k)})$. Since $A\mathbb{X} = I_p$, this is $\boldsymbol\beta^{(k)} + \hat{\mathbf{u}}^{(k+1)}$, which is route 2.
>
> (b) By route 2, $\boldsymbol\beta^{(k+1)} = \boldsymbol\beta^{(k)}$ if and only if $\hat{\mathbf{u}}^{(k+1)} = (\mathbb{X}^\top W\mathbb{X})^{-1}\nabla\ell_n(\boldsymbol\beta^{(k)}) = 0$, using $\nabla\ell_n = \mathbb{X}^\top W(\tilde{\mathbf{Y}} - \tilde{\boldsymbol\mu})$. An invertible matrix sends only the zero vector to zero, so this holds if and only if $\nabla\ell_n(\boldsymbol\beta^{(k)}) = 0$.

> **Solution 16.9**
>
> $\mu^{(0)} = (\frac14, \frac14, \frac34, \frac14, \frac34, \frac34)$, so $\eta^{(0)} = \log\frac{\mu}{1 - \mu} = \pm\log 3 = \pm1.098612$ (minus for non-responders). Every weight is $\mu(1 - \mu) = \frac{3}{16} = 0.1875$. The working responses are $Z_i = \eta_i + (Y_i - \mu_i)/\frac{3}{16}$: for a non-responder $-1.098612 - \frac14\cdot\frac{16}{3} = -2.431946$, for a responder $+2.431946$. So $\mathbf{Z} = 2.431946\,\mathbf{s}$ with $\mathbf{s} = (-1, -1, 1, -1, 1, 1)$.
>
> Equal weights make the weighted fit an ordinary least squares fit. With $\bar x = 2.5$, $\sum(x_i - \bar x)^2 = 55 - 6(2.5)^2 = 17.5$, $\sum s_i = 0$ and $\sum x_is_i = 0 - 1 + 2 - 3 + 4 + 5 = 7$: slope $= 2.431946\times 7/17.5 = 0.972778$, intercept $= \bar Z - 0.972778\times 2.5 = -2.431946$. So $\boldsymbol\beta^{(1)} = (-2.4319, 0.9728)$.
>
> Distance to the MLE: $\sqrt{0.6031^2 + 0.2413^2} = 0.650$, against $\sqrt{1.0351^2 + 0.4140^2} = 1.115$ for $(-2, 0.8)$. The data-based first iterate lies between the first two iterates of the other start (distances $1.115$ and $0.281$), so the data-based start saves a bit less than one iteration.

> **Solution 16.10**
>
> (a) $\sum Y_i = 12$, $\sum x_i = 8$, $\hat\beta = 1.5$.
>
> (b) Fisher scoring: $\beta^{(1)} = \sum Y_i/\sum x_i = 1.5$ at once, and it stays there. Newton: $\beta^{(k+1)} = \beta^{(k)}(2 - \beta^{(k)}/1.5)$. From $\frac12$: $\frac12(2 - \frac13) = \frac56$; $\frac56(2 - \frac59) = \frac56\cdot\frac{13}{9} = \frac{65}{54} = 1.203704$; $\frac{65}{54}(2 - \frac{65}{81}) = \frac{65}{54}\cdot\frac{97}{81} = \frac{6305}{4374} = 1.441472$; then $1.497716$.
>
> (c) Errors $e_k = \beta^{(k)} - 1.5$: $-1$, $-0.666667$, $-0.296296$, $-0.058528$, $-0.002284$. Check: $-1^2/1.5 = -0.666667$; $-(0.666667)^2/1.5 = -0.296296$; $-(0.296296)^2/1.5 = -0.058528$; $-(0.058528)^2/1.5 = -0.002284$.
>
> (d) From $e_{k+1} = -e_k^2/\hat\beta$, write $r_k = e_k/\hat\beta$; then $r_{k+1} = -r_k^2$, which tends to 0 if and only if $|r_0| < 1$, that is $0 < \beta^{(0)} < 2\hat\beta = 3$. At $\beta^{(0)} = 3$ the next iterate is 0, where the log-likelihood is $-\infty$; beyond 3 it is negative.

> **Solution 16.11**
>
> (a) The Hessian entries are $\frac1\phi\sum_i[(Y_i - \mu_i)h''(\eta_i) - b''(\theta_i)h'(\eta_i)^2]x_{ij}x_{ik}$. For a canonical link $h(\eta) = \eta$, so $h'' = 0$ and $h' = 1$: the entries reduce to $-\frac1\phi\sum_i b''(\eta_i)x_{ij}x_{ik}$, which does not involve any $Y_i$. Conditionally on the covariates the Hessian is then a constant, equal to its expectation $-I(\boldsymbol\beta)$, and the Newton update $\boldsymbol\beta - H^{-1}\nabla\ell_n$ equals the Fisher update $\boldsymbol\beta + I^{-1}\nabla\ell_n$.
>
> (b) Observed information $\sum Y_i/\beta^2 = 20/\beta^2$; expected $\sum x_i/\beta = 10/\beta$. At $\beta = 1$: 20 and 10. At $\beta = 2$: 5 and 5. At $\beta = 4$: $1.25$ and $2.5$. They agree exactly when $20/\beta^2 = 10/\beta$, that is at $\beta = 2 = \hat\beta$, because the MLE satisfies $\sum Y_i = \hat\beta\sum x_i$, which makes the observed $\sum Y_i/\hat\beta^2$ equal to $\sum x_i/\hat\beta$.

> **Solution 16.12**
>
> (a) Write $\Phi_i = \Phi(\mathbf{X}_i^\top\boldsymbol\beta)$. Then $L_n(\boldsymbol\beta, f) = \prod_i f(\mathbf{X}_i)\,\Phi_i^{Y_i}(1 - \Phi_i)^{1 - Y_i}$.
>
> (b) $\log L_n = \sum_i\log f(\mathbf{X}_i) + \sum_i[Y_i\log\Phi_i + (1 - Y_i)\log(1 - \Phi_i)]$. The first sum does not involve $\boldsymbol\beta$, so, exactly as in Proposition 16.2, the maximizers in $\boldsymbol\beta$ are those of the second sum whatever $f$ is.
>
> (c) Differentiating with $\frac{\partial\Phi_i}{\partial\boldsymbol\beta} = \varphi(\eta_i)\mathbf{X}_i$: $\nabla\ell_n = \sum_i\Big[\frac{Y_i}{\Phi_i} - \frac{1 - Y_i}{1 - \Phi_i}\Big]\varphi(\eta_i)\mathbf{X}_i = \sum_i\frac{(Y_i - \Phi_i)\,\varphi(\eta_i)}{\Phi_i(1 - \Phi_i)}\mathbf{X}_i$, using $\frac{Y}{\Phi} - \frac{1 - Y}{1 - \Phi} = \frac{Y(1 - \Phi) - (1 - Y)\Phi}{\Phi(1 - \Phi)} = \frac{Y - \Phi}{\Phi(1 - \Phi)}$. The likelihood equations are $\sum_i\frac{(Y_i - \Phi_i)\varphi(\eta_i)}{\Phi_i(1 - \Phi_i)}\mathbf{X}_i = 0$. GLM formula: $\phi = 1$, $\mu_i = \Phi_i$, and by Lemma 16.3, $h'(\eta_i) = \frac{1}{V(\mu_i)g'(\mu_i)} = \frac{\varphi(\eta_i)}{\Phi_i(1 - \Phi_i)}$; the two agree.
>
> (d) No. The probit link is not canonical for the Bernoulli family (the canonical link is the logit), $h$ is not the identity, and $h'' \neq 0$, so the Hessian contains the term with $Y_i - \mu_i$. Fisher scoring drops it; Newton keeps it.

> **Solution 16.13**
>
> (a) Each term of $\ell_n$ is $\log p_i$ (if $Y_i = 1$) or $\log(1 - p_i)$ (if $Y_i = 0$), with $p_i \in (0, 1)$ for every finite $\boldsymbol\beta$. Each such logarithm is negative, so $\ell_n < 0$.
>
> (b) With $\boldsymbol\beta = t(-1.5, 1)$, $\eta = t(x - 1.5) = (-1.5t, -0.5t, 0.5t)$. Then $\ell_n = -\log(1 + e^{-1.5t}) - \log(1 + e^{-0.5t}) - \log(1 + e^{-0.5t})$, using $\log(1 - p) = -\log(1 + e^{\eta})$ for the non-responders and $\log p = -\log(1 + e^{-\eta})$ for the responder. Every term tends to $-\log 1 = 0$ as $t \to \infty$. Numerically $\ell_n = -1.150, -0.675, -0.158, -0.0134$ at $t = 1, 2, 5, 10$.
>
> (c) If $\hat{\boldsymbol\beta}$ were a maximizer, then $\ell_n(\hat{\boldsymbol\beta}) < 0$ by (a), and by (b) some $t$ would give $\ell_n(t(-1.5, 1)) > \ell_n(\hat{\boldsymbol\beta})$, a contradiction.
>
> (d) From 0: $p_i = \frac12$, $W_i = \frac14$, $\mathbf{Z} = 4\mathbf{Y} - 2 = (-2, -2, 2)$. Then $\mathbb{X}^\top W\mathbb{X} = \frac14\begin{bmatrix} 3 & 3\\ 3 & 5\end{bmatrix}$ and $\mathbb{X}^\top W\mathbf{Z} = \frac14(-2 - 2 + 2,\; 0 - 2 + 4) = (-\frac12, \frac12)$. The equations are $3\beta_0 + 3\beta_1 = -2$ and $3\beta_0 + 5\beta_1 = 2$. Subtracting, $2\beta_1 = 4$, so $\beta_1 = 2$ and $\beta_0 = -\frac83$: $\boldsymbol\beta^{(1)} = (-\frac83, 2)$, the Newton step of Worked example 15.9 (canonical link). Later steps move further out, $(-5.05, 3.58)$, $(-8.15, 5.62)$, and so on; the fitted probabilities approach the observed 0s and 1s, every weight $p_i(1 - p_i)$ tends to 0 (the largest weight is $0.25$, $0.224$, $0.152$, $0.069$ at the first four steps), and $\mathbb{X}^\top W\mathbb{X}$ degenerates.

> **Solution 16.14**
>
> (a) Log link: $g'(\mu) = 1/\mu$, $V = \mu$, so $W_i = \mu_i$ and $Z_i = \log\mu_i + (Y_i - \mu_i)/\mu_i$. With $\mu^{(0)} = \mathbf{Y}$ the correction vanishes: $Z_i = \log Y_i = (0.6931, 1.0986, 1.7918, 1.9459, 2.4849)$ and $W_i = Y_i = (2, 3, 6, 7, 12)$. The weighted sums are $\sum W_i = 30$, $\sum W_ix_i = 0 + 3 + 12 + 21 + 48 = 84$, $\sum W_ix_i^2 = 0 + 3 + 24 + 63 + 192 = 282$, $\sum W_iZ_i = 2\log 2 + 3\log 3 + 6\log 6 + 7\log 7 + 12\log 12 = 58.8729$ and $\sum W_ix_iZ_i = 3\log 3 + 12\log 6 + 21\log 7 + 48\log 12 = 184.9366$. Solving $\begin{bmatrix} 30 & 84\\ 84 & 282\end{bmatrix}\boldsymbol\beta = (58.8729, 184.9366)$ (determinant $8460 - 7056 = 1404$) gives $\boldsymbol\beta^{(1)} = (0.7603, 0.4293)$. This is the weighted regression of $\log Y$ on week, the natural first guess.
>
> (b) Canonical score equations: $\sum_i(Y_i - \hat\mu_i) = 0$ and $\sum_ix_i(Y_i - \hat\mu_i) = 0$. Here $\sum\hat\mu_i = 2.1172 + 3.2589 + 5.0164 + 7.7217 + 11.8858 = 30.0000 = \sum Y_i$, and $\sum x_i\hat\mu_i = 3.2589 + 10.0328 + 23.1650 + 47.5432 = 84.0000 = \sum x_iY_i$ (up to rounding of the displayed $\hat\mu_i$).
>
> (c) $\mathbb{X}^\top\hat W\mathbb{X} = \begin{bmatrix} 30 & 84\\ 84 & 282.9926\end{bmatrix}$, using $\hat W_i = \hat\mu_i$, $\sum\hat\mu_i = 30$, $\sum x_i\hat\mu_i = 84$ and $\sum x_i^2\hat\mu_i = 282.9926$. Its determinant is $8489.78 - 7056 = 1433.78$, so the inverse has diagonal entries $282.9926/1433.78 = 0.19738$ and $30/1433.78 = 0.020924$; the standard errors are $0.4443$ for $\hat\beta_0$ and $0.1447$ for $\hat\beta_1$. A 95% interval for $\beta_1$ is $0.4313 \pm 1.96\times0.14465 = [0.1478, 0.7148]$, and exponentiating (an increasing map) gives $[1.159, 2.044]$ for the weekly growth factor, whose estimate is $e^{0.4313} = 1.539$: about 54% more urgent tickets each week. With five weekly counts this is a rough guide, and it assumes the Poisson variance (no overdispersion).

> **Solution 16.15**
>
> $\mathbf{x}_0 = (1, 4)$, $\hat\eta_0 = -3.035069 + 4\times1.214028 = 1.821041$ and $\hat p_0 = 1/(1 + e^{-1.821041}) = 0.8607$. Its estimated variance is $\mathbf{x}_0^\top C\mathbf{x}_0 = C_{00} + 2\cdot4\,C_{01} + 16\,C_{11} = 6.480655 - 16.656248 + 13.324992 = 3.149399$ with $C$ the inverse matrix of Worked example 16.6, so the standard error is $1.7747$. The 95% interval for $\eta_0$ is $1.8210 \pm 1.96\times1.7747 = [-1.6573, 5.2994]$, and applying the increasing function $\sigma$ to both ends gives $[0.160, 0.995]$ for $p_0$. The interval is very wide, as it should be with six binary observations, and, because it was built on the $\eta$ scale, it stays inside $(0, 1)$, which a symmetric interval $\hat p_0 \pm 1.96\,\widehat{\mathrm{se}}(\hat p_0)$ need not do.

> **Solution 16.16**
>
> (a) Let $\mathbf{d} = I^{-1}\nabla\ell_n(\boldsymbol\beta)$ and $\psi(t) = \ell_n(\boldsymbol\beta + t\mathbf{d})$. By the chain rule $\psi'(0) = \nabla\ell_n(\boldsymbol\beta)^\top\mathbf{d} = \nabla\ell_n^\top I^{-1}\nabla\ell_n$. The inverse of a positive definite matrix is positive definite (if $I\mathbf{u} = \mathbf{v}$ then $\mathbf{v}^\top I^{-1}\mathbf{v} = \mathbf{u}^\top I\mathbf{u} > 0$ for $\mathbf{v} \neq 0$), so $\psi'(0) > 0$. By the definition of the derivative, $(\psi(t) - \psi(0))/t \to \psi'(0) > 0$, so there is $\delta > 0$ with $\psi(t) > \psi(0)$ for $0 < t < \delta$. The sequence $1, \frac12, \frac14, \ldots$ enters $(0, \delta)$ after finitely many terms, so step-halving terminates with an increase.
>
> (b) If $H$ is positive definite, so is $H^{-1}$, and the rate of change of $\ell_n$ along $\mathbf{d} = -H^{-1}\nabla\ell_n$ is $\nabla\ell_n^\top\mathbf{d} = -\nabla\ell_n^\top H^{-1}\nabla\ell_n < 0$: the Newton direction points downhill, towards the minimum of the local quadratic model, which is a bowl rather than a dome. This cannot happen with Fisher scoring, whose matrix $I$ is positive definite everywhere.

## 16.11 Summary

A generalized linear model is fitted by maximum likelihood, and except for the Gaussian linear model the likelihood equations have no closed-form solution. Writing the canonical parameter as $\theta_i = h(\mathbf{x}_i^\top\boldsymbol\beta)$ with $h = (g \circ b')^{-1}$ turns the log-likelihood into a function of $\boldsymbol\beta$. With the canonical link $h$ is the identity, the log-likelihood is concave, and strictly concave when $\mathbb{X}$ has full rank, so any stationary point is the unique MLE; existence still fails under separation. When the covariates are random with a density that does not involve $\boldsymbol\beta$, that density drops out of the likelihood and the MLE is unchanged (Problem Set 8).

Newton–Raphson maximizes, at each step, the quadratic Taylor model of the log-likelihood; it converges quadratically near the maximizer but needs safeguards (good starts, step-halving) far from it. Fisher scoring replaces the Hessian by its expectation, minus the Fisher information. For a GLM the score is $\mathbb{X}^\top W(\tilde{\mathbf{Y}} - \tilde{\boldsymbol\mu})$ and the information is $\mathbb{X}^\top W\mathbb{X}$ with $W_i = 1/(\phi V(\mu_i)g'(\mu_i)^2)$. With the canonical link the Hessian contains no data and the two methods coincide.

Rearranged, a Fisher scoring step is a weighted least squares regression of the working responses $Z_i = \eta_i + g'(\mu_i)(Y_i - \mu_i)$, a linearization of $g(Y_i)$, on the covariates, with weights equal to the reciprocal variances of the $Z_i$. Recomputing the responses and weights and regressing again is iteratively reweighted least squares, the algorithm inside standard GLM software. Its final weighted cross-product matrix $\mathbb{X}^\top\hat W\mathbb{X}$ estimates the Fisher information, and its inverse gives the standard errors used for Wald tests and confidence intervals.

- Log-likelihood: $\ell_n(\boldsymbol\beta) = \frac1\phi\sum_i[Y_ih(\mathbf{x}_i^\top\boldsymbol\beta) - b(h(\mathbf{x}_i^\top\boldsymbol\beta))]$ plus a constant; with the canonical link, $h(\eta) = \eta$.
- Newton–Raphson: $\boldsymbol\beta^{(k+1)} = \boldsymbol\beta^{(k)} - H_{\ell_n}(\boldsymbol\beta^{(k)})^{-1}\nabla\ell_n(\boldsymbol\beta^{(k)})$, quadratic convergence near the maximum.
- Fisher scoring: $\boldsymbol\beta^{(k+1)} = \boldsymbol\beta^{(k)} + I(\boldsymbol\beta^{(k)})^{-1}\nabla\ell_n(\boldsymbol\beta^{(k)})$, always an ascent direction.
- GLM score and information: $\nabla\ell_n = \mathbb{X}^\top W(\tilde{\mathbf{Y}} - \tilde{\boldsymbol\mu})$, $I = \mathbb{X}^\top W\mathbb{X}$, $W_i = h'(\eta_i)/(g'(\mu_i)\phi) = 1/(\phi V(\mu_i)g'(\mu_i)^2)$.
- Weighted least squares: $\hat{\boldsymbol\beta}_W = (\mathbb{X}^\top W\mathbb{X})^{-1}\mathbb{X}^\top W\mathbf{Y}$, the MLE when $\boldsymbol\varepsilon \sim \mathcal{N}_n(0, W^{-1})$.
- IRLS: regress $Z_i^{(k)} = \eta_i^{(k)} + g'(\mu_i^{(k)})(Y_i - \mu_i^{(k)})$ on $\mathbb{X}$ with weights $W^{(k)}$; repeat. The dispersion $\phi$ cancels from the estimate.
- Inference: approximately $\hat{\boldsymbol\beta} \sim \mathcal{N}_p(\boldsymbol\beta, (\mathbb{X}^\top\hat W\mathbb{X})^{-1})$ for large $n$ (beyond the course); watch for separation, rank deficiency, poor starts and overdispersion.

## Sources

Course: MIT 18.650 Statistics for Applications, Fall 2016, Philippe Rigollet, MIT OpenCourseWare, [https://ocw.mit.edu/courses/18-650-statistics-for-applications-fall-2016/](https://ocw.mit.edu/courses/18-650-statistics-for-applications-fall-2016/).

- Lecture slides, Chapter 10 "Generalized Linear Models", slides "GLM: motivation" (fitting and inference as goals), "Gradient and Hessian", "Quadratic approximation", "Newton-Raphson method", "Fisher-scoring method (1)" and "(2)", "Example: Logistic Regression (1)" to "(3)", "Iteratively Re-weighted Least Squares", "Chain rule", "Gradient", "Hessian", "Fisher information", "Fisher-scoring updates", "Weighted least squares (1)" and "(2)", "IRLS procedure (1)" and "(2)". Primary source for Sections 16.2 to 16.7. The printed weighted least squares solution on "Weighted least squares (1)" contains a typo, corrected in the lecture and in Theorem 16.5.
- Lecture video transcript, maximum likelihood in generalized linear models (the lecture that introduces $h$, the concavity argument, Newton–Raphson, Fisher scoring, the logistic example and the start of IRLS). Source of the lecturer's remarks quoted or paraphrased in Sections 16.1 to 16.5.
- Lecture video transcript, second-order optimization and Fisher scoring in GLMs (the following lecture: the Hessian computation and the natural appearance of $g'(\mu_i)$ in the weights, weighted least squares and the square-root-of-$W$ argument, the increment form of the IRLS step, starting values, the $1/n$ stopping rule, the canonical-link coincidence, and the question of why IRLS is used). Source for Sections 16.5 to 16.7.
- Problem Set 8, Problem 3 (logistic regression with random covariates). Proposition 16.2 follows it; Exercise 16.12 is adapted from it (probit instead of logit). The solutions are the author's.

Cross-references within this book: Chapter 5 (KL divergence and the likelihood principle), Chapter 6 (Fisher information, Theorems 6.4, 6.8 and 6.9), Chapter 9 (Wald's test), Chapter 11 (least squares, Section 11.11 on heteroscedastic noise and generalized least squares, Exercise 14 on random design), Chapter 13 (Bayesian fits as a remedy for separation), Chapter 15 (canonical exponential families, link functions, Worked example 15.9).

Supplementary (beyond the course, marked as such in the text): the Taylor-remainder derivation of quadratic convergence; the divergence of plain Newton on concave logistic and Poisson-identity log-likelihoods and step-halving as the repair (Worked examples 16.2 and 16.3, Exercise 16.16); the remark on the convergence rate of Fisher scoring; the interpretation of the working response as a linearization of $g(Y_i)$ with variance $1/W_i$; software starting values $(Y + \frac12)/2$ and $Y + 0.1$ as used by R's `glm`; the asymptotic normality statement (Theorem 16.7) and its heuristic, standard errors and Wald intervals for GLM coefficients and fitted probabilities; the Pearson estimator of $\phi$; overdispersion; separation as a failure of existence; the square-root link example. Standard references: P. McCullagh and J. A. Nelder, *Generalized Linear Models*, 2nd ed., Chapman and Hall, 1989 (Chapter 2 for IRLS and Chapter 4 for binary data); A. Agresti, *Foundations of Linear and Generalized Linear Models*, Wiley, 2015.

All data sets in this chapter (the dose-response data, the Poisson exposure data, the weighted least squares examples and the help-desk counts) are author-created illustrations, not course data.

