## 7.1 A tub that empties while the tap is running

A warehouse manager looks at two lines on a screen. One line shows the number of cases arriving each week and the other shows the number leaving each week. The arrival line has been positive for months. Yet the number of cases sitting in the warehouse has been shrinking for weeks. She asks the obvious question: how can the stock fall while goods keep arriving?

The answer is not mysterious, but most people get it wrong when they must draw it rather than say it. Chapter 2 introduced stocks and flows and wrote the stock equation down. This chapter is about *using* that equation: reading a stock's behaviour from the graphs of its flows, by hand, without a computer. The course treats this as a core skill because real models are too complicated to solve with formal mathematics. What we can always do is look at a simulation and ask whether the stock's curve is *consistent* with the flows that drive it. If you cannot do that by hand on a simple case, you cannot tell a correct simulation from a buggy one in a complex case.

The course's own exercise for this skill (15.871, Assignment 3, Part C, with a matching task in Recitation 3, Part C) shows a stock with an inflow graph and an outflow graph on one set of axes, and asks the student to draw the stock's trajectory underneath, marking every maximum and minimum of the stock and the largest and smallest slope. It states the purpose plainly: stocks are accumulations, the process of accumulation gives them inertia and memory and creates delays, and the goal is to develop intuition about stocks and flows. The extracted course text contains the question and the empty axes (rates from 0 to 100 units per time, a stock axis from $-100$ to $150$ units, time from 0 to 20, initial stock 100 units) but not the curves themselves, and Recitation 3's solution page is blank in the extracted text. So the examples below use our own flows, on axes of the same kind. Nothing numerical here is quoted from the course's graphs.

By the end of the chapter you will be able to:

- state the stock equation in integral form and in step-by-step form, and check its units;
- explain why the slope of a stock equals its net flow at every instant, and use that to locate the stock's maxima and minima;
- draw a stock's trajectory from two flow graphs, with correct numbers at the turning points;
- recognise the standard traps, such as a stock that falls while its inflow is positive.

## 7.2 Stocks as accumulations

### The real problem

Some quantities in a system are things that *can be counted at a single moment*: cases in a warehouse, people infected, dollars in an account, litres of water in a tub. Other quantities are things that *happen per unit of time*: cases arriving per week, new infections per day, deposits per month. The first kind is a **stock** (also called a *level*). The second kind is a **flow** (also called a *rate*). A stock changes only because flows change it. There is no other way for the water in the tub to change.

### Intuition, and where it breaks

The standard picture is a bathtub. The tap is the inflow, the drain is the outflow, and the water level is the stock. If the tap runs faster than the drain empties, the level rises; if the drain wins, it falls; if they match, the level stays where it is. The picture is good, and we will use it, but it hides two things. First, a real tub cannot hold a negative amount of water and cannot hold more than its volume, whereas a stock in a model is only as bounded as the equations make it. Second, a tub has a single drain whose speed depends on the water pressure, so the outflow quietly depends on the stock. In this chapter the flows are *given* as functions of time, to isolate one question: what does accumulation alone do? How flows depend on stocks is the subject of the feedback chapters that follow.

### Definition and notation

Let $X(t)$ be the quantity in a stock at time $t$. Let $\text{in}(t)$ be the total inflow rate and $\text{out}(t)$ the total outflow rate. If a stock has several inflows or outflows, $\text{in}$ and $\text{out}$ are their sums. The **net flow** is

$$
n(t) = \text{in}(t) - \text{out}(t).
$$

The units matter. If $X$ is measured in cases and time in weeks, then $\text{in}$, $\text{out}$ and $n$ are in cases per week. A flow always has the units of the stock divided by the unit of time.

The course states the stock equation like this: the value of a stock at any moment equals the sum of all its inflows less all its outflows from the start of the simulation, plus its initial value (15.871, Assignment 1, SARS tutorial). In symbols, with starting time $t_0$ and a later time $T$,

$$
X(T) = X(t_0) + \int_{t_0}^{T} \big(\text{in}(t) - \text{out}(t)\big)\,dt .
$$

This is the same equation that Chapter 2 met in the form `X = INTEG(inflow - outflow, initial value)`. The symbol $\int_{t_0}^{T}$ means "add up, over all instants from $t_0$ to $T$, the amount flowing during each instant"; geometrically it is the *signed area* between the net-flow curve and the time axis, counted positive where $n(t)>0$ and negative where $n(t)<0$. The variable $t$ inside the integral is a dummy: it only marks the instants being added, which is why the upper limit is written $T$.

> **Key idea: a stock is the running total of its net flow**
>
> $X(T)$ is the initial amount plus the signed area under the net-flow curve from $t_0$ to $T$. Area above the axis adds, area below subtracts. The stock does not care how the net flow arose, only how large it was and for how long.

### The same equation in steps

You can also compute a stock one small time step at a time. Over a short interval of length $\Delta t$ the net flow barely changes, so the amount accumulated is about $n(t)\,\Delta t$:

$$
X(t + \Delta t) \approx X(t) + n(t)\,\Delta t .
$$

This is exactly the update rule that Vensim uses with Euler integration (Chapter 2, Section 2.2). The units check: $n$ is in cases per week and $\Delta t$ in weeks, so $n\,\Delta t$ is in cases and can be added to $X$.

> **Worked example 7.1: a warehouse, in steps and in one go**
>
> A warehouse holds 500 cases. Inflow is a constant 40 cases per week and outflow a constant 55 cases per week. The net flow is $n = 40 - 55 = -15$ cases per week.
>
> After 8 weeks, in one go: $X(8) = 500 + (-15)(8) = 380$ cases. The area under a constant net flow of $-15$ over 8 weeks is a rectangle of height $-15$ and width 8, which is $-120$.
>
> In steps with $\Delta t = 2$ weeks: $X(2) = 500 - 30 = 470$, $X(4) = 440$, $X(6) = 410$, $X(8) = 380$. The two methods agree, because the net flow is constant and the step rule is exact.
>
> The warehouse is empty when $500 - 15\,t = 0$, that is at $t = 500/15 = 33.33$ weeks. Notice the roles: the *flows* are fixed numbers, the *stock* starts large and drifts steadily down. The positive inflow of 40 cases per week does not stop the stock falling.

