## 3.1 Three questions, one equation

A cooler full of ice sits in the summer sun. A savings account earns interest while you pay money in. A tank of clean water receives a polluted stream and drains at the same rate. Ask a precise question about any of the three and you arrive at the same kind of equation:

- How warm is the root beer in the cooler after three hours?
- How much money is in the account after ten years if I deposit a fixed amount every month?
- How long until the pollutant in the tank is half as strong as the stream feeding it?

In each case a quantity $x(t)$ changes at a rate that has two parts. One part depends on the current value of $x$ (the warmer the root beer already is, the less the heat that still flows in; the more money in the account, the more interest). The other part is pushed on the system from the outside (the air temperature, the deposits, the polluted inflow). Written in symbols,

$$
\dot x + p(t)\,x = q(t).
$$

This is a **first-order linear ODE**. The dot means $d/dt$, $p(t)$ describes how the system responds to its own state, and $q(t)$ describes what is done to it from outside. This chapter, which follows Sessions 4 and 5 of MIT 18.03SC, answers four questions about this one equation:

1. What exactly makes it *linear*, and how do you recognise a linear equation when it is disguised?
2. How do you describe the situation in engineering language (system, input, output), and why does that language predict a powerful property called *superposition*?
3. How do you actually solve it? The tool is Euler's *integrating factor*, which turns the left side into the derivative of a product.
4. What do the solutions look like in the long run? Every solution splits into a *transient* that dies away and a *steady state* that remains, and the chapter shows how to read the physical meaning off both.

Chapter 1 gave you separation of variables and the idea of a model; Chapter 2 gave you direction fields and Euler's numerical method. Here you meet the first class of equations for which a single formula solves *every* case, which is why linear equations are, in the words of the course, "the most basic and probably the most important class of differential equations" and "the main focus of this course" (18.03SC, Session 4 introduction).

## 3.2 What "linear" means

### The definition

The course defines a first-order linear ODE by its form. For an unknown function $x = x(t)$ it is any equation that can be written

$$
A(t)\,\dot x + B(t)\,x = C(t),
$$

where $A$, $B$ and $C$ are given functions of $t$. Wherever $A(t) \neq 0$ you can divide by $A$ and get the **standard form**

$$
\dot x + p(t)\,x = q(t), \qquad p = \frac{B}{A}, \quad q = \frac{C}{A}.
$$

The functions $A$, $B$ (or $p$) are the **coefficients** of the equation. If they do not depend on $t$ the equation has **constant coefficients**. If the right-hand side $q$ is identically zero the equation is **homogeneous**; otherwise it is **inhomogeneous**. Be careful with the spelling and the meaning: *homogeneous* here has nothing to do with "homogenised milk". It simply means "no outside forcing term".

The course uses $x$ and a dot when the independent variable is time, and $y$ and a prime when the independent variable is some other letter such as $x$. Both are the same mathematics. When $y$ depends on $x$, the standard form reads $y' + p(x)\,y = q(x)$.

### Why the word "linear"?

Look at how the unknown appears. The equation contains $x$ and $\dot x$ only to the first power, each multiplied by a function of $t$ alone, and nothing else involving $x$. There are no products such as $x\dot x$, no powers such as $x^2$, and no functions of $x$ such as $\sin x$ or $\sqrt{x}$. Such an equation has the shape "(stuff times $x$) plus (stuff times $\dot x$) equals (stuff with no $x$ in it)", the same shape as a linear equation $ax + b = c$ in school algebra.

Define the operation $L$ that takes a function $x$ and returns $L[x] = \dot x + p(t)\,x$. Then the equation reads $L[x] = q$, and $L$ has two properties that are the real reason for the name:

$$
L[x_1 + x_2] = L[x_1] + L[x_2], \qquad L[c\,x] = c\,L[x] \quad\text{for any constant } c.
$$

Both are one-line checks from the fact that the derivative of a sum is the sum of derivatives. We will use them in Section 3.4. (The course announces that a "conceptual definition of linearity" comes in later sessions; the form definition is the starting point.)

### A test you can apply

To decide whether an equation is linear, try to rearrange it into $A(t)\dot x + B(t)\,x = C(t)$. Ask three questions:

1. After moving everything to one side, is every term either a function of $t$ alone, or $\dot x$ times a function of $t$ alone, or $x$ times a function of $t$ alone?
2. If a term like $\dot x / x$ appears, can you multiply through by $x$ without losing the structure? (This is legal for $x \neq 0$, and the course does it in a worked example below.)
3. If $x$ is trapped inside another function, such as $x^2$, $\sin x$ or $\sqrt x$, or multiplied by $\dot x$, the equation is **not** linear.

> **Worked example 3.1: spot the linear equations**
>
> From the course's quiz "Is it linear?", decide which of these are linear:
>
> 1. $\dot x + x^2 = t$
> 2. $\dot x = (t^2 + 1)(x - 1)$
> 3. $\dot x + x = t^2$
>
> Equation 1 contains $x^2$: not linear. Equation 3 is already in standard form with $p = 1$ and $q = t^2$. Equation 2 needs rearranging: expanding gives $\dot x = (t^2 + 1)x - (t^2 + 1)$, so
>
> $\dot x - (t^2 + 1)\,x = -(t^2 + 1).$
>
> This is standard form with $p(t) = -(t^2 + 1)$ and $q(t) = -(t^2 + 1)$. So 2 and 3 are linear and 1 is not, which is the course's answer.
>
> Now a second batch, from the problem-solving video on the same session. (a) $\dot y = -k y$ with $k$ constant is linear: $p = k$ and $q = 0$, a constant function is still a function of $t$. (b) $\dot y + t\,y^2 = 0$ is not linear because of $y^2$. (c) $y' + \cos(x)\,y = x^3$ is linear with $p = \cos x$ and $q = x^3$. (d) $\dot y / y = t^2$ looks suspicious, but for $y \neq 0$ it is equivalent to $\dot y - t^2 y = 0$, which is linear. (e) $x^2 y\,y' + 4x = x^3$ contains the product $y\,y'$: not linear.

### Nonlinear does not mean hopeless

Equations (b) and (e) of the example are not linear, yet a substitution can sometimes turn them into linear equations. For (b), put $u = 1/y$ (where $y \neq 0$). Then $\dot u = -\dot y / y^2 = t$ (using $\dot y = -t y^2$), which is the trivially linear equation $\dot u = t$, so $u = t^2/2 + C$ and $y = 1/(t^2/2 + C)$. For (e), put $u = y^2$, so $u' = 2y\,y'$; the equation becomes $\tfrac12 x^2 u' + 4x = x^3$, which is linear in $u$. The video presenter mentions both substitutions as an aside: nonlinear equations are sometimes linear in disguise, but you must check the form in the *original* unknown.

> **Warning: "linear" is a statement about the unknown**
>
> Whether an equation is linear depends only on how $x$ and its derivatives appear. The coefficients $p(t)$ and $q(t)$ may be as wild as you like (the equation $\dot x + \sin(t^7)\,x = e^{t}$ is linear). Conversely, a coefficient that depends on $x$ itself destroys linearity. In the bank example of the next section, an interest rate $r$ that depends on the balance $x$ gives a nonlinear equation, while an interest rate $r(t)$ that depends only on time keeps it linear.

At a point where $A(t) = 0$ the division that produces standard form fails. Solutions of $t\dot x + 2x = 0$, for instance, behave differently at $t = 0$ from anywhere else, and we will always state which interval ($t > 0$ or $t < 0$) a solution is valid on when $p$ has a singularity.

## 3.3 Systems and signals

### The bank account

Here is the model the course builds first. You have a bank account holding $x(t)$ dollars at time $t$ (years). The bank pays interest at annual rate $r$, a number with units $\text{year}^{-1}$, and you deposit money at a rate $q(t)$ dollars per year, with withdrawals counted as negative deposits.

In the old days interest was credited monthly on the balance at the start of the month. With $\Delta t = 1/12$ year, the balance one month later is

$$
x(t + \Delta t) = x(t) + r\,x(t)\,\Delta t + \bigl[\text{deposits} - \text{withdrawals between } t \text{ and } t + \Delta t\bigr].
$$

Note the factor $\Delta t$ on the interest. If $r = 0.01$ per year, you do *not* get 1% each month; you get $1/12$ of it. Now describe the deposits by their *cumulative* total $Q(t)$, the total paid in up to time $t$. If you pay in \$100 at the end of every month, $Q$ is a staircase. If you instead imagine paying continuously at \$1200 per year, $Q$ is a straight line of slope 1200, and the **rate** $q(t) = Q'(t)$ is the constant 1200. Letting the interest period shrink, the deposits in $[t, t + \Delta t]$ become $q(t)\,\Delta t$ and

$$
\frac{x(t + \Delta t) - x(t)}{\Delta t} \approx r\,x + q \quad\xrightarrow{\ \Delta t \to 0\ }\quad \dot x = r\,x + q(t).
$$

In standard form this is

$$
\dot x - r\,x = q(t),
$$

a linear equation with $p = -r$. If $r$ and $q$ vary with time the derivation is unchanged and the equation stays linear. Only if $r$ depends on $x$ would it become nonlinear.

<!-- visual:f3-1 -->

The figure shows two things at once. On the left is the cumulative-deposit graph $Q(t)$ for the monthly staircase and its smooth limit; on the right is the block diagram of the bank as a system that takes the input $q(t)$ and an initial balance $x(0)$ and produces the output $x(t)$. Notice that the staircase has jumps while the line does not, and that the *slope* of $Q$ is the deposit rate. The course's quiz "Interpret the graph" asks what transaction you are making at a point on the graph of $Q$ where the graph is rising: the slope $Q' = q$ is positive there, so you are making **deposits**; where $Q$ falls (negative slope) you are withdrawing.

### Engineering vocabulary

The left side of $\dot x - r\,x = q(t)$ says what happens inside the bank. The right side says what comes in from outside. Engineers have names for these pieces, and the course borrows them:

> **Key idea: system, input, output**
>
> The left side of the equation, the part that describes the object being studied, is the **system**. The outside influence on the right side is the **input signal** (or simply the **input**). A **signal** is a function of $t$. The unknown function $x(t)$ is the **output signal**, also called the **system response**. To solve the ODE is to find the response of the system to the input.

Two cautions. First, "system" and "input" are not mathematical terms; they describe how *you* choose to interpret the equation, and the same equation can be read in more than one way. Second, the initial condition matters too: the bank's output depends on the opening balance $x(0)$ as well as on $q(t)$, which is why the block diagram has two arrows going in. Without a specified initial condition the response is not a single function but a whole family.

### The input is not always the right side

The right-hand side of the ODE is not always the input itself. The course gives two examples.

