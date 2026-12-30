## 11.1 Why did a \$2500 machine become a \$250 machine?

When the VCR was introduced in the United States in 1975 it cost close to \$2500. By the early 1990s you could buy one for a few hundred dollars. Assignment 4 of 15.871 shows the data: the average price fell for almost two decades. As the price fell, more and more households were willing and able to buy, and sales rose. That is a story with a feedback loop hidden in it. Lower prices bring more buyers. More buyers mean more units produced. More production teaches the industry how to make the product more cheaply. Cheaper production allows lower prices.

Chapter 10 built the adoption side of this story: the Bass diffusion model, extended so that the population willing to adopt depends on price. This chapter builds the other side, the side that explains *why the price falls*. The tool is the **learning curve**, one of the most widely used formulations in system dynamics and in business strategy. It says that unit costs fall by a fixed fraction every time cumulative production experience doubles. Assignment 4 calls the exponent of this law the *Learning Curve Strength*, and the first job of this chapter is to derive that exponent and understand what it means.

The learning curve is our first serious **nonlinear** formulation: a power law, not a straight line. Building it raises a second, more general issue. Real systems are full of quantities that cannot be negative (people, machines, purchases) or cannot exceed a limit (a fraction cannot be more than 1). A model built from simple formulas can quietly break these rules when it is pushed hard, and when it breaks them its output is nonsense. The course meets this problem twice in Assignment 4: potential adopters are written as $\max(0, M - A)$, and the purchase rate must be made "robust under extreme conditions" because purchases cannot be negative. Recitation 4 of the course lists the two methods we will develop for finding such problems before they mislead anyone: **partial model tests** and **robustness under extreme conditions**.

So the chapter has three parts. Sections 11.2 to 11.5 build the learning curve, cumulative experience and price. Section 11.6 closes the feedback loop between learning and adoption. Sections 11.7 to 11.9 turn to the craft of making a nonlinear model trustworthy: bounded formulations, testing each sector on its own, and pushing the model to absurd conditions to see whether it still obeys the laws of the world it describes.

## 11.2 The learning curve: a fixed fraction per doubling

### The pattern in the data

Assignment 4 gives an example from outside the VCR industry: solar photovoltaic modules. Over roughly thirty years, the assignment reports, prices fell dramatically, with an average cost reduction of about 20 percent per doubling of cumulative experience. The same pattern, a constant percentage drop per doubling, has been reported for a wide range of products, and the assignment adopts it for VCRs. As the assignment notes, citing Chapter 10 of Sterman's *Business Dynamics*, the cost reductions can come from several sources at once: learning by doing, economies of scale and other processes. The learning curve does not distinguish between them. It is a compact summary of their combined effect, expressed in terms of one driver, cumulative experience.

Two words in that statement deserve attention.

*Cumulative.* The driver is not how many units you make this year but how many you have made *in total, ever*. A factory that has built 10 million units knows things that a factory that has built 10 thousand does not, even if both are producing at the same rate today. Experience is a stock: it accumulates and, in the basic formulation, never drains.

*Doubling.* The cost drop is tied to *proportional* growth of experience, not to a fixed number of extra units. Going from 1000 to 2000 units cumulative is one doubling; so is going from 1 million to 2 million. Each doubling earns the same fractional cost reduction. This means that the second thousand units, which double the first thousand, teach as much (proportionally) as the second million units do later on. Early in a product's life, experience doubles quickly and costs fall fast. Later, each doubling takes far more production, and costs fall more slowly.

### An analogy, and where it breaks

Think of learning to type. Your first hour of practice might double your speed. Your next hour helps, but less. To get the same improvement again, you need to double your total practice: two more hours, then four, then eight. Improvement per hour falls, but improvement per *doubling* of total practice stays roughly constant.

The analogy breaks in two places. First, a typist reaches a physical ceiling: no amount of practice gets you to a thousand words a minute. The pure learning curve has no floor; it predicts costs falling toward zero forever. Section 11.9 returns to this as an extreme-condition problem. Second, an industry's experience is not one person's skill. It includes better machines, larger plants, redesigned components and supplier learning, which is why the course is careful to say the curve can summarise several mechanisms at once.

### The definition

> **Definition: learning curve**
>
> A **learning curve** (or experience curve) is a relation between the unit cost $C$ of a product and the cumulative production experience $E$ such that every doubling of $E$ reduces $C$ by the same fraction $f$, the **cost reduction per doubling of experience**. If the cost is $C_1$ when experience is $E_1$, then the cost is $(1 - f)C_1$ when experience reaches $2E_1$, whatever the starting value $E_1$.

Here $f$ is a pure number (dimensionless), usually between 0 and 1. A "70 percent curve" in business language means $f = 0.3$: after each doubling, cost is 70 percent of what it was. The solar example has $f \approx 0.2$, an "80 percent curve".

Let us see what the definition implies before writing any formula. Take $f = 0.2$ and a starting cost of \$1000 per unit at $E_0$ units of experience. Then:

| Cumulative experience | Doublings so far | Unit cost |
|---|---|---|
| $E_0$ | 0 | \$1000 |
| $2E_0$ | 1 | \$800 |
| $4E_0$ | 2 | \$640 |
| $8E_0$ | 3 | \$512 |
| $16E_0$ | 4 | \$409.60 |

Each row multiplies the cost by 0.8. After $n$ doublings the cost is $1000 \times 0.8^n$. The table answers the question only at doublings. What is the cost at $3E_0$, or at $10E_0$? To answer, we need the formula that the definition forces.

## 11.3 The power law and its exponent

### From "per doubling" to a formula

Assignment 4 writes the core of the learning curve in Vensim as two equations:

$$
\begin{aligned}
\text{Unit Cost} &= \text{Initial Unit Cost} \times \text{Effect of Experience on Cost},\\
\text{Effect of Experience on Cost} &= \left(\frac{\text{Cumulative Experience}}{\text{Initial Experience}}\right)^{\text{Learning Curve Strength}} .
\end{aligned}
$$

In symbols, following Recitation 4,

$$
C = C_0 \left(\frac{E}{E_0}\right)^{\gamma},
$$

where:

- $C$ is the unit cost (dollars per unit) when cumulative experience is $E$;
- $E$ is cumulative production experience (units: the total number of units ever produced);
- $C_0$ is the initial unit cost, the cost when $E = E_0$;
- $E_0$ is the initial experience, the cumulative production at the start of the simulation;
- $\gamma$ (Greek "gamma") is the exponent the course calls the **learning curve strength**.

The ratio $E/E_0$ is dimensionless (units divided by units), so raising it to any power is legal and $C$ has the same units as $C_0$. The factor $(E/E_0)^{\gamma}$ is what the assignment calls the *Effect of Experience on Cost*: a dimensionless multiplier that equals exactly 1 at the start, because $(E_0/E_0)^{\gamma} = 1^{\gamma} = 1$. Section 11.7 explains why writing nonlinear effects as multipliers normalised to 1 is good practice.

### Deriving the strength

Now impose the definition. Start at $E = E_0$, where the cost is $C_0$. Double the experience to $2E_0$. The learning curve says the cost must now be $(1 - f)C_0$. The formula says the cost is $C_0(2E_0/E_0)^{\gamma}$. Setting the two equal:

$$
(1 - f)\,C_0 = C_0\left(\frac{2E_0}{E_0}\right)^{\gamma} = C_0\, 2^{\gamma} .
$$

Divide both sides by $C_0$ (legal because a cost is positive, so $C_0 \neq 0$):

$$
1 - f = 2^{\gamma} .
$$

To get $\gamma$ out of the exponent, take natural logarithms of both sides. The logarithm of a power is the exponent times the logarithm of the base, $\ln(2^{\gamma}) = \gamma \ln 2$, so

$$
\ln(1 - f) = \gamma \ln 2 \quad\Longrightarrow\quad \gamma = \frac{\ln(1 - f)}{\ln 2} = \log_2(1 - f) .
$$

The last step uses the change-of-base rule $\log_b x = \ln x / \ln b$. This is exactly the formula in Assignment 4 and Recitation 4. Both sources explain why the model is built this way: $f$ has a far more intuitive meaning than $\gamma$, so the modeller enters $f$ as a constant and lets the model compute $\gamma$ from it.

Two facts follow at once.

- **The sign.** For $0 < f < 1$ we have $0 < 1 - f < 1$, so $\ln(1 - f) < 0$. Since $\ln 2 > 0$, the strength $\gamma$ is *negative*. A negative exponent makes $(E/E_0)^{\gamma}$ shrink as $E$ grows, which is what a falling cost needs.
- **The special cases.** $f = 0$ (no learning) gives $\gamma = \ln 1/\ln 2 = 0$ and $C = C_0$ always. $f = 0.5$ gives $\gamma = \log_2 0.5 = -1$, so $C = C_0 E_0/E$: cost inversely proportional to experience. As $f \to 1$, $\ln(1 - f) \to -\infty$: a curve that wiped out all cost in one doubling would need an infinitely steep exponent, and $f = 1$ itself makes the formula undefined.

> **Worked example 11.1: the recitation's 70 percent curve**
>
> Recitation 4 uses $f = 0.3$, a 30 percent cost reduction per doubling. Then $1 - f = 0.7$ and
>
> $\gamma = \dfrac{\ln 0.7}{\ln 2} = \dfrac{-0.356675}{0.693147} = -0.514573 .$
>
> Sanity check: $2^{-0.514573} = e^{-0.514573 \times 0.693147} = e^{-0.356675} = 0.7000$. One doubling multiplies cost by 0.7, as required.
>
> The recitation slide quotes the value as 0.5146 (and "approximately 0.51"). Because $\ln 0.7$ is negative, the exponent itself is $-0.5146$; the slide's number is its size. Keep the sign in your model: if you type $+0.5146$ into the exponent, costs *rise* by a factor $2^{0.5146} = 1.43$ with every doubling.

### The rule holds from any starting point

The derivation used only the first doubling, from $E_0$ to $2E_0$. Does the power law also give a reduction of $f$ for the doubling from $E_1$ to $2E_1$, for any $E_1$? Compute the ratio of costs:

$$
\frac{C(2E_1)}{C(E_1)} = \frac{C_0 (2E_1/E_0)^{\gamma}}{C_0 (E_1/E_0)^{\gamma}} = \left(\frac{2E_1/E_0}{E_1/E_0}\right)^{\gamma} = 2^{\gamma} = 1 - f .
$$

The $C_0$, the $E_0$ and the $E_1$ all cancel. That is the special property of power laws: the effect of multiplying the input by some factor does not depend on where you start. The same computation with any factor $k$ in place of 2 gives

$$
\frac{C(kE_1)}{C(E_1)} = k^{\gamma} .
$$

So the learning curve answers our earlier question. With $f = 0.2$, $\gamma = \log_2 0.8 = -0.321928$, and a *tenfold* increase in experience multiplies cost by $10^{-0.321928} = 0.4765$: costs fall by about 52 percent per tenfold growth in experience. A tripling multiplies cost by $3^{-0.321928} = 0.7021$.

