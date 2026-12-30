## 15.1 Promises that are tempting to break

Almost every rich country has handed monetary policy to a central bank that elected politicians cannot instruct, and most of those banks publish a numerical inflation target, usually around 2 percent. Why would a democracy tie its own hands like that? If the people running the central bank are competent and well meaning, giving them more freedom should never make things worse. More options cannot hurt a decision maker who uses them wisely.

This chapter shows why that intuition fails. The argument is one of the most influential pieces of mathematics in modern macroeconomics, and 14.02 presents it in a short set of lecture notes, *Time Inconsistency and the Inflation Bias* (Spring 2014). The ingredients are already familiar from Chapter 11: a Phillips curve in which output rises above its natural level only when inflation is higher than people expected. Add one more ingredient, a central bank that would like output to be a little higher than its natural level, and something surprising happens. A central bank that is free to choose inflation after wage contracts are signed ends up with *higher inflation and no extra output* than one that is somehow forced to keep a promise. Freedom makes everyone worse off.

You have met the logic before. Chapter 4 showed that a bank's promise to finance a firm's cost overrun must be written into a binding credit line at date 0, because at date 1 keeping the promise is a money-losing operation and the bank would renege. The central bank's problem is the same: the promise of low inflation is valuable when it is believed, but once it is believed the central bank is tempted to break it, and people who understand the temptation do not believe the promise in the first place.

The chapter then turns from the theory of policy to its practice. Real central banks do not minimise a loss function on paper; many set their interest rate by something close to a simple formula, the **Taylor rule**. In 2008 that formula ran into a floor: the nominal interest rate cannot fall much below zero. The second half of the chapter studies the **zero lower bound**, why it gives a reason to aim for positive rather than zero inflation, and the unconventional tools central banks used once they hit it: **quantitative easing**, **credit easing**, **forward guidance**, **operation twist** and, finally, **tapering**.

## 15.2 The central bank's problem

### The Phillips curve as a constraint

Start from the Phillips curve in the form the course's note uses,

$$
y = y_n + b\,(\pi - \pi^e) ,
$$

where $y$ is output, $y_n$ is the natural level of output (the level of the medium-run equilibrium of Chapters 9 and 10), $\pi$ is inflation, $\pi^e$ is the inflation rate the private sector expected when it signed wage contracts, and $b > 0$ is a parameter. The equation says that output exceeds its natural level exactly when inflation is higher than expected. The parameter $b$ measures how much extra output one point of *surprise* inflation buys.

This is Chapter 11's Phillips curve turned around. There we wrote $\pi = \pi^e - \alpha(u - u_n)$. Okun-type reasoning links unemployment below its natural rate to output above its natural level, and solving for output gives exactly the form above. The note itself later writes the curve the other way round, $\pi = \pi^e + \beta(y - y_n)$, which is the same line with $\beta = 1/b$. We use whichever form makes the algebra shorter and say so each time.

Why should surprise inflation raise output? Recall Chapter 10's story. Wages are set in nominal terms on the basis of the price level workers expect. If prices then rise more than expected, the real wage firms actually pay is lower than planned, firms hire more, and output rises. The key word is *surprise*. If everybody expects 5 percent inflation and gets 5 percent, nominal wages already include it and nothing real changes. This is what makes the whole chapter work.

A second simplification: **the central bank controls inflation directly**. In reality it sets an interest rate or the money supply, and inflation follows through aggregate demand with lags. Here we skip that chain and let the bank pick $\pi$ itself. Sections 15.8 to 15.11 bring the interest rate back.

### The loss function

How does the central bank decide which inflation rate to pick? The note gives it a **loss function**, a number that measures how badly things are going. The bank wants the loss as small as possible:

$$
L = \tfrac12\Big[a\,(\pi - \pi^\ast)^2 + (y - k\,y_n)^2\Big] .
$$

Every symbol matters.

- $\pi^\ast$ is the **inflation target**. Inflation away from it, in either direction, is costly.
- $k\,y_n$ is the **output target**. The note assumes $k > 1$: the central bank would like output *above* its natural level.
- $a > 0$ is the **relative weight** on inflation. A large $a$ means the bank cares mostly about inflation; a small $a$ means it cares mostly about output.
- The factor $\tfrac12$ only makes derivatives neater; it multiplies every loss by the same number and so never changes which choice is best.

The note says this loss function "represents society's well being": the smaller the loss, the better off society is. We take it in that sense, as the welfare criterion we judge outcomes by, and also as the objective the central bank actually pursues.

Why squares? A square has three properties that a sensible loss should have. It is zero at the target. It treats a miss of $+2$ and a miss of $-2$ as equally bad. And it makes big misses disproportionately bad: missing by 4 costs four times as much as missing by 2, not twice as much. That last property is why a quadratic loss produces *interior* compromises: the bank never pushes one objective to its target while leaving the other far away, because the last small step towards a target costs almost nothing while the growing miss on the other objective costs more and more.

### Why would a central bank want output above its natural level?

This is the assumption that drives everything, so it deserves a careful look. The natural level $y_n$ is not an ideal level. In the labour-market model of Chapter 9, firms with market power charge a markup over cost, which lowers the real wage, and the medium-run equilibrium has less employment than a perfectly competitive economy would have. The note's own explanation is exactly this: some inefficiency, for instance imperfect competition among firms, depresses output in the medium-run equilibrium, so society would really be better off with more output.

The note immediately asks the obvious question: if monopoly power is the problem, why not fix it directly, for example with competition policy, instead of using monetary policy? The answer in the model is simply that the central bank "takes upon itself" the job. Keep that question in mind. Section 15.6 shows that the whole inflation bias disappears when $k = 1$, so the cleanest cure is to give the central bank a target it can actually reach.

### Putting the constraint into the objective

To keep the algebra short, the note sets $\pi^\ast = 0$. (Section 15.6 and Exercise 6 show that nothing important depends on this; a footnote in the note makes the same point and adds that the level of $\pi^\ast$ matters only once we worry about the zero lower bound, which is Section 15.9.) It is also convenient to name the gap between the bank's output target and the natural level:

$$
K = (k - 1)\,y_n > 0 .
$$

$K$ is how much more output the central bank would like, in the same units as $y$. Now substitute the Phillips curve into the loss. Since $y - k y_n = y_n + b(\pi - \pi^e) - k y_n = b(\pi - \pi^e) - (k-1)y_n$,

$$
L(\pi;\ \pi^e) = \tfrac12\Big[a\,\pi^2 + \big(b\,(\pi - \pi^e) - K\big)^2\Big] .
$$

The note writes the bracket as $(1 - k)y_n + b(\pi - \pi^e)$; it is the same expression. Read the formula carefully, because the notation $L(\pi;\ \pi^e)$ already contains the main idea of the chapter. The loss depends on two inflation rates: the one the bank chooses, $\pi$, and the one the private sector expected, $\pi^e$. Who chooses what, and in which order, will decide the outcome.

### Picturing the trade-off

It helps to see the loss in the $(y, \pi)$ plane before doing any calculus. With $\pi^\ast = 0$, the set of points with a given loss $L_0$ satisfies

$$
a\,\pi^2 + (y - k y_n)^2 = 2L_0 .
$$

That is an ellipse centred at the bank's **bliss point** $(k y_n, 0)$: output at its target and inflation at its target. Its half-width in the $y$ direction is $\sqrt{2L_0}$ and its half-height in the $\pi$ direction is $\sqrt{2L_0/a}$. When $a = 1$ the ellipses are circles; a larger $a$ squashes them vertically, because then a given loss tolerates less inflation. Smaller ellipses mean smaller losses.

The Phillips curve, for a given $\pi^e$, is a straight line $\pi = \pi^e + (y - y_n)/b$ with slope $1/b$, crossing the level $\pi = \pi^e$ at $y = y_n$. Higher expected inflation shifts the whole line up by the same amount. The central bank can only pick points on the line that expectations have handed it. Its best choice is the point of the line that touches the smallest possible ellipse, a point of **tangency**.

We will use one baseline economy throughout the chapter:

$$
y_n = 100, \qquad k = 1.06, \qquad a = 2, \qquad b = 1, \qquad \pi^\ast = 0 .
$$

Then $K = 6$: the bank would like output 6 units (6 percent) above its natural level, and one point of surprise inflation raises output by one unit. Inflation is measured in percentage points.

> **Worked example 15.1: losses at four points**
>
> In the baseline, $L = \tfrac12[2\pi^2 + (y - 106)^2]$.
>
> At $(y, \pi) = (100, 0)$: $L = \tfrac12[0 + 36] = 18$.
>
> At $(102, 2)$: $L = \tfrac12[2\cdot 4 + 16] = \tfrac12\cdot 24 = 12$.
>
> At $(100, 3)$: $L = \tfrac12[2\cdot 9 + 36] = \tfrac12\cdot 54 = 27$.
>
> At $(101, 1)$: $L = \tfrac12[2\cdot 1 + 25] = 13.5$.
>
> If expectations are $\pi^e = 0$, the Phillips curve is $y = 100 + \pi$, and three of these points lie on it: $(100, 0)$, $(101, 1)$ and $(102, 2)$. Moving along the line from zero inflation, the loss first falls (18, then 13.5, then 12). Section 15.3 shows that 12 is the smallest value the line reaches. The fourth point, $(100, 3)$, lies on a different Phillips curve, the one for $\pi^e = 3$; we will meet it again as the equilibrium.

The figure shows the baseline geometry. The three ellipses are the iso-loss curves with losses 12, 18 and 27, all centred on the bliss point $(106, 0)$. The lower straight line is the Phillips curve when people expect zero inflation, the upper one when they expect 3 percent. Notice that the lower line touches the loss-12 ellipse at $(102, 2)$ and cuts through the loss-18 ellipse at $(100, 0)$. Cutting through means that moving along the line from $(100, 0)$ in the right direction leads inside the ellipse, to smaller losses.

<!-- visual:f15-1 -->

## 15.3 Discretion: the best response to given expectations

### Choosing after expectations are set

Suppose wage contracts have been signed on the basis of some expected inflation $\pi^e$. They now cannot be changed for a while. The central bank, free to act, chooses the inflation rate that minimises $L(\pi;\ \pi^e)$ with $\pi^e$ held fixed. The note calls this the **discretionary** solution and marks it with a superscript $D$: the bank does not commit to any particular inflation rate in advance; it "freely chooses" once expectations have been set.

The loss is a quadratic in $\pi$, so we differentiate with respect to $\pi$, treating $\pi^e$ as a constant (that is exactly what "taking expectations as given" means mathematically). By the chain rule, the derivative of $\tfrac12\big(b(\pi - \pi^e) - K\big)^2$ is $\big(b(\pi - \pi^e) - K\big)\cdot b$, so

$$
\frac{\partial L}{\partial \pi} = a\,\pi + b\,\big[b\,(\pi - \pi^e) - K\big] .
$$

Set this to zero and collect the terms in $\pi$:

$$
a\,\pi + b^2\pi - b^2\pi^e - bK = 0
\quad\Longrightarrow\quad
(a + b^2)\,\pi = b^2\pi^e + bK .
$$

Is this point a minimum? The second derivative is $\partial^2 L/\partial\pi^2 = a + b^2$, which is positive because $a > 0$. A quadratic with positive leading coefficient is a U-shaped parabola, so the stationary point is its unique global minimum.