**An RC circuit.** A resistor $R$ and a capacitor $C$ are in series with a voltage source $V(t)$, and the current $I(t)$ flows around the loop. Kirchhoff's voltage law says the voltage rises at the source equal the drops across the elements, $V = V_R + V_C$. Ohm's law gives $V_R = R\,I$, and for the capacitor $V_C' = I/C$. Differentiating the voltage law gives $V' = R\,I' + I/C$, that is,

$$
R\,\dot I + \frac{1}{C}\,I = V'(t).
$$

This is a linear equation for the current $I$. The input signal is the voltage $V(t)$ and the response is $I(t)$, but the right-hand side is $V'(t)$, the *derivative* of the input.

**Heat diffusion.** Newton's law of cooling for a body at temperature $x$ in surroundings at temperature $T_{\text{ext}}(t)$ says $\dot x = k\,(T_{\text{ext}} - x)$ with $k > 0$, that is,

$$
\dot x + k\,x = k\,T_{\text{ext}}(t).
$$

Here the input is $T_{\text{ext}}$, but the right side is $k$ times the input. We will study this equation in depth in Section 3.9. The lecturer in Lecture 3 stresses a common error: students write $\dot T + kT = T_{\text{ext}}$. Units reveal the mistake, because $\dot T$ and $kT$ have units of degrees per hour and so must everything on the right.

## 3.4 Superposition: the most important property of linear equations

### The problem it solves

Suppose you know how the system responds to the input $q_1$ and also to the input $q_2$. What does it do if you apply both together, or double one of them? For most real-world systems the answer is "run a new experiment". For linear systems the answer is "add the old results". This is the reason linear equations can be solved at all in the settings of the later chapters.

### Statement and proof

Write $q \rightsquigarrow y$ to mean "the input $q$ produces the output $y$", that is, $y$ is a solution of $\dot y + p(t)\,y = q(t)$. A **superposition** (or **linear combination**) of the signals $q_1$ and $q_2$ is $c_1 q_1 + c_2 q_2$ for constants $c_1$, $c_2$.

> **Theorem 3.1 (superposition principle for inputs)**
>
> If $q_1 \rightsquigarrow y_1$ and $q_2 \rightsquigarrow y_2$ then for all constants $c_1$, $c_2$,
>
> $c_1 q_1 + c_2 q_2 \rightsquigarrow c_1 y_1 + c_2 y_2 .$

**Proof.** Because the derivative of a sum is the sum of the derivatives and constants come out of derivatives,

$$
\frac{d(c_1 y_1 + c_2 y_2)}{dt} + p\,(c_1 y_1 + c_2 y_2) = c_1\bigl(\dot y_1 + p\,y_1\bigr) + c_2\bigl(\dot y_2 + p\,y_2\bigr) = c_1 q_1 + c_2 q_2 . \qquad ∎
$$

The proof is two lines, as the course says, and uses linearity exactly once. Note what it does *not* use: it does not need $p$ to be constant, or $q_1$, $q_2$ to be anything special. Note also what the theorem does not say: it says nothing about the initial conditions. If $y_1(0) = a$ and $y_2(0) = b$, the combination has initial value $c_1 a + c_2 b$, so initial conditions superpose as well. Section 3.7 will show that the homogeneous solutions $c\,x_h$, which correspond to input $0$, give precisely the freedom of choosing the initial value.

### The course's first examples

You do not yet know how to find solutions of these equations, but you can check the three given ones by substitution:

- (i) $\dot x + 2x = 1$ has the solution $x = \tfrac12$. Check: $0 + 2\cdot\tfrac12 = 1$.
- (ii) $\dot x + 2x = e^{-2t}$ has the solution $x = t\,e^{-2t}$. Check: $\dot x = e^{-2t} - 2t\,e^{-2t}$, so $\dot x + 2x = e^{-2t}$.
- (iii) $\dot x + 2x = 0$ has the solution $x = e^{-2t}$. Check: $-2e^{-2t} + 2e^{-2t} = 0$.

> **Worked example 3.2: assembling solutions from pieces**
>
> (a) Solve $\dot x + 2x = 1 + e^{-2t}$. The input is input (i) plus input (ii), so a solution is $x = \tfrac12 + t\,e^{-2t}$.
>
> (b) Solve $\dot x + 2x = 2 + 3e^{-2t}$. The input is $2\cdot(1) + 3\cdot(e^{-2t})$, a superposition with $c_1 = 2$, $c_2 = 3$. A solution is $x = 2\cdot\tfrac12 + 3\,t\,e^{-2t} = 1 + 3\,t\,e^{-2t}$.
>
> Check (b) directly: $\dot x = 3e^{-2t} - 6t\,e^{-2t}$ and $2x = 2 + 6t\,e^{-2t}$. Adding gives $2 + 3e^{-2t}$. ✓. At $t = 1$ the solution equals $1 + 3e^{-2} \approx 1.4060$.
>
> (c) Find *many* solutions of $\dot x + 2x = 1$. Write the input as $1 = 1 + c\cdot 0$, the superposition of input (i) and the homogeneous input (iii) with coefficient $c$. Then $x = \tfrac12 + c\,e^{-2t}$ is a solution for every $c$. In the same way $x = \tfrac12 + t\,e^{-2t} + c\,e^{-2t}$ solves part (a) for every $c$.

Part (c) is the seed of the next idea. Adding a multiple of the solution of the *homogeneous* equation never changes the input, so every inhomogeneous equation has a whole family of solutions, and Section 3.7 shows that this family is the complete solution set.

<!-- visual:i3-1 -->

The interactive lets you apply input $q = a\cdot 1 + b\cdot e^{-2t}$ with sliders for $a$ and $b$, and watch the three plotted curves: the response $\tfrac a2$ to the constant part, the response $b\,t\,e^{-2t}$ to the exponential part, and their sum. Move $a$ and $b$ and see that the sum is *always* exactly the response to the combined input; with $a = 2$ and $b = 3$ you reproduce the course's second example. The checkbox that adds the homogeneous term $c\,e^{-2t}$ shows the family of solutions that all respond to the same input.

### Superposition fails for nonlinear equations

The theorem needs linearity. Take the equation $\dot y + y^2 = q(t)$ and the two inputs $q_1 = 1 + t^2$ and $q_2 = 1$. The function $y_1 = t$ is a response to $q_1$ since $1 + t^2 = q_1$, and $y_2 = 1$ is a response to $q_2$ since $0 + 1 = q_2$. If superposition held, $y_1 + y_2 = t + 1$ would respond to $q_1 + q_2 = 2 + t^2$. Test it:

$$
\frac{d}{dt}(t + 1) + (t + 1)^2 = 1 + t^2 + 2t + 1 = (2 + t^2) + 2t .
$$

The result is too large by $2t = 2\,y_1 y_2$. In general, $(y_1 + y_2)^2 = y_1^2 + y_2^2 + 2y_1 y_2$, and the cross term $2y_1 y_2$ comes from the nonlinearity. The course video uses the same argument with $q_1 = 1$ and $q_2 = t$ in the abstract, concluding that "every linear equation satisfies the superposition principle" while a nonlinear equation generally does not. Superposition is the working definition of linearity that we will lean on repeatedly in later chapters.

## 3.5 The homogeneous equation: the system left alone

### The problem

Before adding any outside input, ask what the system does by itself. In the bank example this means no deposits and no withdrawals; in the RC circuit it means the power source is switched off. The course calls the input $0$ the **null signal**, and the equation

$$
\dot x + p(t)\,x = 0
$$

the **associated homogeneous equation** of $\dot x + p(t)\,x = q(t)$. It lets the system evolve in isolation, "without any external disturbance". The homogeneous equation is separable, so you already have the tools to solve it.

### Derivation

Follow separation of variables step by step, in the notation of the course.

1. Separate the variables (assuming $x \neq 0$): $\dfrac{dx}{x} = -p(t)\,dt$.
2. Integrate both sides. The course writes the constant as $c_1$ to save the letter $C$ for later: $\ln|x| = -\displaystyle\int p(t)\,dt + c_1$.
3. Exponentiate: $|x| = e^{c_1}\,e^{-\int p\,dt}$.
4. Rename the positive number $e^{c_1}$ as $C > 0$: $|x| = C\,e^{-\int p\,dt}$.
5. Remove the absolute value. Because $x$ is continuous and never zero, it cannot change sign on the interval, so $x = +C\,e^{-\int p\,dt}$ throughout or $x = -C\,e^{-\int p\,dt}$ throughout; allowing $C$ of either sign covers both. Finally, the step $x \neq 0$ in 1 lost the solution $x \equiv 0$; it is recovered by allowing $C = 0$.

The result is the general solution

$$
x(t) = C\,e^{-\int p(t)\,dt}, \qquad C \text{ any number.}
$$

Here $\int p\,dt$ means *any one* antiderivative of $p$. A different choice multiplies the exponential by a positive constant, which can be absorbed into $C$. It is convenient to choose one specific nonzero solution and give it a name: the **homogeneous solution**

$$
x_h(t) = e^{-\int p(t)\,dt},
$$

so that the general solution of the homogeneous equation is $x = C\,x_h$. A subtle point the course stresses is that it does not matter *which* solution you name $x_h$, as long as it is not identically zero. The typical choice is the one with $C = 1$, but any will do.

Separation assumed $x \neq 0$ at every point, so it does not by itself rule out a solution that is zero at some times and nonzero at others. A direct check closes this gap. Let $x$ be *any* solution of $\dot x + p\,x = 0$ and put $P = \int p\,dt$ (one antiderivative). By the product rule,

$$
\frac{d}{dt}\bigl(e^{P}x\bigr) = e^{P}\bigl(\dot x + p\,x\bigr) = 0,
$$

so $e^{P}x$ is a constant $C$ on the interval and $x = C\,e^{-P}$. Every solution therefore has the form above, with no exceptions. (This trick is exactly the integrating factor of Section 3.6.)

Because $x_h$ is an exponential, it is never zero. Consequently a solution of the homogeneous equation is either identically zero ($C = 0$) or never zero ($C \neq 0$), and two different solutions of it can never touch, since their difference is a nonzero multiple of $x_h$. (This agrees with the uniqueness principle of Chapter 2.)

> **Worked example 3.3: a homogeneous equation with variable coefficient**
>
> Solve $\dot x + 2t\,x = 0$. Here $p(t) = 2t$.
>
> Separate: $dx/x = -2t\,dt$. Integrate: $\ln|x| = -t^2 + c_1$. Exponentiate: $|x| = e^{c_1}e^{-t^2} = C e^{-t^2}$. Dropping the absolute value and recovering $x \equiv 0$ gives $x(t) = C\,e^{-t^2}$ for any number $C$. A natural choice is $x_h(t) = e^{-t^2}$.
>
> Numerical check at $t = 1$ with $C = 1$: $x = e^{-1} \approx 0.3679$, $\dot x = -2t\,e^{-t^2} = -2e^{-1}$, and $2t\,x = 2e^{-1}$, so $\dot x + 2tx = 0$. ✓

