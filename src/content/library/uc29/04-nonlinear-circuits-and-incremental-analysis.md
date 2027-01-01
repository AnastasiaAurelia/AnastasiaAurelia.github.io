## 4.1 When the i–v curve is not a straight line

Every element in Chapters 1 and 2 had a straight-line characteristic. A resistor obeys $v = iR$, a voltage source holds $v$ fixed, a current source holds $i$ fixed, and in the $i$–$v$ plane each one is a line. The five analysis methods of Chapter 2 were built on that fact. Superposition, the Thévenin equivalent and the Norton equivalent all rest on *linearity*: doubling every source doubles every response.

Real electronics is not like that. Light-emitting diodes, the diodes in a phone charger and the MOSFET that Chapter 3 used as a switch all have characteristics that bend. Their current might grow exponentially with voltage, or with its square, or stay at zero until a threshold and then rise steeply. Agarwal opens Lecture 6 of 6.002 with exactly this question: how do we analyse circuits that contain such elements? His answer has a reassuring first half and an inventive second half.

The reassuring half is that most of what you already know still works. KVL and KCL came from the lumped matter discipline, not from linearity, and so did the node method: write KCL at each unknown node and replace each current with its element law. Nothing in that recipe needs the element law to be a straight line. The lecture puts it plainly: nonlinear circuits are lumped circuits too, so KVL, KCL and the node method apply to them. What is lost is the toolkit that *does* depend on linearity, namely superposition and the Thévenin and Norton theorems applied to the whole network.

The inventive half is **incremental analysis**, also called **small-signal analysis**. If a nonlinear circuit is held at a steady operating point and only small changes are applied on top, the changes obey linear equations, and all of Chapter 2 comes back. That idea, introduced at the end of Lecture 6 and developed in Lecture 7, is the foundation of every analogue amplifier in the rest of the course.

This chapter follows the lectures' order. Section 4.2 defines nonlinear resistors and shows the template circuit that the course returns to again and again. Sections 4.3 and 4.4 solve that circuit analytically and graphically. Section 4.5 shows why a nonlinear device distorts a signal, and Sections 4.6 to 4.8 develop the incremental method, the incremental resistance and the small-signal circuit. Section 4.9 applies them to voltage regulation, and Section 4.10 looks at the MOS inverter as a nonlinear network.

## 4.2 Nonlinear resistors and the template circuit

### What makes an element a nonlinear resistor

A **resistor**, in the general sense of circuit theory, is any two-terminal element whose current at each instant is determined by its voltage at that same instant, through a fixed relation. Nothing about the past matters (no memory, unlike the capacitors of later chapters), and nothing else is involved. The relation can be drawn as a curve in the $i$–$v$ plane. If that curve is a straight line through the origin, the element is a linear resistor with $i = v/R$. If it is anything else, the element is a **nonlinear resistor**.

We keep the associated variables discipline of Chapter 1: the current $i_D$ is the current flowing *into* the terminal marked $+$ of the voltage $v_D$. With that convention, the power absorbed by the element is $p = v_D\, i_D$. When the characteristic can be written with the current as a function of the voltage, we write

$$
i_D = f(v_D),
$$

and call the element *voltage-controlled*. Some elements are more naturally written the other way, $v_D = g(i_D)$; the methods below work for either form.

**Linearity, precisely.** A function $f$ is linear when it satisfies two properties for all inputs: *homogeneity*, $f(\alpha v) = \alpha f(v)$ for every number $\alpha$, and *additivity*, $f(v_1 + v_2) = f(v_1) + f(v_2)$. For a resistor, $f(v) = v/R$ passes both. A function such as $f(v) = v + 1$ fails homogeneity ($f(2v) = 2v + 1$ but $2f(v) = 2v + 2$), so even a straight line that misses the origin is not a linear element law. In circuit language it is a linear resistor *plus a source*, and Chapter 2 handled it by keeping the source separate.

### Four characteristics we will use

**The Expo Dweeb.** To study nonlinearity without device physics getting in the way, Agarwal invents a fictitious device he calls the "Expo Dweeb", with the element law

$$
i_D = a\, e^{b v_D},
$$

where $a > 0$ is a current (the current at $v_D = 0$) and $b > 0$ has units of inverse volts, so that $b v_D$ is a pure number. At $v_D = 0$ the current is $a$; for positive $v_D$ it grows exponentially; for negative $v_D$ it decays towards zero but never reaches it.

The lecture points out a curious feature: for $v_D < 0$ the current is still positive, so $p = v_D i_D < 0$. The element *delivers* power in that region, which no ordinary resistor can do. An element is called **passive** if $v i \ge 0$ for every point on its curve, that is, if the curve lies only in the first and third quadrants. The Expo Dweeb is not passive. For circuit analysis this does not matter; the equations do not care. It is a warning, though, that a made-up law can describe something no real component does.

**The exponential diode (beyond the course).** Real semiconductor diodes follow a law of nearly the same shape, $i_D = I_S\,(e^{v_D/V_{th}} - 1)$, where $I_S$ is a tiny saturation current and $V_{th} \approx 25$ mV at room temperature. The $-1$ makes the curve pass through the origin, so the real diode is passive. For $v_D$ a few tenths of a volt or more, $e^{v_D/V_{th}}$ is enormous and the $-1$ is negligible, so the diode behaves like an Expo Dweeb with $a = I_S$ and $b = 1/V_{th} \approx 40\ \text{V}^{-1}$. We will use $b = 40\ \text{V}^{-1}$ in examples for that reason. This formula is not derived in 6.002 and we do not need its physics.

**The two-terminal MOSFET (square law).** Chapter 3 modelled the MOSFET as a switch. Chapter 5 will show, following Lecture 9a, that when the MOSFET is on ($v_{GS} \ge V_T$) and its drain-to-source voltage is large enough ($v_{DS} \ge v_{GS} - V_T$), it conducts a current that depends on the gate voltage through a *square law*,

$$
i_{DS} = \frac{K}{2}\,(v_{GS} - V_T)^2 ,
$$

where $V_T$ is the threshold voltage and $K$ is a device constant in amperes per volt squared. This is the *saturation region*. Now connect the gate directly to the drain. Then $v_{GS} = v_{DS}$; call this common voltage $v$. The saturation condition $v_{DS} \ge v_{GS} - V_T$ becomes $v \ge v - V_T$, which is always true because $V_T > 0$. So whenever the device is on it is in saturation, and when $v < V_T$ it is off. The gate draws no current, so the current into the drain terminal is the only current. The result is a two-terminal element, often called a *diode-connected* MOSFET, with the characteristic

$$
i = \begin{cases} 0, & v < V_T, \\[2pt] \dfrac{K}{2}\,(v - V_T)^2, & v \ge V_T . \end{cases}
$$

It is passive (the curve lies in the first quadrant and on the negative $v$ axis), it is zero up to $V_T$, and above $V_T$ it is a half-parabola. We will use it as the course's square-law nonlinear resistor.

**A piecewise-linear device.** Many devices are well described by straight segments with corners: zero current up to a "knee" voltage, then a steep straight line. Homework 4 of the course describes a Zener diode this way, with a forward knee at 0.6 V, a reverse breakdown at $-5$ V, and slopes of 1 A/V beyond each corner. Lecture 6 mentions that the course notes treat such *piecewise-linear* models in their own section, without covering them in lecture; we will use them in Sections 4.4 and 4.9.

The figure below draws all four characteristics on common axes. Look at three things: where each curve crosses the axes, which quadrants it visits, and how its slope changes. The slope will turn out to be the single most important property of a nonlinear resistor.

<!-- visual:f4-1 -->

### The template: a Thévenin source facing one nonlinear element

Lecture 6 introduces one circuit and insists that you will meet it "again and again": a voltage source $V$, in series with a resistor $R$, connected across a nonlinear device D. The reason it is so important is the Thévenin theorem of Chapter 2.

Suppose a circuit contains one nonlinear element and everything else is linear: resistors and independent sources, however many. Cut the circuit at the terminals of the nonlinear element. The rest of the circuit is a linear network with a single port, and by Theorem 2.2 of Chapter 2 its port characteristic is a straight line, $v = v_{TH} + R_{TH}\, i$. As far as the nonlinear element can tell, it is connected to a source $v_{TH}$ in series with $R_{TH}$. So any such circuit reduces to the template with $V = v_{TH}$ and $R = R_{TH}$.

Note what this argument uses and what it does not. The Thévenin theorem is applied only to the *linear part*, where it is valid. We never claim that the whole circuit has a Thévenin equivalent; it does not, because its port characteristic seen from elsewhere would be a curve. This is why the course can say that, from Lecture 6 onward, most circuits will be "voltage source, resistor and the device".

> **Worked example 4.1: reducing a network to the template**
>
> A 10 V source drives a resistor $R_1 = 2\ \text{k}\Omega$ into a node $n$. From $n$ a resistor $R_2 = 2\ \text{k}\Omega$ goes to ground, and the nonlinear device D is connected from $n$ to ground as well. Find the template that D sees.
>
> *Open-circuit voltage.* Remove D. Then $R_1$ and $R_2$ form a divider: $v_{TH} = 10 \cdot \dfrac{2}{2 + 2} = 5\ \text{V}$.
>
> *Thévenin resistance.* Set the source to zero (replace it by a short). Looking in from D's terminals we see $R_1$ and $R_2$ in parallel: $R_{TH} = \dfrac{2 \cdot 2}{2 + 2} = 1\ \text{k}\Omega$.
>
> So D sees a 5 V source in series with $1\ \text{k}\Omega$. Whatever D is, the rest of the analysis only needs these two numbers. Worked example 4.2 finishes the problem for a square-law device.

The same idea appears in Problem 14 of the Spring 2007 Quiz 1, which asks for $V_{TH}$ and $R_{TH}$ of the network around a nonlinear device P. Exercise 2 at the end of the chapter is another instance.

## 4.3 Method 1: the analytical method

### Writing the equations

Take the template: source $V$, resistor $R$, device D with $i_D = a e^{b v_D}$. Choose the bottom node as ground. The top of the source is then at the known voltage $V$, and the only unknown node is the top of the device, at voltage $v_D$. KCL at that node, summing currents *leaving* it: the current through $R$ towards the source is $(v_D - V)/R$, and the current down through the device is $i_D$. So

$$
\frac{v_D - V}{R} + i_D = 0. \qquad (4.1)
$$

The element law of the device supplies the second equation:

$$
i_D = a\, e^{b v_D}. \qquad (4.2)
$$

Two unknowns, $v_D$ and $i_D$, and two equations. This is the node method of Chapter 2 with nothing changed; in the usual style of the node method, you would substitute (4.2) into (4.1) straight away. The lecture deliberately keeps them separate for a moment, because the graphical method of Section 4.4 needs them separately.

Substituting gives one equation in one unknown:

$$
\frac{v_D - V}{R} + a\, e^{b v_D} = 0 \quad\Longleftrightarrow\quad v_D + R a\, e^{b v_D} = V. \qquad (4.3)
$$

Here is the first real difference from the linear case. Equation (4.3) is *transcendental*: $v_D$ appears both outside and inside an exponential, and no rearrangement with ordinary algebra isolates it. The lecture's advice is practical. Try a closed form if one exists; otherwise use trial and error or a numerical method. 6.002 does not dwell on numerical methods, but they are simple enough to do here properly.

### Is there a solution, and only one?

Before hunting for a root it is worth knowing that exactly one exists. Define

$$
h(v) = v + R a\, e^{b v} - V ,
$$

