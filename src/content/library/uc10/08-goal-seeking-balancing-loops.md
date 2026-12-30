## 8.1 A defect rate that falls fast, then slowly

In 1987 a mid-size semiconductor firm started a Total Quality Management (TQM) programme in its wafer fabrication process. At the start, about 1500 of every million dies it produced were defective: a defect rate of 1500 parts per million, or 1500 ppm. Assignment 3 of 15.871 (Part D) reports what happened next, using data reproduced from Figure 4-5 of Sterman's *Business Dynamics*. The defect rate fell dramatically, and by 1991 it seemed to settle at a new equilibrium close to 150 ppm, a factor-of-ten improvement. The assignment points out the shape of the decline: it is rapid at first, then slows as the number of defects falls.

That shape is the subject of this chapter. It is not peculiar to semiconductors. A room warming up after its air conditioning fails, an inventory being rebuilt after a rush of orders, a backlog of e-mails being worked off, a learner closing the distance to a target skill: each moves quickly while it is far from where it is heading and ever more slowly as it gets close. Managers who see such a curve ask practical questions:

- Why does improvement slow down, even though the team is working just as hard?
- How long will it take to get, say, halfway to the floor? To 95 percent of the way?
- Where exactly will the curve level off, and what decides that level?
- If we make the improvement teams faster, do we only get to the floor sooner, or does the floor itself move?
- When we simulate this on a computer, can the computer's arithmetic mislead us?

All five have precise answers, and they come from a single structure: a **first-order balancing loop**, the simplest feedback loop that seeks a goal. "First-order" means that the loop contains one stock. The structure is so simple that its behaviour can be worked out with pencil and paper, which makes it the ideal place to learn three ideas that recur in every later model: the *time constant* and *half-life* of an adjustment, the *equilibrium* of a stock, and the *time step* of a simulation.

The chapter follows the order of Part D of Assignment 3 and of the matching problem in Recitation 3. Section 8.2 describes the anatomy of any goal-seeking process. Sections 8.3 and 8.4 build and solve the basic adjustment structure and define the time constant and half-life. Section 8.5 builds the course's defect-elimination model, Section 8.6 solves for its equilibrium, and Section 8.7 asks how well it matches the data. Section 8.8 applies the same mathematics to a room heating up and cooling down after a blackout. Section 8.9 shows what happens when the simulation's time step is chosen badly.

## 8.2 The anatomy of a goal-seeking loop

### State, goal, gap, corrective action

Assignment 3 opens Part D with a definition worth reading slowly. All goal-seeking processes consist of balancing (negative) feedback loops. In a balancing loop, the **state** of the system is compared to a **goal**, and the **gap**, or discrepancy, is assessed. **Corrective actions** respond to the sign and magnitude of the gap and bring the state of the system in line with the goal.

Each of the four words names a different thing, and it pays to keep them apart:

- The **state** is a stock: something that accumulates and that you could measure if you froze time. Examples: the temperature of a room, the defect rate of a process, the number of units in a warehouse.
- The **goal** is the value the state is being pulled towards. It may be explicit (a thermostat setting, a target inventory) or implicit (the outdoor temperature that an unheated room drifts towards; the theoretical minimum defect rate).
- The **gap** is the difference between the goal and the state. It has a sign: it tells you whether the state is too low or too high. It has a size: it tells you how far there is to go.
- The **corrective action** is a flow that changes the state. Its direction is set by the sign of the gap and its strength by the size of the gap.

### Why the loop is balancing

Draw the causal links. A higher state, for a fixed goal, means a smaller gap (goal minus state falls), so the link from state to gap is negative. A larger gap produces a stronger corrective flow, a positive link. A stronger corrective flow raises the state, another positive link. Going round the loop we meet exactly one negative link. By the sign rule of Chapter 5 (Section 5.3), a loop with an odd number of negative links is balancing: a disturbance that pushes the state up is met by a response that pushes it back down.

The same loop works in the other direction. In the defect example the state is *above* its goal, so we write the gap as state minus goal and call the corrective flow an outflow, "Defect Elimination". Then a higher defect rate means a larger gap (positive link), a larger gap means faster elimination (positive link), and faster elimination lowers the defect rate (negative link). Again one negative link: balancing. The choice of how to write the gap is a matter of convenience; the loop's polarity does not depend on it.

<!-- visual:f8-1 -->

Figure 8.1 shows both views of the structure: on the left, the causal loop diagram with its four elements and the B (balancing) symbol; on the right, the stock-and-flow diagram in which the state is a box, the corrective action is a valve on a pipe, and the goal and adjustment time are constants feeding the valve. Notice that the goal does not sit inside the loop. It is a constant (or an input) that the loop compares against. Change the goal and the same loop will chase the new value.

### The improvement cycle as a balancing loop

The defect example comes with a story about *how* the corrective action happens. Improvement work in a company is iterative. A team identifies sources of defects, often ranking them by the benefit of fixing each one (a Pareto chart). It designs a way to eliminate the most important source, runs experiments until a solution is found, and moves on to the next source. Quality professionals call this cycle Plan-Do-Check-Act, or PDCA, also known as the Deming cycle after the quality pioneer W. Edwards Deming. In the words of the assignment, the team (1) plans an experiment to test an improvement idea, (2) does the experiment, (3) checks whether it works, and (4) acts: either plans a new experiment if the first failed, or implements the solution and moves on to other sources of defects. The assignment adds that this learning loop is not unique to TQM; all learning and improvement programmes, including Six Sigma, follow an iterative process like it.

The PDCA cycle *is* the corrective action of a balancing loop. Each pass through it removes some of the remaining defects. The more defects remain, the more there is to find on each pass, which is why the corrective flow responds to the size of the gap.

> **Key idea: the four parts of a goal-seeking process**
>
> A goal-seeking process has a state (a stock), a goal, a gap (goal minus state, or state minus goal) and a corrective flow that responds to the sign and size of the gap. The loop state → gap → corrective flow → state contains one negative link, so it is a balancing loop. The goal itself is outside the loop.

### An analogy, and where it breaks

Think of steering a bicycle along a lane. When you drift left you steer right, harder the further you have drifted; as you come back to the centre line you ease off. That is a balancing loop with a goal (the centre of the lane), a state (your position), a gap (the drift) and a corrective action (the steering).

The analogy captures the logic of comparison and correction. It breaks in two places. First, a cyclist reacts almost instantly; many organisational loops contain delays in perceiving the state and in acting on the gap, and Chapter 5 (Section 5.4) showed that such delays can make a balancing loop overshoot and oscillate. The first-order loop of this chapter has no such delay, and we shall prove in Section 8.3 that it never overshoots. Second, a bicycle has momentum: steering changes your *direction*, and direction changes your *position*. That is two stocks, not one, which is why a cyclist can wobble. A first-order loop has only one stock, and the corrective flow acts directly on it.

## 8.3 The first-order adjustment structure

### The formulation

We need an equation for the corrective flow. Write $S(t)$ for the state at time $t$, $S^\ast$ for the goal (a constant for now) and

$$
G(t) = S^\ast - S(t)
$$

for the gap. Positive $G$ means the state is below the goal.

The simplest rule that respects "direction from the sign, strength from the size" is to make the flow *proportional* to the gap:

$$
\text{Net flow}(t) = \frac{G(t)}{\tau} = \frac{S^\ast - S(t)}{\tau} .
$$

The constant $\tau$ (Greek "tau") is the **adjustment time**, also called the average adjustment time, the time constant, or in the defect model the "average time required to eliminate defects". It must be positive. It has units of time, and the units check confirms the formula: if $S$ is in units (say, degrees or ppm), the gap is in units, and dividing by a time in hours or years gives units per hour or per year, which is what a flow must be. The course stresses this check for every equation (Chapter 2, Section 2.7); here it also tells you that $\tau$ cannot be dimensionless.

The meaning of $\tau$ is visible in the formula. If the flow stayed at its *current* value, the gap would be closed in exactly

$$
\frac{G}{G/\tau} = \tau
$$

time units. So $\tau$ is "the time it would take to close the present gap if we kept going at the present speed". The phrase "if we kept going at the present speed" is the catch: we do not, because as the gap shrinks the flow shrinks with it.

Recitation 4 of the course uses the same idea when it asks for the order equation of a firm that "seeks to close any inventory gaps over a 2-week period": the part of the order flow that corrects the inventory is the inventory gap divided by 2 weeks. Chapter 9 develops that stock-management structure in full; here we stay with the bare loop.

### Why proportional, and not constant?

A natural alternative would be to close the gap at a *constant* rate, as if a team removed 300 ppm of defects every year regardless of how many remained. Chapter 7 showed what a constant net flow does to a stock: it produces a straight line. A straight line heading for a goal does not stop when it arrives. It needs an extra rule ("stop when you get there") and, in a real organisation, it would imply that the last few defects are as easy to find as the first few.

The proportional rule says the opposite, and for an improvement programme it is the more realistic statement: the first defects found are the big, obvious ones; once they are gone, each further improvement is harder to find, so less is removed per unit time. The rule also needs no "stop" instruction. When the gap is zero, the flow is zero, and the state stays where it is.

### Solving the equation

The stock accumulates its net flow, so (Chapter 7, Section 7.3) the slope of the stock is the net flow:

$$
\frac{dS}{dt} = \frac{S^\ast - S}{\tau} .
$$

Because $S^\ast$ is constant, the gap changes at minus the rate of the state: $dG/dt = d(S^\ast - S)/dt = -\,dS/dt$. Substituting,

$$
\frac{dG}{dt} = -\frac{G}{\tau} .
$$

This says that the gap shrinks at a rate proportional to itself. To solve it, multiply both sides by $e^{t/\tau}$ and move everything to one side:

$$
e^{t/\tau}\frac{dG}{dt} + \frac{1}{\tau}e^{t/\tau}\,G = 0 .
$$

The left-hand side is exactly the derivative of the product $e^{t/\tau}G(t)$, by the product rule, because $\frac{d}{dt}e^{t/\tau} = \frac{1}{\tau}e^{t/\tau}$. So

$$
\frac{d}{dt}\Big(e^{t/\tau}\,G(t)\Big) = 0 .
$$

A function with zero derivative everywhere is constant. Its value at $t = 0$ is $e^{0}G(0) = G(0)$, so $e^{t/\tau}G(t) = G(0)$ for all $t$, that is,

