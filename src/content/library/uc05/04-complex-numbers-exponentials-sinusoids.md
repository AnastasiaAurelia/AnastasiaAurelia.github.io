## 4.1 Why a differential-equations course needs numbers whose square is negative

Chapter 5 solves equations such as $x' + 3x = \cos 2t$, where a first-order linear system is pushed by a wave, and Chapters 7 to 10 do the same for oscillators. The usual textbook method is to guess a solution of the form $a\cos 2t + b\sin 2t$, substitute, and solve for $a$ and $b$. It works, but the algebra is clumsy, and it gets worse for second-order equations and for forcing terms like $e^{-t}\cos 3t$. Even a plain integral such as $\int e^{-x}\sin 3x\,dx$ needs two integrations by parts and a trick to close the loop.

Lecture 6 of 18.03 and Sessions 6 and 7 of 18.03SC solve this problem with one idea: *replace the cosine by a complex exponential*. Write $\cos 2t$ as the real part of $e^{2it}$, solve the easy equation with $e^{2it}$ on the right, and take the real part of the answer at the end. Nothing is easier to differentiate or integrate than an exponential. The lecturer states the payoff in Lecture 6: as soon as you see $e^{ax}$ times a cosine or sine of $bx$, you should think of passing to the complex domain.

To use that idea you need a small toolkit, and this chapter builds all of it:

- complex arithmetic, including conjugates, moduli and division (Sections 4.2 and 4.3);
- polar form and Euler's formula, which turn multiplication into adding angles (Sections 4.4 to 4.6);
- the complex exponential $e^{(a+bi)t}$ as a function of time, its derivative, and the curve it traces (Sections 4.7 and 4.8);
- $n$-th roots, which the characteristic equations of later chapters will demand (Section 4.9);
- the language of sinusoids (amplitude, angular frequency, phase lag) and the sinusoidal identity $a\cos\omega t + b\sin\omega t = A\cos(\omega t - \varphi)$ (Sections 4.10 and 4.11);
- a first, short look at *complex replacement* for a differential equation (Section 4.12), developed in Chapter 5.

The course states plainly why this is not a detour: complex numbers are the standard tool of science and engineering for sinusoidal problems. The notes say the course will "make free use of complex exponentials" and that it is "well worth getting used to".

## 4.2 Complex numbers, arithmetic and the complex plane

### The problem: a number whose square is $-1$

The equation $x^2 + 1 = 0$ has no real solution, because the square of every real number is at least zero. We invent a new symbol $i$ with the single property

$$
i^2 = -1 ,
$$

and ask that we may still add, subtract, multiply and divide, with the usual laws of arithmetic (commutative, associative, distributive). The course notes put it this way: if such numbers exist they "must belong to a system in which some type of addition, subtraction, multiplication, and division is possible", obeying the laws one learns in elementary school.

### Definition and notation

A **complex number** is an expression $z = a + bi$ with $a$ and $b$ real. The number $a$ is the **real part**, written $\operatorname{Re}(z) = a$, and $b$ is the **imaginary part**, written $\operatorname{Im}(z) = b$. Notice that $\operatorname{Im}(z)$ is the real number $b$, not $bi$. (The notes remark that calling $bi$ the imaginary part would be "less convenient".) Two complex numbers are equal exactly when their real parts are equal and their imaginary parts are equal:

$$
a + bi = c + di \quad\Longleftrightarrow\quad a = c \text{ and } b = d .
$$

If $b = 0$ we write $a + 0i = a$, so the real numbers sit inside the complex numbers. If $a = 0$ we write $0 + bi = bi$ and call the number **purely imaginary**.

The **complex plane** pictures $a + bi$ as the point $(a, b)$, with the real part on the horizontal axis and the imaginary part on the vertical axis. A complex number is therefore both a number and a point (or an arrow from the origin to that point).

### Addition and multiplication

Addition combines real parts and imaginary parts separately:

$$
(a + bi) + (c + di) = (a + c) + (b + d)i .
$$

In the plane this is vector addition (the parallelogram rule). Multiplication is not forced on us by a new rule; it follows from expanding the product with the distributive law and then replacing $i^2$ by $-1$:

$$
\begin{aligned}
(a + bi)(c + di) &= ac + adi + bci + bd\,i^2 \\
&= (ac - bd) + (ad + bc)i .
\end{aligned}
$$

You should not memorise the last line. Expand, replace $i^2$ by $-1$, and collect the real and imaginary parts. This is the same distributive-law procedure you use to multiply two binomials.

> **Worked example 4.1: arithmetic with $z = 3 + 2i$ and $w = 1 - 4i$**
>
> Sum and difference: $z + w = 4 - 2i$ and $z - w = 2 + 6i$.
>
> Product: $zw = 3\cdot 1 + 3\cdot(-4i) + 2i\cdot 1 + 2i\cdot(-4i) = 3 - 12i + 2i - 8i^2 = 3 + 8 - 10i = 11 - 10i$. In the formula, $ac - bd = 3 - (2)(-4) = 11$ and $ad + bc = 3(-4) + 2(1) = -10$.
>
> Powers of $i$: $i^2 = -1$, $i^3 = i^2\cdot i = -i$, $i^4 = (i^2)^2 = 1$, and after that the pattern $i, -1, -i, 1$ repeats. So $i^{27} = i^{24}\cdot i^3 = -i$.
>
> Division is treated in Section 4.3, where we will find $z/w = (-5 + 14i)/17$ for these same numbers.

### Multiplication by $i$ is a quarter turn

Take $z = a + bi$ and multiply by $i$:

$$
i(a + bi) = ai + bi^2 = -b + ai .
$$

The point $(a, b)$ has moved to $(-b, a)$. That is exactly a rotation of the plane by $90^\circ$ counterclockwise about the origin: the point $(1, 0)$ goes to $(0, 1)$, the point $(0, 1)$ goes to $(-1, 0)$, and every distance from the origin is unchanged. The 18.03SC quiz on this topic lists reflections and clockwise turns as wrong answers; the computation above rules them out. In the same way, multiplication by $-i$ is a quarter turn clockwise, and multiplication by $i^2 = -1$ is two quarter turns, a half turn.

For $z = 3 + 2i$ we get $iz = -2 + 3i$, $i^2z = -3 - 2i$, $i^3z = 2 - 3i$ and $i^4z = 3 + 2i$: four quarter turns bring us home. The notes on impedance, which we meet in later chapters, use this as a standard fact: in the plane, multiplying by $i$ is the same as rotating by $\pi/2$, and dividing by $i$ rotates by $-\pi/2$.

> **Analogy and its limits.** Think of the real line as a road and $i$ as a command "turn left". Multiplying by $i$ twice turns you around, which is multiplying by $-1$. The picture is exact for multiplication by $i$ and by unit-length numbers; it does not tell you yet what multiplying by $3 + 2i$ does. Section 4.5 fixes that: it turns *and* stretches.

The figure below shows the numbers of Worked example 4.1 in the plane: $z$, $w$, their sum as a parallelogram, and the four quarter-turn images of $z$. Look at the dashed arcs: the four images $z, iz, i^2z, i^3z$ lie on one circle around the origin, a quarter turn apart.

<!-- visual:f4-1 -->

## 4.3 Conjugate, modulus and division

### The problem: dividing by a complex number

To compute $\dfrac{3 + 2i}{1 - 4i}$ we want to remove the $i$ from the denominator. For a real denominator that is trivial. The trick is to find a number which, multiplied by $1 - 4i$, gives a real number. The mirror image $1 + 4i$ works, because $(1 - 4i)(1 + 4i) = 1 - 16i^2 = 17$.

### Definition and notation

The **complex conjugate** of $z = a + bi$ is $\bar z = a - bi$. In the plane it is the mirror image of $z$ in the real axis. The **modulus** (absolute value) is $|z| = \sqrt{a^2 + b^2}$, the distance from the origin to the point $(a, b)$. The connection between them is the identity

$$
z\bar z = (a + bi)(a - bi) = a^2 - (bi)^2 = a^2 + b^2 = |z|^2 .
$$

Here is why it deserves to be remembered: the product of a complex number with its conjugate is a *real, non-negative* number, the squared length.

### Division

If $c + di \neq 0$, multiply numerator and denominator by the conjugate of the denominator:

$$
\frac{a + bi}{c + di} = \frac{a + bi}{c + di}\cdot\frac{c - di}{c - di} = \frac{(ac + bd) + (bc - ad)i}{c^2 + d^2} .
$$

The notes stress that the *procedure* matters more than the final formula, and so do we: multiply top and bottom by the conjugate, expand, and then separate real and imaginary parts. The denominator becomes the real number $c^2 + d^2 = |c + di|^2$, which is never zero because $c + di \neq 0$.

> **Worked example 4.2: division and reciprocals**
>
> With $z = 3 + 2i$ and $w = 1 - 4i$:
>
> $\frac{z}{w} = \frac{(3 + 2i)(1 + 4i)}{(1 - 4i)(1 + 4i)} = \frac{3 + 12i + 2i + 8i^2}{1 + 16} = \frac{-5 + 14i}{17} = -\frac{5}{17} + \frac{14}{17}i .$
>
> Check by multiplying back: $\dfrac{-5 + 14i}{17}(1 - 4i) = \dfrac{-5 + 20i + 14i - 56i^2}{17} = \dfrac{51 + 34i}{17} = 3 + 2i$, which is $z$. The reciprocal of $z$ is $\dfrac{1}{3 + 2i} = \dfrac{3 - 2i}{13}$, because $|z|^2 = 9 + 4 = 13$. Finally $|z| = \sqrt{13}$ and $|w| = \sqrt{17}$.

### Rules for conjugation

Conjugation respects every arithmetic operation:

$$
\overline{z + w} = \bar z + \bar w , \qquad \overline{zw} = \bar z\,\bar w , \qquad \bar{\bar z} = z , \qquad \operatorname{Re}(z) = \frac{z + \bar z}{2} , \qquad \operatorname{Im}(z) = \frac{z - \bar z}{2i} .
$$

The last two formulas come from $z + \bar z = 2a$ and $z - \bar z = 2bi$. The product rule is proved in Exercise 3 below. A useful consequence is that $|zw| = |z||w|$: the squared modulus is $|zw|^2 = (zw)\overline{zw} = z\bar z\,w\bar w = |z|^2|w|^2$. Another is that if the coefficients of a polynomial $p$ are real, its non-real roots come in conjugate pairs: by the sum and product rules (applied to every term $c_kz^k$ with $\bar c_k = c_k$), $\overline{p(z)} = p(\bar z)$, so $p(z) = 0$ implies $p(\bar z) = \bar 0 = 0$. We use that in Chapter 7.

Two facts the course tests with a short quiz are worth deriving once. First, $\bar z = z$ exactly when $b = -b$, that is $b = 0$: a number equals its conjugate exactly when it is real. Second, if $\bar z = -z$, then $a - bi = -a - bi$, so $a = -a$ and $a = 0$: the number is *purely imaginary*. (The quiz answer is "purely imaginary", and it includes $z = 0$ as a harmless special case.)

> **Warning: $|z + w| \neq |z| + |w|$ in general.** The modulus respects products but not sums. For $z = 3$ and $w = 4i$, $|z + w| = 5$ while $|z| + |w| = 7$. What is always true is the triangle inequality $|z + w| \le |z| + |w|$: the sum of the lengths of two sides of a triangle is at least the third side, with equality only when the arrows of $z$ and $w$ point in the same direction (or one of them is $0$). Parallel arrows pointing in opposite directions, such as $z = 1$ and $w = -1$, do not give equality.

## 4.4 Polar form: modulus and argument

### The problem: multiplication is awkward in rectangular form

Addition is easy in the form $a + bi$ (add coordinates). Multiplication produces a messy mix of terms. Polar coordinates, which describe a point by its distance and direction, should make multiplication easy, because the quarter-turn example hints that multiplication is about turning and stretching.

### Definition and notation

Let $z = x + iy \neq 0$. Put $x = r\cos\theta$ and $y = r\sin\theta$. Then

