## 17.1 Why capital per worker, and not capital, is the quantity to follow

Two countries each own 400 machines. One has 100 workers, the other has 400. Both pay the same upkeep on their machines and both save the same share of what they produce. Which one is richer, and which one will find it easier to keep its machines in working order as the years go by? The answer depends on a ratio, machines *per worker*, and on how that ratio moves when the economy saves, when machines wear out, and when the number of workers grows. The Solow model, which this chapter develops, is the smallest model that tracks this ratio and tells you where it ends up.

The earlier chapters of this book studied the short run (demand moves output) and the medium run (output returns to its natural level). Here the horizon is much longer. Capital accumulates, populations grow, and what we want to know is the level of output per worker that an economy can sustain, and how fast it gets there.

The retained course materials for this chapter are an examination (Exam 3, labelled F13 in the OpenCourseWare archive of 14.02): a block of multiple-choice questions, three of which concern the Solow model, and a full question, "The Solow Model with Population Growth", with short solution notes. The chapter follows that question step by step, and explains the theory that the question takes for granted (the capital stock, why a diagram with two curves is enough, why the golden rule is a maximisation problem). The lecture notes on growth are not among the retained materials, so wherever the chapter goes beyond the exam, it says so.

The plan is the exam's own order. Section 17.2 sets up the production function in per-worker form. Section 17.3 derives the law of motion of capital per worker. Section 17.4 finds the steady state. Section 17.5 draws the Solow diagram and proves that the economy converges. Section 17.6 compares countries. Section 17.7 raises the population growth rate. Section 17.8 finds the saving rate that maximises consumption, the golden rule. Section 17.9 shows what happens when diminishing returns are removed.

## 17.2 The production function in per-worker terms

### The real problem

An economy of 100 workers and an economy of 10 million workers cannot be compared by total output. To compare how well people live, we divide by the number of workers. If the production function is expressed in totals, we need a rule that turns it into a statement about one worker.

### Definition and notation

The exam uses the production function

$$
Y = F(K, N) = K^{\alpha} N^{1-\alpha}, \qquad 0 < \alpha < 1 .
$$

Here $Y$ is total output per period, $K$ is the capital stock (machines, buildings, equipment), $N$ is the number of workers, and $\alpha$ is a fixed number between 0 and 1 (the elasticity of output with respect to capital: if capital rises by 1% with $N$ fixed, output rises by about $\alpha$%). The exam also states that there is no technological change, so the function never shifts over time, and that all parameters are positive. In this model every person is a worker, so $N$ is both the population and the labour force.

Per-worker quantities are written in lower case:

$$
k = \frac{K}{N}, \qquad y = \frac{Y}{N}.
$$

### Derivation

Divide both sides of the production function by $N$. The numerator is $K^{\alpha}N^{1-\alpha}$ and the denominator is $N = N^{1}$. When you divide powers of the same base you subtract exponents, so $N^{1-\alpha}/N^{1} = N^{-\alpha}$. Therefore

$$
y = K^{\alpha} N^{-\alpha} = \left(\frac{K}{N}\right)^{\alpha} = k^{\alpha}.
$$

Output per worker depends only on capital per worker. This is why the whole model can be run on the single variable $k$.

### Why this works: constant returns to scale

The reduction relied on a property of $F$. Replace $K$ and $N$ by $\lambda K$ and $\lambda N$ for any $\lambda > 0$:

$$
F(\lambda K, \lambda N) = (\lambda K)^{\alpha}(\lambda N)^{1-\alpha} = \lambda^{\alpha + 1 - \alpha} K^{\alpha}N^{1-\alpha} = \lambda\, F(K, N).
$$

Doubling both inputs doubles output: this is **constant returns to scale** (CRS). It means the size of the economy is irrelevant, and only the ratio $K/N$ matters.

A second property is hidden in the exponent $\alpha < 1$. The slope of $y = k^{\alpha}$ is $\alpha k^{\alpha-1} > 0$, so more capital per worker always raises output per worker. The slope itself is $\alpha k^{\alpha-1}$, which falls as $k$ rises, because the second derivative $\alpha(\alpha-1)k^{\alpha-2}$ is negative. Each extra unit of capital per worker adds less output than the previous one. These are **diminishing marginal returns** (DMR) to capital. Together, CRS in both inputs and DMR in each input are the two features that the exam asks you to recognise (Question 8, Section 17.9), and the second one will turn out to drive the entire convergence story.

> **Worked example 17.1: from totals to per-worker numbers**
>
> Take $\alpha = 1/2$, $K = 400$ machines and $N = 100$ workers. Then $Y = \sqrt{400}\sqrt{100} = 20 \times 10 = 200$. Per worker, $k = 400/100 = 4$ and $y = 200/100 = 2$, and indeed $k^{\alpha} = \sqrt{4} = 2$.
>
> Double both inputs: $K = 800$, $N = 200$. Then $Y = \sqrt{800 \times 200} = \sqrt{160\,000} = 400$, twice as large, and $y = 400/200 = 2$ is unchanged (CRS).
>
> Double only the capital: $K = 800$, $N = 100$. Then $Y = \sqrt{80\,000} \approx 282.84$, so $y \approx 2.83$ and $k = 8$. Output per worker rose by 41%, not by 100%: capital was doubled but output only multiplied by $\sqrt{2} \approx 1.414$ (DMR).
>
> The marginal gains along $y = \sqrt{k}$ are easy to see at square numbers. From $k = 1$ to $4$ (three units of capital) $y$ rises from 1 to 2. From $4$ to $9$ (five units) it rises from 2 to 3. From $9$ to $16$ (seven units) it rises from 3 to 4. Each extra point of $y$ costs more capital than the last.

Assumptions and limits. The function has no land, no human capital and no technology term. All three matter in real economies, and the exam deliberately leaves them out ("without technological change"). The exponent $\alpha$ is a parameter that the exam leaves unspecified in general, so the formulas below are written for any $\alpha$ in $(0,1)$ and numerical examples fix $\alpha = 1/2$ whenever square roots make the arithmetic transparent.

## 17.3 The law of motion of capital with population growth

### The real problem

We want to know whether an economy's capital per worker will be higher next period than it is now. Three things move it: new investment adds capital, depreciation removes it, and new workers dilute it. We need one equation that accounts for all three.

### Assumptions and notation

The exam states the assumptions in words. Capital depreciates at a constant rate $\delta$ per period, so a fraction $\delta$ of the existing stock disappears each period. The savings rate $s$ is a constant between 0 and 1, and savings are all invested: investment in period $t$ equals $sY_t$. Population grows at the constant rate $g_N$: $N_{t+1} = (1 + g_N)N_t$. The subscript $t$ labels the period.

The capital stock then evolves as

$$
K_{t+1} - K_t = sY_t - \delta K_t .
$$

The left side is the change in the stock between this period and the next. On the right, $sY_t$ is the new investment and $\delta K_t$ is the capital lost to wear and tear. (Some textbooks write the same law as $K_{t+1} = (1-\delta)K_t + sY_t$; it is the same equation rearranged.)

### Derivation, with every step

The aim is an equation in the lower-case variables only. Divide both sides of the capital equation by $N_t$:

$$
\frac{K_{t+1}}{N_t} - \frac{K_t}{N_t} = s\frac{Y_t}{N_t} - \delta \frac{K_t}{N_t}
\quad\Longrightarrow\quad
\frac{K_{t+1}}{N_t} - k_t = s\, y_t - \delta k_t .
$$

The first term is *next* period's capital divided by *this* period's workers, which is neither $k_t$ nor $k_{t+1}$. To fix it, multiply and divide by $N_{t+1}$:

$$
\frac{K_{t+1}}{N_t} = \frac{K_{t+1}}{N_{t+1}} \cdot \frac{N_{t+1}}{N_t} = k_{t+1}\,(1 + g_N).
$$

The last step uses the population law. Substituting, and using $y_t = k_t^{\alpha}$ from Section 17.2:

