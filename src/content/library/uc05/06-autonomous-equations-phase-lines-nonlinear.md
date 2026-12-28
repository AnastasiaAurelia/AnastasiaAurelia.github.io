## 6.1 Predicting the future without a formula

A fisheries manager has a lake with a few hundred fish and a fixed number of fish she may take each year. She does not need to know the number of fish in the lake on 3 March 2041. She needs to know three things: whether the population will survive, roughly where it will settle, and how much of a mistake in her estimates the lake can absorb before the stock collapses. A formula for the population at every instant would answer these questions, but only after a lot of algebra, and for most realistic models no usable formula exists. What she needs is a way to read the *behaviour* of the solutions straight off the equation.

For one important family of equations this is possible, and it is easy. Those are the equations in which the rate of change depends only on the *current state* and not on the clock:

$$
x' = f(x), \qquad x' = \frac{dx}{dt}.
$$

Here $t$ is time, $x(t)$ is the quantity being tracked (a population, a temperature, a balance in a bank account) and $f$ is a given function. Such an equation is called **autonomous**, from the Greek for "self-governing": nothing outside the system, such as the calendar, enters its law of change. This chapter, based on Sessions 10 and 11 of MIT 18.03SC (Unit I, "First Order Autonomous Differential Equations" and "Linear vs. Nonlinear"), shows how to draw the complete qualitative picture of every solution of such an equation using only the *sign* of $f$.

The same Sessions then ask a question that looks like a change of subject but is not. In Chapters 3 and 5 you learned a complete method for the *linear* equation $x' + p(t)x = q(t)$. The logistic equation of this chapter is *nonlinear*, and the method does not apply. Why do mathematicians divide equations into linear and nonlinear at all? Section 6.10 answers by comparing the two kinds of equation side by side: what you can say about solutions of each, which formulas survive, and what breaks.

Notation. The course texts name the unknown $y$ in this part (population $y(t)$) and the Unit exam names it $x$. The letter does not matter, and we use $x$ for general statements and $y$ for populations, as the course does. A dot or a prime both mean $d/dt$. Throughout, $f$ is assumed to have a continuous derivative, so that the existence and uniqueness theorem of Chapter 2 (Theorem 2.2′) applies: through each point $(t_0, x_0)$ passes exactly one solution.

## 6.2 Autonomous equations and time translation

### Definition and examples

> **Definition: autonomous equation**
>
> A first order differential equation is *autonomous* if it can be written $x' = f(x)$, with the right-hand side a function of $x$ alone. If $t$ also appears explicitly, the equation is *non-autonomous*.

The three examples in the course's notes on the logistic model are all autonomous.

- Natural growth or decay with growth rate $k$: $y' = ky$. Here $f(y) = ky$.
- A bank account with an interest rate $I(y)$ that may depend on the balance but not on the date, and a constant deposit rate $q$: $y' = I(y)\,y + q$.
- A population with growth rate $k(y)$ depending on the current population: $y' = k(y)\,y$.

Not every equation you have met is autonomous. $x' = x + t$ is not, because $t$ appears on the right. $x' + 2x = 1$ is autonomous because the coefficient 2 and the input 1 are constants. In general the linear equation $x' + p(t)x = q(t)$ is autonomous exactly when $p$ and $q$ are constants (this is Problem Set 3, Part II, session 11). Be careful with equations where the clock hides inside a coefficient: $x' = \cos(t)\,x$ is not autonomous.

> **Warning: "constant input" is part of the definition**
>
> A forced equation such as $x' + 2x = \cos t$ is non-autonomous: the input $\cos t$ is a clock. The sinusoidal-input methods of Chapter 5 apply to it. This chapter's methods apply when the input is a constant.

### Why autonomous means "the rules do not change"

Imagine two experimenters who set up the same system, one on Monday and one on Thursday. If the law of change is $x' = f(x)$, then when each of them observes the same value of $x$, the system moves at the same rate, whatever the day. The direction field of Chapter 2 makes this visible: the slope $f(x)$ at a point $(t, x)$ is the same for every $t$, so the slope marks are identical along every horizontal line. This translates into a statement about solutions, which is the single most useful structural fact about autonomous equations.

> **Theorem 6.1 (time translation)**
>
> If $x(t)$ solves $x' = f(x)$ and $t_0$ is any constant, then the function $\tilde{x}(t) = x(t - t_0)$ is also a solution. Its graph is the graph of $x$ shifted to the right by $t_0$ (to the left if $t_0 < 0$).

**Proof.** Differentiate $\tilde{x}$ with the chain rule. The inner function $t - t_0$ has derivative 1, so $\tilde{x}'(t) = x'(t - t_0)$. Now $x$ is a solution at *every* time, in particular at time $t - t_0$, so $x'(t - t_0) = f\big(x(t - t_0)\big)$. The right-hand side is $f(\tilde{x}(t))$. Hence $\tilde{x}'(t) = f(\tilde{x}(t))$. ∎

The proof used one fact only: the right-hand side does not contain $t$. For a non-autonomous equation $x' = f(t, x)$ the same computation produces $f(t - t_0, \tilde{x}(t))$, which is not $f(t, \tilde{x}(t))$.

Check with a number. The equation $x' = 3x$ has the solution $x(t) = e^{3t}$. The shifted function $\tilde{x}(t) = e^{3(t-2)}$ has derivative $3e^{3(t-2)} = 3\tilde{x}$, as it should. Note also that $e^{3(t-2)} = e^{-6}\,e^{3t}$: shifting an exponential to the right is the same as multiplying it by a constant. That coincidence is special to the exponential, and we will see in Section 6.7 that it fails for the logistic curves.

### Autonomous equations are separable

An autonomous equation is also a separable equation of Chapter 1 with $g(x) = f(x)$ and no $t$-factor: $dx/f(x) = dt$. So in principle you can always integrate once to get $t$ as a function of $x$. The course points out this tie and also the price: the integral $\int dx/f(x)$ can be hard to compute, and even when it can, solving the result for $x$ can be impossible. The aim of this chapter is a faster route to *qualitative* information. The tie to Chapter 1 has one more consequence that we use at once: the constant solutions found in the next section are exactly the "lost solutions" of the separation method (the places where $f(x) = 0$, where dividing by $f$ was illegal).

## 6.3 Critical points and equilibrium solutions

### The problem: where does nothing happen?

To understand where solutions go, first find the places where they stay still. A population at which births exactly balance deaths does not change. The course's phrase is that a system at equilibrium is unchanging.

> **Definition: critical point, equilibrium solution**
>
> A number $x_0$ with $f(x_0) = 0$ is a *critical point* of $x' = f(x)$. The constant function $x(t) = x_0$ is then a solution, called an *equilibrium solution*.

Why are the two statements equivalent? A constant function has derivative 0, so substituting $x(t) = x_0$ into $x' = f(x)$ gives $0 = f(x_0)$. Conversely if $f(x_0) = 0$ then the constant function satisfies the equation. The course summarises: "$f(x_0) = 0$", "$x(t) = x_0$ is an equilibrium solution" and "$x = x_0$ is a critical point" all say the same thing. Critical points are therefore found by solving an *algebraic* equation, $f(x) = 0$. No differential equation is solved at this stage.

In the $(t, x)$ plane an equilibrium solution is a horizontal line. It is also a *nullcline* of the direction field (the curve where the slope is zero, Chapter 2), and for autonomous equations the nullclines are exactly the equilibrium solutions.

> **Worked example 6.1: finding the critical points**
>
> Find all critical points of (a) $x' = x^3 - 4x$, (b) $x' = x^2 + 1$, (c) $x' = (x+1)(x-2)(x-4)$.
>
> (a) Factor: $x^3 - 4x = x(x^2 - 4) = x(x-2)(x+2)$. Critical points: $x = -2, 0, 2$.
>
> (b) $x^2 + 1 \geq 1$ for every real $x$, so there is no critical point. No equilibrium solution exists and every solution is strictly increasing. (We shall see in Section 6.10 that these solutions cannot live for all time.)
>
> (c) $f$ is already factored. Critical points: $x = -1, 2, 4$.
>
> Check (c) at one point: $f(2) = 3\cdot 0 \cdot (-2) = 0$. ✓

Notice what the example already tells you about the *number* of equilibria: a nonlinear $f$ can have several, none, or infinitely many (think of $\sin x$). We will see in Section 6.10 that a linear autonomous equation $x' + px = q$ with $p \neq 0$ has exactly one.

### An autonomous case where a formula is easy: constant growth and the bank account

The simplest equation of all, $y' = ky$ of Chapter 1, has the single critical point $y = 0$ when $k \neq 0$. The bank account $y' = I\,y + q$ with constant rate $I \neq 0$ has the critical point $y_0 = -q/I$: the balance at which interest exactly cancels the deposit. We shall use the equation $x' = ax + 1$ again in Section 6.8 to show how the picture depends on a parameter $a$.

## 6.4 The phase line

### The idea

The direction field of an autonomous equation is the same in every vertical strip, so drawing the whole field wastes effort. One vertical line carries all the information. That is the *phase line*, which the course introduces with a two-step recipe.

> **Key idea: constructing a phase line**
>
> 1. Draw the $x$-axis as a vertical line and mark the critical points, where $f(x) = 0$.
> 2. In each interval between critical points, draw an arrow pointing up if $f(x) > 0$ and down if $f(x) < 0$.

The reason it works is the meaning of the sign of $f$. A solution at height $x$ has speed $x' = f(x)$. If $f(x) > 0$ the solution is moving up, if $f(x) < 0$ it is moving down. A solution can only change from moving up to moving down by passing through a point where $f$ changes sign, and by continuity of $f$ that happens only at zeros of $f$. So between two consecutive critical points the sign of $f$ is constant, and one test point settles it. The phase line is the "road map" for the quantity $x$, with the critical points as villages and the arrows as one-way signs.

An analogy: think of $x$ as the position of a car on a straight road and $f(x)$ as the reading of a speedometer that depends only on *where* the car is. The phase line says, for each position, which way the car is moving and where it parks; it also shows that the car never reverses (we prove this in 6.5). The analogy breaks in one respect: a real car can change its mind about speed; a solution of $x' = f(x)$ cannot, because its velocity is entirely decided by its position.

### Worked example: a cubic with three critical points

> **Worked example 6.2: phase line of $x' = (x+1)(x-2)(x-4)$**
>
> Step 1. Critical points: $-1$, $2$, $4$ (Worked example 6.1c). They cut the $x$-axis into four intervals.
>
> Step 2. Test one point in each interval. Expand $f(x) = x^3 - 5x^2 + 2x + 8$ if you like, but it is easier to count signs of the three factors.
>
> - $x = -2$: $f(-2) = (-1)(-4)(-6) = -24 < 0$. Arrow down.
> - $x = 0$: $f(0) = (1)(-2)(-4) = 8 > 0$. Arrow up.
> - $x = 3$: $f(3) = (4)(1)(-1) = -4 < 0$. Arrow down.
> - $x = 5$: $f(5) = (6)(3)(1) = 18 > 0$. Arrow up.
>
> Step 3. Read the arrows. Near $x = -1$ the arrow below points down (away) and the arrow above points up (away): solutions move *away* from $-1$. Near $x = 2$ the arrow below points up and the arrow above points down: solutions move *toward* 2. Near $x = 4$ the arrow below points down and the arrow above points up: *away* from 4.
>
> So $-1$ and $4$ are unstable and $2$ is stable. For example, a solution that starts at $x(0) = 3$ falls toward $2$ and never goes below it, while one that starts at $x(0) = 4.01$ rises away from $4$ and never returns.

The figure collects all this information for the same equation. Left: the graph of $f$ with its three zeros and the sign of $f$ marked on each interval. Middle: the phase line made from it. Right: solution curves in the $(t, x)$ plane. Look at how the arrows in the middle panel match the direction in which the curves on the right move, and at the horizontal lines where the curves cannot enter.