### Why the power law is the only answer

The definition of a learning curve speaks only about doublings. Could some other formula also satisfy it? The honest answer is yes, unless we add one natural requirement, and it is worth seeing why. The requirement is that the curve behaves the same way for *every* proportional change, not only for doublings.

> **Theorem 11.1 (power laws are the scale-free cost curves)**
>
> Let $C(E)$ be a positive, continuous function for $E > 0$. Suppose that for every factor $k > 0$ the ratio $C(kE)/C(E)$ does not depend on $E$. Then there is a constant $\gamma$ with $C(E) = C(E_0)(E/E_0)^{\gamma}$ for all $E > 0$ and any reference value $E_0 > 0$. Conversely, every such power law has this property.

**Proof.** Write $h(k) = C(kE)/C(E)$, which by hypothesis depends on $k$ only. For two factors $k_1$ and $k_2$, split the ratio in two by multiplying and dividing by $C(k_2E)$:

$$
h(k_1k_2) = \frac{C(k_1k_2E)}{C(E)} = \frac{C(k_1 \cdot k_2E)}{C(k_2E)} \cdot \frac{C(k_2E)}{C(E)} = h(k_1)\,h(k_2) .
$$

The first fraction is $h(k_1)$ because it is the ratio for factor $k_1$ starting from the point $k_2E$, and the ratio does not depend on the starting point. The function $h$ is positive and continuous, because $C$ is. Now turn products into sums by taking logarithms: define $\varphi(x) = \ln h(e^x)$ for every real $x$. Then

$$
\varphi(x + y) = \ln h(e^x e^y) = \ln\big(h(e^x)h(e^y)\big) = \varphi(x) + \varphi(y) .
$$

This is Cauchy's functional equation, and for a continuous $\varphi$ its only solutions are straight lines through the origin. The steps: putting $x = y = 0$ gives $\varphi(0) = 2\varphi(0)$, so $\varphi(0) = 0$. Adding $x$ to itself $n$ times gives $\varphi(nx) = n\varphi(x)$ for every positive integer $n$. Applying this to $x/n$ gives $\varphi(x) = n\varphi(x/n)$, so $\varphi(x/n) = \varphi(x)/n$. Combining, $\varphi(r) = r\varphi(1)$ for every positive rational $r$; and $\varphi(-x) = -\varphi(x)$ because $\varphi(x) + \varphi(-x) = \varphi(0) = 0$, which extends this to all rationals. Every real number is a limit of rationals and $\varphi$ is continuous, so $\varphi(x) = \gamma x$ for all real $x$, with $\gamma = \varphi(1)$. Translating back, $h(k) = e^{\varphi(\ln k)} = e^{\gamma\ln k} = k^{\gamma}$. Finally, with $k = E/E_0$, $C(E) = C(E_0)\,h(E/E_0) = C(E_0)(E/E_0)^{\gamma}$. The converse is the computation just before the theorem. ∎

Why the extra hypothesis matters: a function that wiggles in step with the doublings, such as $C_0(E/E_0)^{\gamma}\big(1 + 0.1\sin(2\pi\log_2(E/E_0))\big)$, satisfies the doubling rule exactly (Exercise 11.5) but is not a power law. Such curves would say that a smaller growth of experience can cut cost more than a larger one. For $f = 0.3$, growing experience by the factor $2^{3/4} = 1.68$ multiplies this cost by $0.7^{3/4}\times 0.9 = 0.689$, which is lower than the $0.7$ that a full doubling achieves; no one believes that. Requiring the same behaviour for every factor $k$ rules such curves out. So the power law is not just a convenient guess. It is the unique continuous formula that makes learning depend on *proportional* growth of experience.

### A table of strengths

Since the modeller chooses $f$ and the model computes $\gamma$, it helps to know how they correspond. The last column gives the factor $10^{\gamma}$ by which cost is multiplied when experience grows tenfold.

| Cost reduction per doubling $f$ | Strength $\gamma = \log_2(1 - f)$ | Cost multiplier per tenfold experience |
|---|---|---|
| 0 | 0 | 1 |
| 0.10 | $-0.1520$ | 0.7047 |
| 0.20 | $-0.3219$ | 0.4765 |
| 0.25 | $-0.4150$ | 0.3846 |
| 0.30 | $-0.5146$ | 0.3058 |
| 0.40 | $-0.7370$ | 0.1832 |
| 0.50 | $-1$ | 0.1 |

The relation between $f$ and $\gamma$ is itself nonlinear: going from $f = 0.1$ to 0.2 changes $\gamma$ by $0.17$, while going from 0.4 to 0.5 changes it by $0.26$.

### The straight line on log-log paper

Take natural logarithms of $C = C_0(E/E_0)^{\gamma}$:

$$
\ln C = \ln C_0 + \gamma\,(\ln E - \ln E_0) .
$$

In the variables $X = \ln E$ and $Y = \ln C$ this is the straight line $Y = (\ln C_0 - \gamma\ln E_0) + \gamma X$. Its slope is $\gamma$. That is why learning curves are almost always drawn on logarithmic axes, as in the solar photovoltaic chart of Assignment 4: on linear axes the curve drops steeply and then flattens, and it is hard to judge whether the data follow the law; on log-log axes the law is a straight line and departures from it are easy to see.

The figure below draws three learning curves, for $f = 0.1$, 0.2 and 0.3, with $C_0 = \$1000$ at $E_0 = 1$ (experience measured in multiples of the initial experience). Look first at the left panel, on ordinary axes. All three curves fall steeply at first and then flatten: most of the cost reduction happens early, when doublings come cheaply. Then look at the right panel, the same curves on logarithmic axes. Each becomes a straight line whose slope is $\gamma$. The dots mark the doublings, and on the right panel they are equally spaced along each line, one doubling per step.

<!-- visual:f11-1 -->

### Estimating the curve from data

The log-log line also gives the practical way to estimate $f$. Two observations of cost and cumulative experience determine the line.

> **Worked example 11.2: reading the learning curve forward**
>
> A product has unit cost $C_0 = \$2000$ when cumulative experience is $E_0 = 50{,}000$ units, and the cost reduction per doubling is $f = 0.25$. Then $\gamma = \log_2 0.75 = \ln 0.75/\ln 2 = -0.287682/0.693147 = -0.415037$.
>
> At $E = 150{,}000$ units, $E/E_0 = 3$ and $C = 2000 \times 3^{-0.415037}$. Compute the power through logarithms: $3^{-0.415037} = e^{-0.415037 \ln 3} = e^{-0.415037 \times 1.098612} = e^{-0.455965} = 0.633836$. So $C = \$1267.67$.
>
> At $E = 1.6$ million units, $E/E_0 = 32 = 2^5$: five doublings, so $C = 2000 \times 0.75^5 = 2000 \times 0.237305 = \$474.61$.
>
> At $E = 1$ million units, $E/E_0 = 20$, which is between four and five doublings ($\log_2 20 = 4.3219$). $C = 2000 \times 20^{-0.415037} = 2000 \times 0.288419 = \$576.84$. Check: this lies between the four-doubling cost $2000 \times 0.75^4 = \$632.81$ and the five-doubling cost \$474.61, as it must.

> **Worked example 11.3: estimating f from two observations**
>
> A firm's unit cost was \$1200 when it had produced 3 million units in total, and \$780 when the total reached 12 million. Between the observations experience grew by the factor $12/3 = 4$ and cost by the factor $780/1200 = 0.65$. The power law says $0.65 = 4^{\gamma}$, so
>
> $\gamma = \dfrac{\ln 0.65}{\ln 4} = \dfrac{-0.430783}{1.386294} = -0.310744 .$
>
> Then $1 - f = 2^{\gamma}$. Since $4 = 2^2$, two doublings multiplied cost by 0.65, so one doubling multiplies it by $\sqrt{0.65} = 0.806226$, and $f = 1 - 0.806226 = 0.1938$: about a 19 percent reduction per doubling, an "81 percent curve".
>
> Prediction: if the law continues, the next two doublings (to 48 million units) multiply cost again by 0.65, giving $780 \times 0.65 = \$507$.

Two observations determine a line, but they do not test whether the law holds. With real data you would plot many points on log-log axes and look for a straight trend, then fit the slope (for example by least squares on the logarithms). Assignment 4 asks you instead to calibrate $f$ by adjusting it until the simulated price path matches the historical data; Chapter 12 takes that up.

### Experiment with the curve

The interactive below lets you set $f$, the initial cost $C_0$, the initial experience $E_0$ and a target experience $E$, and shows the curve on both linear and log-log axes together with the strength $\gamma$, the number of doublings $\log_2(E/E_0)$ and the cost at $E$. Its defaults are the numbers of Worked example 11.2. Try three things. First, move $f$ and watch $\gamma$: notice that it is always negative for $f > 0$ and that it changes faster as $f$ grows. Second, keep $E$ fixed and change $E_0$: the cost at $E$ changes even though the "law" has not, because the number of doublings has changed. That observation is the subject of the next section. Third, switch on the optional cost floor, which is our own extension beyond the course, and notice that it bends the log-log line away from straight.

<!-- visual:i11-1 -->

### Assumptions and limitations

- The fraction $f$ is assumed constant over the whole life of the product. In reality, learning may be fast for a new design and slow once the process is mature.
- The curve has no floor: $C \to 0$ as $E \to \infty$ because $\gamma < 0$. Materials, energy and labour put a lower limit on real costs. Over the 20-year horizon of a typical model the floor may never bind, but an extreme-condition test (Section 11.9) will expose it.
- The basic formulation has no forgetting. Experience accumulates and never decays, even if production stops for years. Organisations that lose staff do forget.
- Learning, scale economies and other processes are combined into one driver. If scale economies dominate, costs depend on the *current* production rate, not on cumulative production, and would rise again if volume fell. The learning curve cannot represent that.

## 11.4 Cumulative experience: a stock of everything ever made

### Experience as an integral

Recitation 4 writes the experience in the learning curve formulation as an integral of the production rate:

$$
E_t = E_0 + \int_0^{t} e_s \, ds ,
$$

where $e_s$ is the rate of production at time $s$, in units per year. (The recitation slide writes $E_t$ as the integral of $e_s$ from 0 to $t$ and separately defines $E_0$ as the initial cumulative experience; we add the initial value to the integral explicitly, as a stock equation does.) In stock-and-flow language this is the simplest possible stock: one inflow, no outflow.

$$
\frac{dE}{dt} = e(t), \qquad E(0) = E_0 .
$$

Units check: $E$ is in units, $e$ in units per year, and $dE/dt$ in units per year. In Assignment 4 the inflow is the production of VCRs, which in the simple model equals the purchase rate: the model assumes the industry produces exactly what is bought, with no inventories. Because purchases can only be zero or positive (Section 11.9 makes sure of it), $E$ can only rise. That is what makes the learning curve a one-way ratchet: costs never go back up.

