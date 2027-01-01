## 8.1 Circuits that remember

Every circuit in the first seven chapters of this book was *forgetful*. A resistor network, an amplifier, a logic gate built from MOSFET switches: change the input and, apart from the small delay of Chapter 7, the output follows at once. Ask such a circuit "what is your output now?" and you only need to know what is being applied to it now. Its past has no say.

Real machines cannot work that way. A calculator that adds a column of numbers must hold the running total while you type the next number. A computer must hold a program, a picture, a file. Even a single decision "I have seen the button pressed" needs something that outlasts the press. Computation needs, in the words of the lecture, two ingredients: *combinational logic* (the forgetful gates of Chapter 3) and *memory*.

The surprise of this chapter is that you already own the hardware for memory. The capacitor of Chapter 7 holds a voltage. If you charge it, disconnect it, and come back later, the voltage is still there (nearly). A single capacitor behind a switch is already a one-bit memory, and the same device, with a MOSFET as the switch, is the storage cell of the dynamic RAM in every computer.

The chapter then follows one idea through three stages.

1. **State.** What exactly is the "memory" of a capacitor? We make this precise as the idea of *state*, and use it to split any response into a part due to the stored past and a part due to the present input (Section 8.2).
2. **Digital memory.** We turn the capacitor into a bit, find out how long the bit survives, and then use feedback to make it survive indefinitely (Sections 8.3 and 8.4).
3. **A second kind of memory.** The inductor stores energy in a magnetic field, and its natural state variable is a current rather than a voltage (Sections 8.5 to 8.8). Put an inductor and a capacitor together and each one's memory feeds the other: the circuit oscillates, a behaviour that no circuit with a single storage element can show (Sections 8.9 to 8.11).

The last section explains why a real logic circuit sometimes "rings" and why the lecturer called these oscillations a real problem. The damping that makes them die out is the subject of Chapter 9.

Notation. A lower-case letter, such as $v_C(t)$ or $i_L(t)$, is a quantity that varies in time (the subscript only names the element or terminal). An upper-case letter, such as $V_I$ or $I_0$, is a constant; $V_I$ is a constant input level. $v_C(0)$ is the capacitor voltage at the instant $t = 0$, and $\tau$ ("tau") is a time constant. We use the associated reference convention of Chapter 1: the current enters the positive terminal of the element.

## 8.2 State: the summary of the past that predicts the future

### The real problem

Suppose a capacitor $C$ is driven through a resistor $R$ by a voltage source $v_I(t)$, as in Chapter 7. The source jumps to a constant $V_I$ at $t = 0$ and stays there. You want $v_C(t)$ for every $t \ge 0$. What must you know about the past?

Chapter 7 gave the answer, which we restate. For $t \ge 0$:

$$
v_C(t) = V_I + \big(v_C(0) - V_I\big)\,e^{-t/RC}.
$$

Read this formula as a question about information. The right-hand side contains $V_I$ (the input from $t = 0$ on), $R$ and $C$ (properties of the circuit) and one number from the past, $v_C(0)$. It does not contain how $v_I$ behaved before $t = 0$, whether the capacitor was charged slowly or in a single burst, or for how long. Everything that happened earlier and that still matters has been squeezed into one number.

### Definition

> **Key idea: state**
>
> The **state** of a circuit at time $t_0$ is the smallest summary of its past that, together with the inputs from $t_0$ onwards, determines its behaviour from $t_0$ onwards. The variables that make up the summary are the **state variables**.

The lecture states it as the "summary of all inputs that are relevant to predicting the future" (6.002, Lecture 14). Two circuits with the same state and the same future input behave identically from then on, however different their histories were.

### The state variable of a capacitor

What is actually stored on a capacitor? The physical quantity is the charge $q$. For a linear capacitor $q = C v_C$, with $C$ a constant. Since the relation is one-to-one, knowing the voltage is exactly as good as knowing the charge, so the voltage $v_C$ is also a state variable. Chapter 7's rule that a capacitor voltage cannot jump (a jump would need an infinite current, since $i = C\,dv_C/dt$) can now be read as a statement about state: the state cannot change instantaneously unless an impulse of current is applied.

The inductor will have its own state variable, found in Section 8.5.

### Zero-state and zero-input responses

Linear circuits allow a very useful split. Two special cases of the formula above are of interest.

- The **zero-state response (ZSR)** is the response to an input when the initial state is zero: $v_C(0) = 0$. It answers: "what does the input alone do?"
- The **zero-input response (ZIR)** is the response with no input, $V_I = 0$, starting from a given initial state. It answers: "how does the stored past relax away?"

For the RC circuit with a step input:

$$
v_{C,\text{ZSR}}(t) = V_I - V_I e^{-t/RC}, \qquad v_{C,\text{ZIR}}(t) = v_C(0)\,e^{-t/RC}.
$$

Add them:

$$
v_{C,\text{ZSR}} + v_{C,\text{ZIR}} = V_I - V_I e^{-t/RC} + v_C(0) e^{-t/RC} = V_I + \big(v_C(0) - V_I\big)e^{-t/RC},
$$

which is exactly the full response. That is no accident. The circuit equation $RC\,dv_C/dt + v_C = v_I$ is *linear*, so if $v_1$ solves it for input $v_{I1}$ and initial value $a_1$, and $v_2$ solves it for input $v_{I2}$ and initial value $a_2$, then $v_1 + v_2$ solves it for input $v_{I1} + v_{I2}$ and initial value $a_1 + a_2$. Take the first problem to be (input $v_I$, initial value $0$) and the second to be (input $0$, initial value $v_C(0)$): their sum is the problem we want.

> **Key idea: decomposition of the response**
>
> For a linear circuit, total response = zero-state response + zero-input response. The first is driven only by the input, the second only by the stored state. The lecture notes that the usefulness of the split is that it decouples the initial conditions from the response to the input, which matters because inputs are not always steps (a ramp or an impulse works just as well).

> **Worked example 8.1: two histories, one future**
>
> A circuit has $R = 2\ \text{k}\Omega$ and $C = 5\ \mu\text{F}$, so $\tau = RC = 2000 \times 5\times10^{-6} = 10$ ms. At $t = 0$ the input steps to $V_I = 6$ V. Two students discharge the capacitor to $2$ V before the experiment. Student A drained it slowly over a minute; student B overshot to $9$ V a second before and then pulled it down to $2$ V with a quick discharge. Do their futures differ?
>
> No. Both have state $v_C(0) = 2$ V, and the future depends on nothing else:
>
> $v_C(t) = 6 + (2 - 6)e^{-t/10\,\text{ms}} = 6 - 4e^{-t/10\,\text{ms}}\ \text{V}.$
>
> Split it up. The ZSR is $6 - 6e^{-t/10\,\text{ms}}$ and the ZIR is $2e^{-t/10\,\text{ms}}$. At $t = 10$ ms, one time constant: $e^{-1} = 0.3679$, so $v_C = 6 - 4(0.36788) = 4.5285$ V; the ZSR is $6(1 - 0.36788) = 3.7927$ V and the ZIR is $2(0.36788) = 0.7358$ V, and $3.7927 + 0.7358 = 4.5285$. At $t = 20$ ms, $e^{-2} = 0.1353$, so $v_C = 5.459$ V.
>
> Sanity check: at $t = 0$ the ZSR is $0$ and the ZIR is $2$ V, summing to the state $2$ V; as $t \to \infty$ the ZIR vanishes and the ZSR tends to $V_I = 6$ V.

<!-- visual:f8-1 -->

The figure shows the three curves of Worked example 8.1 together. Notice that the ZIR (decaying from 2 V to zero) and the ZSR (rising from 0 to 6 V) are each simple exponentials with the same time constant, and that the full response is their point-by-point sum. The state, 2 V at $t = 0$, is the only thing the full curve inherits from the past.

## 8.3 A capacitor as a one-bit memory

### The abstraction

What do we want from a memory element? Treat it as a black box with a data input $d_{IN}$, a control input *store* and an output $d_{OUT}$. While *store* is high (logic 1) the cell looks at $d_{IN}$. When *store* goes low it keeps whatever it saw, and shows it at $d_{OUT}$ no matter what $d_{IN}$ does afterwards, until the next store pulse. The lecture's picture is a camera: the shutter button is *store*, and the photograph is what it holds. Two further requirements are easy to forget. The cell must keep the value for as long as needed (in principle forever), and it must be *undisturbable*: wiggling the output must not flip the stored value, because in a real chip millions of neighbouring cells switch all the time.

### First attempt: a switch and a capacitor

Here is the simplest circuit that could possibly work. A switch controlled by *store* connects $d_{IN}$ to a capacitor $C$. The capacitor's top plate is the **storage node**, and $d_{OUT}$ is read from it. Let the supply be 5 V.

- With *store* = 1 the switch is closed and the capacitor charges to $d_{IN}$. Put $d_{IN} = 5$ V and the capacitor reaches 5 V; put $d_{IN} = 0$ V and it discharges to $0$.
- With *store* = 0 the switch is open, no current can enter or leave the capacitor through it, and the charge $q = Cv_C$ stays where it is.

What is stored is charge. What we see is the voltage that the charge produces. In a dynamic RAM (DRAM), the standard memory in every computer and of which, as the lecturer notes, there are close to a billion cells on a chip, the switch is simply replaced by a MOSFET: high gate voltage means a small on-resistance $R_{ON}$ and the capacitor is connected; gate below threshold means open.

### Writing: the store pulse must be long enough

While *store* = 1 the circuit is an RC circuit with time constant $R_{ON}C$ (strictly $R_{ON}$ in parallel with the load, but $R_{ON}$ is far smaller). The new value reaches the node only if the pulse lasts long enough. A capacitor starting at 0 V and driven to 5 V needs a time $t$ satisfying $5(1 - e^{-t/R_{ON}C}) \ge V_{OH}$, so $t \ge R_{ON}C\ln\!\big(5/(5 - V_{OH})\big)$. In practice the store pulse is much longer than $R_{ON}C$, a few time constants, which is the condition quoted in the lecture.

### Reading and holding: the stored value leaks away

The "forever" is the problem. Whatever reads the node has some resistance to ground: call the load $R_L$. With the switch open, the capacitor discharges through $R_L$. This is a zero-input response! Starting from $v_C(0) = 5$ V,

$$
v_C(t) = 5\,e^{-t/R_LC}.
$$

The stored 1 is only good while $v_C$ is above $V_{OH}$, the static discipline's lower limit for a valid high *output* (Chapter 3): the node is the cell's output, and the lecture uses this threshold, which is a little stricter than the receiving gate's $V_{IH}$. Call the time at which $v_C$ crosses $V_{OH}$ the **retention time** $T$. Setting $5e^{-T/R_LC} = V_{OH}$ and taking logarithms:

$$
e^{-T/R_LC} = \frac{V_{OH}}{5} \quad\Longrightarrow\quad -\frac{T}{R_LC} = \ln\frac{V_{OH}}{5} \quad\Longrightarrow\quad T = -R_LC\,\ln\frac{V_{OH}}{5} = R_LC\,\ln\frac{5}{V_{OH}}.
$$

Since $V_{OH} < 5$ V the logarithm of $V_{OH}/5$ is negative and $T$ is positive. This is the lecture's formula. The memory is good for $t < T$ and unreliable afterwards. Notice the strategy: *bigger $R_LC$ means longer memory*, which is why the next step is to get the load resistance as large as possible.

