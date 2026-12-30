## 3.1 An epidemic that never ends

Chapter 2 built a model of an infectious disease, and the model did something unrealistic. Starting from one infected person among 350, it infected everybody and then stopped only because there was nobody left to infect. After that the infected stock sat at 350 for ever. No real outbreak of SARS, influenza or measles looks like this. Real outbreaks rise, peak and fall, often long before the whole population has been infected, because people recover (or die) and stop transmitting.

This chapter does two things. First it reads the structure of Chapter 2's model again, now with two named feedback loops, and asks exactly what each loop does to the behavior. We use the model to answer the three questions of Assignment 1, part B2: what happens when nobody is infected at the start, what happens when contact frequency changes, and what happens when infectivity changes. Second it makes the one change that the assignment's part C1 asks for: people stop being infectious after some average time. That adds a third stock, a third flow and a third feedback loop, and it changes the shape of the whole epidemic from an S-curve into a hill.

The point is not epidemiology. It is a pattern: *the same two or three loops, with different parameters, explain a rumour, a new smartphone and a financial panic.* The assignment says so directly: the feedback structure of contagious disease "can also help to explain the growth of new products, the diffusion of innovations, the spread of financial panics, and other forms of social contagion" (Assignment 1). Section 3.9 returns to that.

Notation, kept from Chapter 2. $S$ is the stock Population Susceptible to SARS, $I$ the stock Population Infected with SARS, $N$ the constant Total Population (350). $c$ is Contact Frequency in people per person per day, $f$ is Infectivity (a probability, dimensionless), and the **transmission rate** is the product $\beta = cf$ per day. Time $t$ is in days. This chapter adds $R$, the stock of recovered people, and $D$, the average duration of infectivity in days.

## 3.2 The SI model: two loops, two tendencies

### Recap of the structure

The model of Chapter 2 has two stocks, $S$ and $I$, joined by one flow, the Infection Rate, which is

$$
\text{IR} = c\,f\,\frac{S\,I}{N} = \beta\,\frac{S\,I}{N}.
$$

Every susceptible person makes $c$ contacts per day, the fraction $I/N$ of the contacts is with an infected person, and the fraction $f$ of those contacts transmits the disease. Because the flow moves people from $S$ to $I$ and nothing leaves $I$, the sum $S + I$ never changes. The course calls this the **SI model** (susceptible, infectious): it is the right model for a chronic infection that the body cannot clear and for which there is no cure, so that people remain infectious indefinitely (Assignment 1, part C1). SARS is not such a disease, but it is the right place to start, because the SI model isolates the part of the structure that creates and then limits growth.

### Two loops

A **feedback loop** is a closed chain of causal links. Its polarity is the product of the signs of the links, which is the same as counting the negative links: an even count (zero included) gives a **reinforcing** loop, labelled R, and an odd count gives a **balancing** loop, labelled B (Chapter 2, Section 2.4). The model contains two loops that both pass through the Infection Rate.

- **Contagion (reinforcing).** Infection Rate → Infected (+) → Probability of Contact with Infected Person (+) → Contacts Between Infected and Uninfected People (+) → Infection Rate (+). Zero negative links. More infected people make a susceptible person more likely to meet one, which causes more infections, which makes more infected people.
- **Depletion (balancing).** Infection Rate → Susceptible (−) → Susceptible Contacts (+) → Contacts Between Infected and Uninfected People (+) → Infection Rate (+). One negative link. Each infection removes a person from the pool that can still be infected, which reduces the contacts that can transmit, which reduces the Infection Rate.

The word *balancing* needs care. A balancing loop does not mean "good" or "stable". It means that the loop pushes the variable back against the direction of its change. Depletion has an implicit goal of $S = 0$: it keeps pushing the infection rate down until there is no one left to infect.

### Naming and labelling the loops

The tutorial asks you to mark each loop with a loop identifier and a name, using the comment tool in VensimPLE: choose a clockwise or counterclockwise loop shape, type R or B, and add the name underneath. It includes one detail that is easy to get wrong, which we repeat in full: the arrow around each identifier flows in the same direction as the loop to which it refers. The reinforcing Contagion loop runs clockwise in the diagram, so its identifier is clockwise. The Depletion loop on the left runs counterclockwise, so its identifier is counterclockwise (Tutorial, Section II). The course's lecture material adds a convention for larger models: name each loop (1) by its type, R or B, (2) with a number, R1, R2, B1, B2, and (3) with a meaningful label, such as "Word of mouth" or "Inventory depletion" (People Express session). In this chapter the model has three loops, so we number them R1 (Contagion), B1 (Depletion) and, from Section 3.5, B2 (Recovery).

Labelling is not decoration. The recitation lists missing polarities and unlabelled loops among the mistakes students make most often (Recitation 2, "Common Mistakes"). A reader who sees R1 and B1 on a diagram immediately knows which loop tends to produce growth and which tends to stop it.

<!-- visual:f3-1 -->

Figure 3.1 shows the stock-and-flow diagram of the SI model with its loops labelled: the Contagion loop wraps clockwise around the infection flow and the infected stock, and the Depletion loop wraps counterclockwise around the infection flow and the susceptible stock. Notice that they share the Infection Rate and the contact variables. They differ in which stock they pass through.

> **Worked example 3.1: classifying a loop by counting signs**
>
> A student adds a link: Population Infected with SARS → Probability of Contact with Infected Person has sign +, as before. Now suppose the student, by mistake, labels the link Contacts Between Infected and Uninfected People → Infection Rate with a minus sign. Which loops change their classification?
>
> Both loops contain that link. Contagion had zero negative links, and now has one: it would be classified as balancing. Depletion had one negative link (Infection Rate → Susceptible), and now has two: it would be classified as reinforcing. So a single wrong sign exchanges the roles of both loops. The check that catches this is behavioral: more contacts do produce more infections, so the link cannot be negative.
>
> The lecture's advice is to find the nature of the loops "the right way (not the fast way)" because it "helps you debug the model (e.g. typos in the polarity of links)" (People Express session). This example is the sort of typo that advice is meant to catch.

## 3.3 Growth, saturation and the role of the seed

### The cause of exponential growth

Start with an environment where almost everyone is susceptible, $S \approx N$. Then the fraction $S/N$ is close to 1, and the equation for the infected stock becomes

$$
\frac{dI}{dt} = \beta\,\frac{S}{N}\,I \approx \beta\,I .
$$

The rate of change of $I$ is proportional to $I$ itself. This is the algebra of a reinforcing loop, and it has an explicit solution. Check by substitution: if $I(t) = I_0 e^{\beta t}$ then $dI/dt = \beta I_0 e^{\beta t} = \beta I$. ✓ Here $I_0$ is the initial infected population. The infected population multiplies by the same factor in every equal interval of time, which is what **exponential growth** means. The time it takes to double is the $T_2$ with $e^{\beta T_2} = 2$, so

$$
T_2 = \frac{\ln 2}{\beta}.
$$

For $\beta = cf = 1.5 \times 0.1 = 0.15$ per day, $T_2 = 0.693147/0.15 = 4.62$ days.

> **Worked example 3.2: early growth of the SI model**
>
> With $N = 350$, $I_0 = 1$, $\beta = 0.15$, the SI model has the exact solution (Chapter 2, Section 2.9) $I(t) = N\big/\big(1 + \tfrac{N - I_0}{I_0}e^{-\beta t}\big)$. At $t = 10$: $e^{-1.5} = 0.22313$, so $I(10) = 350/(1 + 349 \times 0.22313) = 350/78.87 = 4.44$ people. The pure exponential $e^{1.5} = 4.48$ gives $4.48$ people. At $t = 20$ the exact value is $350/(1 + 349 \times 0.049787) = 19.05$ people, against $e^{3} = 20.09$ from the exponential. The exponential overestimates by about 1 percent at $t = 10$ and by about 5 percent at $t = 20$, when the infected are already 5 percent of the population: it is a good approximation only while $S/N$ is close to 1.

### Saturation: the other loop takes over

