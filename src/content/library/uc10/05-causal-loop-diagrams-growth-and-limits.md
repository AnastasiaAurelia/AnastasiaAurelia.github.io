## 5.1 Two curves that no single cause explains

Two graphs from the course's second assignment pose the problem of this chapter. The first shows the number of active Facebook users climbing almost exponentially. The second shows US house prices, which, by the economist Bob Shiller's estimate quoted in the assignment, rose about 80 percent in real terms between 1998 and 2006 and then fell fast. In each case the natural first question is "what caused it?", and in each case any single cause gives a poor answer. Facebook's users did not grow because of one feature, and house prices did not rise because of one lender. Each curve was produced by many parts that *respond to each other*: more users made the site more attractive to join, higher prices made lenders more willing to lend, and more lending pushed prices higher still.

Chapter 2 introduced the causal arrow and its polarity inside a stock-and-flow model of an epidemic, and Chapter 4 showed how to state a problem as a behaviour over time (a reference mode). This chapter gives you the tool that sits between the two: the **causal loop diagram**, or CLD. A CLD is a map of the feedback you believe is responsible for a reference mode. It is drawn before any equations are written. It has to satisfy two demands at once. It must be simple enough that a manager or a classmate can read it in a minute, and precise enough that every arrow can later be turned into an equation with units (MIT 15.871, Assignment 2 asks for exactly this: "operational" diagrams whose equations can be inferred from the picture and the units).

The chapter proceeds in this order. Sections 5.2 and 5.3 fix the conventions of drawing and the rule for finding whether a loop is reinforcing or balancing, with a proof. Section 5.4 adds delays, and shows with a calculation why a delay inside a balancing loop can create oscillation. Section 5.5 applies the tools to Facebook: loops that explain the growth and loops that must eventually stop it. Section 5.6 gives a quantitative look at the shift of dominance between the two, and Section 5.7 turns the Facebook picture into three named futures. Sections 5.8 to 5.10 take on the housing bubble: the basic structure of a market, the actors' reasons for acting, the loops that make a bubble and burst it, and policies. Sections 5.11 and 5.12 are the exercises with full solutions and the summary, followed by the sources.

> **Key idea: what a CLD is for**
>
> A CLD states a *dynamic hypothesis*: the feedback structure you believe generates the problem behaviour. It is not a forecast, and it is not a complete list of everything that matters. It is a deliberately small set of causal links, each with a sign, whose closed chains (loops) can be named, classified and later simulated.

## 5.2 The conventions of a good diagram

### The five rules

The course's recitation notes, which are based on chapter 5 of Sterman's *Business Dynamics*, gather the habits of a good CLD into a short list, and Assignment 2 repeats them as grading criteria. Here they are in the order you will apply them.

1. Name each variable so that it is a measurable quantity with a clear direction: a thing that can be larger or smaller.
2. Give every link a polarity, plus or minus.
3. Find the polarity of each important loop by tracing it, and mark it R (reinforcing) or B (balancing).
4. Give each important loop a number and a meaningful name.
5. Make the loops easy to see: curved arrows, few crossings, and no boxes around variables (boxes are reserved for stocks, a convention that begins when the diagram becomes a stock-and-flow map).

None of these is a matter of taste. Each one prevents a particular mistake that the course materials show. The next two subsections explain the first rule in detail, because it is the one that beginners break most often.

### Variable names: a variable must be able to go up or down

The recitation notes give four pairs of "wrong" and "right" ways to name the variables of a link. They are worth reading closely, because the wrong versions each contain a *different* fault.

| Wrong | Right | What was wrong |
|---|---|---|
| Costs rise, then Price rises (+) | Costs, then Price (+) | The verb is hidden in the name. The sign already says "when costs rise, price rises". |
| Feedback, then Mental attitude (+) | Praise, then Morale (+) | "Feedback" does not say which kind. "Mental attitude" has no direction: is it good or bad? |
| Costs, then Losses (+) | Costs, then Profits (−) | "Losses" points the wrong way. A variable should be named for the quantity that can be positive or negative, not for its unpleasant end. |
| Criticism, then Unhappiness (+) | Criticism, then Happiness (−) | Naming the *positive* state (happiness) keeps every sign easy to read. |

The pattern is the following. A variable is a quantity, such as a count, a price, a rate, a fraction or an index, and a link says how a change in one quantity changes another. Writing "Costs rise" inside the box mixes up the *variable* (Costs) with the *event* (a rise). Naming a variable "Losses" invites the mistake of expecting it to behave like Profits with the opposite sign. If you name it Profits, a negative number simply means a loss, and the arrow Costs to Profits is an honest minus.

A second part of Rule 1 is *measurability*. Assignment 2 gives a good small example. Suppose you want to say that the rate at which work is completed depends on resources, effort and skill. The diagram with those three words is unclear: are resources measured in people, dollars, or dollars per month? What is "effort", and how would you measure "skill"? The assignment's improved version uses Workers (people), Workweek (hours per week) and Productivity (tasks per hour per person). All three arrows into Task Completion Rate are plus, and the equation can be read off the diagram:

$$
\text{Task Completion Rate} = \text{Workers}\times\text{Workweek}\times\text{Productivity}.
$$

The units check, as it should:

$$
\text{people}\times\frac{\text{hours}}{\text{week}}\times\frac{\text{tasks}}{\text{hour}\cdot\text{person}} = \frac{\text{tasks}}{\text{week}}.
$$

> **Worked example 5.1: from a vague diagram to an operational one**
>
> A team has 40 workers who each work 35 hours per week at a productivity of 0.5 tasks per hour per person. Then the Task Completion Rate is $40\times 35\times 0.5 = 700$ tasks per week. Suppose the workweek is cut from 35 to 28 hours. The rate becomes $40\times 28\times 0.5 = 560$ tasks per week, a drop of $140/700 = 20$ percent, which matches the fractional change of the workweek, $7/35 = 20$ percent. The plus polarity on the link Workweek to Task Completion Rate says only that the two move in the same direction; the equation tells you by how much.
>
> With the vague diagram you could not have done this calculation, because "effort" has no units. That is the practical meaning of "operational thinking": a good causal diagram implies equations that can be checked.

There is a limit to this rule, and honest modelling does not hide it. Some of the most important causes in social systems, such as the "attractiveness" of a website or the "confidence" of lenders, have no natural unit. The accepted practice is to define them as indices (a number from 0 to 1, or a ratio to a normal value) with a stated meaning, so that they at least have a direction and a scale. Section 5.5 uses such an index and says so.

<!-- visual:f5-1 -->

The figure above puts the conventions on one page. The left panel redraws the "wrong" and "right" naming pairs. The right panel shows a small, well-drawn diagram with curved arrows, a sign on every link, and loop labels in the form the course recommends: type (R or B), number, and a meaningful sentence name. Look first at the signs and the loop labels, because Section 5.3 explains how to obtain them.

### Naming and numbering loops

The recitation notes ask for three things on every important loop: say whether it is reinforcing (R) or balancing (B), number it (R1, R2, B1, B2, and so on), and give it a short meaningful name, for example "Word of mouth" or "Inventory depletion". The reason is communication and debugging. A diagram with eight loops and no names makes the reader recount the signs every time the discussion refers to "the loop in the upper left". Names also have a subtle second use: a name forces you to state, in words, what the loop does. If you cannot name a loop in a sentence ("more users bring more invitations, which bring more users"), you may not understand it yet.

Chapter 2 named its two loops Contagion (R) and Depletion (B). From here on we follow the numbering convention: R1 "Contagion" and B1 "Depletion" would be the names of those loops in a diagram with more than one loop of each type.

## 5.3 Is the loop reinforcing or balancing?

### The problem

A diagram with ten links and four loops cannot be understood by staring at it. You need a procedure that classifies each loop correctly. The recitation notes say "use the right way (not the fast way) to find the nature of the loops", and give three reasons: it debugs the model (a typo in one polarity changes the loop type), it deepens your understanding, and it helps you draw the reference mode, because a reinforcing loop pushes the behaviour away from its starting point while a balancing loop pushes it towards a goal.

### Definition and rule

Recall from Chapter 2 that a causal link from $A$ to $B$ has polarity **+** if, other things equal, an increase in $A$ makes $B$ larger than it otherwise would have been, and polarity **−** if an increase in $A$ makes $B$ smaller. A **feedback loop** is a closed chain of links: following the arrows from a variable you come back to it. It is **reinforcing (R)** if a change in any variable of the loop comes back, after one trip round the loop, as a change in the *same* direction; it is **balancing (B)** if it comes back in the *opposite* direction.

