## 15.1 A system's character, read from a picture

Suppose someone hands you a machine, a circuit or a building, and tells you only that it is linear and time-invariant. Three questions decide whether you can trust it. If you disturb it and walk away, does it settle down (stability)? If it settles, how fast, and does it wobble on the way? And if something vibrates it at a steady frequency, which frequencies does it amplify most? Chapters 7 to 10 answered each question separately, with three different calculations: the roots of the characteristic polynomial, the decay rates they give, and the gain formula $1/|p(i\omega)|$.

Session 31 of 18.03SC shows that all three answers live in one picture. The picture is a set of points in the complex plane, the **poles** of the transfer function of Chapter 14. The course lists four things that the pole diagram shows: whether the system is stable, whether the unforced system oscillates, the exponential rate at which a stable system returns to equilibrium, and a rough picture of the amplitude response and its practical resonances. We will earn each of these claims.

There is a second reason to learn poles rather than stay with characteristic roots. The characteristic polynomial exists only for systems described by a constant-coefficient linear ODE. *Every* LTI system has a transfer function $W(s)$, whether or not an ODE is known, so poles apply to a much wider family of systems. The course stresses this point, and the examples in this chapter include a system described only by its impulse response.

The plan: first the definition of a pole, which is a fact about rational functions (Sections 15.2 to 15.4); then the link between poles and long-time behaviour (15.5 and 15.6); then the link between poles and the amplitude response (15.7 and 15.8); then the exponential response formula seen from the pole's point of view (15.9); and finally a review in the style of the Unit 3 exam (15.10).

## 15.2 Rational functions and reduced form

A **rational function** is a ratio of two polynomials, $q(s)/p(s)$. Here $s$ is the complex variable of the Laplace transform, and $q$ and $p$ are polynomials in $s$ (sums of constants times powers of $s$). Rational functions are the transforms we have met all along: $1/(s-3)$ for $e^{3t}$, $1/s^2$ for $t$, $1/(ms^2+bs+k)$ for the transfer function of a mass-spring-dashpot, and any partial-fractions sum of such pieces.

Two remarks keep the definition honest. A polynomial such as $s^2 + 1$ is a rational function too, because $s^2+1 = (s^2+1)/1$. And a rational function can be written in many ways, because top and bottom may share a factor:

$$
\frac{s-2}{s^2-4} = \frac{s-2}{(s-2)(s+2)} = \frac{1}{s+2} \qquad (s \neq 2).
$$

The left side is undefined at $s=2$ (it would read $0/0$) but the right side is perfectly fine there. They are the same function everywhere except at that one point, and the simpler form tells the truth about what the function does near $s = 2$: nothing dramatic.

> **Definition: reduced form**
>
> A rational function $q(s)/p(s)$ is in **reduced form** if the numerator $q$ and the denominator $p$ have no root in common (complex roots included). Any rational function can be brought to reduced form by cancelling every common factor.

Why does this matter? Because the next definition (a pole) is the place where the denominator is zero, and a common factor would put a zero in the denominator that the function does not really feel. Always reduce first.

> **Worked example 15.1: reducing and listing zeros of the denominator**
>
> (a) $F(s) = \dfrac{s+3}{s^2+2s-3}$. Factor the denominator: $s^2+2s-3 = (s+3)(s-1)$, since $3\cdot(-1) = -3$ and $3 + (-1) = 2$. The factor $s+3$ is common, so $F(s) = \dfrac{1}{s-1}$ in reduced form.
>
> (b) $G(s) = \dfrac{s^2+1}{(s^2+2s+5)(s+4)}$. The numerator has roots $\pm i$. The denominator has roots $s=-4$ and, from the quadratic formula, $s = \dfrac{-2 \pm \sqrt{4-20}}{2} = -1 \pm 2i$. No common root, so $G$ is already reduced.
>
> (c) $H(s) = \dfrac{1}{s^2+6s+13}$. Completing the square, $s^2+6s+13 = (s+3)^2 + 4$, so the denominator vanishes at $s = -3 \pm 2i$.
>
> (d) $K(s) = 7 - s^2$. This is a polynomial over 1, so there is no denominator to vanish.

## 15.3 Poles

### The definition

> **Definition: pole**
>
> Let $F(s) = q(s)/p(s)$ be a rational function in reduced form. The **poles** of $F$ are the complex numbers $s$ at which the denominator $p(s)$ equals zero, that is, the points where $F$ is not defined. Complex poles are allowed and are the interesting case.

Notation: we write $s = \sigma + i\beta$ with $\sigma$ the real part and $\beta$ the imaginary part when we need to separate them, and $|F(s)|$ for the magnitude (absolute value) of the complex number $F(s)$.

Examples from the course, in order: $1/(s^2+8s+7) = 1/((s+1)(s+7))$ has poles at $s=-1$ and $s=-7$. The function $(s-2)/(s^2-4)$ reduces to $1/(s+2)$ and has one pole only, $s=-2$: the root $s=2$ of the *unreduced* denominator is not a pole. The function $1/(s^2+4)$ has poles $s=\pm 2i$, and $s^2+1$ has none. Multiplying two functions collects the poles of both: $1/((s^2+8s+7)(s^2+4))$ has poles $-1$, $-7$, $2i$, $-2i$.

For the standard system $p(D)x = f(t)$ the transfer function is $W(s) = 1/p(s)$, which has numerator $1$ and so is automatically in reduced form. Its poles are exactly the roots of $p$:

> **Key idea: poles of a standard LTI system**
>
> For $p(D)x = f$, the poles of $W(s) = 1/p(s)$ are the characteristic roots. Poles generalise characteristic roots to every LTI system, including those with no ODE.

### Why "pole"? Graphs near poles

What does it mean for $F$ to be "not defined" at a pole? The answer is not "zero" or "a hole": near a pole, $|F(s)|$ becomes arbitrarily large. Take $F_1(s) = 1/s$ and let $s$ be real first. Then $|F_1(s)| = 1/|s|$: for $s = 0.1$ it is $10$, for $s = 0.01$ it is $100$, and it blows up as $s \to 0$. For $F_2(s) = 1/(s^2-4) = 1/((s-2)(s+2))$ the denominator vanishes at $s=\pm 2$, so the graph of $|F_2|$ has a vertical asymptote at each of these two numbers. The course's picture is a circus tent: the poles of the function are the tent poles, the vertical asymptotes.

<!-- visual:f15-1 -->

The figure shows both graphs. Notice that each asymptote is a line the curve climbs without limit, on both sides of the pole, and that far away the curves fall towards $0$.

For complex $s = a + ib$, the value $|F(s)|$ depends on two real variables $a$ and $b$, so its graph is a surface over the complex plane, with the height of the surface at the point $s$ equal to $|F(s)|$. Near a simple pole $s_0$, the function behaves like $c/(s - s_0)$ for some constant $c \neq 0$, so the height is about $|c|/\operatorname{dist}(s, s_0)$, where $\operatorname{dist}$ is the ordinary distance in the plane. The surface shoots up into a spike over each pole and, in the pole diagrams met in practice, falls to $0$ far from the poles. Roughly speaking: **$|F(s)|$ is large near the poles.** Section 15.7 turns this rough statement into a precise one.

> **Warning: zeros do not cancel the picture**
>
> The numerator also shapes the surface: where $q(s) = 0$ the height is $0$. Poles tell you where $|F|$ is infinite; zeros tell you where it is zero. Only poles are marked on a pole diagram, so the diagram is a crude sketch of $|F|$, not the whole function.

## 15.4 Pole diagrams

> **Definition: pole diagram**
>
> The **pole diagram** of a function $F(s)$ is the complex $s$-plane (horizontal axis the real part, vertical axis the imaginary part) with an X marking each pole. The **pole diagram of an LTI system** is the pole diagram of its transfer function.

> **Worked example 15.2: reading poles and drawing the diagram**
>
> (a) $F(s) = \dfrac{1}{s^2+6s+10}$. Complete the square: $s^2+6s+10 = (s+3)^2+1$, zero when $(s+3)^2 = -1$, so $s=-3\pm i$. The diagram has two X marks, at $(-3, 1)$ and $(-3, -1)$, mirror images across the real axis.
>
> (b) $F(s) = \dfrac{1}{((s+3)^2+1)(s+2)(s+4)}$ has the poles of part (a) together with $-2$ and $-4$: four marks in all.
>
> (c) The system $\ddot{x} + 8\dot{x} + 7x = f(t)$ has $W(s) = 1/(s^2+8s+7) = 1/((s+1)(s+7))$ and the diagram has two marks on the real axis at $-1$ and $-7$.
>
> (d) The system $\ddot{x} + 4\dot{x} + 6x = \dot{y}$, with input $y$ and output $x$ (rest initial conditions). Transforming, $(s^2+4s+6)X = sY$, so $W(s) = s/(s^2+4s+6)$. The quadratic has roots $s = -2 \pm \sqrt{4-6} = -2 \pm i\sqrt{2}$. The numerator $s$ is zero at $s=0$, which is not a root of the denominator, so the fraction is reduced and the poles are $-2 \pm i\sqrt{2}$. The zero at $s = 0$ is not drawn.