The exact solution shows what the approximation missed. When $I$ has grown, $S = N - I$ is smaller, the factor $S/N$ in $dI/dt = \beta (S/N) I$ falls below 1, and growth slows. In loop language: the Contagion loop (R1) multiplies infection, and the Depletion loop (B1) divides it by shrinking the susceptible pool. At the beginning R1 dominates, which gives exponential growth. Later B1 dominates. The point of the changeover is the instant when the *rate* of infection stops rising: $\text{IR} = \beta I (N - I)/N$ is the product of a rising factor and a falling one, and it peaks when $I = N/2$, with value $\beta N/4$ (Chapter 2). A shift in loop dominance from a reinforcing to a balancing loop gives S-shaped growth. The course makes the same general statement about product adoption: S-shaped growth comes from reinforcing feedback that generates growth, followed by a shift in loop dominance to balancing feedback as the population nears its carrying capacity (Assignment 4).

> **Key idea: loop dominance**
>
> No loop is "on" or "off". Both loops are always part of the equation. A loop dominates when its effect on the behavior is larger than that of the others. Dominance shifts as the stocks change. Reading behavior from structure means asking, at each phase of the run, *which loop is stronger now*.

### Zero infected, one infected

Assignment 1, question B2(a) asks what happens if the stock of infected people starts at zero, and how the dynamics change if one or more people are infected at the start. The structure gives the answer without a simulation. With $I_0 = 0$, the probability of contact with an infected person is $I/N = 0$, so the contacts between infected and uninfected people are zero and the Infection Rate is zero. A flow of zero leaves both stocks unchanged, and so the infection rate remains zero at every later time: $S = N$ and $I = 0$ for ever. The reinforcing loop multiplies what is there, and zero times any number is zero. The model has an **equilibrium**: a state where nothing changes. It is an unusual one because the equilibrium is *unstable*: any positive $I_0$, however small, starts the loop.

With one case, the epidemic starts, and with the exact solution we can measure what the seed controls. The half-way time (when $I = N/2$) is

$$
t^\ast = \frac{1}{\beta}\ln\frac{N - I_0}{I_0}.
$$

For $\beta = 0.15$ and $N = 350$: $I_0 = 1$ gives $t^\ast = \ln(349)/0.15 = 39.03$ days. A hundred times smaller seed, $I_0 = 0.01$ (a model is allowed fractions of a person, which is a modelling approximation that Section 3.9 discusses) gives $\ln(34999)/0.15 = 69.75$ days. Seeding changes *when* the epidemic happens, by a number of days equal to $\ln(\text{ratio of seeds})/\beta$, but not how it ends: in the SI model every positive seed gives the same final infected population, namely everybody.

Two practical points from the recitation. When you raise the initial infected stock while keeping the initial susceptible stock at 350, the model contains $350 + I_0$ people and the final infected population is $350 + I_0$, not 350. The recitation's cure is an auxiliary variable `init infected` used as the initial value of the infected stock, with the susceptible stock initialized to $350 - \text{init infected}$ (Recitation 2). We use this corrected initialization in the rest of the chapter: $S_0 = N - I_0$, so $S(0) + I(0) = N$.

## 3.4 Contact frequency and infectivity

### What the course asks

Question B2(b) asks how the dynamics change as contact frequency increases, and whether changing it influences the *total* number of people who get SARS. Question B2(c) asks how the dynamics change as infectivity varies. Both are answered by looking at where the parameters sit in the equations.

### Both parameters enter only as a product

In the Infection Rate $\text{IR} = c\,f\,S I/N$, the contact frequency $c$ and the infectivity $f$ appear only as the product $\beta = cf$. So do they in the SI differential equation $dI/dt = \beta I (1 - I/N)$. Hence the SI model has these properties, all of which follow from the single-parameter family of solutions in Section 3.3:

1. Doubling $c$ and halving $f$ gives *exactly* the same epidemic.
2. Raising $\beta$ makes the epidemic faster: the early doubling time is $\ln 2/\beta$ and the half-way time is $t^\ast = \ln\big((N - I_0)/I_0\big)/\beta$, both inversely proportional to $\beta$.
3. The final size does not depend on $\beta$ at all, because the final state is $S = 0$ for every $\beta > 0$.

> **Worked example 3.3: halving contact frequency in the SI model**
>
> With $c = 1.5$, $f = 0.1$, $\beta = 0.15$, the half-way time is $t^\ast = 39.03$ days. Halve the contact frequency to $c = 0.75$, so $\beta = 0.075$ and $t^\ast = \ln(349)/0.075 = 78.07$ days. The timing doubles, because time scales as $1/\beta$. Now compare with halving the infectivity instead, $f = 0.05$ and $c = 1.5$: again $\beta = 0.075$ and again $t^\ast = 78.07$ days. The two interventions are indistinguishable to the model. What the model says about the total: both produce $I(\infty) = 350$, so cutting contacts only postpones the epidemic. This is the answer that part B2(b) wants, explained from structure: the Depletion loop (B1) only stops when $S$ is zero, and no change in $c$ or $f$ moves that stopping point.

That conclusion is striking and also suspicious. If halving contacts can never reduce the number of cases, no public-health measure would ever be worthwhile, and that is not what experience suggests. Such a conclusion is a sign that the *structure* is missing something. The SI model has no mechanism that stops the epidemic before everybody is infected, because infected people stay infectious forever. The missing structure is recovery.
## 3.5 Adding recovery: the SIR model

### The real problem and the change

For most infectious diseases, including SARS, smallpox, chickenpox, measles and influenza, patients either recover or die (Assignment 1, part C1). Infected people do not stay infectious for ever. The revised model is called the **SIR model**, where R denotes removal or recovery. It needs three changes to the diagram, and the assignment lists them.

1. A new stock, Population Recovered from SARS ($R$), to the right of the infected stock, with initial value zero.
2. A new flow, the Recovery Rate, from $I$ to $R$.
3. A new auxiliary variable, the Average Duration of Infectivity ($D$): how long people remain infectious, on average.

For simplicity the course does not distinguish death from recovery, so the recovery flow contains those who recover and those who die. What matters for transmission is that these people stop infecting others.

### The recovery formula

The Recovery Rate is the number of people who stop being infectious per day. It must depend on how many are infectious now and on how long, on average, they stay infectious. The simplest and most widely used formulation, the one the assignment prescribes, is

$$
\text{Recovery Rate} = \frac{\text{Population Infected with SARS}}{\text{Average Duration of Infectivity}}, \qquad \text{RR} = \frac{I}{D}.
$$

The units fit: people divided by days is people per day, the unit of a flow. Intuition: if people stay infectious for 14 days on average, then about one-fourteenth of the infectious people recover each day. An analogy is a bath with the plug out: the outflow is proportional to the water level. The analogy breaks in one respect. Water that has been in the bath for a long time leaves at the same rate as water that arrived a second ago, which would be a strange model of an individual patient, who is not equally likely to recover on day 1 and on day 40. Section 3.9 returns to the consequence.

The stock equations become

$$
\begin{aligned}
\frac{dS}{dt} &= -\text{IR},\\
\frac{dI}{dt} &= \text{IR} - \text{RR},\\
\frac{dR}{dt} &= \text{RR},
\end{aligned}
\qquad \text{IR} = \beta\,\frac{S I}{N},\quad \text{RR} = \frac{I}{D}.
$$

In Vensim notation this is the assignment's equation, "Population Infected with SARS = INTEG(Infection Rate − Recovery Rate)": the infectious population increases as people become infectious and decreases as people recover. The assignment adds a warning that matters for Chapter 2's reporting variables: *the infectious population is no longer equal to the cumulative number of cases.* The cumulative number of people ever infected is $I + R = N - S$. Chapter 2 introduced the separate stock Cumulative Reported Cases for exactly this reason.

Each stock changes only by flows between the stocks, so the three always add up to the same total:

$$
\frac{d(S + I + R)}{dt} = -\text{IR} + (\text{IR} - \text{RR}) + \text{RR} = 0 \quad\Longrightarrow\quad S + I + R = N .
$$

