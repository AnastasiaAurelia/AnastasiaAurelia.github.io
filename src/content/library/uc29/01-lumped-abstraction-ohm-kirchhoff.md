## 1.1 A battery, a bulb, and a question

Connect a battery to a light bulb with two wires. How much current flows through the bulb?

A physicist trained on Maxwell's equations could answer this question in principle. She would write down the four field equations, describe the geometry of the filament, the wires and the battery chemistry, specify the materials, and solve for the electric and magnetic fields everywhere in space. From the fields she could integrate the current density over a cross-section of the filament. The computation is possible and it is hopeless in practice: a toaster, a phone or a power plant contains millions of such parts.

The course 6.002 at MIT (Circuits and Electronics, Spring 2007, lectures by Anant Agarwal) takes a different route, and this chapter follows its first lecture. The lecturer defines engineering, quoting a colleague, as "the purposeful use of science", and describes the course as the gainful employment of Maxwell's equations. The idea is to give up some generality on purpose. We agree to look only at objects that behave simply, and in exchange the whole electromagnetic field problem collapses into school algebra. After the collapse, the bulb is a single number $R$ and the answer is $I = V/R$.

That collapse is the most important simplification in the course, so we will not simply accept it. This chapter does five things:

- It explains what an abstraction is and why engineers stack them (Section 1.2).
- It shows precisely what we promise when we replace a bulb by a number, the *lumped matter discipline*, and how that promise turns Maxwell's equations into two algebraic laws (Sections 1.3, 1.7 and 1.8).
- It defines the vocabulary of circuits: terminals, branch voltage, branch current, the reference-direction convention and power (Section 1.4).
- It introduces the first elements, the resistor with Ohm's law and the ideal sources, through their current–voltage curves (Sections 1.5 and 1.6).
- It shows that Ohm's law together with Kirchhoff's voltage and current laws determines every voltage and current in a resistive network, proves that energy is conserved, and derives the shortcuts of series, parallel and divider formulas (Sections 1.9 to 1.11).

Section 1.12 closes with the practical side: where the abstraction fails, how a bench instrument measures what the model describes, and the safety rules that go with the bench.

## 1.2 Abstraction: what engineers do instead of solving nature

The lecture begins with a picture of how knowledge is organised. At the bottom is *nature*: what we find when we put probes on objects. If we apply various voltages to an object and record the current through it, we obtain a table of numbers. A table of measurements is faithful, but it is useless as a design tool. Nobody can build a radio by consulting tables.

So the first layer of abstraction is a *law*: a short statement that reproduces the whole table. Suppose the measurements are

| voltage $V$ (volts) | 3 | 6 | 9 | 12 |
|---|---|---|---|---|
| current $I$ (amperes) | 0.1 | 0.2 | 0.3 | 0.4 |

