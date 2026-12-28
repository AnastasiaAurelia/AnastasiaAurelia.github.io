## 7.1 When the inputs themselves are moving

A bug crawls across a hot metal plate. The temperature at the point $(x, y)$ of the plate is a known function $T(x, y)$, and the bug's position at time $t$ is $(x(t), y(t))$. The temperature the bug *feels* is therefore $T(x(t), y(t))$, a function of $t$ alone. How fast is that temperature changing at this moment?

You could substitute the formulas for $x(t)$ and $y(t)$ into $T$ and differentiate the result with the one-variable rules of 18.01. Sometimes that is easy. Often it is not: the formula for $T$ may be messy, or you may know only its partial derivatives at the bug's current position (a thermometer map, say, rather than a formula). What you want is a rule that takes the ingredients you actually have, namely

- how $T$ responds to changes in $x$ and in $y$ (the partial derivatives of Chapter 5), and
- how fast $x$ and $y$ are changing (the velocity of Chapter 4),

and combines them into the rate of change of $T$. That rule is the **chain rule**. This chapter builds it in the order Lecture 11 of 18.02 does: first from the tangent approximation of Section 5.8, then packaged in the notation of *total differentials*.

The same question appears with more than one input. A quantity $w$ depends on $x$ and $y$, and $x$ and $y$ are in turn computed from two other quantities $u$ and $v$ (a rectangular position from a radius and an angle, for instance). If you nudge $u$, how much does $w$ move? Both $x$ and $y$ shift, and each shift carries $w$ along with it. The answer will be a *sum of contributions*, one for each route by which $u$ can reach $w$.

Two warnings about what this chapter does not do. It does not replace the one-variable chain rule $\frac{d}{dt}f(g(t)) = f'(g(t))\,g'(t)$; it contains it as the case of a single intermediate variable. And it does not treat variables tied together by an extra equation (a constraint); that situation, where "$\partial w/\partial x$" can mean two different things, is the subject of Chapter 9.

## 7.2 The total differential

### The idea in one-variable language

For $y = f(x)$ you may have written $dy = f'(x)\,dx$. In 18.02 Lecture 11 this is the starting point: Lecture 11 reminds us that such notation relates small changes in $y$ to small changes in $x$, and lets us read off a rate $dy/dx$ and also its reciprocal $dx/dy$.

For a function of several variables there is one slope for each input. The **total differential** of $w = f(x, y, z)$ is

$$
dw = f_x\,dx + f_y\,dy + f_z\,dz = \frac{\partial f}{\partial x}\,dx + \frac{\partial f}{\partial y}\,dy + \frac{\partial f}{\partial z}\,dz .
$$

The word *total* means that every input that can make $w$ change contributes a term. (The lecturer contrasts it with a partial derivative, which accounts for one input only while the others are held fixed.) For a function of two variables, drop the $z$ term. If you want the differential at a particular point $(x_0, y_0, z_0)$, evaluate each partial derivative there; then $f_x$, $f_y$, $f_z$ are just numbers and the right-hand side is a combination of the three symbols $dx$, $dy$, $dz$.

> **Worked example 7.1: a total differential at a point**
>
> Let $w = x y^2 z + 2x + z^2$ and find $dw$ at $(1, 2, 3)$.
>
> The three partial derivatives are
>
> $w_x = y^2 z + 2$, $\quad w_y = 2xyz$, $\quad w_z = xy^2 + 2z$.
>
> At $(1, 2, 3)$: $w_x = 4\cdot 3 + 2 = 14$, $w_y = 2\cdot 1\cdot 2\cdot 3 = 12$, $w_z = 1\cdot 4 + 6 = 10$.
>
> So $dw = 14\,dx + 12\,dy + 10\,dz$ at $(1, 2, 3)$.
>
> Now use it. Move to $(1.02,\ 1.99,\ 3.03)$, that is $\Delta x = 0.02$, $\Delta y = -0.01$, $\Delta z = 0.03$. Replacing $dx, dy, dz$ by these numbers gives $14(0.02) + 12(-0.01) + 10(0.03) = 0.28 - 0.12 + 0.30 = 0.46$. The exact change is $w(1.02, 1.99, 3.03) - w(1, 2, 3) = 0.459985$ (to six decimals), so the estimate $0.46$ is off by only about $0.000015$.

### What $dw$ is, and what it is not

The most important sentence in Lecture 11 is a warning: **$df$ is not the same thing as $\Delta f$.** The lecturer's words are that $\Delta x$, $\Delta y$, $\Delta z$ are actual numbers, and $\Delta f$ is a number once the changes are chosen. But $df$ "is not a number": all you can do with a differential is express it in terms of other differentials. The symbols $dx$, $dy$, $dz$ are *placeholders*. Put actual small numbers $\Delta x$, $\Delta y$, $\Delta z$ into the placeholders and the right-hand side becomes a number, which is the tangent-plane (linear) approximation to $\Delta f$:

$$
\underbrace{\Delta f \approx f_x\,\Delta x + f_y\,\Delta y + f_z\,\Delta z}_{\text{an approximation between numbers}}
\qquad\text{versus}\qquad
\underbrace{df = f_x\,dx + f_y\,dy + f_z\,dz}_{\text{an equation between differentials}} .
$$

The lecture adds that the textbook of that year mixed $d$ and $\Delta$ in some formulas and warns against copying it: "$d$'s and $\Delta$'s don't live in the same world".

So the equation $df = f_x\,dx + \cdots$ *encodes*, in one line, how a change in each input affects $f$. Three things can be done with it, and the rest of the chapter develops all three:

1. Put numbers in for $dx, dy, dz$ to get an *estimate* of $\Delta f$ (Section 5.8, again).
2. Divide by $dt$ when $x, y, z$ depend on a parameter $t$ to get a *rate of change* (the chain rule, Section 7.4).
3. Substitute for $dx, dy, dz$ the differentials of $x, y, z$ in terms of other variables, to *change variables* (Sections 7.5 to 7.7).

An analogy helps for item 1. Think of $df$ as a recipe with empty measuring cups labelled $dx$, $dy$, $dz$, and the partial derivatives as the amount of each ingredient per cup. Fill the cups with real amounts and you get a real number. Where the analogy fails: a recipe is exact, but the number you get here is only the *first-order* approximation of the true change. The next subsection shows the size of the leftover.

### How good is the estimate?

Take $f(x, y) = x^2 y$ at the point $(3, 2)$, where $f = 18$, $f_x = 2xy = 12$ and $f_y = x^2 = 9$. Move in the direction $(\Delta x, \Delta y) = (0.1k,\ -0.2k)$ for a scale factor $k$. The estimate is $df = 12(0.1k) + 9(-0.2k) = -0.6k$. The exact change can be expanded without any approximation:

$$
\Delta f = (3 + a)^2 (2 + b) - 18 = 12a + 9b + (6ab + 2a^2) + a^2 b ,
\qquad a = 0.1k,\ b = -0.2k .
$$

The first two terms are the differential. What is left over, the error, is $6ab + 2a^2 + a^2 b = -0.1\,k^2 - 0.002\,k^3$. Here are the numbers:

| $k$ | estimate $-0.6k$ | exact $\Delta f$ | error $\Delta f - df$ | error$/k^2$ |
|---|---|---|---|---|
| 1 | $-0.6000$ | $-0.70200$ | $-0.10200$ | $-0.102$ |
| 0.5 | $-0.3000$ | $-0.32525$ | $-0.02525$ | $-0.101$ |
| 0.1 | $-0.0600$ | $-0.06100$ | $-0.00100$ | $-0.100$ |
| 0.01 | $-0.0060$ | $-0.00601$ | $-0.00001$ | $-0.100$ |

Halving the step divides the error by about four, as the $k^2$ term predicts. The error is *second order*: it shrinks like $k^2$ while the change itself shrinks only like $k$, so the error is an ever smaller fraction of the change as the step shrinks (about $15\%$ of it at $k = 1$, under $0.2\%$ at $k = 0.01$). That is the precise sense in which the differential captures the change: the differential is the *only* part of $\Delta f$ that is proportional to the step size. (This pattern was seen numerically for one function in Section 5.8; here the algebra shows why it happens for a polynomial.)

<!-- visual:f7-1 -->

Figure 7.1 plots $\Delta f$ and the linear estimate against $k$. Notice that the two curves leave the origin together with the same slope $-0.6$, and that the vertical gap between them grows only like $k^2$.