This conservation law gives a check for every simulation, and it is the reason that the initial conditions are $S(0) = N - I_0$, $I(0) = I_0$, $R(0) = 0$. (We write $S_0$ for $S(0)$. The symbol $\mathcal R_0$, in calligraphic type, introduced in Section 3.6, is a different quantity and has nothing to do with the initial recovered stock, which is always written $R(0)$.)

### Why dividing by an average duration is a legitimate idea

Why is "average duration" a good name for $D$? Suppose nobody new is infected and take a group of $I_0$ infectious people. Then $dI/dt = -I/D$, whose solution is $I(t) = I_0 e^{-t/D}$ (check by substitution: $dI/dt = -(1/D) I_0 e^{-t/D}$). The fraction still infectious at time $t$ is $e^{-t/D}$, so the fraction that recovers during a short interval $dt$ at time $t$ is $\tfrac{1}{D}e^{-t/D}\,dt$. The average time spent in the infectious state is therefore

$$
\int_0^\infty t\,\frac{1}{D}e^{-t/D}\,dt \;=\; \Big[-t\,e^{-t/D}\Big]_0^\infty + \int_0^\infty e^{-t/D}\,dt \;=\; 0 + D \;=\; D .
$$

(The first step is integration by parts with $u = t$, $dv = \tfrac1D e^{-t/D}dt$.) So $D$ really is the average duration. For $D = 14$ days, a fraction $e^{-1} = 0.368$ of those infected are still infectious after 14 days and $e^{-2} = 0.135$ after 28 days. The distribution is wide, with some people recovering within days and some still infectious after months. The course's range for the infectious stage of SARS is 1 to 3 weeks, that is 7 to 21 days, and it asks you to choose a base case value from your judgment. This book uses $D = 14$ days, the middle of the range: a teaching value, not an estimate.

### The third loop

What kind of feedback loop has been added? Follow the chain: Population Infected → Recovery Rate (+) → Population Infected (−). The Recovery Rate grows with the infected population (more infected people, more recoveries per day), and the recoveries drain the infected stock. One negative link, so the loop is **balancing**. It also has the structure of a goal-seeking loop whose goal is $I = 0$: the more infectious people there are, the faster they are removed. We name it B2, Recovery. The link from Average Duration to Recovery Rate is negative (a longer duration lowers the rate), but Average Duration is exogenous: no arrow enters it, so it belongs to no loop.

<!-- visual:f3-2 -->

Figure 3.2 is the complete SIR diagram. The new pieces are the Recovered stock on the right, the Recovery Rate flow, the Average Duration of Infectivity, and the loop B2 around the infected stock and the recovery flow. Look at where each loop passes. R1 (Contagion) amplifies the infected stock. B1 (Depletion) throttles infection by using up susceptibles. B2 (Recovery) drains the infected stock directly. Notice that B1 acts on the *inflow* to $I$ and B2 on the *outflow*, and that B2 does not need the susceptible stock to be exhausted.

> **Worked example 3.4: one pass through the SIR equations**
>
> Take $N = 350$, $c = 1.5$, $f = 0.1$, $D = 14$, and the initial state $S = 349$, $I = 1$, $R = 0$.
>
> Infection Rate: $\text{IR} = 0.15 \times 349 \times 1/350 = 0.149571$ people/day. Recovery Rate: $\text{RR} = 1/14 = 0.071429$ people/day. Net change of the infected stock: $0.149571 - 0.071429 = 0.078143$ people/day.
>
> One Euler step of $\Delta t = 0.25$ day: $S = 349 - 0.149571 \times 0.25 = 348.962607$; $I = 1 + 0.078143 \times 0.25 = 1.019536$; $R = 0 + 0.071429 \times 0.25 = 0.017857$.
>
> Check: $348.962607 + 1.019536 + 0.017857 = 350.000000$. The conservation law holds exactly in the simulation, because each flow is subtracted from one stock and added to another with the same number.
>
> Compare with the SI model, which would give $I = 1.037393$ after the same step. The infected stock grows only about half as fast: recovery already removes nearly half of the new infections per day, because with one infectious person the infection flow ($0.15$) is only a little more than twice the recovery flow ($0.07$).

## 3.6 Why the epidemic rises and falls

### The key equation

Substitute $\text{IR}$ and $\text{RR}$ in $dI/dt$ and factor out $I$:

$$
\frac{dI}{dt} = \beta\,\frac{S}{N}\,I - \frac{I}{D} = I\left(\beta\,\frac{S}{N} - \frac{1}{D}\right).
$$

The sign of the bracket decides whether the infected stock grows or shrinks, and it depends on $S$ alone. Write the bracket as $\dfrac{1}{D}\Big(\beta D\,\dfrac{S}{N} - 1\Big)$ and define

$$
\mathcal{R}_0 = \beta D = c\,f\,D .
$$

Beyond the course: the assignment does not name $\mathcal R_0$, but it is the standard epidemiological name (the *basic reproduction number*) for a quantity that you can read from the model: one infectious person makes $c f$ infections per day for $D$ days when everyone is susceptible. (Epidemiologists define it more carefully for real populations; here it is simply the product $cfD$, which is dimensionless: per day times days.) Then

$$
\frac{dI}{dt} > 0 \iff \frac{S}{N} > \frac{1}{\mathcal R_0}, \qquad \frac{dI}{dt} < 0 \iff \frac{S}{N} < \frac{1}{\mathcal R_0}.
$$

Two consequences follow at once.

- **Threshold.** If $\mathcal R_0 \le 1$, then $\beta S/N \le \beta \le 1/D$ for every $S \le N$, so $dI/dt \le 0$ from the start (strictly negative whenever $S < N$, which holds as soon as the seed $I_0 > 0$ is taken out of the susceptible stock). A seed of infection dies out and no epidemic occurs. In loop language: the Recovery loop B2 is at least as strong as the Contagion loop R1 from the very beginning. With the parameters of this chapter, $\beta = 0.15$, this needs $D \le 1/\beta = 6.67$ days.
- **Rise and fall.** If $\mathcal R_0 > 1$ and the seed is small enough that $S_0 > N/\mathcal R_0$, the infected stock rises while $S > N/\mathcal R_0$, peaks at the moment that $S$ falls to $N/\mathcal R_0$, and falls afterwards. $S$ only decreases, so once it falls below the threshold value, $I$ never rises again. This is the hill. Why does $S$ reach the threshold? While $S > N/\mathcal R_0$ the infected stock is increasing, so $I \ge I_0 > 0$, and $dS/dt = -\beta S I/N \le -\beta I_0/\mathcal R_0$ is a fixed negative number. Then $S$ falls at least linearly and cannot stay above $N/\mathcal R_0$ for ever.

For $\mathcal R_0 = 2.1$ (our base case: $0.15 \times 14$), the infected stock peaks when $S = 350/2.1 = 166.67$, that is when 47.6 percent of the population is still susceptible.

### Early growth, with recovery

When $S \approx N$, the key equation reads $dI/dt \approx (\beta - 1/D) I$ and the initial growth is exponential with the *net* rate

$$
\lambda = \beta - \frac{1}{D}.
$$

For the base case, $\lambda = 0.15 - 0.0714 = 0.0786$ per day and the doubling time is $\ln 2/\lambda = 8.82$ days, about twice the SI doubling time of 4.62 days. Recovery is a balancing loop that slows even the early phase. When $\lambda < 0$ the early phase is an exponential decay.

### The path of the epidemic

The table below is the Euler run with $\Delta t = 0.25$ day, $N = 350$, $I_0 = 1$, $c = 1.5$, $f = 0.1$ and $D = 14$ (the base case). Flows are in people per day.

| Day | $S$ | $I$ | $R$ | Infection Rate | Recovery Rate |
|---|---|---|---|---|---|
| 0 | 349.000 | 1.000 | 0.000 | 0.150 | 0.071 |
| 20 | 342.047 | 4.600 | 3.354 | 0.674 | 0.329 |
| 40 | 313.599 | 18.584 | 17.817 | 2.498 | 1.327 |
| 60 | 236.529 | 48.736 | 64.735 | 4.940 | 3.481 |
| 80 | 144.518 | 58.889 | 146.593 | 3.647 | 4.206 |
| 100 | 94.308 | 38.152 | 217.540 | 1.542 | 2.725 |
| 150 | 64.815 | 5.217 | 279.968 | 0.145 | 0.373 |
| 200 | 61.956 | 0.557 | 287.487 | 0.015 | 0.040 |