When $p$ is a constant $k$, then $x_h = e^{-kt}$: exponential decay if $k > 0$, exponential growth if $k < 0$. This is Chapter 1's natural growth and decay equation, now seen as the response of a first-order linear system to the null signal.

## 3.6 Integrating factors: Euler's method for the full equation

### The problem

With a nonzero input $q$, the equation $\dot x + p\,x = q$ is generally *not* separable, because $q(t)$ cannot be moved to the other side as a factor of $x$. We need a different idea. The course calls it "the method of optimism": introduce an unknown multiplier $u(t)$ and hope that it helps.

### The idea

The left side $\dot x + p\,x$ looks almost like the product rule,

$$
\frac{d}{dt}\bigl(u\,x\bigr) = u\,\dot x + \dot u\,x .
$$

If we multiply the ODE by a function $u(t)$ we get $u\,\dot x + u\,p\,x = u\,q$. The left side would be exactly $\frac{d}{dt}(u x)$ if the coefficient of $x$ were $\dot u$ instead of $u\,p$, that is, if

$$
\dot u = p(t)\,u .
$$

We are free to *choose* $u$, so choose one that satisfies this equation. It is separable (it is homogeneous, with $-p$ replaced by $p$): $du/u = p\,dt$, so $\ln|u| = \int p\,dt$ and

$$
u(t) = e^{\int p(t)\,dt}.
$$

We only need *one* such $u$, so any antiderivative of $p$ will do. A function $u$ with this property is called an **integrating factor**.

### The derivation, with no step skipped

Start with the standard form and multiply by $u$:

$$
u\,\dot x + u\,p\,x = u\,q .
$$

Because $\dot u = u\,p$, the left side equals $u\,\dot x + \dot u\,x = \dfrac{d}{dt}(u\,x)$. So

$$
\frac{d}{dt}\bigl(u\,x\bigr) = u\,q .
$$

The left side is a derivative, so integrate both sides with respect to $t$:

$$
u(t)\,x(t) = \int u(t)\,q(t)\,dt + C .
$$

Finally divide by $u$, which is never zero because $u$ is an exponential:

> **Theorem 3.2 (the integrating-factor formula)**
>
> Let $p$ and $q$ be continuous on an interval. The general solution of $\dot x + p(t)\,x = q(t)$ on that interval is
>
> $x(t) = \frac{1}{u(t)}\left(\int u(t)\,q(t)\,dt + C\right), \qquad u(t) = e^{\int p(t)\,dt},$
>
> where $\int p\,dt$ and $\int u\,q\,dt$ each denote one fixed antiderivative and $C$ is an arbitrary constant. Every solution has this form for some $C$.

The last sentence deserves a word. The derivation shows that *every* solution satisfies $\frac{d}{dt}(ux) = uq$, hence has the displayed form; and every function of the displayed form solves the equation, because the steps are reversible ($u \neq 0$). There are no lost solutions and no extra ones.

### Why any antiderivative will do

Suppose you pick a different antiderivative of $p$, so that the new integrating factor is $\tilde u = e^{K} u$ for some constant $K$. Then $1/\tilde u = e^{-K}/u$ and $\int \tilde u q\,dt = e^{K}\int u q\,dt$, so

$$
\frac{1}{\tilde u}\left(\int \tilde u\,q\,dt + \tilde C\right) = \frac{e^{-K}}{u}\left(e^{K}\int u\,q\,dt + \tilde C\right) = \frac{1}{u}\left(\int u\,q\,dt + e^{-K}\tilde C\right),
$$

which is the same family of functions with the constant renamed. The antiderivative choice changes only how the arbitrary constant is labelled.

### A sign check

The signs in $u = e^{+\int p}$ and in the prefactor $1/u = e^{-\int p}$ are opposite. A good way to remember this: take $p = k$ (a nonzero constant) and a constant input $q = Q$. The formula gives $x = e^{-kt}\int e^{kt}Q\,dt = Q/k + Ce^{-kt}$. The two exponentials cancel and leave the constant $Q/k$, the constant solution you expect from $0 + k\,x = Q$. (Lecture 7 gives the same advice: do not memorise the formula, rederive it, but use the cancellation as a sanity check.)

> **Worked example 3.4: the course's first integrating-factor solution**
>
> Solve $\dot x + 2x = e^{3t}$. Here $p = 2$ and $q = e^{3t}$.
>
> Integrating factor: $u = e^{\int 2\,dt} = e^{2t}$. Multiply the equation by $u$: $e^{2t}\dot x + 2e^{2t}x = e^{2t}e^{3t} = e^{5t}$. The left side is $\frac{d}{dt}(e^{2t}x)$:
>
> $\frac{d}{dt}\bigl(e^{2t}x\bigr) = e^{5t}.$
>
> Integrate: $e^{2t}x = \tfrac15 e^{5t} + C$. Divide by $e^{2t}$:
>
> $x(t) = \tfrac15 e^{3t} + C\,e^{-2t}.$
>
> Check by substitution: $\dot x = \tfrac35 e^{3t} - 2C e^{-2t}$ and $2x = \tfrac25 e^{3t} + 2Ce^{-2t}$, so $\dot x + 2x = e^{3t}$ for every $C$. ✓ Sanity check on the form: the first term is the response $\tfrac15 e^{3t}$ to the exponential input, and the second is the homogeneous solution $e^{-2t}$ times a constant.

> **Worked example 3.5: a variable coefficient on a restricted interval**
>
> (Adapted from Problem Set 1.) Solve $x\,y' - y = x$ with $y(1) = 7$. The equation is linear in $y$ but the coefficient of $y'$ is $x$, so first divide by $x$. Since the initial point is $x = 1 > 0$ we work on $x > 0$:
>
> $y' - \frac{1}{x}\,y = 1, \qquad p(x) = -\frac1x,\quad q(x) = 1.$
>
> The integrating factor is $u = e^{-\int dx/x} = e^{-\ln x} = 1/x$. Then
>
> $\frac{d}{dx}\!\left(\frac{y}{x}\right) = \frac{1}{x}\cdot 1 \quad\Longrightarrow\quad \frac{y}{x} = \ln x + C \quad\Longrightarrow\quad y = x\,(C + \ln x).$
>
> Initial condition: $y(1) = 1\cdot(C + 0) = C = 7$, so $y = x\,(7 + \ln x)$.
>
> Check: $y' = 7 + \ln x + 1$ and $y/x = 7 + \ln x$, so $y' - y/x = 1$. ✓ The solution is valid on $x > 0$ only; at $x = 0$ the original equation degenerates.

## 3.7 General solution = particular solution + homogeneous solution

### The structure behind the formula

In the formula of Theorem 3.2 the constant $C$ multiplies $1/u$. Section 3.5 found $x_h = e^{-\int p\,dt}$, and with the same antiderivative of $p$ this is exactly $1/u = e^{-\int p\,dt}$: the homogeneous solution is the reciprocal of the integrating factor (both involve $\int p$, with opposite signs). Choose the constant of integration to be $0$ in the integral and get one specific solution of the full equation,

$$
x_p(t) = \frac{1}{u(t)}\int u(t)\,q(t)\,dt .
$$

The general solution of Theorem 3.2 is then

$$
x(t) = x_p(t) + C\,x_h(t).
$$

The course admits that "particular solution" is "a very poor name", because $x_p$ is not special: it is *any one* solution of the inhomogeneous equation. The word means "a specific one", not "an unusual one".

> **Theorem 3.3 (general = particular + homogeneous)**
>
> Let $x_p$ be any one solution of $\dot x + p\,x = q$ and let $x_h$ be any nonzero solution of $\dot x + p\,x = 0$. Then every solution of $\dot x + p\,x = q$ has the form $x = x_p + C\,x_h$, and every function of this form is a solution.

**Proof (using superposition).** Since $x_p$ responds to the input $q$ and $x_h$ responds to the input $0$, Theorem 3.1 shows that $x_p + C x_h$ responds to $q + C\cdot 0 = q$. So every function of that form is a solution. Conversely let $x$ be any solution. By linearity, $L[x - x_p] = L[x] - L[x_p] = q - q = 0$, so $x - x_p$ solves the homogeneous equation. By Section 3.5, $x - x_p = C\,x_h$ for some $C$. ∎

The practical consequence is strategic. To solve the inhomogeneous equation completely you may solve the homogeneous equation first (always possible by separation) and then find *any one* solution $x_p$ by *any* method: integrating factors, a lucky guess, or the easier methods of later chapters.

### Different particular solutions, same family

> **Worked example 3.6: choosing $x_p$ in two ways**
>
> Find the general solution of $\dot x + \dfrac1t\,x = t^2$ for $t > 0$.
>
> Homogeneous part: $\dot x + x/t = 0$ gives $dx/x = -dt/t$, $\ln|x| = -\ln t + c$, so $x_h = 1/t$ (taking the constant $0$ and $t > 0$).
>
> Particular part: $u = 1/x_h = t$. Then $x_p = \dfrac1t\displaystyle\int t\cdot t^2\,dt = \dfrac1t\cdot\dfrac{t^4}{4} = \dfrac{t^3}{4}$.
>
> General solution: $x = \dfrac{t^3}{4} + \dfrac{c}{t}$.
>
> Check: $\dot x = \tfrac34 t^2 - c/t^2$ and $x/t = \tfrac14 t^2 + c/t^2$, whose sum is $t^2$. ✓
>
> Now suppose a computer chose $x_p = \tfrac{t^3}{4} + \tfrac1t$ instead. It is also a solution (it is $t^3/4$ plus a multiple of $x_h$), and the general solution reads $x = \tfrac{t^3}{4} + \tfrac1t + \tfrac{c}{t}$. Both formulas describe the same set of functions: $c = 5$ in the first gives the same function as $c = 4$ in the second, because $5/t = 1/t + 4/t$.

