## 12.1 A switch, a hammer blow, and one response that predicts all others

Until now the inputs of our equations have been smooth: constants, exponentials, sinusoids, polynomials, and in Chapter 11 periodic signals built from sinusoids. Real inputs are often rougher than that. A heater is switched on at 8:00 and off at 8:45. A pump starts delivering water at a constant rate the moment a valve opens. A hammer strikes a bell; a bat strikes a ball; a factory releases a tonne of waste into a river in a single night. In each case the input changes abruptly, or acts so briefly that only its total effect matters.

Two questions follow. First, how do we even *write down* such inputs, so that a single formula describes "off, then on, then off again" or "everything delivered in one instant"? Second, how does a linear system respond to them, and what happens at the precise moment the input jumps?

The course answers both questions in Sessions 24 to 26 of 18.03SC, and the answers lead to one of the most useful results in the subject. The introduction to Session 24 states the goal plainly: if we know how a linear time-invariant system responds to a unit step or to a unit impulse, we can compute its response to any input whatsoever. The tool that does this is called *convolution*, and the formula is called *Green's formula*.

The chapter climbs in four stages.

- Sections 12.2 to 12.5 build the vocabulary: the unit step $u(t)$, box functions, the delta function $\delta(t)$, integrals against $\delta$, and derivatives of functions that jump.
- Section 12.6 settles what "initial condition" means when the input jumps at $t = 0$.
- Sections 12.7 to 12.9 compute the two standard responses, the unit step response and the unit impulse response, for equations of first, second and higher order.
- Sections 12.10 to 12.13 define convolution, state and prove Green's formula, and use it.

Throughout, the systems are linear with constant coefficients, written $p(D)x = f(t)$ as in Chapters 8 and 9, and they are time invariant in the sense of Section 9.8: if $x(t)$ is the response to $f(t)$, then $x(t - a)$ is the response to $f(t - a)$.

## 12.2 The unit step and box functions

### The Heaviside step

The simplest abrupt input is "nothing, then a constant". The **unit step function**, also called the **Heaviside function**, is

$$
u(t) = \begin{cases} 0 & \text{for } t < 0,\\ 1 & \text{for } t > 0. \end{cases}
$$

Its graph is a horizontal line at height 0 that jumps to height 1 at $t = 0$; the jump has size 1, which is where the name *unit* step comes from.

Three details deserve attention, because the rest of the chapter depends on them.

1. The course deliberately leaves $u(0)$ undefined. Nothing we do will depend on the value at a single point, and refusing to choose a value keeps us honest about that.
2. The **left-hand limit** $u(0^-)$ is the limit of $u(t)$ as $t$ approaches 0 from below, and the **right-hand limit** $u(0^+)$ is the limit as $t$ approaches 0 from above. Here $u(0^-) = 0$ and $u(0^+) = 1$. The notation $0^-$ ("zero minus") and $0^+$ ("zero plus") will be used constantly from now on.
3. Graphs often draw the jump as a vertical segment. That segment is not part of the graph; it is a visual aid, and the course notes say as much.

Shifting the argument moves the jump. Since $t - a < 0$ exactly when $t < a$,

$$
u(t - a) = \begin{cases} 0 & \text{for } t < a,\\ 1 & \text{for } t > a, \end{cases}
$$

which is the unit step moved $a$ units to the right. For example, $u(t - 3)$ switches on at $t = 3$ and $u(t + 2)$ switches on at $t = -2$.

### What the step models, and where the model stops

The course's example is a light being switched on: first dark, then light. A real lamp does not reach full brightness in zero time. On a scale of milliseconds its brightness might rise smoothly, overshoot, or flicker as different parts warm up. On a scale of seconds or hours none of that detail matters, and $u(t)$ replaces the messy transition with a clean jump.

This is the general bargain of the whole chapter. The step function is an idealisation that is accurate when the transition time is short compared with the time scale of the system we feed it to. If a thermostat switches a heater on in a tenth of a second and the room warms over twenty minutes, the step is an excellent model. If we were studying the electronics of the switch itself, it would be a poor one.

### Box functions

A light that goes on at time $a$ and off at a later time $b$ is modelled by the **box function**

$$
u_{ab}(t) = \begin{cases} 0 & \text{for } t < a,\\ 1 & \text{for } a < t < b,\\ 0 & \text{for } b < t. \end{cases}
$$

Its graph is a rectangle of height 1 over the interval from $a$ to $b$. To write it with steps, notice that $u(t - a)$ turns on at $a$ and $u(t - b)$ turns on at $b$. Subtracting the second from the first gives $1 - 0 = 1$ between $a$ and $b$, and $1 - 1 = 0$ after $b$, and $0 - 0 = 0$ before $a$. So

$$
u_{ab}(t) = u(t - a) - u(t - b) \qquad (a < b).
$$

The course soon drops the notation $u_{ab}$ and simply writes $u(t - a) - u(t - b)$, and so will we.

### Steps and boxes as switches

Multiplying a function $f(t)$ by a step or a box turns it on or off. There are three standard patterns, shown in the figure below.

- $u(t - a)\,f(t)$ is $0$ for $t < a$ and equals $f(t)$ for $t > a$: the step switches $f$ on at time $a$.
- $\big(u(t - a) - u(t - b)\big)f(t)$ equals $f(t)$ in the window $a < t < b$ and is $0$ outside it.
- $u(t - a)\,f(t - a)$ first translates the graph of $f$ to the right by $a$ and then switches it on at $a$. The switched-on part starts exactly where the original graph started.

The difference between the first and third patterns trips up many students. With $f(t) = t^2$ and $a = 1$: the function $u(t - 1)\,t^2$ jumps from $0$ to $1$ at $t = 1$ (because $t^2 = 1$ there), while $u(t - 1)(t - 1)^2$ starts from $0$ at $t = 1$ and rises smoothly. The second is "the parabola, delayed by one"; the first is "the parabola, but only after time one".

<!-- visual:f12-1 -->

The figure shows four panels on a common time axis. Panel (a) is the step $u(t - 1)$, with its jump at $t = 1$. Panel (b) is the box $u(t - 1) - u(t - 3)$. Panel (c) applies the three switches to the same function $f(t) = 1 + 0.5\sin(2t)$: switched on at 1, windowed to $1 < t < 3$, and shifted-then-switched. Notice in panel (c) that only the shifted version begins at the value $f(0) = 1$; the other two begin at $f(1)$, whatever the original curve happened to be doing at that moment.

### Two formats for piecewise functions

We now have two ways to write a function whose formula changes from one interval to the next. **Cases format** lists the formula on each interval. **u-format** builds the function from steps and boxes. The course uses both and moves freely between them; you should be able to as well.

> **Worked example 12.1: from cases to u-format and back**
>
> (a) Let $f(t) = 0$ for $t < 0$, $f(t) = 2t$ for $0 < t < 1$, $f(t) = 3 - t$ for $1 < t < 3$, and $f(t) = 0$ for $t > 3$. Each case uses a box as its switch, so the u-format is $f(t) = \big(u(t) - u(t - 1)\big)\,2t + \big(u(t - 1) - u(t - 3)\big)(3 - t)$.
>
> There is a second, often more useful, u-format with no "off" switches. Read the function from left to right and, at each break point $a$, switch on the *change* in formula, namely (new formula) minus (old formula). At $t = 0$ the formula changes from $0$ to $2t$, a change of $2t$. At $t = 1$ it changes from $2t$ to $3 - t$, a change of $3 - 3t$. At $t = 3$ it changes from $3 - t$ to $0$, a change of $t - 3$. So $f(t) = 2t\,u(t) + (3 - 3t)\,u(t - 1) + (t - 3)\,u(t - 3)$.
>
> Check on $1 < t < 3$: the first two switches are on and the third is off, so $f = 2t + 3 - 3t = 3 - t$. Check for $t > 3$: $2t + 3 - 3t + t - 3 = 0$. Check a value: at $t = 2$ the cases format gives $3 - 2 = 1$, and the step format gives $4 + (3 - 6) + 0 = 1$.
>
> (b) Write $g(t) = 3u(t) - t\,u(t - 1) + (t - 2)^2\,u(t - 2)$ in cases format. There are no off switches, so each new interval keeps every earlier term and adds one more: $g(t) = 0$ for $t < 0$; $g(t) = 3$ for $0 < t < 1$; $g(t) = 3 - t$ for $1 < t < 2$; $g(t) = 3 - t + (t - 2)^2$ for $t > 2$.
>
> Notice which pieces are continuous. In (a), $2t$ and $3 - t$ both equal 2 at $t = 1$, and $3 - t$ equals 0 at $t = 3$, so $f$ is continuous: it is a "tent". In (b), $g$ jumps from 0 to 3 at $t = 0$ and from 3 to 2 at $t = 1$, but is continuous at $t = 2$, where the switched-on term $(t - 2)^2$ starts from zero.

The "change of formula" rule in part (a) is worth stating once in general, because Section 12.5 will differentiate functions written this way. If a function equals $g_0(t)$ before $a_1$, $g_1(t)$ between $a_1$ and $a_2$, and so on, then

$$
f(t) = g_0(t) + \big(g_1(t) - g_0(t)\big)u(t - a_1) + \big(g_2(t) - g_1(t)\big)u(t - a_2) + \cdots .
$$

Each coefficient is the change of formula at the corresponding break point. The size of the jump of $f$ at $a_j$ is that coefficient evaluated at $t = a_j$.

## 12.3 The delta function: an idealised impulse

### The problem: a large input over a very short time

The step idealises a quantity that changes from 0 to 1 very quickly. The course's next idealisation is of a *large* input acting over a *short* time, such that only its total matters.

Here is the course's model. Radioactive material is dumped into a container and decays. If $x(t)$ is the amount present (kg), $k$ the decay rate (1/year) and $q(t)$ the dumping rate (kg/year), then

$$
x' + kx = q(t).
$$

The input $q(t)$ is a *rate*. The total amount dumped between time 0 and time $t$ is its integral,

$$
Q(t) = \int_0^t q(s)\,ds, \qquad\text{so that}\qquad Q'(t) = q(t).
$$

Suppose a total of exactly 1 kg is dumped, but in a short time. One possibility is a rate of 2 kg/year for half a year; another is a rate of 8 kg/year for an eighth of a year. Both rate graphs are rectangles of area 1, and both totals $Q(t)$ rise linearly to 1 and then stay at 1. Only the duration of the ramp differs.

### Boxes of unit area

Make this systematic. For $h > 0$ let

$$
q_h(t) = \frac{1}{h}\big(u(t) - u(t - h)\big) = \begin{cases} 0 & t < 0,\\ 1/h & 0 < t < h,\\ 0 & t > h. \end{cases}
$$

This box has width $h$ and height $1/h$, so its area is $h \cdot (1/h) = 1$ for *every* $h$. Its running total is

$$
Q_h(t) = \int_{-\infty}^t q_h(s)\,ds = \begin{cases} 0 & t < 0,\\ t/h & 0 < t < h,\\ 1 & t > h, \end{cases}
$$

a ramp from 0 to 1 over the interval from $0$ to $h$. As $h$ shrinks the box becomes taller and thinner, a spike over $t = 0$ that always encloses area 1, while the ramp $Q_h$ becomes steeper and steeper and approaches the unit step $u(t)$.

<!-- visual:f12-2 -->

The figure shows this for $h = 1$, $h = 1/2$ and $h = 1/4$. The top row is the rate $q_h$ (heights 1, 2 and 4), the bottom row the running total $Q_h$. Look at two things: the shaded area in the top row is the same in all three panels, and the bottom-row ramps all end at height 1 but reach it sooner and sooner.

### Definition

The course defines the **delta function** (also the **Dirac delta** or **unit impulse**) as the formal limit

$$
\delta(t) = \lim_{h \to 0} q_h(t).
$$

It is drawn as a vertical arrow (a "harpoon") of height 1 standing at $t = 0$; the height of the arrow records the area it carries, not a function value. As an input to the dumping model, $\delta(t)$ represents the ideal case in which 1 kg is dumped all at once at time $t = 0$.

The word "formal" matters. For every $t \neq 0$ the boxes are eventually zero at $t$, so the limit is 0 there; at $t = 0$ the heights $1/h$ grow without bound. No ordinary function is 0 everywhere except one point and still has integral 1, because changing a function at one point never changes its integral. So $\delta$ is **not a function** in the usual sense. The course calls it a **generalized function** and says this should not bother us: the delta function is useful and easy to work with inside integrals and as the input of a differential equation, which are the only two places we will use it.

### Properties

The course lists these properties. Each follows from the box picture.

1. $\delta(t) = 0$ for $t \neq 0$, and "$\delta(0) = \infty$". (The second statement is a mnemonic for the spike, not an equation one can compute with.)
2. Total area 1: for $c < d$, the integral of $\delta(t)$ from $c$ to $d$ equals 1 if $c < 0 < d$ and 0 if 0 lies outside $[c, d]$.
3. **Sifting property.** If $f$ is continuous at $0$, then $f(t)\,\delta(t) = f(0)\,\delta(t)$, and so the integral of $f(t)\delta(t)$ from $c$ to $d$ equals $f(0)$ if $c < 0 < d$ and 0 if 0 lies outside $[c, d]$.
4. **Shifting.** $\delta(t - a)$ is a unit spike at $t = a$, with $f(t)\,\delta(t - a) = f(a)\,\delta(t - a)$ for $f$ continuous at $a$.
5. $\delta(t) = u'(t)$ in a generalized sense, explained in Section 12.5.
6. Boxes are convenient but not special. Any family of nonnegative functions of unit area that concentrates near $t = 0$ has $\delta$ as its limit. Practically, think of $\delta(t)$ as any function of unit area concentrated very near $t = 0$.
7. The course notes that a careful treatment takes property 3 as the *definition* of $\delta$, and the other properties follow from it.

Why does the sifting property hold? Take $f$ continuous at 0 and look at the integral of $f(t)\,q_h(t)$. It equals the average value of $f$ over the interval from 0 to $h$, that is, $\frac{1}{h}\int_0^h f(t)\,dt$. As $h \to 0$ this average tends to $f(0)$, because $f$ is continuous at 0 and the interval shrinks to that point. That is property 3 in the limit. Continuity is exactly what is needed: if $f$ itself jumped at 0, the average over $[0, h]$ would tend to $f(0^+)$, while a box placed to the left of 0 would give $f(0^-)$, and the answer would depend on the shape of the boxes. For that reason we never multiply $\delta(t - a)$ by a function that jumps at $a$.

