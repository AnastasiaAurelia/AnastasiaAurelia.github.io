## 1.1 A rule about change, not a formula

A reservoir of cold drink sits in a warm room. You cannot write down its temperature a minute from now by looking at it, but you do know something precise about how it changes: the warmer the room is compared with the drink, the faster the drink warms up. A bank balance behaves in a similar way: the more money is in the account, the faster interest is added to it. A population of bacteria, a radioactive sample, a capacitor discharging through a resistor, a pendulum swinging, a spacecraft falling toward a planet: in each case what nature hands us is not a formula for the quantity, but a *rule that links the quantity to its own rate of change*.

A **differential equation** is exactly such a rule written in mathematics. Solving it means recovering the quantity itself, as a function of time (or of position), from the rule about how it changes. That one idea is what the whole course 18.03SC (MIT OpenCourseWare, *Differential Equations*) builds on, and it is why the subject sits at the centre of physics, engineering, biology and economics.

An analogy helps for a moment. Imagine that someone tells you only the reading of a car's speedometer at every instant and asks where the car is. Distance is recovered from speed by integrating, the calculus operation you already know. A differential equation is that situation with a twist: the speedometer reading is allowed to depend on where the car currently is. The twist is where the difficulty, and the interest, come from. (The analogy breaks as soon as the rule involves acceleration instead of speed: then one reading is not enough, and you need to know both the starting position and the starting speed. Section 1.3 makes this precise.)

This chapter does four things.

- It defines what a differential equation is and what it means to *solve* one, including how to check a proposed solution with nothing but substitution (Sections 1.2 and 1.3).
- It introduces the equation $y' = ky$, which the course calls its most important equation, and solves it completely, with a proof that nothing was missed (Sections 1.4 and 1.5).
- It shows how to turn a verbal description of a system into a differential equation, using examples from physics, finance and chemistry (Section 1.6).
- It teaches the first general solution method, *separation of variables*, together with its traps: lost solutions, implicit answers and solutions that blow up in finite time (Sections 1.7 to 1.9).

Lecture 1 of the course is candid that even very simple-looking differential equations may have no solution formula. The lecturer writes down $y' = x/y$, which can be solved by separating variables, and then two equations from the problem set, $y' = x - y^2$ and $y' = y - x^2$. Neither of these two can be separated, and they look almost the same, yet they are extremely different: one is easily solvable by a method taught a few lectures later, while the other has no solution that can be written with elementary functions. (Which is which is our own remark, not spelled out in the transcript: $y' = y - x^2$ is the solvable one, a *linear* equation of a later chapter, and $y' = x - y^2$ is the one with no elementary solution.) The geometric and numerical ways of handling such equations are the subject of the next chapter. This chapter is about the equations that *can* be solved by hand, and about why that hand-solving is still the foundation of everything else.

## 1.2 What a differential equation is

### Definition, order and notation

> **Definition 1.1 (differential equation, ordinary differential equation, order)**
>
> A **differential equation** (DE) is an equation expressing a relation between a function and its derivatives. If the unknown function has a single independent variable, so that every derivative is an ordinary derivative and not a partial one, the equation is an **ordinary differential equation** (ODE). The **order** of the equation is the order of the highest derivative that appears in it.

Here are three examples, written in the notation of the course notes:

$$
\ddot{x} + 8\dot{x} + 7x = 0, \qquad y' = 3y, \qquad \frac{d^2 y}{dt^2} = -g .
$$

The first is an equation for a function $x$ of a variable $t$. It has a second derivative as its highest one, so it is of order 2. The second involves only a first derivative, so it has order 1. The third also has order 2. Notice that the *order is not the same as the degree or the number of terms*: the equation $x^{(5)} x + \cos(t) e^{tx} + (x'' x')^6 = \sin(5t)$ is of order 5 because of the term $x^{(5)}$, however complicated the rest looks.

**Notation.** The same derivative can be written several ways, and you must be able to read all of them. For a function $y$ of $x$, the course uses

$$
\frac{dy}{dx}, \qquad y', \qquad Dy
$$

to mean exactly the same thing: the derivative of $y$ with respect to $x$. Only the first form says which variable we differentiate with respect to; for $y'$ and $Dy$ you must read it from context. When the independent variable is *time* $t$, physicists put a dot over the letter instead: $\dot{x} = dx/dt$ and $\ddot{x} = d^2x/dt^2$. For higher derivatives the equivalent forms are

$$
\frac{d^n y}{dx^n} = y^{(n)} = D^n y .
$$

The symbol $D$ is called an *operator*: it takes a function and returns another function (its derivative). It will turn out to be extremely useful in later chapters; for now treat it as shorthand. A warning about the fraction look of $dy/dx$: it is a single symbol for a derivative, not literally a quotient of two numbers. Section 1.7 shows exactly in which sense the symbols $dy$ and $dx$ may be separated, and why that is legitimate.

The course also uses a few abbreviations, which we adopt: DE for differential equation, ODE for ordinary differential equation, IVP for initial value problem and IC for initial conditions.

### Variables and parameters

In the function $f(x) = 3x^2 + 2x + 1$, the letter $x$ is the **independent variable**: we may choose it freely in the domain and then compute $f(x)$. When we also name the output, as in $y = 3x^2 + 2x + 1$, the letter $y$ is the **dependent variable**: its value depends on the value of $x$ we chose. A system can have several of either kind. In $x = st^2 - t - s$ there are two independent variables $s$, $t$ and one dependent variable $x$. In an ODE there is exactly one independent variable and one unknown function. Very often the independent variable is time, which is why the course favours the letter $t$, and the dependent variable is some dynamical quantity such as a temperature or a population.

Mathematicians (the course notes call it "abuse of notation") use the same letter for the quantity and for the function: one writes $x = x(t)$ and does not invent a new letter $f$.

A **parameter** looks like a variable, a letter standing for a number, but it plays a different role: it labels the members of a family of similar objects. In calculus, the antiderivatives of $t^2$ are

$$
\int t^2\,dt = \frac{t^3}{3} + c ,
$$

and each value of the constant of integration $c$ picks out one particular antiderivative, for instance $t^3/3 + 2$ or $t^3/3 + \pi$. We say $c$ is a **parameter**, and that the formula gives a **one-parameter family** of functions. Similarly $x(t) = c_1 e^{-t} + c_2 e^{-7t}$ is a two-parameter family. The difference between a variable and a parameter is a matter of what you hold fixed. While you are differentiating with respect to $t$, the letter $c$ is a constant; but when you wish to describe *all* the solutions at once, $c$ is the thing that varies from one solution to the next.

The same distinction appears in models. In the equation $T' = -k(T - T_E)$ for a cooling body (Section 1.6), the temperature $T$ is the dependent variable, time is the independent variable, and $k$ and the environment temperature $T_E$ are parameters, numbers describing the particular situation (the insulation and the room). Changing a parameter gives a different but related equation; changing the variable just moves along one solution.

## 1.3 Solutions, and how to check them

### What "solution" means

> **Definition 1.2 (solution)**
>
> A **solution** of a differential equation on an interval $I$ is a function, defined and differentiable as many times as the equation requires on all of $I$, that turns the equation into a true statement at every point of $I$ when it and its derivatives are substituted in.

Notice what is *not* in the definition: a method for finding it. For many equations finding a solution is hard or even impossible with elementary functions. What is always easy is the reverse job, **checking** a proposed solution. You substitute, and compare the two sides.

> **Worked example 1.1: accepting and rejecting by substitution**
>
> Question A: is $y(t) = 5e^{-2t}$ a solution of $y' = -2y$?
>
> The derivative is $y' = 5 \cdot (-2) e^{-2t} = -10e^{-2t}$. The right-hand side is $-2y = -2 \cdot 5e^{-2t} = -10 e^{-2t}$. The two sides agree for every $t$, so yes.
>
> Question B: is $y(t) = t^3$ a solution of $y' = 2y/t$ (for $t \neq 0$)?
>
> Left side: $y' = 3t^2$. Right side: $2y/t = 2t^3/t = 2t^2$. Since $3t^2 \neq 2t^2$ except at $t = 0$, which is not allowed, the function is rejected.
>
> Question C: is $y(t) = t^2$ a solution of the same equation?
>
> Left side: $y' = 2t$. Right side: $2y/t = 2t^2/t = 2t$. They agree for all $t \neq 0$, so $t^2$ is a solution, and so is $Ct^2$ for any constant $C$ (check: $y' = 2Ct$ and $2y/t = 2Ct$).

Be careful about *what a successful check proves*. It proves that the function you tested is a solution. It does not prove that it is the only one, nor that it is the one you need. For the second statement, see the subsection on initial value problems below; for the first, see the argument in Section 1.5 (Theorem 1.1) that a family of solutions contains *every* solution.

A second worked example shows the same check on a function that contains an arbitrary constant, which is what you meet most often.

