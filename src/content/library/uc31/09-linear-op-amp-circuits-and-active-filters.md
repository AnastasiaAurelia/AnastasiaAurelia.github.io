## 9.1 When a capacitor joins the feedback loop

A resistor gives an op-amp circuit a gain that does not care about frequency: the inverting amplifier of the previous chapter multiplies a 10 Hz signal and a 10 kHz signal by the same number. Many real jobs need something else. A sensor wants its hum filtered away. A control loop needs to know how fast a voltage is changing, or the running total of a voltage over time. A lab instrument needs to turn a photodiode's current into a voltage, or to drive a fixed current through a load whose resistance nobody knows in advance.

A capacitor is the component that remembers. Its current is proportional to how fast its voltage changes, so placing it in the input or feedback path of an op-amp makes the circuit respond to the *history* or the *rate of change* of the input. Experiment 4 of the Spring 2007 laboratory (MIT 6.101, Laboratory 4) asks exactly this of you: build an integrator that also works as a low-pass filter, build a differentiator that also works as a high-pass filter, and explain, from the transfer function, where each one really does what its name says. The same course notes add two resistor-only circuits that belong to the same family, because they are also "linear circuits around one op-amp": a current-to-voltage converter and a voltage-controlled current source.

This chapter treats all of them with one method. The method is the one from the inverting amplifier: the op-amp, with negative feedback, holds its inverting input at the same voltage as its non-inverting input. Everything else is Ohm's law applied to impedances. Three ideas run through the chapter:

- An *ideal* integrator or differentiator is a mathematical limit, valid only over a band of frequencies. Outside the band the circuit either stops behaving as calculus or stops working at all.
- The practical versions add one resistor. That resistor limits the gain, and at the same time turns the circuit into a first-order active filter with a corner frequency you can choose.
- Current-related circuits use the same virtual-short idea, but the quantity they control is a current, so the design limit becomes a *compliance* limit: how large a voltage the output may need in order to push that current.

You will meet the Bode plot and the RC corner frequency again here. Chapter 2 derived them for passive RC filters; this chapter puts the same capacitor inside the feedback loop and asks what changes.

## 9.2 The inverting amplifier written with impedances

Chapter 8 derived the inverting amplifier with two resistors. Its gain, $-R_f/R_{in}$, came from three statements: the inverting input sits at the same voltage as the non-inverting input (here 0 V, so it is called a *virtual ground*), no current enters the op-amp's inputs, and Ohm's law. None of these steps used the fact that the parts were *resistors*. They hold for any part whose current is proportional to its voltage in the frequency domain, so we can replace resistances by **impedances**.

**Notation.** Write $s = j\omega$ with $\omega = 2\pi f$ in radians per second and $f$ the frequency in hertz; $j$ is the imaginary unit. The impedance of a resistor $R$ is $R$. The impedance of a capacitor $C$ is $1/(sC)$: the larger the frequency, the smaller the impedance, because the capacitor passes current more easily when the voltage changes faster. Let $Z_{in}$ be the impedance between the source $v_{in}$ and the inverting input, and $Z_f$ the impedance between the output and the inverting input. The op-amp's output is $v_{out}$.

**Derivation.** The inverting input is at 0 V, so the current flowing from the source into the input branch is $i = v_{in}/Z_{in}$. No current enters the op-amp, so the same current flows through $Z_f$ towards the output node: $v_{in}/Z_{in} = (0 - v_{out})/Z_f$. Solving for $v_{out}$:

$$
\frac{v_{out}}{v_{in}} = -\frac{Z_f}{Z_{in}} .
$$

Sanity check with resistors: $Z_f = R_f$, $Z_{in} = R_{in}$ gives $-R_f/R_{in}$, as before. Every circuit in Sections 9.3 to 9.7 is this one formula with a different pair of impedances.

> **Key idea: one formula, many circuits**
>
> With ideal negative feedback around an inverting stage, $v_{out}/v_{in} = -Z_f/Z_{in}$. Putting a capacitor in the feedback path ($Z_f$ large at low frequency) produces an integrator; putting it in the input path ($Z_{in}$ large at low frequency) produces a differentiator. Adding a resistor in parallel with the first or in series with the second gives the practical versions.

The formula assumes an ideal op-amp: very large gain, no input current, and output able to deliver whatever the formula demands. Section 9.4 and Section 9.5 show exactly where those assumptions start to matter. The finite gain and bandwidth of real amplifiers are the subject of Chapter 10.

## 9.3 The ideal integrator

### The problem it solves

You want a circuit whose output is the running total of its input: apply a steady voltage and the output changes at a steady rate; apply a square wave and the output is a triangle wave. That operation is *integration*. It is the basis of analogue computers, of triangle-wave generators, and of the charge-sensing amplifiers used with detectors.

### Intuition

A capacitor integrates current: its voltage is the total charge delivered divided by $C$. If you could force the current to be proportional to the input voltage, the capacitor voltage would be the integral of the input. The op-amp does exactly that. The resistor $R_{in}$ turns the input voltage into a current, and the virtual ground guarantees that the current is independent of what the capacitor voltage is doing, because the inverting node stays at 0 V no matter what. Without the op-amp, a plain RC circuit also integrates roughly, but the current shrinks as the capacitor charges; the op-amp removes that shrinking.

### The circuit and the time-domain derivation

The ideal integrator has a resistor $R_{in}$ from the source to the inverting input and a capacitor $C$ from the output back to the inverting input. The non-inverting input goes to ground (through a resistor $R_3$ whose job we explain in Section 9.6).

Let $i$ be the current flowing through $R_{in}$ from the source to the inverting node. The node is at 0 V, so $i = v_{in}/R_{in}$. This current cannot enter the op-amp, so it must flow into the capacitor. The capacitor's plate at the inverting node is at 0 V and the plate at the output is at $v_{out}$, so the voltage across it (inverting side minus output side) is $-v_{out}$. The defining law of a capacitor is current $= C \, dv/dt$, so

$$
\frac{v_{in}}{R_{in}} = C\,\frac{d(0 - v_{out})}{dt} = -C\,\frac{dv_{out}}{dt} .
$$

Rearranging to $dv_{out}/dt = -v_{in}/(R_{in}C)$ and integrating from time 0 to $t$:

$$
v_{out}(t) = v_{out}(0) - \frac{1}{R_{in}C}\int_0^{t} v_{in}(t')\,dt' .
$$

**Notation.** $v_{out}(0)$ is the capacitor's initial charge expressed as an output voltage (often zero); $t'$ is a dummy variable of integration; the product $R_{in}C$ is the *time constant* of the input branch, in seconds (ohm times farad).

Check the units: $v_{in}\,dt$ is volt-seconds, divided by $R_{in}C$ (seconds) gives volts. Good.

> **Worked example 9.1: a square wave becomes a triangle**
>
> Take $R_{in} = 10\,\text{k}\Omega$ and $C = 10\,\text{nF}$, so $R_{in}C = 100\,\mu\text{s}$. Drive the circuit with a symmetric square wave of amplitude $\pm 1$ V at 1 kHz (period $T = 1$ ms, each half lasting 0.5 ms).
>
> While the input is $+1$ V the output slope is $-1/(R_{in}C) = -1/(100\,\mu\text{s}) = -10^4$ V/s $= -10$ V per millisecond. Over a half-period of 0.5 ms the output therefore changes by $-5$ V. In the next half-period the slope is $+10$ V/ms and it rises by 5 V. So the output is a triangle wave of 5 V peak-to-peak, inverted relative to the input (it falls while the input is high). Where that triangle sits vertically is *not* fixed by the input: an ideal integrator keeps whatever DC level its initial condition $v_{out}(0)$ gives it. If the capacitor starts uncharged at the moment the input goes to $+1$ V, the output runs between $0$ and $-5$ V. If $v_{out}(0) = +2.5$ V instead, the output has no DC component and swings between $-2.5$ V and $+2.5$ V; we assume this centred case from now on. (The lossy integrator of Section 9.4 settles to the centred case automatically.)
>
> For the centred triangle the general formula is a peak of $T/(4R_{in}C) = 1\,\text{ms}/(4 \times 100\,\mu\text{s}) = 2.5$ V for an input of $\pm 1$ V. Sanity check: the slope times the half-period is $10\,\text{V/ms} \times 0.5\,\text{ms} = 5$ V peak to peak. Consistent.

### The frequency-domain view

With $Z_f = 1/(sC)$ and $Z_{in} = R_{in}$, the formula of Section 9.2 gives

$$
\frac{v_{out}}{v_{in}} = -\frac{1/(sC)}{R_{in}} = -\frac{1}{sR_{in}C} .
$$

"Dividing by $s$ is integration": in the frequency domain, integrating a sinusoid $e^{j\omega t}$ divides it by $j\omega$. The magnitude is $1/(\omega R_{in}C)$. It falls by a factor of 10 for each factor of 10 in frequency, which is a slope of $-20$ dB per decade (equivalently $-6$ dB per octave), and it equals 1 at the *unity-gain frequency*

$$
f_u = \frac{1}{2\pi R_{in}C} .
$$

For our example $2\pi \times 100\,\mu\text{s} = 6.283 \times 10^{-4}$ s, so $f_u = 1591.5$ Hz. The phase of $-1/(j\omega R_{in}C)$ is $+90^\circ$: the factor $-1$ is the inversion, and $1/j = -j$, so $-1 \times (-j) = +j$, a $+90^\circ$ phase. The course notes quote the *low-pass* phase as $-90^\circ$ (lag) and ignore the inversion; the two descriptions differ only by the $180^\circ$ of the inverting stage, and the lab measurement "at least $-85^\circ$" refers to that convention.

### Why a square wave becomes a triangle: the harmonic view

The time-domain argument is enough to predict the triangle. The frequency-domain argument explains *why the circuit works at all* and *when it stops*. A symmetric square wave of amplitude 1 and angular frequency $\omega_1$ is a sum of odd harmonics:

$$
v_{in}(t) = \frac{4}{\pi}\left(\sin\omega_1 t + \frac{1}{3}\sin 3\omega_1 t + \frac{1}{5}\sin 5\omega_1 t + \cdots\right) .
$$

The $n$-th harmonic has amplitude $4/(\pi n)$. An integrator divides the $n$-th harmonic by $n\omega_1 R_{in}C$ and shifts its phase by $90^\circ$. The output amplitude of harmonic $n$ is therefore $4/(\pi n \cdot n\omega_1 R_{in}C) = 4/(\pi\omega_1 R_{in}C\,n^2)$. The amplitudes now fall as $1/n^2$, which is the spectrum of a triangle wave (whose harmonics are $8/(\pi^2 n^2)$ times the peak value, as the course handout tabulates). A triangle wave differs from a square wave only in the relative amplitudes and phases of its harmonics, and the integrator's falling gain supplies exactly the needed weights.

Numerical check with Worked example 9.1: $\omega_1 = 2\pi \times 1000 = 6283$ rad/s and $R_{in}C = 10^{-4}$ s give $\omega_1R_{in}C = 0.6283$. The fundamental of the output has amplitude $(4/\pi)/0.6283 = 2.026$ V. A triangle with 2.5 V peak has fundamental $(8/\pi^2) \times 2.5 = 2.026$ V. The two computations agree, which confirms that the peak formula $T/(4R_{in}C)$ and the harmonic picture describe the same waveform.

<!-- visual:f9-1 -->

The figure shows the harmonic amplitudes of the square wave (falling as $1/n$, the third harmonic at $-9.5$ dB relative to the fundamental) and of the integrated wave (falling as $1/n^2$, the third harmonic at $-19.1$ dB). Look at how much steeper the right-hand spectrum falls: that extra factor of $1/n$ is the integrator.

### The trouble with the ideal integrator: DC

The ideal integrator has infinite gain at zero frequency, because $1/(\omega R_{in}C) \to \infty$ as $\omega \to 0$. A perfect integrator integrates *everything*, including unwanted tiny DC voltages: a small offset at the input, or the input offset voltage of the op-amp itself. Nothing in the circuit opposes the build-up.

> **Worked example 9.2: how fast an offset saturates the integrator**
>
> Use the same $R_{in} = 10\,\text{k}\Omega$, $C = 10\,\text{nF}$. Suppose the source carries a DC error of 2 mV that you did not know about. The ramp rate is $2\,\text{mV}/(R_{in}C) = 0.002/(10^{-4}) = 20$ V/s. With $\pm 15$ V supplies a typical op-amp output saturates near $\pm 13$ V (an assumed round figure for this example; actual limits are in the data sheet). It takes $13/20 = 0.65$ s to reach that limit. After that, the output is stuck at the rail, and the circuit no longer integrates anything.
>
> The circuit is not broken; it does exactly what the equation says. The equation simply has no mechanism to forget.

The fix is to stop the gain from growing without limit at low frequency. That fix is the lossy integrator.

## 9.4 The lossy (practical) integrator

### Definition and derivation

Place a resistor $R_f$ in parallel with the feedback capacitor. At very low frequency the capacitor's impedance is huge and $R_f$ takes over, so the circuit becomes an ordinary inverting amplifier with a finite DC gain. At high frequency the capacitor's impedance is small compared with $R_f$, so the capacitor dominates and the circuit integrates. The parallel impedance is

$$
Z_f = R_f \parallel \frac{1}{sC} = \frac{R_f \cdot \dfrac{1}{sC}}{R_f + \dfrac{1}{sC}} = \frac{R_f}{1 + sR_fC} ,
$$

where the last step multiplies numerator and denominator by $sC$. With $Z_{in} = R_{in}$:

$$
\frac{v_{out}}{v_{in}} = -\frac{R_f}{R_{in}}\cdot\frac{1}{1 + sR_fC} = -\frac{R_f}{R_{in}}\cdot\frac{1}{1 + jf/f_{HI}} ,
\qquad f_{HI} = \frac{1}{2\pi R_f C} .
$$

**Notation.** $f_{HI}$ is the corner (the $-3$ dB point, called "f HI" in the course handouts because the corner lies at the high end of the flat part). The DC gain is $-R_f/R_{in}$. The circuit is the inverting amplifier version of the passive RC low-pass filter of Chapter 2, with gain $R_f/R_{in}$ instead of 1.

The review sheet for the second quiz states the design rule in the same form: the integrator gain is $-1/(sC_{int}R_{in})$ "for frequencies about an order of magnitude above" $f_{3dB} = 1/(2\pi R_fC_{int})$.

### Where the integrator is valid

For $f \gg f_{HI}$ the term $sR_fC$ dominates the denominator and

$$
\frac{v_{out}}{v_{in}} \approx -\frac{R_f}{R_{in}}\cdot\frac{1}{sR_fC} = -\frac{1}{sR_{in}C} ,
$$

which is the ideal integrator and notably does not contain $R_f$. The handout states this as "at frequencies $10\times f_{HI}$, $sCR_2 \gg 1$" and concludes that integration works for $f \geq 10 f_{HI}$. How good is that rule? Let $k = f/f_{HI}$. The actual magnitude is $(R_f/R_{in})/\sqrt{1 + k^2}$ and the ideal magnitude is $1/(\omega R_{in}C) = (R_f/R_{in})/k$, since $\omega R_fC = k$. Their ratio is

$$
\frac{|H_{actual}|}{|H_{ideal}|} = \frac{k}{\sqrt{1 + k^2}} .
$$

The phase of the lossy stage (ignoring the inversion) is $-\arctan k$, against $-90^\circ$ for the ideal; the deviation is $90^\circ - \arctan k = \arctan(1/k)$.

| $k = f/f_{HI}$ | magnitude ratio | error in dB | phase deviation |
|---|---|---|---|
| 1 | 0.7071 | $-3.01$ | $45.00^\circ$ |
| 3 | 0.9487 | $-0.457$ | $18.43^\circ$ |
| 10 | 0.9950 | $-0.043$ | $5.71^\circ$ |
| 20 | 0.9988 | $-0.011$ | $2.86^\circ$ |

At the handout's recommended $k = 10$ the magnitude is within 0.5 % of the ideal and the phase within $5.7^\circ$. Those two numbers are where the "one decade" rule comes from.

<!-- visual:f9-2 -->

The figure shows the two circuits of the laboratory with their measured-style Bode plots. On the left the lossy integrator is flat below $f_{HI}$ and falls at $-20$ dB per decade above it; the shaded region from $10 f_{HI}$ upward is where it behaves as an integrator. On the right the differentiator (Section 9.5) rises at $+20$ dB per decade up to its corner; the shaded region at and below $f_{LO}/10$ is where it differentiates. The two circuits are mirror images, one about each end of the frequency axis.

### Laboratory design: gain $-10$, integrating at 10 kHz

Experiment 4 asks for an integrator at 10 kHz with a low-frequency gain of $-10$, a phase shift of at least $85^\circ$ in magnitude, and the feedback capacitor 100 nF. The lab's own advice is to "keep a one-decade difference between the corner frequency and the frequency where you want the integrator to work", and it reminds you that at the corner the phase is only $-45^\circ$.

> **Worked example 9.3: designing the integrator of Experiment 4**
>
> *Phase requirement.* The phase lag must be at least $85^\circ$: $\arctan k \geq 85^\circ$, so $k \geq \tan 85^\circ = 11.43$. At 10 kHz this means $f_{HI} \leq 10\,000/11.43 = 874.9$ Hz.
>
> *Feedback resistor.* $R_f = 1/(2\pi f_{HI} C)$, so $R_f \geq 1/(2\pi \times 874.9\times 100\times 10^{-9}) = 1819\,\Omega$. Choose a 5 % standard value comfortably above it: $R_f = 3.3\,\text{k}\Omega$. Then $f_{HI} = 1/(2\pi \times 3300 \times 10^{-7}) = 482.3$ Hz and $k = 10\,000/482.3 = 20.73$.
>
> *Input resistor.* The low-frequency gain is $-R_f/R_{in} = -10$, so $R_{in} = 3300/10 = 330\,\Omega$. This is a standard 5 % value.
>
> *Compensation resistor.* The non-inverting input resistor is the parallel combination of the two DC resistances at the inverting node, $R_3 = R_f \parallel R_{in} = 3300 \times 330/(3300 + 330) = 300\,\Omega$, which is also a standard 5 % value (the reason is in Section 9.6).
>
> *Check at 10 kHz.* Magnitude $= 10/\sqrt{1 + 20.73^2} = 0.4817$ (that is $-6.34$ dB). The ideal integrator gives $1/(\omega R_{in}C) = 1/(2\pi \times 10^4 \times 330 \times 10^{-7}) = 0.4823$, so the error is 0.12 %. Lag $= \arctan 20.73 = 87.24^\circ$, which is better than the required $85^\circ$.
>
> The magnitude at 10 kHz is below 1: the circuit integrates but attenuates. If you need more output you must lower $R_{in}$ or $C$. Q 4.1 of the lab asks for the bandwidth of this filter: the $-3$ dB bandwidth, from DC to $f_{HI} = 482$ Hz.

Bandwidth here has two faces. As a low-pass *filter* the circuit passes 0 to 482 Hz. As an *integrator* it is useful above 4.8 kHz. Those regions do not overlap, and there is no contradiction: the same transfer function is being used in two different regions for two different jobs.

### What the lossy integrator does to a square wave

Exactly how the output of a lossy integrator depends on the frequency can be computed without harmonics. Let the input be a symmetric square wave of amplitude 1 V and period $T$. Let $K = R_f/R_{in}$ and $\tau = R_fC$, so $f_{HI} = 1/(2\pi\tau)$. During the half-period when the input is $+1$ V, the output obeys $\tau\,dv/dt = -K - v$, whose solution is $v(t) = -K + (v_0 + K)e^{-t/\tau}$ with $v_0$ the value at the start of the half period. In the steady state the output at the end of the half period is $-v_0$ (the next half period mirrors this one with opposite sign), so with $a = T/(2\tau)$:

$$
-K + (v_0 + K)e^{-a} = -v_0 \;\Longrightarrow\; v_0(1 + e^{-a}) = K(1 - e^{-a}) \;\Longrightarrow\; v_0 = K\tanh\frac{a}{2} = K\tanh\frac{T}{4\tau} .
$$

The output is a distorted triangle of *peak* $K\tanh(T/4\tau)$. Two limits show the behaviour. When $T \ll \tau$ (high frequency, $k \gg 1$), $\tanh x \approx x$, giving peak $\approx K T/(4\tau) = T/(4R_{in}C)$, the ideal triangle. When $T \gg \tau$ (low frequency), $\tanh x \to 1$, giving peak $\to K$: the circuit behaves as a plain inverting amplifier and the output is a flat-topped wave with exponentially rounded edges. With $T/\tau = 2\pi/k$ the peak is $K\tanh(\pi/(2k))$.

For the design of Worked example 9.3 ($K = 10$), an input of $\pm 1$ V at $k = 20.73$ gives a peak of $10\tanh(\pi/(2\times 20.73)) = 10 \tanh(0.07577) = 0.7563$ V, against $0.7577$ V for the ideal triangle.

<!-- visual:f9-3 -->

The figure shows a steady-state cycle at $k = 0.25$, $1$ and $10$. At $k = 0.25$ the output is a square wave with rounded edges (flat tops at $\pm 10.00$ V, the DC gain $K$): this is not integration. At $k = 1$ the wave is curved, with peak $9.17$ V. At $k = 10$ it is a nearly straight-sided triangle with peak $1.558$ V, against the ideal $1.571$ V. Notice that the *peak output falls* as you move into the integrating region. Integration always costs gain relative to the DC gain: in the integrating region $|H| \approx K/k$, which is less than $K$ because $k > 1$.

### Explore: the integrator design space

<!-- visual:i9-1 -->

Use the interactive to vary $R_{in}$, $R_f$, $C$ and the test frequency and watch the three regions of the Bode plot. Try to find a combination that is both a good integrator (phase lag above $85^\circ$) and has an output larger than the input at the test frequency. Inside the integrating region the magnitude is $1/(\omega R_{in}C) = K/k$, which does not depend on $R_f$ once you are there. Since $k$ must be at least $\tan 85^\circ = 11.43$ for the phase requirement, a gain above 1 needs $K = R_f/R_{in} > k \geq 11.43$. The clean way to get it is to shrink $R_{in}$ (raising $K$ and moving the unity-gain frequency up). Shrinking $C$ also raises $1/(\omega R_{in}C)$, but it raises $f_{HI} = 1/(2\pi R_fC)$ too and so lowers $k$, unless you enlarge $R_f$ at the same time.

### Assumptions and limits

The $R_f$ that rescues the circuit costs two things. First, integration holds only above $10 f_{HI}$, so for a given lowest signal frequency you must make $R_fC$ large, which raises $R_f$ or $C$. Second, the DC gain $-R_f/R_{in}$ turns any DC error on the source into an output offset: a 2 mV source error with $R_f/R_{in} = 10$ gives $-20$ mV at the output, and it stays put rather than ramping. (An input offset voltage $V_{os}$ of the op-amp itself appears at the output multiplied by $1 + R_f/R_{in}$ instead, because it acts at the non-inverting input; Exercise 10 uses this.) Finally, everything above assumes an ideal op-amp. At the high-frequency end the limit is the amplifier's bandwidth and slew rate, treated in Chapter 10.

## 9.5 The differentiator and its practical form

### The problem it solves

You want an output proportional to how fast the input is changing: a velocity signal from a position sensor, an edge detector, or a triangle-to-square converter. The operation is *differentiation*. It is the mirror image of integration, and it is harder to build well, for a reason you will see in a few paragraphs.

### The circuit and its ideal behaviour

Swap the roles of the capacitor and the resistor: the capacitor goes into the input path and the resistor $R_f$ is the only feedback element. The laboratory circuit (Figure 3b of Experiment 4) also has a small resistor $R_{in}$ in series with the capacitor. Begin with the *ideal* version, where that resistor is absent, so $Z_{in} = 1/(sC)$ and $Z_f = R_f$. The formula of Section 9.2 gives

$$
\frac{v_{out}}{v_{in}} = -\frac{R_f}{1/(sC)} = -sCR_f .
$$

Multiplying by $s$ is differentiation: in the time domain, the same result follows from the virtual ground. The current through the capacitor is $C\,dv_{in}/dt$ (the node at the other plate is at 0 V), it cannot enter the op-amp, so it flows through $R_f$ and drops $R_f C\,dv_{in}/dt$, giving

$$
v_{out}(t) = -R_fC\,\frac{dv_{in}}{dt} .
$$

Units: $R_fC$ is seconds and $dv/dt$ is volts per second, so the product is volts. The gain magnitude $\omega R_fC$ *rises* by 20 dB per decade without limit.

### Why the ideal differentiator fails

A gain that rises forever is a problem in practice for three reasons. Real signals contain broadband noise, and the differentiator amplifies high-frequency noise more than anything else. Real amplifiers have finite bandwidth, so the gain cannot rise forever; the op-amp's own phase lag, combined with the capacitor, can make the circuit ring or oscillate (Beyond the course: this stability argument is made precise with loop gain in Chapter 10). Finally, the lab notes warn that at higher frequencies the amplifier's *slew-rate limit* dominates performance as the input amplitude increases.

The cure is the series resistor $R_{in}$ that the laboratory circuit already contains. It caps the high-frequency gain at $R_f/R_{in}$.

### The practical differentiator

With $Z_{in} = R_{in} + 1/(sC)$ and $Z_f = R_f$:

$$
\frac{v_{out}}{v_{in}} = -\frac{R_f}{R_{in} + \dfrac{1}{sC}} = -\frac{sCR_f}{1 + sCR_{in}} = -\frac{R_f}{R_{in}}\cdot\frac{jf/f_{LO}}{1 + jf/f_{LO}},
\qquad f_{LO} = \frac{1}{2\pi R_{in}C} ,
$$

where the second step multiplies numerator and denominator by $sC$ (as in the integrator case), and the third uses $sCR_f = (R_f/R_{in})\,sCR_{in}$ with $sCR_{in} = jf/f_{LO}$.

**Notation.** $f_{LO}$ is the corner at the low end of the passband, the $-3$ dB frequency of the high-pass filter. Above it the gain is flat at $-R_f/R_{in}$; below it the gain rises with frequency. This is the Chapter 2 RC high-pass filter with a gain.

The handout states the validity rule: for frequencies $f \leq f_{LO}/10$ we have $sCR_{in} \ll 1$, the denominator is approximately 1, and $v_{out}/v_{in} \approx -sCR_f$. With $k = f/f_{LO}$ the ratio of actual to ideal magnitude is $1/\sqrt{1 + k^2}$, and the phase of the actual stage (ignoring the inversion) is the ideal $+90^\circ$ reduced by $\arctan k$. At $k = 0.1$ the magnitude is 0.9950 of ideal ($-0.043$ dB) and the phase deviation is $5.71^\circ$: the same numbers as for the integrator, read in the opposite direction.

> **Worked example 9.4: the differentiator of Experiment 4**
>
> The laboratory circuit has $R_{in} = 1\,\text{k}\Omega$, $C = 10\,\text{nF}$, $R_f = 12\,\text{k}\Omega$.
>
> *Corner.* $f_{LO} = 1/(2\pi \times 1000 \times 10^{-8}) = 15.915$ kHz. The high-frequency gain is $-R_f/R_{in} = -12$, which is $20\log_{10}12 = 21.58$ dB.
>
> *Range of differentiation* (the lab's Q 4.2): $f \leq f_{LO}/10 = 1.59$ kHz. At exactly 1591.5 Hz the magnitude is $\omega CR_f/\sqrt{1+0.01} = 1.2/1.005 = 1.194$, against the ideal 1.2. At 1 kHz the gain is $|H| = 0.7525$ and the phase, *including* the inversion, is $-93.6^\circ$: close to the $-90^\circ$ of the ideal $-sCR_f$. (Ignoring the inversion, as in the previous paragraph, this is $+86.4^\circ$ against the ideal $+90^\circ$; the deviation is the same $\arctan k = 3.6^\circ$ either way.)
>
> *Triangle test.* Apply a 1 kHz triangle wave of 2 V peak-to-peak (it rises 2 V in 0.5 ms and falls 2 V in the next 0.5 ms). The slope is $\pm 2\,\text{V}/0.5\,\text{ms} = \pm 4000$ V/s. The ideal output is $-R_fC \cdot \text{slope} = -(12\,000 \times 10^{-8})(\pm 4000) = \mp 0.48$ V: a square wave of 0.96 V peak-to-peak, with its sign opposite to the slope of the input.
>
> *Edges.* Because the corner is at $f_{LO}$, the square wave's edges are rounded with time constant $R_{in}C = 10\,\mu\text{s}$. On a 1 ms period that is visible but small. As the input frequency approaches $f_{LO}$, the output stops looking like a square wave.

Q 4.3 of the lab asks at which frequency the performance deteriorates. The transfer function gives the linear limit ($f_{LO}/10$ for 0.5 % magnitude error). The second limit, which the transfer function cannot see, is the slew rate: the output square wave needs a fast edge, and the edge can never be faster than the amplifier's slew rate allows. The quiz review sheet summarises the linear rule too: differentiation "for frequencies about an order of magnitude below" the corner $1/(2\pi R_{in}C)$.

### Triangle to square: the harmonic view

The harmonic view of Section 9.3 runs in reverse. A triangle wave has harmonics falling as $1/n^2$. In the differentiating region the gain rises in proportion to the frequency, so the $n$-th harmonic is multiplied by $n$, which gives amplitudes falling as $1/n$: a square wave. The handout describes this as the rising response "below the corner frequency" amplifying the upper harmonics relative to the fundamental, with the fundamental placed at $1/10$ of $f_{LO}$. The harmonic argument also shows why the differentiator is sensitive to exactly the part of the spectrum that the source handles worst: the higher harmonics, including noise, are amplified the most.

## 9.6 The DC path and the compensation resistor

Every circuit in this chapter has a resistor $R_3$ from the non-inverting input to ground. It does not change the small-signal gain: the non-inverting input draws no current, so no signal voltage develops across it. Its purpose is DC accuracy.

A real op-amp's two input terminals each draw a small *bias current* $I_B$. If the inverting terminal sees a DC resistance $R_{eq}$ to ground and the non-inverting terminal sees a different resistance, the two bias currents create different voltages at the two inputs, and that difference is amplified as an output offset. Making the non-inverting input see the same DC resistance as the inverting input makes the two voltage drops equal (to the extent that the two bias currents are equal), so that they cancel. What remains is set by the *difference* of the two bias currents, the input offset current. A full treatment of bias current and offset is in Chapter 10; here we only need the rule for choosing $R_3$:

- **Inverting amplifier** (review sheet): $R_3 = R_f \parallel R_{in}$.
- **Lossy integrator:** at DC the capacitor is an open circuit, so the inverting node sees $R_{in}$ (back to a zero-resistance source) in parallel with $R_f$: $R_3 = R_f \parallel R_{in}$. Worked example 9.3 gave 300 $\Omega$.
- **Differentiator:** at DC the capacitor blocks the input branch, so the inverting node sees only $R_f$: $R_3 = R_f$ (the review sheet lists this). For the laboratory circuit, $R_3 = 12\,\text{k}\Omega$, which is the value shown in the course figure.

A quick size estimate (generic numbers, not from the course): a bias current of 100 nA through 12 k$\Omega$ is 1.2 mV. Without $R_3$, the differentiator's output would carry about 1.2 mV of extra DC error from that one source alone.

An ideal integrator (no $R_f$) has *no* DC feedback at all, and no choice of $R_3$ can save it from the offset drift in Worked example 9.2. The resistor $R_3$ reduces the *size* of the error but does not stop the integration of whatever remains.

## 9.7 Active first-order low-pass and high-pass filters

### Why make a filter active

Chapter 2 built the RC low-pass and high-pass filter from two passive parts. Two weaknesses of the passive filter matter in practice: it cannot have gain greater than 1, and its response changes when the load changes, because the load is in parallel with one of the parts.

> **Worked example 9.5: a load changes a passive filter but not an active one**
>
> Take $R = 10\,\text{k}\Omega$ and $C = 10\,\text{nF}$, so the unloaded corner is $1/(2\pi RC) = 1.592$ kHz. Now connect a $10\,\text{k}\Omega$ load in parallel with $C$. The load and the source resistor form a divider with DC gain $10/(10+10) = 0.5$, and the capacitor sees the Thevenin resistance $R \parallel R_L = 5\,\text{k}\Omega$. The corner moves to $1/(2\pi \times 5000 \times 10^{-8}) = 3.183$ kHz and the passband gain is 0.5 instead of 1.
>
> The active filter of Section 9.4 drives its load from an op-amp output of very low output resistance. The same load changes neither the gain nor the corner (until the load current exceeds what the amplifier can deliver).

An active filter uses the op-amp to provide the gain and the isolation.

### The low-pass filter

The lossy integrator of Section 9.4 *is* an active first-order low-pass filter:

$$
\frac{v_{out}}{v_{in}} = -\frac{R_f}{R_{in}}\cdot\frac{1}{1 + jf/f_c},\qquad f_c = \frac{1}{2\pi R_fC_f}.
$$

Here $C_f$ is the feedback capacitor. The two design choices are decoupled: the DC gain $K = R_f/R_{in}$ is set by the ratio of the resistors, and the corner $f_c$ is set by the *product* $R_fC_f$. Once a capacitor is chosen, the corner fixes $R_f$ and the gain then fixes $R_{in}$.

### The high-pass filter

The differentiator of Section 9.5 is an active first-order high-pass filter:

$$
\frac{v_{out}}{v_{in}} = -\frac{R_f}{R_{in}}\cdot\frac{jf/f_c}{1 + jf/f_c},\qquad f_c = \frac{1}{2\pi R_{in}C_{in}} .
$$

Now the corner is set by $R_{in}C_{in}$ and the gain by the ratio. The design order is: pick $C_{in}$, compute $R_{in}$ from the corner, then $R_f = K R_{in}$.

> **Worked example 9.6: low-pass filter, gain 5 at low frequency, corner near 2 kHz**
>
> Choose $C_f = 10\,\text{nF}$. The ideal resistor is $R_f = 1/(2\pi \times 2000 \times 10^{-8}) = 7.958\,\text{k}\Omega$. Use the nearest 5 % value, 8.2 k$\Omega$: the corner becomes $f_c = 1/(2\pi \times 8200 \times 10^{-8}) = 1.941$ kHz.
>
> For a gain near 5, $R_{in} = 8200/5 = 1640\,\Omega$; the nearest 5 % value is 1.6 k$\Omega$, giving $K = 8200/1600 = 5.125$ (14.19 dB). The compensation resistor is $R_3 = 8.2\,\text{k} \parallel 1.6\,\text{k} = 1.339\,\text{k}\Omega$ (use 1.3 k$\Omega$).
>
> *Check.* At 2 kHz, $k = 2000/1940.9 = 1.0305$, so $|H| = 5.125/\sqrt{1 + 1.0305^2} = 3.569$, a 45.9° lag. At 10 kHz, $k = 5.152$ and $|H| = 0.9765$. The ideal integrator would give $1/(2\pi \times 10^4 \times 1600 \times 10^{-8}) = 0.9947$. The ratio $0.9765/0.9947 = 0.9817$ equals $k/\sqrt{1+k^2}$ from Section 9.4, as it should: this filter is only 1.8 % away from integrating at 10 kHz.

> **Worked example 9.7: high-pass filter, gain about 5, corner near 300 Hz**
>
> Choose $C_{in} = 100\,\text{nF}$. Then $R_{in} = 1/(2\pi \times 300 \times 10^{-7}) = 5.305\,\text{k}\Omega$; use 5.1 k$\Omega$, giving $f_c = 1/(2\pi \times 5100 \times 10^{-7}) = 312.1$ Hz. The feedback resistor for gain near 5 is $5 \times 5.1\,\text{k}\Omega = 25.5\,\text{k}\Omega$; use 27 k$\Omega$, giving $K = 27/5.1 = 5.294$ (14.48 dB). Here $R_3 = R_f = 27\,\text{k}\Omega$.
>
> *Check.* At $f_c$ the gain is $K/\sqrt{2} = 3.744$. At 30 Hz ($k = 0.0961$) it is $5.294 \times 0.0961/\sqrt{1 + 0.0092} = 0.5066$, a factor of about 10 below the passband value, as a first-order filter's 20 dB per decade predicts. At 3 kHz ($k = 9.61$) it is 5.266, within 0.6 % of $K$.

<!-- visual:f9-4 -->

The figure overlays the two filters of Worked examples 9.6 and 9.7 and their cascade. It is the bridge between this section and Exercise 9.9: a high-pass stage followed by a low-pass stage is a band-pass filter.

### Combining the two

Because each stage has a low output resistance and a fairly well-defined input resistance, stages can be *cascaded* and their gains multiplied. A high-pass stage followed by a low-pass stage has a passband between the two corners. But first-order corners never give a sharp edge: with corners at 300 Hz and 2 kHz and each stage of gain 5, the gain at the geometric centre $\sqrt{300 \times 2000} = 775$ Hz is 21.74 (26.7 dB) instead of the ideal product 25 (27.96 dB), and it is 17.48 (24.85 dB) at both corner frequencies. The overlap of the two skirts eats part of the passband. Two inverting stages in cascade also give a non-inverting overall result.

### Assumptions and limits

The formulas assume an ideal op-amp. A real amplifier's gain-bandwidth product limits the top of the useful range: for an inverting stage of gain $K$ the closed-loop bandwidth is roughly the unity-gain frequency divided by $1 + K$ (one-sixth of it for $K = 5$), and the filter is accurate only well below that, a subject for Chapter 10. The input impedance of the high-pass stage is $R_{in} + 1/(sC_{in})$, $R_{in}$ in series with $C_{in}$, which is *frequency dependent* (it falls towards $R_{in}$ at high frequency): the source must be able to drive it. The low-pass stage's input impedance is simply $R_{in}$. Finally, the filters are first order: the roll-off is only 20 dB per decade.

## 9.8 Converting between current and voltage

### The problem

Many sensors produce a *current*: a photodiode, an ionisation detector, a DAC output stage. Many loads, such as a coil, an LED string or a 4 to 20 mA industrial loop, want a *current* that a controller sets with a *voltage*. The circuits of this section convert in one direction or the other. They are resistor-only applications of the same virtual-short rule. The course does not give them a handout of their own; it gives the equations that underlie them in Problem Set 5 (Section 9.10), and what follows is built from those same rules. Treat the details in this section as **Beyond the course**.

### Current to voltage

Connect the current source directly to the inverting input of an inverting-amplifier stage, with no input resistor, and place $R_f$ from the output to that input. The inverting input is a virtual ground, so the source sees 0 V across itself no matter what the output does. The whole current $i_{in}$ cannot enter the op-amp, so it flows through $R_f$, and

$$
v_{out} = -R_f\,i_{in} .
$$

The gain is $-R_f$ volts per ampere, a *transresistance* (or transimpedance). The virtual ground is the main advantage: a photodiode held at about 0 V produces a current that is nearly independent of the voltage across it, and any stray capacitance to ground at the input carries no signal voltage, so it does not shunt away the current at low frequencies.

> **Worked example 9.8: a photodiode amplifier**
>
> A photodiode delivers 20 $\mu$A to the amplifier, and $R_f = 150\,\text{k}\Omega$. Then $v_{out} = -150\,000 \times 20\times 10^{-6} = -3.0$ V. With output limits of about $\pm 13$ V (an assumed value for this example), the largest measurable current is $13/150\,000 = 86.7\ \mu\text{A}$. A current range up to 1 mA would need $R_f \leq 13\,\text{V}/1\,\text{mA} = 13\,\text{k}\Omega$, which would then convert a 1 $\mu$A signal into only 13 mV. The range and the resolution trade off through the single resistor $R_f$.

### Voltage to current

To make the current depend on a voltage, put the *load* inside the feedback loop. In the non-inverting version, the input voltage $v_{in}$ drives the non-inverting input; a resistor $R$ runs from the inverting input to ground; and the load $R_L$ runs from the output to the inverting input. Negative feedback forces the inverting input to $v_{in}$, so the current through $R$ is $v_{in}/R$. No current enters the op-amp, so the *same* current must flow through the load:

$$
i_L = \frac{v_{in}}{R},\qquad v_{out} = v_{in} + i_LR_L = v_{in}\Big(1 + \frac{R_L}{R}\Big) .
$$

The current does not depend on $R_L$: this is a voltage-controlled current source, with *transconductance* $1/R$ siemens. The price is visible in the second formula. The output must supply $i_LR_L$ *plus* $v_{in}$, so the allowed load resistance is bounded by the output swing. That bound is called the **compliance** limit. In addition, neither end of the load is grounded.

> **Worked example 9.9: compliance of a voltage-to-current converter**
>
> Let $v_{in} = 2.0$ V and $R = 1\,\text{k}\Omega$, so $i_L = 2$ mA. With output limit 13 V (assumed), the load must satisfy $2 + 0.002 R_L \leq 13$, i.e. $R_L \leq 5.5\,\text{k}\Omega$. For $R_L = 4.7\,\text{k}\Omega$ the output is $2 + 9.4 = 11.4$ V, inside the limit. For $R_L = 6.8\,\text{k}\Omega$ the formula would demand $2 + 13.6 = 15.6$ V. The output clips, the virtual short no longer holds, and the current falls below 2 mA.

### The inverting stage as a current source to a load: Problem Set 5

Problem Set 5, Problem 1, looks at an ordinary inverting amplifier that drives a load $R_L$ from its output to ground. Part (a) is the familiar $v_o/v_1 = -R_2/R_1$. Part (b) asks for the current that the op-amp's output must handle. Write $i_1 = v_1/R_1$ for the current in $R_1$; it all passes through $R_2$ (the inverting node is a virtual ground), so $i_2 = i_1$. At the output node this current $i_2$ arrives from $R_2$ and splits between the load, $v_o/R_L$, and the op-amp output pin, $i_3$: $i_2 = i_3 + v_o/R_L$. Hence

$$
i_3 = \frac{v_1}{R_1} - \frac{v_o}{R_L} = \frac{v_1}{R_1} + \frac{R_2}{R_1R_L}v_1 = \frac{v_1}{R_1}\Big(1 + \frac{R_2}{R_L}\Big) .
$$

> **Worked example 9.10: the current the op-amp pin must handle**
>
> Let $R_1 = 10\,\text{k}\Omega$, $R_2 = 40\,\text{k}\Omega$, $R_L = 5\,\text{k}\Omega$ and $v_1 = 1$ V. Then $v_o = -4$ V and $i_1 = 0.1$ mA. The load current is $v_o/R_L = -0.8$ mA (it flows from the ground side up into the output node, because the output is negative). The pin current is $i_3 = 0.1 + 0.8 = 0.9$ mA, and the formula gives $0.1\,\text{mA} \times (1 + 40/5) = 0.9$ mA. The op-amp is *sinking* this current: the output is negative, so the load and the feedback resistor both push current into the output pin.
>
> The gain $-R_2/R_1$ is independent of $R_L$, but the amplifier must carry $i_3$. Halve $R_L$ to 2.5 k$\Omega$ and $i_3$ rises to $0.1\,(1+16) = 1.7$ mA. The ideal-op-amp gain formula is silent about this, and it is the reason every real output has a current limit.

## 9.9 A voltage-controlled current source with a transistor

### The problem

The op-amp-only converter of Section 9.8 is limited by the few milliamps that an op-amp output can supply. To control tens of milliamps or more you add a transistor, and you put the transistor *inside the feedback loop* so that its imperfections are corrected by the op-amp. The course's VCCS handout (class handout, 2007) shows a circuit of this kind with the following stated behaviour. The handout is a text-extracted drawing, so the description of the circuit below is a reading of that drawing plus its five numbered notes.

### The circuit

A PNP transistor (2N3906 in the handout) has its emitter connected to the positive supply $V_{CC} = +15$ V through an emitter resistor $R_E$. The op-amp's output drives the transistor base, and its inverting input senses the emitter voltage. The non-inverting input receives the control voltage $V_{IN}$, which in the drawing is taken from a divider $R_1$ and $R_2$ connected to the +15 V rail (the handout adds that this pair can be a potentiometer). The load $R_L$ is connected between the collector and $-15$ V, and the load current is $I_{out} = I_C$.

### Derivation

1. Negative feedback holds the inverting input at the same voltage as the non-inverting one: the emitter node sits at $V_{IN}$.
2. The voltage across $R_E$ is therefore $V_{CC} - V_{IN}$, the first note in the handout ("Feedback forces $+15\,\text{V} - V_{IN}$ across $R_E$").
3. The emitter current is $I_E = (V_{CC} - V_{IN})/R_E$.
4. The collector current is smaller than the emitter current by the base current: $I_C = I_E - I_B$ and $I_C = \beta_F I_B$, so $I_B = I_C/\beta_F$ and $I_E = I_C(1 + 1/\beta_F)$. Therefore

$$
I_C = \frac{\beta_F}{\beta_F + 1}\,I_E = \frac{\beta_F}{\beta_F + 1}\cdot\frac{V_{CC} - V_{IN}}{R_E} .
$$

The load current does not depend on $R_L$, on the op-amp's output voltage or on the transistor's other parameters, apart from the small factor $\beta_F/(\beta_F + 1)$. The handout's second note says the same: ignoring the op-amp's offset voltage, the only error is the base current. A Darlington transistor (two stages, so an effective $\beta_F$ of the order of the product of the two) or a JFET (whose gate draws essentially no current, so that source and drain currents are equal) reduces or removes the error.

> **Worked example 9.11: the handout's numbers and the compliance limit**
>
> Take $R_E = 100\,\Omega$ and $\beta_F = 100$, so $\beta_F/(\beta_F + 1) = 0.990$.
>
> | $V_{IN}$ | $V_{CC} - V_{IN}$ | $I_E$ | $I_C$ |
> |---|---|---|---|
> | 5 V | 10 V | 100 mA | 99.0 mA |
> | 10 V | 5 V | 50 mA | 49.5 mA |
> | 14 V | 1 V | 10 mA | 9.90 mA |
>
> The handout rounds the first to 99 mA. The error is the same 0.99 % each time, so a one-time calibration (for example the potentiometer) can absorb it.
>
> *Compliance.* Suppose $R_L = 100\,\Omega$ and $V_{IN} = 5$ V. The collector voltage is $-15 + 0.099 \times 100 = -5.10$ V. The emitter is at 5 V, so the emitter-collector voltage is $10.10$ V, ample for a transistor to remain in its active region. If $R_L$ were larger, the collector would rise until it reached a voltage a few tenths of a volt below the emitter. Assuming a minimum emitter-collector voltage of 0.2 V, we need $-15 + 0.099 R_L \leq 5 - 0.2$, so $R_L \leq 19.8/0.099 = 200\,\Omega$. Above 200 $\Omega$ the transistor saturates and the current is no longer set by $V_{IN}$.
>
> *Power.* With $R_L = 100\,\Omega$ the transistor dissipates $10.10\,\text{V} \times 99\,\text{mA} = 1.0$ W. That is more than a small-signal transistor in a TO-92 package such as the 2N3906 is rated for (well under 1 W; check the data sheet), so at this current you would need a power transistor with a heat sink, or a smaller emitter-collector voltage.

<!-- visual:f9-5 -->

The figure draws the circuit with the control voltage and the current paths marked, and plots $I_C$ against $V_{IN}$ for $R_E = 100\,\Omega$: a straight line that falls from 148.5 mA at $V_{IN} = 0$ to 0 at $V_{IN} = 15$ V, with the handout's three points marked.

The third note of the handout is a limitation: this version "does not work" if $V_{IN}$ is an external voltage not referenced to $V_{CC}$. The simple reason is that the current depends on the *difference* $V_{CC} - V_{IN}$, so a ground-referenced source would make the current change whenever the supply changes, and a *larger* $V_{IN}$ gives a *smaller* current.

### Explore: current source and compliance

<!-- visual:i9-2 -->

Vary $V_{IN}$, $R_E$, $\beta_F$ and $R_L$. Watch the collector current stay fixed as $R_L$ increases, and then watch the compliance warning appear at the $R_L$ limit found above.

## 9.10 Problem Set 5 in context

Problem Set 5 (due March 21, 2007) has four problems, each a numbered problem in the course text (Neamen, Chapter 9) that the set refers to without reprinting it. The solution sheet gives the working, and it is enough to reconstruct what each problem tests. Problem 1 is the inverting amplifier with a load, treated in Section 9.8.

**Problem 2** is a two-amplifier difference stage with a gain-setting resistor $R_v$. The solution writes the node equations and the two virtual-short conditions, and eliminates intermediate voltages to obtain

$$
v_o = \frac{2R_2}{R_1}\Big(1 + \frac{R_2}{R_v}\Big)(v_{I2} - v_{I1}) .
$$

The gain of such a circuit is adjusted with the single resistor $R_v$, and it is the difference-amplifier family of Chapter 8. I confirmed this algebra by solving the solution sheet's node equations symbolically (in the verification script), but I could not see the circuit drawing, so I do not draw it here.

**Problem 3** uses two single-op-amp stages driven by the same input, and takes the *difference* of their outputs, the "bridge" arrangement used to double the swing across a load connected between two amplifier outputs. One stage is non-inverting with $R_f = 40\,\text{k}\Omega$ and $R = 12\,\text{k}\Omega$, the other is inverting with $R_f = 30\,\text{k}\Omega$ and $R = 12\,\text{k}\Omega$.

> **Worked example 9.12: the bridge-connected pair (Problem Set 5, Problem 3)**
>
> For an input $v_I = 0.5\sin\omega t$ (the value the solution's numbers imply):
>
> (a) Non-inverting stage: $v_{OB} = (1 + 40/12)\,v_I = 4.3333 \times 0.5\sin\omega t = 2.1667\sin\omega t$.
>
> (b) Inverting stage: $v_{OC} = -(30/12)\,v_I = -2.5 \times 0.5\sin\omega t = -1.25\sin\omega t$.
>
> (c) Across a load between the two outputs: $v_O = v_{OB} - v_{OC} = 2.1667\sin\omega t + 1.25\sin\omega t = 3.417\sin\omega t$.
>
> (d) Gain $= 3.417/0.5 = 6.83$.
>
> The two outputs swing in opposite directions, so the load sees the sum of the two amplitudes. The design is unbalanced because $4.333 \ne 2.5$; Exercise 9.17 asks for the balanced value.

**Problem 4** is a log-ratio amplifier. The solution expresses each first-stage output as $v_{o} = -V_T\ln(i_C/I_S)$, a logarithmic response from a transistor in the feedback path (the log amplifier of Chapter 3 and Chapter 11), with $V_T = 26$ mV. The difference stage has gain $333/20 = 16.65$, so $v_o = 16.65\,V_T \ln\!\big(v_2R_1/(v_1R_2)\big) = 0.4329\ln(\cdot)$. Since $0.4329 \times \ln 10 = 0.9968 \approx 1$, the output is approximately $\log_{10}\!\big(v_2R_1/(v_1R_2)\big)$: one volt per decade of the ratio. The circuit diagram of the problem is not reproduced in the course materials here, so only the algebra is discussed.

## 9.11 Exercises

1. **(Computation)** An ideal integrator has $R_{in} = 20\,\text{k}\Omega$ and $C = 50\,\text{nF}$, with the capacitor initially uncharged. The input is $+0.5$ V for 4 ms and then $-1$ V for 1 ms. Find the output at the end of each interval and the output slope in each interval.
2. **(Concept)** A lossy integrator has $R_{in} = 10\,\text{k}\Omega$, $R_f = 100\,\text{k}\Omega$, $C = 10\,\text{nF}$. Find $f_{HI}$ and the DC gain. Compute the magnitude and the phase lag (ignoring inversion) at 50 Hz, $f_{HI}$, $10 f_{HI}$ and $100 f_{HI}$. At which of these frequencies is the circuit integrating, and what does it do at the others?
3. **(Derivation)** Starting from $Z_f = R_f \parallel 1/(sC)$, derive the lossy-integrator transfer function. Then (a) show that the ratio of actual to ideal magnitude is $k/\sqrt{1+k^2}$ with $k = f/f_{HI}$; (b) find the smallest $k$ that keeps the magnitude error below 1 %; (c) find the $k$ needed for a phase deviation of at most $1^\circ$.
4. **(Computation)** Design a lossy integrator with low-frequency gain $-10$ that integrates at 20 kHz with a lag of at least $85^\circ$, using $C = 47\,\text{nF}$ and 5 % standard resistors. Give $R_f$, $R_{in}$, $R_3$, the lag and the magnitude at 20 kHz.
5. **(Computation)** A differentiator has $R_{in} = 470\,\Omega$, $C = 22\,\text{nF}$, $R_f = 4.7\,\text{k}\Omega$. Find $f_{LO}$, the high-frequency gain in dB, and the highest frequency for differentiation by the one-decade rule. A 500 Hz triangle wave of 4 V peak-to-peak is applied: find the output.
6. **(Concept)** For the circuit of Exercise 5, compare the gain at 1 MHz with and without $R_{in}$ (the ideal differentiator). Explain why the lower value is better for noise.
7. **(Computation)** Design an active low-pass filter with a DC gain of about 8 and a corner of about 1 kHz, using $C_f = 22\,\text{nF}$ and 5 % standard resistors. Report the actual corner and gain, and the magnitude at 5 kHz.
8. **(Computation)** Design an active high-pass filter with a passband gain of about 4 and corner near 150 Hz, using $C_{in} = 220\,\text{nF}$. Report the actual corner and gain, and the magnitude at 30 Hz.
9. **(Application)** A high-pass stage (corner 300 Hz, gain 5) feeds a low-pass stage (corner 2 kHz, gain 5). Treat the corners as exactly 300 Hz and 2 kHz and the stages as not loading each other. Find the overall gain at 30 Hz, 300 Hz, 775 Hz, 2 kHz and 20 kHz, and the phase at 775 Hz.
10. **(Concept)** An integrator has $R_{in} = 10\,\text{k}\Omega$, $C = 10\,\text{nF}$ and an op-amp input offset of 1 mV. How fast does its output ramp, and how long until it reaches 13 V? Then add $R_f = 1\,\text{M}\Omega$ across the capacitor: what is the output offset, and what is the new corner frequency?
11. **(Computation)** A current-to-voltage converter has $R_f = 100\,\text{k}\Omega$. Find the output for 40 $\mu$A, the largest input current before clipping at 13 V, and the output for 1 $\mu$A. What $R_f$ allows a full scale of 1 mA?
12. **(Computation)** A non-inverting voltage-to-current converter has $R = 1.5\,\text{k}\Omega$ and $v_{in} = 3$ V. Find the load current, the largest load resistance for a 13 V output limit, and the output voltage when $R_L = 6.8\,\text{k}\Omega$ (and what it means).
13. **(Computation)** In the transistor VCCS, $R_E = 47\,\Omega$, $\beta_F = 150$ and $V_{CC} = 15$ V. Find $I_E$ and $I_C$ for $V_{IN} = 8$ V, and the $V_{IN}$ that gives $I_C = 50$ mA.
14. **(Concept)** For $\beta_F = 100$ find the fractional error of $I_C$ relative to $I_E$, and compare it with a Darlington pair of effective $\beta_F = 5000$. Why does a JFET remove the error?
15. **(Application)** For the VCCS of Worked example 9.11 ($R_E = 100\,\Omega$, $\beta_F = 100$) with $V_{IN} = 10$ V, find the largest load resistance for a minimum emitter-collector voltage of 0.2 V.
16. **(Application)** In Problem Set 5, Problem 1 circuit with $R_1 = 10\,\text{k}\Omega$, $R_2 = 40\,\text{k}\Omega$ and $v_1 = 1$ V, what is the smallest load resistor for which the op-amp output pin must handle no more than 5 mA?
17. **(Derivation)** In the bridge of Worked example 9.12, choose $R_f$ of the inverting stage (with its input resistor still 12 k$\Omega$) so that the two halves have the same gain magnitude. What is the overall gain, and how does it compare with 6.83?
18. **(Derivation)** A symmetric $\pm 1$ V square wave of period $T$ drives an ideal inverting integrator. (a) Show that the output is a triangle with peak $T/(4R_{in}C)$. (b) With $R_{in}C = 100\,\mu\text{s}$ and $T = 1$ ms, find the amplitudes of the fundamental and third harmonics of the input and output, and check that the output harmonics follow $1/n^2$.
19. **(Derivation)** Derive the steady-state peak $K\tanh(T/4\tau)$ of the lossy integrator's output for a $\pm 1$ V square wave, where $K = R_f/R_{in}$ and $\tau = R_fC$. Evaluate it for $K = 10$ at $k = f/f_{HI} = 1$ and compare with the ideal-integrator peak.

### Solutions

> **Solution 9.1**
>
> $R_{in}C = 20\,000 \times 50\times 10^{-9} = 1$ ms. Slope $= -v_{in}/(R_{in}C)$. In the first interval it is $-0.5/0.001 = -500$ V/s, so after 4 ms the output is $-500 \times 0.004 = -2.0$ V. In the second interval the slope is $+1/0.001 = +1000$ V/s; after 1 ms the output changes by $+1.0$ V to $-1.0$ V.

> **Solution 9.2**
>
> $f_{HI} = 1/(2\pi \times 100\,000 \times 10^{-8}) = 159.15$ Hz. DC gain: $-R_f/R_{in} = -10$. Magnitude $= 10/\sqrt{1+k^2}$, lag $= \arctan k$.
>
> At 50 Hz, $k = 0.3142$: magnitude 9.54, lag $17.4^\circ$. At $f_{HI}$: magnitude 7.071, lag $45^\circ$. At $10f_{HI} = 1591.5$ Hz: magnitude 0.995, lag $84.29^\circ$. At $100f_{HI} = 15\,915$ Hz: magnitude 0.1000 (more precisely 0.099995), lag $89.43^\circ$.
>
> The circuit integrates at the last two frequencies (and the ideal integrator magnitude $1/(\omega R_{in}C)$ at 1591.5 Hz is 1.000, so 0.995 is within 0.5 %). At 50 Hz it behaves as an inverting amplifier of gain about $-10$ with a small lag; at $f_{HI}$ it is neither.

> **Solution 9.3**
>
> With $Z_f = R_f/(1 + sR_fC)$ and $Z_{in} = R_{in}$, $H = -Z_f/Z_{in} = -(R_f/R_{in})/(1 + sR_fC)$, and $sR_fC = jf/f_{HI}$.
>
> (a) Actual magnitude $(R_f/R_{in})/\sqrt{1+k^2}$; ideal magnitude $1/(\omega R_{in}C) = (R_f/R_{in})/(\omega R_fC) = (R_f/R_{in})/k$. Ratio $= k/\sqrt{1+k^2}$.
>
> (b) $k/\sqrt{1+k^2} \geq 0.99$ means $k^2 \geq 0.9801(1+k^2)$, so $k^2 \geq 0.9801/0.0199 = 49.25$ and $k \geq 7.02$.
>
> (c) The phase deviation is $\arctan(1/k) \leq 1^\circ$, so $k \geq 1/\tan 1^\circ = 57.29$.

> **Solution 9.4**
>
> $k \geq \tan 85^\circ = 11.43$ at 20 kHz gives $f_{HI} \leq 1750$ Hz and $R_f \geq 1/(2\pi \times 1750 \times 47\times 10^{-9}) = 1935\,\Omega$. Choose $R_f = 2.2\,\text{k}\Omega$: $f_{HI} = 1539.2$ Hz, $k = 12.99$. Then $R_{in} = 2200/10 = 220\,\Omega$ and $R_3 = 2200\parallel 220 = 200\,\Omega$ (a standard value). Lag $= \arctan 12.99 = 85.60^\circ$. Magnitude $= 10/\sqrt{1 + 12.99^2} = 0.7673$ ($-2.30$ dB).

> **Solution 9.5**
>
> $f_{LO} = 1/(2\pi \times 470 \times 22\times 10^{-9}) = 15.39$ kHz. High-frequency gain $= 4700/470 = 10$, or 20 dB. Differentiation: $f \leq 1.539$ kHz. The triangle has period 2 ms and rises 4 V in 1 ms, so the slope is $\pm 4000$ V/s. The output is $-R_fC \times \text{slope}$ with $R_fC = 4700 \times 22\times 10^{-9} = 103.4\,\mu\text{s}$: $\mp 0.4136$ V, a square wave of 0.827 V peak-to-peak. The frequency 500 Hz is $k = 0.0325$ of $f_{LO}$, so the magnitude error is $1 - 1/\sqrt{1 + 0.0325^2} = 0.05\%$.

> **Solution 9.6**
>
> Without $R_{in}$: $|H| = \omega CR_f = 2\pi \times 10^6 \times 22\times 10^{-9} \times 4700 = 649.7$ (56.3 dB). With $R_{in}$: $|H| = 649.7/\sqrt{1 + (2\pi \times 10^6 \times 22\times 10^{-9}\times 470)^2} = 649.7/\sqrt{1 + 64.97^2} = 9.999$, essentially the ceiling $R_f/R_{in} = 10$. The gain at 1 MHz is 65 times smaller with $R_{in}$, so wideband noise that would be amplified by hundreds is amplified by only 10.

> **Solution 9.7**
>
> $R_f = 1/(2\pi \times 1000 \times 22\times 10^{-9}) = 7.234\,\text{k}\Omega$, nearest standard value 7.5 k$\Omega$: $f_c = 1/(2\pi \times 7500 \times 22\times 10^{-9}) = 964.6$ Hz. $R_{in} = 7500/8 = 937.5\,\Omega$, nearest standard 910 $\Omega$: $K = 7500/910 = 8.242$ (18.32 dB). At 5 kHz, $k = 5.183$ and $|H| = 8.242/\sqrt{1 + 5.183^2} = 1.561$.

> **Solution 9.8**
>
> $R_{in} = 1/(2\pi \times 150 \times 220\times 10^{-9}) = 4.823\,\text{k}\Omega$; use 4.7 k$\Omega$: $f_c = 153.9$ Hz. $R_f = 4 \times 4.7\,\text{k}\Omega = 18.8\,\text{k}\Omega$; use 18 k$\Omega$: $K = 18/4.7 = 3.830$ (11.66 dB). At 30 Hz, $k = 0.1949$: $|H| = 3.830 \times 0.1949/\sqrt{1 + 0.1949^2} = 0.7327$.

> **Solution 9.9**
>
> For the high-pass stage with $k_1 = f/300$: $5k_1/\sqrt{1+k_1^2}$. For the low-pass stage with $k_2 = f/2000$: $5/\sqrt{1+k_2^2}$. Multiply.
>
> 30 Hz: high-pass $0.4975$, low-pass $4.9994$, product $2.487$ (7.91 dB). 300 Hz: $3.5355 \times 4.9447 = 17.48$ (24.85 dB). 775 Hz: $4.663 \times 4.662 = 21.74$ (26.74 dB). 2 kHz: $4.9447 \times 3.5355 = 17.48$ (24.85 dB). 20 kHz: high-pass $4.9994$, low-pass $0.4975$, product $2.487$ (7.91 dB).
>
> Phase at 775 Hz: the high-pass stage leads by $\arctan(300/775) = 21.16^\circ$ and the low-pass stage lags by $\arctan(775/2000) = 21.18^\circ$, so the total is $-0.02^\circ$, essentially $0^\circ$ (the two inversions cancel). The centre gain 21.74 is below the ideal product 25 because the skirts overlap.

> **Solution 9.10**
>
> Ramp: an offset $V_{os}$ across $R_{in}$ drives current $V_{os}/R_{in}$ into $C$, so $dv/dt = V_{os}/(R_{in}C) = 0.001/10^{-4} = 10$ V/s. Time to 13 V: 1.3 s. With $R_f = 1\,\text{M}\Omega$, the DC behaviour is a non-inverting amplifier of the offset: output offset $= V_{os}(1 + R_f/R_{in}) = 1\,\text{mV} \times 101 = 101$ mV. The corner is $1/(2\pi \times 10^6 \times 10^{-8}) = 15.9$ Hz.

> **Solution 9.11**
>
> $v_{out} = -R_fi = -100\,000 \times 40\times 10^{-6} = -4.0$ V. Largest current: $13/100\,000 = 130\ \mu\text{A}$. For 1 $\mu$A: $-0.1$ V. For a 1 mA full scale at 13 V: $R_f = 13\,\text{V}/1\,\text{mA} = 13\,\text{k}\Omega$.

> **Solution 9.12**
>
> $i_L = 3/1500 = 2$ mA. Output $= 3 + 0.002R_L \leq 13$, so $R_L \leq 5.0\,\text{k}\Omega$. For 6.8 k$\Omega$ the required output is $3 + 13.6 = 16.6$ V, above the 13 V limit: the output clips and the current is no longer 2 mA.

> **Solution 9.13**
>
> $I_E = (15 - 8)/47 = 148.94$ mA; $I_C = I_E \times 150/151 = 147.95$ mA. For $I_C = 50$ mA: $I_E = 50 \times 151/150 = 50.333$ mA, the voltage across $R_E$ is $0.050333 \times 47 = 2.366$ V, so $V_{IN} = 15 - 2.366 = 12.634$ V.

> **Solution 9.14**
>
> Error $= 1/(\beta_F + 1) = 1/101 = 0.990\,\%$. For $\beta_F = 5000$: $1/5001 = 0.020\,\%$. At $I_E = 100$ mA these are 0.99 mA and 0.02 mA. A JFET's gate draws essentially no current, so its source current equals its drain current exactly; the base-current term disappears.

> **Solution 9.15**
>
> $I_C = 0.0495$ A. The emitter is at 10 V; the collector voltage is $-15 + 0.0495 R_L$, and must not exceed $10 - 0.2 = 9.8$ V. So $R_L \leq 24.8/0.0495 = 501\,\Omega$.

> **Solution 9.16**
>
> $i_3 = (v_1/R_1)(1 + R_2/R_L) = 0.1\,\text{mA}\,(1 + 40\,000/R_L) \leq 5$ mA, so $40\,000/R_L \leq 49$, $R_L \geq 816\,\Omega$.

> **Solution 9.17**
>
> Equal magnitude: $R_f/12\,\text{k}\Omega = 1 + 40/12 = 4.3333$, so $R_f = 52\,\text{k}\Omega$ (a 5 % series has 51 k$\Omega$, giving 4.25). The overall gain is $2 \times 4.3333 = 8.667$, against 6.83 for the unbalanced pair; the load swing rises from 3.417 V to 4.333 V peak for a 0.5 V input amplitude.

> **Solution 9.18**
>
> (a) During the positive half-period the output slope is $-1/(R_{in}C)$ for a time $T/2$, a change of $-T/(2R_{in}C)$; in the negative half-period it rises by the same amount, so the output is a triangle of peak-to-peak value $T/(2R_{in}C)$. Its DC level is set by the initial condition (Worked example 9.1); taking the centred case with no DC component, the output swings between $\pm T/(4R_{in}C)$: a triangle of that peak.
>
> (b) $\omega_1R_{in}C = 2\pi \times 1000 \times 10^{-4} = 0.6283$. The input harmonics are $4/\pi = 1.2732$ and $4/(3\pi) = 0.4244$. The outputs are divided by $n\omega_1R_{in}C$: the fundamental is $1.2732/0.6283 = 2.026$ V and the third harmonic $0.4244/(3 \times 0.6283) = 0.2251$ V. The ratio is $0.2251/2.026 = 1/9$, which is $1/n^2$ for $n = 3$. The peak check: $(8/\pi^2) \times 2.5 = 2.026$.

> **Solution 9.19**
>
> In the $+1$ V half-period the output satisfies $\tau\,dv/dt = -K - v$, whose solution is $v(t) = -K + (v_0 + K)e^{-t/\tau}$, where $v_0$ is the value at the start. In the steady state the value at the end of the half-period ($t = T/2$) is $-v_0$: $-K + (v_0 + K)e^{-a} = -v_0$ with $a = T/(2\tau)$. Then $v_0(1 + e^{-a}) = K(1 - e^{-a})$, so $v_0 = K\tanh(a/2) = K\tanh(T/4\tau)$. With $T/\tau = 2\pi/k$: $T/(4\tau) = \pi/(2k)$, and at $k = 1$ it is $\pi/2$. So the peak is $10\tanh(1.5708) = 9.172$ V. The ideal integrator would give $K\pi/(2k) = 15.71$ V, which is impossible because the output cannot exceed the DC gain $K = 10$: the lossy circuit is not integrating at $k = 1$.

## 9.12 Summary

The inverting amplifier generalises to $v_{out}/v_{in} = -Z_f/Z_{in}$. A capacitor in the feedback path gives an integrator, and a capacitor in the input path gives a differentiator. Each ideal circuit is only a limit: the ideal integrator has infinite DC gain and drifts into saturation on any offset, and the ideal differentiator has gain that rises without bound. The practical versions add one resistor. That resistor turns each circuit into a first-order active filter, and it defines the region where the calculus works: $f \geq 10 f_{HI}$ for the lossy integrator and $f \leq f_{LO}/10$ for the differentiator, where magnitude is within 0.5 % and phase within $5.7^\circ$ of ideal.

What to remember:

- Lossy integrator: $H = -(R_f/R_{in})/(1 + jf/f_{HI})$, with $f_{HI} = 1/(2\pi R_fC)$; integrates above about $10 f_{HI}$ and is a low-pass filter of gain $R_f/R_{in}$.
- Differentiator: $H = -(R_f/R_{in})(jf/f_{LO})/(1 + jf/f_{LO})$, with $f_{LO} = 1/(2\pi R_{in}C)$; differentiates below about $f_{LO}/10$ and is a high-pass filter.
- Square wave to triangle and back is a statement about harmonic amplitudes: integration turns $1/n$ into $1/n^2$.
- Choose $R_3$ equal to the DC resistance at the inverting input.
- Current to voltage is $v_{out} = -R_fi_{in}$; voltage to current puts the load in the feedback loop and is bounded by compliance.
- The VCCS forces $V_{CC} - V_{IN}$ across $R_E$, so $I_C = \beta_F/(\beta_F + 1)\,(V_{CC} - V_{IN})/R_E$ for any load inside the compliance range.

## Sources

- MIT OpenCourseWare, 6.101 Introductory Analog Electronics Laboratory, Spring 2007, https://ocw.mit.edu/courses/6-101-introductory-analog-electronics-laboratory-spring-2007/ (instructor Ron Roscoe; course materials).
- Class handouts: Differentiator / Integrator Insights; High-Pass Filter Basics (Differentiator); Low-Pass Filter Basics (Integrator); Voltage-Controlled Current Source (VCCS).
- Laboratory No. 4, Experiment 4: Integrators, filters, etc.
- Problem Set 5 and Problem Set 5 solutions (Exercises 9.16 and 9.17 and Section 9.10 are adapted from Problems 1 and 3; Problem 2 and Problem 4 results are reported from the solution sheet).
- Quiz 2 review sheet (integrator, differentiator and compensation-resistor rules).
- Supplementary, not from the course: the current-to-voltage converter, the non-inverting voltage-to-current converter and the bias-current discussion in Sections 9.6 and 9.8 are author-built standard circuits.