**Rule.** Let the loop contain $m$ negative links. The loop is reinforcing if $m$ is even (including zero) and balancing if $m$ is odd.

The reason is the chain rule of calculus. Here is the proof, with no steps omitted.

> **Theorem 5.1 (loop polarity)**
>
> Let a loop consist of $n$ variables $x_1, x_2, \ldots, x_n$ with links $x_1 \to x_2 \to \cdots \to x_n \to x_1$. Suppose each link is smooth and strictly monotonic near the operating point, with local sensitivity $s_i = \partial x_{i+1}/\partial x_i \neq 0$ (and $x_{n+1} = x_1$), whose sign is the polarity of link $i$. Then a small nonzero change $\delta$ in $x_1$, followed once round the loop, returns to first order as a change $\delta\cdot\prod_{i=1}^{n} s_i$ in $x_1$, and the sign of that product is $(-1)^m$, where $m$ is the number of negative links.

**Proof.** A small change $\delta_1 = \delta$ in $x_1$ changes $x_2$ by $\delta_2 \approx s_1\delta_1$ (first-order approximation of a smooth link; this is the definition of the local sensitivity). That change in turn changes $x_3$ by $\delta_3 \approx s_2\delta_2 = s_2 s_1\delta$. Repeating the step, $\delta_{n+1} \approx s_n s_{n-1}\cdots s_1\,\delta$, and $\delta_{n+1}$ is the change that arrives back at $x_1$. The sign of a product is the product of the signs, each factor being $+1$ or $-1$, so the sign of $\delta_{n+1}/\delta$ is $(+1)^{n-m}(-1)^m = (-1)^m$. If that is $+1$, the change returns in the same direction as it started: the loop reinforces. If it is $-1$, it returns in the opposite direction: the loop balances. ∎

Numerical sanity check. Take a three-link loop with sensitivities $s_1 = +2$, $s_2 = -0.5$, $s_3 = +3$. The product is $2\times(-0.5)\times 3 = -3$, one negative link, so the loop is balancing. Start with $\delta = +1$: after one trip, the change is $-3$, which is opposite to the start. After two trips it is $+9$: the sign alternates each time round. (A loop gain of magnitude greater than 1 like this one, with an immediate response and no delay or limit, would produce a growing flip-flop. Real balancing loops have gradual adjustment, so this is only an illustration of the sign rule, not of the behaviour.)

> **Key idea: what the loop type does and does not say**
>
> Loop polarity classifies the *direction* in which a change returns. It is not a forecast. A reinforcing loop does not always produce growth: when its trigger is a decrease it produces decline, so a reinforcing loop is a source of both booms and busts. A balancing loop does not always stabilise: with a delay it can oscillate (Section 5.4). Which loop *dominates* may change over time (Section 5.5).

### Two warnings

First, count the negatives around the *loop*, not in the whole diagram. A link that leaves the loop, or one that feeds into it from outside, belongs to no loop unless a path leads back. Second, the sign of a link does not mean "good" or "bad". An arrow from Pollution to Health with a minus sign says only that higher pollution gives lower health.

The recitation's chicken diagram shows both warnings with a tiny example. Chickens lay eggs, so there is a reinforcing loop: more chickens, more eggs (+), more eggs, more chickens (+). Chickens also cross roads, and some are killed, so there is a balancing loop: more chickens, more road crossings (+), more crossings, fewer chickens (−). The second loop has exactly one negative link, so it balances. Neither loop says anything about whether chickens are "good".

<!-- visual:i5-1 -->

In the interactive above you choose the sign of each link in a four-link loop by clicking, and the page counts the negatives, announces R or B, and shows what happens to a one-percent push on the first variable after one trip and after two trips round the loop. Try making a loop with two negative links: it is reinforcing, even though it contains "opposing" arrows, because the two reversals cancel. This is the most common mistake in reading loops, and it is the reason the course asks you to count rather than judge by feel.

> **Worked example 5.2: polarity of four named loops**
>
> Use the SIR-type variables of Chapter 3. (a) Infected, Recovery Rate (+), and Recovery Rate, Infected (−): one negative, B. (b) Infected, Infection Rate (+), Infection Rate, Infected (+): zero negatives, R. (c) Susceptible, Infection Rate (+), Infection Rate, Susceptible (−): one negative, B. (d) A "fear" loop: Infected, Fear (+), Fear, Contact Frequency (−), Contact Frequency, Infection Rate (+), Infection Rate, Infected (+): one negative, B.
>
> Check (d) in words: more infection, more fear, fewer contacts, a lower infection rate, and so less infection than there otherwise would have been. The change returns in the opposite direction: balancing. Now try the same words on a "hospital crowding" loop where crowded hospitals lower care quality, which lowers recoveries, which increases infection: Infected, Crowding (+), Crowding, Care Quality (−), Care Quality, Recovery Rate (+), Recovery Rate, Infected (−). Two negatives: reinforcing. A dangerous loop is not always a "growing" loop in the common sense; it is one that amplifies whatever disturbance enters it.

## 5.4 Delays: physical, information and perception

### The problem

Real causal links take time. A builder who decides to start a house does not deliver it that day. A price index published this quarter describes sales made last quarter. A buyer who has watched prices rise for three years only slowly stops believing they will keep rising. Assignment 2 asks you to "show important time delays, including delays in physical processes, in the measurement and reporting of information, and in the change in perceptions and beliefs". These are three different kinds of delay, and a CLD that omits them can hide the very feature that makes a system hard to manage.

### Notation and the three kinds

In a CLD a delay is marked by drawing two short parallel lines across the arrow, written as `||`. It is a statement that the effect at the head of the arrow appears noticeably later than the cause at its tail, compared with the time scale of the behaviour you are studying. (The `||` mark is the usual convention in the system dynamics literature; the course materials we are following ask that delays be shown but do not prescribe the symbol, so we state it as our convention.)

- A **physical delay** is a real transport or construction time: houses take time to build, a new server farm takes time to install, people take time to move from one state to another.
- An **information delay** is a delay in measuring and reporting: statistics are compiled and published after the fact, and averaged over past sales.
- A **perception delay** is a delay in changing beliefs: people adjust their expectations to what they observe only gradually.

All three are delays between cause and effect. They differ in *where* the lag sits (in the physical process, in the data, or in the mind), which matters because they suggest different policies: you can speed up reporting; you cannot easily speed up concrete.

### Why delays matter: the calculation

Take the simplest goal-seeking balancing loop, and then add a delay. A manager wants a stock $x$ (say the number of units in service) to reach a goal $G$. The manager looks at a *perceived* value $P$ of the stock, not the true value, and adjusts $x$ in proportion to the perceived gap, with adjustment time $\tau$. The perceived value catches up to the true value with a perception delay of average length $T$:

$$
\frac{dx}{dt} = \frac{G - P}{\tau}, \qquad \frac{dP}{dt} = \frac{x - P}{T}.
$$

Symbols: $x$ is the true stock (units), $P$ the perceived stock (units), $G$ the goal (units), $\tau$ the adjustment time (time units) and $T$ the perception delay (time units). The loop is $x \to P$ (+), $P \to$ gap $G-P$ (−), gap $\to x$ (+), $x\to P$: one negative link, so it is balancing. With $T = 0$ the perception is immediate, $P = x$, and the equation becomes $dx/dt = (G - x)/\tau$, a smooth approach to the goal that never overshoots. What does a positive $T$ do?

Differentiate the first equation and substitute the second:

$$
\frac{d^2x}{dt^2} = -\frac{1}{\tau}\frac{dP}{dt} = -\frac{x - P}{\tau T}.
$$

From the first equation, $P = G - \tau\,dx/dt$. Substituting for $P$ gives $x - P = x - G + \tau\,dx/dt$, and so

$$
\frac{d^2x}{dt^2} + \frac{1}{T}\frac{dx}{dt} + \frac{1}{\tau T}(x - G) = 0.
$$

Let $y = x - G$, the shortfall from the goal. Then $y'' + y'/T + y/(\tau T) = 0$, a linear equation with constant coefficients. Try $y = e^{st}$; the characteristic equation is $s^2 + s/T + 1/(\tau T) = 0$ with roots

$$
s = \frac{-1/T \pm \sqrt{1/T^2 - 4/(\tau T)}}{2}.
$$

