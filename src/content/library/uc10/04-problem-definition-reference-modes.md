## 4.1 A problem nobody can solve yet

A manager walks into a modelling workshop and says: "Our growth has stalled and morale is awful. Can you build a model of the company?" A beginner reaches for software. A practitioner first asks which *behaviour over time* is the trouble. Stalled since when? After how long a rise? Measured by what, in what units? Compared with what was expected? Until those questions have answers there is nothing to model, because a simulation model is an answer to a specific question, and "the company" is not a question.

Chapters 2 and 3 gave you the parts of a model: stocks, flows, equations, units, and the two loop types that generate growth and goal-seeking. This chapter is about what comes before any equation is written. MIT 15.871 (Sterman, Fall 2013) calls the early stages of a modelling project *problem definition* and *conceptualization*, and it treats them as skills to practise, not as preliminaries to skip. Assignment 2 opens with the claim that designing and evaluating high-leverage policies "demands a long-term, dynamic perspective": the analyst has to characterise the problem, including its current symptoms and its history, over a time horizon long enough to include side effects, delayed responses to policies and other feedbacks.

Six decisions shape everything that follows, and the chapter treats them in order.

- What exactly is the problem, stated in words and in graphs? (Sections 4.2 and 4.3)
- Which graphs are legitimate, and how do you stop them from contradicting each other? (Section 4.4)
- Over what time horizon do the dynamics unfold? (Section 4.5)
- Which variables, at what level of aggregation, deserve a place in the model? (Sections 4.6 to 4.8)
- Where does the model boundary lie? (Section 4.8)
- What feedback structure do you *hypothesise* generates the behaviour, and how is that different from writing the model? (Section 4.9)

None of these has a formula that gives "the" answer. They are judgements. But each judgement can be done well or badly, the quality can be checked, and a few small calculations make the checks concrete. Those calculations are the mathematics of this chapter.

> **Key idea: model the problem, not the system**
>
> A model is built to explain a pattern of behaviour over time and to test policies against it. The pattern is the problem definition. If you cannot sketch the pattern, you are not ready to draw a diagram, let alone write equations.

At the end of the introductory lecture Sterman says that all models are wrong and that the model is not the real system. That is the reason for the discipline in this chapter: because every model leaves things out, you must choose deliberately what stays in.

## 4.2 Problem definition: words and graphs

### The real problem the concept solves

Organisations rarely suffer from a lack of data about their troubles. They suffer from problems that are stated as events ("we lost the Henderson account"), as complaints ("morale is low") or as causes already assumed ("the competitors are undercutting us"). An event is one point in time, a complaint has no scale, and an assumed cause closes the investigation before it starts. None of these can be tested against a simulation.

### Definition

Assignment 2 states it in one sentence: problem definition involves *both textual and graphical statements of problematic behaviour*. We will use the following working definition.

> **Definition: problem definition**
>
> A dynamic problem definition is (i) a short text that names the variables in trouble, the period over which they were observed, and the way they depart from what is wanted or expected, together with (ii) one or more graphs over time of those variables, with explicit time axis, units and scales.

The text and the graphs do different work. Words carry the *meaning*: why anyone cares, which behaviour counts as a problem, who is affected. Graphs carry the *shape*: whether the variable grows, saturates, oscillates or collapses, how fast, and in what order different variables move. Shape is what feedback structure generates, so shape is what the later model must reproduce.

### A weak and a strong statement

Weak: "Subscriber growth at our video service has slowed and profits are poor."

Strong: "The number of paying subscribers rose from 120 thousand to a peak of 260 thousand in six quarters and then fell to 248 thousand by quarter 8, while monthly revenue exceeded monthly cost in only two of those quarters. We want to understand what causes the peak and what policy can lift the long-run level."

The strong statement fixes the variables (subscribers, revenue, cost), the horizon (eight quarters), the units (thousands of subscribers, thousands of dollars per month), and the *mode*: rise, peak, decline. It contains no cause. It does contain a question that a model can address.

### Edge cases and limitations

A problem definition is not final. After the first model runs you often find that a different variable is the real symptom, and you revise. It also depends on whose problem it is: the same history can be a success for a shareholder who sold at the peak and a failure for a customer who lost the service. State whose perspective the graphs take.

## 4.3 Reference modes

### Definition and notation

Assignment 2 gives the technical term. A **reference mode** is a graphical characterisation of the patterns of problem behaviour over time. Sterman's slides (Recitation 5) add that a reference mode is made of a *set* of graphs, one for each key variable, drawn over the same time horizon.

We write a variable as a function of time, $x(t)$, where $t$ is time measured in the chosen unit (years, quarters, weeks) from a stated origin. A reference mode for variables $x_1, \ldots, x_m$ is the list of graphs $x_1(t), \ldots, x_m(t)$ on a common interval $t_0 \le t \le t_1$. The interval is the *time horizon*, Section 4.5.

A reference mode has two halves, and the course uses both.

- **Historical**: what has been observed so far, from data, records or memory.
- **Hypothetical**: what might happen next if nothing changes in the structure, or under named alternative futures. In Assignment 2, Part A, you draw up to three named possible futures for the number of Facebook users and must make the other graphs consistent with each scenario.

### Why shape beats precision