The rate of production does not appear in the cost formula at all. Two industries with the same cumulative experience have the same cost, whether one reached it quickly and the other slowly. The rate matters only through how fast it pushes $E$ along the curve.

### How fast does cost fall?

Differentiate the learning curve with respect to time. By the chain rule,

$$
\frac{dC}{dt} = \frac{dC}{dE}\cdot\frac{dE}{dt} = C_0\,\gamma\,\frac{1}{E_0}\left(\frac{E}{E_0}\right)^{\gamma - 1} e = \gamma\,\frac{C}{E}\,e .
$$

The last step uses $C_0(E/E_0)^{\gamma - 1}/E_0 = C_0(E/E_0)^{\gamma}/E = C/E$. Dividing by $C$ gives the **fractional rate of change of cost**:

$$
\frac{1}{C}\frac{dC}{dt} = \gamma\,\frac{e}{E} .
$$

This is the key equation of the section. The cost falls (fractionally) at a rate equal to the strength $\gamma$ times the *fractional growth rate of experience*, $e/E$. Units: $e/E$ is in (units per year)/(units) = 1/year, and $\gamma$ is dimensionless, so the right-hand side is a fractional rate per year, as the left-hand side is. Learning is fast when production is large compared with everything ever produced before, which is to say early in a product's life.

### Constant production: learning slows down

Suppose production is constant at $e$ units per year. Then $E(t) = E_0 + et$ and

$$
\frac{C(t)}{C_0} = \left(1 + \frac{e\,t}{E_0}\right)^{\gamma} .
$$

Take $f = 0.3$, $e = 200{,}000$ units per year and $E_0 = 200{,}000$ units, so that $E/E_0 = 1 + t$. Experience doubles at $t = 1$, doubles again at $t = 3$, again at $t = 7$ and again at $t = 15$. The cost ratio is $0.7$, $0.49$, $0.343$ and $0.2401$ at those times. The first 30 percent drop takes one year; the fourth takes eight. The fractional decline rate $\gamma e/E = -0.5146/(1 + t)$ per year starts at about 51 percent per year and falls to 3.2 percent per year at $t = 15$.

### Exponential production: learning at a steady pace

Now suppose production grows exponentially, $e(t) = e_0 e^{gt}$, with growth rate $g$ per year. Assignment 4 uses exactly this as a test input for the learning curve sector: the "Exogenous Purchase Rate is formulated to grow exponentially at a rate you specify, from an initial value you specify." Integrating,

$$
E(t) = E_0 + \int_0^t e_0 e^{gs}\,ds = E_0 + \frac{e_0}{g}\left(e^{gt} - 1\right) .
$$

(The integral of $e^{gs}$ is $e^{gs}/g$; evaluate between 0 and $t$.) If the initial experience happens to equal $e_0/g$, which is what experience would be if production had already been growing at rate $g$ forever, then the two constants cancel and $E(t) = E_0e^{gt}$ exactly. In that case

$$
\frac{C(t)}{C_0} = \left(e^{gt}\right)^{\gamma} = e^{\gamma g t} :
$$

cost falls exponentially at the steady fractional rate $\gamma g$. This matches the key equation, since $e/E = e_0e^{gt}/(E_0e^{gt}) = g$. Even when $E_0 \neq e_0/g$, the term $(e_0/g)e^{gt}$ eventually dominates $E(t)$, so $e/E \to g$ and the cost decline settles to the rate $\gamma g$.

> **Worked example 11.4: halving cost under exponential growth, and why initial experience matters**
>
> Let $f = 0.3$ (so $\gamma = -0.514573$), initial production $e_0 = 200{,}000$ units per year, growing at $g = 0.4$ per year.
>
> Case 1: $E_0 = 500{,}000 = e_0/g$. Cost falls at the steady rate $\gamma g = -0.205829$ per year. The halving time solves $e^{\gamma g t} = \tfrac12$, so $t = \ln 2/0.205829 = 3.3676$ years. Experience doubles every $\ln 2/0.4 = 1.7329$ years, and $3.3676/1.7329 = 1.9433$ doublings multiply cost by $0.7^{1.9433} = 0.5$. After five years, $C/C_0 = e^{-0.205829 \times 5} = 0.3573$.
>
> Case 2: same production, but $E_0 = 50{,}000$ units: the industry starts with one tenth the experience. After one year $E = 50{,}000 + 500{,}000(e^{0.4} - 1) = 295{,}912$ units, almost six times $E_0$, so $C/C_0 = 5.91825^{-0.514573} = 0.4005$: cost has fallen 60 percent in one year, versus $1 - 0.8140 = 18.6$ percent in Case 1. After five years $E = 3{,}244{,}528$ and $C/C_0 = 64.8906^{-0.514573} = 0.1168$.
>
> Same law, same production, very different cost paths. The initial experience $E_0$ decides how many doublings a given production volume buys. That is why Assignment 4 lists *Initial Experience* among the parameters to calibrate.

### Initial experience is a real parameter, not a detail

Worked example 11.4 shows the important lesson of this section. When the model starts, the product already has a history: prototypes, pilot plants, and the production of related products. $E_0$ summarises that history. If you set it too small, the model will predict an enormous early cost collapse, because the first few months of production double experience many times over. If you set it too large, learning will look sluggish. Since $C = C_0(E/E_0)^{\gamma}$ only ever uses the ratio $E/E_0$, the choice of $E_0$ is as consequential as the choice of $f$. (Exercise 11.15 pushes $E_0$ to an absurdly small value as an extreme-condition test.)

## 11.5 From cost to price, and from price to profit

### A constant markup

Customers do not see unit costs; they see prices. Assignment 4 links the two in the simplest possible way: "assume that the average price of VCRs is determined by unit costs and a (constant) markup." Write $m$ for the markup, a dimensionless fraction of cost, and $p$ for the average price in dollars per unit. Then

$$
p = (1 + m)\,C .
$$

A markup of $m = 0.2$ means the price is 20 percent above unit cost. Substituting the learning curve,

$$
p = (1 + m)\,C_0\left(\frac{E}{E_0}\right)^{\gamma} = p_0\left(\frac{E}{E_0}\right)^{\gamma}, \qquad p_0 = (1 + m)\,C_0 .
$$

So with a constant markup, the price follows *the same* learning curve as cost, with the same strength $\gamma$ and the same reduction per doubling $f$. That is why Assignment 4 can calibrate the learning curve against historical *price* data: on log-log axes, price and cost are parallel lines, separated by the constant $\ln(1 + m)$.

The assignment uses the markup in the opposite direction as well, to infer an unobserved cost from an observed price. Its calibration notes state an initial markup of 20 percent and an initial VCR price of about \$2300 per unit, so the initial unit cost is $2300/1.2 = \$1916.67$, which the assignment rounds to "about \$1900" per unit.

> **Worked example 11.5: price after three doublings**
>
> A product launches at a price of \$1800 with a markup of 25 percent ($m = 0.25$). The initial unit cost is $C_0 = 1800/1.25 = \$1440$. With $f = 0.2$, three doublings of experience multiply cost by $0.8^3 = 0.512$, so $C = 1440 \times 0.512 = \$737.28$ and the price becomes $p = 1.25 \times 737.28 = \$921.60$. Check: $1800 \times 0.512 = 921.60$. The price falls by the same 48.8 percent as cost.

### What the constant markup leaves out

The markup formulation makes price a pure *consequence* of cost. Real firms often price strategically. A firm that understands the learning curve may set its price *below* current cost at launch, to win volume, accumulate experience faster than its rivals and ride down the curve first. Others keep prices high while costs fall, to harvest profit. Competition also squeezes margins as more firms enter. None of this is in the simple model. It is a deliberate choice of model boundary, adequate for the assignment's purpose (understanding the diffusion of VCRs), but you should not use a constant markup to study pricing strategy.

### The profit and loss statement

Assignment 4 adds a simple profit and loss (P&L) statement for the industry. Its logic, in the assignment's words and order: cumulative profit is the accumulation of net income; net income is gross profit less fixed costs; gross profit is revenue less the cost of goods sold (COGS); revenue is determined by the purchase rate and the average price; COGS by the purchase rate and the unit cost. Writing $\text{PR}$ for the purchase rate in units per year (we avoid the letter $P$, which in Chapter 10 denotes potential adopters, and $F$ for fixed costs in dollars per year):

$$
\begin{aligned}
\text{Revenue} &= \text{PR}\cdot p, \qquad \text{COGS} = \text{PR}\cdot C,\\
\text{Gross Profit} &= \text{Revenue} - \text{COGS} = \text{PR}\,(p - C) = \text{PR}\cdot m\,C,\\
\text{Net Income} &= \text{Gross Profit} - F,\\
\frac{d}{dt}\,\text{Cumulative Profit} &= \text{Net Income} .
\end{aligned}
$$

Units: PR in units per year times price in dollars per unit gives dollars per year, a flow. Cumulative profit is a stock in dollars. The assignment says plainly what is omitted: when revenue is recognised, depreciation, taxes and the balance sheet. It also notes that fixed costs are assumed truly constant, whereas real general and administrative costs, depreciation and development costs change over time.

The gross profit line contains a surprise. With a constant *percentage* markup, the margin per unit is $mC$ dollars, and it falls as cost falls. Learning makes each unit less profitable in dollars.

> **Worked example 11.6: learning can squeeze profit**
>
> An industry sells $\text{PR} = 5$ million units per year at unit cost $C = \$400$ with markup $m = 0.2$, so $p = \$480$. Fixed costs are $F = \$250$ million per year.
>
> Revenue $= 5 \times 480 = \$2400$ million per year. COGS $= 5 \times 400 = \$2000$ million. Gross profit $= \$400$ million (check: $5 \times 0.2 \times 400 = 400$). Net income $= 400 - 250 = \$150$ million per year.
>
> Now learning cuts unit cost to \$300 while volume stays at 5 million. Price falls to \$360, gross profit to $5 \times 0.2 \times 300 = \$300$ million and net income to $\$50$ million per year.
>
> The break-even volume, where gross profit just covers fixed costs, is $F/(mC)$: $250/(0.2 \times 400) = 3.125$ million units at the old cost and $250/(0.2 \times 300) = 4.167$ million at the new cost.
>
> Learning helps the industry only if the lower price brings in enough extra volume. Whether it does is a question about the *loop* between price and adoption, which is the subject of the next section.

## 11.6 Closing the loop: learning, price and adoption

### Tracing the loop

Assignment 4 asks, in its sensitivity analysis: "what feedback loop is closed when adoption drives purchases, which in turn drives the accumulation of experience?" and wants "a simple, high-level causal diagram" of the feedback connecting purchases, price and adoption, suitable for senior management. Here is the chain, link by link, with each link's polarity (Chapter 5): a link is positive (+) if an increase in the cause, all else equal, raises the effect, and negative (−) if it lowers it.

