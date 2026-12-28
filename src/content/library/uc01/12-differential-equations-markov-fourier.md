## 12.1 From powers to exponentials

Chapter 11 followed systems that move in steps: $\mathbf{u}_{k+1} = A\mathbf{u}_k$, one multiplication per year or per generation. Many systems do not wait for the next step. A drug spreads from the blood into the tissues continuously, heat flows between two rooms all the time, a spring oscillates without pause. For such systems the natural law is a rule for the *rate of change*: how fast each quantity is changing right now, given the current state. When that rule is linear with constant coefficients, it is a **system of linear differential equations**,

$$
\frac{d\mathbf{u}}{dt} = A\mathbf{u}, \qquad \mathbf{u}(0)\ \text{given}.
$$

Here $\mathbf{u}(t) = (u_1(t), \dots, u_n(t))$ is the state at time $t$, $d\mathbf{u}/dt$ is the vector of derivatives $(du_1/dt, \dots, du_n/dt)$, and $A$ is a constant $n$ by $n$ matrix. Lecture 23 calls this "lift-off on differential equations", and its first sentence states the plan: the solutions of constant-coefficient linear equations are exponentials, and finding them turns directly into linear algebra (18.06, Lecture 23).

### One equation

Start with $n = 1$: the single equation $du/dt = au$, with a number $a$. From calculus, the derivative of $e^{at}$ is $ae^{at}$, so $u(t) = Ce^{at}$ solves the equation for every constant $C$, and $t = 0$ gives $C = u(0)$:

$$
\frac{du}{dt} = au \qquad\Longrightarrow\qquad u(t) = u(0)\,e^{at} .
$$

There is no other solution. If $u$ is any solution, then the product $e^{-at}u(t)$ has derivative $-ae^{-at}u + e^{-at}au = 0$ (product rule), so it is constant, equal to its value $u(0)$ at $t = 0$. The sign of $a$ decides everything: if $a < 0$ the solution decays to zero, if $a = 0$ it stays constant, and if $a > 0$ it grows exponentially. This is the continuous-time version of the number $\lambda^k$ from Chapter 11, which decays when $|\lambda| < 1$ and grows when $|\lambda| > 1$.

### Many equations: look for pure exponentials

With several unknowns, each rate of change may depend on all the unknowns, and the equations are *coupled*. The idea of Lecture 23 is to look for the simplest possible solutions, the **pure exponential solutions**

$$
\mathbf{u}(t) = e^{\lambda t}\mathbf{x},
$$

where $\lambda$ is a number and $\mathbf{x}$ a fixed vector: every component grows or decays at the same rate $e^{\lambda t}$, and the shape $\mathbf{x}$ never changes. Substitute into the equation. The left side is $d\mathbf{u}/dt = \lambda e^{\lambda t}\mathbf{x}$, because $\mathbf{x}$ does not depend on $t$. The right side is $A\mathbf{u} = e^{\lambda t}A\mathbf{x}$, because the number $e^{\lambda t}$ can be moved in front of $A$. Dividing by $e^{\lambda t}$, which is never zero,

$$
\frac{d}{dt}\left(e^{\lambda t}\mathbf{x}\right) = A\left(e^{\lambda t}\mathbf{x}\right) \quad\Longleftrightarrow\quad A\mathbf{x} = \lambda\mathbf{x} .
$$

So $e^{\lambda t}\mathbf{x}$ (with $\mathbf{x} \neq \mathbf{0}$) solves $d\mathbf{u}/dt = A\mathbf{u}$ exactly when $\lambda$ is an eigenvalue and $\mathbf{x}$ an eigenvector. The differential equation has become the eigenvalue problem of Chapter 11. Lecture 23 stresses that the whole subject runs "completely parallel" to powers of a matrix:

| | Steps: $\mathbf{u}_{k+1} = A\mathbf{u}_k$ | Continuous time: $d\mathbf{u}/dt = A\mathbf{u}$ |
|---|---|---|
| pure solution | $\lambda^k\mathbf{x}$ | $e^{\lambda t}\mathbf{x}$ |
| general solution | $c_1\lambda_1^k\mathbf{x}_1 + \cdots + c_n\lambda_n^k\mathbf{x}_n$ | $c_1e^{\lambda_1t}\mathbf{x}_1 + \cdots + c_ne^{\lambda_nt}\mathbf{x}_n$ |
| solution matrix | $A^k = S\Lambda^kS^{-1}$ | $e^{At} = Se^{\Lambda t}S^{-1}$ |
| decay to zero when | every $\lvert\lambda_i\rvert < 1$ | every real part of $\lambda_i < 0$ |
| steady state from | $\lambda = 1$ | $\lambda = 0$ |

The rest of the first half of this chapter fills in that table. The second half returns to steps, with the most important family of step matrices in applications, the Markov matrices, and then takes the idea of an orthogonal basis from Chapter 9 into a space of functions, where it becomes the Fourier series. Lecture 24 combines exactly these two topics.

A picture to keep in mind: think of $d\mathbf{u}/dt = A\mathbf{u}$ as a rule that attaches an arrow $A\mathbf{u}$ to every point $\mathbf{u}$ of space, and imagine a particle that always moves along the arrow at the point where it is, like a cork carried by a current. An eigenvector is a direction in which the current flows straight along the line through the origin, so a cork placed on that line stays on it, moving outwards if $\lambda > 0$ and inwards if $\lambda < 0$. The picture is faithful for real eigenvalues, but it breaks down in two ways. With complex eigenvalues no real line is preserved, and the corks circle or spiral around the origin (Section 12.2). And the picture hides the role of the starting point: most corks start off every eigenvector line, and their path is a combination of several pure motions at different rates.

## 12.2 Solving du/dt = Au with eigenvectors

### The general solution and the initial condition

Suppose $A$ has $n$ independent eigenvectors $\mathbf{x}_1, \dots, \mathbf{x}_n$ with eigenvalues $\lambda_1, \dots, \lambda_n$. Each pure exponential $e^{\lambda_it}\mathbf{x}_i$ is a solution, and so is every combination

$$
\mathbf{u}(t) = c_1e^{\lambda_1t}\mathbf{x}_1 + c_2e^{\lambda_2t}\mathbf{x}_2 + \cdots + c_ne^{\lambda_nt}\mathbf{x}_n ,
$$

because the equation is linear: the derivative of a sum is the sum of the derivatives, and $A$ times a sum is the sum of the products. Lecture 23 calls this the general solution. To match the starting vector, set $t = 0$, where every exponential equals 1:

$$
\mathbf{u}(0) = c_1\mathbf{x}_1 + \cdots + c_n\mathbf{x}_n = S\mathbf{c}, \qquad\text{so}\qquad \mathbf{c} = S^{-1}\mathbf{u}(0) .
$$

Strang points out that this step is a linear system whose matrix is the eigenvector matrix $S$ itself (18.06, Lecture 23). The recipe has three steps, exactly as for powers.

1. Find the eigenvalues $\lambda_i$ and eigenvectors $\mathbf{x}_i$ of $A$.
2. Solve $S\mathbf{c} = \mathbf{u}(0)$ to write the start as a combination of eigenvectors.
3. Let each piece evolve by itself: $c_i\mathbf{x}_i$ becomes $c_ie^{\lambda_it}\mathbf{x}_i$, and add.

Is this *the* solution, or only one of many? Change variables to the eigenvector coordinates: write $\mathbf{u}(t) = S\mathbf{v}(t)$. Since $S$ is constant, $d\mathbf{u}/dt = S\,d\mathbf{v}/dt$, and the equation $S\,d\mathbf{v}/dt = AS\mathbf{v}$ becomes, after multiplying by $S^{-1}$,

$$
\frac{d\mathbf{v}}{dt} = S^{-1}AS\,\mathbf{v} = \Lambda\mathbf{v}, \qquad\text{that is}\qquad \frac{dv_i}{dt} = \lambda_iv_i \quad (i = 1, \dots, n).
$$

Lecture 23 puts it in one sentence: the whole point of eigenvectors is to uncouple. The $n$ equations no longer talk to each other, and each one is the single equation of Section 12.1, whose only solution is $v_i(t) = v_i(0)e^{\lambda_it}$. So the solution is unique, and $\mathbf{u} = S\mathbf{v}$ is the combination above with $\mathbf{c} = \mathbf{v}(0) = S^{-1}\mathbf{u}(0)$. (The argument for one equation, multiplying by $e^{-\lambda t}$, works for complex $\lambda$ too.)

> **Worked example 12.1: two compartments and a steady state**
>
> A substance moves between two compartments, for example blood and tissue. Let $u_1(t)$ and $u_2(t)$ be the amounts in each (in milligrams). The substance leaves compartment 1 at the rate $3u_1$ and enters compartment 2 at that rate; it flows back at the rate $u_2$. So
>
> $\dfrac{du_1}{dt} = -3u_1 + u_2$ and $\dfrac{du_2}{dt} = 3u_1 - u_2$, that is, $A = \begin{bmatrix} -3 & 1\\ 3 & -1 \end{bmatrix}$, with $\mathbf{u}(0) = (4, 0)$.
>
> **Eigenvalues without a determinant.** The second column of $A$ is $-\frac13$ times the first, so $A$ is singular and $\lambda_1 = 0$. The trace is $-4$, so $\lambda_2 = -4$. (Check: $\det(A - \lambda I) = (-3 - \lambda)(-1 - \lambda) - 3 = \lambda^2 + 4\lambda = \lambda(\lambda + 4)$.)
>
> **Eigenvectors.** For $\lambda_1 = 0$ we need the null space of $A$: $-3x_1 + x_2 = 0$ gives $\mathbf{x}_1 = (1, 3)$. For $\lambda_2 = -4$: $A + 4I = \begin{bmatrix} 1 & 1\\ 3 & 3 \end{bmatrix}$ gives $\mathbf{x}_2 = (1, -1)$.
>
> **The c's.** $c_1(1, 3) + c_2(1, -1) = (4, 0)$: adding the two equations $c_1 + c_2 = 4$ and $3c_1 - c_2 = 0$ gives $4c_1 = 4$, so $c_1 = 1$ and $c_2 = 3$.
>
> **The solution.** $\mathbf{u}(t) = 1\cdot e^{0t}(1, 3) + 3e^{-4t}(1, -1) = (1 + 3e^{-4t},\ 3 - 3e^{-4t})$.
>
> **Check.** At $t = 0$: $(4, 0)$. The derivative is $(-12e^{-4t}, 12e^{-4t})$, and $A\mathbf{u} = (-3 - 9e^{-4t} + 3 - 3e^{-4t},\ 3 + 9e^{-4t} - 3 + 3e^{-4t}) = (-12e^{-4t}, 12e^{-4t})$.
>
> **What it means.** The term $e^{-4t}$ dies out (at $t = 1$ it is below $0.02$), and the solution approaches the **steady state** $(1, 3)$: one quarter of the substance in compartment 1 and three quarters in compartment 2. The eigenvalue $0$ produced the steady state, as Lecture 23 says it must, and the eigenvalue $-4$ sets the speed of approach. Notice also that $u_1 + u_2 = 4$ for all $t$: each column of $A$ adds to zero, so $d(u_1 + u_2)/dt = 0$ and nothing is created or destroyed.

<!-- visual:f12-1 -->

Figure f12-1 plots the two amounts against time. Compartment 1 starts with everything and drains quickly; compartment 2 fills up; both level off at the steady state $(1, 3)$, while their sum stays at 4. The curves are $1 + 3e^{-4t}$ and $3 - 3e^{-4t}$, mirror images about the levels 1 and 3, and at $t = 0.25$ the remaining gap $3e^{-1} \approx 1.10$ has already shrunk to about a third of its starting size 3.

Lecture 23 uses a matrix of exactly this kind, with one zero eigenvalue and one negative eigenvalue, and the same moral: before anything else is computed, the eigenvalues already tell you something important about the answer. A zero eigenvalue means a steady state, a negative one means a part that disappears.

### Complex eigenvalues: oscillation

If $A$ is real but has complex eigenvalues, the recipe still works, with complex exponentials. We need to know what $e^{\lambda t}$ means when $\lambda = a + ib$ is complex. The rule $e^{x + y} = e^xe^y$ suggests $e^{(a + ib)t} = e^{at}e^{ibt}$, and Chapter 11 supplied the complex numbers and the rotation matrix; what is still missing is the meaning of $e^{ibt}$, which is the notation

