## 18.1 A formula instead of a method

Two one-litre tanks are joined by pipes. Liquid flows from tank 1 to tank 2 at 3 litres per hour and back from tank 2 to tank 1 at 2 litres per hour. To keep both tanks exactly full, 1 litre per hour of fresh liquid enters each tank from outside, and 2 litres per hour drain out of tank 2. The liquid entering tank 1 from outside carries a dissolved chemical (call it salt) with concentration $5e^{-t}$ grams per litre, so the supply is getting weaker over time. The liquid entering tank 2 from outside is pure water. Let $x(t)$ and $y(t)$ be the grams of salt in tanks 1 and 2. Because each tank holds one litre, $x$ and $y$ are also the concentrations. Inflow minus outflow gives

$$
\begin{aligned}
x' &= -3x + 2y + 5e^{-t}\\
y' &= 3x - 4y .
\end{aligned}
$$

This is the mixing problem that Lecture 28 of 18.03 uses to show where an *inhomogeneous* system comes from. The lecturer sets it up and then, as he admits at the end of the hour, runs out of time before solving it. We will solve it completely in Section 18.11.

Chapter 16 gave us a method for the homogeneous part, $\mathbf{x}' = A\mathbf{x}$ with a constant matrix $A$: find eigenvalues and eigenvectors, build normal modes, combine them. Two things are still missing.

- **A guarantee.** Why are *all* solutions combinations of two independent ones? The rough argument "the formula has two arbitrary constants" is, in the lecturer's words, not considered adequate by mathematicians. And what if the coefficients depend on time, as they would if the flow rates changed during the day? Then there are no eigenvalues at all.
- **A formula.** Lecture 29 makes the point vividly. If you write a paper in which $A$ is a matrix of letters coming from some model, you cannot say "the solution is: compute eigenvalues, then eigenvectors, then ...". You want to finish the sentence "the solution is given by the formula ...". The same goes for the inhomogeneous problem: for a single second-order equation, finding a particular solution required a different trick for each kind of input (exponential response, Fourier series, undetermined coefficients). Is there one formula that works for every input, even $\tan t$?

This chapter supplies both. Sections 18.2 to 18.4 give the general theory of linear systems: the existence and uniqueness theorem, independence, and the Wronskian. Sections 18.5 and 18.6 package all solutions into a single square matrix, the *fundamental matrix*. Sections 18.7 to 18.10 define the matrix exponential $e^{At}$, which is the formula Lecture 29 promises for constant $A$. Section 18.11 uses the fundamental matrix to solve any inhomogeneous system by *variation of parameters*. The course's introduction to this session calls it long and something of a sidelight, but the ideas in it are the ones that engineers, physicists and numerical software actually use when they talk about linear systems.

A word on notation. Chapters 16 and 17 wrote the unknown vector as $\mathbf{u}$. The course notes for this session write $\mathbf{x}$, and so will we: $\mathbf{x}(t) = (x(t), y(t))$ for a 2 by 2 system, and $\mathbf{x}_1, \mathbf{x}_2$ for two different solutions, with components $\mathbf{x}_1 = (x_1, y_1)$ and $\mathbf{x}_2 = (x_2, y_2)$. Vectors are columns, even when we save space by writing them in a row with round brackets.

## 18.2 Linear systems whose coefficients change with time

### Matrix-valued functions

A **linear homogeneous system** of two equations is

$$
\begin{aligned}
x' &= a(t)\,x + b(t)\,y\\
y' &= c(t)\,x + d(t)\,y ,
\end{aligned}
\qquad\text{or}\qquad
\begin{bmatrix} x\\ y\end{bmatrix}' = \begin{bmatrix} a(t) & b(t)\\ c(t) & d(t)\end{bmatrix}\begin{bmatrix} x\\ y\end{bmatrix} .
$$

The coefficients are now functions of the independent variable $t$. In matrix form this is

$$
\mathbf{x}' = A(t)\,\mathbf{x}. \tag{18.1}
$$

Here $A(t)$ is a **matrix-valued function**: a rule that assigns to each number $t_0$ a matrix $A(t_0)$ of numbers. The derivative of a vector or matrix of functions means the vector or matrix of derivatives, entry by entry. When $A$ does not depend on $t$, (18.1) is the constant-coefficient system of Chapter 16. Everything in this section holds for $n$ equations in $n$ unknowns ($A(t)$ is then $n$ by $n$); like the course, we usually write $n = 2$ to keep formulas short. The arguments are the same for every $n$.

Where do variable coefficients come from? Any time a parameter of the model changes with time: a tank whose flow rates follow a daily schedule, a circuit whose resistance warms up, a population whose birth rate is seasonal. Section 18.3 shows that such systems still have exactly as many independent solutions as there are unknowns, even though in general there is no formula for them.

### Independent solutions

For constant vectors, "independent" means that no nontrivial combination is the zero vector. For vector *functions* the same idea must hold at every time at once.

> **Definition (linear dependence of solutions)**
>
> Solutions $\mathbf{x}_1(t), \ldots, \mathbf{x}_n(t)$ of (18.1) are *linearly dependent* if there are constants $c_1, \ldots, c_n$, not all zero, with $c_1\mathbf{x}_1(t) + \cdots + c_n\mathbf{x}_n(t) = \mathbf{0}$ for all $t$. Otherwise they are *linearly independent*: the only constants making the combination identically zero are $c_1 = \cdots = c_n = 0$.

The course notes stress the phrase *for all $t$*, and introduce the symbol $\equiv 0$ ("identically zero") for it; $\not\equiv 0$ means "not zero for at least one $t$". So dependence reads $c_1\mathbf{x}_1 + \cdots + c_n\mathbf{x}_n \equiv \mathbf{0}$ with some $c_i \ne 0$. For two functions, dependence simply says that one of them is a constant multiple of the other, which is how Lecture 28 puts it: two solutions are independent when "neither is a constant multiple of the other".

Notice the word *constant*. The vector functions $\mathbf{x}_1 = (1, t)$ and $\mathbf{x}_2 = (t, t^2)$ satisfy $\mathbf{x}_2 = t\,\mathbf{x}_1$. At every single time $t_0$ the two vectors $\mathbf{x}_1(t_0)$ and $\mathbf{x}_2(t_0)$ are parallel, yet the functions are independent, because the multiplier $t$ is not a constant: if $c_1(1, t) + c_2(t, t^2) \equiv \mathbf{0}$, the first entry $c_1 + c_2 t \equiv 0$ forces $c_1 = c_2 = 0$. Independence of functions and independence of vectors at a point are different notions. One of the main results of this chapter (Theorem 18.3) is that for *solutions* of a well-behaved system the two notions coincide. The example $(1, t)$, $(t, t^2)$ therefore cannot be a pair of solutions of any system (18.1) with continuous coefficients; Exercise 1 asks you to explain why.

### Superposition, three ways

Linearity gives three facts at once. Let $\mathbf{F}(t)$ be a given vector function, the **input**, and consider the homogeneous and inhomogeneous systems

$$
\text{(H)}\quad \mathbf{x}' = A(t)\,\mathbf{x}, \qquad\qquad \text{(I)}\quad \mathbf{x}' = A(t)\,\mathbf{x} + \mathbf{F}(t).
$$

> **Superposition principles (Session 35 notes)**
>
> 1. If $\mathbf{x}_1$ and $\mathbf{x}_2$ solve (H), so does $c_1\mathbf{x}_1 + c_2\mathbf{x}_2$ for any constants $c_1$, $c_2$.
> 2. If $\mathbf{x}_h$ solves (H) and $\mathbf{x}_p$ solves (I), then $\mathbf{x}_h + \mathbf{x}_p$ solves (I).
> 3. If $\mathbf{x}_1' = A\mathbf{x}_1 + \mathbf{F}_1$ and $\mathbf{x}_2' = A\mathbf{x}_2 + \mathbf{F}_2$, then $\mathbf{x}_1 + \mathbf{x}_2$ solves $\mathbf{x}' = A\mathbf{x} + \mathbf{F}_1 + \mathbf{F}_2$: superposition of inputs gives superposition of outputs.

**Proof.** Each is one line, using that differentiation is linear and that matrix multiplication distributes over addition (and commutes with multiplication by a number). For 1: $(c_1\mathbf{x}_1 + c_2\mathbf{x}_2)' = c_1\mathbf{x}_1' + c_2\mathbf{x}_2' = c_1A\mathbf{x}_1 + c_2A\mathbf{x}_2 = A(c_1\mathbf{x}_1 + c_2\mathbf{x}_2)$. For 2: $(\mathbf{x}_h + \mathbf{x}_p)' = A\mathbf{x}_h + A\mathbf{x}_p + \mathbf{F} = A(\mathbf{x}_h + \mathbf{x}_p) + \mathbf{F}$. For 3: $(\mathbf{x}_1 + \mathbf{x}_2)' = A\mathbf{x}_1 + \mathbf{F}_1 + A\mathbf{x}_2 + \mathbf{F}_2 = A(\mathbf{x}_1 + \mathbf{x}_2) + \mathbf{F}_1 + \mathbf{F}_2$. ∎

Nothing here used that $A$ is constant: $A(t)$ is just a matrix at each instant, and the distributive law holds instant by instant. The lecturer remarks that the matrix notation is what makes these proofs so short; written out in components they would fill a page.

The first principle shows that every combination $c_1\mathbf{x}_1 + c_2\mathbf{x}_2$ is a solution. The converse is the real content of the theory:

> **Theorem 18.1 (general solution; fundamental set)**
>
> If $\mathbf{x}_1, \ldots, \mathbf{x}_n$ are linearly independent solutions of the $n$ by $n$ system $\mathbf{x}' = A(t)\mathbf{x}$, where the entries of $A(t)$ are continuous on an open interval $I$, then every solution on $I$ has the form $\mathbf{x} = c_1\mathbf{x}_1 + \cdots + c_n\mathbf{x}_n$ for some constants $c_1, \ldots, c_n$. Such an independent set of $n$ solutions is called a **fundamental set of solutions**.

Lecture 28 calls this Theorem A and describes its proof as having an easy part and a hard part. The easy part, that every combination is a solution, is superposition principle 1. The hard part is that there are no other solutions. That needs the existence and uniqueness theorem of Section 18.3; we finish the proof there (Theorem 18.4). This theorem is the reason Chapter 16 spent so much effort finding two independent solutions: once you have them, you have everything.

> **Worked example 18.1: a system with variable coefficients**
>
> On the interval $t > 0$ consider $\mathbf{x}' = A(t)\mathbf{x}$ with $A(t) = \dfrac{1}{t}\begin{bmatrix} 1 & 2\\ 2 & 1\end{bmatrix}$, that is, $x' = (x + 2y)/t$ and $y' = (2x + y)/t$. The entries are continuous on $I = (0, \infty)$ but not at $t = 0$.
>
> Try $\mathbf{x}_1 = (t^3, t^3)$. Then $\mathbf{x}_1' = (3t^2, 3t^2)$, and $A(t)\mathbf{x}_1 = \frac1t(t^3 + 2t^3,\ 2t^3 + t^3) = (3t^2, 3t^2)$. It is a solution.
>
> Try $\mathbf{x}_2 = (t^{-1}, -t^{-1})$. Then $\mathbf{x}_2' = (-t^{-2}, t^{-2})$, and $A(t)\mathbf{x}_2 = \frac1t(t^{-1} - 2t^{-1},\ 2t^{-1} - t^{-1}) = (-t^{-2}, t^{-2})$. Also a solution.
>
> Independence: if $c_1(t^3, t^3) + c_2(t^{-1}, -t^{-1}) \equiv \mathbf{0}$, adding the two entries gives $2c_1t^3 \equiv 0$, so $c_1 = 0$, and then $c_2 = 0$. By Theorem 18.1 the general solution on $t > 0$ is $\mathbf{x} = c_1t^3(1, 1) + c_2t^{-1}(1, -1)$.
>
> Where did these come from? The matrix $\begin{bmatrix} 1 & 2\\ 2 & 1\end{bmatrix}$ has eigenvalues 3 and $-1$ with eigenvectors $(1, 1)$ and $(1, -1)$, and the trial solution $t^{\lambda}\mathbf{v}$ turns the system into the eigenvalue equation. That trick works only for this special kind of system (an Euler system); for a general $A(t)$ there is no formula, which is exactly why the theory has to be built without one.

## 18.3 The existence and uniqueness theorem for linear systems

### The theorem

Chapter 2 met an existence and uniqueness theorem for a single first-order equation $y' = f(x, y)$, and Chapter 7 used one for second-order linear equations. The version for linear systems is cleaner than either, because linearity guarantees that solutions live on the whole interval where the coefficients are continuous.

> **Theorem 18.2 (existence and uniqueness theorem for linear systems)**
>
> If the entries of the square matrix $A(t)$ are continuous on an open interval $I$ containing $t_0$, then for every vector $\mathbf{x}_0$ the initial value problem $\mathbf{x}' = A(t)\mathbf{x}$, $\mathbf{x}(t_0) = \mathbf{x}_0$ has one and only one solution $\mathbf{x}(t)$ on the whole interval $I$. More generally, if the entries of $A(t)$ and of $\mathbf{F}(t)$ are continuous on $I$, then $\mathbf{x}' = A(t)\mathbf{x} + \mathbf{F}(t)$, $\mathbf{x}(t_0) = \mathbf{x}_0$ has exactly one solution on $I$.

The course states the theorem without proof ("the proof is difficult and we shall not attempt it"), and says that what matters is to see how it is used. We do the same. Two features are worth noticing.