In the housing-bubble task of Assignment 2 the assignment says, in effect, that qualitative patterns matter more than numerical precision in the early stages and that you do not need to look up data. The reason is practical: at this stage the reference mode is a *target for explanation*. Whether a peak occurred in 2006 or 2007 does not change which loops are plausible. Whether a variable peaked *before or after* another one does, because order is evidence about causation. A variable that falls first while a second still rises is explained by different structure than two variables that fall together.

### A first pattern catalogue

Most reference modes you will meet belong to a few families. Chapter 3 produced two of them from loops; Section 4.9 returns to them.

| Pattern | What the graph looks like | Typical structure |
|---|---|---|
| Exponential growth | Curves upward, ever steeper | Reinforcing loop dominates |
| Goal seeking | Rises or falls and flattens at a level | Balancing loop |
| S-shaped growth | Slow, steep, then flat | Reinforcing loop overtaken by a balancing loop |
| Overshoot and collapse | Rises above a sustainable level, then falls | Growth with limits and delays, or an eroding limit |
| Oscillation | Repeated rises and falls | Balancing loop with a delay |

The table is a vocabulary for *describing* behaviour. It does not tell you the structure of any particular problem; it tells you which hypotheses are worth trying.

## 4.4 Reference-mode conventions, with a worked example

Assignment 2 lists the conventions a good graph must follow: show the time horizon explicitly, provide units of measure and scales for all variables, clearly label your graphs. Recitation 5 adds four working rules, which we can state and then test numerically.

1. **Make the horizon explicit and identical** across all the graphs, so that features can be compared by eye.
2. **One chart per kind of unit.** Variables with different units go on different charts. Put two variables on the same chart only when you want to show an explicit relationship, such as revenue and cost (whose difference is profit) or input and output (whose difference is the change in a stock).
3. **Be consistent across graphs.** If, at some moment, the input to a stock exceeds its output, the stock must be growing then.
4. **Find a rationale for every feature.** For each bend, peak or plateau in a graph, write one sentence on why it happens (the slides give the example that cable revenues fall because the subscription fee falls). These sentences are the raw material of the dynamic hypothesis.

Rule 3 is a mathematical fact in disguise. If $S(t)$ is a stock with inflow $I(t)$ and outflow $O(t)$, then

$$
\frac{dS}{dt} = I(t) - O(t).
$$

Here $\frac{dS}{dt}$ is the rate of change of the stock, measured in stock units per unit of time. Therefore $S$ rises exactly when $I > O$, falls exactly when $I < O$, and *peaks at a moment where $I - O$ changes sign from positive to negative*. The stock is the accumulation, in discrete steps of length $\Delta t$:

$$
S_{k+1} = S_k + (I_k - O_k)\,\Delta t, \qquad k = 0, 1, 2, \ldots
$$

where $S_k$ is the stock at the end of step $k$, and $I_k$, $O_k$ are the flows during step $k+1$ (so $I_k \Delta t$ is the amount added). Rule 2's example, profit, is equally simple: profit rate $=$ revenue rate $-$ cost rate, both in the same units (dollars per month), so they may share an axis.

> **Worked example 4.1: a streaming service, eight quarters**
>
> A video service has 120 thousand subscribers at the start. In each of eight quarters, thousands of subscribers join ($I$) and leave ($O$):
>
> | Quarter | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
> |---|---|---|---|---|---|---|---|---|
> | Joining $I$ | 30 | 36 | 42 | 44 | 40 | 34 | 28 | 22 |
> | Leaving $O$ | 6 | 8 | 11 | 15 | 20 | 26 | 30 | 32 |
> | Net $I - O$ | 24 | 28 | 31 | 29 | 20 | 8 | -2 | -10 |
>
> Here $\Delta t = 1$ quarter. Accumulating, $S_1 = 120 + 24 = 144$, $S_2 = 144 + 28 = 172$, $S_3 = 203$, $S_4 = 232$, $S_5 = 252$, $S_6 = 260$, $S_7 = 258$, $S_8 = 248$ (thousand). The net flow changes sign between quarters 6 and 7, so the stock peaks at the end of quarter 6, at 260 thousand. Note that the stock peaks even though both flows are still positive: the peak depends on the *difference*.
>
> Now add money. Each subscriber pays \$9 per month, so revenue is $9S$ thousand dollars per month (the units multiply: dollars per subscriber per month times thousands of subscribers). Costs are a fixed 1,800 plus 2 per subscriber, so cost is $1800 + 2S$. Profit is $9S - (1800 + 2S) = 7S - 1800$, which is zero at $S = 1800/7 \approx 257.14$ thousand. The profit at the end of each quarter, in thousand dollars per month, is $-960$ (start), $-792$, $-596$, $-379$, $-176$, $-36$, then $+20$ (quarter 6), $+6$ (quarter 7) and $-64$ (quarter 8). The service is profitable only while the stock sits above 257.14 thousand, which is two quarters.
>
> Sanity check: at quarter 6, revenue $= 9 \times 260 = 2340$ and cost $= 1800 + 520 = 2320$, difference $20$. Correct.

The figure shows this reference mode as it should be drawn: three charts, one horizon, subscribers on one chart, the two flows on a second, revenue and cost on a third.

<!-- visual:f4-1 -->