$$
z = r(\cos\theta + i\sin\theta) , \qquad r = |z| = \sqrt{x^2 + y^2} .
$$

The number $r$ is the modulus, and $\theta$ is called the **polar angle** or **argument** of $z$, written $\theta = \arg z$. The angle is measured in radians, counterclockwise from the positive real axis. Two things are worth noticing:

- The modulus is unique, but the argument is not: adding any integer multiple of $2\pi$ gives the same point. The number $0$ has no argument at all.
- To make the angle unique we choose a range. The course notes choose $0 \le \theta < 2\pi$ and call the result the **principal value**, written $\operatorname{Arg}$, so that $\operatorname{Arg}(-1) = \pi$ while $\arg(-1) = \pm\pi, \pm3\pi, \ldots$. In practice, the course's own solutions often use a negative angle such as $-\pi/4$ for $1 - i$, because it is more convenient. This chapter does the same: we always name the angle we use, and any valid choice is fine.

The conversion triangle is the usual one: horizontal side $x$, vertical side $y$, hypotenuse $r$, angle $\theta$ at the origin.

### Finding the angle without making a quadrant mistake

From $\tan\theta = y/x$ a calculator gives only an angle between $-\pi/2$ and $\pi/2$, and that is the wrong half of the plane for every number with $x < 0$. The remedy, also used in the 18.03SC problem-solving video for $-2 + 3i$, is to look at the *signs* of $x$ and $y$ first and decide which quadrant the point lies in. In the video, the sine is positive and the cosine negative, so the angle lies between $\pi/2$ and $\pi$, and the calculator's answer must be corrected by adding $\pi$.

> **Worked example 4.3: rectangular to polar and back**
>
> (a) $z = -1 - \sqrt3\,i$. Here $r = \sqrt{1 + 3} = 2$. Both coordinates are negative, so $z$ is in the third quadrant. The reference angle is $\arctan(\sqrt3/1) = \pi/3$, so $\theta = \pi + \pi/3 = 4\pi/3$, or equivalently $-2\pi/3$.
>
> (b) $z = -3 + 4i$. Here $r = 5$. The point is in the second quadrant. The calculator gives $\arctan(4/(-3)) = -0.9273$, which would point into the fourth quadrant. Add $\pi$: $\theta = \pi - \arctan(4/3) = 2.2143$ radians (about $126.87^\circ$). Check: $5\cos(2.2143) = -3.000$ and $5\sin(2.2143) = 4.000$.
>
> (c) Polar to rectangular. $4\bigl(\cos(5\pi/6) + i\sin(5\pi/6)\bigr) = 4\bigl(-\tfrac{\sqrt3}{2} + \tfrac12 i\bigr) = -2\sqrt3 + 2i$.

Many programming languages offer a function `atan2(y, x)` that does exactly the quadrant bookkeeping. We use the notation $\operatorname{atan2}(y, x)$ in this chapter for "the angle of the point $(x, y)$, in $(-\pi, \pi]$".

## 4.5 Euler's formula

### The problem: what should $e^{i\theta}$ mean?

We know $e^x$ for real $x$ as a function with remarkable properties. Polar form needs the combination $\cos\theta + i\sin\theta$ again and again, and writing it out is tiresome. If we could abbreviate it as an exponential, and if the abbreviation obeyed exponential rules, multiplication of complex numbers would become addition of exponents. But "$e$ to an imaginary power" has no meaning yet: nobody can multiply $e$ by itself $i\theta$ times. So we are not *discovering* the value of $e^{i\theta}$; we are *choosing* a definition, and the question is which definition deserves the name.

### Definition

