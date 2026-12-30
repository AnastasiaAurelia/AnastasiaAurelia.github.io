## 10.1 Two models with opposite blind spots

Chapter 8 ended with an IS-LM model that can say what a tax cut or a rise in the money supply does to output and the interest rate. It has one conspicuous gap: it treats the price level $P$ as a constant. Chapter 9 built the opposite model. Wage setting and price setting pin down a natural rate of unemployment $u_n$ and a natural level of output, and say nothing about demand at all. A policymaker needs both halves. Suppose the government raises spending. IS-LM says output rises. The labor-market model says that output cannot stay above its natural level without pulling wages and prices up. Which one wins, for how long, and what is left behind when the dust settles?

The lecture slides on the medium run describe the chain of events in words. Firms respond to higher demand by producing more. Higher production means higher employment and so lower unemployment. Lower unemployment raises wages. Higher wages raise production costs, so firms raise prices. Higher prices lead workers to ask for higher wages, which raises prices again, and so on. Up to this point the course assumed $P = 1$ throughout. This chapter replaces that assumption with the loop above, written as two equations:

- **Aggregate supply (AS)**, built from the wage-setting and price-setting relations of Chapter 9: for a given *expected* price level $P^e$, it says which price level firms charge when output is $Y$.
- **Aggregate demand (AD)**, built from the IS and LM relations of Chapter 8: for a given actual price level $P$, it says which output level households, firms, the government and the money market together are willing to buy.

Where the two curves cross is an equilibrium of the *short run*, in which $P^e$ is stuck. It is not yet a *medium-run* equilibrium, because wage setters will notice that $P$ differs from $P^e$ and revise their expectations. Tracing that revision until nobody has a reason to revise again is the main business of the chapter. The answer is sharper than one might guess: **in the medium run, output returns to its natural level whatever the demand shock was** (provided a medium-run equilibrium exists; Section 10.10 shows a case in which it does not), and only the price level, the interest rate and the composition of output keep a memory of it.

The chapter's route:

- Section 10.2 derives AS and Section 10.3 derives AD.
- Section 10.4 defines short-run and medium-run equilibrium and proves the key properties. Section 10.5 follows the adjustment and gives an interactive laboratory.
- Sections 10.6 and 10.7 classify the shifts of AD and AS. Sections 10.8 and 10.9 apply the machinery to the paradox of saving and to "animal spirits".
- Section 10.7 also covers labor-market reform and monetary policy ("Fire at Will"). Section 10.10 studies the case in which the machinery fails, the liquidity trap. Section 10.11 treats a non-monetary variant of AD, and Section 10.12 lists the model's limits.

> **A fresh baseline economy for this chapter.** Chapter 8 used a baseline with $Y = 1600$ and Chapter 9 used a labor force of 150 million. To join the two models they must describe the *same* economy, so this chapter fixes one set of numbers (output in billions, $i$ in percentage points):
>
> - IS side: $c_0 = 200$, $c_1 = 0.6$, $T = 250$, $\bar I = 100$, $G = 400$, $d_1 = 0.15$, $d_2 = 25$.
> - LM side: $f_1 = 0.5$, $f_2 = 50$, $M = 800$.
> - Labor market: labor force $L = 2000$, markup $m = 0.25$, wage-setting form $F(u, z) = z/u$ with $z = 0.04$.
>
> These are the notation and functional forms of Chapters 8 and 9, with new numerical values. At $P = P^e = 1$ the economy turns out to sit at $Y = 1900$, $i = 3$ and $u = 5$ percent. Sections 10.2 to 10.4 show why.

## 10.2 Aggregate supply

### The real problem

A demand curve tells us what buyers want. To know what happens to prices when demand rises, we also need to know how firms respond. The response depends on the labor market: more output requires more workers, which tightens the labor market, which raises wages, which raises costs and prices. We need one equation that compresses that loop.

### Derivation

Start from the two relations of Chapter 9.

**Wage setting.** The nominal wage is set with the expected price level in mind, and depends on the unemployment rate $u$ and on a catch-all variable $z$ (unemployment benefits, bargaining power, hiring and firing costs):

$$
W = P^e\,F(u, z), \qquad F_u < 0,\ F_z > 0 .
$$

Here $F_u$ and $F_z$ are the partial derivatives of $F$. Higher unemployment lowers the wage that workers can demand; higher $z$ raises it.

**Price setting.** With one input (labor), constant returns, and one unit of output per worker ($Y = N$), the marginal cost of a unit of output is the wage $W$. Firms add a markup $m \ge 0$:

$$
P = (1 + m)\,W .
$$

**Step 1: eliminate the wage.** Substitute the first relation into the second:

$$
P = P^e\,(1 + m)\,F(u, z).
$$

This is already a relation between $P$, $P^e$ and $u$. In the 2012 exam solution that derives aggregate supply, it is exactly the result of "starting from the wage-setting relation and the price-setting relation".

**Step 2: replace unemployment by output.** The unemployment rate is $u = U/L$. Unemployed people are the labor force $L$ minus the employed $N$, so $u = (L - N)/L = 1 - N/L$. Since $Y = N$,

$$
u = 1 - \frac{Y}{L}.
$$

Sanity check: if $Y = 1900$ and $L = 2000$, then $u = 1 - 0.95 = 0.05$, five percent.

**Step 3: substitute.** The result is the **aggregate supply relation**:

$$
P = P^e\,(1 + m)\,F\!\left(1 - \frac{Y}{L},\, z\right).
$$

The slides label this "Aggregate supply (for given $P^e$)". The words "for given $P^e$" are essential. Aggregate supply is not one curve; there is one curve for each value of the expected price level.

### What the curve looks like

- **It slopes upward.** A larger $Y$ means a smaller $u = 1 - Y/L$. Because $F_u < 0$, a smaller $u$ makes $F$ larger, hence $P$ larger. In symbols, $\partial P/\partial Y = -P^e (1+m) F_u / L > 0$.
- **It passes through $(Y_n, P^e)$.** Define the **natural level of output** $Y_n$ as the output at which the unemployment rate equals the natural rate $u_n$ of Chapter 9, that is
$$
Y_n = (1 - u_n)\,L, \qquad F(u_n, z) = \frac{1}{1 + m} .
$$
At $Y = Y_n$ we get $(1+m) F(u_n, z) = 1$, so $P = P^e$. At that output, prices come out exactly as expected, and nobody has a reason to revise expectations.
- **It lies above $P^e$ to the right of $Y_n$ and below $P^e$ to the left.** If $Y > Y_n$, unemployment is below $u_n$, $F$ is larger, and $P > P^e$. If $Y < Y_n$, then $P < P^e$.
- **A higher $P^e$ lifts the whole curve in proportion.** With $F$ fixed, doubling $P^e$ doubles $P$ at every $Y$. This is why an increase in $P^e$ appears as a shift of AS to the left (equivalently, up).

### A form we can compute with

With the form $F(u, z) = z/u$ of Chapter 9, the natural rate is $u_n = (1 + m) z$, and the AS relation becomes

$$
P = P^e\,\frac{(1+m)z}{1 - Y/L} = P^e\,\frac{u_n}{1 - Y/L} = P^e\,\frac{u_n L}{L - Y}.
$$

Equivalently, solving for $Y$,

$$
Y = L\Big(1 - u_n\,\frac{P^e}{P}\Big).
$$

> **Worked example 10.1: the AS curve of the baseline economy**
>
> With $m = 0.25$ and $z = 0.04$, the natural rate is $u_n = 1.25 \times 0.04 = 0.05$. The natural level of output is $Y_n = (1 - 0.05) \times 2000 = 1900$, and $u_n L = 0.05 \times 2000 = 100$. So $P = 100\,P^e/(2000 - Y)$.
>
> For $P^e = 1$: at $Y = 1800$, $P = 100/200 = 0.5$. At $Y = 1900$, $P = 100/100 = 1$. At $Y = 1950$, $P = 100/50 = 2$. At $Y = 1990$, $P = 100/10 = 10$.
>
> The slope $dP/dY = 100\,P^e/(2000 - Y)^2$ is $0.0025$ at $Y = 1800$ and $0.01$ at $Y = 1900$: the curve gets steeper as output approaches the labor force.
>
> For $P^e = 1.2$ the curve is $P = 120/(2000 - Y)$, which gives $P = 1.2$ at $Y = 1900$. The two curves cross the vertical line $Y = Y_n = 1900$ at the heights $1$ and $1.2$, which are the expected price levels.

The figure below shows the two ingredients and the result. The left panel is the wage-setting and price-setting diagram of Chapter 9, in which the crossing point fixes $u_n$. The right panel is the AS curve for two values of $P^e$. Notice that both curves cross the vertical line at $Y_n$ at the height $P^e$, and that the curve is steep and nearly vertical to the right of $Y_n$ and flatter to the left.

<!-- visual:f10-1 -->

### Two features that students tend to miss

**The real wage does not move along the AS curve.** Price setting holds at every instant, $P = (1+m)W$, so $W/P = 1/(1+m)$ whatever the output level. Along AS, firms pass higher wages into prices one-for-one. Along AS the real wage is $1/1.25 = 0.8$ in the baseline economy.

**$P^e$ is the one variable that makes the short run different from the medium run.** In the **short run**, $P^e$ is fixed (wage setters fix nominal wages from the price level they expect). In the **medium run**, $P^e$ has been revised until it equals $P$. The lecture slides label AS "for given $P^e$", and Problem Set 3 makes the dividing line explicit: the short run is "when expected price level is fixed", the medium run "when expected price level is equal to the equilibrium price level".

### How bad is the assumption that prices do not move?

The slide that opens the topic reports evidence that the assumption of fixed prices is "not too bad in the short run: 4 to 6 quarters". The chart behind that statement belongs to the publisher and is not reproduced here, so we only report the claim. It is a statement about how long individual prices stay put. It supports the order of magnitude for the "short run" in the model, a year or so, and nothing more. The model does not say how fast $P^e$ moves; Section 10.5 adds a simple adjustment rule.

## 10.3 Aggregate demand

### The real problem

Chapter 8 produced output and the interest rate, assuming that the nominal money supply $M$ and the price level $P$ together give the *real* money supply $M/P$ (Chapter 8 wrote $M$ and left $P = 1$ implicit). If prices can move, the question becomes: for each possible price level $P$, what level of output do the IS and LM relations deliver? The answer is the **aggregate demand curve**.

### Derivation

The IS relation, which comes from the goods market, is

$$
(1 - c_1 - d_1)\,Y = A - d_2\, i, \qquad A = c_0 - c_1 T + \bar I + G .
$$

$A$ is **autonomous spending**: the part of demand that does not depend on output or on the interest rate. The LM relation, which comes from the money market, equates real money supply with real money demand:

$$
\frac{M}{P} = f_1 Y - f_2\, i .
$$

(The lecture slide writes the same relation in general form as $M/P = Y\,L(i)$, with $L(i)$ decreasing in $i$: people hold more money when output is high and less when the interest rate is high. The linear form of Chapter 8 keeps those two properties and is easier to compute with.)

