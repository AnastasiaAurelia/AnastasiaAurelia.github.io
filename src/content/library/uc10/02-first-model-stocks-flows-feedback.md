## 2.1 From a story about an epidemic to a model that can be wrong

In 2003 a new corona-virus, SARS, spread through Asia. Newspapers described it with words: "outbreak", "spreading fast", "brought under control". Words cannot be checked. A health ministry needs to know *how many* people will be infected, *when* the number of new cases peaks, and *what changes* if people meet half as often. To answer, someone has to turn the story into a set of equations that a computer can simulate, and then compare the simulation with what really happened.

This chapter does exactly that, following the first assignment of MIT 15.871 (Introduction to System Dynamics, Fall 2013) and its software tutorial. The course asks you to build a deliberately simple model of the SARS epidemic in Taiwan in the free program VensimPLE. The 15.871 team describes the purpose of the assignment as experiencing the whole modeling process while becoming familiar with the software. We follow the same path, but we also do the mathematics behind every button, so that you could rebuild the model in any program, or in a few lines of Python.

The course's own data are two time series for Taiwan: the **incidence** (the rate at which new cases were reported, in people per day) and the **cumulative prevalence** (the cumulative number of cases reported, in people). The data file `SARSDATA.vdf` is not reproduced in this book and we never quote its values. Everything numerical below comes from our own parameter set, chosen for teaching. Where the course gives a number (a 120-day horizon, a time step of 0.25 day, a total population of about 350), we say so.

### The modeling loop

The assignment asks you to *build*, *simulate*, *test*, *critique* and *improve* a model. These five verbs are the loop that the rest of the course repeats on bigger problems.

1. Build: draw the structure (stocks, flows, links), then write an equation, units and a comment for every variable.
2. Simulate: choose a time horizon and a time step and let the computer integrate.
3. Test: check units, compare with data, vary parameters and ask whether the changes make sense.
4. Critique: list the assumptions you believe are unrealistic.
5. Improve: relax one assumption (in the course, people recover instead of staying infectious forever) and repeat.

Chapter 3 treats the improvement step, the SIR model. This chapter covers build, simulate, test and the start of critique.

> **Key idea: structure drives behavior**
>
> The assignment reminds you of one sentence: the structure of a system produces its behavior. When your simulation does something surprising, the explanation must be found in the diagram and the equations, not in "bad luck". Each result in this chapter will be traced back to a specific link or equation.

## 2.2 The workbench: model settings and numerical integration

Before drawing anything, VensimPLE asks for three choices, in a dialog called Model Settings.

- The **time horizon**: the initial time and the final time of the simulation.
- The **time step**, written $\Delta t$ or *dt*: how often the computer updates the model.
- The **units for time**: here, days.

The tutorial starts at day 0, ends at day 120, and uses a time step of 0.25 day, with the box "Save results every TIME STEP" ticked and the integration type left at the default, Euler. It then saves the model under the name `SARS_model_step_1`.

### Why a time step exists

A system dynamics model is a set of differential equations: the rate of change of each stock is given by its flows. A computer cannot follow a continuous curve. It stores the state at times $t_0, t_0 + \Delta t, t_0 + 2\Delta t, \dots$ and needs a rule to get from one to the next. The simplest rule is **Euler's method**, which freezes the flows at their current values for one time step.

Let $X(t)$ be the value of a stock, $\text{in}(t)$ the sum of its inflows and $\text{out}(t)$ the sum of its outflows. By definition of a flow,

$$
\frac{dX}{dt} = \text{in}(t) - \text{out}(t).
$$

The derivative is the limit of the change over a short interval. Over a short but finite interval $\Delta t$, the change is approximately the derivative times the length of the interval, so

$$
X(t + \Delta t) \approx X(t) + \big(\text{in}(t) - \text{out}(t)\big)\,\Delta t .
$$

Euler's method simply takes this approximation as the rule. Every symbol is concrete: $X(t)$ is the number you already have, the bracket is the net flow in people per day, $\Delta t$ is days, so the product is a number of people and can be added to $X$. Notice that this sentence already contains a unit check, a theme of Section 2.7.

The second option in the dialog is **Runge–Kutta 4** (RK4). RK4 evaluates the flows at four points inside each step and averages them with weights $1, 2, 2, 1$ divided by six; it is more accurate for the same $\Delta t$ but needs about four times the computation. The tutorial's advice: use Euler, and change only if you suspect integration error (it points to Appendix A of Sterman's *Business Dynamics* for details). We will see in Section 2.9 what integration error looks like.

> **Warning: the sample comment in the tutorial and the time step**
>
> The tutorial chooses $\Delta t = 0.25$ day in the settings, but a later passage says the unit for infection rate is people/day "since you already chose to run the model in time steps of 1 day". The unit of the *rate* is people per day because the unit of *time* is the day. It does not depend on the size of $\Delta t$. Keep the two ideas apart: the unit of time is a label; the time step is a numerical accuracy choice.

## 2.3 Stocks, flows and auxiliary variables

### The real problem: counting people who change state

At any moment, each person in Taiwan is either not yet infected (and could catch SARS) or infected. People change from the first state to the second. A model must therefore keep track of *how many* people are in each state, and of the pace at which people move between them. These two ideas are the two basic building blocks.

### Definitions

A **stock** (also called a *level*) is a quantity that accumulates: it is measured at a moment and can be changed only by flows. Population Susceptible to SARS is a stock. If you froze time, the stock would still have a value, as water in a bathtub does.

A **flow** (also called a *rate*) is the quantity per unit time by which a stock changes. Infection Rate is a flow. If you froze time, a flow would have no meaning: it is a speed, like the water running from the tap.

An **auxiliary variable** is any other quantity computed from the current values of other variables. In VensimPLE auxiliaries are neither boxes nor valves; they are plain words. Infectivity, Contact Frequency and Contacts Between Infected and Uninfected People are auxiliaries.

The analogy of the bathtub is the standard way to think of these. Where it breaks: a real bathtub cannot hold negative water, but a badly built model can happily produce a stock of $-0.78$ people (we will meet exactly that number in Section 2.9), because nothing in the arithmetic forbids it. Keeping stocks sensible is the modeler's job.

### Building the diagram

The course builds the structure in the order below. We use the exact variable names, because Section 2.8 explains why names matter.

1. Create a stock named Population Susceptible to SARS (the people who could contract the disease).
2. Create a second stock named Population Infected with SARS, to its right.
3. Create a flow named Infection Rate from the first stock to the second. The valve sits on a pipe that leaves the first stock and enters the second: it *decreases* the susceptible stock and *increases* the infected stock by the same amount per day. Nobody is created or destroyed; people move.
4. Add two auxiliaries above and below the flow: Infectivity and Contacts Between Infected and Uninfected People.
5. Draw causal arrows from each auxiliary to Infection Rate. The tutorial says the arrow must end on the *word* Infection Rate, not on a stock, because the arrow is information, not people.
6. Add the remaining variables so that the loops close: Susceptible Contacts, Probability of Contact with Infected Person, Contact Frequency and Total Population, with their arrows.

