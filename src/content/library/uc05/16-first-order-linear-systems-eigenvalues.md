## 16.1 Two quantities that cannot be followed one at a time

Every equation in the first three units of this book had one unknown function. Real situations often have two or more quantities that push on each other. Two rabbit populations separated by a hedge, the temperatures of an egg yolk and an egg white, the amount of a drug in the blood and in the tissues, the feelings of two lovers: in each case the rate of change of one quantity depends on the other. You cannot solve for one without the other, because each one's equation contains the other's unknown.

Unit 4 of 18.03SC (Sessions 32 and 33) is about the simplest family of such problems. Here is the course's first example. Farmer Jones and farmer McGregor have adjacent fields. Let $x(t)$ be the number of rabbits in Jones's field and $y(t)$ the number in McGregor's, with $t$ in months. Rabbits breed at a net rate of 0.5 per rabbit per month in each field. They also hop the hedge: Jones's rabbits move to McGregor's field at rate 0.2 per month, and McGregor's rabbits move to Jones's field at rate 0.1 per month. Counting what comes in and what goes out gives

$$
\begin{aligned}
x' &= 0.5x - 0.2x + 0.1y = 0.3x + 0.1y,\\
y' &= 0.5y - 0.1y + 0.2x = 0.2x + 0.4y .
\end{aligned}
$$

A second example in the course notes is a joke model of Romeo and Juliet. Let $R$ be Romeo's love for Juliet and $J$ Juliet's love for Romeo (negative numbers mean dislike). The notes propose

$$
\begin{aligned}
R' &= \tfrac14 R + J,\\
J' &= -\tfrac{17}{16} R + \tfrac34 J .
\end{aligned}
$$

Romeo is mostly driven by Juliet's feelings (the term $J$) and slightly by his own. Juliet is self-reinforcing (the term $\tfrac34 J$), but she gets frightened when Romeo seems to love her (the term $-\tfrac{17}{16}R$). We will return to this system in the exercises.

> **Definition: a 2 by 2 first-order linear system**
>
> A *two-by-two first-order linear system with constant coefficients* is a pair of equations $x' = ax + by$ and $y' = cx + dy$, where $a, b, c, d$ are constants. A *solution* is a pair of differentiable functions $x(t), y(t)$ that satisfy both equations for all $t$.

Notation: the prime means $d/dt$, so $x'$ is the rate of change of $x$. "First-order" means only first derivatives appear. "Linear" means each right-hand side is a sum of constants times $x$ and $y$, with no products like $xy$ or functions like $x^2$ or $\sin x$. "Constant coefficients" means $a, b, c, d$ do not depend on $t$. The course notes remark that the same definition works for $n$ unknowns with an $n$ by $n$ array of constants, and that the techniques of this unit generalise, but the course restricts itself to $n = 2$ and so do we.

The goal of this chapter is to find *all* solutions of such a system, and to do it in a way that explains what the solutions look like. We will meet three methods in order of increasing power:

1. *Elimination*: reduce two first-order equations to one second-order equation, which Unit 2 already taught us to solve.
2. *Anti-elimination*: go the other way, turning a second-order equation into a system. This is the route that numerical software and the rest of the theory prefer.
3. *The eigenvalue method*: look for solutions of the special form $e^{\lambda t}$ times a constant vector. This turns the differential equation into a question about a matrix, and the answer splits into three cases (distinct real, complex, repeated eigenvalues), exactly like the three cases for second-order equations in Chapter 7.

## 16.2 Elimination

### The idea

You can solve two linear algebraic equations in two unknowns by solving one equation for one unknown and substituting into the other. Differential equations allow the same trick, with one difference: when you substitute, a derivative appears, so the order goes up. Two first-order equations in two unknowns become one second-order equation in one unknown. Mattuck's lecture (18.03, Lecture 24) states this as a general rule: after a successful elimination the order of the single equation is the sum of the orders you started with, so two first-order equations give one second-order equation, three give a third-order one, and so on. He jokes that this is the law of conservation of mathematical difficulty: you trade the trouble of two simultaneous equations for the trouble of a higher-order one.

The procedure has four steps. Let us state them on a fresh example.