Figure 7.1 draws the structure and the three possible behaviours of this warehouse.

<!-- visual:f7-1 -->

On the left is the stock-and-flow diagram: a box for the stock, a pipe with a valve for each flow, and clouds at the ends where the flow comes from or goes to outside the model. On the right are three small graphs. Look at the *gap* between the inflow line and the outflow line in each: when the gap is zero the stock is flat, when the inflow is above the stock rises, and when the outflow is above (the warehouse case) it falls in a straight line, because a constant net flow has a constant slope.

### Three words: inertia, memory, delay

The course names three consequences of accumulation. Each can be stated precisely.

**Inertia.** A stock cannot jump. Between two instants it changes by the area under the net flow between them, and an area over a very short interval is very small unless the net flow is enormous. In the model, flows may jump (a new policy can double the inflow in a day), but the stock moves continuously. Formally, if $|n|$ is bounded by some number $M$, then $|X(t+h) - X(t)| \le M\,h$ for every $h \ge 0$.

**Memory.** A stock keeps what has flowed into it until something flows out. The value $X(T)$ carries the whole history of the net flow, summarised in one number. Two very different histories can leave the same stock: the flows are forgotten, only their accumulated difference remains. Section 7.5 shows this with a pulse.

**Delay.** Because the stock moves only at the speed set by the net flow, a change in the flows needs *time* to show up as a change in the stock. If a manager raises the inflow today, the stock reaches a new target only after the extra inflow has been running long enough to fill the gap. Section 7.5 puts numbers to that.

These three words describe one fact seen from three sides: the stock is an integral of the net flow.

### Assumptions and edge cases

Two assumptions are worth stating before we rely on the formula. First, $n(t)$ should be integrable on $[t_0, T]$; every flow in this chapter is piecewise continuous, which is enough. Second, the equation says nothing about whether $X$ stays in a physically meaningful range. A model of a warehouse that lets $X$ go to $-40$ cases is wrong, not the formula; Exercise 7.7 returns to this.

## 7.3 The slope of a stock is its net flow

### Why the integral and the slope say the same thing

The integral formula gives the stock as a function of the net flow. Now run it backwards. Take two times $t$ and $t + h$. By the stock equation,

$$
X(t+h) - X(t) = \int_{t}^{t+h} n(s)\,ds .
$$

Divide both sides by $h$. The right side is the *average* net flow over the short interval. If $n$ is continuous at $t$, then as $h$ shrinks the average over $[t, t+h]$ tends to the value at $t$ itself, because the function has no time to move away from it. Therefore

$$
\frac{dX}{dt} = n(t) = \text{in}(t) - \text{out}(t).
$$

This is the *fundamental theorem of calculus*, and it is the single most useful sentence of the chapter: **the slope of the stock at any time equals the net flow at that time.** Notice what it does not say: it does not say the stock *equals* anything about the flow. The stock's *height* depends on all the history; its *slope* depends on the flows right now.

Numerical sanity check. Take $n(t) = -30 + 6t$ and start from $X(0) = 100$. The stock is $X(t) = 100 - 30\,t + 3\,t^2$ (Section 7.4 derives it). Its derivative is $-30 + 6t$, which is $n(t)$, as the theorem says. At $t = 2$ the stock is $100 - 60 + 12 = 52$ and the slope is $-30 + 12 = -18$: the stock is dropping at 18 units per time unit at that instant.

### Reading the sign

The sign of the net flow fixes the direction of the stock.

| Net flow $n(t)$ | Inflow versus outflow | Stock $X(t)$ |
|---|---|---|
| positive | inflow above outflow | rising |
| zero | inflow equals outflow | momentarily flat (and constant if $n\equiv 0$ on an interval) |
| negative | inflow below outflow | falling |

Because inflow and outflow are two separate curves, the reading rule for a *graph* is: look at which curve is on top. Where the inflow curve is above the outflow curve, the stock rises, no matter how steep or flat either curve is.

### Maxima and minima

At a high point of a smooth curve the slope is zero, and just before it the slope is positive and just after it negative. For a stock this means:

- A **maximum** of the stock occurs where the net flow crosses zero from positive to negative: the inflow curve cuts the outflow curve from above to below.
- A **minimum** of the stock occurs where the net flow crosses zero from negative to positive: the inflow curve rises through the outflow curve.
- Where the net flow touches zero without changing sign, the stock flattens for an instant but keeps going in the same direction; there is no extremum. Exercise 7.10 gives an example.
- If a flow *jumps*, the net flow can change sign by jumping over zero instead of passing through it (for example from $+10$ to $-10$). The stock then has an extremum with a sharp corner, because its slope changes suddenly from positive to negative. Exercise 7.3 is of this kind. What matters is the sign change, whether or not the net flow takes the value zero.
- At the *ends* of the time window the stock may take its largest or smallest value without any zero crossing (the stock may simply be still rising when the clock stops).

So the maxima and minima of the stock are found on the **flow graph**, not on the stock graph: they sit where the two flow curves cross (or jump across each other). The *value* of the stock at those points then needs the area, which is the next section's job.

### The steepest slopes and the bends

The course asks for the largest and smallest *slope* of the stock as well. By the slope theorem, the slope of the stock *is* the net flow, so the steepest rise of the stock equals the maximum of $n(t)$, and the steepest fall equals the minimum of $n(t)$. These are read off the flow graph as the largest vertical gap between the curves, taken with sign: inflow above outflow gives a positive gap, inflow below outflow a negative one.