The roots are real if $1/T^2 \ge 4/(\tau T)$, that is $\tau \ge 4T$, and complex if $\tau < 4T$. Complex roots mean $y$ is a decaying oscillation: the stock **overshoots** the goal, then undershoots, and so on. Written with the usual damping ratio $\zeta$ and natural frequency $\omega_0$, we have $\omega_0^2 = 1/(\tau T)$ and $2\zeta\omega_0 = 1/T$, so

$$
\zeta = \frac{1}{2}\sqrt{\frac{\tau}{T}}, \qquad \text{oscillation} \iff \zeta < 1 \iff \tau < 4T.
$$

Check with numbers: for $\tau = 2$ and $T = 2$, $\zeta = \tfrac12\sqrt{1} = 0.5$ and the discriminant is $1/4 - 4/4 = -0.75 < 0$. Complex roots, oscillation. For $\tau = 2$ and $T = 0.25$: $\zeta = \tfrac12\sqrt{8} \approx 1.414$, real roots, no oscillation.

> **Worked example 5.3: a delay turns smooth adjustment into overshoot**
>
> Let $G = 100$, $x(0) = P(0) = 0$ and $\tau = 2$. Compare three perception delays.
>
> $T = 0.25$: $\zeta \approx 1.41$, overdamped; $x$ approaches 100 from below and never exceeds it.
>
> $T = 2$: $\zeta = 0.5$. The initial conditions give $y(0) = -100$ and, from $x' = (G - P)/\tau$, $y'(0) = 100/2 = 50$. The roots are $-\alpha \pm i\omega$ with $\alpha = 1/(2T) = 0.25$ and $\omega = \sqrt{\omega_0^2 - \alpha^2} = \sqrt{0.25 - 0.0625} = 0.4330$. So $y = e^{-\alpha t}\,(-100\cos\omega t + B\sin\omega t)$, and $y'(0) = 100\alpha + B\omega = 50$ gives $B = 25/0.4330 = 57.735$. The first peak occurs at $t \approx 4.84$ with $x \approx 129.84$: an overshoot of about 30 percent of the goal.
>
> $T = 6$: $\zeta = \tfrac12\sqrt{1/3} \approx 0.289$. The first peak is at $t \approx 6.74$ with $x \approx 198.75$: the stock almost doubles the goal before the oscillation settles.
>
> The same goal, the same adjustment time, and only the delay differs. This is the principle behind many of the "puzzling" overshoots in real systems, and later chapters study delays again in stock-and-flow models.

<!-- visual:i5-2 -->

The interactive lets you move $\tau$ and $T$ and watch $x(t)$ and $P(t)$. Notice that the perceived value $P$ always lags behind the true value $x$, and that the overshoot appears as soon as $T$ exceeds a quarter of $\tau$. The readouts show $\zeta$ and the type of response. The lesson for diagram drawing is direct: a balancing loop with a long delay must be marked with the delay, because the delay, not the loop's sign, tells the reader to expect oscillation.

> **Warning: limits of the calculation**
>
> The model is linear, has a single delay, and assumes first-order smoothing of perceptions. Real delays have other shapes and real links are nonlinear. The condition $\tau < 4T$ is exact for this model only; for other models the lesson that is general is *qualitative*: a delay in a balancing loop lowers its damping, and the longer the delay compared with the adjustment time, the larger the overshoot.

## 5.5 Facebook: loops that grow it, loops that must stop it

### The problem

Assignment 2, Part A, shows the number of active Facebook users rising in the exponential-looking way that every start-up wants. It then asks three things in order. Draw the reinforcing feedbacks you believe produced the growth (no more than four, one sentence each). Add the balancing feedbacks that might eventually stop it, because "no real quantity can grow forever" (again no more than four). Finally use the diagram to suggest what happens next. Notice the order: structure first, forecast second, and the forecast must be *derived from* the structure.

> **Beyond the course: our own answer**
>
> The assignment does not publish a model answer in the materials we have, and its statement asks the student to supply the loops. The diagram below is the author's own, built from the variables a reader can observe or measure. Other defensible diagrams exist. What matters is that every loop be nameable, signed and tied to a mechanism.

### Variables

A boundary decision comes first. We keep the number of variables small and give each a unit.

| Variable | Unit | Role |
|---|---|---|
| Active Users | millions of people | the stock that grows |
| Join Rate | millions per year | flow into Active Users |
| Potential Users | millions of people | people who might join but have not |
| Invitations and Tags | per user per year | contact with non-users |
| Friends Already on Site | friends per prospective user | network value |
| Content Shared | items per year | produced by users |
| Advertising Revenue | dollars per year | produced by users |
| Product and Marketing Spending | dollars per year | paid from revenue |
| Appeal of Site | index, 1 = normal | a soft variable: the Join Rate that appeal alone would produce, relative to its normal value |
| Ad Load | ads per user per day | monetisation pressure |
| Privacy Concern | index, 1 = normal | perceived intrusion |
| Competitors' Appeal | index, 1 = normal | alternatives |

Appeal of Site is the kind of soft variable discussed in Section 5.2. It has a direction (more is better for joining) and a stated scale, but it is not directly observable. A modeller who builds on this diagram would later have to represent it by a formula or an estimated table, and should say so.

### Four reinforcing loops

All four loops end in the same place: the Join Rate raises Active Users (+). The loops differ in the *route* by which Active Users feeds back to the Join Rate.

1. **R1 "Word of mouth"**: Active Users, then Invitations and Tags (+), then Join Rate (+), then Active Users (+). Existing users invite and tag people who are not yet members.
2. **R2 "Network value"**: Active Users, then Friends Already on Site (+), then Appeal of Site (+), then Join Rate (+). The more of my friends are there, the more reason I have to join.
3. **R3 "Content"**: Active Users, then Content Shared (+), then Appeal of Site (+), then Join Rate (+). More users produce more posts and photos, which makes the site more worth visiting.
4. **R4 "Reinvested revenue"**: Active Users, then Advertising Revenue (+), then Product and Marketing Spending (+), then Appeal of Site (+), then Join Rate (+). Revenue pays for features and promotion. The link from revenue to spending includes a budget-cycle delay, which is an information delay.

Each loop has zero negative links, so each is reinforcing by Theorem 5.1. One may ask whether R2 and R3 are really different, since both pass through Appeal of Site. They are different in mechanism (who produces the attractiveness: friends or content), and they would be separated in a model by different equations, so a reader can ask separate questions of each ("what if people stop posting but keep their friends?").

### Four balancing loops

1. **B1 "Market saturation"**: Active Users, then Potential Users (−), then Join Rate (+), then Active Users (+). One negative link: balancing. Every person who joins is one fewer person who could still join. It is the same structure as the Depletion loop of Chapter 2.
2. **B2 "Ad clutter"**: Active Users, then Advertising Revenue (+), then Ad Load (+) after pressure from the revenue targets, then Appeal of Site (−), then Join Rate (+), then Active Users (+). One negative link: balancing.
3. **B3 "Privacy backlash"**: Active Users, then Personal Data Collected (+), then Privacy Concern (+) with a perception delay, then Appeal of Site (−), then Join Rate (+), then Active Users (+). One negative link: balancing. (Personal Data Collected is folded into one arrow here to keep the diagram small: Active Users to Privacy Concern with a delay mark.)
4. **B4 "Competitor response"**: Active Users, then Competitors' Appeal (+) with an investment delay, then Join Rate (−), then Active Users (+). One negative link: balancing. Visible success draws imitation and investment.

<!-- visual:f5-2 -->

The figure shows the eight loops in one diagram. Start from the stock at the centre, Active Users, and follow R1 to R4 clockwise out to the Join Rate and back. The balancing loops attach at the same two points, the Join Rate and Appeal of Site, which is the reason a CLD like this is not a list of independent mechanisms: they all compete to change the same flow.

The one-sentence explanations asked for by the assignment are the sentences next to each loop number above. The diagram should now be checked for the following *consistency* conditions.

- Every link has a sign, and every loop has a type, a number and a name.
- Variables have a direction and unit or index (Section 5.2).
- Delays are marked on R4, B3 and B4 (budget cycle, perception, investment).
- Active Users is a stock. The causal arrow from Join Rate to Active Users hides an accumulation; in a stock-and-flow map it would be a pipe.

> **Warning: the sign count is not the whole story**
>
> The diagram says *which* feedbacks exist and in which direction they push. It does not say which one is strongest. That depends on numbers: how many invitations per user, how steeply Appeal falls with Ad Load. Deciding the dominance of loops is the job of the simulation, and the next section shows a small model in which the shift can be seen exactly.

