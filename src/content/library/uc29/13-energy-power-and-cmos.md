## 13.1 A chip that needs a power station

Up to now this course has been obsessed with *speed*: how fast a gate can switch, what a waveform looks like, how a circuit responds to frequency. Lecture 22 of 6.002 changes the question. Speed is cheap to want and expensive to pay for. What really fixes the size and weight of a phone or a laptop is, by and large, its battery, and the battery is sized by how much power the electronics burn.

To see how fast naive design runs into trouble, take the gate of Chapter 3: an NFET switch pulled up to the supply $V_S$ by a resistor $R_L$. The lecture hands out the following numbers and asks you to find out what a chip built from such gates would consume:

- $10^8$ gates on one chip (the lecture quotes a leading-edge process that can place tens of millions of gates on a chip about two centimetres on a side);
- a clock frequency of $f = 1$ GHz $= 10^9$ Hz;
- a load capacitance $C = 0.1$ fF $= 10^{-16}$ F for each gate (the input capacitance of the gates it drives, plus the wire);
- a supply $V_S = 5$ V and a pull-up resistor $R_L = 10\ \text{k}\Omega$.

By the end of Section 13.5 you will have computed that such a chip would dissipate about 125 kW in standby, plus 250 W more when it switches. The first number is not a design, it is a joke; the second is merely very hot. Lecture 23 then removes the 125 kW completely by a change of circuit, *complementary* MOS, and the rest of the chapter explains why the 250 W cannot be removed in the same way, and which knobs reduce it.

The chapter has three jobs.

1. Pin down the vocabulary: power, energy, *supplied*, *dissipated*, *stored*. The most common mistakes in this subject come from mixing those words up.
2. Compute, from first principles, where the energy goes when a capacitor is charged and discharged through resistors. The answer, $CV^2$ per charge-discharge cycle, is the single most important formula for digital power.
3. Use that result to analyse the resistor-pull-up inverter, then the CMOS inverter, and finish with the engineering consequences: supply voltage, frequency, idle units, leakage, and heat.

## 13.2 Power, energy, and the three verbs

### The definitions

An element with voltage $v(t)$ across it and current $i(t)$ through it, with the *associated reference convention* of Chapter 1 (the current enters the terminal marked $+$), **absorbs** power

$$
p(t) = v(t)\,i(t) .
$$

Power is the rate of energy transfer, in joules per second, that is, watts. The energy absorbed between times $t_1$ and $t_2$ is therefore the integral of the power:

$$
E = \int_{t_1}^{t_2} p(t)\,dt .
$$

If $p$ is constant over an interval of length $T$ this reduces to $E = pT$, the form the lecture uses for the resistor. Two directions of transfer matter. If $p > 0$ the element absorbs energy. If $p < 0$ the element *supplies* energy to the rest of the circuit. A battery that is delivering current has $p < 0$ in the associated convention (its current leaves the $+$ terminal), which is why we usually quote the battery's *supplied* power as $-vi$, a positive number.

> **Key idea: three verbs**
>
> Lecture 22 insists on care with the words. **Supplied** (or provided) energy is delivered by a source. **Dissipated** energy is turned irreversibly into heat, which only resistors do in our models. **Stored** energy sits in a capacitor or an inductor and can be given back. For a circuit that starts and ends in the same state, energy supplied equals energy dissipated. During a transient, supplied equals dissipated plus the *change* in stored energy.

### The resistor

For a resistor $R$ with voltage $v$ across it, Ohm's law $i = v/R$ gives three equivalent forms of the dissipated power:

$$
p = vi = \frac{v^2}{R} = i^2 R .
$$

A resistor never gives energy back, because $p \ge 0$ for every $v$ of either sign.

### The capacitor

A capacitor obeys $i = C\,dv/dt$, so

$$
p = v\,i = C v \frac{dv}{dt} = \frac{d}{dt}\left(\tfrac12 C v^2\right) .
$$

Power is an exact time derivative, so the energy absorbed between two instants is the difference of $\tfrac12 C v^2$ at those instants. It depends only on the endpoints, not on the path. Setting $v = 0$ at the start gives the stored energy $\tfrac12 C v^2$ already met in Chapter 7. A capacitor therefore dissipates nothing: it stores energy and, when discharged, returns it.

### An inductor, for completeness

The same argument with $v = L\,di/dt$ gives $p = \frac{d}{dt}\left(\tfrac12 L i^2\right)$. This chapter uses only capacitors; the inductor appears here as a reminder that "storage element" means any element whose power is a perfect derivative of a state function.

> **Worked example 13.1: a resistor, a battery and a capacitor**
>
> A $12$ V source is connected across a $240\ \Omega$ resistor. The current is $i = 12/240 = 50$ mA, so the resistor absorbs $p = vi = 12\cdot 0.05 = 0.6$ W. Check with the other forms: $v^2/R = 144/240 = 0.6$ W and $i^2R = 0.0025\cdot 240 = 0.6$ W. In one hour (3600 s) the energy dissipated is $E = pT = 0.6\cdot 3600 = 2160$ J. The source supplies the same 2160 J, since nothing is stored.
>
> Now consider a $100\ \mu$F capacitor charged to $12$ V. It stores $\tfrac12\cdot 100\times10^{-6}\cdot 144 = 7.2$ mJ. The resistor in the first circuit burns that amount in $7.2\ \text{mJ}/0.6\ \text{W} = 12$ ms. The comparison is the first hint of why capacitor energy is small in absolute terms but matters enormously when it is spent $10^9$ times per second.

## 13.3 Charging a capacitor through a resistor

### The circuit

The lecture's second example is the model that explains all of digital power. A source $V_S$ is connected through a switch $S_1$ and a resistor $R_1$ to a capacitor $C$. A second path, a switch $S_2$ and a resistor $R_2$, connects the capacitor to ground. The switches alternate: $S_1$ is closed and $S_2$ open for a time $T_1$, then $S_1$ open and $S_2$ closed for a time $T_2$, repeating with period $T = T_1 + T_2$. Never are both closed, so the source is never connected directly to ground: the capacitor is an intermediary that is filled from the supply and emptied into ground.

We follow the lecture and ask two questions: how much energy is dissipated in each cycle, and what is the average power? Start with $T_1$. With $S_1$ closed the circuit is the RC step of Chapter 7 with the capacitor initially empty, $v_C(0) = 0$. Write $V$ for $V_S$ and $\tau_1 = R_1 C$:

$$
v_C(t) = V\left(1 - e^{-t/\tau_1}\right), \qquad i(t) = \frac{V}{R_1}\,e^{-t/\tau_1} .
$$

At $t = 0$ the capacitor behaves as a short and the whole supply appears across $R_1$, so $i(0) = V/R_1$. Later the capacitor voltage rises and the current decays to zero.

### Energy supplied by the source

The source voltage is constant, so its power is $p_S = V\,i(t)$, and the energy it supplies during $T_1$ is

$$
E_S = \int_0^{T_1} V\,\frac{V}{R_1}\,e^{-t/\tau_1}\,dt
= \frac{V^2}{R_1}\left[-\tau_1\,e^{-t/\tau_1}\right]_0^{T_1}
= \frac{V^2 \tau_1}{R_1}\left(1 - e^{-T_1/\tau_1}\right) .
$$

Since $\tau_1/R_1 = C$,

$$
E_S = C V^2\left(1 - e^{-T_1/\tau_1}\right) .
$$

If the switch stays closed for much longer than the time constant, $T_1 \gg R_1 C$, the exponential vanishes and $E_S \to C V^2$.

### Where the energy goes

At the end of $T_1$, the capacitor holds $\tfrac12 C v_C(T_1)^2$. Write $x = e^{-T_1/\tau_1}$, so $v_C(T_1) = V(1-x)$ and the stored energy is $\tfrac12 C V^2(1-x)^2$. The resistor dissipates

$$
E_R = \int_0^{T_1} i^2 R_1\,dt = \frac{V^2}{R_1}\int_0^{T_1} e^{-2t/\tau_1}\,dt
= \frac{V^2}{R_1}\cdot\frac{\tau_1}{2}\left(1 - x^2\right) = \tfrac12 C V^2\left(1 - x^2\right) .
$$

Check that the books balance, using $1 - x^2 = (1-x)(1+x)$:

$$
E_C + E_R = \tfrac12 C V^2 (1-x)\big[(1-x) + (1+x)\big] = C V^2 (1-x) = E_S .
$$