Where is the stock's graph bending up or down? Differentiate the slope theorem once more: $d^2X/dt^2 = dn/dt$. So the stock is *concave up* (bending like a cup, slope increasing) wherever the net flow is increasing, and *concave down* wherever the net flow is decreasing. A point where the net flow reaches its own peak or trough, so that the bending changes from one kind to the other, is an **inflection point** of the stock, and it is exactly where the stock's slope is at an extreme.

> **Key idea: three levels of reading**
>
> Height of the stock equals area under the net flow. Slope of the stock equals value of the net flow. Bending of the stock equals slope of the net flow. Maxima and minima of the stock sit where the net flow crosses zero; the steepest parts of the stock sit where the net flow is largest in size.

## 7.4 Integrating two flow graphs by hand

### The procedure

Given a graph of $\text{in}(t)$ and a graph of $\text{out}(t)$, and an initial stock $X(t_0)$, the course's task is to draw $X(t)$. Do it in this order.

1. Mark where the two curves cross (or jump across each other). These are the sign changes of the net flow, so they are the candidate maxima and minima of the stock.
2. Between crossings, note which curve is on top. That fixes whether the stock rises or falls on each stretch.
3. Compute the area between the curves on each stretch. For straight-line pieces the area is a triangle, rectangle or trapezoid. Count it positive if inflow is on top, negative otherwise.
4. Starting from $X(t_0)$, add these areas one after another. That gives the stock's value at every crossing and at every kink, with numbers.
5. Join the points with the right *shapes*: a stretch of constant net flow is a straight line; a stretch where the net flow is a straight slanted line gives a parabola (cup-shaped if the net flow is increasing, cap-shaped if decreasing); the curve is smooth at the crossings and has horizontal tangents there.
6. Check three things: every number against the area you computed, the sign of the slope on each stretch, and the slope at the crossings (zero).

Why does a slanted net flow produce a parabola? Measure time from the start of the stretch, and suppose $n(t) = n_0 + a\,t$ there, with $a$ constant. Then the change in the stock over the first $T$ time units is

$$
\int_0^{T} (n_0 + a\,s)\,ds = n_0\,T + \tfrac{1}{2}\,a\,T^2 ,
$$

which is a quadratic in $T$. Its second derivative is $a$, so it is cup-shaped for $a>0$ and cap-shaped for $a<0$, as Section 7.3 predicted.

### A complete worked example

> **Worked example 7.2: integrating two ramps**
>
> Time runs from 0 to 20 and the stock starts at $X(0) = 100$ units. The flows, in units per time, are straight-line pieces:
>
> - Inflow rises from 20 at $t=0$ to 80 at $t=10$, then falls to 20 at $t=20$.
> - Outflow stays at 50 until $t=10$, then falls to 30 at $t=20$.
>
> *Net flow, piece by piece.* On $[0,10]$ the inflow is $20 + 6t$, so $n(t) = 20 + 6t - 50 = -30 + 6t$. On $[10,20]$ the inflow is $80 - 6(t-10)$ and the outflow $50 - 2(t-10)$, so $n(t) = 30 - 4(t-10)$.
>
> *Crossings.* On the first piece $n = 0$ when $t = 5$. On the second piece $n = 0$ when $t - 10 = 30/4 = 7.5$, so at $t = 17.5$. At $t=0$ the net flow is $-30$, at $t=10$ it is $+30$, at $t=20$ it is $-10$.
>
> *Areas.* Each stretch between crossings or kinks is a triangle with base times height over two:
>
> | Stretch | Net flow goes from | Area | Stock goes from | to |
> |---|---|---|---|---|
> | $[0, 5]$ | $-30$ to $0$ | $\tfrac12 \cdot 5 \cdot (-30) = -75$ | 100 | 25 |
> | $[5, 10]$ | $0$ to $30$ | $\tfrac12 \cdot 5 \cdot 30 = +75$ | 25 | 100 |
> | $[10, 17.5]$ | $30$ to $0$ | $\tfrac12 \cdot 7.5 \cdot 30 = +112.5$ | 100 | 212.5 |
> | $[17.5, 20]$ | $0$ to $-10$ | $\tfrac12 \cdot 2.5 \cdot (-10) = -12.5$ | 212.5 | 200 |
>
> *Answers.* The stock has a **minimum** of 25 units at $t=5$ (net flow crosses from negative to positive) and a **maximum** of 212.5 units at $t=17.5$ (net flow crosses from positive to negative). It ends at 200. The **steepest rise** is $+30$ units per time at $t=10$ and the **steepest fall** is $-30$ at $t=0$. The stock is cup-shaped on $[0,10]$ (net flow increasing, slope $+6$ per time) and cap-shaped on $[10,20]$ (net flow decreasing, slope $-4$), with an inflection at $t=10$ where the stock equals 100.
>
> *Formulas, as a check.* On $[0,10]$, $X(t) = 100 - 30\,t + 3\,t^2$, so $X(5) = 100 - 150 + 75 = 25$ and $X(10) = 100$. On $[10,20]$ with $u = t - 10$, $X = 100 + 30\,u - 2\,u^2$, so $X(17.5) = 100 + 225 - 112.5 = 212.5$ and $X(20) = 100 + 300 - 200 = 200$. Both agree with the areas.
>
> *The surprise.* The inflow is positive for the entire 20 time units, between 20 and 80 units per time. Yet the stock falls from $t=0$ to $t=5$ and again from $t=17.5$ to $t=20$. In both stretches the outflow is bigger.

Figure 7.2 shows the three graphs stacked: the flows, the net flow, and the stock.

<!-- visual:f7-2 -->

What to notice in the figure. The vertical dotted lines at $t = 5$, $10$, $17.5$ pass through all three panels. They mark where the curves cross in the top panel, where the net flow in the middle panel passes through zero, and where the stock in the bottom panel has its minimum, its inflection and its maximum. The stock peak does *not* line up with the inflow peak at $t=10$. It comes 7.5 time units later, when the falling inflow finally dips below the outflow.

### A shortcut with a table

