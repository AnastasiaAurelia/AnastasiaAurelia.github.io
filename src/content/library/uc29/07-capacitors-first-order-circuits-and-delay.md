## 7.1 The inverter that arrives late

Everything in this book so far has had one property that we never stopped to name. Resistors, sources, the switch model of the MOSFET, the inverter, the NAND gate: in each of them the output at time $t$ depends only on the input at the same time $t$. Apply an input and, in the lecture's phrase, "boom", the output is there. Nothing in the circuit remembers where it has been.

Lecture 12 of 6.002 opens by breaking that picture with a demonstration. Two of the inverters of Chapter 3 are connected in a chain: node A is the input of the first inverter, node B is the output of the first and the input of the second, and node C is the output of the second. Each inverter is a MOSFET with a pull-up resistor $R_L$ to a supply $V_S = 5$ V. A square wave between 0 V and 5 V is applied at A. Our models predict that B is the inverse of A, with vertical edges, and that C is a copy of A, again with vertical edges.

On the oscilloscope, at a slow time scale, that is exactly what you see. Expand the time scale and something new appears. When A falls, B does *not* jump up to 5 V. It rises along a smooth, bending curve. And because B rises slowly, C falls a little later than A does. The output follows the input, but late. That lateness is the **delay** of the inverter.

<!-- visual:f7-1 -->

The figure shows the three waveforms the lecture draws: on the left, what our resistive models predict; on the right, what the oscilloscope shows after the time scale is expanded. Look at the rising edge of B and at the gap between the falling edges of A and C.

Why does C fall late? The second MOSFET switches when its gate voltage, which is $v_B$, crosses the threshold $V_T$. If $v_B$ jumped instantly, the crossing would happen at the instant A fell. Because $v_B$ climbs gradually, it reaches $V_T$ a short time later, and the second inverter switches that much later. The question for this chapter is what makes $v_B$ climb gradually, and how long the climb takes.

The answer is that the MOSFET contains a **capacitor** that nobody set out to build, between its gate and its source. A capacitor stores charge, and so the voltage across it depends on the history of the current that has flowed into it. With a capacitor in the circuit, *the past matters*. The lecturer stresses how large the consequences are: this small delay is the reason a large part of the semiconductor industry works on making transistors faster, and the reason computers keep getting replaced by faster ones. A processor's clock cannot tick faster than its gates can switch, and the gates switch only as fast as their capacitors can be charged.

The plan of the chapter follows Lectures 12 and 13. We first meet the capacitor as an element (Section 7.2), then connect it to the simplest possible network, a Thévenin source (Section 7.3). We solve the resulting differential equation by the course's standard method (Section 7.4) and learn to read the result through one number, the time constant (Section 7.5). Then we throw away most of the algebra and learn the intuitive method that experienced designers actually use (Section 7.6), extend it to ramps and impulses (Section 7.7), and finally close the loop on the demonstration: we compute the delay of the inverter (Sections 7.8 and 7.9) and see how it is measured in Lab 2 (Section 7.10).

## 7.2 The capacitor

### Where the capacitor hides: the MOSFET gate

Recall the construction of an n-channel MOSFET, which the lecture sketches in "devices in four minutes or less". A thin slab of silicon is doped p-type. Two small regions in it are doped n-type; they become the source and the drain. Over the region between them a very thin layer of insulating silicon dioxide (the *oxide*) is grown, and on top of the oxide sits a conducting layer, the gate, which is wired to the gate terminal.

Apply a positive voltage to the gate relative to the substrate. Positive charge collects on the gate, and negative charge (electrons) is drawn up into the silicon just under the oxide. That layer of electrons is the *channel* that lets current flow from drain to source when the device is on. But look at the geometry: a conductor, a thin insulator, and another layer of charge, $+q$ on one side and $-q$ on the other, with no conducting path between them. That is a capacitor. To capture it, the course augments the MOSFET model with a capacitor $C_{GS}$ between the gate and the source. The lecture quotes values "maybe ten to the minus 14" farads, that is, around 10 femtofarads, and the delay calculation of Lecture 13 uses $C_{GS} = 0.1$ pF.

In the inverter chain, the gate of the second MOSFET is node B and its source is ground. So $C_{GS}$ of the *second* inverter sits between node B and ground, and it is this capacitor that the *first* inverter must charge and discharge.

### The ideal linear capacitor

A capacitor in its simplest form is two conducting plates, each of area $A$, separated by a distance $d$ and filled with an insulating material (a *dielectric*) of permittivity $\varepsilon$. (The formula below neglects the fringing of the field at the plate edges, a small correction when $d$ is much smaller than the plate width.) If a charge $+q$ is placed on one plate and $-q$ on the other, a voltage $v$ appears between them, and for an ideal linear capacitor the two are proportional:

$$
q = C\,v, \qquad C = \frac{\varepsilon A}{d} .
$$

Here $q$ is in coulombs (C), $v$ in volts (V), and the constant of proportionality $C$, the **capacitance**, is in **farads** (F): one farad stores one coulomb per volt. For empty space the permittivity is $\varepsilon_0 \approx 8.854\times10^{-12}$ F/m; other insulators have $\varepsilon = \varepsilon_r\varepsilon_0$ with a relative permittivity $\varepsilon_r > 1$.

The formula $C = \varepsilon A/d$ says what a designer can change: bigger plates or a thinner insulator give more capacitance. That is exactly the bind of the MOSFET designer. A thin gate oxide gives a strong channel (good), but it also gives a large gate capacitance that slows the previous gate down (bad).

> **Worked example 7.1: two capacitors, one large and one tiny**
>
> (a) Two plates of area $A = 1\ \text{cm}^2 = 10^{-4}\ \text{m}^2$ are separated by $d = 0.1\ \text{mm} = 10^{-4}$ m of air ($\varepsilon \approx \varepsilon_0$). Then $C = \varepsilon_0 A/d = 8.854\times10^{-12}\cdot 10^{-4}/10^{-4} = 8.854\times10^{-12}$ F, about 8.85 pF. At $v = 10$ V the plates hold $q = Cv = 8.854\times10^{-11}$ C, about 88.5 pC.
>
> (b) *Beyond the course:* a modern gate is a much smaller "plate" over a much thinner insulator. Take a gate of $1\ \mu\text{m}$ by $0.1\ \mu\text{m}$, so $A = 10^{-13}\ \text{m}^2$, over $d = 2$ nm of silicon dioxide, whose relative permittivity is about 3.9. Then $C = 3.9 \cdot 8.854\times10^{-12} \cdot 10^{-13} / (2\times10^{-9}) \approx 1.73\times10^{-15}$ F, about 1.7 fF.
>
> The area shrank by a factor of $10^9$, but the gap shrank by a factor of $5\times10^4$ and the dielectric helps by 3.9, so the capacitance fell only by a factor of about 5000. Tiny capacitances matter in chips because the resistances that charge them, and the times we care about, are tiny too.

### The element law

A capacitor's terminal current is the rate at which charge arrives on its plates. With the voltage $v$ and current $i$ assigned in the associated reference convention of Chapter 1 (current entering the $+$ terminal),

$$
i = \frac{dq}{dt} = \frac{d(Cv)}{dt} = C\,\frac{dv}{dt} .
$$

The last step uses an assumption that 6.002 makes throughout: the capacitance is constant in time. Capacitances can vary (the lecture mentions a capacitive microphone, whose plate is pushed by sound waves so that $d$ and hence $C$ change), and for such elements $i = d(Cv)/dt$ has an extra term $v\,dC/dt$. Unless a problem says otherwise, $C$ is constant and

$$
i_C = C\,\frac{dv_C}{dt} .
$$

This is the capacitor's **element law**, the analogue of $v = iR$. It is *linear*: if $v_1$ produces $i_1$ and $v_2$ produces $i_2$, then $a v_1 + b v_2$ produces $a i_1 + b i_2$, because differentiation is linear. So the linearity tools of Chapter 2 still apply: superposition holds for the response to the sources provided the capacitor's starting voltage is counted as one more input (Section 7.7), and the resistive part of a circuit can still be replaced by its Thévenin equivalent (Section 7.3). What is new is that the element law involves a *derivative*, so circuit equations become differential equations.

Integrating the element law from a starting time $t_0$ gives the inverse form, which is often more useful:

$$
v_C(t) = v_C(t_0) + \frac{1}{C}\int_{t_0}^{t} i_C(t')\,dt' .
$$

The voltage now is the voltage at $t_0$ plus the charge that has flowed in since, divided by $C$. The number $v_C(t_0)$ summarises the *entire* history of the current before $t_0$. It is called the **state** of the capacitor.

> **Worked example 7.2: current from a voltage waveform**
>
> A $C = 2\ \mu\text{F}$ capacitor has a voltage that rises steadily from 0 V to 5 V over 10 ms, stays at 5 V, and is then brought back to 0 V in $1\ \mu\text{s}$.
>
> Rising: $dv/dt = 5\ \text{V}/10\ \text{ms} = 500$ V/s, so $i = C\,dv/dt = 2\times10^{-6}\cdot 500 = 10^{-3}$ A $= 1$ mA, constant while the ramp lasts.
>
> Flat: $dv/dt = 0$, so $i = 0$. A capacitor at constant voltage carries no current, however much charge it holds.
>
> Falling: $dv/dt = -5\ \text{V}/1\ \mu\text{s} = -5\times10^{6}$ V/s, so $i = -2\times10^{-6}\cdot 5\times10^{6} = -10$ A. The current flows *out* of the $+$ terminal, and it is ten thousand times larger than during the slow charge, because the same charge must leave in one ten-thousandth of the time.
>
> If the fall took 0 seconds, the current would be infinite. That observation is the subject of the next subsection but one.

### Does the capacitor break the lumped matter discipline?

The lecture pauses on a point that looks like a contradiction. The lumped matter discipline of Chapter 1 requires that $dq/dt = 0$ inside every element: no net charge may build up inside an element's boundary. Yet the whole point of a capacitor is that charge builds up on its plates.

The resolution is in where we draw the element's boundary. The charge on the top plate is $+q$ and on the bottom plate $-q$. If the boundary encloses *both* plates, the net charge inside it is $q - q = 0$ at every instant, and so its derivative is zero too. The capacitor obeys the discipline, KCL holds at its terminals, and the current entering one terminal equals the current leaving the other. What we may *not* do is treat one plate alone as an element: a "half-capacitor" containing only the top plate would hold net charge $q(t)$ and would violate the discipline. The lecture makes the point with two imaginary "garbage elements", G1 and G2, one per plate: neither obeys the discipline by itself, and only their combination does. We stay in the comfortable world of lumped circuits provided we always package both plates together.

### Energy and memory

Charging a capacitor takes work, and the work is stored in the electric field between the plates. Power delivered to the capacitor is $p = v\,i = v\,C\,dv/dt = \frac{d}{dt}\big(\tfrac12 C v^2\big)$. Integrating from an uncharged state ($v = 0$) to voltage $v$ gives the stored energy

$$
E = \tfrac12 C v^2 .
$$

The derivation is worth reading backwards: because power is an exact time derivative of $\tfrac12 Cv^2$, the energy stored depends only on the present voltage, not on how the capacitor got there. A capacitor is not a resistor: it does not dissipate the energy it receives. It keeps it and can give it back. For Worked example 7.1(a), $E = \tfrac12 \cdot 8.854\times10^{-12}\cdot 10^2 \approx 4.43\times10^{-10}$ J.

The slide summarises the two faces of the same fact: a capacitor is an *energy storage device*, therefore a *memory device*, therefore "history matters". The lecture's demonstration makes it vivid. A large capacitor, rated for 250 V, is charged and left alone. Some time later its terminals are shorted with a wire, and the stored energy is released in a loud flash. The capacitor had remembered its charge. (The lab staff short it with one hand in a pocket so that no path through the body runs from one hand to the other. Treat large charged capacitors with the same respect.)

### Two consequences: no jumps, and an open circuit at DC

Two properties follow from the element law, and the intuitive method of Section 7.6 rests on both.

> **Theorem 7.1 (continuity of capacitor voltage)**
>
> If the current through a capacitor stays bounded, $|i_C(t)| \le I_{\max}$ on an interval, then its voltage is a continuous function of time on that interval. In particular a capacitor voltage cannot jump unless an infinite current (an impulse) flows.

**Proof.** For any two times $t_1 < t_2$ in the interval, the integral form of the element law gives

$$
|v_C(t_2) - v_C(t_1)| = \frac{1}{C}\left|\int_{t_1}^{t_2} i_C\,dt\right| \le \frac{1}{C}\int_{t_1}^{t_2} |i_C|\,dt \le \frac{I_{\max}}{C}\,(t_2 - t_1) .
$$

The right-hand side tends to 0 as $t_2 \to t_1$, so $v_C(t_2) \to v_C(t_1)$: the voltage is continuous. ∎

In every circuit of this chapter the currents are limited by resistors and finite sources, so the theorem applies. When a switch closes or a source steps at $t = 0$, we write $v_C(0^-)$ for the voltage just before and $v_C(0^+)$ for just after, and the theorem says $v_C(0^+) = v_C(0^-)$. The *current* of a capacitor can jump; Worked example 7.2 already showed $i_C$ changing abruptly from 1 mA to 0. So can resistor voltages and currents elsewhere in the circuit. Only the capacitor voltage (the state) is guaranteed continuous.

The second property concerns the long run. If a circuit containing only constant (DC) sources has settled, so that nothing changes any more, then $dv_C/dt = 0$ and therefore $i_C = 0$. **In DC steady state a capacitor behaves as an open circuit.** The lecture gives the intuitive argument: if current kept flowing into the capacitor, its charge and voltage would keep growing, which does not happen. So the capacitor charges up to some voltage and then looks like a break in the wire.

> **Where the analogy breaks.** A popular picture of a capacitor is a water tank: charge is water, voltage is the water level, and current is the flow into the tank. It gets the main points right: the level changes only gradually, a full tank at a constant level has no inflow, and the stored water can be released later. But the analogy fails in two ways. A tank has one inlet, whereas a capacitor's current enters one terminal and an equal current leaves the other; nothing accumulates in the element as a whole. And water in a tank does not push back as the level rises in the simple linear way $q = Cv$ does, unless the tank has vertical walls; for a real capacitor linearity is a property of the element, not a lucky shape.

### Capacitors in parallel and in series

Like resistors, capacitors combine. The rules come from KCL, KVL and the element law, and they look like the resistor rules turned inside out.

**Parallel.** Capacitors $C_1$ and $C_2$ connected between the same two nodes share the voltage $v$. KCL says the total current is $i = i_1 + i_2 = C_1\,dv/dt + C_2\,dv/dt = (C_1 + C_2)\,dv/dt$. So the pair acts as a single capacitor

$$
C_{\parallel} = C_1 + C_2 .
$$

Parallel capacitances *add*, just as parallel conductances do. Physically, putting plates side by side increases the area $A$. This is the rule behind fan-out: an inverter output wired to the gates of $N$ identical inverters sees $N$ gate capacitances in parallel, $N C_{GS}$ in total.

**Series.** Capacitors in series carry the same current $i$, and by KVL their voltages add, $v = v_1 + v_2$. Differentiate and use the element law: $dv/dt = i/C_1 + i/C_2 = i\,(1/C_1 + 1/C_2)$. So the pair behaves like one capacitor with

$$
\frac{1}{C_{\text{series}}} = \frac{1}{C_1} + \frac{1}{C_2}, \qquad C_{\text{series}} = \frac{C_1 C_2}{C_1 + C_2} .
$$

The equivalence of the *differential* relation is exact. For the voltages themselves to match as well, the two capacitors must start out with charges that are consistent with being one element (for example, both uncharged); a series pair can secretly hold charge on the node between them, which a single capacitor has no place for. Two capacitors of 2 μF and 3 μF give 5 μF in parallel and $2\cdot3/(2+3) = 1.2$ μF in series. The series value is smaller than either, because in effect the gap $d$ has grown.

## 7.3 The RC circuit and its differential equation

Now connect a capacitor to the rest of a circuit. Suppose everything other than the capacitor is linear: resistors, independent sources, perhaps a switch that does not change position during the interval we study. The lecture's advice is to replace all of that with its **Thévenin equivalent**, as seen from the capacitor's terminals (Chapter 2). The result is the circuit that this chapter keeps returning to: a source $v_I(t)$ in series with a resistance $R$, driving a capacitor $C$ whose voltage is $v_C(t)$.

Apply the node method to the one unknown node, the top of the capacitor. The current leaving the node through the resistor is $(v_C - v_I)/R$; the current leaving through the capacitor is $C\,dv_C/dt$. KCL requires the sum to vanish:

$$
\frac{v_C - v_I}{R} + C\,\frac{dv_C}{dt} = 0 .
$$

Multiply by $R$ and rearrange:

$$
RC\,\frac{dv_C}{dt} + v_C = v_I .
$$

This is a **first-order linear differential equation** with constant coefficients. "First-order" because the highest derivative is the first; "linear" because $v_C$ and its derivative appear only to the first power. A circuit described by such an equation is a **first-order circuit**; any circuit with one capacitor and otherwise linear resistive elements is one, because Thévenin reduces it to this form. (We assume the Thévenin resistance is finite and nonzero. If $R = 0$, the source sits directly across the capacitor and forces its voltage; if $R = \infty$, a current source feeds the capacitor and the equation is just $C\,dv_C/dt = I$.)

Read the equation's units as a check. The terms $v_C$ and $v_I$ are in volts, so $RC\,dv_C/dt$ must be in volts too. Since $dv_C/dt$ is in volts per second, the product $RC$ must be in **seconds**. Indeed, ohms times farads is (V/A)(C/V) = C/A = s. This time is about to become the most important number in the chapter.

The differential equation alone does not fix $v_C(t)$. Even with $v_I$ known, many functions satisfy it. We need one more fact: the value of the capacitor voltage at the starting time, the **initial condition** $v_C(0) = V_0$. In the lecture's words, that initial voltage is the *state* of the capacitor. Section 7.4 shows that the equation plus the initial condition determine the answer completely.

## 7.4 The step response: homogeneous and particular solutions

### The problem

Take the circuit of Section 7.3 with the simplest interesting input. For $t \ge 0$ the source is a constant, $v_I(t) = V_I$, and at $t = 0$ the capacitor holds a given voltage $V_0$. (How it got there does not matter; perhaps a switch had held it at $V_0$ until then. Only the state counts.) We want $v_C(t)$ for $t \ge 0$, the solution of

$$
RC\,\frac{dv_C}{dt} + v_C = V_I, \qquad v_C(0) = V_0 .
$$

The lecture is candid that the next steps are mathematics, not electrical engineering: "electrical engineering stopped" when the differential equation was written down. Many methods solve this equation. 6.002 uses one method throughout the course, so that the same three steps carry over to second-order circuits in Chapter 9, and we follow it.

> **Key idea: the method of homogeneous and particular solutions**
>
> Write the total solution as $v_C = v_{CP} + v_{CH}$, then:
>
> 1. Find a **particular solution** $v_{CP}$: *any* function that satisfies the full equation, with the drive.
> 2. Find the **homogeneous solution** $v_{CH}$: the general solution of the same equation with the drive set to zero.
> 3. Add them, and use the initial condition to find the constant that remains.

Why is the sum a solution at all? Because the equation is linear. If $RC\,v_{CP}' + v_{CP} = V_I$ and $RC\,v_{CH}' + v_{CH} = 0$, then adding the two equations gives $RC\,(v_{CP} + v_{CH})' + (v_{CP} + v_{CH}) = V_I + 0$. The homogeneous part contributes nothing to the right-hand side, so it is free to be whatever the initial condition needs.

### Step 1: a particular solution

The lecture's advice is to find "the simplest possible solution that money can buy", usually by a guess and a check. The drive is a constant, so try a constant: $v_{CP} = K$. Then $dv_{CP}/dt = 0$ and the equation reads $RC\cdot 0 + K = V_I$, so $K = V_I$:

$$
v_{CP}(t) = V_I .
$$

There is nothing deep about this step, and the method does not care which particular solution you find. Any one will do, since the homogeneous part will absorb the difference.

### Step 2: the homogeneous solution

Set the drive to zero:

$$
RC\,\frac{dv_{CH}}{dt} + v_{CH} = 0 .
$$

The course solves this, and every homogeneous equation it meets, by the same four moves.

1. **Assume** a solution of the form $v_{CH} = A e^{st}$, with constants $A$ and $s$ still unknown.
2. **Substitute** it to get the **characteristic equation**. Since $\frac{d}{dt}Ae^{st} = sAe^{st}$, we get $RC\,sAe^{st} + Ae^{st} = 0$, that is $Ae^{st}(RCs + 1) = 0$. The solution $A = 0$ is trivial (it gives $v_{CH} \equiv 0$) and we discard it; $e^{st}$ is never zero; so the bracket must vanish: $RCs + 1 = 0$.
3. **Solve** for the root: $s = -1/RC$.
4. **Write** the homogeneous solution: $v_{CH}(t) = A e^{-t/RC}$, with $A$ any constant.

The combination $RC$ has appeared again, now in the exponent, where it divides a time. We give it a name and a symbol, the **time constant**

$$
\tau = RC ,
$$

and write $v_{CH} = Ae^{-t/\tau}$.

### Step 3: the total solution and the constant

Add the two parts:

$$
v_C(t) = V_I + A e^{-t/\tau} .
$$

At $t = 0$ the exponential is 1, so the initial condition requires $V_0 = V_I + A$, that is $A = V_0 - V_I$. Therefore

$$
v_C(t) = V_I + (V_0 - V_I)\,e^{-t/\tau}, \qquad t \ge 0,\quad \tau = RC .
$$

The capacitor current follows from the element law:

$$
i_C(t) = C\,\frac{dv_C}{dt} = C\,(V_0 - V_I)\left(-\frac{1}{\tau}\right)e^{-t/\tau} = \frac{V_I - V_0}{R}\,e^{-t/\tau} .
$$

**Sanity checks.** At $t = 0$: $v_C = V_I + (V_0 - V_I) = V_0$, as required. As $t \to \infty$: $e^{-t/\tau} \to 0$, so $v_C \to V_I$; the capacitor ends at the source voltage and carries no current, as an open circuit at DC should. At $t = 0^+$: $i_C = (V_I - V_0)/R$, which is exactly what Ohm's law gives for the resistor, whose two ends are at $V_I$ and (by continuity) $V_0$. Every piece agrees with what we know independently.

Read the solution in words, as the lecture does. The capacitor starts at $V_0$ and ends at $V_I$. The *difference* $V_0 - V_I$ between where it is and where it is going decays exponentially, at a rate set by $\tau$. If $V_I > V_0$ the curve is a rising exponential that bends over towards $V_I$; if $V_I < V_0$ it is a falling one. The slides show the two special cases: starting empty with a 5 V input gives $v_C = 5 - 5e^{-t/RC}$, an exponential rise from 0 to 5 V; starting at 5 V with the input at 0 V gives $v_C = 5e^{-t/RC}$, an exponential decay to zero. The first is exactly the shape of node B in the demonstration.

### The answer is unique

How do we know there is no other solution, one that the guess $Ae^{st}$ missed? For a "proof-heavy" course this deserves an argument, and the argument also explains why the state alone is enough to predict the future.

> **Theorem 7.2 (uniqueness of the first-order response)**
>
> Let $v_I(t)$ be any continuous input. Two solutions of $RC\,v' + v = v_I$ on $t \ge 0$ that agree at $t = 0$ agree for all $t \ge 0$.

**Proof.** Let $v_1$ and $v_2$ be two such solutions and put $w = v_1 - v_2$. Subtracting their equations, $RC\,w' + w = 0$, with $w(0) = 0$. Multiply by $e^{t/\tau}/RC$, where $\tau = RC$:

$$
\frac{d}{dt}\left(e^{t/\tau} w\right) = e^{t/\tau}\left(w' + \frac{w}{\tau}\right) = \frac{e^{t/\tau}}{RC}\left(RC\,w' + w\right) = 0 .
$$

So $e^{t/\tau}w(t)$ is constant. At $t = 0$ it equals $w(0) = 0$, hence $e^{t/\tau}w(t) = 0$ for all $t$, and since $e^{t/\tau} > 0$, $w(t) = 0$. ∎

The same calculation, with $w(0) = A$, shows that *every* solution of the homogeneous equation has the form $Ae^{-t/\tau}$, so the guess in Step 2 really did find the general solution. And the theorem justifies the word "state": once $v_C(0)$ and the input from $0$ on are known, the past before $0$ is irrelevant.

> **Worked example 7.3: charging from 1 V to 6 V**
>
> A capacitor $C = 0.5\ \mu\text{F}$ sits behind $R = 10\ \text{k}\Omega$. At $t = 0$ it holds $V_0 = 1$ V and the source steps to $V_I = 6$ V.
>
> Time constant: $\tau = RC = 10^4 \cdot 0.5\times10^{-6} = 5\times10^{-3}$ s $= 5$ ms.
>
> Solution: $v_C(t) = 6 + (1 - 6)e^{-t/5\,\text{ms}} = 6 - 5e^{-t/5\,\text{ms}}$ V.
>
> Values: at $t = 5$ ms, $v_C = 6 - 5e^{-1} = 6 - 1.8394 = 4.1606$ V; at $t = 10$ ms, $6 - 5e^{-2} = 6 - 0.6767 = 5.3233$ V.
>
> When does it reach 5 V? Solve $5 = 6 - 5e^{-t/\tau}$: $e^{-t/\tau} = 1/5$, so $t = \tau\ln 5 = 5\ \text{ms}\cdot 1.6094 = 8.047$ ms.
>
> Current: $i_C = \frac{6 - 1}{10\ \text{k}\Omega}e^{-t/\tau} = 0.5\,e^{-t/5\,\text{ms}}$ mA, starting at 0.5 mA and dying away.
>
> Energy: the stored energy grows from $\tfrac12 C V_0^2 = \tfrac12\cdot0.5\times10^{-6}\cdot1 = 0.25\ \mu\text{J}$ to $\tfrac12 C V_I^2 = \tfrac12\cdot0.5\times10^{-6}\cdot36 = 9\ \mu\text{J}$.

## 7.5 The time constant

### What one time constant means

Every first-order response in this chapter is built from one shape, $e^{-t/\tau}$, and the time constant $\tau$ sets its scale. Since the gap to the final value is multiplied by $e^{-t/\tau}$, after $t = n\tau$ the gap has shrunk to the fraction $e^{-n}$ of its starting size, and the response has covered the fraction $1 - e^{-n}$ of the total change:

| time elapsed | gap remaining, $e^{-n}$ | fraction of the change completed, $1 - e^{-n}$ |
|---|---|---|
| $\tau$ | 0.368 | 0.632 |
| $2\tau$ | 0.135 | 0.865 |
| $3\tau$ | 0.050 | 0.950 |
| $4\tau$ | 0.018 | 0.982 |
| $5\tau$ | 0.0067 | 0.993 |

Two rules of thumb fall out of the table. After **one** time constant a step response has gone about 63% of the way. After **five** it is within 1% of the end, and engineers usually treat it as finished. Strictly, an exponential never arrives; in practice it arrives after a handful of time constants.

Three other times are often quoted. Each comes from setting the gap fraction equal to a chosen value and taking logarithms:

- the **half time**, when the response is half-way: $e^{-t/\tau} = \tfrac12$, so $t_{50} = \tau\ln 2 \approx 0.693\,\tau$;
- the **10%-to-90% rise time**: the gap is 0.9 at $t_{10} = \tau\ln(1/0.9)$ and 0.1 at $t_{90} = \tau\ln 10$, so $t_{90} - t_{10} = \tau\ln 9 \approx 2.197\,\tau$;
- in general, the time to go from a gap $g_1$ to a smaller gap $g_2$ is $\tau\ln(g_1/g_2)$, a formula used again and again in Section 7.8.

The general rule is worth stating as an equation, because it is the whole of delay calculation in one line. If a first-order response starts at $v(0)$, heads for the final value $v(\infty)$, and we want the time at which it reaches a level $v^{\ast}$ lying between them, then $v^{\ast} - v(\infty) = (v(0) - v(\infty))e^{-t/\tau}$ gives

$$
t^{\ast} = \tau\,\ln\frac{v(0) - v(\infty)}{v^{\ast} - v(\infty)} .
$$

The fraction inside the logarithm is the ratio of the starting gap to the gap at the threshold. It is greater than 1 whenever $v^{\ast}$ lies strictly between the start and the end, so $t^{\ast} > 0$. If $v^{\ast}$ lies beyond the final value, the logarithm's argument is negative and there is no solution: the response never gets there. (If $v^{\ast}$ lies on the far side of the start, the argument is between 0 and 1, so $t^{\ast} < 0$: the response passed that level only in a hypothetical past, never for $t \ge 0$.)

### The tangent property

There is a geometric way to see $\tau$. The slope of $v_C(t) = V_I + (V_0 - V_I)e^{-t/\tau}$ at $t = 0$ is

$$
\left.\frac{dv_C}{dt}\right|_{t=0} = -\frac{V_0 - V_I}{\tau} = \frac{V_I - V_0}{\tau} .
$$

So if the capacitor kept charging at its *initial* rate, it would cover the whole change $V_I - V_0$ in exactly one time constant. The tangent to the curve at $t = 0$ meets the final-value line at $t = \tau$. The same is true at every point of the curve (Exercise 7.7): the tangent at time $t$ meets the final value at $t + \tau$. This is the property Lab 2 uses to measure $\tau$ from the initial slope of a trace (Section 7.10).

The figure below draws the two basic responses of Lecture 12's slides with these features marked.

<!-- visual:f7-2 -->

In the left panel the capacitor starts empty and charges towards 5 V; in the right panel it starts at 5 V and discharges towards 0 V. In both, the dashed tangent at $t = 0$ reaches the final value at $t = \tau$, and the dots at $\tau$, $2\tau$ and $3\tau$ mark 63%, 86% and 95% of the change. Notice that the two curves are mirror images: a rise and a decay are the same function, seen from opposite ends.

### Reading τ from a transient

In the laboratory you rarely know $R$ and $C$ exactly. More often you see a trace on an oscilloscope and must extract $\tau$ from it. Three methods are common.

1. **The 63% point.** Find the start and final values on the screen, compute the level that is 63.2% of the way from one to the other, and read off the time at which the trace crosses it. That time is $\tau$.
2. **Two points on the curve.** If the final value $v(\infty)$ is known, any two readings $v(t_1)$ and $v(t_2)$ give $\tau = (t_2 - t_1)/\ln\big[(v(t_1) - v(\infty))/(v(t_2) - v(\infty))\big]$, from the general rule above.
3. **A straight line.** Plot $\ln|v(t) - v(\infty)|$ against $t$. For a first-order response, $\ln|v - v(\infty)| = \ln|v(0) - v(\infty)| - t/\tau$, a straight line of slope $-1/\tau$. If the plotted points do *not* lie on a line, the circuit is not first-order, or the final value is wrong.

The third method is the most reliable because it uses all the data and gives a built-in test of the model.

> **Worked example 7.4: τ from two scope readings**
>
> A capacitor discharges through a known $R = 10\ \text{k}\Omega$ towards 0 V. The scope shows $v = 4.0$ V at $t = 0$ and $v = 1.5$ V at $t = 2$ ms.
>
> With $v(\infty) = 0$: $\tau = \dfrac{2\ \text{ms}}{\ln(4.0/1.5)} = \dfrac{2\ \text{ms}}{0.9808} = 2.039$ ms.
>
> Then $C = \tau/R = 2.039\times10^{-3}/10^{4} = 2.04\times10^{-7}$ F, about 0.204 μF.
>
> Check with the 63% rule: after one time constant the voltage should be $4.0\,e^{-1} = 1.47$ V, slightly below the 1.5 V seen at 2 ms. Consistent: 2 ms is slightly less than $\tau$.

### Try it yourself

The interactive below solves the step response for whatever values you choose. It is worth spending a few minutes with it before going on, because the intuitive method of the next section is nothing more than the habit of seeing this picture without the computer.

<!-- visual:i7-1 -->

Start with the default values, which are those of Worked example 7.3, and confirm the readouts: $\tau = 5$ ms, $v_C(\tau) = 4.161$ V, and 5 V reached at 8.047 ms. Then try the following. Double $R$ and watch the curve stretch horizontally, while its start and end stay put: $R$ and $C$ affect *only* the time scale. Set $V_0$ above $V_I$ and the rise becomes a decay, with the same $\tau$. Set the threshold beyond $V_I$ and the readout reports that the level is never reached.

## 7.6 The intuitive method: initial value, final value, time constant

### Why we need it

Lecture 13 opens with a confession: experienced circuit designers do not write a differential equation every time they see an RC circuit. They look at the circuit and sketch the waveform. The lecturer names this skill after one of the course's recitation instructors, a designer of power supplies for small chips: "Practice it Like Perreault". The derivation of Section 7.4 is the foundation, needed once, so that you know *why* the shortcut works; after that, the shortcut is what you use, and the derivation becomes a check.

The shortcut rests on one observation. The solution $v_C = V_I + (V_0 - V_I)e^{-t/\tau}$ contains exactly three numbers: where the curve starts ($V_0$), where it ends ($V_I$), and how fast it gets there ($\tau$). Find those three numbers by looking at the circuit, and the waveform is known.

> **Key idea: the intuitive method for first-order circuits**
>
> For a circuit with one capacitor, otherwise linear elements, and constant sources for $t > 0$, every voltage and current $x(t)$ has the form
>
> $x(t) = x(\infty) + \big(x(0^+) - x(\infty)\big)\,e^{-t/\tau}$.
>
> 1. **Initial value.** The capacitor voltage does not jump: $v_C(0^+) = v_C(0^-)$. For any other variable, solve the circuit at $t = 0^+$ with the capacitor replaced by a voltage source of value $v_C(0^+)$.
> 2. **Final value.** Solve the circuit for $t \to \infty$ with the capacitor replaced by an open circuit.
> 3. **Time constant.** $\tau = R_{TH}C$, where $R_{TH}$ is the Thévenin resistance seen from the capacitor's terminals with all independent sources set to zero.
> 4. **Sketch** an exponential from the initial value to the final value with time constant $\tau$, and write down the formula.

The form of the formula is easy to remember once you say it as the lecture does: take the final value, and add to it the difference between the start and the end, *decaying*. A rise ("the $1 - e^{-t/\tau}$ form") and a decay ("the $e^{-t/\tau}$ form") are the two cases of this one formula.

### Why every variable has the same form

The rules above claim more than Section 7.4 proved. That section found the capacitor voltage; the method also predicts a resistor current, say, with the same $\tau$. Here is why.

> **Theorem 7.3 (one time constant for the whole circuit)**
>
> In a circuit with one capacitor, linear resistors and constant independent sources, whose Thévenin resistance $R_{TH}$ seen by the capacitor is positive and finite, every branch voltage and branch current for $t > 0$ has the form $x(t) = x(\infty) + (x(0^+) - x(\infty))e^{-t/\tau}$, with the same $\tau = R_{TH}C$.

**Proof.** At each instant, replace the capacitor by an ideal voltage source of value $v_C(t)$. This does not change any voltage or current in the rest of the circuit, because the rest of the circuit sees exactly the same terminal voltage. (This is the *substitution* argument; it is what lets us treat the capacitor voltage as a known function once we have found it.) The remaining circuit is linear and resistive, with two kinds of sources: the constant independent sources, and the source $v_C(t)$. By superposition (Chapter 2), any branch variable is a sum of their separate contributions, $x(t) = a\,v_C(t) + b$, where $a$ and $b$ are constants that depend only on resistances and source values. By the Thévenin reduction of Section 7.3, $v_C(t) = v_C(\infty) + (v_C(0^+) - v_C(\infty))e^{-t/\tau}$ with $\tau = R_{TH}C$. Substituting,

$$
x(t) = \big[a\,v_C(\infty) + b\big] + a\big(v_C(0^+) - v_C(\infty)\big)e^{-t/\tau} .
$$

The bracket is $x(\infty)$ (let $t \to \infty$) and setting $t = 0^+$ shows that $a(v_C(0^+) - v_C(\infty)) = x(0^+) - x(\infty)$. ∎

The proof also shows what is special about the capacitor voltage. Other variables can jump at $t = 0$ (when a switch closes, $b$ changes abruptly), but $v_C$ cannot. That is why the method starts every problem by finding $v_C(0^+)$ and deduces everything else from it.

### Thévenin, to find R

The time constant needs the resistance "seen by" the capacitor. Lecture 13 says it plainly: whenever you see a capacitor connected to linear stuff, *think Thévenin*. Remove the capacitor, set the independent sources to zero (voltage sources become short circuits, current sources become open circuits), and find the resistance between the two terminals where the capacitor was. That is $R_{TH}$, and $\tau = R_{TH}C$. The open-circuit voltage at those terminals, with the sources restored, is $V_{TH}$, and it is also the final value of $v_C$, because at DC the capacitor *is* an open circuit.

So the Thévenin equivalent gives two of the three numbers at once: $\tau = R_{TH}C$ and $v_C(\infty) = V_{TH}$.

> **Worked example 7.5: a switch closes on a divider**
>
> A 12 V source is connected through a switch and a resistor $R_1 = 6\ \text{k}\Omega$ to a node X. From X to ground are $R_2 = 3\ \text{k}\Omega$ and, in parallel with it, $C = 2\ \mu\text{F}$. The switch has been open for a long time, so the capacitor is uncharged. The switch closes at $t = 0$. Find $v_C(t)$, the capacitor current $i_C(t)$, and the current $i_1(t)$ in $R_1$.
>
> *Thévenin seen by the capacitor* (switch closed): $V_{TH} = 12\cdot\dfrac{3}{6 + 3} = 4$ V, and with the source shorted $R_{TH} = 6\ \text{k}\Omega \parallel 3\ \text{k}\Omega = \dfrac{6\cdot3}{9} = 2\ \text{k}\Omega$. So $\tau = 2\ \text{k}\Omega\cdot 2\ \mu\text{F} = 4$ ms.
>
> *Capacitor voltage:* initial value 0 (it was uncharged and cannot jump), final value $V_{TH} = 4$ V:
>
> $v_C(t) = 4\big(1 - e^{-t/4\,\text{ms}}\big)\ \text{V}$.
>
> *Capacitor current:* at $t = 0^+$ the capacitor is a 0 V source, a short, so no current flows in $R_2$ and the whole source current $12/6\ \text{k}\Omega = 2$ mA goes into $C$. At the end, $i_C = 0$. So $i_C(t) = 2\,e^{-t/4\,\text{ms}}$ mA. Check against the element law: $C\,dv_C/dt = 2\times10^{-6}\cdot\dfrac{4}{4\times10^{-3}}e^{-t/\tau} = 2\times10^{-3}e^{-t/\tau}$ A. Agreed.
>
> *Resistor current:* $i_1(0^+) = 2$ mA, and at the end, with $C$ open, $i_1(\infty) = 12/9\ \text{k}\Omega = 1.333$ mA. So $i_1(t) = 1.333 + 0.667\,e^{-t/4\,\text{ms}}$ mA. Note that $i_1$ *jumped* from 0 (switch open) to 2 mA at $t = 0$. Only the capacitor voltage is continuous.
>
> *Final energy:* $\tfrac12 C\,V_{TH}^2 = \tfrac12\cdot2\times10^{-6}\cdot16 = 16\ \mu\text{J}$.

> **Worked example 7.6: opening the switch again**
>
> Continue Worked example 7.5. At $t_1 = 8$ ms, which is $2\tau$, the switch opens again.
>
> *State at $t_1$:* $v_C(t_1) = 4(1 - e^{-2}) = 4(1 - 0.1353) = 3.4587$ V. This is all we need to know about the first interval.
>
> *New circuit:* with the switch open, the capacitor sees only $R_2$. The final value is 0 (no source), and $\tau_2 = R_2 C = 3\ \text{k}\Omega\cdot2\ \mu\text{F} = 6$ ms, longer than before because the discharge path no longer includes $R_1$ in parallel.
>
> $v_C(t) = 3.4587\,e^{-(t - 8\,\text{ms})/6\,\text{ms}}\ \text{V}, \qquad t \ge 8\ \text{ms}$.
>
> At $t = 20$ ms, which is $2\tau_2$ after the opening, $v_C = 3.4587\,e^{-2} = 0.4681$ V.
>
> The method handles piecewise inputs by restarting the clock at each change, using the capacitor voltage at the end of one interval as the initial value of the next. This is how the course's quiz problems with a switch that closes at $t = 0$ and opens at $t_1 = 3RC$ are solved.

### When the method does not apply

The method is exact under its hypotheses, and it is worth stating them plainly.

- **One energy-storage element.** With two capacitors that cannot be combined into one, the circuit is second-order and its response can contain two exponentials or oscillations (Chapter 9).
- **Linear elements.** A MOSFET or a diode in the circuit makes the equation nonlinear. Section 7.8 gets around this the way the course does: the MOSFET switch is *either* open *or* closed during each interval, and in each interval the circuit is linear.
- **Constant sources in each interval.** For a ramp or a sinusoid the final value is not a constant. Section 7.7 handles ramps and impulses; sinusoids are Chapter 10.
- **Stable circuits.** With dependent sources, $R_{TH}$ can come out negative. Then $\tau < 0$, the "exponential decay" grows without bound, and there is no final value. The method's step 2 fails visibly when you try to solve for a DC steady state that is never reached.

## 7.7 Ramps, impulses and superposition

### Zero-state and zero-input responses

Look again at the step response and split it differently:

$$
v_C(t) = \underbrace{V_I\big(1 - e^{-t/\tau}\big)}_{\text{zero-state response}} + \underbrace{V_0\,e^{-t/\tau}}_{\text{zero-input response}} .
$$

Add the two terms and you recover $V_I + (V_0 - V_I)e^{-t/\tau}$. The first term is what the input produces when the capacitor starts empty, $V_0 = 0$: the **zero-state response** (ZSR). The second is what the initial state does when there is no input, $V_I = 0$: the circuit *relaxing* from its state, the **zero-input response** (ZIR). The next 6.002 lecture (Lecture 14, on state and memory, the subject of Chapter 8) observes that the total response is always their sum, $v_C = v_{C,\text{ZSR}} + v_{C,\text{ZIR}}$, and notes that the split pays off when the input is not a step but a ramp or an impulse, which the course treats in recitation.

Why is the sum always right? Because the equation is linear and the initial condition enters linearly. The ZSR satisfies $RC\,v' + v = v_I$ with $v(0) = 0$; the ZIR satisfies $RC\,v' + v = 0$ with $v(0) = V_0$. Adding them gives a function that satisfies $RC\,v' + v = v_I$ with $v(0) = V_0$, and by Theorem 7.2 it is *the* solution. The state behaves like one more input, and superposition treats it like any other. For Worked example 7.3 the split is $6(1 - e^{-t/\tau}) + 1\cdot e^{-t/\tau}$, which indeed equals $6 - 5e^{-t/\tau}$.

### The ramp response

Suppose the input rises linearly, $v_I(t) = \alpha t$ for $t \ge 0$, where $\alpha$ is the slope in volts per second, and the capacitor starts empty. The equation is $RC\,v_C' + v_C = \alpha t$. Apply the three steps.

*Particular solution.* The drive is a straight line, so try a straight line: $v_{CP} = at + b$. Then $v_{CP}' = a$, and substituting gives $RC\,a + at + b = \alpha t$. Matching the coefficients of $t$ gives $a = \alpha$; matching the constants gives $RC\,a + b = 0$, so $b = -\alpha\tau$. Thus $v_{CP} = \alpha(t - \tau)$.

*Homogeneous solution.* The same as before, $Ae^{-t/\tau}$, since setting the drive to zero gives the same equation whatever the drive was.

*Constant.* $v_C(0) = 0$ requires $-\alpha\tau + A = 0$, so $A = \alpha\tau$:

$$
v_C(t) = \alpha\,(t - \tau) + \alpha\tau\,e^{-t/\tau}, \qquad t \ge 0 .
$$

Read it. After the exponential has died away, $v_C \approx \alpha(t - \tau)$: the output is a ramp with the *same slope* as the input, but delayed by exactly one time constant. Equivalently, the output trails the input by the constant voltage $\alpha\tau$. The capacitor current settles to $C\,dv_C/dt \to C\alpha$, the constant current needed to raise a capacitor's voltage at rate $\alpha$; the resistor must carry that current, and the voltage $R\cdot C\alpha = \alpha\tau$ it drops is the lag.

**Sanity check.** At $t = 0$: $-\alpha\tau + \alpha\tau = 0$. The initial slope is $v_C'(0) = \alpha - \alpha e^{0} = 0$: the output starts flat, as it must, because at $t = 0$ the input and the capacitor are both at 0 V, so no current flows yet.

### The impulse response

An **impulse** is the idealisation of a very large input applied for a very short time. Write $\Lambda\,\delta(t)$ for a voltage impulse of *area* (strength) $\Lambda$, in volt-seconds. You can picture it as a rectangular pulse of height $\Lambda/\Delta$ and width $\Delta$, in the limit $\Delta \to 0$; the area stays $\Lambda$ while the height grows without bound. The course's quizzes use exactly this input, $\Lambda\delta(t)$, to kick an LC circuit.

An impulse is the one input that *can* make a capacitor voltage jump, because it drives an unbounded current for an instant. To find the jump, integrate the circuit equation across $t = 0$, from $0^-$ to $0^+$:

$$
RC\big[v_C(0^+) - v_C(0^-)\big] + \int_{0^-}^{0^+} v_C\,dt = \int_{0^-}^{0^+}\Lambda\,\delta(t)\,dt = \Lambda .
$$

The middle integral is zero, since $v_C$ stays finite over an interval of zero length. So an empty capacitor jumps to $v_C(0^+) = \Lambda/RC = \Lambda/\tau$. After the impulse the input is zero, and the zero-input response takes over:

$$
v_C(t) = \frac{\Lambda}{\tau}\,e^{-t/\tau}, \qquad t > 0 .
$$

Physically, during the impulse the current through $R$ is $\Lambda\delta(t)/R$ (the capacitor, being empty, momentarily looks like a short), so a charge $Q = \Lambda/R$ is deposited, and $Q/C = \Lambda/RC$.

### Integrating the input integrates the response

The step, the ramp and the impulse are related by integration: integrate an impulse of unit area and you get a unit step; integrate a unit step and you get a ramp of unit slope. The responses obey the same relation.

> **Theorem 7.4 (integration property)**
>
> If $y(t)$ is the zero-state response of $RC\,v' + v = u(t)$ (that is, $y(0) = 0$), then $Y(t) = \int_0^t y\,dt'$ is the zero-state response to $U(t) = \int_0^t u\,dt'$.

**Proof.** Integrate $RC\,y' + y = u$ from 0 to $t$: $RC\,(y(t) - y(0)) + Y(t) = U(t)$. Since $y(0) = 0$ and $y = Y'$, this reads $RC\,Y' + Y = U$, and $Y(0) = 0$. By Theorem 7.2, $Y$ is the zero-state response to $U$. ∎

Check it on our three results. The unit-step response is $1 - e^{-t/\tau}$; integrating gives $t - \tau + \tau e^{-t/\tau}$, which is the ramp response with $\alpha = 1$. Reading the other way, the derivative of the unit-step response is $\tfrac{1}{\tau}e^{-t/\tau}$, the impulse response with $\Lambda = 1$. So in a linear, time-invariant circuit one response, the step response, determines the others. Combined with superposition, this lets you build the response to a complicated input from steps, ramps and impulses, which is the spirit of the course's recitation on the subject.

> **Worked example 7.7: a ramp and a short pulse**
>
> (a) A ramp of slope $\alpha = 1$ V/μs drives an RC circuit with $\tau = 0.2$ μs, initially empty. At $t = 1\ \mu\text{s}$ the input is 1 V and the output is
>
> $v_C = 10^{6}\big(1 - 0.2\big)\times10^{-6} + 10^{6}\cdot0.2\times10^{-6}\,e^{-5} = 0.8 + 0.2\cdot0.00674 = 0.80135\ \text{V}$.
>
> The output trails the input by $\alpha\tau = 0.2$ V, already almost exactly, since $1\ \mu\text{s} = 5\tau$.
>
> (b) A pulse of 5 V lasting 10 μs is applied to an empty RC circuit with $\tau = 1$ ms. The exact response at the end of the pulse is a step response cut short: $5(1 - e^{-0.01}) = 0.04975$ V. The impulse model, with area $\Lambda = 5\cdot10\times10^{-6} = 5\times10^{-5}$ V·s, predicts a jump to $\Lambda/\tau = 5\times10^{-5}/10^{-3} = 0.05$ V. The two differ by 0.5%: a pulse much shorter than $\tau$ acts like an impulse, and only its area matters.

<!-- visual:f7-3 -->

The figure shows both parts of this example. On the left, the input ramp and the output ramp run parallel after a few time constants, separated horizontally by $\tau$ and vertically by $\alpha\tau$. On the right, the response to the short pulse and the impulse response are almost indistinguishable once the pulse is over; they differ visibly only during the first 10 μs.

## 7.8 Gate delay is an RC delay

### The setting

We can now close the loop on the demonstration of Section 7.1, as Lecture 13 does. Inverter X has input A and output B; node B drives the gate of the next inverter, whose gate capacitance $C_{GS}$ is the load. Model X's MOSFET with the switch-resistor (SR) model of Chapter 3: an open switch when its gate is below $V_T$, a resistance $R_{ON}$ when its gate is above. Assume the input A switches instantaneously; the question is how long B takes.

The lecture computes two numbers. The **rising delay** $t_r$ is the time for B to go from low to a *valid* logical 1 after A falls. The **falling delay** $t_f$ is the time for B to go from high to a valid logical 0 after A rises. What counts as "valid"? A student in the lecture answers: it depends on the discipline. B is an output, so the static discipline of Chapter 3 says that a valid 1 is any voltage of at least $V_{OH}$ and a valid 0 any voltage of at most $V_{OL}$. The delays are therefore the times to reach $V_{OH}$ and $V_{OL}$.

Before any capacitor appeared, both delays were zero: the outputs jumped. The capacitor is the whole story.

### The rising delay

When A falls from 1 to 0, X's switch opens. Node B is then connected to the supply through $R_L$ and to ground through $C_{GS}$, and nothing else: the equivalent circuit is a source $V_S$ in series with $R_L$ driving $C_{GS}$, exactly the circuit of Section 7.3 with $v_I = V_S$, $R = R_L$ and $C = C_{GS}$.

Initial value: before the transition the switch was closed and B sat at the inverter's low output, $V_S R_{ON}/(R_{ON} + R_L)$. When $R_{ON} \ll R_L$ this is very close to 0, and the lecture takes $v_B(0) \approx 0$. Final value: at DC the capacitor is open, no current flows in $R_L$, and $v_B(\infty) = V_S$. Time constant: $R_L C_{GS}$. The intuitive method gives at once

$$
v_B(t) = V_S\big(1 - e^{-t/R_L C_{GS}}\big) .
$$

The rising delay is the time at which $v_B = V_{OH}$. Set $V_{OH} = V_S(1 - e^{-t_r/R_LC_{GS}})$, so $e^{-t_r/R_LC_{GS}} = 1 - V_{OH}/V_S = (V_S - V_{OH})/V_S$, and take logarithms:

$$
t_r = -R_L C_{GS}\,\ln\frac{V_S - V_{OH}}{V_S} = R_L C_{GS}\,\ln\frac{V_S}{V_S - V_{OH}} .
$$

The two forms are the same; the second makes it plain that $t_r > 0$, since $V_S/(V_S - V_{OH}) > 1$. This is the general threshold rule of Section 7.5 with start 0, end $V_S$ and threshold $V_{OH}$.

The lecture's numbers are $R_L = 1\ \text{k}\Omega$, $C_{GS} = 0.1$ pF, $V_S = 5$ V and $V_{OH} = 4$ V. Then $R_LC_{GS} = 10^3\cdot10^{-13} = 10^{-10}$ s $= 0.1$ ns and

$$
t_r = 0.1\ \text{ns}\cdot\ln\frac{5}{5 - 4} = 0.1\ \text{ns}\cdot\ln 5 = 0.161\ \text{ns} .
$$

An inverter like this, driving one other inverter, delays its rising output by about 0.16 ns. The lecture stresses that this "absolute foundational calculation" is done, by hand or by a computer tool, for virtually every small subcircuit of a real chip.

### The falling delay

When A rises, X's switch closes. Node B now connects to ground through $R_{ON}$ and to the supply through $R_L$, with $C_{GS}$ from B to ground. Think Thévenin: seen from the capacitor, the network of $V_S$, $R_L$ and $R_{ON}$ is equivalent to

$$
R_{TH} = R_L \parallel R_{ON} = \frac{R_L R_{ON}}{R_L + R_{ON}}, \qquad V_{TH} = V_S\,\frac{R_{ON}}{R_{ON} + R_L} ,
$$

the first from shorting the source and seeing the two resistors in parallel, the second from the voltage divider. Initial value: B had settled high (we assume the previous rise finished), and since the next gate draws no DC current, $v_B(0) = V_S$. Final value: $V_{TH}$, the inverter's static low output. Time constant: $R_{TH}C_{GS}$. So

$$
v_B(t) = V_{TH} + (V_S - V_{TH})\,e^{-t/R_{TH}C_{GS}} ,
$$

and setting $v_B(t_f) = V_{OL}$ gives

$$
t_f = -R_{TH}C_{GS}\,\ln\frac{V_{OL} - V_{TH}}{V_S - V_{TH}} = R_{TH}C_{GS}\,\ln\frac{V_S - V_{TH}}{V_{OL} - V_{TH}} .
$$

This requires $V_{OL} > V_{TH}$: the static low output must itself be a valid 0, which is part of what it means for the inverter to obey the static discipline.

With the lecture's values plus $R_{ON} = 10\ \Omega$ and $V_{OL} = 1$ V: $R_{TH} = 10 \parallel 1000 \approx 10\ \Omega$ and $V_{TH} = 5\cdot10/1010 \approx 0.05$ V, small next to $V_{OL}$. The lecture approximates $V_{TH} \approx 0$, which gives

$$
t_f \approx 10\cdot10^{-13}\cdot\ln\frac{5}{1}\ \text{s} = 1\ \text{ps}\cdot\ln 5 = 1.6\ \text{ps} .
$$

Keeping the exact values ($R_{TH} = 9.901\ \Omega$, $V_{TH} = 0.0495$ V) changes the answer only to 1.63 ps. Falling is a hundred times faster than rising here, because the closed MOSFET's 10 Ω pulls B down far harder than the 1 kΩ pull-up lifts it.

<!-- visual:f7-4 -->

The figure puts the two equivalent circuits next to the waveform of $v_B$. The slow rise towards $V_S$ crosses $V_{OH}$ at $t_r$; the fast fall towards $V_{TH}$ crosses $V_{OL}$ at $t_f$. The vertical axis is shared so that you can see that the fall starts at $V_S$ and ends just above 0, while the rise starts just above 0 and ends at $V_S$.

### The delay is about one time constant

Look at the lecture's two pairs of numbers: $RC = 0.1$ ns and $t_r = 0.16$ ns; $RC = 1$ ps and $t_f = 1.6$ ps. In both cases the delay is the time constant times $\ln 5 \approx 1.6$, and for any reasonable discipline the logarithm is a number of order 1. Hence the lecture's three-second estimate: "Just do the RC and that is a good first approximation." This is the "two numbers you can obtain by observation" promised at the start of Lecture 13: the resistance that drives the node and the capacitance that loads it. Their product is the speed of the circuit.

> **Key idea: gate delay**
>
> The delay of a gate is the time for the RC circuit formed by its driving resistance and its load capacitance to carry the output node past a logic threshold. With start $v(0)$, end $v(\infty)$ and threshold $v^{\ast}$, the delay is $\tau\ln\big[(v(0) - v(\infty))/(v^{\ast} - v(\infty))\big]$, and as a first estimate it is simply $\tau = RC$.

### Which threshold?

The course measures delay to a *valid output level*, $V_{OH}$ or $V_{OL}$. That is the guarantee the static discipline cares about. Two other conventions are common, and each has a reason.

- **The next gate's switching threshold.** Lecture 12 explains the demonstration this way: the second inverter switches when $v_B$ crosses its MOSFET threshold $V_T$. The delay from A to the *switching* of the second stage is then $\tau\ln\big[(v(0) - v(\infty))/(V_T - v(\infty))\big]$. Lab 2 measures exactly this kind of delay (Section 7.10), and the course's quiz on a two-MOSFET buffer adds up such terms stage by stage (Exercise 7.17).
- **The 50% point.** *Beyond the course:* digital datasheets usually quote the *propagation delay* between the instants at which the input and the output cross half of the supply voltage. For a full swing from 0 to $V_S$ through a time constant $\tau$, the output crosses $V_S/2$ at $\tau\ln 2 \approx 0.69\,\tau$. This is the most common single-number summary of a gate's speed because it does not depend on a particular discipline.

All three are the same formula with a different $v^{\ast}$, and all three are within a factor of two or so of $\tau$.

> **Worked example 7.8: a 3.3 V inverter with fan-out 4**
>
> An inverter with $V_S = 3.3$ V, $R_L = 2\ \text{k}\Omega$ and $R_{ON} = 50\ \Omega$ drives four identical gates, each with $C_{GS} = 20$ fF, through a wire with 10 fF of capacitance to ground. The discipline has $V_{OH} = 2.8$ V and $V_{OL} = 0.4$ V.
>
> *Load:* the four gates and the wire are all capacitors from the same node to ground, so they add: $C = 4\cdot20 + 10 = 90$ fF.
>
> *Static low output:* $V_{TH} = 3.3\cdot50/2050 = 0.0805$ V, and $R_{TH} = 2000\parallel50 = 48.78\ \Omega$.
>
> *Rising:* $\tau_r = R_LC = 2000\cdot90\times10^{-15} = 180$ ps. Starting from the true low level 0.0805 V,
>
> $t_r = 180\ \text{ps}\cdot\ln\frac{3.3 - 0.0805}{3.3 - 2.8} = 180\ \text{ps}\cdot\ln 6.439 = 180\ \text{ps}\cdot1.8624 = 335.2\ \text{ps}$.
>
> The lecture's approximation $v_B(0) = 0$ gives $180\ln(3.3/0.5) = 339.7$ ps, 1.3% more: harmless.
>
> *Falling:* $\tau_f = R_{TH}C = 48.78\cdot90\times10^{-15} = 4.390$ ps, and
>
> $t_f = 4.390\ \text{ps}\cdot\ln\frac{3.3 - 0.0805}{0.4 - 0.0805} = 4.390\ \text{ps}\cdot\ln 10.076 = 4.390\ \text{ps}\cdot2.3102 = 10.14\ \text{ps}$.
>
> *50% rising delay:* $180\ln\big[(3.3 - 0.0805)/(3.3 - 1.65)\big] = 180\ln 1.9512 = 120.3$ ps, close to the full-swing estimate $\tau_r\ln2 = 124.8$ ps.
>
> The rising delay is about 33 times the falling delay, the ratio $R_L/R_{TH}$ times a ratio of logarithms.

## 7.9 What sets the speed of a digital circuit

### Delay depends on the context

A striking remark in Lecture 13 is that the delay "is not necessarily just the property of the inverter itself, but it depends on the context". The rising delay contains $R_L$, which belongs to the driving inverter, and $C_{GS}$, which belongs to the gate being driven. Connect the same inverter to ten other inverters and the load is ten gate capacitances in parallel, $10\,C_{GS}$, so the output rises ten times more slowly. In general

$$
C_{\text{load}} = N\,C_{GS} + C_{\text{wire}}, \qquad t \propto R\,C_{\text{load}} ,
$$

where $N$ is the **fan-out** (the number of gate inputs driven) and $C_{\text{wire}}$ is the capacitance of the wiring to ground. Every extra gate on a wire and every extra millimetre of wire makes the wire slower. This is why chip designers count fan-out and wire length carefully, and why large loads, such as an output pin and its circuit-board trace, are driven by specially strong (small-resistance) drivers.

### Why the rise is slow, and why we cannot simply fix it

In a resistor-pull-up inverter, $R_L$ is much larger than $R_{ON}$; it has to be, so that the low output $V_S R_{ON}/(R_{ON} + R_L)$ is close to 0 (Chapter 3). So the rise, through $R_L$, is always slower than the fall, through $R_L\parallel R_{ON} \approx R_{ON}$. Why not make $R_L$ small to speed the rise?

Because of power. Chapter 3 showed that when the output is low, a current $V_S/(R_L + R_{ON})$ flows through the pull-up continuously, dissipating $P = V_S^2/(R_L + R_{ON})$. Halving $R_L$ roughly halves the rising delay but doubles the static power. The two effects cancel in the **power-delay product**, which Lab 2's optional design competition asks students to minimise. With $t_r \approx R_LC\ln\big(V_S/(V_S - V_{OH})\big)$ and $R_L \gg R_{ON}$,

$$
P\,t_r \approx \frac{V_S^2}{R_L}\cdot R_L C\,\ln\frac{V_S}{V_S - V_{OH}} = C\,V_S^2\,\ln\frac{V_S}{V_S - V_{OH}} ,
$$

which does not depend on $R_L$ at all. To make a resistor-pull-up gate both fast and frugal you must reduce $C$ or $V_S$. (Exercise 7.16 works the numbers. Chapter 12 shows how CMOS escapes the static power altogether, and finds that charging capacitors costs energy even then.)

### Delay and the clock

Lecture 12 ties the delay directly to how fast a processor can be clocked. Demo 11 shows the mechanism. At 100 Hz, the square-wave period is so long compared with the gate delay that the waveforms at A, B and C look exactly as the switch models predict. At 3 kHz the same delays are a visible fraction of the period: B's slow rise is plain to see, the output edges are late, and the output's *duty cycle* (the fraction of the period it spends high) has changed.

The duty-cycle change follows from the two delays. Let $d_r$ be the time after A falls for $v_B$ to rise to the second MOSFET's threshold, and $d_f$ the time after A rises for $v_B$ to fall to it. C falls $d_r$ after A falls, and rises $d_f$ after A rises. If A is low for $T/2$ of each period $T$, then C is low for

$$
\frac{T}{2} - d_r + d_f .
$$

With a slow rise and a fast fall ($d_r > d_f$), C's low intervals are shorter than A's, and its high intervals longer by the same amount. The higher the frequency, the larger the change as a fraction of the period. If $T/2$ falls below $d_r$, B never reaches the threshold before A switches back, and the second inverter stops switching altogether.

*Beyond the course:* a synchronous digital system makes this a design rule. Between two clock ticks, a signal must ripple through the longest chain of gates (the *critical path*) and settle. If the path has $k$ stages each with worst-case delay $t_{pd}$, the clock period must satisfy $T \ge k\,t_{pd}$ plus margins, so the maximum clock frequency is about $1/(k\,t_{pd})$. Every factor in $RC$ that the chip designer can shrink raises that limit.

### Experiment with the inverter

The interactive below implements Sections 7.8 and 7.9: the SR-model inverter driving $N$ gates and a wire.

<!-- visual:i7-2 -->

The defaults are those of Worked example 7.8, and the readouts should show $C_{\text{load}} = 90$ fF, $t_r = 335.2$ ps and $t_f = 10.14$ ps. Then experiment. Double the fan-out to 8: the load becomes 170 fF and both delays grow by the factor $170/90$. Raise $R_L$ tenfold: the rise slows tenfold and the static power readout falls tenfold, while their product barely moves. Push $V_{OH}$ up to $V_S$: the rise never reaches it, and the interactive says so instead of printing a number.

### Slow may be better

Lecture 13 ends with a cautionary tale, presented as a true story from a university chip project. The engineers found that their output pins switched slowly, because of the capacitance of the pins and board traces, so they made the driver resistances $R_L$ and $R_{ON}$ very small. The edges became sharp, but spikes appeared on a *neighbouring* pin, large enough to cross $V_{IL}$ into the forbidden region while that pin was supposed to be a steady 0. The cause was a *parasitic* capacitance between adjacent pins: a fast edge on one drives a current $C_P\,dv/dt$ through it into the other. The lecture's demonstration shows the spikes vanishing when the two wires are pulled apart, and again when the driving waveform is made slower: a triangle instead of a square. The "6.002 expert" solution was slower transitions. The detailed model of this **crosstalk** is a first-order circuit too; it belongs to the limits of the lumped abstraction and is treated in Chapter 13.

## 7.10 First-order circuits in the lab

Lab 2 turns this chapter into two measurements on a real 2N7000 MOSFET: the capacitance at a gate node, and the delay of an inverter driving that gate.

### Measuring the gate capacitance

In the first circuit a square wave drives the gate of a MOSFET whose drain has a 100 kΩ pull-up resistor $R_1$ to 5 V. The drain node P is connected to the gate of a second MOSFET M, and an oscilloscope probe watches P. When the first MOSFET turns off, P charges through $R_1$: a first-order rising step response. The capacitance $C_P$ at P is not just the gate capacitance of M: the oscilloscope's input capacitance and the wiring are in parallel with it, and capacitors in parallel add. The oscilloscope also loads P with its input resistance $R_2$.

So the honest model of P while the first MOSFET is off is the network of Pre-Lab Exercise 2-3: the source $V_I = 5$ V, then $R_1$ in series, then $R_2$ in parallel with $C_P$. Its Thévenin equivalent, seen from $C_P$, has $V_{TH} = V_I R_2/(R_1 + R_2)$ and $R_{TH} = R_1\parallel R_2$, so the response is a rise towards $V_{TH}$ with $\tau = (R_1\parallel R_2)\,C_P$.

The handout suggests measuring $\tau$ from the *initial slope* of the trace. By the tangent property of Section 7.5, that slope is (final value minus initial value)$/\tau$; with a final value near 5 V and an initial value near 0 it is about $5/\tau$. Draw the tangent at the start of the rise, see where it reaches the final level, and that time is $\tau$. (Fitting the whole curve, as in Section 7.5, is more accurate; the initial-slope method is quick and needs no calculator.)

The falling response is also first-order, but its time constant involves the tiny $R_{ON}$ and is too short to measure well, which is why the lab works with the rise.

> **Worked example 7.9: a gate capacitance, and the delay it causes**
>
> The oscilloscope has input resistance $R_2 = 10\ \text{M}\Omega$ and input capacitance 15 pF, as the lab handout assumes. The pull-up is $R_1 = 100\ \text{k}\Omega$ from 5 V. Suppose that on your scope the tangent at the start of the rise reaches the final level after 4.2 μs.
>
> *Thévenin seen by $C_P$:* $V_{TH} = 5\cdot\dfrac{10}{10.1} = 4.950$ V and $R_{TH} = \dfrac{100\ \text{k}\Omega\cdot10\ \text{M}\Omega}{10.1\ \text{M}\Omega} = 99.01\ \text{k}\Omega$. The scope's resistance changes things by only 1%, but its capacitance will matter much more.
>
> *Capacitance:* $\tau = 4.2\ \mu\text{s}$ (equivalently an initial slope of $4.950/4.2 = 1.18$ V/μs), so $C_P = \tau/R_{TH} = 4.2\times10^{-6}/99\,010 = 42.42$ pF. Removing the scope's 15 pF leaves $27.42$ pF for the gate of M plus wiring.
>
> *Delay without the probe:* in the delay circuit the scope is moved away from P, so P sees only $R_1$ and $27.42$ pF: $\tau' = 100\ \text{k}\Omega\cdot27.42\ \text{pF} = 2.742\ \mu\text{s}$, rising towards 5 V. If M's threshold is $V_T = 2.1$ V, M switches (and the inverter pair's output begins to fall) after
>
> $t = \tau'\ln\frac{5 - 0}{5 - 2.1} = 2.742\ \mu\text{s}\cdot\ln 1.7241 = 2.742\ \mu\text{s}\cdot0.5447 = 1.494\ \mu\text{s}$.
>
> This is Pre-Lab Exercise 2-4's formula, the time for a first-order rise to reach a threshold, applied to measured parameters, and the post-lab asks you to compare it with the delay you measure directly.

<!-- visual:f7-5 -->

The figure shows what the scope trace of this example looks like: the rising exponential at P, its tangent at $t = 0$ reaching the final level at $\tau = 4.2$ μs, and the 63% level that the curve itself crosses at the same time. Use whichever is easier to read on your screen; if they disagree noticeably, the circuit is not behaving as a first-order system or the final value has been misread.

### What can go wrong

- **The probe is part of the circuit.** A 15 pF probe on a node whose own capacitance is a few tens of pF changes the time constant by tens of percent. Always ask whether you are measuring the circuit or the circuit plus the instrument, and correct for the instrument as Worked example 7.9 does.
- **The final value is not the supply.** With the probe's resistance, or with a MOSFET that is not fully off, the rise heads for a level below $V_S$. Using $V_S$ in the formulas then biases $\tau$.
- **The MOSFET's capacitance is not constant.** Real gate capacitance depends on the gate voltage, because the channel forms only above threshold. The constant $C_{GS}$ is the course's linear model of a nonlinear reality; it is good enough to predict delays to tens of percent, which is what the lab checks.

## 7.11 Exercises

1. **(Concept)** (a) A capacitor holds $+q$ on one plate and $-q$ on the other. Explain why it obeys the lumped matter discipline, and what would go wrong if each plate were modelled as a separate element. (b) A switch closes in a circuit of resistors, constant sources and one capacitor. Which of these can change abruptly at that instant: the capacitor voltage, the capacitor current, a resistor's voltage, the energy stored in the capacitor? (c) Why does a capacitor behave as an open circuit in DC steady state? (d) The fan-out of an inverter is doubled. What happens to its rising delay, and why?
2. **(Computation)** A capacitor has plates of area 4 cm² separated by 0.05 mm of a dielectric with relative permittivity 2.2. Find its capacitance, and the charge and energy it holds at 12 V.
3. **(Computation)** A capacitor $C_1 = 4\ \mu\text{F}$ is in series with the parallel combination of $C_2 = 2\ \mu\text{F}$ and $C_3 = 10\ \mu\text{F}$. All are uncharged when a 9 V source is connected across the whole network and left until nothing changes. Find the equivalent capacitance, the voltage across $C_1$ and across the parallel pair, the charge on each capacitor, and the total stored energy computed two ways.
4. **(Proof)** (a) Derive the parallel and series combination rules for capacitors from KCL, KVL and the element law. (b) Two 1 μF capacitors in series have voltages $v_1(0) = 2$ V and $v_2(0) = -2$ V. Show that the pair obeys $dv/dt = i/C_{\text{series}}$ for its total voltage, but that it is *not* equivalent to a single 0.5 μF capacitor in every respect. (Hint: compare stored energies.)
5. **(Computation)** The voltage across a 10 nF capacitor rises linearly from 0 to 4 V in 2 μs and then falls linearly back to 0 in another 2 μs. Sketch the current, give its values, and find the stored energy at the peak. Where does that energy go during the fall?
6. **(Computation)** In the circuit of Section 7.3, $R = 4.7\ \text{k}\Omega$, $C = 100$ nF, the capacitor holds $V_0 = 8$ V at $t = 0$, and $v_I = 2$ V for $t \ge 0$. Find $\tau$, $v_C(t)$, the time at which $v_C = 3$ V, the current $i_C(0^+)$, and the energy the capacitor loses.
7. **(Proof)** (a) Solve $RC\,v' + v = V_I$, $v(0) = V_0$, by multiplying through by the integrating factor $e^{t/\tau}$, and check that you obtain the result of Section 7.4. (b) Prove that the tangent to the step response at *any* time $t_1$ reaches the final value at $t_1 + \tau$. (c) Prove that the time a step response takes to go from level $v_a$ to level $v_b$ depends only on $\tau$ and the ratio of the gaps $(v_a - v(\infty))/(v_b - v(\infty))$.
8. **(Computation)** A capacitor discharges through $R = 20\ \text{k}\Omega$ towards 0 V. An oscilloscope gives $v(0) = 5.00$ V, $v(1\ \text{ms}) = 3.03$ V and $v(3\ \text{ms}) = 1.12$ V. Estimate $\tau$ from each of the two later readings, check that the three points lie on a straight line on a logarithmic plot, and estimate $C$.
9. **(Computation)** A current source $I_0 = 2$ mA, a resistor $R = 5\ \text{k}\Omega$ and a capacitor $C = 1\ \mu\text{F}$ are all connected in parallel; the source is switched on at $t = 0$, when the capacitor holds 3 V. Use the intuitive method to find $v_C(t)$, the time at which it reaches 9 V, and the change in stored energy.
10. **(Computation)** (Adapted from Spring 2007 Quiz 2.) A step source $V u(t)$ with $V = 10$ V is connected through $R_2 = 1\ \text{k}\Omega$ to a node from which $R_1 = 4\ \text{k}\Omega$ and $C = 0.25\ \mu\text{F}$ both run to ground. The capacitor holds 2 V at $t = 0^-$. Find $v_C(t)$ by Thévenin and the intuitive method, the capacitor current at $t = 0^+$, $v_C$ at $t = 0.2$ ms, and the time at which $v_C = 7$ V.
11. **(Computation and concept)** (Adapted from Fall 2004 Quiz 2.) A 5 V source charges an initially empty $C = 1\ \mu\text{F}$ through a switch and $R = 1\ \text{k}\Omega$. The switch is closed for $0 \le t < t_1 = 3$ ms and then opened. (a) Find $v_C(t)$ for all $t \ge 0$ if the capacitor is ideal. (b) Real capacitors leak. Repeat with a 1 MΩ leakage resistance across the capacitor, and find $v_C$ one second after the switch opens. What does this say about using a capacitor as a memory?
12. **(Computation)** A ramp $v_I = \alpha t$ with $\alpha = 2$ V/ms drives an initially empty RC circuit with $R = 10\ \text{k}\Omega$ and $\tau = 50\ \mu\text{s}$. Find the output and the input at $t = 200\ \mu\text{s}$, the steady lag in volts and in time, and the capacitor current once the transient has died away.
13. **(Derivation)** (a) Show in two ways that the impulse response of the RC circuit, for an impulse of area $\Lambda$, is $(\Lambda/\tau)e^{-t/\tau}$: by integrating the circuit equation across $t = 0$, and by differentiating the step response. (b) A pulse of 20 V lasting 5 μs is applied to an empty RC circuit with $\tau = 1$ ms. Compare the exact response with the impulse prediction at the end of the pulse and at $t = 1$ ms.
14. **(Application)** An inverter with $V_S = 5$ V, $R_L = 5\ \text{k}\Omega$ and $R_{ON} = 100\ \Omega$ drives three gates with $C_{GS} = 50$ fF each (ignore wiring). The discipline has $V_{OH} = 4.5$ V and $V_{OL} = 0.5$ V. Find $t_r$ (exactly, and with the approximation $v_B(0) = 0$), $t_f$, and the 50% rising delay.
15. **(Application)** (Adapted from Fall 2000 Final Exam.) A new switch device has drain-source resistance 2 kΩ when on but 40 kΩ (not infinite) when off. It is used in an inverter with a 10 kΩ pull-up to 5 V, driving a 1 pF load. (a) Find the static low output. (b) The input switches from high to low at $t = 0$. Find the time for the output to reach $V_{OH} = 3.5$ V. (c) What happens if $V_{OH} = 4.2$ V?
16. **(Application)** (Adapted from Lab 2, Pre-Lab Exercise 2-5.) A pull-up inverter with $V_S = 5$ V and $R_{ON} = 2\ \Omega$ drives $C_L = 50$ pF. The discipline requires $V_{OL} \le 0.1$ V and $V_{OH} = 4.8$ V. (a) Find the smallest allowed $R_L$. (b) For $R_L = 1\ \text{k}\Omega$ and $R_L = 10\ \text{k}\Omega$, find the rising delay (from 0 V), the static power when the output is low, and their product. (c) Explain the result with a formula.
17. **(Application)** (Adapted from Spring 2007 Quiz 2.) A buffer is two SR-model inverters in a chain, M1 then M2, each with $R_L = 1\ \text{k}\Omega$ to $V_S = 5$ V, $R_{ON} = 10\ \Omega$, $V_T = 1$ V and $C_{GS} = 0.1$ pF. The buffer is driven from a source of Thévenin resistance 2 kΩ whose voltage steps from 0 to 5 V at $t = 0$; the buffer's output node C drives a load of 0.1 pF. Find (a) the time $t_1$ at which M1 turns on, (b) the further time $t_2$ until M2 turns off, (c) the further time $t_3$ until the output reaches $V_{OH} = 4$ V, and the total delay of the buffer.

### Solutions

> **Solution 7.1**
>
> (a) The discipline requires that the net charge inside an element's boundary not change. If the boundary encloses both plates, the net charge is $q + (-q) = 0$ at all times, so its derivative is zero, and KCL holds at the terminals: the current into one terminal equals the current out of the other. A single plate, taken as an element, would contain net charge $q(t)$, which changes whenever current flows, so it would violate the discipline and KCL could not be applied to it.
>
> (b) Only the capacitor voltage is guaranteed continuous (Theorem 7.1), since all currents are finite. The stored energy $\tfrac12 Cv_C^2$ is a function of $v_C$, so it cannot jump either. The capacitor current and the resistor voltages and currents can jump, as $i_C$ and $i_1$ do in Worked example 7.5.
>
> (c) In DC steady state nothing changes, so $dv_C/dt = 0$ and $i_C = C\,dv_C/dt = 0$: a branch that carries no current whatever its voltage is an open circuit.
>
> (d) The load is $N C_{GS}$ (plus wiring); doubling $N$ roughly doubles the load capacitance, so it doubles the time constant $R_L C$ and hence the rising delay, which is $\tau$ times a logarithm that does not depend on $C$. If wiring capacitance is included, the delay grows by the factor $(2NC_{GS} + C_{\text{wire}})/(NC_{GS} + C_{\text{wire}})$, slightly less than 2.

> **Solution 7.2**
>
> $A = 4\ \text{cm}^2 = 4\times10^{-4}\ \text{m}^2$ and $d = 5\times10^{-5}$ m. So
>
> $C = \frac{2.2\cdot8.854\times10^{-12}\cdot4\times10^{-4}}{5\times10^{-5}} = 1.558\times10^{-10}\ \text{F} \approx 155.8\ \text{pF}$.
>
> At 12 V: $q = Cv = 1.558\times10^{-10}\cdot12 = 1.870\times10^{-9}$ C $= 1.870$ nC, and $E = \tfrac12 Cv^2 = \tfrac12\cdot1.558\times10^{-10}\cdot144 = 1.122\times10^{-8}$ J, about 11.2 nJ.

> **Solution 7.3**
>
> Parallel pair: $C_2 + C_3 = 12\ \mu\text{F}$. In series with $C_1$: $C_{\text{eq}} = \dfrac{4\cdot12}{4 + 12} = 3\ \mu\text{F}$.
>
> All started uncharged, so the same charge flowed through the series chain: $q = C_{\text{eq}}\cdot9 = 27\ \mu\text{C}$. This is the charge on $C_1$ and the *total* charge on the parallel pair.
>
> Voltages: $v_1 = 27/4 = 6.75$ V and $v_{23} = 27/12 = 2.25$ V; they add to 9 V, as KVL requires.
>
> Charges in the pair: $q_2 = 2\cdot2.25 = 4.5\ \mu\text{C}$ and $q_3 = 10\cdot2.25 = 22.5\ \mu\text{C}$, adding to 27 μC.
>
> Energy: $\tfrac12C_{\text{eq}}\cdot9^2 = \tfrac12\cdot3\times10^{-6}\cdot81 = 121.5\ \mu\text{J}$. Element by element: $\tfrac12\cdot4\times10^{-6}\cdot6.75^2 + \tfrac12\cdot12\times10^{-6}\cdot2.25^2 = 91.125 + 30.375 = 121.5\ \mu\text{J}$. They agree.

> **Solution 7.4**
>
> (a) *Parallel:* both capacitors have voltage $v$. KCL at the top node gives $i = i_1 + i_2 = C_1 v' + C_2 v' = (C_1 + C_2)v'$, the law of one capacitor $C_1 + C_2$; and the initial voltages are automatically equal, since they are the same $v$. *Series:* both carry the same current $i$ (KCL at the middle node, which has only these two branches). KVL gives $v = v_1 + v_2$, so $v' = v_1' + v_2' = i/C_1 + i/C_2$, which is $i = C_{\text{series}}v'$ with $1/C_{\text{series}} = 1/C_1 + 1/C_2$.
>
> (b) The derivation in (a) used only $i$, so the total voltage of the pair indeed obeys $v' = i/C_{\text{series}}$, with $C_{\text{series}} = 0.5\ \mu\text{F}$. But at $t = 0$ the total voltage is $v = 2 + (-2) = 0$, so the "equivalent" 0.5 μF capacitor would hold zero energy, while the pair actually stores $\tfrac12\cdot10^{-6}\cdot2^2 + \tfrac12\cdot10^{-6}\cdot(-2)^2 = 4\ \mu\text{J}$. The pair also has a charge of $-q_1 + q_2 = -2 - 2 = -4\ \mu\text{C}$ trapped on the middle node, invisible at the terminals. The series rule describes the terminal behaviour of *changes*, but replacing the pair by one capacitor is fully valid only when the initial charges are consistent with a single element, for example when both start uncharged.

> **Solution 7.5**
>
> Rising: $dv/dt = 4/(2\times10^{-6}) = 2\times10^6$ V/s, so $i = 10^{-8}\cdot2\times10^6 = 0.02$ A $= 20$ mA. Falling: $dv/dt = -2\times10^6$ V/s, so $i = -20$ mA. The current is a square wave: $+20$ mA for 2 μs, then $-20$ mA for 2 μs.
>
> At the peak $E = \tfrac12\cdot10^{-8}\cdot4^2 = 8\times10^{-8}$ J $= 80$ nJ. During the fall the current is negative, so $p = vi < 0$: the capacitor *delivers* power, returning the 80 nJ to whatever drives it. An ideal capacitor dissipates nothing.

> **Solution 7.6**
>
> $\tau = 4.7\times10^3\cdot10^{-7} = 4.7\times10^{-4}$ s $= 470\ \mu\text{s}$. Initial 8 V, final 2 V: $v_C(t) = 2 + 6e^{-t/470\,\mu\text{s}}$ V.
>
> For $v_C = 3$ V: $6e^{-t/\tau} = 1$, so $t = \tau\ln6 = 470\cdot1.7918 = 842.1\ \mu\text{s}$.
>
> $i_C(0^+) = (V_I - V_0)/R = (2 - 8)/4700 = -1.277$ mA, negative because the capacitor is discharging.
>
> Energy: $\tfrac12C(8^2 - 2^2) = \tfrac12\cdot10^{-7}\cdot60 = 3\ \mu\text{J}$ is lost by the capacitor (it goes partly into the resistor as heat and partly into the source).

> **Solution 7.7**
>
> (a) Divide by $RC = \tau$: $v' + v/\tau = V_I/\tau$. Multiply by $e^{t/\tau}$: the left side is $e^{t/\tau}v' + e^{t/\tau}v/\tau = \frac{d}{dt}\big(e^{t/\tau}v\big)$. So $\frac{d}{dt}\big(e^{t/\tau}v\big) = \frac{V_I}{\tau}e^{t/\tau}$. Integrate from 0 to $t$: $e^{t/\tau}v(t) - V_0 = V_I\big(e^{t/\tau} - 1\big)$. Multiply by $e^{-t/\tau}$: $v(t) = V_I + (V_0 - V_I)e^{-t/\tau}$, the same result.
>
> (b) Write $v(t) = V_I + Ge^{-t/\tau}$ with $G = V_0 - V_I$. At $t_1$ the value is $V_I + Ge^{-t_1/\tau}$ and the slope is $-(G/\tau)e^{-t_1/\tau}$. The tangent line is $\ell(t) = V_I + Ge^{-t_1/\tau} - (G/\tau)e^{-t_1/\tau}(t - t_1)$. Setting $\ell(t) = V_I$ gives $Ge^{-t_1/\tau}\big[1 - (t - t_1)/\tau\big] = 0$, so (for $G \ne 0$) $t = t_1 + \tau$.
>
> (c) The response reaches $v_a$ when $e^{-t_a/\tau} = (v_a - V_I)/G$ and $v_b$ when $e^{-t_b/\tau} = (v_b - V_I)/G$. Dividing, $e^{-(t_b - t_a)/\tau} = (v_b - V_I)/(v_a - V_I)$, so $t_b - t_a = \tau\ln\big[(v_a - V_I)/(v_b - V_I)\big]$. The starting value $V_0$ has cancelled: only $\tau$ and the gap ratio matter. (This is why the 10%-to-90% rise time is $\tau\ln 9$ for every step response.)

> **Solution 7.8**
>
> From the reading at 1 ms: $\tau = 1\ \text{ms}/\ln(5.00/3.03) = 1/0.50088 = 1.9965$ ms. From the reading at 3 ms: $\tau = 3\ \text{ms}/\ln(5.00/1.12) = 3/1.49611 = 2.0052$ ms.
>
> On a logarithmic plot: $\ln5.00 = 1.6094$, $\ln3.03 = 1.1086$, $\ln1.12 = 0.1133$. The slope from 0 to 1 ms is $-0.5009$ per ms and from 1 ms to 3 ms is $(0.1133 - 1.1086)/2 = -0.4976$ per ms. These agree to within the precision of the readings, so the points lie on a line of slope about $-0.50$ per ms, and $\tau \approx 2.0$ ms.
>
> $C = \tau/R \approx 2.0\times10^{-3}/2\times10^{4} = 1.0\times10^{-7}$ F $= 0.1\ \mu\text{F}$. (The readings are consistent with $5e^{-t/2\,\text{ms}}$ rounded to the scope's resolution: $5e^{-0.5} = 3.033$ and $5e^{-1.5} = 1.116$.)

> **Solution 7.9**
>
> Initial value: $v_C(0^+) = 3$ V. Final value: with $C$ open, all of $I_0$ flows in $R$, so $v_C(\infty) = I_0R = 2\ \text{mA}\cdot5\ \text{k}\Omega = 10$ V. Time constant: with the current source set to zero (open), the capacitor sees $R$ alone, so $\tau = RC = 5$ ms. Hence $v_C(t) = 10 + (3 - 10)e^{-t/5\,\text{ms}} = 10 - 7e^{-t/5\,\text{ms}}$ V.
>
> For 9 V: $7e^{-t/\tau} = 1$, so $t = 5\ln7 = 9.730$ ms.
>
> Energy change: $\tfrac12\cdot10^{-6}(10^2 - 3^2) = 45.5\ \mu\text{J}$ gained by the capacitor.

> **Solution 7.10**
>
> Thévenin seen by $C$ for $t > 0$: $V_{TH} = 10\cdot\dfrac{4}{1 + 4} = 8$ V and $R_{TH} = 1\ \text{k}\Omega\parallel4\ \text{k}\Omega = 0.8\ \text{k}\Omega$, so $\tau = 800\cdot0.25\times10^{-6} = 0.2$ ms.
>
> Initial 2 V, final 8 V: $v_C(t) = 8 - 6e^{-t/0.2\,\text{ms}}$ V.
>
> At $t = 0^+$ the capacitor is a 2 V source. The current from the step source through $R_2$ is $(10 - 2)/1000 = 8$ mA; the current down $R_1$ is $2/4000 = 0.5$ mA; KCL leaves $i_C(0^+) = 7.5$ mA. Check: $C\,dv_C/dt(0^+) = 0.25\times10^{-6}\cdot6/(0.2\times10^{-3}) = 7.5$ mA.
>
> At $t = 0.2$ ms $= \tau$: $8 - 6e^{-1} = 5.793$ V. For 7 V: $6e^{-t/\tau} = 1$, so $t = 0.2\ln6 = 0.3584$ ms.

> **Solution 7.11**
>
> (a) For $0 \le t < 3$ ms: $\tau = 1$ ms, start 0, end 5 V, so $v_C = 5(1 - e^{-t/1\,\text{ms}})$ V. At $t_1 = 3\tau$: $v_C = 5(1 - e^{-3}) = 4.751$ V. For $t \ge t_1$ the switch is open and an ideal capacitor has no path through which to discharge: $i_C = 0$, so $v_C = 4.751$ V forever. The capacitor *remembers* the voltage it held when the switch opened.
>
> (b) While the switch is closed, the capacitor sees 5 V through 1 kΩ with 1 MΩ across it: $V_{TH} = 5\cdot10^6/(1.001\times10^6) = 4.995$ V and $R_{TH} = 1\ \text{k}\Omega\parallel1\ \text{M}\Omega = 999.0\ \Omega$, so $\tau = 0.999$ ms. Then $v_C(3\ \text{ms}) = 4.995(1 - e^{-3/0.999}) = 4.747$ V, barely different. After the switch opens, the capacitor discharges through 1 MΩ with $\tau_2 = 10^6\cdot10^{-6} = 1$ s: $v_C = 4.747\,e^{-(t - 3\,\text{ms})/1\,\text{s}}$. One second later it holds $4.747e^{-1} = 1.746$ V.
>
> A capacitor is a memory only for times short compared with its leakage time constant. One millisecond after opening, the voltage is still 4.742 V; one second later the stored "1" has decayed below many logic thresholds. Real memories built on capacitors must therefore be *refreshed* periodically.

> **Solution 7.12**
>
> $\alpha = 2\ \text{V/ms} = 2000$ V/s and $\tau = 5\times10^{-5}$ s. At $t = 2\times10^{-4}$ s:
>
> $v_C = 2000\big(2\times10^{-4} - 5\times10^{-5}\big) + 2000\cdot5\times10^{-5}\,e^{-4} = 0.3 + 0.1\cdot0.01832 = 0.3018\ \text{V}$,
>
> while the input is $2000\cdot2\times10^{-4} = 0.4$ V. The steady lag is $\alpha\tau = 0.1$ V, or $\tau = 50\ \mu\text{s}$ in time. $C = \tau/R = 5\times10^{-5}/10^4 = 5$ nF, so the steady capacitor current is $C\alpha = 5\times10^{-9}\cdot2000 = 10^{-5}$ A $= 10\ \mu\text{A}$; it flows through $R$ and drops $10\ \mu\text{A}\cdot10\ \text{k}\Omega = 0.1$ V, the lag.

> **Solution 7.13**
>
> (a) *Integrating across zero:* $\int_{0^-}^{0^+}(RC\,v' + v)\,dt = \int_{0^-}^{0^+}\Lambda\delta\,dt$ gives $RC\,[v(0^+) - 0] + 0 = \Lambda$, so $v(0^+) = \Lambda/\tau$; for $t > 0$ the input is zero and the zero-input response is $(\Lambda/\tau)e^{-t/\tau}$. *Differentiating:* the response to the step $\Lambda u(t)$ is $\Lambda(1 - e^{-t/\tau})$, and the impulse is its derivative, so by Theorem 7.4 read backwards the impulse response is $\frac{d}{dt}\Lambda(1 - e^{-t/\tau}) = (\Lambda/\tau)e^{-t/\tau}$.
>
> (b) Area $\Lambda = 20\cdot5\times10^{-6} = 10^{-4}$ V·s, so the impulse model gives $\Lambda/\tau = 0.1$ V at the end of the pulse and $0.1e^{-1} = 0.03679$ V at 1 ms. Exactly: at the end of the pulse $20(1 - e^{-0.005}) = 0.09975$ V, and afterwards $0.09975\,e^{-(t - 5\,\mu\text{s})/1\,\text{ms}}$, which at 1 ms is $0.09975e^{-0.995} = 0.03688$ V. The model is within 0.25% at both times.

> **Solution 7.14**
>
> Load $C = 3\cdot50 = 150$ fF. Low level $V_{TH} = 5\cdot100/5100 = 0.0980$ V and $R_{TH} = 5000\parallel100 = 98.04\ \Omega$.
>
> Rising: $\tau_r = 5000\cdot150\times10^{-15} = 750$ ps. Exactly, $t_r = 750\ln\big[(5 - 0.0980)/(5 - 4.5)\big] = 750\ln9.804 = 750\cdot2.2828 = 1712$ ps. With $v_B(0) = 0$: $750\ln10 = 1727$ ps.
>
> Falling: $\tau_f = 98.04\cdot150\times10^{-15} = 14.71$ ps, and $t_f = 14.71\ln\big[(5 - 0.0980)/(0.5 - 0.0980)\big] = 14.71\ln12.195 = 14.71\cdot2.5010 = 36.78$ ps.
>
> 50% rising: $750\ln\big[(5 - 0.0980)/(5 - 2.5)\big] = 750\ln1.9608 = 505.0$ ps.

> **Solution 7.15**
>
> (a) With the device on, the output is a divider between the 10 kΩ pull-up and 2 kΩ: $V_{\text{low}} = 5\cdot2/12 = 0.833$ V.
>
> (b) After the input falls, the device is a 40 kΩ resistor. Thévenin seen by the load: $V_{TH} = 5\cdot40/50 = 4$ V and $R_{TH} = 10\parallel40 = 8\ \text{k}\Omega$, so $\tau = 8\times10^3\cdot10^{-12} = 8$ ns. The output rises from 0.833 V towards 4 V; it reaches 3.5 V at $t = 8\ln\big[(4 - 0.833)/(4 - 3.5)\big] = 8\ln6.333 = 8\cdot1.8458 = 14.77$ ns.
>
> (c) The final value is 4 V, so the output never reaches 4.2 V. The rising delay is infinite: this inverter cannot meet a discipline with $V_{OH} = 4.2$ V at all, a failure of its *static* behaviour that shows up in the dynamic calculation as a logarithm of a negative number.

> **Solution 7.16**
>
> (a) The low output is $5R_{ON}/(R_L + R_{ON}) \le 0.1$, i.e. $R_L + 2 \ge 100$, so $R_L \ge 98\ \Omega$.
>
> (b) $\ln\big(5/(5 - 4.8)\big) = \ln25 = 3.2189$. For $R_L = 1\ \text{k}\Omega$: $t_r = 1000\cdot50\times10^{-12}\cdot3.2189 = 160.9$ ns; $P = 25/1002 = 24.95$ mW; $Pt_r = 4.016$ nJ. For $R_L = 10\ \text{k}\Omega$: $t_r = 1.609\ \mu\text{s}$; $P = 25/10\,002 = 2.4995$ mW; $Pt_r = 4.023$ nJ.
>
> (c) $Pt_r = \dfrac{V_S^2}{R_L + R_{ON}}R_LC\ln\dfrac{V_S}{V_S - V_{OH}} \approx C\,V_S^2\ln\dfrac{V_S}{V_S - V_{OH}} = 50\times10^{-12}\cdot25\cdot3.2189 = 4.024$ nJ when $R_L \gg R_{ON}$. Changing $R_L$ trades speed for power one-for-one; the product is set by $C$, $V_S$ and the discipline.

> **Solution 7.17**
>
> (a) The gate of M1 charges from 0 towards 5 V through 2 kΩ with $\tau_1 = 2000\cdot0.1\times10^{-12} = 0.2$ ns. M1 turns on when it reaches $V_T = 1$ V: $t_1 = 0.2\ln\big(5/(5 - 1)\big) = 0.2\cdot0.2231 = 0.04463$ ns $= 44.63$ ps.
>
> (b) Node B (the gate of M2) was at 5 V. With M1 on it falls towards $V_{TH} = 5\cdot10/1010 = 0.0495$ V through $R_{TH} = 1000\parallel10 = 9.901\ \Omega$, so $\tau_2 = 9.901\cdot0.1\times10^{-12} = 0.990$ ps. M2 turns off when B falls to 1 V: $t_2 = 0.990\ln\big[(5 - 0.0495)/(1 - 0.0495)\big] = 0.990\ln5.208 = 0.990\cdot1.6503 = 1.634$ ps.
>
> (c) Node C was at M2's low level, 0.0495 V. With M2 off it rises towards 5 V through 1 kΩ into 0.1 pF, $\tau_3 = 0.1$ ns, reaching 4 V after $t_3 = 0.1\ln\big[(5 - 0.0495)/(5 - 4)\big] = 0.1\cdot1.5995 = 0.15995$ ns $= 159.95$ ps.
>
> Total: $44.63 + 1.634 + 159.95 = 206.2$ ps. The slow stages are the ones that charge through large resistances (the source's 2 kΩ and M2's 1 kΩ pull-up); the pull-down of B through 10 Ω contributes under 1%.

## 7.12 Summary

A capacitor stores charge in proportion to its voltage, $q = Cv$, and its element law $i = C\,dv/dt$ makes circuit equations into differential equations. It obeys the lumped matter discipline because its two plates carry equal and opposite charges. It stores energy $\tfrac12Cv^2$ and so remembers its past: its voltage is the *state* of the circuit, it cannot jump while currents are finite, and at DC it is an open circuit. MOSFETs contain one, $C_{GS}$, and that is why gates have delay.

Any first-order circuit reduces, by Thévenin, to a source and a resistor driving the capacitor, with equation $RC\,v_C' + v_C = v_I$. The method of homogeneous and particular solutions gives the step response $v_C = V_I + (V_0 - V_I)e^{-t/\tau}$ with $\tau = RC$, and the solution is unique. In practice you read it off the circuit: initial value from continuity, final value with the capacitor open, $\tau = R_{TH}C$. Ramps and impulses follow from the step response by integration and differentiation, and the total response is the sum of the zero-state and zero-input responses.

Gate delay is the time for such an RC response to cross a logic threshold, and it is roughly one time constant of the driving resistance and the load capacitance.

- $q = Cv$, $C = \varepsilon A/d$, $i = C\,dv/dt$, $E = \tfrac12Cv^2$; parallel capacitances add, series ones add reciprocally.
- Capacitor voltage is continuous (unless an impulse flows); at DC a capacitor is an open circuit.
- Step response: $x(t) = x(\infty) + (x(0^+) - x(\infty))e^{-t/\tau}$ for every variable, with $\tau = R_{TH}C$.
- After $\tau$ the response is 63% complete, after $5\tau$ more than 99%; the tangent at any time reaches the final value one $\tau$ later.
- Time to reach a threshold $v^{\ast}$: $\tau\ln\big[(v(0) - v(\infty))/(v^{\ast} - v(\infty))\big]$.
- Ramp response trails the input by $\tau$; impulse response is $(\Lambda/\tau)e^{-t/\tau}$; total response = ZSR + ZIR.
- Inverter delays: $t_r = R_LC\ln\big[V_S/(V_S - V_{OH})\big]$ and $t_f = R_{TH}C\ln\big[(V_S - V_{TH})/(V_{OL} - V_{TH})\big]$ with $R_{TH} = R_L\parallel R_{ON}$; load $C = NC_{GS} + C_{\text{wire}}$.
- For a pull-up inverter, speed and static power trade off: the power-delay product is about $CV_S^2\ln\big[V_S/(V_S - V_{OH})\big]$.

## Sources

- MIT OpenCourseWare, 6.002 Circuits and Electronics, Spring 2007, Anant Agarwal and Jeffrey Lang: [course home page](https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/).
- Lecture 12 transcript and slides, "Capacitors and First-Order Systems": the inverter-pair demonstration, the MOSFET gate capacitance, the ideal linear capacitor and the lumped matter discipline, energy storage, the node equation of the RC circuit and its solution by homogeneous and particular solutions.
- Lecture 13 transcript and slides, "Digital Circuit Speed": the intuitive method, rising and falling inverter delays with the numerical example, delay versus time constant, fan-out, and the "slow may be better" crosstalk story.
- Lecture 14 transcript (state and memory): zero-state and zero-input responses and their superposition; the remark that ramp and impulse inputs are treated in recitation.
- Demo 26 (RC response for various initial and final conditions) and Demos 11, 11A and 11B (gate delay in cascaded inverters, frequency dependence, duty-cycle change, RC circuit driven by a square wave).
- Lab 2, "MOSFET inverting amplifiers and first-order circuits": Pre-Lab Exercises 2-3, 2-4 and 2-5 and In-Lab Exercises 2-4 and 2-5 on measuring gate capacitance from an initial slope and predicting inverter delay; Exercise 7.16 is adapted from the power-delay design competition.
- Homework 8 (first-order circuits); Spring 2007 Quiz 2 (capacitor current after a switch closes, capacitor voltage after a step, the two-MOSFET buffer delay problem; Exercises 7.10 and 7.17 are adapted from it); Fall 2004 Quiz 2 (switched RC pulse; Exercise 7.11 is adapted from it); Spring 2004 Quiz 2 (dynamic response of an inverter with fan-out N); Spring 2007 Final Exam (time constants of first-order networks); Fall 2000 Final Exam (an inverter with a leaky switch device driving a capacitive load; Exercise 7.15 is adapted from it).
- Supplementary (beyond the course): the oxide relative permittivity in Worked example 7.1(b), the 50% propagation-delay convention, and the critical-path clocking rule in Section 7.9 are standard engineering background, not course content.