$$
G(t) = G(0)\,e^{-t/\tau}, \qquad S(t) = S^\ast - \big(S^\ast - S(0)\big)\,e^{-t/\tau} .
$$

This argument proves more than a formula. It shows that *every* solution has this form, because we never assumed what $G$ looked like: we started from an arbitrary solution and showed it must equal $G(0)e^{-t/\tau}$. So the solution is unique.

Sanity check. At $t = 0$ the formula gives $S(0)$, as it must. As $t \to \infty$, $e^{-t/\tau} \to 0$ and $S(t) \to S^\ast$. Differentiating, $dS/dt = (S^\ast - S(0))e^{-t/\tau}/\tau = G(t)/\tau$, which is the original equation.

The behaviour is **exponential approach** to the goal, also called goal-seeking or exponential decay of the gap. It is the mirror image of the exponential growth produced by a first-order reinforcing loop: there, $dX/dt = gX$ makes $X$ grow at a rate proportional to itself; here, the *gap* decays at a rate proportional to itself.

### Three consequences

The formula $G(t) = G(0)e^{-t/\tau}$ delivers three facts that hold for every first-order linear balancing loop.

**No overshoot.** The exponential $e^{-t/\tau}$ is always positive. So $G(t)$ always has the same sign as $G(0)$: if the state starts below the goal it stays below, and if it starts above it stays above. The state never crosses the goal. It also moves monotonically, since $dS/dt = G/\tau$ never changes sign. A first-order loop *cannot* oscillate. When you see a simulated first-order stock oscillating, the oscillation is coming from somewhere else, and Section 8.9 will show one common culprit.

**The goal is never reached in finite time.** Since $e^{-t/\tau} > 0$, the gap is never exactly zero. In practice it becomes negligible, and the next section measures how fast.

**The same fraction of the gap is closed in every interval of the same length.** Over any interval of length $h$, the gap is multiplied by $e^{-h/\tau}$, regardless of where the interval starts:

$$
\frac{G(t + h)}{G(t)} = \frac{G(0)e^{-(t+h)/\tau}}{G(0)e^{-t/\tau}} = e^{-h/\tau} .
$$

This is the signature of a first-order loop. It is what makes the curve fall "rapid at first, then slower": the same *fraction* of a large gap is a large amount, and the same fraction of a small gap is a small amount.

> **Worked example 8.1: rebuilding a stock of trained staff**
>
> A hospital wants 120 trained nurses on a ward and has 80. Recruitment and training close the shortfall with an adjustment time of 5 months, and nothing else changes the stock. So $S^\ast = 120$, $S(0) = 80$, $G(0) = 40$ nurses, $\tau = 5$ months.
>
> Initial flow: $G(0)/\tau = 40/5 = 8$ nurses per month. At that speed the gap would close in 5 months.
>
> After 5 months: $G(5) = 40e^{-1} = 40 \times 0.367879 = 14.715$ nurses, so $S(5) = 120 - 14.715 = 105.285$. Only 63.2 percent of the gap has gone, not all of it.
>
> After 10 months: $G(10) = 40e^{-2} = 5.413$, so $S(10) = 114.587$. The second 5 months removed 63.2 percent of what was left after the first 5.
>
> Units: $\tau$ in months, $G$ in nurses, flow in nurses per month. ✓

## 8.4 Time constant and half-life

### The time constant

Worked example 8.1 showed that after one adjustment time, 63.2 percent of the gap is closed. That number does not depend on the example. Setting $t = \tau$ in the solution gives $G(\tau) = G(0)e^{-1}$, and $e^{-1} = 0.367879\ldots$, so 36.8 percent of the gap remains and 63.2 percent has been closed. For this reason $\tau$ is called the **time constant** of the loop: it is the natural clock of the adjustment.

Setting $t = k\tau$ for $k = 1, 2, 3, 4, 5$ gives the table every system dynamicist carries in their head:

| Elapsed time | Fraction of gap remaining $e^{-k}$ | Fraction of gap closed |
|---|---|---|
| $\tau$ | 0.368 | 63.2% |
| $2\tau$ | 0.135 | 86.5% |
| $3\tau$ | 0.050 | 95.0% |
| $4\tau$ | 0.018 | 98.2% |
| $5\tau$ | 0.007 | 99.3% |

A practical summary: a first-order adjustment is about 95 percent complete after three time constants and effectively complete after four or five.

### A geometric meaning: the tangent reaches the goal after one time constant

There is a second way to see $\tau$ on a graph. At any time $t$ draw the tangent to the curve $S(t)$. Its slope is $dS/dt = G(t)/\tau$. Following the tangent for a time $h$ changes the state by $h\,G(t)/\tau$. The tangent reaches the goal when this change equals the whole gap $G(t)$, that is, when

$$
h\,\frac{G(t)}{\tau} = G(t) \quad\Longrightarrow\quad h = \tau .
$$

So at every point of the curve, the tangent line hits the goal exactly one time constant later. This is the precise version of the statement that $\tau$ is "the time to close the gap if you kept going at the current speed". It also gives a quick way to read $\tau$ off a plotted curve: draw the tangent at the start and see where it crosses the goal line.

### The half-life

The **half-life** $t_{1/2}$ is the time it takes for the gap to fall to half its value. From the solution, $G(t_{1/2}) = \tfrac12 G(0)$ means

$$
e^{-t_{1/2}/\tau} = \tfrac12 .
$$

Take natural logarithms of both sides. The logarithm undoes the exponential, $\ln e^{x} = x$, and $\ln \tfrac12 = -\ln 2$:

$$
-\frac{t_{1/2}}{\tau} = -\ln 2 \quad\Longrightarrow\quad t_{1/2} = \tau\ln 2 \approx 0.693\,\tau .
$$

Because the gap shrinks by the same fraction in every interval of the same length, the half-life does not depend on when you start counting or on how large the gap is. After one half-life half the gap remains, after two a quarter, after three an eighth. In general, after time $t$

$$
\frac{G(t)}{G(0)} = \left(\tfrac12\right)^{t/t_{1/2}} ,
$$

which is the same formula written with base $\tfrac12$ instead of base $e$: indeed $(\tfrac12)^{t/(\tau\ln 2)} = e^{-\ln 2\cdot t/(\tau \ln 2)} = e^{-t/\tau}$.

A rule of thumb: the half-life is about 70 percent of the time constant. This is the decay twin of the "rule of 70" for the doubling time of exponential growth, and for the same reason ($\ln 2 \approx 0.7$).

<!-- visual:f8-2 -->

Figure 8.2 plots the gap fraction $G(t)/G(0)$ against time measured in units of $\tau$. Look for three marks: the dotted lines at $t = \tau\ln 2$ (half the gap left), at $t = \tau$ (36.8 percent left) and at $t = 3\tau$ (5 percent left). The dashed tangent from the starting point hits zero at $t = \tau$. The lower panel shows the same curve as a rising state approaching a goal from below and a falling state approaching from above; the two are mirror images, which is the point: the mathematics depends only on the gap.

### Reading the half-life from data

Half-lives are easy to read from observations. If the gap was $G_1$ at time $t_1$ and $G_2$ at a later time $t_2$, and the process is first-order with constant $\tau$, then $G_2/G_1 = e^{-(t_2 - t_1)/\tau}$. Solving for $\tau$:

$$
\tau = \frac{t_2 - t_1}{\ln(G_1/G_2)}, \qquad t_{1/2} = \tau\ln 2 = (t_2 - t_1)\,\frac{\ln 2}{\ln(G_1/G_2)} .
$$

With three or more observations you can do something better than estimate: you can *test* the first-order assumption. Equal time intervals must show equal gap ratios. Equivalently, $\ln G(t) = \ln G(0) - t/\tau$ is a straight line in $t$ with slope $-1/\tau$; if the logarithm of the observed gap does not fall on a straight line, the process is not a first-order loop with a constant time constant. Section 8.8 applies this test to the course's blackout data.

> **Worked example 8.2: time constant and half-life of defect elimination**
>
> In the course's defect model the average time to eliminate defects is $\tau = 0.75$ years (9 months). Ignore for now any new defects, and take the goal to be 0 ppm.
>
> Half-life: $t_{1/2} = 0.75 \ln 2 = 0.75 \times 0.693147 = 0.519860$ years, which is $0.519860 \times 12 = 6.24$ months. Every six and a quarter months the defect rate halves.
>
> Time for a factor-of-ten reduction, $1500 \to 150$ ppm: we need $e^{-t/\tau} = 1/10$, so $t = \tau\ln 10 = 0.75 \times 2.302585 = 1.727$ years, about 20.7 months. In half-lives: $\ln 10/\ln 2 = 3.32$ half-lives, and $3.32 \times 0.5199 = 1.727$ ✓.
>
> After one time constant (9 months) the defect rate would be $1500e^{-1} = 551.8$ ppm; after three, $1500e^{-3} = 74.7$ ppm.

The firm's data, however, did not keep falling towards zero. They levelled off near 150 ppm. Something in the real system works against the improvement loop, and the next section adds it.

## 8.5 The defect-elimination model

### The specification

Assignment 3, Part D1, asks for a model of the improvement process and gives a precise specification, with the instruction to follow it exactly and add no structure beyond it. Here is that specification, item by item, with the reasoning behind each.