If you do not need the exact peak, you can integrate with a table. Read the net flow at equally spaced times and accumulate the average of consecutive readings times the spacing (the trapezoid rule). With spacing 5 for the example:

| $t$ | 0 | 5 | 10 | 15 | 20 |
|---|---|---|---|---|---|
| net flow | $-30$ | 0 | 30 | 10 | $-10$ |
| stock | 100 | 25 | 100 | 200 | 200 |

For example, from 10 to 15 the average net flow is $(30+10)/2 = 20$, times 5 gives 100, and $100 + 100 = 200$. Because the net flow is a straight line between the grid points (its only kink, at $t=10$, falls on a grid point), the table is exact at every row. The table's weakness is what it *misses*: the maximum of 212.5 occurs between $t=15$ and $t=20$, and the table shows the stock at 200 at both ends of that stretch. This is why step 1 of the procedure asks for the zero crossings before any area is added: a table finds values on a grid, the crossing finds the extremes.

### Try your own flows

The interactive below uses the same shape of problem. Its flows are straight lines between values at $t=0$, $t=10$ and $t=20$, and you set those values. It draws the flows, the net flow and the stock, and reports where the stock has its maximum and minimum and how steep it gets.

<!-- visual:i7-1 -->

Try these four experiments. First, press Reset and confirm that the readouts give the numbers of Worked example 7.2. Second, raise the outflow at $t=0$ and $t=10$ until it equals the inflow's *highest* value: the stock never rises, even though the inflow is huge for part of the time. Third, make the outflow equal the inflow everywhere: the stock freezes at its initial value, because $n \equiv 0$. Fourth, shift the inflow up and down by the same amount as the outflow and watch that nothing changes in the stock graph. This last experiment is Exercise 7.11.

## 7.5 Inertia, memory and delay in numbers

### A pulse: the stock remembers

Suppose nothing leaves a stock and a one-time burst of inflow arrives. The inflow rises from zero, peaks, and returns to zero. What does the stock do afterwards?

> **Worked example 7.3: a pulse of inflow**
>
> A stock starts at 50 units and has no outflow. The inflow is zero until $t=4$, rises in a straight line to 30 units per time at $t=8$, falls in a straight line to zero at $t=12$, and stays zero afterwards.
>
> The inflow curve is a triangle with base 8 (from $t=4$ to $t=12$) and height 30, so its area is $\tfrac12 \cdot 8 \cdot 30 = 120$ units. By symmetry half of that, 60 units, has arrived by the peak at $t=8$. So $X(8) = 50 + 60 = 110$. After $t=12$ the net flow is zero, so $X(t) = 170$ for every later time, forever.
>
> The inflow is back to zero, but the stock is not back to 50. The pulse has been *remembered* as the difference 120.

This is memory in its plainest form. It is also why a stock such as accumulated pollution, accumulated debt or the number of people who have ever been infected does not go away when the flow that created it stops. Only an outflow can reduce it.

### A step: the stock responds as a ramp, and that is the delay

Suppose a policy instantly changes the inflow. What does the stock do?

> **Worked example 7.4: a step in inflow**
>
> A distributor's inventory is 400 cases. Shipments out are 50 cases per week. Receipts are also 50 per week, so the inventory is steady, until week 4, when receipts are raised in one step to 70 per week. The manager wants an inventory of 500 cases.
>
> For $t \ge 4$ the net flow is $70 - 50 = +20$ cases per week, so the inventory climbs along a straight line: $X(t) = 400 + 20\,(t - 4)$. It reaches 500 when $20\,(t-4) = 100$, that is after 5 more weeks, at week 9. At week 6 it is 440 cases.
>
> The *flow* changed completely at week 4. The *stock* took five weeks to catch up. If receipts had only been raised to 60 per week, the net flow would be $+10$ and the same gap would take 10 weeks to fill, ending at week 14.

The general rule is: a stock that must change by an amount $G$ (the *gap*) with a constant net flow $n$ needs $G/n$ time units. A bigger net flow closes the gap faster, and no finite flow closes it instantly. That is delay, and it is the second reason (after the integral formula) why accumulation matters: a decision-maker who judges a policy by the stock only a few weeks after launching it will see little change, and may give up too soon.

### A swing: the stock lags the flow

The third example is the cleanest picture of delay. When the inflow oscillates, the stock oscillates too, but a quarter of a cycle later.

> **Worked example 7.5: a sinusoidal inflow**
>
> A stock starts at 300 units. The outflow is a constant 100 units per time. The inflow is $100 + 40\sin(2\pi t/12)$, so it swings between 60 and 140 with period 12.
>
> The net flow is $n(t) = 40\sin(2\pi t/12)$. An antiderivative of $\sin(2\pi s/12)$ is $-\tfrac{12}{2\pi}\cos(2\pi s/12)$, so integrating from 0 to $t$ gives $X(t) = 300 + \tfrac{40\cdot 12}{2\pi}\,\big(1 - \cos(2\pi t/12)\big)$.
>
> The constant is $\tfrac{40\cdot 12}{2\pi} = \tfrac{240}{\pi} = 76.39$ units, so the stock swings between 300 (at $t = 0$ and $t=12$) and $300 + 2(76.39) = 452.79$ (at $t=6$).
>
> *Timing.* The inflow reaches its peak of 140 at $t = 3$. At that moment the stock is $300 + 76.39 = 376.39$, only halfway up and still climbing. The stock does not peak until $t = 6$, when the net flow has crossed zero downwards. The stock peak lags the inflow peak by 3 time units, a quarter of the period. The stock's minimum is at $t=12$, again a quarter period after the inflow's minimum at $t=9$.
>
> *Check.* The derivative of $X$ is $76.39 \cdot \tfrac{2\pi}{12}\sin(2\pi t/12) = 40\sin(2\pi t/12)$, which is $n(t)$.

Figure 7.3 puts the three examples side by side.

<!-- visual:f7-3 -->

