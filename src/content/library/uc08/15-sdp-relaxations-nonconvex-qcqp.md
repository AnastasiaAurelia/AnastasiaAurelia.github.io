## 15.1 Problems we cannot solve, and what we can still say about them

A radio receiver hears a noisy version of a block of transmitted symbols. Each symbol was either $+1$ or $-1$, the channel mixed them through a known matrix $A$, and the receiver observed $b = Ax + \text{noise}$. The most likely transmitted block is the sign vector $x$ that makes $\|Ax - b\|_2$ smallest. With $n = 100$ symbols there are $2^{100} \approx 10^{30}$ candidate vectors. Checking them all is out of the question, and no known algorithm does fundamentally better on every instance: the problem is NP-hard.

Problems like this one are everywhere: splitting a set into two groups, cutting a network, choosing the fewest nonzero coefficients, designing a controller with few states. They share a structure. The objective and the constraints are quadratic functions, but at least one of them is not convex. The EE364b lecture on semidefinite relaxations opens with the "more or less correct" view of the first course: convex is easy, nonconvex is hard(er). It then proposes to use convex optimization anyway, for two jobs:

- to find **bounds** on the optimal value, by *relaxation*;
- to find **good feasible points**, by *randomization*.

Both jobs matter even when the true optimum is out of reach. A feasible point with objective value $U$ and a certified lower bound $L$ tell you that the unknown optimum $p^\star$ lies in $[L, U]$. If the interval is narrow you can stop: your point is provably nearly optimal. If it is wide, you at least know how much is at stake, and the bound becomes the engine of exact methods such as branch and bound (Chapter 16).

This chapter follows the EE364b slides *Semidefinite Relaxations and Applications* and the course notes *Relaxations and Randomized Methods for Nonconvex QCQPs* by d'Aspremont and Boyd. Section 15.2 sets up the problem class. Sections 15.3 to 15.6 build lower bounds in two ways, by lifting the variable to a matrix and by Lagrangian duality, and prove that the two ways give the same semidefinite program. Sections 15.7 to 15.9 turn the matrix produced by the relaxation into feasible points by random sampling, with the famous Goemans–Williamson guarantee for MAXCUT. Section 15.10 attacks from the other side, improving a feasible point by convex restriction. Section 15.11 collects the semidefinite tools of the course's exercise section on this topic: nuclear norms, semidefinite lifts of sets and near-optimal estimators.

## 15.2 Nonconvex QCQPs and where they come from

### The problem class

A **quadratically constrained quadratic program** (QCQP) is a problem of the form

$$
\begin{aligned}
\text{minimize}\quad & f_0(x) = x^T P_0 x + q_0^T x + r_0\\
\text{subject to}\quad & f_i(x) = x^T P_i x + q_i^T x + r_i \le 0, \qquad i = 1, \ldots, m,
\end{aligned}
$$

with variable $x \in \mathbb{R}^n$. Every symbol deserves a sentence. $P_i$ is a symmetric $n \times n$ matrix (we write $P_i \in \mathbf{S}^n$, the space of symmetric matrices), $q_i \in \mathbb{R}^n$ is a vector and $r_i \in \mathbb{R}$ is a number; together they define the quadratic function $f_i$. Index $0$ is the objective, indices $1$ to $m$ are the constraints. We write $p^\star$ for the optimal value, the infimum of $f_0$ over the feasible set. We use the notation of the course notes, $P_i, q_i, r_i$; the slides write the same problem with $A_i, b_i, c_i$, letters we keep free for the least-squares data below.

A quadratic function $x^T P x + q^T x + r$ is convex exactly when $P \succeq 0$, that is, when $P$ is positive semidefinite (all eigenvalues nonnegative). So if every $P_i$, including $P_0$, is positive semidefinite, the QCQP is a convex problem and the first course solves it. This chapter is about the case in which **at least one $P_i$ is not positive semidefinite**: a *nonconvex QCQP*.

Equality constraints are allowed, because $f(x) = 0$ is the same as the pair $f(x) \le 0$ and $-f(x) \le 0$. This is the main source of nonconvexity. The constraint $x_i^2 = 1$ involves the convex function $x_i^2$, but it is the pair $x_i^2 - 1 \le 0$ (convex) and $1 - x_i^2 \le 0$ (concave, matrix $-e_ie_i^T$ not positive semidefinite). Its feasible set $\{-1, +1\}$ is two isolated points, as nonconvex as a set can be.

The general nonconvex QCQP is NP-hard: it is at least as hard as a long list of problems that are widely believed, though not proved, to have no polynomial-time algorithm. All known global methods take time that grows exponentially with $n$ on bad instances. The notes therefore treat these problems as hard to solve globally, and so will we. Here are the examples the course uses.

### Boolean least squares

The receiver's problem of Section 15.1 is

$$
\text{minimize } \|Ax - b\|_2^2 \quad \text{subject to } x_i \in \{-1, 1\}, \quad i = 1, \ldots, n,
$$

with data $A \in \mathbb{R}^{m \times n}$ and $b \in \mathbb{R}^m$. It is the maximum-likelihood detector for binary signals sent through a linear channel with Gaussian noise. Expanding the square, $\|Ax - b\|_2^2 = (Ax - b)^T(Ax - b) = x^T A^T A x - 2 b^T A x + b^T b$, and writing $x_i \in \{-1, 1\}$ as $x_i^2 - 1 = 0$ gives a nonconvex QCQP:

$$
\begin{aligned}
\text{minimize}\quad & x^T A^T A x - 2 b^T A x + b^T b\\
\text{subject to}\quad & x_i^2 - 1 = 0, \qquad i = 1, \ldots, n .
\end{aligned}
$$

Here $P_0 = A^T A$, $q_0 = -2A^T b$, $r_0 = b^T b$. The objective is convex; all the difficulty is in the constraints.

> **Worked example 15.1: a two-symbol detector**
>
> Take $A = \begin{bmatrix} 1 & 2\\ 2 & -1\\ 1 & 1\end{bmatrix}$ and $b = (2, 1, 1)$. Then $A^T A = \begin{bmatrix} 6 & 1\\ 1 & 6\end{bmatrix}$ (for example, the $(1,1)$ entry is $1^2 + 2^2 + 1^2 = 6$ and the $(1,2)$ entry is $1\cdot 2 + 2\cdot(-1) + 1\cdot 1 = 1$), $A^T b = (5, 4)$ and $b^T b = 6$. For $x \in \{-1,1\}^2$ we have $x_1^2 = x_2^2 = 1$, so $x^T A^T A x = 6 + 6 + 2x_1x_2 = 12 + 2x_1x_2$ and the objective is
>
> $\displaystyle f_0(x) = 18 + 2x_1x_2 - 10x_1 - 8x_2$.
>
> The four candidates give $f_0(1,1) = 2$, $f_0(1,-1) = 14$, $f_0(-1,1) = 18$ and $f_0(-1,-1) = 38$. So $p^\star = 2$ at $x = (1, 1)$. Check directly: $Ax - b = (3 - 2,\ 1 - 1,\ 2 - 1) = (1, 0, 1)$, whose squared norm is 2.
>
> For comparison, ordinary least squares ignores the constraint: it solves $A^TAx = A^Tb$, giving $x_{\rm ls} = (26/35, 19/35) \approx (0.743, 0.543)$ and residual $\|Ax_{\rm ls} - b\|_2^2 = b^Tb - b^TAx_{\rm ls} = 6 - 206/35 = 4/35 \approx 0.114$. Dropping a constraint can only lower the minimum, so $4/35$ is a lower bound on $p^\star$: true but weak. Section 15.4 will produce the bound 2, which proves that $(1,1)$ is optimal without enumeration.

### Two-way partitioning and MAXCUT

The **two-way partitioning problem** (Boyd and Vandenberghe, Section 5.1.5, cited by the slides) is

$$
\text{minimize } x^T W x \quad \text{subject to } x_i^2 = 1, \quad i = 1, \ldots, n,
$$

with $W \in \mathbf{S}^n$ and, in the slides' version, $W_{ii} = 0$. A feasible $x$ is a sign vector, and it describes a partition of $\{1, \ldots, n\}$ into the two sets $\{i : x_i = -1\}$ and $\{i : x_i = +1\}$. The product $x_ix_j$ is $+1$ when $i$ and $j$ are in the same set and $-1$ when they are separated, so

$$
x^T W x = \sum_{i,j} W_{ij} x_i x_j
$$

charges $W_{ij}$ for every ordered pair placed together and $-W_{ij}$ for every pair placed apart. The notes interpret $W_{ij}$ as the cost of putting $i$ and $j$ in the same group. The problem asks for the partition of least total cost.

The classic special case is **MAXCUT**. A graph on $n$ nodes carries nonnegative weights $a_{ij} = a_{ji} \ge 0$, with $a_{ij} = 0$ when there is no edge between $i$ and $j$ and $a_{ii} = 0$ (no self-loops). (Section 15.8 renames these weights $w_{ij}$, to keep $A$ free for the least-squares data.) A *cut* is a partition of the nodes into two sides; its weight is the total weight of the edges that cross from one side to the other. MAXCUT seeks the heaviest cut. For a sign vector $x$, an edge $\{i, j\}$ crosses exactly when $x_ix_j = -1$, that is, when $1 - x_ix_j = 2$, and it does not cross when $1 - x_ix_j = 0$. Summing over all ordered pairs counts each edge twice, so

$$
\text{cut}(x) = \frac14 \sum_{i,j=1}^n a_{ij}(1 - x_ix_j) .
$$

Define the **Laplacian** $L$ of the graph by $L_{ij} = -a_{ij}$ for $i \ne j$ and $L_{ii} = \sum_j a_{ij}$ (the weighted degree of node $i$). Then for any sign vector, using $x_i^2 = 1$,

$$
x^T L x = \sum_i L_{ii} x_i^2 + \sum_{i \ne j} L_{ij} x_ix_j = \sum_{i,j} a_{ij} - \sum_{i,j} a_{ij} x_ix_j = \sum_{i,j} a_{ij}(1 - x_ix_j) = 4\,\text{cut}(x).
$$

So MAXCUT is "maximize $x^T L x$ subject to $x_i^2 = 1$", which is minimizing $x^T(-L)x$: a partitioning problem with $W = -L$ (up to the factor 4, and up to the diagonal, which only adds the constant $\operatorname{Tr} W$ on sign vectors). The notes write it as maximize $x^T W x$ with $W$ equal to the Laplacian, and point out that this $W$ is positive semidefinite, since $x^TLx = \tfrac12\sum_{i,j}a_{ij}(x_i - x_j)^2 \ge 0$ for every real $x$. That positivity will matter in Section 15.7.

### Minimum cardinality

The **cardinality** $\operatorname{card}(x)$ is the number of nonzero entries of $x$. Finding the sparsest point of a polyhedron,

$$
\text{minimize } \operatorname{card}(x) \quad \text{subject to } Ax \preceq b,
$$

has applications the notes list as low-order controller design and portfolio selection with fixed transaction costs; Chapter 13 studies its $\ell_1$ heuristic. The notes assume that the feasible set lies in the box $\{x : \|x\|_\infty \le R\}$ for a known $R > 0$, introduce indicator variables $v_i \in \{0, 1\}$ ($v_i = 1$ allows $x_i \ne 0$) and write

$$
\begin{aligned}
\text{minimize}\quad & \mathbf{1}^T v\\
\text{subject to}\quad & Ax \preceq b, \quad -Rv \preceq x \preceq Rv,\\
& v_i^2 - v_i = 0, \qquad i = 1, \ldots, n .
\end{aligned}
$$

If $v_i = 0$ the box constraint forces $x_i = 0$; if $v_i = 1$ it allows any $|x_i| \le R$, which costs nothing because the feasible set is inside the box anyway. The constraint $v_i^2 = v_i$ says $v_i \in \{0,1\}$ and is quadratic, so this is a nonconvex QCQP in $(x, v)$. The slides give a variant without the bound $R$: keep $z_i^2 = z_i$ and replace the box by the bilinear equations $x_i(1 - z_i) = 0$, which also force $x_i = 0$ whenever $z_i = 0$.

### Polynomial problems

The notes show that the class is much larger than it looks: **every polynomial optimization problem** (minimize a polynomial subject to polynomial inequalities) can be rewritten as a nonconvex QCQP by adding variables. Two tricks suffice. A high power is broken by naming a square: $y^{2k}$ becomes $u^k$ with the new quadratic equality $u = y^2$. A product of three variables is broken by naming a product of two: $xyz$ becomes $ux$ with $u = yz$. Repeating the tricks reduces every term to degree at most two. For instance, to minimize $x^3 + xy^2z$ on the unit sphere, introduce $u = x^2$, $v = y^2$, $w = vz$; the objective becomes $xu + xw$, quadratic, and the constraints $x^2 + y^2 + z^2 = 1$, $u - x^2 = 0$, $v - y^2 = 0$, $w - vz = 0$ are quadratic equalities. The price is more variables and more nonconvex constraints. This shows that nonconvex QCQP is as hard as polynomial optimization in general; it is not a sign that the relaxations below are weak.

## 15.3 The semidefinite relaxation: lifting the variable to a matrix

### The trace trick

The first source of lower bounds uses one identity. For a vector $x$ and a symmetric matrix $P$,

$$
x^T P x = \sum_{i,j} P_{ij} x_i x_j = \sum_{i,j} P_{ij} (xx^T)_{ij} = \operatorname{Tr}\big(P\,(xx^T)\big),
$$

because the $(i,j)$ entry of the outer product $xx^T$ is $x_ix_j$, and $\operatorname{Tr}(PX) = \sum_{i,j} P_{ij}X_{ij}$ for symmetric matrices. The quadratic function of $x$ has become a *linear* function of the matrix $X = xx^T$. Introduce $X$ as a new variable and the QCQP becomes, with no loss at all,

$$
\begin{aligned}
\text{minimize}\quad & \operatorname{Tr}(P_0X) + q_0^Tx + r_0\\
\text{subject to}\quad & \operatorname{Tr}(P_iX) + q_i^Tx + r_i \le 0, \qquad i = 1, \ldots, m,\\
& X = xx^T,
\end{aligned}
$$

in the variables $x \in \mathbb{R}^n$ and $X \in \mathbf{S}^n$. Everything is now linear except the single constraint $X = xx^T$. This step is called **lifting**: the problem has moved from $\mathbb{R}^n$ to the larger space $\mathbb{R}^n \times \mathbf{S}^n$, where the troublesome part is concentrated in one place.

The intuition is the same as that of a shadow. A complicated nonconvex set in $\mathbb{R}^n$ can be the shadow (projection) of a simpler object in a bigger space, and in the bigger space the objective is linear. The analogy breaks in an important way: here the lifted set $\{(x, xx^T)\}$ is no simpler than the original; it is still nonconvex. What lifting buys is that the nonconvexity now has a clean name.

### Dropping the rank condition

The constraint $X = xx^T$ says that the matrix $X - xx^T$ is zero. A zero matrix is positive semidefinite and has rank $0$, so $X = xx^T$ is the same as the pair of conditions $X \succeq xx^T$ and $\operatorname{rank}(X - xx^T) = 0$; by Lemma 15.1 below (and the fact that the rank of the block matrix below is $1 + \operatorname{rank}(X - xx^T)$), the second condition says $\operatorname{rank}\begin{bmatrix} X & x\\ x^T & 1\end{bmatrix} = 1$. The first condition is convex; the rank condition is not. The slides' recipe is: "change $X = xx^T$ into $X \succeq xx^T$". Keeping the convex half and discarding the rest gives the **semidefinite relaxation**

$$
\begin{aligned}
\text{minimize}\quad & \operatorname{Tr}(P_0X) + q_0^Tx + r_0\\
\text{subject to}\quad & \operatorname{Tr}(P_iX) + q_i^Tx + r_i \le 0, \qquad i = 1, \ldots, m,\\
& \begin{bmatrix} X & x\\ x^T & 1\end{bmatrix} \succeq 0 .
\end{aligned}
$$

The last line is the same as $X \succeq xx^T$, by the Schur complement lemma that we now prove. We write $p_{\rm sdp}$ for the optimal value.

> **Lemma 15.1 (Schur complement with a scalar corner)**
>
> For $X \in \mathbf{S}^n$ and $x \in \mathbb{R}^n$: $\begin{bmatrix} X & x\\ x^T & 1\end{bmatrix} \succeq 0$ if and only if $X - xx^T \succeq 0$.

**Proof.** Write $Y$ for the block matrix and test it on a vector $(u, t)$ with $u \in \mathbb{R}^n$, $t \in \mathbb{R}$:

$$
\begin{bmatrix} u\\ t\end{bmatrix}^T Y \begin{bmatrix} u\\ t\end{bmatrix} = u^TXu + 2t\,x^Tu + t^2 = u^T(X - xx^T)u + (x^Tu + t)^2 .
$$

The second equality is completing the square: $(x^Tu + t)^2 = (x^Tu)^2 + 2t\,x^Tu + t^2$ and $(x^Tu)^2 = u^Txx^Tu$. If $X - xx^T \succeq 0$, both terms on the right are nonnegative, so $Y \succeq 0$. Conversely, if $Y \succeq 0$, choose $t = -x^Tu$; the right side is then $u^T(X - xx^T)u$ and must be nonnegative for every $u$. ∎

Why is this a relaxation? Every feasible $x$ of the QCQP gives the feasible pair $(x, X) = (x, xx^T)$ of the SDP, with the same objective value, because the trace trick is an identity. The SDP minimizes over a larger set, so

$$
p_{\rm sdp} \le p^\star .
$$

And it is a convex problem: the objective and the trace constraints are affine in $(x, X)$, and the set of positive semidefinite matrices is a convex cone. It is in fact a semidefinite program (SDP), which interior-point methods (Chapter 11) solve to high accuracy in polynomial time. In the slides' words, we obtain a lower bound that can be computed "efficiently".

