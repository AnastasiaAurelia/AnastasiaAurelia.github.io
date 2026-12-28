## 14.1 Turning calculus into algebra

Suppose a lake's fish population decays at rate $k$ per year and a stocking programme adds fish at a constant rate for the first half of every year. Or suppose a damped spring is struck by a hammer at $t = 0$ and then pushed by a force that switches on and off. In each case the right-hand side of the differential equation is a piecewise function, or contains a delta function, and the initial conditions are given at the instant the hammer falls. Undetermined coefficients struggles with such inputs: you must solve on each piece separately and then glue the pieces together by matching values and slopes at every switching time. Chapter 12 gave one answer, Green's formula, which expresses the response as a convolution integral. This chapter gives a second, mechanical answer.

The Laplace transform of Chapter 13 sends a function $f(t)$ to a function $F(s)$ of a new variable $s$. The idea of this chapter is that **differentiation in $t$ becomes multiplication by $s$**. An equation such as $x' + 3x = e^{-t}$ becomes the algebraic equation $(s + 3)X(s) = \ldots$, which we solve by division. We then return to the time side by inverting the transform with the partial-fraction techniques of Chapter 13. Initial conditions are not added at the end; they enter the algebra automatically, in the transformed equation itself. This is the course's method for solving initial value problems (IVPs) for linear time-invariant (LTI) equations $p(D)x = f(t)$, where $D = d/dt$ and $p$ is a polynomial.

Three things have to be established before the method can run:

- A rule that says what the transform of $x'$, $x''$, $\ldots$ is. This is the **t-derivative rule** (Section 14.2); it is where the initial conditions come from.
- Rules for transforms of products with exponentials and with $t$, and for time-delayed signals, so that more inputs can be handled (Sections 14.3 and 14.4).
- A clear statement of what we mean by "the" function with a given transform (Section 14.5).

After solving IVPs (Sections 14.6 and 14.7) we ask what the algebra reveals. Solving $p(D)x = f$ with rest initial conditions gives $X(s) = F(s)/p(s)$. The factor $W(s) = 1/p(s)$ is the **transfer function**, and it is the transform of the unit impulse response of Chapter 12. Because transforms of convolutions are products (Section 14.8), the Laplace transform explains Green's formula and lets us assemble complicated systems from simple parts with block diagrams (Section 14.11).

### What we assume from earlier chapters

The Laplace transform is defined as $F(s) = \mathcal{L}(f) = \int_{0^-}^{\infty} f(t)\,e^{-st}\,dt$, for $s$ large enough that the integral converges. The lower limit $0^-$ means the integral starts just before $t = 0$, so a delta function sitting at $t = 0$ is counted (Chapter 13). We write the transform of a lower-case function with the matching capital letter: $X = \mathcal{L}(x)$, $F = \mathcal{L}(f)$, $W = \mathcal{L}(w)$. We use $u(t)$ for the unit step (Chapter 12), $\delta(t)$ for the delta function, and "rest initial conditions" (rest IC) for the statement that the signal is 0 for $t < 0$, so $x(0^-) = x'(0^-) = \cdots = 0$. The transforms we use most are collected here.

| $f(t)$ for $t > 0$ | $F(s) = \mathcal{L}(f)$ |
|---|---|
| $1$ (or $u(t)$) | $1/s$ |
| $t^n$ | $n!/s^{n+1}$ |
| $e^{at}$ | $1/(s - a)$ |
| $\sin\omega t$ | $\omega/(s^2 + \omega^2)$ |
| $\cos\omega t$ | $s/(s^2 + \omega^2)$ |
| $\delta(t)$ | $1$ |
| $\delta(t - a)$, $a > 0$ | $e^{-as}$ |
| $\dfrac{t\sin\omega t}{2\omega}$ | $s/(s^2 + \omega^2)^2$ |

Besides these entries we rely on linearity, $\mathcal{L}(af + bg) = aF + bG$, and on the **s-shift rule** $\mathcal{L}(e^{rt}f(t)) = F(s - r)$ from Chapter 13 (it is proved again in Section 14.3 because everything below depends on it). The course provides a transform table for these sessions; the entries above are the ones this chapter needs.

## 14.2 The t-derivative rule

### The problem: transforming an unknown function's derivative