Solve LM for the interest rate, $i = (f_1 Y - M/P)/f_2$, and substitute into IS:

$$
(1 - c_1 - d_1)\,Y = A - \frac{d_2}{f_2}\Big(f_1 Y - \frac{M}{P}\Big) .
$$

Move the $Y$ terms to the left, with $D = (1 - c_1 - d_1) + d_2 f_1 / f_2$ as in Chapter 8:

$$
D\,Y = A + \frac{d_2}{f_2}\,\frac{M}{P}
\qquad\Longrightarrow\qquad
Y = \frac{A + (d_2/f_2)\,M/P}{D} .
$$

This is the **AD relation**: for every price level it gives the output at which IS and LM hold simultaneously. Write it as

$$
Y = a + \frac{b}{P}, \qquad a = \frac{A}{D}, \quad b = \frac{d_2}{f_2}\,\frac{M}{D} .
$$

With baseline numbers: $A = 200 - 0.6 \times 250 + 100 + 400 = 550$, $D = 0.25 + 25 \times 0.5/50 = 0.5$, so $a = 1100$ and $b = 0.5 \times 800 / 0.5 = 800$. Therefore

$$
Y = 1100 + \frac{800}{P}.
$$

Check at $P = 1$: $Y = 1900$, then $i = (0.5 \times 1900 - 800)/50 = 3$. From IS: $0.25 \times 1900 = 475 = 550 - 25 \times 3$. ✓

### Why the curve slopes downward

Follow the chain of Chapter 8. A higher price level $P$ lowers the real money supply $M/P$. The LM curve shifts up (to the left). At the old output, the money market now has an excess demand for money, so the interest rate rises. A higher interest rate reduces investment, and so reduces output through the multiplier. The IS curve has not moved, so equilibrium moves up-left along the IS curve. The result is lower output at a higher price. Mathematically, $dY/dP = -b/P^2 < 0$.

> **Worked example 10.2: three points of the AD curve**
>
> Money demand is $0.5Y - 50 i$ and $M = 800$. At $P = 0.9$: $M/P = 888.89$, so $Y = 1100 + 888.89 = 1988.89$ and $i = (994.44 - 888.89)/50 = 2.11$. At $P = 1$: $M/P = 800$, $Y = 1900$, $i = 3$. At $P = 1.25$: $M/P = 640$, $Y = 1100 + 640 = 1740$, and $i = (870 - 640)/50 = 4.6$.
>
> As prices rise from 0.9 to 1.25, output falls from 1988.89 to 1740 and the interest rate rises from 2.11 to 4.6. The slope of AD in the $(Y, P)$ plane is $dP/dY = -P^2/b$, which at $P = 1$ is $-1/800$: a rise of 100 in output is associated with a fall of about $0.125$ in the price level.

The next figure builds the AD curve from IS-LM diagrams. The left panel shows IS (fixed) and three LM curves, one for each value of $P$; the right panel plots the three equilibrium outputs against the corresponding price level. Notice that the IS curve never moves, and that LM moves up when the price level rises.

<!-- visual:f10-2 -->

### What AD is, and what it is not

AD is **not** a demand curve for a single good. It does not slope down because consumers substitute cheaper goods for dearer ones. It slopes down because a higher price level lowers the real money supply, raises the interest rate, and reduces investment and hence output. The analogy with a market demand curve (more at a lower price) helps for the picture, but the logic behind the slope is entirely different. The analogy breaks exactly where it matters: the horizontal axis measures the output of the whole economy, not of one good, and the vertical axis measures the price level, a *nominal* aggregate, not a relative price.

### Edge cases

- **If $d_2 = 0$** (investment does not respond to the interest rate), then $b = 0$ and AD is a vertical line $Y = A/D$: changing the price level has no effect on demand because the interest rate does not matter.
- **If the interest rate hits its floor of zero**, further increases in real money $M/P$ (from a lower $P$ or a higher $M$) no longer lower $i$, and the lower part of the curve (low $P$, high output) becomes vertical too (Section 10.10).
- **A very low $P$** would give a very high $Y$ in the formula. This is outside the range in which the labor-market model applies, because $Y$ cannot exceed the labor force $L$ (the AS curve has $P \to \infty$ as $Y \to L$). We only use the curve for $Y < L$.

## 10.4 Short-run and medium-run equilibrium

### Definitions

> **Definition: the two equilibria**
>
> - A **short-run equilibrium** is a pair $(Y, P)$ at which the AD relation holds and the AS relation holds *for the given* expected price level $P^e$.
> - A **medium-run equilibrium** is a short-run equilibrium in which, in addition, $P = P^e$: expectations are fulfilled.

The slides' "Model 3" collects exactly these two ingredients. In the form of the previous sections the medium-run equilibrium is the solution of

$$
Y = a + \frac{b}{P} \quad\text{(AD)}, \qquad P = P^e\,\frac{u_n L}{L - Y} \quad\text{(AS)}, \qquad P = P^e \quad\text{(expectations fulfilled)}.
$$

### The short-run equilibrium, explicitly

Equate AD and AS in the form $Y = L(1 - u_n P^e/P)$:

$$
a + \frac{b}{P} = L - \frac{u_n L\, P^e}{P} .
$$

Multiply by $P$ and collect the terms in $P$:

$$
(L - a)\,P = b + u_n L\,P^e
\qquad\Longrightarrow\qquad
P = \frac{b + k\,P^e}{L - a}, \qquad k = u_n L .
$$

Because AD in this form is linear in $1/P$ and AS is linear in $P^e/P$, the short-run price is a simple linear function of $P^e$. Then $Y = a + b/P$.

> **Worked example 10.3: the baseline short-run equilibrium**
>
> Here $a = 1100$, $b = 800$, $k = u_n L = 100$, $L = 2000$. With $P^e = 1$: $P = (800 + 100)/(2000 - 1100) = 900/900 = 1$, and $Y = 1100 + 800 = 1900 = Y_n$. The baseline economy sits at its natural level, which is what we meant by describing a medium-run equilibrium: $P = P^e = 1$, $u = 5$ percent, $i = 3$.

### The medium-run equilibrium: output returns to $Y_n$

> **Theorem 10.1 (the medium-run equilibrium)**
>
> Let AD be $Y = a + b/P$ with $b > 0$, and let AS be $P = P^e u_n L/(L - Y)$ with $0 < u_n < 1$. (i) For every $P^e > 0$ with $L > a$ there is exactly one short-run equilibrium, with price $P = (b + kP^e)/(L - a)$, where $k = u_n L$. (ii) If $Y_n = (1 - u_n)L > a$, there is exactly one medium-run equilibrium. It has $Y = Y_n$, for **every** $b > 0$ and every $a < Y_n$, and $P^\ast = P^e = b/(Y_n - a)$. If $a \ge Y_n$ there is no medium-run equilibrium.

**Proof.** (i) AS is a strictly increasing function of $Y$ for $Y < L$ and AD is strictly decreasing in $P$; equivalently, writing both as $P$ as a function of $Y$, AS is increasing and AD ($P = b/(Y - a)$ for $Y > a$) is decreasing, so they cross at most once. The algebra above shows that they do cross: the equation $(L-a)P = b + kP^e$ has the unique positive solution $P = (b + kP^e)/(L-a)$ when $L > a$, and then $Y = a + b/P$ lies in $(a, L)$ because $b/P > 0$ and $Y = L(1 - u_nP^e/P) < L$.

(ii) The AS relation says that $P = P^e$ holds if and only if $u_n L/(L - Y) = 1$, that is $L - Y = u_n L$, that is $Y = (1 - u_n)L = Y_n$. So any medium-run equilibrium has $Y = Y_n$, regardless of AD. Substituting $Y = Y_n$ into AD gives $Y_n = a + b/P$, so $P = b/(Y_n - a)$, which is positive exactly when $Y_n > a$. If $a \ge Y_n$, the equation $b/P = Y_n - a \le 0$ has no positive solution, so no medium-run equilibrium exists. ∎

> **Key idea: the medium run belongs to the supply side**
>
> The natural level of output depends only on $m$, $z$, $L$ (and the form of $F$). Demand-side variables ($M$, $G$, $T$, $c_0$, $\bar I$) appear in the medium run only in the price level, the interest rate and the composition of output, never in its level. AS and AD together determine the medium-run equilibrium, but it is AS (through the condition $P = P^e$) that fixes where the economy ends up in terms of output.

What does the condition $Y_n > a$ mean? The number $a = A/D$ is the limit of AD output as $P \to \infty$: real money $M/P$ shrinks to nothing, LM becomes $i = f_1 Y/f_2$, and only autonomous spending $A$ is left to support demand against that high interest rate. If $a \ge Y_n$, then *even with arbitrarily high prices* demand stays above the natural level, so no price level can bring the economy back to $Y_n$: the model has no medium-run equilibrium, only an unending wage-price spiral. In the baseline, $a = 1100$ is far below $Y_n = 1900$.

An implication worth noting: the price level $P^\ast = b/(Y_n - a)$ is proportional to $M$ (since $b \propto M$). We use this in Section 10.6.

## 10.5 How the short run turns into the medium run

### The real problem

Theorem 10.1 says where the economy ends up, not how it gets there. The course tells the story in words: if output is below $Y_n$, prices come out below what wage setters expected, so they revise $P^e$ downward, and AS shifts. The adjustment goes on "as long as output $Y$ is below $Y_n$", and stops only when AS meets AD at $Y_n$. To get numbers we need a rule for revising $P^e$.

### An adjustment rule (beyond the course)

The course says only that expectations "adjust gradually". To compute, the simplest assumption is that next period's expected price level equals this period's actual price level:

$$
P^e_{t+1} = P_t .
$$

This is an author-made simplification, used here to illustrate the process. Other rules can be used, but note precisely what carries over. If expectations stop being revised, then $P = P^e$, and Theorem 10.1 says this happens only at $Y = Y_n$, $P = P^\ast$. So *any rule under which the economy settles down* settles at the same destination. Whether it settles down, and how fast, depends on the rule: Exercise 16 shows that a partial-adjustment rule still converges, only more slowly.

Combine the rule with the short-run formula of Section 10.4:

$$
P_t = \frac{b + k\,P^e_t}{L - a}, \qquad P^e_{t+1} = P_t .
$$

> **Theorem 10.2 (convergence to the medium run)**
>
> Assume $Y_n > a$ and $P^e_{t+1} = P_t$. Let $P^\ast = b/(Y_n - a)$ and $r = k/(L - a)$. Then $0 < r < 1$ and $P_t - P^\ast = r^{t+1}\,(P^e_0 - P^\ast)$ for all $t \ge 0$, so $P_t \to P^\ast$ and $Y_t \to Y_n$. Moreover $Y_t - Y_n = -\,b\,(P_t - P^\ast)/(P_t P^\ast)$.