Two kinds of line appear in such a diagram, and the difference is essential. A **pipe** with a valve carries *material* (people) and conserves it. A **causal arrow** carries *information*: "this quantity influences that one". An arrow from a stock to a flow does not remove anything from the stock.

<!-- visual:f2-1 -->

Figure 2.1 shows the finished structure. Look first at the two boxes joined by the pipe, then at the arrows that run from each stock back to the valve. Those return arrows are the feedback. Look next at the signs on the arrows, which Section 2.4 explains.

### The stock equation: INTEG

The value of a stock at time $T$ equals its value at the start plus everything that has flowed in minus everything that has flowed out since the start. In VensimPLE you do not write this by hand. The tutorial notes that for a variable of type Level, the program returns the integral automatically, so the equation box contains only the net flow, "Do not write INTEG in the equation box". In formulas the stock is

$$
X(T) = X(t_0) + \int_{t_0}^{T} \big(\text{in}(t) - \text{out}(t)\big)\,dt ,
$$

which in Vensim syntax is written `X = INTEG(inflow - outflow, initial value)`. The symbols: $t_0$ is the initial time, $X(t_0)$ is the **initial value** you type into the box next to "Initial Value", and the integral accumulates the net flow over the time interval.

For the two SARS stocks, with $\text{IR}(t)$ for the Infection Rate:

$$
\begin{aligned}
S(T) &= S(t_0) - \int_{t_0}^{T} \text{IR}(t)\,dt ,\\
I(T) &= I(t_0) + \int_{t_0}^{T} \text{IR}(t)\,dt .
\end{aligned}
$$

Here $S$ is Population Susceptible to SARS and $I$ is Population Infected with SARS. The flow IR leaves $S$ and enters $I$, so it appears with a minus sign in one and a plus sign in the other.

The tutorial recommends giving the initial value of a stock as another variable instead of a typed number, for example the total population, "because you can then alter that parameter easily for sensitivity and policy testing". We will see that this advice has a catch (Section 2.6).

> **Worked example 2.1: a stock is its history**
>
> A stock $X$ starts at 200 people. Its inflow is a constant 30 people/day and its outflow is $X/10$ people/day. Use Euler with $\Delta t = 1$ day for two steps.
>
> Step 1: net flow $= 30 - 200/10 = 10$ people/day, so $X(1) = 200 + 10\cdot 1 = 210$.
>
> Step 2: net flow $= 30 - 210/10 = 9$, so $X(2) = 210 + 9 = 219$.
>
> The exact solution of $dX/dt = 30 - X/10$ with $X(0) = 200$ is $X(t) = 300 - 100e^{-t/10}$, so $X(2) = 300 - 100e^{-0.2} = 218.127\ldots$. Euler gives 219: slightly off, because it froze the net flow over each day while the stock was changing. A smaller $\Delta t$ shrinks the gap.
>
> Notice the stock rises while the net flow is positive and the net flow shrinks as the stock rises. This is a first taste of feedback: the stock influences its own outflow.

## 2.4 Causal links, polarity and loops

### The real problem: seeing feedback before computing it

Equations hide structure. Two people given the same list of equations may not notice that the infected population influences itself. The diagram makes the circular chain of cause and effect visible, and each arrow carries a **polarity** that says in which direction the influence goes.

### Definition of polarity

A causal link from $A$ to $B$ has polarity **+** if, other things equal, an increase in $A$ makes $B$ larger than it otherwise would have been (and a decrease makes $B$ smaller). It has polarity **−** if an increase in $A$ makes $B$ smaller than it otherwise would have been. In the model:

- Infectivity → Infection Rate is **+**: a more infectious disease produces more new infections per contact.
- Contacts Between Infected and Uninfected People → Infection Rate is **+**: more contacts produce more infections.
- Infection Rate → Population Infected with SARS is **+**: the flow adds to the stock.
- Infection Rate → Population Susceptible to SARS is **−**: the flow drains that stock.
- Population Susceptible to SARS → Susceptible Contacts is **+**, Susceptible Contacts → Contacts Between Infected and Uninfected People is **+**, Population Infected with SARS → Probability of Contact with Infected Person is **+**, and Probability of Contact with Infected Person → Contacts Between Infected and Uninfected People is **+**.

The polarity of a link is a statement about *direction of change*, not about whether the effect is good. It is also a statement about this particular link, not about the whole model.

In VensimPLE you add a polarity by selecting the arrow's *handle* (the small circle in its middle), right-clicking (control-click on a Mac) and choosing the sign in the dialog. Holding shift lets you label several arrows at once.

### Loops and their polarity

A **feedback loop** is a closed chain of causal links: starting at a variable and following the arrows you return to it. The polarity of a loop is the product of the signs of its links; equivalently, count the minus signs. An even number of negative links (including zero) makes a **reinforcing** loop, marked R: a change in any variable of the loop comes back as a change in the same direction. An odd number makes a **balancing** loop, marked B: the change comes back in the opposite direction.

The SARS diagram has two loops.

- Contagion: Infection Rate → Infected (+) → Probability of Contact with Infected Person (+) → Contacts Between Infected and Uninfected People (+) → Infection Rate (+). No negative links: **reinforcing**. More infected people mean more contacts with infected people, hence more infections, hence more infected people.
- Depletion: Infection Rate → Susceptible (−) → Susceptible Contacts (+) → Contacts Between Infected and Uninfected People (+) → Infection Rate (+). One negative link: **balancing**. Infections use up the susceptible people, which leaves fewer people to infect.

> **Key idea: two loops, two opposite tendencies**
>
> The reinforcing Contagion loop tries to make the epidemic grow exponentially. The balancing Depletion loop tries to stop it by running out of susceptible people. Which loop dominates changes over time. Early on, nearly everyone is susceptible and Contagion wins; late in the epidemic almost no one is left and Depletion wins. An S-shaped curve of cumulative cases is the result, as Section 2.9 shows.

The tutorial asks you to label each loop with its type and a name, using the comment tool. Choose Loop Clkwse (or the counterclockwise version) in the Shape box, type R or B as the comment, and add the name below. The loop identifier arrow must point in the same direction in which the loop actually runs: the Contagion loop runs clockwise in the course diagram and the Depletion loop runs counterclockwise. The course lists missing polarities and unlabelled loops among the mistakes students make most often (Recitation 2). Section 2.10 collects them.

One more practical rule from the tutorial: the comment tool places text and graphics that "have no structural use". It does not change the equations; it helps the reader.

