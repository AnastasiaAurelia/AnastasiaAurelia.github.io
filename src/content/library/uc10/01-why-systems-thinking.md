## 1.1 The manager who solved the problem

Picture a manager squeezed by pressure from every side: a falling market share, an angry customer, a board that wants results this quarter. She does what a manager is paid to do. She decides. For a moment the pressure lifts, and the problem looks solved. John Sterman uses a cartoon of exactly this moment in the first lecture of 15.871 at MIT, and then adds a warning: there could be unanticipated side effects (MIT 15.871, introductory lecture).

Sterman asks the class two questions about the cartoon. Why does this happen? And, more puzzling, why don't people learn? It is not a one-off accident. The same kind of decision is made again and again, in company after company, with the same kind of aftermath. He also reports what senior leaders tell him: it is not only that problems are getting harder despite all our analytic power, but in part *because* of it. More and more of the policies organizations implement fail to solve the challenges they were built for.

The students in the lecture offer three answers, and each is worth keeping:

- The time horizon is short. People do what is good in the short run and leave the later consequences for someone else.
- There is a feedback loop, but it takes so long to arrive that it is missed, or arrives when nobody connects it with its cause.
- The manager who "fixed" the problem is promoted, so she is no longer in the chair when the consequences return.

Sterman adds the sharpest point: when people say the failure was caused by some outside effect, an unanticipated side effect that came from out there, it is, nearly every time, at least partly the result of their own earlier decisions. What the excuse really reveals is how narrow the speaker's *mental model* of the system is.

This chapter turns that observation into a small, precise set of ideas that the rest of the book will make quantitative:

- **Dynamic complexity**: why systems with feedback, delays and nonlinearity defeat intuition.
- **Open-loop versus feedback thinking**: why "identify, analyse, choose, implement" is a picture of a world that does not exist.
- **Policy resistance**: why a strong push on a system often produces a weak result and a lot of wasted effort.
- **Structure generates behavior**: why replacing the people usually does not replace the problem.
- **The purpose of simulation**: why we build models we know are wrong.

You will meet the first quantitative models of the book here, deliberately tiny, each solved by hand. They have almost no mathematics beyond arithmetic and one quadratic equation, but they already show the central phenomena: a goal-seeking loop, a tug-of-war between two actors, and oscillation created by nothing but a delay.

> **Key idea: the question of the course**
>
> The course asks how a leader can find policies that are not thwarted by unanticipated side effects. The answer it develops is not "be cleverer" and not "find better people". It is: understand the *structure* that links your decisions to their consequences, including the consequences you did not plan for.

## 1.2 Dynamic complexity: why intuition fails

The word "complex" is used in two different ways, and the course cares about only one of them. **Detail complexity** means there are many parts: thousands of products, hundreds of suppliers. Solving a puzzle with a million pieces is hard, but it does not change while you work on it. **Dynamic complexity** arises when the system's *behavior over time* is hard to foresee, even if there are only a few parts. The syllabus names the three ingredients (15.871 syllabus): multiple feedback effects, long time delays, and nonlinear responses to our decisions.

Let us define each, because the course will use all three in every later chapter.

- A **feedback** is a closed chain of cause and effect: a change in a variable A eventually changes variable B, and the change in B eventually changes A. Your decision changes the world, the world's new state changes the information you receive, and that information changes your next decision.
- A **delay** is a gap in time between a cause and its effect. A factory ordered today delivers capacity next year; a price cut today changes customers' perceptions over months.
- A **nonlinear response** means that doubling a cause does not double its effect. Effort may saturate, a pool may be exhausted, a threshold may be crossed.

Why do these three defeat intuition? The syllabus gives the reason in one sentence: learning in such environments is hard precisely because we never confront many of the consequences of our most important decisions. A cook who burns a sauce learns in a minute. A manager who hires too aggressively sees the consequence in two years, after the hiring decision has been forgotten and the person who made it has moved on. Learning from experience needs a short, clean link between action and outcome, and dynamic complexity breaks that link.

An analogy helps. Driving a car with a steering wheel that responds immediately is easy. Imagine that the steering wheel moved the front wheels only after a three-second delay. You would still know what you want, namely to stay in the lane, and you would still be trying hard. But steering by what you see now, while your earlier turns have not yet taken effect, would produce wild swinging from side to side. Section 1.6 puts numbers on exactly this. The analogy fails in one respect: a driver can see the road ahead and learn quickly, whereas in organizations the "road" is a quarterly report and the delay is invisible.

> **Warning: complexity is not the same as cleverness**
>
> Nothing here says managers are unintelligent. Sterman's claim is the reverse: intelligent people, working hard with sophisticated analytic tools, still produce policy failure when the system's structure contains delays and feedbacks they do not represent. That is why the course teaches a *language for structure*, not another forecasting technique.

## 1.3 Open loop versus feedback

### The picture that is almost everywhere

In the lecture Sterman asks the class how often they have seen a particular diagram in project proposals. It is a straight line of boxes: identify the issue, gather the data, evaluate the choices, select the optimal solution, implement. Almost everyone has seen it, and about three quarters of the hands go up for having drawn one. He calls it the **open-loop mental model**, and he calls it one of the most damaging mental models in circulation.

The picture assumes a beginning, a middle and an end. Sterman's objection is not mainly that professors have never implemented anything, though students tease him with that. The real objection is the one-way sequence itself: in no project he has been part of did things run that way. Gathering the data and interviewing the people reveal that the problem was not what you thought, and you have to loop back to the beginning, almost always unplanned.

The replacement metaphor is the one he wants you to fix in your mind: you make decisions, your decisions change the world, the changed world creates new information, and the new information changes your next decision, in a continual, iterative set of feedback processes.

### Why goals alone cannot tell you what to do

Sterman states the open-loop version in the lecture: I know my goals, my goals motivate my decisions, my decisions change the state of the system, and the problem is solved. He says plainly that this is wrong, for a simple reason. You cannot know what decision to make just from knowing where you want to be. You also have to know where you *are*. His example is his own bicycle commute: knowing that he must stay on the right-hand side of the path is not enough to know how to turn the handlebars. He needs feedback about where the bicycle actually is.

<!-- visual:f1-1 -->

The figure puts the two pictures side by side. On the left, the open-loop picture: goals feed decisions, decisions feed the system state, and information about the state goes nowhere. On the right, the closed loop: the state is measured, compared with the goal, and the *gap* drives the decision. Notice the one extra arrow that closes the circle, and notice that the right-hand diagram is the same as the left one plus that arrow. Everything dramatic in this course comes from that single arrow.

### Notation and a first model

Let us make this exact with the smallest model we can build. Time moves in steps $t = 0, 1, 2, \ldots$ (think of days). The **state** $x_t$ is the quantity we care about: for the cyclist, the distance from the middle of the path; for a company, the market share. The **goal** is a fixed number $g$. The **gap** (or error) is

$$
e_t = g - x_t .
$$

The state changes only because of what we do and because of the world. We write

$$
x_{t+1} = x_t + u_t + w ,
$$

where $u_t$ is our decision (the correction applied at step $t$) and $w$ is a constant **disturbance**: a steady push from the world that we do not control, such as a crosswind or a competitor's steady discounting. We compare two decision rules.

- **Open-loop rule.** Make a plan from the goal and the starting state only. At $t = 0$ the gap is $g - x_0$; spread it over $N$ steps: $u_t = (g - x_0)/N$ for $t < N$, and $u_t = 0$ afterwards. The plan never looks at $x_t$ again.
- **Feedback rule.** At every step look at the gap and close a fraction $k$ of it: $u_t = k\,e_t = k(g - x_t)$, where $k$ is the **gain**, a number between 0 and 1 that says how aggressively we respond to a gap.