**Proof.** Since $k = u_n L = L - Y_n$, the condition $Y_n > a$ is equivalent to $L - a > L - Y_n = k$, which gives $r = k/(L-a) < 1$; and $r > 0$ because $k > 0$. The price $P^\ast$ is a fixed point of the map $x \mapsto (b + kx)/(L-a)$: indeed $(L-a)P^\ast = b + kP^\ast$ is equivalent to $(L - a - k)P^\ast = b$, and $L - a - k = Y_n - a$. Subtract the fixed-point equation from the recursion:

$$
P_t - P^\ast = \frac{k}{L-a}\big(P^e_t - P^\ast\big) = r\,(P_{t-1} - P^\ast) \quad (t \ge 1), \qquad P_0 - P^\ast = r\,(P^e_0 - P^\ast).
$$

Iterating gives the formula. For output, $Y_t = a + b/P_t$ and $Y_n = a + b/P^\ast$, so $Y_t - Y_n = b(1/P_t - 1/P^\ast) = -b(P_t - P^\ast)/(P_tP^\ast)$. ∎

Reading the theorem: the gap between the price level and its medium-run value shrinks by the same factor $r$ each period. In the baseline, $r = 100/(2000 - 1100) = 0.111$; the gap shrinks by about 89 percent per period. The sign of the output gap is the *opposite* of the sign of the price gap: a price level above $P^\ast$ means output below $Y_n$, and the other way round.

> **Worked example 10.4: how long does adjustment take?**
>
> Consider a shock that lowers autonomous spending by 30 (a drop in $c_0$ from 200 to 170; Section 10.8 studies it). Now $A = 520$, $a = 1040$, $b = 800$ and $k = 100$. The ratio is $r = 100/(2000 - 1040) = 100/960 = 0.1042$ and $P^\ast = 800/(1900 - 1040) = 800/860 = 0.9302$.
>
> Start with $P^e_0 = 1$.
>
> | Period $t$ | $P^e_t$ | $P_t$ | $Y_t$ | $i_t$ |
> |---|---|---|---|---|
> | 0 | 1.0000 | 0.9375 | 1893.33 | 1.867 |
> | 1 | 0.9375 | 0.9310 | 1899.30 | 1.807 |
> | 2 | 0.9310 | 0.9303 | 1899.93 | 1.801 |
> | 3 | 0.9303 | 0.9302 | 1899.99 | 1.800 |
>
> Period 0: $P_0 = (800 + 100)/960 = 0.9375$, $Y_0 = 1040 + 800/0.9375 = 1893.33$. Period 1: $P_1 = (800 + 93.75)/960 = 0.9310$, $Y_1 = 1040 + 800/0.9310 = 1899.30$. The output gap after the shock, $Y_0 - Y_n = -6.67$, shrinks to $-0.70$, $-0.073$ and $-0.0076$ in periods 1 to 3: it is cut by a factor of almost ten ($1/r \approx 9.6$) in each period. By Theorem 10.2 the price gap in period $t$ is $r^t$ times the period-0 price gap, and by the output formula the output gap ratio is $(Y_t - Y_n)/(Y_0 - Y_n) = r^t\,P_0/P_t$, slightly above $r^t$ because $P_t < P_0$. To reduce the output gap to 1 percent of its period-0 size you therefore need $r^t\,P_0/P_t \le 0.01$: at $t = 2$ the ratio is $0.0109$ (not enough), at $t = 3$ it is $0.0011$. So three revisions of $P^e$ are needed.

Two honest limitations. First, the speed ($r$) comes from the functional form $F = z/u$ and from the rule $P^e_{t+1} = P_t$; real expectations adjust more slowly (the slides mention a short run of 4 to 6 quarters), so read the table as showing the *direction and endpoint* of the adjustment, not a forecast of its timing. Second, we have assumed that $L$, $m$, $z$ and the AD parameters do not change during the adjustment.

### An interactive laboratory

The laboratory below lets you hit the economy with any of the shocks of this chapter, see the short-run equilibrium, and then step through the adjustment of $P^e$ until the medium run. Before you touch it, predict three things for a cut in $c_0$: in which direction the AD curve moves; whether the AS curve moves in the short run; and which of $Y$, $P$ and $i$ will be at the same level as before in the medium run.

<!-- visual:i10-1 -->

## 10.6 What shifts aggregate demand

### The real problem

The policy questions of the course are all of the form: if the government or the central bank (or a wave of confidence) changes something, what happens to output and prices? The first step is to decide whether the change moves AD, AS, or both. For AD the answer follows from the formula of Section 10.3,

$$
Y = \frac{A + (d_2/f_2)\,M/P}{D}, \qquad A = c_0 - c_1 T + \bar I + G .
$$

### The shifts

At a given price level, the horizontal shift of AD is the change in the right-hand side:

| Change | Shift of AD at a fixed $P$ | Baseline number |
|---|---|---|
| Higher government spending $\Delta G$ | $+\,\Delta G/D$ | $+2\,\Delta G$ |
| Higher autonomous consumption $\Delta c_0$ | $+\,\Delta c_0/D$ | $+2\,\Delta c_0$ |
| Higher autonomous investment $\Delta \bar I$ | $+\,\Delta \bar I/D$ | $+2\,\Delta \bar I$ |
| Higher taxes $\Delta T$ | $-\,c_1\Delta T/D$ | $-1.2\,\Delta T$ |
| Higher money supply $\Delta M$ | $+\,(d_2/f_2)\,\Delta M/(D P)$ | $+\,\Delta M/P$ |

Why each is a shift and not a movement along the curve: each variable on the list is *exogenous* in the IS-LM model, and none of them is the price level. Spending, confidence and taxes move the IS curve; money moves the LM curve. In each case, at every price level the IS-LM equilibrium output changes. This is what the problem set means by "the AD curve shifts to the right" when government spending or autonomous consumption increases, or when the money supply increases. For $c_0$ the problem set adds that it is the part of consumption in $C = c_0 + c_1(Y - T)$ that does not depend on disposable income, and its argument is "similar" to the government spending case.

### The shift is not the final change in output

The horizontal shift of AD is output at a *fixed* price level. But a rightward shift of AD, with AS upward-sloping, raises the price level. The higher price lowers real money $M/P$, which moves LM back to the left. The problem set solution states this twice: after an increase in the money supply, the LM curve moves right by the initial effect and then partly back; after an increase in government spending the rise in the price level reduces real money and "partially mitigates" the initial rightward shift. So three quantities must be kept apart:

1. the shift of AD at constant $P$ (the table above);
2. the short-run change in output, which is smaller because $P$ rises along an upward-sloping AS;
3. the medium-run change in output, which is zero (Theorem 10.1).

> **Worked example 10.5: fiscal expansion in three stages**
>
> The government raises spending by $\Delta G = 20$. Then $A = 570$ and $a = 570/0.5 = 1140$; $b = 800$ is unchanged. Start at $Y = 1900$, $P = P^e = 1$, $i = 3$, $I = 100 + 0.15 \times 1900 - 25 \times 3 = 310$.
>
> **Stage a: price and expected price both fixed** ($P = P^e = 1$, as in a 2014 exam that asks first for this case). With $P = 1$ the LM curve does not move. AD gives $Y = 1140 + 800 = 1940$. Then $i = (0.5 \times 1940 - 800)/50 = 3.4$ and $I_1 = 100 + 291 - 85 = 306$. Output and interest rate both rise; investment changes by $0.15 \times 40 - 25 \times 0.4 = 6 - 10 = -4$. In general this sign is ambiguous, since investment rises with output and falls with the interest rate; here the second effect wins.
>
> **Stage b: price flexible, expected price still 1.** AS does not move. $P = (800 + 100)/(2000 - 1140) = 900/860 = 1.0465$ and $Y = 1140 + 800/1.0465 = 1904.44$. Real money $M/P = 764.44$ has fallen below 800, so money demand fell too (in equilibrium they are equal). LM has shifted in, and $i = (952.22 - 764.44)/50 = 3.756$. Compared with stage a, output is lower and the interest rate higher, so $I_2 = 100 + 285.67 - 93.89 = 291.78 < I_1 = 306$.
>
> **Stage c: medium run.** $P^\ast = 800/(1900 - 1140) = 1.0526$, $Y = 1900$, $M/P = 760$ and $i = (950 - 760)/50 = 3.8$. Investment is $I = 100 + 285 - 95 = 290$.
>
> Summary: output goes $1900 \to 1940 \to 1904.4 \to 1900$; the price level $1 \to 1 \to 1.0465 \to 1.0526$; investment $310 \to 306 \to 291.8 \to 290$. In the end government spending has displaced investment one for one: $\Delta G = +20$ and $\Delta I = -20$.

The last sentence of the example is a general result, which the exam solution states in words ("government spending has displaced investment, with actual change in total output").

> **Proposition 10.3 (full crowding out in the medium run)**
>
> Suppose government spending rises by $\Delta G > 0$ with $T$, $c_0$, $\bar I$ and $M$ unchanged, and that a medium-run equilibrium exists before and after the change ($Y_n > a$ in both cases). In the medium run $\Delta Y = 0$, $\Delta C = 0$ and $\Delta I = -\Delta G$. The interest rate rises.

**Proof.** By Theorem 10.1, $Y = Y_n$ before and after, so $\Delta Y = 0$. Consumption $C = c_0 + c_1(Y - T)$ depends only on $Y$ and the unchanged $c_0$ and $T$, so $\Delta C = 0$. The goods-market identity $Y = C + I + G$ gives $0 = 0 + \Delta I + \Delta G$. Since $I = \bar I + d_1 Y - d_2 i$ and $Y$ is unchanged, $\Delta I = -d_2 \Delta i$, so $\Delta i = \Delta G/d_2 > 0$. ∎

In the example, $\Delta i = 20/25 = 0.8$ (from 3 to 3.8). ✓

The same argument works for the other components of autonomous spending: since medium-run output does not change, any medium-run change in $C + G$ must be matched by an equal and opposite change in $I$. For example, a tax cut $\Delta T = -50$ raises medium-run consumption by $c_1 \cdot 50 = 30$ and lowers investment by 30, which is Exercise 5.

### Money in the medium run

> **Worked example 10.6: a 10 percent rise in the money supply**
>
> $M$ rises from 800 to 880. The AD curve becomes $Y = 1100 + 880/P$, which at $P = 1$ is $1980$: a rightward shift of 80 at fixed prices (the table: $\Delta M/P = 80$).
>
> Short run ($P^e = 1$): $P = (880 + 100)/900 = 1.0889$ and $Y = 1100 + 880/1.0889 = 1908.16$. Real money is $880/1.0889 = 808.16$; the interest rate is $(954.08 - 808.16)/50 = 2.918$.
>
> Medium run: $P^\ast = 880/(1900 - 1100) = 1.1$, $Y = 1900$, real money is $880/1.1 = 800$ and $i = 3$.
>
> Output rises by 8.2 for a while (not by 80), and in the end prices are exactly 10 percent higher and every real variable is back where it started.

