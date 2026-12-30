## 9.1 Why unemployment never reaches zero, and what fixes the real wage

Chapters 7 and 8 treated the price level as a constant. Every result there, from the multiplier to IS-LM, was a statement about *output*, with prices frozen. The lecture slides for this part of the course admit that this is only a short-run simplification: the slides argue that prices stay put for something like four to six quarters, and not much longer. After that, prices move, and a new question appears. If output stays high, what happens next?

The slides answer with a chain of events. Firms respond to higher demand by producing more. Higher production needs more employment. Higher employment means lower unemployment. Lower unemployment means workers can push for higher wages. Higher wages raise firms' costs, so firms raise prices. Higher prices make workers ask for still higher wages, and so on. To turn that chain into mathematics we need two ingredients: how the labor market turns unemployment into wages, and how firms turn wages into prices.

This chapter builds both ingredients, and it also builds the statistical vocabulary needed to talk about them. The plan is:

- first, how a statistical agency counts who is employed, unemployed, or outside the labor force, and why a falling unemployment rate is not always good news;
- second, how people move between those three states every month, and why gross flows are much larger than net changes;
- third, the **wage-setting relation** and the **price-setting relation**, two equations that together fix the unemployment rate at which prices stop surprising wage setters, called the **natural rate of unemployment**;
- finally, comparative statics: what happens to the natural rate and to the real wage when unemployment benefits, competition, or the price of energy change.

Two results will surprise you. First, no policy that works through the wage-setting side can change the real wage in the medium run. Second, the real wage is set entirely by the price-setting side. Section 9.8 proves both, and the exercises test them.

> **Key idea: the roadmap**
>
> Wage setting says: the lower unemployment is, the higher the real wage workers can demand. Price setting says: firms charge a markup over wages, so the real wage they can afford is a constant. Where those two statements agree, expectations are fulfilled, and the unemployment rate there is the natural rate.

## 9.2 Counting people: population, labor force, employment, unemployment

### The real problem: a number that policymakers react to

Governments and central banks react to the unemployment rate. For the rate to mean anything, everyone must count in the same way. A statistical agency cannot ask "do you want a job?" and add up the answers, because wanting a job is vague. It uses *activity*: are you working, or looking for work and available to start?

### Definitions

Start from the working-age, civilian, non-institutionalized population, which we call the **population** for short in this section. Every person in it belongs to exactly one of three groups.

- **Employed**: has a job.
- **Unemployed**: has no job, is available for work, and has actively looked for work. An Exam 1 question of the course asks students to define "unemployed person" in at most two sentences; the standard statistical definition has exactly these three parts, and all three are needed. Someone without a job who is not looking is not unemployed.
- **Out of the labor force**: neither employed nor unemployed. Students, retirees, and people caring for family are in this group when they are not seeking a paid job.

The **labor force** is the sum of the first two groups. In symbols, let $N$ be the number of employed people, $U$ the number of unemployed people, $L$ the labor force, and $P_0$ the population (the subscript zero avoids confusion with the price level $P$ of later sections). Let $O$ be the number out of the labor force. Then

$$
L = N + U, \qquad P_0 = L + O = N + U + O .
$$

Three ratios summarize the picture. The **unemployment rate** is the share of the labor force that is unemployed, the **participation rate** is the share of the population that is in the labor force, and the **employment-population ratio** is the share of the population that has a job:

$$
u = \frac{U}{L}, \qquad \text{participation rate} = \frac{L}{P_0}, \qquad \text{employment-population ratio} = \frac{N}{P_0}.
$$

The denominator of $u$ is the labor force, not the population. That detail causes most of the mistakes in this section. Because $N = L - U$, we also have $u = 1 - N/L$, a form we will use in Section 9.12.

> **Worked example 9.1: the United States in 2010**
>
> The lecture slides give figures for 2010 (in millions). Total population 308.7; non-institutionalized civilian population 237.8; out of the labor force 84.0; civilian labor force 153.8; employment 139; unemployed 14.8.
>
> First check that the slide is internally consistent. The civilian labor force is the population minus those out of it: $237.8 - 84.0 = 153.8$. It is also employment plus unemployment: $139 + 14.8 = 153.8$. Both agree.
>
> Unemployment rate: $u = 14.8/153.8 = 0.0962$, or 9.6 percent.
>
> Participation rate: $153.8/237.8 = 0.6468$, or 64.7 percent.
>
> Employment-population ratio: $139/237.8 = 0.5845$, or 58.5 percent.
>
> The slide's total population of 308.7 million is larger than 237.8 million. The difference, $308.7 - 237.8 = 70.9$ million, consists of people the survey excludes by construction. General background, not stated on the slide: this group includes children, institutionalized people (for instance in prisons and long-term care), and members of the armed forces.

The picture below shows the 2010 accounting as nested bars, so you can see that each group is a piece of the one above it.

<!-- visual:f9-1 -->

Notice that the unemployed are a small slice of the whole population, but a large slice of the labor force. The unemployment rate answers "how hard is it for a person who wants to work to find a job?", not "how many people lack jobs?"

> **Worked example 9.2: a classroom economy (adapted from Exam 2, 2014)**
>
> An exam question describes an economy with a total population of 100, of whom 25 are unemployed and 20 are out of the labor force. What is the unemployment rate?
>
> The number employed is not given, so we find it by subtraction: $N = 100 - 25 - 20 = 55$. The labor force is $L = 55 + 25 = 80$, which also equals $100 - 20 = 80$. So $u = 25/80 = 0.3125 = 31.25\%$.
>
> None of the listed answers (20, 25 or 45 percent) is correct, so "none of the above" is right. The official explanation in the course materials writes the division as "0.235, or 23.5%". That is an arithmetic slip: 25 divided by 80 is 0.3125, so the right choice still stands but the printed decimal does not. This is a useful warning: carry the ratio through a calculator, not through memory.

### Assumptions and limits

The three-way split is a convention. People near the borders, such as someone who searched two months ago but not in the last four weeks, are counted as out of the labor force, and the unemployment rate does not see them. The next section shows why this matters.

## 9.3 Participation, discouraged workers, and why u can fall for the wrong reason

### The real problem

Suppose the unemployment rate falls from 10 percent to 8 percent. Is the economy healing? Perhaps. But the formula $u = U/L$ has two moving parts, so we need to understand how each of them can change.

### Definition