> **Worked example 8.2: how long does the demonstration remember?**
>
> The lecture demonstration used a capacitor of 20,000 $\mu$F and a resistor of 100 $\Omega$ to imitate the load. So $\tau = R_LC = 100 \times 0.02 = 2$ s. Take $V_{OH} = 2.5$ V, the value the lecturer assumed for the demonstration ("I don't know what it is for this case, 2.5"). Then
>
> $T = 2\ln\frac{5}{2.5} = 2\ln 2 = 1.386\ \text{s}.$
>
> The lecturer estimated this as "about a second", the exact value being slightly longer, consistent with the statement that it "lasts about one second" and "a little longer".
>
> Now an on-chip version. Take the storage capacitor $C = 1$ pF, a buffer input resistance $R_{IN} = 2\ \text{G}\Omega$ and $V_{OH} = 3.5$ V. Then $\tau = 2\times10^{9}\times10^{-12} = 2$ ms and
>
> $T = 2\ \text{ms}\times\ln\frac{5}{3.5} = 2\ \text{ms}\times0.3567 = 0.713\ \text{ms}.$
>
> To write a 1, with $R_{ON} = 10\ \text{k}\Omega$: $R_{ON}C = 10^4\times10^{-12} = 10$ ns. The node reaches $V_{OH}$ after $10\ \text{ns}\times\ln(5/1.5) = 12.0$ ns, and a 50 ns pulse takes it to $5(1 - e^{-5}) = 4.966$ V. The writing time (nanoseconds) is about 60,000 times shorter than the retention time (sub-millisecond): that gap is what makes the scheme usable.

### Making the load resistance huge: the buffer

To raise $R_LC$ we insert a **buffer** between the storage node and whatever reads it. A buffer here is two inverters in series (the second restores the polarity, so that storing a 1 still produces a 1). What the node now sees is the input resistance $R_{IN}$ of the first inverter, not the load. A MOSFET gate draws almost no current, so $R_{IN}$ is enormous; the lecture quotes values of the order of 1 G$\Omega$ together with storage capacitances from about 1 fF to 1 pF. Those give $R_{IN}C$ between 1 $\mu$s and 1 ms (the lecture says between 1 millisecond and 1 microsecond, and that DRAMs aim at milliseconds). The retention time is then

$$
T = R_{IN}C\ln\frac{5}{V_{OH}} \quad\text{with}\quad R_{IN} \gg R_L.
$$

Better, but "still not perfect": the charge still leaks. The remedy in a DRAM is extra circuitry that periodically reads the node and rewrites it before time $T$ runs out, a **refresh**, which is why the memory is called *dynamic*. Your laptop's DRAM is refreshed continuously, on the scale of a millisecond.

<!-- visual:i8-1 -->

In the interactive, set the storage capacitor and the load resistance, then press "store 1". The green curve is the node voltage during the write; after the store pulse it decays. Drag the refresh interval below the retention time $T$ (marked by the vertical line where the curve meets $V_{OH}$) and watch the bit survive indefinitely; push it beyond $T$ and the bit is lost. Notice that the same value of $T$ results from many combinations of $R_L$ and $C$: only their product matters.

## 8.4 From leaky to static: feedback, decoupling and memory arrays

### Closing a loop around the buffer

Refresh can be done with a second kind of circuit that needs no clock. Take the buffered output, which is a valid 1 whenever the node is still above $V_{OH}$, and feed it back to the storage node through a second switch. This switch must be closed exactly when the input switch is open, so it is controlled by the complement of *store*. Now the picture is:

- *store* = 1: $d_{IN}$ is connected to the capacitor and the feedback path is open. The cell samples the input.
- *store* = 0: the input is disconnected and the feedback path is closed. The buffer's valid 1 recharges the capacitor continuously, replacing the charge that leaks, so the node stays high.

The demonstration of Lecture 14 showed this live. With the feedback path disconnected the LED indicating the output went out after about a second, because the stored charge leaked through a parallel resistor. With the feedback connected the output stayed on, a bit dimmer at one stage but valid. The lecturer's summary: "we've created a static memory". It holds its value as long as the circuit is powered, with no refresh needed. It is static, not dynamic.

This is the first example of **feedback** in the book: the output of a gate is connected back to its own input. Notice what feedback achieves. The buffer is a restoring element (Chapter 3): it maps any input above its threshold to a clean 1 and any input below to a clean 0. A loop made of restoring elements has two stable resting states, one with the node high and the other with it low, and any small disturbance is pushed back toward whichever state the loop is in. A circuit with exactly two stable states is called **bistable**. A bistable cell of this kind, which follows $d_{IN}$ while *store* is high and holds its value while *store* is low, is called a **latch**. Chapter 12 returns to feedback in greater depth.

### The problem with that circuit, and the fix

The circuit of the previous paragraph still has a flaw. If the output node is touched by something external, for example by loading it or driving it from outside, that disturbance is fed straight back into the storage node and can flip the stored bit. The lecturer demonstrated exactly that by bringing a finger close to the output: the state flipped. This violates the "undisturbable" requirement.

The cure is *decoupling*: add another buffer so that the output of the cell is taken after the feedback loop, not from the loop itself. The loop (storage node, buffer, feedback switch) is now private. The external world sees only the extra buffer's output, and whatever happens at $d_{OUT}$ cannot reach the node. In the demonstration the output could be disturbed freely and, "nothing happens up there", even when the stored state was changed. The slide sequence reads: first attempt (leaks), second attempt (buffer, longer retention), third attempt (buffer plus refresh path: external value can influence the storage node, does not work), fourth attempt (buffer plus *decoupled* refresh: works).

<!-- visual:f8-2 -->

The figure shows the four attempts as block diagrams. In each, follow the path from $d_{IN}$ to the capacitor and the path that the stored value takes to $d_{OUT}$. Notice that attempt 3 differs from attempt 4 only in where the output wire is attached; that single wire is the difference between a memory that can be corrupted from outside and one that cannot.

> **Warning: a cell is not a sealed fact of physics**
>
> Every statement in this section assumes that the inverters always restore, which requires them to be powered and the stored level to remain on the right side of their threshold. Real static memories need careful design of the loop's gain, and store pulses several times longer than $R_{ON}C$ so that the node is fully written before the feedback path closes (in production cells, where input and feedback overlap, the write must also overpower the loop). The first-principles model here shows why feedback holds a bit; it does not size a production memory cell.

### Many bits: a memory array

One cell holds one bit. To hold many we place many cells side by side and need a way to say which of them should listen when *store* goes high. The lecture's example is a 4-bit memory. A **decoder** turns a 2-bit address $(a_0, a_1)$ into four select lines $A, B, C, D$ of which exactly one is high:

| $a_0$ | $a_1$ | A | B | C | D |
|---|---|---|---|---|---|
| 0 | 0 | 1 | 0 | 0 | 0 |
| 0 | 1 | 0 | 1 | 0 | 0 |
| 1 | 0 | 0 | 0 | 1 | 0 |
| 1 | 1 | 0 | 0 | 0 | 1 |

The common input *IN* goes to every cell's $d_{IN}$. Each cell's *store* is the logical AND of the global *store* with its own select line. When *store* rises, only the selected cell has its AND output high, so only that cell looks at $d_{IN}$ and stores it. The other three keep their old bits. This is exactly the AND gate of Chapter 3 used as an enable. Following this simple arrangement, the lecture concludes, one can build "incredibly large memory systems": with $n$ address lines the decoder needs $2^n$ select lines, one per cell.

> **Worked example 8.3: reading a decoder**
>
> A 4-cell memory holds $(A, B, C, D) = (1, 0, 1, 1)$. The address lines are set to $(a_0, a_1) = (0, 1)$, $d_{IN} = 0$, and *store* is pulsed high. Which cell changes?
>
> From the table, the address $(0, 1)$ selects line B. Cell B's *store* input is $1 \wedge 1 = 1$ (the AND of the global store and its select line); the others see $1 \wedge 0 = 0$. Cell B therefore samples $d_{IN} = 0$ and the memory becomes $(1, 0, 1, 1)$. Since cell B already held 0 here, nothing visible changed: store a 1 instead and B would flip to 1, with A, C and D untouched.

## 8.5 The inductor: a second kind of memory

### Why we need another element

The same lecture that closes our memory story opens a second one. Every wire carrying current has an associated *inductance*, and so does a deliberately built coil. The element law of the capacitor links current to the *rate of change of voltage*. Nature provides an element with the mirror-image law, linking voltage to the *rate of change of current*: the inductor.

### Definition and notation

An ideal **inductor** of inductance $L$ (unit: the henry, H, equal to 1 V·s/A) has the element law