- **The interval is the whole of $I$.** For nonlinear equations solutions can blow up in finite time even when the right-hand side is perfectly smooth (Chapter 1 met such solutions; $y' = y^2$, with solutions $1/(C - t)$, is the standard example). For a linear system that cannot happen: the solution exists as long as the coefficients stay continuous.
- **Uniqueness is the workhorse.** Every proof below has the same shape: two solutions that agree at one instant must agree everywhere.

**Beyond the course: why uniqueness is believable.** The rate of change of a solution is determined by where it is, $\mathbf{x}' = A(t)\mathbf{x}$. If two solutions $\mathbf{x}$ and $\mathbf{z}$ agree at $t_0$, their difference $\mathbf{w} = \mathbf{x} - \mathbf{z}$ solves the same system with $\mathbf{w}(t_0) = \mathbf{0}$. If the entries of $A(t)$ are bounded by $K$ on a closed interval around $t_0$, then the length of $\mathbf{w}$ can grow at most like $|\mathbf{w}|' \le nK|\mathbf{w}|$, and a quantity that starts at 0 and grows at most proportionally to itself stays 0. Making this precise (Grönwall's inequality) is a standard exercise in a first course on ODE theory.

### What can go wrong when the coefficients are not continuous

> **Worked example 18.2: two solutions whose vectors line up at one instant**
>
> Let $\mathbf{x}_1(t) = (1, 0)$ and $\mathbf{x}_2(t) = (0, t)$. Both solve $\mathbf{x}' = A(t)\mathbf{x}$ with $A(t) = \begin{bmatrix} 0 & 0\\ 0 & 1/t\end{bmatrix}$: for $\mathbf{x}_1$ both sides are $(0, 0)$, and for $\mathbf{x}_2$ the left side is $(0, 1)$ while the right side is $(0, \frac1t\cdot t) = (0, 1)$.
>
> As functions they are independent ($c_1(1, 0) + c_2(0, t) \equiv \mathbf{0}$ forces $c_1 = 0$ from the first entry and $c_2 = 0$ from the second). But at $t = 0$ the vectors are $(1, 0)$ and $(0, 0)$, which are dependent.
>
> Worse, uniqueness fails at $t = 0$. (Write the second equation as $t\,y' = y$ so that it still makes sense at $t = 0$.) The solutions $\mathbf{x}_2 = (0, t)$ and the zero solution both pass through $(0, 0)$ at $t = 0$. There is no contradiction with Theorem 18.2, because $1/t$ is not continuous at 0. On either interval $t > 0$ or $t < 0$ the theorem applies, and there the two vectors are independent at every instant.

So continuity is not a technicality. The next two theorems, which the course calls Theorems 2A and 2B, show what Theorem 18.2 buys when it does hold. Throughout, the entries of $A(t)$ are continuous on an open interval $I$.

### Independence at one point is independence everywhere

> **Theorem 18.3 (linear independence theorem)**
>
> Let $\mathbf{x}_1(t)$ and $\mathbf{x}_2(t)$ be solutions of $\mathbf{x}' = A(t)\mathbf{x}$ on $I$ such that, at some point $t_0$ of $I$, the vectors $\mathbf{x}_1(t_0)$ and $\mathbf{x}_2(t_0)$ are linearly independent. Then (a) the solutions are linearly independent on $I$, and (b) the vectors $\mathbf{x}_1(t_1)$ and $\mathbf{x}_2(t_1)$ are linearly independent at every point $t_1$ of $I$. Conversely, (c) if two solutions are linearly independent on $I$, then their vectors are linearly independent at every point of $I$.

**Proof.** First a lemma that does the real work: *if the vectors $\mathbf{x}_1(t_1)$ and $\mathbf{x}_2(t_1)$ are dependent at some point $t_1$ of $I$, then the solutions are dependent on $I$.* Dependence at $t_1$ means $\alpha\mathbf{x}_1(t_1) + \beta\mathbf{x}_2(t_1) = \mathbf{0}$ with $\alpha, \beta$ not both zero. The function $\alpha\mathbf{x}_1 + \beta\mathbf{x}_2$ is a solution (superposition), and so is the zero function; they agree at $t_1$. By the uniqueness part of Theorem 18.2 they agree on all of $I$: $\alpha\mathbf{x}_1(t) + \beta\mathbf{x}_2(t) = \mathbf{0}$ for all $t$, so the solutions are dependent. (Writing the dependence this way also covers the case where one of the vectors is $\mathbf{0}$.)

(c) is the contrapositive of the lemma.

(a) Suppose the solutions were dependent on $I$: $\alpha\mathbf{x}_1(t) + \beta\mathbf{x}_2(t) \equiv \mathbf{0}$ with $\alpha, \beta$ not both zero. Putting $t = t_0$ shows the vectors at $t_0$ are dependent, contrary to the hypothesis.

(b) If the vectors were dependent at some $t_1$, the lemma would make the solutions dependent on $I$, contradicting (a). ∎

Part (b) is the surprising half. A pair of solution curves cannot "line up" at some later instant, because if they did, uniqueness would run the alignment backwards to $t_0$. Together, (a), (b) and (c) say that for two solutions, independence on $I$, independence of the vectors at one point, and independence of the vectors at every point are the same thing.

### Every solution is a combination

> **Theorem 18.4 (general solution theorem)**
>
> (a) The system $\mathbf{x}' = A(t)\mathbf{x}$ has two linearly independent solutions on $I$. (b) If $\mathbf{x}_1$ and $\mathbf{x}_2$ are any two linearly independent solutions on $I$, then every solution can be written as $\mathbf{x} = c_1\mathbf{x}_1 + c_2\mathbf{x}_2$ for some constants $c_1$, $c_2$.

**Proof.** Choose a point $t_0$ in $I$.

(a) By Theorem 18.2 there are solutions $\mathbf{x}_1$ and $\mathbf{x}_2$ on $I$ with $\mathbf{x}_1(t_0) = \mathbf{i} = (1, 0)$ and $\mathbf{x}_2(t_0) = \mathbf{j} = (0, 1)$. The vectors $\mathbf{i}$ and $\mathbf{j}$ are independent, so by Theorem 18.3 the solutions are independent on $I$.

(b) Let $\mathbf{u}(t)$ be any solution on $I$. Because $\mathbf{x}_1$, $\mathbf{x}_2$ are independent solutions, Theorem 18.3(c) says $\mathbf{x}_1(t_0)$ and $\mathbf{x}_2(t_0)$ are independent vectors in the plane, so they form a basis: there are numbers $c_1$, $c_2$ with $\mathbf{u}(t_0) = c_1\mathbf{x}_1(t_0) + c_2\mathbf{x}_2(t_0)$. (Concretely, $c_1$ and $c_2$ solve a 2 by 2 linear system whose determinant is not zero.) Now $\mathbf{u}(t)$ and $c_1\mathbf{x}_1(t) + c_2\mathbf{x}_2(t)$ are two solutions that agree at $t_0$. By uniqueness they agree on all of $I$. ∎

Part (b) completes the proof of Theorem 18.1 for $n = 2$; for $n$ unknowns replace $\mathbf{i}$, $\mathbf{j}$ by the $n$ standard basis vectors. Part (a) answers a question we never asked in Chapter 16 because there we could always compute: a system with continuous variable coefficients always *has* a fundamental set, even when nobody can write it down.

> **Key idea: the shape of the solution set**
>
> For an $n$ by $n$ linear system with continuous coefficients on $I$, the solutions form an $n$-dimensional space. The map "solution $\mapsto$ its value at $t_0$" is a one-to-one correspondence between solutions and vectors in $\mathbb{R}^n$ (onto by existence, one-to-one by uniqueness). Every statement about independence of solutions can therefore be checked on their values at a single instant.

## 18.4 The Wronskian

### Definition

For constant vectors there is a standard test of independence: put them as the columns of a square matrix and compute the determinant. Applied to solutions, the determinant gets a name.

> **Definition (Wronskian of two vector functions)**
>
> For 2-vector functions $\mathbf{x}_1(t) = (x_1(t), y_1(t))$ and $\mathbf{x}_2(t) = (x_2(t), y_2(t))$, the **Wronskian** is the determinant whose columns are the two functions, $W(\mathbf{x}_1, \mathbf{x}_2)(t) = \begin{vmatrix} x_1(t) & x_2(t)\\ y_1(t) & y_2(t)\end{vmatrix} = x_1(t)y_2(t) - x_2(t)y_1(t)$.

At a single instant, the determinant test says

$$
W(\mathbf{x}_1, \mathbf{x}_2)(t_0) = 0 \quad\Longleftrightarrow\quad \mathbf{x}_1(t_0) \text{ and } \mathbf{x}_2(t_0) \text{ are dependent vectors.} \tag{18.2}
$$

Geometrically, $|W(t_0)|$ is the area of the parallelogram spanned by the two vectors $\mathbf{x}_1(t_0)$ and $\mathbf{x}_2(t_0)$, and the sign records their orientation (positive when turning from $\mathbf{x}_1$ to $\mathbf{x}_2$ is counterclockwise). The area is zero exactly when the parallelogram is flat, that is, when the vectors are parallel.

For general vector *functions*, the Wronskian says little: the pair $(1, t)$, $(t, t^2)$ of Section 18.2 has $W = 1\cdot t^2 - t\cdot t \equiv 0$ although the functions are independent, and the pair $(1, 0)$, $(0, t)$ of Worked example 18.2 has $W = t$, which is zero at one point only. For *solutions* of a system with continuous coefficients, the situation is clear-cut.

> **Theorem 18.5 (Wronskian vanishing theorem)**
>
> On an interval $I$ where the entries of $A(t)$ are continuous, let $\mathbf{x}_1$ and $\mathbf{x}_2$ be two solutions of $\mathbf{x}' = A(t)\mathbf{x}$ and $W(t)$ their Wronskian. Then either (a) $W(t) \equiv 0$ on $I$, and $\mathbf{x}_1$, $\mathbf{x}_2$ are linearly dependent on $I$; or (b) $W(t)$ is never 0 on $I$, and $\mathbf{x}_1$, $\mathbf{x}_2$ are linearly independent on $I$.

**Proof.** There are just two possibilities for the solutions. (a) If they are dependent, say $\mathbf{x}_2 = c\,\mathbf{x}_1$ on $I$, then the vectors are dependent at every point, and $W(t) = 0$ at every point by (18.2). (b) If they are independent, then by Theorem 18.3(c) the vectors are independent at every point of $I$, and $W(t) \ne 0$ at every point by (18.2). ∎

Lecture 28 puts the conclusion memorably: an ordinary function is zero here and there and nonzero the rest of the time, "well, not this Wronskian". It is like $e^t$, never zero, or it is zero all the time. In practice the theorem is a labour-saving device: **to test two solutions for independence, compute $W$ at one convenient point.**

The figure below contrasts the three pairs we have met. Only the pair that solves a system with continuous coefficients on the plotted interval obeys the either-or rule.

<!-- visual:f18-1 -->

### Connection with the Wronskian of Chapter 7

Chapter 7 defined the Wronskian of two solutions $y_1$, $y_2$ of a second-order equation as $y_1y_2' - y_2y_1'$. Lecture 28 leaves the connection to the homework, and it is short. Write $y'' + p(t)y' + q(t)y = 0$ as a system for $\mathbf{x} = (y, y')$:

$$
\begin{bmatrix} y\\ y'\end{bmatrix}' = \begin{bmatrix} 0 & 1\\ -q(t) & -p(t)\end{bmatrix}\begin{bmatrix} y\\ y'\end{bmatrix}.
$$

(For constant coefficients this is the companion matrix of Chapter 16.) A solution $y_1$ of the equation gives the solution $\mathbf{x}_1 = (y_1, y_1')$ of the system, and the vector Wronskian is

$$
W(\mathbf{x}_1, \mathbf{x}_2) = \begin{vmatrix} y_1 & y_2\\ y_1' & y_2'\end{vmatrix} = y_1y_2' - y_2y_1',
$$

the old Wronskian exactly. So the scalar Wronskian is a special case of the vector one, and Theorem 18.5 proves the either-or theorem for second-order equations too, provided $p$ and $q$ are continuous.

### Beyond the course: how the Wronskian evolves

Theorem 18.5 says the Wronskian of two solutions is either never zero or always zero. There is a formula that shows why, known as **Abel's formula** or the **Liouville formula**. It is not in the 18.03 notes, but it explains the either-or rule in one line and gives a useful check on calculations.

> **Theorem (Abel–Liouville formula; supplementary)**
>
> If $\mathbf{x}_1$, $\mathbf{x}_2$ solve $\mathbf{x}' = A(t)\mathbf{x}$ and $W(t)$ is their Wronskian, then $W'(t) = \operatorname{tr}A(t)\,W(t)$, where $\operatorname{tr}A = a + d$ is the trace. Consequently $W(t) = W(t_0)\exp\!\Big(\displaystyle\int_{t_0}^{t}\operatorname{tr}A(s)\,ds\Big)$.

**Proof.** Write $W = x_1y_2 - x_2y_1$ and differentiate with the product rule:

$$
W' = x_1'y_2 + x_1y_2' - x_2'y_1 - x_2y_1' .
$$

Substitute $x_i' = a x_i + b y_i$ and $y_i' = c x_i + d y_i$ (each solution satisfies the system):

$$
\begin{aligned}
W' &= (ax_1 + by_1)y_2 + x_1(cx_2 + dy_2) - (ax_2 + by_2)y_1 - x_2(cx_1 + dy_1)\\
&= a(x_1y_2 - x_2y_1) + b(y_1y_2 - y_2y_1) + c(x_1x_2 - x_2x_1) + d(x_1y_2 - x_2y_1)\\
&= (a + d)\,W .
\end{aligned}
$$

The $b$ and $c$ terms cancel in pairs. The resulting scalar equation $W' = \operatorname{tr}A(t)\,W$ is first-order linear, and Chapter 3 solves it: $W(t) = W(t_0)e^{\int_{t_0}^{t}\operatorname{tr}A}$. ∎

An exponential is never zero, so $W(t)$ is never zero unless $W(t_0) = 0$, in which case it is identically zero. That is Theorem 18.5 again, now with a formula.

> **Worked example 18.3: Wronskians, computed two ways**
>
> For the variable-coefficient system of Worked example 18.1, $W = \begin{vmatrix} t^3 & t^{-1}\\ t^3 & -t^{-1}\end{vmatrix} = -t^2 - t^2 = -2t^2$, which is never zero on $t > 0$: the solutions are independent, as we showed directly. Check with Abel's formula: $\operatorname{tr}A(t) = \frac1t + \frac1t = \frac2t$, so $W(t) = W(1)\exp\int_1^t \frac2s\,ds = W(1)\,t^2$, and indeed $W(1) = -2$.
>
> For the constant system $\mathbf{x}' = \begin{bmatrix} 1 & 4\\ 1 & 1\end{bmatrix}\mathbf{x}$, eigenvalues and eigenvectors give the solutions $\mathbf{x}_1 = e^{3t}(2, 1)$ and $\mathbf{x}_2 = e^{-t}(2, -1)$ (check: $(A - 3I)(2, 1) = (-2 + 4,\ 2 - 2) = (0, 0)$ and $(A + I)(2, -1) = (4 - 4,\ 2 - 2) = (0, 0)$). Their Wronskian is $W = 2e^{3t}(-e^{-t}) - 2e^{-t}e^{3t} = -4e^{2t}$. The trace is 2, and Abel's formula predicts $W(t) = W(0)e^{2t} = -4e^{2t}$. Agreed.

The interactive below lets you watch the parallelogram whose signed area is the Wronskian. Choose a constant matrix $A$ and two starting vectors; as time runs, the two solution vectors move, and the parallelogram turns and stretches, but it never collapses unless it started flat.

<!-- visual:i18-1 -->

Try three experiments. First, make the starting vectors parallel: the parallelogram stays flat forever, case (a) of Theorem 18.5. Second, pick a matrix with trace 0, such as $\begin{bmatrix} 0 & 1\\ -4 & 0\end{bmatrix}$: the shape changes but the area readout stays constant. Third, pick a matrix with negative trace: the area shrinks towards zero like $e^{t\operatorname{tr}A}$, but the readout never reaches zero at any finite time.

## 18.5 Fundamental matrices

### Packaging all solutions into one matrix

Lecture 28 introduces the next idea as the way that most people who work with systems actually look at solutions: instead of handling each solution separately, put them side by side in one matrix and study that matrix.

> **Definition (fundamental matrix)**
>
> If $\mathbf{x}_1$ and $\mathbf{x}_2$ are two linearly independent solutions of $\mathbf{x}' = A(t)\mathbf{x}$, the matrix whose columns are these solutions, $\Phi(t) = \begin{bmatrix} \mathbf{x}_1 & \mathbf{x}_2\end{bmatrix} = \begin{bmatrix} x_1 & x_2\\ y_1 & y_2\end{bmatrix}$, is called a **fundamental matrix** for the system (or "for $A$"). For an $n$ by $n$ system it is the $n$ by $n$ matrix whose columns are $n$ independent solutions.

The symbol $\Phi$ is the capital Greek letter phi; the course notes use it, while the lecturer writes a capital $X$ on the board, because the columns are $\mathbf{x}$'s. Lecture 28 calls the fundamental matrix "the precursor of the Wronskian": it is what the Wronskian was before the determinant was taken. Note the brackets: $\Phi(t)$ is a matrix, $\det\Phi(t) = W(t)$ is a number for each $t$.

**Example.** For $A = \begin{bmatrix} 1 & 4\\ 1 & 1\end{bmatrix}$, Worked example 18.3 found the independent solutions $e^{3t}(2, 1)$ and $e^{-t}(2, -1)$. A fundamental matrix is

$$
\Phi(t) = \begin{bmatrix} 2e^{3t} & 2e^{-t}\\ e^{3t} & -e^{-t}\end{bmatrix}.
$$

### The general solution as a matrix times a vector

The general solution $\mathbf{x} = c_1\mathbf{x}_1 + c_2\mathbf{x}_2$ is a combination of the columns of $\Phi$, and a combination of columns is exactly what a matrix times a vector computes:

$$
c_1\begin{bmatrix} x_1\\ y_1\end{bmatrix} + c_2\begin{bmatrix} x_2\\ y_2\end{bmatrix} = \begin{bmatrix} x_1c_1 + x_2c_2\\ y_1c_1 + y_2c_2\end{bmatrix} = \begin{bmatrix} x_1 & x_2\\ y_1 & y_2\end{bmatrix}\begin{bmatrix} c_1\\ c_2\end{bmatrix}.
$$

So

$$
\mathbf{x} = \Phi(t)\,\mathbf{c}, \qquad \mathbf{c} = \begin{bmatrix} c_1\\ c_2\end{bmatrix} \text{ an arbitrary constant vector.} \tag{18.3}
$$

Lecture 29 remarks that you cannot write the general solution with fewer symbols than that. Both the notes and the lecture warn about one trap: **the constant vector goes on the right.** We usually write the constants in front of the solutions, $c_1\mathbf{x}_1$, and it is tempting to write $\mathbf{c}\,\Phi$. But a column vector times a 2 by 2 matrix is not even defined, and the row vector $(c_1, c_2)$ times $\Phi$ gives $(c_1x_1 + c_2y_1,\ c_1x_2 + c_2y_2)$, which mixes the components of different solutions. It is wrong.

### Solving initial value problems

To solve $\mathbf{x}' = A(t)\mathbf{x}$ with $\mathbf{x}(t_0) = \mathbf{x}_0$, put $t = t_0$ in (18.3): we need $\Phi(t_0)\,\mathbf{c} = \mathbf{x}_0$. The determinant of $\Phi(t_0)$ is the Wronskian at $t_0$, which is not zero because the columns are independent solutions (Theorem 18.5). So $\Phi(t_0)$ is invertible, $\mathbf{c} = \Phi(t_0)^{-1}\mathbf{x}_0$, and

$$
\mathbf{x}(t) = \Phi(t)\,\Phi(t_0)^{-1}\,\mathbf{x}_0 . \tag{18.4}
$$

Written this way, it is "obvious" that the initial condition holds: at $t = t_0$ the product $\Phi(t_0)\Phi(t_0)^{-1}$ is the identity. Recall that the inverse of a 2 by 2 matrix is

$$
\begin{bmatrix} a & b\\ c & d\end{bmatrix}^{-1} = \frac{1}{ad - bc}\begin{bmatrix} d & -b\\ -c & a\end{bmatrix} \qquad (ad - bc \ne 0):
$$

swap the diagonal entries, change the signs of the other two, divide by the determinant. That is how the course's recitation video describes it too.

> **Worked example 18.4: an initial value problem through a fundamental matrix**
>
> Solve $\mathbf{x}' = \begin{bmatrix} 1 & 4\\ 1 & 1\end{bmatrix}\mathbf{x}$ with $\mathbf{x}(0) = (6, 1)$.
>
> With the fundamental matrix above, $\Phi(0) = \begin{bmatrix} 2 & 2\\ 1 & -1\end{bmatrix}$, whose determinant is $2(-1) - 2(1) = -4$ (the Wronskian at 0, as in Worked example 18.3). Its inverse is $\Phi(0)^{-1} = \frac{1}{-4}\begin{bmatrix} -1 & -2\\ -1 & 2\end{bmatrix} = \begin{bmatrix} 1/4 & 1/2\\ 1/4 & -1/2\end{bmatrix}$.
>
> Then $\mathbf{c} = \Phi(0)^{-1}(6, 1) = (\tfrac64 + \tfrac12,\ \tfrac64 - \tfrac12) = (2, 1)$, and
>
> $\mathbf{x}(t) = \Phi(t)\,\mathbf{c} = 2e^{3t}\begin{bmatrix} 2\\ 1\end{bmatrix} + e^{-t}\begin{bmatrix} 2\\ -1\end{bmatrix} = \begin{bmatrix} 4e^{3t} + 2e^{-t}\\ 2e^{3t} - e^{-t}\end{bmatrix}$.
>
> Check: at $t = 0$ this is $(4 + 2,\ 2 - 1) = (6, 1)$. And $\mathbf{x}'(0) = (12 - 2,\ 6 + 1) = (10, 7)$, while $A\mathbf{x}(0) = (6 + 4,\ 6 + 1) = (10, 7)$.

### Recognising a fundamental matrix

Since there are many ways to choose two independent solutions, there are many fundamental matrices; the course is careful to say "a" fundamental matrix, never "the". It is therefore useful to recognise one when you see one.

> **Theorem 18.6 (matrix equation for fundamental matrices)**
>
> A 2 by 2 matrix of differentiable functions $\Phi(t)$ is a fundamental matrix for $\mathbf{x}' = A(t)\mathbf{x}$ on $I$ if and only if $\Phi' = A\,\Phi$ and $\det\Phi(t) \ne 0$ (for one, and then for every, $t$ in $I$). Here $\Phi'$ is the matrix of derivatives of the entries.

**Proof.** The key is how a matrix product is built: the columns of $A\Phi$ are $A$ times the columns of $\Phi$. With $\Phi = \begin{bmatrix} \mathbf{x}_1 & \mathbf{x}_2\end{bmatrix}$,

$$
\Phi' = \begin{bmatrix} \mathbf{x}_1' & \mathbf{x}_2'\end{bmatrix} \qquad\text{and}\qquad A\Phi = \begin{bmatrix} A\mathbf{x}_1 & A\mathbf{x}_2\end{bmatrix}.
$$

Two matrices are equal when their columns are equal, so $\Phi' = A\Phi$ says exactly $\mathbf{x}_1' = A\mathbf{x}_1$ and $\mathbf{x}_2' = A\mathbf{x}_2$: both columns are solutions. Given that, $\det\Phi = W(\mathbf{x}_1, \mathbf{x}_2)$, and by Theorem 18.5 the solutions are independent exactly when this is nonzero at one point, and then it is nonzero at every point. ∎

The lecturer calls $\Phi' = A\Phi$ "a little stranger" than the vector equation and asks the class to get used to it: it is a **matrix differential equation**, whose unknown is a whole square matrix, and it says in one breath that every column is a solution.

### All fundamental matrices

Lecture 29 answers the question "how are all the fundamental matrices related?".

> **Theorem 18.7 (all fundamental matrices)**
>
> If $\Phi(t)$ is one fundamental matrix, then the fundamental matrices are exactly the matrices $\Phi(t)\,C$, where $C$ is a constant 2 by 2 matrix with $\det C \ne 0$.

**Proof.** First, any such $\Phi C$ is fundamental: $(\Phi C)' = \Phi'C = A\Phi C$ (a constant factor on the right passes through the derivative, entry by entry), and $\det(\Phi C) = \det\Phi\,\det C \ne 0$. By Theorem 18.6, $\Phi C$ is fundamental.

Conversely, let $\Psi = \begin{bmatrix} \mathbf{z}_1 & \mathbf{z}_2\end{bmatrix}$ be any fundamental matrix. Each column $\mathbf{z}_j$ is a solution, so by (18.3) it equals $\Phi\,\mathbf{c}_j$ for some constant vector $\mathbf{c}_j$. Putting the columns side by side, $\Psi = \begin{bmatrix} \Phi\mathbf{c}_1 & \Phi\mathbf{c}_2\end{bmatrix} = \Phi\begin{bmatrix} \mathbf{c}_1 & \mathbf{c}_2\end{bmatrix} = \Phi C$. Finally $\det\Psi = \det\Phi\,\det C$, and $\det\Psi \ne 0$ forces $\det C \ne 0$. ∎

Taking $t = t_0$ identifies the constant: $C = \Phi(t_0)^{-1}\Psi(t_0)$. So any two fundamental matrices satisfy $\Psi(t) = \Phi(t)\Phi(t_0)^{-1}\Psi(t_0)$, a relation the course's practice-problem solutions suggest as a way to check your answer against someone else's.

For example, multiplying the fundamental matrix of Worked example 18.4 on the right by $C = \begin{bmatrix} 1/2 & 0\\ 0 & -1/2\end{bmatrix}$ rescales its columns and gives another fundamental matrix, $\begin{bmatrix} e^{3t} & -e^{-t}\\ e^{3t}/2 & e^{-t}/2\end{bmatrix}$, with columns $e^{3t}(1, \tfrac12)$ and $e^{-t}(-1, \tfrac12)$: again the two normal modes, just scaled differently.

The variable-coefficient system of Worked example 18.1 has the fundamental matrix $\Phi(t) = \begin{bmatrix} t^3 & t^{-1}\\ t^3 & -t^{-1}\end{bmatrix}$ on $t > 0$. Check $\Phi' = A\Phi$ in one line: $\Phi' = \begin{bmatrix} 3t^2 & -t^{-2}\\ 3t^2 & t^{-2}\end{bmatrix}$ and $A\Phi = \frac1t\begin{bmatrix} t^3 + 2t^3 & t^{-1} - 2t^{-1}\\ 2t^3 + t^3 & 2t^{-1} - t^{-1}\end{bmatrix}$, which is the same. Everything in this section works for it, with $t_0 = 1$ in place of $t_0 = 0$.

## 18.6 The normalized fundamental matrix

### The best choice of fundamental matrix

Is there a best fundamental matrix? The course notes offer two answers. For constant coefficients with real distinct eigenvalues, the matrix of normal modes is natural, because its columns are the simplest solutions. But formula (18.4) suggests another choice, one that makes the dependence on the initial condition transparent: choose the columns so that $\Phi(t_0) = I$. Then $\Phi(t_0)^{-1} = I$ and (18.4) becomes simply $\mathbf{x}(t) = \Phi(t)\,\mathbf{x}_0$.

$\Phi(t_0) = I$ means the first column is the solution starting at $\mathbf{i} = (1, 0)$ and the second the solution starting at $\mathbf{j} = (0, 1)$. By uniqueness those two solutions are determined, so this fundamental matrix is unique.

> **Definition (normalized fundamental matrix)**
>
> The unique matrix $\widetilde\Phi_{t_0}(t)$ satisfying $\widetilde\Phi_{t_0}' = A\,\widetilde\Phi_{t_0}$ and $\widetilde\Phi_{t_0}(t_0) = I$ is called the **normalized fundamental matrix at $t_0$** for $A$.

It really is a fundamental matrix by Theorem 18.6, because its determinant is 1 at $t_0$. When $t_0 = 0$, as it almost always is, we write $\widetilde\Phi_0$, and the solution of $\mathbf{x}' = A(t)\mathbf{x}$, $\mathbf{x}(0) = \mathbf{x}_0$ is

$$
\mathbf{x}(t) = \widetilde\Phi_0(t)\,\mathbf{x}_0 = x_0\,(\text{column 1}) + y_0\,(\text{column 2}) . \tag{18.5}
$$

Read (18.5) as a recipe for any starting point $\mathbf{x}_0 = (x_0, y_0)$: take $x_0$ copies of the solution that starts at $\mathbf{i}$ and $y_0$ copies of the solution that starts at $\mathbf{j}$. Engineers call $\widetilde\Phi_{t_0}(t)$ the *state-transition matrix*: it carries the state at time $t_0$ to the state at time $t$.

### Computing it

There are two ways, and the notes give both.

1. **By inspection.** Find the solutions starting at $\mathbf{i}$ and $\mathbf{j}$ directly, when that is easy.
2. **From any fundamental matrix.** Compute $\widetilde\Phi_{t_0}(t) = \Phi(t)\,\Phi(t_0)^{-1}$.

Why does method 2 work? By Theorem 18.7, $\Phi(t)\Phi(t_0)^{-1}$ is a fundamental matrix (it is $\Phi$ times the constant invertible matrix $C = \Phi(t_0)^{-1}$). Directly: $\big(\Phi(t)\Phi(t_0)^{-1}\big)' = \Phi'(t)\Phi(t_0)^{-1} = A\,\Phi(t)\Phi(t_0)^{-1}$, using the rule $(MC)' = M'C$ for a constant matrix $C$. And at $t = t_0$ it equals $I$. These are the two defining conditions, and the normalized matrix is unique, so they must be equal.

> **Worked example 18.5: two normalized fundamental matrices**
>
> **(a) By inspection.** The oscillator $y'' + 4y = 0$ becomes the system $x' = y$, $y' = -4x$ for $\mathbf{x} = (x, y) = (y_{\text{osc}}, y_{\text{osc}}')$, with $A = \begin{bmatrix} 0 & 1\\ -4 & 0\end{bmatrix}$. The oscillator solution with position 1 and velocity 0 is $\cos 2t$, giving the system solution $(\cos 2t,\ -2\sin 2t)$ that starts at $\mathbf{i}$. The solution with position 0 and velocity 1 is $\tfrac12\sin 2t$, giving $(\tfrac12\sin 2t,\ \cos 2t)$ that starts at $\mathbf{j}$. Hence $\widetilde\Phi_0(t) = \begin{bmatrix} \cos 2t & \tfrac12\sin 2t\\ -2\sin 2t & \cos 2t\end{bmatrix}$. Its determinant is $\cos^2 2t + \sin^2 2t = 1$ for every $t$, as Abel's formula predicts for a matrix with trace 0.
>
> **(b) From a fundamental matrix.** For $A = \begin{bmatrix} 1 & 4\\ 1 & 1\end{bmatrix}$, use $\Phi$ and $\Phi(0)^{-1}$ from Worked example 18.4:
>
> $\widetilde\Phi_0(t) = \begin{bmatrix} 2e^{3t} & 2e^{-t}\\ e^{3t} & -e^{-t}\end{bmatrix}\begin{bmatrix} 1/4 & 1/2\\ 1/4 & -1/2\end{bmatrix} = \begin{bmatrix} \tfrac12(e^{3t} + e^{-t}) & e^{3t} - e^{-t}\\ \tfrac14(e^{3t} - e^{-t}) & \tfrac12(e^{3t} + e^{-t})\end{bmatrix}$.
>
> For instance the (1, 1) entry is $2e^{3t}\cdot\tfrac14 + 2e^{-t}\cdot\tfrac14$. Check: at $t = 0$ the matrix is $\begin{bmatrix} 1 & 0\\ 0 & 1\end{bmatrix}$. The solution of Worked example 18.4 is now $\widetilde\Phi_0(t)(6, 1)$: the first entry is $3(e^{3t} + e^{-t}) + (e^{3t} - e^{-t}) = 4e^{3t} + 2e^{-t}$, as before.

For the variable-coefficient system of Worked example 18.1 the natural base point is $t_0 = 1$ (the coefficients are not defined at 0). With $\Phi(1) = \begin{bmatrix} 1 & 1\\ 1 & -1\end{bmatrix}$ and $\Phi(1)^{-1} = \frac12\begin{bmatrix} 1 & 1\\ 1 & -1\end{bmatrix}$,

$$
\widetilde\Phi_1(t) = \Phi(t)\Phi(1)^{-1} = \frac12\begin{bmatrix} t^3 + t^{-1} & t^3 - t^{-1}\\ t^3 - t^{-1} & t^3 + t^{-1}\end{bmatrix}, \qquad t > 0 .
$$

Notice one difference from the constant case: for constant $A$, the normalized matrix at $t_0$ is just the one at 0 shifted in time, $\widetilde\Phi_{t_0}(t) = \widetilde\Phi_0(t - t_0)$ (Exercise 9 proves this), because a time shift of a solution is again a solution. For variable coefficients, there is no such shortcut: the dynamics depend on the clock.

## 18.7 The exponential matrix

### The one-by-one case suggests a formula

Lecture 29 looks for a formula by asking a simple question: is there a special case we can already solve? Yes, the 1 by 1 case. A 1 by 1 matrix $[a]$ is just a number, and $x' = ax$ has the solution $x = e^{at}$ (times a constant). The lecturer gives a proof of $\frac{d}{dt}e^{at} = ae^{at}$ that is designed to generalise: use the power series

$$
e^{at} = 1 + at + \frac{a^2t^2}{2!} + \frac{a^3t^3}{3!} + \cdots
$$

and differentiate term by term:

$$
\frac{d}{dt}e^{at} = 0 + a + a^2t + \frac{a^3t^2}{2!} + \cdots = a\Big(1 + at + \frac{a^2t^2}{2!} + \cdots\Big) = a\,e^{at}.
$$

Nothing in this calculation needed $a$ to be a number rather than a square matrix, except the very first term: we cannot add the number 1 to a matrix. The natural replacement is the identity matrix $I$, the matrix that plays the role of 1.

> **Definition (exponential matrix)**
>
> For a constant $n$ by $n$ matrix $A$, the **exponential matrix** is $e^{A} = I + A + \dfrac{A^2}{2!} + \dfrac{A^3}{3!} + \cdots + \dfrac{A^k}{k!} + \cdots$. With a variable $t$ included, $e^{At} = I + At + A^2\dfrac{t^2}{2!} + \cdots + A^k\dfrac{t^k}{k!} + \cdots$.

Each term is an $n$ by $n$ matrix, and the $(i, j)$ entry of $e^{A}$ is the sum of the infinite series formed by the $(i, j)$ entries of the terms. The second formula is not a new definition: it is the first applied to the matrix $At$, since $(At)^k = A^kt^k$ (the number $t$ commutes with everything). The series always converges; see the remark at the end of this section.

> **Worked example 18.6: three exponentials straight from the series**
>
> **(a) A diagonal matrix.** For $A = \begin{bmatrix} a & 0\\ 0 & b\end{bmatrix}$, the powers are $A^k = \begin{bmatrix} a^k & 0\\ 0 & b^k\end{bmatrix}$, so the series is diagonal and each diagonal entry is a scalar exponential series: $e^{At} = \begin{bmatrix} e^{at} & 0\\ 0 & e^{bt}\end{bmatrix}$.
>
> **(b) A nilpotent matrix.** For $N = \begin{bmatrix} 0 & 1\\ 0 & 0\end{bmatrix}$, $N^2 = \begin{bmatrix} 0 & 0\\ 0 & 0\end{bmatrix}$, so all later powers vanish and the series stops: $e^{Nt} = I + Nt = \begin{bmatrix} 1 & t\\ 0 & 1\end{bmatrix}$. (A matrix some power of which is zero is called *nilpotent*.)
>
> **(c) A matrix whose square is a multiple of $I$.** For $A = \begin{bmatrix} 0 & 1\\ 4 & 0\end{bmatrix}$, $A^2 = \begin{bmatrix} 4 & 0\\ 0 & 4\end{bmatrix} = 4I$. So $A^3 = 4A$, $A^4 = 16I$, and in general $A^{2m} = 4^mI$, $A^{2m+1} = 4^mA$. Splitting the series into even and odd powers,
>
> $e^{At} = \Big(1 + \frac{4t^2}{2!} + \frac{16t^4}{4!} + \cdots\Big)I + \Big(t + \frac{4t^3}{3!} + \frac{16t^5}{5!} + \cdots\Big)A$.
>
> The first bracket is $1 + \frac{(2t)^2}{2!} + \frac{(2t)^4}{4!} + \cdots = \cosh 2t$. The second is $\frac12\Big(2t + \frac{(2t)^3}{3!} + \cdots\Big) = \frac12\sinh 2t$. Hence $e^{At} = \begin{bmatrix} \cosh 2t & \tfrac12\sinh 2t\\ 2\sinh 2t & \cosh 2t\end{bmatrix}$, using $\cosh u = \frac12(e^u + e^{-u})$ and $\sinh u = \frac12(e^u - e^{-u})$. Check: at $t = 0$ this is $I$, and the derivative at $t = 0$ is $\begin{bmatrix} 0 & 1\\ 4 & 0\end{bmatrix} = A$.

Lecture 29 does case (c) with $A = \begin{bmatrix} 0 & 1\\ 1 & 0\end{bmatrix}$ (the system $x' = y$, $y' = x$) and finds $\cosh t$ and $\sinh t$; the lecturer notes that the series would be cosine and sine "if only they alternated their signs" (they do, for $\begin{bmatrix} 0 & 1\\ -1 & 0\end{bmatrix}$; see Exercise 8).

### The exponential matrix solves the system

> **Theorem 18.8 (the exponential matrix is the normalized fundamental matrix)**
>
> Let $A$ be a constant square matrix. Then (a) $e^{At} = \widetilde\Phi_0(t)$, the normalized fundamental matrix at 0; and (b) the unique solution of $\mathbf{x}' = A\mathbf{x}$, $\mathbf{x}(0) = \mathbf{x}_0$ is
>
> $\mathbf{x}(t) = e^{At}\,\mathbf{x}_0$.

**Proof.** (a) We check the two defining conditions of $\widetilde\Phi_0$. At $t = 0$ every term of the series except the first vanishes, so $e^{A\cdot 0} = I$. For the matrix differential equation, differentiate the series term by term (the step the course assumes; it is justified because the series converges uniformly on bounded intervals). Since $A^k$ is a constant matrix,

$$
\frac{d}{dt}\Big(A^k\frac{t^k}{k!}\Big) = A^k\frac{t^{k-1}}{(k-1)!},
$$

so

$$
\frac{d}{dt}e^{At} = A + A^2t + A^3\frac{t^2}{2!} + \cdots = A\Big(I + At + A^2\frac{t^2}{2!} + \cdots\Big) = A\,e^{At}.
$$

So $\Phi = e^{At}$ satisfies $\Phi' = A\Phi$ and $\Phi(0) = I$, and by uniqueness of the normalized fundamental matrix, $e^{At} = \widetilde\Phi_0(t)$.

(b) Combine (a) with (18.5). ∎

The notes call this "a royal road to the solution": no eigenvalues, no eigenvectors, you just write down the answer. Lecture 29 derives (b) directly as well. The general solution is $e^{At}\mathbf{c}$ by (18.3), and putting $t = 0$ gives $\mathbf{x}_0 = I\mathbf{c}$, so $\mathbf{c} = \mathbf{x}_0$; the lecturer calls this "a total joke". He also repeats the warning of Section 18.5 in a new form: in one variable we often write $x = x_0e^{at}$, with the constant in front, but $\mathbf{x}_0\,e^{At}$ is a column vector in front of a square matrix, which is undefined. MATLAB will reject it as an illegal operation.

Compare the scalar and the matrix statements side by side:

| | one equation | system |
|---|---|---|
| equation | $x' = ax$, $x(0) = x_0$ | $\mathbf{x}' = A\mathbf{x}$, $\mathbf{x}(0) = \mathbf{x}_0$ |
| definition | $e^{at} = 1 + at + a^2t^2/2! + \cdots$ | $e^{At} = I + At + A^2t^2/2! + \cdots$ |
| derivative | $(e^{at})' = a\,e^{at}$ | $(e^{At})' = A\,e^{At}$ |
| value at 0 | $e^{0} = 1$ | $e^{A\cdot 0} = I$ |
| solution | $x = e^{at}x_0$ | $\mathbf{x} = e^{At}\mathbf{x}_0$ (vector on the right) |

### How fast does the series converge?

In practice the series is a definition, not a computing method. The figure shows partial sums of the (1, 1) entry of $e^{At}$ for Lecture 29's matrix $A = \begin{bmatrix} 0 & 1\\ 1 & 0\end{bmatrix}$, where the exact value is $\cosh t$. Each partial sum is a polynomial, so it eventually falls far below the exponential growth of $\cosh t$; adding terms pushes the agreement further out. At $t = 1$ the terms through $t^4$ already give 1.5417 against $\cosh 1 = 1.5431$, but at $t = 4$ the terms through $t^8$ give only 26.98 against $\cosh 4 = 27.31$.

<!-- visual:f18-2 -->

Lecture 29 is candid about this: the series is "almost impossible to calculate" by hand except in special cases, and what makes the exponential matrix valuable is its role as a theoretical tool. Numerically, it has the same status in MATLAB, Maple or Mathematica as the ordinary exponential function: one command (`expm` in MATLAB and in SciPy) returns it to any desired accuracy, using cleverer algorithms than summing the series.

**Beyond the course: why the series always converges.** Let $m$ be the largest absolute value of an entry of the $n$ by $n$ matrix $A$. Each entry of $A^2$ is a sum of $n$ products of two entries, so it is at most $nm^2$ in absolute value; by induction each entry of $A^k$ is at most $n^{k-1}m^k \le (nm)^k$. So the $(i, j)$ entries of the terms $A^kt^k/k!$ are bounded by $(nm|t|)^k/k!$, the terms of the convergent series for $e^{nm|t|}$. By the comparison test each entry series converges absolutely, for every matrix and every $t$.

## 18.8 Rules for the exponential matrix

### The exponential law, and why it usually fails

The ordinary exponential obeys $e^{a + b} = e^ae^b$; that law is, as the lecturer says, the reason exponentials came into being. For matrices both sides of $e^{A + B} = e^Ae^B$ make sense (both are $n$ by $n$ matrices), but the answer to whether they are equal is, in the lecturer's words, "not in a pig's eye". It is true when $A$ and $B$ commute, and essentially only then.

> **Worked example 18.7: the exponential law fails**
>
> Let $A = \begin{bmatrix} 0 & 1\\ 0 & 0\end{bmatrix}$ and $B = \begin{bmatrix} 0 & 0\\ 1 & 0\end{bmatrix}$. Both are nilpotent, so as in Worked example 18.6(b), $e^A = \begin{bmatrix} 1 & 1\\ 0 & 1\end{bmatrix}$ and $e^B = \begin{bmatrix} 1 & 0\\ 1 & 1\end{bmatrix}$. Then
>
> $e^Ae^B = \begin{bmatrix} 2 & 1\\ 1 & 1\end{bmatrix}, \qquad e^Be^A = \begin{bmatrix} 1 & 1\\ 1 & 2\end{bmatrix}$.
>
> These are not even equal to each other. And $A + B = \begin{bmatrix} 0 & 1\\ 1 & 0\end{bmatrix}$ is Lecture 29's matrix, whose exponential is $\begin{bmatrix} \cosh 1 & \sinh 1\\ \sinh 1 & \cosh 1\end{bmatrix} \approx \begin{bmatrix} 1.5431 & 1.1752\\ 1.1752 & 1.5431\end{bmatrix}$, different from both. The culprit: $AB = \begin{bmatrix} 1 & 0\\ 0 & 0\end{bmatrix}$ but $BA = \begin{bmatrix} 0 & 0\\ 0 & 1\end{bmatrix}$.

Where exactly does commutativity enter? Expand both sides to second order. On the left, $e^{A + B} = I + (A + B) + \frac12(A + B)^2 + \cdots$, and $(A + B)^2 = A^2 + AB + BA + B^2$. On the right, $e^Ae^B = (I + A + \frac12A^2 + \cdots)(I + B + \frac12B^2 + \cdots) = I + A + B + \frac12A^2 + AB + \frac12B^2 + \cdots$. The second-order terms agree only if $\frac12(AB + BA) = AB$, that is, $BA = AB$. As the lecturer says, everything works if you can turn $AB + BA$ into $2AB$, and if you cannot, it does not.

> **Theorem 18.9 (exponential law for commuting matrices)**
>
> If $BC = CB$, then $e^{(B + C)t} = e^{Bt}e^{Ct}$.

**Proof (by uniqueness).** Let $\Psi(t) = e^{Bt}e^{Ct}$. By the product rule (keeping the order of factors), $\Psi' = Be^{Bt}e^{Ct} + e^{Bt}Ce^{Ct}$. Because $C$ commutes with $B$, it commutes with every power of $B$ and hence with every partial sum of the series for $e^{Bt}$, and so with $e^{Bt}$ itself: $e^{Bt}C = Ce^{Bt}$. Therefore $\Psi' = (B + C)e^{Bt}e^{Ct} = (B + C)\Psi$, and $\Psi(0) = I$. So $\Psi$ is the normalized fundamental matrix at 0 for $B + C$, which by Theorem 18.8 is $e^{(B + C)t}$. ∎

The lecturer lists the three most significant cases of the "lucky accident" of commuting matrices:

- $B = cI$, a multiple of the identity, which commutes with every matrix. So $e^{(cI + C)t} = e^{ct}e^{Ct}$: a shift of the diagonal just multiplies the exponential by $e^{ct}$.
- $C = -B$. Then $e^{Bt}e^{-Bt} = e^{0} = I$, so **$e^{-Bt}$ is the inverse of $e^{Bt}$**. The lecturer calls this the main survivor of the exponential law. In particular $e^{At}$ is always invertible.
- $C = B^{-1}$ (when $B$ is invertible), since $BB^{-1} = B^{-1}B = I$.

Two more consequences, both proved in the exercises: $e^{A(t + s)} = e^{At}e^{As}$ for all $t$, $s$, because $At$ and $As$ commute (Exercise 9); and, beyond the course, $\det e^{At} = e^{t\operatorname{tr}A}$, which is Abel's formula for the normalized fundamental matrix ($W(0) = \det I = 1$).

**Example (the notes' splitting technique).** To compute $e^{At}$ for $A = \begin{bmatrix} 3 & 1\\ 0 & 3\end{bmatrix}$, split $A = 3I + N$ with $N = \begin{bmatrix} 0 & 1\\ 0 & 0\end{bmatrix}$. The two pieces commute (one is a multiple of $I$), so by Theorem 18.9 and Worked example 18.6,

$$
e^{At} = e^{3t}\,e^{Nt} = e^{3t}\begin{bmatrix} 1 & t\\ 0 & 1\end{bmatrix}.
$$

The solution of $\mathbf{x}' = A\mathbf{x}$ with $\mathbf{x}(0) = (2, -1)$ is $\mathbf{x} = e^{3t}(2 - t,\ -1)$. The factor $t$ is the signature of a repeated eigenvalue with only one eigenvector (Chapter 16); the exponential matrix produces it without any talk of generalised eigenvectors. Lecture 29 points out that matrices of the form $\begin{bmatrix} a & b\\ b & a\end{bmatrix}$ can be handled the same way, as $aI + \begin{bmatrix} 0 & b\\ b & 0\end{bmatrix}$.

## 18.9 Computing the exponential matrix

### The garden-variety method

The series works only for special matrices, and the splitting trick only when the pieces commute and have computable exponentials. The method that always works was given at the end of Lecture 29, in the last two and a half minutes ("in which to do the impossible"). It follows from Theorem 18.8 and Section 18.6:

$$
e^{At} = \Phi(t)\,\Phi(0)^{-1} \quad\text{for any fundamental matrix } \Phi \text{ of } \mathbf{x}' = A\mathbf{x}. \tag{18.6}
$$

The lecturer's argument: $\Phi(t)\Phi(0)^{-1}$ is a fundamental matrix (Theorem 18.7) and equals $I$ at $t = 0$. The matrix $e^{At}$ has the same two properties, so they are the same matrix. In practice: find a fundamental matrix with eigenvalues and eigenvectors, evaluate it at 0, invert, multiply. Lecture 30 admits that this brings "no gain in simplicity or no gain in ease of calculation"; the work is the eigenvalue work of Chapter 16. What changes is the language, and the resulting formula is the one you can quote.

For instance, Worked example 18.5(b) computed $\widetilde\Phi_0$ for $A = \begin{bmatrix} 1 & 4\\ 1 & 1\end{bmatrix}$ by exactly this recipe, so by Theorem 18.8

$$
e^{At} = \begin{bmatrix} \tfrac12(e^{3t} + e^{-t}) & e^{3t} - e^{-t}\\ \tfrac14(e^{3t} - e^{-t}) & \tfrac12(e^{3t} + e^{-t})\end{bmatrix}.
$$

Two sanity checks are worth making every time. At $t = 0$ the matrix must be $I$. Its derivative at $t = 0$ must be $A$: here the derivative of the (1, 2) entry at 0 is $3 + 1 = 4$, of the (2, 1) entry is $\tfrac14(3 + 1) = 1$, and of each diagonal entry is $\tfrac12(3 - 1) = 1$, which reproduces $A$.

Similarly, Worked example 18.5(a) found $e^{At}$ for the oscillator matrix $\begin{bmatrix} 0 & 1\\ -4 & 0\end{bmatrix}$. The top row of that matrix, $\cos 2t$ and $\tfrac12\sin 2t$, is the pair of scalar solutions of $y'' + 4y = 0$ with initial values (1, 0) and (0, 1). This is true for every companion matrix: the top row of $e^{At}$ is the *normalized pair* of solutions of the second-order equation, a fact the course's Problem Set 9 asks you to observe for $x'' + 2x' + 2x = 0$.

### With eigenvalues and eigenvectors: $e^{At} = Se^{\Lambda t}S^{-1}$

Suppose the $2$ by $2$ matrix $A$ has two independent eigenvectors $\mathbf{v}_1$, $\mathbf{v}_2$ with eigenvalues $\lambda_1$, $\lambda_2$ (for instance, two distinct real eigenvalues). Put the eigenvectors in the columns of $S = \begin{bmatrix} \mathbf{v}_1 & \mathbf{v}_2\end{bmatrix}$ and the eigenvalues on the diagonal of $\Lambda = \begin{bmatrix} \lambda_1 & 0\\ 0 & \lambda_2\end{bmatrix}$ (capital lambda). The normal modes form the fundamental matrix

$$
\Phi(t) = \begin{bmatrix} e^{\lambda_1 t}\mathbf{v}_1 & e^{\lambda_2 t}\mathbf{v}_2\end{bmatrix} = \begin{bmatrix} \mathbf{v}_1 & \mathbf{v}_2\end{bmatrix}\begin{bmatrix} e^{\lambda_1 t} & 0\\ 0 & e^{\lambda_2 t}\end{bmatrix} = S\,e^{\Lambda t},
$$

because multiplying by a diagonal matrix on the right scales the columns. Since $\Phi(0) = S$, formula (18.6) gives

$$
e^{At} = S\,e^{\Lambda t}\,S^{-1}. \tag{18.7}
$$

The same reasoning gives $A$ itself from its eigen-data. Lecture 30 writes the eigenvector equations $A\mathbf{v}_1 = \lambda_1\mathbf{v}_1$, $A\mathbf{v}_2 = \lambda_2\mathbf{v}_2$ as one matrix equation, $AS = \begin{bmatrix} \lambda_1\mathbf{v}_1 & \lambda_2\mathbf{v}_2\end{bmatrix} = S\Lambda$, so that

$$
A = S\,\Lambda\,S^{-1}. \tag{18.8}
$$

(Formula (18.7) also follows from the series: $A^k = (S\Lambda S^{-1})(S\Lambda S^{-1})\cdots = S\Lambda^kS^{-1}$, because each inner $S^{-1}S$ cancels, and summing $S\Lambda^kS^{-1}t^k/k!$ gives $Se^{\Lambda t}S^{-1}$ by Worked example 18.6(a).)

> **Worked example 18.8: from eigen-data to $e^{Bt}$, $B$ and a solution**
>
> A matrix $B$ has eigenvalue $-1$ with eigenvector $(1, 2)$ and eigenvalue 2 with eigenvector $(1, -1)$. Find $e^{Bt}$, find $B$, and solve $\mathbf{u}' = B\mathbf{u}$ with $\mathbf{u}(0) = (3, 0)$. (Problems of this shape appear on the course's final exam.)
>
> Here $S = \begin{bmatrix} 1 & 1\\ 2 & -1\end{bmatrix}$, with determinant $-1 - 2 = -3$, so $S^{-1} = \frac{1}{-3}\begin{bmatrix} -1 & -1\\ -2 & 1\end{bmatrix} = \frac13\begin{bmatrix} 1 & 1\\ 2 & -1\end{bmatrix}$. Then
>
> $e^{Bt} = \begin{bmatrix} e^{-t} & e^{2t}\\ 2e^{-t} & -e^{2t}\end{bmatrix}\cdot\frac13\begin{bmatrix} 1 & 1\\ 2 & -1\end{bmatrix} = \frac13\begin{bmatrix} e^{-t} + 2e^{2t} & e^{-t} - e^{2t}\\ 2e^{-t} - 2e^{2t} & 2e^{-t} + e^{2t}\end{bmatrix}$.
>
> The first factor is $Se^{\Lambda t}$: the eigenvectors scaled by their exponentials. Check $t = 0$: $\frac13\begin{bmatrix} 3 & 0\\ 0 & 3\end{bmatrix} = I$.
>
> For $B$, either use (18.8) or differentiate $e^{Bt}$ at 0: $B = \frac13\begin{bmatrix} -1 + 4 & -1 - 2\\ -2 - 4 & -2 + 2\end{bmatrix} = \begin{bmatrix} 1 & -1\\ -2 & 0\end{bmatrix}$. Check: $B(1, 2) = (1 - 2,\ -2) = -(1, 2)$ and $B(1, -1) = (1 + 1,\ -2) = 2(1, -1)$.
>
> Finally $\mathbf{u}(t) = e^{Bt}(3, 0)$ is 3 times the first column: $\mathbf{u}(t) = (e^{-t} + 2e^{2t},\ 2e^{-t} - 2e^{2t})$. Equivalently, $(3, 0) = 1\cdot(1, 2) + 2\cdot(1, -1)$, so $\mathbf{u} = e^{-t}(1, 2) + 2e^{2t}(1, -1)$: the same answer through the normal modes.

### Complex eigenvalues

When the eigenvalues are complex, $a \pm bi$, the fundamental matrix is built from the real and imaginary parts of one complex normal mode (Chapter 16), and (18.6) then gives a real $e^{At}$. The cleanest case is the matrix $A = \begin{bmatrix} a & -b\\ b & a\end{bmatrix}$, which the course's Problem Set 9 identifies with multiplication by the complex number $a + bi$. Split $A = aI + bJ$ with $J = \begin{bmatrix} 0 & -1\\ 1 & 0\end{bmatrix}$. Since $J^2 = -I$, the series for $e^{bJt}$ separates into even and odd powers with alternating signs, giving $\cos bt\,I + \sin bt\,J$ (Exercise 8). The pieces commute, so

$$
e^{At} = e^{at}\begin{bmatrix} \cos bt & -\sin bt\\ \sin bt & \cos bt\end{bmatrix}:
$$

a rotation through angle $bt$ combined with a stretch by $e^{at}$, the matrix form of $e^{(a + bi)t} = e^{at}(\cos bt + i\sin bt)$. The course's Practice Problems 35 work a matrix that is not of this special form, $A = \begin{bmatrix} 1 & 1\\ -4 & 1\end{bmatrix}$ with eigenvalues $1 \pm 2i$, by the general recipe, and obtain $e^{At} = e^t\begin{bmatrix} \cos 2t & \tfrac12\sin 2t\\ -2\sin 2t & \cos 2t\end{bmatrix}$; Exercise 6 asks you to do one yourself.

The next figure shows what the columns of $e^{At}$ do, for $A = \begin{bmatrix} -1 & -2\\ 2 & -1\end{bmatrix}$ (so $a = -1$, $b = 2$). Column 1 is the solution that starts at $(1, 0)$ and column 2 the solution that starts at $(0, 1)$; both spiral inward, a quarter-turn apart. The solution starting at $(1, 1)$ is their sum at every instant, as (18.5) says: at each marked time, it is the fourth corner of the parallelogram built on the two column vectors.

<!-- visual:f18-3 -->

### Reading the system back from its solutions

The relation between $A$, its solutions and $e^{At}$ runs in every direction, and the course likes problems that run it backwards.

- From $e^{At}$ to $A$: differentiate at $t = 0$, since $\frac{d}{dt}e^{At}\big|_{t=0} = Ae^{A\cdot 0} = A$.
- From two independent solutions to $e^{At}$: put them in a fundamental matrix and use (18.6).
- From normal modes $e^{\lambda t}\mathbf{v}$ to $A$: they give the eigen-data, then (18.8).
- From $e^{A}$ to the eigenvalues of $A$: if $A\mathbf{v} = \lambda\mathbf{v}$, then $A^k\mathbf{v} = \lambda^k\mathbf{v}$ for every $k$, so $e^{A}\mathbf{v} = e^{\lambda}\mathbf{v}$. The eigenvalues of $e^{A}$ are the exponentials of those of $A$, with the same eigenvectors (Practice Problems 35 use this).

Exercises 11 and 12 practise all four.

### Repeated eigenvalues

If $A$ has a repeated eigenvalue $\lambda$ with only one independent eigenvector (the defective case of Chapter 16), there is no $S$ to diagonalise with, but the splitting trick of Section 18.8 always works for 2 by 2 matrices: $N = A - \lambda I$ satisfies $N^2 = 0$ (a consequence of the characteristic polynomial being $(s - \lambda)^2$; beyond the course this is the Cayley–Hamilton theorem). Since $\lambda I$ commutes with $N$,

$$
e^{At} = e^{\lambda t}e^{Nt} = e^{\lambda t}\big(I + (A - \lambda I)t\big).
$$

For example, $A = \begin{bmatrix} 3 & 1\\ 0 & 3\end{bmatrix}$ gives back $e^{3t}\begin{bmatrix} 1 & t\\ 0 & 1\end{bmatrix}$, as in Section 18.8.

## 18.10 Decoupling: the same formula in engineers' language

Lecture 30 is devoted to what the lecturer calls a third method that "saves no work at all and only amounts to a change of language", taught because engineering departments asked for it. It is worth knowing, both because many books and papers speak this language and because it explains formula (18.7) in a way that is easy to remember.

### Decoupled systems

A system is **decoupled** when each equation involves only one unknown:

$$
u' = k_1u, \qquad v' = k_2v .
$$

This is not really a system at all; in the lecturer's words it is "two problems from the first day of the term", solved at once by $u = c_1e^{k_1t}$, $v = c_2e^{k_2t}$. A coupled system, by contrast, has both unknowns on the right of each equation and must be solved for both together. The aim of decoupling is to find new variables, linear combinations of $x$ and $y$, in which the system becomes decoupled.

The lecture starts with an example where physics suggests the variables: a two-compartment ice-cube tray in which water leaks through a gap between compartments of cross-sections 1 (the compartment with height $x$) and 2 (height $y$). With these heights the system is $x' = -2x + 2y$, $y' = x - y$. The lecturer picks the total amount of water $u = x + 2y$ (which must be constant, since no water enters or leaves) and the height difference $v = x - y$ (which drives the flow), and finds $u' = 0$, $v' = -3v$: decoupled. Physics does not always hand you the right variables, so the lecture then gives the general method.

### The general method

Introduce new variables $\mathbf{u} = (u, v)$ through $\mathbf{x} = E\,\mathbf{u}$, where $E$ is the matrix whose columns are eigenvectors of $A$ (the lecturer chooses the letter $E$ because it follows $D$, the "decoupling matrix" $D = E^{-1}$ that gives $\mathbf{u} = D\mathbf{x}$, and because it starts the word *eigenvector*). Substitute into $\mathbf{x}' = A\mathbf{x}$. Since $E$ is constant, $\mathbf{x}' = E\mathbf{u}'$, and with $AE = E\Lambda$ from Section 18.9:

$$
E\,\mathbf{u}' = A\,E\,\mathbf{u} = E\,\Lambda\,\mathbf{u} \quad\Longrightarrow\quad \mathbf{u}' = \Lambda\,\mathbf{u},
$$

after multiplying on the left by $E^{-1}$. Written out, $u' = \lambda_1 u$ and $v' = \lambda_2 v$. The new coordinates are the coordinates of $\mathbf{x}$ along the eigenvectors: in the $uv$-system the two eigenvectors play the roles of $\mathbf{i}$ and $\mathbf{j}$.

Now the solution is $\mathbf{u}(t) = e^{\Lambda t}\mathbf{u}(0)$, and translating back, $\mathbf{x}(t) = E\,e^{\Lambda t}\,E^{-1}\,\mathbf{x}(0)$. This is exactly (18.7) with $S = E$: **decoupling is the diagonalisation $e^{At} = Se^{\Lambda t}S^{-1}$ read as a change of variables.** "Change to eigen-coordinates, let each coordinate evolve on its own, change back."

> **Worked example 18.9: decoupling a system**
>
> Decouple $x' = x - y$, $y' = -2x$, the system $\mathbf{x}' = B\mathbf{x}$ of Worked example 18.8.
>
> The eigenvectors give $E = \begin{bmatrix} 1 & 1\\ 2 & -1\end{bmatrix}$ and $D = E^{-1} = \frac13\begin{bmatrix} 1 & 1\\ 2 & -1\end{bmatrix}$, so the new variables are $u = \frac13(x + y)$ and $v = \frac13(2x - y)$.
>
> Check by direct substitution: $u' = \frac13(x' + y') = \frac13(x - y - 2x) = -\frac13(x + y) = -u$, and $v' = \frac13(2x' - y') = \frac13(2x - 2y + 2x) = \frac13(4x - 2y) = 2v$. Decoupled, with the eigenvalues $-1$ and 2 as the rates.
>
> With $\mathbf{x}(0) = (3, 0)$: $u(0) = 1$ and $v(0) = 2$, so $u = e^{-t}$, $v = 2e^{2t}$, and $\mathbf{x} = E\mathbf{u} = u(1, 2) + v(1, -1) = (e^{-t} + 2e^{2t},\ 2e^{-t} - 2e^{2t})$, the answer of Worked example 18.8.

### When decoupling is possible

You need enough real eigenvectors: the eigenvalues must be real, and a repeated eigenvalue must be complete (have as many independent eigenvectors as its multiplicity). Lecture 30 stresses the most important case where this is guaranteed: **a real symmetric matrix can always be decoupled**, and equilibrium problems in mechanics often lead to symmetric matrices. With complex eigenvalues the system cannot be decoupled into real first-order equations (the best one can do is a rotation-and-stretch block as in Section 18.9), and with a defective eigenvalue it cannot be decoupled at all; the exponential matrix still works in both cases.

> **Key idea: four languages, one answer**
>
> For a constant matrix $A$ the solution of $\mathbf{x}' = A\mathbf{x}$, $\mathbf{x}(0) = \mathbf{x}_0$ can be described as: a combination of normal modes (Chapter 16); $\Phi(t)\Phi(0)^{-1}\mathbf{x}_0$ (fundamental matrices); $e^{At}\mathbf{x}_0$ (the exponential matrix); or "decouple, solve, recouple" (eigen-coordinates). The computations are the same; only the bookkeeping differs.

## 18.11 Inhomogeneous systems: variation of parameters

### Homogeneous plus particular

We return to the tank problem of Section 18.1: $\mathbf{x}' = A(t)\mathbf{x} + \mathbf{F}(t)$. Lecture 28 calls the structure theorem Theorem C, and it is proved exactly as for single equations.

> **Theorem 18.10 (general solution of the inhomogeneous system)**
>
> Let $A(t)$ and $\mathbf{F}(t)$ be continuous on $I$, and let $\mathbf{x}_p$ be any one solution of $\mathbf{x}' = A(t)\mathbf{x} + \mathbf{F}(t)$. Then the general solution is $\mathbf{x} = \mathbf{x}_p + \Phi(t)\mathbf{c}$, where $\Phi$ is a fundamental matrix of the homogeneous system and $\mathbf{c}$ an arbitrary constant vector.

**Proof.** By superposition principle 2, every $\mathbf{x}_p + \Phi\mathbf{c}$ is a solution. Conversely, if $\mathbf{x}$ is any solution, then $(\mathbf{x} - \mathbf{x}_p)' = A\mathbf{x} + \mathbf{F} - A\mathbf{x}_p - \mathbf{F} = A(\mathbf{x} - \mathbf{x}_p)$, so $\mathbf{x} - \mathbf{x}_p$ solves the homogeneous system and equals $\Phi\mathbf{c}$ for some $\mathbf{c}$ by Theorem 18.4. ∎

So, as always, the work is in finding one particular solution. For single equations that was where all the effort went; the lecturer reminds the class of the exponential input theorem, the week spent on Fourier series, and the method of undetermined coefficients, each good for certain inputs only. "The miracle that occurs here, by contrast, is that it turns out to be easy to find $\mathbf{x}_p$", for any input at all.

### A quick special case: constant input

If the input is a constant vector $\mathbf{q}$ and $A$ is a constant invertible matrix, try a constant solution $\mathbf{x}_p = \mathbf{k}$. Then $\mathbf{x}_p' = \mathbf{0}$, and the equation $\mathbf{0} = A\mathbf{k} + \mathbf{q}$ gives

$$
\mathbf{x}_p = -A^{-1}\mathbf{q}. \tag{18.9}
$$

This is the equilibrium of the system, the point where the arrows of the vector field vanish. The course's Practice Problems 35 use it, for example to find the steady state of a system with constant forcing. If $A$ is singular there may be no constant solution, and the general method below is needed.

### The variation of parameters formula

The general method, which the lecturer attributes (with a hedge) to Lagrange, rests on one idea, and "all the cleverness is in the very first line". The homogeneous solutions are $\Phi(t)\mathbf{c}$ with $\mathbf{c}$ constant. These cannot solve the inhomogeneous system, because they satisfy it with $\mathbf{F} = \mathbf{0}$. So let the constants vary: look for a particular solution of the form

$$
\mathbf{x}_p = \Phi(t)\,\mathbf{v}(t),
$$

where $\mathbf{v}(t)$ is an unknown vector function, the "parameters" that are now varying. Lecture 28 stresses where $\mathbf{v}$ must stand: to the right of $\Phi$, so that $\Phi\mathbf{v} = v_1\mathbf{x}_1 + v_2\mathbf{x}_2$; on the left the product would not mean what we want.

Substitute into $\mathbf{x}' = A\mathbf{x} + \mathbf{F}$. The product rule works for matrix products, provided the order of the factors is kept: $(\Phi\mathbf{v})' = \Phi'\mathbf{v} + \Phi\mathbf{v}'$. So

$$
\Phi'\mathbf{v} + \Phi\mathbf{v}' = A\Phi\mathbf{v} + \mathbf{F}.
$$

Because $\Phi$ is a fundamental matrix, $\Phi' = A\Phi$ (Theorem 18.6), so the first term on each side is the same and cancels, "by a little miracle", as the lecturer says:

$$
\Phi\,\mathbf{v}' = \mathbf{F}.
$$

The matrix $\Phi(t)$ is invertible at every $t$, because its determinant is the Wronskian of independent solutions. Multiply on the left (not the right: $\mathbf{F}$ is a column vector) by $\Phi^{-1}$:

$$
\mathbf{v}' = \Phi^{-1}\mathbf{F}, \qquad \mathbf{v} = \int \Phi^{-1}\mathbf{F}\,dt ,
$$

where the integral of a vector function means integrating each entry.

> **Theorem 18.11 (variation of parameters formula)**
>
> If $\Phi$ is a fundamental matrix for $\mathbf{x}' = A(t)\mathbf{x}$ on $I$ and $\mathbf{F}$ is continuous on $I$, the solutions of $\mathbf{x}' = A(t)\mathbf{x} + \mathbf{F}(t)$ are
>
> $\mathbf{x} = \Phi(t)\Big(\displaystyle\int \Phi(t)^{-1}\mathbf{F}(t)\,dt + \mathbf{c}\Big)$, with $\mathbf{c}$ an arbitrary constant vector.
>
> Definite-integral form: the solution with $\mathbf{x}(t_0) = \mathbf{x}_0$ is $\mathbf{x}(t) = \Phi(t)\Phi(t_0)^{-1}\mathbf{x}_0 + \Phi(t)\displaystyle\int_{t_0}^{t}\Phi(s)^{-1}\mathbf{F}(s)\,ds$.

For the definite-integral form, note that $\mathbf{v}(t) = \Phi(t_0)^{-1}\mathbf{x}_0 + \int_{t_0}^{t}\Phi(s)^{-1}\mathbf{F}(s)\,ds$ satisfies $\mathbf{v}' = \Phi^{-1}\mathbf{F}$, so $\Phi\mathbf{v}$ solves the system by the calculation above, and at $t = t_0$ the integral vanishes and $\Phi(t_0)\mathbf{v}(t_0) = \mathbf{x}_0$. By uniqueness (Theorem 18.2) it is *the* solution. The notes write the constant as $\mathbf{C} = \Phi^{-1}(t_0)\,\mathbf{x}(t_0)$.

Three remarks.

- **Constants of integration are optional.** Any antiderivative gives a particular solution. Adding a constant vector $\mathbf{c}$ inside the bracket adds $\Phi\mathbf{c}$, which is a homogeneous solution: the arbitrary constants "are already in the complementary function", as the lecturer says. The course's worked example in the notes shows the homogeneous solution appearing with the constants of integration.
- **Compare with one equation.** For $x' = ax + q(t)$ the fundamental "matrix" is $e^{at}$, and the formula reads $x = e^{at}\int e^{-at}q\,dt$, which is the integrating-factor formula of Chapter 3. The notes describe the system formula as "just like order 1 DE's".
- **Hard integrals are allowed.** If an antiderivative cannot be found in closed form, leave the integral in the answer; it is still a formula, and a computer evaluates it numerically.

### The constant-coefficient case: a convolution formula

When $A$ is constant, take $\Phi(t) = e^{At}$. Then $\Phi(t_0)^{-1}$ and $\Phi(s)^{-1}$ are $e^{-At_0}$ and $e^{-As}$ (Section 18.8), and $e^{At}e^{-As} = e^{A(t - s)}$ (Exercise 9). With $t_0 = 0$ the definite-integral form becomes

$$
\mathbf{x}(t) = e^{At}\mathbf{x}_0 + \int_0^{t} e^{A(t - s)}\,\mathbf{F}(s)\,ds. \tag{18.10}
$$

The interpretation is the same as for the convolution formula of Chapter 12. The input delivered during the short time interval from $s$ to $s + ds$ is a small kick $\mathbf{F}(s)\,ds$ to the state. After the kick, the system evolves freely, so at time $t$ that kick has become $e^{A(t - s)}\mathbf{F}(s)\,ds$. The response is the sum of all these evolved kicks, plus the free evolution $e^{At}\mathbf{x}_0$ of the initial state. In this sense $e^{At}$ is the matrix version of the unit impulse response $w(t)$. (The course states the definite-integral form with $\Phi$; formula (18.10) is the specialisation to $\Phi = e^{At}$.)

> **Worked example 18.10: the two tanks**
>
> Solve the tank system of Section 18.1, $\mathbf{x}' = A\mathbf{x} + \mathbf{F}$ with $A = \begin{bmatrix} -3 & 2\\ 3 & -4\end{bmatrix}$ and $\mathbf{F} = (5e^{-t}, 0)$, if both tanks contain pure water at $t = 0$.
>
> **Homogeneous part.** The trace is $-7$ and the determinant $12 - 6 = 6$, so the characteristic equation is $\lambda^2 + 7\lambda + 6 = (\lambda + 1)(\lambda + 6) = 0$. For $\lambda = -1$: $A + I = \begin{bmatrix} -2 & 2\\ 3 & -3\end{bmatrix}$, eigenvector $(1, 1)$. For $\lambda = -6$: $A + 6I = \begin{bmatrix} 3 & 2\\ 3 & 2\end{bmatrix}$, eigenvector $(2, -3)$. A fundamental matrix is $\Phi(t) = \begin{bmatrix} e^{-t} & 2e^{-6t}\\ e^{-t} & -3e^{-6t}\end{bmatrix}$.
>
> **Inverse.** $\det\Phi = -3e^{-7t} - 2e^{-7t} = -5e^{-7t}$ (never zero, and equal to $W(0)e^{t\operatorname{tr}A} = -5e^{-7t}$ by Abel). So $\Phi^{-1} = \frac{1}{-5e^{-7t}}\begin{bmatrix} -3e^{-6t} & -2e^{-6t}\\ -e^{-t} & e^{-t}\end{bmatrix} = \frac15\begin{bmatrix} 3e^{t} & 2e^{t}\\ e^{6t} & -e^{6t}\end{bmatrix}$.
>
> **Integrand.** $\Phi^{-1}\mathbf{F} = \frac15(3e^{t}\cdot 5e^{-t},\ e^{6t}\cdot 5e^{-t}) = (3,\ e^{5t})$. The exponentials cancel in the first entry: that is where the input "resonates" with the eigenvalue $-1$.
>
> **Integrate** from 0 (the definite form takes care of $\mathbf{x}(0) = \mathbf{0}$): $\mathbf{v}(t) = \int_0^t (3, e^{5s})\,ds = (3t,\ \tfrac15(e^{5t} - 1))$.
>
> **Multiply.** $\mathbf{x} = \Phi\mathbf{v} = 3t\,e^{-t}\begin{bmatrix} 1\\ 1\end{bmatrix} + \tfrac15(e^{5t} - 1)\,e^{-6t}\begin{bmatrix} 2\\ -3\end{bmatrix}$, that is,
>
> $x(t) = 3te^{-t} + \tfrac25(e^{-t} - e^{-6t}), \qquad y(t) = 3te^{-t} - \tfrac35(e^{-t} - e^{-6t})$.
>
> **Check.** $\mathbf{x}(0) = (0, 0)$. At $t = 0$ the equations give $x'(0) = 5$ and $y'(0) = 0$; differentiating the formulas, $x'(0) = 3 + \tfrac25(-1 + 6) = 5$ and $y'(0) = 3 - \tfrac35(-1 + 6) = 0$.

What does the answer say? The figure below plots both amounts. Salt enters tank 1 first, so $x$ rises immediately; tank 2 receives salt only through the pipe, so $y$ starts with zero slope. Tank 1 peaks at about 1.26 grams near $t = 0.88$ hours and tank 2 at about 0.90 grams near $t = 1.20$ hours. Then both decay, eventually like $3te^{-t}$, since the supply $5e^{-t}$ dies away and the slower mode $e^{-t}$ survives longest.

<!-- visual:f18-4 -->

The term $3te^{-t}$ deserves a comment. The input $5e^{-t}$ has exactly the decay rate of the slow normal mode, the system analogue of resonance from Chapter 10. With undetermined coefficients you would have had to recognise this and guess $(at + b)e^{-t}$ in each component. Variation of parameters needed no such insight: the cancellation $e^{t}e^{-t} = 1$ in $\Phi^{-1}\mathbf{F}$ produced the factor $t$ automatically. The interactive below lets you change the decay rate $k$ of the supply concentration $c\,e^{-kt}$ and the initial amounts, and see the response change smoothly through the resonant values $k = 1$ and $k = 6$.

<!-- visual:i18-2 -->

Things to try: set $k = 0$ (constant supply) and watch both amounts level off at the equilibrium (18.9), which is $(\tfrac{10}{3}, \tfrac52)$ when $c = 5$ (Exercise 15). Move $k$ slowly through 1 and through 6: nothing dramatic happens, because the formulas with $t\,e^{-t}$ or $t\,e^{-6t}$ are the limits of the general ones. Set $c = 0$ and nonzero initial amounts to see the free response $e^{At}\mathbf{x}_0$ alone.

### An input no other method handles

Lecture 28 promises a formula that works "even for $\tan t$", an input for which the exponential response formula, Laplace transforms and Fourier series are all useless. The course sets $y'' + y = \tan t$ as homework; Exercise 14 asks you to do it. Here is its close relative.

> **Worked example 18.11: $y'' + y = \sec t$**
>
> On $-\pi/2 < t < \pi/2$ find a particular solution of $y'' + y = \sec t$, where $\sec t = 1/\cos t$.
>
> **As a system.** With $\mathbf{x} = (y, y')$: $\mathbf{x}' = A\mathbf{x} + \mathbf{F}$, $A = \begin{bmatrix} 0 & 1\\ -1 & 0\end{bmatrix}$, $\mathbf{F} = (0, \sec t)$.
>
> **Fundamental matrix.** As in Worked example 18.5(a) with frequency 1, $\Phi(t) = e^{At} = \begin{bmatrix} \cos t & \sin t\\ -\sin t & \cos t\end{bmatrix}$, with determinant 1. Its inverse is $e^{-At} = \begin{bmatrix} \cos t & -\sin t\\ \sin t & \cos t\end{bmatrix}$.
>
> **Integrand.** $\Phi^{-1}\mathbf{F} = (-\sin t\sec t,\ \cos t\sec t) = (-\tan t,\ 1)$.
>
> **Integrate.** On the interval $\cos t > 0$, $\int -\tan t\,dt = \ln(\cos t)$ and $\int 1\,dt = t$; so $\mathbf{v} = (\ln\cos t,\ t)$.
>
> **Multiply.** The first entry of $\Phi\mathbf{v}$ is $y_p = \cos t\,\ln(\cos t) + t\sin t$.
>
> **Check.** $y_p' = -\sin t\ln\cos t + \cos t\cdot\frac{-\sin t}{\cos t} + \sin t + t\cos t = -\sin t\ln\cos t + t\cos t$, which is also the second entry of $\Phi\mathbf{v}$, as it must be. Then $y_p'' = -\cos t\ln\cos t - \sin t\cdot\frac{-\sin t}{\cos t} + \cos t - t\sin t$, and $y_p'' + y_p = \frac{\sin^2 t}{\cos t} + \cos t = \frac{\sin^2 t + \cos^2 t}{\cos t} = \sec t$.

The interval matters: $\sec t$ is continuous only between consecutive zeros of $\cos t$, and Theorem 18.2 promises solutions on such an interval and no further. Notice also how the formula organised the computation: no guessing, just one inverse, one product, two integrals and one more product.

### Assumptions and limitations

- The formula needs a fundamental matrix of the homogeneous system first. For constant $A$ that is Chapter 16's eigenvalue work. For variable $A(t)$, finding $\Phi$ is usually the hard part, and often impossible in closed form, although Theorem 18.4 guarantees $\Phi$ exists.
- $A(t)$ and $\mathbf{F}(t)$ must be continuous on the interval considered; the solution is then guaranteed on the whole interval.
- The formula gives *all* solutions, including the resonant cases, with no special treatment.

## 18.12 Exercises

1. **(Concept)** For each pair of vector functions decide whether they are linearly dependent or independent on the whole real line, and compute their Wronskian: (a) $(e^t, 2e^t)$ and $(-3e^t, -6e^t)$; (b) $(1, t)$ and $(t, t^2)$; (c) $(e^t, 0)$ and $(0, e^{2t})$. Explain why the pair in (b) cannot be two solutions of any system $\mathbf{x}' = A(t)\mathbf{x}$ whose coefficients are continuous on an interval.
2. **(Computation)** On $t > 0$ let $A(t) = \dfrac1t\begin{bmatrix} 0 & 1\\ -2 & 3\end{bmatrix}$. (a) Show that $\mathbf{x}_1 = t(1, 1)$ and $\mathbf{x}_2 = t^2(1, 2)$ solve $\mathbf{x}' = A(t)\mathbf{x}$, and compute their Wronskian. (b) Solve the initial value problem with $\mathbf{x}(1) = (1, 0)$. (c) Find the normalized fundamental matrix $\widetilde\Phi_1(t)$.
3. **(Proof)** (Prompted by the homework mentioned in Lecture 28.) Let $y_1$, $y_2$ solve $y'' + p(t)y' + q(t)y = 0$ with $p$, $q$ continuous on $I$. (a) Show that the vector Wronskian of $(y_1, y_1')$ and $(y_2, y_2')$ is the scalar Wronskian $y_1y_2' - y_2y_1'$. (b) Use the Abel–Liouville formula to show $W' = -p(t)W$. (c) Check (b) for $y_1 = t$, $y_2 = t^2$, which solve $y'' - \frac2t y' + \frac{2}{t^2}y = 0$ on $t > 0$.
4. **(Concept and computation)** By Theorem 18.6, if $\Phi$ is a fundamental matrix then $A = \Phi'\Phi^{-1}$. (a) Find the constant matrix $A$ for which $\Phi = \begin{bmatrix} e^t & e^{2t}\\ e^t & 2e^{2t}\end{bmatrix}$ is a fundamental matrix. (b) Find $A(t)$ for $\Phi = \begin{bmatrix} t & t^2\\ 1 & 2t\end{bmatrix}$, and say on which intervals $\Phi$ is a fundamental matrix. (c) Explain, without computing any $A$, why $\begin{bmatrix} \cos t & \sin t\\ \sin t & \cos t\end{bmatrix}$ is not a fundamental matrix of any system with continuous coefficients on the interval $0 < t < 1$.
5. **(Computation)** (Adapted from Problem Set 9, Part I.) For $A = \begin{bmatrix} 3 & -2\\ 2 & -2\end{bmatrix}$ find a fundamental matrix, then $e^{At}$, then the solution of $\mathbf{x}' = A\mathbf{x}$ with $\mathbf{x}(0) = (1, -4)$.
6. **(Computation)** (Adapted from Problem Set 9, Part I, and Practice Problems 35.) For $A = \begin{bmatrix} -1 & -5\\ 1 & 3\end{bmatrix}$, find the eigenvalues, a real fundamental matrix, $e^{At}$, and the solution with $\mathbf{x}(0) = (1, 1)$.
7. **(Computation)** Use the series and the exponential law to compute $e^{At}$ for the 3 by 3 matrix $A = \begin{bmatrix} 2 & 1 & 0\\ 0 & 2 & 1\\ 0 & 0 & 2\end{bmatrix}$, and solve $\mathbf{x}' = A\mathbf{x}$ with $\mathbf{x}(0) = (0, 0, 1)$.
8. **(Computation)** (Adapted from Problem Set 9, Part II.) Let $J = \begin{bmatrix} 0 & -1\\ 1 & 0\end{bmatrix}$. (a) Compute $J^2$ and use the series to show $e^{Jt} = \begin{bmatrix} \cos t & -\sin t\\ \sin t & \cos t\end{bmatrix}$. (b) Find $e^{At}$ for $A = \begin{bmatrix} -1 & -3\\ 3 & -1\end{bmatrix}$ and solve $\mathbf{x}' = A\mathbf{x}$, $\mathbf{x}(0) = (2, 0)$. Describe the trajectory.
9. **(Proof)** Let $A$ be a constant matrix. (a) Prove $e^{A(t + s)} = e^{At}e^{As}$ for all $t$, $s$ by showing that both sides, as functions of $t$ with $s$ fixed, solve $X' = AX$ with the same value at $t = 0$. (b) Deduce that the normalized fundamental matrix at $t_0$ is $\widetilde\Phi_{t_0}(t) = e^{A(t - t_0)}$, so that the solution with $\mathbf{x}(t_0) = \mathbf{x}_0$ is $e^{A(t - t_0)}\mathbf{x}_0$. (c) Deduce $(e^{At})^{-1} = e^{-At}$.
10. **(Proof and computation)** (a) Show that for any fundamental matrix $\Psi$ of a constant-coefficient system, $\Psi(t) = e^{At}\,\Psi(0)$. (b) Check (a), in the form $\Psi(t)\Psi(0)^{-1} = e^{At}$, for $A = \begin{bmatrix} 1 & 4\\ 1 & 1\end{bmatrix}$ and the fundamental matrix $\Psi = \begin{bmatrix} e^{3t} & -e^{-t}\\ e^{3t}/2 & e^{-t}/2\end{bmatrix}$ of Section 18.5.
11. **(Computation)** (Adapted from Practice Problems 35 and Problem Set 9, Part II.) The functions $\mathbf{u}_1 = (2, 1)$ (a constant) and $\mathbf{u}_2 = e^{-2t}(1, 1)$ solve $\mathbf{u}' = B\mathbf{u}$ for some constant matrix $B$. (a) Find the solution with $\mathbf{u}(0) = (1, 0)$ and its limit as $t \to \infty$. (b) Find $e^{Bt}$ and $e^{B}$. (c) Find the eigenvalues and eigenvectors of $B$ and of $e^{B}$. (d) Find $B$.
12. **(Computation)** (Adapted from the Final Exam, Problem 8.) The matrix $B$ has eigenvalues 1 and 3 with eigenvectors $(1, 1)$ and $(1, -1)$. Compute $e^{Bt}$, solve $\mathbf{u}' = B\mathbf{u}$ with $\mathbf{u}(0) = (3, 1)$, and find $B$.
13. **(Computation)** (Adapted from Practice Problems 35.) For $A = \begin{bmatrix} 3 & -2\\ 2 & -2\end{bmatrix}$ and $\mathbf{q} = (2, 2)$: (a) find a constant solution of $\mathbf{x}' = A\mathbf{x} + \mathbf{q}$; (b) find the solution with $\mathbf{x}(0) = \mathbf{0}$, using $e^{At}$ from Exercise 5; (c) show that formula (18.10) gives the same answer by proving $\int_0^t e^{A(t - s)}\,ds = A^{-1}(e^{At} - I)$.
14. **(Computation)** (The equation Lecture 28 sets as homework.) Use variation of parameters for the system form to find a particular solution of $y'' + y = \tan t$ on $-\pi/2 < t < \pi/2$, and give the general solution.
15. **(Application)** In the two-tank system of Section 18.1, suppose instead that the liquid entering tank 1 from outside has constant concentration 5 g/L, so $\mathbf{F} = (5, 0)$. (a) Find the equilibrium. (b) Find the solution starting from pure water in both tanks, by variation of parameters. (c) Check that at equilibrium the salt leaving the system balances the salt entering.
16. **(Proof)** (a) Verify directly, by differentiating, that $\mathbf{x}(t) = \Phi(t)\Phi(t_0)^{-1}\mathbf{x}_0 + \Phi(t)\int_{t_0}^{t}\Phi(s)^{-1}\mathbf{F}(s)\,ds$ solves $\mathbf{x}' = A(t)\mathbf{x} + \mathbf{F}(t)$ with $\mathbf{x}(t_0) = \mathbf{x}_0$, and explain why it is the only solution. (b) Show that for $n = 1$ and constant $A = [a]$ it reduces to the solution formula of Chapter 3, and evaluate it for $x' = -2x + 4$, $x(0) = 0$.
17. **(Application; beyond the course)** Two adjoining rooms lose heat to the outdoors (at temperature 0) and exchange heat with each other. Their temperatures above outdoors satisfy $x' = -2x + y$, $y' = x - 2y$. (a) Decouple the system and interpret the new variables. (b) Solve with $x(0) = 10$, $y(0) = 0$. (c) Write down $e^{At}$.

### Solutions

> **Solution 18.1**
>
> (a) $(-3e^t, -6e^t) = -3\,(e^t, 2e^t)$ for all $t$: dependent. $W = e^t(-6e^t) - (-3e^t)(2e^t) = -6e^{2t} + 6e^{2t} = 0$ identically.
>
> (b) Independent as functions (Section 18.2: $c_1(1, t) + c_2(t, t^2) \equiv \mathbf{0}$ gives $c_1 + c_2t \equiv 0$, so $c_1 = c_2 = 0$). But $W = 1\cdot t^2 - t\cdot t \equiv 0$.
>
> (c) Independent: $c_1e^t \equiv 0$ and $c_2e^{2t} \equiv 0$ force $c_1 = c_2 = 0$. $W = e^t\cdot e^{2t} - 0 = e^{3t}$, never zero. (They solve $\mathbf{x}' = \begin{bmatrix} 1 & 0\\ 0 & 2\end{bmatrix}\mathbf{x}$.)
>
> If the pair in (b) solved a system with continuous coefficients on an interval, Theorem 18.5 would apply: $W \equiv 0$ would force them to be dependent, but they are independent. So no such system exists. (Equivalently: at each $t$ the two vectors are parallel, while Theorem 18.3(c) says independent solutions are independent at every point.)

> **Solution 18.2**
>
> (a) $\mathbf{x}_1' = (1, 1)$ and $A\mathbf{x}_1 = \frac1t(t,\ -2t + 3t) = (1, 1)$. $\mathbf{x}_2' = (2t, 4t)$ and $A\mathbf{x}_2 = \frac1t(2t^2,\ -2t^2 + 6t^2) = (2t, 4t)$. $W = \begin{vmatrix} t & t^2\\ t & 2t^2\end{vmatrix} = 2t^3 - t^3 = t^3$, never zero on $t > 0$, so the solutions are independent. (Abel: $\operatorname{tr}A = 3/t$, so $W = W(1)\,t^3 = t^3$.)
>
> (b) $c_1(1, 1) + c_2(1, 2) = (1, 0)$: subtracting the equations, $c_2 = -1$, then $c_1 = 2$. So $\mathbf{x} = 2t(1, 1) - t^2(1, 2) = (2t - t^2,\ 2t - 2t^2)$. Check at $t = 1$: $(1, 0)$.
>
> (c) $\Phi(1) = \begin{bmatrix} 1 & 1\\ 1 & 2\end{bmatrix}$, determinant 1, inverse $\begin{bmatrix} 2 & -1\\ -1 & 1\end{bmatrix}$. So $\widetilde\Phi_1(t) = \begin{bmatrix} t & t^2\\ t & 2t^2\end{bmatrix}\begin{bmatrix} 2 & -1\\ -1 & 1\end{bmatrix} = \begin{bmatrix} 2t - t^2 & t^2 - t\\ 2t - 2t^2 & 2t^2 - t\end{bmatrix}$. At $t = 1$ it is $I$, and its first column is the answer to (b).

> **Solution 18.3**
>
> (a) $W\big((y_1, y_1'), (y_2, y_2')\big) = \begin{vmatrix} y_1 & y_2\\ y_1' & y_2'\end{vmatrix} = y_1y_2' - y_2y_1'$.
>
> (b) The system matrix is $\begin{bmatrix} 0 & 1\\ -q & -p\end{bmatrix}$, with trace $-p$. The Abel–Liouville formula gives $W' = -p\,W$, hence $W(t) = W(t_0)\exp\big(-\int_{t_0}^t p\big)$, never zero unless identically zero: the either-or theorem for second-order equations.
>
> (c) $W = t\cdot 2t - t^2\cdot 1 = t^2$, so $W' = 2t$. And $-p\,W = \frac2t\cdot t^2 = 2t$. Agreed. (Check that they are solutions: for $y = t^2$, $2 - \frac2t(2t) + \frac{2}{t^2}t^2 = 2 - 4 + 2 = 0$; for $y = t$, $0 - \frac2t + \frac2t = 0$.)

> **Solution 18.4**
>
> (a) $\Phi' = \begin{bmatrix} e^t & 2e^{2t}\\ e^t & 4e^{2t}\end{bmatrix}$, $\det\Phi = 2e^{3t} - e^{3t} = e^{3t}$, and $\Phi^{-1} = e^{-3t}\begin{bmatrix} 2e^{2t} & -e^{2t}\\ -e^{t} & e^{t}\end{bmatrix}$. Then $\Phi'\Phi^{-1} = e^{-3t}\begin{bmatrix} 2e^{3t} - 2e^{3t} & -e^{3t} + 2e^{3t}\\ 2e^{3t} - 4e^{3t} & -e^{3t} + 4e^{3t}\end{bmatrix} = \begin{bmatrix} 0 & 1\\ -2 & 3\end{bmatrix}$: the companion matrix of $y'' - 3y' + 2y = 0$, whose solutions are $e^t$ and $e^{2t}$.
>
> (b) $\Phi' = \begin{bmatrix} 1 & 2t\\ 0 & 2\end{bmatrix}$, $\det\Phi = 2t^2 - t^2 = t^2$, $\Phi^{-1} = \frac{1}{t^2}\begin{bmatrix} 2t & -t^2\\ -1 & t\end{bmatrix}$. Then $A(t) = \frac{1}{t^2}\begin{bmatrix} 2t - 2t & -t^2 + 2t^2\\ -2 & 2t\end{bmatrix} = \begin{bmatrix} 0 & 1\\ -2/t^2 & 2/t\end{bmatrix}$, the companion matrix of the equation in Exercise 3(c). $\Phi$ is a fundamental matrix on $t > 0$ and on $t < 0$, where $A(t)$ is continuous and $\det\Phi \ne 0$; not on any interval containing 0, where $A$ is undefined and $\det\Phi(0) = 0$.
>
> (c) Its determinant is $\cos^2 t - \sin^2 t = \cos 2t$, which is zero at $t = \pi/4 \approx 0.785$, inside $(0, 1)$, but not identically zero. By Theorem 18.5 the Wronskian of two solutions is either never zero or always zero, so these columns cannot both solve such a system.

> **Solution 18.5**
>
> Characteristic equation: trace 1, determinant $-6 + 4 = -2$, so $\lambda^2 - \lambda - 2 = (\lambda - 2)(\lambda + 1) = 0$. For $\lambda = 2$: $A - 2I = \begin{bmatrix} 1 & -2\\ 2 & -4\end{bmatrix}$, eigenvector $(2, 1)$. For $\lambda = -1$: $A + I = \begin{bmatrix} 4 & -2\\ 2 & -1\end{bmatrix}$, eigenvector $(1, 2)$. So $\Phi(t) = \begin{bmatrix} 2e^{2t} & e^{-t}\\ e^{2t} & 2e^{-t}\end{bmatrix}$.
>
> $\Phi(0) = \begin{bmatrix} 2 & 1\\ 1 & 2\end{bmatrix}$, determinant 3, $\Phi(0)^{-1} = \frac13\begin{bmatrix} 2 & -1\\ -1 & 2\end{bmatrix}$. Hence
>
> $e^{At} = \frac13\begin{bmatrix} 4e^{2t} - e^{-t} & -2e^{2t} + 2e^{-t}\\ 2e^{2t} - 2e^{-t} & -e^{2t} + 4e^{-t}\end{bmatrix}$.
>
> Checks: at $t = 0$, $\frac13\begin{bmatrix} 3 & 0\\ 0 & 3\end{bmatrix} = I$; the derivative at 0 is $\frac13\begin{bmatrix} 8 + 1 & -4 - 2\\ 4 + 2 & -2 - 4\end{bmatrix} = \begin{bmatrix} 3 & -2\\ 2 & -2\end{bmatrix} = A$.
>
> $\mathbf{x}(t) = e^{At}(1, -4) = \frac13\big(4e^{2t} - e^{-t} + 8e^{2t} - 8e^{-t},\ 2e^{2t} - 2e^{-t} + 4e^{2t} - 16e^{-t}\big) = (4e^{2t} - 3e^{-t},\ 2e^{2t} - 6e^{-t})$. Equivalently $(1, -4) = 2(2, 1) - 3(1, 2)$.

> **Solution 18.6**
>
> Trace 2, determinant $-3 + 5 = 2$: $\lambda^2 - 2\lambda + 2 = 0$, $\lambda = 1 \pm i$. For $\lambda = 1 + i$: $A - \lambda I = \begin{bmatrix} -2 - i & -5\\ 1 & 2 - i\end{bmatrix}$; the second row gives the eigenvector $\mathbf{v} = (-2 + i,\ 1)$ (check the first row: $(-2 - i)(-2 + i) - 5 = (4 + 1) - 5 = 0$).
>
> $e^{(1 + i)t}\mathbf{v} = e^t(\cos t + i\sin t)(-2 + i,\ 1)$. Real part: $e^t(-2\cos t - \sin t,\ \cos t)$. Imaginary part: $e^t(\cos t - 2\sin t,\ \sin t)$. So $\Phi = e^t\begin{bmatrix} -2\cos t - \sin t & \cos t - 2\sin t\\ \cos t & \sin t\end{bmatrix}$, $\Phi(0) = \begin{bmatrix} -2 & 1\\ 1 & 0\end{bmatrix}$, determinant $-1$, $\Phi(0)^{-1} = \begin{bmatrix} 0 & 1\\ 1 & 2\end{bmatrix}$.
>
> Column 1 of $e^{At}$ is $\Phi(0, 1)$, the imaginary part; column 2 is $\Phi(1, 2)$, real part plus twice the imaginary part:
>
> $e^{At} = e^t\begin{bmatrix} \cos t - 2\sin t & -5\sin t\\ \sin t & \cos t + 2\sin t\end{bmatrix}$.
>
> Check: at 0 it is $I$; derivative at 0 is $\begin{bmatrix} 1 - 2 & -5\\ 1 & 1 + 2\end{bmatrix} = A$. The solution with $\mathbf{x}(0) = (1, 1)$ is the sum of the columns, $\mathbf{x} = e^t(\cos t - 7\sin t,\ \cos t + 3\sin t)$; its derivative at 0, $(1 - 7,\ 1 + 3) = (-6, 4)$, equals $A(1, 1) = (-6, 4)$.

> **Solution 18.7**
>
> $A = 2I + N$ with $N = \begin{bmatrix} 0 & 1 & 0\\ 0 & 0 & 1\\ 0 & 0 & 0\end{bmatrix}$. $N^2 = \begin{bmatrix} 0 & 0 & 1\\ 0 & 0 & 0\\ 0 & 0 & 0\end{bmatrix}$ and $N^3 = 0$, so the series stops: $e^{Nt} = I + Nt + N^2\frac{t^2}{2} = \begin{bmatrix} 1 & t & t^2/2\\ 0 & 1 & t\\ 0 & 0 & 1\end{bmatrix}$. Since $2I$ commutes with $N$, $e^{At} = e^{2t}e^{Nt} = e^{2t}\begin{bmatrix} 1 & t & t^2/2\\ 0 & 1 & t\\ 0 & 0 & 1\end{bmatrix}$.
>
> $\mathbf{x} = e^{At}(0, 0, 1)$ is the third column: $\mathbf{x} = e^{2t}(t^2/2,\ t,\ 1)$. Check: $\mathbf{x}' = 2\mathbf{x} + e^{2t}(t, 1, 0)$ and $A\mathbf{x} = 2\mathbf{x} + N\mathbf{x} = 2\mathbf{x} + e^{2t}(t, 1, 0)$.

> **Solution 18.8**
>
> (a) $J^2 = \begin{bmatrix} -1 & 0\\ 0 & -1\end{bmatrix} = -I$, so $J^3 = -J$, $J^4 = I$, and the powers repeat with period 4. Collecting even and odd powers, $e^{Jt} = \big(1 - \frac{t^2}{2!} + \frac{t^4}{4!} - \cdots\big)I + \big(t - \frac{t^3}{3!} + \cdots\big)J = \cos t\,I + \sin t\,J = \begin{bmatrix} \cos t & -\sin t\\ \sin t & \cos t\end{bmatrix}$.
>
> (b) $A = -I + 3J$, and the two pieces commute, so $e^{At} = e^{-t}e^{3Jt} = e^{-t}\begin{bmatrix} \cos 3t & -\sin 3t\\ \sin 3t & \cos 3t\end{bmatrix}$ ($e^{3Jt}$ is $e^{Jt}$ with $t$ replaced by $3t$). Then $\mathbf{x} = e^{At}(2, 0) = 2e^{-t}(\cos 3t,\ \sin 3t)$: a spiral, counterclockwise at angular speed 3, with distance $2e^{-t}$ from the origin. (Note $\begin{bmatrix} 0 & 1\\ -1 & 0\end{bmatrix} = -J$ has exponential $e^{-Jt} = \begin{bmatrix} \cos t & \sin t\\ -\sin t & \cos t\end{bmatrix}$, the matrix used in Worked example 18.11.)

> **Solution 18.9**
>
> (a) Fix $s$. Let $\Psi(t) = e^{A(t + s)}$. Differentiating the series $\sum A^k(t + s)^k/k!$ term by term in $t$ gives $\Psi' = A\Psi$, and $\Psi(0) = e^{As}$. Let $\Theta(t) = e^{At}e^{As}$; then $\Theta' = Ae^{At}e^{As} = A\Theta$ and $\Theta(0) = e^{As}$. Column by column, $\Psi$ and $\Theta$ are solutions of $\mathbf{x}' = A\mathbf{x}$ with the same initial values, so by uniqueness (Theorem 18.2) $\Psi \equiv \Theta$.
>
> (b) $X(t) = e^{A(t - t_0)}$ satisfies $X' = AX$ (as in (a)) and $X(t_0) = e^{0} = I$. These are the defining conditions of $\widetilde\Phi_{t_0}$, which is unique. So the solution with $\mathbf{x}(t_0) = \mathbf{x}_0$ is $\widetilde\Phi_{t_0}(t)\mathbf{x}_0 = e^{A(t - t_0)}\mathbf{x}_0$.
>
> (c) Put $s = -t$ in (a): $e^{At}e^{-At} = e^{A\cdot 0} = I$. Similarly $e^{-At}e^{At} = I$. So $e^{-At}$ is the inverse.
>
> Check with $A = \begin{bmatrix} 0 & 1\\ -1 & 0\end{bmatrix}$: the (1, 1) entry of $e^{At}e^{As}$ is $\cos t\cos s - \sin t\sin s = \cos(t + s)$, the (1, 1) entry of $e^{A(t + s)}$. The exponential law contains the addition formulas of trigonometry.

> **Solution 18.10**
>
> (a) By Theorem 18.7, $\Psi = e^{At}C$ for a constant invertible $C$, because $e^{At}$ is a fundamental matrix. At $t = 0$: $\Psi(0) = IC = C$. So $\Psi(t) = e^{At}\Psi(0)$, equivalently $e^{At} = \Psi(t)\Psi(0)^{-1}$.
>
> (b) $\Psi(0) = \begin{bmatrix} 1 & -1\\ 1/2 & 1/2\end{bmatrix}$, determinant $\frac12 + \frac12 = 1$, inverse $\begin{bmatrix} 1/2 & 1\\ -1/2 & 1\end{bmatrix}$. Then $\Psi(t)\Psi(0)^{-1} = \begin{bmatrix} \frac12e^{3t} + \frac12e^{-t} & e^{3t} - e^{-t}\\ \frac14e^{3t} - \frac14e^{-t} & \frac12e^{3t} + \frac12e^{-t}\end{bmatrix}$, which is the $e^{At}$ found in Section 18.9.

> **Solution 18.11**
>
> (a) $\mathbf{u} = a(2, 1) + be^{-2t}(1, 1)$. At $t = 0$: $2a + b = 1$ and $a + b = 0$, so $a = 1$, $b = -1$: $\mathbf{u} = (2 - e^{-2t},\ 1 - e^{-2t}) \to (2, 1)$ as $t \to \infty$.
>
> (b) $\Phi = \begin{bmatrix} 2 & e^{-2t}\\ 1 & e^{-2t}\end{bmatrix}$, $\Phi(0) = \begin{bmatrix} 2 & 1\\ 1 & 1\end{bmatrix}$ (determinant 1), $\Phi(0)^{-1} = \begin{bmatrix} 1 & -1\\ -1 & 2\end{bmatrix}$. So $e^{Bt} = \begin{bmatrix} 2 - e^{-2t} & -2 + 2e^{-2t}\\ 1 - e^{-2t} & -1 + 2e^{-2t}\end{bmatrix}$ and, at $t = 1$, $e^{B} = \begin{bmatrix} 2 - e^{-2} & -2 + 2e^{-2}\\ 1 - e^{-2} & -1 + 2e^{-2}\end{bmatrix}$.
>
> (c) $\mathbf{u}_1 = e^{0t}(2, 1)$ and $\mathbf{u}_2 = e^{-2t}(1, 1)$ are normal modes, so $B$ has eigenvalue 0 with eigenvector $(2, 1)$ and eigenvalue $-2$ with eigenvector $(1, 1)$. Then $e^{B}$ has eigenvalues $e^0 = 1$ and $e^{-2}$ with the same eigenvectors. (Check: $e^{B}(1, 1) = (2 - e^{-2} - 2 + 2e^{-2},\ 1 - e^{-2} - 1 + 2e^{-2}) = e^{-2}(1, 1)$.)
>
> (d) $B$ is the derivative of $e^{Bt}$ at 0: $B = \begin{bmatrix} 2 & -4\\ 2 & -4\end{bmatrix}$. Check: $B(2, 1) = (0, 0)$ and $B(1, 1) = (-2, -2)$.

> **Solution 18.12**
>
> $S = \begin{bmatrix} 1 & 1\\ 1 & -1\end{bmatrix}$, $\det S = -2$, $S^{-1} = \frac12\begin{bmatrix} 1 & 1\\ 1 & -1\end{bmatrix}$. Then $e^{Bt} = Se^{\Lambda t}S^{-1} = \begin{bmatrix} e^t & e^{3t}\\ e^t & -e^{3t}\end{bmatrix}\frac12\begin{bmatrix} 1 & 1\\ 1 & -1\end{bmatrix} = \frac12\begin{bmatrix} e^t + e^{3t} & e^t - e^{3t}\\ e^t - e^{3t} & e^t + e^{3t}\end{bmatrix}$.
>
> $\mathbf{u} = e^{Bt}(3, 1) = \frac12\big(3e^t + 3e^{3t} + e^t - e^{3t},\ 3e^t - 3e^{3t} + e^t + e^{3t}\big) = (2e^t + e^{3t},\ 2e^t - e^{3t})$. (Indeed $(3, 1) = 2(1, 1) + 1(1, -1)$.)
>
> $B = S\Lambda S^{-1} = \frac12\begin{bmatrix} 1 + 3 & 1 - 3\\ 1 - 3 & 1 + 3\end{bmatrix} = \begin{bmatrix} 2 & -1\\ -1 & 2\end{bmatrix}$. Check: $B(1, 1) = (1, 1)$ and $B(1, -1) = (3, -3)$. Since $B$ is symmetric, Section 18.10 says it can be decoupled; the new variables are $\frac12(x + y)$ and $\frac12(x - y)$.

> **Solution 18.13**
>
> (a) $\det A = -2$, $A^{-1} = \frac{1}{-2}\begin{bmatrix} -2 & 2\\ -2 & 3\end{bmatrix} = \begin{bmatrix} 1 & -1\\ 1 & -3/2\end{bmatrix}$. By (18.9), $\mathbf{x}_p = -A^{-1}(2, 2) = -(2 - 2,\ 2 - 3) = (0, 1)$. Check: $A(0, 1) + \mathbf{q} = (-2, -2) + (2, 2) = \mathbf{0}$.
>
> (b) General solution $\mathbf{x} = \mathbf{x}_p + e^{At}\mathbf{c}$; at $t = 0$, $\mathbf{0} = \mathbf{x}_p + \mathbf{c}$, so $\mathbf{c} = -\mathbf{x}_p$ and $\mathbf{x} = \mathbf{x}_p - e^{At}\mathbf{x}_p$. With Exercise 5, $e^{At}(0, 1)$ is column 2, $\frac13(-2e^{2t} + 2e^{-t},\ -e^{2t} + 4e^{-t})$. So $\mathbf{x} = \big(\frac23e^{2t} - \frac23e^{-t},\ 1 + \frac13e^{2t} - \frac43e^{-t}\big)$. Check at 0: $(0, 1 + \frac13 - \frac43) = (0, 0)$.
>
> (c) Since $\frac{d}{ds}e^{A(t - s)} = -Ae^{A(t - s)}$, an antiderivative of $e^{A(t - s)}$ in $s$ is $-A^{-1}e^{A(t - s)}$ ($A^{-1}$ commutes with $A$ and hence with $e^{A(t - s)}$). So $\int_0^t e^{A(t - s)}\,ds = -A^{-1}(I - e^{At}) = A^{-1}(e^{At} - I)$. With $\mathbf{x}_0 = \mathbf{0}$, (18.10) gives $\mathbf{x} = A^{-1}(e^{At} - I)\mathbf{q} = e^{At}A^{-1}\mathbf{q} - A^{-1}\mathbf{q} = \mathbf{x}_p - e^{At}\mathbf{x}_p$, as in (b).

> **Solution 18.14**
>
> As in Worked example 18.11, $\mathbf{x} = (y, y')$, $A = \begin{bmatrix} 0 & 1\\ -1 & 0\end{bmatrix}$, $\Phi = \begin{bmatrix} \cos t & \sin t\\ -\sin t & \cos t\end{bmatrix}$, $\Phi^{-1} = \begin{bmatrix} \cos t & -\sin t\\ \sin t & \cos t\end{bmatrix}$, now with $\mathbf{F} = (0, \tan t)$.
>
> $\Phi^{-1}\mathbf{F} = (-\sin t\tan t,\ \cos t\tan t) = \big(-\frac{\sin^2 t}{\cos t},\ \sin t\big)$. Write $-\frac{\sin^2 t}{\cos t} = -\frac{1 - \cos^2 t}{\cos t} = \cos t - \sec t$. On $|t| < \pi/2$, $\int(\cos t - \sec t)\,dt = \sin t - \ln(\sec t + \tan t)$ and $\int\sin t\,dt = -\cos t$.
>
> First entry of $\Phi\mathbf{v}$: $y_p = \cos t\big(\sin t - \ln(\sec t + \tan t)\big) + \sin t(-\cos t) = -\cos t\,\ln(\sec t + \tan t)$.
>
> Check: $\frac{d}{dt}\ln(\sec t + \tan t) = \frac{\sec t\tan t + \sec^2 t}{\sec t + \tan t} = \sec t$. So $y_p' = \sin t\ln(\sec t + \tan t) - 1$ and $y_p'' = \cos t\ln(\sec t + \tan t) + \sin t\sec t$, giving $y_p'' + y_p = \tan t$. General solution on $(-\pi/2, \pi/2)$: $y = -\cos t\ln(\sec t + \tan t) + c_1\cos t + c_2\sin t$.

> **Solution 18.15**
>
> (a) $A = \begin{bmatrix} -3 & 2\\ 3 & -4\end{bmatrix}$, $\det A = 6$, $A^{-1} = \frac16\begin{bmatrix} -4 & -2\\ -3 & -3\end{bmatrix}$. Equilibrium $-A^{-1}(5, 0) = -\frac16(-20, -15) = (\frac{10}{3}, \frac52)$. Check: $A(\frac{10}{3}, \frac52) = (-10 + 5,\ 10 - 10) = (-5, 0)$, which cancels $\mathbf{F}$.
>
> (b) With $\Phi$ and $\Phi^{-1}$ from Worked example 18.10, $\Phi^{-1}\mathbf{F} = \frac15(3e^{t}\cdot 5,\ e^{6t}\cdot 5) = (3e^t, e^{6t})$, and $\int_0^t = \big(3(e^t - 1),\ \frac16(e^{6t} - 1)\big)$. Multiplying by $\Phi$:
>
> $x = 3(1 - e^{-t}) + \frac13(1 - e^{-6t}) = \frac{10}{3} - 3e^{-t} - \frac13e^{-6t}$, and $y = 3(1 - e^{-t}) - \frac12(1 - e^{-6t}) = \frac52 - 3e^{-t} + \frac12e^{-6t}$.
>
> Both are 0 at $t = 0$ and tend to the equilibrium.
>
> (c) Salt enters only from outside into tank 1: 1 L/h at 5 g/L, so 5 g/h. It leaves only through the 2 L/h drain of tank 2, at concentration $y = \frac52$ g/L: $2\cdot\frac52 = 5$ g/h. Balanced.

> **Solution 18.16**
>
> (a) Let $\mathbf{v}(t) = \Phi(t_0)^{-1}\mathbf{x}_0 + \int_{t_0}^{t}\Phi(s)^{-1}\mathbf{F}(s)\,ds$. By the fundamental theorem of calculus (entry by entry), $\mathbf{v}' = \Phi(t)^{-1}\mathbf{F}(t)$. By the product rule, $\mathbf{x}' = (\Phi\mathbf{v})' = \Phi'\mathbf{v} + \Phi\mathbf{v}' = A\Phi\mathbf{v} + \Phi\Phi^{-1}\mathbf{F} = A\mathbf{x} + \mathbf{F}$. At $t_0$ the integral is zero, so $\mathbf{x}(t_0) = \Phi(t_0)\Phi(t_0)^{-1}\mathbf{x}_0 = \mathbf{x}_0$. If $A$ and $\mathbf{F}$ are continuous, Theorem 18.2 says the initial value problem has only one solution, so this is it.
>
> (b) For $n = 1$, $\Phi(t) = e^{at}$, and the formula reads $x(t) = e^{a(t - t_0)}x_0 + \int_{t_0}^{t}e^{a(t - s)}q(s)\,ds$: the integrating-factor solution of $x' - ax = q$ from Chapter 3 (there written with $p = -a$). For $a = -2$, $q = 4$, $x_0 = 0$, $t_0 = 0$: $x = \int_0^t 4e^{-2(t - s)}\,ds = 4e^{-2t}\cdot\frac{e^{2t} - 1}{2} = 2(1 - e^{-2t})$. Check: $x' = 4e^{-2t}$ and $-2x + 4 = -4 + 4e^{-2t} + 4 = 4e^{-2t}$.

> **Solution 18.17**
>
> (a) $A = \begin{bmatrix} -2 & 1\\ 1 & -2\end{bmatrix}$ is symmetric. Trace $-4$, determinant 3: $\lambda^2 + 4\lambda + 3 = (\lambda + 1)(\lambda + 3)$. Eigenvalue $-1$: eigenvector $(1, 1)$; eigenvalue $-3$: eigenvector $(1, -1)$. $E = \begin{bmatrix} 1 & 1\\ 1 & -1\end{bmatrix}$, $D = E^{-1} = \frac12\begin{bmatrix} 1 & 1\\ 1 & -1\end{bmatrix}$. New variables $u = \frac12(x + y)$, the average temperature, and $v = \frac12(x - y)$, half the temperature difference. Check: $u' = \frac12(-2x + y + x - 2y) = -\frac12(x + y) = -u$, and $v' = \frac12(-2x + y - x + 2y) = -\frac32(x - y) = -3v$. The average decays at the rate of heat loss to outdoors; the difference decays three times as fast because exchange between the rooms also evens it out.
>
> (b) $u(0) = 5$, $v(0) = 5$: $u = 5e^{-t}$, $v = 5e^{-3t}$. Then $x = u + v = 5e^{-t} + 5e^{-3t}$ and $y = u - v = 5e^{-t} - 5e^{-3t}$.
>
> (c) $e^{At} = Ee^{\Lambda t}E^{-1} = \frac12\begin{bmatrix} e^{-t} + e^{-3t} & e^{-t} - e^{-3t}\\ e^{-t} - e^{-3t} & e^{-t} + e^{-3t}\end{bmatrix}$; its first column times 10 is the answer to (b).

## 18.13 Summary

A linear system $\mathbf{x}' = A(t)\mathbf{x}$ with continuous coefficients behaves like a finite-dimensional object. The existence and uniqueness theorem says each initial vector at each time $t_0$ determines exactly one solution, on the whole interval of continuity. Everything else follows from that: independence of solutions can be tested at one instant, the Wronskian of two solutions is either never zero or identically zero, and two independent solutions produce all others.

Packaging independent solutions as the columns of a fundamental matrix $\Phi$ turns these statements into matrix algebra: the general solution is $\Phi\mathbf{c}$, the initial value problem is solved by $\Phi(t)\Phi(t_0)^{-1}\mathbf{x}_0$, and a matrix is fundamental exactly when $\Phi' = A\Phi$ with $\det\Phi \ne 0$. For constant $A$ the normalized fundamental matrix has a name and a formula, $e^{At}$, defined by the same power series as $e^{at}$. It is computed in practice as $\Phi(t)\Phi(0)^{-1}$ or $Se^{\Lambda t}S^{-1}$, which is also what decoupling does in different words. Finally, letting the constants vary, $\mathbf{x} = \Phi\mathbf{v}$, gives a particular solution of the inhomogeneous system for every continuous input, resonant or not.

- **Existence and uniqueness:** $A(t)$, $\mathbf{F}(t)$ continuous on $I$ implies exactly one solution on $I$ of $\mathbf{x}' = A\mathbf{x} + \mathbf{F}$, $\mathbf{x}(t_0) = \mathbf{x}_0$.
- **Wronskian:** $W = \det\begin{bmatrix} \mathbf{x}_1 & \mathbf{x}_2\end{bmatrix}$; for solutions, $W \equiv 0$ (dependent) or $W$ never 0 (independent). Supplementary: $W' = (\operatorname{tr}A)W$.
- **Fundamental matrix:** columns independent solutions; $\Phi' = A\Phi$; general solution $\Phi(t)\mathbf{c}$ (vector on the right); all others are $\Phi C$ with $\det C \ne 0$.
- **Normalized:** $\widetilde\Phi_{t_0}(t) = \Phi(t)\Phi(t_0)^{-1}$, equal to $I$ at $t_0$; solution $\widetilde\Phi_{t_0}(t)\mathbf{x}_0$.
- **Exponential matrix:** $e^{At} = I + At + A^2t^2/2! + \cdots = \widetilde\Phi_0(t)$; solution of $\mathbf{x}' = A\mathbf{x}$, $\mathbf{x}(0) = \mathbf{x}_0$ is $e^{At}\mathbf{x}_0$.
- **Rules:** $e^{(B + C)t} = e^{Bt}e^{Ct}$ only when $BC = CB$; always $(e^{At})^{-1} = e^{-At}$ and $e^{A(t + s)} = e^{At}e^{As}$.
- **Computing:** $e^{At} = \Phi(t)\Phi(0)^{-1} = Se^{\Lambda t}S^{-1}$ (when there are enough eigenvectors); $A = \frac{d}{dt}e^{At}$ at $t = 0$.
- **Variation of parameters:** $\mathbf{x} = \Phi\big(\int\Phi^{-1}\mathbf{F}\,dt + \mathbf{c}\big)$; for constant $A$, $\mathbf{x}(t) = e^{At}\mathbf{x}_0 + \int_0^t e^{A(t - s)}\mathbf{F}(s)\,ds$.

## Sources

Primary course: MIT OpenCourseWare, *18.03SC Differential Equations*, Fall 2011, Arthur Mattuck, Haynes Miller and the 18.03SC team, [https://ocw.mit.edu/courses/18-03sc-differential-equations-fall-2011/](https://ocw.mit.edu/courses/18-03sc-differential-equations-fall-2011/). Unit IV, Session 35, *Matrix Exponentials*: [https://ocw.mit.edu/courses/18-03sc-differential-equations-fall-2011/pages/unit-iv-first-order-systems/matrix-exponentials/](https://ocw.mit.edu/courses/18-03sc-differential-equations-fall-2011/pages/unit-iv-first-order-systems/matrix-exponentials/).

- Session 35 course notes: *Introduction*; *General Linear ODE Systems and Independent Solutions* (Theorem 1, superposition proof); *The Existence and Uniqueness Theorem for Linear Systems* (Theorems 2, 2A, 2B and proofs); *The Wronskian* (Definition 3, Theorem 3); *Existence and Uniqueness and Superposition in the General Case* (three superposition principles, theorem for the inhomogeneous IVP); *Fundamental Matrices* (general solution $\Phi\mathbf{c}$, IVP formula, Theorem 1 on $\Phi' = A\Phi$); *The Normalized Fundamental Matrix* (Definition 2, $\Phi(t)\Phi(0)^{-1}$, Examples 2A–2B); *The Exponential Matrix* (Definition 3, Examples 3A–3C, Theorem 3, the exponential law for commuting matrices); *Inhomogeneous Case: Variation of Parameters Formula* (derivation and definite-integral version).
- 18.03 lecture transcripts, Lectures 28, 29 and 30 (labelled 2006 in the course corpus): Lecture 28 for the theory review (Theorems A–C), the Wronskian either-or statement, the fundamental matrix and $X' = AX$, the two-tank mixing problem and the derivation of variation of parameters including the remarks about $\tan t$ and constants of integration; Lecture 29 for all fundamental matrices $XC$, the 1 by 1 motivation, the definition of $e^{At}$, the example with $\cosh t$ and $\sinh t$, the initial value problem, the exponential law and its commuting cases, $e^{-A}$ as inverse, and the method $\Phi(t)\Phi(0)^{-1}$; Lecture 30 for decoupling, the ice-cube-tray example, the matrix $E$ of eigenvectors and $AE = E\Lambda$, and the conditions for decoupling.
- Problem-solving video *Matrix Exponentials* (computing $e^{At}$ through $\Phi(t)\Phi(0)^{-1}$ and solving an IVP).
- Practice Problems 35 and solutions (fundamental matrix, $e^{At} = \Phi(t)\Phi(0)^{-1}$, constant particular solution $-A^{-1}\mathbf{q}$, reconstructing $B$ from solutions, eigenvalues of $e^B$).
- Problem Set 9, Parts I and II, with solutions (fundamental matrices and IVPs; $e^{A(z)t}$ for the matrix of a complex number; normalized pairs and companion matrices; reconstructing $e^{At}$ and $A$ from solutions).
- Final Exam, Problem 8(c)–(d) ($e^{Bt}$ from eigenvalues and eigenvectors and the corresponding IVP).

Adapted exercises: Exercises 5 and 6 are adapted from Problem Set 9, Part I (and Exercise 6 also from Practice Problems 35, Problem 1); Exercise 8 from Problem Set 9, Part II, Problem 1(a); Exercise 11 from Practice Problems 35, Problem 2, and Problem Set 9, Part II, Problem 1(c); Exercise 12 from the Final Exam, Problem 8; Exercise 13 from Practice Problems 35, Problem 1(d); Exercises 3 and 14 from the homework problems mentioned in Lecture 28. All numbers are new and all solutions are the author's.

Beyond the course (author-created, not from the course): the Grönwall remark on uniqueness; the Abel–Liouville formula with its proof and the identity $\det e^{At} = e^{t\operatorname{tr}A}$; the convergence bound for the exponential series; the explicit counterexample to the exponential law in Worked example 18.7 (the lecture states the failure without computing an example); the term "state-transition matrix"; the Cayley–Hamilton remark for defective 2 by 2 matrices; the convolution interpretation of formula (18.10) and its link to Chapter 12; Exercise 17 (heat exchange between rooms); all worked-example numbers; and the specifications of the figures and the two interactives. Earlier chapters of this book are cited for the eigenvalue method and companion matrix (Chapter 16), the scalar Wronskian (Chapter 7), integrating factors (Chapter 3), convolution and impulse response (Chapter 12) and resonance (Chapter 10).