1. Purchase rate → Cumulative experience: **+**. Purchases (production) are the inflow to the experience stock.
2. Cumulative experience → Unit cost: **−**. The learning curve, with $\gamma < 0$.
3. Unit cost → Price: **+**. Constant markup.
4. Price → Fraction willing to adopt: **−**. The linear demand curve of Chapter 10.
5. Fraction willing to adopt → Potential adopters: **+**. More willing households means more potential adopters, $P = \max(0, \text{FWA}\cdot N - A)$, as long as the floor is not binding.
6. Potential adopters → Adoption rate: **+**. The Bass formulation, $\text{AR} = aP + qPA/N$.
7. Adoption rate → Adopters → Desired installed base → Purchase rate: **+**. Adopters accumulate the adoption rate; each wants $u$ units; the stock-management formulation of Chapter 9 buys units to close the gap between desired and actual installed base.

The loop has two negative links (2 and 4). An even number of negative links makes a loop **reinforcing**: following an increase all the way round, the two inversions cancel and the original variable rises further. So learning and diffusion form a reinforcing loop. Call it the *learning curve loop*. More purchases, more experience, lower cost, lower price, more willing households, more adoption, more purchases.

The figure below draws this loop together with the loops it interacts with. Read the learning curve loop first (R2, drawn in the darkest colour, around the outside). Then notice the two loops of the Bass model inside it: word of mouth (R1, reinforcing) and market saturation (B1, balancing). Finally notice the installed base adjustment loop (B2) of Chapter 9 on the right.

<!-- visual:f11-2 -->

### One pass round the loop, in numbers

> **Worked example 11.7: how much does 10 percent more experience help?**
>
> Suppose the average price is $p = \$1500$, the reference price at which no one is willing to adopt is $P_{\text{ref}} = \$2500$, the total population is $N = 80$ million households and $f = 0.3$. Before any change, $\text{FWA} = (2500 - 1500)/2500 = 0.4$ and the willing population is $M = 0.4 \times 80 = 32$ million households.
>
> Now cumulative experience rises by 10 percent. Unit cost, and therefore price, is multiplied by $1.1^{\gamma} = 1.1^{-0.514573} = e^{-0.514573 \times 0.095310} = e^{-0.049044} = 0.952139$. The new price is $1500 \times 0.952139 = \$1428.21$.
>
> The new fraction willing is $(2500 - 1428.21)/2500 = 0.428716$, and $M = 0.428716 \times 80 = 34.30$ million households. A 10 percent gain in experience has made 2.30 million more households willing to buy, a 7.2 percent rise in the willing population.
>
> Those extra households flow into the potential adopters. As they adopt and buy, they add to experience, which lowers the price again: the reinforcing loop in action.

### What limits the loop

A reinforcing loop cannot run forever, and it is worth seeing what weakens this one.

- *Diminishing returns in learning.* Each extra unit adds less to the *proportional* growth of experience, $e/E$. Section 11.4 showed that constant production gives a cost decline rate that falls like $1/(1 + t)$.
- *Saturation of willingness.* FWA cannot exceed 1. In the linear demand curve FWA $= 1 - p/P_{\text{ref}}$, so each dollar of price cut adds $N/P_{\text{ref}}$ willing households. But as the price approaches zero there is little room left to cut, and once almost everyone willing has adopted, the market saturation loop B1 dominates.
- *Replacement.* After saturation, purchases are mostly replacements of retired units. Experience keeps growing, but now it lowers the price without bringing in many new adopters.

This is the interaction Assignment 4 asks you to explore in its question about a stronger or weaker learning curve: a strong learning curve speeds the growth phase, by enlarging the market faster, and also brings saturation sooner.

## 11.7 Nonlinear and bounded formulations

### Why a straight line is often wrong

A linear formula $y = a + bx$ is the easiest relation to write down and estimate. It has two properties that are often false in the world. Its effect is the same everywhere (each extra unit of $x$ changes $y$ by $b$, whatever the starting point), and its output is unbounded (make $x$ large enough and $y$ goes as high or as low as you like). The VCR model has three formulations that break with linearity in instructive ways.

1. **The power law** $C = C_0(E/E_0)^{\gamma}$ breaks the first property: the effect of an extra unit of experience depends on how much there already is.
2. **The bounded demand curve** $\text{FWA} = \max\big(0, \min(1, (P_{\text{ref}} - p)/P_{\text{ref}})\big)$ of Chapter 10 breaks the second. Assignment 4 calls it "a linear relationship, bounded, of course, between 0 and 1." Inside the range of prices from 0 to $P_{\text{ref}}$ it is linear; outside, it is flat.
3. **The floors** $P = \max(0, M - A)$ for potential adopters and $\text{PR} = \max(0, \cdot)$ for the purchase rate stop quantities that must be non-negative from going negative.

### MAX, MIN and clipping

The functions $\max(a, b)$ and $\min(a, b)$ return the larger and the smaller of their two arguments. (In Vensim they are written MAX and MIN.) Used with a constant, they put a floor or a ceiling under a quantity:

- $\max(0, x)$ equals $x$ when $x \ge 0$ and $0$ when $x < 0$: a **floor** at zero.
- $\min(1, x)$ equals $x$ when $x \le 1$ and $1$ when $x > 1$: a **ceiling** at one.
- $\max(L, \min(U, x))$, with $L \le U$, is $x$ clipped to the interval from $L$ to $U$: a **clip**.

The floor has a neat formula with the absolute value, $\max(0, x) = (x + |x|)/2$: when $x \ge 0$, $|x| = x$ and the right side is $x$; when $x < 0$, $|x| = -x$ and the right side is 0. For the clip, the order of the two operations does not matter when $L \le U$: $\max(L, \min(U, x)) = \min(U, \max(L, x))$ for every $x$ (Exercise 11.17 asks for the proof). That is why the assignment's FWA formula can be read either as "cap at 1, then floor at 0" or the other way round.

These functions are continuous: a small change in $x$ never makes the output jump. But they have *kinks*. At the kink, the slope changes suddenly, from 0 to 1 (reading left to right) in the case of the floor $\max(0, x)$. In a feedback model a kink means a loop can switch off abruptly. Chapter 9 made the point for the purchase rate: while the floor binds, the gap between the desired and actual installed base no longer drives purchases. The same happens to FWA. While the price is above $P_{\text{ref}}$, small price changes have no effect on willingness at all, so the price link of the learning curve loop is cut.

### Effects as normalised multipliers

The learning curve is written as Initial Unit Cost times Effect of Experience on Cost, and the effect is a dimensionless function that equals 1 at the initial condition. This pattern recurs throughout system dynamics. A variable $Y$ is written as a reference value $Y^{\ast}$ times one or more multipliers, each a function of a dimensionless ratio and each equal to 1 when its input is at its reference value:

$$
Y = Y^{\ast}\cdot \text{Effect}_1\!\left(\frac{X_1}{X_1^{\ast}}\right)\cdot \text{Effect}_2\!\left(\frac{X_2}{X_2^{\ast}}\right)\cdots, \qquad \text{Effect}_i(1) = 1 .
$$

There are three advantages. The units take care of themselves, because every effect is dimensionless and $Y$ inherits the units of $Y^{\ast}$. The reference value has a clear meaning: it is what $Y$ is when every input is at its reference. And each effect can be studied and tested on its own. The power law $(E/E_0)^{\gamma}$ is an effect of this kind, with $E_0$ as the reference experience.

### A robustness audit of the VCR model

It is good practice to go through every equation of a model and ask: what is the range of this variable in the real world, and can the formula leave it? Here is that audit for the main equations of the VCR model.

| Variable | Formula | Real-world range | Can the raw formula leave it? | Guard |
|---|---|---|---|---|
| Fraction willing FWA | $(P_{\text{ref}} - p)/P_{\text{ref}}$ | 0 to 1 | Yes: below 0 if $p > P_{\text{ref}}$; above 1 if $p < 0$ | $\max(0, \min(1, \cdot))$ |
| Potential adopters $P$ | $M - A$ | at least 0 | Yes, if FWA falls after adoption | $\max(0, \cdot)$ |
| Adoption rate AR | $aP + qPA/N$ | at least 0 | Only if $P < 0$ | guarded through $P$ |
| Purchase rate PR | $R + (uA - B)/AT$ | at least 0 | Yes, if the installed base exceeds the desired base | $\max(0, \cdot)$ |
| Experience $E$ | $E_0 + \int \text{PR}\,dt$ | at least $E_0$, never falling | Only if $\text{PR} < 0$ | guarded through PR |
| Unit cost $C$ | $C_0(E/E_0)^{\gamma}$ | positive, above a physical floor | Approaches 0 as $E \to \infty$; undefined if $E \le 0$ | $E \ge E_0 > 0$ through PR; floor not modelled |
| Word of mouth term | $qPA/N$ | finite | Division by zero if $N = 0$ | keep $N > 0$ |

Notice how many guards are needed in only two places. The floor on $P$ protects the adoption rate and the adopter stock. The floor on PR protects the installed base, the experience stock and, through experience, unit cost and price. A guard placed at the right *flow* protects every stock downstream of it.

The next figure shows the shapes of the three kinds of nonlinear formulation side by side. On the left is the floor $\max(0, x)$ with its kink at the origin. In the middle is the bounded demand curve, FWA against price for $P_{\text{ref}} = \$2500$, linear between \$0 and \$2500 and flat outside, with the unbounded straight line dashed for comparison. On the right is the Effect of Experience on Cost for $f = 0.3$, passing through the point (1, 1), where experience is at its initial value.

<!-- visual:f11-3 -->

### Smooth alternatives

*Beyond the course:* some modellers replace the kinked floor by a smooth function such as $\varepsilon\ln(1 + e^{x/\varepsilon})$, which is close to $\max(0, x)$ when $\varepsilon$ is small but has no kink. Smoothness can matter for automatic calibration and for stability analysis. For the purposes of Assignment 4 the kink is harmless, and the MAX/MIN form is easier to read and to explain to managers.

## 11.8 Partial model testing

### The problem: four sectors, one tangle

The VCR model of Assignment 4 has four working sectors (adoption, installed base, price and learning curve, and the P&L statement) plus a dashboard. Once they are connected, every sector feeds every other: adoption drives purchases, purchases drive experience, experience drives price, price drives adoption. If the connected model produces a strange result, say a price that rises, or adopters that fall, where is the error? It could be in any equation of any sector, or in the way two correct sectors were joined. In a feedback system an error anywhere spreads everywhere within a few simulated years, and it becomes very hard to trace back to its source.

The course's answer is stated directly in Assignment 4: when developing a model, it is good practice to develop each sector in isolation and test it thoroughly before integrating the sectors. The assignment calls this **partial model testing**. The model it hands out is built for it: "We have set up the model with switches so that each view (model sector) is initially unconnected to the others."