The supplied energy equals the stored energy plus the dissipated energy, as it must. Now take $T_1 \gg \tau_1$, so $x \to 0$:

$$
E_S = CV^2, \qquad E_C = \tfrac12 CV^2, \qquad E_R = \tfrac12 CV^2 .
$$

> **Key idea: the half that disappears**
>
> Charging a capacitor from zero to $V$ through a resistor takes $CV^2$ from the source. Only half of it is stored. The resistor burns the other half. This does not depend on the value of $R_1$.

The lecture poses it as a conundrum: the source supplied twice what the capacitor holds, so who ate the other half? The resistor did. The remarkable part is that $R_1$ does not appear in the answer. A large $R_1$ makes the current small and the charging slow, but the dissipation lasts proportionally longer; a small $R_1$ makes a large burst of current for a short time. The product is the same. In energy terms it is the voltage across the resistor that matters, and every bit of charge $dq$ is moved across a voltage drop $V - v_C$; the total $\int (V - v_C)\,dq$ is $\tfrac12 CV^2$ whatever the pace.

Here is a second way to see it, which does not use the exponential. Moving the whole charge $Q = CV$ from the source to the capacitor costs the source $QV = CV^2$, because every charge leaves the source at potential $V$. The capacitor ends with $\tfrac12 CV^2 = \tfrac12 QV$, because the charge arrived at potentials rising from $0$ to $V$, whose average is $V/2$. The difference is the energy lost whenever charge falls through a voltage drop in a resistor.

> **Worked example 13.2: charging with and without waiting**
>
> A capacitor $C = 1\ \mu$F is charged from empty through $R_1 = 1\ \text{k}\Omega$ from a $V = 10$ V source, so $\tau_1 = 1$ ms.
>
> (a) Charge for $T_1 = 10$ ms $= 10\tau_1$. Then $x = e^{-10} \approx 4.5\times10^{-5}$, so to excellent accuracy $E_S = CV^2 = 10^{-6}\cdot 100 = 100\ \mu$J, with $50\ \mu$J stored and $50\ \mu$J dissipated.
>
> (b) Charge for only $T_1 = 1$ ms $= \tau_1$. Then $x = e^{-1} = 0.36788$, and
>
> $E_S = 100\,(1 - 0.36788) = 63.21\ \mu$J, $\quad E_C = 50\,(0.63212)^2 = 19.98\ \mu$J, $\quad E_R = 50\,(1 - 0.13534) = 43.23\ \mu$J.
>
> The sum $19.98 + 43.23 = 63.21\ \mu$J agrees with the source. Notice that after only one time constant the resistor has dissipated more than twice as much as the capacitor holds: the early, high-current part of the charge is lossy.

The figure below shows the three energies as functions of the charging time, measured in units of $\tau_1$. Look for two things: all three curves flatten towards $CV^2$, $\tfrac12 CV^2$ and $\tfrac12 CV^2$ within a few time constants (the stored energy, which goes as $(1-x)^2$, is the slowest: $90\%$ of its final value at $3\tau_1$, $99\%$ at $5\tau_1$), and the resistor's curve always lies above the capacitor's: the resistor burns more than the capacitor stores at every charging time.

<!-- visual:f13-1 -->

The interactive experiment below lets you change $R$, $C$, $V$ and the charging time, and print the ledger of supplied, stored and dissipated energy. The most informative experiment is to leave $T_1$ long and change $R$ by a factor of $1000$, say from $1\ \text{k}\Omega$ to $1\ \text{M}\Omega$: the energy columns do not move at all, but the peak power $V^2/R$ changes by the same factor $1000$.

<!-- visual:i13-1 -->

### Discharging

During $T_2$, $S_1$ is open and $S_2$ closed. The capacitor, holding $V$ if $T_1$ was long enough, discharges through $R_2$:

$$
v_C(t) = V\,e^{-t/\tau_2}, \qquad \tau_2 = R_2 C .
$$

The source is disconnected and supplies nothing. The capacitor gives up its energy $\tfrac12 CV^2$ and the resistor $R_2$ dissipates

$$
E_R = \int_0^{T_2}\frac{v_C^2}{R_2}\,dt = \frac{V^2}{R_2}\cdot\frac{\tau_2}{2}\left(1 - e^{-2T_2/\tau_2}\right) = \tfrac12 CV^2\left(1 - e^{-2T_2/\tau_2}\right) .
$$

As $T_2 \gg \tau_2$ this tends to $\tfrac12 CV^2$: all of the stored energy ends up as heat, again independent of $R_2$. The lecture states the intuition in words: if you let a certain amount of energy drain out completely, it does not matter through which resistor. The resistor only decides how quickly, and so with what peak power, the energy is released: small $R_2$ gives a burst of power and a fast decay; large $R_2$ a slow release.

### One full cycle

Write $E_1$ for the energy dissipated in $R_1$ during the charging half and $E_2$ for the energy dissipated in $R_2$ during the discharging half. Add the two, assuming $T_1 \gg R_1 C$ and $T_2 \gg R_2 C$:

$$
E_{\text{cycle}} = E_1 + E_2 = \tfrac12 CV^2 + \tfrac12 CV^2 = CV^2 .
$$

The capacitor returns to its starting state, so the energy dissipated per cycle equals the energy supplied per cycle, $CV^2$. The average power is the energy per cycle divided by the period $T = 1/f$:

$$
P_{\text{avg}} = \frac{E_{\text{cycle}}}{T} = C V^2 f .
$$

This is the lecture's second quantity "to remember" (the first being the static $V^2/R$ of a resistor with the switch on). Read it as an accounting identity: every cycle costs $CV^2$ joules, and there are $f$ cycles every second. It grows linearly with the frequency, linearly with the capacitance, and with the *square* of the voltage. There is no term for resistance. There is never a direct path from supply to ground: the lecture notes that at any given time there is no direct connection between them. The capacitor is an intermediary. Each cycle it takes a charge $CV$ from the supply and later dumps it into ground, so the supply does deliver an *average* current $CVf$, but only in these packets, never as a steady flow through a resistive path.

> **Worked example 13.3: a charge-discharge cycle**
>
> $C = 2\ \text{pF}$, $V = 3$ V, $f = 50$ MHz, long switching times. Energy per cycle: $CV^2 = 2\times10^{-12}\cdot 9 = 18$ pJ, split $9$ pJ in the charging resistor and $9$ pJ in the discharging resistor. Average power: $CV^2 f = 18\times10^{-12}\cdot 5\times10^{7} = 0.9$ mW. Doubling $f$ doubles the power; doubling $V$ quadruples it. The half period is $10$ ns. Changing $R_1$ from $100\ \Omega$ ($R_1C = 0.2$ ns) to $1\ \text{k}\Omega$ ($R_1C = 2$ ns, still five time constants per half period) changes neither. Raising $R_1$ to $10\ \text{k}\Omega$ is different: $R_1C = 20$ ns is longer than the half period, the capacitor no longer charges fully, and the formula no longer applies. Section 13.8 treats that regime (for equal charging and discharging resistors).

## 13.4 The resistor-pull-up inverter with a load capacitor

### The model

The inverter of Chapter 3 drives the gates that follow it; Chapter 7 modelled the input capacitances of those gates, and the wire, as a single lumped $C$ from the output to ground. Lecture 23 reminds the class why this is a good model: the load $C$ is the sum of the gate capacitances of the one to four gates the inverter drives, plus wiring capacitance.

The equivalent circuit, in the SR model of Chapter 3: $V_S$ connects through $R_L$ to the output node. The capacitor $C$ sits between the output node and ground. A switch in series with $R_{ON}$ also connects the output node to ground; it is closed while $v_{IN}$ is high (duration $T_1$) and open while $v_{IN}$ is low (duration $T_2$).

There are two things happening at once. While the switch is closed, current flows straight from the supply through $R_L$ and $R_{ON}$ to ground: the **static** or standby power, which the lecture marks with a single asterisk. The load capacitor also gets charged and discharged: the **dynamic** power, marked with two asterisks. We compute both.

### The derivation

Let $a = R_{ON}/(R_L + R_{ON})$, so that the output voltage in the "on" state settles at $aV_S$. This is the divider of Chapter 3. Assume $T_1$ and $T_2$ are long compared with the time constants of the two phases so that each phase reaches its final values. Lecture 22 omits this algebra and refers to Section 12.3 of the course notes ("the algebra tends to be a bit grubbier"); the derivation below is our own, and it reproduces the lecture's result.