$$
v_L(t) = L\,\frac{di_L}{dt}, \qquad\text{equivalently}\qquad i_L(t) = \frac{1}{L}\int_{-\infty}^{t} v_L(t')\,dt'.
$$

Here $v_L$ is the voltage across the inductor and $i_L$ the current through it, with the associated reference convention (current enters the positive terminal). The second form follows from the first by integrating both sides from $-\infty$ to $t$ and dividing by $L$, with the convention that the inductor carried no current in the remote past, $i_L(-\infty) = 0$; the lecture introduces it as the "integral form". To get the current at a time $t$ from a known current at an earlier time $t_0$ you can use the equivalent form

$$
i_L(t) = i_L(t_0) + \frac{1}{L}\int_{t_0}^{t} v_L(t')\,dt'.
$$

Compare with the capacitor: $i_C = C\,dv_C/dt$. Exchange the roles of $v$ and $i$ and of $C$ and $L$, and one law becomes the other. This **duality** will serve us throughout the chapter, but remember it is a pattern, not an identity: an inductor is not a capacitor in disguise.

### Physical basis

The lecture's physical picture is this: a current flowing through a wire, or around a loop together with its return path through ground, encloses a magnetic field, and the circuit stores energy in that field (6.002, Lecture 15). Wrapping the wire into a coil encloses more field and gives a bigger inductance. This is why every wire is a small parasitic inductor, and why a coil is a deliberately designed one.

> **Beyond the course: the law behind $v = L\,di/dt$.** The standard physics behind the element law is Faraday's law: a changing magnetic flux $\Phi$ linked with a winding induces a voltage $v = d\Phi/dt$. For a linear inductor the flux linked is proportional to the current, $\Phi = Li$, and the element law follows. We do not need this derivation further; the circuit model needs only the element law, in the same way that Chapter 7's capacitor needed only $i = C\,dv/dt$.

> **Beyond the course: how a coil's geometry sets $L$.** Why does wrapping the wire into a coil give a bigger inductance? Take a long coil (a solenoid) of $N$ turns, cross-section area $A$ and length $\ell$. A current $i$ makes a magnetic field $B = \mu_0 N i/\ell$ inside it, so each turn encloses a flux $B A$. All $N$ turns are linked by that flux, so the total linked flux is $\Phi = N B A = (\mu_0 N^2 A/\ell)\,i$. Comparing with $\Phi = Li$ gives $L = \mu_0 N^2 A/\ell$, with $\mu_0 = 4\pi\times10^{-7}$ H/m. The factor $N^2$ is the point: one factor of $N$ comes from the field produced by the current, the other from the number of turns that field is linked with. *Worked example (coil inductance):* a coil with $N = 200$ turns, $A = 1\ \text{cm}^2 = 10^{-4}\ \text{m}^2$ and $\ell = 4$ cm has $L = 4\pi\times10^{-7}\times 200^2\times10^{-4}/0.04 \approx 126\ \mu$H. Doubling the number of turns at the same size gives $4\times$ the inductance, about $503\ \mu$H. If the current in the 126 $\mu$H coil rises by 1 A in 10 $\mu$s, the element law gives $v = L\,\Delta i/\Delta t = 126\times10^{-6}\times10^{5} \approx 12.6$ V. This is the same $v = L\,di/dt$ used throughout the chapter; the geometry only tells us where $L$ comes from. (An air-cored solenoid formula; a magnetic core multiplies $L$ by its relative permeability, and short coils have end effects that the formula ignores.)

### The inductor's state variable

Look at the integral form. The current at time $t$ is the current at an earlier time plus an accumulated integral of voltage: the current summarises the whole past of $v_L$. If we know $i_L(t_0)$ and $v_L(t)$ for $t \ge t_0$, we know $i_L$ for all later times. So the **inductor current $i_L$ is the state variable of an inductor**, just as the capacitor voltage is the state variable of a capacitor. The lecture puts the two side by side: for the capacitor, the state variable is the voltage; for the inductor, the current.

Two consequences follow from the element law, using only that voltages and currents in a lumped circuit stay finite.

- *The inductor current cannot jump.* If $i_L$ changed instantly, $di_L/dt$ would be infinite and so would $v_L = L\,di_L/dt$. With finite voltage the current is continuous. The slogan: **a capacitor resists changes in voltage; an inductor resists changes in current.** The lecture's image is of an inductor as something that loves to keep its current going, "like a runaway train".
- *An inductor with constant current has zero voltage.* If $di_L/dt = 0$, then $v_L = 0$: in DC steady state an inductor behaves as a short circuit, just as a capacitor in DC steady state behaves as an open circuit.

> **Worked example 8.4: from current to voltage and back**
>
> A $L = 20$ mH inductor carries a current that rises linearly from 0 to 2 A in 4 ms, stays at 2 A until $t = 6$ ms, then falls linearly to zero at $t = 7$ ms.
>
> Rising: $di/dt = 2/0.004 = 500$ A/s, so $v = 0.02\times500 = 10$ V. Constant: $di/dt = 0$, so $v = 0$. Falling: $di/dt = -2/0.001 = -2000$ A/s, so $v = 0.02\times(-2000) = -40$ V.
>
> Now reverse the question. Apply $10$ V for $4$ ms to an inductor that starts at 0 A: $i = \frac{1}{0.02}\times10\times0.004 = 2$ A, as it should.
>
> Notice the $-40$ V: to stop a current in a shorter time takes a bigger voltage. The shorter the interval, the bigger the voltage. If an inductor carrying a current were switched off in zero time, the voltage would be unbounded: the physical origin of the spark when you open a switch in an inductive circuit, and of the large voltage spikes that the lecture's gate demonstrations will show.

### Combining inductors

Resistors combine by the series and parallel rules of Chapter 1. Inductors and capacitors can also be combined, giving a single equivalent element; this is the subject of the first exercise of Homework 9. We derive the inductor rules from the element law.

**Series.** Two inductors $L_1$ and $L_2$ in series carry the same current $i$, and by KVL the voltages add:

$$
v = v_1 + v_2 = L_1\frac{di}{dt} + L_2\frac{di}{dt} = (L_1 + L_2)\frac{di}{dt}.
$$

This has the form of the element law of one inductor, so the series combination is equivalent to

$$
L_{\text{series}} = L_1 + L_2.
$$

**Parallel.** Two inductors share the same voltage $v$, and by KCL the currents add. Use the integral forms with the same starting time $t_0$, with initial currents $i_1(t_0)$ and $i_2(t_0)$:

$$
i(t) = i_1 + i_2 = \Big[i_1(t_0) + \frac{1}{L_1}\int_{t_0}^{t} v\,dt'\Big] + \Big[i_2(t_0) + \frac{1}{L_2}\int_{t_0}^{t} v\,dt'\Big] = i(t_0) + \Big(\frac{1}{L_1} + \frac{1}{L_2}\Big)\int_{t_0}^{t} v\,dt',
$$

with $i(t_0) = i_1(t_0) + i_2(t_0)$. This has the form of the integral law of a single inductor that starts with current $i(t_0)$. So the parallel pair acts as one inductor with

$$
\frac{1}{L_{\text{parallel}}} = \frac{1}{L_1} + \frac{1}{L_2}, \qquad L_{\text{parallel}} = \frac{L_1L_2}{L_1 + L_2}.
$$

Inductances combine like resistances. Capacitors combine the other way round: parallel capacitances add ($C_1 + C_2$), series capacitances obey $1/C = 1/C_1 + 1/C_2$. The reason is the duality above: swap $v \leftrightarrow i$ and series $\leftrightarrow$ parallel.

> **Worked example 8.5: an all-inductor network**
>
> Take $L_1 = 6$ mH in parallel with $L_2 = 3$ mH, and that pair in series with $L_3 = 4$ mH. The parallel pair gives $\dfrac{6\times3}{6 + 3} = 2$ mH. Adding the series inductor: $2 + 4 = 6$ mH. Check by the reciprocal form: $1/6 + 1/3 = 1/2$ per mH, so $2$ mH. The whole network behaves as a single 6 mH inductor.
>
> The dual statement, for capacitors: $C_1 = 6\ \mu$F and $C_2 = 3\ \mu$F in series give $\dfrac{6\times3}{6 + 3} = 2\ \mu$F; in parallel they give $9\ \mu$F.

> **Warning: two inductors are only one if they act as one**
>
> The equivalent inductor reproduces only what the rest of the circuit sees at the two terminals: the terminal voltage and the total current. For a parallel pair it starts with the total current $i_1(t_0) + i_2(t_0)$ and does not record how that total is split; a current circulating around the loop formed by the two inductors is invisible from outside and is not part of the equivalent's state. (For a series pair the two currents are equal at all times, so the equivalent starts with that common current.) The lecture makes the corresponding point about capacitors: two capacitors in parallel can be replaced by one equivalent capacitor, so they count as *one* independent storage element, not two. Only independent storage elements raise the order of a circuit (Section 8.9).

## 8.6 Energy stored in capacitors and inductors

### The problem

A resistor turns electrical energy into heat and cannot return it. Capacitors and inductors are different: charge a capacitor from a battery, disconnect the battery, and the energy is still there; it can be recovered by connecting a load. The lecture's phrase is that capacitors store charge while inductors "store energy in the field". How much energy, exactly?

### Derivation

The instantaneous power absorbed by any element is $p = vi$ (Chapter 1), and the energy absorbed between two times is the integral of $p$ with respect to time. Start with a capacitor that is uncharged at $t = 0$. With $i = C\,dv/dt$:

$$
p = v\,i = C\,v\frac{dv}{dt}, \qquad E(t) = \int_0^t C\,v\frac{dv}{dt'}\,dt' = C\int_0^{v(t)} v'\,dv' = \tfrac12 C\,v(t)^2 .
$$

The step that replaces an integral over time by an integral over voltage is the substitution rule: $(dv/dt')\,dt' = dv$. The result depends on the final voltage only, not on how the capacitor was charged, so it is a property of the state:

$$
E_C = \tfrac12\,C\,v_C^2 .
$$

The same calculation for an inductor, using $v = L\,di/dt$ and starting from zero current:

$$
p = v\,i = L\,i\frac{di}{dt}, \qquad E(t) = \int_0^{i(t)} L\,i'\,di' = \tfrac12 L\,i(t)^2, \qquad E_L = \tfrac12\,L\,i_L^2 .
$$

> **Key idea: stored energy is a function of the state**
>
> $E_C = \tfrac12 C v_C^2$ and $E_L = \tfrac12 L i_L^2$. In both cases the energy is a non-negative function of exactly the state variable of the element. Nothing else about the past matters. This is why the state variable is the natural bookkeeping quantity: it determines the energy that the element contains (the sign of $v_C$ or $i_L$ is extra information that the energy does not carry).

Two useful consequences. First, a capacitor voltage cannot jump and an inductor current cannot jump because a jump in state would be a jump in stored energy, and a finite power cannot change energy instantaneously. Second, because $E \ge 0$ and is zero only for zero state, these elements are *passive*: they can give back no more than they have received.

> **Worked example 8.6: how big a store?**
>
> A capacitor $C = 10\ \mu$F charged to $12$ V holds $\tfrac12(10^{-5})(12)^2 = 0.72$ mJ. An inductor $L = 50$ mH carrying $3$ A holds $\tfrac12(0.05)(3)^2 = 0.225$ J, 312.5 times more. What voltage must the 10 $\mu$F capacitor reach to hold 0.225 J? Solve $\tfrac12(10^{-5})V^2 = 0.225$, giving $V^2 = 45{,}000$ and $V = 212.1$ V. Sanity check: $\tfrac12(10^{-5})(212.1)^2 = 0.225$ J.

Energy is the key to the second half of the chapter. Before that we complete the first-order picture with the inductor.

## 8.7 First-order RL circuits and the intuitive method

### A single inductor with a resistor

Take the circuit in which a current source $I(t)$ drives a resistor $R$ and an inductor $L$ in parallel, and let $i_L$ be the inductor current. By KCL the source current splits: $I = v/R + i_L$, where $v$ is the common voltage across both elements. The inductor law gives $v = L\,di_L/dt$. Substitute:

$$
I(t) = \frac{L}{R}\frac{di_L}{dt} + i_L \qquad\Longleftrightarrow\qquad \tau\frac{di_L}{dt} + i_L = I(t), \quad \tau = \frac{L}{R}.
$$

This has precisely the form of the RC equation $RC\,dv_C/dt + v_C = v_I$ with $i_L \leftrightarrow v_C$, $I \leftrightarrow v_I$ and $L/R \leftrightarrow RC$. So everything proved in Chapter 7 carries over by duality. For a constant source $I_0$ from $t = 0$ and initial current $i_L(0)$:

$$
i_L(t) = I_0 + \big(i_L(0) - I_0\big)e^{-t/\tau}, \qquad \tau = \frac{L}{R}.
$$

One thing is reversed relative to the RC circuit. With the capacitor, a bigger resistance gives a *longer* time constant ($\tau = RC$); here, with the resistor in parallel with the inductor, a bigger resistance gives a *shorter* time constant ($\tau = L/R$). The reason is the mirror image of the capacitor's. The inductor current can only change if there is a voltage across the inductor, and that voltage is the voltage across the resistor, $v = R(I - i_L)$. A larger $R$ produces a larger voltage for the same current deficit $I - i_L$, so the current changes faster. The time constant of a first-order circuit is not "resistance times something" in general; it is the storage element's parameter divided or multiplied by the Thevenin resistance seen by that element, in the way that makes the element's own law work.

> **Worked example 8.7: an RL step**
>
> A current source steps from 0 to $I_0 = 2$ A at $t = 0$. The inductor is $L = 0.1$ H and $R = 50\ \Omega$ in parallel, with $i_L(0) = 0$. Then $\tau = L/R = 0.1/50 = 2$ ms and
>
> $i_L(t) = 2\big(1 - e^{-t/2\,\text{ms}}\big)\ \text{A}.$
>
> At $t = 3$ ms: $e^{-1.5} = 0.2231$, so $i_L = 2(1 - 0.2231) = 1.554$ A. The voltage across the inductor, and across the resistor, is $v = R(I_0 - i_L) = 50\times2\times0.2231 = 22.31$ V. Check with the element law: $L\,di_L/dt = 0.1\times\frac{2}{0.002}\times0.2231 = 22.31$ V. At $t = 0^+$ the whole 2 A must go through the resistor (the inductor current is still zero), so $v(0^+) = 100$ V; as $t\to\infty$ the inductor is a short and $v\to0$.
>
> Finally the energy: the inductor ends with $\tfrac12(0.1)(2)^2 = 0.2$ J.

### The source-free circuit and where the energy goes

Now remove the source: let the inductor current start at $i_0$ and decay through a resistor $R$ in a closed loop. KVL around the loop gives $L\,di/dt + Ri = 0$, so $i(t) = i_0e^{-Rt/L}$, a decaying exponential with the same $\tau = L/R$. Energy bookkeeping must work: the energy initially stored in the inductor must equal the heat eventually dissipated in the resistor.

$$
\int_0^\infty R\,i^2\,dt = R\,i_0^2\int_0^\infty e^{-2t/\tau}dt = R\,i_0^2\cdot\frac{\tau}{2} = R\,i_0^2\,\frac{L}{2R} = \tfrac12 L\,i_0^2 .
$$

It does, exactly. For $i_0 = 2$ A, $R = 50\ \Omega$ and $L = 0.1$ H: $50\times4\times0.002/2 = 0.2$ J, the same $0.2$ J as above.

### The intuitive method for any first-order circuit

We do not have to write a differential equation for every first-order circuit; the quizzes of the course ask for answers of exactly this type (for example, "sketch the capacitor current and mark its initial value, final value and time constant"). Whenever a *linear* circuit has a single independent storage element and its sources are *constant* for $t > 0$ (a step or a switch at $t = 0$), every voltage and current in it follows, for $t > 0$,

$$
x(t) = x(\infty) + \big(x(0^+) - x(\infty)\big)\,e^{-t/\tau},
$$

and three numbers fix it. (With a ramp or other time-varying input this form fails; see Exercise 9.) This is the "intuitive method", which Section 7.6 develops for the capacitor:

1. **Initial value** $x(0^+)$: find the circuit just after the switching, replacing the storage element by what it cannot change, a voltage source for a capacitor (with its stored voltage) and a current source for an inductor (with its stored current).
2. **Final value** $x(\infty)$: at DC steady state replace the capacitor by an open circuit and the inductor by a short circuit.
3. **Time constant** $\tau$: look into the circuit from the terminals of the storage element, with sources turned off, find the Thevenin resistance $R_{th}$, and use $\tau = R_{th}C$ or $\tau = L/R_{th}$.

This works for any variable, not only the state variable: a current through a resistor, or the capacitor *current* itself, which can jump at $t = 0$.

> **Worked example 8.8: a capacitor current that jumps**
>
> A 12 V source $V_0$ is switched at $t = 0$ through $R_1 = 4\ \text{k}\Omega$ to a node; from that node a capacitor $C = 1\ \mu$F and a resistor $R_2 = 4\ \text{k}\Omega$ are connected to ground in parallel. The circuit has been at rest with the switch open for a long time, so $v_C(0) = 0$. Sketch the capacitor current $i_C$.
>
> *Initial value.* Just after closing the switch the capacitor voltage is still $0$ V, so the capacitor looks like a short and all the current flows through $R_1$: $i_C(0^+) = 12/4000 = 3$ mA.
>
> *Final value.* In DC steady state the capacitor is open, so no current flows through it: $i_C(\infty) = 0$. (The capacitor voltage settles at $12\times4/(4 + 4) = 6$ V.)
>
> *Time constant.* The capacitor sees $R_1$ and $R_2$ in parallel, $R_{th} = 2\ \text{k}\Omega$, so $\tau = 2000\times10^{-6} = 2$ ms.
>
> Therefore $i_C(t) = 3e^{-t/2\,\text{ms}}$ mA. Check using the capacitor: $v_C = 6(1 - e^{-t/\tau})$ and $C\,dv_C/dt = 10^{-6}\times6/0.002\times e^{-t/\tau} = 3$ mA $\times e^{-t/\tau}$. The two methods agree.

## 8.8 Initial-state responses of networks

Homework 9 asks for the response of a network whose storage element starts with a non-zero state and has no input: a pure zero-input response. The hint in the assignment is the whole method: *what equivalent resistance is in parallel with the storage element, and what decay time results from it?* Turn off every independent source, find the resistance $R_{eq}$ that the capacitor or inductor sees across its own terminals, and then

$$
v_C(t) = v_C(0)\,e^{-t/R_{eq}C}, \qquad i_L(t) = i_L(0)\,e^{-tR_{eq}/L}.
$$

For either element, "the resistance seen" is the Thevenin resistance between the element's two terminals with the element removed; when the inductor closes a single loop of resistors in series, this is simply the total resistance of that loop. For example, a capacitor that is connected to a parallel branch of $3\ \text{k}\Omega$ and a series pair $2\ \text{k}\Omega + 4\ \text{k}\Omega$ sees $R_{eq} = 3\ \text{k}\Omega\parallel6\ \text{k}\Omega = 2\ \text{k}\Omega$.

> **Worked example 8.9: the decay of a stored state**
>
> A capacitor $C = 4\ \mu$F starts at $v_C(0) = 9$ V and has no source in the circuit. Across it is the parallel combination of $3\ \text{k}\Omega$ with $(2 + 4) = 6\ \text{k}\Omega$. Then $R_{eq} = 3\times6/(3 + 6) = 2\ \text{k}\Omega$ and $\tau = 2000\times4\times10^{-6} = 8$ ms.
>
> $v_C(t) = 9\,e^{-t/8\,\text{ms}}\ \text{V},$
>
> which falls to $9/e = 3.311$ V at $t = 8$ ms. The energy initially stored is $\tfrac12(4\times10^{-6})(81) = 162\ \mu$J; the energy dissipated in $R_{eq}$ is $\int_0^\infty v^2/R_{eq}\,dt = (81/2000)(0.008/2) = 162\ \mu$J. The books balance.

## 8.9 Two storage elements: the LC circuit and its equation

### Why a second storage element changes everything

So far every circuit had one storage element and one exponential. The lecture on second-order systems begins with a puzzle taken from an experiment. An inverter drives a second inverter. The input of the second inverter has a small capacitance $C_{GS}$ between gate and ground (Chapter 7), and the first inverter's pull-up resistor $R_L$ together with that capacitance forms an RC delay. Reduce $R_L$ to speed it up (from 2 k$\Omega$ to a much smaller value) and the delay shrinks as predicted, but the waveform at the node between the inverters does not rise smoothly. It overshoots, comes back, undershoots, and rings like a sinusoid that "gets tired and goes away". Nothing in the first-order theory predicts this. The lecturer reports meeting the same spikes at every transition in his own first circuit designs, and adds that they are a real problem: if the ringing dips low enough, the following gate may see a false transition.

The explanation: the current flows around a physical loop, and any loop encloses magnetic field, so it has an inductance. The honest circuit has *three* elements in series, a resistor, an inductor and a capacitor, and the inductor and the capacitor are two independent storage elements. A circuit with two independent storage elements is **second-order** and is governed by a second-order differential equation. Section 8.12 returns to this example. First, the simplest case: drop the resistor and study an ideal inductor and capacitor.

### The circuit and its equation

Connect a source $v_I(t)$ in series with an inductor $L$ and a capacitor $C$ to ground. Let $v$ be the capacitor voltage and $i$ the loop current, the same current through the inductor and the capacitor. This is the circuit of the lecture, and we can derive its equation by KVL around the loop, $v_I = L\,di/dt + v$, then use the capacitor law $i = C\,dv/dt$ to eliminate $i$:

$$
v_I = L\frac{d}{dt}\Big(C\frac{dv}{dt}\Big) + v \quad\Longrightarrow\quad LC\frac{d^2v}{dt^2} + v = v_I(t).
$$

The lecture reaches the same equation with the node method: $C\,dv/dt = \frac1L\int(v_I - v)\,dt$, and differentiating both sides gives $C\,d^2v/dt^2 = (v_I - v)/L$, the same equation after multiplying by $L$.

Both state variables appear: $v$ is the capacitor's state, and $i = C\,dv/dt$ is the inductor's. A second-order equation needs two initial conditions, $v(0)$ and $i(0)$, one for each state variable. That is the sense in which the number of *independent* storage elements equals the order of the circuit.

## 8.10 Solving the LC circuit

### The method: particular plus homogeneous

The method of the course is the same for every linear circuit equation, and we follow it exactly as the lecture does. The complete response is $v = v_P + v_H$, a *particular* solution (any one function that satisfies the equation with the actual input) plus a *homogeneous* solution (the general solution with the input set to zero), and the constants in $v_H$ are fixed last by the initial conditions.

Take a step input, $v_I = V_I$ for $t > 0$ (written $V_Iu(t)$, with $u(t)$ the unit step), and let us begin with zero state: $v(0) = 0$ and $i(0) = 0$.

**Particular solution.** Try the constant $v_P = V_I$. Its second derivative is zero, so the left side is $LC\cdot0 + V_I = V_I$, which equals the right side. The capacitor voltage that the source wants to impose is the particular solution.

**Homogeneous solution.** Set the input to zero: $LC\,d^2v_H/dt^2 + v_H = 0$. Assume $v_H = Ae^{st}$ (the same trial form as for the RC circuit). Substitute: $LCs^2Ae^{st} + Ae^{st} = 0$. Dividing by $Ae^{st}$, which is nonzero for the non-trivial solution $A \neq 0$, gives the **characteristic equation**

$$
LC\,s^2 + 1 = 0 \quad\Longrightarrow\quad s^2 = -\frac{1}{LC} \quad\Longrightarrow\quad s = \pm j\,\omega_0, \qquad \omega_0 = \frac{1}{\sqrt{LC}},
$$

where $j = \sqrt{-1}$. For the first-order circuit the characteristic equation was $s + 1/RC = 0$ and its root $s = -1/\tau$ gave the exponential. Here there are two roots, and both are *purely imaginary*. The quantity $\omega_0$ plays the role of $1/\tau$: the lecture calls it "big in second order" as $\tau$ was "big in first order", meaning *important*, not large in value. Its unit is radians per second: $\sqrt{LC}$ has the dimension of time, so $1/\sqrt{LC}$ is an angular frequency. The general homogeneous solution is the sum of both:

$$
v_H = A_1e^{j\omega_0t} + A_2e^{-j\omega_0t}.
$$

The constants $A_1$ and $A_2$ may in general be complex numbers; because $v$ is a real voltage they always come out as a complex-conjugate pair ($A_2 = A_1^*$), which makes the imaginary parts cancel. In the case below they are both real.

**Total solution and the constants.** $v = V_I + A_1e^{j\omega_0t} + A_2e^{-j\omega_0t}$. We need two equations for $A_1$ and $A_2$.

- $v(0) = 0$: at $t = 0$ both exponentials equal 1, so $0 = V_I + A_1 + A_2$.
- $i(0) = 0$: $i = C\,dv/dt = C\big(j\omega_0A_1e^{j\omega_0t} - j\omega_0A_2e^{-j\omega_0t}\big)$. At $t = 0$ this is $Cj\omega_0(A_1 - A_2) = 0$, so $A_1 = A_2$.

Together: $V_I + 2A_1 = 0$, so $A_1 = A_2 = -V_I/2$. Then

$$
v(t) = V_I - \frac{V_I}{2}\big(e^{j\omega_0t} + e^{-j\omega_0t}\big) = V_I - V_I\cos\omega_0t,
$$

using Euler's relation $e^{jx} = \cos x + j\sin x$, which gives $e^{jx} + e^{-jx} = 2\cos x$. So

$$
\boxed{\,v(t) = V_I\big(1 - \cos\omega_0t\big), \qquad i(t) = C\frac{dv}{dt} = V_I\,\omega_0C\,\sin\omega_0t = V_I\sqrt{\frac{C}{L}}\;\sin\omega_0t.\,}
$$

(The lecture's sketch of the current first omitted the factor $\omega_0$ and corrected it on the board; the form above is the correct one, since $\omega_0C = C/\sqrt{LC} = \sqrt{C/L}$.) Check in the equation: $v'' = V_I\omega_0^2\cos\omega_0t$, so $LCv'' + v = V_I\cos\omega_0t + V_I(1 - \cos\omega_0t) = V_I$. ✓. Check the units: $\sqrt{C/L}$ has units $\sqrt{\text{F/H}} = \text{A/V}$, so $V_I\sqrt{C/L}$ is a current.

> **Key idea: a step into LC does not settle**
>
> The response to a constant input is a cosine around the DC value $V_I$: it swings between $0$ and $2V_I$ forever, and the current is a sine of peak $V_I\sqrt{C/L}$. There is no decay, because nothing in the circuit dissipates energy. The oscillation frequency $\omega_0$ depends only on $L$ and $C$, not on $V_I$ and not on the amplitude. Compare the first-order case, where the response creeps monotonically to its final value. A step produces a cosine, not a smooth rise; that is where the ringing of Section 8.9 comes from.

> **Worked example 8.10: numbers for an LC step**
>
> Let $L = 10$ mH, $C = 1\ \mu$F and $V_I = 5$ V. Then $LC = 10^{-2}\times10^{-6} = 10^{-8}$ s$^2$, so $\omega_0 = 1/\sqrt{10^{-8}} = 10^4$ rad/s. The frequency in hertz is $f_0 = \omega_0/2\pi = 1591.5$ Hz and the period is $T_0 = 2\pi/\omega_0 = 628.3\ \mu$s.
>
> $v(t) = 5\big(1 - \cos 10^4t\big)\ \text{V}, \qquad i(t) = 5\sqrt{\frac{10^{-6}}{10^{-2}}}\,\sin10^4t = 5\times0.01\,\sin10^4t = 50\sin10^4t\ \text{mA}.$
>
> The capacitor voltage peaks at $10$ V (twice the source) at $T_0/2 = 314.2\ \mu$s, where the current is zero. The current peaks at 50 mA at $T_0/4 = 157.1\ \mu$s, and at that instant $v = 5(1 - \cos\tfrac\pi2) = 5$ V $= V_I$, so the voltage across the inductor is zero, as it must be at a maximum of the current.

<!-- visual:f8-3 -->

The figure plots the two curves of Worked example 8.10 against $\omega_0t$. Look at the relationship between them: the current is a maximum exactly when the voltage crosses its middle value $V_I$, and the current is zero when the voltage is at one of its extremes. Notice that the voltage is a cosine *shifted up* so that its average value is $V_I$, which the lecture points out explicitly.

### Starting from a non-zero state

If the circuit starts with $v(0) = v_0$ and $i(0) = i_0$, the real-valued form of the solution is easier to use. Write $v = V_I + A\cos\omega_0t + B\sin\omega_0t$, which is equivalent to the complex form (Euler again). Then

$$
v(0) = V_I + A = v_0 \;\Rightarrow\; A = v_0 - V_I, \qquad C\frac{dv}{dt}\Big|_0 = C\omega_0B = i_0 \;\Rightarrow\; B = \frac{i_0}{C\omega_0}.
$$

The general result is

$$
v(t) = V_I + (v_0 - V_I)\cos\omega_0t + \frac{i_0}{C\omega_0}\sin\omega_0t, \qquad i(t) = i_0\cos\omega_0t - C\omega_0\,(v_0 - V_I)\sin\omega_0t .
$$

Check: with $v_0 = i_0 = 0$ it reduces to the result above; with $V_I = 0$ the circuit is released from its initial state and oscillates by itself (the zero-input response).

> **Worked example 8.11: a released LC circuit**
>
> Use $L = 10$ mH and $C = 1\ \mu$F again, no source ($V_I = 0$), and the state $v_0 = 2$ V, $i_0 = 10$ mA. Then $\omega_0 = 10^4$ rad/s and $i_0/(C\omega_0) = 0.01/(10^{-6}\times10^4) = 1$ V, so
>
> $v(t) = 2\cos10^4t + 1\cdot\sin10^4t\ \text{V}.$
>
> The amplitude of the oscillation is $\sqrt{2^2 + 1^2} = \sqrt5 = 2.236$ V. Energy check: initially $\tfrac12Cv_0^2 + \tfrac12Li_0^2 = \tfrac12(10^{-6})(4) + \tfrac12(0.01)(10^{-4}) = 2\ \mu\text{J} + 0.5\ \mu\text{J} = 2.5\ \mu$J, and when the voltage reaches its peak the current is zero and all the energy is in the capacitor: $\tfrac12(10^{-6})(5) = 2.5\ \mu$J. ✓.

## 8.11 Why it oscillates: energy sloshing between two stores

The mathematics produced a cosine from a step. Where does the physics come from? The lecture's explanation is a story with the two state variables, and it is worth reading slowly with the figure of Section 8.10 beside you.

1. At $t = 0$ both states are zero. The step arrives. The capacitor voltage cannot jump, so it is still $0$, and KVL forces the full $V_I$ across the inductor.
2. A voltage across an inductor makes its current grow ($di/dt = V_I/L$). That current flows through the capacitor too and deposits charge, so $v$ rises.
3. As $v$ rises the voltage across the inductor, $V_I - v$, falls. When $v = V_I$ (a quarter of a period) the inductor voltage is zero, so the current stops *growing*. But it is not zero: the inductor "loves to sit around holding a current". The lecturer's image is a runaway train: with no more push on it, it keeps going.
4. The current continues to charge the capacitor, so $v$ rises above $V_I$. Now the inductor voltage is negative, and the current decreases. When $v = 2V_I$ (half a period) the current has fallen to zero.
5. The capacitor is now above the source, so the voltage across the inductor is $V_I - 2V_I = -V_I$, pushing the current negative. The capacitor discharges, $v$ falls back to $0$, and the cycle repeats.

The lecture says: "energy is sloshing back and forth between the two". Let us confirm it with the energy formulas of Section 8.6. In the step response,

$$
E_L = \tfrac12Li^2 = \tfrac12L\,V_I^2\frac{C}{L}\sin^2\omega_0t = \tfrac12CV_I^2\sin^2\omega_0t, \qquad E_C = \tfrac12Cv^2 = \tfrac12CV_I^2(1 - \cos\omega_0t)^2 .
$$

The sum is $\tfrac12CV_I^2\big(\sin^2 + 1 - 2\cos + \cos^2\big) = CV_I^2\big(1 - \cos\omega_0t\big)$, which is not constant, but we have not accounted for the source. The energy delivered by the source is $\int V_I\,i\,dt = V_I\,q = V_I\,Cv$ (the charge that has flowed is $q = Cv$) $= CV_I^2(1 - \cos\omega_0t)$. It matches the stored energy at every instant: the source supplies exactly what the two elements store, and nothing is dissipated. At the peak, $\omega_0t = \pi$: the source has delivered $2CV_I^2$ and the capacitor holds $\tfrac12C(2V_I)^2 = 2CV_I^2$, all of it.

There is also a conserved quantity hiding in the source-free picture. Write $u = v - V_I$ for the capacitor voltage measured from the value the source wants. Then $L\,di/dt = V_I - v = -u$ and $C\,du/dt = i$, and the total

$$
\mathcal E = \tfrac12Cu^2 + \tfrac12Li^2 \quad\text{satisfies}\quad \frac{d\mathcal E}{dt} = Cu\frac{du}{dt} + Li\frac{di}{dt} = u\,i + i(-u) = 0 .
$$

The "deviation energy" $\mathcal E$ is constant: $\mathcal E = \tfrac12CV_I^2$ for the step response (since $u(0) = -V_I$ and $i(0) = 0$), and in general $\tfrac12C(v_0 - V_I)^2 + \tfrac12Li_0^2$. With $V_I = 0$ this is just the ordinary total energy. An undamped LC circuit moves this energy around forever and keeps its total.

<!-- visual:i8-2 -->

In the interactive, set $L$, $C$, the source level and the initial state, and watch three things: the waveforms of $v$ and $i$, the two energy bars $E_C$ and $E_L$, and the readout of $\omega_0$, $f_0$ and the peak values. Notice what changes and what does not. Starting from zero state, doubling $L$ or $C$ stretches both waveforms in time (by $\sqrt2$) and leaves the voltage swing, $0$ to $2V_I$, alone, but the current peak $V_I\sqrt{C/L}$ does change: it falls by a factor $\sqrt2$ when $L$ doubles and rises by $\sqrt2$ when $C$ doubles. Again from zero state, changing $V_I$ scales the voltage and current in proportion without changing the frequency. With a non-zero initial state the amplitudes depend on $v_0$, $i_0$ and $\sqrt{L/C}$ as well, but the frequency still depends only on $L$ and $C$. With $V_I = 0$ the sum of the two bars never changes while the bars trade places.

### The pendulum, and where the analogy breaks

The lecturer compares the circuit to a pendulum, where energy sloshes between potential energy (at the top of the swing) and kinetic energy (at the bottom). The cleanest mechanical twin is a mass on a spring, which obeys exactly the same equation. The map is: the charge $q$ on the capacitor plays the role of the spring's stretch $x$; the current $i = dq/dt$, the rate at which charge moves, plays the role of velocity; $L$ plays the mass $m$ and $1/C$ the spring stiffness $k$. Then capacitor energy $q^2/2C$ is the spring's potential energy $\tfrac12kx^2$, inductor energy $\tfrac12Li^2$ is the kinetic energy $\tfrac12mv^2$, and $\omega_0 = 1/\sqrt{LC}$ is the mass-and-spring formula $\sqrt{k/m}$ in disguise.

The analogy fails in two places. A real pendulum swinging at large angles is *nonlinear* and its period depends on the amplitude (only small swings obey the spring equation), while an ideal $LC$ circuit is exactly linear and its period does not depend on amplitude at all. And no mass moves in the circuit: the "kinetic" energy is stored in a magnetic field. Real circuits also lose energy to resistance, as real pendulums lose it to friction; Chapter 9 adds the resistor and shows how the loss damps the oscillation.

## 8.12 Real wires: gate ringing and the lab LC circuit

### The inverter pair, again

Return to the puzzle of Section 8.9, which the course demonstration (Demo 12, "gate ringing") reproduces. Two inverters are cascaded. With a pull-up resistor of 2 k$\Omega$ in the first inverter, the middle node shows the smooth RC rise with a delay. Switching in a much smaller resistor of 300 $\Omega$ should shorten the delay, and the middle voltage instead rings. The demonstration notes ascribe it to inductance in the loop between ground and the middle node.

The honest model of the loop is a resistor, an inductor (the wire loop) and the gate capacitance in series. Compare the two limiting cases.

- With a *large* resistor, the resistor dominates, the inductor's $L\,di/dt$ is small compared with $Ri$, and the circuit behaves like the RC circuit of Chapter 7.
- With a *small* resistor, the loop has little loss, and the circuit behaves almost like the undamped LC of this chapter: it rings at about $\omega_0 = 1/\sqrt{LC}$, with an amplitude that dies away only as fast as the small resistance can drain the energy.

> **Worked example 8.12: how fast would a loop ring? (illustrative numbers)**
>
> This example uses numbers chosen by the author for scale; they are not measurements from the demonstration. Suppose the loop inductance is $L = 1\ \mu$H and the gate capacitance is $C = 100$ pF. Then $LC = 10^{-6}\times10^{-10} = 10^{-16}$ s$^2$, so $\omega_0 = 10^8$ rad/s, $f_0 = 15.9$ MHz and $T_0 = 62.8$ ns. A 5 V step into the undamped model would swing the capacitor voltage between $0$ and $10$ V, with a peak current of $V_I\sqrt{C/L} = 5\sqrt{10^{-10}/10^{-6}} = 5\times0.01 = 50$ mA. The scale $\sqrt{L/C} = 100\ \Omega$ is a natural impedance of the loop. Chapter 9 shows that the size of the series resistance compared with this $\sqrt{L/C}$ decides whether the circuit rings or creeps.
>
> The undamped peak of $2V_I$ is an upper bound for the peak of the real circuit, which has resistance, when it starts from zero state. Here is why. With a series resistance $R$, KVL gives $L\,di/dt = V_I - v - Ri$, and the deviation energy $\mathcal E = \tfrac12Cu^2 + \tfrac12Li^2$ of Section 8.11 (with $u = v - V_I$, so $C\,du/dt = i$ and $L\,di/dt = -u - Ri$) now obeys $d\mathcal E/dt = u\,i + i(-u - Ri) = -Ri^2 \le 0$. So $\tfrac12Cu^2 \le \mathcal E(t) \le \mathcal E(0) = \tfrac12CV_I^2$, which gives $|v - V_I| \le V_I$, i.e. $0 \le v \le 2V_I$. The bound nevertheless warns us how serious it can be: a swing of nearly twice the step is enough to cross the forbidden region of the digital abstraction of Chapter 3, or, if large enough, to create a false pulse on the next gate.

### The resonant LC demonstration

The lecture demonstration of a resonant LC circuit shows the three kinds of response that a second-order circuit gives: to a step, to an impulse (a very short pulse), and to a sine wave swept through the resonance. The demonstration sheet lists a 100 mH inductor and a 1 $\mu$F capacitor (with a resistor in the circuit as well). For the ideal values: $\omega_0 = 1/\sqrt{0.1\times10^{-6}} = 3162$ rad/s, $f_0 = 503.3$ Hz, and $T_0 = 1.987$ ms. The third part, the sine wave, previews Chapter 10: driving the circuit at $\omega = \omega_0$ is "resonance", where the response grows large.

### Impulses into inductors and capacitors

One more situation, from Homework 9 and Quiz 2: at $t = 0$ an *impulse* of voltage with area $\Lambda$ (volt-seconds) acts on the series inductor. The area is what counts, since $v_L = L\,di/dt$ integrates to $\Lambda = L\,\Delta i$ across the impulse: the inductor current jumps from $0$ to $\Lambda/L$ (the capacitor, which sees finite current, cannot change its voltage during the impulse). Afterwards the circuit is source-free with $v_0 = 0$ and $i_0 = \Lambda/L$, and the formula of Section 8.10 gives

$$
v(t) = \frac{i_0}{C\omega_0}\sin\omega_0t = \frac{\Lambda}{LC\omega_0}\sin\omega_0t = \Lambda\omega_0\sin\omega_0t = \frac{\Lambda}{\sqrt{LC}}\sin\omega_0t .
$$

An impulse is a way of injecting a state: here it deposits the energy $\tfrac12L(\Lambda/L)^2 = \Lambda^2/2L$ in the inductor, after which the circuit simply rings. Exercise 15 puts numbers on it.

## 8.13 Exercises

1. **(Concept)** An RC circuit is driven by a step to a constant $V_I$ at $t = 0$. (a) Which of the following do you need in order to predict $v_C(t)$ for $t \ge 0$: the waveform $v_I(t)$ for $t < 0$; the value $v_C(0)$; the charge $q(0)$; the time at which the capacitor was last discharged? (b) The charge $q$ and the voltage $v_C$ are both quantities that "describe the capacitor". Are they two state variables or one? (c) What is the state variable of an inductor, and why?
2. **(Computation)** $R = 10\ \text{k}\Omega$, $C = 2\ \mu$F, $V_I = 8$ V and $v_C(0) = -2$ V. Find $v_C(t)$, its ZSR and its ZIR for $t \ge 0$; the time at which $v_C$ crosses $0$ V; and $v_C$ at $t = 40$ ms.
3. **(Computation)** A DRAM-style storage node has $C = 200$ fF and is read through a buffer of input resistance $R_{IN} = 5\ \text{G}\Omega$. A stored 1 is 5 V and is read as valid down to $V_{OH} = 4$ V. (a) Find the retention time $T$. (b) If the cell is refreshed every $T/2$, what is the lowest voltage the node reaches? (c) The refresh interval is halved again. Does the minimum voltage rise or fall, and what is it now?
4. **(Application)** A memory has 8 one-bit cells, each with a *store* input. (a) How many address lines does a decoder need, and how many select lines does it produce? (b) Which select line is high for the address $(a_2, a_1, a_0) = (1, 0, 1)$, if the address is read as a binary number with $a_2$ as the most significant bit? (The lecture's table lists $a_0$ first and treats it as the most significant bit; only the labelling differs.) (c) How many address lines are needed for $2^{20}$ cells, and for $2^{30}$ (about a billion, the size quoted in the lecture)?
5. **(Computation)** A $5$ mH inductor starts at $i = 0.1$ A. A voltage of $10$ V is applied from $t = 0$ to $2$ ms, then $-5$ V from $2$ ms to $6$ ms, then $0$. Find the current at $2$ ms and $6$ ms, the energy stored at $2$ ms, and the current after $6$ ms.
6. **(Computation)** (Adapted from Homework 9, Exercise 9.1.) (a) A $12$ mH and a $4$ mH inductor are in parallel; this pair is in series with $5$ mH; and that combination is in parallel with $8$ mH. Find the equivalent inductance. (b) Do the same for capacitors, with the series and parallel connections interchanged: $12\ \mu$F in series with $4\ \mu$F, that pair in parallel with $5\ \mu$F, and the result in series with $8\ \mu$F.
7. **(Proof)** (a) Starting from $p = vi$ and $v = L\,di/dt$, prove that the energy stored in an inductor that carries current $I$ is $\tfrac12LI^2$, and explain why the result does not depend on how the current was built up. (b) A $100\ \mu$F capacitor is charged to $5$ V. What current in a $2$ mH inductor stores the same energy?
8. **(Computation)** A current source steps from $0$ to $0.5$ A at $t = 0$ across a parallel $R = 200\ \Omega$ and $L = 40$ mH, with $i_L(0) = 0$. Find $\tau$, $i_L(t)$, the time to reach 90% of the final current, the voltage across the inductor at $t = 0^+$ and at $t = \tau$, and the final stored energy.
9. **(Proof)** (Adapted from Homework 9, Problem 9.2.) For the circuit of Exercise 8 (general $R$, $L$, $\tau = L/R$) with $i_L(0) = 0$: (a) find the response to the ramp $I(t) = at$ for $t \ge 0$, with $a$ a constant, and verify it by substitution. (b) Evaluate it for $a = 500$ A/s, $R = 50\ \Omega$ and $L = 0.1$ H at $t = 10$ ms. (c) Show that the response to the step $I_0u(t)$ is $(I_0/a)$ times the time derivative of the ramp response. (d) Does the relationship in (c) still hold if $i_L(0) = i_0 \neq 0$?
10. **(Computation)** (Adapted from Homework 9, Exercise 9.2.) An inductor $L = 10$ mH carrying $2$ A at $t = 0$ is connected to a source-free network. The loop it sees is a $4\ \Omega$ resistor in series with the parallel pair $12\ \Omega$ and $6\ \Omega$. Find $R_{eq}$, $\tau$, $i_L(t)$, the current at $t = 2$ ms, and check that the energy dissipated equals the energy initially stored.
11. **(Computation)** A capacitor $C = 0.5\ \mu$F starts at $12$ V, source-free, with $6\ \text{k}\Omega$ in parallel with a series pair $1\ \text{k}\Omega + 2\ \text{k}\Omega$ across it. Find $\tau$, $v_C(t)$, the time at which $v_C$ reaches 1 V, and the energy initially stored.
12. **(Computation)** (Adapted from Quiz 2, Spring 2007, Problem 1D.) A $10$ V source with $R_1 = 2\ \text{k}\Omega$ in series is switched at $t = 0$ onto a node that has a capacitor $C = 2\ \mu$F in parallel with $R_2 = 3\ \text{k}\Omega$ to ground. The circuit was at rest with the switch open for a long time. Using initial value, final value and time constant, find $i_C(0^+)$, $i_C(\infty)$, $\tau$, $v_C(\infty)$, the expression for $i_C(t)$, and $i_C$ at $t = \tau$.
13. **(Computation)** An LC circuit has $L = 25$ mH and $C = 10\ \mu$F and is driven from zero state by a step of $V_I = 3$ V. Find $\omega_0$, $f_0$, the period, the peak capacitor voltage and when it occurs, the peak current and when it occurs, and $\sqrt{L/C}$.
14. **(Proof)** (a) For the source-free LC circuit ($V_I = 0$), prove from $L\,di/dt = -v$ and $C\,dv/dt = i$ that $\tfrac12Cv^2 + \tfrac12Li^2$ is constant. (b) Show that the general solution can be written $v = V_m\cos(\omega_0t - \varphi)$, and express the amplitude $V_m$ in terms of $v_0$, $i_0$, $C$ and $\omega_0$. (c) For $L = 25$ mH, $C = 10\ \mu$F, $v_0 = 3$ V and $i_0 = -20$ mA find $V_m$ and check against the energy.
15. **(Computation)** (Adapted from Quiz 2, Spring 2007, Problem 1G.) A voltage source delivering an impulse of area $\Lambda = 2$ mV·s at $t = 0$ is in series with $L = 10$ mH, which feeds a capacitor $C = 1\ \mu$F to ground. The state is zero before the impulse. Find the inductor current just after the impulse, $v_C(t)$ for $t > 0$, the peak voltage, the time of the first peak, and the energy given to the circuit.
16. **(Application)** (Adapted from Homework 9, Problems 9.3 and 9.4; the switch arrangement is described here in full.) An ideal $L = 10$ mH and $C = 1\ \mu$F start from zero state. *Stage 1:* a constant source $V = 5$ V is connected in series with $L$ and $C$, as in Section 8.10, for the time $T_1 = \pi/(2\omega_0)$. *Stage 2:* at $T_1$ the source is removed and the series loop of $L$ and $C$ is closed on itself, without interrupting the inductor current, until $i$ first reaches zero at $T_2$. (a) Find $v$ and $i$ at $T_1$. (b) Find the energy in each element at $T_1$. (c) Find $T_2 - T_1$. (d) Find $v(T_2)$ by the waveform and again by energy conservation.
17. **(Application)** A logic line has a loop inductance $L = 0.4\ \mu$H and a gate capacitance $C = 25$ pF, with negligible resistance. (a) Find $\omega_0$, $f_0$ and $\sqrt{L/C}$. (b) A step of 3.3 V is applied. What peak voltage and peak current does the undamped model predict? (c) The layout is changed so that $L$ falls by a factor of 4. What happens to $f_0$ and to the peak voltage? (d) Why is the peak voltage of part (b) only an upper bound for a real circuit, and why does it still matter?
18. **(Concept)** True or false; give a reason. (a) If the current through a capacitor is finite, its voltage can still jump. (b) If an inductor voltage is zero at some instant, the inductor current is zero then. (c) Doubling both $L$ and $C$ in an undamped LC circuit halves its oscillation frequency. (d) Two capacitors in parallel make a second-order circuit with a resistor. (e) For an undamped LC step response the average value of the capacitor voltage is $V_I$.

### Solutions

> **Solution 8.1**
>
> (a) You need $v_C(0)$ only. The charge $q(0) = Cv_C(0)$ carries the same information, so it also suffices, but it is not an *extra* requirement. The waveform before $t = 0$ and the time of last discharge are irrelevant once $v_C(0)$ is known: their entire effect on the future is contained in $v_C(0)$.
>
> (b) One. $q = Cv_C$ with $C$ constant, so knowing either determines the other; a state needs the smallest summary of the past, which here is a single number.
>
> (c) The inductor current $i_L$. From $i_L(t) = i_L(t_0) + \frac1L\int_{t_0}^tv_L\,dt'$, the current at $t_0$ together with the voltage from $t_0$ on determines the current at all later times.

> **Solution 8.2**
>
> $\tau = RC = 10^4\times2\times10^{-6} = 20$ ms. Total: $v_C = 8 + (-2 - 8)e^{-t/\tau} = 8 - 10e^{-t/20\,\text{ms}}$ V. ZSR: $8 - 8e^{-t/\tau}$. ZIR: $-2e^{-t/\tau}$. Sum: $8 - 10e^{-t/\tau}$ ✓.
>
> Crossing zero: $8 = 10e^{-t/\tau}$, so $t = \tau\ln(10/8) = 20\ \text{ms}\times0.2231 = 4.463$ ms.
>
> At $t = 40$ ms $= 2\tau$: $8 - 10e^{-2} = 8 - 1.3534 = 6.647$ V.

> **Solution 8.3**
>
> (a) $\tau = R_{IN}C = 5\times10^9\times2\times10^{-13} = 1$ ms. $T = \tau\ln(5/4) = 1\ \text{ms}\times0.2231 = 0.2231$ ms.
>
> (b) Refresh at $T/2 = 0.1116$ ms. The voltage falls as $5e^{-t/\tau}$, so the minimum is $5e^{-\ln(1.25)/2} = 5/\sqrt{1.25} = 4.472$ V, above 4 V. (Equivalently the minimum is the geometric mean of 5 and 4: $\sqrt{20} = 4.472$.)
>
> (c) At $T/4$: $5e^{-\ln(1.25)/4} = 5/1.25^{1/4} = 4.729$ V. The minimum rises; refreshing more often keeps the node higher at the cost of more refresh operations.

> **Solution 8.4**
>
> (a) $2^3 = 8$ cells need 3 address lines, and the decoder has 8 select lines, one per cell, exactly one of which is high.
>
> (b) $(1, 0, 1)_2 = 5$, so the select line numbered 5 (counting from 0) is high. Only that cell's AND gate passes the global *store* pulse.
>
> (c) $2^{20} = 1{,}048{,}576$ cells need 20 address lines; $2^{30} = 1{,}073{,}741{,}824$ cells need 30. The number of address lines is only the base-2 logarithm of the number of cells, though the decoder must have one select line per cell.

> **Solution 8.5**
>
> From $i(t) = i(t_0) + \frac1L\int v\,dt$ with $L = 5$ mH: at $2$ ms, $i = 0.1 + \frac{10\times0.002}{0.005} = 0.1 + 4 = 4.1$ A. From $2$ to $6$ ms: $\Delta i = \frac{-5\times0.004}{0.005} = -4$ A, so $i(6\,\text{ms}) = 0.1$ A. Energy at $2$ ms: $\tfrac12(0.005)(4.1)^2 = 0.042025$ J. After $6$ ms the voltage is zero, so $di/dt = 0$ and the current stays at $0.1$ A.

> **Solution 8.6**
>
> (a) $12\parallel4 = \frac{12\times4}{16} = 3$ mH. In series with 5 mH: $8$ mH. In parallel with 8 mH: $\frac{8\times8}{16} = 4$ mH.
>
> (b) Series: $\frac{12\times4}{16} = 3\ \mu$F. Parallel with $5$: $3 + 5 = 8\ \mu$F. Series with $8$: $\frac{8\times8}{16} = 4\ \mu$F. The numbers match the inductor case because the two rules are duals.

> **Solution 8.7**
>
> (a) The power into the inductor is $p = vi = L\,i\,di/dt$. Over any interval the absorbed energy is $\int p\,dt = \int L\,i\,\frac{di}{dt}dt = \int_{i_1}^{i_2}L\,i\,di = \tfrac12L(i_2^2 - i_1^2)$. Starting from zero current and ending at $I$ gives $\tfrac12LI^2$. The integral depends only on the end values of $i$, because the integrand is a function of $i$ alone after the substitution $(di/dt)\,dt = di$; the path taken by $i(t)$ does not matter.
>
> (b) $E = \tfrac12(10^{-4})(25) = 1.25$ mJ. Set $\tfrac12(0.002)I^2 = 1.25\times10^{-3}$: $I^2 = 1.25$, $I = 1.118$ A.

> **Solution 8.8**
>
> $\tau = L/R = 0.04/200 = 0.2$ ms. $i_L = 0.5(1 - e^{-t/0.2\,\text{ms}})$ A. 90%: $e^{-t/\tau} = 0.1$, $t = \tau\ln10 = 0.2\times2.3026 = 0.4605$ ms. At $0^+$ the inductor current is zero, so all $0.5$ A flows in $R$: $v = 0.5\times200 = 100$ V. At $t = \tau$: $v = 100e^{-1} = 36.79$ V. Final energy: $\tfrac12(0.04)(0.25) = 5$ mJ. (At $t = \tau$, $i_L = 0.5(1 - 0.3679) = 0.3161$ A and $v = R(I_0 - i_L) = 200\times0.1839 = 36.79$ V ✓.)

> **Solution 8.9**
>
> (a) The equation is $\tau\,di/dt + i = at$. Try $i_P = a(t - \tau)$: $\tau\,a + a(t - \tau) = at$ ✓. Homogeneous: $Be^{-t/\tau}$. $i(0) = 0$ gives $-a\tau + B = 0$, so $B = a\tau$:
>
> $i_L(t) = a\big(t - \tau + \tau e^{-t/\tau}\big).$
>
> Substitution: $i' = a(1 - e^{-t/\tau})$, so $\tau i' + i = a\tau - a\tau e^{-t/\tau} + at - a\tau + a\tau e^{-t/\tau} = at$ ✓. For large $t$ the current follows the ramp, lagging it by $\tau$ in time (or by $a\tau$ in amplitude).
>
> (b) $\tau = 0.1/50 = 2$ ms. $i = 500(0.010 - 0.002 + 0.002e^{-5}) = 500(0.008 + 1.3476\times10^{-5}) = 4.0067$ A, compared with $a(t - \tau) = 4$ A.
>
> (c) $\frac{d}{dt}i_{\text{ramp}} = a(1 - e^{-t/\tau})$, so $\frac{I_0}{a}\cdot a(1 - e^{-t/\tau}) = I_0(1 - e^{-t/\tau})$, exactly the step response $I_0(1 - e^{-t/\tau})$ (Exercise 8's form), and $\frac{I_0}{a}\frac{d}{dt}(at) = I_0$ is the step input.
>
> (d) No. With $i(0) = i_0$ the ramp response has the extra ZIR term $i_0e^{-t/\tau}$. Its derivative is $-(i_0/\tau)e^{-t/\tau}$, so $(I_0/a)\,d/dt$ of the response gives $I_0(1 - e^{-t/\tau}) - (I_0i_0/a\tau)e^{-t/\tau}$, while the true step response with initial current $i_0$ is $I_0(1 - e^{-t/\tau}) + i_0e^{-t/\tau}$. They agree only if $i_0 = 0$. The ZSR is the part of the response that obeys the input-derivative relation; the initial state is a separate ingredient and does not differentiate along with the input.

> **Solution 8.10**
>
> $12\parallel6 = 4\ \Omega$, so $R_{eq} = 4 + 4 = 8\ \Omega$ and $\tau = L/R_{eq} = 0.01/8 = 1.25$ ms. $i_L(t) = 2e^{-t/1.25\,\text{ms}}$ A. At $t = 2$ ms: $2e^{-1.6} = 2\times0.2019 = 0.4038$ A. Energy stored: $\tfrac12(0.01)(4) = 0.02$ J. Dissipated: $R_{eq}i_0^2\tau/2 = 8\times4\times0.00125/2 = 0.02$ J ✓.

> **Solution 8.11**
>
> $R_{eq} = 6\parallel3 = 2\ \text{k}\Omega$. $\tau = 2000\times0.5\times10^{-6} = 1$ ms. $v_C = 12e^{-t/1\,\text{ms}}$ V. Reaching 1 V: $e^{-t/\tau} = 1/12$, $t = \tau\ln12 = 2.485$ ms. Energy: $\tfrac12(0.5\times10^{-6})(144) = 36\ \mu$J.

> **Solution 8.12**
>
> Initial: $v_C(0^+) = 0$, so the capacitor is a short and $i_C(0^+) = 10/2000 = 5$ mA. Final: the capacitor is open, so $i_C(\infty) = 0$ and $v_C(\infty) = 10\times3/(2 + 3) = 6$ V. Time constant: the capacitor sees $R_1\parallel R_2 = 2\times3/5 = 1.2\ \text{k}\Omega$, so $\tau = 1200\times2\times10^{-6} = 2.4$ ms. Then $i_C(t) = 5e^{-t/2.4\,\text{ms}}$ mA, and $i_C(\tau) = 5/e = 1.839$ mA. Check: $v_C = 6(1 - e^{-t/\tau})$ and $C\,dv_C/dt = 2\times10^{-6}\times6/0.0024 = 5$ mA at $t = 0$ ✓.

> **Solution 8.13**
>
> $LC = 0.025\times10^{-5} = 2.5\times10^{-7}$, $\sqrt{LC} = 5\times10^{-4}$, so $\omega_0 = 2000$ rad/s. $f_0 = 2000/2\pi = 318.3$ Hz; the period is $\pi/1000 = 3.1416$ ms. $v = 3(1 - \cos\omega_0t)$ peaks at $6$ V when $\omega_0t = \pi$, i.e. $t = 1.571$ ms. $\sqrt{L/C} = \sqrt{0.025/10^{-5}} = \sqrt{2500} = 50\ \Omega$, and the current $i = V_I\sqrt{C/L}\sin\omega_0t$ has peak $3/50 = 60$ mA at $\omega_0t = \pi/2$, i.e. $t = 0.785$ ms.

> **Solution 8.14**
>
> (a) $\frac{d}{dt}\big(\tfrac12Cv^2 + \tfrac12Li^2\big) = Cv\frac{dv}{dt} + Li\frac{di}{dt} = v\,i + i(-v) = 0$, using $C\,dv/dt = i$ and $L\,di/dt = -v$. So the sum is constant.
>
> (b) From the general solution with $V_I = 0$: $v = a\cos\omega_0t + b\sin\omega_0t$ with $a = v_0$ and $b = i_0/(C\omega_0)$. Expanding, $V_m\cos(\omega_0t - \varphi) = V_m\cos\varphi\cos\omega_0t + V_m\sin\varphi\sin\omega_0t$, so we need $V_m\cos\varphi = a$ and $V_m\sin\varphi = b$. Squaring and adding gives $V_m^2 = a^2 + b^2$, and $\varphi$ is the angle with $\cos\varphi = a/V_m$, $\sin\varphi = b/V_m$ (both signs matter; $\tan\varphi = b/a$ alone does not fix the quadrant). Hence $V_m = \sqrt{v_0^2 + (i_0/C\omega_0)^2}$. (If $v_0 = i_0 = 0$ then $v \equiv 0$ and any $\varphi$ works.)
>
> (c) $\omega_0 = 2000$ rad/s and $i_0/(C\omega_0) = -0.02/(10^{-5}\times2000) = -1$ V. $V_m = \sqrt{9 + 1} = 3.162$ V. Energy: $\tfrac12(10^{-5})(9) + \tfrac12(0.025)(4\times10^{-4}) = 45\ \mu\text{J} + 5\ \mu\text{J} = 50\ \mu$J; and $\tfrac12CV_m^2 = \tfrac12(10^{-5})(10) = 50\ \mu$J ✓.

> **Solution 8.15**
>
> During the impulse the voltage across $L$ is (essentially) the impulse, and $\Lambda = L\,\Delta i$ gives $i(0^+) = \Lambda/L = 2\times10^{-3}/0.01 = 0.2$ A, while $v_C(0^+) = 0$ since the capacitor current is finite. Then $\omega_0 = 10^4$ rad/s and $v_C(t) = \frac{i_0}{C\omega_0}\sin\omega_0t = \frac{0.2}{10^{-6}\times10^4}\sin\omega_0t = 20\sin(10^4t)$ V; equivalently $\Lambda\omega_0 = 2\times10^{-3}\times10^4 = 20$ V. Peak: $20$ V, first reached at $T_0/4 = \pi/(2\times10^4) = 157.1\ \mu$s. Energy delivered: $\tfrac12Li_0^2 = \tfrac12(0.01)(0.04) = 0.2$ mJ $= \tfrac12C(20)^2 = 0.2$ mJ ✓.

> **Solution 8.16**
>
> $\omega_0 = 10^4$ rad/s, so $T_1 = \pi/(2\times10^4) = 157.08\ \mu$s.
>
> (a) From Section 8.10: $v(T_1) = V(1 - \cos\frac\pi2) = 5$ V; $i(T_1) = V\sqrt{C/L}\sin\frac\pi2 = 5\times0.01 = 50$ mA.
>
> (b) $E_L = \tfrac12(0.01)(0.05)^2 = 12.5\ \mu$J; $E_C = \tfrac12(10^{-6})(25) = 12.5\ \mu$J. Total $25\ \mu$J.
>
> (c) In stage 2 the loop has no source. Measure time from the switching instant, $t' = t - T_1$ (a time shift, not a time constant), and use the general solution of Section 8.10 with $V_I = 0$: $v = v_1\cos\omega_0t' + \frac{i_1}{C\omega_0}\sin\omega_0t'$ and $i = i_1\cos\omega_0t' - C\omega_0v_1\sin\omega_0t'$, with $v_1 = 5$ V, $i_1 = 0.05$ A, and $i_1/(C\omega_0) = 0.05/(10^{-6}\times10^4) = 5$ V, $C\omega_0v_1 = 0.01\times5 = 0.05$ A. Then $i = 0.05(\cos\omega_0t' - \sin\omega_0t') = 0$ first when $\tan\omega_0t' = 1$, so $\omega_0t' = \pi/4$ and $T_2 - T_1 = \frac{\pi}{4\times10^4} = 78.54\ \mu$s.
>
> (d) Waveform: $v(T_2) = 5\cos\frac\pi4 + 5\sin\frac\pi4 = 10\times0.7071 = 7.071$ V. Energy: at $T_2$ the current is zero, so all $25\ \mu$J is in the capacitor: $\tfrac12(10^{-6})v^2 = 25\times10^{-6}$ gives $v = \sqrt{50} = 7.071$ V ✓. The capacitor ends higher than the 5 V source level, a voltage reached with no source larger than 5 V.

> **Solution 8.17**
>
> (a) $LC = 0.4\times10^{-6}\times25\times10^{-12} = 10^{-17}$, so $\omega_0 = 1/\sqrt{10^{-17}} = 3.162\times10^8$ rad/s and $f_0 = 50.33$ MHz. $\sqrt{L/C} = \sqrt{0.4\times10^{-6}/25\times10^{-12}} = \sqrt{16000} = 126.5\ \Omega$.
>
> (b) Peak voltage $2V_I = 6.6$ V; peak current $V_I/\sqrt{L/C} = 3.3/126.5 = 26.1$ mA.
>
> (c) $\omega_0\propto1/\sqrt L$, so $L/4$ doubles $f_0$ to $100.7$ MHz. The peak voltage, $2V_I$, does not change; the peak current $V_I\sqrt{C/L}$ doubles to $52.2$ mA. A better layout rings faster, not smaller (in the undamped model).
>
> (d) A real circuit has resistance that removes energy each cycle, so the actual peak stays below $2V_I$ (the deviation-energy argument of Worked example 8.12) and the oscillation decays (Chapter 9). But the overshoot is still a substantial fraction of the step if the resistance is small, and a swing of that size can push a signal into the forbidden region of the digital abstraction or past the threshold of the next gate.

> **Solution 8.18**
>
> (a) False. $i = C\,dv/dt$; a jump in $v$ means $dv/dt\to\infty$ and an infinite current (or an impulse).
>
> (b) False. $v_L = L\,di/dt = 0$ only says the current is *not changing* (for example at its maximum). The inductor in a DC steady state carries current with zero voltage; in the LC step response the current is at its maximum when $v_L = 0$.
>
> (c) True. $\omega_0 = 1/\sqrt{(2L)(2C)} = 1/(2\sqrt{LC}) = \omega_0/2$.
>
> (d) False. Parallel capacitors combine to a single equivalent capacitor, so there is one independent storage element and the circuit stays first-order.
>
> (e) True. $v = V_I(1 - \cos\omega_0t)$ and the cosine averages to zero over a period, leaving $V_I$.

## 8.14 Summary

A circuit has *state* when its future depends on its past through a small number of stored quantities. For a capacitor the state variable is the voltage (the charge $q = Cv$ carries the same information), and for an inductor it is the current. For a linear circuit the response splits into a zero-state part driven by the input and a zero-input part driven by the stored state, and the two simply add.

The capacitor makes a memory: charge placed on it by a switch stays when the switch opens, and its leakage through a load $R$ sets a retention time $T = RC\ln(5/V_{OH})$ for a 5 V supply. Buffers raise $R$; refresh restores the charge (dynamic memory); a feedback loop of restoring gates holds the bit indefinitely (static memory), provided the output is decoupled from the loop. A decoder and AND gates select which of many cells stores.

The inductor obeys $v = L\,di/dt$, cannot change its current instantly, and combines like resistors. Stored energies are $\tfrac12Cv^2$ and $\tfrac12Li^2$, functions of the state alone. A first-order RL circuit has time constant $L/R_{eq}$, and every first-order variable follows initial value, final value and time constant.

With both an inductor and a capacitor the equation is second-order: $LC\,v'' + v = v_I$. Its characteristic roots are $\pm j\omega_0$ with $\omega_0 = 1/\sqrt{LC}$, giving an undamped oscillation, $v = V_I(1 - \cos\omega_0t)$ for a step from rest, because the energy passes back and forth between the two stores and nothing removes it.

- State is the minimum summary of the past needed to predict the future; capacitor voltage and inductor current are the state variables.
- Total response = zero-state response + zero-input response.
- DRAM stores a bit as charge; $T = R_{IN}C\ln(5/V_{OH})$ bounds the time before refresh.
- Feedback gives static memory; decoupling the output makes it undisturbable.
- Inductor: $v = L\,di/dt$, current continuous, series $L_1 + L_2$, parallel $L_1L_2/(L_1 + L_2)$.
- Energy: $\tfrac12Cv^2$ and $\tfrac12Li^2$.
- RL time constant $\tau = L/R_{eq}$; first-order solution $x(\infty) + (x(0^+) - x(\infty))e^{-t/\tau}$.
- Undamped LC: $\omega_0 = 1/\sqrt{LC}$; step response $V_I(1 - \cos\omega_0t)$ with peak $2V_I$; current peak $V_I\sqrt{C/L}$.
- Real wires contribute inductance, so fast gates can ring; Chapter 9 adds the resistor that damps it.

## Sources

- Anant Agarwal and Jeffrey Lang, *6.002 Circuits and Electronics*, Spring 2007, MIT OpenCourseWare, [course page](https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/). License: Creative Commons BY-NC-SA.
- Lecture 14 transcript and slides, "State and Memory": the review of the RC response, the definition of state, the zero-state and zero-input responses, the memory abstraction, the capacitor and MOSFET memory cell, the retention-time formula, the buffered, refreshed and decoupled attempts, the demonstration of static memory, and the 4-bit memory array with a decoder.
- Lecture 15 transcript, "Second-order systems": the gate-ringing motivation, the inductor element law and its integral form, the node-method derivation of the LC equation, the method of particular and homogeneous solutions with the characteristic equation, the cosine step response, and the energy-sloshing explanation with the pendulum comparison.
- Demo 12 (gate ringing), Demo 15 (digital memory) and Demo 23 (resonant LC circuit): demonstration notes.
- Homework 9 (Spring 2007): Exercises 9.1 and 9.2 (inductance and capacitance of networks; decay of an initial state; Exercises 6, 10 and 11 are adapted from them), Problem 9.2 (step and ramp responses; Exercise 9 is adapted from it), Problems 9.3 and 9.4 (switched LC and energy transfer; Exercise 16 is adapted from them, with the switch arrangement redescribed).
- Quiz 2, Spring 2007, Problems 1D, 1E and 1G (sketch a capacitor current from initial value, final value and time constant; RL step and ramp; impulse into an LC circuit): Exercises 9, 12 and 15 are adapted from them.
- Chapters 1, 3 and 7 of this book: power and energy, the digital abstraction and restoring gates, and the capacitor with the first-order RC circuit.
- Supplementary (beyond the course): the remark on Faraday's law and the solenoid inductance formula with its worked example in Section 8.5, the numbers of Worked example 8.12 and of Exercise 17, and the stated limits of the pendulum analogy are the author's.