### An analogy, and where it breaks

An electronics engineer tests each board of a radio on the bench, feeding it a known signal from a signal generator and checking its output on an oscilloscope, before assembling the radio. If the assembled radio then fails, the fault is probably in the connections, because each board is known to work.

The analogy breaks at one important point. A radio's boards mostly pass signals in one direction. A system dynamics model's sectors are joined in *loops*, and closing a loop can create behaviour that no sector shows on its own: exponential take-off, S-shaped growth, oscillation. A partial test can show that each sector does what its equations claim. It cannot show that the connected model behaves sensibly. Partial model testing is necessary, not sufficient, and it is followed by tests of the whole model, including the extreme-condition tests of Section 11.9.

### Switches

A switch is a constant, 0 or 1, that chooses between an exogenous test input and the endogenous variable the sector will eventually receive. For the price that drives adoption, for example:

$$
\text{Price} = \text{IF THEN ELSE}\big(\text{Switch for Exogenous Price} = 1,\ \text{Exogenous Price},\ \text{Average Price}\big) .
$$

The Vensim function IF THEN ELSE(condition, a, b) returns $a$ when the condition is true and $b$ otherwise. An equivalent arithmetic form, valid when the switch $s$ is exactly 0 or 1, is $\text{Price} = s\cdot\text{Exogenous Price} + (1 - s)\cdot\text{Average Price}$.

Assignment 4 uses three switches, and part C2 of the assignment tells you to set all three to zero when the sectors have been tested:

| Switch | When set to 1 (testing) | When set to 0 (connected) |
|---|---|---|
| Switch for Exogenous Purchase Rate | The installed base is filled by an exogenous STEP in purchases | Purchases come from the endogenous stock-management formulation |
| Switch for Exogenous Purchases | Production experience accumulates an exogenous, exponentially growing purchase rate | Production experience accumulates the model's purchase rate |
| Switch for Exogenous Price | Adoption is driven by an exogenous price | Adoption is driven by the average price from the learning curve |

With all three switches at 1, the model is four separate models, each driven by a test input you control. With all three at 0, in the assignment's words, "all the feedbacks will be closed."

### Test inputs and what to expect from them

A partial test is only useful if you know what the sector *should* do with the test input. The power of the method is that an isolated sector is usually simple enough to predict by hand.

- **Adoption sector, exogenous price.** Assignment 4 suggests a ramp: start in 1980 at \$2500 per unit and end in 1990 at \$0 per unit. You should expect FWA to rise linearly from 0 to 1 over the decade (if $P_{\text{ref}} = \$2500$), the population willing to adopt to rise with it, and adopters to follow with a lag, since adoption takes time. With a *constant* exogenous price, the sector is the Bass model of Chapter 10 with a market of size $M = \text{FWA}\cdot N$, and adopters must approach $M$.
- **Installed base sector, exogenous STEP in purchases.** Chapter 9 worked this out: the base rises toward purchases times useful life, along a path whose shape is set by the order of the retirement delay.
- **Learning curve sector, exogenous exponential purchases.** Section 11.4 gives the answer exactly. If $E_0 = e_0/g$, then $E = E_0e^{gt}$ and the cost ratio is $e^{\gamma g t}$. A simulated cost that does not decline at the steady rate $\gamma g$ points to an error, or to numerical inaccuracy.

> **Worked example 11.8: testing the learning sector against the exact answer**
>
> Take the test input of Worked example 11.4, Case 1: $f = 0.3$, $e_0 = 200{,}000$ units per year, $g = 0.4$ per year and $E_0 = 500{,}000$ units. The exact solution gives $E(5) = 500{,}000\,e^{2} = 3{,}694{,}528$ units and $C(5)/C_0 = e^{-0.205829 \times 5} = 0.3573$.
>
> Now simulate with Euler's method (Chapter 2; Section 8.9 treats the choice of time step) and a time step $\Delta t = 0.25$ year. Each step adds $\Delta t$ times the production rate *at the start of the step*: $E_{k+1} = E_k + 0.25 \times 200{,}000\,e^{0.4 \times 0.25k}$. The first step adds $0.25 \times 200{,}000 = 50{,}000$ units, giving $E_1 = 550{,}000$, while the exact value at $t = 0.25$ is $500{,}000\,e^{0.1} = 552{,}585$. After 20 steps, the sum of a geometric series gives
>
> $E_{20} = 500{,}000 + 50{,}000 \times \dfrac{e^{2} - 1}{e^{0.1} - 1} = 3{,}537{,}463 \text{ units},$
>
> 4.25 percent below the exact value. The simulated cost ratio is $(3{,}537{,}463/500{,}000)^{-0.514573} = 0.3654$ instead of 0.3573.
>
> The test has done its job. The sector's equations are right (the error is small and has the predicted sign, since Euler's method always uses the smallest production rate of each step when production is rising), and the test has revealed that a quarter-year step is a little coarse for an input growing at 40 percent per year. Halving $\Delta t$ roughly halves the error.

### Connect one switch at a time

When each sector passes its tests, connect the sectors one link at a time, not all at once. For example, first let the installed base be driven by the endogenous purchase rate while the price stays exogenous. Check that adopters, installed base and purchases behave as the stock-management logic of Chapter 9 predicts. Then let the learning curve receive the model's own purchases, still with an exogenous price driving adoption. Only then close the price link. Each step adds one loop, and if something goes wrong you know which loop is responsible.

### The test bench

The interactive below is a small working version of the VCR model, built from the formulations of Chapters 9 and 10 and this chapter, with the three switches of Assignment 4 and the two floors as toggles. Its parameters are original illustrative values, not the assignment's calibration: a population of 100 million households, $a = 0.01$ per year, word-of-mouth strength $q = 1$ per year, $P_{\text{ref}} = \$2500$, $C_0 = \$1500$, $m = 0.2$ (so the launch price is \$1800), $E_0 = 2$ million units, $f = 0.3$, a useful life of 8 years (with first-order retirement, a simplification of the sixth-order delay of Chapter 9), and an adjustment time of one month. It starts with no adopters and no installed base.

With all switches at 0 and both floors on, the model shows the full story: price falls from \$1800 to \$742.51 by year 5 and \$233.07 by year 10, adopters rise along an S-curve to 93.6 million households by year 20, and the purchase rate peaks at 25.5 million units per year around year 8.3, when first purchases are at their height, before settling toward replacement demand. Try these experiments.

1. Set the Exogenous Price switch to 1, with the exogenous price at \$500. The adoption sector is now the plain Bass model with $M = 0.8 \times 100 = 80$ million. Check that adopters approach 80 million, as Chapter 10 predicts.
2. Set all three switches to 1. Now each sector runs on its test input, and the installed base climbs toward $5 \times 8 = 40$ million units under the STEP of 5 million units per year, without regard to adopters.
3. Return to the connected model and increase $f$. The learning curve loop strengthens; adoption takes off sooner and the peak in purchases comes earlier.
4. Switch on the price shock (Section 11.9), then switch the floors off one at a time.

<!-- visual:i11-2 -->

## 11.9 Extreme-condition tests

### The idea

A model is a set of claims about how a system works. An **extreme-condition test** checks those claims at the edges: set an input to an extreme value, perhaps one that would never occur, and ask whether the model still behaves as the real system *would* if it were pushed that far. A model that produces negative people, a fraction above 100 percent, or goods returned to the factory in response to a price change has an equation that is wrong. It may give sensible results under normal conditions, but those results cannot be trusted, because the equation is not representing the real causal structure.

Assignment 4 states the standard: the formulations must be "robust under extreme conditions." It gives two concrete instances, and we work through both.

Extreme-condition tests are powerful for two reasons. First, the right answer is usually obvious. You may not know how many VCRs would be sold at \$300, but you know exactly how many would be sold at a billion dollars: none to new adopters. Second, extreme conditions put the nonlinear guards to work. Under normal conditions MAX and MIN rarely bind, so errors in them stay hidden.

### Test 1: the price shock

Assignment 4 describes the test for the adoption sector. Suppose the price has been very low, so that FWA is close to 100 percent, and enough time has passed that nearly everyone has adopted, $A \approx N$. Now let the price suddenly jump to a billion dollars per unit. FWA falls to zero, so $M = 0$, and $M - A$ becomes negative. "But of course potential adopters cannot be negative," the assignment says, and the MAX function "ensures that the model remains robust even under extreme conditions." Chapter 10 checked this for the adoption sector on its own. Here we run the test on the connected model, where its consequences spread through all the sectors.

> **Worked example 11.9: a billion-dollar price in the connected model**
>
> Run the test-bench model of Section 11.8 with all switches at 0. At year 12, the adopters number $A = 89.28$ million households, the installed base is 89.07 million units, cumulative experience is 138.42 million units and the price is \$203.41. At that moment the price is overridden to $10^9$ dollars per unit for the rest of the run.
>
> FWA $= \max(0, \min(1, (2500 - 10^9)/2500)) = 0$, so $M = 0$ and $M - A = -89.28$ million.
>
> *With the floor*, $P = 0$ and $\text{AR} = 0$. Adopters stay at 89.28 million for the rest of the run. Nobody new adopts; nobody un-adopts.
>
> *Without the floor*, $P = -89.28$ and the Bass formula gives
>
> $\text{AR} = aP + qP\dfrac{A}{N} = 0.01 \times (-89.28) + 1 \times (-89.28) \times \dfrac{89.28}{100} = -0.893 - 79.71 = -80.60$ million households per year.
>
> Households "un-adopt" at a rate of 80 million per year. The word-of-mouth term, which describes adopters talking potential adopters *into* buying, now describes adopters talking each other *out of* having bought. By year 20 the simulated adopters have fallen to 10.46 million. This is not a forecast of a market collapse. It is an equation applied outside the range where its logic holds.

### Test 2: purchases cannot be negative

The second instance comes from the purchase rate. Part C1 of Assignment 4 ends: "make sure your formulation for the purchase rate is robust under extreme conditions. Hint: purchases cannot be negative." The raw stock-management formula of Chapter 9 is $R + (B_d - B)/AT$, with retirements $R$, desired installed base $B_d = uA$, installed base $B$ and adjustment time $AT$. When the installed base exceeds the desired base by more than $R \cdot AT$, the formula is negative.