<!-- visual:f6-1 -->

### Stability

The language of the phase line turns the pictures into definitions. The course gives them for the logistic model and the phase line notes.

> **Definition: stable, unstable, semistable**
>
> Let $x_0$ be an *isolated* critical point of $x' = f(x)$: some open interval around $x_0$ contains no other critical point. (This holds automatically when $f$ has only finitely many zeros, the case in every example of this chapter.)
>
> - $x_0$ is **stable** if all solutions that start near $x_0$ tend to $x_0$ as $t \to \infty$ (in the phase line the arrows on both sides point toward $x_0$).
> - $x_0$ is **unstable** if all solutions that start near $x_0$ (other than $x_0$ itself) move away from it (arrows on both sides point away).
> - $x_0$ is **semistable** if solutions on one side approach it and solutions on the other side move away (one arrow toward, one away).

"Near" means: for starting values in some small open interval around $x_0$. The course colours stable equilibria green, unstable red and semistable cyan in the Phase Lines applet, and we adopt the same colours (series c1 for stable, c2 for unstable, c3 for semistable in the figures). In the three-way classification, the logistic equation $y' = k_0(1 - y/M)y$ has the stable equilibrium $y = M$ and the unstable equilibrium $y = 0$; the equation $y' = y^2$ has one semistable critical point at 0; and $y' = 3y$ has the single unstable critical point $0$.

Why are there exactly three possibilities? Because $x_0$ is isolated, $f$ has no zero on a short interval on each side of $x_0$, so by the intermediate value theorem the sign of $f$ is constant on each of these intervals. Each side has two choices, up or down. The four combinations (down, up), (up, down), (up, up), (down, down), read with the arrows as seen from below and above, give: arrows pointing away from $x_0$ on both sides (unstable), toward on both sides (stable), and "through" (both up or both down), which is semistable.

> **Worked example 6.3: three equations, three types**
>
> Classify the critical point $x = 1$ of $x' = -(x-1)^2$, and the critical point $x = 0$ of $x' = x^2$ and $x' = 3x$.
>
> (i) $f(x) = -(x-1)^2 \leq 0$ for all $x$, with equality only at 1. The arrow is down on both sides. A solution starting just below 1 moves away from it (down), one starting just above 1 moves down *toward* it. Semistable.
>
> (ii) $f(x) = x^2 \geq 0$, equality only at 0. The arrow is up on both sides. Starting below 0 you move up toward 0, starting above 0 you move away upward. Semistable.
>
> (iii) $f(x) = 3x$: negative for $x < 0$ and positive for $x > 0$. Arrows away on both sides. Unstable.

The course's Quiz "Stability" asks you to classify the rightmost critical point from a graph of $f$ with zeros at $-1$, $0$ and $1$ in which $f$ is positive to the right of $1$. The answer, unstable, is read straight from the sign of $f$ to the right of $1$ (positive, arrow up, away) and to its left (negative, arrow down, away). The fourth answer "can't tell" is wrong: the graph of $f$ is all the information you need. That is the point of the method.

### A faster test, and when it fails

Beyond the course (a standard calculus shortcut): at a stable critical point the sign of $f$ changes from positive to negative as $x$ increases, so the graph of $f$ crosses the axis going *down*; at an unstable one it crosses going up. A graph that crosses going down with a nonzero slope has $f'(x_0) < 0$. This suggests the test

$$
f'(x_0) < 0 \;\Rightarrow\; x_0 \text{ stable}, \qquad f'(x_0) > 0 \;\Rightarrow\; x_0 \text{ unstable}.
$$