$$
(1 + g_N)\,k_{t+1} - k_t = s\,k_t^{\alpha} - \delta k_t .
$$

Move $k_t$ to the right-hand side and divide by $1 + g_N$:

$$
\boxed{\,k_{t+1} = \frac{1}{1 + g_N}\Big[\, s\,k_t^{\alpha} + (1 - \delta)\,k_t \Big]\,}
\tag{17.1}
$$

This is the equation the exam asks you to show. It reads naturally: $s k_t^{\alpha}$ is investment per worker, $(1-\delta)k_t$ is the capital per worker that survives depreciation, and the factor $1/(1+g_N)$ spreads the total over a workforce that has grown by $g_N$.

The change in capital per worker follows by subtracting $k_t = \frac{1+g_N}{1+g_N}k_t$ from both sides of (17.1):

$$
k_{t+1} - k_t = \frac{s k_t^{\alpha} + (1-\delta)k_t - (1+g_N)k_t}{1 + g_N} = \frac{1}{1 + g_N}\Big[\, s\,k_t^{\alpha} - (\delta + g_N)\,k_t \Big].
\tag{17.2}
$$

We write $\Delta k_t = k_{t+1} - k_t$ (or simply $\Delta k$) for the left side of (17.2).

The exam introduces (17.2) as the equation "re-written by applying approximation techniques". With the discrete law of motion above, no approximation is needed: the algebra shows it is an exact rearrangement of (17.1). I cannot tell from the exam text what approximation it has in mind; the safest reading is that students may use (17.2) directly.

> **Key idea: the three forces on capital per worker**
>
> In (17.2) the bracket compares two quantities. Investment per worker $s k^{\alpha}$ pushes capital up. The **required investment** (or break-even investment) $(\delta + g_N)k$ is what it takes just to keep capital per worker constant: $\delta k$ replaces worn-out machines, and $g_N k$ equips the new workers so that each of them gets the same capital as the existing ones. If actual investment exceeds required investment, $k$ rises; if it falls short, $k$ falls.

An analogy: think of the water level in a swimming pool. A pump (investment) adds water at a rate that depends on the present level, a leak (depreciation) drains a fixed share of the water each day, and the pool floor is slowly being widened (population growth), which lowers the depth even if no water leaves. The analogy fails in one respect: real machines are not a fluid that can be poured anywhere, and the widening of the floor is a head-count, not a physical stretch.

> **Worked example 17.2: one step of the law of motion**
>
> Let $\alpha = 1/2$, $s = 0.20$, $\delta = 0.08$, $g_N = 0.02$, and start from $k_0 = 1$. Output per worker is $y_0 = \sqrt{1} = 1$, investment per worker is $sy_0 = 0.20$, and required investment is $(\delta + g_N)k_0 = 0.10 \times 1 = 0.10$.
>
> Equation (17.1): $k_1 = \frac{1}{1.02}[0.20 \times 1 + 0.92 \times 1] = \frac{1.12}{1.02} \approx 1.0980$.
>
> Equation (17.2) gives the same answer: $k_1 - k_0 = \frac{1}{1.02}[0.20 - 0.10] = \frac{0.10}{1.02} \approx 0.0980$, so $k_1 \approx 1.0980$. Investment beat required investment by 0.10, so capital per worker rose by about 9.8%.

## 17.4 The steady state

### The real problem

If capital per worker keeps changing, output per worker keeps changing too. Where does the process stop?

### Definition

A **steady state** is a level $k^\ast$ of capital per worker that the economy never leaves once it is there: $k_{t+1} = k_t = k^\ast$. In (17.2) this means the left side is zero, so investment per worker equals required investment.

### Derivation

Set $\Delta k = 0$ in (17.2). The factor $1/(1+g_N)$ is positive, so the bracket must vanish:

$$
s\,(k^\ast)^{\alpha} - (\delta + g_N)\,k^\ast = 0 .
$$

One solution is $k^\ast = 0$ (no capital, no output, nothing to maintain). For a positive solution divide by $k^\ast$:

$$
s\,(k^\ast)^{\alpha - 1} = \delta + g_N
\quad\Longrightarrow\quad
(k^\ast)^{1 - \alpha} = \frac{s}{\delta + g_N},
$$

where we used $(k^\ast)^{\alpha-1} = 1/(k^\ast)^{1-\alpha}$. Raise both sides to the power $1/(1-\alpha)$, which exists because $\alpha < 1$:

$$
\boxed{\,k^\ast = \left(\frac{s}{\delta + g_N}\right)^{\frac{1}{1-\alpha}}\,}
\tag{17.3}
$$

Because $(k^\ast)^{1-\alpha}$ is increasing in $k^\ast$, there is exactly one positive steady state.

Everything else follows from $k^\ast$. Steady-state output per worker is

$$
y^\ast = (k^\ast)^{\alpha} = \left(\frac{s}{\delta + g_N}\right)^{\frac{\alpha}{1-\alpha}},
$$

investment per worker is $s y^\ast = (\delta + g_N)k^\ast$, and consumption per worker is the part of output that is not saved, $c^\ast = (1-s)\,y^\ast$.

### What the formula says

Read (17.3) as a ratio of two forces: the saving rate $s$ in the numerator builds capital, and the sum $\delta + g_N$ in the denominator is the rate at which capital per worker is eroded. A higher $s$ raises $k^\ast$ and $y^\ast$ (this is what exam Question 7(c) tests: the statement that more saving *lowers* steady-state capital is false). A higher $\delta$ or a higher $g_N$ lowers them. Since $\delta$ and $g_N$ enter only through their sum, an economy with fast-growing population and long-lived machines has the same steady state as one with a stagnant population and short-lived machines, provided the sums agree.

> **Worked example 17.3: a complete steady state**
>
> With $\alpha = 1/2$, $s = 0.20$, $\delta = 0.08$, $g_N = 0.02$: $\delta + g_N = 0.10$ and $s/(\delta + g_N) = 2$. The exponent is $1/(1 - 1/2) = 2$, so $k^\ast = 2^2 = 4$.
>
> Output per worker: $y^\ast = \sqrt{4} = 2$. Investment per worker: $s y^\ast = 0.4$, which equals required investment $(\delta + g_N)k^\ast = 0.10 \times 4 = 0.4$ (the defining balance). Consumption per worker: $c^\ast = 0.8 \times 2 = 1.6$.
>
> Check with (17.1): $k_{t+1} = \frac{1}{1.02}[0.2 \times 2 + 0.92 \times 4] = \frac{0.4 + 3.68}{1.02} = \frac{4.08}{1.02} = 4$. The capital stock stays put.
>
> With $N = 100$ workers these values correspond to the economy of Worked example 17.1: $K = 400$ and $Y = 200$.

### Total output in the steady state

If capital per worker stays at $k^\ast$, total output is $Y_t = N_t y^\ast$ and the population law gives $N_t = N_0(1 + g_N)^t$. Hence

$$
Y_t = N_0\,(1+g_N)^t\,(k^\ast)^{\alpha}.
\tag{17.4}
$$

Total output grows at the rate $g_N$, the same rate as the population. Output *per worker* does not grow at all. The exam writes the same result as $Y_t = N_0 (k^\ast)^{\alpha}e^{g_N t}$, which is the version that uses continuous growth. The two are close when $g_N$ is small. For $g_N = 0.02$ and $t = 50$, $1.02^{50} \approx 2.692$ while $e^{0.02 \times 50} = e \approx 2.718$ (about 1% apart).

This is a sobering implication: with no technological change, the model's steady state delivers no growth in living standards. Growth of output per worker occurs only during the transition towards $k^\ast$ (next section), or if the saving rate or technology change. That is also the model's honest limit: it explains why capital-poor economies can grow quickly for a while, not why rich economies keep growing.

## 17.5 The Solow diagram and convergence from below the steady state

### The real problem

Equation (17.2) is a recipe for one step. We want the whole story: if the economy starts with little capital per worker, what happens over the next hundred periods, and does it settle down? The exam asks for a picture (the *Solow diagram*) and a statement ("capital per worker increases all the way to the steady state"). We will draw the picture and also prove the statement.