<!-- visual:f3-3 -->

Figure 3.3 compares this run with the SI run. Look at three things. First, SI (dashed) climbs to 350 and stays there, while SIR rises to a peak and returns almost to zero. Second, the two curves are close early on and separate once recovery matters. Third, the SIR curve has its maximum between day 60 and day 80, exactly where the table shows the Infection Rate (4.94 per day at day 60, 3.65 at day 80) crossing the Recovery Rate (3.48 and 4.21). The infected stock peaks when the two flows are equal: that is just the statement $dI/dt = 0$.

> **Key idea: peak, loops and flows**
>
> The infected stock rises while the infection inflow exceeds the recovery outflow, and falls when the outflow is larger. In loop terms, the reinforcing Contagion loop dominates the early epidemic. Later the balancing loops dominate, first through Depletion (the inflow shrinks as $S$ falls) and Recovery (the outflow grows with $I$). The shift of dominance, not any outside event, produces the peak.

### Where the hill peaks and how high

Can we compute the peak without simulating? Yes, from a trick that removes time. Divide $dI/dt$ by $dS/dt$ (allowed where $S I \ne 0$):

$$
\frac{dI}{dS} = \frac{\beta S I/N - I/D}{-\beta S I/N} = -1 + \frac{N}{\mathcal R_0\,S}.
$$

(Divide numerator and denominator by $I$ and multiply through by $D/D$: $\dfrac{I/D}{\beta S I/N} = \dfrac{N}{\beta D\,S}$.) Integrate with respect to $S$ from the initial state $(S_0, I_0)$:

$$
I = I_0 + S_0 - S + \frac{N}{\mathcal R_0}\ln\frac{S}{S_0}.
$$

This is the curve that the state $(S, I)$ follows, for any speed of the epidemic. At the peak $S = N/\mathcal R_0$, so

$$
I_{\max} = I_0 + S_0 - \frac{N}{\mathcal R_0} + \frac{N}{\mathcal R_0}\ln\frac{N}{\mathcal R_0\,S_0}.
$$

> **Worked example 3.5: the height of the peak**
>
> Base case: $N = 350$, $I_0 = 1$, $S_0 = 349$, $\mathcal R_0 = 2.1$. Then $N/\mathcal R_0 = 166.667$ and $I_0 + S_0 = 350$.
>
> $\ln\dfrac{166.667}{349} = \ln 0.477556 = -0.73907$, so $I_{\max} = 350 - 166.667 + 166.667 \times (-0.73907) = 183.333 - 123.18 = 60.15$ people.
>
> The Euler run of the table reaches 60.43 at day 74.5. The difference of 0.5 percent is Euler integration error, as in Chapter 2. A high-accuracy numerical solution (Runge–Kutta with relative tolerance $10^{-11}$) gives 60.154 at day 74.12, in agreement with the formula. So at its worst the epidemic has 60 of the 350 people infectious at the same time, 17 percent of the population.

<!-- visual:f3-4 -->

Figure 3.4 draws the curve $I(S)$ for three durations. The state starts at the right-hand end, with $S$ near 350 and $I$ near 0, and moves left (susceptibles only decrease). The peak is at the vertical line $S = N/\mathcal R_0$. Notice that the curve comes back down to $I = 0$ at a positive value of $S$: the epidemic ends with people left over.

### How the epidemic ends: the final size

The epidemic ends when $I = 0$, at a value $S_\infty$ that is *not* zero. To find it, divide the equations in a different way. Using $dR/dt = I/D$ and $dS/dt = -\beta S I/N$:

$$
\frac{dS}{dR} = -\frac{\beta S I/N}{I/D} = -\mathcal R_0\,\frac{S}{N}.
$$

This is separable, and the solution is $S = S_0\,e^{-\mathcal R_0 R/N}$. At the end of the epidemic $I = 0$, so $R_\infty = N - S_\infty$. Putting $x = S_\infty/N$ and $s_0 = S_0/N$ gives the **final-size equation**

$$
x = s_0\,e^{-\mathcal R_0 (1 - x)} .
$$

It cannot be solved by algebra, but it has exactly one root in $(0, s_0)$. Let $g(x) = x - s_0 e^{-\mathcal R_0(1-x)}$. Then $g(0) = -s_0 e^{-\mathcal R_0} < 0$ and $g(s_0) = s_0\big(1 - e^{-\mathcal R_0(1-s_0)}\big) > 0$ because $s_0 < 1$, so a root exists; and $g'' < 0$ (the function is concave), so it crosses zero only once on that interval. The repeated substitution $x \leftarrow s_0 e^{-\mathcal R_0(1-x)}$ converges to this root from any start in $[0, s_0]$, because the right-hand side is an increasing function of $x$: an iterate below the root moves up but never passes it, and an iterate above the root moves down but never passes it. (The root exists whether or not an epidemic takes off; the condition $\mathcal R_0 s_0 > 1$ decides whether the epidemic is large. When $\mathcal R_0 s_0$ is only just above 1 the root is close to $1/\mathcal R_0$, the slope of the iteration there is close to 1, and convergence is slow.) The claim that $I \to 0$ at the end holds because $S$ only decreases and $R$ only increases, both are bounded, so both settle, and a settled $R$ requires $I = N - S - R$ to tend to 0.

> **Worked example 3.6: how many escape the epidemic?**
>
> Base case: $\mathcal R_0 = 2.1$, $s_0 = 349/350 = 0.997143$. Start the iteration at $x = 0.5$:
>
> $x_1 = 0.997143\,e^{-2.1 \times 0.5} = 0.997143 \times 0.349938 = 0.34894$;
>
> $x_2 = 0.997143\,e^{-2.1 \times 0.65106} = 0.997143 \times 0.254813 = 0.25408$;
>
> $x_3 = 0.997143\,e^{-2.1\times 0.74592} = 0.20819$, and continuing, $x_4 = 0.18907$, $x_5 = 0.18162$, $x_{10} = 0.17716$, $x_{20} = 0.177125$, and the limit is $x = 0.177125$.
>
> So $S_\infty = 0.177125 \times 350 = 61.99$ people never catch the disease, and $R_\infty = 288.0$ do. The Euler run of the table gives $S = 61.96$ at day 200, close to this (the last few infected are still recovering). The **attack rate**, the fraction ever infected, is $1 - x = 82.3$ percent.

The result is the opposite of the SI model's conclusion. In the SI model the end state is "everybody", for any $\beta$. With recovery, the epidemic runs out of *infectious people* before it runs out of *susceptible* people. The final size depends on the parameters through $\mathcal R_0 = cfD$, so, unlike in the SI model, contact frequency now matters for the total number of cases. Section 3.8 shows how strongly.

<!-- visual:i3-1 -->

The interactive solves the final-size equation by repeated substitution for the $\mathcal R_0$ you choose. Watch how the iterations settle, and how slowly they settle when $\mathcal R_0 s_0$ is just above 1, which is the signature of a barely supercritical epidemic.

## 3.7 Duration of infectivity

### What the course asks

Question C2 asks how the dynamics change as the duration of infectivity is increased or decreased, what is different now, and to explain it with reference to the structure of the model. The previous section has the tools to answer it analytically. The duration enters only through $\mathcal R_0 = \beta D$ (and through the size of the recovery flow). Here is the exact ODE solution for three durations, with all else at the base case ($\beta = 0.15$, $N = 350$, $I_0 = 1$):

| $D$ (days) | $\mathcal R_0$ | Peak infected | Day of the peak | People never infected | Attack rate |
|---|---|---|---|---|---|
| 7 | 1.05 | 1.36 | 87.2 | 304.2 | 13.1 percent |
| 14 | 2.10 | 60.15 | 74.1 | 62.0 | 82.3 percent |
| 21 | 3.15 | 111.72 | 65.4 | 17.5 | 95.0 percent |

<!-- visual:f3-5 -->