A **discouraged worker** is a person who would like a job and is available, but has stopped searching because they believe no job is available to them. Under the definitions of Section 9.2, a discouraged worker is *out of the labor force*, not unemployed. (The same Exam 1 asks for this definition alongside "unemployed person" precisely to test whether students see this difference.)

### Derivation: moving a person from unemployed to out of the labor force

Suppose one unemployed person gives up searching. Then $U$ falls by 1, $L$ falls by 1 as well, $N$ is unchanged. The new rate is $(U-1)/(L-1)$. Since $U < L$, subtracting the same number from numerator and denominator lowers the ratio. To prove it, compare cross-products. The inequality $(U-1)/(L-1) < U/L$ is equivalent (multiplying by the positive number $L(L-1)$, assuming $L > 1$) to $L(U-1) < U(L-1)$, that is $-L < -U$, which holds because $U < L$.

So the unemployment rate falls without a single new job being created.

> **Worked example 9.3: five people give up**
>
> Use the economy of Worked example 9.2: $N = 55$, $U = 25$, $O = 20$, $u = 31.25\%$. Suppose five of the unemployed become discouraged and stop searching. Now $U = 20$, $L = 55 + 20 = 75$, $O = 25$. The unemployment rate is $u = 20/75 = 0.2667 = 26.67\%$.
>
> The unemployment rate fell by 4.58 percentage points, yet employment is still 55. The participation rate fell from $80/100 = 80\%$ to $75/100 = 75\%$, and the employment-population ratio did not move, 55 percent both times. That unchanged ratio is the honest signal: nothing good happened to jobs.

### Participation over the cycle

The lecture slides include a figure titled "Labor force participation in a boom and in a recession", built from public data. I cannot reproduce the figure here, but the title points to the theme: participation moves with the cycle. The mechanism is the one just derived, in both directions. In a recession some workers become discouraged and leave the labor force, which holds the unemployment rate down. In a boom, people who had stopped searching return when jobs appear, which holds it up.

> **Worked example 9.4: a boom pulls people in**
>
> Starting again from $N = 55$, $U = 25$, $O = 20$, suppose a boom creates 10 jobs. Compare two ways of filling them.
>
> (a) All ten hires come from the unemployed: $N = 65$, $U = 15$, $L = 80$, so $u = 15/80 = 18.75\%$.
>
> (b) Four come from the unemployed and six from outside the labor force: $N = 65$, $U = 21$, $L = 86$, so $u = 21/86 = 24.42\%$.
>
> The same ten jobs lower the unemployment rate by 12.5 points in (a) and by 6.8 points in (b). Employment responds one for one to job creation. Unemployment responds less, because new job seekers enter the labor force at the same time.

> **Warning: the unemployment rate is not a measure of idleness**
>
> A single number cannot separate "people who are happy to be out of the labor force" from "people who left because they got discouraged". Economists therefore read the unemployment rate together with the participation rate and the employment-population ratio. Some statistical agencies also publish broader measures that count discouraged workers as unemployed. That is a statistical practice beyond the course; the course's own definitions do not.

## 9.4 Labor market flows

### The real problem: a stock hides a river

The unemployment rate is a *stock* ratio: it describes how many people are in a state at one date. But people continuously move between employed, unemployed and out of the labor force. To explain why unemployment is high or low we need the flows.

### Measuring flows

The slides explain how flows are measured. The Current Population Survey (CPS) is a monthly sample survey of approximately 60,000 households. Each month about 40,000 of them were also in the previous month's survey and the other 20,000 are new. The overlap lets the Bureau of Labor Statistics follow the same individuals from one month to the next, and so count how many moved from, say, unemployed to employed. The slides then present figures of these flows, plus a figure of average monthly worker flows for 1996 to 2003 from a research paper on job flows. These images are not reproduced here, so every number below is an author-built illustration, labeled as such.

### A minimal flow model (Beyond the course)

Beyond the course: the slides present the flows as data, not as a model. A small model makes the logic precise. Ignore the out-of-the-labor-force state and suppose that each month a fraction $s$ of the employed lose their jobs (the **separation rate**) and a fraction $f$ of the unemployed find jobs (the **job-finding rate**). With $L$ constant, employment $N$ and unemployment $U$ evolve by

$$
U_{t+1} = U_t + sN_t - fU_t, \qquad N_{t+1} = N_t - sN_t + fU_t .
$$

Divide the first equation by $L$ and use $N_t/L = 1 - u_t$:

$$
u_{t+1} = u_t + s(1-u_t) - fu_t = s + (1 - s - f)\,u_t .
$$

**Steady state.** If the rate stops changing, $u_{t+1} = u_t = u^\ast$, so $u^\ast = s + (1-s-f)u^\ast$. Collect terms: $u^\ast(s+f) = s$, hence

$$
u^\ast = \frac{s}{s+f}.
$$

In words, unemployment settles where inflows $sN$ equal outflows $fU$. This is a *flow-balance* condition, and it is the most useful idea in this section: unemployment is high if separations are frequent or if finding a job is slow.

**Approach to the steady state.** Subtract $u^\ast$ from both sides of the recursion. Using $u^\ast = s + (1-s-f)u^\ast$ gives $u_{t+1} - u^\ast = (1-s-f)(u_t - u^\ast)$, and repeating,

$$
u_t - u^\ast = (1-s-f)^t\,(u_0 - u^\ast).
$$

If $0 < s + f < 1$, the factor $(1-s-f)^t$ goes to zero, so the rate converges.

> **Worked example 9.5: a month-by-month path**
>
> Take $s = 0.02$ and $f = 0.25$ per month (author-chosen). Then $u^\ast = 0.02/0.27 = 0.0741$, or 7.41 percent. Start at $u_0 = 5\%$. Using $u_{t+1} = 0.02 + 0.73\,u_t$:
>
> $u_1 = 0.02 + 0.73(0.05) = 0.0565$; $u_2 = 0.02 + 0.73(0.0565) = 0.061245$; $u_3 = 0.064709$.
>
> Check with the closed form at $t = 3$: $0.0741 + 0.73^3(0.05 - 0.0741) = 0.0741 - 0.389017 \times 0.0241 = 0.0647$. Matches.
>
> After six months $u_6 = 0.0704$. The gap from the steady state shrinks by 27 percent each month.

The interactive below lets you change $s$, $f$ and the starting rate and watch the path.

<!-- visual:i9-1 -->

### Gross flows versus net changes

Take 140 million employed workers and $s = 2$ percent. Then $0.02 \times 140 = 2.8$ million people lose or leave jobs in a month, and about as many must find jobs for employment to stay unchanged. A net change of 100,000 jobs reported in the news is the small difference of two numbers near 3 million. This is why measured unemployment can change very little while the labor market is in constant motion.