To prove it, use the definition of the derivative and $f(x_0) = 0$: $f'(x_0) = \lim_{x \to x_0} \dfrac{f(x)}{x - x_0}$. If this limit is negative, the quotient $f(x)/(x - x_0)$ is negative for all $x \neq x_0$ close enough to $x_0$. So $f(x) > 0$ just to the left of $x_0$ (where $x - x_0 < 0$) and $f(x) < 0$ just to the right: the arrows point toward $x_0$. The case $f'(x_0) > 0$ is the same with the signs reversed. (In words: near $x_0$, $f(x) \approx f'(x_0)(x - x_0)$, the linear approximation from calculus.)

The test only works in one direction. A stable point need not have $f'(x_0) < 0$: the graph can cross the axis going down while being momentarily flat there, as the next paragraph shows.

If $f'(x_0) = 0$ the test says nothing. Three equations all have $f'(0) = 0$ at the critical point $0$ and three different behaviours: $x' = x^3$ is unstable, $x' = -x^3$ is stable and $x' = x^2$ is semistable. The sign of $f$ on both sides, that is, the phase line, always decides.

Check with numbers on Worked example 6.2: $f'(x) = 3x^2 - 10x + 2$, so $f'(-1) = 3 + 10 + 2 = 15 > 0$ (unstable), $f'(2) = 12 - 20 + 2 = -6 < 0$ (stable) and $f'(4) = 48 - 40 + 2 = 10 > 0$ (unstable). This agrees with the arrows.
## 6.5 What solutions can and cannot do

The phase line is a picture. What makes it trustworthy is a short list of theorems, all consequences of one fact: through every point of the $(t, x)$ plane there is exactly one solution (Theorem 2.2′, which needs $f$ and $f'$ continuous). We now use it four times.

### Solutions cannot cross equilibria

> **Theorem 6.2 (equilibria are barriers)**
>
> Let $a < b$ be consecutive critical points of $x' = f(x)$, or let $a$ or $b$ be $\mp\infty$. If a solution has $a < x(t_1) < b$ at one time $t_1$, then $a < x(t) < b$ at every time $t$ at which the solution exists.

**Proof.** Suppose not: at some time $t_2$, $x(t_2)$ is outside $(a, b)$. The function $x$ is continuous, so by the intermediate value theorem it equals $a$ or $b$ at some time $t_3$ between $t_1$ and $t_2$. Say $x(t_3) = a$. Then $x$ and the equilibrium solution $\tilde{x}(t) = a$ are both solutions of the same initial value problem with value $a$ at time $t_3$. By uniqueness they are the same function, so $x(t_1) = a$, contradicting $x(t_1) > a$. The argument for $b$ is identical. ∎

This is the course's remark that "the lines $y = 0$ and $y = M$ are solutions, so the other curves can't cross them". It confines each solution to one *strip* of the $(t, x)$ plane between two horizontal equilibrium lines. In Worked example 6.2 the strips are $x < -1$, $-1 < x < 2$, $2 < x < 4$ and $x > 4$.

### Solutions have no local maxima or minima

> **Theorem 6.3 (monotonicity)**
>
> A non-constant solution of $x' = f(x)$ is strictly monotone: either strictly increasing at all times or strictly decreasing at all times. In particular it has no local maximum or minimum (and it can never be periodic).

**Proof.** At a local extremum of a differentiable function the derivative is 0. Suppose a solution $x$ had $x'(t_0) = 0$ at some time. The equation then says $f(x(t_0)) = 0$, so $x_0 = x(t_0)$ is a critical point and the constant function $x_0$ is a solution through the same point $(t_0, x_0)$. By uniqueness $x$ is that constant solution. Therefore a non-constant solution has $x'(t) = f(x(t)) \neq 0$ at *every* $t$. Since $x'$ is continuous, the intermediate value theorem forbids it from changing sign without passing through 0. So $x'$ has one sign for all time. ∎

This answers the course quiz "Can solutions have a local maximum?". The careful phrasing in the course is "strict" local maximum: a constant function has local maxima in the weak sense (every point is a maximum, nothing is larger than its neighbours), but no value is *strictly* larger than nearby values. In plain words: a non-constant solution of an autonomous equation never turns around.

Check against the logistic curve $y = 1000/(1 + 9e^{-0.4t})$ of Section 6.7: it climbs from 100 to 1000 and never turns.

> **Worked example 6.4: a solution cannot return**
>
> A student claims that $x(t)$ solves the autonomous equation $x' = f(x)$ and satisfies $x(0) = 1$, $x(2) = 3$ and $x(4) = 1$. Is this possible?
>
> No. If $x(0) = x(4) = 1$ the function $x$ is not strictly monotone, because it goes from 1 up to 3 and back to 1. By Theorem 6.3 it would have to be constant, but $x(2) = 3 \neq 1$. (A direct reason: a solution that rises from 1 to 3 has a maximum somewhere in $(0, 4)$, and there $x' = 0$.)

### Where solutions end up

A solution that moves monotonically and stays bounded has nowhere to go but a limit. The next theorem says which limits are possible.

> **Theorem 6.4 (long-term behaviour)**
>
> Suppose $x(t)$ is a solution of $x' = f(x)$ defined for all $t \geq 0$ and bounded. Then $x(t)$ tends to a limit $L$ as $t \to \infty$, and $L$ is a critical point of $f$. The same holds as $t \to -\infty$ for a solution defined for all $t \leq 0$ and bounded.

**Proof.** By Theorem 6.3 the solution is monotone. A bounded monotone function has a limit, call it $L$. Suppose $f(L) \neq 0$, say $f(L) > 0$. Since $f$ is continuous and $x(t) \to L$, we have $x'(t) = f(x(t)) \to f(L)$, so for all large $t$ we have $x'(t) > f(L)/2$. Then $x(t)$ grows at least like $(f(L)/2)\,t$ and is unbounded, contradicting the limit $L$. The case $f(L) < 0$ is the same with signs reversed. So $f(L) = 0$. ∎

To use Theorem 6.4 we must know that the solution exists for all $t \geq 0$. Theorem 2.2′ only promises a solution on *some* interval, so we need one more fact.

> **Fact (continuation; standard, beyond the course)**
>
> Take a solution of $x' = f(x)$ on its longest interval of existence. If the interval ends at a finite time $T$, then the solution is unbounded as $t \to T$. Equivalently: a solution whose values stay in a bounded interval for all $t \geq t_1$ at which it exists is defined for *all* $t \geq t_1$. The same holds backward in time.

*Why it is true (sketch).* Suppose the values stay in a bounded interval but the solution exists only up to a finite time $T$. The solution is monotone (Theorem 6.3) and bounded, so $x(t)$ has a limit $x^\ast$ as $t \to T$. Theorem 2.2′ gives a solution through $(T, x^\ast)$, and joining it on at $T$ extends $x$ beyond $T$ (both pieces have slope $f(x^\ast)$ at $T$, so the joined function is differentiable there). That contradicts "longest interval". ∎

Combined with the phase line, Theorem 6.4 says: a solution in a strip between two critical points tends, as $t \to \infty$, to the critical point at the end of the arrow. The strip is bounded, so the solution is bounded (Theorem 6.2), so by the Fact it exists for all $t \geq 0$, and Theorem 6.4 applies; its limit must be a critical point, and the only one it can approach is the one at the end of the arrow. If the arrow points toward a critical point, the solution tends to it. That is why the phase line tells you "what happens to the integral curves in the long run, as $t$ goes to infinity", in the course's phrase.

Strips that extend to infinity are different. In $x' = x^2$ with $x(0) = 1$ the solution is $1/(1-t)$, which tends to infinity at $t = 1$, in *finite* time. We study this phenomenon in Section 6.10. The phase line only says "up" there, which means the solution goes to $+\infty$ either as $t \to \infty$ or at a finite time. Which of the two happens needs more information (the size of $f$ for large $x$).

### Basic solution types

Combine the pieces. An equilibrium solution is a horizontal line; a solution in a strip is monotone and cannot leave the strip. Two solutions in the same strip then look the same up to a horizontal shift.

> **Theorem 6.5 (basic types)**
>
> Suppose $x' = f(x)$ has $n$ critical points. Then every solution is a time-translate of exactly one of $n + (n + 1) = 2n + 1$ *basic solutions*: the $n$ equilibrium solutions, and one solution in each of the $n + 1$ strips (the intervals between consecutive critical points, including the two unbounded ones).

**Proof.** Consider a non-constant solution $x$ (taken on its longest interval of existence) with values in a strip $(a, b)$. In the strip $f$ has a fixed sign, say positive, so $x$ is strictly increasing. *Its values fill the whole strip.* Let $\beta$ be the least upper bound of its values; then $\beta \leq b$. Suppose $\beta < b$, so that $\beta$ is finite and not a critical point (there is none inside the strip). Then, for times after any fixed $t_1$, $x$ lies between $x(t_1)$ and $\beta$, so it is bounded; by the continuation Fact it exists for all later times, and Theorem 6.4 says its limit, which is $\beta$, is a critical point. That is a contradiction, so $\beta = b$. The same argument backward in time shows that the greatest lower bound of the values is $a$. Because $x$ is continuous, it takes every value in $(a, b)$.

Now let $x_1$ and $x_2$ be two non-constant solutions in the same strip, and pick any $c$ in the strip. Each takes the value $c$ exactly once (it is strictly monotone), at times $t_1$ and $t_2$. The function $\tilde{x}(t) = x_2(t + t_2 - t_1)$ is a solution (Theorem 6.1) and equals $c$ at time $t_1$, just as $x_1$ does. By uniqueness $\tilde{x} = x_1$, so $x_1$ is a time-translate of $x_2$. If the solutions were decreasing the argument is the same. ∎

The count is the one in the course's Unit 1 exam, Question 2: for $x' = x(x-1)(x+2)$ the exam asks for one solution of each basic type, and the answer sheet counts seven: three equilibria and four others. That is $2n+1$ with $n = 3$. For the equation $y' = 3y$ of the course notes there are three types, the growing exponential $e^{3t}$, the zero solution and the falling $-e^{3t}$. Every solution is a horizontal translate of one of them, which in this case coincides with multiplication by a positive constant.

> **Worked example 6.5: the seven basic types of $x' = (x+1)(x-2)(x-4)$**
>
> The critical points are $-1, 2, 4$, so $n = 3$ and there are $2n + 1 = 7$ types. From the phase line of Worked example 6.2:
>
> 1. $x \equiv -1$ (equilibrium, unstable).
> 2. $x \equiv 2$ (equilibrium, stable).
> 3. $x \equiv 4$ (equilibrium, unstable).
> 4. A solution in $x < -1$: decreasing, going to $-\infty$ (in finite or infinite time) in the future, and approaching $-1$ as $t \to -\infty$.
> 5. A solution in $-1 < x < 2$: increasing, leaving $-1$ in the past and approaching $2$ in the future.
> 6. A solution in $2 < x < 4$: decreasing, leaving $4$ in the past and approaching $2$ in the future.
> 7. A solution in $x > 4$: increasing, leaving $4$ in the past and going to $+\infty$ (in finite or infinite time) in the future.
>
> Type 5 is the picture of a population climbing from an unstable level to a stable one. Every solution you could draw, for any initial value other than $-1, 2, 4$, is a shifted copy of one of types 4 to 7.

The figure of the next section shows the logistic case, where the same ideas produce the famous S-curves and make the time-translation concrete.

## 6.6 Concavity and inflection points

The phase line tells you whether a solution rises or falls. How *fast* it does so, and how its graph bends, takes one more differentiation. Suppose $x(t)$ is a solution. Since $x' = f(x(t))$, the chain rule gives

$$
x'' = \frac{d}{dt} f\big(x(t)\big) = f'(x)\,x' = f'(x)\,f(x).
$$

This is the course's formula $d^2y/dt^2 = f'(y)\,dy/dt$ from the quiz "Inflection points". It expresses the curvature of the graph in terms of $x$ alone.

An *inflection point* of the graph is a point where the concavity changes, which requires $x''$ to be zero and to change sign. By the formula, $x'' = 0$ happens when $f'(x) = 0$ or $x' = f(x) = 0$. The second possibility occurs only on equilibrium solutions, which are straight lines with no inflection points. So the course's answer, "when $f'(y) = 0$", is the right one for non-constant solutions, with one proviso: $f'$ must actually change the sign of the product $f f'$. The product $x'' = f(x)f'(x)$ has the sign of $f'$ where $f > 0$ and the opposite sign where $f < 0$.

> **Key idea: the shape of a solution**
>
> For a non-constant solution of $x' = f(x)$:
>
> - It is concave up where $f(x)f'(x) > 0$ and concave down where $f(x)f'(x) < 0$.
> - Inflection points occur at those levels $x^\ast$ strictly inside a strip where $f'(x^\ast) = 0$ and $f'$ changes sign.
> - All solutions in the same strip have their inflection points at the *same height*, and nowhere else.

Intuition: $f'(x)$ measures how the speed changes as the solution moves up or down. The inflection happens where the speed is momentarily at its largest or smallest value among nearby levels: where the graph of $f$ has a local maximum or minimum.

> **Worked example 6.6: bends of $x' = (x+1)(x-2)(x-4)$**
>
> Here $f(x) = x^3 - 5x^2 + 2x + 8$ and $f'(x) = 3x^2 - 10x + 2$. The zeros of $f'$ are $x = \frac{10 \pm \sqrt{100 - 24}}{6} = \frac{5 \pm \sqrt{19}}{3}$, that is, approximately $0.2137$ and $3.1196$.
>
> Since $-1 < 0.2137 < 2$ and $2 < 3.1196 < 4$, each of the two middle strips contains exactly one inflection level.
>
> Strip $-1 < x < 2$ (where $f > 0$): $f' > 0$ for $x < 0.2137$, so $x'' > 0$ and solutions are concave up; for $0.2137 < x < 2$ we have $f' < 0$, so $x'' < 0$ and solutions are concave down. A rising solution therefore speeds up until it reaches height $0.2137$, then slows as it approaches 2, the typical S-shape.
>
> Strip $2 < x < 4$ (where $f < 0$): for $3.1196 < x < 4$ we have $f' > 0$ and $f < 0$, so $x'' < 0$ (concave down); for $2 < x < 3.1196$ we have $f' < 0$ and $f < 0$, so $x'' > 0$ (concave up). A falling solution from near 4 first speeds its descent, then flattens out as it approaches 2.
>
> The unbounded strips have no inflection: $f'(x) = 3x^2 - 10x + 2 > 0$ for $x > 3.1196$ and for $x < 0.2137$, so in $x > 4$ we have $x'' = f f' > 0$ (concave up) and in $x < -1$ we have $f < 0$, $f' > 0$ and $x'' < 0$ (concave down).
>
> Check at a point: at $x = 1$, $f(1) = 1 - 5 + 2 + 8 = 6$ and $f'(1) = 3 - 10 + 2 = -5$, so $x'' = -30 < 0$: concave down at height 1, as stated.

## 6.7 The logistic model

### The problem: unlimited growth is not realistic

The equation $y' = ky$ gives exponential growth $y = y_0 e^{kt}$. For a population with $k = 0.4$ per year starting at $y_0 = 100$ this predicts $100\,e^{4} \approx 5460$ after ten years and about $6.6$ billion after forty-five. No lake or island can supply the food. A better model keeps the idea "growth rate times population" but lets the growth rate fall as the population rises.

### Building the model

Following the course (Example 3 in the notes), write $y' = k(y)\,y$ where $k(y)$ is the per-individual growth rate when the population is $y$. Make three assumptions: when $y$ is small the growth rate is close to a constant $k_0$; there is a maximal sustainable population $M$ at which the growth rate has dropped to zero; and above $M$ the rate is negative. The simplest function with these properties is the straight line through $(0, k_0)$ and $(M, 0)$:

$$
k(y) = k_0\left(1 - \frac{y}{M}\right).
$$

Check: $k(0) = k_0$, $k(M) = 0$, and $k(y) < 0$ for $y > M$. Substituting gives the **logistic equation**

$$
y' = k_0\left(1 - \frac{y}{M}\right) y = f(y).
$$

Symbols: $k_0 > 0$ is the *natural growth rate* (per unit of time), $M > 0$ the maximal sustainable population, called the **carrying capacity**. The right-hand side is nonlinear (a quadratic in $y$) but autonomous. The course's notes remark that autonomous equations are always separable, and then take the qualitative route first.

### Qualitative analysis

The graph of $f(y) = k_0 y - (k_0/M) y^2$ is a downward-opening parabola with zeros at $y = 0$ and $y = M$. This gives the critical points $0$ and $M$ and the signs

- $y < 0$: $f < 0$, arrow down.
- $0 < y < M$: $f > 0$, arrow up.
- $y > M$: $f < 0$, arrow down.

The arrows leave $0$ and converge on $M$, so $0$ is unstable and $M$ is stable. Reading off the picture, as the course does:

1. A solution starting a little above 0 climbs, cannot cross $M$ (Theorem 6.2), and so tends to $M$: a *logistic curve* or *S-curve*.
2. A solution starting above $M$ declines toward $M$: overpopulation is corrected by the environment.
3. Solutions below $0$ (meaningless for a population, but mathematically present) decrease without bound.
4. All the solutions starting in $(0, M)$ are time-translates of one another (Theorem 6.5), and similarly in $(M, \infty)$.

The maximum rate of growth occurs where $f$ is largest, at the vertex of the parabola, $y = M/2$ with $f(M/2) = k_0 M/4$. By Section 6.6 this is also the inflection level: $f'(y) = k_0(1 - 2y/M) = 0$ at $y = M/2$. A logistic curve is concave up below half the carrying capacity and concave down above it.

### An explicit formula

The qualitative picture needs no integration. For completeness we also solve the equation, using separation of variables (Chapter 1) and partial fractions from calculus. Write $f(y) = k_0 y(M - y)/M$. Then $\dfrac{M\,dy}{y(M-y)} = k_0\,dt$ and the partial fractions identity $\dfrac{M}{y(M-y)} = \dfrac{1}{y} + \dfrac{1}{M - y}$ (check: $\frac{(M - y) + y}{y(M-y)} = \frac{M}{y(M-y)}$) turns the left side into something integrable:

$$
\ln|y| - \ln|M - y| = k_0 t + c_1 .
$$

Exponentiate and absorb the constants: $\dfrac{y}{M-y} = A e^{k_0 t}$, where $A$ is a constant of either sign. Solve for $y$: $y = (M - y)Ae^{k_0 t}$, so $y(1 + Ae^{k_0 t}) = MAe^{k_0 t}$ and

$$
y(t) = \frac{M}{1 + C\,e^{-k_0 t}}, \qquad C = \frac{1}{A}.
$$

The constant is fixed by the starting value: $y(0) = M/(1 + C)$ gives $C = (M - y_0)/y_0$. We verify the formula directly rather than trusting the algebra. Put $u = Ce^{-k_0 t}$, so $u' = -k_0 u$. Then $y = M(1+u)^{-1}$ has $y' = -M(1+u)^{-2}u' = k_0 M u/(1+u)^2$, while $k_0 (1 - y/M) y = k_0\,\dfrac{u}{1+u}\cdot\dfrac{M}{1+u}$, because $1 - \frac{1}{1+u} = \frac{u}{1+u}$. They agree. ✓ The two constant solutions $y = 0$ and $y = M$ are the "lost solutions" ($A = 0$ and $A = \infty$).

Where do the time-translation and the strips show up in the formula? If $C > 0$ write $C = e^{k_0 t_0}$, so $y = M/(1 + e^{-k_0(t - t_0)})$: every curve with $0 < y_0 < M$ is the single curve $M/(1 + e^{-k_0 t})$ shifted right by $t_0 = \ln C/k_0$, and $y = M/2$ at $t = t_0$. For $-1 < C < 0$ (starting value above $M$) the formula is $M/(1 - |C|e^{-k_0 t})$, which is above $M$ and decreasing. Notice that time-translation here is *not* the same as multiplying by a constant (unlike the exponential): the logistic curves have the same shape and differ only by a horizontal shift.

> **Worked example 6.7: a logistic population in numbers**
>
> A population has $k_0 = 0.4$ per year and carrying capacity $M = 1000$, with $y(0) = 100$.
>
> Constant $C = (1000 - 100)/100 = 9$, so $y(t) = \dfrac{1000}{1 + 9e^{-0.4t}}$.
>
> Values: $y(5) = 1000/(1 + 9e^{-2}) = 450.85$; $y(10) = 1000/(1 + 9e^{-4}) = 858.49$; $y(15) = 978.18$. The population never reaches 1000 but gets within 2.2% of it after fifteen years.
>
> Half the carrying capacity: $9e^{-0.4t} = 1$ gives $t = \ln 9/0.4 = 5.493$ years. At that moment the growth rate is the maximum, $k_0 M/4 = 100$ individuals per year. At the starting value the growth rate is only $f(100) = 0.4 \cdot 100 \cdot 0.9 = 36$ per year.
>
> Starting above capacity: $y(0) = 1500$ gives $C = -500/1500 = -1/3$ and $y(5) = 1000/(1 - e^{-2}/3) = 1047.24$, falling toward 1000.
>
> Translation check: from $y(0) = 50$ ($C = 19$) the population reaches 100 after $\ln(19/9)/0.4 = 1.868$ years. So the solution that starts at 50 is the solution that starts at 100 shifted right by $1.868$ years.

The figure shows five solutions of this equation together with the phase line. Note how the two curves started below capacity are identical in shape and differ only by a horizontal shift, how all the curves flatten onto the line $y = 1000$ and cannot cross it, and where the inflection at height 500 sits.

<!-- visual:f6-2 -->

### Applications and limits of the logistic model

The logistic equation is the standard first model of a population in a limited environment. It is also, with changes of names, a model of the spread of a rumour or an innovation through a fixed pool of people. Its assumptions are the weak points: the growth rate is a straight line in $y$, there is no delay between crowding and its effect, and the environment is constant. Real populations can overshoot and oscillate, which a one-variable autonomous equation can never do (Theorem 6.3).
## 6.8 Harvesting, and how the picture depends on a parameter

### The problem: how much can be taken?

A fish farm, a game preserve and a pest-control service all remove individuals from a population at a fixed rate. The question is the same for all of them: is there a removal rate the population can survive, and how close to the limit is it safe to go? The course treats this in the lecture (salmon in a factory farm), in the Unit 1 exam (rats at MIT), in Problem Set 3 (oryx in a Kenyan preserve) and in the Phase Lines applet.

### The model

Take the logistic equation and subtract a constant harvest rate $h > 0$ (individuals per unit time):

$$
y' = k_0\left(1 - \frac{y}{M}\right)y - h .
$$

The lecture stresses that the harvest is a constant *amount* per unit of time (a cannery with fixed capacity), "not $h$ times $y$". If instead a fixed *fraction* of the population were removed, the term would be $-hy$ and the equation $y' = (k_0 - h)y - (k_0/M)y^2$ would still be logistic (for $h < k_0$), with the smaller growth rate $k_0 - h$ and the smaller carrying capacity $M(1 - h/k_0)$, a much less interesting case (Exercise 9).

### Draw the picture instead of the quadratic formula

The critical points solve $k_0 y(1 - y/M) = h$. You can use the quadratic formula (we do below), but the lecture's advice is better: *draw the graph*. The graph of $f_h(y) = k_0 y (1 - y/M) - h$ is the logistic parabola lowered by $h$. For $h = 0$ it crosses the axis at $0$ and $M$. As $h$ grows, the parabola sinks, the two crossings move toward each other, and when $h$ equals the height of the vertex they merge. The vertex is at $y = M/2$ with height $k_0 M/4$. Call that height

$$
h_m = \frac{k_0 M}{4},
$$

the **maximal sustainable harvest rate** (the lecture computes it, in its own notation $y' = ay - by^2 - h$, as the vertex height $a^2/(4b)$). Compare: in the lecture's notation $k_0 = a$ and $k_0/M = b$, so $k_0 M/4 = a \cdot (a/b)/4 = a^2/(4b)$. ✓

Three cases follow.

- $h < h_m$: two critical points $y_1 < y_2$ symmetric about $M/2$. By the sign picture, $f_h < 0$ below $y_1$, $> 0$ between, $< 0$ above $y_2$. So $y_2$ is stable and $y_1$ is unstable. Solutions starting above $y_1$ settle at $y_2$; solutions starting below $y_1$ decrease, and the population crashes.
- $h = h_m$: one critical point $M/2$, semistable. Above it solutions fall to $M/2$; below it they fall away.
- $h > h_m$: no critical point and $f_h < 0$ everywhere. Every solution decreases, whatever the starting population.

Solving $f_h(y) = 0$, that is $y^2 - My + hM/k_0 = 0$, gives

$$
y = \frac{M}{2} \pm \sqrt{\frac{M^2}{4} - \frac{hM}{k_0}} .
$$

The discriminant is zero exactly when $h = k_0 M/4 = h_m$. ✓

> **Worked example 6.8: a fish farm**
>
> A farm has $k_0 = 0.8$ per year and carrying capacity $M = 500$ fish. Without harvesting, $y' = 0.8(1 - y/500)y$.
>
> Maximal sustainable harvest: $h_m = 0.8 \cdot 500/4 = 100$ per year.
>
> The farm plans $h = 75$ per year. The critical points solve $0.8y - 0.0016y^2 - 75 = 0$. Multiplying by $-1/0.0016$: $y^2 - 500y + 46875 = 0$, discriminant $250000 - 187500 = 62500 = 250^2$, so $y = (500 \pm 250)/2 = 125$ and $375$.
>
> - $f(y) < 0$ for $y < 125$, $> 0$ for $125 < y < 375$ and $< 0$ for $y > 375$.
> - $375$ is stable: the long-run population with this harvest. It is lower than the unharvested level 500.
> - $125$ is unstable: the *point of no return*. A population that dips below 125, from whatever cause, never recovers. The safety buffer is the distance $375 - 125 = 250$.
>
> There are $2n + 1 = 5$ basic solution types ($n = 2$ critical points): the two equilibria, and one solution in each of the strips $y < 125$, $125 < y < 375$ and $y > 375$.
>
> The solutions below 125 reach 0 in finite time. Indeed $f(100) = 80 - 16 - 75 = -11$, and $f$ is increasing on $0 \leq y \leq 250$ (the vertex is at 250), so $f(y) \leq -11$ for $0 \leq y \leq 100$. A solution at height 100 therefore reaches 0 within $100/11 \approx 9.1$ years, at a slope of at most $-11$. (Contrast the unharvested model, in which every positive population tends to the carrying capacity 500 and never comes near 0; here the farm is emptied.)
>
> Check: $f(125) = 100 - 25 - 75 = 0$ ✓, $f(375) = 300 - 225 - 75 = 0$ ✓.

The same argument runs in the Unit 1 exam's rat problem (growth factor $e$ per year gives $k = 1$, maximal population $R$, kill rate $a$, aim at $0.75R$): equilibrium at $y_0 = \tfrac34 R$ requires $a = k(1 - y_0/R)y_0 = \tfrac{3}{16}kR$. See Exercise 9 for the same pattern with other numbers. The second critical point is $R - y_0 = \tfrac14 R$, an unstable level which the rat population must stay above.

### The parameter and the bifurcation diagram

Changing $h$ gives a different phase line for each value. The way these phase lines fit together is a picture in its own right. The course's rescaled version is $y' = (1 - y)y - a$, i.e. $k_0 = M = 1$ and $a$ the harvest. Its critical points are $y = \tfrac12 \pm \sqrt{\tfrac14 - a}$ for $a \leq \tfrac14$.

> **Worked example 6.9: the family $y' = (1-y)y - a$**
>
> - $a < \tfrac14$: two critical points. For $a = 0.21$: $\sqrt{0.25 - 0.21} = 0.2$, so the critical points are $0.3$ and $0.7$. The upper one is stable, the lower unstable; the distance between them is $2\sqrt{\tfrac14 - a} = 0.4$.
> - $a = \tfrac14$: one critical point $y = \tfrac12$, semistable.
> - $a > \tfrac14$: none; every solution decreases. For $a = 0.3$ the largest value of $f$ is $f(\tfrac12) = \tfrac14 - 0.3 = -0.05 < 0$.
>
> The critical points, as a set of points $(a, y)$, lie on the curve $y - y^2 - a = 0$, that is $a = y - y^2$, a parabola lying on its side. The course asks for exactly this equation: "the green and red curve in the bifurcation diagram".

The picture is called a **bifurcation diagram**: the parameter $a$ runs along the horizontal axis and the critical points are plotted vertically. The upper branch $y > \tfrac12$ is stable (green), the lower branch $y < \tfrac12$ is unstable (red), and they meet at $(a, y) = (\tfrac14, \tfrac12)$, where the critical point is semistable and, as $a$ increases past $\tfrac14$, vanishes. The value $a = \tfrac14$ is a **bifurcation value**: the *qualitative* picture changes there, though $f$ depends continuously on $a$. Follow a vertical line through the diagram: it cuts the curve twice, once or not at all, and it shows you the phase line for that $a$.

<!-- visual:f6-3 -->

Why does the stable branch lie above the unstable one? For $f(y) = y - y^2 - a$ we have $f'(y) = 1 - 2y$, which is negative for $y > \tfrac12$ (stable) and positive for $y < \tfrac12$ (unstable). Check at $a = 0.21$: $f'(0.7) = -0.4 < 0$ and $f'(0.3) = 0.4 > 0$ ✓.

> **Worked example 6.10: a one-parameter family with a different bifurcation**
>
> The video problem of Session 10 studies $x' = ax + 1$, a population with net growth rate $a$ per individual and a constant immigration rate 1.
>
> If $a \neq 0$: the only critical point is $x = -1/a$ (from $ax + 1 = 0$).
>
> - $a > 0$: $f$ is increasing, $f > 0$ to the right of $-1/a$. Arrows away on both sides: unstable. Solutions: $x = -1/a + ce^{at}$ grow exponentially. For $a = 1$ the critical point is $-1$.
> - $a < 0$: $f$ is decreasing, arrows toward $-1/a$: stable. For $a = -1$ the critical point is $1$, and every solution tends to it: $x = 1 + ce^{-t}$.
> - $a = 0$: $x' = 1$, no critical point, every solution is $x = t + c$.
>
> Check the formula: $x = -1/a + ce^{at}$ has $x' = ace^{at}$ and $ax + 1 = -1 + ace^{at} + 1 = ace^{at}$ ✓.
>
> Two points. First, the three regimes $a < 0$, $a = 0$, $a > 0$ differ qualitatively; $a = 0$ is again a bifurcation value, but here the critical point runs off to infinity instead of colliding with another. Second, the equation is *linear* and has exactly one critical point whenever $a \neq 0$. Section 6.10 proves the general fact: a linear autonomous equation $x' + px = q$ with $p \neq 0$ has exactly one critical point.

The phrase "dependence of the phase line on a parameter" is the point of the Mathlet exercise below: for every $a$ you get a different equation, with its own direction field, critical points and phase line, yet all of them are described at once by one diagram.

## 6.9 Explore: the phase line laboratory

Section 6.8's results are easiest to believe once you have seen the parabola sink and the critical points collide. The interactive below reproduces the course's Phase Lines applet (Session 10): pick an equation, move the parameter, and watch four views stay consistent: the graph of $f$, the phase line, the direction field with solution curves, and (optionally) the bifurcation diagram.

<!-- visual:i6-1 -->

What to try, in this order:

1. Choose the equation $y' = (1 - y)y - a$ with $a = 0$. You should see a stable (green) critical point at $y = 1$ and an unstable (red) one at $y = 0$. Click in the graphing window to start solution curves at several heights; confirm they converge on $y = 1$ and leave $y = 0$, and that dragging one curve left or right gives another solution.
2. Slowly increase $a$ to $0.21$, then $0.25$, then $0.3$. Predict each time where the critical points will be before you look. At $a = 0.25$ the point is semistable (cyan). Start a curve just below $1/2$ and one just above; they must behave differently.
3. Switch on the bifurcation diagram and slide $a$ back and forth. The marked phase line moves along the diagram and always agrees with the phase line in the narrow window.
4. Now choose the oryx equation $y' = (A - y)y - 0.25$, with $A$ the stable population in the absence of hunting. The course asks for the smallest $A$ that allows a sustainable hunt of $0.25$ per year. Find it by sliding $A$, then confirm with the discriminant: critical points exist when $A^2 - 4(0.25) \geq 0$, i.e. $A \geq 1$.
5. At $A = 1$ the critical point $\tfrac12$ is semistable. At $A = 1.25$ the critical points are $1$ and $0.25$, a safety buffer of $0.75$. The course's two lobbyists argue exactly this: the Chamber of Commerce's $A = 1$ is sustainable only on paper, because any dip below $\tfrac12$ is fatal.

## 6.10 Linear versus nonlinear equations

### The problem: why does the distinction matter?

A first order equation is *linear* if it can be written $r(t)x' + p(t)x = q(t)$ (the course's general form, which for $r \neq 0$ is $x' + p(t)x = q(t)$ after dividing). The unknown and its derivative appear only to the first power and are multiplied only by functions of $t$. Everything else, such as $x^2$, $\sin x$, $x x'$ or $1/x$, makes the equation nonlinear. The logistic equation is nonlinear because of the term $y^2$.

Two examples from the Session 11 recitation. The equation $y' + \cos(x)\,y = x^3$, in which the independent variable is $x$ (so here $y' = dy/dx$), is linear in $y$, with $p = \cos x$ and $q = x^3$. And $y'/y = t^2$ looks nonlinear but multiplying by $y$ gives $y' - t^2 y = 0$, which is linear. In contrast $y' + t\,y^2 = 0$ is nonlinear. (The lecturer's aside: the substitution $u = 1/y$ turns it into $u' = t$, which *is* linear. Sometimes a nonlinear equation can be rescued by a change of variable. Never count on it.)

The Session 11 text stages a debate between Linn (linear) and Chao (nonlinear). We use it as an outline. In the debate both parties have a point, and the interesting question is: *what exactly does linearity buy you, and what does it cost?* There are five answers, followed by a sixth point on which the two kinds of equation do *not* differ.

### 1. A formula, and where the constant goes

For $x' + p(t)x = q(t)$ the integrating factor $u = e^{\int p\,dt}$ gives $x = u^{-1}\int uq\,dt$, which is every solution (Chapter 3). The constant of integration appears in one place and enters linearly:

$$
x(t) = x_p(t) + c\,x_h(t), \qquad x_h = u^{-1} = e^{-\int p\,dt}.
$$

The particular solution $x_p$ depends on the input $q$; the homogeneous solution $x_h$ depends on $p$ only. The difference of any two solutions is a multiple of $x_h$. For $p$ a positive constant the term $c x_h$ is a transient that dies out (Chapter 5). A nonlinear equation has no such structure: for the logistic family $y = M/(1 + Ce^{-k_0t})$ the constant $C$ sits *inside* a quotient, and there is no "particular plus homogeneous" decomposition.

### 2. Superposition, and its failure

> **Theorem 6.6 (superposition for linear equations)**
>
> If $x_1$ solves $x' + p(t)x = q_1(t)$ and $x_2$ solves $x' + p(t)x = q_2(t)$, then for any constants $a, b$ the function $ax_1 + bx_2$ solves $x' + p(t)x = aq_1(t) + bq_2(t)$.

**Proof.** $(ax_1 + bx_2)' + p(ax_1 + bx_2) = a(x_1' + px_1) + b(x_2' + px_2) = aq_1 + bq_2$. The first equality uses only the linearity of differentiation and of multiplication by $p(t)$. ∎

This is why Chapter 5 could solve $x' + kx = \cos \omega t$ and $x' + kx = \sin \omega t$ separately and add the answers. For a nonlinear equation the proof breaks at the first equality, because the nonlinear term does not split over a sum.

> **Worked example 6.11: superposition fails for $y' + y^2 = q(t)$**
>
> This is the equation of the Session 11 recitation video. Choose two inputs, $q_1 = 1$ and $q_2 = 2$. Two solutions are $y_1 = \tanh t$ and $y_2 = \sqrt{2}\tanh(\sqrt{2}\,t)$.
>
> Check $y_1$: $y_1' = 1 - \tanh^2 t$, so $y_1' + y_1^2 = 1$ ✓. Check $y_2$: $y_2' = 2(1 - \tanh^2(\sqrt{2}t)) = 2 - y_2^2$, so $y_2' + y_2^2 = 2$ ✓.
>
> If superposition held, $y_1 + y_2$ would solve $y' + y^2 = 1 + 2 = 3$. Compute the left side in general: $(y_1 + y_2)' + (y_1 + y_2)^2 = (y_1' + y_1^2) + (y_2' + y_2^2) + 2y_1y_2 = 3 + 2y_1y_2$.
>
> The extra term $2y_1y_2$ is the failure, exactly as the recitation video finds. At $t = 1$ we have $y_1 = 0.76159$, $y_2 = 1.25637$, so the left side is $3 + 2(0.76159)(1.25637) = 3 + 1.91368 = 4.91368$, not 3. At $t = 0$ both functions vanish and the failure is invisible, a reminder that one lucky check proves nothing.
>
> Even scaling fails: for $y' = y^2$, the function $y = 1/(1-t)$ is a solution but $2y$ has $(2y)' = 2/(1-t)^2$ while $(2y)^2 = 4/(1-t)^2$.

### 3. Solutions that last, and solutions that end

Linn says: if $p$ and $q$ are well behaved, so are all solutions, "they live as long as I do". That is a theorem.

> **Theorem 6.7 (linear solutions exist as long as the coefficients do)**
>
> If $p$ and $q$ are continuous on an interval $I$, every solution of $x' + p(t)x = q(t)$ is defined on all of $I$.

**Proof.** Choose $t_0 \in I$ and let $u(t) = \exp\left(\int_{t_0}^t p(s)\,ds\right)$. Since $p$ is continuous the integral exists and is differentiable for every $t \in I$, so $u$ is defined, positive and continuous on $I$. Likewise $uq$ is continuous and the integral $\int_{t_0}^t u(s)q(s)\,ds$ exists for every $t \in I$. The solution formula $x(t) = u(t)^{-1}\left(x_0 + \int_{t_0}^t u q\,ds\right)$ therefore defines a function on all of $I$, and by the fundamental theorem of calculus it solves the equation there, with $x(t_0) = x_0$. Finally, *every* solution is of this form: if $x$ solves the equation on some subinterval $J \subseteq I$ containing $t_0$, then $(ux)' = u(x' + px) = uq$ on $J$ (the integrating-factor computation of Chapter 3), so integrating from $t_0$ gives exactly the formula above with $x_0 = x(t_0)$. Hence $x$ is the restriction to $J$ of a solution defined on all of $I$. ∎

Nonlinear equations offer no such guarantee. The standard example in the notes is $y' = y^2$ with $y(0) = 1$. Separating, $y^{-2}\,dy = dt$, so $-y^{-1} = t + c$, i.e. $y = 1/(c - t)$ and $c = 1$. The solution $y = 1/(1-t)$ goes to infinity as $t \to 1^-$: it *blows up in finite time*. The expression $1/(1-t)$ also defines a function for $t > 1$, but this is a different branch. The graph of a solution must be connected, so the solution of the initial value problem is $1/(1-t)$ for $t < 1$ only.

The equation $y' = y^2$ is smooth with simple coefficients, and nothing in it hints at the blow-up except the *size* of $f$ for large $y$: it grows faster than linearly, so large values accelerate themselves. Blow-up does not need a special equation. $y' = y^2 + 1$ has no critical point at all, and its solution with $y(0) = 0$ is $y = \tan t$, which goes to infinity at $t = \pi/2 \approx 1.571$.

<!-- visual:f6-4 -->

The notes add that blow-up is not only a toy: Newton's equations for gravitating bodies are strongly nonlinear, and the notes cite Jeff Xia's example of a five-body system in which two bodies behave like $\sin(1/t)/t$ as $t \to 0^-$, oscillating with growing amplitude and frequency. We do not reproduce it; the point is that nonlinear solutions may be far more varied than linear ones.

### 4. Stability is a property of the equation (linear) or of a neighbourhood (nonlinear)

Take the linear *autonomous* equation $x' + px = q$ with constants $p$ and $q$. If $p \neq 0$ it has exactly one critical point $x_0 = q/p$. Put $u = x - q/p$. Then $u' = x' = q - px = -p(u + q/p) + q = -pu$, so $u = ce^{-pt}$ and

$$
x(t) = \frac{q}{p} + c\,e^{-pt}.
$$

If $p > 0$ *every* solution, not just those starting nearby, tends to $q/p$. If $p < 0$ every solution except the equilibrium runs away. If $p = 0$ the equation is $x' = q$: no critical point unless $q = 0$ (when every constant is an equilibrium). Compare the course's Problem Set 3 solution for $x' + 2x = 1$: critical point $\tfrac12$, solution $\tfrac12 + ce^{-2t}$, stable. Contrast the nonlinear logistic equation, where $y = M$ is stable only for starting values $y > 0$ and $y = 0$ is unstable; stability there is *local*. Question (d) of Problem Set 3, Part II (Session 11) records the fact used throughout this subsection: a linear equation $x' + p(t)x = q(t)$ is autonomous exactly when $p$ and $q$ are constants.

### 5. Linearization: using the linear theory near a nonlinear equilibrium

Linn's best argument in the debate is that real systems usually sit near equilibrium. Near a critical point $x_0$ a nonlinear autonomous equation behaves like a linear one. Write $x = x_0 + u$. Then, if $f$ is smooth enough for Taylor's formula from calculus, $u' = x' = f(x_0 + u) = f(x_0) + f'(x_0)u + \tfrac12 f''(x_0)u^2 + \cdots = f'(x_0)u + \tfrac12 f''(x_0)u^2 + \cdots$ since $f(x_0) = 0$. (Only $f'$ is needed for the step that follows: by the definition of the derivative, $f(x_0 + u) = f'(x_0)u + (\text{a term that is small compared with } u)$.) Dropping the terms of order $u^2$ and higher leaves the **linearized equation** $u' = f'(x_0)\,u$, whose solutions are $u = ce^{f'(x_0)t}$. This is the course's "linearization near equilibrium". The sign of $f'(x_0)$ reproduces the stability test of Section 6.4, and its size gives the *rate* of relaxation.

> **Worked example 6.12: relaxing to equilibrium (Problem Set 3, adapted)**
>
> Take $y' = (1-y)y - \tfrac{3}{16}$. Its critical points are $\tfrac14$ and $\tfrac34$ (Section 6.8 with $a = 3/16$). Let $y_0 = \tfrac34$ be the stable one and write $y = u + \tfrac34$, so $u$ is the excess population.
>
> (a) Substitute: $1 - y = \tfrac14 - u$, so $u' = \left(\tfrac14 - u\right)\left(u + \tfrac34\right) - \tfrac{3}{16} = \tfrac{u}{4} + \tfrac{3}{16} - u^2 - \tfrac{3u}{4} - \tfrac{3}{16} = -\tfrac12 u - u^2$.
>
> No $t$ appears, so the new equation is autonomous, and $u = 0$ is a critical point ✓.
>
> (b) Dropping $u^2$: $u' = -\tfrac12 u$, so $u = ce^{-t/2}$. (Consistent with $f'(\tfrac34) = 1 - \tfrac32 = -\tfrac12$.)
>
> (c) If $y(10) - \tfrac34 = b$ then $u(t) \approx b\,e^{-(t - 10)/2}$, so $y(11) \approx \tfrac34 + b\,e^{-1/2}$ and $y(12) \approx \tfrac34 + b\,e^{-1}$.
>
> *How good is it?* The full equation $u' = -\tfrac12 u - u^2$ can be solved exactly (put $v = 1/u$; then $v' = -u'/u^2 = \tfrac{v}{2} + 1$, a linear equation, with solution $v = -2 + (1/b + 2)e^{s/2}$ where $s = t - 10$). For $b = 0.05$:
>
> - $s = 1$: exact $u = 0.02918$, linear approximation $0.05e^{-1/2} = 0.03033$ (error about 3.9%). So $y(11) \approx 0.7803$ (linear) against $0.7792$ (exact).
> - $s = 2$: exact $u = 0.01730$, linear $0.05e^{-1} = 0.01839$ (error about 6.3%).
>
> For a larger excess, $b = 0.25$, the linear estimate at $s = 1$ is $0.1516$ against the exact $0.1267$, an error of 20%: linearization is trustworthy only for small deviations.

The error grows with the size of the deviation and, relatively, with time, as the quadratic term takes its toll. The interactive below lets you see this. Pick $b$, and compare the exact solution with the exponential from the linearization.

<!-- visual:i6-2 -->

Two limitations. First, if $f'(x_0) = 0$, linearization says nothing: $u' = 0$. For $x' = -x^3$ at $x_0 = 0$ the solution with $x(0) = 1$ is $x = (1 + 2t)^{-1/2}$, which tends to 0, but only like $t^{-1/2}$, much slower than any exponential. Second, the full picture is a *global* one, as the phase line shows. The linearization is a local microscope; the phase line is the map.

### 6. What does not separate them: computing

Chao's last remark is that a computer does not care. Whether or not a formula exists, solutions are computed step by step by Euler's method or its refinements (Chapter 2), and the method treats $x' = f(x)$ and $x' = -px + q(t)$ in the same way. What the theory adds is a way to know, ahead of time, what the numbers should look like.

### Comparison

| Question | Linear: $x' + p(t)x = q(t)$ | Nonlinear (for example logistic) |
|---|---|---|
| Formula for every solution | Yes: integrating factor; one constant, entering linearly | Not in general; separable cases give implicit formulas |
| Superposition | Holds | Fails (Worked example 6.11) |
| Lifetime of solutions | Whole interval where $p, q$ are continuous | May blow up in finite time ($y' = y^2$) |
| Equilibria (autonomous case) | Exactly one if $p \neq 0$, globally stable ($p > 0$) or unstable ($p < 0$); if $p = 0$, none or (when $q = 0$) every constant | Any number, with different stability, only local statements |
| Method that works best | Formulas, then interpret | Phase line and qualitative analysis; linearize near equilibria |

### Beyond the course: why a falling body has a speed limit

A body falling through air with drag proportional to the square of speed has $v' = g - cv^2$ ($g = 9.8$ m/s², $c$ a drag constant). This is autonomous, with critical points $v = \pm\sqrt{g/c}$. The positive one is stable (arrows toward it from above and below), which says *a falling body approaches a terminal speed whatever the initial speed*. No formula is needed to know that; Exercise 18 supplies one and checks it.
## 6.11 Exercises

1. **(Concept)** For each equation say whether it is autonomous, whether it is linear, and, if it is autonomous, find its critical points: (a) $x' = x^2 - 3$; (b) $x' = tx$; (c) $x' = \sin x + 2$; (d) $x' + 2x = 5$; (e) $x' = x + \cos t$.
2. **(Computation)** Find the critical points, draw the phase line and classify each critical point as stable, unstable or semistable: (a) $x' = 6 - x - x^2$; (b) $x' = -(x+3)^2$; (c) $x' = (x+1)^3$; (d) $x' = x(x-2)^2$.
3. **(Computation)** For $x' = x - x^3$: find the critical points, classify them, state the number of basic solution types, and say what happens as $t \to \infty$ to the solutions with $x(0) = 0.5$, $x(0) = -3$ and $x(0) = 0$. Confirm each classification with the sign of $f'$.
4. **(Concept)** An autonomous equation $x' = f(x)$ has solution $x(t)$. Decide whether each situation is possible, and give a reason: (a) $x(0) = 0$, $x(1) = 2$, $x(3) = 1$; (b) $x(t) = \sin t$; (c) two different solutions $x_1$, $x_2$ with $x_1(0) = 1$, $x_2(0) = 2$ and $x_1(5) = x_2(5)$; (d) a solution with $x(1) = 4$ and $x'(1) = 3$, and another solution with $x(7) = 4$ and $x'(7) = 5$.
5. **(Computation)** For $x' = x^2(3 - x)$: find the critical points and their types; find $x''$ as a function of $x$; list the intervals of $x$ on which non-constant solutions are concave up and concave down; find all inflection levels; and explain why $x = 0$, where $f'(0) = 0$, is *not* an inflection level.
6. **(Computation)** A population obeys $y' = 0.25(1 - y/800)y$. (a) Solve for $y(0) = 100$ and find $y(10)$. (b) When does the population reach 400, and how fast is it growing then? (c) How fast is it growing at $y = 100$? (d) The solution with $y(0) = 200$ is a time-translate of the one with $y(0) = 100$; by how much? (e) Solve for $y(0) = 1000$ and find $y(10)$.
7. **(Proof)** (a) Show that $y = M/(1 + Ce^{-k_0t})$ solves $y' = k_0(1 - y/M)y$ for every constant $C$. (b) For $M = 1000$, $k_0 = 0.4$, $C = -2$ find $y(0)$, the time at which the solution becomes infinite, and the direction in which it goes. (c) Explain why this contradicts none of Theorems 6.2 to 6.4.
8. **(Application)** A fish population obeys $y' = 0.5(1 - y/200)y - h$ with harvest $h$ fish per year. (a) Find the maximal sustainable harvest. (b) For $h = 18.75$ find the critical points, classify them and give the safety buffer. (c) State the five basic solution types. (d) The stock is at its stable level and a disease kills 110 fish at once. What happens? (e) What happens for $h = 25$ and for $h = 30$?
9. **(Application)** (Adapted from the Unit 1 Exam, Question 1.) A rat population grows naturally by a factor $e^2$ per year and has maximal sustainable population $R = 800$. (a) Write down the logistic equation. (b) A pest-control service kills at a constant rate $a$ rats per year to hold the population at $60\%$ of $R$. Find $a$ and show that the equilibrium is stable. (c) What is the other critical point, and what does it mean? (d) Compare with removing $25\%$ of the population per year: find the new logistic equation, its carrying capacity and its growth rate.
10. **(Computation)** Study the family $x' = a + x^2$. (a) For which values of $a$ are there critical points? (b) Classify them when they exist, using $f'$. (c) Give the equation of the bifurcation curve. (d) For $a = -4$ show that $x = -2\tanh(2t)$ solves the equation with $x(0) = 0$, and find $\lim_{t \to \infty} x(t)$.
11. **(Concept)** (a) Solve $x' = -x^3$ with $x(0) = 1$ and $x' = x^3$ with $x(0) = 1$ by separation. (b) Both have $f'(0) = 0$. What do the solutions say about the stability of 0 in each case? (c) How large is $x(10)$ for the first? Compare with an exponential decay $e^{-t}$.
12. **(Computation)** Find the solution and the time at which it blows up: (a) $x' = x^2$, $x(0) = 2$; (b) $x' = x^2 + 1$, $x(0) = 0$; (c) $x' = x^2 + 1$, $x(0) = 1$. (d) For $x' = x^2$ with $x(0) = -2$, does it blow up?
13. **(Proof)** (a) Prove: if $x_1, x_2$ solve the linear equation $x' + p(t)x = q(t)$ then $x_1 - x_2$ solves $x' + p(t)x = 0$. (b) For $y' + y^2 = q(t)$ with $y_1 = \tanh t$ and $q_1 = 1$, evaluate $(2y_1)' + (2y_1)^2$ at $t = 1$ and compare it with $2q_1$. What is the exact discrepancy in general?
14. **(Computation)** (Adapted from Problem Set 3, Part II, Session 11.) Consider $y' = 0.5(1 - y/200)y$ near its stable critical point $200$. (a) Put $y = 200 + u$ and write the equation for $u$. (b) Linearize. (c) If $y(0) = 190$, estimate $y(6)$ by the linearization and compare with the exact value from the explicit solution.
15. **(Concept)** True or false, with a reason or counterexample: (a) A solution of an autonomous equation can cross the line of an equilibrium solution. (b) If $x(t)$ solves $x' = f(x)$ then so does $x(2t)$. (c) If $x(t)$ solves $x' = f(x)$ then so does $x(t + 5)$. (d) If $p$ and $q$ are continuous for all $t$, every solution of $x' + px = q$ exists for all $t$. (e) For $x' = x^2$ every solution exists for all $t \geq 0$.
16. **(Proof)** (a) Suppose $x$ solves $x' = f(x)$ ($f$ with continuous derivative) and $x(t_1) = x(t_2)$ for some $t_1 < t_2$. Prove that $x$ is constant. (b) Conclude that no non-constant solution of an autonomous first order equation is periodic.
17. **(Application)** (Adapted from Problem Set 3, Part II, and the Phase Lines applet.) A preserve supports an oryx population $y$ (in thousands) with $y' = (A - y)y - h$, where $A$ is the stable population without hunting and $h$ the hunt in thousands per year. (a) For $h = 0.25$, find the smallest $A$ for which a sustainable population exists. (b) For $A = 1.25$, find the critical points and the buffer. (c) Suppose the government wants the buffer (distance between the critical points) to be at least $0.5$. Find the smallest $A$. (d) For fixed $A = 1.25$, what is the largest sustainable hunt $h$?
18. **(Application, beyond the course)** A falling object has $v' = g - cv^2$ with $g = 9.8$ m/s² and $c = 0.01$ per metre. (a) Find the critical points and classify them. (b) Show that $v = V\tanh(gt/V)$ with $V = \sqrt{g/c}$ solves the equation with $v(0) = 0$. (c) When does the speed reach 90% of $V$? (d) What happens to an object thrown downward at 60 m/s?

### Solutions

> **Solution 6.1**
>
> (a) $x' = x^2 - 3$: autonomous, nonlinear. Critical points $x^2 = 3$, $x = \pm\sqrt{3}$.
>
> (b) $x' = tx$, i.e. $x' - tx = 0$: not autonomous ($t$ appears), linear.
>
> (c) $x' = \sin x + 2$: autonomous, nonlinear. Since $\sin x \geq -1$, $f(x) \geq 1 > 0$: no critical points.
>
> (d) $x' + 2x = 5$: autonomous (constant coefficient and constant input), linear. Critical point $2x = 5$, $x = 5/2$.
>
> (e) $x' = x + \cos t$: not autonomous, linear ($x' - x = \cos t$).

> **Solution 6.2**
>
> (a) $6 - x - x^2 = (3 + x)(2 - x)$, critical points $-3$ and $2$. Test: $f(-4) = (-1)(6) = -6 < 0$; $f(0) = 6 > 0$; $f(3) = (6)(-1) = -6 < 0$. Arrows: down, up, down. At $-3$: down below, up above: away on both sides, *unstable*. At $2$: up below, down above: toward, *stable*. Check with $f'(x) = -1 - 2x$: $f'(-3) = 5 > 0$ ✓ unstable, $f'(2) = -5 < 0$ ✓ stable.
>
> (b) $f = -(x+3)^2 \leq 0$, zero only at $-3$. Arrows down on both sides: below $-3$ solutions move away, above $-3$ they move toward it. *Semistable*.
>
> (c) $f = (x+1)^3$ has the sign of $x + 1$. Down below $-1$, up above: *unstable* (even though $f'(-1) = 0$).
>
> (d) $f = x(x-2)^2$, critical points $0$ and $2$. Test: $f(-1) = (-1)(9) = -9 < 0$; $f(1) = 1 > 0$; $f(3) = 3 > 0$. Arrows: down, up, up. At $0$: away on both sides, *unstable*. At $2$: up on both sides, *semistable*.

> **Solution 6.3**
>
> $x - x^3 = x(1-x)(1+x)$: critical points $-1, 0, 1$. Tests: $f(-2) = -2 + 8 = 6 > 0$; $f(-0.5) = -0.5 + 0.125 = -0.375 < 0$; $f(0.5) = 0.5 - 0.125 = 0.375 > 0$; $f(2) = 2 - 8 = -6 < 0$. Arrows: up, down, up, down.
>
> At $-1$: up on the left, down on the right: toward, *stable*. At $0$: down on the left, up on the right: away, *unstable*. At $1$: up on the left, down on the right: *stable*.
>
> Check: $f'(x) = 1 - 3x^2$, so $f'(\pm 1) = -2 < 0$ (stable) and $f'(0) = 1 > 0$ (unstable) ✓.
>
> Three critical points give $2 \cdot 3 + 1 = 7$ basic types.
>
> $x(0) = 0.5$ lies in $(0, 1)$ where solutions rise, so $x \to 1$. $x(0) = -3$ lies in $x < -1$ where $f > 0$ (arrow up), so $x \to -1$. $x(0) = 0$ is the equilibrium: $x(t) = 0$ for all $t$.

> **Solution 6.4**
>
> The key observation: the equation says the slope depends only on the height, $x' = f(x)$.
>
> (a) Impossible. $x$ rises from 0 to 2 and falls back to 1, so it is not monotone, and by Theorem 6.3 a non-constant solution is monotone. (Equivalently, it has a maximum between $t = 0$ and $t = 3$, where $x' = 0$ and the solution would be the equilibrium.)
>
> (b) Impossible. $x(0) = x(\pi) = 0$, but $x'(0) = 1$ and $x'(\pi) = -1$. The same height with different slopes contradicts $x' = f(x)$, which gives the same slope $f(0)$ at both times. Equivalently, $\sin t$ has a maximum at $\pi/2$.
>
> (c) Impossible. Two solutions with the same value at $t = 5$ are solutions of the same initial value problem there, so they are equal by uniqueness, contradicting $x_1(0) \neq x_2(0)$.
>
> (d) Impossible. The equation gives $x'(1) = f(4)$ and $x'(7) = f(4)$, the same number, but $3 \neq 5$.

> **Solution 6.5**
>
> $f(x) = x^2(3 - x)$, critical points $0$ and $3$. Test: $f(-1) = 4 > 0$, $f(1) = 2 > 0$, $f(4) = -16 < 0$. Arrows: up, up, down. At $0$: up on both sides, *semistable*. At $3$: up on the left, down on the right, *stable*.
>
> $f(x) = 3x^2 - x^3$, so $f'(x) = 6x - 3x^2 = 3x(2 - x)$. Then $x'' = f f' = x^2(3 - x)\cdot 3x(2 - x) = 3x^3(3 - x)(2 - x)$.
>
> Signs of $x''$ on the real line (factors $x^3$, $3 - x$, $2 - x$):
>
> - $x < 0$: $(-)(+)(+) = -$, concave down. Solutions here rise toward $0$ and flatten out.
> - $0 < x < 2$: $(+)(+)(+) = +$, concave up.
> - $2 < x < 3$: $(+)(+)(-) = -$, concave down.
> - $x > 3$: $(+)(-)(-) = +$, concave up. Solutions here decrease toward 3.
>
> Check at $x = 1$: $f(1)f'(1) = 2 \cdot 3 = 6 = 3 \cdot 1 \cdot 2 \cdot 1$ ✓.
>
> Sign changes of $x''$ occur at $x = 0$ and $x = 2$. At height $2$ (strictly between the critical points $0$ and $3$) solutions have an inflection point: the solution switches from concave up to concave down. At height $0$ the sign of $x''$ also changes, but $x = 0$ is an equilibrium, whose only solution is the horizontal line $x \equiv 0$, which has no inflection point. No non-constant solution ever reaches height 0 (Theorem 6.2), so no non-constant solution has an inflection there. This is the proviso in the course's quiz: the zero of $f'$ must occur where $f \neq 0$.

> **Solution 6.6**
>
> (a) $C = (800 - 100)/100 = 7$, so $y = 800/(1 + 7e^{-0.25t})$. $y(10) = 800/(1 + 7e^{-2.5}) = 800/(1 + 0.57460) = 508.07$.
>
> (b) $y = 400 = M/2$ when $7e^{-0.25t} = 1$, i.e. $t = 4\ln 7 = 7.784$. The growth rate there is $f(400) = 0.25 \cdot 0.5 \cdot 400 = 50$ per unit time, which is the maximum $k_0M/4 = 0.25 \cdot 800/4 = 50$.
>
> (c) $f(100) = 0.25 \cdot (1 - 1/8) \cdot 100 = 21.875$.
>
> (d) For $y(0) = 200$: $C = 600/200 = 3$. The $y(0) = 100$ solution reaches 200 when $7e^{-0.25t} = 3$, i.e. $t = 4\ln(7/3) = 3.389$. So $y_{200}(t) = y_{100}(t + 3.389)$: the second solution is the first shifted *left* by $3.389$ (it is "ahead" of it by that much time). Check: $7e^{-0.25(t + 3.389)} = 7e^{-0.25t} \cdot \frac{3}{7} = 3e^{-0.25t}$ ✓.
>
> (e) $y(0) = 1000$: $C = (800 - 1000)/1000 = -0.2$, so $y = 800/(1 - 0.2e^{-0.25t})$. $y(10) = 800/(1 - 0.2 \cdot 0.082085) = 800/0.983583 = 813.35$, falling toward 800.

> **Solution 6.7**
>
> (a) Let $u = Ce^{-k_0t}$, so $u' = -k_0u$ and $y = M(1 + u)^{-1}$. Then $y' = -M(1+u)^{-2}u' = k_0Mu/(1 + u)^2$. And $k_0(1 - y/M)y = k_0\left(1 - \frac{1}{1+u}\right)\frac{M}{1+u} = k_0\frac{u}{1+u}\cdot\frac{M}{1+u}$. They agree for every $C$.
>
> (b) $y(0) = 1000/(1 - 2) = -1000$. The denominator $1 - 2e^{-0.4t}$ vanishes when $e^{-0.4t} = \tfrac12$, i.e. $t = \ln 2/0.4 = 1.733$. For $t$ slightly below that, $2e^{-0.4t}$ is slightly above 1, the denominator is small and negative, so $y \to -\infty$. The solution goes to $-\infty$ in finite time, which is the course's "solution curves that start below $y = 0$ decrease without bound".
>
> (c) Theorem 6.2: the solution lies in the strip $y < 0$ and never reaches $0$. Theorem 6.3: it is monotone (decreasing). Theorem 6.4 only concerns *bounded* solutions defined for all time, which this is not. No contradiction.

> **Solution 6.8**
>
> (a) $h_m = k_0M/4 = 0.5 \cdot 200/4 = 25$ fish per year.
>
> (b) $0.5y - 0.0025y^2 - 18.75 = 0$. Multiply by $-400$: $y^2 - 200y + 7500 = 0$, so $(y - 50)(y - 150) = 0$. Critical points $50$ and $150$. $f(y) < 0$ for $y < 50$, $> 0$ on $(50, 150)$, $< 0$ for $y > 150$ (e.g. $f(0) = -18.75$, $f(100) = 50 - 25 - 18.75 = 6.25$, $f(200) = 100 - 100 - 18.75 = -18.75$). So $150$ is stable, $50$ unstable. Buffer: $150 - 50 = 100$.
>
> (c) The equilibria $50$ and $150$; one solution in $y < 50$ (falling), one in $50 < y < 150$ (rising to 150), one in $y > 150$ (falling to 150).
>
> (d) $150 - 110 = 40 < 50$: the population is below the unstable level and declines: it collapses (to 0 in finite time, since $f(0) = -18.75 \neq 0$).
>
> (e) $h = 25$: the single critical point $100$ is semistable; populations above it settle at 100, below it fall; any dip below 100 is fatal. $h = 30 > 25$: $f < 0$ everywhere (maximum of $f$ is $25 - 30 = -5$), no critical points and every population declines.

> **Solution 6.9**
>
> (a) Natural growth by factor $e^2$ per year: $x = x(0)e^{kt}$ with $e^k = e^2$, so $k = 2$. Logistic equation: $x' = 2(1 - x/800)x$.
>
> (b) $x' = 2(1 - x/800)x - a$. Equilibrium at $x_0 = 0.6 \cdot 800 = 480$ requires $a = 2(1 - 0.6)(480) = 2 \cdot 0.4 \cdot 480 = 384$ rats per year. Stability: $f'(x) = 2(1 - 2x/800)$, so $f'(480) = 2(1 - 1.2) = -0.4 < 0$: stable. (Also $384 < h_m = 2 \cdot 800/4 = 400$, so the plan is feasible.)
>
> (c) The two critical points add up to $R = 800$ (they are symmetric about $400$), so the other is $320$. It is unstable ($f'(320) = 2(1 - 0.8) = 0.4 > 0$). If the rat population is ever driven below 320 while the service keeps killing at 384 per year, rats are eradicated; if it stays above 320 it settles at 480.
>
> (d) Removing $25\%$ of the population per year means a removal term $0.25x$: $x' = 2(1 - x/800)x - 0.25x = 1.75x - x^2/400 = 1.75(1 - x/700)x$. Check: $1.75x - 1.75x^2/700 = 1.75x - x^2/400$ ✓. Carrying capacity $700$, growth rate $1.75$ per year. It is logistic again with smaller numbers: no threshold below which the population collapses, which is why a constant removal rate is more dangerous than a proportional one.

> **Solution 6.10**
>
> (a) $a + x^2 = 0$ has real solutions iff $a \leq 0$: $x = \pm\sqrt{-a}$ (one solution if $a = 0$).
>
> (b) $f'(x) = 2x$. For $a < 0$: $f'(-\sqrt{-a}) = -2\sqrt{-a} < 0$, stable; $f'(\sqrt{-a}) > 0$, unstable. For $a = 0$: $x' = x^2 \geq 0$, semistable at $0$ ($f'(0) = 0$ is inconclusive but the arrows point up on both sides). For $a > 0$ there are no critical points and $f > 0$ everywhere, so all solutions increase.
>
> (c) The critical points satisfy $a = -x^2$.
>
> (d) For $a = -4$ the critical points are $\pm 2$. With $x = -2\tanh 2t$: $x' = -4\operatorname{sech}^2(2t)$, and $x^2 - 4 = 4\tanh^2 2t - 4 = -4(1 - \tanh^2 2t) = -4\operatorname{sech}^2 2t$ ✓. $x(0) = 0$ ✓. As $t \to \infty$, $\tanh 2t \to 1$, so $x \to -2$, the stable critical point.

> **Solution 6.11**
>
> (a) For $x' = -x^3$: $x^{-3}\,dx = -dt$, so $-\frac{1}{2x^2} = -t + c$. With $x(0) = 1$: $c = -\frac12$, so $\frac{1}{x^2} = 2t + 1$ and $x = (1 + 2t)^{-1/2}$. For $x' = x^3$: $-\frac{1}{2x^2} = t + c$, $c = -\frac12$, $\frac{1}{x^2} = 1 - 2t$, $x = (1 - 2t)^{-1/2}$.
>
> (b) For $-x^3$ the solution decays to $0$: $0$ is stable. For $x^3$ the solution blows up at $t = \tfrac12$: $0$ is unstable. The linearization $u' = 0$ at $0$ gives no information; the sign of $f$ decides.
>
> (c) $x(10) = 21^{-1/2} = 0.2182$. An exponential decay $e^{-t}$ gives $e^{-10} = 4.5 \cdot 10^{-5}$ at the same time. The decay to a degenerate critical point is only algebraic ($t^{-1/2}$).

> **Solution 6.12**
>
> (a) $-x^{-1} = t + c$ with $x(0) = 2$: $c = -\tfrac12$, so $x = 1/(\tfrac12 - t) = 2/(1 - 2t)$. It blows up at $t = \tfrac12$.
>
> (b) $\arctan x = t + c$, $c = 0$: $x = \tan t$, blow-up at $t = \pi/2 = 1.5708$.
>
> (c) $\arctan 1 = \pi/4 = c$, so $x = \tan(t + \pi/4)$. Blow-up when $t + \pi/4 = \pi/2$, i.e. $t = \pi/4 = 0.7854$.
>
> (d) $x = 1/(c - t)$ with $x(0) = -2$ gives $c = -\tfrac12$, $x = 1/(-\tfrac12 - t) = -2/(1 + 2t)$, defined for all $t > -\tfrac12$ and in particular all $t \geq 0$: no blow-up forward in time. (It blows up backward, at $t = -\tfrac12$.)
>
> For the general rule, $x' = x^2$ with $x(0) = x_0 > 0$ blows up at $t = 1/x_0$; check with (a): $x_0 = 2$, $1/2$ ✓.

> **Solution 6.13**
>
> (a) $(x_1 - x_2)' + p(x_1 - x_2) = (x_1' + px_1) - (x_2' + px_2) = q - q = 0$. ✓
>
> (b) $(2y_1)' + (2y_1)^2 = 2y_1' + 4y_1^2 = 2(y_1' + y_1^2) + 2y_1^2 = 2 + 2y_1^2$. At $t = 1$, $y_1^2 = \tanh^2 1 = 0.58003$, so the value is $2 + 1.16005 = 3.16005$, whereas $2q_1 = 2$. The exact discrepancy is $2y_1^2$ for all $t$, which is $0$ only where $y_1 = 0$. (For the linear equation $y' + y = q$ the same computation would give exactly $2q_1$.)

> **Solution 6.14**
>
> (a) $1 - y/200 = -u/200$, so $u' = 0.5\left(-\frac{u}{200}\right)(200 + u) = -0.5u - 0.0025u^2$.
>
> (b) Drop $u^2$: $u' = -0.5u$, $u = ce^{-t/2}$. This agrees with $f'(200) = 0.5(1 - 400/200) = -0.5$.
>
> (c) $u(0) = 190 - 200 = -10$, so $u(6) \approx -10e^{-3} = -0.4979$ and $y(6) \approx 199.5021$. Exact: $C = (200 - 190)/190 = 1/19$, $y(6) = 200/(1 + e^{-3}/19) = 200/1.002620 = 199.477$. The exact deviation from 200 is $-0.5227$ and the linear estimate is $-0.4979$: the linearization is off by $0.025$, about $4.8\%$ of the deviation.

> **Solution 6.15**
>
> (a) False. Equilibrium lines are solutions, and two distinct solutions cannot meet (uniqueness), so no other solution touches them.
>
> (b) False in general. For $x' = x$, $x = e^t$ is a solution, but $x(2t) = e^{2t}$ has derivative $2e^{2t} \neq e^{2t}$. Rescaling time changes the equation.
>
> (c) True. This is Theorem 6.1 with $t_0 = -5$.
>
> (d) True. Theorem 6.7.
>
> (e) False: $x(0) = 1$ gives $x = 1/(1 - t)$, which blows up at $t = 1$.

> **Solution 6.16**
>
> (a) Suppose $x$ is non-constant. By Theorem 6.3 it is strictly monotone, so $x(t_1) \neq x(t_2)$ for $t_1 \neq t_2$, a contradiction. Direct proof of the same fact: strictly monotone means that if $t_1 < t_2$ then $x(t_1) < x(t_2)$ or $x(t_1) > x(t_2)$. Therefore $x(t_1) = x(t_2)$ forces $x$ to be constant. (To see strict monotonicity we use that $x' = f(x(t))$ is never 0 for a non-constant solution, otherwise $x$ would be an equilibrium by uniqueness, and a continuous function that never vanishes has one sign.)
>
> (b) A periodic function has $x(t) = x(t + T)$ for some $T > 0$, so by (a) it is constant. Hence a non-constant solution of $x' = f(x)$ is never periodic. (Oscillations in a model, such as a pendulum or predator and prey, need at least two unknowns, which is the subject of the later chapters on systems.)

> **Solution 6.17**
>
> (a) Critical points solve $-y^2 + Ay - 0.25 = 0$, discriminant $A^2 - 1$. They exist iff $A \geq 1$: smallest $A = 1$, with the single semistable point $\tfrac12$ (it is sustainable on paper only).
>
> (b) $A = 1.25$: $y = (1.25 \pm \sqrt{1.5625 - 1})/2 = (1.25 \pm 0.75)/2 = 1$ and $0.25$. The upper one is stable, the lower unstable. Buffer $1 - 0.25 = 0.75$.
>
> (c) Distance between critical points is $\sqrt{A^2 - 1}$. Requiring $\sqrt{A^2 - 1} \geq 0.5$: $A^2 \geq 1.25$, $A \geq \sqrt{5}/2 = 1.1180$. Check at $A = 1.118$: the critical points are $(1.118 \pm 0.5)/2 = 0.809$ and $0.309$, a distance of $0.5$ ✓.
>
> (d) The maximal sustainable hunt is the height of the vertex of $(A - y)y$ at $y = A/2$: $A^2/4 = 1.5625/4 = 0.3906$ thousand oryx per year, about 391 animals per year. (This agrees with $h_m = k_0M/4$: $(A - y)y = A(1 - y/A)y$ has $k_0 = A$ and $M = A$, so $k_0M/4 = A^2/4$ ✓.)

> **Solution 6.18**
>
> (a) $g - cv^2 = 0$ gives $v^2 = g/c = 980$, $v = \pm\sqrt{980} = \pm 31.305$ m/s. $f(v) = g - cv^2$ is positive for $|v| < 31.3$, negative outside. So $+31.305$ has arrows toward it on both sides (stable) and $-31.305$ has arrows away (unstable).
>
> (b) $v = V\tanh(gt/V)$: $v' = V \cdot \frac{g}{V}\operatorname{sech}^2(gt/V) = g(1 - \tanh^2(gt/V)) = g(1 - v^2/V^2) = g - (g/V^2)v^2 = g - cv^2$, because $V^2 = g/c$. And $v(0) = 0$ ✓.
>
> (c) $\tanh(gt/V) = 0.9$ gives $gt/V = \operatorname{artanh}(0.9) = 1.4722$, so $t = 1.4722 \cdot 31.305/9.8 = 4.703$ s.
>
> (d) $v(0) = 60 > V$ lies in the strip $v > V$ where $f < 0$: the speed decreases monotonically toward $31.3$ m/s and never goes below it (Theorem 6.2). It cannot oscillate (Theorem 6.3).

## 6.12 Summary

An autonomous equation $x' = f(x)$ has a law of change that does not depend on the clock. Three consequences organise the chapter. The graph of every solution can be shifted left or right to give another solution (Theorem 6.1). The constant solutions sit at the zeros of $f$, the critical points. And between two critical points $f$ has a constant sign, which makes every non-constant solution strictly monotone and trapped in its strip. In a bounded strip it tends to the critical point at the end of the arrow; in an unbounded strip it may instead go off to infinity, possibly in finite time.

The **phase line** records all this on one vertical line: dots at the critical points and arrows up or down according to the sign of $f$. It classifies critical points as stable, unstable or semistable, lets you sketch all $2n + 1$ basic solution types, and with $x'' = f'(x)f(x)$ tells you where solutions bend. The **logistic equation** $y' = k_0(1 - y/M)y$ is the model case: unstable at $0$, stable at the carrying capacity $M$, S-shaped solutions with an inflection at $M/2$. Subtracting a constant harvest $h$ moves the parabola down; the critical points merge at $h_m = k_0M/4$ and disappear beyond it, and the picture as a whole is the bifurcation diagram.

Linear equations have formulas, superposition and solutions that live as long as the coefficients are continuous. Nonlinear equations have none of the three guarantees in general, but the phase line replaces formulas, and linearization $u' = f'(x_0)u$ describes behaviour near an equilibrium.

What to remember:

- Critical points: solve $f(x) = 0$. No differential equation needed.
- Phase line: sign of $f$ between critical points; toward on both sides is stable, away on both sides is unstable, through is semistable.
- $f'(x_0) < 0$ stable and $f'(x_0) > 0$ unstable, but $f'(x_0) = 0$ is inconclusive.
- Non-constant solutions are strictly monotone, never cross equilibria, and are time-translates of $2n + 1$ basic types.
- Inflection levels of solutions are where $f'(x) = 0$ with $f(x) \neq 0$ (and $f'$ changes sign).
- Constant-rate harvesting: critical points $M/2 \pm \sqrt{M^2/4 - hM/k_0}$, collapse when $h > k_0M/4$.
- Superposition and global existence hold for linear equations and fail for nonlinear ones.

## Sources

MIT OpenCourseWare, 18.03SC Differential Equations, Fall 2011, Unit I, Sessions 10 and 11 (course page: https://ocw.mit.edu/courses/18-03sc-differential-equations-fall-2011/). Materials used:

- Session 10: introduction "First Order Autonomous DEs"; course notes "Logistic Model: Qualitative Analysis" and "Phase Lines"; the Phase Lines Mathlet video and applet notes; the problem-solving video on autonomous equations and phase lines; the quizzes "Stability", "Can Solutions have a Local Maximum?" and "Inflection Points"; the lecture on the logistic equation with harvesting (Lecture 5 of the earlier 18.03 series included in the corpus, salmon farm example).
- Session 11: course notes "Linear vs. Nonlinear"; the problem-solving video on linear equations and superposition (supplementary, used for Worked example 6.11).
- Problem Set 3, Part I (Problem 1, phase lines) and Part II (oryx problem, session 10; linearization problem, session 11); exercises 2, 8, 9, 14 and 17 are adapted from these and from Unit 1 Exam Questions 1 and 2.
- Cross-references inside this book: Chapter 1 (separable equations), Chapter 2 (existence and uniqueness, Euler's method), Chapter 3 (integrating factors), Chapter 5 (constant coefficient equations and sinusoidal input).

All numerical examples were recomputed for this book. The terminal velocity application (Exercise 18) and the $f'$ stability test are the author's additions beyond the course. One note on the source: in the Session 11 notes the linearization of the logistic equation about $y = p$ is written $u' = -k_0u + k_0u^2/p$, whereas substituting $y = p + u$ gives $u' = -k_0u - k_0u^2/p$; the linearized equation $u' = -k_0u$ is unaffected.