> **Worked example 1.1: the plan versus the loop**
>
> Let $g = 10$, $x_0 = 0$, and a steady disturbance $w = -1$ per step. The open-loop plan uses $N = 5$, so $u_t = 10/5 = 2$ for $t = 0, \ldots, 4$ and then 0. The feedback rule uses $k = 0.5$.
>
> Open loop. During steps 0 to 4 the net change per step is $2 - 1 = +1$, so $x_5 = 5$. After that the plan is over, $u_t = 0$, and the disturbance alone acts: $x_6 = 4$, $x_7 = 3$, and in general $x_{5+j} = 5 - j$. The state is back to $x_{10} = 0$, where it started, and keeps falling. The plan was executed perfectly and the result still failed, because the world was not as assumed.
>
> Feedback. Substituting the rule into the state equation gives $x_{t+1} = x_t + 0.5(10 - x_t) - 1 = 0.5\,x_t + 4$. Then $x_1 = 4$, $x_2 = 6$, $x_3 = 7$, $x_4 = 7.5$, $x_5 = 7.75$. The state climbs and flattens. Where does it flatten? A level $x^\ast$ that no longer changes satisfies $x^\ast = 0.5\,x^\ast + 4$, so $x^\ast = 8$.
>
> The loop settles at 8, not at the goal 10. The remaining gap of 2 is the point where the correction $k\,e = 0.5 \times 2 = 1$ exactly cancels the disturbance $w = -1$. In general (for $0 < k < 2$, where the loop settles at all) the settled gap is $-w/k$, of size $|w|/k$: a more aggressive loop (larger $k$) leaves a smaller gap. This is a first lesson about feedback: it does not guarantee perfection, but it keeps the state near the goal without anyone knowing the disturbance in advance, while the open-loop plan drifts without bound.

Two things to check in this example. First, the sanity check: with $k = 1$ the settled gap would be $|w|/k = 1$ and the rule would close the entire gap each step, leaving only the disturbance's one-step push, which matches the formula. Second, the limits: the example assumes a constant disturbance, perfect measurement of $x_t$ and an *instant* effect of each correction. Only the last is relaxed in this chapter, and it is the one that changes the story completely, in Section 1.6.

> **Key idea: open loop versus closed loop**
>
> An open-loop decision rule uses only the goal. A closed-loop (feedback) rule uses the gap between goal and the current state. Knowing where you want to be is necessary, and never sufficient, for deciding what to do.

## 1.4 Mental models, side effects and other actors

### The feedback loop you drew is only part of the system

The bicycle is a good place to see the limits of the loop in the previous section. A bicycle commuter faces one loop: position, gap, steering. Sterman points out that if running a company were as easy as riding a bike we would not need the course. Even the bike is not that easy, since fatigue, bad weather or a substance in the bloodstream can degrade the rider enough to cause a crash. A company is a far more intricate system.

The loop of Section 1.3 represents the *intended* effects of a decision. It is, in Sterman's words, only a piece of the system. What a decision-maker holds in her head about the system is a **mental model**: a limited, filtered, imperfect representation of how the world works. Every decision is made from the mental model, and any consequence that is not in it is, by definition, a consequence she did not plan for.

### "No such thing as a side effect"

That leads to one of the lecture's most quoted sentences: there is no such thing as a side effect. There are just the effects that are in your mental model, the ones you were counting on, and everything else manifests as a so-called side effect. Sterman adds that these unforeseen effects usually feed back in a direction *opposite* to your goals.

Read this carefully, because it is a claim about language and about responsibility, not about physics. A pill that lowers blood pressure and also causes dizziness has two effects, both caused by the drug acting on the body. "Side" does not describe the world; it describes which effect the prescriber had in mind. When we call an effect a side effect, we are describing a boundary in our own understanding.

> **Worked example 1.2: a discount that fills the warehouse**
>
> *Beyond the course: an author-created illustration with invented numbers.* A firm wants more sales this quarter. Its mental model has one loop: lower the price, sell more, hit the target. It cuts the price by 10 percent and sales rise 15 percent in the quarter. Success.
>
> Over the next year three effects outside that mental model appear. Customers learn to wait for discounts, so full-price sales decline. Competitors cut prices in response, so the firm's relative advantage disappears. Margins, now thinner, reduce the budget available for improving the product. None of these is mysterious or malicious. Each is the *foreseeable* response of other parties and of the firm's own accounts to the decision, and each was missing from the mental model.
>
> The lesson is to redraw the boundary rather than to blame luck: if customers, competitors and the firm's own budget are put inside the model, the three effects become predictable parts of one structure. They are no longer side effects.

### Other actors have goals too

Sterman makes a second point about boundaries. You are not the only decision-maker. Customers, suppliers, employees, investors, competitors, communities and even the natural environment all have goals, and those goals are typically different from yours. In his example, you want more market share, and so does everyone else, but there is only 100 percent to share out. Every time you pull the world closer to your goals you necessarily pull it farther from somebody else's. They then act to bring the world back to where they want it, and their mental models are limited too, so they generate their own unintended effects.

A small piece of arithmetic shows how fast this bites. Suppose three firms each set a market-share goal of 40 percent. The goals total $40 + 40 + 40 = 120$ percent, which exceeds the 100 percent available. The goals exceed what exists by 20 percentage points, so at least one firm's goal must go unmet, and each firm will keep pushing. The next section works out what happens when two actors push against each other in a way that can be solved completely.

> **Warning: mental models are not "wrong people"**
>
> The lecture's claim is that everyone's mental model is limited, including that of the observer judging the manager. It follows that the aim of systems thinking is to *widen* mental models, never to find the foolish person who has the narrow one. Sterman says directly that you will never capture everything, since all models are wrong; the aim is to do better than we do now.

## 1.5 Policy resistance: a tug-of-war you can solve

The syllabus promises that students will learn to recognize situations where policy interventions are likely to be *delayed, diluted or defeated* by unanticipated reactions and side effects. Systems people call this **policy resistance**. Section 1.4 said other actors have goals of their own and respond when you move the world away from them. Here is the smallest model in which that response can be calculated.

### The model

Let $x$ be the quantity both parties care about, for instance the market share of a product in percent, or a public health indicator. It is a **stock**: a quantity that accumulates and changes only gradually (Chapter 2 treats stocks properly; for now, think of it as a level that moves up or down at some rate). Actor A wants $x$ to be at $g_A$, and actor B wants it at $g_B$, with $g_A \neq g_B$. Each actor pushes on $x$ in proportion to its own gap, as in Section 1.3:

$$
\frac{dx}{dt} = k_A\,(g_A - x) + k_B\,(g_B - x) .
$$

Here $t$ is time, $dx/dt$ is the rate at which $x$ changes per unit time, and $k_A, k_B > 0$ are the *strengths* of the two actors' responses, in units of 1/time. The term $k_A(g_A - x)$ is A's push, positive when $x$ is below A's goal; B's push is defined in the same way. The question is where $x$ ends up.

### Derivation

Expand the right-hand side and collect the terms in $x$:

$$
\frac{dx}{dt} = k_A g_A + k_B g_B - (k_A + k_B)\,x .
$$

Write $K = k_A + k_B$ and define

$$
x^\ast = \frac{k_A g_A + k_B g_B}{k_A + k_B} .
$$