One more line shows how much was discarded. If an optimal solution happens to satisfy $X = xx^T$, then $x$ is feasible for the QCQP with value $p_{\rm sdp} \le p^\star$, so $x$ is globally optimal and the relaxation is **tight**. Conversely, if the QCQP has an optimal point $x^\star$ (the infimum $p^\star$ is attained) and the relaxation is tight, $p_{\rm sdp} = p^\star$, then $(x^\star, x^\star x^{\star T})$ is an optimal rank-one pair of the SDP. So, when $p^\star$ is attained, the relaxation fails to be tight precisely when every optimal $(x, X)$ has $X - xx^T \ne 0$, that is, when the lifted matrix has rank larger than one.

<!-- visual:f15-1 -->

Figure f15-1 shows the smallest case, $n = 1$, where everything can be drawn in the plane of the pair $(x, X)$. The lifted points $(x, x^2)$ form the parabola $X = x^2$. The relaxation replaces the parabola by the convex region above it, $X \ge x^2$ (for $n = 1$ the condition $X \succeq xx^T$ is just $X \ge x^2$). The Boolean constraint $x^2 = 1$ becomes the line $X = 1$, which meets the parabola in the two feasible points $(\pm 1, 1)$ and meets the relaxed region in the whole segment $-1 \le x \le 1$. Notice that the segment is the convex hull of the two feasible lifted points: for a single variable the relaxation loses nothing that a linear objective can see.

### Partitioning: the vector disappears

For the partitioning problem the objective $x^TWx$ has no linear term and the constraints $x_i^2 = 1$ have no linear terms either. After lifting, they read $\operatorname{Tr}(WX)$ and $X_{ii} = 1$; the vector $x$ appears only in $X \succeq xx^T$, and it can always be set to $x = 0$ (since $X \succeq 0$ is then all that is required, and any feasible $X$ satisfies it). The slides therefore drop $x$ and write the relaxation as

$$
\text{minimize } \operatorname{Tr}(WX) \quad \text{subject to } X \succeq 0, \quad \operatorname{diag}(X) = \mathbf{1} .
$$

Its feasible set, the positive semidefinite matrices with unit diagonal, is called the **elliptope**. It is the set of all correlation matrices: $X \succeq 0$ with $X_{ii} = 1$ means $X_{ij} = v_i^Tv_j$ for some unit vectors $v_1, \ldots, v_n$ (take $X = V^TV$ for any factorization and let $v_i$ be the columns of $V$). The rank-one matrices $xx^T$ with $x \in \{-1,1\}^n$ are among its extreme points; they are exactly the lifted partitions.

> **Worked example 15.2: the frustrated triangle**
>
> Let $n = 3$ and $W_{ij} = 1$ for $i \ne j$, $W_{ii} = 0$: every pair placed together costs 1 and every pair placed apart earns 1. For a sign vector, $x^TWx = (x_1 + x_2 + x_3)^2 - (x_1^2 + x_2^2 + x_3^2) = (x_1 + x_2 + x_3)^2 - 3$. The sum of three signs is odd, so its square is at least 1, and $p^\star = 1 - 3 = -2$, attained by any split of two against one. You cannot separate all three pairs: the triangle is *frustrated*.
>
> The relaxation is less constrained. For $X$ in the elliptope, $\operatorname{Tr}(WX) = \sum_{i \ne j}X_{ij} = \mathbf{1}^TX\mathbf{1} - \operatorname{Tr}X = \mathbf{1}^TX\mathbf{1} - 3 \ge -3$, since $\mathbf{1}^TX\mathbf{1} \ge 0$ for $X \succeq 0$. The value $-3$ is attained by
>
> $\displaystyle X^\star = \tfrac32 I - \tfrac12\mathbf{1}\mathbf{1}^T = \begin{bmatrix} 1 & -\tfrac12 & -\tfrac12\\ -\tfrac12 & 1 & -\tfrac12\\ -\tfrac12 & -\tfrac12 & 1\end{bmatrix}$,
>
> which has unit diagonal, satisfies $X^\star\mathbf{1} = \tfrac32\mathbf{1} - \tfrac32\mathbf{1} = 0$ so that $\mathbf{1}^TX^\star\mathbf{1} = 0$, and is positive semidefinite (eigenvalue $0$ on $\mathbf{1}$ and $\tfrac32$ on the plane orthogonal to $\mathbf{1}$). So $p_{\rm sdp} = -3 < -2 = p^\star$: there is a **relaxation gap** of 1. The matrix $X^\star$ has rank 2, and its factorization $X^\star_{ij} = v_i^Tv_j$ uses three unit vectors in the plane at mutual angles of $120°$, the configuration in which every pair is "partly apart" with $v_i^Tv_j = -\tfrac12$. No sign vector can do that.

<!-- visual:f15-2 -->

Figure f15-2 draws the elliptope for $n = 3$. A matrix with unit diagonal is fixed by its three off-diagonal entries $(X_{12}, X_{13}, X_{23})$, so the elliptope is a convex body in $\mathbb{R}^3$, a rounded tetrahedron sometimes called the "samosa". Its four sharp corners $(1,1,1)$, $(1,-1,-1)$, $(-1,1,-1)$, $(-1,-1,1)$ are the four lifted partitions $xx^T$ (a sign vector and its negative give the same matrix). For the triangle, minimizing $\operatorname{Tr}(WX) = 2(X_{12} + X_{13} + X_{23})$ pushes as far as possible in the direction $-(1,1,1)$. The best corners only reach $X_{12} + X_{13} + X_{23} = -1$, but the curved face bulges out to the point $(-\tfrac12, -\tfrac12, -\tfrac12)$, where the sum is $-\tfrac32$. The gap between $-2$ and $-3$ is the distance between the polytope spanned by the corners and the bulge.

## 15.4 Lagrangian relaxation, its dual, and the bidual

The second source of lower bounds is duality. The dual of any optimization problem is a convex problem, and weak duality says its optimal value is a lower bound on $p^\star$, whether or not the original problem is convex. The notes call this an "automatic" procedure for lower bounds.

### The Lagrangian and the dual function

Attach a multiplier $\lambda_i \ge 0$ to each constraint and collect terms:

$$
L(x, \lambda) = f_0(x) + \sum_{i=1}^m \lambda_i f_i(x) = x^T P(\lambda) x + q(\lambda)^T x + r(\lambda),
$$

where

$$
P(\lambda) = P_0 + \sum_{i=1}^m \lambda_iP_i, \qquad q(\lambda) = q_0 + \sum_{i=1}^m \lambda_iq_i, \qquad r(\lambda) = r_0 + \sum_{i=1}^m \lambda_ir_i .
$$

All three depend affinely on $\lambda$. The **dual function** is $g(\lambda) = \inf_x L(x, \lambda)$. For any feasible $x$ and any $\lambda \succeq 0$, each term $\lambda_if_i(x)$ is $\le 0$, so $g(\lambda) \le L(x, \lambda) \le f_0(x)$; taking the infimum over feasible $x$ gives weak duality, $g(\lambda) \le p^\star$. To use this we need the infimum of a quadratic function in closed form.

> **Lemma 15.2 (the infimum of a quadratic function)**
>
> For $P \in \mathbf{S}^n$, $q \in \mathbb{R}^n$, $r \in \mathbb{R}$,
>
> $\displaystyle \inf_x \big(x^TPx + q^Tx + r\big) = \begin{cases} r - \tfrac14 q^TP^\dagger q & \text{if } P \succeq 0 \text{ and } q \in \mathcal{R}(P),\\ -\infty & \text{otherwise.}\end{cases}$
>
> Here $P^\dagger$ is the pseudo-inverse and $\mathcal{R}(P)$ the range (column space) of $P$.

**Proof.** If $P$ has an eigenvector $v$ with eigenvalue $\mu < 0$, then along $x = sv$ the function is $\mu s^2\|v\|^2 + s\,q^Tv + r \to -\infty$ as $s \to \infty$. Suppose $P \succeq 0$ but $q \notin \mathcal{R}(P)$. Split $q = q_R + q_N$ with $q_R \in \mathcal{R}(P)$ and $q_N \ne 0$ in the null space of $P$ (the range and the null space of a symmetric matrix are orthogonal complements). Along $x = -sq_N$ the quadratic term vanishes, $q_R^Tq_N = 0$, and the function is $r - s\|q_N\|^2 \to -\infty$. Finally, if $P \succeq 0$ and $q = Pw$ for some $w$, complete the square:

$$
x^TPx + q^Tx + r = \big(x + \tfrac12w\big)^TP\big(x + \tfrac12w\big) - \tfrac14w^TPw + r .
$$

The first term is $\ge 0$ and is zero at $x = -\tfrac12w$, so the infimum is $r - \tfrac14w^TPw$. Since $PP^\dagger P = P$, $w^TPw = w^TPP^\dagger Pw = q^TP^\dagger q$. ∎

Applying the lemma to $L(\cdot, \lambda)$ gives, exactly as on the slides,

$$
g(\lambda) = r(\lambda) - \tfrac14\, q(\lambda)^T P(\lambda)^\dagger q(\lambda) \quad \text{if } P(\lambda) \succeq 0,\ q(\lambda) \in \mathcal{R}(P(\lambda)),
$$

and $g(\lambda) = -\infty$ otherwise. The dual problem is to maximize $g$ over $\lambda \succeq 0$. Written this way it is concave but awkward: it involves a pseudo-inverse and a domain condition. The next lemma removes both.

### The dual is a semidefinite program

> **Lemma 15.3 (a quadratic function is bounded below by $\gamma$ iff a matrix is positive semidefinite)**
>
> For $P \in \mathbf{S}^n$, $q \in \mathbb{R}^n$ and $\gamma \in \mathbb{R}$:
>
> $\displaystyle x^TPx + q^Tx \ge \gamma \ \text{ for all } x \in \mathbb{R}^n \quad\Longleftrightarrow\quad M = \begin{bmatrix} P & \tfrac12 q\\ \tfrac12 q^T & -\gamma\end{bmatrix} \succeq 0$.

**Proof.** For a vector $(y, t)$, $\begin{bmatrix} y\\ t\end{bmatrix}^TM\begin{bmatrix} y\\ t\end{bmatrix} = y^TPy + t\,q^Ty - \gamma t^2$. ($\Leftarrow$) With $t = 1$ and $y = x$ this is $x^TPx + q^Tx - \gamma$, which is then $\ge 0$. ($\Rightarrow$) If $t \ne 0$, the form equals $t^2\big[(y/t)^TP(y/t) + q^T(y/t) - \gamma\big] \ge 0$. If $t = 0$, it equals $y^TPy$; the hypothesis at $x = sy$ gives $s^2y^TPy + s\,q^Ty - \gamma \ge 0$ for all $s$, and dividing by $s^2$ and letting $s \to \infty$ shows $y^TPy \ge 0$. ∎

