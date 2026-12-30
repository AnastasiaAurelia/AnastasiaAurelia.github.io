## 11.1 A trade-off that would not stay put

Suppose you run a central bank and unemployment is 6 percent. You are told that by pushing demand harder you can bring it down to 4 percent, at the price of inflation one or two points higher. Is that a good deal? Before you can even ask the question you need to know whether the deal is real, and whether it lasts. Does a permanently lower unemployment rate cost a permanently higher, but stable, inflation rate? Or does the bill keep growing year after year?

This is not a classroom puzzle. A short question on a 14.02 exam (Spring 2012) describes Latin American countries that tried to hold unemployment below its natural rate with expansionary fiscal and monetary policy, and asks whether that choice is what pushed them into long episodes of high inflation that were hard to escape. The official answer is "True": by keeping unemployment low, these countries steadily changed price expectations, inflation climbed to very high levels, and getting it back down later required contractionary policy and a period of unemployment *above* the natural rate.

To see why, we need one equation that connects three things: inflation this year, the inflation people expected, and unemployment. That equation is the **expectations-augmented Phillips curve**, and the good news is that you already own all of its ingredients. Chapter 9 built wage setting and price setting, and Chapter 10 combined them into the aggregate supply (AS) relation between the price level and output. This chapter rewrites that relation in terms of *rates of change*. Nothing new is assumed; the AS relation is simply looked at through a different lens, and the new lens makes expectations visible.

The road through the chapter is as follows. Section 11.2 rewrites the AS relation exactly in terms of inflation. Section 11.3 makes two approximations that turn it into a straight line, and measures how good they are. Sections 11.4 and 11.5 read off what moves inflation and eliminate the markup and the catch-all variable in favour of the natural rate of unemployment. Section 11.6 asks how expectations themselves are formed, which is where the trade-off either survives or disappears. Sections 11.7 to 11.9 work out the consequences: the modified Phillips curve, the vertical long run, and what it costs to bring inflation down. Section 11.10 looks at what happens near zero inflation, where workers' resistance to nominal pay cuts changes the picture.

## 11.2 From aggregate supply to an inflation equation

### The AS relation, restated

Problem Set 4 of the course starts from the same two relations as Chapter 9, written with a particular functional form. Wage setting is

$$
W_t = P^e_t\,(1 - \alpha u_t + z),
$$

where $W_t$ is the nominal wage in year $t$, $P^e_t$ is the price level that wage setters expect for year $t$, $u_t$ is the unemployment rate, $z$ is the catch-all variable (unemployment benefits, bargaining power, employment protection), and $\alpha > 0$ measures how strongly unemployment weakens wage demands. This is a special case of the general form $W = P^e F(u, z)$ of Chapter 9 with $F(u, z) = 1 - \alpha u + z$. It has the two properties that matter: $F$ falls when $u$ rises (the partial derivative is $F_u = -\alpha < 0$) and rises when $z$ rises ($F_z = 1 > 0$). It is linear, which is what makes the algebra below short. (The problem-set statement writes the unemployment rate as a capital U and the parameter as $a$; we use $u$ and $\alpha$ to match Chapter 9 and the 2014 exam.)

Price setting is the cost-plus rule

$$
P_t = (1 + m)\,W_t ,
$$

where $m \ge 0$ is the markup of price over the wage, which is also the marginal cost of a unit of output when one worker produces one unit.

Substituting the wage into the price rule gives the AS relation, which is the first part of the problem set:

$$
P_t = P^e_t\,(1 + m)\,(1 - \alpha u_t + z).
$$

Read it as follows. Firms set prices as a markup on wages, wages are set with an eye on expected prices, and the factor $(1 - \alpha u_t + z)$ says how much more or less than the expected price level workers manage to obtain, given labour-market conditions. In Chapter 10 the same relation was written with output on the horizontal axis, using $u = 1 - Y/L$; here we keep $u$, because inflation and unemployment are what the Phillips curve relates.

### Inflation and expected inflation

The AS relation is about *levels*: today's price level and today's expected price level. Central banks and newspapers talk about *rates of change*. Define

$$
\pi_t = \frac{P_t}{P_{t-1}} - 1, \qquad \pi^e_t = \frac{P^e_t}{P_{t-1}} - 1 .
$$

The first is **inflation** in year $t$: the proportional increase of the price level over last year. The second is **expected inflation** in year $t$: the proportional increase that wage setters expect. Notice the denominator of $\pi^e_t$. It is last year's *actual* price $P_{t-1}$, not last year's expected price. This is the natural choice, because at the moment wages are set for year $t$, the price level of year $t-1$ is already known. In the language of the problem-set solution, $P_{t-1}$ is *predetermined* in year $t$: nothing that happens in year $t$ can change it. Expected inflation is therefore just the expected price level measured relative to a number everyone can see.

Equivalently, $P_t = (1 + \pi_t)P_{t-1}$ and $P^e_t = (1 + \pi^e_t)P_{t-1}$.

### The exact inflation form

Divide both sides of the AS relation by $P_{t-1}$. Dividing both sides of an equation by the same positive number keeps it true, and $P_{t-1} > 0$:

$$
\frac{P_t}{P_{t-1}} = \frac{P^e_t}{P_{t-1}}\,(1 + m)\,(1 - \alpha u_t + z).
$$

By the definitions just given, the left-hand side is $1 + \pi_t$ and the first factor on the right is $1 + \pi^e_t$. Nothing has been approximated yet.

> **Theorem 11.1 (the AS relation in inflation form)**
>
> Under wage setting $W_t = P^e_t(1 - \alpha u_t + z)$ and price setting $P_t = (1+m)W_t$, inflation, expected inflation and unemployment satisfy exactly
>
> $1 + \pi_t = (1 + \pi^e_t)\,(1 + m)\,(1 - \alpha u_t + z)$.
>
> Equivalently, with $X_t = (1+m)(1 - \alpha u_t + z) - 1$,
>
> $\pi_t - \pi^e_t = (1 + \pi^e_t)\,X_t$.

**Proof.** The first statement was derived above. For the second, write $(1+m)(1 - \alpha u_t + z) = 1 + X_t$, so that $1 + \pi_t = (1 + \pi^e_t)(1 + X_t) = 1 + \pi^e_t + X_t + \pi^e_t X_t$. Subtract $1 + \pi^e_t$ from both sides: $\pi_t - \pi^e_t = X_t(1 + \pi^e_t)$. ∎

The second form is worth staring at. The number $X_t$ depends only on labour-market conditions and on $m$ and $z$: it is the proportional gap between the price firms actually set and the price that was expected. Inflation exceeds expected inflation exactly when $X_t > 0$, which happens when unemployment is low enough that $(1+m)(1 - \alpha u_t + z) > 1$. So even before any approximation we can see the shape of the result: **low unemployment pushes inflation above expected inflation, high unemployment pushes it below.**

### The linear Phillips curve

The relation in Theorem 11.1 is a product, not a sum, which makes it awkward to draw and to reason with. The course, following the appendix of the textbook it uses, turns it into a sum by two approximations, which Section 11.3 studies carefully. Here is the result first.

Step 1. Expand the product $(1+m)(1 + z - \alpha u_t)$ and drop the small cross term $m(z - \alpha u_t)$:

$$
(1+m)(1 + z - \alpha u_t) \approx 1 + m + z - \alpha u_t .
$$

Step 2. Divide the inflation form by $1 + \pi^e_t$:

$$
\frac{1 + \pi_t}{1 + \pi^e_t} \approx 1 + m + z - \alpha u_t ,
$$

and replace the ratio on the left by $1 + \pi_t - \pi^e_t$. Then subtract 1 from both sides:

$$
\pi_t = \pi^e_t - \alpha u_t + (m + z).
$$

This is equation (1) of Problem Set 4, and it is the **expectations-augmented Phillips curve**. In words: inflation this year equals expected inflation, minus a term that rises with unemployment, plus a term that collects the markup and the wage-setting catch-all.

<!-- visual:f11-1 -->

> **Worked example 11.1: exact and approximate inflation**
>
> Take $m = 0.01$, $z = 0.015$ and $\alpha = 0.5$. Last year's price level is $P_{t-1} = 100$ and wage setters expect 3 percent inflation, so $P^e_t = 103$. Unemployment turns out to be $u_t = 0.04$.
>
> Exact route. The wage-setting factor is $1 - 0.5 \times 0.04 + 0.015 = 1 - 0.02 + 0.015 = 0.995$. The price level is $P_t = 103 \times 1.01 \times 0.995 = 103.50985$, so $\pi_t = 103.50985/100 - 1 = 0.0350985$, about 3.51 percent.
>
> Through Theorem 11.1. $X_t = 1.01 \times 0.995 - 1 = 1.00495 - 1 = 0.00495$, and $(1 + \pi^e_t)X_t = 1.03 \times 0.00495 = 0.0050985$. Adding $\pi^e_t = 0.03$ gives $0.0350985$ again. ✓
>
> Linear route. $\pi_t = 0.03 - 0.5 \times 0.04 + (0.01 + 0.015) = 0.03 - 0.02 + 0.025 = 0.035$, that is 3.5 percent.
>
> The two answers differ by $0.0000985$, less than one hundredth of a percentage point. Unemployment of 4 percent is low enough that prices come out about half a point above what wage setters expected.

Figure 11.1 shows the same comparison over a whole range of unemployment rates. The horizontal axis is the unemployment rate and the vertical axis is the inflation surprise $\pi_t - \pi^e_t$. The straight line is the linear Phillips curve; the curves are the exact relation of Theorem 11.1. In the left panel the parameters are those of Worked example 11.1 and expected inflation is 2 percent: line and curve are indistinguishable. Notice what happens in the same panel when expected inflation is 50 percent instead, and in the right panel, where $m$ and $z$ are large: the curves peel away from the line. The next section explains exactly why.

## 11.3 The approximations, and when they can be trusted

### The two rules

The second part of Problem Set 4 asks which approximations the derivation used and what they require. The solution names two rules,

$$
(1 + x)(1 + y) \approx 1 + x + y, \qquad \frac{1 + x}{1 + y} \approx 1 + x - y ,
$$

and says they work only when $x$ and $y$ are sufficiently small. We can do better than "sufficiently small": we can write down the error exactly.

> **Lemma 11.1 (the size of the errors)**
>
> For any numbers $x$ and $y$ with $y \ne -1$,
>
> $(1 + x)(1 + y) = 1 + x + y + xy$, and $\dfrac{1 + x}{1 + y} = 1 + x - y - \dfrac{y\,(x - y)}{1 + y}$.
>
> So the first rule makes an error of exactly $xy$, and the second an error of exactly $y(x - y)/(1 + y)$. If $|x| \le \varepsilon$ and $|y| \le \varepsilon$ with $\varepsilon < 1$, the first error is at most $\varepsilon^2$ and the second at most $2\varepsilon^2/(1 - \varepsilon)$ in size.

**Proof.** The first identity is the distributive law. For the second, multiply the candidate $1 + x - y$ by $1 + y$:

$$
(1 + x - y)(1 + y) = 1 + y + x + xy - y - y^2 = 1 + x + y(x - y).
$$

Dividing by $1 + y$ (allowed because $y \ne -1$) gives $1 + x - y = \dfrac{1 + x}{1 + y} + \dfrac{y(x - y)}{1 + y}$, which rearranges to the stated identity. For the bounds: $|xy| = |x|\,|y| \le \varepsilon^2$. And $|x - y| \le |x| + |y| \le 2\varepsilon$, while $|1 + y| \ge 1 - |y| \ge 1 - \varepsilon > 0$, so $|y(x - y)/(1 + y)| \le \varepsilon \cdot 2\varepsilon/(1 - \varepsilon)$. ∎

Both errors are *second order*: products of two small numbers. If $x$ and $y$ are a few hundredths, the errors are a few ten-thousandths. That is the precise meaning of "sufficiently small".

### What has to be small in the Phillips curve

Now match the letters. In Step 1 of Section 11.2, $x = m$ and $y = z - \alpha u_t$, and the error is $m(z - \alpha u_t)$. In Step 2, $x$ plays the role of $\pi_t$ and $y$ the role of $\pi^e_t$. So the derivation needs:

- the markup $m$ to be small;
- the wage-setting term $z - \alpha u_t$ to be small, which holds when $z$ and $\alpha u_t$ are each small (the error depends only on the size of the combination $z - \alpha u_t$);
- inflation and expected inflation to be small, which is the assumption most likely to fail in practice.