### Reading the diagram

The Solow diagram puts capital per worker $k$ on the horizontal axis and, on the vertical axis, three things:

- the output curve $y = k^{\alpha}$, which is increasing and bends over (diminishing returns);
- the investment curve $s\,k^{\alpha}$, a copy of the output curve scaled down by the factor $s$, so it has the same bend;
- the required-investment line $(\delta + g_N)\,k$, a straight line through the origin.

By (17.2), the vertical gap between the investment curve and the line is exactly $(1+g_N)\,\Delta k$. Where the curve lies above the line, capital per worker rises; where it lies below, capital per worker falls; where they cross, we are at the steady state $k^\ast$. Both start at the origin, and the curve lies above the line exactly when $s k^{\alpha}/k = s k^{\alpha-1}$ exceeds $\delta + g_N$. Since $s k^{\alpha-1}$ falls steadily from $+\infty$ (as $k \to 0$) towards 0 (as $k \to \infty$), it equals $\delta + g_N$ at exactly one $k > 0$: the curve starts above the line, crosses it once, and stays below it afterwards. (Concavity alone would not be enough: a concave curve can cross a straight line twice. What matters is that both pass through the origin.)

<!-- visual:f17-1 -->

In Figure 17.1 the economy of Worked example 17.3 is drawn. Notice three things: the investment curve is far above the line at $k = 1$ (a wide gap, so capital is growing quickly), the gap shrinks as $k$ approaches 4, and beyond 4 the line is above the curve, so capital per worker shrinks. The arrows on the horizontal axis point towards $k^\ast = 4$ from both sides.

### The theorem behind the picture

> **Theorem 17.1 (monotone convergence)**
>
> Let $0 < \alpha < 1$, $0 < s < 1$, $0 < \delta \le 1$ and $g_N \ge 0$ (the case $g_N = 0$, a constant population, is used in Section 17.6), and let $k_{t+1} = \varphi(k_t)$ with $\varphi(k) = \dfrac{s k^{\alpha} + (1-\delta)k}{1 + g_N}$. For every starting value $k_0 > 0$ the sequence $k_t$ moves monotonically towards $k^\ast$ and converges to it. If $k_0 < k^\ast$ it increases and never exceeds $k^\ast$; if $k_0 > k^\ast$ it decreases and never falls below $k^\ast$.

**Proof.** First, $\varphi$ is increasing: its derivative is $\varphi'(k) = \dfrac{\alpha s k^{\alpha-1} + 1 - \delta}{1+g_N} > 0$. Second, $\varphi(k^\ast) = k^\ast$ by the definition of the steady state.

Suppose $0 < k_0 < k^\ast$. From (17.2), $\Delta k > 0$ exactly when $s k^{\alpha} > (\delta+g_N)k$, that is, when $k^{1-\alpha} < s/(\delta + g_N)$, that is, when $k < k^\ast$. So $k_1 > k_0$. Because $\varphi$ is increasing and $k_0 < k^\ast$, $k_1 = \varphi(k_0) < \varphi(k^\ast) = k^\ast$. We have shown $k_0 < k_1 < k^\ast$; the same argument applied to $k_1$ gives $k_1 < k_2 < k^\ast$, and so on by induction. The sequence is increasing and bounded above by $k^\ast$, so it converges to a limit $L$ with $k_0 \le L \le k^\ast$. The function $\varphi$ is continuous, so $L = \varphi(L)$: the limit is a steady state. It is positive (it is at least $k_0$), and the only positive steady state is $k^\ast$. So $L = k^\ast$.

If $k_0 > k^\ast$, the inequalities reverse: $\Delta k < 0$, $\varphi(k_0) > \varphi(k^\ast) = k^\ast$, so the sequence decreases and stays above $k^\ast$, and the same limit argument applies. ∎

The proof contains a useful fact: the sequence can never overshoot $k^\ast$. Capital per worker approaches its steady state from one side only.

### The growth rate of capital falls as capital rises

Divide (17.2) by $k_t$:

$$
\frac{k_{t+1} - k_t}{k_t} = \frac{1}{1+g_N}\Big[\, s\,k_t^{\alpha - 1} - (\delta + g_N)\Big].
\tag{17.5}
$$

Since $\alpha - 1 < 0$, the term $s k^{\alpha-1}$ falls as $k$ rises. So the growth rate of capital per worker is high when $k$ is small and falls steadily to zero at $k^\ast$. Output per worker is $y = k^{\alpha}$, so its growth factor is $y_{t+1}/y_t = (k_{t+1}/k_t)^{\alpha}$, and it falls in step. This is the mathematical content of the remark in the exam solution that convergence "comes from the concavity of the investment curve, which in turn comes from the concavity of the production function".

> **Worked example 17.4: a path from below and a path from above**
>
> Parameters of Worked example 17.3 ($\alpha = 1/2$, $s = 0.2$, $\delta = 0.08$, $g_N = 0.02$, $k^\ast = 4$). Iterating (17.1) from $k_0 = 1$ (poor) and from $k_0 = 9$ (rich) gives:
>
> | $t$ | 0 | 1 | 2 | 3 | 5 | 10 | 25 | 50 |
> |---|---|---|---|---|---|---|---|---|
> | $k_t$ from $k_0 = 1$ | 1 | 1.098 | 1.196 | 1.293 | 1.484 | 1.932 | 2.929 | 3.677 |
> | $k_t$ from $k_0 = 9$ | 9 | 8.706 | 8.431 | 8.174 | 7.707 | 6.774 | 5.210 | 4.327 |
>
> The first row increases towards 4 without crossing it; the second decreases towards 4 without crossing it, as Theorem 17.1 says. Check a step by hand: from $k_0 = 9$, $\sqrt{9} = 3$, so $k_1 = \frac{1}{1.02}[0.2 \times 3 + 0.92 \times 9] = \frac{0.6 + 8.28}{1.02} = \frac{8.88}{1.02} \approx 8.706$.
>
> The growth rate of output per worker along the poor path is, from (17.5) and $y = \sqrt{k}$: 4.79% in the first period, 4.36% in the second, 3.98% in the third, and 2.29% in the tenth. It falls every period.

<!-- visual:f17-2 -->

Figure 17.2 plots these two paths in its left panel. Look at the slope: steep at first, then flatter and flatter. The convergence is fast when far from the steady state and slow when near it.

### How fast? (Beyond the course)

Near the steady state the sequence behaves like a geometric one. Because $\varphi(k^\ast) = k^\ast$, a first-order expansion gives $k_{t+1} - k^\ast \approx \varphi'(k^\ast)\,(k_t - k^\ast)$. From the definition of the steady state, $s (k^\ast)^{\alpha-1} = \delta + g_N$, so

$$
\varphi'(k^\ast) = \frac{\alpha(\delta + g_N) + 1 - \delta}{1 + g_N}.
\tag{17.6}
$$

For the example, $\varphi'(k^\ast) = (0.5 \times 0.10 + 0.92)/1.02 = 0.97/1.02 \approx 0.9510$. Once close to $k^\ast$, about 4.9% of the remaining gap closes each period, and the gap halves in $\ln(0.5)/\ln(0.9510) \approx 13.8$ periods. The approximation only holds near $k^\ast$: from $k_0 = 1$, 69% of the original gap of 3 is still open after 10 periods (the table above: $4 - 1.932 = 2.068$), and 36% after 25.

> **Assumptions and limits.** The model has a single capital good, a fixed saving rate that does not respond to prices or incomes, and perfect substitutability between investment and consumption goods. Theorem 17.1 needs $\alpha < 1$; at $\alpha = 1$ the diagram has no bend and Section 17.9 shows a different outcome. The "periods" are abstract: the exam gives no calendar length, so the half-life in years depends on what a period is taken to be.

<!-- visual:i17-1 -->

Use the interactive in Figure i17-1 to test the theorem. Start with the default values and push $k_0$ above and below $k^\ast$; then change $s$ and watch the steady state move while the path re-bends towards the new target.