**Phase 1 (switch on, duration $T_1$).** Seen from the capacitor, the circuit is $V_S$ and $R_L$ in series, driving $R_{ON}$ in parallel with $C$. The output voltage falls from $V_S$ (where the previous switch-off phase left it) to its final value $aV_S$ with time constant $\tau_1 = (R_L \parallel R_{ON})\,C = \dfrac{R_L R_{ON}}{R_L + R_{ON}}\,C$:

$$
v(t) = aV_S + (1-a)V_S\,e^{-t/\tau_1} .
$$

The current delivered by the source is $i_S = (V_S - v)/R_L$, and its energy over $T_1$ is

$$
E_{\text{on}} = \int_0^{T_1} V_S\,\frac{V_S - v}{R_L}\,dt
= \frac{V_S^2}{R_L}\left[(1-a)T_1 - (1-a)\tau_1\left(1 - e^{-T_1/\tau_1}\right)\right] .
$$

With $T_1 \gg \tau_1$ the bracket becomes $(1-a)(T_1 - \tau_1)$. Since $1 - a = R_L/(R_L + R_{ON})$,

$$
E_{\text{on}} = \frac{V_S^2}{R_L + R_{ON}}\,(T_1 - \tau_1) = \frac{V_S^2\,T_1}{R_L + R_{ON}} - C V_S^2\,\frac{R_L R_{ON}}{(R_L + R_{ON})^2} .
$$

The first term is a steady current $V_S/(R_L + R_{ON})$ flowing for time $T_1$. The second term is a correction: part of the charge that the capacitor loses is not supplied by the source but by the capacitor itself, so the source supplies *less* than the steady value.

**Phase 2 (switch off, duration $T_2 \gg R_L C$).** The only path is the source, $R_L$ and the capacitor. The capacitor charges from $aV_S$ to $V_S$. The source supplies exactly the charge that goes into the capacitor, $\Delta Q = C(V_S - aV_S)$, at the constant voltage $V_S$:

$$
E_{\text{off}} = V_S\,\Delta Q = C V_S^2 (1-a) = C V_S^2\,\frac{R_L}{R_L + R_{ON}} .
$$

**The total.** Add:

$$
E_{\text{cycle}} = \frac{V_S^2 T_1}{R_L + R_{ON}} + C V_S^2\left[\frac{R_L}{R_L + R_{ON}} - \frac{R_L R_{ON}}{(R_L + R_{ON})^2}\right]
= \frac{V_S^2 T_1}{R_L + R_{ON}} + C V_S^2\,\frac{R_L^2}{(R_L + R_{ON})^2} .
$$

The step in the bracket is $\dfrac{R_L(R_L + R_{ON}) - R_L R_{ON}}{(R_L + R_{ON})^2} = \dfrac{R_L^2}{(R_L + R_{ON})^2}$. In the periodic steady state the capacitor starts and ends each cycle at the same voltage, so no net energy is stored from one cycle to the next. The energy supplied per cycle is therefore the energy dissipated per cycle, and dividing by $T = 1/f$ gives the average power.