The last point is easiest to see from Theorem 11.1, which tells us the *exact* inflation surprise is $(1 + \pi^e_t)X_t$, while the linear curve uses only $X_t \approx m + z - \alpha u_t$. At 2 percent expected inflation the factor $1 + \pi^e_t = 1.02$ hardly matters. At 50 percent it multiplies the surprise by 1.5. The linear Phillips curve is a theory of *moderate* inflation. Countries in hyperinflation need the exact form, or better, the logarithmic form below.

> **Worked example 11.2: when the line misleads**
>
> Case A, large markup and benefits. Let $m = 0.25$, $z = 0.15$, $\alpha = 8$. The linear curve puts the natural rate (the unemployment rate with no surprise) at $(m + z)/\alpha = 0.40/8 = 0.05$. The exact relation has no surprise when $(1 + m)(1 + z - \alpha u) = 1$, that is $1.15 - 8u = 1/1.25 = 0.8$, so $u = 0.35/8 = 0.04375$. The approximation misplaces the natural rate by $0.625$ of a percentage point.
>
> At $u_t = 0.04$ with $\pi^e_t = 0.03$: exactly, $1 + \pi_t = 1.03 \times 1.25 \times (1.15 - 0.32) = 1.03 \times 1.25 \times 0.83 = 1.068625$, so $\pi_t = 6.8625$ percent. The linear curve says $\pi_t = 0.03 - 0.32 + 0.40 = 0.11$, that is 11 percent. The error is more than 4 points, because the dropped cross term $m(z - \alpha u_t) = 0.25 \times (0.15 - 0.32) = -0.0425$ is not small.
>
> Case B, high inflation. Keep the small parameters of Worked example 11.1 ($m = 0.01$, $z = 0.015$, $\alpha = 0.5$, $u_t = 0.04$, so $X_t = 0.00495$) but let $\pi^e_t = 0.50$. Exactly, $\pi_t - \pi^e_t = 1.5 \times 0.00495 = 0.007425$, so $\pi_t = 50.7425$ percent. The linear curve gives a surprise of $0.005$, so $\pi_t = 50.5$ percent. The level looks close, but the surprise, which is what the Phillips curve is about, is understated by a third.

### The logarithmic route

The 2014 exam writes wage setting with an exponential, $F(u, z) = e^{z - \alpha u}$, so that the AS relation reads $P_t = P^e_t(1 + m)e^{z - \alpha u_t}$. Its solution suggests deriving the inflation equation by taking natural logarithms and subtracting last year's log price. Let us do it. Dividing by $P_{t-1}$ as before gives $1 + \pi_t = (1 + \pi^e_t)(1 + m)e^{z - \alpha u_t}$, exactly. Taking logs turns products into sums, and $\ln e^{w} = w$:

$$
\ln(1 + \pi_t) = \ln(1 + \pi^e_t) + \ln(1 + m) + z - \alpha u_t .
$$

This is still exact. The only approximation left is $\ln(1 + x) \approx x$, applied to $\pi_t$, $\pi^e_t$ and $m$, and it gives the same linear Phillips curve $\pi_t = \pi^e_t + (m + z) - \alpha u_t$.

How good is $\ln(1 + x) \approx x$? For $x \ge 0$ we have the sandwich

$$
x - \frac{x^2}{2} \le \ln(1 + x) \le x .
$$

**Proof.** Let $g(x) = x - \ln(1 + x)$. Then $g(0) = 0$ and $g'(x) = 1 - 1/(1 + x) = x/(1 + x) \ge 0$ for $x \ge 0$, so $g$ never decreases and $g(x) \ge 0$: that is the right inequality. Let $h(x) = \ln(1 + x) - x + x^2/2$. Then $h(0) = 0$ and $h'(x) = 1/(1 + x) - 1 + x = x^2/(1 + x) \ge 0$, so $h(x) \ge 0$: the left inequality. ∎

So the error of $\ln(1 + x) \approx x$ is at most $x^2/2$. For $x = 0.03$ that is $0.00045$; for $x = 0.5$ it is $0.125$. Again: excellent for moderate inflation, poor for very high inflation. The log route has one advantage worth remembering: if we define inflation as the change in the *log* price level, $\ln P_t - \ln P_{t-1}$, the exponential form gives a Phillips curve that is exactly linear. Economists often do exactly that.

### Assumptions behind the derivation, collected

- Wage setters fix the nominal wage for the year on the basis of $P^e_t$; prices are a constant markup over wages.
- Labour productivity is constant (one worker, one unit of output), so wage inflation and price inflation are the same thing. With productivity growth they would differ by the growth rate.
- $m$, $z$, $\alpha u_t$, $\pi_t$ and $\pi^e_t$ are small, so that the second-order terms of Lemma 11.1 can be ignored.
- $m$, $z$ and $\alpha$ are constant over the period studied. When they move, the curve moves (Section 11.4).

From now on we use the linear Phillips curve as *the* model. That is what the course does, and the errors are negligible in the moderate-inflation examples that follow.

## 11.4 What moves inflation in a given year

The linear Phillips curve

$$
\pi_t = \pi^e_t - \alpha u_t + (m + z)
$$

has three groups of terms on the right, and each answers a question of the form "what happens to this year's inflation if...". Because the equation is linear, each partial derivative is a constant.

- $\partial \pi_t / \partial \pi^e_t = 1$. One more point of expected inflation means one more point of actual inflation, point for point. Wage setters who expect higher prices ask for proportionally higher nominal wages, firms pass those wages on, and the expectation fulfils itself. A 2012 exam (Exam 3, true/false question 2) makes this point directly: high expected inflation can cause high inflation, not only the other way round, because it shifts aggregate supply up.
- $\partial \pi_t / \partial u_t = -\alpha$. One more point of unemployment lowers inflation by $\alpha$ points, given expectations. A slacker labour market weakens wage demands, lowering costs and prices relative to what was expected.
- $\partial \pi_t / \partial m = \partial \pi_t / \partial z = 1$. A higher markup or a higher catch-all raises inflation one for one in the year it happens.

The third bullet is question 3 of Problem Set 4: given expected inflation and unemployment, what does an increase in unemployment benefits $z$ in year $t$ do to inflation in year $t$? Algebraically, $\Delta\pi_t = \Delta z$. Intuitively, as the problem-set solution explains, more generous benefits make unemployment less painful and strengthen workers' bargaining position. Nominal wages rise at every unemployment rate, so production costs rise and firms raise prices. Since last year's price level is predetermined, a higher price level this year *is* higher inflation this year.

The phrase "given expected inflation and unemployment" matters. It describes the impact effect, holding the other right-hand variables fixed. What happens over time, as unemployment and expectations respond, is the subject of Sections 11.6 to 11.8.

### The curve in the (u, π) plane

For fixed $\pi^e_t$, $m$ and $z$, the Phillips curve is a straight line in a diagram with unemployment on the horizontal axis and inflation on the vertical axis. Its slope is $-\alpha$. Its vertical intercept (at $u = 0$, a point of no economic meaning but useful for drawing) is $\pi^e_t + m + z$. Changes in expected inflation, $m$ or $z$ shift the whole line up or down without changing its slope; changes in unemployment move the economy *along* the line.

## 11.5 Eliminating m and z: the natural rate of unemployment

### The real problem

The numbers $m$ and $z$ are not observable. Nobody publishes "the catch-all variable". What *can* be estimated is the unemployment rate at which inflation stays at its expected value. Question 4 of Problem Set 4 asks us to rewrite the Phillips curve in terms of that rate.

### Definition and derivation

Recall from Chapter 9 that the **natural rate of unemployment** $u_n$ is the unemployment rate consistent with labour-market equilibrium when wage setters' expectations are correct, $P_t = P^e_t$. Since $P_t = (1 + \pi_t)P_{t-1}$ and $P^e_t = (1 + \pi^e_t)P_{t-1}$, correct price expectations are the same thing as correct inflation expectations, $\pi_t = \pi^e_t$.

> **Theorem 11.2 (natural rate and the gap form of the Phillips curve)**
>
> In the linear model $\pi_t = \pi^e_t - \alpha u_t + (m + z)$ with $\alpha > 0$:
>
> (a) the natural rate of unemployment is $u_n = \dfrac{m + z}{\alpha}$;
>
> (b) the Phillips curve can be written without $m$ and $z$ as $\pi_t = \pi^e_t - \alpha\,(u_t - u_n)$.

**Proof.** (a) At the natural rate, $\pi_t = \pi^e_t$ and $u_t = u_n$. Substituting into the Phillips curve: $\pi^e_t = \pi^e_t - \alpha u_n + (m + z)$. Subtract $\pi^e_t$ from both sides: $0 = -\alpha u_n + (m + z)$. Since $\alpha \ne 0$ we may divide by it: $u_n = (m + z)/\alpha$.

(b) From (a), $m + z = \alpha u_n$. Substitute into the Phillips curve: $\pi_t = \pi^e_t - \alpha u_t + \alpha u_n = \pi^e_t - \alpha(u_t - u_n)$. ∎

The rewritten curve is the one to remember:

$$
\pi_t - \pi^e_t = -\alpha\,(u_t - u_n).
$$

It says: **inflation exceeds expectations exactly when unemployment is below the natural rate, by $\alpha$ points per point of unemployment gap.** The markup and the catch-all have not vanished; they hide inside $u_n$. That is also question 5 of the problem set, "what is the value of $u_n$ in this economy?", whose answer is $(m + z)/\alpha$.

Part (a) gives the comparative statics at a glance, as the problem-set solution notes: the natural rate rises with $m$ and $z$ and falls with $\alpha$. These match Chapter 9: there, a higher markup (Section 9.10) or higher benefits (Section 9.9) raised $u_n$. A larger $\alpha$ means wage demands react strongly to unemployment, so less unemployment is needed to bring them into line with what firms can pay.

### Two checks against Chapter 9

First, the exact version. Without approximation, the natural rate solves $(1 + m)(1 - \alpha u_n + z) = 1$, which is Chapter 9's condition $F(u_n, z) = 1/(1 + m)$ for $F = 1 - \alpha u + z$. Solving, $u_n = \big(1 + z - 1/(1 + m)\big)/\alpha$. Since $1/(1 + m) = 1 - m + m^2 - \dots$, this is $(m + z)/\alpha$ plus terms of second order in $m$, the same kind of error as Lemma 11.1.

Second, the exponential form. Chapter 9 (Section 9.12) found, for $F = e^{z - \beta u}$, the exact natural rate $(\ln(1 + m) + z)/\beta$ and the approximation $(m + z)/\beta$. Chapter 9 called the slope parameter $\beta$ to avoid a clash with another symbol there; it is the same parameter as our $\alpha$. With $\ln(1 + m) \approx m$, the formula is exactly Theorem 11.2(a).

> **Worked example 11.3: computing and moving the natural rate**
>
> Take $\alpha = 0.5$ and $m + z = 0.025$ (for instance $m = 0.01$, $z = 0.015$). Then $u_n = 0.025/0.5 = 0.05$, five percent. These are the baseline numbers for the rest of the chapter.
>
> Exact check with $m = 0.01$, $z = 0.015$: $u_n = (1.015 - 1/1.01)/0.5 = (1.015 - 0.990099)/0.5 = 0.049802$. With the exponential form, $u_n = (\ln 1.01 + 0.015)/0.5 = (0.0099503 + 0.015)/0.5 = 0.049901$. Both are within 0.02 of a point of 5 percent: for parameters this small, the approximation costs nothing.
>
> Now raise benefits so that $z$ rises by $0.005$. At unchanged expectations and unemployment, inflation rises by half a point this year (Section 11.4). The natural rate rises to $0.030/0.5 = 0.06$: by $\Delta z/\alpha = 0.005/0.5 = 0.01$, a full point. If instead $\alpha$ rose to $0.625$, the natural rate would fall to $0.025/0.625 = 0.04$.
>
> Finally, the gap form at $u_t = 0.04$ and $\pi^e_t = 0.03$: $\pi_t = 0.03 - 0.5 \times (0.04 - 0.05) = 0.03 + 0.005 = 0.035$, the same answer as the linear route of Worked example 11.1, as it must be.

<!-- visual:f11-2 -->