## 9.5 Job creation, job destruction, and worker flows over the cycle

The slides distinguish *worker* flows from *job* flows. A **job** flow counts positions: **job creation** is the total employment gained by establishments that expand (or open), and **job destruction** is the total employment lost by establishments that contract (or close). The net change in employment is creation minus destruction. A **worker** flow counts people changing status: hires and separations, and separations split into quits (the worker chooses to leave) and layoffs (the employer chooses).

> **Worked example 9.6: three establishments**
>
> Author-built numbers. Employment last year and this year at three establishments: A from 100 to 120, B from 50 to 35, C from 80 to 80.
>
> Job creation: $120 - 100 = 20$ (only A expanded). Job destruction: $50 - 35 = 15$ (only B shrank). Net change: $20 - 15 = +5$, which equals the change in total employment, from $100 + 50 + 80 = 230$ to $120 + 35 + 80 = 235$. Gross job reallocation, $20 + 15 = 35$, is seven times the net change.
>
> Worker flows are larger still. If establishment C replaced 10 workers who quit by hiring 10 new ones, its job flows are zero but its worker flows are 10 separations and 10 hires.

The slides show two further figures with titles "Job creation and job destruction over the cycle" and "Hires, separations, quits and layoffs over the cycle". I cannot see their data in the extracted text, so I make no claim about their values. Beyond the course, the standard pattern in such data is that job destruction and layoffs rise in recessions while hires and quits fall: when jobs are scarce, workers stop quitting. The mathematics of Section 9.4 shows what this does: a higher $s$ and a lower $f$ both raise $u^\ast$.

> **Key idea: flows explain stocks**
>
> $u^\ast = s/(s+f)$ (a model beyond the course) says that unemployment is a ratio of flow rates. Cyclical movements in unemployment are movements in who is separated and how quickly the separated are rehired. The rest of the chapter is about a different, slower force: the wage- and price-setting behavior that determines the level around which these flows settle.

## 9.6 Wage setting

### The real problem

Wages are not set in a market that clears like the market for apples. In the model of the course, a worker's pay is the outcome of bargaining, of firms' need to attract and keep staff, and of what workers expect to be able to buy. We need a compact rule linking the wage to the labor-market conditions.

### The wage-setting relation

The slides write the **wage-setting relation** as

$$
W = P^e\,F(u, z),
$$

where $W$ is the nominal wage, $P^e$ is the price level that wage setters expect, $u$ is the unemployment rate, and $z$ is a catch-all variable that collects everything else that affects wages, among other things unemployment benefits and workers' bargaining power. The function $F$ has two sign restrictions that carry all the economics. **Higher unemployment lowers the wage workers can demand** ($F_u < 0$, where $F_u$ means the partial derivative of $F$ with respect to $u$), and **a higher $z$ raises it** ($F_z > 0$).

Why $P^e$ and not $P$? Wages are set in nominal terms, for a period ahead, before the actual price level is known. Workers care about what their pay will buy, so they aim for a real wage and convert it using the prices they expect. Why is $F$ decreasing in $u$? When unemployment is low, workers have good outside options and firms must pay more to attract and retain them; when unemployment is high, the opposite. Why is $F$ increasing in $z$? Generous benefits make losing a job less costly, and strong bargaining power or high hiring and firing costs let workers hold out for more.

For now assume that wage setters guess right, $P^e = P$. Dividing both sides of the wage-setting relation by $P$ gives the **real wage** $W/P$:

$$
\frac{W}{P} = F(u, z), \qquad F_u < 0,\ F_z > 0 .
$$

This is the **WS curve**: in a diagram with the unemployment rate $u$ on the horizontal axis and the real wage on the vertical axis, it slopes downward.

### A form we can compute with

The general $F$ is enough for the qualitative results, but numbers need a formula. The problem set of the course uses the simple form

$$
F(u, z) = \frac{z}{u},
$$

so that $W = P^e z/u$, where $z$ stands for unemployment benefits. (The printed problem statement is garbled in the extracted text, but the printed solution, which contains the equation $1 = (1+m)z/u$, confirms this form.) This form is decreasing in $u$ and increasing in $z$, as required. Its limitation is that it blows up as $u \to 0$, so we only use it for $u$ in $(0,1]$. In the units of this chapter, $z$ is a normalized index: with $z = 0.05$ the real wage demanded at 5 percent unemployment is exactly 1.

> **Worked example 9.7: reading the WS curve**
>
> Take $z = 0.05$ and $F = z/u$. At $u = 0.05$, $W/P = 0.05/0.05 = 1.0$. At $u = 0.0625$, $W/P = 0.05/0.0625 = 0.8$. At $u = 0.10$, $W/P = 0.5$. Each doubling of unemployment halves the real wage that workers can demand. Raising $z$ to $0.06$ lifts the real wage at $u = 0.10$ from 0.5 to 0.6.

## 9.7 Price setting

### The real problem

The wage-setting relation says what workers demand in real terms. But a real wage is a nominal wage divided by a price that firms choose. So we need a rule for how firms set prices given the wage they pay.

### Derivation

Assume the simplest technology: one input, labor, with constant returns to scale and one unit of output per worker,

$$
Y = N .
$$

Then producing one more unit of output requires one more worker, so the **marginal cost** of a unit is the wage $W$. If firms operated in a perfectly competitive market they would charge their marginal cost. With market power they add a **markup** $m \ge 0$ on top of the cost:

$$
P = (1 + m)\,W .
$$

Dividing both sides by $(1+m)P$ gives the **price-setting relation** in real terms,

$$
\frac{W}{P} = \frac{1}{1 + m} .
$$

This is the **PS curve**. It is a horizontal line in the $(u, W/P)$ diagram, because neither unemployment nor anything else on the horizontal axis appears in it.

Sanity check. If $m = 0$, then $W/P = 1$: the real wage equals the output produced per worker, so competitive firms keep no profit. If $m = 0.25$, then $W/P = 1/1.25 = 0.8$: workers receive 80 percent of the value of what they produce, and firms keep 20 percent.

The markup measures market power. The less intense the competition between firms, the larger $m$ is, and the lower the real wage firms can afford to pay. (Beyond the course: if output per worker were a constant $A$ instead of 1, marginal cost would be $W/A$ and the real wage would be $A/(1+m)$; productivity growth is what lets real wages rise over decades.)

## 9.8 The natural rate of unemployment