> **Worked example 3.7: a particular solution by inspection**
>
> Find the general solution of $\dot x + 2x = 4$. The homogeneous equation $\dot x + 2x = 0$ is exponential decay with $x_h = e^{-2t}$. The right side is constant, so guess a constant solution (the course's "method of optimism"): $x = a$ gives $0 + 2a = 4$, so $a = 2$ and $x_p = 2$. Hence
>
> $x(t) = 2 + c\,e^{-2t}.$
>
> The integrating-factor formula agrees: $u = e^{2t}$, $x = e^{-2t}\bigl(\int 4e^{2t}dt + C\bigr) = e^{-2t}(2e^{2t} + C)$.

<!-- visual:f3-2 -->

The figure shows the whole family $x = 2 + c\,e^{-2t}$ for several values of $c$. Look at the three pieces: the horizontal line $x_p = 2$, the decaying curve $x_h = e^{-2t}$ and the curves that are $x_p$ plus a multiple of $x_h$. Every curve starts at $2 + c$ at $t = 0$ and is drawn towards $x = 2$. The initial value picks one member of the family; it changes only the coefficient of $x_h$.

### Checking whether a function is a particular solution

A frequent exam question: which of these functions could serve as $x_p$? The test is simply whether it is *one specific function* that solves the *inhomogeneous* equation. It may contain a multiple of the homogeneous solution, provided the multiplier is a definite number such as $3$ rather than a free constant.

> **Worked example 3.8: "Is it particular?" (course quiz)**
>
> The equation $\dot x + kx = t$ ($k \neq 0$) has general solution $x = t/k - 1/k^2 + c\,e^{-kt}$. Check this first: $\dot x = 1/k - ck\,e^{-kt}$ and $kx = t - 1/k + ck\,e^{-kt}$ sum to $t$. ✓
>
> Which of (a) $t/k - 1/k^2$, (b) $t/k - 1/k^2 + 3e^{-kt}$, (c) $t/k - 1/k^2 + c\,e^{-kt}$, (d) $e^{-kt}$ could be a particular solution?
>
> (a) is a solution (it is the case $c = 0$) and (b) is a solution (the case $c = 3$): both are specific solutions of the inhomogeneous equation, so both are valid choices of $x_p$. (c) is the general solution, a family rather than one function (the course accepts it if you regard $c$ as a fixed constant). (d) solves the *homogeneous* equation, not the inhomogeneous one: $\dot x + kx = 0 \neq t$. The answer is (a) and (b).

## 3.8 Initial conditions and the definite-integral form

### Why indefinite integrals are awkward

The formula of Theorem 3.2 contains an indefinite integral, which stands for a whole family of functions, and an arbitrary constant $C$ placed outside. When an initial condition $x(t_0) = x_0$ is given, you have to substitute and solve for $C$, and the value of $C$ you get depends on which antiderivative you happened to choose for the integral (the final function does not). The lecturer in Lecture 3 points out that engineers almost never write indefinite integrals and prefer the *definite-integral form*, which builds the initial condition into the formula.

### Derivation

Let $t_0$ be the initial time and define

$$
P(t) = \int_{t_0}^{t} p(s)\,ds, \qquad u(t) = e^{P(t)} .
$$

Then $\dot u = p\,u$ (so $u$ is an integrating factor) and $u(t_0) = e^{0} = 1$. Multiply the equation by $u$ to get $\frac{d}{ds}\bigl(u(s)x(s)\bigr) = u(s)q(s)$, using $s$ as the variable, and integrate from $t_0$ to $t$:

$$
u(t)\,x(t) - u(t_0)\,x(t_0) = \int_{t_0}^{t} u(s)\,q(s)\,ds .
$$

Using $u(t_0) = 1$ and $x(t_0) = x_0$ and then dividing by $u(t)$:

> **Theorem 3.4 (definite-integral solution)**
>
> Let $p$ and $q$ be continuous on an interval containing $t_0$. On that interval, the solution of $\dot x + p(t)\,x = q(t)$ with $x(t_0) = x_0$ is
>
> $x(t) = x_0\,e^{-P(t)} + \int_{t_0}^{t} e^{-\int_s^t p(r)\,dr}\,q(s)\,ds, \qquad P(t) = \int_{t_0}^{t} p(s)\,ds .$

The second form of the exponent comes from $u(s)/u(t) = e^{P(s) - P(t)} = e^{-\int_s^t p}$. Notice the **dummy variable**: the upper limit of the integral is $t$, so the variable of integration must be a different letter, here $s$. Writing $\int_0^t q(t)e^{t}\,dt$ is meaningless, because $t$ would appear as both limit and variable.

For a constant coefficient $p = k$ the formula becomes

$$
x(t) = x_0\,e^{-k(t - t_0)} + \int_{t_0}^{t} e^{-k(t - s)}\,q(s)\,ds .
$$

### What the two terms mean

The first term, $x_0 e^{-kt}$ (with $t_0 = 0$), is the solution of the homogeneous equation with initial value $x_0$: the system's response to its initial state when *no input* is applied. The second term is the solution that starts from *rest*, $x(0) = 0$, and is driven by the input. By superposition the total response is the sum.

The integral has a lovely reading as a memory. The input $q(s)\,ds$ delivered at the instant $s$ is "remembered" at the later time $t$ with the weight $e^{-k(t - s)}$, which is smaller the further in the past $s$ is (when $k > 0$). The output is the total of all the remembered pieces.

Sanity check: a constant input $q = Q$ with $k > 0$ gives $\int_0^t e^{-k(t - s)}Q\,ds = \frac{Q}{k}\bigl(1 - e^{-kt}\bigr)$, the correct solution of $\dot x + kx = Q$ starting from rest (substitute: $\dot x = Q e^{-kt}$ and $kx = Q - Qe^{-kt}$).

> **Worked example 3.9: the same IVP both ways**
>
> Solve $\dot y + t\,y = t$ with $y(0) = 3$. Here $p = t$, so $u = e^{t^2/2}$.
>
> *Indefinite integrals.* $\frac{d}{dt}\bigl(e^{t^2/2}y\bigr) = t\,e^{t^2/2}$, so $e^{t^2/2}y = e^{t^2/2} + C$, which gives $y = 1 + C\,e^{-t^2/2}$. The initial condition: $3 = 1 + C$, so $C = 2$.
>
> *Definite integrals.* Integrate from $0$ to $t$ with dummy variable $s$: $e^{t^2/2}y(t) - e^{0}\,y(0) = \int_0^t s\,e^{s^2/2}\,ds = e^{t^2/2} - 1$. Hence $e^{t^2/2}y(t) = 3 + e^{t^2/2} - 1$, and
>
> $y(t) = 1 + 2e^{-t^2/2}.$
>
> Both routes agree. Check: $y(0) = 3$, $\dot y = -2t\,e^{-t^2/2}$ and $t\,y = t + 2t\,e^{-t^2/2}$, so $\dot y + ty = t$. ✓

### When no closed form exists

The definite-integral formula is more than a notational preference. Sometimes the integral $\int u q\,dt$ cannot be written with elementary functions, yet the definite version is still an exact answer that a computer can evaluate.

> **Worked example 3.10: an integral with no elementary antiderivative**
>
> Solve $\dot x + x = e^{-t^2}$ with $x(0) = 0$. Here $u = e^{t}$ and Theorem 3.4 gives
>
> $x(t) = e^{-t}\int_0^t e^{s - s^2}\,ds .$
>
> The function $e^{s - s^2}$ has no elementary antiderivative (completing the square, $s - s^2 = \tfrac14 - (s - \tfrac12)^2$, shows it is a Gaussian, which is expressed with the error function: $x(t) = \tfrac{\sqrt\pi}{2}\,e^{1/4 - t}\,\bigl[\operatorname{erf}(t - \tfrac12) + \operatorname{erf}(\tfrac12)\bigr]$). The definite integral can be evaluated numerically: $x(1) \approx 0.4358$ and $x(2) \approx 0.2289$. Both are positive, as they should be, since the input is positive and the system starts at rest.

## 3.9 Heat diffusion and the meaning of $k$

### The model

The course's main physical example is a cooler of root beer left out on a summer day. Let $x(t)$ be the temperature of the drink at time $t$ and $T_{\text{ext}}(t)$ the temperature outside. The simplest model says that the temperature changes faster the larger the difference between outside and inside:

$$
\dot x = k\,\bigl(T_{\text{ext}}(t) - x\bigr), \qquad k > 0 .
$$

This is **Newton's law of cooling**. Check that the signs make physical sense. If $T_{\text{ext}} > x$ then $\dot x > 0$ (the drink warms); if $T_{\text{ext}} < x$ then $\dot x < 0$ (it cools); if they are equal, nothing happens. In standard form,

$$
\dot x + k\,x = k\,T_{\text{ext}}(t).
$$

The systems-and-signals reading: the **system** is the cooler, the **input signal** is the outside temperature $T_{\text{ext}}(t)$, and the **output signal** is the inside temperature $x(t)$. The right side is $k$ times the input, not the input itself.

### The meaning of $k$

$k$ is the same number that multiplies both $x$ and $T_{\text{ext}}$. It is a **coupling constant**: it measures how tightly the inside temperature follows the outside temperature.

- If $k$ is **large**, the drink quickly follows the outside: the insulation is *bad*.
- If $k$ is **small**, the drink responds slowly: the insulation is *good*.
- If $k = 0$ the insulation is perfect, the drink is decoupled from the outside, and $\dot x = 0$.

(The course remarks that in the construction industry a number like $k$ is printed on windows as the *U-value*.)

The **units** of $k$ follow from the equation. If $x$ is in degrees and $t$ in hours, then $\dot x$ is in degrees per hour, so $k\,x$ must be in degrees per hour as well, and $k$ has units $\text{hour}^{-1}$. The same units force $T_{\text{ext}}$ to be in degrees (it appears in the equation with the same units as $x$). This also explains why writing $\dot x + kx = T_{\text{ext}}$, without the factor $k$ on the right, is a unit error. The reciprocal $\tau = 1/k$ is a time, the **time constant** of the system. It tells you how long the system takes to adjust, as Section 3.10 shows.

### Solving an initial value problem

> **Worked example 3.11: the root beer**
>
> The course takes $x(0) = 32\,^\circ\mathrm{F}$, $k = \tfrac13\ \text{hour}^{-1}$ and $T_{\text{ext}}(t) = 60 + 6t\,^\circ\mathrm{F}$, with $t$ in hours after 10 a.m. (the outside warms linearly). Then $k\,T_{\text{ext}} = 20 + 2t$ and
>
> $\dot x + \tfrac13\,x = 20 + 2t, \qquad x(0) = 32 .$
>
> Integrating factor: $u = e^{\int \frac13 dt} = e^{t/3}$. Multiply and recognise the derivative of a product:
>
> $\frac{d}{dt}\bigl(e^{t/3}x\bigr) = e^{t/3}(20 + 2t).$
>
> Integrate. For the first part, $\int 20\,e^{t/3}dt = 60\,e^{t/3}$. For the second use integration by parts with $v = t$ and $dw = e^{t/3}dt$ (so $w = 3e^{t/3}$): $\int t\,e^{t/3}dt = 3t\,e^{t/3} - 9\,e^{t/3}$, so $\int 2t\,e^{t/3}dt = 6t\,e^{t/3} - 18\,e^{t/3}$. Hence
>
> $e^{t/3}x = 60e^{t/3} + 6t\,e^{t/3} - 18e^{t/3} + C = (42 + 6t)\,e^{t/3} + C,$
>
> and dividing by $e^{t/3}$,
>
> $x(t) = 42 + 6t + C\,e^{-t/3}.$
>
> The initial condition gives $32 = 42 + C$, so $C = -10$ and
>
> $x(t) = 42 + 6t - 10\,e^{-t/3}.$
>
> Check by substitution: $\dot x = 6 + \tfrac{10}{3}e^{-t/3}$ and $\tfrac13 x = 14 + 2t - \tfrac{10}{3}e^{-t/3}$; the sum is $20 + 2t$. ✓ And $x(0) = 42 - 10 = 32$. ✓

### How long until the drink is too warm?

The drink is unpleasant above $60\,^\circ\mathrm{F}$. We need $42 + 6t - 10e^{-t/3} = 60$. This equation mixes a polynomial and an exponential, so it cannot be solved for $t$ by elementary algebra (an exact formula needs a special function, the Lambert $W$ function), but it has a root that we can find numerically (or read off the graph). The left side minus 60 is negative at $t = 3$ ($42 + 18 - 10e^{-1} - 60 \approx -3.68$) and positive at $t = 4$ ($42 + 24 - 10e^{-4/3} - 60 \approx 3.36$), so the root lies in between. Bisection or Newton's method gives $t \approx 3.52$ hours: roughly 1:30 p.m.

<!-- visual:f3-3 -->

The figure plots the outside temperature, the drink's temperature and the line $x = 60$. Notice three features. At $t = 0$ the drink is far colder than the outside and warms steeply. After a few hours the drink's temperature runs *parallel* to the outside temperature, always below it, because the exponential term has died away. And the vertical gap at that stage is $18\,^\circ\mathrm{F}$, the same constant for all later times. The next section explains where that gap comes from.

### A general formula for a ramp

The root beer is the case $T_{\text{ext}} = T_0 + a\,t$ of a linearly changing outside temperature. Try the guess $x_p = T_0 + a\,t - \delta$ in the equation $\dot x + kx = k(T_0 + at)$: it gives $a + k(T_0 + at - \delta) = k(T_0 + at)$, so $a - k\delta = 0$ and $\delta = a/k$. Therefore

$$
x(t) = T_0 + a\,t - \frac{a}{k} + \Bigl(x_0 - T_0 + \frac{a}{k}\Bigr)e^{-kt}.
$$

For the root beer, $a/k = 6\cdot 3 = 18$, $T_0 - a/k = 42$ and $x_0 - 42 = -10$: the numbers of Example 3.11. The **lag** $a/k$ says that a drink behind a tighter insulation (smaller $k$) falls further behind a ramping outside temperature, and that a perfectly coupled drink ($k \to \infty$) has no lag at all.

## 3.10 Transient and steady-state parts of a solution

### The split

Consider the constant-coefficient equation $\dot x + k\,x = q(t)$ with $k > 0$. By Theorem 3.3 the general solution is

$$
x(t) = \underbrace{x_p(t)}_{\text{steady state}} \;+\; \underbrace{C\,e^{-kt}}_{\text{transient}} .
$$

The second term is a multiple of the homogeneous solution. Because $k > 0$ it tends to $0$ as $t \to \infty$, whatever $C$ is: the course calls it the **transient**, because it is only there temporarily. What is left after it has died away is the **steady-state** (or long-term) solution $x_p$. The initial condition appears only in the transient: it determines $C$ and leaves $x_p$ unchanged.

The statement "the initial condition makes no difference in the long run" is a theorem of the equation, not a vague remark. Two solutions with different initial values differ by $(C_1 - C_2)e^{-kt}$, which tends to zero. So every solution approaches every other, and the family of solution curves forms a *funnel* of the kind you met in Chapter 2.

### There is no unique steady state

There is an honest subtlety, discussed in Lecture 7: the steady state is not one particular function. Every solution is a steady-state solution in the sense of being approached by all the others. Lecture 7 puts it with a picture, a "rock star" with the other curves as groupies, and then concedes that the curve we single out is only the one that "looks simplest", usually the one with $C = 0$ when the integral for $x_p$ is taken without a constant. In the root beer, $x_p = 42 + 6t$ is the natural choice. Any other, such as $42 + 6t + e^{-t/3}$, differs from it by a transient.

### How fast does the transient die?

The transient $C\,e^{-kt}$ falls by a factor $1/e \approx 0.368$ in every time interval of length $\tau = 1/k$. It is below 1% of its starting size when $e^{-kt} < 0.01$, that is, $t > \ln(100)/k \approx 4.6/k$. For the root beer, $\tau = 3$ hours and the transient is below 1% of its original size after about $13.8$ hours. The time constant is therefore the natural unit for judging how quickly a first-order system settles.

### When the split makes sense

The argument needed $k > 0$. If $k < 0$ the homogeneous solution $e^{-kt}$ *grows*, and if $k = 0$ it is constant; in neither case does it go to zero, so there is no transient and it does not make sense to talk about a steady state. For a variable coefficient $p(t)$ the condition is that $x_h = e^{-\int p}$ should tend to zero, which requires $\int p\,dt \to +\infty$. Exercise 17 explores what can go wrong.

### An oscillating input: the tides

An input that oscillates gives an oscillating steady state. A salt pond is connected to the ocean by a narrow channel. Let $y(t)$ be the ocean's height and $x(t)$ the pond's height, and suppose the pond rises at a rate proportional to the height difference: $\dot x = k\,(y - x)$, i.e. $\dot x + kx = ky$. The system is the channel, the input is the ocean level, the output is the pond level. With a tide $y = \cos\omega t$:

$$
\dot x + k\,x = k\cos\omega t .
$$

The integrating factor is $e^{kt}$. The course supplies the integral $\int e^{kt}\cos\omega t\,dt = \dfrac{e^{kt}}{k^2 + \omega^2}\,\bigl(k\cos\omega t + \omega\sin\omega t\bigr) + c$ (two integrations by parts). Then

$$
x(t) = e^{-kt}\,k\int e^{kt}\cos\omega t\,dt = \frac{k\,\bigl(k\cos\omega t + \omega\sin\omega t\bigr)}{k^2 + \omega^2} + C\,e^{-kt}.
$$

The first term is the steady state and the second is the transient. To see the steady state more clearly, write $k\cos\omega t + \omega\sin\omega t = \sqrt{k^2 + \omega^2}\,\cos(\omega t - \varphi)$, where $\cos\varphi = k/\sqrt{k^2 + \omega^2}$ and $\sin\varphi = \omega/\sqrt{k^2 + \omega^2}$. Then

$$
x_{\text{steady}}(t) = \frac{k}{\sqrt{k^2 + \omega^2}}\,\cos(\omega t - \varphi), \qquad \tan\varphi = \frac{\omega}{k}.
$$

So the pond oscillates at the *same frequency* as the ocean, but with a smaller amplitude $k/\sqrt{k^2 + \omega^2} < 1$ and delayed by the phase $\varphi$. A narrower channel (smaller $k$) means a smaller, later tide in the pond. If $k = 0$ (the channel is closed) the pond does not respond at all. Chapter 5 studies this amplitude (gain) and delay (phase lag) systematically.

<!-- visual:i3-2 -->

The interactive combines the ideas of Sections 3.9 and 3.10 for the equation $\dot x + kx = k\,T_{\text{ext}}(t)$ with $T_{\text{ext}} = T_0 + a\,t + b\cos\omega t$. By superposition the steady state is the sum of the responses to the three parts, and the transient is $C\,e^{-kt}$. Move the *time constant* slider to see how quickly the actual solution (the solid curve) merges with the dashed steady state, and change the initial value to see that it changes only the transient. The default settings are the root beer.

## 3.11 Reality checks: units, graphs and extreme cases

A solution formula is not finished until you have asked whether it is plausible. The course lists several methods, and we use them on every example in this chapter:

1. **Units.** Each term of the ODE must have the same units; this fixes the units of every constant. The units of $k$ in the cooler came out as $\text{hour}^{-1}$ in this way, and the product $k\,t$ in $e^{-kt}$ is dimensionless as it must be, since an exponent cannot have units.
2. **Substitute back.** Put the answer into the ODE and into the initial condition.
3. **Sign and direction.** Does the solution increase when the model says it should?
4. **Graph.** Does the shape match the physics: starts where it should, bends the right way?
5. **Long-term behaviour and extreme cases.** What happens as $t \to \infty$, as $k \to 0$, as a parameter becomes very large?

> **Worked example 3.12: a polluted tank, with every check**
>
> A well-stirred tank holds $V = 40\,000$ L of pure water. A stream carrying $5$ g of pollutant per litre flows in at $8$ L/min, and the same volume flows out each minute. Let $x(t)$ be the grams of pollutant in the tank.
>
> *Model.* Rate in: $8\ \text{L/min} \times 5\ \text{g/L} = 40$ g/min. Rate out: $8$ L/min times the concentration $x/V$, which is $8x/40\,000 = 2\times 10^{-4}x$ g/min. So
>
> $\dot x = 40 - 2\times 10^{-4}\,x, \qquad \dot x + k\,x = 40,\quad k = 2\times 10^{-4}\ \text{min}^{-1},\quad x(0) = 0 .$
>
> *Units.* $k = (\text{flow})/V = (8\ \text{L/min})/(40\,000\ \text{L})$ has units $\text{min}^{-1}$. Every term of the ODE has units g/min. ✓
>
> *Solution.* This is $\dot x + kx = Q$ with $Q = 40$. Using $x_p = Q/k = 200\,000$ and $x_h = e^{-kt}$, we get $x = 200\,000 + Ce^{-kt}$ and, since $x(0) = 0$, $C = -200\,000$:
>
> $x(t) = 200\,000\bigl(1 - e^{-2\times 10^{-4}t}\bigr)\ \text{g}.$
>
> The concentration is $c = x/V = 5\bigl(1 - e^{-2\times 10^{-4}t}\bigr)$ g/L.
>
> *Checks.* At $t = 0$, $c = 0$ (pure water). ✓ As $t \to \infty$, $c \to 5$ g/L, the concentration of the incoming stream: eventually the tank cannot tell the difference. ✓ The slope at $t = 0$ is $\dot c(0) = 5k = 10^{-3}$ g/L per minute, positive as expected. A bigger tank (larger $V$) gives a smaller $k$ and hence a slower approach. ✓
>
> *The half-way time.* When does the concentration reach half the stream value, $2.5$ g/L? Solve $1 - e^{-kt} = \tfrac12$, so $t = \ln 2/k = 3465.7$ minutes, about $2.41$ days. Notice that the answer, $\ln 2$ times the time constant $\tau = 1/k = 5000$ minutes, does not depend on the stream concentration.

> **Warning**
>
> The check "does it satisfy the ODE?" cannot detect a wrong *model*. A solution that fits a wrong equation perfectly is still wrong. The unit check and the extreme-case check are what catch a missing factor such as the $k$ on $T_{\text{ext}}$.

## 3.12 Putting superposition and integrating factors together

Superposition and the integrating-factor formula are two descriptions of the same fact. The formula $x = \frac1u\bigl(\int u\,q\,dt + C\bigr)$ depends linearly on $q$: doubling $q$ doubles the integral, and the integral of a sum is the sum of the integrals. That gives another proof of Theorem 3.1. In detail, by Theorem 3.2 any response to $q_1$ is $x_1 = \frac1u\bigl(\int u\,q_1\,dt + C_1\bigr)$ and any response to $q_2$ is $x_2 = \frac1u\bigl(\int u\,q_2\,dt + C_2\bigr)$, so

$$
c_1 x_1 + c_2 x_2 = \frac1u\left(\int u\,(c_1 q_1 + c_2 q_2)\,dt + (c_1 C_1 + c_2 C_2)\right),
$$

which is again of the form in Theorem 3.2, now with input $c_1 q_1 + c_2 q_2$ and constant $c_1 C_1 + c_2 C_2$. So $c_1 x_1 + c_2 x_2$ is a response to $c_1 q_1 + c_2 q_2$.

The practical lesson is that you can *cut a complicated input into simple pieces, solve each, and add*. Here are two examples that use both ideas.

> **Worked example 3.13: splitting the input**
>
> Find the general solution of $\dot x + 2x = 4 + 6e^{-2t}$.
>
> The input is $4\cdot 1 + 6\,e^{-2t}$. From Section 3.7 the input $4$ gives $x = 2$. From Worked example 3.2 the input $e^{-2t}$ gives $t\,e^{-2t}$, so the input $6e^{-2t}$ gives $6t\,e^{-2t}$. With the homogeneous solution $e^{-2t}$:
>
> $x(t) = 2 + 6t\,e^{-2t} + c\,e^{-2t}.$
>
> Cross-check by integrating factors: $u = e^{2t}$ and $\frac{d}{dt}(e^{2t}x) = 4e^{2t} + 6$, so $e^{2t}x = 2e^{2t} + 6t + C$, giving $x = 2 + 6t\,e^{-2t} + Ce^{-2t}$. ✓ Notice that when the input $e^{-2t}$ has the same exponent as the homogeneous solution $e^{-2t}$, the response contains the extra factor $t$: the input "resonates" with the system's natural decay. This phenomenon returns, in a more dramatic form, when second-order systems are driven at their natural frequency.

> **Worked example 3.14: a variable coefficient with a two-part input**
>
> Find the general solution of $\dot x + \dfrac1t\,x = t^2 + \dfrac2t$ for $t > 0$.
>
> The coefficient $1/t$ is the one from Worked example 3.6: $x_h = 1/t$ and $u = t$. The input $t^2$ gives $x_{p1} = t^3/4$. The input $2/t$ gives $x_{p2} = \dfrac1t\displaystyle\int t\cdot\frac2t\,dt = \dfrac{2t}{t} = 2$. By superposition,
>
> $x(t) = \frac{t^3}{4} + 2 + \frac{c}{t}.$
>
> Check: $\dot x = \tfrac34t^2 - c/t^2$ and $x/t = \tfrac14t^2 + 2/t + c/t^2$. The sum is $t^2 + 2/t$. ✓

### A recipe for $\dot x + p(t)\,x = q(t)$

1. Put the equation in standard form (divide by the coefficient of $\dot x$; note the interval on which this is legal).
2. Find an integrating factor $u = e^{\int p\,dt}$ (any antiderivative).
3. Multiply through; the left side becomes $\frac{d}{dt}(u\,x)$.
4. Integrate both sides, adding the constant $C$.
5. Divide by $u$.
6. If there is an initial condition, solve for $C$ (or use the definite-integral form).
7. Check: substitute into the ODE, check units, check long-term behaviour.

## 3.13 Exercises

1. **(Concept)** Decide which of the following are linear first-order ODEs. For each linear one, state $p(t)$ and $q(t)$ in standard form and the interval on which that form is valid. (a) $\dot x + t^2 x = \sin t$. (b) $\dot x = x^2 - t$. (c) $t\,\dot x = 3x + t^4$. (d) $\dot x + \sin x = t$. (e) $(1 + t^2)\,\dot x + x = 0$. (f) $x\,\dot x = t$.
2. **(Computation)** Solve $\dot x + 4x = 8$. Give $x_h$, a particular solution $x_p$ by inspection, the general solution, and the solution with $x(0) = 1$. Then say what $x(t)$ tends to as $t \to \infty$ for every initial value.
3. **(Computation)** Solve $\dot y - 2y = 6e^{5t}$ with $y(0) = 0$ using an integrating factor. Verify your answer by substitution.
4. **(Computation)** Solve $t\,\dot x + 2x = \sin t$ for $t > 0$. (a) Find the general solution. (b) Which solutions remain bounded as $t \to 0^+$? (c) Find the solution with $x(\pi) = 1$.
5. **(Computation)** (Adapted from Problem Set 1, Part I.) Solve $y' = 1 + x + y + xy$ with $y(0) = 0$. Hint: collect the terms in $y$ and use $\int (1 + x)\,e^{-(x + x^2/2)}\,dx = -e^{-(x + x^2/2)}$.
6. **(Proof)** Let $x_p$ solve $\dot x + p\,x = q$ where $q$ is not identically zero. (a) Prove that $2x_p$ does *not* solve the same equation. (b) Prove that if $x_1$ and $x_2$ both solve it, then $x_1 - x_2$ solves the homogeneous equation. (c) Show that for $\dot x + x^3 = q$ even the scaling property of superposition fails: find solutions for $q_1 = 1$ and check whether $2x_1$ solves the equation with input $2q_1$.
7. **(Computation)** Use superposition and the known solutions of $\dot x + 3x = 1$ (namely $x = \tfrac13$) and $\dot x + 3x = e^{-3t}$ (namely $x = t\,e^{-3t}$) to find the general solution of $\dot x + 3x = 6 - 4e^{-3t}$. Then find the solution with $x(0) = 5$. Confirm with integrating factors.
8. **(Concept)** The equation $\dot x + 2x = t$ has general solution $x = \tfrac t2 - \tfrac14 + c\,e^{-2t}$. Which of these could be a particular solution? (a) $\tfrac t2 - \tfrac14$ (b) $\tfrac t2 - \tfrac14 + 3e^{-2t}$ (c) $\tfrac t2 + \tfrac14$ (d) $5e^{-2t}$ (e) $\tfrac t2 - \tfrac14 - e^{-2t}$. Justify each.
9. **(Proof)** Prove that any two integrating factors $u_1$, $u_2$ of the same equation (that is, both satisfy $\dot u = p\,u$ and are nowhere zero) differ by a constant factor. Explain why the final solution does not depend on which one you use. Illustrate with $p = 2t$, $u_1 = e^{t^2}$, $u_2 = 3e^{t^2}$ and the equation $\dot x + 2t\,x = 4t$.
10. **(Application)** (Adapted from Problem Set 1, Part II.) A trust fund earns interest at the continuous rate $I = 0.04\ \text{year}^{-1}$ and pays out money at the constant rate $q = 24\,000$ dollars per year (2000 dollars per month, treated as continuous). (a) Write the ODE for the balance $x(t)$. (b) Find its general solution. (c) What initial balance keeps the balance constant forever? (d) What initial balance makes the fund run out exactly after $T = 30$ years? Give the answer to the nearest cent.
11. **(Application)** A house with initial temperature $20\,^\circ\mathrm{C}$ obeys $\dot x + k\,x = k\,T_{\text{ext}}$ with $k = \tfrac12\ \text{hour}^{-1}$ while the outside temperature falls as $T_{\text{ext}} = 10 - 2t$ ($t$ in hours). (a) Solve the initial value problem. (b) Identify the transient and the steady state. (c) By how many degrees does the house temperature lag the outside temperature in the long run, and which formula of Section 3.9 predicts this? (d) When does the house reach $0\,^\circ\mathrm{C}$?
12. **(Concept)** Two coolers with $k_1 = 0.1\ \text{hour}^{-1}$ and $k_2 = 0.5\ \text{hour}^{-1}$ start at $5\,^\circ\mathrm{C}$ and are put in a constant outside temperature of $30\,^\circ\mathrm{C}$. (a) Which has better insulation, and how can you tell from the equation? (b) Solve for both and find the time to reach $20\,^\circ\mathrm{C}$. (c) A student writes the model as $\dot x + kx = T_{\text{ext}}$. Use units to explain what is wrong.
13. **(Computation)** Solve $\dot x + 2t\,x = 4t$ with $x(0) = -1$ using the *definite-integral* form of Theorem 3.4 with $t_0 = 0$. Compute $x(1)$.
14. **(Proof)** For $k$ constant, let $y(t) = \int_0^t e^{-k(t - s)}\,q(s)\,ds$. (a) Show, by differentiating (write $y = e^{-kt}\int_0^t e^{ks}q(s)\,ds$ and use the product rule and the fundamental theorem of calculus), that $\dot y + ky = q$ and $y(0) = 0$. (b) Show that $x_0 e^{-kt} + y(t)$ solves the initial value problem with $x(0) = x_0$. (c) Evaluate $y$ for $q(s) = e^{-ks}$ and relate your answer to Worked example 3.2.
15. **(Application)** (Adapted from Problem Set 1, Part I.) A well-stirred tank of $20\,000$ L, initially pure water, receives a polluted stream at $10$ L/min carrying $6$ g/L, and an equal volume leaves each minute. (a) Write the ODE for the concentration $c(t)$ in g/L and give the units of every constant. (b) Solve it. (c) How long until the concentration is $4.5$ g/L? (d) What is the concentration after one day? (e) What happens in the long run?
16. **(Application)** A pond obeys $\dot x + kx = k\cos\omega t$ with $k = 1\ \text{hour}^{-1}$ and $\omega = 2\ \text{hour}^{-1}$ (adapted from Practice Problems 5). (a) Find the steady state by substituting $x = a\cos 2t + b\sin 2t$. (b) Solve with $x(0) = 0$. (c) Give the amplitude of the steady state and its time delay relative to the input.
17. **(Concept)** For each coefficient decide whether the homogeneous solution $x_h = e^{-\int p}$ tends to zero as $t \to \infty$, so that the solutions of $\dot x + p(t)x = q(t)$ all approach each other: (a) $p = 2$, (b) $p = -2$, (c) $p = 0$, (d) $p = 1/(1 + t)$, (e) $p = 1/(1 + t^2)$. What is the general criterion?
18. **(Application)** An RC circuit with $R = 1000\ \Omega$ and $C = 10^{-3}\ \text{F}$ is driven by a voltage that rises linearly, $V(t) = 3t$ volts, starting with $I(0) = 0$. (a) Write down the ODE for the current using $R\,\dot I + I/C = V'$. (b) Identify the system, the input and the output, and explain why the right-hand side is not the input. (c) Solve for $I(t)$. (d) What current does the circuit settle to, and how long is the time constant?

### Solutions

> **Solution 3.1**
>
> (a) Linear, already in standard form, $p = t^2$, $q = \sin t$, valid for all $t$. (b) Not linear: $x^2$. (c) Linear: divide by $t$ to get $\dot x - \tfrac3t x = t^3$, so $p = -3/t$, $q = t^3$, valid for $t > 0$ or $t < 0$ separately. (d) Not linear: $\sin x$. (e) Linear: $1 + t^2 > 0$ always, so $\dot x + \dfrac{1}{1 + t^2}\,x = 0$ with $p = \frac1{1 + t^2}$, $q = 0$, valid for all $t$. (f) Not linear: the product $x\,\dot x$.

> **Solution 3.2**
>
> Homogeneous: $\dot x + 4x = 0$ gives $x_h = e^{-4t}$. Inspection: try $x = a$, then $4a = 8$, $x_p = 2$. General solution: $x = 2 + c\,e^{-4t}$. Initial condition $1 = 2 + c$ gives $c = -1$: $x = 2 - e^{-4t}$.
>
> Check: $\dot x = 4e^{-4t}$ and $4x = 8 - 4e^{-4t}$; sum $8$. ✓ Since $e^{-4t} \to 0$, every solution tends to $2$.

> **Solution 3.3**
>
> Standard form: $p = -2$, so $u = e^{-2t}$. Multiply: $\frac{d}{dt}(e^{-2t}y) = 6e^{-2t}e^{5t} = 6e^{3t}$. Integrate: $e^{-2t}y = 2e^{3t} + C$. So $y = 2e^{5t} + C\,e^{2t}$. Initial condition: $0 = 2 + C$, $C = -2$: $y = 2e^{5t} - 2e^{2t}$.
>
> Check: $\dot y = 10e^{5t} - 4e^{2t}$ and $-2y = -4e^{5t} + 4e^{2t}$; sum $6e^{5t}$. ✓ $y(0) = 0$. ✓

> **Solution 3.4**
>
> (a) Divide by $t$: $\dot x + \frac2t x = \frac{\sin t}{t}$. $u = e^{2\ln t} = t^2$. Then $\frac{d}{dt}(t^2x) = t^2\cdot\frac{\sin t}{t} = t\sin t$. Integrate by parts, $\int t\sin t\,dt = -t\cos t + \sin t$. So $t^2 x = \sin t - t\cos t + C$ and
>
> $x = \frac{\sin t - t\cos t + C}{t^2}.$
>
> (b) As $t \to 0^+$, $\sin t - t\cos t = (t - t^3/6) - t(1 - t^2/2) + \dots = t^3/3 + \dots \to 0$. So the numerator tends to $C$. If $C \neq 0$, $x \approx C/t^2$ is unbounded; if $C = 0$ then $x \approx t/3 \to 0$. Only $C = 0$ is bounded.
>
> (c) $x(\pi) = (0 + \pi + C)/\pi^2 = 1$ gives $C = \pi^2 - \pi \approx 6.728$.

> **Solution 3.5**
>
> Rewrite as $y' - (1 + x)y = 1 + x$. $p = -(1 + x)$, so $u = e^{-(x + x^2/2)}$. Then $\frac{d}{dx}(uy) = (1 + x)u = -\frac{d}{dx}e^{-(x + x^2/2)}$ (since $\frac{d}{dx}e^{-(x + x^2/2)} = -(1 + x)e^{-(x + x^2/2)}$). Integrating, $u\,y = -e^{-(x + x^2/2)} + C$, so $y = -1 + C\,e^{x + x^2/2}$. Initial condition: $0 = -1 + C$, $C = 1$:
>
> $y = e^{x + x^2/2} - 1 .$
>
> Check: $y' = (1 + x)e^{x + x^2/2}$ and $(1 + x)(1 + y) = (1 + x)e^{x + x^2/2}$. ✓

> **Solution 3.6**
>
> (a) If $\dot x_p + p\,x_p = q$ then $2\dot x_p + p\,(2x_p) = 2q$. For $2x_p$ to solve the original equation we would need $2q = q$, hence $q = 0$, contradicting $q \not\equiv 0$.
>
> (b) By linearity, $(\dot x_1 - \dot x_2) + p\,(x_1 - x_2) = q - q = 0$.
>
> (c) The constant $x_1 = 1$ gives $\dot x_1 + x_1^3 = 0 + 1 = 1 = q_1$. Test $2x_1 = 2$ against $2q_1 = 2$: $0 + 2^3 = 8 \neq 2$. The scaling fails, so the nonlinear equation does not satisfy superposition.

> **Solution 3.7**
>
> The input is $6\cdot 1 - 4\cdot e^{-3t}$, so $x_p = 6\cdot\tfrac13 - 4\,t\,e^{-3t} = 2 - 4t\,e^{-3t}$. With $x_h = e^{-3t}$ the general solution is $x = 2 - 4t\,e^{-3t} + c\,e^{-3t}$. Initial condition: $5 = 2 + c$, so $c = 3$ and $x = 2 - 4t\,e^{-3t} + 3e^{-3t}$.
>
> Integrating factors: $u = e^{3t}$, $\frac{d}{dt}(e^{3t}x) = 6e^{3t} - 4$, so $e^{3t}x = 2e^{3t} - 4t + C$ and $x = 2 - 4t\,e^{-3t} + C e^{-3t}$. ✓ Same family.

> **Solution 3.8**
>
> (a) Yes: it is the case $c = 0$. (b) Yes: $c = 3$. (c) No: $\dot x + 2x = \tfrac12 + t + \tfrac12 = t + 1 \neq t$, so it is not even a solution. (d) No: $\dot x + 2x = -10e^{-2t} + 10e^{-2t} = 0 \neq t$; it solves the homogeneous equation. (e) Yes: $c = -1$. So (a), (b) and (e) can be particular solutions.

> **Solution 3.9**
>
> The quotient $r = u_1/u_2$ is defined because $u_2 \neq 0$. By the quotient rule, $\dot r = \dfrac{\dot u_1 u_2 - u_1\dot u_2}{u_2^2} = \dfrac{p\,u_1u_2 - u_1\,p\,u_2}{u_2^2} = 0$. A function whose derivative is zero on an interval is constant, so $u_1 = K u_2$ for a constant $K \neq 0$.
>
> In the formula $x = \frac1u\bigl(\int uq\,dt + C\bigr)$, replace $u$ by $Ku$: $\frac{1}{Ku}\bigl(K\int uq\,dt + C'\bigr) = \frac1u\bigl(\int uq\,dt + C'/K\bigr)$, which is the same family with the constant renamed.
>
> Example: with $u_1 = e^{t^2}$: $\frac{d}{dt}(e^{t^2}x) = 4te^{t^2}$ so $e^{t^2}x = 2e^{t^2} + C$ and $x = 2 + Ce^{-t^2}$. With $u_2 = 3e^{t^2}$: $\frac{d}{dt}(3e^{t^2}x) = 12te^{t^2}$ so $3e^{t^2}x = 6e^{t^2} + C'$ and $x = 2 + (C'/3)e^{-t^2}$. The same family.