Read the table with Figure 3.5. A longer duration does four things. The peak is higher, because each person infects others for longer. The peak comes earlier, because the net early growth rate $\lambda = \beta - 1/D$ is larger (0.0071 per day at $D = 7$, 0.0786 at $D = 14$, 0.1024 at $D = 21$). The total number infected is larger. And in the limit $D \to \infty$, $1/D \to 0$ and the recovery flow disappears: the SIR model becomes the SI model, with its S-curve. In this sense the SI model is the special case of the SIR model with infinite duration, which explains why the two curves of Figure 3.3 are close at first.

<!-- visual:i3-2 -->

The simulator runs the SIR model for the parameters you choose, with the duration slider all the way to "infinite" giving the SI model. Try three things. Drag $D$ down until $\mathcal R_0$ crosses 1 and watch the hill vanish. Set $I_0 = 0$ and see that nothing happens. Then halve $c$ at $D = 14$ and compare the attack rate readout with the table.

> **Worked example 3.7: the sensitivity is sharp near the threshold**
>
> Going from $D = 14$ to $D = 7$ is halving the duration, for instance by isolating patients after one week. $\mathcal R_0$ falls from 2.10 to 1.05, hardly above the threshold 1. The attack rate falls from 82.3 percent to 13.1 percent: a change by a factor of 6. The peak falls from 60 to 1.4, a factor of 44. Cut the duration slightly more, to $D < 6.67$ days, and $\mathcal R_0 < 1$: the number of infectious people declines from day 0, and the outbreak ends without a visible epidemic.
>
> The calculation uses only $\mathcal R_0 = 0.15 \times 7 = 1.05$, $N/\mathcal R_0 = 333.33$, $I_{\max} = 350 - 333.33 + 333.33\ln(333.33/349) = 16.67 - 15.31 = 1.36$. Compare this with the SI model: no intervention on $c$, $f$, or duration can reduce its final size. A model that cannot show the benefit of an intervention, however large, cannot be used to evaluate it. That is the practical meaning of the structural change.

## 3.8 Contact frequency and infectivity once more

The bonus question of the assignment returns to contact frequency and infectivity now that recovery exists: how do timing and severity change, and how do the dynamics differ from those of the SI model? Because $c$ and $f$ appear only in $\beta = cf$, the answer is a table in $c$ (infectivity behaves identically: $f = 0.05$ equals $c = 0.75$ at $D = 14$). Base values $D = 14$, $f = 0.1$, exact ODE solution:

| $c$ (per day) | $\beta$ | $\mathcal R_0$ | Peak infected | Day of the peak | Attack rate |
|---|---|---|---|---|---|
| 0.75 | 0.075 | 1.05 | 1.36 | 174.4 | 13.1 percent |
| 1.0 | 0.100 | 1.40 | 16.60 | 147.8 | 51.5 percent |
| 1.5 | 0.150 | 2.10 | 60.15 | 74.1 | 82.3 percent |
| 3.0 | 0.300 | 4.20 | 147.31 | 31.3 | 98.4 percent |

Two different effects appear.

- **Severity** (peak height and attack rate) depends only on $\mathcal R_0$, $N$ and the seed, because the curve $I(S)$ and the final-size equation contain only those quantities. Time does not appear in them.
- **Timing** depends on the speed, which is set by $\beta$: the table shows the peak coming 5.6 times earlier when $c$ is multiplied by 4. With the same $\mathcal R_0 = 1.05$, the run with $c = 0.75$, $D = 14$ and the run with $c = 1.5$, $D = 7$ have the same peak height of 1.36 people and the same attack rate of 13.1 percent. But the peak of the first arrives on day 174.4 and that of the second on day 87.2: the second epidemic runs twice as fast.

So now contact frequency does influence the total number of cases, in contrast to the SI model, and it does so through $\mathcal R_0$. The contrast between the two models is the answer to the bonus question: in the SI model contact frequency and infectivity change only the *timing*; in the SIR model they change timing, peak height and total size. Reducing contacts by half, from 1.5 to 0.75, cuts the attack rate from 82 to 13 percent in the model.

> **Warning: the model's answers are only as good as its structure**
>
> These percentages come from a model whose $D$ is a guess within the range 7 to 21 days. If you fix the model's structure and change the guess for $D$ from 14 to 21, the effect of halving $c$ is entirely different ($\mathcal R_0$ falls from 3.15 to 1.58, and the attack rate from 95.0 to 63.1 percent, instead of the fall from 82.3 to 13.1 percent that the same halving gives at $D = 14$). Always test the sensitivity of a conclusion to the parameters that you cannot measure, and report the conclusion as a *range*.
## 3.9 What the model leaves out, and where else the structure appears

### Critique: the assumptions of the SIR model

Question B3 of the assignment asks you to list the assumptions of the simple SI model that you find unrealistic, and part C then relaxes one of them. After Section 3.5 the list is shorter but still long. Each item below is paired with the structural change that would address it. This is the useful way to criticize a model: not "it is too simple", but "it would need *this stock* or *this loop*".

- **Everyone is susceptible at the start.** There is no vaccine or prior immunity. A stock of immune people, or a smaller $S_0$, would capture it.
- **Contacts are well mixed and the contact frequency is constant.** Real people cluster in households and hospitals, and they change their behavior when many are ill. A *behavioral* balancing loop, where a higher $I$ lowers $c$, would capture the second point. It is a plausible fourth loop and a reason why real epidemics can end earlier than the model.
- **The recovery flow is $I/D$.** This is a *first-order* formulation: a newly infected person is as likely to recover on the first day as the thousandth. Section 3.5 showed that the duration then has an exponential spread around its mean. A real infectious stage is more concentrated, around one to three weeks for SARS. Chaining several stocks in series would give a narrower distribution.
- **Infection makes you infectious at once.** There is no latent period between being infected and infecting others. An "exposed" stock between $S$ and $I$ would capture it, giving what epidemiologists call the SEIR model.
- **Immunity is permanent.** Recovered people never return to $S$. A flow from $R$ back to $S$ gives an endemic equilibrium (Exercise 16).
- **Recovery and death are lumped.** The assignment does this on purpose, for simplicity.
- **Cases are reported immediately and perfectly, and the population is constant.** Reporting delays, diagnostic errors, births, deaths and travel are all outside the boundary (Tutorial, Section III).

The tutorial notes that the data file SARSDATA.vdf holds the Taiwanese epidemic and that the cumulative number of cases eventually rose to about 350. This chapter does not fit the model to those data and its parameter values $c = 1.5$, $f = 0.1$, $D = 14$ are teaching values, so none of the numbers above is a claim about SARS in Taiwan.

> **Warning: a good fit is not a validation**
>
> The model has few parameters. Many combinations of $\beta$ and $D$ draw similar hills. Fitting such a model to a single curve does not tell you that its structure is right, and policy conclusions drawn from the fitted values (for instance "contacts must fall by half") inherit the uncertainty of the parameters that cannot be measured, such as $D$ in the base case. Report a range, as Section 3.8 did.

### The same loops in product adoption, rumours and panics

The assignment introduction states the main reason to study this structure: it explains not only disease but "the growth of new products, the diffusion of innovations, the spread of financial panics, and other forms of social contagion important in business settings" (Assignment 1). Translate the vocabulary one-for-one:

| Epidemic | Product adoption | Rumour or panic |
|---|---|---|
| Susceptible | Potential adopters | People who have not heard it |
| Infectious | Adopters, who talk about the product | People spreading it |
| Contact frequency $c$ | Social contacts per person per day | Conversations per day |
| Infectivity $f$ | Fraction of contacts that lead to adoption | Probability a listener believes and passes it on |
| Contagion loop R1 | Word of mouth | Spreading by retelling |
| Depletion loop B1 | Market saturation | Fewer people left who have not heard |
| Recovery loop B2 | (absent in the basic model) | Losing interest, forgetting, disproof |