> **Warning: what you may and may not do with $\delta$**
>
> You may add delta functions, multiply them by constants and by functions continuous at the spike, shift them, integrate them, and use them as the right side of a linear differential equation. You may not square them, divide by them, or ask for their "value" at the spike. The expression $\delta(t)^2$ has no meaning in this course; neither does $u(t)\,\delta(t)$, because $u$ jumps exactly where $\delta$ sits.

### Where the analogy with a real hammer blow stops

Real impulses have a duration and a shape: a hammer is in contact with a bell for perhaps a millisecond, with a force that rises and falls. The delta function forgets both and keeps only the *total*, the area under the force curve. This is accurate when the contact time is short compared with every time scale of the system: the decay time $1/k$ of a first-order system, or the period and damping time of an oscillator. If the bell rang at a frequency whose period was comparable to the contact time, the shape of the blow would matter and the delta model would mislead.

## 12.4 Integrating against delta functions

Properties 2 to 4 make $\delta$ remarkably easy to integrate. The course stresses that inside an integral the delta function is simpler than almost any ordinary function: to integrate $f(t)\,\delta(t - a)$ over an interval, check whether $a$ lies inside the interval; if it does, the answer is $f(a)$; if it does not, the answer is 0.

### Endpoints at $0^-$ and $0^+$

The only delicate case is a spike sitting exactly at an endpoint. Integrals in this unit usually start at $t = 0$, which is exactly where $\delta(t)$ sits. The course resolves this with the notation of Section 12.2: $0^-$ is the "left side" of 0 and $0^+$ its "right side". The point 0 belongs to the interval $[0^-, \infty)$ but not to $[0^+, \infty)$. Thus

$$
\int_{0^-}^{\infty} \delta(t)\,dt = 1, \qquad \int_{0^+}^{\infty} \delta(t)\,dt = 0, \qquad \int_{0^-}^{0^+} \delta(t)\,dt = 1 .
$$

The last integral runs over an interval of zero length and still equals 1: all the area of $\delta$ is concentrated at the single instant $t = 0$. That is exactly the sense in which the impulse acts "all at once".

> **Worked example 12.2: six integrals with delta functions**
>
> (a) $\displaystyle\int_{-2}^{4} (t^2 + 1)e^{-t}\,\delta(t - 1)\,dt$. The spike is at $t = 1$, inside $[-2, 4]$, so the integral is the integrand's regular part at $t = 1$: $(1 + 1)e^{-1} = 2/e \approx 0.7358$.
>
> (b) $\displaystyle\int_{-2}^{0.5} (t^2 + 1)e^{-t}\,\delta(t - 1)\,dt = 0$, because $t = 1$ is not in $[-2, 0.5]$: the integrand is 0 on the whole interval.
>
> (c) $\displaystyle\int_{0^-}^{5} \big(4\delta(t) - 2\delta(t - 3) + t\,\delta(t + 1) + \cos(\pi t)\,\delta(t - 2)\big)\,dt$. Use linearity and treat each term separately. The spikes at $0$, $3$ and $2$ are inside $[0^-, 5]$; the spike at $-1$ is not. The contributions are $4$, $-2$, $0$ and $\cos 2\pi = 1$, for a total of $3$.
>
> (d) $\displaystyle\int_{0^+}^{\infty} e^{t}\,\delta(t)\,dt = 0$, because $0^+$ excludes the spike. With lower limit $0^-$ the same integral would be $e^0 = 1$.
>
> (e) For $t \neq 2$, $\displaystyle\int_{-\infty}^{t} \delta(\tau - 2)\,d\tau = u(t - 2)$: if $t < 2$ the spike has not been reached and the integral is 0; if $t > 2$ it has been passed and the integral is 1. The running integral of a delta function is a step.
>
> (f) $\displaystyle\int_{-\pi}^{\pi} \sin(t + \tfrac{\pi}{6})\,\delta(t)\,dt = \sin\tfrac{\pi}{6} = \tfrac12$.
>
> In every case the work was a single evaluation. Compare (a) with what the same integral would cost against a box $q_h(t - 1)$: an integration by parts, followed by a limit.

The course's quiz on this topic integrates $5\delta(t + 1) + 3\delta(t) + t^2\delta(t - 5) + t\,\delta(t - 20)$ from $0^-$ to $10$; only the spikes at 0 and 5 lie inside, so the answer is $3 + 25 = 28$. Exercise 2 asks for a similar computation.

## 12.5 Generalized derivatives: jumps produce delta functions

### The derivative of the step

The step $u(t)$ is flat everywhere except at $t = 0$, where it rises by 1 "in no time". So its slope is 0 for $t \neq 0$ and "infinite" at $t = 0$. These are exactly properties 1 and 2 of the delta function: zero away from 0, and the total rise (the integral of the slope) is 1. The course concludes that

$$
u'(t) = \delta(t).
$$

This derivative does not exist in the sense of calculus; $u$ is not even defined at 0. We call it a **generalized derivative**.

The same conclusion arrives from the other direction. Worked example 12.2(e) showed that the running integral $\int_{-\infty}^{t}\delta(\tau)\,d\tau$ equals $u(t)$. The fundamental theorem of calculus would then say $u' = \delta$. (The theorem as proved in calculus needs a continuous integrand, which is why the conclusion is called "generalized".) The box picture gives a third view: the ramp $Q_h$ has derivative $q_h$, and as $h \to 0$ the ramps become $u$ while the boxes become $\delta$.

### The general rule

Nothing here is special to a jump of size 1 at $t = 0$. If $f$ jumps up by $J$ at $t = a$, then near $a$ it behaves like $J\,u(t - a)$ plus something continuous, and the jump contributes $J\,\delta(t - a)$ to the derivative. A jump *down* has $J < 0$ and contributes a negative spike.