Read the figure left to right. In the pulse panel the stock ends higher than it started although the inflow is zero again. In the step panel the inflow is a sudden jump and the stock is a ramp that needs five weeks to reach its target. In the swing panel the two curves have the same rhythm but the stock's peaks and troughs come a quarter-cycle after the inflow's. In every panel, the stock is smoother than the flow that drives it: integration smooths and delays.

## 7.6 Intuition traps

Experiments, including the course's own assignment, show that people routinely draw the stock as a copy of the flow. The following statements are all false, and all tempting. Each has a counterexample in this chapter.

| Tempting statement | Why it fails | Where to see it |
|---|---|---|
| "The inflow is positive, so the stock must be rising." | Only $\text{in} - \text{out}$ decides. | Example 7.2, $t<5$ |
| "The stock peaks when the inflow peaks." | The stock peaks when net flow crosses zero, which comes later if the outflow is still smaller. | Example 7.2 (peak at 17.5, not 10); Example 7.5 |
| "The inflow is falling, so the stock is falling." | A falling inflow above the outflow still adds to the stock. | Example 7.2, $10<t<17.5$ |
| "The stock graph should look like the flow graph." | The stock is the *area* under the net flow; shapes differ (ramp from step, parabola from ramp). | Example 7.4 |
| "The flow is back to zero, so we are back to normal." | The stock keeps the accumulated total. | Example 7.3 |
| "A policy that doubles the inflow doubles the stock soon." | A stock changes at the speed of the net flow; the gap takes $G/n$ to close. | Example 7.4 |

> **Warning: the same-shape trap**
>
> If a stock and one of its flows show similar-looking wiggles on a chart, do not conclude that the stock is "following" the flow in the sense of copying it. The stock follows the *integral* of the net flow, which is a differently shaped curve. When you see a stock graph, ask for the net flow: it is the slope of the stock curve. When you see a flow graph, ask for the stock: it is the running area.

A useful discipline when you answer any question of this kind is to say aloud three things, in this order: the sign of the net flow, the size of the net flow, and for how long. These three determine the direction, the speed and the distance of the stock's journey.

## 7.7 When the computer does the integration

Vensim does not take areas of triangles. It uses the step rule of Section 7.2. For a straight-line net flow the step rule is slightly off, and it is worth seeing exactly how.