> **Solution 3.10**
>
> (a) Interest adds $I\,x\,\Delta t$ and payments remove $q\,\Delta t$ in a short interval $\Delta t$, so $\dot x = I\,x - q$, i.e. $\dot x - 0.04\,x = -24\,000$.
>
> (b) Separate: $dx/(Ix - q) = dt$, so $\frac1I\ln|Ix - q| = t + c$, $Ix - q = Ae^{It}$ for a constant $A$, and $x = \dfrac qI + C\,e^{It}$ with $C = A/I$. With $q/I = 24\,000/0.04 = 600\,000$: $x = 600\,000 + Ce^{0.04t}$.
>
> (c) A constant balance means $\dot x = 0$, so $x = q/I = 600\,000$ dollars ($C = 0$).
>
> (d) We need $x(30) = 0$: $600\,000 + Ce^{1.2} = 0$, so $C = -600\,000\,e^{-1.2}$. Then $x(0) = 600\,000 + C = 600\,000\,(1 - e^{-1.2})$. Since $e^{-1.2} = 0.3011942\ldots$, $x(0) = 600\,000 \times 0.6988058 \approx 419\,283.47$ dollars.
>
> Check: $x(t) = 600\,000 - 180\,716.53\,e^{0.04t}$ and $180\,716.53\,e^{1.2} = 600\,000$. ✓