## 17.6 Convergence between countries

### The real problem

If poor countries have little capital per worker, the model says they should grow faster. Is that a prediction about every poor country, or only about some? The exam tests exactly this (Question 6), and the answer needs care.

### The identical-countries case

Suppose two countries share the same production function, the same $s$ and $\delta$, and have constant populations ($g_N = 0$ in the exam's wording, "populations do not change over time"). They differ only in their starting capital per worker. Then they have the same $k^\ast$, and by (17.5) the country with the smaller $k$ has the larger growth rate of capital, and therefore of output per worker. The multiple-choice answer is (a): the country with the smaller level of output per worker grows more rapidly.

Numbers: to respect the constant-population assumption take $g_N = 0$, with $\alpha = 1/2$, $s = 0.2$ and $\delta = 0.10$, so that $\delta + g_N = 0.10$ and $k^\ast = 4$ as in Worked example 17.4. Country P starts at $k_0 = 1$ and country R at $k_0 = 2$. Output per worker is 1 and $\sqrt{2} \approx 1.414$. By (17.1), $k_1 = 0.2 \times 1 + 0.9 \times 1 = 1.1$ in P and $k_1 = 0.2\sqrt{2} + 0.9 \times 2 \approx 2.083$ in R, so in the first period P's output per worker grows $\sqrt{1.1} - 1 \approx 4.88\%$ and R's grows $\sqrt{2.083/2} - 1 \approx 2.05\%$. (The right panel of Figure 17.2 makes the same comparison with the parameters of Worked example 17.4, where $g_N = 0.02$: 4.79% against 2.01%. The ranking does not depend on whether $g_N$ is zero.) Choices (b) and (c) are wrong: they would require growth to rise with $k$, or to be independent of it.

### When the countries differ

The hypothesis "same $s$, $\delta$, technology" is doing real work. If the countries have different saving rates, they have different steady states, and "poor grows faster" can fail.

> **Worked example 17.5: a poorer country that does not catch up**
>
> Let $\alpha = 1/2$, $\delta + g_N = 0.10$ in both countries. Country A saves $s_A = 0.20$ and starts at $k_0 = 1$ (so $y_0 = 1$). Country B saves $s_B = 0.10$ and starts at $k_0 = 2$ (so $y_0 \approx 1.414$). Steady states: $k_A^\ast = (0.2/0.1)^2 = 4$, $y_A^\ast = 2$ and $k_B^\ast = (0.1/0.1)^2 = 1$, $y_B^\ast = 1$.
>
> A is poorer at the start but its target is higher. B is richer at the start but above its own target, so its capital per worker *falls*. Iterating (17.1): output per worker in A is 1, 1.048, 1.094, 1.137, 1.179, 1.218, 1.256, 1.292 for $t = 0, \dots, 7$; in B it is 1.414, 1.394, 1.374, 1.356, 1.338, 1.322, 1.306, 1.291. At $t = 7$ A has overtaken B.

The general lesson: the model predicts convergence *to each country's own steady state*. The ratio of steady-state outputs per worker is

$$
\frac{y_A^\ast}{y_B^\ast} = \left(\frac{s_A}{s_B}\right)^{\frac{\alpha}{1-\alpha}}
$$

when $\delta + g_N$ is the same in both. In Example 17.5 it is $2^{1} = 2$. (This is a standard way to describe the result, known as *conditional convergence*; the term itself does not appear in the exam materials.)

> **Beyond the course: how much can saving rates explain?** With $\alpha = 1/3$ the exponent is $\alpha/(1-\alpha) = 1/2$, so a tenfold gap in output per worker would need saving rates differing by a factor of $10^{2} = 100$, which is implausible. With a broader notion of capital, $\alpha = 2/3$, the exponent is 2 and a factor $\sqrt{10} \approx 3.16$ in saving rates would do. This is a calculation from the formula, not a claim about real countries.

Exam Question 7(d) belongs here too: an increase in the savings rate raises output per worker *in the next period*. The reason is in (17.1): $k_{t+1}$ is increasing in $s$ while $k_t$ is given, and $y_{t+1} = k_{t+1}^{\alpha}$. From $k_t = 4$ with the parameters of Example 17.3, raising $s$ from 0.20 to 0.30 gives $k_{t+1} = \frac{0.3 \times 2 + 0.92 \times 4}{1.02} \approx 4.196$ and $y_{t+1} \approx 2.049$, against $y_{t+1} = 2$ at $s = 0.20$.

## 17.7 A higher population growth rate

### The real problem

Many developing economies have fast-growing populations, and many rich economies have slow-growing ones. What does the model predict about living standards and about total output when $g_N$ rises?

### The effect on the steady state

In the Solow diagram, $g_N$ appears only in the required-investment line $(\delta + g_N)k$. A higher $g_N$ makes this line steeper, so it intersects the (unchanged) investment curve at a smaller $k$. By (17.3), $k^\ast$ falls, and so do $y^\ast = (k^\ast)^{\alpha}$ and $c^\ast = (1-s)y^\ast$. The exam's intuition: the original level of investment no longer suffices to keep up with a growing population, so capital per worker falls.

The subtle point is the difference between aggregate and per-worker output. By (17.4) total output grows at $g_N$ in the steady state, so a higher $g_N$ means *faster* growth of total output but a *lower level* of output per worker.

> **Worked example 17.6: population growth rises from 2% to 4%**
>
> Start from the steady state of Example 17.3 ($\alpha = 1/2$, $s = 0.2$, $\delta = 0.08$, $g_N = 0.02$; $k = 4$, $y = 2$, $c = 1.6$). Now let $g_N$ rise to 0.04. Then $\delta + g_N = 0.12$.
>
> New steady state: $k^\ast = (0.2/0.12)^2 = (5/3)^2 = 25/9 \approx 2.778$, $y^\ast = 5/3 \approx 1.667$, $c^\ast = 0.8 \times 5/3 = 4/3 \approx 1.333$. Output per worker falls by one-sixth (16.7%) and capital per worker by almost a third (30.6%). Total output, in contrast, now grows at 4% instead of 2% per period.
>
> Transition: capital per worker at the moment of the change is still 4 (it is a stock and cannot jump). Equation (17.1) with $g_N = 0.04$: $k_1 = \frac{1}{1.04}[0.2 \times 2 + 0.92 \times 4] = \frac{4.08}{1.04} \approx 3.923$, $k_2 \approx 3.851$, $k_3 \approx 3.784$, and $k_{10} \approx 3.423$. Consumption per worker $c_t = 0.8\sqrt{k_t}$ is 1.600, 1.585, 1.570, 1.556, ..., approaching 1.333.

Two features of the consumption path match the exam's solution note. Consumption per worker *decreases* from $(1-s)(k^\ast)^{\alpha}$ to the new, lower value. And the rate of decrease slows down over time: the first step is $-0.0155$, the second $-0.0145$, and so on, because the gap between investment and required investment shrinks.

Consumption does not jump at the moment of the change, because $c_t = (1-s)k_t^{\alpha}$ depends only on the stock $k_t$, which has not yet had time to change. (A different modelling choice, such as a saving rate that responds at once, would give a jump; here $s$ is a constant.)

<!-- visual:f17-3 -->

The two panels of Figure 17.3 are the exam's two diagrams. On the left, the steeper line $(\delta + g_N')k$ cuts the investment curve at a smaller $k$. On the right, consumption per worker declines smoothly from 1.6 towards 1.333, with the steepest decline at the start.

> **Assumptions and limits.** The model treats population growth as exogenous and affecting only dilution. It ignores effects of a larger or younger population on saving, on human capital and on the labour supply. It also holds the saving rate fixed, so the result "lower $y^\ast$" is conditional on $s$ not changing.

## 17.8 The golden rule saving rate

### The real problem

Saving is not free: every unit saved is a unit not consumed now. But more saving builds more capital and more output later. Is there a best saving rate? The exam's criterion is the saving rate that maximises steady-state consumption per worker. This rate is called the **golden rule**.