On one step of length $\Delta t$ starting at $t_k$, suppose $n(t) = n_k + a\,(t - t_k)$ with $a$ constant (the net flow's slope). We take the same $a$ on every step, that is, the net flow is one straight line over the whole run from 0 to $T$. The true change in the stock is the area of a trapezoid:

$$
\int_{t_k}^{t_k + \Delta t} \big(n_k + a\,(s - t_k)\big)\,ds = n_k\,\Delta t + \tfrac12\,a\,\Delta t^{2} .
$$

The Euler step uses only $n_k\,\Delta t$, because it freezes the net flow at its starting value. So the error of one Euler step is $-\tfrac12\,a\,\Delta t^{2}$, and the error accumulated over $N = T/\Delta t$ steps is $-\tfrac12\,a\,\Delta t\,T$. It is proportional to $\Delta t$: halving the step halves the error.

Numerical check with the first piece of Example 7.2: $n(t) = -30 + 6t$ from 0 to 10, so $a = 6$ and $T = 10$. With $\Delta t = 2$ the error is $-\tfrac12 (6)(2)(10) = -60$. Euler starting at 100 gives $100 + 2(-30 - 18 - 6 + 6 + 18) = 100 - 60 = 40$, against the exact 100: error $-60$, as predicted. With $\Delta t = 1$ the error is $-30$ and Euler gives 70.

Using the average of the net flow at the two ends of the step, as in the table of Section 7.4, removes the error whenever the net flow is a straight line over the step. This is the principle behind better integration methods, such as the Runge–Kutta rule mentioned in Chapter 2.

Two practical lessons follow. First, a hand-drawn graph and a simulation that agree in shape but differ slightly in the numbers are not necessarily in conflict: ask whether $\Delta t$ is small. Second, in a real model the net flow depends on the stock itself, and then the size of $\Delta t$ affects how errors feed back, a point taken up where the feedback structures arrive.

## 7.8 Exercises

1. **(Computation)** A tub holds 80 litres. The tap delivers a constant 5 litres per minute and the drain removes a constant 8 litres per minute. (a) What is the net flow? (b) How much water is in the tub after 6 minutes? (c) When does the tub empty, and what, in a real tub, would happen to the outflow at that moment?
2. **(Concept)** True or false? Give a reason or a counterexample. (a) If the inflow is increasing, the stock is increasing. (b) If the net flow is zero throughout an interval, the stock is constant on that interval. (c) If the net flow is positive and decreasing, the stock is rising and cap-shaped (concave down). (d) Two stocks with the same inflow graph have the same trajectory. (e) A stock's maximum is always at the time of the inflow's maximum.
3. **(Computation)** A stock starts at 200 units. Outflow is a constant 20 units per time. Inflow is 30 until $t=6$ and 10 afterwards. Sketch (in words) the stock, find its maximum value and the time it occurs, its value at $t=12$, and the time at which it reaches 150.
4. **(Computation)** A stock starts at 50. The inflow is 0 until $t=2$, rises in a straight line to 24 at $t=6$, stays at 24 until $t=10$, falls in a straight line to 0 at $t=14$, and is 0 afterwards. (a) With no outflow, find $X(6)$, $X(10)$ and $X(14)$. (b) Now add a constant outflow of 8 per time for $0 \le t \le 14$. Find $X(14)$ and the minimum of the stock, with the time at which it occurs.
5. **(Computation)** The net flow of a stock, read from a graph at equal spacing and assumed to be straight between readings, is 6, 10, 4, $-4$, $-8$ at $t = 0, 2, 4, 6, 8$. The initial stock is 30. (a) Build a table of the stock at the five times by the trapezoid rule. (b) Find the zero crossing of the net flow and the stock's maximum, with the time.
6. **(Computation, reverse engineering)** A stock is 100 at $t=0$, rises in a straight line to 220 at $t=6$, stays at 220 until $t=10$, and falls in a straight line to 160 at $t=16$. The outflow is a constant 15 per time. Find the net flow and the inflow on each of the three stretches, and explain why the stock graph alone could not give the inflow without the outflow.
7. **(Application)** An emergency room has 5 patients waiting at $t=0$ (hours). Arrivals are 12 per hour until $t=4$ and 6 per hour afterwards. The staff can treat 9 patients per hour while anyone is waiting. (a) How many are waiting at $t=4$? (b) When does the queue first empty? (c) Check by counting the patients who arrived and were treated. (d) The model "queue = 5 + integral of (arrivals minus 9)" gives a negative queue after the time in (b). What is wrong, physically, and how should the treatment rate be described after that time?
8. **(Application)** A distributor holds 600 cases and ships 80 per week. Receipts equal 80 per week until week 3, then are raised to 95 per week. The target is 750 cases. (a) At what week is the target reached? (b) What is the inventory at week 6? (c) To reach the target by week 8, what constant receipt rate is needed from week 3? (d) A manager says at week 6, "inventory has risen only by 45 cases and the policy is failing." Respond with numbers.
9. **(Computation)** The net flow of a stock is $n(t) = 20 - 5t$ and $X(0) = 50$. (a) Find $X(8)$ exactly. (b) Use Euler's rule with $\Delta t = 2$ and then $\Delta t = 1$ from $t=0$ to $t=8$, and compare with the formula of Section 7.7. (c) Show that the trapezoid rule with $\Delta t = 2$ is exact here.
10. **(Proof)** (a) Suppose the net flow $n$ is continuous, $n(t^\ast) = 0$, $n>0$ just before $t^\ast$ and $n<0$ just after. Prove that the stock has a local maximum at $t^\ast$. (b) Give an example where $n(t^\ast) = 0$ but the stock has no extremum at $t^\ast$, and compute it.
11. **(Derivation)** Two stocks have the same initial value. Stock A has inflow $\text{in}_A$ and outflow $\text{out}_A$. Stock B has inflow $\text{in}_A + g(t)$ and outflow $\text{out}_A + g(t)$, where $g$ is any integrable function. (a) Prove that the two stocks are equal at all times. (b) Numerically: $\text{in}_A = 20 + 6t$, $\text{out}_A = 50$, $g = 30$, initial value 100: find both stocks at $t=10$. (c) Name a real situation where this makes two quite different organisations look the same on a stock chart.
12. **(Computation and concept)** A stock starts at 200. The outflow is a constant 50 and the inflow is $50 + 25\sin(2\pi t/10)$. (a) Find $X(t)$. (b) Find the maximum of the stock and when it occurs. (c) At what time does the inflow peak, and what is the stock then? (d) By how many time units does the stock peak lag the inflow peak, and why is this a quarter of the period?
13. **(Application, critique)** A subscription service has 10,000 customers. It loses a constant 200 customers per month. New sign-ups fall in a straight line from 300 per month at month 0 to 250 per month at month 6. A manager says: "Sign-ups are falling, so our customer base is shrinking." Test the claim with numbers: find the net flow at months 0 and 6, the customer count at month 6, and say what the conclusion would be if sign-ups kept falling at the same rate.
14. **(Computation, course-style)** In the style of the course's graphing task: initial stock 100. The inflow rises in a straight line from 10 at $t=0$ to 70 at $t=10$ and falls in a straight line to 40 at $t=20$. The outflow is a constant 40. Find the net flow on each piece, the stock at $t = 5$, $10$, $20$, the maximum and minimum of the stock, the largest and smallest slope of the stock, and where the stock bends from cup-shaped to cap-shaped.

### Solutions

> **Solution 7.1**
>
> (a) $n = 5 - 8 = -3$ litres per minute. (b) $X(6) = 80 + (-3)(6) = 62$ litres. (c) The tub is empty when $80 - 3t = 0$, so at $t = 80/3 = 26.67$ minutes. A real drain slows down as the water gets shallow, and when the tub is empty the outflow is zero: the outflow depends on the stock. A model that keeps the outflow at 8 after $t=26.67$ would give a negative amount of water; that is the modelling error of Section 7.2.

> **Solution 7.2**
>
> (a) False. Inflow 30 rising to 50 with outflow constant at 60 gives a falling stock. (b) True: $n \equiv 0$ gives zero area, so $X$ is constant. (c) True for the rise (net flow positive) and true for the shape: the slope of the stock equals $n$, which is decreasing, so the slope decreases and the stock bends downward. (d) False: the outflow or initial value may differ. (e) False: the stock peaks when the net flow crosses zero from above, which is when inflow falls to the outflow level; in Worked example 7.2 the inflow peaks at 10 and the stock peaks at 17.5.

> **Solution 7.3**
>
> Net flow is $30 - 20 = +10$ until $t=6$ and $10 - 20 = -10$ afterwards. The stock rises along a straight line from 200 to $200 + 60 = 260$ at $t=6$, then falls along a straight line. Maximum 260 at $t=6$, a sharp corner: the net flow jumps from $+10$ to $-10$ without passing through zero, which is the jump case of Section 7.3. At $t=12$: $260 - 60 = 200$. It reaches 150 when $260 - 10(t-6) = 150$, so $t - 6 = 11$ and $t = 17$.

> **Solution 7.4**
>
> (a) The inflow is a trapezoid. Ramp up from $t=2$ to $t=6$: area $\tfrac12(4)(24) = 48$, so $X(6) = 50 + 48 = 98$. Flat from 6 to 10: area $4 \cdot 24 = 96$, so $X(10) = 98 + 96 = 194$. Ramp down from 10 to 14: area $\tfrac12(4)(24) = 48$, so $X(14) = 242$.
>
> (b) The outflow removes $8 \cdot 14 = 112$ over 14 time units, so $X(14) = 242 - 112 = 130$. For the minimum, find where the inflow equals 8. The ramp is $6(t-2)$, so $6(t-2) = 8$ gives $t = 2 + \tfrac43 = \tfrac{10}{3} = 3.333$. Before then the net flow is negative. From 0 to 2 it is $-8$, area $-16$. From 2 to $\tfrac{10}{3}$ the net flow goes linearly from $-8$ to 0 over $\tfrac43$ time units: area $\tfrac12 \cdot \tfrac43 \cdot (-8) = -\tfrac{16}{3} = -5.333$. So the minimum is $50 - 16 - 5.333 = 28.667$ at $t = 3.333$. After that the stock rises, since the inflow stays above 8 until it falls back through 8 during the final ramp. That later crossing is a *maximum*: after $t=10$ the inflow is $24 - 6(t-10)$, equal to 8 at $t = 10 + \tfrac{16}{6} = 12.667$. The stock there is $194 - 80 + \tfrac12(2.667)(16) = 135.333$, above its value 130 at $t=14$, as it must be, since the net flow is negative afterwards.

> **Solution 7.5**
>
> (a) Averages times 2: from 0 to 2, $(6+10)/2 \cdot 2 = 16$; from 2 to 4, $(10+4)/2 \cdot 2 = 14$; from 4 to 6, $(4-4)/2 \cdot 2 = 0$; from 6 to 8, $(-4-8)/2 \cdot 2 = -12$. Stock: 30, 46, 60, 60, 48.
>
> (b) Between $t=4$ and $t=6$ the net flow goes straight from 4 to $-4$, crossing zero at $t=5$. From 4 to 5 the area is $\tfrac12(1)(4) = 2$, so the maximum is $60 + 2 = 62$ at $t=5$. The table's two entries of 60 at $t=4$ and $t=6$ hid it.

> **Solution 7.6**
>
> Net flow is the slope of the stock. On $[0,6]$: $(220-100)/6 = +20$. On $[6,10]$: 0. On $[10,16]$: $(160-220)/6 = -10$. Inflow equals net flow plus outflow: $20 + 15 = 35$, then $0 + 15 = 15$, then $-10 + 15 = 5$.
>
> The stock tells us only the *difference* of the flows. If the outflow had been 25, the inflow would be 45, 25 and 15 and the same stock graph would result. This is Exercise 7.11 in disguise.

> **Solution 7.7**
>
> (a) Net flow is $12 - 9 = +3$ for 4 hours: $5 + 12 = 17$ waiting. (b) After $t=4$ the net flow is $6 - 9 = -3$, so the queue is $17 - 3(t - 4)$, zero at $t - 4 = 17/3 = 5.667$, that is $t = 9.667$ hours. (c) Arrivals up to then: $12\cdot 4 + 6\cdot 5.667 = 48 + 34 = 82$, plus 5 initially waiting gives 87. Treated: $9 \cdot 9.667 = 87$. They agree.
>
> (d) After $t = 9.667$ nobody is waiting, so the staff cannot treat 9 per hour; they can treat only those who arrive, 6 per hour. The treatment rate should be the smaller of the staff capacity (9) and the number available. With that, the queue stays at 0 and the net flow is 0. This is a stock-dependent outflow, the beginning of feedback.

> **Solution 7.8**
>
> (a) From week 3 the net flow is $95 - 80 = +15$ per week. The gap is $750 - 600 = 150$, which takes $150/15 = 10$ weeks: week 13. (b) At week 6: $600 + 15 \cdot 3 = 645$. (c) To close 150 cases in 5 weeks (weeks 3 to 8) the net flow must be $150/5 = 30$ per week, so receipts of $80 + 30 = 110$ per week. (d) 645 is exactly what the arithmetic predicts. After 3 of the needed 10 weeks, 45 of the 150-case gap is closed: 30 percent of the gap after 30 percent of the time. The policy is on schedule, and a stock cannot move faster than its net flow allows.

> **Solution 7.9**
>
> (a) $X(8) = 50 + \int_0^8 (20 - 5s)\,ds = 50 + 160 - 160 = 50$. (b) With $\Delta t = 2$ the net flows at $t = 0, 2, 4, 6$ are $20, 10, 0, -10$, sum 20, times 2 is 40, so Euler gives $X(8) = 90$, an error of $+40$. The formula of Section 7.7 gives (Euler minus exact) $-\tfrac12 a\,\Delta t\,T = -\tfrac12(-5)(2)(8) = +40$ ✓. With $\Delta t = 1$ the net flows at $t = 0, \dots, 7$ sum to $160 - 5(28) = 20$, so Euler gives 70, an error of $+20$, half as large, as predicted. (c) Net flows at $0, 2, 4, 6, 8$ are $20, 10, 0, -10, -20$. Trapezoid areas: $30, 10, -10, -30$, total 0, so $X(8) = 50$, exact. It is exact because $n$ is a straight line.

> **Solution 7.10**
>
> (a) Choose $\delta > 0$ so that $n > 0$ on $(t^\ast - \delta, t^\ast)$ and $n < 0$ on $(t^\ast, t^\ast + \delta)$. For $t$ in the first interval, $X(t^\ast) - X(t) = \int_t^{t^\ast} n(s)\,ds > 0$ because the integrand is positive on an interval of positive length. For $t$ in the second, $X(t) - X(t^\ast) = \int_{t^\ast}^{t} n(s)\,ds < 0$. So $X(t) < X(t^\ast)$ for all $t \ne t^\ast$ within $\delta$ of $t^\ast$: a local maximum. (The minimum case is the mirror image.)
>
> (b) Take $n(t) = (t-2)^2$, which is zero at $t^\ast = 2$ and positive on both sides. With $X(0) = 10$: $X(t) = 10 + \int_0^t (s-2)^2\,ds = 10 + \tfrac{(t-2)^3 + 8}{3}$. This is strictly increasing, so there is no extremum, although $X'(2) = 0$. $X(2) = 10 + 8/3 = 12.667$. A zero of the net flow is necessary for an interior extremum but not sufficient; the *sign change* is what matters.

> **Solution 7.11**
>
> (a) The net flow of B is $(\text{in}_A + g) - (\text{out}_A + g) = \text{in}_A - \text{out}_A$, the net flow of A. The stock equation depends on the flows only through the net flow and the initial value, so $X_B(t) = X_A(t)$ for all $t$. (b) The net flow is $-30 + 6t$ for both; $X(10) = 100 - 300 + 300 = 100$ for both. (c) Two warehouses, one with a quiet turnover and one with a huge turnover of 30 extra cases per week arriving and leaving, have identical stock charts. The stock chart hides the churn. A hospital ward with 100 beds and one with a fast patient turnover can show the same occupancy while differing in everything else.

> **Solution 7.12**
>
> (a) $n(t) = 25\sin(2\pi t/10)$. So $X(t) = 200 + \tfrac{25\cdot 10}{2\pi}\big(1 - \cos(2\pi t/10)\big)$. The constant is $250/(2\pi) = 39.789$. (b) The cosine is $-1$ at $t=5$, so the maximum is $200 + 2(39.789) = 279.577$ at $t = 5$. (c) The inflow peaks when the sine equals 1, at $t = 2.5$, where $X = 200 + 39.789(1 - 0) = 239.789$. (d) The lag is $5 - 2.5 = 2.5$ time units, a quarter of the period 10. The net flow is a sine; the integral of a sine is a negative cosine, which is the sine shifted by a quarter period.

> **Solution 7.13**
>
> At month 0 the net flow is $300 - 200 = +100$ customers per month; at month 6 it is $250 - 200 = +50$. The net flow falls in a straight line from 100 to 50, so its average is 75 and the change over 6 months is $75 \cdot 6 = +450$. The base at month 6 is $10{,}000 + 450 = 10{,}450$. The base is *growing*, though more slowly each month. The claim confuses the direction of the inflow with the direction of the stock. If sign-ups kept falling by $50/6 = 8.33$ per month each month, the net flow would reach zero when sign-ups reach 200, at month 12, and the base would peak then; only if sign-ups fell below 200 would the base begin to shrink. Between months 6 and 12 it would add another $\tfrac12 (6)(50) = 150$ customers, giving a peak of 10,600 at month 12.

> **Solution 7.14**
>
> Net flow: on $[0,10]$ the inflow is $10 + 6t$, so $n = -30 + 6t$; on $[10,20]$ the inflow is $70 - 3(t-10)$, so $n = 30 - 3(t-10)$.
>
> The first piece crosses zero at $t=5$. $X(5) = 100 + \tfrac12(5)(-30) = 25$. $X(10) = 25 + \tfrac12(5)(30) = 100$. On the second piece the net flow is positive until $t = 20$ (it equals 0 exactly at $t=20$), so $X(20) = 100 + \tfrac12(10)(30) = 250$.
>
> Maximum of the stock: 250 at $t=20$, the end of the window; the net flow reaches zero there but does not cross it. Minimum: 25 at $t=5$. Slopes: the largest slope is $+30$ at $t=10$ and the smallest is $-30$ at $t=0$. The stock is cup-shaped on $[0,10]$ (net flow increasing) and cap-shaped on $[10,20]$ (net flow decreasing), with the bend at $t=10$ where the stock is 100.

## 7.9 Summary

A stock is the running total of its net flow. Written in integral form, $X(T) = X(t_0) + \int_{t_0}^{T}(\text{in} - \text{out})\,dt$, and in step form, $X(t+\Delta t) \approx X(t) + n(t)\,\Delta t$. These say the same thing, and both have units of stock because a flow times a time is a stock.

Run the other way, the same fact says that the slope of the stock equals the net flow. From this one sentence come the rules of graphical integration: the stock rises where the inflow curve is above the outflow curve; its maxima and minima sit where the curves cross; its steepest slopes equal the largest gaps between the curves; it bends up where the net flow is increasing and down where it is decreasing; and its value at any time is the initial value plus the signed area between the curves.

Accumulation gives stocks inertia (they cannot jump), memory (they keep the total of past net flows) and delay (a change in flows takes time to show in the stock; a stock lags a swinging inflow by a quarter period). It also sets the standard traps: a stock can fall while its inflow is positive, can keep rising while the inflow falls, and does not return to its starting value when a pulse ends.

- Stock height is area under the net flow; stock slope is the net flow; stock bending is the slope of the net flow.
- Extrema of a stock occur where the net flow changes sign. A zero without a sign change is not an extremum.
- Only the net flow matters to the stock, not how large inflow and outflow separately are.
- Closing a gap $G$ at net flow $n$ takes time $G/n$.
- Euler steps lose accuracy on a changing net flow; averaging the net flow at both ends of the step is exact for straight-line flows.

## Sources

Primary course materials: [MIT OpenCourseWare, 15.871 Introduction to System Dynamics, Fall 2013](https://ocw.mit.edu/courses/15-871-introduction-to-system-dynamics-fall-2013/).

- Assignment 3, "Mapping the Stock and Flow Structure of Systems", Part C, Dynamics of Accumulation: the statement that accumulation gives stocks inertia and memory and creates delays, and the task of drawing a stock from inflow and outflow graphs with its extrema and slopes (the graph curves are not in the extracted text, so all numerical examples here are original).
- Recitation 3, Examples and Solutions, Part C, Dynamics of Accumulation: the same graphical-integration task (the solution graph is not in the extracted text).
- Assignment 1, SARS tutorial: the stock equation as an integral and its Vensim form.

Exercise 14 follows the form of the Assignment 3, Part C task, with original numbers. Exercises 1-13 and all worked examples are original. Worked example 7.5, the sinusoidal inflow, and the Euler error formula of Section 7.7 go beyond the course; they are standard calculus applied to the stock equation.
