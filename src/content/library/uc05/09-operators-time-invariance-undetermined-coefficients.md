## 9.1 A spring whose support keeps rising

Hang a mass from a spring, and attach the top of the spring to a support that is being winched upward at a steady speed. A crane lifting a load through a flexible cable, a lift car hanging from a springy rope, a tow rope pulling a sledge: all of them are driven not by a push that oscillates or decays, but by a push that *grows in proportion to time*. Chapter 8 gave us a formula for the response to an exponential input $Be^{at}$, and with complex numbers it covered sines and cosines too. It says nothing about an input like $5t$.

Here is the model. Let $x(t)$ be the height of the mass, measured upward from where it would hang at rest if the support never moved, and let $y(t) = vt$ be the height of the support, rising at speed $v$. The spring is stretched by $y - x$ beyond its resting stretch, so it pulls the mass upward with force $k(y - x)$. A dashpot (or simply air resistance) resists the motion of the mass with force $-bx'$. Newton's law $mx'' = k(y - x) - bx'$ becomes

$$
mx'' + bx' + kx = kvt .
$$

Take $m = 1$, $b = 2$, $k = 5$ and $v = 1$ (in consistent units, say kilograms, metres and seconds). The equation is

$$
x'' + 2x' + 5x = 5t .
$$

The input is a polynomial of degree 1, a *ramp*. What is the simplest function whose second derivative plus twice its first derivative plus five times itself is $5t$? Derivatives of polynomials are polynomials of lower degree, so a polynomial goes in and a polynomial comes out. That suggests trying a polynomial of the same degree, $x = At + B$, with numbers $A$ and $B$ still to be found. Then $x' = A$ and $x'' = 0$, and the left side is

$$
0 + 2A + 5(At + B) = 5At + (2A + 5B).
$$

For this to equal $5t$ for every $t$, the coefficients of $t$ must agree and the constant terms must agree: $5A = 5$ and $2A + 5B = 0$. So $A = 1$ and $B = -\tfrac25$, and

$$
x_p(t) = t - \tfrac25 .
$$

Check: $x_p' = 1$, $x_p'' = 0$, and $0 + 2(1) + 5(t - \tfrac25) = 2 + 5t - 2 = 5t$.

The answer has a clear physical meaning. The mass rises at exactly the speed of the support (the coefficient of $t$ is $v = 1$), but it trails $0.4$ metres below where it would hang if the support were still. Why $0.4$? A mass moving at constant velocity has no acceleration, so the forces on it must balance. The damper pulls down with force $bv = 2$, so the spring must be stretched an extra $bv/k = 2/5$ to pull up with force 2. The algebra found the force balance without being told about it.

That little calculation is the whole idea of the **method of undetermined coefficients**: guess the *form* of a particular solution, leave the coefficients as letters, substitute, and let the equation determine the letters. The course introduces it (18.03SC, Session 16) as an example of a strategy used throughout mathematics: make an intelligent guess at the form of the answer, plug it in, and solve for the unknowns. The coefficients are "undetermined" only for a moment.

This chapter does three things with that idea. First (Sections 9.2 and 9.3) it turns the guess into a theorem: when does a polynomial input have a polynomial response, of what degree, and what goes wrong when the obvious guess fails? Second (Sections 9.4 to 9.7) it develops the algebra of the operators $p(D)$ that Chapter 8 used as a notation: sums, products, the rules for exponentials, and why constant coefficients matter. Third (Sections 9.8 and 9.9) it uses that algebra to prove two facts used constantly in the rest of the course: *time invariance* (delay the input, and the response is delayed by the same amount) and the *generalized exponential response formula*, which Chapter 8 stated with a proof from outside the course.

## 9.2 Polynomial input: the basic theorem

### The real problem

Polynomials matter for more than ramps. Over a short enough time interval almost any smooth input looks like a polynomial: a straight line to first approximation, a parabola to second. The course's introduction to Session 16 makes this point: any function can be approximated in a suitable sense by polynomials, which makes them an important tool. So we want a dependable rule: for which equations $p(D)x = q(t)$ with $q$ a polynomial is there a polynomial solution, of what degree, and is it unique?

### Notation

As in Chapter 8, $D$ means "differentiate with respect to $t$", and for a polynomial

$$
p(s) = a_ms^m + a_{m-1}s^{m-1} + \cdots + a_1s + a_0
$$

with constant (real) coefficients and $a_m \neq 0$, the operator $p(D)$ sends a function $x(t)$ to

$$
p(D)x = a_mx^{(m)} + a_{m-1}x^{(m-1)} + \cdots + a_1x' + a_0x .
$$

The number $m$ is the order of the equation $p(D)x = q(t)$. The constant term is $a_0 = p(0)$: it is the coefficient of the *undifferentiated* $x$. This single number decides everything in the next two sections.

A **polynomial** in $t$ is a function $q(t) = b_nt^n + b_{n-1}t^{n-1} + \cdots + b_0$. If $b_n \neq 0$, the polynomial has **degree** $n$. (The zero function is a polynomial too, but it has no degree.) Notice that $q(0) = b_0$ and $q'(0) = b_1$: the low coefficients are the value and slope at $t = 0$.

### The theorem

> **Theorem 9.1 (undetermined coefficients).**
>
> If $p(0) \neq 0$ and $q(t)$ is a polynomial of degree $n$, then $p(D)x = q(t)$ has exactly one solution that is a polynomial, and that polynomial has degree $n$.

The course states this theorem and says the best way to see it is by examples (Session 16 notes, "Polynomial Input: The Method of Undetermined Coefficients"). We do the examples first and then give a complete proof, because the proof is short and explains *why* the method never gets stuck when $p(0) \neq 0$.

### The method, and a format for the work

To find the polynomial solution:

1. Write the trial solution $x_p = c_nt^n + \cdots + c_1t + c_0$, of the same degree as the input, with letters for the coefficients.
2. Write $x_p$, $x_p'$, $x_p''$, ... down to the highest derivative in the equation, one per line, each with the multiplier it gets in the equation written at the left.
3. Multiply each line by its multiplier and add, collecting like powers of $t$. The sum must equal $q(t)$.
4. Equate the coefficients of each power of $t$. Solve the resulting equations starting from the highest power.

The course recommends this tabular layout because it keeps the bookkeeping honest (Session 16 notes; Practice Problems 13 solutions describe the same table, filled in from the bottom up).

> **Worked example 9.1: a quadratic input**
>
> Find a particular solution of $x'' + 3x' + 2x = 4t^2 + 2$, then the solution with $x(0) = 0$, $x'(0) = 0$.
>
> The input has degree 2 and $p(0) = 2 \neq 0$, so try $x_p = At^2 + Bt + C$. The table (multiplier, then the line):
>
> $\times 2$: $\quad x_p = At^2 + Bt + C$
>
> $\times 3$: $\quad x_p' = 2At + B$
>
> $\times 1$: $\quad x_p'' = 2A$
>
> Adding the lines with their multipliers: $4t^2 + 2 = (2A)t^2 + (2B + 6A)t + (2C + 3B + 2A)$.
>
> Equating coefficients: $t^2$: $2A = 4$, so $A = 2$. $t^1$: $2B + 6A = 0$, so $B = -6$. $t^0$: $2C + 3B + 2A = 2$, so $2C - 18 + 4 = 2$ and $C = 8$. Hence $x_p = 2t^2 - 6t + 8$.
>
> Check: $x_p' = 4t - 6$ and $x_p'' = 4$, so $4 + 3(4t - 6) + 2(2t^2 - 6t + 8) = 4t^2 + (12 - 12)t + (4 - 18 + 16) = 4t^2 + 2$.
>
> The characteristic polynomial $s^2 + 3s + 2 = (s + 1)(s + 2)$ has roots $-1$ and $-2$, so the general solution is $x = c_1e^{-t} + c_2e^{-2t} + 2t^2 - 6t + 8$. The initial conditions give $c_1 + c_2 + 8 = 0$ and $-c_1 - 2c_2 - 6 = 0$. Adding them: $-c_2 + 2 = 0$, so $c_2 = 2$ and $c_1 = -10$. The solution is $x = -10e^{-t} + 2e^{-2t} + 2t^2 - 6t + 8$. Check: $x(0) = -10 + 2 + 8 = 0$ and $x'(0) = 10 - 4 - 6 = 0$.

Look at the system of coefficient equations in that example:

$$
\begin{aligned}
2A &= 4\\
6A + 2B &= 0\\
2A + 3B + 2C &= 2 .
\end{aligned}
$$

It is *triangular*: the first equation involves only $A$, the second only $A$ and $B$, the third all three. Each equation is solved by one division, and the divisor is always the same number, $2 = p(0)$. The course's notes call this "a triangular system", easy to solve, and the problem-solving video on undetermined coefficients compares the process to closing a zipper: start at the highest power and work down. The proof below shows the triangular shape is no accident.

### Proof of Theorem 9.1

Write $p(D) = a_mD^m + \cdots + a_1D + a_0$ with $a_0 = p(0) \neq 0$, and $q(t) = b_nt^n + \cdots + b_0$ with $b_n \neq 0$.

*Step 1: what $p(D)$ does to a polynomial.* Differentiation lowers the degree of a power by one: $Dt^k = kt^{k-1}$, and $D^jt^k = k(k-1)\cdots(k - j + 1)\,t^{k-j}$ for $j \le k$ (and $0$ for $j > k$). So if $h(t) = c_nt^n + \cdots + c_0$, then $p(D)h$ is again a polynomial of degree at most $n$. Let us find its coefficient of $t^k$. The term $a_jD^j$ turns $c_{k+j}t^{k+j}$ into a multiple of $t^k$, namely $a_j\,c_{k+j}\,\frac{(k+j)!}{k!}\,t^k$, and no other power of $h$ produces $t^k$ under $D^j$. Adding over $j$:

$$
\text{coefficient of } t^k \text{ in } p(D)h \;=\; a_0c_k + a_1(k+1)\,c_{k+1} + a_2(k+2)(k+1)\,c_{k+2} + \cdots ,
$$

where the sum stops when the index passes $n$ (there is no $c_{n+1}$). Check against Worked example 9.1: for $k = 1$, with $a_0 = 2$, $a_1 = 3$, $a_2 = 1$, this gives $2c_1 + 3\cdot 2\,c_2 = 2B + 6A$, as in the table.

*Step 2: solve from the top down.* We need the coefficient of $t^k$ to equal $b_k$ for $k = n, n-1, \ldots, 0$. For $k = n$ the formula has only its first term: $a_0c_n = b_n$, so $c_n = b_n/a_0$. For $k = n - 1$ it reads $a_0c_{n-1} + a_1n\,c_n = b_{n-1}$; since $c_n$ is already known, $c_{n-1} = (b_{n-1} - a_1nc_n)/a_0$. In general, when we reach $t^k$, all the coefficients $c_{k+1}, \ldots, c_n$ are known, and

$$
c_k = \frac{1}{a_0}\Bigl(b_k - a_1(k+1)\,c_{k+1} - a_2(k+2)(k+1)\,c_{k+2} - \cdots\Bigr).
$$

Every step divides by $a_0$, which is not zero, so every step succeeds and determines $c_k$ uniquely. The result is a polynomial $h$ with $p(D)h = q$. Its leading coefficient is $c_n = b_n/a_0 \neq 0$, so $h$ has degree exactly $n$.

*Step 3: no other polynomial solution.* Suppose $h_1$ and $h_2$ are polynomial solutions. Their difference $g = h_1 - h_2$ is a polynomial with $p(D)g = q - q = 0$ (this uses linearity, $p(D)(h_1 - h_2) = p(D)h_1 - p(D)h_2$, proved in Section 9.6). If $g$ were not the zero polynomial, it would have a degree $d$ and a leading coefficient $g_d \neq 0$. By Step 1 the coefficient of $t^d$ in $p(D)g$ is $a_0g_d$, which is not zero, so $p(D)g \neq 0$: a contradiction. Hence $g = 0$ and $h_1 = h_2$. $\blacksquare$

Step 3 proved something worth stating separately: *when $p(0) \neq 0$, the only polynomial that solves the homogeneous equation $p(D)x = 0$ is the zero polynomial.*

The proof used only arithmetic with the numbers $a_j$, $b_j$ and a division by $a_0$, so it holds word for word when the coefficients $a_j$ (and the coefficients of $q$) are complex numbers. Section 9.7 needs this version: shifting by a complex exponent produces an operator with complex coefficients. The same is true of Theorem 9.2.