The course's product-diffusion model (the Bass model) is drawn with a reinforcing word-of-mouth loop and a balancing market-saturation loop, and with the adoption fraction $i$ and the contact rate $c$ playing the roles of infectivity and contact frequency. The assignment notes, as we found for SI, that adoption from word of mouth "depends on the product" of those two parameters, so only the product matters (Assignment 4). The model also has a second inflow, adoption from advertising, which does not depend on existing adopters. In our language, that is a seed that is *replenished all the time*. Beyond the course: this is why a product with advertising never sits at the zero-infected equilibrium of Section 3.3, while a rumour with no source does.

The basic Bass structure has no recovery. Adopters do not stop being adopters, so its curve is an S-curve like the SI model's. A rumour or a panic, however, usually ends because people stop spreading it, which is recovery, and the structure of the SIR hill is the right one. This is the point of the title of the chapter: *adding a balancing loop that drains the stock of spreaders is what changes the pattern from "growth to a ceiling" into "rise and fall"*. The logic is not epidemiological. It is structural.

## 3.10 Exercises

1. **(Concept)** In the SIR diagram of Figure 3.2 list every causal link with its polarity, find all feedback loops and classify each as R or B by counting negative links. Which variable lies in no loop, and why? Give each loop an identifier, a name, and say whether its identifier should be drawn clockwise or counterclockwise.
2. **(Computation)** Take the base case with $D = 10$ instead of 14: $N = 350$, $c = 1.5$, $f = 0.1$, $S = 349$, $I = 1$, $R = 0$. Compute the Infection Rate, the Recovery Rate and $dI/dt$, then one Euler step with $\Delta t = 0.25$ day for all three stocks. Check that the total is 350.
3. **(Computation)** A disease has $c = 2$, $f = 0.05$ and $D = 8$ days. Compute $\beta$, $\mathcal R_0$ and the early net growth rate $\lambda$. Does an epidemic occur? What is the time for the number of infected people to halve, and about how many of one initial infected person are left after 60 days? What is the smallest $D$ for which an epidemic can start?
4. **(Computation)** In the SI model with $N = 350$, $I_0 = 1$, $c = 3$ and $f = 0.1$, find the half-way time $t^\ast$, the peak incidence and the doubling time of the early exponential phase. Compare each with the base case ($\beta = 0.15$).
5. **(Concept)** (Adapted from Assignment 1, B2a.) (a) Explain from the equations why $I_0 = 0$ gives no epidemic in both the SI and SIR models. (b) In the SI model, how much later is the half-way time when the seed is $I_0 = 0.01$ instead of 1, at $\beta = 0.15$? (c) In the SIR base case, how much does the seed $I_0 = 0.01$ change the attack rate, and about how much later does the epidemic take off? Why is the effect on timing so much larger than the effect on the final size?
6. **(Derivation)** For the recovery flow $I/D$, show that the fraction of a group still infectious at time $t$ is $e^{-t/D}$ and that the mean time of infectivity is $D$. For $D = 14$ days compute the fraction still infectious at 14 and 28 days and the median duration. Why is the median smaller than the mean?
7. **(Derivation)** Starting from $dI/dt = \beta (S/N) I - I/D$, prove that $I$ increases exactly when $S > N/\mathcal R_0$. For $N = 350$ and $D = 21$ with $\beta = 0.15$, at what value of $S$ does the infected population peak?
8. **(Derivation)** Derive the curve $I(S)$ of Section 3.6 and the peak height $I_{\max}$ in your own words, and apply it to $D = 21$ ($\mathcal R_0 = 3.15$). Compare with the table of Section 3.7.
9. **(Proof)** Prove that in the SIR model the epidemic never infects the whole population: $S_\infty > 0$. Give the explicit lower bound $S_0 e^{-\mathcal R_0}$ and evaluate it for the base case. Contrast with the SI model.
10. **(Computation)** Take $c = 1.0$ with $f = 0.1$ and $D = 14$. Find $\mathcal R_0$, the susceptibles remaining at the peak, and show that $x = 0.4846$ satisfies the final-size equation. How many people are never infected? What is the attack rate?
11. **(Computation)** Read the table of Section 3.6. At day 60 and at day 80 compute the net flow into the infected stock and compare it with the sign predicted by $S/N$ against $1/\mathcal R_0$. Which loops dominate at each date?
12. **(Concept)** Show that $\beta$ and $D$ are not interchangeable the way $c$ and $f$ are. Give a pair of runs with the same $\mathcal R_0$ but different timing and explain what each readout (peak, attack rate, day of peak) does.
13. **(Application)** (Adapted from the units discussion in the tutorial and from Recitation 2.) A student defines Average Duration of Infectivity as $1/14 = 0.0714$ "per day" and keeps $\text{RR} = I/D$. (a) What goes wrong with the units and the numbers? (b) Starting from $I = 10$, $S = 340$, $R = 0$, with $\beta = 0.15$ and $\Delta t = 0.25$ day, compute one Euler step with this value. Which Recitation 2 symptom is this?
14. **(Application)** A hospital can isolate infectious patients so that their effective infectious period is cut. With $\beta = 0.15$ and $N = 350$, (a) find the largest effective $D$ that prevents an epidemic; (b) find the largest contact frequency (at $f = 0.1$, $D = 14$) that prevents one and the percentage cut from $c = 1.5$; (c) for an effective $D = 6$ days, how fast does a seed decay?
15. **(Application, beyond the course)** A rumour spreads in a school of $N = 1200$ students, each of whom has $c = 4$ conversations a day. Each listener repeats it with probability $f$, and a spreader loses interest after $D = 3$ days on average. Start with one spreader. (a) For $f = 0.05$ what happens? (b) For $f = 0.15$ find $\mathcal R_0$, the number of students who hear the rumour eventually, the peak number of spreaders and the fraction still unaware when spreading peaks.
16. **(Derivation, beyond the course)** Suppose immunity wears off: recovered people return to the susceptible stock at rate $R/D_{\text{imm}}$, where $D_{\text{imm}}$ is the average duration of immunity. Write the three stock equations and find the equilibrium with $I > 0$. Evaluate it for $\mathcal R_0 = 2.1$, $D = 14$, $D_{\text{imm}} = 140$ and $N = 350$, and compare $I^\ast$ with the peak of 60.15 in the model without waning.

### Solutions

> **Solution 3.1**
>
> Links: Infection Rate → Infected (+); Infection Rate → Susceptible (−); Susceptible → Susceptible Contacts (+); Susceptible Contacts → Contacts Between Infected and Uninfected People (+); Infected → Probability of Contact with Infected Person (+); Probability of Contact → Contacts Between (+); Contacts Between → Infection Rate (+); Infectivity → Infection Rate (+); Contact Frequency → Susceptible Contacts (+); Total Population → Probability of Contact (−, a larger population dilutes the probability); Infected → Recovery Rate (+); Recovery Rate → Infected (−); Recovery Rate → Recovered (+); Average Duration → Recovery Rate (−).
>
> Loops: the Contagion loop (Infection Rate, Infected, Probability of Contact, Contacts Between) has no negative links, so it is reinforcing, R1. The Depletion loop (Infection Rate, Susceptible, Susceptible Contacts, Contacts Between) has one, so it is balancing, B1. The Recovery loop (Infected, Recovery Rate) has one negative link, so it is balancing, B2. The Recovered stock has no outgoing arrows, so it is in no loop.
>
> Average Duration (like Infectivity, Contact Frequency and Total Population) is exogenous: no arrow enters it, and a variable in a loop must have both an incoming and an outgoing arrow in the loop.
>
> Direction: R1 runs clockwise in the course diagram, so its identifier is clockwise; B1 on the left runs counterclockwise, so its identifier is counterclockwise. In Figure 3.2, B2 is drawn clockwise around the infected stock and the recovery flow, so its identifier is clockwise. The rule is the same in every case: the identifier flows the same way as the loop.

> **Solution 3.2**
>
> $\text{IR} = 0.15 \times 349 \times 1/350 = 0.149571$ people/day. $\text{RR} = 1/10 = 0.1$ people/day. $dI/dt = 0.149571 - 0.1 = 0.049571$.
>
> Euler: $S = 349 - 0.149571 \times 0.25 = 348.962607$; $I = 1 + 0.049571 \times 0.25 = 1.012393$; $R = 0 + 0.1 \times 0.25 = 0.025$.
>
> Total: $348.962607 + 1.012393 + 0.025 = 350.000000$. ✓ Compare with $D = 14$, where the first step gave $I = 1.019536$: with the shorter duration more people recover per day (0.1 against 0.0714), so the infected stock grows more slowly.