Look first at the top chart and the middle chart together. While the "joining" curve lies above the "leaving" curve, the subscriber curve climbs; the highest point of the top curve sits where the two lower curves cross (between quarters 6 and 7, where the net flow changes sign; with whole-quarter data the stock's highest recorded value is the end of quarter 6). On the bottom chart, the two lines cross twice in the neighbourhood of the peak, because profit only exists in the narrow band of subscribers above 257.14 thousand.

The next interactive lets you test rule 3 by moving the flows yourself.

<!-- visual:i4-1 -->

Try making leaving exceed joining from the very first quarter. The stock must fall at once; if you try to imagine a graph in which it rises, you will see that no assignment of numbers produces it. That is the content of the consistency rule.

### Rationale sentences for the example

Rule 4 asks for a reason for each feature. For this reference mode a first attempt is: joining rises at first because word of mouth brings friends (a reinforcing loop, as in Chapter 3); joining falls after quarter 4 because the pool of non-subscribers shrinks; leaving rises because more subscribers have been exposed for long enough to tire of the catalogue. These are conjectures, not facts. Their job is to be testable later.

### Limitations

A drawn graph can obey all four rules and still be wrong about the world. The rules guarantee *internal* consistency only. External checking means comparing with data when it exists, and asking people who were there whether the story rings true.

## 4.5 Choosing the time horizon

### The real problem

Every graph has to stop somewhere, at both ends. If it stops too early, growth looks endless; if it starts too late, you miss the cause; if it stops before a delayed response arrives, a policy that is working looks like a policy that failed. Assignment 2 gives the rule in a sentence: the time horizon should be explicit and must be long enough to include possible side effects, delayed responses to policies and other feedbacks. For the housing-bubble task it adds that the horizon must cover "the past development and enough of the future for the dynamics to play out".

In the lecture transcript Sterman links short horizons to missing feedback: a manager who solves a problem quickly sees the solution as successful before the delayed side effects show up. A short horizon and a long delay together hide the feedback.

### Rule of thumb, with a derivation

Most delays in the course are modelled as *first-order delays*: a quantity $y$ moves toward a target (set to 1 here) at a rate proportional to the remaining gap, with an *adjustment time* $\tau$ in the same units as $t$:

$$
\frac{dy}{dt} = \frac{1 - y}{\tau}, \qquad y(0) = 0 .
$$

Let $u = 1 - y$ be the gap. Then $\frac{du}{dt} = -\frac{dy}{dt} = -\frac{u}{\tau}$, and the only functions whose derivative is a fixed negative multiple of themselves are constant multiples of an exponential, $u(t) = u(0)\,e^{-t/\tau}$. Here $u(0) = 1 - y(0) = 1$, so $u(t) = e^{-t/\tau}$. Hence

$$
y(t) = 1 - e^{-t/\tau}.
$$

The fraction of the response completed after $t$ is therefore $p = 1 - e^{-t/\tau}$, and solving for $t$,

$$
t_p = -\tau \ln(1 - p).
$$

> **Worked example 4.2: how long must the graph run?**
>
> A pricing policy takes effect with an adjustment time of $\tau = 2$ years. After one adjustment time, $p = 1 - e^{-1} = 0.632$: only 63.2% of the effect has arrived. After $t = 6$ years (three adjustment times), $p = 1 - e^{-3} = 0.9502$. For 98% we need $t_{0.98} = -2\ln(0.02) = 7.82$ years, almost four adjustment times.
>
> So a graph that stops at two years shows a policy with a gap of 37% still open, and a manager looking at it may conclude the policy is not working. A horizon of at least $3\tau$ to $4\tau$ is the minimum; when several delays act in a chain, base it on the longest one.

The rule of thumb is not a law. The first-order shape is an assumption, and real delays can be longer in the tail. The point of the calculation is to turn "long enough" into a number you can defend.

### The other danger: extrapolating a short window

Suppose growth is driven by a reinforcing loop but limited by a balancing loop that only matters later. The following model is the standard example, the *logistic* curve. Let $S$ be users, $K$ the maximum sustainable number ("capacity"), $r$ the fractional growth rate when users are scarce, and

$$
\frac{dS}{dt} = r\,S\left(1 - \frac{S}{K}\right).
$$

Here $rS$ is the reinforcing part (more users bring more users) and the factor $(1 - S/K)$ is the balancing part, falling from 1 to 0 as $S$ approaches $K$. To solve, take $0 < S_0 < K$ (so $S$ stays positive) and substitute $v = 1/S$. Then $\frac{dv}{dt} = -\frac{1}{S^2}\frac{dS}{dt} = -r\,v + \frac{r}{K}$, which is $\frac{d}{dt}(v - \tfrac1K) = -r\,(v - \tfrac1K)$. Thus $v - \tfrac1K = (\tfrac{1}{S_0} - \tfrac1K)\,e^{-rt}$, and inverting,

$$
S(t) = \frac{K}{1 + \left(\dfrac{K}{S_0} - 1\right) e^{-rt}} .
$$

> **Worked example 4.3: what two years of data suggest, and what happens**
>
> Take $K = 1000$ (thousand users), $S_0 = 10$ and $r = 0.9$ per year. The formula gives $S(2) = 1000/(1 + 99e^{-1.8}) = 57.59$ thousand. An analyst who sees only the first two years fits an exponential through the endpoints: $g = \ln(57.59/10)/2 = 0.8754$ per year, and extrapolates $S(t) \approx 10\,e^{0.8754\,t}$.
>
> At $t = 4$ the extrapolation gives 331.6 thousand against a true value of 269.9 (23% too high). At $t = 8$ it gives 10,999 thousand against a true 931.2: **11.8 times too high**. At $t = 10$ the true value is 987.9, and the extrapolation is 64 times as large.
>
> The two-year window tells you the growth rate and nothing about the limit. Only a horizon that reaches into the bend, here past the inflection time $t = \ln(99)/0.9 = 5.11$ years, shows the balancing loop at work.

<!-- visual:f4-2 -->

The figure puts the logistic curve and the short-window extrapolation on one chart. Notice how well the two agree for the first three years (the window the analyst saw) and how quickly they separate afterwards.

The interactive below lets you choose the window and watch the extrapolation error change.

<!-- visual:i4-2 -->

### Where the start of the horizon goes

The origin matters too. For the housing task a horizon that begins in 2005 sees only the last part of the boom. The *causes* (relaxed lending standards, a long rise in prices) began earlier. A useful test: start the graph before the first sign of the problem, early enough to see the system in something close to its normal state.

## 4.6 Selecting variables: quantities that can rise and fall

Assignment 5 (People Express) gives a clear instruction for the first list of variables: they should be quantities that can be graphed over time and can increase or decrease. "Competition" fails; "competitor fares" passes. "Customer attitude towards service quality" fails; "service quality perceived by customers" passes. The assignment adds that you should give units where appropriate but should *not* exclude a concept just because it is hard to measure.

A working test with three questions:

1. Can I draw it as a line over time?
2. Does it have a clear sense of direction, so that "up" means "more of it"? (Assignment 2 asks for "variables with a clear sense of direction".)
3. Can I say what its unit is, even if I cannot yet measure it?

"Employee morale" fails question 3 on first reading but can be rescued: "fraction of employees who say they would recommend the firm, percent" has direction and units. "Quality" without a qualifier is rejected; "fraction of orders shipped without defect" is accepted. Notice that every rescue makes the variable *more specific*, which is the same as making it more operational, the subject of the next section.

## 4.7 Operational thinking and dimensional consistency

### The real problem

A diagram with vague variables looks fine until someone tries to turn it into equations. Assignment 2 asks that causal diagrams capture "operational realities", the physics and decision procedures of the process, and that the units be obvious enough that the equation for a key variable can be read off the diagram.

### The example from the assignment

A first diagram says that task completion rises with resources, effort and skill. It is unclear what to multiply: resources in people, dollars, or dollars per month? How is skill measured? A better diagram uses workers, workweek and productivity, each with a direction and a unit. The completion rate is then

$$
\text{Task Completion Rate} = \text{Workers}\times\text{Workweek}\times\text{Productivity}.
$$

Dimensions, written as people (P), hours (H), weeks (W) and tasks (T), with the units the assignment gives: Workers has dimension P, Workweek has H/W, and Productivity has T/(H·P). Multiply:

$$
\text{P} \times \frac{\text{H}}{\text{W}} \times \frac{\text{T}}{\text{H}\cdot\text{P}} = \frac{\text{T}}{\text{W}} .
$$

The people and hours cancel and what remains is tasks per week, which is exactly what a rate of task completion should be. This is a **dimensional consistency** check: the left side and right side of an equation must have the same dimensions. A failure means a conceptual error, not just a typing slip.

> **Worked example 4.4: reading an equation off a diagram**
>
> A support team has 40 workers, each working 35 hours per week, and each hour of work by one person closes 0.4 tickets. Then $40 \times 35 \times 0.4 = 560$ tickets per week.
>
> Now suppose hiring raises the team by 10% to 44 workers while a new policy cuts the workweek by 5%, to 33.25 hours. The rate becomes $44 \times 33.25 \times 0.4 = 585.2$ tickets per week, equal to the original times $1.10 \times 0.95 = 1.045$, a rise of 4.5%. A vague "resources" variable could not have told you that two opposing changes net out to +4.5%.

Note that the dimensional check is necessary, not sufficient. $\text{Workers}\times\text{Workweek}\times\text{Productivity}$ could be dimensionally right and still describe a world where productivity does not depend on fatigue. Whether that is acceptable is a boundary question (Section 4.8).

## 4.8 Aggregation and the model boundary

### Aggregation: neither one big blob nor a hundred boxes

Assignment 5 recommends a procedure for finding the right level of detail: brainstorm all the variables you think are relevant, then make a second list in which similar concepts are merged. You may aggregate parallel activities, or variables whose dynamics appear similar. The example is that overbooking, lost baggage and delays can be combined into one "service quality" construct. The list should stay "in the neighbourhood of ten" for People Express; in Assignment 2's housing task it should be "eight or fewer" and one should not separate different types of housing or mortgages, because "a broad boundary is more important than disaggregate detail".

The size limit is not magic. It is a defence against the temptation to include everything. A model that can be explained to a decision-maker in a few minutes will be used; a model with sixty boxes will not be read.

An aggregate is built by normalising each component to a common scale and combining with weights $w_i$ that sum to 1:

$$
Q = \sum_{i} w_i\, q_i, \qquad q_i = 100\left(1 - \frac{x_i}{x_i^{\text{worst}}}\right),
$$

where $x_i$ is the measured bad outcome (e.g. lost bags per thousand passengers), $x_i^{\text{worst}}$ is the value regarded as the worst acceptable, so that $q_i = 100$ when nothing goes wrong and $q_i = 0$ at the worst level.

> **Worked example 4.5: an aggregate "service quality" index**
>
> Beyond the course: the numbers below are invented for illustration and are not People Express data. Three measures with worst values and weights: overbooked passengers per thousand (worst 20, weight 0.4), lost bags per thousand (worst 12, weight 0.2), and percent of flights more than 15 minutes late (worst 40, weight 0.4).
>
> Year A: 2, 3 and 8. Then $q = 100(1 - 2/20) = 90$, $100(1 - 3/12) = 75$ and $100(1 - 8/40) = 80$, so $Q = 0.4(90) + 0.2(75) + 0.4(80) = 36 + 15 + 32 = 83$.
>
> Year B: 10, 8 and 30. Then $q = 50$, $33.33$ and $25$, so $Q = 20 + 6.667 + 10 = 36.67$.
>
> The index falls from 83 to 36.7 and the single number carries the message that the customer experience has degraded, without the model needing three separate variables. The price is that the weights are a judgement, and the index can hide a case where one component is catastrophic. That is the cost of every aggregation, and it must be stated.

### The boundary

The model boundary is the line between what the model explains from inside and what it takes as given or ignores. Assignment 2 words it plainly: selecting an appropriate boundary is a critical skill, you need one broad enough to include the key feedbacks but not so broad that the model becomes overwhelming. For the housing bubble it says explicitly not to build a global macroeconomic model, even though the crash rippled through financial markets, output and employment; keep to the core dynamics.

Three categories organise the decision.

- **Endogenous**: variables whose behaviour the model generates through its own feedback loops.
- **Exogenous**: variables the model takes as given inputs, time series or constants, because their causes lie outside what the problem needs.
- **Excluded**: things left out entirely.

A practical test that follows from the definition: a variable is a candidate for the endogenous core if it lies on a feedback loop, that is, if you can follow arrows from it and come back to it. A variable that influences the loops but is not influenced by them is exogenous. An influenced variable that influences nothing is an output (useful to report, but not part of the explanation). A variable that is both influenced by a loop and influences another loop, yet lies on no loop itself, is a pass-through link between loops: it is not exogenous and not a pure output, so decide case by case whether it belongs in the explanation. The examples in this chapter contain none.

> **Worked example 4.6: finding the closed core**
>
> A toy market has arrows Price to Demand, Demand to Sales, Sales to Inventory, Inventory to Price, Inventory to Production, Production to Inventory, and Income to Demand. Follow arrows from Price: Price, Demand, Sales, Inventory, back to Price, a loop of four variables. Inventory and Production form a second, two-variable loop. All five lie on loops, so the endogenous core has five variables. Income has an arrow out and none in, so no path returns to it: it is exogenous. With five variables in the core plus one exogenous input the model is small, and every box has a role.
>
> If you decided later that income responds to sales (an arrow from Sales to Income), Income would join the core. That is a boundary decision: you widen the boundary when a variable you had treated as given turns out to be pushed by the system.

<!-- visual:f4-3 -->

The figure shows the toy market with the core drawn inside a boundary line, the exogenous input outside with an arrow in, and the excluded world outside both. Notice that the boundary is not around the "important" things; it is around the things whose *feedbacks* you need to explain the pattern.

### An illustration: the housing task

Beyond the course (illustrative selection; the assignment asks you to make your own): in the housing task a reasonable core list in about eight variables is a real house-price index, expected price appreciation, mortgage credit availability, home-purchase rate, housing starts, inventory of unsold homes, foreclosure rate and affordability (price relative to income). Household income, population and the policy interest rate would be exogenous. Rating agencies, global banking and the labour market would be excluded, though in reality they mattered. Excluding them is a decision, with a cost: the model cannot say anything about the world-wide spillover, and it should not pretend to.

The assignment quotes Shiller's estimate that real house prices rose about 80% between 1998 and 2006. As a reference-mode feature this is eight years of growth to a factor of 1.8, a compound rate of $1.8^{1/8} - 1 = 7.62\%$ per year in real terms. The number is useful because it can be compared with the growth in incomes, which is the kind of check that tells you whether the price graph needs an explanation from feedback or only from fundamentals.

## 4.9 Conceptualization, dynamic hypothesis and formulation

Assignment 2 separates three stages. *Problem definition* states problematic behaviour in text and graphs. *Conceptualization* identifies feedback loops hypothesised to underlie the observed behaviour. *Model formulation* moves from a theory of structure to a fully specified mathematical model so the theory can be tested. This chapter's assignment covers the first two.

A **dynamic hypothesis** is the product of conceptualization: a theory, in terms of feedback loops, delays and stocks, of how the problem behaviour is generated by the system's own structure. Two properties make it useful.

- **It is endogenous.** It explains the pattern by interactions inside the boundary, not by pointing to outside shocks.
- **It is testable.** It says what behaviour the structure must produce, so a simulation can confirm or refute it.

A template: "The pattern $P$ in variables $X, Y$ over horizon $H$ arises because reinforcing loop $R$ dominates early, until balancing loop $B$, acting with delay $d$, becomes strong enough."

> **Worked example 4.7: does the hypothesis produce the reference mode?**
>
> Hypothesis for the user-growth graph of Example 4.3: a reinforcing word-of-mouth loop and a balancing saturation loop, as in the logistic equation with $K = 1000$, $r = 0.9$.
>
> The rate of increase is $f(S) = rS(1 - S/K)$. Its derivative with respect to $S$ is $r(1 - 2S/K)$, which is zero at $S = K/2 = 500$. The second derivative is $-2r/K < 0$, so this is a maximum: the fastest growth is $f(500) = 0.9 \times 500 \times 0.5 = 225$ thousand users per year. By the closed form this happens at $t = \ln(99)/0.9 = 5.11$ years, when $S(t) = 500$. So the hypothesis predicts a growth curve that is steepest at half the capacity and symmetric about that point, which is a *testable feature* of the data: if the observed curve is steepest at 20% of its final value, the hypothesis is wrong and another structure (say, a delayed balancing loop) is needed.

The point of the example is the method: derive from the structure a feature of behaviour that you can check against the reference mode. A hypothesis that predicts nothing the reference mode could contradict is not a hypothesis.

Conceptualization and formulation also differ in the questions they ask. In conceptualization you ask which loops, with what polarity and delays; in formulation you ask which functional forms and which parameter values. Chapter 5 teaches the diagramming conventions for the first, Chapter 6 the stock and flow structure for the second. Mixing the stages early is a common mistake: people argue about whether a coefficient is 0.9 or 0.8 before they have agreed which loops exist.

### Scenarios and internal consistency

Part A of Assignment 2 asks for at most three named possible futures of the Facebook user count, each with consistent behaviour of other variables: "if you argue that Facebook will continue to grow, is it plausible to also show the number of ads users are forced to endure growing, while content quality and privacy drop?" The test is rule 3 of Section 4.4 applied to a scenario: every variable's graph must follow from the same loop structure. If two graphs would require opposite signs for the same loop, the scenario is incoherent.

## 4.10 Group modeling skills

The assignment is done in teams of three, and it explains why: modelling in practice is done with stakeholders whose participation is essential to implementation. Beyond technical skill you need active listening, publicly testing your assumptions, and building respect and trust. The assignment warns against dividing the work, because the dialogue is where the understanding develops.

For this chapter that has a concrete meaning: draw the first reference mode on a shared whiteboard and ask each person to explain *why* each feature occurs (rule 4). Disagreements about the rationale show where the structure is still unsettled, which is exactly what you need to learn at this stage.

## 4.11 Exercises

1. **(Concept)** A hospital manager says: "Our emergency department is overcrowded and it is getting worse." Rewrite this as a dynamic problem definition: list the variables you would graph, with units, choose and justify a horizon, and describe in a sentence what the reference mode would show and what it would not show.
2. **(Computation)** A stock starts at 200. In six periods the inflow is 50, 45, 40, 35, 30, 25 and the outflow is 10, 15, 20, 25, 30, 35 (same units, $\Delta t = 1$). Compute the stock after each period, say when it stops growing, and explain why the stock does not fall at the same moment the inflow starts falling.
3. **(Computation)** A service charges \$12 per subscriber per month and has costs of 2,400 (thousand dollars per month) plus 3 per subscriber. Subscribers are in thousands. Find the break-even number of subscribers, and the profit when the stock is 290 and 300 thousand (the values from Exercise 2).
4. **(Concept)** A student's reference mode for a factory shows, over 2015 to 2020, production above shipments in every year, and finished-goods inventory falling in every year. What is wrong, and what two corrections could make the graphs consistent?
5. **(Computation)** A training programme works with a first-order delay of adjustment time $\tau = 1.5$ years. Find the time for 90% and for 98% of the effect to appear, and state a minimal horizon for the reference mode.
6. **(Computation)** (Beyond the course.) Take a logistic process with $K = 500$, $S_0 = 5$ and $r = 0.6$ per year. Find $S(3)$, fit an exponential through $t = 0$ and $t = 3$, and compare its prediction at $t = 8$ with the true value. What does the extrapolation say that is physically impossible?
7. **(Concept)** Classify each as acceptable or not as a model variable (Assignment 5 criteria), and repair the ones that fail: (a) "customer loyalty"; (b) "number of delayed flights per week"; (c) "management attitude"; (d) "unit cost, dollars per seat-mile".
8. **(Computation)** Recompute the service-quality index of Worked Example 4.5 with weights 0.2, 0.2, 0.6 for the three components. How do the indices change, and does the ordering of years change?
9. **(Computation)** A software team has 12 engineers working 30 hours per week, each fixing 0.5 defects per hour. (a) Write the equation for the defect-fix rate and check its dimensions. (b) The team is cut to 9 engineers who work 40 hours. What is the rate now?
10. **(Application)** Arrows in a model of a social platform: Users to Referrals; Referrals to Users; Users to Ad load; Ad load to Satisfaction; Satisfaction to Churn; Churn to Users; Marketing budget to Referrals; Users to Server logs. Which variables are in the endogenous core, which are exogenous, and which are only outputs?
11. **(Derivation)** For the logistic equation with $K = 800$, $r = 0.5$ per year, $S_0 = 8$: (a) show that the growth rate $f(S) = rS(1 - S/K)$ is maximised at $S = K/2$ and find its maximum; (b) find when $S$ reaches $K/2$.
12. **(Derivation)** (a) Verify that $y(t) = 1 - e^{-t/\tau}$ solves $\frac{dy}{dt} = (1 - y)/\tau$ with $y(0) = 0$. (b) Show that the time to complete half of the response is $\tau\ln 2$ and compute it for $\tau = 4$ months.
13. **(Application)** Using the housing figures in the chapter: real prices up 80% from 1998 to 2006. (a) Find the compound annual growth rate. (b) Suppose real incomes grew 1.5% per year over the same eight years. By what factor did the price-to-income ratio rise? (c) Explain why a reference mode for this problem should start before 1998 and end after 2006.
14. **(Application)** A scenario for a platform with 1,000 million users says "growth continues at 25% per year for the next ten years". (a) What user count does that imply after ten years? (b) You judge that at most 3,000 million users are possible. When does the scenario hit that limit, and what does that tell you about the horizon and about the loops the scenario needs?
15. **(Concept)** Two team members propose to split Assignment 2: one draws the reference modes, the other the causal diagram, and they merge on the due date. Using the chapter, give two reasons the course advises against it.

### Solutions

> **Solution 4.1**
>
> A possible answer: variables are patient arrivals per day, patients waiting (people), average wait (hours) and boarding time for admitted patients (hours). Horizon: three years before the problem was noticed to one year ahead, long enough to show seasonality (flu season) and the delay of any staffing change. The reference mode shows waiting time rising, with the pattern (steady ramp, step, seasonal peaks), and the staffing and capacity beside it on separate charts. It does not state the cause. The text states who is affected and what "overcrowded" is measured by, for example waiting longer than four hours.
>
> Any answer that has units, an explicit horizon, separate charts per unit and no assumed cause is acceptable.

> **Solution 4.2**
>
> Net flows: $50-10 = 40$, $30$, $20$, $10$, $0$, $-10$. Stock: $200 + 40 = 240$, $270$, $290$, $300$, $300$, $290$.
>
> The stock stops growing when the net flow reaches zero, in period 5, and falls in period 6. The inflow began falling in period 2, but the stock kept rising because the inflow was still above the outflow: the stock responds to the *difference*. Check: the sum of net flows is $40+30+20+10+0-10 = 90$ and $200 + 90 = 290$.

> **Solution 4.3**
>
> Profit rate (thousand dollars per month) $= (12 - 3)S - 2400 = 9S - 2400$, zero at $S = 2400/9 = 266.67$ thousand. At $S = 290$: $9 \times 290 - 2400 = 210$. At $S = 300$: $2700 - 2400 = 300$. Check by the long way at 300: revenue $3600$, cost $2400 + 900 = 3300$, difference 300.

> **Solution 4.4**
>
> Production above shipments means inflow above outflow for the inventory stock, so inventory must rise. Falling inventory contradicts that. Corrections: (i) one of the flows is mis-drawn (production was actually below shipments in some years, or at least in the years where inventory fell), or (ii) there is a third flow, such as scrap, write-offs or transfers out, that exceeds the surplus of production over shipments, and it should be added to the graphs and the text. The rule applied is Section 4.4 rule 3.

> **Solution 4.5**
>
> $t_p = -\tau \ln(1-p)$. For 90%: $-1.5 \ln(0.1) = 1.5 \times 2.3026 = 3.454$ years. For 98%: $-1.5 \ln(0.02) = 1.5 \times 3.912 = 5.868$ years. The horizon should run past about 5.9 years, so six years is a sensible minimum, and more if other delays act in series.

> **Solution 4.6**
>
> $S(t) = 500/(1 + 99e^{-0.6t})$. Then $S(3) = 500/(1 + 99e^{-1.8}) = 28.79$. The fitted growth rate is $g = \ln(28.79/5)/3 = 0.5836$ per year, giving $5e^{0.5836 \times 8} = 532.8$ at $t = 8$. The true value is $S(8) = 275.5$. The extrapolation is 1.93 times too high, and it exceeds the capacity of 500, a value the true process can never reach. A forecast that passes through the physical limit has no balancing loop in it, and a reference mode built on that window alone would hide the limit.

> **Solution 4.7**
>
> (a) Fails: no unit or direction. Repair: "fraction of customers who buy again within a year, percent". (b) Acceptable: a count per week, with direction. (c) Fails. Repair: "fraction of managers who delay routine decisions, percent" or a survey-based "perceived management support, index 0 to 100", chosen because the course says not to exclude a concept merely because it is hard to measure, while still demanding a direction and unit. (d) Acceptable: it has units and a clear direction.

> **Solution 4.8**
>
> Year A: $0.2(90) + 0.2(75) + 0.6(80) = 18 + 15 + 48 = 81$. Year B: $0.2(50) + 0.2(33.33) + 0.6(25) = 10 + 6.667 + 15 = 31.67$. Indices 83 and 36.67 became 81 and 31.67. The ordering does not change, because all three components got worse. The gap rose from 46.3 to 49.3, because lateness, whose score fell the most (from 80 to 25, a drop of 55 points, against 40 and 41.7 for the other two), now carries weight 0.6. Aggregates are only as neutral as their weights.

> **Solution 4.9**
>
> (a) Fix rate $=$ Engineers $\times$ Workweek $\times$ Fix productivity, with dimensions $\text{P}\times\text{H/W}\times\text{defects/(H·P)} = \text{defects/W}$. With the numbers: $12 \times 30 \times 0.5 = 180$ defects per week. (b) $9 \times 40 \times 0.5 = 180$ defects per week. The rate is unchanged: a quarter fewer people for a third more hours gives the same total of hours, $360$, in both cases. The calculation says nothing about whether longer weeks lower productivity; if they do, the productivity variable must depend on the workweek, which is a boundary decision.

> **Solution 4.10**
>
> Follow the arrows. Users and Referrals form a loop (Users, Referrals, Users). Users, Ad load, Satisfaction, Churn and back to Users form a second loop. So the endogenous core is Users, Referrals, Ad load, Satisfaction and Churn: five variables. Marketing budget has an arrow out and none in, so it is exogenous. Server logs has an arrow in and none out: it is an output, which does not influence anything and need not be in the explanation.

> **Solution 4.11**
>
> (a) $f(S) = rS - (r/K)S^2$, so $f'(S) = r - 2rS/K = r(1 - 2S/K)$, zero at $S = K/2$. The second derivative is $-2r/K < 0$, so it is a maximum. With $K = 800$, $r = 0.5$: $S = 400$ and $f(400) = 0.5 \times 400 \times 0.5 = 100$ per year.
>
> (b) Set $S(t) = K/2$ in $S = K/(1 + (K/S_0 - 1)e^{-rt})$: this requires $(K/S_0 - 1)e^{-rt} = 1$, so $t = \ln(K/S_0 - 1)/r = \ln(99)/0.5 = 9.19$ years.

> **Solution 4.12**
>
> (a) With $y = 1 - e^{-t/\tau}$ we get $\frac{dy}{dt} = \frac{1}{\tau}e^{-t/\tau}$, and $(1 - y)/\tau = e^{-t/\tau}/\tau$, so the equation holds. Also $y(0) = 1 - 1 = 0$.
>
> (b) Half: $1 - e^{-t/\tau} = 0.5$ gives $e^{-t/\tau} = 0.5$, so $t = \tau\ln 2$. For $\tau = 4$ months, $t = 4 \times 0.6931 = 2.77$ months.

> **Solution 4.13**
>
> (a) $1.8^{1/8} = 1.0762$, so 7.62% per year. (b) Income factor $1.015^8 = 1.1265$; price-to-income ratio factor $1.8/1.1265 = 1.598$, a rise of about 60%. (c) Because the question is what caused the rise and what ended it. Starting in 1998 hides the conditions that existed before the climb. Ending in 2006 would show growth and not the burst; the assignment asks you to include enough of the future for the dynamics to play out, including the fall of prices and the foreclosures that followed.

> **Solution 4.14**
>
> (a) $1000 \times 1.25^{10} = 9313$ million. (b) $1000 \times 1.25^t = 3000$ gives $t = \ln 3/\ln 1.25 = 4.92$ years. Before year 5 the scenario meets its own limit, so a ten-year horizon must show a balancing loop (or an assumption about the limit that is wrong). Either the scenario is rewritten as growth that slows (an S-shape or a plateau), or the capacity judgement is revised and defended.

> **Solution 4.15**
>
> First, the dialogue is where understanding develops: arguing about why each feature of the reference mode occurs is the work that produces the diagram, and splitting removes the argument. Second, the reference mode and the diagram must be consistent with each other (Section 4.9), and two people who have not worked together on both will find the mismatch only when it is too late to fix. The assignment also says that splitting lengthens the work and lowers its quality.

## 4.12 Summary

A dynamic problem is a pattern of behaviour over time, and defining it means stating it in words and in graphs. The graphs form a reference mode: a set of charts on a common explicit horizon, with units and scales, one chart per kind of unit, consistent with each other in the sense that a stock rises exactly when its inflow exceeds its outflow, and each feature accompanied by a reason. The horizon must be long enough to include delayed responses and the bend where limits appear; a first-order delay takes about three to four adjustment times to finish, and a short window can mislead by a factor of ten. Variables must be quantities that can rise and fall, with units, and in an operational form from which equations can be read off and checked dimensionally. Aggregation and the boundary keep the model small enough to use while broad enough to contain the feedbacks that generate the problem. A dynamic hypothesis proposes those feedbacks and yields testable predictions; formulation comes after.

- State the problem as text plus graphs, with no assumed cause.
- Use one explicit horizon, units and scales, and one chart per unit type.
- Check stock-flow consistency: net flow positive means the stock rises.
- Horizon of at least $3\tau$ to $4\tau$, and past the bend of any limit.
- Variables: directional, with units; aggregate to roughly eight to ten.
- Boundary: include the loops needed to explain the pattern, make other things exogenous or exclude them knowingly.
- Hypothesis first, formulation later; derive a testable feature from the hypothesis.

## Sources

Main source: MIT OpenCourseWare, 15.871 Introduction to System Dynamics, Fall 2013 (John Sterman and the MIT System Dynamics Group), https://ocw.mit.edu/courses/15-871-introduction-to-system-dynamics-fall-2013/.

- Assignment 2: Problem Definition and Model Conceptualization (reference modes, time horizon, conventions, operational thinking and dimensional consistency, housing bubble task, boundary guidance, group modelling).
- Recitation 5: People Express Flight Simulation, slides "Developing reference modes" and the example reference modes.
- Assignment 5: Integrating Systems Thinking and Strategy (People Express), Part II steps 5 to 8 (variable selection, aggregation, reference modes, causal loop diagram, dynamic hypothesis).
- Introductory lecture transcript, closing section (all models are wrong; expanding the boundaries of mental models). Also the passage on time delays and short horizons.
- Business Dynamics, chapters 4 and 5 (Sterman), cited by the assignments for diagram and reference-mode conventions; not read directly for this chapter.

Author-created material (beyond the course): the streaming-service data in Worked Example 4.1, the logistic extrapolation example 4.3, the service-quality index with its invented numbers (Worked Example 4.5), the toy-market boundary test (4.6), and Exercises 3, 6, 8 to 10, 14 and 15 are original. Exercises 1, 7, 13 are adapted from the tasks in Assignments 2 and 5.