> **Worked example 16.1: two compartments, solved by elimination**
>
> Let $x(t)$ and $y(t)$ be the amounts of a substance in two connected compartments, with
>
> $x' = -3x + 2y$ and $y' = x - 2y$.
>
> **Step 1: a second-order equation for $x$.** Solve the first equation for $y$: $2y = x' + 3x$, so $y = \tfrac12 (x' + 3x)$. Differentiate: $y' = \tfrac12(x'' + 3x')$. Substitute both into the second equation $y' = x - 2y$:
>
> $\tfrac12(x'' + 3x') = x - (x' + 3x)$, which is $\tfrac12 x'' + \tfrac32 x' = -2x - x'$.
>
> Multiply by 2 and collect terms: $x'' + 5x' + 4x = 0$.
>
> **Step 2: solve it.** The characteristic polynomial is $s^2 + 5s + 4 = (s+1)(s+4)$, with roots $-1$ and $-4$. So $x = c_1 e^{-t} + c_2 e^{-4t}$.
>
> **Step 3: recover $y$ from $x$.** Use $y = \tfrac12(x' + 3x)$. For $e^{-t}$: $\tfrac12(-1 + 3) = 1$. For $e^{-4t}$: $\tfrac12(-4 + 3) = -\tfrac12$. So $y = c_1 e^{-t} - \tfrac12 c_2 e^{-4t}$.
>
> **Step 4: check.** Take $c_1 = 1$, $c_2 = 0$: $x = y = e^{-t}$. Then $x' = -e^{-t}$ and $-3x + 2y = -3e^{-t} + 2e^{-t} = -e^{-t}$. Good. And $y' = -e^{-t} = x - 2y = e^{-t} - 2e^{-t}$. Good.

Three comments the course stresses, all visible in this example.

**The constants are shared.** The same $c_1, c_2$ appear in $x$ and in $y$. This is forced by the formula $y = \tfrac12(x' + 3x)$, which computes $y$ from $x$. A tempting shortcut is to eliminate $x$ instead, solve that second-order equation for $y$ separately, and call the result $y$. That produces two *new* arbitrary constants, four in total, but a system of two first-order equations has only two free constants (one initial value for each unknown). The extra freedom is false; most of those combinations do not solve the system. Always compute the second unknown from the first.

**Either variable can be eliminated.** The notes point out that you can eliminate $y$ to get an equation for $x$, or eliminate $x$ to get one for $y$, and that sometimes one direction is much easier. Look for the equation where the coefficient you must divide by is a simple number, or zero. If the coefficient you want to divide by is zero (for instance if $b = 0$) you must choose the other direction or solve a triangular system directly; Exercise 13 explores this.

**The method works in general.** Take $x' = ax + by$, $y' = cx + dy$ with $b \neq 0$. From the first equation $y = (x' - ax)/b$ and so $y' = (x'' - ax')/b$. Substituting in the second equation, $(x'' - ax')/b = cx + d(x' - ax)/b$. Multiply by $b$: $x'' - ax' = bcx + dx' - adx$. Moving everything to the left,

$$
x'' - (a + d)\,x' + (ad - bc)\,x = 0 .
$$

Check with Worked example 16.1: $a = -3$, $b = 2$, $c = 1$, $d = -2$ gives $x'' - (-5)x' + (6 - 2)x = x'' + 5x' + 4x = 0$. Correct. This formula is worth remembering for a reason that appears in Section 16.6: the numbers $a + d$ and $ad - bc$ will turn out to be the *trace* and *determinant* of the coefficient matrix.

### A physical system: the egg

The supplementary example in the course (18.03, Lecture 24) is an egg cooking in a water bath. It has two temperatures, $T_1$ for the yolk and $T_2$ for the white, because the yolk and white conduct heat differently. By Newton's law of cooling, the yolk receives heat only from the white, at a rate proportional to the temperature difference with a conductivity $a$. The white exchanges heat with the yolk (same $a$, opposite sign) and with the surrounding water at temperature $T_e$, with a different conductivity $b$ because the heat passes through the shell. (In this model $a$ and $b$ are positive conductivities, not the matrix entries $a, b$ of the general system above.) Measure temperatures relative to the water bath and take the bath at $0$ (an ice bath, where the course notes that this makes the system homogeneous: no forcing term). Then

$$
\begin{aligned}
T_1' &= a\,(T_2 - T_1) = -a\,T_1 + a\,T_2,\\
T_2' &= a\,(T_1 - T_2) - b\,T_2 = a\,T_1 - (a + b)\,T_2 .
\end{aligned}
$$

The lecture insists on one habit that avoids a common source of error: write the variables on the right in the same order as the equations are listed ($T_1$ first, then $T_2$), so that the coefficients line up in a rectangular array. We will see in Section 16.4 that this array is a matrix.

> **Worked example 16.2: egg dropped into an ice bath**
>
> Take the (made-up, tidy) values $a = 3$ and $b = 8$, with time measured in units chosen to make the numbers nice. The system is $T_1' = -3T_1 + 3T_2$ and $T_2' = 3T_1 - 11T_2$. At $t = 0$ the egg comes out of hot water: yolk $T_1(0) = 60$, white $T_2(0) = 80$ (degrees above the bath).
>
> *Eliminate $T_2$.* From the first equation, $T_2 = \tfrac13(T_1' + 3T_1)$, so $T_2' = \tfrac13(T_1'' + 3T_1')$. The second equation says $T_2' = 3T_1 - 11 T_2$, that is
>
> $\tfrac13(T_1'' + 3T_1') = 3T_1 - \tfrac{11}{3}(T_1' + 3T_1)$.
>
> Multiply by 3: $T_1'' + 3T_1' = 9T_1 - 11T_1' - 33T_1$, so $T_1'' + 14\,T_1' + 24\,T_1 = 0$.
>
> *Solve.* $s^2 + 14s + 24 = (s + 2)(s + 12)$, so $T_1 = c_1 e^{-2t} + c_2 e^{-12t}$.
>
> *Recover $T_2$.* $T_2 = \tfrac13(T_1' + 3T_1) = \tfrac13\big[c_1(-2+3)e^{-2t} + c_2(-12+3)e^{-12t}\big] = \tfrac13 c_1 e^{-2t} - 3c_2 e^{-12t}$.
>
> *Use the initial values.* $c_1 + c_2 = 60$ and $\tfrac13 c_1 - 3c_2 = 80$. From the first, $c_1 = 60 - c_2$; substituting, $20 - \tfrac13 c_2 - 3c_2 = 80$, so $-\tfrac{10}{3}c_2 = 60$ and $c_2 = -18$, $c_1 = 78$.
>
> $T_1(t) = 78 e^{-2t} - 18 e^{-12t}$ and $T_2(t) = 26 e^{-2t} + 54 e^{-12t}$.
>
> *Check.* $T_1(0) = 60$ and $T_2(0) = 80$. At $t = 0$ the equations demand $T_1'(0) = -3(60) + 3(80) = 60$; the formula gives $-156 + 216 = 60$. Good.

Look at the two curves in the figure below. The white starts hotter than the yolk and loses heat to the bath very quickly: the fast exponential $e^{-12t}$ dies out almost at once, after which both temperatures follow the slow mode $e^{-2t}$. In that regime $T_1 \approx 78 e^{-2t}$ is three times $T_2 \approx 26e^{-2t}$: the yolk is hotter than the white. The curves therefore cross, at the time when $T_2 - T_1 = -52 e^{-2t} + 72 e^{-12t} = 0$, that is $e^{10t} = 72/52$, so $t = \tfrac1{10}\ln(18/13) \approx 0.0325$. Both temperatures decay to $0$: the system is "stable", as the lecture says every system of this type must be (the egg ends at the temperature of the bath), and as it forces the coefficients $14$ and $24$ in the second-order equation to be positive. Indeed, for general conductivities the general elimination formula gives $T_1'' + (2a + b)T_1' + ab\,T_1 = 0$, and both coefficients are positive whenever $a, b > 0$.

<!-- visual:f16-1 -->

The same picture shows the tool we are about to develop. The two special exponentials $e^{-2t}$ and $e^{-12t}$ appear in both $T_1$ and $T_2$, with fixed ratios of coefficients (3 to 1 for the slow one). Section 16.4 gives these ratios a name.

## 16.3 The linear algebra you need

Matrix methods were invented, as the course notes say, to organise exactly this kind of calculation. The review in Session 32 and the follow-up note in Session 33 list what is needed. We restrict ourselves to 2 by 2.

### Vectors and matrices

A **column vector** is a stacked pair, $\mathbf{v} = \begin{bmatrix} v_1\\ v_2\end{bmatrix}$. Adding vectors and multiplying a vector by a number $c$ act entry by entry: $c\mathbf{v} = \begin{bmatrix} cv_1\\ cv_2\end{bmatrix}$. A $2 \times 2$ **matrix** is a square array $A = \begin{bmatrix} a & b\\ c & d\end{bmatrix}$. Its product with a vector takes the dot product of each row with the vector:

$$
A\mathbf{v} = \begin{bmatrix} a & b\\ c & d\end{bmatrix}\begin{bmatrix} v_1\\ v_2\end{bmatrix} = \begin{bmatrix} a v_1 + b v_2\\ c v_1 + d v_2\end{bmatrix} .
$$

Equivalently, $A\mathbf{v}$ is $v_1$ times the first column of $A$ plus $v_2$ times the second column. The product of two matrices is built column by column: the columns of $AB$ are $A$ times the columns of $B$. The **identity matrix** $I = \begin{bmatrix} 1 & 0\\ 0 & 1\end{bmatrix}$ satisfies $I\mathbf{v} = \mathbf{v}$. The **zero vector** is $\mathbf{0} = (0, 0)$. To save space we often write a column vector on one line as $(v_1, v_2)$; it always means the column $\begin{bmatrix} v_1\\ v_2\end{bmatrix}$.

Matrix multiplication is *not* commutative. Take $A = \begin{bmatrix} 2 & -3\\ 5 & 1\end{bmatrix}$ and $B = \begin{bmatrix} 0 & 1\\ 1 & 0\end{bmatrix}$. Then $AB = \begin{bmatrix} -3 & 2\\ 1 & 5\end{bmatrix}$ (the columns of $A$ swapped) but $BA = \begin{bmatrix} 5 & 1\\ 2 & -3\end{bmatrix}$ (the rows of $A$ swapped). The order will matter in the calculations below, so we always write the matrix on the left of the vector it acts on.

### Determinant, trace, inverse

For $A = \begin{bmatrix} a & b\\ c & d\end{bmatrix}$ define the **determinant** $\det A = ad - bc$ and the **trace** $\operatorname{tr} A = a + d$ (the sum of the diagonal entries). The determinant is a number, not a matrix. The course states without proof the rule $\det(AB) = \det A \cdot \det B$. If $\det A \neq 0$, then $A$ has an **inverse**

$$
A^{-1} = \frac{1}{ad - bc}\begin{bmatrix} d & -b\\ -c & a\end{bmatrix}, \qquad A^{-1}A = AA^{-1} = I ,
$$

which you can check by multiplying out. If $\det A = 0$, no inverse exists ($A$ is called *singular*).

### Homogeneous systems and independence

The following facts are used constantly in the eigenvalue method. The course states the first as a theorem and does not prove it; for the $2 \times 2$ case a proof is short, so we give one.

> **Theorem 16.1 (square homogeneous systems)**
>
> Let $A$ be a $2 \times 2$ matrix. The equation $A\mathbf{x} = \mathbf{0}$ has a solution $\mathbf{x} \neq \mathbf{0}$ if and only if $\det A = 0$.

**Proof.** Suppose $\det A \neq 0$. Then $A^{-1}$ exists and $A\mathbf{x} = \mathbf{0}$ gives $\mathbf{x} = A^{-1}\mathbf{0} = \mathbf{0}$, so there is no nonzero solution. Conversely suppose $ad - bc = 0$. If $A$ is the zero matrix, every nonzero vector works. Otherwise, one of the vectors $(b, -a)$ and $(d, -c)$ is nonzero (if both were zero then $a = b = c = d = 0$). Compute
$$
A\begin{bmatrix} b\\ -a\end{bmatrix} = \begin{bmatrix} ab - ba\\ cb - da\end{bmatrix} = \begin{bmatrix} 0\\ -(ad - bc)\end{bmatrix} = \mathbf{0}, \qquad A\begin{bmatrix} d\\ -c\end{bmatrix} = \begin{bmatrix} ad - bc\\ cd - dc\end{bmatrix} = \mathbf{0}.
$$
So whichever of the two vectors is nonzero is a nonzero solution. ∎

Two vectors $\mathbf{v}_1, \mathbf{v}_2$ are **linearly independent** if neither is a multiple of the other (and neither is zero); equivalently, $c_1\mathbf{v}_1 + c_2\mathbf{v}_2 = \mathbf{0}$ only for $c_1 = c_2 = 0$. The course gives the determinantal criterion: if $V$ is the matrix whose columns are $\mathbf{v}_1, \mathbf{v}_2$, then they are independent exactly when $\det V \neq 0$. For example $(1, 2)$ and $(3, 4)$ give $\det = 4 - 6 = -2 \neq 0$, independent; $(1, 2)$ and $(2, 4)$ give $\det = 4 - 4 = 0$, dependent. Two independent vectors form a **basis** of the plane: every vector $\mathbf{w}$ can be written as $c_1\mathbf{v}_1 + c_2\mathbf{v}_2$, and the coefficients are $(c_1, c_2) = V^{-1}\mathbf{w}$, because $c_1\mathbf{v}_1 + c_2\mathbf{v}_2$ is exactly the product $V(c_1, c_2)$, so the condition reads $V(c_1, c_2) = \mathbf{w}$; multiply both sides by $V^{-1}$.

> **Worked example 16.3: solving for the coefficients**
>
> Write $\mathbf{w} = (7, 3)$ as a combination of $\mathbf{v}_1 = (2, 3)$ and $\mathbf{v}_2 = (1, -1)$. Here $V = \begin{bmatrix} 2 & 1\\ 3 & -1\end{bmatrix}$, $\det V = -2 - 3 = -5 \neq 0$, and $V^{-1} = \tfrac{1}{-5}\begin{bmatrix} -1 & -1\\ -3 & 2\end{bmatrix} = \begin{bmatrix} 1/5 & 1/5\\ 3/5 & -2/5\end{bmatrix}$. Then $(c_1, c_2) = V^{-1}\mathbf{w} = (7/5 + 3/5,\ 21/5 - 6/5) = (2, 3)$.
>
> Check: $2(2, 3) + 3(1, -1) = (4 + 3,\ 6 - 3) = (7, 3)$.

Finally, a vector function $\mathbf{u}(t) = \begin{bmatrix} x(t)\\ y(t)\end{bmatrix}$ is differentiated entry by entry, $\mathbf{u}' = \begin{bmatrix} x'\\ y'\end{bmatrix}$, and a constant matrix passes through: $(A\mathbf{u})' = A\mathbf{u}'$.

## 16.4 The system in matrix form

Look again at the rabbit system $x' = 0.3x + 0.1y$, $y' = 0.2x + 0.4y$. The coefficients form an array, and the product rule above recognises the right-hand side as a matrix times a vector. For the general system, put $\mathbf{u}(t) = \begin{bmatrix} x(t)\\ y(t)\end{bmatrix}$ and $A = \begin{bmatrix} a & b\\ c & d\end{bmatrix}$. Then

$$
\begin{bmatrix} x'\\ y'\end{bmatrix} = \begin{bmatrix} a & b\\ c & d\end{bmatrix}\begin{bmatrix} x\\ y\end{bmatrix} \qquad\text{or briefly}\qquad \mathbf{u}' = A\mathbf{u}.
$$

This is the *matrix form* of the system, and $A$ is its **coefficient matrix**. The notation has two advantages. It is short, and it will let us talk about the structure of $A$ (its trace, determinant, eigenvalues) rather than about individual equations. Everything in the rest of the chapter is a statement about solutions of $\mathbf{u}' = A\mathbf{u}$.

> **Worked example 16.4: the rabbits in matrix form, and the solution as a vector**
>
> For Jones and McGregor, $A = \begin{bmatrix} 0.3 & 0.1\\ 0.2 & 0.4\end{bmatrix}$. The course solves this system by elimination: $x'' - 0.7x' + 0.1x = 0$ (by the general formula of Section 16.2 with $a + d = 0.7$ and $ad - bc = 0.12 - 0.02 = 0.10$), whose characteristic equation $s^2 - 0.7s + 0.1 = (s - 0.5)(s - 0.2) = 0$ gives $x = c_1 e^{0.5t} + c_2 e^{0.2t}$. Then $y = 10x' - 3x$ (solve the first equation for $y$): $y = 10(0.5c_1 e^{0.5t} + 0.2c_2 e^{0.2t}) - 3(c_1 e^{0.5t} + c_2 e^{0.2t}) = 2c_1 e^{0.5t} - c_2 e^{0.2t}$.
>
> Written as one vector, the solution is
>
> $\mathbf{u}(t) = \begin{bmatrix} c_1 e^{0.5t} + c_2 e^{0.2t}\\ 2c_1 e^{0.5t} - c_2 e^{0.2t}\end{bmatrix} = c_1 e^{0.5t}\begin{bmatrix} 1\\ 2\end{bmatrix} + c_2 e^{0.2t}\begin{bmatrix} 1\\ -1\end{bmatrix}$.
>
> This vector form is clearer: the solution is a combination of two simple solutions $\mathbf{u}_1(t) = e^{0.5t}(1, 2)$ and $\mathbf{u}_2(t) = e^{0.2t}(1, -1)$. Check $\mathbf{u}_1$: $\mathbf{u}_1' = 0.5\,e^{0.5t}(1, 2) = e^{0.5t}(0.5, 1)$ and $A(1, 2) = (0.3 + 0.2,\ 0.2 + 0.8) = (0.5, 1)$. 

The two special solutions have a name. Each involves only one exponential, and its vector part is constant.

> **Definition: normal mode**
>
> A solution of $\mathbf{u}' = A\mathbf{u}$ of the form $e^{\lambda t}\mathbf{v}$, where $\lambda$ is a number and $\mathbf{v}$ a fixed nonzero vector, is called a *normal mode* (or *basic independent solution*) of the system.

The course remarks that the general solution is a linear combination of two truly different solutions, and that our techniques usually make these the normal modes. We shall see exactly when that is possible: it always works for distinct real eigenvalues, it can be adapted when the eigenvalues are complex, and in the repeated case it can fail for lack of enough normal modes.

### Superposition

If $\mathbf{u}_1$ and $\mathbf{u}_2$ solve $\mathbf{u}' = A\mathbf{u}$ then so does $c_1\mathbf{u}_1 + c_2\mathbf{u}_2$ for any constants: $(c_1\mathbf{u}_1 + c_2\mathbf{u}_2)' = c_1 A\mathbf{u}_1 + c_2 A\mathbf{u}_2 = A(c_1\mathbf{u}_1 + c_2\mathbf{u}_2)$. This is the same superposition principle as for second-order equations in Unit 2, and it is the reason for the vector form: it makes this one-line proof possible.

### Geometry: what a normal mode looks like

A solution $\mathbf{u}(t)$ traces a curve in the $xy$-plane, one point for each time, and the curve is called a *trajectory*. The mode $\mathbf{u}_1(t) = e^{0.5t}(1, 2)$ is, at every moment, a *scalar multiple of the fixed vector* $(1, 2)$. So it never leaves the line through the origin in direction $(1, 2)$. Because $e^{0.5t}$ is positive and grows from 1, the point starts at $(1, 2)$ at $t = 0$ and moves out along that ray. The curved appearance of $e^{0.5t}$ can mislead you into expecting a curved path; the exponential only controls *how fast* the point moves along the straight line. Similarly $\mathbf{u}_2$ moves along the ray through $(1, -1)$, starting at that point. These two lines are the *eigenlines* of Section 16.6, and the whole phase-plane picture of the next chapter is organised around them.

Real solutions need not be positive: the rabbit model only makes sense for $x, y \geq 0$, which restricts the constants: both are nonnegative at $t = 0$ exactly when $-c_1 \leq c_2 \leq 2c_1$, and then they stay nonnegative for all $t \geq 0$ because $e^{0.5t}$ outgrows $e^{0.2t}$. Mathematics solves the equations; biology decides which solutions are meaningful.

## 16.5 Anti-elimination and the companion matrix

Elimination turns a system into one higher-order equation. The course now goes in the opposite direction, and says plainly why: in theory and especially in numerical work it is usually better to convert a higher-order equation *into* a first-order system and use matrix methods. The course calls this reverse step *anti-elimination*, remarking that the term is not entirely standard. Another reason: every numerical method for first-order equations (Chapter 2) works without change on systems of first-order equations, so anti-elimination lets a computer solve second-order equations with the methods it already has.

### The trick

Take a second-order homogeneous linear equation

$$
x'' + b\,x' + k\,x = 0 .
$$

Introduce a second variable $y = x'$, the velocity. Then $x' = y$ is one equation, and substituting $y' = x''$ into the original gives $y' + by + kx = 0$, so $y' = -kx - by$. The system is

$$
\begin{aligned}
x' &= y,\\
y' &= -kx - by,
\end{aligned}
\qquad\text{with coefficient matrix}\qquad
A = \begin{bmatrix} 0 & 1\\ -k & -b\end{bmatrix}.
$$

> **Definition: companion matrix**
>
> The matrix $A = \begin{bmatrix} 0 & 1\\ -k & -b\end{bmatrix}$ is the *companion matrix* of $x'' + bx' + kx = 0$. Its solution vector $\mathbf{u}(t) = \begin{bmatrix} x(t)\\ x'(t)\end{bmatrix}$ records the solution of the second-order equation together with its derivative.

The same idea works for any order: for $x''' = 3x - x' + 2x''$ put $\mathbf{u} = (x, x', x'')$; then $\mathbf{u}' = (x', x'', x''') = (u_2, u_3, 3u_1 - u_2 + 2u_3)$, a $3 \times 3$ system. The course notes that anti-elimination converts equations of any order, but treats only $2 \times 2$ systems in detail.

> **Worked example 16.5: a companion matrix and what it predicts**
>
> The equation $x'' - x' + \tfrac54 x = 0$ has $b = -1$, $k = \tfrac54$, so the companion matrix is $\begin{bmatrix} 0 & 1\\ -5/4 & 1\end{bmatrix}$. (This is the course's example.) The characteristic polynomial of the ODE is $s^2 - s + \tfrac54 = (s - \tfrac12)^2 + 1$, with roots $\tfrac12 \pm i$. From Chapter 7 the general solution is $x = Ce^{t/2}\cos(t - \varphi)$, an oscillation under a growing envelope. Its derivative $x' = Ce^{t/2}\big(\tfrac12\cos(t - \varphi) - \sin(t - \varphi)\big)$ oscillates too, with the same growing envelope (times $\tfrac{\sqrt5}{2}$) but shifted in phase: it runs ahead of $x$ by the angle $\arctan 2 \approx 63^\circ$, a little less than a quarter cycle. (The shift would be exactly a quarter cycle only without the growth factor.) Because $x$ and $x'$ are out of step, they are not both zero at the same time, so the point $(x, x')$ goes round the origin while moving outward: an expanding spiral. The companion matrix has turned an oscillation into a *curve in the plane* that you can see.

### Elimination followed by anti-elimination

What happens if we eliminate and then anti-eliminate? Start with Worked example 16.1: $x' = -3x + 2y$, $y' = x - 2y$, with matrix $A = \begin{bmatrix} -3 & 2\\ 1 & -2\end{bmatrix}$. Elimination gave $x'' + 5x' + 4x = 0$. Anti-elimination of that equation with $z = x'$ gives $x' = z$, $z' = -4x - 5z$, whose companion matrix is $C = \begin{bmatrix} 0 & 1\\ -4 & -5\end{bmatrix}$.

The point, which the course makes with the Romeo and Juliet system, is that $C \neq A$. We end with a different system than we began with. The variables are different: $z = x'$ is not $y$ (indeed $y = \tfrac12(x' + 3x) = \tfrac12(z + 3x)$, a linear combination of the new variables). But the two systems are describing the same underlying behaviour: both matrices have trace $-5$ and determinant $4$, and both lead to solutions built from $e^{-t}$ and $e^{-4t}$. The next section explains why the trace and determinant are the right numbers to compare.

> **Check with the Romeo and Juliet system.** Eliminating $J$ from $R' = \tfrac14R + J$, $J' = -\tfrac{17}{16}R + \tfrac34J$: $J = R' - \tfrac14R$ and $J' = R'' - \tfrac14R'$, so $R'' - \tfrac14R' = -\tfrac{17}{16}R + \tfrac34(R' - \tfrac14 R)$, which simplifies to $R'' - R' + \tfrac54R = 0$. This is exactly the equation of Worked example 16.5, so the companion matrix of the elimination equation is $\begin{bmatrix} 0 & 1\\ -5/4 & 1\end{bmatrix}$, not the original $\begin{bmatrix} 1/4 & 1\\ -17/16 & 3/4\end{bmatrix}$. Both have trace $1$ and determinant $\tfrac54$.

You can see the correspondence between a second-order equation and its system in the next interactive: change $b$ and $k$, and watch the companion matrix, its eigenvalues (introduced next), and the curve $(x(t), x'(t))$ change.

<!-- visual:i16-1 -->

## 16.6 The eigenvalue method

### The real problem

Elimination always works, but it hides structure, and it gets painful in bigger systems. The matrix form suggests something better. In the rabbit example the two simplest solutions each have the form $e^{\lambda t}\mathbf{v}$ with a constant vector $\mathbf{v}$. Can we *search* for solutions of that form directly, without eliminating anything? The answer is yes, and it turns the differential equation into algebra.

### Derivation

Try $\mathbf{u}(t) = e^{\lambda t}\mathbf{a}$, where $\lambda$ is an unknown number and $\mathbf{a} = (a_1, a_2)$ an unknown constant vector (both to be determined). Substitute into $\mathbf{u}' = A\mathbf{u}$. Since $\mathbf{a}$ is constant, $\mathbf{u}' = \lambda e^{\lambda t}\mathbf{a}$; and $A\mathbf{u} = e^{\lambda t}A\mathbf{a}$. So we need

$$
\lambda e^{\lambda t}\mathbf{a} = e^{\lambda t}A\mathbf{a} .
$$

The factor $e^{\lambda t}$ is never zero, so we may cancel it:

$$
A\mathbf{a} = \lambda\mathbf{a} .
$$

The differential equation has become an algebraic equation: *find a number $\lambda$ and a nonzero vector $\mathbf{a}$ that $A$ merely stretches by the factor $\lambda$*. (The zero vector always satisfies it, but gives the useless solution $\mathbf{u} = \mathbf{0}$; we want $\mathbf{a} \neq \mathbf{0}$.)

This equation looks like three unknowns ($\lambda, a_1, a_2$) in two equations, and, as the course notes, technically nonlinear because $\lambda a_i$ is a product of unknowns. The trick is to treat $\lambda$ as a *parameter* and the $a_i$ as the unknowns. Written out, $\lambda a_1 = aa_1 + ba_2$ and $\lambda a_2 = ca_1 + da_2$, that is,

$$
\begin{aligned}
(a - \lambda)\,a_1 + b\,a_2 &= 0,\\
c\,a_1 + (d - \lambda)\,a_2 &= 0 .
\end{aligned}
$$

(To avoid a clash between the matrix entry $a$ and the vector entries $a_1, a_2$ we will often call the vector $\mathbf{v}$ from now on.) In matrix form the subtraction is only possible after replacing the number $\lambda$ by the matrix $\lambda I = \begin{bmatrix} \lambda & 0\\ 0 & \lambda\end{bmatrix}$, which acts on vectors in the same way: $\lambda\mathbf{a} = \lambda I\mathbf{a}$. The course points out that a scalar cannot be subtracted from a matrix, and this is the trick that fixes it. Then $A\mathbf{a} = \lambda I\mathbf{a}$ becomes

$$
(A - \lambda I)\,\mathbf{a} = \mathbf{0}, \qquad A - \lambda I = \begin{bmatrix} a - \lambda & b\\ c & d - \lambda\end{bmatrix}.
$$

By Theorem 16.1 this homogeneous system has a nonzero solution if and only if $\det(A - \lambda I) = 0$. Expanding the determinant: $(a - \lambda)(d - \lambda) - bc = \lambda^2 - (a + d)\lambda + (ad - bc)$.

> **Definition: characteristic polynomial, eigenvalue, eigenvector**
>
> The *characteristic polynomial* of $A$ is $p_A(\lambda) = \det(A - \lambda I) = \lambda^2 - (\operatorname{tr}A)\,\lambda + \det A$. The equation $p_A(\lambda) = 0$ is the *characteristic equation*, and its roots $\lambda_1, \lambda_2$ are the *eigenvalues* of $A$. For an eigenvalue $\lambda$, a nonzero vector $\mathbf{v}$ with $(A - \lambda I)\mathbf{v} = \mathbf{0}$, equivalently $A\mathbf{v} = \lambda\mathbf{v}$, is an *eigenvector* for $\lambda$. The line through the origin spanned by $\mathbf{v}$ is an *eigenline*.

The last form of $p_A$ is a gift: for a $2 \times 2$ matrix you can write down the characteristic equation by inspection from the trace and determinant, without writing the matrix $A - \lambda I$ at all. Compare with Section 16.2: the second-order equation obtained by elimination was $x'' - (a + d)x' + (ad - bc)x = 0$, with characteristic polynomial $s^2 - (a + d)s + (ad - bc)$. It is the *same polynomial*. This is no accident: it is the reason the exponentials in the elimination solution are exactly $e^{\lambda_1 t}$ and $e^{\lambda_2 t}$. Elimination and the eigenvalue method find the same exponents; the eigenvalue method finds the vector parts directly.

Because $p_A$ is a quadratic with real coefficients, its roots satisfy $\lambda_1 + \lambda_2 = \operatorname{tr}A$ and $\lambda_1\lambda_2 = \det A$, and there are exactly three possibilities, determined by the sign of the *discriminant* $(\operatorname{tr}A)^2 - 4\det A$:

| Discriminant | Eigenvalues | Section |
|---|---|---|
| positive | two distinct real numbers | 16.7 |
| negative | a pair of complex conjugates $\alpha \pm i\beta$ | 16.8 |
| zero | one repeated real number | 16.9 |

### Finding eigenvectors

For each eigenvalue $\lambda$ we must solve $(A - \lambda I)\mathbf{v} = \mathbf{0}$. Because $\det(A - \lambda I) = 0$ by the choice of $\lambda$, the two equations are *dependent*: one is a constant multiple of the other. The course calls this a built-in check: if after substituting an eigenvalue the two equations are *not* multiples of each other, you have made an arithmetic error (the only solution would be $\mathbf{0}$). Since only one independent equation remains (unless $A - \lambda I$ is the zero matrix, which happens only when $A = \lambda I$; see Section 16.9), the eigenvector has one free scale: if $\mathbf{v}$ is an eigenvector so is $c\mathbf{v}$ for any $c \neq 0$ (because $A(c\mathbf{v}) = cA\mathbf{v} = \lambda(c\mathbf{v})$). The practical rule from the course: set one component to 1 (try $a_1 = 1$ first; if that forces the other to be impossible, set $a_2 = 1$) and solve the remaining equation.

> **Worked example 16.6: eigenvalues and eigenvectors of $A = \begin{bmatrix} 1 & 2\\ 3 & 2\end{bmatrix}$**
>
> *Characteristic equation.* $\operatorname{tr}A = 3$, $\det A = 1\cdot2 - 2\cdot3 = -4$. So $p_A(\lambda) = \lambda^2 - 3\lambda - 4 = (\lambda - 4)(\lambda + 1)$, and the eigenvalues are $\lambda_1 = 4$ and $\lambda_2 = -1$. Check: sum $= 3 = \operatorname{tr}A$, product $= -4 = \det A$.
>
> *Eigenvector for $\lambda_1 = 4$.* $A - 4I = \begin{bmatrix} -3 & 2\\ 3 & -2\end{bmatrix}$. The two equations are $-3a_1 + 2a_2 = 0$ and $3a_1 - 2a_2 = 0$: dependent (one is minus the other), as they should be. Try $a_1 = 1$: then $a_2 = \tfrac32$, which is awkward; scale by 2 to get $\mathbf{v}_1 = (2, 3)$. Check: $A\mathbf{v}_1 = (2 + 6,\ 6 + 6) = (8, 12) = 4\,(2, 3)$.
>
> *Eigenvector for $\lambda_2 = -1$.* $A + I = \begin{bmatrix} 2 & 2\\ 3 & 3\end{bmatrix}$. Both equations say $a_1 + a_2 = 0$ (dependent again). With $a_1 = 1$: $\mathbf{v}_2 = (1, -1)$. Check: $A\mathbf{v}_2 = (1 - 2,\ 3 - 2) = (-1, 1) = -1\cdot(1, -1)$.

**What the eigenvalue means geometrically.** Applying $A$ to a vector on the eigenline of $\lambda$ does not turn it; it only stretches it by $\lambda$ (and reverses it if $\lambda < 0$). A nonzero vector that lies on no eigenline is turned (if $A$ only stretched it, it would by definition be an eigenvector). A solution that starts on an eigenline therefore has velocity $\mathbf{u}' = A\mathbf{u} = \lambda\mathbf{u}$ pointing along the same line, which is why it can never leave that line. An eigenvalue $\lambda = 0$ means $A\mathbf{v} = \mathbf{0}$: the eigenvector is a constant solution. This happens exactly when $\det A = 0$ (by Theorem 16.1), the situation of Exercise 5.

**Eigenvectors of a companion matrix.** For $A = \begin{bmatrix} 0 & 1\\ -k & -b\end{bmatrix}$, $\operatorname{tr}A = -b$ and $\det A = k$, so $p_A(\lambda) = \lambda^2 + b\lambda + k$: *exactly the characteristic polynomial of the ODE*. So the eigenvalues of a companion matrix are the characteristic roots from Chapter 7. An eigenvector is $\mathbf{v} = (1, \lambda)$: the first row of $(A - \lambda I)\mathbf{v}$ is $-\lambda\cdot1 + 1\cdot\lambda = 0$, and the second row is $-k - (b + \lambda)\lambda = -(\lambda^2 + b\lambda + k) = 0$. The normal mode $e^{\lambda t}(1, \lambda)$ is the pair $(x, x') = (e^{\lambda t}, \lambda e^{\lambda t})$: the exponential solution and its derivative. This is the answer to the question "what do the old exponential solutions look like in the plane?".

## 16.7 Distinct real eigenvalues

### The theorem

> **Theorem 16.2 (distinct real eigenvalues)**
>
> Let $A$ be a real $2 \times 2$ matrix with two distinct real eigenvalues $\lambda_1 \neq \lambda_2$ and eigenvectors $\mathbf{v}_1, \mathbf{v}_2$. Then $\mathbf{u}_1 = e^{\lambda_1 t}\mathbf{v}_1$ and $\mathbf{u}_2 = e^{\lambda_2 t}\mathbf{v}_2$ are solutions of $\mathbf{u}' = A\mathbf{u}$, and every solution has the form $\mathbf{u}(t) = c_1 e^{\lambda_1 t}\mathbf{v}_1 + c_2 e^{\lambda_2 t}\mathbf{v}_2$ for constants $c_1, c_2$.

**Proof.** *They are solutions.* $\mathbf{u}_1' = \lambda_1 e^{\lambda_1 t}\mathbf{v}_1 = e^{\lambda_1 t}A\mathbf{v}_1 = A\mathbf{u}_1$, and the same for $\mathbf{u}_2$. By superposition every $c_1\mathbf{u}_1 + c_2\mathbf{u}_2$ is a solution.

*The eigenvectors are independent.* Suppose $\mathbf{v}_2 = k\mathbf{v}_1$ for some number $k$ ($k \neq 0$ since $\mathbf{v}_2 \neq \mathbf{0}$). Apply $A$: $\lambda_2\mathbf{v}_2 = A\mathbf{v}_2 = kA\mathbf{v}_1 = k\lambda_1\mathbf{v}_1 = \lambda_1\mathbf{v}_2$. So $(\lambda_2 - \lambda_1)\mathbf{v}_2 = \mathbf{0}$, which with $\mathbf{v}_2 \neq \mathbf{0}$ forces $\lambda_1 = \lambda_2$: a contradiction.

*They give every solution.* Let $\mathbf{w}(t)$ be any solution, and let $\mathbf{w}(0) = \mathbf{w}_0$. Because $\mathbf{v}_1, \mathbf{v}_2$ are independent they form a basis, so $\mathbf{w}_0 = c_1\mathbf{v}_1 + c_2\mathbf{v}_2$ for some $c_1, c_2$. The solution $c_1\mathbf{u}_1 + c_2\mathbf{u}_2$ has the same value $\mathbf{w}_0$ at $t = 0$. A linear system with constant coefficients has *exactly one* solution through each initial vector (existence and uniqueness, which the course takes for granted and which we use without proof), so $\mathbf{w} = c_1\mathbf{u}_1 + c_2\mathbf{u}_2$. ∎

In the language of the course, $\mathbf{u}_1$ and $\mathbf{u}_2$ are the *normal modes* and the formula is the general solution.

> **Worked example 16.7: general solution and initial value problem**
>
> Solve $\mathbf{u}' = A\mathbf{u}$ with $A = \begin{bmatrix} 1 & 2\\ 3 & 2\end{bmatrix}$ and $\mathbf{u}(0) = (7, 3)$.
>
> By Worked example 16.6 the eigenvalues are $4$ and $-1$ with eigenvectors $(2, 3)$ and $(1, -1)$. The normal modes are $e^{4t}(2, 3)$ and $e^{-t}(1, -1)$, and the general solution is
>
> $\mathbf{u}(t) = c_1 e^{4t}\begin{bmatrix} 2\\ 3\end{bmatrix} + c_2 e^{-t}\begin{bmatrix} 1\\ -1\end{bmatrix}$.
>
> At $t = 0$ the exponentials equal 1, so we need $c_1(2, 3) + c_2(1, -1) = (7, 3)$. By Worked example 16.3, $c_1 = 2$, $c_2 = 3$. The solution of the initial value problem is
>
> $\mathbf{u}(t) = \begin{bmatrix} 4e^{4t} + 3e^{-t}\\ 6e^{4t} - 3e^{-t}\end{bmatrix}$.
>
> *Check.* $\mathbf{u}(0) = (7, 3)$. The derivative at $t = 0$ is $(16 - 3,\ 24 + 3) = (13, 27)$, and $A\mathbf{u}(0) = (7 + 6,\ 21 + 6) = (13, 27)$. Good.

The figure shows what the solution does. The eigenlines are the two straight lines through $(2, 3)$ and $(1, -1)$. A solution that starts on the line through $(2, 3)$ (so $c_2 = 0$) runs outward along it, since $e^{4t}$ grows; one that starts on the line through $(1, -1)$ ($c_1 = 0$) runs inward towards the origin, since $e^{-t}$ decays. Our solution has both $c_1, c_2 \neq 0$: for large $t$ the $e^{4t}$ term dominates, so the solution bends away from the origin along the direction $(2, 3)$; for very negative $t$ the $e^{-t}$ term dominates, so going back in time it bends towards the direction $(1, -1)$. Numerically at $t = 1$ the solution is $(4e^{4} + 3e^{-1},\ 6e^{4} - 3e^{-1}) \approx (219.5,\ 326.5)$, whose slope $326.5/219.5 \approx 1.49$ is already close to the eigenline slope $3/2$.

<!-- visual:f16-2 -->

**Why this explains so much.** The normal modes are straight-line motions with exponential speed: $e^{\lambda_1 t}$ in one direction, $e^{\lambda_2 t}$ in the other. A general solution combines them, and the mode with the larger exponent takes over. Whether the point moves in or out along each eigenline is decided by the *sign* of its eigenvalue. This is the starting point for the phase-plane classification (saddle, node) of the next chapter; for now observe that with eigenvalues $4$ and $-1$ of opposite sign, a typical solution is pulled in along one line and pushed out along the other.

**Consistency with elimination.** For the rabbit system, $\operatorname{tr}A = 0.7$ and $\det A = 0.10$, so $p_A(\lambda) = \lambda^2 - 0.7\lambda + 0.1 = (\lambda - 0.5)(\lambda - 0.2)$. The eigenvector for $0.5$: $A - 0.5I = \begin{bmatrix} -0.2 & 0.1\\ 0.2 & -0.1\end{bmatrix}$, giving $-0.2a_1 + 0.1a_2 = 0$ and $\mathbf{v}_1 = (1, 2)$. For $0.2$: $A - 0.2I = \begin{bmatrix} 0.1 & 0.1\\ 0.2 & 0.2\end{bmatrix}$ gives $a_1 + a_2 = 0$ and $\mathbf{v}_2 = (1, -1)$. These are precisely the vectors that elimination produced in Worked example 16.4, and the eigenvalue method found them without eliminating anything.

**Check against the motivating example in the course.** The course derives the method using $A = \begin{bmatrix} 1 & 3\\ 1 & -1\end{bmatrix}$ (with $\operatorname{tr} A = 0$, $\det A = -4$, so $\lambda^2 - 4 = 0$ and $\lambda = \pm2$) and finds normal modes $e^{2t}(3, 1)$ and $e^{-2t}(1, -1)$. Try it as a quick exercise: with $\lambda = 2$, $A - 2I = \begin{bmatrix} -1 & 3\\ 1 & -3\end{bmatrix}$ gives $a_1 = 3a_2$; with $\lambda = -2$, $A + 2I = \begin{bmatrix} 3 & 3\\ 1 & 1\end{bmatrix}$ gives $a_1 = -a_2$.

**Two more remarks.** The method is not restricted to $2 \times 2$: the derivation $(A - \lambda I)\mathbf{a} = \mathbf{0}$ and $\det(A - \lambda I) = 0$ is the same for $n \times n$ matrices, and if all $n$ eigenvalues are real and distinct the same formula gives the general solution; the course does not go beyond the $2 \times 2$ case and we do not either. Second, nothing in the theorem needs $\lambda$ to be nonzero: if $\lambda_2 = 0$, then $e^{0t}\mathbf{v}_2$ is a constant solution (Exercise 5).

## 16.8 Complex eigenvalues

### The problem

If the discriminant $(\operatorname{tr}A)^2 - 4\det A$ is negative, the eigenvalues are not real. Since $p_A$ has real coefficients, its complex roots come as a conjugate pair $\lambda = \alpha + i\beta$ and $\bar\lambda = \alpha - i\beta$ with $\beta \neq 0$ (using $\alpha, \beta$ for the real and imaginary parts to avoid a clash with the matrix entries $a, b$; the course writes $a + bi$). The method of Section 16.6 goes through formally with complex numbers: solve $(A - \lambda I)\mathbf{v} = \mathbf{0}$ for a vector $\mathbf{v}$ with complex entries, and obtain the *complex* solution $\mathbf{x}(t) = e^{\lambda t}\mathbf{v}$. (The computation $\mathbf{x}' = \lambda e^{\lambda t}\mathbf{v} = e^{\lambda t}A\mathbf{v} = A\mathbf{x}$ uses only the rules of algebra and the derivative of $e^{\lambda t}$, and Chapter 4 showed that those rules hold for complex $\lambda$.)

But the system was real to begin with, and we want real solutions: populations and positions are real numbers. The same idea as in Unit 2, taking real and imaginary parts, does it.

> **Theorem 16.3 (real and imaginary parts)**
>
> Let $A$ be a real matrix. If $\mathbf{x} = \mathbf{x}_1 + i\mathbf{x}_2$ is a complex solution of $\mathbf{x}' = A\mathbf{x}$, with $\mathbf{x}_1, \mathbf{x}_2$ real vector functions, then $\mathbf{x}_1$ and $\mathbf{x}_2$ are both real solutions.

**Proof.** The equation says $\mathbf{x}_1' + i\mathbf{x}_2' = A\mathbf{x}_1 + iA\mathbf{x}_2$. Since $A$ is real, $A\mathbf{x}_1$ and $A\mathbf{x}_2$ are real vectors. Equating real parts, $\mathbf{x}_1' = A\mathbf{x}_1$; equating imaginary parts, $\mathbf{x}_2' = A\mathbf{x}_2$. ∎

### Writing the real solutions out

Write the complex eigenvector as $\mathbf{v} = \mathbf{v}_1 + i\mathbf{v}_2$ with $\mathbf{v}_1, \mathbf{v}_2$ real vectors, and use Euler's formula $e^{i\beta t} = \cos\beta t + i\sin\beta t$:

$$
e^{(\alpha + i\beta)t}(\mathbf{v}_1 + i\mathbf{v}_2) = e^{\alpha t}(\cos\beta t + i\sin\beta t)(\mathbf{v}_1 + i\mathbf{v}_2).
$$

Multiply out and separate real from imaginary parts:

$$
\mathbf{x}_1 = e^{\alpha t}\big(\mathbf{v}_1\cos\beta t - \mathbf{v}_2\sin\beta t\big), \qquad \mathbf{x}_2 = e^{\alpha t}\big(\mathbf{v}_1\sin\beta t + \mathbf{v}_2\cos\beta t\big).
$$

The course tells you explicitly *not* to memorise these formulas: they are written down to show how the calculation looks in general, and in practice you redo the multiplication for each example. We follow that advice below.

**The two real solutions are independent.** At $t = 0$ they equal $\mathbf{v}_1$ and $\mathbf{v}_2$. Suppose these were dependent. If $\mathbf{v}_1 = \mathbf{0}$ then $\mathbf{v} = i\mathbf{v}_2$, so $\mathbf{v}_2$ is itself a real eigenvector (a nonzero multiple of an eigenvector) with $A\mathbf{v}_2 = \lambda\mathbf{v}_2$; the left side is real, so $\lambda$ would be real, a contradiction. If $\mathbf{v}_2 = k\mathbf{v}_1$ with $k$ real, then $\mathbf{v} = (1 + ik)\mathbf{v}_1$, and again $\mathbf{v}_1$ would be a real eigenvector for the nonreal $\lambda$, a contradiction. So $\mathbf{v}_1, \mathbf{v}_2$ are independent, and by the same uniqueness argument as in Theorem 16.2, every real solution is $c_1\mathbf{x}_1 + c_2\mathbf{x}_2$.

**The conjugate eigenvalue gives nothing new.** The conjugate eigenvalue $\bar\lambda$ has eigenvector $\bar{\mathbf{v}} = \mathbf{v}_1 - i\mathbf{v}_2$ (conjugate the equation $A\mathbf{v} = \lambda\mathbf{v}$; $A$ is real), and its complex solution is $\bar{\mathbf{x}} = \mathbf{x}_1 - i\mathbf{x}_2$, whose real and imaginary parts are $\mathbf{x}_1$ and $-\mathbf{x}_2$: the same two real solutions up to a sign. So one eigenvalue and one eigenvector suffice.

> **Worked example 16.8: a decaying spiral**
>
> Solve $\mathbf{u}' = A\mathbf{u}$ with $A = \begin{bmatrix} -1 & -4\\ 1 & -1\end{bmatrix}$ and $\mathbf{u}(0) = (2, 3)$.
>
> *Eigenvalues.* $\operatorname{tr}A = -2$, $\det A = 1 + 4 = 5$, so $p_A(\lambda) = \lambda^2 + 2\lambda + 5 = (\lambda + 1)^2 + 4$ with roots $\lambda = -1 \pm 2i$. Here $\alpha = -1$, $\beta = 2$.
>
> *Eigenvector for $\lambda = -1 + 2i$.* $A - \lambda I = \begin{bmatrix} -2i & -4\\ 1 & -2i\end{bmatrix}$. The equations are $-2i\,a_1 - 4a_2 = 0$ and $a_1 - 2i\,a_2 = 0$. Multiply the second by $-2i$: $-2i\,a_1 + 4i^2 a_2 = -2i\,a_1 - 4a_2 = 0$, the first one, so they are dependent as they should be. From the second, $a_1 = 2i\,a_2$; with $a_2 = 1$, $\mathbf{v} = (2i, 1) = \begin{bmatrix} 0\\ 1\end{bmatrix} + i\begin{bmatrix} 2\\ 0\end{bmatrix}$. So $\mathbf{v}_1 = (0, 1)$ and $\mathbf{v}_2 = (2, 0)$.
>
> *Complex solution, then real and imaginary parts.*
>
> $e^{(-1+2i)t}\mathbf{v} = e^{-t}(\cos 2t + i\sin 2t)\left(\begin{bmatrix} 0\\ 1\end{bmatrix} + i\begin{bmatrix} 2\\ 0\end{bmatrix}\right) = e^{-t}\begin{bmatrix} -2\sin 2t + 2i\cos 2t\\ \cos 2t + i\sin 2t\end{bmatrix}$.
>
> Real part: $\mathbf{x}_1 = e^{-t}(-2\sin 2t,\ \cos 2t)$. Imaginary part: $\mathbf{x}_2 = e^{-t}(2\cos 2t,\ \sin 2t)$. The general real solution is $\mathbf{u} = c_1\mathbf{x}_1 + c_2\mathbf{x}_2$.
>
> *Initial values.* $\mathbf{x}_1(0) = (0, 1)$ and $\mathbf{x}_2(0) = (2, 0)$, so we need $c_1(0, 1) + c_2(2, 0) = (2, 3)$: $c_2 = 1$ and $c_1 = 3$. Hence
>
> $\mathbf{u}(t) = e^{-t}\begin{bmatrix} 2\cos 2t - 6\sin 2t\\ 3\cos 2t + \sin 2t\end{bmatrix}$.
>
> *Check.* By the product rule $\mathbf{u}' = -\mathbf{u} + e^{-t}(-4\sin 2t - 12\cos 2t,\ -6\sin 2t + 2\cos 2t)$, so $\mathbf{u}'(0) = (-2, -3) + (-12, 2) = (-14, -1)$. And $A\mathbf{u}(0) = (-2 - 12,\ 2 - 3) = (-14, -1)$. Good.

What the solution does: the factor $e^{-t}$ shrinks it, and the cosines and sines rotate it with angular frequency $\beta = 2$ (one full turn every $2\pi/2 = \pi$ time units). A trajectory that shrinks while it rotates is a *spiral* into the origin. To see the direction of rotation, look at the velocity at $(1, 0)$: $A(1, 0) = (-1, 1)$, pointing up and to the left, so the rotation is counterclockwise. In the figure, the left panel shows the spiral in the plane and the right panel shows $x(t)$ and $y(t)$ separately: damped oscillations like those of Chapter 7, with a quarter-period offset between them. In general, the real part $\alpha$ of the eigenvalue decides growth ($\alpha > 0$) or decay ($\alpha < 0$), and the imaginary part $\beta$ the rotation rate. When $\alpha = 0$ the solutions are closed loops.

<!-- visual:f16-3 -->

Complex eigenvalues have no real eigenlines: the matrix $A$ turns every real vector, so no real solution stays on a line, and there are no real normal modes. What replaces them is the pair $\mathbf{x}_1, \mathbf{x}_2$.

## 16.9 Repeated eigenvalues

### The problem

If the discriminant is zero, $p_A(\lambda) = (\lambda - \lambda_1)^2$, and there is only one eigenvalue $\lambda_1$, real, with $\operatorname{tr}A = 2\lambda_1$ and $\det A = \lambda_1^2$. The method gives one solution $\mathbf{u}_1 = e^{\lambda_1 t}\mathbf{v}_1$. We need a second independent solution. There are two cases, depending on how many independent eigenvectors $\lambda_1$ has.

### The complete case

> **Proposition 16.4**
>
> If $p_A(\lambda) = (\lambda - \lambda_1)^2$ and $A$ has two independent eigenvectors for $\lambda_1$, then $A = \lambda_1 I$.

**Proof.** Both eigenvectors satisfy $(A - \lambda_1 I)\mathbf{v} = \mathbf{0}$. They form a basis, so any vector $\mathbf{w} = c_1\mathbf{v}_1 + c_2\mathbf{v}_2$ satisfies $(A - \lambda_1 I)\mathbf{w} = \mathbf{0}$ too. A matrix that sends every vector to $\mathbf{0}$ is the zero matrix, so $A = \lambda_1 I$. ∎

In this *complete* case every nonzero vector is an eigenvector, and the system is $x' = \lambda_1 x$, $y' = \lambda_1 y$, just two separate exponentials. The general solution is $e^{\lambda_1 t}(c_1, c_2)$. Any pair of independent vectors gives the same family. For example, for $A = \begin{bmatrix} 5 & 0\\ 0 & 5\end{bmatrix}$ the solutions are $e^{5t}(c_1, c_2)$: every trajectory is a straight ray from the origin. (The course remarks that for $3 \times 3$ and larger the situation is more complicated and does not discuss it.)

### The defective case

If $A \neq \lambda_1 I$, then by Proposition 16.4 the equation $(A - \lambda_1 I)\mathbf{v} = \mathbf{0}$ has only one independent solution $\mathbf{v}_1$ (every other solution is a multiple of it). The eigenvalue is called *defective* (the course's notes say "incomplete" and the lecture explains that "defective" is the term used in linear algebra courses). There is one normal mode $e^{\lambda_1 t}\mathbf{v}_1$ and we are one solution short.

From Unit 2: for a repeated root of an ODE, the second solution is $te^{rt}$. So one might try $t e^{\lambda_1 t}\mathbf{v}_1$. The course notes that this "doesn't quite work", and fixes it by adding a correction term.

> **Theorem 16.5 (defective eigenvalue)**
>
> Let $A$ be a real $2 \times 2$ matrix with a repeated eigenvalue $\lambda_1$ and $A \neq \lambda_1 I$. Let $\mathbf{v}_1$ be an eigenvector. Then there is a vector $\mathbf{w}$ with $(A - \lambda_1 I)\mathbf{w} = \mathbf{v}_1$, and for any such $\mathbf{w}$
>
> $\mathbf{u}_2(t) = e^{\lambda_1 t}\big(t\,\mathbf{v}_1 + \mathbf{w}\big)$
>
> is a solution of $\mathbf{u}' = A\mathbf{u}$, independent of $\mathbf{u}_1 = e^{\lambda_1 t}\mathbf{v}_1$. The general solution is $c_1\mathbf{u}_1 + c_2\mathbf{u}_2$.

**Proof.** *The solution check.* By the product rule, $\mathbf{u}_2' = \lambda_1 e^{\lambda_1 t}(t\mathbf{v}_1 + \mathbf{w}) + e^{\lambda_1 t}\mathbf{v}_1$. On the other side, $A\mathbf{u}_2 = e^{\lambda_1 t}(tA\mathbf{v}_1 + A\mathbf{w})$. Use $A\mathbf{v}_1 = \lambda_1\mathbf{v}_1$ and $A\mathbf{w} = \lambda_1\mathbf{w} + (A - \lambda_1 I)\mathbf{w} = \lambda_1\mathbf{w} + \mathbf{v}_1$:

$$
A\mathbf{u}_2 = e^{\lambda_1 t}\big(t\lambda_1\mathbf{v}_1 + \lambda_1\mathbf{w} + \mathbf{v}_1\big) = \lambda_1 e^{\lambda_1 t}(t\mathbf{v}_1 + \mathbf{w}) + e^{\lambda_1 t}\mathbf{v}_1 = \mathbf{u}_2' .
$$

*Existence of $\mathbf{w}$.* (The course states this as a fact; here is a proof.) First, for every $2 \times 2$ matrix, $A^2 - (\operatorname{tr}A)A + (\det A)I = 0$. To see this, multiply out: $A^2 = \begin{bmatrix} a^2 + bc & b(a + d)\\ c(a + d) & d^2 + bc\end{bmatrix}$ and $(a + d)A = \begin{bmatrix} a^2 + ad & b(a + d)\\ c(a + d) & ad + d^2\end{bmatrix}$, so $A^2 - (a + d)A = \begin{bmatrix} bc - ad & 0\\ 0 & bc - ad\end{bmatrix} = -(\det A)I$. For our matrix $\operatorname{tr}A = 2\lambda_1$ and $\det A = \lambda_1^2$, so the identity reads $A^2 - 2\lambda_1 A + \lambda_1^2 I = (A - \lambda_1 I)^2 = 0$. Since $A \neq \lambda_1 I$, there is a vector $\mathbf{z}$ with $\mathbf{y} = (A - \lambda_1 I)\mathbf{z} \neq \mathbf{0}$. Then $(A - \lambda_1 I)\mathbf{y} = (A - \lambda_1 I)^2\mathbf{z} = \mathbf{0}$, so $\mathbf{y}$ is an eigenvector. All eigenvectors are multiples of one another, so $\mathbf{v}_1 = k\mathbf{y}$ for some $k \neq 0$, and $\mathbf{w} = k\mathbf{z}$ satisfies $(A - \lambda_1 I)\mathbf{w} = \mathbf{v}_1$.

*Independence.* At $t = 0$ the two solutions are $\mathbf{v}_1$ and $\mathbf{w}$. If $\mathbf{w} = k\mathbf{v}_1$ then $(A - \lambda_1 I)\mathbf{w} = k(A - \lambda_1 I)\mathbf{v}_1 = \mathbf{0} \neq \mathbf{v}_1$, a contradiction. So $\mathbf{v}_1, \mathbf{w}$ are independent, and as in Theorem 16.2 uniqueness gives every solution as $c_1\mathbf{u}_1 + c_2\mathbf{u}_2$. ∎

The vector $\mathbf{w}$ is not unique: adding any multiple of $\mathbf{v}_1$ to it gives another valid choice (it only changes $c_1$). The course's tip: try setting one component of $\mathbf{w}$ to 0 and solve for the other; if that fails, set the other to 0. The course also lists this "defective matrix formula" on the final exam formula sheet, so it is meant to be used, not merely understood.

> **Worked example 16.9: a defective eigenvalue**
>
> Solve $\mathbf{u}' = A\mathbf{u}$ with $A = \begin{bmatrix} 3 & 1\\ -1 & 1\end{bmatrix}$ and $\mathbf{u}(0) = (1, 2)$.
>
> *Eigenvalues.* $\operatorname{tr}A = 4$, $\det A = 3 + 1 = 4$, so $p_A(\lambda) = \lambda^2 - 4\lambda + 4 = (\lambda - 2)^2$. A double root $\lambda_1 = 2$. Since $A \neq 2I$ we are in the defective case.
>
> *Eigenvector.* $A - 2I = \begin{bmatrix} 1 & 1\\ -1 & -1\end{bmatrix}$. Both equations say $a_1 + a_2 = 0$: dependent, as they should be. With $a_1 = 1$, $\mathbf{v}_1 = (1, -1)$.
>
> *The vector $\mathbf{w}$.* Solve $(A - 2I)\mathbf{w} = \mathbf{v}_1$: $w_1 + w_2 = 1$ and $-w_1 - w_2 = -1$ (the same equation, consistent). Setting $w_1 = 0$ gives $w_2 = 1$: $\mathbf{w} = (0, 1)$.
>
> *General solution.*
>
> $\mathbf{u}(t) = c_1 e^{2t}\begin{bmatrix} 1\\ -1\end{bmatrix} + c_2 e^{2t}\left(t\begin{bmatrix} 1\\ -1\end{bmatrix} + \begin{bmatrix} 0\\ 1\end{bmatrix}\right) = e^{2t}\begin{bmatrix} c_1 + c_2 t\\ -c_1 + c_2(1 - t)\end{bmatrix}$.
>
> *Initial values.* $\mathbf{u}(0) = c_1(1, -1) + c_2(0, 1) = (1, 2)$: $c_1 = 1$ and $-1 + c_2 = 2$, so $c_2 = 3$. Then
>
> $\mathbf{u}(t) = e^{2t}\begin{bmatrix} 1 + 3t\\ 2 - 3t\end{bmatrix}$.
>
> *Check.* $\mathbf{u}'(t) = 2e^{2t}(1 + 3t,\ 2 - 3t) + e^{2t}(3, -3) = e^{2t}(5 + 6t,\ 1 - 6t)$. And $A\mathbf{u} = e^{2t}(3(1 + 3t) + (2 - 3t),\ -(1 + 3t) + (2 - 3t)) = e^{2t}(5 + 6t,\ 1 - 6t)$. Good.
>
> *Cross-check by elimination.* The first component satisfies $x'' - 4x' + 4x = 0$ (trace $4$, determinant $4$), whose general solution from Chapter 7 is $e^{2t}(k_1 + k_2 t)$. Our $x = e^{2t}(1 + 3t)$ has this form.

The course adds a candid remark: some people, on meeting a defective matrix, abandon eigenvalues and solve by elimination. Both ways are legitimate. Look at the geometry in the figure: as $t \to \infty$ the term $te^{2t}\mathbf{v}_1$ dominates, so every solution not on the eigenline bends round until its direction of motion is parallel to the single eigenline spanned by $\mathbf{v}_1 = (1, -1)$ (it does not approach the line itself, only its direction; check the solution above: for large $t$, $(1 + 3t, 2 - 3t) \approx 3t(1, -1)$), and the same is true as $t \to -\infty$. There is only one eigenline, so the picture is a lopsided version of the distinct case.

<!-- visual:f16-4 -->

## 16.10 Initial value problems and the whole method at a glance

A system $\mathbf{u}' = A\mathbf{u}$ has two arbitrary constants, so it takes two initial conditions, $\mathbf{u}(0) = \mathbf{u}_0$, one for each unknown. This is the same count as for second-order equations in Unit 2, and it is how we recognise that the general solution is complete.

> **Key idea: solving the initial value problem**
>
> Let $\mathbf{u}_1(t), \mathbf{u}_2(t)$ be the two independent real solutions found by the method (normal modes in the distinct case, $\mathbf{x}_1, \mathbf{x}_2$ in the complex case, $\mathbf{u}_1, \mathbf{u}_2$ of Theorem 16.5 in the defective case, $e^{\lambda_1 t}(1, 0)$ and $e^{\lambda_1 t}(0, 1)$ in the complete case $A = \lambda_1 I$). Let $M = \begin{bmatrix} \mathbf{u}_1(0) & \mathbf{u}_2(0)\end{bmatrix}$ be the matrix whose columns are their initial values. The solution of $\mathbf{u}' = A\mathbf{u}$, $\mathbf{u}(0) = \mathbf{u}_0$ is $c_1\mathbf{u}_1 + c_2\mathbf{u}_2$, where $\begin{bmatrix} c_1\\ c_2\end{bmatrix} = M^{-1}\mathbf{u}_0$.

$M$ is invertible because $\mathbf{u}_1(0), \mathbf{u}_2(0)$ are independent (we proved this in each case). In the distinct real case $M = V = [\mathbf{v}_1\ \mathbf{v}_2]$ and the solution can be written compactly as

$$
\mathbf{u}(t) = V\begin{bmatrix} e^{\lambda_1 t} & 0\\ 0 & e^{\lambda_2 t}\end{bmatrix}V^{-1}\mathbf{u}_0 .
$$

To see this, read the formula from the right: $V^{-1}\mathbf{u}_0$ finds the coefficients $c_1, c_2$ of $\mathbf{u}_0$ in the eigenvector basis; the diagonal matrix multiplies each coefficient by its own exponential; and $V$ reassembles the vector. It is the machinery of Worked examples 16.3 and 16.7 in one line.

> **Worked example 16.10: the matrix formula at $t = 0.5$**
>
> For $A = \begin{bmatrix} 1 & 2\\ 3 & 2\end{bmatrix}$, $V = \begin{bmatrix} 2 & 1\\ 3 & -1\end{bmatrix}$, $V^{-1}\mathbf{u}_0 = (2, 3)$ for $\mathbf{u}_0 = (7, 3)$ (Worked example 16.3). Then $\mathbf{u}(0.5) = V\,(2e^{2},\ 3e^{-0.5}) = (2\cdot2e^2 + 3e^{-0.5},\ 3\cdot2e^2 - 3e^{-0.5}) \approx (31.38,\ 42.51)$, using $e^2 \approx 7.389$ and $e^{-0.5} \approx 0.6065$. This agrees with $\mathbf{u}(t) = (4e^{4t} + 3e^{-t},\ 6e^{4t} - 3e^{-t})$ at $t = 0.5$.

### The method at a glance

To solve $\mathbf{u}' = A\mathbf{u}$ for a $2 \times 2$ real matrix:

1. Compute $\operatorname{tr}A$ and $\det A$, and write $p_A(\lambda) = \lambda^2 - (\operatorname{tr}A)\lambda + \det A$.
2. Find its roots (the eigenvalues) and the discriminant $(\operatorname{tr}A)^2 - 4\det A$.
3. Distinct real: for each eigenvalue solve $(A - \lambda I)\mathbf{v} = \mathbf{0}$ and write $c_1 e^{\lambda_1 t}\mathbf{v}_1 + c_2 e^{\lambda_2 t}\mathbf{v}_2$.
4. Complex: find one eigenvector $\mathbf{v}$ for $\alpha + i\beta$, expand $e^{(\alpha + i\beta)t}\mathbf{v}$ and take real and imaginary parts.
5. Repeated: if $A = \lambda_1 I$ the solution is $e^{\lambda_1 t}(c_1, c_2)$; otherwise find $\mathbf{v}_1$ and $\mathbf{w}$ and write $e^{\lambda_1 t}\big(c_1\mathbf{v}_1 + c_2(t\mathbf{v}_1 + \mathbf{w})\big)$.
6. Fit $c_1, c_2$ to the initial vector.

<!-- visual:f16-5 -->

### Experiment: the eigen workbench

Enter any real matrix and an initial point. The workbench reports the trace, determinant, discriminant, which of the three cases you are in, the eigenvalues and eigenvectors, and draws the eigenlines and the solution through your point. Try the following: (a) start with $A = \begin{bmatrix} 1 & 2\\ 3 & 2\end{bmatrix}$ and move the initial point onto an eigenline, then off it; (b) enter $a = -1$, $b = -4$, $c = 1$, $d = -1$ to reproduce Worked example 16.8, and then slowly raise $a$ and $d$ together until the spiral turns outward; (c) find a matrix with a double eigenvalue by adjusting one entry until the discriminant reads zero, and see how the eigenlines merge into one.

<!-- visual:i16-2 -->

### Where the method stops

- The method as presented needs a constant matrix $A$. If the entries depend on $t$, eigenvalues do not give the solution.
- It solves the homogeneous system $\mathbf{u}' = A\mathbf{u}$. A forcing term is not treated in this chapter (the course handles the egg in a bath at a fixed temperature by working relative to that temperature, as we did).
- Nonlinear systems cannot be solved this way, although the next chapters use the linear case to understand them near equilibrium points.
- For $n \times n$ systems the distinct-real case works exactly as above. The complex and repeated cases need extra care for $n \geq 3$ (the course says explicitly that it will not discuss them).

## 16.11 Exercises

1. **(Computation)** (a) Write $x' = 2x - 3y$, $y' = 5x + y$ in the form $\mathbf{u}' = A\mathbf{u}$. (b) Compute $A(1, -2)$. (c) With $B = \begin{bmatrix} 0 & 1\\ 1 & 0\end{bmatrix}$ compute $AB$ and $BA$ and describe in words what multiplying by $B$ on the right and on the left does to $A$. (d) Find $\operatorname{tr}A$ and $\det A$.
2. **(Computation)** Solve $x' = 2x + y$, $y' = 3x + 4y$ by elimination (eliminate $y$), then find the solution with $x(0) = 2$, $y(0) = 2$.
3. **(Computation)** (a) Write the companion matrix of $x'' + 2x' + 10x = 0$, find its eigenvalues, and give an eigenvector for each in the form $(1, \lambda)$. (b) Write $x''' = 3x - x' + 2x''$ as a first-order system for $\mathbf{u} = (x, x', x'')$, give its matrix, and show that $e^{st}(1, s, s^2)$ is a solution exactly when $s^3 - 2s^2 + s - 3 = 0$.
4. **(Computation)** Solve $\mathbf{u}' = \begin{bmatrix} 4 & 1\\ 2 & 3\end{bmatrix}\mathbf{u}$ with $\mathbf{u}(0) = (3, 0)$. List the eigenvalues, eigenvectors and normal modes.
5. **(Concept)** Let $A = \begin{bmatrix} 1 & 2\\ 2 & 4\end{bmatrix}$. (a) Find the eigenvalues and eigenvectors. (b) Show that every point of the eigenline for the eigenvalue $0$ is a constant solution. (c) Write the general solution and describe what happens as $t \to \infty$ for $c_2 = 0$ and for $c_2 \neq 0$.
6. **(Computation)** Solve $\mathbf{u}' = \begin{bmatrix} 2 & -5\\ 1 & 0\end{bmatrix}\mathbf{u}$. Give two real solutions $\mathbf{x}_1, \mathbf{x}_2$, the general solution, and the solution with $\mathbf{u}(0) = (3, 1)$.
7. **(Proof)** Let $A$ be a real matrix. (a) Show that if $A\mathbf{v} = \lambda\mathbf{v}$ then $A\bar{\mathbf{v}} = \bar\lambda\bar{\mathbf{v}}$. (b) Show that the solution $\bar{\mathbf{x}}$ obtained from $\bar\lambda, \bar{\mathbf{v}}$ is the complex conjugate of the solution $\mathbf{x} = \mathbf{x}_1 + i\mathbf{x}_2$, and so has real and imaginary parts $\mathbf{x}_1$ and $-\mathbf{x}_2$. (c) For $A = \begin{bmatrix} 0 & -3\\ 3 & 0\end{bmatrix}$ find the solution with $\mathbf{u}(0) = (1, 0)$, and describe its trajectory and period.
8. **(Computation)** Solve $\mathbf{u}' = \begin{bmatrix} 1 & -1\\ 1 & 3\end{bmatrix}\mathbf{u}$ with $\mathbf{u}(0) = (2, 1)$.
9. **(Proof)** Let $A = \begin{bmatrix} 3 & 1\\ -1 & 1\end{bmatrix}$ (Worked example 16.9). (a) Show that $\tilde{\mathbf{w}} = (1, 0)$ also satisfies $(A - 2I)\tilde{\mathbf{w}} = \mathbf{v}_1 = (1, -1)$. (b) In general, if $\mathbf{w}$ solves $(A - \lambda_1 I)\mathbf{w} = \mathbf{v}_1$, show that so does $\mathbf{w} + k\mathbf{v}_1$ for every number $k$, and that replacing $\mathbf{w}$ by $\mathbf{w} + k\mathbf{v}_1$ replaces $\mathbf{u}_2$ by $\mathbf{u}_2 + k\mathbf{u}_1$.
10. **(Concept)** For $A_k = \begin{bmatrix} 1 & 2\\ k & 4\end{bmatrix}$ find the trace, determinant and discriminant as functions of $k$. For which $k$ are the eigenvalues real and distinct, repeated, complex? For the repeated case say whether the eigenvalue is complete or defective. What is special about $k = 2$?
11. **(Application)** Tank A and tank B are connected. Per hour, a fraction $0.2$ of the material in A moves to B; a fraction $0.1$ of the material in B moves back to A; and a fraction $0.2$ of the material in B leaves the system. Let $x, y$ be the amounts (in kg) in A and B. (a) Write the system and its matrix. (b) Find the eigenvalues and eigenvectors. (c) Solve with $x(0) = 30$, $y(0) = 0$. (d) When does tank B hold the most material, and how much?
12. **(Application)** (Adapted from Lecture 24.) The egg model $T_1' = -aT_1 + aT_2$, $T_2' = aT_1 - (a + b)T_2$ with $a = 2$, $b = 3$ and $T_1(0) = 30$, $T_2(0) = 60$. (a) Solve it by elimination. (b) Solve it by the eigenvalue method and check that the normal modes agree. (c) At what time is $T_2 = T_1$? What is the ratio $T_2/T_1$ for large $t$?
13. **(Concept)** (a) Why does the elimination procedure of Section 16.2 (solve the first equation for $y$, then substitute) break down for $A = \begin{bmatrix} 2 & 0\\ 3 & 1\end{bmatrix}$? (b) Solve $x' = 2x$, $y' = 3x + y$ by eliminating $x$ instead. (c) Check your answer against the eigenvalue method.
14. **(Application)** Romeo and Juliet: $R' = \tfrac14R + J$, $J' = -\tfrac{17}{16}R + \tfrac34J$ with $R(0) = 1$, $J(0) = 0$. (a) Find the eigenvalues. (b) Find the real solution. (c) At what time does Romeo's love $R$ first become zero? Describe the long-term behaviour.
15. **(Computation)** Consider $A = \begin{bmatrix} 2 & 1\\ -1 & 4\end{bmatrix}$. (a) Eliminate $y$ to get a second-order equation for $x$. (b) Write the companion matrix $C$ of that equation. (c) Solve $\mathbf{u}' = C\mathbf{u}$. (d) Solve $\mathbf{u}' = A\mathbf{u}$ by the defective-eigenvalue method and compare the two first components.
16. **(Proof)** Let $A$ be a real $2 \times 2$ matrix with eigenvalues $\lambda_1, \lambda_2$ (counted with multiplicity, possibly complex). (a) Show that $\lambda_1 + \lambda_2 = \operatorname{tr}A$ and $\lambda_1\lambda_2 = \det A$. (b) Show that if $\det A < 0$ the eigenvalues are real, distinct, and of opposite signs. (c) Find the eigenvalues of a matrix with trace $-1$ and determinant $-6$.
17. **(Concept)** True or false, with a reason. (a) If $\lambda$ is an eigenvalue of $A$ then $e^{\lambda t}\mathbf{v}$ is a solution for every nonzero vector $\mathbf{v}$. (b) If $A$ has eigenvalue $0$ then $\det A = 0$. (c) A real $2 \times 2$ matrix can have exactly one non-real eigenvalue. (d) If $\lambda_1$ is a defective eigenvalue of $A$, then $A$ has a second normal mode independent of $e^{\lambda_1 t}\mathbf{v}_1$.
18. **(Proof)** (a) Let $\mathbf{u}_1, \mathbf{u}_2$ be solutions of $\mathbf{u}' = A\mathbf{u}$ and suppose $\mathbf{u}_1(t_0), \mathbf{u}_2(t_0)$ are independent for some time $t_0$. Show that every solution is $c_1\mathbf{u}_1 + c_2\mathbf{u}_2$. (b) For the normal modes of Worked example 16.7 compute $\det\begin{bmatrix} \mathbf{u}_1(t) & \mathbf{u}_2(t)\end{bmatrix}$ and confirm it is never zero.

### Solutions

> **Solution 16.1**
>
> (a) $\begin{bmatrix} x'\\ y'\end{bmatrix} = \begin{bmatrix} 2 & -3\\ 5 & 1\end{bmatrix}\begin{bmatrix} x\\ y\end{bmatrix}$, so $A = \begin{bmatrix} 2 & -3\\ 5 & 1\end{bmatrix}$.
>
> (b) $A(1, -2) = (2\cdot1 + (-3)(-2),\ 5\cdot1 + 1\cdot(-2)) = (8, 3)$.
>
> (c) The columns of $AB$ are $A$ times the columns of $B$: $A(0, 1) = (-3, 1)$ and $A(1, 0) = (2, 5)$, so $AB = \begin{bmatrix} -3 & 2\\ 1 & 5\end{bmatrix}$. This is $A$ with its columns swapped. For $BA$, the rows of $BA$ are the rows of $A$ in swapped order: $BA = \begin{bmatrix} 5 & 1\\ 2 & -3\end{bmatrix}$. They differ, so $AB \neq BA$.
>
> (d) $\operatorname{tr}A = 2 + 1 = 3$ and $\det A = 2\cdot1 - (-3)(5) = 17$.

> **Solution 16.2**
>
> From the first equation $y = x' - 2x$, so $y' = x'' - 2x'$. The second equation gives $x'' - 2x' = 3x + 4(x' - 2x) = -5x + 4x'$, so $x'' - 6x' + 5x = 0$. (This agrees with the formula: trace $6$, determinant $8 - 3 = 5$.) The roots of $s^2 - 6s + 5 = (s - 1)(s - 5)$ are $1$ and $5$, so $x = c_1 e^{t} + c_2 e^{5t}$. Then $y = x' - 2x = c_1(1 - 2)e^t + c_2(5 - 2)e^{5t} = -c_1 e^t + 3c_2 e^{5t}$.
>
> Initial values: $c_1 + c_2 = 2$ and $-c_1 + 3c_2 = 2$. Adding, $4c_2 = 4$, so $c_2 = 1$, $c_1 = 1$. The solution is $x = e^t + e^{5t}$, $y = -e^t + 3e^{5t}$.
>
> Check: $x'(0) = 1 + 5 = 6$ and $2x(0) + y(0) = 4 + 2 = 6$; $y'(0) = -1 + 15 = 14$ and $3x(0) + 4y(0) = 6 + 8 = 14$.

> **Solution 16.3**
>
> (a) Here $b = 2$, $k = 10$, so $C = \begin{bmatrix} 0 & 1\\ -10 & -2\end{bmatrix}$ with trace $-2$ and determinant $10$. Then $p(\lambda) = \lambda^2 + 2\lambda + 10 = (\lambda + 1)^2 + 9$ with roots $\lambda = -1 \pm 3i$, the same as the characteristic roots of the ODE. Eigenvectors: $(1, \lambda)$, that is, $(1, -1 + 3i)$ and $(1, -1 - 3i)$. Check the first: $C(1, -1 + 3i) = (-1 + 3i,\ -10 - 2(-1 + 3i)) = (-1 + 3i,\ -8 - 6i)$, and $\lambda(1, \lambda) = (-1 + 3i,\ (-1 + 3i)^2) = (-1 + 3i,\ 1 - 6i - 9) = (-1 + 3i,\ -8 - 6i)$. Equal.
>
> (b) With $u_1 = x$, $u_2 = x'$, $u_3 = x''$: $u_1' = u_2$, $u_2' = u_3$, $u_3' = 3u_1 - u_2 + 2u_3$. The matrix is $\begin{bmatrix} 0 & 1 & 0\\ 0 & 0 & 1\\ 3 & -1 & 2\end{bmatrix}$. For $\mathbf{u} = e^{st}(1, s, s^2)$, $\mathbf{u}' = se^{st}(1, s, s^2) = e^{st}(s, s^2, s^3)$, and the matrix times $(1, s, s^2)$ is $(s,\ s^2,\ 3 - s + 2s^2)$. The first two entries always agree; the third requires $s^3 = 3 - s + 2s^2$, that is $s^3 - 2s^2 + s - 3 = 0$.

> **Solution 16.4**
>
> $\operatorname{tr} = 7$, $\det = 12 - 2 = 10$, so $\lambda^2 - 7\lambda + 10 = (\lambda - 5)(\lambda - 2)$. 
>
> For $\lambda = 5$: $A - 5I = \begin{bmatrix} -1 & 1\\ 2 & -2\end{bmatrix}$, so $-a_1 + a_2 = 0$ and $\mathbf{v}_1 = (1, 1)$. For $\lambda = 2$: $A - 2I = \begin{bmatrix} 2 & 1\\ 2 & 1\end{bmatrix}$, so $2a_1 + a_2 = 0$ and $\mathbf{v}_2 = (1, -2)$. Normal modes: $e^{5t}(1, 1)$ and $e^{2t}(1, -2)$.
>
> General solution $c_1 e^{5t}(1, 1) + c_2 e^{2t}(1, -2)$. At $t = 0$: $c_1 + c_2 = 3$ and $c_1 - 2c_2 = 0$, so $c_1 = 2c_2$, $3c_2 = 3$, $c_2 = 1$, $c_1 = 2$. Therefore $\mathbf{u}(t) = (2e^{5t} + e^{2t},\ 2e^{5t} - 2e^{2t})$.
>
> Check: $\mathbf{u}'(0) = (10 + 2,\ 10 - 4) = (12, 6)$ and $A(3, 0) = (12, 6)$.

> **Solution 16.5**
>
> (a) $\operatorname{tr}A = 5$, $\det A = 4 - 4 = 0$. So $\lambda^2 - 5\lambda = \lambda(\lambda - 5)$ with eigenvalues $0$ and $5$. For $\lambda = 0$, $A\mathbf{a} = \mathbf{0}$ means $a_1 + 2a_2 = 0$ (and $2a_1 + 4a_2 = 0$ is the same), so $\mathbf{v}_1 = (2, -1)$. For $\lambda = 5$, $A - 5I = \begin{bmatrix} -4 & 2\\ 2 & -1\end{bmatrix}$ gives $2a_1 = a_2$ and $\mathbf{v}_2 = (1, 2)$.
>
> (b) A point $\mathbf{p} = s(2, -1)$ on the eigenline for $0$ has $A\mathbf{p} = s(2 - 2,\ 4 - 4) = \mathbf{0}$. So the constant function $\mathbf{u}(t) = \mathbf{p}$ has $\mathbf{u}' = \mathbf{0} = A\mathbf{u}$: every point on that line is an equilibrium.
>
> (c) $\mathbf{u} = c_1(2, -1) + c_2 e^{5t}(1, 2)$. If $c_2 = 0$ the solution stays at the constant point $c_1(2, -1)$. If $c_2 \neq 0$ the second term grows without bound, and the solution runs off to infinity in the direction $(1, 2)$ (if $c_2 > 0$) or $-(1, 2)$ (if $c_2 < 0$), along a half-line parallel to the second eigenline starting from the equilibrium $c_1(2, -1)$.

> **Solution 16.6**
>
> $\operatorname{tr} = 2$, $\det = 0 + 5 = 5$, so $\lambda^2 - 2\lambda + 5 = (\lambda - 1)^2 + 4$ and $\lambda = 1 \pm 2i$ ($\alpha = 1$, $\beta = 2$). For $\lambda = 1 + 2i$: $A - \lambda I = \begin{bmatrix} 1 - 2i & -5\\ 1 & -1 - 2i\end{bmatrix}$. The second row gives $a_1 = (1 + 2i)a_2$; with $a_2 = 1$, $\mathbf{v} = (1 + 2i, 1) = (1, 1) + i(2, 0)$. (Check the first row: $(1 - 2i)(1 + 2i) - 5 = 1 + 4 - 5 = 0$.)
>
> $e^{(1+2i)t}\mathbf{v} = e^t(\cos 2t + i\sin 2t)\big[(1, 1) + i(2, 0)\big]$. The real part is $\mathbf{x}_1 = e^t\big((1, 1)\cos 2t - (2, 0)\sin 2t\big) = e^t(\cos 2t - 2\sin 2t,\ \cos 2t)$. The imaginary part is $\mathbf{x}_2 = e^t\big((1, 1)\sin 2t + (2, 0)\cos 2t\big) = e^t(\sin 2t + 2\cos 2t,\ \sin 2t)$. General solution $c_1\mathbf{x}_1 + c_2\mathbf{x}_2$.
>
> Initial value: $\mathbf{x}_1(0) = (1, 1)$, $\mathbf{x}_2(0) = (2, 0)$, so $c_1(1, 1) + c_2(2, 0) = (3, 1)$ gives $c_1 = 1$, $c_2 = 1$. Then $\mathbf{u} = \mathbf{x}_1 + \mathbf{x}_2 = e^t(3\cos 2t - \sin 2t,\ \cos 2t + \sin 2t)$.
>
> Check: $\mathbf{u}(0) = (3, 1)$. The derivative of $e^t(3\cos 2t - \sin 2t)$ at $0$ is $3 - 2 = 1$, and that of $e^t(\cos 2t + \sin 2t)$ at $0$ is $1 + 2 = 3$, so $\mathbf{u}'(0) = (1, 3)$. And $A(3, 1) = (6 - 5,\ 3) = (1, 3)$.

> **Solution 16.7**
>
> (a) Take the complex conjugate of $A\mathbf{v} = \lambda\mathbf{v}$. Conjugation respects sums and products, and $\bar A = A$ because $A$ is real, so $A\bar{\mathbf{v}} = \bar\lambda\bar{\mathbf{v}}$.
>
> (b) $\bar{\mathbf{x}}(t) = e^{\bar\lambda t}\bar{\mathbf{v}}$. Since $\overline{e^{\lambda t}} = e^{\bar\lambda t}$ (the exponential of the conjugate exponent) and conjugation respects products, $e^{\bar\lambda t}\bar{\mathbf{v}} = \overline{e^{\lambda t}\mathbf{v}} = \overline{\mathbf{x}_1 + i\mathbf{x}_2} = \mathbf{x}_1 - i\mathbf{x}_2$, whose real part is $\mathbf{x}_1$ and imaginary part is $-\mathbf{x}_2$.
>
> (c) $\operatorname{tr} = 0$, $\det = 9$, so $\lambda^2 + 9 = 0$ and $\lambda = \pm3i$ ($\alpha = 0$, $\beta = 3$). For $\lambda = 3i$, $A - 3iI = \begin{bmatrix} -3i & -3\\ 3 & -3i\end{bmatrix}$; the second row gives $3a_1 = 3i\,a_2$, so $a_1 = ia_2$ and $\mathbf{v} = (i, 1) = (0, 1) + i(1, 0)$. Then $e^{3it}\mathbf{v} = (\cos 3t + i\sin 3t)(i, 1)$ has real part $\mathbf{x}_1 = (-\sin 3t,\ \cos 3t)$ and imaginary part $\mathbf{x}_2 = (\cos 3t,\ \sin 3t)$. With $\mathbf{u}(0) = (1, 0)$: $\mathbf{x}_1(0) = (0, 1)$ and $\mathbf{x}_2(0) = (1, 0)$, so $\mathbf{u} = \mathbf{x}_2 = (\cos 3t, \sin 3t)$. This traces the unit circle counterclockwise; one lap takes $2\pi/3 \approx 2.094$ time units. There is no growth or decay because $\alpha = 0$.

> **Solution 16.8**
>
> $\operatorname{tr} = 4$, $\det = 3 + 1 = 4$, $\lambda^2 - 4\lambda + 4 = (\lambda - 2)^2$. Since $A \neq 2I$ the eigenvalue is defective. $A - 2I = \begin{bmatrix} -1 & -1\\ 1 & 1\end{bmatrix}$ gives $a_1 + a_2 = 0$ and $\mathbf{v}_1 = (1, -1)$. Solve $(A - 2I)\mathbf{w} = \mathbf{v}_1$: $-w_1 - w_2 = 1$ (and $w_1 + w_2 = -1$, the same equation). Set $w_1 = 0$: $w_2 = -1$, so $\mathbf{w} = (0, -1)$.
>
> General solution: $\mathbf{u} = e^{2t}\big[c_1(1, -1) + c_2\big(t(1, -1) + (0, -1)\big)\big] = e^{2t}\big(c_1 + c_2 t,\ -c_1 - c_2 - c_2 t\big)$.
>
> At $t = 0$: $(c_1,\ -c_1 - c_2) = (2, 1)$, so $c_1 = 2$ and $-2 - c_2 = 1$, $c_2 = -3$. Hence $\mathbf{u}(t) = e^{2t}(2 - 3t,\ -2 + 3 + 3t) = e^{2t}(2 - 3t,\ 1 + 3t)$.
>
> Check: $\mathbf{u}' = e^{2t}\big(2(2 - 3t) - 3,\ 2(1 + 3t) + 3\big) = e^{2t}(1 - 6t,\ 5 + 6t)$, and $A\mathbf{u} = e^{2t}\big((2 - 3t) - (1 + 3t),\ (2 - 3t) + 3(1 + 3t)\big) = e^{2t}(1 - 6t,\ 5 + 6t)$.

> **Solution 16.9**
>
> (a) $(A - 2I)(1, 0) = \begin{bmatrix} 1 & 1\\ -1 & -1\end{bmatrix}\begin{bmatrix} 1\\ 0\end{bmatrix} = (1, -1) = \mathbf{v}_1$. Note $(1, 0) = (0, 1) + (1, -1)$, that is, $\tilde{\mathbf{w}} = \mathbf{w} + \mathbf{v}_1$.
>
> (b) $(A - \lambda_1 I)(\mathbf{w} + k\mathbf{v}_1) = (A - \lambda_1 I)\mathbf{w} + k(A - \lambda_1 I)\mathbf{v}_1 = \mathbf{v}_1 + \mathbf{0} = \mathbf{v}_1$. With the new $\mathbf{w}$, the second solution becomes $e^{\lambda_1 t}(t\mathbf{v}_1 + \mathbf{w} + k\mathbf{v}_1) = \mathbf{u}_2 + k\,e^{\lambda_1 t}\mathbf{v}_1 = \mathbf{u}_2 + k\mathbf{u}_1$. The set of all combinations $c_1\mathbf{u}_1 + c_2\mathbf{u}_2$ does not change; only the labels $c_1$ change (to $c_1 + kc_2$).

> **Solution 16.10**
>
> $\operatorname{tr}A_k = 5$, $\det A_k = 4 - 2k$, discriminant $25 - 4(4 - 2k) = 9 + 8k$. Real and distinct for $k > -9/8$; repeated for $k = -9/8$; complex for $k < -9/8$.
>
> For $k = -9/8$ the double eigenvalue is $\lambda = 5/2$ and $A - \tfrac52 I = \begin{bmatrix} -3/2 & 2\\ -9/8 & 3/2\end{bmatrix} \neq 0$, so $A \neq \tfrac52 I$ and the eigenvalue is defective. (Complete would need $A = \tfrac52 I$, impossible since the off-diagonal entry is $2 \neq 0$.) For $k < -9/8$ the eigenvalues are $\tfrac52 \pm \tfrac12 i\sqrt{-9 - 8k}$ with real part $\tfrac52 > 0$, so the solutions spiral outward.
>
> For $k = 2$: $\det = 0$, discriminant $25$, eigenvalues $0$ and $5$, so the system has a line of constant solutions (as in Exercise 5).

> **Solution 16.11**
>
> (a) Material in A: loses $0.2x$ to B, gains $0.1y$ from B. Material in B: gains $0.2x$, loses $0.1y$ to A and $0.2y$ out of the system. So $x' = -0.2x + 0.1y$, $y' = 0.2x - 0.3y$ with $A = \begin{bmatrix} -0.2 & 0.1\\ 0.2 & -0.3\end{bmatrix}$.
>
> (b) $\operatorname{tr} = -0.5$, $\det = 0.06 - 0.02 = 0.04$. $\lambda^2 + 0.5\lambda + 0.04 = 0$ has discriminant $0.25 - 0.16 = 0.09$ and roots $\lambda = (-0.5 \pm 0.3)/2 = -0.1,\ -0.4$. For $\lambda = -0.1$: $A + 0.1I = \begin{bmatrix} -0.1 & 0.1\\ 0.2 & -0.2\end{bmatrix}$, $\mathbf{v}_1 = (1, 1)$. For $\lambda = -0.4$: $A + 0.4I = \begin{bmatrix} 0.2 & 0.1\\ 0.2 & 0.1\end{bmatrix}$, $2a_1 + a_2 = 0$, $\mathbf{v}_2 = (1, -2)$.
>
> (c) $c_1 + c_2 = 30$, $c_1 - 2c_2 = 0$ gives $c_2 = 10$, $c_1 = 20$. So $x = 20e^{-0.1t} + 10e^{-0.4t}$ and $y = 20e^{-0.1t} - 20e^{-0.4t}$.
>
> (d) $y' = -2e^{-0.1t} + 8e^{-0.4t} = 0$ gives $e^{0.3t} = 4$, $t = \ln 4/0.3 \approx 4.62$ hours. Then $e^{-0.1t} = 4^{-1/3} \approx 0.6300$ and $e^{-0.4t} = 4^{-4/3} \approx 0.1575$, so $y \approx 20(0.6300 - 0.1575) \approx 9.45$ kg. (For $t$ less than this $y' > 0$, for larger $t$ it is negative, so this is a maximum.)

> **Solution 16.12**
>
> The system is $T_1' = -2T_1 + 2T_2$, $T_2' = 2T_1 - 5T_2$ with $A = \begin{bmatrix} -2 & 2\\ 2 & -5\end{bmatrix}$.
>
> (a) $T_2 = \tfrac12(T_1' + 2T_1)$, so $T_2' = \tfrac12(T_1'' + 2T_1') = 2T_1 - \tfrac52(T_1' + 2T_1)$. Multiply by 2: $T_1'' + 2T_1' = 4T_1 - 5T_1' - 10T_1$, so $T_1'' + 7T_1' + 6T_1 = 0$, roots $-1, -6$: $T_1 = c_1e^{-t} + c_2e^{-6t}$. Then $T_2 = \tfrac12\big[c_1(-1 + 2)e^{-t} + c_2(-6 + 2)e^{-6t}\big] = \tfrac12c_1e^{-t} - 2c_2e^{-6t}$. Initial values: $c_1 + c_2 = 30$, $\tfrac12c_1 - 2c_2 = 60$. Substituting $c_1 = 30 - c_2$: $15 - \tfrac52c_2 = 60$, $c_2 = -18$, $c_1 = 48$. So $T_1 = 48e^{-t} - 18e^{-6t}$ and $T_2 = 24e^{-t} + 36e^{-6t}$.
>
> (b) $\operatorname{tr} = -7$, $\det = 10 - 4 = 6$: $\lambda^2 + 7\lambda + 6 = (\lambda + 1)(\lambda + 6)$. $\lambda = -1$: $A + I = \begin{bmatrix} -1 & 2\\ 2 & -4\end{bmatrix}$, $\mathbf{v}_1 = (2, 1)$. $\lambda = -6$: $A + 6I = \begin{bmatrix} 4 & 2\\ 2 & 1\end{bmatrix}$, $\mathbf{v}_2 = (1, -2)$. In (a) the mode for $e^{-t}$ is $(c_1, \tfrac12c_1) \propto (2, 1)$ and for $e^{-6t}$ is $(c_2, -2c_2) \propto (1, -2)$. They agree.
>
> (c) $T_2 = T_1$: $24e^{-t} + 36e^{-6t} = 48e^{-t} - 18e^{-6t}$, so $54e^{-6t} = 24e^{-t}$, $e^{-5t} = 4/9$, $t = \tfrac15\ln\tfrac94 \approx 0.162$. For large $t$ the slow mode dominates and $T_2/T_1 \to 24/48 = \tfrac12$: the white ends up half as hot as the yolk.

> **Solution 16.13**
>
> (a) The procedure obtains $y$ from $y = (x' - ax)/b$, dividing by $b$. Here $b = 0$ (the first equation $x' = 2x$ contains no $y$), so the division is impossible: the first equation does not determine $y$, and $y$ cannot be recovered from $x$. The second-order equation itself is still true ($x'' - 3x' + 2x = 0$ holds, since $x' = 2x$ gives $x'' = 2x' = 4x$ and $4x - 6x + 2x = 0$), but it is not useful: it allows $e^{t}$ in $x$, which the first equation forbids, and it says nothing about $y$.
>
> (b) The second equation gives $x = (y' - y)/3$, so $x' = (y'' - y')/3$. The first equation $x' = 2x$ becomes $(y'' - y')/3 = 2(y' - y)/3$, so $y'' - y' = 2y' - 2y$, i.e. $y'' - 3y' + 2y = 0$, roots $1, 2$: $y = k_1 e^{t} + k_2 e^{2t}$. Then $x = (y' - y)/3 = \tfrac13\big[k_1(1 - 1)e^t + k_2(2 - 1)e^{2t}\big] = \tfrac13 k_2 e^{2t}$. Renaming $k_2 = 3c_1$ and $k_1 = c_2$: $x = c_1e^{2t}$, $y = 3c_1e^{2t} + c_2e^{t}$.
>
> (c) $\operatorname{tr} = 3$, $\det = 2$, eigenvalues $2, 1$. $A - 2I = \begin{bmatrix} 0 & 0\\ 3 & -1\end{bmatrix}$ gives $3a_1 = a_2$, $\mathbf{v} = (1, 3)$. $A - I = \begin{bmatrix} 1 & 0\\ 3 & 0\end{bmatrix}$ gives $a_1 = 0$, $\mathbf{v} = (0, 1)$. The general solution $c_1e^{2t}(1, 3) + c_2e^{t}(0, 1) = (c_1e^{2t},\ 3c_1e^{2t} + c_2e^t)$ matches (b). (This is why you must be flexible about which variable to eliminate; the eigenvalue method has no such problem.)

> **Solution 16.14**
>
> (a) $\operatorname{tr} = \tfrac14 + \tfrac34 = 1$, $\det = \tfrac14\cdot\tfrac34 + \tfrac{17}{16} = \tfrac{3}{16} + \tfrac{17}{16} = \tfrac54$. $\lambda^2 - \lambda + \tfrac54 = (\lambda - \tfrac12)^2 + 1$, so $\lambda = \tfrac12 \pm i$ ($\alpha = \tfrac12$, $\beta = 1$).
>
> (b) For $\lambda = \tfrac12 + i$: $A - \lambda I = \begin{bmatrix} -\tfrac14 - i & 1\\ -\tfrac{17}{16} & \tfrac14 - i\end{bmatrix}$. The first row gives $a_2 = (\tfrac14 + i)a_1$. (Check with the second: $-\tfrac{17}{16} + (\tfrac14 - i)(\tfrac14 + i) = -\tfrac{17}{16} + \tfrac1{16} + 1 = 0$.) With $a_1 = 1$: $\mathbf{v} = (1, \tfrac14 + i) = (1, \tfrac14) + i(0, 1)$. So $\mathbf{x}_1 = e^{t/2}\big((1, \tfrac14)\cos t - (0, 1)\sin t\big) = e^{t/2}(\cos t,\ \tfrac14\cos t - \sin t)$ and $\mathbf{x}_2 = e^{t/2}\big((1, \tfrac14)\sin t + (0, 1)\cos t\big) = e^{t/2}(\sin t,\ \tfrac14\sin t + \cos t)$. Initial value: $\mathbf{x}_1(0) = (1, \tfrac14)$, $\mathbf{x}_2(0) = (0, 1)$; $c_1(1, \tfrac14) + c_2(0, 1) = (1, 0)$ gives $c_1 = 1$, $c_2 = -\tfrac14$. Therefore
>
> $R = e^{t/2}\big(\cos t - \tfrac14\sin t\big)$ and $J = e^{t/2}\big(\tfrac14\cos t - \sin t - \tfrac1{16}\sin t - \tfrac14\cos t\big) = -\tfrac{17}{16}e^{t/2}\sin t$.
>
> Check: $R' = e^{t/2}\big(\tfrac12\cos t - \tfrac18\sin t - \sin t - \tfrac14\cos t\big) = e^{t/2}\big(\tfrac14\cos t - \tfrac98\sin t\big)$ and $\tfrac14R + J = e^{t/2}\big(\tfrac14\cos t - \tfrac1{16}\sin t - \tfrac{17}{16}\sin t\big) = e^{t/2}\big(\tfrac14\cos t - \tfrac98\sin t\big)$. Equal.
>
> (c) $R = 0$ when $\cos t = \tfrac14\sin t$, i.e. $\tan t = 4$, so the first time is $t = \arctan 4 \approx 1.326$. After that $R$ and $J$ keep oscillating with period $2\pi$ while the factor $e^{t/2}$ makes the amplitude grow without bound: each lover's feelings swing between love and rejection with ever larger swings. (Mathematics only; the model is a joke.)

> **Solution 16.15**
>
> (a) $x' = 2x + y$ gives $y = x' - 2x$ and $y' = x'' - 2x'$. The second equation $y' = -x + 4y$ gives $x'' - 2x' = -x + 4x' - 8x$, so $x'' - 6x' + 9x = 0$.
>
> (b) $C = \begin{bmatrix} 0 & 1\\ -9 & 6\end{bmatrix}$ (trace $6$, determinant $9$, like $A$).
>
> (c) $\lambda^2 - 6\lambda + 9 = (\lambda - 3)^2$. $C - 3I = \begin{bmatrix} -3 & 1\\ -9 & 3\end{bmatrix}$ is not zero, so defective; $-3a_1 + a_2 = 0$ gives $\mathbf{v}_1 = (1, 3)$. Solve $(C - 3I)\mathbf{w} = \mathbf{v}_1$: $-3w_1 + w_2 = 1$ (and $-9w_1 + 3w_2 = 3$, the same). Take $w_1 = 0$: $\mathbf{w} = (0, 1)$. $\mathbf{u} = e^{3t}\big[c_1(1, 3) + c_2(t, 1 + 3t)\big]$. The first component is $e^{3t}(c_1 + c_2t)$.
>
> (d) $A - 3I = \begin{bmatrix} -1 & 1\\ -1 & 1\end{bmatrix} \neq 0$: defective. $\mathbf{v}_1 = (1, 1)$. $(A - 3I)\mathbf{w} = \mathbf{v}_1$ gives $-w_1 + w_2 = 1$; $\mathbf{w} = (0, 1)$. $\mathbf{u} = e^{3t}\big[c_1(1, 1) + c_2(t, 1 + t)\big]$. The first component is $e^{3t}(c_1 + c_2t)$: the same as for $C$, as it must be since both come from the same second-order equation. The second components differ because they are different quantities: $y$ for $A$ and $x'$ for $C$. Check: from (c), $x' = e^{3t}\big(3(c_1 + c_2t) + c_2\big) = e^{3t}\big(3c_1 + c_2(1 + 3t)\big)$, which is the second component in (c); and from (d), $y = x' - 2x = e^{3t}\big(c_1 + c_2(1 + t)\big)$, the second component in (d).

> **Solution 16.16**
>
> (a) $p_A(\lambda) = \lambda^2 - (\operatorname{tr}A)\lambda + \det A$ has leading coefficient $1$ and roots $\lambda_1, \lambda_2$, so by the factor theorem (over the complex numbers) $p_A(\lambda) = (\lambda - \lambda_1)(\lambda - \lambda_2) = \lambda^2 - (\lambda_1 + \lambda_2)\lambda + \lambda_1\lambda_2$. Comparing coefficients with $\lambda^2 - (\operatorname{tr}A)\lambda + \det A$ gives both statements.
>
> (b) The discriminant is $(\operatorname{tr}A)^2 - 4\det A$. If $\det A < 0$ this is positive (a square minus a negative number), so the roots are real and distinct. Their product is $\det A < 0$, so one is positive and the other negative.
>
> (c) $\lambda^2 + \lambda - 6 = (\lambda + 3)(\lambda - 2)$: eigenvalues $-3$ and $2$ (opposite signs, as (b) predicts).

> **Solution 16.17**
>
> (a) False. Only eigenvectors work: $\mathbf{u} = e^{\lambda t}\mathbf{v}$ has $\mathbf{u}' = \lambda\mathbf{u}$ and needs $A\mathbf{v} = \lambda\mathbf{v}$. For $A = \begin{bmatrix} 1 & 2\\ 3 & 2\end{bmatrix}$ and $\lambda = 4$, $\mathbf{v} = (1, 0)$ fails since $A\mathbf{v} = (1, 3) \neq 4(1, 0)$.
>
> (b) True. If $A\mathbf{v} = \mathbf{0}$ with $\mathbf{v} \neq \mathbf{0}$ then by Theorem 16.1 $\det A = 0$. (Alternatively $\det A = \lambda_1\lambda_2 = 0$.)
>
> (c) False. Non-real roots of a real quadratic come in conjugate pairs, so there are zero or two of them.
>
> (d) False. A defective eigenvalue has, by definition, only one independent eigenvector, so only one normal mode. The second solution $e^{\lambda_1 t}(t\mathbf{v}_1 + \mathbf{w})$ is not of the form $e^{\mu t}\mathbf{c}$ with $\mathbf{c}$ constant.

> **Solution 16.18**
>
> (a) Because $\mathbf{u}_1(t_0), \mathbf{u}_2(t_0)$ are independent they form a basis, so any solution $\mathbf{w}$ has $\mathbf{w}(t_0) = c_1\mathbf{u}_1(t_0) + c_2\mathbf{u}_2(t_0)$ for some $c_1, c_2$. Both $\mathbf{w}$ and $c_1\mathbf{u}_1 + c_2\mathbf{u}_2$ solve the system and agree at $t_0$, so by uniqueness of solutions to initial value problems they are equal for all $t$.
>
> (b) $\mathbf{u}_1 = e^{4t}(2, 3)$, $\mathbf{u}_2 = e^{-t}(1, -1)$. The determinant is $\det\begin{bmatrix} 2e^{4t} & e^{-t}\\ 3e^{4t} & -e^{-t}\end{bmatrix} = -2e^{3t} - 3e^{3t} = -5e^{3t}$. This equals $\det V\cdot e^{(\lambda_1 + \lambda_2)t}$, and it is never zero because an exponential is never zero. At $t = 1$ it is $-5e^3 \approx -100.4$. So the two normal modes are independent at every time, and by (a) one such time is enough to conclude that they generate every solution.

## 16.12 Summary

A two-by-two first-order linear system $x' = ax + by$, $y' = cx + dy$ describes two quantities whose rates depend on each other. In matrix form it is $\mathbf{u}' = A\mathbf{u}$ with $\mathbf{u} = (x, y)$ and $A = \begin{bmatrix} a & b\\ c & d\end{bmatrix}$. Elimination reduces it to the single equation $x'' - (\operatorname{tr}A)x' + (\det A)x = 0$, solvable by Unit 2, provided you recover the other unknown from the first (so the two constants are shared). Anti-elimination goes the other way: $y = x'$ turns $x'' + bx' + kx = 0$ into a system with the companion matrix $\begin{bmatrix} 0 & 1\\ -k & -b\end{bmatrix}$, whose characteristic polynomial is the ODE's. Eliminating and then anti-eliminating does not in general return the original system, but it preserves the trace, the determinant and hence the eigenvalues.

The eigenvalue method looks for solutions $e^{\lambda t}\mathbf{v}$. Substituting gives $A\mathbf{v} = \lambda\mathbf{v}$, which has a nonzero solution exactly when $\det(A - \lambda I) = 0$, i.e. $\lambda^2 - (\operatorname{tr}A)\lambda + \det A = 0$. The three cases:

- Distinct real eigenvalues: two normal modes $e^{\lambda_i t}\mathbf{v}_i$; general solution $c_1e^{\lambda_1 t}\mathbf{v}_1 + c_2e^{\lambda_2 t}\mathbf{v}_2$. The eigenvectors are independent because $\lambda_1 \neq \lambda_2$.
- Complex eigenvalues $\alpha \pm i\beta$: take real and imaginary parts of $e^{(\alpha + i\beta)t}\mathbf{v}$ (Theorem 16.3); the real solutions have $e^{\alpha t}$ times rotation at rate $\beta$.
- Repeated eigenvalue $\lambda_1$: if $A = \lambda_1 I$, $e^{\lambda_1 t}(c_1, c_2)$; otherwise (defective) one eigenvector $\mathbf{v}_1$ and a vector $\mathbf{w}$ with $(A - \lambda_1 I)\mathbf{w} = \mathbf{v}_1$ give $e^{\lambda_1 t}\big(c_1\mathbf{v}_1 + c_2(t\mathbf{v}_1 + \mathbf{w})\big)$.

Initial values are fitted by solving a $2 \times 2$ linear system for $c_1, c_2$, which is always possible because the two solutions have independent values at $t = 0$. The next chapter uses the trace and determinant of $A$ to classify and draw all these solutions in the phase plane.

## Sources

Course: MIT OpenCourseWare 18.03SC Differential Equations, Fall 2011 (Arthur Mattuck, Haynes Miller and the 18.03SC team), https://ocw.mit.edu/courses/18-03sc-differential-equations-fall-2011/.

- Session 32 (linear systems, elimination, matrix notation, companion matrix): the unit introduction; the notes First Order Linear Systems, Describing a First Order System Using Matrix Notation, Review of Vectors and Matrices and The Companion Matrix; the quiz Elimination Followed by Anti-elimination; the Matrix Notation exercise; the Linear Phase Portraits: Matrix Entry and Companion Matrix applet notes; Practice Problems 32; Problem Set 8 Part I Problems 1 to 4 and Part II Problem 1 (session 32).
- Session 33 (eigenvalues and normal modes): the introduction; Vectors and Matrices: Homogeneous Systems; Motivation and Derivation: Worked Example; General Case: Eigenvalues and Eigenvectors; Worked Example: Distinct Real Roots; Complex Eigenvalues; Repeated Eigenvalues; the Matrix/Vector applet notes; Problem Set 8 Part I Problems 1 to 4 and Part II Problem 1 (session 33); and the final exam formula sheet entry for the defective matrix formula.
- Lectures 24 to 26 (transcripts, series labelled 2006 in the corpus): Lecture 24 for the egg model and the elimination discussion (supplementary), Lecture 25 for the introduction of matrix notation for systems, Lecture 26 for complete and defective eigenvalues.
- Original in this chapter: the numbers in Worked examples 16.1, 16.2, 16.6 to 16.10 and in all exercises, except where noted. The rabbit system and the Romeo and Juliet system (Sections 16.1, 16.4, 16.5, Exercise 14) and the companion example in Worked example 16.5 are the course's; Exercise 12 uses the parameters $a = 2$, $b = 3$ of Lecture 24 with different initial values; Exercises 4, 6 and 8 follow the style of Problem Set 8, Part I. Exercises 9, 15, 16 and 18, the proofs of Theorems 16.1 (for the $2 \times 2$ case), 16.2, 16.3 (independence of $\mathbf{x}_1, \mathbf{x}_2$), 16.5 (existence of $\mathbf{w}$ and independence), and the worked examples' sanity checks are the author's; the course states these facts without proof.
