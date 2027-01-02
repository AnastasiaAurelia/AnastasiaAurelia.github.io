## 13.1 The schematic that does not show the circuit

You can draw a perfect amplifier and build a useless one. A schematic lists the components you chose and how they are connected. It says nothing about how long the wires are, how close two of them run side by side, where the current from the power amplifier returns to the supply, or which end of a cable is connected to what. Every one of those physical facts adds a resistor, a capacitor or an inductor that is not on the drawing. At audio frequencies and low gain you can often ignore them. At high gain, at high frequency, or with a large current flowing near a small signal, they decide whether the circuit works.

Laboratory No. 1 of 6.101 says it bluntly: stray or parasitic elements "aren't on the schematic, but they have a huge influence on circuit behavior", above about 100 kHz especially. Laboratory No. 6 ends the course on an audio preamplifier and mixer, and the last part of the course is an open design project. Both are places where these effects bite. The 6.101 syllabus lists the "practical matters" that this chapter covers, in this order: physical layout and intercircuit coupling; $V_{CC}$ and $V_{EE}$ bypassing, including capacitors and resistors at very high frequencies; interference and shielding; grounding and ground sequencing; optoelectronic isolators.

The chapter has three parts. Sections 13.2 to 13.6 build a small set of models, each one a single passive element added to the ideal schematic, and use them to predict numbers. Section 13.4 includes a problem from Quiz 2 in which a 0.1 Ω piece of wire feeds a power-amplifier current back into a transistor stage. Section 13.7 applies the models to the Laboratory No. 6 audio front end. Sections 13.8 and 13.9 describe how the final design project is organised and point to further reading.

> **Key idea: parasitic elements**
>
> Every physical conductor has resistance, inductance and capacitance to its surroundings. A layout rule is a way of making the parasitic element that would hurt you small, or of moving it to a place where it does no harm.

A word on honesty about numbers. The course gives the *rules* (short leads, inputs away from outputs, a single ground point, bypass capacitors at the supply entry) but mostly not the magnitudes. Where this chapter needs a magnitude, such as "about 1 nH per millimetre of lead" or "an electrolytic capacitor has a series resistance of about 0.1 Ω", it is a representative value chosen by the author, and it is labelled as such. Use a data sheet or a measurement for a real design.

## 13.2 Layout and unwanted coupling between stages

### Three routes for a signal to go where you did not send it

A signal can leave one part of a circuit and arrive at another by three routes besides the wire you drew.

1. **Capacitive coupling.** Any two conductors at different voltages form a capacitor. A changing voltage on one drives a current $C\,dv/dt$ into the other.
2. **Inductive (magnetic) coupling.** A changing current in one loop produces a changing magnetic flux through a neighbouring loop and induces a voltage in it.
3. **Common-impedance coupling.** Two circuits share a piece of wire, usually a ground or supply wire. The current of one circuit produces a voltage across that wire, and the other circuit sees it as part of its own signal. Section 13.4 treats this case, which is the one in Quiz 2.

This section works on the first, because it is the one that the Laboratory No. 1 layout directions are mostly aimed at.

### A model of capacitive coupling

Picture an "aggressor" node with voltage $v_a$, for example an amplifier output, and a "victim" node, for example an amplifier input. The victim sits at the end of a resistance $R$ to ground (the Thevenin resistance of whatever drives it, in parallel with whatever loads it). Between the two nodes there is a small stray capacitance $C_s$, a picofarad or less for two wires a centimetre apart. The victim node may also have a capacitance $C_p$ to ground. Here is the circuit:

<!-- visual:f13-1 -->

The figure shows the model on the left and, on the right, the coupled fraction $|v_v/v_a|$ against frequency for three values of $R$. Notice that the curves rise at 20 dB per decade, then level off at a ceiling, and that a smaller $R$ pushes the whole curve to the right.

Derive the fraction. The stray capacitor and the parallel combination of $R$ and $C_p$ form a voltage divider with impedances $Z_1 = 1/(j\omega C_s)$ and $Z_2 = R \parallel 1/(j\omega C_p) = R/(1 + j\omega R C_p)$, where $\omega = 2\pi f$ and $j$ marks the 90° phase shift of a capacitor. The divider rule gives

$$
\frac{v_v}{v_a} = \frac{Z_2}{Z_1 + Z_2} = \frac{R/(1 + j\omega R C_p)}{\dfrac{1}{j\omega C_s} + \dfrac{R}{1 + j\omega R C_p}} .
$$

Multiply the top and bottom by $j\omega C_s\,(1 + j\omega R C_p)$. The top becomes $j\omega C_s R$. The bottom becomes $(1 + j\omega R C_p) + j\omega C_s R = 1 + j\omega R (C_s + C_p)$. So

$$
\frac{v_v}{v_a} = \frac{j\omega R C_s}{1 + j\omega R (C_s + C_p)} .
$$

Two limits tell you the whole story.

- When $\omega R(C_s + C_p) \ll 1$, the denominator is close to 1 and $|v_v/v_a| \approx \omega R C_s$. The coupled fraction grows in proportion to frequency, to the stray capacitance and to the victim's resistance. This is the rising part of the curves.
- When $\omega R(C_s + C_p) \gg 1$, the fraction tends to $C_s/(C_s + C_p)$, the ratio of a capacitive divider. The resistance no longer matters. This is the ceiling.

The corner between them is at $f_c = 1/(2\pi R (C_s + C_p))$.

> **Worked example 13.1: how much leaks across a picofarad?**
>
> An aggressor swings 5 V. A stray $C_s = 1$ pF couples it into a victim node with $R = 100$ kΩ and negligible $C_p$. At $f = 10$ kHz, $\omega R C_s = 2\pi (10^4)(10^{-12})(10^5) = 6.283\times 10^{-3}$. This is far below 1, so the approximation applies: the coupled fraction is $6.28\times 10^{-3}$ and the victim sees $5 \times 6.283\times 10^{-3} = 31.4$ mV.
>
> At 1 MHz the product is $0.628$, no longer small. The exact magnitude is $0.628/\sqrt{1 + 0.628^2} = 0.532$, so 53% of the aggressor appears at the victim: 2.66 V.
>
> Now lower the victim's resistance to 1 kΩ and stay at 1 MHz. The product is $6.283\times 10^{-3}$ again, so the fraction is $6.28\times 10^{-3}$ and the victim sees 31.4 mV. One hundred times less resistance bought one hundred times less coupling.

The moral is the one the course applies in its layout directions: keep **high-impedance nodes** short and small, keep them away from **high-swing nodes**, and remember that a layout that is quiet at 10 kHz can be unusable at 1 MHz.

### Input near output: how a small capacitor becomes a big error

The victim that matters most is the input of a high-gain amplifier, because the amplifier magnifies whatever arrives. Suppose stray capacitance $C_s$ couples the output back to the input side. The source of the aggressor is now the amplifier itself, so the coupling is feedback around the whole amplifier, with a loop gain $T = A k$, where $A$ is the gain from the victim node to the output and $k$ is the coupled fraction of Section 13.2. If $|T|$ is small, the gain changes by about a factor $1/(1 - T)$. If $|T|$ reaches 1 with the right phase, the circuit oscillates. The course's layout directions say exactly this in one sentence: keep inputs away from outputs "to avoid undesirable negative or positive feedback".

> **Worked example 13.2: a microphone stage near its own output**
>
> Take the microphone path of Section 13.7: an inverting stage of gain $-39$ with input resistor $R_{in} = 1$ kΩ, followed by the inverting mixer of gain $-10$. From the microphone input node to the mixer output the gain is $+390$ (51.8 dB), and the source resistance is 1 kΩ. The left end of $R_{in}$ is the victim node. Its resistance to ground is the source resistance in parallel with $R_{in}$ (the far end of $R_{in}$ is a virtual ground), that is $1\text{ k}\Omega \parallel 1\text{ k}\Omega = 500\ \Omega$. Suppose a stray $C_s = 0.5$ pF links the mixer output to that node, which is exactly what happens if the output wire runs beside the microphone input wire.
>
> At 50 kHz, the top of the audio band, $k \approx \omega R C_s = 2\pi (5\times 10^4)(500)(0.5\times 10^{-12}) = 7.85\times 10^{-5}$. The loop gain magnitude is $|T| = 390 \times 7.85\times 10^{-5} = 0.0306$. Because the coupled fraction is $k \approx j\omega R C_s$, it is a quarter-turn (90°) ahead of the aggressor, so $T \approx j\,0.031$ and the gain is multiplied by $1/(1 - j\,0.031)$. That factor has a magnitude of $1/\sqrt{1 + 0.031^2} \approx 0.9995$ and a phase of about $+1.8^\circ$. So the stray capacitor mostly shows up as a small phase error, and the magnitude error is much smaller than $|T|$. An op-amp's own phase lag at 50 kHz turns part of the 3% perturbation into a magnitude error, so the response error can reach a few per cent, but not more than $|T|$. At 5 kHz everything is ten times smaller.
>
> If the amplifier kept its full gain to higher frequencies, $|T|$ would reach 1 where $\omega R C_s A = 1$: $f = 1/(2\pi\, 500\,(0.5\times 10^{-12})(390)) = 1.63$ MHz. Oscillation needs $T$ to be real and at least 1, and the 90° of the coupling is cancelled by about 90° of lag from the op-amp only near its gain-bandwidth frequency. A real op-amp has run out of gain by 1.63 MHz, which is why this layout error appears as a small response and phase error in the band and not as an oscillation. An amplifier with more bandwidth and more gain would be a different story.

### Layout rules from the course, with reasons

Laboratory No. 1's handout gives a set of protoboard rules. Each one is a way of controlling a parasitic element listed above:

| Rule in the handout | Parasitic it controls |
|---|---|
| Keep leads, especially signal leads, as short as possible; clip component leads before a permanent installation | Lead inductance; capacitance between long parallel leads |
| Copy the schematic: inputs at the left, grounds at the bottom, positive supply highest, negative lowest | Inputs kept away from outputs, so the coupling $k$ is small |
| Ground the aluminium plate under the protoboards to the ground bus | Capacitance between neighbouring receptacles is routed to ground instead of across the circuit; some shielding |
| If receptacles still couple, leave an unused one between two used ones and ground it | A grounded conductor between two nodes intercepts their field lines |
| Leave an unused protoboard between two parts of a big circuit if they interfere | Distance: coupling capacitance falls as separation grows |
| Twist the supply and ground leads together, and bypass both supplies with 0.1 μF at the point of entry | Loop area of the supply wiring (Section 13.5); supply impedance (Section 13.3) |