> **Solution 3.11**
>
> (a) $k\,T_{\text{ext}} = 5 - t$, so $\dot x + \frac12x = 5 - t$, $x(0) = 20$. $u = e^{t/2}$. $\frac{d}{dt}(e^{t/2}x) = (5 - t)e^{t/2}$. Using $\int(5 - t)e^{t/2}dt = 2(5 - t)e^{t/2} + 4e^{t/2} = (14 - 2t)e^{t/2}$ (integration by parts: $\int t e^{t/2}dt = 2te^{t/2} - 4e^{t/2}$). So $x = 14 - 2t + Ce^{-t/2}$ and $x(0) = 14 + C = 20$ gives $C = 6$:
>
> $x(t) = 14 - 2t + 6e^{-t/2}.$
>
> Check: $\dot x = -2 - 3e^{-t/2}$ and $\frac12x = 7 - t + 3e^{-t/2}$; the sum is $5 - t$. ✓
>
> (b) Transient: $6e^{-t/2}$. Steady state: $14 - 2t$.
>
> (c) Steady state minus outside: $(14 - 2t) - (10 - 2t) = 4$, so the house stays $4$ degrees *warmer* than outside. The formula $x_p = T_0 + at - a/k$ with $T_0 = 10$, $a = -2$, $k = \frac12$ gives $10 - 2t + 4$. ✓
>
> (d) Solve $14 - 2t + 6e^{-t/2} = 0$ numerically. At $t = 7$: $0 + 6e^{-3.5} = 0.18 > 0$. At $t = 8$: $-2 + 6e^{-4} = -1.89 < 0$. Bisection gives $t \approx 7.09$ hours.