## 2.5 Variables and equations: exogenous, endogenous, and the three required parts

### Exogenous and endogenous variables

When you click the equations tool, every variable in the diagram turns highlighted. Highlighting means "the equation is still incomplete". The tutorial then classifies variables in two groups.

- An **exogenous** variable is defined independently of other variables in the model. It is a function of time only, $x = f(t)$. If it is constant it is called a **parameter**.
- An **endogenous** variable is influenced by other variables of the system, $y = f(x_1, x_2, \dots)$ where the $x_i$ are other variables of the model.

The SARS model has three exogenous inputs, Infectivity, Contact Frequency and Total Population, and six endogenous variables: Population Susceptible to SARS, Infection Rate, Population Infected with SARS, Probability of Contact with Infected Person, Susceptible Contacts and Contacts Between Infected and Uninfected People. (Population Infected with SARS is endogenous even though its initial value is a number: its later values depend on the Infection Rate.) You can recognise an exogenous variable in the diagram, because no arrow enters it.

The distinction is about where you draw the **boundary** of the model, not about nature. Total Population is a constant here, but in reality it changes by births, deaths and travel. Making a variable exogenous means that you do not try to explain it. This is a modeling choice that the critique step (Section 2.10) revisits.

### Equation, units and documentation

Good modeling practice, in the words of the tutorial, requires three elements for each variable: (1) the equation itself, (2) specified units of measure, and (3) complete documentation. In VensimPLE they live in one dialog: the equation in the Equations box, the units in the Units field and the explanation in the Comment field. The Causes list in the dialog shows the variables with arrows into the one you are editing, and clicking them inserts their names in the equation.

The assignment is strict: document each equation *as you create it*, because writing a concise rationale tests whether you understand the formulation. An example comment from the tutorial for Population Susceptible to SARS records the assumption that everyone starts susceptible, with no prior natural or vaccine-conferred immunity. A useful comment states the logic, the key assumptions, and the source of any parameter value.

### The contact formulation of the infection rate

The central modeling question is: *how many people become infected per day?* The tutorial builds the answer in four small steps. Each step is a piece of arithmetic with an interpretation.

1. The fraction of the total population that is infected is the **probability that a randomly met person is infected**: $P = I/N$. Here $N$ is Total Population. It is dimensionless and lies between 0 and 1 as long as $0 \le I \le N$, which holds when the initial values are consistent (Section 2.6) and the time step is small enough (Section 2.9).
2. Every susceptible person makes $c$ contacts per day, where $c$ is the Contact Frequency. The total Susceptible Contacts per day is $S \cdot c$.
3. Of those contacts, the fraction $P$ is with an infected person: Contacts Between Infected and Uninfected People $= S\,c\,P$.
4. Each such contact transmits the disease with probability $f$ (Infectivity, the conditional probability of transmission given a contact). So the Infection Rate is $\text{IR} = S\,c\,P\,f$.

Putting the four together gives the single formula behind the whole chapter:

$$
\text{IR} = c\,f\,\frac{S\,I}{N}.
$$

The assumption hidden in step 1 is **well-mixed contacts**: each susceptible person is equally likely to meet any other person. Real epidemics cluster in households, hospitals and travel routes, which this model ignores. Together with a constant total population and no recovery, it is what makes the model simple enough to analyse in closed form (Section 2.9).

