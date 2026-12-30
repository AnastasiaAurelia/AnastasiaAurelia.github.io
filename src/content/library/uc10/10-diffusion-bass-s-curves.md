## 10.1 Why does a new product take off, and then stop taking off?

In 1975 a videocassette recorder cost nearly \$2500. Few households could or would buy one. Twenty years later a VCR cost around \$250, and most American households owned one. Between those dates, annual sales grew very fast, then flattened, then fell, and the product was eventually pushed aside by DVD players. Telephones, electricity, microwave ovens, 10-speed bicycles, mobile phones and Facebook followed the same broad outline. The assignment that anchors this chapter calls it the "S-curve" and says that many products go through S-shaped life cycles (Assignment 4).

If you plot the *number of people who own the product* against time, the line starts almost flat, bends upward, climbs steeply, bends again, and flattens out. It looks like a stretched letter S. A manager planning a factory, an advertising budget or a price cut needs to know three things about this shape. How fast is the early takeoff? When does growth stop accelerating? What is the final level, and what decides it?

The course gives one answer to the second question that is worth memorising before we do any algebra. S-shaped growth, Assignment 4 says, "always arises" from reinforcing feedbacks that generate growth, followed by a shift in loop dominance to balancing feedbacks as the population nears the carrying capacity of its environment. In the product case the carrying capacity is the number of people who might ultimately adopt. Early on, each new owner makes more owners (word of mouth), so growth feeds on itself. Later, there is almost nobody left to convert, and the same process starves.

This chapter turns that sentence into a model you can solve, simulate and test.

- Section 10.2 builds the **Bass diffusion model** from the stock-and-flow structure of Recitation 4: two stocks, two sources of adoption, three loops.
- Section 10.3 takes apart the word-of-mouth term, which is a product of three factors.
- Section 10.4 solves the model exactly and finds the shape of the S.
- Section 10.5 makes "shift in loop dominance" a precise, computable statement.
- Sections 10.6 to 10.8 build the **modified Bass model** of Assignment 4, in which the willing population depends on price and the total population grows.
- Section 10.9 asks what changes when a product becomes more attractive the more people own it.

Chapters 2 and 3 introduced stocks, flows and the logistic shape; Chapter 5 drew the loops of this model in a causal diagram and met the equation once. Here we derive it properly and extend it. We simulate with Euler's method as in Chapter 2.

## 10.2 The Bass diffusion model

### The real problem

A company launches a new product. Some customers learn about it from the company's advertising. Others learn about it from people who already own it. We want a model that tracks, year by year, how many people have adopted, and that explains why the adoption *rate* first rises and then falls.

### Two stocks and one flow

Recitation 4 draws the structure with two stocks, **Potential Adopters** $P$ and **Adopters** $A$, joined by a single flow, the **Adoption Rate** $AR$. People who have not yet adopted but would adopt if they heard about the product are potential adopters. Adopting moves a person from $P$ to $A$ and never back (in this version of the model, adopters stay adopters). Let $N$ be the total population. For now all of it is willing to adopt, so

$$
N = P + A .
$$

The accumulation equations, in the integral form that the recitation uses for Vensim, are

$$
A(t) = A(0) + \int_0^t AR(s)\,ds, \qquad P(t) = N - A(t).
$$

In differential form $dA/dt = AR$ and $dP/dt = -AR$. The two stocks move in exact opposition, so their sum is constant. That is a built-in conservation law, and we will use it as a check on every simulation.

### Two sources of adoption

The recitation splits the adoption rate into two parts:

$$
AR = AA + AW .
$$

$AA$ is **adoption from advertising** and $AW$ is **adoption from word of mouth**. Each has its own causes, drawn on the diagram as arrows with signs.

**Advertising.** The diagram shows advertising effectiveness $a$ and the stock of potential adopters $P$ both feeding $AA$, with a plus sign on each arrow. The simplest equation that respects those arrows is a proportion:

$$
AA = a\,P .
$$