> **Key idea: generalized derivative**
>
> To differentiate a piecewise smooth function $f$: differentiate each smooth piece in the ordinary way (this gives the *regular part* of $f'$), and at each jump discontinuity add $J\,\delta(t - a)$, where $J = f(a^+) - f(a^-)$ is the size of the jump at $a$ (this gives the *singular part*). Corners, where $f$ is continuous but its slope changes, produce no delta functions in $f'$; they produce jumps in $f'$.

The course fixes the vocabulary. In 18.03 a **generalized function** is the sum of an ordinary (regular) function and a finite or countable linear combination of delta functions $c_j\,\delta(t - a_j)$. The delta terms form the **singular part**, the rest the **regular part**, and a generalized function **contains** $\delta(t - a)$ if its singular part has a nonzero multiple of it. In the course's example, $u(t) + \delta(t) + e^{-t} + 3\delta(t - 2)$ has regular part $u(t) + e^{-t}$ and singular part $\delta(t) + 3\delta(t - 2)$; it contains $\delta(t)$ and $\delta(t - 2)$ but not $\delta(t - 1)$. And the course's standing convention, which this chapter adopts: *whenever a discontinuous function is differentiated, we mean the generalized derivative.*

### The product rule with a switch

The step format of Section 12.2 makes the algebra mechanical. Let $g$ be differentiable near $a$. The function $g(t)\,u(t - a)$ is 0 before $a$ and $g(t)$ after; it jumps by $g(a)$ at $t = a$. So its generalized derivative is

$$
\frac{d}{dt}\Big(g(t)\,u(t - a)\Big) = g'(t)\,u(t - a) + g(a)\,\delta(t - a).
$$

This is just the ordinary product rule, $g'u(t - a) + g\,u'(t - a)$, with $u'(t - a) = \delta(t - a)$ and the sifting property $g(t)\,\delta(t - a) = g(a)\,\delta(t - a)$ applied to the second term. The sifting property is legal here because $g$ is continuous at $a$.

> **Worked example 12.3: a function with two jumps, differentiated two ways**
>
> Let $f(t) = e^{t}$ for $t < 0$, $f(t) = 3 - t$ for $0 < t < 2$, and $f(t) = t^2 - 5$ for $t > 2$.
>
> *By the graph.* The smooth pieces have derivatives $e^{t}$, $-1$ and $2t$. At $t = 0$ the function jumps from $f(0^-) = e^0 = 1$ to $f(0^+) = 3$, a jump of $+2$. At $t = 2$ it jumps from $f(2^-) = 3 - 2 = 1$ to $f(2^+) = 4 - 5 = -1$, a jump of $-2$. So $f'(t) = 2\delta(t) - 2\delta(t - 2) + r(t)$, where the regular part $r$ is $e^{t}$ for $t < 0$, $-1$ for $0 < t < 2$ and $2t$ for $t > 2$.
>
> *By the algebra.* The change-of-formula rule gives $f(t) = e^{t} + (3 - t - e^{t})\,u(t) + (t^2 + t - 8)\,u(t - 2)$, because at $t = 2$ the change is $(t^2 - 5) - (3 - t) = t^2 + t - 8$. Apply the product rule term by term: $f'(t) = e^{t} + (-1 - e^{t})\,u(t) + (3 - 0 - 1)\,\delta(t) + (2t + 1)\,u(t - 2) + (4 + 2 - 8)\,\delta(t - 2)$.
>
> The delta coefficients are $3 - 0 - e^0 = 2$ and $2^2 + 2 - 8 = -2$, matching the jumps. The regular part is $e^{t}$ for $t < 0$; $e^{t} - 1 - e^{t} = -1$ for $0 < t < 2$; and $-1 + 2t + 1 = 2t$ for $t > 2$. Both methods agree.
>
> *Sanity check by integration.* The generalized derivative must integrate back to the change in $f$. From $t = -1$ to $t = 3$: the regular part contributes $\int_{-1}^0 e^t\,dt + \int_0^2 (-1)\,dt + \int_2^3 2t\,dt = (1 - e^{-1}) - 2 + 5 = 4 - e^{-1}$, and the spikes contribute $2 - 2 = 0$. The total is $4 - e^{-1}$, which equals $f(3) - f(-1) = 4 - e^{-1}$.

<!-- visual:f12-3 -->

The figure draws $f$ in the top panel and $f'$ in the bottom panel. In the bottom panel the regular part is plotted as an ordinary curve and the singular part as arrows: an upward arrow labelled 2 at $t = 0$ and a downward arrow labelled 2 at $t = 2$ (the direction shows the sign). Each arrow sits exactly below a jump of the top graph, and its label is the height of that jump.

The integration check in the worked example is a general fact, and it is the real justification for the definition. For a piecewise smooth $f$, the integral of the generalized derivative $f'$ from $c$ to $d$ (with $c$, $d$ not at jumps) always equals $f(d) - f(c)$: the regular part accounts for the smooth change, the spikes for the jumps. With the ordinary derivative (regular part only) this fundamental theorem of calculus would fail whenever there is a jump.

### Second derivatives and the doublet

What if we differentiate twice? The regular part differentiates as usual, and a jump in the regular part of $f'$ (a corner of $f$) produces a delta function in $f''$. But differentiating the spike $J\delta(t - a)$ itself produces a new object $J\delta'(t - a)$, which the course calls a **doublet**. The course notes say there is a whole theory of such generalized functions but that 18.03 will use only $\delta$ itself; the doublet appears only as bookkeeping, in arguments of the form "if $x$ jumped, then $x''$ would contain a doublet, and the equation has none". Section 12.6 uses exactly that argument.

## 12.6 Initial conditions when the input jumps

### Pre-initial and post-initial conditions

From now on the inputs we care about switch on at $t = 0$, and they may jump there or even contain $\delta(t)$. The solution may then behave differently just before and just after $t = 0$, and "the value at $t = 0$" stops being a well-defined phrase. The course handles this with left and right limits,

$$
x(0^-) = \lim_{t \uparrow 0} x(t), \qquad x(0^+) = \lim_{t \downarrow 0} x(t),
$$

(the arrows mean "approaching from below" and "approaching from above"). For a continuous function both equal $x(0)$. For the step, $u(0^-) = 0$ and $u(0^+) = 1$. For the delta function the course records $\delta(0^-) = 0$ and $\delta(0^+) = 0$: just before and just after the spike there is nothing.

If $x$ is the output of a system, the numbers $x(0^-), x'(0^-), \ldots$ are called the **pre-initial conditions** and $x(0^+), x'(0^+), \ldots$ the **post-initial conditions**. The course makes a convention that we follow: *when we simply say "initial conditions" we mean the pre-initial conditions*. They describe the state of the system before the input arrives, which is what we usually know. When the solution is smooth at 0 the two sets agree and there is nothing to distinguish.

### Four small examples

The course builds intuition with four initial value problems that can be solved by integration alone. In each, everything is zero before $t = 0$.

1. $x' = u(t)$, $x(0^-) = 0$. Integrating, $x(t) = t$ for $t > 0$ and $0$ for $t < 0$. Here $x(0^+) = 0 = x(0^-)$: the response is continuous, even though $x'$ jumps from 0 to 1.
2. $x' = \delta(t)$, $x(0^-) = 0$. Integrating, $x(t) = u(t)$. Now $x(0^+) = 1 \neq x(0^-)$: the impulse makes $x$ itself jump.
3. $x'' = u(t)$ with $x(0^-) = x'(0^-) = 0$. Integrating twice, $x(t) = t^2/2$ for $t > 0$. Both $x$ and $x'$ are continuous at 0; only $x''$ jumps.
4. $x'' = \delta(t)$ with $x(0^-) = x'(0^-) = 0$. Integrating once, $x' = u(t)$; integrating again, $x(t) = t$ for $t > 0$. Now $x$ is continuous but $x'$ jumps from 0 to 1.

The physical reading is the one the course gives. A rate that jumps (example 1) still delivers only an infinitesimal amount in each instant, so the accumulated amount cannot jump. An impulse delivers a finite amount in a single instant (example 2), so the accumulated amount does jump. In a second-order mechanical system the same reasoning applies one level up: a finite force changes momentum only gradually, while an impulsive force changes momentum, and so velocity, instantly; position never jumps.

### Rest initial conditions

The case where the system is completely at rest before the input arrives, $x(t) = 0$ for all $t < 0$, is called **rest initial conditions** (often "rest IC"). For an equation of order $n$ this amounts to the pre-initial conditions

$$
x(0^-) = 0, \quad x'(0^-) = 0, \quad \ldots, \quad x^{(n-1)}(0^-) = 0 .
$$

### What jumps, and by how much

The four examples suggest a general rule, which the course states in its Initial Conditions note and proves in the notes on second- and higher-order impulse responses. We collect it as a theorem.

> **Theorem 12.1 (jumps at the initial instant)**
>
> Let $p(D) = a_nD^n + \cdots + a_1D + a_0$ with constant coefficients and $a_n \neq 0$, and let $x$ be a piecewise smooth solution of $p(D)x = c\,\delta(t) + g(t)$, where $g$ is an ordinary function that is piecewise continuous (it may jump at $t = 0$, as $u(t)$ does) and $c$ is a constant. Then $x, x', \ldots, x^{(n-2)}$ are continuous at $t = 0$, and $x^{(n-1)}$ jumps by exactly $c/a_n$: $x^{(n-1)}(0^+) - x^{(n-1)}(0^-) = c/a_n$. In particular, a step input ($c = 0$) produces no jump in $x, \ldots, x^{(n-1)}$, and a unit impulse produces a jump of $1/a_n$ in $x^{(n-1)}$ and in nothing below it.

**Proof.** Write $J_j = x^{(j)}(0^+) - x^{(j)}(0^-)$ for the jump of the $j$th derivative, $j = 0, 1, \ldots, n - 1$. Suppose some $J_j$ with $j \le n - 2$ were nonzero, and let $j$ be the *smallest* such index. Then $x^{(j)}$ jumps by $J_j$, so its generalized derivative $x^{(j+1)}$ contains $J_j\,\delta(t)$, the next derivative contains $J_j\,\delta'(t)$, and so on: $x^{(n)}$ contains $J_j\,\delta^{(n-1-j)}(t)$, a derivative of $\delta$ of order $n - 1 - j \ge 1$. No lower derivative $x^{(i)}$, $i < n$, contains a derivative of $\delta$ of that high an order (each of them is $n - i$ or more differentiations closer to the regular function $x^{(j)}$, so their singular terms are derivatives of $\delta$ of order at most $n - 2 - j$). So the left side $p(D)x$ contains the nonzero term $a_nJ_j\,\delta^{(n-1-j)}$, which nothing can cancel. The right side contains no derivative of $\delta$ at all. That is a contradiction, so $J_0 = J_1 = \cdots = J_{n-2} = 0$.

With those jumps gone, $x, \ldots, x^{(n-2)}$ are continuous and $x^{(n-1)}$ is an ordinary (possibly jumping) function, so the only singular term in $p(D)x$ is the one coming from $a_nx^{(n)}$, namely $a_nJ_{n-1}\,\delta(t)$. Matching the singular parts of the two sides gives $a_nJ_{n-1} = c$. ∎

The proof is the course's argument made explicit: any jump in a lower derivative would force a doublet (or worse) into the equation, and the input has none. The hypothesis "piecewise smooth" is the standing assumption of the course; existence and uniqueness for these inputs is taken from the course rather than proved here.

For a first-order equation ($n = 1$) the theorem says: the impulse $c\,\delta(t)$ makes $x$ itself jump by $c/a_1$. For a second-order equation $mx'' + bx' + kx$ it says: position is continuous and velocity jumps by $c/m$, which is to say momentum $mx'$ jumps by $c$. That is Newton's second law in its impulse form. The **impulse** of a force $f(t)$ over an interval $[t_1, t_2]$ is $\int_{t_1}^{t_2} f(t)\,dt$, the total change of momentum it causes; a force $c\,\delta(t - a)$ has impulse $c$ concentrated at the instant $a$.

## 12.7 First-order unit step and unit impulse responses

### The two standard test inputs

The course's introduction to Session 25 frames the next three sections: we study the response of an LTI system, from rest initial conditions, to the two simplest possible signals.

- The **unit step response** $v(t)$ is the solution of $p(D)x = u(t)$ with rest initial conditions.
- The **unit impulse response** $w(t)$ is the solution of $p(D)x = \delta(t)$ with rest initial conditions.

Both are zero for $t < 0$ by definition. (The practice problems of the course sometimes call the step response $h$; we use $v$ throughout, as the course notes do.)

### First-order step response

Consider the course's model of a reactor fuelled at a constant rate: uranium is added at $r$ kg/year from time $t = 0$ on, and decays at rate $k$:

$$
x' + kx = r\,u(t), \qquad x(0^-) = 0 .
$$

For $t < 0$ the rest condition gives $x = 0$. By Theorem 12.1 with $c = 0$, $x$ does not jump, so $x(0^+) = 0$. For $t > 0$ the equation is $x' + kx = r$, with general solution $x = r/k + Ce^{-kt}$ (constant particular solution plus homogeneous solution, assuming $k \neq 0$). The condition $x(0^+) = 0$ gives $C = -r/k$. In both formats,

$$
x(t) = \begin{cases} 0 & t < 0,\\ \dfrac{r}{k}\big(1 - e^{-kt}\big) & t > 0 \end{cases} \;=\; \frac{r}{k}\big(1 - e^{-kt}\big)u(t).
$$

With $r = 1$ this is the unit step response $v(t) = \frac{1}{k}(1 - e^{-kt})\,u(t)$. For $k > 0$ it rises from 0 and approaches $1/k$, the level at which decay ($kx$) exactly balances supply ($1$).

### Doing it without assuming continuity

The course stresses that the continuity claim "is true but may feel a bit unjustified", and redoes the calculation without it. This is worth seeing once, because it shows the generalized derivative at work. Solve on each side of 0 separately: $x = C_1e^{-kt}$ for $t < 0$ and $x = r/k + C_2e^{-kt}$ for $t > 0$. The rest condition forces $C_1 = 0$. Now $x$ may jump at 0 by $J = x(0^+) - x(0^-) = r/k + C_2$, so its generalized derivative is

$$
x'(t) = J\,\delta(t) + \begin{cases} 0 & t < 0,\\ -kC_2e^{-kt} & t > 0. \end{cases}
$$

Substitute into the left side: $x' + kx = J\,\delta(t) + \big(-kC_2e^{-kt} + r + kC_2e^{-kt}\big)$ for $t > 0$, that is, $x' + kx = J\,\delta(t) + r\,u(t)$. The right side of the equation is $r\,u(t)$, with no delta. So $J = 0$, giving $C_2 = -r/k$ and the same answer as before. Continuity was not an assumption; it was forced by the equation.

### First-order impulse response

Now dump 1 kg all at once at $t = 0$:

$$
x' + kx = \delta(t), \qquad x(0^-) = 0 .
$$

For $t < 0$, $x = 0$. By Theorem 12.1 with $c = 1$ and $a_1 = 1$, the impulse makes $x$ jump by 1, so $x(0^+) = 1$. For $t > 0$ the input is zero, and we solve $x' + kx = 0$ with $x(0^+) = 1$, whose solution is $e^{-kt}$. Hence

$$
w(t) = e^{-kt}\,u(t).
$$

In the course's words, you "give the system a unit kick at $t = 0$, stand back, and watch the result". For $t > 0$ the impulse response is simply the homogeneous solution with initial value 1. The graph jumps to 1 at $t = 0$ and decays exponentially.

Notice how little work that was compared with the step response: no particular solution was needed, only a homogeneous solution with the right starting value. The course invites you to compare the two amounts of work. This economy is one reason the impulse response, rather than the step response, ends up at the centre of the theory.

### The impulse response as a limit of box responses

To make the delta function less mysterious, the course computes the response to the box $q_h$ of Section 12.3 and lets $h \to 0$. Solve

$$
x' + kx = q_h(t), \qquad x(0^-) = 0,
$$

on the three intervals. For $t < 0$: $x = C_1e^{-kt}$, and rest forces $C_1 = 0$. For $0 < t < h$ the input is the constant $1/h$: $x = \frac{1}{hk} + C_2e^{-kt}$. For $t > h$ the input is 0: $x = C_3e^{-kt}$. The input is bounded, so $x$ is continuous at $0$ and at $h$ (Theorem 12.1 again, applied at each break point). Continuity at 0 gives $\frac{1}{hk} + C_2 = 0$, so $C_2 = -\frac{1}{hk}$. Continuity at $h$ gives $\frac{1}{hk}(1 - e^{-kh}) = C_3e^{-kh}$, so

$$
C_3 = \frac{1}{hk}\big(1 - e^{-kh}\big)e^{kh} = \frac{e^{kh} - 1}{hk} .
$$

Therefore

$$
x_h(t) = \begin{cases} 0 & t < 0,\\ \dfrac{1}{hk}\big(1 - e^{-kt}\big) & 0 < t < h,\\ \dfrac{e^{kh} - 1}{hk}\,e^{-kt} & t > h. \end{cases}
$$

As $h \to 0$ the middle interval disappears, and $\frac{e^{kh} - 1}{hk} \to 1$ (it is the difference quotient of $e^{s}$ at $s = 0$, with $s = kh$, and the derivative of $e^s$ at 0 is 1). So $x_h(t) \to e^{-kt}$ for every $t > 0$: the box responses converge to $w(t)$.

A numerical check, with $k = 1$ and $h = 0.5$: the peak of the box response, reached at $t = h$, is $x_h(0.5) = (1 - e^{-0.5})/0.5 \approx 0.7869$, and the coefficient of the tail is $C_3 = (e^{0.5} - 1)/0.5 \approx 1.2974$. For $h = 0.05$ these become $0.9754$ and $1.0254$, already close to the limiting values 1 and 1.

<!-- visual:i12-1 -->

The interactive above lets you shrink the box yourself. The left panel shows the input $q_h$; the right panel shows the box response $x_h$ (solid) on top of the impulse response $e^{-kt}u(t)$ (dashed). Start with the default $h = 0.5$ and drag $h$ towards its minimum. Watch three things: the input spike grows taller while its area stays 1; the response's rising segment shortens and its peak climbs towards 1; and the tail coefficient $C_3$ approaches 1, so the two curves merge for $t > h$. Then increase $k$: a faster-decaying system needs a *narrower* box before the delta model becomes accurate, which is the time-scale condition of Section 12.3 made visible.

### Worked example and a first connection between $v$ and $w$

> **Worked example 12.4: both responses of $3x' + 2x$**
>
> *Step response.* For $t > 0$ solve $3x' + 2x = 1$. A constant particular solution is $x_p = 1/2$, and the homogeneous solutions are $Ce^{-2t/3}$ (the characteristic root is $-2/3$). By Theorem 12.1 there is no jump, so $x(0^+) = 0$, giving $C = -1/2$ and $v(t) = \frac12\big(1 - e^{-2t/3}\big)u(t)$. It rises to $1/2 = 1/p(0)$.
>
> *Impulse response.* Here $a_1 = 3$, so the impulse makes $x$ jump by $1/3$. For $t > 0$ solve $3x' + 2x = 0$ with $x(0^+) = 1/3$: $w(t) = \frac13 e^{-2t/3}u(t)$.
>
> *Check by differentiating.* By the product rule with a switch, $v'(t) = \frac12\cdot\frac23 e^{-2t/3}u(t) + \frac12\big(1 - e^{0}\big)\delta(t) = \frac13 e^{-2t/3}u(t)$. The delta term vanishes because $v$ does not jump. So $v' = w$.
>
> *Check by substitution.* $3w' + 2w = 3\big(-\frac29 e^{-2t/3}u(t) + \frac13\delta(t)\big) + \frac23 e^{-2t/3}u(t) = \delta(t)$.

The relation $v' = w$ in the example is not a coincidence. Problem Set 6 of the course asks for exactly this check, observing that it must hold because $u' = \delta$, and it holds for every order.

> **Theorem 12.2 (the impulse response is the derivative of the step response)**
>
> For $p(D)$ with constant coefficients and order $n \ge 1$, the unit impulse response is the generalized derivative of the unit step response: $w = v'$. Equivalently, $v(t) = \displaystyle\int_0^t w(s)\,ds$ for $t > 0$.

**Proof.** Apply $D$ to both sides of $p(D)v = u(t)$. Because the coefficients are constant, $D$ commutes with $p(D)$ (Chapter 9: $D\,p(D) = p(D)\,D$), so $p(D)(v') = u'(t) = \delta(t)$. Also $v = 0$ for $t < 0$, so $v' = 0$ for $t < 0$: the function $v'$ satisfies rest initial conditions. The unit impulse response is the unique solution of $p(D)x = \delta(t)$ with rest initial conditions, so $v' = w$. Finally $v$ is continuous with $v(0) = 0$ (Theorem 12.1 with $c = 0$), so integrating $v' = w$ from 0 to $t$ gives $v(t) = \int_0^t w(s)\,ds$. ∎

The proof has the same shape as the time-invariance argument of Section 9.8: an LTI system turns a differentiated input into a differentiated output. Exercise 8 gives a second proof that uses only time invariance and a difference quotient.

### What counts as "the input"

The course adds an important remark: "unit step response" means the response to a unit step *in whatever we regard as the input*. In Newton's law of cooling, $T' + kT = kT_e$, the physically natural input is the outside temperature $T_e$. The unit step response is then the solution of $T' + kT = k\,u(t)$, which is $(1 - e^{-kt})u(t)$: the temperature climbs to the new outside temperature 1. The unit impulse response is the solution of $T' + kT = k\,\delta(t)$, which jumps by $k$ and is $k\,e^{-kt}u(t)$. Both are $k$ times the responses for the operator $D + k$ with the right side regarded as the input. Always ask which signal is being stepped or kicked.

## 12.8 Second-order unit step and unit impulse responses

### Step response of an undamped oscillator

The course starts with $mx'' + kx = f(t)$, an undamped spring and mass, and asks for the response to a steady unit force switched on at $t = 0$:

$$
mx'' + kx = u(t), \qquad x(0^-) = 0, \quad x'(0^-) = 0 .
$$

A finite force can change momentum only by $F\,dt$ in each instant, so we expect position and velocity to be continuous; only the acceleration jumps. Theorem 12.1 with $c = 0$ confirms this. For $t > 0$ the equation is $mx'' + kx = 1$, with constant particular solution $1/k$ and homogeneous solutions $C_1\cos\omega_nt + C_2\sin\omega_nt$, where $\omega_n = \sqrt{k/m}$ is the natural frequency. Continuity of $x$ and $x'$ gives

$$
0 = x(0^+) = \frac1k + C_1, \qquad 0 = x'(0^+) = C_2\,\omega_n,
$$

so $C_1 = -1/k$ and $C_2 = 0$:

$$
v(t) = \frac1k\big(1 - \cos\omega_nt\big)\,u(t).
$$

The mass oscillates between $0$ and $2/k$, about the new equilibrium $1/k$ where the spring force balances the unit force. The course again redoes the computation without assuming continuity: allowing jumps $1/k + C_3$ in $x$ and $C_4\omega_n$ in $x'$ produces the terms $(1/k + C_3)\,\delta'(t) + C_4\omega_n\,\delta(t)$ in $x''$, and since the right side has neither a doublet nor a delta, both coefficients must vanish. That is the proof of Theorem 12.1 in miniature. If damping is added, the homogeneous part decays and the step response settles to $1/k$ instead of oscillating for ever.

### Impulse response: a unit jump in momentum

Now strike the damped oscillator

$$
mx'' + bx' + kx = \delta(t), \qquad x(0^-) = 0, \quad x'(0^-) = 0,
$$

the course's "hit on the head by a hammer". By Theorem 12.1 with $n = 2$, $a_2 = m$ and $c = 1$: position does not jump, and velocity jumps by $1/m$. So for $t > 0$ the impulse response $w$ solves the homogeneous problem

$$
mw'' + bw' + kw = 0, \qquad w(0^+) = 0, \quad w'(0^+) = \frac1m .
$$

More generally, the course derives from Newton's law that an input $c\,\delta(t - a)$ makes the momentum $mx'$ jump by $c$ at $t = a$ while leaving the position unchanged.

> **Worked example 12.5: step and impulse responses of $2x'' + 8x' + 58x$**
>
> *Impulse response.* The characteristic polynomial $2s^2 + 8s + 58 = 2(s^2 + 4s + 29)$ has roots $s = -2 \pm \sqrt{4 - 29} = -2 \pm 5i$, so for $t > 0$, $w = e^{-2t}(C_1\cos 5t + C_2\sin 5t)$. Post-initial conditions: $w(0^+) = 0$ gives $C_1 = 0$; $w'(0^+) = 1/m = 1/2$ gives $5C_2 = 1/2$, so $C_2 = 1/10$. Thus $w(t) = \frac{1}{10}e^{-2t}\sin(5t)\,u(t)$.
>
> *Check by substitution, as the course does.* For $t \neq 0$, $w' = \frac{1}{10}e^{-2t}(5\cos 5t - 2\sin 5t)$ and $w'' = \frac{1}{10}e^{-2t}(-21\sin 5t - 20\cos 5t)$. At $t = 0$, $w$ is continuous and $w'$ jumps from 0 to $1/2$, so the generalized second derivative carries an extra $\frac12\delta(t)$. Then $2w'' = \delta(t) + \frac{1}{10}e^{-2t}(-42\sin 5t - 40\cos 5t)$, $8w' = \frac{1}{10}e^{-2t}(40\cos 5t - 16\sin 5t)$ and $58w = \frac{1}{10}e^{-2t}(58\sin 5t)$. The sines add to $-42 - 16 + 58 = 0$, the cosines to $-40 + 40 = 0$, and what is left is $\delta(t)$.
>
> *Step response.* For $t > 0$ solve $2x'' + 8x' + 58x = 1$: $x_p = 1/58$, and $x = \frac{1}{58} + e^{-2t}(C_3\cos 5t + C_4\sin 5t)$ with $x(0^+) = x'(0^+) = 0$. The first condition gives $C_3 = -\frac{1}{58}$; the second gives $-2C_3 + 5C_4 = 0$, so $C_4 = -\frac{2}{5\cdot 58}$. Hence $v(t) = \frac{1}{58}\Big(1 - e^{-2t}\big(\cos 5t + \tfrac25\sin 5t\big)\Big)u(t)$.
>
> *Check with Theorem 12.2.* Differentiating for $t > 0$: $v' = -\frac{1}{58}e^{-2t}\big(-2\cos 5t - \frac45\sin 5t - 5\sin 5t + 2\cos 5t\big) = \frac{1}{58}\cdot\frac{29}{5}e^{-2t}\sin 5t = \frac{1}{10}e^{-2t}\sin 5t = w$.

<!-- visual:f12-4 -->

The figure plots both responses of Worked example 12.5 on $0 \le t \le 3$. The step response $v$ (top panel) starts flat, with zero slope, overshoots the level $1/58 \approx 0.0172$ and settles onto it. The impulse response $w$ (bottom panel) starts at 0 with a *corner*: its slope jumps from 0 to $1/2$ at $t = 0$, and then it rings down inside the envelope $\pm\frac{1}{10}e^{-2t}$. The turning points of $v$ (its peaks and troughs) occur exactly where $w$ crosses zero, as $v' = w$ requires. The first such point is $t = \pi/5 \approx 0.628$, where $v$ reaches its maximum $\frac{1}{58}(1 + e^{-2\pi/5}) \approx 0.0221$, an overshoot of $e^{-2\pi/5} \approx 28.5\%$ above the final level.

### When the input enters through a derivative

The course ends its second-order note with a warning about what counts as the input. In the system $mx'' + bx' + kx = b\,y'$ (a mass driven through a dashpot, as in Chapter 10) the input is $y$, so the unit impulse response is the solution of $mx'' + bx' + kx = b\,\delta'(t)$ with rest IC, where $\delta'$ is the doublet. Theorem 12.1 does not cover a doublet, but its method does. Suppose $x$ jumps by $J$ and $x'$ jumps by $K$ at 0. Then $x'$ contains $J\delta$, and $x''$ contains $J\delta' + K\delta$. Matching the doublets on both sides gives $mJ = b$; matching the deltas gives $mK + bJ = 0$. So

$$
x(0^+) = \frac{b}{m}, \qquad x'(0^+) = -\frac{b^2}{m^2},
$$

which are the post-initial conditions the course states. For $t > 0$ the response then solves the homogeneous equation from these values. Exercise 10 works an example and checks it against $b\,w'$, the derivative of the ordinary impulse response, which is what time invariance predicts.

## 12.9 Higher-order impulse responses

The reasoning of the last two sections works for any order, and the course's note on higher-order impulse responses states the result.

> **Theorem 12.3 (impulse response of an $n$th-order operator)**
>
> Let $p(D) = a_nD^n + \cdots + a_1D + a_0$ with constant coefficients and $a_n \neq 0$. The unit impulse response $w$ is $0$ for $t < 0$, and for $t > 0$ it is the solution of the homogeneous equation $p(D)x = 0$ with initial conditions $x(0) = x'(0) = \cdots = x^{(n-2)}(0) = 0$ and $x^{(n-1)}(0) = 1/a_n$.

**Proof.** This is Theorem 12.1 with $c = 1$ and $g = 0$: from rest, the impulse leaves $x, \ldots, x^{(n-2)}$ at zero and sets $x^{(n-1)}(0^+) = 1/a_n$, and for $t > 0$ the input vanishes. Conversely, the function so defined has $a_nx^{(n)}$ containing exactly $a_n\cdot\frac{1}{a_n}\delta(t) = \delta(t)$ and no other singular terms, and its regular part satisfies the homogeneous equation on both sides of 0, so $p(D)w = \delta(t)$. ∎

> **Worked example 12.6: a third-order operator**
>
> Find the unit impulse response of $p(D) = D^3 + 3D^2 + 2D$.
>
> The characteristic polynomial $s^3 + 3s^2 + 2s = s(s + 1)(s + 2)$ has roots $0, -1, -2$, so for $t > 0$, $w = C_1 + C_2e^{-t} + C_3e^{-2t}$. Theorem 12.3 with $a_3 = 1$ requires $w(0) = 0$, $w'(0) = 0$, $w''(0) = 1$:
>
> $C_1 + C_2 + C_3 = 0$, $\quad -C_2 - 2C_3 = 0$, $\quad C_2 + 4C_3 = 1$.
>
> The second equation gives $C_2 = -2C_3$; the third then gives $2C_3 = 1$, so $C_3 = \frac12$, $C_2 = -1$ and, from the first, $C_1 = \frac12$. Therefore $w(t) = \big(\frac12 - e^{-t} + \frac12e^{-2t}\big)u(t) = \frac12\big(1 - e^{-t}\big)^2u(t)$.
>
> Check the conditions on the factored form: $w$ vanishes to second order at $t = 0$ because $(1 - e^{-t})^2 \approx t^2$ there, and $w''(0) = \frac12\cdot 2 = 1$. As $t \to \infty$, $w \to \frac12$: the root $0$ makes the system remember the kick for ever, which is typical of a characteristic root at zero (an integrator: the operator $D$ alone has impulse response $u(t)$, which never decays, and $D^3 + 3D^2 + 2D$ contains the factor $D$).

### Reading the operator off its impulse response

Theorem 12.3 can be run backwards: from the impulse response, recover the operator. The order is one more than the number of derivatives of $w$ that are continuous at 0, and the leading coefficient is the reciprocal of the jump. Problem Set 6 of the course poses this for $2u(t)$, $t\,u(t)$ and $t^2u(t)$.

> **Worked example 12.7: which operator has this impulse response?**
>
> (a) $w = 4u(t)$. The function itself jumps (by 4), so the order is 1: $p(D) = a_1D + a_0$. For $t > 0$, $w = 4$ must solve $a_1x' + a_0x = 0$, which forces $a_0 = 0$; the jump $4 = 1/a_1$ gives $a_1 = \frac14$. So $p(D) = \frac14D$. Check: $\frac14D\big(4u(t)\big) = \delta(t)$.
>
> (b) $w = t\,e^{-3t}u(t)$. Now $w(0^+) = 0$, so $w$ does not jump, while $w' = (1 - 3t)e^{-3t}$ jumps from 0 to 1. So the order is 2 and $a_2 = 1$. The function $te^{-3t}$ solves a second-order homogeneous equation with a double root at $-3$, namely $(D + 3)^2x = 0$. So $p(D) = D^2 + 6D + 9$.

## 12.10 Convolution

### A new way to combine two functions

We now have, for each LTI operator, a single function $w(t)$ that records how the system responds to one unit kick. The promise of Section 12.1 was that $w$ determines the response to *every* input. The operation that turns "input" and "impulse response" into "response" is called convolution. The course introduces it in Session 26 with the bare definition, leaving the motivation for the next note; Lecture 21 of the course motivates it first by a story about radioactive waste, which we tell in Section 12.13. We follow the notes: definition first, then practice, then meaning.

> **Definition (convolution)**
>
> The convolution of two functions $f$ and $g$ is the function $f \ast g$ defined for $t > 0$ by $(f \ast g)(t) = \displaystyle\int_{0^-}^{t^+} f(\tau)\,g(t - \tau)\,d\tau$.

Points to notice, all made in the course notes:

- The variable of integration is $\tau$ (Greek "tau"). We cannot use $t$, which already appears in the upper limit and inside $g$. The letter is a dummy variable; any unused letter would do.
- The variable $t$ appears in two places: in the upper limit and in the argument of $g$. The recitation video on Session 26 makes a point of this. For each fixed $t$ the integral produces one number, and letting $t$ vary produces the function $f \ast g$.
- The limits are $0^-$ and $t^+$ so that delta functions sitting at $\tau = 0$ or $\tau = t$ are counted. If $f$ and $g$ are ordinary functions with at worst jump discontinuities, the limits may be written simply $0$ and $t$, and you will often see $(f \ast g)(t) = \int_0^t f(\tau)g(t - \tau)\,d\tau$.
- This is the *one-sided* convolution: only values on $(0^-, \infty)$ matter, and we never look at $t < 0$. (A two-sided version, with limits $\pm\infty$, is used in signal processing; we will not need it.)
- In the integrand the two functions are evaluated at arguments that add up to $t$: $\tau$ and $t - \tau$. As $\tau$ runs forward from 0 to $t$, the argument of $g$ runs backward from $t$ to 0. The name comes from this folding.

The course warns that the form of $f \ast g$ "is not very predictable" from the forms of $f$ and $g$. Practice is the only way to get a feel for it.

> **Worked example 12.8: convolving exponentials**
>
> (a) For constants $a \neq b$, $e^{at} \ast e^{bt} = \displaystyle\int_0^t e^{a\tau}e^{b(t - \tau)}\,d\tau$. The factor $e^{bt}$ does not depend on $\tau$ and comes out of the integral: $e^{bt}\displaystyle\int_0^t e^{(a - b)\tau}\,d\tau = e^{bt}\,\dfrac{e^{(a - b)t} - 1}{a - b} = \dfrac{e^{at} - e^{bt}}{a - b}$.
>
> (b) If $a = b$ the integrand is $e^{at}$, constant in $\tau$, so $e^{at} \ast e^{at} = \displaystyle\int_0^t e^{at}\,d\tau = t\,e^{at}$. This is also the limit of (a) as $b \to a$: the quotient $\frac{e^{at} - e^{bt}}{a - b}$ is a difference quotient for the derivative of $e^{at}$ with respect to $a$, which is $te^{at}$.
>
> (c) With numbers: $e^{-t} \ast e^{-3t} = \dfrac{e^{-t} - e^{-3t}}{-1 - (-3)} = \dfrac{e^{-t} - e^{-3t}}{2}$. Check at $t = 1$ by direct numerical integration: $\int_0^1 e^{-\tau}e^{-3(1 - \tau)}\,d\tau \approx 0.15905$, and $(e^{-1} - e^{-3})/2 \approx 0.15905$.
>
> Notice that $f \ast g$ vanishes at $t = 0$ in each case: the integral is over an interval of length zero. That is true whenever $f$ and $g$ are ordinary bounded functions.

> **Worked example 12.9: powers, and the constant function 1**
>
> (a) $t \ast t = \displaystyle\int_0^t \tau(t - \tau)\,d\tau = \Big[\tfrac{t\tau^2}{2} - \tfrac{\tau^3}{3}\Big]_0^t = \tfrac{t^3}{2} - \tfrac{t^3}{3} = \tfrac{t^3}{6}$.
>
> (b) $t^2 \ast t = \displaystyle\int_0^t \tau^2(t - \tau)\,d\tau = \tfrac{t^4}{3} - \tfrac{t^4}{4} = \tfrac{t^4}{12}$, and in the other order $t \ast t^2 = \displaystyle\int_0^t \tau(t - \tau)^2\,d\tau = \int_0^t (t^2\tau - 2t\tau^2 + \tau^3)\,d\tau = \tfrac{t^4}{2} - \tfrac{2t^4}{3} + \tfrac{t^4}{4} = \tfrac{t^4}{12}$. The same answer, by two quite different integrals.
>
> (c) For any $q$, $(1 \ast q)(t) = \displaystyle\int_{0^-}^{t^+} q(\tau)\,d\tau$: convolving with the constant 1 is integrating from 0. So $1 \ast t = \tfrac{t^2}{2}$ and $1 \ast 1 = t$. In particular $1 \ast q \neq q$: the number 1, the identity for ordinary multiplication, is *not* an identity for convolution.

### Properties

The course lists the algebraic properties of convolution. We state them together and prove them.

> **Theorem 12.4 (properties of convolution)**
>
> For functions on $t > 0$ and constants $c_1, c_2$ (the proofs below treat ordinary piecewise continuous functions, plus delta functions in property 4; the course asserts that properties 1 to 3 persist for generalized functions, and we use them that way without proving it):
>
> 1. Linearity: $(c_1f_1 + c_2f_2) \ast g = c_1(f_1 \ast g) + c_2(f_2 \ast g)$.
> 2. Commutativity: $f \ast g = g \ast f$.
> 3. Associativity: $f \ast (g \ast h) = (f \ast g) \ast h$.
> 4. Delta functions: $\delta \ast f = f$ (at every $t > 0$ where $f$ is continuous), and for $a > 0$, $\big(\delta(t - a) \ast f\big)(t) = f(t - a)$ for $t > a$ and $0$ for $0 < t < a$.

**Proof.** *Linearity* is the linearity of the integral: the integrand of $(c_1f_1 + c_2f_2) \ast g$ is $c_1f_1(\tau)g(t - \tau) + c_2f_2(\tau)g(t - \tau)$.

*Commutativity.* Substitute $v = t - \tau$, so $d\tau = -dv$. When $\tau = 0^-$, $v = t^+$; when $\tau = t^+$, $v = 0^-$. Then

$$
(f \ast g)(t) = \int_{0^-}^{t^+} f(\tau)\,g(t - \tau)\,d\tau = \int_{t^+}^{0^-} f(t - v)\,g(v)\,(-dv) = \int_{0^-}^{t^+} g(v)\,f(t - v)\,dv = (g \ast f)(t).
$$

The minus sign from $d\tau = -dv$ is absorbed by reversing the limits. The practice problems of the course point out that this is where the careful signs on $0^-$ and $t^+$ earn their keep: a reversal swaps them.

*Associativity* (the course leaves this as an exercise; here is the argument for ordinary continuous functions). By definition,

$$
\big((f \ast g) \ast h\big)(t) = \int_0^t (f \ast g)(s)\,h(t - s)\,ds = \int_0^t\!\!\int_0^s f(\tau)\,g(s - \tau)\,h(t - s)\,d\tau\,ds .
$$

The double integral runs over the triangle $0 \le \tau \le s \le t$. Reverse the order: for fixed $\tau$ between $0$ and $t$, $s$ runs from $\tau$ to $t$. Then substitute $r = s - \tau$, which runs from $0$ to $t - \tau$, with $t - s = (t - \tau) - r$:

$$
\int_0^t f(\tau)\left(\int_\tau^t g(s - \tau)\,h(t - s)\,ds\right)d\tau = \int_0^t f(\tau)\left(\int_0^{t - \tau} g(r)\,h\big((t - \tau) - r\big)\,dr\right)d\tau = \int_0^t f(\tau)\,(g \ast h)(t - \tau)\,d\tau,
$$

which is $\big(f \ast (g \ast h)\big)(t)$. Reversing the order is legitimate for continuous integrands on a bounded triangle.

*Delta functions.* By the sifting property, for $t > 0$,

$$
(\delta \ast f)(t) = \int_{0^-}^{t^+} \delta(\tau)\,f(t - \tau)\,d\tau = f(t - 0) = f(t),
$$

because the spike at $\tau = 0$ lies inside $[0^-, t^+]$. With $\delta(\tau - a)$ the spike is at $\tau = a$; it lies inside the interval when $t > a$, giving $f(t - a)$, and outside it when $0 < t < a$, giving 0. ∎

If we agree, as the one-sided theory does, that every function is zero for negative time, then property 4 says $\delta(t - a) \ast f = u(t - a)\,f(t - a)$: convolving with a shifted delta delays the signal by $a$. The practice problems of Session 26 derive this from the sifting property and note that it requires $f$ to vanish for $t < 0$.

### Convolution as a kind of multiplication

The course encourages you to think of convolution as a product of functions, often called the **convolution product**. It is commutative, associative and distributive over addition, and it has an identity element, $\delta(t)$, just as ordinary multiplication has the identity 1.

The analogy has limits, and they are instructive. The identity is $\delta$, not the number 1 (Worked example 12.9(c)). Convolution with 1 is integration, so "multiplying by 1" changes the function. And $(f \ast g)(t)$ at a given time depends on all the values of $f$ and $g$ on $[0, t]$, not just on $f(t)$ and $g(t)$. Ordinary multiplication is local in time; convolution is a running, weighted mixing of the past. Chapter 14 will show the sense in which convolution really is multiplication: the Laplace transform turns $f \ast g$ into the ordinary product of the transforms. Lecture 21 of the course in fact introduces convolution from exactly this question, as the function whose Laplace transform is the product $F(s)G(s)$.

### First appearance in a differential equation

The course's second example connects convolution with a familiar calculation. Solve

$$
y' + ky = q(t), \qquad y(0) = 0,
$$

by the integrating factor $e^{kt}$ of Chapter 3. Multiplying through gives $(ye^{kt})' = q(t)e^{kt}$. Integrate from 0 to $t$ and use $y(0) = 0$:

$$
y(t)e^{kt} = \int_0^t q(\tau)e^{k\tau}\,d\tau \qquad\Longrightarrow\qquad y(t) = \int_0^t q(\tau)\,e^{-k(t - \tau)}\,d\tau = \big(q \ast e^{-kt}\big)(t).
$$

The solution from rest is the input convolved with $e^{-kt}$. And $e^{-kt}$ is exactly the unit impulse response of $D + k$ found in Section 12.7. That is no accident. The next section shows that the same statement holds for every LTI operator.

## 12.11 Green's formula

> **Theorem 12.5 (Green's formula)**
>
> Let $p(D)$ be a polynomial differential operator with constant coefficients, and let $w(t)$ be its unit impulse response: the solution of $p(D)w = \delta(t)$ with rest initial conditions. Then for any input $f(t)$ the solution of $p(D)y = f(t)$ with rest initial conditions ($y(t) = 0$ for $t < 0$) is, for $t > 0$, $y(t) = (f \ast w)(t) = \displaystyle\int_{0^-}^{t^+} f(\tau)\,w(t - \tau)\,d\tau$.

The course calls this "a wonderful formula", and gives three reasons. It tells us the response to *any* input once we know a single function, the unit impulse response. It delivers that response as an integral, which can always be computed numerically if no closed form exists. And for many physical systems the impulse response can be measured directly: tap the system and record what it does. Green's formula then predicts the response to inputs you have never tried.

By commutativity we may equally write $y = w \ast f = \int_0^t w(\tau)\,f(t - \tau)\,d\tau$; the two forms are the same number, and in a given problem one is often easier to integrate than the other. The formula holds with the same proof for systems whose "input" is a multiple of $f$, such as $T' + kT = kT_e$ with input $T_e$, as long as $w$ is defined as the response to $\delta$ *in that input*.

### Why the impulse response is called the weight function

The course uses "unit impulse response" and **weight function** interchangeably. Think of the integral as a sum. The input delivered between times $\tau$ and $\tau + d\tau$ is $f(\tau)\,d\tau$. Green's formula says the response at time $t$ is the sum of all these small pieces of past input, each multiplied by the weight $w(t - \tau)$. The weight depends only on the *elapsed time* $t - \tau$ since that piece arrived, and it is the response, $t - \tau$ time units later, to a unit kick. Recent input carries weight $w(\text{small})$; old input carries weight $w(\text{large})$. For a stable system $w$ decays, so the system gradually forgets its distant past.

To use the formula we need $w$, which the previous sections taught us to compute. For the second-order operator $mx'' + bx' + kx$ the course restates it: $w = 0$ for $t < 0$, and for $t > 0$ it solves $mx'' + bx' + kx = 0$ with $x(0) = 0$, $x'(0) = 1/m$.

> **Worked example 12.10: a constant force on an undamped oscillator**
>
> Solve $y'' + 4y = 3$ for $t > 0$ with rest initial conditions, using Green's formula, and check the result another way.
>
> *The weight function.* For $t > 0$, $w$ solves $w'' + 4w = 0$ with $w(0) = 0$ and $w'(0) = 1$, so $w = \frac12\sin 2t$.
>
> *Green's formula.* $y(t) = \displaystyle\int_0^t 3\cdot\tfrac12\sin\big(2(t - \tau)\big)\,d\tau$. An antiderivative of $\sin(2(t - \tau))$ with respect to $\tau$ is $\frac12\cos(2(t - \tau))$ (differentiate it: the chain rule produces $\frac12\cdot(-\sin(2(t - \tau)))\cdot(-2)$). So $y(t) = \tfrac32\Big[\tfrac12\cos\big(2(t - \tau)\big)\Big]_0^t = \tfrac34\big(1 - \cos 2t\big)$.
>
> *Check.* Undetermined coefficients (or the ERF with $a = 0$) gives the particular solution $y_p = \frac34$, so the general solution is $y = \frac34 + c_1\cos 2t + c_2\sin 2t$. Rest initial conditions $y(0) = 0$, $y'(0) = 0$ give $c_1 = -\frac34$ and $c_2 = 0$: the same function. Green's formula picked out exactly the right homogeneous solution. The course's Problem Set 6 remarks on this: in its solution to a similar problem the convolution "chose the transient just right" to match rest initial conditions.

The answer is $3$ times the step response $v = \frac14(1 - \cos 2t)u(t)$, as it must be: the input $3$ for $t > 0$ is $3u(t)$. In general Green's formula with $f = u$ gives $v = u \ast w = \int_0^t w(\tau)\,d\tau$, which is Theorem 12.2 again, and with $f = \delta$ it gives $\delta \ast w = w$, as it must.

> **Worked example 12.11: a push that stops**
>
> The same oscillator is pushed with unit force for half of its natural period and then released: $y'' + 4y = f(t)$ with $f(t) = 1$ for $0 \le t \le \pi/2$ and $f(t) = 0$ otherwise, rest initial conditions. (The free oscillation $\cos 2t$ has period $\pi$, so the push lasts half a period.)
>
> *Case $0 \le t \le \pi/2$.* The push is on during the whole interval $[0, t]$, so $y = \displaystyle\int_0^t \tfrac12\sin\big(2(t - \tau)\big)\,d\tau = \tfrac14\big(1 - \cos 2t\big)$, exactly as in Worked example 12.10 with 3 replaced by 1.
>
> *Case $t \ge \pi/2$.* Now $f(\tau) = 0$ for $\tau > \pi/2$, so the integral stops at $\pi/2$: $y = \displaystyle\int_0^{\pi/2} \tfrac12\sin\big(2(t - \tau)\big)\,d\tau = \tfrac14\Big[\cos\big(2(t - \tau)\big)\Big]_0^{\pi/2} = \tfrac14\big(\cos(2t - \pi) - \cos 2t\big) = -\tfrac12\cos 2t$, using $\cos(\theta - \pi) = -\cos\theta$.
>
> *Checks.* At $t = \pi/2$ the first formula gives $\frac14(1 - \cos\pi) = \frac12$ and the second $-\frac12\cos\pi = \frac12$; the slopes are $\frac12\sin 2t$ and $\sin 2t$, both 0 at $t = \pi/2$. So $y$ and $y'$ are continuous where the force switches off, as Theorem 12.1 demands for a jump in the input. Second check, by time invariance: $f = u(t) - u(t - \pi/2)$, so $y = v(t) - v(t - \pi/2)$ with $v = \frac14(1 - \cos 2t)u(t)$. For $t > \pi/2$ this is $\frac14(1 - \cos 2t) - \frac14(1 - \cos(2t - \pi)) = -\frac12\cos 2t$.

<!-- visual:f12-5 -->

The figure shows the response of Worked example 12.11 on $0 \le t \le 3\pi$, together with the two step responses whose difference it is. The push (shaded strip, $0 < t < \pi/2$) carries the mass from 0 to its maximum displacement $\frac12$, reached at exactly $t = \pi/2$ with zero velocity. After the release the mass oscillates with amplitude $\frac12$ for ever, since there is no damping. Look at the dashed curves: $v(t)$ and $-v(t - \pi/2)$ each oscillate between their own limits, and their sum is the solid curve. A push of the same strength lasting a different time would leave a smaller oscillation; Exercise 15 asks which durations give the largest and the smallest.

> **Worked example 12.12: resonance through Green's formula**
>
> Solve $x'' + 9x = 6\cos 3t$ with rest initial conditions. The input is at the natural frequency 3, so we expect resonance (Chapter 10).
>
> *Weight function:* $w = \frac13\sin 3t$ for $t > 0$ (it solves $w'' + 9w = 0$, $w(0) = 0$, $w'(0) = 1$).
>
> *Green's formula:* $x(t) = \displaystyle\int_0^t 6\cos(3\tau)\cdot\tfrac13\sin\big(3(t - \tau)\big)\,d\tau = 2\int_0^t \sin\big(3t - 3\tau\big)\cos(3\tau)\,d\tau$. Use $\sin A\cos B = \frac12\big(\sin(A + B) + \sin(A - B)\big)$ with $A = 3t - 3\tau$ and $B = 3\tau$: the integrand becomes $\frac12\big(\sin 3t + \sin(3t - 6\tau)\big)$. The first term is constant in $\tau$ and integrates to $\frac{t}{2}\sin 3t$. The second has antiderivative $\frac{1}{12}\cos(3t - 6\tau)$, which takes the values $\frac{1}{12}\cos(-3t)$ and $\frac{1}{12}\cos 3t$ at $\tau = t$ and $\tau = 0$; these are equal, so the second term integrates to 0. Hence $x(t) = 2\cdot\frac{t}{2}\sin 3t = t\sin 3t$.
>
> *Check with the resonant response formula of Chapter 10.* Complexify: $z'' + 9z = 6e^{3it}$, with $p(s) = s^2 + 9$, $p(3i) = 0$ and $p'(3i) = 6i$. So $z_p = \frac{6te^{3it}}{6i} = -it\,e^{3it}$, whose real part is $t\sin 3t$. Moreover $x(0) = 0$ and $x'(0) = \big(\sin 3t + 3t\cos 3t\big)\big|_{t = 0} = 0$, so this particular solution already satisfies rest initial conditions, as Green's formula promised.

The course's own resonance example, $2x'' + 8x = \cos 2t$, runs the same way and gives $\frac{t}{8}\sin 2t$. Notice what Green's formula did *not* need: no guess, no special resonant formula, no fitting of constants. The price is an integral.

## 12.12 Why Green's formula is true

### The course's proof: slice, kick, superpose

The course calls the proof "surprisingly direct". It uses three facts: linearity (superposition), time invariance, and the definition of an integral as a limit of Riemann sums. For simplicity take $f$ continuous; the course remarks that with care the same proof handles jumps and delta functions.

*Step 1: slice the input.* Divide the time axis into intervals of width $\Delta t$, with $t_0 = 0$, $t_1 = \Delta t$, $t_2 = 2\Delta t$, and so on. Let the $k$th **signal packet** $f_k(t)$ equal $f(t)$ for $t_k < t < t_{k+1}$ and 0 elsewhere. For $t > 0$ the input is the sum of the packets: $f = f_0 + f_1 + f_2 + \cdots$.

*Step 2: each packet is nearly an impulse.* A packet lives on a short interval near $t_k$, and its area is approximately $f(t_k)\,\Delta t$. A short burst is, to the system, an impulse of the same area (Section 12.3), so $f_k(t) \approx \big(f(t_k)\,\Delta t\big)\,\delta(t - t_k)$.

*Step 3: respond to each packet.* The response to $\delta(t)$ is $w(t)$. By time invariance the response to $\delta(t - t_k)$ is $w(t - t_k)$, and by linearity the response to the packet is approximately $y_k(t) \approx f(t_k)\,\Delta t\;w(t - t_k)$.

*Step 4: superpose.* Fix a time $T$ at which we want the response (the letter $t$ is busy). By superposition the response to $f$ is the sum of the responses to the packets:

$$
y(T) = y_0(T) + y_1(T) + \cdots \approx \Big(f(t_0)\,w(T - t_0) + f(t_1)\,w(T - t_1) + \cdots\Big)\Delta t .
$$

Every term with $t_k > T$ vanishes, because $w$ is zero for negative arguments: a kick that has not happened yet has no effect. So the sum stops at the last $t_n < T$:

$$
y(T) \approx \sum_{k = 0}^{n} f(t_k)\,w(T - t_k)\,\Delta t .
$$

*Step 5: take the limit.* This is a Riemann sum for the function $\tau \mapsto f(\tau)\,w(T - \tau)$ on $[0, T]$. As $\Delta t \to 0$ the approximations in steps 2 and 3 become exact and the sum becomes the integral

$$
y(T) = \int_0^T f(\tau)\,w(T - \tau)\,d\tau,
$$

which, apart from the names of the variables, is Green's formula.

The proof explains the formula as well as proving it. The response is a superposition of delayed, scaled copies of the impulse response, one for each slice of input. This is exactly what the course's Convolution: Accumulation Mathlet animates.

<!-- visual:i12-2 -->

The interactive above follows the course's Mathlet story of phosphate running off a farm into a lake. The input rate is $f(t) = 1 + \cos(bt)$, largest in "summer" and zero in "midwinter", and each deposit decays with weight function $w(t) = e^{-at}$. With the default step $\Delta = 1/8$, the first slice deposits $f(0)\,\Delta = 2\cdot\frac18 = \frac14$, which then decays as $\frac14e^{-at}$. Step the time slider forward one slice at a time and watch each new scaled, shifted copy of $w$ being laid on top of the earlier ones; then animate. With the defaults ($a = 0.5$, $b = 1$, $T = 6$) the Riemann sum at $T$ is $1.9263$ while the exact convolution is $2.0410$, an error of about $-0.115$; halve $\Delta$ to $1/16$ and the sum becomes $1.9833$, an error of about $-0.058$. Halving the step halves the error, as expected for a left-endpoint Riemann sum. For large $T$ the total settles into a steady oscillation whose peak comes *after* midsummer, delayed by the phase lag $\arctan(b/a)/b$ of the first-order system (Chapter 5).

### A second proof, by differentiating under the integral sign

The Riemann-sum argument is the course's proof and the one to remember. For readers who want a check that uses only calculus, here is a direct verification for continuous $f$ (supplementary; it is not in the course notes).

Let $W(t)$ be the solution, for all real $t$, of $p(D)W = 0$ with $W(0) = \cdots = W^{(n-2)}(0) = 0$ and $W^{(n-1)}(0) = 1/a_n$. By Theorem 12.3, $w = W\,u(t)$, so for $t > 0$ Green's formula reads $y(t) = \int_0^t f(\tau)\,W(t - \tau)\,d\tau$. Differentiate with the Leibniz rule $\frac{d}{dt}\int_0^t F(t, \tau)\,d\tau = F(t, t) + \int_0^t \frac{\partial F}{\partial t}(t, \tau)\,d\tau$:

$$
y'(t) = f(t)\,W(0) + \int_0^t f(\tau)\,W'(t - \tau)\,d\tau .
$$

If $n \ge 2$ then $W(0) = 0$ and the boundary term disappears. Repeating, the boundary terms $f(t)W^{(j)}(0)$ vanish for $j \le n - 2$, so

$$
y^{(j)}(t) = \int_0^t f(\tau)\,W^{(j)}(t - \tau)\,d\tau \quad (0 \le j \le n - 1), \qquad y^{(n)}(t) = \frac{f(t)}{a_n} + \int_0^t f(\tau)\,W^{(n)}(t - \tau)\,d\tau .
$$

Now form $p(D)y = a_ny^{(n)} + \cdots + a_0y$. The boundary term contributes $a_n\cdot f(t)/a_n = f(t)$, and the integrals combine into $\int_0^t f(\tau)\,\big(p(D)W\big)(t - \tau)\,d\tau = 0$. So $p(D)y = f(t)$ for $t > 0$. Finally every $y^{(j)}$ with $j \le n - 1$ is an integral over $[0, t]$ of a bounded function, so it tends to 0 as $t \to 0^+$: the post-initial values are all zero, which for a continuous input is exactly what rest initial conditions require (Theorem 12.1 with $c = 0$). (For $n = 1$ the first boundary term is $f(t)W(0) = f(t)/a_1$, and the same conclusion follows.)

### Causality

The course closes its proof with a remark on **causality**: the principle that the future does not affect the past. Green's formula shows that the response at time $t$ depends only on the input up to time $t$, since the integral stops at $t$, so every system $p(D)y = f$ with rest initial conditions is causal. Real physical systems are causal. The course gives two non-causal examples: an audio compressor that looks ahead in the recording before deciding how to compress the sound at time $t$, and the system whose output solves $y' = f(t + 1)$, which reacts at time $t$ to input that arrives one unit later.

## 12.13 Green's formula at work

### Building the formula from scratch: a polluted lake

The course's first example of Session 26, and the story with which Lecture 21 motivates convolution, constructs the formula without any differential equation at all. A pollutant is dumped into a lake at a variable rate $f(t)$ (mass per unit time), and it degrades exponentially with decay constant $a$: an amount $p$ deposited at time $\tau_k$ has shrunk to $p\,e^{-a(t - \tau_k)}$ by time $t$. The lake starts clean. How much pollutant is there at time $t$?

Slice $[0, t]$ into pieces of width $\Delta\tau$. The amount deposited during $[\tau_k, \tau_{k+1}]$ is about $f(\tau_k)\,\Delta\tau$ (a rate times a time), and by time $t$ it has decayed to about $f(\tau_k)\,\Delta\tau\;e^{-a(t - \tau_k)}$. Adding up all the slices and letting $\Delta\tau \to 0$,

$$
x(t) = \int_0^t f(\tau)\,e^{-a(t - \tau)}\,d\tau = \big(f \ast e^{-at}\big)(t).
$$

Lecture 21 emphasises the division of labour in this formula. The factor $f$ knows only how much was dumped and when; the factor $e^{-a(t - \tau)}$ knows only how the material decays. The convolution combines them. If the material did not decay at all (the lecture's "undecaying garbage"), the decay factor would be the constant 1, and the amount present would be $1 \ast f = \int_0^t f(\tau)\,d\tau$: the familiar accumulation problem of first-year calculus.

The course's second example reaches the same integral the "official" way: the lake obeys $x' + ax = f(t)$ with rest initial conditions, its weight function is $e^{-at}$ (Section 12.7), and Green's formula gives the same convolution. The two derivations are really one: the differential equation was itself obtained by slicing time.

> **Worked example 12.13: a fading source**
>
> A leaking tank releases a chemical into a pond at the rate $f(t) = 3e^{-0.1t}$ kg/day, starting at $t = 0$ when the pond is clean. The chemical breaks down with decay constant $a = 0.2$ per day. How much chemical is in the pond at time $t$, and when is the amount largest?
>
> By Green's formula with $w = e^{-0.2t}$ and Worked example 12.8(a) with exponents $-0.1$ and $-0.2$: $x(t) = 3\,\big(e^{-0.1t} \ast e^{-0.2t}\big) = 3\,\dfrac{e^{-0.1t} - e^{-0.2t}}{-0.1 + 0.2} = 30\big(e^{-0.1t} - e^{-0.2t}\big)$.
>
> *Check:* $x(0) = 0$, and $x' + 0.2x = 30(-0.1e^{-0.1t} + 0.2e^{-0.2t}) + 6(e^{-0.1t} - e^{-0.2t}) = 3e^{-0.1t}$.
>
> *Maximum:* $x'(t) = 0$ when $0.1e^{-0.1t} = 0.2e^{-0.2t}$, that is $e^{0.1t} = 2$, so $t = 10\ln 2 \approx 6.93$ days. There $e^{-0.1t} = \frac12$ and $e^{-0.2t} = \frac14$, so the maximum is $30\big(\frac12 - \frac14\big) = 7.5$ kg. After that, breakdown wins over the dwindling supply, and $x \to 0$.

### From a measured impulse response to the operator

Green's formula is most powerful when $w$ is known but the differential equation is not, for example because $w$ was measured. The course's Unit 3 exam asks exactly this kind of question: given an impulse response, find the unit step response by convolution, and then find the operator.

> **Worked example 12.14: everything from $w$**
>
> A system is known to have unit impulse response $w(t) = 2\big(e^{-t} - e^{-2t}\big)$ for $t > 0$.
>
> *Unit step response, by convolution.* $v = w \ast 1 = \displaystyle\int_0^t 2\big(e^{-s} - e^{-2s}\big)\,ds = 2\big(1 - e^{-t}\big) - \big(1 - e^{-2t}\big) = 1 - 2e^{-t} + e^{-2t} = \big(1 - e^{-t}\big)^2$.
>
> *The operator.* For $t > 0$, $w$ is a combination of $e^{-t}$ and $e^{-2t}$, so it solves a homogeneous equation whose characteristic roots include $-1$ and $-2$. Since $w(0) = 2(1 - 1) = 0$ while $w'(0) = 2(-1 + 2) = 2 \neq 0$, Theorem 12.3 says the order is 2 and $1/a_2 = 2$. So $p(s) = \frac12(s + 1)(s + 2)$ and $p(D) = \frac12\big(D^2 + 3D + 2\big)$.
>
> *Consistency check.* The step response should settle at $1/p(0)$, the constant particular solution of $p(D)x = 1$. Here $p(0) = \frac12\cdot 2 = 1$, and indeed $v(t) \to 1$.

Chapter 14 will reach the same operator by a different road, through the Laplace transform of $w$ (the transfer function). The course's Final Exam turns the box-input idea around in a similar way: for a unit push lasting from $t = 0$ to $t = 1$, Green's formula makes the response an integral of $w$ over a moving window (Exercise 17).

## 12.14 Exercises

1. **(Concept)** Let $h(t) = 0$ for $t < 0$, $h(t) = 2$ for $0 < t < 1$, $h(t) = t^2$ for $1 < t < 3$ and $h(t) = 0$ for $t > 3$. (a) Write $h$ in u-format using boxes. (b) Write it in u-format with no off switches, using the change-of-formula rule. (c) List the jumps of $h$ and their sizes. (d) Explain the difference between $u(t - 1)\,t^2$ and $u(t - 1)(t - 1)^2$ by giving the values of both at $t = 1^+$ and $t = 2$.
2. **(Computation)** (Adapted from the Session 24 quiz.) Evaluate: (a) $\int_{0^-}^{8}\big(2\delta(t + 2) + 4\delta(t) + t^3\delta(t - 2) + e^{t}\delta(t - 9)\big)\,dt$; (b) $\int_{-\infty}^{\infty}\cos t\;\delta(t - \pi)\,dt$; (c) $\int_{0^+}^{1} 7\delta(t)\,dt$; (d) $\int_{-1}^{1} e^{2t}\,\delta(t - \tfrac12)\,dt$; (e) $\int_{-\infty}^{t}\big(\delta(\tau) - \delta(\tau - 3)\big)\,d\tau$ as a function of $t$ (for $t \neq 0, 3$).
3. **(Computation)** (Adapted from Problem Set 6, Part II.) Write each function in u-format and find its generalized derivative: (a) $f(t) = 0$ for $t < 0$, $f(t) = 2 - 3t$ for $t > 0$; (b) $f(t) = t + 1$ for $0 < t < 1$ and $0$ otherwise; (c) the sawtooth $f(t) = 0$ for $t < 0$ and $f(t) = t - 2\lfloor t/2\rfloor$ for $t > 0$, where $\lfloor x\rfloor$ is the greatest integer not exceeding $x$.
4. **(Computation)** (Adapted from the Unit 3 Exam.) Let $f(t) = \big(u(t + 1) - u(t - 2)\big)\,t$. Describe the graph of $f$, find its generalized derivative, and check your answer by integrating $f'$ from $-3$ to $3$.
5. **(Application)** (Adapted from the Session 24 quiz on generalized derivatives.) A ball is thrown straight up at $19.6$ m/s at $t = 0$ and caught again at the same height at $t = 4$ s, where it stops. Take $g = 9.8$ m/s$^2$. Its velocity is $V(t) = \big(u(t) - u(t - 4)\big)(19.6 - 9.8t)$ (a capital $V$, not the step response $v$). (a) Find the generalized derivative $V'(t)$ and interpret each term. (b) Find the position $x(t)$ (height above the launch point) and show that $x'$ contains no delta functions.
6. **(Concept)** Each equation has rest initial conditions. Give the post-initial conditions $x(0^+), \ldots, x^{(n-1)}(0^+)$ without solving: (a) $5x' + x = \delta(t)$; (b) $x'' + 3x' + x = 4u(t)$ (give $x''(0^+)$ as well); (c) $4x'' + x = 2\delta(t)$; (d) $x''' + x = \delta(t)$; (e) $x' + 2x = 3\delta(t) + u(t)$.
7. **(Computation)** A house obeys Newton's law of cooling $T' + 0.5T = 0.5\,T_e$ ($t$ in hours), with the outside temperature $T_e$ as input and all temperatures measured from a common baseline. (a) Find the unit step response. (b) Find the unit impulse response. (c) Check that (b) is the derivative of (a). (d) A warm spell raises the outside temperature by 10 degrees for 4 hours: $T_e = 10\big(u(t) - u(t - 4)\big)$, with the house at rest (baseline) before. Find $T(6)$.
8. **(Derivation)** Give a second proof of Theorem 12.2 using only linearity and time invariance. (a) Show that the response from rest to the input $\frac1h\big(u(t) - u(t - h)\big)$ is $\frac1h\big(v(t) - v(t - h)\big)$. (b) Let $h \to 0$. (c) For $p(D) = D + k$, check that the formula in (a) reproduces, for $t > h$, the box response $x_h$ of Section 12.7.
9. **(Computation)** For $p(D) = D^2 + 6D + 8$ find the unit impulse response $w$ and the unit step response $v$, and verify both $v' = w$ and $v(t) = \int_0^t w(s)\,ds$.
10. **(Derivation)** A mass is driven through a dashpot: $x'' + 2x' + 5x = 2y'$, with input $y$. (a) Using the method of Section 12.8, find the post-initial conditions of the unit impulse response (the response to $y = \delta(t)$ from rest). (b) Solve for it. (c) Check your answer against $2w'$, where $w$ is the unit impulse response of $D^2 + 2D + 5$.
11. **(Computation)** (a) Find the unit impulse response of $p(D) = D^3 + D$. (b) Use time invariance to solve $x''' + x' = 4\delta(t - 2)$ with rest initial conditions.
12. **(Concept)** (Adapted from Problem Set 6, Part II.) Find the operator $p(D)$ whose unit impulse response is: (a) $5u(t)$; (b) $\frac12t^2u(t)$; (c) $e^{-t}\sin(2t)\,u(t)$.
13. **(Computation)** Compute from the definition: (a) $t \ast e^{t}$; (b) $e^{2t} \ast e^{2t}$; (c) $\sin t \ast 1$; (d) $t^2 \ast t^2$; (e) $\sin t \ast \sin t$ (adapted from Practice Problems 26; use $\sin(t - \tau) = \sin t\cos\tau - \cos t\sin\tau$).
14. **(Proof)** Write $1^{\ast k}$ for the convolution of $k$ copies of the constant function 1. (a) Prove by induction that $1^{\ast k} = t^{k-1}/(k-1)!$ for $k \ge 1$. (b) Use associativity to deduce $t^m \ast t^n = \dfrac{m!\,n!}{(m + n + 1)!}\,t^{m+n+1}$ for integers $m, n \ge 0$. (c) Check (b) against $t \ast t$, $t^2 \ast t$ and $(t \ast t) \ast t$, the last of which Problem Set 6 computes as $t^5/120$.
15. **(Application)** The undamped oscillator $y'' + 4y = f(t)$ is pushed from rest with unit force for a duration $d > 0$: $f = u(t) - u(t - d)$. (a) Show that for $t > d$, $y(t) = \frac12\sin d\,\sin(2t - d)$. (b) Which durations leave the largest oscillation, and which leave none at all? Explain physically.
16. **(Computation)** (Adapted from Problem Set 6, Part II.) Use Green's formula to solve $x' + 2x = \sin t$ with rest initial conditions, and verify the result by substitution.
17. **(Application)** (Adapted from the Final Exam.) An operator $p(D)$ has unit impulse response $w$. The input is a unit push of duration 2: $q(t) = 1$ for $0 < t < 2$ and $0$ otherwise. (a) Find functions $a(t)$ and $b(t)$ such that the response from rest is $x(t) = \int_{a(t)}^{b(t)} w(s)\,ds$. (b) For $w = e^{-t}u(t)$ compute $x(1)$ and $x(3.5)$.
18. **(Application)** (Adapted from the Unit 3 Exam.) An operator has unit impulse response $w(t) = e^{-2t} - e^{-4t}$ for $t > 0$. (a) Find its unit step response by convolution. (b) Find the operator $p(D)$, without the Laplace transform. (c) Check that $v(t) \to 1/p(0)$.

### Solutions

> **Solution 12.1**
>
> (a) Each case is switched on by its own box: $h(t) = 2\big(u(t) - u(t - 1)\big) + t^2\big(u(t - 1) - u(t - 3)\big)$.
>
> (b) Changes of formula: at $t = 0$, from $0$ to $2$ (change $2$); at $t = 1$, from $2$ to $t^2$ (change $t^2 - 2$); at $t = 3$, from $t^2$ to $0$ (change $-t^2$). So $h(t) = 2u(t) + (t^2 - 2)\,u(t - 1) - t^2\,u(t - 3)$. Check on $1 < t < 3$: $2 + t^2 - 2 = t^2$.
>
> (c) Jump sizes are the changes evaluated at the break points: $+2$ at $t = 0$; $1 - 2 = -1$ at $t = 1$; $-9$ at $t = 3$.
>
> (d) $u(t - 1)\,t^2$ equals $t^2$ once switched on: it is $1$ at $t = 1^+$ and $4$ at $t = 2$, so it jumps by 1 at $t = 1$. $u(t - 1)(t - 1)^2$ is the parabola delayed by 1: it is $0$ at $t = 1^+$ and $1$ at $t = 2$, and it is continuous.

> **Solution 12.2**
>
> (a) Spikes at $-2$, $0$, $2$, $9$; only $0$ and $2$ lie in $[0^-, 8]$. Contributions $4$ and $2^3 = 8$; total $12$.
>
> (b) The spike at $\pi$ lies inside, so the value is $\cos\pi = -1$.
>
> (c) $0^+$ excludes the spike at 0, so the integral is $0$.
>
> (d) The spike at $\frac12$ lies in $[-1, 1]$: $e^{2\cdot\frac12} = e \approx 2.718$.
>
> (e) The running integral of $\delta(\tau)$ is $u(t)$ and that of $\delta(\tau - 3)$ is $u(t - 3)$, so the answer is $u(t) - u(t - 3)$: 0 for $t < 0$, 1 for $0 < t < 3$, 0 for $t > 3$. Integrating two opposite spikes gives a box.

> **Solution 12.3**
>
> (a) $f = (2 - 3t)\,u(t)$. Product rule with a switch: $f' = -3u(t) + (2 - 0)\,\delta(t) = -3u(t) + 2\delta(t)$. The jump at 0 is $f(0^+) - f(0^-) = 2$.
>
> (b) $f = (t + 1)\big(u(t) - u(t - 1)\big) = (t + 1)\,u(t) - (t + 1)\,u(t - 1)$. Then $f' = u(t) + 1\cdot\delta(t) - u(t - 1) - 2\,\delta(t - 1) = \big(u(t) - u(t - 1)\big) + \delta(t) - 2\delta(t - 1)$. Check the jumps: up by $1$ at $t = 0$ (from 0 to 1) and down by $2$ at $t = 1$ (from 2 to 0).
>
> (c) On $[0, 2)$, $f = t$; at $t = 2$ it drops from 2 to 0, then rises as $t - 2$, drops again at $t = 4$, and so on. In u-format with no off switches, $f = t\,u(t) - 2u(t - 2) - 2u(t - 4) - 2u(t - 6) - \cdots$ (check on $2 < t < 4$: $t - 2$). So $f' = u(t) - 2\delta(t - 2) - 2\delta(t - 4) - 2\delta(t - 6) - \cdots$. There is no spike at $t = 0$ because $f$ starts from $0$ there.

> **Solution 12.4**
>
> $f(t) = t$ for $-1 < t < 2$ and $0$ otherwise: a line segment from $(-1, -1)$ to $(2, 2)$, with jumps at both ends. At $t = -1$ it jumps from $0$ to $-1$ (size $-1$); at $t = 2$ from $2$ to $0$ (size $-2$). The regular part of the derivative is $1$ on $(-1, 2)$. So $f'(t) = \big(u(t + 1) - u(t - 2)\big) - \delta(t + 1) - 2\delta(t - 2)$.
>
> Check: $\int_{-3}^{3} f'(t)\,dt = 3 - 1 - 2 = 0$ (the regular part contributes the length 3 of the interval $(-1, 2)$), which equals $f(3) - f(-3) = 0 - 0$.

> **Solution 12.5**
>
> (a) For $0 < t < 4$ the regular part of $V'$ is $-9.8$. Jumps: at $t = 0$, from $0$ up to $19.6$ (size $+19.6$); at $t = 4$, from $V(4^-) = 19.6 - 39.2 = -19.6$ up to $0$ (size $+19.6$). So $V'(t) = 19.6\,\delta(t) - 9.8\big(u(t) - u(t - 4)\big) + 19.6\,\delta(t - 4)$. The regular part is gravity. The two spikes, both upward, are the impulses per unit mass of the throw and of the catch: both push the ball upward, one starting the rise and the other stopping the fall.
>
> (b) Integrating $19.6 - 9.8t$ from 0 gives $x = 19.6t - 4.9t^2$ for $0 < t < 4$, so $x(t) = \big(u(t) - u(t - 4)\big)(19.6t - 4.9t^2)$. At $t = 0$ the bracket $19.6t - 4.9t^2$ is $0$ and at $t = 4$ it is $78.4 - 78.4 = 0$, so $x$ is continuous at both switch points and the product rule produces delta coefficients $0$. Hence $x' = \big(u(t) - u(t - 4)\big)(19.6 - 9.8t) = V$, with no delta functions: position never jumps.

> **Solution 12.6**
>
> Use Theorem 12.1: only $x^{(n-1)}$ can jump, by $c/a_n$.
>
> (a) $n = 1$, $a_1 = 5$, $c = 1$: $x(0^+) = \frac15$.
>
> (b) $c = 0$: $x(0^+) = x'(0^+) = 0$. The equation at $t = 0^+$ then gives $x''(0^+) = 4 - 3\cdot 0 - 0 = 4$: only the second derivative jumps.
>
> (c) $n = 2$, $a_2 = 4$, $c = 2$: $x(0^+) = 0$, $x'(0^+) = \frac24 = \frac12$.
>
> (d) $n = 3$, $a_3 = 1$: $x(0^+) = x'(0^+) = 0$, $x''(0^+) = 1$.
>
> (e) The regular part $u(t)$ causes no jump; the impulse $3\delta(t)$ makes $x$ jump by $3/1$: $x(0^+) = 3$.

> **Solution 12.7**
>
> (a) Solve $T' + 0.5T = 0.5$ for $t > 0$ with $T(0^+) = 0$: $T_p = 1$, so $T = 1 + Ce^{-t/2}$ and $C = -1$. The step response is $v(t) = \big(1 - e^{-t/2}\big)u(t)$.
>
> (b) Solve $T' + 0.5T = 0.5\,\delta(t)$: $T$ jumps by $0.5$, then decays: $w(t) = 0.5\,e^{-t/2}u(t)$.
>
> (c) $v' = \frac12e^{-t/2}u(t) + (1 - 1)\,\delta(t) = w$.
>
> (d) By linearity and time invariance $T(t) = 10\big(v(t) - v(t - 4)\big)$. At $t = 6$: $T(6) = 10\big((1 - e^{-3}) - (1 - e^{-1})\big) = 10\big(e^{-1} - e^{-3}\big) \approx 3.181$ degrees above baseline. (The peak, $10(1 - e^{-2}) \approx 8.647$, comes at $t = 4$, when the warm spell ends.)

> **Solution 12.8**
>
> (a) The response to $u(t)$ is $v(t)$; by time invariance the response to $u(t - h)$ is $v(t - h)$; by linearity the response to $\frac1h\big(u(t) - u(t - h)\big)$ is $\frac1h\big(v(t) - v(t - h)\big)$. Both $v(t)$ and $v(t - h)$ are zero for $t < 0$, so this response starts from rest.
>
> (b) The inputs are the unit-area boxes $q_h$, which tend to $\delta(t)$, so their responses tend to $w$. The responses are difference quotients of $v$, which tend to $v'(t)$ (for $t > 0$, where $v$ is differentiable). Hence $w = v'$.
>
> (c) For $D + k$, $v = \frac1k(1 - e^{-kt})u(t)$. For $t > h$, $\frac1h\big(v(t) - v(t - h)\big) = \frac{1}{hk}\big(e^{-k(t - h)} - e^{-kt}\big) = \frac{e^{kh} - 1}{hk}\,e^{-kt}$, which is exactly the tail $C_3e^{-kt}$ of $x_h$ found in Section 12.7. (For $0 < t < h$ only $v(t)$ is switched on, giving $\frac{1}{hk}(1 - e^{-kt})$, the middle piece.)

> **Solution 12.9**
>
> Roots of $s^2 + 6s + 8 = (s + 2)(s + 4)$ are $-2$ and $-4$.
>
> *Impulse response:* $w = C_1e^{-2t} + C_2e^{-4t}$ with $w(0) = 0$, $w'(0) = 1$: $C_1 + C_2 = 0$ and $-2C_1 - 4C_2 = 1$. Substituting $C_2 = -C_1$: $2C_1 = 1$, so $C_1 = \frac12$, $C_2 = -\frac12$, and $w = \frac12\big(e^{-2t} - e^{-4t}\big)u(t)$.
>
> *Step response:* $x_p = \frac18$, $x = \frac18 + C_3e^{-2t} + C_4e^{-4t}$ with $x(0) = x'(0) = 0$: $C_3 + C_4 = -\frac18$ and $-2C_3 - 4C_4 = 0$, so $C_3 = -2C_4$, $-C_4 = -\frac18$, $C_4 = \frac18$, $C_3 = -\frac14$. So $v = \big(\frac18 - \frac14e^{-2t} + \frac18e^{-4t}\big)u(t)$.
>
> *Checks:* $v' = \frac12e^{-2t} - \frac12e^{-4t} = w$ for $t > 0$, with no delta since $v(0) = \frac18 - \frac14 + \frac18 = 0$. And $\int_0^t w = \frac12\Big(\frac{1 - e^{-2t}}{2} - \frac{1 - e^{-4t}}{4}\Big) = \frac18 - \frac14e^{-2t} + \frac18e^{-4t} = v$.

> **Solution 12.10**
>
> (a) Here $m = 1$, $b = 2$, $k = 5$ and the right side is $2\delta'(t)$. Let $x$ jump by $J$ and $x'$ by $K$ at 0. Then $x'$ contains $J\delta$ and $x''$ contains $J\delta' + K\delta$. The doublet terms: $J = 2$. The delta terms: $K + 2J = 0$, so $K = -4$. Post-initial conditions $x(0^+) = 2 = b/m$, $x'(0^+) = -4 = -b^2/m^2$.
>
> (b) Roots of $s^2 + 2s + 5$: $-1 \pm 2i$. So $x = e^{-t}(A\cos 2t + B\sin 2t)$ for $t > 0$; $x(0^+) = A = 2$; $x'(0^+) = -A + 2B = -4$ gives $B = -1$. The response is $e^{-t}(2\cos 2t - \sin 2t)\,u(t)$.
>
> (c) $w = \frac12e^{-t}\sin(2t)\,u(t)$ (jump $1$ in $w'$, so $\frac12\cdot 2 = 1$). Since $w(0) = 0$, $w' = \frac12e^{-t}(2\cos 2t - \sin 2t)u(t)$ with no delta, and $2w' = e^{-t}(2\cos 2t - \sin 2t)u(t)$, matching (b). This is time invariance again: the response to the derivative of an input is the derivative of the response.

> **Solution 12.11**
>
> (a) $s^3 + s = s(s^2 + 1)$ has roots $0, \pm i$, so $w = C_1 + C_2\cos t + C_3\sin t$ with $w(0) = 0$, $w'(0) = 0$, $w''(0) = 1$: $C_1 + C_2 = 0$, $C_3 = 0$, $-C_2 = 1$. So $C_2 = -1$, $C_1 = 1$, and $w = (1 - \cos t)\,u(t)$.
>
> (b) The response to $\delta(t - 2)$ is $w(t - 2)$ by time invariance; multiply by 4: $x(t) = 4\big(1 - \cos(t - 2)\big)u(t - 2)$.

> **Solution 12.12**
>
> (a) $5u(t)$ jumps by 5, so the order is 1 and $a_1 = \frac15$; the constant 5 must solve $a_1x' + a_0x = 0$, so $a_0 = 0$. $p(D) = \frac15D$. Check: $\frac15D(5u) = \delta$.
>
> (b) $w = \frac12t^2$, $w' = t$, $w'' = 1$ for $t > 0$: $w$ and $w'$ are continuous at 0, $w''$ jumps by 1. So the order is 3 with $a_3 = 1$. For $t > 0$, $a_3\cdot 0 + a_2\cdot 1 + a_1t + a_0\cdot\frac12t^2 = 0$ for all $t$ forces $a_2 = a_1 = a_0 = 0$. So $p(D) = D^3$.
>
> (c) $w(0) = 0$ and $w'(0^+) = \big(-e^{-t}\sin 2t + 2e^{-t}\cos 2t\big)\big|_0 = 2$. So the order is 2 and $a_2 = \frac12$. The function $e^{-t}\sin 2t$ belongs to the roots $-1 \pm 2i$, i.e. to $s^2 + 2s + 5$. So $p(D) = \frac12\big(D^2 + 2D + 5\big)$.

> **Solution 12.13**
>
> (a) $t \ast e^{t} = \int_0^t \tau\,e^{t - \tau}\,d\tau = e^{t}\int_0^t \tau e^{-\tau}\,d\tau$. By parts, $\int_0^t \tau e^{-\tau}\,d\tau = \big[-\tau e^{-\tau}\big]_0^t + \int_0^t e^{-\tau}\,d\tau = -te^{-t} + 1 - e^{-t}$. So $t \ast e^t = e^t - t - 1$. (Check: it vanishes at 0 with zero slope, as a convolution of two bounded functions, one of which vanishes at 0, should.)
>
> (b) Worked example 12.8(b) with $a = 2$: $te^{2t}$.
>
> (c) $\sin t \ast 1 = \int_0^t \sin\tau\,d\tau = 1 - \cos t$.
>
> (d) $t^2 \ast t^2 = \int_0^t \tau^2(t - \tau)^2\,d\tau = \int_0^t (t^2\tau^2 - 2t\tau^3 + \tau^4)\,d\tau = \frac{t^5}{3} - \frac{t^5}{2} + \frac{t^5}{5} = \frac{t^5}{30}$.
>
> (e) $\int_0^t \sin(t - \tau)\sin\tau\,d\tau = \sin t\int_0^t \cos\tau\sin\tau\,d\tau - \cos t\int_0^t \sin^2\tau\,d\tau = \sin t\cdot\frac{\sin^2 t}{2} - \cos t\Big(\frac t2 - \frac{\sin 2t}{4}\Big)$. Using $\sin 2t = 2\sin t\cos t$: $= \frac{\sin^3 t}{2} + \frac{\sin t\cos^2 t}{2} - \frac{t\cos t}{2} = \frac{\sin t - t\cos t}{2}$. By Green's formula this is the solution of $x'' + x = \sin t$ from rest, because $\sin t$ is the impulse response of $D^2 + 1$; Practice Problems 26 confirms it with the resonant ERF.

> **Solution 12.14**
>
> (a) For $k = 1$, $1^{\ast 1} = 1 = t^0/0!$. If $1^{\ast k} = t^{k-1}/(k-1)!$, then $1^{\ast(k+1)} = 1 \ast 1^{\ast k} = \int_0^t \frac{\tau^{k-1}}{(k-1)!}\,d\tau = \frac{t^k}{k!}$, using Worked example 12.9(c) (convolving with 1 integrates from 0). This completes the induction.
>
> (b) By (a), $t^m = m!\,1^{\ast(m+1)}$ and $t^n = n!\,1^{\ast(n+1)}$. By linearity and associativity (which let us drop brackets), $t^m \ast t^n = m!\,n!\;1^{\ast(m+n+2)} = m!\,n!\,\dfrac{t^{m+n+1}}{(m+n+1)!}$.
>
> (c) $m = n = 1$: $\frac{1\cdot 1}{3!}t^3 = \frac{t^3}{6}$. $m = 2$, $n = 1$: $\frac{2\cdot 1}{4!}t^4 = \frac{t^4}{12}$. Both match Worked example 12.9. Finally $(t \ast t) \ast t = \frac16\,t^3 \ast t = \frac16\cdot\frac{3!\cdot 1!}{5!}t^5 = \frac16\cdot\frac{6}{120}t^5 = \frac{t^5}{120}$.

> **Solution 12.15**
>
> (a) The step response of $D^2 + 4$ is $v = \frac14(1 - \cos 2t)u(t)$ (Worked example 12.10). By time invariance and linearity, $y = v(t) - v(t - d)$. For $t > d$: $y = \frac14\big(\cos(2t - 2d) - \cos 2t\big)$. The identity $\cos A - \cos B = -2\sin\frac{A + B}{2}\sin\frac{A - B}{2}$ with $A = 2t - 2d$, $B = 2t$ gives $\cos(2t - 2d) - \cos 2t = -2\sin(2t - d)\sin(-d) = 2\sin d\,\sin(2t - d)$. So $y = \frac12\sin d\,\sin(2t - d)$.
>
> (b) The amplitude is $\frac12|\sin d|$. It is largest, $\frac12$, when $d = \frac\pi2, \frac{3\pi}2, \ldots$ (an odd number of half periods; $d = \pi/2$ is Worked example 12.11), and zero when $d = \pi, 2\pi, \ldots$ (whole periods). Physically: during a push lasting one full period the mass swings out and comes back to rest at its starting point exactly when the force switches off, so nothing is left over. A push lasting half a period releases the mass at its farthest point, at rest, with the spring stretched as far as it ever gets.

> **Solution 12.16**
>
> The weight function of $D + 2$ is $e^{-2t}$. Green's formula: $x(t) = \int_0^t e^{-2(t - \tau)}\sin\tau\,d\tau = \operatorname{Im}\Big(e^{-2t}\int_0^t e^{(2 + i)\tau}\,d\tau\Big) = \operatorname{Im}\Big(e^{-2t}\,\frac{e^{(2 + i)t} - 1}{2 + i}\Big) = \operatorname{Im}\Big(\frac{(e^{it} - e^{-2t})(2 - i)}{5}\Big)$. The imaginary part of $(\cos t - e^{-2t} + i\sin t)(2 - i)$ is $2\sin t - \cos t + e^{-2t}$. So $x(t) = \frac15\big(2\sin t - \cos t + e^{-2t}\big)$.
>
> Check: $x(0) = \frac15(0 - 1 + 1) = 0$, and $x' + 2x = \frac15\big(2\cos t + \sin t - 2e^{-2t}\big) + \frac15\big(4\sin t - 2\cos t + 2e^{-2t}\big) = \sin t$. The convolution supplied the transient $\frac15e^{-2t}$ that makes the solution start from rest.

> **Solution 12.17**
>
> (a) Green's formula in the form $x = w \ast q$ and the substitution $s = t - \tau$: $x(t) = \int_0^t q(\tau)\,w(t - \tau)\,d\tau$. For $0 < t < 2$, $q = 1$ on all of $[0, t]$, so $x = \int_0^t w(t - \tau)\,d\tau = \int_0^t w(s)\,ds$. For $t > 2$ the integrand vanishes for $\tau > 2$, so $x = \int_0^2 w(t - \tau)\,d\tau = \int_{t - 2}^{t} w(s)\,ds$. Both cases are covered by $b(t) = t$ and $a(t) = \max(0, t - 2) = (t - 2)\,u(t - 2)$. In words: the response is the integral of $w$ over a window of the most recent 2 time units (or less, at the start).
>
> (b) $x(1) = \int_0^1 e^{-s}\,ds = 1 - e^{-1} \approx 0.6321$. $x(3.5) = \int_{1.5}^{3.5} e^{-s}\,ds = e^{-1.5} - e^{-3.5} \approx 0.1929$.

> **Solution 12.18**
>
> (a) $v = w \ast 1 = \int_0^t (e^{-2s} - e^{-4s})\,ds = \frac{1 - e^{-2t}}{2} - \frac{1 - e^{-4t}}{4} = \frac14 - \frac12e^{-2t} + \frac14e^{-4t}$ for $t > 0$.
>
> (b) For $t > 0$, $w$ combines $e^{-2t}$ and $e^{-4t}$, so the characteristic roots include $-2$ and $-4$. $w(0) = 0$ and $w'(0) = -2 + 4 = 2$, so the order is 2 with $a_2 = \frac12$: $p(s) = \frac12(s + 2)(s + 4)$, i.e. $p(D) = \frac12\big(D^2 + 6D + 8\big)$. (The course's exam reaches the same kind of answer through the transfer function, the subject of Chapter 14.)
>
> (c) $p(0) = \frac12\cdot 8 = 4$, and $v(t) \to \frac14 = 1/p(0)$.

## 12.15 Summary

Abrupt and impulsive inputs are described with two idealisations. The unit step $u(t)$ jumps from 0 to 1 at $t = 0$; shifted steps and boxes $u(t - a) - u(t - b)$ act as switches that turn any formula on and off, and every piecewise function can be written in u-format. The delta function $\delta(t)$ is the limit of unit-area boxes: a generalized function that is zero away from 0, carries total area 1, and sifts out values, so that integrals against it reduce to a single evaluation. It is the generalized derivative of the step, and in general every jump of size $J$ contributes $J\delta(t - a)$ to a derivative.

For an LTI system started from rest, a step input causes no jumps in $x, \ldots, x^{(n-1)}$, while a unit impulse makes $x^{(n-1)}$ jump by $1/a_n$. That turns the unit impulse response $w$ into a homogeneous initial value problem, and the unit step response $v$ into an ordinary forced problem with zero initial values; the two are linked by $w = v'$. Convolution $f \ast g$ combines two functions by a weighted running integral; it is linear, commutative and associative, with $\delta$ as its identity. Green's formula $y = f \ast w$ gives the rest response to any input from the single function $w$, and its proof is superposition of time-shifted impulse responses.

- $u(t - a)f(t)$ switches $f$ on at $a$; $u(t - a)f(t - a)$ delays $f$ by $a$; $\big(u(t - a) - u(t - b)\big)f(t)$ windows $f$.
- $\int_c^d f(t)\,\delta(t - a)\,dt = f(a)$ if $c < a < d$ and $0$ if $a$ is outside; $\int_{0^-}^{0^+}\delta = 1$, $\int_{0^+}^\infty\delta = 0$.
- Generalized derivative: ordinary derivative of each piece plus $J\delta(t - a)$ at each jump; $\frac{d}{dt}\big(g(t)u(t - a)\big) = g'(t)u(t - a) + g(a)\delta(t - a)$.
- Rest IC: $x \equiv 0$ for $t < 0$. Impulse response of $a_nD^n + \cdots$: homogeneous solution with $x(0) = \cdots = x^{(n-2)}(0) = 0$, $x^{(n-1)}(0) = 1/a_n$.
- First order $D + k$: $w = e^{-kt}u(t)$, $v = \frac1k(1 - e^{-kt})u(t)$. Second order: $w(0^+) = 0$, $w'(0^+) = 1/m$.
- $w = v'$ and $v = \int_0^t w$.
- $(f \ast g)(t) = \int_{0^-}^{t^+} f(\tau)g(t - \tau)\,d\tau$; $e^{at} \ast e^{bt} = \frac{e^{at} - e^{bt}}{a - b}$; $1 \ast q = \int_0^t q$; $\delta \ast f = f$.
- Green's formula: $p(D)y = f$ from rest has $y = f \ast w$; the response depends only on past input (causality).

## Sources

Primary source: MIT OpenCourseWare 18.03SC Differential Equations, Fall 2011, Arthur Mattuck, Haynes Miller and the 18.03SC Fall 2011 team, https://ocw.mit.edu/courses/18-03sc-differential-equations-fall-2011/ (license: Creative Commons BY-NC-SA).

- Session 24 (Step and Delta Functions): Introduction; Step and Box Functions; Delta Functions: Unit Impulse; quizzes Using Step Functions as Switches, Integration with Delta Functions (adapted in Exercise 2) and Generalized Derivatives (adapted in Exercise 5); problem-solving video on step and delta functions, integration and generalized derivatives; Practice Problems 24 and solutions.
- Session 25 (Unit Step and Unit Impulse Response): Introduction; Initial Conditions; First Order Unit Step Response; First Order Unit Impulse Response; Second Order Unit Step Response; Second Order Unit Impulse Response; Higher Order Unit Impulse Response; quizzes on post-initial conditions; problem-solving video on unit step and impulse responses; Practice Problems 25 and solutions.
- Session 26 (Convolution): Introduction; Definition and Properties; Green's Formula; Proof of Green's Formula; Examples; Convolution: Accumulation Mathlet and its demonstration video (the basis of interactive i12-2); problem-solving video on convolution and Green's formula; Practice Problems 26 and solutions (adapted in Exercise 13(e)).
- Lecture 21 transcript (convolution; the radioactive-dumping motivation used in Section 12.13).
- Problem Set 6: Part I (impulse responses of $D + kI$ and $D^2 + \omega_0^2I$) and Part II problems on step and delta functions, step and delta responses, and convolution (adapted in Exercises 3, 8, 12, 14 and 16).
- Unit 3 Exam, Questions 2 and 3, and solutions (adapted in Exercises 4 and 18 and Worked example 12.14); Final Exam, Question 6(e), and solution (adapted in Exercise 17).
- OCW course pages for the step and delta functions, unit step and impulse response, and convolution sessions (session overviews and activity lists).

Author-created material beyond the course (marked or noted in the text): the general proof of Theorem 12.1 for order $n$ (the course gives the argument for second order and sketches it for higher order); the associativity proof (left as an exercise in the course notes); the Leibniz-rule proof of Green's formula in Section 12.12 (supplementary); the power formula of Exercise 14; the push-duration analysis of Exercise 15; the overshoot figures of Worked example 12.5; and all numerical examples, which use original numbers modelled on the course's example types.