Two facts about the diagrams in the examples are no accident. First, poles of a rational function with real coefficients come in **conjugate pairs**: if $-3 + i$ is a root of a real polynomial then so is $-3 - i$. So the diagram of every real system is symmetric about the real axis. Second, the pole diagram does not carry the constant factors: $1/(s+1)$ and $17/(s+1)$ have the same diagram.

## 15.5 Poles and exponential growth rate

### The real problem

A function $f(t)$ with transform $F(s)$ may be $e^{3t}$, which explodes, or $e^{-3t}$, which dies, or $1$, which stays put. For long times we want a single number that says how fast $f$ grows or decays. This number is the exponential growth rate, and the point of this section is that it can be read off the pole diagram without inverting anything.

### Definition and examples

> **Definition: exponential growth rate**
>
> The **exponential growth rate** of a function $f(t)$ is the smallest number $a$ such that
>
> $\displaystyle \lim_{t\to\infty} \frac{f(t)}{e^{bt}} = 0 \quad\text{for every } b > a. \qquad (15.1)$

In words, $f$ grows more slowly than every exponential $e^{bt}$ whose rate $b$ is larger than $a$. A negative growth rate means $f$ decays exponentially.

Examples from the course: $e^{2t}$ has growth rate $2$. $e^{-2t}$ has growth rate $-2$. The constant function $1$ has growth rate $0$. The function $\cos t$ has growth rate $0$ because $\cos t / e^{bt} \to 0$ for each $b > 0$ (the numerator is bounded by 1, the denominator tends to infinity). The function $f(t) = t$ has growth rate $0$, which can look wrong, since $t \to \infty$. But a linear function loses to every positive exponential: for $b > 0$, L'Hôpital's rule gives $t/e^{bt} \to 1/(be^{bt}) \to 0$. Finally $e^{t^2}$ has *no* exponential growth rate: it beats every exponential.

### The theorem

> **Theorem 15.1 (poles and growth rate)**
>
> Let $f(t)$ have a Laplace transform $F(s)$ that is a proper rational function in reduced form (the degree of the numerator is less than the degree of the denominator). Then the exponential growth rate of $f$ is the largest real part among the poles of $F$.

The course states this for the transforms it uses and checks it on examples. The rational case is exactly the case of linear ODEs and covers every example below, and it can be proved.

**Proof (rational case).** Partial fractions (Chapter 13) write $F$ as a sum of terms $A/(s-r)^k$ with $r$ a pole and $k$ at most its multiplicity (for a conjugate pair we may combine terms into quadratics $((s-a)^2+b^2)$). By the table of Chapter 13 and the $s$-shift rule, the inverse transform of a term is a constant multiple of $t^{k-1}e^{at}$ times $\cos bt$ or $\sin bt$, where the pole is $r = a + ib$. Each such term has exponential growth rate exactly $a$, because for any $\varepsilon > 0$ the quotient $t^{k-1}e^{at}/e^{(a+\varepsilon)t} = t^{k-1}e^{-\varepsilon t}$ tends to $0$ (an exponential beats every power), while the quotient with $\varepsilon<0$ does not tend to $0$. Now let $a_{\max}$ be the largest real part of any pole. For $b > a_{\max}$ every term divided by $e^{bt}$ tends to $0$, and so does the finite sum. For $b < a_{\max}$ the sum does not tend to $0$ after dividing by $e^{bt}$: the terms with $\operatorname{Re} r = a_{\max}$ are present with nonzero coefficient because $F$ is in reduced form, so those poles are genuine. Let $j$ be the largest power of $t$ among those terms. Dividing the sum by $t^{j}e^{a_{\max}t}$ leaves a nonzero combination of a constant, cosines and sines (different frequencies cannot cancel one another), plus terms that tend to $0$. A nonzero combination of this kind does not tend to $0$ (its mean square over a long window stays positive). So the quotient with $t^{j}e^{a_{\max}t}$ has absolute value at least some fixed $c>0$ at arbitrarily large times, and since $t^{j}e^{(a_{\max}-b)t}\to\infty$ for $b<a_{\max}$, the quotient with $e^{bt}$ is unbounded and certainly does not tend to $0$. Hence $a_{\max}$ is the smallest admissible $a$. $\blacksquare$

> **Worked example 15.3: checking the theorem**
>
> (a) $f(t) = 4e^{3t} - e^{t}\sin 2t + 5e^{-6t}$. Its transform is $F(s) = \dfrac{4}{s-3} - \dfrac{2}{(s-1)^2+4} + \dfrac{5}{s+6}$, with poles $s = 3$, $s = 1 \pm 2i$, $s = -6$. The largest real part is $3$. (Do not be misled by the size of $-6$: $3 > 1 > -6$.) Directly: as $t \to \infty$ the term $4e^{3t}$ dominates, so the growth rate is $3$.
>
> (b) $g(t) = e^{-2t}\cos 5t + 3te^{-t}$. By the $s$-shift rule, $G(s) = \dfrac{s+2}{(s+2)^2+25} + \dfrac{3}{(s+1)^2}$. Poles: $-2 \pm 5i$ and $s=-1$ (a double pole). Largest real part $-1$, so the growth rate is $-1$. Directly: $te^{-t}$ decays like $e^{-t}$ times a polynomial, much more slowly than $e^{-2t}$, so it dominates.

### What a growth rate does and does not decide

The consequence is a rule of thumb that the course states for the sign of the growth rate:

- If the growth rate is negative, $f(t) \to 0$ as $t \to \infty$.
- If the growth rate is positive, $f$ is unbounded as $t \to \infty$: its envelope grows exponentially. (If the poles that set the rate are complex, $f$ oscillates, so $|f(t)|$ keeps returning to $0$ and does not tend to $\infty$; for example $e^{t}\cos t$.)
- If the growth rate is exactly $0$, the pole diagram alone cannot say whether $f$ stays bounded or grows slowly.

The third case is not a technicality. The functions $1$ and $t$ have transforms $1/s$ and $1/s^2$, the same pole diagram, an X at the origin. Yet one stays bounded and the other grows without limit. Likewise $\cos t$ and $t\cos t$ both have poles at $\pm i$.