The equations the tutorial asks you to enter, in Vensim notation (the star is Vensim's multiplication sign, and the text after each line is its unit):

```
Infection Rate = Contacts Between Infected and Uninfected People * Infectivity     [People/Day]
Population Susceptible to SARS = INTEG(-Infection Rate, Total Population)          [People]
Population Infected with SARS = INTEG(Infection Rate, initial infected)            [People]
Susceptible Contacts = Population Susceptible to SARS * Contact Frequency          [People/Day]
Contacts Between Infected and Uninfected People = Susceptible Contacts * Probability of Contact with Infected Person   [People/Day]
Probability of Contact with Infected Person = Population Infected with SARS / Total Population   [Dimensionless]
Total Population = 350                                                             [People]
Contact Frequency = c, a parameter of your choice                                  [People/Person/Day]
Infectivity = f, a parameter between 0 and 1                                       [Dimensionless]
```

The course gives the value 350 for Total Population, based on the observation that the cumulative number of cases in Taiwan eventually rose to about 350 (with a note that you may revisit this). For Contact Frequency, Infectivity and the initial infected population it asks you to use your own judgment. In this book we use $c = 1.5$ per day, $f = 0.1$ and an initial infected population of 1 person. These are teaching values, not estimates fitted to the data. The product $\beta = c f = 0.15$ per day will turn out to be the only combination of the two parameters that matters.

> **Worked example 2.2: one pass through the equations**
>
> At time 0 with $S = 349$, $I = 1$, $N = 350$, $c = 1.5$ and $f = 0.1$, evaluate the variables in the order in which they depend on one another.
>
> Probability of Contact with Infected Person: $P = 1/350 = 0.0028571$.
>
> Susceptible Contacts: $349 \times 1.5 = 523.5$ people/day.
>
> Contacts Between Infected and Uninfected People: $523.5 \times 0.0028571 = 1.49571$ people/day.
>
> Infection Rate: $1.49571 \times 0.1 = 0.149571$ people/day.
>
> With $\Delta t = 0.25$ day, Euler moves $0.149571 \times 0.25 = 0.037393$ people from $S$ to $I$: $I(0.25) = 1.037393$ and $S(0.25) = 348.962607$. The total is still $350$.
>
> A second pass with these new values: $P = 1.037393/350 = 0.0029640$, contacts $= 348.962607 \times 1.5 = 523.4439$, contacts between $= 1.55148$, infection rate $= 0.155148$. So $I(0.5) = 1.037393 + 0.038787 = 1.076180$. The infection rate has risen by about 3.7 percent in a quarter of a day, because $I$ went up by 3.7 percent: reinforcing feedback at work.

## 2.6 Initial values and the inflated population

The initial value of the susceptible stock was set equal to Total Population, which assumes that all 350 people are initially susceptible. But the infected stock also has an initial value. If the tutorial's recipe is followed literally with an initial infected population $I_0 > 0$, then at time 0 the model contains $350 + I_0$ people: 350 susceptible and $I_0$ infected. The two stocks together never change, because the Infection Rate only moves people between them. So the stocks add up to $350 + I_0$ forever.

Show it: from the stock equations of Section 2.3,

$$
\frac{d(S + I)}{dt} = -\text{IR} + \text{IR} = 0 ,
$$

so $S(t) + I(t) = S(t_0) + I(t_0)$ for all $t$. This is a **conservation law**: the pipe moves material but does not create it.

Recitation 2 shows the consequence as a student question: when the initial infected value is increased, the final infected value is 350 *plus* the initial value, which looks wrong because the population is 350. The recitation answer is that for a small initial value (1 to 10) it may not matter much. To fix it properly, define an auxiliary variable, such as `init infected`, as the initial value of the infected stock, and re-initialize the susceptible stock to $350 - \text{init infected}$.

With our parameters, at day 120: starting with $S_0 = 350$ and $I_0 = 1$, the infected stock ends at $350.998 \approx 351$; with $S_0 = 349$ it ends at $349.998 \approx 350$. For $I_0 = 10$ the uncorrected model ends at 360 and the corrected one at 350. The total population is too large by exactly $I_0$, and the final infected value is too large by $I_0$ up to the small leftover susceptible stock (here 0.002). The error is visible because we check the conservation law.

There is a second consequence for the course questions. If the initial infected stock is zero, then $P = 0$, the infection rate is $0$ at time 0 and, since nothing changes the stocks, at all later times. The epidemic never starts: $S$ stays at 350 and $I$ at 0 for the entire 120 days. This equilibrium has a structural explanation: the reinforcing loop multiplies the existing infected population, and zero times anything is zero. A single infected person is enough to start it.

> **Key idea: initial conditions are part of the model**
>
> Always ask what total the initial values imply. A stock's initial value is an equation, and an error in it silently changes every later result, just as a wrong unit would.

## 2.7 Dimensional consistency and the Units Check

### The real problem: equations that compile but mean nothing

A computer will happily multiply a number of people by a number of apples. The result is a number, but it describes nothing. The only protection is the discipline of tracking **units** through every equation.

**Dimensional consistency** means that the left side and the right side of each equation have the same units, and that you add or subtract only quantities with the same units. The assignment says models that fail the test are meaningless and that dimensional errors are usually symptoms of more serious conceptual difficulties.

### How units are tracked

Multiply units like algebraic symbols. People/Day times a dimensionless number is People/Day. A product of two People/Day quantities would be (People/Day)$^2$. Division cancels. Vensim's Units Check (Model menu, Units Check) does this for every equation and reports mismatches.

If you enter the units exactly as in the list of Section 2.5 *except* that you give Contact Frequency the unit People/Day (the natural first guess, "contacts per day"), the check fails on Susceptible Contacts:

$$
\underbrace{\text{People}}_{S}\;\times\;\underbrace{\frac{\text{People}}{\text{Day}}}_{c}\;=\;\frac{\text{People}^2}{\text{Day}}\;\neq\;\frac{\text{People}}{\text{Day}}\quad(\text{units of Susceptible Contacts}).
$$

The tutorial diagnoses the problem as follows. Contact Frequency is not a total number of contacts. It is the number of contacts *each person* makes per day. So the unit is People/Person/Day. Redo the arithmetic:

$$
\text{People}\times\frac{\text{People}}{\text{Person}\cdot\text{Day}} = \frac{\text{People}^2}{\text{Person}\cdot\text{Day}} = \frac{\text{People}}{\text{Day}} ,
$$

where the last step uses the fact that a "Person" and a "People" are the same unit. Vensim knows this because of the unit equivalencies listed under Model, Settings, Units Equiv; you can add your own. The Units Check then reports that the units balance.

In plain words: $c$ is a rate *per person*, a number such as 1.5 per day, so its natural unit is 1/Day. The tutorial's People/Person/Day is a way of writing "1/Day" while remembering what the quantity counts.

Recitation 2 lists "debugging units check errors" among the most frequent student difficulties and, in a pair of slides, contrasts the default model settings with the correct ones. The slides contain mostly images, so the exact errors shown are not recoverable from the extracted text and we do not guess them. The tutorial's own example above is the one to master.

> **Worked example 2.3: a unit check by hand**
>
> Check each equation of the model with Contact Frequency in People/Person/Day.
>
> - Probability of Contact with Infected Person $= I/N$: People/People $=$ dimensionless. ✓
> - Susceptible Contacts $= S\,c$: People $\times$ People/Person/Day $=$ People/Day. ✓
> - Contacts Between Infected and Uninfected People $= $ Susceptible Contacts $\times P$: People/Day $\times$ dimensionless $=$ People/Day. ✓
> - Infection Rate $= $ Contacts Between $\times f$: People/Day $\times$ dimensionless $=$ People/Day. ✓
> - $S(t+\Delta t) = S(t) - \text{IR}\,\Delta t$: People $=$ People $-$ (People/Day)(Day). ✓
>
> Now suppose a classmate defines Infectivity as 0.1 per day. Then Infection Rate $=$ People/Day $\times$ 1/Day $=$ People/Day$^2$, which is not People/Day, and the check fails. The fix is conceptual: infectivity is a probability *per contact*, so it is dimensionless; the time dependence lives entirely in Contact Frequency.

A unit check is a necessary test, not a sufficient one. An equation can balance in units and still be wrong (for instance, dividing by $S$ instead of $N$ in Probability of Contact). But a failure is always a signal to stop and think.

## 2.8 Connecting the model to data: names, shadow variables, reported and actual cases

### Loading the data

The tutorial supplies the historical data in a Vensim data file, `SARSDATA.vdf`. To use it, open the Control Panel, go to the Datasets tab, select SARSDATA and move it to the Loaded column with the >> button. (If you keep it elsewhere, use Load From.) VensimPLE saves each simulation run with a `.vdf` extension and each custom graph with `.vgd`; these can only be opened from inside the program through the control panel.

The data file contains two variables, New Reported Cases (incidence, people/day) and Cumulative Reported Cases (prevalence, people). The recitation slide repeats a warning, and so does the tutorial: **the names must match exactly**. VensimPLE compares a model variable with a data variable by name only. A model variable called `Cumulative reported cases` or `Cumulative Cases Reported` would simply not be graphed against the data, with no error to tell you why. Among students' most popular questions, according to Recitation 2, was "I can't open the SARS DATA", which is the loading step.

### Two more variables

The tutorial adds a stock called Cumulative Reported Cases and a flow into it called New Reported Cases, using the stock and flow tools. The relationship between incidence and prevalence is the same as between any flow and its stock: the cumulative number of cases grows each day by the number of new cases that day. In equations,

$$
\text{New Reported Cases} = \text{Infection Rate},\qquad
C(T) = 0 + \int_{0}^{T} \text{New Reported Cases}(t)\,dt ,
$$

with $C$ the Cumulative Reported Cases and initial value zero.

To define New Reported Cases as the Infection Rate you could draw an arrow all the way from Infection Rate, but that would cross the diagram. The tutorial uses a **shadow variable**: the Shadow Variable tool creates a gray copy of Infection Rate, written in angle brackets, which you can place anywhere and connect to New Reported Cases. A shadow is not a new variable; it is another *picture* of the same variable, used to keep the diagram readable.

### Reported is not the same as actual

In this model, $\text{New Reported Cases} = \text{Infection Rate}$, which implies that Cumulative Reported Cases always equals $I - I_0$, the actual number of people who became infected. Why have both? The tutorial gives two reasons. They are *conceptually different*: the number of people really infected differs from the number the health system reports, because there is a delay between infection, diagnosis and reporting, and because diagnosis is imperfect (some SARS cases were missed and other respiratory illnesses may have been classified as SARS). And later changes to the structure, such as recovery and deaths, will stop the two stocks from being equal.

So the equation `New Reported Cases = Infection Rate` is an assumption, and the comment must say so: we assume that cases are reported immediately and perfectly. Modeling reporting delays and diagnostic errors is, in the tutorial's words, straightforward, but it does not do it. Exercise 10 shows what the simplest versions would do.

## 2.9 Simulating: what the model does, and why

### The run

With the settings of Section 2.2 and our parameters, the Euler simulation gives the values below. $S$ and $I$ are in people; the incidence is $\text{IR}$, in people per day.

| Day | $S$ | $I$ | Cumulative reported $C = I - 1$ |
|---|---|---|---|
| 0 | 349.000 | 1.000 | 0.000 |
| 20 | 331.887 | 18.113 | 17.113 |
| 40 | 169.631 | 180.369 | 179.369 |
| 60 | 15.158 | 334.842 | 333.842 |
| 80 | 0.744 | 349.256 | 348.256 |
| 120 | 0.002 | 349.998 | 348.998 |

<!-- visual:f2-2 -->

Figure 2.2 shows the cumulative curve and the incidence curve. Read them together: the cumulative curve is S-shaped, and the incidence is the *slope* of that curve. Incidence rises, peaks around day 39 or 40 at about 13.1 people per day, and then falls, as nearly everyone is already infected. This bell shape, with a peak when the stock is at half its final value, is a general property that we now prove.

### A closed-form solution

Use the conservation law of Section 2.6, with the corrected initialization $S(0) = N - I_0$, so that $S = N - I$ always. Then

$$
\frac{dI}{dt} = c f\,\frac{S I}{N} = \beta\, I\left(1 - \frac{I}{N}\right),\qquad \beta = c f .
$$

This is the **logistic equation**. To solve it, set $u = I/N$, so that $du/dt = \beta u (1 - u)$. Separate the variables and use the partial fractions $\dfrac{1}{u(1-u)} = \dfrac{1}{u} + \dfrac{1}{1-u}$:

$$
\int \left(\frac{1}{u} + \frac{1}{1-u}\right) du = \int \beta\,dt
\quad\Longrightarrow\quad
\ln\frac{u}{1-u} = \beta t + K .
$$

This step needs $0 < u < 1$, that is $0 < I_0 < N$ (the case $I_0 = 0$ was settled in Section 2.6: nothing happens). At $t = 0$ the constant is $K = \ln\dfrac{I_0}{N - I_0}$, so $\dfrac{u}{1-u} = \dfrac{I_0}{N - I_0}e^{\beta t}$. Write $A = \dfrac{I_0}{N - I_0}$. Then $u = A e^{\beta t}(1-u)$, so $u\,(1 + A e^{\beta t}) = A e^{\beta t}$ and $u = \dfrac{1}{1 + A^{-1}e^{-\beta t}}$. Multiplying by $N$ and using $A^{-1} = (N - I_0)/I_0$:

$$
I(t) = \frac{N}{1 + \dfrac{N - I_0}{I_0}\,e^{-\beta t}} .
$$

Check it at $t = 0$: $I(0) = N/(1 + (N - I_0)/I_0) = N/(N/I_0) = I_0$. ✓ For large $t$, $I \to N$. ✓

Two consequences, both used by the course's questions:

- **The half-way time.** $I = N/2$ exactly when $\dfrac{N - I_0}{I_0}e^{-\beta t} = 1$, that is $t^\ast = \dfrac{1}{\beta}\ln\dfrac{N - I_0}{I_0}$. With $N = 350$, $I_0 = 1$, $\beta = 0.15$: $t^\ast = \ln(349)/0.15 = 39.03$ days.
- **The peak incidence.** Incidence is $\text{IR} = dI/dt = \beta I (1 - I/N)$, which as a function of $I$ is a parabola with its maximum at $I = N/2$, with value $\beta N/4$. So the peak is $0.15\times 350/4 = 13.125$ people per day, reached at $t^\ast$.

The closed form gives $I(40) = 187.66$. The Euler run with $\Delta t = 0.25$ gives $180.37$ and RK4 with the same step gives $187.659$, essentially exact. The next subsection explains the gap.

> **Key idea: contact frequency and infectivity enter only as a product**
>
> The solution depends on $c$ and $f$ only through $\beta = cf$. Doubling the contact frequency and halving the infectivity gives exactly the same epidemic. And the final size is $N$ whatever $\beta > 0$ is: reducing contacts changes *when* the epidemic happens, not how many people are eventually infected, as long as $I_0 > 0$ and nothing else (such as recovery) is in the model. These are the conclusions the assignment's question B2 asks you to reach and to explain from the structure.

For example, halving the contact frequency to $c = 0.75$ halves $\beta$ to $0.075$ and doubles the half-way time to $\ln(349)/0.075 = 78.07$ days. At day 78 the Euler run has $I = 170.9$, nearly the half-way point, and at day 120 it has $I = 335.2$.

### Time step and integration error

Euler assumes the flow is constant during one step. While the incidence is rising (before the peak), the true flow *increases* during the step, so Euler uses a flow that is too small and underestimates the growth: the simulated epidemic is late. After the peak the true flow falls during the step, so the error reverses sign (at day 80 the Euler run with $\Delta t = 0.25$ is very slightly above the closed form, 349.256 against 349.251), but the delay accumulated earlier is what the table below measures. Time to reach $I = 175$ (half of $N$):

| Method and step | Time to $I = N/2$ (days) |
|---|---|
| Closed form | 39.03 |
| Euler, $\Delta t = 0.25$ | 39.59 |
| Euler, $\Delta t = 1$ | 41.24 |
| Euler, $\Delta t = 5$ | 49.49 |
| RK4, $\Delta t = 0.25$ | 39.03 |
| RK4, $\Delta t = 5$ | 39.05 |

<!-- visual:f2-3 -->

Figure 2.3 compares the infected stock under several time steps. The curves keep their S shape but slide to the right as $\Delta t$ grows. With $\Delta t = 10$ something worse happens: at day 120 the susceptible stock is $-0.78$ people and the infected stock $350.78$, which is more than the population. A stock of negative people is a numerical artefact: at some step Euler moved more people than were available. With $\Delta t = 10$ this first happens at day 80 ($S = -11.9$), after which the stocks overshoot and oscillate around $0$ and $350$ (for example $S = 6.6$ at day 90, $-3.1$ at day 100), and the value $-0.78$ at day 120 is one point of that oscillation. Recitation 2 describes a related symptom, the "floating point error" message, and lists the likely causes: an unrealistic value of a parameter (its example is an infectivity of 20 entered when 0.2 was meant, i.e. 20 percent typed as 20), or a time step that is too large.

With the infectivity of 20, $\beta = cf = 30$ per day and $\beta\,\Delta t = 7.5$. The first Euler steps give $S = 349 \to 341.52 \to 279.47 \to -142.89 \to 1366.4$ and the numbers explode within a few steps. A probability has to lie between 0 and 1; if you feel the urge to type a larger number, you probably want a percentage.

<!-- visual:i2-1 -->

The interactive lets you change the parameters, the initial condition, the time step and the method and watch both the simulation and the closed form. Things to try: set $\Delta t$ to 5 with Euler and then with RK4; switch off the corrected initialization and watch the total population stop being 350; set the initial infected population to 0.

## 2.10 Experiments, tools and common mistakes

### Named runs and Parameter Changes

A simulation is started with the Simulate button, after choosing a name in the white box of the analysis toolbar. The tutorial suggests meaningful names (BASE for the base case, "Low Contact Frequency" for a test) instead of SIM1, SIM2. Every run is saved. After a second run the graph tools show all loaded runs together with the data.

To test a changed parameter you could edit the equation, but you would have to remember to restore it. The **Parameter Changes** tool changes a value for one run only, leaving the model equations untouched. In the Control Panel's Datasets tab you can remove a run from the display by double-clicking it: it stays on disk and can be loaded again, and clicking a run in the Loaded column moves it to the top of the list.

### Synthesim

**SyntheSim** is the second simulation mode. When it is on, every constant in the model gets a slider and every other variable gets a small graph, and moving a slider re-simulates at once. It is useful to develop intuition and, in the tutorial's words, to find parameter values that give a good fit of the cumulative reported cases to the data. A word of caution that belongs to this book rather than to the tutorial: a good-looking fit of two parameters to one curve does not show that the model structure is right. Chapter 3 returns to this when recovery is added.

### Structure analysis tools

The left toolbar of VensimPLE has a few more tools. The **causes tree** and **uses tree** show, for a selected variable, everything that influences it and everything it influences. The loops tool lists the feedback loops in which the variable lies, and the document tool produces a listing of all equations. Recitation 2 shows how to produce such a listing with the Document All button on the left of the main screen. The output tools offer graphs, strip graphs and tables, and a strip graph of the selected variable together with graphs of its causes.

### The most popular mistakes

Recitation 2 lists the mistakes students make most often. Each is worth turning into a checklist.

- Insufficient documentation, in particular no equation listing (the recitation says it is not required for this assignment, but good practice requires it).
- Missing polarities on causal links.
- Feedback loops that are not labelled or named.
- A very long assignment that does not answer parts of the question, hoping the grader will not notice. The recitation's example is "How large is the epidemic now?", and its advice: brevity is a virtue.
- Unrealistic parameter values, especially probabilities outside 0 to 1.
- Units-check errors, usually from wrong model settings or unit definitions.
- The initial-infected pitfall of Section 2.6.

### Critique: what the model leaves out

The assignment's third task is to list the assumptions you consider unrealistic. Here are those that follow from the equations of this chapter.

- Everybody is initially susceptible; there is no immunity or vaccine.
- Contacts are well mixed and the contact frequency is constant: no quarantine, behavior change or hospital isolation.
- Everyone remains infectious forever (the "SI" structure). For SARS, patients recover or die.
- Cases are reported instantly and perfectly.
- Total Population is a constant and the epidemic is not affected by births, deaths or travel.

The assignment's second part relaxes the third assumption: it adds a stock of recovered people, a Recovery Rate equal to Population Infected divided by an average duration of infectivity (7 to 21 days is the range epidemiologists believe for SARS), and creates the "SIR" model. That model, and the new balancing loop it adds, is Chapter 3.

## 2.11 Exercises

1. **(Concept)** A university model has these candidate variables: Enrolled Students, Admissions Rate, Graduation Rate, Average Program Length (a fixed 4 years), Cumulative Graduates. Classify each as stock, flow or auxiliary, give its unit, say which are exogenous, and write the equation for Graduation Rate if graduates leave at the rate "enrolled students divided by program length". Check the units.
2. **(Computation)** A stock starts at $X(0) = 500$ people. Its inflow is 40 people/day and its outflow is $X/20$ people/day. Use Euler with $\Delta t = 2$ days for two steps, then compare with the exact solution $X(t) = 800 - 300e^{-t/20}$ at $t = 4$.
3. **(Computation)** For the SARS model with $N = 350$, $c = 2$ per day, $f = 0.05$, $S(0) = 349$, $I(0) = 1$ and $\Delta t = 0.5$ day, evaluate every auxiliary at time 0 and take the first Euler step.
4. **(Concept)** Which of these equations pass the Units Check, and which of those are nevertheless wrong? Contact Frequency is in 1/Day, Infectivity is dimensionless. (a) Susceptible Contacts $= S\cdot c$. (b) Infection Rate $=$ Susceptible Contacts $\times f$. (c) Recovery Rate $=$ Infected $\times$ Average Duration (days). (d) Probability of Contact with Infected Person $= I/S$.
5. **(Derivation)** For the logistic solution $I(t) = N/(1 + \frac{N - I_0}{I_0}e^{-\beta t})$, take $N = 500$, $I_0 = 5$, $\beta = 0.2$ per day. Find $I(10)$, the half-way time $t^\ast$ and the peak incidence, and verify by substitution that $I(t^\ast) = N/2$.
6. **(Application)** The model of Section 2.5 is run with $I_0 = 10$. (a) With $S(0) = 350$, compute the first Euler step ($\Delta t = 0.25$) and the total population afterwards. (b) With $S(0) = 350 - 10$, repeat. (c) State the conservation law and say what the final infected value is in each case.
7. **(Concept)** Determine the polarity (R or B) of each loop. (a) Recovery: Infected $\to$ Recovery Rate (+), Recovery Rate $\to$ Infected (−). (b) Fear: Infected $\to$ Fear (+), Fear $\to$ Contact Frequency (−), Contact Frequency $\to$ Susceptible Contacts (+), Susceptible Contacts $\to$ Contacts Between Infected and Uninfected People (+), that $\to$ Infection Rate (+), Infection Rate $\to$ Infected (+). (c) Hospital crowding: Infected $\to$ Crowding (+), Crowding $\to$ Care Quality (−), Care Quality $\to$ Recovery Rate (+), Recovery Rate $\to$ Infected (−).
8. **(Computation)** Take the base parameters of Section 2.5 with $S(0) = 349$, $I(0) = 1$ and Euler with $\Delta t = 10$ days. Compute $I(10)$ and $I(20)$, and compare with the closed form. Explain the discrepancy.
9. **(Application)** The ministry asks: "What if people halve their contacts?" Using the closed form, find the half-way time, the peak incidence and the final epidemic size for $c = 0.75$, compared with $c = 1.5$, and explain the answer in terms of the loops.
10. **(Application)** Suppose reporting delays every new case by $\tau = 5$ days (a pure delay) and only 80 percent of infections are diagnosed. Using the base case, what are the time of the reported peak, the peak reported incidence and the final Cumulative Reported Cases?
11. **(Application)** In a different outbreak with $N = 350$ and $I_0 = 1$ you observe 100 people infected after 25 days. Assume the SI model. (a) Estimate $\beta$. (b) If $f = 0.1$, what is $c$? If $f = 0.2$? (c) Predict the half-way time. (d) What does this say about what the data identify?
12. **(Proof)** Suppose a stock has net inflow $q(t) = a t$ and initial value 0. (a) Show that Euler with step $\Delta t$ gives $X(n\,\Delta t) = a\,\Delta t^2\, n(n-1)/2$. (b) Show that the error compared to the exact value $a t^2/2$ at $t = n\,\Delta t$ equals $a\,t\,\Delta t/2$. (c) Evaluate for $a = 2$, $t = 10$, with $\Delta t = 1$ and $\Delta t = 0.5$.

### Solutions

> **Solution 2.1**
>
> Enrolled Students: stock, students. Admissions Rate: flow, students/year. Graduation Rate: flow, students/year. Cumulative Graduates: stock, students (the integral of Graduation Rate, initial value 0). Average Program Length: auxiliary, years; exogenous (it is a constant, so a parameter). Admissions Rate is also exogenous here if it is given as a number.
>
> The equation is $\text{Graduation Rate} = \text{Enrolled Students}/\text{Average Program Length}$.
>
> Units: students / years $=$ students/year, the unit of a flow of students. ✓ Enrolled Students is endogenous: it depends on the two flows. Graduation Rate is endogenous: it depends on the stock.

> **Solution 2.2**
>
> Step 1: net flow $= 40 - 500/20 = 40 - 25 = 15$ people/day, so $X(2) = 500 + 15\cdot 2 = 530$.
>
> Step 2: net flow $= 40 - 530/20 = 40 - 26.5 = 13.5$, so $X(4) = 530 + 13.5\cdot 2 = 557$.
>
> Exact: $X(4) = 800 - 300e^{-0.2} = 800 - 245.62 = 554.38$. Euler overshoots by 2.62 because the net flow shrinks during each step but Euler keeps the larger initial value for the whole step.

> **Solution 2.3**
>
> $P = I/N = 1/350 = 0.0028571$. Susceptible Contacts $= 349\times 2 = 698$ people/day. Contacts Between Infected and Uninfected People $= 698 \times 0.0028571 = 1.994286$ people/day. Infection Rate $= 1.994286\times 0.05 = 0.0997143$ people/day.
>
> Step: $0.0997143\times 0.5 = 0.0498571$. So $I(0.5) = 1.0498571$ and $S(0.5) = 349 - 0.0498571 = 348.9501429$. The sum is 350, as it must be.

> **Solution 2.4**
>
> (a) People $\times$ 1/Day $=$ People/Day. Passes, and is right. (b) People/Day $\times$ dimensionless $=$ People/Day. Passes, but it is conceptually wrong: it skips the probability that the contact is with an infected person, so every susceptible contact would transmit disease, whatever the number of infected. A passing units check does not mean the logic is right. (c) People $\times$ Day $=$ People$\cdot$Day, which is not People/Day: fails. The correct formulation divides: Infected / Average Duration. (d) People/People $=$ dimensionless. Passes but is wrong: $I/S$ can exceed 1, and a probability cannot. The correct denominator is the total population $N$.

> **Solution 2.5**
>
> $I(10) = 500/(1 + 99e^{-2})$. Since $e^{-2} = 0.135335$, $99e^{-2} = 13.3982$, so $I(10) = 500/14.3982 = 34.73$.
>
> $t^\ast = \dfrac{1}{0.2}\ln\dfrac{500 - 5}{5} = 5\ln 99 = 22.976$ days.
>
> Peak incidence $= \beta N/4 = 0.2\times 500/4 = 25$ people/day.
>
> Substitution: $e^{-\beta t^\ast} = e^{-\ln 99} = 1/99$, so $\dfrac{N - I_0}{I_0}e^{-\beta t^\ast} = 99\cdot\dfrac{1}{99} = 1$ and $I(t^\ast) = N/(1 + 1) = 250 = N/2$. ✓

> **Solution 2.6**
>
> (a) $\text{IR} = 350\times 1.5\times(10/350)\times 0.1 = 1.5$ people/day. In $\Delta t = 0.25$: $0.375$ people. $S = 349.625$, $I = 10.375$. Total $= 360$.
>
> (b) $\text{IR} = 340\times 1.5\times(10/350)\times 0.1 = 1.457143$; step $0.364286$. $S = 339.635714$, $I = 10.364286$. Total $= 350$.
>
> (c) $d(S + I)/dt = -\text{IR} + \text{IR} = 0$, so $S + I$ is constant: 360 in (a), 350 in (b). At the end of the simulation (day 120), $S \approx 0$, so $I \approx 360$ in (a), too large by exactly the initial infected population, and $I \approx 350$ in (b).

> **Solution 2.7**
>
> (a) One negative link: **balancing**. (b) One negative link (Fear $\to$ Contact Frequency): **balancing**. More infection produces more fear, less contact, and so slower infection. (c) Two negative links: **reinforcing**. A larger infected population crowds hospitals, which lowers care quality, which lowers recoveries, which increases the infected population. Counting negatives is a quick check; always also read the loop in words.

> **Solution 2.8**
>
> Step 1 (time 0): $\text{IR} = 349\times 1.5\times(1/350)\times 0.1 = 0.149571$. Over 10 days: $1.49571$. $I(10) = 2.49571$, $S = 347.50429$.
>
> Step 2 (time 10): $\text{IR} = 347.50429\times 1.5\times(2.49571/350)\times 0.1 = 0.371688$. Over 10 days: $3.71688$. $I(20) = 6.21259$.
>
> Closed form: $I(10) = 350/(1 + 349e^{-1.5}) = 4.4375$; $I(20) = 350/(1 + 349e^{-3}) = 19.047$. Euler is far behind. In the true solution the infected stock grows more than fourfold in the first 10 days (from 1 to 4.44), and the infection rate with it, but Euler holds the starting rate for all 10 days. The step is too coarse compared with the growth time $1/\beta \approx 6.7$ days. A step should be small compared with the fastest time scale of the model.

> **Solution 2.9**
>
> For $c = 1.5$: $\beta = 0.15$, $t^\ast = 39.03$ days, peak $= 13.125$ people/day. For $c = 0.75$: $\beta = 0.075$, $t^\ast = \ln(349)/0.075 = 78.07$ days, peak $= 0.075\times 350/4 = 6.5625$ people/day. The final size is $N = 350$ in both cases (cumulative $349$ after the initial case).
>
> Interpretation: the strength of the reinforcing Contagion loop is proportional to $\beta$, so halving $c$ halves the growth rate and doubles the time scale; the balancing Depletion loop does not care how fast people got infected, it only stops the process when there are no susceptible people left. Without recovery, nothing removes infected people, so everyone is eventually infected. In this model, halving contacts does not reduce the number of people ever infected; it only delays and flattens the epidemic. That conclusion is a consequence of the missing recovery structure, not a general fact about epidemics.

> **Solution 2.10**
>
> A pure delay shifts the reported incidence curve in time: reported peak at $t^\ast + 5 = 39.03 + 5 = 44.03$ days. Diagnosing 80 percent scales the incidence: peak reported incidence $= 0.8\times 13.125 = 10.5$ people/day. Final cumulative reported cases $= 0.8\times 349 = 279.2$ people (the 349 people infected after the initial case, as in the base case). The model's own Cumulative Reported Cases would show 349. Both changes would affect a comparison with data: the delay moves the peak, and the diagnosis fraction lowers the whole curve. This is why the tutorial keeps the reported and actual stocks apart.

> **Solution 2.11**
>
> (a) With $I(25) = 100$: $\dfrac{N}{I} - 1 = 2.5 = \dfrac{N - I_0}{I_0}e^{-25\beta} = 349e^{-25\beta}$. So $25\beta = \ln(349/2.5) = \ln 139.6 = 4.9387$ and $\beta = 0.19755$ per day.
>
> (b) $c = \beta/f$: $1.9755$ per day for $f = 0.1$ and $0.9878$ per day for $f = 0.2$.
>
> (c) $t^\ast = \ln(349)/\beta = 5.8551/0.19755 = 29.64$ days.
>
> (d) Both parameter pairs give exactly the same curve. The data identify only the product $\beta = cf$, not $c$ and $f$ separately. To separate them you need information from outside the epidemic curve, such as contact surveys or transmission studies.

> **Solution 2.12**
>
> (a) Euler: $X_{k+1} = X_k + q(k\,\Delta t)\Delta t = X_k + a k\,\Delta t^2$. Summing from $k = 0$ to $n - 1$ with $X_0 = 0$: $X_n = a\,\Delta t^2\sum_{k=0}^{n-1}k = a\,\Delta t^2\,\dfrac{n(n-1)}{2}$.
>
> (b) With $t = n\,\Delta t$: $a\,\Delta t^2\dfrac{n^2 - n}{2} = \dfrac{a t^2}{2} - \dfrac{a\,t\,\Delta t}{2}$. The exact value is $a t^2/2$, so the Euler error is $-a\,t\,\Delta t/2$: Euler *underestimates* by an amount proportional to $\Delta t$. Halving the step halves the error. This is why Euler is called a first-order method.
>
> (c) $a = 2$, $t = 10$. For $\Delta t = 1$ ($n = 10$): $2\cdot 1\cdot 45 = 90$; exact $= 100$; error $= 10 = 2\cdot 10\cdot 1/2$. ✓ For $\Delta t = 0.5$ ($n = 20$): $2\cdot 0.25\cdot 190 = 95$; error $= 5 = 2\cdot 10\cdot 0.5/2$. ✓

## 2.12 Summary

The chapter built and tested a first system dynamics model: two stocks, one flow, a handful of auxiliaries and two feedback loops. A **stock** accumulates the difference between its inflows and outflows, $X(T) = X(t_0) + \int (\text{in} - \text{out})\,dt$, and the simulation program approximates this by Euler steps $X \leftarrow X + (\text{in} - \text{out})\Delta t$. Causal arrows with polarities show the loops: Contagion (reinforcing) and Depletion (balancing). Every variable needs an equation, units and a comment, and each equation must be dimensionally consistent; the Units Check found that Contact Frequency counts contacts *per person per day*.

- Stocks change only through flows; arrows carry information, pipes carry material.
- A loop is reinforcing if it has an even number of negative links, balancing if odd.
- Exogenous variables are given from outside the model; endogenous variables are computed from others.
- The infection rate is $c\,f\,S\,I/N$, and with correct initialization the model is the logistic equation with $\beta = cf$, half-way time $\ln((N - I_0)/I_0)/\beta$ and peak incidence $\beta N/4$.
- Initial values are part of the model: $S(0) = N - I_0$ keeps the total population at $N$.
- Euler runs late in a growing system; a coarse time step can produce negative stocks. Use a small $\Delta t$, or RK4 if you see integration error.
- Names must match the data file exactly; the reported number of cases is conceptually different from the actual number.
- Document as you go, label polarities and loops, and keep probabilities between 0 and 1.

The model is deliberately too simple: nobody ever recovers. Chapter 3 fixes that.

## Sources

Official course page: MIT OpenCourseWare, 15.871 Introduction to System Dynamics, Fall 2013 (Sterman, Rahmandad, Repenning), https://ocw.mit.edu/courses/15-871-introduction-to-system-dynamics-fall-2013/.

- Assignment 1 tutorial, "Understanding Epidemics Using VensimPLE" (VensimPLE 6.1): model settings, stock and flow construction, causal links, polarity, loop labels, exogenous and endogenous variables, equation/units/comment, INTEG, shadow variables, Units Check, runs, Parameter Changes, Control Panel, SyntheSim, structure analysis tools.
- Assignment 1, "Modeling an Epidemic": documentation requirements, dimensional consistency, questions B1 to B3 (initial infected, contact frequency, infectivity, critique) and the SIR extension previewed at the end of Section 2.10.
- Recitation 1 slides, "Understanding Epidemics Using VensimPLE" (supplementary: student-prepared step-by-step slides; most content is screenshots).
- Recitation 2 slides, "VensimPLE Common Mistakes" (supplementary): frequent errors, floating point error, initial infected pitfall.
- The data file SARSDATA.vdf and the VensimPLE program are distributed with the course and are not reproduced here.
- Exercises 1 to 12 and all parameter values (other than $N = 350$, the 120-day horizon and the 0.25-day step) are original to this book. Exercise 2 and Exercise 12 are author-created extensions on Euler integration, and Exercises 7 (b) and (c), 9, 10 and 11 are applications beyond the course. Euler and Runge–Kutta 4 are described in Appendix A of J. D. Sterman, *Business Dynamics* (2000), cited by the tutorial.