To transform the equation $x' + 3x = e^{-t}$ we must know $\mathcal{L}(x')$ in terms of $X = \mathcal{L}(x)$, even though $x$ itself is unknown. The question is: if $F(s)$ is known, what is $\mathcal{L}(f')$?

### Intuition

Think of $e^{at}$, whose Laplace transform is $1/(s - a)$. Differentiating $e^{at}$ multiplies the function by $a$, so by linearity the transform of the derivative is $a/(s - a)$. Compare with $s \cdot \frac{1}{s - a} = \frac{s}{s - a} = 1 + \frac{a}{s - a}$. The two differ by exactly 1, which is $f(0)$ for $f = e^{at}$. So the rule "differentiation becomes multiplication by $s$" is right up to a correction coming from the starting value. Where this analogy fails is exactly in that correction term: it is not zero unless the function starts at rest.

### Statement and proof

> **Theorem 14.1 (t-derivative rule)**
>
> Let $f$ have exponential order, so that $f(t)e^{-st} \to 0$ as $t \to \infty$ for $\operatorname{Re}(s)$ large enough, and let $f'$ be its *generalized derivative*, which includes a delta function wherever $f$ jumps (Chapter 12). With $F = \mathcal{L}(f)$,
>
> $\displaystyle \mathcal{L}(f') = sF(s) - f(0^-).$

**Proof.** Start from the definition and integrate by parts with $U = e^{-st}$ and $V' = f'(t)$, so that $U' = -se^{-st}$ and $V = f(t)$:

$$
\mathcal{L}(f') = \int_{0^-}^{\infty} f'(t)\,e^{-st}\,dt = \Big[f(t)\,e^{-st}\Big]_{0^-}^{\infty} + s\int_{0^-}^{\infty} f(t)\,e^{-st}\,dt .
$$

At the upper limit $f(t)e^{-st} \to 0$ by the exponential-order assumption. At the lower limit the bracket gives $-f(0^-)\,e^{0} = -f(0^-)$. The remaining integral is by definition $F(s)$. Hence $\mathcal{L}(f') = -f(0^-) + sF(s)$. ∎

The course notes that the integration by parts is obviously valid when $f'$ is continuous at 0, and that the result still holds, though they do not prove it, when $f'$ is a generalized function. The example with the unit step below shows it in action.

Apply the rule to $f'$ in place of $f$. Writing $f''$ for the derivative of $f'$,

$$
\mathcal{L}(f'') = s\,\mathcal{L}(f') - f'(0^-) = s\big(sF(s) - f(0^-)\big) - f'(0^-) = s^2F(s) - s\,f(0^-) - f'(0^-).
$$

Repeating this $n$ times gives the general form.

> **Key idea: the derivative rules**
>
> $\displaystyle \begin{aligned} \mathcal{L}(f') &= sF(s) - f(0^-),\\ \mathcal{L}(f'') &= s^2F(s) - s\,f(0^-) - f'(0^-),\\ \mathcal{L}(f^{(n)}) &= s^nF(s) - s^{n-1}f(0^-) - s^{n-2}f'(0^-) - \cdots - f^{(n-1)}(0^-). \end{aligned}$

The course calls the terms involving $f(0^-)$, $f'(0^-)$, $\ldots$ the "annoying terms". Look at the pattern: from one annoying term to the next, the power of $s$ goes down by one while the order of the derivative evaluated at $0^-$ goes up by one, so in every term (power of $s$) + (order of the derivative) $= n - 1$. For example, with $n = 3$ the terms are $s^2f(0^-)$, $s\,f'(0^-)$ and $f''(0^-)$: $2 + 0 = 1 + 1 = 0 + 2 = 2$. When the signal has rest initial conditions every annoying term vanishes and the rule collapses to "$d/dt$ becomes multiplication by $s$": $\mathcal{L}(f^{(n)}) = s^nF(s)$.

### Why the lower limit is $0^-$ and not $0$

The limit $0^-$ is not a technicality. Suppose a signal jumps at $t = 0$, such as $f = u(t)$. Then $f(0^-) = 0$ but $f(0^+) = 1$. The generalized derivative of $u$ is $\delta(t)$ (Chapter 12), whose transform is 1. The rule with $0^-$ gives $s \cdot \frac{1}{s} - 0 = 1$, which is correct. Using $f(0^+) = 1$ would have given $s\cdot\frac1s - 1 = 0$ and would have lost the delta function. So the starting value in the formula is the value *before* any input arrives at $t = 0$. The course uses this to impose initial conditions at $t = 0^-$ when inputs may contain $\delta(t)$. If the input contains no delta function, the output does not jump and $x(0^-) = x(0) = x(0^+)$ (the course's remark in Example 5 of its IVP notes), so one may write $x(0)$ without ambiguity.

> **Worked example 14.1: three checks of the derivative rule**
>
> *(a)* $f(t) = e^{3t}$. Directly, $f' = 3e^{3t}$, so $\mathcal{L}(f') = 3/(s - 3)$. By the rule, $F = 1/(s - 3)$ and $f(0^-) = 1$, so $\mathcal{L}(f') = \frac{s}{s - 3} - 1 = \frac{s - (s - 3)}{s - 3} = \frac{3}{s - 3}$. They agree.
>
> *(b)* $f = u(t)$. Directly $f' = \delta$ and $\mathcal{L}(\delta) = 1$. By the rule, $s\cdot\frac1s - u(0^-) = 1 - 0 = 1$.
>
> *(c)* $f(t) = t^3 - 2t + 1$ and $\mathcal{L}(f'')$. Directly, $f'' = 6t$, so $\mathcal{L}(f'') = 6/s^2$. By the rule, $F = 6/s^4 - 2/s^2 + 1/s$, $f(0^-) = 1$ and $f'(0^-) = -2$, so $\mathcal{L}(f'') = s^2F - s\cdot 1 - (-2) = \frac{6}{s^2} - 2 + s - s + 2 = \frac{6}{s^2}$. The annoying terms $-s$ and $+2$ are exactly what cancels the unwanted pieces $-2$ and $+s$ that came from $s^2F$.

### A third-order example with all the annoying terms

Solve $y''' - y'' = 0$ with $y(0) = 1$, $y'(0) = 2$, $y''(0) = 3$. Transform each term using the general rule with $n = 3$ and $n = 2$:

$$
\big(s^3Y - s^2\cdot 1 - s\cdot 2 - 3\big) - \big(s^2Y - s\cdot 1 - 2\big) = 0 .
$$

Collect the $Y$ terms on the left and the rest on the right: $(s^3 - s^2)Y = s^2 + 2s + 3 - s - 2 = s^2 + s + 1$. So $Y(s) = \dfrac{s^2 + s + 1}{s^2(s - 1)}$. Partial fractions: write $Y = \frac{A}{s} + \frac{B}{s^2} + \frac{C}{s - 1}$. Cover-up (multiply by $s - 1$ and set $s = 1$) gives $C = 3/1 = 3$. Multiply by $s^2$ and set $s = 0$: $B = 1/(-1) = -1$. Comparing the coefficient of $s^2$ in $s^2 + s + 1 = As(s - 1) + B(s - 1) + Cs^2$ gives $A + C = 1$, so $A = -2$. Inverting, $y(t) = -2 - t + 3e^t$. Check: $y(0) = -2 + 3 = 1$; $y' = -1 + 3e^t$ gives $y'(0) = 2$; $y'' = 3e^t$ gives $y''(0) = 3$; and $y''' - y'' = 3e^t - 3e^t = 0$. The method delivered all three initial conditions without a single constant to fit.

## 14.3 The s-shift and s-derivative rules

### The s-shift rule

Chapter 13 introduced (Theorem 13.4, there written with $z$ in place of $r$) $\mathcal{L}(e^{rt}f(t)) = F(s - r)$. The proof is one line, and worth seeing because it explains the name:

$$
\mathcal{L}(e^{rt}f(t)) = \int_{0^-}^{\infty} e^{rt}f(t)\,e^{-st}\,dt = \int_{0^-}^{\infty} f(t)\,e^{-(s - r)t}\,dt = F(s - r).
$$

Multiplying by an exponential on the time side *shifts the graph of $F$* to the right by $r$ on the $s$ side. Its main use in this chapter is at the end of a calculation. When a denominator has a complex pair of roots we complete the square, which exposes a shifted $s$:

$$
s^2 + 2s + 5 = (s + 1)^2 + 4 .
$$

Then $\dfrac{1}{(s + 1)^2 + 4}$ is $G(s + 1)$ with $G(s) = \dfrac{1}{s^2 + 4}$, whose inverse is $\frac12\sin 2t$, so the inverse of the shifted function is $e^{-t}\cdot\frac12\sin 2t$. Numerical sanity check: at $s = 1$ the transform $\mathcal{L}\big(\frac12 e^{-t}\sin 2t\big)$ should be $\frac{1}{(1 + 1)^2 + 4} = \frac18$.

### The s-derivative rule

If differentiating in $t$ multiplies by $s$, the symmetry of the formulas suggests that multiplying by $t$ should differentiate in $s$. This is true, with a minus sign.

> **Theorem 14.2 (s-derivative rule)**
>
> $\displaystyle \mathcal{L}(t\,f(t)) = -F'(s), \qquad \mathcal{L}(t^n f(t)) = (-1)^n F^{(n)}(s).$

**Proof.** Differentiate $F(s) = \int_{0^-}^{\infty} f(t)e^{-st}\,dt$ with respect to $s$ inside the integral (allowed for $s$ in the region of convergence). Since $\frac{d}{ds}e^{-st} = -t\,e^{-st}$,

$$
F'(s) = \int_{0^-}^{\infty} \big(-t\big) f(t)\,e^{-st}\,dt = -\mathcal{L}(t f(t)).
$$

Applying this $n$ times gives the second formula, each application bringing out one factor $-t$. ∎

> **Worked example 14.2: new table entries from old ones**
>
> *(a)* $f = 1$, $F = 1/s$. Then $\mathcal{L}(t) = -F' = -(-1/s^2) = 1/s^2$, which we already knew.
>
> *(b)* $f = e^{at}$, $F = (s - a)^{-1}$. Then $\mathcal{L}(te^{at}) = -F' = (s - a)^{-2}$. Differentiating again, $F'' = 2(s - a)^{-3}$, so $\mathcal{L}(t^2e^{at}) = F'' = 2/(s - a)^3$. The pattern is $\mathcal{L}(t^ne^{at}) = n!/(s - a)^{n+1}$, which also follows from the s-shift rule applied to $\mathcal{L}(t^n) = n!/s^{n+1}$. For $a = -3$, $n = 2$ the value is $2/(s + 3)^3$.
>
> *(c)* $f = \sin\omega t$, $F = \omega/(s^2 + \omega^2)$. Then $F' = -2\omega s/(s^2 + \omega^2)^2$, so $\mathcal{L}(t\sin\omega t) = \dfrac{2\omega s}{(s^2 + \omega^2)^2}$. Dividing by $2\omega$ gives the table entry $\mathcal{L}\big(\frac{t\sin\omega t}{2\omega}\big) = \dfrac{s}{(s^2 + \omega^2)^2}$ used in resonance problems, now with a three-line proof instead of partial fractions with complex factors.
>
> *(d)* Combining the two shift rules, $\mathcal{L}(e^{-t}\cos 3t) = \dfrac{s + 1}{(s + 1)^2 + 9}$, since $\mathcal{L}(\cos 3t) = s/(s^2 + 9)$ and $s$ is replaced by $s - (-1) = s + 1$.

The two rules are mirror images, and it helps to have the whole dictionary in view:

| operation on $f(t)$ | effect on $F(s)$ |
|---|---|
| differentiate: $f'$ | multiply by $s$, subtract $f(0^-)$ |
| multiply by $e^{rt}$ | replace $s$ by $s - r$ |
| multiply by $t$ | take $-F'(s)$ |
| delay by $a$ (next section) | multiply by $e^{-as}$ |

## 14.4 The t-translation rule

### The problem: signals that start late

An input may begin at $t = a > 0$, and a response to an input that arrives at time $a$ starts at time $a$. Time invariance (Chapter 9) gives the physics: if the unit impulse response of $x' + 3x = f$ is $w(t) = u(t)e^{-3t}$, then delaying the kick by 2 time units delays the response by 2. That is, the solution of $x' + 3x = \delta(t - 2)$ with rest IC is

$$
x(t) = w(t - 2) = u(t - 2)\,e^{-3(t - 2)} = \begin{cases} 0 & t < 2,\\ e^{-3(t - 2)} & t > 2.\end{cases}
$$

The figure shows the two graphs. Notice that the shifted curve is the same shape as the original, just slid to the right by 2, and it is zero until the kick arrives.

<!-- visual:f14-1 -->

What does the Laplace transform do to such a shift? Transform the equation: $\mathcal{L}(\delta(t - 2)) = e^{-2s}$, so $(s + 3)X(s) = e^{-2s}$ and $X(s) = e^{-2s}\cdot\frac{1}{s + 3} = e^{-2s}W(s)$. A delay of 2 on the time side is multiplication by $e^{-2s}$ on the $s$ side. This is the rule below with $a = 2$.

### Statement

> **Theorem 14.3 (t-translation rule)**
>
> For $a > 0$,
>
> $\displaystyle \mathcal{L}\big(u(t - a)\,f(t - a)\big) = e^{-as}F(s), \qquad \mathcal{L}\big(u(t - a)\,f(t)\big) = e^{-as}\,\mathcal{L}\big(f(t + a)\big).$
>
> In particular $\mathcal{L}(u(t - a)) = e^{-as}/s$ and $\mathcal{L}(\delta(t - a)) = e^{-as}$.

**Proof of the first form.** The factor $u(t - a)$ is 0 for $t < a$, so the integral starts at $a^-$ (just before $a$, so that a delta function of $f(t - a)$ sitting at $t = a$ is counted, exactly as $0^-$ counts one at $t = 0$). Substitute $\tau = t - a$, so $t = \tau + a$, $dt = d\tau$, and $t = a^-$ becomes $\tau = 0^-$:

$$
\int_{0^-}^{\infty} u(t - a)\,f(t - a)\,e^{-st}\,dt = \int_{a^-}^{\infty} f(t - a)\,e^{-st}\,dt = \int_{0^-}^{\infty} f(\tau)\,e^{-s(\tau + a)}\,d\tau = e^{-as}\int_{0^-}^{\infty} f(\tau)\,e^{-s\tau}\,d\tau = e^{-as}F(s).
$$

Taking $f = 1$ gives $\mathcal{L}(u(t - a)) = e^{-as}/s$, and taking $f = \delta$ (so that $u(t - a)\delta(t - a)$ is just $\delta(t - a)$) gives $\mathcal{L}(\delta(t - a)) = e^{-as}\cdot 1$.

**Proof of the second form.** Define $g(t) = f(t + a)$, so that $f(t) = g(t - a)$ and $G(s) = \mathcal{L}(f(t + a))$. The first form applied to $g$ gives $\mathcal{L}(u(t - a)g(t - a)) = e^{-as}G(s)$, which is the claim. ∎

The first form is the natural one for inverting: $\mathcal{L}^{-1}\big(e^{-as}F(s)\big) = u(t - a)f(t - a)$. The second form is what you use to transform a function that is given in terms of $t$ and merely switched on at $a$. Notice the symmetry with the s-shift: an exponential factor on the time side shifts the $s$ side, and a shift on the time side produces an exponential factor on the $s$ side. A common error is to write $\mathcal{L}(u(t - a)f(t))$ as $e^{-as}F(s)$; the second form shows that you must first replace $t$ by $t + a$ inside $f$.

> **Worked example 14.3: transforming and inverting with t-translation**
>
> *(a)* $f(t) = u(t - 3)\,t$. The second form with $a = 3$ needs $\mathcal{L}(t + 3) = \frac{1}{s^2} + \frac{3}{s}$. So $F(s) = e^{-3s}\big(\frac{1}{s^2} + \frac3s\big)$.
>
> *(b)* $f(t) = 0$ for $t < 1$ and $f(t) = t^2$ for $t > 1$. In u-format, $f = u(t - 1)\,t^2$. Then $\mathcal{L}\big((t + 1)^2\big) = \mathcal{L}(t^2 + 2t + 1) = \frac{2}{s^3} + \frac{2}{s^2} + \frac1s$, so $F(s) = e^{-s}\big(\frac2{s^3} + \frac2{s^2} + \frac1s\big)$.
>
> *(c)* A half-wave. $f(t) = \sin t$ for $0 < t < \pi$ and $0$ otherwise. In u-format, $f = \sin t\,\big(u(t) - u(t - \pi)\big)$. Because $\sin(t - \pi) = -\sin t$, we have $-\sin t\,u(t - \pi) = \sin(t - \pi)\,u(t - \pi)$, so $f = \sin t\,u(t) + \sin(t - \pi)\,u(t - \pi)$ and the first form gives $F(s) = \dfrac{1 + e^{-\pi s}}{s^2 + 1}$. Check at $s = 1$: $\int_0^\pi \sin t\,e^{-t}\,dt = \frac{1 + e^{-\pi}}{2} = 0.5216$, and $F(1) = \frac{1 + e^{-\pi}}{2}$ as well.
>
> *(d)* Inverse. Find $\mathcal{L}^{-1}\Big(\dfrac{e^{-3s}}{s^2 + 2s + 5}\Big)$. The factor $e^{-3s}$ is set aside. Without it, $\dfrac{1}{s^2 + 2s + 5} = \dfrac{1}{(s + 1)^2 + 4}$ is the transform of $f(t) = \frac12 e^{-t}\sin 2t$ by the s-shift rule. The first form then gives $u(t - 3)\,f(t - 3) = \tfrac12\,u(t - 3)\,e^{-(t - 3)}\sin\big(2(t - 3)\big)$.

When a piecewise input is given in "cases" form, the first job is to convert it into u-format (a sum of terms $u(t - a)\times$ something), because that is the form the rule transforms. A rectangular pulse of height $h$ on $a < t < b$ is $h\big(u(t - a) - u(t - b)\big)$ with transform $h\,\dfrac{e^{-as} - e^{-bs}}{s}$.

## 14.5 What "the inverse transform" means

### The problem: two functions, one transform

The inverse transform is not quite a function-to-function map. The unit step $u(t)$ and the constant $1$ differ for $t < 0$, but the Laplace integral only sees $t \ge 0^-$ and both give $1/s$. So when we write $\mathcal{L}^{-1}(1/s)$, is the answer $1$ or $u(t)$?

### Definition

The course's answer is: either; the transform tells you about $t > 0$ and nothing more. For a function $F(s)$ the course allows any $f(t)$ to be called $\mathcal{L}^{-1}(F)$ provided:

1. $f$ may be a generalized function.
2. $f$ is defined on $(0, \infty)$, except possibly at a discrete set of points where it jumps or is singular (a delta function).
3. $f$ may have a singular part at $t = 0$.
4. $\mathcal{L}(f) = F$.
5. The inverse says nothing about $f(0^-), f'(0^-), \ldots$, nor about $f(t)$ for $t < 0$. Those values "are either irrelevant or must be determined by other means".

Point 5 is why the rest initial conditions of the unit impulse response must be stated separately. When we find that $\mathcal{L}^{-1}\big(\frac{1}{s + 3}\big) = e^{-3t}$ for $t > 0$, the full impulse response is $w(t) = u(t)e^{-3t}$ only because the definition of unit impulse response includes rest IC, and so the response is zero for $t < 0$. The transform method gave us $t > 0$; the definition gave us $t < 0$.

### Removable discontinuities

A second ambiguity: change a function at a single point. The functions $f_1(t) = 1$ and the same function with $f(a)$ redefined as, say, 5, have the same Laplace transform $1/s$, because the integral is an area and one point has no area. By the definition above, both could be called $\mathcal{L}^{-1}(1/s)$. A discontinuity that can be repaired by redefining the value at one point is called **removable**: if $f(a^-) = f(a^+) = b$ then setting $f(a) = b$ makes $f$ continuous at $a$. The course adopts the convention that signals have **no removable discontinuities**. They may have jump discontinuities and delta functions, which are idealisations of real signals, but a physical quantity does not misbehave at one isolated instant. With this convention, and with the understanding that we only ask about $t > 0$, the inverse transform is, for our purposes, unique.

> **Key idea: the inverse transform**
>
> $\mathcal{L}^{-1}(F)$ is determined for $t > 0$, except for the values at isolated points: removable discontinuities are excluded by convention, and at a jump the value at the jump instant itself is left unspecified (only the limits from the two sides matter). It never determines anything about $t < 0$, which comes from the problem: rest initial conditions say it is zero, and a specified initial value $x(0^-)$ is part of the data.

## 14.6 Solving initial value problems

### The method

Take an IVP for $p(D)x = f(t)$, with initial values given at $t = 0^-$. The method has four steps.

1. **Transform** both sides of the equation, using the t-derivative rule for each derivative of $x$, linearity, and the table for $f$. Write $X = \mathcal{L}(x)$.
2. **Solve** the resulting algebraic equation for $X(s)$.
3. **Decompose** $X(s)$ into pieces on the table, by completing squares and partial fractions (cover-up where it applies).
4. **Invert** term by term, using the s-shift and t-translation rules where needed. The answer is valid for $t > 0$; the problem's initial data tell you what happens before.

The figure shows the route. The solid left side is the path you would have to take by hand in the time domain; the Laplace route goes down, across and up, and the middle crossing is pure algebra.

<!-- visual:f14-2 -->

A structural fact falls out of step 1. For a second-order equation $p(D) = a_2D^2 + a_1D + a_0$ with initial values $x(0^-) = x_0$, $x'(0^-) = v_0$, the transformed equation is

$$
\big(a_2s^2 + a_1s + a_0\big)X(s) = F(s) + a_2\,(s\,x_0 + v_0) + a_1\,x_0 ,
$$

that is, $p(s)X(s) = F(s) + (\text{a polynomial in } s \text{ built from the initial data})$. Hence

$$
X(s) = \frac{F(s)}{p(s)} + \frac{\text{initial-data polynomial}}{p(s)} .
$$

The first term is the response to the input with rest initial conditions; the second is the response of the unforced system to the initial data. Both have the characteristic polynomial $p(s)$ in the denominator, which the course points out in every example ("once again you saw the characteristic polynomial appearing"). The factor in front of $X(s)$ is always exactly $p(s)$.

> **Worked example 14.4: a first-order IVP, with and without rest**
>
> Solve $x' + 5x = e^{-2t}$ with $x(0^-) = 3$.
>
> *Transform.* $\big(sX - 3\big) + 5X = \dfrac{1}{s + 2}$. *Solve.* $(s + 5)X = 3 + \dfrac1{s + 2}$, so
>
> $\displaystyle X(s) = \frac{3}{s + 5} + \frac{1}{(s + 2)(s + 5)} .$
>
> *Decompose.* By cover-up, $\dfrac{1}{(s + 2)(s + 5)} = \dfrac{1/3}{s + 2} - \dfrac{1/3}{s + 5}$: at $s = -2$ the other factor is $3$, and at $s = -5$ it is $-3$.
>
> *Invert.* $x(t) = 3e^{-5t} + \tfrac13e^{-2t} - \tfrac13e^{-5t} = \tfrac13e^{-2t} + \tfrac83e^{-5t}$ for $t > 0$.
>
> *Check.* $x(0) = \frac13 + \frac83 = 3$. Also $x' + 5x = -\frac23e^{-2t} - \frac{40}3e^{-5t} + \frac53e^{-2t} + \frac{40}3e^{-5t} = e^{-2t}$.
>
> *Reading the answer.* The term $\frac13e^{-2t}$ is the exponential-response-formula particular solution: $\frac{1}{p(-2)} = \frac1{-2 + 5} = \frac13$. The term $\frac83e^{-5t}$ is the homogeneous solution, whose size was fixed to match the initial value. With rest initial conditions the same method gives $X = \frac{1}{(s + 2)(s + 5)}$ and $x = \frac13(e^{-2t} - e^{-5t})$, which starts at 0.

> **Worked example 14.5: a second-order IVP with a complex pair**
>
> Solve $y'' + 2y' + 5y = 5$ with $y(0^-) = 0$, $y'(0^-) = 2$.
>
> *Transform.* $\big(s^2Y - s\cdot 0 - 2\big) + 2\big(sY - 0\big) + 5Y = \dfrac5s$. *Solve.* $(s^2 + 2s + 5)Y = 2 + \dfrac5s = \dfrac{2s + 5}{s}$, so $Y = \dfrac{2s + 5}{s\,(s^2 + 2s + 5)}$.
>
> *Decompose.* The quadratic has roots $-1 \pm 2i$, so no real linear factors: write $\dfrac{A}{s} + \dfrac{Bs + C}{s^2 + 2s + 5}$. Cover-up gives $A = \frac55 = 1$. From $2s + 5 = (s^2 + 2s + 5) + (Bs + C)s$ we read off: the $s^2$ coefficients give $0 = 1 + B$, so $B = -1$; the $s$ coefficients give $2 = 2 + C$, so $C = 0$. Hence
>
> $\displaystyle Y = \frac1s - \frac{s}{(s + 1)^2 + 4} = \frac1s - \frac{s + 1}{(s + 1)^2 + 4} + \frac{1}{(s + 1)^2 + 4},$
>
> where we wrote $s = (s + 1) - 1$ in the numerator so that every piece is a shifted table entry.
>
> *Invert.* $y(t) = 1 - e^{-t}\cos 2t + \tfrac12e^{-t}\sin 2t$ for $t > 0$.
>
> *Check.* $y(0) = 1 - 1 = 0$. The derivative is $y' = e^{-t}\cos 2t + 2e^{-t}\sin 2t - \frac12e^{-t}\sin 2t + e^{-t}\cos 2t$, and $y'(0) = 1 + 1 = 2$. As $t \to \infty$, $y \to 1$, which is the constant solution $5y = 5$.

> **Worked example 14.6: a polynomial input**
>
> Solve $y' - 3y = 6t$ with $y(0) = 2$. The input contains no delta, so the output cannot jump and $y(0^-) = y(0) = 2$.
>
> *Transform and solve.* $(sY - 2) - 3Y = \dfrac{6}{s^2}$, so $Y = \dfrac{2}{s - 3} + \dfrac{6}{s^2(s - 3)}$.
>
> *Decompose.* $\dfrac{6}{s^2(s - 3)} = \dfrac{A}{s} + \dfrac{B}{s^2} + \dfrac{C}{s - 3}$. Cover-up: $C = \frac{6}{9} = \frac23$ and $B = \frac{6}{-3} = -2$. Letting $s \to \infty$ after multiplying by $s$ shows $A + C = 0$, so $A = -\frac23$.
>
> *Invert.* $y(t) = 2e^{3t} + \tfrac23e^{3t} - 2t - \tfrac23 = \tfrac83e^{3t} - 2t - \tfrac23$.
>
> *Check.* $y(0) = \frac83 - \frac23 = 2$. And $y' - 3y = 8e^{3t} - 2 - 8e^{3t} + 6t + 2 = 6t$.

> **Worked example 14.7: pure resonance, without guessing**
>
> Solve $x'' + 9x = \cos 3t$ with rest initial conditions. The input has the natural frequency 3, so undetermined coefficients with the naive guess $A\cos 3t + B\sin 3t$ fails (Chapter 10).
>
> *Transform.* $(s^2 + 9)X = \dfrac{s}{s^2 + 9}$, so $X(s) = \dfrac{s}{(s^2 + 9)^2}$. This is exactly the repeated-quadratic entry with $\omega = 3$:
>
> $\displaystyle \mathcal{L}\Big(\frac{t\sin 3t}{6}\Big) = \frac{s}{(s^2 + 9)^2}.$
>
> So $x(t) = \tfrac16\,t\sin 3t$ for $t > 0$.
>
> *Check.* $x'' = \frac16\big(6\cos 3t - 9t\sin 3t\big) = \cos 3t - \frac32t\sin 3t$, and $9x = \frac32t\sin 3t$, so $x'' + 9x = \cos 3t$. Also $x(0) = 0$ and $x'(0) = \frac16(\sin 0 + 0) = 0$.
>
> The linearly growing amplitude is resonance. The transform method found it with no special case: the double factor $(s^2 + 9)^2$ in the denominator is what produces the factor $t$. The course remarks that this logic can be run backwards, giving yet another proof of the table entry.

> **Worked example 14.8: impulse responses and delta inputs**
>
> *(a)* The unit impulse response of $p(D) = D^2 + 2D + 10$ solves $w'' + 2w' + 10w = \delta(t)$ with rest IC. All annoying terms vanish: $(s^2 + 2s + 10)W = 1$. Completing the square, $s^2 + 2s + 10 = (s + 1)^2 + 9$, so $W = \dfrac{1}{(s + 1)^2 + 9} = \dfrac13\cdot\dfrac{3}{(s + 1)^2 + 9}$. Inverting with the s-shift rule, and using rest IC for $t < 0$:
>
> $\displaystyle w(t) = \tfrac13\,u(t)\,e^{-t}\sin 3t .$
>
> The "post-initial conditions" come out of the calculation without any thought about what a delta does at $t = 0$: $w(0^+) = 0$ and $w'(0^+) = \frac13\cdot 3 = 1$. Since $w'(0^-) = 0$, the delta function made the *velocity* jump by 1 unit (compare Chapter 12, where we derived $w'(0^+) = 1/m$ with $m = 1$ here).
>
> *(b)* A delayed delta. Solve $x' + 3x = 2\delta(t - 1)$ with rest IC. Then $(s + 3)X = 2e^{-s}$, so $X = e^{-s}\dfrac{2}{s + 3}$. Since $\mathcal{L}^{-1}\big(\frac{2}{s + 3}\big) = 2e^{-3t}$, the t-translation rule gives $x(t) = 2\,u(t - 1)\,e^{-3(t - 1)}$: nothing until $t = 1$, then a jump to 2 and exponential decay.
>
> *(c)* A delta at $0$ with a non-zero initial value. $x' + 3x = \delta(t)$ with $x(0^-) = 4$ gives $(s + 3)X = 4 + 1$, so $x = 5e^{-3t}$ for $t > 0$. The state before the kick is 4; the kick adds 1.

### Why the method works, and when it is not the best method

The method works because a linear equation with constant coefficients is turned into an algebraic equation, the transform is one-to-one on the functions we care about (Section 14.5), and the transform table plus the shift rules cover inputs built from polynomials, exponentials, sinusoids, steps and deltas. Do not conclude that it is always the shortest route. For $y'' + 2y' + 5y = 5$ you could see the particular solution $y = 1$ immediately and fit two constants. The course itself says that "some IVP's are more easily solved by other techniques", and its main claim for the Laplace method is generality: piecewise inputs, deltas, initial values at $0^-$, and (Section 14.9) a complete description of the system. For higher-order equations the algebra is the same, only the polynomial $p(s)$ is longer, and a degree-4 partial fraction decomposition (as in Problem Set 7, Part I, Problem 7) is laborious by hand but not conceptually harder.

## 14.7 Longer examples: stocking a lake

The course's long example puts the whole machinery to work on one model. A lake's fish population $x(t)$ decays exponentially at rate $k$ per year when nothing is added. A stocking programme adds fish at a rate $f(t)$ (fish per year). The model is

$$
x' + kx = f(t), \qquad x(0^-) = A ,
$$

where $A$ is the initial population. In the scenarios below the stocking, when it is on, runs at a constant rate $r$. Take $k = 2$ per year, $r = 6$ (thousand fish per year) and $A = 1$ (thousand fish). The Laplace transform of the equation gives, for any input,

$$
X(s) = \frac{A}{s + k} + \frac{F(s)}{s + k}.
$$

The first term inverts to $Ae^{-kt}$, the natural decay. Everything interesting is in $F$. We look at three inputs.

### Scenario 1: stock for half a year, then the funding ends

The input is $f(t) = r$ for $0 < t < \frac12$ and $0$ afterwards. In u-format, $f = r\big(1 - u(t - \frac12)\big)$, so $F(s) = \dfrac rs\big(1 - e^{-s/2}\big)$. Then

$$
X(s) = \frac{A}{s + k} + \frac{r}{s(s + k)}\big(1 - e^{-s/2}\big).
$$

Temporarily ignore $e^{-s/2}$ and decompose $\dfrac{r}{s(s + k)} = \dfrac rk\Big(\dfrac1s - \dfrac1{s + k}\Big)$, whose inverse is $\frac rk\big(1 - e^{-kt}\big)$. The factor $e^{-s/2}$ is then restored by the t-translation rule, which delays the whole term by $\frac12$:

$$
x(t) = Ae^{-kt} + \frac rk\big(1 - e^{-kt}\big) - u\big(t - \tfrac12\big)\,\frac rk\Big(1 - e^{-k(t - 1/2)}\Big).
$$

In cases form: for $0 < t < \frac12$, $x = Ae^{-kt} + \frac rk(1 - e^{-kt})$, a rise toward $r/k$; for $t > \frac12$, $x = Ae^{-kt} - \frac rk\big(e^{-kt} - e^{-k(t - 1/2)}\big)$, a decay.

> **Worked example 14.9: Scenario 1 with numbers**
>
> With $k = 2$, $r = 6$, $A = 1$ the stocking-phase formula is $x = e^{-2t} + 3(1 - e^{-2t}) = 3 - 2e^{-2t}$. At $t = \frac12$ the population is $x = 3 - 2e^{-1} = 2.2642$. For $t > \frac12$, subtracting the delayed term gives
>
> $\displaystyle x = e^{-2t} + 3\big(1 - e^{-2t}\big) - 3\big(1 - e^{-2t + 1}\big) = e^{-2t} - 3e^{-2t} + 3e\,e^{-2t} = \big(1 + 3(e - 1)\big)e^{-2t},$
>
> where $e^{-2(t - 1/2)} = e^{1}e^{-2t}$ was used. The constant is $1 + 3(e - 1) = 6.1548$, so $x(1) = 6.1548\,e^{-2} = 0.8330$. This agrees with letting the value $2.2642$ at $t = \frac12$ decay for another half year: $2.2642\,e^{-1} = 0.8330$.

### Scenario 2: stock during the first half of every year

Now the input is on during $0 < t < \frac12$, off during $\frac12 < t < 1$, on during $1 < t < \frac32$, and so on. In u-format,

$$
f(t) = r\Big(1 - u(t - \tfrac12) + u(t - 1) - u(t - \tfrac32) + \cdots\Big),
$$

so $F(s) = \dfrac rs\big(1 - e^{-s/2} + e^{-s} - e^{-3s/2} + \cdots\big)$ (term by term, for $s$ large enough that the series converges). Only the input has changed, so $X(s) = \frac{A}{s + k} + \frac{r}{s(s + k)}\big(1 - e^{-s/2} + e^{-s} - \cdots\big)$, and each term inverts exactly as in Scenario 1, delayed by a multiple of $\frac12$. After $n$ complete years this gives, for $n < t < n + \frac12$,

$$
x(t) = Ae^{-kt} + \frac rk - \frac rke^{-kt}\Big(1 - e^{k/2} + e^{k} - \cdots + e^{nk}\Big).
$$

The constant $r/k$ appears only during stocking periods, as the course points out. The expression is long and hard to read. What matters is the pattern the numbers show: the population does not simply grow without limit. It saws up and down and settles into a periodic cycle, because the decay between stockings removes about as much as the next stocking adds.

### Scenario 3: a single dump of fish once a year

The course tidies the previous scenario by using the observation that impulsive inputs give simpler outputs. Suppose that once a year, at $t = 0, 1, 2, \ldots$, an amount $r/2$ is dumped all at once (the same average stocking as Scenario 2: $r$ for half the time). This is an *impulse train*:

$$
f(t) = \frac r2\big(\delta(t) + \delta(t - 1) + \delta(t - 2) + \cdots\big), \qquad F(s) = \frac r2\big(1 + e^{-s} + e^{-2s} + \cdots\big).
$$

Delta functions do not add new factors to the partial fractions, so

$$
X(s) = \frac{A}{s + k} + \frac{r}{2(s + k)}\big(1 + e^{-s} + e^{-2s} + \cdots\big).
$$

Since $\mathcal{L}^{-1}\big(\frac{1}{s + k}\big) = e^{-kt}$, the t-translation rule gives $\mathcal{L}^{-1}\Big(\dfrac{e^{-ns}}{s + k}\Big) = u(t - n)e^{-k(t - n)}$, and therefore

$$
x(t) = Ae^{-kt} + \frac r2\Big(e^{-kt} + u(t - 1)e^{-k(t - 1)} + u(t - 2)e^{-k(t - 2)} + \cdots\Big).
$$

Each dump adds a decaying exponential, started at the dump time. This is Green's formula in a nutshell: the response to an input made of impulses is the sum of delayed impulse responses.

### Where does the system settle?

The figure shows the three scenarios with $k = 2$, $r = 6$, $A = 1$.

<!-- visual:f14-4 -->

In the top panel the single half-year of stocking raises the population to $2.2642$ and then lets it decay to nothing. In the middle panel (periodic stocking) the curve rises and falls in a rounded zigzag and settles into a cycle. In the bottom panel (impulse train) the curve jumps at every dump and decays in between. After a few years the two repeating patterns differ in shape but not in their average.

We can compute the repeating cycles exactly, using the formulas.

*Impulse train.* In the long run, let $M$ be the value just after a dump. One year later, just before the next dump, it has decayed to $Me^{-k}$, and the next dump adds $r/2$, so $M = Me^{-k} + \frac r2$, which gives

$$
M = \frac{r/2}{1 - e^{-k}}, \qquad m = Me^{-k} \quad(\text{value just before the next dump}).
$$

For $k = 2$, $r = 6$: $M = \frac{3}{1 - e^{-2}} = 3.4696$ and $m = 0.4696$. This agrees with summing the series $\frac r2\big(1 + e^{-k} + e^{-2k} + \cdots\big)$, a geometric series with ratio $e^{-k}$.

*Periodic on/off.* Let $m$ be the long-run value at the start of the stocking phase, $x_{\max}$ the value at its end. During stocking the solution of $x' + kx = r$ relaxes toward $r/k$: $x_{\max} = \frac rk + (m - \frac rk)e^{-k/2}$. During the off half, $m = x_{\max}e^{-k/2}$. Solving the two equations gives

$$
m = \frac rk\,\frac{e^{-k/2}}{1 + e^{-k/2}}, \qquad x_{\max} = \frac rk\,\frac{1}{1 + e^{-k/2}}.
$$

For $k = 2$, $r = 6$: $x_{\max} = \frac{3}{1 + e^{-1}} = 2.1932$ and $m = 0.8068$.

*Average.* Both scenarios feed in $r/2$ units per year on average. In a periodic regime $x$ is the same at the start and end of a year, so $\int_0^1 x'\,dt = 0$, and integrating $x' + kx = f$ over one year gives $k\int_0^1 x\,dt = \int_0^1 f\,dt = r/2$. Thus the average population is $\frac{r}{2k} = 1.5$ in both scenarios. The impulse train produces a larger swing ($0.47$ to $3.47$) than the on/off schedule ($0.81$ to $2.19$) at the same average, because it delivers its whole annual supply in one instant.

The interactive lets you move $k$, $r$ and $A$ and watch the three input types.

<!-- visual:i14-1 -->

Try $k = 0.2$: decay is slow, so the population has a long memory. With $r = 6$ the long-run average level is $r/(2k) = 15$, but the time constant $1/k$ is 5 years, so within the six-year window the curve is still climbing toward that level (the periodic schedule reaches only about 11.3, the impulse train about 12.8); the yearly ripples are small compared with the level, and the dashed long-run bands (about 14.3 to 15.7, and 13.5 to 16.5) lie above the curve. Then try $k = 4$: the population forgets its recent past within a fraction of a year, the impulse-train curve drops almost to zero before each dump, and the on/off curve follows its input closely. For the impulse train the jump at each dump is always exactly $r/2$, whatever $k$; only the level it jumps from changes. In every case the readout of the average level stays at $r/(2k)$.

## 14.8 The Laplace transform of a convolution

### The problem: convolution is hard, and the transform removes it

Chapter 12 defined the convolution $(f \ast g)(t) = \int_0^t f(t - u)\,g(u)\,du$ and used it for Green's formula. (In this section $u$ is a dummy variable of integration, not the unit step $u(t)$.) Computing a convolution means doing an integral. The following theorem says that on the $s$ side the integral disappears.

> **Theorem 14.4 (Laplace transform of a convolution)**
>
> If $f$ and $g$ are of exponential order, with Laplace transforms $F$ and $G$, then, for $s$ large enough,
>
> $\displaystyle \mathcal{L}(f \ast g) = F(s)\,G(s).$

The course first meets this as a consequence of Green's formula (Section 14.10): when one of the two functions is the weight function, the formula says $\mathcal{L}(w \ast f) = W(s)F(s)$. The theorem asserts that the identity holds for any two functions.

**Proof.** Write the transform of the convolution as the Laplace integral of the convolution integral. (As the course does, we leave out the $0^-$ and $t^+$ decorations on the limits; they only clutter the argument.)

$$
\mathcal{L}(f \ast g) = \int_0^\infty\!\!\Big(\int_0^t f(t - u)\,g(u)\,du\Big)e^{-st}\,dt .
$$

The region of integration in the $(u, t)$ plane is $0 \le u \le t < \infty$: the wedge between the $t$-axis and the line $t = u$. We may describe the same wedge by letting $u$ run from 0 to $\infty$ first and, for each $u$, $t$ run from $u$ to $\infty$. Changing the order of integration,

$$
\mathcal{L}(f \ast g) = \int_0^\infty g(u)\Big(\int_u^\infty f(t - u)\,e^{-st}\,dt\Big)du .
$$

In the inner integral $u$ is a constant. Substitute $v = t - u$, so $dv = dt$, $t = v + u$, and the limits $t = u, \infty$ become $v = 0, \infty$:

$$
\int_u^\infty f(t - u)\,e^{-st}\,dt = \int_0^\infty f(v)\,e^{-s(v + u)}\,dv = e^{-su}\int_0^\infty f(v)\,e^{-sv}\,dv = e^{-su}F(s).
$$

Substituting back, $\mathcal{L}(f \ast g) = \int_0^\infty g(u)\,e^{-su}F(s)\,du = F(s)\int_0^\infty g(u)\,e^{-su}\,du = F(s)\,G(s)$. ∎

The only subtle step is swapping the order of integration, which is legal here because for $s$ large enough the integrand decays absolutely (we assume exponential order). Sketch the wedge yourself: shade the part of the first quadrant on one side of the diagonal $t = u$, and the two descriptions ("for each $t$, $u$ from 0 to $t$" and "for each $u$, $t$ from $u$ to $\infty$") become two ways of slicing the same shaded region.

### Consequences

Commutativity of convolution, which Chapter 12 had to prove with a change of variables, is now the commutativity of ordinary multiplication on the $s$ side: $\mathcal{L}(f \ast g) = FG = GF = \mathcal{L}(g \ast f)$. The course also takes this as support for the claim that convolution is a kind of multiplication: seen from the frequency side it *is* multiplication.

The convolution theorem also gives a computational shortcut in both directions. To evaluate a convolution, multiply transforms and invert. To invert a product $F(s)G(s)$ that is not convenient to decompose, convolve the inverses.

> **Worked example 14.10: two convolutions both ways**
>
> *(a)* $t \ast t$. Directly, $\int_0^t (t - u)\,u\,du = \frac{t^3}{2} - \frac{t^3}{3} = \frac{t^3}{6}$. By transforms, $\mathcal{L}(t)^2 = \frac{1}{s^4}$, and $\mathcal{L}^{-1}\big(\frac{1}{s^4}\big) = \frac{t^3}{3!} = \frac{t^3}{6}$. They agree.
>
> *(b)* Invert $\dfrac{1}{s^2(s + 1)}$ without partial fractions. It is the product of $\frac1{s^2} = \mathcal{L}(t)$ and $\frac1{s + 1} = \mathcal{L}(e^{-t})$, so the inverse is
>
> $\displaystyle t \ast e^{-t} = \int_0^t u\,e^{-(t - u)}\,du = e^{-t}\int_0^t u\,e^{u}\,du = e^{-t}\Big[u\,e^{u} - e^{u}\Big]_0^t = e^{-t}\big(te^{t} - e^{t} + 1\big) = t - 1 + e^{-t}.$
>
> Check by transforming back: $\frac1{s^2} - \frac1s + \frac1{s + 1} = \dfrac{(s + 1) - s(s + 1) + s^2}{s^2(s + 1)} = \dfrac{1}{s^2(s + 1)}$.

### The integration rule

If differentiation in time is multiplication by $s$, integration should be division by $s$. Here is a proof by convolution (the course notes that one could also use the t-derivative rule). The integral $\int_{0^-}^{t^+} f(\tau)\,d\tau$ is the convolution $f \ast 1$, since $(f \ast 1)(t) = \int_0^t f(\tau)\cdot 1\,d\tau$. Hence

$$
\mathcal{L}\Big(\int_{0^-}^{t^+} f(\tau)\,d\tau\Big) = \mathcal{L}(f \ast 1) = F(s)\cdot\frac1s = \frac{F(s)}{s}.
$$

Example: $\int_0^t \sin 2\tau\,d\tau = \frac12(1 - \cos 2t)$, whose transform is $\frac1{2s} - \frac{s}{2(s^2 + 4)} = \frac{2}{s(s^2 + 4)}$; and $\frac{F(s)}{s}$ with $F = \frac{2}{s^2 + 4}$ gives the same.

## 14.9 The transfer function

### The problem: describing a system by one function

Chapter 12 showed that everything about a system with rest initial conditions is determined by its unit impulse response $w(t)$: the response to any input is $w \ast f$. The Laplace transform gives this single function a name and a very simple form.

> **Definition (transfer function).** For a linear time-invariant system, the **transfer function** (also called the **system function**) is
>
> $\displaystyle W(s) = \mathcal{L}\big(w(t)\big), \qquad w(t) = \text{the unit impulse response.}$
>
> The unit impulse response is also called the **weight function**.

Notation: $W$ is a function of $s$, $w$ is a function of $t$, and they are a transform pair. The word "transfer" is explained by the third description below.

### Computing it for $p(D)x = f$

> **Theorem 14.5 (transfer function of a polynomial operator)**
>
> For the system $p(D)x = f(t)$,
>
> $\displaystyle W(s) = \frac{1}{p(s)} .$

**Proof.** The unit impulse response solves $p(D)w = \delta(t)$ with rest IC. All the annoying terms vanish, so the transform of $p(D)w$ is $p(s)W(s)$ (because $\mathcal{L}(w^{(n)}) = s^nW(s)$ for rest IC). The transform of the right side is $\mathcal{L}(\delta) = 1$. Thus $p(s)W(s) = 1$. ∎

*Examples.* (i) For $x' + 3x = f$ we have $p(s) = s + 3$, $W = \frac1{s + 3}$, and $w = u(t)e^{-3t}$. (ii) For the spring $mx'' + bx' + kx = f$, the transfer function is $W(s) = \dfrac{1}{ms^2 + bs + k}$. (iii) For $p(D) = 2D^2 + 3D + 1$, $W(s) = \dfrac{1}{2s^2 + 3s + 1} = \dfrac{1}{(2s + 1)(s + 1)}$. Partial fractions give $\dfrac1{(2s + 1)(s + 1)} = \dfrac{1}{s + 1/2} - \dfrac{1}{s + 1}$ (check: the right side is $\dfrac{(s + 1) - (s + \frac12)}{(s + \frac12)(s + 1)} = \dfrac{1/2}{(s + \frac12)(s + 1)} = \dfrac{1}{(2s + 1)(s + 1)}$). So $w(t) = e^{-t/2} - e^{-t}$ for $t > 0$. Sanity check against Chapter 12: $w(0) = 0$ and $w'(0^+) = -\frac12 + 1 = \frac12 = \frac1m$ with leading coefficient $m = 2$.

### Three descriptions of the same function

Combining this with Theorem 14.4 gives the main characterisation. For $p(D)x = f$ with rest IC, $p(s)X(s) = F(s)$, so

$$
X(s) = \frac{1}{p(s)}\,F(s) = W(s)\,F(s), \qquad\text{that is}\qquad W(s) = \frac{X(s)}{F(s)} = \frac{\text{output}}{\text{input}}.
$$

So there are three equivalent descriptions of the transfer function of an LTI system, and the course emphasises that the best way to think of it is the third:

1. $W(s) = \mathcal{L}(w)$, the transform of the unit impulse response. General (any LTI system).
2. $W(s) = 1/p(s)$. Specific to constant-coefficient linear differential equations $p(D)x = f$ where $f$ is the input.
3. $W(s) = X(s)/F(s)$, output over input, for rest IC. General.

In words: transforms *transfer* the input to the output by multiplication. This is the reason block diagrams (Section 14.11) work.

### Recovering $p(D)$

Reading $W = 1/p$ backwards solves a family of questions: given $W(s)$ or the impulse response $w(t)$, which operator $p(D)$ produced it?

> **Worked example 14.11: finding $p(D)$**
>
> *(a)* $W(s) = \dfrac{1}{s^2 + 4}$. Then $p(s) = s^2 + 4$ and $p(D) = D^2 + 4I$. (The $I$ is the identity operator; we usually just write $D^2 + 4$.)
>
> *(b)* $w(t) = \tfrac13 e^{-t/2}\sin t$. Using the s-shift rule, $W(s) = \tfrac13\cdot\dfrac{1}{(s + 1/2)^2 + 1} = \dfrac{1}{3s^2 + 3s + 15/4}$, since $3\big((s + \frac12)^2 + 1\big) = 3s^2 + 3s + \frac34 + 3 = 3s^2 + 3s + \frac{15}{4}$. So $p(D) = 3D^2 + 3D + \frac{15}{4}$. (This is adapted from the course's Problem Set 7: the leading coefficient 3 is the reciprocal of $w'(0^+) = \frac13$, as Chapter 12 predicts.)
>
> *(c)* $w(t) = 1$ for $t > 0$. $W(s) = \frac1s$, so $p(D) = D$. The system $x' = f$ integrates its input.
>
> *(d)* From the course's Unit 3 exam: $p(D)$ has unit impulse response $w(t) = e^{-t} - e^{-3t}$. Then $W(s) = \frac1{s + 1} - \frac{1}{s + 3} = \dfrac{2}{(s + 1)(s + 3)}$. Since $W = 1/p(s)$, $p(s) = \frac12(s + 1)(s + 3) = \frac12\big(s^2 + 4s + 3\big)$, so $p(D) = \frac12D^2 + 2D + \frac32$. The response $v$ to the input $10u(t)$, with rest IC, is, by $X = WF$,
>
> $\displaystyle V(s) = \frac{2}{(s + 1)(s + 3)}\cdot\frac{10}{s} = \frac{20}{s(s + 1)(s + 3)} = \frac{20/3}{s} - \frac{10}{s + 1} + \frac{10/3}{s + 3},$
>
> using cover-up: at $s = 0$ the others give $\frac{20}{3}$; at $s = -1$, $\frac{20}{(-1)(2)} = -10$; at $s = -3$, $\frac{20}{(-3)(-2)} = \frac{10}{3}$. So $v(t) = \frac{20}3 - 10e^{-t} + \frac{10}{3}e^{-3t}$, with $v(0) = \frac{20}3 - 10 + \frac{10}{3} = 0$ as rest IC require. The same function comes from convolving: $v = w \ast 10 = 10\int_0^t\big(e^{-\tau} - e^{-3\tau}\big)d\tau = 10\big[(1 - e^{-t}) - \frac13(1 - e^{-3t})\big] = \frac{20}{3} - 10e^{-t} + \frac{10}3e^{-3t}$.

Notice that in (d) the impulse response alone, as a function of $t$, did not show that $p$ has leading coefficient $\frac12$; the transform did, in one step, and $w'(0^+) = -1 + 3 = 2 = 1/\tfrac12$ confirms it.

## 14.10 Green's formula in two languages

The two descriptions of the solution of $p(D)x = f$ with rest IC are:

- **Time:** $x(t) = (w \ast f)(t)$, the convolution of the weight function with the input. (Green's formula, Chapter 12.)
- **Frequency:** $X(s) = W(s)\,F(s)$, the product of the transfer function with the input.

The Laplace transform maps the first to the second, because $\mathcal{L}(w \ast f) = WF$ by Theorem 14.4. Conversely, we have obtained Green's formula without any integral: transform the equation, get $X = WF$, and recognise $WF$ as the transform of $w \ast f$. This is the proof the course relies on in these sessions, and it is shorter than the direct proof of Chapter 12. It also explains why the formula holds for every $p(D)$ with constant coefficients: the proof used only that $p(s)X = F$.

> **Worked example 14.12: the same solution three ways**
>
> Solve $x'' + 4x' + 3x = e^{-2t}$ with rest IC.
>
> *By partial fractions.* $p(s) = s^2 + 4s + 3 = (s + 1)(s + 3)$ and $F = \frac{1}{s + 2}$, so $X = \dfrac{1}{(s + 1)(s + 2)(s + 3)}$. Cover-up: at $s = -1$ the other factors are $(1)(2)$, giving $\frac12$; at $s = -2$ they are $(-1)(1)$, giving $-1$; at $s = -3$ they are $(-2)(-1)$, giving $\frac12$. So $x(t) = \frac12e^{-t} - e^{-2t} + \frac12e^{-3t}$.
>
> *By Green's formula.* $W = \frac{1}{(s + 1)(s + 3)} = \frac12\big(\frac1{s + 1} - \frac1{s + 3}\big)$, so $w(t) = \frac12\big(e^{-t} - e^{-3t}\big)$. Then
>
> $\displaystyle x(t) = \int_0^t \tfrac12\big(e^{-\tau} - e^{-3\tau}\big)e^{-2(t - \tau)}\,d\tau = \tfrac12e^{-2t}\Big(\int_0^t e^{\tau}\,d\tau - \int_0^t e^{-\tau}\,d\tau\Big) = \tfrac12e^{-2t}\big((e^t - 1) - (1 - e^{-t})\big),$
>
> which expands to $\frac12\big(e^{-t} - 2e^{-2t} + e^{-3t}\big)$.
>
> *By the exponential response formula (Chapter 8), without transforms.* A particular solution is $x_p = \dfrac{e^{-2t}}{p(-2)} = \dfrac{e^{-2t}}{4 - 8 + 3} = -e^{-2t}$, and the homogeneous solutions are $c_1e^{-t} + c_2e^{-3t}$. Rest IC give $x(0) = c_1 + c_2 - 1 = 0$ and $x'(0) = -c_1 - 3c_2 + 2 = 0$, so $c_1 + c_2 = 1$ and $c_1 + 3c_2 = 2$, hence $c_2 = \frac12$ and $c_1 = \frac12$. Again $x = \frac12e^{-t} - e^{-2t} + \frac12e^{-3t}$, but this time two constants had to be fitted by hand.
>
> *Check.* The three answers agree. In addition $x(0) = \frac12 - 1 + \frac12 = 0$ and $x'(0) = -\frac12 + 2 - \frac32 = 0$, as rest IC demand.

## 14.11 Block diagrams

### The problem: systems built from systems

Real systems are rarely one equation. A signal goes through a filter, then a second filter; two microphones are added; an amplifier's output is fed back to control its input. We need the transfer function of the whole from the transfer functions of the parts.

### Notation

A **block diagram** draws a system as a box labelled with its transfer function. An arrow into the box carries the input transform $F(s)$; the arrow out carries the output $X(s) = W(s)F(s)$. A circle with a plus sign adds the signals entering it (a minus sign subtracts); a triangle or "$\times g$" box multiplies a signal by a constant gain $g$; a split sends copies of one signal along two paths. In every block "output = transfer function $\times$ input", and since transfer functions are ordinary functions of $s$ the algebra is ordinary algebra. All systems below start at rest.

### Cascade (series)

Two systems $p_1(D)x = f$ and $p_2(D)y = x$ with $W_1 = 1/p_1$, $W_2 = 1/p_2$: the output $x$ of the first is the input to the second. Then $X = W_1F$ and $Y = W_2X = W_2W_1F$. The transfer function of the cascade is the product $W_1W_2$.

### Parallel

The input $F$ goes into both systems, and the outputs are added. With $X_1 = W_1F$ and $X_2 = W_2F$, $Y = X_1 + X_2 = (W_1 + W_2)F$. The transfer function is the sum $W_1 + W_2$.

### Feedback (a bonus section in the course)

Start with an open-loop system $W(s)$. In the closed loop, the output $Y$ is multiplied by a gain $g$ and subtracted from the input $F$, and the difference $V = F - gY$ drives $W$. Then $Y = WV = W(F - gY)$, so $Y + gWY = WF$ and

$$
\frac{Y}{F} = \frac{W}{1 + gW}.
$$

This is one case of what is called Black's formula. The course marks the feedback section as a bonus: it says you will not see it in the problems or tests, but it explains why control engineers love transfer functions. Put $W = N/D$ in the formula: the closed-loop function is $\dfrac{N}{D + gN}$, so feedback changes the denominator. Since the denominator is the characteristic polynomial, feedback changes the characteristic roots and therefore the behaviour (the next chapter studies what the roots mean).

<!-- visual:f14-3 -->

The figure draws all three arrangements with their formulas. Read each from left to right, name the signal on every arrow, and notice that the answer in each case is obtained by writing "output = transfer function $\times$ input" for every box and eliminating the intermediate signals.

> **Worked example 14.13: three combinations of two simple systems**
>
> Let $W_1 = \dfrac{1}{s + 1}$ (the operator $D + 1$) and $W_2 = \dfrac{1}{s + 2}$ (the operator $D + 2$).
>
> *Cascade.* $W = \dfrac{1}{(s + 1)(s + 2)} = \dfrac{1}{s + 1} - \dfrac{1}{s + 2}$, since the difference is $\dfrac{(s + 2) - (s + 1)}{(s + 1)(s + 2)}$. The weight function of the cascade is therefore $w(t) = e^{-t} - e^{-2t}$. The cascade is the system with $p(D) = (D + 1)(D + 2) = D^2 + 3D + 2$, which is a pleasant consistency check: composing two first-order operators multiplies their characteristic polynomials.
>
> *Parallel.* $W = \dfrac{1}{s + 1} + \dfrac{1}{s + 2} = \dfrac{2s + 3}{(s + 1)(s + 2)}$ with weight function $w(t) = e^{-t} + e^{-2t}$. Its numerator is not a constant, so this system is not of the form $1/p(s)$ (a function $1/p(s)$ is never 0, while this $W$ vanishes at $s = -\frac32$): a parallel connection can leave the class of simple systems $p(D)x = f$. It need not always do so; two identical systems in parallel give $2W_1 = \frac{1}{(s + 1)/2}$, which is again of the form $1/p(s)$.
>
> *Feedback, $g = 3$ around $W_1$.* $\dfrac{W_1}{1 + 3W_1} = \dfrac{1/(s + 1)}{1 + 3/(s + 1)} = \dfrac{1}{(s + 1) + 3} = \dfrac{1}{s + 4}$. The pole moved from $-1$ to $-4$.

> **Worked example 14.14: feedback around a circuit**
>
> A circuit has $W(s) = \dfrac{s}{as^2 + bs + c}$ (course example). With feedback gain $g$,
>
> $\displaystyle \frac{W}{1 + gW} = \frac{s/(as^2 + bs + c)}{1 + gs/(as^2 + bs + c)} = \frac{s}{as^2 + (b + g)s + c}.$
>
> The feedback adds $g$ to the middle coefficient $b$, which in a mass-spring analogy is the damping coefficient. With $a = 1$, $b = 1$, $c = 4$ and $g = 3$: the closed-loop denominator is $s^2 + 4s + 4 = (s + 2)^2$, a double root (critical damping, Chapter 7). The closed-loop weight function is the inverse of $\dfrac{s}{(s + 2)^2} = \dfrac{1}{s + 2} - \dfrac{2}{(s + 2)^2}$, namely $w(t) = e^{-2t} - 2te^{-2t} = (1 - 2t)e^{-2t}$.

The interactive varies the gain $g$ in this example.

<!-- visual:i14-2 -->

At $g = 0$ the roots of $s^2 + s + 4$ are $-0.5 \pm 1.936i$: a lightly damped oscillation. As you increase $g$ the two roots move left and toward the real axis, merge at $g = 3$, and then split along the real axis. When $1 + g < 0$ (negative gain, outside what a physical damper does) the roots cross into the right half-plane and the weight function grows: feedback can destabilise as well as stabilise.

## 14.12 Modified inputs: when the right-hand side is not the input

### The problem

In the early chapters on first-order equations we saw that the right-hand side of an equation is not always the thing we call the input. A hot object cooling in an environment at temperature $T_e(t)$ obeys $T' + kT = kT_e$: the input is $T_e$, and the right-hand side is $k$ times it. Then "the unit impulse response" must mean the response to $T_e = \delta$, and the transfer function is the output-over-input ratio, which may not have 1 in its numerator.

> **Worked example 14.15: Newton cooling, input is the environment**
>
> Take $k = \frac12$: $x' + \tfrac12x = \tfrac12T_e(t)$. The unit impulse response solves $w' + \frac12w = \frac12\delta(t)$ with rest IC, so $(s + \tfrac12)W = \tfrac12$ and $W(s) = \dfrac{1/2}{s + 1/2}$. So $w(t) = \frac12e^{-t/2}$ for $t > 0$. The course warns that "with modified input on the right hand side of the DE, the system function does not automatically have a 1 in the numerator". In this example the numerator is the constant $\frac12$, and dividing through rewrites $W$ as $\dfrac{1}{2s + 1}$, which does have the usual form $1/p(s)$. That rewriting works whenever the right side is a *constant* multiple of the input (then $W = c/p(s) = 1/(p(s)/c)$). It fails when the input appears differentiated on the right side, as in the next example.
>
> *Step response.* For $T_e = u(t)$: $X = \dfrac{1/2}{(s + 1/2)\,s} = \dfrac1s - \dfrac{1}{s + 1/2}$, so $x(t) = 1 - e^{-t/2}$, and at $t = 2$, $x = 1 - e^{-1} = 0.6321$.

> **Worked example 14.16: an input that appears differentiated**
>
> In an LC circuit the current $i(t)$ satisfies $i'' + 9i = v'(t)$, where $v$ is the input voltage. To find the unit impulse response directly we would set $v = \delta$ and face $\delta'$ on the right. We avoid it by using the output-over-input description. With rest IC, $\mathcal{L}(v') = sV(s)$, so $(s^2 + 9)I = sV$ and
>
> $\displaystyle W(s) = \frac{I(s)}{V(s)} = \frac{s}{s^2 + 9}.$
>
> The $s$ in the numerator proves that this $W$ cannot be written as $1/p(s)$ for any polynomial $p$. We can still invert it: $w(t) = \cos 3t$ for $t > 0$. The step response to $v = u(t)$ is $I = W\cdot\frac1s = \dfrac{1}{s^2 + 9}$, i.e. $i = \tfrac13\sin 3t$. This is consistent with the integration rule: the response to a step is the integral of the response to an impulse, and $\int_0^t\cos 3\tau\,d\tau = \frac13\sin 3t$.

The course adds a remark that explains why we need not fear $\delta'$: its transform is $\mathcal{L}(\delta') = s\mathcal{L}(\delta) - \delta(0^-) = s$, by the t-derivative rule. So the weight function $\cos 3t$ of Worked example 14.16 really is the rest-IC solution of $i'' + 9i = \delta'(t)$: transforming that equation gives $(s^2 + 9)I = s$, the same $W(s)$. The algebra handles $\delta'$ without extra effort.

*Beyond the course.* If a transfer function has a numerator of the same degree as its denominator, such as $W = \dfrac{s}{s + 1} = 1 - \dfrac{1}{s + 1}$, the weight function contains a delta: $w(t) = \delta(t) - e^{-t}u(t)$. The output of such a system jumps instantly whenever the input jumps. Systems of this kind are idealisations; real hardware always smooths the jump slightly.

## 14.13 Exercises

1. **(Concept)** (a) Show that $f_1(t) = 1$, $f_2(t) = u(t)$ and the function $f_3$ equal to 1 everywhere except $f_3(2) = 5$ have the same Laplace transform. (b) Which of the three does the course convention allow as $\mathcal{L}^{-1}(1/s)$, and which would it choose? (c) The IVP $x' + x = 0$, $x(0^-) = x_0$ has transform $(s + 1)X = x_0$. Explain why the inverse transform $x_0e^{-t}$ cannot tell you what $x$ was for $t < 0$.
2. **(Computation)** For $f(t) = 2\sin t + 3\cos t$, compute $\mathcal{L}(f'')$ directly and with the t-derivative rule, and check that the annoying terms do what they should.
3. **(Computation)** Use the s-derivative rule to find $\mathcal{L}(t^2\cos 2t)$. Then combine the s-shift and s-derivative rules to find $\mathcal{L}(te^{-2t}\cos 2t)$, and check it at $s = 0$ by evaluating the integral $\int_0^\infty te^{-2t}\cos 2t\,dt$.
4. **(Computation)** Find the transform of (a) $f(t) = 3$ for $1 < t < 4$ and $0$ otherwise; (b) $f(t) = u(t - 2)(t - 2)^2$; (c) $f(t) = u(t - 1)e^{t}$.
5. **(Computation)** Find the inverse transform, in u-format and in cases format: (a) $\dfrac{e^{-2s}}{s + 3}$; (b) $\dfrac{e^{-s}(s + 2)}{s^2 + 4s + 13}$.
6. **(Computation)** Solve $y' + 4y = 2t$ with $y(0) = 1$.
7. **(Computation)** Solve $y'' + 3y' + 2y = 6e^{t}$ with $y(0^-) = 1$, $y'(0^-) = 0$.
8. **(Computation)** Solve $x'' + 16x = \cos 4t$ with rest initial conditions, and find $x(\pi/8)$. Explain what the factor $t$ in the answer means.
9. **(Computation)** For $p(D) = D^2 + 4D + 13$, find the transfer function, the unit impulse response and the post-initial values $w(0^+)$, $w'(0^+)$.
10. **(Proof)** Prove the integration rule $\mathcal{L}\Big(\int_0^t f(\tau)\,d\tau\Big) = F(s)/s$ using the t-derivative rule rather than convolution. Test it on $f(t) = t$.
11. **(Proof)** (a) Use Theorem 14.4 to show that $(f \ast g) \ast h = f \ast (g \ast h)$ for functions whose transforms exist, assuming that a function is determined by its transform for $t > 0$. (b) Compute $1 \ast 1 \ast 1$.
12. **(Computation)** Find $p(D)$ for each unit impulse response: (a) $w(t) = t$ for $t > 0$; (b) $w(t) = 2e^{-t}\sin 2t$ for $t > 0$; (c) $w(t) = e^{-3t}\sin t$ for $t > 0$. In each case check the leading coefficient of $p$ against $w'(0^+)$.
13. **(Computation)** The unit impulse response of $p(D)$ is $w(t) = e^{-2t} - e^{-5t}$ for $t > 0$ (adapted from the Unit 3 exam). Find $W(s)$, $p(D)$, and the solution of $p(D)v = 6u(t)$ with rest IC. Check it by convolution.
14. **(Computation)** Let $W_1 = \dfrac1{s + 2}$ and $W_2 = \dfrac{1}{s + 3}$. Find the transfer function and weight function of (a) the cascade; (b) the parallel connection; (c) a feedback loop with gain $g = 4$ around $W_1$ alone.
15. **(Application)** (a) A bar warms according to $x' + 4x = 4T_e(t)$ with input $T_e$. Find $W(s)$ and the step response. (b) A circuit obeys $i'' + 16i = 3v'$ with input $v$. Find $W(s)$, the weight function and the step response, and explain why $W$ is not of the form $1/p(s)$.
16. **(Application)** A drug is eliminated at rate $0.5$ per hour: $x' + 0.5x = f(t)$, $x(0^-) = 0$, with doses of 2 units given instantly every 4 hours starting at $t = 0$. (a) Write $x(t)$. (b) Find the limiting values of $x$ just after and just before a dose. (c) At which dose does the peak first come within 1% of the limiting peak?
17. **(Proof)** Derive the transfer function of a feedback loop with *positive* feedback, $V = F + gY$, $Y = WV$. For $W = \dfrac1{s + 1}$ and $g = 3$, find the closed-loop transfer function and weight function and describe the long-run behaviour.
18. **(Application)** The fish model $x' + x = f$ ($k = 1$), rest IC, is stocked at rate 4 for $0 < t < 2$ and then stopped. Find $x(t)$, the largest population reached, and $x(3)$.

### Solutions

> **Solution 14.1**
>
> (a) For $f_1 = 1$: $\int_{0^-}^{\infty}e^{-st}\,dt = 1/s$. For $u$: since $u = 1$ for $t > 0$, the integral is the same, $1/s$. For $f_3$: changing the value at one point does not change the area under the curve, so again $1/s$.
>
> (b) The definition allows any generalised function on $(0, \infty)$ with jump or delta singularities at isolated points and $\mathcal{L}(f) = F$, so all three qualify. The convention rules out removable discontinuities, so $f_3$ is excluded; of $f_1$ and $f_2$, either is fine for $t > 0$ and it makes no difference. In practice we write the one that matches the rest-IC problem at hand (for example $u(t)$ in an impulse response).
>
> (c) The transform equation $(s + 1)X = x_0$ holds for any history before $t = 0$ that ends at the value $x_0$ at $0^-$. Inverting gives $x = x_0e^{-t}$ for $t > 0$ and nothing for $t < 0$: the inverse transform is only defined on $t > 0$, so values at $t < 0$ are "irrelevant or must be determined by other means", namely from the problem statement.

> **Solution 14.2**
>
> Directly: $f'' = -2\sin t - 3\cos t = -f$, so $\mathcal{L}(f'') = -\dfrac{2 + 3s}{s^2 + 1}$.
>
> Rule: $F = \dfrac{2 + 3s}{s^2 + 1}$, $f(0^-) = 3$, $f'(0^-) = 2\cos 0 - 3\sin 0 = 2$. So $\mathcal{L}(f'') = s^2F - 3s - 2 = \dfrac{(2 + 3s)s^2 - (3s + 2)(s^2 + 1)}{s^2 + 1} = \dfrac{-(3s + 2)}{s^2 + 1}$. They agree. The annoying terms $-3s - 2$ exactly cancel the part of $s^2F$ that grows like $3s + 2$ as $s \to \infty$, leaving a transform that tends to 0 as $s \to \infty$, as the transform of an ordinary function (one with no delta functions) must.

> **Solution 14.3**
>
> $F = \mathcal{L}(\cos 2t) = \dfrac{s}{s^2 + 4}$. Then $F' = \dfrac{(s^2 + 4) - 2s^2}{(s^2 + 4)^2} = \dfrac{4 - s^2}{(s^2 + 4)^2}$ and
>
> $\displaystyle F'' = \frac{-2s(s^2 + 4)^2 - (4 - s^2)\cdot 2(s^2 + 4)\cdot 2s}{(s^2 + 4)^4} = \frac{-2s(s^2 + 4) - 4s(4 - s^2)}{(s^2 + 4)^3} = \frac{2s^3 - 24s}{(s^2 + 4)^3}.$
>
> By Theorem 14.2 with $n = 2$ (the sign is $(-1)^2 = +1$), $\mathcal{L}(t^2\cos 2t) = F''(s) = \dfrac{2s(s^2 - 12)}{(s^2 + 4)^3}$.
>
> For $te^{-2t}\cos 2t$ use the s-derivative rule on $e^{-2t}\cos 2t$, whose transform is $G(s) = \dfrac{s + 2}{(s + 2)^2 + 4}$; then $\mathcal{L}(te^{-2t}\cos 2t) = -G'(s)$. Since $G(s) = F(s + 2)$ with $F$ the transform of $\cos 2t$ and $F' = \frac{4 - s^2}{(s^2 + 4)^2}$, $-G'(s) = -F'(s + 2) = \dfrac{(s + 2)^2 - 4}{((s + 2)^2 + 4)^2} = \dfrac{s^2 + 4s}{(s^2 + 4s + 8)^2}$. Check at $s = 0$: $\mathcal{L}(te^{-2t}\cos 2t)(0) = \int_0^\infty te^{-2t}\cos 2t\,dt = 0$, and the formula gives $0$. (Indeed $\int_0^\infty t e^{-2t}\cos 2t\,dt = \operatorname{Re}\frac{1}{(2 - 2i)^2} = \operatorname{Re}\frac{1}{-8i} = 0$.)

> **Solution 14.4**
>
> (a) $f = 3\big(u(t - 1) - u(t - 4)\big)$, so $F = \dfrac{3\big(e^{-s} - e^{-4s}\big)}{s}$.
>
> (b) First form with $a = 2$ and $g(t) = t^2$: $F = e^{-2s}\cdot\dfrac{2}{s^3}$.
>
> (c) Second form with $a = 1$: $F = e^{-s}\mathcal{L}\big(e^{t + 1}\big) = e^{-s}\cdot e\cdot\dfrac{1}{s - 1} = \dfrac{e^{1 - s}}{s - 1}$. (Numerical check at $s = 2$: $\int_1^\infty e^{t}e^{-2t}dt = e^{-1} = 0.3679$, and $\frac{e^{-1}}{1} = 0.3679$.)

> **Solution 14.5**
>
> (a) $\mathcal{L}^{-1}\big(\frac1{s + 3}\big) = e^{-3t}$, so the inverse is $u(t - 2)\,e^{-3(t - 2)}$: $0$ for $t < 2$, $e^{-3(t - 2)}$ for $t > 2$.
>
> (b) Complete the square: $s^2 + 4s + 13 = (s + 2)^2 + 9$. Then $\dfrac{s + 2}{(s + 2)^2 + 9}$ is the shift of $\dfrac{s}{s^2 + 9}$, so it is the transform of $e^{-2t}\cos 3t$. With the factor $e^{-s}$ the inverse is $u(t - 1)\,e^{-2(t - 1)}\cos\big(3(t - 1)\big)$: $0$ for $t < 1$ and $e^{-2(t - 1)}\cos 3(t - 1)$ for $t > 1$. The inverse jumps from 0 to 1 at $t = 1$.

> **Solution 14.6**
>
> $(sY - 1) + 4Y = \dfrac{2}{s^2}$, so $Y = \dfrac{1}{s + 4} + \dfrac{2}{s^2(s + 4)}$. Write $\dfrac{2}{s^2(s + 4)} = \dfrac As + \dfrac B{s^2} + \dfrac C{s + 4}$. Cover-up: $B = \frac24 = \frac12$, $C = \frac{2}{16} = \frac18$, and $A + C = 0$ gives $A = -\frac18$. So $y = e^{-4t} + \frac18e^{-4t} + \frac12t - \frac18 = \frac98e^{-4t} + \frac t2 - \frac18$.
>
> Check: $y(0) = \frac98 - \frac18 = 1$; $y' + 4y = -\frac92e^{-4t} + \frac12 + \frac92e^{-4t} + 2t - \frac12 = 2t$.

> **Solution 14.7**
>
> The transforms are $\mathcal{L}(y'') = s^2Y - s\cdot 1 - 0$ and $\mathcal{L}(y') = sY - 1$, so the equation becomes $(s^2Y - s) + 3(sY - 1) + 2Y = \dfrac{6}{s - 1}$. Moving $s + 3$ to the right side,  $(s^2 + 3s + 2)Y = s + 3 + \dfrac{6}{s - 1}$ and
>
> $\displaystyle Y = \frac{s + 3}{(s + 1)(s + 2)} + \frac{6}{(s - 1)(s + 1)(s + 2)} .$
>
> First term by cover-up: $\frac{2}{s + 1} - \frac{1}{s + 2}$ (at $s = -1$: $\frac{2}{1}$; at $s = -2$: $\frac{1}{-1}$). Second term: at $s = 1$, $\frac{6}{2\cdot 3} = 1$; at $s = -1$, $\frac{6}{(-2)(1)} = -3$; at $s = -2$, $\frac{6}{(-3)(-1)} = 2$. Sum: $\dfrac1{s - 1} - \dfrac{1}{s + 1} + \dfrac{1}{s + 2}$. Hence $y = e^{t} - e^{-t} + e^{-2t}$.
>
> Check: $y(0) = 1$ and $y'(0) = 1 + 1 - 2 = 0$. Also $y'' = e^t - e^{-t} + 4e^{-2t}$, $3y' = 3e^t + 3e^{-t} - 6e^{-2t}$ and $2y = 2e^t - 2e^{-t} + 2e^{-2t}$, and the sum is $6e^t$, with the $e^{-t}$ and $e^{-2t}$ terms cancelling.

> **Solution 14.8**
>
> $(s^2 + 16)X = \dfrac{s}{s^2 + 16}$, so $X = \dfrac{s}{(s^2 + 16)^2}$, the repeated-quadratic entry with $\omega = 4$: $\mathcal{L}\big(\frac{t\sin 4t}{8}\big) = \frac{s}{(s^2 + 16)^2}$. So $x = \frac18t\sin 4t$. At $t = \pi/8$: $\sin(\pi/2) = 1$, so $x = \frac{\pi}{64} = 0.0491$.
>
> The factor $t$ is resonance: the input frequency 4 equals the natural frequency, the system absorbs energy at every cycle, and the amplitude $t/8$ grows linearly without bound (in the model, which ignores damping and nonlinearity).

> **Solution 14.9**
>
> $p(s) = s^2 + 4s + 13 = (s + 2)^2 + 9$, so $W(s) = \dfrac{1}{(s + 2)^2 + 9}$ and $w(t) = \dfrac13e^{-2t}\sin 3t$ for $t > 0$ (zero for $t < 0$). Then $w(0^+) = 0$, and $w'(t) = \frac13e^{-2t}(3\cos 3t - 2\sin 3t)$ gives $w'(0^+) = 1$. This is $1/m$ with $m = 1$ the leading coefficient of $p$.

> **Solution 14.10**
>
> Let $g(t) = \int_0^t f(\tau)\,d\tau$. Then $g(0^-) = 0$ and $g' = f$. By Theorem 14.1, $\mathcal{L}(g') = sG(s) - g(0^-) = sG(s)$, while $\mathcal{L}(g') = \mathcal{L}(f) = F(s)$. So $sG = F$ and $G = F/s$.
>
> Test with $f = t$: $g = \frac{t^2}{2}$ with $G = \frac12\cdot\frac{2}{s^3} = \frac1{s^3}$. The rule gives $F/s = \frac{1/s^2}{s} = \frac1{s^3}$. They agree.

> **Solution 14.11**
>
> (a) By Theorem 14.4 applied twice, $\mathcal{L}\big((f \ast g) \ast h\big) = (FG)H$ and $\mathcal{L}\big(f \ast (g \ast h)\big) = F(GH)$. Multiplication of functions of $s$ is associative, so the two transforms are equal, and by uniqueness (Section 14.5) the functions are equal for $t > 0$. (A subtle point: this uses that all the convolutions have transforms, which holds for functions of exponential order.)
>
> (b) $\mathcal{L}(1) = \frac1s$, so $\mathcal{L}(1 \ast 1 \ast 1) = \frac1{s^3}$, which is the transform of $\frac{t^2}{2}$. Direct check: $1 \ast 1 = \int_0^t 1\,d\tau = t$ and $t \ast 1 = \int_0^t \tau\,d\tau = \frac{t^2}2$.

> **Solution 14.12**
>
> (a) $W = \frac1{s^2}$, so $p(D) = D^2$.
>
> (b) $\mathcal{L}(\sin 2t) = \frac{2}{s^2 + 4}$, so by the s-shift rule $W = 2\cdot\dfrac{2}{(s + 1)^2 + 4} = \dfrac{4}{s^2 + 2s + 5}$. So $p(s) = \dfrac{s^2 + 2s + 5}{4}$ and $p(D) = \frac14D^2 + \frac12D + \frac54$. Check with Chapter 12: $w'(0^+) = 2\cdot 2 = 4 = 1/m$ with $m = \frac14$. ✓.
>
> (c) $\mathcal{L}(\sin t) = \frac1{s^2 + 1}$, so $W = \dfrac{1}{(s + 3)^2 + 1} = \dfrac{1}{s^2 + 6s + 10}$ and $p(D) = D^2 + 6D + 10$. Check: $w'(0^+) = 1$ for a monic operator ✓.

> **Solution 14.13**
>
> $W = \dfrac1{s + 2} - \dfrac{1}{s + 5} = \dfrac{3}{(s + 2)(s + 5)}$. So $p(s) = \dfrac{(s + 2)(s + 5)}{3} = \dfrac{s^2 + 7s + 10}{3}$ and $p(D) = \frac13D^2 + \frac73D + \frac{10}3$. (Check: $w'(0^+) = -2 + 5 = 3 = 1/m$ with $m = \frac13$.)
>
> For $p(D)v = 6u(t)$: $V = W\cdot\frac6s = \dfrac{18}{s(s + 2)(s + 5)}$. Cover-up: at $s = 0$, $\frac{18}{10} = \frac95$; at $s = -2$, $\frac{18}{(-2)(3)} = -3$; at $s = -5$, $\frac{18}{(-5)(-3)} = \frac65$. So $v(t) = \frac95 - 3e^{-2t} + \frac65e^{-5t}$, with $v(0) = \frac95 - 3 + \frac65 = 0$.
>
> By convolution: $v = 6\int_0^t\big(e^{-2\tau} - e^{-5\tau}\big)d\tau = 6\Big[\frac{1 - e^{-2t}}{2} - \frac{1 - e^{-5t}}{5}\Big] = 3 - 3e^{-2t} - \frac65 + \frac65e^{-5t} = \frac95 - 3e^{-2t} + \frac65e^{-5t}$. ✓

> **Solution 14.14**
>
> (a) Cascade: $W = \dfrac{1}{(s + 2)(s + 3)} = \dfrac{1}{s + 2} - \dfrac{1}{s + 3}$, so $w(t) = e^{-2t} - e^{-3t}$.
>
> (b) Parallel: $W = \dfrac{1}{s + 2} + \dfrac1{s + 3} = \dfrac{2s + 5}{(s + 2)(s + 3)}$, $w(t) = e^{-2t} + e^{-3t}$.
>
> (c) Feedback: $\dfrac{W_1}{1 + 4W_1} = \dfrac{1}{(s + 2) + 4} = \dfrac{1}{s + 6}$, $w(t) = e^{-6t}$. The feedback moved the pole from $-2$ to $-6$, so the response decays three times as fast.

> **Solution 14.15**
>
> (a) Impulse response: $w' + 4w = 4\delta$, rest IC, so $(s + 4)W = 4$ and $W = \dfrac{4}{s + 4}$, $w = 4e^{-4t}$. Step response: $X = \dfrac{4}{s(s + 4)} = \dfrac1s - \dfrac1{s + 4}$, so $x = 1 - e^{-4t}$.
>
> (b) With rest IC, $(s^2 + 16)I = 3sV$, so $W = \dfrac{3s}{s^2 + 16}$ and $w(t) = 3\cos 4t$ for $t > 0$. Step response: $I = \dfrac{3}{s^2 + 16}$, so $i = \frac34\sin 4t$. $W$ cannot be $1/p(s)$ because $1/p(s)$ never has a zero in the numerator (the numerator is the constant 1), while $W$ has a zero at $s = 0$. Check with the integration rule: $\int_0^t3\cos 4\tau\,d\tau = \frac34\sin 4t$ ✓.

> **Solution 14.16**
>
> (a) The input is $f = 2\big(\delta(t) + \delta(t - 4) + \delta(t - 8) + \cdots\big)$ and $W = \frac{1}{s + 1/2}$. Then $X = \dfrac{2}{s + 1/2}\big(1 + e^{-4s} + e^{-8s} + \cdots\big)$, so $x(t) = 2\sum_{n \ge 0}u(t - 4n)\,e^{-(t - 4n)/2}$.
>
> (b) Just after the $n$th dose ($n = 1, 2, \ldots$, dosing at $t = 4(n - 1)$) the amount is $P_n = 2\big(1 + e^{-2} + \cdots + e^{-2(n - 1)}\big) = 2\dfrac{1 - e^{-2n}}{1 - e^{-2}}$, because four hours of elimination multiply by $e^{-0.5\cdot 4} = e^{-2}$. As $n \to \infty$, $P_n \to \dfrac{2}{1 - e^{-2}} = 2.3130$. Just before the next dose the level is the peak times $e^{-2}$: $2.3130\,e^{-2} = 0.3130$.
>
> (c) $P_n$ is within 1% of the limit when $e^{-2n} < 0.01$, because $\dfrac{\text{limit} - P_n}{\text{limit}} = e^{-2n}$. $e^{-4} = 0.0183$ (for $n = 2$) is too large; $e^{-6} = 0.00248$ (for $n = 3$) is below $0.01$. So the third dose is the first: $P_3 = 2\dfrac{1 - e^{-6}}{1 - e^{-2}} = 2.3073$.

> **Solution 14.17**
>
> $Y = WV = W(F + gY)$ gives $Y(1 - gW) = WF$, so $\dfrac{Y}{F} = \dfrac{W}{1 - gW}$. The sign of $g$ in Black's formula flips.
>
> For $W = \frac1{s + 1}$ and $g = 3$: $\dfrac{1/(s + 1)}{1 - 3/(s + 1)} = \dfrac{1}{(s + 1) - 3} = \dfrac{1}{s - 2}$. The weight function is $w(t) = e^{2t}$. It grows without bound: the pole moved from $-1$ to $+2$. Positive feedback of sufficient strength turns a decaying system into one that blows up, because each bit of output is fed back and amplified before the previous bit has died out. (For $g = 1$ the closed loop is $\frac1s$, an integrator, the borderline case.)

> **Solution 14.18**
>
> $f = 4\big(u(t) - u(t - 2)\big)$, $F = \dfrac4s\big(1 - e^{-2s}\big)$ and $X = \dfrac{F}{s + 1}$. Since $\dfrac{4}{s(s + 1)} = 4\Big(\dfrac1s - \dfrac1{s + 1}\Big)$ inverts to $4(1 - e^{-t})$, the t-translation rule gives
>
> $\displaystyle x(t) = 4\big(1 - e^{-t}\big) - 4\,u(t - 2)\big(1 - e^{-(t - 2)}\big).$
>
> For $t < 2$: $x = 4(1 - e^{-t})$, increasing. For $t > 2$: $x = 4\big(e^{-(t - 2)} - e^{-t}\big) = 4(e^2 - 1)e^{-t}$, decreasing. So the maximum is at $t = 2$: $x(2) = 4(1 - e^{-2}) = 3.4587$. Then $x(3) = 4(e^2 - 1)e^{-3} = 1.2724$, which equals $x(2)e^{-1} = 3.4587\cdot 0.36788 = 1.2724$ ✓.

## 14.14 Summary

Solving IVPs with the Laplace transform is a four-step algorithm: transform the equation using the t-derivative rule, solve the algebraic equation for $X(s)$, decompose into table entries, and invert. The initial values, taken at $0^-$ so that delta functions in the input are not lost, appear as the "annoying terms" in the transformed equation. They are zero for rest initial conditions.

The rules that make the table large enough: the derivative rule $\mathcal{L}(f') = sF - f(0^-)$, the s-shift rule $\mathcal{L}(e^{rt}f) = F(s - r)$, the s-derivative rule $\mathcal{L}(tf) = -F'(s)$, and the t-translation rule $\mathcal{L}(u(t - a)f(t - a)) = e^{-as}F(s)$. Piecewise inputs are first written in u-format. The inverse transform is only defined for $t > 0$ and without removable discontinuities.

The structure that emerges: $X(s) = F(s)/p(s)$ for rest IC, so

- the **transfer function** $W(s) = 1/p(s) = \mathcal{L}(w) = X/F$ is the transform of the unit impulse response (the weight function);
- the **Laplace transform of a convolution** is the product of transforms, so Green's formula $x = w \ast f$ and $X = WF$ are the same statement in the time and frequency languages;
- block diagrams combine systems algebraically: cascade multiplies, parallel adds, and feedback gives $W/(1 + gW)$;
- when the input is modified (the right side is not simply $f$) the transfer function is output over input and may have a non-constant numerator.

What to remember in one line: *differentiation becomes multiplication, convolution becomes multiplication, and an LTI system becomes one function $W(s)$.*

## Sources

Course: MIT OpenCourseWare 18.03SC Differential Equations, Fall 2011 (Arthur Mattuck, Haynes Miller and the 18.03SC team), https://ocw.mit.edu/courses/18-03sc-differential-equations-fall-2011/.

- Session 29 (Laplace transform: solving IVPs): introduction; Laplace Transform Table (sheet 29); Table Entries: Derivative Rules; Precise Definition of the Laplace Inverse; Laplace: Solving Initial Value Problems; IVP's and t-translation; IVP's: Longer Examples; Practice Problems 29 and solutions; the problem-solving video "Laplace: Solving ODE's"; Problem Set 7 Part I (Problems 1 to 8) and Part II (Problem 1) with solutions.
- Session 30 (transfer and weight functions, Green's formula): introduction; Laplace Transform Table (sheet 30); The Transfer Function; the two quizzes "Finding p(D)"; Modified Input; Green's Formula, Laplace Transform of Convolution; Block Diagrams; Problem Set 7 Part I (Problems 1 and 2) and Part II (Problem 1) with solutions.
- Unit 3 Exam, Question 3, with solutions (adapted in Worked example 14.11(d) and Exercise 13 with different numbers).
- Original examples in this chapter (all numerical values in Worked examples 14.1 to 14.16 and in the exercises, except where adapted as stated) were chosen by the author; the stocking model structure (Section 14.7) follows the course's "Longer Examples" note with different parameter values. Exercises 6 to 8 follow the style of Problem Set 7, Part I; Exercise 12(b)(c) and Exercise 13 are adapted from Problem Set 7 (Session 30) and the Unit 3 exam. The "Beyond the course" remark in Section 14.12 and Exercises 16 and 17 are author-created extensions.