Then $K x^\ast = k_A g_A + k_B g_B$, so the equation becomes $dx/dt = K(x^\ast - x)$. This is the same goal-seeking form as in Section 1.3, but with a *combined goal* $x^\ast$ and a combined strength $K$. Its solution, which you can check by differentiating, is

$$
x(t) = x^\ast + (x_0 - x^\ast)\,e^{-Kt} ,
$$

where $x_0$ is the starting value. (Check: at $t = 0$ this gives $x_0$; and $dx/dt = -K(x_0 - x^\ast)e^{-Kt} = K(x^\ast - x)$ as required.) Two facts follow at once.

- $x(t)$ moves toward $x^\ast$ and nowhere else. Since $e^{-Kt} \to 0$, the stock settles at $x^\ast$, a weighted average of the two goals, with weights equal to the two strengths.
- The time needed to close half the distance is $\ln 2 / K$. The stronger the total pushing, the faster the system arrives at its equilibrium, which is not the same as being closer to your goal.

> **Worked example 1.3: doubling the effort**
>
> Let $g_A = 80$ and $g_B = 20$ (percent), $k_B = 3$ per year, and start from $x_0 = 20$, where B is content. Compare three strengths for A.
>
> With $k_A = 1$: $K = 4$ and $x^\ast = (1 \cdot 80 + 3 \cdot 20)/4 = 140/4 = 35$. A's gap at equilibrium is $80 - 35 = 45$ points.
>
> With $k_A = 2$ (double the effort): $K = 5$ and $x^\ast = (160 + 60)/5 = 44$. The gap is 36 points.
>
> With $k_A = 3$ (triple): $K = 6$ and $x^\ast = (240 + 60)/6 = 50$. The gap is 30 points.
>
> Doubling A's strength moves the outcome by 9 points. Tripling it moves the outcome by 15 points, not 18 (two steps of 9), so each additional unit of effort buys less. For the timeline with $k_A = 1$: $x(t) = 35 - 15e^{-4t}$, which gives $x(0.5) = 35 - 15e^{-2} \approx 32.97$. After only half a year the system is already $1 - e^{-2} \approx 86$ percent of the way from 20 to its equilibrium.
>
> Now look at the effort itself. At the equilibrium with $k_A = 1$, A pushes with $1 \times (80 - 35) = 45$ units and B pushes back with $3 \times (20 - 35) = -45$. The two pushes cancel exactly, which is what "equilibrium" means. With $k_A = 2$ they are $72$ and $-72$; with $k_A = 3$, $90$ and $-90$. A's effort has doubled (from 45 to 90) between the first and last case, and the market has moved 15 points. Most of the effort is consumed by the opposing effort.

This is policy resistance in its cleanest form. The intervention is not *blocked*. It works, in the sense that $x^\ast$ moves in the intended direction every time $k_A$ grows. But it is diluted (the outcome is far from $g_A$), it shows diminishing returns, and at equilibrium the effort spent is cancelled exactly by the opposing effort.

### Sensitivity and the weak lever

How much does an extra unit of A's strength achieve? Differentiate $x^\ast$ with respect to $k_A$ using the quotient rule. Write the numerator $N = k_A g_A + k_B g_B$ and the denominator $D = k_A + k_B$. Then $dN/dk_A = g_A$ and $dD/dk_A = 1$, so

$$
\frac{dx^\ast}{dk_A} = \frac{g_A D - N}{D^2} = \frac{g_A(k_A + k_B) - k_A g_A - k_B g_B}{(k_A + k_B)^2} = \frac{k_B\,(g_A - g_B)}{(k_A + k_B)^2} .
$$

In the example at $k_A = 1$ the slope is $3 \times 60 / 16 = 11.25$ points per unit of strength. Between $k_A = 1$ and $k_A = 2$ the actual gain was 9 points (an average slope of 9), which is less than 11.25 because the slope itself falls as $k_A$ grows, as the denominator shows. Two features of the formula matter for policy:

- At fixed $k_A$, the slope is largest when $k_B = k_A$ (the derivative of $k_B/(k_A+k_B)^2$ with respect to $k_B$ is $(k_A - k_B)/(k_A+k_B)^3$, which changes sign there). With $k_A = 1$ the slope is $60/4 = 15$ at $k_B = 1$, $11.25$ at $k_B = 3$ and $9 \times 60/100 = 5.4$ at $k_B = 9$. Heavy resistance makes your extra effort nearly worthless.
- The slope shrinks like $1/(k_A + k_B)^2$. As $k_A \to \infty$, $x^\ast \to g_A$, but only asymptotically: you can never fully reach your goal by pushing harder. The strength $k_A$ you would need grows without bound, and meanwhile the equilibrium push $k_A(g_A - x^\ast) = k_Ak_B(g_A-g_B)/(k_A+k_B)$ climbs towards $k_B(g_A - g_B)$, which is 180 in the example, all of it cancelled by B.

<!-- visual:f1-3 -->

The figure plots the equilibrium $x^\ast$ against A's strength for two levels of resistance. Notice how the curves flatten, and how the stronger resistance ($k_B = 9$) holds the equilibrium near B's goal for any realistic effort. That is the "defeated" case from the syllabus: with $k_A = 1$ and $k_B = 9$, $x^\ast = (80 + 180)/10 = 26$, so A closes only 6 of the 60 available points.

<!-- visual:i1-2 -->

In the interactive, set A's strength and B's strength and watch $x(t)$ approach $x^\ast$. Notice what happens when you raise your own strength: the equilibrium moves a little, and both pushes grow. Then compare it with weakening B instead. Halving $k_B$ from 3 to 1.5 (with $k_A = 1$) gives $x^\ast = (80 + 30)/2.5 = 44$, exactly the result of doubling $k_A$, because only the ratio $k_A/k_B$ matters in $x^\ast$. The model suggests a different question from "how can I push harder?": why does B push, and can the resistance be reduced instead? Chapters 3 and 5 return to loops and their polarity, and the later chapters study policy design.

### Assumptions and limits

The model is deliberately too simple. It assumes both pushes are linear in the gap, and both actors respond instantly and know $x$ exactly. Real resistance can be slower (a delay), can strengthen as the gap grows (a nonlinearity), or can change the other actor's goal altogether. The next section removes the "instantly" assumption. What the model does show reliably is the *pattern*: when another goal-seeking actor sits in the loop, the equilibrium is a compromise weighted by strengths, and effort is partly wasted in the opposition.

## 1.6 Delays: when feedback arrives late

### The shower problem

Almost everyone has met a delay-driven oscillation in a shower with a long pipe. The water is too cold, so you turn the tap toward hot. Nothing happens, so you turn it further. Then scalding water arrives, so you turn it back, too far again. Your intention was identical every second, and so was your skill. The behavior was produced by the *gap in time* between the tap and the temperature you feel.

Let us model it. Keep the state $x_t$, the goal $g$ and the gap $e_t = g - x_t$ from Section 1.3, drop the disturbance, and assume that each correction is made from information that is $d$ steps old:

$$
x_{t+1} = x_t + k\,e_{t-d} .
$$

Here $k > 0$ is the gain (the fraction of the observed gap the decision-maker tries to close), and $d \geq 0$ is the **delay** measured in steps, so the decision at time $t$ uses the gap as it was $d$ steps earlier. Subtracting both sides from $g$ turns this into an equation for the gap alone:

$$
e_{t+1} = g - x_{t+1} = (g - x_t) - k\,e_{t-d} = e_t - k\,e_{t-d} .
$$

### No delay: smooth, or at worst jumpy

With $d = 0$ the equation is $e_{t+1} = (1 - k)\,e_t$, which gives $e_t = (1-k)^t e_0$. The behavior depends only on the size of $k$:

- $0 < k < 1$: the factor $1 - k$ is between 0 and 1, so the gap decays smoothly toward zero without changing sign.
- $k = 1$: the whole gap is closed in one step.
- $1 < k < 2$: the factor is between $-1$ and 0, so the gap changes sign every step (overshoot) while its size shrinks.
- $k = 2$: the factor is $-1$, so the gap flips sign every step and never shrinks.
- $k > 2$: the factor is below $-1$, so the oscillation grows.

For example, with $k = 0.5$ and $e_0 = 10$ the gap goes $10, 5, 2.5, 1.25, \ldots$, and with $k = 1.5$ it goes $10, -5, 2.5, -1.25, \ldots$. With no delay, any sensible gain below 1 produces calm behavior.

### One step of delay: the loop begins to swing

Now set $d = 1$. The equation is $e_{t+1} = e_t - k\,e_{t-1}$, a relation among three consecutive values. To solve it, look for solutions of the form $e_t = \lambda^t$, where $\lambda$ is a number to be determined. Substituting gives $\lambda^{t+1} = \lambda^t - k\lambda^{t-1}$. Dividing by $\lambda^{t-1}$ (nonzero) leaves the **characteristic equation**

$$
\lambda^2 - \lambda + k = 0 , \qquad \lambda = \frac{1 \pm \sqrt{1 - 4k}}{2} .
$$

The two roots decide the behavior, and the discriminant $1 - 4k$ separates two cases.

**Case $0 < k \leq 1/4$.** The roots are real. Both are positive, because their product is $k > 0$ and their sum is $1$. Each is below 1, since the larger root $\frac{1 + \sqrt{1-4k}}{2}$ is less than 1 for $k > 0$. So $e_t$ is a combination of two decaying positive exponentials: no oscillation. (At $k = 1/4$ the two roots coincide at $1/2$; the solutions are then $(A + Bt)(1/2)^t$, which still decay to zero and change sign at most once.)

**Case $k > 1/4$.** The roots are a complex-conjugate pair. Their product is $\lambda_1\lambda_2 = k$, and for conjugates $\lambda_1\lambda_2 = |\lambda|^2$, so $|\lambda| = \sqrt{k}$. Write $\lambda = \sqrt{k}\,(\cos\theta \pm i\sin\theta)$. The real part of $\lambda$ is $1/2$ (half the sum of the roots), so $\sqrt{k}\cos\theta = 1/2$:

$$
\cos\theta = \frac{1}{2\sqrt{k}} .
$$