### Every solution, and the one that is a polynomial

By the structure of solutions from Chapter 8 (re-proved in operator language in Section 9.5), every solution of $p(D)x = q$ is $x = x_p + x_h$, where $x_p$ is the polynomial solution and $x_h$ solves $p(D)x_h = 0$. Then $x$ is a polynomial exactly when $x_h = x - x_p$ is a polynomial, and by the remark just made that forces $x_h = 0$. So $x_p$ is *the* polynomial solution and all other solutions contain exponential or oscillating terms.

The course's Session 16 quiz makes exactly this point about a fourth-order equation with polynomial input and nonzero constant term: of the choices "no polynomial solutions", "exactly one", "many", "all solutions are polynomials", the correct one is "exactly one". The course's reasoning is that 0 is not a characteristic root, so every nonzero homogeneous solution is built from exponentials and sinusoids; Step 3 above reaches the same conclusion without solving the homogeneous equation at all.

### What the polynomial solution means

For the rising support of Section 9.1, every solution of $x'' + 2x' + 5x = 5t$ is

$$
x(t) = e^{-t}\bigl(c_1\cos 2t + c_2\sin 2t\bigr) + t - \tfrac25 ,
$$

since the characteristic roots of $s^2 + 2s + 5$ are $-1 \pm 2i$. Because both roots have negative real part, the homogeneous part dies away, and *every* solution approaches the straight line $t - \tfrac25$, whatever the initial state. The figure shows three of them. Starting from rest at height 0 ($x(0) = 0$, $x'(0) = 0$) the constants are $c_1 = \tfrac25$, $c_2 = -\tfrac{3}{10}$. Starting at height 1 at rest they are $c_1 = \tfrac75$, $c_2 = \tfrac15$. Starting at height $-1$ with upward velocity 1 they are $c_1 = -\tfrac35$, $c_2 = -\tfrac{3}{10}$.

<!-- visual:f9-1 -->

Notice in the figure that the three curves wobble at the pseudo-frequency 2 of the free oscillation while their wobbles shrink like $e^{-t}$, and by $t \approx 4$ they are indistinguishable from the dashed line. The polynomial solution is the **steady-state** response to the ramp in the sense of Chapter 8: the part of the motion that the input itself dictates. The thin line $y = t$ shows the support; the gap between it and the dashed line is the constant lag $bv/k = 0.4$.

> **Warning: "the polynomial solution is the long-term behaviour" needs stability**
>
> The polynomial solution exists whenever $p(0) \neq 0$, but other solutions approach it only if every characteristic root has negative real part. For $x'' - x = t$ the polynomial solution is $x_p = -t$, yet the homogeneous solutions $c_1e^{t} + c_2e^{-t}$ include $e^{t}$, which grows, so almost every solution runs away from $-t$.

## 9.3 What can go wrong: when $p(0) = 0$

### The failure

Try the obvious guess on

$$
x'' + 3x' = 6t + 1 .
$$

The input has degree 1, so try $x = At + B$: then $x' = A$, $x'' = 0$, and the left side is $3A$, a *constant*. No choice of $A$ and $B$ makes a constant equal $6t + 1$. The method of Section 9.2 has failed, and Theorem 9.1 told us it might: here $p(s) = s^2 + 3s$ and $p(0) = 0$.

The reason is visible in Step 1 of the proof. Every term of $p(D)$ is a derivative of order at least 1, and each derivative lowers degrees by at least one. So $p(D)$ applied to a polynomial of degree $n$ gives a polynomial of degree at most $n - 1$, which can never equal an input of degree $n$. The course's note "What Can Go Wrong" says it this way: if the homogeneous equation has polynomial solutions (here every constant solves $x'' + 3x' = 0$), then the polynomial solution of the inhomogeneous equation has *higher* degree than the input.

### The fix: bump the degree up

The course's prescription: bump all degrees up by the order of the lowest derivative that appears. Here the lowest derivative is $x'$, of order 1, so try a polynomial of degree 2, and leave out the constant term, since a constant contributes nothing to $x'' + 3x'$. Try $x = At^2 + Bt$:

$$
x' = 2At + B, \qquad x'' = 2A, \qquad x'' + 3x' = 6At + (2A + 3B).
$$

Equating with $6t + 1$: $6A = 6$, so $A = 1$, and $2A + 3B = 1$, so $B = -\tfrac13$. Hence $x_p = t^2 - \tfrac13t$. Check: $x_p' = 2t - \tfrac13$, $x_p'' = 2$, and $2 + 3(2t - \tfrac13) = 2 + 6t - 1 = 6t + 1$.

### Why the fix works: the substitution $u = D^kx$

Bumping the degree is not a trick to memorise. It follows from a substitution the course uses in its Problem Set 4 solutions: when $x$ itself is missing from the equation, give a name to the lowest derivative that does appear.

Suppose the lowest-order term in $p(D)$ is $a_kD^k$ with $a_k \neq 0$, so that

$$
p(D) = a_mD^m + \cdots + a_kD^k = r(D)\,D^k, \qquad r(s) = a_ms^{m-k} + \cdots + a_{k+1}s + a_k, \qquad r(0) = a_k \neq 0 .
$$

In terms of the characteristic polynomial, $p(s) = s^kr(s)$: the number 0 is a root of multiplicity exactly $k$. Put $u = D^kx = x^{(k)}$. Then $p(D)x = r(D)u$, and the equation becomes

$$
r(D)\,u = q(t),
$$

an equation for $u$ whose constant term $r(0)$ is *not* zero. By Theorem 9.1 it has exactly one polynomial solution $u_p$, of degree $n$. Now recover $x$ by integrating $u_p$ $k$ times. Each integration raises the degree by one, and we may choose every constant of integration to be zero (any choice gives *a* solution; zero is the simplest). The result is a polynomial $x_p$ of degree $n + k$ whose lowest power is $t^k$: it is $t^k$ times a polynomial of degree $n$. That is exactly the bumped-up trial solution.

> **Theorem 9.2 (polynomial input when 0 is a characteristic root).**
>
> Suppose $p(s) = s^kr(s)$ with $r(0) \neq 0$ (so 0 is a root of $p$ of multiplicity $k \ge 1$), and $q(t)$ is a polynomial of degree $n$. Then $p(D)x = q(t)$ has exactly one polynomial solution of the form $x_p = t^k(c_nt^n + \cdots + c_0)$, and $c_n \neq 0$. The polynomial solutions are exactly $x_p + d_{k-1}t^{k-1} + \cdots + d_1t + d_0$ for arbitrary constants $d_j$.

**Proof.** Existence was shown above. For the description of all polynomial solutions: a polynomial $g$ solves $p(D)g = 0$ exactly when $u = D^kg$ is a polynomial solving $r(D)u = 0$, and since $r(0) \neq 0$ the only such polynomial is $u = 0$ (Section 9.2). So $D^kg = 0$, which for a polynomial means $\deg g < k$ (or $g = 0$). Every polynomial of degree less than $k$ does satisfy $D^kg = 0$, hence $p(D)g = r(D)D^kg = 0$. Therefore the polynomial solutions of $p(D)x = q$ are $x_p$ plus an arbitrary polynomial of degree less than $k$. Exactly one of these has no terms of degree below $k$, namely $x_p$ itself. (The factorisation $p(D) = r(D)D^k$ used here is the multiplication rule of Section 9.6.) $\blacksquare$

This matches the course's second Session 16 quiz: for a fourth-order equation whose lowest derivative is $x''$, there are *many* polynomial solutions, because adding any $c_1t + c_0$ to one of them gives another; but not all solutions are polynomials, because $p$ also has nonzero roots, whose modes are exponentials or sinusoids. All solutions are polynomials only in the extreme case $p(D) = a_mD^m$, where the equation is $a_mx^{(m)} = q$ and can be solved by integrating $m$ times.

