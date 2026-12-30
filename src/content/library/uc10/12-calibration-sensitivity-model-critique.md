## 12.1 Parts that work, a whole that surprises

By Chapter 11 you can build every piece of a product-lifecycle model. The Bass diffusion structure moves households from potential adopters to adopters. A stock of products in use is filled by purchases and drained by retirements. A learning curve makes unit cost fall as experience accumulates. A small profit-and-loss statement turns sales and price into net income. In Assignment 4 of MIT 15.871 these four sectors arrive as separate views of one Vensim file, each switched off from the others, and the assignment's first instruction is to test them one at a time.

The real difficulty starts when you connect them. A model that is correct sector by sector can still behave in ways nobody predicted, because new feedback loops appear only once the connections exist. Price depends on experience, experience on purchases, purchases on adoption, and adoption on price. That chain is a loop that did not exist in any single sector. This chapter is about what to do next, in the order the assignment does it:

- Close the loops, by replacing the test inputs with the model's own variables.
- Calibrate: choose parameter values so the simulation follows the history of sales, price and adoption.
- Run sensitivity analyses: change one idea at a time (faster adoption, a stronger learning curve, a longer product life) and ask why the output moved.
- Critique the model: list what it leaves out, in order of importance, and decide where a limited budget should go.

A warning about honesty that runs through the whole chapter. The assignment asks you to fit real VCR data (sales, the share of US households owning a VCR, and average price). That data lives in a binary Vensim file, `VCR data.vdf`, which is not part of the extracted course text, and the chapter does not invent it. Instead, every number below comes from our own Python implementation of the model, with parameter values we chose. Where the source states a number (a price of about \$2500 in 1975, 71 to 100 million households, a 20 percent markup, a one-month purchase delay of 0.0833 years), we use it and say so. Where we choose a number, it is labelled illustrative. In Section 12.7 we calibrate to a *synthetic* history built from the model itself. This is a standard way to learn calibration, because the right answer is known, and it is clearly marked as beyond the course.

> **Key idea: integration changes the question**
>
> Testing a sector in isolation asks "does this piece compute what I meant?". Testing the connected model asks "what does the whole structure do?". Only the second question can be answered by the feedback loops between sectors, and those loops exist only after the switches are set so that nothing is driven from outside.

## 12.2 Partial model testing: sectors, switches and test inputs

### The real problem

If you wire four sectors together at once and the output looks wrong, you cannot tell which sector is at fault. The assignment's remedy is called *partial model testing*: develop each sector alone, test it with inputs you control, and integrate only afterwards. To make this possible the starting model contains **switches**, constants that choose between an exogenous (outside, prescribed) input and the endogenous (computed inside the model) variable.

### The four sectors and three switches

The assignment lists the views of the model as follows.

| View | Content | Test input that replaces the rest of the model |
|---|---|---|
| Adoption | Potential adopters, adopters, adoption rate | Exogenous price |
| Installed Base | Installed base, purchases, retirements | Exogenous purchases (a step) |
| Price and Learning Curve | Price as a function of cumulative experience | Exogenous purchase rate growing exponentially |
| P&L Statement | Revenue, cost of goods sold, net income | None needed: it only reads other sectors |

The "Dashboard" view is the fifth: a control panel of parameters and graphs that compare the model with the data. Three switches decide whether the sectors are connected.

| Switch | Value 1 (test mode) | Value 0 (connected) |
|---|---|---|
| Switch for Exogenous Price | Price is a test input, which tests the adoption sector alone | Average price from the learning curve drives the fraction willing to adopt |
| Switch for Exogenous Purchase Rate | Purchases are an exogenous test input, which tests the installed base alone | Purchases come from the endogenous purchase formulation |
| Switch for Exogenous Purchases | Production experience is driven by an exogenous test series | Production experience accumulates the purchase rate |

The assignment's own words for the end state are that when all three switches are set to zero, "all the feedbacks will be closed". We return to the exact wording in Section 12.5.

### Why test inputs are chosen as steps, ramps and exponentials

A test input has two jobs. It must be simple enough that you can predict the answer before running the model, and it must excite the structure you want to see. The adoption sector is tested with a ramp in price: the assignment suggests a price that falls linearly from \$2500 per unit in 1980 to \$0 in 1990, using Vensim's Override feature in Synthesim. The installed base is tested with a STEP in purchases, which is zero before the step time and a fixed value afterwards. The learning curve is tested with a purchase rate that grows exponentially at a rate you choose, from a starting value you choose. Chapter 9 explained why: the response to a step reveals the structure of a delay, the response to an exponential reveals a rate of change.

> **Worked example 12.1: testing the installed base with a step**
>
> Retirements are an order-6 material delay of purchases with average useful life $\tau = 8$ years (the chain of Chapter 9: six equal stocks, each emptying at rate $6/\tau$ per year). Purchases step from 0 to 2 million units per year at $t = 0$. What does the installed base $B$ do?
>
> **Prediction before running.** In the long run, retirements must equal purchases, because a stock stops changing only when its outflow equals its inflow. Each unit stays for $\tau = 8$ years on average, so the installed base should settle at purchases times average life: $B_\infty = 2 \times 8 = 16$ million units.
>
> **Run.** Simulating the chain with Euler steps of $1/32$ year gives $B(4) = 7.87$, $B(8) = 13.46$, $B(12) = 15.49$, $B(16) = 15.92$ and $B(24) = 16.00$ million units. The retirement rate is 0.16 at $t = 4$, 1.11 at $t = 8$, 1.77 at $t = 12$ and 1.96 at $t = 16$.
>
> **Check against the exact answer.** The retirement rate is $2F(t)$ where $F$ is the cumulative distribution of the order-6 delay (a gamma distribution with shape 6 and scale $8/6$). Integrating $2\,(1 - F(s))$ from 0 to $t$ gives $B(4) = 7.87$, $B(8) = 13.43$, $B(12) = 15.47$ and $B(16) = 15.92$. The simulation agrees within 0.3 percent, which is the size of the Euler error.
>
> The test passes: the stock approaches $\tau$ times the inflow, and nothing is retired in the first years because every unit has to pass through six stocks.

The prediction step matters more than the run. If you cannot say beforehand where the stock should end up, you cannot tell afterwards whether the formulation is right.

### The extreme-condition test

The assignment also teaches one more test, used since Chapter 10. Push an input to an absurd value and ask whether the model stays sensible. For potential adopters the equation is $P = \max(0, M - A)$, and the MAX is there so that a billion-dollar price, which drives the fraction willing to zero while adopters already number nearly everybody, does not produce a negative number of potential adopters. The same test returns in Section 12.4 for the purchase rate, and in Section 12.5 it reveals a surprising failure at the *other* extreme: a price that starts too high.

## 12.3 The learning curve and the price of the product

### The real problem

A VCR cost nearly \$2500 in 1975, and a few hundred dollars by the early 1990s. The assignment attributes the fall to unit costs that dropped through learning by doing, scale economies and other processes, and for this exercise it models them all in one standard way: **unit cost falls by a fixed fraction every time cumulative production experience doubles**. The assignment gives photovoltaics as an example, with an average of about 20 percent cost reduction per doubling over 30 years.

### Notation and definition

- $E$ is cumulative production experience (million units), the accumulation of production. $E_0$ is its initial value, the parameter *Initial Experience*.
- $C$ is unit cost (\$ per unit), and $C_0$ its initial value, *Initial Unit Cost*.
- $f$ is the *Cost Reduction per Doubling of Experience* (a dimensionless fraction, 0.20 for a 20 percent fall).
- $\lambda$ is the *Learning Curve Strength*, an exponent computed from $f$.
- $\mu$ is the constant markup, 0.2 in the assignment: price is unit cost times $1 + \mu$.

The model equations are

$$
C = C_0\left(\frac{E}{E_0}\right)^{\lambda}, \qquad \text{Price} = (1 + \mu)\,C .
$$

### Derivation of the exponent

We want a number $\lambda$ such that doubling $E$ multiplies cost by $1 - f$. Write the cost after experience has doubled from $E$ to $2E$:

$$
C(2E) = C_0\left(\frac{2E}{E_0}\right)^{\lambda} = 2^{\lambda}\,C_0\left(\frac{E}{E_0}\right)^{\lambda} = 2^{\lambda}\,C(E).
$$

The factor $2^{\lambda}$ does not depend on where you started, which is why a power law fits "a fixed fraction per doubling". Setting it equal to $1 - f$ gives $2^{\lambda} = 1 - f$, and taking logarithms,

$$
\lambda = \frac{\ln(1 - f)}{\ln 2} = \log_2(1 - f).
$$

The exponent is negative, because $1 - f < 1$. Sanity check with $f = 0.2$: $\lambda = \ln 0.8/\ln 2 = -0.3219$, and $2^{-0.3219} = 0.8$. The assignment formulates $\lambda$ as a computed constant, so that you specify the intuitive number $f$ and never type the exponent.