so that the solutions of (4.3) are the zeros of $h$. Its derivative is $h'(v) = 1 + R a b\, e^{b v}$, which is greater than 1 for every $v$ because $R$, $a$, $b$ and the exponential are all positive. So $h$ is strictly increasing. For very negative $v$ the exponential term is nearly zero and $h(v) \approx v - V \to -\infty$; for very positive $v$, $h(v) \to +\infty$. A continuous function that runs from $-\infty$ to $+\infty$ must cross zero (the *intermediate value theorem*), and a strictly increasing function can cross zero only once. So the template with an Expo Dweeb has exactly one operating point.

The same argument works far more generally.

> **Theorem 4.1 (one operating point for an increasing device)**
>
> Let a source $V$ and resistor $R > 0$ drive a nonlinear resistor $i = f(v)$, where $f$ is continuous and nondecreasing on the whole real line. Then the circuit has exactly one solution $(v, i)$.

**Proof.** The solutions are the zeros of $h(v) = (v - V)/R + f(v)$. Because $f$ is nondecreasing and $v/R$ is strictly increasing, $h$ is strictly increasing: if $v_1 < v_2$ then $h(v_2) - h(v_1) = (v_2 - v_1)/R + f(v_2) - f(v_1) \ge (v_2 - v_1)/R > 0$. The same inequality with $v_1 = 0$ gives $h(v_2) \ge h(0) + v_2/R$ for $v_2 > 0$, so $h(v) \to +\infty$ as $v \to +\infty$; likewise $h(v) \le h(0) + v/R \to -\infty$ as $v \to -\infty$. Since $h$ is continuous, the intermediate value theorem gives a zero, and strict monotonicity says there is no second one. ∎

The hypothesis matters. Every device in Figure 4.1 is nondecreasing, so each has a unique operating point in the template. A device whose curve has a region of *negative* slope (a tunnel diode is the classic example, beyond this course) can cross a load line three times; Exercise 4 constructs such a case. When that happens, the circuit equations alone do not tell you which state the circuit is in. The answer depends on history, and that phenomenon is the seed of the memory circuits the course studies much later.

### Solving the lecture's example numerically

The lecture uses $V = 1\ \text{V}$, $R = 1\ \Omega$, $a = \tfrac14\ \text{A}$, $b = 1\ \text{V}^{-1}$, and quotes the solution as roughly $v_D \approx 0.5\ \text{V}$ and $i_D \approx 0.4\ \text{A}$. Let us get it accurately, two ways. With these numbers (4.3) becomes

$$
h(v) = v + \tfrac14 e^{v} - 1 = 0 .
$$

**Bisection** (organised trial and error). We need an interval where $h$ changes sign. At $v = 0$: $h(0) = 0 + 0.25 - 1 = -0.75 < 0$. At $v = 1$: $h(1) = 1 + 0.25 e - 1 = 0.680 > 0$. So the root is between 0 and 1. Evaluate at the midpoint and keep the half in which the sign changes:

| step | interval | midpoint $m$ | $h(m)$ | keep |
|---|---|---|---|---|
| 0 | 0 to 1 | 0.5 | $-0.0878$ | right half |
| 1 | 0.5 to 1 | 0.75 | $+0.2793$ | left half |
| 2 | 0.5 to 0.75 | 0.625 | $+0.0921$ | left half |
| 3 | 0.5 to 0.625 | 0.5625 | $+0.0013$ | left half |
| 4 | 0.5 to 0.5625 | 0.53125 | $-0.0435$ | right half |
| 5 | 0.53125 to 0.5625 | 0.546875 | $-0.0212$ | right half |

Each step halves the interval, so after $k$ steps the root is known to within $2^{-k}$ of the starting width. After six steps the root lies between 0.546875 and 0.5625. Bisection is slow but cannot fail once a sign change is found.

**Newton's method** is much faster. Near a guess $v_k$, replace $h$ by its tangent line, $h(v) \approx h(v_k) + h'(v_k)(v - v_k)$, and take the zero of the tangent as the next guess:

$$
v_{k+1} = v_k - \frac{h(v_k)}{h'(v_k)}, \qquad h'(v) = 1 + \tfrac14 e^{v}.
$$

Start from the lecture's rough answer $v_0 = 0.5$. Then $h(0.5) = 0.5 + 0.25 \times 1.64872 - 1 = -0.08782$ and $h'(0.5) = 1 + 0.41218 = 1.41218$, so $v_1 = 0.5 + 0.08782/1.41218 = 0.56219$. Next, $h(0.56219) = 0.000814$ and $h'(0.56219) = 1.43863$, so $v_2 = 0.56219 - 0.000566 = 0.561622$. One more step changes only the seventh decimal. The solution is

$$
v_D = 0.56162\ \text{V}, \qquad i_D = \frac{V - v_D}{R} = 0.43838\ \text{A}.
$$

*Check against the element law:* $a e^{b v_D} = 0.25 \times e^{0.56162} = 0.25 \times 1.75351 = 0.43838\ \text{A}$. The two equations agree. The lecture's "about 0.5 V and 0.4 A" is a fair rough reading of these values.

Notice something about Newton's method that will matter later: it works by replacing a curve with its tangent line. Incremental analysis, in Section 4.6, is the same idea used for a different purpose.

**A closed form (beyond the course).** Equation (4.3) can in fact be solved exactly with the *Lambert W function*, defined as the inverse of $w \mapsto w e^{w}$. Put $w = b(V - v_D)$. Then (4.3) says $V - v_D = R a e^{b v_D}$, so $w = R a b\, e^{b V} e^{-w}$, that is, $w e^{w} = R a b\, e^{bV}$. Therefore $w = W(R a b\, e^{bV})$ and

$$
v_D = V - \frac{1}{b}\, W\!\left(R a b\, e^{b V}\right).
$$

With the lecture's numbers, $W(0.25\,e) = W(0.67957) = 0.43838$, giving $v_D = 0.56162$ V, as found above. Most calculators lack $W$, so in practice one still computes numerically, but it is reassuring that the answer has a formula.

### The square-law device: a quadratic

For the two-terminal MOSFET the analytical method gives a quadratic equation, which we can solve exactly. The one subtlety is that the element law has two pieces, and a root of the equation for one piece is only a solution if it lies in that piece.

> **Worked example 4.2: the square-law device in the template**
>
> Continue Worked example 4.1: $V = 5\ \text{V}$, $R = 1\ \text{k}\Omega$, and D is a two-terminal MOSFET with $K = 2\ \text{mA/V}^2$ and $V_T = 1\ \text{V}$. (Working in volts, milliamperes and kilohms keeps the numbers simple, since $1\ \text{V}/1\ \text{k}\Omega = 1\ \text{mA}$.)
>
> *Which piece?* If the device were off ($v < V_T$), its current would be zero, no current would flow in $R$, and $v$ would equal $V = 5$ V, contradicting $v < 1$ V. So the device is on and $i = \tfrac{K}{2}(v - V_T)^2$.
>
> *The equation.* KCL: $\dfrac{V - v}{R} = \dfrac{K}{2}(v - V_T)^2$. Let $u = v - V_T$, the voltage above threshold. Then $V - v = (V - V_T) - u$, and with $K/2 = 1\ \text{mA/V}^2$ and $R = 1\ \text{k}\Omega$ the equation becomes $4 - u = u^2$, that is, $u^2 + u - 4 = 0$.
>
> *Solve.* $u = \dfrac{-1 \pm \sqrt{1 + 16}}{2} = \dfrac{-1 \pm \sqrt{17}}{2}$, giving $u = 1.5616$ or $u = -2.5616$.
>
> *Reject the spurious root.* The negative root means $v = V_T + u = -1.56$ V, which is below threshold, where the square law does not apply (there the current is zero). The squared formula produced it because $(v - V_T)^2$ is positive on both sides of $V_T$, but the real device is not a full parabola. Only $u = 1.5616$ is a solution.
>
> *Answer.* $v = 2.5616\ \text{V}$ and $i = (5 - 2.5616)/1 = 2.4384\ \text{mA}$.
>
> *Check.* $\tfrac{K}{2}u^2 = 1 \times 1.5616^2 = 2.4384$ mA. ✓ Power absorbed by D: $v i = 2.5616 \times 2.4384 = 6.246$ mW; by $R$: $i^2 R = 5.946$ mW; total $12.19$ mW $= V i = 5 \times 2.4384$ mW. ✓

The general version is worth writing once. With $u = v - V_T$ and $V_{ov} = V - V_T > 0$, KCL reads $\tfrac{KR}{2}u^2 + u - V_{ov} = 0$, whose positive root is

$$
u = \frac{-1 + \sqrt{1 + 2 K R\, V_{ov}}}{K R}. \qquad (4.4)
$$

The product $KR$ has units of inverse volts, and $2KRV_{ov}$ is a pure number, as it must be inside a square root added to 1. (Sanity check with the example: $KR = 2\ \text{V}^{-1}$, $V_{ov} = 4$ V, so $u = (-1 + \sqrt{17})/2$. ✓) When $V \le V_T$ the device stays off and $v = V$, $i = 0$.

## 4.4 Method 2: the graphical method and the load line

### Two curves on one graph

Lecture 6 then solves the same two equations a second way, by drawing them. Agarwal remarks that he rarely uses the graphical method to compute answers, but that pictures give insight into circuit behaviour that formulas hide. That is exactly how it will be used in this chapter: the graphical view explains what the incremental method is doing.

Rewrite (4.1) with $i_D$ on the left:

$$
i_D = \frac{V}{R} - \frac{v_D}{R}. \qquad (4.5)
$$

In the $i_D$–$v_D$ plane this is a straight line. Its intercept with the current axis ($v_D = 0$) is $V/R$, the current the source would push through a short circuit. Its intercept with the voltage axis ($i_D = 0$) is $V$, the open-circuit voltage. Its slope is $-1/R$. The second equation, (4.2), is the device curve. A solution must satisfy both, so it lies on both: **the operating point is the intersection of the line and the curve**.

The line (4.5) is the external network's own $i$–$v$ characteristic, seen from the device's terminals with the device's sign convention. The lecture calls it the **load line**, "for reasons that will be obvious about three weeks from now": in the amplifiers of Chapters 5 and 6, the resistor $R$ is the amplifier's load.

The figure below draws the lecture's example. The device curve $i_D = \tfrac14 e^{v_D}$ starts at 0.25 A on the vertical axis and rises steeply. The load line runs from $(0, 1\ \text{A})$ to $(1\ \text{V}, 0)$. They cross at $(0.5616\ \text{V},\ 0.4384\ \text{A})$, the answer of Section 4.3.

<!-- visual:f4-2 -->

### What the load line makes obvious

The graphical picture makes several facts visible that are tedious to prove from the equations.

**Changing $V$ shifts the line without turning it.** The slope $-1/R$ does not depend on $V$, so raising $V$ moves the line parallel to itself, up and to the right. Because the device curve is increasing, the intersection slides up the curve: both $v_D$ and $i_D$ increase. This is why a larger supply always gives a larger device current in the template.

**Changing $R$ pivots the line about the point $(V, 0)$.** The voltage intercept $V$ does not depend on $R$, while the current intercept $V/R$ does. A smaller $R$ gives a steeper line and a higher intersection on the curve. In the limit $R \to 0$ the line becomes vertical at $v_D = V$: the source applies $V$ directly across the device, which is the situation of the music demonstration in Section 4.5. In the limit $R \to \infty$ the line lies along the horizontal axis and the device current is zero.

**Uniqueness is visible.** A line of negative slope and an increasing curve can cross at most once, which is Theorem 4.1 in pictures.

**Graphical data work directly.** Often a device's characteristic is known only as a measured graph. Then there is no formula to substitute, and drawing the load line on the graph is the natural method. Problem 4 of the Spring 2004 Quiz 1 does exactly this: it gives the characteristic of a nonlinear resistor as a plot and asks for $v$ and $i$ by drawing the load line of a source and resistor on it.

The interactive below lets you do the experiments just described. Choose a device, then move $V$ and $R$ and watch the intersection. Try three things: raise $V$ with $R$ fixed and confirm that the line moves parallel; change $R$ with $V$ fixed and confirm that it pivots about the voltage intercept; and switch to the square-law device with $V$ below $V_T$, where the intersection sits on the voltage axis because the device is off.

<!-- visual:i4-1 -->

### The piecewise-linear method

When the device characteristic is made of straight segments, the graphical method suggests a purely algebraic procedure, which is the piecewise-linear method that Lecture 6 leaves to the course notes. Within one segment, the device behaves like a linear resistor in series with a source (a straight line that may miss the origin). So:

1. Guess which segment the operating point is on.
2. Replace the device with the linear model of that segment and solve the resulting linear circuit.
3. Check that the solution actually lies on that segment. If not, try another segment.

Because the device is continuous and nondecreasing, Theorem 4.1 guarantees a single operating point, so only one segment passes the check (unless the point sits exactly at a corner, which belongs to both neighbouring segments).

> **Worked example 4.3: a device with a knee, graphically and by segments**
>
> A device conducts no current for $v < 0.5$ V, and above $0.5$ V its current rises along a straight line of slope $1\ \text{mA/V}$: $i = (1\ \text{mA/V})(v - 0.5\ \text{V})$ for $v \ge 0.5$ V. It is driven by $V = 3$ V through $R = 2\ \text{k}\Omega$.
>
> *Load line.* Intercepts $V/R = 1.5$ mA on the current axis and $V = 3$ V on the voltage axis; slope $-\tfrac12$ mA/V.
>
> *Guess the conducting segment.* KCL: $\dfrac{3 - v}{2} = v - 0.5$. Multiply by 2: $3 - v = 2v - 1$, so $3v = 4$ and $v = \tfrac43 = 1.3333$ V. Then $i = \tfrac43 - \tfrac12 = \tfrac56 = 0.8333$ mA.
>
> *Check.* $v = 1.333 \ge 0.5$, so the operating point is indeed on the conducting segment. ✓ Also $(3 - 1.3333)/2 = 0.8333$ mA from the load line. ✓
>
> *What if we had guessed the other segment?* With the device off, $i = 0$, so no drop across $R$ and $v = 3$ V. But the off segment requires $v < 0.5$ V. The check fails, as Theorem 4.1 says it must.
>
> *Graphically,* the line from $(0, 1.5)$ to $(3, 0)$ meets the horizontal axis at $v = 3$, to the right of the knee, so it must cross the sloped segment; the crossing is at $(1.333, 0.833)$.
## 4.5 Why nonlinearity distorts: music over a light beam

### The experiment

At the end of Lecture 6 Agarwal sets a challenge. An electric-eye garage-door opener has a light source on one side and a light detector on the other. Could you send music across the beam? Drive the light source with the music voltage $v_I(t)$; its light intensity is proportional to its current $i_D$; the detector produces a current $i_R$ proportional to the light it receives; an amplifier turns $i_R$ into sound. The chain is

$$
v_I(t) \;\longrightarrow\; i_D(t) \;\longrightarrow\; \text{light} \;\longrightarrow\; i_R(t) \;\longrightarrow\; \text{sound}.
$$

Every link after the first is proportional, hence linear. The first link is not. The lecture models the light source as a "Light Emitting Expo Dweeb" with the same law $i_D = a e^{b v_D}$, and connects $v_I$ directly across it, so $v_D = v_I$ at every instant. The current, and therefore the sound, is an exponential function of the music. In the demonstration (Demo 4 of the course, which uses a real light-emitting device and a phototransistor) the output is audibly distorted. Blocking the beam with a sheet of paper silences it, which proves that the music really is travelling on the light.

### Seeing the distortion

The lecture shows a graphical trick for finding the output waveform. Draw the device curve $i_D$ versus $v_D$. Draw the input $v_D(t)$ below the curve with time running *downwards*, so that its voltage axis lines up with the curve's voltage axis (the input graph is rotated by 90 degrees). For each instant, go up from the input value to the curve, then across to a third graph of $i_D$ against time drawn to the side of the curve. Point by point, the input waveform is "reflected" through the curve.

<!-- visual:f4-3 -->

The figure above does this with the lecture's device, $a = \tfrac14$ A and $b = 1\ \text{V}^{-1}$, and the input $v_D = \sin\omega t$ volts (amplitude 1 V around zero). The output swings between $a e^{-1} = 0.092$ A and $a e^{1} = 0.680$ A around its resting value $a = 0.25$ A. Measured from the resting value, the upward peak is $a(e - 1) = 0.25 \times 1.718 = 0.430$ A, while the downward swing is only $a(1 - e^{-1}) = 0.25 \times 0.632 = 0.158$ A. Positive half-cycles are amplified into tall peaks and negative half-cycles are squashed nearly flat. The lecture describes the device as having "hammered" the negative-going signal. A sinusoid has gone in; something that is not a sinusoid has come out. That change of shape is **distortion**.

If only the device were linear, a straight line through the operating region, the reflected waveform would be a scaled copy of the input, and the music would arrive intact. Lecture 6 ends by asking the students to think about how to get that linearity *without* changing the device.

## 4.6 Method 3: incremental (small-signal) analysis

### Bump and shrink

Lecture 7 begins with the class's suggestions (a second device with the opposite curve, digitising the signal) and then gives the lecture's own answer, which uses no new hardware at all. Stare at a tiny piece of the exponential curve. The whole curve is strongly bent, but a short enough piece of it looks almost straight. That observation, which Agarwal presents with tongue in cheek as a Zen exercise, is all we need. If the signal could be made to use only a tiny piece of the curve, the device would respond to it almost linearly.

Two things are needed, and the lecture's mnemonic for them is "boost and shrink" (or "bump and shrink"):

1. **Bump.** Add a constant (DC) voltage $V_D$ to the input, so that the signal is centred on a chosen point of the curve rather than at zero.
2. **Shrink.** Make the signal itself small, so that its swings around $V_D$ stay within a short, nearly straight piece of the curve.

The two steps do different jobs. *Shrink* is what removes distortion. For the exponential, Section 4.6 below shows that the relative error of the linear approximation is about $b\,\Delta v_D/2$, and this does not depend on where the bias sits, so bumping alone, with a large signal, distorts just as badly as before. *Bump* is what makes the linear response useful and safe: it sets the slope the signal sees (for the exponential, $b I_D$, which grows with the bias), and for devices with corners or cutoff, such as the square-law device below $V_T$ or a real diode, it keeps the whole swing on the conducting side of the corner, where a small piece of the curve really is straight. In the lecture demonstration the output becomes a clean sinusoid once the input is both offset and made small, and the music sounds right.

**An analogy, and where it breaks.** The Earth is round, yet a football pitch is flat for all practical purposes; surveyors can use plane geometry over a small region. Incremental analysis is plane geometry for curves: locally, every smooth curve is a straight line. The analogy breaks in two places, and both matter. First, "small" is relative to how fast the curve bends: near a sharp corner, such as the threshold $V_T$ of the square-law device or the knee of a piecewise-linear device, no region is small enough, just as no patch of ground containing a cliff edge is flat. Second, the flat-Earth approximation fails for long journeys; the linear approximation fails for large signals, as Section 4.5 showed.

### Notation

The incremental method uses three related quantities for every voltage and current, and the course keeps them apart by a strict convention of upper and lower case:

| symbol | name | meaning |
|---|---|---|
| $v_D$ | total variable | the actual instantaneous voltage (lower-case $v$, upper-case subscript) |
| $V_D$ | operating point | the constant DC offset, also called the bias point or DC bias (all upper case) |
| $v_d$ | small signal | the small change superimposed on $V_D$ (all lower case) |

so that

$$
v_D = V_D + v_d, \qquad i_D = I_D + i_d .
$$

In mathematical writing the small signal is often written as an increment, $\Delta v_D$ and $\Delta i_D$. The two notations mean the same thing, and the name *incremental analysis* comes from the second. The lecture moves freely between them, and so will we.

The method has three steps, as Lecture 7 summarises:

1. Operate at a DC offset, the bias point $(V_D, I_D)$.
2. Superimpose a small signal $v_d$ on top of $V_D$.
3. The response $i_d$ to the small signal is approximately linear.

### Why the small-signal response is linear

The claim in step 3 is a statement about functions, and Taylor's theorem proves it. The device law is $i_D = f(v_D)$, with $f$ a smooth (differentiable) function. Substitute $v_D = V_D + \Delta v_D$ and expand $f$ about the operating point:

$$
i_D = f(V_D + \Delta v_D) = f(V_D) + \left.\frac{df}{dv_D}\right|_{V_D} \Delta v_D + \frac{1}{2!}\left.\frac{d^2 f}{dv_D^2}\right|_{V_D} (\Delta v_D)^2 + \cdots
$$

The vertical bar with subscript $V_D$ means "evaluated at $v_D = V_D$". Each term after the first contains a higher power of $\Delta v_D$. If $\Delta v_D$ is small enough, the squared and higher terms are negligible next to the linear one, and we may drop them:

$$
i_D \approx f(V_D) + \left.\frac{df}{dv_D}\right|_{V_D} \Delta v_D . \qquad (4.6)
$$

Look at the two pieces on the right. $f(V_D)$ is a constant; it does not depend on the signal at all. The derivative $f'(V_D)$ is also a constant with respect to $\Delta v_D$: it is the slope of the curve at one fixed point. So (4.6) says that the total current is a constant plus a constant times the signal. Now write the left side as $I_D + \Delta i_D$:

$$
I_D + \Delta i_D \approx f(V_D) + f'(V_D)\, \Delta v_D .
$$

The lecture now "equates the DC and time-varying parts". Here is why that step is legal. The operating point is, by definition, the state of the circuit when the signal is zero. Setting $\Delta v_D = 0$ in the exact law gives $I_D = f(V_D)$ exactly. Subtracting this from both sides leaves the incremental law:

$$
I_D = f(V_D), \qquad \Delta i_D \approx f'(V_D)\,\Delta v_D, \quad\text{that is,}\quad i_d \approx \left.\frac{df}{dv_D}\right|_{V_D} v_d . \qquad (4.7)
$$

The small-signal current is *proportional* to the small-signal voltage, with a constant of proportionality equal to the slope of the device curve at the operating point. That is the linear response we wanted. Note what the result depends on: the operating point, and nothing else. Bias the device somewhere else and the constant changes.

> **Key idea: incremental analysis**
>
> For a small signal $v_d$ about an operating point $(V_D, I_D)$ with $I_D = f(V_D)$, the incremental response is $i_d \approx f'(V_D)\, v_d$. The device curve is replaced by its tangent line at the operating point.

### The Expo Dweeb

For $f(v_D) = a e^{b v_D}$ the derivative is $f'(v_D) = a b\, e^{b v_D}$. Then (4.7) gives

$$
I_D = a e^{b V_D}, \qquad i_d \approx a b\, e^{b V_D}\, v_d = I_D\, b\, v_d . \qquad (4.8)
$$

The last step uses a convenience special to the exponential: its derivative is $b$ times itself, so the slope at the operating point is $b I_D$. To change the small-signal gain of the device you change its bias current. Twice the bias current, twice the slope.

### How small is small?

"Neglect higher-order terms because $\Delta v_D$ is small" begs a question: small compared with what? Taylor's theorem answers it. If $f$ has a continuous second derivative, then for some point $\xi$ between $V_D$ and $V_D + \Delta v_D$,

$$
f(V_D + \Delta v_D) = f(V_D) + f'(V_D)\,\Delta v_D + \tfrac12 f''(\xi)\,(\Delta v_D)^2 .
$$

(This is the Lagrange form of the remainder; it is exact, not an approximation.) So the error of the linear approximation is $\tfrac12 f''(\xi)(\Delta v_D)^2$, and relative to the linear term it is

$$
\frac{\text{error}}{\text{linear term}} = \frac{f''(\xi)}{2 f'(V_D)}\,\Delta v_D \approx \frac{f''(V_D)}{2 f'(V_D)}\,\Delta v_D .
$$

The signal is small when $|\Delta v_D|$ is small compared with $|2f'/f''|$, a voltage scale set by how fast the slope changes. For the exponential, $f''/f' = b$, so the relative error is about $b\,\Delta v_D/2$. With $b = 40\ \text{V}^{-1}$, a 1 mV signal gives about 2 percent error and a 10 mV signal about 20 percent. For the square-law device, $f'' = K$ is constant and $f' = K(V_D - V_T)$, so the relative error is $\Delta v_D / \big(2(V_D - V_T)\big)$: the signal must be small compared with the voltage above threshold. The closer the bias is to the corner at $V_T$, the smaller the signal must be.

> **Worked example 4.4: how good is the linear approximation?**
>
> A diode-like Expo Dweeb with $b = 40\ \text{V}^{-1}$ is biased at $I_D = 1$ mA. A small signal is applied directly across it.
>
> *Small-signal slope.* $f'(V_D) = b I_D = 40 \times 1\ \text{mA/V} = 40\ \text{mA/V}$.
>
> *Linear prediction.* For $v_d = 1$ mV: $i_d \approx 40 \times 0.001 = 0.040$ mA $= 40\ \mu\text{A}$. For $v_d = -1$ mV: $-40\ \mu$A.
>
> *Exact answer.* Because $i_D = a e^{b(V_D + v_d)} = I_D e^{b v_d}$, the exact change is $\Delta i_D = I_D\,(e^{b v_d} - 1)$. For $v_d = +1$ mV: $1\ \text{mA} \times (e^{0.04} - 1) = 40.81\ \mu$A. For $v_d = -1$ mV: $1\ \text{mA} \times (e^{-0.04} - 1) = -39.21\ \mu$A.
>
> The linear answer is off by about 2 percent in each direction, as the estimate $b v_d/2 = 0.02$ predicted. Repeat with $v_d = \pm 10$ mV: linear $\pm 400\ \mu$A, exact $+491.8\ \mu$A and $-329.7\ \mu$A, errors of $+23$ and $-18$ percent. At 10 mV the response is lopsided, the beginning of the distortion of Section 4.5. The signal is "small" at 1 mV and not at 10 mV.

### The graphical meaning

The lecture finishes the argument with a picture. At the operating point $(V_D, I_D)$ draw the tangent to the device curve; its slope is $f'(V_D)$. Move a distance $v_d$ to the right. The true device current is the point on the curve above $V_D + v_d$; call it A. The incremental approximation is the point on the *tangent line* above $V_D + v_d$; call it B. Incremental analysis approximates A by B. The vertical gap between them is the error $\tfrac12 f''(\xi)\, v_d^2$, which shrinks like the square of $v_d$: halve the signal and the error falls to a quarter, so the *relative* error halves.

<!-- visual:f4-4 -->

The interactive below lets you perform the bump-and-shrink experiment on the screen. A sinusoid of adjustable amplitude rides on an adjustable bias and is reflected through the device curve, as in Figure 4.3, with the tangent-line prediction drawn alongside the exact output. Start with zero bias and large amplitude to recreate the distortion. Then shrink the amplitude and watch the asymmetry readout fall towards 1 (no distortion). Next restore the large amplitude and move the bias alone: the bias current and the slope change, but the asymmetry readout does not, because for the exponential it depends only on $bA$. Finally do both, and see a faithful copy of the input at the gain that the bias chose.

<!-- visual:i4-2 -->

## 4.7 Incremental resistance and the small-signal circuit

### A nonlinear resistor looks like a linear one to small signals

Equation (4.8) says $i_d = (I_D b)\, v_d$: a current proportional to a voltage. That is Ohm's law. At the end of Lecture 7 Agarwal makes exactly this observation: for small signals, the Expo Dweeb behaves like a resistor of value

$$
r_d = \frac{1}{I_D\, b}.
$$

The same is true of any smooth nonlinear resistor. Define its **incremental resistance** at the operating point as the reciprocal of the slope of its $i$–$v$ curve there,

$$
r_d = \frac{1}{\left.\dfrac{df}{dv}\right|_{V_D}}, \qquad\text{equivalently}\qquad g_d = \frac{1}{r_d} = \left.\frac{df}{dv}\right|_{V_D},
$$

where $g_d$ is the **incremental conductance**. Then (4.7) reads $v_d = r_d\, i_d$: for small signals, the nonlinear element is a linear resistor $r_d$. If the device is described the other way round, $v = g(i)$, then $r_d = g'(I_D)$ directly.

For the two devices we use most:

$$
\text{Expo Dweeb: } r_d = \frac{1}{b I_D}; \qquad \text{square law: } g_d = K(V_D - V_T) = \sqrt{2 K I_D},\quad r_d = \frac{1}{\sqrt{2 K I_D}} .
$$

For the square law, the derivative of $\tfrac{K}{2}(v - V_T)^2$ is $K(v - V_T)$; and since $I_D = \tfrac{K}{2}(V_D - V_T)^2$, we have $V_D - V_T = \sqrt{2 I_D / K}$, so $K(V_D - V_T) = \sqrt{2 K I_D}$.

**Incremental is not the same as static.** The ratio $V_D / I_D$ is also a resistance, sometimes called the *static* or *chord* resistance: the slope of the line from the origin to the operating point. It answers a different question ("what resistor would draw the same DC current at the same DC voltage?") and is the wrong number for signals. For the square-law device at the operating point of Worked example 4.2, $V_D/I_D = 2.5616/2.4384 = 1.050\ \text{k}\Omega$, while $r_d = 1/(K u) = 1/(2 \times 1.5616) = 0.3202\ \text{k}\Omega$, more than three times smaller. For a real diode at 1 mA, the static resistance is several hundred ohms and the incremental resistance is about 25 ohms.

**Edge cases.** Where the curve is flat, $g_d = 0$ and $r_d$ is infinite: small signals see an open circuit (the square-law device below threshold, or the Zener between its corners). Where the curve has a corner, the slope is different on the two sides and there is no single $r_d$; incremental analysis is not valid if the signal swings across the corner. Where the slope is negative, $r_d$ is negative, a property that makes oscillators possible and that we will not need here.

### The small-signal circuit

One element replaced by its incremental resistance is useful; a whole circuit replaced by an incremental circuit is powerful. Lecture 7 closes by announcing the idea, and Lecture 11 returns to it with what Agarwal calls an informal proof. Here is that argument, written out.

> **Theorem 4.2 (the small-signal circuit)**
>
> Let a lumped circuit, built from independent sources, linear resistors and smooth nonlinear resistors, have an operating point when every source is held at its DC value. Superimpose small changes on the sources. Then, to first order in the changes, the incremental voltages and currents are the solution of a *linear* circuit with the same topology, in which each DC voltage source is replaced by a short circuit, each DC current source by an open circuit, each signal source by itself, each linear resistor by itself, and each nonlinear resistor by its incremental resistance at the operating point.

**Proof.** Write every total variable as operating-point value plus increment: $v_k = V_k + v_k'$, $i_k = I_k + i_k'$ for every element $k$ (we use a prime for the increment here to avoid confusion with element names).

*KVL and KCL.* Each KVL equation is a sum of branch voltages around a loop with signs $\pm 1$, equal to zero; each KCL equation is a signed sum of branch currents at a node, equal to zero. Substituting gives, for a loop, $\sum \pm (V_k + v_k') = 0$. The operating-point values satisfy the same equation on their own, $\sum \pm V_k = 0$, because the operating point is a valid solution of the circuit. Subtracting leaves $\sum \pm v_k' = 0$. So the increments satisfy exactly the same KVL equations, and in the same way the same KCL equations. This is the lecture's "key trick": the bias values cancel because they already satisfy the circuit's equations.

*Element laws.* A linear resistor has $V_k + v_k' = R(I_k + i_k')$ and $V_k = R I_k$, so $v_k' = R i_k'$: the resistor is its own incremental model. A DC voltage source holds $v_k = V_k$ always, so $v_k' = 0$ whatever the current: an increment-free voltage is a short circuit. A DC current source holds $i_k = I_k$, so $i_k' = 0$: an open circuit. A signal source supplies its own increment. A nonlinear resistor has, by (4.7), $i_k' \approx f_k'(V_k)\, v_k'$, a linear resistor of value $r_k = 1/f_k'(V_k)$, with an error of second order in the increments.

So the increments satisfy, to first order, the KVL and KCL equations of the original topology together with linear element laws. Those are precisely the equations of the circuit described in the theorem. ∎

The theorem takes for granted that this linear circuit has a unique solution, as ordinary resistive circuits with positive resistances do. A small-signal circuit containing negative or infinite incremental resistances can be degenerate, and then the first-order analysis needs extra care; the circuits in this chapter are all well behaved.

Two consequences deserve emphasis. First, the small-signal circuit is linear, so *every* tool of Chapter 2 applies to it: superposition, Thévenin, Norton, dividers. Second, the small-signal circuit depends on the operating point through the values $r_k$, so the order of work is forced: **find the operating point first**, then build the small-signal circuit. The Lecture 11 slides list the procedure in three steps, adding that superposition and the other linear tools may then be used on the linearised circuit. We adopt it now:

1. Find the operating point, using the large-signal (total, nonlinear) model with sources at their DC values.
2. Find the small-signal model of each element at that operating point.
3. Replace each element by its small-signal model and analyse the resulting linear circuit.

<!-- visual:f4-5 -->

The figure above shows the three steps for the template. On the left, the large-signal circuit: a DC source $V$ and a signal source $v_s$ in series, a resistor $R$, and the nonlinear device. In the middle, the DC circuit that gives the operating point. On the right, the small-signal circuit: $V$ has become a short, $R$ is still $R$, the device has become $r_d$, and only $v_s$ drives the circuit. The small-signal circuit is a voltage divider, so

$$
v_d = v_s\,\frac{r_d}{R + r_d}. \qquad (4.9)
$$

In the music demonstration there is no series resistor ($R = 0$), so $v_d = v_s$, and the small-signal current is $i_d = v_s / r_d = I_D b\, v_s$, exactly (4.8).

> **Worked example 4.5: small signals on the square-law template**
>
> Return to Worked example 4.2 ($V = 5$ V, $R = 1\ \text{k}\Omega$, $K = 2\ \text{mA/V}^2$, $V_T = 1$ V) and add a small signal $v_s$ in series with the 5 V source. Find $v_d / v_s$.
>
> *Step 1, operating point.* From Worked example 4.2: $V_D = 2.5616$ V, $I_D = 2.4384$ mA, $u = V_D - V_T = 1.5616$ V.
>
> *Step 2, small-signal model.* $g_d = K u = 2 \times 1.5616 = 3.1231$ mS, so $r_d = 0.32019\ \text{k}\Omega = 320.2\ \Omega$. (Check by the other formula: $\sqrt{2 K I_D} = \sqrt{2 \times 2 \times 2.4384} = \sqrt{9.7538} = 3.1231$ mS. ✓)
>
> *Step 3, small-signal circuit.* A divider: $\dfrac{v_d}{v_s} = \dfrac{r_d}{R + r_d} = \dfrac{0.32019}{1.32019} = 0.24254$.
>
> *Check against the exact nonlinear circuit.* Raise the source from 5 V to 5.01 V ($v_s = 10$ mV) and solve the quadratic again: the device voltage becomes 2.563977 V, an increase of 2.4239 mV. The ratio is $0.24239$, within 0.06 percent of the small-signal prediction.
>
> The device absorbs only a quarter of the signal, though at DC it holds more than half the supply voltage. Its small-signal resistance (320 ohms) is much smaller than $R$, while its static resistance ($1.05\ \text{k}\Omega$) is comparable to $R$.

## 4.8 Bias plus signal: superposition, and when it fails

### An approximate superposition

The incremental method has a familiar look. The total response is computed as the sum of two parts, each found from its own circuit:

$$
v_D(t) \approx \underbrace{V_D}_{\text{DC circuit, nonlinear}} + \underbrace{v_d(t)}_{\text{small-signal circuit, linear}} .
$$

This resembles superposition, in which a response to two sources is the sum of the responses to each alone. It is not quite that, and the difference is instructive. In true superposition each partial response is found with the other source *set to zero*. Here the signal response is *not* the response of the nonlinear circuit to $v_s$ alone, with $V$ turned off. For the square-law template with $V = 0$, a 10 mV signal would leave the device below threshold and produce no current at all. The signal response depends on the DC source through the operating point; the DC source "sets the slope" that the signal sees.

What the incremental method gives is therefore this: **bias response (exact, nonlinear) plus signal response (linear, computed in the small-signal circuit built at that bias)**. It is accurate to first order in the signal size. The second-order error is what we neglected in the Taylor expansion.

A numerical check shows both its accuracy and its limits. In Worked example 4.5 take a larger signal, $v_s = \pm 0.2$ V. The incremental prediction is $v_d = \pm 0.24254 \times 0.2 = \pm 48.51$ mV. The exact device voltages, from the quadratic with $V = 5.2$ V and $V = 4.8$ V, are 2.60950 V and 2.51246 V, that is, changes of $+47.95$ mV and $-49.09$ mV. The prediction is within about 1.2 percent of each exact change, and the exact response is already slightly lopsided: the positive swing is smaller than the negative one. That lopsidedness is distortion beginning to appear, and it grows with the signal.

### The cost of bending: a second harmonic (beyond the course)

The first neglected Taylor term tells us what distortion looks like. Take the Expo Dweeb driven directly, $v_D = V_D + A\sin\omega t$. Exactly,

$$
i_D = I_D\, e^{b A \sin \omega t} = I_D\left(1 + bA\sin\omega t + \tfrac12 b^2A^2 \sin^2\omega t + \cdots\right).
$$

Use the identity $\sin^2\theta = \tfrac12(1 - \cos 2\theta)$ on the third term:

$$
i_D \approx I_D + I_D\, bA \sin\omega t + \tfrac14 I_D b^2 A^2 - \tfrac14 I_D b^2 A^2 \cos 2\omega t .
$$

Besides the linear term, the bending of the curve produces two new things: a small shift of the average current, $\tfrac14 I_D b^2A^2$, and a component at *twice* the signal frequency, a **second harmonic**, of amplitude $\tfrac14 I_D b^2A^2$. The ratio of the second harmonic to the wanted signal is

$$
\frac{\tfrac14 I_D b^2 A^2}{I_D b A} = \frac{bA}{4}.
$$

A musical note played through the device acquires an octave above it, and its loudness relative to the note grows in proportion to the amplitude. With $b = 40\ \text{V}^{-1}$, keeping the second harmonic below 1 percent requires $A \le 4 \times 0.01/40 = 1$ mV. This is a quantitative version of "shrink".

### Validity conditions, collected

The incremental method is valid when all of the following hold. Each is an assumption, and each can fail in practice.

- The device law is smooth at the operating point: the signal must not swing across a corner such as $V_T$, a knee or a breakdown voltage.
- The signal is small compared with the curve's own voltage scale, $|v_d| \ll |2 f'(V_D)/f''(V_D)|$; for the exponential, $|v_d| \ll 2/b$, and for the square law, $|v_d| \ll 2(V_D - V_T)$.
- The device stays in one region of operation for the whole swing (for the MOSFET of Section 4.10, saturation throughout).
- The devices are memoryless (pure resistors). Real devices have capacitance, and at high signal frequencies that changes the small-signal model; the course adds capacitors to small-signal circuits later.
- The operating point is the one the circuit is really in. If a circuit has several operating points (Exercise 4), each has its own small-signal circuit.
## 4.9 Application: steadying a noisy supply

Incremental analysis is not only about passing signals through faithfully; it is equally good at *rejecting* unwanted ones. A power supply often carries a small unwanted ripple or noise on top of its DC value. Problem 2 of the Fall 2006 Quiz 1 and Problem 4.1 of Homework 4 both study how a nonlinear element connected across the load can suppress that noise. The idea is simple once the small-signal circuit is drawn: the noise reaches the load through a divider, and an element with a *small incremental resistance* but the *right DC voltage* makes the bottom of that divider very small.

> **Worked example 4.6: a linear versus a nonlinear biasing element**
>
> A supply with DC value $V_S = 9$ V and small noise $v_s$ has internal resistance $R_S = 200\ \Omega$. It feeds a load $R_L = 2\ \text{k}\Omega$. A biasing element is connected in parallel with the load and is to be chosen so that the DC load voltage is $V_L = 6$ V. Compare a linear resistor with a square-law element $i_B = (20\ \text{mA})\big((v_B - V_X)/1\ \text{V}\big)^2$ for $v_B \ge V_X$ (zero below), whose turn-on voltage $V_X$ we may choose. (This element is a diode-connected MOSFET with $K = 40\ \text{mA/V}^2$ and $V_T = V_X$.)
>
> *DC currents, the same for both designs.* The load voltage is 6 V, so $R_S$ carries $(9 - 6)/200 = 15$ mA and $R_L$ carries $6/2000 = 3$ mA. By KCL the biasing element must carry $15 - 3 = 12$ mA at 6 V.
>
> *Design 1, linear resistor.* $R_B = 6\ \text{V}/12\ \text{mA} = 500\ \Omega$. Small-signal circuit: $v_s$ drives $R_S$ into $R_B \parallel R_L = \dfrac{500 \times 2000}{2500} = 400\ \Omega$. So $\dfrac{v_l}{v_s} = \dfrac{400}{200 + 400} = \dfrac23 = 0.667$. Two-thirds of the noise reaches the load.
>
> *Design 2, square-law element.* We need $20\,(6 - V_X)^2 = 12$ (in mA, with voltages in volts), so $(6 - V_X)^2 = 0.6$, $6 - V_X = 0.7746$ V and $V_X = 5.2254$ V. Its incremental conductance at the operating point is $g_B = 2 \times 20 \times 0.7746 = 30.98$ mS, so $r_B = 32.27\ \Omega$. Small-signal circuit: $r_B \parallel R_L = \dfrac{32.27 \times 2000}{2032.27} = 31.76\ \Omega$, and $\dfrac{v_l}{v_s} = \dfrac{31.76}{200 + 31.76} = 0.137$.
>
> *Check by the exact nonlinear circuit.* Raising $V_S$ from 9 V to 9.1 V and solving KCL numerically raises $V_L$ by 13.6 mV, a ratio of 0.136, against the small-signal 0.137.
>
> Both designs give the same DC voltage, but the nonlinear one passes about a fifth as much noise. The reason is visible on the characteristic: the square-law element carries its 12 mA on a steep part of its curve, where a small change in voltage demands a large change in current. The linear resistor carrying the same 12 mA at the same voltage has a slope of only $1/500$ S.

The Zener diode of Homework 4 takes this further. In reverse breakdown its curve is nearly vertical (the homework models the slope as 1 A/V, an incremental resistance of $1\ \Omega$), so it holds the load voltage almost exactly at its breakdown voltage and passes almost none of the noise, as long as the load does not draw so much current that the Zener leaves breakdown. Exercise 14 works out the numbers.

*Beyond the course:* the same principle is used in shunt voltage references inside chips, and in the bias networks of radio receivers. Conversely, radio engineers *exploit* the second-order term of Section 4.8 on purpose: a deliberately nonlinear device driven by two frequencies produces their sum and difference, which is how a mixer shifts a radio signal to a new frequency.

## 4.10 The MOS inverter as a nonlinear network

### Nonlinear, yet linear for each switch setting

Lecture 6 begins with a review that places digital circuits in this chapter's picture. An inverter's transfer curve, output voltage against input voltage, is decidedly nonlinear: high for low inputs, low for high inputs, with a sharp transition. Yet for any *fixed* set of inputs, the S and SR models of Chapter 3 turn every MOSFET into a short, an open or a resistor, and each such circuit is linear. That is why Chapter 3 could analyse gates with dividers. Nonlinearity enters only through the switching.

The square-law model shows what happens *between* the two switch states. The MOSFET with its gate held at a fixed voltage $v_{GS}$ is a two-terminal nonlinear resistor between drain and source, with a curve that rises like a resistor for small $v_{DS}$ and flattens to the constant current $\tfrac{K}{2}(v_{GS} - V_T)^2$ once $v_{DS} \ge v_{GS} - V_T$. The inverter, a resistor $R_L$ from the supply $V_S$ to the drain with the source grounded, is then exactly the template of Section 4.2: a source $V_S$ in series with $R_L$ facing that nonlinear resistor. Its load line runs from $(0, V_S/R_L)$ to $(V_S, 0)$, and each input voltage selects a different device curve. Chapter 5 develops this picture fully for amplifiers; here we only use it to identify the operating regions and the static power.

### Three regions

As $v_{IN} = v_{GS}$ increases from zero, the intersection with the load line passes through three regions.

- **Cutoff,** $v_{IN} < V_T$. The MOSFET is off; no current flows; $v_{OUT} = V_S$. Static power is zero.
- **Saturation,** $v_{IN} \ge V_T$ and $v_{OUT} \ge v_{IN} - V_T$. The MOSFET current is $\tfrac{K}{2}(v_{IN} - V_T)^2$, so KVL around the output loop gives $v_{OUT} = V_S - \tfrac{K}{2}(v_{IN} - V_T)^2 R_L$. This is the analytical method again, with a square law.
- **Triode,** $v_{OUT} < v_{IN} - V_T$. The MOSFET behaves resistively; Chapter 3's SR model, a resistance $R_{ON}$, is the course's approximation here.

The boundary between saturation and triode is where the two conditions meet, $v_{OUT} = v_{IN} - V_T$.

> **Worked example 4.7: regions and static power of an inverter**
>
> $V_S = 5$ V, $R_L = 10\ \text{k}\Omega$, $K = 0.2\ \text{mA/V}^2$, $V_T = 1$ V. In the triode region use the SR model with $R_{ON} = 1\ \text{k}\Omega$.
>
> *Input 2 V.* Assume saturation: $i_{DS} = 0.1 \times (2 - 1)^2 = 0.1$ mA, $v_{OUT} = 5 - 0.1 \times 10 = 4$ V. Check: $v_{OUT} = 4 \ge v_{IN} - V_T = 1$. ✓ The supply delivers $V_S\, i_{DS} = 5 \times 0.1 = 0.5$ mW, dissipated in $R_L$ ($0.1^2 \times 10 = 0.1$ mW) and the MOSFET ($4 \times 0.1 = 0.4$ mW).
>
> *Where saturation ends.* Set $v_{OUT} = v_{IN} - V_T = u$ in the saturation formula: $u = 5 - \tfrac{0.2 \times 10}{2}u^2 = 5 - u^2$, so $u^2 + u - 5 = 0$ and $u = \tfrac{-1 + \sqrt{21}}{2} = 1.7913$ V. Saturation holds for $1 \le v_{IN} \le 2.7913$ V; at the boundary $v_{OUT} = 1.7913$ V.
>
> *Input 5 V (a logic 1).* Saturation would predict $v_{OUT} = 5 - 0.1 \times 16 \times 10 = -11$ V, which is impossible and fails the check. The MOSFET is in triode. With the SR model, $v_{OUT} = 5 \times \tfrac{1}{11} = 0.4545$ V and the static power is $V_S^2/(R_L + R_{ON}) = 25/11 = 2.273$ mW, as in Chapter 3.
>
> So an inverter dissipates nothing with its input low, its largest static power with its input high, and an intermediate amount while the input passes through the transition region. Static power is the price of the pull-up resistor: whenever the output is pulled low, current flows from $V_S$ to ground.

Notice two things. First, the failed saturation check at 5 V is the same lesson as the rejected root in Worked example 4.2: an element law with pieces must be checked against the region it assumes. Second, inside the saturation region the transfer curve is a smooth parabola, so it can be linearised. Its slope there is $dv_{OUT}/dv_{IN} = -K R_L (v_{IN} - V_T)$; at $v_{IN} = 2$ V it is $-2$, so a small input wiggle appears at the output twice as large and inverted. That is amplification, and it is where Chapter 5 begins.

## 4.11 Exercises

1. **(Concept)** For each element law, say whether the element is linear, and whether it is passive ($vi \ge 0$ at every point of its curve): (a) $i = 3v$; (b) $i = 3v + 1$; (c) $i = v\,|v|$; (d) $v = 2i^3$; (e) the Expo Dweeb $i = a e^{bv}$ with $a, b > 0$.
2. **(Computation)** A 12 V source drives $R_1 = 3\ \text{k}\Omega$ into a node $n$; $R_2 = 6\ \text{k}\Omega$ runs from $n$ to ground; $R_3 = 1\ \text{k}\Omega$ runs from $n$ to the top of a two-terminal MOSFET whose other end is grounded, with $K = 2\ \text{mA/V}^2$ and $V_T = 2$ V. Find the Thévenin equivalent seen by the device, then its operating point $(V_D, I_D)$.
3. **(Computation)** In the template, $V = 2$ V, $R = 1\ \Omega$, and an Expo Dweeb with $a = 0.5$ A, $b = 1\ \text{V}^{-1}$. Write the equation for $v_D$, show there is exactly one solution, and find it with Newton's method from $v_0 = 0.5$ to four decimal places. Check with the Lambert W formula.
4. **(Proof)** (a) Prove Theorem 4.1 again in the case where $f$ is differentiable, using the mean value theorem instead of the intermediate value theorem for uniqueness. (b) Show that monotonicity cannot be dropped: for the device $i = v^3 - 6v^2 + 10v$ (amperes, volts) on $v \ge 0$, show that it is passive there, find where its slope is negative, and find all operating points when $V = 6$ V and $R = 1\ \Omega$.
5. **(Computation)** A device conducts nothing for $v < 1$ V and $i = (2\ \text{mA/V})(v - 1\ \text{V})$ above. Find the operating point by the piecewise-linear method for (a) $V = 5$ V, $R = 1\ \text{k}\Omega$; (b) $V = 2$ V, $R = 1\ \text{k}\Omega$; (c) $V = 0.5$ V, $R = 1\ \text{k}\Omega$; (d) $V = 5$ V, $R = 2\ \text{k}\Omega$. Describe how the load line moved between (a) and (b), and between (a) and (d).
6. **(Concept)** (a) A current source $I$ in parallel with a resistor $R$ drives a nonlinear device. What are the intercepts and the slope of the load line? (b) Explain with the load line why, in the template with an increasing device, raising $V$ can never lower the device current. (c) What does the load line look like when $R = 0$, and what does that say about the analytical method in that case?
7. **(Computation)** (a) A two-terminal MOSFET with $K = 1\ \text{mA/V}^2$ and $V_T = 1$ V carries $I_D = 2$ mA. Find $V_D$, its incremental resistance and its static resistance $V_D/I_D$. (b) An Expo Dweeb with $b = 40\ \text{V}^{-1}$ carries 0.5 mA. Find its incremental resistance.
8. **(Computation)** (Adapted from Spring 2007 Quiz 1.) Analysis of a circuit yields $v_Q = 2(v_S - 1)^2$ for $v_S \ge 1$ V (volts) and $v_Q = 0$ otherwise. With $v_S = V_S + v_s$ and $V_S = 3.5$ V, find the small-signal ratio $v_q / v_s$. Compare with the exact change of $v_Q$ when $v_S$ rises from 3.5 V to 3.6 V.
9. **(Computation)** (Adapted from Homework 4.) A nonlinear element N with $i_A = (4\ \text{A})\big(1 - e^{-v_A/2\,\text{V}}\big)$ is driven by $v_I$ through $R = 1\ \Omega$. (a) Write the equation relating $v_A$ to $v_I$. (b) Solve for $v_A$ when $v_I = 6$ V, by an iteration that converges. (c) Find the exact change in $v_A$ for a 2 percent increase of $v_I$, and the ratio $\Delta v_A/\Delta v_I$. (d) Find the incremental resistance of N at the operating point. (e) Draw the incremental circuit. (f) Find $\Delta v_A/\Delta v_I$ from it and compare with (c).
10. **(Computation)** An Expo Dweeb with $b = 20\ \text{V}^{-1}$ is biased at $I_D = 10$ mA by a source connected directly across it, and a signal $v_d = (2\ \text{mV})\sin\omega t$ is added. Find the amplitude of $i_d$ predicted by incremental analysis, the exact positive and negative peak excursions of the current, and the second-harmonic ratio of Section 4.8.
11. **(Derivation)** Carry the Taylor expansion of $I_D e^{bA\sin\omega t}$ to third order. Using $\sin^3\theta = \tfrac34\sin\theta - \tfrac14\sin 3\theta$, find the amplitude of the third harmonic and the correction to the fundamental. For $b = 40\ \text{V}^{-1}$, what amplitude $A$ keeps the second harmonic below 1 percent of the fundamental, and what is then the third-harmonic ratio?
12. **(Proof)** For the square-law device biased at $V_D > V_T$, show that for every $v_d$ with $V_D + v_d \ge V_T$, the exact incremental current is $i_d = g_d v_d + \tfrac{K}{2}v_d^2$ with $g_d = K(V_D - V_T)$, so the linearisation error is exactly $\tfrac{K}{2}v_d^2$. For the operating point of Worked example 4.2 and $v_d = 0.1$ V, compute the linear term, the error and the relative error, and compare with the estimate $v_d / (2(V_D - V_T))$.
13. **(Computation)** In the circuit of Exercise 2, a small signal $v_s$ is added in series with the 12 V source. Draw the small-signal circuit and find $v_d/v_s$, where $v_d$ is the small-signal device voltage.
14. **(Application)** (Adapted from Homework 4.) A source with DC value 12 V, noise $v_i = 100$ mV and internal resistance $R_{IN} = 500\ \Omega$ feeds a load $R_L$. (a) Without a Zener, find the DC output $V_O$ and output noise $v_o$ for $R_L = 1\ \text{k}\Omega$ and $R_L = 2\ \text{k}\Omega$. (b) A Zener diode is placed across the load, modelled in breakdown as $v_O = 5\ \text{V} + (1\ \Omega)\, i_Z$ (with $i_Z \ge 0$ the current it conducts in breakdown) and as an open circuit for $0 < v_O < 5$ V. Repeat (a). (c) What is the smallest $R_L$ for which the Zener stays in breakdown?
15. **(Application)** You must send music over a light beam with an Expo Dweeb light source, $a = 1$ mA and $b = 2\ \text{V}^{-1}$, driven directly by $V_I + v_i$ with no series resistor. The relative error of the linear approximation, estimated by $b|v_i|/2$, must not exceed 5 percent, and the signal current amplitude must be 1 mA. Find the largest allowed signal amplitude, the bias current required, and the DC voltage $V_I$.
16. **(Computation)** An inverter has $V_S = 5$ V, $R_L = 10\ \text{k}\Omega$, $K = 0.4\ \text{mA/V}^2$, $V_T = 1$ V, and $R_{ON} = 1\ \text{k}\Omega$ for the SR model in triode. (a) Find the range of $v_{IN}$ over which the MOSFET is in saturation. (b) For $v_{IN} = 1.5$ V find $i_{DS}$, $v_{OUT}$, the static power and the slope $dv_{OUT}/dv_{IN}$. (c) Find the static power for $v_{IN} = 5$ V.
17. **(Proof and computation)** (a) Two nonlinear resistors with smooth laws are connected in series. Show that, at a common operating current, the incremental resistance of the combination is the sum of the two incremental resistances. (b) Show that for two in parallel at a common operating voltage the incremental conductances add. (c) Apply (b) to two identical Expo Dweebs with $b = 40\ \text{V}^{-1}$ sharing a total of 2 mA, and check the result by treating the pair as one device. (d) Apply (a) to one such Expo Dweeb at 1 mA in series with a 100 $\Omega$ resistor.
### Solutions

> **Solution 4.1**
>
> (a) $i = 3v$ is a straight line through the origin: linear (a $\tfrac13\ \Omega$ resistor). $vi = 3v^2 \ge 0$: passive.
>
> (b) $i = 3v + 1$ fails homogeneity: at $v = 1$, $i = 4$, but at $v = 2$, $i = 7 \ne 8$. Not linear as an element law (it is a resistor in parallel with a 1 A source). Not passive: at $v = -0.2$, $i = 0.4$ and $vi = -0.08 < 0$.
>
> (c) $i = v|v|$: at $v = 1$, $i = 1$; at $v = 2$, $i = 4 \ne 2$. Not linear. $vi = v^2|v| \ge 0$: passive.
>
> (d) $v = 2i^3$: doubling $i$ multiplies $v$ by 8, not 2, so not linear. $vi = 2i^4 \ge 0$: passive.
>
> (e) The Expo Dweeb fails homogeneity (at $v = 0$ the current is $a \ne 0$, whereas a linear law gives $f(0) = f(0 \cdot v) = 0 \cdot f(v) = 0$). Not passive: for every $v < 0$ the current is positive, so $vi < 0$, as the lecture remarks.

> **Solution 4.2**
>
> *Thévenin.* Remove the device. No current flows in $R_3$, so the port voltage equals the node voltage: $v_{TH} = 12 \cdot \tfrac{6}{3 + 6} = 8$ V. With the source shorted, $R_1 \parallel R_2 = \tfrac{3 \cdot 6}{9} = 2\ \text{k}\Omega$, in series with $R_3$: $R_{TH} = 3\ \text{k}\Omega$.
>
> *Region.* If the device were off, $v = 8$ V $> V_T$, a contradiction; so it is on.
>
> *Quadratic.* With $u = v - 2$: $\tfrac{8 - v}{3} = \tfrac{K}{2}u^2 = u^2$, and $8 - v = 6 - u$, so $6 - u = 3u^2$, that is $3u^2 + u - 6 = 0$. Then $u = \tfrac{-1 + \sqrt{1 + 72}}{6} = \tfrac{-1 + \sqrt{73}}{6} = \tfrac{-1 + 8.5440}{6} = 1.2573$ V (the negative root, $-1.59$ V, is below threshold and rejected).
>
> *Answer.* $V_D = 3.2573$ V, $I_D = (8 - 3.2573)/3 = 1.5809$ mA. Check: $u^2 = 1.5809$. ✓ Formula (4.4) gives the same: $KR = 6\ \text{V}^{-1}$, $V_{ov} = 6$ V, $u = (-1 + \sqrt{73})/6$.

> **Solution 4.3**
>
> KCL: $\tfrac{v_D - 2}{1} + 0.5e^{v_D} = 0$, i.e. $h(v) = v + 0.5e^{v} - 2 = 0$. Since $h'(v) = 1 + 0.5e^{v} > 0$, $h$ is strictly increasing, with $h \to \mp\infty$ as $v \to \mp\infty$: exactly one root (Theorem 4.1).
>
> Newton, $v_{k+1} = v_k - h(v_k)/h'(v_k)$:
>
> $v_0 = 0.5$: $h = 0.5 + 0.82436 - 2 = -0.67564$, $h' = 1.82436$, $v_1 = 0.5 + 0.37034 = 0.87034$.
>
> $v_1$: $h = 0.064208$, $h' = 2.19386$, $v_2 = 0.87034 - 0.029267 = 0.84108$.
>
> $v_2$: $h = 0.000506$, $h' = 2.15943$, $v_3 = 0.84108 - 0.000234 = 0.84084$.
>
> One more step changes nothing at four decimals: $v_D = 0.8408$ V, $i_D = 2 - 0.8408 = 1.1592$ A. Check: $0.5e^{0.8408} = 0.5 \times 2.3183 = 1.1592$ A. ✓
>
> Lambert W: $v_D = 2 - W(0.5\,e^{2}) = 2 - W(3.6945) = 2 - 1.1592 = 0.8408$ V. ✓

> **Solution 4.4**
>
> (a) Let $h(v) = (v - V)/R + f(v)$ with $f' \ge 0$. Then $h'(v) = 1/R + f'(v) \ge 1/R > 0$. If $h$ had two zeros $v_1 < v_2$, the mean value theorem would give a point $\xi$ between them with $h'(\xi) = \tfrac{h(v_2) - h(v_1)}{v_2 - v_1} = 0$, contradicting $h' > 0$. So there is at most one zero. Existence: by the mean value theorem again, $h(v) - h(0) = h'(\eta) v$ for some $\eta$ between 0 and $v$, so $h(v) \ge h(0) + v/R$ for $v > 0$ and $h(v) \le h(0) + v/R$ for $v < 0$; hence $h$ takes both signs and, being continuous, has a zero.
>
> (b) Passivity: $f(v) = v(v^2 - 6v + 10)$ and $v^2 - 6v + 10 = (v - 3)^2 + 1 > 0$, so $f(v) \ge 0$ for $v \ge 0$ and $vi \ge 0$. Slope: $f'(v) = 3v^2 - 12v + 10$, zero at $v = 2 \pm \sqrt{2/3}$, i.e. $1.1835$ and $2.8165$ V; the slope is negative between them. Operating points: KCL $f(v) = (6 - v)/1$ gives $v^3 - 6v^2 + 11v - 6 = 0$, which factors as $(v - 1)(v - 2)(v - 3) = 0$. Three operating points: $(1\ \text{V}, 5\ \text{A})$, $(2\ \text{V}, 4\ \text{A})$, $(3\ \text{V}, 3\ \text{A})$. Check: $f(1) = 1 - 6 + 10 = 5$, $f(2) = 8 - 24 + 20 = 4$, $f(3) = 27 - 54 + 30 = 3$. ✓ The middle one lies on the negative-slope part.

> **Solution 4.5**
>
> (a) Assume conducting: $\tfrac{5 - v}{1} = 2(v - 1)$, so $5 - v = 2v - 2$, $v = \tfrac73 = 2.3333$ V, $i = 2.6667$ mA. Check $v \ge 1$. ✓
>
> (b) $2 - v = 2v - 2$, $v = \tfrac43 = 1.3333$ V, $i = 0.6667$ mA. Check $v \ge 1$. ✓
>
> (c) Conducting would give $0.5 - v = 2v - 2$, $v = 0.8333 < 1$: fails. Off: $i = 0$, $v = V = 0.5$ V, which is below the knee. ✓ The load line meets the voltage axis to the left of the knee.
>
> (d) $\tfrac{5 - v}{2} = 2(v - 1)$, so $5 - v = 4v - 4$, $v = 1.8$ V, $i = 1.6$ mA. ✓
>
> From (a) to (b) the line kept its slope $-1$ mA/V and shifted parallel, down and to the left; the operating point slid down the device's sloped segment. From (a) to (d) the line pivoted about $(5\ \text{V}, 0)$ to the flatter slope $-\tfrac12$ mA/V; the current intercept fell from 5 mA to 2.5 mA.

> **Solution 4.6**
>
> (a) By Norton–Thévenin equivalence (Chapter 2), $I$ in parallel with $R$ is $V = IR$ in series with $R$. The load line $i = I - v/R$ has current intercept $I$ (the short-circuit current), voltage intercept $IR$ and slope $-1/R$.
>
> (b) Raising $V$ moves the line $i = (V - v)/R$ parallel to itself, upward. Suppose the old intersection was $(v_1, i_1)$ and the new one $(v_2, i_2)$ with $i_2 < i_1$. Since the device is nondecreasing, $i_2 < i_1$ forces $v_2 < v_1$ (if $v_2 \ge v_1$ then $f(v_2) \ge f(v_1)$). But on the new line, $i_2 = (V_{\text{new}} - v_2)/R > (V_{\text{old}} - v_1)/R = i_1$, a contradiction. So $i_2 \ge i_1$.
>
> (c) With $R = 0$ the line is vertical at $v = V$: the device voltage is fixed by the source, and the current is simply $f(V)$. The analytical method then needs no equation solving, which is the situation of the music demonstration, where $v_D = v_I$.

> **Solution 4.7**
>
> (a) $I_D = \tfrac{K}{2}(V_D - V_T)^2$ gives $(V_D - 1)^2 = 2 \times 2/1 = 4$, $V_D - V_T = 2$ V, $V_D = 3$ V. Incremental conductance $g_d = K(V_D - V_T) = 2$ mS, or $\sqrt{2 K I_D} = \sqrt{4} = 2$ mS; so $r_d = 500\ \Omega$. Static resistance $V_D/I_D = 3/2 = 1.5\ \text{k}\Omega$, three times larger.
>
> (b) $r_d = 1/(b I_D) = 1/(40 \times 0.0005) = 50\ \Omega$.

> **Solution 4.8**
>
> $\dfrac{dv_Q}{dv_S} = 4(v_S - 1)$, so at $V_S = 3.5$ V, $\dfrac{v_q}{v_s} = 4 \times 2.5 = 10$. Exact: $v_Q(3.6) - v_Q(3.5) = 2(2.6^2 - 2.5^2) = 2(6.76 - 6.25) = 1.02$ V for a 0.1 V change, a ratio of 10.2. The 2 percent discrepancy is the neglected term: the second derivative is 4, so the error is $\tfrac12 \times 4 \times 0.1^2 = 0.02$ V, exactly the difference.

> **Solution 4.9**
>
> (a) KCL at the top of N: $\dfrac{v_I - v_A}{R} = (4\ \text{A})\big(1 - e^{-v_A/2}\big)$, i.e. $v_A = v_I - 4\big(1 - e^{-v_A/2}\big)$ with $R = 1\ \Omega$.
>
> (b) Use the form above as an iteration, $x_{k+1} = 6 - 4(1 - e^{-x_k/2})$. From $x_0 = 3$: 2.8925, 2.9418, 2.9189, 2.9295, 2.9246, 2.9268, 2.9258, 2.9263, ... converging to $V_A = 2.9261$ V. Then $I_A = 6 - 2.9261 = 3.0739$ A. Check: $4(1 - e^{-1.46306}) = 4(1 - 0.23153) = 3.0739$. ✓ Why this form converges: the iteration map $\varphi(x) = 6 - 4(1 - e^{-x/2})$ has slope $|\varphi'| = 2e^{-x/2} = 0.463 < 1$ at the root, so each step shrinks the error by about that factor. The alternative obtained by taking logarithms, $x_{k+1} = -2\ln\!\big(1 - (6 - x_k)/4\big)$, is the inverse map, with slope $1/0.463 = 2.16 > 1$ at the root; for these numbers it diverges. Which rearrangement converges depends on the numbers, so always check the slope at the root.
>
> (c) For $v_I = 6.12$ V the same iteration gives $v_A = 3.00866$ V, so $\Delta v_A = 0.08255$ V and $\Delta v_A/\Delta v_I = 0.08255/0.12 = 0.6879$.
>
> (d) $\dfrac{di_A}{dv_A} = 4 \times \tfrac12 e^{-v_A/2} = 2e^{-V_A/2} = 2 \times 0.23153 = 0.46306$ S, so $r_N = 2.1596\ \Omega$.
>
> (e) The DC source becomes a short; $v_i$ drives $R = 1\ \Omega$ in series with $r_N = 2.1596\ \Omega$, and $v_a$ is the voltage across $r_N$.
>
> (f) $\dfrac{v_a}{v_i} = \dfrac{2.1596}{1 + 2.1596} = 0.6835$, within 0.7 percent of the exact 0.6879. The difference is second order: a 2 percent change of a 6 V input is 0.12 V, not infinitesimal.

> **Solution 4.10**
>
> Incremental: $i_d = I_D b\, v_d$, amplitude $10\ \text{mA} \times 20 \times 0.002 = 0.4$ mA. Exact: $\Delta i_D = I_D(e^{b v_d} - 1)$; at the positive peak $10(e^{0.04} - 1) = 0.4081$ mA, at the negative peak $10(1 - e^{-0.04}) = 0.3921$ mA below the bias. Second-harmonic ratio $bA/4 = 20 \times 0.002/4 = 0.01$, i.e. 1 percent.

> **Solution 4.11**
>
> With $x = bA\sin\theta$, $\theta = \omega t$: $e^{x} = 1 + x + \tfrac12 x^2 + \tfrac16 x^3 + \cdots$. The cubic term is $\tfrac16 (bA)^3 \sin^3\theta = \tfrac16 (bA)^3\big(\tfrac34\sin\theta - \tfrac14\sin 3\theta\big) = \tfrac18 (bA)^3 \sin\theta - \tfrac1{24}(bA)^3\sin 3\theta$.
>
> So, multiplying by $I_D$: the fundamental becomes $I_D\big(bA + \tfrac18 (bA)^3\big)\sin\omega t$ (a small increase), and a third harmonic of amplitude $\tfrac1{24} I_D (bA)^3$ appears. Its ratio to the fundamental is about $(bA)^2/24$.
>
> For the second harmonic below 1 percent, $bA/4 \le 0.01$, so $A \le 0.04/40 = 1$ mV. Then $bA = 0.04$ and the third-harmonic ratio is $0.04^2/24 = 6.7 \times 10^{-5}$, far smaller: each extra order of the expansion brings another factor of $bA$.

> **Solution 4.12**
>
> For $V_D + v_d \ge V_T$, $i_D = \tfrac{K}{2}(V_D - V_T + v_d)^2 = \tfrac{K}{2}(V_D - V_T)^2 + K(V_D - V_T)v_d + \tfrac{K}{2}v_d^2$. The first term is $I_D$, so $i_d = i_D - I_D = g_d v_d + \tfrac{K}{2}v_d^2$ exactly, with $g_d = K(V_D - V_T)$. The Taylor series stops at the square because the third derivative of a quadratic is zero.
>
> Numbers: $K = 2\ \text{mA/V}^2$, $V_D - V_T = 1.5616$ V, $v_d = 0.1$ V. Linear term $g_d v_d = 3.1231 \times 0.1 = 0.31231$ mA. Error $\tfrac{K}{2}v_d^2 = 1 \times 0.01 = 0.01$ mA. Relative error $0.01/0.31231 = 3.20$ percent. The estimate $v_d/(2(V_D - V_T)) = 0.1/3.1231 = 3.20$ percent agrees exactly, because for a quadratic the estimate is not an approximation.

> **Solution 4.13**
>
> Operating point from Solution 4.2: $u = 1.2573$ V, so $g_d = K u = 2.5147$ mS, $r_d = 0.39767\ \text{k}\Omega$.
>
> Small-signal circuit: the 12 V source becomes $v_s$ alone; $R_1$, $R_2$, $R_3$ stay; the device becomes $r_d$. Its Thévenin equivalent seen by $r_d$ is $v_{th} = \tfrac23 v_s$ (the same divider) with $R_{TH} = 3\ \text{k}\Omega$. So $\dfrac{v_d}{v_s} = \dfrac23 \cdot \dfrac{r_d}{R_{TH} + r_d} = \dfrac23 \cdot \dfrac{0.39767}{3.39767} = \dfrac23 \times 0.11704 = 0.07803$.
>
> A numerical check with a 30 mV change of the 12 V source (a 20 mV change of $v_{TH}$) gives an exact ratio of 0.07796.

> **Solution 4.14**
>
> (a) A divider: $V_O = 12 \cdot \tfrac{R_L}{500 + R_L}$, $v_o = 100\ \text{mV} \cdot \tfrac{R_L}{500 + R_L}$. For $R_L = 1\ \text{k}\Omega$: $V_O = 8$ V, $v_o = 66.7$ mV. For $2\ \text{k}\Omega$: $V_O = 9.6$ V, $v_o = 80$ mV. Both depend strongly on the load.
>
> (b) Assume breakdown. KCL at the output: $\tfrac{12 - v}{500} = \tfrac{v}{R_L} + \tfrac{v - 5}{1}$. For $R_L = 1000$: multiply by 1000, $24 - 2v = v + 1000v - 5000$, so $v = 5024/1003 = 5.00897$ V, and $i_Z = 8.97$ mA $\ge 0$. ✓ For $R_L = 2000$: $48 - 4v = v + 2000v - 10000$, $v = 10048/2005 = 5.01147$ V. ✓ Small-signal: the Zener is $1\ \Omega$; $1 \parallel R_L \approx 0.999\ \Omega$, so $v_o = 100 \times \tfrac{0.999}{500.999} = 0.1994$ mV for the 1 kΩ load and, in the same way, 0.1995 mV for the 2 kΩ load. The DC output barely moves with the load and the noise is reduced by a factor of more than 300.
>
> (c) At the edge of breakdown $i_Z = 0$ and $v_O = 5$ V, so the divider alone must give 5 V: $12 \tfrac{R_L}{500 + R_L} = 5$, so $7R_L = 2500$ and $R_L = 357\ \Omega$. Any smaller load pulls the output below 5 V and the Zener stops regulating.

> **Solution 4.15**
>
> Accuracy: $b|v_i|/2 \le 0.05$ gives $|v_i| \le 0.1/b = 0.05$ V, so the largest amplitude is 50 mV. Gain: $i_d = I_D b\, v_i$, so a 1 mA current amplitude with $v_i = 50$ mV needs $I_D b = 1/0.05 = 20$ mA/V, i.e. $I_D = 10$ mA. Bias voltage: $a e^{bV_I} = 10$ mA gives $V_I = \tfrac{1}{b}\ln(10) = 1.1513$ V. (Any larger bias current would allow a smaller signal for the same current amplitude, which is even more linear.)

> **Solution 4.16**
>
> Here $\tfrac{K R_L}{2} = \tfrac{0.4 \times 10}{2} = 2\ \text{V}^{-1}$.
>
> (a) Saturation needs $v_{IN} \ge 1$ V and $v_{OUT} \ge v_{IN} - V_T$. At the boundary, with $u = v_{IN} - V_T$: $u = 5 - 2u^2$, so $2u^2 + u - 5 = 0$ and $u = \tfrac{-1 + \sqrt{41}}{4} = 1.3508$ V. Saturation for $1 \le v_{IN} \le 2.3508$ V.
>
> (b) $u = 0.5$: $i_{DS} = 0.2 \times 0.25 = 0.05$ mA, $v_{OUT} = 5 - 0.05 \times 10 = 4.5$ V (check $4.5 \ge 0.5$ ✓). Static power $5 \times 0.05 = 0.25$ mW. Slope $dv_{OUT}/dv_{IN} = -K R_L u = -0.4 \times 10 \times 0.5 = -2$.
>
> (c) At 5 V the MOSFET is in triode (5 V is beyond 2.3508 V). SR model: $P = 25/(10 + 1) = 2.273$ mW, with $v_{OUT} = 0.4545$ V.

> **Solution 4.17**
>
> (a) In series the current is common: $v = g_1(i) + g_2(i)$, writing each law as voltage in terms of current. Differentiate at $I$: $\tfrac{dv}{di} = g_1'(I) + g_2'(I)$, i.e. $r = r_1 + r_2$. (If a law is given as $i = f_k(v)$ with $f_k' > 0$, then $g_k' = 1/f_k'$ by the inverse function rule, the same $r_k$.)
>
> (b) In parallel the voltage is common: $i = f_1(v) + f_2(v)$, so $\tfrac{di}{dv} = f_1'(V) + f_2'(V)$: $g = g_1 + g_2$.
>
> (c) Each carries 1 mA, so each has $g_k = 40 \times 1 = 40$ mS; together $80$ mS, $r = 12.5\ \Omega$. As one device the pair is $i = 2a e^{bv}$, again an Expo Dweeb, with $r = 1/(b \times 2\ \text{mA}) = 1/0.08 = 12.5\ \Omega$. ✓
>
> (d) $r = 1/(40 \times 0.001) + 100 = 25 + 100 = 125\ \Omega$.

## 4.12 Summary

Nonlinear circuits live in the same lumped world as linear ones. KVL, KCL and the node method apply unchanged; what is lost is superposition and the Thévenin and Norton theorems for the whole network. They can still be used on any linear part, which is why a circuit with one nonlinear element reduces to the template: a Thévenin source $V$ and resistor $R$ facing the device.

The template can be solved analytically, by writing KCL with the device law substituted and solving the resulting (usually transcendental) equation by trial and error, bisection, Newton's method or, for square laws, the quadratic formula, always checking that a root lies in the region its formula assumed. It can be solved graphically, as the intersection of the device curve with the load line, whose intercepts are $V/R$ and $V$ and whose slope is $-1/R$. For a nondecreasing device the solution is unique.

A nonlinear device distorts large signals. The incremental method avoids this by bumping the signal onto a DC operating point and shrinking it until the curve is nearly straight over its swing. Taylor's theorem then shows that the small-signal response is linear, with the slope of the curve at the operating point as the constant of proportionality. A nonlinear resistor therefore looks, to small signals, like a linear resistor $r_d = 1/f'(V_D)$. Replacing every element by its small-signal model gives a linear small-signal circuit, to which all the methods of Chapter 2 apply.

- Template: $\dfrac{v_D - V}{R} + f(v_D) = 0$; operating point = intersection of $i_D = f(v_D)$ with the load line $i_D = (V - v_D)/R$.
- Expo Dweeb $i_D = a e^{b v_D}$: $i_d = I_D b\, v_d$, $r_d = 1/(b I_D)$.
- Square law $i = \tfrac{K}{2}(v - V_T)^2$ for $v \ge V_T$: $g_d = K(V_D - V_T) = \sqrt{2 K I_D}$.
- Notation: total $v_D = V_D + v_d$ (operating point plus small signal).
- Procedure: (1) operating point from the large-signal circuit; (2) small-signal models (DC voltage source → short, DC current source → open, resistor → itself, nonlinear resistor → $r_d$); (3) solve the linear small-signal circuit.
- Validity: smooth curve at the bias, $|v_d| \ll |2f'/f''|$, one region of operation throughout, memoryless devices.
- Incremental resistance $1/f'(V_D)$ is not the static resistance $V_D/I_D$.

## Sources

- Anant Agarwal and Jeffrey Lang, *6.002 Circuits and Electronics*, Spring 2007, MIT OpenCourseWare, [course page](https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/). License: Creative Commons BY-NC-SA.
- Lecture 6 transcript and slides, "Nonlinear Analysis": the lumped-circuit "playground" review, digital circuits as linear for fixed switch settings, the Expo Dweeb and its non-passivity, the Thévenin-source-plus-device template, the analytical and graphical methods, the load line, the lecture's numerical example, and the music-over-a-light-beam motivation with the graphical distortion construction.
- Lecture 7 transcript and slides, "Incremental Analysis": "boost and shrink", the notation for total, operating-point and small-signal variables, the three-step incremental method, the Taylor-expansion derivation, the graphical interpretation (points A and B), the Expo Dweeb small-signal result and its incremental resistance, and the first small-signal circuit.
- Demo 4, "Nonlinear Device" (demonstration notes): the light-emitting device and phototransistor demonstration of distortion and small-signal linearisation.
- Lecture 9a transcript (preview): the MOSFET square law in saturation and its region conditions, used here for the two-terminal square-law device.
- Lecture 11 transcript and the small-signal circuit slides (preview): the informal proof that small-signal variables satisfy KVL and KCL, and the three-step small-signal circuit procedure.
- Homework 4 (Spring 2007): Problem 4.1 (noisy source and Zener diode; Exercise 14 is adapted from it) and Problem 4.2 (nonlinear element with incremental model; Exercise 9 is adapted from it).
- Quiz 1, Spring 2007: Problem 14 (Thévenin equivalent around a nonlinear device), Problem 15 (biasing a device at an operating point) and Problem 17 (incremental ratio of a square-law relation; Exercise 8 is adapted from it).
- Quiz 1, Spring 2004: Problem 4 (load line on a graphically given characteristic, and the small-signal response to a sinusoidal perturbation).
- Quiz 1, Fall 2006: Problem 2 (linear versus nonlinear biasing component for a noisy supply; Worked example 4.6 follows its idea with original numbers).
- Final exam, Fall 2000: Problem 2 (operating point and small-signal circuit for a square-law device) and Problem 3 (exponential device characteristic), consulted for example types.
- Chapters 2 and 3 of this book for the Thévenin theorem, the S and SR MOSFET models and static power.
- Supplementary (beyond the course): the exponential diode law, the Lambert W closed form, harmonic distortion estimates and the mixer remark are standard results of analysis and electronics, added by the author and marked as such in the text.