> **Worked example 11.10: when the desired base drops**
>
> An industry has $A = 40$ million adopters, each owning one unit, so $B = 40$ million units. The useful life is $L = 8$ years, and with first-order retirement $R = B/L = 5$ million units per year. The adjustment time is $AT = 1/12$ year. Now suppose, as an extreme test, that the desired number of units per adopter falls from 1 to 0.5, so $B_d = 20$ million.
>
> Raw formula: $5 + (20 - 40)/(1/12) = 5 - 240 = -235$ million units per year. The model would have households returning 235 million units per year to the factories.
>
> Floored formula: $\text{PR} = \max(0, -235) = 0$. Purchases stop, and the base falls only through retirements, $dB/dt = -B/8$, so $B(t) = 40e^{-t/8}$. It reaches the desired 20 million when $e^{-t/8} = \tfrac12$, at $t = 8\ln 2 = 5.55$ years. (The raw formula turns positive slightly earlier, when $B/8 + 12(20 - B) \ge 0$, that is $B \le 20.2$ million, so purchases in fact resume a little before 5.55 years and the base then settles on 20 million.) From then on, purchases just replace retirements.
>
> In the real world surplus units are not sent back. They are kept until they wear out, so the surplus takes years, not a month, to disappear. The floor captures this. Without it, the model would close the surplus in a month by "un-buying".

Negative purchases do damage beyond the installed base. In the learning curve sector, production experience accumulates the purchase rate. A negative purchase rate makes cumulative experience *fall*: the industry would forget how to make the product, and unit costs would rise. That is plainly absurd, and it shows how an unguarded flow corrupts every stock downstream of it.

### Seeing the tests together

The figure below runs the price-shock test of Worked example 11.9 on the connected model three times: with both floors (c1), with the floor on potential adopters removed but the purchase floor kept (c2), and with both floors removed (c3). The panels show adopters, the purchase rate and cumulative experience from year 0 to year 20; the vertical line marks the shock at year 12.

Read the panels from top to bottom. In the top panel the three runs coincide until year 12; then the guarded run stays flat at 89.28 million while the other two fall to 10.46 million. In the middle panel, the guarded run's purchases settle to replacement, $89.28/8 = 11.16$ million units per year. The run without the adopter floor has purchases drop to zero (its desired base is collapsing, and the purchase floor stops purchases going negative). The run with no floors has purchases plunging to $-49.0$ million units per year. In the bottom panel experience keeps rising in the guarded run (227.9 million units at year 20), freezes at 138.57 million when only the purchase floor is left, and *falls* to 86.49 million with no floors.

<!-- visual:f11-4 -->

### Robust is not the same as right

Look again at the guarded run in the figure. After the shock the price is a billion dollars per unit, and yet the model has adopters buying replacement units at 11.16 million per year. Each purchase adds a billion dollars of revenue to the P&L statement. No real household would replace a worn-out VCR at that price.

*Beyond the course:* this is what extreme-condition tests are really for. The floors make the model *robust*: no stock goes negative and no flow runs backwards. But the test has also revealed a missing causal link. In the model, replacement purchases depend on retirements and the desired installed base, and neither depends on price. In reality, the number of units an adopter wants, which the assignment fixes at $u = 1$, would fall as the price rose. Assignment 4 acknowledges this in another context: it says that the number of VCRs people desired "increased as the price fell", but it keeps $u$ constant for simplicity. For the historical calibration, where prices only fell, the simplification is harmless. For a policy question about a price rise, the model would have to be extended. An extreme-condition test that the model passes numerically but fails logically is often more valuable than one it fails outright.

### A checklist of extreme conditions

The table lists extreme-condition tests for the VCR model, what the real system would do, and what the model does. The first two rows are the course's own tests; the others extend the same idea to the learning curve and the remaining parameters.

| Extreme condition | What the real system would do | What the model does | Guard needed |
|---|---|---|---|
| Price jumps to $10^9$ after saturation | No new adopters; existing owners keep their units | With the floor on $P$: $\text{AR} = 0$ | $P = \max(0, M - A)$ (course) |
| Desired base falls far below the installed base | Purchases stop; the surplus wears out | With the floor on PR: $\text{PR} = 0$ | $\text{PR} = \max(0, \cdot)$ (course) |
| Price $= 0$ | Everyone is willing | FWA $= 1$ | ceiling in FWA |
| $f = 0$ | No learning; constant cost | $\gamma = 0$, $C = C_0$ | none |
| $f \to 1$ | Cost collapses with one doubling | $\gamma \to -\infty$; $\ln 0$ at $f = 1$ | restrict to $0 \le f < 1$ |
| $E_0$ tiny | Implausible: the product has some prior history | First units give an enormous cost collapse | choose $E_0$ from evidence |
| $E \to \infty$ | Cost approaches a physical floor | $C \to 0$ | add a floor if the horizon is long |
| $AT \to 0$ | Purchases are fast but finite | Purchase rate spikes without limit | keep $AT$ at a realistic value |
| $N = 0$ | No market | $A/N$ undefined | keep $N > 0$ |

### Assumptions and limitations of the testing methods

- Partial tests and extreme-condition tests can *reveal* errors; they cannot prove a model right. A model can pass every test and still omit an important feedback, as Assignment 4's own critique section (part E) reminds you with the observation that all models are wrong and can be improved.
- Floors and ceilings fix the symptom (an impossible number) by imposing the right limit at the right place. They must express a real physical or logical constraint. A MAX inserted only to stop a strange-looking result, without a real-world reason, hides an error rather than fixing it.
- Extreme conditions are not forecasts. Nobody expects VCRs to cost a billion dollars. The test asks whether the equations stay meaningful, which is the requirement for trusting them under conditions that *are* realistic.

## 11.10 Exercises

1. **(Concept)** Explain in your own words why the learning curve ties cost to *cumulative* experience rather than to the current production rate, and why it measures progress in *doublings* rather than in extra units. Give one real mechanism that the learning curve represents well and one that it represents badly.
2. **(Computation)** For the solar photovoltaic example of Assignment 4, with $f = 0.2$: (a) compute the strength $\gamma$; (b) find the factor by which cost is multiplied when experience grows tenfold, and when it triples; (c) how many doublings, and what growth factor of experience, are needed to halve the cost?
3. **(Computation)** A product with $f = 0.3$ costs \$1200 per unit at $E_0 = 100{,}000$ units. Find the unit cost at 800,000 units, at 1 million units and at 250,000 units.
4. **(Derivation)** Starting from $C = C_0(E/E_0)^{\gamma}$ and the requirement that cost falls by the fraction $f$ when experience doubles from $E_0$, derive $\gamma = \ln(1 - f)/\ln 2$. Then show that the same formula gives a reduction of exactly $f$ for the doubling from any experience $E_1 > 0$ to $2E_1$, and that a reduction per doubling of $f$ implies a reduction per quadrupling of $1 - (1 - f)^2$.
5. **(Proof)** Let $W(E) = C_0(E/E_0)^{\gamma}\big(1 + 0.1\sin(2\pi\log_2(E/E_0))\big)$ with $\gamma = \log_2(1 - f)$. (a) Show that $W(2E) = (1 - f)W(E)$ for every $E > 0$. (b) For $f = 0.3$ and the factor $k = 2^{1/4}$, compute the ratio $W(kE)/W(E)$ at $E = E_0$ and at $E = 2^{1/2}E_0$. Use the result to show that $W$ is not a power law, and say which hypothesis of Theorem 11.1 fails.
6. **(Computation)** A firm observes a unit cost of \$1000 at 2 million units of cumulative output and \$640 at 8 million units. Estimate $\gamma$ and $f$. Predict the cost at 32 million and at 20 million units.
7. **(Computation)** Production is constant at 50,000 units per year, initial experience is $E_0 = 150{,}000$ units and $f = 0.2$. (a) When does experience double, quadruple and grow eightfold? (b) Give the cost ratio $C/C_0$ at those times. (c) Compute the fractional rate of decline of cost at $t = 0$ and at $t = 21$ years, and explain the difference.
8. **(Derivation)** Production grows exponentially, $e(t) = e_0e^{gt}$. (a) Derive $E(t) = E_0 + (e_0/g)(e^{gt} - 1)$. (b) Show that if $E_0 = e_0/g$, cost falls exponentially at the fractional rate $\gamma g$, and give its halving time. (c) For $e_0 = 1$ million units per year, $g = 0.25$ per year and $f = 0.2$, compute the halving time and $C/C_0$ after 10 years when $E_0 = 4$ million units and when $E_0 = 1$ million units.
9. **(Computation)** Following the calibration notes of Assignment 4: the initial VCR price was about \$2300 and the initial markup 20 percent. (a) What is the initial unit cost? (b) With $f = 0.25$ and a constant markup, what are the price and the unit cost after cumulative experience has quadrupled?
10. **(Application)** An industry sells 2 million units per year at unit cost \$250 with a 30 percent markup and fixed costs of \$120 million per year. (a) Compute revenue, COGS, gross profit and net income. (b) Find the break-even volume. (c) Learning reduces unit cost to \$200 at the same volume; recompute net income and the break-even volume. (d) Explain why a lower cost has hurt profit, and what would have to happen to volume for the industry to gain.
11. **(Concept)** Draw (or describe link by link) the causal loop connecting the purchase rate, cumulative experience, unit cost, price, the fraction willing to adopt, potential adopters, adoption and adopters. Mark every polarity, decide whether the loop is reinforcing or balancing, and name two processes that weaken it as the market matures.
12. **(Computation)** The price is \$2000, $P_{\text{ref}} = \$2500$, $N = 90$ million households and $f = 0.2$. Cumulative experience rises by 25 percent. Find the new price, the fraction willing to adopt before and after, and the change in the population willing to adopt.
13. **(Application)** You are testing the learning curve sector on its own, with the Switch for Exogenous Purchases set to 1. The exogenous production is $e(t) = 0.3e^{0.3t}$ million units per year, $E_0 = 1$ million units and $f = 0.2$. (a) What is the exact cost ratio at $t = 4$ years? (b) Simulate the experience stock by Euler's method with $\Delta t = 0.5$ year and compare. (c) Which result would make you suspect an error in your equations, and which would make you reduce the time step?
14. **(Application)** A market has $A = 60$ million adopters with one unit each, so $B = 60$ million units; useful life $L = 10$ years with first-order retirement; adjustment time $AT = 1/12$ year. As an extreme test, the desired units per adopter fall to 0.75. (a) Compute the raw and the floored purchase rate. (b) With the floor, how long until the installed base reaches the new desired level? (c) What would the unfloored model do to cumulative experience, and why is that absurd?
15. **(Concept and computation)** Extreme conditions for the learning curve. (a) With $f = 0.3$, compute the cost ratio after 1000 units of production when $E_0 = 1$ unit, and when $E_0 = 10{,}000$ units. How many doublings does each represent? What does this tell you about choosing $E_0$? (b) What happens to the formula as $f \to 1$, and at $f = 1$? (c) In the robustness checklist of Section 11.9, which conditions need a guard in the equations and which only need sensible parameter values?
16. **(Derivation; beyond the course)** A modeller adds a cost floor: $C = C_{\min} + (C_0 - C_{\min})(E/E_0)^{\gamma}$. Take $C_0 = \$1000$, $C_{\min} = \$200$, $f = 0.3$. (a) Compute the fractional cost reduction for the first doubling (from $E_0$ to $2E_0$) and for the doubling from $32E_0$ to $64E_0$. (b) Show that the fractional reduction per doubling tends to 0 as $E \to \infty$. (c) Is this formulation still a power law? Is it robust under the extreme condition $E \to \infty$?
17. **(Proof)** (a) Prove that $\max(0, x) = (x + |x|)/2$ for every real $x$. (b) Prove that for $L \le U$, $\max(L, \min(U, x)) = \min(U, \max(L, x))$ for every real $x$. (c) Show by an example that the two orders can disagree if $L > U$.