> **Worked example 1.2: a whole family at once**
>
> Show that $y(x) = Ce^{3x} + \tfrac{2}{3}$ solves $\dfrac{dy}{dx} = 3y - 2$ for every constant $C$.
>
> Left side: $dy/dx = 3Ce^{3x}$ (the constant $2/3$ differentiates to 0). Right side: $3y - 2 = 3Ce^{3x} + 2 - 2 = 3Ce^{3x}$. The two sides are equal for all $x$ and all $C$. So every member of the family is a solution.
>
> Which member passes through $(0, 5)$? Put $x = 0$: $y(0) = C + \tfrac{2}{3} = 5$, so $C = \tfrac{13}{3}$.

### Many solutions: the general solution and parameters

Differential equations usually have more than one solution, and we describe them together with parameters. The simplest case is the one from calculus. The equation $dy/dx = 2x$ asks for an antiderivative of $2x$, and its solutions are

$$
y(x) = x^2 + c, \qquad c \text{ an arbitrary constant}.
$$

An expression that parametrizes all the solutions of an equation is called the **general solution**. A single member, obtained by giving the parameters particular values, is a **particular solution**.

An equation of order $2$ asks for two integrations and so tends to produce two parameters:

$$
\ddot{x} = 6t \quad\Longrightarrow\quad \dot{x} = 3t^2 + c_1 \quad\Longrightarrow\quad x(t) = t^3 + c_1 t + c_2 .
$$