> **Solution 3.12**
>
> (a) Cooler 1 has the smaller $k$, so better insulation: $k$ measures how strongly the inside is driven toward the outside temperature.
>
> (b) Constant $T_{\text{ext}} = 30$: $x = 30 + C e^{-kt}$ and $x(0) = 5$ gives $C = -25$, so $x = 30 - 25e^{-kt}$. Setting $x = 20$: $e^{-kt} = \tfrac{10}{25} = 0.4$, so $t = \ln(2.5)/k$. For $k_1$: $t = 0.9163/0.1 = 9.16$ h. For $k_2$: $t = 0.9163/0.5 = 1.83$ h.
>
> (c) In $\dot x + kx = T_{\text{ext}}$ the first two terms have units $\text{degrees}/\text{hour}$ but the right side has units of degrees. Equations must have consistent units, so the right side needs the factor $k$.

> **Solution 3.13**
>
> $p = 2t$, so $P(t) = \int_0^t 2s\,ds = t^2$ and $u = e^{t^2}$ with $u(0) = 1$. Then $\frac{d}{ds}(e^{s^2}x) = 4s\,e^{s^2}$. Integrate from $0$ to $t$: $e^{t^2}x(t) - 1\cdot x(0) = \int_0^t 4s\,e^{s^2}ds = 2\bigl(e^{t^2} - 1\bigr)$. With $x(0) = -1$: $e^{t^2}x = -1 + 2e^{t^2} - 2 = 2e^{t^2} - 3$. So
>
> $x(t) = 2 - 3e^{-t^2}, \qquad x(1) = 2 - 3e^{-1} \approx 0.8964.$
>
> Check: $\dot x = 6t\,e^{-t^2}$ and $2t\,x = 4t - 6t\,e^{-t^2}$; sum $4t$. ✓