### Solutions

> **Solution 11.1**
>
> Cumulative experience measures everything the industry has had the chance to learn from: every unit built is an opportunity to find a cheaper method, a better tool or a simpler design, and that knowledge is not lost when the production rate falls. The current production rate measures only this year's activity.
>
> Doublings measure *proportional* growth. The idea is that what you learn from producing more depends on how much more it is compared with what you already know. A thousand extra units teach a great deal to a firm that has built a thousand, and almost nothing to one that has built a million. Equal proportional steps give equal fractional cost reductions.
>
> Represented well: learning by doing on the production line (workers and engineers improving methods as volume accumulates). Represented badly: economies of scale, which depend on the *current* rate of production through plant size. If volume fell, scale economies would be lost and costs would rise, while the learning curve says costs never rise.

> **Solution 11.2**
>
> (a) $\gamma = \ln 0.8/\ln 2 = -0.223144/0.693147 = -0.321928$.
>
> (b) Tenfold: $10^{-0.321928} = e^{-0.321928 \times 2.302585} = e^{-0.741267} = 0.4765$, so cost falls by about 52 percent. Tripling: $3^{-0.321928} = e^{-0.321928 \times 1.098612} = e^{-0.353674} = 0.7021$.
>
> (c) Halving needs $0.8^n = 0.5$, so $n = \ln 0.5/\ln 0.8 = -0.693147/(-0.223144) = 3.1063$ doublings. The experience growth factor is $2^{3.1063} = 8.61$. Check: $(2^{3.1063})^{-0.321928} = (2^{-0.321928})^{3.1063} = 0.8^{3.1063} = 0.5$.

> **Solution 11.3**
>
> $\gamma = \log_2 0.7 = -0.514573$.
>
> At 800,000 units, $E/E_0 = 8 = 2^3$: three doublings, $C = 1200 \times 0.7^3 = 1200 \times 0.343 = \$411.60$.
>
> At 1 million units, $E/E_0 = 10$: $C = 1200 \times 10^{-0.514573} = 1200 \times 0.305792 = \$366.95$.
>
> At 250,000 units, $E/E_0 = 2.5$: $2.5^{-0.514573} = e^{-0.514573 \times 0.916291} = e^{-0.471498} = 0.624066$, so $C = \$748.88$. Check: between one doubling (\$840) and two (\$588), as it must be.

> **Solution 11.4**
>
> At $E = 2E_0$ the formula gives $C_0 2^{\gamma}$, and the definition requires $(1 - f)C_0$. Dividing by $C_0 > 0$: $2^{\gamma} = 1 - f$. Taking natural logarithms, $\gamma\ln 2 = \ln(1 - f)$, so $\gamma = \ln(1 - f)/\ln 2$.
>
> For any $E_1 > 0$: $C(2E_1)/C(E_1) = (2E_1/E_0)^{\gamma}/(E_1/E_0)^{\gamma} = 2^{\gamma} = 1 - f$, because $(xy)^{\gamma} = x^{\gamma}y^{\gamma}$ lets the factor $(E_1/E_0)^{\gamma}$ cancel. So the reduction is $f$ for every doubling.
>
> A quadrupling is two doublings: $C(4E_1)/C(E_1) = 4^{\gamma} = (2^{\gamma})^2 = (1 - f)^2$, a reduction of $1 - (1 - f)^2 = 2f - f^2$. For $f = 0.3$ that is $1 - 0.49 = 0.51$, not $0.6$: reductions compound, they do not add.

> **Solution 11.5**
>
> (a) Write $x = \log_2(E/E_0)$. Replacing $E$ by $2E$ replaces $x$ by $x + 1$. The power part becomes $C_0(2E/E_0)^{\gamma} = 2^{\gamma}C_0(E/E_0)^{\gamma} = (1 - f)C_0(E/E_0)^{\gamma}$. The wiggle becomes $1 + 0.1\sin(2\pi x + 2\pi) = 1 + 0.1\sin(2\pi x)$, unchanged because sine has period $2\pi$. So $W(2E) = (1 - f)W(E)$.
>
> (b) Take $k = 2^{1/4}$, a quarter of a doubling, which adds $\tfrac14$ to $x$. With $f = 0.3$, $k^{\gamma} = 0.7^{1/4} = 0.914691$.
>
> At $E = E_0$ ($x = 0$): $W(kE_0)/W(E_0) = 0.914691 \times \dfrac{1 + 0.1\sin(\pi/2)}{1 + 0.1\sin 0} = 0.914691 \times 1.1 = 1.006160$.
>
> At $E = 2^{1/2}E_0$ ($x = \tfrac12$): $W(kE)/W(E) = 0.914691 \times \dfrac{1 + 0.1\sin(3\pi/2)}{1 + 0.1\sin\pi} = 0.914691 \times 0.9 = 0.823222$.
>
> The same proportional growth of experience *raises* cost by 0.6 percent in one place and cuts it by 17.7 percent in another. The ratio $W(kE)/W(E)$ depends on $E$, so the hypothesis of Theorem 11.1 that the ratio be independent of $E$ for *every* $k$ fails (it holds only for $k$ a power of 2). The theorem does not apply, and $W$ is not a power law. (Note also that $W$ is not even monotone: a rising cost over part of a doubling is implausible.)

> **Solution 11.6**
>
> Experience grew by $8/2 = 4$ and cost by $640/1000 = 0.64$. So $\gamma = \ln 0.64/\ln 4 = -0.446287/1.386294 = -0.321928$. Then $1 - f = 2^{\gamma} = \sqrt{0.64} = 0.8$, so $f = 0.2$.
>
> At 32 million: $32/8 = 4$, two more doublings, $640 \times 0.64 = \$409.60$.
>
> At 20 million: $20/2 = 10$, so $C = 1000 \times 10^{-0.321928} = \$476.51$. Check: between \$512 (at 16 million) and \$409.60 (at 32 million).

> **Solution 11.7**
>
> (a) $E(t) = 150{,}000 + 50{,}000t$, so $E/E_0 = 1 + t/3$. This equals 2 at $t = 3$, 4 at $t = 9$, and 8 at $t = 21$ years.
>
> (b) $C/C_0 = 0.8$, $0.64$ and $0.512$.
>
> (c) The fractional rate is $\gamma e/E$. At $t = 0$: $-0.321928 \times 50{,}000/150{,}000 = -0.1073$ per year, a 10.7 percent per year decline. At $t = 21$: $E = 1{,}200{,}000$ and the rate is $-0.321928 \times 50{,}000/1{,}200{,}000 = -0.0134$ per year. The same production adds a much smaller *proportion* to a much larger experience stock, so each year buys less of a doubling. The successive doublings take 3, 6 and 12 years.

> **Solution 11.8**
>
> (a) $dE/dt = e_0e^{gt}$ with $E(0) = E_0$. Integrating from 0 to $t$: $E(t) - E_0 = e_0\int_0^t e^{gs}\,ds = e_0\big[e^{gs}/g\big]_0^t = (e_0/g)(e^{gt} - 1)$.
>
> (b) With $E_0 = e_0/g$: $E(t) = E_0 + E_0(e^{gt} - 1) = E_0e^{gt}$. Then $C/C_0 = (e^{gt})^{\gamma} = e^{\gamma gt}$, an exponential decline at fractional rate $\gamma g$ (negative). The halving time solves $e^{\gamma gt} = \tfrac12$: $t_{1/2} = \ln 2/(-\gamma g)$.
>
> (c) $\gamma = -0.321928$, so $\gamma g = -0.080482$ per year and $t_{1/2} = 0.693147/0.080482 = 8.61$ years. With $E_0 = 4 = e_0/g$, after 10 years $C/C_0 = e^{-0.80482} = 0.4472$. With $E_0 = 1$: $E(10) = 1 + 4(e^{2.5} - 1) = 1 + 4 \times 11.182494 = 45.73$, so $E/E_0 = 45.73$ and $C/C_0 = 45.73^{-0.321928} = 0.2921$. The smaller initial experience gives 5.5 doublings instead of 3.6, and a much cheaper product after ten years.