Typically, and in particular for every linear equation of this course (we will see this repeatedly), an $n$-th order equation has an $n$-parameter general solution. It is a rule of thumb, not a theorem about all equations: the strange equation $(y')^2 + y^2 = 0$ is first order but has only the single solution $y = 0$. This explains the remark in Section 1.1: with a second order rule you need two pieces of starting information, not one.

### Initial value problems

An **initial value problem** (IVP) consists of a differential equation together with **initial conditions** (IC): values of the unknown function and of enough of its derivatives, all at one starting value of the independent variable. The conditions pick one member out of the general solution.

> **Worked example 1.3: fitting two initial conditions**
>
> Solve the IVP $\ddot{x} = 6t$, $x(0) = 1$, $\dot{x}(0) = -2$.
>
> The general solution is $x = t^3 + c_1 t + c_2$ and $\dot{x} = 3t^2 + c_1$. Put $t = 0$ in each: $\dot{x}(0) = c_1 = -2$ and $x(0) = c_2 = 1$. So
>
> $x(t) = t^3 - 2t + 1$.
>
> Check: $\dot{x} = 3t^2 - 2$, $\ddot{x} = 6t$ ✓, $x(0) = 1$ ✓, $\dot{x}(0) = -2$ ✓.
>
> If instead the conditions had been given at two different times, for example $x(0) = 1$ and $x(1) = 5$, the same substitution would work here ($c_2 = 1$, $1 + c_1 + 1 = 5$, so $c_1 = 3$), but that is a *boundary value problem*, a different kind of problem with different behaviour, and we do not treat it in this course.

For a first order equation one condition is the right amount. The IVP

$$
y' = 3y - 2, \qquad y(0) = 5
$$

is solved by the member of the family in Worked example 1.2 with $C = 13/3$. Checking all the claims at once: the equation (done above) and the condition ($y(0) = 13/3 + 2/3 = 5$ ✓).

### The domain of a solution

A solution comes with a domain. The convention followed by the course, and by us, is that **the domain of a solution is a single interval**. The reason will be clearer in Section 1.9, where a formula with a "gap" turns out to describe two separate solutions. When we say "the solution of the IVP", we mean the solution on the largest interval that contains the initial point and on which the formula stays valid.

## 1.4 The exponential function

### Why we need it first

The solutions of the single most important equation in this course are exponential functions, so we recall their properties before using them. The course takes them as familiar; we list the facts we shall use.

The function $x(t) = e^{at}$, with $a$ a constant, satisfies:

1. $e^0 = 1$.
2. $e^{at + c} = e^c e^{at}$ (adding exponents multiplies the powers).
3. $e^{at}$ is never $0$.
4. If $a > 0$, then $e^{at} \to \infty$ as $t \to \infty$ and $e^{at} \to 0$ as $t \to -\infty$.
5. If $a < 0$, then $e^{at} \to 0$ as $t \to \infty$ and $e^{at} \to \infty$ as $t \to -\infty$.
6. For $a > 0$ the exponential grows faster than any polynomial: $\lim_{t \to \infty} e^{at}/t^n = \infty$ for every power $n$ (for instance $e^{t}/t^3 \to \infty$), and equivalently $t^n e^{-at} \to 0$ (for instance $\lim_{t\to\infty} t e^{-t} = 0$).

Property 3 is the one that most often causes trouble later (it is why dividing by an exponential never loses a solution), so remember it. Property 6 is the reason exponential growth is so dramatic. A numerical illustration: at $t = 20$, $e^{t}/t^3 = e^{20}/8000 \approx 60{,}646$, so already at $t = 20$ the exponential is over sixty thousand times bigger than $t^3$.

### The derivative

The one property of $e^{at}$ that matters most for differential equations is its derivative. By the chain rule,

$$
\frac{d}{dt}\, e^{at} = a\, e^{at} .
$$

In words: *differentiating $e^{at}$ multiplies it by the constant $a$*. Check numerically with $a = 1$, $t = 0.5$: the difference quotient $(e^{0.501} - e^{0.5})/0.001 \approx 1.6495$ against $e^{0.5} \approx 1.6487$. The quotient is a close approximation of the derivative, as it should be for a small step.

This formula is the reason exponentials appear. A function whose derivative is a constant multiple of itself is exactly what the rule "the rate of change is proportional to the amount" describes, and the exponential is such a function.

<!-- visual:f1-1 -->

The figure shows what the exponential family looks like for the two cases $a > 0$ and $a < 0$. Look at the left panel, the growth case $a = 0.5$: every curve $Ce^{0.5t}$ for $C = -2, -1, 0, 1, 2$ is drawn. Notice three things: the curves never cross each other, the number $C$ is the height of the curve at $t = 0$, and the curve $C = 0$ (the flat line along the axis) is a solution too. In the right panel, the decay case $a = -0.5$, all the curves flatten toward the axis as $t$ grows.

## 1.5 The most important differential equation: $y' = ky$

### The rule

The equation

$$
y' = ay
$$

says that *the rate of change of $y$ is proportional to $y$*. The course says it is hardly an exaggeration to claim that much of 18.03 is an elaboration of this equation, and it recommends that whenever you see it you recognise at once that it models exponential growth or decay. The constant of proportionality is called $a$ in the course notes' introduction and $k$ in many of the problems; we write $k$ from now on, with the understanding that the two letters are interchangeable. The same equation appears in several disguises:

$$
y' = ky, \qquad \frac{dy}{dt} = ky(t), \qquad \dot{y} = ky, \qquad y' - ky = 0 .
$$

### The solution

> **Theorem 1.1 (exponential growth and decay)**
>
> Every function $y(t) = Ce^{kt}$, with $C$ any constant, is a solution of $y' = ky$ on the whole real line. Conversely, *every* solution of $y' = ky$ on an interval has this form.

**Proof.** First half, by substitution: the left side is $y' = kCe^{kt}$ and the right side is $ky = kCe^{kt}$. They are equal.

Second half. Let $y$ be any solution on an interval $I$ and define a new function $z(t) = y(t)e^{-kt}$. By the product rule and the chain rule,

$$
z'(t) = y'(t)e^{-kt} + y(t)\cdot(-k)e^{-kt} = \bigl(y'(t) - ky(t)\bigr)e^{-kt} = 0 ,
$$

because $y' = ky$. A function whose derivative is zero on an interval is constant on it (a consequence of the mean value theorem from calculus). So $z(t) = C$, that is, $y(t) = Ce^{kt}$, for some constant $C$. ∎

The second half is more than a formality. It is the reason we can say "the general solution" instead of "a family of solutions". The same trick, multiplying by a suitable exponential so the derivative collapses to zero, is the idea behind the integrating factors you will meet in later chapters. In Section 1.8 we will also solve the equation by separation of variables, and there the argument will look different: the solution $y = 0$ will appear to be "lost" and then "found again by luck".

The constant has a meaning: since $e^{k\cdot 0} = 1$, we get $y(0) = C$. The constant $C$ is the **initial value**, so the IVP $y' = ky$, $y(0) = y_0$ has exactly one solution,

$$
y(t) = y_0 e^{kt} .
$$

When $k > 0$ the solution grows (if $y_0 > 0$) and we speak of **exponential growth** with growth constant $k$; when $k < 0$ the solution decays toward zero and we speak of **exponential decay**. If $k = 0$ the equation reads $y' = 0$ and every solution is constant.

### Doubling time and half-life

Because the rule is "proportional to the current amount", the relative growth does not depend on where you start. In a growing system the time $T$ for the amount to double satisfies $y_0 e^{kT} = 2y_0$, that is $e^{kT} = 2$, so

$$
T_{\text{double}} = \frac{\ln 2}{k} \qquad (k > 0,\ y_0 \neq 0).
$$

It does not depend on $y_0$. More strongly, at *any* starting time $t$, $y(t + T) = y_0 e^{kt}e^{kT} = 2y(t)$ by property 2 of the exponential, so the amount doubles during every interval of length $T$, wherever you start counting. For decay ($k < 0$) the analogous quantity is the **half-life**, $T_{1/2} = \ln 2/|k| = -\ln 2/k$: the formula for $T$ gives a negative number there, but its absolute value is the half-life.

> **Worked example 1.4: reading a rate from data**
>
> A bacterial culture grows according to $y' = ky$. It has 500 cells at the start of an experiment and 1500 cells three hours later.
>
> Write $y = 500\,e^{kt}$. Using the second observation: $500\,e^{3k} = 1500$, so $e^{3k} = 3$, and $k = \tfrac{1}{3}\ln 3 \approx 0.3662$ per hour.
>
> Doubling time: $T = \ln 2/k = 3\ln 2/\ln 3 \approx 1.893$ hours.
>
> Prediction after 5 hours: $y(5) = 500\,e^{5k} = 500 \cdot 3^{5/3} \approx 3120$ cells (to the nearest 10).
>
> Sanity check: after 3 hours the culture has tripled and after 6 hours it should have grown ninefold to 4500. Our formula at $t = 6$ gives $500 \cdot 3^2 = 4500$ ✓.

When the data are given as a *factor per unit time* the arithmetic is even shorter. If a population increases by a factor of $e$ every year in a perfect environment, then $y(1) = e\,y(0)$ means $e^{k} = e$, so $k = 1$ per year, and the model is $y' = y$. (The first problem of the Unit 1 exam of the course is of this type.)

### Where the picture changes

An important limit of the model. $y' = ky$ with $k > 0$ allows $y$ to grow without any bound, which no real population can do forever. Real systems satisfy the equation only over a limited range of values, after which other effects (food, space, saturation) enter. The *logistic* equation, which the exam mentions, adds a bound; the course meets it in a later unit. Models are always valid within assumptions, and checking when those assumptions fail is part of the craft.

<!-- visual:i1-1 -->

The interactive experiment lets you move the growth constant $k$ and the starting value $y_0$, and watch three things at once: the curve $y_0e^{kt}$, the doubling time $\ln 2/k$ (or the half-life, when $k$ is negative), and the *residual* $y' - ky$ computed numerically along the curve, which stays at zero (up to the tiny error of the numerical derivative) because the curve is a genuine solution. Try making $k$ negative and then exactly zero, and notice what the readouts say in each case.

## 1.6 From a situation to an equation: modelling

### Some basic equations from science

Before building models, look at what the course lists as its first catalogue of differential equations from mathematics and science. Apart from the first, the notes only state them; we will solve many of them in later chapters.

| Situation | Equation | Order | What the symbols mean |
|---|---|---|---|
| Antiderivative | $dy/dx = 2x$ | 1 | solved by $y = x^2 + c$ |
| Newton's law of cooling | $T' = -k(T - T_E)$ | 1 | $T$ body temperature, $T_E$ environment, $k > 0$ |
| Falling body, constant gravity | $d^2y/dt^2 = -g$ | 2 | $y$ height, $g = 9.8$ m/s$^2$ |
| Newton's law of gravitation | $d^2r/dt^2 = -GM_E/r^2$ | 2 | $r$ distance from Earth's centre, $M_E$ its mass, $G$ gravitational constant |
| Mass on a spring (Hooke) | $m\ddot{x} + kx = 0$ | 2 | $x$ stretch, $k$ spring constant |
| Damped spring | $m\ddot{x} + b\dot{x} + kx = 0$ | 2 | $b$ damping constant |
| Damped spring with external force | $m\ddot{x} + b\dot{x} + kx = F(t)$ | 2 | $F(t)$ force varying with time |

Look at the minus signs, because they are where the physics lives. In $T' = -k(T - T_E)$ with $k > 0$, if the body is hotter than its surroundings ($T > T_E$) then $T' < 0$, so the temperature falls, and if it is colder then $T' > 0$ and it rises: the sign guarantees that $T$ always moves *toward* $T_E$. In the spring equation the sign makes the force point back toward equilibrium. A sign error in a model is not a small mistake; it turns decay into explosion.

A quick example of solving one by integration twice: the falling body. From $y'' = -g$ we get $y' = -gt + v_0$ and

$$
y(t) = -\tfrac{1}{2} g t^2 + v_0 t + h_0 ,
$$

with the two parameters now having a meaning: $h_0$ is the initial height and $v_0$ the initial velocity. Dropped (so $v_0 = 0$) from $h_0 = 100$ m, the body reaches the ground when $-4.9\,t^2 + 100 = 0$, that is, $t = \sqrt{100/4.9} \approx 4.518$ seconds.

### The method: balance of rates

The course's modelling notes lay out a pattern that works for most first order models. It has three steps.

1. **Choose symbols and units.** Name the time variable, the unknown quantity as a function of time, and every constant, with its unit.
2. **Write the change over a short time $\Delta t$ as a balance:** (change) = (amount coming in) minus (amount going out) over that interval, each to first order in $\Delta t$.
3. **Divide by $\Delta t$ and let $\Delta t \to 0$.** The difference quotient becomes the derivative.

Units are not decoration. Every term of the final equation must have the same units, and checking this catches mistakes the algebra will not.

> **Worked example 1.5: a savings account**
>
> Let $x(t)$ be the balance in dollars at time $t$ years. The account earns interest at a rate $r$ per year (units: years$^{-1}$). Over a short interval $\Delta t$ the bank adds $r\,x(t)\,\Delta t$ dollars. You also deposit money at a constant rate $q$ dollars per year, so you add $q\,\Delta t$. The balance after the interval is therefore
>
> $x(t + \Delta t) \approx x(t) + r\,x(t)\,\Delta t + q\,\Delta t$.
>
> Subtract $x(t)$ and divide by $\Delta t$:
>
> $\dfrac{x(t+\Delta t) - x(t)}{\Delta t} \approx r\,x(t) + q$,
>
> and letting $\Delta t \to 0$ gives the model $x' = rx + q$.
>
> Units: $x'$ is dollars per year; $rx$ is (year$^{-1}$)(dollars) = dollars per year; $q$ is dollars per year ✓. Withdrawals correspond to negative $q$.
>
> Numbers: $r = 0.04$ per year, $q = 1200$ dollars per year, $x(0) = 1000$. We guess a solution of the form $x = Ae^{rt} + B$. Substituting, $x' = rAe^{rt}$ must equal $rx + q = rAe^{rt} + rB + q$, which forces $rB + q = 0$, i.e. $B = -q/r = -30000$. The initial condition gives $A + B = 1000$, so $A = 31000$. The solution is
>
> $x(t) = 31000\,e^{0.04\,t} - 30000$.
>
> After ten years: $x(10) = 31000\,e^{0.4} - 30000 \approx 16246.57$ dollars. Without any deposits ($q = 0$) the same account would hold only $1000\,e^{0.4} \approx 1491.82$ dollars.
>
> Sanity check of the limit step: with monthly compounding and no deposits, ten years gives $1000(1 + 0.04/12)^{120} \approx 1490.83$ dollars. This is close to the continuous model's $1491.82$, as expected when $\Delta t = 1/12$ is small, and the discrepancy shrinks as the compounding period shrinks.

The note in the course makes a point worth repeating: the derivation did not assume the rate $r$ is constant. It could depend on time, $r(t)$, and the same limiting argument applies. (If $r$ depends on the balance $x$ itself, which banks sometimes do, the equation is no longer of the simple "linear" type, a term we will define in later chapters.)

### A model with an assumption: the cooler

The course gives a second model, the insulated cooler, because it shows how an *assumption* turns into an equation. Let $x(t)$ be the temperature inside and $y(t)$ the temperature outside, in degrees. Suppose the insulation does not change with time, so the rate of change of $x$ depends only on the current temperatures: $x' = F(x, y)$. Suppose further that it depends only on the difference $y - x$, so $x' = f(y - x)$ for some function $f$ of one variable, and that when there is no difference there is no change, $f(0) = 0$. Near $0$ a differentiable function is well approximated by its tangent line, $f(z) \approx f(0) + f'(0)z = kz$ for small $z$, with $k = f'(0)$. Replacing $f$ by this linear approximation (*linearizing*) gives

$$
x' = k(y - x), \qquad\text{that is}\qquad x' + kx = ky .
$$

This is Newton's law of cooling. The constant $k$, the *coupling constant*, measures how well heat passes through the wall: large $k$ for poor insulation, $k = 0$ for perfect insulation, and, with time measured in hours, its units must be hours$^{-1}$ so that both sides are in degrees per hour. The assumption "only small differences" is real: for very large temperature differences the linearized model need not be realistic. When $k \neq 0$, the inside temperature stops changing ($x' = 0$) exactly when $x = y$.

### Rates in and out: a mixing tank

For a tank the quantity is the *amount of salt*, not its concentration, because amounts add and concentrations do not. If the tank holds a volume $V$ of well-stirred liquid and liquid flows out at a rate $r_{\text{out}}$ (volume per time), the salt leaves at a rate equal to the concentration $x/V$ times $r_{\text{out}}$.

> **Worked example 1.6: salt in a tank**
>
> A 200-litre tank holds 50 g of salt dissolved in water. Pure water flows in at 8 litres per minute; the well-stirred mixture flows out at 8 litres per minute, so the volume stays 200 litres.
>
> Let $x(t)$ be the grams of salt at time $t$ minutes. Salt comes in at rate $0$ (the incoming water is pure) and goes out at rate $8 \cdot x/200 = 0.04x$ grams per minute. Therefore
>
> $x' = -0.04\,x, \qquad x(0) = 50$.
>
> This is the equation $y' = ky$ with $k = -0.04$ per minute. By Theorem 1.1, $x(t) = 50\,e^{-0.04t}$. The amount falls to 2 g when $50e^{-0.04t} = 2$, that is $e^{-0.04t} = 1/25$, so $t = \ln 25/0.04 \approx 80.47$ minutes.
>
> Check: the half-life is $\ln 2/0.04 \approx 17.33$ minutes. Four half-lives (69.3 minutes) leave $50/16 = 3.125$ g and five (86.6 minutes) leave $1.5625$ g, so the time to reach 2 g must lie between 69.3 and 86.6 minutes. Our $80.47$ minutes does.

## 1.7 Separation of variables

### The problem

So far we found solutions by guessing exponential forms. We now need a procedure that finds solutions rather than verifies them. The first one the course teaches applies to equations in which the two variables can be pulled onto opposite sides.

> **Definition 1.3 (separable equation)**
>
> A first order equation is **separable** if it can be written in the form
>
> $\dfrac{dy}{dx} = f(x)\,g(y)$,
>
> a product of a function of $x$ alone and a function of $y$ alone.

The equation $y' = ky$ is separable with $f(x) = k$ (a constant) and $g(y) = y$. The equation $y' = x(y - 1)$ is separable with $f(x) = x$, $g(y) = y - 1$.

### The method in five steps

1. **Separate:** divide by $g(y)$ and multiply by $dx$ so that the equation reads $\dfrac{dy}{g(y)} = f(x)\,dx$, with only $y$ on the left and only $x$ on the right.
2. **Integrate** both sides: $\displaystyle\int \frac{dy}{g(y)} = \int f(x)\,dx + c$. One constant of integration is enough.
3. **Solve** for $y$ in terms of $x$, if possible. The result of a first order equation contains one arbitrary constant.
4. **Fit the initial condition**, if any, by substituting the given point to determine the constant.
5. **Check the lost solutions:** every constant $y = r$ with $g(r) = 0$ solves the equation and may have been lost in step 1 (see Section 1.8).

### Why it is legal

The step $dy/g(y) = f(x)\,dx$ looks like manipulating fractions, which $dy/dx$ is not. The course notes remark that the method is justified by the chain rule, in the same way the change of variable in integration is justified. Here is the argument.

> **Theorem 1.2 (separation of variables)**
>
> Let $f$ be continuous on an interval $I$, and $g$ continuous with $g(y) \neq 0$ on an interval $J$. Let $G$ be an antiderivative of $1/g$ on $J$ and $F$ an antiderivative of $f$ on $I$. If $y(x)$ takes values in $J$ and solves $y' = f(x)g(y)$ on $I$, then there is a constant $c$ with
>
> $G(y(x)) = F(x) + c$ for all $x$ in $I$.
>
> Conversely, if a differentiable function $y(x)$ with values in $J$ satisfies $G(y(x)) = F(x) + c$ on $I$, it solves $y' = f(x)g(y)$.

**Proof.** Suppose $y$ is a solution. By the chain rule,

$$
\frac{d}{dx}\, G\bigl(y(x)\bigr) = G'\bigl(y(x)\bigr)\, y'(x) = \frac{1}{g(y(x))}\, f(x)\, g(y(x)) = f(x) = F'(x) .
$$

So $G(y(x)) - F(x)$ has derivative $0$ on $I$ and is therefore a constant $c$. Conversely, differentiating $G(y(x)) = F(x) + c$ with the chain rule gives $y'(x)/g(y(x)) = f(x)$; multiplying by $g(y(x)) \neq 0$ yields $y' = f(x)g(y)$. ∎

The condition $g \neq 0$ is not a technicality; it is exactly the origin of lost solutions in Section 1.8. Notice also that the proof is just the chain rule run backwards, and that is the real meaning of "multiply by $dx$ and integrate".

### Worked examples

> **Worked example 1.7: the pattern**
>
> Solve $y' = x^2(y - 2)$ with $y(0) = 5$.
>
> Separate: $\dfrac{dy}{y - 2} = x^2\,dx$. Integrate: $\ln|y - 2| = \dfrac{x^3}{3} + c_1$. Exponentiate: $|y - 2| = e^{c_1}\,e^{x^3/3}$. Remove the absolute value: $y - 2 = \pm e^{c_1}\,e^{x^3/3}$. The sign is the same at every $x$ of the interval: $y - 2$ is continuous and (because we divided by it) never $0$ there, so by the intermediate value theorem it cannot switch sign. The constant $\pm e^{c_1}$ is therefore one nonzero number, of either sign; rename it $C$:
>
> $y = 2 + Ce^{x^3/3}$.
>
> Initial condition: $y(0) = 2 + C = 5$, so $C = 3$ and $y = 2 + 3e^{x^3/3}$.
>
> Check by substitution: $y' = 3 \cdot x^2 e^{x^3/3} = x^2 (y - 2)$ ✓, and $y(0) = 5$ ✓.
>
> Note on the constant: in the course examples the constant of integration is labelled $c_1, c_2, c_3$ along the way, and "amalgamated" into one. This is legitimate because $c_2 - c_1$ is just another constant. The numbers $e^{c}$ are always positive, so the sign $\pm$ makes the final $C$ cover both signs. The value $C = 0$, which would give the constant solution $y = 2$, did not appear in our derivation; we will see in the next section that it is nevertheless a solution.

The next example is a model, and it shows the method on a fully physical problem.

> **Worked example 1.8: cooling drink**
>
> The drink of Section 1.1 is at $5$ degrees Celsius when it is put in a room at $30$ degrees. Newton's law gives $x' = k(30 - x)$, with $k = 0.2$ per hour. How long until it reaches $20$ degrees?
>
> Separate: $\dfrac{dx}{30 - x} = 0.2\,dt$. Integrate (remember $\int \frac{dx}{30 - x} = -\ln|30 - x|$): $-\ln|30 - x| = 0.2\,t + c$. Therefore $|30 - x| = e^{-c}\,e^{-0.2t}$. As in Example 1.7, $30 - x$ is continuous and never $0$ on the solution's interval, so it keeps the sign it has at $t = 0$, which is positive ($30 - 5 = 25$). Hence $30 - x = Ce^{-0.2t}$ with $C = e^{-c} > 0$.
>
> Initial condition: $30 - 5 = C$, so $C = 25$ and
>
> $x(t) = 30 - 25\,e^{-0.2\,t}$.
>
> The temperature is 20 when $25e^{-0.2t} = 10$, so $e^{-0.2t} = 0.4$ and $t = 5\ln 2.5 \approx 4.581$ hours.
>
> Check: $x' = 25 \cdot 0.2\,e^{-0.2t} = 5e^{-0.2t}$ and $k(30 - x) = 0.2 \cdot 25e^{-0.2t} = 5e^{-0.2t}$ ✓. As $t \to \infty$, $x \to 30$, the room temperature, as the sign analysis in Section 1.6 predicted.

> **Worked example 1.9: harvesting a population**
>
> A population of $x(t)$ animals grows naturally at the relative rate $k = 0.5$ per year, and a hunting policy removes animals at a constant rate $a = 100$ animals per year. The balance of rates gives $x' = kx - a$. Separate: $\dfrac{dx}{kx - a} = dt$. Integrate: $\dfrac{1}{k}\ln|kx - a| = t + c$. Then $kx - a = Ce^{kt}$, and
>
> $x(t) = \dfrac{a}{k} + \dfrac{C}{k}\,e^{kt}$; renaming $C/k$ as $C$, $x(t) = \dfrac{a}{k} + Ce^{kt}$.
>
> Separation produced only $C \neq 0$, because we divided by $kx - a$; the value $C = 0$ is the lost solution $kx - a = 0$, which we add back by hand (both sides of $x' = kx - a$ are $0$ there). The number $a/k$ is thus the constant solution (**equilibrium**): at that population natural growth $kx$ exactly balances the harvest $a$. Here $a/k = 100/0.5 = 200$ animals.
>
> Start with $x(0) = 100$, half the equilibrium. Then $C = 100 - 200 = -100$ and $x(t) = 200 - 100\,e^{0.5t}$. The population hits zero when $e^{0.5t} = 2$, that is $t = 2\ln 2 \approx 1.386$ years. In general, from $0 = (x_0 - a/k)e^{kt_e} + a/k$ one finds $t_e = \tfrac{1}{k}\ln\!\bigl(\tfrac{a}{a - kx_0}\bigr)$, valid when $x_0 < a/k$ (here $\tfrac{1}{0.5}\ln\tfrac{100}{50} = 2\ln 2$ ✓).
>
> If instead $x(0)$ is above $200$, $C > 0$ and the population grows without bound. The equilibrium is therefore **unstable**: a small departure from it is amplified, not corrected. Compare the cooling drink of Example 1.8, where the equilibrium is approached from every side.

<!-- visual:i1-2 -->

In the interactive you can slide the starting population across the equilibrium $a/k$ and watch the solution curve change from collapse to growth. Notice that the extinction time diverges as the starting value rises toward $a/k$: the closer you start to the knife edge, the longer you stay near it before leaving.

## 1.8 What can go wrong: lost solutions, implicit answers, and non-separable equations

### Lost solutions

Take the equation $y' = 2x(1 - y)^2$. The function $y = 1$ is obviously a solution: both sides are zero. Now follow the method.

$$
\frac{dy}{(1-y)^2} = 2x\,dx \quad\Longrightarrow\quad \frac{1}{1 - y} = x^2 + C \quad\Longrightarrow\quad y = 1 - \frac{1}{x^2 + C} .
$$

No value of $C$ gives $y = 1$ (the fraction $1/(x^2 + C)$ is never zero). The constant solution has been **lost** in the first step, where we divided by $(1 - y)^2$, which is legal only if $y \neq 1$.

> **Key idea: lost solutions**
>
> For the separable equation $y' = f(x)g(y)$, every root $r$ of $g$ (that is, $g(r) = 0$) gives a constant solution $y(x) = r$, since both sides become $0$. These are the solutions that division by $g(y)$ may lose. Always list them separately.
>
> When $f$ is continuous and $g$ has a continuous derivative (true near the roots of $g$ for every separable equation in this chapter except the one in the warning below), these constants are the *only* solutions that can be lost: a solution that touches a root $r$ at one point must equal $r$ everywhere. Without that hypothesis, solutions can also be glued together from pieces, as the warning below shows.

For $y' = (x + 1)e^x\,(y^2 - 8y + 7)$ the factor $y^2 - 8y + 7 = (y - 1)(y - 7)$ has roots 1 and 7, so $y = 1$ and $y = 7$ are the lost solutions. Check $y = 7$: the left side is $0$ and the right side is $(x + 1)e^x\,(49 - 56 + 7) = 0$ ✓.

What about $y' = ky$? There $g(y) = y$, so the lost solution is $y = 0$. Following the method gives $y = Ce^{kt}$ with $C = \pm e^{c_1} \neq 0$, so $y = 0$ seems to be missing. But then $C = 0$ in the final formula *does* give $y = 0$, which is a solution. The course notes call this "sloppy" luck and do not recommend relying on it: the honest statement is that the method finds all solutions that are never zero (and, by Exercise 15, a solution of $y' = ky$ that vanishes at one point vanishes everywhere), and the constant solution $y = 0$ is checked separately and found to fit into the same formula. That is exactly what Theorem 1.1's proof gives without any luck.

A lost solution is a genuine solution, and it matters. In Worked example 1.9 it is the equilibrium; in an applied problem it can be the most important solution of all (nothing happening). An initial condition such as $y(0) = 1$ for $y' = 2x(1-y)^2$ is satisfied by the lost solution and by *no* member of the family above.

> **Warning: more than one solution can pass through a point.**
>
> The equation $y' = x\sqrt{y}$ with $y(0) = 0$ has the lost solution $y = 0$ (since $g(y) = \sqrt{y}$ vanishes there). Separating gives $2\sqrt{y} = x^2/2 + C$, and $C = 0$ gives $y = x^4/16$. Both functions satisfy the IVP: for $y = x^4/16$, $y' = x^3/4$ and $x\sqrt{y} = x \cdot x^2/4 = x^3/4$ ✓. So this initial value problem does not have a unique solution. Worse, the two can be glued: the function equal to $0$ for $x \le 0$ and to $x^4/16$ for $x > 0$ is a third solution through the same point (both pieces have value $0$ and slope $0$ at $x = 0$), and it is neither a constant nor a member of the separated family. Chapter 2 develops the theorem that tells when uniqueness *is* guaranteed (it holds, for instance, for $y' = f(x)g(y)$ whenever $f$ is continuous and $g$ has a continuous derivative, as in $y' = ky$; here $g(y) = \sqrt{y}$ has no derivative at $y = 0$).

### Explicit and implicit solutions

Sometimes step 3 (solving for $y$) is impossible or unpleasant, and the answer is left as an equation relating $x$ and $y$. Such an answer is an **implicit** solution; a formula $y = \ldots$ is an **explicit** one.

> **Worked example 1.10: circles**
>
> Solve $y' = -x/y$ with $y(0) = 2$.
>
> Separate: $y\,dy = -x\,dx$. Integrate: $\dfrac{y^2}{2} = -\dfrac{x^2}{2} + c$, i.e. $x^2 + y^2 = C$ with $C = 2c$. This is already an answer: an implicit family of circles. Fit $y(0) = 2$: $0 + 4 = C$.
>
> Solving for $y$: the circle $x^2 + y^2 = 4$ gives two explicit functions, $y = \pm\sqrt{4 - x^2}$. The initial value $y(0) = 2 > 0$ selects the upper sign: $y = \sqrt{4 - x^2}$.
>
> Domain: the formula is defined for $-2 \le x \le 2$, but at $x = \pm 2$ we have $y = 0$ and the equation $y' = -x/y$ is meaningless (division by zero), and indeed the circle has a vertical tangent there. So the solution of the IVP lives on the open interval $(-2, 2)$.
>
> Check: $y' = \dfrac{-x}{\sqrt{4 - x^2}} = -\dfrac{x}{y}$ ✓.

The lesson: an implicit equation may describe several different functions, and an initial condition (together with the requirement of a single interval) picks the right branch.

### Is it separable?

The test: can the right-hand side be written as a product $f(x)\cdot g(y)$? Be willing to do algebra before deciding. The course quiz asks whether $y' + xy = x$ is separable. Rewrite it as $y' = x - xy = x(1 - y)$: this *is* of the form $f(x)g(y)$, so the answer is yes. Others:

- $y' = e^{x + y}$ is separable, since $e^{x+y} = e^x e^y$.
- $y' = x/y$ is separable ($f = x$, $g = 1/y$).
- $y' = x + y$ is **not** separable.
- $y' = x - y^2$ and $y' = y - x^2$ (the two look-alikes from Lecture 1) are not separable either.

To prove an equation is *not* separable you must exclude every possible factorization, not merely fail to find one.

> **Worked example 1.11: $x + y$ is not a product**
>
> Suppose $x + y = f(x)g(y)$ for all $x, y$. Then for any numbers $x_1, x_2, y_1, y_2$,
>
> $(x_1 + y_1)(x_2 + y_2) = f(x_1)g(y_1)f(x_2)g(y_2) = (x_1 + y_2)(x_2 + y_1)$,
>
> because both sides equal $f(x_1)f(x_2)g(y_1)g(y_2)$. Take $x_1 = y_1 = 0$ and $x_2 = y_2 = 1$. The left side is $0 \cdot 2 = 0$. The right side is $(0 + 1)(1 + 0) = 1$. Since $0 \neq 1$, no such $f$, $g$ exist.

Non-separability does not mean *unsolvable*. The equation $y' = x + y$ (it appears in the Unit 1 exam of the course) is perfectly solvable by methods of the next few chapters, and so is $y' = y - x^2$. Of the Lecture 1 look-alikes, $y' = x - y^2$ is the true troublemaker: no elementary-function solution exists, and one needs geometric and numerical methods.

### The special case $y' = ky + q$

A frequent shortcut: any equation $y' = ky + q$ with constants $k \neq 0$ and $q$ can be reduced to $y' = ky$ by the substitution $u = y + q/k$. Indeed $u' = y' = k(y + q/k) = ku$, so $u = Ce^{kt}$ and

$$
y(t) = Ce^{kt} - \frac{q}{k} .
$$

This was the pattern in Examples 1.2, 1.5 and 1.9. The course's quiz asks for the general solution of $dy/dx = 2y + 1$; in this form $k = 2$, $q = 1$, so $y = Ce^{2x} - \tfrac{1}{2}$. Check: $y' = 2Ce^{2x}$ and $2y + 1 = 2Ce^{2x} - 1 + 1$ ✓.

## 1.9 Solutions that blow up, and the domain of a solution

The equation $y' = y^2$ looks gentler than $y' = y$: the right-hand side is smaller than $y$ when $0 < y < 1$. For large $y$, however, $y^2$ is much bigger than $y$, and the effect is dramatic. Solve the IVP $y' = y^2$, $y(0) = 1$ by separation.

$$
\frac{dy}{y^2} = dx \;\Longrightarrow\; -\frac{1}{y} = x + C \;\Longrightarrow\; y = -\frac{1}{x + C} .
$$

At $x = 0$: $1 = -1/C$, so $C = -1$ and

$$
y(x) = \frac{1}{1 - x} .
$$

As $x$ increases from $0$ toward $1$, the denominator tends to $0$ and $y \to \infty$. The solution **blows up** at $x = 1$. The formula $1/(1 - x)$ also makes sense for $x > 1$, where it is negative, but it cannot be reached continuously from the part on $x < 1$: the graph has a vertical asymptote at $x = 1$. By the convention of Section 1.3 we do *not* join the two pieces: we say there are two different solutions,

$$
y = \frac{1}{1 - x},\ x \in (-\infty, 1) \qquad\text{and}\qquad y = \frac{1}{1 - x},\ x \in (1, \infty),
$$

and the solution of the IVP is the first one, since $x = 0$ lies in $(-\infty, 1)$.

<!-- visual:f1-2 -->

The figure shows the family $y = y_0/(1 - y_0 x)$, which solves $y' = y^2$ with $y(0) = y_0$. Look at where each curve with a positive starting value shoots off to infinity, and at where its blow-up time lies: the larger the starting value, the sooner it explodes. The general formula for the blow-up time is $x = 1/y_0$ (for $y_0 > 0$).

A solution with a *negative* start, $y_0 = -1$, gives $y = -1/(1 + x)$, defined and decreasing in magnitude for all $x > -1$: it does not blow up going forward in $x$ but does so at $x = -1$ going backward.

Blow-up is not a special property of the exotic: an equation as simple as $y' = 1 + y^2$ with $y(0) = 0$ is solved by separation, $\arctan y = x$, so $y = \tan x$, which blows up at $x = \pm\pi/2$, and its interval of existence is $(-\pi/2, \pi/2)$. In a model, blow-up in finite time signals that the model stops describing reality, or that something physically dramatic (a runaway) is predicted.

Compare with $y' = y$ (Theorem 1.1): all solutions exist for all $x$. Two equations that seem close have utterly different long-time behaviour, and *the domain of a solution is part of the answer*. In an IVP you should always state the interval on which your solution is valid, and remember also the lost solution $y = 0$ of $y' = y^2$, which is defined for all $x$.

<!-- visual:f1-3 -->

The second figure returns to the lost-solution example of Section 1.8. It draws the family $y = 1 - 1/(x^2 + C)$ for several values of $C$ and the constant solution $y = 1$ in a contrasting colour. See how the family never touches $y = 1$ but approaches it as $|x| \to \infty$: the lost solution is the limit curve that the family hugs, not a member of it.

## 1.10 Exercises

1. **(Concept)** State the order of each equation and say which letter is the independent variable. (a) $y'' + 4y = 0$ with $y = y(x)$. (b) $(dy/dx)^3 + y = x$. (c) $\dot{x} = 3x - 2$. (d) $D^2y - Dy = e^x$. Then rewrite (c) with $dx/dt$ instead of the dot.
2. **(Computation)** Which of these functions solve $y' = -3y + 6$? (a) $y = 2 + Ce^{-3t}$. (b) $y = Ce^{-3t}$ with $C \neq 0$. (c) $y = 2$. (d) $y = 2t$.
3. **(Computation)** Find the general solution of $\ddot{x} = 12t^2 - 6$ and the particular solution with $x(0) = 2$, $\dot{x}(0) = -1$. Verify it.
4. **(Application)** A radioactive sample has half-life 8 days. (a) What fraction remains after 20 days? (b) After how many days does 10 percent remain? (c) Write the differential equation and its decay constant.
5. **(Computation)** Solve $y' = y\cos x$, $y(0) = 2$ by separation of variables. State the lost solution of the equation and say whether the formula contains it.
6. **(Computation)** Solve $y' = 2x(1 + y^2)$, $y(0) = 1$. Give the interval on which your solution is a solution.
7. **(Concept)** Decide whether each equation is separable and justify. If it is not, prove it by the product test of Worked example 1.11. (a) $y' = xy + x$. (b) $y' = x + y$. (c) $y' = e^{x+y}$. (d) $y' = (x + y)/x$. (e) $y' = (1 + y^2)/(1 + x^2)$. (f) $y' = \sin(xy)$.
8. **(Computation)** For $y' = (x + 2)(y^2 - 5y + 6)$: (a) list the lost solutions; (b) find the implicit general solution; (c) solve the IVP $y(0) = 0$ explicitly and find the interval on which it is a solution.
9. **(Proof)** Let $k \neq 0$ and $q$ be constants. Prove that every solution of $y' = ky + q$ on an interval has the form $y = Ce^{kt} - q/k$. (Hint: imitate the proof of Theorem 1.1.)
10. **(Application)** A cup of coffee at 90 degrees Celsius sits in a room at 20 degrees. After 5 minutes it is at 60 degrees. Assume Newton's law $T' = -k(T - 20)$. Find $k$ and the time when the coffee reaches 30 degrees.
11. **(Application)** A 100-litre tank is full of pure water. Brine with 0.5 g of salt per litre flows in at 4 litres per minute, and the well-stirred mixture flows out at 4 litres per minute. (a) Write and solve the IVP for the amount of salt $x(t)$. (b) When does the tank hold 25 g? (c) What happens as $t \to \infty$?
12. **(Application)** You start a savings plan with an empty account that earns interest at rate 5 percent per year (compounded continuously, so $r = 0.05$) and deposit 2400 dollars per year continuously. (a) Write and solve the model. (b) How long until the balance is 50000 dollars?
13. **(Computation)** Solve $y' = 2y^2$ with (a) $y(0) = 1/4$ and (b) $y(0) = -1/4$. Give the domain of each solution and say where, if anywhere, it blows up.
14. **(Concept)** Solve $y' = -x/y$ with $y(0) = -3$. Show the implicit and explicit forms, the domain, and explain why $x = \pm 3$ are excluded.
15. **(Proof)** Show that if $y' = ky$ on an interval and $y(t_0) = 0$ for one point $t_0$, then $y \equiv 0$ on the whole interval. Explain what this says about solutions of $y' = ky$ and the level $y = 0$.
16. **(Application)** (Adapted from Problem Set 1.) In a town of 1000 people, a rumour spreads so that the rate of change of the number $N$ of people who have heard it is proportional to the number who have not: $N' = k(1000 - N)$. At time $0$, 10 people know it, and 5 days later 100 do. Find $k$ and the number of days until 500 know it.
17. **(Concept)** True or false, with a reason or counterexample. (a) If $y_1$ and $y_2$ solve $y' = ky$, so does $y_1 + y_2$. (b) If $y_1$ and $y_2$ solve $y' = y^2$, so does $y_1 + y_2$. (c) Every solution of $y' = y^2$ is defined for all real $x$. (d) $y = 0$ is a solution of every separable equation $y' = f(x)g(y)$.
18. **(Application)** (Adapted from Problem Set 1.) A virus makes the growth rate of a population (in thousands) decline as $k(t) = k_0/(a + t)^2$, with $a = 2$ and $k_0 = 3$, both in years. (a) Give the units of $a$ and $k_0$. (b) Write the differential equation. (c) Solve it. (d) For $x(0) = 10$, find the limiting population as $t \to \infty$ and $x(2)$.

### Solutions

> **Solution 1.1**
>
> (a) Highest derivative $y''$: order 2, independent variable $x$. (b) The highest derivative is $dy/dx$ (cubed, but still a first derivative): order 1; the independent variable is $x$ (the notation $dy/dx$ names it). (c) $\dot{x}$: order 1, independent variable $t$ (the dot means $d/dt$). (d) $D^2y$ is the second derivative: order 2, independent variable $x$ (the right side is $e^x$).
>
> Rewriting (c): $\dfrac{dx}{dt} = 3x - 2$.

> **Solution 1.2**
>
> (a) $y' = -3Ce^{-3t}$, and $-3y + 6 = -6 - 3Ce^{-3t} + 6 = -3Ce^{-3t}$. Equal, so (a) is a solution for every $C$.
>
> (b) $y' = -3Ce^{-3t}$ but $-3y + 6 = -3Ce^{-3t} + 6$. They differ by 6, so (b) is not a solution.
>
> (c) $y' = 0$ and $-3 \cdot 2 + 6 = 0$. It is a solution (it is the member $C = 0$ of the family in (a)).
>
> (d) $y' = 2$ but $-3(2t) + 6 = 6 - 6t$, which equals 2 only at $t = 2/3$. Not a solution.

> **Solution 1.3**
>
> Integrate once: $\dot{x} = 4t^3 - 6t + c_1$. Integrate again: $x = t^4 - 3t^2 + c_1 t + c_2$. Conditions: $\dot{x}(0) = c_1 = -1$ and $x(0) = c_2 = 2$. So $x(t) = t^4 - 3t^2 - t + 2$.
>
> Check: $\dot{x} = 4t^3 - 6t - 1$, $\ddot{x} = 12t^2 - 6$ ✓; $x(0) = 2$ ✓; $\dot{x}(0) = -1$ ✓.

> **Solution 1.4**
>
> The model is $y' = ky$ with $y = y_0e^{kt}$. Half-life 8 days means $e^{8k} = 1/2$, so $k = -\ln 2/8 \approx -0.0866$ per day. This answers (c): $y' = -(\ln 2/8)\,y$.
>
> (a) $y(20)/y_0 = e^{20k} = 2^{-20/8} = 2^{-2.5} \approx 0.1768$, about 17.7 percent.
>
> (b) Solve $2^{-t/8} = 0.1$: $t = 8\log_2 10 = 8 \ln 10/\ln 2 \approx 26.58$ days.
>
> Check: four half-lives (32 days) leave $1/16 = 6.25$ percent and three (24 days) leave $12.5$ percent, so 10 percent must come between 24 and 32 days ✓.

> **Solution 1.5**
>
> Here $g(y) = y$, so the lost solution is $y = 0$. Separate: $dy/y = \cos x\,dx$. Integrate: $\ln|y| = \sin x + c$. Exponentiate: $|y| = e^{c}e^{\sin x}$, so $y = Ce^{\sin x}$ with $C = \pm e^c \neq 0$. The formula contains $y = 0$ if we allow $C = 0$, and $y = 0$ really is a solution, so the general solution is $y = Ce^{\sin x}$ with any real $C$.
>
> Condition: $y(0) = Ce^{0} = C = 2$. So $y = 2e^{\sin x}$.
>
> Check: $y' = 2\cos x\,e^{\sin x} = y\cos x$ ✓.

> **Solution 1.6**
>
> Here $1 + y^2 > 0$ always, so there are no lost solutions. Separate: $dy/(1 + y^2) = 2x\,dx$. Integrate: $\arctan y = x^2 + c$. Condition: $\arctan 1 = \pi/4 = c$. Solve: $y = \tan(x^2 + \pi/4)$.
>
> The tangent is defined (and the formula is a solution) while $x^2 + \pi/4$ stays in $(-\pi/2, \pi/2)$. Since $x^2 + \pi/4 > 0$, we need $x^2 + \pi/4 < \pi/2$, i.e. $x^2 < \pi/4$, so $|x| < \sqrt{\pi}/2 \approx 0.886$. The solution blows up at $x = \pm 0.886$ and the interval is $(-\sqrt{\pi}/2, \sqrt{\pi}/2)$.
>
> Check: $y' = 2x\sec^2(x^2 + \pi/4) = 2x(1 + \tan^2(\cdot)) = 2x(1 + y^2)$ ✓.

> **Solution 1.7**
>
> (a) $xy + x = x(y + 1)$: separable. (c) $e^{x+y} = e^xe^y$: separable. (e) $\dfrac{1}{1 + x^2}\cdot(1 + y^2)$: separable.
>
> For the others, suppose the right side $F(x, y)$ equals $f(x)g(y)$. Then for all $x_1, x_2, y_1, y_2$: $F(x_1, y_1)F(x_2, y_2) = F(x_1, y_2)F(x_2, y_1)$ (both sides equal $f(x_1)f(x_2)g(y_1)g(y_2)$). A violation proves non-separability.
>
> (b) Done in Worked example 1.11: with $(x_1, x_2, y_1, y_2) = (0, 1, 0, 1)$ the two sides are $0$ and $1$.
>
> (d) $F = (x + y)/x = 1 + y/x$. Take $(x_1, x_2, y_1, y_2) = (1, 2, 0, 1)$. $F(1, 0)F(2, 1) = 1 \cdot 1.5 = 1.5$, while $F(1, 1)F(2, 0) = 2 \cdot 1 = 2$. Not equal: not separable.
>
> (f) $F = \sin(xy)$. Take $(x_1, x_2, y_1, y_2) = (1, 2, 1, 2)$. $F(1, 1)F(2, 2) = \sin 1 \sin 4 \approx -0.637$, while $F(1, 2)F(2, 1) = \sin^2 2 \approx 0.827$. Not equal: not separable.

> **Solution 1.8**
>
> (a) $g(y) = y^2 - 5y + 6 = (y - 2)(y - 3)$. The lost solutions are the constants $y = 2$ and $y = 3$.
>
> (b) Separate: $\dfrac{dy}{(y - 2)(y - 3)} = (x + 2)\,dx$. Partial fractions: $\dfrac{1}{(y-2)(y-3)} = \dfrac{1}{y - 3} - \dfrac{1}{y - 2}$ (check by combining: $\frac{(y-2) - (y-3)}{(y-2)(y-3)} = \frac{1}{(y-2)(y-3)}$). Integrate: $\ln\left|\dfrac{y - 3}{y - 2}\right| = \dfrac{x^2}{2} + 2x + c$. So $\dfrac{y - 3}{y - 2} = Ce^{x^2/2 + 2x}$, $C \neq 0$.
>
> (c) At $x = 0$, $y = 0$: $C = \dfrac{-3}{-2} = \dfrac{3}{2}$. Let $E(x) = \tfrac{3}{2}e^{x^2/2 + 2x}$. Then $y - 3 = E(y - 2)$, so $y(1 - E) = 3 - 2E$ and
>
> $y = \dfrac{3 - 2E}{1 - E}$.
>
> Check at $x = 0$: $E = 3/2$, $y = (3 - 3)/(1 - 3/2) = 0$ ✓.
>
> The formula fails where $E = 1$: $e^{x^2/2 + 2x} = 2/3$, i.e. $x^2 + 4x + 2\ln(3/2) = 0$, so $x = -2 \pm \sqrt{4 - 2\ln 1.5}$, approximately $-0.214$ and $-3.786$. The initial point $x = 0$ lies to the right of $-0.214$, so the solution is valid on $(-0.214, \infty)$, and it blows up at $x \approx -0.214$ as $x$ decreases toward it.

> **Solution 1.9**
>
> Let $y$ be any solution on an interval and put $z(t) = \bigl(y(t) + q/k\bigr)e^{-kt}$. Then $z' = \bigl(y' - k(y + q/k)\bigr)e^{-kt} = (y' - ky - q)e^{-kt} = 0$, using $y' = ky + q$. A function with zero derivative on an interval is constant, so $z = C$, and $y = Ce^{kt} - q/k$. Conversely this function satisfies $y' = kCe^{kt} = k(y + q/k) = ky + q$. ∎

> **Solution 1.10**
>
> Let $u = T - 20$. Then $u' = -ku$ and $u(0) = 70$, so $u = 70e^{-kt}$ and $T = 20 + 70e^{-kt}$ (Theorem 1.1 applied to $u$; or separate variables). At $t = 5$: $20 + 70e^{-5k} = 60$, so $e^{-5k} = 4/7$ and $k = \tfrac{1}{5}\ln(7/4) \approx 0.1119$ per minute.
>
> $T = 30$: $70e^{-kt} = 10$, $e^{-kt} = 1/7$, $t = \ln 7/k = 5\ln 7/\ln(7/4) \approx 17.39$ minutes.
>
> Check: $T(17.39) = 20 + 70 \cdot (4/7)^{17.39/5} = 20 + 70 \cdot 0.1429 = 30$ ✓.

> **Solution 1.11**
>
> (a) Salt in: $0.5 \text{ g/L} \cdot 4 \text{ L/min} = 2$ g/min. Salt out: $4 \cdot x/100 = 0.04x$ g/min. So $x' = 2 - 0.04x$, $x(0) = 0$. This is $y' = ky + q$ with $k = -0.04$, $q = 2$, so $x = Ce^{-0.04t} + 50$. The condition $x(0) = C + 50 = 0$ gives $C = -50$: $x(t) = 50(1 - e^{-0.04t})$.
>
> (b) $50(1 - e^{-0.04t}) = 25$ gives $e^{-0.04t} = 1/2$ and $t = \ln 2/0.04 \approx 17.33$ minutes.
>
> (c) As $t \to \infty$, $e^{-0.04t} \to 0$ and $x \to 50$ g, which is the concentration of the incoming brine times the volume: $0.5 \cdot 100 = 50$ ✓ (the tank ends up as salty as the inflow).

> **Solution 1.12**
>
> (a) $x' = 0.05x + 2400$, $x(0) = 0$. Here $k = 0.05$ and $q = 2400$, so $x = Ce^{0.05t} - 48000$. Condition: $C = 48000$. So $x(t) = 48000\,(e^{0.05t} - 1)$.
>
> (b) $48000(e^{0.05t} - 1) = 50000$ gives $e^{0.05t} = 98/48$ and $t = 20\ln(98/48) \approx 14.28$ years.
>
> Check: total deposits in 14.28 years are $2400 \cdot 14.28 \approx 34300$ dollars, so about $15700$ dollars came from interest, which is plausible.

> **Solution 1.13**
>
> Here $f(x) = 2$ and $g(y) = y^2$, whose only root is $y = 0$; so $y = 0$ is the lost solution (neither IC uses it, and since $g$ has a continuous derivative, no other solution can reach the value $0$). Separate: $dy/y^2 = 2\,dx$, so $-1/y = 2x + C$ and $y = -1/(2x + C)$.
>
> (a) $y(0) = 1/4$ gives $-1/C = 1/4$, $C = -4$: $y = 1/(4 - 2x)$. It blows up at $x = 2$. The solution of the IVP lives on $(-\infty, 2)$ (the interval that contains 0).
>
> (b) $y(0) = -1/4$ gives $C = 4$: $y = -1/(4 + 2x)$. It blows up at $x = -2$. The domain is $(-2, \infty)$.
>
> Check (a): $y' = 2/(4 - 2x)^2 = 2y^2$ ✓. Check (b): $y' = 2/(4 + 2x)^2 = 2y^2$ ✓.

> **Solution 1.14**
>
> Separate: $y\,dy = -x\,dx$. Integrate: $y^2/2 = -x^2/2 + c$, i.e. $x^2 + y^2 = C$ (implicit). The condition gives $0 + 9 = C$. The circle $x^2 + y^2 = 9$ contains two functions, $y = \pm\sqrt{9 - x^2}$. Since $y(0) = -3 < 0$, take the lower one: $y = -\sqrt{9 - x^2}$.
>
> Check: $y' = x/\sqrt{9 - x^2}$ and $-x/y = -x/(-\sqrt{9 - x^2}) = x/\sqrt{9 - x^2}$ ✓.
>
> At $x = \pm 3$ we have $y = 0$ and the right side $-x/y$ is undefined, and the function is not differentiable there (its graph has a vertical tangent). A solution has to satisfy the equation at every point of its domain, so the domain is the open interval $(-3, 3)$.

> **Solution 1.15**
>
> By Theorem 1.1, $y(t) = Ce^{kt}$ for some constant $C$ on the whole interval. Then $y(t_0) = Ce^{kt_0} = 0$. Since the exponential is never 0 (property 3), $C = 0$, so $y \equiv 0$. ∎
>
> Consequence: a solution of $y' = ky$ that is not identically zero never takes the value 0. Its sign is constant on the interval, and its graph never crosses or even touches the level $y = 0$. That is why dividing by $y$ in the separation step does not cut a solution into pieces.

> **Solution 1.16**
>
> The equation is $N' = k(S - N)$ with $S = 1000$. Let $u = S - N$; then $u' = -ku$, $u(0) = 990$, so $u = 990e^{-kt}$ and $N = 1000 - 990e^{-kt}$.
>
> $N(5) = 100$: $990e^{-5k} = 900$, so $e^{-5k} = 10/11$ and $k = \tfrac{1}{5}\ln 1.1 \approx 0.01906$ per day.
>
> $N = 500$: $990e^{-kt} = 500$, so $t = \ln(1.98)/k = 5\ln 1.98/\ln 1.1 \approx 35.8$ days.
>
> Check: $N(35.8) = 1000 - 990 \cdot (10/11)^{35.8/5} = 1000 - 990 \cdot 0.5051 \approx 500$ ✓.

> **Solution 1.17**
>
> (a) True. $(y_1 + y_2)' = ky_1 + ky_2 = k(y_1 + y_2)$.
>
> (b) False. $(y_1 + y_2)' = y_1^2 + y_2^2$, but $(y_1 + y_2)^2 = y_1^2 + 2y_1y_2 + y_2^2$; they agree only where $y_1y_2 = 0$. Counterexample: $y_1 = y_2 = 1/(1 - x)$ on $x < 1$. The sum $2/(1 - x)$ has derivative $2/(1 - x)^2$, while its square is $4/(1 - x)^2$.
>
> (c) False: $y = 1/(1 - x)$ blows up at $x = 1$ (Section 1.9).
>
> (d) False. If $y \equiv 0$ then $y' = 0$, so the equation requires $f(x)g(0) = 0$ for all $x$, which holds only when $g(0) = 0$ (or $f \equiv 0$). The correct statement is the lost-solution rule: $y = r$ is a solution when $g(r) = 0$. Counterexample: $y' = x(y + 1)$, where $y = 0$ would need $0 = x$ for all $x$; the constant solution is $y = -1$ instead.

> **Solution 1.18**
>
> (a) $k(t)$ has units years$^{-1}$ since $k(t)x(t)\,\Delta t$ must be in the units of $x$. The variable $t$ is in years, so $a$ must also be in years; and for $k_0/(a + t)^2$ to be years$^{-1}$, $k_0$ must be in years.
>
> (b) $x' = \dfrac{k_0}{(a + t)^2}\,x = \dfrac{3}{(2 + t)^2}\,x$.
>
> (c) Lost solution $x = 0$. Separate: $dx/x = 3(2 + t)^{-2}\,dt$. Integrate: $\ln|x| = -3/(2 + t) + c$. Exponentiate: $x = Ce^{-3/(2 + t)}$, and $C = 0$ covers $x = 0$.
>
> (d) As $t \to \infty$, $-3/(2 + t) \to 0$ and $x \to C$. The condition $x(0) = Ce^{-3/2} = 10$ gives $C = 10e^{1.5} \approx 44.82$ thousand: the population stabilizes at about 44 800. Then $x(2) = 44.82 \cdot e^{-3/4} \approx 21.17$ thousand.
>
> Check: $x' = Ce^{-3/(2+t)} \cdot 3/(2 + t)^2 = 3x/(2 + t)^2$ ✓. The exponent $-3/(2 + t)$ is dimensionless, as it must be.

## 1.11 Summary

The chapter began with the idea that nature supplies rules about change rather than formulas, and that a differential equation is such a rule. A **solution** is a function that satisfies the equation on an interval, and the one operation that is always available is *checking* a candidate by substitution. Usually there are infinitely many solutions, described by a **general solution** with parameters (one parameter for a first order equation, two for a second order one); an **initial value problem** adds initial conditions that pick out one of them.

The equation $y' = ky$, the rate of change is proportional to the amount, is the one to know by heart. Its solutions are exactly $y = Ce^{kt}$, with $C$ the starting value, and the proof (multiply by $e^{-kt}$ and the derivative collapses) shows that nothing is missed. The doubling time $\ln 2/k$ and half-life $\ln 2/|k|$ do not depend on where you start. Many models, from the cooling drink to the mixing tank, reduce to it after a shift $u = y + q/k$.

**Separation of variables** solves $y' = f(x)g(y)$ by writing $dy/g(y) = f(x)\,dx$ and integrating; its legitimacy is the chain rule. The traps are real:

- Roots of $g$ give constant solutions that dividing by $g$ may lose.
- The answer may be implicit, and an initial condition selects a branch.
- A solution may blow up in finite time, so its domain is a single interval that is part of the answer.
- Uniqueness is not automatic: $y' = x\sqrt{y}$ with $y(0) = 0$ has more than one solution.

Not every equation is separable, and not every equation can be solved by a formula; the next chapter turns to the geometric and numerical tools for those.

## Sources

Official course page: MIT OpenCourseWare, 18.03SC Differential Equations, Fall 2011, Unit I (first order differential equations): https://ocw.mit.edu/courses/18-03sc-differential-equations-fall-2011/ . The licence terms are at https://ocw.mit.edu/terms .

Course materials used in this chapter:

- Session 0 text notes: *Differential Equations*; *Notations for Derivatives*; *Variables and Parameters*; *The Exponential Function*; and the quiz *Solution to an ODE* (definition, order, checking by substitution, parameters, initial value problems).
- Session 1 text notes: *The Most Important DE*; *Other Basic Examples*; *Separation of Variables* (lost solutions and the equation $y' = ky$); *Solutions that Blow Up: The Domain of a Solution*; *Modeling by First Order Linear ODE's* (savings account, cooler, Newton's law of cooling); quizzes *Separation of Variables* and *Is it Separable?*.
- Lecture 1 (18.03 lecture transcript L1d, labelled 2006 in the corpus): introduction to first order ODEs in standard form, and the remark that equations which look similar may differ greatly in solvability. This chapter does not use the lecture's treatment of direction fields, which belongs to Chapter 2.
- Recitation / Practice Problems 1 and its solutions (oryx population with harvesting; doubling time; equilibrium; extinction time). Worked example 1.9 follows the structure with different numbers.
- Problem Set 1, Part I and Part II (and solutions): Exercise 16 is adapted from Part I Problem 5 (rumour model) and Exercise 18 from Part II Problem 1 (decreasing growth rate), with changed numbers; Worked example 1.6 adapts the mixing-tank problem (Part I Problem 8) with different numbers.
- Unit 1 Exam, Problem 1: the data-to-rate idea in Section 1.5 (a population multiplied by $e$ each year has $k = 1$).

All numbers in worked examples and exercises, and the proofs of Theorems 1.1 and 1.2, were written for this book; the "product test" of Worked example 1.11, the non-uniqueness example $y' = x\sqrt{y}$ (with its glued solution) and the remark on $(y')^2 + y^2 = 0$ are the author's additions beyond the course materials.