### Two equations, one intersection

The wage-setting relation says what the real wage must be given $u$. The price-setting relation says what it must be given $m$. In the medium run, when expectations are right ($P^e = P$), both must hold at once. Setting them equal gives

$$
F(u_n, z) = \frac{1}{1+m}.
$$

The solution $u_n$ is the **natural rate of unemployment**, and the common value of the real wage is $1/(1+m)$. In the diagram, it is the intersection of the downward-sloping WS curve with the horizontal PS curve.

<!-- visual:f9-2 -->

At the point of intersection, the real wage that workers demand and the real wage that firms can afford coincide. At any lower unemployment rate the WS curve lies above the PS line, so workers demand more than firms can pay, and something must give.

> **Theorem 9.1 (existence and uniqueness of the natural rate)**
>
> Fix $z$ and $m$. Suppose that, on a closed interval $[a, b]$ of unemployment rates with $0 < a < b \le 1$, the function $u \mapsto F(u, z)$ is continuous and strictly decreasing, and that $F(a, z) > 1/(1+m) > F(b, z)$. Then there is exactly one $u_n$ in $[a, b]$ with $F(u_n, z) = 1/(1+m)$, and it lies strictly between $a$ and $b$. For $F = z/u$ the solution is $u_n = (1+m)z$, which is an admissible unemployment rate exactly when $(1+m)z \le 1$.

**Proof.** Existence follows from the intermediate value theorem: a function that is continuous on a closed interval $[a, b]$ takes every value between $F(a, z)$ and $F(b, z)$ somewhere in $[a, b]$; since $1/(1+m)$ differs from both endpoint values, the point is not $a$ or $b$. Uniqueness: if two rates $u_a < u_b$ both solved the equation, then $F(u_a, z) > F(u_b, z)$ because $F$ is strictly decreasing, contradicting $F(u_a, z) = 1/(1+m) = F(u_b, z)$. For $F = z/u$ (continuous and strictly decreasing for $u > 0$), the equation $z/u = 1/(1+m)$ multiplied by $u(1+m)$ gives $u = (1+m)z$; this is positive, and it is at most 1 precisely when $(1+m)z \le 1$. ∎

### Why "natural"?

From the two relations without assuming $P^e = P$: wage setting gives $W = P^e F(u,z)$, and price setting gives $P = (1+m)W$. Substituting,

$$
P = P^e\,(1+m)\,F(u, z), \qquad \text{so} \qquad \frac{P}{P^e} = (1+m)F(u, z).
$$

At $u = u_n$, $(1+m)F(u_n, z) = 1$, so $P = P^e$: prices come out exactly as expected, nobody revises expectations, and there is no pressure for the price level to accelerate or decelerate. If $u < u_n$, then $F$ is higher, so $P/P^e > 1$: prices come out above expectations, wage setters revise $P^e$ upward, and the wage-price spiral of the roadmap in Section 9.1 starts. If $u > u_n$, then $P/P^e < 1$, and expectations get revised downward. So $u_n$ is the unemployment rate at which expectations are, on average, fulfilled. That is what "natural" means. It does not mean desirable, fixed, or unchangeable. It is determined by the institutions captured in $z$ and by the competitive structure captured in $m$.

> **Worked example 9.8: computing the natural rate**
>
> Let $m = 0.25$, $z = 0.05$, $F = z/u$. Then $u_n = (1+m)z = 1.25 \times 0.05 = 0.0625$ and $W/P = 1/1.25 = 0.8$.
>
> Check against WS: $z/u_n = 0.05/0.0625 = 0.8$. ✓. Both curves give the same real wage.
>
> With a labor force $L = 150$ million, employment at the natural rate is $N_n = (1 - 0.0625) \times 150 = 140.625$ million, and, since $Y = N$, natural output is $Y_n = 140.625$.
>
> Now test the "natural" claim. At $u = 0.04$: $P/P^e = (1+m)z/u = 1.25 \times 0.05/0.04 = 1.5625$. Prices come out 56 percent above expectations, so the price level is under upward pressure. At $u = 0.10$: $P/P^e = 1.25 \times 0.5 = 0.625$, a downward pressure. At $u = 0.0625$: $P/P^e = 1$. Notice the general shortcut, special to $F = z/u$: $P/P^e = u_n/u$.

> **Warning: what the model assumes**
>
> The result $W/P = 1/(1+m)$ depends on constant markups and constant output per worker. It does not say that real wages never change, only that in this model they change when $m$ (or productivity, or the cost of other inputs) changes, not because unemployment changes.

## 9.9 Unemployment benefits and the natural rate

### The question

Suppose the government makes unemployment benefits more generous. Does the natural rate change? What happens to the real wage? The slides treat this case under the heading "An increase in the generosity of unemployment benefits", and Problem Set 3 asks it as its first question.

### Derivation

Benefits enter only through $z$, in the wage-setting relation. Price setting is unaffected. We can find the effect without assuming a form for $F$, using implicit differentiation. Write the natural rate equation as

$$
F(u_n, z) = \frac{1}{1+m} .
$$

Treat $u_n$ as a function of $z$ and differentiate both sides with respect to $z$ using the chain rule. Here is what the chain rule says in words. When $z$ rises by a small amount $dz$, the left-hand side changes for two reasons: directly, because $z$ is the second argument of $F$, by $F_z\,dz$; and indirectly, because $u_n$ moves by $du_n$, by $F_u\,du_n$. The right-hand side does not contain $z$, so the total change on the left must be zero: $F_u\,du_n + F_z\,dz = 0$. Dividing by $dz$:

$$
F_u\,\frac{du_n}{dz} + F_z = 0 \quad\Longrightarrow\quad \frac{du_n}{dz} = -\frac{F_z}{F_u} .
$$

Since $F_z > 0$ and $F_u < 0$, the ratio is positive: **higher benefits raise the natural rate**. The real wage is $1/(1+m)$, which does not involve $z$, so **the real wage does not change**.

Sanity check with $F = z/u$: $F_z = 1/u$ and $F_u = -z/u^2$, so $du_n/dz = -(1/u)/(-z/u^2) = u/z$. At the natural rate, $u_n/z = 1+m$. The formula $u_n = (1+m)z$ gives derivative $1+m$ too. ✓.

> **Worked example 9.9: benefits rise from 0.05 to 0.06**
>
> With $m = 0.25$: the natural rate rises from $0.05 \times 1.25 = 0.0625$ to $0.06 \times 1.25 = 0.075$, an increase of 1.25 percentage points, which equals $(1+m) \times 0.01$. The real wage stays at 0.8.
>
> In the diagram, the WS curve shifts upward (at every unemployment rate workers demand more), the PS line does not move, and the new intersection is to the right on the same horizontal line.