> **Solution 11.9**
>
> (a) $C_0 = 2300/1.2 = \$1916.67$ (the assignment's "about \$1900").
>
> (b) Quadrupling is two doublings: multiply by $0.75^2 = 0.5625$. Price $= 2300 \times 0.5625 = \$1293.75$; unit cost $= 1916.67 \times 0.5625 = \$1078.13$. Check: $1078.125 \times 1.2 = 1293.75$ (the unit cost before rounding to cents).

> **Solution 11.10**
>
> (a) Price $= 1.3 \times 250 = \$325$. Revenue $= 2 \times 325 = \$650$ million per year; COGS $= 2 \times 250 = \$500$ million; gross profit $= \$150$ million; net income $= 150 - 120 = \$30$ million per year.
>
> (b) Gross profit per unit is $0.3 \times 250 = \$75$; break-even volume $= 120/75 = 1.6$ million units per year.
>
> (c) At $C = \$200$: gross profit per unit $= \$60$, gross profit $= 2 \times 60 = \$120$ million, net income $= 0$. Break-even volume $= 120/60 = 2$ million units: the industry is exactly at break-even.
>
> (d) With a constant percentage markup, the dollar margin per unit is proportional to cost, so lower cost means a lower margin per unit, while fixed costs stay fixed. The industry merely breaks even at 2 million units per year; to beat its old net income of \$30 million it needs $60V - 120 > 30$, that is a volume $V$ above 2.5 million units per year, 25 percent more than before. In the full model, that extra volume is supposed to come from the learning curve loop through the fraction willing to adopt.

> **Solution 11.11**
>
> Purchase rate → (+) cumulative experience → (−) unit cost → (+) price → (−) fraction willing to adopt → (+) potential adopters → (+) adoption rate → (+) adopters → (+) desired installed base → (+) purchase rate. Two negative links, an even number, so the loop is **reinforcing**: an increase in purchases, followed round the loop, causes more purchases.
>
> It weakens as the market matures because (i) each unit of production adds a smaller proportion to a growing experience stock, so cost declines slow down (Section 11.4), and (ii) the fraction willing to adopt is bounded by 1 and the potential adopters are depleted as adopters approach the willing population, so the market saturation loop dominates. A third weakening factor: after saturation most purchases are replacements, which add experience without adding adopters.

> **Solution 11.12**
>
> $\gamma = -0.321928$. Multiplier: $1.25^{-0.321928} = e^{-0.321928 \times 0.223144} = e^{-0.071836} = 0.930683$. New price $= 2000 \times 0.930683 = \$1861.37$.
>
> FWA before: $(2500 - 2000)/2500 = 0.2$; $M = 0.2 \times 90 = 18$ million. FWA after: $(2500 - 1861.37)/2500 = 0.255453$; $M = 0.255453 \times 90 = 22.99$ million households.
>
> The willing population rises by 4.99 million households, almost 28 percent, from a 25 percent rise in experience. The response is strong because the price is close to $P_{\text{ref}}$, where a small price cut is a large *proportional* increase in FWA.

> **Solution 11.13**
>
> (a) Here $E_0 = e_0/g = 0.3/0.3 = 1$, so $E(t) = e^{0.3t}$ exactly and $C/C_0 = e^{\gamma \times 0.3 \times 4} = e^{-0.321928 \times 1.2} = e^{-0.386314} = 0.6796$. Experience at $t = 4$ is $e^{1.2} = 3.3201$ million units.
>
> (b) Euler with $\Delta t = 0.5$: $E_{k+1} = E_k + 0.5 \times 0.3e^{0.15k}$, for $k = 0, \ldots, 7$. Summing the geometric series, $E_8 = 1 + 0.15\,(e^{1.2} - 1)/(e^{0.15} - 1) = 1 + 0.15 \times 2.320117/0.161834 = 3.1505$ million units, 5.1 percent below the exact value. Cost ratio $3.1505^{-0.321928} = 0.6911$, versus 0.6796 exact.
>
> (c) A simulated result close to the exact one, and *below* it in experience (above it in cost), is what Euler's method should give for a rising input: the equations are right, and the time step could be reduced if more accuracy is needed. A result far off, of the wrong sign, or with cost rising, would point to an equation error, for example a positive $\gamma$, or experience accumulating the wrong flow.

> **Solution 11.14**
>
> (a) Retirements $R = 60/10 = 6$ million per year; desired base $0.75 \times 60 = 45$ million. Raw: $6 + (45 - 60)/(1/12) = 6 - 180 = -174$ million units per year. Floored: $\max(0, -174) = 0$.
>
> (b) With no purchases, $B(t) = 60e^{-t/10}$. Set it equal to 45: $e^{-t/10} = 0.75$, so $t = 10\ln(4/3) = 2.88$ years. (Strictly, the raw formula turns positive a little earlier, at $B \approx 45.4$ million, so purchases restart slightly before 2.88 years and the base then settles on 45 million; 2.88 years is the time the retirement-only decline takes to reach the target.)
>
> (c) The unfloored model would subtract 174 million units per year from cumulative experience, as if production were running backwards. Experience would fall, and with it the Effect of Experience on Cost would rise above its previous value: the industry would "forget" how to make the product, and costs would rise. Experience cannot be returned to the factory with a unit, so this is absurd.

> **Solution 11.15**
>
> (a) $\gamma = -0.514573$. With $E_0 = 1$, $E/E_0 = 1001$, $\log_2 1001 = 9.97$ doublings, and $C/C_0 = 1001^{-0.514573} = 0.0286$: a 97 percent cost collapse after a thousand units. With $E_0 = 10{,}000$, $E/E_0 = 1.1$, 0.14 doublings, and $C/C_0 = 1.1^{-0.514573} = 0.9521$: a 5 percent drop. The cost path in the first months depends almost entirely on $E_0$, which must be set from evidence (pilot production, related products), not left at a convenient small number.
>
> (b) As $f \to 1$, $\ln(1 - f) \to -\infty$, so $\gamma \to -\infty$ and any increase in experience drives cost to zero almost at once. At $f = 1$, $\ln 0$ is undefined and the model fails. The parameter must satisfy $0 \le f < 1$ (negative $f$, rising costs, is mathematically allowed but describes "unlearning").
>
> (c) Guards in the equations are needed where a variable can leave its physical range during a run: FWA (ceiling and floor), potential adopters and purchases (floors). Conditions such as $f$ near 1, a tiny $E_0$, $AT \to 0$ or $N = 0$ are parameter choices: they need sensible values (and perhaps an error message for $f \ge 1$ or $N \le 0$) rather than a MAX or MIN inside the dynamics. The missing cost floor is a matter of model boundary: add it if the horizon is long enough for costs to approach physical limits.

> **Solution 11.16**
>
> (a) Write $C(n)$ for the cost after $n$ doublings: $C(n) = 200 + 800 \times 0.7^n$. First doubling: $C(1) = 200 + 560 = 760$, a reduction of $(1000 - 760)/1000 = 24$ percent, not 30. From $32E_0$ ($n = 5$) to $64E_0$ ($n = 6$): $C(5) = 200 + 800 \times 0.16807 = 334.456$ and $C(6) = 200 + 800 \times 0.117649 = 294.119$, a reduction of $40.337/334.456 = 12.06$ percent.
>
> (b) The fractional reduction per doubling is $\dfrac{C(n) - C(n+1)}{C(n)} = \dfrac{800 \times 0.7^n \times 0.3}{200 + 800 \times 0.7^n}$. As $n \to \infty$, $0.7^n \to 0$, so the numerator tends to 0 and the denominator to 200: the reduction tends to 0. (At $n = 10$ it is already 3.0 percent.)
>
> (c) It is not a power law: the fractional reduction per doubling depends on where you start, so by Theorem 11.1 it cannot be one. It is robust under $E \to \infty$: cost tends to \$200, not zero. Only the part of cost above the floor follows the learning curve.

> **Solution 11.17**
>
> (a) If $x \ge 0$, $|x| = x$ and $(x + |x|)/2 = x = \max(0, x)$. If $x < 0$, $|x| = -x$ and $(x + |x|)/2 = 0 = \max(0, x)$.
>
> (b) Three cases, using $L \le U$. If $x < L$: then $x < U$ too, so $\min(U, x) = x$ and $\max(L, x) = L$; the left side is $\max(L, x) = L$ and the right side is $\min(U, L) = L$. If $L \le x \le U$: $\min(U, x) = x$ and $\max(L, x) = x$, so both sides equal $x$. If $x > U$: then $x > L$, so $\min(U, x) = U$ and $\max(L, x) = x$; the left side is $\max(L, U) = U$ and the right side is $\min(U, x) = U$. In every case the two sides agree.
>
> (c) Take $L = 1$, $U = 0$, $x = 0.5$. Then $\max(1, \min(0, 0.5)) = \max(1, 0) = 1$, but $\min(0, \max(1, 0.5)) = \min(0, 1) = 0$. With the bounds the wrong way round, the order matters, which is one more reason to write bounds carefully.

## 11.11 Summary

The learning curve says that every doubling of cumulative experience cuts unit cost by the same fraction $f$. That rule, applied to every proportional change of experience, forces a power law, $C = C_0(E/E_0)^{\gamma}$, whose strength $\gamma = \ln(1 - f)/\ln 2 = \log_2(1 - f)$ is negative. For the course's 70 percent curve, $f = 0.3$, it is $-0.5146$. On log-log axes the curve is a straight line of slope $\gamma$. Cumulative experience is a stock that integrates production, and cost falls at the fractional rate $\gamma e/E$: fast early, slowly later, and at the steady rate $\gamma g$ when production grows exponentially. Because only $E/E_0$ enters, the initial experience matters as much as $f$. With a constant markup, price follows the same learning curve, and the dollar margin per unit falls with cost.

Closing the model joins learning and adoption in a reinforcing loop with two negative links: purchases build experience, experience lowers price, a lower price raises willingness to adopt, and adoption drives purchases. To trust such a model, build it sector by sector. Test each sector on its own with switches and test inputs whose results you can predict. Then push the connected model to extreme conditions. Bounded formulations (MAX, MIN, clips) placed at the right flows keep stocks non-negative and fractions within 0 and 1. And an extreme test that the model survives numerically can still reveal a missing causal link.

- Learning curve: $C = C_0(E/E_0)^{\gamma}$, $\gamma = \log_2(1 - f) < 0$; any factor $k$ in experience multiplies cost by $k^{\gamma}$.
- Experience: $dE/dt = \text{production}$; fractional cost change $\gamma e/E$.
- Price $p = (1 + m)C$; gross profit $\text{PR}\cdot mC$; cumulative profit integrates net income.
- Learning curve loop: two negative links, reinforcing; limited by saturation and diminishing proportional growth of experience.
- Bounded forms: $\max(0, x)$, $\min(1, x)$, $\max(L, \min(U, x))$; continuous but kinked, so loops can switch off.
- Partial model testing: switches, test inputs, predictable results, connect one link at a time.
- Extreme-condition tests: price shock, negative purchases; robust is not the same as right.

## Sources

- MIT OpenCourseWare, 15.871 Introduction to System Dynamics, Fall 2013 (J. Sterman): https://ocw.mit.edu/courses/15-871-introduction-to-system-dynamics-fall-2013/
- Assignment 4, Modeling Product Adoption and Diffusion: The VCR Market (J. Sterman, September 2013): the model sectors and the description of partial model testing with switches (part B); the bounded fraction willing to adopt, potential adopters $\max(0, M - A)$ and the billion-dollar price extreme condition test (part B1); the installed base and STEP test input (B2); price and the learning curve, the solar photovoltaic example of about 20 percent per doubling, the Unit Cost and Effect of Experience on Cost equations and the derivation of the learning curve strength (B3); the P&L statement (B4); the robust purchase rate, "purchases cannot be negative" (C1); connecting the sectors by setting the three switches to zero (C2); the calibration notes on the 20 percent markup and the \$2300 initial price (C3); the question on the loop connecting purchases, price and adoption (D2); and the critique section (E).
- Recitation 4, Modeling Product Adoption and Diffusion (slides): agenda listing the learning curve, partial model tests and robustness under extreme conditions; the potential adopters equation; and the basic learning curve formulation with the integral for cumulative experience, the derivation of the strength and the example $f = 0.3$.
- Assignment 4, Calibration Parameters Table: the list of parameters to calibrate, including cost reduction per doubling of experience and initial experience.
- Author's own material, beyond the extracted course text: Theorem 11.1 and its proof; the analysis of cost decline rates under constant and exponential production (Section 11.4); the profit-squeeze analysis of the constant markup; the robustness audit table and the extreme-condition checklist; the integrated test-bench model of Sections 11.8 and 11.9 with its illustrative parameters; the observation that the guarded model still buys replacements at a billion-dollar price; the cost-floor and smooth-floor extensions. The course refers to Chapter 10 (pp. 337–338) and Chapter 10.3 of Sterman, *Business Dynamics* (2000) for the learning curve and the VCR case; that book was not used as a source here.
- Exercises 11.2, 11.9 and 11.14 are adapted in spirit from situations in Assignment 4 (the solar learning rate, the markup calibration note, the robust purchase rate); all numbers in the exercises and worked examples are original except the course's own $f = 0.3$, 20 percent markup and \$2300 initial price.