> **Definition (Euler's formula).** For every real number $\theta$,
>
> $e^{i\theta} = \cos\theta + i\sin\theta .$

The course notes say explicitly that this equation "should be regarded as the definition of the exponential of an imaginary power". The lecture asks what we should demand of anything we call an exponential, and the answer has three parts. The definition passes all three tests.

### Test 1: the exponential law

The defining property of exponentials is that exponents add: $a^xa^y = a^{x+y}$. We therefore need $e^{i\theta_1}e^{i\theta_2} = e^{i(\theta_1 + \theta_2)}$. Multiply the two right-hand sides of Euler's formula, expanding and using $i^2 = -1$:

$$
\begin{aligned}
(\cos\theta_1 + i\sin\theta_1)(\cos\theta_2 + i\sin\theta_2)
&= (\cos\theta_1\cos\theta_2 - \sin\theta_1\sin\theta_2) + i(\sin\theta_1\cos\theta_2 + \cos\theta_1\sin\theta_2) \\
&= \cos(\theta_1 + \theta_2) + i\sin(\theta_1 + \theta_2) = e^{i(\theta_1 + \theta_2)} .
\end{aligned}
$$

The last line uses the two addition formulas for cosine and sine. The lecture makes the point that these two trigonometric identities are *exactly* the statement that $e^{i\theta}$ obeys the exponential law: one short complex equation replaces two long real ones.

### Test 2: the derivative

The functions $Ce^{at}$ are the only functions whose derivative is $a$ times the function itself (that is why they solve $y' = ay$, the equation of Chapter 1), and $e^{at}$ is the one with value $1$ at $t = 0$. We would like $\dfrac{d}{d\theta}e^{i\theta} = i\,e^{i\theta}$. The derivative of a complex-valued function $u + iv$ of a real variable is defined as $u' + iv'$. Applying it to Euler's formula:

$$
\frac{d}{d\theta}\bigl(\cos\theta + i\sin\theta\bigr) = -\sin\theta + i\cos\theta = i\bigl(\cos\theta + i\sin\theta\bigr) .
$$

(Check the middle step: $i(\cos\theta + i\sin\theta) = i\cos\theta + i^2\sin\theta = -\sin\theta + i\cos\theta$.) So $y = e^{i\theta}$ satisfies $y' = iy$ and $y(0) = \cos 0 + i\sin 0 = 1$, the same initial value problem that characterises $e^{at}$ with $a = i$.

### Test 3: the power series

The series $e^t = 1 + t + t^2/2! + t^3/3! + \cdots$ is valid for real $t$. Substituting $t = i\theta$ and using $i^2 = -1$, $i^3 = -i$, $i^4 = 1$, $i^5 = i$, and so on, then separating real and imaginary parts, gives

$$
e^{i\theta} = \Bigl(1 - \frac{\theta^2}{2!} + \frac{\theta^4}{4!} - \cdots\Bigr) + i\Bigl(\theta - \frac{\theta^3}{3!} + \frac{\theta^5}{5!} - \cdots\Bigr) = \cos\theta + i\sin\theta ,
$$

because the two brackets are the Taylor series of cosine and sine. The notes are careful about the status of this calculation: since the exponential series is only known to be valid for real $t$, the argument is "only suggestive", not a proof of the formula. It shows that the definition is *formally compatible* with the series for $e^t$, $\cos\theta$ and $\sin\theta$.

A numerical sanity check at $\theta = 1$: truncating after the $\theta^7$ term gives a real part $1 - \tfrac12 + \tfrac1{24} - \tfrac1{720} = 0.54028$ against $\cos 1 = 0.54030$, and an imaginary part $1 - \tfrac16 + \tfrac1{120} - \tfrac1{5040} = 0.84147$ against $\sin 1 = 0.84147$.

### Consequences

Because $\cos^2\theta + \sin^2\theta = 1$, we have $|e^{i\theta}| = 1$ for every real $\theta$: the point $e^{i\theta}$ lies on the **unit circle**, at angle $\theta$ measured counterclockwise from $1$. Some landmarks:

$$
e^{0} = 1 , \qquad e^{i\pi/2} = i , \qquad e^{i\pi} = -1 , \qquad e^{3\pi i/2} = -i , \qquad e^{2\pi i} = 1 .
$$

The formula is periodic: $e^{i(\theta + 2\pi)} = e^{i\theta}e^{2\pi i} = e^{i\theta}$, which is the algebra behind the non-uniqueness of the argument. Also $\overline{e^{i\theta}} = \cos\theta - i\sin\theta = e^{-i\theta}$, and therefore $e^{i\theta}e^{-i\theta} = |e^{i\theta}|^2 = 1$, consistent with the exponential law ($e^{0} = 1$).

The polar form of Section 4.4 becomes

$$
z = r e^{i\theta} , \qquad r = |z| , \quad \theta = \arg z , \qquad \bar z = re^{-i\theta} .
$$

> **Worked example 4.4: values of $e^{i\theta}$**
>
> $e^{i\pi/3} = \cos\frac\pi3 + i\sin\frac\pi3 = \frac12 + \frac{\sqrt3}{2}i$ and $e^{-i\pi/6} = \frac{\sqrt3}{2} - \frac12 i$. By the exponential law, $e^{i\pi/3}e^{-i\pi/6} = e^{i\pi/6} = \frac{\sqrt3}{2} + \frac12 i$. Check by direct multiplication: $\bigl(\tfrac12 + \tfrac{\sqrt3}{2}i\bigr)\bigl(\tfrac{\sqrt3}{2} - \tfrac12 i\bigr) = \tfrac{\sqrt3}{4} + \tfrac{\sqrt3}{4} + \bigl(\tfrac34 - \tfrac14\bigr)i = \tfrac{\sqrt3}{2} + \tfrac12 i$.
>
> Another: $3e^{i\pi/6} = 3\bigl(\tfrac{\sqrt3}{2} + \tfrac12 i\bigr) = \tfrac{3\sqrt3}{2} + \tfrac32 i$, which is the type of conversion the 18.03SC problem-solving video does for $3e^{i\pi/6}$.

The figure below shows $e^{i\theta}$ for $\theta = 2\pi/3$ on the unit circle. Its real part is the horizontal coordinate $\cos\theta = -\tfrac12$ and its imaginary part is the vertical coordinate $\sin\theta = \tfrac{\sqrt3}{2}$. Notice that the arc length from $1$ to the point equals the angle in radians, because the radius is $1$.

<!-- visual:f4-2 -->

## 4.6 Multiplying, dividing and raising to powers in polar form

### The multiplication rule

Take two numbers in polar form, $z_1 = r_1e^{i\theta_1}$ and $z_2 = r_2e^{i\theta_2}$. Multiplication is commutative and associative, and the exponential law holds, so

$$
z_1z_2 = r_1r_2\,e^{i\theta_1}e^{i\theta_2} = r_1r_2\,e^{i(\theta_1 + \theta_2)} .
$$

> **Key idea: to multiply complex numbers, multiply the moduli and add the arguments.**

This is the course's "most important reason for polar representation". It also finally explains multiplication by $i$: $i = e^{i\pi/2}$ has modulus $1$ and angle $\pi/2$, so multiplying by $i$ adds $\pi/2$ to the argument and leaves the modulus alone, a quarter turn. Multiplying by $3 + 2i = \sqrt{13}\,e^{0.588i}$ would stretch by $\sqrt{13}$ and rotate by $0.588$ radians. (The analogy of Section 4.2 is now repaired: every multiplication is a *turn plus a stretch*.)

### Reciprocals and division

From $\dfrac1r e^{-i\theta}\cdot re^{i\theta} = 1$ we read off the reciprocal rule, and then the division rule:

$$
\frac{1}{re^{i\theta}} = \frac1r e^{-i\theta} , \qquad \frac{r_1e^{i\theta_1}}{r_2e^{i\theta_2}} = \frac{r_1}{r_2}e^{i(\theta_1 - \theta_2)} .
$$

To divide, divide the moduli and subtract the arguments. This is far less work than multiplying by the conjugate, unless the numbers are already in rectangular form with simple entries.

### Powers and De Moivre's formula

Multiplying a number by itself $n$ times, with $n$ a positive integer, gives

$$
(x + iy)^n = (re^{i\theta})^n = r^ne^{in\theta} , \qquad\text{and for } r = 1:\quad (\cos\theta + i\sin\theta)^n = \cos n\theta + i\sin n\theta .
$$

The second formula is **De Moivre's formula**. It is the reason that complex numbers make trigonometric identities for multiple angles mechanical: expand the left side by the binomial theorem, and compare real and imaginary parts with the right side.

> **Worked example 4.5: three polar computations**
>
> (a) Product. Let $z_1 = 1 - \sqrt3\,i = 2e^{-i\pi/3}$ and $z_2 = -2 + 2i = 2\sqrt2\,e^{3\pi i/4}$ (the second lies in the second quadrant, with reference angle $\pi/4$). Then $z_1z_2 = 4\sqrt2\,e^{i(-\pi/3 + 3\pi/4)} = 4\sqrt2\,e^{5\pi i/12}$. Rectangular check: $(1 - \sqrt3 i)(-2 + 2i) = -2 + 2i + 2\sqrt3 i - 2\sqrt3 i^2 = (2\sqrt3 - 2) + (2 + 2\sqrt3)i \approx 1.464 + 5.464i$. The modulus is $\sqrt{1.464^2 + 5.464^2} = 5.657 = 4\sqrt2$, and the argument is $\arctan(5.464/1.464) = 1.309 = 5\pi/12$.
>
> (b) Quotient. $\dfrac{2 + 2i}{-1 + \sqrt3\,i} = \dfrac{2\sqrt2\,e^{i\pi/4}}{2e^{2\pi i/3}} = \sqrt2\,e^{i(\pi/4 - 2\pi/3)} = \sqrt2\,e^{-5\pi i/12}$. In rectangular form, multiplying top and bottom by $-1 - \sqrt3 i$ (denominator $1 + 3 = 4$): $\dfrac{(2 + 2i)(-1 - \sqrt3 i)}{4} = \dfrac{(\sqrt3 - 1) - (\sqrt3 + 1)i}{2} \approx 0.366 - 1.366i$. And $\sqrt2\cos(5\pi/12) = 0.366$, $-\sqrt2\sin(5\pi/12) = -1.366$. The two routes agree.
>
> (c) Power. $(\sqrt3 - i)^5 = \bigl(2e^{-i\pi/6}\bigr)^5 = 32e^{-5\pi i/6} = 32\bigl(-\tfrac{\sqrt3}{2} - \tfrac12 i\bigr) = -16\sqrt3 - 16i$. Multiplying out five factors by hand would take far longer.

> **Worked example 4.6: the triple-angle formulas from De Moivre**
>
> Write $c = \cos\theta$ and $s = \sin\theta$. By De Moivre and the binomial theorem,
>
> $\cos 3\theta + i\sin 3\theta = (c + is)^3 = c^3 + 3c^2(is) + 3c(is)^2 + (is)^3 = (c^3 - 3cs^2) + i(3c^2s - s^3) .$
>
> Two complex numbers are equal when their real parts and imaginary parts are equal, so $\cos3\theta = c^3 - 3cs^2$ and $\sin3\theta = 3c^2s - s^3$. Replacing $s^2$ by $1 - c^2$ in the first gives $\cos3\theta = 4\cos^3\theta - 3\cos\theta$. Numerical check at $\theta = \pi/6$: $\cos(\pi/2) = 0$, and $4\bigl(\tfrac{\sqrt3}{2}\bigr)^3 - 3\cdot\tfrac{\sqrt3}{2} = \tfrac{3\sqrt3}{2} - \tfrac{3\sqrt3}{2} = 0$.

The next figure shows part (a) of Worked example 4.5 in the plane. Look at the angles: the product's arrow lies at the *sum* of the angles of the two factors, and its length is the product of their lengths. Notice also that the angle of $z_1$ is negative, so $z_1$ is below the real axis; adding it to $3\pi/4$ pulls the product back to $5\pi/12$.

<!-- visual:f4-3 -->

### Limits of the argument rules

Argument rules hold only *modulo $2\pi$*. If $\theta_1 = \theta_2 = 5\pi/4$ (both principal values in $[0, 2\pi)$), the rule gives the angle $5\pi/2$ for the product, which lies outside $[0, 2\pi)$; subtract $2\pi$ to get the principal value $\pi/2$. Indeed $\bigl(e^{5\pi i/4}\bigr)^2 = e^{5\pi i/2} = e^{i\pi/2} = i$. In the same way, with the range $(-\pi, \pi]$ of $\operatorname{atan2}$, the angles $3\pi/4 + 3\pi/4 = 3\pi/2$ must be reported as $3\pi/2 - 2\pi = -\pi/2$. The rules never fail; the convention for the final angle is a matter of presentation.

## 4.7 The complex exponential function $e^{(a+bi)t}$

### The problem: exponentials with a complex rate

Differential equations will give us solutions of the form $e^{st}$ where the rate $s = a + bi$ is a complex number, because the characteristic equation $s^2 + 2s + 5 = 0$ has the roots $-1 \pm 2i$. We need to know what such a function is, how it behaves and how to differentiate and integrate it.

### Definition

> **Definition.** For real numbers $a$ and $b$,
>
> $e^{a + bi} = e^a e^{bi} = e^a\bigl(\cos b + i\sin b\bigr) .$

The course notes stress that this is a *definition*, not a self-evident truth, since nothing assigned a meaning to the left side before. Once $e^{ib}$ has been defined by Euler's formula, it is the only definition that keeps the exponential law, because that law forces $e^{a + bi} = e^a e^{bi}$. Reading off the real and imaginary parts and the polar data:

$$
\operatorname{Re}\bigl(e^{a+bi}\bigr) = e^a\cos b , \qquad \operatorname{Im}\bigl(e^{a+bi}\bigr) = e^a\sin b , \qquad \bigl|e^{a+bi}\bigr| = e^a , \qquad \arg e^{a+bi} = b .
$$

The exponential law $e^{z + z'} = e^ze^{z'}$ holds for all complex $z, z'$. To see it, write $z = a + bi$ and $z' = a' + b'i$. The real factors multiply to $e^{a + a'}$ and the unit factors multiply to $e^{i(b + b')}$ by the law of Section 4.5; together they give $e^{(a + a') + (b + b')i} = e^{z + z'}$.

Two things to keep in mind. First, $e^z$ is *never zero*, since its modulus $e^a > 0$. Second, $e^z$ is *periodic* in the imaginary direction: $e^{z + 2\pi i} = e^z$. So, unlike the real exponential, $e^z = w$ has infinitely many solutions $z$ for each $w \neq 0$ (Exercise 10).

### Time-dependent version and its derivative

For a complex number $s = a + bi$ and real time $t$,

$$
e^{st} = e^{at}\bigl(\cos bt + i\sin bt\bigr) .
$$

This is a *complex-valued function of a real variable*, one of the new kinds of object in this chapter. Such a function is written $u(t) + iv(t)$ with $u$ and $v$ real-valued. Its derivative and integral are defined part by part:

$$
D\bigl(u + iv\bigr) = Du + i\,Dv , \qquad \int(u + iv)\,dt = \int u\,dt + i\int v\,dt .
$$

**Claim.** $\dfrac{d}{dt}e^{st} = s\,e^{st}$ for every complex constant $s$.

*Proof.* Differentiate the real and imaginary parts of $e^{at}\cos bt + ie^{at}\sin bt$ with the product rule:

$$
\frac{d}{dt}e^{st} = \bigl(ae^{at}\cos bt - be^{at}\sin bt\bigr) + i\bigl(ae^{at}\sin bt + be^{at}\cos bt\bigr) .
$$

On the other hand, multiplying out,

$$
s\,e^{st} = (a + bi)\,e^{at}(\cos bt + i\sin bt) = e^{at}\bigl[(a\cos bt - b\sin bt) + i(a\sin bt + b\cos bt)\bigr] ,
$$

which is the same expression. ∎

So the familiar rule $D e^{st} = se^{st}$ is true for complex $s$, and for $s \neq 0$ an antiderivative is $\int e^{st}\,dt = \dfrac{1}{s}e^{st}$ (plus a constant, which may be complex). This one fact, with the principle "take the real part at the end", is the engine of the rest of the course.

### Sine and cosine from exponentials

From Euler's formula and $\overline{e^{ix}} = e^{-ix}$ there are two ways to write the trigonometric functions:

$$
\cos x = \operatorname{Re}\bigl(e^{ix}\bigr) , \quad \sin x = \operatorname{Im}\bigl(e^{ix}\bigr) ; \qquad\qquad \cos x = \frac{e^{ix} + e^{-ix}}{2} , \quad \sin x = \frac{e^{ix} - e^{-ix}}{2i} .
$$

The second pair comes from $e^{ix} + e^{-ix} = 2\cos x$ and $e^{ix} - e^{-ix} = 2i\sin x$. The notes ask the reader to learn both: the first for taking real parts of solutions, the second for rewriting powers of sines and cosines.

> **Worked example 4.7: a power of cosine, without trigonometric identities**
>
> Express $\cos^4 x$ using the cosines of multiples of $x$. By the second form and the binomial theorem,
>
> $\cos^4x = \frac{1}{16}\bigl(e^{ix} + e^{-ix}\bigr)^4 = \frac1{16}\bigl(e^{4ix} + 4e^{2ix} + 6 + 4e^{-2ix} + e^{-4ix}\bigr) .$
>
> The terms pair up as $e^{4ix} + e^{-4ix} = 2\cos4x$ and $4(e^{2ix} + e^{-2ix}) = 8\cos2x$. So $\cos^4x = \dfrac{1}{16}(2\cos4x + 8\cos2x + 6) = \dfrac18\cos4x + \dfrac12\cos2x + \dfrac38$. Check at $x = 0$: both sides equal $1$, since $\tfrac18 + \tfrac12 + \tfrac38 = 1$. Check at $x = \pi/2$: the left side is $0$, and the right side is $\tfrac18 - \tfrac12 + \tfrac38 = 0$.

> **Worked example 4.8: an integral by complexification**
>
> Compute $\displaystyle\int e^{-x}\sin 3x\,dx$. The integrand is the imaginary part of $e^{-x}(\cos 3x + i\sin 3x) = e^{(-1 + 3i)x}$, and the imaginary part commutes with integration. Using the antiderivative rule,
>
> $\int e^{(-1 + 3i)x}\,dx = \frac{e^{(-1 + 3i)x}}{-1 + 3i} = \frac{-1 - 3i}{10}\,e^{-x}(\cos3x + i\sin3x) ,$
>
> because $\dfrac1{-1 + 3i} = \dfrac{-1 - 3i}{(-1)^2 + 3^2} = \dfrac{-1 - 3i}{10}$. The imaginary part of $(-1 - 3i)(\cos3x + i\sin3x)$ is $-\sin3x - 3\cos3x$. Therefore
>
> $\int e^{-x}\sin3x\,dx = -\frac{e^{-x}}{10}\bigl(\sin3x + 3\cos3x\bigr) + C .$
>
> Check by differentiating: $\dfrac{d}{dx}\Bigl[-\tfrac{1}{10}e^{-x}(\sin3x + 3\cos3x)\Bigr] = \tfrac{1}{10}e^{-x}(\sin3x + 3\cos3x) - \tfrac1{10}e^{-x}(3\cos3x - 9\sin3x) = \tfrac{1}{10}e^{-x}\cdot10\sin3x = e^{-x}\sin3x$. This is the pattern of the lecture's integral of $e^{-x}\cos x$ and of the notes' $\int e^x\cos2x\,dx$: no integration by parts and no trick.

> **Warning: where "take the real part at the end" is legal.** The map $z \mapsto \operatorname{Re}(z)$ commutes with sums, with multiplication by *real* constants, with $D$ and with $\int dt$. It does *not* commute with multiplication by complex numbers or with products of two functions. For example $\operatorname{Re}\bigl((1 + i)^2\bigr) = \operatorname{Re}(2i) = 0$, whereas $\bigl(\operatorname{Re}(1 + i)\bigr)^2 = 1$. In the integral above, we took $\operatorname{Im}$ only *after* all complex arithmetic was finished.

## 4.8 The trajectory of $e^{wt}$ in the complex plane

### What the curve looks like

Write $w = a + bi$. The point $e^{wt} = e^{at}e^{ibt}$ has modulus $e^{at}$ and argument $bt$. As time $t$ runs, this is a point whose *distance from the origin* changes at the exponential rate $a$ and whose *direction* turns at the constant angular speed $b$. The set of values it passes through is the **trajectory** of $e^{wt}$. The 18.03SC applet "Complex Exponential" draws it: the left window is used to pick $w$ (with real part between $-1$ and $1$ and imaginary part between $-8$ and $8$), and the right window shows the curve.

The cases are:

- $b = 0$, $a \neq 0$: the real exponential. The point stays on the positive real axis and passes $1$ at $t = 0$; as $t$ increases it moves outward, away from $0$, if $a > 0$, and inward toward $0$ (never reaching it) if $a < 0$.
- $a = 0$, $b \neq 0$: $e^{ibt}$ stays on the unit circle, turning counterclockwise when $b > 0$ and clockwise when $b < 0$. One lap takes the time $2\pi/|b|$. Raising $b$ makes the point go round faster (the circle itself does not change).
- $a < 0$, $b \neq 0$: a spiral that winds *into* the origin. Each full lap multiplies the distance by the constant factor $e^{2\pi a/|b|} < 1$.
- $a > 0$, $b \neq 0$: a spiral winding *out*, with lap factor $e^{2\pi a/|b|} > 1$.
- $a = b = 0$: the constant function $1$, a single point.

When $a$ increases from $0$, the unit circle of the case $a = 0$ opens up into an outward spiral: expanding $e^{(a + bi)t} = e^{at}(\cos bt + i\sin bt)$ shows the extra factor $e^{at}$ that stretches the radius. The real part, $\operatorname{Re}(e^{wt}) = e^{at}\cos bt$, is the shadow of the spiral on the horizontal axis: a cosine wave of angular frequency $b$ trapped between the **envelope** curves $\pm e^{at}$.

> **Worked example 4.9: a decaying spiral**
>
> Take $w = -0.3 + 2i$. Then $e^{wt} = e^{-0.3t}(\cos2t + i\sin2t)$. The point goes counterclockwise (because $b = 2 > 0$) once every $2\pi/2 = \pi \approx 3.14$ time units. After each lap the distance to the origin is multiplied by $e^{-0.3\pi} = 0.3897$. The point crosses the positive real axis at $t = 0, \pi, 2\pi, \ldots$, at distances $1,\ 0.390,\ 0.152, \ldots$. The real part is $f(t) = e^{-0.3t}\cos2t$, which touches its envelope $e^{-0.3t}$ exactly at those times. At $t = 3$, $e^{wt} = e^{-0.9}(\cos6 + i\sin6) = 0.4066(0.9602 - 0.2794i) = 0.3904 - 0.1136i$, a point just below the real axis, nearly at the end of the first lap (as $6$ radians is just under $2\pi = 6.283$).

> **Worked example 4.10: finding $w$ from a graph**
>
> Problem Set 2 asks, for a function $f(t)$, for a number $w$ with $\operatorname{Re}(e^{wt}) = f(t)$. Because $\operatorname{Re}(e^{wt}) = e^{at}\cos bt$, we can read the answer off. For $f(t) = \cos(2\pi t)$ take $w = 2\pi i$, and the trajectory is the unit circle. For $f(t) = e^{-t}$ take $w = -1$ (the point moves along the positive real axis from $1$ toward $0$ as $t$ increases from $0$). For $f(t) = e^{-t}\cos(2\pi t)$ take $w = -1 + 2\pi i$, an inward counterclockwise spiral through $1$ at $t = 0$, whose lap factor is $e^{-1}$. For the constant function $1$, $w = 0$, and the trajectory is the single point $1$. The choice of $w$ is not unique: $\bar w$ gives the same real part, with the spiral running clockwise.

The interactive below lets you move $w$ in the same ranges as the course applet and watch the trajectory, the real part, and the numbers $|e^{wt}|$ and $\arg e^{wt}$ change. Try $a = 0$ first and change $b$; then raise $a$ above $0$.

<!-- visual:i4-1 -->

## 4.9 Roots of complex numbers

### The problem: an equation $z^n = w$

The characteristic equation of a constant-coefficient differential equation is a polynomial equation, and the simplest polynomial equations are $z^n = w$. Over the real numbers $x^2 = 1$ has two solutions, $x^3 = 1$ has one, and $x^2 = -1$ none. Over the complex numbers the situation is uniform and beautiful: every $z^n = w$ with $w \neq 0$ has exactly $n$ solutions, and polar form finds them.

### Roots of unity

To solve $z^n = 1$, write $z = re^{i\theta}$ with $r \geq 0$, and write the right side as $1 = e^{2k\pi i}$ for any integer $k$ (the full circle may be traversed any number of times). Then $r^ne^{in\theta} = e^{2k\pi i}$. Two polar expressions are equal when their moduli are equal and their angles differ by a multiple of $2\pi$, so

$$
r^n = 1 , \qquad n\theta = 2k\pi \;\Longrightarrow\; r = 1 , \qquad \theta = \frac{2k\pi}{n} .
$$

(The modulus $r$ is a real non-negative number, which is why only $r = 1$ occurs.) Every integer $k$ gives a solution, but not a new one each time. The values $k = 0, 1, \ldots, n - 1$ give angles $2k\pi/n$ that are all different and all lie in $[0, 2\pi)$, so they give $n$ *different* points on the circle. Any other integer $k$ can be written $k = qn + j$ with $j$ in $\{0, 1, \ldots, n - 1\}$; then $2k\pi/n = 2j\pi/n + 2q\pi$, which is the same point as for $j$. We conclude:

> **Theorem 4.1 (roots of unity).** The equation $z^n = 1$ has exactly $n$ solutions, $e^{2k\pi i/n}$ for $k = 0, 1, \ldots, n - 1$. They lie on the unit circle, evenly spaced $2\pi/n$ apart, starting at $z = 1$. With $\zeta = e^{2\pi i/n}$ they are $1, \zeta, \zeta^2, \ldots, \zeta^{n-1}$.

For $n = 6$ we get $\zeta = e^{i\pi/3}$, and the six roots are $\pm1$ and $\pm\tfrac12 \pm \tfrac{\sqrt3}{2}i$. For $n = 3$ the cube roots are $1$, $\omega = e^{2\pi i/3} = -\tfrac12 + \tfrac{\sqrt3}2i$ and $\omega^2 = \bar\omega = -\tfrac12 - \tfrac{\sqrt3}{2}i$; the notes write the second one with the angle $-2\pi/3$ so that cosine and sine of negative angles can be used. A bonus fact: for $n \geq 2$ the roots add to zero, because $(\zeta - 1)(1 + \zeta + \cdots + \zeta^{n-1}) = \zeta^n - 1 = 0$ and $\zeta \neq 1$ (Exercise 14).

### Roots of any non-zero number

Let $w = re^{i\theta}$ with $r > 0$. If $z = \rho e^{i\varphi}$ satisfies $z^n = w$ then $\rho^n = r$ and $n\varphi = \theta + 2k\pi$. Hence

$$
z = \sqrt[n]{r}\;e^{i(\theta + 2k\pi)/n} , \qquad k = 0, 1, \ldots, n - 1 ,
$$

where $\sqrt[n]r$ is the ordinary positive real root. As for the roots of unity, these $n$ values of $k$ give $n$ different numbers (their angles $(\theta + 2k\pi)/n$ differ by less than $2\pi$), and every other $k$ repeats one of them. Equivalently, if $z_0 = \sqrt[n]r\,e^{i\theta/n}$, the $n$ roots are $z_0, z_0\zeta, z_0\zeta^2, \ldots, z_0\zeta^{n-1}$: *one root, rotated by successive $n$-th roots of unity.* A check that each is a root: $(z_0\zeta^k)^n = z_0^n(\zeta^n)^k = z_0^n = w$. For $w = 0$ the only root is $0$.

> **Worked example 4.11: the cube roots of $-8$, and a quartic**
>
> (a) $-8 = 8e^{i\pi}$, so $r = 8$, $\theta = \pi$, $\sqrt[3]{8} = 2$. The roots are $2e^{i(\pi + 2k\pi)/3}$ for $k = 0, 1, 2$, with angles $\pi/3$, $\pi$ and $5\pi/3$:
>
> $2e^{i\pi/3} = 1 + \sqrt3\,i , \qquad 2e^{i\pi} = -2 , \qquad 2e^{5\pi i/3} = 1 - \sqrt3\,i .$
>
> Check the first: $(1 + \sqrt3 i)^2 = 1 - 3 + 2\sqrt3 i = -2 + 2\sqrt3 i$, and $(-2 + 2\sqrt3i)(1 + \sqrt3 i) = -2 - 2\sqrt3 i + 2\sqrt3 i + 2\cdot3\,i^2 = -2 - 6 = -8$. The real root $-2$ is the only one you would have found in real arithmetic.
>
> (b) Solve $x^4 + 2x^2 + 4 = 0$. It is a quadratic in $x^2$, with $x^2 = \dfrac{-2 \pm\sqrt{4 - 16}}{2} = \dfrac{-2 \pm 2\sqrt3\,i}{2} = -1 \pm \sqrt3\,i = 2e^{\pm2\pi i/3}$ (here $\sqrt{-12} = \sqrt{12}\,i = 2\sqrt3\,i$). The square roots of $2e^{2\pi i/3}$ are $\pm\sqrt2\,e^{i\pi/3}$ (angle halved, and the second root is the first with an extra half-turn), and those of $2e^{-2\pi i/3}$ are $\pm\sqrt2\,e^{-i\pi/3}$. So the four roots are $\pm\sqrt2\bigl(\tfrac12 \pm \tfrac{\sqrt3}{2}i\bigr) = \pm\tfrac{\sqrt2}{2}(1 \pm \sqrt3\,i)$, which come in conjugate pairs, as they must, because the coefficients of the quartic are real. This is the strategy of the notes' example $x^6 - 2x^3 + 2 = 0$: solve the quadratic in a power of $x$, then take roots.

The figure shows the six sixth roots of unity (left) and the three cube roots of $-8$ (right). Notice that the roots of unity are the vertices of a regular hexagon inscribed in the unit circle, with one vertex at $1$, and that the cube roots of $-8$ form an equilateral triangle on the circle of radius $2$, with a vertex at $-2$.

<!-- visual:f4-4 -->

## 4.10 Sinusoidal functions: amplitude, frequency, phase

### The problem: one language for every oscillation

Springs, pendulums, circuits and tides produce the same shape: a smooth wave that repeats. We want a standard way to describe such a wave with a few numbers that each mean something physical: how large it is, how fast it repeats, and where in its cycle it starts.

### Definition and notation

A **sinusoidal function** (sinusoid) is a function that can be written

$$
f(t) = A\cos(\omega t - \varphi) , \qquad A > 0 ,\; \omega > 0 ,
$$

the **amplitude-phase form**. Here every symbol has a meaning (the vocabulary below follows the course notes):

- $A$ is the **amplitude**: the maximum height of the graph above the $t$-axis. The function oscillates between $-A$ and $A$.
- $\omega$ is the **angular frequency** (or circular frequency), in radians per unit time. As $t$ increases by $2\pi/\omega$, the angle $\omega t$ increases by $2\pi$, a full cycle.
- $P = 2\pi/\omega$ is the **period**, the time for one complete oscillation.
- $\nu = \omega/2\pi = 1/P$ is the **frequency**, the number of cycles per unit time. (Beware of confusing $\nu$ with $\omega$: the two differ by a factor of $2\pi$.)
- $\varphi$ is the **phase lag**: the value of $\omega t$ at which the graph reaches a maximum. With $\varphi = 0$ the graph is $\cos\omega t$; with $\varphi = \pi/2$ it is $\cos(\omega t - \pi/2) = \sin\omega t$.
- $\tau = \varphi/\omega$ is the **time lag**: writing $A\cos(\omega t - \varphi) = A\cos\bigl(\omega(t - \tau)\bigr)$ shows that the graph of $A\cos\omega t$ has been shifted to the right by $\tau$ time units.

The words "lag" and "shift to the right" go together. A positive lag means the wave is *late* compared with $\cos\omega t$: its first peak comes at $t = \tau > 0$ instead of $t = 0$. A negative $\varphi$ means the wave is *early*, shifted to the left.

### How the graph is built

To draw $A\cos(\omega t - \varphi)$ start from the graph of $\cos t$ and do three things: stretch it vertically by the factor $A$; shift it right by $\varphi$ (to the left if $\varphi < 0$); then scale it horizontally by the factor $1/\omega$ (a compression when $\omega > 1$, a stretch when $\omega < 1$), which also scales the shift to $\varphi/\omega = \tau$. The simplest way to remember it is to locate the maxima, which occur when $\omega t - \varphi = 2\pi k$ for an integer $k$, that is at the times $t = \tau + kP$.

> **Worked example 4.12: reading the numbers off a formula**
>
> Take $f(t) = 3\cos(2t - \pi/3)$. Then $A = 3$, $\omega = 2$ and $\varphi = \pi/3$. The period is $P = 2\pi/2 = \pi \approx 3.1416$, the frequency is $\nu = 1/\pi \approx 0.3183$ cycles per unit time, and the time lag is $\tau = (\pi/3)/2 = \pi/6 \approx 0.5236$. The first maximum after $t = 0$ is at $t = \pi/6$, where $f = 3$; the next is at $\pi/6 + \pi$. Zeros occur a quarter period away from a maximum: at $t = \pi/6 \pm \pi/4$. In particular $f(0) = 3\cos(-\pi/3) = 1.5$: the graph is already part-way up when we start the clock.

The figure shows this function in solid green against the unshifted $3\cos2t$ (dotted). Look for the four labelled features: the amplitude (height of the peaks), the period (distance between peaks), the time lag (how far the first peak is from the dotted peak) and the value at $t = 0$.

<!-- visual:f4-5 -->

### Reading a sinusoid from its graph

The reverse problem, which the course poses as the "Mystery Sinusoid" quiz, is to find $A$, $\omega$ and $\varphi$ from a graph. The procedure is: (1) $A$ is half the distance between the highest and lowest values; (2) $P$ is the distance between two consecutive peaks, and then $\omega = 2\pi/P$; (3) $\tau$ is the position of a peak, and then $\varphi = \omega\tau$.

> **Worked example 4.13: from a picture to a formula**
>
> A graph oscillates between $-3$ and $3$, with consecutive peaks at $t = -\tfrac12$ and $t = \tfrac32$. Then $A = 3$, $P = \tfrac32 - (-\tfrac12) = 2$, so $\omega = 2\pi/2 = \pi$. A peak at $t = -\tfrac12$ gives $\tau = -\tfrac12$ and $\varphi = \omega\tau = -\pi/2$. Hence $f(t) = 3\cos(\pi t + \pi/2)$. Check: at $t = -\tfrac12$, $3\cos(0) = 3$ (a peak); at $t = 0$, $3\cos(\pi/2) = 0$ and the graph is going down, since $\cos(\pi t + \pi/2) = -\sin\pi t$. So $f(t) = -3\sin\pi t$. In the quiz of the course, the same steps (amplitude $2$, peaks at $-1$ and $7$, period $8$, $\omega = \pi/4$, time lag $-1$) lead to $2\cos(\tfrac\pi4t + \tfrac\pi4)$.

Two cautions. First, the common mistake is to use the time lag as the phase: $\varphi = \omega\tau$, not $\tau$. Second, the phase lag is only determined *up to multiples of $2\pi$* (equivalently, the time lag only up to multiples of the period $P$, since the graph repeats): $3\cos(\pi t + \pi/2)$ and $3\cos(\pi t - 3\pi/2)$ are the same function. A phase between $-\pi$ and $\pi$ is a convenient standard choice.

## 4.11 The sinusoidal identity

### The problem: adding a cosine and a sine

Differential equations with sinusoidal forcing give answers like $\tfrac{4}{25}\cos3t + \tfrac{3}{25}\sin3t$: a sum of a cosine and a sine of the same frequency. In that form we cannot see how big the oscillation gets, or when it peaks. Is the sum itself a sinusoid? Try $\cos t + \sin t$ at a few points: its values at $t = 0, \pi/4, \pi/2$ are $1,\ 1.414,\ 1$. It looks like one wave of larger amplitude, peaking at $\pi/4$. It is, and the identity below says exactly which one. The notes comment that by hand "this is not at all obvious".

### Statement

> **Theorem 4.2 (the sinusoidal identity).** For any real constants $a$, $b$, not both zero, and any real $\omega$, and for all $t$,
>
> $a\cos\omega t + b\sin\omega t = A\cos(\omega t - \varphi) ,$
>
> where $A$ and $\varphi$ are the polar coordinates of the point $(a, b)$, that is $a + bi = Ae^{i\varphi}$. Explicitly, $A = \sqrt{a^2 + b^2} > 0$, $\cos\varphi = a/A$, $\sin\varphi = b/A$. Conversely $a = A\cos\varphi$ and $b = A\sin\varphi$.

(If $a = b = 0$ the left side is the zero function, which is $A\cos(\omega t - \varphi)$ only with $A = 0$; the point $(0, 0)$ has no angle, so then $\varphi$ is meaningless. Exercise 18 shows that, conversely, $A$ and $\varphi$ are forced by $a$ and $b$.)

The form $a\cos\omega t + b\sin\omega t$ is called the *rectangular* or Cartesian form, and $A\cos(\omega t - \varphi)$ the *amplitude-phase* form. The notes say we usually prefer the second because both amplitude and phase have a geometric and physical meaning.

### Proof with the cosine addition formula

If $A$ and $\varphi$ are as in the theorem then, using $\cos(\alpha - \beta) = \cos\alpha\cos\beta + \sin\alpha\sin\beta$,

$$
A\cos(\omega t - \varphi) = A\cos\varphi\cos\omega t + A\sin\varphi\sin\omega t = a\cos\omega t + b\sin\omega t .
$$

### Proof with complex numbers

The same argument in the language of this chapter uses $a - bi = \overline{Ae^{i\varphi}} = Ae^{-i\varphi}$. We multiply out the complex product completely and take the real part only at the end (Section 4.7 explains why it must be in that order):

$$
\begin{aligned}
A\cos(\omega t - \varphi) &= \operatorname{Re}\bigl(Ae^{i(\omega t - \varphi)}\bigr) = \operatorname{Re}\bigl(e^{i\omega t}\cdot Ae^{-i\varphi}\bigr) \\
&= \operatorname{Re}\bigl((\cos\omega t + i\sin\omega t)(a - bi)\bigr) \\
&= \operatorname{Re}\bigl(a\cos\omega t + b\sin\omega t + i(a\sin\omega t - b\cos\omega t)\bigr) = a\cos\omega t + b\sin\omega t .
\end{aligned}
$$

There is also a picture. The expression $a\cos\omega t + b\sin\omega t$ is the dot product of the fixed vector $(a, b)$ with the unit vector $(\cos\omega t, \sin\omega t)$ which turns at angular speed $\omega$. A dot product equals the length $\sqrt{a^2 + b^2}$ times the cosine of the angle between the two vectors, and that angle is $\omega t - \varphi$ where $\varphi$ is the angle of $(a, b)$.

### The quadrant trap

The notes give $\varphi = \tan^{-1}(b/a)$. That formula is correct only when $a > 0$; the inverse tangent returns an angle in $(-\pi/2, \pi/2)$, while the angle of $(a, b)$ can be anywhere. When $a < 0$ you must add or subtract $\pi$; more simply, use $\varphi = \operatorname{atan2}(b, a)$, or check the signs of $\cos\varphi = a/A$ and $\sin\varphi = b/A$. (The course's own solutions "begin by drawing a right triangle" for exactly this reason.) If $a = 0$ then $\varphi = \pm\pi/2$ according to the sign of $b$.

> **Worked example 4.14: three conversions**
>
> (a) $3\cos2t + 4\sin2t$. Here $(a, b) = (3, 4)$, $A = 5$, and the point is in the first quadrant, so $\varphi = \arctan(4/3) = 0.9273$. So $3\cos2t + 4\sin2t = 5\cos(2t - 0.9273)$. Check at $t = 0$: left side $3$, right side $5\cos(0.9273) = 5(0.6) = 3$. Check at the first peak, $t = \tau = \varphi/\omega = 0.4636$: the left side equals $3\cos(0.9273) + 4\sin(0.9273) = 1.8 + 3.2 = 5$.
>
> (b) $-3\cos t + 4\sin t$. Now $(a, b) = (-3, 4)$ is in the second quadrant, $A = 5$ and $\varphi = \operatorname{atan2}(4, -3) = 2.2143$, not $\arctan(4/(-3)) = -0.9273$. To see that the naive angle is wrong, expand $5\cos(t + 0.9273) = 5(0.6\cos t - 0.8\sin t) = 3\cos t - 4\sin t$, which is the *negative* of what we want. Correct: $-3\cos t + 4\sin t = 5\cos(t - 2.2143)$, since $5\cos(2.2143) = -3$ and $5\sin(2.2143) = 4$.
>
> (c) $\cos3t - \sqrt3\sin3t$. Here $(a, b) = (1, -\sqrt3)$, $A = 2$, in the fourth quadrant, $\varphi = -\pi/3$. So the function is $2\cos(3t + \pi/3)$: check $2\bigl(\tfrac12\cos3t - \tfrac{\sqrt3}{2}\sin3t\bigr)$. This is the type of conversion in Problem Set 2.

The figure and the interactive below show the same identity from two sides: the pair of numbers $(a, b)$ as a point whose polar coordinates are $(A, \varphi)$, and the curves $a\cos\omega t$, $b\sin\omega t$ whose sum is exactly the sinusoid. Move $a$ and $b$ and watch the amplitude and the phase of the sum follow the length and angle of the arrow.

<!-- visual:i4-2 -->

### Adding sinusoids with different phases

The identity extends to any number of sinusoids with the *same* $\omega$. Since $A\cos(\omega t - \varphi) = \operatorname{Re}\bigl(Ae^{-i\varphi}e^{i\omega t}\bigr)$, a sum of such terms is $\operatorname{Re}\bigl(Ce^{i\omega t}\bigr)$ with a single complex amplitude $C = \sum A_ke^{-i\varphi_k}$ (because $\operatorname{Re}$ of a sum is the sum of the real parts). If $C = 0$ the waves cancel completely and the sum is the zero function. Otherwise, writing $C = Ae^{-i\varphi}$ with $A = |C| > 0$ gives the sinusoid $A\cos(\omega t - \varphi)$ (Exercise 19 applies this to a circuit). This extension is the author's reformulation, immediate from the theorem, rather than a passage of the course.

> **Worked example 4.15: two out-of-phase waves**
>
> $f(t) = 2\cos(3t - \pi/3) + 3\cos(3t + \pi/6)$. The phases are $\varphi_1 = \pi/3$ and $\varphi_2 = -\pi/6$, so $C = 2e^{-i\pi/3} + 3e^{i\pi/6} = \bigl(1 - \sqrt3\,i\bigr) + \bigl(\tfrac{3\sqrt3}{2} + \tfrac32 i\bigr) = \bigl(1 + \tfrac{3\sqrt3}{2}\bigr) + \bigl(\tfrac32 - \sqrt3\bigr)i \approx 3.598 - 0.232i$. Then $A = |C| = 3.606$ (exactly $\sqrt{13}$, because the two complex amplitudes $2e^{-i\pi/3}$ and $3e^{i\pi/6}$ are at right angles, so $|C|^2 = 2^2 + 3^2$) and $\varphi = -\arg C = 0.0644$, so $f(t) \approx 3.606\cos(3t - 0.0644)$. Numerical check at $t = 0$: $f(0) = 2\cos(\pi/3) + 3\cos(\pi/6) = 1 + 2.598 = 3.598$, and $3.606\cos(0.0644) = 3.598$. Note that the amplitude 3.606 is less than $2 + 3 = 5$: the two waves are not in step.

### Where the identity does not apply

The identity needs *the same* angular frequency in both terms. A sum such as $\cos t + \cos 2t$ is periodic but not a sinusoid. For different frequencies the sum shows beats or a more complicated shape (a later part of the course studies such sums through Fourier series).

## 4.12 Complex replacement: a first look

### The idea

With the toolkit assembled we can see why it matters for differential equations. The method (called *complex replacement* in the course; its full theory is Chapter 5) goes like this. To solve a linear equation with a real coefficient and a cosine on the right, such as

$$
x' + 4x = \cos3t ,
$$

replace the right side by the complex exponential whose real part it is, $\cos3t = \operatorname{Re}\bigl(e^{3it}\bigr)$, and solve the complex equation

$$
z' + 4z = e^{3it} .
$$

Then $x = \operatorname{Re}(z)$ solves the original. The reason is that $\operatorname{Re}$ commutes with $D$ (Section 4.7) and with multiplication by the real number $4$: taking the real part of both sides of $z' + 4z = e^{3it}$ gives $(\operatorname{Re}z)' + 4\operatorname{Re}z = \cos3t$.

### The computation

Look for a solution $z = Ce^{3it}$ with a complex constant $C$. Then $z' = 3iCe^{3it}$, and substituting,

$$
(3i + 4)\,Ce^{3it} = e^{3it} \quad\Longrightarrow\quad C = \frac{1}{4 + 3i} = \frac{4 - 3i}{25} .
$$

So $z = \dfrac{4 - 3i}{25}(\cos3t + i\sin3t)$, whose real part is $x = \dfrac{4\cos3t + 3\sin3t}{25}$. We have only the sinusoidal identity left to apply: $(a, b) = (\tfrac4{25}, \tfrac3{25})$ with $A = \sqrt{16 + 9}/25 = \tfrac15$ and $\varphi = \arctan(3/4) = 0.6435$. Equivalently, in polar form, $4 + 3i = 5e^{0.6435i}$ gives $C = \tfrac15e^{-0.6435i}$ and $z = \tfrac15e^{i(3t - 0.6435)}$ at once. Either way

$$
x_p(t) = \tfrac15\cos(3t - 0.6435) .
$$

Check by direct substitution: $x = \tfrac1{25}(4\cos3t + 3\sin3t)$ gives $x' = \tfrac1{25}(-12\sin3t + 9\cos3t)$, so $x' + 4x = \tfrac1{25}\bigl((9 + 16)\cos3t + (-12 + 12)\sin3t\bigr) = \cos3t$. ✓. The response is a sinusoid of the *same angular frequency* as the input, with amplitude $\tfrac15$ and phase lag $0.6435$ radians: it lags the forcing by about $0.6435/3 = 0.2145$ time units. The complex amplitude $C$ stores both facts, with $|C|$ the amplitude (gain) and $-\arg C$ the phase lag, which is why the 18.03SC problem-solving video asks for the amplitude, circular frequency and phase lag of $\operatorname{Re}\bigl(e^{i\omega t}/(2 + 3i)\bigr)$. The Unit 1 exam solutions carry out the same computation for $x' + 3x = \cos 2t$ with $z' + 3z = e^{2it}$.

### When complex replacement is valid

The argument used three properties: the equation is *linear* in the unknown, its coefficients are *real*, and the forcing is the real part of the complex forcing. If the equation had a term like $x^2$, then $\operatorname{Re}(z^2) \neq (\operatorname{Re}z)^2$ (Section 4.7) and the replacement would give a wrong answer. If a coefficient were complex, $\operatorname{Re}$ would not pass through it. Chapter 5 states the exact conditions and treats the forcing $\sin\omega t$ (use $\operatorname{Im}$ instead) and the case where the guess $Ce^{3it}$ fails.

> **Key idea: the toolkit**
>
> To solve problems with sinusoidal inputs: write the sinusoid as $\operatorname{Re}$ or $\operatorname{Im}$ of a complex exponential (Section 4.7); do calculus and algebra with the exponential, where $D$ simply multiplies by the rate $s$ (Section 4.7); divide complex numbers by conjugates or in polar form (Sections 4.3 and 4.6); take the real part; and read the amplitude and phase by the sinusoidal identity (Section 4.11).

## 4.13 Exercises

1. **(Computation)** For $z = 2 - 5i$ and $w = -3 + i$, compute $z + w$, $zw$, $z/w$, $|z|$, $|w|$, and verify that $|zw| = |z||w|$.
2. **(Concept)** True or false? Give a reason or a counterexample. (a) $\bar z = 1/z$ exactly when $|z| = 1$. (b) $\operatorname{Re}(zw) = \operatorname{Re}(z)\operatorname{Re}(w)$. (c) The arrow from $0$ to $iz$ is always perpendicular to the arrow from $0$ to $z$. (d) $|z + w| = |z| + |w|$ for all $z, w$.
3. **(Proof)** Prove that $\overline{zw} = \bar z\,\bar w$ for all complex $z, w$, and deduce that $|zw| = |z||w|$ and $|z^n| = |z|^n$ for every positive integer $n$.
4. **(Computation)** Write each number in the form $re^{i\theta}$, naming the angle you use: (a) $1 + \sqrt3\,i$, (b) $-2 - 2i$, (c) $-5$, (d) $3 - 4i$.
5. **(Computation)** Write each number in the form $a + bi$: (a) $6e^{i\pi/3}$, (b) $2e^{-3\pi i/4}$, (c) $e^{\ln2 + i\pi/2}$.
6. **(Computation)** (Adapted from Problem Set 2.) Compute each number twice, once by the binomial theorem or repeated multiplication and once in polar form with De Moivre's formula: (a) $(1 - i)^4$, (b) $(1 + \sqrt3\,i)^3$. Then (c) compute $(\sqrt3 + i)^7$ in polar form only.
7. **(Computation)** (Adapted from Problem Set 2.) Express $\dfrac{1 - i}{1 + i}$ in the form $a + bi$ by two methods: once staying in rectangular form, once with polar forms. Show that the answers agree.
8. **(Derivation)** Starting from $\cos x = \tfrac12(e^{ix} + e^{-ix})$ and $\sin x = \tfrac1{2i}(e^{ix} - e^{-ix})$, prove (a) $\cos^2x = \tfrac12(1 + \cos2x)$ and (b) $\sin^3x = \tfrac14(3\sin x - \sin3x)$.
9. **(Computation)** (Adapted from Problem Set 2.) Use $(e^{it})^4 = e^{4it}$ and Euler's formula to express $\cos4t$ and $\sin4t$ in terms of powers of $\cos t$ and $\sin t$. Then use $\sin^2t = 1 - \cos^2t$ to write $\cos4t$ as a polynomial in $\cos t$ alone.
10. **(Computation)** (Adapted from Problem Set 2.) Find all complex numbers $z = a + bi$ with (a) $e^z = -5$, (b) $e^z = 1 + i$.
11. **(Computation)** (Adapted from Problem Set 2.) Find $\int e^{2x}\cos x\,dx$ by using complex exponentials, and check by differentiating.
12. **(Computation)** Find all cube roots of $8i$ in the form $a + bi$, and verify one of them by cubing it.
13. **(Computation)** (Adapted from Problem Set 2.) Find all complex solutions of (a) $z^2 + 4z + 13 = 0$ and (b) $z^4 + 16 = 0$.
14. **(Proof)** Let $n \geq 2$ and $\zeta = e^{2\pi i/n}$. (a) Prove that $1 + \zeta + \zeta^2 + \cdots + \zeta^{n-1} = 0$. (b) Take real parts for $n = 5$ to show that $\cos\frac{2\pi}{5} + \cos\frac{4\pi}{5} = -\frac12$.
15. **(Concept)** Describe the trajectory of $e^{wt}$ (shape, direction, and the factor by which the distance to the origin changes in one lap, if there are laps) for (a) $w = -2$, (b) $w = 3i$, (c) $w = 0.2 + 4i$, (d) $w = -1 - 2\pi i$. For (d), find a second number $w'$ with $\operatorname{Re}(e^{w't}) = \operatorname{Re}(e^{wt})$ for all $t$ whose trajectory goes the other way round.
16. **(Computation)** Find the amplitude, angular frequency, period, frequency, phase lag and time lag of (a) $2\cos(4t + 2)$ and (b) $5\sin3t$. (c) A graph oscillates between $-1.5$ and $1.5$, with consecutive maxima at $t = 0.2$ and $t = 2.2$. Write its formula in the form $A\cos(\omega t - \varphi)$.
17. **(Computation)** (Adapted from Problem Set 2.) Write each function in the form $A\cos(\omega t - \varphi)$, beginning with a right triangle: (a) $\sqrt3\cos2t + \sin2t$, (b) $-2\cos t - 2\sin t$, (c) $12\cos t - 5\sin t$.
18. **(Proof)** Suppose $A > 0$ and $a\cos\omega t + b\sin\omega t = A\cos(\omega t - \varphi)$ for all $t$, with $\omega > 0$. Prove that $a = A\cos\varphi$ and $b = A\sin\varphi$, and so that $A$ is determined by $a$ and $b$ and $\varphi$ is determined up to adding a multiple of $2\pi$.
19. **(Application)** Two sources of alternating voltage with the same frequency, $50$ cycles per second, are connected in series. Their voltages (in volts, $t$ in seconds) are $v_1 = 100\cos(100\pi t)$ and $v_2 = 60\cos(100\pi t - \pi/3)$. Write the total voltage $v_1 + v_2$ as $A\cos(100\pi t - \varphi)$ and find its peak value, using complex amplitudes. Then compute the total at $t = 0$ in two ways.
20. **(Application)** Use complex replacement to find a solution of $x' + 2x = \sin2t$: solve $z' + 2z = e^{2it}$, take the imaginary part, verify by substitution, and write the answer in amplitude-phase form.

### Solutions

> **Solution 4.1**
>
> $z + w = (2 - 3) + (-5 + 1)i = -1 - 4i$. For the product, $zw = (2)(-3) + (2)(i) + (-5i)(-3) + (-5i)(i) = -6 + 2i + 15i + 5 = -1 + 17i$. For the quotient, multiply top and bottom by $\bar w = -3 - i$: the denominator is $9 + 1 = 10$ and the numerator is $(2 - 5i)(-3 - i) = -6 - 2i + 15i + 5i^2 = -11 + 13i$, so $z/w = \dfrac{-11 + 13i}{10} = -1.1 + 1.3i$. Moduli: $|z| = \sqrt{4 + 25} = \sqrt{29}$ and $|w| = \sqrt{9 + 1} = \sqrt{10}$. Then $|zw| = \sqrt{1 + 289} = \sqrt{290} = \sqrt{29}\sqrt{10}$. ✓

> **Solution 4.2**
>
> (a) True. For $z \neq 0$, $\bar z = 1/z$ means $z\bar z = 1$, that is $|z|^2 = 1$. (For $z = 0$ the reciprocal does not exist.) (b) False: for $z = w = i$, $\operatorname{Re}(zw) = \operatorname{Re}(-1) = -1$ but $\operatorname{Re}(z)\operatorname{Re}(w) = 0$. (c) True for every $z \neq 0$ (for $z = 0$ there is no arrow): if $z = a + bi$ then $iz = -b + ai$, and the dot product of $(a, b)$ and $(-b, a)$ is $-ab + ab = 0$. (Equivalently, multiplication by $i$ is a quarter turn.) (d) False: for $z = 1$, $w = -1$ we get $|z + w| = 0 \neq 2$. (Equality holds only if the two arrows point in the same direction.)

> **Solution 4.3**
>
> Let $z = a + bi$ and $w = c + di$. Then $zw = (ac - bd) + (ad + bc)i$, so $\overline{zw} = (ac - bd) - (ad + bc)i$. On the other hand $\bar z\,\bar w = (a - bi)(c - di) = ac - adi - bci + bd\,i^2 = (ac - bd) - (ad + bc)i$, the same. Now $|zw|^2 = (zw)\overline{zw} = zw\,\bar z\,\bar w = (z\bar z)(w\bar w) = |z|^2|w|^2$, and taking non-negative square roots gives $|zw| = |z||w|$. For powers use induction: $|z^1| = |z|^1$, and if $|z^n| = |z|^n$ then $|z^{n+1}| = |z^n\cdot z| = |z^n||z| = |z|^{n+1}$.

> **Solution 4.4**
>
> (a) $r = \sqrt{1 + 3} = 2$, first quadrant, $\tan\theta = \sqrt3$, so $\theta = \pi/3$: $2e^{i\pi/3}$. (b) $r = \sqrt{4 + 4} = 2\sqrt2$, third quadrant, reference angle $\pi/4$, so $\theta = -3\pi/4$ (or $5\pi/4$): $2\sqrt2\,e^{-3\pi i/4}$. (c) $r = 5$, $\theta = \pi$: $5e^{i\pi}$. (d) $r = 5$, fourth quadrant, $\theta = -\arctan(4/3) = -0.9273$: $5e^{-0.9273i}$. Check (d): $5\cos(0.9273) = 3$ and $-5\sin(0.9273) = -4$.

> **Solution 4.5**
>
> (a) $6\bigl(\cos\frac\pi3 + i\sin\frac\pi3\bigr) = 6\bigl(\tfrac12 + \tfrac{\sqrt3}{2}i\bigr) = 3 + 3\sqrt3\,i$. (b) $2\bigl(\cos\frac{3\pi}{4} - i\sin\frac{3\pi}{4}\bigr) = 2\bigl(-\tfrac{\sqrt2}{2} - \tfrac{\sqrt2}{2}i\bigr) = -\sqrt2 - \sqrt2\,i$. (c) $e^{\ln2}e^{i\pi/2} = 2\cdot i = 2i$.

> **Solution 4.6**
>
> (a) Binomial route: $(1 - i)^2 = 1 - 2i + i^2 = -2i$, so $(1 - i)^4 = (-2i)^2 = 4i^2 = -4$. Polar route: $1 - i = \sqrt2\,e^{-i\pi/4}$, so $(1 - i)^4 = (\sqrt2)^4e^{-i\pi} = 4(-1) = -4$. ✓
>
> (b) Binomial route: $(1 + \sqrt3 i)^3 = 1 + 3\sqrt3 i + 3(\sqrt3 i)^2 + (\sqrt3 i)^3 = 1 + 3\sqrt3 i - 9 - 3\sqrt3 i = -8$, since $(\sqrt3 i)^3 = 3\sqrt3\,i^3 = -3\sqrt3 i$. Polar route: $1 + \sqrt3 i = 2e^{i\pi/3}$, so the cube is $8e^{i\pi} = -8$. ✓
>
> (c) $\sqrt3 + i = 2e^{i\pi/6}$, so $(\sqrt3 + i)^7 = 2^7e^{7\pi i/6} = 128\bigl(-\tfrac{\sqrt3}{2} - \tfrac12 i\bigr) = -64\sqrt3 - 64i$.

> **Solution 4.7**
>
> Rectangular: multiply top and bottom by $\overline{1 + i} = 1 - i$. The denominator is $(1 + i)(1 - i) = 2$ and the numerator is $(1 - i)^2 = -2i$, so the quotient is $-i$. Polar: $1 - i = \sqrt2\,e^{-i\pi/4}$ and $1 + i = \sqrt2\,e^{i\pi/4}$, so the quotient is $\dfrac{\sqrt2}{\sqrt2}e^{i(-\pi/4 - \pi/4)} = e^{-i\pi/2} = -i$. Both give $-i$. ✓

> **Solution 4.8**
>
> (a) $\cos^2x = \tfrac14\bigl(e^{ix} + e^{-ix}\bigr)^2 = \tfrac14\bigl(e^{2ix} + 2 + e^{-2ix}\bigr) = \tfrac14(2\cos2x + 2) = \tfrac12(1 + \cos2x)$.
>
> (b) $\sin^3x = \dfrac{1}{(2i)^3}\bigl(e^{ix} - e^{-ix}\bigr)^3 = \dfrac{1}{-8i}\bigl(e^{3ix} - 3e^{ix} + 3e^{-ix} - e^{-3ix}\bigr)$, since $(2i)^3 = 8i^3 = -8i$. The terms pair up: $e^{3ix} - e^{-3ix} = 2i\sin3x$ and $-3(e^{ix} - e^{-ix}) = -6i\sin x$. Hence $\sin^3x = \dfrac{2i\sin3x - 6i\sin x}{-8i} = \dfrac{6\sin x - 2\sin3x}{8} = \tfrac14(3\sin x - \sin3x)$. Check at $x = \pi/2$: left side $1$, right side $\tfrac14(3 - (-1)) = 1$. ✓

> **Solution 4.9**
>
> Write $c = \cos t$, $s = \sin t$. Then $\cos4t + i\sin4t = (c + is)^4 = c^4 + 4c^3(is) + 6c^2(is)^2 + 4c(is)^3 + (is)^4 = (c^4 - 6c^2s^2 + s^4) + i(4c^3s - 4cs^3)$, using $i^2 = -1$, $i^3 = -i$, $i^4 = 1$. Equating real and imaginary parts: $\cos4t = \cos^4t - 6\cos^2t\sin^2t + \sin^4t$ and $\sin4t = 4\cos^3t\sin t - 4\cos t\sin^3t$. With $s^2 = 1 - c^2$: $\cos4t = c^4 - 6c^2(1 - c^2) + (1 - c^2)^2 = c^4 - 6c^2 + 6c^4 + 1 - 2c^2 + c^4 = 8c^4 - 8c^2 + 1$. Check at $t = \pi/3$: $\cos(4\pi/3) = -\tfrac12$, and $8/16 - 8/4 + 1 = -\tfrac12$. ✓

> **Solution 4.10**
>
> Write $z = a + bi$, so $e^z = e^a(\cos b + i\sin b)$ has modulus $e^a$ and argument $b$ (mod $2\pi$). (a) $|-5| = 5$ gives $e^a = 5$, $a = \ln5$; the argument of $-5$ is $\pi$, so $b = \pi + 2k\pi$. All solutions: $z = \ln5 + (2k + 1)\pi i$, $k = 0, \pm1, \pm2, \ldots$. (b) $|1 + i| = \sqrt2$ gives $a = \tfrac12\ln2$, and the argument is $\pi/4$: $z = \tfrac12\ln2 + \bigl(\tfrac\pi4 + 2k\pi\bigr)i$. Check for $k = 0$: $e^{\frac12\ln2}e^{i\pi/4} = \sqrt2\bigl(\tfrac{\sqrt2}2 + \tfrac{\sqrt2}{2}i\bigr) = 1 + i$. ✓

> **Solution 4.11**
>
> $e^{2x}\cos x = \operatorname{Re}\bigl(e^{(2 + i)x}\bigr)$. Then $\int e^{(2 + i)x}dx = \dfrac{e^{(2 + i)x}}{2 + i} = \dfrac{2 - i}{5}e^{2x}(\cos x + i\sin x)$, because $\dfrac1{2 + i} = \dfrac{2 - i}{4 + 1}$. The real part of $(2 - i)(\cos x + i\sin x) = (2\cos x + \sin x) + i(2\sin x - \cos x)$ is $2\cos x + \sin x$. So $\int e^{2x}\cos x\,dx = \dfrac{e^{2x}}{5}(2\cos x + \sin x) + C$. Check: the derivative is $\dfrac{2e^{2x}}{5}(2\cos x + \sin x) + \dfrac{e^{2x}}{5}(-2\sin x + \cos x) = \dfrac{e^{2x}}{5}(5\cos x) = e^{2x}\cos x$. ✓

> **Solution 4.12**
>
> $8i = 8e^{i\pi/2}$, so the cube roots are $2e^{i(\pi/2 + 2k\pi)/3} = 2e^{i(\pi/6 + 2k\pi/3)}$ for $k = 0, 1, 2$, with angles $\pi/6$, $5\pi/6$, $3\pi/2$. In rectangular form: $2e^{i\pi/6} = \sqrt3 + i$, $2e^{5\pi i/6} = -\sqrt3 + i$, $2e^{3\pi i/2} = -2i$. Check the last: $(-2i)^3 = -8i^3 = 8i$. ✓ Check the first: $(\sqrt3 + i)^2 = 3 - 1 + 2\sqrt3 i = 2 + 2\sqrt3 i$, and $(2 + 2\sqrt3 i)(\sqrt3 + i) = 2\sqrt3 + 2i + 6i + 2\sqrt3 i^2 = 8i$. ✓

> **Solution 4.13**
>
> (a) The quadratic formula gives $z = \dfrac{-4 \pm\sqrt{16 - 52}}{2} = \dfrac{-4 \pm 6i}{2} = -2 \pm 3i$. Check: $(-2 + 3i)^2 + 4(-2 + 3i) + 13 = (4 - 12i - 9) + (-8 + 12i) + 13 = 0$. ✓
>
> (b) $z^4 = -16 = 16e^{i\pi}$, so $z = 2e^{i(\pi + 2k\pi)/4}$ for $k = 0, 1, 2, 3$, with angles $\pi/4$, $3\pi/4$, $5\pi/4$, $7\pi/4$. Since $2\cos(\pi/4) = \sqrt2$, the four roots are $\pm\sqrt2 \pm \sqrt2\,i$ (all four sign choices). Check $(\sqrt2 + \sqrt2 i)^2 = 2(1 + i)^2 = 4i$ and $(4i)^2 = -16$. ✓

> **Solution 4.14**
>
> (a) Put $S = 1 + \zeta + \cdots + \zeta^{n-1}$. Then $(\zeta - 1)S = \zeta^n - 1 = 0$, because the product telescopes: $\zeta S - S = \zeta^n - 1$. Since $n \geq 2$, $\zeta = e^{2\pi i/n} \neq 1$, so $\zeta - 1 \neq 0$ and $S = 0$. (b) For $n = 5$, $\zeta^k = \cos\frac{2k\pi}5 + i\sin\frac{2k\pi}{5}$. The real part of $S = 0$ is $1 + \cos\frac{2\pi}5 + \cos\frac{4\pi}5 + \cos\frac{6\pi}5 + \cos\frac{8\pi}5 = 0$. Because $\cos\frac{6\pi}{5} = \cos\frac{4\pi}{5}$ and $\cos\frac{8\pi}5 = \cos\frac{2\pi}5$ (cosine is even and has period $2\pi$), this says $1 + 2\bigl(\cos\frac{2\pi}5 + \cos\frac{4\pi}5\bigr) = 0$, so $\cos\frac{2\pi}5 + \cos\frac{4\pi}5 = -\tfrac12$. Numerical check: $0.3090 - 0.8090 = -0.5$. ✓

> **Solution 4.15**
>
> (a) $w = -2$: a real exponential. The trajectory is the positive real axis, from $1$ toward $0$ (no laps). (b) $w = 3i$: the unit circle, counterclockwise ($b > 0$), one lap every $2\pi/3 \approx 2.094$ time units; the distance stays $1$ (lap factor $1$). (c) $w = 0.2 + 4i$: an outward counterclockwise spiral, one lap every $2\pi/4 = \pi/2$ time units; lap factor $e^{0.2\cdot\pi/2} = e^{0.1\pi} \approx 1.369$. (d) $w = -1 - 2\pi i$: an inward spiral, *clockwise* ($b < 0$), one lap per time unit ($2\pi/2\pi = 1$), lap factor $e^{-1} \approx 0.368$. Its real part is $e^{-t}\cos(2\pi t)$ (cosine is even), which is also the real part of $e^{w't}$ for $w' = \bar w = -1 + 2\pi i$, the counterclockwise spiral.

> **Solution 4.16**
>
> (a) $f(t) = 2\cos(4t + 2) = 2\cos(4t - (-2))$: $A = 2$, $\omega = 4$, $\varphi = -2$ (the wave is *early*), $P = 2\pi/4 = \pi/2 \approx 1.571$, $\nu = 1/P = 2/\pi \approx 0.637$, $\tau = \varphi/\omega = -0.5$. Maxima occur at $t = -0.5 + k\pi/2$, the first one after $0$ at $t = -0.5 + \pi/2 = 1.071$.
>
> (b) $5\sin3t = 5\cos(3t - \pi/2)$: $A = 5$, $\omega = 3$, $\varphi = \pi/2$, $P = 2\pi/3 \approx 2.094$, $\nu = 3/(2\pi) \approx 0.477$, $\tau = \pi/6 \approx 0.524$.
>
> (c) The amplitude is $A = 1.5$. The period is $P = 2.2 - 0.2 = 2$, so $\omega = 2\pi/2 = \pi$. A maximum at $t = 0.2$ gives $\tau = 0.2$ and $\varphi = \omega\tau = 0.2\pi$. So $f(t) = 1.5\cos(\pi t - 0.2\pi)$. Check: at $t = 0.2$ the argument of the cosine is $0$ and $f = 1.5$; at $t = 2.2$ it is $2\pi$ and $f = 1.5$. ✓

> **Solution 4.17**
>
> (a) $(a, b) = (\sqrt3, 1)$: $A = \sqrt{3 + 1} = 2$, first quadrant, $\tan\varphi = 1/\sqrt3$, so $\varphi = \pi/6$: $2\cos(2t - \pi/6)$. Check: $2\bigl(\tfrac{\sqrt3}{2}\cos2t + \tfrac12\sin2t\bigr) = \sqrt3\cos2t + \sin2t$. ✓
>
> (b) $(a, b) = (-2, -2)$: $A = 2\sqrt2$, third quadrant, so $\varphi = -3\pi/4$ (not $\arctan(1) = \pi/4$, which is the first-quadrant angle). Thus $-2\cos t - 2\sin t = 2\sqrt2\cos(t + 3\pi/4)$. Check at $t = 0$: $2\sqrt2\cos(3\pi/4) = 2\sqrt2\cdot(-\tfrac{\sqrt2}{2}) = -2$. ✓
>
> (c) $(a, b) = (12, -5)$: $A = 13$, fourth quadrant, $\varphi = -\arctan(5/12) = -0.3948$. So $12\cos t - 5\sin t = 13\cos(t + 0.3948)$. Check at $t = 0$: $13\cos(0.3948) = 13\cdot\tfrac{12}{13} = 12$. ✓

> **Solution 4.18**
>
> The equation holds for all $t$, so it holds at $t = 0$: the left side is $a$ and the right side is $A\cos(-\varphi) = A\cos\varphi$, so $a = A\cos\varphi$. At $t = \pi/(2\omega)$ the left side is $a\cos\frac\pi2 + b\sin\frac\pi2 = b$ and the right side is $A\cos\bigl(\frac\pi2 - \varphi\bigr) = A\sin\varphi$, so $b = A\sin\varphi$. Squaring and adding, $a^2 + b^2 = A^2$, so $A = \sqrt{a^2 + b^2}$ (as $A > 0$). Then $\cos\varphi = a/A$ and $\sin\varphi = b/A$ determine the point $(\cos\varphi, \sin\varphi)$ on the unit circle, hence $\varphi$ up to a multiple of $2\pi$. (Note that $a^2 + b^2 = A^2 > 0$, so $a$ and $b$ cannot both be zero: the zero function has no amplitude-phase form with $A > 0$.)

> **Solution 4.19**
>
> The complex amplitude of a term $A_k\cos(\omega t - \varphi_k)$ is $A_ke^{-i\varphi_k}$; the voltages have $\omega = 100\pi$, $(A_1, \varphi_1) = (100, 0)$ and $(A_2, \varphi_2) = (60, \pi/3)$. So $C = 100 + 60e^{-i\pi/3} = 100 + 60\bigl(\tfrac12 - \tfrac{\sqrt3}{2}i\bigr) = 130 - 30\sqrt3\,i \approx 130 - 51.96i$. Then $A = |C| = \sqrt{130^2 + 2700} = \sqrt{16900 + 2700} = \sqrt{19600} = 140$ volts, and $\varphi = -\arg C = \arctan\frac{30\sqrt3}{130} = \arctan0.3997 = 0.3803$ rad. So $v_1 + v_2 = 140\cos(100\pi t - 0.3803)$, with peak value $140$ V (less than $100 + 60 = 160$ because the two voltages are out of phase). At $t = 0$: directly, $v_1 + v_2 = 100 + 60\cos(\pi/3) = 130$; from the amplitude-phase form, $140\cos(0.3803) = 130.0$. ✓

> **Solution 4.20**
>
> Try $z = Ce^{2it}$: $z' = 2iCe^{2it}$, so $(2i + 2)Ce^{2it} = e^{2it}$ and $C = \dfrac{1}{2 + 2i} = \dfrac{2 - 2i}{8} = \dfrac{1 - i}{4}$. Then $z = \dfrac{1 - i}{4}(\cos2t + i\sin2t)$, whose imaginary part is $\dfrac14(\sin2t - \cos2t)$ (the imaginary part of $(1 - i)(\cos2t + i\sin2t)$ is $\sin2t - \cos2t$). So $x_p = \tfrac14(\sin2t - \cos2t)$. Verification: $x_p' = \tfrac14(2\cos2t + 2\sin2t)$ and $2x_p = \tfrac14(2\sin2t - 2\cos2t)$; the sum is $\tfrac14(4\sin2t) = \sin2t$. ✓ Amplitude-phase form: $(a, b) = (-\tfrac14, \tfrac14)$, $A = \tfrac{\sqrt2}{4}$, second quadrant, $\varphi = 3\pi/4$, so $x_p = \tfrac{\sqrt2}{4}\cos(2t - 3\pi/4)$. Check at $t = 0$: $\tfrac{\sqrt2}{4}\cos(-3\pi/4) = \tfrac{\sqrt2}{4}\cdot\bigl(-\tfrac{\sqrt2}{2}\bigr) = -\tfrac14$, matching $x_p(0) = -\tfrac14$. ✓

## 4.14 Summary

A complex number $z = a + bi$ is a point $(a, b)$ in the plane. Addition is vector addition; multiplication expands with $i^2 = -1$; multiplication by $i$ is a quarter turn; the conjugate $\bar z = a - bi$ gives $z\bar z = |z|^2$ and makes division possible. The polar form $z = re^{i\theta}$, with $r = |z|$ and $\theta = \arg z$ (found with attention to the quadrant), turns multiplication into "multiply moduli, add angles" and powers into $(re^{i\theta})^n = r^ne^{in\theta}$.

Euler's formula $e^{i\theta} = \cos\theta + i\sin\theta$ is a *definition*. It is the one that makes $e^{i\theta}$ obey the exponential law (which is equivalent to the addition formulas of trigonometry), have derivative $ie^{i\theta}$, and match the power series. The function $e^{(a+bi)t} = e^{at}(\cos bt + i\sin bt)$ spirals about the origin with growth rate $a$ and angular speed $b$, and $\frac{d}{dt}e^{st} = se^{st}$ for complex $s$. The $n$-th roots of $re^{i\theta}$ are the $n$ numbers $\sqrt[n]r\,e^{i(\theta + 2k\pi)/n}$, evenly spaced on a circle.

A sinusoid $A\cos(\omega t - \varphi)$ has amplitude $A$, angular frequency $\omega$, period $2\pi/\omega$, phase lag $\varphi$ and time lag $\tau = \varphi/\omega$. The sinusoidal identity $a\cos\omega t + b\sin\omega t = A\cos(\omega t - \varphi)$ with $a + bi = Ae^{i\varphi}$ converts the rectangular form into the amplitude-phase form, provided you choose $\varphi$ in the correct quadrant. Complex replacement, which is the reason for all of this, writes a sinusoidal input as the real part of a complex exponential and takes the real part at the end.

What to remember:

- $z\bar z = |z|^2$, and $1/z = \bar z/|z|^2$.
- $re^{i\theta}\cdot se^{i\psi} = rs\,e^{i(\theta + \psi)}$; $e^{i\theta} = \cos\theta + i\sin\theta$; $|e^{i\theta}| = 1$.
- $e^{a+bi} = e^a(\cos b + i\sin b)$, $\ \cos x = \tfrac12(e^{ix} + e^{-ix})$, $\ \sin x = \tfrac1{2i}(e^{ix} - e^{-ix})$.
- $\frac{d}{dt}e^{st} = se^{st}$ and $\int e^{st}dt = e^{st}/s$ for $s \neq 0$.
- The roots of $z^n = re^{i\theta}$ are $\sqrt[n]r\,e^{i(\theta + 2k\pi)/n}$, $k = 0, \ldots, n-1$.
- $a\cos\omega t + b\sin\omega t = A\cos(\omega t - \varphi)$, $A = \sqrt{a^2 + b^2}$, $\varphi = \operatorname{atan2}(b, a)$.
- $\operatorname{Re}$ and $\operatorname{Im}$ pass through sums, real multiples, derivatives and integrals, but not through products.

## Sources

Official course page: [MIT OpenCourseWare 18.03SC Differential Equations, Fall 2011](https://ocw.mit.edu/courses/18-03sc-differential-equations-fall-2011/).

- Session 6 (Complex arithmetic and exponentials): course notes *Complex Arithmetic*, *Euler's Formula, Polar Representation*, *Complex Exponentials* and *Finding n-th Roots*; quizzes *Multiplication by i* and *Complex Conjugation*; the Complex Exponential applet exploration; problem-solving video on complex numbers and Euler's formula (polar form of $-2 + 3i$, quadrant check); Problem Set 2 Part I (problems 2, 3 and 5, adapted into Exercises 7, 6 and 13) and Part II (problems 1 and 2, adapted into Worked example 4.10 and Exercises 9 and 10).
- Session 7 (Sinusoidal functions): course notes *Sinusoidal Functions* and *The Sinusoidal Identity*; quiz *Mystery Sinusoid*; the Trigonometric Identity applet exploration; problem-solving video on sinusoidal functions via complex numbers (the function $e^{i\omega t}/(2 + 3i)$); Problem Set 2 Part I (problem 1, adapted into Exercise 17, and problem 2, adapted into Exercise 11).
- 18.03 lecture 6 transcript (labelled 2006 in the corpus): the three tests for an exponential (exponential law, derivative, series), complexifying $\int e^{-x}\cos x\,dx$, and $n$-th roots of unity.
- Unit 1 Exam Q4 and solutions: modulus and argument computations; the exam solutions of Q5 for the complex replacement of $x' + 3x = \cos2t$ (Section 4.12 uses different numbers).
- Supplementary: the OCW course pages for Sessions 6 and 7 (listing of the resources above).

Written for this book, and not in the course: the proofs of the exponential law and the derivative rule for $e^{(a+bi)t}$ in Sections 4.5 and 4.7; the statement and proof of Theorem 4.1 (the count of roots, via the polar argument); the quadrant discussion and $\operatorname{atan2}$ in Sections 4.4 and 4.11; the complex-amplitude sum of several sinusoids (Worked example 4.15, Exercise 19); all numerical examples and the Exercises other than those marked adapted; the two interactives and all figures.

Limitations. The course notes define the principal value $\operatorname{Arg}$ with $0 \le \theta < 2\pi$ but their own solutions use negative angles such as $-\pi/4$; in the extracted text of the Unit 1 exam solution for $(1 - i)^8$ the value reads $\operatorname{Arg}(1 - i) = \pi/4$, whereas the angle of $1 - i$ is $-\pi/4$ (equivalently $7\pi/4$ in the notes' range $[0, 2\pi)$). The extraction also drops the square root in $|1 - i| = \sqrt2$ on the same line, so the minus sign may simply have been lost in extraction; either way the final answer $16$ is unaffected, because $8$ times any of these angles is a multiple of $2\pi$. The course's formula $\varphi = \tan^{-1}(b/a)$ for the sinusoidal identity is correct only for $a > 0$, so we use the quadrant-aware version. Practice Problems 6 and 7 and their solutions, the *Complex Powers*, *Complex Exponentials* and *Amplitude-Phase Form* quizzes, the Complex Arithmetic Examples note and the Final Exam question were located in the corpus but not read in detail; their topics are covered here from the primary notes and lecture.