> **Worked example 15.4: growth rates from poles (the course's six-function exercise, with new numbers)**
>
> | Function | Poles | Growth rate | What it tells us about $f(t)$ |
> |---|---|---|---|
> | $\dfrac{1}{s^2+4s+13}$ | $-2 \pm 3i$ | $-2$ | $f \to 0$ (in fact $\tfrac13 e^{-2t}\sin 3t$) |
> | $\dfrac{s+1}{(s-1)(s+3)}$ | $1,\ -3$ | $1$ | $f$ unbounded (here $f \to \infty$, since both poles are real) |
> | $\dfrac{5}{s^2+9}$ | $\pm 3i$ | $0$ | undecided: here $f = \tfrac53\sin 3t$, bounded |
> | $\dfrac{1}{s^2(s+2)}$ | $0$ (double), $-2$ | $0$ | undecided: here $f = -\tfrac14 + \tfrac12 t + \tfrac14 e^{-2t}$, which grows linearly |
> | $\dfrac{3}{(s^2+2s+5)(s+3)}$ | $-1 \pm 2i,\ -3$ | $-1$ | $f \to 0$ |
>
> In the second row the numerator $s+1$ has no common root with the denominator, so both poles are genuine. The fourth row reads the partial fractions $\frac{1}{s^2(s+2)} = \frac{-1/4}{s} + \frac{1/2}{s^2} + \frac{1/4}{s+2}$.

### What the poles do not see

Shift a function in time: for $a > 0$ let $g(t) = u(t-a)f(t-a)$, which is $f$ delayed by $a$ (Chapter 14). Its transform is $G(s) = e^{-as}F(s)$. The factor $e^{-as}$ is not rational, but it is finite and never zero for every complex $s$, so the points where $G$ becomes infinite are exactly those where $F$ does: $G$ and $F$ have the same poles. (Here "pole" is used in the sense of Section 15.3, a point near which $|G|$ is unbounded, which extends the rational definition.) The pole diagram can detect *how fast and how oscillating* a signal is for large $t$, but it cannot detect *when* the signal starts. The same blindness explains why the diagram says nothing about behaviour at small $t$.

## 15.6 Poles and stability

### The question

A system is **stable** if every solution of the unforced (homogeneous) equation $p(D)x = 0$ tends to $0$ as $t \to \infty$: left alone, the system always returns to equilibrium. This is the definition of Chapter 8, where we proved the equivalent criterion that all characteristic roots have negative real part. The poles of $W(s) = 1/p(s)$ are those roots, so the criterion becomes a statement about the diagram.

> **Key idea: stability criterion from the pole diagram**
>
> A system $p(D)x = f$ is stable if and only if all its poles have negative real part, that is, all poles lie **strictly inside the left half-plane** $\operatorname{Re}(s) < 0$. A pole on the imaginary axis already spoils stability.

To see why from first principles, recall that each solution of $p(D)x = 0$ is a combination of terms $t^k e^{\sigma t}\cos\beta t$ and $t^k e^{\sigma t}\sin\beta t$, one family for each characteristic root $\sigma + i\beta$. By the argument in Section 15.5 such a term tends to $0$ exactly when $\sigma < 0$. If one root has $\sigma > 0$ its term grows. If $\sigma = 0$ the term is a pure sinusoid (or a polynomial times one), which does not decay.

### Reading the whole diagram, not just stability

The location of a pole $\sigma + i\beta$ carries two numbers, and each has a meaning for the unforced response.

- The **real part** $\sigma$ is the exponential rate: the term behaves like $e^{\sigma t}$. A pole further left decays faster. The time constant is $1/|\sigma|$, and after a time of about $4.6/|\sigma|$ the term has dropped to 1 percent of its starting size (because $\ln 100 \approx 4.605$).
- The **imaginary part** $\beta$ is the oscillation frequency: the term contains $\cos\beta t$ and $\sin\beta t$. A pole on the real axis ($\beta = 0$) gives no oscillation.
- Long-time behaviour is governed by the **rightmost** poles, the ones with the largest real part, since their terms decay most slowly. These are called the *dominant* poles.

> **Worked example 15.5: five systems, three questions**
>
> Each system below is described by its poles.
>
> | System | Poles |
> |---|---|
> | P | $-1,\ +1$ |
> | Q | $-2,\ -5$ |
> | R | $-1 \pm 4i$ |
> | S | $-3,\ -\tfrac12 \pm 2i$ |
> | T | $\pm 2i,\ -1$ |
>
> *Which are stable?* All real parts must be negative. P has the pole $+1$, which grows like $e^{t}$: not stable. T has two poles on the imaginary axis, giving sinusoids that never decay: not stable. Q, R and S are stable.
>
> *Which decays fastest?* Among the stable systems, compare the rightmost real parts: Q has $-2$, R has $-1$, S has $-\tfrac12$. The most negative rightmost real part wins, so Q decays fastest, like $e^{-2t}$, while S is slowest, like $e^{-t/2}$. S needs about $4.6/0.5 = 9.2$ time units to fall to 1 percent, Q about $4.6/2 = 2.3$.
>
> *Which decays fastest without oscillating?* Among the stable systems only Q has all poles on the real axis, so only Q returns to equilibrium without any oscillation. R and S oscillate with circular frequencies $4$ and $2$ respectively (S also has a non-oscillating piece $e^{-3t}$, but its slow part $e^{-t/2}$ does oscillate).

(The question set in this example follows the course's problem-solving video on pole diagrams, which asks for the stable systems, the fastest decay, and the fastest decay without oscillation; the poles here are our own.)

<!-- visual:f15-2 -->

The figure gathers the dictionary between the position of a pole and the shape of the corresponding term. Look at how moving a pole left squeezes the envelope, how moving it up raises the frequency, and how the axis cases sit exactly on the borderline.

### Second-order systems with positive coefficients

For $m\ddot{x} + b\dot{x} + kx = f$ with $m, b, k > 0$ (mass, damping and spring constants, all positive) the system is always stable. The course's applet notes state this fact; here is a proof. The poles are the roots of $ms^2 + bs + k$.

**Proof.** If the discriminant $b^2 - 4mk$ is nonnegative the roots are real. Their sum is $-b/m < 0$ and their product is $k/m > 0$. A positive product means the two real roots have the same sign, and a negative sum means that sign is negative. If $b^2-4mk < 0$ the roots are complex conjugates with real part $-b/(2m) < 0$. In both cases all poles lie in the open left half-plane. $\blacksquare$

> **Warning: positivity of coefficients is enough only in degree two**
>
> *Beyond the course:* for higher-order systems positive coefficients do not guarantee stability. The polynomial $p(s) = s^3 + s^2 + s + 6$ has all coefficients positive, yet $p(-2) = -8 + 4 - 2 + 6 = 0$, so $s^3 + s^2 + s + 6 = (s+2)(s^2 - s + 3)$, and the quadratic factor has roots $\tfrac12 \pm \tfrac{\sqrt{11}}{2} i$ in the *right* half-plane. The system is unstable. Always locate the actual roots.

### Experiment: moving a pole

The interactive below lets you place one conjugate pair of poles, $\sigma \pm i\beta$, and optionally a real pole, and see the unforced response and the verdict. Try putting the pair on the imaginary axis and watch the oscillation refuse to die; then push it slightly left.

<!-- visual:i15-2 -->

## 15.7 Poles and amplitude response

### The real problem

A stable system driven by $B\cos\omega t$ eventually vibrates at the driving frequency with a fixed amplitude. Which $\omega$ makes that amplitude largest? Chapter 10 answered it by differentiating a gain formula. Engineers want something faster: a glance at the pole diagram that says "the system will respond most near frequency 3". The idea is simple. Where $|W(s)|$ is large the surface $|W|$ has mountains, the mountains are at the poles, and the driving frequency enters through the point $s = i\omega$ on the imaginary axis. So the amplitude response should be big when $i\omega$ passes close to a pole.

The course introduces this with two quick pictures. In its first, a diagram has three marked points A, B and C, with A near a pole and B and C far from every pole; since $|F|$ is large near poles, A is the best guess for the largest value of $|F|$. In its second, one pole sits at about $3i$ on the positive imaginary axis and the others lie further to the left; the largest value of $|F|$ along the positive imaginary axis is then guessed to be near $3i$. The guess locates the peak only approximately: a diagram cannot say exactly where the maximum is, only that it is likely near the pole.

### Amplitude response is $|W(i\omega)|$

Take $p(D)x = B\cos\omega t$ with transfer function $W(s) = 1/p(s)$. Complexify (Chapter 8): the input $Be^{i\omega t}$ has real part $B\cos\omega t$. If $p(i\omega) \neq 0$ the exponential response formula gives the complex solution $Be^{i\omega t}/p(i\omega)$, and taking real parts,

$$
x_p(t) = \frac{B\cos(\omega t - \varphi)}{|p(i\omega)|}, \qquad \varphi = \operatorname{Arg} p(i\omega). \tag{15.2}
$$

If the system is stable, every solution approaches $x_p$ (the transient dies), so the long-run amplitude is $B$ times

$$
g(\omega) = \frac{1}{|p(i\omega)|} = |W(i\omega)|. \tag{15.3}
$$

This is the **amplitude response** (also called the gain). We derived (15.3) for systems $p(D)x = f$; the same statement, $|W(i\omega)|$, is the gain for any stable LTI system with transfer function $W$, but we have only proved the ODE case.

Here is the picture. Graph the height $|W(s)|$ over the whole $s$-plane: a surface with a spike over each pole. Slice the surface with the vertical plane standing on the imaginary axis. The curve cut out of the surface is the amplitude response: height $|W(i\omega)|$ above the point $i\omega$. The course calls it the part of the graph that lies above the imaginary axis. Because poles of a stable system are *off* the imaginary axis, the slice passes beside the spikes, never through one, so the gain is finite.

### A precise version: distances to the poles

Suppose $p$ has degree $n$ and leading coefficient $m$. Then $p(s) = m(s-r_1)(s-r_2)\cdots(s-r_n)$ with $r_1, \ldots, r_n$ the poles, and

$$
g(\omega) = |W(i\omega)| = \frac{1}{m\,|i\omega - r_1|\,|i\omega - r_2|\cdots|i\omega - r_n|}. \tag{15.4}
$$

Each factor $|i\omega - r_j|$ is the ordinary distance in the plane from the point $i\omega$ on the imaginary axis to the pole $r_j$ (the modulus of a product is the product of moduli). So **the gain is the reciprocal of $m$ times the product of the distances from $i\omega$ to all the poles.** The gain is large when the product is small, that is, when $i\omega$ is close to a pole. Poles come in conjugate pairs. For $\omega > 0$ the point $i\omega$ is closer to a pole with positive imaginary part than to its mirror image, so when a pole has imaginary part well above $0$ the pole in the upper half-plane is the one that can make the product small; its conjugate is always farther away and changes more slowly with $\omega$.

> **Worked example 15.6: gain from distances**
>
> Take $\ddot{x} + 2\dot{x} + 10x = B\cos\omega t$. Here $m = 1$ and $p(s) = s^2+2s+10 = (s+1)^2+9$, with poles $r = -1 \pm 3i$.
>
> *At $\omega = 3$.* The distance from $3i$ to the pole $-1+3i$ is $|3i - (-1+3i)| = |1| = 1$. The distance from $3i$ to the other pole $-1 - 3i$ is $|3i + 1 + 3i| = |1 + 6i| = \sqrt{37}$. So $g(3) = 1/(1\cdot\sqrt{37}) \approx 0.1644$.
>
> *Check by direct evaluation.* $p(3i) = 10 - 9 + 6i = 1 + 6i$, whose modulus is $\sqrt{37}$. Same answer.
>
> *Table.* Evaluating $|p(i\omega)| = \sqrt{(10-\omega^2)^2 + 4\omega^2}$:
>
> | $\omega$ | $0$ | $1$ | $2$ | $3$ | $\sqrt 8 \approx 2.83$ | $4$ | $5$ |
> |---|---|---|---|---|---|---|---|
> | $g(\omega)$ | $0.1000$ | $0.1085$ | $0.1387$ | $0.1644$ | $0.1667$ | $0.1000$ | $0.0555$ |
>
> The gain peaks near $\omega = 3$, the imaginary part of the pole, but the peak is at $\omega = \sqrt8$ with height $1/6$, slightly to the left. Equation (15.4) explains the small shift: the far pole $-1-3i$ contributes a distance that changes as $\omega$ moves, and it pushes the maximum leftward.

<!-- visual:f15-3 -->

The figure shows the pole diagram of this example with the point $i\omega$ and the two distances drawn as segments, together with the gain curve below it. Notice how the shorter segment shrinks as $\omega$ approaches $3$ and the gain climbs, and that the longer segment stays comparatively long and barely changes.

### Where exactly is the peak? Practical resonance from the poles

Write the poles of a monic ($m = 1$) second-order system as $-\sigma \pm i\beta$, with $\sigma > 0$ the decay rate and $\beta > 0$ the oscillation frequency. (Notation change: in Section 15.6 the symbol $\sigma$ was the real part of the pole; from here on the real part is $-\sigma$, so that $\sigma$ is positive.) Then $p(s) = (s+\sigma)^2 + \beta^2 = s^2 + 2\sigma s + (\sigma^2+\beta^2)$. So $b = 2\sigma$ and $k = \sigma^2 + \beta^2$ in the notation $s^2 + bs + k$, and

$$
|p(i\omega)|^2 = (k-\omega^2)^2 + b^2\omega^2 .
$$

Substitute $u = \omega^2$ and let $h(u) = (k-u)^2 + b^2u$. This is a parabola opening upwards, with $h'(u) = -2(k-u) + b^2$. Setting $h'(u) = 0$ gives $u = k - b^2/2 = \sigma^2 + \beta^2 - 2\sigma^2$, that is,

$$
\omega_r^2 = \beta^2 - \sigma^2. \tag{15.5}
$$

If $\beta > \sigma$ this is a positive number and $h$ is smallest there, so the gain peaks at the **practical resonant frequency** $\omega_r = \sqrt{\beta^2-\sigma^2}$. The minimum value is $h = b^2(k - b^2/4) = 4\sigma^2\beta^2$, so the peak gain is

$$
g_{\max} = \frac{1}{2\sigma\beta}. \tag{15.6}
$$

If $\beta \le \sigma$ the vertex $u = \beta^2-\sigma^2$ is not positive, and since $\omega \geq 0$ means $u \geq 0$, the smallest $h$ on $u \ge 0$ is at $u = 0$: the gain is largest at $\omega = 0$ and falls steadily afterwards, so there is no practical resonance. In pole language: **there is a practical resonance exactly when the pole lies more than $45^\circ$ away from the negative real axis**, because $\beta > \sigma$ says the pole's imaginary part exceeds its distance to the left of the imaginary axis. For a general leading coefficient $m$, divide $p$ by $m$ first: the monic polynomial has the same poles, so (15.5) is unchanged, and the gain is the monic gain divided by $m$.

Numerical sanity check with Worked example 15.6: $\sigma = 1$, $\beta = 3$, so $\omega_r^2 = 9 - 1 = 8$, $g_{\max} = 1/(2\cdot1\cdot3) = 1/6$. Both agree with the table.

The relation $\omega_r^2 = \beta^2-\sigma^2$ corresponds to the formula $\omega_r = \sqrt{k/m - b^2/(2m^2)}$ of Chapter 10: with $m=1$, $k - b^2/2 = \sigma^2+\beta^2-2\sigma^2$. The pole picture says it in one line: $\omega_r \approx \beta$ when damping is light ($\sigma \ll \beta$), and the peak disappears as the pole swings down towards the real axis.

> **Worked example 15.7: lightly and heavily damped, same $k$**
>
> Keep $k = 10$ and vary $b$ in $\ddot{x} + b\dot{x} + 10x$.
>
> - $b = 2$: poles $-1 \pm 3i$, $\beta = 3 > \sigma = 1$, so $\omega_r = \sqrt 8 \approx 2.83$, $g_{\max} = 1/6 \approx 0.167$, compared with $g(0) = 0.1$.
> - $b = 4$: poles $-2 \pm i\sqrt 6$, $\beta = \sqrt6 \approx 2.45 > \sigma = 2$, so $\omega_r^2 = 6 - 4 = 2$, $\omega_r \approx 1.41$ and $g_{\max} = 1/(2\cdot 2\sqrt6) \approx 0.1021$, only slightly above $g(0)=0.1$. Resonance is barely visible.
> - $b = 6$: poles $-3 \pm i$, still complex (the system is underdamped), but $\beta = 1 < \sigma = 3$. There is no practical resonance: $g(0) = 0.1$ is the maximum, and for example $g(1) = 1/|9+6i| \approx 0.0925$ is smaller.
>
> The third case is the one to remember: complex poles alone do not guarantee a peak. The system must be *sufficiently lightly damped*, not merely underdamped.

> **Warning: limits of the pole-diagram estimate**
>
> The estimate "peak near the imaginary part of the nearest pole" is a heuristic. It works for light damping and well-separated poles. It does not give exact locations (Worked example 15.6 gives $\sqrt8$, not $3$), it needs a stable system (for a pole on the imaginary axis, $|W(i\omega)|$ is infinite at that frequency and (15.3) does not describe a steady state), and the numerator of $W$ matters: zeros kill the gain nearby (Exercise 10).

## 15.8 Exploring the amplitude response and the pole diagram

The course provides a Mathlet, *Amplitude Response: Pole Diagram*, built on the system $\ddot{x} + b\dot{x} + kx = k\cos\omega t$. Here the gain is $k/|p(i\omega)|$, which is the gain of (15.3) multiplied by $k$, so that the response at $\omega = 0$ is exactly $1$. The Mathlet shows three views at once: the pole diagram of $W$, the amplitude response curve, and a 3D surface of $|k/p(s)|$ over the complex plane. A yellow curve lies on the surface above the imaginary axis and is the amplitude response, a yellow dot marks the current $\omega$ (and its mirror at $-i\omega$, because $\cos\omega t$ is the real part of both $e^{i\omega t}$ and $e^{-i\omega t}$), and the surface rises into mountains at the poles. As $i\omega$ approaches a pole the yellow curve runs up the side of the mountain.

The interactive below reproduces the pole diagram and amplitude response views (the 3D surface is replaced by the slice that matters).

<!-- visual:i15-1 -->

The course asks four questions about the applet. Answers, in our words:

1. *Why can't the response become infinite by putting $i\omega$ directly on a pole?* Because $i\omega$ is confined to the imaginary axis, and for $b, k > 0$ the poles are never on it.
2. *Why are the poles in the left half-plane for all choices of $b$ and $k$?* Because both are positive and every second-order system with positive coefficients is stable (Section 15.6).
3. *With $b = 1.5$ and $k = 0.4$ what happens?* The discriminant $b^2 - 4k = 0.65 > 0$, so the poles are real: $-0.75 \pm \sqrt{0.1625}\approx -0.347$ and $-1.153$. The maximum response is at $\omega = 0$.
4. *With $b = 1.1$, $k = 0.4$?* Now $b^2-4k = -0.39 < 0$, the poles are a complex pair, $-0.55 \pm 0.312i$, but $\beta = 0.312 < \sigma = 0.55$, so by (15.5) there is still no practical resonance: the peak stays at $\omega = 0$.

Try the setting the course suggests, $b = 0.75$, $k = 2$. The poles are $-0.375 \pm 1.364i$, equation (15.5) gives $\omega_r^2 = 1.364^2 - 0.375^2 = 1.719$, so $\omega_r \approx 1.311$, and the peak value of the plotted gain is $k/(b\beta)=2/(0.75\cdot1.364)\approx 1.956$.

## 15.9 Poles and the exponential response formula

The exponential response formula (ERF) of Chapter 8 says: if $p(r) \neq 0$ then $p(D)z = e^{rt}$ has the solution $z_p = e^{rt}/p(r)$, where $r$ is any real or complex number. Written with the transfer function, this is

$$
z_p(t) = W(r)\,e^{rt}, \qquad W(r) = \frac{1}{p(r)} . \tag{15.7}
$$

So the transfer function is *the factor by which the system multiplies an exponential input*. Sinusoids are the case $r = i\omega$: that is how (15.3) arose. For $r$ real, we get the response to $e^{rt}$.

Now ask: when does the formula break? Exactly when $p(r) = 0$, that is, when $r$ is a pole of $W$. Then $W(r)$ is infinite and (15.7) is meaningless. This is the case of Chapter 10: the input is itself a solution of the homogeneous equation, and the system is driven at one of its own natural exponents. If $r$ is a simple root of $p$, the resonant response formula gives $z_p = te^{rt}/p'(r)$, with an extra factor $t$.

> **Key idea: poles are the exponents the system answers with infinite gain**
>
> $W(r)$ is finite and gives the response to $e^{rt}$ unless $r$ is a pole. At a pole the response to $e^{rt}$ is $t e^{rt}$ times a constant (for a simple pole): resonance. The poles are the system's natural exponents.

> **Worked example 15.8: ERF at ordinary points and at a pole**
>
> The system is $\ddot{z} + 2\dot{z} + 10z = e^{rt}$, with $p(s) = s^2+2s+10$.
>
> *$r = 0.5$:* $p(0.5) = 0.25 + 1 + 10 = 11.25$, so $z_p = e^{0.5t}/11.25$.
>
> *$r = 2i$ (input $\cos 2t$ after taking real parts):* $p(2i) = 10 - 4 + 4i = 6 + 4i$, so $|W(2i)| = 1/\sqrt{52} \approx 0.1387$, matching the table in Worked example 15.6.
>
> *$r = -1+3i$, a pole:* $p(r) = (r+1)^2 + 9 = (3i)^2 + 9 = 0$. The formula (15.7) fails. Use the resonant response formula: $p'(s) = 2s+2$, so $p'(r) = 2(-1+3i)+2 = 6i$ and $z_p = \dfrac{te^{(-1+3i)t}}{6i}$.
>
> Taking real parts gives the response to the real input $e^{-t}\cos 3t$:
> $\operatorname{Re}\dfrac{te^{-t}(\cos 3t + i\sin 3t)}{6i} = \dfrac{t e^{-t}\sin 3t}{6}$. Check by substituting: with $x = \frac16 te^{-t}\sin 3t$ the left side $\ddot{x}+2\dot{x}+10x$ simplifies to $e^{-t}\cos 3t$, as required.
>
> The system is stable, so this response eventually decays, but its envelope $te^{-t}$ first grows until $t = 1$ because of the factor $t$: the system is resonating with an input whose exponent is one of its own.

The connection runs both ways. In Chapter 8 poles came as characteristic roots because $e^{rt}$ solves $p(D)x = 0$ exactly when $p(r) = 0$. In Chapter 14 the same numbers appeared as the places where $W(s) = 1/p(s)$ is undefined. Session 31 says that these are the same fact seen from the two sides: the *poles of $W$* are the *exponents the system produces on its own*.

## 15.10 Responses from rest and a Unit 3 review

### From the transfer function to the Laplace transform of the response

For an LTI system with transfer function $W(s)$ and input $f(t)$ with transform $F(s)$, the response from rest initial conditions has transform $X(s) = W(s)F(s)$ (Chapter 14). Its poles are the poles of $W$ together with the poles of $F$ (unless something cancels). That gives a recipe: to describe the long-run behaviour of a response *without computing it*, draw the pole diagram of $W(s)F(s)$, and read the dominant poles.

> **Worked example 15.9: the response to $\sin 3t$ from rest (in the style of Unit 3 Exam, Question 5)**
>
> Let $W(s) = \dfrac{s+6}{s^3+2s^2+5s}$. *(a) Pole diagram.* The denominator factors as $s(s^2+2s+5)$, with roots $0$ and $-1 \pm 2i$. The numerator root $-6$ is not among them, so the poles are $0, -1+2i, -1-2i$.
>
> *(b) Laplace transform of the response from rest to $\sin 3t$.* Since $\mathcal{L}(\sin 3t) = \dfrac{3}{s^2+9}$,
>
> $\displaystyle X(s) = W(s)\,\frac{3}{s^2+9} = \frac{3(s+6)}{(s^3+2s^2+5s)(s^2+9)} .$
>
> *(c) Poles of $X$.* $0$, $-1 \pm 2i$ from the system, and $\pm 3i$ from the input. The largest real part is $0$, so the growth rate is $0$ and Theorem 15.1 cannot say whether $x$ stays bounded. Partial fractions settle it:
>
> $\displaystyle X(s) = \frac{2/5}{s} + \frac{s-24}{26(s^2+9)} - \frac{3(19s-2)}{130\big((s+1)^2+4\big)} .$
>
> The last term decays like $e^{-t}$. The middle term inverts to $\tfrac{1}{26}(\cos 3t - 8\sin 3t)$, a steady sinusoid of amplitude $\sqrt{65}/26 \approx 0.3101$, which equals $|W(3i)|$ as (15.3) would predict (even though this system is not stable). The first term is a constant offset $2/5$, produced by the pole at $0$. So the response stays bounded and tends to $\tfrac25 + \tfrac{1}{26}(\cos 3t - 8\sin 3t)$.
>
> *(d) Is the system stable?* No: a pole sits at $0$, on the imaginary axis. Drive it by the input $1$ (transform $1/s$) and $X = W(s)/s$ has a *double* pole at $0$, so $x(t)$ contains $\tfrac65 t$ and grows without bound. A bounded input, unbounded output: the pole at $0$ is not harmless.

This is the point of the exercise in the exam: the pole diagram of a transfer function tells you what the rest response to a given input looks like, but only the pole diagram of the *whole* product $WF$ does it.

### Poles in a single review problem

The Unit 3 practice material asks for pole diagrams in the same breath as Fourier, convolution and impulse response. Two typical tasks follow. They can be done by looking at denominators alone.

> **Worked example 15.10: from poles to a function, and back**
>
> (a) Sketch the pole diagram of $F(s) = \dfrac{2}{(s+1)(s^2+2s+5)}$. Poles: $s=-1$ and $s^2+2s+5 = (s+1)^2+4 = 0$, i.e. $s = -1 \pm 2i$. Three marks, all with real part $-1$, one on the real axis and two at height $\pm2$.
>
> (b) Give a function $f(t)$ whose Laplace transform has poles at $s = 2$ and $s = -3 \pm 4i$ and nowhere else. Take $f(t) = e^{2t} + e^{-3t}\sin 4t$. Then $F(s) = \dfrac{1}{s-2} + \dfrac{4}{(s+3)^2+16}$, whose poles are $2$ and $-3\pm4i$. (Any combination $ae^{2t}+be^{-3t}\sin4t$ or with $\cos 4t$ also works, provided the coefficients are not zero.) The pole at $s=2$ makes $f$ grow like $e^{2t}$, and the pair makes a decaying oscillation of frequency $4$ that is lost beneath it.
>
> (c) Part II of Problem Set 8 reverses the direction: which functions $f(t)$ have a given pole diagram? For the diagram $\{-1 \pm 4i\}$ every function with a rational transform and exactly these poles has growth rate $-1$ and oscillates at circular frequency $4$, for example $ae^{-t}\sin 4t$ with $F(s) = 4a/((s+1)^2+16)$ (if a pole is repeated, a polynomial factor such as $t$ also appears). For the diagram $\{-1\}$ the growth rate is $-1$ and there is no oscillation. The empty diagram needs care: a rational function with no poles is a polynomial in $s$, and no ordinary function has a polynomial as its transform (the transform of an ordinary function tends to $0$ as $s \to \infty$ along the real axis). The transforms with an empty diagram are impulse-like, for instance $e^{-bs}$ for the delta function $\delta(t-b)$, and these are not rational. Theorem 15.1 was proved only for proper rational $F$, so for such non-rational examples the course's statements are for general guidance only.

## 15.11 Exercises

1. **(Concept)** Put each function in reduced form and list its poles: $F_1 = \dfrac{s+2}{s^2+5s+6}$, $F_2 = \dfrac{s^2+4}{s+1}$, $F_3 = \dfrac{s^2-1}{s^2+2s+1}$, $F_4 = \dfrac{3}{s^2+2s+2}$, $F_5 = s^3 + 2s$. Which two have the same pole diagram?
2. **(Computation)** For each $F$, draw the pole diagram, state the exponential growth rate of $f = \mathcal{L}^{-1}F$, and say what the diagram tells you about $f(t)$ as $t\to\infty$: (a) $\dfrac{2}{s+5}$; (b) $\dfrac{s-3}{(s-3)^2+4}$; (c) $\dfrac{1}{s(s+1)(s+2)}$; (d) $\dfrac{4}{s^2+2s+37}$.
3. **(Computation, adapted from Problem Set 8, Part I)** Find the pole diagram of $F(s)$ for (a) $f(t) = 5$; (b) $f(t) = 2e^{-t} + e^{-4t}$; (c) $f(t) = \cos 3t + e^{-2t}\sin t$.
4. **(Concept)** (a) Give two functions with the same pole diagram $\{0\}$, one bounded and one unbounded, and two with diagram $\{i, -i\}$. (b) Prove that $t$ has exponential growth rate $0$. (c) Explain why $e^{t^2}$ has no exponential growth rate.
5. **(Computation)** Find the poles and decide stability for (a) $\ddot{x} + 5\dot{x} + 6x = f$; (b) $\ddot{x} + 9x = f$; (c) $\ddot{x} - 2\dot{x} + 10x = f$; (d) $x''' + 3\ddot{x} + 3\dot{x} + x = f$; (e) $x''' + \ddot{x} + \dot{x} + 6x = f$. For each stable system give the rate at which free solutions decay.
6. **(Proof)** (a) Show that if all poles of $W = 1/p$ lie in the left half-plane, where $p$ is real and monic, then every coefficient of $p$ is positive. (b) Show by an example that the converse fails for degree $3$.
7. **(Computation, adapted from the problem-solving video)** Five systems have these poles. A: $-1.5,\ -4$. B: $-2 \pm 5i$. C: $-3,\ -0.8 \pm 2i$. D: $-6,\ 0.2 \pm i$. E: $\pm 3i,\ -2$. (a) Which are stable? (b) Which stable system has the fastest decay, and which the slowest? (c) Which stable system has the fastest decay without oscillation? (d) For the fastest, how long until the dominant term falls to 1 percent?
8. **(Application, adapted from Problem Set 8, Part II)** A sealed mechanical device is struck by a unit impulse and responds with $w(t) = u(t)e^{-t}\sin 2t$. (a) Find $W(s)$ and a characteristic polynomial $p(s)$ with $W = 1/p$ (the device is second order). (b) Sketch its pole diagram. (c) Transport vibrations excite it at circular frequencies near what value? Find the frequency it is most important to avoid and the peak gain.
9. **(Computation)** A system has $W(s) = 1/(s^2 + s + 16.25)$. (a) Find its poles. (b) Use equation (15.4) to find $g(3)$, $g(4)$ and $g(5)$. (c) Compare with the practical resonant frequency from (15.5) and with $g_{\max}$ from (15.6).
10. **(Concept and computation)** (a) For $W = 1/(s^2 + 2s + 10)$ use the distance formula to find $g(0)$ and to show that $g(\omega) \approx 1/\omega^2$ for large $\omega$. (b) For the system $\ddot{x} + 2\dot{x} + 10x = \dot{y}$ with input $y$ (transfer function $s/(s^2+2s+10)$) show that $g(0) = 0$, find the frequency of maximum gain and the maximum gain, and compare with the imaginary part of the pole.
11. **(Proof)** For $p(s) = s^2 + bs + k$ with $b, k > 0$ show that the gain has a maximum at some $\omega > 0$ if and only if $b^2 < 2k$, and that this is the same as $\beta > \sigma$ for the poles $-\sigma \pm i\beta$ (when they are complex). Then find the range of $b$ for which $\ddot{x} + b\dot{x} + 8x = f$ has a practical resonance, and the resonant frequency and peak gain when $b = 2$.
12. **(Computation)** For $\ddot{z} + 2\dot{z} + 10z = e^{rt}$ find $W(r)$ and the exponential response for (a) $r = 0$, $r = 2$, $r = -1$; (b) $r = 3i$, giving the real solution for input $\cos 3t$; (c) $r = -1+3i$ for the real input $e^{-t}\sin 3t$.
13. **(Computation, adapted from the Unit 3 Exam, Question 5)** Let $W(s) = \dfrac{s+8}{s^3+4s^2+13s}$. (a) Sketch the pole diagram. (b) Write the Laplace transform of the response from rest to the input $\sin 4t$. (c) Find the constant term in $x(t)$ for large $t$ and the amplitude of the steady oscillation.
14. **(Computation, adapted from the Unit 3 practice exam)** (a) Find $f(t)$ if $F(s) = \dfrac{3s}{(s+1)(s^2+2s+5)}$. (b) Give a function whose transform has poles at $1$ and $-2 \pm 5i$ and nowhere else. (c) Find the Laplace transform and the pole diagram of the solution of $\ddot{x} + 2\dot{x} + 2x = 1$ with rest initial conditions, then find $x(t)$ and $\lim_{t\to\infty}x(t)$.
15. **(Proof)** Let $a > 0$ and $g(t) = u(t-a)f(t-a)$. (a) Show that $F$ and $G$ have the same poles. (b) Show directly from definition (15.1) that $g$ and $f$ have the same exponential growth rate. (c) What does this say about what a pole diagram cannot tell you?
16. **(Application)** Design $\ddot{x} + b\dot{x} + kx = f$ so that free vibrations decay at least as fast as $e^{-2t}$, with the practical resonance exactly at $\omega = 5$. Find $b$, $k$, the poles, the peak gain, and $g(0)$.
17. **(Concept)** True or false, with reason. (a) $\dfrac{s+1}{s+1}$ has a pole at $-1$. (b) A system with poles $0$ and $-3$ is stable. (c) Systems with poles $-1\pm 3i$ and $-1 \pm 9i$ decay at the same rate. (d) The gain of a stable system is infinite at the frequency equal to the imaginary part of a pole.

### Solutions

> **Solution 15.1**
>
> $F_1 = \dfrac{s+2}{(s+2)(s+3)} = \dfrac{1}{s+3}$: pole $-3$.
>
> $F_2 = (s^2+4)/(s+1)$: numerator roots $\pm 2i$, denominator root $-1$, nothing common. Pole $-1$.
>
> $F_3 = \dfrac{(s-1)(s+1)}{(s+1)^2} = \dfrac{s-1}{s+1}$: pole $-1$ (the root $+1$ of the numerator is a zero, not a pole).
>
> $F_4 = \dfrac{3}{(s+1)^2+1}$: poles $-1 \pm i$.
>
> $F_5 = s^3+2s$ is a polynomial: no poles.
>
> $F_2$ and $F_3$ have the same pole diagram, a single X at $-1$, though they are different functions.

> **Solution 15.2**
>
> (a) Pole $-5$, growth rate $-5$, so $f(t) \to 0$ (here $f = 2e^{-5t}$).
>
> (b) $(s-3)^2+4 = 0$ gives $s = 3 \pm 2i$. Growth rate $3$, so $f$ is unbounded (it is $e^{3t}\cos 2t$, an oscillation with exponentially growing envelope; it does not tend to $\infty$ because it keeps crossing $0$).
>
> (c) Poles $0, -1, -2$; largest real part $0$. The diagram cannot decide. Partial fractions: $\dfrac{1}{s(s+1)(s+2)} = \dfrac{1/2}{s} - \dfrac{1}{s+1} + \dfrac{1/2}{s+2}$, so $f = \tfrac12 - e^{-t} + \tfrac12 e^{-2t} \to \tfrac12$, which is bounded.
>
> (d) $s^2+2s+37 = (s+1)^2 + 36$: poles $-1 \pm 6i$, growth rate $-1$, $f \to 0$ with oscillations of frequency $6$.

> **Solution 15.3**
>
> (a) $F = 5/s$: one pole at $0$.
>
> (b) $F = \dfrac{2}{s+1} + \dfrac{1}{s+4}$: poles $-1$ and $-4$.
>
> (c) $F = \dfrac{s}{s^2+9} + \dfrac{1}{(s+2)^2+1}$: poles $\pm 3i$ and $-2 \pm i$ (four marks).

> **Solution 15.4**
>
> (a) $f = 1$ and $f = t$ have transforms $1/s$ and $1/s^2$, both with the single pole $0$; the first is bounded and the second is unbounded. Likewise $\cos t$ ($s/(s^2+1)$) and $t\cos t$ (transform $(s^2-1)/(s^2+1)^2$) both have poles $\pm i$, but only the second grows.
>
> (b) For $b>0$, $\lim_{t\to\infty} t/e^{bt}$ has the form $\infty/\infty$. By L'Hôpital's rule it equals $\lim 1/(be^{bt}) = 0$. So $t/e^{bt}\to0$ for every $b>0$. For $b \le 0$ the quotient is $te^{-bt} \to \infty$, so $0$ is the smallest value that works: the growth rate is $0$.
>
> (c) For any fixed $b$, $e^{t^2}/e^{bt} = e^{t^2 - bt}$ and $t^2 - bt \to\infty$, so the quotient tends to $\infty$, not $0$. No $b$ satisfies (15.1).

> **Solution 15.5**
>
> (a) $s^2+5s+6 = (s+2)(s+3)$: poles $-2, -3$. Stable. Free solutions decay like $e^{-2t}$ (the slowest, rightmost pole).
>
> (b) $s^2+9$: poles $\pm 3i$. On the imaginary axis, so not stable (undamped oscillation).
>
> (c) $s = 1 \pm \sqrt{1-10} = 1 \pm 3i$. Real part $+1$, unstable (growth like $e^t$).
>
> (d) $s^3+3s^2+3s+1 = (s+1)^3$: poles $-1$ (triple). Free solutions are $e^{-t}(c_1 + c_2t + c_3t^2)$, which tend to $0$. Stable, decay rate $1$.
>
> (e) $s^3+s^2+s+6 = (s+2)(s^2-s+3)$ (expand: $s^3 - s^2 + 3s + 2s^2 - 2s + 6 = s^3+s^2+s+6$). Roots: $-2$ and $\tfrac12 \pm \tfrac{\sqrt{11}}{2}i$. The pair has real part $+\tfrac12$. Unstable.

> **Solution 15.6**
>
> (a) A real polynomial factors over the reals into monic factors $(s + a)$ with $-a$ a real root, and $(s^2 + 2\sigma s + c)$ for each conjugate pair $-\sigma \pm i\beta$, where $c = \sigma^2+\beta^2$. If all poles lie in the left half-plane then $a > 0$, $\sigma > 0$ and $c > 0$. Each factor has positive coefficients, and a product of polynomials with positive coefficients has positive coefficients (every coefficient of the product is a sum of products of positive numbers, and the sum is not empty). So $p$ has positive coefficients.
>
> (b) $p(s) = s^3 + s^2 + s + 6$ has positive coefficients, but by Exercise 5(e) its roots include $\tfrac12 \pm \tfrac{\sqrt{11}}{2}i$, in the right half-plane. In degree $2$ the converse does hold (Section 15.6).

> **Solution 15.7**
>
> (a) A, B, C have all real parts negative. D has $+0.2$ (grows slowly, like $e^{0.2t}$). E has $\pm 3i$ on the axis. So the stable systems are A, B, C.
>
> (b) Rightmost real parts: A $-1.5$, B $-2$, C $-0.8$. B has the most negative rightmost real part and decays fastest, like $e^{-2t}$. C is slowest, like $e^{-0.8t}$.
>
> (c) Without oscillation means all poles real. Only A. Its decay is $e^{-1.5t}$.
>
> (d) For B, $e^{-2t} = 0.01$ gives $t = \ln 100 / 2 \approx 2.30$.

> **Solution 15.8**
>
> (a) $W(s) = \mathcal{L}(e^{-t}\sin 2t) = \dfrac{2}{(s+1)^2+4} = \dfrac{2}{s^2+2s+5}$. Since $W = 1/p$, $p(s) = \tfrac12(s^2+2s+5)$. (Check by the initial values: $w(0+) = 0$ and $w'(0+) = 2 = 1/m$, so the leading coefficient is $m = \tfrac12$.)
>
> (b) Poles $-1 \pm 2i$: two marks at height $\pm 2$ with real part $-1$.
>
> (c) $\sigma = 1$, $\beta = 2$, so $\omega_r^2 = 4 - 1 = 3$ and the frequency to avoid is $\omega_r = \sqrt3 \approx 1.73$ (the imaginary part of the poles, $2$, is a rough guide). For the monic polynomial the peak gain is $1/(2\sigma\beta) = 1/4$, and the actual gain is $W = 2\times$ monic gain, so $g_{\max} = 1/2$. Check: $|W(i\sqrt3)| = 2/|5 - 3 + 2\sqrt3 i| = 2/\sqrt{4+12} = 2/4 = 0.5$. At $\omega=0$ the gain is $2/5 = 0.4$.

> **Solution 15.9**
>
> (a) $s^2+s+16.25 = (s+0.5)^2 + 16$. Poles $-0.5 \pm 4i$.
>
> (b) At $\omega=3$: $|3i - (-0.5+4i)| = |0.5 - i| = \sqrt{1.25} \approx 1.1180$ and $|3i - (-0.5-4i)| = |0.5+7i| = \sqrt{49.25} \approx 7.0178$. Product $\approx 7.846$, so $g(3) \approx 0.1275$.
>
> At $\omega = 4$: $|0.5| = 0.5$ and $|0.5 + 8i| = \sqrt{64.25} \approx 8.0156$. Product $\approx 4.0078$, so $g(4) \approx 0.2495$.
>
> At $\omega = 5$: $|0.5 + i| \approx 1.1180$ and $|0.5 + 9i| = \sqrt{81.25} \approx 9.0139$. Product $\approx 10.078$, so $g(5)\approx 0.0992$.
>
> (c) $\sigma = 0.5$, $\beta = 4$: $\omega_r^2 = 16 - 0.25 = 15.75$, $\omega_r \approx 3.969$, and $g_{\max} = 1/(2\cdot0.5\cdot4) = 0.25$. The value $g(4) = 0.2495$ is within a fraction of a percent of the peak, which shows how well "peak at the imaginary part of the pole" works for light damping.

> **Solution 15.10**
>
> (a) The poles are $-1 \pm 3i$. At $\omega = 0$ the distances from the origin to the poles are both $\sqrt{1+9} = \sqrt{10}$, so $g(0) = 1/(\sqrt{10}\sqrt{10}) = 0.1$. For large $\omega$ the distance from $i\omega$ to a pole $-1\pm3i$ is $\sqrt{1 + (\omega \mp 3)^2} \approx \omega$, so the product of two distances is about $\omega^2$ and $g \approx 1/\omega^2$. Check at $\omega = 100$: $1/|10 - 10000 + 200i| \approx 1.0008\times 10^{-4}$, close to $10^{-4}$.
>
> (b) $W(0) = 0/10 = 0$, so $g(0) = 0$: the zero at $s=0$ makes the surface sink to the plane above the origin. Now $g(\omega) = \omega/\sqrt{(10-\omega^2)^2 + 4\omega^2}$, so $1/g^2 = \dfrac{(10-\omega^2)^2}{\omega^2} + 4$. The first term is a square divided by $\omega^2$, so it is at least $0$ and equals $0$ exactly when $\omega^2 = 10$. Hence $1/g^2 \geq 4$ with equality at $\omega = \sqrt{10} \approx 3.162$, and $g_{\max} = \tfrac12$. The imaginary part of the pole is $3$, so the peak is close to it but not at it. Large $\omega$: $g \approx \omega/\omega^2 = 1/\omega$.

> **Solution 15.11**
>
> The gain is largest where $h(u) = (k-u)^2 + b^2u$ (with $u = \omega^2$) is smallest. $h'(u) = 2u - 2k + b^2$ vanishes at $u^\ast = k - b^2/2$ and $h$ is a parabola opening upward, so on $u \ge 0$ its minimum is at $u^\ast$ when $u^\ast > 0$ and at $u = 0$ otherwise. A maximum of the gain at some $\omega>0$ therefore happens exactly when $k - b^2/2 > 0$, that is $b^2 < 2k$.
>
> For complex poles $-\sigma\pm i\beta$, $b = 2\sigma$ and $k = \sigma^2+\beta^2$, so $b^2 < 2k \iff 4\sigma^2 < 2\sigma^2 + 2\beta^2 \iff \sigma^2 < \beta^2 \iff \sigma < \beta$.
>
> For $k = 8$: need $b^2 < 16$, i.e. $0 < b < 4$. For $b=2$: $\sigma = 1$, $\beta^2 = 8 - 1 = 7$, $\omega_r^2 = 7 - 1 = 6$, $\omega_r \approx 2.449$, and $g_{\max} = 1/(2\sqrt7) \approx 0.1890$. Check: $|p(i\sqrt6)| = |8 - 6 + 2\sqrt6 i| = \sqrt{4 + 24} = \sqrt{28}$ and $1/\sqrt{28} \approx 0.1890$.

> **Solution 15.12**
>
> $p(s) = s^2+2s+10$.
>
> (a) $r = 0$: $W = 1/10$, $z_p = 0.1$. $r = 2$: $p(2) = 4 + 4 + 10 = 18$, $z_p = e^{2t}/18$. $r = -1$: $p(-1) = 1 - 2 + 10 = 9$, $z_p = e^{-t}/9$.
>
> (b) $p(3i) = 10 - 9 + 6i = 1 + 6i$, so $W(3i) = 1/(1+6i)$ and $|W(3i)| = 1/\sqrt{37}\approx 0.1644$. The phase lag is $\varphi = \operatorname{Arg}(1+6i) = \arctan 6 \approx 1.406$ rad. The solution for input $\cos3t$ is $x_p = \dfrac{\cos(3t - 1.406)}{\sqrt{37}}$.
>
> (c) $r = -1+3i$ is a pole, so (15.7) fails. The resonant response formula gives $z_p = te^{rt}/p'(r) = te^{rt}/(6i)$. The input $e^{-t}\sin 3t$ is the imaginary part of $e^{rt}$, so $x_p = \operatorname{Im}\dfrac{te^{-t}(\cos3t + i\sin 3t)}{6i} = \operatorname{Im}\dfrac{te^{-t}(\sin 3t - i\cos 3t)}{6} = -\dfrac{t e^{-t}\cos 3t}{6}$.

> **Solution 15.13**
>
> (a) Denominator $s(s^2+4s+13) = s((s+2)^2+9)$: poles $0$ and $-2 \pm 3i$. The numerator root $-8$ is not among them.
>
> (b) $\mathcal{L}(\sin 4t) = 4/(s^2+16)$, so $X(s) = W(s)\dfrac{4}{s^2+16} = \dfrac{4(s+8)}{(s^3+4s^2+13s)(s^2+16)}$.
>
> (c) The pole at $0$ is simple: the residue of $W$ there is $8/13$, and the factor $4/(s^2+16)$ equals $4/16 = 1/4$ at $s = 0$, so $X$ contains $\dfrac{2/13}{s}$ and $x(t)$ contains the constant $2/13 \approx 0.1538$. The poles $\pm 4i$ give a steady oscillation of amplitude $|W(4i)|$. Since $4i(-16 + 16i + 13) = 4i(-3+16i) = -64 - 12i$ and $|8+4i| = \sqrt{80}$, $|W(4i)| = \sqrt{80}/\sqrt{4096+144} = \sqrt{80/4240} \approx 0.1374$. The terms from $-2\pm3i$ decay like $e^{-2t}$.

> **Solution 15.14**
>
> (a) Partial fractions: $\dfrac{3s}{(s+1)(s^2+2s+5)} = \dfrac{A}{s+1} + \dfrac{Bs+C}{s^2+2s+5}$. Cover-up at $s=-1$: $A = 3(-1)/(1 - 2 + 5) = -\tfrac34$. Matching $s^2$: $A + B = 0$ so $B = \tfrac34$; matching constants: $5A + C = 0$ so $C = \tfrac{15}{4}$ (check the $s$ coefficient: $2A + B + C = -\tfrac32 + \tfrac34 + \tfrac{15}{4} = 3$ ✓.) Then $\dfrac{\tfrac34 s + \tfrac{15}{4}}{(s+1)^2+4} = \dfrac34\dfrac{s+1}{(s+1)^2+4} + \dfrac32\dfrac{2}{(s+1)^2+4}$, so $f(t) = -\tfrac34 e^{-t} + \tfrac34 e^{-t}\cos 2t + \tfrac32 e^{-t}\sin 2t$.
>
> (b) $f(t) = e^{t} + e^{-2t}\sin 5t$ has $F = \dfrac{1}{s-1} + \dfrac{5}{(s+2)^2+25}$, with poles $1$ and $-2 \pm 5i$.
>
> (c) $(s^2+2s+2)X = 1/s$, so $X(s) = \dfrac{1}{s(s^2+2s+2)}$. Poles: $0$ and $-1 \pm i$. The growth rate is $0$. Partial fractions: $X = \dfrac{1/2}{s} - \dfrac12\dfrac{s+2}{(s+1)^2+1} = \dfrac{1/2}{s} - \dfrac12\left[\dfrac{s+1}{(s+1)^2+1} + \dfrac{1}{(s+1)^2+1}\right]$, so $x(t) = \tfrac12\big(1 - e^{-t}(\cos t + \sin t)\big)$. Checks: $x(0) = 0$, $\dot{x}(0) = \tfrac12(1 - 1) = 0$. The limit is $\tfrac12$: the $1/s$ pole gives the constant, and the damped pair decays.

> **Solution 15.15**
>
> (a) By the t-translation rule (Chapter 14), $G(s) = e^{-as}F(s)$. The exponential $e^{-as}$ is finite for every $s$, so it adds no pole, and it is never $0$, so it cancels none. Hence $G$ and $F$ have the same poles (when both are in reduced form).
>
> (b) For $t > a$, $g(t)/e^{bt} = f(t-a)/e^{bt} = e^{-ba}\,f(t-a)/e^{b(t-a)}$. With $\tau = t - a \to\infty$ the right-hand side is $e^{-ba}f(\tau)/e^{b\tau}$, which tends to $0$ exactly when $f(\tau)/e^{b\tau}$ does. So the set of $b$ in definition (15.1) is the same for $f$ and $g$, and so is the smallest $a$.
>
> (c) The diagram says nothing about *when* the signal starts, only about its large-$t$ behaviour. For example $F = 1/(s+1)$ and $G = e^{-2s}/(s+1)$ (the same decay delayed by $2$) have the same diagram, one X at $-1$.

> **Solution 15.16**
>
> Take poles $-\sigma \pm i\beta$. Decay at least like $e^{-2t}$ requires $\sigma \ge 2$; choose $\sigma = 2$ (for fixed $\omega_r$, a larger $\sigma$ only lowers the peak gain $1/(2\sigma\beta)$ and gives faster decay than required). With $\omega_r = 5$ and $\omega_r^2 = \beta^2 - \sigma^2$ we need $\beta^2 = 25 + 4 = 29$. Then $b = 2\sigma = 4$ and $k = \sigma^2 + \beta^2 = 33$. Poles: $-2 \pm i\sqrt{29}$, about $-2 \pm 5.385i$. Check: $k - b^2/2 = 33 - 8 = 25$ ✓. Peak gain $1/(2\sigma\beta) = 1/(4\sqrt{29}) \approx 0.0464$, compared with $g(0) = 1/33 \approx 0.0303$. Direct check: $|p(5i)| = |33 - 25 + 20i| = \sqrt{64+400} = \sqrt{464} \approx 21.54$ and $1/21.54 \approx 0.0464$ ✓.

> **Solution 15.17**
>
> (a) False. $(s+1)/(s+1) = 1$ after reduction, which has no poles. The root $-1$ of the unreduced denominator is cancelled.
>
> (b) False. A pole at $0$ lies on the imaginary axis, not strictly inside the left half-plane. A constant forcing produces a response growing like $t$ (see Worked example 15.9(d) for the same effect).
>
> (c) True. The decay rate is governed by the real part, $-1$ in both cases. The oscillation frequencies differ ($3$ and $9$).
>
> (d) False. The poles of a stable system are off the imaginary axis, so the gain is finite everywhere. For $-1\pm3i$ (Worked example 15.6), $g(3) = 0.1644$. The gain is large near a pole, not infinite.

## 15.12 Summary

Poles turn the question "what does this system do?" into the question "where are these points in the complex plane?". The key facts to remember:

- A pole of a rational function in reduced form is a root of its denominator. Reduce first, or a cancelled root will fool you. For $p(D)x = f$ the poles are the characteristic roots; every LTI system has a transfer function and therefore poles.
- The pole diagram marks the poles in the complex plane. Real systems have diagrams symmetric about the real axis.
- The exponential growth rate of $f(t)$ is the largest real part of a pole of $F(s)$. Negative means decay, positive means growth, zero means the diagram alone cannot decide.
- A system is stable if and only if all poles lie strictly in the open left half-plane. The real part of a pole is a decay rate, the imaginary part is an oscillation frequency, and the rightmost poles dominate.
- For a stable system the amplitude response is $g(\omega) = |W(i\omega)|$, which is $1/m$ times the reciprocal of the product of the distances from $i\omega$ to the poles. It is large when $i\omega$ passes near a pole. For poles $-\sigma \pm i\beta$ of a second-order system the practical resonance is at $\omega_r = \sqrt{\beta^2-\sigma^2}$ if $\beta > \sigma$, with peak gain $1/(2\sigma\beta)$ for the monic case.
- At a pole the exponential response formula fails and resonance with an extra factor $t$ takes over.
- Poles are blind to time shifts and to behaviour at small $t$, and the diagram does not show zeros or constant factors.

## Sources

Course: MIT OpenCourseWare 18.03SC Differential Equations, Fall 2011 (Arthur Mattuck, Haynes Miller and the 18.03SC team), https://ocw.mit.edu/courses/18-03sc-differential-equations-fall-2011/.

- Session 31 (Poles, amplitude response, connection to ERF): introduction; Definition of Poles; Pole Diagrams; Poles and Stability; Poles and Amplitude Response; Amplitude Response: Pole Diagram Applet (with its four questions and answers); the problem-solving video "Pole Diagrams" (transcript MIT18_03SC_110802_L1_300k); Problem Set 8 Part I (Problem 1) and Part II (Problem 1) with solutions.
- Unit 3 Exam, Question 5, with solutions (adapted in Worked example 15.9 and Exercise 13 with different numbers); Unit 3 Practice Exam, Questions 4 and 5, with solutions (adapted in Worked example 15.10 and Exercise 14).
- Earlier chapters of this book are cited for the exponential response formula, the stability criterion, the gain formula, Laplace transform rules and the transfer function (chapters 8, 10, 13 and 14).
- Author-created material (all numbers in the worked examples and exercises except where stated as adapted): the distance formula (15.4) as used for computations, the derivation of (15.5) and (15.6), the cubic counterexample in Section 15.6 and Exercise 6, and Exercise 16 are the author's own extensions, marked "Beyond the course" where they go beyond the lecture notes. Exercises 3, 7, 8, 13 and 14 are adapted from Problem Set 8, the problem-solving video, and the Unit 3 materials as stated in the exercise text.
