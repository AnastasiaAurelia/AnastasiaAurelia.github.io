## 2.1 A circuit that behaves differently at every frequency

Chapter 1 treated resistors, capacitors and test equipment as if a circuit had one behaviour. Real signals are not like that. A guitar note, a square wave from a function generator and a 455 kHz radio carrier are all made of sine waves, and the same circuit treats a 100 Hz sine and a 100 kHz sine very differently. A capacitor that is almost an open circuit at 50 Hz is almost a wire at 5 MHz. An engineer who wants to predict what a circuit does to music, to a pulse, or to a radio station has to know how the output changes as the frequency of the input changes. That relationship is the **frequency response**.

Lecture notes and laboratories in MIT 6.101 (Introductory Analog Electronics Laboratory, Spring 2007) keep returning to three questions, and so does this chapter.

- How do I describe frequency response compactly? The answer is the transfer function and the Bode plot (Sections 2.2 to 2.5).
- What limits the frequency response of a real connection, such as a cable, an amplifier input or an oscilloscope probe? The answer is a source resistance working against a shunt capacitance (Section 2.6).
- How can a circuit be made to pick out a narrow band of frequencies and ignore the rest, which is what every radio needs? The answer is resonance, driven through a transformer, and measured by Q and bandwidth (Sections 2.7 to 2.12).

The chapter ends in the laboratory that ties it together: you build a tuned amplifier for 455 kHz, a diode detector that recovers the audio from an amplitude-modulated carrier, and a small transmitter and receiver.

Some numbers in the worked examples come straight from the course handouts, and they are marked as such. Others are ours. When a number is a "suppose" value chosen by the author to illustrate a method (for instance the bandwidth you might measure in a lab step), the text says so. Nothing here is a measurement of real hardware.

## 2.2 Impedance, transfer functions and the decibel

### Why sine waves are enough

A linear circuit built from resistors, capacitors and inductors has one useful property: if you drive it with a sine wave of frequency $f$, then once the start-up transients have died away (the *steady state*), every voltage and current in it is also a sine wave of the same frequency $f$. Only the amplitude and the time shift change. So you can describe the circuit by asking, for each frequency, "by what factor is the amplitude multiplied, and by what angle is the wave delayed?" Any waveform that is a sum of sine waves (and Section 2.3 shows that a square wave is one) can then be handled one sine at a time and recombined.

The bookkeeping uses complex numbers. Write a sinusoidal voltage as $v(t) = \mathrm{Re}\{V e^{j\omega t}\}$, where $\omega = 2\pi f$ is the angular frequency in radians per second, $j$ is the imaginary unit ($j^2 = -1$), and the complex number $V$ (a *phasor*) carries both the amplitude $|V|$ and the phase angle $\arg V$. Differentiating in time multiplies the phasor by $j\omega$.

### Impedance of the three passive elements

For a capacitor, $i = C\,dv/dt$, so the phasors satisfy $I = j\omega C\,V$. For an inductor, $v = L\,di/dt$, so $V = j\omega L\,I$. **Impedance** $Z$ is the ratio $V/I$ of the phasors, the frequency-domain version of resistance:

$$
Z_R = R, \qquad Z_C = \frac{1}{j\omega C}, \qquad Z_L = j\omega L .
$$

Here $R$ is in ohms, $C$ in farads, $L$ in henries. Notice how the two reactive elements behave at the extremes. As $\omega \to 0$ the capacitor's impedance grows without limit (an open circuit for DC) and the inductor's vanishes (a short). As $\omega \to \infty$ the reverse happens. Impedances combine exactly as resistances do: in series they add, and in parallel $1/Z = 1/Z_1 + 1/Z_2$. The reciprocal of impedance is **admittance** $Y = 1/Z$, and the course favours it for parallel circuits because parallel admittances simply add: $Y_R = G = 1/R$, $Y_C = j\omega C$, $Y_L = 1/(j\omega L)$. The real part of an admittance is a *conductance* $G$ in siemens.

### The transfer function and the decibel

The **transfer function** of a circuit is the ratio of the output phasor to the input phasor,

$$
A_v(j\omega) = \frac{V_{\text{out}}}{V_{\text{in}}} .
$$

It is a complex number at each frequency. Its magnitude $|A_v|$ says how much the amplitude is scaled. Its angle $\arg A_v$ says how much the output is shifted in phase: a negative angle is a *lag* (the output peaks later than the input), a positive angle a *lead*. The course handouts also write $s$ for $j\omega$, so that $A_v = 1/(sCR + 1)$ means the same as $1/(j\omega CR + 1)$.

Gains are plotted in **decibels**. For a ratio of voltages,

$$
\text{gain in dB} = 20\log_{10}\left|\frac{V_2}{V_1}\right| .
$$

The factor 20 (rather than 10) appears because power is proportional to voltage squared, and the decibel was defined for power: $10\log_{10}(P_2/P_1) = 10\log_{10}(V_2/V_1)^2 = 20\log_{10}(V_2/V_1)$ when both voltages appear across the same resistance. A few values are worth memorising.

| Voltage ratio | Decibels |
|---|---|
| 1 | 0 dB |
| 0.7071 ($1/\sqrt{2}$) | −3.01 dB |
| 0.5 | −6.02 dB |
| 0.1 | −20 dB |
| 0.01 | −40 dB |
| 2 | +6.02 dB |
| 10 | +20 dB |

The value $0.7071$ is the important one. A voltage ratio of $1/\sqrt{2}$ means a *power* ratio of exactly one half, so "down 3 dB" is the same statement as "half power". The 6.101 handouts call it the $-3$ dB point or the corner of the filter.

Two more words will be used constantly. A **decade** is a factor of 10 in frequency (100 Hz to 1 kHz); an **octave** is a factor of 2. Because $20\log_{10} 2 = 6.02$, a response that falls by 20 dB per decade falls by about 6 dB per octave, and the handouts give both numbers for the same slope.

## 2.3 The RC low-pass filter and the integrator

### The problem

You want a circuit that passes slow signals and blocks fast ones. Examples are removing hiss from an audio signal, removing the radio-frequency carrier from a detected AM signal (Section 2.10), or smoothing a noisy sensor voltage. The simplest way to do this uses one resistor and one capacitor.

### Intuition

Put the resistor in series with the signal and the capacitor across the output. At low frequency the capacitor is nearly an open circuit, so almost no current flows, there is almost no voltage across the resistor, and the output follows the input. At high frequency the capacitor is nearly a short, so it pulls the output toward ground while the resistor absorbs the difference. The circuit is a voltage divider whose lower leg gets weaker as frequency rises.

The analogy is a narrow pipe feeding a water tank. A slow rise of supply pressure fills the tank in step. A rapid flutter of pressure is smoothed away, because the narrow pipe cannot refill the tank fast enough to follow it. The analogy fails in that the tank level can only go up when the pressure is higher than the level, while a capacitor voltage follows the input through both signs symmetrically, and the pipe picture gives no hint of phase.

<!-- visual:f2-1 -->

### Derivation

The circuit is $V_1$ on the left, a resistor $R$ in series, and a capacitor $C$ from the output node to ground, with $V_2$ taken across the capacitor and no load. Treat it as a divider with upper impedance $R$ and lower impedance $Z_C = 1/(j\omega C)$:

$$
A_v = \frac{V_2}{V_1} = \frac{Z_C}{R + Z_C} = \frac{\dfrac{1}{j\omega C}}{R + \dfrac{1}{j\omega C}} .
$$

Multiply the top and bottom of the fraction by $j\omega C$, which is legal because it is a nonzero number that cancels:

$$
A_v = \frac{1}{j\omega C R + 1} = \frac{1}{1 + j\,\omega RC} .
$$

This is the handout's $1/(sCR+1)$ with $s = j\omega$. The quantity $\omega RC$ is dimensionless (ohm times farad is second, and $\omega$ is 1/second), so it is natural to introduce the **corner frequency**

$$
\omega_c = \frac{1}{RC}, \qquad f_c = \frac{1}{2\pi RC},
$$

where the handouts call it $f_{HI}$ or $f_{-3\,\mathrm{dB}}$. With $x = f/f_c = \omega/\omega_c$,

$$
A_v = \frac{1}{1 + jx}, \qquad |A_v| = \frac{1}{\sqrt{1 + x^2}}, \qquad \arg A_v = -\arctan x .
$$

The magnitude uses $|a + jb| = \sqrt{a^2 + b^2}$, and the phase of a reciprocal is the negative of the phase of the denominator. Check the three landmarks.

- $x \ll 1$: $|A_v| \to 1$ and the phase $\to 0^\circ$. The filter passes the signal unchanged.
- $x = 1$: $|A_v| = 1/\sqrt{2} = 0.7071$, which is $-3.01$ dB, and the phase is $-45^\circ$.
- $x \gg 1$: $|A_v| \approx 1/x$, which falls by a factor of 10 for each factor of 10 in frequency (20 dB per decade), and the phase approaches $-90^\circ$.

> **Worked example 2.1: a 1 kHz low-pass filter**
>
> Take $R = 15\ \mathrm{k\Omega}$ and $C = 10\ \mathrm{nF}$. Then $RC = 1.5\times 10^{-4}$ s and
>
> $\displaystyle f_c = \frac{1}{2\pi \cdot 1.5\times 10^{-4}} = 1061.0\ \text{Hz}.$
>
> At $f = f_c/2 = 530.5$ Hz we have $x = 0.5$, so $|A_v| = 1/\sqrt{1.25} = 0.8944$ (−0.97 dB) and the phase is $-\arctan 0.5 = -26.57^\circ$.
>
> At $f = 2f_c = 2122.1$ Hz, $x = 2$, so $|A_v| = 1/\sqrt{5} = 0.4472$ (−6.99 dB) and the phase is $-63.43^\circ$.
>
> At $f = 10f_c = 10\,610$ Hz, $|A_v| = 1/\sqrt{101} = 0.09950$ (−20.04 dB) and the phase is $-84.29^\circ$.
>
> Sanity check at $x = 2$ straight from the divider. The capacitor's impedance magnitude is $1/(\omega C) = R/2$, and $Z_C = -jR/2$. The ratio is $Z_C/(R + Z_C) = -j0.5/(1 - j0.5)$, whose magnitude is $0.5/\sqrt{1 + 0.25} = 0.5/1.118 = 0.4472$. The resistor and capacitor voltages are $90^\circ$ apart, so they add like the sides of a right triangle, not like plain numbers: the input is larger than either.

### The integrator region

Far above the corner, $|j\omega RC| \gg 1$ and the transfer function is approximately $A_v \approx 1/(j\omega RC)$. Division by $j\omega$ is the phasor form of integration, so in that region

$$
v_2(t) \approx \frac{1}{RC}\int v_1(t)\,dt .
$$

The time-domain argument is even simpler. The resistor current is $(v_1 - v_2)/R$, and that current charges the capacitor, so $C\,dv_2/dt = (v_1 - v_2)/R$. When $v_2$ is much smaller than $v_1$ this becomes $dv_2/dt \approx v_1/(RC)$, which is the same statement. The circuit is therefore called an **integrator** in that regime. The handout on the differentiator and integrator says integration works only for $f \ge 10 f_{HI}$, meaning at least a decade above the corner. Let us see what that rule buys. At $f = 10 f_c$ the real magnitude is $0.09950$ and the ideal integrator's is $1/10 = 0.1000$: an error of $0.5\%$ in magnitude. The real phase is $-84.3^\circ$ against the ideal $-90^\circ$, an error of $5.7^\circ$. At $f = 2f_c$ the errors are 10% in magnitude and $26.6^\circ$ in phase, and the "integrator" is really a filter.

The price of good integration is small output. An ideal integrator's output is smaller than the input by the factor $1/(\omega RC) = f_c/f$, which is 0.1 at the edge of validity.

### Square waves in, triangle waves out

A square wave of fundamental frequency $f_1$ is the sum of its odd harmonics. The Fourier series of a square wave of amplitude $\pm A$ is

$$
v_1(t) = \frac{4A}{\pi}\left(\sin \omega_1 t + \frac{1}{3}\sin 3\omega_1 t + \frac{1}{5}\sin 5\omega_1 t + \cdots\right),
$$

so harmonic $k$ (odd) has amplitude $4A/(\pi k)$. The course's note on the differentiator and integrator uses the same series to explain what the filter does. If the fundamental is at or above $10 f_c$, every harmonic is in the integrating region, so harmonic $k$ is multiplied by about $1/(k\,\omega_1 RC)$ and shifted by $-90^\circ$. Its amplitude becomes proportional to $(1/k)\cdot(1/k) = 1/k^2$. That is exactly the harmonic content of a triangle wave, whose odd harmonics fall as $1/k^2$. The integrator has rolled off the harmonics and phase shifted them, and the sum is a triangle. Conversely, a high-pass filter run below its corner boosts each harmonic that lies well below the corner by about $k$ relative to the fundamental, and turns a triangle wave back into a nearly square wave (Section 2.4 explains the "nearly").

You can also get the triangle's height from the time domain. While the input is at $+A$, the output ramps with slope $A/(RC)$ for half a period $T/2$, so it rises by $AT/(2RC)$. Steady state then has equal rise and fall, and the peak-to-peak output is

$$
v_{pp} \approx \frac{A\,T}{2RC} \qquad (RC \gg T).
$$

The exact steady-state result for a true RC filter with a $\pm A$ square wave is $v_{pp} = 2A\tanh\!\big(T/(4RC)\big)$, which reduces to the ramp formula because $\tanh u \approx u$ for small $u$. Exercise 5 compares the two.

<!-- visual:f2-2 -->

## 2.4 The RC high-pass filter and the differentiator

### The problem

Now you want the opposite: block the slow and pass the fast. The commonest reason is **AC coupling**. The output of one amplifier stage sits at some DC voltage, the input of the next stage wants a different DC voltage, and a series capacitor lets the signal through while blocking the DC. Other uses are removing hum from a microphone signal and detecting edges in a pulse train.