Figure 11.2 draws the gap form. Unemployment is on the horizontal axis, inflation on the vertical axis. The solid line is the Phillips curve with zero expected inflation, the case the 2014 exam calls "the first case covered in class". With $\pi^e_t = 0$ the line crosses the horizontal axis exactly at $u_n = (m + z)/\alpha$, and its slope is $-\alpha$: these are the "intercepts and slope" the exam asks students to mark. The dashed line shows what happens after a law weakens trade unions, which lowers $z$: the line shifts down and to the left in parallel, and its horizontal intercept, the natural rate, moves to the left. A higher expected inflation, by contrast, would shift the line straight up by the amount of the increase, leaving its crossing with the horizontal line $\pi = \pi^e_t$ at $u_n$.

## 11.6 How expectations are formed

### The real problem

The Phillips curve $\pi_t = \pi^e_t - \alpha(u_t - u_n)$ is only half a theory. It says what inflation will be *given* expected inflation, but expected inflation is in people's heads. Until we say how $\pi^e_t$ is formed, we cannot say what happens when a central bank holds unemployment below $u_n$ for several years, which was the question of Section 11.1.

### A simple rule

Question 6 of Problem Set 4 proposes the rule

$$
\pi^e_t = \theta\,\pi_{t-1}, \qquad 0 \le \theta \le 1 ,
$$

and asks what it means in words. The problem-set answer: when inflation is positive in one year, wage setters expect it to be positive the next year as well; they believe inflation is *persistent*. The parameter $\theta$ (Greek "theta") measures how much of last year's inflation they carry into this year's expectation.

- $\theta = 0$: last year's inflation is ignored and expected inflation is zero. Wage setters behave as if the price level were expected to stay where it was.
- $\theta = 1$: expected inflation equals last year's inflation. Wage setters expect this year to look like last year.
- $0 < \theta < 1$: partial persistence. Expected inflation is a fraction of last year's.

This is a backward-looking, or *adaptive*, rule: expectations are built from the past. It is a modelling choice, not a law of nature, and Section 11.7 shows that the value of $\theta$ itself changes when the behaviour of inflation changes.

The lectures and exams of the course work with three cases, which the 2014 exam calls the first, second and third case covered in class:

| Case | Rule | Meaning |
|---|---|---|
| 1 | $\pi^e_t = 0$ | $\theta = 0$: the expected price level is last year's price level |
| 2 | $\pi^e_t = \pi_{t-1}$ | $\theta = 1$: expected inflation is last year's inflation |
| 3 | $\pi^e_t = \pi_t$ | expectations are always correct |

Case 3 is not of the form $\theta\pi_{t-1}$. It describes wage setters who correctly anticipate this year's inflation, which is what happens in the medium run of Chapter 10, or with fully flexible wages.

### The dynamics of inflation under the rule

Substitute the rule into the gap form of the Phillips curve:

$$
\pi_t = \theta\,\pi_{t-1} - \alpha\,(u_t - u_n).
$$

Now inflation this year depends on inflation last year. That single change turns a static relation into a *dynamic* one: what happens to inflation depends on the whole history of unemployment.

To see what this means, suppose policy holds unemployment at a constant level $\bar u$ (read "u bar") from year 1 on, starting from inflation $\pi_0$ in year 0. Write $c = \alpha(u_n - \bar u)$ for the constant push that the unemployment gap gives each year; $c > 0$ when unemployment is held *below* the natural rate. The recursion is $\pi_t = \theta\pi_{t-1} + c$.

> **Theorem 11.3 (inflation when unemployment is held constant)**
>
> Let $\pi_t = \theta\pi_{t-1} + c$ for $t = 1, 2, \ldots$ with given $\pi_0$. Then
>
> (a) if $\theta \ne 1$: $\pi_t = \theta^t \pi_0 + c\,\dfrac{1 - \theta^t}{1 - \theta}$;
>
> (b) if $\theta = 1$: $\pi_t = \pi_0 + c\,t$.
>
> Consequently, if $0 \le \theta < 1$, inflation converges to $\pi_\infty = c/(1 - \theta)$; if $\theta = 1$ and $c > 0$, inflation rises by $c$ every year without limit.

**Proof.** By induction on $t$. For $t = 0$, formula (a) gives $\theta^0\pi_0 + c(1 - 1)/(1 - \theta) = \pi_0$, which is correct. Suppose (a) holds for some $t$. Then

$$
\pi_{t+1} = \theta\pi_t + c = \theta^{t+1}\pi_0 + c\,\frac{\theta - \theta^{t+1}}{1 - \theta} + c\,\frac{1 - \theta}{1 - \theta} = \theta^{t+1}\pi_0 + c\,\frac{1 - \theta^{t+1}}{1 - \theta},
$$

which is (a) for $t + 1$. (We wrote $c$ as $c(1 - \theta)/(1 - \theta)$, allowed because $\theta \ne 1$, and added the numerators.) For (b), each year adds $c$ to the previous year's inflation, so after $t$ years $c$ has been added $t$ times. For the limit: if $0 \le \theta < 1$ then $\theta^t \to 0$, so $\pi_t \to 0 + c/(1 - \theta)$. If $\theta = 1$, $\pi_0 + ct$ grows without bound when $c > 0$. ∎

Here is the answer to Section 11.1. With $\theta < 1$, holding unemployment below the natural rate buys a higher but *stable* inflation rate. With $\theta = 1$ it buys *ever-increasing* inflation.

> **Worked example 11.4: holding unemployment two points below the natural rate**
>
> Use the baseline $\alpha = 0.5$, $u_n = 0.05$. Policy holds $\bar u = 0.03$ from year 1, starting from $\pi_0 = 0$. The yearly push is $c = 0.5 \times (0.05 - 0.03) = 0.01$, one percentage point.
>
> $\theta = 0$: $\pi_t = 0.01$ in every year. A permanent 2-point fall in unemployment costs a permanent 1 point of inflation. This is the original Phillips curve trade-off.
>
> $\theta = 0.5$: $\pi_1 = 0.01$, $\pi_2 = 0.5 \times 0.01 + 0.01 = 0.015$, $\pi_3 = 0.0175$, $\pi_4 = 0.01875$. The limit is $0.01/(1 - 0.5) = 0.02$. After 10 years, (a) gives $0.01 \times (1 - 0.5^{10})/0.5 = 0.02 \times (1 - 0.0009766) = 0.019980$.
>
> $\theta = 0.9$: $\pi_1 = 0.01$, $\pi_2 = 0.019$, $\pi_3 = 0.0271$, $\pi_5 = 0.01 \times (1 - 0.9^5)/0.1 = 0.1 \times 0.40951 = 0.040951$, $\pi_{10} = 0.1 \times (1 - 0.9^{10}) = 0.1 \times 0.651322 = 0.065132$. The limit is $0.01/0.1 = 0.10$: the same unemployment gap now costs ten times as much inflation in the long run.
>
> $\theta = 1$: $\pi_t = 0.01\,t$: 1 percent in year 1, 5 percent in year 5, 10 percent in year 10, 20 percent in year 20, with no end.
>
> The same policy, applied to the same labour market, has wildly different consequences depending on one parameter of expectations.

<!-- visual:i11-1 -->

The interactive above lets you run this experiment yourself. You choose $\theta$, the slope $\alpha$, the natural rate, the unemployment rate that policy holds, and for how many years it is held; after that, unemployment returns to the natural rate. The upper panel shows inflation year by year; the lower panel shows the same years as points in the (unemployment, inflation) plane. Start with $\theta = 1$ and the default 10 years at 3 percent: inflation climbs by one point a year and then, when unemployment returns to 5 percent, *stays* at 10 percent. Nothing pulls it back down, because with $\theta = 1$ inflation only falls if unemployment goes *above* the natural rate. Now slide $\theta$ to 0.5: inflation levels off near 2 percent during the policy and decays back toward zero afterwards. Watch the lower panel too: with $\theta = 0$ all the points lie on one downward-sloping line; with $\theta = 1$ they do not.

### Anchored expectations