> **Proposition 10.4 (money is neutral in the medium run)**
>
> Assume $Y_n > a$ (a condition that does not involve $M$). If $M$ is multiplied by a factor $\lambda > 0$, the medium-run price level is multiplied by $\lambda$, while $Y$, $M/P$, $i$, $C$ and $I$ are unchanged.

**Proof.** The medium-run price is $P^\ast = b/(Y_n - a)$ and $b = (d_2/f_2) M/D$ is proportional to $M$, so $P^\ast$ is multiplied by $\lambda$. Then $M/P^\ast = M (Y_n - a)/b = (Y_n - a)\,D f_2/d_2$ does not depend on $M$. With real money and $Y = Y_n$ unchanged, LM gives the same $i = (f_1 Y_n - M/P^\ast)/f_2$, and $C$ and $I$ follow. In the example, $(Y_n - a) D f_2/d_2 = 800 \times 0.5 \times 50/25 = 800$. ✓ ∎

Neutrality is a statement about the medium run. In the short run, money has real effects (Worked example 10.6), which is why central banks matter at business-cycle horizons.

## 10.7 What shifts aggregate supply

### The real problem

Section 10.2 showed that AS depends on three groups of things: the expected price level $P^e$, the markup $m$, and the wage-setting variable $z$ (with the labor force $L$ and the form of $F$ in the background). To use the model we must know which shifts are temporary and which are permanent.

### The engine: the expected price level

When output differs from $Y_n$, the AS curve itself moves, because $P^e$ is revised toward $P$. Take the exam situation in which output is below the natural level at the short-run equilibrium. Then $P < P^e$. The exam solution: wage setters "downward revise their expectations", AS shifts to the right, and this repeats as long as output remains below $Y_n$ until AS crosses AD at $Y_n$. If instead output is above $Y_n$, $P > P^e$, expectations are revised upward, and AS shifts to the left. This is the dynamics of Section 10.5.

### Shifts that change the natural level

A change in $m$ or $z$ changes $u_n$ and therefore $Y_n$, and so shifts the whole family of AS curves. Problem Set 3 asks for the markup and the benefit case separately. Both shift AS to the left (up) in the short run. With the form $F = z/u$, AS depends on $m$ and $z$ only through $u_n = (1+m)z$, so two shocks sized to give the same $u_n$ give *exactly* the same AS curve and differ only in the real wage. (For a general $F$ the two shifted curves still pass through the same point $(Y_n, P^e)$, but their slopes can differ.)

> **Worked example 10.7: a markup shock versus a benefit shock**
>
> Start from the baseline ($Y_n = 1900$, $u_n = 0.05$, real wage $0.8$).
>
> **Case 1, less competition: $m$ rises from 0.25 to 0.375.** Then $u_n = 1.375 \times 0.04 = 0.055$, $Y_n = 0.945 \times 2000 = 1890$, and the price-setting real wage falls from $1/1.25 = 0.8$ to $1/1.375 = 0.7273$.
>
> **Case 2, more generous benefits: $z$ rises from 0.04 to 0.044.** Then $u_n = 1.25 \times 0.044 = 0.055$, again $Y_n = 1890$. But price setting is unchanged, so the real wage stays at $1/1.25 = 0.8$.
>
> *Short run* ($P^e = 1$). The new AS curve is $P = 110/(2000 - Y)$ in both cases, because only $u_n L = 0.055 \times 2000 = 110$ enters. With AD unchanged, $P = (800 + 110)/(2000 - 1100) = 910/900 = 1.0111$ and $Y = 1100 + 800/1.0111 = 1891.21$. At the old natural output $1900$, $P/P^e$ would be $110/100 = 1.10$, so prices exceed expectations: the AS curve has shifted left.
>
> *Medium run.* Because $1891.21 > 1890 = Y_n$, prices are still above expectations, so $P^e$ is revised up. In the end $P^\ast = 800/(1890 - 1100) = 1.0127$, $Y = 1890$ and $i = (945 - 790)/50 = 3.1$. The price level has risen in both stages ($1 \to 1.0111 \to 1.0127$).
>
> Both shocks lower output and raise prices in the short run, and lower output further and raise prices further in the medium run. Only the markup shock lowers the real wage.

This answers the problem set. For markups the solution says that the AS curve shifts to the left, and that "because expected price level gradually adjusts upward", it shifts further to the left in the medium run. The same holds for benefits, which raise wages and hence prices already in the short run.

The following figure puts the labor market (left panel) and AS-AD (right panel) side by side. Notice that the two shocks reach the *same* point in the right panel and different points in the left.

<!-- visual:f10-4 -->

> **Warning: "same unemployment" does not mean "same welfare"**
>
> Both shocks raise $u_n$ from 5 to 5.5 percent. But the markup shock also cuts workers' real wage by 9 percent, while the benefit shock leaves it unchanged. The model's AS-AD picture cannot tell them apart. The distinction needs the labor-market diagram.

### Labor-market reform and the natural level ("Fire at Will")

The 2012 exam interprets a decrease in firing and hiring costs as a decrease in $z$. A lower $z$ lowers $u_n$ (the real wage stays $1/(1+m)$), raises $Y_n$, and shifts AS to the right.

> **Worked example 10.8: a reform that lowers $z$**
>
> Let $z$ fall from 0.04 to 0.036. Then $u_n = 1.25 \times 0.036 = 0.045$, $Y_n = 0.955 \times 2000 = 1910$, $u_n L = 90$.
>
> Short run: $P = (800 + 90)/900 = 0.9889$ and $Y = 1100 + 800/0.9889 = 1908.99$. Output is still below $Y_n = 1910$, so $P < P^e$.
>
> Medium run: $P^\ast = 800/(1910 - 1100) = 0.9877$ and $Y = 1910$, with $i = (955 - 810)/50 = 2.9$. The price level falls slightly and employment rises by 10 (billion of output) compared with the old natural level.

This is the path A to A' to A'' in the exam solution: AS shifts right in the short run, and then further right in the medium run.

### Monetary policy for a constant price level

Suppose the central bank wants $P = P^e$ throughout: a zero inflation target. In the example above the price level would otherwise decline. To prevent that, the bank must raise AD at the same time, to offset the downward revision of expectations. The exam solution says that the bank should follow *expansionary* monetary policy, so that "both AS and AD shift to the right", with perfect timing and size.

In our numbers: for $P = 1$ in the short run, the formula $P = (b + 90)/900 = 1$ gives $b = 810$, which means $M = 810$, so $\Delta M = +10$. Check: AD is $Y = 1100 + 810/P$, which at $P = 1$ gives $1910 = Y_n$; AS with $P^e = 1$ passes through $(1910, 1)$ (because $P = 90/(2000 - 1910) = 1$). So the economy jumps directly to the new medium-run equilibrium with no change in the price level.

### How much money growth? A dynamic version

The 2012 exam continues with three equations for the transition: the change in unemployment depends on output growth, the change in inflation depends on unemployment relative to its natural rate, and output growth is money growth minus inflation:

$$
u_t - u_{t-1} = -\tfrac13\,(g_{y,t} - 3\%), \qquad
\pi_t - \pi_{t-1} = -\tfrac23\,(u_t - u_n), \qquad
g_{y,t} = g_{m,t} - \pi_t .
$$