Notice how ordinary these look and how much physics each one hides. "Inputs at the left, outputs at the right" is not tidiness. It is the layout in which the largest signals (at the right) are furthest from the smallest (at the left).

### Beyond the protoboard: the dead-bug technique

The project notes state a limit: the protoboards in the lab kit are fine up to about 1 MHz, and above that "the stray capacity is just too much". For higher frequencies the notes prescribe "dead bug" construction: a piece of copper-clad board is the ground plane, every ground connection is soldered directly to the copper with the shortest possible lead, and everything else is wired point to point, floating in air, with ICs and transistors turned upside down so that they look like dead bugs with their legs in the air. The copper becomes a common ground and an RF shield, and it gives stray capacitance somewhere harmless to go: to ground, rather than between circuit nodes, or to a hand, a power supply or a case. When the RF circuit is mature, the notes advise a metal case, especially for anything hand-held.

The universal perforated boards in the stockroom can be made partly equivalent by joining all the unused copper pads together and grounding them.

## 13.3 Bypassing the supplies, and what capacitors and resistors really are at high frequency

### The problem: a supply is not an ideal voltage source

The circuit diagram has a symbol "+15 V" that holds 15 V whatever current it is asked for. The real supply is at the end of wires, and those wires have resistance and inductance. Whenever a stage draws a sudden pulse of current, the voltage at its supply pin dips by $L\,di/dt$ plus $iR$. Other stages that hang on the same wires see the dip, and it appears as noise or, if the coupling reaches back to an input, as oscillation. The handout on the 555 timer gives a concrete example: the chip "generates a very big supply-current glitch during each output transition", about 150 mA, and the lab says to place a hefty bypass capacitor of about 100 μF from the supply pin to ground, physically near the chip.

The remedy is a **bypass** (or decoupling) capacitor from the supply pin to ground, placed as close as possible to the pin. It supplies the glitch from a tiny loop right at the chip, so that the current does not have to come down the long supply wire.

### Two jobs for two sizes of capacitor

A capacitor can only supply charge $Q$ at the price of a voltage droop $\Delta V = Q/C$. So the *size* of the capacitor sets how big a charge pulse it can supply without the rail dipping. And the capacitor's *speed* (how fast it can supply current) is set by its own inductance. These two properties pull in opposite directions in real parts, which is why layouts use a large capacitor and a small one in parallel.

> **Worked example 13.3: how much droop does a glitch cause?**
>
> A chip draws a 150 mA pulse lasting 100 ns, so it takes $Q = (0.15)(100\times 10^{-9}) = 15$ nC from the local bypass capacitor. (The pulse length is an assumption chosen for illustration; the handout gives the height, not the duration.)
>
> With a 100 nF capacitor the droop is $\Delta V = Q/C = 15\times 10^{-9}/10^{-7} = 0.15$ V.
>
> With 1 μF it is 15 mV. With 100 μF it is 0.15 mV.
>
> A 100 nF capacitor alone droops 150 mV for a 100 ns, 150 mA glitch. That is why the handout asks for a "hefty" capacitor for this chip, even though 100 nF is the usual size for quiet logic and op-amps. It also explains why the same handout says the CMOS versions of the 555, which draw far less current, avoid the problem.

### The capacitor with its parasitic elements

A real capacitor is not just $C$. Its leads and internal connections add a series inductance (equivalent series inductance, ESL) and its dielectric and foils add a series resistance (ESR). The model is a series RLC chain:

$$
Z(f) = \mathrm{ESR} + j\,2\pi f\,\mathrm{ESL} + \frac{1}{j\,2\pi f\,C} .
$$

At low frequency the last term dominates and the part behaves as a capacitor. At high frequency the inductive term dominates and the part behaves as an inductor. In between there is a **self-resonant frequency** where the two reactances cancel,

$$
f_0 = \frac{1}{2\pi\sqrt{\mathrm{ESL}\cdot C}} ,
$$

and there $|Z| = \mathrm{ESR}$, the minimum. Above $f_0$, adding capacitance does nothing; the part is an inductor, and $|Z| \approx 2\pi f\,\mathrm{ESL}$.

> **Worked example 13.4: a big and a small capacitor**
>
> Use these representative values (assumed for illustration): an electrolytic with $C = 100\ \mu$F, $\mathrm{ESR} = 0.1\ \Omega$, $\mathrm{ESL} = 20$ nH, and a ceramic with $C = 100$ nF, $\mathrm{ESR} = 0.05\ \Omega$, $\mathrm{ESL} = 15$ nH.
>
> Self-resonance of the electrolytic: $f_0 = 1/(2\pi\sqrt{(20\times 10^{-9})(10^{-4})}) = 112.5$ kHz. Of the ceramic: $f_0 = 1/(2\pi\sqrt{(15\times 10^{-9})(10^{-7})}) = 4.11$ MHz.
>
> At 1 kHz the electrolytic has $X_C = 1/(2\pi\cdot 10^3\cdot 10^{-4}) = 1.59\ \Omega$ and $|Z| = 1.59\ \Omega$ (the small ESR and ESL barely change it). At 100 MHz the ceramic's reactance is $2\pi(10^8)(15\times 10^{-9}) = 9.42\ \Omega$, and its $|Z|$ is about 9.4 Ω, no better than a 15 nH piece of wire.
>
> At 1 MHz the electrolytic is already inductive with $|Z| = 0.159\ \Omega$, the ceramic (just below its resonance) shows $|Z| = 1.50\ \Omega$.

You could conclude that the electrolytic is better at 1 MHz. That is true of the impedance but it is a narrow conclusion: the electrolytic's impedance at high frequency is set by ESL, and a real design adds the ceramic in parallel because its ESL is smaller and its resonance is higher. Put both on the rail and the two parts cover different frequency ranges, with one caution. Between the two resonances, the electrolytic looks inductive and the ceramic looks capacitive, and an inductor in parallel with a capacitor has a parallel resonance, a *peak* in impedance. With the values above the peak of the parallel combination is about 0.42 Ω near 2.0 MHz. The interactive below lets you move it around.

<!-- visual:i13-1 -->

Use the sliders to reduce the ESL of the ceramic and watch the peak move up in frequency. Then raise its ESR and notice that the peak is damped, at the price of a less good minimum. Every real layout makes a compromise in exactly this region.

<!-- visual:f13-2 -->

The static figure shows the impedance magnitude of the two single capacitors of Worked example 13.4 on logarithmic axes, with the inductive rise at the right and the self-resonance dip marked on each.

### Resistors and the Zener at high frequency

A resistor has lead inductance in series and stray capacitance in parallel, and which one matters depends on the value. A high-value resistor is dominated by its parallel capacitance: it looks like $R$ in parallel with $C_p$, so its impedance falls above $f = 1/(2\pi R C_p)$. A low-value resistor is dominated by its lead inductance: its impedance rises above $f = R/(2\pi L)$.

> **Worked example 13.5: a 100 kΩ resistor at 1 MHz**
>
> Assume $C_p = 0.5$ pF across a 100 kΩ resistor (a typical order of magnitude for a small leaded part on a board). The corner is $1/(2\pi\,10^5\,0.5\times 10^{-12}) = 3.18$ MHz. At 1 MHz, $\omega C_p = 2\pi (10^6)(0.5\times 10^{-12}) = 3.14\times 10^{-6}$ S, while $1/R = 10^{-5}$ S. The admittance magnitude is $\sqrt{(10^{-5})^2 + (3.14\times 10^{-6})^2} = 1.0486\times 10^{-5}$ S, so $|Z| = 95.4$ kΩ with a phase of $-17.4^\circ$. The resistor is 4.6% low in magnitude and is no longer purely resistive.
>
> A 10 Ω resistor with 20 nH of lead inductance has its corner at $10/(2\pi\cdot 20\times 10^{-9}) = 79.6$ MHz. Below that it is a resistor; well above it, it is an inductor.

This is also why a voltage-divider probe has to be compensated (Section 13.5), and why the handout on the Zener regulator suggests bypassing a Zener "with a small 100 nF or 10 nF capacitor" to cut its high-frequency noise ("Zeners make great noise generators!"), while a big electrolytic across the Zener would do much less for the ripple than putting the same capacitance into the filter capacitor (Chapter 12).

### Where the bypass capacitor goes

Three rules follow from the model.