> **Worked example 9.2: bumping by two, and checking by substitution**
>
> Find a polynomial solution of $x''' + x'' = 12t^2$.
>
> The lowest derivative is $x''$, of order $k = 2$, and the input has degree $n = 2$. Bump by 2: try $x = At^4 + Bt^3 + Ct^2$ (degree $n + k = 4$, no terms of degree below 2). Then
>
> $x'' = 12At^2 + 6Bt + 2C$ and $x''' = 24At + 6B$,
>
> so $x''' + x'' = 12At^2 + (24A + 6B)t + (6B + 2C)$. Equating with $12t^2$: $12A = 12$, $24A + 6B = 0$, $6B + 2C = 0$. So $A = 1$, $B = -4$, $C = 12$, and $x_p = t^4 - 4t^3 + 12t^2$.
>
> The substitution route gives the same answer. With $u = x''$ the equation is $u' + u = 12t^2$, and here $r(0) = 1 \neq 0$. Try $u = \alpha t^2 + \beta t + \gamma$: $u' + u = \alpha t^2 + (2\alpha + \beta)t + (\beta + \gamma)$, so $\alpha = 12$, $\beta = -24$, $\gamma = 24$. Integrating $u = 12t^2 - 24t + 24$ twice with zero constants: $x' = 4t^3 - 12t^2 + 24t$, then $x = t^4 - 4t^3 + 12t^2$.
>
> Every polynomial solution is $t^4 - 4t^3 + 12t^2 + d_1t + d_0$: the general solution is $x = t^4 - 4t^3 + 12t^2 + d_0 + d_1t + d_2e^{-t}$, since $p(s) = s^2(s + 1)$.

### A link with the exponential response formula

A constant input is the exponential $Be^{0t}$, so the generalized exponential response formula of Chapter 8 (Theorem 8.8) also applies to it with $a = 0$. If 0 is a root of $p$ of multiplicity $k$, that formula gives

$$
x_p = \frac{B\,t^k}{p^{(k)}(0)} .
$$

Since $p(s) = s^kr(s)$, the $k$-th derivative at 0 is $p^{(k)}(0) = k!\,r(0) = k!\,a_k$ (Section 9.9 proves this identity in general). For $x'' + 3x' = 1$ this gives $x_p = t/p'(0) = t/3$, and indeed $D^2(t/3) + 3D(t/3) = 1$. The extra factor $t^k$ in the resonant case of the exponential formula and the bumped-up degree for polynomial input are the same phenomenon: the input contains a mode of the system.

### Try it yourself

The interactive below runs the method for any second-order operator $a_2D^2 + a_1D + a_0$ and any quadratic input. Start with the defaults, which are Worked example 9.1, and watch the triangular system and its solution. Then slide $a_0$ to zero: the trial solution changes shape (degree 3, no constant term), exactly as Theorem 9.2 predicts. Slide $a_1$ to zero as well and the bump becomes two. Also watch the stability readout: the graph of a solution from rest settles onto the polynomial only when both roots have negative real part.

<!-- visual:i9-1 -->

> **Key idea: undetermined coefficients for polynomial input**
>
> Let 0 be a root of $p$ of multiplicity $k$ ($k = 0$ means $p(0) \neq 0$). For a polynomial input of degree $n$, try $x_p = t^k \times$ (a polynomial of degree $n$ with unknown coefficients), substitute, and equate coefficients from the highest power down. The equations are triangular and always solvable. When $k = 0$ the polynomial solution is unique; when $k \ge 1$ any polynomial of degree less than $k$ may be added to it.

## 9.4 Operators

### The real problem

So far $p(D)$ has been a shorthand. But we have already used it as more than that: in the proof of Theorem 9.2 we wrote $p(D) = r(D)D^k$ and treated the right side as "first apply $D^k$, then apply $r(D)$". Is that legal? When may we factor an operator, multiply operators, or move one past another? Session 17 of the course answers these questions by treating operators as objects in their own right, with an algebra of their own. That algebra is what makes the remaining proofs of this chapter short.

### Operators are to functions as functions are to numbers

The course's notes open with this sentence, and it is the right picture. A function takes a number and returns a number. An **operator** takes a function and returns a function. Some examples:

- The **differentiation operator** $D$ sends $f(t)$ to $f'(t)$. For example $Dt^3 = 3t^2$, read "$D$ applied to $t^3$".
- The **identity operator** $I$ sends $f$ to $f$ itself. It does nothing, but it deserves a name: $If = f$.
- The **multiply-by-$h(t)$ operator** sends $f(t)$ to $h(t)f(t)$. When $h$ is a constant $c$ we simply write $c$ for it, so "$5$" as an operator means "multiply by 5".
- The **shift-by-$c$ operator** $T_c$ (for a number $c$) sends $f(t)$ to $f(t - c)$. Its effect on a graph is to slide it $c$ units to the *right*: whatever $f$ did at time $t$, $T_cf$ does at time $t + c$.

Operators can be added and multiplied by numbers, or by functions, in the obvious pointwise way. For instance $tD + 4I$ is the operator that sends $f(t)$ to $tf'(t) + 4f(t)$.

### Composition

The single most important thing one does with operators is *compose* them: apply one, then apply another to the result. We write the composition of $L_1$ and $L_2$ as a product $L_1L_2$, and the convention is the same as for functions: $L_1L_2f$ means $L_1(L_2f)$, so the operator on the *right* acts *first*. The second-derivative operator is the composition of $D$ with itself:

$$
D^2f = D(Df) = D(f') = f'' .
$$

Composition is where operators stop behaving like numbers. Let $M$ be "multiply by $t$". Then for any differentiable $f$,

$$
DMf = D(tf) = f + tf', \qquad MDf = t\,f' .
$$

So $DM$ and $MD$ are different operators: $DMf - MDf = f$ for every $f$, which we can write as the operator identity $DM - MD = I$. The order of composition matters.

> **Worked example 9.3: two operators that do not commute**
>
> Let $M$ be "multiply by $t$". Apply $MD$ (first $D$, then multiply by $t$) and $DM$ (first multiply by $t$, then $D$) to $f = t^3$, and then apply $D^2$ and $MD^2$ to it. (We write $M$ rather than $t$ so that $Dt^3$ cannot be misread as $D$ composed with $M$ applied to $t^3$.)
>
> $MD(t^3) = t\cdot 3t^2 = 3t^3$, while $DM(t^3) = D(t\cdot t^3) = D(t^4) = 4t^3$. They differ by $t^3 = f$, as the identity $DM - MD = I$ predicts.
>
> $D^2t^3 = 6t$ and $MD^2t^3 = 6t^2$. By contrast, a *constant* multiplier passes through $D$ freely: $D(5t^3) = 15t^2 = 5\,Dt^3$.

### Linear operators

An operator $L$ is **linear** if for all functions $f$, $g$ (in its domain) and all constants $c_1$, $c_2$,

$$
L(c_1f + c_2g) = c_1Lf + c_2Lg .
$$

All four examples above are linear. Differentiation is linear by the sum and constant-multiple rules of calculus; multiplying by $h(t)$ is linear because $h(c_1f + c_2g) = c_1hf + c_2hg$; and the shift is linear because $(c_1f + c_2g)(t - c) = c_1f(t - c) + c_2g(t - c)$. Examples of operators that are *not* linear: $f \mapsto f^2$ (since $(2f)^2 = 4f^2 \neq 2f^2$), $f \mapsto f + 1$ (since doubling $f$ does not double $f + 1$), and $f \mapsto \sin f$.

The machine analogy is helpful: an operator is a machine that takes a function in and puts a function out, and composing operators is connecting machines in series. Where the analogy can mislead is in how freely we may rearrange the machines. Two numbers can be multiplied in either order; two operators usually cannot, as $D$ and multiplication by $t$ show. The next sections show that the operators of this course, those built from $D$ and *constants*, are the happy exception.

## 9.5 Polynomial differential operators with constant coefficients

### One object, two personalities

The general linear differential equation of order $m$ has the form $x^{(m)} + p_1(t)x^{(m-1)} + \cdots + p_m(t)x = q(t)$, with coefficients that may depend on $t$. From now on, as in the course (Session 17 notes, "Linear Differential Operators With Constant Coefficients"), the coefficients are constants, so the equation is $p(D)x = q(t)$ with

$$
p(D) = a_mD^m + a_{m-1}D^{m-1} + \cdots + a_1D + a_0, \qquad a_j \text{ constants}.
$$

The course's notes draw $p(D)$ as a black box: the function $x(t)$ goes in and the function $p(D)x$, the left side of the differential equation, comes out.

In Lecture 14 the lecturer stresses that $p(D)$ has a *dual aspect*, and that operator methods exploit both. It is a **formal polynomial** in the letter $D$: we can add such polynomials, multiply and factor them, substitute a number for $D$, and even differentiate them formally with respect to $D$, as one does with any polynomial. And it is a **linear operator**: it does something to functions, differentiating them and multiplying by constants. The rules of the next section say that the two personalities are compatible: the algebra done with the polynomial is always a true statement about the operator. That is the whole reason for introducing $p(D)$, in the words of the course notes: to use polynomial algebra to simplify, streamline and extend the calculations for constant-coefficient equations.

### The structure of solutions, in operator language

Because $p(D)$ is linear (proved in Section 9.6), the structure of solutions of Chapter 8 becomes a two-line argument. Call the set of solutions of $p(D)x = 0$ the **null space** (or kernel) of $p(D)$; these are the homogeneous solutions, whose form Chapter 7 found from the roots of $p$.

> **Theorem 9.3 (particular plus homogeneous).**
>
> Let $x_p$ be one solution of $p(D)x = q(t)$. Then a function $x$ solves $p(D)x = q(t)$ if and only if $x = x_p + x_h$ for some solution $x_h$ of $p(D)x_h = 0$.

**Proof.** If $p(D)x_h = 0$, then by linearity $p(D)(x_p + x_h) = p(D)x_p + p(D)x_h = q + 0 = q$. Conversely, if $p(D)x = q$, put $x_h = x - x_p$; by linearity $p(D)x_h = p(D)x - p(D)x_p = q - q = 0$, and $x = x_p + x_h$. $\blacksquare$

So solving $p(D)x = q$ splits into two independent jobs: find the null space of $p(D)$ (Chapter 7) and find *one* particular solution (Chapter 8 for exponential and sinusoidal input, Sections 9.2 and 9.3 for polynomial input). Linearity also gives **superposition** for inputs: if $p(D)x_1 = q_1$ and $p(D)x_2 = q_2$, then

$$
p(D)(c_1x_1 + c_2x_2) = c_1q_1 + c_2q_2 .
$$

An input that is a sum of a polynomial, exponentials and sinusoids can therefore be split into pieces, each handled by its own method. Problem Set 4 of the course does this for an input $t^2 + \cos(2t - 1)$.

> **Worked example 9.4: a mixed input**
>
> Find the general solution of $x'' + 4x = 8t^2 + 5e^{t} + 6\cos(t - 1)$.
>
> Here $p(s) = s^2 + 4$. Split the input into three pieces.
>
> Polynomial piece, $p(D)x_1 = 8t^2$: since $p(0) = 4 \neq 0$, try $x_1 = At^2 + Bt + C$. Then $x_1'' + 4x_1 = 4At^2 + 4Bt + (2A + 4C)$, so $4A = 8$, $4B = 0$, $2A + 4C = 0$: $A = 2$, $B = 0$, $C = -1$, and $x_1 = 2t^2 - 1$.
>
> Exponential piece, $p(D)x_2 = 5e^{t}$: by the exponential response formula, $x_2 = 5e^{t}/p(1) = 5e^{t}/5 = e^{t}$.
>
> Sinusoidal piece, $p(D)x_3 = 6\cos(t - 1)$: the complex replacement is $z'' + 4z = 6e^{i(t-1)}$, with $z = 6e^{i(t-1)}/p(i) = 6e^{i(t-1)}/3 = 2e^{i(t-1)}$, whose real part is $x_3 = 2\cos(t - 1)$. (Check: $-2\cos(t - 1) + 8\cos(t - 1) = 6\cos(t - 1)$.)
>
> By superposition $x_p = 2t^2 - 1 + e^{t} + 2\cos(t - 1)$, and by Theorem 9.3 the general solution is $x = 2t^2 - 1 + e^{t} + 2\cos(t - 1) + c_1\cos 2t + c_2\sin 2t$.

## 9.6 Operator rules

The course states five rules for polynomial operators and proves them. Throughout, the functions are assumed differentiable enough for the operators to be applied, and we write $g(D)$ and $h(D)$ for polynomial operators with constant coefficients (we save the letter $q$ for inputs).

### The sum rule

> **Sum rule.** $\bigl[g(D) + h(D)\bigr]u = g(D)u + h(D)u$.

Here $g(D) + h(D)$ on the left means the operator whose polynomial is the *sum of the polynomials* $g(s) + h(s)$. The rule says that adding the polynomials and adding the outputs give the same thing. It holds because the coefficient of $D^j$ in $g + h$ is $g_j + h_j$, and $(g_j + h_j)u^{(j)} = g_ju^{(j)} + h_ju^{(j)}$ term by term.

### The linearity rule

> **Linearity rule.** For functions $f$, $g$ and constants $c_1$, $c_2$: $p(D)(c_1f + c_2g) = c_1\,p(D)f + c_2\,p(D)g$.

**Proof.** Differentiation is linear: $D(c_1f + c_2g) = c_1f' + c_2g' = c_1Df + c_2Dg$. Differentiating $j$ times, the same holds for every power: $D^j(c_1f + c_2g) = c_1f^{(j)} + c_2g^{(j)} = c_1D^jf + c_2D^jg$. Multiplying by the coefficient $a_j$ preserves this: $a_jD^j(c_1f + c_2g) = c_1a_jD^jf + c_2a_jD^jg$. (As the course notes remark, this step works even if $a_j$ is a function of $t$.) Finally add over $j = 0, \ldots, m$: a sum of linear operators is linear. $\blacksquare$

### The multiplication rule

> **Multiplication rule.** If $p(s) = g(s)h(s)$ as polynomials, then $p(D)u = g(D)\bigl[h(D)u\bigr]$.

The left side multiplies the *polynomials* and then applies the result; the right side *composes the operators*, applying $h(D)$ first. The rule says they agree.

**Proof.** First the case of single terms, $g(D) = bD^i$ and $h(D) = cD^j$ with constants $b$, $c$. Then

$$
g(D)\bigl[h(D)u\bigr] = bD^i\bigl(c\,D^ju\bigr) = bc\,D^{i+j}u ,
$$

because a constant factor passes through differentiation. And $g(s)h(s) = bc\,s^{i+j}$, so the right side is $p(D)u$. Now the general case. Write $g(D) = \sum_i b_iD^i$ and $h(D) = \sum_j c_jD^j$. By linearity of each $D^i$ and the single-term case,

$$
g(D)\bigl[h(D)u\bigr] = \sum_i b_iD^i\Bigl(\sum_j c_jD^ju\Bigr) = \sum_i\sum_j b_ic_j\,D^{i+j}u = \sum_k\Bigl(\sum_{i + j = k}b_ic_j\Bigr)D^ku .
$$

The inner sum $\sum_{i+j=k}b_ic_j$ is exactly the coefficient of $s^k$ in the product $g(s)h(s)$, which is how polynomials are multiplied. So the last expression is $p(D)u$. $\blacksquare$

The proof used, at one point only, that $c$ is a *constant*: $D^i(cD^ju) = cD^{i+j}u$. The course notes underline that the rule is false otherwise. Worked example 9.3 already showed $D(tDu) \neq tD^2u$; Exercise 8 shows the failure for a full product of first-order operators.

> **Corollary (constant-coefficient operators commute).** $g(D)\bigl[h(D)u\bigr] = h(D)\bigl[g(D)u\bigr]$.

**Proof.** As polynomials $g(s)h(s) = h(s)g(s)$; call it $p(s)$. By the multiplication rule both sides equal $p(D)u$. $\blacksquare$

The figure shows the rule and its corollary on a small example: $u = t^2$ passes through the boxes $D + 2$ and $D + 1$ in both orders, and both routes give $(D^2 + 3D + 2)t^2 = 2t^2 + 6t + 2$. Underneath, the pair "$D$" and "multiply by $t$" applied to the same $u$ gives $3t^2$ in one order and $2t^2$ in the other.

<!-- visual:f9-2 -->

Follow the arithmetic in the top route of the figure. $(D + 2)t^2 = 2t + 2t^2$, then $(D + 1)(2t^2 + 2t) = (4t + 2) + (2t^2 + 2t) = 2t^2 + 6t + 2$. In the other order, $(D + 1)t^2 = t^2 + 2t$, then $(D + 2)(t^2 + 2t) = (2t + 2) + (2t^2 + 4t) = 2t^2 + 6t + 2$. And directly, $(D^2 + 3D + 2)t^2 = 2 + 6t + 2t^2$. Three routes, one answer. This is what licensed the step $p(D) = r(D)D^k$ in Section 9.3, and it is why factoring $p(s)$ into roots, the method of Chapter 7, is legitimate for operators.

### The substitution rule

The remaining two rules are more concrete: they say how $p(D)$ acts on exponentials and on products with exponentials.

> **Substitution rule.** For every constant $a$: $p(D)e^{at} = p(a)e^{at}$.

**Proof.** By repeated differentiation $De^{at} = ae^{at}$, $D^2e^{at} = a^2e^{at}$, and in general $D^je^{at} = a^je^{at}$. Multiplying by $a_j$ and adding over $j$:

$$
\bigl(a_mD^m + \cdots + a_1D + a_0\bigr)e^{at} = \bigl(a_ma^m + \cdots + a_1a + a_0\bigr)e^{at} = p(a)e^{at}. \qquad\blacksquare
$$

Chapter 8 used this rule (Theorem 8.4) to derive the exponential response formula. In operator language it says that $e^{at}$ is an *eigenfunction* of every constant-coefficient operator: $p(D)$ only multiplies it by the number $p(a)$.

### The exponential-shift rule

What does $p(D)$ do to $e^{at}$ times some other function $u(t)$, such as $te^{at}$ or $e^{at}\sin t$? The product rule moves the exponential to the front, at a price.

> **Exponential-shift rule.** For every constant $a$ and every (sufficiently differentiable) function $u$: $p(D)\bigl(e^{at}u\bigr) = e^{at}\,p(D + a)\,u$.

Here $p(D + a)$ means: substitute $D + a$ for $s$ in $p(s)$, and expand. For example, if $p(s) = s^2$ then $p(D + a) = (D + a)^2 = D^2 + 2aD + a^2$. The multiplication rule guarantees that the expanded polynomial and the composition "apply $D + a$ twice" are the same operator, so no ambiguity arises.

**Proof.** In stages, as in the course notes.

*Stage 1: $p(D) = D$.* By the product rule for derivatives,

$$
D\bigl(e^{at}u\bigr) = e^{at}Du + ae^{at}u = e^{at}(D + a)u .
$$

Call this identity (S). It says: to move $D$ past $e^{at}$, replace $D$ by $D + a$.

*Stage 2: $p(D) = D^j$.* Apply (S) repeatedly. For $j = 2$,

$$
D^2\bigl(e^{at}u\bigr) = D\Bigl(e^{at}\,(D + a)u\Bigr) = e^{at}(D + a)\bigl[(D + a)u\bigr] = e^{at}(D + a)^2u .
$$

The first equality is (S) applied to $u$; the second is (S) applied to the function $(D + a)u$; the third is the multiplication rule. Suppose $D^j(e^{at}u) = e^{at}(D + a)^ju$ for some $j$. Then

$$
D^{j+1}\bigl(e^{at}u\bigr) = D\Bigl(e^{at}(D + a)^ju\Bigr) = e^{at}(D + a)\bigl[(D + a)^ju\bigr] = e^{at}(D + a)^{j+1}u ,
$$

by (S) applied to the function $(D + a)^ju$ and the multiplication rule. By induction the rule holds for every power $D^j$.

*Stage 3: general $p(D)$.* Multiply the identity for $D^j$ by $a_j$ and add over $j$: the left sides add to $p(D)(e^{at}u)$ and the right sides to $e^{at}\sum_j a_j(D + a)^ju = e^{at}p(D + a)u$. $\blacksquare$

Sanity check with $p(D) = D^2$, $a = 3$, $u = t$: directly, $D(te^{3t}) = e^{3t} + 3te^{3t}$ and $D^2(te^{3t}) = 3e^{3t} + 3e^{3t} + 9te^{3t} = (6 + 9t)e^{3t}$. By the rule, $e^{3t}(D + 3)^2t = e^{3t}(D^2 + 6D + 9)t = e^{3t}(0 + 6 + 9t)$. They agree.

> **Worked example 9.5: the exponential-shift rule finds a resonant solution**
>
> Let $p(D) = D^2 - 5D + 6$. Compute $p(D)(te^{3t})$ and use the result to solve $x'' - 5x' + 6x = e^{3t}$.
>
> First, $p(3) = 9 - 15 + 6 = 0$: the input $e^{3t}$ is a mode, so the exponential response formula does not apply. By the exponential-shift rule, $p(D)(te^{3t}) = e^{3t}p(D + 3)t$. Expand: $p(D + 3) = (D + 3)^2 - 5(D + 3) + 6 = D^2 + 6D + 9 - 5D - 15 + 6 = D^2 + D$. Then $(D^2 + D)t = 0 + 1 = 1$.
>
> So $p(D)(te^{3t}) = e^{3t}$, and $x_p = te^{3t}$ is a particular solution. This agrees with the resonant response formula of Chapter 8, $x_p = te^{3t}/p'(3)$, since $p'(s) = 2s - 5$ gives $p'(3) = 1$. The general solution is $x = te^{3t} + c_1e^{2t} + c_2e^{3t}$.

Notice what happened to the constant term: $p(D + 3)$ has constant term $p(3) = 0$, and that is *why* the trial $te^{3t}$ rather than $e^{3t}$ was needed. Section 9.7 turns this observation into a method, and Section 9.9 into a proof.

## 9.7 Using the rules

### A remark on complex numbers

Every rule above was proved using only $D(ce^{at}) = cae^{at}$, sums and products. Chapter 4 showed that this formula remains true when $c$ and $a$ are complex numbers, and the product rule holds for complex-valued functions of a real variable. So all five rules remain valid with complex exponents and complex coefficients, as the course's Session 17 notes remark. This is what lets us compute with $e^{(\alpha + i\beta)t}$ and then take real or imaginary parts.

> **Worked example 9.6: one derivative, two ways**
>
> Compute $D^3\bigl(e^{2t}\cos t\bigr)$.
>
> *By the exponential-shift rule.* With $a = 2$ and the binomial theorem, $D^3(e^{2t}\cos t) = e^{2t}(D + 2)^3\cos t = e^{2t}(D^3 + 6D^2 + 12D + 8)\cos t$. Since $D\cos t = -\sin t$, $D^2\cos t = -\cos t$ and $D^3\cos t = \sin t$, this is $e^{2t}(\sin t - 6\cos t - 12\sin t + 8\cos t) = e^{2t}(2\cos t - 11\sin t)$.
>
> *By the substitution rule.* Write $e^{2t}\cos t = \operatorname{Re}e^{(2+i)t}$. By the substitution rule with the complex number $a = 2 + i$, $D^3e^{(2+i)t} = (2 + i)^3e^{(2+i)t}$. The binomial theorem gives $(2 + i)^3 = 8 + 12i + 6i^2 + i^3 = 8 + 12i - 6 - i = 2 + 11i$. So $D^3e^{(2+i)t} = (2 + 11i)e^{2t}(\cos t + i\sin t)$, whose real part is $e^{2t}(2\cos t - 11\sin t)$. Because $D$ commutes with taking real parts ($D\operatorname{Re}z = \operatorname{Re}Dz$ for a complex-valued $z(t)$), this is the answer, and it matches.

The second route is shorter once you trust complex arithmetic, and it generalises: the course's Session 17 notes do the same computation for $D^3(e^{-t}\sin t)$.

### Polynomial times exponential: the substitution $x = ue^{at}$

The exponential-shift rule turns a hard class of inputs into an easy one. Suppose the input is a polynomial times an exponential, $e^{at}q(t)$. Look for a solution of the form $x = e^{at}u$. By the rule,

$$
p(D)\bigl(e^{at}u\bigr) = e^{at}\,p(D + a)\,u ,
$$

and since $e^{at}$ is never zero, $p(D)x = e^{at}q(t)$ holds exactly when $p(D + a)u = q(t)$.

> **Theorem 9.4 (reduction to polynomial input).**
>
> A function $x = e^{at}u$ solves $p(D)x = e^{at}q(t)$ if and only if $u$ solves $p(D + a)u = q(t)$. If $q$ is a polynomial of degree $n$ and $a$ is a root of $p$ of multiplicity $k$ ($k = 0$ if $p(a) \neq 0$), then there is a particular solution $x_p = e^{at}t^k h(t)$ with $h$ a polynomial of degree $n$.

**Proof.** The equivalence was just shown. For the second part, the new operator is $\tilde p(D) = p(D + a)$, with polynomial $\tilde p(s) = p(s + a)$. Its constant term is $\tilde p(0) = p(a)$. More generally, if $p(s) = (s - a)^kg(s)$ with $g(a) \neq 0$, then $\tilde p(s) = s^kg(s + a)$ with $g(0 + a) \neq 0$, so 0 is a root of $\tilde p$ of exactly the same multiplicity $k$. Theorems 9.1 ($k = 0$) and 9.2 ($k \ge 1$) give a polynomial solution $u = t^kh(t)$ of $\tilde p(D)u = q$ with $\deg h = n$. $\blacksquare$

This is the substitution the course's Unit 2 exam solution uses for $x'' + x = 5te^{2t}$ (it calls the substitution "variation of parameters": $x = ue^{2t}$ leads to $u'' + 4u' + 5u = 5t$). The course's Problem Set 4 also solves $y'' + y' + y = 2xe^{x}$ with the trial form $(a_1x + a_2)e^{x}$ and $y^{(4)} - 2y'' + y = xe^{x}$, where 1 is a double root, with the trial form $x^2(Ax + B)e^{x}$, exactly as Theorem 9.4 predicts.

> **Worked example 9.7: polynomial times exponential, without and with resonance**
>
> (a) Find a particular solution of $x'' - x = 6te^{2t}$.
>
> Here $p(s) = s^2 - 1$ and $p(2) = 3 \neq 0$. Put $x = e^{2t}u$. Then $p(D + 2) = (D + 2)^2 - 1 = D^2 + 4D + 3$, and $u$ must satisfy $u'' + 4u' + 3u = 6t$. Try $u = At + B$: $4A + 3(At + B) = 6t$, so $3A = 6$ and $4A + 3B = 0$, giving $A = 2$ and $B = -\tfrac83$. Hence $x_p = \bigl(2t - \tfrac83\bigr)e^{2t}$.
>
> (b) Find a particular solution of $x'' - x = te^{t}$.
>
> Now $p(1) = 0$: the exponential rate 1 is a simple root. Put $x = e^{t}u$. Then $p(D + 1) = (D + 1)^2 - 1 = D^2 + 2D$, which has no constant term, as Theorem 9.4 says it must. The equation $u'' + 2u' = t$ needs the bumped trial $u = At^2 + Bt$: $u' = 2At + B$, $u'' = 2A$, so $2A + 4At + 2B = t$. Then $4A = 1$ and $2A + 2B = 0$: $A = \tfrac14$ and $B = -\tfrac14$. Hence $x_p = \tfrac14(t^2 - t)e^{t}$.
>
> Check (b) directly. With $x = \tfrac14(t^2 - t)e^{t}$: $x' = \tfrac14(t^2 + t - 1)e^{t}$ and $x'' = \tfrac14(t^2 + 3t)e^{t}$, so $x'' - x = \tfrac14(t^2 + 3t - t^2 + t)e^{t} = te^{t}$.

### Polynomial times sinusoid

Combining Theorem 9.4 with complex replacement handles inputs such as $t\sin t$. The only new feature is that the coefficients of $u$ come out complex.

> **Worked example 9.8: a ramp times a sinusoid**
>
> Find a particular solution of $x' + x = t\sin t$.
>
> The input is $\operatorname{Im}\bigl(te^{it}\bigr)$, so solve the complex equation $z' + z = te^{it}$ and take the imaginary part. Here $p(s) = s + 1$ and $p(i) = 1 + i \neq 0$. Put $z = e^{it}u$: then $p(D + i) = D + (1 + i)$, and $u' + (1 + i)u = t$. Try $u = At + B$ with complex $A$, $B$: $A + (1 + i)(At + B) = t$. So $(1 + i)A = 1$, giving $A = \frac{1}{1 + i} = \frac{1 - i}{2}$, and $A + (1 + i)B = 0$, giving $B = -\frac{A}{1 + i} = -\frac{(1 - i)^2}{4} = -\frac{-2i}{4} = \frac{i}{2}$.
>
> So $z_p = \Bigl(\frac{1 - i}{2}t + \frac{i}{2}\Bigr)(\cos t + i\sin t)$. Write the bracket as $\alpha + i\beta$ with $\alpha = \frac t2$ and $\beta = \frac{1 - t}{2}$; the imaginary part of $(\alpha + i\beta)(\cos t + i\sin t)$ is $\alpha\sin t + \beta\cos t$. Hence
>
> $x_p = \tfrac12t\sin t + \tfrac12(1 - t)\cos t$.
>
> Check: $x_p' = \tfrac12\sin t + \tfrac12t\cos t - \tfrac12\cos t - \tfrac12(1 - t)\sin t = \tfrac12t\sin t + \tfrac12(t - 1)\cos t$, and adding $x_p$ gives $t\sin t$, since the cosine terms cancel.

> **Key idea: the operator toolkit**
>
> Constant-coefficient operators add, multiply and factor like polynomials, and they commute. They act on exponentials by substitution, $p(D)e^{at} = p(a)e^{at}$, and they move past an exponential factor by the shift $p(D)(e^{at}u) = e^{at}p(D + a)u$. Together these reduce every input of the form polynomial times exponential (real or complex) to polynomial input.

## 9.8 Time invariance and LTI systems

### The real problem

Run an experiment on a spring today, and run the same experiment tomorrow with the same starting state and the same push, just started a day later. You expect the same motion, a day later. That expectation is a statement about the *system*: its physical properties (mass, stiffness, damping) do not change with time. In the equation, that means the coefficients are constants. The mathematical form of the expectation is called **time invariance**, and it is the reason the course calls constant-coefficient equations **linear time-invariant**, or **LTI**.

Time invariance is useful even when nothing is physically delayed. A cosine input $\cos(\omega t - \phi)$ is just $\cos\omega t$ delayed by $\phi/\omega$, so if we know the response to $\cos\omega t$ we know the response to every phase-shifted cosine, including $\sin\omega t$, with no new calculation.

### The theorem

Recall the shift operator $T_c$: $(T_cf)(t) = f(t - c)$.

> **Theorem 9.5 (translation invariance).**
>
> Let $p(D)$ have constant coefficients and let $c$ be a number. If $p(D)x = q(t)$, then $y(t) = x(t - c)$ satisfies $p(D)y = q(t - c)$. In operator language: $p(D)\,T_c = T_c\,p(D)$.

**Proof.** The heart of it is that $D$ commutes with $T_c$. By the chain rule, with $y(t) = x(t - c)$,

$$
Dy(t) = \frac{d}{dt}\,x(t - c) = x'(t - c)\cdot\frac{d}{dt}(t - c) = x'(t - c) ,
$$

that is, $D\,T_cx = T_c\,Dx$: the derivative of the shifted function is the shifted derivative. Applying this $j$ times gives $D^jT_cx = T_cD^jx$, so $y^{(j)}(t) = x^{(j)}(t - c)$. Multiplying by a *constant* $a_j$ also commutes with the shift: $a_j\,y^{(j)}(t) = a_j\,x^{(j)}(t - c)$. Adding over $j$,

$$
p(D)y\,(t) = \sum_j a_jx^{(j)}(t - c) = \bigl(p(D)x\bigr)(t - c) = q(t - c). \qquad\blacksquare
$$

### Why the coefficients must be constant

Where did the proof use constant coefficients? In the step $a_jy^{(j)}(t) = a_jx^{(j)}(t - c)$. If the coefficient were a function $a_j(t)$, the shifted equation would need $a_j(t - c)$, and $a_j(t)x^{(j)}(t - c)$ is in general something different. Multiplication by $t$ does *not* commute with shifting: $T_c(tf) = (t - c)f(t - c)$ while $t\,T_cf = tf(t - c)$.

A concrete failure: $x' + tx = 0$ has the solution $x = e^{-t^2/2}$ (check: $x' = -te^{-t^2/2}$). The delayed function $y = e^{-(t-1)^2/2}$ has $y' = -(t - 1)y$, so

$$
y' + ty = -(t - 1)y + ty = y \neq 0 .
$$

The delayed solution solves a *different* equation. Physically: if the damping of a system changes with the time on the clock, then starting the same experiment later gives a different result.

### Linear and time-invariant together

Combine Theorem 9.5 with linearity. If $x_1$ is the response to $q_1$, then for any constants $b_1, b_2, \ldots$ and delays $c_1, c_2, \ldots$,

$$
p(D)\Bigl(\sum_j b_j\,x_1(t - c_j)\Bigr) = \sum_j b_j\,q_1(t - c_j) .
$$

*One* computed response gives the response to every input made of scaled and delayed copies of $q_1$. This idea, pushed to its limit, becomes the unit impulse response and convolution later in the course, where the input is cut into infinitely many tiny delayed pieces.

> **Worked example 9.9: a phase shift is a delay**
>
> For $x'' + 2x' + 5x = 10\cos t$, find a particular solution, then use time invariance to answer the same question for the inputs $10\cos(t - \pi/3)$ and $10\sin t$.
>
> By complex replacement, $p(s) = s^2 + 2s + 5$ and $p(i) = -1 + 2i + 5 = 4 + 2i$, so $z_p = \dfrac{10e^{it}}{4 + 2i} = \dfrac{10(4 - 2i)}{20}e^{it} = (2 - i)(\cos t + i\sin t)$. Its real part is $x_p = 2\cos t + \sin t$. Check: $x_p' = -2\sin t + \cos t$, $x_p'' = -2\cos t - \sin t$, and $x_p'' + 2x_p' + 5x_p = (-2 + 2 + 10)\cos t + (-1 - 4 + 5)\sin t = 10\cos t$.
>
> The input $10\cos(t - \pi/3)$ is $10\cos t$ delayed by $c = \pi/3$. By Theorem 9.5 a particular solution is $x_p(t - \pi/3) = 2\cos(t - \pi/3) + \sin(t - \pi/3)$.
>
> The input $10\sin t = 10\cos(t - \pi/2)$ is a delay by $\pi/2$. So a solution is $2\cos(t - \pi/2) + \sin(t - \pi/2) = 2\sin t - \cos t$. Check directly: with $y = 2\sin t - \cos t$, $y' = 2\cos t + \sin t$ and $y'' = -2\sin t + \cos t$, so $y'' + 2y' + 5y = (-2 + 2 + 10)\sin t + (1 + 4 - 5)\cos t = 10\sin t$.
>
> In amplitude-phase form, $2\cos t + \sin t = \sqrt5\cos(t - \varphi)$ with $\varphi = \arctan\tfrac12 \approx 0.4636$, so the gain is $\sqrt5/10 \approx 0.2236$ and every delayed input gives the same amplitude $\sqrt5 \approx 2.236$ with the same delay.

The figure shows the first two inputs and responses of Worked example 9.9 on the interval $0 \le t \le 4\pi$. Each response curve has the same shape as its partner; the whole lower pair is the upper pair slid right by $\pi/3$. The amplitude ratio and the lag between input peak and response peak are identical in both pairs, which is what "time-invariant" means.

<!-- visual:f9-3 -->

The course's Session 17 notes give an example of the same kind (a known response to $\sin(t/2)$ turned into a response to $\sin(t/2 - \pi/3)$ by translation), and the Unit 2 exam asks for a response to $4\cos(2t - 1)$ from a known response to $4\cos 2t$. Exercise 14 is in that style.

### Time invariance from rest

Theorem 9.5 is about solutions, not about initial conditions. A common use combines it with a starting time. Suppose the input $q(t)$ is zero for $t < 0$ and the system is at rest until then ($x(t) = 0$ for $t < 0$): call $x$ the **response from rest**. If the same input is applied $c$ units later, $q(t - c)$, which is zero for $t < c$, then $x(t - c)$ is zero for $t < c$ and solves the equation by Theorem 9.5. So the response from rest to the delayed input is the delayed response from rest, because (by the existence and uniqueness theorem) a solution is fixed by its state at one time. For a system whose coefficients depend on $t$, nothing of the kind is true.

The interactive lets you test this. A unit pulse, equal to 1 for $c \le t \le c + 1$ and 0 otherwise, drives two first-order systems from rest at $t = 0$: the LTI system $x' + x = q(t)$ and the time-varying system $x' + \tfrac t2x = q(t)$. Move the delay $c$. For the LTI system the response simply slides, and its peak stays at $1 - e^{-1} \approx 0.6321$, reached at the end of the pulse. For the time-varying system the response changes shape as it moves: its peak is about $0.8489$ for $c = 0$ but only about $0.5482$ for $c = 2$, because by then the "damping" $t/2$ has grown.

<!-- visual:i9-2 -->

Where the analogy "the same experiment tomorrow" fails: time invariance says nothing about *initial states*. If tomorrow's experiment starts from a different state, the responses differ by a homogeneous solution, and the two motions are not shifts of each other; only the particular parts are. And a system can be time-invariant but nonlinear, or linear but time-varying; LTI requires both properties.

## 9.9 Proof of the generalized exponential response formula

### What is to be proved

Chapter 8 stated the generalized exponential response formula (Theorem 8.8), and proved it by an argument from outside the course. The course itself postpones the proof to Session 17 and gives it there, using the exponential-shift rule; the notes call it a slightly complicated proof. We now give that proof in full. First we need the precise meaning of "a root of multiplicity $\nu$".

A number $a$ (real or complex) is a root of $p(s)$ of **multiplicity** $\nu$ (also called a $\nu$-fold zero) if

$$
p(s) = (s - a)^{\nu}g(s) \qquad\text{for a polynomial } g \text{ with } g(a) \neq 0 .
$$

Multiplicity $0$ means $p(a) \neq 0$. (The course writes $s$ for the multiplicity; we write $\nu$, as in Chapter 8, because $s$ is already the variable of the polynomial.)

> **Lemma 9.6 (derivatives at a multiple root).**
>
> If $p(s) = (s - a)^{\nu}g(s)$ with $g(a) \neq 0$, then $p(a) = p'(a) = \cdots = p^{(\nu-1)}(a) = 0$ and $p^{(\nu)}(a) = \nu!\,g(a) \neq 0$.

**Proof.** First expand $g$ in powers of $s - a$. Put $s = a + w$: then $g(a + w)$ is a polynomial in $w$, say $g(a) + c_1w + \cdots + c_rw^r$ (its constant term is its value at $w = 0$, namely $g(a)$). Substituting back $w = s - a$,

$$
g(s) = g(a) + c_1(s - a) + c_2(s - a)^2 + \cdots + c_r(s - a)^r ,
$$

an exact identity between polynomials (no infinite series is involved). Multiplying by $(s - a)^{\nu}$,

$$
p(s) = g(a)(s - a)^{\nu} + c_1(s - a)^{\nu+1} + \cdots + c_r(s - a)^{\nu+r} .
$$

Differentiate $j$ times with respect to $s$. The term $(s - a)^{\nu + i}$ becomes a constant times $(s - a)^{\nu + i - j}$ if $j \le \nu + i$. For $j < \nu$ every exponent $\nu + i - j$ is positive, so every term vanishes at $s = a$: $p^{(j)}(a) = 0$. For $j = \nu$, the first term becomes $g(a)\,\nu!$ (the $\nu$-th derivative of $(s - a)^{\nu}$ is $\nu!$) and every other term still has a positive power of $s - a$, so $p^{(\nu)}(a) = \nu!\,g(a)$. $\blacksquare$

The lemma also shows that the multiplicity can be *read off* from derivatives: it is the smallest $\nu$ with $p^{(\nu)}(a) \neq 0$. This is how Chapter 8 phrased the theorem.

Sanity check with $p(s) = s^3 - 3s + 2$. It factors as $(s - 1)^2(s + 2)$ (multiply out: $(s^2 - 2s + 1)(s + 2) = s^3 - 3s + 2$), so $a = 1$ is a double root with $g(s) = s + 2$ and $g(1) = 3$. The lemma predicts $p(1) = p'(1) = 0$ and $p''(1) = 2!\cdot 3 = 6$. Directly: $p(1) = 1 - 3 + 2 = 0$, $p'(s) = 3s^2 - 3$ gives $p'(1) = 0$, and $p''(s) = 6s$ gives $p''(1) = 6$.

### The theorem and its proof

> **Theorem 9.7 (generalized exponential response formula).**
>
> Let $p(D)$ have constant coefficients, let $a$ be a real or complex number, and let $\nu \ge 0$ be the multiplicity of $a$ as a root of $p$. Then $p(D)x = Be^{at}$ has the particular solution $x_p = \dfrac{B\,t^{\nu}e^{at}}{p^{(\nu)}(a)}$.

The cases $\nu = 0$, $1$, $2$ are the exponential response formula $Be^{at}/p(a)$, the resonant response formula $Bte^{at}/p'(a)$, and $Bt^2e^{at}/p''(a)$.

**Proof.** By linearity it is enough to treat $B = 1$ and then multiply by $B$.

*Case $\nu = 0$.* Here $p(a) \neq 0$, and by linearity and the substitution rule,

$$
p(D)\frac{e^{at}}{p(a)} = \frac{1}{p(a)}\,p(D)e^{at} = \frac{p(a)e^{at}}{p(a)} = e^{at} .
$$

*Case $\nu \ge 1$.* Write $p(s) = (s - a)^{\nu}g(s)$ with $g(a) \neq 0$. We compute $p(D)\bigl(t^{\nu}e^{at}\bigr)$ in four steps.

*Step 1 (exponential shift).* With $u = t^{\nu}$: $p(D)\bigl(e^{at}t^{\nu}\bigr) = e^{at}\,p(D + a)\,t^{\nu}$.

*Step 2 (factor the shifted operator).* Substituting $s + a$ for $s$ in the factorisation gives $p(s + a) = s^{\nu}g(s + a)$. By the multiplication rule, $p(D + a)t^{\nu} = g(D + a)\bigl[D^{\nu}t^{\nu}\bigr]$.

*Step 3 (differentiate).* $D^{\nu}t^{\nu} = \nu!$, a constant.

*Step 4 (an operator applied to a constant).* From the expansion in the proof of Lemma 9.6, $g(a + w) = g(a) + c_1w + \cdots + c_rw^r$, so $g(D + a) = g(a) + c_1D + \cdots + c_rD^r$. Every term containing $D$ kills a constant. Hence $g(D + a)\,\nu! = g(a)\,\nu!$.

Putting the steps together and using Lemma 9.6,

$$
p(D)\bigl(t^{\nu}e^{at}\bigr) = e^{at}\,g(a)\,\nu! = p^{(\nu)}(a)\,e^{at} .
$$

Since $p^{(\nu)}(a) \neq 0$ we may divide: $p(D)\Bigl(\dfrac{t^{\nu}e^{at}}{p^{(\nu)}(a)}\Bigr) = e^{at}$. $\blacksquare$

Look at how the pieces of the chapter fit. The exponential-shift rule turned an exponential problem into a polynomial one (Step 1, as in Theorem 9.4); the multiplicity of $a$ became the multiplicity of 0 for the shifted operator (Step 2, as in Section 9.3); and the bumped-up power $t^{\nu}$ is exactly the trial solution that undetermined coefficients would give for the constant input 1. The generalized ERF is undetermined coefficients for polynomial input of degree 0, transported by an exponential shift.

> **Worked example 9.10: a double root, checked two ways**
>
> Solve $x''' - 3x' + 2x = 4e^{t}$ for one particular solution.
>
> Here $p(s) = s^3 - 3s + 2 = (s - 1)^2(s + 2)$, so $a = 1$ is a root of multiplicity $\nu = 2$, and $p''(1) = 6$ (computed above). By Theorem 9.7, $x_p = \dfrac{4t^2e^{t}}{6} = \tfrac23t^2e^{t}$.
>
> Check by the exponential-shift rule. $p(D + 1) = (D + 1)^3 - 3(D + 1) + 2 = D^3 + 3D^2 + 3D + 1 - 3D - 3 + 2 = D^3 + 3D^2$. Applied to $\tfrac23t^2$: $D^3\bigl(\tfrac23t^2\bigr) = 0$ and $3D^2\bigl(\tfrac23t^2\bigr) = 3\cdot\tfrac43 = 4$. So $p(D)\bigl(\tfrac23t^2e^{t}\bigr) = e^{t}\cdot 4 = 4e^{t}$.
>
> Note that $p(D + 1) = D^2(D + 3)$: the factor $D^2$ is the double root moved to 0, and $D + 3$ is $g(D + 1)$ with $g(1) = 3$.