> **Theorem 15.1 (the central bank's best response)**
>
> For given expected inflation $\pi^e$, the inflation rate that minimises $L(\pi;\ \pi^e)$ is
>
> $\pi^D(\pi^e) = \dfrac{b}{a + b^2}\,\big[b\,\pi^e + K\big], \qquad K = (k - 1)\,y_n$.
>
> It is unique. It rises with $\pi^e$ with slope $b^2/(a + b^2)$, which lies strictly between 0 and 1.

**Proof.** Dividing $(a + b^2)\pi = b^2\pi^e + bK$ by $a + b^2 > 0$ gives the formula, and the positive second derivative shows it is the unique minimiser. The slope with respect to $\pi^e$ is the coefficient $b^2/(a + b^2)$; since $a > 0$, the denominator is larger than the numerator, and both are positive. ∎

This formula is called the central bank's **reaction function** or **best response**: it tells us what the bank does for every possible value of expectations. Two features will matter. First, even when $\pi^e = 0$, the bank picks positive inflation, because $K > 0$. Second, if people expect more inflation, the bank delivers more, but less than one-for-one. Why less? If the bank matched expectations exactly, there would be no surprise and no output gain; to keep some output gain it inflates a bit, but each extra point of inflation also costs $a\pi$ on the inflation side, so it does not go all the way.

### The case of zero expected inflation

The note works out the case $\pi^e = 0$, which is what happens if workers believed an announcement of zero inflation. Then

$$
\pi^D = \frac{b\,K}{a + b^2} = \frac{b}{a + b^2}\,(k - 1)\,y_n > 0 .
$$

Output follows from the Phillips curve:

$$
y^D = y_n + b\,\pi^D = y_n + \frac{b^2 (k - 1)\,y_n}{a + b^2}
= y_n\,\frac{(a + b^2) + (k - 1)\,b^2}{a + b^2}
= \frac{a + k\,b^2}{a + b^2}\,y_n .
$$

Since $k > 1$, the numerator $a + kb^2$ is larger than $a + b^2$, so $y^D > y_n$. And since $a > 0$, $(a + kb^2) < k(a + b^2) = ka + kb^2$, so $y^D < k y_n$. Output lies strictly between its natural level and the bank's target, exactly as the note says: the bank "pays a cost in terms of inflation" and "gains something in terms of output".

For the loss, first compute the output miss:

$$
y^D - k y_n = b\,\pi^D - K = \frac{b^2 K}{a + b^2} - K = \frac{b^2 K - (a + b^2)K}{a + b^2} = -\frac{a\,K}{a + b^2} .
$$

Then

$$
L^D = \tfrac12\Big[a\,\frac{b^2K^2}{(a + b^2)^2} + \frac{a^2K^2}{(a + b^2)^2}\Big]
= \tfrac12\,\frac{aK^2\,(b^2 + a)}{(a + b^2)^2}
= \tfrac12\,\frac{a}{a + b^2}\,K^2 .
$$

> **Warning: the factor one half**
>
> The course note writes $L^D = (k - 1)^2 y_n^2\, a/(a + b^2)$ and similarly for the other two losses, without the $\tfrac12$ that appears in its loss function. The note simply drops the common factor. Because all three losses are multiplied by the same $\tfrac12$, their ordering, which is all the argument uses, is unaffected. In this chapter every loss keeps the $\tfrac12$, so our numbers are exactly half of what the note's formulas would give.

> **Worked example 15.2: discretion in the baseline**
>
> With $a = 2$, $b = 1$, $K = 6$ the best response is $\pi^D(\pi^e) = \tfrac{1}{3}(\pi^e + 6)$.
>
> If workers expect zero inflation: $\pi^D = 6/3 = 2$ percent. Output is $y^D = 100 + 1\cdot 2 = 102$; the formula gives the same, $(2 + 1.06)/3 \cdot 100 = 3.06/3\cdot 100 = 102$. The loss is $L^D = \tfrac12 \cdot \tfrac{2}{3}\cdot 36 = 12$, which agrees with Worked example 15.1.
>
> Tangency check. On the ellipse $2\pi^2 + (y - 106)^2 = 2L$, the slope is $d\pi/dy = -(y - 106)/(2\pi)$ (differentiate implicitly: $4\pi\,d\pi + 2(y - 106)\,dy = 0$). At $(102, 2)$ this is $-(-4)/4 = 1$, which equals the slope $1/b = 1$ of the Phillips line. The line touches the ellipse there.
>
> Sanity check by brute force: on the line $y = 100 + \pi$, $L = \tfrac12[2\pi^2 + (\pi - 6)^2]$. At $\pi = 1.9$: $\tfrac12[7.22 + 16.81] = 12.015$. At $\pi = 2.1$: $\tfrac12[8.82 + 15.21] = 12.015$. Both are slightly above 12, as they should be on either side of the minimum.

The tangency check generalises. In the $(y, \pi)$ plane the condition $\partial L/\partial\pi = 0$ says $a\pi = b(k y_n - y)$: inflation, weighted by $a$, balances the output shortfall from target, weighted by $b$. This is the geometric statement that the iso-loss ellipse and the Phillips line have the same slope.

### Why the discretionary outcome cannot last

The note is blunt about the discretionary solution with $\pi^e = 0$: "it is not an equilibrium because the private sector is fooled". Workers expected 0 and got 2 percent. Their real wages are lower than they bargained for, which is exactly why firms hired more and output rose. But nobody is fooled this way twice. Next time contracts are signed, workers will ask themselves what inflation the central bank will *actually* choose, rather than what it announces. That question leads to the rational expectations equilibrium.

## 15.4 Rational expectations: the equilibrium with an inflation bias

### Expectations that are not fooled

Under **rational expectations** the private sector forms its expectations knowing the model, including the central bank's reaction function. Workers know that whatever $\pi^e$ they settle on, the bank will respond with $\pi^D(\pi^e)$. The only expectation that will not turn out wrong is one that the bank's response confirms:

$$
\pi^e = \pi^D(\pi^e) .
$$

A value with this property is a **fixed point** of the reaction function. The note calls the resulting outcome the rational expectations equilibrium, "a solution in which $\pi = \pi^e$".

> **Theorem 15.2 (the rational expectations equilibrium)**
>
> The equation $\pi^e = \pi^D(\pi^e)$ has exactly one solution,
>
> $\pi^{RE} = \pi^{e}_{RE} = \dfrac{b}{a}\,(k - 1)\,y_n = \dfrac{bK}{a}$.
>
> In this equilibrium output equals its natural level, $y^{RE} = y_n$, and the loss is $L^{RE} = \tfrac12\,\dfrac{a + b^2}{a}\,K^2$.

**Proof.** Write $\pi$ for the common value of $\pi$ and $\pi^e$. The fixed-point condition is $(a + b^2)\pi = b^2\pi + bK$. Subtracting $b^2\pi$ from both sides leaves $a\pi = bK$, so $\pi = bK/a$; since $a > 0$ this is the only solution. Output: with $\pi = \pi^e$ the Phillips curve gives $y = y_n + b\cdot 0 = y_n$. Loss: the output miss is $y_n - k y_n = -K$, so $L^{RE} = \tfrac12\big[a(bK/a)^2 + K^2\big] = \tfrac12\big[b^2K^2/a + K^2\big] = \tfrac12 K^2 (b^2 + a)/a$. ∎

Notice what the proof does *not* need. We never had to say how people learn the model, or whether wages are set once or many times. The fixed point is defined by consistency alone: a forecast that the forecasted behaviour confirms.

There is a second way to see why the fixed point is unique, and it is worth having because it is geometric. Plot the reaction function $\pi^D(\pi^e)$ against $\pi^e$, together with the 45-degree line $\pi = \pi^e$. The reaction function is a straight line with intercept $bK/(a + b^2) > 0$ and slope $b^2/(a + b^2) < 1$. It starts above the 45-degree line and rises more slowly, so it crosses it exactly once. The crossing point is the equilibrium.

> **Worked example 15.3: the equilibrium of the baseline**
>
> The reaction function is $\pi^D(\pi^e) = (\pi^e + 6)/3$. The fixed point solves $\pi = (\pi + 6)/3$, so $3\pi = \pi + 6$ and $\pi = 3$. The formula agrees: $bK/a = 6/2 = 3$ percent.
>
> Output is $y^{RE} = 100$. The loss is $L^{RE} = \tfrac12 \cdot \tfrac{2 + 1}{2}\cdot 36 = 27$, matching the point $(100, 3)$ of Worked example 15.1.
>
> Check that it is a best response: when $\pi^e = 3$, the bank's best choice is $(3 + 6)/3 = 3$. It has no reason to deviate, and workers' forecast is right. On the Phillips line for $\pi^e = 3$, $y = 97 + \pi$, the tangency condition $a\pi = b(106 - y)$ reads $2\cdot 3 = 1\cdot(106 - 100) = 6$. It holds.

### The inflation bias

Compare the equilibrium with what the central bank would like. Its inflation target is $\pi^\ast = 0$, and in equilibrium it gets $bK/a = 3$ percent. Its output target is $106$, and in equilibrium it gets $100$, the natural level, exactly what it would get with zero inflation. The extra inflation buys nothing. The difference

$$
\pi^{RE} - \pi^\ast = \frac{b}{a}\,(k - 1)\,y_n
$$

is called the **inflation bias**. The note's closing sentence in its opening paragraph names the cause: "it is precisely this incentive", the wish to keep $y$ above $y_n$, "that creates an inflationary bias".

The formula tells us how large the bias is:

- It is proportional to $K = (k - 1)y_n$, the size of the temptation. No temptation ($k = 1$), no bias.
- It falls with $a$. A central bank that weighs inflation heavily is less tempted to inflate. This is the seed of the idea, studied by Kenneth Rogoff in 1985 (beyond the course), of appointing a "conservative" central banker who cares about inflation more than society does.
- It rises with $b$. If surprise inflation buys a lot of output, the temptation to surprise is strong, and so must be the inflation people expect before the bank stops wanting to surprise them.

### Why the equilibrium inflation rate stops the temptation

Here is the economics behind the algebra. At $\pi^e = 0$, one more point of surprise inflation costs very little on the inflation side (the marginal cost $a\pi$ is zero at $\pi = 0$) and gains output that the bank values. So the bank inflates. Inflation stops being tempting only when it is so high that the marginal cost of one more point, $a\pi$, equals the marginal benefit of the extra output, $bK$ (at $y = y_n$ the output miss is $K$, and one more point of surprise reduces it by $b$). That balance is $a\pi = bK$, exactly the equilibrium condition. Rational workers expect precisely that much inflation, so the surprise never comes.

### A vertical Phillips curve

There is another way to state the result, and the course uses it in its 2014 Exam 3. When expectations always equal actual inflation, the Phillips curve $y = y_n + b(\pi - \pi^e)$ gives $y = y_n$ *whatever* the inflation rate. Plotted in the $(y, \pi)$ plane, the set of outcomes the economy can actually reach is a vertical line at $y = y_n$. The exam solution says it directly: with endogenous expectations the Phillips curve is vertical and the central bank "can no longer choose output". All the bank can choose is where on the vertical line to sit, that is, the inflation rate.

Look at the baseline figure again. The equilibrium $(100, 3)$ and the zero-inflation point $(100, 0)$ both lie on the vertical line $y = 100$. Society would clearly prefer the lower one. The question for Section 15.5 is why the central bank cannot simply pick it.

### Learning the equilibrium (beyond the course)

Rational expectations is an equilibrium concept, not a story about how people get there. A simple story, not in the course, is that each round of wage setting uses the inflation the bank would choose given the *previous* round's expectations: $\pi^e_{n+1} = \pi^D(\pi^e_n)$. In the baseline, starting from a believed announcement $\pi^e_0 = 0$,

$$
\pi^e_1 = \frac{0 + 6}{3} = 2, \quad
\pi^e_2 = \frac{2 + 6}{3} = \frac{8}{3} \approx 2.667, \quad
\pi^e_3 = \frac{8/3 + 6}{3} = \frac{26}{9} \approx 2.889, \quad
\pi^e_4 = \frac{80}{27} \approx 2.963 .
$$

The distance from the equilibrium 3 is $3, 1, \tfrac13, \tfrac19, \tfrac{1}{27}$: it shrinks by the factor $b^2/(a + b^2) = \tfrac13$ at every round. In general, subtracting the fixed-point equation $\pi^{RE} = \pi^D(\pi^{RE})$ from $\pi^e_{n+1} = \pi^D(\pi^e_n)$ and using linearity,

$$
\pi^e_{n+1} - \pi^{RE} = \frac{b^2}{a + b^2}\,\big(\pi^e_n - \pi^{RE}\big) ,
$$

so the gap after $n$ rounds is $\big(b^2/(a + b^2)\big)^n$ times the initial gap, which goes to zero because the ratio is less than 1. The slope condition of Theorem 15.1 is exactly what makes this learning process converge. Each round the bank surprises people a little less, and output gains fade away while inflation climbs to its biased equilibrium. The figure shows the reaction function, the 45-degree line and this staircase.

<!-- visual:f15-2 -->

## 15.5 Commitment and time inconsistency

### The commitment solution

Now imagine a central bank that can make a binding promise. It announces $\pi = \pi^\ast = 0$ and, crucially, it *cannot* change inflation after expectations have been set. The note calls this the **commitment** solution, superscript $C$. Because the promise is binding, believing it is rational, so $\pi^e = 0$, and the Phillips curve gives

$$
\pi^C = \pi^e = 0, \qquad y^C = y_n, \qquad L^C = \tfrac12\big[a\cdot 0 + (y_n - k y_n)^2\big] = \tfrac12\,K^2 = \tfrac12\,(k - 1)^2 y_n^2 .
$$

Commitment gets the same output as the rational expectations equilibrium, $y_n$, but without the inflation. In the baseline, $L^C = \tfrac12\cdot 36 = 18$, compared with $L^{RE} = 27$.

Is zero the best inflation rate to commit to? Problem Set 5 asks exactly this, and its solution answers yes: committing to any other inflation rate would only raise the loss. The reason is the vertical Phillips curve of Section 15.4. If the commitment to some rate $\bar\pi$ is believed, then $\pi^e = \bar\pi$, output is $y_n$ whatever $\bar\pi$ is, and the loss $\tfrac12[a\bar\pi^2 + K^2]$ is smallest at $\bar\pi = 0$. Among all outcomes with correct expectations, commitment to the target is the best one.

### The ordering of the three losses

> **Theorem 15.3 (ordering of losses)**
>
> If $a > 0$, $b > 0$, $y_n > 0$ and $k > 1$ (so that $K = (k-1)y_n > 0$), then $L^D < L^C < L^{RE}$. More precisely,
>
> $L^D = \dfrac{a}{a + b^2}\,L^C, \qquad L^{RE} = \dfrac{a + b^2}{a}\,L^C, \qquad L^C = \tfrac12\,(k - 1)^2y_n^2$.

**Proof.** The three formulas were derived in Sections 15.3 to 15.5: $L^D = \tfrac12\,aK^2/(a + b^2)$, $L^C = \tfrac12 K^2$ and $L^{RE} = \tfrac12 K^2 (a + b^2)/a$. Dividing the first and the third by $L^C$ gives the two ratios. Because $b > 0$, we have $a < a + b^2$, so the first ratio is less than 1 and the second is greater than 1. Because $k > 1$ and $y_n > 0$, $K > 0$ and so $L^C > 0$, so multiplying the inequalities $a/(a + b^2) < 1 < (a + b^2)/a$ by the positive number $L^C$ preserves them. ∎

The note sums up the result in one line: $L^{RE} > L^C > L^D$. In the baseline the three losses are 27, 18 and 12. Two differences are worth memorising (Exercise 5 asks you to prove them):

$$
L^C - L^D = \tfrac12\,\frac{b^2}{a + b^2}\,K^2, \qquad
L^{RE} - L^C = \tfrac12\,\frac{b^2}{a}\,K^2 .
$$

In the baseline these are $\tfrac12\cdot\tfrac13\cdot 36 = 6$ and $\tfrac12\cdot\tfrac12\cdot 36 = 9$.

### Time inconsistency

Here is the twist. The discretionary loss $L^D$ is the *smallest* of the three. So suppose the central bank has announced zero inflation and workers have believed it. Contracts are signed with $\pi^e = 0$. Now the bank looks at its options. Keeping the promise gives $L^C = 18$. Breaking it, and choosing its best response $\pi^D(0) = 2$, gives $L^D = 12$. Breaking the promise is better, and not just for the bank: the loss function is society's welfare criterion, so, as the note puts it, by reneging the central bank would "make everyone better off" *at that moment*.

A plan with this property is called **time inconsistent**: it is optimal when announced but no longer optimal when the time comes to carry it out, even though nothing unexpected has happened in between. The only thing that changed is that expectations were set. The note's conclusion follows immediately: neither $\pi^D$ nor $\pi^C$ is an equilibrium, and the only equilibrium is the rational expectations one. Commitment is not an equilibrium because the bank wants to break it; discretion with $\pi^e = 0$ is not an equilibrium because it requires workers to be fooled.

So the economy ends up at the worst of the three outcomes. Everybody understands that the promise will be broken, expectations rise to the level at which the bank no longer wants to surprise, and society bears $L^{RE} = 27$ instead of the $L^C = 18$ that a credible promise would deliver. The gain the bank would get from surprising people, $L^C - L^D = 6$, is never collected, and the attempt costs $L^{RE} - L^C = 9$.

> **Key idea: time inconsistency**
>
> A plan is time inconsistent if the decision maker would want to abandon it once others have acted on it. Zero inflation is time inconsistent for a central bank with $k > 1$: once expectations are set at zero, surprise inflation lowers its loss. Forward-looking people anticipate this, so the promise is not believed, and the outcome is higher inflation with no extra output.

### The course's summary table

The 14.02 lecture on the crisis opens with a one-slide summary of the argument, arranged by what workers expect and what the central bank does. The table below reproduces its structure. The last row's first cell is not on the slide; we add it so that every combination is filled in.

| Workers expect | Central bank sets $\pi = 0$ | Central bank sets its best response $\pi^D$ |
|---|---|---|
| $\pi^e = 0$ | Commitment ("cooperative") solution: $y = y_n$, $L = L^C$ | Discretion: $y_n < y < k y_n$, $L = L^D$ |
| $\pi^e = \pi^{RE}$ | (added) $y = y_n - b\,\pi^{RE} < y_n$, the largest loss | Rational expectations equilibrium: $y = y_n$, $L = L^{RE}$ |

In the baseline, the four losses are $L^C = 18$, $L^D = 12$, $L^{RE} = 27$ and, for the added cell, $y = 97$ and $L = \tfrac12[0 + (97 - 106)^2] = 40.5$. Read across each row. Whatever workers expect, the central bank's loss is lower in the right-hand column: 12 < 18 in the top row and 27 < 40.5 in the bottom row. Read down the right-hand column: if the bank always plays its best response, workers are right only in the bottom row. The economy lands in the bottom right cell, the worst cell that anybody would actually choose.

The note remarks in a footnote that you will recognise this as a manifestation of the **prisoner's dilemma** of game theory. The resemblance is this: each side behaves sensibly given what the other does, and the result is worse for everybody than an outcome both would prefer (the top left cell), which cannot be reached because it is not stable. The analogy is not exact: in a textbook prisoner's dilemma both players are tempted to defect, whereas here workers simply want to forecast correctly and only the central bank is tempted. What carries over is the lesson that individually rational choices can produce a collectively bad outcome unless someone can commit.

### Problem Set 5's version

Problem Set 5 (Question 4) asks the same questions with a slightly different way of writing the output target. Its loss is $\tfrac12\big[a\pi^2 + (Y - Y_n - \Delta)^2\big]$, where we write $\Delta > 0$ for the constant by which the target exceeds the natural level, and its Phillips curve is $Y = Y_n + b(\pi - \pi^e)$. This is our model with $K = \Delta$: the target is written as "natural level plus a constant" instead of "$k$ times the natural level". The problem set's three parts are the three solutions of this chapter.

> **Worked example 15.4: Problem Set 5 with numbers**
>
> Take $a = 4$, $b = 2$, $\Delta = 3$.
>
> **(a) Full commitment to zero inflation.** Then $\pi^e = 0$ and $Y = Y_n$, so $L = \tfrac12[0 + (-3)^2] = 4.5$. This equals the problem set's answer $\tfrac12\Delta^2$.
>
> **(b) No credibility, rational expectations.** The first-order condition with $\pi^e$ taken as given is $a\pi + b^2(\pi - \pi^e) - b\Delta = 0$. Imposing $\pi = \pi^e$ kills the middle term: $a\pi = b\Delta$, so $\pi = b\Delta/a = 6/4 = 1.5$. Output is $Y_n$ and $L = \tfrac12[4\cdot 2.25 + 9] = \tfrac12\cdot 18 = 9$. The formula $\tfrac12(b^2/a + 1)\Delta^2 = \tfrac12(1 + 1)\cdot 9 = 9$ agrees. The loss is twice the commitment loss.
>
> **(c) Temptation to deviate from (a).** With $\pi^e = 0$ fixed, the first-order condition becomes $(a + b^2)\pi = b\Delta$, so $\pi = 6/8 = 0.75$. Output rises to $Y_n + 2\cdot 0.75 = Y_n + 1.5$. The loss is $\tfrac12[4\cdot 0.5625 + (1.5 - 3)^2] = \tfrac12[2.25 + 2.25] = 2.25$, which agrees with $\tfrac12\Delta^2 a/(a + b^2) = \tfrac12\cdot 9\cdot\tfrac48 = 2.25$. Since $2.25 < 4.5$, the bank wants to deviate: commitment is time inconsistent.

### Two meanings of "the central bank takes expectations into account"

One subtle point causes more confusion than anything else in this topic, and the course's own exam questions use both versions, so it is worth being precise.

In the **discretionary** problem and in the **rational expectations equilibrium**, the central bank minimises its loss *taking $\pi^e$ as given*. It knows that expectations will turn out to equal its choice in equilibrium, but it cannot affect them by its choice, because they were fixed before it moved. Mathematically, we differentiate with $\pi^e$ held constant and only *afterwards* impose $\pi^e = \pi$. That gives the inflation bias.

In the **commitment** problem the bank chooses inflation *before* expectations are formed, and expectations follow its choice one-for-one: $\pi^e = \pi$. Mathematically, we substitute $\pi^e = \pi$ *first* and then differentiate. Output drops out ($y = y_n$ for every $\pi$), the Phillips curve is vertical, and the bank picks its inflation target.

The 2014 Exam 3 (part f of its long question) asks what happens if the private sector expects $\pi^e_t = \pi_t$ "and the central bank internalizes this expectation". Its solution substitutes first: with endogenous expectations the Phillips curve is vertical, output is fixed at the natural level, and the bank chooses $\pi = \pi^\ast$. That is the commitment calculation. The phrase "rational expectations equilibrium" in the note, by contrast, means the substitute-afterwards calculation. Whenever you meet a problem of this kind, ask: *does the central bank move before or after expectations are set?* The order of moves, not the arithmetic, decides the answer.

The interactive figure lets you explore all of this at once. It draws the iso-loss ellipses and the Phillips line for any expected inflation you choose, marks the discretionary best response to that expectation, the commitment point and the rational expectations equilibrium, and reports the three losses. Start at the baseline and slide $\pi^e$ from 0 upwards: the best-response point climbs along with the Phillips line, and when $\pi^e$ reaches 3 it lands exactly on the equilibrium, where expectations and choice agree. Then make $a$ large and watch the equilibrium slide down towards the commitment point; set the output-target gap $K$ to zero and all three points coincide.

<!-- visual:i15-1 -->

## 15.6 Tying the central bank's hands

### A mandate that removes the temptation

If commitment is valuable but time inconsistent, can society make it binding? The note's answer is to **tie the hands** of the central bank, limiting its discretion. For instance, the law, or even the constitution, could say that the central bank must care only about inflation, that is, minimise

$$
L = \tfrac12\,(\pi - \pi^\ast)^2 .
$$

With this loss the only solution is $\pi = \pi^\ast$, whatever expectations are. There is no output term, so there is no gain from surprising anyone, so there is no temptation, so a promise of $\pi^\ast$ is credible. The outcome is the commitment outcome, $\pi = \pi^e = \pi^\ast$ and $y = y_n$, reached without any commitment technology.

Mathematically, the inflation-only loss is the limit $a \to \infty$ of our loss function (divide $L$ by $a$ and let $a$ grow; the output term's weight $1/a$ goes to zero). The inflation bias $bK/a$ goes to zero in this limit.

The note points out that this is in fact what the statutes of many central banks say, naming the European Central Bank, the Swedish Riksbank, and the central banks of Norway, Australia and New Zealand. The US Federal Reserve is different. The law that created it, the Federal Reserve Act of 1913, as later amended, asks it to care about both inflation and output fluctuations. The note writes the Fed's loss as

$$
L = \tfrac12\Big[a\,(\pi - \pi^\ast)^2 + (y - y_n)^2\Big] .
$$

Look closely at the output target: it is $y_n$, not $k y_n$. That detail turns out to be decisive.

### What really causes the bias

To see why, redo the analysis with a general inflation target $\pi^\ast$ (no longer set to zero) and a general output target $k y_n$.

> **Theorem 15.4 (the bias comes from the output target, not from caring about output)**
>
> With loss $\tfrac12[a(\pi - \pi^\ast)^2 + (y - k y_n)^2]$, Phillips curve $y = y_n + b(\pi - \pi^e)$, $a > 0$ and $b > 0$:
>
> (a) the best response to $\pi^e$ is $\pi^D(\pi^e) = \dfrac{a\pi^\ast + b^2\pi^e + bK}{a + b^2}$, with $K = (k - 1)y_n$;
>
> (b) the rational expectations equilibrium is $\pi^{RE} = \pi^\ast + \dfrac{bK}{a}$, with $y^{RE} = y_n$;
>
> (c) in particular there is no inflation bias, $\pi^{RE} = \pi^\ast$, if and only if $k = 1$.

**Proof.** (a) Substituting the Phillips curve, $L = \tfrac12[a(\pi - \pi^\ast)^2 + (b(\pi - \pi^e) - K)^2]$. The derivative with respect to $\pi$, holding $\pi^e$ fixed, is $a(\pi - \pi^\ast) + b[b(\pi - \pi^e) - K]$. Setting it to zero gives $(a + b^2)\pi = a\pi^\ast + b^2\pi^e + bK$, and the second derivative $a + b^2$ is positive. (b) Imposing $\pi^e = \pi$: $(a + b^2)\pi = a\pi^\ast + b^2\pi + bK$, so $a\pi = a\pi^\ast + bK$ and $\pi = \pi^\ast + bK/a$. With $\pi = \pi^e$ the Phillips curve gives $y = y_n$. (c) Since $a, b > 0$ and $y_n > 0$, $bK/a = b(k - 1)y_n/a$ is zero exactly when $k = 1$. ∎

So a central bank with the Fed's loss function, which cares about output but aims at the natural level, has no inflation bias in this model. Caring about output is not the problem; *aiming at an output level the economy cannot sustain* is. Two consequences follow.

First, the level of $\pi^\ast$ only shifts everything up or down: the bias $bK/a$ is added to whatever target is chosen. This is the note's remark that the conclusion "holds for any inflation target", not only for zero.

Second, a single inflation mandate is one cure but not the only one. Another is to make sure the central bank's idea of desirable output is the natural level, leaving the inefficiency that depresses $y_n$ to other policies, such as competition policy, just as the note's footnote suggests.

> **Warning: what tying hands costs**
>
> In this model, nothing ever surprises the economy, so a central bank that ignores output loses nothing. In a world with shocks it would. If something pushes expectations or costs away from target, an inflation-only bank would keep inflation at target whatever happens to output, even if a small, temporary inflation overshoot could prevent a deep recession. Section 15.8 shows this trade-off with numbers. Kenneth Rogoff's 1985 analysis (beyond the course) shows that the best compromise is usually a central banker who is *more* inflation-averse than society but not infinitely so.

## 15.7 When the optimal inflation rate is positive

The 2014 Exam 3 contains a long question that puts the whole apparatus together with the labour-market model of Chapters 9 and 11. It is worth working through, both because it shows where the Phillips curve's parameter $b$ comes from and because it contains a trap.

### The set-up

The central bank minimises

$$
L_t = (\pi_t - \pi^\ast)^2 + (Y_t - Y^\ast)^2, \qquad \pi^\ast > 0, \qquad Y^\ast = Y_n .
$$

Two differences from the note: there is no factor $\tfrac12$ and no weight $a$ (equivalently, $a = 1$ and the loss is doubled, which changes no decision), and the output target is the natural level, so $k = 1$. The inflation target is positive, which the exam asks students to justify; Section 15.9 gives the reasons.

Aggregate supply is the exponential form of Chapter 11, $P_t = P^e_t\,e^{z - \alpha u_t}(1 + m)$, where $m$ is the markup, $z$ the catch-all labour-market variable and $\alpha > 0$ the sensitivity of wages to unemployment. Output equals employment, $Y_t = N_t$, and the labour force $A$ is fixed, so $Y_t = (1 - u_t)A$.

### The natural level and the Phillips curve

The natural level of output is reached when $P_t = P^e_t$. Then $1 = e^{z - \alpha u_n}(1 + m)$; taking logarithms, $0 = z - \alpha u_n + \ln(1 + m)$, so $u_n = (\ln(1 + m) + z)/\alpha$. Using $\ln(1 + m) \approx m$ for small $m$ (the exam allows either form),

$$
Y_n = (1 - u_n)\,A = \Big(1 - \frac{m + z}{\alpha}\Big)A .
$$

A larger labour force raises the natural level of output proportionally.

For the Phillips curve, take logarithms of the AS relation and subtract $\ln P_{t-1}$ from both sides:

$$
\ln\frac{P_t}{P_{t-1}} = \ln\frac{P^e_t}{P_{t-1}} + z - \alpha u_t + \ln(1 + m) .
$$

For small inflation rates, $\ln(P_t/P_{t-1}) = \ln(1 + \pi_t) \approx \pi_t$, and similarly for expected inflation, so $\pi_t = \pi^e_t + m + z - \alpha u_t$. Now replace unemployment by output, $u_t = 1 - Y_t/A$:

$$
\pi_t = \pi^e_t + m + z - \alpha + \frac{\alpha}{A}\,Y_t
= \pi^e_t + \frac{\alpha}{A}\Big(Y_t - \Big(1 - \frac{m + z}{\alpha}\Big)A\Big)
= \pi^e_t + \frac{\alpha}{A}\,(Y_t - Y_n) .
$$

This is the note's Phillips curve $\pi = \pi^e + \beta(y - y_n)$ with slope $\beta = \alpha/A$, or $y = y_n + b(\pi - \pi^e)$ with $b = A/\alpha$. The parameter $b$ is large when the labour force is large or when wages respond only weakly to unemployment.

### The central bank facing zero expected inflation

Part d of the question supposes the private sector expects $\pi^e_t = 0$ and the central bank takes this as given. Substituting $Y_t - Y_n = (A/\alpha)\pi_t$,

$$
L = (\pi - \pi^\ast)^2 + \Big(\frac{A}{\alpha}\Big)^2\pi^2 .
$$

The derivative is $2(\pi - \pi^\ast) + 2(A/\alpha)^2\pi$. Setting it to zero and multiplying by $\alpha^2/2$:

$$
\alpha^2(\pi - \pi^\ast) + A^2\pi = 0
\quad\Longrightarrow\quad
\pi = \frac{\alpha^2\,\pi^\ast}{\alpha^2 + A^2}, \qquad
Y = Y_n + \frac{A}{\alpha}\,\pi = Y_n + \frac{\alpha A\,\pi^\ast}{\alpha^2 + A^2} .
$$

> **Warning: the posted answer key for this part**
>
> The exam's posted solution gives $\pi_t = \alpha\pi^\ast/(A + \alpha)$ and $Y_t = Y_n + A\pi^\ast/(A + \alpha)$. That point lies on the Phillips curve but is not the minimum of the loss unless $\alpha = A$: its first-order condition would require $\pi - \pi^\ast = -(Y - Y_n)$, whereas tangency with a Phillips line of slope $\alpha/A$ requires $\alpha(\pi - \pi^\ast) = -A\,(Y - Y_n)$. The direct derivation above, which Worked example 15.5 checks numerically, is the correct one.

> **Worked example 15.5: positive optimal inflation**
>
> Take $\alpha = 1$, $A = 2$, $\pi^\ast = 3$. The Phillips curve with $\pi^e = 0$ is $Y - Y_n = 2\pi$.
>
> Optimum: $\pi = 1\cdot 3/(1 + 4) = 0.6$, and $Y - Y_n = 2\cdot 0.6 = 1.2$. Loss: $(0.6 - 3)^2 + 1.2^2 = 5.76 + 1.44 = 7.2$.
>
> The key's point: $\pi = 3/3 = 1$, $Y - Y_n = 2$, loss $(1 - 3)^2 + 2^2 = 8$. That is larger than 7.2, so it is not the optimum.
>
> Brute-force check: at $\pi = 0.5$, the loss is $6.25 + 1 = 7.25$; at $\pi = 0.7$ it is $5.29 + 1.96 = 7.25$. Both exceed 7.2.

Notice something new: the bank chooses inflation *below* its target. With expectations at zero, reaching $\pi^\ast = 3$ would mean a large surprise and output 6 above its natural level, which this bank, aiming at $Y_n$, does not want. It compromises: some inflation, some output overshoot. This is the mirror image of the inflation bias, and it occurs because expectations are below target, not because the bank aims too high.

### What changes when expectations adjust

Parts e and f of the question complete the picture.

If expectations are rational and the bank takes them as given (the note's equilibrium concept), Theorem 15.4 applies with $k = 1$: the only equilibrium is $\pi = \pi^\ast$, $Y = Y_n$. There is no bias, because this bank does not want output above its natural level.

If, as in part f, the bank "internalizes" $\pi^e = \pi$, then output is $Y_n$ whatever it does, the output term of the loss is a constant, and the bank simply sets $\pi = \pi^\ast$. Same answer, as it must be when there is no bias: with $k = 1$, commitment and discretion coincide.

Part e replaces the loss by $L_t = (\pi_t - \pi^\ast)^2 - Y_t$. Now there is no output target at all: more output is always better. The exam solution's verdict is that both inflation and output are higher than with the quadratic loss, because output beyond the natural level now *reduces* the loss. Whether this loss is more realistic, the solution says, is open: the quadratic loss says there is an optimal output level beyond which more output hurts, the linear one says more output is always welcome. In the language of this chapter, the linear loss behaves like $k > 1$ (an output target above $Y_n$) and so brings back the inflation bias when expectations are rational and the bank cannot commit. Exercise 10 computes it: the bias is $A/(2\alpha)$, independent of expectations, and it buys no output.

## 15.8 How central banks behave in practice: the Taylor rule

### One instrument, two objectives

The theory says a central bank should not aim for output above its natural level. The note draws the practical conclusion: if the bank could keep $\pi = \pi^e = \pi^\ast$, then $y = y_n$; it gives up trying to move $y$ away from $y_n$ (in effect it sets $k = 1$; the note's text says "$k = 0$", which is evidently a slip, since $k = 0$ would be an output target of zero), but at least achieves its inflation target. The note calls this "probably the reasonable thing to do", and gives a second reason besides credibility: the central bank has only one instrument, the interest rate, and "with one instrument it can hardly achieve two objectives".

Write the Phillips curve as the note does,

$$
\pi - \pi^e = \beta\,(y - y_n), \qquad \beta = 1/b > 0 .
$$

Start from a calm economy with $\pi = \pi^e = \pi^\ast$ and $y = y_n$. Now suppose something pushes expected inflation above target, $\pi^e > \pi^\ast$. If the bank insists on $\pi = \pi^\ast$, the Phillips curve gives $y - y_n = (\pi^\ast - \pi^e)/\beta < 0$: output falls below its natural level. The note's judgement is that this "may not be optimal": it may be better to let inflation deviate from target for a while and limit the fall in output.

> **Worked example 15.6: holding the target, or letting inflation give a little**
>
> Let $\beta = 0.5$, $\pi^\ast = 2$, and suppose expected inflation jumps to $\pi^e = 3$. The bank has the Fed-style loss $\tfrac12[a(\pi - \pi^\ast)^2 + (y - y_n)^2]$ with $a = 1$.
>
> **Strict targeting.** $\pi = 2$ gives $y - y_n = (2 - 3)/0.5 = -2$. Loss $\tfrac12[0 + 4] = 2$.
>
> **Best compromise.** Using $y - y_n = (\pi - \pi^e)/\beta$, the loss is $\tfrac12[a(\pi - \pi^\ast)^2 + (\pi - \pi^e)^2/\beta^2]$. Its derivative is $a(\pi - \pi^\ast) + (\pi - \pi^e)/\beta^2$; setting it to zero and multiplying by $\beta^2$ gives $\pi = (a\beta^2\pi^\ast + \pi^e)/(a\beta^2 + 1) = (0.25\cdot 2 + 3)/1.25 = 2.8$. Then $y - y_n = (2.8 - 3)/0.5 = -0.4$, and the loss is $\tfrac12[0.64 + 0.16] = 0.4$.
>
> Letting inflation run 0.8 points above target cuts the output shortfall from 2 percent to 0.4 percent and the total loss from 2 to 0.4, a factor of five. A bank whose hands were tied to inflation alone could not do this.

### The rule

How do central banks strike this balance in practice? The note's answer is a formula proposed by the Stanford economist John Taylor and known as the **Taylor rule**:

$$
i = i^\ast + \gamma\,(\pi^e - \pi^\ast) + \delta\,(y - y_n), \qquad i^\ast = r^\ast + \pi^\ast .
$$

Here $i$ is the nominal policy interest rate, $r^\ast$ is the target real interest rate (the real rate consistent with output at its natural level), $i^\ast = r^\ast + \pi^\ast$ is the corresponding nominal rate when inflation is on target, and $\gamma > 0$, $\delta > 0$ are the weights the bank gives to the inflation gap and the output gap. The rule says: raise the interest rate when expected inflation is above target or output is above its natural level; cut it when they are below. The note adds that this is how some central banks, the Federal Reserve for instance, set monetary policy.

The note writes the rule with expected inflation $\pi^e$. Taylor's own 1993 version (beyond the course) uses recent actual inflation, with $r^\ast = 2$, $\pi^\ast = 2$, $\gamma = 1.5$ and $\delta = 0.5$; these numbers have become the standard illustration and we use them in our examples.

### What the rule does to the real interest rate

Spending responds to the real interest rate, the nominal rate minus expected inflation. Chapter 8 used the nominal rate only because expected inflation was zero there. Subtract $\pi^e$ from both sides of the rule and use $i^\ast = r^\ast + \pi^\ast$:

$$
r = i - \pi^e = r^\ast + \pi^\ast - \pi^e + \gamma(\pi^e - \pi^\ast) + \delta(y - y_n)
= r^\ast + (\gamma - 1)(\pi^e - \pi^\ast) + \delta\,(y - y_n) .
$$

> **Theorem 15.5 (the real rate under a Taylor rule)**
>
> Under the rule $i = r^\ast + \pi^\ast + \gamma(\pi^e - \pi^\ast) + \delta(y - y_n)$, the real interest rate is $r = r^\ast + (\gamma - 1)(\pi^e - \pi^\ast) + \delta(y - y_n)$. It rises with expected inflation if and only if $\gamma > 1$.

The derivation above is the proof. The condition $\gamma > 1$ is known as the **Taylor principle** (the name is beyond the course, the algebra is not). Its meaning is simple: when expected inflation rises by one point, the nominal rate must rise by *more* than one point, or the real rate actually falls, which stimulates spending and pushes inflation further up. A bank with $\gamma < 1$ would be "raising rates" while in fact loosening policy.

> **Worked example 15.7: the rule in three situations**
>
> Take $r^\ast = 2$, $\pi^\ast = 2$ (so $i^\ast = 4$), $\gamma = 1.5$, $\delta = 0.5$.
>
> **Mild overheating of expectations.** $\pi^e = 3$, output 1 percent below its natural level: $i = 4 + 1.5\cdot 1 + 0.5\cdot(-1) = 5$. The real rate is $5 - 3 = 2$; by Theorem 15.5, $2 + 0.5\cdot 1 - 0.5 = 2$. The inflation gap tightens and the output gap loosens by the same amount.
>
> **A boom.** $\pi^e = 4$, output 2 percent above natural: $i = 4 + 3 + 1 = 8$, real rate $8 - 4 = 4$.
>
> **A deep recession.** $\pi^e = 1$, output 6 percent below natural: $i = 4 - 1.5 - 3 = -0.5$. The rule asks for a negative nominal rate. Section 15.9 explains why the bank cannot deliver it: the most it can do is $i = 0$, half a point short of what the rule prescribes.

The interactive figure plots the rate the rule prescribes against the output gap, for the expected inflation you choose, with the zero floor drawn in. Its default settings are the first situation of Worked example 15.7. Lower expected inflation and the output gap together and watch the prescribed line slide below zero: the shaded shortfall is the part of the rule the central bank cannot carry out. Then raise the inflation target $\pi^\ast$ and expected inflation $\pi^e$ together, as happens when expectations are anchored at the target, and see the whole line move up, which is the argument of the next section. (Raising $\pi^\ast$ alone, with $\pi^e$ held fixed, moves the line by $(1 - \gamma)$ times the change, that is *down* when $\gamma > 1$: the bank's expected-inflation gap has shrunk.)

<!-- visual:i15-2 -->

## 15.9 The zero lower bound and the level of the inflation target

### A floor under the nominal rate

Chapter 8 explained why the nominal interest rate on bonds cannot fall (much) below zero: money pays exactly zero and is just as safe, so nobody would hold a bond paying less. That floor is the **zero lower bound**, and an economy stuck at it is said to be in a **liquidity trap**. The 2014 Exam 2 asks why output might fail to return to its natural level for years after a collapse in consumption pushes the interest rate close to zero; its solution's answer is the liquidity trap, because monetary expansion stops working once the interest rate is at its lower bound.

The Taylor rule makes the problem concrete. Whenever the formula prescribes a negative rate, the central bank can only set

$$
i = \max\big(0,\ r^\ast + \pi^\ast + \gamma(\pi^e - \pi^\ast) + \delta(y - y_n)\big),
$$

and the difference between zero and the prescription is policy that the bank would like to deliver but cannot.

### Why the inflation target matters after all

In the time-inconsistency model the level of $\pi^\ast$ was irrelevant: it shifted everything up or down and changed nothing real (Theorem 15.4). The note says in a footnote that it becomes relevant once we worry about the economy being stuck at the zero lower bound. The argument takes one line. The nominal interest rate equals the real interest rate plus expected inflation,

$$
i = r + \pi^e ,
$$

and in the medium run expected inflation equals the target, so the medium-run nominal rate is $r^\ast + \pi^\ast$. Since the nominal rate cannot go below zero, the lowest real interest rate the central bank can engineer is

$$
r_{\min} = 0 - \pi^e = -\pi^e .
$$

A higher inflation target means a higher normal nominal rate, more room to cut before hitting zero, and, with expectations anchored at the target, a lower reachable real rate. In the note's words, the higher expected inflation, the higher the medium-run nominal rate "and thus the less likely it will fall to zero".

> **Worked example 15.8: room to cut under two inflation targets**
>
> A large demand shock opens an output gap of $-10$ percent. Expected inflation stays anchored at the target. The Taylor rule has $r^\ast = 2$, $\gamma = 1.5$, $\delta = 0.5$.
>
> **Target 2 percent.** $i^\ast = 4$, and the rule prescribes $i = 4 + 0 + 0.5\cdot(-10) = -1$. The bank sets $i = 0$, a shortfall of 1 point. The real rate is $0 - 2 = -2$ instead of the $-3$ the rule wanted.
>
> **Target 4 percent.** $i^\ast = 6$, and the rule prescribes $i = 6 - 5 = 1$. The floor does not bind. The real rate is $1 - 4 = -3$, exactly what the rule wanted.
>
> The prescribed *real* rate is $r^\ast + \delta(y - y_n) = 2 - 5 = -3$ in both cases (Theorem 15.5 with $\pi^e = \pi^\ast$). Only the economy with the higher target can reach it, because its floor on the real rate is $-4$ rather than $-2$.

### Reasons for a positive target, and reasons not to go too high

The 2014 Exam 3 asks for a reason why a positive inflation target is realistic and a reason why inflation should not be too high. Its solution lists two benefits of positive inflation:

- **The liquidity trap**: the argument just made.
- **Nominal rigidity**: Chapter 11 (Section 11.10) showed that if nominal wages are hard to cut, then with zero average inflation the adjustment out of a recession requires falling nominal wages and may not happen; positive average inflation lets real wages fall while nominal wages merely grow more slowly. A 2012 exam makes a related point, that moderate inflation helps keep the real interest rate low and so supports investment.

Against very high inflation, the same solution lists menu costs (the cost of changing prices often), shoe-leather costs (the effort of economising on cash holdings), distortion of the signals that relative prices send, losses to holders of nominal debt, tax distortions, and the sheer inconvenience of carrying large amounts of money around (it cites Germany, presumably the hyperinflation of the 1920s). The usual compromise, a target of about 2 percent, balances these considerations; nothing in the course's model pins down the exact number.

## 15.10 Quantitative easing and credit easing

### The course's sequence of events

The crisis lecture tells the 2008–09 story in the IS-LM diagram in four steps, which Chapter 8 (Section 8.12) worked through with numbers: a spending shock shifts the IS curve left; monetary policy responds by shifting the LM curve down; the interest rate hits the zero lower bound; and the central bank then buys assets and prints money, which the slide labels **quantitative easing** and draws as the IS curve shifting back up. Why does an operation of the central bank move the IS curve rather than the LM curve? To answer that we need to look at balance sheets.

### What quantitative easing does to balance sheets

The lecture illustrates quantitative easing with two linked balance sheets, those of the central bank and of a commercial bank, before and after the central bank buys mortgage-backed securities from the bank. A **mortgage-backed security** is a bond whose payments come from a pool of home mortgages; in 2008 these were the risky assets at the centre of the crisis (Chapter 16 returns to them). Here is the same exercise with our own numbers. Treat the commercial bank as the whole banking system, so its reserves are exactly the reserves on the central bank's books.

> **Worked example 15.9: a quantitative easing operation in T-accounts**
>
> **Before.** Central bank: assets are government bills 170; liabilities are currency 150 and bank reserves 20. Commercial bank: assets are loans 120, mortgage-backed securities 60 and reserves at the central bank 20 (total 200); liabilities are deposits 180 and equity 20.
>
> **The operation.** The central bank buys all 60 of the bank's mortgage-backed securities and pays by crediting the bank's reserve account with 60. No physical money is printed: "printing money" here means creating reserves.
>
> **After.** Central bank: assets are bills 170 and mortgage-backed securities 60 (total 230); liabilities are currency 150 and reserves 80 (total 230). Commercial bank: assets are loans 120, mortgage-backed securities 0 and reserves 80 (still 200); liabilities are unchanged, deposits 180 and equity 20.
>
> **What changed.** The central bank's balance sheet grew from 170 to 230, and the monetary base (currency plus reserves) from 170 to 230. The commercial bank's size and its equity did not change: its leverage ratio, equity over assets, is still $20/200 = 10$ percent. What changed is the *risk* of its assets. Risky assets (loans plus securities) fell from 180 to 120, so equity as a share of risky assets rose from $20/180 \approx 11.1$ percent to $20/120 \approx 16.7$ percent.
>
> **Why that matters.** Suppose mortgage-backed securities then lose 15 percent of their value. Before the operation the bank would lose $0.15\cdot 60 = 9$, and its equity would fall to 11, only $11/191 \approx 5.8$ percent of its now-smaller assets. After the operation the loss falls on the central bank, and the commercial bank's equity stays at 20.

The figure shows the four T-accounts side by side, with the moving securities and the new reserves highlighted.

<!-- visual:f15-3 -->

The lecture's slide states that quantitative easing "raises banks' capital". The T-accounts show the precise sense in which this is true. The book value of equity does not change in a purchase at book value. What changes is the amount of equity *relative to the risk the bank carries*: the bank swaps assets whose value is uncertain for reserves, the safest asset there is, so the same equity now backs a much safer balance sheet. In addition, if the central bank buys at a price above what a distressed market would pay, the bank's equity rises directly (Exercise 14 has an example). Either way, from the point of view of lenders, the bank is better capitalised.

### Quantitative easing versus credit easing (supplementary)

The lecture's next slide pairs quantitative easing with **credit easing** and points to an outside video rather than giving definitions. The distinction usually drawn, and stated by Ben Bernanke in a January 2009 lecture, is between what the central bank does to the two sides of its balance sheet. *Quantitative easing*, in the narrow sense, emphasises the liability side: the quantity of bank reserves the central bank creates. *Credit easing* emphasises the asset side: *which* assets it buys, with the aim of lowering the spreads and restoring the functioning of particular credit markets, such as mortgages. Worked example 15.9 is both at once: it creates 60 of reserves and it chooses to buy mortgage-backed securities rather than government bills. In everyday usage "QE" covers both.

The lecture also shows the asset side of the Federal Reserve's balance sheet before the crisis and in 2014, as images that are not reproduced in our materials. For orientation (beyond the course; approximate public figures): before the crisis the Fed held roughly \$0.9 trillion of assets, almost all of them US Treasury securities; by 2014 its assets exceeded \$4 trillion, including roughly \$1.5 trillion of mortgage-backed securities.

### Through the Holmström–Tirole lens

Why do safer banks raise investment? The lecture answers with the Holmström–Tirole model of Chapter 2. Firms do not borrow at the central bank's rate $i$ but at

$$
\rho = i + x ,
$$

where the spread $x$ depends on the capital of banks and the own resources of entrepreneurs, and investment depends on output and on $\rho$: $I = I(Y, \rho)$. In Chapter 2 the reason was moral hazard: a bank with little capital of its own at stake cannot credibly promise to monitor, so lenders demand more, and an entrepreneur with little net worth must pledge more of the project's return to outsiders. The lecture's chain of reasoning is:

- the crisis reduced banks' capital, so $x$ rose and, for a given $i$, investment fell;
- quantitative easing raises banks' capital, so $x$ falls and, for a given $i$, investment rises.

This is why the slide draws quantitative easing as an IS shift. The IS curve is drawn against the policy rate $i$, and a fall in $x$ raises investment at every value of $i$. Crucially, the policy rate does not need to move, which is exactly what is needed when it is stuck at zero.

> **Worked example 15.10: what the policy rate cannot do, the spread can**
>
> Suppose investment is $I = 300 - 20\rho$ and the goods-market multiplier is 2.5, so a change $\Delta\rho$ in the borrowing rate changes equilibrium output by $\Delta Y = 2.5\cdot(-20)\,\Delta\rho = -50\,\Delta\rho$ (for a given policy rate, ignoring the feedback from output to the interest rate as in Chapter 7's fixed-rate multiplier).
>
> **Before the crisis:** $i = 3$, $x = 1$, so $\rho = 4$.
>
> **The crisis** raises the spread to $x = 5$. At $i = 3$, $\rho = 8$: a rise of 4 points, so output falls by $50\cdot 4 = 200$.
>
> **Conventional policy** cuts $i$ to the floor, $i = 0$. Then $\rho = 5$, still 1 point above its pre-crisis value: output is still $50$ below its pre-crisis level. To restore $\rho = 4$ with $x = 5$ would need $i = -1$, which is impossible.
>
> **Quantitative easing** that lowers the spread by 1 point, to $x = 4$, gives $\rho = 0 + 4 = 4$ and restores output, with the policy rate still at zero.

Chapter 8 (Section 8.12) makes the same point in its IS-LM example: a 2-point fall in the spread shifts the IS curve right by 200 there. The mechanism has limits that the lecture does not dwell on: it works only to the extent that bank capital, rather than weak demand or entrepreneurs' own lost net worth, is what holds lending back.

## 15.11 Talking and twisting: forward guidance, operation twist and tapering

### The yield curve (beyond the course)

The remaining tools all work on *long-term* interest rates, which matter for mortgages and business investment and which the central bank does not set directly. To analyse them we need one relation that the course's exams use but its retained notes do not derive, so we state it as a supplementary tool. The **yield curve** plots the interest rates on bonds of different maturities. The **expectations hypothesis** says that the yield on an $n$-year bond is approximately the average of the one-year rates expected over the next $n$ years, plus a **term premium** $TP_n$ that compensates holders for the risk of long bonds:

$$
i_{n,t} \approx \frac{i_{1,t} + i^e_{1,t+1} + \cdots + i^e_{1,t+n-1}}{n} + TP_n .
$$

The intuition is arbitrage: an investor can either buy one $n$-year bond or roll over $n$ one-year bonds; if both strategies did not offer roughly the same expected return (apart from risk), investors would switch from one to the other until they did. The term premium is where the analogy with a pure arbitrage breaks: long bonds are riskier, and investors who prefer one maturity do not switch freely.

### Forward guidance

A fall 2011 exam asks about an announcement by the Federal Open Market Committee (FOMC) that interest rates would be kept at their current low levels until 2013, with no change in the policy rate on the day of the announcement. Its questions: should we think of such talk as policy, can it have real effects, would it act today or in the future, and what would it do to the yield curve? (The Committee first used the phrase "at least through mid-2013" in its August 2011 statement.) Such announcements are now called **forward guidance**.

The expectations hypothesis answers all three questions. Talk is policy if it changes expectations of future short rates. Those expectations enter today's long-term rates, so the effect on the yield curve is *immediate*, even though the policy rate itself does not change today. Lower long rates raise investment and consumption now. The one-year yield does not move, because it is today's policy rate; the longer yields fall, by an amount that depends on how many of the averaged years the guidance changes (in the example below the two-year yield falls most).

> **Worked example 15.11: forward guidance flattens the yield curve**
>
> Ignore term premia. The current one-year rate is 0.25 percent. Before the announcement, markets expect one-year rates of 1.0 percent next year and 2.0 percent the year after. Then the yields are: one-year 0.25, two-year $(0.25 + 1.0)/2 = 0.625$, three-year $(0.25 + 1.0 + 2.0)/3 \approx 1.083$.
>
> The central bank announces that the policy rate will stay at 0.25 percent through next year, and markets believe it. Now the expected path is 0.25, 0.25, 2.0, and the yields become: one-year 0.25, two-year 0.25, three-year $2.5/3 \approx 0.833$.
>
> The one-year yield is unchanged, the two-year yield falls by 0.375 points and the three-year yield by 0.25 points, all on the day of the announcement.

The figure plots the two yield curves of this example.

<!-- visual:f15-4 -->

Forward guidance is itself a commitment problem, which brings the chapter full circle. A promise to keep rates low *after* the economy recovers is valuable precisely because it lowers long rates today, but when the recovery comes, the central bank will be tempted to raise rates early. If markets suspect that, the guidance has little effect. Credibility, again, is what makes words work.

### Operation twist

A fall 2011 exam asks about the Federal Reserve's announcement that it would change the composition of its balance sheet by selling short-term bonds and buying long-term ones, "operation twist": what should it do to long-term interest rates, and by what mechanism? The retained materials contain the question without a solution, so the answer below is ours.

The intended effect is to *lower long-term rates* while leaving short-term rates where they are, "twisting" the yield curve. Unlike quantitative easing, the operation does not change the size of the central bank's balance sheet or the quantity of reserves, only the maturity of the bonds it holds.

Here the expectations hypothesis delivers a surprising verdict. If long yields were *only* averages of expected short rates, and the operation did not change expected policy rates, it would have *no* effect at all. It can work only through the term premium: by buying long bonds the central bank removes duration risk from private portfolios, and if investors are not indifferent between maturities, the price of long bonds rises and their yield falls until the remaining holders are content. Operation twist is therefore a bet that the term premium responds to the quantity of long bonds that the private sector must hold. The same channel is part of how purchases of long-term bonds under quantitative easing are meant to work.

### Tapering and its consequences

The crisis lecture ends with a slide, an IMF chart that is not reproduced in our materials, titled "Fed 'Tapering' and its consequences". **Tapering** means slowing the pace of asset purchases, not selling assets: the central bank keeps buying, but less each month, until purchases stop. The facts behind the slide (beyond the course; widely reported): in May 2013 the Fed chairman indicated that the pace of purchases might soon be reduced; long-term US yields rose sharply, the ten-year Treasury yield from about 1.6 percent in early May to about 3 percent by September; and many emerging-market economies saw capital outflows and falling currencies, an episode nicknamed the "taper tantrum". Actual tapering began in January 2014, when monthly purchases were cut from \$85 billion to \$75 billion, and purchases ended in October 2014.

Why should a mere slowdown of purchases move yields so much? Our two tools give two channels. Through expectations, markets read the signal as meaning that the first rise in the policy rate would come sooner, which raises expected future short rates and therefore long yields today, forward guidance in reverse. Through the term premium, fewer purchases mean more long bonds left in private hands. For emerging markets, Chapter 12's interest parity condition shows the consequence: higher US interest rates make dollar assets more attractive, capital flows out of other countries, and their currencies depreciate unless their own interest rates rise. Exercise 16 puts numbers on both channels.

## 15.12 Assumptions, edge cases and limitations

The time-inconsistency model is deliberately stark. Its main assumptions, and what happens when they fail:

- **Direct control of inflation.** The bank picks $\pi$ itself. In reality it moves an interest rate and inflation responds through demand with lags, which is why the second half of the chapter brings in the Taylor rule.
- **A single period, no shocks.** With nothing unexpected ever happening, ignoring output costs nothing and tying the bank's hands to inflation alone is free. With shocks it is not (Worked example 15.6), which is why real mandates are rarely as strict as the pure inflation-only loss.
- **Rational expectations.** The bias relies on the private sector understanding the bank's incentives. If expectations are backward looking, as in Chapter 11's $\pi^e_t = \theta\pi_{t-1}$, surprises can last for a while, but Chapter 11 showed that the cost is accelerating inflation rather than a free lunch.
- **The edge case $k = 1$.** Then $K = 0$: discretion, commitment and the rational expectations equilibrium coincide at $\pi = \pi^\ast$, $y = y_n$, and the commitment problem disappears (Theorem 15.4). The interactive figure shows the text "no temptation: commitment is time consistent" in this case.
- **The edge case $b \to 0$.** If surprise inflation buys no output, there is no temptation either: $\pi^D \to 0$, the bias $bK/a \to 0$, and all three losses approach $\tfrac12K^2$.
- **The edge case $a \to 0$.** A bank that does not care about inflation at all has an unbounded bias $bK/a$; the rational expectations equilibrium does not exist in the limit, which is the model's version of runaway inflation.
- **Reputation.** In a repeated relationship a central bank may keep its promises to protect its reputation for future rounds, so real-world credibility can be better than the one-shot model suggests. The course does not model this.
- **Unconventional policy.** The balance-sheet and yield-curve arguments of Sections 15.10 and 15.11 are qualitative. How much a given purchase lowers spreads or term premia is an empirical question on which estimates differ widely.

## 15.13 Exercises

1. **(Concept)** In the model of Sections 15.2 to 15.5, explain in your own words (a) why a central bank might want output above its natural level, (b) why that wish produces higher inflation but, in equilibrium, no extra output, and (c) why the course's note suggests that the inefficiency behind $k > 1$ would be better tackled by other policies.
2. **(Computation)** Let $y_n = 100$, $k = 1.05$, $a = 1$, $b = 2$ and $\pi^\ast = 0$. Compute $\pi^D$ and $y^D$ when $\pi^e = 0$, the loss $L^D$, the rational expectations equilibrium $\pi^{RE}$, $y^{RE}$, $L^{RE}$, and the commitment loss $L^C$. Verify the ordering of Theorem 15.3 and compute the two ratios $L^D/L^C$ and $L^{RE}/L^C$. Why is the bias so much larger than in the baseline?
3. **(Computation)** (Adapted from Problem Set 5.) The loss is $\tfrac12[a\pi^2 + (Y - Y_n - \Delta)^2]$ and the Phillips curve is $Y = Y_n + b(\pi - \pi^e)$, with $a = 1$, $b = 1$, $\Delta = 2$. (a) Find the loss under full commitment to zero inflation. (b) Find inflation and the loss with rational expectations and no credibility. (c) Given $\pi^e = 0$, find the inflation rate, output and loss if the central bank deviates from the commitment. Rank the three losses.
4. **(Derivation)** (a) Starting from the best response of Theorem 15.1 with $\pi^e = 0$, derive $y^D = (a + kb^2)y_n/(a + b^2)$ and prove $y_n < y^D < k y_n$ when $k > 1$. (b) For general $\pi^e$, show that the output produced by the best response is $y = y_n + b(bK - a\pi^e)/(a + b^2)$. Conclude that the bank surprises the private sector with *positive* inflation exactly when $\pi^e < \pi^{RE}$. Check your formula in the baseline at $\pi^e = 0$, $1.5$ and $3$.
5. **(Proof)** Prove that $L^C - L^D = \tfrac12 K^2 b^2/(a + b^2)$ and $L^{RE} - L^C = \tfrac12 K^2 b^2/a$, and deduce Theorem 15.3 again. Which of the two differences is larger, and why does that make sense?
6. **(Proof)** (a) In the baseline but with inflation target $\pi^\ast = 2$, compute the best response to $\pi^e = 2$ (a believed announcement of the target), the resulting output and loss, and the rational expectations equilibrium with its loss. (b) Prove in general that changing $\pi^\ast$ shifts every inflation rate in the model by the same amount and leaves output and all three losses unchanged. (Hint: substitute $\pi = \pi^\ast + p$ and $\pi^e = \pi^\ast + p^e$.)
7. **(Computation and application)** Keep $b = 1$ and $K = 6$. (a) Compute the inflation bias for $a = 2$ and $a = 8$. (b) Beyond the course: society's loss uses the weight $a = 2$, but society appoints a central banker whose loss uses $a = 8$. Evaluate *society's* loss at the resulting rational expectations equilibrium and compare it with the equilibrium under a banker with $a = 2$. (c) What does society's loss approach as the banker's weight goes to infinity? Which solution does that reproduce?
8. **(Computation and proof)** In the baseline, suppose expectations are updated by $\pi^e_{n+1} = \pi^D(\pi^e_n)$ starting from $\pi^e_0 = 0$. (a) Compute $\pi^e_1$ to $\pi^e_4$ as fractions. (b) Show that the output gap in round $n$, $y_n + b\,(\pi^D(\pi^e_n) - \pi^e_n) - y_n$, equals $\pi^e_{n+1} - \pi^e_n$, and list the first three gaps. (c) Prove that $\pi^e_n \to \pi^{RE}$ for any $\pi^e_0$, and find the first round in which $\pi^e_n$ is within 0.01 of 3 when $\pi^e_0 = 0$.
9. **(Computation)** (Adapted from the 2014 Exam 3.) The central bank minimises $(\pi - \pi^\ast)^2 + (Y - Y_n)^2$ subject to $\pi = \pi^e + (\alpha/A)(Y - Y_n)$, with $\alpha = 3$, $A = 4$ and $\pi^\ast = 5$. (a) With $\pi^e = 0$ taken as given, find the optimal $\pi$, $Y - Y_n$ and the loss. (b) Evaluate the loss at the posted answer key's formulas $\pi = \alpha\pi^\ast/(A + \alpha)$, $Y - Y_n = A\pi^\ast/(A + \alpha)$ and confirm that it is larger. (c) Find the rational expectations equilibrium when the bank takes expectations as given, and its loss.
10. **(Derivation)** (Adapted from the 2014 Exam 3.) Replace the loss by $L = (\pi - \pi^\ast)^2 - Y$, keeping the Phillips curve $\pi = \pi^e + (\alpha/A)(Y - Y_n)$, with $\alpha = 1$, $A = 2$, $\pi^\ast = 3$. (a) With $\pi^e = 0$ taken as given, find $\pi$ and $Y - Y_n$ in general and for these numbers, and compare with Worked example 15.5. (b) Find the outcome when the bank internalises $\pi^e = \pi$. (c) Find the rational expectations equilibrium when the bank takes $\pi^e$ as given. How much larger is the loss than in (b)?
11. **(Computation)** A Taylor rule has $r^\ast = 1.5$, $\pi^\ast = 2$, $\gamma = 1.5$, $\delta = 0.5$. Find the prescribed nominal rate, the rate actually set, and the real rate $i - \pi^e$ when (a) $\pi^e = 2$ and output is at its natural level; (b) $\pi^e = 4$ and output is 1 percent above natural; (c) $\pi^e = 0.5$ and output is 3 percent below natural. (d) Redo (b) with $\gamma = 0.8$ and explain, using Theorem 15.5, why this weight is dangerous.
12. **(Derivation)** Generalise Worked example 15.6. The bank minimises $\tfrac12[a(\pi - \pi^\ast)^2 + (y - y_n)^2]$ subject to $\pi - \pi^e = \beta(y - y_n)$ with $\pi^e$ given. (a) Show that $\pi - \pi^\ast = (\pi^e - \pi^\ast)/(1 + a\beta^2)$ and $y - y_n = -a\beta(\pi^e - \pi^\ast)/(1 + a\beta^2)$. (b) Interpret the limits $a \to \infty$ and $a \to 0$. (c) Evaluate for $a = 4$, $\beta = 0.5$ and an expectations shock $\pi^e - \pi^\ast = 1$.
13. **(Application)** A Taylor rule has $r^\ast = 1$, $\gamma = 1.5$, $\delta = 0.5$. (a) With $\pi^\ast = 2$, a recession brings $\pi^e = 1$ and an output gap of $-6$ percent. Find the prescribed nominal rate, the rate actually set, the shortfall, the prescribed real rate and the lowest reachable real rate. (b) Repeat with $\pi^\ast = 4$ and $\pi^e = 3$ (the same gaps from target). (c) What does the comparison say about the choice of inflation target?
14. **(Application)** Central bank: government bills 300; currency 250, reserves 50. Banking system: loans 200, mortgage-backed securities 100, reserves 50; deposits 315, equity 35. The central bank buys 80 of the securities at book value. (a) Write both balance sheets after the purchase and find the change in the monetary base. (b) Compute the banks' leverage ratio and equity as a share of risky assets before and after. (c) The securities then lose 20 percent of their value. Find the banks' equity, and equity over assets, if the purchase had not happened and if it had. (d) Suppose instead that the central bank pays 84 for the 80 of securities. What is the banks' equity after the purchase?
15. **(Application)** In the Holmström–Tirole lens of Section 15.10, a change $\Delta\rho$ in the borrowing rate changes output by $-90\,\Delta\rho$. Before the crisis $i = 2$ and $x = 2$. (a) The crisis raises $x$ to 6. Find the fall in output at $i = 2$, and the remaining shortfall after the policy rate is cut to zero. (b) By how much must quantitative easing lower the spread to restore pre-crisis output? (c) If it lowers the spread by only 1 point, what increase in government spending closes the rest of the gap, given a fixed-rate spending multiplier of 3?
16. **(Application)** Use the expectations hypothesis with term premia. (a) The one-year rate is 0.2 percent and markets expect one-year rates of 0.8, 1.6 and 2.4 percent in the next three years. Find the one- to four-year yields. Forward guidance then convinces markets that the rate will stay at 0.2 percent for the next two years. Find the new yields and the changes. (b) The average expected one-year rate over ten years is 1.8 percent and the ten-year term premium is 1.1 points. An operation twist lowers the term premium by 0.2 points and leaves expected rates unchanged. Find the ten-year yield before and after, and the effect predicted by the pure expectations hypothesis. (c) Before a tapering announcement, expected one-year rates for the next five years are 0.1, 0.1, 0.1, 1.0, 2.0 and the five-year term premium is 0.3. After it they are 0.1, 0.1, 0.75, 1.75, 2.5 and the term premium is 0.6. Find the five-year yield before and after and split the change into its two channels.
17. **(Concept)** True or false? Give a reason. (a) If a central bank announces zero inflation and workers believe it, keeping the promise is optimal for the bank once contracts are signed (with $k > 1$). (b) Under rational expectations, discretionary policy raises output above its natural level. (c) Every central bank that cares about output has an inflation bias. (d) Quantitative easing works by lowering the policy rate. (e) In the time-inconsistency model the inflation target has no effect on equilibrium output.

### Solutions

> **Solution 15.1**
>
> (a) The natural level is not ideal. With firms charging markups (imperfect competition), the medium-run equilibrium has lower employment and output than a competitive economy; the note gives exactly this reason. A central bank that sees $y_n$ as too low aims at $k y_n$ with $k > 1$.
>
> (b) Output rises above $y_n$ only through *surprise* inflation. Starting from any expectations below $bK/a$, the bank gains by surprising (the marginal cost of inflation $a\pi$ is below the marginal benefit $bK$), so rational workers expect more, until expectations reach $\pi^{RE} = bK/a$ where the temptation stops. At that point $\pi = \pi^e$, so $y = y_n$: the inflation buys nothing.
>
> (c) Monetary policy can only move output away from $y_n$ by fooling people, which it cannot do systematically. Competition policy or other structural measures could raise $y_n$ itself. If the bank's target were $y_n$ ($k = 1$), the bias would vanish (Theorem 15.4).

> **Solution 15.2**
>
> $K = 0.05\cdot 100 = 5$ and $a + b^2 = 1 + 4 = 5$.
>
> Discretion with $\pi^e = 0$: $\pi^D = bK/(a + b^2) = 10/5 = 2$. Output $y^D = 100 + 2\cdot 2 = 104$; the formula gives $(1 + 1.05\cdot 4)/5\cdot 100 = 5.2/5\cdot 100 = 104$. Loss $L^D = \tfrac12\cdot\tfrac15\cdot 25 = 2.5$; directly, $\tfrac12[1\cdot 4 + (104 - 105)^2] = 2.5$.
>
> Rational expectations: $\pi^{RE} = bK/a = 10$, $y^{RE} = 100$, $L^{RE} = \tfrac12\cdot\tfrac51\cdot 25 = 62.5$; directly $\tfrac12[100 + 25] = 62.5$.
>
> Commitment: $L^C = \tfrac12\cdot 25 = 12.5$.
>
> So $2.5 < 12.5 < 62.5$, with $L^D/L^C = 1/5$ and $L^{RE}/L^C = 5$. The bias $bK/a = 10$ points is large because surprise inflation is very productive here ($b = 2$) while inflation carries a low weight ($a = 1$): the bank must face high inflation before the marginal cost $a\pi$ matches the marginal gain $bK = 10$.

> **Solution 15.3**
>
> This is our model with $K = \Delta = 2$.
>
> (a) $\pi = \pi^e = 0$ gives $Y = Y_n$ and $L = \tfrac12\Delta^2 = 2$.
>
> (b) The first-order condition with $\pi^e$ given is $a\pi + b^2(\pi - \pi^e) - b\Delta = 0$. With $\pi = \pi^e$: $\pi = b\Delta/a = 2$, $Y = Y_n$, $L = \tfrac12[1\cdot 4 + 4] = 4$, which is $\tfrac12(b^2/a + 1)\Delta^2 = 4$.
>
> (c) With $\pi^e = 0$: $(a + b^2)\pi = b\Delta$, so $\pi = 2/2 = 1$, $Y = Y_n + 1$, and $L = \tfrac12[1 + (1 - 2)^2] = 1$, which equals $\tfrac12\Delta^2 a/(a + b^2) = \tfrac12\cdot 4\cdot\tfrac12 = 1$.
>
> Ranking: deviation 1 < commitment 2 < rational expectations 4. The bank would deviate from the commitment, so without credibility the economy ends with the largest loss.

> **Solution 15.4**
>
> (a) $y^D = y_n + b\pi^D = y_n + b^2(k - 1)y_n/(a + b^2) = y_n\,[a + b^2 + kb^2 - b^2]/(a + b^2) = y_n(a + kb^2)/(a + b^2)$. Since $k > 1$ and $b > 0$, $a + kb^2 > a + b^2$, so $y^D > y_n$. Since $a > 0$ and $k > 1$, $k(a + b^2) - (a + kb^2) = (k - 1)a > 0$, so $y^D < k y_n$.
>
> (b) $\pi^D - \pi^e = [b^2\pi^e + bK - (a + b^2)\pi^e]/(a + b^2) = (bK - a\pi^e)/(a + b^2)$, so $y - y_n = b(bK - a\pi^e)/(a + b^2)$. This is positive exactly when $a\pi^e < bK$, that is $\pi^e < bK/a = \pi^{RE}$. Baseline ($a = 2$, $b = 1$, $K = 6$): at $\pi^e = 0$, $y - y_n = 6/3 = 2$; at $\pi^e = 1.5$, $(6 - 3)/3 = 1$ (and indeed $\pi^D(1.5) = 7.5/3 = 2.5$, a surprise of 1); at $\pi^e = 3$, $(6 - 6)/3 = 0$.

> **Solution 15.5**
>
> $L^C - L^D = \tfrac12 K^2[1 - a/(a + b^2)] = \tfrac12 K^2\,b^2/(a + b^2)$, and $L^{RE} - L^C = \tfrac12K^2[(a + b^2)/a - 1] = \tfrac12K^2\,b^2/a$. Both are positive when $b > 0$ and $K \neq 0$, which gives $L^D < L^C < L^{RE}$.
>
> The second is larger, since $a < a + b^2$. The temptation (what the bank gains by a one-off surprise) is smaller than the punishment (what the economy loses once everyone expects the surprise). The bias inflation is paid in full with no output gain, while the surprise gain is partly offset by the inflation it requires. Baseline: 6 and 9.

> **Solution 15.6**
>
> (a) By Theorem 15.4, $\pi^D(\pi^e) = (a\pi^\ast + b^2\pi^e + bK)/(a + b^2) = (4 + \pi^e + 6)/3$. At $\pi^e = 2$: $\pi^D = 12/3 = 4$, $y = 100 + (4 - 2) = 102$, $L = \tfrac12[2(4 - 2)^2 + (102 - 106)^2] = \tfrac12[8 + 16] = 12$. Equilibrium: $\pi^{RE} = 2 + 6/2 = 5$, $y = 100$, $L = \tfrac12[2\cdot 9 + 36] = 27$. Commitment to the target: $L = \tfrac12\cdot 36 = 18$. All three losses are the same as with $\pi^\ast = 0$; every inflation rate is 2 points higher.
>
> (b) With $\pi = \pi^\ast + p$ and $\pi^e = \pi^\ast + p^e$, we have $\pi - \pi^\ast = p$ and $\pi - \pi^e = p - p^e$, so the loss becomes $\tfrac12[a p^2 + (b(p - p^e) - K)^2]$: exactly the $\pi^\ast = 0$ problem in the variables $p$, $p^e$. Every solution in terms of $p$ is the same as before, output depends only on $p - p^e$, and the losses are the same numbers. So each inflation rate is the old one plus $\pi^\ast$.

> **Solution 15.7**
>
> (a) Bias $bK/a$: $6/2 = 3$ for $a = 2$, and $6/8 = 0.75$ for $a = 8$.
>
> (b) With the $a = 8$ banker, equilibrium inflation is 0.75 and $y = y_n$. Society's loss: $\tfrac12[2\cdot 0.75^2 + 36] = \tfrac12[1.125 + 36] = 18.5625$. With the $a = 2$ banker it is $\tfrac12[2\cdot 9 + 36] = 27$. Society gains 8.4375 by appointing a more inflation-averse banker.
>
> (c) As the banker's weight $a_B \to \infty$, equilibrium inflation $6/a_B \to 0$ and society's loss $\tfrac12[2(6/a_B)^2 + 36] \to 18 = L^C$: the commitment outcome, reached by delegation instead of by a promise. In this shock-free model a completely inflation-obsessed banker is best; with shocks (Section 15.8, Exercise 12) the stabilisation it gives up makes an intermediate choice optimal.

> **Solution 15.8**
>
> (a) $\pi^e_{n+1} = (\pi^e_n + 6)/3$: $\pi^e_1 = 2$, $\pi^e_2 = 8/3$, $\pi^e_3 = (8/3 + 6)/3 = 26/9$, $\pi^e_4 = (26/9 + 6)/3 = 80/27$.
>
> (b) The output gap in round $n$ is $b(\pi^D(\pi^e_n) - \pi^e_n)$ with $b = 1$, and $\pi^D(\pi^e_n) = \pi^e_{n+1}$ by the updating rule, so the gap is $\pi^e_{n+1} - \pi^e_n$: $2 - 0 = 2$, then $8/3 - 2 = 2/3$, then $26/9 - 8/3 = 2/9$. Output gains shrink by a factor of 3 each round.
>
> (c) Since $\pi^{RE} = \pi^D(\pi^{RE})$ and $\pi^D$ is linear with slope $s = b^2/(a + b^2)$, subtracting gives $\pi^e_{n+1} - \pi^{RE} = s(\pi^e_n - \pi^{RE})$, so $\pi^e_n - \pi^{RE} = s^n(\pi^e_0 - \pi^{RE})$, which tends to 0 because $0 < s < 1$. Here $s = 1/3$ and the gap is $3\cdot 3^{-n}$. For $n = 5$ it is $3/243 \approx 0.0123 > 0.01$; for $n = 6$ it is $3/729 \approx 0.0041 < 0.01$. So the first such round is $n = 6$.

> **Solution 15.9**
>
> (a) With $\pi^e = 0$, $Y - Y_n = (A/\alpha)\pi = \tfrac43\pi$. The loss $(\pi - 5)^2 + \tfrac{16}{9}\pi^2$ has derivative $2(\pi - 5) + \tfrac{32}{9}\pi$; setting it to zero, $9(\pi - 5) + 16\pi = 0$, so $\pi = 45/25 = 1.8$, which is $\alpha^2\pi^\ast/(\alpha^2 + A^2) = 9\cdot 5/25$. Then $Y - Y_n = \tfrac43\cdot 1.8 = 2.4$ and the loss is $(1.8 - 5)^2 + 2.4^2 = 10.24 + 5.76 = 16$.
>
> (b) The key's values are $\pi = 15/7 \approx 2.143$ and $Y - Y_n = 20/7 \approx 2.857$ (a point on the Phillips curve, since $\tfrac43\cdot\tfrac{15}{7} = \tfrac{20}{7}$). The loss is $(15/7 - 35/7)^2 + (20/7)^2 = 800/49 \approx 16.33 > 16$.
>
> (c) Taking $\pi^e$ as given, the first-order condition is $(\pi - \pi^\ast) + (A/\alpha)^2(\pi - \pi^e) = 0$; with $\pi = \pi^e$ it gives $\pi = \pi^\ast = 5$ and $Y = Y_n$, with loss 0. There is no bias because the output target is $Y_n$ ($k = 1$). This is better than (a), where expectations were stuck below target.

> **Solution 15.10**
>
> (a) With $Y = Y_n + (A/\alpha)(\pi - \pi^e)$ and $\pi^e = 0$, $L = (\pi - \pi^\ast)^2 - Y_n - (A/\alpha)\pi$. The derivative $2(\pi - \pi^\ast) - A/\alpha$ vanishes at $\pi = \pi^\ast + A/(2\alpha)$, so $Y - Y_n = (A/\alpha)(\pi^\ast + A/(2\alpha))$. Numbers: $\pi = 3 + 1 = 4$, $Y - Y_n = 2\cdot 4 = 8$. With the quadratic loss (Worked example 15.5) these were 0.6 and 1.2: both are higher, as the exam solution states, because extra output now always lowers the loss.
>
> (b) With $\pi^e = \pi$, $Y = Y_n$ whatever $\pi$ is, so the bank minimises $(\pi - \pi^\ast)^2 - Y_n$: $\pi = \pi^\ast = 3$, $L = -Y_n$.
>
> (c) Taking $\pi^e$ as given, the first-order condition $2(\pi - \pi^\ast) - A/\alpha = 0$ does not involve $\pi^e$, so the bank always chooses $\pi = 4$. Rational expectations: $\pi^e = 4$, $Y = Y_n$, $L = (4 - 3)^2 - Y_n = 1 - Y_n$. The loss is larger than in (b) by $1 = (A/(2\alpha))^2$, and the bias $A/(2\alpha) = 1$ buys no output.

> **Solution 15.11**
>
> $i^\ast = 1.5 + 2 = 3.5$.
>
> (a) $i = 3.5 + 0 + 0 = 3.5$, set at 3.5; real rate $3.5 - 2 = 1.5 = r^\ast$.
>
> (b) $i = 3.5 + 1.5\cdot 2 + 0.5\cdot 1 = 7$; real rate $7 - 4 = 3$. Theorem 15.5: $1.5 + 0.5\cdot 2 + 0.5\cdot 1 = 3$.
>
> (c) $i = 3.5 + 1.5\cdot(-1.5) + 0.5\cdot(-3) = 3.5 - 2.25 - 1.5 = -0.25$. The bank sets $i = 0$, a shortfall of 0.25. Real rate $0 - 0.5 = -0.5$ instead of the prescribed $-0.25 - 0.5 = -0.75$.
>
> (d) $i = 3.5 + 0.8\cdot 2 + 0.5 = 5.6$, real rate $5.6 - 4 = 1.6$. By Theorem 15.5 the inflation term contributes $(\gamma - 1)\cdot 2 = -0.4$ to the real rate. If output were at its natural level, the real rate would be $1.1$, below $r^\ast = 1.5$: higher expected inflation would *loosen* policy, stimulate demand and push inflation further up. That is why the Taylor principle requires $\gamma > 1$.

> **Solution 15.12**
>
> (a) Substituting $y - y_n = (\pi - \pi^e)/\beta$, the loss is $\tfrac12[a(\pi - \pi^\ast)^2 + (\pi - \pi^e)^2/\beta^2]$. Its derivative is $a(\pi - \pi^\ast) + (\pi - \pi^e)/\beta^2$ and the second derivative $a + 1/\beta^2 > 0$. Setting the derivative to zero and multiplying by $\beta^2$: $a\beta^2(\pi - \pi^\ast) + (\pi - \pi^\ast) - (\pi^e - \pi^\ast) = 0$, so $\pi - \pi^\ast = (\pi^e - \pi^\ast)/(1 + a\beta^2)$. Then $\pi - \pi^e = (\pi - \pi^\ast) - (\pi^e - \pi^\ast) = -(\pi^e - \pi^\ast)\,a\beta^2/(1 + a\beta^2)$, and dividing by $\beta$, $y - y_n = -a\beta(\pi^e - \pi^\ast)/(1 + a\beta^2)$.
>
> (b) As $a \to \infty$: $\pi \to \pi^\ast$ and $y - y_n \to -(\pi^e - \pi^\ast)/\beta$, strict inflation targeting with the whole shock in output. As $a \to 0$: $\pi \to \pi^e$ and $y \to y_n$, the bank accommodates the shock fully.
>
> (c) $a\beta^2 = 4\cdot 0.25 = 1$: $\pi - \pi^\ast = 1/2$, $y - y_n = -4\cdot 0.5\cdot 1/2 = -1$. The shock is split: half a point of extra inflation and a 1 percent output gap. (Check with Worked example 15.6, $a = 1$: $0.8$ and $-0.4$.)

> **Solution 15.13**
>
> (a) $i^\ast = 1 + 2 = 3$. Prescribed $i = 3 + 1.5\cdot(-1) + 0.5\cdot(-6) = 3 - 1.5 - 3 = -1.5$. Set: 0; shortfall 1.5. Prescribed real rate $r^\ast + (\gamma - 1)(\pi^e - \pi^\ast) + \delta(y - y_n) = 1 - 0.5 - 3 = -2.5$. Lowest reachable real rate: $-\pi^e = -1$.
>
> (b) $i^\ast = 5$. Prescribed $i = 5 - 1.5 - 3 = 0.5 \geq 0$: feasible, no shortfall. Real rate $0.5 - 3 = -2.5$, the same prescription as in (a), now achieved. Lowest reachable real rate: $-3$.
>
> (c) The rule asks for the same real rate in both economies, but only the one with the higher target can deliver it, because its higher normal nominal rate leaves more room above zero. This is the note's footnote argument for a positive (and not too low) target.

> **Solution 15.14**
>
> (a) Central bank after: assets bills 300 and securities 80 (total 380); liabilities currency 250 and reserves $50 + 80 = 130$ (total 380). Banks after: loans 200, securities 20, reserves 130 (total 350); deposits 315, equity 35. The monetary base rises from $250 + 50 = 300$ to $250 + 130 = 380$, by 80.
>
> (b) Leverage ratio $35/350 = 10$ percent before and after. Risky assets fall from $200 + 100 = 300$ to $200 + 20 = 220$; equity over risky assets rises from $35/300 \approx 11.7$ percent to $35/220 \approx 15.9$ percent.
>
> (c) Without the purchase: loss $0.2\cdot 100 = 20$, equity $15$, assets $330$, ratio $15/330 \approx 4.5$ percent. With it: loss $0.2\cdot 20 = 4$, equity 31, assets 346, ratio $31/346 \approx 9.0$ percent.
>
> (d) The banks give up securities carried at 80 and receive 84 of reserves: assets become $200 + 20 + 134 = 354$ and equity $35 + 4 = 39$. Paying above book value raises bank capital directly, the most literal sense of the slide's statement.

> **Solution 15.15**
>
> (a) $\rho$ rises from 4 to $2 + 6 = 8$, so output falls by $90\cdot 4 = 360$. With $i = 0$, $\rho = 6$, still 2 above its pre-crisis value: the shortfall is $90\cdot 2 = 180$.
>
> (b) $\rho = 4$ with $i = 0$ requires $x = 4$, a fall of 2 points.
>
> (c) With $x = 5$, $\rho = 5$ and output is $90$ short. At a zero policy rate there is no crowding out, so $\Delta G = 90/3 = 30$ closes the gap.

> **Solution 15.16**
>
> (a) Before: yields $0.2$, $(0.2 + 0.8)/2 = 0.5$, $(0.2 + 0.8 + 1.6)/3 \approx 0.867$, $(0.2 + 0.8 + 1.6 + 2.4)/4 = 1.25$. After (path 0.2, 0.2, 0.2, 2.4): $0.2$, $0.2$, $0.2$, $3.0/4 = 0.75$. Changes: $0$, $-0.3$, $-0.667$, $-0.5$. The short end is fixed, the middle falls most.
>
> (b) Before $1.8 + 1.1 = 2.9$, after $1.8 + 0.9 = 2.7$. Under the pure expectations hypothesis (no term premium channel) the yield is $1.8$ both before and after: operation twist would have no effect.
>
> (c) Before: average expected rate $(0.1 + 0.1 + 0.1 + 1.0 + 2.0)/5 = 0.66$, yield $0.66 + 0.3 = 0.96$. After: $(0.1 + 0.1 + 0.75 + 1.75 + 2.5)/5 = 5.2/5 = 1.04$, yield $1.04 + 0.6 = 1.64$. The yield rises by $0.68$ points: $0.38$ through expected rates and $0.30$ through the term premium.

> **Solution 15.17**
>
> (a) False. Given $\pi^e = 0$ the best response is $\pi^D(0) = bK/(a + b^2) > 0$, with $L^D < L^C$: the promise is time inconsistent.
>
> (b) False. With $\pi = \pi^e$ the Phillips curve gives $y = y_n$; discretion only adds inflation, $bK/a$.
>
> (c) False. By Theorem 15.4, the bias is $bK/a$ with $K = (k - 1)y_n$; a bank that cares about output but aims at $y_n$ ($k = 1$), like the Fed's loss in the note, has no bias.
>
> (d) False. It is used when the policy rate is already at the zero lower bound; it works by lowering the spread $x$ in $\rho = i + x$ (and long-term yields), shifting the IS curve at an unchanged policy rate.
>
> (e) True. Equilibrium output is $y_n$ for every $\pi^\ast$ (Exercise 6). The target matters in practice through the zero lower bound (Section 15.9), which the model leaves out.

## 15.14 Summary

A central bank that would like output above its natural level faces a temptation once wage contracts are signed: surprise inflation raises output. Minimising the quadratic loss $\tfrac12[a(\pi - \pi^\ast)^2 + (y - ky_n)^2]$ subject to the Phillips curve $y = y_n + b(\pi - \pi^e)$, with expectations taken as given, gives the best response $\pi^D(\pi^e) = b(b\pi^e + K)/(a + b^2)$ with $K = (k - 1)y_n$. Rational expectations require the forecast to equal the response, a fixed point at which inflation is $bK/a$ above target and output is back at $y_n$: the **inflation bias** buys nothing. A binding promise of the target would achieve the same output without the inflation, but it is **time inconsistent**: once believed, breaking it lowers the loss, $L^D < L^C < L^{RE}$. Tying the bank's hands to inflation, or giving it an output target equal to the natural level, removes the bias.

In practice central banks lean against both inflation and output gaps, often through the **Taylor rule** $i = r^\ast + \pi^\ast + \gamma(\pi^e - \pi^\ast) + \delta(y - y_n)$, which raises the real rate when expected inflation rises only if $\gamma > 1$. The rule can prescribe negative rates, which the **zero lower bound** forbids; a higher inflation target leaves more room to cut. At the bound, central banks turned to **quantitative easing** and **credit easing**, which make banks' balance sheets safer and lower the spread in $\rho = i + x$, and to **forward guidance** and **operation twist**, which work on long-term rates through expected future short rates and the term premium. **Tapering** showed that the same channels work in reverse.

- Discretion: $\pi^D(0) = bK/(a + b^2)$, $y_n < y^D < ky_n$, $L^D = \tfrac12 aK^2/(a + b^2)$.
- Rational expectations: $\pi^{RE} = \pi^\ast + bK/a$, $y^{RE} = y_n$, $L^{RE} = \tfrac12K^2(a + b^2)/a$.
- Commitment: $\pi^C = \pi^\ast$, $y^C = y_n$, $L^C = \tfrac12 K^2$; time inconsistent whenever $K > 0$.
- The bias comes from the output target ($k > 1$), not from caring about output.
- Taylor rule real rate: $r = r^\ast + (\gamma - 1)(\pi^e - \pi^\ast) + \delta(y - y_n)$; lowest reachable real rate at the floor is $-\pi^e$.
- QE swaps risky bank assets for reserves; in the Holmström–Tirole lens it lowers $x$ and shifts IS right at a fixed policy rate.
- Forward guidance, operation twist and tapering act on long yields: average expected short rates plus a term premium.

## Sources

Course materials, MIT OpenCourseWare, 14.02 Principles of Macroeconomics, Spring 2014 ([course page](https://ocw.mit.edu/courses/14-02-principles-of-macroeconomics-spring-2014/)):

- Lecture notes, *Time Inconsistency and the Inflation Bias* (Notes for 14.02 Spring 2014, April 29, 2014): the Phillips curve and loss function, the discretionary, rational expectations and commitment solutions, time inconsistency and the ordering of losses, the prisoner's-dilemma remark, tying the central bank's hands and the ECB/Fed mandates, the role of the inflation target at the zero lower bound, and the Taylor rule. Sections 15.2 to 15.6 and 15.8 follow it.
- Lecture slides, *The Crisis: Where Are We?*: the inflation and time-inconsistency summary diagram (Section 15.5), monetary policy at the zero lower bound, quantitative easing and the Holmström–Tirole model, the Federal Reserve's balance sheet, the quantitative-easing T-accounts, quantitative easing and credit easing, and Fed tapering (Sections 15.9 to 15.11).
- Problem Set 5 and its solutions, Question 4 (time inconsistency and monetary policy): Worked example 15.4; Exercise 3 is adapted from it.
- Exam 3 (Spring 2014) and solutions, long question "Monetary policy with positive optimal inflation": Section 15.7, Worked example 15.5; Exercises 9 and 10 are adapted from it.
- Exam 3 (Fall 2011), question 2 on the FOMC's forward guidance and question 1's definitions of the yield curve and the liquidity trap: Section 15.11; Exercise 16(a) is inspired by it.
- Exam 1 (Fall 2011), question 4 on operation twist: Section 15.11 (no solution retained; the answer is the author's).
- Exam 2 (Spring 2014) and solutions, the liquidity-trap part of the long question on prices and the Phillips curve: Section 15.9.
- Exam 3 (Spring 2012) and solutions, true/false statement on moderate inflation and investment: Section 15.9.

Supplementary references (beyond the course):

- Finn E. Kydland and Edward C. Prescott, "Rules rather than discretion: the inconsistency of optimal plans", *Journal of Political Economy* 85(3), 1977.
- Robert J. Barro and David B. Gordon, "A positive theory of monetary policy in a natural rate model", *Journal of Political Economy* 91(4), 1983.
- Kenneth Rogoff, "The optimal degree of commitment to an intermediate monetary target", *Quarterly Journal of Economics* 100(4), 1985 (the conservative central banker; Exercise 7).
- John B. Taylor, "Discretion versus policy rules in practice", *Carnegie-Rochester Conference Series on Public Policy* 39, 1993 (the original rule and its coefficients).
- Ben S. Bernanke, "The crisis and the policy response", Stamp Lecture, London School of Economics, 13 January 2009 (quantitative easing versus credit easing).
- Board of Governors of the Federal Reserve System, statistical release H.4.1, *Factors Affecting Reserve Balances* (approximate balance-sheet figures quoted in Section 15.10), and FOMC statements of August and September 2011 and December 2013 (forward guidance, maturity extension and tapering dates).
- Olivier Blanchard, *Macroeconomics* (the course textbook; the time-inconsistency note describes itself as an extension of its Chapter 24), for the expectations hypothesis of the yield curve used in Section 15.11.