- Put the capacitor **at the supply pin**, with the shortest possible leads. Every millimetre of lead is about a nanohenry (an author's rule of thumb, not a course figure) and it adds straight to the ESL.
- Bypass **both** supplies of a dual-supply op-amp, positive and negative, to ground. The lab directions do this with 0.1 μF capacitors where the supply leads enter the protoboard, and the op-amp circuits of the course carry 0.1 μF from each supply pin to ground (as in the Quiz 2 schematic).
- Use a bigger capacitor (tens to hundreds of microfarads) at the board entry for the low-frequency glitch current, and a small ceramic at each chip. The two do different jobs, as the droop calculation and the impedance curves show.

## 13.4 Grounding, common-impedance coupling and the 0.1 Ω wire

### Ground is a wire, not a place

On a schematic, every ground symbol is the same node with exactly 0 V. In a real circuit the ground symbols are joined by pieces of wire or copper, each with a resistance and an inductance. When current flows through such a piece, its two ends are at different voltages, and a circuit that uses one end as its reference sees the difference as an input signal. The same holds for a supply wire.

This is **common-impedance coupling**. Two circuits share a segment of wire of impedance $Z$. Circuit 2 draws a current $i_2$. The voltage $i_2 Z$ appears in series with the reference of circuit 1. Circuit 1 has no way to tell this from a signal.

> **Worked example 13.6: a 0.1 Ω shared return**
>
> A small-signal source of 10 mV peak feeds an amplifier whose ground reference is the same wire segment that carries the return current of a power stage. The segment has $R = 0.1\ \Omega$ (a long thin wire) and the power stage draws a 1 A peak.
>
> The error voltage is $i R = (1)(0.1) = 0.1$ V peak. The signal is 10 mV. The error is **ten times the signal**, or $20\log_{10} 10 = +20$ dB above it.
>
> Improving the wire to 2 mΩ with a heavy bus drops the error to $(1)(0.002) = 2$ mV, still 20% of the signal ($-14$ dB). Making the wire better helps, but it never reaches "negligible". Breaking the sharing does: if the input's ground reference goes by its own wire to the supply's common point, the power current never flows through it, and the only current in it is the tiny input current of the amplifier.

### Single-point grounding and ground sequencing

The cure used throughout the course is to bring every ground return to **one point**. The Laboratory No. 1 handout gives two instances. The first ground bus is the reference for the circuit. A second ground bus may be used "sparingly", and must never be connected to the first "except at ONE point", because two connections between two buses form a loop in which any magnetic field or any ground current drives a circulating current (a **ground loop**). The same handout asks you to run the supply and ground leads from the binding posts as a short twisted cable, so that the loop enclosed by the supply wires is tiny.

The 6.101 syllabus lists "ground sequencing" as a topic, but the retained course materials give no more than the rule above. The general practice that the phrase points to is the following (it is standard engineering practice that this chapter presents as its own synthesis, not a course derivation): arrange the grounds like the branches of a tree that meets at a single **star point** at the supply. The circuits carrying large, noisy currents (power stage, relay drivers) each have their own wire to the star. The most sensitive circuits (microphone input, reference voltages) also have their own wire, and nothing else flows through it. "Sequencing" then means the order in which you connect things to the star: the quiet returns connect at the point closest to the supply's own reference, and the noisy returns are separate branches rather than links in the quiet chain.

<!-- visual:f13-3 -->

The figure draws the same three blocks, a microphone stage, a line-level stage and a power stage, twice. On the left they are daisy-chained along one ground wire. On the right they form a star. Follow the power stage's return current in each: on the left it flows past the microphone stage's ground connection, on the right it does not.

Try different values of the shared resistance and the load current yourself:

<!-- visual:i13-2 -->

### Earth ground and the oscilloscope

One ground is special: the **earth** ground of the mains wiring. The solutions of Problem Set 1 stress a point that many students miss: the ground lead of an oscilloscope probe is connected to earth ground, and so are the grounds of many function generators, some multimeters and some power supplies. Clip the scope's ground lead to a circuit node that is not at ground, and you have connected that node to earth. In the problem set's example, a speaker driven differentially by an FET stage has neither terminal at ground, and a ground clip on one terminal shorts it to earth and risks destroying the FET. To look at a voltage between two ungrounded points you use two probes and the scope's difference function, or a differential probe with floating inputs.

### Problem from Quiz 2: a supply wire that talks back

Quiz 2 of 6.101 contains a small problem that puts all of this into one numerical example. A common-emitter transistor stage feeds the input of a class B power amplifier like the one built in Laboratory No. 5. The whole circuit takes its +15 V through a long wire of resistance $0.1\ \Omega$, and that wire also carries the power amplifier's supply current, 1 A peak at 1 kHz. I describe the circuit in my own words so that you can follow without the figure.

- The transistor has a base bias divider of 130 kΩ (from the supply node D to the base) and 13 kΩ (from the base to ground). The source, with $R_s = 10$ kΩ, is coupled to the base through a capacitor.
- The collector resistor is 7.5 kΩ from node D to the collector. The emitter resistor of 750 Ω is bypassed by a large capacitor, so at signal frequencies the emitter is at ground.
- The collector is node C, the non-inverting input of the power amplifier. The amplifier's feedback network is 100 kΩ from the output to the inverting input, and 10 kΩ from the inverting input to ground through a large capacitor (BFC4). The output goes to the load through another large capacitor (BFC5).
- Transistor data: $I_C = 1$ mA, $\beta = 200$, $r_\pi = 5.0$ kΩ, $g_m = 40$ mS, $V_{BE} = 0.6$ V. The op-amp's input current is ignored.

The questions are in two groups. The first is a set of DC and AC gain facts that you need before the noise question makes sense.

> **Worked example 13.7: gains and corners of the power amplifier**
>
> **DC.** With $I_C = 1$ mA, the drop across the collector resistor is $(1\text{ mA})(7.5\text{ k}\Omega) = 7.5$ V, so the collector, node C, sits at $15 - 7.5 = 7.5$ V. At DC the capacitor BFC4 is an open circuit, so no current flows in the 10 kΩ, and the 100 kΩ carries none either (the op-amp's input current is ignored). The amplifier is a voltage follower at DC, with gain 1, so its output is also 7.5 V, and BFC5's positive terminal is at 7.5 V. BFC5 blocks this DC from the load.
>
> **AC.** At signal frequencies BFC4 is a short circuit, so the amplifier is non-inverting with gain $1 + 100/10 = 11$ (20.8 dB). The part that makes the AC gain differ from the DC gain is BFC4.
>
> **Low-frequency corner set by BFC4.** The gain from the non-inverting input to the output is $A(j\omega) = 1 + R_f/(R_g + 1/j\omega C)$, with $R_f = 100$ kΩ, $R_g = 10$ kΩ, $C$ = BFC4. Put over a common denominator, this is $A(j\omega) = \dfrac{1 + j\omega C (R_g + R_f)}{1 + j\omega C R_g}$.
>
> The pole is at $f_p = 1/(2\pi C R_g)$ and the zero at $f_z = 1/(2\pi C(R_g + R_f)) = f_p/11$. The gain is 1 below $f_z$ and 11 above $f_p$. The $-3$ dB point relative to the mid-band gain is the frequency at which $|A|^2 = 121/2$. Let $x = \omega C R_g$. Then $|A|^2 = (1 + 121x^2)/(1 + x^2) = 60.5$, so $1 + 121 x^2 = 60.5 + 60.5x^2$, so $x^2 = 59.5/60.5 = 0.9835$ and $x = 0.9917$.
>
> For $f = 10$ Hz: $C = 0.9917/(2\pi\cdot 10\cdot 10^4) = 1.578\ \mu$F. The simpler rule $C = 1/(2\pi f R_g) = 1.59\ \mu$F is within 1% of this, and is what you would use in a quiz.
>
> Below 10 Hz the gain falls at 20 dB per decade until the zero at $f_z = 10/11 = 0.91$ Hz, and then stops falling: it settles at a gain of 1, or 0 dB. It stops because the 100 kΩ resistor provides a direct feedback path that no longer depends on BFC4, and a follower has unity gain.
>
> **Low-frequency corner set by BFC5.** With BFC4 ignored, the capacitor and the 8 Ω load form a high-pass filter, and its $-3$ dB point is at 10 Hz for $C = 1/(2\pi\cdot 10\cdot 8) = 1990\ \mu$F, about 2000 μF. (This neglects the amplifier's output resistance, which is tiny because of the feedback.)

The second group is the noise question. The 1 A peak signal current goes through the 0.1 Ω wire, so node D, the top of the bias and collector resistors, is not a steady 15 V. We model the drop by a voltage disturbance at D of

$$
v_D = -(0.1\ \Omega)\, i ,
$$

where $i$ is the current drawn from the +15 V line. This is the common-impedance effect of Worked example 13.6. Its peak is $(0.1)(1) = 0.1$ V. Here I simplify by treating $i$ as a 1 kHz sine of 1 A peak, as the quiz does. A true class B stage draws its supply current from this rail only in the half-cycles when the output is positive, and the fundamental of such a half-wave current is half its peak (0.5 A for a 1 A peak). So the numbers below are an upper bound for the 1 kHz component: halve the disturbance and the loop gain for a strict class B stage. The mechanism and the remedies do not change.

What does this disturbance do to the input of the power amplifier? To find out, use superposition. Switch off the signal source (replace it by a short circuit, so $R_s = 10$ kΩ goes to ground), treat BFC2 and BFC3 as short circuits at 1 kHz, and apply $v_D$ at the top of the 130 kΩ and at the top of the 7.5 kΩ.

**The base.** The base node sees, to ground: the 13 kΩ, the transistor's $r_\pi = 5$ kΩ (the emitter is grounded by the bypass capacitor), and $R_s = 10$ kΩ. In parallel these are

$$
R_B = \left(\frac{1}{13\text{ k}} + \frac{1}{5\text{ k}} + \frac{1}{10\text{ k}}\right)^{-1} = 2.653\ \text{k}\Omega .
$$

The 130 kΩ and $R_B$ form a divider from $v_D$, so

$$
v_\pi = v_D \cdot \frac{R_B}{130\text{ k} + R_B} = v_D \cdot \frac{2.653}{132.653} = 0.0200\, v_D .
$$

**The collector.** Current conservation at node C, with the transistor drawing $g_m v_\pi$ into the collector and the power amplifier's input drawing none, gives

$$
\frac{v_C - v_D}{7.5\text{ k}} + g_m v_\pi = 0 \quad\Longrightarrow\quad v_C = v_D - (7.5\text{ k})(g_m v_\pi) .
$$

With $g_m \cdot 7.5\text{ k} = (0.04)(7500) = 300$, the result is $v_C = v_D - 300\,(0.0200)\,v_D = (1 - 6.00)\,v_D = -5.00\,v_D$.

So the disturbance at the amplifier's input has amplitude $5.00 \times 0.1 = 0.50$ V peak. Look at the two contributions: the direct path through the collector resistor contributes $+1 v_D$, and the path through the bias divider and the transistor contributes $-6.00\,v_D$, with the transistor's gain of 300 multiplying the tiny 2% that reaches the base. **The bias divider's contribution dominates, and it is inverted.**

Is this disturbance in phase with the wanted signal? Follow the signs. If the source voltage goes up, the common-emitter stage pulls the collector *down*, and the non-inverting power amplifier follows it, so the output goes down too. Conversely, the disturbance at C is $-5 v_D = +5 (0.1)\,i = +0.5\,i$ (in volts, with $i$ in amperes): it goes *up* when the current being drawn from the +15 V line goes up, that is, when the output swings positive. So the disturbance is in phase with the output and out of phase with the source signal: it is **positive feedback** from output to input through the supply wire.

Put a number on it. The output swing is 8 V peak (1 A into 8 Ω), so the voltage at C that corresponds to it is $8/11 = 0.727$ V. The disturbance is 0.5 V, a fraction $0.5/0.727 = 0.6875$ of it. That fraction is the loop gain of the supply-wire feedback loop: $T = 11\times 0.0625 = 0.6875$, where $0.0625 = 0.5/8$ is the disturbance at C per volt of output. With positive feedback of 0.69 the closed-loop gain is multiplied by $1/(1 - 0.6875) = 3.2$, and the circuit is close to oscillating. A 0.1 Ω piece of wire did that.

**Remedies.** Two of them attack the mechanism at its root.

1. *Remove the common impedance.* Connect the power stage's supply and the small-signal stage's supply separately, at the supply terminals, each with its own wire (a star). The preamplifier then no longer sees the power current at all.
2. *Decouple the small-signal stage.* Insert a resistor $R_d$ in series with the preamplifier's supply feed (from D to a new local supply node) and a capacitor $C_d$ from that local node to ground. The pair is a low-pass filter for the disturbance. With $R_d = 100\ \Omega$ and $C_d = 100\ \mu$F, the attenuation at 1 kHz is $1/\sqrt{1 + (2\pi\cdot 1000\cdot 100\cdot 10^{-4})^2} = 1/\sqrt{1 + 62.83^2} = 0.0159$, so the 0.50 V disturbance becomes $0.50\times 0.0159 = 7.96$ mV, and the loop gain falls to $0.6875\times 0.0159 = 0.0109$. The cost is a DC drop: the stage draws about 1.1 mA (1 mA collector current plus 0.105 mA in the 130 kΩ bias resistor), so $R_d$ drops $(1.105\text{ mA})(100\ \Omega) = 0.11$ V, and the bias should be rechecked.

The quiz asks only "what component could be added, and where". The answer is that capacitor, from the top of the bias and collector resistors to ground, with a resistor in front of it to make the filter work. A capacitor alone at D cannot work, because the wire is the *source* and the capacitor must have an impedance much smaller than 0.1 Ω to absorb the disturbance. Even an impedance of 0.1 Ω at 1 kHz needs $1/(2\pi\cdot 1000\cdot 0.1) = 1.6$ mF, which only brings the disturbance down to 71% of its size, and 0.01 Ω would need 16 mF.

> **Key idea: common impedance**
>
> If two circuits share any piece of wire, the current of the larger circuit becomes a signal in the smaller. Reduce the shared impedance to nothing (star connection) or filter the smaller circuit's feed (RC decoupling); making the wire slightly better is the weakest of the three fixes.

## 13.5 Interference, shielding and the oscilloscope probe

### Where interference comes from

The two coupling mechanisms of Section 13.2 also carry signals from *outside* the circuit: mains wiring, radio transmitters, switching circuits and motors. The Laboratory No. 1 handout mentions a very practical case: the lab is within sight of transmitting antennas, and the grounded aluminium plate under the protoboards "provides some shielding". The staff keep an RF interference demonstration for students to see.

Pickup is a property of the *victim's impedance*, as Worked example 13.1 showed. A high-impedance node is easy to disturb because a small current injected through a small capacitor produces a large voltage across a large resistance.

> **Worked example 13.8: mains hum on a high-impedance node**
>
> Mains wiring at 120 V rms and 60 Hz passes near an input node. Assume a stray capacitance of 1 pF between them. The coupled fraction for a node with resistance $R$ is $\omega R C_s$ in the low-frequency regime of Section 13.2.
>
> For $R = 1$ MΩ: $\omega R C_s = 2\pi (60)(10^6)(10^{-12}) = 3.77\times 10^{-4}$, and the hum is $120 \times 3.77\times 10^{-4} = 45.2$ mV rms. A 5 mV microphone signal would be swamped.
>
> For $R = 100\ \Omega$: the fraction is $3.77\times 10^{-8}$ and the hum is $4.52\ \mu$V, ten thousand times less.
>
> A grounded shield between the mains wire and the node intercepts most of the field lines, so that only a small residual capacitance remains. If the residual is 0.02 pF, the 1 MΩ node's hum falls to $120\times 2\pi(60)(10^6)(0.02\times 10^{-12}) = 0.90$ mV rms, a reduction of 50 times (34 dB).

### Shielding: how it works and the rules for it

A **shield** is a conductor that surrounds a sensitive node or circuit and is connected to ground. It works for capacitive coupling because the field lines from the aggressor end on the shield, and the current they carry flows into ground instead of into the victim. The protoboard's grounded aluminium plate, the grounded "can" of the 455 kHz transformer, a grounded receptacle placed between two used ones, the copper ground plane of a dead-bug RF circuit and the metal box that the project notes recommend for a mature RF circuit are all instances of the same idea. It is the grounding of the shield that does the work: an ungrounded piece of metal is just another conductor that couples both nodes to each other.

A shield needs a ground connection of its own, and the connection has to go to the right place. The Laboratory No. 1 handout says to connect the can of the transformer to "the grounded side of the function generator", the same ground your oscilloscope uses, because that is the reference of the measurement.

Shielding is not free of limits. A thin metal box blocks electric fields well, but magnetic fields of low frequency pass through it almost unhindered. The remedies for magnetic pickup are geometric: reduce the *area* of every loop (twist the supply and ground leads together, as the lab handout asks, or run a signal and its return side by side), and move the sensitive loop away from the source.

> **Worked example 13.9: magnetic pickup by a loop**
>
> Faraday's law gives the voltage induced in a loop of area $A$ by a sinusoidal magnetic flux density of rms value $B$ at frequency $f$: $v = 2\pi f B A$. Assume a stray mains-frequency field of 1 μT rms (an assumed value for illustration) and a loop of area $100\ \text{cm}^2 = 0.01\ \text{m}^2$, a hand-sized loop formed by a microphone lead and its return. With $f = 60$ Hz the loop picks up $2\pi(60)(10^{-6})(0.01) = 3.77\ \mu$V rms. Through the microphone path gain of 390, that becomes $1.47$ mV rms at the output. Twisting the leads so that the effective area falls by a factor of 100 reduces the pickup to $14.7\ \mu$V rms at the output.

### The oscilloscope probe as a circuit element

The most common place a student's measurement disturbs a circuit is the probe itself. The course handout on the 10X probe describes it as a 9 MΩ resistor in series with the scope's 1 MΩ input, and the divider should attenuate by exactly 10 at every frequency. But the scope input has a capacitance, about 20 pF with its cable, in parallel with the 1 MΩ. The cure is to put a small capacitor $C_1$ across the 9 MΩ resistor. The divider is then frequency independent when the two arms have equal time constants:

$$
R_S C_1 = R_{IN} C \quad\Longrightarrow\quad C_1 = C\,\frac{R_{IN}}{R_S} .
$$

For the handout's numbers, $C_1 = 20\text{ pF}\times 1/9 = 2.22$ pF. In practice $C_1$ is adjustable and you trim it with the scope's calibration square wave until the top is flat. With this in place the circuit sees $R_S + R_{IN} = 10$ MΩ in parallel with the series combination of $C_1$ and $C$: $2.22\times 20/(22.22) = 2.0$ pF, plus 2 to 5 pF at the tip according to the handout.

At high frequency two more parasitic elements matter. The tip capacitance of a few picofarads can cause oscillations or reading errors at 50 MHz and up. And the ground lead with its alligator clip has inductance, which with the tip capacitance forms a resonant circuit that rings or oscillates. The course's remedy, in the handouts on both probes and project construction, is to remove the ground lead, wrap a heavy paper clip around the probe where the lead attached, and touch its end to the ground plane or bus; and to remove the "witch's hat" from the tip, using the point under it.

> **Worked example 13.10: why the paper clip helps** (author estimate)
>
> Use the rule of thumb of 1 nH per millimetre for a straight lead (an assumption). A 15 cm ground lead is about 150 nH. With a 10 pF tip capacitance the resonance is at $1/(2\pi\sqrt{(150\times 10^{-9})(10^{-11})}) = 130$ MHz. A paper clip 15 mm long is about 15 nH and moves it to $411$ MHz. The ringing has not vanished, but it now lies beyond the bandwidth in which you are trying to measure.

## 13.6 Optoelectronic isolators

The last item on the syllabus list is the optoelectronic isolator. The retained course materials treat it lightly: the component table of the first lecture names the **optocoupler**, a use of "electrical isolation", and describes it as an LED and a photodiode in an opaque package. The reading list cites manuals on optoelectronic circuits. So this section is short and partly *beyond the course* (it is marked where it goes further than the table).

### The problem it solves

Common-impedance coupling and ground loops are problems of two circuits that share a reference. An optocoupler lets two circuits exchange a signal **without any electrical connection between them**. The LED on the input side turns the signal into light. The detector on the output side turns the light back into current. The only thing that crosses the gap is light, so no ground current can flow between the two sides, and the two sides can sit at completely different voltages (beyond the course: which is also why isolators are used for safety).

### The numbers you design with

The input side is an LED, a diode with forward voltage $V_F$ (1.2 V is a typical figure for infrared LEDs, assumed here), driven through a series resistor from a supply $V_S$:

$$
I_F = \frac{V_S - V_F}{R} .
$$

The output side is a photodiode or a phototransistor. Its output current is proportional to $I_F$, with a constant called the **current transfer ratio**, $\mathrm{CTR} = I_C/I_F$. CTR varies a great deal from part to part, with temperature and with age, so a design must work over the whole specified range and not at the nominal value.

> **Worked example 13.11: an isolated on/off link** (beyond the course)
>
> A 5 V supply drives the LED. We want $I_F = 10$ mA: $R = (5 - 1.2)/0.010 = 380\ \Omega$, and the nearest 5% standard value is 390 Ω, giving $I_F = 3.8/390 = 9.74$ mA. Assume a phototransistor with CTR of 50%, so $I_C = 4.87$ mA.
>
> With a 470 Ω pull-up resistor to a separate 5 V supply, the resistor would drop $4.87\text{ mA}\times 470 = 2.29$ V, so the output sits at $5 - 2.29 = 2.71$ V. With a 1 kΩ pull-up, the resistor would need to drop 4.87 V, which leaves too little for the transistor, so it saturates and the output sits near 0 V (about 0.2 V for a typical saturated phototransistor, an assumed figure): the link works as a switch.
>
> If CTR were only 20%, the current would be 1.95 mA and the 470 Ω output would sit at $5 - 0.916 = 4.08$ V. The same circuit delivers 2.7 V or 4.1 V depending on the part. That is why isolators are used for switching, or inside a feedback loop that corrects the spread, and rarely for a precise open-loop analog signal.

### Limits

The gap is not perfect. The LED and the detector are separated by a few tenths of a millimetre of plastic, which is a capacitor of about 1 pF or less (a typical order of magnitude, an assumption). A fast common-mode step, say 100 V per microsecond between the two sides, injects $C\,dv/dt = (10^{-12})(10^8) = 0.1$ mA through that capacitor, which is exactly the capacitive coupling of Section 13.2 again. An isolator removes the *DC and low-frequency* path that makes a ground loop. It does not remove high-frequency capacitive coupling across the barrier. Light output also ages with time, and the response is slow compared with a transistor: microseconds, not nanoseconds, for typical parts (again an order of magnitude, not a course figure).

## 13.7 The audio front end: line level, microphone level and the linear mixer

### The real problem

Laboratory No. 6, Experiment 1 asks for the control section in front of the power amplifier of Laboratory No. 5. The power amplifier takes a couple of volts in and delivers high current into a loudspeaker. Something has to sit in front of it that lets a listener choose sources, set levels, and hear more than one source at once. The handout lists the traditional controls (volume, balance, tone, source switching) and then sets a specific assignment: a **linear mixer** with three inputs, a CD player, a computer sound card and a microphone, each with its own level control and all feeding one master gain control.

### Line level and microphone level

The handout makes a distinction on which the design hangs. A **line-level** source (CD player, tuner, sound card) produces a maximum of "a couple of volts RMS" from a low source resistance, from zero to a few kilohms, typically the output of an emitter follower or an op-amp. A **dynamic microphone** produces "a few millivolts RMS", and its source impedance may be higher. A microphone signal is therefore about a thousand times smaller than a line signal, so the line inputs need little gain and the microphone needs several hundred.

The specification turns this into decibels: a maximum gain of 20 dB at 1 kHz for each line input and 52 dB for the microphone input. A voltage gain in dB is $20\log_{10}|A_v|$, so 20 dB is $10^{20/20} = 10$ and 52 dB is $10^{52/20} = 398$. With a 5 mV rms microphone, a gain of 390 gives $5\times 390 = 1.95$ V rms, which is line level. The microphone path therefore needs 40 times the gain of a line path.

### Architecture

The block diagram in the handout (Figure 1) is three input amplifiers, each followed by a level control, feeding a summing amplifier with a master gain control, which drives the power amplifier. The alternative (Figure 2) replaces the summing stage with a quad analog switch so that only one source is connected at a time. Here is a design that meets the numerical specification, with the gain split in the way the bandwidth calculation below will justify. The resistor values are the author's design choices, not the course's.

<!-- visual:f13-4 -->

- Each line input (CD, sound card): an inverting stage with $R_{in} = R_f = 10$ kΩ, gain $-1$.
- Microphone input: an inverting stage with $R_{in} = 1$ kΩ and $R_f = 39$ kΩ, gain $-39$.
- After each input stage, a 10 kΩ potentiometer used as a voltage divider: its ends are between the stage output and ground, its wiper feeds the mixer.
- Mixer: an inverting summer with a 10 kΩ input resistor for each of the three channels and a 100 kΩ potentiometer used as a variable feedback resistor (the master gain). The maximum mixer gain is $100/10 = 10$ for each channel.

Gains at full volume and full master gain: CD and sound card $(-1)(-10) = +10$ (20 dB); microphone $(-39)(-10) = +390$ (51.8 dB). Both are within the specification (20 dB and 52 dB maximum). These gains are measured from the amplifier's input terminal. A source with an output resistance $R_s$ drives $R_{in}$ through a divider, so a 1 kΩ source feeding the 1 kΩ microphone input would lose half its voltage (−6 dB); the design is for sources that are stiff compared with $R_{in}$, or else $R_{in}$ and $R_f$ must be scaled up. For the same reason the noise gain of the microphone stage falls to $1 + 39/2 = 20.5$ with a 1 kΩ source, so the bandwidth analysis below, which takes $R_s = 0$, is the conservative case. Two inversions make the whole path non-inverting. The gain drops to zero when the master gain is turned fully down.

### Why the gain is split: bandwidth

The specification requires a bandwidth of at least 10 Hz to 50 kHz. An op-amp's closed-loop bandwidth is limited by its gain-bandwidth product (Chapter 10). The number that matters is the **noise gain** (the gain seen by a signal applied at the non-inverting input), because it sets the feedback factor and therefore the closed-loop bandwidth $f_{-3\text{dB}} = \text{GBW}/(\text{noise gain})$.

For an inverting stage with $R_{in}$ and $R_f$, the noise gain is $1 + R_f/R_{in}$. For a summing stage with $n$ equal input resistors $R$ all to the virtual ground, the parallel combination is $R/n$, and the noise gain is $1 + nR_f/R$.

> **Worked example 13.12: bandwidth of the mixer and the microphone stage**
>
> The mixer has $n = 3$, $R = 10$ kΩ, $R_f = 100$ kΩ. Its signal gain per channel is $R_f/R = 10$ but its noise gain is $1 + 3(100)/10 = 31$. Meeting the 50 kHz requirement needs $\text{GBW} \ge 31 \times 50\text{ kHz} = 1.55$ MHz.
>
> The microphone stage has noise gain $1 + 39/1 = 40$, and needs $\text{GBW} \ge 40\times 50\text{ kHz} = 2$ MHz.
>
> Representative values (these are typical data-sheet orders of magnitude, assumed here): an LM741 has a GBW of about 1 MHz, an LF356 about 5 MHz, an LF357 about 20 MHz. The 741's closed-loop bandwidths would be $1\text{ MHz}/31 = 32.3$ kHz in the mixer and $1\text{ MHz}/40 = 25$ kHz in the microphone stage, both failing the 50 kHz requirement. The LF356 gives $5\text{ MHz}/31 = 161$ kHz and $5\text{ MHz}/40 = 125$ kHz, both passing, with margins of 3.2 and 2.5.
>
> So "the cheapest op-amp that meets the spec" is not the 741 here. The handout warns of this: a 741 "may cause the use of extra resistors or capacitors that would be obviated by the use of a slightly more expensive op-amp". A dual package can hold two of the three input stages, which saves one bypass-capacitor pair and a little board area.

Had the whole gain of 390 been placed in one stage, the noise gain would be about 391 and the bandwidth requirement would be 19.6 MHz. Splitting the gain across two stages reduces the demand on each to about 2 MHz. That is the reason the design puts 39 in the microphone stage and 10 in the mixer.

### Coupling capacitors and the low-frequency end

The handout says that every input should be AC coupled and specifies a maximum source resistance of 1 kΩ, "which has implications for the size of your input coupling capacitors". The reason is that the source resistance adds to $R_{in}$ in the corner frequency $f_c = 1/(2\pi R_{tot} C)$.

> **Worked example 13.13: sizing the input capacitors**
>
> Line input: $R_{tot} = 1\text{ k}\Omega + 10\text{ k}\Omega = 11$ kΩ. The preamp must be flat to 10 Hz at the $-3$ dB points, and there are several capacitors, so each one gets a lower corner. Choose $f_c \approx 5$ Hz: $C = 1/(2\pi\cdot 5\cdot 11\,000) = 2.89\ \mu$F. The standard 3.3 μF gives $f_c = 4.38$ Hz.
>
> Microphone input: $R_{tot} = 1\text{ k}\Omega + 1\text{ k}\Omega = 2$ kΩ. For 5 Hz, $C = 1/(2\pi\cdot 5\cdot 2000) = 15.9\ \mu$F. The standard 22 μF gives $f_c = 3.62$ Hz. The microphone input needs a bigger capacitor because its input resistor is smaller.
>
> A useful point about the *source resistance*: if the real source is 0 Ω, the corners move up to $1/(2\pi\cdot 10^4\cdot 3.3\times 10^{-6}) = 4.82$ Hz and $7.2$ Hz respectively, still inside 10 Hz. The design is therefore checked at the worst source resistance (1 kΩ gives the lowest corner) *and* at the best (0 Ω gives the highest).

The handout asks what kind of coupling capacitor should be used (its Q 1.3) without giving the answer. The author's answer: at each input node the DC voltage is essentially zero (the amplifier's virtual ground), so a polarised electrolytic would sit at nearly zero volts and could be reverse-biased by a small offset, and it leaks. A **non-polarised** part is the safe choice, a film capacitor where the value allows it and a bipolar (non-polarised) electrolytic for the tens of microfarads.

### Volume controls: divider or feedback

The handout describes two ways to control gain, and the differences have practical consequences.

**The voltage-divider control** is a potentiometer across a stage output, with the wiper feeding the next stage. At the grounded end the signal is zero, and it rises as the wiper moves up. The handout gives three warnings.

- *Contact noise.* If DC flows through the pot when the wiper moves, a loud crackle results. So the pot is capacitively coupled at its input, its output or both. The corner frequency now depends on the position of the wiper, because the source resistance looking back from the wiper varies from 0 to $R/4$ and back to 0. For a 10 kΩ pot the worst case is $R/4 = 2.5$ kΩ. With a 10 kΩ mixer input resistor behind it, the total is 12.5 kΩ, and a 5 Hz corner needs $1/(2\pi\cdot 5\cdot 12\,500) = 2.55\ \mu$F.
- *Loading of the driving stage,* since the pot is a resistive load on it.
- *Placement.* "Voltage-divider gain controls should not be placed too close to the input stage of a multi-stage high gain amplifier", because turning the control down does nothing to the noise generated after it. Here is the reasoning in numbers.

> **Worked example 13.14: noise when the pot is in the wrong place**
>
> A system has a gain stage of 100 whose output noise is 1 mV rms regardless of the pot setting (assume all the noise is generated in that stage). At full volume the output signal is 1 V rms, so the signal-to-noise ratio is $20\log_{10}(1/0.001) = 60$ dB.
>
> *Pot before the gain stage,* turned down to 1/100 ($-40$ dB): the signal is 10 mV and the noise is still 1 mV, so $20\log_{10}(10) = 20$ dB. The listener has turned the music down by 40 dB and the hiss down by nothing.
>
> *Pot after the gain stage,* turned down to 1/100: signal 10 mV, and the noise is attenuated with it, $1\text{ mV}\times 0.01 = 10\ \mu$V, so the ratio is still 60 dB.

**The feedback gain control** is a potentiometer connected as a rheostat that replaces $R_f$ of an inverting amplifier, so the gain is $-R_f/R_{in}$ and changes with the knob. The handout lists its catches. It works only in an inverting stage (Q 1.1). The reason is that a non-inverting stage has gain $1 + R_f/R_g \ge 1$ and can never go below one, and with $R_f = 0$ the gain is exactly 1, not zero. The op-amp must be compensated for a gain down to 1: the LF357 is internally compensated only for gains down to 5, so it oscillates as soon as the gain is turned below 5. And the feedback pot changes the DC offset at the output (Q 1.2): with a bipolar-input op-amp the bias current $I_B$ flowing through $R_f$ produces an offset of $I_B R_f$. Using the quiz's assumed 1 μA bias current for a 741 and $R_f = 100$ kΩ gives up to $(10^{-6})(10^5) = 0.1$ V of output offset that slides with the knob. The power amplifier's offset specification limits how much of that you can tolerate.

### The analog-switch alternative

The handout's second version selects one source at a time with a CD4066 quad analog switch. Because you do not mix, there is no need for individual gain controls or for an active master stage, and a simple (lossy) potentiometer does for the level. The advantage of analog switches over mechanical ones is that the control signal is a DC voltage, so the signal itself is switched *next to the gain stages* and does not have to be routed out to a front-panel switch and back. The long wire to the panel is a crosstalk and hum pickup path, as Sections 13.2 and 13.5 show; the analog switch avoids it.

The 4066 has a maximum supply of 15 V in total. To pass signals centred on 0 V it must therefore be powered from $\pm 7.5$ V. The handout suggests building these from a 1N755 Zener (7.5 V) and a current-limiting resistor. The reduced headroom does not matter, since most of the gain comes after the switch and any clipping should happen in the power amplifier.

> **Worked example 13.15: the $\pm 7.5$ V rails for the switch**
>
> From a $+15$ V rail, a Zener of 7.5 V and a series resistor give $+7.5$ V at the Zener. The 4066 draws microamps, so almost all the current flows through the Zener. Choose $I_Z = 5$ mA. Then $R = (15 - 7.5)/0.005 = 1.5$ kΩ, a standard value. The resistor dissipates $(7.5)(0.005) = 37.5$ mW, and so does the Zener. The negative rail is the mirror image from the $-15$ V rail. Together the two networks draw 10 mA from the supplies.
>
> If the supply sags to 13.5 V, the Zener current becomes $(13.5 - 7.5)/1500 = 4$ mA, which is still comfortably above the knee (Chapter 12).

## 13.8 The design project

The second half of 6.101 is a design project. The OCW projects page and the "Project Miscellanea" handout describe the process, and it is worth reading as engineering practice and not only as course administration. The details below are those of the Spring 2007 offering.

### Product definition

Teams of three choose a project, but the project must be conceived as a **product**: "a set of overall objectives and especially a set of minimum specifications which it must meet". Teams then compete to design the best product, judged on elegance, performance, closeness to the specifications, intuitive operation, and low parts count and parts cost. The objective of the project is to simulate system design in a manufacturing company: choose an implementation strategy, design the circuitry, debug it, and document it, facing real questions such as trade-offs in the design, part selection, power consumption and the power supply needed, layout and packaging.

Two rules define the space. The course is analog, so a project whose main function is digital is excluded, and any digital circuitry needs the design staff's permission in advance ("there has to be NO other way"). And dedicated chips that "require little understanding of the circuit operation" are forbidden: the project must be built from op-amps, FET switches, current mirrors and discrete parts. The stated aim is that students should be able to design the chips at a company like Linear Technology, Analog Devices or Silicon Labs.

> **Beyond the course: a specification worked through**
>
> Suppose a team proposes a battery-powered headphone amplifier. A minimum specification might read: gain adjustable from 0 to 20 dB, bandwidth 20 Hz to 20 kHz (−3 dB), supply a single 9 V battery, at least 100 hours of operation, built from op-amps and discrete parts.
>
> A 9 V battery of 550 mAh lasts $550/I_Q$ hours at a quiescent current $I_Q$. If the circuit takes 5.5 mA, the battery lasts $550/5.5 = 100$ h, just meeting the specification with no margin. Raising the target to 200 h needs $I_Q \le 550/200 = 2.75$ mA. The specification has converted a vague wish into a number the design can be checked against, and into a trade-off: op-amps with lower quiescent current usually have less bandwidth. This is the kind of reasoning the project expects you to document.

### Process, reviews and documentation

The project has no fixed lectures. The staff meet each team about every two weeks to review block diagrams and schematics, "much as engineering design reviews in industry are conducted", and the monitoring includes a checkoff of the operation of the basic circuitry. The team keeps a complete record in the laboratory notebook: circuit ideas, calculations, measurements and experiments. The notebook is collected at the end and is considered in grading. There is an initial team oral presentation at the beginning of the project period (to the teaching and writing staff), and a final oral presentation and demonstration plus a written report at the end. The report describes the circuit *and* "a detailed description of the design process you followed". 6.101 is a communication-intensive course in the major, so the paper must satisfy those requirements, each student must identify their own contribution to the group paper, and a draft goes to the writing staff before the final version.

The project miscellanea handout adds the practical timetable for that offering. Finished projects are presented to the teaching staff one week before the last day of class. The draft paper is due on the Tuesday before the last day of class, goes to the writing coordinator the next day, and is returned with comments hopefully by the following Monday; the final paper is due the Wednesday after that. The advice at the top is "GET IN LAB! DON'T WAIT!": try your most difficult circuits early, so that there is time for the staff to help with the hard problems.

### Budget and parts

Each team has a budget of roughly \$100 in addition to the stockroom. The handout adds practical advice that applies well outside a course: order a few extra pieces of cheap parts, especially semiconductors, because the shipping costs more than three or four extra pieces and "desperation" shipping just before the deadline is expensive; keep the original receipt for reimbursement (sales tax is not reimbursed); and use manufacturers' student-sample programmes, remembering to ask for extras.

> **Worked example 13.16: how many spares?**
>
> A team needs 6 transistors at \$0.40 each. Re-ordering after a failure costs \$9 for shipping. Buying 3 extra transistors at the outset costs 3 times \$0.40, which is \$1.20. The extras are cheaper than the reorder as long as the probability of needing a reorder exceeds 1.20 divided by 9, or 13.3% (ignoring the value of the lost days, which is worth more). For anything a team expects to destroy while debugging, the extras are an easy decision.

### Construction advice from the notes

The project notes also give a construction rule that belongs to this chapter: protoboards are good to about 1 MHz, and dead-bug construction on copper-clad board is the method above that (Section 13.2), and a mature RF circuit should go into a metal case. Use the short ground paper-clip on the scope probe when looking at it (Section 13.5).

## 13.9 Further reading

The course ends with a categorised reading list, compiled for the Spring 2007 class. The list is mostly of books from 1950 to 2006, many by practitioners, and some are out of print, so treat it as a map of where the knowledge lives and not as a list to buy. One entry carries an explicit recommendation: Horowitz and Hill's *The Art of Electronics*, "Strongly recommend you buy this book!". The syllabus also cites specific sections of Neamen's *Electronic Circuit Analysis and Design* and of Johnson and Jayakumar's *Operational Amplifier Circuits* for each topic of the course, for example the op-amp non-idealities of Chapter 10.

| Topic | Examples from the list | Use them for |
|---|---|---|
| General analog design | Horowitz and Hill, The Art of Electronics; Pease, Troubleshooting Analog Circuits; Williams (ed.), Analog Circuit Design | Design judgement, debugging methods, war stories |
| Op-amps | Graeme, Amplifier Applications of Op Amps; Jung (ed.), Op Amp Applications Handbook; Terrell, Op Amps: Design, Application and Troubleshooting | Circuit catalogues, data-sheet interpretation (Chapters 8 to 11) |
| Filters | Lancaster, Active Filter Cookbook; Hilburn and Johnson, Manual of Active Filter Design; Bishop, Understand Electronic Filters | Design tables and methods (Chapters 2 and 9) |
| Oscillators | Graf, Oscillator Circuits; Gottlieb, Practical Oscillator Handbook; Rhea, Oscillator Design and Computer Simulation | Sine, relaxation and crystal oscillators (Chapter 11) |
| Power supplies | Lines, Building Power Supplies; Gottlieb, Regulated Power Supplies; Hnatek, Design of Solid State Power Supplies | Rectifiers, regulators, switching supplies (Chapter 12) |
| Noise reduction and interference | Ott, Noise Reduction Techniques in Electronic Systems; Nelson, Interference Handbook; ARRL, Radio Frequency Interference | Shielding, grounding, filtering (this chapter) |
| Audio and power amplifiers | Self, Audio Power Amplifier Design Handbook; Duncan, High Performance Audio Power Amplifiers | Output stages and audio front ends (Chapters 7 and 13) |
| RF | ARRL Radio Amateur's Handbook; Hayward, Introduction to Radio Frequency Design | Receivers and transmitters |
| Test and measurement | Tektronix, XYZs of Analog and Digital Oscilloscopes; Stout, Basic Electrical Measurements | Oscilloscope use (Chapter 1) |
| Project ideas and cookbooks | Hickman, Analog Circuits Cookbook; Buiting (ed.), Elektor 300-circuit books | Ideas for the project stage |

Use the list as a lookup: when a design question has a name (a filter response, a supply, a kind of interference), find its row first. For the questions in this chapter, Ott's book on noise reduction is the entry the course itself lists under "RFI and noise reduction" alongside the amateur-radio and FCC interference guides.

## 13.10 Exercises

1. **(Concept)** A student lays out the microphone preamplifier of Section 13.7 with the output lead running alongside the input lead "to keep the board tidy". Name the coupling mechanism, say what it does to the gain and stability, and state which layout rule from Laboratory No. 1 is broken. Then say why moving the wires apart works at 50 kHz but would work less well at 5 MHz.
2. **(Computation)** A stray $C_s = 2$ pF couples a 455 kHz aggressor into a node whose resistance to ground is 47 kΩ. (a) Find the exact coupled fraction with no capacitance to ground. (b) Find it when the node also has $C_p = 10$ pF to ground. (c) Find the high-frequency ceiling and the corner frequency for case (b).
3. **(Computation)** (a) Convert 20 dB, 31.8 dB and 51.8 dB to voltage gains. (b) What is the largest microphone voltage that gives 2 V rms at the output of the Section 13.7 design at full volume? (c) A CD player delivers 1.5 V rms. What fraction of full volume (and how many dB down) keeps the output at 2 V rms?
4. **(Computation)** A 10 nF ceramic capacitor has $\mathrm{ESR} = 0.1\ \Omega$ and $\mathrm{ESL} = 10$ nH. Find its self-resonant frequency and its impedance magnitude at 100 MHz. What ESL would move the self-resonance to 100 MHz?
5. **(Computation)** A logic chip draws a 200 mA pulse lasting 50 ns. How much does the supply droop across a bypass capacitor of 100 nF? What is the smallest capacitor that keeps the droop under 10 mV?
6. **(Computation)** A 10 kΩ resistor has 0.3 pF in parallel with it. Find the frequency at which its impedance magnitude has fallen by 3 dB, and its impedance magnitude and phase at 10 MHz.
7. **(Computation)** (Adapted from Quiz 2, Problem 2.) A circuit like that of Section 13.4 has a collector resistor of 6.2 kΩ with $I_C = 1.2$ mA from a +15 V supply, and a power amplifier with a feedback resistor of 47 kΩ and a grounded-end resistor of 4.7 kΩ coupled through BFC4. (a) Find the DC voltage at the collector and at the amplifier output. (b) Find the AC gain in dB. (c) Find BFC4 for a corner at 20 Hz, using $1/(2\pi f R)$. (d) Find BFC5 for a 20 Hz corner into an 8 Ω load.
8. **(Computation)** (Adapted from Quiz 2, Problem 2, last part.) In the circuit of Section 13.4, the wire resistance is 0.05 Ω instead of 0.1 Ω and everything else is the same. (a) How large is the disturbance at the power amplifier's input? (b) What is the loop gain and the factor by which the gain is multiplied? (c) For a decoupling resistor $R_d = 220\ \Omega$, what is the smallest $C_d$ that brings the disturbance down by a factor of 100 at 1 kHz?
9. **(Application)** A 2 mV peak signal shares a 5 mΩ ground segment with a 0.5 A peak load. (a) Find the error as a fraction of the signal. (b) Rewiring as a star leaves 0.2 mΩ common to both. Find the new error. (c) What shared resistance would keep the error below 1% of the signal?
10. **(Computation)** A 470 kΩ input node sees 0.5 pF of stray capacitance to a 240 V rms, 50 Hz mains conductor. (a) Find the hum voltage. (b) A grounded shield leaves 1% of the capacitance. Find the new hum and its ratio to a 2 mV rms signal.
11. **(Computation)** A loop of area 0.02 square metres sits in a 50 Hz field of 2 μT rms. (a) Find the induced voltage. (b) The loop feeds the 390-gain microphone path. Find the output hum. (c) By what factor must the area be reduced to bring the output hum below 100 μV?
12. **(Derivation)** Starting from the divider of Section 13.2, derive $v_v/v_a = j\omega R C_s/(1 + j\omega R(C_s + C_p))$. Show that its magnitude is $\omega R C_s$ at low frequency and $C_s/(C_s + C_p)$ at high frequency, and that at the corner frequency its magnitude is the high-frequency value divided by $\sqrt{2}$. Evaluate for $C_s = 1$ pF, $C_p = 9$ pF, $R = 10$ kΩ.
13. **(Derivation)** (a) Show that the noise gain of an inverting summing amplifier with $n$ equal input resistors $R$ and feedback resistor $R_f$ is $1 + nR_f/R$. (b) Find the bandwidth of the Section 13.7 mixer when $\text{GBW} = 1$ MHz and 5 MHz, and the GBW needed for 50 kHz. (c) Find the same three numbers for the microphone stage, whose $R_f/R_{in}$ is 39.
14. **(Application)** A system has a gain-of-100 stage with 1 mV rms of output noise and 1 V rms of signal at full volume. Compute the signal-to-noise ratio with a volume divider turned down by 40 dB (a) ahead of the stage and (b) after it. Which placement does the handout warn against?
15. **(Application)** You must make $\pm 7.5$ V rails for a CD4066 from $\pm 15$ V using 7.5 V Zeners. Choose the resistors for a Zener current of 5 mA. Give each resistor's power and the Zener current if the rails sag to 13.5 V.
16. **(Application)** (a) A battery-powered project has a 550 mAh battery and draws 5.5 mA. How long does it run, and what current is needed for 200 h? (b) Using the numbers of Worked example 13.16, at what probability of needing a reorder do extras break even?
17. **(Application)** (Beyond the course.) An optocoupler drives a 3.3 V logic input through a 2.2 kΩ pull-up to 3.3 V. The LED is driven from 3.3 V, with a forward voltage of 1.2 V, for a forward current of 5 mA. The minimum CTR over temperature is 30%. The output counts as low when it is below 0.4 V. (a) Choose the LED resistor from the 5% series (430 Ω is in it). (b) Does the output reach the low level at the minimum CTR? What margin?
18. **(Concept)** True or false, with reasons. (a) A second ground bus connected to the first at two points is safer than a single point. (b) A large electrolytic bypass capacitor alone is the best supply bypass for a fast op-amp. (c) The scope's ground clip may be connected to any node of the circuit under test. (d) An ungrounded metal box shields a circuit from capacitive pickup. (e) An optocoupler removes all coupling between its two sides.

### Solutions

> **Solution 13.1**
>
> The mechanism is capacitive coupling between the parallel wires (and, for long parallel runs, mutual inductance). Output-to-input coupling is feedback around the whole amplifier, so with a gain of 390 even a few tenths of a picofarad perturbs the response by a few per cent, mostly as a phase shift (Worked example 13.2), and with enough gain and bandwidth it oscillates. The rule broken is "inputs should always be kept away from outputs to avoid undesirable negative or positive feedback" together with "copy the schematic: inputs at the left, outputs at the right".
>
> The fraction coupled is about $\omega R C_s$ while it is small, proportional to frequency: at 5 MHz it is 100 times bigger than at 50 kHz for the same spacing, so the wires that were far enough apart for audio are not for 5 MHz, and the limit $C_s/(C_s + C_p)$ caps the fraction at a value set by the divider.

> **Solution 13.2**
>
> (a) $x = \omega R C_s = 2\pi(455\times 10^3)(47\times 10^3)(2\times 10^{-12}) = 0.2687$. The exact magnitude is $x/\sqrt{1 + x^2} = 0.2687/\sqrt{1.0722} = 0.2595$.
>
> (b) Now the denominator has $C_s + C_p = 12$ pF: $\omega R (C_s + C_p) = 1.612$, and the magnitude is $0.2687/\sqrt{1 + 1.612^2} = 0.1416$.
>
> (c) The ceiling is $C_s/(C_s + C_p) = 2/12 = 0.1667$. The corner is $f_c = 1/(2\pi R (C_s + C_p)) = 1/(2\pi\cdot 47\,000\cdot 12\times 10^{-12}) = 282$ kHz. At 455 kHz the response is already close to the ceiling (0.1416 against 0.1667).

> **Solution 13.3**
>
> (a) $10^{20/20} = 10$. $10^{31.8/20} = 38.9$, about 39. $10^{51.8/20} = 389$, about 390 (the exact gain of 390 is 51.82 dB, which is where the 51.8 dB comes from).
>
> (b) Full volume for the microphone is $39\times 10 = 390$, so $2/390 = 5.13$ mV rms.
>
> (c) At full volume the CD path has gain 10, so 1.5 V rms becomes 15 V rms. To keep 2 V rms the control must be at $2/15 = 0.1333$ of full volume, which is $20\log_{10}(0.1333) = -17.5$ dB. The control never goes to full volume with a line-level source, and that is why the specification gives the line inputs only 20 dB of *maximum* gain.

> **Solution 13.4**
>
> $f_0 = 1/(2\pi\sqrt{LC}) = 1/(2\pi\sqrt{(10\times 10^{-9})(10\times 10^{-9})}) = 1/(2\pi\cdot 10^{-8}) = 15.9$ MHz.
>
> At 100 MHz, $X_L = 2\pi(10^8)(10^{-8}) = 6.283\ \Omega$ and $X_C = 1/(2\pi\cdot 10^8\cdot 10^{-8}) = 0.159\ \Omega$. The net reactance is $6.283 - 0.159 = 6.124\ \Omega$, and $|Z| = \sqrt{0.1^2 + 6.124^2} = 6.125\ \Omega$. The part is an inductor there.
>
> For $f_0 = 100$ MHz: $L = 1/((2\pi f_0)^2 C) = 1/((6.283\times 10^8)^2(10^{-8})) = 0.253$ nH, which is a lead of a fraction of a millimetre, not achievable with a leaded part. High-frequency bypassing needs very short paths, and that means surface-mount and ground-plane construction.

> **Solution 13.5**
>
> The charge is $Q = It = (0.2)(50\times 10^{-9}) = 10$ nC. With 100 nF the droop is $\Delta V = Q/C = 10^{-8}/10^{-7} = 0.1$ V. To keep $\Delta V \le 10$ mV you need $C \ge Q/\Delta V = 10^{-8}/0.01 = 1\ \mu$F.

> **Solution 13.6**
>
> The magnitude is $1/\sqrt{G^2 + (\omega C)^2}$ with $G = 1/R$. It has fallen by 3 dB when $\omega C = G$, i.e. $f = 1/(2\pi R C) = 1/(2\pi\cdot 10^4\cdot 0.3\times 10^{-12}) = 53.05$ MHz.
>
> At 10 MHz: $G = 10^{-4}$ S, $\omega C = 2\pi(10^7)(0.3\times 10^{-12}) = 1.885\times 10^{-5}$ S. $|Y| = \sqrt{10^{-8} + 3.553\times 10^{-10}} = 1.0176\times 10^{-4}$ S, so $|Z| = 9.83$ kΩ. The phase of $Z$ is $-\arctan(\omega C/G) = -\arctan(0.1885) = -10.7^\circ$.

> **Solution 13.7**
>
> (a) $V_C = 15 - (1.2\text{ mA})(6.2\text{ k}\Omega) = 15 - 7.44 = 7.56$ V. At DC the amplifier is a follower, so the output is also 7.56 V.
>
> (b) $A_v = 1 + 47/4.7 = 11$, or $20\log_{10} 11 = 20.8$ dB.
>
> (c) $C = 1/(2\pi\cdot 20\cdot 4700) = 1.69\ \mu$F.
>
> (d) $C = 1/(2\pi\cdot 20\cdot 8) = 995\ \mu$F, about 1000 μF.

> **Solution 13.8**
>
> (a) The disturbance at D is $0.05\times 1 = 0.05$ V peak. The transfer $v_C = -5.00\,v_D$ is unchanged (it depends only on the transistor circuit), so the disturbance at C is $0.25$ V peak.
>
> (b) The loop gain is $T = 11\times(5\times 0.05)/8 = 0.34375$, since the disturbance at C is $5(0.05)\,i$ per ampere and the output is $8\,i$ volts. The closed-loop gain is multiplied by $1/(1 - T) = 1.524$. Halving the wire resistance halved the loop gain but still left a 52% gain error and an amplifier that is uncomfortably far from stable (oscillation needs $T = 1$).
>
> (c) The attenuation of the RC filter is $1/\sqrt{1 + x^2}$ with $x = 2\pi f R_d C_d$. For a factor 100, $\sqrt{1 + x^2} = 100$, so $x = \sqrt{9999} = 99.995$. Then $C_d = 99.995/(2\pi\cdot 1000\cdot 220) = 72.3\ \mu$F. The next standard value, 100 μF, is chosen.

> **Solution 13.9**
>
> (a) Error $= (0.5)(0.005) = 2.5$ mV, which is $2.5/2 = 1.25$, or 125% of the signal: larger than the signal itself.
>
> (b) Error $= (0.5)(0.0002) = 0.1$ mV, which is $0.1/2 = 5\%$ of the signal.
>
> (c) 1% of 2 mV is 20 μV, so $R \le 20\ \mu\text{V}/0.5\text{ A} = 40\ \mu\Omega$. No practical wire is this good, so the answer is to separate the return paths rather than to improve the shared one.

> **Solution 13.10**
>
> (a) The fraction is $\omega R C_s = 2\pi(50)(470\times 10^3)(0.5\times 10^{-12}) = 7.38\times 10^{-5}$, and the hum is $240\times 7.38\times 10^{-5} = 17.7$ mV rms.
>
> (b) With 1% of the capacitance the hum is $0.177$ mV rms. Taking the 2 mV signal as rms too, that is $0.177/2 = 8.9\%$ of the signal, about $-21$ dB: still noticeable. A shield on its own is not enough for a 470 kΩ node at this signal level. The further fixes are lower source impedance, a buffer next to the source, or a differential input.

> **Solution 13.11**
>
> (a) $v = 2\pi f B A = 2\pi(50)(2\times 10^{-6})(0.02) = 12.57\ \mu$V rms.
>
> (b) At the output: $12.57\ \mu\text{V}\times 390 = 4.90$ mV rms.
>
> (c) To get below 100 μV, the area must fall by a factor of at least $4.90\text{ mV}/0.1\text{ mV} = 49$; so with a factor of 50 the output hum is $98\ \mu$V. Twisting the lead pair so that its net area is about 2% of the original does this.

> **Solution 13.12**
>
> The divider: $Z_1 = 1/(j\omega C_s)$ in series, $Z_2 = R \parallel 1/(j\omega C_p) = R/(1 + j\omega R C_p)$ to ground. $v_v/v_a = Z_2/(Z_1 + Z_2)$. Multiplying top and bottom by $j\omega C_s(1 + j\omega R C_p)$ gives a numerator $j\omega C_s R$ and a denominator $(1 + j\omega R C_p) + j\omega C_s R = 1 + j\omega R(C_s + C_p)$. So the formula holds.
>
> At low frequency, $\omega R(C_s + C_p) \ll 1$, the denominator is about 1 and the magnitude is $\omega R C_s$. At high frequency the 1 is negligible and the ratio is $j\omega R C_s/(j\omega R (C_s + C_p)) = C_s/(C_s + C_p)$.
>
> At $\omega_c = 1/(R(C_s + C_p))$ the expression is $j\,[C_s/(C_s + C_p)]/(1 + j)$, and $|1 + j| = \sqrt{2}$, so the magnitude is the ceiling divided by $\sqrt{2}$.
>
> Numbers: ceiling $= 1/10 = 0.1$; $f_c = 1/(2\pi\cdot 10^4\cdot 10\times 10^{-12}) = 1.59$ MHz; magnitude at $f_c$: $0.1/\sqrt{2} = 0.0707$.

> **Solution 13.13**
>
> (a) With all inputs at the virtual ground the $n$ input resistors are in parallel: $R/n$. The noise gain is that of a non-inverting amplifier with the resistor to ground equal to $R/n$: $1 + R_f/(R/n) = 1 + nR_f/R$.
>
> (b) $n = 3$, $R_f/R = 10$: noise gain $31$. At 1 MHz the bandwidth is $1\text{ MHz}/31 = 32.3$ kHz; at 5 MHz it is $161$ kHz. For 50 kHz the GBW must be $31\times 50 = 1550$ kHz $= 1.55$ MHz.
>
> (c) The noise gain is $1 + 39 = 40$: 25 kHz at 1 MHz, 125 kHz at 5 MHz, and 2 MHz needed for 50 kHz. The 741 (about 1 MHz) fails both stages.

> **Solution 13.14**
>
> (a) Pot ahead of the gain stage, turned down 40 dB: the signal at the output falls by 100 to 10 mV. The stage noise is unaffected: 1 mV. The SNR is $20\log_{10}(10/1) = 20$ dB.
>
> (b) Pot after the stage: the signal falls to 10 mV, and the noise falls with it to 10 μV, so the SNR is $20\log_{10}(10\text{ mV}/10\ \mu\text{V}) = 60$ dB.
>
> The handout warns against (a): a divider control placed too close to the input of a multistage high-gain amplifier leaves the noise of the later stages at full level when the volume is low.

> **Solution 13.15**
>
> $R = (15 - 7.5)/5\text{ mA} = 1.5$ kΩ (a standard value). The resistor's power is $I^2R = (0.005)^2(1500) = 37.5$ mW and the Zener's is $7.5\times 0.005 = 37.5$ mW; a quarter-watt part is enough for either. With 13.5 V the current is $(13.5 - 7.5)/1500 = 4$ mA, comfortably above the knee. The negative rail uses the same values with the polarity reversed.

> **Solution 13.16**
>
> (a) $550\text{ mAh}/5.5\text{ mA} = 100$ h. For 200 h: $550/200 = 2.75$ mA.
>
> (b) The extras cost 3 times \$0.40, which is \$1.20, and a reorder costs \$9. They break even when the probability $p$ satisfies $9p = 1.20$, so $p = 0.133$. If the chance of needing a reorder is above about 13%, buy the extras.

> **Solution 13.17**
>
> (a) $R = (3.3 - 1.2)/5\text{ mA} = 420\ \Omega$. The 5% series has 430 Ω, which gives $I_F = 2.1/430 = 4.88$ mA.
>
> (b) At the minimum CTR the collector current is $0.30\times 4.88 = 1.465$ mA. For the output to be at 0.4 V or below, the pull-up must carry $(3.3 - 0.4)/2.2\text{ k}\Omega = 1.318$ mA; the transistor can supply 1.465 mA, more than that, so it saturates and the output is below 0.4 V, provided the part's saturation voltage at this current is below 0.4 V (check the data sheet). The margin is $1.465/1.318 = 1.11$, about 11%. It is a small margin, and any aging of the LED eats it, so a real design would use a higher $I_F$ or a larger pull-up value, subject to speed.

> **Solution 13.18**
>
> (a) False. Two connections make a loop, and any magnetic field or ground current drives a circulating current around it; the handout says to connect the second bus to the first at one point only.
>
> (b) False. An electrolytic capacitor has a relatively large ESL and resonates at a low frequency (Worked example 13.4: about 112 kHz). A ceramic of 0.1 μF or so at each chip, very close to the pin, is needed for the fast component. The two together are standard practice.
>
> (c) False. The ground clip is connected to earth ground and shorts any node it touches to earth. In the problem-set example it shorted one side of a differentially driven speaker to ground.
>
> (d) False. A shield must be grounded. Floating, it just couples the two nodes to each other.
>
> (e) False. It removes the DC and low-frequency path. The package capacitance of about a picofarad couples fast common-mode edges (Section 13.6), and the optical link adds its own spread of CTR, delay and ageing.

## 13.11 Summary

The circuit on the bench is the schematic plus parasitic elements: capacitance between nodes, inductance in leads, resistance in the wires that carry current. Good layout is the art of making the harmful parasitics small and of giving the harmless ones somewhere to go.

- Capacitive coupling gives a coupled fraction of about $\omega R C_s$, rising with frequency and with the victim's impedance, until it levels at $C_s/(C_s + C_p)$. Keep high-impedance nodes short, small and far from high-swing nodes, and keep inputs away from outputs.
- A supply is not an ideal source. A bypass capacitor supplies current glitches: its size sets the droop $Q/C$, its ESL sets the speed. Every real capacitor is inductive above its self-resonant frequency, and every real resistor has a corner set by its lead inductance or parallel capacitance.
- Current flowing in a shared wire makes a voltage the other circuits mistake for signal. A star ground removes the sharing. RC decoupling filters the supply of a sensitive stage. The Quiz 2 example shows a 0.1 Ω wire creating a positive feedback loop with a loop gain of 0.69.
- Shields work by being grounded. Loop area controls magnetic pickup. The oscilloscope's ground is earth, and its ground lead is an inductor.
- An optocoupler removes DC and low-frequency coupling between circuits, but its CTR is loose and its barrier capacitance is not zero.
- The Laboratory No. 6 front end splits the gain between stages so that noise gain times the 50 kHz bandwidth stays within the op-amp's gain-bandwidth product, and places volume controls after the noisy stages.
- The design project is a product-definition exercise: specifications, a budget, reviews, a notebook, and a written report.

## Sources

- MIT OpenCourseWare, 6.101 Introductory Analog Electronics Laboratory, Spring 2007, Dr. Ron Roscoe (https://ocw.mit.edu/courses/6-101-introductory-analog-electronics-laboratory-spring-2007/).
- Laboratory No. 6, Experiment 1 (the preamplifier and mixer front end, the voltage-divider and feedback gain controls, and the analog-switch alternative with the CD4066), and the same handout's notes on bypassing a Zener with a small capacitor.
- Laboratory No. 1 handout (layout directions for the protoboard, the grounded aluminium plate, the ground buses, the supply wiring and the bypass capacitors at the entry point).
- Laboratory No. 5 handout (the 555 supply-current glitch and its bypass capacitor).
- Quiz 2, Problem 2 (the class B power amplifier, its DC and AC gains, coupling-capacitor corners, and the supply-wire disturbance). The solutions in Section 13.4 are the author's own: the source materials retained for this course include the quiz questions but not its official solutions.
- Problem Set 1 Solutions, Problem 6 (the oscilloscope ground lead is connected to earth ground).
- Handout on oscilloscope probes (the 10X compensated divider, the tip capacitance, the ground-lead inductance and the paper-clip remedy).
- Project Miscellanea handout and the OCW Projects page (the design-project rules, budget, reviews, documentation and the RF construction notes: dead-bug wiring, ground plane, metal case).
- The OCW Syllabus and Readings pages (the list of practical topics, including optoelectronic isolators; the first-lecture component table entry for the optocoupler) and the handout "6.101 and 6.190 Class and Project References" (the categorised further-reading list).
- Supplementary, author-derived (standard engineering results that the course materials do not work in detail): the capacitive-coupling transfer function, the series-RLC model of a real capacitor, the noise-gain bandwidth analysis, the optocoupler design numbers (Worked example 13.11 and Exercise 17), the magnetic-loop estimate, the mains-hum estimate, the battery-life and spares examples, and the star-ground interpretation of "ground sequencing". All component parasitic values (ESR, ESL, stray picofarads, 1 nH per millimetre, op-amp gain-bandwidth products, LED and CTR figures) are representative assumptions labelled in the text and are not data-sheet guarantees.
- Adapted exercises: Exercises 7 and 8 are adapted from Quiz 2, Problem 2; Exercise 13 follows the design of Laboratory No. 6, Experiment 1.