### Assumptions and limits

The theorem gives *a* particular solution, not the only one: adding any homogeneous solution gives another, and in the resonant cases the terms $e^{at}, te^{at}, \ldots, t^{\nu-1}e^{at}$ are themselves homogeneous solutions, which is why they never need to appear in $x_p$. For a real sinusoidal input $B\cos\omega t$, apply the theorem to $Be^{i\omega t}$ with the complex number $a = i\omega$ and take the real part; the multiplicity is that of $i\omega$ as a root, and for a real polynomial $-i\omega$ has the same multiplicity. Finally, the formula needs *constant* coefficients at every step: the substitution rule, the shift rule and the multiplication rule all fail otherwise.

## 9.10 Exercises

1. **(Concept)** Without solving, write the form of the trial solution (with letters for the unknown coefficients) for: (a) $x'' + 4x = t^3$; (b) $x''' + 2x'' = t^2 - 1$; (c) $x' = 5t^2$; (d) $x^{(4)} - x = 7$; (e) $x'' - 2x' + x = te^{t}$; (f) $x'' + x' = (t + 1)e^{-t}$.
2. **(Computation)** Find the polynomial solution of (a) $x'' - 4x = 4t^2 + 8t$ and (b) $x' + 2x = t^3$. Check each answer by substitution.
3. **(Computation)** Solve the initial value problem $x'' - 9x = 9t$, $x(0) = 0$, $x'(0) = 2$.
4. **(Computation)** Find the general solution of $x''' - 4x' = 8t + 4$.
5. **(Computation)** Find a polynomial solution of $x'' + 2x' = 6t^2$ in two ways: by the bumped-up trial solution, and by the substitution $u = x'$.
6. **(Concept)** For each equation decide whether it has no polynomial solutions, exactly one, many but not all solutions polynomials, or only polynomial solutions, and justify: (a) $x'' + 3x' + 2x = t$; (b) $x^{(4)} + 2x'' = 1$; (c) $x''' = 6$; (d) $2x''' + x'' - x' + 5x = t^2$. (e) Can an equation $p(D)x = q(t)$, with $p$ not the zero polynomial and $q$ a polynomial, fail to have any polynomial solution?
7. **(Computation)** Compute (a) $(D^2 + 3D)t^3$; (b) $(D - 2)\bigl[(D + 1)(te^{t})\bigr]$ and $(D + 1)\bigl[(D - 2)(te^{t})\bigr]$, directly and by the exponential-shift rule; (c) $t\,D^2(t^3)$ and $D^2(t\cdot t^3)$.
8. **(Proof)** Let $L_1 = D + t$ and $L_2 = D - t$, where $t$ means "multiply by $t$". (a) Compute $L_1(L_2f)$ and $L_2(L_1f)$ for a twice-differentiable $f$ and show they differ by $2f$. (b) Explain which step of the proof of the multiplication rule fails here.
9. **(Computation)** Use the exponential-shift rule to compute $D^2\bigl(t^2e^{3t}\bigr)$ and $(D^2 - 6D + 9)\bigl(t^2e^{3t}\bigr)$. Deduce a particular solution of $x'' - 6x' + 9x = e^{3t}$ and compare it with the generalized exponential response formula.
10. **(Computation)** (Adapted from the Session 17 notes.) Compute $D^3\bigl(e^{-2t}\sin t\bigr)$ in two ways: by the exponential-shift rule and by the substitution rule with a complex exponent.
11. **(Computation)** (Adapted from the Unit 2 Exam, Problem 2.) (a) Find a solution of $x'' + x = 10te^{2t}$ by the substitution $x = ue^{2t}$. (b) Suppose $y(t)$ is some solution of the same equation with $y(0) = 1$, $y'(0) = 0$. Use $y$ and other functions to write a solution with $x(0) = 4$ and $x'(0) = -1$.
12. **(Computation)** (Adapted from Problem Set 4.) Find a particular solution of $x'' - 3x' + 2x = 6te^{t}$.
13. **(Computation)** (Adapted from the Final Exam, Problem 4.) Find one solution of $x'' + 4x' + 5x = q(t)$ for (a) $q = 5t^2 + 8t + 2$; (b) $q = e^{-2t} + 5$; (c) $q = \sin t$, and give the amplitude of the sinusoidal solution. (d) If $t^3$ is a solution of $x'' + 4x' + 5x = q(t)$, what is $q$? (e) What is then the general solution?
14. **(Application)** (Adapted from the Unit 2 Exam, Problem 5.) Suppose $t\sin 3t$ is a solution of $mx'' + bx' + kx = 6\cos 3t$. (a) Write down a solution of $mx'' + bx' + kx = 6\cos(3t - 2)$. (b) Write down a solution of $mx'' + bx' + kx = 2\cos 3t$. (c) Determine $m$, $b$ and $k$.
15. **(Application)** *Beyond the course.* A temperature probe reads $x(t)$ (degrees Celsius) when the true temperature is $T(t)$, and obeys $x' = 0.5\bigl(T(t) - x\bigr)$, with $t$ in seconds. The true temperature is rising: $T(t) = 20 + 2t$. (a) Find the polynomial solution and interpret it. (b) If $x(0) = 20$, find $x(t)$ and the reading error at $t = 10$.
16. **(Proof)** (a) For $p(D) = D^2 + bD + c$, verify the exponential-shift rule $p(D)(e^{at}u) = e^{at}p(D + a)u$ directly from the product rule. (b) For a general constant-coefficient $p$, prove $p(D)(te^{at}) = \bigl(p(a)t + p'(a)\bigr)e^{at}$. (c) Deduce the resonant response formula: if $p(a) = 0$ and $p'(a) \neq 0$, then $te^{at}/p'(a)$ solves $p(D)x = e^{at}$.
17. **(Proof)** (a) Prove: if $p(D)$ has constant coefficients and $p(D)x = q(t)$, then $p(D)x' = q'(t)$. (b) Find the polynomial solution of $x'' + 2x' + 5x = 5t^2$ and use part (a) to recover the solution $t - \tfrac25$ of $x'' + 2x' + 5x = 5t$ from Section 9.1. (c) Show by an example that (a) fails for $x' + tx = q(t)$.

### Solutions

> **Solution 9.1**
>
> (a) $p(s) = s^2 + 4$, $p(0) = 4 \neq 0$, input degree 3: $x_p = At^3 + Bt^2 + Ct + E$.
>
> (b) $p(s) = s^3 + 2s^2 = s^2(s + 2)$, so 0 is a double root ($k = 2$); input degree 2: $x_p = t^2(At^2 + Bt + C) = At^4 + Bt^3 + Ct^2$.
>
> (c) $p(s) = s$, $k = 1$: $x_p = t(At^2 + Bt + C)$. (Here integrating directly gives $x = \tfrac53t^3 + c$.)
>
> (d) $p(0) = -1 \neq 0$, input degree 0: $x_p = A$, and then $-A = 7$ gives $x_p = -7$.
>
> (e) $p(s) = (s - 1)^2$; the exponential rate 1 is a double root, so by Theorem 9.4 $x_p = t^2(At + B)e^{t}$.
>
> (f) $p(s) = s(s + 1)$ and $p(-1) = 0$, a simple root, so $x_p = t(At + B)e^{-t}$.

> **Solution 9.2**
>
> (a) $p(0) = -4 \neq 0$. Try $x = At^2 + Bt + C$: $x'' = 2A$, so $x'' - 4x = -4At^2 - 4Bt + (2A - 4C)$. Equating with $4t^2 + 8t$: $-4A = 4$, $-4B = 8$, $2A - 4C = 0$. So $A = -1$, $B = -2$, $C = A/2 = -\tfrac12$: $x_p = -t^2 - 2t - \tfrac12$. Check: $-2 - 4(-t^2 - 2t - \tfrac12) = -2 + 4t^2 + 8t + 2 = 4t^2 + 8t$.
>
> (b) $p(0) = 2$. Try $x = At^3 + Bt^2 + Ct + E$: $x' + 2x = 2At^3 + (3A + 2B)t^2 + (2B + 2C)t + (C + 2E)$. Equating with $t^3$: $2A = 1$, $3A + 2B = 0$, $2B + 2C = 0$, $C + 2E = 0$. So $A = \tfrac12$, $B = -\tfrac34$, $C = \tfrac34$, $E = -\tfrac38$: $x_p = \tfrac12t^3 - \tfrac34t^2 + \tfrac34t - \tfrac38$. Check: $x_p' = \tfrac32t^2 - \tfrac32t + \tfrac34$ and $2x_p = t^3 - \tfrac32t^2 + \tfrac32t - \tfrac34$; the sum is $t^3$.

> **Solution 9.3**
>
> Try $x_p = At + B$: $x_p'' - 9x_p = -9At - 9B = 9t$, so $A = -1$, $B = 0$, and $x_p = -t$. The roots of $s^2 - 9$ are $\pm 3$, so $x = c_1e^{3t} + c_2e^{-3t} - t$.
>
> $x(0) = c_1 + c_2 = 0$ and $x'(0) = 3c_1 - 3c_2 - 1 = 2$, so $c_1 - c_2 = 1$. Hence $c_1 = \tfrac12$, $c_2 = -\tfrac12$ and
>
> $x(t) = \tfrac12\bigl(e^{3t} - e^{-3t}\bigr) - t = \sinh 3t - t$.
>
> Check: $x'' = 9\sinh 3t$, so $x'' - 9x = 9\sinh 3t - 9\sinh 3t + 9t = 9t$; $x(0) = 0$ and $x'(0) = 3\cosh 0 - 1 = 2$.

> **Solution 9.4**
>
> $p(s) = s^3 - 4s = s(s - 2)(s + 2)$. Since $p(0) = 0$ with multiplicity 1, bump by one: $x = At^2 + Bt$. Then $x' = 2At + B$ and $x''' = 0$, so $x''' - 4x' = -8At - 4B = 8t + 4$. Hence $A = -1$, $B = -1$, and $x_p = -t^2 - t$.
>
> The roots $0, 2, -2$ give $x_h = c_1 + c_2e^{2t} + c_3e^{-2t}$, so $x = -t^2 - t + c_1 + c_2e^{2t} + c_3e^{-2t}$.
>
> Alternatively, with $u = x'$ the equation is $u'' - 4u = 8t + 4$, whose polynomial solution is $u = -2t - 1$ (since $-4(-2t - 1) = 8t + 4$); integrating with zero constant gives $x_p = -t^2 - t$ again.

> **Solution 9.5**
>
> *Bumped trial.* The lowest derivative is $x'$ ($k = 1$) and the input has degree 2, so try $x = At^3 + Bt^2 + Ct$. Then $x' = 3At^2 + 2Bt + C$ and $x'' = 6At + 2B$, so $x'' + 2x' = 6At^2 + (6A + 4B)t + (2B + 2C)$. Equating with $6t^2$: $6A = 6$, $6A + 4B = 0$, $2B + 2C = 0$. So $A = 1$, $B = -\tfrac32$, $C = \tfrac32$, and $x_p = t^3 - \tfrac32t^2 + \tfrac32t$.
>
> *Substitution.* With $u = x'$ the equation is $u' + 2u = 6t^2$, with $r(0) = 2 \neq 0$. Try $u = \alpha t^2 + \beta t + \gamma$: $u' + 2u = 2\alpha t^2 + (2\alpha + 2\beta)t + (\beta + 2\gamma)$. So $\alpha = 3$, $\beta = -3$, $\gamma = \tfrac32$: $u = 3t^2 - 3t + \tfrac32$. Integrating with zero constant, $x = t^3 - \tfrac32t^2 + \tfrac32t$, the same answer.
>
> Check: $x' = 3t^2 - 3t + \tfrac32$, $x'' = 6t - 3$, and $x'' + 2x' = 6t - 3 + 6t^2 - 6t + 3 = 6t^2$.

> **Solution 9.6**
>
> (a) $p(0) = 2 \neq 0$: by Theorem 9.1 there is exactly one polynomial solution (it is $\tfrac12t - \tfrac34$, since $3\cdot\tfrac12 + 2(\tfrac12t - \tfrac34) = t$), and all other solutions add a nonzero combination of $e^{-t}$ and $e^{-2t}$.
>
> (b) $p(s) = s^4 + 2s^2 = s^2(s^2 + 2)$: 0 is a double root, so by Theorem 9.2 there are many polynomial solutions, $x_p + d_1t + d_0$ (here $x_p = \tfrac14t^2$, since $2\cdot\tfrac12 = 1$). Not all solutions are polynomials: $\cos(\sqrt2\,t)$ and $\sin(\sqrt2\,t)$ are also homogeneous solutions.
>
> (c) $p(D) = D^3$: every solution is obtained by integrating three times, $x = t^3 + d_2t^2 + d_1t + d_0$, so every solution is a polynomial.
>
> (d) $p(0) = 5 \neq 0$: exactly one polynomial solution, of degree 2.
>
> (e) No. If $p$ is not the zero polynomial, let $k$ be the multiplicity of 0 as a root of $p$ ($k = 0$ if $p(0) \neq 0$). Theorem 9.1 or 9.2 always produces a polynomial solution. (If $q = 0$, the zero function is a polynomial solution.)

> **Solution 9.7**
>
> (a) $D^2t^3 = 6t$ and $3Dt^3 = 9t^2$, so $(D^2 + 3D)t^3 = 9t^2 + 6t$.
>
> (b) Directly: $(D + 1)(te^{t}) = e^{t} + te^{t} + te^{t} = (1 + 2t)e^{t}$. Then $D\bigl((1 + 2t)e^{t}\bigr) = (3 + 2t)e^{t}$, so $(D - 2)\bigl[(1 + 2t)e^{t}\bigr] = (3 + 2t - 2 - 4t)e^{t} = (1 - 2t)e^{t}$. In the other order: $(D - 2)(te^{t}) = e^{t} + te^{t} - 2te^{t} = (1 - t)e^{t}$, then $(D + 1)\bigl[(1 - t)e^{t}\bigr] = (-1 + 1 - t)e^{t} + (1 - t)e^{t} = (1 - 2t)e^{t}$. Both equal $(1 - 2t)e^{t}$, as the corollary of the multiplication rule says.
>
> By the shift rule: both are $(D^2 - D - 2)(te^{t}) = e^{t}\bigl[(D + 1)^2 - (D + 1) - 2\bigr]t = e^{t}(D^2 + D - 2)t = e^{t}(0 + 1 - 2t)$.
>
> (c) $t\,D^2(t^3) = t\cdot 6t = 6t^2$, while $D^2(t^4) = 12t^2$. Multiplication by $t$ does not commute with $D^2$.

> **Solution 9.8**
>
> (a) $L_2f = f' - tf$. Then $L_1(L_2f) = (f' - tf)' + t(f' - tf) = f'' - f - tf' + tf' - t^2f = f'' - (1 + t^2)f$. Similarly $L_1f = f' + tf$ and $L_2(L_1f) = (f' + tf)' - t(f' + tf) = f'' + f + tf' - tf' - t^2f = f'' + (1 - t^2)f$. The difference is $L_2L_1f - L_1L_2f = 2f$, so the two compositions are different operators. (Neither equals $D^2 - t^2$, the "product" one would get by multiplying $(s + t)(s - t)$ as if $t$ were a constant.)
>
> (b) The multiplication rule's proof used $D^i(cD^ju) = cD^{i+j}u$, valid only for constant $c$. Here $D(tf) = f + tf' \neq tDf$: the extra $\pm f$ terms come from differentiating the coefficient $t$.

> **Solution 9.9**
>
> $D^2(t^2e^{3t}) = e^{3t}(D + 3)^2t^2 = e^{3t}(D^2 + 6D + 9)t^2 = e^{3t}(2 + 12t + 9t^2)$.
>
> $D^2 - 6D + 9 = (D - 3)^2$, and $(D - 3 + 3) = D$, so $(D - 3)^2(t^2e^{3t}) = e^{3t}D^2t^2 = 2e^{3t}$.
>
> Therefore $x_p = \tfrac12t^2e^{3t}$ solves $x'' - 6x' + 9x = e^{3t}$. The generalized ERF agrees: $p(s) = (s - 3)^2$ has $a = 3$ as a double root, $p''(s) = 2$, and $x_p = t^2e^{3t}/p''(3) = \tfrac12t^2e^{3t}$.

> **Solution 9.10**
>
> *Shift rule.* $D^3(e^{-2t}\sin t) = e^{-2t}(D - 2)^3\sin t = e^{-2t}(D^3 - 6D^2 + 12D - 8)\sin t$. With $D\sin t = \cos t$, $D^2\sin t = -\sin t$, $D^3\sin t = -\cos t$: $e^{-2t}(-\cos t + 6\sin t + 12\cos t - 8\sin t) = e^{-2t}(11\cos t - 2\sin t)$.
>
> *Substitution rule.* $e^{-2t}\sin t = \operatorname{Im}e^{(-2+i)t}$ and $D^3e^{(-2+i)t} = (-2 + i)^3e^{(-2+i)t}$. Now $(-2 + i)^2 = 4 - 4i - 1 = 3 - 4i$ and $(3 - 4i)(-2 + i) = -6 + 3i + 8i - 4i^2 = -2 + 11i$. The imaginary part of $(-2 + 11i)(\cos t + i\sin t)$ is $11\cos t - 2\sin t$, giving $e^{-2t}(11\cos t - 2\sin t)$ again.

> **Solution 9.11**
>
> (a) $p(s) = s^2 + 1$ and $p(2) = 5 \neq 0$. With $x = ue^{2t}$: $p(D + 2) = (D + 2)^2 + 1 = D^2 + 4D + 5$, so $u'' + 4u' + 5u = 10t$. Try $u = At + B$: $4A + 5At + 5B = 10t$, so $A = 2$ and $4A + 5B = 0$, $B = -\tfrac85$. Hence $x_p = \bigl(2t - \tfrac85\bigr)e^{2t}$.
>
> (b) The homogeneous solutions are $c_1\cos t + c_2\sin t$, so $x = y + c_1\cos t + c_2\sin t$ solves the equation for all constants (Theorem 9.3). Then $x(0) = y(0) + c_1 = 1 + c_1 = 4$ gives $c_1 = 3$, and $x'(0) = y'(0) + c_2 = c_2 = -1$. So $x = y + 3\cos t - \sin t$.

> **Solution 9.12**
>
> $p(s) = s^2 - 3s + 2 = (s - 1)(s - 2)$, so $a = 1$ is a simple root. With $x = ue^{t}$: $p(D + 1) = (D + 1)^2 - 3(D + 1) + 2 = D^2 - D$, so $u'' - u' = 6t$, with no constant term: bump by one, $u = At^2 + Bt$. Then $u'' - u' = 2A - 2At - B = 6t$, so $-2A = 6$ and $2A - B = 0$: $A = -3$, $B = -6$. Hence $x_p = -(3t^2 + 6t)e^{t}$.
>
> Check: $u = -3t^2 - 6t$ has $u' = -6t - 6$, $u'' = -6$, and $u'' - u' = -6 + 6t + 6 = 6t$.

> **Solution 9.13**
>
> $p(s) = s^2 + 4s + 5$, with roots $-2 \pm i$.
>
> (a) Try $At^2 + Bt + C$: $p(D)x = 5At^2 + (8A + 5B)t + (2A + 4B + 5C) = 5t^2 + 8t + 2$, so $A = 1$, $B = 0$, $C = 0$: $x = t^2$. Check: $2 + 8t + 5t^2$.
>
> (b) $p(-2) = 4 - 8 + 5 = 1$, so the ERF gives $e^{-2t}$ for the input $e^{-2t}$, and $p(0) = 5$ gives $1$ for the input $5$. By superposition $x = e^{-2t} + 1$.
>
> (c) Complex replacement: $p(i) = -1 + 4i + 5 = 4 + 4i$, and $z = \dfrac{e^{it}}{4 + 4i} = \dfrac{4 - 4i}{32}e^{it} = \dfrac{1 - i}{8}(\cos t + i\sin t)$. Its imaginary part is $x = \tfrac18(\sin t - \cos t)$. The amplitude is $1/|p(i)| = 1/(4\sqrt2) = \sqrt2/8 \approx 0.1768$. Check: $x' = \tfrac18(\cos t + \sin t)$, $x'' = \tfrac18(\cos t - \sin t)$, and $x'' + 4x' + 5x = \tfrac18\bigl[(-1 + 4 + 5)\sin t + (1 + 4 - 5)\cos t\bigr] = \sin t$.
>
> (d) $q = p(D)t^3 = 6t + 4\cdot 3t^2 + 5t^3 = 5t^3 + 12t^2 + 6t$.
>
> (e) $x = t^3 + e^{-2t}(c_1\cos t + c_2\sin t)$.

> **Solution 9.14**
>
> (a) $6\cos(3t - 2) = 6\cos\bigl(3(t - \tfrac23)\bigr)$ is the input delayed by $\tfrac23$. By time invariance, $x = (t - \tfrac23)\sin(3t - 2)$.
>
> (b) $2\cos 3t$ is $\tfrac13$ of the input. By linearity, $x = \tfrac13t\sin 3t$.
>
> (c) A solution whose amplitude grows like $t$ signals resonance. Indeed, if $p(3i) \neq 0$, the ERF would give a sinusoidal solution $x_s$ of frequency 3, and $t\sin 3t - x_s$ would be a homogeneous solution; but the homogeneous solutions of a second-order equation with real coefficients are $c_1e^{r_1t} + c_2e^{r_2t}$, $(c_1 + c_2t)e^{rt}$ with $r$ real, or $e^{\alpha t}(c_1\cos\beta t + c_2\sin\beta t)$, and none of these is $t\sin 3t$ minus a sinusoid. So $p(3i) = 0$, and since $p$ has real coefficients also $p(-3i) = 0$, so $p(s) = m(s - 3i)(s + 3i) = m(s^2 + 9)$. Thus $b = 0$ and $k = 9m$. By the resonant response formula, $p'(s) = 2ms$ and $p'(3i) = 6mi$, so $z_p = \dfrac{6te^{3it}}{6mi} = -\dfrac{i}{m}te^{3it}$, whose real part is $\dfrac1m t\sin 3t$. Every other solution differs from this by $c_1\cos 3t + c_2\sin 3t$, so the coefficient of $t\sin 3t$ is always $1/m$. It must be 1: $m = 1$, $b = 0$, $k = 9$.

> **Solution 9.15**
>
> (a) The equation is $x' + 0.5x = 0.5(20 + 2t) = 10 + t$. Try $x = At + B$: $A + 0.5At + 0.5B = 10 + t$, so $0.5A = 1$, $A = 2$, and $A + 0.5B = 10$, $B = 16$. So $x_p = 2t + 16 = (20 + 2t) - 4$. In the long run the probe rises at the true rate 2 degrees per second but reads 4 degrees low. Equivalently it shows the true temperature of 2 seconds earlier, since $T(t - 2) = 20 + 2t - 4$: the time lag is $1/0.5 = 2$ seconds and the reading lag is the rate times the time lag.
>
> (b) $x = 2t + 16 + Ce^{-t/2}$ and $x(0) = 16 + C = 20$, so $C = 4$ and $x(t) = 2t + 16 + 4e^{-t/2}$. At $t = 10$: $x = 36 + 4e^{-5} \approx 36.027$, while $T(10) = 40$, so the reading is about $3.973$ degrees low; the transient $4e^{-5} \approx 0.027$ has nearly died out.

> **Solution 9.16**
>
> (a) Let $w = e^{at}u$. Then $w' = e^{at}(u' + au)$ and $w'' = e^{at}(u'' + 2au' + a^2u)$. So
>
> $p(D)w = w'' + bw' + cw = e^{at}\bigl[u'' + (2a + b)u' + (a^2 + ab + c)u\bigr]$.
>
> On the other hand $p(D + a) = (D + a)^2 + b(D + a) + c = D^2 + (2a + b)D + (a^2 + ab + c)$, so $e^{at}p(D + a)u$ is the same expression.
>
> (b) By the exponential-shift rule, $p(D)(te^{at}) = e^{at}p(D + a)t$. Expand the polynomial $p(s + a)$ in powers of $s$: $p(s + a) = p(a) + p'(a)s + (\text{terms in } s^2, s^3, \ldots)$; the constant term is $p(a)$ and the coefficient of $s$ is $p'(a)$ (differentiate $p(s + a)$ with respect to $s$ and put $s = 0$). Applied to $t$, every term with $D^2$ or higher gives 0, $D$ gives 1, and the constant gives $p(a)t$. So $p(D + a)t = p(a)t + p'(a)$, and $p(D)(te^{at}) = \bigl(p(a)t + p'(a)\bigr)e^{at}$.
>
> (c) If $p(a) = 0$, (b) gives $p(D)(te^{at}) = p'(a)e^{at}$. Dividing by $p'(a) \neq 0$ and using linearity, $p(D)\bigl(te^{at}/p'(a)\bigr) = e^{at}$.

> **Solution 9.17**
>
> (a) As polynomials $D\cdot p(D) = p(D)\cdot D$ (both are $s\,p(s)$), so by the multiplication rule $p(D)(Dx) = D\bigl(p(D)x\bigr) = Dq = q'$.
>
> (b) Try $x = At^2 + Bt + C$: $p(D)x = 5At^2 + (4A + 5B)t + (2A + 2B + 5C) = 5t^2$, so $A = 1$, $B = -\tfrac45$, and $2 - \tfrac85 + 5C = 0$ gives $C = -\tfrac{2}{25}$. So $x_p = t^2 - \tfrac45t - \tfrac{2}{25}$. By (a), $x_p' = 2t - \tfrac45$ solves the equation with input $(5t^2)' = 10t$. By linearity, half of it, $t - \tfrac25$, solves the equation with input $5t$, which is the solution found in Section 9.1. (Check: $2 + 2(2t - \tfrac45) + 5(t^2 - \tfrac45t - \tfrac{2}{25}) = 5t^2 + (4 - 4)t + (2 - \tfrac85 - \tfrac25) = 5t^2$.)
>
> (c) For $x' + tx = q$, take $x = 1$: it solves $x' + tx = t$. Its derivative $x' = 0$ solves $x' + tx = 0$, but $q' = 1$. So the derivative of a response is not the response to the derivative. The proof of (a) fails because $D$ does not commute with multiplication by $t$.

## 9.11 Summary

The method of undetermined coefficients turns a differential equation with a polynomial input into a finite system of linear equations. Its justification is a single observation: differentiation lowers the degree of a polynomial, so a constant-coefficient operator $p(D)$ maps polynomials to polynomials of no higher degree, and the coefficient of the top power in $p(D)h$ is $p(0)$ times the top coefficient of $h$. When $p(0) \neq 0$ the system is triangular with $p(0)$ on its diagonal, so it always has exactly one solution. When 0 is a characteristic root of multiplicity $k$, the trial solution must be multiplied by $t^k$, which the substitution $u = x^{(k)}$ explains.

The operator viewpoint makes these calculations, and much more, into algebra. Constant-coefficient operators add, multiply and factor like the polynomials they come from, and they commute; they fail to do so as soon as a coefficient depends on $t$. Two concrete rules describe how they treat exponentials, and together they reduce any input of the form (polynomial) times (real or complex exponential) to polynomial input. The same algebra proves the time invariance of constant-coefficient systems and the generalized exponential response formula.

- **Theorem 9.1.** If $p(0) \neq 0$ and $q$ is a polynomial of degree $n$, then $p(D)x = q$ has exactly one polynomial solution, of degree $n$; find it by equating coefficients from the top power down.
- **What can go wrong.** If $p(s) = s^kr(s)$ with $r(0) \neq 0$, try $t^k$ times a degree-$n$ polynomial; polynomial solutions are then unique only up to adding polynomials of degree less than $k$.
- **Structure.** Solutions of $p(D)x = q$ are $x_p + x_h$ (Theorem 9.3); inputs can be split by superposition.
- **Operator rules.** Sum, linearity, multiplication (and hence commutativity), substitution $p(D)e^{at} = p(a)e^{at}$, exponential shift $p(D)(e^{at}u) = e^{at}p(D + a)u$. All hold for complex $a$.
- **Reduction.** $x = e^{at}u$ solves $p(D)x = e^{at}q$ exactly when $p(D + a)u = q$ (Theorem 9.4).
- **Time invariance.** If $p(D)x = q(t)$ then $p(D)x(t - c) = q(t - c)$; with linearity, one response gives the response to every scaled, delayed copy of the input. It fails for variable coefficients.
- **Generalized ERF.** If $a$ is a root of multiplicity $\nu$, then $x_p = Bt^{\nu}e^{at}/p^{(\nu)}(a)$ solves $p(D)x = Be^{at}$, proved by the exponential-shift rule and $p^{(\nu)}(a) = \nu!\,g(a)$.

What this chapter does not do: the resonance phenomena that the generalized formula describes, including near-resonance, beats and practical resonance with damping, are the subject of Chapter 10; inputs that are periodic but not sinusoidal need Fourier series, and the full use of time invariance (impulse response and convolution) comes later in the course.

## Sources

Course: MIT OpenCourseWare, 18.03SC Differential Equations, Fall 2011, Arthur Mattuck, Haynes Miller and the 18.03SC Fall 2011 team. [Course home page](https://ocw.mit.edu/courses/18-03sc-differential-equations-fall-2011/).

- Session 16 ("Undetermined Coefficients") course notes: Introduction (the method as an intelligent guess; polynomials as approximations); "Polynomial Input: The Method of Undetermined Coefficients" (the basic theorem, the tabular format, the triangular system, Examples 1 to 3); "What Can Go Wrong" (bumping the degree by the order of the lowest derivative).
- Session 16 quizzes "Solutions to Polynomial Input" and "Solutions to Polynomial Input 2" (exactly one versus many polynomial solutions); Exercise 6 is adapted from them.
- Session 16 problem-solving video on undetermined coefficients (the highest power to guess, bumping up, solving from the top coefficient down); Exercise 5 is in its style.
- 18.03SC Practice Problems 13 and solutions (the polynomial solution of a second-order equation by the table method); Exercise 2 is adapted from it.
- Session 17 ("Linear Operators, Time Invariance") course notes: Introduction; "Operators" (operators as functions of functions, $D$, the identity, shift and multiplication operators, composition); "Linear Differential Operators With Constant Coefficients" (the black-box picture); "Operator Rules" (sum, linearity, multiplication, commutativity, substitution and exponential-shift rules, with proofs); "Example" (the remark on complex numbers and $D^3e^{-t}\sin t$ two ways; Exercise 10 is adapted from it); "Time Invariance" (translation invariance and its example); "Proof of the Generalized Exponential Response Formula" (the factorisation $p(D) = q(D)(D - a)^s$, the identity $p^{(s)}(a) = q(a)s!$, and the proof via the exponential-shift rule).
- Lecture 14 transcript (the 18.03 lecture series labelled 2006 in the course corpus), opening part: $p(D)$ as both a formal polynomial and a linear operator, and the table of particular solutions for exponential input. (The rest of that lecture, on resonance, is used in Chapter 10.)
- Problem Set 4, Part I (Sessions 16 and 17) and Part II (Session 16), with solutions: polynomial input with initial conditions (Exercise 3 is adapted), the bumped trial for $y''' + 4y'$, superposition of polynomial and sinusoidal input, polynomial times exponential inputs including a double root (Exercise 12 is adapted), and the substitution $u = x'$ for $x''' - x' = t^2 + 1$ (Exercise 4 is adapted).
- Unit 2 Exam, Problems 2 and 5, with solutions (the substitution $x = ue^{2t}$; time invariance and linearity applied to a resonant solution); Exercises 11 and 14 are adapted from them.
- Final Exam, Problem 4 (one solution of a fixed second-order equation for several inputs); Exercise 13 is adapted from it.
- OCW 18.03SC session pages "Undetermined Coefficients" and "Linear Operators, Linear Time Invariance" (session overviews and lists of materials).

Beyond the course (author-created, not from the course): the rising-support model of Section 9.1 and its force-balance interpretation; the general coefficient formula and the uniqueness argument in the proof of Theorem 9.1; the proof of Theorem 9.2 via the substitution $u = x^{(k)}$ (the course uses the substitution in a problem-set solution but does not state the theorem); Theorem 9.4 as a general statement; the counterexample $x' + tx = 0$ to time invariance; the time-varying comparison system in the interactive i9-2; Exercises 8, 15, 16 and 17; all worked-example numbers.