> **Key idea: the total differential**
>
> $df = f_x\,dx + f_y\,dy + f_z\,dz$ is a relation between differentials. Substituting small numbers $\Delta x, \Delta y, \Delta z$ for $dx, dy, dz$ gives the tangent approximation $\Delta f \approx f_x\Delta x + f_y\Delta y + f_z\Delta z$. Never write $d$ where you mean $\Delta$, or the reverse.

## 7.3 Rules for handling differentials

Because $df$ is always built from partial derivatives, differentials obey rules that mirror the one-variable derivative rules. Let $u$ and $v$ stand for any quantities (variables or expressions) and $c$ for a constant.

| Rule | Why it holds |
|---|---|
| $d(c) = 0$ | all partial derivatives of a constant vanish |
| $d(u + v) = du + dv$ | $f = u + v$ has $f_u = f_v = 1$ |
| $d(cu) = c\,du$ | $f = cu$ has $f_u = c$ |
| $d(uv) = v\,du + u\,dv$ | $f = uv$ has $f_u = v$, $f_v = u$ |
| $d(u/v) = \dfrac{v\,du - u\,dv}{v^2}$ | $f = u/v$ has $f_u = 1/v$, $f_v = -u/v^2$ |
| $d(g(u)) = g'(u)\,du$ | one variable: $f_u = g'(u)$ |

Each rule is simply the total differential of a function of the variables $u, v$ (or of $u$ alone), evaluated for the particular function in the second column. When $u$ and $v$ are themselves expressions in other variables, using the rules relies on the substitution principle below. The last row recovers the one-variable formula the lecture recalls: from $x = \sin y$ one gets $dx = \cos y\,dy$, so $dy/dx = 1/\cos y$.

One further principle makes the notation powerful, and Lecture 11 uses it twice.

> **Substitution principle.** If $x$ is itself a function of other variables, say $x = x(u, v)$, then $dx = x_u\,du + x_v\,dv$. Substituting this into an expression for $dw$ in terms of $dx$ gives $dw$ in terms of $du$ and $dv$.

Why is this legal? The honest answer is that it follows from the chain rule, which we have not yet proved in the form needed. Sections 7.4 and 7.5 prove the chain rule from the tangent approximation alone, and Section 7.7 then closes the loop by showing that the substitution principle is the chain rule in different clothing. So there is no circularity: the approximation formula is the foundation, the chain rule the theorem, the differential notation the bookkeeping.

> **Worked example 7.2: a product from the differential rules**
>
> Estimate how the area $A = xy$ of a rectangle changes when $x = 8$ grows by $0.1$ and $y = 5$ shrinks by $0.2$.
>
> $dA = y\,dx + x\,dy = 5(0.1) + 8(-0.2) = 0.5 - 1.6 = -1.1$. The exact change is $8.1 \times 4.8 - 40 = 38.88 - 40 = -1.12$. The difference, $-0.02 = \Delta x\,\Delta y$, is exactly the second-order term the differential leaves out.

## 7.4 The chain rule for one parameter

### Statement

Suppose $w = f(x, y, z)$, where $f$ has continuous partial derivatives near the point in question (the smoothness of Section 5.9), and each of $x, y, z$ is a differentiable function of one variable $t$. Then $w$ is ultimately a function of $t$ alone, and

$$
\frac{dw}{dt} = \frac{\partial f}{\partial x}\frac{dx}{dt} + \frac{\partial f}{\partial y}\frac{dy}{dt} + \frac{\partial f}{\partial z}\frac{dz}{dt} ,
$$