> **Solution 3.14**
>
> (a) Write $y = e^{-kt}F(t)$ with $F(t) = \int_0^t e^{ks}q(s)\,ds$. By the fundamental theorem of calculus, $\dot F = e^{kt}q(t)$. By the product rule, $\dot y = -k\,e^{-kt}F + e^{-kt}\cdot e^{kt}q = -k\,y + q$. So $\dot y + ky = q$, and $y(0) = e^{0}F(0) = 0$.
>
> (b) $x_0e^{-kt}$ satisfies the homogeneous equation, and $y$ satisfies the equation with input $q$. By superposition (with input $0 + q$) the sum solves $\dot x + kx = q$, and $x(0) = x_0 + 0$.
>
> (c) For $q(s) = e^{-ks}$: $y = \int_0^t e^{-k(t - s)}e^{-ks}ds = e^{-kt}\int_0^t ds = t\,e^{-kt}$. With $k = 2$ this is $t\,e^{-2t}$, the response to the input $e^{-2t}$ in Worked example 3.2.

> **Solution 3.15**
>
> (a) With concentration $c$ in g/L, the amount is $x = Vc$, $V = 20\,000$ L. Rate in: $10\ \text{L/min}\times 6\ \text{g/L} = 60$ g/min. Rate out: $10\cdot c$ g/min. So $V\dot c = 60 - 10c$, i.e. $\dot c + k\,c = k\cdot 6$ with $k = 10/20\,000 = 5\times 10^{-4}\ \text{min}^{-1}$ and $c(0) = 0$. Units: $k$ in $\text{min}^{-1}$ (flow in L/min over volume in L), $c$ in g/L, $\dot c$ in g/L per minute, and $6$ g/L is the input concentration.
>
> (b) This is Newton's law form with constant input: $c = 6 + Ce^{-kt}$, and $c(0) = 0$ gives $C = -6$:
>
> $c(t) = 6\bigl(1 - e^{-5\times10^{-4}t}\bigr).$
>
> (c) $6(1 - e^{-kt}) = 4.5$ gives $e^{-kt} = \tfrac14$ and $t = \ln 4/k = 1.3863/(5\times 10^{-4}) = 2772.6$ min, about $46.2$ hours.
>
> (d) After one day, $t = 1440$ min and $kt = 0.72$: $c = 6(1 - e^{-0.72}) = 6(1 - 0.48675) = 3.079$ g/L.
>
> (e) $c \to 6$ g/L, the concentration of the inflow. All the checks pass: $c(0) = 0$ and the curve rises towards $6$.

> **Solution 3.16**
>
> (a) With $x = a\cos 2t + b\sin 2t$: $\dot x = -2a\sin 2t + 2b\cos 2t$. Then $\dot x + x = (a + 2b)\cos 2t + (b - 2a)\sin 2t$, which must equal $\cos 2t$. So $a + 2b = 1$ and $b - 2a = 0$. Then $b = 2a$ and $5a = 1$: $a = \tfrac15$, $b = \tfrac25$. Steady state: $x_{\text{ss}} = \tfrac15\cos 2t + \tfrac25\sin 2t$.
>
> (b) General solution: $x_{\text{ss}} + Ce^{-t}$. $x(0) = 0$ gives $\tfrac15 + C = 0$, so $x = \tfrac15\cos 2t + \tfrac25\sin 2t - \tfrac15e^{-t}$.
>
> (c) The amplitude is $\sqrt{(1/5)^2 + (2/5)^2} = \sqrt5/5 = 1/\sqrt5 \approx 0.4472$, matching $k/\sqrt{k^2 + \omega^2} = 1/\sqrt5$. The phase is $\varphi = \arctan(\omega/k) = \arctan 2 \approx 1.1071$ rad, and $x_{\text{ss}} = \frac{1}{\sqrt5}\cos(2t - \varphi)$. The delay in time is $\varphi/\omega \approx 0.5536$ hours, about $33$ minutes.

> **Solution 3.17**
>
> $x_h = e^{-\int p}$, so $x_h \to 0$ exactly when $\int^t p \to +\infty$.
>
> (a) $\int p = 2t \to \infty$, $x_h = e^{-2t} \to 0$: yes. (b) $x_h = e^{2t}$ grows: no. (c) $x_h = 1$ constant: no, solutions with different initial values stay a fixed distance apart. (d) $\int p = \ln(1 + t) \to \infty$, $x_h = 1/(1 + t) \to 0$: yes, but only like $1/t$, not exponentially. (e) $\int_0^t \frac{ds}{1 + s^2} = \arctan t \to \pi/2$, a finite limit, so $x_h = e^{-\arctan t} \to e^{-\pi/2} \approx 0.2079 \neq 0$: no.
>
> Criterion: all solutions approach each other if and only if $\int_{t_0}^{t} p(s)\,ds \to +\infty$ as $t \to \infty$.

> **Solution 3.18**
>
> (a) $V' = 3$, so $1000\,\dot I + 1000\,I = 3$ (since $1/C = 1000$), i.e. $\dot I + I = 0.003$.
>
> (b) System: the circuit (with its fixed $R$ and $C$), described by the left side. Input signal: the voltage $V(t) = 3t$. Output: the current $I(t)$. The right side $V'(t)$ is the *derivative* of the input.
>
> (c) Here $k = 1\ \text{s}^{-1}$ (with $R\,C = 1\ \text{s}$) and constant right side $0.003$: $I = 0.003 + Ce^{-t}$, and $I(0) = 0$ gives $C = -0.003$:
>
> $I(t) = 0.003\bigl(1 - e^{-t}\bigr)\ \text{A}.$
>
> (d) $I \to 0.003$ A $= 3$ mA. The time constant is $\tau = RC = 1000\times 10^{-3} = 1$ s. Check by units: $\Omega\cdot\text{F} = \text{s}$. Physically, once the transient has died, $\dot I = 0$ and the equation reduces to $I/C = V'$, so the steady current is $I = C\,V' = 10^{-3}\ \text{F}\times 3\ \text{V/s} = 0.003$ A: a capacitor being charged at a steady rate. (Units: $\text{F}\cdot\text{V/s} = \text{C/s} = \text{A}$. The value happens to equal $3/R$ here only because $RC = 1$ s.)

## 3.14 Summary

A first-order linear ODE has the standard form $\dot x + p(t)\,x = q(t)$. In the language of systems and signals, the left side is the *system*, $q$ is the *input* (or $k$ times the input, or the derivative of the input) and $x$ is the *output* or response.

Linearity gives the **superposition principle**: if $q_1 \rightsquigarrow x_1$ and $q_2 \rightsquigarrow x_2$ then $c_1q_1 + c_2q_2 \rightsquigarrow c_1x_1 + c_2x_2$. It is false for nonlinear equations.

The homogeneous equation is separable with solutions $C\,x_h$, $x_h = e^{-\int p}$. The **integrating factor** $u = e^{\int p}$ turns the equation into $\frac{d}{dt}(ux) = uq$ and gives the general solution $x = \frac1u\bigl(\int uq\,dt + C\bigr)$, which has the structure **particular + homogeneous**: $x = x_p + C\,x_h$ with $x_h = 1/u$. The definite-integral form builds in the initial condition.

For $k > 0$ the term $C\,e^{-kt}$ is a **transient**; what remains is the **steady state**. The time constant is $1/k$. In Newton's law of cooling, $k$ measures how loosely the system is insulated from its surroundings.

Things to remember:

- Check linearity by rearranging to $A\dot x + Bx = C$; a power or function of $x$ spoils it.
- The right-hand side is not always the input: it may be $k$ times the input or its derivative.
- Any antiderivative works for the integrating factor; any single solution can serve as $x_p$.
- Always check: substitution, units, the long-run limit.

## Sources

Official course page: [MIT OpenCourseWare 18.03SC Differential Equations, Fall 2011](https://ocw.mit.edu/courses/18-03sc-differential-equations-fall-2011/).

- Session 4 (First-order linear ODEs): introduction; course notes *First order Linear Differential Equations*, *Terminology: Systems and Signals* and *Superposition Principle*; quizzes *Is it Linear?* (Worked example 3.1) and *Interpret the Graph* (Section 3.3); problem-solving video on what a linear equation is and on superposition; Practice Problems 4 and solutions; Problem Set 1 Part I (Problems 1 to 3, adapted into Worked example 3.5 and Exercises 3 and 5; Problem 4 adapted into Exercise 15) and Part II (Problem 1 adapted into Exercise 10).
- Session 5 (Solutions by integrating factors): introduction; course notes *Solutions to Linear First Order ODE's*, *Example: Heat Diffusion* (Worked example 3.11) and *Superposition and the Integrating Factors Solution* (Section 3.7 and Worked examples 3.6, 3.7); quizzes *The Meaning of k*, *Units* (Section 3.9) and *Is it Particular?* (Worked example 3.8); problem-solving video on an initial value problem by integrating factors, with definite and indefinite integrals (Worked example 3.9); Practice Problems 5 and solutions (the tide problem, Section 3.10 and Exercise 16).
- 18.03 lecture transcripts L3 and L7 (series labelled 2006 in the corpus): Newton's law of cooling, the $k$ on the right side, definite-integral solutions, transient and steady state, non-uniqueness of the steady state.

Written for this book, and not in the course: the nonlinear counterexample $\dot y + y^2 = q$ with $y_1 = t$ (Section 3.4); the closed-form ramp solution and the lag $a/k$ (Section 3.9); the time-constant and 1% settling-time estimate and the general oscillating-input steady state with amplitude $k/\sqrt{k^2 + \omega^2}$ (Section 3.10, using the integral formula quoted in Practice Problems 5); the polluted-tank Worked example 3.12 and Worked examples 3.10, 3.13 and 3.14; the proof that any two integrating factors differ by a constant (Exercise 9); the criterion $\int p \to \infty$ and the examples of Exercise 17; the interactives i3-1 and i3-2; and all numbers in Exercises 2, 4, 6 to 9, 11 to 14, 16 to 18. Numerical values were recomputed for this book with standard numerical tools.

Limitations. The "Interpret the Graph" quiz in the corpus has no numerical coordinates on the graph; we used only its stated answer (rising $Q$ means deposits). The corpus labels the lecture transcripts as a 2006 series, although the notes are from Fall 2011; we cite them as lectures 3 and 7 of that series.