### Derivation

Swap the two elements: capacitor $C$ in series with the signal, resistor $R$ from the output to ground, $V_2$ taken across $R$. The divider now has upper impedance $Z_C$ and lower impedance $R$:

$$
A_v = \frac{V_2}{V_1} = \frac{R}{R + \dfrac{1}{j\omega C}} = \frac{j\omega CR}{j\omega CR + 1} = \frac{sCR}{sCR + 1}.
$$

The middle step multiplies top and bottom by $j\omega C$. With the same corner frequency $f_c = 1/(2\pi RC)$ and $x = f/f_c$,

$$
A_v = \frac{jx}{1 + jx}, \qquad |A_v| = \frac{x}{\sqrt{1 + x^2}}, \qquad \arg A_v = 90^\circ - \arctan x .
$$

The phase of $jx$ is $+90^\circ$ and the phase of the denominator is $\arctan x$, so the phase is their difference. In the handout's notation the corner of a high-pass filter is $f_{LO}$, and the phase is a *lead*.

- $x \ll 1$: $|A_v| \approx x$, which rises 20 dB per decade, and the phase tends to $+90^\circ$.
- $x = 1$: $|A_v| = 0.7071$ (−3.01 dB) and the phase is $+45^\circ$.
- $x \gg 1$: $|A_v| \to 1$ and the phase tends to $0^\circ$.

The two filters are exact complements. Adding the transfer functions gives $\dfrac{1}{1+jx} + \dfrac{jx}{1+jx} = 1$, and their magnitudes satisfy $|A_{LP}|^2 + |A_{HP}|^2 = \dfrac{1 + x^2}{1 + x^2} = 1$. Whatever power the low-pass filter removes, the high-pass filter keeps, at every frequency. Exercise 4 asks you to prove both statements.

> **Worked example 2.2: an AC-coupling capacitor**
>
> A stage with input resistance $R = 1\ \mathrm{k\Omega}$ is fed through a coupling capacitor $C = 0.1\ \mu\mathrm{F}$. Then $RC = 10^{-4}$ s and $f_c = 1/(2\pi \cdot 10^{-4}) = 1591.5$ Hz.
>
> The lowest frequency the stage should pass with at most a 1 dB loss follows from $|A_v| = 10^{-1/20} = 0.8913$. Solving $x/\sqrt{1 + x^2} = 0.8913$ gives $x^2/(1 + x^2) = 0.7943$, so $x^2 = 0.7943/0.2057 = 3.862$ and $x = 1.965$, that is, $f = 3128$ Hz. For a microphone stage that is uncomfortably high, so a real design would use a larger $C$.
>
> At $f = f_c/10 = 159.2$ Hz the gain is $0.09950$ (−20.04 dB) and the phase is $+84.29^\circ$. The circuit is differentiating there.

### The differentiator region

For $x \ll 1$ the denominator is approximately 1, so $A_v \approx j\omega RC$. Multiplication by $j\omega$ is differentiation:

$$
v_2(t) \approx RC\,\frac{dv_1}{dt}.
$$

The time-domain argument: the current through the series capacitor is $C\,d(v_1 - v_2)/dt$ and equals $v_2/R$. When $v_2 \ll v_1$, $v_2 \approx RC\,dv_1/dt$. The handout gives the mirror-image rule: differentiation works only for $f \le f_{LO}/10$. At $f = f_c/10$ the magnitude is $0.09950$ against the ideal $0.1000$, the same 0.5% error as for the integrator.

Feeding a triangle wave whose fundamental sits at one tenth of the corner produces a nearly square wave. Each harmonic $k$ that lies well below the corner is boosted by about $k$ relative to the fundamental, and the triangle's $1/k^2$ spectrum becomes the square wave's $1/k$. There is a catch that the integrator does not have. With the fundamental at $f_c/10$, the harmonics from the 11th upward lie *above* the corner, where the high-pass gain flattens out at 1, so they are not boosted in proportion to $k$ (already the 5th harmonic, at $f_c/2$, gets only $0.89$ of its ideal boost). Those high harmonics are what make a square wave's edges sharp, so the output is a square wave with slightly rounded edges. In the time domain each edge is an exponential with time constant $RC = 1/(2\pi f_c)$, which is $1/(20\pi) \approx 1.6\%$ of the triangle's period, so the rounding is small. (The integrator is different: if its fundamental is at $10f_c$, every harmonic is even further above the corner, so all of them are integrated accurately.) The output is small, because the gain at $f_c/10$ is only about 0.1, which is why a practical differentiator is usually built around an amplifier, a topic for a later chapter.

### What the two filters have in common

Each is a first-order filter: one energy-storing element, one pole, a slope of 20 dB per decade on its steep side, and a phase that swings through exactly 90° across the transition, passing through 45° at the corner. Only one number, $f_c = 1/(2\pi RC)$, sets everything. That is the reason the next section can draw both filters on one template.

## 2.5 Bode plots

### The problem

Transfer functions span enormous ranges. A filter's gain can go from 1 to 0.00001 while frequency goes from 10 Hz to 10 MHz. Plotted on ordinary axes, nearly everything collapses onto the axes. The fix is to plot the logarithm of the magnitude against the logarithm of the frequency. The result is the **Bode plot**, and for circuits like these it is nearly made of straight lines.

### Definition

A Bode plot has two panels that share a horizontal axis of $\log f$.

- **Magnitude panel:** $20\log_{10}|A_v|$ in dB versus $\log_{10} f$.
- **Phase panel:** $\arg A_v$ in degrees versus $\log_{10} f$.

Equal horizontal distances are equal frequency *ratios*. One decade is the same width anywhere on the axis, so the slope "20 dB per decade" is the same straight-line slope everywhere.

### Asymptotes

For the low-pass filter $|A_v| = 1/\sqrt{1 + x^2}$, and

$$
20\log_{10}|A_v| = -10\log_{10}(1 + x^2).
$$

For $x \ll 1$ this is about $-10\log_{10}(1) = 0$ dB, the **low-frequency asymptote**. For $x \gg 1$ it is about $-10\log_{10}(x^2) = -20\log_{10} x$, a straight line of slope $-20$ dB/decade that crosses 0 dB at $x = 1$. The two asymptotes meet exactly at the corner, which is why a corner is also called a *break frequency*. The true curve always sits below the broken-line asymptote. Below the corner the relevant asymptote is 0 dB, and above it the relevant asymptote is $-20\log_{10}x$, so the error is

$$
\varepsilon(x) = \begin{cases} 10\log_{10}(1 + x^2)\ \text{dB}, & x \le 1,\\[4pt] 10\log_{10}(1 + x^2) - 20\log_{10}x = 10\log_{10}\!\left(1 + \dfrac{1}{x^2}\right)\ \text{dB}, & x \ge 1. \end{cases}
$$

The two lines agree at $x = 1$, and the error at $x$ equals the error at $1/x$: the pattern is symmetric about the corner on the log axis. The first line grows with $x$ and the second shrinks, so at the corner the error is $10\log_{10}2 = 3.01$ dB, the largest anywhere. One octave below the corner the true curve is $10\log_{10}1.25 = 0.97$ dB under the flat asymptote. One octave above it the true value is $-10\log_{10}5 = -6.99$ dB while the sloped asymptote says $-20\log_{10}2 = -6.02$ dB, again 0.97 dB apart. One decade away the error is $10\log_{10}1.01 = 0.043$ dB, invisible on a plot.

The high-pass filter is the mirror image. Its asymptotes are $+20\log_{10}x$ below the corner and 0 dB above, with the same 3.01 dB and 0.97 dB errors.

The phase has its own straight-line approximation. Use $0^\circ$ for $x < 0.1$, $-90^\circ$ for $x > 10$ and a straight line of $-45^\circ$ per decade between them. The largest error is $5.7^\circ$, at the ends of the sloped segment.

> **Worked example 2.3: reading a Bode plot**
>
> Suppose a first-order low-pass filter has a corner at 1.06 kHz and a passband gain of 0 dB. (a) What does the asymptote say at 10.6 kHz, and what is the true gain? (b) By how many dB does the output fall between 2.12 kHz and 21.2 kHz?
>
> (a) The asymptote gives $-20\log_{10}(10) = -20$ dB. The true gain is $-10\log_{10}(101) = -20.04$ dB, so the asymptote is accurate to 0.04 dB.
>
> (b) The two frequencies are one decade apart and both are above the corner, so the fall is close to 20 dB. The exact values are $-10\log_{10}5 = -6.99$ dB and $-10\log_{10}401 = -26.03$ dB, a fall of 19.04 dB, 0.96 dB short of the asymptotic 20 dB because 2.12 kHz is not far above the corner.

Figure f2-1 above shows both filters with the same corner. The magnitude panels meet the asymptotes at the corner, and the phase panels pass through $\mp 45^\circ$ there. Use the explorer below to see how the corner moves with $R$ and $C$ and to read off the error against the asymptotes.

<!-- visual:i2-1 -->

### Where the course uses Bode plots

The lab handouts ask you to plot the measured magnitude against frequency on semi-log axes and to draw the asymptotes on the same plot, and to place the $-3$ dB point so that the integrator really integrates at the test frequency. The habit to build is this: when you are asked "what does this circuit do at frequency $f$?", first locate $f$ relative to each corner, then read the behaviour off the asymptotes, and only afterwards compute exactly if you need more than 1 dB of accuracy.

## 2.6 High-frequency cutoff: source resistance against shunt capacitance

### The problem

Every real connection has a resistance that drives it and a capacitance that loads it. A preamplifier output has an output resistance, the cable that leaves it has capacitance between its conductors, and the next amplifier has an input resistance and input capacitance. None of these appear on a block diagram, yet together they form a low-pass filter. The course handout on high-frequency cutoff calculations asks the practical question: at what frequency does your connection start to lose signal?

### Derivation