> **Solution 3.3**
>
> $\beta = 2 \times 0.05 = 0.1$ per day. $\mathcal R_0 = \beta D = 0.1 \times 8 = 0.8 < 1$. $\lambda = \beta - 1/D = 0.1 - 0.125 = -0.025$ per day: negative. No epidemic: the seed decays.
>
> The infected population falls as $e^{-0.025 t}$, so its half-life is $\ln 2/0.025 = 27.73$ days. After 60 days the fraction left is $e^{-0.025 \times 60} = e^{-1.5} = 0.223$; the numerical solution of the full model is slightly lower because $S/N$ is just below 1 and falls a little as people are infected, but the value is about 0.21 (numerically 0.212).
>
> The smallest $D$ for an epidemic: $\mathcal R_0 > 1$ needs $D > 1/\beta = 10$ days.

> **Solution 3.4**
>
> $\beta = 3 \times 0.1 = 0.3$. Half-way time: $t^\ast = \ln(349)/0.3 = 5.8551/0.3 = 19.52$ days. Peak incidence: $\beta N/4 = 0.3 \times 350/4 = 26.25$ people/day. Doubling time: $\ln 2/0.3 = 2.31$ days.
>
> Base case: $39.03$ days, $13.125$ people/day, $4.62$ days. Doubling $\beta$ halves both times (19.52 is half of 39.03) and doubles the peak incidence (26.25 is twice 13.125). The final size, 350, is the same.

> **Solution 3.5**
>
> (a) With $I_0 = 0$ we have $\text{IR} = \beta S I/N = 0$ and $\text{RR} = I/D = 0$ at the initial state, so all derivatives are zero and nothing changes. In both models $dI/dt$ is proportional to $I$ (it is $I$ times a bracket), so $I = 0$ is invariant: the reinforcing loop multiplies a zero stock.
>
> (b) $t^\ast = \ln(349.99/0.01)/0.15 = \ln(34999)/0.15 = 10.4631/0.15 = 69.75$ days, against 39.03 days with $I_0 = 1$: later by 30.72 days (this equals $\ln(34999/349)/0.15 = \ln(100.28)/0.15$).
>
> (c) The attack rate solves $x = s_0 e^{-\mathcal R_0 (1-x)}$ with $s_0 = 349.99/350$. With $I_0 = 1$ the attack rate is 0.8229 and with $I_0 = 0.01$ it is 0.8221: to three decimal places 0.823 against 0.822, a shift of less than a tenth of a percentage point. The seed changes the *timing* because it sets the starting point on an exponential path: in the SI model the epidemic needs 30.7 more days to grow from 0.01 to 1 people, and in the SIR base case about $\ln(100)/\lambda = 4.605/0.0786 = 58.6$ days (a linear estimate, since $S \approx N$ early on). It changes the final size hardly at all because $s_0$ moves only from 0.99714 to 0.99997, and the final size is determined by $\mathcal R_0$ and the initial *fraction* susceptible.
>
> The caveat of (b): a hundredth of a person is not a person. The deterministic model allows it, but a real outbreak starting from a single case can also die out by chance, which the model cannot show.

> **Solution 3.6**
>
> If $dI/dt = -I/D$ then $I(t) = I_0 e^{-t/D}$ (substitute: $dI/dt = -I_0 e^{-t/D}/D = -I/D$). The fraction still infectious is $I/I_0 = e^{-t/D}$. The density of the time at which a person recovers is minus the derivative of this fraction, $\tfrac1D e^{-t/D}$. The mean is $\int_0^\infty t\,\tfrac1D e^{-t/D}dt$. By parts with $u = t$, $dv = \tfrac1D e^{-t/D}dt$, $v = -e^{-t/D}$: $[-te^{-t/D}]_0^\infty + \int_0^\infty e^{-t/D}dt = 0 + D$.
>
> For $D = 14$: $e^{-1} = 0.3679$ are still infectious at day 14 and $e^{-2} = 0.1353$ at day 28. The median $m$ satisfies $e^{-m/D} = 1/2$, so $m = D\ln 2 = 9.70$ days.
>
> The median is smaller than the mean because the distribution has a long right tail: a few people stay infectious a long time and pull the mean up.

> **Solution 3.7**
>
> $dI/dt = I\big(\beta S/N - 1/D\big) = \dfrac{I}{D}\big(\mathcal R_0 S/N - 1\big)$ with $\mathcal R_0 = \beta D$. For $I > 0$ and $D > 0$ the sign of $dI/dt$ is the sign of $\mathcal R_0 S/N - 1$, and $\mathcal R_0 S/N > 1 \iff S > N/\mathcal R_0$. So $I$ increases exactly when $S > N/\mathcal R_0$ (and decreases when $S < N/\mathcal R_0$).
>
> For $D = 21$: $\mathcal R_0 = 3.15$, so the peak is at $S = 350/3.15 = 111.11$.

> **Solution 3.8**
>
> $dI/dS = (dI/dt)/(dS/dt) = \dfrac{\beta S I/N - I/D}{-\beta S I/N} = -1 + \dfrac{I/D}{\beta S I/N} = -1 + \dfrac{N}{\mathcal R_0 S}$. Integrating from $S_0$: $I = I_0 + S_0 - S + \dfrac{N}{\mathcal R_0}\ln\dfrac{S}{S_0}$. At the peak $dI/dS$ crosses 0 at $S = N/\mathcal R_0$ (it is the same condition as in Solution 3.7).
>
> For $D = 21$: $N/\mathcal R_0 = 111.111$. $\ln(111.111/349) = \ln(0.318370) = -1.14452$. $I_{\max} = 350 - 111.111 + 111.111 \times (-1.14452) = 238.889 - 127.169 = 111.72$. The table of Section 3.7 shows 111.72. ✓

> **Solution 3.9**
>
> From $dS/dR = -\mathcal R_0 S/N$ (Section 3.6) we get $S = S_0 e^{-\mathcal R_0 R/N}$ at every time. Since $R \le N$ (the three stocks add up to $N$ and are non-negative), $R/N \le 1$ and $S \ge S_0 e^{-\mathcal R_0 } > 0$. So $S_\infty \ge S_0 e^{-\mathcal R_0} > 0$: the epidemic always leaves some people uninfected.
>
> Base case: $349 \times e^{-2.1} = 349 \times 0.122456 = 42.74$. The actual $S_\infty = 61.99$ exceeds it, as it must. In the SI model there is no recovery and the end state is $S = 0$, because the only way for the infected stock to stop growing is for susceptibles to run out.

> **Solution 3.10**
>
> $\beta = 0.1$, $\mathcal R_0 = 0.1 \times 14 = 1.4$. Susceptibles at the peak: $350/1.4 = 250$.
>
> Final size: $s_0 = 349/350 = 0.997143$. For $x = 0.4846$: $e^{-1.4(1 - 0.4846)} = e^{-0.72156} = 0.48602$; times $s_0$: $0.48463$. This is within 0.0001 of $x = 0.4846$ (the exact root is 0.484615). ✓
>
> People never infected: $0.484615 \times 350 = 169.6$. Attack rate: $1 - 0.4846 = 51.5$ percent. (Section 3.8 gives the same.)

> **Solution 3.11**
>
> Day 60: $\text{IR} - \text{RR} = 4.940 - 3.481 = +1.459$ people/day: $I$ is rising. $S/N = 236.529/350 = 0.676 > 1/2.1 = 0.476$: rising, as predicted.
>
> Day 80: $3.647 - 4.206 = -0.559$ people/day: falling. $S/N = 144.518/350 = 0.413 < 0.476$: falling, as predicted.
>
> At day 60 the infection inflow exceeds recovery, so growth dominates, though already throttled by Depletion (B1). At day 80 the balancing loops win: the inflow has fallen with $S$ and the outflow has risen with $I$.