- **The state is the defect rate**, measured in ppm, and it was 1500 ppm in 1987. The assignment warns about a trap in the name: despite being called a "rate", the defect rate is *not* a flow. It is a stock describing the state of the process, the ratio of defective dies to dies produced. You could measure it at an instant (inspect today's output), and it persists if nothing changes. Its units are ppm, a pure number (parts per million), not ppm per year.
- **The outflow is the Defect Elimination Rate.** The defect rate falls when the improvement team identifies and eliminates a root cause.
- **Elimination depends on how many defects can be eliminated and on the average time to eliminate them.** The number that can be eliminated is the gap between the current defect rate and the **theoretical minimum defect rate**. That minimum depends on the process and on the definition of a defect. The assignment gives examples both ways: the theoretical minimum rate of late deliveries is zero, but the time to build a house, or the cycle time of semiconductor fabrication, has a minimum above zero even in the best imaginable conditions. For this model the theoretical minimum defect level is zero.
- **The average elimination time is 0.75 years (9 months).** According to the assignment it depends on how much improvement each PDCA iteration achieves on average and on the PDCA cycle time: more improvement per cycle and more cycles per year mean a shorter elimination time. Both are set by the complexity of the process and the time to design and run experiments; in a fab, an experiment takes as long as running a wafer through the line and analysing the result. Data collected before the TQM programme suggested 9 months was reasonable.
- **The inflow is the Defect Introduction Rate**, constant at 250 ppm per year. Equipment wear, changes in equipment, employee turnover and changes in the product mix keep introducing new sources of defects.

### Equations and units

Write $D(t)$ for the defect rate (ppm), $D_{\min}$ for the theoretical minimum (ppm), $\tau$ for the average elimination time (years) and $I$ for the defect introduction rate (ppm/year). The model, in the Vensim form of Chapter 2 and as equations, is:

```
Defect Rate               = INTEG(Defect Introduction Rate - Defect Elimination Rate, 1500)   [ppm]
Defect Elimination Rate   = (Defect Rate - Theoretical Minimum Defect Rate) / Average Time to Eliminate Defects   [ppm/year]
Defect Introduction Rate  = 250       [ppm/year]
Theoretical Minimum Defect Rate = 0   [ppm]
Average Time to Eliminate Defects = 0.75   [year]
```

$$
\frac{dD}{dt} = I - \frac{D - D_{\min}}{\tau}, \qquad D(0) = 1500 \text{ ppm}.
$$

The units check line by line: the elimination flow is ppm divided by years, ppm/year ✓; the introduction flow is ppm/year ✓; the stock accumulates (ppm/year) times years, ppm ✓.

<!-- visual:f8-3 -->

The left panel of Figure 8.3 shows the stock-and-flow diagram: the Defect Rate box, the introduction inflow from a cloud on the left, the elimination outflow to a cloud on the right, and the balancing loop B1 (Defect Rate → Defect Elimination Rate → Defect Rate) that the PDCA cycle forms. The introduction inflow is not part of any loop: it is an exogenous constant pushing the stock up. The right panel shows what this structure does, which the rest of this section and the next derive: the base run falls from 1500 ppm towards a floor of 187.5 ppm, and two further runs show how the elimination time moves both the speed and the floor. The two values stated for the firm's data (1500 ppm in 1987, about 150 ppm by 1991) are marked as points.

### Where the elimination time comes from (beyond the course)

The assignment says the elimination time is shorter when each PDCA cycle achieves more and when cycles are faster, but it does not give a formula. Here is one, as an author-built illustration. Suppose each cycle, lasting $c$ years, removes a fraction $f$ of the defects that can still be eliminated (with $0 < f < 1$). After $n$ cycles the removable gap has been multiplied by $(1 - f)^n$. After time $t$, $n = t/c$ cycles have run, so the gap fraction is

$$
(1 - f)^{t/c} = e^{\,t\ln(1 - f)/c} .
$$

Matching this with $e^{-t/\tau}$ gives

$$
\tau = \frac{c}{-\ln(1 - f)} \approx \frac{c}{f} \quad\text{when } f \text{ is small},
$$

because $-\ln(1 - f) = f + f^2/2 + f^3/3 + \cdots \approx f$. The formula says exactly what the assignment says in words: $\tau$ falls when $f$ (improvement per cycle) rises and when $c$ (cycle time) falls. For example, if each cycle removes 25 percent of the remaining removable defects, $\tau = 0.75$ years requires a cycle time of $c = 0.75 \times (-\ln 0.75) = 0.75 \times 0.287682 = 0.2158$ years, about 2.6 months or 11.2 weeks. The small-$f$ approximation would give $c = 0.75 \times 0.25 = 0.1875$ years: close, but 13 percent short, because $f = 0.25$ is not very small.

This discrete picture is a stepping stone. The model itself is continuous: it treats the removal of many defect sources, by several teams with overlapping cycles, as a smooth outflow.

### What the model does

The equation does not yet look like the pure gap-closing equation of Section 8.3, because of the inflow $I$. A little algebra makes it look exactly like it. Put both terms over the common denominator $\tau$:

$$
\frac{dD}{dt} = \frac{I\tau - (D - D_{\min})}{\tau} = \frac{(D_{\min} + I\tau) - D}{\tau} .
$$

Define $D^\ast = D_{\min} + I\tau$. Then

$$
\frac{dD}{dt} = \frac{D^\ast - D}{\tau} ,
$$

which is the first-order adjustment equation with goal $D^\ast$ and time constant $\tau$. Its solution, by Section 8.3, is

$$
D(t) = D^\ast + \big(D(0) - D^\ast\big)\,e^{-t/\tau} .
$$

With the base-case numbers, $D^\ast = 0 + 250 \times 0.75 = 187.5$ ppm and $D(0) - D^\ast = 1312.5$ ppm, so $D(t) = 187.5 + 1312.5\,e^{-t/0.75}$, with $t$ in years since 1987.

| Years after 1987 | $D(t)$, ppm | Fraction of the initial gap to 187.5 still open |
|---|---|---|
| 0 | 1500.0 | 1.000 |
| 0.5 | 861.4 | 0.513 |
| 0.75 | 670.3 | 0.368 |
| 1 | 533.5 | 0.264 |
| 2 | 278.7 | 0.069 |
| 3 | 211.5 | 0.018 |
| 4 | 193.8 | 0.005 |
| 5 | 189.2 | 0.001 |

The model's behaviour, as Part D2a asks you to describe it: the defect rate falls rapidly at first and then ever more slowly, approaching 187.5 ppm from above, with no overshoot. In the first year it drops by almost 1000 ppm; in the fourth year by less than 18 ppm. The elimination flow starts at $(1500 - 0)/0.75 = 2000$ ppm/year, so the net flow is $250 - 2000 = -1750$ ppm/year, and it falls over time towards 250 ppm/year, where it exactly cancels the introduction rate.

> **Worked example 8.3: does the stock reach equilibrium after 9 months?**
>
> Part D2c asks whether the defect stock reaches equilibrium after 9 months, the average defect elimination time, and to explain why or why not by the model's structure.
>
> No. At $t = \tau = 0.75$ years, $D = 187.5 + 1312.5e^{-1} = 187.5 + 482.84 = 670.34$ ppm. About 63 percent of the way from 1500 to 187.5 has been covered, and 482.8 ppm of the gap remains.
>
> The structural reason: the elimination flow is proportional to the *remaining* gap. If the team kept eliminating at its initial pace of 2000 ppm/year, net $-1750$ ppm/year, it would cover the whole 1312.5 ppm gap in $1312.5/1750 = 0.75$ years: exactly one time constant (the tangent property of Section 8.4). But the pace falls as the easy defects are found, so after 9 months only 63 percent is done. Being 95 percent of the way takes three time constants, $2.25$ years, and 99 percent about $4.6\tau = 3.45$ years. In the strict mathematical sense the stock never reaches equilibrium in finite time.

## 8.6 Equilibrium: inflow equals outflow

### Setting up the equation

A stock is in **equilibrium** when it does not change, which by the stock equation happens exactly when its total inflow equals its total outflow. Part D4 asks you to set up that equation for the defect model and solve it. Writing $D^\ast$ for the equilibrium defect rate,

$$
\underbrace{I}_{\text{inflow}} = \underbrace{\frac{D^\ast - D_{\min}}{\tau}}_{\text{outflow}} .
$$

Multiply both sides by $\tau$ (allowed, since $\tau > 0$): $I\tau = D^\ast - D_{\min}$. Add $D_{\min}$ to both sides:

$$
D^\ast = D_{\min} + I\,\tau .
$$

This is the same $D^\ast$ that appeared as the "effective goal" in Section 8.5, which is no coincidence: the effective goal of a first-order loop is exactly the value at which its net flow is zero. Units: ppm $+$ (ppm/year)(year) $=$ ppm ✓. With the base case, $D^\ast = 0 + 250 \times 0.75 = 187.5$ ppm. Check: at 187.5 ppm the elimination flow is $187.5/0.75 = 250$ ppm/year, equal to the introduction rate ✓.

### What determines the equilibrium, and why

Part D4a asks what determines the final level, and D4b whether it depends on the average elimination time. The formula answers both.

The equilibrium is the theoretical minimum plus an **excess** $I\tau$. It depends on the minimum, on the introduction rate and on the elimination time. It does *not* depend on the initial defect rate: the 1500 ppm of 1987 is forgotten, exponentially, by the system.

And yes, it depends on the elimination time, in direct proportion. This surprises many students, who expect $\tau$ to affect only the *speed* of improvement. The reasoning is this. In equilibrium, elimination must remove 250 ppm per year to cancel introduction. The elimination process removes, per year, a fraction $1/\tau$ of the excess over the minimum. So the excess must be large enough that $1/\tau$ of it is 250 ppm/year: the excess must be $250\tau$. A slow process ($\tau$ large) needs a large stock of removable defects to keep up with the inflow; a fast one ($\tau$ small) keeps up with a small stock. The equilibrium is a balance between two rates, so anything that changes either rate changes the balance.

The relation "excess stock $=$ inflow $\times$ average time in the stock" is a general one. Each defect source enters at rate $I$ and lives in the system for an average time $\tau$ before it is eliminated, so on average $I\tau$ of them are present. The same logic gives the number of customers in a shop (arrival rate times average visit length) or the number of patients in a hospital ward.

### The equilibrium is stable

An equilibrium is **stable** if the system returns to it after a disturbance. Here the deviation $D - D^\ast$ obeys $d(D - D^\ast)/dt = -(D - D^\ast)/\tau$, so it decays exponentially from either side. If a new piece of equipment suddenly raised the defect rate by 100 ppm above equilibrium, the excess would halve every $\tau\ln 2$ years. This is the defining property of a balancing loop: it restores its equilibrium.

> **Worked example 8.4: exploring the elimination time (Part D3)**
>
> Keep $D(0) = 1500$, $I = 250$ and $D_{\min} = 0$, and vary $\tau$. Use $D^\ast = 250\tau$ and $D(t) = D^\ast + (1500 - D^\ast)e^{-t/\tau}$. The time to fall to 300 ppm solves $(1500 - D^\ast)e^{-t/\tau} = 300 - D^\ast$, so $t_{300} = \tau\ln\big((1500 - D^\ast)/(300 - D^\ast)\big)$, valid when $D^\ast < 300$.
>
> | $\tau$ (years) | $D^\ast$ (ppm) | half-life (years) | $D(1)$ (ppm) | $D(4)$ (ppm) | $t_{300}$ (years) | initial elimination (ppm/yr) |
> |---|---|---|---|---|---|---|
> | 0.5 | 125.0 | 0.347 | 311.1 | 125.5 | 1.03 | 3000 |
> | 0.6 | 150.0 | 0.416 | 405.0 | 151.7 | 1.32 | 2500 |
> | 0.75 | 187.5 | 0.520 | 533.5 | 193.8 | 1.84 | 2000 |
> | 1.0 | 250.0 | 0.693 | 709.8 | 272.9 | 3.22 | 1500 |
>
> Check one row by hand: for $\tau = 1$, $D(1) = 250 + 1250e^{-1} = 250 + 459.85 = 709.85$, and $t_{300} = \ln(1250/50) = \ln 25 = 3.219$.
>
> A shorter elimination time does two things at once: the defect rate falls faster *and* settles lower. Going from 9 months to 6 months cuts the floor by a third (187.5 to 125 ppm) and the time to reach 300 ppm by 44 percent. The elimination time also shapes every other variable: the initial elimination flow is $1500/\tau$, so it is twice as large for $\tau = 0.5$ as for $\tau = 1$, and it falls towards the same final 250 ppm/year in every case.

The policy lesson is worth stating plainly. Making the PDCA cycle faster or more effective (shorter $\tau$) is the only lever *inside* this model's loop. Reducing the introduction rate $I$ (better equipment maintenance, lower staff turnover, fewer product changes) is a lever *outside* the loop, and it lowers the floor without changing the speed. The theoretical minimum is the floor that no amount of either can break.

<!-- visual:i8-1 -->

The interactive simulates the defect model. You can move the initial defect rate, the theoretical minimum, the introduction rate and the elimination time, and also the simulation time step (Section 8.9). Things to try: set $I = 0$ and confirm the floor is the theoretical minimum; double $\tau$ and watch both the speed and the floor change; set $D(0)$ *below* $D^\ast$ (say 100 ppm) and watch the defect rate *rise* to its equilibrium, which is what happens to a well-run process if the improvement programme is cut back.

### The theoretical minimum

The theoretical minimum $D_{\min}$ enters the equilibrium additively: raise it by 50 ppm and the floor rises by 50 ppm, with no change in speed. It is the true goal of the improvement loop, the level the PDCA cycle would reach if nothing new went wrong. Choosing it is a modelling decision with consequences. If the real process has a nonzero minimum (some defects arise from physics that no experiment can remove), a model with $D_{\min} = 0$ will overstate how much improvement remains possible, and a manager who believes it may keep pushing teams towards an unreachable target. Conversely, setting the minimum too high hides genuine opportunity. The assignment's examples of nonzero minima (house-building time, fab cycle time) are worth remembering: for time-like quantities the floor is almost never zero.

## 8.7 Model versus data, relative to purpose

Part D2b asks how well the simulation matches the historical data, and whether the differences are likely to matter *if the goal is to understand the dynamics of process improvement and to design effective improvement programmes*. The second half of the question is the important one. A model is a tool for a purpose; whether its fit is "good enough" depends on what you want to use it for.

The extracted text of the assignment that this book works from describes the data in words and two numbers: about 1500 ppm in 1987 and a new equilibrium close to 150 ppm by 1991, with a decline that is rapid at first and then slows. (The course also provides the series itself as a Vensim data file, "Defects Data", with instructions on loading it; the numbers in that file are not part of our source text, so the comparison below uses only the stated values.)

Against these:

- **Mode of behaviour.** The model reproduces the shape: a rapid initial fall that slows as defects decline, levelling off with no overshoot. This is the qualitative pattern of a first-order balancing loop and it matches the description.
- **Starting point.** It matches by construction ($D(0) = 1500$).
- **Final level.** The model's floor is 187.5 ppm, which is 37.5 ppm (25 percent) above the observed 150 ppm. Its 1991 value ($t = 4$) is 193.8 ppm, 43.8 ppm (29 percent) above it. Either way, roughly 40 ppm, or a quarter, too high.

Is that difference important for the stated purpose? For understanding *why* defects fall the way they do, probably not: the model explains the decelerating decline (diminishing returns to finding root causes), the existence of a floor above the theoretical minimum (new defects keep arriving), and the dependence of that floor on both the introduction rate and the speed of the improvement cycle. Those insights would survive any reasonable recalibration. For a *quantitative* question, such as "how many more ppm can we still gain?", a 25 percent error in the floor matters, and the parameters deserve a second look.

The model also tells you which parameters could explain the gap. The floor is $D_{\min} + I\tau$. A floor of 150 ppm with $D_{\min} = 0$ needs $I\tau = 150$: for example $\tau = 0.6$ years with $I = 250$, or $\tau = 0.75$ years with $I = 200$. Both are plausible: the 9-month elimination time was estimated from data collected *before* TQM started, and a TQM programme might well speed up the PDCA cycle; equally, a more disciplined process might introduce fewer new defects. The equilibrium alone cannot tell these two explanations apart, because it depends only on the product $I\tau$. The *speed* of the decline can: the half-life is $\tau\ln 2$, so the early part of the data identifies $\tau$, and the floor then identifies $I$. This is a small example of a large theme of the course (taken up in Chapter 12 on calibration): different data features pin down different parameters, and a model fitted to one feature may be wrong about another.

> **Warning: fit is not validity**
>
> A model with enough adjustable parameters can be made to match almost any single curve. A good fit is evidence only if the structure is right and the parameters are plausible on independent grounds. Conversely, a model whose numbers are somewhat off but whose structure is right may be more useful for policy than a curve fitted to the data with no causal content.

## 8.8 Newtonian heating and cooling: the blackout

### The problem

Recitation 3 (Part D) gives a second goal-seeking process, physical rather than managerial. An HVAC system keeps a room at a constant temperature. During a peak load on the electricity grid the power goes out, and the room temperature starts rising towards the outside temperature, taken for simplicity to be constant at 90°F. While waiting for the utility company to fix the blackout, the occupants record the room temperature:

| Hours after the power went out | Room temperature (°F) |
|---|---|
| 0 | 70 |
| 10 | 80 |
| 20 | 85 |

The recitation asks what information the table contains, with the hint "think about half-life"; then asks you to build a simple model of the warming as an exponential process; then to use the same model to predict what happens to the same room in winter if the heating breaks, with the room starting at 70°F and the outside at a constant 30°F. In how many hours would the room reach 50°F?

### Why a room is a first-order balancing loop (beyond the course)

The recitation takes the exponential shape as given. The physics behind it is Newton's law of cooling, and it is worth seeing why it produces exactly the structure of Section 8.3.

The stock is the heat stored in the room's air, walls and furniture. Its temperature $T$ is that heat divided by the room's **heat capacity** $C$ (energy needed to raise the room by one degree). Heat flows through the walls and windows at a rate proportional to the temperature difference between outside and inside; the constant of proportionality is $1/R$, where $R$ is the **thermal resistance** of the building envelope (good insulation means large $R$). So the net heat flow into the room is $(T_{\text{out}} - T)/R$, and since a heat flow $Q$ changes temperature at the rate $Q/C$,

$$
\frac{dT}{dt} = \frac{T_{\text{out}} - T}{R\,C} .
$$

This is the first-order adjustment equation with goal $T_{\text{out}}$ and time constant $\tau = RC$. The goal is not chosen by anyone: it is the temperature at which the heat flow stops. There is no manager and no thermostat, but the logic of a balancing loop is there all the same: a warmer room gains heat more slowly, so the gap closes at a rate proportional to its size. In this book's words, the goal of such a physical process is *implicit*.

Two facts about $\tau = RC$ matter for the recitation. First, it depends only on the building (insulation and thermal mass), not on the temperatures. So the same room has the same $\tau$ in summer and in winter, *if* the conditions that set $R$ and $C$ are the same. Second, a larger, heavier or better-insulated room has a longer time constant and takes longer to drift.

### What the table tells us

The gaps between the outside temperature and the room are $90 - 70 = 20$, $90 - 80 = 10$ and $90 - 85 = 5$ degrees at hours 0, 10 and 20. In each 10-hour interval the gap halves. The recitation solution reads it exactly this way: the half-life of the temperature increase is 10 hours, since the initial 20°F gap was half closed in 10 hours, and the second line confirms it.

Notice what the confirmation does. Two readings would always let you *compute* a half-life, whether or not the process is first-order. The third reading is a *test*: if the process were not first-order with a constant time constant, the second interval would not show the same ratio. On a logarithmic scale the test is the straight-line check of Section 8.4: $\ln 20 = 2.996$, $\ln 10 = 2.303$, $\ln 5 = 1.609$, which fall by the same $0.693 = \ln 2$ in each 10-hour step.

From the half-life, $\tau = t_{1/2}/\ln 2 = 10/0.693147 = 14.43$ hours.

> **Worked example 8.5: the summer model**
>
> The Vensim model has one stock and one flow:
>
> `Room Temperature = INTEG(Warming Rate, 70)` in °F; `Warming Rate = (Outside Temperature - Room Temperature) / Time Constant` in °F/hour; `Outside Temperature = 90` in °F; `Time Constant = 14.43` in hours.
>
> Its solution is $T(t) = 90 - 20\,e^{-t/14.427} = 90 - 20\left(\tfrac12\right)^{t/10}$.
>
> Checks against the data: $T(10) = 90 - 20 \times 0.5 = 80$ ✓ and $T(20) = 90 - 20 \times 0.25 = 85$ ✓.
>
> Predictions: $T(5) = 90 - 20 \times 0.5^{0.5} = 90 - 14.14 = 75.86$°F; $T(30) = 90 - 20 \times 0.125 = 87.5$°F; $T(40) = 90 - 20 \times 0.0625 = 88.75$°F. The initial warming rate is $20/14.427 = 1.386$°F per hour, and at that pace the room would reach 90°F in 14.43 hours: the tangent property again.

> **Worked example 8.6: the winter prediction**
>
> In winter the room starts at 70°F and the outside is 30°F, so the gap is $30 - 70 = -40$ degrees: the state is above its goal and the room cools. The target of 50°F corresponds to a gap of $30 - 50 = -20$ degrees, exactly half the initial gap.
>
> So the room reaches 50°F after one half-life: **10 hours**. In general, the time to go from gap $G_0$ to gap $G_1$ (same sign) is $t = \tau\ln(G_0/G_1) = t_{1/2}\ln(G_0/G_1)/\ln 2$, and here $G_0/G_1 = (-40)/(-20) = 2$, so $t = t_{1/2} = 10$ hours.
>
> The answer is the same as for the summer case even though the gap is twice as large and has the opposite sign. That is the point of the exercise: the half-life is a property of the loop (of $\tau$), not of the size or direction of the gap. A larger gap simply means faster heat flow, in exact proportion.

<!-- visual:f8-4 -->

Figure 8.4 shows the two predictions on one chart. The upper curve rises from 70°F towards the dashed summer goal of 90°F and passes through the three recorded points; the lower curve falls from 70°F towards the dashed winter goal of 30°F and crosses 50°F at hour 10. Both curves have the same half-life, so their gaps to their own goals shrink in lockstep: at every time the winter gap is exactly twice the summer gap and of opposite sign.

### Assumptions, and where the prediction could fail

The winter prediction rests on several assumptions, each of which a careful modeller should state:

- **The same time constant.** In winter, wind often strips heat from walls faster, which lowers the effective $R$ and shortens $\tau$; the room would then reach 50°F sooner than 10 hours.
- **A constant outside temperature.** Real outdoor temperatures follow a daily cycle; the "goal" then moves, and the room chases a moving target.
- **No heat sources inside.** People, lights and appliances produce heat. In the language of the defect model, they are an inflow outside the loop, and they move the equilibrium away from the outside temperature, just as the defect introduction rate kept the defect floor above its theoretical minimum.
- **Linearity.** Newton's law treats heat flow as proportional to the temperature difference. Radiation and natural convection make the flow grow somewhat faster than that for large differences; for the moderate differences of the problem the linear law is a reasonable approximation.

The third bullet deserves a calculation, because it shows that the equilibrium formula of Section 8.6 is not specific to defects.

> **Worked example 8.7: a room with people in it (beyond the course)**
>
> Suppose the occupants and their equipment add heat that, alone, would warm the room at $q = 0.2$°F per hour. The winter model becomes $dT/dt = (30 - T)/\tau + q$ with $\tau = 14.427$ hours. Inflow equals outflow when $(T^\ast - 30)/\tau = q$, so the equilibrium is $T^\ast = 30 + q\,\tau = 30 + 0.2 \times 14.427 = 32.885$°F.
>
> This is the analogue of $D^\ast = D_{\min} + I\tau$. Measured from the new equilibrium, the gaps are $70 - 32.885 = 37.115$ at the start and $50 - 32.885 = 17.115$ at the target, so the time to reach 50°F is $\tau\ln(37.115/17.115) = 14.427 \times 0.7741 = 11.17$ hours, about 70 minutes longer than without the occupants.

<!-- visual:i8-2 -->

The interactive lets you run the blackout experiment yourself. Set the outside temperature, the starting temperature, the half-life and an internal heat gain, choose a target temperature, and read off the time constant, the equilibrium and the time to reach the target. Try the recitation's two cases first, then double the half-life (better insulation) and see the time to 50°F double; then add internal heat until the equilibrium rises above 50°F, at which point the room never gets that cold and the readout says so.

## 8.9 The time step: when the simulation misbehaves, not the system

### The question

Every simulation in this chapter so far used the exact solution. Vensim does not: it advances the model in steps of length $\Delta t$ (the time step, "dt" for "delta time") using Euler's method (Chapter 2, Section 2.2; Chapter 7, Section 7.7). Part D5 of Assignment 3 asks you to explore how sensitive the defect model is to that choice, before which it asks you to read Appendix A of *Business Dynamics*. Its questions: (a) change the time step from 0.125 to 0.0625 years; is there a substantial difference? (b) What happens with dt equal to 0.5 years, and why? (c) What happens with dt equal to 1 year, and why?

The first-order loop is the one model in which these questions can be answered exactly, by algebra.

### Euler's method on a first-order loop

Euler's rule freezes the net flow at its value at the start of each step:

$$
D_{k+1} = D_k + \Delta t\left(I - \frac{D_k - D_{\min}}{\tau}\right),
$$

where $D_k$ is the simulated defect rate at time $k\,\Delta t$. Subtract $D^\ast = D_{\min} + I\tau$ from both sides. On the right, note that $I - (D_k - D_{\min})/\tau = (D^\ast - D_k)/\tau$ (the algebra of Section 8.5), so

$$
D_{k+1} - D^\ast = (D_k - D^\ast) - \frac{\Delta t}{\tau}(D_k - D^\ast) = \left(1 - \frac{\Delta t}{\tau}\right)(D_k - D^\ast) .
$$

Write $e_k = D_k - D^\ast$ for the simulated gap to equilibrium and $x = \Delta t/\tau$ for the time step measured in time constants. Then each step multiplies the gap by the same factor:

$$
e_{k+1} = (1 - x)\,e_k, \qquad e_k = (1 - x)^k\,e_0 .
$$

The exact solution multiplies the gap by $e^{-x}$ over the same interval. So the whole question of time-step sensitivity reduces to comparing two numbers: the Euler factor $1 - x$ and the true factor $e^{-x}$.

Sanity check with the base case $\Delta t = 0.125$, $\tau = 0.75$: $x = 1/6$, Euler factor $5/6 = 0.8333$, true factor $e^{-1/6} = 0.8465$. First step: $D_1 = 1500 + 0.125(250 - 2000) = 1281.25$ ppm, and from the formula $D_1 = 187.5 + 0.8333 \times 1312.5 = 1281.25$ ✓. The exact value is $187.5 + 1312.5e^{-1/6} = 1298.5$ ppm.

### Answering D5 with numbers

| Method | $x = \Delta t/\tau$ | factor per step | $D$ at 1 year | $D$ at 2 years | $D$ at 4 years |
|---|---|---|---|---|---|
| exact | — | $e^{-x}$ | 533.5 | 278.7 | 193.8 |
| Euler, $\Delta t = 0.0625$ | 0.0833 | 0.9167 | 513.7 | 268.6 | 192.5 |
| Euler, $\Delta t = 0.125$ | 0.1667 | 0.8333 | 492.7 | 258.5 | 191.3 |
| Euler, $\Delta t = 0.5$ | 0.6667 | 0.3333 | 333.3 | 203.7 | 187.7 |
| Euler, $\Delta t = 1$ | 1.3333 | $-0.3333$ | $-250.0$ | 333.3 | 203.7 |

**(a) From 0.125 to 0.0625 years.** The two runs differ by about 21 ppm at year 1 and 10 ppm at year 2, a few percent; the curves look almost the same and approach the same floor. Halving $\Delta t$ roughly halved the error: at year 1 the error falls from $-40.7$ to $-19.8$ ppm. That is the behaviour Chapter 7 derived for Euler's method, an error roughly proportional to $\Delta t$. For the purpose of understanding the improvement dynamics, the difference is not substantial. The test you just did, halving the time step and checking that the results barely move, is the standard practical check that $\Delta t$ is small enough.

Notice the sign of the error: while $\Delta t < \tau$ (so $x < 1$), Euler's curves lie *below* the exact one. Since $1 - x < e^{-x}$ for every $x \neq 0$ (the straight line $1 - x$ is the tangent to the convex curve $e^{-x}$ at $x = 0$, and a convex curve lies above its tangents), and for $0 < x < 1$ the factor $1 - x$ is positive, each Euler step leaves a smaller gap than the exact solution does, so Euler closes the gap too fast. (For $x > 1$ the factor is negative and the comparison no longer holds: in the table, the $\Delta t = 1$ run at year 2 lies *above* the exact value.) The reason is visible in the structure: Euler uses the elimination rate from the start of each step, when the gap is largest, for the whole step, while the true elimination rate falls during the step.

**(b) With $\Delta t = 0.5$ years.** Now $x = 2/3$ and each step removes two-thirds of the gap instead of the true $1 - e^{-2/3} = 48.7$ percent. The first step goes straight from 1500 to $1500 + 0.5(250 - 2000) = 625$ ppm; the exact value at half a year is 861.4 ppm. The simulated defect rate still falls monotonically to 187.5 ppm, because the factor $1/3$ is positive, but it gets there visibly too fast, and the smooth curve has become a sequence of large jumps: 1500, 625, 333.3, 236.1, 203.7, 192.9 ppm at half-year intervals. The equilibrium is right (setting $e_{k+1} = e_k$ gives $e = 0$, so Euler has the same equilibrium as the true system), but the path to it is badly wrong.

**(c) With $\Delta t = 1$ year.** Now $x = 4/3$ and the factor is $1 - 4/3 = -1/3$: *negative*. The first step uses the initial elimination rate of 2000 ppm/year for a whole year and lands at $1500 + 1 \times (250 - 2000) = -250$ ppm. A negative defect rate is physically impossible. The next step sees a gap of $-437.5$ ppm (the defect rate is now *below* equilibrium), so the model "introduces" defects faster than it eliminates them and jumps back up to $333.3$ ppm; then $138.9$, $203.7$, $182.1$ ppm, oscillating around 187.5 ppm with each swing a third of the previous one.

This oscillation is not a behaviour of the improvement process. Section 8.3 proved that a first-order linear loop cannot overshoot or oscillate. It is an artefact of integration. Geometrically, Euler's step follows the tangent line, and Section 8.4 showed that the tangent reaches the goal after exactly one time constant. Any step longer than $\tau$ follows the tangent *past* the goal.

<!-- visual:f8-5 -->

Figure 8.5 plots the four Euler runs over the exact solution. Look at how the curves for 0.0625 and 0.125 years hug the exact curve, how the 0.5-year run drops in big stairs to the right floor, and how the 1-year run dives below zero (the shaded band marks impossible negative values) and then zigzags into equilibrium.

### The general rule

> **Theorem 8.1 (Euler on a first-order balancing loop)**
>
> For $dS/dt = (S^\ast - S)/\tau$ with $\tau > 0$, simulated by Euler's method with time step $\Delta t > 0$, let $x = \Delta t/\tau$. The simulated gap is $(1 - x)^k$ times the initial gap after $k$ steps, and: (i) if $x < 1$ the simulation approaches the goal monotonically, without overshoot; (ii) if $x = 1$ it reaches the goal exactly in one step and stays there; (iii) if $1 < x < 2$ it overshoots and oscillates with shrinking amplitude; (iv) if $x = 2$ it oscillates forever with constant amplitude; (v) if $x > 2$ it oscillates with growing amplitude and diverges. Moreover, for fixed $t$ the Euler value at $t$ tends to the exact value as $\Delta t \to 0$.

**Proof.** The gap formula was derived above. Write $r = 1 - x$. If $0 < x < 1$, then $0 < r < 1$, so $r^k$ is positive and decreasing to 0: monotone approach. If $x = 1$, then $r = 0$ and the gap is zero after one step. If $1 < x < 2$, then $-1 < r < 0$: $r^k$ alternates in sign (overshoot each step) and $|r|^k \to 0$. If $x = 2$, then $r = -1$ and $r^k = \pm 1$: the gap alternates between $+e_0$ and $-e_0$ forever. If $x > 2$, then $r < -1$ and $|r|^k \to \infty$ with alternating sign.

For convergence, fix $t > 0$ and take $\Delta t = t/k$, so $x = t/(k\tau)$. The Euler gap fraction at time $t$ is $(1 - t/(k\tau))^k$. Its logarithm is $k\ln\big(1 - t/(k\tau)\big)$. For small $u$, $\ln(1 - u) = -u + O(u^2)$, where $O(u^2)$ means a term at most a constant times $u^2$. With $u = t/(k\tau)$,

$$
k\ln\Big(1 - \frac{t}{k\tau}\Big) = -\frac{t}{\tau} + k\,O\Big(\frac{1}{k^2}\Big) \longrightarrow -\frac{t}{\tau} \quad\text{as } k \to \infty .
$$

So the Euler gap fraction tends to $e^{-t/\tau}$, the exact value. ∎

Case (iv) can be seen directly in the defect model: with $\Delta t = 1.5$ years ($x = 2$) the first step goes to $1500 + 1.5(250 - 2000) = -1125$ ppm, a gap of $-1312.5$, and the next step comes back to exactly 1500 ppm. Case (v): with $\Delta t = 2$ years ($x = 8/3$) the sequence is 1500, $-2000$, 3833.3 ppm, and the numbers grow without limit. Left long enough, they overflow the computer's number range.

### Practical lessons

**Choose $\Delta t$ well below the shortest time constant.** The theorem says the simulation is qualitatively wrong (overshoot) once $\Delta t > \tau$ and unstable once $\Delta t > 2\tau$; for accurate numbers you want $x$ much smaller than 1. A common practice in system dynamics is a time step of about a quarter to a tenth of the shortest time constant in the model. (This guideline is not stated in the retained course materials; the assignment points to Appendix A of *Business Dynamics* for the course's treatment.) The base case $\Delta t = 0.125$ is one-sixth of 0.75 years, inside that range.

**The shortest time constant counts, not the one you care about.** A model with a 9-month defect loop and a 2-week inventory loop must choose $\Delta t$ for the 2-week loop.

**Run the halving test.** Halve $\Delta t$ and compare. If the behaviour changes noticeably, the original step was too large.

**Recognise the symptoms.** Unexpected oscillation in a model whose structure cannot oscillate, stocks that go negative when they should not, and numbers that explode are classic signs of a time step that is too large. Recitation 2's list of common mistakes includes the "Floating Point Error", whose possible causes include unrealistic parameter values (its example is an infectivity entered as 20, meaning 20 percent, instead of 0.2) and the simulation's time step. In this chapter's terms, both mistakes do the same thing: they make $\Delta t/\tau$ too large. A tenfold-too-large rate constant is a tenfold-too-short time constant.

**Euler or Runge–Kutta?** The SARS tutorial notes that VensimPLE offers Euler and Runge–Kutta 4 integration; RK4 is more accurate but more computationally intensive, and its advice is to use Euler and change only if you believe you are seeing integration error. For the defect model with $\Delta t = 1$ year, RK4's factor per step is $1 - x + x^2/2 - x^3/6 + x^4/24 = 0.2922$ (with $x = 4/3$), positive and close to the true $e^{-4/3} = 0.2636$: it does not produce the artificial oscillation. RK4 is not a licence for huge steps, though. Its factor becomes larger than 1 in absolute value, and the simulation unstable, once $x$ exceeds about 2.79.

> **Key idea: integration error is a property of the simulation, not the system**
>
> Euler multiplies the gap of a first-order loop by $1 - \Delta t/\tau$ per step instead of $e^{-\Delta t/\tau}$. If $\Delta t$ is small compared with $\tau$ the two agree; if $\Delta t > \tau$ the simulation overshoots, and if $\Delta t > 2\tau$ it explodes. Before believing an oscillation, check the time step.

## 8.10 Exercises

1. **(Concept)** For each process, name the state, the goal, the gap and the corrective flow, and show by counting negative links that the loop is balancing: (a) a reservoir operator who releases water to keep a lake at a target level; (b) a cup of coffee cooling on a desk; (c) a company hiring to reach a target headcount. Which of the three has an implicit goal that nobody chooses?
2. **(Computation)** A warehouse wants 800 units and holds 500. The gap is closed with an adjustment time of 4 weeks, and nothing else changes the stock. Find the initial adjustment flow, the stock after 4 and after 8 weeks, the half-life, and the time until the stock reaches 790 units.
3. **(Computation)** (a) A loop has time constant 3 days. What is its half-life? (b) Another has half-life 7 years. What is its time constant? (c) What fraction of the initial gap remains after 10 years in case (b)?
4. **(Concept)** (Adapted from Assignment 3, Part D2c.) In the base-case defect model, what fraction of the gap to equilibrium has been closed after 9, 18 and 27 months, and what is the defect rate at each time? A manager reads "average time to eliminate defects: 9 months" and expects the programme to be finished after 9 months. Explain the misunderstanding.
5. **(Derivation)** Prove that for the first-order loop $dS/dt = (S^\ast - S)/\tau$, the tangent to $S(t)$ at any time $t_0$ crosses the goal line at $t_0 + \tau$. Use this to find $\tau$ for a process with state 20, goal 100 and initial slope 16 units per hour.
6. **(Proof)** For $dS/dt = (S^\ast - S)/\tau$ with $S(0) < S^\ast$: (a) prove that $S(t) < S^\ast$ and $dS/dt > 0$ for all $t \geq 0$; (b) compare with a "constant-rate" policy that closes the gap at the fixed rate $G(0)/\tau$ until it is zero. When does that policy reach the goal, and what fraction of the gap does the proportional policy still have open at that moment?
7. **(Computation)** Repeat the base-case defect model with a theoretical minimum of 50 ppm instead of 0 (keep $I = 250$ ppm/year, $\tau = 0.75$ years, $D(0) = 1500$ ppm). Find the equilibrium, the defect rate after 1 year and the half-life of the gap. What changed compared with the base case, and what did not?
8. **(Derivation)** (Adapted from Assignment 3, Part D4.) Solve $dD/dt = I - (D - D_{\min})/\tau$ with $D(0) = D_0$ directly, using the integrating factor $e^{t/\tau}$. Show that the solution approaches $D^\ast = D_{\min} + I\tau$, that $D^\ast$ does not depend on $D_0$, and compute $\partial D^\ast/\partial\tau$ and $\partial D^\ast/\partial I$. Interpret both derivatives in words.
9. **(Application)** A hypothetical analysis of a defect series (numbers invented for this exercise) finds that the early decline had a half-life of 5 months and that the series levels off at 150 ppm. Assuming $D_{\min} = 0$ and a first-order model, estimate $\tau$ and $I$. Which of the course's base-case parameters would these estimates suggest was misjudged?
10. **(Computation)** (Beyond the course.) Using the PDCA formula of Section 8.5, suppose each improvement cycle takes 6 weeks and removes 20 percent of the removable defects. Find the elimination time exactly and with the small-$f$ approximation, the number of cycles needed to halve the gap, and the equilibrium defect rate if $I = 250$ ppm/year and $D_{\min} = 0$.
11. **(Computation)** (Adapted from Recitation 3, Part D.) After a cooling failure on a 95°F day, a server room reads 71°F at hour 0 and 83°F at hour 8. Assuming a first-order process with goal 95°F, find the half-life, the time constant, the temperature at hour 12 and the time at which the room reaches 92°F.
12. **(Computation)** (Adapted from Recitation 3, Part D.) A house with a half-life of 10 hours loses its heating on a night when the outside temperature is a steady 20°F; the house is at 68°F. When does it reach 40°F? What is its temperature after 24 hours?
13. **(Derivation)** A different room, also with outside temperature 90°F, records 70, 80 and 88°F at hours 0, 10 and 20. (a) Show that these readings are inconsistent with a first-order process whose goal is 90°F. (b) Assume instead a first-order process with *unknown* equilibrium $T^\ast$. Show that three readings $T_0, T_1, T_2$ at equal spacing imply $T^\ast = (T_0T_2 - T_1^2)/(T_0 + T_2 - 2T_1)$. (c) Compute $T^\ast$, the half-life and the time constant for these data. (d) If this equilibrium comes from internal heat on top of the 90°F outside temperature, as in Worked example 8.7, what heat gain $q$ in °F per hour does it imply?
14. **(Computation)** Take the defect model without introduction ($I = 0$, $D_{\min} = 0$, $D(0) = 1500$ ppm, $\tau = 0.75$ years). Compute the first three Euler steps for $\Delta t = 0.125$, $0.5$ and $1$ year, and compare each with the exact solution at the same times.
15. **(Proof)** (a) Show that Euler's method applied to $dD/dt = I - (D - D_{\min})/\tau$ has the same equilibrium as the exact model for every $\Delta t > 0$. (b) Prove that $1 - x \leq e^{-x}$ for all real $x$, with equality only at $x = 0$. (c) Deduce that for $0 < \Delta t < \tau$ the Euler gap is smaller than the exact gap at every step $k \geq 1$, so for steps shorter than the time constant Euler makes a first-order loop look faster than it is.
16. **(Application)** A model contains the defect loop ($\tau = 0.75$ years) and an inventory correction loop with an adjustment time of 2 weeks. (a) What happens to the inventory loop if the modeller keeps $\Delta t = 0.125$ years? (b) What is the largest $\Delta t$ for which Euler gives a monotone (non-overshooting) inventory response? (c) Vensim time steps are usually powers of 2; suggest one that is between a quarter and a tenth of the shortest time constant, and give the resulting $x = \Delta t/\tau$ for the inventory loop.
17. **(Application)** Management has two proposals for the base-case process ($D(0) = 1500$ ppm, $I = 250$ ppm/year, $\tau = 0.75$ years, $D_{\min} = 0$). Proposal A halves the PDCA cycle time, which halves $\tau$. Proposal B cuts the defect introduction rate by 40 percent through better maintenance. For each, find the equilibrium, the defect rate after one year and the time to fall below 300 ppm. Which does the model favour, and what does the model leave out that a manager should consider before deciding?

### Solutions

> **Solution 8.1**
>
> (a) State: the lake level (a stock of water). Goal: the target level. Gap: level minus target. Corrective flow: the release through the dam. A higher level means a larger gap (+), a larger gap means a larger release (+), and a larger release lowers the level (−). One negative link: balancing.
>
> (b) State: the coffee's temperature. Goal: room temperature. Gap: coffee temperature minus room temperature. Corrective flow: heat loss to the room. Hotter coffee, larger gap (+); larger gap, faster heat loss (+); faster heat loss, cooler coffee (−). One negative link: balancing. Here nobody chooses the goal; it is an implicit goal set by physics, as in the blackout problem of Section 8.8.
>
> (c) State: headcount. Goal: target headcount. Gap: target minus headcount. Corrective flow: hiring. Higher headcount, smaller gap (−); larger gap, more hiring (+); more hiring, higher headcount (+). One negative link: balancing.

> **Solution 8.2**
>
> $S^\ast = 800$, $S(0) = 500$, $G(0) = 300$, $\tau = 4$ weeks. Initial flow $300/4 = 75$ units per week.
>
> $S(4) = 800 - 300e^{-1} = 800 - 110.36 = 689.64$ units. $S(8) = 800 - 300e^{-2} = 800 - 40.60 = 759.40$ units.
>
> Half-life: $4\ln 2 = 2.773$ weeks.
>
> Reaching 790 means a gap of 10: $300e^{-t/4} = 10$, so $t = 4\ln 30 = 4 \times 3.4012 = 13.60$ weeks, which is $13.60/2.773 = 4.9$ half-lives.

> **Solution 8.3**
>
> (a) $t_{1/2} = 3\ln 2 = 2.079$ days.
>
> (b) $\tau = t_{1/2}/\ln 2 = 7/0.693147 = 10.10$ years.
>
> (c) $(\tfrac12)^{10/7} = 2^{-1.4286} = 0.3715$, so 37.1 percent of the gap remains. Equivalently $e^{-10/10.099} = 0.3715$.

> **Solution 8.4**
>
> The gap to equilibrium is $1312.5\,e^{-t/0.75}$ ppm. After 9 months ($t = \tau$), $e^{-1} = 0.368$ remains, so 63.2 percent is closed and $D = 187.5 + 482.8 = 670.3$ ppm. After 18 months ($2\tau$), $e^{-2} = 0.135$ remains, 86.5 percent closed, $D = 187.5 + 177.6 = 365.1$ ppm. After 27 months ($3\tau$), $e^{-3} = 0.0498$ remains, 95.0 percent closed, $D = 187.5 + 65.3 = 252.8$ ppm.
>
> The 9 months is the time it would take to close the gap *at the initial rate*. But the elimination rate is proportional to the remaining gap, and falls as the easier root causes are found. So 9 months gets you only 63 percent of the way, and the stock never reaches equilibrium in finite time. A useful rule for the manager: three time constants (27 months) for 95 percent.

> **Solution 8.5**
>
> At $t_0$ the tangent is the line $L(t) = S(t_0) + (t - t_0)\,S'(t_0)$, with slope $S'(t_0) = (S^\ast - S(t_0))/\tau$. Set $L(t) = S^\ast$: $(t - t_0)(S^\ast - S(t_0))/\tau = S^\ast - S(t_0)$. If $S(t_0) \neq S^\ast$ divide by $S^\ast - S(t_0)$ to get $t - t_0 = \tau$. (If $S(t_0) = S^\ast$ the state is already at the goal and the tangent is the goal line itself.)
>
> For the numbers: the initial slope equals gap divided by $\tau$, so $\tau = 80/16 = 5$ hours. The tangent drawn from (0, 20) with slope 16 hits 100 at $t = 5$.

> **Solution 8.6**
>
> (a) The solution is $S(t) = S^\ast - G(0)e^{-t/\tau}$ with $G(0) = S^\ast - S(0) > 0$. Since $e^{-t/\tau} > 0$ for every real $t$, $G(0)e^{-t/\tau} > 0$ and so $S(t) < S^\ast$. The slope is $dS/dt = G(0)e^{-t/\tau}/\tau > 0$, so $S$ is strictly increasing. (The solution is the only one, by the uniqueness argument of Section 8.3, so no other trajectory needs to be considered.)
>
> (b) At the constant rate $G(0)/\tau$ the gap $G(0)$ is closed in exactly $\tau$. At that moment the proportional policy still has $e^{-1} = 36.8$ percent of the gap open. The constant-rate policy is faster, but it needs a rule to stop at the goal, and it assumes that the last part of the gap is as easy to close as the first.

> **Solution 8.7**
>
> $D^\ast = 50 + 250 \times 0.75 = 237.5$ ppm. $D(1) = 237.5 + (1500 - 237.5)e^{-1/0.75} = 237.5 + 1262.5 \times 0.263597 = 237.5 + 332.79 = 570.29$ ppm. The half-life of the gap is still $0.75\ln 2 = 0.520$ years.
>
> Changed: the floor is 50 ppm higher (237.5 instead of 187.5), and the initial gap to it is 50 ppm smaller (1262.5 instead of 1312.5). Not changed: the time constant and half-life, because $D_{\min}$ appears only in the goal, not in $\tau$. The elimination flow at the start is $(1500 - 50)/0.75 = 1933.3$ ppm/year, slightly less than in the base case.

> **Solution 8.8**
>
> Rewrite the equation as $dD/dt + D/\tau = I + D_{\min}/\tau$. Multiply by $e^{t/\tau}$; the left side becomes $\frac{d}{dt}\big(e^{t/\tau}D\big)$ by the product rule. Integrate from 0 to $t$, using $\int_0^t e^{s/\tau}\,ds = \tau(e^{t/\tau} - 1)$: $e^{t/\tau}D(t) - D_0 = (I + D_{\min}/\tau)\,\tau\,(e^{t/\tau} - 1) = (I\tau + D_{\min})(e^{t/\tau} - 1)$.
>
> Divide by $e^{t/\tau}$: $D(t) = D_0e^{-t/\tau} + (D_{\min} + I\tau)(1 - e^{-t/\tau}) = D^\ast + (D_0 - D^\ast)e^{-t/\tau}$ with $D^\ast = D_{\min} + I\tau$. As $t \to \infty$, $e^{-t/\tau} \to 0$ and $D(t) \to D^\ast$, whatever $D_0$ is.
>
> Check: at $t = 0$, $D = D^\ast + D_0 - D^\ast = D_0$ ✓.
>
> $\partial D^\ast/\partial\tau = I$: each extra year of elimination time raises the floor by $I$ ppm (with base values, 250 ppm per year of $\tau$, or about 20.8 ppm per extra month). $\partial D^\ast/\partial I = \tau$: each extra ppm/year of new defects raises the floor by $\tau$ ppm (0.75 ppm in the base case).

> **Solution 8.9**
>
> Half-life 5 months $= 5/12 = 0.4167$ years, so $\tau = 0.4167/\ln 2 = 0.6011$ years (7.2 months). The floor is $I\tau$, so $I = 150/0.6011 = 249.5$ ppm/year.
>
> These hypothetical estimates leave the introduction rate essentially at the base value of 250 ppm/year and say the elimination time was shorter than the 9 months estimated before TQM. That is the pattern you would expect if the programme sped up the PDCA cycle. The point of the exercise is the method: the speed identifies $\tau$, then the floor identifies $I$.

> **Solution 8.10**
>
> $c = 6/52 = 0.11538$ years, $f = 0.2$. Exactly: $\tau = c/(-\ln 0.8) = 0.11538/0.22314 = 0.5171$ years (6.2 months). Approximately: $c/f = 0.11538/0.2 = 0.5769$ years. The approximation overstates $\tau$ by 12 percent, because $-\ln(1 - f) > f$.
>
> Cycles to halve: $(0.8)^n = 0.5$ gives $n = \ln 0.5/\ln 0.8 = 3.11$ cycles, about 18.6 weeks; check: $\tau\ln 2 = 0.5171 \times 0.6931 = 0.3584$ years $= 18.6$ weeks ✓.
>
> Equilibrium: $D^\ast = 250 \times 0.5171 = 129.3$ ppm.

> **Solution 8.11**
>
> Gaps: $95 - 71 = 24$ and $95 - 83 = 12$. Half the gap closed in 8 hours, so $t_{1/2} = 8$ hours and $\tau = 8/\ln 2 = 11.54$ hours.
>
> At hour 12: $T = 95 - 24 \times 2^{-12/8} = 95 - 24 \times 0.35355 = 95 - 8.49 = 86.51$°F.
>
> 92°F means a gap of 3 $= 24/8$, three halvings, so $t = 3 \times 8 = 24$ hours.

> **Solution 8.12**
>
> Gap at the start: $20 - 68 = -48$. At 40°F: $20 - 40 = -20$. Time: $t = t_{1/2}\ln(48/20)/\ln 2 = 10 \times \log_2 2.4 = 10 \times 1.263 = 12.63$ hours.
>
> After 24 hours: $T = 20 + 48 \times 2^{-2.4} = 20 + 48 \times 0.18946 = 20 + 9.09 = 29.09$°F.

> **Solution 8.13**
>
> (a) With goal 90 the gaps are 20, 10, 2. The ratios over the two equal 10-hour intervals are 0.5 and 0.2, which differ; a first-order process with a constant time constant would show equal ratios. (The implied half-lives would be 10 hours and $10\ln 2/\ln 5 = 4.31$ hours.)
>
> (b) A first-order process with equilibrium $T^\ast$ multiplies the gap $T^\ast - T$ by the same factor $r$ over each interval: $T^\ast - T_1 = r(T^\ast - T_0)$ and $T^\ast - T_2 = r(T^\ast - T_1)$. Eliminate $r$: $(T^\ast - T_1)^2 = (T^\ast - T_0)(T^\ast - T_2)$. Expand: $T^{\ast 2} - 2T_1T^\ast + T_1^2 = T^{\ast 2} - (T_0 + T_2)T^\ast + T_0T_2$. The squares cancel, leaving $(T_0 + T_2 - 2T_1)\,T^\ast = T_0T_2 - T_1^2$, so $T^\ast = (T_0T_2 - T_1^2)/(T_0 + T_2 - 2T_1)$, provided $T_0 + T_2 \neq 2T_1$ (if the three readings lie on a straight line, there is no first-order fit).
>
> (c) $T^\ast = (70 \times 88 - 80^2)/(70 + 88 - 160) = (6160 - 6400)/(-2) = 120$°F. Gaps 50, 40, 32: ratio 0.8 in each interval ✓. Time constant $\tau = 10/\ln 1.25 = 10/0.22314 = 44.81$ hours; half-life $\tau\ln 2 = 31.06$ hours.
>
> (d) $T^\ast = 90 + q\tau$ gives $q = 30/44.81 = 0.669$°F per hour. An equilibrium of 120°F in a room on a 90°F day would mean a large internal heat source (or strong sunshine). Whether that is believable is a question about the room, not the mathematics; the exercise shows that three readings can reveal that the assumed goal is wrong.

> **Solution 8.14**
>
> With $I = 0$, Euler multiplies $D$ by $1 - \Delta t/0.75$ each step, and the exact solution is $1500e^{-t/0.75}$.
>
> $\Delta t = 0.125$, factor $5/6$: Euler 1250.00, 1041.67, 868.06 at $t = 0.125, 0.25, 0.375$; exact 1269.72, 1074.80, 909.80.
>
> $\Delta t = 0.5$, factor $1/3$: Euler 500.00, 166.67, 55.56 at $t = 0.5, 1, 1.5$; exact 770.13, 395.40, 203.00.
>
> $\Delta t = 1$, factor $-1/3$: Euler $-500.00$, 166.67, $-55.56$ at $t = 1, 2, 3$; exact 395.40, 104.23, 27.47.
>
> With the small step Euler is a few percent low; with $\Delta t = 0.5$ it is far too fast; with $\Delta t = 1$ it alternates in sign, an impossible negative defect rate every other year.

> **Solution 8.15**
>
> (a) An equilibrium of the Euler rule is a value with $D_{k+1} = D_k$, which requires $\Delta t\,(I - (D_k - D_{\min})/\tau) = 0$. Since $\Delta t > 0$, the bracket must vanish, which gives $D_k = D_{\min} + I\tau = D^\ast$, the exact equilibrium.
>
> (b) Let $h(x) = e^{-x} - (1 - x)$. Then $h(0) = 0$ and $h'(x) = 1 - e^{-x}$, which is negative for $x < 0$ and positive for $x > 0$. So $h$ decreases to 0 at $x = 0$ and increases after it: $h(x) > 0$ for every $x \neq 0$, which is $1 - x < e^{-x}$.
>
> (c) For $0 < x < 1$ both factors are positive and $0 < 1 - x < e^{-x}$. After $k$ steps, $(1 - x)^k < e^{-kx}$, so $|e_k| = (1 - x)^k|e_0| < e^{-kx}|e_0|$, the exact gap at time $k\Delta t$. The simulated gap is always the smaller: Euler closes it too fast.

> **Solution 8.16**
>
> (a) 2 weeks $= 2/52 = 0.03846$ years, so $x = 0.125/0.03846 = 3.25$ and the Euler factor is $1 - 3.25 = -2.25$. The inventory gap would alternate in sign and grow by a factor 2.25 each step: an exploding oscillation, and soon a floating point error.
>
> (b) Monotone requires $x \leq 1$: $\Delta t \leq 2$ weeks $= 0.0385$ years.
>
> (c) A quarter to a tenth of 2 weeks is 0.5 to 0.2 week, or 0.0096 to 0.0038 years. The power of 2 $\Delta t = 1/128 = 0.0078125$ years $= 0.406$ week lies inside, with $x = 0.0078125/0.03846 = 0.203$.

> **Solution 8.17**
>
> Proposal A: $\tau = 0.375$, $D^\ast = 250 \times 0.375 = 93.75$ ppm. $D(1) = 93.75 + 1406.25e^{-1/0.375} = 93.75 + 1406.25 \times 0.069483 = 93.75 + 97.71 = 191.46$ ppm. Time to 300: $0.375\ln(1406.25/206.25) = 0.375 \times 1.9196 = 0.720$ years.
>
> Proposal B: $I = 150$, $\tau = 0.75$, $D^\ast = 112.5$ ppm. $D(1) = 112.5 + 1387.5 \times 0.263597 = 112.5 + 365.74 = 478.24$ ppm. Time to 300: $0.75\ln(1387.5/187.5) = 0.75\ln 7.4 = 0.75 \times 2.0015 = 1.501$ years.
>
> The model favours A: a lower floor (93.75 against 112.5 ppm) and twice as fast. A acts on both the speed and the floor; B acts only on the floor.
>
> What the model leaves out: the cost and feasibility of halving the cycle time (the model treats $\tau$ as a free parameter, but faster experiments need people, equipment time and management attention); the possibility that pushing teams harder raises turnover and with it the introduction rate; the theoretical minimum, set to zero here, which bounds every gain; and the fact that the two proposals are not exclusive. Doing both gives $D^\ast = 150 \times 0.375 = 56.25$ ppm.

## 8.11 Summary

A goal-seeking process compares a state with a goal and corrects the gap. The corrective flow responds to the sign and size of the gap, so the loop state → gap → corrective flow → state has one negative link: it is a balancing loop. The simplest version makes the flow proportional to the gap, $\text{flow} = \text{gap}/\tau$, where $\tau$ is the adjustment time. Then the gap decays exponentially, $G(t) = G(0)e^{-t/\tau}$: fast while the gap is large, ever slower as it shrinks, never overshooting and never quite arriving.

The time constant $\tau$ is the time to close the gap at the current speed; in practice, 63 percent of the gap goes in one $\tau$ and 95 percent in three. The half-life is $\tau\ln 2 \approx 0.7\tau$, the same whatever the size or sign of the gap. That is why the blackout room of Recitation 3 needs 10 hours both to warm halfway towards 90°F and to cool halfway towards 30°F. Equal gap ratios over equal intervals are the fingerprint of a first-order process and a test you can apply to data.

A stock is in equilibrium when its inflows equal its outflows. In the defect model of Assignment 3, new defects arrive at rate $I$ while the PDCA improvement loop removes the excess over the theoretical minimum with time constant $\tau$. The equilibrium is $D^\ast = D_{\min} + I\tau = 187.5$ ppm in the base case, independent of the starting value and proportional to the elimination time: a faster improvement cycle gives a lower floor as well as a faster decline. The model reproduces the decelerating fall of the firm's data, and its floor is about 25 percent above the observed 150 ppm. Whether that matters depends on the model's purpose.

Simulation adds its own dynamics. Euler's method multiplies a first-order gap by $1 - \Delta t/\tau$ per step instead of $e^{-\Delta t/\tau}$. That is accurate for small steps, overshoots when $\Delta t > \tau$ (the defect model with $\Delta t = 1$ year predicts $-250$ ppm) and explodes when $\Delta t > 2\tau$.

- Goal-seeking means balancing loop: state, goal, gap, corrective action; the goal sits outside the loop.
- First-order adjustment: $dS/dt = (S^\ast - S)/\tau$ has the solution $S = S^\ast - (S^\ast - S_0)e^{-t/\tau}$, with no overshoot.
- Time constant: 63% closed after $\tau$, 95% after $3\tau$; the tangent hits the goal one $\tau$ later. Half-life $\tau\ln 2$.
- Equilibrium: set inflow equal to outflow; for the defect model $D^\ast = D_{\min} + I\tau$.
- An inflow outside the loop shifts the floor away from the goal; the adjustment time sets both the speed and the floor.
- Judge model fit against the model's purpose; different features of the data identify different parameters.
- Choose $\Delta t$ well below the shortest time constant, run the halving test, and treat unexpected oscillation or negative stocks as possible integration error.

## Sources

Primary course materials: [MIT OpenCourseWare, 15.871 Introduction to System Dynamics, Fall 2013](https://ocw.mit.edu/courses/15-871-introduction-to-system-dynamics-fall-2013/).

- Assignment 3, "Mapping the Stock and Flow Structure of Systems", Part D, Modeling Goal-Seeking Processes: the definition of goal-seeking processes as balancing loops (state, goal, gap, corrective action); the PDCA cycle; the semiconductor defect data (about 1500 ppm in 1987, close to 150 ppm by 1991, reproduced there from Figure 4-5 of Sterman's *Business Dynamics*); the model specification (defect rate as a stock, elimination rate, theoretical minimum of zero, elimination time 0.75 years, introduction rate 250 ppm/year); and questions D1 to D5 on behaviour, fit, equilibrium, the elimination time and the time step from 0.0625 to 1 year.
- Recitation 3, Examples and Solutions, Part D: the blackout room (outside 90°F; 70, 80 and 85°F at hours 0, 10 and 20; the winter question with outside 30°F) and its solution stating the 10-hour half-life.
- Assignment 1, SARS tutorial: the advanced tip on Euler and Runge–Kutta 4 integration and the reference to Appendix A of *Business Dynamics*.
- Recitation 2, VensimPLE Common Mistakes: the Floating Point Error slide, naming unrealistic parameter values and the time step as possible causes.
- Recitation 4 slides, Modeling Product Adoption and Diffusion, Part A: the firm that closes inventory gaps over a 2-week period, cited in Section 8.3.

Exercises 4 and 8 are adapted from Assignment 3, Part D (questions D2c and D4). Exercises 11 and 12 are adapted from Recitation 3, Part D, with new numbers. All other exercises and all worked examples except the numbers taken directly from the assignment and recitation are original. Beyond the course: the PDCA formula for $\tau$ (Section 8.5, Exercise 10), the Newton's-law derivation and internal heat gain (Section 8.8, Worked example 8.7, Exercise 13), Theorem 8.1 and the Runge–Kutta stability figures (Section 8.9). These are standard mathematics applied to the course's models. The guideline of a time step between a quarter and a tenth of the shortest time constant is common system dynamics practice and is not quoted from the course materials.