> **Key idea: the inverter's average power**
>
> With $T_1 = T_2 = T/2$ (the lecture's assumption), $T_1, T_2$ much larger than the time constants,
>
> $P_{\text{avg}} = \dfrac{V_S^2}{2\,(R_L + R_{ON})} + C V_S^2 f\,\dfrac{R_L^2}{(R_L + R_{ON})^2}$.
>
> For a different duty cycle $D = T_1/T$ (fraction of time the input is high), the first term becomes $D\,V_S^2/(R_L + R_{ON})$.
>
> For $R_L \gg R_{ON}$, as in the lecture, the formula simplifies to $P_{\text{avg}} \approx \dfrac{V_S^2}{2R_L} + C V_S^2 f$.

The first term is the static power of Chapter 3, with the extra factor $\tfrac12$ because the switch is closed only half the time. The second is the dynamic power. It is exactly the $CV^2f$ of Section 13.3 when $R_L \gg R_{ON}$: then the capacitor is charged from nearly $0$ to nearly $V_S$ and the factor $R_L^2/(R_L + R_{ON})^2 \to 1$. When $R_{ON}$ is not small the output only swings between $aV_S$ and $V_S$, a swing of $\Delta V = (1-a)V_S = V_S R_L/(R_L + R_{ON})$. The factor is exactly $(1-a)^2$, so the dynamic term is $C(\Delta V)^2 f$: the same $CV^2f$ law, with $V$ now the voltage swing of the capacitor.

Why do the lecture's two examples, which look so different from the inverter, still give the answer? Because the inverter's average power is the sum of two things the examples isolate: the resistive path from supply to ground (Example 1, power $V^2/R$ while on) and the capacitor being filled and emptied (Example 2). Lecture 22 stresses exactly this: the inverter is "a combination of some of the simple things that you have seen".

> **Worked example 13.4: one gate, both terms**
>
> A gate with $V_S = 3.3$ V, $R_L = 20\ \text{k}\Omega$, $R_{ON} = 2\ \text{k}\Omega$, $C = 50$ fF, driven by a $100$ MHz square wave with $T_1 = T_2$.
>
> Static: $\dfrac{V_S^2}{2(R_L + R_{ON})} = \dfrac{10.89}{2\cdot 22\,000} = 247.5\ \mu$W.
>
> Dynamic: $C V_S^2 f = 50\times10^{-15}\cdot 10.89\cdot 10^8 = 54.45\ \mu$W, multiplied by $\left(\dfrac{20}{22}\right)^2 = 0.8264$ to give $45.0\ \mu$W.
>
> Total: $292.5\ \mu$W. The standby term is more than five times larger than the dynamic term at this frequency.
>
> Check the assumption first. The slower phase is the charging through $R_L$, with time constant $R_L C = 20\ \text{k}\Omega\cdot 50\ \text{fF} = 1$ ns (the other phase has $\tau_1 = (R_L\parallel R_{ON})C \approx 0.09$ ns). At $100$ MHz each half period is $5$ ns, five time constants, so the capacitor settles to within $e^{-5} \approx 0.7\%$ and the formula applies.
>
> Setting the two terms equal, $247.5 = 0.8264\cdot 0.5445 f$ with $f$ in MHz, gives $f \approx 550$ MHz. But at $550$ MHz the half period is only $0.91$ ns, *shorter* than $R_L C = 1$ ns, so the long-settling assumption fails and the formula overstates the dynamic term (Section 13.8 shows how). Read $550$ MHz only as a formal extrapolation. The safe conclusion is the one at $100$ MHz: over the range where the formula holds, this pull-up gate is dominated by its resistor, the pattern the lecture's demonstration shows with a slowly driven inverter.

The lecture shows the effect with a demonstration: an inverter driven by a square wave, with a meter showing the power it draws. At a very low frequency the needle shows almost entirely the standby power. As the frequency is raised the needle climbs steadily. The written sheet for the companion demonstration (a MOSFET and an RC network, with an ammeter) says the same in numbers: the reading goes up as the frequency goes up and down linearly as it comes down, and with one particular switch on its card set to off, the reading no longer changes with frequency. We cannot read that card's schematic reliably enough to say which element the switch removes, so treat it only as confirmation that the frequency-dependent part is separable from the constant part. That straight-line growth with $f$ is the experimental signature of $CV^2f$.

## 13.5 Putting numbers on a chip

Both terms of the previous section are per-gate quantities, and the power of independent gates adds, so the chip-level result is just the one-gate result multiplied by the number of gates $N$ (assuming that every gate behaves like the one we analysed). Use the lecture's numbers: $N = 10^8$, $f = 10^9$ Hz, $C = 10^{-16}$ F, $V_S = 5$ V, $R_L = 10\ \text{k}\Omega$, and $R_L \gg R_{ON}$.

> **Worked example 13.5: the shocking chip**
>
> Per gate, standby: $\dfrac{V_S^2}{2R_L} = \dfrac{25}{2\cdot 10^4} = 1.25$ mW. For $10^8$ gates this is $1.25\times10^{-3}\cdot 10^8 = 1.25\times10^{5}$ W $= 125$ kW.
>
> Per gate, dynamic: $C V_S^2 f = 10^{-16}\cdot 25\cdot 10^9 = 2.5\ \mu$W. For $10^8$ gates: $250$ W.
>
> The lecture compares the 250 W with the first Pentium 4, which drew about 170 W with a heat sink and a fan on top: high, but a real chip. The 125 kW has no such precedent; it is, in the lecturer's word, "wacko". The lecturer asks you to imagine carrying a laptop that burns 125 kW; Lecture 22 had already warned that such a chip might need a nuclear power reactor to drive it.

What can be done about 125 kW? The lecture asks the class and lists the two obvious knobs in $V_S^2/(2R_L)$.

- **Raise $R_L$.** A resistance $8$ times larger divides the standby power by $8$, to about $15.6$ kW, still absurd. The price is speed: the rise time is governed by $R_L C$, the time to charge the load through the pull-up (Chapter 7), so the gates become, in the lecture's words, "as slow as molasses".
- **Lower $V_S$.** Reducing the supply to 1 V reduces the standby power by a factor $25$, to $5$ kW. Better, still absurd.

So the first conclusion is that the standby term must be eliminated, not shrunk. The second conclusion is about the dynamic term. The lecture points out that it matches the form of the figure that vendors really quote. A fabrication-process datasheet handed out in the lecture gives a supply range of $0.7$ to $1.3$ V and a power dissipation of $0.006\ \mu$W per MHz per gate, that is, 6 nW per MHz per gate. Dividing power by frequency gives energy per cycle:

$$
\frac{P}{f} = \frac{6\ \text{nW}}{1\ \text{MHz}} = 6\times10^{-9}\cdot 10^{-6}\ \text{J} = 6\ \text{fJ} .
$$

It is $CV^2$ for a gate. The unit "per MHz" is there because the power is proportional to $f$; "per gate" because gates add; and the supply range is quoted next to it because $V_S$ enters squared. The lecture's comment is that this simple expression is "amazing how close" to what is used for chip dynamic power. If you assume the datasheet supply $V_S = 1$ V, a gate that switches fully every cycle has $C = (6\ \text{fJ})/(1\ \text{V})^2 = 6$ fF (this is our arithmetic, not a number from the datasheet).

> **Beyond the course: a datasheet estimate.** With the 6 fJ per gate per cycle, a chip of $7.2\times10^{7}$ gates all switching every cycle at 500 MHz dissipates $6\times10^{-15}\cdot 5\times10^{8}\cdot 7.2\times10^{7} = 216$ W. Real chips never switch every gate every cycle, so this is an upper bound; the fraction of gates that do switch in a cycle is often called the *activity*. The word "activity" is ours; the lecture's version of the same idea is idling whole units (Section 13.9).

## 13.6 CMOS: pulling both ways

### The idea

Why did the resistor-pull-up inverter waste power? Look at its two states.

- With $v_{IN}$ low, the MOSFET is off. There is no connection from $V_S$ to ground, no current, no standby power. The output is $V_S$. Nothing is wrong.
- With $v_{IN}$ high, the MOSFET is on, and the resistor $R_L$ still connects $V_S$ to the output, so a current flows from supply to ground.

Lecture 23 states the insight as a wish. The resistor is needed only to pull the output *up* when the input is low. What if, when the input is high, the pull-up could be removed, as if $R_L$ were $\infty$? Then the standby current would be zero, and the output would be connected only to ground and would be a clean low. What is needed instead of a resistor is a switch that is *on* when $v_{IN}$ is low and *off* when $v_{IN}$ is high: the complement of the NFET.

### The p-channel MOSFET

The NFET (n-channel MOSFET) we have used so far is on when $v_{GS} \ge V_T$ and off otherwise. The **PFET** (p-channel MOSFET) is its complement. It is drawn like an NFET with a small circle on the gate, to show it is the opposite, and with its source at the top. Its threshold voltage is negative and written $V_{TP}$; the lecture's example is $V_{TP} = -1$ V. To keep the two apart, the lecture calls the NFET's threshold $V_{TN}$ (1 V in the example). The PFET is on when

$$
v_{GS} \le V_{TP} .
$$

Its source is tied to the supply, so $v_{GS} = v_G - V_S$. With $V_S = 5$ V and $V_{TP} = -1$ V, the PFET turns on when the gate voltage drops to $4$ V or less. When it is on it behaves as a resistor $R_{ONp}$ (the NFET's resistance is $R_{ONn}$). When it is off, it is an open circuit.

### The CMOS inverter

Replace $R_L$ by a PFET, and connect the gates of both transistors to $v_{IN}$. The PFET above is the **pull-up**, because when it is on it pulls the output up to $V_S$. The NFET below is the **pull-down**, because it pulls the output to ground. The combination is *complementary* MOS, hence **CMOS**.

| $v_{IN}$ | NFET (pull-down) | PFET (pull-up) | Output | Supply-to-ground path |
|---|---|---|---|---|
| 5 V (high) | $v_{GS} = 5$ V $\ge 1$ V: on, $R_{ONn}$ | $v_{GS} = 5 - 5 = 0$ V: off | $0$ V | none |
| 0 V (low) | $v_{GS} = 0$ V: off | $v_{GS} = 0 - 5 = -5$ V $\le -1$ V: on, $R_{ONp}$ | $5$ V | none |

In each row one of the two devices is off, and an open circuit breaks the series path from $V_S$ to ground. The lecture states the consequence: "at no point" does a path exist from supply to ground (assuming ideal devices), so the standby power in this idealised model is zero. Also, the output is connected firmly to $V_S$ through $R_{ONp}$ or to ground through $R_{ONn}$, with the other device an open circuit: the output is a clean $V_S$ or a clean $0$ V, not a divider output $V_S R_{ON}/(R_L + R_{ON})$ that merely tries to be low.

<!-- visual:f13-2 -->

The figure shows the two states side by side, with the conducting path highlighted in each. Look at what the supply sees: in both, a path from the supply goes either to the output (through the PFET) or from the output to ground (through the NFET), but never the whole way.

> **Worked example 13.6: thresholds of a CMOS pair**
>
> $V_S = 5$ V, $V_{TN} = 1$ V, $V_{TP} = -1$ V. The NFET is on when $v_{IN} \ge 1$ V. The PFET has $v_{GS} = v_{IN} - 5$ and is on when $v_{IN} - 5 \le -1$, that is $v_{IN} \le 4$ V. For the two digital inputs: at $v_{IN} = 0$, only the PFET is on; at $v_{IN} = 5$, only the NFET is on.
>
> Now look at intermediate inputs. For $1\ \text{V} \le v_{IN} \le 4$ V, *both* transistors are on in this simple model.

*Beyond the course.* The lecture treats only inputs at the two digital levels and idealised devices, where this overlap never happens. In a real inverter the input does pass through intermediate voltages as it switches, and while both devices conduct a current flows for a short time directly from supply to ground. That "short-circuit" current is a small extra dissipation on top of $CV^2f$; Section 13.9 discusses it. It is not part of the lecture's model.

### CMOS is also faster

Lecture 23 adds a benefit "almost equal to the power advantage". In the resistor-pull-up inverter the output rises through $R_L$, which has to be large to limit standby power, so the rise time constant $R_L C$ is long. In CMOS the pull-up is a PFET with on-resistance $R_{ONp}$ of about the same size as $R_{ONn}$, and when the PFET is off, its resistance is effectively infinite (so there is no cost for making it low-resistance when on). The rise time constant is $R_{ONp}C$, comparable with the fall time constant $R_{ONn}C$, so the rise time and fall time are of the same order, and both are much shorter than the old $R_L C$. In the resistor design a speed target and a power target pulled $R_L$ in opposite directions (Chapter 7's power-delay trade-off); CMOS removes the conflict.

### Where CMOS came from

The lecture mentions in passing that until about the early 1980s chips were designed with an NFET switch and various devices acting as resistors, and that the PFET and CMOS "dramatically" reduced the power consumed. It adds that even the most advanced processor of its day used an inverter that looks exactly like the one in the figure.

## 13.7 Dynamic power of CMOS

With the standby term gone, what remains is the energy spent on charging and discharging the load capacitance. Lecture 23 uses the method of Lecture 22: draw the equivalent circuit for each half of the input waveform and compute.

Assume the input is a square wave with period $T = 1/f$, high for $T_1$ and low for $T_2$, and with both times much longer than the time constants $R_{ONp}C$ (charging) and $R_{ONn}C$ (discharging).

- While the PFET is on, the supply connects through $R_{ONp}$ to the capacitor, which charges to $V_S$. This is Section 13.3's charging circuit with $R_1 = R_{ONp}$.
- While the NFET is on, the capacitor discharges through $R_{ONn}$ to ground. This is Section 13.3's discharging circuit with $R_2 = R_{ONn}$.

It is exactly the circuit already analysed, so the result carries over unchanged:

$$
E_{\text{cycle}} = C V_S^2, \qquad P_{\text{dynamic}} = C V_S^2 f .
$$

Half of the energy, $\tfrac12 CV_S^2$, is dissipated in the PFET's $R_{ONp}$ during the rise, and the other half in the NFET's $R_{ONn}$ during the fall. In the lecture's words, "half the power gets consumed during charge up, and half during the discharge". The value of the resistances does not appear, provided the half periods are long enough for the capacitor to settle. This is why the lecture can drop $R_L$ from the equation: the power is independent of those resistances. Their values determine how *fast* the energy is converted into heat, not how much.

> **Key idea: CMOS power**
>
> Ideal CMOS has no standby power. Its average power is the dynamic power $P = C V_S^2 f$, summed over all gates that switch. It rises linearly with frequency and quadratically with supply voltage.

A word on counting. In this chapter "a gate switches in a cycle" means that its load is charged *and* discharged once, which costs $CV_S^2$. A single output transition costs half of that on average: a rising edge draws $CV_S^2$ from the supply, half of which is burned at once while the other half is stored, and the following falling edge draws nothing from the supply but burns the stored half.

> **Worked example 13.7: a modern-looking chip**
>
> Take $5\times10^{7}$ gates, $C = 2$ fF per gate, $V_S = 1.2$ V, $f = 2$ GHz. If every gate charged and discharged every cycle, one gate would dissipate $2\times10^{-15}\cdot 1.44\cdot 2\times10^{9} = 5.76\ \mu$W and the chip $5.76\times10^{-6}\cdot 5\times10^{7} = 288$ W. If only one gate in ten switches in a typical cycle (the others hold their values), the average is $28.8$ W. These numbers are ours, chosen to be representative of the pattern; the lecture's own example is the 5 V, 250 W chip of Section 13.5.

Return to the lecture's chip. With CMOS replacing the pull-up resistor, the standby term disappears and the 125 kW with it. What remains is $10^8\cdot 10^{-16}\cdot 25\cdot 10^9 = 250$ W. The lecture's verdict is that it is "high, but not a disaster": fine for a desktop or a server with a big fan, but "unthinkable" in a laptop. The lecture adds an extrapolation: the clock frequencies of the day rose by about one gigahertz per year. At ten times the frequency, other things equal, the 250 W becomes $2.5$ kW. The following section shows what the lecture does about it.

Explore the numbers yourself with the chip power calculator. It computes both the resistor-pull-up chip and the CMOS chip from the same $N$, $f$, $C$, $V_S$. Start at the lecture's defaults, then lower $V_S$ and watch the dynamic power fall as the square of the voltage.

<!-- visual:i13-2 -->

## 13.8 When "long enough" is not long enough

The formula $P = CV^2f$ assumes that the capacitor fully charges and fully discharges in each cycle. That is true if each half period is much longer than the time constant. What if it is not? The lecture does not treat this case, and the following derivation is ours, but it is what limits the formula as frequency rises.

Take one resistor $R$ for both charging and discharging (so $\tau = RC$) and equal half-periods $T/2$. After many cycles the capacitor voltage oscillates between a high value $v_H$ at the end of the charging half and a low value $v_L$ at the end of the discharging half. Let $x = e^{-T/(2\tau)}$. Charging from $v_L$ towards $V$ for time $T/2$ gives

$$
v_H = V - (V - v_L)\,x ,
$$

and discharging from $v_H$ towards $0$ gives

$$
v_L = v_H\,x .
$$

Substituting the second into the first, $v_H = V - Vx + v_H x^2$, so $v_H(1 - x^2) = V(1 - x)$ and

$$
v_H = \frac{V}{1+x}, \qquad v_L = \frac{Vx}{1+x} .
$$

Each cycle, the source delivers the charge $C(v_H - v_L)$ at the voltage $V$ (this charge goes into the capacitor during the charging half and is later sent to ground), costing

$$
E_{\text{cycle}} = V\,C\,(v_H - v_L) = C V^2\,\frac{1-x}{1+x} = C V^2 \tanh\!\left(\frac{T}{4\tau}\right) .
$$

The last step uses $(1 - e^{-u})/(1 + e^{-u}) = \tanh(u/2)$ with $u = T/(2\tau)$. The average power is

$$
P = C V^2 f\,\tanh\!\left(\frac{1}{4 f R C}\right) .
$$

Check the two limits. For $f \to 0$ the argument of $\tanh$ is large, $\tanh \to 1$, and $P \to CV^2f$, the familiar result. For $f \to \infty$, $\tanh y \approx y$ and $P \to C V^2 f\cdot\dfrac{1}{4fRC} = \dfrac{V^2}{4R}$: the power stops growing with frequency. The capacitor has no time to charge, its voltage stays near $V/2$, and the source sees a steady current $V/(2R)$ for half the time, i.e. $P = V\cdot\dfrac{V}{2R}\cdot\dfrac12 = \dfrac{V^2}{4R}$, which agrees.

> **Worked example 13.8: where $CV^2f$ overestimates**
>
> $R = 1\ \text{k}\Omega$, $C = 1$ nF, $V = 1$ V, so $\tau = 1\ \mu$s. The limiting power is $V^2/(4R) = 250\ \mu$W.
>
> At $f = 100$ kHz: $CV^2f = 100\ \mu$W, and $\tanh(1/(4\cdot 10^5\cdot 10^{-6})) = \tanh(2.5) = 0.9866$, so $P = 98.66\ \mu$W: the formula is accurate within 1.4%.
>
> At $f = 1$ MHz: $CV^2f = 1000\ \mu$W, but $\tanh(0.25) = 0.2449$ and $P = 244.9\ \mu$W: the simple formula overestimates four-fold.
>
> At $f = 10$ MHz: $CV^2f = 10$ mW, while the true power is $249.95\ \mu$W, essentially the limit $250\ \mu$W.

The practical moral is that $CV^2f$ is an upper bound that is accurate when the clock period is several times longer than the switching time constants, which is the design regime for logic. Real digital designs are timed so that signals settle within a clock period, so $CV^2f$ is the working formula.

## 13.9 The energy-speed trade-off and what designers do about it

The lecture lists the knobs in the formula $P = N\,C\,V_S^2 f$ and what each costs.

**Supply voltage.** Power goes as $V_S^2$. Newer processors run at lower voltages ("1.5 to 1 V"), and moving from 5 V to 1 V reduces the power by $25$. Applied to the lecture's extrapolated 2.5 kW chip (ten times the frequency), that brings the power to about 100 W, "much more reasonable", other things equal. The lecture adds that the device capacitance also shrinks as devices get smaller, which helps further, and that 100 W is still too much for mobile devices.

**Idling units.** The lecture's second trick is to turn off the clock to functional blocks that are not in use, say a floating-point unit while only integer arithmetic runs. A block that is not clocked does not switch, "it's equivalent to turning off both transistors", and it dissipates nothing. Idle half the time and the power halves; idle $75\%$ of the time and 100 W becomes 25 W, as the lecture computes.

**Frequency.** $f$ is the knob the market wants turned up. Power is linear in it, but see below: a slower clock also allows a lower voltage.

**Leakage.** The lecture warns that its picture is idealised. Real CMOS has "a fair amount of standby power", because currents leak through various paths, for instance through the transistors' drains, even though there is no intended path from $V_S$ to ground. The lecture gives no numbers for leakage, and nor do we.

**Short-circuit current (beyond the course).** As Section 13.6 noted, while the input of a real CMOS inverter passes through the range where both transistors conduct, a brief current flows from supply to ground. Making input edges sharp keeps this small. The lecture does not discuss it; we mention it so that "no standby power" is not read as "no power except $CV^2f$".

### The trade-off between energy and speed

Every design decision is an exchange. In the resistor-pull-up inverter the exchange is explicit: increasing $R_L$ saves standby power at the price of a delay proportional to $R_L C$. In CMOS the exchange is subtler. The energy per switching event, $CV_S^2$, is independent of the transistor resistances, so making the transistors faster by making them wider (lower $R_{ON}$) does not change the energy per event of a single gate, although a wider transistor also has more capacitance (the lecture mentions only that capacitance changes with device size), which does.

*Beyond the course.* The SR model used so far treats $R_{ON}$ as a constant, so in that model the delay $R_{ON}C$ does not depend on $V_S$ at all, and lowering $V_S$ would be free. That is too optimistic. A real MOSFET conducts less current when $v_{GS}$ is only a little above $V_T$, so its effective $R_{ON}$ grows as $V_S$ falls. Suppose, as a crude model, $R_{ON} \propto 1/(V_S - V_T)$.

> **Worked example 13.9: a lower supply costs speed (author model)**
>
> $V_T = 0.4$ V. Drop the supply from $V_S = 1.2$ V to $0.8$ V. Energy per switching event scales as $V_S^2$: $(0.8/1.2)^2 = 0.444$, a $56\%$ saving. The model resistance scales as $(1.2 - 0.4)/(0.8 - 0.4) = 2$, so the delay doubles. The energy-delay product is $0.444\cdot 2 = 0.889$ of its old value: a smaller gain than the energy alone suggests. A design that needs the original speed must instead hold the voltage up or add parallel devices, which adds capacitance.

This is our illustration, not a statement from the course. It makes concrete a caveat the lecture attaches to its own scaling estimates, which hold only "all things being equal", and, as the lecturer adds, they are not: saving energy by lowering the supply is limited by the delay it causes.

## 13.10 Heat: power you can measure with a thermometer

Dissipated power ends up as heat. Demonstration 18RP (a demo sheet from an earlier year of the course, Fall 2001) measures the temperature of a CMOS inverter with a thermocouple taped to the PFET, and checks that the dissipated power is proportional to $V_S^2 f$. It assumes that the temperature rise above room temperature, taken as $20\ {}^\circ$C, is proportional to the dissipated power. The sheet gives the sequence of settings and the temperatures it expects, listed in the table with the prediction from the scaling rule.

| Step | $V_S$ (V) | $f$ (kHz) | $V_S^2 f$ (V$^2\,$kHz) | Predicted rise (K) | Sheet says |
|---|---|---|---|---|---|
| 1 | 10 | 2 | 200 | 10 | about 30 ${}^\circ$C, 10 above ambient |
| 2 | 10 | 8 | 800 | 40 | ideally 60 ${}^\circ$C, 40 above |
| 3 | 5 | 8 | 200 | 10 | ideally 30 ${}^\circ$C, 10 above |
| 4 | 15 | 100 | 22 500 | 1125 | "the transistor should smoke" |

The rule is $\Delta T = k\,V_S^2 f$ with $k$ fixed by step 1: $k = 10\ \text{K}/200\ \text{V}^2\text{kHz} = 0.05\ \text{K}/(\text{V}^2\,\text{kHz})$. Step 2 quadruples $f$ and so quadruples the rise. Step 3 halves $V_S$, which divides the power by four, and the rise falls back to $10$ K: *quadrupling the frequency while halving the voltage leaves the power unchanged*. Step 4 gives a rise of $1125$ K, which is absurd as a prediction; its real meaning is that the part is destroyed before such a temperature is reached. In the Spring 2007 Lecture 23 a similar demonstration is run live: the temperature climbs as the frequency is raised, reaches $110\ {}^\circ$C, and the inverter fails.

<!-- visual:f13-3 -->

The figure plots the predicted temperature rise against $V_S^2 f$ with the demonstration's four settings marked. The straight line is the model; look for the fact that steps 1 and 3, with different voltages and different frequencies, land on the same point.

*Limits of the model.* The steady temperature rise of a part above ambient is its thermal resistance (in kelvin per watt) times the power it dissipates, and the model assumes this is a constant proportionality. That holds only in a limited range, as the final step shows; it also ignores the leakage and short-circuit power that a real device adds, and the fact that the schematic on the demo sheet shows a $1\ \text{k}\Omega$ resistor and a $1\ \mu$F capacitor whose roles we cannot determine from the extracted figure. We therefore use the sheet only for the ratios of its settings.

## 13.11 Exercises

1. **(Computation)** A $9$ V source drives a $150\ \Omega$ resistor. Find the current, the power, and the energy dissipated in $10$ minutes.
2. **(Concept)** An element has $5$ V across it and a current of $-2$ A flowing into its $+$ terminal (associated convention). Does it absorb or supply power, and how much? What energy does it exchange in $2$ hours?
3. **(Computation)** A $4.7\ \mu$F capacitor, initially empty, is charged to $5$ V through $2.2\ \text{k}\Omega$ and the switch is left closed for a very long time. Find the energy supplied, stored, and dissipated. Repeat with a $220\ \Omega$ resistor. What does change?
4. **(Computation)** A $2\ \mu$F capacitor, initially empty, is connected to a $6$ V source through $500\ \Omega$ for only $T_1 = 2$ ms. Find the energies supplied by the source, stored in the capacitor, and dissipated in the resistor, and verify that they balance.
5. **(Proof)** For charging from empty through a resistor for a time $T_1$, show that the fraction of the supplied energy dissipated in the resistor is $(1 + x)/2$ with $x = e^{-T_1/RC}$. Conclude that the resistor always dissipates at least half of the supplied energy. Check against Exercise 4.
6. **(Computation)** A $1\ \mu$F capacitor charged to $10$ V is discharged through $1\ \text{k}\Omega$, but the switch opens after only $0.5$ ms. How much energy has the resistor dissipated, and how much remains in the capacitor?
7. **(Computation)** A gate has $C = 30$ fF, $V_S = 1.1$ V, and is clocked at $f = 3$ GHz in a CMOS circuit with long settling times. Find the energy per cycle and the dynamic power of one gate that switches every cycle. A chip has $2\times10^6$ such gates, of which $15\%$ switch in an average cycle. What is its average power?
8. **(Computation)** For the resistor-pull-up inverter with $V_S = 5$ V, $R_L = 10\ \text{k}\Omega$, $R_{ON} = 1\ \text{k}\Omega$, $C = 20$ fF, $f = 10$ MHz and equal high and low times, compute the static and dynamic power and their ratio.
9. **(Proof)** Show that if the input is high for a fraction $D = T_1/T$ of the period, the average power of the inverter of Section 13.4 is $D\,V_S^2/(R_L + R_{ON}) + C V_S^2 f\,R_L^2/(R_L + R_{ON})^2$. Evaluate it with the numbers of Exercise 8 and $D = 0.25$.
10. **(Concept)** A CMOS inverter has $V_S = 3.3$ V, $V_{TN} = 0.6$ V and $V_{TP} = -0.7$ V. For which inputs is the NFET on? the PFET? For which range are both on, and what does the idealised model say about that range?
11. **(Computation)** A CMOS inverter has $R_{ONp} = 2\ \text{k}\Omega$, $R_{ONn} = 1\ \text{k}\Omega$, $C = 100$ fF, $V_S = 2$ V, $f = 10$ MHz. Find the rise and fall time constants, check that the long-settling assumption holds, and find the dynamic power. What happens to the power if $R_{ONp}$ is halved?
12. **(Concept)** True or false, with a reason. (a) The dynamic power of CMOS depends on the on-resistance of the PFET. (b) Halving $V_S$ halves the dynamic power. (c) Of the energy $CV^2$ drawn from the supply in one cycle, half is returned to the supply when the capacitor discharges. (d) A capacitor dissipates energy when charged. (e) An ideal CMOS inverter that never switches dissipates nothing, but a real one still dissipates something.
13. **(Application)** Starting from the lecture's chip ($10^8$ gates, $C = 0.1$ fF, $V_S = 5$ V, $f = 1$ GHz, CMOS), find the power after lowering $V_S$ to $1.2$ V; after also tripling the frequency; after also leaving $60\%$ of the gates idle.
14. **(Application)** A process datasheet quotes $6$ nW per MHz per gate. A design has $3\times10^7$ gates at $400$ MHz, with $20\%$ of gates switching per cycle. Estimate the power. What energy per gate-cycle does the datasheet imply, and what effective capacitance if $V_S = 1.2$ V?
15. **(Application)** A phone battery is $3.7$ V, $3000$ mAh. The device draws $20$ mW in standby and $1.5$ W in active use. How long does the battery last in standby? in continuous use? A user spends $1$ h per day active and the other $23$ h in standby: how many days does a charge last?
16. **(Derivation)** (a) Derive $P = CV^2 f\tanh\!\big(1/(4fRC)\big)$ for a capacitor charged and discharged through the same $R$ with equal half periods. (b) For $R = 2\ \text{k}\Omega$, $C = 500$ pF, $V = 2$ V, $f = 500$ kHz, evaluate $P$, compare with $CV^2f$ and with the high-frequency limit.
17. **(Application)** The demonstration of Section 13.10 sets $\Delta T = 0.05\,V_S^2 f$ with $f$ in kHz. Predict $\Delta T$ for $V_S = 7$ V and $f = 6$ kHz. At $V_S = 10$ V, what frequency gives $\Delta T = 25$ K? At $V_S = 12$ V, what frequency gives $40$ K?
18. **(Concept and computation)** In the author model of Section 13.9 with $R_{ON} \propto 1/(V_S - V_T)$, $V_T = 0.35$ V, the supply drops from $1.0$ V to $0.7$ V. Find the ratios of energy per switching event, of delay, and of the energy-delay product. Which supply minimises the energy-delay product among $0.5$ V, $0.7$ V and $1.0$ V?

### Solutions

> **Solution 13.1**
>
> The current is $i = v/R = 9/150 = 0.06$ A $= 60$ mA. The power is $p = vi = 9\cdot 0.06 = 0.54$ W (check: $v^2/R = 81/150 = 0.54$ W). In $10\cdot 60 = 600$ s the energy is $E = pT = 0.54\cdot 600 = 324$ J.

> **Solution 13.2**
>
> With the associated convention, $p = vi = 5\cdot(-2) = -10$ W. The negative sign means the element *supplies* $10$ W to the rest of the circuit (current really leaves its $+$ terminal, like a battery in use). In $2$ h $= 7200$ s it supplies $10\cdot 7200 = 72\,000$ J $= 72$ kJ.

> **Solution 13.3**
>
> For a long charge, the supplied energy is $CV^2 = 4.7\times10^{-6}\cdot 25 = 117.5\ \mu$J. Half is stored, $\tfrac12 CV^2 = 58.75\ \mu$J, and half is dissipated, $58.75\ \mu$J. The same numbers hold for $220\ \Omega$, since $R$ does not appear. What changes is the speed and the peak power. The time constants are $2.2\ \text{k}\Omega\cdot 4.7\ \mu\text{F} = 10.34$ ms and $220\cdot 4.7\ \mu\text{F} = 1.034$ ms. The peak dissipation, at $t = 0$ when the full $V$ is across the resistor, is $V^2/R = 25/2200 = 11.36$ mW and $25/220 = 113.6$ mW respectively: ten times larger for a ten times smaller resistor, but lasting ten times shorter.

> **Solution 13.4**
>
> $\tau = RC = 500\cdot 2\times10^{-6} = 1$ ms, so $T_1 = 2\tau$ and $x = e^{-2} = 0.135335$. $CV^2 = 2\times10^{-6}\cdot 36 = 72\ \mu$J. Then
>
> $E_S = CV^2(1 - x) = 72\cdot 0.864665 = 62.256\ \mu$J,
>
> $E_C = \tfrac12 CV^2(1-x)^2 = 36\cdot 0.747645 = 26.915\ \mu$J,
>
> $E_R = \tfrac12 CV^2(1 - x^2) = 36\,(1 - 0.018316) = 35.341\ \mu$J.
>
> Balance: $26.915 + 35.341 = 62.256\ \mu$J $= E_S$.

> **Solution 13.5**
>
> From Section 13.3, $E_R = \tfrac12 CV^2(1 - x^2) = \tfrac12 CV^2(1-x)(1+x)$ and $E_S = CV^2(1 - x)$. Dividing, for $x \neq 1$ (that is $T_1 > 0$):
>
> $\dfrac{E_R}{E_S} = \dfrac{\tfrac12 (1-x)(1+x)}{1 - x} = \dfrac{1+x}{2}$.
>
> Since $x = e^{-T_1/RC}$ lies in $(0, 1)$, the ratio lies in $(\tfrac12, 1)$: at least half, with $\tfrac12$ only in the limit of very long charging and $1$ for very short charging (when the capacitor barely charges, almost everything is dissipated). Check with Exercise 4: $(1 + 0.135335)/2 = 0.56767$, and $35.341/62.256 = 0.56767$.

> **Solution 13.6**
>
> $\tau = 1$ ms, $t = 0.5$ ms $= 0.5\tau$, initial energy $\tfrac12 CV^2 = 50\ \mu$J. The resistor dissipates $\tfrac12 CV^2(1 - e^{-2t/\tau}) = 50\,(1 - e^{-1}) = 50\cdot 0.632121 = 31.606\ \mu$J. The remaining capacitor voltage is $10 e^{-0.5} = 6.065$ V, which stores $\tfrac12\cdot 10^{-6}\cdot 6.065^2 = 18.394\ \mu$J. The two add to $50\ \mu$J.

> **Solution 13.7**
>
> Energy per cycle: $CV^2 = 30\times10^{-15}\cdot 1.21 = 36.3$ fJ. Dynamic power of one gate: $36.3\times10^{-15}\cdot 3\times10^{9} = 108.9\ \mu$W. All gates switching would give $2\times10^{6}\cdot 108.9\ \mu\text{W} = 217.8$ W; at $15\%$, $0.15\cdot 217.8 = 32.67$ W.

> **Solution 13.8**
>
> Static: $\dfrac{V_S^2}{2(R_L + R_{ON})} = \dfrac{25}{22\,000} = 1.1364$ mW. Dynamic: $C V_S^2 f\,\dfrac{R_L^2}{(R_L+R_{ON})^2} = 20\times10^{-15}\cdot 25\cdot 10^{7}\cdot\left(\dfrac{10}{11}\right)^2 = 5\ \mu\text{W}\cdot 0.826446 = 4.132\ \mu$W. Ratio static/dynamic: $1136.4/4.132 = 275$. At this frequency the standby power dominates by a factor of $275$.

> **Solution 13.9**
>
> Retrace Section 13.4 with $T_1 = DT$ instead of $T/2$. The phase-1 energy is $V_S^2 T_1/(R_L + R_{ON}) - CV_S^2 R_L R_{ON}/(R_L + R_{ON})^2$ and the phase-2 energy is $CV_S^2 R_L/(R_L + R_{ON})$; both derivations used only that $T_1$ and $T_2$ are long compared with the time constants, not that they are equal. The $C$-terms combine as before to $CV_S^2R_L^2/(R_L + R_{ON})^2$ and only the static term involves $T_1$. Dividing by $T$ gives $P = D\,V_S^2/(R_L + R_{ON}) + CV_S^2 f\,R_L^2/(R_L + R_{ON})^2$. With $D = 0.25$, the static term is $0.25\cdot 25/11\,000 = 568.18\ \mu$W; the dynamic term is unchanged, $4.132\ \mu$W. Total: $572.31\ \mu$W. (Check: with $D = \tfrac12$ the first term is $1136.4\ \mu$W, as in Exercise 8.)

> **Solution 13.10**
>
> The NFET is on for $v_{IN} \ge 0.6$ V. The PFET has $v_{GS} = v_{IN} - 3.3$ and is on when $v_{IN} - 3.3 \le -0.7$, that is $v_{IN} \le 2.6$ V. Both are on for $0.6\ \text{V} \le v_{IN} \le 2.6$ V. The idealised model never visits this range: digital inputs are $0$ V (only the PFET on) and $3.3$ V (only the NFET on), so the idealised model says nothing about it. In a real inverter the input passes through the range during every transition, and a brief short-circuit current flows.

> **Solution 13.11**
>
> Rise: $\tau_r = R_{ONp}C = 2000\cdot 10^{-13} = 200$ ps. Fall: $\tau_f = R_{ONn}C = 1000\cdot 10^{-13} = 100$ ps. The half period is $1/(2f) = 50$ ns, which is $250$ times $\tau_r$: the long-settling assumption holds. Power: $CV_S^2 f = 10^{-13}\cdot 4\cdot 10^{7} = 4\ \mu$W. Halving $R_{ONp}$ halves the rise time to $100$ ps but leaves the power at $4\ \mu$W, since the resistances do not appear in the formula.

> **Solution 13.12**
>
> (a) False: the energy per cycle is $CV_S^2$ whatever the resistances, provided the half periods are long enough for the capacitor to settle. (b) False: power goes as $V_S^2$, so halving $V_S$ divides it by four. (c) False: nothing returns to the supply. During discharge the capacitor sends its stored energy, $\tfrac12 CV^2$, into the pull-down resistance as heat; the supply gives $CV^2$ per cycle and all of it is dissipated, half in each half-cycle. (d) False: a capacitor stores energy and can return it; the dissipation in charging occurs in the resistor. (e) True: in the ideal model there is no path from supply to ground and no switching, so $P = 0$; real devices have leakage currents (the lecture mentions currents leaking through the drains and elsewhere), so there is some standby power.

> **Solution 13.13**
>
> Baseline: $NCV^2f = 10^8\cdot 10^{-16}\cdot 25\cdot 10^9 = 250$ W. At $1.2$ V: $250\cdot(1.2/5)^2 = 250\cdot 0.0576 = 14.4$ W. Tripling $f$: $43.2$ W. Leaving $60\%$ idle means $40\%$ active: $0.4\cdot 43.2 = 17.28$ W.

> **Solution 13.14**
>
> Power if every gate switched every cycle: $6\ \text{nW/MHz}\cdot 400\ \text{MHz} = 2.4\ \mu$W per gate, so $3\times10^7\cdot 2.4\ \mu\text{W} = 72$ W. At $20\%$: $14.4$ W. Energy per gate-cycle: $6\ \text{nW}/1\ \text{MHz} = 6\times10^{-15}$ J $= 6$ fJ. With $CV^2 = 6$ fJ and $V_S = 1.2$ V, $C = 6\times10^{-15}/1.44 = 4.17$ fF. This effective capacitance is our inference from the datasheet number, not a quoted value.

> **Solution 13.15**
>
> Battery energy: $3.7\ \text{V}\cdot 3\ \text{Ah} = 11.1$ Wh. Standby at $20$ mW: $11.1/0.02 = 555$ h $= 23.1$ days. Continuous use at $1.5$ W: $11.1/1.5 = 7.4$ h. Mixed day: $1.5\cdot 1 + 0.02\cdot 23 = 1.96$ Wh per day, so a charge lasts $11.1/1.96 = 5.66$ days. The active hour uses $1.5/1.96 = 77\%$ of the daily energy, even though it is only $1/24$ of the day, which is why both numbers on a phone's specification sheet matter.

> **Solution 13.16**
>
> (a) See Section 13.8: with $x = e^{-T/(2\tau)}$, $v_H = V/(1+x)$ and $v_L = Vx/(1+x)$, the source supplies charge $C(v_H - v_L)$ at voltage $V$ per cycle, $E = CV^2(1-x)/(1+x) = CV^2\tanh(T/(4\tau))$, and $P = Ef$ with $T = 1/f$. (b) $\tau = 2000\cdot 500\times10^{-12} = 1\ \mu$s. The argument is $1/(4\cdot 5\times10^{5}\cdot 10^{-6}) = 0.5$. $\tanh 0.5 = 0.462117$. $CV^2f = 500\times10^{-12}\cdot 4\cdot 5\times10^{5} = 1$ mW. So $P = 462.1\ \mu$W: less than half of the naive $1$ mW. The high-frequency limit is $V^2/(4R) = 4/8000 = 500\ \mu$W, which the true value approaches from below as $f$ increases.

> **Solution 13.17**
>
> $\Delta T = 0.05\cdot 49\cdot 6 = 14.7$ K, so the part would be at about $34.7\ {}^\circ$C starting from $20\ {}^\circ$C. At $10$ V, $0.05\cdot 100\,f = 25$ gives $f = 5$ kHz. At $12$ V, $0.05\cdot 144\,f = 40$ gives $f = 40/7.2 = 5.56$ kHz.

> **Solution 13.18**
>
> Energy per event $\propto V_S^2$: ratio $(0.7/1.0)^2 = 0.49$. Delay $\propto R_{ON} \propto 1/(V_S - V_T)$: ratio $(1.0 - 0.35)/(0.7 - 0.35) = 0.65/0.35 = 1.857$. Energy-delay product ratio: $0.49\cdot 1.857 = 0.910$, so a 9% improvement while the speed nearly halves. At $0.5$ V: energy $0.25$; delay $0.65/0.15 = 4.333$; product $1.083$, worse than at $1.0$ V. The product is proportional to $V_S^2/(V_S - V_T)$ in this model, which equals $1/0.65 = 1.538$ per volt at $1.0$ V, $0.49/0.35 = 1.4$ at $0.7$ V, and $0.25/0.15 = 1.667$ at $0.5$ V. So $0.7$ V is the best of the three. (Calculus: the minimum of $V^2/(V - V_T)$ is at $V = 2V_T = 0.7$ V, exactly the middle candidate.) This is the author's model, not a result of the course.

## 13.12 Summary

Power is $p = vi$, energy is its time integral, and the careful words are *supplied* (by sources), *stored* (in capacitors and inductors) and *dissipated* (in resistors). Charging a capacitor from zero to $V$ through any resistor takes $CV^2$ from the source, stores $\tfrac12 CV^2$ and burns $\tfrac12 CV^2$; discharging burns the stored half. So every charge-discharge cycle costs $CV^2$ and the average power is $CV^2 f$, with no dependence on the resistance as long as each half period is long compared with the time constants.

What to remember:

- $p = vi$; a resistor dissipates $v^2/R = i^2R$; a capacitor stores $\tfrac12 Cv^2$ and dissipates nothing.
- Charging $C$ through $R$ for a long time: supplied $CV^2$, stored $\tfrac12 CV^2$, dissipated $\tfrac12 CV^2$, independent of $R$. For a finite time $T_1$, the resistor dissipates the fraction $(1 + e^{-T_1/RC})/2$ of the supplied energy.
- Resistor-pull-up inverter with load $C$ and equal high and low times: $P = \dfrac{V_S^2}{2(R_L + R_{ON})} + CV_S^2 f\,\dfrac{R_L^2}{(R_L + R_{ON})^2}$, a *static* (standby) term plus a *dynamic* term.
- The lecture's chip of $10^8$ gates needs $125$ kW static and $250$ W dynamic: raising $R_L$ costs speed, lowering $V_S$ is not enough.
- CMOS replaces the pull-up resistor by a PFET that is on when the NFET is off. Ideally there is never a path from supply to ground, so the standby power is zero, and the rise time is of the same order as the fall time. Its power is $CV_S^2 f$.
- The knobs are $V_S$ (squared), $f$, and the fraction of gates that switch (idle units are not clocked). Real CMOS has leakage, and real inverters have a short-circuit current during transitions.
- When the half period is not much longer than $RC$, $CV^2 f$ overestimates; the true power is $CV^2f\tanh(1/(4fRC))$.
- Dissipated power appears as heat: the temperature rise of the demonstration scales as $V_S^2 f$.

Open edges: the lecture's models assume ideal switches, constant $R_{ON}$, and long settling times; leakage and short-circuit currents are mentioned or outside the course, and the way real transistor resistance changes with supply voltage (Section 13.9) is our illustration. The extension to CMOS gates with more than one input (NAND and NOR built with series and parallel PFETs and NFETs) is not treated in these lectures.

## Sources

- MIT OpenCourseWare, 6.002 Circuits and Electronics, Spring 2007 (Anant Agarwal and Jeffrey Lang), https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/ — Lecture 22 (transcript and slides, "Energy and Power"): power and energy of a resistor, the charge-discharge circuit with two switches, the $CV^2$ and $CV^2f$ results, the average power of the loaded resistor-pull-up inverter (whose detailed algebra the lecture refers to Section 12.3 of the course notes, which we did not use; the derivation here is our own), the chip-level numbers and the processor datasheet.
- Lecture 23 (transcript and slides, "Energy, CMOS"): the review of static and dynamic power, the PFET, the CMOS inverter and complementary pull-up and pull-down, the absence of standby power, the dynamic power $CV^2f$, supply-voltage scaling, idling function units, leakage and the temperature demonstration.
- 6.002, Demo 18 (energy and power in an RC network) and Demo 18RP (energy and power in CMOS): setting sheets used for the frequency dependence of the supply current and for the temperature predictions of Section 13.10. The schematic of the second sheet was not machine-readable and was not used beyond its stated purpose and settings.
- The tanh formula of Section 13.8, the energy-delay model of Section 13.9, the datasheet estimates and the numerical examples and exercises are the author's own; sections and remarks marked "Beyond the course" go beyond the lectures.