with the partial derivatives evaluated at the point $(x(t), y(t), z(t))$. The straight $d$ on the left appears because, in the chain of computations $t \to (x, y, z) \to w$, the dependent variable $w$ has exactly one independent variable; with one independent variable a partial derivative and an ordinary derivative are the same thing (Lecture 11 makes the same remark when a student asks why one formula has straight d's).

Notation, once: $dx/dt$ is the ordinary derivative of the function $x(t)$; $\partial f/\partial x$ is the partial derivative of the function $f$. They are different kinds of object and are never cancelled against each other.

### Derivation from the tangent approximation

Lecture 11 gives a quick argument with differentials ("$dx = x'(t)\,dt$, plug in, divide by $dt$") and then says this is *not* how the chain rule is proved, since we should not yet put full trust in differentials. The proof it prefers uses the approximation of Section 5.8.

Fix a time $t$ and make a small time step $\Delta t$. During the step, $x$, $y$, $z$ change by $\Delta x$, $\Delta y$, $\Delta z$, and $w$ changes by $\Delta w$. The approximation formula holds for *any* small changes of the inputs, in particular for these:

$$
\Delta w \approx f_x\,\Delta x + f_y\,\Delta y + f_z\,\Delta z .
$$

Divide by the number $\Delta t$. This is division of ordinary numbers, so no new idea is involved:

$$
\frac{\Delta w}{\Delta t} \approx f_x\,\frac{\Delta x}{\Delta t} + f_y\,\frac{\Delta y}{\Delta t} + f_z\,\frac{\Delta z}{\Delta t} .
$$

Now let $\Delta t \to 0$. By the definition of the derivative, $\Delta w/\Delta t \to dw/dt$, and likewise $\Delta x/\Delta t \to dx/dt$, and so on. The partial derivatives $f_x, f_y, f_z$ are evaluated at the starting point and do not change as $\Delta t$ shrinks. The approximation sign becomes an equality in the limit, which is the chain rule. The same argument works for two variables (drop $z$) or thirty.

What makes the limit legitimate? Two ingredients. First, $x(t)$ is differentiable, hence continuous, so $\Delta x \to 0$ as $\Delta t \to 0$ and the approximation formula, which is only good for small changes of the inputs, applies. Second, the approximation formula needs the smoothness hypothesis of Section 5.9: $f$ must have *continuous* partial derivatives near the point. A complete epsilon-delta proof would turn "$\approx$" into an explicit error bound; the course (like our Section 5.9) does not do that, so we state the hypotheses and use the result. Almost every function in this chapter is smooth wherever it is defined.

<!-- visual:i7-1 -->

The interactive below lets you watch the limit happen. For the bug on the plate (Worked example 7.4) it shows the true difference quotient $\Delta T/\Delta t$ and the "approximation" side of the formula as you shrink $\Delta t$; both close in on the chain-rule value.

> **Worked example 7.3: a space curve and a polynomial-trig function**
>
> Let $w = x^2 y + z^3$ with $x = \cos t$, $y = \sin t$, $z = t$. Find $dw/dt$ and evaluate it at $t = \pi/2$.
>
> The partial derivatives are $w_x = 2xy$, $w_y = x^2$, $w_z = 3z^2$. The derivatives of the inputs are $x' = -\sin t$, $y' = \cos t$, $z' = 1$. The chain rule gives
>
> $\dfrac{dw}{dt} = 2xy(-\sin t) + x^2(\cos t) + 3z^2(1)$.
>
> Leave it in this mixed form and evaluate at $t = \pi/2$: there $x = 0$, $y = 1$, $z = \pi/2$, $\cos t = 0$, $\sin t = 1$. So $dw/dt = 0 + 0 + 3(\pi/2)^2 = 3\pi^2/4 \approx 7.402$.
>
> **Check by substituting first.** $w(t) = \cos^2 t\,\sin t + t^3$, so $w'(t) = -2\cos t\,\sin^2 t + \cos^3 t + 3t^2$ by the product rule. At $t = \pi/2$ this is $0 + 0 + 3\pi^2/4$. The two methods agree.

> **Worked example 7.4: the bug on the hot plate**
>
> The plate's temperature is $T(x, y) = 90\,e^{-(x^2 + y^2)/4}$ degrees, and the bug follows $x = t$, $y = t^2$. How fast does the temperature it feels change at $t = 1$?
>
> Partial derivatives: $T_x = -\tfrac{x}{2}\,T$ and $T_y = -\tfrac{y}{2}\,T$. Velocity: $x' = 1$, $y' = 2t$. The chain rule gives
>
> $\dfrac{dT}{dt} = T_x\,x' + T_y\,y' = -\dfrac{T}{2}\,(x + 2t\,y)$.
>
> Along the path, $x = t$ and $y = t^2$, so $x + 2ty = t + 2t^3$ and $T = 90\,e^{-(t^2 + t^4)/4}$. Hence
>
> $\dfrac{dT}{dt} = -\dfrac{T}{2}\,(t + 2t^3)$.
>
> At $t = 1$: $T = 90\,e^{-1/2} = 54.588$, so $dT/dt = -\tfrac{54.588}{2}\cdot 3 = -81.88$ degrees per time unit. The bug is at $(1, 1)$ and is cooling quickly.
>
> At $t = 0$ the bug is at the origin, the hottest point, and $dT/dt = 0$. At $t = 2$ (position $(2, 4)$, $T = 90\,e^{-5} = 0.606$) the rate is $-\tfrac{0.606}{2}\cdot 18 = -5.458$: far from the peak the plate is nearly flat.
>
> **Numerical check.** The difference quotient over the step from $t = 1$ to $t = 1.001$ is $-81.916$, close to $-81.88$. The small gap is proportional to the step $\Delta t$: it comes from the second-order term of $\Delta T$, divided by $\Delta t$.

<!-- visual:f7-2 -->

Figure 7.2 draws the level curves of $T$ (circles centred on the origin) with the bug's path across them. Read it this way: where the path crosses level curves quickly and in the direction of falling temperature, $dT/dt$ is large and negative; where the path runs *along* a level curve it is zero.

### Check against single-variable rules: product and quotient

Lecture 11 offers an application worth seeing, because it shows the new rule contains the old ones. Take $f(u, v) = uv$ with $u = u(t)$, $v = v(t)$. Then $f_u = v$ and $f_v = u$, and the chain rule reads

$$
\frac{d(uv)}{dt} = v\,\frac{du}{dt} + u\,\frac{dv}{dt} ,
$$

which is the product rule. For $g(u, v) = u/v$ we have $g_u = 1/v$ and $g_v = -u/v^2$, so

$$
\frac{d}{dt}\Big(\frac{u}{v}\Big) = \frac{1}{v}\frac{du}{dt} - \frac{u}{v^2}\frac{dv}{dt} = \frac{v\,u' - u\,v'}{v^2} ,
$$

the quotient rule. (The lecture also notes that this is a roundabout derivation, but a valid one.)

> **Warning: what the chain rule needs.** The formula requires $f$ to be smooth at the point and $x(t)$, $y(t)$, $z(t)$ to be differentiable. It also needs $w$ to depend on $t$ *only through* $x$, $y$, $z$. If $w = f(x, y, t)$ also contains $t$ explicitly, add a term $\partial f/\partial t$; this is the situation where the notation becomes ambiguous, and Chapter 9 treats it carefully.

## 7.5 The chain rule with more variables

### The problem

Now let the intermediate variables depend on *several* independent variables. Suppose

$$
w = f(x, y), \qquad x = x(u, v), \qquad y = y(u, v).
$$

The chain of computations is $(u, v) \to (x, y) \to w$. Following the course's vocabulary, $w$ is the **dependent variable**, $u$ and $v$ are the **independent variables**, and $x$ and $y$ are the **intermediate variables**. Since $w$ is a function of $x$ and $y$ it has partial derivatives $\partial w/\partial x$ and $\partial w/\partial y$. Since it is ultimately a function of $u$ and $v$ it also has $\partial w/\partial u$ and $\partial w/\partial v$. The chain rule connects the two sets.

> **Theorem 7.1 (chain rule, two intermediate and two independent variables)**
>
> If $f$ is smooth (continuous partial derivatives) and $x(u, v)$, $y(u, v)$ have partial derivatives, then, with $\partial w/\partial x$ and $\partial w/\partial y$ evaluated at the point $(x(u, v), y(u, v))$,
>
> $\dfrac{\partial w}{\partial u} = \dfrac{\partial w}{\partial x}\dfrac{\partial x}{\partial u} + \dfrac{\partial w}{\partial y}\dfrac{\partial y}{\partial u}$
>
> $\dfrac{\partial w}{\partial v} = \dfrac{\partial w}{\partial x}\dfrac{\partial x}{\partial v} + \dfrac{\partial w}{\partial y}\dfrac{\partial y}{\partial v}$

**Proof.** The proof in the course notes starts, as before, from the tangent approximation at a point $(x_0, y_0)$:

$$
\Delta w \approx w_x\,\Delta x + w_y\,\Delta y ,
$$

with $w_x$ and $w_y$ evaluated at $(x_0, y_0)$. To find $\partial w/\partial u$ we vary $u$ and hold $v$ constant. Divide by $\Delta u$:

$$
\frac{\Delta w}{\Delta u} \approx w_x\,\frac{\Delta x}{\Delta u} + w_y\,\frac{\Delta y}{\Delta u} .
$$

Holding $v$ fixed, $\Delta w/\Delta u \to \partial w/\partial u$, $\Delta x/\Delta u \to \partial x/\partial u$ and $\Delta y/\Delta u \to \partial y/\partial u$ as $\Delta u \to 0$. These are precisely the definitions of partial derivatives (Section 5.5): a ratio of changes with one variable moving and the others frozen. The limit gives the first formula. Holding $u$ fixed and dividing by $\Delta v$ gives the second. $\blacksquare$

If $w$ depends on more intermediate variables, there are simply more terms; the proof is word for word the same.

### Why the formula has this shape

Lecture 11 explains the structure in plain words, and the explanation is worth learning because it lets you rebuild the formula without memorising it. We ask how $w$ responds to $u$. What does $w$ depend on? On $x$ and $y$. So the formula contains $\partial w/\partial x$ and $\partial w/\partial y$. Why does $x$ matter for $u$? Because $x$ depends on $u$, at rate $\partial x/\partial u$; a nudge of $u$ moves $x$ by that rate, and the moved $x$ moves $w$ at rate $\partial w/\partial x$, so the effect of the $x$-route is the product of the two rates. The same story holds for the $y$-route. When $u$ changes, *both* $x$ and $y$ change at once, so the total effect on $w$ is the **sum** of the two route effects.

Two-lane analogy: two roads lead from the town $u$ to the town $w$ (one through $x$, one through $y$). The total traffic is the sum of the traffic along the roads, and the traffic along each road is a product of the rates of its segments. Where the analogy fails: traffic is always positive; the rates here can be negative, so the contributions from the two routes can partly cancel.

### The wrong simplification

The formula invites an illegal temptation. In $\partial w/\partial x \cdot \partial x/\partial u$ the symbols $\partial x$ look like they cancel. If you cancel both, you get "$\partial w/\partial u = \partial w/\partial u + \partial w/\partial u$", which is false whenever $\partial w/\partial u \neq 0$. As Lecture 11 puts it, these are *partial* derivatives, not total derivatives, so the cancellations that work for straight $d$'s are not legal. Each $\partial w/\partial x$ is a single indivisible symbol meaning "the rate of change of $w$ with respect to $x$ with $y$ held fixed". The curly $\partial$ is the reminder: *no simplifications*. (Only in the one-variable chain rule with a *single* intermediate variable, $\frac{dw}{dx}\frac{dx}{dt}$, does "cancelling $dx$" give the right answer, and even there it is a mnemonic, not a proof. As soon as there are two or more intermediate variables, even with one parameter $t$ as in Section 7.4, the same cancellation fails: it would turn $f_x\,\frac{dx}{dt} + f_y\,\frac{dy}{dt} + f_z\,\frac{dz}{dt}$ into $3\,\frac{dw}{dt}$.) The lecture adds one more remark about notation: "curly $f$" does not exist on its own; only $\partial f/\partial(\text{something})$ means anything.

> **Worked example 7.5: two intermediate variables, two independent variables**
>
> Let $w = x^2 y - y^2$ with $x = u^2 - v$ and $y = uv$. Find $\partial w/\partial u$ and $\partial w/\partial v$ at $(u, v) = (2, 1)$.
>
> *The chain of computations.* At $(u, v) = (2, 1)$: $x = 4 - 1 = 3$ and $y = 2$.
>
> *Partials of $w$ with respect to the intermediates:* $w_x = 2xy = 12$ and $w_y = x^2 - 2y = 9 - 4 = 5$ at $(x, y) = (3, 2)$.
>
> *Partials of the intermediates:* $x_u = 2u = 4$, $x_v = -1$, $y_u = v = 1$, $y_v = u = 2$.
>
> *Chain rule:*
>
> $w_u = w_x x_u + w_y y_u = 12\cdot 4 + 5\cdot 1 = 53$.
>
> $w_v = w_x x_v + w_y y_v = 12\cdot(-1) + 5\cdot 2 = -2$.
>
> **Check by substituting.** Eliminating $x$ and $y$ gives $w = (u^2 - v)^2 uv - u^2 v^2$, whose derivatives are $w_u = 5u^4 v - 6u^2 v^2 - 2uv^2 + v^3$ and $w_v = u^5 - 4u^3 v - 2u^2 v + 3uv^2$. At $(2, 1)$ these are $80 - 24 - 4 + 1 = 53$ and $32 - 32 - 8 + 6 = -2$. They agree. A numerical check: $w(2, 1) = 14$ and $w(2.01, 1) = 14.5367$, so the difference quotient is $53.67$ (close to $53$, with the usual first-order gap), and $w(2, 1.01)$ gives a quotient of $-2.14$ (close to $-2$).

Notice that we never had to write the answer in terms of $u$ and $v$ alone. The course makes this point: it is often fine to leave the variables mixed, because to evaluate at a given $(u, v)$ you just compute $x$ and $y$ first, as above.

<!-- visual:i7-2 -->

The second interactive lets you choose $(u, v)$ and see the two route contributions to $\partial w/\partial u$ and $\partial w/\partial v$ separately, alongside a finite-difference check. At the default $(2, 1)$ you will see the numbers of Worked example 7.5.

## 7.6 Bookkeeping: dependency trees and matrices

### The dependency tree

The recitation for this session recommends drawing a **dependency graph** before differentiating. Put the dependent variable at the top, its inputs below, and *their* inputs below those, joining each variable to the variables it directly depends on. For Worked example 7.5:

<!-- visual:f7-3 -->

The rule for reading it, in the recitation's words: to find $\partial w/\partial u$, trace *every* path from $w$ down to $u$. Each path contributes a term. Along a path, multiply the partial derivatives written on its edges. Add the terms. In the figure there are two paths to $u$ ($w \to x \to u$ and $w \to y \to u$), so two terms, matching Theorem 7.1. The same tree read downwards to $v$ gives $\partial w/\partial v$.

The tree answers the questions that cause most mistakes: *which variables are intermediate? How many terms are there? Which partial derivative belongs on which edge?* Edges carry only the partial derivative of the upper variable with respect to the lower variable it *directly* depends on.

### Matrix form

The formulas of Theorem 7.1 are a row of two numbers times a $2 \times 2$ table. Arrange the partial derivatives of the intermediates as a matrix:

$$
\begin{bmatrix} w_u & w_v \end{bmatrix}
=
\begin{bmatrix} w_x & w_y \end{bmatrix}
\begin{bmatrix} x_u & x_v \\ y_u & y_v \end{bmatrix} .
$$

Multiplying the row by the matrix (Chapter 3) gives $w_u = w_x x_u + w_y y_u$ in the first slot and $w_v = w_x x_v + w_y y_v$ in the second. This is not a new theorem, only the same one written compactly; the $2 \times 2$ matrix of partials of $(x, y)$ with respect to $(u, v)$ is the *Jacobian matrix*, which Chapter 11 studies in its own right.

For Worked example 7.5 the numbers are

$$
\begin{bmatrix} 12 & 5 \end{bmatrix}
\begin{bmatrix} 4 & -1 \\ 1 & 2 \end{bmatrix}
= \begin{bmatrix} 12\cdot 4 + 5\cdot 1 & 12\cdot(-1) + 5\cdot 2 \end{bmatrix}
= \begin{bmatrix} 53 & -2 \end{bmatrix} .
$$

The matrix version pays off when the number of variables grows, because the pattern is always "row of partials of $w$, times matrix of partials of the intermediates". With three intermediates $(x, y, z)$ and two independent variables the matrix is $3 \times 2$ and the row has three entries.

> **Worked example 7.6: three intermediate variables**
>
> Let $w = xy + yz + zx$ with $x = u + v$, $y = u - v$, $z = uv$. Find $w_u$ and $w_v$ at $(u, v) = (1, 2)$.
>
> At $(1, 2)$: $x = 3$, $y = -1$, $z = 2$. The partials of $w$ are $w_x = y + z = 1$, $w_y = x + z = 5$, $w_z = x + y = 2$. The matrix of partials of the intermediates is
>
> $\begin{bmatrix} x_u & x_v \\ y_u & y_v \\ z_u & z_v \end{bmatrix} = \begin{bmatrix} 1 & 1 \\ 1 & -1 \\ v & u \end{bmatrix} = \begin{bmatrix} 1 & 1 \\ 1 & -1 \\ 2 & 1 \end{bmatrix}$.
>
> Then $\begin{bmatrix} w_u & w_v \end{bmatrix} = \begin{bmatrix} 1 & 5 & 2 \end{bmatrix}\begin{bmatrix} 1 & 1 \\ 1 & -1 \\ 2 & 1 \end{bmatrix} = \begin{bmatrix} 1 + 5 + 4 & 1 - 5 + 2 \end{bmatrix} = \begin{bmatrix} 10 & -2 \end{bmatrix}$.
>
> **Check.** Substituting first, $xy + z(x + y) = (u^2 - v^2) + uv\cdot 2u = u^2 - v^2 + 2u^2 v$, so $w_u = 2u + 4uv = 2 + 8 = 10$ and $w_v = -2v + 2u^2 = -4 + 2 = -2$. Numerically $w(1, 2) = 1$, and finite differences with step $0.01$ give $10.05$ and $-2.01$.

### Longer chains

Lecture 11 answers a student's question: what if $u$ and $v$ themselves depend on yet another variable? Then you continue: use the chain rule once to pass from $(u, v)$ to the new variable, and plug in the formulas for $w_u$ and $w_v$. "You can always arrange to use one chain rule at a time." In the matrix language, a longer chain is a row times several matrices, one matrix per level.

> **Worked example 7.7: a chain of three levels**
>
> Let $w = x^2 y$, with $x = uv$, $y = u + v$, and $u = s^2$, $v = s + 1$. Find $dw/ds$ at $s = 1$.
>
> At $s = 1$: $u = 1$, $v = 2$, $x = 2$, $y = 3$. First level: $w_x = 2xy = 12$, $w_y = x^2 = 4$. Second level: $x_u = v = 2$, $x_v = u = 1$, $y_u = y_v = 1$. So
>
> $w_u = 12\cdot 2 + 4\cdot 1 = 28$, $\quad w_v = 12\cdot 1 + 4\cdot 1 = 16$.
>
> Third level: $du/ds = 2s = 2$, $dv/ds = 1$. Since $w$ now depends on $s$ only through $u$ and $v$,
>
> $\dfrac{dw}{ds} = w_u\,\dfrac{du}{ds} + w_v\,\dfrac{dv}{ds} = 28\cdot 2 + 16\cdot 1 = 72$.
>
> **Check.** Substituting everything gives $w = u^2 v^2 (u + v)$ with $u = s^2$, $v = s + 1$, i.e. $w = s^4 (s + 1)^2 (s^2 + s + 1)$; the derivative at $s = 1$ is $72$.

## 7.7 The method of total differentials

The recitation attached to this session solves the same problem two ways, and the lecturer's remark about which to prefer is useful: the chain rule is the quickest ("I definitely think it's the quickest ... if I'm taking an exam"), whereas total differentials involve more work but are "more conceptually straightforward" because after the differentiation step it is only algebra.

The setting: $z = x^2 + y^2$ with $x = u^2 - v^2$ and $y = uv$. We want $\partial z/\partial u$.

**Step 1: the differential of each variable in terms of its inputs.**

$$
dz = 2x\,dx + 2y\,dy, \qquad dx = 2u\,du - 2v\,dv, \qquad dy = v\,du + u\,dv .
$$

**Step 2: substitute** $dx$ and $dy$ into $dz$ (the substitution principle of Section 7.3):

$$
dz = 2x\,(2u\,du - 2v\,dv) + 2y\,(v\,du + u\,dv) .
$$

**Step 3: collect** the terms in $du$ and in $dv$:

$$
dz = (4xu + 2yv)\,du + (-4xv + 2yu)\,dv .
$$

**Step 4: read off.** On the other hand, $dz = z_u\,du + z_v\,dv$ by the definition of the total differential. Two expressions of the form (something)$\,du\,+\,$(something)$\,dv$ are equal, and $du$ and $dv$ are independent placeholders, so the coefficients must agree:

$$
\frac{\partial z}{\partial u} = 4xu + 2yv, \qquad \frac{\partial z}{\partial v} = -4xv + 2yu .
$$

Why must the coefficients agree? Because $z_u$ is *defined* as the rate of change of $z$ when $u$ moves and $v$ stays put; set $dv = 0$ in the identity and what remains is $dz = (\text{coefficient of } du)\,du$. This is the argument the lecture gives.

The chain rule gives the same: $z_u = z_x x_u + z_y y_u = 2x\cdot 2u + 2y\cdot v$. The tree method and the differential method must agree because Step 2 is just the chain rule written out in full. Indeed, we can now close the loop promised in Section 7.3. With $w = f(x, y)$, Theorem 7.1 gives

$$
dw = w_u\,du + w_v\,dv = (w_x x_u + w_y y_u)\,du + (w_x x_v + w_y y_v)\,dv = w_x\,(x_u\,du + x_v\,dv) + w_y\,(y_u\,du + y_v\,dv) = w_x\,dx + w_y\,dy,
$$

which is exactly the statement that substituting $dx = x_u\,du + x_v\,dv$ and $dy = y_u\,du + y_v\,dv$ is legal.

> **Worked example 7.8: both methods at a point**
>
> For the system above evaluate at $(u, v) = (2, 1)$: $x = 4 - 1 = 3$ and $y = 2$.
>
> Either method (the formulas from Step 4, which the chain rule reproduces): $z_u = 4xu + 2yv = 4\cdot 3\cdot 2 + 2\cdot 2\cdot 1 = 24 + 4 = 28$ and $z_v = -4xv + 2yu = -12 + 8 = -4$.
>
> **Check by substituting.** $z = (u^2 - v^2)^2 + u^2 v^2$, so $z_u = 4u(u^2 - v^2) + 2uv^2 = 24 + 4 = 28$ and $z_v = -4v(u^2 - v^2) + 2u^2 v = -12 + 8 = -4$.
>
> At this point $dz = 28\,du - 4\,dv$; a step $(\Delta u, \Delta v) = (0.05, 0.1)$ is estimated to change $z$ by $1.4 - 0.4 = 1.0$.

The method of differentials takes more work when you want a single partial derivative: the computation also produced $\partial z/\partial v$, which was not asked for. Its strength is that, once the differentials are written down, there is no chain of partials to keep track of. It is also the right tool when variables are tied by relations rather than given by formulas, which is how Chapter 9 uses it.

## 7.8 Applications

### Rates of change on a surface

The bug of Section 7.4 is one case of a general fact: if $z = f(x, y)$ is the height of a landscape and you walk along a path $(x(t), y(t))$, then your height changes at the rate

$$
\frac{dz}{dt} = f_x\,\frac{dx}{dt} + f_y\,\frac{dy}{dt} .
$$

It is the slope in the $x$ direction times how fast you move in $x$, plus the slope in the $y$ direction times how fast you move in $y$. Walking along a level curve (a contour line) gives zero, since $f$ does not change; that is why the dot product with the "gradient" will matter in Chapter 8. Here we only use that the same sum is zero.

### Changing coordinates: polar form

In Lecture 11 the closing example is the switch between rectangular and polar coordinates. A function $f(x, y)$ is expressed through $x = r\cos\theta$, $y = r\sin\theta$. The independent variables are $r$ and $\theta$, the intermediate ones $x$ and $y$, with

$$
x_r = \cos\theta, \quad x_\theta = -r\sin\theta, \quad y_r = \sin\theta, \quad y_\theta = r\cos\theta .
$$

The chain rule yields

$$
f_r = f_x\cos\theta + f_y\sin\theta, \qquad f_\theta = -r\sin\theta\,f_x + r\cos\theta\,f_y ,
$$

or in matrix form $\begin{bmatrix} f_r & f_\theta \end{bmatrix} = \begin{bmatrix} f_x & f_y \end{bmatrix}\begin{bmatrix} \cos\theta & -r\sin\theta \\ \sin\theta & r\cos\theta \end{bmatrix}$. The lecture states the first of these. Why would we want them? Because a function may have a simple formula in one set of coordinates while the question is posed in the other. Substituting formulas can get messy: going from $(x, y)$ to $(r, \theta)$ needs $\theta$ as an arctangent of $y/x$ (with care about the quadrant), and the lecture's point is that you need not substitute such expressions everywhere. The chain rule relates the derivatives in the two coordinate systems using only the rates $x_r, x_\theta, y_r, y_\theta$.

<!-- visual:f7-4 -->

Figure 7.4 shows what the formulas mean geometrically. At the point $(r, \theta)$, moving $r$ by a small amount moves the point radially, a unit speed in direction $(\cos\theta, \sin\theta)$; moving $\theta$ by a small amount moves it along the circle at speed $r$, in direction $(-\sin\theta, \cos\theta)$. Each formula says: the rate of change of $f$ is the rate along $x$ times the $x$-component of that motion, plus the same for $y$.

> **Worked example 7.9: the harmonic cubic in polar form**
>
> Let $F(x, y) = x^3 - 3xy^2$. Then $F_x = 3x^2 - 3y^2$ and $F_y = -6xy$. By the formulas above, with $x = r\cos\theta$ and $y = r\sin\theta$,
>
> $F_r = 3r^2(\cos^2\theta - \sin^2\theta)\cos\theta - 6r^2\cos\theta\sin\theta\,\sin\theta = 3r^2\,[\cos 2\theta\cos\theta - \sin 2\theta\sin\theta] = 3r^2\cos 3\theta$,
>
> $F_\theta = -3r^3\,[\cos 2\theta\sin\theta + \sin 2\theta\cos\theta] = -3r^3\sin 3\theta$.
>
> **Check.** In polar form $F = r^3(\cos^3\theta - 3\cos\theta\sin^2\theta) = r^3\cos 3\theta$, whose $r$- and $\theta$-derivatives are $3r^2\cos 3\theta$ and $-3r^3\sin 3\theta$. At $(r, \theta) = (2, \pi/4)$: $F_r = 12\cos(3\pi/4) = -6\sqrt 2 \approx -8.485$ and $F_\theta = -24\sin(3\pi/4) = -12\sqrt 2 \approx -16.97$. A finite-difference estimate of $F_r$ with step $0.001$ gives $-8.4895$.

### Beyond the course: error propagation

*Beyond the course:* a standard use of the total differential is estimating how measurement errors combine. For a cylinder, $V = \pi r^2 h$, the differential gives $dV = 2\pi r h\,dr + \pi r^2\,dh$, and dividing by $V$,

$$
\frac{dV}{V} = 2\,\frac{dr}{r} + \frac{dh}{h} .
$$

Relative errors add, with the radius counted twice. If $r = 3$ cm is measured to within $0.5\%$ and $h = 10$ cm to within $1\%$, then in the worst case the relative error in $V = 90\pi \approx 282.7\ \text{cm}^3$ is about $2(0.5) + 1 = 2.0\%$. The exact worst case is $1.005^2 \times 1.01 - 1 = 2.0125\%$. (Adding the absolute values assumes the errors conspire; independent errors typically partly cancel.)

## 7.9 Hypotheses, pitfalls and a source erratum

1. **Smoothness.** The proof used the approximation formula, so it needs continuous partial derivatives of $f$ (Section 5.9). Existence of the partial derivatives at a point is not enough.
2. **Direct dependence only.** In the tree, each variable's partial derivatives are taken with respect to the variables it depends on *directly*. Do not differentiate $w$ with respect to $u$ if $w$ is given in terms of $x$ and $y$.
3. **Straight versus curly.** Use $d$ only when the dependent variable has exactly one independent variable. Otherwise use $\partial$, and never cancel.
4. **Ambiguous notation.** The notes warn that dependent and independent variables often have to be figured out from context, with thermodynamics ($P, T, V, U, S$, any two of which may be taken as independent) as the example. The symbol $\partial w/\partial x$ can mean different things depending on what else is held fixed; Chapter 9 makes this precise.
5. **$d$ is not $\Delta$.** Differentials are placeholders; numbers $\Delta x$ are what you put in them.
6. **Do not distrust a correct answer for being messy.** The answer may mix $x, y$ with $u, v$. You may evaluate it at a point by first computing the intermediate values.

A note on the written example in the course notes (Chain rule): it takes $w = x^2 y + y^2 + x$ with $x = u^2 v$, $y = uv^2$, and at $(u, v) = (1, 2)$ it evaluates the formula for $\partial w/\partial u$. The partials are $w_x = 2xy + 1$, $w_y = x^2 + 2y$ and the intermediate values are $x = 2$, $y = 4$. Then $2xy + 1 = 17$ and $x^2 + 2y = 12$, while $x_u = 2uv = 4$ and $y_u = v^2 = 4$, so $w_u = 17\cdot 4 + 12\cdot 4 = 116$. The extracted text of the notes prints "(5)(4) + (12)(4) = 68", whose first factor $5$ is not $2xy + 1 = 17$. Whether that is a typo in the original or an extraction artefact we cannot tell; we report only what we computed, $116$, and Exercise 7 checks it independently by substituting first.

## 7.10 Exercises

1. **(Concept)** Let $f(x, y) = xy^2$ at the point $(2, 3)$. (a) Write the total differential $df$ at that point. (b) Put $\Delta x = 0.1$, $\Delta y = -0.05$ into it. (c) Compute the exact change $\Delta f$ and the error of the estimate. (d) In one sentence, say why $df$ and $\Delta f$ are different kinds of object.
2. **(Computation)** (Adapted from the Chain Rule and Total Differentials problem set.) Find the total differential of $w = z\,e^{x+y}$ at $(0, 0, 1)$, and use it to estimate $w(0.1, -0.05, 1.02) - w(0, 0, 1)$. Compare with the exact change.
3. **(Computation)** (Adapted from the same set.) With $w = z\,e^{x+y}$ and $x = t$, $y = t^2$, $z = t^3$, compute $dw/dt$ with the chain rule and evaluate it at $t = 2$.
4. **(Computation)** (Adapted from Worked Example: Chain Rule and Total Differentials.) (a) Find the total differential of $w = x^3 yz + xy + z + 3$ at $(1, 2, 3)$. (b) If $x = 3\cos t$, $y = 3\sin t$, $z = 2t$, find $dw/dt$ at $t = \pi/2$ *without* substituting into $w$ first.
5. **(Application)** (Adapted from Problems: Chain Rule.) The temperature on a plate is $T = 100\,e^{-(x^2 + y^2)}$ and a bug follows $x = t\cos 2t$, $y = t\sin 2t$. (a) Find $dT/dt$ by the chain rule and simplify it. (b) Evaluate it at $t = 1$. (c) Describe the level curves of $T$ and the bug's path in a sentence.
6. **(Computation)** (Adapted from Problems: Chain Rule.) Suppose $w = f(x, y)$ with $x = t^2$, $y = t^3$, and at $(x, y) = (1, 1)$ you know $\partial w/\partial x = 3$ and $\partial w/\partial y = 1$. Compute $dw/dt$ at $t = 1$. Why is no formula for $f$ needed?
7. **(Computation)** (From the course notes' example.) Let $w = x^2 y + y^2 + x$ with $x = u^2 v$, $y = uv^2$. Find $\partial w/\partial u$ and $\partial w/\partial v$ at $(u, v) = (1, 2)$ with the chain rule, and then check both by substituting $x$ and $y$ into $w$ first.
8. **(Computation)** Let $w = x/y$ with $x = u + v^2$ and $y = uv$. Find $\partial w/\partial u$ and $\partial w/\partial v$ at $(u, v) = (2, 1)$.
9. **(Computation)** Let $w = \sin(xy)$ with $x = u^2 + v$ and $y = u - v$. Find $\partial w/\partial u$ and $\partial w/\partial v$ at $(u, v) = (1, 0)$.
10. **(Computation)** Let $w = x^2 + yz$ with $x = uv$, $y = u - v$, $z = u + v$. Use the matrix form of the chain rule to find $\partial w/\partial u$ and $\partial w/\partial v$ at $(u, v) = (2, 1)$, then check by substitution.
11. **(Computation)** (Adapted from Problems: Chain Rule Practice.) Let $w = (x^2 + y^2)\,xy$ with $x = r\cos\theta$, $y = r\sin\theta$. (a) Find $\partial w/\partial r$ by the chain rule. (b) Find the total differential $dw$ in terms of $dr$ and $d\theta$. (c) Evaluate $\partial w/\partial r$ and $\partial w/\partial\theta$ at $(r, \theta) = (2, \pi/4)$.
12. **(Proof)** Let $w = f(x, y)$ with $x = u + v$ and $y = u - v$. Prove that $w_u\,w_v = f_x^2 - f_y^2$. Check it for $f = xy$.
13. **(Proof)** With $x = r\cos\theta$, $y = r\sin\theta$ and $r \neq 0$, prove that $f_x^2 + f_y^2 = f_r^2 + \dfrac{1}{r^2}f_\theta^2$. Check it for $F = x^3 - 3xy^2$ (Worked example 7.9).
14. **(Application)** A wave of fixed shape moving to the right with speed $c$ has the form $w(x, t) = g(x - c\,t)$, for any differentiable function $g$ of one variable. (a) Use the chain rule to show that $w_t + c\,w_x = 0$. (b) Verify directly for $g(s) = s^2$ and $c = 3$.
15. **(Application)** The kinetic energy of a body is $E = \tfrac12 m v^2$. (a) Use differentials to express $dE/E$ in terms of $dm/m$ and $dv/v$. (b) If $m = 2$ kg is known to within $1\%$ and $v = 10$ m/s to within $3\%$, what is the worst-case relative error of $E$ to first order, and how does it compare with the exact worst case?
16. **(Concept)** True or false? Give a reason or a counterexample. (a) For small changes, $df$ and $\Delta f$ are the same number. (b) If $w = f(x, y)$ and $x$, $y$ depend on $u$ and $v$, then $w_u = w_x x_u$. (c) If a path runs along a level curve of $f$, then $df/dt = 0$ along it. (d) "Cancelling" $\partial x$ and $\partial y$ in the chain rule proves $w_u = 2\,w_u$.
17. **(Concept)** Let $w = xy$ with $x = uv$ and $y = u/v$ ($u \neq 0$, $v \neq 0$). (a) Use the chain rule to compute $w_u$ and $w_v$. (b) Substitute first and recompute. (c) Explain why $w_v$ comes out as $0$ even though $w_x$ and $w_y$ are not zero.
18. **(Computation)** Return to the bug of Worked example 7.4 ($T = 90\,e^{-(x^2 + y^2)/4}$, $x = t$, $y = t^2$) at $t = 1$. For the step $\Delta t = 0.1$ compute (a) the true difference quotient $\Delta T/\Delta t$ and (b) the right side of the "divided approximation", $T_x\,\Delta x/\Delta t + T_y\,\Delta y/\Delta t$ with $T_x$, $T_y$ taken at $t = 1$. (c) Compare both with the chain-rule value $-81.88$.

### Solutions

> **Solution 7.1**
>
> (a) $f_x = y^2 = 9$ and $f_y = 2xy = 12$ at $(2, 3)$, so $df = 9\,dx + 12\,dy$.
>
> (b) With $\Delta x = 0.1$, $\Delta y = -0.05$: $9(0.1) + 12(-0.05) = 0.9 - 0.6 = 0.3$.
>
> (c) $f(2.1, 2.95) = 2.1 \times 2.95^2 = 2.1 \times 8.7025 = 18.27525$, and $f(2, 3) = 18$, so $\Delta f = 0.27525$. The error is $\Delta f - 0.3 = -0.02475$.
>
> (d) $\Delta f$ is a number once the changes are chosen; $df$ is an equation between the symbols $df$, $dx$, $dy$ that becomes the number $0.3$ only when numbers are put into the placeholders $dx$, $dy$.

> **Solution 7.2**
>
> $w_x = z\,e^{x+y}$, $w_y = z\,e^{x+y}$, $w_z = e^{x+y}$. At $(0, 0, 1)$ each equals $1$, so $dw = dx + dy + dz$.
>
> Estimate with $(\Delta x, \Delta y, \Delta z) = (0.1, -0.05, 0.02)$: $0.1 - 0.05 + 0.02 = 0.07$.
>
> Exact: $w(0.1, -0.05, 1.02) = 1.02\,e^{0.05} = 1.02 \times 1.051271 = 1.072297$, so $\Delta w = 0.07230$. The estimate is low by $0.0023$, about $3\%$ of the change.

> **Solution 7.3**
>
> $\dfrac{dw}{dt} = w_x x' + w_y y' + w_z z' = z e^{x+y}(1) + z e^{x+y}(2t) + e^{x+y}(3t^2)$.
>
> At $t = 2$: $x = 2$, $y = 4$, $z = 8$, so $e^{x+y} = e^6$ and $dw/dt = 8e^6 + 8e^6\cdot 4 + e^6\cdot 12 = (8 + 32 + 12)e^6 = 52\,e^6 \approx 2.098 \times 10^4$.
>
> Check by substituting: $w = t^3\,e^{t + t^2}$, $w' = e^{t+t^2}\,[3t^2 + t^3(1 + 2t)]$; at $t = 2$ this is $e^6\,[12 + 8\cdot 5] = 52\,e^6$.

> **Solution 7.4**
>
> (a) $w_x = 3x^2 yz + y = 18 + 2 = 20$, $w_y = x^3 z + x = 3 + 1 = 4$, $w_z = x^3 y + 1 = 3$ at $(1, 2, 3)$. So $dw = 20\,dx + 4\,dy + 3\,dz$.
>
> (b) $\dfrac{dw}{dt} = (3x^2 yz + y)(-3\sin t) + (x^3 z + x)(3\cos t) + (x^3 y + 1)(2)$. At $t = \pi/2$: $x = 0$, $y = 3$, $z = \pi$, $\sin t = 1$, $\cos t = 0$. Then $w_x = 3$, $w_y = 0$, $w_z = 1$ and $dw/dt = 3(-3) + 0 + 1\cdot 2 = -7$.

> **Solution 7.5**
>
> (a) $T_x = -2x\,T$ and $T_y = -2y\,T$. With $x' = \cos 2t - 2t\sin 2t$ and $y' = \sin 2t + 2t\cos 2t$,
>
> $\dfrac{dT}{dt} = -2T\,(x x' + y y')$. Compute $x x' + y y' = t\cos 2t(\cos 2t - 2t\sin 2t) + t\sin 2t(\sin 2t + 2t\cos 2t) = t(\cos^2 2t + \sin^2 2t) + 2t^2(-\cos 2t\sin 2t + \sin 2t\cos 2t) = t$.
>
> Also $x^2 + y^2 = t^2$, so $T = 100\,e^{-t^2}$ along the path and $dT/dt = -200\,t\,e^{-t^2}$.
>
> (b) At $t = 1$: $-200/e \approx -73.58$.
>
> (c) The level curves are circles centred at the origin ($T$ depends only on $x^2 + y^2$). The bug is at distance $t$ from the origin at time $t$, spiralling outward, so it crosses every circle once and the temperature falls monotonically for $t > 0$. Check: $dT/dt = -200te^{-t^2}$ is negative for $t > 0$, which agrees.

> **Solution 7.6**
>
> $dw/dt = w_x x' + w_y y' = w_x(2t) + w_y(3t^2)$. At $t = 1$ the point is $(x, y) = (1, 1)$, where $w_x = 3$ and $w_y = 1$: $dw/dt = 3\cdot 2 + 1\cdot 3 = 9$.
>
> No formula for $f$ is needed because the chain rule uses only the two partial derivatives at the point and the velocity of the path.

> **Solution 7.7**
>
> At $(1, 2)$: $x = u^2 v = 2$, $y = uv^2 = 4$. $w_x = 2xy + 1 = 17$, $w_y = x^2 + 2y = 12$. $x_u = 2uv = 4$, $x_v = u^2 = 1$, $y_u = v^2 = 4$, $y_v = 2uv = 4$.
>
> $w_u = 17\cdot 4 + 12\cdot 4 = 116$, $\quad w_v = 17\cdot 1 + 12\cdot 4 = 65$.
>
> Substituting: $w = u^5 v^4 + u^2 v^4 + u^2 v$. Then $w_u = 5u^4 v^4 + 2uv^4 + 2uv = 80 + 32 + 4 = 116$ and $w_v = 4u^5 v^3 + 4u^2 v^3 + u^2 = 32 + 32 + 1 = 65$. Both agree.

> **Solution 7.8**
>
> At $(2, 1)$: $x = 3$, $y = 2$. $w_x = 1/y = \tfrac12$, $w_y = -x/y^2 = -\tfrac34$. $x_u = 1$, $x_v = 2v = 2$, $y_u = v = 1$, $y_v = u = 2$.
>
> $w_u = \tfrac12(1) - \tfrac34(1) = -\tfrac14$. $\quad w_v = \tfrac12(2) - \tfrac34(2) = 1 - \tfrac32 = -\tfrac12$.
>
> Check: $w = (u + v^2)/(uv) = 1/v + v/u$, so $w_u = -v/u^2 = -\tfrac14$ and $w_v = -1/v^2 + 1/u = -1 + \tfrac12 = -\tfrac12$.

> **Solution 7.9**
>
> At $(1, 0)$: $x = 1$, $y = 1$, $xy = 1$. $w_x = y\cos(xy) = \cos 1$, $w_y = x\cos(xy) = \cos 1$. $x_u = 2u = 2$, $x_v = 1$, $y_u = 1$, $y_v = -1$.
>
> $w_u = 2\cos 1 + \cos 1 = 3\cos 1 \approx 1.621$. $\quad w_v = \cos 1 - \cos 1 = 0$.

> **Solution 7.10**
>
> At $(2, 1)$: $x = 2$, $y = 1$, $z = 3$. $w_x = 2x = 4$, $w_y = z = 3$, $w_z = y = 1$. The matrix of partials of $(x, y, z)$ with respect to $(u, v)$ is $\begin{bmatrix} v & u \\ 1 & -1 \\ 1 & 1 \end{bmatrix} = \begin{bmatrix} 1 & 2 \\ 1 & -1 \\ 1 & 1 \end{bmatrix}$.
>
> $\begin{bmatrix} w_u & w_v \end{bmatrix} = \begin{bmatrix} 4 & 3 & 1 \end{bmatrix}\begin{bmatrix} 1 & 2 \\ 1 & -1 \\ 1 & 1 \end{bmatrix} = \begin{bmatrix} 4 + 3 + 1 & 8 - 3 + 1 \end{bmatrix} = \begin{bmatrix} 8 & 6 \end{bmatrix}$.
>
> Check: $w = u^2 v^2 + (u - v)(u + v) = u^2 v^2 + u^2 - v^2$, so $w_u = 2uv^2 + 2u = 4 + 4 = 8$ and $w_v = 2u^2 v - 2v = 8 - 2 = 6$.

> **Solution 7.11**
>
> (a) $w_x = 2x\cdot xy + (x^2 + y^2)y = 3x^2 y + y^3$ and $w_y = x^3 + 3xy^2$. With $x_r = \cos\theta$, $y_r = \sin\theta$: $w_r = (3x^2 y + y^3)\cos\theta + (x^3 + 3xy^2)\sin\theta$. Substituting $x = r\cos\theta$, $y = r\sin\theta$ turns this into $4r^3\cos\theta\sin\theta$. (Direct check: $w = r^4\cos\theta\sin\theta$, so $w_r = 4r^3\cos\theta\sin\theta$.)
>
> (b) $w = \tfrac12 r^4\sin 2\theta$, so $dw = 2r^3\sin 2\theta\,dr + r^4\cos 2\theta\,d\theta$. Via the chain rule, $w_\theta = (3x^2 y + y^3)(-r\sin\theta) + (x^3 + 3xy^2)(r\cos\theta)$, which simplifies to $r^4\cos 2\theta$, matching.
>
> (c) At $(2, \pi/4)$: $w_r = 2\cdot 8\cdot\sin(\pi/2) = 16$ and $w_\theta = 16\cos(\pi/2) = 0$. The second value is zero because $w = \tfrac12 r^4\sin 2\theta$ has its maximum in $\theta$ at $\pi/4$.

> **Solution 7.12**
>
> $x_u = 1$, $x_v = 1$, $y_u = 1$, $y_v = -1$. So $w_u = f_x + f_y$ and $w_v = f_x - f_y$. Multiplying, $w_u w_v = (f_x + f_y)(f_x - f_y) = f_x^2 - f_y^2$ (difference of squares). $\blacksquare$
>
> Check with $f = xy$: $w = (u+v)(u-v) = u^2 - v^2$, $w_u w_v = 2u(-2v) = -4uv$. And $f_x^2 - f_y^2 = y^2 - x^2 = (u-v)^2 - (u+v)^2 = -4uv$.

> **Solution 7.13**
>
> $f_r = f_x\cos\theta + f_y\sin\theta$ and $f_\theta = -r\sin\theta\,f_x + r\cos\theta\,f_y$, so $f_\theta/r = -f_x\sin\theta + f_y\cos\theta$. Then
>
> $f_r^2 + \dfrac{f_\theta^2}{r^2} = (f_x\cos\theta + f_y\sin\theta)^2 + (-f_x\sin\theta + f_y\cos\theta)^2$.
>
> Expanding, the cross terms are $2f_xf_y\cos\theta\sin\theta$ and $-2f_xf_y\sin\theta\cos\theta$, which cancel, leaving $f_x^2(\cos^2\theta + \sin^2\theta) + f_y^2(\sin^2\theta + \cos^2\theta) = f_x^2 + f_y^2$. $\blacksquare$
>
> Check with $F = x^3 - 3xy^2$: $F_x^2 + F_y^2 = 9(x^2 - y^2)^2 + 36x^2y^2 = 9(x^2 + y^2)^2 = 9r^4$. In polar form, $F_r^2 + F_\theta^2/r^2 = 9r^4\cos^2 3\theta + 9r^4\sin^2 3\theta = 9r^4$.

> **Solution 7.14**
>
> (a) Let $s = x - ct$, so $w = g(s)$. By the one-variable chain rule, with $s_x = 1$ and $s_t = -c$: $w_x = g'(s)$ and $w_t = -c\,g'(s)$. Therefore $w_t + c\,w_x = -c\,g'(s) + c\,g'(s) = 0$.
>
> (b) With $g(s) = s^2$ and $c = 3$: $w = (x - 3t)^2$, $w_t = -6(x - 3t)$, $w_x = 2(x - 3t)$, and $w_t + 3w_x = -6(x - 3t) + 6(x - 3t) = 0$.

> **Solution 7.15**
>
> (a) $dE = \tfrac12 v^2\,dm + m v\,dv$. Dividing by $E = \tfrac12 mv^2$: $\dfrac{dE}{E} = \dfrac{dm}{m} + 2\,\dfrac{dv}{v}$.
>
> (b) Worst case: $1\% + 2(3\%) = 7\%$. Exactly, the worst case is $1.01 \times 1.03^2 - 1 = 7.15\%$, so the first-order estimate is low by $0.15$ percentage points. (The mass counts once, the speed twice.)

> **Solution 7.16**
>
> (a) False. $\Delta f$ is a number; $df$ is a relation between differentials. Only after putting $\Delta x$, $\Delta y$ into the differential do you get a number, and that number approximates $\Delta f$ without equalling it (Solution 7.1: $0.3$ versus $0.27525$).
>
> (b) False in general. The $y$-route contributes $w_y y_u$ too. The statement holds only when $w_y y_u = 0$.
>
> (c) True: $f$ is constant on a level curve, so $\Delta f = 0$ for every step along it, and the chain rule value $f_x x' + f_y y'$ is $0$.
>
> (d) The "proof" is invalid. If cancelling were legal, the right side of the chain rule would become $w_u + w_u = 2w_u$, and $w_u = 2w_u$ is false whenever $w_u \neq 0$. The $\partial$ symbols are not quantities that can be cancelled; each partial derivative is a single symbol.

> **Solution 7.17**
>
> (a) $w_x = y = u/v$, $w_y = x = uv$. $x_u = v$, $x_v = u$, $y_u = 1/v$, $y_v = -u/v^2$.
>
> $w_u = \dfrac{u}{v}\cdot v + uv\cdot\dfrac{1}{v} = u + u = 2u$.
>
> $w_v = \dfrac{u}{v}\cdot u + uv\cdot\left(-\dfrac{u}{v^2}\right) = \dfrac{u^2}{v} - \dfrac{u^2}{v} = 0$.
>
> (b) $w = (uv)(u/v) = u^2$, so $w_u = 2u$ and $w_v = 0$.
>
> (c) Increasing $v$ raises $x = uv$ and lowers $y = u/v$ in exactly the proportions that keep the product $xy = u^2$ fixed. The two route contributions, $w_x x_v$ and $w_y y_v$, are equal and opposite. Each is nonzero; their sum is zero.

> **Solution 7.18**
>
> At $t = 1$: $T = 54.588$, $T_x = T_y = -\tfrac12 T = -27.294$. With $\Delta t = 0.1$: $x$ goes from $1$ to $1.1$ ($\Delta x = 0.1$), $y$ from $1$ to $1.21$ ($\Delta y = 0.21$).
>
> (a) $T(1.1, 1.21) = 90\,e^{-(1.21 + 1.4641)/4} = 90\,e^{-0.668525} = 46.12$, so $\Delta T/\Delta t = (46.12 - 54.588)/0.1 = -84.66$.
>
> (b) $T_x\,\Delta x/\Delta t + T_y\,\Delta y/\Delta t = -27.294\,(1 + 2.1) = -84.61$.
>
> (c) Both are within about $3.4\%$ of the chain-rule value $-81.88$. The two numbers $-84.66$ and $-84.61$ are very close to each other: the tangent approximation is accurate for this step. Both differ from the limit because $\Delta y/\Delta t = 2.1$ is not yet the velocity $y' = 2$, and the temperature itself changes over the step. Taking $\Delta t = 0.001$ gives $-81.92$.

## 7.11 Summary

The total differential $df = f_x\,dx + f_y\,dy + f_z\,dz$ packages all the partial derivatives of $f$ into one expression whose placeholders $dx$, $dy$, $dz$ are not numbers. Putting numbers $\Delta x$, $\Delta y$, $\Delta z$ in their place gives the tangent approximation to $\Delta f$, accurate to first order. Differentials obey the sum, product, quotient and function rules.

Everything else follows from the approximation. Divide it by $\Delta t$ and take the limit: the chain rule for one parameter. Divide it by $\Delta u$ with $v$ fixed: the chain rule for several. In both, the rate of change of $w$ is a sum over the routes by which the independent variable can reach $w$, each route contributing a product of partial derivatives.

- $\dfrac{dw}{dt} = w_x x' + w_y y' + w_z z'$ when $w = f(x, y, z)$ and $x, y, z$ depend on $t$ alone.
- $w_u = w_x x_u + w_y y_u$ and $w_v = w_x x_v + w_y y_v$ when $x, y$ depend on $u, v$; matrix form: row of $w$-partials times matrix of intermediate partials.
- Draw the dependency tree; trace every path; multiply along each path; add the paths.
- The method of total differentials: write each differential, substitute, collect, read off coefficients.
- Never cancel $\partial$'s; never mix $d$ with $\Delta$; check an answer by substituting first when the formulas are simple.
- The hypotheses are smoothness of $f$ and differentiability of the intermediate functions.

## Sources

Primary source: MIT OpenCourseWare, 18.02SC Multivariable Calculus, Fall 2010, Unit 2, Part B (https://ocw.mit.edu/courses/18-02sc-multivariable-calculus-fall-2010/).

- 18.02 Fall 2007 Lecture 11 (video transcript): the total differential, "$df$ is not $\Delta f$", the chain rule from the approximation, product and quotient rules, the chain rule with more variables, polar coordinates.
- 18.02SC Notes: Chain rule (Jerry Orloff): statement, example, proof from the tangent approximation, ambiguous notation.
- 18.02SC Worked Example: Chain Rule and Total Differentials, and Chain rule with more variables: total differential at a point, one-parameter chain rule, tangent approximation to chain rule; exercises 4 and the three-intermediate pattern of Worked example 7.6.
- 18.02SC Recitation 25 (Total Differentials and the Chain Rule): dependency graph, two methods; the problem $z = x^2 + y^2$ of Section 7.7.
- 18.02SC Problems: Chain Rule and Total Differentials, and its solutions: adapted in Exercises 2 and 3.
- 18.02SC Problems: Chain Rule: adapted in Exercises 5 and 6.
- 18.02SC Problems: Chain Rule Practice (polar coordinates): adapted in Exercise 11.
- OCW pages: Session 32 (Total Differentials and the Chain Rule), Session 33 (Examples), Session 34 (The Chain Rule with More Variables).

Supplementary (author-created, beyond the course): the error-propagation application in Section 7.8, and Exercises 12 to 15 and 17 to 18. All numbers in worked examples are original unless attributed above, and every number was recomputed by the chapter's verification script.