### Setting up the problem

Consumption per worker is output per worker that is not saved:

$$
c_t = (1-s)\,y_t = (1-s)\,k_t^{\alpha}.
$$

In the steady state, using (17.3),

$$
c^\ast(s) = (1-s)\left(\frac{s}{\delta + g_N}\right)^{\frac{\alpha}{1-\alpha}}.
\tag{17.7}
$$

Raising $s$ has two opposite effects: the factor $(1-s)$ shrinks, while the capital term grows. A maximum must exist somewhere between $s = 0$ (no capital, no consumption) and $s = 1$ (all output saved, nothing consumed).

### Derivation by logarithms (the exam's method)

Take natural logarithms. Both factors are positive for $0 < s < 1$, so this is legal, and the logarithm turns the product into a sum:

$$
\ln c^\ast = \ln(1-s) + \frac{\alpha}{1-\alpha}\ln s - \frac{\alpha}{1-\alpha}\ln(\delta + g_N).
$$

Differentiate with respect to $s$ (the last term does not depend on $s$):

$$
\frac{d \ln c^\ast}{ds} = -\frac{1}{1-s} + \frac{\alpha}{1-\alpha}\cdot\frac{1}{s} = \frac{-(1-\alpha)s + \alpha(1-s)}{(1-\alpha)\,s\,(1-s)} = \frac{\alpha - s}{(1-\alpha)\,s\,(1-s)}.
$$

The numerator simplifies because $-(1-\alpha)s + \alpha(1-s) = -s + \alpha s + \alpha - \alpha s = \alpha - s$. The denominator is positive on $(0,1)$. So the derivative is positive for $s < \alpha$, zero at $s = \alpha$, and negative for $s > \alpha$. Since $\ln$ is increasing, $c^\ast$ has the same shape: it rises up to $s = \alpha$ and falls after it. This also settles the second-order condition, which the exam solution leaves implicit.

$$
\boxed{\,s_{\text{GR}} = \alpha\,}
$$

The golden rule saving rate equals the exponent on capital, and it does not depend on $\delta$ or $g_N$. These parameters scale consumption up or down but do not move the peak.

### A second way to see it (Beyond the course)

At $s = \alpha$, (17.3) gives $(k^\ast)^{1-\alpha} = \alpha/(\delta + g_N)$, so the marginal product of capital $\alpha (k^\ast)^{\alpha - 1}$ equals $\alpha(\delta+g_N)/\alpha = \delta + g_N$. The golden rule is the steady state in which one extra unit of capital produces exactly enough to cover its own depreciation and the extra equipment for new workers: not a unit more, not a unit less.

> **Worked example 17.7: the shape of $c^\ast(s)$**
>
> Take $\alpha = 1/2$ and $\delta + g_N = 0.10$. Then (17.7) is $c^\ast(s) = (1-s)\,s/0.1$ (since $\alpha/(1-\alpha) = 1$). At $s = 0.2$: $0.8 \times 0.2/0.1 = 1.6$. At $s = 0.5 = \alpha$: $0.5 \times 0.5/0.1 = 2.5$. At $s = 0.8$: $0.2 \times 0.8/0.1 = 1.6$. At the golden rule $k^\ast = (0.5/0.1)^2 = 25$, $y^\ast = 5$, $c^\ast = 2.5$. The curve is symmetric about $s = 0.5$ in this special case, so $s = 0.2$ and $s = 0.8$ give the same consumption.
>
> Now take $\alpha = 1/3$ and $\delta + g_N = 0.09$. The peak is at $s = 1/3$ with $k^\ast = (0.3333/0.09)^{3/2} \approx 7.128$, $y^\ast \approx 1.925$, and $c^\ast = \tfrac23 \times 1.925 \approx 1.283$. At $s = 0.2$: $k^\ast \approx 3.313$, $y^\ast \approx 1.491$, $c^\ast \approx 1.193$. At $s = 0.5$: $k^\ast \approx 13.095$, $y^\ast \approx 2.357$, $c^\ast \approx 1.179$.

<!-- visual:f17-4 -->

In Figure 17.4, find the peak and check that it sits at $s = \alpha$ for each of the three curves. Then notice how flat the top is: saving rates a little away from $\alpha$ lose very little consumption, but a rate far above $\alpha$ can lose a lot.

### Above and below the golden rule: the transition matters

The golden rule compares steady states and ignores the journey. Two cases show why this matters.

*Saving too much.* If $s > \alpha$ the economy is dynamically inefficient: it holds more capital than needed. Take $\alpha = 1/2$, $\delta + g_N = 0.10$, $s = 0.8$, so $k^\ast = 64$, $y^\ast = 8$, $c^\ast = 1.6$. Cut $s$ to 0.5 at the steady state. Consumption jumps at once to $0.5 \times \sqrt{64} = 4.0$ and then decreases towards the new steady state $2.5$, never dropping below $2.5$, let alone below the old 1.6. Cutting saving improves consumption in every period. The same holds for any cut from $s > \alpha$ to a new rate $s''$ with $\alpha \le s'' < s$, starting from the old steady state: by Theorem 17.1 capital per worker falls towards $k^\ast(s'')$ without going below it, so $c_t = (1-s'')k_t^{\alpha} \ge c^\ast(s'') > c^\ast(s)$ in every period. (A cut far below $\alpha$ need not have this property, because $c^\ast(s'')$ may then be lower than $c^\ast(s)$.)

*Saving too little.* If $s < \alpha$, raising it costs something first. Take $s = 0.2$ with $\delta = 0.08$, $g_N = 0.02$, so $k^\ast = 4$, $c^\ast = 1.6$. Raise $s$ to 0.5. Consumption drops at once to $0.5\times\sqrt{4} = 1.0$, then rises as capital accumulates: it first exceeds the old level of 1.6 in period 11, and approaches the new steady state $2.5$. How much present sacrifice is worth that future gain depends on how patient people are, which this model does not describe.