$a$ is the fraction of potential adopters who are converted by advertising per unit time, so its units are 1/year (Assignment 4's calibration table lists "Advertising Effectiveness, a (1/year)"). If $a = 0.02$ per year, then each year advertising alone converts 2 percent of those who have not yet adopted.

**Word of mouth.** The diagram shows $AW$ driven by the potential adopters $P$, by the adoption fraction $i$, and by the *probability of contact with adopters* $PCA$, which in turn depends on the number of adopters $A$ (plus sign) and the total population $N$ (minus sign); $PCA$ and the social contacts together set the contacts with adopters $CA$. We derive the equation carefully in Section 10.3. The result is

$$
AW = c\,i\,P\,\frac{A}{N}.
$$

> **Key idea: the Bass model as a stock-and-flow system**
>
> $P$ and $A$ are stocks; $AR = AA + AW$ is the only flow, taking people from $P$ to $A$. With all of the population willing,
>
> $dA/dt = AR = aP + c\,i\,P\,A/N$, with $P = N - A$.

A word about sources. The recitation's diagram fixes the *structure* (which variables influence which, and with what sign). The extracted slides do not print the algebraic equations for $AA$ and $AW$ as text; the forms above are the standard ones that match every arrow of the diagram, and the same forms are the standard Bass equations in Sterman's *Business Dynamics* (Chapter 9), which Assignment 4 requires as reading. Where the assignment states a quantity in words (the adoption fraction $i$ is "the fraction of potential adopters coming into contact with an adopter who then adopt"; the word-of-mouth term depends on the product of contact rate $c$ and $i$), the equations follow it.

### The three loops

Look at the diagram as a loop-finder. $A$ rises when adoption occurs. A larger $A$ raises the probability of contact with adopters. That raises word-of-mouth adoption, which raises the adoption rate, which raises $A$ further. This is one **reinforcing loop**, labelled R and named Word of Mouth.

There are two **balancing loops**, both labelled B and named Market Saturation. In the first, a higher adoption rate lowers $P$ (the arrow from $AR$ to $P$ is an outflow), and a lower $P$ lowers adoption from advertising, which lowers $AR$. In the second, the same fall in $P$ lowers adoption from word of mouth. Each loop counteracts a rise in $AR$ by using up the people who could still adopt.

<!-- visual:f10-1 -->

The figure shows the stocks, the flow, the two adoption sources and the loops. Notice that $P$ appears in both adoption terms, so every adoption, from either source, drains the supply that feeds both. Notice also that only the word-of-mouth term depends on $A$. Advertising alone has no reinforcing loop. If $c\,i = 0$, the model contains only the Market Saturation loop through advertising: the adoption rate is largest at the start and decays smoothly, and $A$ makes an exponential approach to $N$, not an S.

### A first numerical look

> **Worked example 10.1: one instant in a diffusion**
>
> A market has $N = 100$ million households. Advertising effectiveness is $a = 0.02$ per year. Each potential adopter has $c = 10$ social contacts per year and a fraction $i = 0.05$ of contacts with an adopter leads to adoption. The model has just reached $A = 20$ million adopters.
>
> $P = N - A = 80$ million. Advertising: $AA = aP = 0.02 \times 80 = 1.6$ million households per year.
>
> Word of mouth: the fraction of contacts that are with adopters is $A/N = 0.2$, so $AW = c\,i\,P\,(A/N) = 10 \times 0.05 \times 80 \times 0.2 = 8.0$ million per year.
>
> Total: $AR = 1.6 + 8.0 = 9.6$ million per year. Word of mouth already supplies five times as much adoption as advertising. Units: (1/year) times (million households) gives million households per year. Consistent.

This one number already shows the point of the whole chapter. At $A = 0$ word of mouth contributes nothing (nobody to talk to), so $AR(0) = aN = 2$ million per year, all advertising. At $A = 20$ the rate is 9.6. Section 10.4 will show it climbs for a while longer and then falls.

## 10.3 Word of mouth: three factors in a product

### The real problem

How many adoptions does word of mouth produce in a year? Conversation is a social process, and we need a formula that is simple, uses quantities someone could estimate, and has the right limits: zero when nobody has adopted, and zero when nobody is left to persuade.

### Reasoning in three steps

Take one year and one potential adopter.

1. **Contacts.** The person has a **social contact rate** $c$ contacts per year (units: 1/year; each contact is with one person).
2. **Probability that a contact is with an adopter.** If contacts are spread at random over the whole population, the chance that any one of them is with an adopter is the share of adopters, $PCA = A/N$ (dimensionless). The recitation's diagram labels this variable "Probability of Contact with Adopters", with an arrow from the adopters $A$ (plus sign) and an arrow from total population $N$ (minus sign): more adopters raise the chance, while a bigger total population dilutes the chance of meeting an adopter. $PCA$ then feeds, with the social contacts, into the contacts with adopters $CA$.
3. **Success.** A fraction $i$ of contacts with adopters leads to adoption: the **adoption fraction** (dimensionless).

Multiply: one potential adopter adopts through word of mouth at the rate $c \times PCA \times i = c\,i\,A/N$ per year. There are $P$ potential adopters, so

$$
AW = \underbrace{c}_{\text{contacts/yr}}\ \times\ \underbrace{\frac{A}{N}}_{\text{prob. contact is an adopter}}\ \times\ \underbrace{i}_{\text{adoption fraction}}\ \times\ P .
$$

The chain of contacts in the diagram, social contacts $SC = cP$, contacts with adopters $CA = SC \cdot PCA = c P A/N$, then $AW = i\,CA$, gives the same equation in three small steps. Writing it that way is good modelling practice because every intermediate variable has a meaning and units (contacts per year, then adopter-contacts per year, then households per year).

### Only the product $c\,i$ matters

Assignment 4 makes a remark that is easy to skim and valuable to understand: adoption from word of mouth "depends on the product of the social contact rate, c, and adoption fraction, i, so only their product matters". The equation shows why. Define the **word-of-mouth strength** $q = c\,i$ (units 1/year). Then

$$
AW = q\,P\,\frac{A}{N},
$$

and $c$ and $i$ never appear separately. A population with 10 contacts a year and a 5 percent adoption fraction behaves identically to one with 5 contacts and a 10 percent fraction. This is why the assignment leaves $c$ at its base value and calibrates only $i$: two parameters that cannot be told apart from data should not both be estimated. Chapter 5 used the same $q = ic$. (Chapter 5 wrote $F$ for the adopted fraction $A/N$; from here on that fraction is $x$, because Chapter 11 reserves $F$ for fixed costs.)

So the full equation, with $q = c\,i$, is

$$
AR = aP + q\,\frac{A}{N}\,P = \Big(a + q\,\frac{A}{N}\Big)\,P .
$$

The bracket is a **fractional adoption rate**: the fraction of potential adopters who adopt per year. Advertising contributes the constant $a$; word of mouth contributes $q A/N$, which grows in proportion to the adopter share. This factorisation is the key to Sections 10.4 and 10.5.

### Where the analogy with an epidemic helps, and where it fails

Compare Chapter 3. In the SI epidemic, the infection rate is $\beta\,(S/N)\,I$: contacts, times the chance that the contact is with an infectious person, times the probability of transmission. Word of mouth is the same structure with *adopters* in place of the infectious and *potential adopters* in place of the susceptible. An idea or a product spreads like an infection, which is why the two models share the S-shape.

The analogy fails in two places. First, the epidemic has no counterpart of advertising: no outside source that moves susceptibles without contact (the term $aP$ in our model is a source that works even when $A = 0$). Second, in an epidemic the infected usually recover or die and leave the infectious stock, while here adopters stay in $A$. Products do wear out, but that happens in the installed base of Chapter 9, not in the adoption stock.

### Assumptions and limits

The word-of-mouth formula assumes well-mixed contact: every household is equally likely to meet every other. Real networks have neighbourhoods and influencers. It assumes that contacts and the adoption fraction are constant over time. It assumes that adopters do not stop talking and do not abandon the product. These are strong assumptions, and the assignment later asks you to list the model's most important limitations (part E); the simplest model is a starting point, not a forecast.

## 10.4 Solving the Bass model: the shape of the S

### The real problem

Simulation gives numbers for one choice of parameters. An exact solution tells us how the shape depends on $a$ and $q$ for *every* choice, and lets us ask questions such as "when is the adoption rate largest?" in one line.

### Setting up

Let $x = A/N$ be the **adopter share**, dimensionless, between 0 and 1. Divide $dA/dt = (a + qA/N)(N - A)$ by $N$:

$$
\frac{dx}{dt} = (a + q\,x)(1 - x), \qquad x(0) = x_0 .
$$

Assume $a > 0$ so that $x$ can leave 0, and $0 \le x_0 < 1$. Both factors are positive for $0 \le x < 1$, so $x$ increases and approaches 1 (at $x = 1$ the rate is zero). The population size $N$ has disappeared: the *shape* of the diffusion is the same for 100 million households as for 1000.

### Separating variables

Rewrite as $\dfrac{dx}{(a + qx)(1 - x)} = dt$ and split the left side by partial fractions. Claim:

$$
\frac{1}{(a + qx)(1 - x)} = \frac{1}{a + q}\left[\frac{q}{a + qx} + \frac{1}{1 - x}\right].
$$

Check: put the bracket over a common denominator, $\dfrac{q(1 - x) + (a + qx)}{(a + qx)(1 - x)} = \dfrac{a + q}{(a + qx)(1 - x)}$. The $qx$ terms cancel and the numerator is $a + q$, so dividing by $a + q$ gives the claim. Integrate both sides. Since $\int q/(a + qx)\,dx = \ln(a + qx)$ and $\int dx/(1 - x) = -\ln(1 - x)$ (for $x < 1$),

$$
\frac{1}{a + q}\Big[\ln(a + qx) - \ln(1 - x)\Big] = t + C .
$$

Multiply by $a + q$ and exponentiate:

$$
\frac{a + qx}{1 - x} = K\,e^{(a + q)t}, \qquad K = \frac{a + q\,x_0}{1 - x_0}.
$$

The constant $K$ is fixed by $t = 0$, where the left side is $(a + qx_0)/(1 - x_0)$. Now solve for $x$: multiply out, $a + qx = KE - KEx$ with $E = e^{(a+q)t}$, so $x(q + KE) = KE - a$, and

$$
x(t) = \frac{K\,e^{(a+q)t} - a}{q + K\,e^{(a+q)t}} .
$$

For the usual start $x_0 = 0$ we have $K = a$ and

$$
\boxed{\;x(t) = \frac{1 - e^{-(a+q)t}}{1 + \dfrac{q}{a}\,e^{-(a+q)t}}\;}
$$

(divide numerator and denominator by $a\,e^{(a+q)t}$). Check the ends. At $t = 0$: $x = 0$. As $t \to \infty$ the exponentials vanish and $x \to 1$: every household eventually adopts, which is the carrying capacity $N$.

### The logistic limit

If advertising is switched off, $a \to 0$, and the solution with $x_0 > 0$ becomes the logistic function you met in Chapters 3 and 5. Indeed with $a = 0$, $K = q x_0/(1 - x_0)$ and

$$
x(t) = \frac{x_0 e^{qt}}{1 - x_0 + x_0 e^{qt}} = \frac{1}{1 + \Big(\dfrac{1}{x_0} - 1\Big)e^{-qt}} .
$$

So the Bass model is a logistic with a tail: advertising lifts the curve off zero at the start, and word of mouth does the rest.

> **Worked example 10.2: the base case in numbers**
>
> Take $N = 100$ million households, $a = 0.02$ per year, $q = 0.5$ per year ($c = 10$, $i = 0.05$), $A(0) = 0$. Then $a + q = 0.52$ and $q/a = 25$:
>
> $A(t) = 100\,(1 - e^{-0.52t})/(1 + 25\,e^{-0.52t})$.
>
> At $t = 2$: $e^{-1.04} = 0.35345$, so $A = 100 \times 0.64655/(1 + 8.8363) = 6.57$ million. At $t = 4$: $e^{-2.08} = 0.12493$, $A = 100 \times 0.87507/(1 + 3.1232) = 21.22$ million. At $t = 6$: 45.43; at $t = 8$: 70.81; at $t = 10$: 87.40; at $t = 15$: 98.95; at $t = 20$: 99.92 million.
>
> The first two years produce 6.6 million adopters, the following two years 14.7 million, the two after 24.2 million: the increments grow. Then the increments shrink: from year 8 to year 10 only 16.6 million, from 12 to 14 less than 4 million.

<!-- visual:f10-2 -->

The figure shows this simulation as four curves on a common time axis. The top panel is the adopter stock $A(t)$, the S. The lower panel is the adoption rate $AR(t)$ with its two parts. Notice that the S is steepest exactly where the rate has its peak, and that the rate curve is a hump, not an S. A stock that follows an S has a flow that follows a hump: the derivative of an S is a bell. Chapter 7 gave the general reason: the flow is the slope of the stock.

### Time to reach a given share

Solving $(a + qx)/(1 - x) = K e^{(a+q)t}$ for $t$ gives

$$
t(x) = \frac{1}{a + q}\ln\frac{a + q\,x}{(1 - x)\,K}.
$$

With $x_0 = 0$ and $K = a$: the time to reach a share of 50 percent is $\ln\big((a + q/2)/(a/2)\big)/(a+q)$. For the base case, $\ln(0.27/0.01)/0.52 = \ln 27/0.52 = 6.34$ years. The time to 90 percent is $\ln\big((0.02 + 0.45)/(0.1 \times 0.02)\big)/0.52 = \ln 235/0.52 = 10.50$ years, and to 99 percent $15.10$ years. Notice the asymmetry: going from 90 to 99 percent takes 4.6 years, longer than the 40 points from 10 to 50 percent (3.7 years). Saturation is slow because only a few potential adopters remain to be found.

### Accuracy of the simulation

A Vensim simulation does not use this formula; it integrates with Euler steps (Chapter 2). With $\Delta t = 0.0625$ years (1/16 year), Euler gives $A(6) = 44.63$ against the exact 45.43, and $A(10) = 87.20$ against 87.40. Euler uses the rate at the start of each step. While the rate is rising (before about $t = 6.2$, Section 10.5) that is lower than the average over the step, so Euler falls behind; after the peak the rate is falling, the start-of-step rate is too high, and Euler slowly catches up. That is why the gap is 0.80 at $t = 6$ but only 0.19 at $t = 10$ (by $t = 15$ Euler is slightly ahead, 98.97 against 98.95). The error shrinks with $\Delta t$ and is a small price for models too complicated to solve by hand. Section 10.8's simulations use the same step.

## 10.5 The shift in loop dominance, made precise

### The real problem

"Loop dominance shifts from reinforcing to balancing" is a verbal statement. Can we find, in the equations, the moment at which it happens, and show that it coincides with something visible on the graph?

### Intuition

Imagine one more household has adopted. Two things happen to the adoption rate. It goes *up*, because there is one more person for potential adopters to meet (the Word of Mouth loop). It goes *down*, because there is one fewer potential adopter left to adopt (the two Market Saturation loops). The sign of the net effect says which kind of loop is in control. The analogy is a bank balance with a deposit and a withdrawal: whichever is larger decides the direction. The analogy fails in one respect: these are not two flows into a stock but two effects on a single flow, so they must be added as slopes, not as amounts.

### Definition: the slope of the rate with respect to the stock

Write the adoption rate as a function of the stock, $AR(A) = (a + qA/N)(N - A)$. The rate of change of $AR$ with respect to $A$ is its derivative. Use the product rule on the two factors:

$$
\frac{dAR}{dA} = \underbrace{\frac{q}{N}\,(N - A)}_{\text{reinforcing: more adopters, more contacts}}\ \ \underbrace{-\ \Big(a + q\frac{A}{N}\Big)}_{\text{balancing: fewer potential adopters}} .
$$

The first term, $q P/N$, is the effect of the Word of Mouth loop: one more adopter raises the word-of-mouth adoption of every one of the $P$ potential adopters by $q/N$. It is positive. The second term, $-(a + qA/N)$, is the effect of the Market Saturation loops: one fewer potential adopter loses its fractional adoption rate $a + qA/N$. It is negative. These two terms are the **local loop gains**: how much a unit change in $A$ feeds back to the flow that changes $A$ through each loop. (Chapter 5 gave only the sign of a loop; the gain also measures its strength at the current state.)

Simplifying, with $x = A/N$,

$$
\frac{dAR}{dA} = q(1 - x) - a - q x = q - a - 2q\,x .
$$

> **Key idea: dominance condition**
>
> The reinforcing loop dominates when $q(1 - x) > a + qx$, that is when $x < x^\ast = \dfrac{q - a}{2q}$. The balancing loops dominate when $x > x^\ast$. At $x = x^\ast$ the two are exactly equal and $dAR/dA = 0$.

### Why $x^\ast$ is also the peak of the adoption rate

While the share is below $x^\ast$, the slope $dAR/dA$ is positive: adopting makes adoption faster, and the rate $AR$ rises as $A$ grows (and $A$ grows with time, so $AR$ rises with time). Once $x > x^\ast$ the slope is negative and $AR$ falls. The adoption rate therefore peaks exactly at the moment the dominant loop changes. This is the formal content of the course's sentence: reinforcing feedback produces growth, then dominance shifts to balancing feedback. It requires $q > a$ so that $x^\ast > 0$; if $q \le a$, even at $x = 0$ the reinforcing gain $q$ does not exceed the balancing gain $a$, and as $x$ grows the reinforcing gain only falls and the balancing gain only rises, so there is no reinforcing phase (Exercise 10.15).

The peak time follows from the closed form of Section 10.4. Set $x(t) = x^\ast$, with $x_0 = 0$ so that $K = a$:

$$
\frac{a + q x^\ast}{1 - x^\ast} = a\,e^{(a+q)t^\ast}.
$$

Compute both sides: $a + qx^\ast = a + (q - a)/2 = (a + q)/2$ and $1 - x^\ast = (q + a)/(2q)$, so the left side is $q$. Hence $e^{(a+q)t^\ast} = q/a$ and

$$
t^\ast = \frac{\ln(q/a)}{a + q}.
$$

At that moment the adoption rate is $AR(t^\ast) = (a + q x^\ast)(N - A^\ast) = \dfrac{a + q}{2}\cdot N\,\dfrac{a + q}{2q} = \dfrac{(a+q)^2 N}{4q}$.

> **Worked example 10.3: where the dominance changes, base case**
>
> $N = 100$, $a = 0.02$, $q = 0.5$. Then $x^\ast = 0.48/1.0 = 0.48$, so $A^\ast = 48$ million households. $t^\ast = \ln 25/0.52 = 3.2189/0.52 = 6.19$ years. Peak rate $AR^\ast = 0.52^2 \times 100/(4 \times 0.5) = 27.04/2 = 13.52$ million households per year.
>
> Check by direct evaluation at $A = 48$: $P = 52$, $AA = 0.02 \times 52 = 1.04$, $AW = 0.5 \times 52 \times 0.48 = 12.48$, total $13.52$. Check the loop gains at three shares. At $x = 0.1$: reinforcing $q(1 - x) = 0.45$, balancing $a + qx = 0.07$, net $+0.38$ per year. At $x = 0.48$: $0.26$ and $0.26$, net 0. At $x = 0.9$: $0.05$ and $0.47$, net $-0.42$.
>
> Also, word of mouth overtakes advertising as the larger source of adoption when $qA/N = a$, i.e. $x = a/q = 0.04$, which happens at $t = 1.41$ years, well before the dominance shift. At the peak, advertising supplies only $1.04/13.52 = 7.7$ percent of adoption.

Two warnings. First, "dominance" in a nonlinear system is a statement about *local* slopes, not about the sizes of the flows; word of mouth is the larger source of adoption long before the reinforcing loop stops dominating. Second, the peak of the rate is not the end of the diffusion: in the base case 48 million households have adopted at the peak, and the other 52 million adopt during the long balancing phase.

### A simulation check

An Euler simulation with $\Delta t = 0.0625$ years finds its peak adoption rate at $t = 6.25$ (13.52 million per year), within one step of the exact $6.19$, because the model has the same structure and only the integration is approximate. The stock-flow conservation holds exactly at every step: $P + A = N$ to machine precision, since each step moves the same quantity out of one stock and into the other.

### Experiment: the Bass explorer

Interactive 10-1 lets you change $a$, $q$ and $N$ and watch the S-curve, the adoption rate and the two loop gains. Before moving anything, predict: if you halve advertising effectiveness $a$, does the peak of the adoption rate move earlier or later, and does its height change? (Use $t^\ast$ and $AR^\ast$.) Then set $q \le a$ and look at where the dominance marker goes.

<!-- visual:i10-1 -->

## 10.6 The modified Bass model: a changing willing population

### The real problem

The Bass model assumes everyone in the market will eventually adopt. The data of Assignment 4 contradict that. At nearly \$2500 per unit in 1975 "few households were willing or able to buy" a VCR, while at \$250 "most households were willing and able to do so". The *ultimate* market is not a fixed number but moves with the price (and, in principle, with features, functionality and other attributes). If you model the 1975 market as 100 percent willing, you overstate early demand; if you freeze the willing share at its final value, you get the wrong shape of the curve.

### Partitioning the population

The assignment's fix is to split the total population $N$ into three **non-overlapping** groups: Adopters $A$, Potential Adopters $P$, and those **not willing to adopt**. The first two together are the **population willing to adopt**, $M$. The recitation draws the three as a bar divided by two movable lines:

$$
N = A + P + (N - M), \qquad M = A + P .
$$

The population willing to adopt consists of those who have already adopted plus those who would be willing if aware of the product, the potential adopters. The lines between the groups move. Adoption moves the first line (from $P$ to $A$). A change in willingness moves the second line (between $N - M$ and $P$).

<!-- visual:f10-3 -->

In the figure, look first at the left bar: a market in which only 40 percent are willing, so a large "not willing" block sits above the willing block. In the right bar, price has fallen and the willing block has grown at the expense of the not-willing block. The new people do not appear among the adopters; they appear among the *potential* adopters, because willingness alone does not make anybody buy. They still have to hear about the product through advertising or word of mouth.

### Definition of the variables

The willing population is a fraction of the total:

$$
M = \text{FWA}\cdot N,
$$

where **FWA** is the *fraction willing to adopt* (dimensionless, between 0 and 1). The potential adopters are what is left of $M$ after subtracting the adopters:

$$
P = M - A = N\cdot \text{FWA} - A .
$$

Notice that $P$ is no longer an independent stock. Conceptually it still is a stock, but, as the assignment explains, it can be modelled as an *auxiliary* variable, because $N$ is always the sum of the three groups: $A$ and $N$ are already stocks and $M$ is computed from FWA, so the third group is fixed by the other quantities. This is a conservation law: from $N = A + P + (N - M)$ solve for $P$ and you get $P = M - A$. The recitation's equation list is

$$
\begin{aligned}
N &= \text{INTEGRAL}(\text{Net Population Increase},\ N_0)\\
A &= \text{INTEGRAL}(\text{Adoption Rate},\ \text{Initial Adopters})\\
P &= \max(0,\ M - A).
\end{aligned}
$$

Because $P$ now depends on $A$, there is a new information arrow from the adopter stock to $P$, which the assignment points out. It is not a flow: it is information, a variable calculated from a stock. Strictly, the adoption rate still takes people out of "$P$" and puts them in $A$, but the accounting is done by the identity rather than by a second stock.

### Why the MAX is there

The assignment explains the $\max(0, \cdot)$ by an **extreme condition test** (a test that pushes one input to an absurd value to see whether the model stays sensible). Suppose price is so low that FWA is near 1, enough time has passed that almost everyone has adopted, so $A \approx N$, and then the price jumps to a billion dollars. FWA falls to 0, so $M = 0$, and $M - A$ would be about $-N$: a negative number of potential adopters, which is nonsense and which would produce *negative adoption* in the equation $AR = aP + qPA/N$. The $\max$ keeps $P \ge 0$. Then $AR = 0$ and adopters stay adopters (the model has no outflow from $A$; a product that nobody uses any more is a separate matter handled by the installed base).

> **Worked example 10.4: the partition and the extreme condition**
>
> $N = 120$ million households, FWA $= 0.6$, $A = 50$ million. Then $M = 0.6 \times 120 = 72$, $P = 72 - 50 = 22$, not willing $= 120 - 72 = 48$. Check: $50 + 22 + 48 = 120$.
>
> Now let price jump so that FWA $= 0$. Then $M = 0$ and $M - A = -50$. Without the floor, $P = -50$ and with $a = 0.02$, $q = 0.5$ the adoption rate would be $aP + qPA/N = -1 + 0.5 \times (-50) \times 50/120 = -1 - 10.42 = -11.42$ million per year: adopters would un-adopt. With the floor, $P = 0$ and $AR = 0$.
>
> A subtler consequence: if FWA falls only to 0.3, so $M = 36 < A = 50$, the floor also gives $P = 0$. The market is *over-adopted* relative to willingness. Nobody new adopts until $M$ climbs above $A$ again; adopters are not removed.

## 10.7 The fraction willing: price, population growth and units

### Fraction willing to adopt as a function of price

The fraction willing depends in general on the product's overall attractiveness: price, features, functionality, how many other people have it, and other social and economic attributes. Assignment 4 simplifies: FWA depends only on price, linearly, and is bounded between 0 and 1:

$$
\text{FWA} = \max\Big(0,\ \min\Big(1,\ \frac{P_{\text{ref}} - \text{Price}}{P_{\text{ref}}}\Big)\Big).
$$

Here $P_{\text{ref}}$ is the **reference price**: the price at which FWA falls to zero. The formulation yields a linear demand function: FWA is 100 percent at price zero and falls linearly to zero as price reaches $P_{\text{ref}}$. Outside that range the bounds take over, so a price above $P_{\text{ref}}$ still gives FWA $= 0$ and a negative price (not meaningful) would give 1. Units: Price and $P_{\text{ref}}$ are in dollars per unit; the ratio is dimensionless. The reference price is one of the six parameters the assignment asks you to calibrate, which signals that it is not known from first principles.

The symbol $P_{\text{ref}}$ is written with a subscript to keep it distinct from the stock $P$ of potential adopters.

<!-- visual:f10-4 -->

The figure plots the function for a reference price of \$2500, an illustrative value of ours (the assignment leaves it to be estimated). The line falls from 1 at zero price to 0 at \$2500 and stays at 0 beyond; the dotted points mark two prices from the VCR story. Notice the flat portions at either end: they are not features of the world but the effect of the bounds, there to keep the model from producing impossible fractions.

> **Worked example 10.5: price to willing population**
>
> With $P_{\text{ref}} = 2500$ and $N = 71$ million households: at price \$2400, FWA $= 100/2500 = 0.04$, so $M = 2.84$ million households. At \$250, FWA $= 2250/2500 = 0.90$ and $M = 63.9$ million. At \$2600, FWA is $-0.04$ before bounding, so FWA $= 0$. The price at which half the population is willing is \$1250.
>
> Suppose price falls linearly from \$2400 at $t = 0$ to \$240 at $t = 20$ years, so Price $= 2400 - 108\,t$. Then FWA $= (100 + 108t)/2500$, which reaches 0.5 at $t = 1150/108 = 10.65$ years: half the population is willing after a little more than ten years, although only 4 percent were willing at the start.

### Growth of the population

Over the VCR's life, from 1975 through the mid-1990s, the number of US households grew from about 71 million to about 100 million, an average rate of about 1.6 percent per year. The assignment asks you to add this to the model: a parameter **Fractional Net Population Increase Rate** $g = 0.016$ per year, and an equation for **Net Population Increase** so that $N$ grows at rate $g$:

$$
\text{Net Population Increase} = g\,N, \qquad \frac{dN}{dt} = g\,N .
$$

Units: $g$ is 1/year, $N$ in households, so the flow is households per year. The solution is $N(t) = N_0 e^{gt}$. With $N_0 = 71$, $N(20) = 71e^{0.32} = 97.78$ million, close to the 100 million quoted. The time to grow from 71 to 100 million at 1.6 percent per year (continuous compounding) is $\ln(100/71)/0.016 = 21.4$ years, consistent with the 1975 to mid-1990s window of the source.

Population growth interacts with the willing fraction. A larger $N$ makes $M = \text{FWA}\cdot N$ larger even at constant price, so new households are assumed to enter with the same willingness as everyone else and appear in the potential adopter group when FWA is positive. It also dilutes word of mouth slightly, because $A/N$ is the adopter share.

### Households versus persons

The assignment chooses the unit for $P$ and $A$ deliberately: **households**, not persons. Each household might want to purchase a VCR; a family would typically own one, even with many people. With persons the model would count a family of four as four potential adopters and overstate the market (and the sales) by roughly the household size. The lesson is general: the unit of the stock should be the unit of the *decision*. Adoption is measured in households per year, while purchases (Chapter 9) are units per year, because a household may own or replace more than one.

## 10.8 The modified model in action

We now put the pieces together and simulate. The model, with Euler steps $\Delta t = 0.0625$ years, is

$$
\begin{aligned}
\text{Price}(t) &= \max(240,\ 2400 - 108\,t)\\
\text{FWA} &= \max\!\big(0, \min(1, (P_{\text{ref}} - \text{Price})/P_{\text{ref}})\big)\\
M &= \text{FWA}\cdot N, \qquad P = \max(0,\ M - A)\\
AR &= aP + q\,P\,A/N\\
\frac{dA}{dt} &= AR, \qquad \frac{dN}{dt} = gN .
\end{aligned}
$$

with $P_{\text{ref}} = 2500$, $a = 0.02$ per year, $q = 0.5$ per year, $g = 0.016$ per year, $N_0 = 71$ million households and $A(0) = 0$. The price path is the ramp suggested by the assignment's own test (a ramp fall in price through the Override feature) but with numbers of our own: a fall to \$240, after which price stays flat. Everything here is illustrative; it is not calibrated to VCR data, which is part C of the assignment.

The table gives selected values (millions of households, rates in millions per year).

| Year | Price (\$) | FWA | N | M | A | P | AR |
|---|---|---|---|---|---|---|---|
| 0 | 2400 | 0.040 | 71.00 | 2.84 | 0.00 | 2.84 | 0.06 |
| 5 | 1860 | 0.256 | 76.91 | 19.69 | 1.25 | 18.44 | 0.52 |
| 10 | 1320 | 0.472 | 83.31 | 39.32 | 6.69 | 32.63 | 1.96 |
| 15 | 780 | 0.688 | 90.25 | 62.09 | 25.11 | 36.98 | 5.88 |
| 20 | 240 | 0.904 | 97.76 | 88.38 | 63.50 | 24.88 | 8.58 |
| 25 | 240 | 0.904 | 105.90 | 95.73 | 89.47 | 6.26 | 2.77 |
| 30 | 240 | 0.904 | 114.71 | 103.70 | 99.86 | 3.84 | 1.75 |

<!-- visual:f10-5 -->

The figure shows the three populations as stacked bands over time, with the adopters at the bottom. Notice four things.

1. **Adoption lags willingness.** At year 10 almost half the population is willing, but only 6.7 million of 83 million households have adopted. Willing but unaware households pile up in $P$ (32.6 million), waiting for word of mouth to reach them. The potential-adopter pool keeps growing until about year 14 (a peak of 37.5 million at $t \approx 13.8$) and only then begins to be drained.
2. **The peak adoption rate comes late.** It occurs at about $t = 19.75$ years at about 8.58 million households per year, just before the price stops falling. While price is falling, the willing population keeps growing, so the pool that the balancing loop drains is continually refilled.
3. **The balancing loop wins afterwards.** From year 20 the price is flat. $P$ falls from 24.9 to 6.3 million by year 25. The remaining adopters come slowly, because $A$ approaches $M$ from below.
4. **Population growth keeps the market moving.** Even at year 30 the rate is 1.75 million per year, since $N$ and with it $M$ keep growing at 1.6 percent per year. Without growth the rate would approach zero faster. Adopters at year 30 are 99.86 against $M = 103.70$.

The comparison with Section 10.5 is the lesson of the model. In the simple Bass model the shift in loop dominance occurs at a fixed share, $x^\ast = (q - a)/(2q)$ of a fixed market. In the modified model the denominator moves: the "ceiling" $M(t)$ rises with falling price and population growth, so the balancing loop is repeatedly *postponed*. What an observer sees as one S-curve is a sequence of local saturations of a moving carrying capacity. A fixed-ceiling Bass model cannot produce a second rise in the adoption rate by itself (its $AR(A)$ is a single hump and $A$ only grows); a moving ceiling can, for example after a later price cut. (The full VCR model of the assignment also has replacement purchases, which are a separate part of the story.)

> **Worked example 10.6: two Euler steps of the modified model**
>
> Start at $t = 10$ with the values from the table: $N = 83.31$, $A = 6.69$, price \$1320, FWA $= 0.472$. Then $M = 39.32$, $P = 32.63$, $AR = 0.02 \times 32.63 + 0.5 \times 32.63 \times 6.69/83.31 = 0.653 + 1.310 = 1.963$. One Euler step of $\Delta t = 1$ year would give $A(11) = 8.65$ and $N(11) = 83.31 \times 1.016 = 84.64$ (using the simple Euler update $N + gN\Delta t$). At $t = 11$ the price is \$1212, FWA $= 0.5152$, $M = 43.61$, $P = 34.96$.
>
> Compare with the table: the 0.0625 year step gives $A(11) = 8.91$ by Euler, higher than the 8.65 of the single large step because the rate is rising during the year and the large step uses the rate from the start. The 1.0 year step is too coarse for a model whose rates change this fast; the difference illustrates why the steps of Chapter 2 should be small compared with the time constants of the model.

### Experiment: modified Bass explorer

Interactive 10-2 lets you change the price end point, the reference price, the word-of-mouth strength and the population growth, and watch the three groups respond. Before touching it, predict the following: if you double $q$ (stronger word of mouth) keeping everything else fixed, will the adoption rate peak earlier, higher, or both? Then try it. Setting $g = 0$ and a constant price (with $A(0) \le M$) gives a Bass model with the smaller market $M = \text{FWA}\cdot N$, but with a weaker word-of-mouth strength: $AR = (a + qA/N)(M - A) = \big(a + (q\,\text{FWA})\,A/M\big)(M - A)$, so the effective strength is $q\,\text{FWA}$, because a potential adopter meets adopters in proportion to $A/N$, not $A/M$ (the unwilling still take up contacts). Setting also $P_{\text{ref}}$ very large makes FWA approach 1 and recovers the full Bass model of Section 10.2.

<!-- visual:i10-2 -->

## 10.9 Network externalities, complementarities and path dependence

The course schedule lists "Growth Strategies: Network externalities, complementarities, and path dependence" as Session 9 and the readings point to Chapter 10 of *Business Dynamics*. The extracted materials of this course contain only the title and the reading assignment of that session, no notes or equations. What follows is therefore **beyond the course**: a short, clearly marked author-built interpretation of what the Bass structure suggests, not a summary of what was taught.

In the model above the fraction willing depends on price only. For many products the attractiveness depends also on *how many others own it*. A telephone is worthless if nobody else has one. Such an effect is called a **network externality**: each additional user raises the value for all other users. In Assignment 4's own phrasing, the attractiveness of the product "may depend on price, features, functionality, how many other people have it". Written as a modification of FWA, one could make FWA depend on the adopter share $A/N$ as well as on price. Then a rise in $A$ raises FWA, which raises $M$ and so raises $P$, which raises adoption, which raises $A$: a **new reinforcing loop** on top of Word of Mouth.

The new loop can be strong enough to change the picture: if at low $A$ the willing population is below $A$ there is no potential adopter and no adoption (the max floor of Section 10.6), so a product can sit at nearly zero forever, while a push that gets $A$ past a threshold lets the loop take off. The outcome then depends on the early history: a *path-dependent* system. **Complementarities** (more software raises the value of more VCRs, which raises the production of software) work through similar loops linking two stocks. The aim of such a section in the course is to let you recognise a loop that makes the carrying capacity itself grow with the stock. We leave the quantitative treatment to the course reading and to Exercise 10.16.

## 10.10 Exercises

1. **(Concept)** In the Bass diagram, name the stocks, the flow, the three feedback loops and their polarity. Which loop has no counterpart in the advertising pathway? What would the behaviour be if $c\,i = 0$?
2. **(Computation)** With $N = 100$ million households, $a = 0.02$ per year, $c = 10$ per year and $i = 0.05$, compute $AA$, $AW$ and $AR$ when $A = 20$ million. Then check the units.
3. **(Concept)** Population A has $c = 10$ contacts per year and $i = 0.05$; population B has $c = 5$ and $i = 0.10$, same $a$ and $N$. Show that they diffuse identically. Why does Assignment 4 calibrate $i$ but leave $c$ fixed?
4. **(Computation)** For $N = 200$, $a = 0.05$, $q = 0.4$, $A(0) = 0$: find the peak time $t^\ast$, the number of adopters at the peak and the peak adoption rate.
5. **(Proof)** Assume $q > a > 0$. Show that $AR(A) = (a + qA/N)(N - A)$ is maximised at $A^\ast = N(q - a)/(2q)$ and that the maximum equals $(a + q)^2N/(4q)$.
6. **(Computation)** For $a = 0.04$, $q = 1$ per year, compute $t^\ast$ and the share of adopters at the peak. How many times larger is the maximum adoption rate than the initial rate $aN$?
7. **(Computation)** In the base case of Section 10.4 find the time it takes for the share of adopters to go from 10 percent to 90 percent.
8. **(Proof)** Show that with $a = 0$ and $x_0 > 0$ the Bass solution reduces to the logistic function $x = 1/(1 + (1/x_0 - 1)e^{-qt})$.
9. **(Computation)** Households grow at 1.6 percent per year from 71 million. Find $N(20)$ and the time to reach 100 million.
10. **(Computation)** With $P_{\text{ref}} = 2500$, find FWA at \$250 and at \$2600, and the price at which FWA is 0.5. If $N = 71$ million, what is $M$ at \$250?
11. **(Computation)** Using the base case ($N = 100$, $a = 0.02$, $q = 0.5$, $A(0) = 10$) carry out two Euler steps with $\Delta t = 1$ year and compare with the exact solution of Section 10.4 with $x_0 = 0.1$.
12. **(Application)** A market has $N = 100$, $A = 95$ and FWA suddenly drops from 1 to 0. With $a = 0.02$, $q = 0.5$ compute the adoption rate with and without the $\max(0,\cdot)$ floor. Which is sensible, and why?
13. **(Concept)** In the modified model, $N = 120$, FWA $= 0.6$, $A = 50$. Give $M$, $P$ and the not-willing population, and explain why the potential adopters are an auxiliary variable rather than a stock.
14. **(Application)** With the price path of Worked example 10.5 ($P_{\text{ref}} = 2500$, Price $= 2400 - 108t$), find the year when FWA first reaches 0.8 and the corresponding $M$ if $N = 71 e^{0.016t}$.
15. **(Proof)** Show that if $q \le a$ the adoption rate $AR(A)$ is strictly decreasing for all $A \ge 0$, so there is no reinforcing phase. For $a = 0.5$, $q = 0.3$, $N = 100$, compare $AR$ at $A = 0$ and at $A = 50$.
16. **(Concept)** Describe how adding a network-externality effect to FWA changes the loop structure, and explain in words why this can produce a threshold below which a product never takes off. (Beyond the course.)

### Solutions

> **Solution 10.1**
>
> Stocks: Potential Adopters $P$ and Adopters $A$. Flow: Adoption Rate $AR$ from $P$ to $A$. Loops: one reinforcing loop, Word of Mouth ($A \to$ probability of contact with adopters $\to CA \to AW \to AR \to A$, all arrows positive); two balancing loops, both Market Saturation. The first is $AR \to P$ (negative), $P \to AA$ (positive), $AA \to AR$ (positive); the second is $AR \to P$ (negative), $P \to$ social contacts $\to CA \to AW$ (all positive), $AW \to AR$ (positive). Each has exactly one negative link, an odd number, so each is balancing.
>
> Advertising has no reinforcing loop: $AA = aP$ does not depend on $A$. If $c\,i = 0$, then $AW = 0$ and $dA/dt = a(N - A)$: exponential approach to $N$ with time constant $1/a$, no S-shape (the rate is highest at the start and falls).

> **Solution 10.2**
>
> $P = 100 - 20 = 80$. $AA = 0.02 \times 80 = 1.6$. $AW = c\,i\,P\,A/N = 10 \times 0.05 \times 80 \times 0.2 = 8.0$. $AR = 9.6$ million households per year.
>
> Units: $a$ (1/year) $\times$ $P$ (million households) = million households/year. $c$ (1/year) $\times$ $i$ (dimensionless) $\times$ $P$ $\times$ $A/N$ (dimensionless) = million households/year. Both terms have the units of $AR$.

> **Solution 10.3**
>
> $q = ci$. Population A: $q = 10 \times 0.05 = 0.5$. Population B: $5 \times 0.10 = 0.5$. Since $AW = qPA/N$ only involves $q$, the equations of A and B are identical, so are all their trajectories.
>
> The data can only identify $q$, not $c$ and $i$ separately; estimating both would be an ill-posed problem with infinitely many solutions. Hence the assignment fixes $c$ at its base value and estimates $i$.

> **Solution 10.4**
>
> $t^\ast = \ln(q/a)/(a + q) = \ln 8/0.45 = 2.0794/0.45 = 4.62$ years. $A^\ast = N(q - a)/(2q) = 200 \times 0.35/0.8 = 87.5$. Peak rate $= (0.45)^2 \times 200/(4 \times 0.4) = 0.2025 \times 200/1.6 = 25.31$ per year.
>
> Check at $A = 87.5$: $P = 112.5$, $AR = (0.05 + 0.4 \times 0.4375) \times 112.5 = 0.225 \times 112.5 = 25.31$.

> **Solution 10.5**
>
> $AR(A) = (a + qA/N)(N - A)$ is a quadratic in $A$ with leading coefficient $-q/N < 0$ (expand: $aN + (q - a)A - qA^2/N$), so it has a single maximum where $dAR/dA = q - a - 2qA/N = 0$, i.e. at $A^\ast = N(q - a)/(2q)$. The hypothesis $q > a$ makes $0 < A^\ast < N/2$, so the maximum lies inside the meaningful range $0 \le A \le N$. (Derivation of the derivative: Section 10.5.) At $A^\ast$ the first factor is $a + (q - a)/2 = (a + q)/2$ and the second is $N - A^\ast = N(2q - q + a)/(2q) = N(q + a)/(2q)$. The product is $(a + q)^2N/(4q)$. Numerical check with $N = 100$, $a = 0.02$, $q = 0.5$: $A^\ast = 48$, maximum $13.52$.

> **Solution 10.6**
>
> $t^\ast = \ln(1/0.04)/1.04 = \ln 25/1.04 = 3.2189/1.04 = 3.10$ years. Share at peak: $(q - a)/(2q) = 0.96/2 = 0.48$. Peak rate $= (1.04)^2 N/4 = 0.2704\,N$; the initial rate is $0.04\,N$. The ratio is $0.2704/0.04 = 6.76$.

> **Solution 10.7**
>
> $t(x) = \ln\big((a + qx)/((1 - x)a)\big)/(a + q)$. $t(0.1) = \ln(0.07/(0.9 \times 0.02))/0.52 = \ln 3.889/0.52 = 2.61$. $t(0.9) = \ln(0.47/(0.1 \times 0.02))/0.52 = \ln 235/0.52 = 10.50$. The difference is $7.89$ years.

> **Solution 10.8**
>
> With $a = 0$: $K = q x_0/(1 - x_0)$ and $x = (KE - 0)/(q + KE)$, $E = e^{qt}$. Substituting, $x = \dfrac{q x_0 E/(1 - x_0)}{q + q x_0 E/(1 - x_0)} = \dfrac{x_0 E}{(1 - x_0) + x_0 E}$. Divide numerator and denominator by $x_0 E$: $x = 1/\big(1 + (1 - x_0)e^{-qt}/x_0\big) = 1/\big(1 + (1/x_0 - 1)e^{-qt}\big)$.

> **Solution 10.9**
>
> $N(20) = 71 e^{0.016 \times 20} = 71 e^{0.32} = 71 \times 1.37713 = 97.78$ million. Time to 100: $\ln(100/71)/0.016 = 0.3425/0.016 = 21.41$ years.

> **Solution 10.10**
>
> At \$250: FWA $= (2500 - 250)/2500 = 0.9$. At \$2600: $(2500 - 2600)/2500 = -0.04$, bounded to 0. FWA $= 0.5$ at price $2500 \times 0.5 = \$1250$. $M = 0.9 \times 71 = 63.9$ million households.

> **Solution 10.11**
>
> Step 1: $A = 10$, $P = 90$, $AR = 0.02 \times 90 + 0.5 \times 90 \times 0.1 = 1.8 + 4.5 = 6.3$, so $A(1) = 16.3$. Step 2: $P = 83.7$, $AR = 0.02 \times 83.7 + 0.5 \times 83.7 \times 0.163 = 1.674 + 6.821 = 8.496$, so $A(2) = 24.80$.
>
> Exact: with $x_0 = 0.1$, $K = (0.02 + 0.05)/0.9 = 0.07778$. $x(1) = (K e^{0.52} - 0.02)/(0.5 + K e^{0.52})$; $e^{0.52} = 1.6820$, $K e^{0.52} = 0.13082$; $x(1) = 0.11082/0.63082 = 0.1757$, $A(1) = 17.57$. Likewise $A(2) = 27.78$. Euler with $\Delta t = 1$ undershoots (24.80 against 27.78) because the rate is rising within each step.

> **Solution 10.12**
>
> Without the floor: $M = 0$, $P = M - A = -95$; $AR = 0.02 \times (-95) + 0.5 \times (-95) \times 0.95 = -1.9 - 45.125 = -47.03$ million per year: adopters un-adopt, and the model is nonsense. With the floor: $P = \max(0, -95) = 0$ and $AR = 0$: nobody new adopts, adopters stay. The floored version is sensible; it is what the assignment's extreme-condition test is designed to guarantee.

> **Solution 10.13**
>
> $M = 0.6 \times 120 = 72$; $P = 72 - 50 = 22$; not willing $= 120 - 72 = 48$. Check $50 + 22 + 48 = 120$. $P$ can be written as an auxiliary because $N = A + P + (N - M)$ is an identity: if $N$ and $A$ are tracked and $M$ is computed from FWA, $P = M - A$ is determined, so a separate accumulation would be redundant (and could drift out of line with the identity).

> **Solution 10.14**
>
> FWA $= (100 + 108t)/2500 = 0.8$ gives $100 + 108t = 2000$, $t = 17.59$ years. $N = 71e^{0.016 \times 17.59} = 71e^{0.2815} = 71 \times 1.3252 = 94.08$ million; $M = 0.8 \times 94.08 = 75.27$ million households.

> **Solution 10.15**
>
> $dAR/dA = q - a - 2qA/N$. If $q \le a$ then $q - a \le 0$ and the term $-2qA/N \le 0$; the sum is $\le 0$ for all $A \ge 0$, and strictly negative for $A > 0$ (if $q > 0$ the term $-2qA/N$ is negative; if $q = 0$ the sum is $-a < 0$). A function whose derivative is negative everywhere except possibly at the single point $A = 0$ is strictly decreasing. Since $A$ only grows in time, $AR$ never rises: the initial rate $aN$ is the largest. For $a = 0.5$, $q = 0.3$, $N = 100$: $AR(0) = 0.5 \times 100 = 50$. At $A = 50$: $AR = (0.5 + 0.15) \times 50 = 32.5$, smaller. Reinforcing feedback never dominates, and the result is a pure saturation curve, not an S.

> **Solution 10.16**
>
> Making FWA depend on $A/N$ adds an arrow from $A$ to FWA with positive sign, then to $M$, then to $P$, then to $AR$ and back to $A$: a new reinforcing loop around the willing population. If willingness at low $A$ is low, then $M - A$ can be non-positive and the max floor gives $P = 0$ and $AR = 0$: nothing happens. Only a push (initial adopters, subsidised price) beyond a threshold makes $M > A$ and lets the reinforcing loops start. This is a threshold effect and a path dependence: the same model ends in two different places from two different starting points.

## 10.11 Summary

S-shaped growth comes from reinforcing feedback that generates growth, followed by a shift of loop dominance to balancing feedback as a population nears its carrying capacity. The Bass diffusion model makes this precise. Two stocks, Potential Adopters and Adopters, are joined by an Adoption Rate that sums adoption from advertising ($aP$) and from word of mouth ($c\,i\,P\,A/N$). Word of mouth is the product of three factors, contacts, the chance that a contact is an adopter and the adoption fraction, and only the product $q = ci$ matters. The adopter share solves $dx/dt = (a + qx)(1 - x)$, and the dominance shifts at $x^\ast = (q - a)/(2q)$, the point where the adoption rate peaks.

The modified Bass model of Assignment 4 partitions the population into adopters, potential adopters and those not willing; the willing share depends linearly on price between 0 and 1, potential adopters are $\max(0, M - A)$, and the population grows at a fractional rate. The carrying capacity then moves, and a single S-curve can be a sequence of postponed saturations.

- $AR = aP + c\,i\,P\,A/N$, $P = N - A$ (Bass).
- $x(t) = \dfrac{1 - e^{-(a+q)t}}{1 + (q/a)e^{-(a+q)t}}$ for $x_0 = 0$; $t^\ast = \dfrac{\ln(q/a)}{a + q}$; $A^\ast = N\dfrac{q - a}{2q}$; $AR^\ast = \dfrac{(a+q)^2N}{4q}$.
- Reinforcing gain $qP/N$, balancing gain $a + qA/N$; the loops balance at $x^\ast$.
- $M = \text{FWA}\cdot N$; $\text{FWA} = \max(0, \min(1, (P_{\text{ref}} - \text{Price})/P_{\text{ref}}))$; $P = \max(0, M - A)$; $dN/dt = gN$.
- Use households as the unit when the household is the decision-maker; keep $P \ge 0$ with the max floor.

## Sources

- MIT OpenCourseWare, 15.871 Introduction to System Dynamics, Fall 2013: https://ocw.mit.edu/courses/15-871-introduction-to-system-dynamics-fall-2013/
- Assignment 4, Modeling Product Adoption and Diffusion: The VCR Market (J. Sterman, September 2013): background on S-curves and loop dominance, part B1 (the adoption sector, fraction willing, potential adopters, extreme condition test, population growth, households as unit) and the discussion of the calibration parameters.
- Recitation 4, Modeling Product Adoption and Diffusion (slides): the Bass diffusion model diagram (loops R and B) and the modified Bass model with the equations for $N$, $A$ and $P$.
- Course syllabus and readings pages (session 9, "Network externalities, complementarities, and path dependence"): title and reading only; Section 10.9 is beyond the course.
- Sterman, J., *Business Dynamics* (2000), Chapter 9 (required reading for Assignment 4) was not available in the extracted materials; the algebraic forms $AA = aP$ and $AW = c\,i\,P\,A/N$, the closed-form solution, the dominance analysis of Section 10.5 and all numbers in examples and exercises are the author's own, following the structure of the course diagrams. Exercises 10.9, 10.10 and 10.12 are adapted in spirit from the situations of Assignment 4 (population growth, FWA, extreme condition test).