Here $g_y$ is output growth, $g_m$ is the growth rate of the nominal money supply and $\pi$ is inflation. The exam solution reads the middle relation with $u_n$ equal to the *new* natural rate, even though the printed equation shows 5 percent (presumably the pre-reform value; the solution's target is 4 percent). We follow the solution's reading: the problem has only a meaning if the Phillips-type relation is centred on the new natural rate.

> **Worked example 10.9: the money growth rate that keeps prices stable**
>
> Suppose a reform lowers the natural rate by $|\Delta u| = 0.6$ percentage points, to be achieved in one year, and the bank wants inflation to remain at zero. Then:
>
> 1. With $\pi_t = \pi_{t-1}$, the second equation requires $u_t = u_n$: unemployment must end at the new natural rate, so $\Delta u = -0.6$.
> 2. The first equation gives $-0.6 = -\tfrac13(g_y - 3)$, so $g_y - 3 = 1.8$ and $g_y = 4.8$ percent.
> 3. The third equation with $\pi = 0$ gives $g_m = g_y + \pi = 4.8$ percent.
>
> If the economy's GDP is \$1.5 trillion and the aggregate tax rate is 20 percent, then output growth of 4.8 percent is \$72 billion, and tax revenue rises by $0.2 \times 72 = \$14.4$ billion.

The money growth rate equals output growth here only because inflation is zero by design. The tax revenue statement requires a constant tax *rate*: revenue is a proportion of a larger income.

## 10.8 The paradox of saving revisited

### The real problem

Chapter 7 showed that if households try to save more, total saving does not rise: income falls, and with investment given, private saving equals investment minus public saving, which has not changed. Chapter 8 gave investment an interest-rate channel. Problem Set 3 asks what survives of the paradox once the model has AS-AD: start at $Y = Y_n$ and let consumer confidence fall, so that households try to save more at each level of disposable income.

### The shock

In $C = c_0 + c_1(Y - T)$ a fall in confidence is a fall in $c_0$. Take $c_0 = 200 \to 170$. Then $A$ falls from 550 to 520, AD moves left by $30/D = 60$ at fixed price, and AS does not move in the short run. Worked example 10.4 gave the adjustment; here we collect the real variables, using $S = Y - T - C$ for private saving.

> **Worked example 10.10: confidence falls, saving rises**
>
> | | Before | Short run | Medium run |
> |---|---|---|---|
> | Output $Y$ | 1900 | 1893.33 | 1900 |
> | Price level $P$ | 1 | 0.9375 | 0.9302 |
> | Interest rate $i$ | 3 | 1.867 | 1.8 |
> | Consumption $C$ | 1190 | 1156 | 1160 |
> | Investment $I$ | 310 | 337.33 | 340 |
> | Private saving $S$ | 460 | 487.33 | 490 |
>
> Short run: $Y = 1040 + 800/0.9375 = 1893.33$; $M/P = 853.33$; $i = (946.67 - 853.33)/50 = 1.867$; $C = 170 + 0.6 \times (1893.33 - 250) = 1156$; $I = 100 + 284 - 46.67 = 337.33$; $S = 1893.33 - 250 - 1156 = 487.33$. The saving identity checks: $I + G - T = 337.33 + 150 = 487.33$.
>
> Medium run: $Y = 1900$, $P^\ast = 0.9302$, $M/P^\ast = 860$, $i = (950 - 860)/50 = 1.8$, $C = 170 + 0.6 \times 1650 = 1160$, $I = 100 + 285 - 45 = 340$ and $S = 1900 - 250 - 1160 = 490$.

Read the table in this order.

1. **Short run.** Output, the interest rate and the price level all fall. Consumption falls by 34 (30 from the shock plus $0.6 \times 6.67$ because income fell), while investment *rises* by 27.33: the fall in $i$ from 3 to 1.87 adds $25 \times 1.13 = 28.33$, and the fall in output subtracts $0.15 \times 6.67 = 1$. Saving rises by 27.33.
2. **Medium run.** Output is back at 1900. The only lasting effects are a lower price level and a lower interest rate. The 30 lost in consumption is exactly offset by 30 more investment, caused by the interest rate being 1.2 points lower. Saving, equal to investment plus the unchanged public saving, rises by 30: **the paradox is gone**, since total saving rises by the amount households tried to save.

### What the course says about the short run

The solution to Problem Set 3 points out that this paradox "is a bit different" from the class version. In class investment was fixed, and private saving then had to equal investment minus public saving whatever households did. Now investment depends on $Y$ and $i$, so the effect on investment and saving in the short run is ambiguous: output and the interest rate both fall, and they push investment in opposite directions.

The identity $S = I + (G - T)$ makes the saving question into an investment question: since $G$ and $T$ do not change, $\Delta S = \Delta I = d_1 \Delta Y - d_2 \Delta i$. With a fall in confidence, saving falls in the short run if the output effect on investment, $d_1 |\Delta Y|$, outweighs the interest-rate effect, $d_2 |\Delta i|$. In our calibration the interest-rate effect is much larger, so saving rises in the short run too. A fall in business confidence, rather than consumer confidence, gives the opposite verdict (Section 10.9 and Exercise 8).

The next figure shows the whole episode in two panels: AS-AD on the right, IS-LM on the left.

<!-- visual:f10-3 -->

> **Key idea: the paradox of saving at three horizons**
>
> - With fixed investment (Chapter 7): saving unchanged, output falls.
> - IS-LM with fixed prices, and AS-AD in the short run: saving changes by $\Delta I$, and the sign depends on the slopes of the investment function.
> - Medium run: output is unchanged and saving *rises*, because a lower interest rate shifts the composition of output from consumption to investment.

## 10.9 Animal spirits: confidence and the shape of AD

### The real problem

Keynes argued that most decisions to do something positive "can only be taken as a result of animal spirits", not as the outcome of a weighted average of benefits and probabilities. The exam question reads that as "business confidence". It asks how this changes the AD curve and what new policy tools it suggests.

### Derivation

If investment depends on business confidence $A_c$ as well as on $i$ and $Y$, write $I = I(i, Y, A_c)$, increasing in $A_c$ (the exam solution calls it $A$; we write $A_c$ to avoid a clash with autonomous spending). Then the IS relation is $Y = C(Y - T) + I(i, Y, A_c) + G$ and a more confident economy has a higher output at every interest rate: the IS curve shifts to the right. The AD relation becomes $Y = Y(M/P, G, T, A_c)$, and an "optimistic AD" lies to the right of a "pessimistic AD" at every price level. In the linear model, confidence enters $\bar I$, which enters $A$.

> **Worked example 10.11: optimistic and pessimistic AD**
>
> Let $\bar I$ be $130$ (optimistic), $100$ (baseline) or $70$ (pessimistic). Then $A$ equals 580, 550 or 520 and the AD curves are $Y = 1160 + 800/P$ (optimistic), $Y = 1100 + 800/P$ (baseline) and $Y = 1040 + 800/P$ (pessimistic).
>
> At $P = 1$ they give 1960, 1900 and 1840: a shift of $\pm 60$.
>
> Short run with $P^e = 1$: optimistic $P = 900/840 = 1.0714$, $Y = 1906.67$; pessimistic $P = 900/960 = 0.9375$, $Y = 1893.33$. Medium run: $Y = 1900$ in both, with $P^\ast = 800/(1900 - 1160) = 1.0811$ (optimistic) and $800/(1900 - 1040) = 0.9302$ (pessimistic).
>
> Business confidence moves output by $\pm 6.67$ in the short run. In the medium run it moves the price level and the interest rate ($i = 4.2$ optimistic, $1.8$ pessimistic, against 3), but not output.

Compare the medium-run effect of pessimism with that of the consumer-confidence shock of Section 10.8. Both give $A = 520$ and therefore the same $Y$, $P$ and $i$. But in the investment-confidence case $C = 1190$ and $I = 310$ are unchanged in the medium run: $-30$ in $\bar I$ is exactly offset by $+30$ from the lower interest rate. And in the short run, with $\bar I = 70$, $I = 70 + 0.15 \times 1893.33 - 25 \times 1.867 = 307.33$, down by 2.67, so private saving $S = I + 150$ falls from 460 to 457.33. A fall in confidence can lower private saving in the short run when it is *investors* who lose confidence.

### Policy implications

If $A_c$ matters, then output can be moved by anything that changes confidence, apart from monetary and fiscal policy. The exam solution accepts any specific, reasonable tool: optimistic or pessimistic public announcements, media campaigns, motivational speeches. It also lists manipulating published data to embellish or tarnish it, which we mention only because the question asked for any *specific* tool, not because it is good policy (it would destroy credibility once discovered, which is the model's own warning: the policy works only while it is believed).

In the linear model, a pessimism shock can also be offset by raising the money supply. For $\Delta\bar I = -30$, the AD shift at $P = 1$ is $-60$, so $\Delta M = +60$ restores AD at $P = 1$: $Y = 1040 + 860/P$ equals $1900$ at $P = 1$, so the economy stays at $(1900, 1)$. The offset is exact at $P = 1$ only. At other prices the new AD curve differs from the old one ($-60 + 60/P \neq 0$), so a later change in $P^e$ would produce different dynamics. (This is an author-made illustration, labelled as such: the course asks only for the shape and the new policy type.)

## 10.10 When AD is vertical: the liquidity trap

### The real problem

Every adjustment story so far has the same last step: output below $Y_n$ means falling prices, falling prices raise real money, real money lowers the interest rate, and a lower interest rate raises investment until output is back at $Y_n$. What if the interest rate cannot fall any further?

### AD with a floor on the interest rate

The 2014 exam asks exactly this: after a huge fall in $c_0$ the interest rate goes close to zero, and "several years have gone by, but output still does not approach the natural level". The expected answer is that monetary policy stops working at the lower bound of the interest rate (the exam notes that the word "liquidity trap" is not required).

In the model: the interest rate cannot go below zero, because people can hold cash at a zero return. The IS relation gives, at $i = 0$,

$$
Y = \frac{A}{1 - c_1 - d_1} = \mu A, \qquad \mu = \frac{1}{1 - c_1 - d_1} = 4 .
$$

(We write $\mu$ for this goods-market multiplier, because $k$ already denotes $u_n L$ in the AS relation.)

Derivation of the AD curve with the floor. Solve the model as before. The unconstrained solution has an interest rate that falls as $M/P$ grows, and it is admissible while $i \ge 0$. By IS, $i \ge 0$ is equivalent to $Y \le \mu A$, that is $2A + M/P \le 4A$ for the baseline. As soon as the unconstrained solution would have $i < 0$, the actual interest rate is 0, money demand is $f_1 Y$ (below the supply $M/P$, so some money is held idle), and IS gives $Y = \mu A$. So

$$
Y_{AD}(P) = \min\Big\{\frac{A + (d_2/f_2)\,M/P}{D},\ \frac{A}{1 - c_1 - d_1}\Big\} .
$$

For low enough prices the curve is vertical at $Y = \mu A$; the price level matters no more, and nor does $M$.

> **Worked example 10.12: a confidence collapse**
>
> Let $c_0$ fall from 200 to 100, so $A = 450$ and $\mu A = 4 \times 450 = 1800 < Y_n = 1900$. AD is $Y = 900 + 800/P$ for $M/P \le 900$, that is $P \ge 0.889$, and $Y = 1800$ below that.
>
> If we ignored the floor, with $P^e = 1$ the crossing would be at $P = (800 + 100)/(2000 - 900) = 0.8182$ and $Y = 900 + 800/0.8182 = 1877.8$, with $i = (938.9 - 977.8)/50 = -0.78$, below zero. That is inadmissible. With the floor, the AD curve is vertical at $Y = 1800$ at that price, and AS gives $P = 100/(2000 - 1800) = 0.5$. The short-run equilibrium is $Y = 1800$, $P = 0.5$, $i = 0$. Real money is $800/0.5 = 1600$, far above money demand $0.5 \times 1800 = 900$.
>
> Next period $P^e = 0.5$ and AS is $P = 50/(2000 - Y)$, which crosses the vertical segment at $P = 50/200 = 0.25$. Then $0.125$, and so on. Prices halve every period, output stays at 1800, and the economy never reaches $Y_n = 1900$.

This is the exam solution's statement: AS can keep shifting outward forever, but it never meets AD at the natural level of output, because AD is vertical beyond a certain output which lies below the natural level.

<!-- visual:f10-5 -->

### What would work?

- **Monetary expansion** does nothing: it moves the unconstrained part of AD, but the vertical part is independent of $M$.
- **Fiscal expansion** raises $\mu A$. To lift the vertical segment to $Y_n = 1900$ requires $A = 475$, that is $\Delta G = 25$ in the example, since $4 \times 25 = 100$.
- **Waiting** does not work in this model, for the reason in the example. (Beyond the course: in practice, falling prices raise the real burden of debts, an effect absent from this model, which makes the real situation potentially worse.)

Chapter 8 introduced the zero lower bound for IS-LM at a fixed price level. The new point of this chapter is that the failure of AD to respond to prices removes the self-correcting mechanism of the medium run.

## 10.11 A non-monetary economy: price-dependent consumption

### The real problem

The AD derivation in Section 10.3 runs through the money market. A 2011 exam asks for AD in an economy without money at all, in which, instead, "aggregate consumption depends on the price level $P$, perhaps because people hold their wealth in money and feel poorer when prices go up". The question tests whether the reader understands what makes AD slope down, and what the shift of AD means compared with the change in equilibrium output.

### The model

Aggregate supply is $Y = sP$ with $s > 0$ constant. Demand components are

$$
C = a + bY_D - cP, \qquad T = \bar T + tY, \qquad G = \bar G, \qquad I = \bar I, \qquad NX = 0,
$$

where $Y_D = Y - T$ is disposable income, $c > 0$, $0 < b < 1$ and $0 \le t < 1$ (so that $0 < b(1-t) < 1$). The letters $a$, $b$, $c$ follow the exam; in this section only, $a$ is autonomous consumption and $b$ the marginal propensity to consume, unrelated to the AD coefficients $a$, $b$ of Sections 10.3 to 10.5.

### AD, equilibrium, and shifts

Set $Y = C + I + G$ and substitute:

$$
Y = a + b\,(Y - \bar T - tY) - cP + \bar I + \bar G .
$$

Collect the $Y$ terms: $[1 - b(1 - t)]\,Y = \alpha - cP$ with $\alpha = a - b\bar T + \bar I + \bar G$. The **AD curve** is

$$
Y = \kappa\,(\alpha - cP), \qquad \kappa = \frac{1}{1 - b(1 - t)} .
$$

It slopes down with slope $dY/dP = -\kappa c$ (in $Y$ per unit of $P$) because a higher price level lowers consumption. $\kappa$ is the multiplier of Chapter 7 with an income tax. To find the equilibrium, impose $P = Y/s$ and solve:

$$
Y\,[1 - b(1-t)] = \alpha - \frac{c}{s}\,Y
\qquad\Longrightarrow\qquad
Y^\ast = \frac{\alpha}{1 - b(1 - t) + c/s}, \qquad P^\ast = \frac{Y^\ast}{s} .
$$

If government spending rises by one unit, then $\alpha$ rises by 1 and the AD curve shifts right by $\kappa = 1/(1 - b(1-t))$. This number is *larger than one* whenever $b(1-t) > 0$: it is the multiplier of Chapter 7. But equilibrium GDP rises only by $1/(1 - b(1-t) + c/s)$, which is *smaller* than the shift: the higher output comes with a higher price level, $\Delta P = \Delta Y/s$, and the higher price cuts consumption by $c\,\Delta P$. The gap between the two numbers is a price-induced crowding out, the analogue of the interest-rate crowding out of Chapter 8.

> **Worked example 10.13: numbers**
>
> Let $a = 200$, $b = 0.8$, $t = 0.25$, $c = 6$, $\bar T = 100$, $\bar I = 150$, $\bar G = 250$ and $s = 10$. Then $b(1-t) = 0.6$, $\kappa = 1/0.4 = 2.5$ and $\alpha = 200 - 80 + 150 + 250 = 520$.
>
> AD: $Y = 2.5\,(520 - 6P) = 1300 - 15P$. Equilibrium: $Y = 520/(0.4 + 0.6) = 520$ and $P = 52$. Check: $T = 100 + 0.25 \times 520 = 230$, $C = 200 + 0.8 \times 290 - 6 \times 52 = 120$, and $C + I + G = 120 + 150 + 250 = 520$. ✓
>
> For $\Delta G = 1$: AD shifts right by $2.5$, but $Y^\ast = 521$, up by $1$, and $P^\ast = 52.1$.

### A balanced budget

The exam adds: let the government always balance its budget, $G = T$, with no income-proportional tax ($t = 0$). Then $\bar T = G$ and $\alpha$ becomes $a - bG + \bar I + G = a + \bar I + (1 - b)G$, with $\kappa = 1/(1 - b)$:

$$
Y = \frac{a + \bar I}{1 - b} + G - \frac{c}{1-b}\,P .
$$

A unit increase in $G$ shifts AD to the right by exactly **one**. The reason: government spending adds 1 to demand; the matching tax cuts consumption by $b$; the net first-round push is $1 - b$, and the multiplier $1/(1 - b)$ turns it into 1. This is the **balanced-budget multiplier**. With the numbers above ($G = T = 250$, $b = 0.8$): $Y = 2000 - 30P$, equilibrium $P = 50$, $Y = 500$; for $G = 251$, $Y = 2001 - 30P$, so $P = 50.025$ and $Y = 500.25$, a rise of only $0.25$.

## 10.12 Assumptions, edge cases and what AS-AD leaves out

- **The AS curve rests on constant markups, one input and constant returns.** With productivity $A_p$ instead of 1, $Y = A_p N$: the argument of $F$ becomes $1 - Y/(A_pL)$, and the marginal cost becomes $W/A_p$, so price setting is $P = (1+m)W/A_p$ and AS is $P = P^e(1+m)F(1 - Y/(A_pL), z)/A_p$ (unless wages are indexed to productivity); Chapter 9 flagged the same point.
- **The closed form $Y = L(1 - u_nP^e/P)$ is special to $F = z/u$.** The qualitative results (AS upward sloping, passing through $(Y_n, P^e)$, medium-run output equal to $Y_n$) hold for every $F$ with $F_u < 0$ for which the natural rate $u_n$ (the solution of $F(u_n, z) = 1/(1+m)$) exists; the numbers do not.
- **The expectations rule $P^e_{t+1} = P_t$ is ours, not the course's.** The destination of any rule under which the economy settles down is the same; whether and how fast it gets there depends on the rule.
- **The condition $Y_n > a$.** If aggregate demand stays at or above the natural level even as prices rise without limit ($a \ge Y_n$), the model has no medium-run equilibrium. This is an artifact of linear IS-LM with a fixed autonomous spending; the baseline satisfies it by a wide margin.
- **Deflation.** The model lets $P^e$ fall as easily as it rises. A 2012 exam item notes that workers' reluctance to accept nominal pay cuts is a feasible explanation for why the Phillips-curve relation breaks down under deflation. That reluctance is not built into AS-AD here.
- **Closed economy, no growth, constant labor force.** Open-economy extensions come later in the course.
- **Real variables in the medium run do not depend on money.** This is neutrality (Proposition 10.4), a result of the model, not a law; it fails if the natural rate itself depends on the path of the economy.
- **Natural does not mean optimal.** $Y_n$ is the output at which expectations are fulfilled, not the output that is best.

## 10.13 Exercises

1. **(Concept)** Consider the AS relation $P = P^e (1+m) F(1 - Y/L, z)$. (a) Show that every AS curve passes through the point $(Y_n, P^e)$. (b) Starting from $Y = Y_n$, suppose a demand boom pushes output above $Y_n$ for several periods. Describe what happens to $P/P^e$, to $P^e$, and to the AS curve, and why output cannot stay above $Y_n$ in the medium run. (c) Why does the real wage not change along an AS curve?
2. **(Computation)** In the baseline economy ($m = 0.25$, $z = 0.04$, $L = 2000$, $F = z/u$) compute the AS price $P$ for $P^e = 1$ at $Y = 1800$, $1900$ and $1950$, and for $P^e = 1.2$ at $Y = 1900$. Find the slope $dP/dY$ at $Y = 1800$ and $Y = 1900$ for $P^e = 1$, and say what happens as $Y$ approaches $L$.
3. **(Computation)** An economy has $c_1 = 0.5$, $d_1 = 0.1$, $d_2 = 20$, $f_1 = 0.4$, $f_2 = 40$, autonomous spending $A = 500$ and money supply $M = 400$. Derive its AD curve $Y = a + b/P$. Compute $Y$ and $i$ at $P = 1$, $1.25$ and $2$, and check IS at each point.
4. **(Computation)** Starting from the baseline economy ($Y = Y_n = 1900$, $P = P^e = 1$), the central bank cuts the money supply from 800 to 720. Find the short-run and the medium-run equilibrium values of $P$, $Y$ and $i$. By what percentage does the medium-run price level change?
5. **(Computation)** Starting from the baseline, taxes are cut by $\Delta T = -50$. Find $Y$, $P$, $i$, $C$ and $I$ in the short run ($P^e = 1$) and in the medium run, and verify $Y = C + I + G$ in both.
6. **(Proof)** In the setting of Theorem 10.2, assume $Y_n > a$ and $P^e_0 > P^\ast$. Prove that $Y_t < Y_n$ for every $t$, that the sequence $P_t$ is strictly decreasing, and that $P^e_t = P_{t-1}$ also decreases to $P^\ast$. What changes if $P^e_0 < P^\ast$?
7. **(Computation)** Unemployment benefits become more generous, $z$ rises from 0.04 to 0.048. (a) Find $u_n$, $Y_n$ and the real wage. (b) Find the short-run and the medium-run $P$, $Y$ and $i$. (c) A different shock raises the markup instead, to the value $m'$ that gives the same $u_n$. Find $m'$, the real wage, and the short-run equilibrium, and compare with (b).
8. **(Application)** Compare two confidence shocks that leave autonomous spending $A$ equal to 520: a fall of $c_0$ from 200 to 170, and a fall of $\bar I$ from 100 to 70. For each, give $C$, $I$ and private saving $S$ before, in the short run and in the medium run. In which case can private saving fall in the short run?
9. **(Computation)** A consumption collapse lowers $c_0$ from 200 to 100. (a) Compute $\mu A$, where $\mu = 1/(1 - c_1 - d_1)$. (b) Find the short-run equilibrium with the floor $i \ge 0$ and $P^e = 1$, and show that the unconstrained solution is inadmissible. (c) Give the price levels of the next three periods under $P^e_{t+1} = P_t$. (d) What increase in $G$ lifts the vertical part of AD to $Y_n$? (e) Would a doubling of $M$ help?
10. **(Computation)** In a non-monetary economy $Y = sP$ with $s = 20$, $C = a + bY_D - cP$ with $a = 100$, $b = 0.75$, $c = 12$, $T = 60 + 0.2Y$, $I = 120$, $G = 180$, $NX = 0$. Find the AD curve, the equilibrium $(Y, P)$, and the effect of $\Delta G = 5$ on the AD curve and on equilibrium GDP and price. Compare the two numbers.
11. **(Proof)** In the non-monetary economy of Exercise 10, assume $t = 0$ and $G = T$ always. Show that a unit increase in $G$ shifts AD to the right by one unit, and prove that the equilibrium output rises by $(1 - b)/(1 - b + c/s)$, which is less than one. Evaluate it with $b = 0.75$, $c = 12$, $s = 20$.
12. **(Computation)** Business confidence falls: $\bar I$ goes from 100 to 70. (a) By how much must the central bank raise $M$ to leave AD unchanged at $P = 1$? (b) Show that the new AD curve differs from the old one at $P = 1.25$ and at $P = 0.8$. (c) Where does the economy end up, in the short and the medium run, if the central bank does the offsetting move?
13. **(Application)** (Adapted from the "Fire at Will" exam question.) A labor-market reform is expected to lower the natural unemployment rate by 0.5 percentage points over one year. The economy follows $u_t - u_{t-1} = -\tfrac13 (g_{y,t} - 3\%)$, $\pi_t - \pi_{t-1} = -\tfrac23 (u_t - u_n)$ and $g_{y,t} = g_{m,t} - \pi_t$ with $u_n$ the new natural rate. The central bank wants zero inflation. Find $g_m$. If GDP is \$3.0 trillion and the average tax rate is 25 percent, find the change in output and in tax revenue. Which assumption is needed for the tax calculation?
14. **(Proof)** Show that after a fall in $c_0$ of size $\Delta c_0 < 0$, in the medium run the investment rises by $|\Delta c_0|$ and the interest rate falls by $|\Delta c_0|/d_2$. Evaluate for $\Delta c_0 = -30$ and $d_2 = 25$.
15. **(Concept)** True or false, with a reason: (a) AD slopes downward because buyers substitute toward cheaper goods when $P$ falls. (b) In the medium run, a permanent rise in government spending raises output. (c) A rise in unemployment benefits lowers the medium-run real wage. (d) If $d_2 = 0$, monetary policy cannot move short-run output. (e) At the zero lower bound, a larger money supply shifts the vertical part of AD to the right.
16. **(Computation)** Suppose expectations adjust only part of the way: $P^e_{t+1} = P^e_t + \lambda (P_t - P^e_t)$ with $\lambda = 0.5$. For the $c_0$-shock economy of Worked example 10.4 ($a = 1040$, $b = 800$, $k = 100$, $L = 2000$, $P^e_0 = 1$), compute $P_0$, $P^e_1$, $P_1$, $P^e_2$. Show that $P^e_t - P^\ast$ shrinks by the constant factor $1 - \lambda(1 - r)$ with $r = k/(L-a)$ and evaluate that factor.

### Solutions

> **Solution 10.1**
>
> (a) AS says $P = P^e (1+m) F(u, z)$ with $u = 1 - Y/L$. At $Y = Y_n$ the unemployment rate is $u_n$, and by definition $F(u_n, z) = 1/(1+m)$. Then $P = P^e (1+m)/(1+m) = P^e$. This holds for every $P^e$, so every AS curve passes through $(Y_n, P^e)$.
>
> (b) If $Y > Y_n$, then $u = 1 - Y/L < u_n$. Since $F_u < 0$, $F(u, z) > F(u_n, z) = 1/(1+m)$, so $P/P^e = (1+m)F(u,z) > 1$: prices come out above expectations. Wage setters revise $P^e$ upward. A higher $P^e$ raises $P$ at every $Y$ in proportion, so the AS curve shifts up (left). The shifting stops only where AS crosses AD at a point with $P = P^e$, which requires $Y = Y_n$. So output cannot stay above $Y_n$ once expectations have caught up.
>
> (c) Price setting is $P = (1+m)W$ at every output level, so $W/P = 1/(1+m)$ is independent of $Y$. Firms pass every wage increase into prices.

> **Solution 10.2**
>
> With $u_n L = 0.05 \times 2000 = 100$, AS is $P = 100\,P^e/(2000 - Y)$.
>
> $P^e = 1$: at $Y = 1800$, $P = 100/200 = 0.5$; at $Y = 1900$, $P = 100/100 = 1$; at $Y = 1950$, $P = 100/50 = 2$. For $P^e = 1.2$ and $Y = 1900$: $P = 120/100 = 1.2$.
>
> The slope is $dP/dY = 100 P^e/(2000 - Y)^2$. For $P^e = 1$: at $Y = 1800$, $100/200^2 = 0.0025$; at $Y = 1900$, $100/100^2 = 0.01$. The slope increases with $Y$. As $Y \to L = 2000$, $u \to 0$, $F = z/u \to \infty$ and $P \to \infty$: the AS curve becomes vertical at the labor force.

> **Solution 10.3**
>
> $D = (1 - 0.5 - 0.1) + 20 \times 0.4/40 = 0.4 + 0.2 = 0.6$. Then $a = A/D = 500/0.6 = 833.33$ and $b = (d_2/f_2) M/D = 0.5 \times 400/0.6 = 333.33$. AD: $Y = 833.33 + 333.33/P$.
>
> $P = 1$: $Y = 1166.67$; $i = (0.4 \times 1166.67 - 400)/40 = 66.67/40 = 1.667$. IS check: $0.4 \times 1166.67 = 466.67$ and $500 - 20 \times 1.667 = 466.67$. ✓
>
> $P = 1.25$: $Y = 833.33 + 266.67 = 1100$; $M/P = 320$; $i = (440 - 320)/40 = 3$. IS: $0.4 \times 1100 = 440 = 500 - 60$. ✓
>
> $P = 2$: $Y = 833.33 + 166.67 = 1000$; $M/P = 200$; $i = (400 - 200)/40 = 5$. IS: $400 = 500 - 100$. ✓
>
> As $P$ rises, $Y$ falls and $i$ rises, as the chain "higher $P$, lower $M/P$, higher $i$, lower $I$" predicts.

> **Solution 10.4**
>
> The new $b = 0.5 \times 720/0.5 = 720$; $a = 1100$ and $k = 100$ are unchanged.
>
> Short run ($P^e = 1$): $P = (720 + 100)/900 = 0.9111$. $Y = 1100 + 720/0.9111 = 1100 + 790.24 = 1890.24$. Real money is $790.24$, so $i = (945.12 - 790.24)/50 = 3.098$.
>
> Medium run: $P^\ast = 720/(1900 - 1100) = 0.9$, $Y = 1900$, $M/P^\ast = 800$, $i = (950 - 800)/50 = 3$.
>
> The medium-run price level falls by 10 percent, the same percentage as the money supply ($720/800 = 0.9$), as Proposition 10.4 says. In the short run only a part of this adjustment has happened (the price is down 8.9 percent) and output is 9.8 below its natural level.

> **Solution 10.5**
>
> A tax cut of 50 raises $A$ by $c_1 \times 50 = 30$, to 580. $a = 1160$ and $b = 800$.
>
> Short run: $P = 900/(2000 - 1160) = 1.0714$; $Y = 1160 + 800/1.0714 = 1906.67$; $M/P = 746.67$; $i = (953.33 - 746.67)/50 = 4.133$. $C = 200 + 0.6 \times (1906.67 - 200) = 1224$; $I = 100 + 0.15 \times 1906.67 - 25 \times 4.133 = 100 + 286 - 103.33 = 282.67$. Check: $1224 + 282.67 + 400 = 1906.67$. ✓
>
> Medium run: $P^\ast = 800/(1900 - 1160) = 1.0811$; $Y = 1900$; $M/P^\ast = 740$; $i = (950 - 740)/50 = 4.2$. $C = 200 + 0.6 \times (1900 - 200) = 1220$; $I = 100 + 285 - 105 = 280$. Check: $1220 + 280 + 400 = 1900$. ✓
>
> In the medium run consumption is up 30 and investment down 30: the tax cut crowds out investment one for one, as in Proposition 10.3.

> **Solution 10.6**
>
> By Theorem 10.2, $P_t - P^\ast = r^{t+1}(P^e_0 - P^\ast)$ with $0 < r < 1$. If $P^e_0 > P^\ast$ then $P_t - P^\ast > 0$ for every $t$, and since $r^{t+1}$ is strictly decreasing, $P_t$ is strictly decreasing and converges to $P^\ast$. The expected price $P^e_t = P_{t-1}$ for $t \ge 1$ follows the same sequence one period later, so it also decreases to $P^\ast$ (and $P^e_0 > P^\ast$ by assumption, with $P^e_1 = P_0 < P^e_0$ because $P_0 - P^\ast = r(P^e_0 - P^\ast) < P^e_0 - P^\ast$).
>
> For output, $Y_t - Y_n = -b(P_t - P^\ast)/(P_t P^\ast)$. With $b > 0$, $P_t > 0$, $P^\ast > 0$ and $P_t - P^\ast > 0$, this is negative: $Y_t < Y_n$ for every $t$. Output rises toward $Y_n$ from below.
>
> If $P^e_0 < P^\ast$ every inequality reverses: $P_t < P^\ast$ and increasing, $Y_t > Y_n$, with output falling back to $Y_n$ from above. In Worked example 10.4, $P^e_0 = 1 > 0.9302$, so output approaches $1900$ from below, as the table shows.

> **Solution 10.7**
>
> (a) $u_n = 1.25 \times 0.048 = 0.06$; $Y_n = 0.94 \times 2000 = 1880$; the real wage is $1/(1+m) = 0.8$, unchanged, because price setting did not change.
>
> (b) $u_n L = 0.06 \times 2000 = 120$. Short run: $P = (800 + 120)/900 = 1.0222$; $Y = 1100 + 800/1.0222 = 1882.61$; $M/P = 782.61$; $i = (941.30 - 782.61)/50 = 3.174$. Medium run: $P^\ast = 800/(1880 - 1100) = 1.0256$, $Y = 1880$, $M/P^\ast = 780$, $i = (940 - 780)/50 = 3.2$. Output is still above $Y_n$ in the short run ($1882.61 > 1880$), so the price keeps rising.
>
> (c) $(1 + m') \times 0.04 = 0.06$ gives $1 + m' = 1.5$, so $m' = 0.5$. The real wage falls to $1/1.5 = 0.6667$. AS depends on $m$ and $z$ only through $u_n L = 120$, so the short-run equilibrium, and the medium-run one, are the same as in (b). Only the real wage differs: 0.8 against 0.6667. The AS-AD diagram cannot distinguish the two shocks; the labor-market diagram can.

> **Solution 10.8**
>
> In both cases $A = 520$, so the short-run and medium-run $Y$, $P$ and $i$ are the same as in Worked example 10.10: $Y = 1893.33$, $P = 0.9375$, $i = 1.867$ in the short run and $Y = 1900$, $P = 0.9302$, $i = 1.8$ in the medium run.
>
> *Consumption shock* ($c_0 = 170$, $\bar I = 100$): before, $C = 1190$, $I = 310$, $S = 460$. Short run: $C = 1156$, $I = 100 + 284 - 46.67 = 337.33$, $S = 487.33$. Medium run: $C = 1160$, $I = 340$, $S = 490$.
>
> *Investment shock* ($c_0 = 200$, $\bar I = 70$): before, same. Short run: $C = 200 + 0.6 \times (1893.33 - 250) = 1186$; $I = 70 + 284 - 46.67 = 307.33$; $S = 1893.33 - 250 - 1186 = 457.33$. Medium run: $C = 200 + 0.6 \times 1650 = 1190$; $I = 70 + 285 - 45 = 310$; $S = 1900 - 250 - 1190 = 460$.
>
> Private saving falls in the short run only in the investment shock: $\Delta S = 457.33 - 460 = -2.67$. The reason is $\Delta S = \Delta I$ (with $G$ and $T$ unchanged): in the consumption shock $\Delta I = d_1\Delta Y - d_2 \Delta i = -1 + 28.33 > 0$, while in the investment shock the direct fall $\Delta \bar I = -30$ is only partly offset, $-30 + 27.33 = -2.67$. In the medium run saving is unchanged by the investment shock (460) and rises by 30 in the consumption shock.

> **Solution 10.9**
>
> (a) $\mu A = 4 \times 450 = 1800 < 1900$.
>
> (b) Unconstrained: $a = 450/0.5 = 900$, $P = (800 + 100)/(2000 - 900) = 0.8182$, $Y = 900 + 800/0.8182 = 1877.78$, $M/P = 977.78$, $i = (938.89 - 977.78)/50 = -0.778 < 0$: inadmissible. With the floor, $i = 0$ and IS gives $Y = \mu A = 1800$. AS gives $P = 100/(2000 - 1800) = 0.5$. Check: real money is $1600 \ge 0.5 \times 1800 = 900$, so there is excess money, consistent with $i = 0$.
>
> (c) At $Y = 1800$ the AS curve is $P = P^e \times 100/200 = P^e/2$. With $P^e_{t+1} = P_t$: $P_0 = 0.5$, $P_1 = 0.25$, $P_2 = 0.125$, $P_3 = 0.0625$, with $Y = 1800$ throughout.
>
> (d) Need $4A = 1900$, so $A = 475$ and $\Delta A = 25$: $\Delta G = 25$ (similarly $\Delta c_0 = 25$ or $\Delta\bar I = 25$).
>
> (e) No. The vertical part of AD is at $Y = \mu A$, independent of $M$. Doubling $M$ only makes $M/P$ bigger, which pushes the unconstrained solution further below zero; the equilibrium stays at $(1800, 0.5)$.

> **Solution 10.10**
>
> $b(1-t) = 0.75 \times 0.8 = 0.6$, so $\kappa = 1/0.4 = 2.5$. $\alpha = a - b\bar T + \bar I + \bar G = 100 - 45 + 120 + 180 = 355$. AD: $Y = 2.5 (355 - 12P) = 887.5 - 30P$.
>
> Equilibrium with $Y = 20P$: $20P = 887.5 - 30P$, $P = 17.75$, $Y = 355$. Check: $T = 60 + 0.2 \times 355 = 131$; $C = 100 + 0.75 \times 224 - 12 \times 17.75 = 100 + 168 - 213 = 55$; $55 + 120 + 180 = 355$. ✓
>
> $\Delta G = 5$: $\alpha = 360$, AD becomes $Y = 900 - 30P$, a rightward shift of $5\kappa = 12.5$ at each $P$. Equilibrium: $50P = 900$, $P = 18$, $Y = 360$, so $\Delta Y = 5$ and $\Delta P = 0.25$.
>
> The AD shift (12.5) is 2.5 times the GDP change (5). The price rise of 0.25 cuts consumption by $12 \times 0.25 = 3$ and, after the multiplier, $2.5 \times (5 - 3) = 5$ is the net result.

> **Solution 10.11**
>
> With $t = 0$ and $T = G$: $Y = a + b(Y - G) - cP + \bar I + G$, so $(1-b)Y = a + \bar I + (1-b)G - cP$ and
>
> $Y = (a + \bar I)/(1-b) + G - cP/(1-b)$.
>
> The coefficient of $G$ is exactly 1, so a unit increase in $G$ shifts AD right by one unit at each $P$.
>
> For the equilibrium, set $P = Y/s$: $(1-b)Y + (c/s)Y = a + \bar I + (1-b)G$, so $Y^\ast = [a + \bar I + (1-b)G]/(1 - b + c/s)$ and $dY^\ast/dG = (1-b)/(1 - b + c/s)$. This is less than 1 because $c/s > 0$.
>
> With $b = 0.75$, $c = 12$, $s = 20$: $0.25/(0.25 + 0.6) = 0.25/0.85 = 5/17 = 0.294$.

> **Solution 10.12**
>
> (a) $\Delta\bar I = -30$ lowers $A$ by 30, so AD at $P = 1$ shifts by $-30/0.5 = -60$. A money increase shifts it by $(d_2/f_2)\Delta M/(DP) = \Delta M$ at $P = 1$. So $\Delta M = +60$, $M = 860$.
>
> (b) Old AD: $1100 + 800/P$. New AD: $1040 + 860/P$. At $P = 1.25$: $1740$ against $1040 + 688 = 1728$. At $P = 0.8$: $2100$ against $1040 + 1075 = 2115$. The difference is $-60 + 60/P$, zero only at $P = 1$: the two curves cross at $P = 1$ rather than coinciding.
>
> (c) $b = 0.5 \times 860/0.5 = 860$, $a = 1040$. $P = (860 + 100)/(2000 - 1040) = 960/960 = 1$, $Y = 1040 + 860 = 1900$: no short-run change in $P$ or $Y$, so there is nothing to adjust. The interest rate is $(950 - 860)/50 = 1.8$, $C = 1190$, $I = 70 + 285 - 45 = 310$. Output and the price level are unchanged; the interest rate has fallen from 3 to 1.8 to compensate for the investment confidence loss.

> **Solution 10.13**
>
> With zero inflation and constant $\pi$, the second equation requires $u_t = u_n$, so unemployment must fall by 0.5 points: $\Delta u = -0.5$. The first equation gives $-0.5 = -\tfrac13 (g_y - 3)$, so $g_y - 3 = 1.5$ and $g_y = 4.5$ percent. The third equation with $\pi = 0$ gives $g_m = g_y = 4.5$ percent.
>
> Output change: $0.045 \times 3000 = \$135$ billion. Tax revenue: $0.25 \times 135 = \$33.75$ billion, provided the average tax rate stays at 25 percent. We also follow the exam solution in treating the whole 4.5 percent growth of the transition year as the change in output (this includes the 3 percent growth that would have occurred anyway).

> **Solution 10.14**
>
> In the medium run $Y = Y_n$ before and after, $G$ and $T$ are unchanged, and $C = c_0 + c_1(Y_n - T)$ so $\Delta C = \Delta c_0$. From $Y_n = C + I + G$: $0 = \Delta c_0 + \Delta I$, so $\Delta I = -\Delta c_0 = |\Delta c_0|$. Since $I = \bar I + d_1 Y_n - d_2 i$, $\Delta I = -d_2\Delta i$, so $\Delta i = \Delta c_0/d_2 = -|\Delta c_0|/d_2$.
>
> With $\Delta c_0 = -30$, $d_2 = 25$: $\Delta I = +30$ (from 310 to 340) and $\Delta i = -1.2$ (from 3 to 1.8). ✓

> **Solution 10.15**
>
> (a) False. AD slopes down because a higher $P$ lowers real money $M/P$, raises the interest rate and lowers investment. No substitution between goods is involved.
>
> (b) False. $Y = Y_n$ in the medium run whatever the demand shock (Theorem 10.1). Government spending raises $i$ and $P$ and displaces investment (Proposition 10.3).
>
> (c) False. The real wage is $1/(1+m)$ from price setting. Higher benefits raise the natural unemployment rate and leave the real wage unchanged.
>
> (d) True. With $d_2 = 0$, $b = 0$ and AD is vertical at $A/D$, independent of $M$ and $P$; the money supply cannot move short-run output.
>
> (e) False. At the floor the vertical part is at $Y = \mu A$, independent of $M$.

> **Solution 10.16**
>
> $P_0 = (800 + 100 \times 1)/960 = 0.9375$. $P^e_1 = 1 + 0.5 \times (0.9375 - 1) = 0.96875$. $P_1 = (800 + 96.875)/960 = 0.93424$. $P^e_2 = 0.96875 + 0.5 \times (0.93424 - 0.96875) = 0.95150$.
>
> General factor: with $P^\ast = 800/860 = 0.93023$, the short-run formula gives $P_t - P^\ast = r(P^e_t - P^\ast)$ with $r = 100/960 = 0.10417$. Then $P_t - P^e_t = (P_t - P^\ast) - (P^e_t - P^\ast) = (r - 1)(P^e_t - P^\ast)$, and
>
> $P^e_{t+1} - P^\ast = (P^e_t - P^\ast) + \lambda (P_t - P^e_t) = [1 - \lambda(1 - r)]\,(P^e_t - P^\ast)$.
>
> With $\lambda = 0.5$: $1 - 0.5 \times 0.89583 = 0.55208$. Check: $P^e_1 - P^\ast = 0.03852$ and $P^e_0 - P^\ast = 0.06977$, ratio $0.5521$. ✓ A partial-adjustment rule slows the convergence from a factor $0.104$ per period to $0.552$ per period, but the destination is the same.

## 10.14 Summary

Aggregate supply is the wage-setting and price-setting relations of Chapter 9 combined: $P = P^e(1+m)F(1 - Y/L, z)$. For a given expected price level it is an upward-sloping curve that passes through $(Y_n, P^e)$. Aggregate demand is the IS and LM relations of Chapter 8 solved for output at each price level: $Y = (A + (d_2/f_2)M/P)/D$, a downward-sloping curve because a higher price level lowers real money and raises the interest rate.

Their crossing is a short-run equilibrium; it becomes a medium-run equilibrium only when expectations are fulfilled, $P = P^e$. The medium-run output is $Y_n$, for any demand shock (Theorem 10.1). What demand policy changes in the medium run is the price level, the interest rate, and the composition of output. Money is neutral in the medium run; fiscal expansion crowds out investment one for one; a fall in autonomous consumption (households trying to save more) raises investment and total saving in the medium run, so the paradox of saving disappears. Supply shocks (markup, benefits, labor-market reform) change $Y_n$ and shift AS in the short run and further in the medium run. If the interest rate hits zero, AD becomes vertical, and if that vertical segment lies below $Y_n$ the medium-run mechanism fails.

- AS: $P = P^e(1+m)F(1 - Y/L, z)$; natural output $Y_n = (1 - u_n)L$; with $F = z/u$, $P = P^e u_n L/(L - Y)$.
- AD: $Y = (A + (d_2/f_2)M/P)/D = a + b/P$, shifted by $G$, $T$, $c_0$, $\bar I$ (via $A$) and $M$.
- Short run: $P = (b + kP^e)/(L - a)$ with $k = u_nL$; medium run: $Y = Y_n$, $P^\ast = b/(Y_n - a)$.
- Convergence: gaps shrink by $r = k/(L-a)$ per period under $P^e_{t+1} = P_t$.
- Medium-run results: money neutral, $\Delta G$ displaces investment, $\Delta c_0 < 0$ raises $I$ and $S$, markups and benefits raise $u_n$ (markups also cut the real wage).
- Liquidity trap: $Y_{AD} = \min\{\cdot, \mu A\}$; below-natural output can persist with falling prices.
- Non-monetary AD: $Y = \kappa(\alpha - cP)$; the AD shift $\kappa\,\Delta G$ exceeds the GDP change because prices rise; the balanced-budget AD shift is exactly 1.

## Sources

Official course: MIT OpenCourseWare, 14.02 Principles of Macroeconomics, Spring 2014 (https://ocw.mit.edu/courses/14-02-principles-of-macroeconomics-spring-2014/), used under its Creative Commons terms.

- Lecture notes (slides) "The Medium Run", March 17, 2014: the sequence from higher production to higher wages and prices, the evidence on price rigidity, wage setting and price setting, and Model 3 (aggregate supply and aggregate demand of the medium run).
- Problem Set 3 and its solutions, questions 2 and 3: shifts of AD and AS, and the paradox of saving revisited. Exercises 1, 7, 8 and 14 are adapted from these questions.
- Exam 1, Fall 2011, question 7 and Exam 2, Spring 2014, long question 2 (the IS/LM-AS/AD question on a government spending increase and on the liquidity trap): Worked example 10.5, Section 10.10 and Section 10.11. Exercises 5, 9, 10 and 11 are adapted from them.
- Exam 2, Spring 2012, long questions 1 and 2 ("Animal Spirits" and "Fire at Will") and the corresponding solutions: Sections 10.7 and 10.9; Exercises 12 and 13 are adapted from them.
- Beyond the course (author-created): the adjustment rule $P^e_{t+1} = P_t$ with Theorem 10.2 and its closed form, the partial-adjustment variant of Exercise 16, the baseline numbers of this chapter, and the offsetting monetary policy of Section 10.9.