Now $g(\lambda) \ge r(\lambda) + \gamma$ means $x^TP(\lambda)x + q(\lambda)^Tx \ge \gamma$ for all $x$, which by Lemma 15.3 is a linear matrix inequality in $(\lambda, \gamma)$. Maximizing $g$ is the same as maximizing $\gamma + r(\lambda)$ subject to it. This is the **Lagrangian relaxation** of the QCQP (the notes' problem (11)):

$$
\begin{aligned}
\text{maximize}\quad & \gamma + r_0 + \sum_{i=1}^m \lambda_ir_i\\
\text{subject to}\quad & \begin{bmatrix} P_0 + \sum_i \lambda_iP_i & \tfrac12\big(q_0 + \sum_i\lambda_iq_i\big)\\ \tfrac12\big(q_0 + \sum_i\lambda_iq_i\big)^T & -\gamma\end{bmatrix} \succeq 0, \qquad \lambda \succeq 0,
\end{aligned}
$$

in the variables $\lambda \in \mathbb{R}^m$ and $\gamma \in \mathbb{R}$. We write $d^\star$ for its optimal value; weak duality gives $d^\star \le p^\star$. (The slides scale the corner differently, with $\gamma/4$ in the objective and $q(\lambda)$ without the factor $\tfrac12$; substituting $\gamma \to \gamma/4$ and multiplying the matrix by a positive diagonal congruence shows the two forms are equivalent.)

### Example: the dual of partitioning, and the eigenvalue bound

For partitioning, write the constraints as equalities $x_i^2 - 1 = 0$ with free multipliers $\nu_i$ (an equality is two inequalities, and the difference of their two nonnegative multipliers is an arbitrary real number). The Lagrangian is

$$
L(x, \nu) = x^TWx + \sum_i \nu_i(x_i^2 - 1) = x^T\big(W + \operatorname{diag}(\nu)\big)x - \mathbf{1}^T\nu .
$$

A homogeneous quadratic is bounded below (by $0$) exactly when its matrix is positive semidefinite, so $g(\nu) = -\mathbf{1}^T\nu$ if $W + \operatorname{diag}(\nu) \succeq 0$ and $-\infty$ otherwise. The dual is

$$
\text{maximize } -\mathbf{1}^T\nu \quad \text{subject to } W + \operatorname{diag}(\nu) \succeq 0 .
$$

Any feasible $\nu$ gives a bound. The simplest choice is a constant vector $\nu = -\lambda_{\min}(W)\mathbf{1}$, which shifts every eigenvalue of $W$ up by $-\lambda_{\min}(W)$ and so makes the smallest one zero. It gives the **eigenvalue bound** $p^\star \ge n\lambda_{\min}(W)$, which Boyd and Vandenberghe derive in Section 5.1.5. Optimizing over all $\nu$ can only improve it.

For the triangle of Worked example 15.2 the eigenvalues of $W = \mathbf{1}\mathbf{1}^T - I$ are $2, -1, -1$, so the eigenvalue bound is $3 \cdot (-1) = -3$. The choice $\nu = (1, 1, 1)$ gives $W + I = \mathbf{1}\mathbf{1}^T \succeq 0$ and the same value $-\mathbf{1}^T\nu = -3$. It equals the SDP relaxation value found there. That is no accident, as we prove next.

### The bidual is the semidefinite relaxation

The slides' punch line: "taking dual again gives SDP", and "have recovered original SDP relaxation automatically".

> **Theorem 15.4 (Lagrangian relaxation and SDP relaxation are dual to each other)**
>
> The Lagrange dual of the Lagrangian relaxation is the semidefinite relaxation of Section 15.3. Consequently $d^\star \le p_{\rm sdp} \le p^\star$ always, and $d^\star = p_{\rm sdp}$ whenever strong duality holds between the two SDPs, for instance when either of them is strictly feasible and its optimal value is finite.

**Proof.** Write the Lagrangian relaxation as maximizing $\gamma + r(\lambda)$ subject to $M(\lambda, \gamma) \succeq 0$ and $\lambda \succeq 0$, where $M(\lambda, \gamma)$ is the block matrix above. Dualize the matrix constraint with a multiplier $Z \succeq 0$ and the sign constraints with $\mu \succeq 0$. For a maximization the Lagrangian adds the multiplied constraints (each product is $\ge 0$ on the feasible set, so the Lagrangian overestimates the objective):

$$
\mathcal{L}(\lambda, \gamma, Z, \mu) = \gamma + r(\lambda) + \operatorname{Tr}\big(Z\,M(\lambda, \gamma)\big) + \mu^T\lambda .
$$

Partition $Z$ conformally with $M$ as $Z = \begin{bmatrix} X & x\\ x^T & s\end{bmatrix}$, with $X \in \mathbf{S}^n$, $x \in \mathbb{R}^n$, $s \in \mathbb{R}$. Multiplying blocks,

$$
\operatorname{Tr}(ZM) = \operatorname{Tr}\big(XP(\lambda)\big) + 2\cdot x^T\big(\tfrac12q(\lambda)\big) - s\gamma = \operatorname{Tr}\big(XP(\lambda)\big) + q(\lambda)^Tx - s\gamma .
$$

Substituting $P(\lambda)$, $q(\lambda)$ and $r(\lambda)$ and grouping by variable,

$$
\mathcal{L} = \big(\operatorname{Tr}(P_0X) + q_0^Tx + r_0\big) + \gamma(1 - s) + \sum_{i=1}^m \lambda_i\big(\operatorname{Tr}(P_iX) + q_i^Tx + r_i + \mu_i\big).
$$

The dual function of a maximization is the supremum of $\mathcal{L}$ over the primal variables $\gamma \in \mathbb{R}$ and $\lambda \in \mathbb{R}^m$. A linear function of a free variable has a finite supremum only if its coefficient is zero. So the supremum is $+\infty$ unless $s = 1$ and $\operatorname{Tr}(P_iX) + q_i^Tx + r_i = -\mu_i$ for every $i$, in which case it equals $\operatorname{Tr}(P_0X) + q_0^Tx + r_0$. Minimizing this over $Z \succeq 0$ and $\mu \succeq 0$, and eliminating $\mu$ (the condition $-\mu_i \le 0$ is all that remains of it), gives

$$
\begin{aligned}
\text{minimize}\quad & \operatorname{Tr}(P_0X) + q_0^Tx + r_0\\
\text{subject to}\quad & \operatorname{Tr}(P_iX) + q_i^Tx + r_i \le 0, \qquad i = 1, \ldots, m,\\
& \begin{bmatrix} X & x\\ x^T & 1\end{bmatrix} \succeq 0,
\end{aligned}
$$

which is the semidefinite relaxation. Weak duality between this pair gives $d^\star \le p_{\rm sdp}$, and $p_{\rm sdp} \le p^\star$ was shown in Section 15.3. Under strict feasibility of either SDP, conic strong duality (as in the first course) gives $d^\star = p_{\rm sdp}$. ∎

The theorem answers the notes' question "is one of the bounds better than the other?": no, they are the same bound seen from two sides. The two views are useful for different things. The dual side produces *certificates*: a single feasible $(\lambda, \gamma)$ proves a lower bound, checkable by one eigenvalue computation. The primal side produces the matrix $X$, which Section 15.7 will use as a covariance matrix. The slides call the bidual a "convexification of the original problem": the SDP relaxation is the best convex problem that Lagrangian duality can see.

> **Worked example 15.3: a certificate for the two-symbol detector**
>
> Return to Worked example 15.1, where enumeration gave $p^\star = 2$. Homogenize by appending a coordinate $x_3 = 1$, so that $y = (x_1, x_2, 1)$ is a sign vector of length 3 with $y_3 = 1$. The objective $18 + 2x_1x_2 - 10x_1 - 8x_2$ becomes $18 + y^TCy$ with
>
> $\displaystyle C = \begin{bmatrix} 0 & 1 & -5\\ 1 & 0 & -4\\ -5 & -4 & 0\end{bmatrix}, \qquad y^TCy = 2y_1y_2 - 10y_1y_3 - 8y_2y_3$.
>
> (Flipping all three signs leaves $y^TCy$ unchanged, so allowing $y_3 = -1$ adds no new values.) The relaxation of $\min\{y^TCy : y_i^2 = 1\}$ is a partitioning relaxation, whose dual asks for $\nu$ with $C + \operatorname{diag}(\nu) \succeq 0$. Guess the dual point from the candidate $y = (1, 1, 1)$: the condition $(C + \operatorname{diag}\nu)y = 0$, needed for the bound to touch $y^TCy$, gives $\nu_i = -y_i(Cy)_i$. Here $Cy = (1 - 5,\ 1 - 4,\ -5 - 4) = (-4, -3, -9)$, so $\nu = (4, 3, 9)$ and
>
> $\displaystyle C + \operatorname{diag}(\nu) = \begin{bmatrix} 4 & 1 & -5\\ 1 & 3 & -4\\ -5 & -4 & 9\end{bmatrix}$.
>
> Its leading principal minors are $4$, $4\cdot 3 - 1 = 11$ and the determinant $4(27 - 16) - 1(9 - 20) - 5(-4 + 15) = 44 + 11 - 55 = 0$. A symmetric matrix whose first two leading minors are positive and whose determinant is zero is positive semidefinite (its eigenvalues have product 0 and the top-left $2\times 2$ block is positive definite, so by interlacing at most one eigenvalue can be nonpositive, and it is zero). So $\nu$ is dual feasible, and $y^TCy \ge -\mathbf{1}^T\nu = -16$ for every sign vector. The bound on the original objective is $18 - 16 = 2 = p^\star$: three numbers prove that $x = (1, 1)$ is the optimal detector output, with no enumeration. Compare the least-squares bound $4/35$ of Worked example 15.1.

## 15.5 Perfect duality: when the relaxation is exact

Weak duality says $d^\star \le p^\star$. The difference $p^\star - d^\star$ is the **duality gap**, and for nonconvex problems it is usually positive (the triangle has gap 1). The notes point out that "in some particular cases, even though the original program is not convex, this duality gap is zero". They call this **perfect duality**, and the classic example is a QCQP with a single constraint.

### One constraint: the S-procedure

Consider

$$
\text{minimize } f_0(x) = x^TP_0x + q_0^Tx + r_0 \quad \text{subject to } f_1(x) = x^TP_1x + q_1^Tx + r_1 \le 0,
$$

where neither $P_0$ nor $P_1$ needs to be positive semidefinite. Its Lagrangian relaxation has a single multiplier:

$$
\begin{aligned}
\text{maximize}\quad & \gamma + \lambda r_1 + r_0\\
\text{subject to}\quad & \begin{bmatrix} P_0 + \lambda P_1 & \tfrac12(q_0 + \lambda q_1)\\ \tfrac12(q_0 + \lambda q_1)^T & -\gamma\end{bmatrix} \succeq 0, \qquad \lambda \ge 0 .
\end{aligned}
$$

> **Theorem 15.5 (perfect duality with one quadratic constraint)**
>
> Suppose the constraint is strictly feasible: there is $\bar x$ with $f_1(\bar x) < 0$. If $p^\star$ is finite, then $d^\star = p^\star$, and the dual optimum is attained. Equivalently (the **S-lemma**, or S-procedure): $f_1(x) \le 0 \Rightarrow f_0(x) \ge 0$ holds for all $x$ if and only if there is $\lambda \ge 0$ with $f_0(x) + \lambda f_1(x) \ge 0$ for all $x$.

The notes attribute the result to the fact that "the numerical range of two quadratic forms is a convex set" and refer to Appendix B of Boyd and Vandenberghe; they add that it is "also known as the S-procedure in control theory". The deep part of the proof is that convexity statement (Dines' theorem: for symmetric $F_0, F_1$ the set $\{(z^TF_0z, z^TF_1z) : z \in \mathbb{R}^{n+1}\}$ is a convex cone), followed by a separating hyperplane argument. We do not reproduce it; it is in Appendix B.1 of Boyd and Vandenberghe (supplementary). Two parts are easy and worth proving, because they are what you use in practice.

**Proof of the easy direction of the S-lemma.** If $f_0 + \lambda f_1 \ge 0$ everywhere with $\lambda \ge 0$, then at any $x$ with $f_1(x) \le 0$ we get $f_0(x) \ge -\lambda f_1(x) \ge 0$. ∎

**A sufficient certificate.** Suppose $\tilde x$ and $\tilde\lambda \ge 0$ satisfy

1. $f_1(\tilde x) \le 0$ (primal feasibility);
2. $P_0 + \tilde\lambda P_1 \succeq 0$ (the Lagrangian is convex in $x$);
3. $2(P_0 + \tilde\lambda P_1)\tilde x + q_0 + \tilde\lambda q_1 = 0$ (its gradient vanishes at $\tilde x$);
4. $\tilde\lambda f_1(\tilde x) = 0$ (complementary slackness).

Then $\tilde x$ is globally optimal and the duality gap is zero. Indeed, by 2 and 3, $\tilde x$ minimizes the convex quadratic $L(\cdot, \tilde\lambda)$, so $g(\tilde\lambda) = L(\tilde x, \tilde\lambda) = f_0(\tilde x) + \tilde\lambda f_1(\tilde x) = f_0(\tilde x)$ by 4. Weak duality gives $g(\tilde\lambda) \le p^\star \le f_0(\tilde x)$, so all three are equal. ∎

Conditions 1 to 4 look like the KKT conditions of convex optimization, with one difference: condition 2 asks for positive semidefiniteness of the Hessian of the Lagrangian, not just at a point but globally. Theorem 15.5 says that for one constraint (and a Slater point) such a pair always exists when $p^\star$ is attained.

> **Worked example 15.4: an indefinite quadratic on the unit disk**
>
> Minimize $f_0(x) = x_1^2 - x_2^2 + x_2$ subject to $\|x\|_2^2 \le 1$, that is, $f_1(x) = x_1^2 + x_2^2 - 1 \le 0$. The objective is a saddle ($P_0 = \operatorname{diag}(1, -1)$), so this is a nonconvex QCQP; $x = 0$ is strictly feasible.
>
> *Primal by hand.* For fixed $x_2$, the term $x_1^2$ is smallest at $x_1 = 0$, so the minimum lies on the segment $x_1 = 0$, $-1 \le x_2 \le 1$, where $f_0 = x_2 - x_2^2$. This concave function of $x_2$ is smallest at an endpoint: $f_0(0, -1) = -2$ and $f_0(0, 1) = 0$. So $p^\star = -2$ at $x = (0, -1)$.
>
> *Dual.* Here $P_0 + \lambda P_1 = \operatorname{diag}(1 + \lambda, \lambda - 1)$, $q_0 + \lambda q_1 = (0, 1)$ and $r(\lambda) = -\lambda$. For $\lambda > 1$ the matrix is positive definite and Lemma 15.2 gives
>
> $\displaystyle g(\lambda) = -\lambda - \tfrac14 \cdot \frac{1^2}{\lambda - 1} = -\lambda - \frac{1}{4(\lambda - 1)}$.
>
> For $\lambda < 1$ the $(2,2)$ entry is negative and $g = -\infty$; at $\lambda = 1$ the vector $(0,1)$ is not in the range of $\operatorname{diag}(2, 0)$, so again $g = -\infty$. Setting $g'(\lambda) = -1 + \frac{1}{4(\lambda - 1)^2} = 0$ gives $(\lambda - 1)^2 = \tfrac14$, so $\lambda^\star = \tfrac32$, and $g(\tfrac32) = -\tfrac32 - \tfrac12 = -2$. The dual bound equals $p^\star$.
>
> *Certificate.* With $\tilde\lambda = \tfrac32$: $P_0 + \tilde\lambda P_1 = \operatorname{diag}(\tfrac52, \tfrac12) \succeq 0$; the stationary point is $\tilde x = -\tfrac12(P_0 + \tilde\lambda P_1)^{-1}(0, 1) = -\tfrac12(0, 2) = (0, -1)$; it is feasible, on the boundary, so $\tilde\lambda f_1(\tilde x) = 0$. All four conditions hold.
>
> Numerical sanity check: at $\lambda = 2$ the bound is $g(2) = -2 - \tfrac14 = -2.25 \le -2$, and at $\lambda = 1.01$ it is $-1.01 - 25 = -26.01$, a valid but useless bound.

<!-- visual:f15-3 -->

Figure f15-3 plots this dual function. The curve $g(\lambda)$ rises steeply from $-\infty$ near $\lambda = 1$, peaks exactly at the primal optimal value $-2$ when $\lambda = \tfrac32$, and then falls with slope approaching $-1$. Every point of the curve is a lower bound; the top of the curve touches the dashed line $p^\star = -2$. With two or more constraints the top of the curve generally stays strictly below $p^\star$.

### Where perfect duality stops

The trust-region subproblem of nonlinear optimization (minimize a possibly indefinite quadratic over a ball) is exactly this case, which is why it can be solved globally despite being nonconvex. The certificate conditions also explain the "hard case" of trust-region methods: when $q_0$ is orthogonal to the eigenvector of the most negative eigenvalue, the optimal $\lambda$ makes $P_0 + \lambda P_1$ singular, and Lemma 15.2's range condition becomes active.

The result does not extend to two or more general constraints. Partitioning with $n = 3$ has three equality constraints (six inequalities), and the triangle shows a gap of 1. The notes mention that other special cases with zero gap are known, citing Feron's survey (reference [Fer99] of the notes), without listing them; we do not either.

## 15.6 Relaxations of the examples

Let us now work out what the relaxation becomes for the examples of Section 15.2, as the notes do.

### Minimum cardinality: the SDP relaxation collapses to a linear program

In the cardinality problem only the constraints $v_i^2 = v_i$ are quadratic, and they involve only $v$. Lifting $v$ to a matrix $V$ turns $v_i^2 = v_i$ into $V_{ii} = v_i$, and the relaxation reads

$$
\begin{aligned}
\text{minimize}\quad & \mathbf{1}^Tv\\
\text{subject to}\quad & Ax \preceq b, \quad -Rv \preceq x \preceq Rv,\\
& V_{ii} = v_i, \quad i = 1, \ldots, n, \qquad \begin{bmatrix} V & v\\ v^T & 1\end{bmatrix} \succeq 0 .
\end{aligned}
$$

The matrix $V$ appears only in the last two lines. So the relaxation is equivalent to the same problem with those two lines replaced by "$v$ belongs to the set of vectors for which a suitable $V$ exists". That set is a box.

> **Proposition 15.6 (the projection of the lifted Boolean constraint)**
>
> There is a $V \in \mathbf{S}^n$ with $V_{ii} = v_i$ for all $i$ and $\begin{bmatrix} V & v\\ v^T & 1\end{bmatrix} \succeq 0$ if and only if $v \in [0, 1]^n$.

**Proof.** If such a $V$ exists, Lemma 15.1 gives $V - vv^T \succeq 0$, so its diagonal entries are nonnegative: $V_{ii} - v_i^2 = v_i - v_i^2 = v_i(1 - v_i) \ge 0$, which forces $0 \le v_i \le 1$. Conversely, if $v \in [0, 1]^n$, take $V = vv^T + \operatorname{diag}(v_1 - v_1^2, \ldots, v_n - v_n^2)$. Its diagonal is $v_i^2 + v_i - v_i^2 = v_i$, and $V - vv^T$ is diagonal with nonnegative entries, hence positive semidefinite. ∎

So the SDP relaxation of the cardinality problem gives exactly the same bound as the **linear programming relaxation** in which $v \in \{0,1\}^n$ is replaced by $v \in [0,1]^n$ (the notes' problem (14), where they reach the same conclusion by citing the literature). That LP can be solved in closed form for each fixed $x$: the constraint $|x_i| \le Rv_i$ and the cost $\mathbf{1}^Tv$ push $v_i$ down to $|x_i|/R$, which is $\le 1$ because the feasible set lies in the box of radius $R$. The relaxation is therefore

$$
\text{minimize } \tfrac1R\|x\|_1 \quad \text{subject to } Ax \preceq b,
$$

the $\ell_1$ heuristic of Chapter 13, divided by $R$. In words: for cardinality problems, the semidefinite relaxation is no better than the $\ell_1$ heuristic, and its bound $\operatorname{card}(x) \ge \lceil \min \|x\|_1/R \rceil$ is the one Chapter 13 obtains from the convex envelope of the cardinality function on the box. This is a useful negative result. A more powerful relaxation would have to lift products such as $x_iv_j$ as well.

> **Worked example 15.5: a sparse point on a line**
>
> Minimize $\operatorname{card}(x)$ subject to $x_1 + 2x_2 \ge 2$ and $\|x\|_\infty \le 2$ (so $R = 2$). The relaxation minimizes $\tfrac12(|x_1| + |x_2|)$ over the half-plane. On the boundary line $x_1 = 2 - 2x_2$, the function $|2 - 2x_2| + |x_2|$ is piecewise linear with breakpoints at $x_2 = 0$ (value 2) and $x_2 = 1$ (value 1), so the $\ell_1$ minimum is 1 at $x = (0, 1)$, and the bound is $\tfrac12$. Since cardinality is an integer, $\operatorname{card}(x) \ge \lceil \tfrac12 \rceil = 1$. The point $(0, 1)$ is feasible with cardinality 1, so it is optimal. The corresponding relaxed indicator is $v = (|x_1|/2, |x_2|/2) = (0, \tfrac12)$: fractional, which is exactly why the bound $\tfrac12$ is below the true value 1.

### Boolean least squares

Lifting the QCQP form of Boolean least squares gives (the notes' problem (16))

$$
\begin{aligned}
\text{minimize}\quad & \operatorname{Tr}(A^TAX) - 2b^TAx + b^Tb\\
\text{subject to}\quad & \begin{bmatrix} X & x\\ x^T & 1\end{bmatrix} \succeq 0, \qquad X_{ii} = 1, \quad i = 1, \ldots, n .
\end{aligned}
$$

There is also a cheaper relaxation, which the slides use as the baseline "LS approximate solution". Summing the constraints $x_i^2 = 1$ gives $\|x\|_2^2 = n$; relaxing that single equality to $\|x\|_2^2 \le n$ gives a *convex* QCQP,

$$
\text{minimize } \|Ax - b\|_2^2 \quad \text{subject to } \|x\|_2^2 \le n,
$$

whose solution $x_{\rm ball}$ is then rounded to $\operatorname{sign}(x_{\rm ball})$. Its optimal value $p_{\rm ball}$ is also a lower bound on $p^\star$, but a weaker one:

$$
p_{\rm ball} \le p_{\rm sdp} \le p^\star .
$$

To see the first inequality, let $(x, X)$ be feasible for the SDP. Lemma 15.1 gives $X - xx^T \succeq 0$, so $\|x\|_2^2 = \operatorname{Tr}(xx^T) \le \operatorname{Tr}X = n$: $x$ is feasible for the ball problem. Also $\operatorname{Tr}(A^TA(X - xx^T)) \ge 0$ because the trace of a product of two positive semidefinite matrices is nonnegative, so the SDP objective is at least $\|Ax - b\|_2^2 \ge p_{\rm ball}$. Exercise 10 shows the same inequality from the dual side: the ball relaxation is the Lagrangian relaxation with all multipliers forced to be equal.

For Worked example 15.1, the unconstrained least-squares point has $\|x_{\rm ls}\|_2^2 = (26^2 + 19^2)/35^2 \approx 0.847 < 2$, so the ball constraint is inactive and $p_{\rm ball} = 4/35$, while Worked example 15.3 showed $p_{\rm sdp} = 2$. The gap between the two bounds can be enormous.

## 15.7 From bounds to points: Gaussian randomization

### The question the bound does not answer

The slides pose it plainly: we have lower bounds, but "how do we compute good feasible points?" and "can we measure if our lower bound is suboptimal?". Relaxation by itself yields a number. But the SDP relaxation also yields an object, the optimal pair $(x, X)$, and the notes exploit "this additional output". The key observation is in Lemma 15.1: $X - xx^T \succeq 0$, so

$$
\Sigma = X - xx^T
$$

is a legitimate **covariance matrix**. Draw a random vector with mean $x$ and covariance $\Sigma$.

> **Theorem 15.7 (the relaxation solves the QCQP on average)**
>
> Let $(x, X)$ be feasible for the SDP relaxation and let $z \sim \mathcal{N}(x, X - xx^T)$. Then for every $i = 0, 1, \ldots, m$,
>
> $\displaystyle \mathbf{E}\big[z^TP_iz + q_i^Tz + r_i\big] = \operatorname{Tr}(P_iX) + q_i^Tx + r_i$.
>
> In particular $\mathbf{E}f_i(z) \le 0$ for $i \ge 1$, and $\mathbf{E}f_0(z)$ equals the relaxation objective at $(x, X)$.

**Proof.** The second moment of $z$ is $\mathbf{E}[zz^T] = \operatorname{Cov}(z) + \mathbf{E}z\,(\mathbf{E}z)^T = (X - xx^T) + xx^T = X$. By linearity of trace and expectation, $\mathbf{E}[z^TP_iz] = \mathbf{E}\operatorname{Tr}(P_izz^T) = \operatorname{Tr}(P_i\mathbf{E}[zz^T]) = \operatorname{Tr}(P_iX)$, and $\mathbf{E}[q_i^Tz] = q_i^Tx$. ∎

So the relaxed solution describes a whole distribution of candidate points, which solves the QCQP "on average", in the slides' phrase:

$$
\text{minimize } \mathbf{E}\big[f_0(z)\big] \quad \text{subject to } \mathbf{E}\big[f_i(z)\big] \le 0, \quad i = 1, \ldots, m,
$$

over Gaussian distributions. The practical recipe is: sample many $z$, keep the samples that are feasible, and report the best of them. The analogy is a scatter of darts aimed by the relaxation: on average they hit the target region, and some individual darts land inside it.

### Feasibility: where the average is not enough

The analogy breaks in an important way. An average satisfying a constraint says nothing about any single sample. If the problem has an equality constraint $f_i(z) = 0$ whose zero set has measure zero, a continuous random sample satisfies it with probability zero; the notes say the method "will certainly fail" in that case. The remedy is problem-specific: sometimes the samples can be mapped onto the feasible set. For $\pm 1$ constraints the map is obvious: round each coordinate to its sign. For partitioning, the notes' recipe is:

1. Solve the relaxation $\min\{\operatorname{Tr}(WX) : X \succeq 0,\ \operatorname{diag}X = \mathbf{1}\}$ to get $X$ (here $x = 0$, so $\Sigma = X$).
2. Draw $z^{(k)} \sim \mathcal{N}(0, X)$ for $k = 1, \ldots, K$.
3. Set $\hat x^{(k)} = \operatorname{sign}(z^{(k)})$, a feasible partition.
4. Keep the $\hat x^{(k)}$ with the smallest $\hat x^TW\hat x$.

For Boolean least squares one samples $z \sim \mathcal{N}(x, X - xx^T)$ and rounds in the same way. To sample, factor $\Sigma = LL^T$ (by Cholesky or an eigendecomposition, which also handles singular $\Sigma$) and set $z = x + Lg$ with $g \sim \mathcal{N}(0, I)$.

Rounding destroys Theorem 15.7: $\mathbf{E}f_0(\operatorname{sign} z)$ is no longer the relaxation value. Remarkably, when the Gaussian has mean zero and unit variances, as in partitioning and MAXCUT, we can still compute the expectation of the rounded point exactly. (For a nonzero mean, such as the $\mathcal{N}(x, X - xx^T)$ samples of Boolean least squares, the formula below does not apply; there the sign-rounded samples are simply evaluated numerically.)

### The arcsine law

> **Theorem 15.8 (arcsine law for sign rounding)**
>
> Let $X \succeq 0$ with $X_{ii} = 1$ for all $i$, let $z \sim \mathcal{N}(0, X)$ and $\hat x = \operatorname{sign}(z)$. Then for all $i, j$
>
> $\displaystyle \mathbf{P}(\hat x_i \ne \hat x_j) = \frac{\arccos X_{ij}}{\pi}, \qquad \mathbf{E}[\hat x_i\hat x_j] = \frac{2}{\pi}\arcsin X_{ij}$.

**Proof.** Factor $X = V^TV$ with unit columns $v_1, \ldots, v_n$ (possible because the diagonal is one), and take $g \sim \mathcal{N}(0, I)$. Then $z = V^Tg$ has covariance $V^TV = X$, so it has the required distribution, and $z_i = v_i^Tg$. Fix $i \ne j$ and let $\theta = \arccos(v_i^Tv_j) \in [0, \pi]$ be the angle between $v_i$ and $v_j$. Only the component $g'$ of $g$ in the plane spanned by $v_i$ and $v_j$ affects the signs of $v_i^Tg$ and $v_j^Tg$, and $g'$ is a standard Gaussian in that plane, so its direction is uniformly distributed on the circle. The signs differ exactly when the line through the origin perpendicular to $g'$ separates $v_i$ from $v_j$, which happens for directions $g'/\|g'\|$ in two opposite arcs, each of angle $\theta$. Their total probability is $2\theta/(2\pi) = \theta/\pi$. (Ties $v_i^Tg = 0$ have probability zero.) Therefore

$$
\mathbf{E}[\hat x_i\hat x_j] = 1\cdot\Big(1 - \frac{\theta}{\pi}\Big) + (-1)\cdot\frac{\theta}{\pi} = 1 - \frac{2}{\pi}\arccos X_{ij} = \frac{2}{\pi}\arcsin X_{ij},
$$

using $\arccos t = \tfrac{\pi}{2} - \arcsin t$. For $i = j$ both sides equal 1. ∎

Summing over pairs gives the slides' formula for the expected rounded objective:

$$
\mathbf{E}\big[\hat x^TW\hat x\big] = \frac{2}{\pi}\sum_{i,j}W_{ij}\arcsin X_{ij} = \frac2\pi\operatorname{Tr}\big(W\arcsin(X)\big),
$$

where $\arcsin(X)$ is applied entrywise.

> **Worked example 15.6: rounding the triangle**
>
> For the triangle of Worked example 15.2, $X^\star_{ij} = -\tfrac12$ for $i \ne j$. The angle between any two of the vectors $v_i$ is $\arccos(-\tfrac12) = 2\pi/3$, so each pair is separated with probability $\tfrac23$, and $\mathbf{E}[\hat x_i\hat x_j] = \tfrac2\pi\arcsin(-\tfrac12) = \tfrac2\pi\cdot(-\tfrac\pi6) = -\tfrac13$. The expected objective is $6\cdot(-\tfrac13) = -2$, which is $p^\star$.
>
> In fact every rounding is optimal here. The three vectors lie in a plane at $120°$ and sum to zero, so no line through the origin can have all three on one side; every random line puts one vector on one side and two on the other, which is an optimal two-against-one split. Expected value $-2$, worst value $-2$.
>
> A second check with an acute angle: if $X_{12} = \tfrac12$, then $\theta = \pi/3$, $\mathbf{P}(\hat x_1 \ne \hat x_2) = \tfrac13$ and $\mathbf{E}[\hat x_1\hat x_2] = 1 - \tfrac23 = \tfrac13 = \tfrac2\pi\cdot\tfrac\pi6$. The two formulas agree.

### Bounds on suboptimality: the $2/\pi$ theorem

Now consider the maximization form used for MAXCUT,

$$
\text{maximize } x^TWx \quad \text{subject to } x_i^2 = 1,
$$

with relaxation $p_{\rm sdp} = \max\{\operatorname{Tr}(WX) : X \succeq 0,\ \operatorname{diag}X = \mathbf{1}\} \ge p^\star$ (for a maximization the relaxation gives an upper bound). Let $X$ be optimal and round as above. Every rounded point is feasible, so its value is at most $p^\star$; hence so is the average:

$$
\frac2\pi\operatorname{Tr}\big(W\arcsin(X)\big) = \mathbf{E}\big[\hat x^TW\hat x\big] \le p^\star \le \operatorname{Tr}(WX) = p_{\rm sdp} .
$$

This is the slides' statement that the optimal value is "between $\tfrac2\pi\operatorname{Tr}(W\arcsin(X))$ and $\operatorname{Tr}(WX)$". Both ends are computable from the relaxation alone. When $W \succeq 0$ (as for the Laplacian in MAXCUT), the left end can be compared with the right end.

> **Theorem 15.9 (Nesterov's $\pi/2$ bound)**
>
> If $W \succeq 0$ and $X \succeq 0$ with unit diagonal, then $\operatorname{Tr}(W\arcsin(X)) \ge \operatorname{Tr}(WX)$. Consequently, for $\max\{x^TWx : x_i^2 = 1\}$ with $W \succeq 0$,
>
> $\displaystyle \frac2\pi\,p_{\rm sdp} \le p^\star \le p_{\rm sdp}$,
>
> and the expected value of a sign-rounded sample is at least $\tfrac2\pi \approx 0.637$ of the optimum.

**Proof.** The Taylor series $\arcsin t = t + \sum_{k\ge 1}c_kt^{2k+1}$ has coefficients $c_k = \frac{(2k)!}{4^k(k!)^2(2k+1)} > 0$ (for example $c_1 = \tfrac16$, $c_2 = \tfrac{3}{40}$), and it converges absolutely on $[-1, 1]$. Entrywise, $\arcsin(X) - X = \sum_{k\ge1}c_kX^{\circ(2k+1)}$, where $X^{\circ p}$ is the entrywise ($p$-th Hadamard) power. By the **Schur product theorem**, the entrywise product of two positive semidefinite matrices is positive semidefinite, so every $X^{\circ(2k+1)} \succeq 0$; a convergent sum of positive semidefinite matrices with positive weights is positive semidefinite (the cone is closed). So $\arcsin(X) - X \succeq 0$. The trace of the product of two positive semidefinite matrices is nonnegative, hence $\operatorname{Tr}(W(\arcsin X - X)) \ge 0$. Combining with the sandwich above, $p^\star \ge \tfrac2\pi\operatorname{Tr}(W\arcsin X) \ge \tfrac2\pi\operatorname{Tr}(WX) = \tfrac2\pi p_{\rm sdp}$. ∎

The notes attribute this to Nesterov (1998) via Ben-Tal and Nemirovski; it is a *hard* bound on the quality of the relaxation, valid for every positive semidefinite $W$. The assumption matters: for partitioning with an indefinite $W$ there is no such ratio, and indeed the optimal value can be zero or change sign, in which case a multiplicative guarantee is meaningless.

<!-- visual:i15-1 -->

The interactive figure i15-1 lets you see the arcsine law and the next section's constant at work. Two unit vectors $v_1, v_2$ are drawn with an adjustable angle $\theta$; each click draws random lines through the origin and colours those that separate the vectors. The running fraction of separating lines approaches $\theta/\pi$, the theoretical curve. The lower panel plots the ratio $\tfrac2\pi\arccos(t)/(1 - t)$ against $t = \cos\theta$ and marks its minimum. Try $\theta = 120°$ (the triangle), then move $\theta$ toward $133.6°$ and watch the ratio reach its lowest value.

## 15.8 Goemans–Williamson rounding for MAXCUT

### A baseline: random coordinates

Write MAXCUT with nonnegative weights $w_{ij} = w_{ji} \ge 0$ and no self-loops, $w_{ii} = 0$:

$$
\text{maximize } \tfrac14\sum_{i,j}w_{ij}(1 - x_ix_j) \quad \text{subject to } x_i^2 = 1,
$$

with relaxation

$$
p_{\rm sdp} = \max\Big\{\tfrac14\sum_{i,j}w_{ij}(1 - X_{ij}) : X \succeq 0,\ \operatorname{diag}X = \mathbf{1}\Big\} .
$$

(This is $\tfrac14\operatorname{Tr}(LX)$ for the Laplacian $L$, so it is the relaxation of Section 15.3 in the form of Section 15.2.) The slides first note what a naive method gives. Choose each $\hat x_i$ independently and uniformly from $\{-1, +1\}$. Then $\mathbf{E}[\hat x_i\hat x_j] = 0$ for $i \ne j$, so the expected cut is $\tfrac14\sum_{i \ne j}w_{ij} = \tfrac12\sum_{i<j}w_{ij}$, half the total weight. No cut can exceed the total weight, so random coordinates are "at least 50% optimal" in expectation.

### Random hyperplanes

Goemans and Williamson (1995) round the optimal relaxed matrix instead. Factor $X_{ij} = v_i^Tv_j$ with $\|v_i\| = 1$ (by Cholesky, as the slides say, or any factorization), draw a direction $Z$ uniformly on the unit sphere, and set

$$
\hat x_i = \operatorname{sign}(Z^Tv_i) .
$$

The hyperplane $\{u : Z^Tu = 0\}$ splits the vectors into two sides, and the sides define the cut. Drawing $Z$ uniformly on the sphere and drawing $g \sim \mathcal{N}(0, I)$ give the same signs (the Gaussian direction is uniform), so this is exactly the sign rounding of Section 15.7. By the arcsine law, an edge $\{i, j\}$ is cut with probability $\theta_{ij}/\pi$, where $\theta_{ij} = \arccos X_{ij}$, and

$$
\mathbf{E}\big[w_{ij}(1 - \hat x_i\hat x_j)\big] = 2w_{ij}\,\mathbf{P}(\hat x_i \ne \hat x_j) = 2w_{ij}\frac{\theta_{ij}}{\pi} = \frac2\pi w_{ij}\arccos X_{ij} .
$$

Summing, the expected weight of the random cut is $\frac{1}{2\pi}\sum_{i,j}w_{ij}\arccos X_{ij}$.

### The constant 0.878

The slides' "Fact" compares $\arccos t$ with $1 - t$, the quantity that appears in the relaxation.

> **Lemma 15.10 (the Goemans–Williamson constant)**
>
> Let $\alpha = \min_{0 < \theta \le \pi}\dfrac{2}{\pi}\cdot\dfrac{\theta}{1 - \cos\theta}$. Then $\alpha = 0.87856\ldots$, attained at $\theta^\star \approx 2.33112$ (about $133.56°$, $\cos\theta^\star \approx -0.68916$), and for every $t \in [-1, 1]$
>
> $\displaystyle \arccos t \ge \frac{\pi}{2}\,\alpha\,(1 - t)$.

**Proof.** For $t \in [-1, 1)$ put $\theta = \arccos t \in (0, \pi]$, so $t = \cos\theta$; by the definition of $\alpha$, $\theta \ge \tfrac\pi2\alpha(1 - \cos\theta)$, which is the inequality. At $t = 1$ both sides are zero. The function $h(\theta) = \theta/(1 - \cos\theta)$ tends to $+\infty$ as $\theta \to 0$ and equals $\pi/2$ at $\theta = \pi$, so its minimum on $(0, \pi]$ is attained. Setting $h'(\theta) = \frac{(1 - \cos\theta) - \theta\sin\theta}{(1 - \cos\theta)^2} = 0$ gives the equation $k(\theta) = 0$ with $k(\theta) = 1 - \cos\theta - \theta\sin\theta$. This equation has exactly one root in $(0, \pi]$: $k(0) = 0$ and $k'(\theta) = \sin\theta - \sin\theta - \theta\cos\theta = -\theta\cos\theta$, so $k$ decreases on $(0, \pi/2)$ (hence $k < 0$ there, and $k(\pi/2) = 1 - \pi/2 < 0$) and increases on $(\pi/2, \pi)$ up to $k(\pi) = 2 > 0$. The unique root is $\theta^\star = 2.331122\ldots$, with $h' < 0$ before it and $h' > 0$ after it, so it is the minimizer; evaluating, $\alpha = \tfrac2\pi h(\theta^\star) = 0.878567\ldots$. The value at $\theta = \pi$ is $\tfrac2\pi\cdot\tfrac\pi2 = 1 > \alpha$, so the endpoint is not the minimizer. ∎

> **Theorem 15.11 (Goemans–Williamson guarantee)**
>
> With $X$ optimal for the MAXCUT relaxation, the random-hyperplane cut satisfies
>
> $\displaystyle \mathbf{E}\big[\text{cut}(\hat x)\big] \ge \alpha\,p_{\rm sdp} \ge \alpha\,p^\star, \qquad \alpha \approx 0.8786$.
>
> Consequently $\alpha\,p_{\rm sdp} \le p^\star \le p_{\rm sdp}$.

**Proof.** Each $w_{ij} \ge 0$, so Lemma 15.10 can be applied term by term:

$$
\mathbf{E}\big[\text{cut}(\hat x)\big] = \frac14\sum_{i,j}\frac2\pi w_{ij}\arccos X_{ij} \ge \frac14\sum_{i,j}w_{ij}\,\alpha\,(1 - X_{ij}) = \alpha\,p_{\rm sdp} .
$$

The relaxation gives $p_{\rm sdp} \ge p^\star$. Every cut is at most $p^\star$, so the expectation is too, which gives $p^\star \ge \alpha p_{\rm sdp}$. ∎

The nonnegativity of the weights is used exactly once, to multiply the inequality of Lemma 15.10 by $w_{ij}$ without reversing it. Compare with Theorem 15.9: the Laplacian is positive semidefinite, so the $2/\pi \approx 0.637$ bound applies to MAXCUT too, but the edge-by-edge argument gives the much better $0.878$.

> **Worked example 15.7: the 5-cycle**
>
> Take the cycle on five nodes with unit weights (edges $\{1,2\}, \{2,3\}, \{3,4\}, \{4,5\}, \{5,1\}$). An odd cycle cannot be properly two-coloured, so at least one edge stays uncut, and $p^\star = 4$ (for instance $x = (1, -1, 1, -1, 1)$ leaves only $\{5, 1\}$ uncut).
>
> For the relaxation, place unit vectors in the plane at angles $0, \tfrac{4\pi}{5}, \tfrac{8\pi}{5}, \tfrac{12\pi}{5}, \tfrac{16\pi}{5}$, so that consecutive nodes are $144°$ apart and $X_{i,i+1} = \cos\tfrac{4\pi}{5} \approx -0.809017$. Each of the 5 edges contributes $\tfrac12(1 - X_{i,i+1})$ to the cut written as $\sum_{i<j}w_{ij}\tfrac12(1 - X_{ij})$, so the relaxation value of this configuration is
>
> $\displaystyle \tfrac52\big(1 - \cos\tfrac{4\pi}{5}\big) = \tfrac52(1.809017) = 4.522542$.
>
> This configuration is in fact optimal for the relaxation (Exercise 14 asks you to verify a dual certificate), so $p_{\rm sdp} = 4.522542$ and the ratio $p^\star/p_{\rm sdp} = 0.884458$ is just above $\alpha$. The rounding: each edge is cut with probability $(4\pi/5)/\pi = \tfrac45$, so the expected cut is $5\cdot\tfrac45 = 4 = p^\star$. The bound of Theorem 15.11 reads $4 \ge 0.878567\cdot 4.522542 = 3.973$: satisfied, with little room.

### From expectation to probability

A guarantee in expectation is only useful if a few samples achieve it. The slides say "draw a few samples, get at least that good with high probability". Here is one way to make that precise. Let $c$ be the cut of one sample; $c \le p^\star$ always and $\mathbf{E}c \ge \alpha p^\star$. The nonnegative variable $p^\star - c$ has mean at most $(1 - \alpha)p^\star$, so by Markov's inequality, for $\epsilon > 0$,

$$
\mathbf{P}\big(c < (\alpha - \epsilon)p^\star\big) = \mathbf{P}\big(p^\star - c > (1 - \alpha + \epsilon)p^\star\big) \le \frac{1 - \alpha}{1 - \alpha + \epsilon} .
$$

Each independent sample therefore succeeds with probability at least $\epsilon/(1 - \alpha + \epsilon)$, and the best of $K$ samples fails with probability at most $\big(\frac{1 - \alpha}{1 - \alpha + \epsilon}\big)^K$. Exercise 15 puts numbers to this.

> **Key idea: two jobs, one SDP**
>
> The semidefinite relaxation gives a bound ($p_{\rm sdp}$) and a covariance matrix ($X - xx^T$). Sampling from the Gaussian with that covariance gives points that satisfy the constraints on average; for $\pm 1$ problems, rounding to signs makes them feasible, and the arcsine law computes the expected value exactly. When the arcsine expectation can be compared with the relaxation value (positive semidefinite $W$; nonnegative cut weights) we get a provable approximation ratio: $2/\pi$ and $0.878$ respectively.

## 15.9 Numerical experiments: Boolean least squares and partitioning

The slides and notes report two experiments: Boolean least squares with $A \in \mathbb{R}^{150 \times 100}$, where the best randomized point came within 3.1% of the SDP bound after 20 samples and 2.6% after 1000 (versus 8.7% for the rounded least-squares point), and a partitioning instance with SDP bound $-1641$, where the best partition found had cost $-1392$ in the notes ($-1328$ on the slides, without the greedy step). At that size the optimum is unknown; all one can say is that it lies between the bound and the best point. We repeat both experiments on instances small enough to enumerate, so that we can also see where the true optimum sits inside the interval. The instances are our own; Section 15.12 and the verification script give the generating code.

### Boolean least squares, $m = 18$, $n = 12$

We draw $A \in \mathbb{R}^{18 \times 12}$ with independent standard normal entries, a transmitted sign vector $x_{\rm true}$, and $b = Ax_{\rm true} + 3\,\text{noise}$ (NumPy generator seed 1514). There are $2^{12} = 4096$ sign vectors, so we can list all of them. The results:

| quantity | value | ratio to SDP bound |
|---|---|---|
| unconstrained least squares $\min\|Ax - b\|_2^2$ | 23.8256 | 0.3248 |
| ball relaxation $p_{\rm ball}$ ($\|x\|_2^2 \le 12$) | 36.9267 | 0.5035 |
| SDP relaxation $p_{\rm sdp}$ | 73.3467 | 1 |
| true optimum $p^\star$ (enumeration) | 77.9088 | 1.0622 |
| rounded ball solution $\operatorname{sign}(x_{\rm ball})$ | 80.6843 | 1.1000 |
| best of 20 randomized samples | 77.9088 | 1.0622 |
| best of 1000 randomized samples | 77.9088 | 1.0622 |

Read the table from top to bottom. The three relaxations are nested as Section 15.6 predicts, and the SDP bound is far better than the other two. The heuristic baseline, rounding the ball solution, lands 10.0% above the SDP bound, roughly the 8.7% the slides report. Randomization (samples $z \sim \mathcal{N}(x, X - xx^T)$ from the optimal relaxed pair, rounded to signs) finds a point 6.22% above the bound already on its second draw, and 1000 draws do no better.

The enumeration tells us why: that point *is* the global optimum. Of the 1000 samples, 432 were optimal. So on this instance the randomized method is essentially perfect, and the entire remaining interval between 73.35 and 77.91 is the relaxation gap. Without enumeration we could not know this; we would only know that the optimum lies in $[73.35, 77.91]$, a 6.2% interval, which is already a strong statement about a 4096-point problem. Note also a detail of the detection problem: the optimal $x$ differs from the transmitted $x_{\rm true}$ in one symbol. At this noise level even the maximum-likelihood detector makes an error.

<!-- visual:f15-4 -->

Figure f15-4 shows the distribution of the 1000 sampled objective values, divided by the SDP bound, in the style of the course's histogram. On this small instance the 1000 samples fall on only four distinct sign vectors (an observation about this instance, not a general rule), with ratios $1.0622$ (432 samples), $1.1000$ (397), $1.3418$ (146) and $1.3670$ (25). Vertical lines mark the SDP bound at 1 and the rounded-ball heuristic at 1.1000. In the course's larger example the histogram is a continuous hump instead; here the instance is small enough that the hump breaks into bars.

### Partitioning, $n = 16$

For partitioning we take $n = 16$ and a symmetric $W$ with zero diagonal and independent integer entries $W_{ij} = W_{ji}$ uniform on $\{-5, \ldots, 5\}$ for $i < j$ (seed 1618). There are $2^{16} = 65\,536$ sign vectors (32 768 partitions). We compare the notes' heuristics.

- **Eigenvalue bound.** $n\lambda_{\min}(W) = -392.99$.
- **SDP bound.** $p_{\rm sdp} = -333.0945$.
- **Eigenvector heuristic** (notes, Section 5.2.1): take the eigenvector of the relaxed $X$ for its largest eigenvalue and round it to signs. Cost $-280$.
- **Greedy improvement** (notes, Section 5.2.3): while some coordinate $j$ has $c_j = \hat x_j(W\hat x)_j > 0$, flip the coordinate with the largest $c_j$. Flipping $\hat x_j$ changes the cost by exactly $-4\hat x_j(W\hat x)_j$ when $W_{jj} = 0$ (the terms $W_{ij}\hat x_i\hat x_j$ and $W_{ji}\hat x_j\hat x_i$ change sign for each $i \ne j$), so every flip strictly decreases the cost and the procedure stops after finitely many flips at a point that no single flip improves. Applied to the eigenvector point it makes one flip and reaches $-292$.
- **Randomized rounding**: $\hat x = \operatorname{sign}(z)$ with $z \sim \mathcal{N}(0, X)$. The best-so-far cost after $k$ samples is $-212$ ($k = 1$), $-276$ ($k = 2$), $-288$ ($k = 3$), $-292$ ($k = 10$) and $-296$ from $k = 18$ on. The mean over 1000 samples is $-259.68$, against the exact arcsine expectation $\tfrac2\pi\operatorname{Tr}(W\arcsin X) = -259.67$.
- **Randomized rounding plus greedy**: best $-288$ at $k = 1$, $-292$ at $k = 4$, $-296$ at $k = 5$; 349 of the 1000 greedy-polished samples are optimal, against 97 without polishing.
- **True optimum** by enumeration: $p^\star = -296$, attained by a single partition (two sign vectors, $\pm\hat x$).

So the certified interval is $[-333.09, -296]$, and the bottom of the interval belongs to the relaxation: the SDP is $12.5\%$ below the optimum in absolute terms, while randomization with greedy polishing reaches the optimum in five samples. The pattern of the course's experiment is reproduced: the eigenvector heuristic is decent, greedy polishing helps, randomization helps more, and the bound is never attained.

<!-- visual:f15-5 -->

Figure f15-5 has two panels. The left panel is the histogram of the 1000 sampled costs, with and without greedy polishing; the polished samples pile up against the optimum, while the raw samples spread up to $-76$. The right panel shows the best-so-far cost against the number of samples, as in the course's "objective progress" figure, with the SDP bound and the optimum drawn as horizontal lines. The curves are staircases: improvements are rare events, and most of the benefit comes in the first few dozen samples.

> **Warning: what the experiments do not show**
>
> Small instances are easy for randomization. With $n = 12$ or $16$ the relaxed covariance concentrates on a handful of sign patterns, and the optimum is likely to be among them. For $n$ in the hundreds the course reports that the best of 1000 samples was still 2.6% above the bound, and there is no way to tell how much of that is relaxation gap and how much is rounding loss. Nor do our experiments say anything about worst-case instances; Theorems 15.9 and 15.11 do.

## 15.10 Linearization and convex restriction

### The complementary approach

Relaxations enlarge the feasible set and give lower bounds. The notes' last technique does the opposite: it *shrinks* the feasible set to a convex subset, giving upper bounds and, more importantly, feasible points that can be improved step by step toward a local minimum. Start from a feasible point $x^{(0)}$, found by randomization or by a phase I method.

### Splitting a quadratic into convex minus convex

Take a nonconvex constraint $x^TPx + q^Tx + r \le 0$. Diagonalize $P = \sum_k \mu_ku_ku_k^T$ and separate the eigenvalues by sign:

$$
P = P_+ - P_-, \qquad P_+ = \sum_{\mu_k > 0}\mu_ku_ku_k^T \succeq 0, \qquad P_- = \sum_{\mu_k < 0}(-\mu_k)u_ku_k^T \succeq 0 .
$$

The constraint becomes

$$
x^TP_+x + q^Tx + r \le x^TP_-x,
$$

with a convex quadratic on each side. The left side is fine. The right side is the problem: a convex function on the "greater than" side gives a nonconvex set. But a convex function lies above each of its tangent planes. At $x^{(0)}$, the gradient of $x^TP_-x$ is $2P_-x^{(0)}$, so for every $x$

$$
x^TP_-x \ge x^{(0)T}P_-x^{(0)} + 2x^{(0)T}P_-\big(x - x^{(0)}\big) .
$$

(Proof: the difference is $(x - x^{(0)})^TP_-(x - x^{(0)}) \ge 0$.) Replacing the right side by its tangent gives the **linearized constraint**

$$
x^TP_+x + q^Tx + r \le x^{(0)T}P_-x^{(0)} + 2x^{(0)T}P_-\big(x - x^{(0)}\big),
$$

which is a convex quadratic inequality. Any $x$ that satisfies it satisfies the original constraint, because the tangent is below $x^TP_-x$. So the feasible set of the new problem is a convex subset of the original feasible set: a **convex restriction**. And $x^{(0)}$ itself is still feasible, because the tangent is exact at its point of contact.

### Iterating: the convex-concave procedure

Linearize every nonconvex constraint around $x^{(k)}$ (and the objective in the same way if it is nonconvex), solve the resulting convex QCQP, and call its solution $x^{(k+1)}$.

> **Proposition 15.12 (monotone improvement)**
>
> If $x^{(k)}$ is feasible for the original problem, then $x^{(k+1)}$ is feasible for the original problem and $f_0(x^{(k+1)}) \le f_0(x^{(k)})$ (for a convex objective).

**Proof.** $x^{(k+1)}$ satisfies the linearized constraints, which imply the original ones, so it is feasible. The point $x^{(k)}$ satisfies the linearized constraints too (tangency), so it was a candidate in the convex problem; the optimum $x^{(k+1)}$ can only be at least as good. ∎

The notes remark that this idea "has been discovered and rediscovered several times" and is sometimes called the **convex-concave procedure**; Chapter 14 develops it as part of sequential convex programming. The values $f_0(x^{(k)})$ form a nonincreasing sequence bounded below (if $p^\star > -\infty$), so the objective values converge. The limit is in general a local, not a global, optimal value, and the iteration is only a descent method: convergence of the values does not by itself say that the iterates converge or that the limit is a global (or even a strict local) minimizer.

The notes also give the procedure's blind spot: "it doesn't work for Boolean problems, since the only convex subsets of the feasible set are singletons". On $\{-1, 1\}^n$ a convex restriction around $x^{(0)}$ can contain only $x^{(0)}$, so the iteration never moves. Randomization and convex restriction thus complement each other: one for discrete constraints, one for continuous nonconvex ones.

> **Worked example 15.8: staying outside a disk**
>
> Minimize $\|x - a\|_2^2$ with $a = (0.2, 0)$, subject to $\|x\|_2^2 \ge 1$: get as close as possible to $a$ while staying outside the unit disk. Written as $1 - x^Tx \le 0$, the constraint has $P = -I$, so $P_+ = 0$ and $P_- = I$, and the constraint is $1 \le x^Tx$. The answer is clear geometrically: $x^\star = (1, 0)$, with $f_0 = 0.8^2 = 0.64$.
>
> Linearizing $x^Tx$ at $x^{(k)}$ gives $1 \le \|x^{(k)}\|^2 + 2x^{(k)T}(x - x^{(k)}) = 2x^{(k)T}x - \|x^{(k)}\|^2$, that is, the half-plane
>
> $\displaystyle x^{(k)T}x \ge c_k = \tfrac12\big(1 + \|x^{(k)}\|^2\big)$.
>
> The convex subproblem is to project $a$ onto this half-plane: $x^{(k+1)} = a$ if $x^{(k)T}a \ge c_k$, and otherwise $x^{(k+1)} = a + \frac{c_k - x^{(k)T}a}{\|x^{(k)}\|^2}\,x^{(k)}$.
>
> Start at $x^{(0)} = (0, 1)$, feasible with $f_0 = 0.04 + 1 = 1.04$. Step 1: $c_0 = 1$, $x^{(0)T}a = 0$, so $x^{(1)} = (0.2, 0) + 1\cdot(0, 1) = (0.2, 1)$, with $f_0 = 1$. Step 2: $\|x^{(1)}\|^2 = 1.04$, $c_1 = 1.02$, $x^{(1)T}a = 0.04$, the multiplier is $(1.02 - 0.04)/1.04 = 0.942308$, so $x^{(2)} = (0.2, 0) + 0.942308\,(0.2, 1) = (0.388462, 0.942308)$, with $f_0 = 0.188462^2 + 0.942308^2 = 0.923462$. Each iterate is feasible ($\|x^{(2)}\|^2 = 1.038846 \ge 1$) and the objective decreases: $1.04, 1, 0.923462, 0.853694, \ldots$; after 12 steps it is $0.645738$, approaching $0.64$. The iterates slide around the disk toward $(1, 0)$, slowly, because each half-plane is a conservative inner approximation.

<!-- visual:i15-2 -->

Interactive i15-2 runs this example. Drag the target $a$ and the starting point $x^{(0)}$, then press Step: the figure draws the current half-plane restriction, the projection of $a$ onto it, and the trail of iterates. Notice that every half-plane lies entirely outside the disk, and that starting from $(-1, 0.01)$ with $a = (0.2, 0)$ the iteration still reaches the global minimizer, while starting exactly at $(-1, 0)$ it never moves: $(-1, 0)$ is a stationary point of the procedure (the half-plane's projection of $a$ is $(-1, 0)$ itself), and a stationary point is all the procedure promises.

## 15.11 Semidefinite lifts, nuclear norms and near-optimal estimators

The exercise section of EE364b on semidefinite relaxations contains three problems that extend the chapter's ideas: a semidefinite representation of the nuclear norm, a general theory of approximating sets by semidefinite lifts with randomization, and an application to linear estimation. We develop the main results here; Exercises 17 to 19 complete the details.

### A semidefinite representation of the nuclear norm

The **nuclear norm** of $A \in \mathbb{R}^{m \times n}$ is the sum of its singular values, $\|A\|_\ast = \sum_i\sigma_i(A)$. It is the convex surrogate for rank used in Chapter 13, and the problem (adapted from Exercise 15.1 of the course) is to write it as an SDP. The hint is the symmetric matrix

$$
S(A) = \begin{bmatrix} 0 & A\\ A^T & 0\end{bmatrix} \in \mathbf{S}^{m+n} .
$$

If $A = \sum_{k=1}^r\sigma_ku_kv_k^T$ is a singular value decomposition, then $S(A)\begin{bmatrix} u_k\\ \pm v_k\end{bmatrix} = \begin{bmatrix} \pm Av_k\\ A^Tu_k\end{bmatrix} = \pm\sigma_k\begin{bmatrix} u_k\\ \pm v_k\end{bmatrix}$, using $Av_k = \sigma_ku_k$ and $A^Tu_k = \sigma_kv_k$. So the eigenvalues of $S(A)$ are $\pm\sigma_1, \ldots, \pm\sigma_r$ and zeros, and the sum of its *positive* eigenvalues is $\|A\|_\ast$.

> **Proposition 15.13 (nuclear norm as an SDP)**
>
> $\displaystyle \|A\|_\ast = \min\Big\{\operatorname{Tr}(X) : X \in \mathbf{S}^{m+n},\ X \succeq 0,\ X - S(A) \succeq 0\Big\}$.
>
> In the form requested by the exercise, $C = I_{m+n}$ and $\operatorname{Lin}(A, X) = X - S(A)$. The minimum is attained at $X = S(A)_+$, the positive part of $S(A)$.

**Proof.** Let $S = S(A) = \sum_k s_kw_kw_k^T$ with orthonormal eigenvectors $w_k$, and $S_+ = \sum_{s_k > 0}s_kw_kw_k^T$. *Feasibility:* $S_+ \succeq 0$, and $S_+ - S = \sum_{s_k < 0}(-s_k)w_kw_k^T \succeq 0$; its trace is $\sum_{s_k>0}s_k = \|A\|_\ast$. *Lower bound:* for any feasible $X$, since the $w_k$ form an orthonormal basis,

$$
\operatorname{Tr}X = \sum_k w_k^TXw_k \ge \sum_{s_k > 0}w_k^TXw_k \ge \sum_{s_k > 0}w_k^TSw_k = \sum_{s_k > 0}s_k = \|A\|_\ast .
$$

The first inequality drops terms that are $\ge 0$ because $X \succeq 0$; the second uses $X - S \succeq 0$. ∎

A second, more common form follows. Writing the optimal $2S_+$ in blocks gives $\begin{bmatrix} W_1 & A\\ A^T & W_2\end{bmatrix}$ with $W_1 = (AA^T)^{1/2}$ and $W_2 = (A^TA)^{1/2}$, and one can show (Exercise 17) that

$$
\|A\|_\ast = \min\Big\{\tfrac12\big(\operatorname{Tr}W_1 + \operatorname{Tr}W_2\big) : \begin{bmatrix} W_1 & A\\ A^T & W_2\end{bmatrix} \succeq 0\Big\} .
$$

> **Worked example 15.9: the nuclear norm of a shear**
>
> Let $A = \begin{bmatrix} 1 & 1\\ 0 & 1\end{bmatrix}$. Then $A^TA = \begin{bmatrix} 1 & 1\\ 1 & 2\end{bmatrix}$ has eigenvalues $\frac{3 \pm \sqrt5}{2}$, so the singular values are their square roots, $\frac{\sqrt5 \pm 1}{2} \approx 1.618034$ and $0.618034$ (the golden ratio and its reciprocal), and $\|A\|_\ast = \sqrt5 \approx 2.236068$.
>
> The SDP certificate: $(AA^T)^{1/2} = \frac{1}{\sqrt5}\begin{bmatrix} 3 & 1\\ 1 & 2\end{bmatrix}$ and $(A^TA)^{1/2} = \frac{1}{\sqrt5}\begin{bmatrix} 2 & 1\\ 1 & 3\end{bmatrix}$. Check the first: $\frac15\begin{bmatrix} 3 & 1\\ 1 & 2\end{bmatrix}^2 = \frac15\begin{bmatrix} 10 & 5\\ 5 & 5\end{bmatrix} = \begin{bmatrix} 2 & 1\\ 1 & 1\end{bmatrix} = AA^T$. The optimal $X = S(A)_+$ is half of $\begin{bmatrix} W_1 & A\\ A^T & W_2\end{bmatrix}$; its diagonal is $(0.670820, 0.447214, 0.447214, 0.670820)$ and its trace is $\frac12\cdot\frac{5 + 5}{\sqrt5} = \sqrt5$, matching the singular values.

### Semidefinite lifts of a set

The relaxations of this chapter replace a set of vectors $\mathcal{X} \subset \mathbb{R}^n$ by a set of matrices. Exercise 15.2 of the course makes this into a general definition. The **semidefinite hull** of $\mathcal{X}$ is

$$
\operatorname{SHull}(\mathcal{X}) = \operatorname{conv}\{xx^T : x \in \mathcal{X}\},
$$

and a **semidefinite lift** of $\mathcal{X}$ is a compact convex set $\mathcal{X}_+ \subset \mathbf{S}^n_+$ with nonempty relative interior that contains $\operatorname{SHull}(\mathcal{X})$. Since a linear function has the same supremum over a set and over its convex hull, for every $C \in \mathbf{S}^n$

$$
\sup_{x \in \mathcal{X}}x^TCx = \sup_{X \in \operatorname{SHull}(\mathcal{X})}\operatorname{Tr}(CX) \le \sup_{X \in \mathcal{X}_+}\operatorname{Tr}(CX) .
$$

The exercise says that $\mathcal{X}_+$ **approximates** $\mathcal{X}$ over a family $\mathcal{C}$ of matrices if two things hold. First, a constant $\nu < \infty$ controls the overestimate: $\sup_{X \in \mathcal{X}_+}\operatorname{Tr}(CX) \le \nu\sup_{x \in \mathcal{X}}x^TCx$ for all $C \in \mathcal{C}$. Second, Gaussian samples land near $\mathcal{X}$: for $X \in \mathcal{X}_+$ and $Z \sim \mathcal{N}(0, X)$, $\mathbf{P}(ZZ^T \notin t\cdot\mathcal{X}_+) \le Ke^{-ct}$ for constants $K, c > 0$ and all $t \ge 0$. This is the abstract form of everything in Sections 15.3 to 15.8: a lift that is not too loose, plus a sampling distribution that does not stray far.

The examples:

- **The sphere.** For $\mathcal{X} = \{x : \|x\|_2 = 1\}$, the lift $\mathcal{X}_+ = \{X \succeq 0 : \operatorname{Tr}X = 1\}$ is exactly $\operatorname{SHull}(\mathcal{X})$ (an eigendecomposition $X = \sum\lambda_ku_ku_k^T$ with $\lambda_k \ge 0$, $\sum\lambda_k = 1$ writes $X$ as a convex combination of $u_ku_k^T$), and $\sup_{X \in \mathcal{X}_+}\operatorname{Tr}(CX) = \lambda_{\max}(C) = \sup_{\|x\| = 1}x^TCx$. So $\nu = 1$ for every $C$: this is the single-constraint perfect duality of Section 15.5 in another guise.
- **Ellipse-like sets.** $\mathcal{X} = \{x : x^TS_kx \le 1,\ k = 1, \ldots, m\}$ with $S_k \succeq 0$ and $\sum_kS_k \succ 0$, lifted to $\mathcal{X}_+ = \{X \succeq 0 : \operatorname{Tr}(S_kX) \le 1\}$. This lift is compact, convex and has nonempty interior, and Gaussian samples satisfy the concentration condition with $K$ proportional to $m$ and $c = \tfrac13$ (Exercise 18).
- **The box.** $\{x : \|x\|_\infty \le 1\}$ is ellipse-like with $S_k = e_ke_k^T$, and $\mathcal{X}_+ = \{X \succeq 0 : X_{kk} \le 1\}$. For $C \succeq 0$, the supremum of the convex function $x^TCx$ over the box is attained at a vertex, a sign vector, so $\sup_{\mathcal{X}}x^TCx$ is the maximization of Theorem 15.9, and the relaxation over $\mathcal{X}_+$ has the same value as the elliptope relaxation (raising a diagonal entry to 1 does not decrease $\operatorname{Tr}(CX)$ for $C \succeq 0$; Exercise 19). Nesterov's theorem gives $\nu = \pi/2$.

### Near-optimal linear estimators

Exercise 15.3 of the course applies lifts to estimation. We observe $y = Ax + \xi$ with $A \in \mathbb{R}^{d \times n}$ known ($d$ measurements; the course writes $m$, which we keep for the number of ellipse constraints), unknown $x \in \mathcal{X}$, and noise $\xi \sim \mathcal{N}(0, Q)$, and we estimate $x$ by $Hy$ for a matrix $H \in \mathbb{R}^{n \times d}$. The worst-case risk of $H$ is $\sup_{x \in \mathcal{X}}\mathbf{E}\|H(Ax + \xi) - x\|_2^2$. Expanding, with $\mathbf{E}\xi = 0$,

$$
\mathbf{E}\|(HA - I)x + H\xi\|_2^2 = \|(HA - I)x\|_2^2 + \mathbf{E}\|H\xi\|_2^2 = x^T(HA - I)^T(HA - I)x + \operatorname{Tr}(HQH^T),
$$

because the cross term $2x^T(HA - I)^TH\,\mathbf{E}\xi$ vanishes and $\mathbf{E}\,\xi^TH^TH\xi = \operatorname{Tr}(H^TH\,\mathbf{E}\xi\xi^T) = \operatorname{Tr}(HQH^T)$. The first term is a quadratic form in $x$, bias squared; the second is the variance. The worst case over $\mathcal{X}$ of a quadratic form is exactly what a semidefinite lift bounds:

$$
\operatorname{Risk}(H) \le \sup_{X \in \mathcal{X}_+}\operatorname{Tr}\big((HA - I)^T(HA - I)X\big) + \operatorname{Tr}(HQH^T) =: B(H) \le \nu\,\operatorname{Risk}(H)
$$

when $\nu \ge 1$ is the approximation constant over positive semidefinite $C$. $B(H)$ is a convex function of $H$ (a supremum of convex quadratics in $H$, plus a convex quadratic). Minimizing it gives an $H^\star$ whose true risk satisfies $\operatorname{Risk}(H^\star) \le B(H^\star) \le B(H_{\rm opt}) \le \nu\operatorname{Risk}(H_{\rm opt})$, where $H_{\rm opt}$ is the best linear estimator: the minimizer of the bound is within the factor $\nu$ of optimal. For an ellipse-like lift, dualizing the inner supremum (strong duality holds because $\mathcal{X}_+$ has interior points) turns the problem into one SDP:

$$
\begin{aligned}
\text{minimize}\quad & \sum_k\mu_k + \operatorname{Tr}(HQH^T)\\
\text{subject to}\quad & \begin{bmatrix} \sum_k\mu_kS_k & (HA - I)^T\\ HA - I & I\end{bmatrix} \succeq 0, \qquad \mu \succeq 0,
\end{aligned}
$$

in the variables $H$ and $\mu \in \mathbb{R}^m$. The matrix inequality is, by a Schur complement, $\sum_k\mu_kS_k \succeq (HA - I)^T(HA - I)$, and the dual of $\sup\{\operatorname{Tr}(CX) : X \succeq 0,\ \operatorname{Tr}(S_kX) \le 1\}$ is $\min\{\sum\mu_k : \mu \succeq 0,\ \sum\mu_kS_k \succeq C\}$.

Two limits explain the formula. If $\mathcal{X} = \mathbb{R}^n$, the bias term is unbounded unless $HA = I$, and minimizing the variance subject to $HA = I$ gives the generalized least-squares estimator $H = (A^TQ^{-1}A)^{-1}A^TQ^{-1}$ (for $Q \succ 0$ and $A$ of full column rank; Exercise 19). If $\mathcal{X}$ is bounded, it pays to accept bias in exchange for less variance.

> **Worked example 15.10: shrinking a scalar estimate**
>
> Let $n = d = 1$, $y = ax + \xi$ with $a = 2$, $\xi \sim \mathcal{N}(0, 1)$, and $x \in \mathcal{X} = [-1, 1]$. A linear estimator is $\hat x = hy$, with risk $(ha - 1)^2x^2 + h^2$, largest at $x^2 = 1$: $\operatorname{Risk}(h) = (2h - 1)^2 + h^2$. (Here $\mathcal{X}_+ = [0, 1] = \operatorname{SHull}(\mathcal{X})$, so $\nu = 1$ and the bound is exact.) Setting the derivative $4(2h - 1) + 2h = 10h - 4$ to zero gives $h^\star = 0.4$ and $\operatorname{Risk}(h^\star) = 0.04 + 0.16 = 0.2$. The unbiased estimator $h = 1/a = 0.5$ has risk $0 + 0.25 = 0.25$. In general $h^\star = a/(a^2 + \sigma^2)$ with risk $\sigma^2/(a^2 + \sigma^2)$: shrinking toward zero, the classic bias-variance trade-off, is what the worst-case formulation recommends when the signal is known to be bounded.

## 15.12 Exercises

The experiments of Section 15.9 can be reproduced with NumPy's default generator. For Boolean least squares, seed 1514: draw $A$ as an $18 \times 12$ standard normal array, then $x_{\rm true}$ as the signs of 12 standard normals, then 18 standard normals $e$, and set $b = Ax_{\rm true} + 3e$. For partitioning, seed 1618: draw a $16 \times 16$ array $R$ of integers uniform on $\{-5, \ldots, 5\}$ and let $W$ be its strict upper triangle plus the transpose of that triangle. The $1000$ Gaussian samples use separate generators (seed 15 for Boolean least squares, seed 16 for partitioning), drawing $g \sim \mathcal{N}(0, I)$ one sample at a time and factoring the covariance by an eigendecomposition with negative round-off eigenvalues clipped to zero, exactly as in the verification script; the sample-based counts (432, 397, 146, 25; 349 and 97) depend on these choices, while the enumerated optima and the SDP bounds do not.

1. **(Concept)** Which of these are nonconvex QCQPs? Give the offending matrix in each nonconvex case. (a) minimize $x_1^2 + x_2^2$ subject to $x_1x_2 \ge 1$. (b) minimize $x^T\begin{bmatrix} 2 & 1\\ 1 & 2\end{bmatrix}x$ subject to $\|x\|_2^2 \le 1$. (c) minimize $-\|x\|_2^2$ subject to $\|x\|_2^2 \le 1$. (d) minimize $\mathbf{1}^Tx$ subject to $x_i^2 = x_i$ for all $i$. (e) minimize $x^T\begin{bmatrix} 1 & 2\\ 2 & 1\end{bmatrix}x + x_1$ with no constraints.
2. **(Computation)** A graph on nodes 1 to 4 has edge weights $a_{12} = 1$, $a_{23} = 2$, $a_{34} = 1$, $a_{41} = 3$, $a_{13} = 1$. (a) Write the Laplacian $L$. (b) List the weights of all 7 nontrivial cuts and find the maximum cut. (c) Check that $x^TLx = 4\,\text{cut}(x)$ for the optimal sign vector.
3. **(Computation)** Rewrite "minimize $x^4 - 3xy + y^2z$ subject to $x^2 + y^2 + z^2 \le 4$" as a QCQP in the variables $(x, y, z, u, v)$ using $u = x^2$ and $v = y^2$. Give the matrix $P_0$ of the new objective and its eigenvalues.
4. **(Computation and proof)** Let $W = \mathbf{1}\mathbf{1}^T - I \in \mathbf{S}^n$ (partitioning of the complete graph). (a) Find $p^\star$ for $n$ even and for $n$ odd. (b) Show that $p_{\rm sdp} = -n$ for every $n \ge 2$ by exhibiting an optimal $X$ and a dual certificate. (c) For which $n$ is the relaxation tight?
5. **(Computation)** For $W = \begin{bmatrix} 0 & 2 & -1 & 3\\ 2 & 0 & 1 & -2\\ -1 & 1 & 0 & 4\\ 3 & -2 & 4 & 0\end{bmatrix}$: (a) find $p^\star$ by enumerating the 8 partitions; (b) compute the eigenvalue bound $n\lambda_{\min}(W)$ given $\lambda_{\min}(W) = -6.739444$; (c) prove that $p_{\rm sdp} = p^\star$ with a dual certificate.
6. **(Proof)** Derive the Lagrange dual of "maximize $-\mathbf{1}^T\nu$ subject to $W + \operatorname{diag}(\nu) \succeq 0$" and show that it is the partitioning relaxation $\min\{\operatorname{Tr}(WX) : X \succeq 0,\ \operatorname{diag}X = \mathbf{1}\}$.
7. **(Computation)** Minimize $x_1^2 - 3x_2^2 + 4x_2$ subject to $\|x\|_2^2 \le 4$. Solve the primal by hand, compute the dual function, and verify perfect duality with the certificate of Section 15.5.
8. **(Concept)** True or false? Justify. (a) If the SDP relaxation has an optimal solution with $X = xx^T$, then $x$ is globally optimal. (b) The Lagrangian relaxation can give a strictly better lower bound than the SDP relaxation. (c) A Gaussian sample $z \sim \mathcal{N}(x, X - xx^T)$ is feasible with probability at least $\tfrac12$. (d) The distribution of $\operatorname{sign}(z)$, $z \sim \mathcal{N}(0, \Sigma)$, depends only on the correlations $\Sigma_{ij}/\sqrt{\Sigma_{ii}\Sigma_{jj}}$. (e) The convex-concave procedure can improve a feasible point of a Boolean problem.
9. **(Computation)** Let $x = (0.5, 0)$ and $X = \begin{bmatrix} 1 & 0.2\\ 0.2 & 1\end{bmatrix}$. (a) Check that $X - xx^T \succeq 0$. (b) For $z \sim \mathcal{N}(x, X - xx^T)$ compute $\mathbf{E}f(z)$ for $f(z) = z_1^2 - z_2^2 + z_1z_2 + 2z_1 - 1$ and $\mathbf{E}g(z)$ for $g(z) = \|z\|_2^2 - 2$. (c) The probability that $g(z) \le 0$ is about 0.633 (numerical integration). Why is it not 1, although $\mathbf{E}g(z) \le 0$? What is the probability that $g(z) = 0$?
10. **(Proof)** Show that the ball relaxation of Boolean least squares, $\min\{\|Ax - b\|_2^2 : \|x\|_2^2 \le n\}$, equals the Lagrangian relaxation restricted to equal multipliers $\nu = s\mathbf{1}$ with $s \ge 0$, and deduce $p_{\rm ball} \le p_{\rm sdp}$.
11. **(Computation)** For $X_{12} \in \{0,\ 1/\sqrt2,\ -\tfrac12,\ \cos(4\pi/5)\}$ compute $\mathbf{P}(\hat x_1 \ne \hat x_2)$, $\mathbf{E}[\hat x_1\hat x_2]$ and the Goemans–Williamson ratio $\tfrac2\pi\arccos(X_{12})/(1 - X_{12})$.
12. **(Proof)** (a) Prove the Schur product theorem: if $A, B \succeq 0$ then $A \circ B \succeq 0$. (b) Verify the first three coefficients $c_1, c_2, c_3$ of $\arcsin t - t = \sum_k c_kt^{2k+1}$ and explain why the series of matrices in the proof of Theorem 15.9 converges.
13. **(Computation)** MAXCUT on the triangle with unit weights: find $p^\star$, the relaxation value $p_{\rm sdp}$ with an optimal $X$ and a dual certificate, the ratio $p^\star/p_{\rm sdp}$, and the expected Goemans–Williamson cut.
14. **(Computation)** Prove that the planar configuration of Worked example 15.7 is optimal for the MAXCUT relaxation of the 5-cycle, using the dual problem $\min\{\tfrac14\mathbf{1}^T\nu : \operatorname{diag}(\nu) - L \succeq 0\}$. The eigenvalues of the cycle Laplacian are $2 - 2\cos(2\pi k/5)$, $k = 0, \ldots, 4$.
15. **(Application)** Using the Markov argument of Section 15.8, how many independent Goemans–Williamson samples guarantee, with probability at least $0.999$, a cut of weight at least $(\alpha - \epsilon)p^\star$, for $\epsilon = 0.05$ and for $\epsilon = 0.01$?
16. **(Computation)** Consider the constraint $x^TPx \le 1$ with $P = \begin{bmatrix} 1 & 2\\ 2 & 1\end{bmatrix}$. (a) Split $P = P_+ - P_-$ and verify $x^TPx = \tfrac32(x_1 + x_2)^2 - \tfrac12(x_1 - x_2)^2$. (b) Write the convex restriction at $x^{(0)} = (1, 0)$. (c) Show that $(1, -0.5)$ satisfies the restriction and that $(-1, 0)$ satisfies the original constraint but not the restriction.
17. **(Proof and computation)** (Adapted from Exercise 15.1.) (a) Prove that $\|A\|_\ast = \min\{\tfrac12(\operatorname{Tr}W_1 + \operatorname{Tr}W_2) : \begin{bmatrix} W_1 & A\\ A^T & W_2\end{bmatrix} \succeq 0\}$. (b) For $A = \begin{bmatrix} 3 & 0\\ 4 & 5\end{bmatrix}$ compute $\|A\|_\ast$ and the optimal $W_1$, $W_2$.
18. **(Proof)** (Adapted from Exercise 15.2.) Let $\mathcal{X} = \{x : x^TS_kx \le 1,\ k = 1, \ldots, m\}$ with $S_k \succeq 0$ and $\sum_kS_k \succ 0$, and $\mathcal{X}_+ = \{X \succeq 0 : \operatorname{Tr}(S_kX) \le 1\}$. (a) Show that $\mathcal{X}_+$ is compact, convex, has nonempty interior and contains $\operatorname{SHull}(\mathcal{X})$. (b) Using the standard bound $\mathbf{P}(\|BG\|_2^2 \ge \operatorname{Tr}(B^TB)(1 + 2\sqrt t + 2t)) \le e^{-t}$ for $G \sim \mathcal{N}(0, I)$, show that for $X \in \mathcal{X}_+$ and $Z \sim \mathcal{N}(0, X)$, $\mathbf{P}(\exists k : Z^TS_kZ > \operatorname{Tr}(S_kX)(1 + s)) \le me^{1/3}e^{-s/3}$ for all $s \ge 0$. (c) Deduce $\mathbf{P}(ZZ^T \notin t\,\mathcal{X}_+) \le me^{2/3}e^{-t/3}$.
19. **(Application)** (Adapted from Exercise 15.3.) (a) For the box $\mathcal{X} = \{x : \|x\|_\infty \le 1\}$ write the ellipse-like form, the lift $\mathcal{X}_+$, and show $\nu = \pi/2$ over positive semidefinite $C$. (b) Show that for $\mathcal{X} = \mathbb{R}^n$, $Q \succ 0$ and $A$ of full column rank, the best linear estimator is $H = (A^TQ^{-1}A)^{-1}A^TQ^{-1}$. (c) For the scalar model $y = ax + \xi$, $|x| \le 1$, $\xi \sim \mathcal{N}(0, \sigma^2)$, find the optimal $h$ and its risk for $a = 1$, $\sigma^2 = 0.5$, and compare with the unbiased estimator.

### Solutions

> **Solution 15.1**
>
> (a) Nonconvex. The constraint is $1 - x_1x_2 \le 0$, whose matrix $-\tfrac12\begin{bmatrix} 0 & 1\\ 1 & 0\end{bmatrix}$ has eigenvalues $\pm\tfrac12$. The feasible set is the union of two convex regions (the branches $x_1, x_2 > 0$ and $x_1, x_2 < 0$), which is not convex: $(1,1)$ and $(-1,-1)$ are feasible but their midpoint $0$ is not.
>
> (b) Convex: $\begin{bmatrix} 2 & 1\\ 1 & 2\end{bmatrix}$ has eigenvalues 3 and 1, and the constraint matrix $I$ is positive definite.
>
> (c) Nonconvex: the objective matrix is $-I$. (Minimizing a concave function over a ball: the minimum $-1$ is attained everywhere on the sphere.)
>
> (d) Nonconvex: each equality $x_i^2 - x_i = 0$ contains the inequality $x_i - x_i^2 \le 0$ with matrix $-e_ie_i^T$.
>
> (e) Nonconvex: $\begin{bmatrix} 1 & 2\\ 2 & 1\end{bmatrix}$ has eigenvalues 3 and $-1$; the problem is unbounded below (along $x = s(1, -1)$ the objective is $-2s^2 + s \to -\infty$).

> **Solution 15.2**
>
> (a) Degrees: $d_1 = 1 + 3 + 1 = 5$, $d_2 = 1 + 2 = 3$, $d_3 = 2 + 1 + 1 = 4$, $d_4 = 1 + 3 = 4$. So
>
> $\displaystyle L = \begin{bmatrix} 5 & -1 & -1 & -3\\ -1 & 3 & -2 & 0\\ -1 & -2 & 4 & -1\\ -3 & 0 & -1 & 4\end{bmatrix}$.
>
> (b) Put node 1 on the first side. $\{1\}|\{2,3,4\}$: $1 + 1 + 3 = 5$. $\{1,2\}|\{3,4\}$: $a_{23} + a_{13} + a_{41} = 2 + 1 + 3 = 6$. $\{1,3\}|\{2,4\}$: $a_{12} + a_{23} + a_{34} + a_{41} = 1 + 2 + 1 + 3 = 7$. $\{1,4\}|\{2,3\}$: $a_{12} + a_{13} + a_{34} = 3$. $\{1,2,3\}|\{4\}$: $a_{34} + a_{41} = 4$. $\{1,2,4\}|\{3\}$: $a_{23} + a_{13} + a_{34} = 4$. $\{1,3,4\}|\{2\}$: $a_{12} + a_{23} = 3$. The maximum cut is 7, separating $\{1, 3\}$ from $\{2, 4\}$.
>
> (c) For $x = (1, -1, 1, -1)$: $Lx = (5 + 1 - 1 + 3,\ -1 - 3 - 2 + 0,\ -1 + 2 + 4 + 1,\ -3 + 0 - 1 - 4) = (8, -6, 6, -8)$ and $x^TLx = 8 + 6 + 6 + 8 = 28 = 4 \cdot 7$.

> **Solution 15.3**
>
> With $u = x^2$, $x^4 = u^2$; with $v = y^2$, $y^2z = vz$. The QCQP is: minimize $u^2 - 3xy + vz$ subject to $x^2 + y^2 + z^2 - 4 \le 0$, $u - x^2 = 0$, $v - y^2 = 0$. In the variable $w = (x, y, z, u, v)$ the objective is $w^TP_0w$ with $(P_0)_{uu} = 1$, $(P_0)_{xy} = (P_0)_{yx} = -\tfrac32$, $(P_0)_{zv} = (P_0)_{vz} = \tfrac12$ and all other entries zero. $P_0$ is block diagonal (after reordering) with blocks $\begin{bmatrix} 0 & -\tfrac32\\ -\tfrac32 & 0\end{bmatrix}$, $\begin{bmatrix} 0 & \tfrac12\\ \tfrac12 & 0\end{bmatrix}$ and $[1]$, so its eigenvalues are $\pm\tfrac32$, $\pm\tfrac12$ and $1$. Two are negative: the objective is nonconvex, and so are the two equality constraints.

> **Solution 15.4**
>
> (a) For a sign vector, $x^TWx = (\mathbf{1}^Tx)^2 - \|x\|^2 = (\mathbf{1}^Tx)^2 - n$. The sum $\mathbf{1}^Tx$ has the parity of $n$. For $n$ even it can be 0 (a balanced split), so $p^\star = -n$; for $n$ odd its square is at least 1, so $p^\star = 1 - n$.
>
> (b) For $X$ in the elliptope, $\operatorname{Tr}(WX) = \mathbf{1}^TX\mathbf{1} - \operatorname{Tr}X = \mathbf{1}^TX\mathbf{1} - n \ge -n$. The matrix $X = \frac{n}{n-1}I - \frac{1}{n-1}\mathbf{1}\mathbf{1}^T$ has diagonal $\frac{n - 1}{n - 1} = 1$ and $X\mathbf{1} = \frac{n}{n-1}\mathbf{1} - \frac{n}{n-1}\mathbf{1} = 0$; its eigenvalues are $0$ (on $\mathbf{1}$) and $\frac{n}{n-1}$ (on $\mathbf{1}^\perp$), so $X \succeq 0$ and $\operatorname{Tr}(WX) = -n$. Dual certificate: $\nu = \mathbf{1}$ gives $W + I = \mathbf{1}\mathbf{1}^T \succeq 0$ and bound $-\mathbf{1}^T\nu = -n$. So $p_{\rm sdp} = -n$.
>
> (c) Tight exactly when $n$ is even. For odd $n$ the gap is 1 (the triangle is $n = 3$).

> **Solution 15.5**
>
> (a) Fix $x_1 = 1$ (the sign of the whole vector does not matter). The eight values of $x^TWx$ for $(x_2, x_3, x_4) = (-,-,-), (-,-,+), (-,+,-), (-,+,+), (+,-,-), (+,-,+), (+,+,-), (+,+,+)$ are $-2, 2, -26, 10, 10, -2, -6, 14$. So $p^\star = -26$ at $x = (1, -1, 1, -1)$.
>
> (b) $4 \cdot (-6.739444) = -26.957775$, a valid but non-tight bound.
>
> (c) Use the dual of Section 15.4 with $\nu_i = -x_i(Wx)_i$. Here $Wx = (0 - 2 - 1 - 3,\ 2 + 0 + 1 + 2,\ -1 - 1 + 0 - 4,\ 3 + 2 + 4 + 0) = (-6, 5, -6, 9)$, so $\nu = (6, 5, 6, 9)$, and $-\mathbf{1}^T\nu = -26$. The matrix $W + \operatorname{diag}(\nu) = \begin{bmatrix} 6 & 2 & -1 & 3\\ 2 & 5 & 1 & -2\\ -1 & 1 & 6 & 4\\ 3 & -2 & 4 & 9\end{bmatrix}$ has eigenvalues $0$, $6$, $10 - \sqrt6 \approx 7.550510$ and $10 + \sqrt6 \approx 12.449490$, all nonnegative, with $x$ in the null space. So $-26 \le p_{\rm sdp} \le p^\star = -26$: the relaxation is tight, and its optimal matrix is $xx^T$.

> **Solution 15.6**
>
> Dualize $W + \operatorname{diag}(\nu) \succeq 0$ with $X \succeq 0$. For a maximization the Lagrangian is $\mathcal{L}(\nu, X) = -\mathbf{1}^T\nu + \operatorname{Tr}\big(X(W + \operatorname{diag}\nu)\big) = \operatorname{Tr}(WX) + \sum_i\nu_i(X_{ii} - 1)$, since $\operatorname{Tr}(X\operatorname{diag}\nu) = \sum_i\nu_iX_{ii}$. The supremum over $\nu \in \mathbb{R}^n$ is $+\infty$ unless every coefficient $X_{ii} - 1$ is zero, in which case it is $\operatorname{Tr}(WX)$. So the dual is $\min\{\operatorname{Tr}(WX) : X \succeq 0,\ X_{ii} = 1\}$. Both problems are strictly feasible ($X = I$; $\nu = (1 - \lambda_{\min}(W))\mathbf{1}$), so their values agree.

> **Solution 15.7**
>
> *Primal.* For fixed $x_2$ the term $x_1^2$ is smallest at $x_1 = 0$, which is always allowed, so minimize $-3x_2^2 + 4x_2$ over $-2 \le x_2 \le 2$. This is concave, so the minimum is at an endpoint: $-12 - 8 = -20$ at $x_2 = -2$, against $-12 + 8 = -4$ at $x_2 = 2$. So $p^\star = -20$ at $(0, -2)$.
>
> *Dual.* With $f_1 = \|x\|^2 - 4$: $P(\lambda) = \operatorname{diag}(1 + \lambda, \lambda - 3)$, $q(\lambda) = (0, 4)$, $r(\lambda) = -4\lambda$. For $\lambda > 3$, Lemma 15.2 gives $g(\lambda) = -4\lambda - \tfrac14\cdot\frac{16}{\lambda - 3} = -4\lambda - \frac{4}{\lambda - 3}$; for $\lambda \le 3$, $g = -\infty$. Then $g'(\lambda) = -4 + \frac{4}{(\lambda - 3)^2} = 0$ gives $\lambda^\star = 4$ and $g(4) = -16 - 4 = -20 = p^\star$.
>
> *Certificate.* $P(4) = \operatorname{diag}(5, 1) \succeq 0$; $\tilde x = -\tfrac12P(4)^{-1}q(4) = -\tfrac12(0, 4) = (0, -2)$; $\|\tilde x\|^2 = 4$, so complementary slackness holds. Sanity check: $g(5) = -20 - 2 = -22 \le -20$.

> **Solution 15.8**
>
> (a) True: $x$ is feasible for the QCQP with value $p_{\rm sdp} \le p^\star$ (Section 15.3). (b) False: $d^\star \le p_{\rm sdp}$ always, by weak duality between the two SDPs (Theorem 15.4). (c) False: with an equality constraint the probability is zero, and even with inequalities Theorem 15.7 only controls the average (Exercise 9 gives 0.633 for one constraint; with many constraints it can be tiny). (d) True: $\operatorname{sign}(z_i) = \operatorname{sign}(z_i/\sqrt{\Sigma_{ii}})$, and the rescaled vector has unit variances and covariance equal to the correlation matrix. (e) False: a convex subset of $\{-1, 1\}^n$ containing $x^{(0)}$ is $\{x^{(0)}\}$, so the iteration cannot move.

> **Solution 15.9**
>
> (a) $X - xx^T = \begin{bmatrix} 0.75 & 0.2\\ 0.2 & 1\end{bmatrix}$ has positive diagonal and determinant $0.75 - 0.04 = 0.71 > 0$, so it is positive definite.
>
> (b) By Theorem 15.7, with $P = \begin{bmatrix} 1 & \tfrac12\\ \tfrac12 & -1\end{bmatrix}$, $q = (2, 0)$, $r = -1$: $\operatorname{Tr}(PX) = 1\cdot 1 + 2\cdot\tfrac12\cdot 0.2 + (-1)\cdot 1 = 0.2$, $q^Tx = 1$, so $\mathbf{E}f(z) = 0.2 + 1 - 1 = 0.2$. For $g$: $\mathbf{E}\|z\|^2 = \operatorname{Tr}X = 2$, so $\mathbf{E}g(z) = 0$.
>
> (c) An average of zero means that $g(z)$ is positive for some samples and negative for others; nothing forces every sample below zero. Numerically 63.3% of the mass lies inside the disk $\|z\|^2 \le 2$. The circle $\|z\|^2 = 2$ has zero area and $z$ has a density, so $\mathbf{P}(g(z) = 0) = 0$: an equality version of this constraint would never be satisfied exactly.

> **Solution 15.10**
>
> With $\nu = s\mathbf{1}$, the Boolean least-squares Lagrangian is $\|Ax - b\|^2 + s\sum_i(x_i^2 - 1) = \|Ax - b\|^2 + s(\|x\|^2 - n)$, which is exactly the Lagrangian of the ball problem $\min\{\|Ax - b\|^2 : \|x\|^2 - n \le 0\}$ with multiplier $s \ge 0$. So $\sup_{s \ge 0}g(s\mathbf{1})$ is the dual optimal value of the ball problem. The ball problem is convex and strictly feasible ($x = 0$), so by strong duality this equals $p_{\rm ball}$. Maximizing $g$ over all $\nu$ instead of the ray $\{s\mathbf{1} : s \ge 0\}$ can only increase the value: $d^\star \ge p_{\rm ball}$. The SDP relaxation is strictly feasible ($x = 0$, $X = I$ gives a positive definite block matrix), so Theorem 15.4 gives $p_{\rm sdp} = d^\star \ge p_{\rm ball}$.

> **Solution 15.11**
>
> Use $\mathbf{P} = \theta/\pi$ with $\theta = \arccos X_{12}$, and $\mathbf{E} = 1 - 2\theta/\pi$.
>
> For $X_{12} = 0$: $\theta = \pi/2$, $\mathbf{P} = \tfrac12$, $\mathbf{E} = 0$; ratio $\tfrac2\pi\cdot\tfrac\pi2/1 = 1$.
>
> For $X_{12} = 1/\sqrt2$: $\theta = \pi/4$, $\mathbf{P} = \tfrac14$, $\mathbf{E} = \tfrac12$; ratio $\tfrac12/(1 - 0.707107) = 1.707107$.
>
> For $X_{12} = -\tfrac12$: $\theta = 2\pi/3$, $\mathbf{P} = \tfrac23$, $\mathbf{E} = -\tfrac13$; ratio $\tfrac43/\tfrac32 = \tfrac89 = 0.888889$.
>
> For $X_{12} = \cos(4\pi/5) = -0.809017$: $\theta = 4\pi/5$, $\mathbf{P} = \tfrac45$, $\mathbf{E} = -\tfrac35$; ratio $1.6/1.809017 = 0.884458$.
>
> All ratios are at least $\alpha = 0.878567$, as Lemma 15.10 requires; the obtuse angles come closest.

> **Solution 15.12**
>
> (a) Write $A = \sum_ka_ka_k^T$ and $B = \sum_lb_lb_l^T$ (eigendecompositions with the square roots of the eigenvalues absorbed into the vectors). The Hadamard product is bilinear, and $(a a^T) \circ (b b^T)$ has entries $a_ia_jb_ib_j = (a \circ b)_i(a \circ b)_j$, so $(aa^T)\circ(bb^T) = (a\circ b)(a\circ b)^T \succeq 0$. Hence $A \circ B = \sum_{k,l}(a_k\circ b_l)(a_k\circ b_l)^T \succeq 0$.
>
> (b) $c_k = \frac{(2k)!}{4^k(k!)^2(2k + 1)}$: $c_1 = \frac{2}{4\cdot 1\cdot 3} = \frac16$, $c_2 = \frac{24}{16\cdot 4\cdot 5} = \frac{3}{40}$, $c_3 = \frac{720}{64\cdot 36\cdot 7} = \frac{5}{112}$. All are positive, and at $t = 1$ the series sums to $\arcsin 1 - 1 = \tfrac\pi2 - 1$, so $\sum_kc_k$ converges. Since $|X_{ij}| \le 1$ for a positive semidefinite matrix with unit diagonal, every entry of $\sum_kc_kX^{\circ(2k+1)}$ is dominated by $\sum_kc_k$, so the matrix series converges entrywise. Each partial sum is positive semidefinite by (a) applied repeatedly, and the limit of positive semidefinite matrices is positive semidefinite.

> **Solution 15.13**
>
> Any cut of the triangle cuts at most 2 edges (an odd cycle cannot have all edges cut), and a one-against-two split cuts 2, so $p^\star = 2$. With $X_{ij} = -\tfrac12$ (Worked example 15.2) the relaxation value is $\sum_{i<j}\tfrac12(1 - X_{ij}) = 3\cdot\tfrac34 = \tfrac94$. Dual certificate: the Laplacian is $L = 3I - \mathbf{1}\mathbf{1}^T$ with eigenvalues $0, 3, 3$; $\nu = 3\cdot\mathbf{1}$ gives $\operatorname{diag}(\nu) - L = \mathbf{1}\mathbf{1}^T \succeq 0$ and value $\tfrac14\cdot 9 = \tfrac94$. So $p_{\rm sdp} = \tfrac94$ and $p^\star/p_{\rm sdp} = \tfrac89 = 0.888889 \ge \alpha$. The expected Goemans–Williamson cut is $3\cdot\tfrac23 = 2 = p^\star$; by Worked example 15.6, every rounding is optimal.

> **Solution 15.14**
>
> *Dual.* The Lagrangian of $\max\{\tfrac14\operatorname{Tr}(LX) : X_{ii} = 1,\ X \succeq 0\}$ with multipliers $\tfrac14\nu_i$ is $\tfrac14\mathbf{1}^T\nu + \tfrac14\operatorname{Tr}\big((L - \operatorname{diag}\nu)X\big)$, whose supremum over $X \succeq 0$ is finite exactly when $L - \operatorname{diag}\nu \preceq 0$; then it is $\tfrac14\mathbf{1}^T\nu$. So every $\nu$ with $\operatorname{diag}(\nu) \succeq L$ gives the upper bound $\tfrac14\mathbf{1}^T\nu$.
>
> *Certificate.* The largest Laplacian eigenvalue is $2 - 2\cos(4\pi/5) = 3.618034$ (for $k = 2, 3$). Taking $\nu = 3.618034\cdot\mathbf{1}$ gives $\operatorname{diag}(\nu) - L \succeq 0$ and the bound $\tfrac54\cdot 3.618034 = 4.522542$. The planar configuration attains $4.522542$, so it is optimal. Notice that for a vertex-transitive graph like the cycle, the constant vector is the natural dual guess, and the bound becomes $\tfrac n4\lambda_{\max}(L)$.

> **Solution 15.15**
>
> Per sample, $\mathbf{P}(\text{success}) \ge p = \frac{\epsilon}{1 - \alpha + \epsilon}$ with $1 - \alpha = 0.121433$. For $\epsilon = 0.05$: $p = 0.05/0.171433 = 0.291659$. We need $(1 - p)^K \le 10^{-3}$, that is $K \ge \ln(1000)/(-\ln(1 - p)) = 6.907755/0.344830 = 20.03$, so $K = 21$ samples. For $\epsilon = 0.01$: $p = 0.01/0.131433 = 0.076085$, $K \ge 6.907755/0.079135 = 87.29$, so $K = 88$. The Markov bound is pessimistic; in practice far fewer samples suffice, as Section 15.9 shows.

> **Solution 15.16**
>
> (a) $P$ has eigenvalue 3 on $u_1 = (1, 1)/\sqrt2$ and $-1$ on $u_2 = (1, -1)/\sqrt2$, so $P_+ = 3u_1u_1^T = \tfrac32\begin{bmatrix} 1 & 1\\ 1 & 1\end{bmatrix}$ and $P_- = u_2u_2^T = \tfrac12\begin{bmatrix} 1 & -1\\ -1 & 1\end{bmatrix}$. Then $x^TP_+x = \tfrac32(x_1 + x_2)^2$ and $x^TP_-x = \tfrac12(x_1 - x_2)^2$; expanding, $\tfrac32(x_1^2 + 2x_1x_2 + x_2^2) - \tfrac12(x_1^2 - 2x_1x_2 + x_2^2) = x_1^2 + 4x_1x_2 + x_2^2 = x^TPx$.
>
> (b) At $x^{(0)} = (1, 0)$: $x^{(0)T}P_-x^{(0)} = \tfrac12$ and $2x^{(0)T}P_- = (1, -1)$. The restriction is $\tfrac32(x_1 + x_2)^2 \le 1 + \tfrac12 + (x_1 - x_2) - 1$, i.e. $\tfrac32(x_1 + x_2)^2 \le \tfrac12 + x_1 - x_2$. At $x^{(0)}$ both sides equal $\tfrac32$: tight, as expected.
>
> (c) At $(1, -0.5)$: left $\tfrac32\cdot 0.25 = 0.375$, right $\tfrac12 + 1.5 = 2$, satisfied; original: $1 - 2 + 0.25 = -0.75 \le 1$. At $(-1, 0)$: original $1 \le 1$ holds, but the restriction requires $1.5 \le \tfrac12 - 1 = -0.5$, which fails. The restriction is a strictly smaller convex set.

> **Solution 15.17**
>
> (a) *Lower bound.* Let $A = \sum_k\sigma_ku_kv_k^T$ and let $(W_1, W_2)$ be feasible. Testing the block matrix on $(u_k, -v_k)$ gives $u_k^TW_1u_k + v_k^TW_2v_k - 2u_k^TAv_k \ge 0$, and $u_k^TAv_k = \sigma_k$. So $\sigma_k \le \tfrac12(u_k^TW_1u_k + v_k^TW_2v_k)$. Sum over $k$; the diagonal blocks $W_1, W_2$ are positive semidefinite, and for orthonormal vectors $\sum_ku_k^TW_1u_k \le \operatorname{Tr}W_1$ (complete the $u_k$ to an orthonormal basis; the added terms are $\ge 0$). Hence $\|A\|_\ast \le \tfrac12(\operatorname{Tr}W_1 + \operatorname{Tr}W_2)$. *Attainment.* With $W_1 = U\Sigma U^T$, $W_2 = V\Sigma V^T$ (thin SVD), the block matrix is $\begin{bmatrix} U\\ V\end{bmatrix}\Sigma\begin{bmatrix} U\\ V\end{bmatrix}^T \succeq 0$ and $\tfrac12(\operatorname{Tr}W_1 + \operatorname{Tr}W_2) = \sum\sigma_k$.
>
> (b) $A^TA = \begin{bmatrix} 25 & 20\\ 20 & 25\end{bmatrix}$ has eigenvalues 45 and 5, so $\sigma = 3\sqrt5 \approx 6.708204$ and $\sqrt5 \approx 2.236068$, and $\|A\|_\ast = 4\sqrt5 \approx 8.944272$. With eigenvectors $(1, \pm1)/\sqrt2$, $W_2 = (A^TA)^{1/2} = \begin{bmatrix} 2\sqrt5 & \sqrt5\\ \sqrt5 & 2\sqrt5\end{bmatrix}$. $AA^T = \begin{bmatrix} 9 & 12\\ 12 & 41\end{bmatrix}$ has the same eigenvalues with eigenvectors $(1, 3)/\sqrt{10}$ (for 45) and $(3, -1)/\sqrt{10}$ (for 5), so $W_1 = \frac{3\sqrt5}{10}\begin{bmatrix} 1 & 3\\ 3 & 9\end{bmatrix} + \frac{\sqrt5}{10}\begin{bmatrix} 9 & -3\\ -3 & 1\end{bmatrix} = \sqrt5\begin{bmatrix} 1.2 & 0.6\\ 0.6 & 2.8\end{bmatrix}$. Both traces are $4\sqrt5$, and $\tfrac12(4\sqrt5 + 4\sqrt5) = 4\sqrt5$.

> **Solution 15.18**
>
> (a) *Convex and closed:* an intersection of the closed convex cone $\mathbf{S}^n_+$ with closed half-spaces. *Bounded:* summing the constraints, $\operatorname{Tr}\big((\sum_kS_k)X\big) \le m$, and $\sum_kS_k \succeq \lambda_{\min}I$ with $\lambda_{\min} > 0$, so $\lambda_{\min}\operatorname{Tr}X \le m$; for $X \succeq 0$, $\|X\|_F \le \operatorname{Tr}X \le m/\lambda_{\min}$. Closed and bounded means compact. *Interior:* $X_0 = \epsilon I$ with $\epsilon\operatorname{Tr}S_k < 1$ for all $k$ is positive definite and satisfies all inequalities strictly; a small neighbourhood of it stays positive definite and feasible. *Contains the hull:* for $x \in \mathcal{X}$, $xx^T \succeq 0$ and $\operatorname{Tr}(S_kxx^T) = x^TS_kx \le 1$; $\mathcal{X}_+$ is convex, so it contains the convex hull.
>
> (b) Write $Z = X^{1/2}G$ and $B_k = S_k^{1/2}X^{1/2}$, so $Z^TS_kZ = \|B_kG\|^2$ and $\operatorname{Tr}(B_k^TB_k) = \operatorname{Tr}(S_kX) =: T_k$. If $T_k = 0$ then $B_kG = 0$ almost surely and index $k$ never violates. Otherwise, for $s \ge 1$ set $t = (s - 1)/3$. Since $2\sqrt t \le 1 + t$, $1 + 2\sqrt t + 2t \le 2 + 3t = 1 + s$, so $\mathbf{P}(\|B_kG\|^2 > T_k(1 + s)) \le e^{-t} = e^{1/3}e^{-s/3}$. For $0 \le s < 1$ the right side exceeds 1, so the inequality holds trivially. A union bound over $k$ gives $me^{1/3}e^{-s/3}$.
>
> (c) $t\,\mathcal{X}_+ = \{Y \succeq 0 : \operatorname{Tr}(S_kY) \le t\}$, and $ZZ^T \succeq 0$, so $ZZ^T \notin t\,\mathcal{X}_+$ means $Z^TS_kZ > t$ for some $k$. Because $T_k \le 1$, this implies $Z^TS_kZ > T_kt$. With $t = 1 + s$, (b) gives $\mathbf{P} \le me^{1/3}e^{-(t - 1)/3} = me^{2/3}e^{-t/3}$ for $t \ge 1$; for $t < 1$ the bound exceeds 1. So $K = me^{2/3}$, $c = \tfrac13$.

> **Solution 15.19**
>
> (a) $\|x\|_\infty \le 1$ iff $x_k^2 \le 1$ for all $k$, i.e. $x^TS_kx \le 1$ with $S_k = e_ke_k^T \succeq 0$ and $\sum_kS_k = I \succ 0$. The lift is $\mathcal{X}_+ = \{X \succeq 0 : X_{kk} \le 1\}$. For $C \succeq 0$, increasing a diagonal entry of $X$ by $\delta \ge 0$ keeps $X \succeq 0$ and changes $\operatorname{Tr}(CX)$ by $\delta C_{kk} \ge 0$, so the supremum over $\mathcal{X}_+$ equals the supremum over the elliptope. The convex function $x^TCx$ attains its maximum over the box at a vertex, a sign vector. So the ratio of the two suprema is $p_{\rm sdp}/p^\star \le \pi/2$ by Theorem 15.9: $\nu = \pi/2$.
>
> (b) For $\mathcal{X} = \mathbb{R}^n$, $\sup_x\|(HA - I)x\|^2 = \infty$ unless $HA = I$. Minimize $\operatorname{Tr}(HQH^T) = \sum_ih_i^TQh_i$ subject to $HA = I$, where $h_i^T$ is the $i$th row of $H$; the problem separates into $\min h_i^TQh_i$ subject to $A^Th_i = e_i$. Stationarity of $h_i^TQh_i - 2\mu^T(A^Th_i - e_i)$ gives $Qh_i = A\mu$, so $h_i = Q^{-1}A\mu$; the constraint gives $A^TQ^{-1}A\mu = e_i$, so $\mu = (A^TQ^{-1}A)^{-1}e_i$ (invertible because $A$ has full column rank and $Q \succ 0$). Stacking, $H^T = Q^{-1}A(A^TQ^{-1}A)^{-1}$, i.e. $H = (A^TQ^{-1}A)^{-1}A^TQ^{-1}$. The problem is a convex quadratic program, so stationarity is sufficient.
>
> (c) $\operatorname{Risk}(h) = (ha - 1)^2 + h^2\sigma^2$; the derivative $2a(ha - 1) + 2h\sigma^2 = 0$ gives $h^\star = a/(a^2 + \sigma^2)$, and substituting, $\operatorname{Risk}(h^\star) = \sigma^4/(a^2 + \sigma^2)^2 + a^2\sigma^2/(a^2 + \sigma^2)^2 = \sigma^2/(a^2 + \sigma^2)$. For $a = 1$, $\sigma^2 = 0.5$: $h^\star = 2/3$ with risk $1/3 \approx 0.333$, against $h = 1$ (unbiased) with risk $0.5$.

## 15.13 Summary

Nonconvex quadratically constrained quadratic programs include Boolean least squares, partitioning and MAXCUT, cardinality minimization and, after adding variables, every polynomial problem. They are NP-hard in general, but convex optimization still gives two things: bounds and good points.

The bound comes from lifting $x$ to $X = xx^T$, which makes every quadratic linear, and then relaxing $X = xx^T$ to $X \succeq xx^T$, a semidefinite constraint. The same SDP arises automatically as the dual of the Lagrangian dual, so the "SDP relaxation" and the "Lagrangian relaxation" are the same bound. With a single quadratic constraint (and a strictly feasible point) the bound is exact, which is the S-procedure. With more constraints there is usually a gap, as the frustrated triangle shows; and for cardinality problems the SDP relaxation is no better than the LP and $\ell_1$ relaxations.

The points come from the relaxed matrix, read as a covariance. Gaussian samples satisfy the constraints on average; for $\pm1$ problems, sign rounding makes them feasible and the arcsine law gives their exact expected value. For positive semidefinite objectives this yields the $2/\pi$ guarantee, and for MAXCUT the Goemans–Williamson guarantee 0.878. On continuous nonconvex constraints, linearizing the concave part gives a convex restriction and the monotone convex-concave procedure. The same toolkit expresses the nuclear norm as an SDP, defines semidefinite lifts of sets with randomized approximation guarantees, and designs linear estimators that are provably near optimal.

- QCQP: minimize $x^TP_0x + q_0^Tx + r_0$ subject to $x^TP_ix + q_i^Tx + r_i \le 0$; nonconvex if some $P_i \not\succeq 0$.
- SDP relaxation: replace $x^TP_ix$ by $\operatorname{Tr}(P_iX)$ and require $\begin{bmatrix} X & x\\ x^T & 1\end{bmatrix} \succeq 0$; tight iff some optimal $X = xx^T$.
- Lagrangian relaxation: maximize $\gamma + r(\lambda)$ subject to $\begin{bmatrix} P(\lambda) & q(\lambda)/2\\ q(\lambda)^T/2 & -\gamma\end{bmatrix} \succeq 0$, $\lambda \succeq 0$; its dual is the SDP relaxation.
- Partitioning: $\min\operatorname{Tr}(WX)$ over the elliptope; dual $\max -\mathbf{1}^T\nu$ with $W + \operatorname{diag}\nu \succeq 0$; eigenvalue bound $n\lambda_{\min}(W)$.
- One constraint with a Slater point: zero duality gap (S-lemma).
- Randomization: $z \sim \mathcal{N}(x, X - xx^T)$ has $\mathbf{E}f_i(z) = \operatorname{Tr}(P_iX) + q_i^Tx + r_i$; sign rounding has $\mathbf{E}[\hat x_i\hat x_j] = \tfrac2\pi\arcsin X_{ij}$.
- Guarantees: $\tfrac2\pi p_{\rm sdp} \le p^\star \le p_{\rm sdp}$ for $\max x^TWx$ with $W \succeq 0$; $\alpha p_{\rm sdp} \le p^\star$ with $\alpha \approx 0.8786$ for MAXCUT.
- Convex restriction: $P = P_+ - P_-$, linearize $x^TP_-x$; iterates stay feasible and improve monotonically; useless for Boolean constraints.
- Nuclear norm: $\|A\|_\ast = \min\{\operatorname{Tr}X : X \succeq 0,\ X \succeq S(A)\}$.

## Sources

- Stanford EE364b, Convex Optimization II, course website: [https://web.stanford.edu/class/ee364b/](https://web.stanford.edu/class/ee364b/). The lecture list includes the slides on semidefinite relaxations and the "Notes on relaxation and randomized methods for nonconvex QCQP", which this chapter follows.
- *Semidefinite Relaxations and Applications*, EE364b lecture slides (25 pages): nonconvex problems and the two goals (page 2), QCQPs (3), Boolean least squares (4), partitioning and MAXCUT (5), cardinality problems (6), semidefinite relaxation (7), Lagrangian relaxation, its dual and bidual (8–11), the partitioning relaxation (12), feasible points and randomization (13–16), the MAXCUT approximation bounds and Goemans–Williamson rounding (17–20), and the numerical examples for Boolean least squares and partitioning (21–25).
- A. d'Aspremont and S. Boyd, *Relaxations and Randomized Methods for Nonconvex QCQPs*, course notes (EE392o, Stanford, Autumn 2003; used in EE364b), 14 pages: nonconvex QCQPs and examples including polynomial problems (Section 1), SDP and Lagrangian relaxations and their duality, perfect duality, and the relaxations of MINCARD, Boolean least squares and partitioning (Section 2), randomization, feasible points and bounds on suboptimality (Section 3), linearization, convex restriction and iteration (Section 4), and numerical examples with the eigenvector and greedy heuristics (Section 5).
- EE364b exercises, section 15, "Semidefinite relaxations and nonconvex problems": Exercise 15.1 (semidefinite representation of nuclear norms), Exercise 15.2 (approximation of sets by lifts and randomization), Exercise 15.3 (near optimal linear estimators). Exercises 17, 18 and 19 of this chapter are adapted from them, and Section 15.11 follows their setup; the solutions are our own.
- All worked examples, the numerical experiments of Section 15.9 (our own small instances, chosen so the optimum can be found by enumeration) and Exercises 1–16 are original to this book; every number in them is recomputed by the chapter's verification script. Theorem 15.4 is proved as on slides 9–11 in more detail; Lemmas 15.1–15.3, Proposition 15.6, Theorems 15.7–15.9 and 15.11, Lemma 15.10 and Propositions 15.12–15.13 are proved here in full. The deep direction of the S-lemma (Theorem 15.5) is stated, not proved.
- Supplementary (beyond the course): S. Boyd and L. Vandenberghe, *Convex Optimization*, Cambridge University Press, 2004, Section 5.1.5 (two-way partitioning and the eigenvalue bound) and Appendix B (problems with one quadratic constraint, the S-procedure). M. X. Goemans and D. P. Williamson, "Improved approximation algorithms for maximum cut and satisfiability problems using semidefinite programming", *Journal of the ACM* 42(6):1115–1145, 1995. Yu. Nesterov, "Semidefinite relaxation and nonconvex quadratic optimization", *Optimization Methods and Software* 9:141–160, 1998 (the $\pi/2$ bound). A. Ben-Tal and A. Nemirovski, *Lectures on Modern Convex Optimization*, SIAM, 2001, Section 4.3 (cited by the notes for the MAXCUT bound and $\arcsin(X) \succeq X$). L. L. Dines, "On the mapping of quadratic forms", *Bulletin of the AMS* 47:494–498, 1941 (convexity of the joint numerical range, mentioned in Section 15.5).