## 5.6 From reinforcing to balancing: S-shaped growth

### The problem

The Facebook diagram has four reinforcing loops and four balancing loops, all acting on the same flow. What does the user count do over time? The simplest honest answer is the pattern called S-shaped growth, which the course states in the product-adoption assignment: S-shaped growth "always arises" from reinforcing feedbacks generating growth, followed by a shift in loop dominance to balancing feedbacks as the population nears its carrying capacity. Recitation 4 draws the product-adoption diagram with a stock of Potential Adopters $P$, a stock of Adopters $A$, and the Adoption Rate $AR$ between them. The Adoption Rate has two parts: adoption from advertising ($AA$) and adoption from word of mouth ($AW$). It contains one reinforcing loop (Word of Mouth) and two balancing loops, each labelled Market Saturation (one for each source of adoption).

### The model

Let $N$ be the total population, $A$ the adopters and $P = N - A$ the potential adopters. Advertising converts a fraction $a$ of the potential adopters per unit time: $AA = aP$. Word of mouth works as follows. Potential adopters have $c$ social contacts per unit time, a fraction $A/N$ of those contacts are with adopters, and a fraction $i$ of the contacts with adopters leads to adoption, so $AW = i\,c\,P\,A/N$. Let $q = ic$. Then

$$
\frac{dA}{dt} = AR = aP + q\,\frac{P A}{N} = \Big(a + q\,\frac{A}{N}\Big)(N - A).
$$

Symbols: $a$ is advertising effectiveness (fraction per month), $q = ic$ is the word-of-mouth strength (per month), $N$ the population. This is the Bass diffusion model, and we use it here only as a clean example of loop dominance; for its derivation from Recitation 4's diagram we follow the structure of the diagram, not a specific equation printed in the slides.

Let $F = A/N$ be the adopted fraction. Dividing by $N$:

$$
\frac{dF}{dt} = (a + qF)(1 - F), \qquad F(0) = 0.
$$

**Solving.** Separate the variables and use partial fractions:

$$
\frac{1}{(a + qF)(1 - F)} = \frac{1}{a+q}\Big[\frac{q}{a + qF} + \frac{1}{1-F}\Big].
$$

(Check by combining the right side: $q(1-F) + (a + qF) = a + q$.) Integrating $\int dF/((a+qF)(1-F)) = \int dt$ gives $\frac{1}{a+q}\big[\ln(a + qF) - \ln(1 - F)\big] = t + C$. At $t=0$, $F=0$, so $C = \ln a/(a+q)$. Hence $\ln\frac{a + qF}{a(1-F)} = (a+q)t$. Write $\lambda = a + q$. Then $a + qF = a(1 - F)e^{\lambda t}$, so $F(q + a e^{\lambda t}) = a(e^{\lambda t} - 1)$ and, multiplying numerator and denominator by $e^{-\lambda t}$,

$$
F(t) = \frac{1 - e^{-\lambda t}}{1 + (q/a)\,e^{-\lambda t}}.
$$

Check: $F(0) = 0$, $F(\infty) = 1$, and $F'(0) = a$, since the numerator's slope at $0$ is $\lambda$ and the denominator is $1 + q/a$, giving $\lambda/(1 + q/a) = a(a+q)/(a+q) = a$. ✓.

### Where does dominance shift?

The adoption rate is the flow; the shift occurs where the *flow stops increasing* and starts to decrease. Differentiate $F' = (a + qF)(1 - F)$ with respect to time:

$$
F'' = F'\,\big[q(1 - F) - (a + qF)\big] = F'\,\big[q - a - 2qF\big].
$$

Because $F' > 0$ for $0 \le F < 1$, the sign of $F''$ is the sign of $q - a - 2qF$. Assume from here on that $q > a$ (word of mouth stronger than advertising; Exercise 6 treats the other case). The adoption rate rises while $F < (q-a)/(2q)$, peaks at $F^\ast = (q - a)/(2q) = \tfrac12(1 - a/q)$, and falls afterwards. To find when this happens, set $u = e^{-\lambda t}$ in $F(t)$: the equation $F = \tfrac12(1 - a/q)$ is satisfied by $u = a/q$ (substitute: the numerator is $1 - a/q$ and the denominator is $1 + (q/a)(a/q) = 2$). Therefore

$$
t^\ast = \frac{\ln(q/a)}{a + q}.
$$

> **Worked example 5.4: the numbers behind the S**
>
> Take $N = 1000$ (thousand people), $a = 0.02$ per month and $q = 0.5$ per month. Then $\lambda = 0.52$, $F^\ast = \tfrac12(1 - 0.04) = 0.48$ and $t^\ast = \ln(25)/0.52 = 3.2189/0.52 = 6.19$ months. The adoption rate at the peak is $(a + qF^\ast)(1 - F^\ast)N = (0.02 + 0.24)(0.52)(1000) = 135.2$ thousand per month, with $A = 480$ thousand adopters.
>
> At $t = 4$: $F = (1 - e^{-2.08})/(1 + 25e^{-2.08}) = 0.21223$, so $A = 212.23$ thousand and $P = 787.77$ thousand. Advertising adopts $AA = 0.02\times 787.77 = 15.76$ and word of mouth adopts $AW = 0.5\times 787.77\times 0.21223 = 83.59$ thousand per month, total $99.35$. Word of mouth already supplies $83.59/99.35 = 84$ percent of adoptions.
>
> When did word of mouth overtake advertising? When $qPA/N > aP$, that is $A > aN/q = 40$ thousand, which happens at $t = 1.41$ months. So there are two moments worth separating: at $t = 1.41$ the reinforcing loop starts to be the *larger source* of adoptions; at $t^\ast = 6.19$ the saturation loops start to *slow the flow*. In between the system accelerates; afterwards it decelerates and $A$ tends to $N$.

<!-- visual:f5-3 -->

The figure plots the adopter stock $A(t)$ (the S) together with the adoption rate $AR(t)$ (the bell). The vertical line at $t^\ast$ marks where the bell peaks, which is also the inflection point of the S. Look at the left of the line and ask which loop is winning; then look to the right. The language of "dominance" is only an approximate description of this transition: all loops are active all the time, and what changes is which one has the larger influence on the *net* change.

Applied to Facebook, the picture explains why a diagram with eight loops need not be confusing: during the early years R1 to R4 dominate and the growth is exponential-looking; as Potential Users is exhausted, B1 grows in influence, and B2 to B4 can add further drag if monetisation, privacy worries or competitors begin to reduce the Appeal. The reader should not conclude that every growth process ends at a *high plateau*: B2 to B4 act on Appeal and can lower the level to which the system tends, or even reverse the sign of net growth. We explore this in the next section.

> **Worked example 5.5: how long to reach half of a market, logistic version**
>
> Set $a = 0$ (no advertising) and add a small seed. Then $dA/dt = kA(1 - A/N)$ with $k = q$. With the illustrative numbers $N = 2000$ (million), $k = 0.9$ per year and $A(0) = 1$ million, the logistic solution $A = N/(1 + (N/A_0 - 1)e^{-kt})$ reaches $N/2$ when $e^{-kt}(N/A_0 - 1) = 1$, that is $t = \ln(1999)/0.9 = 8.44$ years. These numbers are invented to show the arithmetic; they are not Facebook's. Note the long period when $A$ is small in absolute terms: at $t = 4$ the model gives only 35.96 million, and then 802.4 million at $t = 8$. A growth of this shape surprises people because the reinforcing loop looks harmless until it is almost finished.

## 5.7 Three named futures, and consistent companions

### The problem

Part A3 of the assignment asks: "what is likely to happen to the number of Facebook users in the future?", to be answered by a graph of at most three possible paths, with a time horizon chosen and explained, each path named. Part A4 adds a demand that is easy to miss: the other variables you plot must be consistent with the loop structure, and the whole scenario must hang together. The assignment's own example of inconsistency is a future in which Facebook keeps growing while the number of ads users must endure grows and content quality and privacy fall. That combination contradicts the balancing loops B2 and B3 you just drew, which say that more ads and less privacy lower Appeal and therefore the Join Rate.

### Deriving the futures from structure

A scenario is a hypothesis about which loops dominate in the future. Our diagram suggests three, and the simplest way to generate them is to write the Active Users equation with a limit and a loss:

$$
\frac{dU}{dt} = k\,U\Big(1 - \frac{U}{C}\Big) - d\,U.
$$

Symbols: $U$ is Active Users (millions), $k$ the growth rate from the reinforcing loops (per year), $C$ the carrying capacity set by B1 and the Appeal (millions), and $d$ a loss fraction (per year), the rate at which users drift away. Setting the right side to zero for $U > 0$ gives the equilibrium $U^\ast = C\,(1 - d/k)$, provided $d < k$. Illustrative values: $k = 0.9$, $U(0) = 1$, $C = 2000$.

1. **"Saturation plateau"**: nothing changes after the early growth. $d = 0$, $C = 2000$. The system approaches 2000: the values are 35.4 at year 4, 789.1 at year 8, 1920.2 at year 12, 1997.8 at year 16. Structure: R1 to R4 first, then B1 dominates.
2. **"Erosion"**: from year 12, ad load, privacy worries and competitors raise the loss fraction to $d = 0.25$ per year. The equilibrium is $U^\ast = 2000(1 - 0.25/0.9) = 1444.4$. The path peaks near the plateau and settles lower: 1920.2 at year 12, 1471.2 at year 16, 1446.4 at year 20. Structure: B2, B3, B4 become dominant.
3. **"Reinvention"**: from year 12, new features and uses raise the capacity to $C = 3500$. The path continues up: 3423.9 at year 16 and 3497.9 at year 20. Structure: R3 and R4 (content and reinvested revenue) pull Appeal up again and B1's limit moves.

The first 12 years are identical in the three futures, as they should be: the future is not yet written. The simulation uses Euler steps of $0.01$ years. Euler's method slightly undershoots the exact logistic solution (about 1.6 percent after 8 years), which is why the plateau values here, 35.4 at year 4 and 789.1 at year 8, differ a little from the exact 35.96 and 802.4 of Worked example 5.5 for the same $k$, $C$ and $U(0)$.

<!-- visual:f5-4 -->

### Companion variables

The consistency test asks what each *other* variable would do in each future. A short table is a reasonable way to give an answer, and you can check each row against a link of the diagram.

| Variable | Saturation plateau | Erosion | Reinvention |
|---|---|---|---|
| Potential Users | falls to near zero | falls, then rises slightly as people leave | stays positive (market expands) |
| Join Rate | peaks near year 8 to 9, then falls to replacement | falls below the loss rate, then rises to meet it at the new equilibrium | stays high |
| Ad Load | rises slowly, levels off | rises (revenue pressure), then falls as users leave | roughly stable |
| Privacy Concern | stable | rises (with delay) | stable or falling |
| Appeal of Site | constant | falls | rises |
| Competitors' Appeal | stable | rises | falls or stable |

The row for Ad Load in the Erosion column reads in the following way. Revenue pressure raises ad load (B2) at first; when users leave, revenue falls and the pressure changes. A scenario in which ad load rises *and* users stay *and* appeal rises would be inconsistent with B2.