> **Solution 3.12**
>
> Peak height and attack rate depend on $\beta$ and $D$ only through $\mathcal R_0 = \beta D$ (with $N$ and $S_0$ fixed). The timing does not: it depends on $\beta$ and $D$ separately. A pair with the same $\mathcal R_0 = 1.05$ at $f = 0.1$: ($c = 0.75$, $D = 14$) and ($c = 1.5$, $D = 7$). Both give peak 1.36 people and attack rate 13.1 percent. The peaks come on day 174.4 and day 87.2.
>
> So $c$ and $f$ are interchangeable in every readout (they only form $\beta$), but $\beta$ and $D$ are interchangeable only in the two severity readouts. Doubling $\beta$ while halving $D$ keeps $\mathcal R_0$ and so the peak height and attack rate, but the epidemic runs twice as fast.

> **Solution 3.13**
>
> (a) $D = 0.0714$ is a *rate* (per day), not a duration (days). With $\text{RR} = I/D$ the Recovery Rate is $I/0.0714 = 14\,I$ per day: every infected person recovers fourteen times a day. The units check fails: $\text{People}/(1/\text{Day}) = \text{People}\cdot\text{Day}$, not People/Day.
>
> (b) $\text{IR} = 0.15 \times 340 \times 10/350 = 1.457$; $\text{RR} = 10/0.0714286 = 140$. $I_{\text{new}} = 10 + (1.457 - 140)\times 0.25 = 10 - 34.64 = -24.64$: a negative number of infected people. This is the kind of symptom Recitation 2 describes for the floating point error: unrealistic parameter values, or a time step too large for the parameters. Here the parameter is wrong: $\Delta t\cdot \text{RR}/I = 3.5 > 1$.

> **Solution 3.14**
>
> (a) No epidemic needs $\mathcal R_0 \le 1$, so $D \le 1/\beta = 1/0.15 = 6.67$ days.
>
> (b) $\mathcal R_0 = c f D \le 1$ gives $c \le 1/(fD) = 1/1.4 = 0.714$ per day. The cut from 1.5 is $(1.5 - 0.714)/1.5 = 52.4$ percent.
>
> (c) $D = 6$: $\mathcal R_0 = 0.9$ and $\lambda = 0.15 - 1/6 = -0.01667$ per day, so the number of infected falls by half every $\ln 2/0.01667 = 41.6$ days. The decay is slow, because $\mathcal R_0$ is close to 1.

> **Solution 3.15**
>
> (a) $\beta = 4 \times 0.05 = 0.2$ per day and $\mathcal R_0 = 0.2 \times 3 = 0.6 < 1$. The net rate is $\lambda = 0.2 - 1/3 = -0.1333$ per day: the spreader count halves every $\ln 2/0.1333 = 5.2$ days. The rumour dies out.
>
> (b) $\beta = 0.6$, $\mathcal R_0 = 1.8$. Final size with $s_0 = 1199/1200$: root $x = 0.26714$, so $1200 \times 0.26714 = 320.6$ never hear it and 879.4 do (73.3 percent). At the peak $S = N/\mathcal R_0 = 666.67$, so the fraction still unaware is $1/1.8 = 55.6$ percent. The peak number of spreaders is $I_{\max} = 1200 - 666.67 + 666.67\ln(666.67/1199) = 533.33 + 666.67 \times (-0.58699) = 142.0$.
>
> (This is a model of the beginning of a rumour; nothing in it says who hears it first or why a school should be well mixed.)

> **Solution 3.16**
>
> Stocks: $dS/dt = -\beta SI/N + R/D_{\text{imm}}$, $dI/dt = \beta SI/N - I/D$, $dR/dt = I/D - R/D_{\text{imm}}$, with $S + I + R = N$ constant (the three derivatives sum to 0).
>
> Equilibrium with $I > 0$: $dI/dt = 0$ gives $\beta S/N = 1/D$, i.e. $S^\ast = N/\mathcal R_0$. $dR/dt = 0$ gives $R^\ast = I^\ast D_{\text{imm}}/D$. Substitute in $S + I + R = N$: $N/\mathcal R_0 + I^\ast(1 + D_{\text{imm}}/D) = N$, so
>
> $I^\ast = \dfrac{N(1 - 1/\mathcal R_0)}{1 + D_{\text{imm}}/D}$.
>
> Numbers: $1 - 1/2.1 = 0.52381$, $1 + 140/14 = 11$, so $I^\ast = 350 \times 0.52381/11 = 16.67$; $S^\ast = 166.67$ and $R^\ast = 16.67 \times 10 = 166.67$, which sum to 350. ✓
>
> The endemic level 16.67 is about a quarter of the peak 60.15 of the model without waning immunity. The epidemic is now a persistent disease and the model shows a loop that ties $R$ back to $S$. (Whether the approach to equilibrium oscillates is a question for simulation.)

## 3.11 Summary

The SI model contains two loops that both pass through the infection flow. Contagion (R1) is reinforcing: more infected people cause more infections, which gives early exponential growth at rate $\beta = cf$ and a doubling time $\ln 2/\beta$. Depletion (B1) is balancing: each infection uses up a susceptible person. Their shift in dominance gives an S-curve and a peak incidence of $\beta N/4$ at the half-way time $t^\ast = \ln\big((N - I_0)/I_0\big)/\beta$. A seed of zero keeps the system at rest, and any positive seed starts it. In the SI model $c$ and $f$ matter only through $\beta$, and they change timing, not the final size.

Adding recovery, $\text{RR} = I/D$, adds a stock $R$ and a balancing loop B2. Now $dI/dt = I(\beta S/N - 1/D)$, so $I$ rises only while $S > N/\mathcal R_0$ with $\mathcal R_0 = cfD$, and the epidemic rises and falls.

- Early growth is $e^{\lambda t}$ with $\lambda = \beta - 1/D$; it declines if $\mathcal R_0 < 1$.
- The peak occurs when $S = N/\mathcal R_0$, and its height is $I_0 + S_0 - N/\mathcal R_0 + (N/\mathcal R_0)\ln\big(N/(\mathcal R_0 S_0)\big)$.
- The final size solves $x = s_0 e^{-\mathcal R_0 (1 - x)}$; some people always escape.
- Peak height and attack rate depend on $\mathcal R_0$; timing depends on the speed $\beta$.
- Longer duration: higher, earlier peak and more cases; $D \to \infty$ recovers the SI model.
- With recovery, contact frequency changes the total number of cases, which in the SI model it cannot.
- The same structure describes product adoption, rumours and panics, with recovery corresponding to losing interest.

## Sources

Course: MIT OpenCourseWare 15.871 Introduction to System Dynamics, Fall 2013 (Sterman, Rahmandad, Repenning), https://ocw.mit.edu/courses/15-871-introduction-to-system-dynamics-fall-2013/

- Assignment 1: Modeling an Epidemic, parts B2, B3, C1 and C2 and the bonus question (zero initial infected, contact frequency, infectivity, critique, SIR formulation, duration of infectivity). Exercises 3, 5 and 13 are adapted from it.
- Assignment 1: SARS Tutorial (Understanding Epidemics Using VensimPLE), Sections II to V: loop labelling and naming, the clockwise convention, equations, units, stock equation and initial values, Parameter Changes and Synthesim.
- Recitation 1: Understanding Epidemics Using VensimPLE (slides), the step sequence for building and running the model and testing a lower contact frequency.
- Recitation 2: VensimPLE Common Mistakes: the initial-infected pitfall, floating point error and unrealistic parameter values, missing polarities and loop labels. Exercise 13 is adapted from it.
- People Express flight simulation session, the slide on defining and naming causal loops (R1, R2, B1, B2) (supplementary).
- Assignment 4: Modeling Product Adoption and Diffusion, and the lecture slides on the Bass diffusion model (supplementary, used in Section 3.9).

Author-created beyond the course (not in the sources): the name and threshold analysis of $\mathcal R_0$, the derivation of the $I(S)$ curve, peak height and final-size equation, the numerical tables, the rumour example (Exercise 15) and the waning-immunity extension (Exercise 16). All numbers were recomputed in the verification script of this chapter. The tabulated values are the author's runs, not course data.