$$
e^{i\theta} = \cos\theta + i\sin\theta \qquad\text{(Euler's formula)}.
$$

Here is why this is the right meaning. The function $z(\theta) = \cos\theta + i\sin\theta$ satisfies $z(0) = 1$ and

$$
\frac{dz}{d\theta} = -\sin\theta + i\cos\theta = i(\cos\theta + i\sin\theta) = iz ,
$$

using $i\cdot i\sin\theta = -\sin\theta$. That is exactly the property that defines $e^{i\theta}$: the function whose derivative is $i$ times itself and whose value at $0$ is $1$. (The power series of Section 12.4 gives a second confirmation: substituting $i\theta$ into $1 + x + x^2/2 + x^3/6 + \cdots$ and collecting real and imaginary parts produces the series for $\cos\theta$ and $\sin\theta$.) Two consequences matter for differential equations:

- $\frac{d}{dt}e^{\lambda t} = \lambda e^{\lambda t}$ for complex $\lambda$ too, so the pure solutions $e^{\lambda t}\mathbf{x}$ work exactly as before.
- $|e^{(a + ib)t}| = e^{at}\,|\cos bt + i\sin bt| = e^{at}$, because $\cos^2 bt + \sin^2 bt = 1$. The imaginary part $b$ only makes the number turn around a circle; the real part $a$ alone decides growth or decay.

Lecture 23 makes the second point with the eigenvalue $\lambda = -3 + 6i$: $e^{6it}$ runs around the unit circle, and the size is $e^{-3t}$. It is the real part that matters.

For a real matrix, complex eigenvalues come in conjugate pairs with conjugate eigenvectors (Theorem 11.4), and a real starting vector produces conjugate coefficients, so the two complex terms are conjugates of each other and their sum is real: twice the real part of one of them.

> **Worked example 12.2: a spiral**
>
> Solve $\dfrac{d\mathbf{u}}{dt} = \begin{bmatrix} -1 & -2\\ 2 & -1 \end{bmatrix}\mathbf{u}$ with $\mathbf{u}(0) = (1, 0)$.
>
> **Eigenvalues.** Trace $T = -2$, determinant $D = 1 + 4 = 5$, so $\lambda^2 + 2\lambda + 5 = 0$ and $\lambda = \frac{-2 \pm \sqrt{4 - 20}}{2} = -1 \pm 2i$.
>
> **Eigenvectors.** For $\lambda = -1 + 2i$, the shortcut $(b, \lambda - a)$ of Section 11.3 gives $(-2, 2i)$, or $\mathbf{x} = (1, -i)$ after dividing by $-2$. Check: $A(1, -i) = (-1 + 2i,\ 2 + i)$ and $(-1 + 2i)(1, -i) = (-1 + 2i,\ i - 2i^2) = (-1 + 2i,\ 2 + i)$. For $\bar{\lambda} = -1 - 2i$ the eigenvector is $\bar{\mathbf{x}} = (1, i)$.
>
> **The c's.** $(1, 0) = \frac12(1, -i) + \frac12(1, i)$, so $c_1 = c_2 = \frac12$, conjugates as promised.
>
> **The solution.** $\mathbf{u}(t) = \frac12e^{(-1 + 2i)t}(1, -i) + \frac12e^{(-1 - 2i)t}(1, i)$, the sum of a complex number and its conjugate, which is twice the real part of the first term. With $e^{(-1 + 2i)t} = e^{-t}(\cos 2t + i\sin 2t)$, the first term is $\frac12e^{-t}(\cos 2t + i\sin 2t,\ \sin 2t - i\cos 2t)$, whose real part is $\frac12e^{-t}(\cos 2t, \sin 2t)$. Therefore
>
> $\mathbf{u}(t) = e^{-t}(\cos 2t,\ \sin 2t)$.
>
> **Check.** $u_1' = -e^{-t}\cos 2t - 2e^{-t}\sin 2t = -u_1 - 2u_2$ and $u_2' = -e^{-t}\sin 2t + 2e^{-t}\cos 2t = 2u_1 - u_2$, and $\mathbf{u}(0) = (1, 0)$.
>
> **What it means.** The point $\mathbf{u}(t)$ turns counterclockwise at angular speed 2 (the imaginary part of $\lambda$) while its distance from the origin shrinks like $e^{-t}$ (the real part). It spirals into the origin, completing a turn every $\pi$ time units, each time at $e^{-\pi} \approx 0.043$ of its previous distance.

## 12.3 Stability: where the eigenvalues lie

### Three behaviours

Every solution is a combination of terms $c_ie^{\lambda_it}\mathbf{x}_i$, and each term behaves according to the real part of its eigenvalue: it decays if $\operatorname{Re}\lambda_i < 0$, keeps a constant size if $\operatorname{Re}\lambda_i = 0$ (constant if $\lambda_i = 0$, circling if $\lambda_i$ is purely imaginary), and grows if $\operatorname{Re}\lambda_i > 0$. Lecture 23 sorts the possibilities into three cases, and the ZoomNotes list the same conditions.

> **Theorem 12.1 (stability of du/dt = Au)**
>
> Let $A$ have $n$ independent eigenvectors. (a) **Stability:** every solution tends to $\mathbf{0}$ as $t \to \infty$ if and only if every eigenvalue has negative real part. (b) **Steady state:** if $\lambda_1 = 0$ and every other eigenvalue has negative real part, every solution tends to the steady state $c_1\mathbf{x}_1$, the part of $\mathbf{u}(0)$ along the eigenvector for $\lambda = 0$. (c) **Blow-up:** if some eigenvalue has positive real part, the solutions with $c_i \neq 0$ for that eigenvalue grow without bound.

**Proof.** In $\mathbf{u}(t) = \sum c_ie^{\lambda_it}\mathbf{x}_i$, each term has length $|c_i|e^{(\operatorname{Re}\lambda_i)t}\|\mathbf{x}_i\|$. (a) If every real part is negative, every term tends to zero, whatever the $c_i$. Conversely, if some $\operatorname{Re}\lambda_j \ge 0$, the start $\mathbf{u}(0) = \mathbf{x}_j$ gives the solution $e^{\lambda_jt}\mathbf{x}_j$, whose length $e^{(\operatorname{Re}\lambda_j)t}\|\mathbf{x}_j\|$ never falls below $\|\mathbf{x}_j\|$. (For a real matrix $A$ and a real $\lambda_j$ the eigenvector $\mathbf{x}_j$ can be chosen real, so this is a real solution. If $\lambda_j = a + ib$ is not real, take the real part of this solution instead. With $\mathbf{x}_j = \mathbf{p} + i\mathbf{q}$ it is $e^{at}(\cos bt\,\mathbf{p} - \sin bt\,\mathbf{q})$, and $\mathbf{p}$, $\mathbf{q}$ are independent, because a real multiple relation between them would make $\mathbf{x}_j$ a number times a real vector, and a real vector cannot be an eigenvector of a real matrix for a non-real eigenvalue. So the vector $\cos bt\,\mathbf{p} - \sin bt\,\mathbf{q}$ is never zero, its length has a positive minimum over one period, and with $e^{at} \ge 1$ the solution does not tend to zero.) (b) The term $c_1e^{0t}\mathbf{x}_1 = c_1\mathbf{x}_1$ is constant and the others die out. (c) Write $\mathbf{u}(t) = S\mathbf{v}(t)$ as in Section 12.2: then $v_j(t) = c_je^{\lambda_jt}$ has $|v_j(t)| = |c_j|e^{(\operatorname{Re}\lambda_j)t} \to \infty$, and since $\mathbf{v} = S^{-1}\mathbf{u}$, the vector $\mathbf{u}(t)$ cannot stay bounded. $\square$

Lecture 23 adds a remark worth remembering: changing $A$ to $-A$ changes the sign of every eigenvalue, so a stable system run backwards in time blows up. The steady state of Worked example 12.1 would become an explosion with $e^{+4t}$.

<!-- visual:f12-2 -->

Figure f12-2 compares the two stability regions, as Lecture 23 does at the board. In the complex plane of eigenvalues, the differential equation $d\mathbf{u}/dt = A\mathbf{u}$ is stable when every eigenvalue lies in the open left half-plane $\operatorname{Re}\lambda < 0$ (left panel), while the powers in $\mathbf{u}_{k+1} = A\mathbf{u}_k$ decay when every eigenvalue lies inside the unit circle $|\lambda| < 1$ (right panel). The dots are eigenvalues from this chapter and the last. The steady-state eigenvalue $\lambda = 0$ of Worked example 12.1 sits on the boundary of the left panel's region; in the right panel the steady-state eigenvalue $\lambda = 1$ of the Markov example in Section 12.6 sits on the boundary of the circle. Boundary eigenvalues neither grow nor decay, which is exactly what a steady state needs.

### The 2 by 2 test: negative trace, positive determinant

For a 2 by 2 matrix there is a test that needs no eigenvalues at all. It comes from Lecture 23 and is used constantly.

> **Theorem 12.2 (2 by 2 stability)**
>
> Both eigenvalues of a real 2 by 2 matrix $A$ have negative real parts if and only if $\operatorname{tr}A < 0$ and $\det A > 0$.

**Proof.** Write $T = \lambda_1 + \lambda_2$ and $D = \lambda_1\lambda_2$ (Theorem 11.2). Suppose both real parts are negative. If the eigenvalues are real, both are negative, so their sum $T$ is negative and their product $D$ is positive. If they are complex, they are $a \pm ib$ with $a < 0$ and $b \neq 0$, so $T = 2a < 0$ and $D = (a + ib)(a - ib) = a^2 + b^2 > 0$. Conversely, suppose $T < 0$ and $D > 0$. If the eigenvalues are real, $D > 0$ says they have the same sign, and $T < 0$ says that sign is negative. If they are complex, $a \pm ib$, then $2a = T < 0$. $\square$

Lecture 23 shows why the trace alone is not enough: $\begin{bmatrix} -2 & 0\\ 0 & 1 \end{bmatrix}$ has negative trace $-1$, but its eigenvalue $1$ gives a term $e^{t}$ that blows up. Its determinant $-2$ fails the test.

### A map of all 2 by 2 systems

The trace and determinant do more than decide stability. Together with the discriminant $T^2 - 4D$ they determine the eigenvalues of a 2 by 2 matrix completely (Section 11.4), and therefore the *shape* of the solutions. Plot each matrix as a point $(T, D)$ in a plane. Beyond the course, the regions of this plane have standard names in the theory of differential equations:

- $D < 0$: real eigenvalues of opposite signs, a **saddle**. Solutions come in along one eigenvector line and leave along the other; the system is unstable.
- $D > 0$ and $T^2 - 4D > 0$: two real eigenvalues of the same sign, a **node**. Solutions approach the origin ($T < 0$) or leave it ($T > 0$) without turning around it.
- $D > 0$ and $T^2 - 4D < 0$: complex eigenvalues, a **spiral**, as in Worked example 12.2; it spirals in when $T < 0$ and out when $T > 0$. On the line $T = 0$ the eigenvalues are purely imaginary and the solutions go round closed curves forever: a **center**.
- On the parabola $T^2 = 4D$ the eigenvalue is repeated; on the line $D = 0$ (with $T \neq 0$) one eigenvalue is zero and the other is $T$, and there is a whole line of steady states, as in Worked example 12.1.

<!-- visual:f12-3 -->

Figure f12-3 draws this map. The parabola $D = T^2/4$ separates nodes from spirals, the horizontal axis separates saddles from everything else, and the stable region of Theorem 12.2 is the upper-left quarter. The marked points are matrices from this chapter: Worked example 12.2 at $(-2, 5)$ is a stable spiral; Lecture 23's counterexample at $(-1, -2)$ is a saddle; Worked example 12.1 at $(-4, 0)$ lies on the line of steady states.

<!-- visual:i12-1 -->

The phase-portrait explorer i12-1 turns the map into an experiment. Type the four entries of a 2 by 2 matrix, or pick a preset, and it draws the solution curves $\mathbf{u}(t) = e^{At}\mathbf{u}(0)$ from several starting points, together with the real eigenvector lines. The readouts show the trace, the determinant, the eigenvalues and the classification. Try the default spiral of Worked example 12.2, then change the entry $a_{11}$ from $-1$ to $1$: the trace becomes 0, the spiral closes into a center, and the classification readout changes from "stable spiral" to "center". Push it further, to $a_{11} = 2$, and the spiral opens outwards (trace 1, determinant 2). Then try the preset "saddle" and drag the starting points across the eigenvector lines.

> **Limitation: not enough eigenvectors**
>
> Theorem 12.1 assumed $n$ independent eigenvectors, as Lecture 23 is careful to say. When an eigenvalue is repeated with too few eigenvectors, a new kind of solution appears: $te^{\lambda t}$ times a vector, as well as $e^{\lambda t}$ times a vector (the ZoomNotes list this special case). For example $du_1/dt = u_2$, $du_2/dt = 0$, with $A = \begin{bmatrix} 0 & 1\\ 0 & 0 \end{bmatrix}$ and the double eigenvalue $0$, has the solutions $u_2 = b$ and $u_1 = a + bt$: the factor $t$ makes $u_1$ grow without bound, although the only eigenvalue has real part zero. When the real part is negative, $te^{\lambda t}$ still tends to zero, because the exponential wins, so part (a) of the theorem remains true; it is the borderline cases that change. Section 12.4 shows where the factor $t$ comes from, and Chapter 15 (similar matrices and the Jordan form) treats such matrices in general.

## 12.4 The exponential of a matrix

### The solution matrix

For one equation the solution is $u(t) = e^{at}u(0)$: a number $e^{at}$ times the start. For a system we would like the same form,

$$
\mathbf{u}(t) = e^{At}\,\mathbf{u}(0),
$$

with a *matrix* $e^{At}$ that carries every starting vector to the solution at time $t$. Lecture 23 asks the obvious question: what can it mean to raise $e$ to a matrix? The answer is the power series. For numbers, $e^x = 1 + x + \frac{x^2}{2!} + \frac{x^3}{3!} + \cdots$, with $n! = 1\cdot 2\cdots n$. For matrices, replace $1$ by $I$ and $x$ by $At$:

$$
e^{At} = I + At + \frac{(At)^2}{2!} + \frac{(At)^3}{3!} + \cdots = \sum_{n=0}^{\infty}\frac{A^nt^n}{n!} .
$$

Every term is an $n$ by $n$ matrix, and the sum is taken entry by entry.

**The series always converges.** Strang's reason is that we divide by the factorials, which grow faster than any powers (18.06, Lecture 23). To make that precise, let $m$ be the largest absolute value of an entry of $A$ (an $n$ by $n$ matrix). Each entry of $A^2$ is a sum of $n$ products of two entries of $A$, so it is at most $nm^2$ in absolute value; each entry of $A^3$ is at most $n\cdot m\cdot nm^2 = n^2m^3$; and in general every entry of $A^k$ is at most $n^{k-1}m^k \le (nm)^k$. So the entries of the $k$-th term are at most $(nm|t|)^k/k!$, and these numbers add up to the finite number $e^{nm|t|}$. Each entry of $e^{At}$ is therefore an absolutely convergent series. Contrast the geometric series $I + At + (At)^2 + \cdots$, without factorials, which Lecture 23 mentions as a side comment: it equals $(I - At)^{-1}$, but only when the eigenvalues of $At$ are smaller than 1 in absolute value; otherwise it blows up.

**It solves the equation.** Differentiating the series term by term (allowed for such power series, a fact from analysis that we use without proof),

$$
\frac{d}{dt}e^{At} = A + \frac{2A^2t}{2!} + \frac{3A^3t^2}{3!} + \cdots = A\left(I + At + \frac{(At)^2}{2!} + \cdots\right) = Ae^{At} .
$$

Each term $kA^kt^{k-1}/k!$ equals $A\cdot A^{k-1}t^{k-1}/(k-1)!$, which is why one factor $A$ comes out in front. Also $e^{A\cdot 0} = I$. So $\mathbf{u}(t) = e^{At}\mathbf{u}(0)$ satisfies $d\mathbf{u}/dt = A\mathbf{u}$ and starts at $\mathbf{u}(0)$. This works for *every* square matrix $A$, diagonalizable or not.

It is also the *only* solution, again for every square $A$. The same differentiation, with $A$ replaced by $-A$, gives $\frac{d}{dt}e^{-At} = -Ae^{-At}$, and $A$ commutes with $e^{-At}$ because $A$ commutes with every term of its series. If $\mathbf{u}(t)$ is any solution, the product rule gives
$$
\frac{d}{dt}\left(e^{-At}\mathbf{u}\right) = -Ae^{-At}\mathbf{u} + e^{-At}A\mathbf{u} = \mathbf{0},
$$
so $e^{-At}\mathbf{u}(t)$ is constant, equal to $\mathbf{u}(0)$, and $\mathbf{u}(t) = e^{At}\mathbf{u}(0)$ once we know that $e^{At}$ undoes $e^{-At}$. That $e^{At}$ does undo $e^{-At}$ follows from the same computation: $\frac{d}{dt}\left(e^{-At}e^{At}\right) = -Ae^{-At}e^{At} + e^{-At}Ae^{At} = 0$, so $e^{-At}e^{At}$ is constant, and its value at $t = 0$ is $I$. Hence $e^{-At}e^{At} = I$ and $e^{At}$ is always invertible.

### Computing e^{At} with eigenvalues

If $A = S\Lambda S^{-1}$, every power is $A^n = S\Lambda^nS^{-1}$ (Section 11.8), and the identity can be written $I = SS^{-1}$. Lecture 23 then pulls $S$ out on the left and $S^{-1}$ out on the right of every term:

$$
e^{At} = SS^{-1} + S\Lambda S^{-1}t + \frac{S\Lambda^2S^{-1}t^2}{2!} + \cdots = S\left(I + \Lambda t + \frac{(\Lambda t)^2}{2!} + \cdots\right)S^{-1} = Se^{\Lambda t}S^{-1} .
$$

The exponential of a diagonal matrix is diagonal, because every power of $\Lambda t$ is diagonal and the series runs separately down each diagonal position:

$$
e^{\Lambda t} = \begin{bmatrix} e^{\lambda_1t} & & \\ & \ddots & \\ & & e^{\lambda_nt} \end{bmatrix} .
$$

So $e^{At}\mathbf{u}(0) = Se^{\Lambda t}S^{-1}\mathbf{u}(0) = Se^{\Lambda t}\mathbf{c}$, which is the eigenvector recipe of Section 12.2 written as one matrix product. The eigenvalues of $e^{At}$ are $e^{\lambda_it}$, with the same eigenvectors as $A$; and $e^{At} \to 0$ exactly when every $e^{\lambda_it} \to 0$, that is when every real part is negative, as Lecture 23 concludes. The series definition needs no assumption; the formula $Se^{\Lambda t}S^{-1}$ needs $n$ independent eigenvectors, a restriction Lecture 23 repeats once more.

> **Worked example 12.3: e^{At} two ways**
>
> Let $A = \begin{bmatrix} 0 & 2\\ 0 & -2 \end{bmatrix}$.
>
> **By the series.** $A^2 = \begin{bmatrix} 0 & -4\\ 0 & 4 \end{bmatrix} = -2A$. Then $A^3 = -2A^2 = 4A$, and in general $A^n = (-2)^{n-1}A$ for $n \ge 1$. So
>
> $e^{At} = I + A\left(t + \frac{(-2)t^2}{2!} + \frac{(-2)^2t^3}{3!} + \cdots\right) = I + A\cdot\frac{1 - e^{-2t}}{2}$,
>
> because the bracket is $-\frac12\left(-2t + \frac{(-2t)^2}{2!} + \frac{(-2t)^3}{3!} + \cdots\right) = -\frac12\left(e^{-2t} - 1\right)$. Multiplying out, $e^{At} = \begin{bmatrix} 1 & 1 - e^{-2t}\\ 0 & e^{-2t} \end{bmatrix}$.
>
> **By eigenvalues.** $A$ is triangular with eigenvalues $0$ and $-2$. For $0$: $2x_2 = 0$ gives $(1, 0)$. For $-2$: $A + 2I = \begin{bmatrix} 2 & 2\\ 0 & 0 \end{bmatrix}$ gives $(1, -1)$. So $S = \begin{bmatrix} 1 & 1\\ 0 & -1 \end{bmatrix}$, and $S^{-1} = S$ (check: $S^2 = I$). Then $Se^{\Lambda t} = \begin{bmatrix} 1 & e^{-2t}\\ 0 & -e^{-2t} \end{bmatrix}$ and $Se^{\Lambda t}S^{-1} = \begin{bmatrix} 1 & 1 - e^{-2t}\\ 0 & e^{-2t} \end{bmatrix}$. The two methods agree.
>
> **Checks.** At $t = 0$ the matrix is $I$. Its derivative is $\begin{bmatrix} 0 & 2e^{-2t}\\ 0 & -2e^{-2t} \end{bmatrix}$, which at $t = 0$ is $A$, as $\frac{d}{dt}e^{At} = Ae^{At}$ requires. As $t \to \infty$, $e^{At} \to \begin{bmatrix} 1 & 1\\ 0 & 0 \end{bmatrix}$: the eigenvalue $0$ leaves a steady state, the eigenvalue $-2$ fades.

### Where the factor t comes from

The series also explains the extra solutions in the limitation callout of Section 12.3. If $N = \begin{bmatrix} 0 & 1\\ 0 & 0 \end{bmatrix}$, then $N^2 = 0$, so the series stops after two terms: $e^{Nt} = I + Nt = \begin{bmatrix} 1 & t\\ 0 & 1 \end{bmatrix}$. For $A = \begin{bmatrix} \lambda & 1\\ 0 & \lambda \end{bmatrix} = \lambda I + N$, the two pieces commute, and (Beyond the course: for commuting matrices $e^{(B + C)t} = e^{Bt}e^{Ct}$)

$$
e^{At} = e^{\lambda t}e^{Nt} = e^{\lambda t}\begin{bmatrix} 1 & t\\ 0 & 1 \end{bmatrix} .
$$

There is the term $te^{\lambda t}$. It is the continuous-time partner of the entry $k\lambda^{k-1}$ in the powers of Section 11.8.

> **Warning: e^{A}e^{B} is usually not e^{A+B}**
>
> For numbers $e^ae^b = e^{a + b}$, but the proof uses $ab = ba$. For the matrices $N_1 = \begin{bmatrix} 0 & 1\\ 0 & 0 \end{bmatrix}$ and $N_2 = \begin{bmatrix} 0 & 0\\ 1 & 0 \end{bmatrix}$ of Section 11.5, $e^{N_1}e^{N_2} = \begin{bmatrix} 1 & 1\\ 0 & 1 \end{bmatrix}\begin{bmatrix} 1 & 0\\ 1 & 1 \end{bmatrix} = \begin{bmatrix} 2 & 1\\ 1 & 1 \end{bmatrix}$, while $e^{N_1 + N_2}$ is the symmetric matrix with entries $\cosh 1 \approx 1.543$ on the diagonal and $\sinh 1 \approx 1.175$ off it. The rule does hold when $AB = BA$, and in particular $e^{-At}e^{At} = I$, so $e^{At}$ is always invertible (Problem Set 8 uses this for antisymmetric matrices).

## 12.5 Second-order equations

### From one equation to a system

Newton's law makes acceleration, a second derivative, the natural quantity in mechanics. The basic example is a mass on a spring with friction:

$$
y'' + by' + ky = 0 ,
$$

where $y(t)$ is the displacement, primes are time derivatives, $b \ge 0$ measures the damping and $k > 0$ the stiffness (after dividing by the mass). Lecture 23 ends with this equation and turns it into a first-order system "just the way I did for Fibonacci": make the unknown a vector, $\mathbf{u} = (y', y)$, and add the trivial equation $y' = y'$:

$$
\frac{d}{dt}\begin{bmatrix} y'\\ y \end{bmatrix} = \begin{bmatrix} -b & -k\\ 1 & 0 \end{bmatrix}\begin{bmatrix} y'\\ y \end{bmatrix} .
$$

The first row is the differential equation, $y'' = -by' - ky$; the second row says $y' = y'$. The eigenvalues come from

$$
\det\begin{bmatrix} -b - \lambda & -k\\ 1 & -\lambda \end{bmatrix} = (-b - \lambda)(-\lambda) + k = \lambda^2 + b\lambda + k = 0 ,
$$

which is exactly what we get by substituting $y = e^{\lambda t}$ into $y'' + by' + ky = 0$ and dividing by $e^{\lambda t}$. The eigenvectors are $(\lambda, 1)$, because the second component of $\mathbf{u} = e^{\lambda t}(\lambda, 1)$ is $y = e^{\lambda t}$ and the first is its derivative. Lecture 23 notes that the same construction turns an equation of order 5 into a 5 by 5 system, with the coefficients of the equation in the first row and ones just below the diagonal; such matrices are called *companion matrices*.

> **Worked example 12.4: a damped spring**
>
> Solve $y'' + 2y' + 5y = 0$ with $y(0) = 1$ and $y'(0) = 0$: the mass is pulled to $y = 1$ and released from rest.
>
> **The matrix.** $A = \begin{bmatrix} -2 & -5\\ 1 & 0 \end{bmatrix}$, with trace $-2$ and determinant $5$. By Theorem 12.2 the system is stable. Its characteristic equation is $\lambda^2 + 2\lambda + 5 = 0$, so $\lambda = -1 \pm 2i$: the same eigenvalues as the spiral of Worked example 12.2, which had the same trace and determinant.
>
> **Real solutions.** The complex solutions $e^{(-1 \pm 2i)t}$ combine into the real ones $e^{-t}\cos 2t$ and $e^{-t}\sin 2t$ (real and imaginary parts), so $y = e^{-t}(C_1\cos 2t + C_2\sin 2t)$.
>
> **The constants.** $y(0) = C_1 = 1$. Differentiating, $y' = -e^{-t}(C_1\cos 2t + C_2\sin 2t) + e^{-t}(-2C_1\sin 2t + 2C_2\cos 2t)$, so $y'(0) = -C_1 + 2C_2 = 0$ and $C_2 = \frac12$. Therefore
>
> $y(t) = e^{-t}\left(\cos 2t + \tfrac12\sin 2t\right)$.
>
> **Check.** Write $c = \cos 2t$, $s = \sin 2t$. Then $y = e^{-t}(c + \frac12s)$, $y' = e^{-t}(-c - \frac12s - 2s + c) = -\frac52e^{-t}s$, and $y'' = \frac52e^{-t}s - 5e^{-t}c$. So $y'' + 2y' + 5y = e^{-t}\left(\frac52s - 5c - 5s + 5c + \frac52s\right) = 0$.
>
> **What it means.** The mass oscillates with angular frequency 2 (period $\pi$) inside the shrinking envelope $\pm\frac{\sqrt5}{2}e^{-t}$. The real part $-1$ of the eigenvalues is the damping rate, the imaginary part $2$ the frequency. The vector $(y', y)$ moves on a spiral like the one in Worked example 12.2: two different matrices with the same eigenvalues produce the same kind of motion.

The three classical cases of the spring are the three regions of the map in Figure f12-3. With $b^2 > 4k$ (strong friction) the eigenvalues are real and negative and the mass creeps back without oscillating (a stable node; Exercise 8). With $b^2 < 4k$ the eigenvalues are complex and the mass oscillates while it settles (a stable spiral, as above). With $b^2 = 4k$ the eigenvalue $-b/2$ is repeated with the single eigenvector $(\lambda, 1)$, and the second solution is $te^{\lambda t}$, the factor $t$ of Section 12.4 (Exercise 9). Without friction, $b = 0$, the eigenvalues $\pm i\sqrt{k}$ are purely imaginary and the mass oscillates forever: a center. The undamped spring $y'' + 4y = 0$ has $A = \begin{bmatrix} 0 & -4\\ 1 & 0 \end{bmatrix}$ and $\lambda = \pm 2i$; Quiz 3 asks for the solution of a system of this kind (Exercise 3).

### Stepping through time

A computer cannot follow $t$ continuously; it takes steps of length $\Delta t$ and replaces the differential equation by a difference equation $\mathbf{U}_{n+1} = G\mathbf{U}_n$, where $\mathbf{U}_n$ approximates $\mathbf{u}(n\,\Delta t)$ and $G$ is a *step matrix*. By Chapter 11 the computed values stay bounded only if the eigenvalues of $G$ satisfy $|\lambda| \le 1$. Problem Set 8 explores this for the undamped spring $y'' = -y$, whose exact solutions $\cos t$ and $\sin t$ go round a circle forever.

The simplest method, forward Euler, steps $Y_{n+1} = Y_n + \Delta t\,Z_n$ and $Z_{n+1} = Z_n - \Delta t\,Y_n$, where $Z$ approximates $y'$. Its step matrix $\begin{bmatrix} 1 & \Delta t\\ -\Delta t & 1 \end{bmatrix}$ has eigenvalues $1 \pm i\,\Delta t$, of absolute value $\sqrt{1 + \Delta t^2} > 1$. However small the step, the computed points spiral slowly outwards instead of going round the circle. With $\Delta t = 0.1$ each step multiplies the distance from the origin by about $1.005$, and after $2\pi/0.1 \approx 63$ steps (one period) the radius has grown by about 37%. (This example goes beyond the problem set, which studies better methods.)

The "leapfrog" method of Problem Set 8 uses the new $Y$ at once: $Y_{n+1} = Y_n + \Delta t\,Z_n$, then $Z_{n+1} = Z_n - \Delta t\,Y_{n+1}$. Substituting the first equation into the second gives the step matrix

$$
G = \begin{bmatrix} 1 & \Delta t\\ -\Delta t & 1 - (\Delta t)^2 \end{bmatrix}, \qquad \det G = 1 - (\Delta t)^2 + (\Delta t)^2 = 1 .
$$

Its eigenvalues multiply to 1, and for $\Delta t < 2$ they are a complex conjugate pair, so both have absolute value exactly 1: the computed points neither spiral in nor out. The problem set works through the cases $\Delta t = 1$ (where $G^6 = I$), $\Delta t = \sqrt2$ (where $G^4 = I$), $\Delta t = 2$ (the border of instability) and $\Delta t = 3$ (explosion); Exercise 10 does the same for $\Delta t = \sqrt3$, $2$ and $3$. The lesson for numerical work: a method for $d\mathbf{u}/dt = A\mathbf{u}$ should have a step matrix whose eigenvalues stay in the unit circle when the eigenvalues of $A$ lie in the left half-plane, and Figure f12-2 shows the two regions side by side.

## 12.6 Markov matrices

### Probabilities that move

Return to steps, $\mathbf{u}_{k+1} = A\mathbf{u}_k$, but now let $\mathbf{u}_k$ record how a fixed population, or a total probability of 1, is divided among several states, and let $A$ record the fractions that move from each state to each other state in one step. Lecture 24 opens with such matrices, and they are among the most widely used matrices in applications.

> **Definition: Markov matrix**
>
> A square matrix $A$ is a **Markov matrix** if every entry is nonnegative ($a_{ij} \ge 0$) and the entries in every column add to 1.

The entry $a_{ij}$ is the fraction of whatever is in state $j$ that moves to state $i$ in one step (or the probability of that move). The entries are fractions, so they are not negative; and everything in state $j$ goes somewhere, so column $j$ adds to 1. Lecture 24 also comments on a convention: many applications work with row vectors instead, multiplying the matrix from the left, so in other textbooks the Markov matrices are the transposes of ours and their rows add to 1.

Two properties are immediate. First, **the total is conserved**: if $\mathbf{1} = (1, 1, \dots, 1)$, the column sums equal to 1 say $\mathbf{1}^{\mathsf T}A = \mathbf{1}^{\mathsf T}$, so the total of $A\mathbf{u}$ is $\mathbf{1}^{\mathsf T}A\mathbf{u} = \mathbf{1}^{\mathsf T}\mathbf{u}$, the total of $\mathbf{u}$. Second, **powers of a Markov matrix are Markov matrices**: $A^2$ has nonnegative entries (sums of products of nonnegative numbers) and $\mathbf{1}^{\mathsf T}A^2 = \mathbf{1}^{\mathsf T}A = \mathbf{1}^{\mathsf T}$, and the same argument works for every power (Problem Set 8 asks for this proof for $A^2$).

### The eigenvalue 1 and the steady state

Lecture 24 lists the key facts: $\lambda = 1$ is an eigenvalue, and no eigenvalue is larger than 1 in absolute value. We prove both.

> **Theorem 12.3 (eigenvalues of a Markov matrix)**
>
> If $A$ is a Markov matrix, then (a) $\lambda = 1$ is an eigenvalue of $A$, and (b) every eigenvalue satisfies $|\lambda| \le 1$.

**Proof of (a).** This is Lecture 24's argument. Every column of $A - I$ adds to $1 - 1 = 0$. So adding up all the rows of $A - I$ gives the zero row: the rows are dependent, $A - I$ is singular, and 1 is an eigenvalue. In the language of the four subspaces, $(A - I)^{\mathsf T}\mathbf{1} = \mathbf{0}$, so $\mathbf{1}$ is in the left null space of $A - I$. Strang adds a second view: $A^{\mathsf T}\mathbf{1} = \mathbf{1}$ says that 1 is an eigenvalue of $A^{\mathsf T}$, and $A$ and $A^{\mathsf T}$ always have the same eigenvalues, because $\det(A^{\mathsf T} - \lambda I) = \det(A - \lambda I)$ (Property 10 of Chapter 10). The eigenvector of $A$ itself is different, and it is the one that matters.

**Proof of (b).** Lecture 24 states this without proof. Let $A\mathbf{x} = \lambda\mathbf{x}$ with $\mathbf{x} \neq \mathbf{0}$ (possibly complex). Take absolute values in component $i$ and use the triangle inequality, $|z_1 + \cdots + z_n| \le |z_1| + \cdots + |z_n|$, together with $a_{ij} \ge 0$:

$$
|\lambda|\,|x_i| = \Big|\sum_j a_{ij}x_j\Big| \le \sum_j a_{ij}|x_j| .
$$

Now add these inequalities over all $i$ and exchange the order of summation. Each column sum $\sum_i a_{ij}$ is 1, so

$$
|\lambda|\sum_i |x_i| \le \sum_j\Big(\sum_i a_{ij}\Big)|x_j| = \sum_j |x_j| .
$$

Since $\mathbf{x} \neq \mathbf{0}$, the sum $\sum|x_j|$ is positive, and dividing by it gives $|\lambda| \le 1$. $\square$

Now apply Chapter 11. If $A$ has $n$ independent eigenvectors, with $\lambda_1 = 1$ and all other $|\lambda_i| < 1$, then

$$
\mathbf{u}_k = A^k\mathbf{u}_0 = c_1\mathbf{x}_1 + c_2\lambda_2^k\mathbf{x}_2 + \cdots + c_n\lambda_n^k\mathbf{x}_n \;\longrightarrow\; c_1\mathbf{x}_1 .
$$

The limit is the **steady state**: an eigenvector for $\lambda = 1$, since $A(c_1\mathbf{x}_1) = c_1\mathbf{x}_1$, and its total equals the total of $\mathbf{u}_0$, because the total never changes. Lecture 24 contrasts this with Section 12.1: for powers the steady state comes from $\lambda = 1$, while a zero eigenvalue kills its part at the first step; for differential equations the steady state comes from $\lambda = 0$.

Two further facts are true but need more theory, and Lecture 24 also states them without proof. If every entry of $A$ is *positive*, then the eigenvector $\mathbf{x}_1$ can be chosen with all components positive, $\lambda = 1$ is not repeated, and every other eigenvalue has $|\lambda| < 1$ (Beyond the course: this is part of the Perron-Frobenius theorem). With zero entries allowed there are exceptions: the identity matrix keeps every state, so every vector is steady; and the exchange matrix $\begin{bmatrix} 0 & 1\\ 1 & 0 \end{bmatrix}$, also a Markov matrix, has the eigenvalue $-1$ and swaps the two states forever without settling down.

> **Worked example 12.5: migration between city and countryside**
>
> Each year 10% of the people living in a city move to the surrounding countryside, and 15% of the countryside population moves to the city. With $\mathbf{u}_k = (\text{city}, \text{countryside})$ in thousands of people,
>
> $\mathbf{u}_{k+1} = A\mathbf{u}_k$ with $A = \begin{bmatrix} 0.90 & 0.15\\ 0.10 & 0.85 \end{bmatrix}$.
>
> Column 1 says what happens to city dwellers (90% stay, 10% leave), column 2 what happens to country dwellers (15% leave for the city, 85% stay). Both columns add to 1. Start with $\mathbf{u}_0 = (1000, 0)$.
>
> **Eigenvalues.** $\lambda_1 = 1$ (Markov). The trace is $1.75$, so $\lambda_2 = 0.75$. Check with the determinant: $0.90\cdot 0.85 - 0.15\cdot 0.10 = 0.765 - 0.015 = 0.75 = 1\cdot 0.75$.
>
> **Eigenvectors.** $A - I = \begin{bmatrix} -0.10 & 0.15\\ 0.10 & -0.15 \end{bmatrix}$ gives $0.10x_1 = 0.15x_2$, so $\mathbf{x}_1 = (3, 2)$: positive, as promised. $A - 0.75I = \begin{bmatrix} 0.15 & 0.15\\ 0.10 & 0.10 \end{bmatrix}$ gives $\mathbf{x}_2 = (1, -1)$, whose components add to zero (every eigenvector with $\lambda \neq 1$ has total 0, since the total is multiplied by 1 and by $\lambda$ at once).
>
> **The c's.** $c_1(3, 2) + c_2(1, -1) = (1000, 0)$. The totals give $5c_1 = 1000$, so $c_1 = 200$, and then $c_2 = 1000 - 600 = 400$.
>
> **The solution.** $\mathbf{u}_k = 200(3, 2) + 400(0.75)^k(1, -1) = (600 + 400\cdot 0.75^k,\ 400 - 400\cdot 0.75^k)$.
>
> **Check.** $\mathbf{u}_1 = (900, 100)$, and directly $A(1000, 0) = (900, 100)$. $\mathbf{u}_2 = (825, 175)$, and directly $A(900, 100) = (810 + 15,\ 90 + 85) = (825, 175)$. After ten years $0.75^{10} \approx 0.0563$ and $\mathbf{u}_{10} \approx (622.5, 377.5)$.
>
> **The steady state.** $\mathbf{u}_k \to (600, 400)$: 60% in the city and 40% in the countryside, whatever the start, because only the total enters $c_1$. The powers $A^k$ approach the matrix $\begin{bmatrix} 0.6 & 0.6\\ 0.4 & 0.4 \end{bmatrix}$, whose columns are both the steady state. The approach is geometric with ratio $0.75$, the second eigenvalue: the distance from the steady state falls by a quarter every year.

Lecture 24's example is of exactly this kind, with two states (California and Massachusetts), a thousand people starting in one state, and the steady state read off from the eigenvector for $\lambda = 1$. Strang also notes the model's severe limitation: the same matrix acts every year, so the fractions that move never change. Real migration rates do change, and a model with a fixed matrix is a first approximation.

<!-- visual:i12-2 -->

The Markov explorer i12-2 runs this migration step by step. Two sliders set the fraction $p$ that leaves state 1 and the fraction $q$ that leaves state 2 each step, so $A = \begin{bmatrix} 1 - p & q\\ p & 1 - q \end{bmatrix}$; a third sets the starting split. Press "step" and watch the two populations move towards the dashed steady-state levels. The readouts give the second eigenvalue $1 - p - q$ and the steady state $\frac{1}{p + q}(q, p)$ times the total (Exercise 12 derives both). Three settings are worth trying: $p + q = 1$, where the second eigenvalue is 0 and the steady state is reached in one step; $p$ and $q$ both close to 1, where the second eigenvalue is close to $-1$ and the populations swing back and forth; and $p = q = 0$, where nobody moves and every starting split is already steady.

### Markov chains in continuous time

People and probabilities can also flow continuously. Problem Set 8 describes the Markov differential equation $d\mathbf{u}/dt = (A - I)\mathbf{u}$ with $A$ a Markov matrix: the matrix $B = A - I$ has nonnegative entries off the diagonal and columns adding to zero, so the total is again conserved and $B$ has the eigenvalue 0. If the other eigenvalues $\mu$ of $A$ satisfy $|\mu| < 1$, the other eigenvalues $\mu - 1$ of $B$ have negative real part, and Theorem 12.1(b) gives a steady state (for $A = I$, where nothing moves, there are more zero eigenvalues and every vector is steady). The compartment model of Worked example 12.1 is of this type: its matrix $\begin{bmatrix} -3 & 1\\ 3 & -1 \end{bmatrix}$ has columns adding to zero and positive off-diagonal entries. The bridge between the two halves of the chapter is the matrix exponential: $e^{Bt}$ is a Markov matrix for every $t \ge 0$ (Beyond the course; Exercise 14 checks the eigenvalues in an example).

Beyond the course, Markov matrices appear wherever a system jumps at random between states: weather models, queues, genetics, the board game Snakes and Ladders, and web search. The ranking method behind early Google search, PageRank, treats a random surfer clicking links as a Markov chain on all web pages and ranks each page by its component in the steady-state eigenvector, computed by repeated multiplication, the power method of Section 11.8.

## 12.7 Fourier series: projections onto orthogonal functions

### Expanding in an orthonormal basis

The second half of Lecture 24 returns to the projection chapters. If $\mathbf{q}_1, \dots, \mathbf{q}_n$ is an orthonormal basis of $\mathbb{R}^n$ (Chapter 9), every vector $\mathbf{v}$ is a combination $\mathbf{v} = x_1\mathbf{q}_1 + \cdots + x_n\mathbf{q}_n$, and the coefficients are easy to find. Take the dot product of both sides with $\mathbf{q}_1$: every term $x_j\mathbf{q}_1^{\mathsf T}\mathbf{q}_j$ with $j \neq 1$ is zero by orthogonality, and $\mathbf{q}_1^{\mathsf T}\mathbf{q}_1 = 1$, so

$$
x_1 = \mathbf{q}_1^{\mathsf T}\mathbf{v}, \qquad\text{and in general}\qquad x_i = \mathbf{q}_i^{\mathsf T}\mathbf{v} .
$$

In matrix language, $Q\mathbf{x} = \mathbf{v}$ and $\mathbf{x} = Q^{-1}\mathbf{v} = Q^{\mathsf T}\mathbf{v}$. If the basis is orthogonal but not normalized, the same dot product gives $x_i = \mathbf{q}_i^{\mathsf T}\mathbf{v}/\mathbf{q}_i^{\mathsf T}\mathbf{q}_i$. Strang's comment is that the key ingredient is the orthonormality of the $\mathbf{q}$ vectors, and that this is what Fourier series are built on (18.06, Lecture 24).

### Functions as vectors

Joseph Fourier's idea, in Lecture 24's telling, was to do the same thing in a space whose vectors are *functions*. Consider functions $f(x)$ that are periodic with period $2\pi$, so $f(x + 2\pi) = f(x)$, and look at them on the interval from $0$ to $2\pi$. They can be added and multiplied by numbers, so they form a vector space, but an infinite-dimensional one: no finite list of functions can produce all the others.

To speak of orthogonality we need a dot product. For vectors, $\mathbf{v}^{\mathsf T}\mathbf{w} = v_1w_1 + \cdots + v_nw_n$ multiplies matching components and adds. A function has a "component" $f(x)$ at every point $x$, a continuum of them, and the continuous analogue of adding is integrating. So the **inner product** of two functions is

$$
(f, g) = \int_0^{2\pi} f(x)\,g(x)\,dx ,
$$

the **length** of $f$ is $\|f\| = \sqrt{(f, f)}$, and $f$ and $g$ are **orthogonal** when $(f, g) = 0$. These definitions have the properties we used for vectors: $(f, g) = (g, f)$, the inner product is linear in each function, and $(f, f) > 0$ unless $f$ is zero (for continuous $f$).

The functions of the Fourier basis are

$$
1,\ \cos x,\ \sin x,\ \cos 2x,\ \sin 2x,\ \cos 3x,\ \sin 3x,\ \dots
$$

and Lecture 24 checks one case of their orthogonality: $\int_0^{2\pi}\sin x\cos x\,dx = \left[\tfrac12\sin^2x\right]_0^{2\pi} = 0$. The rest follow from the product formulas of trigonometry. For whole numbers $m, n \ge 0$,

$$
\cos mx\cos nx = \tfrac12\left[\cos(m - n)x + \cos(m + n)x\right], \qquad \sin mx\cos nx = \tfrac12\left[\sin(m + n)x + \sin(m - n)x\right],
$$

$$
\sin mx\sin nx = \tfrac12\left[\cos(m - n)x - \cos(m + n)x\right],
$$

and over a full period $\int_0^{2\pi}\cos kx\,dx = 0$ and $\int_0^{2\pi}\sin kx\,dx = 0$ for every whole number $k \neq 0$ (each is a whole number of complete waves, with as much area above the axis as below). So every pair of different functions in the list is orthogonal. The lengths are not 1: $\int_0^{2\pi}1\,dx = 2\pi$, and for $n \ge 1$, $\int_0^{2\pi}\cos^2nx\,dx = \int_0^{2\pi}\sin^2nx\,dx = \pi$ (the product formula with $m = n$ gives $\frac12[1 + \cos 2nx]$ and $\frac12[1 - \cos 2nx]$). The basis is orthogonal, and dividing by the lengths would make it orthonormal.

### The Fourier coefficients

The **Fourier series** of $f$ is the expansion

$$
f(x) = a_0 + a_1\cos x + b_1\sin x + a_2\cos 2x + b_2\sin 2x + \cdots .
$$

To find $a_1$, Lecture 24 does exactly what we did for vectors: take the inner product of both sides with $\cos x$, that is, multiply by $\cos x$ and integrate from $0$ to $2\pi$. Every term on the right except $a_1\cos x$ gives zero by orthogonality, so $\int_0^{2\pi}f(x)\cos x\,dx = a_1\int_0^{2\pi}\cos^2x\,dx = a_1\pi$. The same step with each basis function gives all the coefficients:

$$
a_0 = \frac{1}{2\pi}\int_0^{2\pi}f(x)\,dx, \qquad a_n = \frac{1}{\pi}\int_0^{2\pi}f(x)\cos nx\,dx, \qquad b_n = \frac{1}{\pi}\int_0^{2\pi}f(x)\sin nx\,dx \quad (n \ge 1).
$$

The coefficient $a_0$ is the average value of $f$, as Lecture 24 observes. Each formula is the vector formula $x_i = \mathbf{q}_i^{\mathsf T}\mathbf{v}/\mathbf{q}_i^{\mathsf T}\mathbf{q}_i$ in disguise: the inner product with the basis function, divided by its squared length $2\pi$ or $\pi$. Lecture 24 calls this Euler's famous formula, or perhaps Fourier's, and ends with the remark that a Fourier series is exactly an expansion in an orthonormal basis. Strictly speaking the basis is orthogonal rather than orthonormal, since its squared lengths are $2\pi$ and $\pi$; that is why the formulas divide by them.

> **Worked example 12.6: the square wave**
>
> Let $f(x) = 1$ for $0 < x < \pi$ and $f(x) = -1$ for $\pi < x < 2\pi$, repeated with period $2\pi$. (The values at the jumps do not affect the integrals.)
>
> **The constant and cosine terms.** The average of $f$ is $0$, so $a_0 = 0$. For $n \ge 1$, $a_n = \frac1\pi\left[\int_0^\pi\cos nx\,dx - \int_\pi^{2\pi}\cos nx\,dx\right] = \frac1\pi\left[\frac{\sin nx}{n}\Big|_0^\pi - \frac{\sin nx}{n}\Big|_\pi^{2\pi}\right] = 0$, because $\sin$ vanishes at every multiple of $\pi$.
>
> **The sine terms.** $b_n = \frac1\pi\left[\int_0^\pi\sin nx\,dx - \int_\pi^{2\pi}\sin nx\,dx\right]$. Since $\int\sin nx\,dx = -\frac{\cos nx}{n}$, the first integral is $\frac{1 - \cos n\pi}{n}$ and the second is $\frac{\cos n\pi - 1}{n}$. So $b_n = \frac{2(1 - \cos n\pi)}{n\pi}$. With $\cos n\pi = (-1)^n$: $b_n = \frac{4}{n\pi}$ for odd $n$ and $b_n = 0$ for even $n$.
>
> **The series.** $f(x) = \dfrac{4}{\pi}\left(\sin x + \dfrac{\sin 3x}{3} + \dfrac{\sin 5x}{5} + \cdots\right)$.
>
> **A check.** At $x = \pi/2$, where $f = 1$: $\sin\frac{\pi}{2} = 1$, $\sin\frac{3\pi}{2} = -1$, $\sin\frac{5\pi}{2} = 1$, and so on, so the series becomes $\frac4\pi\left(1 - \frac13 + \frac15 - \frac17 + \cdots\right)$. The bracket is a famous series whose sum is $\frac{\pi}{4}$ (Beyond the course: Leibniz's series), so the value is $\frac4\pi\cdot\frac\pi4 = 1$. The partial sums approach it slowly: one term gives $4/\pi \approx 1.273$, two terms $0.849$, ten terms $0.968$.

<!-- visual:f12-4 -->

Figure f12-4 shows the square wave and three partial sums of its series, with 1, 3 and 10 sine terms (up to $\sin x$, $\sin 5x$ and $\sin 19x$). Each partial sum is a smooth wave; adding terms makes it hug the flat parts more closely and steepens it at the jumps. Two things to notice. At the jumps $x = 0$ and $x = \pi$ every partial sum passes through 0, the midpoint of the jump. And next to each jump the partial sums overshoot: the peak of the ten-term sum is about $1.18$, roughly 9% of the jump size above the value 1, and adding more terms moves the overshoot closer to the jump without making it smaller (Beyond the course: the Gibbs phenomenon).

### Fourier series as projection

Why are these coefficients the right ones even when we stop after finitely many terms? Because a truncated Fourier series is an orthogonal projection. Let $V_N$ be the subspace spanned by $1, \cos x, \sin x, \dots, \cos Nx, \sin Nx$, and let $S_N$ be the partial sum of the Fourier series up to frequency $N$. The coefficients were chosen so that $(f - S_N, g) = 0$ for every basis function $g$ of $V_N$: the error is orthogonal to $V_N$. Then for any other function $h$ in $V_N$, the difference $S_N - h$ lies in $V_N$, and by the Pythagorean theorem in function space

$$
\|f - h\|^2 = \|f - S_N\|^2 + \|S_N - h\|^2 \ge \|f - S_N\|^2 .
$$

(The cross term $2(f - S_N, S_N - h)$ vanishes because $f - S_N$ is orthogonal to $V_N$.) So $S_N$ is the closest function to $f$ in $V_N$, in the least-squares sense of Chapter 8: the partial sum minimizes the integral of the squared error. This is the projection of Chapter 8, carried out in a space of functions, and adding a new frequency never changes the coefficients already found, because the basis is orthogonal.

> **Limitation: infinite dimensions bring new questions**
>
> In $\mathbb{R}^n$ an expansion in a basis has finitely many terms and always makes sense. A Fourier series has infinitely many, and new questions appear that linear algebra alone cannot answer: in what sense does the series converge, and to what? For the square wave, the series converges to $f(x)$ at every point except the jumps, where it converges to the midpoint 0, and the overshoot of Figure f12-4 never disappears from the partial sums. Beyond the course, the right setting is the space of functions with finite length $\|f\|$ (a Hilbert space), where the partial sums always converge in the sense that $\|f - S_N\| \to 0$. Analysis courses prove these facts.

Beyond the course, there is a reason why sines and cosines, and not some other orthogonal functions, are the natural basis for so many problems. They are eigenfunctions: $\frac{d^2}{dx^2}\cos nx = -n^2\cos nx$ and $\frac{d^2}{dx^2}\sin nx = -n^2\sin nx$. Just as eigenvectors uncouple $d\mathbf{u}/dt = A\mathbf{u}$, the Fourier basis uncouples equations built from second derivatives, such as the heat equation and the wave equation, and every frequency then evolves by itself, which is how Fourier first used his series. The same idea, with a finite number of sample points, leads to the Fourier matrix and the Fast Fourier Transform of Chapter 14, which underlie digital audio and image compression.

## 12.8 Exercises

The exercises move from reading eigenvalues to proofs and applications. Exercises 3, 5, 6, 10, 11, 12, 13 and 14 are adapted from 18.06 problem sets and exams, as listed in the Sources.

1. Without solving, decide for each matrix whether every solution of $d\mathbf{u}/dt = A\mathbf{u}$ tends to zero, tends to a steady state, blows up for some starts, or keeps oscillating: (a) $\begin{bmatrix} -2 & 1\\ 1 & -2 \end{bmatrix}$, (b) $\begin{bmatrix} 1 & 2\\ 2 & 4 \end{bmatrix}$, (c) $\begin{bmatrix} -1 & 1\\ 1 & -1 \end{bmatrix}$, (d) $\begin{bmatrix} 0 & 1\\ -1 & 0 \end{bmatrix}$, (e) $\begin{bmatrix} -2 & 0\\ 0 & 1 \end{bmatrix}$.
2. Solve $d\mathbf{u}/dt = A\mathbf{u}$ for $A = \begin{bmatrix} 1 & 2\\ 2 & 1 \end{bmatrix}$ and $\mathbf{u}(0) = (3, 1)$, and check your answer at $t = 0$ and in the equation.
3. Let $A = \begin{bmatrix} 0 & -1\\ 9 & 0 \end{bmatrix}$. (a) Find its eigenvalues and eigenvectors, and write $\mathbf{u}(0) = (2, 0)$ as a combination of the eigenvectors. (b) Solve $d\mathbf{u}/dt = A\mathbf{u}$ from this start, as a combination of the eigenvectors and then in real form. (c) After what time does the solution first return to $\mathbf{u}(0)$, and on what curve does it move?
4. (a) For $N = \begin{bmatrix} 0 & 1\\ 0 & 0 \end{bmatrix}$, sum the series for $e^{Nt}$ and solve $d\mathbf{u}/dt = N\mathbf{u}$ with $\mathbf{u}(0) = (a, b)$. (b) Show that $A = \begin{bmatrix} 2 & 1\\ 0 & 2 \end{bmatrix}$ has $e^{At} = e^{2t}\begin{bmatrix} 1 & t\\ 0 & 1 \end{bmatrix}$ by checking that this matrix equals $I$ at $t = 0$ and satisfies $\frac{d}{dt}M(t) = AM(t)$. Why can $A$ not be handled by $Se^{\Lambda t}S^{-1}$?
5. Write $A = \begin{bmatrix} 2 & 4\\ 0 & 0 \end{bmatrix}$ as $S\Lambda S^{-1}$ and compute $e^{At} = Se^{\Lambda t}S^{-1}$. Check that it equals $I$ at $t = 0$ and that its derivative at $t = 0$ is $A$.
6. Let $A^{\mathsf T} = -A$ (antisymmetric). (a) Show that every solution of $d\mathbf{u}/dt = A\mathbf{u}$ keeps its length: $\frac{d}{dt}\|\mathbf{u}\|^2 = 0$. (b) Show from the series that $(e^{At})^{\mathsf T} = e^{-At}$, and conclude that $e^{At}$ is an orthogonal matrix. (c) For $A = \begin{bmatrix} 0 & 2 & 0\\ -2 & 0 & 1\\ 0 & -1 & 0 \end{bmatrix}$, find the eigenvalues, a vector that never moves, and the time after which every solution returns to its start.
7. For which numbers $k$ is $A = \begin{bmatrix} -1 & k\\ 2 & -3 \end{bmatrix}$ stable? What happens at the borderline value of $k$? For which $k$ do the solutions spiral?
8. Solve $y'' + 3y' + 2y = 0$ with $y(0) = 1$, $y'(0) = 0$ by writing it as a first-order system and using eigenvalues. Where does the matrix sit in the map of Figure f12-3?
9. The equation $y'' + 4y' + 4y = 0$ is critically damped. (a) Show that its matrix has a repeated eigenvalue with only one line of eigenvectors. (b) Check that $y = te^{-2t}$ is a solution, and find the solution with $y(0) = 1$, $y'(0) = 0$.
10. The leapfrog method for $y'' = -y$ has the step matrix $G = \begin{bmatrix} 1 & \Delta t\\ -\Delta t & 1 - (\Delta t)^2 \end{bmatrix}$ (Section 12.5). (a) For $\Delta t = \sqrt3$, find the eigenvalues of $G$ and show that $G^3 = I$. (b) For $\Delta t = 2$, show that $\lambda = -1$ is repeated with one line of eigenvectors, and compute $G^2$; how do the powers behave? (c) For $\Delta t = 3$, show that one eigenvalue has $|\lambda| > 1$.
11. Let $A$ and $B$ be $n$ by $n$ Markov matrices. Prove that (a) $AB$ is a Markov matrix, so every power $A^k$ is; (b) the total of $A\mathbf{u}$ equals the total of $\mathbf{u}$; (c) every eigenvector of $A$ whose eigenvalue is not 1 has components adding to zero.
12. Let $A = \begin{bmatrix} 1 - p & q\\ p & 1 - q \end{bmatrix}$ with $0 \le p, q \le 1$ and $p + q > 0$. (a) Find both eigenvalues and eigenvectors. (b) Find the steady state for a total population of 1, and the limit of $A^k$ when $|1 - p - q| < 1$. (c) Apply this to $A = \begin{bmatrix} 0.6 & 0.9\\ 0.4 & 0.1 \end{bmatrix}$. (d) What happens when $p = q = 1$?
13. The Markov matrix $A = \begin{bmatrix} 0.1 & 0.3 & 0.6\\ 0.1 & 0.3 & 0.1\\ 0.8 & 0.4 & 0.3 \end{bmatrix}$ has positive entries. (a) Find the eigenvector for $\lambda = 1$. (b) Use the trace and the determinant to find the other two eigenvalues. (c) Find the limit of $A^k\mathbf{u}_0$ for $\mathbf{u}_0 = (0, 0, 800)$.
14. A Markov differential equation is $d\mathbf{u}/dt = (A - I)\mathbf{u}$. For $A = \begin{bmatrix} 0.7 & 0.4\\ 0.3 & 0.6 \end{bmatrix}$, find the eigenvalues and eigenvectors of $B = A - I$, explain why one eigenvalue is 0, and solve with $\mathbf{u}(0) = (0, 7)$. What is the steady state?
15. (a) Show that $\cos x$ and $\cos 2x$ are orthogonal on $[0, 2\pi]$ and that $\|\cos x\|^2 = \pi$. (b) For $f(x) = 3 + 2\cos x - 5\sin 4x$, use the coefficient formulas to find $a_0$, $a_1$ and $b_4$, and explain why all other coefficients are zero.
16. Find the Fourier series of the sawtooth $f(x) = x$ for $0 < x < 2\pi$, repeated with period $2\pi$. Evaluate the series at $x = \pi/2$ and check it against Worked example 12.6.
17. (Beyond the course: Bessel's inequality and Parseval's identity.) (a) Use the projection property of Section 12.7 to show that for the square wave, $\|S_N\|^2 \le \|f\|^2$, and deduce $1 + \frac19 + \frac1{25} + \cdots + \frac{1}{(2m + 1)^2} \le \frac{\pi^2}{8}$ for every $m$. (b) Compute the left side for $m = 9$ (ten terms) and the squared error $\|f - S_{19}\|^2$.

### Solutions

> **Solution 12.1**
>
> Use the trace $T$ and determinant $D$ (Theorem 12.2), and eigenvalues where needed. (a) $T = -4$, $D = 3$: stable, every solution tends to zero (eigenvalues $-1$ and $-3$). (b) $T = 5$, $D = 0$: eigenvalues $0$ and $5$; the factor $e^{5t}$ blows up every solution whose start has a component along the eigenvector $(1, 2)$ of $\lambda = 5$, while starts on the line of $(2, -1)$ (eigenvalue 0) stay put. (c) $T = -2$, $D = 0$: eigenvalues $0$ and $-2$, so every solution tends to a steady state, a multiple of $(1, 1)$ fixed by the total $u_1 + u_2$, which is conserved. (d) $T = 0$, $D = 1$: eigenvalues $\pm i$, a center; every solution goes round a circle forever, neither decaying nor growing. (e) $T = -1$, $D = -2$: a saddle, Lecture 23's example; the eigenvalue $1$ blows up every start with a nonzero second component.

> **Solution 12.2**
>
> $\det(A - \lambda I) = (1 - \lambda)^2 - 4 = (\lambda - 3)(\lambda + 1)$, so $\lambda_1 = 3$ with $\mathbf{x}_1 = (1, 1)$ and $\lambda_2 = -1$ with $\mathbf{x}_2 = (1, -1)$ (check: $A(1, 1) = (3, 3)$, $A(1, -1) = (-1, 1)$). From $c_1(1, 1) + c_2(1, -1) = (3, 1)$: $c_1 + c_2 = 3$ and $c_1 - c_2 = 1$, so $c_1 = 2$ and $c_2 = 1$. Then
>
> $\mathbf{u}(t) = 2e^{3t}(1, 1) + e^{-t}(1, -1) = (2e^{3t} + e^{-t},\ 2e^{3t} - e^{-t})$.
>
> At $t = 0$: $(3, 1)$. The derivative is $(6e^{3t} - e^{-t},\ 6e^{3t} + e^{-t})$, and $A\mathbf{u} = (2e^{3t} + e^{-t} + 4e^{3t} - 2e^{-t},\ 4e^{3t} + 2e^{-t} + 2e^{3t} - e^{-t})$, which is the same.

> **Solution 12.3**
>
> (a) $\det(A - \lambda I) = \lambda^2 + 9$, so $\lambda = \pm 3i$. For $\lambda = 3i$ the shortcut $(b, \lambda - a)$ gives $(-1, 3i)$, or $(1, -3i)$; for $\lambda = -3i$ the eigenvector is $(1, 3i)$. Check: $A(1, -3i) = (3i, 9)$ and $3i(1, -3i) = (3i, -9i^2) = (3i, 9)$. Then $(1, -3i) + (1, 3i) = (2, 0)$, so $\mathbf{u}(0)$ is the sum of the two eigenvectors.
>
> (b) $\mathbf{u}(t) = e^{3it}(1, -3i) + e^{-3it}(1, 3i)$. The two terms are conjugates, so the sum is twice the real part of the first: $e^{3it}(1, -3i) = (\cos 3t + i\sin 3t,\ -3i\cos 3t + 3\sin 3t)$ has real part $(\cos 3t, 3\sin 3t)$. So $\mathbf{u}(t) = (2\cos 3t,\ 6\sin 3t)$. Check: $u_1' = -6\sin 3t = -u_2$ and $u_2' = 18\cos 3t = 9u_1$.
>
> (c) $\mathbf{u}$ returns to $(2, 0)$ when $\cos 3t = 1$ and $\sin 3t = 0$, first at $3t = 2\pi$, $t = 2\pi/3$. Since $(u_1/2)^2 + (u_2/6)^2 = \cos^2 3t + \sin^2 3t = 1$, the solution moves round the ellipse with semi-axes 2 and 6, forever: a center.

> **Solution 12.4**
>
> (a) $N^2 = 0$, so every term from $N^2t^2/2$ on is zero and $e^{Nt} = I + Nt = \begin{bmatrix} 1 & t\\ 0 & 1 \end{bmatrix}$. Then $\mathbf{u}(t) = e^{Nt}(a, b) = (a + bt, b)$. Check: $u_1' = b = u_2$ and $u_2' = 0$, which is $N\mathbf{u} = (u_2, 0)$.
>
> (b) Let $M(t) = e^{2t}\begin{bmatrix} 1 & t\\ 0 & 1 \end{bmatrix}$. At $t = 0$ it is $I$. By the product rule, $M'(t) = 2e^{2t}\begin{bmatrix} 1 & t\\ 0 & 1 \end{bmatrix} + e^{2t}\begin{bmatrix} 0 & 1\\ 0 & 0 \end{bmatrix} = e^{2t}\begin{bmatrix} 2 & 2t + 1\\ 0 & 2 \end{bmatrix}$, and $AM(t) = e^{2t}\begin{bmatrix} 2 & 1\\ 0 & 2 \end{bmatrix}\begin{bmatrix} 1 & t\\ 0 & 1 \end{bmatrix} = e^{2t}\begin{bmatrix} 2 & 2t + 1\\ 0 & 2 \end{bmatrix}$. Both columns of $M(t)$ are solutions starting from the columns of $I$, and solutions of $d\mathbf{u}/dt = A\mathbf{u}$ are unique for every square $A$ (Section 12.4), so $M(t) = e^{At}$. The eigenvalue 2 is repeated, and $A - 2I = \begin{bmatrix} 0 & 1\\ 0 & 0 \end{bmatrix}$ has rank 1, so there is only one line of eigenvectors: no invertible $S$ exists, and the factor $t$ appears instead.

> **Solution 12.5**
>
> $A$ is triangular with eigenvalues $2$ and $0$. For $\lambda = 2$: $A - 2I = \begin{bmatrix} 0 & 4\\ 0 & -2 \end{bmatrix}$ gives $(1, 0)$. For $\lambda = 0$: $2x_1 + 4x_2 = 0$ gives $(-2, 1)$. So $S = \begin{bmatrix} 1 & -2\\ 0 & 1 \end{bmatrix}$, $\Lambda = \operatorname{diag}(2, 0)$, $S^{-1} = \begin{bmatrix} 1 & 2\\ 0 & 1 \end{bmatrix}$. Then $Se^{\Lambda t} = \begin{bmatrix} e^{2t} & -2\\ 0 & 1 \end{bmatrix}$ and
>
> $e^{At} = Se^{\Lambda t}S^{-1} = \begin{bmatrix} e^{2t} & 2e^{2t} - 2\\ 0 & 1 \end{bmatrix}$.
>
> At $t = 0$: $\begin{bmatrix} 1 & 0\\ 0 & 1 \end{bmatrix}$. The derivative is $\begin{bmatrix} 2e^{2t} & 4e^{2t}\\ 0 & 0 \end{bmatrix}$, which at $t = 0$ is $\begin{bmatrix} 2 & 4\\ 0 & 0 \end{bmatrix} = A$.

> **Solution 12.6**
>
> (a) $\frac{d}{dt}\|\mathbf{u}\|^2 = \frac{d}{dt}(\mathbf{u}^{\mathsf T}\mathbf{u}) = 2\mathbf{u}^{\mathsf T}\frac{d\mathbf{u}}{dt} = 2\mathbf{u}^{\mathsf T}A\mathbf{u}$. The number $\mathbf{u}^{\mathsf T}A\mathbf{u}$ equals its own transpose $\mathbf{u}^{\mathsf T}A^{\mathsf T}\mathbf{u} = -\mathbf{u}^{\mathsf T}A\mathbf{u}$, so it is zero. The length is constant.
>
> (b) Transposing the series term by term and using $(A^n)^{\mathsf T} = (A^{\mathsf T})^n = (-A)^n$ gives $(e^{At})^{\mathsf T} = \sum(-A)^nt^n/n! = e^{-At}$. Since $A$ and $-A$ commute, $e^{-At}e^{At} = I$ (Section 12.4), so $(e^{At})^{\mathsf T}e^{At} = I$: $e^{At}$ is orthogonal, which is (a) again, since orthogonal matrices preserve length.
>
> (c) $\det(A - \lambda I) = -\lambda(\lambda^2 + 1) - 2(2\lambda) = -\lambda^3 - 5\lambda = -\lambda(\lambda^2 + 5)$ (expanding along row 1: $-\lambda\left[\lambda^2 + 1\right] - 2\left[(-2)(-\lambda) - 0\right]$). The eigenvalues are $0$ and $\pm i\sqrt5$, purely imaginary as for every antisymmetric matrix. The eigenvector for $0$ solves $2x_2 = 0$ and $-2x_1 + x_3 = 0$: $(1, 0, 2)$, a vector that never moves. Every solution is $c_1(1, 0, 2) + c_2e^{i\sqrt5t}\mathbf{x}_2 + c_3e^{-i\sqrt5t}\mathbf{x}_3$, and $e^{\pm i\sqrt5t} = 1$ first when $\sqrt5t = 2\pi$. So every solution returns to its start after $t = 2\pi/\sqrt5 \approx 2.81$. (The review for Quiz 3, Lecture 32, works a 3 by 3 example of the same kind, with period $\pi\sqrt2$.)

> **Solution 12.7**
>
> $T = -4 < 0$ always, and $D = 3 - 2k$. By Theorem 12.2 the matrix is stable exactly when $3 - 2k > 0$, that is $k < \frac32$. At $k = \frac32$, $D = 0$ and the eigenvalues are $0$ and $-4$: solutions tend to a steady state along the eigenvector for 0, which is $(3, 2)$ (from $-x_1 + \frac32x_2 = 0$). Spirals need $T^2 - 4D < 0$: $16 - 4(3 - 2k) = 4 + 8k < 0$, that is $k < -\frac12$. So for $k < -\frac12$ the solutions spiral into the origin, for $-\frac12 \le k < \frac32$ they approach it without spiralling ($k = -\frac12$ gives the repeated eigenvalue $-2$), and for $k > \frac32$ the matrix is a saddle.

> **Solution 12.8**
>
> With $\mathbf{u} = (y', y)$, the system is $\mathbf{u}' = \begin{bmatrix} -3 & -2\\ 1 & 0 \end{bmatrix}\mathbf{u}$. The characteristic equation is $\lambda^2 + 3\lambda + 2 = (\lambda + 1)(\lambda + 2) = 0$, so $\lambda = -1, -2$ with eigenvectors $(\lambda, 1)$: $(-1, 1)$ and $(-2, 1)$. The start is $\mathbf{u}(0) = (y'(0), y(0)) = (0, 1) = c_1(-1, 1) + c_2(-2, 1)$: $c_1 + c_2 = 1$ and $-c_1 - 2c_2 = 0$; the second gives $c_1 = -2c_2$, then the first gives $-c_2 = 1$, so $c_2 = -1$ and $c_1 = 2$. The second component gives $y(t) = 2e^{-t} - e^{-2t}$. Check: $y(0) = 1$, $y' = -2e^{-t} + 2e^{-2t}$ so $y'(0) = 0$, and $y'' + 3y' + 2y = (2e^{-t} - 4e^{-2t}) + (-6e^{-t} + 6e^{-2t}) + (4e^{-t} - 2e^{-2t}) = 0$. The matrix has $T = -3$, $D = 2$, $T^2 - 4D = 1 > 0$: a stable node. The mass returns without oscillating (overdamped).

> **Solution 12.9**
>
> (a) The matrix is $A = \begin{bmatrix} -4 & -4\\ 1 & 0 \end{bmatrix}$, with $\lambda^2 + 4\lambda + 4 = (\lambda + 2)^2$: $\lambda = -2$ twice. $A + 2I = \begin{bmatrix} -2 & -4\\ 1 & 2 \end{bmatrix}$ has rank 1, so the eigenvectors are only the multiples of $(\lambda, 1) = (-2, 1)$. (b) For $y = te^{-2t}$: $y' = e^{-2t} - 2te^{-2t}$ and $y'' = -4e^{-2t} + 4te^{-2t}$, so $y'' + 4y' + 4y = (-4 + 4)e^{-2t} + (4 - 8 + 4)te^{-2t} = 0$. The general solution is $y = (C_1 + C_2t)e^{-2t}$. Then $y(0) = C_1 = 1$ and $y'(0) = -2C_1 + C_2 = 0$, so $C_2 = 2$ and $y = (1 + 2t)e^{-2t}$. The factor $t$ is the one predicted by Section 12.4 for a repeated eigenvalue with a single eigenvector.

> **Solution 12.10**
>
> In general $\det G = 1\cdot(1 - (\Delta t)^2) - \Delta t\cdot(-\Delta t) = 1$, and $\operatorname{tr}G = 2 - (\Delta t)^2$.
>
> (a) $\Delta t = \sqrt3$: $G = \begin{bmatrix} 1 & \sqrt3\\ -\sqrt3 & -2 \end{bmatrix}$, trace $-1$, determinant $1$, so $\lambda^2 + \lambda + 1 = 0$ and $\lambda = \frac{-1 \pm i\sqrt3}{2} = e^{\pm 2\pi i/3}$, both of absolute value 1. Since $\lambda^3 - 1 = (\lambda - 1)(\lambda^2 + \lambda + 1) = 0$, each eigenvalue has $\lambda^3 = 1$; the eigenvalues are different, so $G = S\Lambda S^{-1}$ and $G^3 = S\Lambda^3S^{-1} = I$. Directly: $G^2 = \begin{bmatrix} -2 & -\sqrt3\\ \sqrt3 & 1 \end{bmatrix}$ and $G^2G = I$. (For $\Delta t = 1$, Problem Set 8 finds $G^6 = I$ in the same way, with $\lambda = e^{\pm i\pi/3}$.)
>
> (b) $\Delta t = 2$: $G = \begin{bmatrix} 1 & 2\\ -2 & -3 \end{bmatrix}$, trace $-2$, determinant $1$, so $(\lambda + 1)^2 = 0$. $G + I = \begin{bmatrix} 2 & 2\\ -2 & -2 \end{bmatrix}$ has rank 1, with eigenvectors the multiples of $(1, -1)$ only. $G^2 = \begin{bmatrix} -3 & -4\\ 4 & 5 \end{bmatrix}$. Writing $G = -I + N$ with $N = G + I$, we have $N^2 = 0$, so $G^k = (-1)^k(I - kN)$: the entries grow linearly in $k$. This is the border of instability: no exponential growth, but no bounded circle either.
>
> (c) $\Delta t = 3$: trace $2 - 9 = -7$, determinant 1, so $\lambda^2 + 7\lambda + 1 = 0$ and $\lambda = \frac{-7 \pm \sqrt{45}}{2} \approx -0.146$ and $-6.854$. The second has $|\lambda| > 1$, so the computed values explode by a factor of about 6.85 per step.

> **Solution 12.11**
>
> (a) The entries of $AB$ are sums of products of nonnegative numbers, so they are nonnegative. With $\mathbf{1} = (1, \dots, 1)$, the column sums say $\mathbf{1}^{\mathsf T}A = \mathbf{1}^{\mathsf T}$ and $\mathbf{1}^{\mathsf T}B = \mathbf{1}^{\mathsf T}$, so $\mathbf{1}^{\mathsf T}(AB) = (\mathbf{1}^{\mathsf T}A)B = \mathbf{1}^{\mathsf T}B = \mathbf{1}^{\mathsf T}$: every column of $AB$ adds to 1. Taking $B = A$, then $B = A^2$, and so on, every power is Markov. (b) The total of $A\mathbf{u}$ is $\mathbf{1}^{\mathsf T}A\mathbf{u} = \mathbf{1}^{\mathsf T}\mathbf{u}$. (c) If $A\mathbf{x} = \lambda\mathbf{x}$, then $\mathbf{1}^{\mathsf T}A\mathbf{x}$ equals both $\mathbf{1}^{\mathsf T}\mathbf{x}$ (by (b)) and $\lambda\mathbf{1}^{\mathsf T}\mathbf{x}$. So $(1 - \lambda)\mathbf{1}^{\mathsf T}\mathbf{x} = 0$, and $\lambda \neq 1$ forces $\mathbf{1}^{\mathsf T}\mathbf{x} = 0$.

> **Solution 12.12**
>
> (a) $\lambda_1 = 1$ (Markov), and the trace $2 - p - q$ gives $\lambda_2 = 1 - p - q$. For $\lambda_1 = 1$: $A - I = \begin{bmatrix} -p & q\\ p & -q \end{bmatrix}$, so $px_1 = qx_2$ and $\mathbf{x}_1 = (q, p)$. For $\lambda_2$: $A - \lambda_2I = \begin{bmatrix} q & q\\ p & p \end{bmatrix}$, so $\mathbf{x}_2 = (1, -1)$. Check: $A(q, p) = (q - pq + pq,\ pq + p - pq) = (q, p)$.
>
> (b) The steady state with total 1 is $\frac{1}{p + q}(q, p)$. If $|\lambda_2| < 1$, then $A^k\mathbf{u}_0 \to (\text{total of }\mathbf{u}_0)\cdot\frac{1}{p + q}(q, p)$ for every $\mathbf{u}_0$; applying this to the columns of $I$ (each of total 1) gives $A^k \to \frac{1}{p + q}\begin{bmatrix} q & q\\ p & p \end{bmatrix}$.
>
> (c) Here $p = 0.4$ and $q = 0.9$, so $\lambda_2 = 1 - 1.3 = -0.3$, the steady state is $\frac{1}{1.3}(0.9, 0.4) = (\frac{9}{13}, \frac{4}{13})$, and $A^k \to \frac{1}{13}\begin{bmatrix} 9 & 9\\ 4 & 4 \end{bmatrix}$. The negative $\lambda_2$ makes the approach alternate from side to side.
>
> (d) $p = q = 1$ gives $A = \begin{bmatrix} 0 & 1\\ 1 & 0 \end{bmatrix}$ and $\lambda_2 = -1$: everyone switches state every step, $A^k$ alternates between $A$ and $I$, and there is no limit (unless the start is already the steady state $(\frac12, \frac12)$).

> **Solution 12.13**
>
> (a) Solve $(A - I)\mathbf{x} = \mathbf{0}$. Try $\mathbf{x} = (3, 1, 4)$: $A\mathbf{x} = (0.3 + 0.3 + 2.4,\ 0.3 + 0.3 + 0.4,\ 2.4 + 0.4 + 1.2) = (3, 1, 4)$. So the steady-state proportions are $\frac18(3, 1, 4)$. (To find it without guessing, eliminate on $A - I$: rows 2 and 3 give $x_1 = 3x_2$ and $x_3 = 4x_2$.)
>
> (b) The trace is $0.1 + 0.3 + 0.3 = 0.7$, so $\lambda_2 + \lambda_3 = -0.3$. Expanding along row 1, $\det A = 0.1(0.09 - 0.04) - 0.3(0.03 - 0.08) + 0.6(0.04 - 0.24) = 0.005 + 0.015 - 0.12 = -0.1$, so $\lambda_2\lambda_3 = -0.1$. They are the roots of $\lambda^2 + 0.3\lambda - 0.1 = 0$: $\lambda = \frac{-0.3 \pm \sqrt{0.09 + 0.4}}{2} = \frac{-0.3 \pm 0.7}{2}$, that is $0.2$ and $-0.5$. Both have absolute value less than 1.
>
> (c) The total is 800 and the other two eigenvalues die out, so $A^k\mathbf{u}_0 \to 800\cdot\frac18(3, 1, 4) = (300, 100, 400)$.

> **Solution 12.14**
>
> $B = \begin{bmatrix} -0.3 & 0.4\\ 0.3 & -0.4 \end{bmatrix}$. Its columns add to zero, so its rows add to the zero row, $B$ is singular, and $\lambda = 0$ is an eigenvalue (equivalently, $A$ has $\lambda = 1$ and $B = A - I$ shifts it to 0). The trace is $-0.7$, so the other eigenvalue is $-0.7$. Eigenvectors: for $0$, $-0.3x_1 + 0.4x_2 = 0$ gives $(4, 3)$; for $-0.7$, $B + 0.7I = \begin{bmatrix} 0.4 & 0.4\\ 0.3 & 0.3 \end{bmatrix}$ gives $(1, -1)$. From $c_1(4, 3) + c_2(1, -1) = (0, 7)$, the totals give $7c_1 = 7$, so $c_1 = 1$ and $c_2 = -4$. Then $\mathbf{u}(t) = (4, 3) - 4e^{-0.7t}(1, -1) = (4 - 4e^{-0.7t},\ 3 + 4e^{-0.7t})$, which starts at $(0, 7)$, keeps the total 7, and tends to the steady state $(4, 3)$. (Beyond the course: $e^{Bt} = S\operatorname{diag}(1, e^{-0.7t})S^{-1}$ has nonnegative entries and columns adding to 1 for every $t \ge 0$; it is a Markov matrix.)

> **Solution 12.15**
>
> (a) $\cos x\cos 2x = \frac12[\cos x + \cos 3x]$, and each cosine integrates to zero over $[0, 2\pi]$, so $(\cos x, \cos 2x) = 0$. And $\cos^2x = \frac12[1 + \cos 2x]$ integrates to $\frac12\cdot 2\pi + 0 = \pi$.
>
> (b) $a_0 = \frac{1}{2\pi}\int_0^{2\pi}(3 + 2\cos x - 5\sin 4x)\,dx = \frac{1}{2\pi}\cdot 6\pi = 3$, since the cosine and sine integrate to zero. $a_1 = \frac1\pi\int_0^{2\pi}(3\cos x + 2\cos^2x - 5\sin 4x\cos x)\,dx = \frac1\pi(0 + 2\pi - 0) = 2$. $b_4 = \frac1\pi\int_0^{2\pi}(3\sin 4x + 2\cos x\sin 4x - 5\sin^24x)\,dx = \frac1\pi(0 + 0 - 5\pi) = -5$. Every other coefficient is the inner product of $f$ with a basis function different from $1$, $\cos x$ and $\sin 4x$, and $f$ is a combination of those three, so orthogonality makes it zero. The Fourier series of a finite combination of basis functions is that combination itself, as for vectors expanded in an orthogonal basis.

> **Solution 12.16**
>
> $a_0 = \frac{1}{2\pi}\int_0^{2\pi}x\,dx = \frac{1}{2\pi}\cdot\frac{(2\pi)^2}{2} = \pi$, the average of $x$ over $[0, 2\pi]$. Integrating by parts, $\int_0^{2\pi}x\cos nx\,dx = \left[\frac{x\sin nx}{n}\right]_0^{2\pi} - \int_0^{2\pi}\frac{\sin nx}{n}\,dx = 0 - 0$, so $a_n = 0$. And $\int_0^{2\pi}x\sin nx\,dx = \left[-\frac{x\cos nx}{n}\right]_0^{2\pi} + \int_0^{2\pi}\frac{\cos nx}{n}\,dx = -\frac{2\pi}{n} + 0$, so $b_n = -\frac{2}{n}$. Therefore
>
> $x = \pi - 2\left(\sin x + \dfrac{\sin 2x}{2} + \dfrac{\sin 3x}{3} + \cdots\right)$ for $0 < x < 2\pi$.
>
> At $x = \pi/2$: $\sin\frac{n\pi}{2}$ is $1, 0, -1, 0, 1, \dots$, so the bracket is $1 - \frac13 + \frac15 - \cdots = \frac\pi4$, the same series as in Worked example 12.6, and the right side is $\pi - 2\cdot\frac\pi4 = \frac\pi2$, which is $f(\pi/2)$.

> **Solution 12.17**
>
> (a) $S_N$ is the projection of $f$ onto $V_N$, so $f = S_N + (f - S_N)$ with the two parts orthogonal, and Pythagoras gives $\|f\|^2 = \|S_N\|^2 + \|f - S_N\|^2 \ge \|S_N\|^2$. For the square wave $\|f\|^2 = \int_0^{2\pi}1\,dx = 2\pi$. The partial sum is a combination of orthogonal functions $\sin nx$, each of squared length $\pi$, so $\|S_N\|^2 = \pi\sum b_n^2 = \pi\sum_{n\ \text{odd}}\frac{16}{n^2\pi^2} = \frac{16}{\pi}\sum_{n\ \text{odd}}\frac{1}{n^2}$. The inequality $\frac{16}{\pi}\sum\frac1{n^2} \le 2\pi$ is $\sum_{n\ \text{odd},\,n \le N}\frac{1}{n^2} \le \frac{\pi^2}{8}$. (Parseval's identity, beyond the course, says the error tends to zero, so the infinite sum equals $\frac{\pi^2}{8}$ exactly.)
>
> (b) $1 + \frac19 + \frac1{25} + \frac1{49} + \frac1{81} + \frac1{121} + \frac1{169} + \frac1{225} + \frac1{289} + \frac1{361} \approx 1.2087$, against $\frac{\pi^2}{8} \approx 1.2337$. The squared error is $\|f - S_{19}\|^2 = 2\pi - \frac{16}{\pi}(1.2087) \approx 6.2832 - 6.1560 = 0.127$, about 2% of $\|f\|^2$, even though the overshoot of Figure f12-4 is still there: a large error on a very short interval contributes little to the integral.

## 12.9 Summary

A system of linear differential equations $d\mathbf{u}/dt = A\mathbf{u}$ with a constant matrix has pure exponential solutions $e^{\lambda t}\mathbf{x}$, exactly when $A\mathbf{x} = \lambda\mathbf{x}$. With $n$ independent eigenvectors, the general solution is $c_1e^{\lambda_1t}\mathbf{x}_1 + \cdots + c_ne^{\lambda_nt}\mathbf{x}_n$, the coefficients come from $S\mathbf{c} = \mathbf{u}(0)$, and the change of variables $\mathbf{u} = S\mathbf{v}$ uncouples the system into $n$ separate equations. Everything parallels the powers of Chapter 11, with $\lambda^k$ replaced by $e^{\lambda t}$. Complex eigenvalues $a \pm ib$ give oscillations with frequency $b$ inside an envelope $e^{at}$, so stability depends on the real parts: all negative means decay, a zero eigenvalue with the rest negative means a steady state, and a positive real part means blow-up. For 2 by 2 matrices the test is $\operatorname{tr}A < 0$ and $\det A > 0$.

The solution matrix is $e^{At} = I + At + (At)^2/2! + \cdots$, which always converges and equals $Se^{\Lambda t}S^{-1}$ when $A$ is diagonalizable; without enough eigenvectors, factors $te^{\lambda t}$ appear. A second-order equation $y'' + by' + ky = 0$ becomes a first-order system for $(y', y)$ whose eigenvalues solve $\lambda^2 + b\lambda + k = 0$, and its overdamped, oscillating and critical cases are the node, spiral and repeated-eigenvalue cases of the trace-determinant map. Numerical time-stepping turns the equation back into powers of a step matrix, which must keep its eigenvalues inside the unit circle.

A Markov matrix has nonnegative entries and columns adding to 1. It conserves the total, its powers are Markov, it always has the eigenvalue 1, and no eigenvalue is larger than 1 in absolute value; when the other eigenvalues are smaller, $A^k\mathbf{u}_0$ approaches the steady state, the eigenvector for $\lambda = 1$ scaled to the total of $\mathbf{u}_0$. Finally, the functions $1, \cos x, \sin x, \cos 2x, \dots$ are orthogonal for the inner product $\int_0^{2\pi}f(x)g(x)\,dx$, and the Fourier coefficients of a periodic function are its projections onto them, exactly as coefficients in an orthogonal basis of $\mathbb{R}^n$; a truncated Fourier series is the least-squares best approximation from its frequencies.

- $d\mathbf{u}/dt = A\mathbf{u}$: pure solutions $e^{\lambda t}\mathbf{x}$; $\mathbf{u}(t) = \sum c_ie^{\lambda_it}\mathbf{x}_i$ with $S\mathbf{c} = \mathbf{u}(0)$.
- $e^{(a + ib)t} = e^{at}(\cos bt + i\sin bt)$; stability needs every $\operatorname{Re}\lambda < 0$; steady state from $\lambda = 0$.
- 2 by 2: stable exactly when $T < 0$ and $D > 0$; the map of $(T, D)$ shows saddles, nodes, spirals and centers.
- $e^{At} = \sum A^nt^n/n! = Se^{\Lambda t}S^{-1}$; $\frac{d}{dt}e^{At} = Ae^{At}$; $e^{At}e^{Bt} = e^{(A + B)t}$ only when $AB = BA$.
- $y'' + by' + ky = 0$ becomes $\mathbf{u}' = \begin{bmatrix} -b & -k\\ 1 & 0 \end{bmatrix}\mathbf{u}$ with $\mathbf{u} = (y', y)$.
- Markov: $a_{ij} \ge 0$, columns add to 1; $\lambda = 1$ always, every $|\lambda| \le 1$; steady state = eigenvector for 1 with the same total.
- Fourier: $a_0 = \frac{1}{2\pi}\int f$, $a_n = \frac1\pi\int f\cos nx$, $b_n = \frac1\pi\int f\sin nx$; the partial sums are orthogonal projections.

## Sources

- MIT OpenCourseWare, 18.06 Linear Algebra, Spring 2010, Prof. Gilbert Strang: [course home page](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/). Licensed CC BY-NC-SA.
- 18.06 Lecture 23 (video transcript): constant-coefficient systems solved by exponentials, parallel to powers of a matrix; the example with one zero and one negative eigenvalue, its eigenvectors, coefficients and steady state (mirrored by Worked example 12.1 with an original matrix); pure exponential solutions and the check that they solve the equation; the coefficients from $S\mathbf{c} = \mathbf{u}(0)$; stability, steady state and blow-up, with the complex eigenvalue $-3 + 6i$ and the role of the real part; reversing the sign of $A$; the 2 by 2 test with negative trace and positive determinant and the counterexample with eigenvalues $-2$ and $1$; uncoupling by $\mathbf{u} = S\mathbf{v}$; the matrix exponential by its power series, its convergence, the geometric series $(I - At)^{-1}$ as a side comment, $e^{At} = Se^{\Lambda t}S^{-1}$ and its assumption; the two stability regions in the complex plane; the second-order equation as a 2 by 2 system and the companion matrix of a fifth-order equation.
- 18.06 Lecture 24 (video transcript): the definition of a Markov matrix; $\lambda = 1$ as an eigenvalue and all other $|\lambda| \le 1$ (stated); the proof that $A - I$ is singular through the rows and the left null space, and through $A$ and $A^{\mathsf T}$ having the same eigenvalues; positivity of the steady-state eigenvector (stated); the steady state of $A^k\mathbf{u}_0$; the two-state population example (mirrored by Worked example 12.5 with original numbers) and its limitation; the row-vector convention of other books; expansion in an orthonormal basis, $x_i = \mathbf{q}_i^{\mathsf T}\mathbf{v}$ and $Q^{-1} = Q^{\mathsf T}$; Fourier series in a space of functions, the inner product as an integral over $[0, 2\pi]$, the orthogonality of $\sin x$ and $\cos x$, $a_0$ as the average and the formula for $a_1$.
- 18.06 Lecture 32 (video transcript, review for Quiz 3): the antisymmetric 3 by 3 system with eigenvalues 0 and $\pm i\sqrt2$ and period $\pi\sqrt2$, and $e^{At}$ through $S$ and $\Lambda$; used for comparison in Exercise 6.
- 18.06 Problem Set 7 solutions, problem 6.2.16 (a 2 by 2 Markov matrix with eigenvalues 1 and $-0.3$, and the limit of $S\Lambda^kS^{-1}$, whose columns show the steady state): Exercise 12(c) is adapted from Problem Set 7.
- 18.06 Problem Set 8 solutions: Exercises 5, 6, 10, 11, 13 and 14 are adapted from Problem Set 8. Problem 6.3.14 (antisymmetric systems keep their length; $e^{At}$ is orthogonal): Exercise 6. Problem 6.3.24 ($e^{At}$ through $S\Lambda S^{-1}$ and its checks at $t = 0$): Exercise 5. Problems 6.3.28 and 6.3.29 (the leapfrog method, $\det A = 1$, $A^6 = I$ for $\Delta t = 1$, $A^4 = I$ for $\Delta t = \sqrt2$, the border of instability at $\Delta t = 2$, explosion for $\Delta t = 3$): Section 12.5 and Exercise 10. Problem 8.3.9 (the square of a Markov matrix is a Markov matrix): Section 12.6 and Exercise 11. Problem 8.3.12 (the Markov differential equation $d\mathbf{u}/dt = (A - I)\mathbf{u}$): Section 12.6 and Exercise 14. Problem 8.3.16 (a 3 by 3 Markov matrix and the limit of its powers): Exercise 13. Problem 6.3.30 (the trapezoidal method) is not used, and the Section 6.4 problems belong to Chapter 13.
- 18.06 Exam 3 (Quiz 3, May 8, 2010) and solutions, problem 3(a)-(b): the eigenvalues $\pm 2i$ of a 2 by 2 matrix, the starting vector as the sum of the eigenvectors, and the solution of $d\mathbf{u}/dt = A\mathbf{u}$; Exercise 3 is adapted from Exam 3. (Part (c), the SVD, belongs to Chapter 16.)
- ZoomNotes for Linear Algebra (Gilbert Strang), Part 6, Section 6.4: $du/dt = au$ and $d\mathbf{u}/dt = A\mathbf{u}$; exponential solutions $e^{\lambda t}\mathbf{x}$ and their check; splitting $\mathbf{u}(0)$ into eigenvectors; the special case of a repeated eigenvalue with one eigenvector; stability for $\operatorname{Re}\lambda < 0$ and weak stability with $\lambda = 0$; $e^{At}$ as the solution matrix and its series.
- Author-created material, not from the course: all numerical examples and exercises other than those marked as adapted, including Worked examples 12.1 to 12.6; the uniqueness argument through uncoupling; the justification of Euler's formula through $dz/d\theta = iz$; the proof of Theorem 12.1(c) and the converse direction of Theorem 12.2; the convergence bound for the exponential series; Worked example 12.3 by two methods; the $te^{\lambda t}$ computation and the warning about $e^Ae^B$; the forward Euler example; the proof that every eigenvalue of a Markov matrix has $|\lambda| \le 1$; the orthogonality computations for all pairs of Fourier basis functions; the best-approximation property of partial Fourier sums; Exercises 1, 2, 4, 7, 8, 9, 15, 16 and 17.
- Beyond the course (supplementary, clearly marked in the text): the names saddle, node, spiral and center; the Perron-Frobenius theorem; PageRank and other applications of Markov chains; Markov property of $e^{Bt}$; Leibniz's series; the Gibbs phenomenon; Hilbert space and the convergence of Fourier series; Bessel's inequality and Parseval's identity; sines and cosines as eigenfunctions of $d^2/dx^2$.