This also explains the multiple-choice item (Question 7). Suppose $s > s_{\text{GR}}$ and the saving rate is raised further. (a) *Steady-state consumption falls* is true, because we are past the peak of $c^\ast(s)$. (c) *Steady-state capital per worker falls* is false, since $k^\ast$ in (17.3) increases in $s$. (d) *Output per worker rises next period* is true (Section 17.6). (b) *Consumption falls in all future periods* is treated as true by the course, which adds that the proof is "too hard" for students. If the economy starts in its old steady state, Theorem 17.1 actually gives a short proof. Let the saving rate rise from $s$ to $s'$, with $\alpha < s < s'$. Old consumption is $c^\ast(s)$ in every period. On the new path capital per worker starts at the old $k^\ast(s)$, which is below the new $k^\ast(s')$, so by Theorem 17.1 it increases and never exceeds $k^\ast(s')$. Hence in every period $c_t = (1-s')k_t^{\alpha} \le (1-s')\,k^\ast(s')^{\alpha} = c^\ast(s')$, and $c^\ast(s') < c^\ast(s)$ because $c^\ast$ is decreasing to the right of $\alpha$. So consumption is below its old level in every period. (If the economy is not in a steady state when $s$ rises, the comparison is with a moving old path and this argument does not apply directly.) Numbers: from $s = 0.8$ at the steady state ($k = 64$), raising $s$ to 0.9 gives consumption $0.1 \times 8 = 0.8$ at once rather than 1.6, and it then rises towards, but never reaches, $c^\ast(0.9) = 0.9$. The exam accepted both (b) and (c) as "NOT true" answers; (c) is the clear one.

<!-- visual:i17-2 -->

The interactive in Figure i17-2 lets you set an old and a new saving rate and see the whole consumption path. Try $0.2 \to 0.5$ and $0.8 \to 0.5$ to reproduce the two cases above, then try a small change near $\alpha$.

## 17.9 When diminishing returns are removed: the AK production function

Exam Question 8 asks about a production function with one input, $Y = F(K) = AK$ with $A > 0$ a constant. Which properties does it have?

*Constant returns to scale*: $F(\lambda K) = A\lambda K = \lambda F(K)$, yes. *Diminishing marginal returns*: the marginal product $dF/dK = A$ does not fall as $K$ rises, so no. The course answer is (b): CRS but not DMR.

The failure of DMR changes the dynamics. Per worker, $y = Ak$, and the law (17.2) becomes

$$
k_{t+1} - k_t = \frac{sA - (\delta + g_N)}{1 + g_N}\,k_t .
$$

The investment curve $sAk$ is a straight line through the origin, like the required-investment line, so the two lines either never cross for $k > 0$ (when their slopes $sA$ and $\delta + g_N$ differ) or coincide (when $sA = \delta + g_N$). The growth rate of $k$ is the constant $[sA - (\delta + g_N)]/(1+g_N)$. With $A = 0.5$, $s = 0.3$, $\delta = 0.08$, $g_N = 0.02$, it is $(0.15 - 0.10)/1.02 \approx 4.90\%$ per period forever, whatever $k$ is. Apart from the knife-edge case $sA = \delta + g_N$, in which every $k$ stays where it starts (so every level is a steady state and there is still nothing to converge to), there is no steady state with $k^\ast > 0$ and no convergence, and the exam's Question 6 result (the smaller economy grows faster) no longer holds: both grow at the same rate. If $sA < \delta + g_N$, capital per worker shrinks at a constant rate instead.

(Beyond the course: this is the simplest example of why economists who want sustained growth without technological change look for models without diminishing returns to capital. The exam only asks you to classify the function.)

## 17.10 Exercises

1. **(Computation)** An economy has $Y = K^{1/3}N^{2/3}$, with $K = 1000$ and $N = 125$. (a) Find $Y$, $k$ and $y$ and check that $y = k^{1/3}$. (b) Double both $K$ and $N$: what happens to $Y$ and $y$? (c) Double only $K$: what is the percentage change in $y$, and why is it not 100%?
2. **(Computation)** Let $\alpha = 1/2$, $s = 0.21$, $\delta = 0.05$, $g_N = 0.02$. Find $k^\ast$, $y^\ast$, investment per worker and consumption per worker in the steady state. Starting from $k_0 = 4$, compute $k_1$ from (17.1) and from (17.2) and check that they agree.
3. **(Derivation)** Starting from $K_{t+1} = (1-\delta)K_t + sY_t$ and $N_{t+1} = (1+g_N)N_t$, derive (17.1) and (17.2) for the Cobb-Douglas production function. Explain in one sentence why the term $g_N k_t$ appears in required investment.
4. **(Concept)** Two countries have the same $\alpha$, $s$, $\delta$ and a constant population. Country P has half the output per worker of country R. Which grows faster in the next period, and why? Does your answer change if P saves 5% of income and R saves 25%? Explain with the Solow diagram.
5. **(Concept)** True or false, with a reason. (a) The steady-state level $k^\ast$ depends on the initial level $k_0$. (b) In the steady state, output per worker grows at rate $g_N$. (c) A higher depreciation rate lowers steady-state consumption per worker. (d) If $k_0 < k^\ast$, capital per worker may rise above $k^\ast$ before settling down.
6. **(Computation)** Use the economy of Exercise 2. The saving rate rises permanently from 0.21 to 0.28 when the economy is in its old steady state. Find the new steady state, then $k_1$, $c_0$ and $c_1$ along the transition, and compare $c_0$ with the old steady-state consumption.
7. **(Application)** Use the economy of Exercise 2 ($g_N = 0.02$). Population growth rises to $g_N = 0.05$ while the economy is in the steady state. Find the new steady state $k^\ast$, $y^\ast$ and $c^\ast$, the percentage changes from the old ones, and the new growth rate of total output. Compute $k_1$.
8. **(Proof)** Prove that if $k_0 > k^\ast$ then $k_t > k^\ast$ for every $t$ and $k_{t+1} < k_t$, and conclude that $k_t \to k^\ast$. State clearly which properties of $\varphi$ you use.
9. **(Derivation)** Write $\beta = \alpha/(1-\alpha)$ and $c^\ast(s) = (1-s)\,s^{\beta}/(\delta + g_N)^{\beta}$. Without using logarithms, find the $s$ that maximises $c^\ast$, and show it is a maximum.
10. **(Computation)** Let $\alpha = 2/3$ and $\delta + g_N = 0.10$. Find the golden-rule saving rate, and the steady-state $k^\ast$, $y^\ast$, $c^\ast$ at the golden rule. Compare $c^\ast$ at $s = 0.5$ and $s = 0.8$.
11. **(Application)** An economy has $\alpha = 1/2$, $\delta = 0.04$, $g_N = 0.01$ and saves $s = 0.6$, and it is in the steady state. (a) Show that it saves more than the golden rule. (b) The government cuts the saving rate to the golden rule level. Find $c$ immediately after the cut (period 0), in period 1, and in the new steady state, and compare with the old consumption.
12. **(Concept)** Production is $Y = AK$ with $A = 0.4$. Let $s = 0.35$, $\delta = 0.06$, $g_N = 0.02$. (a) Does the function have CRS? DMR? (b) Find the growth rate of capital per worker. (c) Repeat with $s = 0.15$. (d) Why does the Question 6 result (the poorer country grows faster) fail here?
13. **(Application)** Two countries have equal $\delta + g_N$. Country A saves 30% of output and country B saves 12%. Compute the ratio $y_A^\ast / y_B^\ast$ for $\alpha = 1/3$ and for $\alpha = 2/3$. What does the comparison say about how sensitive the model's predictions are to the value of $\alpha$?
14. **(Computation)** A country has $N_0 = 50$ million workers, $g_N = 0.02$, and keeps $k^\ast = 4$ with $\alpha = 1/2$. Compute total output $Y_{35}$ from (17.4), and compare with the exam's continuous-time formula $N_0 (k^\ast)^{\alpha} e^{g_N t}$. What is the growth rate of output per worker?
15. **(Application)** In the economy of Exercises 2 and 7, find consumption per worker in periods 0 and 1 after the rise in $g_N$ to 0.05, and in the new steady state. Does consumption jump at $t = 0$? Is the decline speeding up or slowing down?
16. **(Derivation)** (Beyond the course.) (a) Derive $\varphi'(k^\ast) = [\alpha(\delta+g_N) + 1 - \delta]/(1+g_N)$. (b) For $\alpha = 1/3$, $\delta = 0.06$, $g_N = 0.02$ find $\varphi'(k^\ast)$ and the half-life of the gap $k_t - k^\ast$ near the steady state. (c) Does $s$ appear in your answer? Why?

### Solutions

> **Solution 17.1**
>
> (a) $K^{1/3} = 1000^{1/3} = 10$ and $N^{2/3} = 125^{2/3} = 5^2 = 25$, so $Y = 250$. Then $k = 1000/125 = 8$, $y = 250/125 = 2$, and $k^{1/3} = 8^{1/3} = 2$. Check passed.
>
> (b) With $K = 2000$, $N = 250$: $K^{1/3} = 12.599$, $N^{2/3} = 25\times 2^{2/3} = 39.685$, $Y = 12.599 \times 39.685 = 500$, double the old value. $y = 500/250 = 2$ is unchanged. (Directly: $(2K)^{1/3}(2N)^{2/3} = 2\,K^{1/3}N^{2/3}$.)
>
> (c) With $K = 2000$, $N = 125$: $k = 16$ and $y = 16^{1/3} \approx 2.5198$, so $y$ rises by $2.5198/2 - 1 \approx 26.0\%$. Doubling $k$ multiplies $y$ by $2^{1/3} \approx 1.26$, not 2, because of diminishing returns ($\alpha = 1/3 < 1$).

> **Solution 17.2**
>
> $\delta + g_N = 0.07$ and $s/(\delta + g_N) = 0.21/0.07 = 3$. With $1/(1-\alpha) = 2$, $k^\ast = 3^2 = 9$. Then $y^\ast = \sqrt{9} = 3$, investment per worker $s y^\ast = 0.63 = 0.07 \times 9$ (equal to required investment), and $c^\ast = 0.79 \times 3 = 2.37$.
>
> From $k_0 = 4$: $y_0 = 2$. By (17.1): $k_1 = \frac{1}{1.02}[0.21 \times 2 + 0.95 \times 4] = \frac{0.42 + 3.80}{1.02} = \frac{4.22}{1.02} \approx 4.1373$. By (17.2): $k_1 - k_0 = \frac{1}{1.02}[0.42 - 0.07 \times 4] = \frac{0.14}{1.02} \approx 0.1373$, so $k_1 \approx 4.1373$. They agree.

> **Solution 17.3**
>
> Dividing $K_{t+1} = (1-\delta)K_t + sY_t$ by $N_t$ gives $K_{t+1}/N_t = (1-\delta)k_t + s y_t$. Since $K_{t+1}/N_t = (K_{t+1}/N_{t+1})(N_{t+1}/N_t) = (1+g_N)k_{t+1}$ and $y_t = k_t^{\alpha}$, we get $(1+g_N)k_{t+1} = s k_t^{\alpha} + (1-\delta)k_t$, which is (17.1). Subtracting $(1+g_N)k_t$ from both sides gives $(1+g_N)(k_{t+1} - k_t) = s k_t^{\alpha} - (\delta + g_N)k_t$, which is (17.2).
>
> The term $g_N k_t$ is the capital needed to give each of the $g_N N_t$ new workers the same capital per worker $k_t$ as the existing ones, so that capital per worker does not fall.

> **Solution 17.4**
>
> By (17.5), the growth rate of $k$ is $\frac{1}{1+g_N}[s k^{\alpha - 1} - (\delta + g_N)]$, decreasing in $k$ because $\alpha - 1 < 0$. With the same $s$ and $\delta$, P has a smaller $k$ (since $k = y^{1/\alpha}$, half the output per worker means $k_P = (1/2)^{1/\alpha}k_R$, for example a quarter when $\alpha = 1/2$), so P's capital and output per worker grow faster. In the Solow diagram, the growth rate is the gap between the curve and the line divided by $(1+g_N)k$, that is $[s k^{\alpha-1} - (\delta+g_N)]/(1+g_N)$, and this is larger at P's smaller $k$. If both are below the common steady state, P is further below it and its gap is relatively wider; if both are above, P's capital per worker falls more slowly.
>
> If P saves 5% and R saves 25%, the countries no longer share a steady state. P's investment curve $0.05k^{\alpha}$ lies much lower than R's $0.25k^{\alpha}$, so P's $k^\ast$ is lower. P may already be at or even above its own steady state, in which case its capital per worker does not grow at all (Worked example 17.5). The conclusion "the poorer grows faster" requires identical parameters.

> **Solution 17.5**
>
> (a) False. By (17.3), $k^\ast$ depends on $s$, $\delta$, $g_N$, $\alpha$ only. The initial value affects the path, not the destination.
>
> (b) False. In the steady state, output *per worker* is constant. Total output grows at $g_N$.
>
> (c) True. A higher $\delta$ lowers $k^\ast$ and $y^\ast$ by (17.3), so $c^\ast = (1-s)y^\ast$ falls (for fixed $s$).
>
> (d) False. Theorem 17.1: because $\varphi$ is increasing and $\varphi(k^\ast) = k^\ast$, the sequence never crosses $k^\ast$.

> **Solution 17.6**
>
> New steady state: $k^\ast = (0.28/0.07)^2 = 4^2 = 16$, $y^\ast = 4$, $c^\ast = 0.72 \times 4 = 2.88$ (higher than the old 2.37, since $0.21 < 0.28 < \alpha = 0.5$, below the golden rule).
>
> Transition, starting from $k_0 = 9$: $c_0 = (1 - 0.28)\sqrt{9} = 0.72 \times 3 = 2.16$. This is below the old 2.37: saving more means consuming less at once. $k_1 = \frac{1}{1.02}[0.28 \times 3 + 0.95 \times 9] = \frac{0.84 + 8.55}{1.02} = \frac{9.39}{1.02} \approx 9.2059$, so $c_1 = 0.72\sqrt{9.2059} \approx 0.72 \times 3.0341 \approx 2.1846$. Consumption has started to rise but is still below 2.37. It will surpass 2.37 only after capital has accumulated further.

> **Solution 17.7**
>
> New $\delta + g_N = 0.10$. $k^\ast = (0.21/0.10)^2 = 2.1^2 = 4.41$, $y^\ast = 2.1$, $c^\ast = 0.79 \times 2.1 = 1.659$. Old values: 9, 3, 2.37. Changes: $k^\ast$ falls by $1 - 4.41/9 = 51\%$; $y^\ast$ falls by $1 - 2.1/3 = 30\%$; $c^\ast$ falls by $1 - 1.659/2.37 = 30\%$ (consumption is a constant fraction $1-s$ of output). Total output now grows at 5% per period in the steady state (instead of 2%), while output per worker is constant at a lower level.
>
> $k_1 = \frac{1}{1.05}[0.21 \times 3 + 0.95 \times 9] = \frac{0.63 + 8.55}{1.05} = \frac{9.18}{1.05} \approx 8.7429$, down from 9.

> **Solution 17.8**
>
> We use three properties of $\varphi(k) = \frac{s k^{\alpha} + (1-\delta)k}{1+g_N}$: (i) $\varphi'(k) > 0$ for $k > 0$; (ii) $\varphi(k^\ast) = k^\ast$; (iii) $\Delta k = \varphi(k) - k$ has the sign of $k^\ast - k$ by (17.2), because $s k^{\alpha} - (\delta+g_N)k = k\,[s k^{\alpha - 1} - (\delta + g_N)]$ and $s k^{\alpha-1}$ is decreasing and equals $\delta + g_N$ at $k^\ast$.
>
> Let $k_0 > k^\ast$. By (iii), $k_1 < k_0$. By (i) and (ii), $k_1 = \varphi(k_0) > \varphi(k^\ast) = k^\ast$. So $k^\ast < k_1 < k_0$. Applying the same reasoning to $k_1$ in place of $k_0$, and so on, gives $k^\ast < k_{t+1} < k_t$ for all $t$ by induction. A decreasing sequence bounded below by $k^\ast$ converges to a limit $L \ge k^\ast$. By continuity of $\varphi$, $L = \varphi(L)$, so $L$ is a positive steady state; $k^\ast$ is the only one (the equation $s k^{\alpha-1} = \delta + g_N$ has exactly one positive solution), so $L = k^\ast$. ∎

> **Solution 17.9**
>
> Let $f(s) = (1-s)s^{\beta} = s^{\beta} - s^{\beta+1}$; the factor $(\delta + g_N)^{-\beta}$ is a positive constant that does not affect the maximiser. Then $f'(s) = \beta s^{\beta - 1} - (\beta+1)s^{\beta} = s^{\beta-1}[\beta - (\beta + 1)s]$. For $0 < s < 1$, $s^{\beta - 1} > 0$, so $f'(s) = 0$ exactly at $s = \beta/(\beta+1)$. Since $\beta = \alpha/(1-\alpha)$, $\beta + 1 = 1/(1-\alpha)$, and $s = \alpha$. For $s < \alpha$ the bracket is positive and $f' > 0$; for $s > \alpha$ it is negative and $f' < 0$. So $f$ increases up to $\alpha$ and decreases afterwards: $s = \alpha$ is the unique maximum.

> **Solution 17.10**
>
> The golden-rule saving rate is $s = \alpha = 2/3$. Here $1/(1-\alpha) = 3$ and $\alpha/(1-\alpha) = 2$. At $s = 2/3$: $s/(\delta+g_N) = 20/3 \approx 6.667$, $k^\ast = (20/3)^3 \approx 296.30$, $y^\ast = (20/3)^2 \approx 44.44$, $c^\ast = (1/3)\times 44.44 \approx 14.81$.
>
> At $s = 0.5$: $s/(\delta+g_N) = 5$, $y^\ast = 25$, $c^\ast = 0.5 \times 25 = 12.5$. At $s = 0.8$: ratio 8, $y^\ast = 64$, $c^\ast = 0.2 \times 64 = 12.8$. Both are below 14.81, as they must be. Note that $s = 0.8$, which is beyond the peak, still gives more consumption than $s = 0.5$, which is below it: the curve is not symmetric when $\alpha \ne 1/2$.

> **Solution 17.11**
>
> (a) The golden rule is $s = \alpha = 0.5$, and $0.6 > 0.5$. Steady state at $s = 0.6$: $\delta + g_N = 0.05$, $s/(\delta + g_N) = 12$, $k^\ast = 144$, $y^\ast = 12$, $c^\ast = 0.4 \times 12 = 4.8$.
>
> (b) At the golden rule $s = 0.5$: ratio 10, $k^\ast = 100$, $y^\ast = 10$, $c^\ast = 0.5 \times 10 = 5.0$, which exceeds 4.8. In period 0 the capital stock is still 144, so $y_0 = 12$ and $c_0 = 0.5 \times 12 = 6.0$. Next period, $k_1 = \frac{1}{1.01}[0.5 \times 12 + 0.96 \times 144] = \frac{6 + 138.24}{1.01} = \frac{144.24}{1.01} \approx 142.81$, $c_1 = 0.5 \sqrt{142.81} \approx 0.5 \times 11.950 \approx 5.975$. Consumption starts at 6.0, falls monotonically, and settles at 5.0. It is above the old 4.8 in every period, so the cut is an improvement for everybody, which is why saving more than the golden rule is wasteful.

> **Solution 17.12**
>
> (a) $F(\lambda K) = A\lambda K = \lambda F(K)$: CRS. The marginal product $dF/dK = A$ is constant, so there is no diminishing marginal return: CRS but not DMR.
>
> (b) Per worker, $y = Ak$ and $\Delta k/k = [sA - (\delta + g_N)]/(1 + g_N) = (0.35\times0.4 - 0.08)/1.02 = (0.14 - 0.08)/1.02 \approx 5.88\%$ per period, for every $k$.
>
> (c) With $s = 0.15$: $(0.06 - 0.08)/1.02 \approx -1.96\%$ per period; capital per worker shrinks steadily.
>
> (d) The growth rate does not depend on $k$ at all, so a country with little capital does not grow faster than one with a lot. Convergence in the Solow model comes from diminishing returns; with $\alpha = 1$ that mechanism is gone.

> **Solution 17.13**
>
> With the same $\delta + g_N$, $y^\ast \propto s^{\alpha/(1-\alpha)}$, so $y_A^\ast/y_B^\ast = (0.30/0.12)^{\alpha/(1-\alpha)} = 2.5^{\alpha/(1-\alpha)}$. For $\alpha = 1/3$ the exponent is $1/2$, giving $\sqrt{2.5} \approx 1.581$. For $\alpha = 2/3$ the exponent is 2, giving $2.5^2 = 6.25$. The same difference in saving rates produces either a 58% or a 525% income gap, depending on a parameter that the exam leaves unspecified. A model with a small $\alpha$ makes output per worker insensitive to saving; a large $\alpha$ makes it very sensitive.

> **Solution 17.14**
>
> $y^\ast = \sqrt{4} = 2$. Equation (17.4): $Y_{35} = N_0 (1.02)^{35} y^\ast = 50 \times 1.02^{35} \times 2 = 100 \times 1.99989 \approx 199.99$ (million units of output). The continuous formula gives $100 \times e^{0.7} = 100 \times 2.01375 \approx 201.38$, about 0.7% higher. Total output grows at $g_N = 2\%$ per period; output per worker, $y^\ast = 2$, does not grow, so its growth rate is 0.

> **Solution 17.15**
>
> Consumption per worker is $c_t = 0.79\sqrt{k_t}$. At the moment of the change $k_0 = 9$, so $c_0 = 0.79 \times 3 = 2.37$: no jump, because $k_0$ is a stock. From Solution 17.7, $k_1 \approx 8.7429$, so $c_1 = 0.79 \sqrt{8.7429} \approx 0.79 \times 2.9568 \approx 2.3359$. The new steady state is $c^\ast = 1.659$. Consumption falls from 2.37 towards 1.659. The decline is slowing down: the first step is $-0.034$, and the gap between investment and required investment narrows every period, so the steps shrink. This is the pattern the exam asks the diagram to show.

> **Solution 17.16**
>
> (a) $\varphi'(k) = \frac{\alpha s k^{\alpha-1} + 1 - \delta}{1+g_N}$. At $k^\ast$, $s (k^\ast)^{\alpha-1} = \delta + g_N$ (the steady-state condition), so $\varphi'(k^\ast) = \frac{\alpha(\delta+g_N) + 1 - \delta}{1+g_N}$.
>
> (b) $\varphi'(k^\ast) = \frac{(1/3)(0.08) + 0.94}{1.02} = \frac{0.02667 + 0.94}{1.02} = \frac{0.96667}{1.02} \approx 0.9477$. Near the steady state the gap shrinks by the factor 0.9477 per period. It halves when $0.9477^n = 1/2$, that is $n = \ln(0.5)/\ln(0.9477) \approx 12.9$ periods.
>
> (c) No. The saving rate affects where the steady state is, but near it the speed depends only on $\alpha$, $\delta$ and $g_N$, because the steady-state condition replaces $s k^{\alpha-1}$ by $\delta + g_N$.

## 17.11 Summary

The Solow model with population growth follows one variable, capital per worker $k = K/N$. With $Y = K^{\alpha}N^{1-\alpha}$, output per worker is $y = k^{\alpha}$. The law of motion $k_{t+1} = [s k_t^{\alpha} + (1-\delta)k_t]/(1+g_N)$ says that capital per worker changes by investment minus required investment, $s k^{\alpha} - (\delta + g_N)k$, divided by $1 + g_N$. Setting the change to zero gives the unique positive steady state $k^\ast = (s/(\delta + g_N))^{1/(1-\alpha)}$. Because the production function has diminishing returns to capital, the economy converges monotonically to $k^\ast$ from any starting point, and countries with the same parameters converge towards each other, the poorer one growing faster.

Three results from the exam are worth memorising:

- A higher saving rate raises steady-state capital and output per worker; a higher population growth rate lowers them, because the required-investment line becomes steeper. Total output grows at $g_N$ in the steady state.
- Steady-state consumption per worker is maximised at the golden rule $s = \alpha$. Above it, cutting saving to any rate between $\alpha$ and the current one raises consumption in every period; below it, raising saving towards $\alpha$ costs consumption first and pays back later.
- Without diminishing returns ($Y = AK$) there is no positive steady state (except in the knife-edge case $sA = \delta + g_N$), no convergence, and growth rates do not depend on the level of capital.

The model's limit is that, without technological change, output per worker stops growing at the steady state, so it explains catching up better than it explains permanent growth.

## Sources

- MIT OpenCourseWare, 14.02 Principles of Macroeconomics, Spring 2014: [https://ocw.mit.edu/courses/14-02-principles-of-macroeconomics-spring-2014/](https://ocw.mit.edu/courses/14-02-principles-of-macroeconomics-spring-2014/). Retained materials used: Exam 3 (labelled F13), Question 1 items 6, 7 and 8 (convergence, golden rule, one-factor production function) and Question 3, "The Solow Model with Population Growth", with the solution notes. Exercises 3, 5, 7, 9, 12 and 15 are adapted from these items; the numbers in all examples and exercises are the author's own.
- The lecture notes on growth are not among the retained materials. Statements marked "Beyond the course" (speed of convergence, the marginal-product form of the golden rule, the sensitivity to $\alpha$, the conditional-convergence label and the remarks on AK models) are the author's derivations, not claims about what the course lectures said.