The solution to Problem Set 3 gives the intuition: more generous benefits strengthen workers' bargaining power. The sequence in time goes like this. Right after the change, at the old unemployment rate, workers' wage demands rise, firms pass them on in prices, and the price level rises above $P^e$. In the aggregate supply picture of Chapter 10, this shifts the AS curve to the left in the short run. Because $P > P^e$, wage setters then revise $P^e$ upward, and the AS curve shifts further to the left until output reaches the new, lower natural level. (The Problem Set 3 solution says the second step repeats the adjustment described for a markup increase.)

<!-- visual:f9-3 -->

> **Warning: not a verdict on benefits**
>
> The model says that more generous benefits raise the natural rate. It says nothing about whether the insurance value of benefits is worth that cost. That is a welfare question the model does not address.

## 9.10 Competition, markups, and the real wage

### Derivation

Competition enters through the markup $m$, in the price-setting relation, and leaves wage setting untouched. Differentiate $F(u_n, z) = 1/(1+m)$ with respect to $m$:

$$
F_u\,\frac{du_n}{dm} = -\frac{1}{(1+m)^2} \quad\Longrightarrow\quad \frac{du_n}{dm} = -\frac{1}{(1+m)^2 F_u} > 0 .
$$

The sign is positive because $F_u < 0$. **Less competition (higher $m$) raises the natural rate of unemployment, and it lowers the real wage** $1/(1+m)$. The slides' heading says the same in reverse: higher competition, lower markups, lower natural rate.

Check with $F = z/u$: $u_n = (1+m)z$ has derivative $z$ with respect to $m$. The general formula gives $-1/((1+m)^2 \cdot (-z/u_n^2)) = u_n^2/((1+m)^2 z) = z^2(1+m)^2/((1+m)^2 z) = z$. ✓.

> **Worked example 9.10: a merger wave raises the markup from 0.25 to 0.40**
>
> With $z = 0.05$: $u_n$ moves from $1.25 \times 0.05 = 0.0625$ to $1.40 \times 0.05 = 0.07$. The real wage falls from $1/1.25 = 0.8$ to $1/1.40 = 0.7143$.
>
> The opposite change, $m$ from 0.25 down to 0.15, gives $u_n = 1.15 \times 0.05 = 0.0575$ and $W/P = 1/1.15 = 0.8696$.

### Short run versus medium run

Problem Set 3 asks what happens to the real wage in the short run, with $P^e$ fixed, and compares it with the medium run. The answer is built on the fact that firms set prices at every moment: price setting holds in the short run as well as in the medium run. Write $m'$ for the new, higher markup. After the markup rises, prices rise relative to wages, so the real wage falls to $1/(1+m')$ right away. In the medium run $P^e$ and $u$ adjust, but price setting still holds, so the real wage is the *same* as in the short run, at its new level. What differs between the two horizons is unemployment and the expected price level, not the real wage.