> **Worked example 12.2: how much experience brings the price to \$250?**
>
> Take $f = 0.2$, $C_0 = 1900$ and $\mu = 0.2$, so the launch price is $1.2 \times 1900 = 2280$ dollars. (The assignment's footnote gives a launch price of about \$2300 and says initial unit costs are $2300/1.2 \approx 1900$.)
>
> After 3 doublings, experience is $8E_0$ and cost is $1900 \times 0.8^3 = 1900 \times 0.512 = 972.8$ dollars, so price is \$1167.36.
>
> After a thousandfold increase, $E/E_0 = 1000$ is $\log_2 1000 = 9.966$ doublings, and the cost factor is $0.8^{9.966} = 0.1082$, giving a price of \$246.69.
>
> To reach exactly \$250 we need $0.8^d = 250/2280 = 0.10965$, so $d = \ln(0.10965)/\ln(0.8) = 9.906$ doublings, or $E/E_0 = 2^{9.906} = 959.4$. With $E_0 = 0.1$ million units, that means about $E = 95.9$ million units of cumulative experience.
>
> Notice how the experience needed for each further doubling rises. The first doubling takes experience from 0.1 to 0.2 million units; the tenth takes it from about 51 to 102 million. The price curve is steep at first and flat later, in terms of time, because doublings get harder to earn.

> **Worked example 12.3: testing the learning curve with exponential purchases**
>
> Following the assignment's test, drive experience with an exogenous purchase rate that starts at 1 million units per year and grows at 30 percent per year. Then $E(t) = E_0 + (e^{0.3t} - 1)/0.3$. With $E_0 = 0.1$: $E(5) = 0.1 + 3.4817/0.3 = 11.71$ and $E(10) = 0.1 + 19.0855/0.3 = 63.72$. The ratio $E(10)/E_0 = 637.2$ is 9.32 doublings, so the price is $2280 \times 0.8^{9.32} = \$285.21$. At $t = 5$ the price is \$492.11.
>
> The prediction here is qualitative: with purchases growing exponentially, experience also grows exponentially, so the number of doublings per year is nearly constant, and $\ln(\text{price})$ should fall nearly linearly in time. The numbers fit that story (\$492 at year 5 and \$285 at year 10 differ by a factor of 1.73 over five years).

The exponent has one trap worth naming. Experience starts at $E_0$, not zero. If $E_0$ were zero the ratio $E/E_0$ would be undefined, and if it is tiny the first doublings come cheaply and the price falls very fast at launch. The calibration table asks you to estimate *Initial Experience* for this reason (Section 12.7).

## 12.4 Purchases: first-time adoption and the replacement cycle

### The real problem

The adoption sector produces an **adoption rate** in households per year: the flow of households deciding to adopt for the first time. The learning curve and the P&L need a **purchase rate** in units per year: what manufacturers actually sell. These are different flows, with different units, and confusing them is one of the commonest model errors. A household that adopts once may buy again when its VCR wears out, and the assignment even allows that adopters might want more than one unit (it sets the *desired units per adopter* to the constant 1, while remarking that affluent households eventually owned one VCR per television).

### The three requirements

The assignment asks for a purchase rate that does three jobs.

1. Each adopter desires a certain number of units, $u$ (here $u = 1$). The **desired installed base** is $B_d = u\,A$, with $A$ the adopters.
2. Adopters **replace** units that retire. The retirement rate $R$ comes from the installed base sector.
3. Adopters **adjust** purchases above or below replacement so as to close the gap between the desired and actual installed base. The adjustment creates a balancing feedback and takes time: people must pick a model and find time to shop. The simplest formulation closes the gap over an *installed base adjustment time* $AT$, and research quoted in the assignment suggests about one month, 0.0833 years.

The assignment adds a fourth requirement: the formulation must be robust under extreme conditions, because purchases cannot be negative.

### The equation

This is the stock-management structure of Chapter 9 with the installed base as the stock:

$$
\text{Purchases} = \max\!\Big(0,\; R + \frac{B_d - B}{AT}\Big), \qquad B_d = u\,A .
$$

Units: $R$ is in million units per year; $B_d - B$ is in million units; $AT$ is in years; so the second term is in million units per year as well. The two terms can be added.

> **Worked example 12.4: purchases when the base is below its target**
>
> Let $A = 40$ million households, $u = 1$ so $B_d = 40$ million units, $B = 36$, $R = 2$ million units per year, $AT = 1/12$ year.
>
> The gap is $B_d - B = 4$ million units. Closing it in one month means a pace of $4 \times 12 = 48$ million units per year, so purchases are $2 + 48 = 50$ million units per year. With $AT = 1$ year they would be $2 + 4 = 6$.
>
> Now suppose the base is *above* its target, $B = 45$. The unfloored formula gives $2 + (40 - 45)\times 12 = -58$, a negative purchase rate: customers returning products to the shop. The floor sets purchases to 0. While the floor acts, the base can fall only through retirements, at rate $R$.

The big numbers in that example are not a mistake: a one-month adjustment time makes purchases extremely responsive to the gap. We will see in Section 12.6 that in the simulation the gap stays tiny precisely because purchases respond so fast.

### Adoption and purchase are linked by an identity

Because $B$ is a stock with inflow Purchases and outflow $R$, $\dfrac{dB}{dt} = \text{Purchases} - R$ always. Rearranged:

$$
\text{Purchases} = R + \frac{dB}{dt} .
$$

This says that sales are replacement purchases plus the net growth of the installed base, and it holds with or without the floor. When the floor is inactive, the purchase equation gives $dB/dt = (B_d - B)/AT$, so the base closes its gap exponentially with time constant $AT$.

How closely does the base follow its target? If the target grows at a steady rate $s$ (million units per year), the base lags it by a constant amount. Suppose $B_d - B$ has settled at a constant $\ell$. Then $dB/dt = \ell/AT$ must equal the growth rate of $B_d$, which is $s$, so $\ell = AT \cdot s$. With $s = 10$ million units per year and $AT = 1/12$, the lag is $0.83$ million units: small next to a base of tens of millions. So to a good approximation $dB/dt \approx u\,AR$ (the adoption rate in households per year converted to units), and

$$
\text{Purchases} \approx R + u\cdot AR :
$$

sales are the *replacement* of what retires plus the *first purchases* of new adopters. In the simulation of Section 12.6 at $t = 10$ the adoption rate is 9.79 million households per year, while the installed base is growing at 9.66 million units per year, a difference of 1.3 percent. The structure translates diffusion into sales with a very short lag, and then adds the memory of the installed base through $R$.

> **Warning: units and the meaning of "adoption"**
>
> The adoption rate counts a household once, the first time it decides. The purchase rate counts every unit bought. If you equate them you will have no replacement market, and sales will vanish as soon as the pool of potential adopters empties. That is exactly the behaviour the assignment wants you to be able to explain ("sales recover around 1990").

Sections 12.5 and 12.6 put the formulation to work.

## 12.5 Closing the loops

### The three switch settings

Once the purchase formulation of Section 12.4 is in place, the assignment's step C2 connects the sectors with three edits, each of which removes one prescribed input and replaces it with the model's own variable:

1. Set the Switch for Exogenous Purchase Rate to zero, so that Purchases are determined by the endogenous purchase rate (the installed base now sets sales).
2. Set the Switch for Exogenous Purchases to zero, so that Production Experience is determined by the purchase rate (sales now feed the learning curve).
3. Set the Switch for Exogenous Price to zero, so that the average price generated by the learning curve drives the Fraction Willing to Adopt (price now feeds back into adoption).

After step 3 the circle is complete: adoption drives purchases, purchases drive experience, experience drives price, and price drives adoption. The assignment's description is that "all the feedbacks will be closed". The order matters for debugging. After step 1 you can still read the price off a prescribed input and check the sales response; after step 2 you can check the experience path; only step 3 closes the large loop.

### The closed model

Write $q = c\,i$ for the word-of-mouth strength (contact rate times adoption fraction, as in Chapter 10; the assignment notes that only the product matters, so the contact rate $c$ stays at its base value and the adoption fraction $i$ is the parameter calibrated). The complete model, which we implemented for every number in this chapter, is

$$
\begin{aligned}
\frac{dN}{dt} &= gN, & \text{FWA} &= \max\!\big(0,\ \min(1,\ (P_{\text{ref}} - \text{Price})/P_{\text{ref}})\big),\\
M &= \text{FWA}\cdot N, & P &= \max(0,\ M - A),\\
\frac{dA}{dt} &= AR = \Big(a + q\,\frac{A}{N}\Big)P, & \frac{dB}{dt} &= \text{Purchases} - R,\\
\text{Purchases} &= \max\!\Big(0,\ R + \frac{uA - B}{AT}\Big), & R &= \text{DELAY}_6(\text{Purchases},\ \tau),\\
\frac{dE}{dt} &= \text{Purchases}, & \text{Price} &= (1 + \mu)\,C_0\Big(\frac{E}{E_0}\Big)^{\lambda},\\
\text{NI} &= \text{Purchases}\cdot(\text{Price} - C) - FC, & C &= C_0\Big(\frac{E}{E_0}\Big)^{\lambda}.
\end{aligned}
$$

Here $FC$ is the constant fixed cost of the P&L statement (the assignment says fixed costs are assumed constant, whereas in reality they change). Net income is gross profit less fixed costs, and gross profit is revenue less cost of goods sold, i.e. $\text{Purchases}\cdot\text{Price} - \text{Purchases}\cdot C$.

The parameter values are ours (illustrative), except those quoted from the assignment:

| Parameter | Value | Source |
|---|---|---|
| Initial households $N_0$ | 71 million | Assignment (1975) |
| Population growth $g$ | 0.016 per year | Assignment |
| Markup $\mu$ | 0.2 | Assignment (footnote) |
| Initial unit cost $C_0$ | \$1900 per unit | Assignment (footnote: 2300/1.2) |
| Installed base adjustment time $AT$ | 1/12 year | Assignment (0.0833 years) |
| Desired units per adopter $u$ | 1 | Assignment |
| Initial adopters and installed base | 0 | Assignment (footnote) |
| Advertising effectiveness $a$ | 0.008 per year | Ours |
| Word-of-mouth strength $q$ | 0.65 per year | Ours |
| Reference price $P_{\text{ref}}$ | \$2500 per unit | Ours |
| Useful life $\tau$ | 8 years | Ours |
| Cost reduction per doubling $f$ | 0.20 | Ours |
| Initial experience $E_0$ | 0.1 million units | Ours |
| Fixed cost $FC$ | \$300 million per year | Ours |

The delay in $R$ is the order-6 chain of Chapter 9 (six stocks, each emptying at rate $6/\tau$). The assignment says only that retirements are a built-in material delay with the useful life as mean, so the order 6 is our choice, as are the other "Ours" values. We integrate with Euler steps of $1/32$ year, time $0$ standing for 1975. As a check, with the product launched at \$2280, the initial fraction willing is $(2500 - 2280)/2500 = 0.088$, a willing population of $0.088 \times 71 = 6.25$ million households. That is the market on day one.

### A map of the loops

The loops that exist in the closed model, and that did not exist in any single sector, can be listed by following arrows and counting minus signs. A loop is reinforcing when it has an even number of negative links, balancing when it has an odd number.

| Loop | Path | Negative links | Type |
|---|---|---|---|
| R1 word of mouth | Adopters, adoption rate, Adopters | 0 | reinforcing |
| B1 market saturation | Adopters, (minus) potential adopters, adoption rate, Adopters | 1 | balancing |
| R2 learning and price | Adopters, desired base, gap, purchases, experience, (minus) unit cost, price, (minus) fraction willing, willing population, potential adopters, adoption rate, Adopters | 2 | reinforcing |
| B2 installed base adjustment | Installed base, (minus) gap, purchases, Installed base | 1 | balancing |
| B3 retirement | Installed base, retirements, (minus) Installed base | 1 | balancing |
| R3 replacement echo | Purchases, Installed base, retirements, Purchases | 0 | reinforcing |

Loops R1 and B1 are the Bass structure of Chapter 10. B2 is the stock-adjustment structure of Chapter 9. R2 is the new loop: it is the one the assignment points to ("what feedback loop is closed when adoption drives purchases, which in turn drives the accumulation of experience?"). R3, the echo, is more subtle: purchases of one year are retired a few years later and re-purchased. It runs through the delay, so its effect shows up as a wave in sales rather than as exponential growth.

<!-- visual:f12-1 -->

The figure shows the loops as a diagram suitable for a senior management team, in the spirit of the assignment's request for a "simple, high-level causal diagram": the big loop R2 in the middle, with price as the link back to willingness. Notice that two arrows in R2 carry a minus sign (experience lowers cost, price lowers willingness), and the two minus signs cancel: more experience means lower price means more willing households, so the loop reinforces.

Where is the *delay* in R2? Learning needs *cumulative* production, a stock; price therefore falls as the stock builds, not instantly. Willingness then converts to adoption through the slow word-of-mouth process. So R2 is slow, and it stays slow because the benefit of each additional doubling arrives later (Section 12.6).

### A model that cannot start

The extreme-condition test has a surprising consequence at launch. Suppose the reference price were \$2000 instead of \$2500, below the launch price of \$2280. Then $\text{FWA} = \max(0, (2000 - 2280)/2000) = \max(0, -0.14) = 0$ and the willing population $M = 0$. Potential adopters are $\max(0, 0 - 0) = 0$, so adoption, in which both terms are proportional to $P$, is zero. No adopters means a desired installed base of zero, no purchases, no experience, and therefore no fall in price. Experience stays at $E_0 = 0.1$ forever, price stays at \$2280, and the model sits at this *dead start* for the entire 20 years. In our implementation the maximum number of adopters over 20 years is exactly 0, sales are 0, and net income is $-300 \times 20 = -6000$ million dollars (the fixed costs, with nothing to pay them).

> **Warning: a dead start is a modelling finding, not an economic one**
>
> Real VCRs were sold in 1975 at a price far above what most households would pay, because a few buyers were willing. A linear fraction-willing function that reaches zero at the reference price says nobody is willing at or above that price, which makes the model's launch fragile. The calibration must therefore keep $P_{\text{ref}}$ above the launch price, and the model critique in Section 12.9 lists the demand function as a candidate for improvement. If you set $P_{\text{ref}}$ just above launch price, say \$2300, the market at launch is $(2300 - 2280)/2300 = 0.87$ percent of households, 0.62 million, and the loop R2 starts, but very slowly.

## 12.6 Reading the integrated run: why the market boomed, plateaued and recovered

### The run

With the base values above, the model produces the following history (million households, million units per year, dollars; time 0 stands for 1975).

| Year | Price | FWA | Adoption share A/N | Sales | Replacement R | First purchases | Net income (\$M/yr) |
|---|---|---|---|---|---|---|---|
| 0 | 2280 | 0.088 | 0.000 | 0.00 | 0.00 | 0.00 | -300 |
| 2 | 1457 | 0.417 | 0.004 | 0.31 | 0.00 | 0.31 | -224 |
| 4 | 944 | 0.623 | 0.020 | 0.93 | 0.01 | 0.92 | -153 |
| 6 | 660 | 0.736 | 0.061 | 2.48 | 0.07 | 2.41 | -27 |
| 8 | 480 | 0.808 | 0.156 | 5.87 | 0.27 | 5.60 | 170 |
| 10 | 368 | 0.853 | 0.340 | 10.46 | 0.80 | 9.66 | 341 |
| 12 | 304 | 0.878 | 0.570 | 12.13 | 2.00 | 10.13 | 314 |
| 14 | 270 | 0.892 | 0.742 | 10.79 | 4.10 | 6.69 | 186 |
| 16 | 250 | 0.900 | 0.827 | 10.41 | 6.66 | 3.75 | 133 |
| 18 | 234 | 0.906 | 0.863 | 11.13 | 8.74 | 2.39 | 134 |

"First purchases" is the net growth of the installed base, $dB/dt = \text{Sales} - R$ (Section 12.4), which we showed is nearly the adoption rate. The first local peak of sales is 12.17 million units per year at $t = 11.7$ (late 1986 on the 1975 scale), the first local minimum is 10.35 at $t = 15.4$, a fall of 15 percent, and sales recover to 11.81 by $t = 20$. Net income turns positive at $t = 6.3$ and reaches a cumulative total of \$1606 million over the 20 years.

<!-- visual:f12-2 -->

The figure shows three views of the same run, with sales split into their two parts. Notice the colour split: first purchases (growth of the installed base) dominate the boom, and replacement purchases dominate by the late years. The total is the sum, and the dip lies where the shrinking first-purchase band is not yet filled by the growing replacement band.

We should say plainly that the timing is chosen, not estimated. The assignment asks you to explain a sales peak and fall around 1986 and a recovery around 1990, and we picked parameter values that put the model's first peak at about 1986.7 and the trough at about 1990.4, so that the story can be told with numbers. The real history is in the data file the assignment supplies. Everything below is an explanation *of the model*; whether it explains the VCR market depends on how well a calibrated version fits the real data.

### Why the industry took off so quickly

Three things happen at once in the first eight years.

First, the market itself grows. At launch only 8.8 percent of households are willing (6.25 million). By $t = 6$ the price has fallen to \$660 and the willing fraction is 0.736, so the willing population is $0.736 \times 78.2 = 57.5$ million households, more than nine times the starting market. This is loop R2 at work: adoption gives purchases, purchases give experience, and experience lowers price. The price is not a given in this model; it is a *consequence of the diffusion itself*. Learning also acts as a reinforcing feedback that makes the diffusion stronger.

Second, word of mouth (R1) turns a small installed base into a large one. The adoption fraction rises from 0.2 percent at $t = 2$ to 6.1 percent at $t = 6$ and 34 percent at $t = 10$. This is the S-shape of Chapter 10: slow at first, because only a few adopters exist to talk, then fast.

Third, the purchase equation translates adoption into sales within about a month. At $t = 10$ the adoption rate is 9.79 million households per year, while the installed base grows at 9.66 million units per year. Sales, 10.46 million units per year, are therefore almost entirely first purchases (9.66) with a little replacement (0.80).

Net income follows with a lag. Revenue is sales times price, cost of goods sold is sales times unit cost, and the markup is a constant 20 percent of cost, so the gross profit per unit is $\text{Price} - C = \mu C = 0.2\,C$. At launch that is \$380 per unit on sales of zero, and fixed costs of \$300 million per year turn net income negative. The industry makes money only from $t = 6.3$, when volume times margin exceeds the fixed cost.

### Why prices behaved the way they did

Price falls 90 percent in 20 years in the model: from \$2280 to \$221. The path is steep at first and flat later, because price depends on the *number of doublings* of cumulative experience, $\log_2(E/E_0)$, and the doublings come more slowly as the industry grows:

| Year | Cumulative experience $E$ (million units) | Doublings $\log_2(E/E_0)$ |
|---|---|---|
| 4 | 1.5 | 3.95 |
| 8 | 12.6 | 6.98 |
| 12 | 52.3 | 9.03 |
| 16 | 96.3 | 9.91 |
| 20 | 140.7 | 10.46 |

Seven doublings are earned in the first eight years, but only three in the next eight, and only one-half of a doubling in the last four. In the first years the industry doubles its experience about every 1.2 years; starting from $t = 12$ it needs about 4.8 years for the next doubling. So loop R2 weakens: the same loop that drove the boom gives less and less price relief. This is the *shift in loop dominance* of the course in another guise: the learning loop is subject to diminishing returns because cumulative experience is a stock that is hard to double once it is large.

### Why sales peaked and fell

From $t = 10$ onward the pool of willing households that have not yet adopted shrinks. At $t = 12$ the adoption share is 0.570 against a willing fraction of 0.878, so only 31 percentage points of households are still potential adopters, and the saturation loop B1 now dominates the word-of-mouth loop R1 (Chapter 10, Section 10.5). First purchases fall from 10.6 million units per year at $t = 11$ to 6.7 at $t = 14$ and 3.8 at $t = 16$.

What does not yet compensate for the loss is replacement. Retirements are a delayed copy of purchases, with average delay 8 years. Units sold in the boom years 6 to 10 start retiring in volume only after about $t = 12$. So during the years 12 to 15 the first-purchase band shrinks faster than the replacement band grows, and sales fall.

### Why sales recovered

The recovery is the echo, loop R3. Replacement purchases rise from 0.8 million per year at $t = 10$, to 2.0 at $t = 12$, 4.1 at $t = 14$, 6.7 at $t = 16$ and 9.9 at $t = 20$. The minimum of sales falls where the rate of decline of first purchases equals the rate of rise of replacements. Differentiating $\text{Sales} = R + dB/dt$ gives that condition: $d(dB/dt)/dt = -dR/dt$, and it is met at $t = 15.4$. After that the replacement wave is rising faster than the first purchases fall, and sales rise.

Two other forces help: population growth (1.6 percent per year adds new households to the willing pool), and the price still falling slowly, which raises the willing fraction from 0.900 at $t = 16$ to 0.912 at $t = 20$. To see how much the first of these matters, set $g = 0$: the dip deepens from 15 percent to 24 percent (a peak of 9.95 at $t = 11.3$ and a trough at $t = 15.6$), and sales at $t = 20$ are only 8.17 million units per year, against 11.81 with growth.

> **Key idea: replacement turns a one-time boom into a cycle**
>
> A durable product's sales are not a function of diffusion alone. They are first purchases, which follow the S-curve and then vanish, plus replacements, which are a delayed echo of past purchases. Because the delay is long (8 years here), the echo arrives well after the boom, and between the two the market shrinks.

### An experiment

Interactive 12-1 reproduces this model. Before touching anything, predict: if you shorten the useful life from 8 to 4 years, will the dip at $t = 15$ become deeper, shallower, or disappear? Then try it, and watch how the replacement band in the sales plot changes. Next switch off the Switch for Exogenous Price (set it to 1) with a constant price of \$300, and see which loop stops acting (the learning loop R2, because price no longer responds to experience).

<!-- visual:i12-1 -->

## 12.7 Calibration

### The real problem

Parameters like the advertising effectiveness and the reference price are not known from first principles. The assignment's step C3 asks you to adjust the key parameters, using Synthesim's sliders, until the model's sales, price and adoption fraction resemble the history. This is **calibration**: choosing parameter values so the model reproduces the reference mode. The values of the base model "have been selected based on the history of prior, analogous products and expert judgment", so you start from a reasoned guess, not from nothing.

### The calibration table

The assignment gives the parameters to calibrate in a table, and all other parameters stay at base values.

| Parameter | Units | What it controls |
|---|---|---|
| Advertising effectiveness, $a$ | 1/year | Adoption that needs no existing adopters; sets how fast the first adopters appear |
| Adoption fraction, $i$ | dimensionless | Strength of word of mouth through $q = c\,i$; sets the steepness of the S |
| Reference price | \$ per unit | Price at which the fraction willing falls to zero; sets the ceiling of the market at a given price |
| Useful life of product | years | Mean delay of retirements; sets the timing and size of the replacement echo |
| Cost reduction per doubling of experience | dimensionless | The strength of the learning curve; sets how fast price falls |
| Initial experience | units | The scale of experience at launch; sets how soon the first doublings arrive |

Each parameter is accompanied by a "Comment" column in the template, in which you are asked to explain whether the value is reasonable and whether it could have been chosen from prior knowledge or other data. The assignment also tells you what *not* to calibrate. The social contact rate $c$ is left fixed because only the product $c\,i$ matters. The initial unit cost (about \$1900, from a launch price of about \$2300 and a markup of 20 percent) and the initial numbers of adopters and installed base (essentially zero) are known from the data and are not estimated.

> **Key idea: calibrate only what the data can tell you**
>
> A parameter you can measure directly (an initial value, a unit conversion, a markup) should be fixed. A parameter that appears only in a product with another (the contact rate and adoption fraction) cannot be told apart, so one of them is fixed. Leave to the calibration only the parameters that remain.

### Reading parameters from the history

Before touching a slider you can read approximate values straight from the data, using the model's structure.

**The ceiling.** In the long run the fraction of households adopting approaches the fraction willing at the final price, $1 - P_{\text{end}}/P_{\text{ref}}$. If 90 percent of households own the product when its price is \$250, then $0.9 = 1 - 250/P_{\text{ref}}$, so $P_{\text{ref}} = 250/0.1 = \$2500$. Notice a consistency requirement: $P_{\text{ref}}$ must exceed the launch price (\$2280 here) or the model has a dead start (Section 12.5). The assignment's hint that the VCR price fell to about \$250 while "most households were willing" fits.

**The learning curve.** Price is proportional to $E^{\lambda}$ for $E \gg E_0$, so two points on the price history, with the cumulative sales at those times, give $f$. In the run of Section 12.6 the price is \$480 at $t = 8$ (cumulative experience 12.6 million units) and \$250 at $t = 16$ (96.3 million). Experience doubled $d = \log_2(96.3/12.6) = 2.93$ times, price fell by a factor $250/480 = 0.521$, so the factor per doubling is $0.521^{1/2.93} = 0.801$, i.e. $f \approx 0.20$. In real data, cumulative production would be the cumulative sum of the sales series. This estimate uses only the price and sales history, independent of the adoption sector.

**The rest.** Advertising effectiveness and adoption fraction set the timing and steepness of the S-curve; useful life sets the dip. These are the parameters for which sliders are needed.

### The loss function

To compare runs we need a number. Normalise each series by a scale and add up squared errors over the 20 yearly observations of three series: sales (divided by 16 million units per year), price (divided by \$2280), and adoption fraction (already dimensionless):

$$
\text{SSE} = \sum_{t=1}^{20}\left[\Big(\frac{S_t^{\text{model}} - S_t^{\text{data}}}{16}\Big)^2 + \Big(\frac{\Pi_t^{\text{model}} - \Pi_t^{\text{data}}}{2280}\Big)^2 + \big(x_t^{\text{model}} - x_t^{\text{data}}\big)^2\right].
$$

Here $S$ is sales, $\Pi$ is price and $x = A/N$ is the adoption share. The normalisation keeps any one series from dominating just because of its units.

> **Worked example 12.5: the loss for one year**
>
> Suppose in some year the data say sales 12.0, price 300 and adoption 0.55, and a model run gives sales 13.2, price 285 and adoption 0.60. The three normalised errors are $(13.2 - 12.0)/16 = 0.075$, $(285 - 300)/2280 = -0.006579$ and $0.60 - 0.55 = 0.05$. The squares are $0.005625$, $0.0000433$ and $0.0025$, so the contribution to SSE is $0.0081683$. The adoption error dominates here although the sales error looks larger in raw units: always compare normalised errors.

The assignment's footnote notes that the professional version of Vensim automates this with formal methods (maximum likelihood, nonlinear least squares, Kalman filtering). This chapter uses nonlinear least squares in Python. For the course exercise it recommends manual adjustment with Synthesim, and a hint not to spend a lot of time refining estimates: "There is no point in excessive precision", because the model omits feedbacks present in the real industry.

### Loading the history

The history must be loaded before the model can be compared with it. The assignment's step A2 gives the procedure for the VCR file, and the Assignment 3 handout shows the same steps for another file. Launch Vensim and click the Control Panel icon in the top toolbar, select the Datasets tab, choose the data file (`VCR data.vdf`) in the left column, and double-click it so it appears in the right column, "Loaded". Put the data file in the same folder as the model. Two details trip people up.

- **Names must match exactly.** The handout stresses that the variable name in your model must match the name in the `.vdf` file exactly: the example is a dataset called "defects", with one variable `Defects`, and the model must use the same name. A mismatch silently gives you a graph with no data line.
- **Runs are datasets too.** In the SARS tutorial, each simulation you name is stored on disk and appears in the Datasets tab; double-click a run to de-select it (it stays on disk and can be reloaded), and use the Parameter Changes button to test a changed value without editing the equations. Give each run a descriptive name, such as "Low Contact Frequency".

SyntheSim (the button in the toolbar) shows sliders on all constants and re-simulates as you move them, which makes it the right tool for finding rough parameter values quickly. The general pattern in a Python script is the same three steps:

```
history = load_series("VCR data")          # names must match the model's
run     = simulate(parameters)             # same variables, same time axis
loss    = sum of normalised squared differences(run, history)
```

### A calibration experiment with a known answer

The VCR data are not in the course text, so we build a *twin experiment*. This is beyond the course; its purpose is that we know the truth. Generate a synthetic history from the base model of Section 12.5 (parameters $a = 0.008$, $q = 0.65$, $P_{\text{ref}} = 2500$, $\tau = 8$, $f = 0.2$, $E_0 = 0.1$) and multiply every observation by $1 + 0.03\sin(1.7\,t + \varphi)$, with a different phase $\varphi$ for each series (0.3, 1.7 and 2.9). That is a deterministic 3 percent wobble standing in for measurement error. Now pretend not to know the truth, start from a poor guess ($a = 0.015$, $q = 0.4$, $P_{\text{ref}} = 3000$, $\tau = 5$, $f = 0.15$, $E_0 = 0.3$), and fit all six parameters by nonlinear least squares on the logarithms of the parameters (so they remain positive).

- The starting guess has SSE $= 1.758$. By $t = 20$ it predicts sales of 15.4 million units per year (the data say 11.9) and a price of \$542 (the data say \$221).
- The least-squares routine converges after 16 evaluations of the model (not counting those used for numerical derivatives). The fit has SSE $= 0.00581$ and parameters $a = 0.0077$, $q = 0.651$, $P_{\text{ref}} = 2522$, $\tau = 7.98$, $f = 0.198$, $E_0 = 0.096$.
- The truth, run through the same loss, has SSE $= 0.00596$. The fit is slightly *better* than the truth because it bends to the wobble: SSE has a floor of about 0.006 set by the "measurement error", and chasing the last digits fits noise.

<!-- visual:f12-3 -->

The figure compares data, starting guess and fit for the three series. Before the fit the guess misses the plateau and the late price by a wide margin; after the fit the model line passes through the wobble. Notice that the dip around $t = 15$ is reproduced, even though the fit never "knew" the model has a dip: it comes from the structure.

### What a one-at-a-time view hides

Try one parameter at a time: set five parameters to truth, and only one to its starting guess. The SSEs are 0.71 for $a$, 1.69 for $q$, 0.34 for $P_{\text{ref}}$, 1.27 for $\tau$, 0.97 for $f$ and 1.58 for $E_0$. Every parameter matters, and the adoption fraction (via $q$) matters most.

Slices through the loss show how sharp the minimum is. Moving $\tau$ from 8 to 7 or 9 raises the SSE from 0.0060 to 0.078 or 0.055, and to 6 or 10 raises it to 0.398 or 0.163. Moving $q$ from 0.65 to 0.60 or 0.70 raises it to 0.061 or 0.057. These are slices with the other five parameters held at their true value, so they say each parameter is *individually* well pinned down.

But parameters move together. The sensitivity of the fit to a parameter change is measured by the Jacobian $J$ of the residuals with respect to the log-parameters. The singular values of $J$ at the fit run from 6.49 down to 0.083, a ratio of 78. Small singular values mean directions in parameter space that barely change the fit, and the weakest of them lies almost entirely along $E_0$ (weights 0.97 on $E_0$, 0.16 on $f$, 0.14 on $P_{\text{ref}}$). The correlation matrix of the estimates shows why:

| | $a$ | $q$ | $P_{\text{ref}}$ | $\tau$ | $f$ | $E_0$ |
|---|---|---|---|---|---|---|
| $a$ | 1 | -0.19 | -0.63 | -0.27 | 0.03 | -0.01 |
| $q$ | -0.19 | 1 | -0.55 | -0.36 | -0.81 | -0.81 |
| $P_{\text{ref}}$ | -0.63 | -0.55 | 1 | 0.46 | 0.62 | 0.74 |
| $\tau$ | -0.27 | -0.36 | 0.46 | 1 | 0.52 | 0.45 |
| $f$ | 0.03 | -0.81 | 0.62 | 0.52 | 1 | 0.93 |
| $E_0$ | -0.01 | -0.81 | 0.74 | 0.45 | 0.93 | 1 |

The pair $f$ and $E_0$ is correlated at 0.93: a stronger learning curve combined with a larger initial experience (or, equally, a weaker curve with a smaller initial experience) produces nearly the same price path. The two parameters push the price in opposite directions, so the estimates move together. To see why, compare two parameter sets at cumulative sales of $C = 96.2$ million units, where the cost factor is $(1 + C/E_0)^{\lambda}$: the truth ($f = 0.2$, $E_0 = 0.1$) gives 0.1095, and the fitted ($f = 0.1981$, $E_0 = 0.0962$) gives 0.1108, within 1.1 percent. Different parameters, the same price. Likewise, $q$ is correlated at $-0.81$ with both $f$ and $E_0$: faster word of mouth can compensate for slower learning.

This is called a *trade-off* or poor identifiability, and its consequences are practical. The data constrain combinations of parameters better than the individual parameters. If your calibrated $E_0$ differs from your colleague's by 20 percent while both fits look the same, neither is wrong. It also explains the assignment's hint about precision: more digits would not be justified.

> **Warning: a good fit is not a validation**
>
> A fitted model passes through the data by construction. It tells you that the structure *can* generate the observed behaviour, not that it is the *cause*. The check is whether the explanation is plausible and whether parameters are reasonable against other data (the assignment asks: "Do you think the parameters could have been selected on the basis of your prior knowledge or other data?").

### The hand-calibration experiment

Interactive 12-2 gives you the six sliders and the synthetic history. Try this order, which follows what each parameter controls. First fix the price path with $f$ and $E_0$, since price depends on experience alone; then tune $a$ and $q$ so the adoption fraction rises at the right time; then adjust $\tau$ for the late plateau and dip, and finally $P_{\text{ref}}$ for the level of the adoption ceiling. Then check the SSE readout against the target of about 0.006, and see how many sliders it takes before you stop improving.

<!-- visual:i12-2 -->

## 12.8 Sensitivity analysis: faster adoption, stronger learning, longer life

### The real problem

A calibrated model is a story that fits one history. A manager needs to know what happens if the story changes: if customers talk to each other twice as much, if the cost curve is steeper than assumed, if the product lasts longer. The assignment's part D asks exactly three questions, each on diffusion, sales, the drop in sales and the pattern of net income, and each followed by "why?". The method is the simplest one: start from the calibrated base, change one idea at a time, and compare. The explanation, not the table, is the deliverable.

We use the following measures on a 20-year run: the adoption share at year 10 and at year 20, the first local peak of sales and its date, the fall from that peak to the next local minimum, sales at year 20, price at year 20, and cumulative net income (million dollars, the integral of net income over 20 years).

### Faster or slower adoption (D1)

Adoption speed is set by the strength of advertising ($a$) and of word of mouth ($q$). Scale both by the same factor $s$ and keep everything else at base.

| Speed | Adoption share, year 10 | Adoption share, year 20 | First peak (million units per year, year) | Fall to next minimum | Sales, year 20 | Cumulative net income (\$M) |
|---|---|---|---|---|---|---|
| 0.5 times | 0.037 | 0.345 | none within 20 years | none | 8.00 | -2718 |
| 1 (base) | 0.340 | 0.878 | 12.17 at 11.7 | 15.0% | 11.81 | 1606 |
| 2 times | 0.876 | 0.906 | 19.40 at 5.7 | 64.5% | 11.95 | 3415 |

<!-- visual:f12-4 -->

The figure shows sales for the three speeds side by side, then the same for the learning and life variations of the next two subsections. Notice what is the same and what differs: the long-run level (sales near 12 million units per year at $t = 20$ for the base and the double speed) is nearly independent of adoption speed, while the *shape* of the boom changes completely.

Why. Faster adoption compresses the first-purchase boom into fewer years: with $s = 2$ the adoption share reaches 0.876 by year 10, against 0.340 in the base. Sales therefore peak much higher (19.4 against 12.2 million units per year) and much earlier (year 5.7), but replacement purchases depend on how many units were sold 8 years earlier and so arrive later by a fixed delay. Between the end of the first wave and the start of the echo the market is thin: the trough comes at year 8.9, at only 35 percent of the peak. Slower adoption has the opposite effect: with $s = 0.5$ the industry is still growing at year 20 (an adoption share of 0.345), and because the learning curve depends on cumulative sales, price has only fallen to \$328 (against \$221). The industry then never covers its fixed costs: cumulative net income is $-2718$ million dollars.

The cumulative income is *higher* with fast adoption (\$3415 million against \$1606 million). Part of the reason is the timing: profits arrive sooner, and are not discounted in this model. This is an artefact worth remembering (the assignment's P&L has no interest rate), and so is another: the model sells whatever is demanded. The assignment's hint is that "rapid changes in demand" test "the firm's ability to fill orders, on capacity, and on net income", which the simple model cannot show (Section 12.9).

### A stronger or weaker learning curve (D2)

Vary the cost reduction per doubling $f$ and keep everything else fixed.

| $f$ | Adoption share, year 10 | Adoption share, year 20 | Price, year 20 (\$) | First peak (million units per year, year) | Fall | Sales, year 20 | Cumulative net income (\$M) |
|---|---|---|---|---|---|---|---|
| 0 | 0.008 | 0.018 | 2280 | none | none | 0.31 | -4860 |
| 0.1 | 0.080 | 0.553 | 839 | none within 20 years | none | 8.58 | 5787 |
| 0.2 (base) | 0.340 | 0.878 | 221 | 12.17 at 11.7 | 15.0% | 11.81 | 1606 |
| 0.3 | 0.601 | 0.953 | 49.7 | 13.86 at 9.7 | 24.0% | 12.67 | -3176 |

The first row is the most instructive. With no learning, price never falls: it stays at \$2280, the fraction willing stays at 0.088, and the industry stays a tiny niche: after 20 years only 1.8 percent of households have adopted and annual sales are 0.31 million units. The market is *created* by the learning loop. The loop R2 of Section 12.5 is not an optional refinement, it is the reason the product reaches mass-market volumes.

Learning and diffusion interact in both directions. Diffusion lowers price (more adopters, more purchases, more experience) and a lower price enlarges the willing population, which speeds diffusion. A stronger curve therefore compresses everything: at $f = 0.3$ the adoption share is 0.601 at year 10 (0.340 in the base), the peak is earlier (9.7 against 11.7) and higher, and the drop afterwards is deeper (24 percent against 15 percent) for the same reason as in D1: the faster the first wave, the longer the gap before the echo.

The net-income column is not monotonic, and the explanation is in the pricing assumption. Price is unit cost times $1 + \mu$ with a constant markup, so gross profit per unit is $\mu C$. With a steep curve, unit cost falls far, and the profit per unit with it: at $f = 0.3$ the final price is \$49.7, cost \$41.4, and the profit per unit is $0.2 \times 41.4 = \$8.28$, so on sales of 12.7 million units per year gross profit is about \$105 million, less than the \$300 million fixed costs. At $f = 0.1$ the margin stays wide (price \$839, cost \$699, so \$140 of profit per unit): cumulative sales over the 20 years are only about half the base case's (71 against 141 million units), but each unit earns far more, so the cumulative income is the highest of the four rows, \$5787 million. A real firm that enjoys a falling cost would not hold a constant markup; this is one of the model's limitations (Section 12.9).

### Longer or shorter product lifetimes (D3)

Vary the useful life $\tau$, which sets the mean delay of the retirement chain.

| Useful life (years) | First peak (million units per year, year) | Fall | Sales, year 20 | Cumulative net income (\$M) | Sales, year 20 if $g = 0$ |
|---|---|---|---|---|---|
| 4 | none within 20 years | none | 22.83 | 4762 | 16.33 |
| 8 (base) | 12.17 at 11.7 | 15.0% | 11.81 | 1606 | 8.17 |
| 12 | 11.04 at 11.3 | 41.2% | 7.68 | 446 | 5.09 |
| 16 | 10.73 at 11.3 | 57.9% | 5.14 | -97 | 3.08 |

Adoption share is almost unchanged (0.34 at year 10 for all four; a longer life changes the future, not the diffusion). What changes is what happens *after* saturation. A stock with a constant inflow settles at the inflow times the mean residence time, so in a saturated market with adopters $A$ and a base equal to adopters, replacement purchases settle at $A/\tau$. Take 90 percent of 71 million households and ignore population growth: $A = 63.9$ million, and the long-run replacement demand is 16.0, 8.0, 5.3 and 4.0 million units per year for lives of 4, 8, 12 and 16 years. The product that lasts 16 years has an eventual market one quarter the size of one that lasts 4, though the boom was identical. The last column of the table (sales at year 20 with $g = 0$: 16.3, 8.2, 5.1 and 3.1) is close to these figures; the main column is higher because in the real run households keep growing (to 98 million by year 20), so the adopter base is about 86 million rather than 64, and because the echo has not yet settled for the longest lives.

> **Worked example 12.6: the long-life problem in numbers**
>
> At peak, the base-case firm sells 12.2 million units per year. If lives were 16 years, then the peak would fall only to 10.7 (the diffusion does not know about the life yet), but the long-run need would be 4.0 million units per year, so sales would have to drop by about 60 percent from the first peak. In the 20-year run, the fall from the first peak to the trough is 57.9 percent.
>
> Revenue follows sales and not diffusion. With fixed costs of \$300 million per year constant, a firm whose gross profit shrinks along with sales ends in the red: cumulative net income at $\tau = 16$ is $-97$ million dollars even though the product was successful.

The challenges for a firm with a long-lived product follow. The first purchase is the only large event in the household's life with the product, and when diffusion ends, the revenue ends with it, apart from the thin replacement stream. The echo arrives a product life after the boom, so a firm that expanded for the boom must carry its capacity and fixed costs through a trough. And price pressure from the learning curve falls on the thin replacement stream. The options (all beyond what the model contains) are to raise the willingness of owners to replace (new features, standards, obsolescence), to sell something else to the installed base, or to cut fixed costs after the boom.

### A scorecard: which parameters matter most?

A final way to organise sensitivity is to change *each* parameter by 20 percent either way and rank the effects on a few outputs.

| Parameter (base) | −20% | +20% | Adoption share yr 10 (−20% / +20%) | Sales yr 20 (−20% / +20%) | Cumulative net income \$M (−20% / +20%) | Swing in net income |
|---|---|---|---|---|---|---|
| $f$ (0.20) | 0.16 | 0.24 | 0.217 / 0.460 | 10.85 / 12.33 | 4188 / -720 | 4908 |
| $P_{\text{ref}}$ (2500) | 2000 | 3000 | 0.000 / 0.502 | 0.00 / 12.03 | -6000 / 2146 | 8146 |
| $\tau$ (8) | 6.4 | 9.6 | 0.342 / 0.339 | 14.53 / 9.88 | 2436 / 1030 | 1406 |
| $q$ (0.65) | 0.52 | 0.78 | 0.218 / 0.491 | 11.49 / 11.94 | 954 / 2060 | 1106 |
| $E_0$ (0.1) | 0.08 | 0.12 | 0.385 / 0.302 | 11.91 / 11.71 | 1244 / 1896 | 652 |
| $a$ (0.008) | 0.0064 | 0.0096 | 0.255 / 0.413 | 11.72 / 11.84 | 1319 / 1824 | 505 |

<!-- visual:f12-5 -->

Two lessons. The size of a swing depends on which output you ask about: $\tau$ barely changes diffusion yet is the second most important for sales at year 20, while $q$ changes diffusion a lot and sales at year 20 hardly at all. And the biggest swing is not a smooth sensitivity at all. A reference price 20 percent lower, \$2000, falls below the launch price of \$2280 and puts the model in the dead start of Section 12.5; the swing of 8146 is the size of a cliff. A parameter whose small change flips the model between qualitatively different worlds deserves attention before any other.

> **Key idea: sensitivity has a scope**
>
> A sensitivity table answers "how much does the output move if this parameter moves, in this model?". It cannot say what happens if the model is missing a loop. The most sensitive parameter is not necessarily the most important gap in the model: the next section is about the gaps.

## 12.9 Critiquing the model

### The real problem

The assignment's last part opens with praise and a warning. The model extends the classic logistic and Bass models in four ways (population growth, a price-dependent willing fraction, a learning curve, and replacement purchases), and adds a simple income statement. "However, all models are wrong and can be improved." The student must list the most important limitations and omissions in order of importance, "from the most to least likely to matter to the model's ability to help you manage the product lifecycle", and state the top priority for a limited budget. The ordering depends on a *purpose*, so it is a matter of judgement, and the course gives no answer key. What follows is the author's judgement, presented with its evidence.

### Candidate limitations

1. **No capacity or order-filling.** Sales equal demand at every instant. In reality, capacity cannot be adjusted instantly, and the ability to fill orders, and the firm's costs, depend on it (the assignment's own hint).
2. **A thin demand function.** The fraction willing to adopt depends only on price, linearly, with no role for features or functionality, and no network effects. The assignment also leaves the Betamax and VHS competition out. And as we saw, the linear function produces a dead start when $P_{\text{ref}}$ lies below the launch price.
3. **Price as cost plus a fixed markup.** Price is not set by competition or strategy. With a constant markup, a stronger learning curve can *reduce* profit (D2).
4. **Fixed costs held constant**, and an accounting model that omits revenue recognition, depreciation, taxes and the balance sheet. The assignment states this simplification itself, and says it is adequate for its purposes.
5. **One unit per household.** The assignment makes desired units per adopter a constant 1 while noting that affluent households ended up with one VCR per television. Replacement behaviour, retirement delays and the fraction of adopters wanting extra units depend on income, so one homogeneous population is a simplification.
6. **Retirement is a fixed-delay process.** Products are retired after a mean life, never because a better substitute appears. The assignment's horizon runs "through the mid 1990s, when DVDs took over", which the model cannot generate.

### Capacity: what the omission costs (beyond the course)

Take limitation 1 and ask how much it matters. Suppose demand grows exponentially, $D(t) = D_0e^{rt}$, and the firm adjusts its capacity $K$ toward demand with a first-order adjustment time $\tau_c$:

$$
\frac{dK}{dt} = \frac{D - K}{\tau_c}.
$$

Look for a solution proportional to demand, $K = kD$. Then $dK/dt = k r D$, so $k r D = (D - kD)/\tau_c$, and dividing by $D$ gives $k r \tau_c = 1 - k$, so

$$
k = \frac{1}{1 + r\tau_c}.
$$

Any other solution differs from this one by a decaying term $Ce^{-t/\tau_c}$, so after a few adjustment times this proportional solution is the one that remains. Capacity is thus a constant fraction $k$ of demand, and the unfilled fraction is $1 - k = r\tau_c/(1 + r\tau_c)$.

How fast does the VCR-like demand grow? In the base run, sales rise from 2.48 million units per year at $t = 6$ to 10.46 at $t = 10$, an average continuous growth rate $r = \ln(10.46/2.48)/4 = 0.360$ per year. With $\tau_c = 1.5$ years, $k = 1/(1 + 0.540) = 0.649$: at the steepest part of the boom, capacity serves only about two thirds of demand, and 35 percent of demand goes unfilled. With $\tau_c = 2$ years, $k = 0.582$. To keep capacity at 90 percent of demand, the adjustment time would have to be $\tau_c = (1/0.9 - 1)/r = 0.309$ years, about 3.7 months, which is the speed of an order-filling process that is almost a switch.

This is why the assignment's hint in D1 points to capacity: the fastest diffusion runs make demand grow fastest, so they are exactly the runs for which the simple model flatters the firm the most. In D1 the model says fast adoption earns \$3415 million. Real fast adoption would have been limited by capacity, and the unserved households would have waited, bought a competitor's product, or lost interest.

### Ranking and priority

The author's ranking, for the purpose "manage the product lifecycle of a durable consumer product":

| Rank | Omission | Why it ranks here |
|---|---|---|
| 1 | Capacity and order filling | Largest distortion exactly where the decisions are made (investment during the boom), and the one the assignment itself flags |
| 2 | Demand function and competition | Controls the size of the market; the dead start and the $P_{\text{ref}}$ swing show the model's behaviour is fragile here |
| 3 | Pricing and cost structure | Reverses the sign of the profit conclusion in D2 |
| 4 | Heterogeneity and substitutes | Real, but the effect depends on the question asked |
| 5 | Accounting detail | The assignment itself calls the simplification adequate for the purpose |

If the budget allows only one improvement, the author's priority is to add a capacity and order-fulfilment sector and collect data to calibrate it (capacity, backlog and delivery delays through the boom), for three reasons. The purpose is managing the lifecycle, and the main decisions (how much capacity to build before the boom ends, and how to survive the trough) are the ones the current model is unable to speak about. The twin experiment of Section 12.7 shows that the diffusion and learning parameters can be fitted jointly, though only as combinations, and the model's structure already produces a boom, a dip and a recovery. And the capacity sector interacts with the strongest results of D1 and D2: speed of adoption and cost decline both change how hard capacity is pressed.

A reader who ranks the demand function first has a defensible position: the $P_{\text{ref}}$ cliff and the 8146-million swing in the scorecard point to the same place. The data to settle it would be the ownership rate across income groups and prices. The test of a ranking is whether you can say what decision it changes.

## 12.10 Documentation and delivery

The assignment's last section is a list of standards that make a model usable by somebody else, and they are worth stating as habits.

- **Dimensional consistency.** Every equation must have the same units on both sides, and every term of a sum must match. Vensim can test this, and the assignment states that models that fail the test "are meaningless". The table checks the new equations of this chapter.
- **Documentation.** Provide a meaningful comment explaining every equation and parameter you add or modify.
- **Final switch settings.** Change the three switches from 1 to 0, and type the values of the calibrated parameters into the equations, so that running the model reproduces your calibrated simulation.
- **The report.** It contains the calibration table with your preferred values and comments, your explanation of the history, your answers to D1 to D3 including the simple high-level causal diagram, and your answers to E1 and E2.

| Equation | Units of each side |
|---|---|
| $AR = (a + qA/N)\,P$ | $a$ and $q$: 1/year; $A/N$: dimensionless; $P$: million households; $AR$: million households per year |
| $B_d = uA$ | $u$: units per household; $A$: million households; $B_d$: million units |
| Purchases $= R + (B_d - B)/AT$ | $R$: million units per year; $(B_d - B)/AT$: million units divided by years |
| $dE/dt = $ Purchases | $E$: million units; Purchases: million units per year |
| Price $= (1+\mu)C_0(E/E_0)^{\lambda}$ | $E/E_0$ and $\lambda$: dimensionless; $C_0$: dollars per unit |
| NI $=$ Purchases $\cdot\,\mu C - FC$ | million units per year times dollars per unit: million dollars per year; $FC$: million dollars per year |

Notice that the equation for $B_d$ forces you to write the desired number of units per household, $u$, as a quantity with units. Without it, "adopters" would be added to "units", which is exactly the confusion between adoption and purchase that Section 12.4 warns about.

## 12.11 Exercises

1. **(Concept)** Name the three switches of the VCR model. For each, say what is exogenous when it equals 1, and which loop of Section 12.5 becomes active when you set it to 0 (starting with all three at 1).
2. **(Computation)** Compute the learning-curve exponent $\lambda$ for $f = 0.3$ and for $f = 0.1$. With $C_0 = 1900$ and a markup of 0.2, what is the price after cumulative experience has grown by a factor of 32 in each case? What factor multiplies cost when experience triples, for $f = 0.2$?
3. **(Computation)** In the purchase equation, let $A = 25$ million households, $u = 1$, $B = 20$ million units, $R = 1.5$ million units per year. Find Purchases for $AT = 1/12$, $AT = 1/2$ and $AT = 1$. Then set $B = 26$ and find Purchases for $AT = 1/12$.
4. **(Derivation)** Show that for any purchase formulation $\text{Purchases} = R + dB/dt$. When the floor is inactive, show that $B_d - B$ satisfies $d(B_d - B)/dt = dB_d/dt - (B_d - B)/AT$. If $B_d$ grows steadily at $s = 6$ million units per year, find the constant lag $B_d - B$ for $AT = 1/12$ and for $AT = 1/2$. How long does a step in $B_d$ take to close 95 percent of its gap, for $AT = 1/12$?
5. **(Concept)** Which of these purchase rules are dimensionally consistent, if $R$ is in million units per year, $B$ and $B_d$ in million units and $AT$ in years? (a) $R + (B_d - B)/AT$. (b) $R + (B_d - B)\cdot AT$. (c) $R + (B_d - B)$. Explain, and say why the model's $B_d = uA$ needs $u$ in units per household.
6. **(Computation)** With a launch price of \$2280 and $N = 71$ million, find the smallest reference price for which at least 5 percent of households are willing at launch. For that value, what is the willing population? Explain why the reference price must exceed the launch price for the model to start at all.
7. **(Computation)** In one year the data say sales 8.0, price 400 and adoption 0.30, and a model run gives sales 7.2, price 440, adoption 0.26. Using the normalisations of Section 12.7, find that year's contribution to SSE and say which series contributes most.
8. **(Application)** A data set shows price \$700 when cumulative sales are 8 million units and \$350 when they are 64 million, and 85 percent of households own the product when its price is \$300. Estimate $f$ and the reference price. If the launch price was \$1800, is the estimate consistent with a model that can start?
9. **(Derivation)** Two parameter sets, ($f = 0.20$, $E_0 = 0.1$) and ($f = 0.18$, $E_0 = E_0'$), are to produce the same price at cumulative sales $C = 96.2$ million units. Find $E_0'$. Then compare the two cost factors at $C = 10$ and at $C = 1$. What does this say about which part of the history identifies $E_0$?
10. **(Derivation)** For a saturated market with constant adopters $A$, constant desired units one per household, and no population growth, show that replacement purchases settle at $A/\tau$. Compute this for $A = 63.9$ million and $\tau = 4, 8, 12, 16$ years. What does it imply about the long-run market of a product that lasts four times longer?
11. **(Derivation)** Prove that if demand $D = D_0e^{rt}$ and capacity obeys $dK/dt = (D - K)/\tau_c$, the proportional solution is $K = D/(1 + r\tau_c)$. With $r = 0.360$ per year and $\tau_c = 1.5$ years, find the unfilled fraction. What adjustment time keeps capacity at 90 percent of demand?
12. **(Computation)** Take one Euler step of $\Delta t = 0.25$ year from the launch state ($N = 71$, $A = 0$, $E = 0.1$, $B = 0$, empty delay chain, $a = 0.008$, $q = 0.65$, $P_{\text{ref}} = 2500$, $C_0 = 1900$, $\mu = 0.2$, $AT = 1/12$). Find $N$, $A$ and Purchases at $t = 0.25$, and then the adoption rate at $t = 0.25$.
13. **(Computation)** With the loss profile in Section 12.7 for the useful life ($\tau = 7, 8, 9$ gave SSE 0.07793, 0.00596 and 0.05455 with all other parameters at truth), fit a parabola through the three points and find the $\tau$ that minimises it. Compare it with the true value 8.
14. **(Derivation)** In Worked Example 12.3 purchases grow as $e^{kt}$ with $k = 0.3$. Show that for large $t$, $\ln(\text{price})$ falls linearly with slope $\lambda k$. Find the slope and the time over which price halves. Compare with the slope of $\ln(\text{price})$ between $t = 20$ and $t = 25$.
15. **(Application)** Use the scorecard of Section 12.8. A start-up with a limited budget can measure only one of the six parameters accurately. Which would you choose if its decision is (a) how big a factory to build, (b) whether to price at a constant markup? Argue from the swings, and say what the scorecard cannot tell you.
16. **(Application)** The model says faster adoption means a deeper drop in sales. Explain this in words for a manager, without using the word "loop", in at most five sentences, and propose one thing the firm could do during the trough.

### Solutions

> **Solution 12.1**
>
> Switch for Exogenous Purchase Rate: when it equals 1, purchases are a test input (a step), so the installed base is tested alone. Setting it to 0 makes purchases the endogenous rate: loops B2 (adjustment), B3 and R3 (replacement) now run through the purchase formula, and with adoption feeding the desired base the adoption sector now drives sales.
>
> Switch for Exogenous Purchases: when it equals 1, production experience follows an exogenous growing series, so the learning curve is tested alone. Setting it to 0 makes experience the accumulation of purchases: the link from sales to price exists, but price still does not feed back into adoption.
>
> Switch for Exogenous Price: when it equals 1 the price is a test input, so the adoption sector is tested alone. Setting it to 0 sends the learning-curve price into the fraction willing to adopt: R2 is closed. R1 and B1 already run inside the adoption sector, and B2, B3 and R3 were activated by the first switch.

> **Solution 12.2**
>
> $\lambda = \log_2(0.7) = \ln 0.7/\ln 2 = -0.5146$ for $f = 0.3$; $\lambda = \log_2 0.9 = -0.1520$ for $f = 0.1$.
>
> A factor of 32 is five doublings. Cost is multiplied by $0.7^5 = 0.16807$ and $0.9^5 = 0.59049$. Starting from a price of $1.2 \times 1900 = 2280$ the prices are $2280 \times 0.16807 = \$383.20$ ($f = 0.3$) and $2280 \times 0.59049 = \$1346.32$ ($f = 0.1$).
>
> For tripling with $f = 0.2$: $3^{\lambda} = 3^{-0.32193} = 0.7021$, so cost falls by 29.8 percent, more than the 20 percent of a doubling, but less than the 36 percent of two doublings (a factor of 4).

> **Solution 12.3**
>
> The gap is $B_d - B = 25 - 20 = 5$.
>
> $AT = 1/12$: $1.5 + 5 \times 12 = 61.5$ million units per year. $AT = 1/2$: $1.5 + 5 \times 2 = 11.5$. $AT = 1$: $1.5 + 5 = 6.5$.
>
> With $B = 26$ the gap is $-1$ and $AT = 1/12$ gives $1.5 + (-1)(12) = -10.5$, so the floor sets Purchases to 0.

> **Solution 12.4**
>
> $B$ has inflow Purchases and outflow $R$, so $dB/dt = \text{Purchases} - R$, hence $\text{Purchases} = R + dB/dt$. With the floor inactive, Purchases $= R + (B_d - B)/AT$, so $dB/dt = (B_d - B)/AT$. Differentiating the gap $g = B_d - B$: $dg/dt = dB_d/dt - dB/dt = dB_d/dt - g/AT$.
>
> Steady lag: if $g$ is constant, $dg/dt = 0$, so $g = AT \cdot dB_d/dt = AT \cdot s$. With $s = 6$: $g = 6/12 = 0.5$ million units for $AT = 1/12$, and $g = 6 \times 0.5 = 3$ for $AT = 1/2$.
>
> Step: with $dB_d/dt = 0$ after the step, $g(t) = g_0e^{-t/AT}$, and 95 percent closed means $e^{-t/AT} = 0.05$, so $t = AT \ln 20 = (1/12)(2.9957) = 0.2496$ years, about three months.

> **Solution 12.5**
>
> (a) Consistent: both terms are million units per year. (b) Not consistent: $(B_d - B)\cdot AT$ has units million units times years, not million units per year. (c) Not consistent: it adds million units per year to million units. The gap must be divided by a time.
>
> $B_d = uA$ needs $u$ in units per household because $A$ is in households and $B_d$ in units: $(\text{units/household}) \times \text{households} = \text{units}$. With $u = 1$ the number does not change, but the units do, and Vensim's consistency check will flag a missing unit.

> **Solution 12.6**
>
> FWA at launch is $(P_{\text{ref}} - 2280)/P_{\text{ref}} \ge 0.05$, i.e. $P_{\text{ref}} - 2280 \ge 0.05P_{\text{ref}}$, so $P_{\text{ref}} \ge 2280/0.95 = 2400$. The willing population is $0.05 \times 71 = 3.55$ million households.
>
> If $P_{\text{ref}} \le 2280$ then FWA is 0 at launch, $M = 0$, $P = 0$ and adoption is zero because both terms of $AR$ are proportional to $P$; no purchases means no experience, no price decline, and the state never changes.

> **Solution 12.7**
>
> Normalised errors: sales $(7.2 - 8.0)/16 = -0.05$; price $(440 - 400)/2280 = 0.017544$; adoption $0.26 - 0.30 = -0.04$. Squares: 0.0025, 0.000308, 0.0016. Sum: 0.004408.
>
> The sales series contributes most (0.0025, 57 percent), then adoption.

> **Solution 12.8**
>
> Learning curve: from 8 to 64 is $\log_2 8 = 3$ doublings; price fell by $350/700 = 0.5$, so the factor per doubling is $0.5^{1/3} = 0.7937$ and $f = 0.206$.
>
> Ceiling: $0.85 = 1 - 300/P_{\text{ref}}$, so $P_{\text{ref}} = 300/0.15 = \$2000$.
>
> Consistency: the launch price \$1800 is below \$2000, so the launch FWA is $(2000 - 1800)/2000 = 0.10$ and the model starts. (Had the launch price been \$2280 the estimate would give a dead start, which would be a sign that the linear demand function does not suit the data.)

> **Solution 12.9**
>
> With $\lambda_1 = \log_2 0.8 = -0.32193$ and $C = 96.2$: $1 + C/0.1 = 962$ and the cost factor is $962^{-0.32193} = 0.10952$. The second set has $\lambda_2 = \log_2 0.82 = -0.28630$. We need $(1 + C/E_0')^{\lambda_2} = 0.10952$, so $1 + C/E_0' = 0.10952^{1/\lambda_2}$. Here $\ln 0.10952 = -2.2116$, and dividing by $-0.28630$ gives 7.725, so $1 + C/E_0' = e^{7.725} \approx 2264$. Then $E_0' = 96.2/2263 = 0.0425$.
>
> At $C = 10$ the cost factors are 0.2263 (first set) and 0.2092 (second): 7.6 percent lower. At $C = 1$: 0.4621 and 0.4001, 13.4 percent lower. The two sets agree at the large-experience end, where we forced them to, and disagree early. So the early history, the first years of price, is what identifies $E_0$ and $f$ separately; with noisy data from only the late years they cannot be told apart.

> **Solution 12.10**
>
> The stock of units in use $B$ has constant inflow (replacement purchases $S$). It stops changing when the outflow (retirements) equals the inflow. With a delay of mean $\tau$, a constant inflow $S$ produces a stock $S\tau$ (each unit stays on average $\tau$ years). Setting the stock to its target, $S\tau = A$, so $S = A/\tau$.
>
> With $A = 63.9$: 15.98 ($\tau = 4$), 7.99 (8), 5.33 (12) and 3.99 (16) million units per year. A product that lasts four times longer has a long-run market one quarter the size, even though the same number of households own it.

> **Solution 12.11**
>
> Substituting $K = kD$ into the equation and using $dD/dt = rD$: $krD = (D - kD)/\tau_c$. Divide by $D$: $kr\tau_c = 1 - k$, so $k(1 + r\tau_c) = 1$ and $k = 1/(1 + r\tau_c)$. The difference of two solutions obeys $dx/dt = -x/\tau_c$, which decays, so the proportional solution is the long-run one.
>
> With $r = 0.360$, $\tau_c = 1.5$: $r\tau_c = 0.54$, $k = 1/1.54 = 0.649$; the unfilled fraction is 0.351. For $k = 0.9$: $r\tau_c = 1/0.9 - 1 = 0.1111$, so $\tau_c = 0.1111/0.360 = 0.309$ years.

> **Solution 12.12**
>
> At $t = 0$: FWA $= (2500 - 2280)/2500 = 0.088$, $M = 0.088 \times 71 = 6.248$, $P = 6.248$, $AR = (0.008 + 0)\times 6.248 = 0.049984$. Purchases $= \max(0, 0 + (0 - 0)\times 12) = 0$, so experience stays 0.1 and the chain stays empty.
>
> Step: $N = 71(1 + 0.016 \times 0.25) = 71.284$; $A = 0 + 0.25 \times 0.049984 = 0.012496$.
>
> At $t = 0.25$: $R = 0$ (the chain is empty), so Purchases $= 0.012496 \times 12 = 0.149952$, about 0.15 million units per year. Price is unchanged at \$2280 (experience is unchanged), so FWA $= 0.088$ and $M = 0.088 \times 71.284 = 6.273$, $P = 6.273 - 0.012496 = 6.2605$, and $AR = (0.008 + 0.65 \times 0.012496/71.284)\times 6.2605 = 0.0081140 \times 6.2605 = 0.05080$ million households per year.

> **Solution 12.13**
>
> Parabola through $(7, f_0)$, $(8, f_1)$, $(9, f_2)$ with spacing $h = 1$: the minimum is at $x^\ast = 8 - \dfrac{f_2 - f_0}{2(f_2 - 2f_1 + f_0)}$. Here $f_2 - f_0 = 0.05455 - 0.07793 = -0.02338$ and $f_2 - 2f_1 + f_0 = 0.05455 - 0.01192 + 0.07793 = 0.12056$. So $x^\ast = 8 + 0.02338/0.24112 = 8.097$.
>
> The estimate 8.10 is close to the true 8: a parabola is a good approximation near the minimum, but its vertex is pulled slightly to the right because the loss rises more slowly for longer lives than for shorter ones (0.0546 against 0.0779), which is asymmetry the parabola cannot represent.

> **Solution 12.14**
>
> Purchases $P(t) = e^{kt}$ gives $E(t) = E_0 + (e^{kt} - 1)/k$. For large $t$, $E \approx e^{kt}/k$, so $\ln E \approx kt - \ln k$ and $\ln(\text{price}) = \ln(\text{price}_0) + \lambda\ln(E/E_0) \approx \text{const} + \lambda k t$. The slope is $\lambda k = -0.32193 \times 0.3 = -0.09658$ per year.
>
> Price halves in $\ln 2/0.09658 = 7.18$ years. Between $t = 20$ and 25 the actual slope is $-0.09670$, in agreement to 0.1 percent; between $t = 5$ and 10 it is $-0.1091$, steeper because experience is still catching up from the starting offset.

> **Solution 12.15**
>
> (a) For the factory size the relevant outputs are the size and the timing of sales. Setting aside the $P_{\text{ref}}$ cliff, sales at year 20 swing most with $\tau$ (a swing of 4.7 million units per year, from 14.5 to 9.9, against 1.5 for $f$ and under 0.5 for $q$, $E_0$ and $a$), while the adoption share at year 10 responds mostly to $P_{\text{ref}}$, $f$ and $q$. Measuring the useful life (a cheap survey of how long units last) is the best choice, since it fixes the long-run replacement market $A/\tau$ that the factory must serve.
>
> (b) For the markup question, $f$ is the parameter whose change by 20 percent in either direction flips cumulative income from 4188 to $-720$ million dollars, the largest smooth swing. But $f$ has a trap: the swing is large because the model keeps the markup constant, which is precisely what the question puts in doubt.
>
> The scorecard cannot tell what omitted structure would matter, how the parameters interact (the correlation of $f$ and $E_0$ is 0.93), or how likely each parameter value is. It measures local sensitivity only.

> **Solution 12.16**
>
> A sample answer. "When customers spread the word faster, almost everyone who will ever buy the product buys it within a few years, so sales peak much higher and then fall sharply when the pool of new buyers is used up. Replacement purchases arrive only when those first units wear out, about eight years later, so for several years the market is thin. In our model a doubling of adoption speed raises the peak by 60 percent and then cuts sales by almost two thirds. A firm that expects this should not build capacity for the peak. During the trough it could sell service or upgrades to the installed base, or encourage early replacement with new features."
>
> (Five sentences; the numbers are those of Section 12.8: a peak of 19.4 against 12.2 is an increase of 59 percent, and a fall of 64.5 percent.)

## 12.12 Summary

The product-lifecycle model is built from sectors that can be tested alone and then connected. Connecting them means setting three switches to zero, and doing so closes loops that no sector contains: above all the learning loop R2, in which adoption drives purchases, purchases build experience, experience lowers cost and price, and a lower price enlarges the population willing to adopt. The purchase rate of the integrated model is replacement plus an adjustment toward the desired installed base, with a floor at zero, and it makes adoption (households per year) and purchases (units per year) distinct flows, linked by the identity $\text{Purchases} = R + dB/dt$.

In the integrated run the market takes off because word of mouth and learning reinforce each other, and the willing population grows nine times in six years. Sales peak when the pool of potential adopters is used up, fall for a few years because first purchases collapse before the replacement echo arrives, and recover as retirements of boom-era units come due. Calibration chooses parameters to fit the three series, and a fitted model passes through data by construction: parameters trade off against one another (here $f$ with $E_0$, at a correlation of 0.93), so the data pin down combinations. Sensitivity analysis shows that faster adoption deepens the sales drop, that the learning curve creates the market and under a constant markup can destroy profit, and that long product lives thin the replacement market. The critique ranks omissions by their effect on the decisions the model is supposed to inform, and our own ranking puts capacity first.

- $\lambda = \log_2(1 - f)$; price $= (1 + \mu)C_0(E/E_0)^{\lambda}$.
- Purchases $= \max(0, R + (uA - B)/AT)$; sales $=$ replacement $+$ growth of the installed base.
- Closing all three switches creates the learning loop R2; a reference price below the launch price gives a dead start.
- Calibrate only parameters the data can tell apart; check the loss against its noise floor; correlation reveals trade-offs.
- Long-run replacement demand is $A/\tau$; capacity chasing growth rate $r$ with adjustment time $\tau_c$ serves $1/(1 + r\tau_c)$ of demand.
- All numerical results here belong to our illustrative implementation, not to the real VCR data.

## Sources

- MIT OpenCourseWare, 15.871 Introduction to System Dynamics, Fall 2013 (John Sterman): https://ocw.mit.edu/courses/15-871-introduction-to-system-dynamics-fall-2013/
- Assignment 4, "Modeling Product Adoption and Diffusion: The VCR Market": parts A to F, including the three switch settings, the learning-curve equations, the purchase-rate requirements, the calibration table, parts D and E and the submission standards.
- Assignment 4, Calibration Parameters Table (the template of six parameters).
- Assignment 3, "How to Load Data into Vensim" (Control Panel and Datasets, exact variable names).
- Assignment 1, "SARS Tutorial (Understanding Epidemics Using VensimPLE)" (Parameter Changes, multiple runs as datasets, SyntheSim).
- Recitation 4, "Modeling Product Adoption and Diffusion" (slides): the historical-data upload step and the modified Bass structure.
- Supplementary and beyond the course: the Python implementation of the model, the twin calibration experiment, the correlation analysis, the capacity-lag derivation and the ranking of limitations. They are the author's, and are not taken from the course. The values of $a$, $q$, $P_{\text{ref}}$, $\tau$, $f$, $E_0$ and the fixed cost are our illustrative choices, not estimates from the VCR data, which the extracted course text does not contain.
- John D. Sterman, Business Dynamics (Chapters 9 to 11 and 17, referenced by the assignment): background reading named by the course, not reproduced here.