Raising to the power $t$ (de Moivre's rule: $\cos\theta + i\sin\theta$ raised to $t$ is $\cos t\theta + i\sin t\theta$) gives $\lambda^t = (\sqrt{k})^t(\cos\theta t \pm i\sin\theta t)$. Because the recurrence has real coefficients, the real part and the imaginary part of this are each real solutions, and combining them gives the real solutions $e_t = C\,(\sqrt{k})^t \cos(\theta t + \varphi)$ for constants $C$ and $\varphi$ fixed by the two starting values. This is an oscillation of **period** $2\pi/\theta$ steps ($\theta$ in radians; the examples below quote it in degrees, where a full cycle is $360^\circ$) whose amplitude is multiplied by $\sqrt{k}$ each step. Therefore:

- if $k < 1$, the oscillation dies out;
- if $k = 1$, it neither grows nor decays;
- if $k > 1$, it grows without bound.

> **Key idea: gain times delay**
>
> With no delay, a gain below 1 is calm and any gain below 2 is stable. With a delay of just one step, the same decision rule oscillates for every gain above one quarter, and the oscillation stops decaying at a gain of 1 (above 1 it grows). Nothing about the decision-maker changed. The delay did it.

> **Worked example 1.4: the shower with $k = 0.5$ and a one-step delay**
>
> Start with $e_{-1} = e_0 = 10$ (a steady gap before the first correction arrives). Using $e_{t+1} = e_t - 0.5\,e_{t-1}$:
>
> $e_1 = 10 - 0.5(10) = 5$; $e_2 = 5 - 0.5(10) = 0$; $e_3 = 0 - 0.5(5) = -2.5$; $e_4 = -2.5 - 0.5(0) = -2.5$; $e_5 = -2.5 - 0.5(-2.5) = -1.25$; $e_6 = -1.25 - 0.5(-2.5) = 0$; $e_7 = 0 - 0.5(-1.25) = 0.625$; $e_8 = 0.625 - 0.5(0) = 0.625$.
>
> Look at $e_2 = 0$: the gap is exactly closed at step 2. Yet at step 3 the gap is $-2.5$. Why? A correction based on $e_1 = 5$ was still on its way: $0.5 \times 5 = 2.5$ arrives after the gap is already gone, and pushes the state past the goal. That is the pipeline effect: by the time the error reading says zero, corrections ordered earlier are still in transit, and the decision rule, seeing nothing wrong, cannot account for them.
>
> The theory predicts $\cos\theta = 1/(2\sqrt{0.5}) = 0.7071$, so $\theta = 45^\circ$ and the period is $360/45 = 8$ steps. In the sequence above the gap is 0 at steps 2 and 6, and the pattern from step $-1$ repeats 8 steps later, scaled by $(\sqrt{0.5})^8 = 1/16$: $e_{-1} = 10$ becomes $e_7 = 10/16 = 0.625$ and $e_0 = 10$ becomes $e_8 = 0.625$. The calculation and the prediction agree.
>
> For comparison, with the same $k = 0.5$ and *no* delay the gap goes $10, 5, 2.5, 1.25, \ldots$ and never changes sign. The only difference is $d$.

> **Worked example 1.5: a more cautious or a more aggressive rule**
>
> Keep $d = 1$ and $e_{-1} = e_0 = 10$ and vary only the gain. With $k = 0.2$ (below $1/4$, so real roots $(1 \pm \sqrt{0.2})/2 \approx 0.724$ and $0.276$) the sequence is $10, 8, 6, 4.4, 3.2, 2.32, \ldots$ and every term is positive: no overshoot. With $k = 1.2$ (above 1) the sequence is $10, -2, -14, -11.6, 5.2, 19.12, 12.88, -10.06, \ldots$ and each cycle is larger than the last, growing by $\sqrt{1.2} \approx 1.095$ per step.
>
> The cautious rule never overshoots but is slow: its gap first falls below 5 percent of the start (below 0.5) at step 10. The $k = 0.5$ rule of Worked example 1.4 first stays below 0.5 in size from step 9 on, but it pays for that speed with an overshoot of 2.5, a quarter of the initial gap, on the other side of the goal. A manager choosing between them faces a real trade-off, and neither choice is "incompetent".

<!-- visual:f1-2 -->

The figure draws the four sequences of the two worked examples (gain 0.5 with no delay, 0.2, 0.5 and 1.2 with a one-step delay) as gap against time step. Read it in two passes. First compare the grey curve with the delayed $k = 0.5$ curve: same gain, same starting point, completely different path. Then follow the $k = 1.2$ curve outward and notice that it crosses zero repeatedly while its swings widen.

<!-- visual:i1-1 -->

In the interactive, change the gain and the delay yourself. Try to find the combination at which the oscillation neither grows nor shrinks for $d = 1$ (you should find $k = 1$), and then increase $d$ to 2 and 3. You will see that longer delays reduce the gain at which the loop goes unstable, so a decision rule that is perfectly sensible for fast feedback is reckless for slow feedback. (The formulas for $d \geq 2$ are not derived here; the interactive simply iterates $e_{t+1} = e_t - k\,e_{t-d}$.)

### Assumptions and limits

The delay model assumes a constant, known gain; a fixed delay; an exact measurement; and, as before, a linear response. Real delays are often smooth distributions rather than a sharp lag, and real decision-makers adapt their gain when they see swings. Later chapters of the course model delays carefully (the calendar of 15.871 devotes a full session to the dynamics of stocks and flows and another to the dynamics of simple systems). The takeaway here is qualitative and robust: *feedback with a delay and a strong response can oscillate, and a stronger response makes it worse*.

## 1.7 Structure generates behavior, and why blaming people is low leverage

### The three parts of structure

Sterman closes the lecture with three core ideas. The first is that the **structure** of a complex system generates its behavior. He says structure consists of three things: the *physics* of the system, the *information* that is available, and the *decision rules* that turn information into action. Our little model has all three:

- Physics: the state accumulates corrections, $x_{t+1} = x_t + (\text{correction})$, and each correction takes time to arrive (the delay $d$).
- Information: the decision-maker sees the gap $e_{t-d}$, a measure that is $d$ steps old.
- Decision rule: correction $= k \times$ (observed gap).

<!-- visual:f1-4 -->

Behavior, in the figure, is whatever these three produce when they interact over time: smooth approach, overshoot, growing swings. The figure shows structure as a cycle: decisions act on physics, physics produces a state, the state is turned into information, and information is turned into decisions by rules. Notice that people appear inside the cycle only in the decision-rule box, and that the *same* rule connected to different physics gives different behavior (Worked example 1.4).

### Replacing the person does not replace the behavior

Suppose the swinging shower of Worked example 1.4 happens in a company, with $k = 0.5$ and $d = 1$. The firm replaces the manager with another capable person who uses the same sensible rule. The next sequence is the same $10, 5, 0, -2.5, -2.5, \ldots$ because the sequence depends only on $(k, d)$ and the starting gap. Firing and hiring changed a name, not the structure.

What *would* change the behavior is a change in structure, and the model offers three levers:

1. Shorten the delay: if $d = 0$, the same $k = 0.5$ gives a calm sequence.
2. Change the decision rule: with $d = 1$ and $k = 0.2$, there is no overshoot (at the price of slower progress).
3. Change the information: if the manager could see the corrections *in the pipeline* as well as the gap, she could discount them. (This last lever needs the stock-and-flow language of Chapter 2 to model properly.)

### The fundamental attribution error

Sterman names the mental model that makes blaming so tempting: the **fundamental attribution error** in psychology. When I fail, I explain it by circumstances: the customer, the sun in my eyes. When you fail, I explain it by your character: you are not capable. He says the second explanation is nearly always wrong, and low leverage as well, because it points to a change (replace the person) that leaves the structure producing the same behavior. This is not an argument that individuals never make mistakes or act in bad faith. It is an argument about where to look *first*, and about what is worth changing when the same pattern appears in different people.

The course turns this into a working assumption. Everyone in the room is taken to be intelligent, capable, careful about doing their best and keen to learn. Sterman also says that it is not enough to change the physics, or to install a new information system, or to change incentives, because mental models matter: all of these are important but not generally sufficient. A new rule installed in minds that still hold the open-loop picture will be applied in an open-loop way.

> **Warning: the claim is about leverage, not innocence**
>
> "Structure generates behavior" does not say that nobody is ever responsible. It says that when the same problem keeps reappearing with different people in the chair, the structure is a stronger suspect than the people. Verify with a model before concluding either way.

## 1.8 What simulation is for

### Insight, not prediction

If real systems are this hard, why build models at all? Sterman gives a careful answer in the lecture: we will use simulation, not because the model gives us the answer (all models are wrong, and a model is not the real system) but because the simulation gives insight that improves our mental models and those of everyone who must be involved for change to happen, so that people have high-leverage policies to implement. He says that the whole story is about expanding the boundary of your mental models so that more of the structure can be taken into account when decisions are made. He also says that the course will develop tools to *elicit* and articulate mental models, with busy people in organizations, and will account explicitly for feedback, stocks and flows, delays and nonlinearities.

The syllabus puts the principal purpose of modeling in the same terms: to improve our understanding of how an organization's performance relates to its internal structure and operating policies, and to those of customers, competitors, suppliers and other stakeholders.

### Microworlds and management flight simulators

Learning from experience fails when consequences are slow, distant or never seen (Section 1.2). System dynamics responds by creating **microworlds**, which the syllabus calls management flight simulators: models in which space and time can be compressed, slowed or stopped, so that we can experience the long-term side effects of decisions, test strategies systematically and build understanding of complex systems. A pilot cannot learn to recover from a stall by waiting for one; a manager cannot learn the effects of a ten-year expansion by waiting ten years. The simulator gives the practice without the crash.

The course's own flight simulator is the People Express case, in which students "fly" a simulated airline quarter by quarter and then analyse what happened (calendar, Sessions 11 and 12, Assignment 5; the course materials describe it as a model embedded in an interface for strategic and operational decisions). The calendar describes the case as the interaction of operations, strategy and human resource policy. Later chapters return to it; here it is enough to see why it is a *simulator* case: it lets you experience, in an afternoon, consequences that took years to unfold.

### Beyond the course: when the response saturates

*This subsection is an author-created illustration.* Section 1.6 found that with $d = 1$ and $k = 1.2$ the swings grow without bound. No real system grows without bound, because responses saturate: a tap turns only so far, a budget is finite. Suppose the correction is limited to $\pm 3$ per step: $x_{t+1} = x_t + \text{clip}(k\,e_{t-1},\,-3,\,3)$, where clip returns its first argument limited to the interval between the second and third. Starting with $e_{-1} = e_0 = 10$ and $k = 1.2$ the gap goes $10, 7, 4, 1, -2, -3.2, -0.8, 2.2, 3.16, \ldots$ and after a few cycles settles into a repeating pattern $3, 3, 0, -3, -3, 0$ of period 6 and fixed size. The linear analysis predicted "growth without bound"; the nonlinearity replaces it with a *sustained oscillation of limited size*. This is a small example of the third ingredient of dynamic complexity: with a nonlinear response, intuition about proportional cause and effect fails, and the shape of the behavior can differ from what the linear analysis predicts.

## 1.9 How the course is organized

This book follows the structure of 15.871 Introduction to System Dynamics, a half-semester course in MIT's Sloan School of Management, taught in Fall 2013 by John Sterman and Hazhir Rahmandad (Instructor Insights page). It can be taken alone or followed by 15.872 System Dynamics II; together they form the introductory sequence, and completing both is a prerequisite for advanced courses in the field (syllabus).

### The learning model

Sterman tells his students that he cannot teach them anything; he can only create the opportunity to learn, and they have to try and practise. That is the reason for the heavy workload and the five assignments, with no exams in the lecture's description. The calendar lists six numbered assignments, 0 to 5, and the course website's Instructor Insights page mentions six assignments making use of modeling software. Since Assignment 0 has nothing to turn in, the two descriptions agree if five assignments are handed in (this is the author's reading of the two sources, not a statement from either).

The required text is Sterman's *Business Dynamics*. The syllabus names iThink, Powersim and Vensim as excellent packages used in business. The course uses **VensimPLE** (Vensim Personal Learning Edition, version 6.1 at the time, free for academic use, for Windows and Mac). The disc bundled with the textbook includes an older version; the syllabus tells students to download the current one and says the models on the disc still work with it.

> **Worked example 1.6: Assignment 0**
>
> Assignment 0 was assigned on Wednesday 4 September 2013 and due Monday 9 September, with nothing to turn in. Its entire task is: download and install VensimPLE on your own computer, from the Vensim website, before Assignment 1 begins the following week. Students who run into problems were told to attend recitation, where a teaching assistant could help. For you, the equivalent is to install the free educational edition of Vensim (or any system dynamics package you prefer) before you start Chapter 2, where the first model is built. Nothing in this book requires the software in Chapter 1.

### The calendar

The 12 sessions follow a clear arc, which this book mirrors in its own chapters. Session 1 is the introduction (purpose and concepts of system dynamics). Sessions 2 to 7 are tool sessions: building a model, problem definition and causal loop diagrams, mapping stocks and flows, the dynamics of stocks and flows, simple systems, and analysing systems and robust policies. Then come industry dynamics and diffusion models (Session 8), growth strategies with network externalities and path dependence (Session 9), a guest lecture on system dynamics at General Motors (Session 10), and the People Express case with its lessons (Sessions 11 and 12).

### Grading

Grading weights are: assignments 70, class participation 15, peer evaluation 15. Each assignment is graded on a 10-point scale, assignments are due at 5 pm, and a late assignment loses at least two points; one handed in more than one class late receives no credit. Some assignments are done in teams of three. In the peer evaluation each member divides 20 points between the other two teammates, giving at least one score of 11 or higher (maximum 15) and at least one of 9 or lower, so ratings must differ; as a result the peer evaluation produces differences in grades only within teams.

> **Worked example 1.7: reading the grading rules**
>
> Suppose a student's assignments average 8.5 out of 10, her participation earns 13 of 15 and her peer evaluation 12 of 15. The assignments contribute $0.85 \times 70 = 59.5$, so the total is $59.5 + 13 + 12 = 84.5$ out of 100. If one assignment scored 9 but was handed in late, it could count for at most $9 - 2 = 7$.
>
> For the peer evaluation, a split of 20 points between two teammates that obeys the rules is, for instance, 12 and 8. A split of 10 and 10 is not allowed because nobody gets 11 or more; neither is 16 and 4, because 16 exceeds the maximum of 15. (The rules are read here for whole-number scores; the syllabus does not say whether fractions are allowed.)

## 1.10 Exercises

1. **(Concept)** A hospital opens a fast-track clinic to cut emergency-room waiting times. Six months later waiting times in the emergency room are no better and the clinic is overcrowded. Name two effects of the clinic that the planners' mental model might have left out, and explain in one paragraph why calling them "side effects" hides the real issue.
2. **(Concept)** Classify each rule as open loop or feedback, and say what information, if any, it uses: (a) a sprinkler that runs 20 minutes at 6 am every day; (b) a thermostat that switches the heater on below 19 degrees; (c) a company that sets this year's hiring equal to the plan written last year; (d) a driver who eases off the accelerator when the speedometer shows more than the limit.
3. **(Computation)** In the model of Section 1.3 let $g = 20$, $x_0 = 0$ and $w = -2$. (a) For the feedback rule with $k = 0.5$ compute $x_1, x_2, x_3$ and the level the state settles at. (b) For the open-loop plan with $N = 4$ steps compute $x_4$ and then $x_6$.
4. **(Computation)** In the tug-of-war model of Section 1.5 let $g_A = 90$, $g_B = 30$, $k_A = 2$, $k_B = 1$. (a) Find $x^\ast$. (b) Double A's strength to 4 and find the new $x^\ast$. (c) At each of the two equilibria compute the push of A and of B. (d) Evaluate $dx^\ast/dk_A$ at $k_A = 2$.
5. **(Derivation)** For the same model with general constants, show that $x(t) = x^\ast + (x_0 - x^\ast)e^{-Kt}$ solves $dx/dt = k_A(g_A - x) + k_B(g_B - x)$ with $x(0) = x_0$. For the numbers of Exercise 4 with $x_0 = 30$, find $x(1)$ and the time at which half of the distance to $x^\ast$ has been covered.
6. **(Computation)** With no delay ($d = 0$) and $e_0 = 10$ compute the first four gaps for $k = 1.8$ and for $k = 2.2$. Which one converges?
7. **(Computation)** With $d = 1$, $k = 0.4$ and $e_{-1} = e_0 = 20$, compute $e_1, \ldots, e_6$. Find the angle $\theta$, the period, the per-step shrink factor, and the size of the first overshoot as a percentage of the initial gap.
8. **(Proof)** For $d = 1$ prove: (a) the roots of $\lambda^2 - \lambda + k = 0$ have product $k$ and sum 1; (b) when $k > 1/4$ the roots are complex with modulus $\sqrt{k}$; (c) the gap oscillation decays if and only if $k < 1$. Then, for $k = 1$ and $e_{-1} = e_0 = 10$, list $e_1, \ldots, e_6$ and the period.
9. **(Application)** In a shower each step lasts 5 seconds, $d = 1$ and the starting gap is 10 degrees. (a) For the gain $k = 0.5$ give the period in seconds, the largest overshoot in degrees, and the first step $n$ such that $|e_t| < 0.5$ for every $t \geq n$. (b) Repeat the last item for $k = 0.2$. Which gain would you recommend to a hotel and why?
10. **(Application)** A manager's quick fix gives a benefit of 10 units in each quarter. Its hidden cost is 0 for quarters 1 to 4, and $2(t - 4)$ units in quarter $t$ afterwards. (a) Show that the cumulative net result after $T \geq 4$ quarters is $10T - (T-4)(T-3)$. (b) Evaluate it at $T = 8$, the manager's tenure, and at $T = 16$ and $T = 17$. (c) Find the exact real value of $T$ at which it becomes zero, and explain what this says about evaluating managers on tenure.
11. **(Proof and computation)** In Section 1.5, prove that $x^\ast$ depends only on the ratio $r = k_A/k_B$. Compare the pairs $(k_A, k_B) = (1, 3)$ and $(2, 6)$ with $g_A = 80$, $g_B = 20$: what is the same, and what differs?
12. **(Computation)** Using the grading rules of Section 1.9: (a) assignments average 7.5 of 10, participation 14 of 15 and peer evaluation 10 of 15: what is the total out of 100? (b) How many ordered whole-number splits $(a, 20 - a)$ of the peer evaluation points between two teammates satisfy the rules (at least one score of 11 or more, at least one of 9 or less, none above 15)?
13. **(Concept)** A team lead says: "Our deliveries slipped because the new hire is slow." Using Section 1.7, write three questions you would ask before accepting that explanation, and say which part of the system's structure (physics, information, decision rules) each question probes.
14. **(Application, beyond the course)** Take the saturated loop of Section 1.8 with $k = 1.2$, $d = 1$, correction limit 3 and $e_{-1} = e_0 = 10$. (a) Compute $e_1, \ldots, e_5$. (b) Verify that the repeating pattern $3, 3, 0, -3, -3, 0$ satisfies the rule at every step.
15. **(Application)** In the model of Example 1.3 with $g_A = 80$, $g_B = 20$, $k_A = 1$ and starting level 20, compute $x^\ast$ for $k_B = 0.5$, $3$ and $9$, and the fraction of the 60-point distance that A actually covers in each case. Match the three cases to the syllabus words "delayed, diluted, or defeated" and say which of the three the model itself cannot show.

### Solutions

> **Solution 1.1**
>
> Two possible omitted effects: the fast-track clinic makes the whole hospital more attractive, so more patients with minor problems arrive (demand rises); and staff moved to the clinic leave the emergency room short of people (capacity falls). Both are ordinary consequences of the same decision, acting through patients' choices and staff allocation. Calling them "side effects" suggests they were bad luck coming from outside the decision. In fact they were outside the *planners' mental model*, and they feed back against the goal, as the lecture says. The useful response is to draw the boundary wider (include patient demand and staffing), not to blame the clinic or its staff.

> **Solution 1.2**
>
> (a) Open loop: it uses only the clock. (b) Feedback: it uses the measured temperature, which is the state. (c) Open loop: it uses a past plan, not the present state. (d) Feedback: it uses the measured speed and compares it with the limit, the goal. The test is always the same: does the decision depend on the current gap between goal and state?

> **Solution 1.3**
>
> (a) With $u_t = 0.5(20 - x_t)$ and $w = -2$: $x_{t+1} = x_t + 10 - 0.5x_t - 2 = 0.5x_t + 8$. So $x_1 = 8$, $x_2 = 0.5(8) + 8 = 12$, $x_3 = 0.5(12) + 8 = 14$. The settled level solves $x^\ast = 0.5x^\ast + 8$, so $x^\ast = 16$; the gap is 4, which equals $|w|/k = 2/0.5$.
>
> (b) The plan is $u = 20/4 = 5$ per step for four steps, so each step changes $x$ by $5 - 2 = 3$ and $x_4 = 12$. After that only the disturbance acts: $x_5 = 10$, $x_6 = 8$. The plan, perfectly executed, ends at 12 and is drifting away.

> **Solution 1.4**
>
> (a) $x^\ast = (2 \cdot 90 + 1 \cdot 30)/3 = 210/3 = 70$.
>
> (b) $x^\ast = (4 \cdot 90 + 30)/5 = 390/5 = 78$. Doubling the effort moves the outcome by 8.
>
> (c) At $k_A = 2$: A pushes $2(90 - 70) = 40$ and B pushes $1(30 - 70) = -40$. At $k_A = 4$: A pushes $4(90 - 78) = 48$ and B pushes $-48$. A's push rises by 20 percent (40 to 48) while the effort of both parties cancels exactly.
>
> (d) $dx^\ast/dk_A = k_B(g_A - g_B)/(k_A + k_B)^2 = 1 \cdot 60/9 = 6.667$. Check: the average slope between $k_A = 2$ and $4$ is $8/2 = 4$, smaller, as expected, since the slope falls as $k_A$ grows.

> **Solution 1.5**
>
> Let $x(t) = x^\ast + (x_0 - x^\ast)e^{-Kt}$ with $K = k_A + k_B$. At $t = 0$ this is $x_0$. Differentiating, $dx/dt = -K(x_0 - x^\ast)e^{-Kt} = K(x^\ast - x(t))$, because $x^\ast - x(t) = -(x_0 - x^\ast)e^{-Kt}$. Since $Kx^\ast = k_A g_A + k_B g_B$, we have $K(x^\ast - x) = k_A g_A + k_B g_B - (k_A + k_B)x = k_A(g_A - x) + k_B(g_B - x)$, which is the model.
>
> For the numbers: $K = 3$, $x^\ast = 70$, $x_0 = 30$, so $x(t) = 70 - 40e^{-3t}$ and $x(1) = 70 - 40e^{-3} \approx 70 - 1.991 = 68.01$. Half the distance means $e^{-3t} = 1/2$, so $t = \ln 2/3 \approx 0.231$.

> **Solution 1.6**
>
> The recurrence is $e_{t+1} = (1 - k)e_t$. For $k = 1.8$ the factor is $-0.8$: $10, -8, 6.4, -5.12$. The magnitude shrinks, so it converges (with sign alternation). For $k = 2.2$ the factor is $-1.2$: $10, -12, 14.4, -17.28$. It diverges. This matches the rule that for $d = 0$ the loop is stable exactly when $0 < k < 2$.

> **Solution 1.7**
>
> $e_{t+1} = e_t - 0.4\,e_{t-1}$. $e_1 = 20 - 8 = 12$; $e_2 = 12 - 0.4(20) = 4$; $e_3 = 4 - 0.4(12) = -0.8$; $e_4 = -0.8 - 0.4(4) = -2.4$; $e_5 = -2.4 - 0.4(-0.8) = -2.08$; $e_6 = -2.08 - 0.4(-2.4) = -1.12$.
>
> $\cos\theta = 1/(2\sqrt{0.4}) = 0.7906$, so $\theta \approx 37.76^\circ$ and the period is $360/37.76 \approx 9.53$ steps. The shrink factor is $\sqrt{0.4} \approx 0.632$ per step. The largest overshoot in the list is $-2.4$, which is $2.4/20 = 12$ percent of the initial gap (and, if you continue the sequence, the later values are smaller).

> **Solution 1.8**
>
> (a) The quadratic $\lambda^2 - \lambda + k$ has the form $\lambda^2 - (\text{sum})\lambda + (\text{product})$, so the sum is 1 and the product is $k$.
>
> (b) The discriminant is $1 - 4k < 0$ when $k > 1/4$, so the roots are $\lambda = (1 \pm i\sqrt{4k - 1})/2$, a conjugate pair. The squared modulus is $\lambda\bar\lambda = (1 + (4k - 1))/4 = k$, so $|\lambda| = \sqrt{k}$ (consistent with the product being $k$).
>
> (c) For $k > 1/4$, solutions are $C(\sqrt{k})^t\cos(\theta t + \varphi)$, which tend to zero if and only if $\sqrt{k} < 1$, that is $k < 1$. For $0 < k \leq 1/4$ the roots are real, positive and below 1 (their sum is 1 and the product is positive, so each lies in $(0, 1)$), so the gap also decays. Hence the gap decays for all $0 < k < 1$, and for no larger $k$ (at $k = 1$ the modulus is 1 and the oscillation persists; for $k > 1$ it grows).
>
> For $k = 1$: $e_1 = 10 - 10 = 0$; $e_2 = 0 - 10 = -10$; $e_3 = -10 - 0 = -10$; $e_4 = -10 + 10 = 0$; $e_5 = 0 + 10 = 10$; $e_6 = 10 - 0 = 10$. The values $(10, 10)$ recur, so the period is 6 steps, matching $\cos\theta = 1/2$, $\theta = 60^\circ$, $360/60 = 6$, with constant amplitude.

> **Solution 1.9**
>
> (a) For $k = 0.5$ the period is 8 steps, so $8 \times 5 = 40$ seconds. From Example 1.4 the largest overshoot is $2.5$ degrees. The gap first stays within 0.5 from step 9 (values $0.3125, 0, -0.156, \ldots$), so after $9 \times 5 = 45$ seconds.
>
> (b) For $k = 0.2$ there is no overshoot (real positive roots) and the gap first falls below 0.5 at step 10 ($0.4608$), so after 50 seconds.
>
> The two settle within 5 seconds of one another, but the $k = 0.5$ guest is scalded by a 2.5-degree overshoot and a 40-second swing, while the $k = 0.2$ guest never is. For a hotel, $k = 0.2$ costs five seconds and avoids the swinging; this is a case of preferring a rule suited to the delay.

> **Solution 1.10**
>
> (a) Over quarters $1, \ldots, T$ the benefit is $10T$. The cost is $\sum_{t=5}^{T} 2(t - 4) = 2\sum_{j=1}^{T-4} j = (T - 4)(T - 3)$, using $\sum_{j=1}^{n} j = n(n+1)/2$ with $n = T - 4$. The net is $10T - (T-4)(T-3)$.
>
> (b) $T = 8$: $80 - 4 \cdot 5 = 60$. $T = 16$: $160 - 12 \cdot 13 = 4$. $T = 17$: $170 - 13 \cdot 14 = -12$.
>
> (c) $10T = T^2 - 7T + 12$ gives $T^2 - 17T + 12 = 0$, so $T = (17 + \sqrt{241})/2 \approx 16.26$ (the other root, near 0.74, lies outside the valid range $T \geq 4$). The fix looks like a success of $+60$ at the end of an eight-quarter tenure, yet the cumulative result turns negative in quarter 17. A manager evaluated and promoted at quarter 8 never sees the loss; this is the short-horizon, delayed-feedback pattern of Section 1.1, and it is produced by the evaluation structure, not by bad intentions.

> **Solution 1.11**
>
> Divide numerator and denominator of $x^\ast$ by $k_B$: $x^\ast = (r g_A + g_B)/(r + 1)$, which depends only on $r$. For $(1, 3)$ and $(2, 6)$ the ratio is $1/3$ in both cases, so $x^\ast = (80/3 + 20)/(4/3) = 35$ in both. The combined strength differs: $K = 4$ and $K = 8$. So $x(t) = 35 - 15e^{-4t}$ against $35 - 15e^{-8t}$, and the half-way times are $\ln 2/4 \approx 0.173$ and $\ln 2/8 \approx 0.087$. Doubling both strengths makes the tug-of-war twice as fast and twice as costly (the pushes at equilibrium are 45 and 90), but gets no further.

> **Solution 1.12**
>
> (a) Assignments contribute $0.75 \times 70 = 52.5$. The total is $52.5 + 14 + 10 = 76.5$.
>
> (b) Let $a$ be the points given to the first teammate; the other gets $20 - a$. Both must lie in $[0, 15]$ from the maximum, and the rule requires one score of at least 11 and one of at most 9. If $a \geq 11$ then $20 - a \leq 9$ automatically, and $a \leq 15$ gives $a \in \{11, \ldots, 15\}$: 5 options. If $a \leq 9$, then $20 - a \geq 11$, and $20 - a \leq 15$ gives $a \in \{5, \ldots, 9\}$: 5 options. Total 10 ordered splits (assuming whole numbers).

> **Solution 1.13**
>
> Sample questions. (1) How long does it take before anybody notices a slipping delivery, and who sees that information? (information: delays in measurement). (2) Did previous team members, given the same workload and deadlines, deliver on time? (physics and decision rules: is the pattern independent of the person?) (3) What happens to the schedule when a deadline is missed: is work cut, rushed or added? (decision rules: do they create the next slip?). The point is the fundamental attribution error: we explain our own slips by circumstances and others' by capability. The questions test the structure before the person.

> **Solution 1.14**
>
> (a) $e_{t+1} = e_t - \text{clip}(1.2\,e_{t-1}, -3, 3)$. $e_1 = 10 - \text{clip}(12) = 10 - 3 = 7$; $e_2 = 7 - \text{clip}(12) = 4$; $e_3 = 4 - \text{clip}(8.4) = 1$; $e_4 = 1 - \text{clip}(4.8) = -2$; $e_5 = -2 - \text{clip}(1.2) = -3.2$.
>
> (b) Check each consecutive pair $(e_{t-1}, e_t)$ in the cycle. $(3, 3) \to 3 - \text{clip}(3.6) = 0$. $(3, 0) \to 0 - \text{clip}(3.6) = -3$. $(0, -3) \to -3 - \text{clip}(0) = -3$. $(-3, -3) \to -3 - \text{clip}(-3.6) = 0$. $(-3, 0) \to 0 - \text{clip}(-3.6) = 3$. $(0, 3) \to 3 - \text{clip}(0) = 3$. The sequence generated is $3, 0, -3, -3, 0, 3, \ldots$, the same cycle, so it is self-consistent: a bounded oscillation of period 6.

> **Solution 1.15**
>
> $k_B = 0.5$: $x^\ast = (80 + 10)/1.5 = 60$, covering $40/60 \approx 67$ percent of the distance. $k_B = 3$: $x^\ast = 35$, covering $15/60 = 25$ percent. $k_B = 9$: $x^\ast = 26$, covering $6/60 = 10$ percent.
>
> The first is a moderately resisted push; the second is *diluted*; the third is close to *defeated*. The model contains a time constant $1/K$, but because both responses are instantaneous it has no pure delay, so it cannot show the "delayed" case of the syllabus except through slow approach when $K$ is small. Section 1.6 shows delay in its own right.

## 1.11 Summary

The chapter's argument runs in a chain. Well-meant decisions often fail because of *dynamic complexity*: feedback, delays and nonlinear response together separate actions from their consequences in time and place, so we never learn from the consequences of our important decisions. The open-loop picture of management (analyse, decide, implement, finish) leaves out the arrow that carries information about the changed world back into the next decision. What a decision-maker leaves out of her mental model shows up later as a "side effect"; and since other actors have goals of their own and react, interventions are delayed, diluted or defeated. Behavior is generated by *structure*: the physics, the information and the decision rules. This is why changing the people alone, or blaming them (the fundamental attribution error), usually has low leverage. Simulation does not predict; it gives insight that improves mental models, and microworlds let us experience long-term consequences quickly.

What to remember:

- Dynamic complexity comes from multiple feedbacks, long delays and nonlinear responses.
- An open-loop rule uses only the goal; a feedback rule uses the gap. A proportional loop (gain $0 < k < 2$) facing a constant disturbance settles with a gap of size $|w|/k$.
- Two goal-seeking actors settle at $x^\ast = (k_A g_A + k_B g_B)/(k_A + k_B)$; pushing harder buys diminishing returns and the pushes cancel at equilibrium.
- With a one-step delay, $e_{t+1} = e_t - k\,e_{t-1}$ oscillates for $k > 1/4$, decays only for $k < 1$ and grows for $k > 1$; with no delay the same rule is calm.
- Structure, not character, is the first suspect when the same problem recurs.
- All models are wrong; we simulate for insight.

## Sources

Official course page: [MIT OpenCourseWare, 15.871 Introduction to System Dynamics, Fall 2013](https://ocw.mit.edu/courses/15-871-introduction-to-system-dynamics-fall-2013/). Instructors: John Sterman and Hazhir Rahmandad.

- Course introduction lecture transcript (John Sterman), session 1: logistics, why systems thinking, open-loop mental model, side effects, other actors, three core ideas, fundamental attribution error. Sections 1.1, 1.3, 1.4, 1.7, 1.8.
- Syllabus page: course objectives and scope, course materials, modeling software, grading, peer evaluation and calendar. Sections 1.2, 1.5, 1.8, 1.9.
- Instructor Insights: course overview and goals. Section 1.9.
- Assignment 0: Download and install VensimPLE. Section 1.9.
- Exercises 3, 4, 5, 6, 7, 8, 9, 10, 11, 14 and 15 are original; they use the models of this chapter, which are author-created illustrations of the ideas in the lecture, not models from the course materials. Exercise 12 applies the syllabus rules. No exercise is adapted from a problem set.
- Supplementary (not in the course materials): the models in Sections 1.3, 1.5 and 1.6 (goal-seeking loop, two-actor tug-of-war, delayed correction) and the saturated loop in Section 1.8 are author-built. The phrase "dynamic complexity" is used as in the syllabus; the distinction from "detail complexity" in Section 1.2 is the author's gloss.
- Required course text, not reproduced here: John D. Sterman, *Business Dynamics: Systems Thinking and Modeling for a Complex World*, McGraw-Hill/Irwin, 2000.