A last remark on the time horizon, which the assignment asks you to justify. Our horizon of 24 years is chosen by structure, not by a calendar. It is long enough for the early R-dominated phase (the growth rate peaks at about year 8.4 in the model's illustrative time scale, and the plateau is nearly reached by year 12), for the shift, and for the three futures to separate for a dozen years, many multiples of the growth time $1/k \approx 1.1$ years. A horizon of 5 years would show only the exponential phase, and every scenario would look the same.

## 5.8 The basic feedback structure of a market

### The problem

Part B of the assignment begins from an observation: normally, dramatic price appreciation "would not be possible", because homes would become unaffordable for most people, eroding demand and limiting prices. In other words, an ordinary market already contains balancing feedback, and a bubble is a situation in which something *defeats* it. To see what is defeated we need the ordinary structure first. The assignment tells students to start from "the basic feedback structure regulating demand and supply in markets" on page 170 of *Business Dynamics*, and to extend it with the feedbacks of speculative bubbles that J. S. Mill described. We do not have that page in the course material we are following, so the diagram below is the author's own construction of such a structure for a housing market; it is not a copy of the book's figure.

### Construction

Four quantities are enough: Price, Demand for Houses (houses per year), Houses for Sale (the unsold inventory, a stock in houses) and Housing Starts (houses per year). Think in the following steps.

1. When Price rises, fewer households can afford to buy: Price to Demand is **−**.
2. Sales take houses off the market: Demand to Houses for Sale is **−** (each sale reduces the inventory).
3. A large inventory forces sellers to cut asking prices: Houses for Sale to Price is **−**.
4. A high price makes building profitable: Price to Housing Starts is **+**.
5. Starts become houses for sale only after a construction time: Housing Starts to Houses for Sale is **+**, with a **physical delay**.

Two balancing loops result.

- **B1 "Affordability and clearing"**: Price, then Demand (−), then Houses for Sale (−), then Price (−). Three negative links: odd, so balancing. A price rise cuts demand, which lets the inventory build, which pushes the price back down.
- **B2 "Construction response"**: Price, then Housing Starts (+), then Houses for Sale (+, delayed), then Price (−). One negative link: balancing. A price rise draws in construction, which, once built, adds to the inventory and pushes the price back down.

<!-- visual:f5-5 -->

B1 acts quickly; B2 acts only after the construction delay. By Section 5.4, a balancing loop with a long delay tends to overshoot: builders respond to today's high prices with projects that finish when demand has already fallen, which is a classic source of property-market cycles. A second, less obvious point: a market in which B1 is weakened is one in which prices can keep rising. The housing bubble, Section 5.9, is a story of how that happened.

> **Worked example 5.6: counting the market loops, including a withholding link**
>
> Suppose owners withhold houses from the market when they see prices rising, hoping for more. Add the link Price to Houses Listed for Sale (−), and Houses Listed to Houses for Sale (+). The new loop is Price, then Houses for Sale (−, through listings), then Price (−): two negative links, so it is **reinforcing**. A rising price makes owners hold back, which tightens the inventory and raises the price further. Two minus signs produced a reinforcing loop, which is exactly the situation that reading by feel gets wrong. This is a small illustration of the mechanism that Mill described, in which expectations of further rises change the behaviour of sellers as well as buyers.

## 5.9 The housing bubble

### The problem and its boundary

The assignment's description of the episode is vivid and specific: an 80 percent rise in real prices in eight years, mortgage instruments that kept demand strong (interest-only, nothing-down, balloon and "exploding" adjustable-rate loans), qualification standards relaxed because lenders reasoned that a defaulting buyer's house could be foreclosed and sold at a profit, "no-doc" and self-reported-income loans, brokers and originators chasing fees, loans packaged and resold, appraisers and rating agencies earning fees, and an explosion in the number of brokers, agents and appraisers. Then the burst: unsold inventory "skyrocketed", prices fell rapidly, starts plummeted, many owners had negative equity, some walked away, others were foreclosed on, and the shock spread into world financial markets.

The assignment's instructions on scope are as important as the story. The diagram must have a boundary "broad enough to include the key feedbacks but not so broad that your model becomes overwhelming", it must not become a global macroeconomic model, and the list of key variables must be short (eight or fewer) with similar concepts aggregated. It adds that "the feedback structure underlying all speculative bubbles is the same" even if the specifics differ.

### Eight variables

This is the author's own selection, following those rules.

| Variable | Unit | Aggregates |
|---|---|---|
| Real House Price | index, 1998 = 100 | all houses and regions |
| Expected Appreciation | percent per year | buyers' and lenders' beliefs |
| Demand for Houses | houses per year | owner-occupiers and investors |
| Credit Availability | index, 1 = normal standards | all mortgage types and the loosening of standards |
| Housing Starts | houses per year | all new construction |
| Unsold Inventory | houses | all unsold houses, new and existing |
| Foreclosures | houses per year | defaults and walk-aways |
| Housing Finance Industry | thousand workers | brokers, originators, appraisers, agents |

### Why each actor acts: intended rationality

The assignment advises asking, for each actor, "what is the rationale for the decisions?" This is the discipline of *intended rationality*: you explain a decision by what the decision-maker is trying to achieve with the information available, not by blaming irrationality. Each answer below suggests a link.

- **Buyers** want shelter, but a house is also an investment with possible capital gains (the assignment says so directly). If prices have risen, the capital-gains motive grows. This gives the link Expected Appreciation to Demand (+).
- **Builders** start houses when the expected profit is positive: Real House Price to Housing Starts (+), with the construction delay.
- **Lenders** reasoned that risk was low because a defaulted house could be foreclosed and sold at a profit due to rising prices. That gives Real House Price to Credit Availability (+): rising prices make lenders more willing to lend.
- **Brokers, originators, appraisers and rating agencies** earned fees on volume, and the number of such workers "exploded". The link is Demand to Housing Finance Industry (+) (through fee income, with a hiring delay), and Housing Finance Industry to Credit Availability (+).
- **Owners and sellers**, as in Worked example 5.6, can be more reluctant to sell in a rising market; we leave that out of the eight-variable diagram to keep it small.

All of these decisions are locally sensible. That is the point of the exercise: a system can generate an outcome that nobody intended from decisions that each look reasonable.

### Loops

Combine the market structure (B1 and B2, with Houses for Sale renamed Unsold Inventory) with the links above. Every loop's sign follows from Theorem 5.1. Write $\to$ for a causal link.

| Loop | Path and signs | Negatives | Type |
|---|---|---|---|
| R1 "Capital-gains expectations" | Price, Expected Appreciation (+, perception delay), Demand (+), Unsold Inventory (−), Price (−) | 2 | R |
| R2 "Easy credit" | Price, Credit Availability (+, delay), Demand (+), Unsold Inventory (−), Price (−) | 2 | R |
| R3 "Fee chasing" | Demand, Housing Finance Industry (+, hiring delay), Credit Availability (+), Demand (+) | 0 | R |
| B1 "Affordability and clearing" | Price, Demand (−), Unsold Inventory (−), Price (−) | 3 | B |
| B2 "Construction response" | Price, Housing Starts (+), Unsold Inventory (+, construction delay), Price (−) | 1 | B |
| R4 "Foreclosure spiral" | Price, Foreclosures (−), Unsold Inventory (+), Price (−) | 2 | R |
| R5 "Credit crunch" | Price, Foreclosures (−), Credit Availability (−), Demand (+), Unsold Inventory (−), Price (−) | 4 | R |

A caution on the links Price to Expected Appreciation and Price to Credit Availability: strictly, expectations respond to the recent *rise* of the price (its trend), not to its level. Read these links as "a rising price raises expectations (or lenders' willingness)", which is the usual shorthand in causal loop diagrams (the author's reading, not a convention stated in the course materials). Theorem 5.1 then applies to the loop with the trend link treated as a plus sign; a careful model would write the trend explicitly as a rate of change of Price.

The link Price to Foreclosures is negative because a lower price means more owners with negative equity and therefore more defaults. R4 and R5 are dormant while prices rise and become active after they fall.

<!-- visual:f5-6 -->

<!-- visual:f5-7 -->

Figure 5.6 gives the *reference modes*, as Chapter 4 taught: for each variable a sketch over a time horizon from the early 1990s into the 2010s, including enough of the future for the dynamics to play out. Qualitative shape matters more than numbers. Variables that share units, such as Housing Starts and the rate of Foreclosures (both in houses per year), may share a scale. Figure 5.7 shows the diagram built from the table.

### Genesis, the burst, and a small calculation

*Genesis.* In the early years R1, R2 and R3 are active and nothing of significance holds them back. The key observation is about B1. In an ordinary market B1 limits price rises because a higher price cuts the number of households who can afford to buy. The assignment tells us that financial institutions created instruments (interest-only, nothing-down, balloon, exploding ARM) *to keep demand strong* despite rising prices. In loop terms, innovations in credit weaken the link Price to Demand (−): the minus sign is still there but its magnitude shrinks. A short numerical illustration, with invented but realistic numbers, shows the size of the effect.

> **Worked example 5.7: how a loan design hides a price rise (hypothetical numbers)**
>
> Take a house priced at \$200,000 financed entirely by a 30-year fixed loan at 6 percent. The monthly payment is $L r_m/(1 - (1 + r_m)^{-n})$ with monthly rate $r_m = 0.06/12 = 0.005$ and $n = 360$, which is \$1,199.10. Now let the price rise by 80 percent to \$360,000. With the same loan type the payment would be \$2,158.38, an increase of 80 percent: demand from households with a fixed monthly budget would collapse. That is B1 working.
>
> Now offer instead a 100 percent financed, interest-only loan with a "teaser" rate of 3 percent for the first five years. The payment is $360{,}000\times 0.03/12 = \$900.00$ per month, *less* than the payment on the original \$200,000 house. The price rise does not reduce the pool of buyers who can meet the first payment at all.
>
> The cost is only deferred. When the rate resets to 6 percent and the loan must amortise over the remaining 25 years ($n = 300$), the payment becomes \$2,319.49, which is 2.58 times the teaser payment. A household that could not afford that payment must refinance or sell. Both options depend on house prices continuing to rise, which is the same expectation that R1 feeds. The structure is the one the assignment describes as exploding ARMs: initial rates below the market, then much higher payments after a few years.

*The burst.* Several things in the diagram turn the same loops around. B2 delivers the houses that high prices called for, after the delay, so Unsold Inventory grows while the money for further purchases is limited by B1 and by exhausted buyers. When Unsold Inventory grows, Price stops rising; the perception delay on R1 means expectations adjust later, but once they do, R1 and R2 run backwards: lower Price, lower Expected Appreciation, lower Demand, more Unsold Inventory, lower Price. The loop that fed the boom feeds the bust. The assignment's account gives the visible consequences: inventory skyrocketing, price falling, starts plummeting, negative equity, jingle mail and foreclosures. These activate R4 and R5. Note the asymmetry of speed: the same loops move more slowly up than the foreclosure and credit-crunch loops move down, because several of the boom's links involve slow processes (hiring, construction), while panic spreads fast.

> **Warning: structure, not prophecy**
>
> The diagram explains *how* a boom and bust can arise. It does not say *when* the peak occurs, and it does not claim that the housing bubble was *caused* only by these loops. A different reader might include interest rates, regulation or global capital flows. The assignment asks the writer to keep the boundary tight and it is our judgement, not a fact, that these eight variables capture the core.

## 5.10 Policies: prevent, moderate, mitigate

Part B4 of the assignment asks four questions of the diagram: what caused the burst, what policies might have prevented or moderated the bubble, what might have mitigated the harm, and what might prevent such a bubble in future. The source gives questions, not answers. The following is the author's attempt, written as hypotheses to test, not as findings. A good use of the diagram is to ask of every proposed policy: *which link or loop does it change, and with what delay and side effects?*

| Aim | Policy idea | Link or loop it acts on | Possible side effect |
|---|---|---|---|
| Prevent or moderate | Require documented income and a minimum down payment | weakens R2 by tightening Price to Credit Availability | slows legitimate buyers; effect on prices is immediate, on construction delayed |
| Prevent or moderate | Pay originators in a way that depends on loan performance | weakens R3 (Demand to Industry to Credit) | may reduce loans to creditworthy borrowers |
| Moderate | Publish timely inventory and price data | shortens the information delay in R1 and B2 | data are noisy; may itself shape expectations |
| Mitigate harm | Foreclosure mediation or loan modification | weakens R4 (Price to Foreclosures) | moral hazard: borrowers may stop paying to qualify |
| Mitigate harm | Support lenders' capital in the crash | weakens R5 (Foreclosures to Credit) | cost to taxpayers; the assignment mentions bailouts at "enormous cost" |
| Prevent a repeat | Rules that tighten automatically as prices rise faster than incomes | adds a balancing loop that strengthens B1 | needs a measurable trigger and may be politically hard |

Two lessons come from the structure. First, a policy that attacks a *reinforcing* loop works by cutting a link; a policy that adds a *balancing* loop works by adding an offsetting feedback. Second, a policy applied in the bust that acts only with a delay may arrive when the system has already turned, so its timing matters as much as its direction (Section 5.4).

## 5.11 Exercises

1. **(Concept)** Rewrite each link so that its variables are measurable quantities with a clear direction, and give the polarity of the corrected link: (a) "Sales go up fast" to "Hiring"; (b) "Pollution problem" to "Poor health"; (c) "Stress" to "Calmness" drawn with a plus sign; (d) "Customer complaints rising" to "Management attention".
2. **(Computation)** A clinic has 25 nurses, each working 36 hours per week and seeing 0.75 patients per nurse-hour. (a) Write the equation for Patients Seen per Week with units and compute it. (b) The workweek rises to 40 hours. Compute the new rate and its percentage change, and compare with the percentage change of the workweek.
3. **(Computation)** Classify each loop as R or B by counting negative links. (a) Active Users, Advertising Revenue (+), Ad Load (+), Appeal (−), Join Rate (+), Active Users (+). (b) Price, Housing Starts (+), Unsold Inventory (+), Price (−). (c) Price, Foreclosures (−), Unsold Inventory (+), Price (−). (d) Stress, Drinking (+), Job Performance (−), Stress (−).
4. **(Proof)** Using Theorem 5.1, prove that reversing the sign of exactly one link of a loop changes its type, and that reversing two links leaves it unchanged. Illustrate with the loop whose sensitivities are $+2$, $-0.5$, $+3$.
5. **(Computation)** In the Bass model with $N = 500$, $a = 0.01$ per month and $q = 0.4$ per month, find the adopted fraction at the peak of the adoption rate, the time of the peak, the peak adoption rate, the number of adopters at which word of mouth first supplies more adoptions than advertising, and the month at which that happens.
6. **(Proof)** For $F' = (a + qF)(1 - F)$ show that $F'' = F'\,(q - a - 2qF)$. Deduce that if $q \le a$ the adoption rate is largest at the start, and explain in terms of the loops why no S-shape appears.
7. **(Computation)** For the goal-seeking model with perception delay, compute $\zeta = \tfrac12\sqrt{\tau/T}$ for $(\tau, T) = (3, 1), (3, 0.5), (5, 1.25), (1, 4)$ and say which cases oscillate. For $(3, 1)$, with $G = 100$ and $x(0) = P(0) = 0$, find the overshoot over the goal from the closed-form solution.
8. **(Concept)** Classify each as a physical, information or perception delay, and say which link of the housing diagram it sits on: (a) a house takes about a year to build; (b) an index of prices is published for sales that closed two months earlier; (c) buyers revise their belief about future appreciation slowly after prices stop rising; (d) a foreclosure takes many months to complete; (e) the number of brokers grows only as new people are hired and licensed.
9. **(Computation)** For the logistic model $dA/dt = kA(1 - A/N)$ with $N = 5000$, $k = 0.6$ per year and $A(0) = 5$, find the time to reach $N/2$ and the value of $A$ at $t = 10$.
10. **(Computation)** In the three-futures model with $k = 0.9$ and $C = 2000$, find the equilibrium user count when the loss fraction is $d = 0.4$. Show that if $d \ge k$ the user count must decline to zero.
11. **(Application)** A student proposes this future for a social site: "Users double over the next five years, while ads per user triple, privacy complaints rise sharply and content quality falls." Using the Facebook diagram, explain why this future is internally inconsistent, and suggest the smallest change that makes it consistent.
12. **(Concept)** Owners hold houses back when prices rise. Add the links Price to Houses Listed (−) and Houses Listed to Unsold Inventory (+) to the market diagram. Find the polarity of the new loop and describe in words what it does to a price rise.
13. **(Computation)** Real house prices rise 80 percent over eight years. (a) What is the compound annual rate of increase? (b) Prices then fall 30 percent from the peak. How far above the starting level are they, and by what further percentage would they have to fall to return to it?
14. **(Application)** A house costs \$150,000 and is bought with a 30-year fixed loan at 6 percent. Later the same house costs \$270,000, bought with a 100 percent financed interest-only loan at 3.5 percent, resetting after five years to a 6 percent loan amortised over 25 years. Find the three monthly payments and the ratio of the reset payment to the original fixed payment.
15. **(Concept)** The loop R4 "Foreclosure spiral" is reinforcing. Explain why this does not mean it "makes prices rise", by describing what the loop does after an initial price fall and after an initial price rise.
16. **(Application)** Choose two policies from Section 5.10. For each, name the link it changes, the loop that is weakened, and one delay that could make it arrive too late.
17. **(Proof)** Show that a first-order *physical* delay in the action produces the same equation for $x$ as the perception delay of Section 5.4. Take $dx/dt = u$ and $du/dt = \big((G - x)/\tau - u\big)/T$ and derive the equation for $x$.

### Solutions

> **Solution 5.1**
>
> (a) "Sales go up fast" mixes a variable with an event. Use Sales Rate (units per month) to Hiring Rate (people per month), polarity +. (b) "Pollution problem" is not a quantity. Use Pollution Level (parts per million) to Health (an index, or the fraction of people healthy), polarity −. (c) More stress means less calm, so the polarity is −; better still, name the positive state: Stress to Wellbeing (−). (d) Use Complaint Rate (complaints per week) to Management Attention (hours per week), polarity +.

> **Solution 5.2**
>
> (a) Patients Seen per Week = Nurses $\times$ Workweek $\times$ Productivity, with units people $\times$ hours/week $\times$ patients/(hour·person) = patients/week. The value is $25\times 36\times 0.75 = 675$ patients per week. (b) $25\times 40\times 0.75 = 750$. The change is $75/675 = 11.1$ percent, and the workweek rose $4/36 = 11.1$ percent. They agree because the rate is proportional to the workweek.

> **Solution 5.3**
>
> (a) One negative link (Ad Load to Appeal): B. (b) One negative link (Unsold Inventory to Price): B. (c) Two negative links (Price to Foreclosures, Unsold Inventory to Price): R. (d) Two negative links (Drinking to Job Performance, Job Performance to Stress): R. In words: stress drives drinking, which lowers performance, which raises stress, so the change returns in the same direction.

> **Solution 5.4**
>
> By Theorem 5.1 the sign of the returning change is the sign of $s_1 s_2\cdots s_n$. Reversing the sign of one link multiplies the product by $-1$, which flips the sign and therefore the loop type. Reversing two links multiplies by $(-1)^2 = +1$, which changes nothing. Example: sensitivities $2, -0.5, 3$ have product $-3$ (B). Reverse the first: $-2, -0.5, 3$ has product $+3$ (R). Reverse the first and third: $-2, -0.5, -3$ has product $-3$ (B), the type we started with.

> **Solution 5.5**
>
> Here $\lambda = 0.41$. The peak fraction is $F^\ast = \tfrac12(1 - 0.01/0.4) = 0.4875$. The peak time is $t^\ast = \ln(40)/0.41 = 3.6889/0.41 = 9.00$ months. The peak rate is $(0.01 + 0.4\times 0.4875)(1 - 0.4875)\times 500 = 0.205\times 0.5125\times 500 = 52.53$ adopters per month. Word of mouth first exceeds advertising when $qA/N > a$, so $A > aN/q = 0.01\times 500/0.4 = 12.5$ adopters, that is $F = 0.025$. Setting $F(t) = 0.025$ in the closed form and solving gives $t = 1.75$ months.

> **Solution 5.6**
>
> Differentiate $F' = (a + qF)(1 - F)$ by the product rule: $F'' = qF'(1 - F) - (a + qF)F' = F'\,[q(1 - F) - (a + qF)] = F'\,[q - a - 2qF]$. Since $F' \ge 0$, the sign of $F''$ is that of $q - a - 2qF$. If $q \le a$, this is at most $0$ for every $F \ge 0$, so the rate never increases: it is largest at $F = 0$ and decays. In loop terms, the reinforcing word-of-mouth loop is too weak ever to exceed the pull of advertising, which feeds adoptions in proportion to the remaining potential adopters, a balancing structure. The system behaves like a goal-seeking curve with no acceleration phase.

> **Solution 5.7**
>
> $\zeta = \tfrac12\sqrt{\tau/T}$ gives: $(3,1)$: $\tfrac12\sqrt{3} = 0.866$; $(3, 0.5)$: $\tfrac12\sqrt{6} = 1.225$; $(5, 1.25)$: $\tfrac12\sqrt{4} = 1$; $(1,4)$: $\tfrac12\sqrt{1/4} = 0.25$. Oscillation occurs for $\zeta < 1$, so $(3,1)$ and $(1,4)$ oscillate; $(5, 1.25)$ is critically damped and $(3, 0.5)$ is overdamped. For $(3,1)$: $\alpha = 1/(2T) = 0.5$, $\omega_0^2 = 1/3$, $\omega = \sqrt{1/3 - 0.25} = 0.2887$. Initial values: $y(0) = -100$, $y'(0) = G/\tau = 33.33$. With $y = e^{-\alpha t}(-100\cos\omega t + B\sin\omega t)$ we get $y'(0) = 100\alpha + B\omega$, so $B\omega = 33.33 - 50 = -16.67$ and $B = -57.74$. The first maximum of $x = 100 + y$ is $100.62$ near $t = 9.07$: an overshoot of only 0.62 percent, small because $\zeta$ is close to 1.

> **Solution 5.8**
>
> (a) Physical delay, on Housing Starts to Unsold Inventory (B2). (b) Information delay, on the information that Price sends to Expected Appreciation and to builders (R1 and B2). (c) Perception delay, on Price to Expected Appreciation (R1). (d) Physical (institutional) delay, on Foreclosures to Unsold Inventory (R4). (e) Physical delay of a workforce, on Demand to Housing Finance Industry (R3).

> **Solution 5.9**
>
> The half-way time is $t = \ln(N/A_0 - 1)/k = \ln(999)/0.6 = 6.9068/0.6 = 11.51$ years. At $t = 10$: $A = 5000/(1 + 999e^{-6}) = 5000/(1 + 999\times 0.0024788) = 5000/3.4764 = 1438.3$, which is 29 percent of capacity and still below the half-way level.

> **Solution 5.10**
>
> At equilibrium $kU(1 - U/C) - dU = 0$; for $U > 0$ divide by $U$ to get $k(1 - U/C) = d$, so $U^\ast = C(1 - d/k) = 2000(1 - 0.4/0.9) = 1111.1$. If $d \ge k$, then $dU/dt = U\big[k(1 - U/C) - d\big] \le U\,(k - d)\le 0$, because $1 - U/C \le 1$ for $U > 0$. For $d > k$ the bracket is strictly negative, so $U$ falls. For $d = k$ the bracket equals $-kU/C < 0$, so $U$ also falls. No positive equilibrium exists, which is why $C(1 - d/k)$ is valid only for $d < k$. Finally, $U$ stays positive (it cannot cross $0$, which is an equilibrium) and is decreasing, so it tends to a limit $L \ge 0$. The limit must be an equilibrium, and the only one is $0$, so $U \to 0$. (For $d = k$ the decay is slow: $dU/dt = -kU^2/C$ gives $U = C/(C/U_0 + kt)$, which falls like $1/t$ rather than exponentially.)

> **Solution 5.11**
>
> By B2 and B3, more ads and worse privacy reduce the Appeal of the site, and by the link Appeal to Join Rate they reduce joining. Falling content quality lowers Appeal too, because R3 runs in reverse. Doubling users in five years needs a high Join Rate, which contradicts a falling Appeal. The smallest consistent change is either to let the ads and privacy problems rise only after the growth has slowed (an argument for a delay in B2 and B3, such as the perception delay of Privacy Concern), or to keep the ads and privacy path and replace "users double" by "user growth stalls or reverses".

> **Solution 5.12**
>
> The loop is Price, Houses Listed (−), Unsold Inventory (+), Price (−). It has two negative links, so it is reinforcing. A price rise makes owners hold back, which tightens the inventory, which raises the price further. Two minus signs produced a reinforcing loop, which reading by feel gets wrong.

> **Solution 5.13**
>
> (a) The annual factor $g$ satisfies $g^8 = 1.8$, so $g = 1.8^{1/8} = 1.0762$ and the rate is 7.62 percent per year. (b) After the fall the index is $1.8\times 0.7 = 1.26$ times the starting level: 26 percent above it. To return to 1.00 the further fall is $1/1.26 - 1 = -0.2063$, that is 20.6 percent. A 30 percent fall is not enough to undo an 80 percent rise because the percentages apply to different bases.

> **Solution 5.14**
>
> Fixed loan: $150{,}000\times 0.005/(1 - 1.005^{-360}) = \$899.33$. Teaser: $270{,}000\times 0.035/12 = \$787.50$, which is below the original payment even though the price is 80 percent higher. Reset: $270{,}000\times 0.005/(1 - 1.005^{-300}) = \$1{,}739.61$. The ratio of the reset payment to the original is $1739.61/899.33 = 1.93$. A household that could afford the first payment faces nearly double the payment after the reset.

> **Solution 5.15**
>
> The loop has two negative links, so a change in Price returns as a change in the same direction. After an initial fall: lower Price, more Foreclosures, more Unsold Inventory, lower Price: the fall is amplified. After an initial rise: higher Price, fewer Foreclosures, smaller inventory, higher Price: the rise is amplified too, though weakly when foreclosures were already near zero. Reinforcing means amplifying whichever way the system is already moving; it does not mean rising.

> **Solution 5.16**
>
> A model answer. Documentation and down-payment requirements change the link Price to Credit Availability, so R2 is weakened; a delay that could make them late is the lag between a rule and the loans actually written, plus the perception delay before lenders change behaviour. Foreclosure mediation changes Price to Foreclosures, so R4 is weakened; mediation takes months to set up, during which more foreclosures occur. Other choices from the table are acceptable provided the link, the loop and a delay are named.

> **Solution 5.17**
>
> Since $u = dx/dt$, differentiating the first equation gives $d^2x/dt^2 = du/dt$, and the second equation gives $du/dt = \big((G - x)/\tau - dx/dt\big)/T$. So $\dfrac{d^2x}{dt^2} = \dfrac{(G - x)/\tau - dx/dt}{T}$. Rearranging, $\dfrac{d^2x}{dt^2} + \dfrac{1}{T}\dfrac{dx}{dt} + \dfrac{1}{\tau T}(x - G) = 0$, which is the equation obtained in Section 5.4 for the perception delay. The two models have identical characteristic equations, hence identical $\zeta = \tfrac12\sqrt{\tau/T}$ and the same oscillate-or-not verdict. The *size* of the overshoot also depends on the initial conditions. The perception model starts with $x'(0) = (G - P(0))/\tau$, which equals $G/\tau$ when $P(0) = 0$. In the action-delay model $x'(0) = u(0)$ is a separate choice: with $u(0) = G/\tau$ the two models give the same path, and with $u(0) = 0$ they do not (the second starts with no initial push, and its overshoot differs). A delay in perceiving the gap and a delay in acting on it give the same equation for $x$ alone, though they sit in different places in the diagram.

## 5.12 Summary

A causal loop diagram is a map of the feedback that you hypothesise produces a problem behaviour. To be useful it needs measurable variables with a clear direction, a sign on every link, loops that are classified by counting negative links and are numbered and named, and marks on the links where physical, information or perception delays matter. A loop with an even number of negative links is reinforcing; one with an odd number is balancing (Theorem 5.1). Reinforcing loops can produce growth or collapse, and balancing loops can produce goal-seeking or, with a delay, oscillation ($\zeta = \tfrac12\sqrt{\tau/T} < 1$).

- Name variables as quantities, not events; name the positive state; give units or a defined index.
- Count the negative links, but also read each link in words: counting is only as good as the signs.
- S-shaped growth is a shift of dominance from reinforcing to balancing loops; in the Bass model the adoption rate peaks at $F^\ast = (1 - a/q)/2$.
- A scenario is a hypothesis about which loops dominate; companion variables must obey the same links.
- A market has balancing loops (affordability and construction); a speculative bubble arises when reinforcing loops (expectations, credit, fees) overpower them, and the same loops run backwards in the bust, joined by the foreclosure and credit-crunch loops.
- Policy questions are questions about which link to cut or which balancing loop to add, and with what delay.

## Sources

- MIT OpenCourseWare, 15.871 Introduction to System Dynamics, Fall 2013 (https://ocw.mit.edu/courses/15-871-introduction-to-system-dynamics-fall-2013/): Assignment 2, "Problem Definition and Model Conceptualization" (conventions for causal diagrams, operational thinking and the Task Completion Rate example; Part A on Facebook; Part B on speculative bubbles and the sub-prime crisis).
- Recitation 5, "People Express Flight Simulation" (slides, "Remember: Defining causal loops": variable naming, loop naming, polarity), which cites chapter 5 of Sterman, Business Dynamics.
- Recitation 4, "Modeling Product Adoption and Diffusion" (slides): the product-adoption diagram with Word of Mouth and Market Saturation loops; and Assignment 4 for the statement about S-shaped growth.
- Supplementary and author-created: the Facebook loops, the three-futures model, the market diagram, the housing diagram, all numerical examples and the policy table are the author's own constructions, not course answers. The derivations of the Bass solution and of the damping condition are standard mathematics written out here. The pages of Business Dynamics cited by the assignment (p. 170 and p. 173) were not available to the author.
- Exercises 5 and 9 adapt the Bass structure of Recitation 4; Exercises 3(a) and 11 adapt Assignment 2, Part A; Exercises 13 and 14 adapt the narrative of Assignment 2, Part B, with invented numbers.