Every column has the same ratio $V/I = 30\,\Omega$. The single statement $V = RI$ with $R = 30\,\Omega$ replaces any number of such tables. This is Ohm's law, and the lecturer's point is that a law of physics is nothing more than a very economical abstraction of observations. (The numbers in this small table are our own; the course's slide has a table of the same shape.)

The next layers sit on top of this one. In the order of the lecture they are:

- The *lumped circuit abstraction*: objects are replaced by resistors, voltage sources, capacitors and so on, and behave according to Kirchhoff's laws. This is this chapter and the next several.
- The *amplifier abstraction*, built from lumped elements.
- The *digital abstraction*, in which amplifiers become inverters and gates, followed by combinational logic, clocked logic, and the *instruction set* abstraction (the lecture's example is x86).
- Beyond 6.002: language abstractions, operating systems, and the products people buy. On the analog side the amplifier becomes the operational amplifier, then oscillators, filters and power supplies.

<!-- visual:f1-1 -->

Figure 1.1 shows the stack. Read it from the bottom. Each layer hides the layer below it: someone writing in a programming language does not think about electrons, and someone using an amplifier does not think about Maxwell's equations. The lecturer's remark about a car makes the same point: the final abstraction of a driving game is a pedal, a brake and a steering wheel.

Two things to notice. First, every abstraction is a *contract*. The layer above promises to use the layer below only in the ways its description allows, and the layer below promises that, inside those limits, the simple description is true. Second, because the contract has terms, an abstraction can be *broken* by use outside its terms. The lecture later demonstrates this with a resistor that is driven until it burns (Section 1.12). The first contract we meet in detail is the lumped matter discipline.

## 1.3 The lumped matter discipline

### The point-mass analogy

Before touching electricity, recall a simplification you already use. A force $F$ acts on an object, and we ask for its acceleration. Nobody solves a differential equation for the shape of the object. We ask for the mass $M$ and write $a = F/M$. We have ignored the colour, the shape, the temperature and the hardness. The only property we kept is the one our question needs. Physics calls this the *point-mass* simplification.

The lecture proposes exactly the same move for the bulb. All we want is the current through it. We ignore whether the filament is coiled or straight, hot or cold, bright or dim, and replace the whole bulb by a *discrete object* called a resistor with a single number $R$ attached, in the way the point mass carries the single number $M$. The battery is replaced by an object that maintains a voltage $V$. Then $I = V/R$.

> **Where the analogy breaks.** A point mass is a good model of a planet when you are not interested in its rotation, but the model says nothing about whether the planet is a point. In the same way, "a resistor" says nothing about what a bulb is; it only reproduces the relation between the bulb's voltage and current. Everything else the bulb does (light, heat, sound) is not predicted, and Section 1.12 shows the abstraction failing in a very visible way.

The replacement was a cheat, as the lecturer admits. For the bulb to be described by a single $R$, we must be able to talk about *the* current in the bulb and *the* voltage across it. If somebody hands you an arbitrary object, neither is obviously defined. The lumped matter discipline is the set of conditions under which they are.

### What Maxwell would force us to do

Take the filament of the bulb as a black box with a surface $S_A$ where the current enters and a surface $S_B$ where it leaves. In full generality the current through a surface $S$ is the flux of the current density $\mathbf{J}$ (current per unit area, in $\text{A/m}^2$) through it:

$$
I_S = \int_S \mathbf{J}\cdot d\mathbf{S} .
$$

Here $d\mathbf{S}$ is a small piece of the surface, drawn as a vector perpendicular to the surface, and the dot product picks out the part of $\mathbf{J}$ crossing the surface. In general $\mathbf{J}$ varies from point to point, so the current through $S_A$ and the current through $S_B$ need not be equal. If charge accumulates inside the filament, the current entering exceeds the current leaving. Conservation of charge says

$$
I_A - I_B = \frac{dq}{dt},
$$

where $q$ is the net charge inside the box. In the general case you must therefore keep track of $\mathbf{J}$ on both surfaces and of $dq/dt$ inside. That is "reality", in the lecturer's word, and it is as complicated as it sounds.

The voltage has a similar problem. A voltage between two points $A$ and $B$ is the line integral of the electric field $\mathbf{E}$ along a path:

$$
v_{AB} = \int_A^B \mathbf{E}\cdot d\mathbf{l} .
$$

The symbol $d\mathbf{l}$ is a small step along the path and $\mathbf{E}\cdot d\mathbf{l}$ is the field component along the step. This is the work per unit charge done by the field as a test charge moves from $A$ to $B$. By Faraday's law, the integral of $\mathbf{E}$ around a closed loop equals $-d\Phi_B/dt$, where $\Phi_B$ is the magnetic flux through the loop. So if the flux through the region between $A$ and $B$ is changing, two different paths from $A$ to $B$ give different values of $v_{AB}$, and "the voltage between $A$ and $B$" has no unique meaning.

### The two promises

The engineer's way out is a deliberate restriction: *deal only with elements for which the troublesome terms vanish*. The lecture states the restriction in two parts, which together form the **lumped matter discipline** (LMD):

> **Key idea: the lumped matter discipline**
>
> 1. The rate of change of magnetic flux is zero outside the elements: $\partial\Phi_B/\partial t = 0$.
> 2. The net charge inside every element (a box drawn around the whole element) does not change: $\partial q/\partial t = 0$.
>
> The lumped circuit abstraction applies to elements that follow the discipline.

The notation $\partial/\partial t$ is a partial derivative with respect to time, taken with the other variables (the position in space) held fixed. The lecture is clear that this is an *agreement*, not a law of nature: it is not true of every object, and the engineer limits the world of objects to which the abstraction is applied. Maxwell's equations do not forbid objects that break it, and later chapters meet some whose parts store charge. The point is that for objects that obey the discipline, a short list of consequences follows.

- **A unique current per element.** With $\partial q/\partial t = 0$ for the box around the element, conservation of charge gives $I_A = I_B$. We can speak of *the* current $i$ through the element, and its value is the same at both ends.
- **A unique voltage per pair of terminals.** With $\partial\Phi_B/\partial t = 0$ outside the elements, the integral $\int \mathbf{E}\cdot d\mathbf{l}$ between two terminals does not depend on the path taken outside the elements. We can speak of *the* voltage $v$ across the element.
- **Kirchhoff's two laws**, derived in Sections 1.7 and 1.8, which hold for any collection of such elements joined by wires.

A capacitor makes the first point worth a moment. Its two plates carry charges $+Q$ and $-Q$, and a sub-part of it (one plate) has charge building up. Yet a box drawn around the *whole capacitor* has zero net charge, and that is what the discipline demands. The lecture makes this remark: if you choose just a piece of an element there may be charge buildup, but with a box around the entire element the net charge change is taken to be zero.

### How big can a lump be?

The course's first lecture states the two conditions above. Near the end of the term (Lecture 25) the lecturer recalls the discipline as having a *third* tenet, one the course "did not dwell upon" but which is in the course notes: the signals considered are much slower than the speed of light. The course gives no numerical test. The following quantification, and the $\lambda/10$ rule of thumb, are our own (beyond the course): a common engineering way to make the third tenet precise is as follows. A change at one end of a circuit of size $L$ reaches the other end after a delay of about $L/c$, where $c \approx 3\times 10^{8}\,\text{m/s}$ is the speed of light. If the signal's period is much longer than this delay, the fields everywhere in the circuit have time to settle, and the lumped picture works. For a signal of frequency $f$ the wavelength is $\lambda = c/f$, and the usual rule of thumb is $L \lesssim \lambda/10$. The factor 10 is a convention, not a theorem.

> **Worked example 1.1: is the board lumped?**
>
> A mains wiring run of $L = 1\,\text{km}$ carrying $f = 50\,\text{Hz}$: $\lambda = (3\times 10^8)/50 = 6\times 10^{6}\,\text{m}$, which is 6000 km. The ratio $L/\lambda = 1/6000$, so the lumped picture is excellent.
>
> A circuit-board trace of $L = 0.30\,\text{m}$ carrying $f = 1\,\text{GHz}$: $\lambda = (3\times 10^{8})/(10^{9}) = 0.30\,\text{m}$. Now $L/\lambda = 1$, so the trace is a full wavelength long, the rule of thumb is badly violated, and a lumped model is not appropriate.
>
> For the same trace the largest frequency satisfying $L = \lambda/10$ is $f = c/(10L) = (3\times 10^8)/(10\cdot 0.30) = 10^{8}\,\text{Hz}$, that is $100\,\text{MHz}$.

For the circuits in 6.002, with centimetre-scale parts and signals up to the megahertz range, the condition is comfortably met. This is why an engineer can usually forget about it, and also why it must be remembered when the frequency goes up.

## 1.4 Terminals, voltage, current and the associated reference convention

### Elements and terminals

A **lumped element** is an object, drawn as a box or a symbol, that touches the rest of the circuit only at its **terminals**. A two-terminal element such as a resistor has terminals $a$ and $b$. The lecture also calls such a device a *one-port*, because the same current that enters one terminal leaves the other. We treat three-terminal devices later. A **wire** is a lumped element whose voltage is zero for any current, so every point joined by wires has the same potential. A **node** is a point where two or more elements meet (with the connecting wires included), and a **branch** is one element considered together with its voltage and current. A **loop** is a closed path that goes through branches and nodes and returns to its start without visiting a node twice.

### Reference polarities and directions

By itself, "the voltage across a resistor is 5 V" is incomplete: is the top end 5 V above the bottom end, or below it? And "the current is 2 mA" does not say in which direction. We settle both by drawing a *reference polarity* for the voltage (a plus sign at one terminal) and a *reference direction* for the current (an arrow), and by agreeing that the numerical value is then positive when reality agrees with the drawing and negative when it does not.

The convention used throughout the course, called by the lecturer the *associated variables* convention, links the two choices:

> **Key idea: the associated reference convention**
>
> For an element, label the voltage $v$ with the plus sign at one terminal, and label the current $i$ as flowing *into the element through the plus terminal*. With this labelling the product $p = vi$ is the power *absorbed* by the element.

<!-- visual:f1-2 -->

In Figure 1.2 the element on the left uses the convention. The element on the right shows what happens if reality is the opposite of the arrow: the number $i$ simply comes out negative. The lecture's own example is exactly this: if one ampere flows the other way through the element, the computed $i$ is $-1\,\text{A}$.

### Power

Voltage is energy per unit charge and current is charge per unit time, so the product $vi$ has the dimension of energy per unit time, which is power. In SI units one volt times one ampere is one watt, $1\,\text{V}\cdot 1\,\text{A} = 1\,\text{W}$, and one watt delivers one joule per second. With the associated convention:

$$
p = v\,i \qquad \begin{cases} p > 0 & \text{the element absorbs energy (it consumes or stores)},\\ p < 0 & \text{the element delivers energy to the rest of the circuit}.\end{cases}
$$

> **Worked example 1.2: reading signs**
>
> An element has $v = 3\,\text{V}$ with the plus sign at its top terminal. A meter shows that $2\,\text{mA}$ is flowing *out of* the top terminal (so *into* the bottom terminal).
>
> The associated convention wants the current arrow to enter the plus terminal. The measured current runs the opposite way, so $i = -2\,\text{mA}$. The power is $p = vi = (3\,\text{V})(-2\times 10^{-3}\,\text{A}) = -6\times 10^{-3}\,\text{W} = -6\,\text{mW}$.
>
> The negative sign means the element *delivers* 6 mW. That is what a battery does, and indeed current leaving the plus terminal is exactly what a battery that is supplying a circuit looks like. For a resistor the same arithmetic never gives a negative result, as we see next.

## 1.5 The i–v characteristic and Ohm's law

### Describing an element by one curve

If an element is lumped, then everything the rest of the circuit can learn about it is contained in the relation between its terminal voltage and current. The lecture therefore *characterises* each element by its **i–v characteristic**: apply a voltage, measure the current, and plot one against the other. The demonstration uses a small fixture in which a function generator sweeps a voltage up and down through the element while an oscilloscope in X–Y mode draws the current on the vertical axis and the voltage on the horizontal axis (the demonstration handout notes this assignment explicitly). An oscilloscope measures voltages only, so the current is obtained by measuring the voltage across a known sense resistor (1 kΩ in the demonstration) and dividing by its resistance.

### The resistor

The simplest characteristic is a straight line through the origin. An element with this characteristic is a **resistor**, and the statement is **Ohm's law**:

$$
v = R\,i \qquad\text{or equivalently}\qquad i = G\,v, \qquad G = \frac{1}{R}.
$$

Here $R$ is the **resistance**, measured in ohms ($\Omega$, one ohm being one volt per ampere), and $G$ is the **conductance**, measured in siemens (S), also called mho in the lecture notes. On the i–v plot with $v$ horizontal and $i$ vertical, the slope of the line is $G = 1/R$. A variable resistor changes its slope when you turn the knob; a fixed resistor has one slope.

The resistor is a *linear* element. If you double the voltage, the current doubles, and the response to a sum of voltages is the sum of the responses. This property is why a whole class of later techniques works.

With the associated convention, the power in a resistor is

$$
p = v\,i = R\,i^2 = \frac{v^2}{R} = G\,v^2 .
$$

For $R > 0$ this is never negative: a resistor can only absorb power, and the energy appears as heat.

> **Worked example 1.3: a bulb as a resistor**
>
> A bulb is measured at four voltages, with the following results: $V = 2, 4, 6, 8\,\text{V}$ and $I = 0.050, 0.100, 0.150, 0.200\,\text{A}$. (These numbers are ours, chosen so the arithmetic is transparent.)
>
> The ratios $V/I$ are $2/0.05 = 40\,\Omega$, $4/0.10 = 40\,\Omega$, $6/0.15 = 40\,\Omega$ and $8/0.20 = 40\,\Omega$. They agree, so within these measurements the bulb behaves as a resistor with $R = 40\,\Omega$ and $G = 1/40 = 0.025\,\text{S}$.
>
> Connect it to an ideal $12\,\text{V}$ battery. Then $I = V/R = 12/40 = 0.3\,\text{A}$ and the bulb absorbs $p = VI = 12 \times 0.3 = 3.6\,\text{W}$. Check with the other formulas: $I^2R = 0.09\times 40 = 3.6\,\text{W}$ and $V^2/R = 144/40 = 3.6\,\text{W}$.

### A gallery of other elements

A resistor is only one of many lumped elements, and the lecture shows several by their curves, each with a different story.

- **Fixed and variable resistor:** a straight line through the origin of slope $1/R$.
- **Diode:** the current is almost zero when the voltage is below roughly $0.6\,\text{V}$ and then rises steeply. The lecture quotes "around 0.6 volts, or thereabouts".
- **Zener diode:** as for a diode in the forward direction, but also conducts when the voltage is negative beyond a threshold. This device is met properly later in the course.
- **Thermistor:** a resistor whose resistance depends on temperature. The lecture changes the slope of its line by blowing warm air from a hairdryer on it.
- **Photoresistor:** nearly an open circuit in the dark, and a resistor of some finite value when light shines on it.
- **Battery:** a vertical line at $v = 1.5\,\text{V}$ for an AA cell, so the voltage is fixed regardless of the current (Section 1.6).
- **Bulb:** a resistor-like line, as the example above.

<!-- visual:f1-3 -->

Figure 1.3 puts a few of these curves side by side. Look first at which curves are straight lines through the origin (they are resistors) and which are not. A curve that is not a line has no single "resistance": the ratio $v/i$ depends on where you are on the curve. Such elements are not linear, and the course treats them through special techniques that come later.

The next interactive lets you move along the characteristic of a resistor yourself and see what the abstraction predicts and where a practical component would exceed its limit.

<!-- visual:i1-1 -->

## 1.6 Ideal sources, and why a real battery is not one

### The ideal voltage source

Not every element in a circuit responds to what the circuit does to it. A battery or a laboratory power supply is there to *impose* something. The **ideal independent voltage source** is the element whose terminal voltage is a fixed number $V_s$ for every current:

$$
v = V_s \quad\text{for every } i .
$$

Its i–v characteristic, with $v$ horizontal and $i$ vertical, is a *vertical line* at $v = V_s$: this is the straight vertical line the lecture shows for a good battery, "a fixed voltage, V, and no matter what the current going through is". The current is not decided by the source at all. It is decided by what is connected to it. Connect a resistor $R$ and the current is $V_s/R$; connect nothing (an *open circuit*) and the current is zero; connect a wire (a *short circuit*) and the current would be infinite, which tells us that the ideal model has been asked something it cannot answer.

The symbol is a circle with a plus and a minus sign inside, and the source provides *power* whenever its current leaves the plus terminal, which is $p < 0$ in the associated convention of Section 1.4. A source can also *absorb* power: charging a battery means pushing current into its plus terminal.

### The ideal current source

Dually, the **ideal independent current source** forces a fixed current $I_s$ regardless of the voltage across it:

$$
i = I_s \quad\text{for every } v .
$$

Its characteristic is a *horizontal line* at $i = I_s$, and the voltage across it is determined by whatever is attached. With a resistor $R$ attached, $v = I_s R$. An open circuit would require an infinite voltage, which the ideal model cannot answer, so this is the dual of the short-circuit problem above. The symbol is a circle with an arrow inside.

The word "independent" means the value $V_s$ or $I_s$ is a given constant and does not depend on anything else in the circuit. Sources whose values depend on a voltage or current elsewhere come later in the course.

### Sources that do not make sense together

Because each ideal source fixes one quantity absolutely, some connections contradict Kirchhoff's laws, which we meet next.

- Two ideal voltage sources of different values connected in parallel would demand $v = 5\,\text{V}$ and $v = 3\,\text{V}$ across the same pair of nodes. No such circuit exists in the model.
- Two ideal current sources of different values connected in series would require the same current to be both $2\,\text{mA}$ and $3\,\text{mA}$.

A real circuit that looks like such a connection always has some resistance that the ideal model left out. The lecture's rules for combining sources are the consistent ones: voltage sources *in series* behave like one source whose value is the sum of the voltages, and current sources *in parallel* behave like one source whose value is the sum of the currents.

### The real battery: a dud has a slope

The lecture shows two batteries on the instrument: a good one with a vertical line, and a "dud" whose line is tilted. The slope of the tilted line is a resistance, and, as the lecturer notes, this is how a garage tests a car battery. A simple model for the battery that reproduces such a line is an ideal source $V_s$ in series with a resistor $r$ (the *internal resistance*):

$$
v = V_s - r\,i ,
$$

where $v$ is the voltage at the battery's outside terminals and $i$ is the current it supplies. The line crosses $i = 0$ at $v = V_s$ (the open-circuit voltage) and crosses $v = 0$ at $i = V_s/r$ (the short-circuit current). A good battery has small $r$, so its line is nearly vertical; a dud has large $r$.

> **Worked example 1.4: a fresh and a worn cell**
>
> Model a $1.5\,\text{V}$ cell with $r = 0.2\,\Omega$ (fresh) and with $r = 4.8\,\Omega$ (worn). These resistances are illustrative values chosen for the example. Connect a $4.8\,\Omega$ load.
>
> Fresh: the load and $r$ are in series, so $i = V_s/(r + R_L) = 1.5/(0.2 + 4.8) = 0.30\,\text{A}$ and the terminal voltage is $v = R_L i = 4.8\times 0.30 = 1.44\,\text{V}$, which is close to the open-circuit $1.5\,\text{V}$.
>
> Worn: $i = 1.5/(4.8 + 4.8) = 0.15625\,\text{A}$ and $v = 4.8\times 0.15625 = 0.75\,\text{V}$, half the open-circuit voltage.
>
> The terminal voltage collapsing under load while the open-circuit reading stays at $1.5\,\text{V}$ is why a voltmeter on an unloaded dud battery can fool you, and why the garage applies a load.

This model joins two elements, a source and a resistor, in series. That is an instance of a general principle we return to in Section 1.11: a larger object can behave as a lumped element whose characteristic we can compute from smaller ones.

## 1.7 Kirchhoff's voltage law

### The problem

Once the elements are replaced by symbols and joined by wires, we have a **circuit**: a collection of lumped elements and the nodes where they meet. The question the lecture asks is the following. Take the circuit of Figure 1.4, a voltage source $V$ with five resistors, and ask: *under the lumped matter discipline, what can we say about the voltages around a loop?*

<!-- visual:f1-4 -->

### Derivation from Maxwell's equation

Faraday's law of induction, one of Maxwell's equations, says that around any closed path

$$
\oint \mathbf{E}\cdot d\mathbf{l} = -\frac{d\Phi_B}{dt} .
$$

The circle on the integral sign means that the path closes up on itself. Now apply the first promise of the discipline: outside the elements, $\partial\Phi_B/\partial t = 0$. Choose a loop that passes through elements and along wires. The flux through such a loop is the flux "outside the elements" the discipline talks about, so the right-hand side is zero. (Strictly, the stretch of path "through" an element runs from one terminal to the other outside the element's box, which is where Section 1.3 said the integral is path-independent; the surface bounded by the loop then lies outside the elements.) In the lecture's example, take the loop $c \to a \to b \to c$ and cut the integral into three pieces, one per element crossed:

$$
\int_{c}^{a}\mathbf{E}\cdot d\mathbf{l} + \int_{a}^{b}\mathbf{E}\cdot d\mathbf{l} + \int_{b}^{c}\mathbf{E}\cdot d\mathbf{l} = 0 .
$$

Each integral is exactly a voltage in the sense of Section 1.3 (the integral of the field from one terminal to the other of an element). Writing $v_{ca}$ for the voltage from $c$ to $a$, and so on:

$$
v_{ca} + v_{ab} + v_{bc} = 0 .
$$

The lecture calls this **Kirchhoff's voltage law (KVL)**, and states it in words: the sum of the voltages around any loop is zero. The compact form is

$$
\sum_{\text{loop}} v_k = 0 ,
$$

where each $v_k$ is the voltage of one element, taken with a sign that reflects whether our walk around the loop goes through the element from its plus terminal to its minus terminal (count $+v_k$) or the other way (count $-v_k$).

> **Key idea: what KVL means physically**
>
> If voltages are *potential differences*, that is, $v_{AB} = e_A - e_B$ for numbers $e$ attached to the nodes (we call them *node voltages* or potentials), then going around a closed loop the potentials telescope: $(e_c - e_a) + (e_a - e_b) + (e_b - e_c) = 0$. KVL says that node potentials exist. The discipline $\partial\Phi_B/\partial t = 0$ is exactly what makes them exist: with no changing flux, the field is conservative.

### The walking rule

The mechanics of writing the equation are worth drilling, because a wrong sign is the most common error. The lecture gives a simple procedure: *walk around the loop; for each element, write the sign you meet first when you enter it.* Walking into the plus terminal gives $+v$, walking into the minus terminal gives $-v$. You may do the opposite consistently if you like. What matters is consistency; the answer is the same equation up to an overall factor of $-1$.

> **Worked example 1.5: one loop, three resistors**
>
> A source $V_0 = 12\,\text{V}$ drives three resistors $R_1 = 1\,\text{k}\Omega$, $R_2 = 2\,\text{k}\Omega$ and $R_3 = 3\,\text{k}\Omega$ in a single loop. The same current $i$ flows through all four elements, since there is only one path (this is made precise by KCL in the next section). Take the plus terminal of the source at the top and let the current circulate clockwise, out of the plus terminal. Each resistor is labelled by the associated convention, so its plus end is where current enters.
>
> Walk clockwise starting from the bottom of the source. We enter the source at its minus terminal, so it contributes $-V_0$. Then we enter each resistor at its plus end: $+v_1$, $+v_2$, $+v_3$. KVL gives $-V_0 + v_1 + v_2 + v_3 = 0$.
>
> Ohm's law gives $v_k = R_k i$, so $-12 + (1 + 2 + 3)\,\text{k}\Omega \cdot i = 0$ and $i = 12/6 = 2\,\text{mA}$. The voltages are $v_1 = 2\,\text{V}$, $v_2 = 4\,\text{V}$, $v_3 = 6\,\text{V}$. Check: $-12 + 2 + 4 + 6 = 0$.
>
> The power absorbed by the resistors is $2\cdot 2 + 4\cdot 2 + 6 \cdot 2 = 24\,\text{mW}$ (volts times milliamperes gives milliwatts). The source has $p = V_0 \cdot(-2\,\text{mA}) = -24\,\text{mW}$: it delivers $24\,\text{mW}$. Delivered and absorbed agree, a preview of Section 1.10.

### Limits of KVL

KVL needs the discipline. A loop that encloses a rapidly changing magnetic flux (for instance a winding on a transformer core) has a nonzero $\oint \mathbf{E}\cdot d\mathbf{l}$, and the sum of the element voltages is not zero. In a lumped model, such a loop is accounted for by including an element (an inductor) that represents the stored magnetic effect inside a box, so that outside the box the flux is still zero. We return to this when inductors arrive.

## 1.8 Kirchhoff's current law

### Derivation

The same programme works for current. Take a closed surface $S$ drawn around a node, small enough to enclose only the junction and short pieces of the wires that meet there. Conservation of charge, again one of Maxwell's equations, says that the net current *out of* a closed surface equals the rate at which the enclosed charge decreases:

$$
\oint_S \mathbf{J}\cdot d\mathbf{S} = -\frac{dq}{dt} .
$$

Apply the second promise of the discipline (a node with its short wire stubs is itself a lump of wire, so the promise covers it): the net charge in the box does not change, $\partial q/\partial t = 0$. The right side is zero. The left side is the sum of the currents in the wires crossing the surface, each counted positive when it leaves. In the lecture's picture three wires meet at node $a$, and the result is

$$
I_{ca} + I_{da} + I_{ba} = 0 ,
$$

where each current is counted as flowing *into* the node, as the lecture does. (The right-hand side is zero, so multiplying every term by $-1$ changes nothing: counting all currents out of the node gives the same law.) The **Kirchhoff's current law (KCL)** reads in words: the sum of the currents into a node is zero. Compactly,

$$
\sum_{\text{node}} i_k = 0 ,
$$

with all currents counted in the same sense, all into the node or all out of it. The lecture adds the physical gloss that it is simply conservation of charge: charge cannot pile up at a junction, so what flows in must flow out.

> **Worked example 1.6: a node with four wires**
>
> Four wires meet at a node. $5\,\text{mA}$ flows in through wire 1 and $3\,\text{mA}$ flows in through wire 2. Wire 3 carries $2\,\text{mA}$ *out*. How much flows out through wire 4?
>
> Count currents into the node. Wire 3 contributes $-2\,\text{mA}$ and wire 4 contributes an unknown $x$ flowing in, which is negative if it flows out. KCL: $5 + 3 - 2 + x = 0$, so $x = -6\,\text{mA}$: $6\,\text{mA}$ flows out through wire 4. Check by counting totals: in $= 8\,\text{mA}$, out $= 2 + 6 = 8\,\text{mA}$.

### KCL applies to any closed surface

Nothing in the derivation requires the surface to be small. Draw a closed surface around *any piece of a circuit*. The total current into the piece is zero, provided the piece obeys the discipline (the net charge inside does not change). Two consequences are useful.

- *A single wire connecting two otherwise separate parts of a circuit carries no current.* Surround one part with a surface. The only crossing is this wire, so its current must be zero. (Exercise 1.5 uses this.)
- *The current into one terminal of a two-terminal element equals the current out of the other.* This is the "unique $i$" of Section 1.3, now seen as a case of KCL.

## 1.9 Counting equations: a complete network solved

### Why Ohm's law and Kirchhoff's laws are enough

The lecture's central claim is that for lumped circuits these laws are all you need. Here is the counting argument, using the circuit of Figure 1.4 (a voltage source $V$ and five resistors, with nodes $a, b, c, d$). The lecture counts exactly this circuit: six elements, so six unknown voltages and six unknown currents, and twelve equations.

(In this section $b$ is the *number* of branches and $n$ the number of nodes; the letter $b$ also names a node of Figure 1.4, but the two are unrelated. We assume the circuit is connected, that is, one piece.)

**Unknowns.** A circuit with $b$ branches (elements) has $b$ voltages and $b$ currents, so $2b$ unknowns. Here $b = 6$ and there are $12$ unknowns.

**Device laws.** Each element contributes one equation relating its own voltage and current: $v_k = R_k i_k$ for a resistor, $v = V$ for the source. That gives $b = 6$ equations.

**KCL.** Write KCL at each node. A circuit with $n$ nodes has $n$ node equations, but they are not all independent, because every branch current enters exactly one node and leaves exactly one node. Adding all $n$ equations counts each current once with a plus sign and once with a minus sign, so the sum is $0 = 0$. So at most $n - 1$ are independent. Exactly $n - 1$ are, in a connected circuit. Suppose we multiply the equation of node $m$ by a number $c_m$ and add, and the branch currents all cancel. A branch from node $P$ to node $M$ appears only in the equations of $P$ and $M$, with opposite signs, so it contributes $(c_P - c_M)$ times its current, and cancellation needs $c_P = c_M$. Since the circuit is connected, this forces all $c_m$ to be equal, so the only combination that vanishes is the sum of all $n$ equations. Any $n - 1$ of the equations are therefore independent. In Figure 1.4, $n = 4$, giving $3$ independent equations.

**KVL.** The number of independent loop equations is $b - n + 1$. A reason: choose a set of $n - 1$ branches that connects all the nodes without forming a loop (a *spanning tree*). Every remaining branch, added to the tree, closes exactly one new loop, and these loops are independent because each contains a branch that no other contains. Here $6 - 4 + 1 = 3$ loops. The lecture writes four loop equations for this circuit, of which one is dependent on the others, leaving three.

**Total.** The equations number $b + (n - 1) + (b - n + 1) = 2b$, equal to the number of unknowns. In our case $6 + 3 + 3 = 12$, as the lecture states. Equal counts do not by themselves prove a unique solution. For resistive circuits the equations are linear, and a unique solution exists for a sensible circuit, one with no contradictory ideal sources (for example, no loop made only of ideal voltage sources whose voltages do not sum to zero, and no node or group of nodes joined to the rest only by ideal current sources that do not balance). We do not prove this here; Worked example 1.7 and the exercises exhibit the solutions directly.

### A complete solution

> **Worked example 1.7: the five-resistor bridge**
>
> Take $V = 12\,\text{V}$, $R_1 = 2\,\text{k}\Omega$, $R_2 = 3\,\text{k}\Omega$, $R_3 = 6\,\text{k}\Omega$, $R_4 = 4\,\text{k}\Omega$, $R_5 = 2\,\text{k}\Omega$. (Our numbers.) Use volts, kilohms and milliamperes, which are consistent: $\text{V}/\text{k}\Omega = \text{mA}$.
>
> The connections follow Figure 1.4: the source has its plus terminal at node $a$ and its minus terminal at node $c$; $R_1$ joins $a$ to $b$, $R_2$ joins $b$ to $c$, $R_3$ joins $b$ to $d$, $R_4$ joins $a$ to $d$, and $R_5$ joins $d$ to $c$. Let $i_k$ be the current in $R_k$ in the direction $a\to b$, $b\to c$, $b\to d$, $a\to d$, $d\to c$ respectively, with $v_k$ its voltage in the same direction (plus at the tail of the arrow), and let $i_s$ be the current leaving the source's plus terminal into the circuit.
>
> *KCL, three independent equations:*
>
> Node $a$: $i_s - i_1 - i_4 = 0$. Node $b$: $i_1 - i_2 - i_3 = 0$. Node $d$: $i_4 + i_3 - i_5 = 0$.
>
> (Check the fourth equation at node $c$ is redundant: adding the three above gives $i_s - i_2 - i_5 = 0$, which is KCL at $c$.)
>
> *KVL, three independent loops.* Walking $c \to a \to b \to c$ through the source's minus terminal first, then $R_1$ and $R_2$ at their plus ends: $-V + v_1 + v_2 = 0$. Walking $c \to a \to d \to c$: $-V + v_4 + v_5 = 0$. Walking $a \to b \to d \to a$: $+v_1 + v_3 - v_4 = 0$ (we enter $R_4$ at its minus end, hence the sign).
>
> *Device laws:* $v_k = R_k i_k$ for $k = 1,\dots,5$.
>
> The easiest way to solve is to let the unknowns be the two potentials $e_b$ and $e_d$ with $e_c = 0$ as the reference and $e_a = V = 12$. Then $v_1 = 12 - e_b$, $v_2 = e_b$, $v_3 = e_b - e_d$, $v_4 = 12 - e_d$, $v_5 = e_d$, and the KVL equations are automatically satisfied. Substituting the device laws, KCL at $b$ gives $\frac{12 - e_b}{2} = \frac{e_b}{3} + \frac{e_b - e_d}{6}$.
>
> Multiplying by 6: $36 - 3e_b = 2e_b + e_b - e_d$, so $6e_b - e_d = 36$. KCL at $d$ gives $\frac{12 - e_d}{4} + \frac{e_b - e_d}{6} = \frac{e_d}{2}$.
>
> Multiplying by 12: $36 - 3e_d + 2e_b - 2e_d = 6e_d$, so $2e_b - 11e_d = -36$. From the first, $e_d = 6e_b - 36$. Substituting: $2e_b - 66e_b + 396 = -36$, so $-64e_b = -432$ and $e_b = 6.75\,\text{V}$, then $e_d = 4.5\,\text{V}$.
>
> The currents follow from Ohm's law: $i_1 = (12 - 6.75)/2 = 2.625\,\text{mA}$, $i_2 = 6.75/3 = 2.25\,\text{mA}$, $i_3 = (6.75 - 4.5)/6 = 0.375\,\text{mA}$, $i_4 = (12 - 4.5)/4 = 1.875\,\text{mA}$, $i_5 = 4.5/2 = 2.25\,\text{mA}$, and $i_s = i_1 + i_4 = 4.5\,\text{mA}$.
>
> *Checks.* KCL at $b$: $2.625 = 2.25 + 0.375$. KCL at $d$: $1.875 + 0.375 = 2.25$. KVL around $a\to b\to d\to a$: $5.25 + 2.25 - 7.5 = 0$.

The method we used, unknown potentials, then KCL at each node with Ohm's law substituted, is the one the lecture's later course notes systematise, and Chapter 2 of this book develops it fully. Here the point is that nothing but the three ingredients was needed.

The interactive below lets you change the six numbers and watch all twelve quantities, and, more importantly, watch the Kirchhoff sums stay at zero.

<!-- visual:i1-2 -->

## 1.10 Power and the conservation of energy in a network

In Worked example 1.5 the power delivered by the source exactly matched the power absorbed by the resistors. This is not luck. The homework for this lecture asks the student to find the power of every element in two small networks and "show that energy is conserved in total over the network". Here is the general statement, with a proof that uses both of Kirchhoff's laws.

> **Theorem 1.1 (conservation of power)**
>
> Consider a lumped circuit in which every element is labelled with the associated reference convention, so that $p_k = v_k i_k$ is the power absorbed by element $k$. Then
>
> $\sum_{k=1}^{b} v_k i_k = 0$.
>
> Equivalently, the total power delivered by the elements with $p_k < 0$ equals the total power absorbed by the elements with $p_k > 0$.

**Proof.** Take the circuit connected. By KVL, node potentials exist: pick one node as reference and give it $e = 0$. For any other node $n$, define $e_n$ as the sum of the branch voltages met while walking along some path from $n$ to the reference, counting $+v$ for a branch entered at its plus terminal and $-v$ for one entered at its minus terminal. Two different paths give the same value, because one path followed by the other reversed is a loop, and KVL says the voltages around it sum to zero. So $e_n$ is well defined. Now take a branch $k$ with plus node $P$ and minus node $M$: walking from $P$ through the branch to $M$ and then on to the reference gives $e_P = v_k + e_M$. Hence there are numbers $e_n$ such that for each branch $k$ the voltage is $v_k = e_{P(k)} - e_{M(k)}$, where $P(k)$ is the node at the plus terminal of branch $k$ and $M(k)$ is the node at its minus terminal. With the associated convention the current $i_k$ enters the element at node $P(k)$ and leaves at $M(k)$. Then

$$
\sum_k v_k i_k = \sum_k i_k\,e_{P(k)} - \sum_k i_k\,e_{M(k)} .
$$

Regroup each sum by node. In the first sum, node $n$ appears with coefficient $e_n$ multiplied by the total of the $i_k$ over branches for which $n$ is the plus node, that is, currents *leaving* node $n$ into an element. In the second sum, node $n$ appears with $e_n$ multiplied by the total of the currents *entering* node $n$ from an element. Hence

$$
\sum_k v_k i_k = \sum_{n} e_n\Big(\sum_{\text{leaving } n} i_k - \sum_{\text{entering } n} i_k\Big) .
$$

The bracket is the net current leaving node $n$ through the branches, and by KCL it is zero at every node. So the whole sum is zero. $\blacksquare$

Both laws are needed: KVL to have potentials at all, KCL to kill each bracket. The theorem is a statement of energy conservation, but notice that it was derived from the circuit laws alone and not from any assumption about what the elements are. It holds for resistors, sources and any other lumped element.

> **Worked example 1.8: the power ledger of the bridge**
>
> For the bridge of Worked example 1.7 the voltages and currents give (in mW, since V times mA is mW): $R_1$: $5.25\times 2.625 = 13.78125$; $R_2$: $6.75\times 2.25 = 15.1875$; $R_3$: $2.25\times 0.375 = 0.84375$; $R_4$: $7.5\times 1.875 = 14.0625$; $R_5$: $4.5\times 2.25 = 10.125$. The sum of the five resistor powers is $54\,\text{mW}$.
>
> The source has associated current $-4.5\,\text{mA}$ (its current leaves the plus terminal) so $p = 12\times(-4.5) = -54\,\text{mW}$. The total of all six powers is $54 - 54 = 0$, as the theorem says.
>
> Look also at *where* the power goes. The bridge resistor $R_3$ takes less than 1 mW out of 54 mW, because only $0.375\,\text{mA}$ passes through it.

The same idea is useful as a check. If you solve a circuit and the powers do not balance, there is an error. If they balance, the solution is very probably right, although a balance does not by itself prove it.

## 1.11 Series, parallel, and dividers

Writing twelve equations for every circuit would be tedious. The lecture's advice is to use "intuitive" simplifications first and to turn to the formal method only when they fail. The simplifications come directly from the three ingredients.

### Series connection

Two elements are in **series** when they share a node to which nothing else is connected, so the same current flows through both (by KCL, since the node has only two wires). Take two resistors with the same current $i$. KVL across the pair gives $v = v_1 + v_2 = R_1 i + R_2 i = (R_1 + R_2)\,i$. The pair behaves, from outside, like a single resistor

$$
R_{\text{series}} = R_1 + R_2 \qquad\text{and for $N$ resistors}\qquad R_{\text{series}} = \sum_{k=1}^{N} R_k .
$$

### Parallel connection

Two elements are in **parallel** when they connect between the same two nodes, so they have the same voltage $v$. By KCL at the top node the total current is $i = i_1 + i_2 = G_1 v + G_2 v = (G_1 + G_2)\,v$. The pair behaves like a single conductance $G_1 + G_2$, so the lecture's summary reads: *conductances in parallel add, and resistances in series add.* In terms of resistance,

$$
\frac{1}{R_{\text{par}}} = \frac{1}{R_1} + \frac{1}{R_2} + \cdots, \qquad R_{\text{par}} = \frac{R_1 R_2}{R_1 + R_2}\ \text{for two resistors.}
$$

The product-over-sum formula works only for two resistors; for three or more, add conductances. Notice that $R_{\text{par}}$ is smaller than every individual resistance, since adding a path can only increase the current for a given voltage.

The same rules apply to sources: voltage sources in series add their voltages, and current sources in parallel add their currents, as the lecture states.

### Dividers

Two resistors in series, with the same current $i$, share the voltage $v$ in proportion to their resistances:

$$
v_2 = R_2\,i = \frac{R_2}{R_1 + R_2}\,v .
$$

This is the **voltage divider**: the voltage across a resistor in a series chain is the total voltage times the fraction $R_k/R_{\text{total}}$. Two resistors in parallel share the current $i$ in the opposite proportion, because the same voltage $v = i R_{\text{par}}$ is across both:

$$
i_1 = \frac{v}{R_1} = \frac{R_2}{R_1 + R_2}\,i , \qquad i_2 = \frac{R_1}{R_1 + R_2}\,i .
$$

This is the **current divider**: the *larger* resistor gets the *smaller* share. Note that the numerator of $i_1$ is $R_2$, the *other* resistor. The lecture remarks that this expression is closely analogous to the voltage divider.

<!-- visual:f1-5 -->

> **Worked example 1.9: reducing a network step by step**
>
> A $10\,\text{V}$ source drives $R_1 = 2\,\text{k}\Omega$ in series with the parallel pair $R_2 = 6\,\text{k}\Omega$ and $R_3 = 3\,\text{k}\Omega$, in the manner of the lecture's three-resistor example. We want the current $i_2$ in $R_2$. (Values are ours.)
>
> Step 1, combine the parallel pair: $R_2 \| R_3 = (6\cdot 3)/(6 + 3) = 2\,\text{k}\Omega$. (The conductances are $1/6 + 1/3 = 1/2\,\text{mS}$.)
>
> Step 2, the total resistance seen by the source is $R_1 + 2 = 4\,\text{k}\Omega$, so the source current is $10/4 = 2.5\,\text{mA}$.
>
> Step 3, expand back. The voltage across the parallel pair is $2.5\,\text{mA}\times 2\,\text{k}\Omega = 5\,\text{V}$ (also the voltage divider: $10\times 2/(2 + 2)$). Hence $i_2 = 5/6 = 0.8333\,\text{mA}$ and $i_3 = 5/3 = 1.6667\,\text{mA}$. The current divider gives the same: $i_2 = 2.5\times 3/(6 + 3) = 0.8333\,\text{mA}$.
>
> Check: $i_2 + i_3 = 2.5\,\text{mA}$, and the powers $12.5 + 4.1667 + 8.3333 = 25\,\text{mW}$ equal the source's $10\times 2.5 = 25\,\text{mW}$.
>
> This used 3 reductions instead of a system of $2b = 8$ equations.

### The divider formula needs the same current

The voltage divider formula assumes that the *same current* flows through $R_1$ and $R_2$. Connect a load to the middle node and some current is diverted, so the formula no longer applies as it stands.

> **Worked example 1.10: loading a divider**
>
> A $10\,\text{V}$ source feeds $R_1 = 6\,\text{k}\Omega$ in series with $R_2 = 3\,\text{k}\Omega$. Unloaded, $v_2 = 10\times 3/(6 + 3) = 3.333\,\text{V}$.
>
> Now connect a load $R_L = 6\,\text{k}\Omega$ across $R_2$. The load is in parallel with $R_2$, and $R_2 \| R_L = (3\cdot 6)/(3 + 6) = 2\,\text{k}\Omega$. Then $v_2 = 10\times 2/(6 + 2) = 2.5\,\text{V}$, a $25\%$ drop.
>
> The correct procedure is to combine first and divide afterwards. The divider is a very common building block, and this loading effect is why the rest of any design must account for what is connected to it.

### Conductance and the choice of viewpoint

For parallel networks, conductances are easier; for series networks, resistances. The lecture's units remark is that conductance is measured in "mhos" (the modern name is siemens). Both the series and parallel rules can be nested, so ladders and grids reduce piece by piece, as in Figure 1.5. An important caution: *not every network is series-parallel.* The bridge of Figure 1.4 with the $R_3$ in place cannot be reduced with these rules alone (no pair of resistors is in series or in parallel), and for it you must return to the full equations of Section 1.9. If the bridge is *balanced*, however, a shortcut exists, as Exercise 1.12 shows.

## 1.12 Where the abstraction breaks, and how the bench measures it

### The model has a boundary

The lecturer is careful to warn against abstraction without limits. Two demonstrations make the point. In the first, the voltage across a resistor is increased and increased. An ideal resistor's line extends forever, and the abstraction predicts only that the current keeps rising in proportion. The real resistor has a limit; the demonstration handout reports that it "sputters and blows up with an audible crack", and the lecture says the model "can't predict the heat, light, or the smell". The simple model of a resistor does not include a power rating.

In the second, a pickled cucumber is treated as a lumped resistor and connected to a high alternating voltage (the lecture warns not to try this at home). Its current–voltage relation is that of a resistor, and the model is correct about that, but it cannot predict the glow and the smell. The handout states the point carefully: components can be modelled as lumped elements *in so far as their i–v characteristics are concerned*, and all other behaviour is not modelled.

The practical consequence is a checklist you should run for every model you use: *which quantities does it predict, in what range, and what does it say nothing about?* For a resistor in a real design, the answers are: the current for a given voltage; within its power rating and temperature range; nothing about noise, inductance of the leads, or what happens when it overheats.

> **Worked example 1.11: a power rating as a limit on the model (assumed values)**
>
> Take a $1\,\text{k}\Omega$ resistor with a rating of $0.25\,\text{W}$ (a common value; we assume it here, as the course does not specify one). The model $p = v^2/R$ gives the largest voltage for which the rating is not exceeded: $v_{\max} = \sqrt{PR} = \sqrt{0.25\times 1000} = \sqrt{250} = 15.81\,\text{V}$, with current $i_{\max} = v_{\max}/R = 15.81\,\text{mA}$.
>
> At $30\,\text{V}$ the model predicts $p = 900/1000 = 0.9\,\text{W}$, that is $3.6$ times the rating. The model still gives a perfectly definite number, and it is wrong about reality, because the resistor will be destroyed before the model's number is ever measured. That is the sense in which an abstraction is valid only "provided you work within a set of constraints".

### Measuring the quantities the model talks about

The laboratory half of the course makes the model measurable. The lab handouts describe the oscilloscope, the multimeter, the function generator and the protoboard; here are the points that tie directly to this chapter.

- **Voltmeter:** connected *in parallel* with the element whose voltage is wanted. A good voltmeter draws almost no current and so does not disturb the circuit. (This is a statement about ideal instruments; real ones have a finite input resistance.) In AC mode a multimeter shows the root-mean-square value, defined as the square root of the average of the square of the signal over a period. For a sine of peak value $V_p$ it is $V_{\text{rms}} = V_p/\sqrt{2}$.
- **Ammeter:** connected *in series*, which means you must *break the circuit* where the current is to be measured, with the circuit powered off, and mind the polarity. The handout notes that the instrument presents a very small impedance so as not to disturb the current, and that there is a fuse that can blow. The fuse exists precisely because an ammeter placed across a source (in parallel) would be a near short circuit.
- **Ohmmeter:** the multimeter injects a known test current into the terminals, measures the resulting voltage, and reports the ratio, which is Ohm's law used as a measuring principle. The resistor must be *isolated from the rest of the circuit*, otherwise the instrument measures the whole network seen from the terminals. (This is the situation in Homework 1's black-box problem, Exercise 1.13.)
- **Oscilloscope:** displays a voltage as a function of time. To see a current, convert it to a voltage across a known resistor. In X–Y mode, as in the first lecture's demonstration, one voltage is plotted against another and an element's i–v curve appears directly.

> **Worked example 1.12: root-mean-square value**
>
> A sine wave of peak $10\,\text{V}$ has RMS value $10/\sqrt{2} = 7.071\,\text{V}$. A resistor of $100\,\Omega$ dissipates, on average, $V_{\text{rms}}^2/R = 50/100 = 0.5\,\text{W}$. This is the same power a steady $7.071\,\text{V}$ would dissipate, which is why the RMS value is the useful one for power.

### Lab practice and safety

The lab handouts add a discipline to the abstraction. Some points that bear on this chapter's material:

- Record *what you see*, not what you expect, and record raw readings before converting them. For example, record the voltage across a sense resistor and convert it to a current afterwards.
- State the precision of each reading. Measure waveforms at the middle of the trace, because a wide trace is usually added noise whose average is zero.
- Predict before you measure. The pre-lab exists to produce predictions that the lab then confirms or refutes.
- Lay the circuit out as in the diagram, keep leads short, and never pull out an integrated circuit with the power connected.
- Before using any equipment, check the cord for frayed insulation, bent prongs and signs of arcing; use only dry hands and a dry surface; never put metal objects into energised equipment; never remove the grounding pin of a three-prong plug. If equipment is unsafe, stop using it, tag it and report it. The safety handout stresses that even the standard mains supply (117 V in the US handout) can be lethal under certain conditions.
- Grounding the oscilloscope is a safety measure: if a high voltage touched the case of an ungrounded instrument, any part of the case, including insulated-looking knobs, could shock you.

These points do not depend on the maths of this chapter, but they are part of the same habit: an engineer's models are good only when matched with careful measurement and respect for what the model leaves out.

## 1.13 Exercises

1. **(Concept)** (a) State the two conditions of the lumped matter discipline and say which of Kirchhoff's laws each one produces. (b) A coil wound on an iron core sits in a changing magnetic field, and a loop of wire passes through the coil's winding. Explain why KVL, applied to a loop that cuts through that changing flux, can fail. (c) A parallel-plate capacitor has $+Q$ on one plate and $-Q$ on the other. Why does the discipline still allow KCL at its terminals?
2. **(Computation)** A bulb is measured at $1.5, 3.0, 4.5, 6.0\,\text{V}$ with currents $25, 50, 75, 100\,\text{mA}$. (a) Show that it behaves as a resistor over this range and find $R$ and $G$. (b) Find the power at $6\,\text{V}$. (c) If the same resistor model held at $9\,\text{V}$, what current and power would it predict?
3. **(Computation)** Find the power absorbed by each element and say whether it absorbs or delivers. (a) $v = 5\,\text{V}$ with the current arrow entering the plus terminal and $i = 2\,\text{A}$. (b) $v = 5\,\text{V}$ and $2\,\text{A}$ is flowing *out of* the plus terminal. (c) $v = -3\,\text{V}$ and $i = -4\,\text{mA}$ with the arrow entering the plus terminal.
4. **(Computation)** A single loop contains an ideal source $V_A = 9\,\text{V}$, an ideal source $V_B = 3\,\text{V}$ connected so that the current $i$ circulating in the loop *enters* the plus terminal of $V_B$, a resistor $R_1 = 1\,\text{k}\Omega$ and a resistor $R_2 = 2\,\text{k}\Omega$. The current leaves the plus terminal of $V_A$. Find $i$, the resistor voltages, and show that the powers sum to zero.
5. **(Concept)** (a) Four wires meet at a node. $7\,\text{mA}$ flows in through wire 1, $4\,\text{mA}$ flows out through wire 2, and $1\,\text{mA}$ flows in through wire 3. Find the current in wire 4 and its direction. (b) Two networks, each containing sources and resistors, are connected to each other by a single wire and nothing else. Prove that the current in that wire is zero.
6. **(Computation)** (Adapted from Homework 1.) Using only $1\,\text{k}\Omega$ resistors, no more than four in each case, build a resistance of $\tfrac{5}{3}\,\text{k}\Omega$ and one of $\tfrac{3}{5}\,\text{k}\Omega$.
7. **(Computation)** A $15\,\text{V}$ source drives $R_1 = 10\,\text{k}\Omega$ in series with $R_2 = 5\,\text{k}\Omega$. (a) Find $v_2$ unloaded. (b) Find $v_2$ and the source current when a load $R_L = 10\,\text{k}\Omega$ is connected across $R_2$. (c) What is the smallest $R_L$ for which the loaded $v_2$ stays within $1\%$ of the unloaded value?
8. **(Computation)** A current of $5\,\text{mA}$ enters a parallel pair $2\,\text{k}\Omega$ and $3\,\text{k}\Omega$. Find the current in each, the common voltage, and check the power balance.
9. **(Computation)** (In the spirit of Homework 1.) An ideal current source $I = 6\,\text{mA}$ drives three resistors in parallel: $2\,\text{k}\Omega$, $3\,\text{k}\Omega$ and $6\,\text{k}\Omega$. Find the voltage across the source, the current and power in each resistor, and show that energy is conserved.
10. **(Computation)** A ladder consists, from the source, of a series resistor, a shunt resistor, a series resistor, a shunt resistor, a series resistor, and a final terminating resistor, all equal to $1\,\text{k}\Omega$. A $13\,\text{V}$ source is connected. Find the resistance seen by the source, the source current, and the voltage at each of the two shunt nodes.
11. **(Proof)** (a) Prove that $N$ resistors in parallel are equivalent to one resistor with $1/R_{\text{par}} = \sum 1/R_k$. (b) Prove that $R_{\text{par}}$ is smaller than the smallest $R_k$ when $N \ge 2$. (c) What is $R_{\text{par}}$ for $N$ equal resistors $R$?
12. **(Proof)** In the bridge of Figure 1.4, prove that if $R_1/R_2 = R_4/R_5$ then no current flows in $R_3$, whatever its value. Check with $V = 10\,\text{V}$, $R_1 = 1$, $R_2 = 2$, $R_4 = 3$, $R_5 = 6$ (all in $\text{k}\Omega$), and find the resistance seen by the source.
13. **(Application)** (Adapted from Homework 1.) A box with three terminals $A, B, C$ contains five $1\,\Omega$ resistors. An ohmmeter reads $1.5\,\Omega$ between $A$ and $B$, $3\,\Omega$ between $B$ and $C$, and $2.5\,\Omega$ between $A$ and $C$. Find a star (Y) connection of the five resistors that produces these readings.
14. **(Application)** (Beyond the course.) Use the rule of thumb $L \le \lambda/10$ with $c = 3\times 10^8\,\text{m/s}$. (a) What is the largest frequency for which a $30\,\text{cm}$ circuit is lumped? (b) What is the largest circuit size at $2.4\,\text{GHz}$? (c) For the mains frequency $50\,\text{Hz}$, what is the ratio of a $1\,\text{km}$ wire to the wavelength?
15. **(Application)** A $1\,\text{k}\Omega$ resistor has an assumed rating of $0.25\,\text{W}$. (a) What is the largest voltage and current it tolerates? (b) What power would $20\,\text{V}$ across it require, and how many times the rating is that? (c) Two such resistors in series: what is the largest total voltage?
16. **(Application)** A battery is modelled as an ideal $1.5\,\text{V}$ source in series with $r$. (a) For $r = 0.2\,\Omega$ and $r = 4.8\,\Omega$ find the open-circuit voltage and short-circuit current, which are the two intercepts of the i–v line. (b) Each battery drives $R_L = 4.8\,\Omega$. Find the power in the load and in $r$ for each, and the total power from the ideal source.
17. **(Concept)** (a) A circuit has $8$ elements and $5$ nodes. How many unknowns, device equations, independent KCL equations and independent KVL equations are there? Do they match? (b) Explain why exactly $b - n + 1$ loop equations are independent.
18. **(Application)** In an i–v measurement of an unknown two-terminal box, a generator drives the box in series with a $1\,\text{k}\Omega$ sense resistor to ground. A probe at the top of the box reads $8.0\,\text{V}$ and a probe at the junction of box and sense resistor reads $3.2\,\text{V}$ (both relative to ground). (a) Find the current, the voltage across the box and, if the box is a resistor, its resistance and power. (b) Explain why a multimeter in ammeter mode must not be placed across a voltage source.

### Solutions

> **Solution 1.1**
>
> (a) Condition 1: $\partial\Phi_B/\partial t = 0$ outside the elements, which makes $\oint\mathbf{E}\cdot d\mathbf{l} = 0$ around loops, i.e. KVL. Condition 2: $\partial q/\partial t = 0$ inside each element, which makes the net current into any element or node zero, i.e. KCL (and the same current at both terminals of an element).
>
> (b) Faraday's law gives $\oint\mathbf{E}\cdot d\mathbf{l} = -d\Phi_B/dt \ne 0$ when the flux through the loop changes. The sum of the element voltages around the loop then equals the nonzero induced voltage, so the sum is not zero and KVL fails. The first condition has been violated, because the changing flux is not confined inside an element.
>
> (c) The condition applies to a box around the *whole element*. The net charge on the capacitor is $+Q - Q = 0$ and does not change, so the current into one terminal equals the current out of the other, even though charge accumulates on each plate.

> **Solution 1.2**
>
> (a) $V/I = 1.5/0.025 = 3.0/0.050 = 4.5/0.075 = 6.0/0.100 = 60\,\Omega$, all equal, so it is a resistor with $R = 60\,\Omega$ and $G = 1/60 = 0.016667\,\text{S}$.
>
> (b) $p = vi = 6\times 0.1 = 0.6\,\text{W}$. Check: $v^2/R = 36/60 = 0.6\,\text{W}$.
>
> (c) $i = 9/60 = 0.15\,\text{A}$ and $p = 9\times 0.15 = 1.35\,\text{W}$. This is a prediction of the model; whether the bulb still behaves like the same resistor at $9\,\text{V}$ must be checked by measurement.

> **Solution 1.3**
>
> (a) The arrow enters the plus terminal, so the convention applies: $p = 5\times 2 = 10\,\text{W} > 0$, absorbed.
>
> (b) Current out of the plus terminal means $i = -2\,\text{A}$ in the convention. $p = 5\times(-2) = -10\,\text{W}$, delivered.
>
> (c) $p = (-3)(-4\times 10^{-3}) = +12\times 10^{-3}\,\text{W} = 12\,\text{mW}$, absorbed. Two negative signs make a positive power.

> **Solution 1.4**
>
> Walk around the loop in the direction of the current. Enter $V_A$ at its minus terminal: $-V_A$. Enter $R_1$ and $R_2$ at their plus ends (the current enters there): $+v_1$ and $+v_2$. Enter $V_B$ at its plus terminal (the current enters the plus terminal): $+V_B$. KVL: $-9 + v_1 + v_2 + 3 = 0$, so $v_1 + v_2 = 6\,\text{V}$.
>
> With $v_1 = 1\,\text{k}\Omega\cdot i$ and $v_2 = 2\,\text{k}\Omega\cdot i$: $3\,\text{k}\Omega\cdot i = 6\,\text{V}$, so $i = 2\,\text{mA}$, $v_1 = 2\,\text{V}$, $v_2 = 4\,\text{V}$.
>
> Powers (mW): $R_1$: $2\times 2 = 4$; $R_2$: $4\times 2 = 8$; $V_B$ absorbs $3\times 2 = 6$ (current enters its plus terminal); $V_A$ has $p = 9\times(-2) = -18$. Sum: $4 + 8 + 6 - 18 = 0$.

> **Solution 1.5**
>
> (a) Count currents into the node: $+7 - 4 + 1 + x = 0$, so $x = -4\,\text{mA}$. Wire 4 carries $4\,\text{mA}$ *out* of the node. Check: in $= 7 + 1 = 8$, out $= 4 + 4 = 8$.
>
> (b) Draw a closed surface around one network, cutting only the connecting wire. Each network obeys the discipline (no net charge change), so KCL for the surface says the total current entering the surface is zero. The only current crossing it is the wire's current, so it is zero.

> **Solution 1.6**
>
> $\tfrac{5}{3}\,\text{k}\Omega = 1 + \tfrac{2}{3}$. The value $\tfrac23\,\text{k}\Omega$ is $1\,\text{k}\Omega$ in parallel with two in series: $(1\cdot 2)/(1 + 2) = \tfrac23$. So: one $1\,\text{k}\Omega$ in series with ($1\,\text{k}\Omega$ in parallel with ($1\,\text{k}\Omega$ + $1\,\text{k}\Omega$)). Four resistors.
>
> $\tfrac35\,\text{k}\Omega$ has conductance $\tfrac53\,\text{mS} = 1 + \tfrac23$. A conductance of $1$ is one resistor, and a conductance of $\tfrac23$ is a resistance of $\tfrac32 = 1 + \tfrac12$, i.e. one resistor in series with two in parallel. So: one $1\,\text{k}\Omega$ in parallel with ($1\,\text{k}\Omega$ in series with ($1\,\text{k}\Omega \| 1\,\text{k}\Omega$)). Four resistors.
>
> Check: $1 \| (1 + 0.5) = (1\cdot 1.5)/2.5 = 0.6$. The two answers are reciprocals, as the conductance argument predicts.

> **Solution 1.7**
>
> (a) $v_2 = 15\times 5/(10 + 5) = 5\,\text{V}$.
>
> (b) $R_2 \| R_L = (5\cdot 10)/(5 + 10) = 10/3\,\text{k}\Omega$. Total resistance $10 + 10/3 = 40/3\,\text{k}\Omega$. Source current $15/(40/3) = 1.125\,\text{mA}$. $v_2 = 1.125\times 10/3 = 3.75\,\text{V}$ (also $15\times(10/3)/(40/3) = 3.75$).
>
> (c) We need $v_2 \ge 0.99\times 5 = 4.95\,\text{V}$. Let $R_p = R_2 \| R_L$. Then $15R_p/(10 + R_p) \ge 4.95$ gives $15R_p \ge 49.5 + 4.95R_p$, so $R_p \ge 49.5/10.05$. Using conductances, $1/R_L = 1/R_p - 1/5 \le 10.05/49.5 - 0.2 = 201/990 - 198/990 = 3/990 = 1/330$. So $R_L \ge 330\,\text{k}\Omega$. A load $66$ times $R_2$ is needed for a $1\%$ error.

> **Solution 1.8**
>
> $i_1 = 5\times 3/(2 + 3) = 3\,\text{mA}$ in the $2\,\text{k}\Omega$ and $i_2 = 5\times 2/5 = 2\,\text{mA}$ in the $3\,\text{k}\Omega$ (the larger resistor takes the smaller current). The voltage: $2\,\text{k}\Omega\times 3\,\text{mA} = 6\,\text{V}$; check $3\times 2 = 6\,\text{V}$.
>
> Powers: $6\times 3 = 18\,\text{mW}$ and $6\times 2 = 12\,\text{mW}$, sum $30\,\text{mW}$. The source supplies $6\,\text{V}\times 5\,\text{mA} = 30\,\text{mW}$.

> **Solution 1.9**
>
> The conductances add: $1/2 + 1/3 + 1/6 = 3/6 + 2/6 + 1/6 = 1\,\text{mS}$. So $R_{\text{par}} = 1\,\text{k}\Omega$ and $v = 6\,\text{mA}\times 1\,\text{k}\Omega = 6\,\text{V}$.
>
> Currents: $6/2 = 3\,\text{mA}$, $6/3 = 2\,\text{mA}$, $6/6 = 1\,\text{mA}$; sum $6\,\text{mA}$. Powers: $6\times 3 = 18$, $6\times 2 = 12$, $6\times 1 = 6\,\text{mW}$, total $36\,\text{mW}$.
>
> The source, whose current is $6\,\text{mA}$ leaving its top terminal while the voltage across it is $6\,\text{V}$ (top positive), has associated current $-6\,\text{mA}$ and $p = 6\times(-6) = -36\,\text{mW}$. Total $= 0$.

> **Solution 1.10**
>
> Work from the end. $R_{s3} + R_t = 2\,\text{k}\Omega$. In parallel with the second shunt $R_{p2}$: $(1\cdot 2)/(1 + 2) = 2/3$. Add $R_{s2}$: $1 + 2/3 = 5/3$. In parallel with $R_{p1}$: $(1\cdot 5/3)/(1 + 5/3) = (5/3)/(8/3) = 5/8$. Add $R_{s1}$: $1 + 5/8 = 13/8 = 1.625\,\text{k}\Omega$.
>
> Source current: $13/1.625 = 8\,\text{mA}$. Drop in $R_{s1}$: $8\,\text{V}$, so the first shunt node is at $13 - 8 = 5\,\text{V}$. The first shunt resistor carries $5\,\text{mA}$, leaving $8 - 5 = 3\,\text{mA}$ through $R_{s2}$, which drops $3\,\text{V}$: the second shunt node is at $2\,\text{V}$. The second shunt carries $2\,\text{mA}$, leaving $1\,\text{mA}$ through $R_{s3} + R_t$, which drops $1\,\text{V} + 1\,\text{V} = 2\,\text{V}$: consistent with the node at $2\,\text{V}$.
>
> Answer: $1.625\,\text{k}\Omega$, $8\,\text{mA}$, $5\,\text{V}$ and $2\,\text{V}$.

> **Solution 1.11**
>
> (a) All $N$ resistors have the same voltage $v$ across them, and their currents $i_k = v/R_k$. By KCL at the top node, the total current is $i = \sum i_k = v\sum 1/R_k$. A single resistor $R_{\text{par}}$ with the same $v$ and $i$ has $i = v/R_{\text{par}}$, so $1/R_{\text{par}} = \sum 1/R_k$.
>
> (b) Every term in the sum is positive, so $\sum_k 1/R_k > 1/R_j$ for each $j$ when $N \ge 2$. Inverting, $R_{\text{par}} < R_j$ for every $j$.
>
> (c) $1/R_{\text{par}} = N/R$, so $R_{\text{par}} = R/N$. For example three $3\,\text{k}\Omega$ in parallel give $1\,\text{k}\Omega$.

> **Solution 1.12**
>
> Suppose first that $R_3$ is removed (an open circuit). Then $R_1$ and $R_2$ carry the same current, and so do $R_4$ and $R_5$, so the voltage divider applies: $e_b = V R_2/(R_1 + R_2)$ and $e_d = V R_5/(R_4 + R_5)$. These are equal when $R_2(R_4 + R_5) = R_5(R_1 + R_2)$, i.e. $R_2R_4 = R_1R_5$, i.e. $R_1/R_2 = R_4/R_5$. Then $v_3 = e_b - e_d = 0$. Now put $R_3$ back with any value: the potentials we found still satisfy all the KCL equations (the current in $R_3$ is $0/R_3 = 0$), and since the set of equations has a unique solution, this is the solution. So $i_3 = 0$.
>
> Numbers: $e_b = 10\times 2/3 = 20/3\,\text{V}$, $e_d = 10\times 6/9 = 20/3\,\text{V}$, equal. The currents are $i_1 = (10 - 20/3)/1 = 10/3\,\text{mA}$ and $i_4 = (10 - 20/3)/3 = 10/9\,\text{mA}$, so the source current is $10/3 + 10/9 = 40/9\,\text{mA}$ and the resistance seen by the source is $10/(40/9) = 9/4 = 2.25\,\text{k}\Omega$. Check with series and parallel, ignoring $R_3$: $(1 + 2)\,\|\,(3 + 6) = 3\cdot 9/12 = 2.25\,\text{k}\Omega$.

> **Solution 1.13**
>
> Let the star arms be $R_A$, $R_B$, $R_C$ from the centre to each terminal. Then $R_A + R_B = 1.5$, $R_B + R_C = 3$, $R_A + R_C = 2.5$. Adding all three: $2(R_A + R_B + R_C) = 7$, so the sum is $3.5$. Subtracting each pair sum: $R_C = 3.5 - 1.5 = 2$, $R_A = 3.5 - 3 = 0.5$, $R_B = 3.5 - 2.5 = 1$.
>
> Realise them with $1\,\Omega$ resistors: $R_A = 0.5\,\Omega$ is two in parallel (2 resistors), $R_B = 1\,\Omega$ is one resistor, $R_C = 2\,\Omega$ is two in series. That is $2 + 1 + 2 = 5$ resistors, as stated. Check: $A$–$B$: $0.5 + 1 = 1.5$; $B$–$C$: $1 + 2 = 3$; $A$–$C$: $0.5 + 2 = 2.5$. This is one configuration that reproduces the readings; the problem as stated does not claim it is the only one.

> **Solution 1.14**
>
> (a) $L = \lambda/10$ gives $f = c/(10L) = 3\times 10^8/(10\times 0.30) = 10^8\,\text{Hz} = 100\,\text{MHz}$.
>
> (b) $\lambda = 3\times 10^8/2.4\times 10^9 = 0.125\,\text{m}$, so $L \le 0.0125\,\text{m} = 12.5\,\text{mm}$.
>
> (c) $\lambda = 3\times 10^8/50 = 6\times 10^6\,\text{m}$, so $L/\lambda = 1000/(6\times 10^6) = 1/6000 \approx 1.7\times 10^{-4}$, far below $1/10$: lumped.

> **Solution 1.15**
>
> (a) $p = v^2/R$, so $v_{\max} = \sqrt{0.25\times 1000} = 15.81\,\text{V}$, and $i_{\max} = v_{\max}/R = 15.81\,\text{mA}$ (also $\sqrt{0.25/1000}$).
>
> (b) $p = 400/1000 = 0.4\,\text{W}$, which is $0.4/0.25 = 1.6$ times the rating.
>
> (c) Each resistor can take $15.81\,\text{V}$ and the voltage divides equally, so the pair tolerates $2\times 15.81 = 31.62\,\text{V}$ (current $15.81\,\text{mA}$, power $0.5\,\text{W}$ in total).

> **Solution 1.16**
>
> (a) Open circuit: $i = 0$, $v = 1.5\,\text{V}$ for both. Short circuit: $v = 0$, $i = V_s/r$: $1.5/0.2 = 7.5\,\text{A}$ and $1.5/4.8 = 0.3125\,\text{A}$. The i–v line of the worn battery has a much smaller short-circuit intercept (it is a more tilted line in the i–v plane).
>
> (b) Fresh: $i = 1.5/5 = 0.3\,\text{A}$, $p_L = i^2R_L = 0.09\times 4.8 = 0.432\,\text{W}$, $p_r = 0.09\times 0.2 = 0.018\,\text{W}$, total $0.45\,\text{W} = 1.5\times 0.3$. Worn: $i = 1.5/9.6 = 0.15625\,\text{A}$, $p_L = p_r = 0.15625^2\times 4.8 = 0.1171875\,\text{W}$, total $0.234375\,\text{W} = 1.5\times 0.15625$. The worn battery wastes half its power inside itself, and delivers the load far less.

> **Solution 1.17**
>
> (a) Unknowns: $2b = 16$. Device equations: $b = 8$. Independent KCL equations: $n - 1 = 4$. Independent KVL equations: $b - n + 1 = 8 - 5 + 1 = 4$. Total $8 + 4 + 4 = 16$, matching the unknowns.
>
> (b) Pick a spanning tree: $n - 1$ branches that join all nodes without a loop (it exists in a connected circuit). Each of the other $b - (n - 1) = b - n + 1$ branches, when added to the tree, closes exactly one loop, which contains that branch and tree branches only. Writing KVL for these loops gives $b - n + 1$ equations; each contains a branch that appears in no other of these equations, so none can be obtained from the others. Any further loop is a combination of these (its voltage sum is the sum of those of the chosen loops it contains).

> **Solution 1.18**
>
> (a) The sense resistor has $3.2\,\text{V}$ across it (its bottom is at ground), so $i = 3.2/1\,\text{k}\Omega = 3.2\,\text{mA}$. The box has $8.0 - 3.2 = 4.8\,\text{V}$ across it. If it is a resistor, $R = 4.8/3.2 = 1.5\,\text{k}\Omega$ and $p = 4.8\times 3.2 = 15.36\,\text{mW}$. This is the oscilloscope method: a voltage measurement stands in for the current.
>
> (b) An ammeter has a very small impedance. Placed across a source it forms a near short circuit through the instrument; the current is limited only by the source and the tiny resistance, which blows the instrument's fuse or damages the source. Current meters must go in series, with the circuit opened at the measurement point.

## 1.14 Summary

The chapter's argument runs in one line: *Maxwell's equations plus a self-imposed discipline give lumped elements and Kirchhoff's laws, and Kirchhoff's laws plus the device laws determine every voltage and current.*

- The lumped matter discipline demands $\partial\Phi_B/\partial t = 0$ outside elements and $\partial q/\partial t = 0$ inside them. It is an agreement about which objects we deal with, like the point-mass simplification. A third tenet, signals much slower than light, is mentioned by the course; its quantitative form $L \ll \lambda$ is a rule of thumb beyond the course.
- Each lumped element has terminals, one voltage $v$ and one current $i$. With the associated convention, $p = vi$ is the power absorbed; a negative value means delivered.
- An element is characterised by its i–v curve. The resistor is a line through the origin: $v = Ri$, $i = Gv$, $p = vi = i^2R = v^2/R$. Ideal voltage sources are vertical lines, ideal current sources horizontal lines.
- KVL, $\sum_{\text{loop}} v = 0$, follows from Faraday's law with no changing flux. KCL, $\sum_{\text{node}} i = 0$, follows from conservation of charge with no charge buildup.
- A circuit with $b$ elements and $n$ nodes has $2b$ unknowns and $b + (n - 1) + (b - n + 1) = 2b$ independent equations.
- Power is conserved: $\sum v_k i_k = 0$ (Theorem 1.1).
- Series resistances add; parallel conductances add; the voltage divider needs the same current and the current divider the same voltage. Reduce first, use the formal equations when reduction fails.
- Every abstraction has a boundary. Know what the model predicts and what it does not, and respect lab safety.

The next chapter systematises the use of KVL and KCL with Ohm's law (the node method) and applies it to larger networks.

## Sources

Primary source: MIT OpenCourseWare, 6.002 Circuits and Electronics, Spring 2007 (Anant Agarwal and Jeffrey Lang), [course page](https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/), licensed under Creative Commons Attribution-Noncommercial-Share Alike.

- Lecture 1: transcript and slides (engineering and abstraction, the lumped matter discipline, the i–v demonstrations, KVL and KCL).
- Lecture 2: opening review (conventions, KVL and KCL, element combination rules, loop-walking procedure, equation counting).
- Lecture 25: the lecturer's recollection of the lumped matter discipline, including the third tenet (signal speeds much slower than the speed of light) and the breakdown demonstrations.
- Demonstration 1: i–v characteristics of components (handout).
- Homework 1 (Spring 2007): Exercise 1-1 (power conservation), Exercise 1-2 (resistor synthesis) and Problem 1-3 (black box) adapted in Exercises 1.9, 1.6 and 1.13 respectively. All numerical values in the worked examples and exercises are original to this book.
- Lab 0 handout, Lab Practice and Safety handout, Lab Equipment Handout and the EECS Basic Electrical Safety Practices handout (instrument and safety material in Section 1.12).
- The course textbook (cited as "A and L" in the slides), Chapter 1, is named there as further reading on the lumped matter discipline; it was not used directly here.

Beyond the course (author-created): the quantitative form $L \lesssim \lambda/10$ of the course's third tenet (speeds much slower than light), and its examples (Section 1.3, Exercise 1.14); the battery internal-resistance numbers; the $0.25\,\text{W}$ resistor rating example; the proof of Theorem 1.1 in the potential form given here.