*Beyond the course (an extension of the course's rule).* The rule $\pi^e_t = \theta\pi_{t-1}$ pulls expectations toward zero when $\theta < 1$. A natural generalisation pulls them toward some anchor $\bar\pi$ instead:

$$
\pi^e_t = (1 - \theta)\,\bar\pi + \theta\,\pi_{t-1}.
$$

When a central bank has an inflation target that people believe, $\bar\pi$ is that target. With $\theta = 0$ expectations are *fully anchored*: $\pi^e_t = \bar\pi$ whatever happened last year, and the Phillips curve becomes $\pi_t = \bar\pi - \alpha(u_t - u_n)$, a stable line through the point $(u_n, \bar\pi)$. With $\theta$ close to 1 expectations are *unanchored*: last year's surprise is carried forward almost entirely. Repeating the proof of Theorem 11.3 with $c$ replaced by $(1 - \theta)\bar\pi + \alpha(u_n - \bar u)$ shows that, at $\bar u = u_n$ and $\theta < 1$, inflation converges to $\bar\pi$. The course's rule is the special case $\bar\pi = 0$. Anchoring is why central banks care so much about credibility, a theme of Section 11.9 and of Chapter 15.

## 11.7 The modified Phillips curve and the vertical long run

### Change in inflation, not its level

With $\theta = 1$, the Phillips curve becomes

$$
\pi_t - \pi_{t-1} = -\alpha\,(u_t - u_n).
$$

The course calls this the **modified** Phillips curve, also known as the expectations-augmented or *accelerationist* Phillips curve. It relates the *change* in inflation to the unemployment gap. Unemployment below the natural rate makes inflation *rise*; unemployment above it makes inflation *fall*; at the natural rate, inflation stays wherever it was. This is why the natural rate is also called the NAIRU, the non-accelerating-inflation rate of unemployment.

The 2014 exam (multiple-choice question 5) tests the most common misreading. Under the second case, $\pi^e_t = \pi_{t-1}$, which inflation level is consistent with keeping output below its natural level: positive, negative, zero, or all of these? The answer is "all of these". Output below natural means unemployment above natural, which tells us only that inflation is *decreasing*. It could be falling from 10 percent to 8, from 2 percent to 0, or from 0 to minus 2. The modified curve pins down the change, never the level.

### The long run

What does the Phillips curve say when the economy settles down, with inflation and unemployment both constant? Call the constant values $\bar\pi$ and $\bar u$.

> **Theorem 11.4 (the long-run Phillips curve)**
>
> Suppose $\pi_t = \theta\pi_{t-1} - \alpha(u_t - u_n)$ with $\alpha > 0$, and that inflation and unemployment are constant, $\pi_t = \pi_{t-1} = \bar\pi$ and $u_t = \bar u$. Then
>
> $\alpha(\bar u - u_n) = -(1 - \theta)\,\bar\pi$.
>
> If $\theta = 1$, every constant inflation rate requires $\bar u = u_n$: the long-run Phillips curve is vertical at the natural rate. If $0 \le \theta < 1$, the long-run curve is the line $\bar\pi = \alpha(u_n - \bar u)/(1 - \theta)$, with slope $-\alpha/(1 - \theta)$, at least as steep as the short-run slope $-\alpha$ (equal when $\theta = 0$, strictly steeper when $0 < \theta < 1$).

**Proof.** Substitute the constant values: $\bar\pi = \theta\bar\pi - \alpha(\bar u - u_n)$. Move $\theta\bar\pi$ to the left: $(1 - \theta)\bar\pi = -\alpha(\bar u - u_n)$. If $\theta = 1$ the left side is zero, so $\alpha(\bar u - u_n) = 0$, and since $\alpha > 0$, $\bar u = u_n$, whatever $\bar\pi$ is. If $\theta < 1$, divide by $1 - \theta > 0$: $\bar\pi = \alpha(u_n - \bar u)/(1 - \theta)$, a line in $\bar u$ with slope $-\alpha/(1 - \theta)$. Since $0 < 1 - \theta \le 1$, the slope's size $\alpha/(1 - \theta)$ is at least $\alpha$. ∎

Numerical sanity check with $\alpha = 0.5$, $u_n = 0.05$, $\bar u = 0.04$ (one point below natural): $\theta = 0$ gives $\bar\pi = 0.005$; $\theta = 0.5$ gives $0.01$; $\theta = 0.9$ gives $0.05$. The long-run price of one point of unemployment rises from half a point of inflation to five points as $\theta$ goes from 0 to 0.9, and for $\theta = 1$ there is no price at which it can be bought permanently. These are the limits $c/(1 - \theta)$ of Theorem 11.3 with $c = 0.5 \times 0.01$.

The third case of the course, $\pi^e_t = \pi_t$, is even starker. Then $\pi_t - \pi^e_t = 0$ every year, so the gap form of the Phillips curve forces $u_t = u_n$ *every year*, not just in the long run. The exam solution describes this as a vertical modified Phillips curve. Demand policy can move inflation, but not unemployment.

### Can a single θ describe the United States?

Question 7 of Problem Set 4 asks whether one value of $\theta$ can account for the observed pattern of inflation and unemployment in the United States between 1950 and 2000. The answer in the solutions is no. Before the 1960s, a value of $\theta = 0$ fits the inflation and unemployment data well: there is a visible downward-sloping relation between the *level* of inflation and unemployment, the original Phillips curve. To fit the data after about 1970, one needs $\theta$ close to 1: the stable relation is then between the *change* in inflation and unemployment. (The solution refers students to the textbook's pages on this episode for the data; we do not reproduce them here.)

Why would $\theta$ change? The rule of Section 11.6 suggests the logic. If inflation is low on average and does not persist, a sensible wage setter ignores last year's figure, which is $\theta = 0$. Once inflation becomes consistently positive and persistent, ignoring it means being surprised year after year, and a sensible wage setter starts to build last year's inflation into wage demands, which pushes $\theta$ up toward 1. So the parameter that governs the trade-off depends on the behaviour of inflation, and therefore on policy. A policymaker who exploits the $\theta = 0$ trade-off by holding unemployment low, and so generates persistent inflation, destroys the very trade-off being exploited. That is the mechanism behind the Latin American question of Section 11.1.

<!-- visual:f11-3 -->

Figure 11.3 is an author-built illustration of this point; it uses model-generated data, not historical data. The same unemployment path, a regular cycle around a 5 percent natural rate, is fed into the Phillips curve twice: once with $\theta = 0$ and once with $\theta = 1$. In the left panel ($\theta = 0$), the points in the (unemployment, inflation) plane lie exactly on a downward-sloping line: the correlation is $-1$. In the middle panel ($\theta = 1$), the same unemployment path produces points that trace a loop, with correlation only about $-0.38$; a researcher looking for a Phillips curve in levels would conclude it had broken down. In the right panel the $\theta = 1$ data are replotted with the *change* in inflation on the vertical axis, and the line reappears, with slope $-\alpha$ and correlation $-1$. The relation did not disappear; it moved from levels to changes.

## 11.8 One reform, three expectation rules

### Closing the model

To trace an economy over time we need the demand side as well. Chapter 10 did this with AS-AD diagrams. Here we use a compact version in growth rates that appears in a 2012 exam of the course (the solution to the "Fire at Will!" question), which describes an economy by three equations:

$$
\begin{aligned}
u_t - u_{t-1} &= -\beta\,(g_{y,t} - \bar g) &&\text{(Okun's law)}\\
\pi_t - \pi_{t-1} &= -\alpha\,(u_t - u_n) &&\text{(Phillips curve, case 2)}\\
g_{y,t} &= g_{m,t} - \pi_t &&\text{(aggregate demand)}
\end{aligned}
$$

Here $g_{y,t}$ is the growth rate of output in year $t$, $\bar g$ is its normal growth rate, and $g_{m,t}$ is the growth rate of the nominal money supply. The first equation, **Okun's law**, says that unemployment falls when output grows faster than normal, by $\beta$ points per point of extra growth: faster growth means firms hire faster than the labour force and productivity grow. The third equation is the simplest aggregate demand relation in growth rates: output grows with real money balances, whose growth rate is nominal money growth minus inflation. It is the growth-rate version of an AD relation in which demand is proportional to $M/P$, holding fiscal policy fixed. For the experiments below we can swap the Phillips curve for its case 1 or case 3 version.

To keep the numbers clean we take $\bar g = 0$ (no trend growth) and, unless stated otherwise, constant money, $g_{m,t} = 0$, which is what "no fiscal or monetary policy" means in the exam. Then Okun's law and aggregate demand combine to

$$
u_t - u_{t-1} = \beta\,\pi_t .
$$

Falling prices raise real money balances, so demand and output grow and unemployment falls; rising prices do the opposite.

### The experiment

The 2014 exam's long question on prices, expected inflation and the Phillips curve runs the following experiment. In year 0 the economy is at its natural rate with stable prices. In year 1 a law weakens trade unions, lowering $z$. What happens to prices and output in year 1 and year 2? We put numbers on it: $\alpha = 0.5$, $\beta = 0.5$, the old natural rate $u_0 = 0.05$, and $z$ falls by $0.005$, so that by Theorem 11.2 the new natural rate is $u_n' = 0.05 - 0.005/0.5 = 0.04$. Inflation before the reform is $\pi_0 = 0$.

**Case 1, $\pi^e_t = 0$.** The Phillips curve is $\pi_t = -\alpha(u_t - u_n')$. Substitute $u_t = u_{t-1} + \beta\pi_t$:

$$
\pi_t = -\alpha\,(u_{t-1} + \beta\pi_t - u_n') \quad\Longrightarrow\quad \pi_t\,(1 + \alpha\beta) = -\alpha\,(u_{t-1} - u_n').
$$

So $\pi_t = -\alpha(u_{t-1} - u_n')/(1 + \alpha\beta)$, and then $u_t - u_n' = (u_{t-1} - u_n') + \beta\pi_t = (u_{t-1} - u_n')\big(1 - \alpha\beta/(1 + \alpha\beta)\big) = (u_{t-1} - u_n')/(1 + \alpha\beta)$. The unemployment gap shrinks by the factor $1/(1 + \alpha\beta) = 1/1.25 = 0.8$ each year.

**Case 3, $\pi^e_t = \pi_t$.** Expectations are always right, so $u_t = u_n'$ from year 1. Okun's law then gives the inflation needed to deliver the extra demand: $0.04 - 0.05 = 0.5\,\pi_1$, so $\pi_1 = -0.02$. In year 2 unemployment does not change, so $\pi_2 = 0$.

**Case 2, $\pi^e_t = \pi_{t-1}$.** The Phillips curve is $\pi_t = \pi_{t-1} - \alpha(u_t - u_n')$. Substituting $u_t = u_{t-1} + \beta\pi_t$ as before:

$$
\pi_t = \frac{\pi_{t-1} - \alpha\,(u_{t-1} - u_n')}{1 + \alpha\beta}.
$$

> **Worked example 11.5: the union reform under the three rules**
>
> Case 1. Year 1: $\pi_1 = -0.5 \times 0.01/1.25 = -0.004$ and $u_1 = 0.05 + 0.5 \times (-0.004) = 0.048$. Year 2: $\pi_2 = -0.5 \times 0.008/1.25 = -0.0032$ and $u_2 = 0.048 - 0.0016 = 0.0464$. Year 3: $\pi_3 = -0.00256$, $u_3 = 0.04512$. The gap $u_t - 0.04$ goes $0.01, 0.008, 0.0064, 0.00512$, shrinking by the factor 0.8.
>
> Case 2. Year 1 is identical to case 1 because $\pi_0 = 0$: $\pi_1 = -0.004$, $u_1 = 0.048$. Year 2: $\pi_2 = (-0.004 - 0.5 \times 0.008)/1.25 = -0.008/1.25 = -0.0064$ and $u_2 = 0.048 + 0.5 \times (-0.0064) = 0.0448$. Year 3: $\pi_3 = (-0.0064 - 0.5 \times 0.0048)/1.25 = -0.0088/1.25 = -0.00704$ and $u_3 = 0.0448 - 0.00352 = 0.04128$. Year 4: $\pi_4 = (-0.00704 - 0.5 \times 0.00128)/1.25 = -0.00768/1.25 = -0.006144$ and $u_4 = 0.04128 - 0.003072 = 0.038208$, *below* the new natural rate.
>
> Case 3. $u_1 = u_2 = 0.04$; $\pi_1 = -0.02$, $\pi_2 = 0$.

The table collects the first four years of the three paths.

| Year | Case 1: π | Case 1: u | Case 2: π | Case 2: u | Case 3: π | Case 3: u |
|---|---|---|---|---|---|---|
| 0 | 0 | 5.00% | 0 | 5.00% | 0 | 5.00% |
| 1 | −0.40% | 4.80% | −0.40% | 4.80% | −2.00% | 4.00% |
| 2 | −0.32% | 4.64% | −0.64% | 4.48% | 0 | 4.00% |
| 3 | −0.256% | 4.512% | −0.704% | 4.128% | 0 | 4.00% |
| 4 | −0.2048% | 4.4096% | −0.6144% | 3.8208% | 0 | 4.00% |

The table matches every qualitative answer in the exam solution, and adds magnitudes. In year 1, under cases 1 and 2, prices fall and unemployment lands strictly *between* the old and the new natural rate. The exam solution proves this by contradiction. Unemployment cannot jump all the way to the new natural rate, because on the new Phillips curve that would mean zero inflation, yet higher output requires more demand, which requires a lower price level. And it cannot stay at the old natural rate, because on the new curve that would mean falling prices, which would raise demand and output. In year 2 output rises again. Under case 3 the whole adjustment happens in year 1, with a one-time 2 percent fall in prices, and nothing more happens in year 2, again as in the exam solution.

Case 2 adds something the exam does not ask about. Because inflation only stops falling once unemployment reaches the natural rate, prices are still falling fast when the economy gets there; real money balances are still rising, and unemployment overshoots below 4 percent. Inflation must then climb back up. The economy approaches its new resting point in damped oscillations. Exercise 17 proves that the oscillations do die out and computes how fast.

### Holding output at the year-2 level

The exam then asks: if the government likes output at its year-2 level and wants to keep it there for ever, what must it do from year 3 on? Work in case 1. Holding output constant means $g_{y,t} = \bar g = 0$, so unemployment stays at $u_2 = 0.0464$. On the case 1 Phillips curve, inflation is then $\pi_t = -0.5 \times (0.0464 - 0.04) = -0.0032$ every year: prices keep falling by 0.32 percent a year, because unemployment is still above the new natural rate. With falling prices and constant money, real balances would grow and output would rise. To stop that, aggregate demand requires $g_{m,t} = g_{y,t} + \pi_t = 0 - 0.0032$: the money supply must *shrink* by 0.32 percent every year. The policy is contractionary, and it must continue for ever, because the moment it stops, the economy resumes its march toward the new natural rate. As the exam's explanation notes, monetary policy is the practical tool here, since government spending cannot be cut or taxes raised year after year without limit. (The printed answer key heads this part with "expansionary", but its own explanation, like the computation above, calls for contractionary policy; the explanation is the correct one.)

## 11.9 Disinflation: cost, speed and credibility

### The real problem

The second half of the Latin American story is the hard part. Once inflation is high and expectations have caught up with it ($\theta$ near 1), how do you bring it down, and what does it cost? The modified Phillips curve gives a blunt first answer: inflation falls only when unemployment is above the natural rate. The question is how much unemployment, for how long, and whether anything can reduce the bill.

### The cost does not depend on the speed

> **Theorem 11.5 (cumulative unemployment and disinflation)**
>
> Suppose that in years $t = 1, \ldots, T$ the Phillips curve $\pi_t = \pi^e_t - \alpha(u_t - u_n)$ holds with $\alpha > 0$ and a constant natural rate $u_n$, that expectations from year 2 on are $\pi^e_t = \pi_{t-1}$, and that year-1 expectations $\pi^e_1$ are whatever wage setters believe at the start. Then
>
> $\displaystyle\sum_{t=1}^{T} (u_t - u_n) = \frac{\pi^e_1 - \pi_T}{\alpha}$.
>
> In particular, if year-1 expectations are simply last year's inflation, $\pi^e_1 = \pi_0$, the cumulative excess unemployment needed to bring inflation from $\pi_0$ down to $\pi_T$ is $(\pi_0 - \pi_T)/\alpha$, whatever path unemployment follows.

**Proof.** The Phillips curve gives $u_t - u_n = (\pi^e_t - \pi_t)/\alpha$ for each year. Add these equations for $t = 1, \ldots, T$:

$$
\alpha\sum_{t=1}^{T}(u_t - u_n) = (\pi^e_1 - \pi_1) + (\pi_1 - \pi_2) + (\pi_2 - \pi_3) + \cdots + (\pi_{T-1} - \pi_T),
$$

where from the second term on we used $\pi^e_t = \pi_{t-1}$. Each intermediate $\pi_t$ appears once with a plus sign and once with a minus sign, so the sum *telescopes* to $\pi^e_1 - \pi_T$. Divide by $\alpha$. ∎

The unit of the left-hand side is the **point-year**: one percentage point of unemployment above the natural rate for one year. The ratio of point-years to points of disinflation is the unemployment-based analogue of what is often called the *sacrifice ratio* (a term from outside the course materials, usually measured in lost output rather than excess unemployment); in this model it equals $1/\alpha$. With $\alpha = 0.5$, each point of disinflation costs 2 point-years of excess unemployment.

The theorem says a gradual disinflation and a "cold turkey" one cost the same in total. Speed changes how the cost is spread over time, not its size.

> **Worked example 11.6: two disinflation plans with the same bill**
>
> Inflation is 10 percent, $\theta = 1$, $\alpha = 0.5$, $u_n = 0.05$. The target is zero.
>
> Gradual plan: hold unemployment at 7 percent, 2 points above natural. Each year $\pi_t - \pi_{t-1} = -0.5 \times 0.02 = -0.01$, so inflation goes 9, 8, ..., 0 percent: ten years, total cost $10 \times 2 = 20$ point-years.
>
> Cold turkey: hold unemployment at 10 percent, 5 points above natural. Each year inflation falls by $0.5 \times 0.05 = 0.025$: 7.5, 5, 2.5, 0 percent. Four years, total cost $4 \times 5 = 20$ point-years.
>
> Theorem 11.5 predicts both: $(0.10 - 0)/0.5 = 0.20$, that is 20 point-years.

### Credibility: the Inflatia experiment

Theorem 11.5 has an escape clause: the cost is $(\pi^e_1 - \pi_T)/\alpha$, and $\pi^e_1$ need not equal last year's inflation. If wage setters *believe* that inflation is about to fall, they build the lower inflation into year-1 wages, and part or all of the cost disappears. Whether they believe it is a question of credibility.

A question in the Fall 2011 version of the course's first exam sets up exactly this experiment. In the country of Inflatia, nominal wages are negotiated once a year, at the beginning of the year. Inflation has been 10 percent for many years, because the central bank raises the money supply each year by enough to keep it there, and everyone correctly expects 10 percent. The central bank's announcements, but not its actions, come before the wage negotiations. Four scenarios are considered: (i) the bank stops increasing the money supply without announcing it; (ii) it announces that the money supply will be held constant, nobody believes it, but it does hold it constant; (iii) it announces the policy, is believed, and carries it out; (iv) it announces the policy, is believed, and then reneges and raises the money supply by the usual amount anyway. The retained course materials contain the question but not its solution; the analysis below is ours, using the three-equation model of Section 11.8.

Inflatia is a different economy from the baseline of earlier sections, so we give it its own numbers: $\alpha = 1$, $\beta = 0.25$, a natural rate of 7 percent, and $\bar g = 0$. (The product $\alpha\beta = 0.25$ is the same as in Section 11.8; with these values unemployment stays in a sensible range in every scenario.) Start from the old steady state: $\pi_0 = 0.10$, $g_m = 0.10$, $u_0 = u_n$. In year 1 the Phillips curve and the combined Okun-plus-demand relation read

$$
\pi_1 = \pi^e_1 - \alpha\,(u_1 - u_n), \qquad u_1 - u_n = -\beta\,(g_{m,1} - \pi_1).
$$

The second holds because $u_0 = u_n$. Substitute the second into the first: $\pi_1 = \pi^e_1 + \alpha\beta(g_{m,1} - \pi_1)$. Collect $\pi_1$ on the left:

$$
\pi_1 = \frac{\pi^e_1 + \alpha\beta\, g_{m,1}}{1 + \alpha\beta}.
$$

Year-1 inflation is a weighted average of what wage setters expected and of money growth, with weights $1/(1 + \alpha\beta)$ and $\alpha\beta/(1 + \alpha\beta)$. With $\alpha\beta = 0.25$ the weights are 0.8 and 0.2. Expectations dominate, because wages are already fixed for the year.

> **Worked example 11.7: Inflatia, year 1**
>
> Baseline (no change): $\pi^e_1 = 0.10$, $g_{m,1} = 0.10$. Then $\pi_1 = (0.10 + 0.025)/1.25 = 0.10$ and $u_1 - u_n = -0.25 \times (0.10 - 0.10) = 0$. Nothing happens, as it should.
>
> (i) Unannounced stop: $\pi^e_1 = 0.10$, $g_{m,1} = 0$. Then $\pi_1 = 0.10/1.25 = 0.08$ and $u_1 - u_n = -0.25 \times (0 - 0.08) = 0.02$. Inflation falls to 8 percent, and unemployment jumps 2 points above natural, to 9 percent: a recession. Check on the Phillips curve: $0.10 - 1 \times 0.02 = 0.08$. ✓
>
> (ii) Announced but not believed: wage setters still expect 10 percent, and money growth is zero, so the numbers are the same as in (i). An announcement nobody believes is worth nothing.
>
> (iii) Announced and believed: $\pi^e_1 = 0$, $g_{m,1} = 0$. Then $\pi_1 = 0$ and $u_1 = u_n$. Inflation falls from 10 percent to zero in one year *with no rise in unemployment at all*. Theorem 11.5 agrees: the cost is $(\pi^e_1 - \pi_1)/\alpha = 0$.
>
> (iv) Believed, then reneged: $\pi^e_1 = 0$, $g_{m,1} = 0.10$. Then $\pi_1 = 0.025/1.25 = 0.02$ and $u_1 - u_n = -0.25 \times (0.10 - 0.02) = -0.02$. Inflation is a surprise 2 percent, unemployment falls 2 points below natural, to 5 percent: a boom.
>
> In AS-AD language: in (i) and (ii), AS shifts up by the expected 10 percent while AD shifts up by less, so output falls; in (iii) AS and AD both stay put in inflation terms; in (iv), AS does not shift up while AD does, so output rises.

What happens after year 1? In scenarios (i) and (ii), suppose money stays constant and from year 2 on $\pi^e_t = \pi_{t-1}$. The model of Section 11.8 with $g_m = 0$ gives $\pi_2 = 0.048$ with unemployment 3.2 points above natural, then $\pi_3 = 0.0128$ with 3.52 points, then $\pi_4 = -0.01792$ (deflation) with 3.072 points. Unemployment keeps rising while inflation is still above money growth, because real money balances are still shrinking; inflation then overshoots below zero before the economy settles. Inflation eventually settles at the new money growth rate, zero, so over the whole adjustment ($T \to \infty$, $\pi_T \to 0$) the excess unemployment adds up to $(0.10 - 0)/1 = 0.10$, that is 10 point-years, by Theorem 11.5. (With $\alpha = 1$ each point of disinflation costs one point-year; the baseline economy of Worked example 11.6, with $\alpha = 0.5$, pays twice as much.)

Scenario (iv) shows why credibility is fragile. The bank that reneges gets a boom in year 1. But from year 2, wage setters who were fooled expect $\pi^e_2 = \pi_1 = 2$ percent, money is growing at 10 percent, and inflation climbs back toward 10 percent: 5.2 percent in year 2, 8.72 percent in year 3. Unemployment stays below the natural rate for a few more years (3.2 and 3.52 points below it in years 2 and 3) and then the boom fades. The bank ends with its old inflation and a reputation for not meaning what it says, so the *next* announcement falls into scenario (ii). The temptation to renege after expectations have been set is the time-inconsistency problem that Chapter 15 studies formally.

<!-- visual:i11-2 -->

The interactive above is a laboratory for this section. It starts from Inflatia's 10 percent steady state. You choose the money growth the central bank announces, how far the announcement is believed (from 0, nobody, to 1, everybody), and the money growth it actually delivers. Year-1 expectations are the believed mixture $\pi^e_1 = c\, g^{\text{ann}} + (1 - c)\pi_0$; from year 2 on, expectations follow last year's inflation. The panels show inflation and unemployment over 30 years, and a readout keeps the running total of excess unemployment next to its prediction $(\pi^e_1 - \pi_T)/\alpha$ from Theorem 11.5. Try the four scenarios, then try partial credibility: with $c = 0.5$ and a credible stop, the long-run bill halves from 10 to 5 point-years.

### Back to Latin America

We can now give the full answer to the exam question of Section 11.1. Holding unemployment below the natural rate with expansionary policy, in an economy where expectations adapt, raises inflation year after year (Theorem 11.3 with $\theta = 1$) and, once inflation is persistent, pushes $\theta$ toward 1 (Section 11.7). Getting out then requires unemployment above the natural rate, with a total cost proportional to the inflation to be removed (Theorem 11.5), unless the central bank can make a disinflation announcement credible, which is exactly what a history of inflation makes difficult.

## 11.10 Near zero inflation: wage rigidity, deflation and closing a recessionary gap

### The real problem

Another question from the Fall 2011 exam asks: the US economy is operating below potential, with a recessionary gap; how would the gap close without government intervention, and under what conditions, if any, would a positive average inflation rate help? The first half is the adjustment mechanism of Chapter 10. The second half needs one more fact about wages.

### How a gap closes on its own

Unemployment above the natural rate means prices come in below expectations ($\pi_t < \pi^e_t$). Wage setters revise their expectations down, so wages and prices grow more slowly than before. With the money supply given, a lower price path means rising real money balances, lower interest rates, more investment and more demand. Output recovers and unemployment returns to the natural rate. In the growth model of Section 11.8 with $g_m = \bar g = 0$, the same mechanism is $u_t - u_{t-1} = \beta\pi_t$: unemployment falls only in years when inflation is *negative*, that is, when the price level actually falls. If average inflation is zero, closing a gap requires deflation.

### Workers resist nominal pay cuts

The fourth short question of the Spring 2012 exam states that workers' reluctance to take nominal pay cuts offers a feasible explanation of why the Phillips curve relation breaks down when there is deflation. The official answer is "True". Workers readily accept a cut in their *real* wage when it happens because their nominal wage rises more slowly than prices. They fight the same real cut when it requires their *nominal* wage to fall. So near or below zero inflation, the relation between the change in inflation and unemployment may disappear.

Here is how to put that into the model. Price setting $P_t = (1 + m)W_t$ with a constant markup means $P_t/P_{t-1} = W_t/W_{t-1}$: price inflation equals wage inflation exactly. If nominal wages cannot fall, $W_t \ge W_{t-1}$, then $\pi_t \ge 0$. The Phillips curve becomes *kinked*:

$$
\pi_t = \max\big\{\,0,\ \pi^e_t - \alpha\,(u_t - u_n)\,\big\}.
$$

Above the kink, everything in this chapter is unchanged. At the kink, extra unemployment no longer lowers inflation, so the slope of the curve is zero: the Phillips relation has broken down, exactly as the exam answer says.

<!-- visual:f11-4 -->

Figure 11.4 draws the kinked curve in case 2 ($\pi^e_t = \pi_{t-1}$) for two values of last year's inflation, 2 percent and 0. With last year's inflation at 2 percent, the ordinary line applies until unemployment reaches 9 percent, where it hits the zero floor. With last year's inflation at zero, the floor starts exactly at the natural rate: any unemployment above 5 percent leaves inflation at zero. Notice that the second curve is flat over the whole region where the economy needs inflation to fall.

> **Theorem 11.6 (a gap that does not close)**
>
> Suppose $g_m = \bar g = 0$, so that $u_t - u_{t-1} = \beta\pi_t$ with $\beta > 0$; the kinked curve holds with $\pi^e_t = \pi_{t-1}$; $\pi_0 = 0$; and $u_0 > u_n$. Then $\pi_t = 0$ and $u_t = u_0$ for every $t \ge 1$.

**Proof.** By induction; assume $\pi_{t-1} = 0$ and $u_{t-1} = u_0$ (true for $t = 1$). Suppose $\pi_t > 0$. Then the floor does not bind, so $\pi_t = -\alpha(u_t - u_n)$, while $u_t = u_{t-1} + \beta\pi_t > u_0 > u_n$; hence $\pi_t < 0$, a contradiction. So the case $\pi_t > 0$ is impossible; and $\pi_t < 0$ is impossible too, because the kinked curve gives $\pi_t \ge 0$ (the floor). Hence $\pi_t = 0$, and then $u_t = u_{t-1} + 0 = u_0$. This is consistent with the kinked curve, since $-\alpha(u_0 - u_n) < 0$ means the floor binds. ∎

Without deflation, real money balances never rise, so demand never recovers. The adjustment mechanism of Chapter 10 is switched off.

### Why positive average inflation helps

Now suppose average inflation is positive: money grows at $g_m > 0$ and inflation has been running at $g_m$. A gap can then close with inflation falling *below* money growth but staying positive. Real money balances grow at $g_m - \pi_t > 0$ without any nominal wage cut, and the floor never needs to bind.

> **Worked example 11.8: two economies hit by the same recession**
>
> Both economies have $\alpha = 0.5$, $\beta = 0.5$, $\bar g = 0$, $u_n = 0.05$, nominal wages that cannot fall, and $\pi^e_t = \pi_{t-1}$. A demand shock leaves both at $u_0 = 0.08$.
>
> Economy A, zero average inflation: $g_m = 0$, $\pi_0 = 0$. By Theorem 11.6, unemployment stays at 8 percent for ever and inflation at zero.
>
> Economy B, 3 percent average inflation: $g_m = 0.03$, $\pi_0 = 0.03$. Okun plus demand give $u_t = u_{t-1} - 0.5\,(0.03 - \pi_t)$. Year 1: $u_1 = 0.08 - 0.015 + 0.5\pi_1 = 0.065 + 0.5\pi_1$. On the Phillips curve, $\pi_1 = 0.03 - 0.5\,(u_1 - 0.05) = 0.03 - 0.5\,(0.015 + 0.5\pi_1) = 0.0225 - 0.25\pi_1$, so $1.25\pi_1 = 0.0225$ and $\pi_1 = 0.018$. Then $u_1 = 0.065 + 0.009 = 0.074$. The value is positive, so the floor does not bind.
>
> Year 2: $u_2 = 0.074 - 0.015 + 0.5\pi_2 = 0.059 + 0.5\pi_2$ and $\pi_2 = 0.018 - 0.5\,(0.009 + 0.5\pi_2)$, so $1.25\pi_2 = 0.0135$, $\pi_2 = 0.0108$, $u_2 = 0.0644$. Year 3: $u_3 = 0.0494 + 0.5\pi_3$ and $\pi_3 = 0.0108 - 0.5\,(-0.0006 + 0.5\pi_3)$, so $1.25\pi_3 = 0.0111$, $\pi_3 = 0.00888$, $u_3 = 0.05384$.
>
> In three years economy B has closed most of its 3-point gap without a single nominal wage cut; economy A has not moved.

That answers the exam question: positive average inflation helps **when nominal wages (or prices) are rigid downward**, because it lets real wages and real money balances adjust without nominal cuts. *Beyond the course:* a second condition, which connects to the liquidity trap of Chapter 8, is a nominal interest rate stuck at zero; there, falling prices raise the real interest rate and make the recession worse, so positive average inflation gives the economy room to escape. Economists have also used the wage floor argument to explain why inflation fell less than a linear Phillips curve would predict in deep recessions that started from low inflation.

## 11.11 Assumptions, edge cases and limitations

- **Moderate inflation.** The linear Phillips curve rests on the approximations of Section 11.3. At very high inflation, or with large markups and benefits, use the exact form $\pi_t - \pi^e_t = (1 + \pi^e_t)X_t$ or the logarithmic form.
- **Constant parameters.** $m$, $z$ and $\alpha$ are treated as fixed. Labour-market reforms, changes in competition or energy prices (Chapter 9) move $u_n$ and shift the curve, as in Section 11.8.
- **Backward-looking expectations.** The rule $\pi^e_t = \theta\pi_{t-1}$ is a description, not a theory of how people think. Section 11.7 showed that $\theta$ itself changes when the behaviour of inflation changes; Section 11.9 showed that a credible announcement can move expectations directly. Any prediction that holds $\theta$ fixed while policy changes dramatically should be treated with suspicion.
- **No productivity growth.** With productivity growing at rate $g_a$, wage inflation and price inflation differ by $g_a$, and the wage floor of Section 11.10 becomes $\pi_t \ge -g_a$ instead of $\pi_t \ge 0$.
- **One wage-setting date a year.** Inflatia's annual contracts make expectations matter for exactly one year. With overlapping contracts signed at different dates, even a fully credible disinflation has some cost, because some wages were fixed before the announcement. (This refinement is outside the course materials.)
- **Simple demand side.** The growth-rate model of Section 11.8 ignores fiscal policy, interest-rate dynamics and the open economy, all of which later chapters add. Its job is to show the logic of adjustment, not to forecast.
- **Edge case $\alpha = 0$.** If unemployment had no effect on wage demands, the natural rate $(m + z)/\alpha$ would not be defined, and inflation would simply equal expected inflation plus $m + z$ in every year. Unless $m + z = 0$, no level of unemployment could then make inflation equal its expected value, so there is no natural rate to speak of; if $m + z = 0$, every unemployment rate is "natural" and unemployment has no leverage over inflation at all.

## 11.12 Exercises

1. **(Concept)** (Adapted from Problem Set 4.) Expectations are formed by $\pi^e_t = \theta\pi_{t-1}$. (a) Explain in words what the rule says. (b) What do $\theta = 0$ and $\theta = 1$ say about the *price level* wage setters expect for year $t$? (c) Why might $\theta$ be close to 0 in a period when inflation is low and not persistent, and close to 1 when inflation is high and persistent?
2. **(Concept)** (Adapted from the Spring 2012 Exam 2 and Exam 3.) True, false or uncertain? Explain. (a) Countries that used expansionary policy to keep unemployment below its natural rate for years should expect high inflation that is hard to escape. (b) High inflation can lead to high expected inflation, but not the other way around. (c) Workers' reluctance to accept nominal pay cuts can explain why the Phillips curve relation breaks down when there is deflation.
3. **(Computation)** Let $P_{t-1} = 200$, $\pi^e_t = 0.04$, $m = 0.02$, $z = 0.01$, $\alpha = 0.6$ and $u_t = 0.06$, with wage setting $W_t = P^e_t(1 - \alpha u_t + z)$ and $P_t = (1+m)W_t$. Compute $P^e_t$, $P_t$, the exact $\pi_t$, and $\pi_t$ from the linear Phillips curve. Find the natural rate from Theorem 11.2 and check the gap form gives the linear answer. Also find the exact natural rate.
4. **(Computation)** (Adapted from Problem Set 4.) In the linear model let $\alpha = 0.8$, $m = 0.015$ and $z = 0.025$. (a) Find $u_n$. (b) With $\pi^e_t = 0.02$ and $u_t = 0.05$, find $\pi_t$. (c) Unemployment benefits rise so that $z = 0.033$. Holding $\pi^e_t$ and $u_t$ fixed, find the new $\pi_t$ and explain the mechanism. (d) Find the new natural rate.
5. **(Concept)** (Adapted from the 2014 Exam 2.) Expectations follow $\pi^e_t = \pi_{t-1}$. (a) The government keeps output below its natural level. Which inflation levels are possible: positive, negative, zero? (b) Inflation is 6 percent and rising. What can you say about unemployment? (c) Unemployment is above the natural rate. Must inflation be negative?
6. **(Computation)** With $\alpha = 0.4$ and $u_n = 0.06$, policy holds $u_t = 0.045$ from year 1. Initial inflation is $\pi_0 = 0.02$ and $\theta = 0.75$. Find $\pi_1$, $\pi_2$ and the limit of $\pi_t$. After how many years is inflation within 0.1 percentage point of its limit?
7. **(Proof)** (a) Using Lemma 11.1, show that if $|x| \le 0.05$ and $|y| \le 0.05$, the product rule errs by at most $0.0025$ and the quotient rule by at most about $0.00526$. (b) Writing $y = z - \alpha u_t$, prove that the linear Phillips curve's inflation minus the exact inflation equals $-m\,y - \pi^e_t X_t$, where $X_t = (1+m)(1+y) - 1$. (c) Evaluate both pieces for the numbers of Exercise 3 and check the total.
8. **(Proof)** Prove that $x - x^2/2 \le \ln(1 + x) \le x$ for $x \ge 0$. Use it to bound the error of $\ln(1 + m) \approx m$ for $m = 0.1$, and of $\ln(1 + \pi) \approx \pi$ for $\pi = 0.5$, and compare with the actual errors.
9. **(Derivation)** (Adapted from the 2014 Exam 2.) Let $P_t = P^e_t(1 + m)e^{z - \alpha u_t}$. (a) Show that $\ln(1 + \pi_t) = \ln(1 + \pi^e_t) + \ln(1 + m) + z - \alpha u_t$ exactly. (b) Find the exact natural rate and show that $\ln(1 + \pi_t) - \ln(1 + \pi^e_t) = -\alpha(u_t - u_n)$ exactly. (c) With $m = 0.05$, $z = 0.02$, $\alpha = 1.2$, compute the exact and approximate natural rates. (d) With $\pi^e_t = 0.03$ and $u_t = 0.04$, compute $\pi_t$ exactly and from the linear curve.
10. **(Proof)** Expectations are anchored: $\pi^e_t = (1 - \theta)\bar\pi + \theta\pi_{t-1}$ with $0 \le \theta < 1$. (a) Show that if inflation and unemployment are constant at $\pi_{ss}$ and $\bar u$, then $(1 - \theta)(\pi_{ss} - \bar\pi) = \alpha(u_n - \bar u)$, so the long-run curve passes through $(u_n, \bar\pi)$. (b) With $\theta = 0.6$, $\alpha = 0.5$, $\bar\pi = 0.02$, $u_n = 0.05$ and $\bar u = 0.045$, find $\pi_{ss}$. (c) What happens to the long-run slope as $\theta \to 1$?
11. **(Computation)** (Adapted from the 2014 Exam 2.) Use the model of Section 11.8 with case 1 expectations ($\pi^e_t = 0$), $\alpha = 0.4$, $\beta = 0.5$, $\bar g = 0$ and constant money. Unemployment starts at $u_0 = 0.06$ and a reform lowers the natural rate to $u_n' = 0.05$. Find $\pi_1$, $u_1$, $\pi_2$, $u_2$, a general formula for $u_t - u_n'$, and how many years it takes for the gap to fall below half its initial size.
12. **(Application)** (Adapted from the 2014 Exam 2.) In Exercise 11 the government wants to keep unemployment at $u_2$ for ever from year 3 on. What money growth is required each year? Is the policy expansionary or contractionary, and why must it be permanent?
13. **(Application)** Inflation is 8 percent, $\theta = 1$, $\alpha = 0.6$, and the target is 2 percent. (a) Find the total excess unemployment needed. (b) Plan A keeps unemployment 2 points above natural; plan B keeps it 5 points above. Give inflation year by year under each plan and the total cost. (c) If half of the wage setters believe the announced target at the start of year 1, so that $\pi^e_1 = 0.5 \times 0.02 + 0.5 \times 0.08$, what is the total cost of reaching 2 percent?
14. **(Application)** (Adapted from the Fall 2011 Exam 1, Inflatia.) Inflation has been 6 percent for years with money growth 6 percent. Use the year-1 formula of Section 11.9 with $\alpha = 0.5$, $\beta = 0.4$, $\bar g = 0$ and $u_0 = u_n$. Find year-1 inflation and the unemployment gap in scenarios (i) to (iv), where the new money growth is zero. Then find them when the stop is announced and believed by half of the wage setters ($c = 0.5$).
15. **(Application)** (Adapted from the Spring 2012 Exam 2.) An economy is described by $u_t - u_{t-1} = -0.4\,(g_{y,t} - 0.025)$, $\pi_t - \pi_{t-1} = -0.5\,(u_t - 0.06)$ and $g_{y,t} = g_{m,t} - \pi_t$. Last year $u_{t-1} = 0.07$ and $\pi_{t-1} = 0.02$. (a) What money growth keeps inflation at 2 percent this year? (b) If instead the central bank sets money growth at 5 percent, find this year's inflation and unemployment.
16. **(Application)** (Adapted from the Fall 2011 Exam 1.) Use the setting of Worked example 11.8 (nominal wages cannot fall, $\alpha = \beta = 0.5$, $\bar g = 0$, $u_n = 0.05$, $\pi^e_t = \pi_{t-1}$) with $u_0 = 0.07$. (a) Average inflation and money growth are 2 percent. Find inflation and unemployment in years 1 and 2. (b) Repeat with 1 percent. Show that the floor binds in year 2 and find $u_2$. (c) Explain why unemployment still falls while the floor binds, and why it would not with zero money growth.
17. **(Proof)** Take the model of Section 11.8 in case 2 with constant money growth $g_m$ and normal growth $\bar g$. Let $p_t = \pi_t - (g_m - \bar g)$ and $x_t = u_t - u_n$, and $k = \alpha\beta$. (a) Show that $p_t = (p_{t-1} - \alpha x_{t-1})/(1 + k)$ and $x_t = (\beta p_{t-1} + x_{t-1})/(1 + k)$. (b) Show the eigenvalues of this linear map are $(1 \pm i\sqrt{k})/(1 + k)$, with modulus $1/\sqrt{1 + k}$, and conclude that the economy converges to $\pi = g_m - \bar g$, $u = u_n$. (c) For $\alpha = 1$ and $\beta = 0.25$ (Inflatia) compute the modulus and the period of the oscillation, and check the formulas against year 1 of Inflatia scenario (i).

### Solutions

> **Solution 11.1**
>
> (a) Wage setters expect a fraction $\theta$ of last year's inflation to carry over into this year: they believe inflation is persistent, more so the larger $\theta$ is.
>
> (b) Since $P^e_t = (1 + \pi^e_t)P_{t-1}$: with $\theta = 0$, $P^e_t = P_{t-1}$, so wage setters expect the price level to stay where it was last year (the 2014 exam's first case). With $\theta = 1$, $P^e_t = (1 + \pi_{t-1})P_{t-1}$: they expect prices to rise by the same proportion as last year.
>
> (c) If inflation is low on average and does not persist, last year's figure is a poor guide to this year's, and the best simple forecast is close to zero: $\theta$ near 0. If inflation is consistently high and persistent, ignoring it would mean underpredicting prices year after year, so wage setters learn to build last year's inflation into their demands: $\theta$ near 1. This is the course's explanation of why no single $\theta$ fits the United States from 1950 to 2000.

> **Solution 11.2**
>
> (a) True (the official answer). Holding $u$ below $u_n$ makes inflation exceed expectations year after year. As expectations adapt ($\theta$ rising toward 1), inflation keeps climbing (Theorem 11.3). Bringing it back down requires unemployment above $u_n$, with a cumulative cost proportional to the inflation to be removed (Theorem 11.5), unless a disinflation can be made credible.
>
> (b) False. In the Phillips curve $\pi_t = \pi^e_t - \alpha(u_t - u_n)$, a higher $\pi^e_t$ raises $\pi_t$ one for one at given unemployment: AS shifts up. If policy does not accommodate, prices rise (by less than expected) and unemployment rises; if policy wants unemployment at its natural level, it must raise demand and deliver the expected inflation. Expectations are self-fulfilling.
>
> (c) True (the official answer). Workers accept real wage cuts that come from nominal wages rising more slowly than prices, but resist nominal cuts. With constant markup, wage inflation equals price inflation, so a floor on nominal wage growth at zero puts a floor on inflation at zero. Near zero inflation, more unemployment no longer lowers inflation, and the relation between the change in inflation and unemployment disappears.

> **Solution 11.3**
>
> $P^e_t = 1.04 \times 200 = 208$. The wage factor is $1 - 0.6 \times 0.06 + 0.01 = 1 - 0.036 + 0.01 = 0.974$, and $(1 + m) \times 0.974 = 1.02 \times 0.974 = 0.99348$. So $P_t = 208 \times 0.99348 = 206.64384$ and $\pi_t = 206.64384/200 - 1 = 0.0332192$.
>
> Check with Theorem 11.1: $X_t = 0.99348 - 1 = -0.00652$, $(1 + \pi^e_t)X_t = 1.04 \times (-0.00652) = -0.0067808$, and $0.04 - 0.0067808 = 0.0332192$. ✓
>
> Linear curve: $\pi_t = 0.04 - 0.036 + 0.03 = 0.034$.
>
> Natural rate: $u_n = (0.02 + 0.01)/0.6 = 0.05$. Gap form: $\pi_t = 0.04 - 0.6 \times (0.06 - 0.05) = 0.04 - 0.006 = 0.034$, the same as the linear curve. ✓
>
> Exact natural rate: $(1 + z - 1/(1 + m))/\alpha = (1.01 - 0.980392)/0.6 = 0.029608/0.6 = 0.049346$.

> **Solution 11.4**
>
> (a) $u_n = (0.015 + 0.025)/0.8 = 0.04/0.8 = 0.05$.
>
> (b) $\pi_t = 0.02 - 0.8 \times (0.05 - 0.05) = 0.02$.
>
> (c) $\pi_t = 0.02 - 0.8 \times 0.05 + (0.015 + 0.033) = 0.02 - 0.04 + 0.048 = 0.028$. Inflation rises by $\Delta z = 0.008$, that is 0.8 points. Higher benefits strengthen workers' bargaining position, so nominal wages rise at every unemployment rate; firms pass the higher costs into prices; since $P_{t-1}$ is predetermined, a higher $P_t$ is higher inflation.
>
> (d) $u_n = (0.015 + 0.033)/0.8 = 0.048/0.8 = 0.06$. At the old $u_t = 0.05$ unemployment is now one point *below* the new natural rate, which is the gap form's reading of (c): $0.02 - 0.8 \times (0.05 - 0.06) = 0.028$. ✓

> **Solution 11.5**
>
> (a) All three. Output below natural means $u_t > u_n$, so $\pi_t - \pi_{t-1} = -\alpha(u_t - u_n) < 0$: inflation is falling. That restricts the change, not the level: from 10 to 8 percent, from 2 to 0, or from 0 to minus 2 are all consistent.
>
> (b) Rising inflation means $\pi_t - \pi_{t-1} > 0$, so $u_t < u_n$: unemployment is below the natural rate. The level of 6 percent tells us nothing extra.
>
> (c) No. It only means inflation is lower than last year. If last year's inflation was 5 percent and the gap is one point with $\alpha = 0.5$, inflation is 4.5 percent.

> **Solution 11.6**
>
> The push is $c = \alpha(u_n - \bar u) = 0.4 \times 0.015 = 0.006$. Then $\pi_1 = 0.75 \times 0.02 + 0.006 = 0.021$ and $\pi_2 = 0.75 \times 0.021 + 0.006 = 0.02175$. The limit is $c/(1 - \theta) = 0.006/0.25 = 0.024$.
>
> By Theorem 11.3, $\pi_t - 0.024 = 0.75^t(\pi_0 - 0.024) = -0.004 \times 0.75^t$. We need $0.004 \times 0.75^t \le 0.001$, i.e. $0.75^t \le 0.25$, i.e. $t \ge \ln 0.25/\ln 0.75 = 4.82$. So 5 years. Check: $0.004 \times 0.75^4 = 0.001266 > 0.001$ and $0.004 \times 0.75^5 = 0.000949 \le 0.001$.

> **Solution 11.7**
>
> (a) Product rule: the error is $xy$, and $|xy| \le 0.05 \times 0.05 = 0.0025$. Quotient rule: the error is $y(x - y)/(1 + y)$; $|y| \le 0.05$, $|x - y| \le 0.10$ and $|1 + y| \ge 0.95$, so the error is at most $0.005/0.95 = 0.005263$.
>
> (b) Linear: $\pi^{\text{lin}} = \pi^e_t + m + y$. Exact (Theorem 11.1): $\pi_t = \pi^e_t + (1 + \pi^e_t)X_t$ with $X_t = m + y + my$. Subtract: $\pi^{\text{lin}} - \pi_t = m + y - X_t - \pi^e_t X_t = m + y - m - y - my - \pi^e_t X_t = -my - \pi^e_t X_t$. The first piece comes from the product rule (Step 1), the second from treating $(1 + \pi_t)/(1 + \pi^e_t)$ as $1 + \pi_t - \pi^e_t$ (Step 2).
>
> (c) $y = 0.01 - 0.036 = -0.026$, so $-my = -0.02 \times (-0.026) = 0.00052$. $X_t = -0.00652$, so $-\pi^e_t X_t = -0.04 \times (-0.00652) = 0.0002608$. Total $0.0007808$, and indeed $0.034 - 0.0332192 = 0.0007808$. ✓

> **Solution 11.8**
>
> The proof is the one in Section 11.3: $g(x) = x - \ln(1 + x)$ has $g(0) = 0$ and $g'(x) = x/(1 + x) \ge 0$, so $g \ge 0$; $h(x) = \ln(1 + x) - x + x^2/2$ has $h(0) = 0$ and $h'(x) = x^2/(1 + x) \ge 0$, so $h \ge 0$. Hence $0 \le x - \ln(1 + x) \le x^2/2$.
>
> For $m = 0.1$: the bound is $0.01/2 = 0.005$. Actually $\ln 1.1 = 0.0953102$, so the error is $0.0046898$, just inside the bound.
>
> For $\pi = 0.5$: the bound is $0.125$. Actually $\ln 1.5 = 0.4054651$, error $0.0945349$. Both errors are of the size $x^2/2$ predicts; at 50 percent inflation the approximation is off by more than 9 points.

> **Solution 11.9**
>
> (a) Divide by $P_{t-1}$: $1 + \pi_t = (1 + \pi^e_t)(1 + m)e^{z - \alpha u_t}$. Take logs; the log of a product is the sum of the logs and $\ln e^{w} = w$: $\ln(1 + \pi_t) = \ln(1 + \pi^e_t) + \ln(1 + m) + z - \alpha u_t$.
>
> (b) At the natural rate $\pi_t = \pi^e_t$, so $0 = \ln(1 + m) + z - \alpha u_n$ and $u_n = (\ln(1 + m) + z)/\alpha$. Then $\ln(1 + m) + z = \alpha u_n$, and substituting into (a) gives $\ln(1 + \pi_t) - \ln(1 + \pi^e_t) = -\alpha(u_t - u_n)$, with no approximation.
>
> (c) $\ln 1.05 = 0.0487902$, so $u_n = (0.0487902 + 0.02)/1.2 = 0.0573251$. Approximately, $(0.05 + 0.02)/1.2 = 0.0583333$.
>
> (d) $\ln(1 + \pi_t) = \ln 1.03 - 1.2 \times (0.04 - 0.0573251) = 0.0295588 + 0.0207902 = 0.0503490$, so $\pi_t = e^{0.0503490} - 1 = 0.051638$. Linear: $\pi_t = 0.03 - 1.2 \times (0.04 - 0.0583333) = 0.03 + 0.022 = 0.052$.

> **Solution 11.10**
>
> (a) Substitute the constant values into $\pi_t = (1 - \theta)\bar\pi + \theta\pi_{t-1} - \alpha(u_t - u_n)$: $\pi_{ss} = (1 - \theta)\bar\pi + \theta\pi_{ss} - \alpha(\bar u - u_n)$. Move $\theta\pi_{ss}$ to the left: $(1 - \theta)\pi_{ss} - (1 - \theta)\bar\pi = \alpha(u_n - \bar u)$, which is the claim. At $\bar u = u_n$ the right side is zero and $1 - \theta > 0$, so $\pi_{ss} = \bar\pi$.
>
> (b) $\pi_{ss} = 0.02 + 0.5 \times 0.005/0.4 = 0.02 + 0.00625 = 0.02625$.
>
> (c) The long-run curve is $\pi_{ss} = \bar\pi + \alpha(u_n - \bar u)/(1 - \theta)$, with slope $-\alpha/(1 - \theta)$. As $\theta \to 1$ the slope's size grows without bound: the long-run curve becomes vertical, as in Theorem 11.4.

> **Solution 11.11**
>
> With $u_t = u_{t-1} + \beta\pi_t$ and $\pi_t = -\alpha(u_t - u_n')$ we found $\pi_t = -\alpha(u_{t-1} - u_n')/(1 + \alpha\beta)$ and $u_t - u_n' = (u_{t-1} - u_n')/(1 + \alpha\beta)$. Here $\alpha\beta = 0.2$.
>
> Year 1: $\pi_1 = -0.4 \times 0.01/1.2 = -0.0033333$ and $u_1 = 0.06 + 0.5 \times (-0.0033333) = 0.0583333$. Year 2: $\pi_2 = -0.4 \times 0.0083333/1.2 = -0.0027778$ and $u_2 = 0.0583333 - 0.0013889 = 0.0569444$.
>
> In general $u_t - 0.05 = 0.01/1.2^t$. The gap is below half its initial size when $1.2^t > 2$, i.e. $t > \ln 2/\ln 1.2 = 3.80$: in year 4 ($1.2^3 = 1.728$, $1.2^4 = 2.0736$).

> **Solution 11.12**
>
> Constant unemployment requires $g_{y,t} = \bar g = 0$. On the case 1 curve, $\pi_t = -0.4 \times (0.0569444 - 0.05) = -0.0027778$ in every year. Aggregate demand then requires $g_{m,t} = g_{y,t} + \pi_t = -0.0027778$: the money supply must shrink by about 0.28 percent a year.
>
> The policy is contractionary: left alone, falling prices would raise real balances and push output up toward the new natural level; shrinking the money supply exactly offsets that. It must be permanent because unemployment stays above the new natural rate, so prices keep falling; the first year the policy stops, real balances grow and output resumes its rise.

> **Solution 11.13**
>
> (a) By Theorem 11.5, $(0.08 - 0.02)/0.6 = 0.10$: 10 point-years.
>
> (b) Plan A: $\Delta\pi = -0.6 \times 0.02 = -0.012$ per year, so inflation goes 6.8, 5.6, 4.4, 3.2, 2.0 percent; 5 years, cost $5 \times 2 = 10$ point-years. Plan B: $\Delta\pi = -0.6 \times 0.05 = -0.03$, so 5, then 2 percent; 2 years, cost $2 \times 5 = 10$ point-years. Same bill, different timing.
>
> (c) $\pi^e_1 = 0.01 + 0.04 = 0.05$. Theorem 11.5 gives $(0.05 - 0.02)/0.6 = 0.05$: 5 point-years, half the cost. For instance, a gap of 5 points in year 1 brings inflation from the expected 5 percent straight to $0.05 - 0.6 \times 0.05 = 0.02$.

> **Solution 11.14**
>
> Here $\alpha\beta = 0.2$, so $\pi_1 = (\pi^e_1 + 0.2\,g_{m,1})/1.2$ and $u_1 - u_n = -0.4\,(g_{m,1} - \pi_1)$.
>
> (i) and (ii): $\pi^e_1 = 0.06$, $g = 0$. Then $\pi_1 = 0.06/1.2 = 0.05$ and the gap is $-0.4 \times (0 - 0.05) = 0.02$: two points of extra unemployment.
>
> (iii): $\pi^e_1 = 0$, $g = 0$: $\pi_1 = 0$, gap 0.
>
> (iv): $\pi^e_1 = 0$, $g = 0.06$: $\pi_1 = 0.012/1.2 = 0.01$ and the gap is $-0.4 \times (0.06 - 0.01) = -0.02$, a boom.
>
> Half credibility: $\pi^e_1 = 0.5 \times 0 + 0.5 \times 0.06 = 0.03$, $g = 0$: $\pi_1 = 0.03/1.2 = 0.025$ and the gap is $0.4 \times 0.025 = 0.01$, half of scenario (i).

> **Solution 11.15**
>
> (a) Inflation constant at 2 percent requires $u_t = u_n = 0.06$ by the Phillips curve. Okun's law with $u_t - u_{t-1} = -0.01$ requires $g_{y,t} - 0.025 = 0.01/0.4 = 0.025$, so $g_{y,t} = 0.05$. Demand gives $g_{m,t} = g_{y,t} + \pi_t = 0.05 + 0.02 = 0.07$.
>
> (b) With $g_m = 0.05$: $u_t = 0.07 - 0.4\,(0.05 - \pi_t - 0.025) = 0.06 + 0.4\pi_t$. Then $\pi_t = 0.02 - 0.5\,(0.4\pi_t) = 0.02 - 0.2\pi_t$, so $\pi_t = 0.02/1.2 = 0.0166667$ and $u_t = 0.06 + 0.0066667 = 0.0666667$. Less money growth means a slower recovery and lower inflation.

> **Solution 11.16**
>
> (a) $u_1 = 0.07 - 0.5\,(0.02 - \pi_1) = 0.06 + 0.5\pi_1$ and $\pi_1 = 0.02 - 0.5\,(0.01 + 0.5\pi_1) = 0.015 - 0.25\pi_1$, so $\pi_1 = 0.012$, $u_1 = 0.066$. Year 2: $u_2 = 0.066 - 0.01 + 0.5\pi_2 = 0.056 + 0.5\pi_2$ and $\pi_2 = 0.012 - 0.5\,(0.006 + 0.5\pi_2) = 0.009 - 0.25\pi_2$, so $\pi_2 = 0.0072$, $u_2 = 0.0596$.
>
> (b) Year 1: $u_1 = 0.065 + 0.5\pi_1$ and $\pi_1 = 0.01 - 0.5\,(0.015 + 0.5\pi_1) = 0.0025 - 0.25\pi_1$, so $\pi_1 = 0.002$, $u_1 = 0.066$. Year 2 without the floor: $u_2 = 0.061 + 0.5\pi_2$ and $\pi_2 = 0.002 - 0.5\,(0.011 + 0.5\pi_2) = -0.0035 - 0.25\pi_2$, so $\pi_2 = -0.0028 < 0$. The floor binds: $\pi_2 = 0$ and $u_2 = 0.066 - 0.5 \times (0.01 - 0) = 0.061$. Check: at $u = 0.061$ the unconstrained curve gives $0.002 - 0.5 \times 0.011 = -0.0035 < 0$, consistent with a binding floor.
>
> (c) With the floor binding, $\pi_t = 0$ but money still grows at 1 percent, so real balances grow at 1 percent and unemployment falls by $\beta \times 0.01 = 0.005$ a year (to 5.6 percent in year 3 and 5.1 percent in year 4). With zero money growth, real balances could only grow through falling prices, which the floor rules out (Theorem 11.6).

> **Solution 11.17**
>
> (a) In steady state $\pi = g_m - \bar g$ and $u = u_n$. Subtracting, the Phillips curve becomes $p_t = p_{t-1} - \alpha x_t$ and Okun plus demand become $x_t = x_{t-1} - \beta(g_m - \bar g - \pi_t) = x_{t-1} + \beta p_t$. Substitute the second into the first: $p_t = p_{t-1} - \alpha x_{t-1} - k p_t$, so $p_t = (p_{t-1} - \alpha x_{t-1})/(1 + k)$. Then $x_t = x_{t-1} + \beta(p_{t-1} - \alpha x_{t-1})/(1 + k) = \big(\beta p_{t-1} + (1 + k - k)x_{t-1}\big)/(1 + k) = (\beta p_{t-1} + x_{t-1})/(1 + k)$.
>
> (b) The map is $(1 + k)^{-1}$ times the matrix with rows $(1, -\alpha)$ and $(\beta, 1)$. That matrix has characteristic equation $(1 - \lambda)^2 + \alpha\beta = 0$, so $\lambda = 1 \pm i\sqrt{k}$. Dividing by $1 + k$: eigenvalues $(1 \pm i\sqrt{k})/(1 + k)$, with modulus $\sqrt{1 + k}/(1 + k) = 1/\sqrt{1 + k} < 1$ because $k > 0$. Every solution is a combination of powers of these eigenvalues, so $(p_t, x_t) \to (0, 0)$, spiralling because the eigenvalues are complex: $\pi_t \to g_m - \bar g$ and $u_t \to u_n$.
>
> (c) $k = 0.25$: modulus $1/\sqrt{1.25} = 0.894427$; each year the oscillation turns by the angle $\arctan(\sqrt{k}) = \arctan 0.5 = 0.463648$ radians, so a full cycle takes $2\pi/0.463648 = 13.55$ years (here $\pi$ is the circle constant, not inflation). Inflatia (i): $g_m = 0$, $\bar g = 0$, so $p_0 = 0.10$, $x_0 = 0$. Then $p_1 = 0.10/1.25 = 0.08$ and $x_1 = 0.25 \times 0.10/1.25 = 0.02$, matching Worked example 11.7. (The same $k = 0.25$ holds in Section 11.8 with $\alpha = \beta = 0.5$, so its case 2 path oscillates with the same modulus and period.)

## 11.13 Summary

The expectations-augmented Phillips curve is the aggregate supply relation written in rates of change. Dividing $P_t = P^e_t(1 + m)(1 - \alpha u_t + z)$ by last year's price level gives an exact relation between inflation, expected inflation and unemployment; two approximations, valid when the markup, the wage term and inflation are small, turn it into a straight line. The markup and the catch-all variable then disappear into the natural rate, and inflation exceeds expectations exactly when unemployment is below the natural rate.

Everything else follows from how expectations are formed. If wage setters ignore past inflation, there is a stable trade-off between the level of inflation and unemployment. If they extrapolate last year's inflation, the trade-off is between the *change* in inflation and unemployment, the long-run curve is vertical, and disinflation has a cost fixed by the slope $\alpha$, which only credibility can reduce. Near zero inflation, workers' resistance to nominal pay cuts flattens the curve and can stop a recession from correcting itself, which is one reason a positive average inflation rate can help.

- Exact form: $1 + \pi_t = (1 + \pi^e_t)(1 + m)(1 - \alpha u_t + z)$, or $\pi_t - \pi^e_t = (1 + \pi^e_t)X_t$.
- Linear form: $\pi_t = \pi^e_t - \alpha u_t + (m + z)$; approximation errors are second order (Lemma 11.1).
- Natural rate: $u_n = (m + z)/\alpha$, and $\pi_t - \pi^e_t = -\alpha(u_t - u_n)$.
- With $\pi^e_t = \theta\pi_{t-1}$ and $u$ held at $\bar u$: inflation tends to $\alpha(u_n - \bar u)/(1 - \theta)$ if $\theta < 1$, and rises by $\alpha(u_n - \bar u)$ a year if $\theta = 1$.
- Modified Phillips curve ($\theta = 1$): $\pi_t - \pi_{t-1} = -\alpha(u_t - u_n)$; constant inflation requires $u = u_n$.
- Disinflation: cumulative excess unemployment is $(\pi^e_1 - \pi_T)/\alpha$, independent of speed; credibility lowers $\pi^e_1$.
- With a zero floor on nominal wage growth: $\pi_t = \max\{0, \pi^e_t - \alpha(u_t - u_n)\}$.

## Sources

- MIT OpenCourseWare, 14.02 Principles of Macroeconomics, Spring 2014: https://ocw.mit.edu/courses/14-02-principles-of-macroeconomics-spring-2014/
- 14.02 Spring 2014, Problem Set 4, Question 1 (Phillips curve) and its solutions: the AS relation, the derivation of the inflation equation and its approximations, the effect of unemployment benefits, the natural rate, the expectations rule and the question about a single value of theta for the United States from 1950 to 2000. Exercises 1 and 4 are adapted from it.
- 14.02 Spring 2014, Exam 2, multiple-choice questions 4 and 5 and Long Question 3 (prices, expected inflation and the Phillips curve) with solutions: the exponential wage-setting form, the three expectation cases, the union reform experiment and the policy needed to hold output constant. Exercises 5, 9, 11 and 12 are adapted from it.
- 14.02 Spring 2012, Exam 2 (Quiz 2) and solutions: the short questions on Latin American inflation and on nominal wage rigidity and deflation, and the three-equation model with Okun's law, the Phillips curve and aggregate demand in growth rates. Exercises 2 and 15 are adapted from it.
- 14.02 Spring 2012, Exam 3 (Quiz 3) solutions, true/false question 2 on self-fulfilling inflation expectations (used in Section 11.4 and Exercise 2).
- 14.02 Spring 2014, Exam 1 (Fall 2011 version), Question 3 (closing a recessionary gap) and Question 6 (Inflatia: announcements and credibility). The retained materials contain these questions without solutions; the analyses in Sections 11.9 and 11.10 and Exercises 14 and 16 are the author's.
- Supplementary and author-created: the error formulas of Lemma 11.1 and the logarithm bounds, the anchored-expectations rule, Theorem 11.5 and the term "sacrifice ratio", the kinked Phillips curve and Theorem 11.6, the stability analysis of Exercise 17, the synthetic data of Figure 11.3, and all numerical examples. The remarks on overlapping wage contracts and on the zero lower bound are beyond the course materials.