In numbers (Worked example 9.10): if unemployment stayed at its old value 0.0625 just after the change, then $P/P^e = (1+m')F(0.0625, z) = 1.40 \times 0.8 = 1.12$, with $m' = 0.40$. Prices would be 12 percent above expectations. How far unemployment moves in the very short run depends on aggregate demand, which Chapter 10 adds. By the medium run, $u$ has settled at 0.07, where $P/P^e = 1.40 \times 0.05/0.07 = 1$.

### Why a union cannot raise the real wage here

A 2014 exam question asks which events raise the natural rate: among the options are a business cartel and a weakening of a labor union. The cartel raises $m$, so the answer is yes. A union does not change the PS line. Suppose a union wins a 10 percent nominal wage increase with $P$ fixed. Firms respond by repricing: $P = (1+m)W$ rises by 10 percent too, and the real wage $W/P$ returns to $1/(1+m)$. Workers' gain disappears once prices are free to move. What a stronger union can do is shift the WS curve through $z$, and that raises unemployment instead. A weaker union is the opposite: lower $z$, lower $u_n$, same real wage.

## 9.11 Energy prices: another input in price setting

### The real problem

Wages are not the only cost of production. The Problem Set 3 solution extends the price-setting relation to include the price $q$ of one unit of energy:

$$
P = (1 + m)\,W\,q^{\,1-\alpha},
$$

where $\alpha$ is a parameter between 0 and 1, and $q$ is treated as given from outside the model and measured as an index with $q = 1$ as the baseline (at $q = 1$ the relation reduces to $P = (1+m)W$). (The printed problem statement is garbled in the extracted text; this is the form that reproduces the printed solution below. The exponent on $q$ is $1-\alpha$.) With the wage-setting relation $W = P^e z/u$, the medium-run condition $P = P^e$ gives

$$
\frac{W}{P} = \frac{z}{u} \quad\text{(WS)}, \qquad \frac{W}{P} = \frac{1}{(1+m)\,q^{1-\alpha}} \quad\text{(PS)} .
$$

Equating, $z/u = 1/((1+m)q^{1-\alpha})$, so

$$
u_n = z\,(1+m)\,q^{\,1-\alpha}, \qquad \frac{W}{P} = \frac{1}{(1+m)\,q^{\,1-\alpha}} .
$$

An increase in the energy price $q$ raises the natural rate and lowers the real wage. The intuition from the solution: higher energy prices raise firms' cost of production, so for a given wage firms charge a higher price. That means a lower real wage on the PS line. Moving down the WS curve, a lower real wage corresponds to a higher unemployment rate. In effect an energy price increase works like a markup increase: the combination $(1+m)q^{1-\alpha}$ plays the role of an effective markup.

> **Worked example 9.11: energy doubles**
>
> Take $m = 0.25$, $z = 0.05$, $\alpha = 0.8$ so that the exponent is $1 - \alpha = 0.2$. At $q = 1$ the model is the baseline of Worked example 9.8: $u_n = 0.0625$, $W/P = 0.8$.
>
> At $q = 2$: $2^{0.2} = 1.1487$. Then $u_n = 0.05 \times 1.25 \times 1.1487 = 0.0718$ and $W/P = 1/(1.25 \times 1.1487) = 0.6964$.
>
> The energy price doubled (a 100 percent increase) and the natural rate rose by 0.93 percentage points, while the real wage fell by 13 percent.

The laboratory below combines everything of Sections 9.6 to 9.11: change $z$, $m$ and $q$ and watch both curves, the natural rate and the real wage.

<!-- visual:i9-2 -->

## 9.12 From the natural rate to aggregate supply

This section previews the next chapter in two lines. Since $Y = N$ and $u = 1 - N/L$, we have $u = 1 - Y/L$. The relation $P = P^e(1+m)F(u, z)$ of Section 9.8 then becomes

$$
P = P^e\,(1+m)\,F\!\left(1 - \frac{Y}{L},\, z\right),
$$

an upward-sloping relation between output and the price level that Chapter 10 will call aggregate supply. Why upward-sloping? A higher $Y$ means a lower $u = 1 - Y/L$, and since $F_u < 0$ a lower $u$ means a higher $F$, hence a higher $P$ for a given $P^e$. The same relation appears in a 2012 exam solution. That solution writes the production function as $Y = AN$ but then uses $u = 1 - Y/L$, which is correct only when $A = 1$; with general productivity $A$, $N = Y/A$ and the argument of $F$ would be $1 - Y/(AL)$. The natural level of output is the value $Y_n$ at which $P = P^e$:

$$
Y_n = (1 - u_n)\,L .
$$

> **Worked example 9.12: the AS relation with numbers**
>
> With $F = z/u$, $L = 150$, $m = 0.25$, $z = 0.05$: $P/P^e = 1.25 \times 0.05/(1 - Y/150)$ and $Y_n = (1 - 0.0625)\times 150 = 140.625$.
>
> At $Y = 135$: $u = 1 - 0.9 = 0.10$ and $P/P^e = 0.0625/0.10 = 0.625$. At $Y = 145$: $u = 1 - 145/150 = 0.0333$ and $P/P^e = 0.0625/0.0333 = 1.875$. Output below natural is associated with prices below expectations, output above natural with prices above expectations.

Another form of $F$ appears in a 2014 exam, $F = e^{z - \beta u}$ (the exam calls the slope parameter alpha; we use $\beta$ here to avoid a clash with the energy exponent). Setting $P = P^e$ gives $1 = e^{z - \beta u_n}(1+m)$, and taking logs, $0 = z - \beta u_n + \ln(1+m)$, so

$$
u_n = \frac{\ln(1+m) + z}{\beta} \approx \frac{m + z}{\beta} ,
$$

where the approximation uses $\ln(1+m) \approx m$ for small $m$ (the exam says it is acceptable to use it).

## 9.13 Assumptions, edge cases and what the model leaves out

- Wage setters have right expectations only in the medium run. The short run, with $P^e$ fixed, is taken up in Chapter 10.
- The price-setting relation assumes a single input, constant returns and a constant markup. A markup that rose in booms and fell in recessions would give the real wage a cyclical pattern.
- The WS form $z/u$ is a convenient special case. The qualitative results hold for any $F$ with $F_u < 0$ and $F_z > 0$; the numbers do not.
- $z$ is a catch-all. Treating benefits, bargaining power and hiring costs as one variable hides differences between them.
- The labor force $L$ is held fixed. Participation effects such as discouragement (Section 9.3) can move it.
- "Natural" does not mean optimal or immovable: it is the rate where expectations are fulfilled, and it is determined by policy and structure.
- The flow model of Section 9.4 is beyond the course and ignores the out-of-the-labor-force state.

## 9.14 Exercises

1. **(Computation)** In an economy, the non-institutionalized civilian population is 160 million, of whom 112 million are employed, 8 million are unemployed and the rest are out of the labor force. Compute the labor force, the unemployment rate, the participation rate and the employment-population ratio.
2. **(Concept)** Using the economy of Exercise 1, show with numbers that employment can rise while the unemployment rate also rises. Then explain in one sentence why this is not a contradiction.
3. **(Computation)** Using the economy of Exercise 1, suppose 3 million of the unemployed become discouraged workers and stop searching. Recompute the three ratios and say which of them signals that nothing good has happened.
4. **(Computation)** (Beyond the course.) In the flow model of Section 9.4, let $s = 0.015$ and $f = 0.30$ per month. Find the steady-state unemployment rate and, starting from $u_0 = 8\%$, the rates $u_1$, $u_2$, $u_3$.
5. **(Proof)** For the flow model, prove that $u_t - u^\ast = (1-s-f)^t(u_0 - u^\ast)$ with $u^\ast = s/(s+f)$, and check the formula at $t = 3$ for the numbers of Exercise 4.
6. **(Application)** Five establishments have employment (last year, this year): A (100, 130), B (60, 45), C (200, 200), D (40, 0) because it closed, E (0, 25) because it opened. Compute job creation, job destruction, the net change and gross reallocation, and explain why a small net change hides large flows.
7. **(Computation)** (Adapted from Problem Set 3.) The price-setting relation is $P = (1+m)W$ and the wage-setting relation is $W = P^e z/u$. With $m = 0.2$ and $z = 0.048$, find the medium-run real wage and unemployment rate. Verify that WS and PS give the same real wage, and compute natural employment for a labor force of 150 million.
8. **(Concept)** (Adapted from Exam 2.) A union wins a 10 percent increase in the nominal wage. With $m = 0.2$ and starting from $W = 1$, show that after firms reprice, the real wage is unchanged. What would change the real wage in this model, and what would a stronger union change?
9. **(Computation)** (Adapted from Problem Set 3.) Continuing Exercise 7, unemployment benefits rise from $z = 0.048$ to $z = 0.06$. Find the new natural rate and real wage, and the ratio $P/P^e$ if unemployment stays at its old natural rate.
10. **(Computation)** (Adapted from Problem Set 3.) Continuing Exercise 7 (with $z = 0.048$), competition weakens and $m$ rises from 0.2 to 0.4. Find the real wage and natural rate before and after, and $P/P^e$ if unemployment stays at its old rate. In which horizon is the real wage lower?
11. **(Proof)** Starting from $F(u_n, z) = 1/(1+m)$, prove that $du_n/dz = -F_z/F_u > 0$ and $du_n/dm = -1/((1+m)^2F_u) > 0$. Check both against $F = z/u$ using the numbers of Exercise 7.
12. **(Computation)** (Adapted from Exam 3.) Let $F = e^{z - \beta u}$ with $\beta = 5$, $m = 0.25$ and $z = 0.1$. Find $u_n$ exactly and with the approximation $\ln(1+m) \approx m$. Then raise $m$ to 0.30 and find the exact change in $u_n$.
13. **(Application)** (Adapted from Problem Set 3.) With the energy price form of Section 9.11, let $\alpha = 0.75$, $m = 0.25$, $z = 0.05$. Compute $u_n$ and the real wage at $q = 1$ and $q = 1.6$.
14. **(Derivation)** Derive $P = P^e(1+m)F(1 - Y/L, z)$ from WS, PS, $Y = N$ and $u = 1 - N/L$. For $F = z/u$, $L = 150$, $m = 0.25$, $z = 0.05$, find $Y_n$, and $P/P^e$ at $Y = 135$ and at $Y = 145$.
15. **(Application)** (Adapted from Exam 2, Spring 2012.) A government reduces firing and hiring costs, interpreted as a fall in $z$ from 0.05 to 0.04, with $m = 0.25$ and $L = 150$. Predict the effect on the natural rate, the real wage and natural output.
16. **(Concept)** (Adapted from Exam 1.) Ten adults: five have jobs, two have no job and are searching, one has no job and stopped searching because she believes none exist, one is retired and not searching, one is a full-time student not searching. Classify each, compute the unemployment rate, and compute the rate if the discouraged worker were counted as unemployed.

### Solutions

> **Solution 9.1**
>
> Out of the labor force: $160 - 112 - 8 = 40$. Labor force: $L = 112 + 8 = 120$.
>
> Unemployment rate $8/120 = 0.0667$ (6.67 percent). Participation $120/160 = 0.75$. Employment-population ratio $112/160 = 0.70$.

> **Solution 9.2**
>
> Suppose 4 million new jobs are created, all filled by people who were outside the labor force, and a further 6 million people from outside also start searching but find nothing. Then 10 million people have left the group $O$, so $O = 30$. Employment is $N = 112 + 4 = 116$. The unemployed are the original 8 plus the 6 unsuccessful entrants: $U = 14$. Check the population: $116 + 14 + 30 = 160$. The labor force is $L = 130$ and $u = 14/130 = 0.1077$, up from 0.0667, while employment rose from 112 to 116.
>
> Not a contradiction: the rate depends on the labor force as well as on jobs, and the labor force grew by 10 while jobs grew by 4.

> **Solution 9.3**
>
> $U = 5$, $L = 117$, $O = 43$. Unemployment rate $5/117 = 0.0427$, down from 0.0667. Participation $117/160 = 0.73125$, down from 0.75. Employment-population ratio $112/160 = 0.70$, unchanged.
>
> The unchanged employment-population ratio signals that no job was created, even though $u$ fell by 2.4 percentage points.

> **Solution 9.4**
>
> $u^\ast = 0.015/(0.015 + 0.30) = 0.015/0.315 = 0.047619$, or 4.76 percent. The recursion is $u_{t+1} = 0.015 + 0.685\,u_t$ because $1 - s - f = 0.685$.
>
> $u_1 = 0.015 + 0.685(0.08) = 0.0698$. $u_2 = 0.015 + 0.685(0.0698) = 0.062813$. $u_3 = 0.015 + 0.685(0.062813) = 0.058027$.

> **Solution 9.5**
>
> The recursion is $u_{t+1} = s + (1-s-f)u_t$. First check that $u^\ast = s/(s+f)$ is a fixed point: $s + (1-s-f)\frac{s}{s+f} = \frac{s(s+f) + s - s(s+f)}{s+f} = \frac{s}{s+f}$, so $u^\ast = s + (1-s-f)u^\ast$. Subtract this from the recursion: $u_{t+1} - u^\ast = (1-s-f)(u_t - u^\ast)$. Now induct on $t$. For $t = 0$ the claim reads $u_0 - u^\ast = u_0 - u^\ast$. If it holds for $t$, then $u_{t+1} - u^\ast = (1-s-f)(1-s-f)^t(u_0 - u^\ast) = (1-s-f)^{t+1}(u_0 - u^\ast)$, so it holds for $t+1$.
>
> Check at $t = 3$: $0.685^3 = 0.321419$; $u_0 - u^\ast = 0.08 - 0.047619 = 0.032381$. Product: $0.010408$. So $u_3 = 0.047619 + 0.010408 = 0.058027$, matching Solution 9.4.

> **Solution 9.6**
>
> Creation: A gains 30, E gains 25: $55$. Destruction: B loses 15, D loses 40: $55$. Net change $= 0$. Check totals: last year $100 + 60 + 200 + 40 + 0 = 400$, this year $130 + 45 + 200 + 0 + 25 = 400$. Gross reallocation: $55 + 55 = 110$.
>
> A zero net change conceals 110 positions being created and destroyed, over a quarter of total employment, because gains at expanding establishments offset losses at shrinking ones.

> **Solution 9.7**
>
> Medium run: $P = P^e$. Then WS gives $W/P = z/u$ and PS gives $W/P = 1/(1+m)$. So $z/u = 1/1.2$, giving $u_n = 1.2 \times 0.048 = 0.0576$ and $W/P = 1/1.2 = 0.8333$. Check WS: $0.048/0.0576 = 0.8333$. ✓.
>
> Natural employment $= (1 - 0.0576) \times 150 = 141.36$ million.

> **Solution 9.8**
>
> Start at $W = 1$, $P = (1.2)(1) = 1.2$, real wage $1/1.2 = 0.8333$. The union wins $W' = 1.1$. Firms reprice: $P' = 1.2 \times 1.1 = 1.32$. The real wage is $1.1/1.32 = 0.8333$, unchanged. The 10 percent nominal gain was completely passed on.
>
> In this model the real wage is $1/(1+m)$, so only a change in the markup (or in other input costs or productivity) changes it. A stronger union raises $z$, shifts WS upward, and raises the natural rate at an unchanged real wage.

> **Solution 9.9**
>
> New natural rate: $1.2 \times 0.06 = 0.072$; the real wage is still $1/1.2 = 0.8333$. At the old rate 0.0576, $P/P^e = (1+m)z/u = 1.2 \times 0.06/0.0576 = 1.25$. This equals $u_n'/u = 0.072/0.0576 = 1.25$, as the shortcut of Worked example 9.8 predicts. Prices would come out 25 percent above expectations, so $P^e$ would be revised up until unemployment settles at 7.2 percent.

> **Solution 9.10**
>
> Before: $u_n = 0.0576$, $W/P = 0.8333$. After: $u_n = 1.4 \times 0.048 = 0.0672$, $W/P = 1/1.4 = 0.7143$.
>
> At the old unemployment rate: $P/P^e = 1.4 \times 0.048/0.0576 = 1.1667$.
>
> The real wage is $0.7143$ in both the short run and the medium run: price setting holds at all horizons, so it falls at once and stays there. What differs between horizons is $u$ (it goes from 0.0576 toward 0.0672) and $P^e$.

> **Solution 9.11**
>
> Differentiate $F(u_n(z), z) = 1/(1+m)$ with respect to $z$ (chain rule): $F_u\,u_n' + F_z = 0$, so $u_n' = -F_z/F_u$, positive because $F_z > 0$ and $F_u < 0$.
>
> Differentiate with respect to $m$: $F_u\,u_n' = -(1+m)^{-2}$, so $u_n' = -1/((1+m)^2F_u)$, positive because $F_u < 0$.
>
> For $F = z/u$ with $m = 0.2$, $z = 0.048$: $u_n = 0.0576$, $F_z = 1/u = 17.36$, $F_u = -z/u^2 = -14.47$. So $du_n/dz = 17.36/14.47 = 1.2$, which equals $1+m$. And $du_n/dm = 1/(1.44 \times 14.47) = 0.048 = z$. Both match $u_n = (1+m)z$.

> **Solution 9.12**
>
> $P = P^e$ gives $1 = e^{z - \beta u_n}(1+m)$. Take logs: $0 = z - \beta u_n + \ln(1+m)$, so $u_n = (z + \ln(1+m))/\beta$.
>
> With the numbers: $\ln 1.25 = 0.22314$, so $u_n = (0.1 + 0.22314)/5 = 0.064629$. The approximation gives $(0.1 + 0.25)/5 = 0.07$, an error of 0.0054.
>
> At $m = 0.30$: $\ln 1.3 = 0.262364$, so $u_n = 0.362364/5 = 0.072473$. The exact change is $0.072473 - 0.064629 = 0.007844$.

> **Solution 9.13**
>
> $u_n = z(1+m)q^{0.25}$ and $W/P = 1/((1+m)q^{0.25})$.
>
> At $q = 1$: $u_n = 0.0625$, $W/P = 0.8$. At $q = 1.6$: $1.6^{0.25} = 1.12468$, so $u_n = 0.0625 \times 1.12468 = 0.070293$ and $W/P = 0.8/1.12468 = 0.711312$.
>
> The natural rate rises by 0.78 percentage points and the real wage falls by 11 percent. Energy is a cost that workers cannot negotiate away, so it acts like a higher markup.

> **Solution 9.14**
>
> WS: $W = P^e F(u, z)$. PS: $P = (1+m)W$. Substitute W: $P = (1+m)P^e F(u, z)$. With $Y = N$, $u = 1 - N/L = 1 - Y/L$, hence $P = P^e(1+m)F(1 - Y/L, z)$.
>
> With $F = z/u$: $P/P^e = 1.25 \times 0.05/(1 - Y/150)$. Natural output solves $P/P^e = 1$: $1 - Y/150 = 0.0625$, so $Y_n = 0.9375 \times 150 = 140.625$.
>
> At $Y = 135$: $u = 0.1$, $P/P^e = 0.0625/0.1 = 0.625$. At $Y = 145$: $u = 5/150 = 0.03333$, $P/P^e = 0.0625/0.03333 = 1.875$.

> **Solution 9.15**
>
> Natural rate: $u_n = 1.25 \times 0.04 = 0.05$, down from $0.0625$. The real wage $1/1.25 = 0.8$ is unchanged. Natural output: $Y_n = (1 - 0.05)\times 150 = 142.5$, up from $140.625$ by $1.875$.
>
> So the reform lowers unemployment and raises output in the medium run without changing the real wage; the real wage is a price-setting variable.

> **Solution 9.16**
>
> Employed: the five with jobs. Unemployed: the two searching. Out of the labor force: the discouraged worker, the retiree, the student. Labor force $= 5 + 2 = 7$, $u = 2/7 = 0.2857$.
>
> If the discouraged worker were counted as unemployed (a broader measure, beyond the course definitions): $U = 3$, $L = 8$, so $u = 3/8 = 0.375$. The retiree and the student do not move the rate in either measure.

## 9.15 Summary

The chapter built the medium-run labor market in three steps. First, the statistics: population splits into employed, unemployed, and out of the labor force, and $u = U/L$ is a ratio whose denominator can move. A discouraged worker leaves the labor force, so the unemployment rate can fall without any job being created. Second, the flows: unemployment is the balance of separations and hires, and gross flows are far larger than net changes. Third, the two relations: wage setting says $W/P = F(u, z)$, decreasing in $u$; price setting says $W/P = 1/(1+m)$, a horizontal line. Their intersection is the natural rate.

- Natural rate: $F(u_n, z) = 1/(1+m)$; for $F = z/u$, $u_n = (1+m)z$ and $W/P = 1/(1+m)$.
- Higher $z$ (benefits, bargaining power) raises $u_n$ and leaves the real wage unchanged.
- Higher $m$ (less competition) raises $u_n$ and lowers the real wage, in both the short and the medium run.
- Higher energy prices act like a higher markup: $u_n = z(1+m)q^{1-\alpha}$.
- $P/P^e = (1+m)F(u,z)$; at $u_n$, expectations are fulfilled. Chapter 10 turns this into aggregate supply.

## Sources

- MIT OpenCourseWare 14.02 Principles of Macroeconomics, Spring 2014, lecture slides "The Medium Run" (March 17, 2014): labor-force statistics, flows, wage setting, price setting, the natural rate. https://ocw.mit.edu/courses/14-02-principles-of-macroeconomics-spring-2014/
- 14.02 Spring 2014, Problem Set 3, Question 1 (Labor Market) and its solutions: exercises 7, 9, 10 and 13 are adapted from it.
- 14.02 Spring 2014, Exam 1 (Fall 2011 version), Question 1: definitions of unemployed person and discouraged worker (Exercise 16 adapted).
- 14.02 Spring 2014, Exam 2, multiple-choice questions 3 and 4: the classroom economy of Worked example 9.2 and the cartel and union discussion (Exercise 8 adapted).
- 14.02 Spring 2012, Exam 2 solutions, question "Fire at Will!": the derivation of aggregate supply and the labor-law reform (Exercises 14 and 15 adapted).
- 14.02 Spring 2014, Exam 3, long question on monetary policy: the exponential wage-setting form (Exercise 12 adapted).
- Supplementary and author-created: the flow model of Section 9.4, the examples with establishments, and the numerical illustrations are not from the course materials.