The model is a source $V_S$ with series resistance $R_S$ driving an input that is a resistance $R_{IN}$ in parallel with a total shunt capacitance $C$ (the amplifier's input capacitance plus any cable). The output $V_{IN}$ is the voltage across that parallel pair. The parallel pair has impedance

$$
Z = \frac{R_{IN}\cdot \dfrac{1}{sC}}{R_{IN} + \dfrac{1}{sC}} = \frac{R_{IN}}{1 + sCR_{IN}},
$$

obtained by multiplying top and bottom by $sC$. The divider then gives

$$
\frac{V_{IN}}{V_S} = \frac{Z}{R_S + Z} = \frac{R_{IN}}{R_S(1 + sCR_{IN}) + R_{IN}} = \frac{R_{IN}}{R_S + R_{IN} + sC R_S R_{IN}} .
$$

Dividing numerator and denominator by $R_S + R_{IN}$ puts it in the familiar low-pass form:

$$
\frac{V_{IN}}{V_S} = \frac{R_{IN}}{R_S + R_{IN}}\cdot\frac{1}{1 + sC\,(R_S \parallel R_{IN})}, \qquad R_S \parallel R_{IN} = \frac{R_S R_{IN}}{R_S + R_{IN}} .
$$

So the connection is a low-pass filter with a flat gain of $R_{IN}/(R_S + R_{IN})$ (the plain resistive divider) and a corner frequency

$$
f_{-3\,\mathrm{dB}} = \frac{1}{2\pi\,(R_S \parallel R_{IN})\,C} .
$$

The capacitor "sees" the two resistors in parallel because, from the capacitor's terminals, the source resistance $R_S$ (with the source voltage set to zero) and the input resistor $R_{IN}$ are both connected across it. The course writes the same result as $V_{IN}/V_S = 1/(R_S/R_{IN} + 1 + j\omega R_S C)$ and, when $R_S \ll R_{IN}$, simplifies it to $1/(1 + j\omega R_S C)$, whose corner is $1/(2\pi R_S C)$. The two expressions agree when $R_S \ll R_{IN}$, since then $R_S \parallel R_{IN} \approx R_S$.

> **Worked example 2.4: the audiophile cable (from the course)**
>
> The handout considers a preamplifier with $R_S = 600\ \Omega$ driving a 30 ft cable of nominal 34 pF per foot, into an amplifier input of $100\ \mathrm{k\Omega}$ in parallel with 50 pF.
>
> Total shunt capacitance: $30 \times 34\ \mathrm{pF} + 50\ \mathrm{pF} = 1070$ pF. With the approximation $R_S \ll R_{IN}$ the corner is
>
> $\displaystyle f = \frac{1}{2\pi \cdot 600 \cdot 1.07\times 10^{-9}} = 247.9\ \text{kHz},$
>
> more than twelve times the top audible frequency of 20 kHz, so the connection is flat to 20 kHz. The handout quotes 248 kHz. The exact corner uses $R_S \parallel R_{IN} = 596.4\ \Omega$ and is $249.4$ kHz, 0.6% higher.
>
> Now suppose the preamplifier's output resistance is $10\ \mathrm{k\Omega}$. The approximate corner is $1/(2\pi \cdot 10^4 \cdot 1.07\times 10^{-9}) = 14.9$ kHz, which the handout rounds to about 15 kHz. The exact corner uses $R_S \parallel R_{IN} = 9.091\ \mathrm{k\Omega}$ and is $16.4$ kHz, 10% higher than the approximation, because $R_S/R_{IN} = 0.1$ is no longer negligible. The flat gain is also no longer 1 but $100/110 = 0.909$, or $-0.83$ dB. Whether you use the approximate or the exact corner, the conclusion is the same: with a $10\ \mathrm{k\Omega}$ source the filter is inside the audio band, where critical listeners can hear it.

The moral of the example is that a high source resistance is as harmful as a large capacitance, because (while $R_S \ll R_{IN}$) only their product matters.

### The oscilloscope probe

A second example in the handout explains why oscilloscope probes are built the way they are. The scope input is $R_{IN} = 1\ \mathrm{M\Omega}$ in parallel with about $C = 20$ pF. Connected directly (a 1:1 probe) it adds 20 pF to the circuit under test, which can change that circuit's own high-frequency behaviour. So most work uses a 10:1 probe, which has a $9\ \mathrm{M\Omega}$ resistor in series with the tip, so that $R_S = 9\ \mathrm{M\Omega}$.

The price is bandwidth. The flat gain is $1/(9 + 1) = 0.1$ and the corner is

$$
f = \frac{1}{2\pi\,(9\ \mathrm{M\Omega}\parallel 1\ \mathrm{M\Omega})\cdot 20\ \mathrm{pF}} = \frac{1}{2\pi \cdot 0.9\times 10^6 \cdot 20\times 10^{-12}} = 8.84\ \text{kHz}.
$$

(The handout writes the denominator as $10 + j\omega R_S C$ and sets its real part equal to the imaginary part, $10 = 2\pi f \cdot 9\times 10^6 \cdot 20 \times 10^{-12}$, which gives the same 8.84 kHz.) A scope meant to display signals up to 150 MHz is down 3 dB at 8.84 kHz unless something is done.

### The compensated divider

The fix is a **compensating capacitor** $C_1$ placed across the series resistor $R_S$. Now both legs of the divider are a resistor in parallel with a capacitor. The upper impedance is $Z_1 = R_S/(1 + sC_1R_S)$ and the lower is $Z_2 = R_{IN}/(1 + sCR_{IN})$, so

$$
\frac{V_{IN}}{V_S} = \frac{Z_2}{Z_1 + Z_2} = \frac{R_{IN}(1 + sC_1R_S)}{R_S(1 + sCR_{IN}) + R_{IN}(1 + sC_1R_S)} .
$$

To see this, multiply top and bottom by $(1 + sC_1R_S)(1 + sCR_{IN})$ and cancel; the handout quotes the result. Now choose $C_1R_S = CR_{IN}$, so that both legs have the same time constant $\tau$. The denominator becomes $R_S(1 + s\tau) + R_{IN}(1 + s\tau) = (R_S + R_{IN})(1 + s\tau)$ and the common factor cancels with the numerator:

$$
\frac{V_{IN}}{V_S} = \frac{R_{IN}}{R_S + R_{IN}} \qquad\text{for all frequencies,}\qquad C_1 = C\,\frac{R_{IN}}{R_S} = 20\ \mathrm{pF}\cdot\frac{1}{9} = 2.22\ \text{pF}.
$$

The circuit is a resistive divider *and* a capacitive divider at once, and the two ratios agree, so the divider has no frequency dependence. The capacitive divider ratio at very high frequency is $C_1/(C_1 + C) = 2.22/22.22 = 0.1$, matching the DC ratio of 0.1.

What if $C_1$ is not right? At DC the ratio is still $R_{IN}/(R_S + R_{IN}) = 0.1$, but at high frequency it is $C_1/(C_1 + C)$. With $C_1 = 1$ pF that is $1/21 = 0.0476$ (under-compensated: fast edges lose height, and a square wave's corners round off). With $C_1 = 4$ pF it is $4/24 = 0.1667$ (over-compensated: the corners overshoot). That is why the probe's adjustable capacitor is tuned while watching the scope's own calibration square wave for a flat top, as the handout describes.

<!-- visual:f2-3 -->

Figure f2-3 shows the three cases. The three traces share the same low-frequency level, and only the height of the edge relative to the flat top changes with $C_1$.

One more consequence: with compensation in place, the probe presents to the circuit under test a resistance of $R_S + R_{IN} = 10\ \mathrm{M\Omega}$ and a capacitance of $C_1$ in series with $C$, namely $2.22 \cdot 20/22.22 = 2.0$ pF, one tenth of the scope's own input capacitance. The handout adds that real probe tips have 2 pF to 5 pF or more anyway, and that the inductance of a long ground lead can cause oscillation and reading errors at the low VHF frequencies and above (it suggests 50 MHz).

## 2.7 The transformer and reflected impedance

### The problem

Tuned circuits and amplifiers are often connected through a transformer, and the laboratory's 455 kHz IF transformer is one. Its job there is not only to isolate; it changes the apparent size of the load. A $1\ \mathrm{k\Omega}$ resistor wired to the secondary does not load the primary like a $1\ \mathrm{k\Omega}$ resistor. To predict how much it loads the primary we need the ideal-transformer relations.

### Derivation (the course's step-up case)

An **ideal transformer** is lossless: all the power that enters the primary leaves the secondary. It also has a fixed voltage ratio set by the turns. The handout's step-up transformer has turns ratio $1{:}n$ (primary to secondary), so the secondary voltage is

$$
V_2 = n V_1 .
$$

Let $R_2$ be the load resistor on the secondary, so $I_2 = V_2/R_2$. Lossless means $V_1I_1 = V_2I_2$. The primary cannot tell what is behind the transformer, except that it draws a current $I_1$ from $V_1$, so it sees an equivalent resistance $R_1 = V_1/I_1$ (the handout calls $R_1$ "the secondary resistance as reflected to the primary"). Equating powers, $V_1^2/R_1 = V_2^2/R_2$, so

$$
R_1 = \frac{V_1^2 R_2}{V_2^2} = \frac{V_1^2 R_2}{n^2 V_1^2} = \frac{R_2}{n^2} .
$$

The step-up transformer makes its load look $n^2$ times *smaller* to the source. The voltage is multiplied by $n$, so for equal power the primary current must be $n$ times the secondary current, $I_1 = nI_2$ (from $V_1I_1 = V_2I_2$ and $V_2 = nV_1$). A voltage $n$ times smaller with a current $n$ times larger is a resistance $n^2$ times smaller.

Check with numbers: $n = 2$, $V_1 = 1$ V, $R_2 = 400\ \Omega$. Then $V_2 = 2$ V, $I_2 = 5$ mA, and the power is 10 mW. The primary must carry $I_1 = 10\ \text{mW}/1\ \text{V} = 10$ mA, so $R_1 = 1\ \text{V}/10\ \text{mA} = 100\ \Omega = 400/2^2$, as the formula says. The same result holds for any impedance, not only a resistor: $Z_1 = Z_2/n^2$. For a capacitor, $Z_2 = 1/(j\omega C_2)$ becomes $Z_1 = 1/(j\omega C_2n^2)$, so a capacitor on the secondary appears on the primary as a capacitor $n^2C_2$. An inductor $L_2$ appears as $L_2/n^2$.

### The laboratory convention

The IF transformer and the antenna coil in the lab are described by a primary-to-secondary turns ratio $a = N_P : N_S$, so $a = 4$ for the IF transformer and $a = 40$ for the loopstick antenna coil. That is the reciprocal of the handout's $n$: $n = 1/a$. The same derivation with $n = 1/a$ gives the rule you will use throughout the lab:

$$
R_{L,\text{pri}} = a^2 R_L, \qquad C_{\text{pri}} = \frac{C_{\text{sec}}}{a^2}, \qquad V_{\text{sec}} = \frac{V_{\text{pri}}}{a} .
$$

A resistor on the secondary appears in parallel with the primary, multiplied by $a^2$. A capacitor on the secondary appears divided by $a^2$.

> **Worked example 2.5: what the lab's multimeter does to the primary**
>
> The lab handout warns against connecting a multimeter across the IF transformer secondary, because the meter has $1\ \mathrm{M\Omega}$ in parallel with 100 pF. With $a = 4$, $a^2 = 16$.
>
> The $1\ \mathrm{M\Omega}$ reflects as $16\ \mathrm{M\Omega}$ across the primary: nearly harmless compared with the $10\ \mathrm{k\Omega}$ to $1\ \mathrm{M\Omega}$ source resistors used in the lab (even in the $1\ \mathrm{M\Omega}$ case it widens the bandwidth by only about 6%, Exercise 18). The 100 pF reflects as $100/16 = 6.25$ pF across the $190$ pF primary capacitor, which the handout says "will not significantly change" it. The handout also observes that the meter's frequency response is not specified above 300 kHz.
>
> How much does 6.25 pF matter? Section 2.8 shows that the resonant frequency goes as $1/\sqrt{LC}$, so adding 6.25 pF moves 455 kHz to $455\sqrt{190/196.25} = 447.7$ kHz, a shift of 7.3 kHz. That is small as a fraction (1.6%) but it is almost nine times the bandwidth of the tuned circuit when the series resistor is $1\ \mathrm{M\Omega}$ (0.84 kHz, Table 2.1). Whether a load is "significant" depends on how sharp the circuit is.

The ideal transformer is an idealisation. A real transformer has winding resistance, leakage inductance and stray capacitance. In the laboratory's IF transformer the *primary inductance is itself the tuned circuit's inductor*, and the slug in the coil sets it. Winding losses then show up as a parasitic resistance in the tank, and Section 2.8 includes it.

## 2.8 Parallel resonance, Q and bandwidth

### The problem

An AM receiver must accept a band about 10 kHz wide centred on one station and reject the stations a few kilohertz either side. Simple RC filters are far too gentle for that: the low-pass filter of Section 2.3 falls only 20 dB per decade. A parallel $LC$ circuit responds at one frequency far more sharply, because an inductor and a capacitor can swap energy back and forth.

### Intuition

A pendulum swings because energy flips between motion and height. An inductor and a capacitor do the same: energy sloshes between the inductor's magnetic field and the capacitor's electric field. At the natural frequency a small push each cycle builds a large oscillation, and only a resistor that drains energy limits it. Like a pushed swing, the tank driven at some other frequency still responds at the driving frequency, only less strongly the further that is from $f_0$. The analogy fails in one respect: a real pendulum's natural frequency changes with the size of its swing, while an ideal $LC$ tank's $f_0$ does not depend on amplitude at all (the lab's ferrite-cored inductor is not quite ideal in this way, as the end of this section notes). How sharp the peak is depends on how little the resistor drains, and that is what $Q$ measures.

### Derivation

Drive a parallel combination of a conductance $G = 1/R$, a capacitor $C$ and an inductor $L$ from a current source $I$. Admittances add in parallel (Section 2.2), so the voltage across the tank is $V = I/Y$ with

$$
Y = G + j\omega C + \frac{1}{j\omega L} = G + j\left(\omega C - \frac{1}{\omega L}\right) = G + jB .
$$

The second step uses $1/j = -j$. The quantity $B = \omega C - 1/(\omega L)$ is the **susceptance**: it is positive at high frequency, where the capacitor dominates, and negative at low frequency, where the inductor dominates. The lab handout writes $V = -I/[G + j(\omega C - 1/\omega L)]$, with the minus sign arising from the direction chosen for the source current; the magnitude is what matters here.

The magnitude of the admittance is $|Y| = \sqrt{G^2 + B^2}$. It is smallest when $B = 0$, so the voltage $|V| = |I|/|Y|$ is largest there. That is the condition for **resonance**:

$$
\omega_0 C = \frac{1}{\omega_0 L} \quad\Longrightarrow\quad \omega_0 = \frac{1}{\sqrt{LC}}, \qquad f_0 = \frac{1}{2\pi\sqrt{LC}} .
$$

At resonance the inductor's and capacitor's currents have equal size and opposite direction, so they cancel, and the source sees only the resistor: $V_{\max} = I/G = IR$. Two consequences follow, both stressed in the handout. The resonant frequency does not depend on $R$ (as long as the resistance is in parallel with both $L$ and $C$), and $R$ sets only how high the peak is and how wide.

**Half-power points.** The voltage is down to $1/\sqrt{2}$ of its peak when $|Y| = \sqrt{2}\,G$, that is, when $|B| = G$ (the real and imaginary parts of $Y$ have equal size; the handout says "real equals imaginary in the denominator"). Take $B = +G$ first:

$$
\omega C - \frac{1}{\omega L} = G \ \Longrightarrow\ \omega^2 - \frac{G}{C}\,\omega - \omega_0^2 = 0 \ \Longrightarrow\ \omega_H = \frac{G}{2C} + \sqrt{\left(\frac{G}{2C}\right)^2 + \omega_0^2} .
$$

Here we multiplied through by $\omega/C$ and used $1/(LC) = \omega_0^2$, and took the positive root because frequency is positive. Taking $B = -G$ gives $\omega^2 + (G/C)\,\omega - \omega_0^2 = 0$ and

$$
\omega_L = -\frac{G}{2C} + \sqrt{\left(\frac{G}{2C}\right)^2 + \omega_0^2} .
$$

Two exact facts follow at once, with no approximation needed:

$$
\omega_H - \omega_L = \frac{G}{C} = \frac{1}{RC}, \qquad \omega_H\,\omega_L = \omega_0^2 .
$$

The **bandwidth** in hertz is therefore exactly

$$
BW = f_H - f_L = \frac{1}{2\pi RC},
$$

which is the handout's formula. The handout approximates $\omega_{3\mathrm{dB}} \approx \omega_0 \pm 1/(2RC)$ when $\omega_0^2 \gg (G/2C)^2$ and then remarks that the bandwidth comes out as $1/RC$ regardless of the approximation. The second identity shows what the approximation hides: $f_0$ is not the midpoint of $f_L$ and $f_H$ but their *geometric mean*, $f_0 = \sqrt{f_Lf_H}$. The arithmetic midpoint $(f_L + f_H)/2$ is always above the geometric mean $f_0$, negligibly when $Q$ is large and noticeably when $Q$ is small (Exercise 10).

**Q.** The **quality factor** is defined in the handout as

$$
Q = \frac{f_0}{BW} = \omega_0RC = R\sqrt{\frac{C}{L}} = \frac{R}{\omega_0L} .
$$

The middle step: $\omega_0 RC = RC/\sqrt{LC} = R\sqrt{C/L}$. The last step uses $1/(\omega_0C) = \omega_0L$, which is the resonance condition. Three readings of $Q$ are worth keeping.

- $Q$ is the reciprocal of fractional bandwidth. A circuit with $Q = 45$ at 455 kHz has a bandwidth of about 10 kHz.
- At resonance the current circulating in the inductor is $V/(\omega_0L) = IR/(\omega_0 L) = QI$: the inductor and capacitor carry $Q$ times the current the source supplies.
- Parallel resonance gets its high $Q$ from *large* $R$, *large* $C$ and *small* $L$. As $R \to \infty$ (nothing draining energy) the bandwidth tends to 0 Hz and $Q \to \infty$, a point the lab asks about in Question 1.1.

The full shape of the response follows from $B/G = R(\omega C - 1/(\omega L))$. Since $R\omega C = Q\,\omega/\omega_0$ and $R/(\omega L) = Q\,\omega_0/\omega$,

$$
\left|\frac{V}{V_{\max}}\right| = \frac{G}{|Y|} = \frac{1}{\sqrt{1 + Q^2\left(\dfrac{f}{f_0} - \dfrac{f_0}{f}\right)^2}} .
$$

Near resonance, with $f = f_0 + \delta$ and $\delta \ll f_0$, we have $f/f_0 - f_0/f \approx 2\delta/f_0$, so the response is approximately $1/\sqrt{1 + (2Q\delta/f_0)^2}$, down 3 dB at $\delta = f_0/(2Q) = BW/2$. Every parallel tuned circuit has this shape. Only $Q$ and $f_0$ differ.

<!-- visual:f2-4 -->

### What happens in time

The same circuit driven by a single pulse of current rings. Kirchhoff's current law at the node gives $C\,v'' + G\,v' + v/L = 0$, whose characteristic equation $Cs^2 + Gs + 1/L = 0$ has roots $s = -G/(2C) \pm j\sqrt{\omega_0^2 - (G/2C)^2}$. The amplitude therefore decays as $e^{-t/(2RC)}$ while the oscillation continues at almost $f_0$. The decay time constant $2RC = 2Q/\omega_0$ contains $f_0 \cdot 2RC = Q/\pi$ cycles. A circuit with $Q = 543$ (Table 2.1, the $1\ \mathrm{M\Omega}$ series resistor, open secondary) rings for about 173 cycles per time constant, which is why the lab warns that a high-$Q$ tank answers a square wave, a clipped wave, or almost any input with its own sine wave. Section 2.10 uses that warning: a clipped AM carrier loses its modulation.

### The laboratory setup

In Experiment 1 the source is a function generator of low output resistance driving the 455 kHz transformer primary through a series resistor $R_{SERIES}$. A voltage source $V_S$ in series with $R_{SERIES}$ is equivalent (Norton) to a current source $V_S/R_{SERIES}$ in parallel with $R_{SERIES}$. So the resistance in the formulas above is the parallel combination of everything that drains the tank:

$$
R_{eff} = R_{SERIES} \parallel R_{L,\text{pri}}, \qquad R_{L,\text{pri}} = a^2R_L = 16R_L ,
$$

and, for a real transformer, also the coil's parasitic resistance $R_{PARA}$ in parallel. The handout makes this point in Question 1.2: the resistance must be *in series with the source* because the source has low impedance. If $R$ were in parallel with the $L$ and $C$ and the source were an ideal voltage source, the source would fix the voltage across the tank and you would see no resonance at the output.

The transformer in the lab has $C = 190$ pF across the primary, tuned to $f_0 = 455$ kHz by its slug, which sets the primary inductance to

$$
L = \frac{1}{(2\pi f_0)^2 C} = \frac{1}{(2\pi \cdot 455\times 10^3)^2\cdot 190\times 10^{-12}} = 644\ \mu\text{H}.
$$

Now you can predict the results table of the handout. Table 2.1 is our calculation from the ideal model ($R_{PARA} = \infty$); the handout's own table is blank for you to fill with measurements. The exact $f_H$ and $f_L$ come from the formulas above.

**Table 2.1: calculated parallel-tuned-circuit results, $C = 190$ pF, $f_0 = 455$ kHz, $a = 4$**

| $R_{SERIES}$ | $R_L$ | $R_{L,\text{pri}}$ | $R_{eff}$ | BW (kHz) | $Q$ | $f_H$ (kHz) | $f_L$ (kHz) |
|---|---|---|---|---|---|---|---|
| 10 kΩ | open | none | 10.00 kΩ | 83.77 | 5.43 | 498.8 | 415.0 |
| 10 kΩ | 10 kΩ | 160 kΩ | 9.412 kΩ | 89.00 | 5.11 | 501.7 | 412.7 |
| 10 kΩ | 4.7 kΩ | 75.2 kΩ | 8.826 kΩ | 94.90 | 4.79 | 504.9 | 410.0 |
| 10 kΩ | 1 kΩ | 16 kΩ | 6.154 kΩ | 136.12 | 3.34 | 528.1 | 392.0 |
| 100 kΩ | open | none | 100.0 kΩ | 8.377 | 54.32 | 459.2 | 450.8 |
| 100 kΩ | 10 kΩ | 160 kΩ | 61.54 kΩ | 13.61 | 33.43 | 461.9 | 448.2 |
| 100 kΩ | 4.7 kΩ | 75.2 kΩ | 42.92 kΩ | 19.52 | 23.31 | 464.9 | 445.3 |
| 100 kΩ | 1 kΩ | 16 kΩ | 13.79 kΩ | 60.73 | 7.49 | 486.4 | 425.6 |
| 1 MΩ | open | none | 1.000 MΩ | 0.8377 | 543.2 | 455.4 | 454.6 |
| 1 MΩ | 10 kΩ | 160 kΩ | 137.9 kΩ | 6.073 | 74.92 | 458.0 | 452.0 |
| 1 MΩ | 4.7 kΩ | 75.2 kΩ | 69.94 kΩ | 11.98 | 37.99 | 461.0 | 449.1 |
| 1 MΩ | 1 kΩ | 16 kΩ | 15.75 kΩ | 53.19 | 8.55 | 482.4 | 429.2 |

Read the table the way Question 1.6 asks. The widest bandwidth (136 kHz) and lowest $Q$ come from the smallest resistors, and the narrowest (0.84 kHz) and highest $Q$ from the largest. Reducing $R_L$ always widens the tank, because it adds a conductance in parallel.

> **Worked example 2.6: one row of Table 2.1 by hand**
>
> Take $R_{SERIES} = 100\ \mathrm{k\Omega}$ and $R_L = 4.7\ \mathrm{k\Omega}$.
>
> 1. Reflect the load: $R_{L,\text{pri}} = 16 \cdot 4700 = 75\,200\ \Omega$.
> 2. Combine with the source resistance: $R_{eff} = 100\,000 \cdot 75\,200/175\,200 = 42\,922\ \Omega$.
> 3. Bandwidth: $BW = 1/(2\pi \cdot 42\,922 \cdot 190\times 10^{-12}) = 19.52$ kHz.
> 4. $Q = 455/19.52 = 23.31$, which agrees with $R_{eff}\sqrt{C/L} = 42\,922\sqrt{190\times 10^{-12}/644\times 10^{-6}} = 42\,922 \cdot 5.432\times 10^{-4} = 23.31$.
> 5. Half-power frequencies: $G/(2C) = 1/(2 \cdot 42\,922 \cdot 190\times 10^{-12}) = 6.131\times 10^4$ rad/s and $\omega_0 = 2.859\times 10^6$ rad/s. Then $f_H = (6.131\times 10^4 + \sqrt{6.131^2 \times 10^8 + 2.859^2\times 10^{12}})/2\pi = 464.9$ kHz and $f_L = 445.3$ kHz. The midpoint of these is $455.1$ kHz and their geometric mean is $455.0$ kHz, as the identity $f_Hf_L = f_0^2$ requires.

### Measured against calculated

Your measured bandwidths in the lab will be wider than the table predicts. The handout explains why: the coil wire has resistance, and the core and capacitor have losses, and all of them can be modelled by one extra resistance $R_{PARA}$ in parallel with $R_{eff}$. The error is largest for the $1\ \mathrm{M\Omega}$ series resistor with an open secondary, where $R_{eff}$ is biggest and any fixed extra loss matters most (Questions 1.7 and 1.8).

Here is how Question 1.8 works, with an **invented** measurement to show the method. Suppose you measure $BW = 1.10$ kHz in that case. Then the total effective resistance is $1/(2\pi \cdot 1100 \cdot 190\times 10^{-12}) = 761.5\ \mathrm{k\Omega}$. That is the parallel combination of the $1\ \mathrm{M\Omega}$ source resistor and $R_{PARA}$, so $1/R_{PARA} = 1/761.5\ \mathrm{k\Omega} - 1/1\ \mathrm{M\Omega}$ and $R_{PARA} = 3.19\ \mathrm{M\Omega}$. Any real measurement will give a different number, and the value is only meaningful at the frequency where it was taken.

### Detuning and the slug

The handout also tells you to retune the slug every time you change the circuit. The inductance of an adjustable ferrite core depends on the drive level, so a circuit tuned at one amplitude may be detuned at another. A tank with $Q = 50$ has a bandwidth of 2% of $f_0$. If the inductance rises by 2%, $f_0$ falls by about 1%, which is half the bandwidth, so the output at the original 455 kHz drops by roughly 3 dB.

<!-- visual:i2-2 -->

The explorer shows the tank of the lab, with the transformer's $C$, the resonant frequency, the source resistance, the load and the turns ratio all adjustable. Watch three things: $f_0$ does not move when you change either resistor, the peak height follows $R_{eff}$, and the bandwidth readout equals $f_0/Q$ exactly.

## 2.9 A transistor driving a tuned circuit

### The problem

Experiment 1 drove the tank from a function generator through a resistor. A radio stage drives it from a transistor instead, and a transistor is a different kind of source. Its collector behaves like a current source: the current depends on the base signal and hardly at all on the collector voltage. A current source has a very high, but not infinite, output resistance $r_o$, and that output resistance also loads the tank. So the tank has a new resistor that the designer does not choose and that changes with bias.

### The model

Experiment 2 uses the circuit the handout calls a cascode: one transistor as an emitter follower (common collector) driving a second transistor as a common-base stage. The first transistor gives the circuit a high input resistance, and the second one's collector is the tank's current source. The handout notes that a cascode connection is valuable at high frequencies because it prevents the collector-base capacitance from being multiplied by the stage gain (the Miller effect, which a later chapter studies). The common-base transistor's base is held at AC ground by a $0.1\ \mu\mathrm{F}$ capacitor, whose reactance at 455 kHz is $1/(2\pi \cdot 455\times 10^3 \cdot 0.1\times 10^{-6}) = 3.5\ \Omega$ (Question 2.1). For the analysis it is enough to keep only the second transistor and the transformer: a current source $I$ with output resistance $r_o$, a tank $L$, $C$, and the secondary load reflected into the primary.

Everything that drains the tank appears in parallel across it, so the conductance $G$ of Section 2.8 is now

$$
G = \frac{1}{r_o \parallel R_{PARA} \parallel R_{L,\text{pri}}}, \qquad R_{eff} = r_o \parallel R_{PARA} \parallel R_{L,\text{pri}} .
$$

Here $R_{PARA}$ is the parasitic resistance of the transformer that you estimated in Experiment 1 and $R_{L,\text{pri}} = a^2R_L$. The two formulas of Section 2.8 still hold without change:

$$
f_0 = \frac{1}{2\pi\sqrt{LC}}\quad\text{(independent of all resistances)}, \qquad BW = \frac{1}{2\pi R_{eff}C}, \qquad Q = \frac{f_0}{BW}.
$$

The lab's instruction for computing the table follows directly. Measure the bandwidth with the secondary open ($R_L = \infty$). That gives $R_0 = r_o \parallel R_{PARA} = 1/(2\pi\,BW_{open}\,C)$. Then for every other load, $R_{eff} = R_0 \parallel (a^2R_L)$ and $BW = 1/(2\pi R_{eff}C)$. The first row of the table agrees with the measurement by construction.

There is one more column: the voltage gain. At resonance the voltage across the tank is $V = I R_{eff}$, so the gain from the input to the tank is proportional to $R_{eff}$. Loading the secondary reduces $R_{eff}$, and so reduces the gain in the same ratio as it widens the bandwidth:

$$
\frac{A_v(R_L)}{A_v(\text{open})} = \frac{R_{eff}}{R_0} = \frac{BW_{open}}{BW(R_L)} .
$$

This is the answer to Question 2.6: gain falls as the load resistance falls because the load shunts the current source's output, and $V = IR_{eff}$. It is also a trade-off that every tuned amplifier faces: **gain times bandwidth is constant** for a given current source and capacitor, so you cannot widen the passband without giving up gain. The tank with $C$ fixed enforces it, since $R_{eff}\cdot BW = 1/(2\pi C)$.

> **Worked example 2.7: loading the tuned stage (with an invented open-circuit bandwidth)**
>
> Suppose Experiment 2 gives $BW_{open} = 6.0$ kHz with $C = 190$ pF. Then
>
> $\displaystyle R_0 = \frac{1}{2\pi \cdot 6000 \cdot 190\times 10^{-12}} = 139.6\ \mathrm{k\Omega}.$
>
> Loading the secondary with $R_L = 10\ \mathrm{k\Omega}$ puts $R_{L,\text{pri}} = 160\ \mathrm{k\Omega}$ in parallel, so $R_{eff} = 139.6\parallel 160 = 74.56\ \mathrm{k\Omega}$, $BW = 11.24$ kHz and the gain falls by $20\log_{10}(74.56/139.6) = -5.45$ dB. With $R_L = 4.7\ \mathrm{k\Omega}$ the numbers are $R_{eff} = 48.87\ \mathrm{k\Omega}$, $BW = 17.14$ kHz and $-9.12$ dB. With $R_L = 1\ \mathrm{k\Omega}$, $R_{eff} = 14.35\ \mathrm{k\Omega}$, $BW = 58.35$ kHz and $-19.76$ dB.
>
> **Design question:** which resistor gives a 10 kHz bandwidth, the value needed for AM (Question 2.3)? We need $R_{eff} = 1/(2\pi \cdot 10^4 \cdot 190\times 10^{-12}) = 83.77\ \mathrm{k\Omega}$, so the load must supply $1/R_{L,\text{pri}} = 1/83.77\ \mathrm{k\Omega} - 1/139.6\ \mathrm{k\Omega}$, giving $R_{L,\text{pri}} = 209.4\ \mathrm{k\Omega}$ and $R_L = 209.4/16 = 13.1\ \mathrm{k\Omega}$. The nearest standard value, $12\ \mathrm{k\Omega}$ or $15\ \mathrm{k\Omega}$, would do.
>
> Had the open-circuit bandwidth already been 10 kHz or more, no load could narrow it: a shunt resistor can only widen a tank. Since $BW = 1/(2\pi R_{eff}C)$, narrowing needs a *larger* $C$ (with $L$ reduced in proportion to keep $f_0$) or a larger $R_{eff}$, that is, less loss in the transistor's output resistance and in the coil.

The handout also asks what would happen if you tuned the circuit by changing $C$ instead of $L$ (Question 2.5). The resonance formula shows that either works for setting $f_0$, but $C$ also appears in the bandwidth, $BW = 1/(2\pi R_{eff}C)$, so changing $C$ changes the bandwidth too, while changing $L$ leaves it alone. That is why the IF transformer is tuned by a slug (changes $L$) and the bandwidth is set by resistors.

Finally, note that in Experiment 2 the laboratory drives the transformer primary from its centre tap rather than across the whole winding. A tapped connection changes the impedance level that the collector sees (the tap acts as an autotransformer), and we do not model it. The handout's simplified analysis treats the collector as driving the whole tank, and that is the model used here.

The tank explorer of Section 2.8 covers this case too: enter the open-circuit value of $R_0$ in its source-resistance control and vary the load.

## 2.10 AM and the diode detector

### The problem

A radio station cannot transmit a 3 kHz audio tone directly: a 3 kHz wave does not radiate from a small antenna and would collide with every other station. Instead the station transmits a high-frequency **carrier** and varies its amplitude in step with the audio, which is **amplitude modulation**, or AM. The receiver has to do the reverse and recover the audio from the variations in the carrier's amplitude. This is **detection** or **demodulation**. The course's solution uses one diode, one resistor and one capacitor.

### What an AM signal contains

The handout writes an amplitude-modulated signal as

$$
v(t) = A_c\cos\omega_c t + \frac{KA_m}{2}\left[\cos(\omega_c - \omega_m)t + \cos(\omega_c + \omega_m)t\right],
$$

where $A_c$ is the carrier amplitude, $\omega_c = 2\pi f_c$ the carrier's angular frequency ($f_c = 455$ kHz in the lab), $\omega_m = 2\pi f_m$ the angular frequency of the audio, with $f_m$ between 50 Hz and 5 kHz, $A_m$ the audio amplitude, and $K$ a scale factor. (In this section and the next, $f_c$ and $\omega_c$ mean the *carrier*, not the corner frequency of Sections 2.3 to 2.5; a filter corner here is always called "the corner".) Use the product-to-sum identity $\cos\alpha\cos\beta = \tfrac12[\cos(\alpha - \beta) + \cos(\alpha + \beta)]$ in reverse to combine the two sideband terms:

$$
\frac{KA_m}{2}\left[\cos(\omega_c - \omega_m)t + \cos(\omega_c + \omega_m)t\right] = KA_m\cos\omega_m t\,\cos\omega_c t .
$$

So

$$
v(t) = A_c\left[1 + m\cos\omega_m t\right]\cos\omega_c t, \qquad m = \frac{KA_m}{A_c} .
$$

The number $m$ is the **modulation depth**, quoted as a percentage ("50% modulation" is $m = 0.5$, "100%" is $m = 1$). The carrier's *envelope*, the curve touching the tops of the carrier cycles, is $A_c(1 + m\cos\omega_m t)$, which is a copy of the audio riding on a constant. As the handout observes, the signal contains three frequencies: the carrier and two **sidebands** at $f_c \pm f_m$. With no audio, only the carrier remains. The audio information lives entirely in the sidebands, and a receiver that is to pass an audio tone of frequency $f_m$ must therefore pass frequencies out to $f_c \pm f_m$. For 5 kHz audio, that is 450 kHz to 460 kHz, or 10 kHz of bandwidth, which is the AM allocation in the United States that the handout cites (9 kHz in many other countries, with audio limited to 4.5 kHz).

<!-- visual:f2-5 -->

### The diode as a half-wave rectifier, and the filter that follows

Figure f2-5 shows the waveform. The envelope appears twice, once above the axis and once mirrored below, and the handout points out that we can dispense with one of them, which is what a diode does. A diode that conducts only when the carrier is positive passes the upper half of each cycle. What is left is a train of positive pulses whose heights follow the envelope. To turn the pulses into the envelope we must remove the 455 kHz ripple and keep the audio, and the handout points out that this is simply a **low-pass filter**. The detector of the handout is a diode followed by a load resistor $R_L$ with a capacitor $C_F$ in parallel. The capacitor charges to nearly the peak of each pulse through the diode and discharges slowly through $R_L$ between peaks. The $R_LC_F$ pair then acts like the RC low-pass filter of Section 2.3, with a corner chosen to lie between the audio and the carrier. (It is not exactly that filter: the diode makes the whole detector nonlinear, because the capacitor is charged only near the carrier peaks. The filter picture is the handout's working model, and the envelope condition below shows where it stops being enough.)

### The detector's input resistance

Before choosing $R_L$, recall that the detector replaces the load resistor on the IF transformer secondary. Section 2.9 showed that whatever sits on the secondary sets the bandwidth, so we need the resistance that the detector presents to the tank, $R_{eq}$. The handout finds it by a power balance. Assume $C_F$ charges to the carrier's peak voltage $V_p$. The DC power dissipated in the load is

$$
P_{DC} = \frac{V_p^2}{R_L} .
$$

The transformer delivers an AC carrier of amplitude $V_p$, whose rms value is $V_p/\sqrt{2}$, into the detector, modelled as a resistance $R_{eq}$:

$$
P_{AC} = \frac{(V_p/\sqrt{2})^2}{R_{eq}} = \frac{V_p^2}{2R_{eq}} .
$$

Energy conservation (an ideal diode dissipates nothing) requires $P_{AC} = P_{DC}$, so

$$
\boxed{R_{eq} = \frac{R_L}{2}} .
$$

The assumptions are an ideal diode, a capacitor large enough that the ripple is small, and a steady carrier; the handout ignores the ripple at this point. The factor of 2 has a simple origin. The load $R_L$ sits at the full peak voltage $V_p$ all the time, while a sine wave of peak $V_p$ delivers only half as much power to a given resistor as a steady voltage $V_p$ does. To absorb the same power from the sine wave, the equivalent AC load must therefore be half as large. (It is *not* because the diode conducts for half of each cycle: with a large $C_F$ the diode conducts only in short bursts near each peak.)

> **Worked example 2.8: designing the detector for a 10 kHz bandwidth**
>
> Use the tuned stage of Example 2.7 ($R_0 = 139.6\ \mathrm{k\Omega}$, $C = 190$ pF, $a = 4$, open-circuit bandwidth 6 kHz, an invented number). A detector load $R_L$ on the secondary looks like $R_{eq} = R_L/2$ and reflects to the primary as $a^2R_L/2 = 8R_L$. We want $R_{eff} = 83.77\ \mathrm{k\Omega}$ for a 10 kHz bandwidth, and we already know from Example 2.7 that this needs $R_{L,\text{pri}} = 209.4\ \mathrm{k\Omega}$. Therefore $8R_L = 209.4\ \mathrm{k\Omega}$ and
>
> $\displaystyle R_L = \frac{209.4}{8} = 26.2\ \mathrm{k\Omega}.$
>
> Choose the standard value $27\ \mathrm{k\Omega}$. Then $R_{L,\text{pri}} = 216\ \mathrm{k\Omega}$, $R_{eff} = 139.6\parallel 216 = 84.80\ \mathrm{k\Omega}$, $BW = 9.88$ kHz and $Q = 455/9.88 = 46.1$. That is what the handout asks for: roughly ±5 kHz of audio around the 455 kHz carrier.
>
> **Choosing the capacitor.** The handout does not compute $C_F$ because the source resistance of the secondary and diode is unknown. It recommends trial and error: start with 0.01 μF, modulate the carrier at 400 Hz and 50%, measure the audio output at 400 Hz, 1 kHz, 3 kHz and 5 kHz, and increase $C_F$ if the 5 kHz output is less than 3 dB down. A first guess is easy to make: if the filter's resistance is about $R_L = 27\ \mathrm{k\Omega}$ and the corner is to be 5 kHz, then $C_F = 1/(2\pi \cdot 27\,000 \cdot 5000) = 1.18$ nF. Starting instead from 0.01 μF puts the corner at $1/(2\pi \cdot 27\,000 \cdot 10^{-8}) = 589$ Hz, and the 5 kHz audio would be down $10\log_{10}(1 + (5000/589)^2) = 18.6$ dB. That is far too much loss. The handout's advice for the case where the response droops at 5 kHz is right: reduce $C_F$, or widen the tank by choosing a smaller $R_L$. At the top of the band the ripple attenuation is excellent: with the corner at 5 kHz the carrier at 455 kHz is attenuated by $20\log_{10}\sqrt{1 + 91^2} = 39.2$ dB.

There is a trade-off hiding here, and it is the reason the lab has you adjust both $R_L$ and $C_F$. A large $C_F$ removes the carrier ripple but also removes the highest audio. A small $C_F$ keeps the audio but lets ripple through. And both the tank bandwidth ($R_L$) and the audio low-pass ($C_F$) attenuate the top of the audio band, so they share the blame for the 5 kHz response.

### Why the capacitor must keep up with the envelope

**Beyond the course.** The handout treats $C_F$ as a filter and tunes it by experiment. There is also a direct condition that says how large $R_LC_F$ can be before the detector fails. The capacitor discharges through $R_L$ with $dv/dt = -v/(R_LC_F)$. The detector follows the envelope only if the capacitor voltage can fall at least as fast as the envelope falls. With the envelope $E(t) = A_c(1 + m\cos\omega_m t)$, the envelope falls at rate $-E'(t) = A_cm\omega_m\sin\omega_m t$. The capacitor, sitting on the envelope, falls at rate $E/(R_LC_F)$. So we need, at every instant,

$$
\frac{1 + m\cos\theta}{R_LC_F} \geq m\omega_m\sin\theta \qquad (\theta = \omega_mt,\ \text{for }\sin\theta > 0).
$$

The hardest point is where $g(\theta) = (1 + m\cos\theta)/\sin\theta$ is smallest on $0 < \theta < \pi$. By the quotient rule,

$$
g'(\theta) = \frac{-m\sin^2\theta - (1 + m\cos\theta)\cos\theta}{\sin^2\theta} = -\frac{m + \cos\theta}{\sin^2\theta},
$$

using $\sin^2\theta + \cos^2\theta = 1$. This is zero at $\cos\theta = -m$, negative before that point and positive after it, so it is a minimum. There $\sin\theta = \sqrt{1 - m^2}$ and $g = (1 - m^2)/\sqrt{1 - m^2} = \sqrt{1 - m^2}$. The condition is therefore

$$
R_LC_F \leq \frac{\sqrt{1 - m^2}}{m\,\omega_m}.
$$

For $m = 0.8$ and $f_m = 5$ kHz this is $0.6/(0.8 \cdot 2\pi \cdot 5000) = 23.9\ \mu\text{s}$, which with $R_L = 27\ \mathrm{k\Omega}$ means $C_F \le 0.88$ nF. So the first-guess 1.18 nF capacitor would clip the downward slopes of a 5 kHz tone at 80% modulation (a distortion called *diagonal clipping*) even though it gives exactly $-3$ dB in the small-signal sense. At the lab's 50% test level the limit is $\sqrt{0.75}/(0.5 \cdot 2\pi \cdot 5000) = 55.1\ \mu\text{s}$, or $C_F \le 2.04$ nF, so there the guess is fine. The explorer below lets you see it.

<!-- visual:i2-3 -->

### Overdriving and weak signals

Two practical warnings from the handout belong here. First, a high-$Q$ tank returns a sine wave, its natural response, for almost any input. If an amplifier stage before the detector is driven hard enough to clip, the carrier is flattened and the modulation, the audio, is removed with it. If you see no audio at the detector output, first check that the carrier is modulated, then turn the carrier amplitude *down*. Second, for a weak signal the diode never turns on. The handout asks what the detector outputs when the RF level is below 500 mV (Question 3.1). A silicon diode needs roughly half a volt across it before it conducts appreciably (Chapter 3 derives this from the diode equation), so for signals well below that the output is expected to be tiny and the detector is not a faithful envelope follower.

Finally, the DC level at the detector output is proportional to the carrier's peak amplitude, because the capacitor charges to that peak. The handout observes that it rises with the received signal strength and asks whether it could be used to set the IF amplifier's gain automatically (Question 5.5). It can: that is automatic gain control, and the idea is simply to feed this DC voltage back to change the transistors' collector current.

## 2.11 Series resonance, antennas and the two-circuit receiver

### The problem

To broadcast a carrier, the lab drives current into an antenna. A physically resonant antenna, a quarter or half of a wavelength long, would look like a pure resistance and be easy to drive, but at 455 kHz a wavelength is $c/f = 2.998\times 10^8/(455\times 10^3) = 659$ m, and a quarter-wave antenna would be about 165 m (540 ft). The handout gives a rougher figure of "almost 200 feet", but either number shows that a quarter-wave antenna is not practical on a laboratory bench. The lab therefore uses a small loop, much shorter than one tenth of a wavelength. A small loop is an inductor, and an inductor alone passes little current at 455 kHz. The cure is to cancel its reactance with a series capacitor, which creates a **series resonant circuit**.

### Derivation

For a series $R$, $L$, $C$ driven by a voltage $V$, the impedances add:

$$
I = \frac{V}{R + j\left(\omega L - \dfrac{1}{\omega C}\right)} .
$$

This is the same form as the parallel case with $Z \leftrightarrow Y$, $R \leftrightarrow G$, $L \leftrightarrow C$ (the handout says the analysis is identical with impedance replacing admittance). So you can copy every result by substitution. Resonance occurs when the reactances cancel, $\omega_0L = 1/(\omega_0C)$, so

$$
\omega_0 = \frac{1}{\sqrt{LC}}, \qquad f_0 = \frac{1}{2\pi\sqrt{LC}} ,
$$

and the current peaks at $I = V/R$. The half-power points satisfy $|\omega L - 1/\omega C| = R$, which leads to $\omega^2 \mp (R/L)\omega - \omega_0^2 = 0$ and

$$
\omega_H - \omega_L = \frac{R}{L}, \qquad BW = \frac{R}{2\pi L}, \qquad Q = \frac{f_0}{BW} = \frac{\omega_0L}{R} = \frac{1}{R}\sqrt{\frac{L}{C}} .
$$

The contrast with parallel resonance is important, and the handout states it explicitly. For a parallel circuit $Q = R\sqrt{C/L}$, so high $Q$ needs a large $C$ and a small $L$. For a series circuit $Q = (1/R)\sqrt{L/C}$, so high $Q$ needs a large $L$ and a small $C$. The reason is that in a series circuit the same current passes through every element, so a big inductor stores more energy for the same loss resistance, while in a parallel circuit the same voltage appears across every element, so a big capacitor stores more.

> **Worked example 2.9: series-tuning a loop antenna (with an invented inductance)**
>
> The handout has you read the loop's inductance from a mark on its frame. We do not have that mark, so suppose it says $L = 25\ \mu\mathrm{H}$. Tuning to the 540 kHz test frequency (not 455 kHz, so that an ordinary radio can hear it) requires
>
> $\displaystyle C = \frac{1}{(2\pi \cdot 540\times 10^3)^2 \cdot 25\times 10^{-6}} = 3.47\ \text{nF}.$
>
> That is far more than the 12-100 pF trimmer supplies, so you make up most of it from fixed capacitors in parallel and use the trimmer for the last few per cent. The total series resistance is the generator's 50 Ω plus the 10 Ω sensing resistor, 60 Ω (we ignore the wire resistance of the loop). Then $Q = \omega_0L/R = 2\pi \cdot 540\times 10^3 \cdot 25\times 10^{-6}/60 = 1.41$ and $BW = R/(2\pi L) = 382$ kHz. With the 10 Ω resistor shorted out, $R = 50\ \Omega$, $Q = 1.70$ and $BW = 318$ kHz. Shorting it increases the current, as the handout says, and reduces the bandwidth.
>
> The $Q$ is low and the bandwidth huge compared with the $\pm 5$ kHz the audio needs. That is fine for a transmitter: it passes both sidebands without trimming them. Were $Q$ above $540/10 = 54$, the circuit's bandwidth would be below 10 kHz and it would start to cut the audio's upper sidebands (Question 4.5).

A second practical detail: to find the tuning, the handout places a 10 Ω resistor in series and observes its voltage. The resistor voltage is $I \times 10\ \Omega$, so the peak of that voltage is the peak of the current. The oscilloscope's ground clip is permanently tied to earth, so reversing the scope leads (Question 4.6) would put the clip on the wrong end of the resistor and short that resistor out: you would read nothing, and the current path would no longer be the one you meant to measure.

### The receiving antenna

In Experiment 5 the receiving antenna is a **loopstick**: a coil on a ferrite rod, with a capacitor in parallel that resonates with it. The handout gives its primary inductance as about $723\ \mu\mathrm{H}$ and its turns ratio as 40:1 (primary to secondary). To resonate it at 455 kHz the capacitance must be

$$
C = \frac{1}{(2\pi \cdot 455\times 10^3)^2\cdot 723\times 10^{-6}} = 169\ \text{pF},
$$

again made up from a fixed capacitor and the trimmer. The 40:1 ratio is there for the reason Section 2.7 gives. The transistor's input resistance is low, and connected directly across the tank it would ruin $Q$. Through a 40:1 transformer its resistance is multiplied by $a^2 = 1600$ when seen from the primary. To see the effect, suppose (an invented value) that the transistor input resistance is $1\ \mathrm{k\Omega}$ and that the coil alone, with its own losses, has $Q = 150$. Then the coil's loss is equivalent to a parallel resistance $Q\omega_0L = 150 \cdot 2\pi \cdot 455\times 10^3 \cdot 723\times 10^{-6} = 310\ \mathrm{k\Omega}$. Connected through the transformer, the load is $1.6\ \mathrm{M\Omega}$, and the loaded circuit has $R = 310\parallel 1600 = 260\ \mathrm{k\Omega}$ and $Q = R\sqrt{C/L} = 126$. Connected directly, the $1\ \mathrm{k\Omega}$ would give $Q = 0.48$, and the tank would select nothing. The handout describes the same idea: the step-down transformer lets the high-impedance tank drive a low-impedance input without being loaded.

The loopstick also has a direction. Its nulls are off the ends of the rod and it is most sensitive perpendicular to the rod's length. The transmitting loop has a corresponding pattern, stronger perpendicular to the edge of the loop than perpendicular to its plane, according to the handout.

### Two tuned circuits in cascade

The receiver now has two resonances: the loopstick and the IF transformer. If both are tuned to 455 kHz, and they are isolated from each other (here by the transistor stage between them, so that neither tank loads the other), the overall response is the product of the two, and the overall bandwidth is narrower than either. Let $u = 2Q\delta/f_0$ be the normalised offset from the centre (so that $|H| = 1/\sqrt{1 + u^2}$ for one tuned circuit near resonance, Section 2.8). Two identical circuits give $|H_{tot}| = 1/(1 + u^2)$. It falls to $1/\sqrt{2}$ when $1 + u^2 = \sqrt{2}$, that is $u = \sqrt{\sqrt{2} - 1} = 0.6436$. The single circuit reached $1/\sqrt{2}$ at $u = 1$. So the combined bandwidth is $0.6436$ times the single-circuit bandwidth (Question 5.1). For $n$ identical stages the factor is $\sqrt{2^{1/n} - 1}$, which is 0.510 for three.

The skirts also get steeper. Far from resonance a single tuned circuit's gain falls as $1/u$, and two circuits give $1/u^2$: 20 dB per decade more. This is the answer to Question 5.2, and it is the reason superheterodyne radios use several tuned circuits in cascade.

The price is on the audio. If each circuit has a bandwidth of 10 kHz, then a 5 kHz audio tone (a sideband 5 kHz from the carrier) is 3 dB down in each, and 6 dB down overall, against 3 dB for a single circuit. The handout has you measure the audio at 400 Hz, 1 kHz, 3 kHz and 5 kHz in both Experiment 3 and Experiment 5 and compare, for this reason. The handout adds that the loopstick's $Q$ is not as high as the transformer's, so the two curves are not the same shape, and a real calculation is the product of two different curves.

<!-- visual:f2-6 -->

## 2.12 Winding your own inductor

### The problem

In all of the experiments above, $L$ was something that came in a can. Where does a value like $644\ \mu\mathrm{H}$ come from, and what else comes with it? Laboratory No. 3 has you wind a coil and find out.

### The model

For a long, thin-walled solenoid of $N$ closely wound turns, radius $r$ and length $l$, with $l \gg r$ and the winding thickness small, the inductance is approximately (we write the radius as a lower-case $r$ so that it is not confused with a resistance)

$$
L \approx \frac{\mu_0N^2\pi r^2}{l}, \qquad \mu_0 = 4\pi\times 10^{-7}\ \text{H/m}.
$$

It grows as the square of the number of turns (each turn both carries current and links the flux of all the others) and as the cross-sectional area, and falls with length. The handout calls this an order-of-magnitude estimate that is less accurate for a thick winding or a short, fat one. The handout cites Haus and Melcher, *Electromagnetic Fields and Energy*, for the result.

The wire also has resistance. The series resistance of a winding of total wire length $l_w$ and wire cross-section $a_w$ is

$$
R_p = \frac{l_w}{\sigma_{Cu}\,a_w}, \qquad \sigma_{Cu} = 5.9\times 10^{7}\ (\Omega\cdot\text{m})^{-1}.
$$

The turns also have a tiny capacitance between neighbours, $C_p$. The electrical model of the coil is then $R_p$ in series with $L$, with $C_p$ across the pair, and the impedance ignoring $C_p$ is $Z(j\omega) = R_p + j\omega L$. At very low frequency $R_p$ limits the current, and at high frequency $\omega L$ does. The handout points out that if $C_p$ is large enough, driving the coil through a large series resistor reveals a resonance of the coil with its own capacitance, the **self-resonance** present in all coils and capacitors. For a practical inductor this frequency is much higher than the operating frequency, so $C_p$ can be ignored until it cannot.

> **Worked example 2.10: the handout's coil**
>
> The handout has you wind $N = 100$ turns of number 30 magnet wire in a single layer on a pencil. It gives the wire diameter as $2.54\times 10^{-4}$ m. The pencil's radius is not given, so suppose $r = 3.5$ mm.
>
> Closely packed, the winding length is $l = N \cdot 2.54\times 10^{-4} = 25.4$ mm, so $l/r = 7.3$: the long-solenoid formula is acceptable but not excellent.
>
> $\displaystyle L \approx \frac{4\pi\times 10^{-7}\cdot 100^2\cdot \pi\cdot (3.5\times 10^{-3})^2}{0.0254} = 19.0\ \mu\text{H}.$
>
> Each turn is a circle of circumference $2\pi r = 21.99$ mm, so the wire length is $l_w = 100 \cdot 21.99\ \text{mm} = 2.199$ m. The wire cross-section is $a_w = \pi(1.27\times 10^{-4})^2 = 5.07\times 10^{-8}\ \text{m}^2$. Then
>
> $\displaystyle R_p = \frac{2.199}{5.9\times 10^7 \cdot 5.07\times 10^{-8}} = 0.736\ \Omega .$
>
> The handout's wire table lists 412 Ω per kilometre for this gauge (at 75 °C), which gives $0.412 \cdot 2.199 = 0.906\ \Omega$. The figure is larger because the table's temperature is higher and copper's resistance rises with temperature, at about 0.4% per kelvin (beyond the course), which accounts for most of the difference.
>
> At 455 kHz the coil's reactance is $\omega L = 2\pi \cdot 455\times 10^3 \cdot 19.0\times 10^{-6} = 54.4\ \Omega$, so a series-$Q$ of $54.4/0.736 = 74$. This is an upper bound, because the wire resistance at 455 kHz is higher than the DC value: the current crowds toward the surface of the wire (the skin effect, not treated in the course).
>
> Self-resonance depends on $C_p$, which we cannot compute from the handout. Suppose it is 10 pF. Then $f_{sr} = 1/(2\pi\sqrt{19.0\times 10^{-6}\cdot 10\times 10^{-12}}) = 11.5$ MHz, far above 455 kHz, so ignoring $C_p$ at 455 kHz is justified here.

The handout then drives the coil through a 10 kΩ resistor from a square wave with a 0.1 μF capacitor in the circuit and asks whether the waveform makes sense (Question 5.1 of that lab). The understanding needed is the one in Section 2.8: a lightly damped resonance answers a step with ringing, and the quantities to compare are the coil's inductance, the capacitors and the resistor. We leave the identification of the ringing frequency to your own measurements.

## 2.13 Exercises

1. **(Computation)** A low-pass filter has $R = 2.2\ \mathrm{k\Omega}$ and $C = 33\ \mathrm{nF}$. Find $f_c$, then the gain (as a ratio and in dB) and the phase at $f_c/3$ and at $3f_c$.
2. **(Computation)** A coupling capacitor $C = 1\ \mu\mathrm{F}$ feeds an input resistance $R = 10\ \mathrm{k\Omega}$. Find the corner frequency, the gain in dB and the phase at 10 Hz, and the lowest frequency that is passed with a loss of no more than 1 dB.
3. **(Concept)** (a) At what frequency, as a multiple of $f_c$, is a first-order low-pass filter exactly 20 dB down? How does this compare with what the asymptote says? (b) By how many dB does the true gain fall between $2f_c$ and $4f_c$, and why is it not 6.02 dB?
4. **(Proof)** For the RC low-pass and high-pass filters with the same $R$ and $C$, prove that $A_{LP} + A_{HP} = 1$ at every frequency, that $|A_{LP}|^2 + |A_{HP}|^2 = 1$, and that the two outputs are exactly $90^\circ$ apart in phase.
5. **(Application)** A $\pm 1$ V square wave at 2 kHz is to be turned into a triangle wave by an RC low-pass filter whose corner is $f_c = 200$ Hz. With $C = 10\ \mathrm{nF}$, find $R$. Estimate the peak-to-peak triangle amplitude with the ramp formula, then with the exact expression $2A\tanh(T/4RC)$, and compare.
6. **(Application)** (Adapted from the High-Frequency Cutoff handout.) A source with output resistance $4.7\ \mathrm{k\Omega}$ drives 50 ft of cable with 34 pF per foot into an input of $47\ \mathrm{k\Omega}$ in parallel with 40 pF. Find the exact $-3$ dB frequency, the flat (low-frequency) gain in dB, the gain at 20 kHz relative to the flat gain, and the error of the approximation that ignores $R_S/R_{IN}$.
7. **(Derivation)** (Adapted from the same handout.) A 10:1 probe has $R_S = 9\ \mathrm{M\Omega}$ and feeds a scope input of $1\ \mathrm{M\Omega}$ in parallel with 15 pF. (a) Find the uncompensated $-3$ dB frequency. (b) Find the compensating capacitor $C_1$. (c) By how many dB does the high-frequency gain differ from the low-frequency gain if $C_1 = 1$ pF, and if $C_1 = 3$ pF?
8. **(Concept)** An 8 Ω speaker is connected to the secondary of a transformer whose turns ratio is $a = N_P : N_S = 5 : 1$. (a) What resistance does the primary see? (b) With 10 V rms on the primary, find the secondary voltage, the power in the speaker and the primary current, and confirm that the power balance holds. (c) What does a 100 pF capacitor on the secondary look like on the primary?
9. **(Computation)** A parallel tuned circuit has $L = 100\ \mu\mathrm{H}$, is resonant at 1 MHz, and has a total parallel resistance of $20\ \mathrm{k\Omega}$. Find $C$, $Q$, the bandwidth, the exact half-power frequencies and the current circulating in the inductor at resonance if the source current is 1 mA.
10. **(Proof)** Derive, without approximation, the half-power frequencies of a parallel tuned circuit and show that $\omega_H - \omega_L = 1/RC$ and $\omega_H\omega_L = \omega_0^2$. For $Q = 2$ and $f_0 = 1$ kHz find $f_L$ and $f_H$ exactly and compare them with $f_0 \pm BW/2$.
11. **(Computation)** (Adapted from Laboratory No. 1, Experiment 1.) With $C = 190$ pF, $f_0 = 455$ kHz and $a = 4$, find $R_{L,\text{pri}}$, $R_{eff}$, the bandwidth, $Q$, $f_H$ and $f_L$ for $R_{SERIES} = 22\ \mathrm{k\Omega}$ and $R_L = 3.3\ \mathrm{k\Omega}$.
12. **(Application)** (Adapted from Laboratory No. 1, Experiment 2.) A transistor-driven tuned stage with $C = 190$ pF has an open-circuit bandwidth of 4 kHz. What load resistor $R_L$ on the secondary ($a = 4$) widens it to 12 kHz? What happens to the gain?
13. **(Application)** (Adapted from Laboratory No. 1, Experiment 3.) The stage of Exercise 12 (open-circuit bandwidth 4 kHz) is followed by a diode detector with $R_L = 22\ \mathrm{k\Omega}$. Find the detector's equivalent input resistance, the resulting bandwidth and $Q$. Then find the filter capacitor that puts the audio corner at 5 kHz if the filter's resistance is $R_L$, the attenuation it gives the 455 kHz carrier, and whether that capacitor keeps up with an 80% modulated 5 kHz tone.
14. **(Derivation)** Starting from $v(t) = A_c[1 + m\cos\omega_m t]\cos\omega_c t$, find the amplitudes of the three spectral lines and the fraction of the total average power carried by the sidebands. Evaluate it for $m = 0.8$ and $m = 1$.
15. **(Computation)** (Adapted from Laboratory No. 1, Experiment 4.) A small transmitting loop has $L = 30\ \mu\mathrm{H}$ and a total series resistance of $55\ \Omega$. Find the capacitance for resonance at 540 kHz, the $Q$ and the bandwidth. What series resistance would give a bandwidth of only 10 kHz?
16. **(Concept)** (Adapted from Laboratory No. 1, Question 5.1.) A receiver has two identical tuned circuits in cascade. (a) Show that the overall $-3$ dB bandwidth is $0.6436$ times that of one circuit. (b) If each circuit has a 10 kHz bandwidth, how much is a 5 kHz audio sideband attenuated overall? (c) How wide must each single circuit be for the pair to have a 10 kHz bandwidth?
17. **(Application)** (Adapted from Laboratory No. 3, Experiment 5.) A coil has $N = 50$ closely wound turns of number 28 wire (diameter 0.321 mm) on a 6 mm radius form. Estimate $L$ and $R_p$, the series $Q$ at 455 kHz, and the self-resonant frequency for $C_p = 5$ pF. Is the long-solenoid formula reliable here?
18. **(Concept)** (Adapted from Laboratory No. 1, Experiment 1, step 3.) A meter with $1\ \mathrm{M\Omega}$ in parallel with 100 pF is connected across the secondary of the 455 kHz transformer ($C = 190$ pF, $a = 4$). For the case $R_{SERIES} = 1\ \mathrm{M\Omega}$ with the secondary otherwise open, compare the effect of the meter's resistance with the effect of its capacitance, measured in units of the circuit's bandwidth.

### Solutions

> **Solution 2.1**
>
> $f_c = 1/(2\pi \cdot 2200 \cdot 33\times 10^{-9}) = 1/(4.5615\times 10^{-4}) = 2192.2$ Hz.
>
> At $f_c/3 = 730.7$ Hz, $x = 1/3$: $|A_v| = 1/\sqrt{1 + 1/9} = 0.9487$, which is $20\log_{10}0.9487 = -0.458$ dB, and the phase is $-\arctan(1/3) = -18.43^\circ$.
>
> At $3f_c = 6576.7$ Hz, $x = 3$: $|A_v| = 1/\sqrt{10} = 0.3162$, which is exactly $-10.00$ dB (since $10\log_{10}10 = 10$), and the phase is $-\arctan 3 = -71.57^\circ$.

> **Solution 2.2**
>
> $f_c = 1/(2\pi \cdot 10^4 \cdot 10^{-6}) = 15.915$ Hz. At 10 Hz, $x = 10/15.915 = 0.6283$, so $|A_v| = x/\sqrt{1 + x^2} = 0.6283/1.1809 = 0.5320$, which is $-5.48$ dB, and the phase is $90^\circ - \arctan 0.6283 = 90^\circ - 32.14^\circ = +57.86^\circ$.
>
> For a 1 dB loss, $|A_v| = 10^{-1/20} = 0.8913$. Then $x^2/(1 + x^2) = 0.7943$, so $x^2 = 0.7943/0.2057 = 3.862$ and $x = 1.965$. The frequency is $1.965 \cdot 15.915 = 31.28$ Hz.

> **Solution 2.3**
>
> (a) $|A_v| = 0.1$ requires $1 + x^2 = 100$, so $x = \sqrt{99} = 9.950$. The true $-20$ dB point is at $9.95f_c$, half a per cent below the $10f_c$ that the asymptote gives. They differ because the true curve is $10\log_{10}(1 + x^2)$ below 0 dB, not $20\log_{10} x$; the difference at $x = 10$ is $0.043$ dB.
>
> (b) At $2f_c$ the gain is $-10\log_{10}5 = -6.990$ dB. At $4f_c$ it is $-10\log_{10}17 = -12.304$ dB. The fall is $5.31$ dB, less than $6.02$ dB because at $2f_c$ the curve has not yet settled onto its asymptote, so the curve is still falling less steeply than 6.02 dB per octave. Far above the corner the fall per octave approaches $6.02$ dB.

> **Solution 2.4**
>
> With $x = f/f_c$: $A_{LP} = 1/(1 + jx)$ and $A_{HP} = jx/(1 + jx)$.
>
> Sum: $(1 + jx)/(1 + jx) = 1$.
>
> Magnitudes squared: $|A_{LP}|^2 = 1/(1 + x^2)$ and $|A_{HP}|^2 = x^2/(1 + x^2)$, which add to $(1 + x^2)/(1 + x^2) = 1$.
>
> Ratio: $A_{HP}/A_{LP} = jx$. The phase of $jx$ is $+90^\circ$ for every $x > 0$, so the high-pass output leads the low-pass output by exactly $90^\circ$ at every frequency. Physically the two outputs are the capacitor voltage and the resistor voltage, which are $90^\circ$ apart in a series $RC$ circuit and add to the input.

> **Solution 2.5**
>
> $f_c = 200$ Hz means $RC = 1/(2\pi \cdot 200) = 7.958\times 10^{-4}$ s, so $R = 7.958\times 10^{-4}/10^{-8} = 79.6\ \mathrm{k\Omega}$. The fundamental is $2000/200 = 10f_c$, a decade above the corner, so the integrator rule is met.
>
> Period $T = 0.5$ ms. Ramp formula: $v_{pp} \approx AT/(2RC) = 1 \cdot 0.5\times 10^{-3}/(2 \cdot 7.958\times 10^{-4}) = 0.3142$ V.
>
> Exact: $T/(4RC) = 0.5\times 10^{-3}/(3.183\times 10^{-3}) = 0.1571$ and $\tanh 0.1571 = 0.1558$, so $v_{pp} = 2 \cdot 0.1558 = 0.3116$ V.
>
> The ramp formula overestimates by $0.3142/0.3116 - 1 = 0.8\%$. It assumes the charging current is $A/R$ throughout, but the true current is $(A - v_2)/R$. During a rising half-cycle $v_2$ climbs from $-0.156$ V to $+0.156$ V along an exponential, which rises fastest at the start and then slows, so $v_2$ spends more of the half-cycle above zero than below it. The average charging current is therefore slightly less than $A/R$, and the true rise slightly less than the ramp formula's.

> **Solution 2.6**
>
> $C = 50 \cdot 34 + 40 = 1740$ pF. $R_S \parallel R_{IN} = 4.7 \cdot 47/51.7 = 4.2727\ \mathrm{k\Omega}$. The exact corner is $1/(2\pi \cdot 4272.7 \cdot 1.74\times 10^{-9}) = 21.41$ kHz.
>
> Flat gain: $47/51.7 = 0.9091$, which is $-0.83$ dB.
>
> At 20 kHz relative to the flat gain: $x = 20/21.41 = 0.934$, and $1/\sqrt{1 + x^2} = 0.7307$, which is $-2.72$ dB. (Absolute gain: $-0.83 - 2.72 = -3.55$ dB.)
>
> The approximation that ignores $R_S/R_{IN}$ uses $R_S$ alone: $1/(2\pi \cdot 4700 \cdot 1.74\times 10^{-9}) = 19.46$ kHz, which is $9.1\%$ below the exact value. It is a conservative estimate, but not a precise one, because $R_S/R_{IN} = 0.1$ is not negligible.

> **Solution 2.7**
>
> (a) $R_S \parallel R_{IN} = 0.9\ \mathrm{M\Omega}$, so $f = 1/(2\pi \cdot 0.9\times 10^6 \cdot 15\times 10^{-12}) = 11.79$ kHz.
>
> (b) $C_1 = C\,R_{IN}/R_S = 15/9 = 1.667$ pF. Check: $C_1R_S = 1.667\times 10^{-12} \cdot 9\times 10^6 = 1.5\times 10^{-5}$ s and $CR_{IN} = 15\times 10^{-12}\cdot 10^6 = 1.5\times 10^{-5}$ s, which are equal.
>
> (c) The low-frequency gain is $1/10 = 0.1$. At high frequency the gain is $C_1/(C_1 + C)$. For $C_1 = 1$ pF it is $1/16 = 0.0625$, a change of $20\log_{10}(0.0625/0.1) = -4.08$ dB. For $C_1 = 3$ pF it is $3/18 = 0.1667$, a change of $20\log_{10}(0.1667/0.1) = +4.44$ dB. The first is under-compensated (edges too small), the second over-compensated (overshoot).

> **Solution 2.8**
>
> (a) $R_{pri} = a^2R_{sec} = 25 \cdot 8 = 200\ \Omega$.
>
> (b) $V_{sec} = V_{pri}/a = 10/5 = 2$ V. The speaker power is $V_{sec}^2/8 = 4/8 = 0.5$ W. The primary current is $V_{pri}/R_{pri} = 10/200 = 50$ mA, and the primary power is $10 \cdot 0.05 = 0.5$ W, equal to the secondary power, as it must be for a lossless transformer. (The secondary current is $2/8 = 250$ mA $= 5 \cdot 50$ mA.)
>
> (c) A secondary capacitor appears on the primary divided by $a^2$: $100/25 = 4$ pF.

> **Solution 2.9**
>
> $C = 1/((2\pi \cdot 10^6)^2 \cdot 10^{-4}) = 1/(3.9478\times 10^{13}\cdot 10^{-4}) = 253.3$ pF.
>
> $Q = R\sqrt{C/L} = 20\,000\sqrt{253.3\times 10^{-12}/10^{-4}} = 20\,000 \cdot 1.5915\times 10^{-3} = 31.83$. Check with $Q = R/(\omega_0L) = 20\,000/628.3 = 31.83$.
>
> $BW = f_0/Q = 31.42$ kHz, and also $1/(2\pi RC) = 1/(2\pi \cdot 20\,000 \cdot 253.3\times 10^{-12}) = 31.42$ kHz.
>
> Exact half-power points: $G/(2C) = 1/(2 \cdot 20\,000 \cdot 253.3\times 10^{-12}) = 9.870\times 10^4$ rad/s and $\omega_0 = 6.2832\times 10^6$ rad/s. So $\omega_{H,L} = \pm 9.870\times 10^4 + \sqrt{(9.870\times 10^4)^2 + (6.2832\times 10^6)^2}$, giving $f_H = 1015.83$ kHz and $f_L = 984.42$ kHz. Their difference is $31.42$ kHz. Their arithmetic mean is $1000.12$ kHz and their geometric mean is $1000.00$ kHz.
>
> Circulating current: $QI = 31.83 \cdot 1\ \text{mA} = 31.8$ mA in the inductor (and the same size, opposite direction, in the capacitor).

> **Solution 2.10**
>
> $|Y| = \sqrt 2\,G$ means $|B| = G$. For $B = +G$: $\omega C - 1/(\omega L) = G$. Multiply by $\omega/C$: $\omega^2 - (G/C)\omega - 1/(LC) = 0$, i.e. $\omega^2 - (G/C)\omega - \omega_0^2 = 0$. The positive root is $\omega_H = G/(2C) + \sqrt{(G/2C)^2 + \omega_0^2}$. For $B = -G$: $\omega^2 + (G/C)\omega - \omega_0^2 = 0$, with positive root $\omega_L = -G/(2C) + \sqrt{(G/2C)^2 + \omega_0^2}$. The negative roots are not physical frequencies.
>
> Difference: $\omega_H - \omega_L = 2 \cdot G/(2C) = G/C = 1/(RC)$. Product: with $s = \sqrt{(G/2C)^2 + \omega_0^2}$, $\omega_H\omega_L = (s + G/2C)(s - G/2C) = s^2 - (G/2C)^2 = \omega_0^2$. Hence $f_0$ is the geometric mean of $f_L$ and $f_H$.
>
> For $Q = 2$: $G/(2C) = \omega_0/(2Q) = 0.25\,\omega_0$ (from $Q = \omega_0RC = \omega_0C/G$). Then $s = \omega_0\sqrt{0.0625 + 1} = 1.03078\,\omega_0$, so $\omega_H = 1.28078\,\omega_0$ and $\omega_L = 0.78078\,\omega_0$. With $f_0 = 1000$ Hz: $f_H = 1280.8$ Hz and $f_L = 780.8$ Hz. The bandwidth is $500$ Hz $= f_0/Q$, exactly. The approximation $f_0 \pm BW/2$ gives 1250 Hz and 750 Hz, wrong by 30.8 Hz at each end: the approximation is poor at low $Q$ even though the bandwidth itself is exact.

> **Solution 2.11**
>
> $R_{L,\text{pri}} = 16 \cdot 3300 = 52\,800\ \Omega$. $R_{eff} = 22\,000 \cdot 52\,800/74\,800 = 15\,529\ \Omega$.
>
> $BW = 1/(2\pi \cdot 15\,529 \cdot 190\times 10^{-12}) = 53.94$ kHz. $Q = 455/53.94 = 8.44$.
>
> $G/(2C) = 1/(2 \cdot 15\,529 \cdot 190\times 10^{-12}) = 1.6947\times 10^5$ rad/s; $\omega_0 = 2.8588\times 10^6$ rad/s. Then $f_H = 482.77$ kHz and $f_L = 428.83$ kHz. Check: $f_H - f_L = 53.94$ kHz and $\sqrt{f_Hf_L} = 455.0$ kHz.

> **Solution 2.12**
>
> Open-circuit: $R_0 = 1/(2\pi \cdot 4000 \cdot 190\times 10^{-12}) = 209.4\ \mathrm{k\Omega}$. Required: $R_{eff} = 1/(2\pi \cdot 12\,000 \cdot 190\times 10^{-12}) = 69.80\ \mathrm{k\Omega}$.
>
> Load conductance needed: $1/R_{L,\text{pri}} = 1/69.80\ \mathrm{k\Omega} - 1/209.4\ \mathrm{k\Omega}$, so $R_{L,\text{pri}} = 104.7\ \mathrm{k\Omega}$ and $R_L = 104.7/16 = 6.54\ \mathrm{k\Omega}$.
>
> Gain: proportional to $R_{eff}$, so it changes by $20\log_{10}(69.80/209.4) = 20\log_{10}(1/3) = -9.54$ dB: tripling the bandwidth costs a factor of three in gain (gain times bandwidth is constant).

> **Solution 2.13**
>
> $R_{eq} = R_L/2 = 11\ \mathrm{k\Omega}$, which reflects to $a^2R_{eq} = 16 \cdot 11\,000 = 176\ \mathrm{k\Omega}$ in the primary. With $R_0 = 209.4\ \mathrm{k\Omega}$ (Exercise 12), the conductances add: $1/R_{eff} = 1/209.4 + 1/176 = 4.775 + 5.682 = 10.457\ \mu\text{S}$, so $R_{eff} = 95.63\ \mathrm{k\Omega}$ and $BW = 1/(2\pi \cdot 95.63\times 10^3 \cdot 190\times 10^{-12}) = 8.76$ kHz, $Q = 455/8.76 = 51.9$.
>
> Filter capacitor: $C_F = 1/(2\pi \cdot 22\,000 \cdot 5000) = 1.447$ nF. Carrier attenuation: $-20\log_{10}\sqrt{1 + 91^2} = -39.2$ dB.
>
> Envelope limit at $m = 0.8$, $f_m = 5$ kHz: $R_LC_F \le 23.87\ \mu\text{s}$, so $C_F \le 23.87/22\,000 = 1.085$ nF. The 1.447 nF guess is too large and would clip, so one should use about 1 nF or less. Note also that the tank bandwidth (8.76 kHz) is less than the 10 kHz the AM signal needs, so the 5 kHz tone will be attenuated by the tank by more than 3 dB as well.

> **Solution 2.14**
>
> Expand: $A_c\cos\omega_ct + mA_c\cos\omega_mt\cos\omega_ct$. Using $\cos\alpha\cos\beta = \frac12[\cos(\alpha - \beta) + \cos(\alpha + \beta)]$, the second term is $\frac{mA_c}{2}[\cos(\omega_c - \omega_m)t + \cos(\omega_c + \omega_m)t]$. The three lines have amplitudes $A_c$ (carrier) and $mA_c/2$ (each sideband).
>
> Average power of a sinusoid of amplitude $A$ in a resistor $R$ is $A^2/(2R)$. Carrier: $A_c^2/(2R)$. Each sideband: $(mA_c/2)^2/(2R) = m^2A_c^2/(8R)$, so the two together carry $m^2A_c^2/(4R)$. The ratio of sideband power to carrier power is $m^2/2$, and the fraction of total power in the sidebands is $(m^2/2)/(1 + m^2/2)$.
>
> For $m = 0.8$: $0.32/1.32 = 0.2424$, i.e. 24.2%. For $m = 1$: $0.5/1.5 = 1/3$. Since the audio lives only in the sidebands, at least two thirds of the transmitted power carries no information even at full modulation.

> **Solution 2.15**
>
> $C = 1/((2\pi \cdot 540\times 10^3)^2 \cdot 30\times 10^{-6}) = 1/(1.1513\times 10^{13}\cdot 3\times 10^{-5}) = 2.896$ nF.
>
> $Q = \omega_0L/R = 2\pi \cdot 540\times 10^3 \cdot 30\times 10^{-6}/55 = 101.79/55 = 1.851$. $BW = R/(2\pi L) = 55/(2\pi \cdot 30\times 10^{-6}) = 291.8$ kHz.
>
> For $BW = 10$ kHz: $R = 2\pi L \cdot BW = 2\pi \cdot 30\times 10^{-6} \cdot 10^4 = 1.885\ \Omega$. That is far less than the generator's output resistance, so you could not reach it with this source, and a transmitter of this kind is naturally wide-band.

> **Solution 2.16**
>
> (a) One circuit near resonance: $|H| = 1/\sqrt{1 + u^2}$ with $u = 2Q\delta/f_0$, which is $1/\sqrt 2$ at $u = 1$. Two identical circuits in cascade multiply their magnitudes, so $|H_{tot}| = \big(1/\sqrt{1 + u^2}\big)^2 = 1/(1 + u^2)$. Setting this equal to $1/\sqrt 2$ gives $1 + u^2 = \sqrt 2$, $u = \sqrt{\sqrt 2 - 1} = 0.6436$. The bandwidth is proportional to the value of $u$ at the edge, so it is $0.6436$ of the single-circuit bandwidth.
>
> (b) A sideband 5 kHz from the centre is at $u = 1$ for a 10 kHz circuit ($u = \delta/(BW/2)$). Each circuit gives $-3.01$ dB, so the pair gives $-6.02$ dB.
>
> (c) $BW_{single} = 10/0.6436 = 15.54$ kHz. Check: a 5 kHz sideband is at $u = 5/7.767 = 0.6436$ in each, so the pair gives $1/(1 + 0.4142) = 0.7071$, which is $-3.01$ dB, as required at the edge of a 10 kHz band. Cost: each circuit needs a lower $Q$ (by the factor 0.6436), hence heavier loading, that is, a smaller total parallel resistance $R_{eff}$ across each tank (and, by Section 2.9, less gain per stage).

> **Solution 2.17**
>
> The winding length is $l = 50 \cdot 0.321 = 16.05$ mm. $L \approx \mu_0N^2\pi r^2/l = 4\pi\times 10^{-7}\cdot 2500\cdot \pi \cdot (6\times 10^{-3})^2/0.01605 = 22.1\ \mu\text{H}$.
>
> Wire length: $l_w = 50 \cdot 2\pi \cdot 6\times 10^{-3} = 1.885$ m. Area: $a_w = \pi(0.1605\times 10^{-3})^2 = 8.09\times 10^{-8}\ \text{m}^2$. $R_p = 1.885/(5.9\times 10^7 \cdot 8.09\times 10^{-8}) = 0.395\ \Omega$. (The wire table gives $259\ \Omega/\text{km}$, so $0.488\ \Omega$ at 75 °C.)
>
> Series $Q$ at 455 kHz: $\omega L = 2\pi \cdot 455\times 10^3 \cdot 22.14\times 10^{-6} = 63.3\ \Omega$ and $Q = 63.3/0.395 = 160$ (an upper bound, because of skin effect).
>
> Self-resonance: $f = 1/(2\pi\sqrt{22.14\times 10^{-6}\cdot 5\times 10^{-12}}) = 15.1$ MHz.
>
> The formula requires $l \gg r$. Here $l/r = 16.05/6 = 2.7$, not much greater than 1, so the result is only an order-of-magnitude estimate, as the handout warns for short, fat windings.

> **Solution 2.18**
>
> Resistance: $1\ \mathrm{M\Omega}$ on the secondary reflects to $16\ \mathrm{M\Omega}$ in parallel with the $1\ \mathrm{M\Omega}$ source resistor, so $R_{eff} = 1 \cdot 16/17 = 0.9412\ \mathrm{M\Omega}$ and $BW = 1/(2\pi \cdot 0.9412\times 10^6 \cdot 190\times 10^{-12}) = 0.890$ kHz, against $0.838$ kHz without the meter. The resistance widens the bandwidth by 6%, and does not move $f_0$.
>
> Capacitance: $100/16 = 6.25$ pF added to 190 pF lowers $f_0$ from 455 kHz to $455\sqrt{190/196.25} = 447.70$ kHz, a shift of $7.30$ kHz, or $7.30/0.838 = 8.7$ bandwidths. The circuit is thoroughly detuned, the output at the original frequency falls far below its peak, and the meter's effect is dominated by its capacitance, not its resistance. (The handout adds that the meter's frequency response is not even specified above 300 kHz.)

## 2.14 Summary

Frequency response is the answer to "what does this circuit do to a sine wave of frequency $f$?" The transfer function $A_v(j\omega)$ answers it at every frequency, and the Bode plot shows it on logarithmic axes, where first-order circuits are nearly straight lines with a 3 dB error at the corner.

- The RC low-pass filter has $A_v = 1/(1 + j\omega RC)$, a corner $f_c = 1/(2\pi RC)$, a slope of $-20$ dB per decade above it, a lag that reaches $-90^\circ$, and it integrates for $f \ge 10f_c$. The RC high-pass filter has $A_v = j\omega RC/(1 + j\omega RC)$, the same corner, a rising slope of $+20$ dB per decade below it, a lead, and it differentiates for $f \le f_c/10$.
- A source resistance $R_S$ driving a shunt capacitance $C$ and input resistance $R_{IN}$ is a low-pass filter with corner $1/(2\pi(R_S\parallel R_{IN})C)$. A 10:1 oscilloscope probe is compensated when $C_1R_S = CR_{IN}$.
- An ideal transformer reflects the secondary load to the primary: resistance is multiplied by $a^2$ and capacitance divided by $a^2$, where $a = N_P : N_S$.
- A parallel tuned circuit has $f_0 = 1/(2\pi\sqrt{LC})$, independent of the resistance; an exact bandwidth $BW = 1/(2\pi RC)$, where $R$ is everything that drains the tank in parallel; and $Q = f_0/BW = R\sqrt{C/L}$. Loading a tank always widens it and lowers its gain, with gain times bandwidth constant.
- A series tuned circuit has $BW = R/(2\pi L)$ and $Q = (1/R)\sqrt{L/C}$. Cascading identical tuned circuits narrows the bandwidth by $\sqrt{2^{1/n} - 1}$ and steepens the skirts.
- An AM signal is a carrier plus two sidebands. A diode followed by an RC low-pass filter recovers the envelope, the detector looks like $R_L/2$ to the tuned circuit, and the filter capacitor must attenuate the carrier without cutting the audio or lagging the envelope (beyond the course: $R_LC_F \le \sqrt{1 - m^2}/(m\omega_m)$).
- Real coils have series resistance $R_p = l_w/(\sigma_{Cu}a_w)$ and self-capacitance; their self-resonance is normally far above the operating frequency.

The common thread is that every approximation made in this chapter has a regime where it holds (integrators above ten times the corner, ideal transformers when losses are negligible, the $f_0 \pm BW/2$ rule when $Q$ is large). Learning to state the regime is half of analog design.

## Sources

Course: MIT OpenCourseWare, [6.101 Introductory Analog Electronics Laboratory, Spring 2007](https://ocw.mit.edu/courses/6-101-introductory-analog-electronics-laboratory-spring-2007/), course materials by Ron Roscoe. Materials used:

- Study-material handouts "High-Pass Filter Basics (Differentiator)", "Low-Pass Filter Basics (Integrator)", "Differentiator/Integrator insights", "High-Frequency Cutoff Calculations" and "Transformer Derivation (for voltage step-up transformer)".
- Laboratory No. 1 (parallel tuned circuits, transistor-driven tuned stage, AM detector, series resonance, transmitting and receiving AM signals), Experiments 1 to 5 and their questions.
- Laboratory No. 3, Experiment 5 ("Wind your own inductor"), with its wire table.

Exercises 6, 7, 11, 12, 13, 15, 16, 17 and 18 are adapted from these handouts, with our own numbers and solutions. Numbers marked "suppose" or "invented" in the text, and the results labelled "beyond the course" (the envelope-following condition for the detector, the sideband power fraction, the exact ringing decay of the tank, and the remarks on skin effect and the temperature coefficient of copper), are ours and are not from the course.

The solenoid inductance formula is cited by the handout from Haus and Melcher, *Electromagnetic Fields and Energy* (supplementary, not read for this chapter).
