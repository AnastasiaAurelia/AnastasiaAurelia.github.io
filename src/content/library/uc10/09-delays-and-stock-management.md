## 9.1 Why does fixing a shortage take so long?

A shop manager notices that the warehouse holds 150 cases of beer fewer than she would like. She raises her order. Nothing happens that day, or the next. The extra cases arrive two weeks later, and by then she has noticed, a little impatiently, that the gap is still there, so she has raised her order again. When the first extra cases finally show up, the second batch is already on its way. Now she holds too much, so she cuts her orders sharply, and the cycle begins again in the other direction.

Nobody in this story is foolish. The manager compares what she has with what she wants and acts on the difference. That is a balancing loop of the kind you met in Chapters 3, 5 and 8. What produces the trouble is that her actions and their results are separated by *time*. This chapter makes that statement exact. It answers three questions:

1. How does a *delay* behave when material (or information) goes in at one end and comes out at the other? What does the outflow look like if a single batch goes in, and what does the stock inside the delay look like?
2. What is the standard structure for managing a stock, so that the orders (or hiring, or purchases) are decided by a rule you can write as an equation and check for dimensional consistency?
3. Why does the combination of the two, a stock-management rule plus a delay, make adjustment slow and sometimes oscillating?

The chapter follows Recitation 4 and Assignment 4 of MIT 15.871 (the VCR market model), which introduce the *response of a delay* and the *simple stock-management structure*, and the stock-and-flow mapping of Assignment 3, where orders and goods travel through delays. Assignment 3 (part C) states that the process of accumulation "gives stocks inertia and memory and creates delays"; here we see precisely how.

Some of the mathematics (the response of higher-order delays, the second-order inventory model) goes beyond what the course writes out. Where that happens it is flagged as *Beyond the course*, and the numbers are checked by computer in the chapter's verification script.

## 9.2 Delays: where time hides in a system

### Two kinds of delay

A **delay** is a process in which what leaves is what entered earlier. The course distinguishes two kinds, and Assignment 2 asks you to show both whenever you map a problem: delays "in physical processes" and delays "in the measurement and reporting of information", plus the delay in "the change in perceptions and beliefs".

- A **material delay** moves things. Products travel from a factory to a shop, students move from first year to graduation, a VCR bought in 1980 stays in a living room until it breaks. The conserved quantity is the stuff itself. Nothing is lost or invented inside the delay: what goes in comes out.
- An **information delay** moves a number or a belief. A sales figure is reported a week late, a price rise is noticed a month later, a manager's belief about demand lags the actual demand. Here the thing that comes out is an estimate, and nothing is conserved.

This chapter spends most of its time on material delays because they are exact: we can count what is inside. Information delays reappear whenever a model has to represent what decision makers believe rather than what is true.

### A delay is a stock that has to be filled

Assignment 3 contains a worked example that shows this. A manufacturer ships from an inventory of finished goods, and "customer orders are filled after a delay caused by order processing, credit checks, etc." The solution maps two linked chains: a physical chain (materials arrive, are produced, sit in inventory, are shipped) and an order chain (orders are received, wait in an *order backlog*, and are fulfilled). The units differ: widgets per period for the physical chain, orders per period for the order chain, and the two are linked by an information link, widgets per order.

The important thing for this chapter is the order backlog. The delay between "order arrives" and "order is filled" is not an extra object attached to the diagram. It *is* the stock Order Backlog: the orders that have arrived but not yet been filled. A delay in a system is always a stock, and the length of the delay is the time that stock needs to drain.

### The key relation: stock = flow times delay

Take a steady system. Orders arrive at 40 orders per day and every order waits exactly 3 days before it is filled. At any moment, the orders in the backlog are those that arrived in the last 3 days:

$$
\text{backlog} = 40 \ \tfrac{\text{orders}}{\text{day}} \times 3 \ \text{days} = 120 \ \text{orders}.
$$

The same logic works in general. If material flows through a delay at a steady rate $F$ and each unit spends an average time $\tau$ inside, the stock inside is

$$
S = F\,\tau .
$$

Read it the other way round and it becomes a *definition* of the average delay when you do not know it: $\tau = S/F$. The unit check is $\text{units} = (\text{units}/\text{time}) \times \text{time}$.

> **Key idea: a delay is a stock**
>
> Whenever something takes time to pass through, the material inside is a stock. Its size in a steady state is flow times average delay. To understand the delay, understand the stock.

This relation is exact only in a steady state, and for the average delay only. What we are after is a finer description: when a *single* unit goes in, when does it come out? The rest of Sections 9.3 and 9.4 answer that.

## 9.3 The simplest delay: first order

### The real problem

Suppose 1200 units are added to an installed base at the same moment, say a shop sells that many VCRs on one day. We want to know how many will be retired by the end of year 1, year 2, and so on. The first model to try is the simplest one that respects the balance of a stock.

### Intuition and its limit

Picture a bucket with a hole at the bottom. Water is poured in at the top. The fuller the bucket, the faster the water leaves. The water level is the stock, the outflow is proportional to it. Doubling the water in the bucket doubles the outflow. This is a good picture for the *shape* of the response. It breaks down in one respect that matters later: in a bucket, some drops leave immediately because they sit near the hole, whereas in a product population a brand new unit essentially never breaks in its first day. We return to this in Section 9.4.

### Definition and notation

A **first-order material delay** with **delay time** $\tau$ is a stock $S$ whose inflow is $F_{\text{in}}(t)$ and whose outflow is proportional to the stock:

$$
\frac{dS}{dt} = F_{\text{in}}(t) - F_{\text{out}}(t), \qquad F_{\text{out}}(t) = \frac{S(t)}{\tau}.
$$

Here $t$ is time, $\tau$ is a positive number in units of time (years, weeks, days), and $F_{\text{out}}$ has units of stock per time because $S/\tau$ has. Notice that the equation says nothing about *which* units leave: it is an aggregate rule. The steady-state check of Section 9.2 works: if $F_{\text{in}} = F$ is constant and $dS/dt = 0$, then $F = S/\tau$, so $S = F\tau$.

### The response to a pulse

A **pulse** is a single batch: $P$ units enter at time 0 and nothing enters afterwards. We have $F_{\text{in}} = 0$ for $t > 0$ and $S(0) = P$. The equation to solve is

$$
\frac{dS}{dt} = -\frac{S}{\tau}, \qquad S(0) = P .
$$

Separate the variables: $dS/S = -dt/\tau$. Integrate both sides: $\ln S = -t/\tau + C$. Putting $t = 0$ gives $C = \ln P$. So

$$
S(t) = P\,e^{-t/\tau}, \qquad F_{\text{out}}(t) = \frac{P}{\tau}\,e^{-t/\tau}.
$$

Check the numbers with $P = 1200$ and $\tau = 8$ years. The outflow starts at $1200/8 = 150$ units per year. After one delay time ($t = 8$) it is $150\,e^{-1} \approx 55.2$ units per year, and the stock is $1200 e^{-1} \approx 441.5$.

Three facts come out of the formula, and each is worth proving rather than memorising.

1. *All units come out eventually.* The total outflow is $\int_0^\infty (P/\tau)e^{-t/\tau}\,dt = P$. The delay conserves material.
2. *The average time inside is $\tau$.* The mean exit time is $\int_0^\infty t\,(1/\tau)e^{-t/\tau}\,dt = \tau$ (integrate by parts; Exercise 9.4). So the parameter called "delay time" really is the average time a unit stays.
3. *63 percent leave within one delay time.* The fraction gone by time $t$ is $1 - e^{-t/\tau}$, and at $t = \tau$ this is $1 - e^{-1} \approx 0.632$.

The same formulas can be read for a single unit. The fraction of the batch still inside at time $t$, $e^{-t/\tau}$, is the chance that any one unit of the batch is still inside, and $(1/\tau)e^{-t/\tau}$, the outflow per unit of $P$, describes how the exit times of individual units are spread. This spread is called the **exponential distribution** with mean $\tau$; its variance is $\tau^2$ (a standard result, checked in the verification script). We use this unit-by-unit reading in Section 9.4.

The weakness for products is also visible. The outflow is largest at $t = 0$: the model says a *brand new* unit is the most likely to be retired. A first-order delay describes a queue that serves everyone at random much better than a VCR that lasts for years.

### The response to a step

A **step** is a permanent jump in the inflow. Put the inflow at $F_0$ for a long time, so the stock is $S_0 = F_0\tau$, and then raise it to $F_1$ at $t = 0$. The stock must climb to a new steady state $S_1 = F_1\tau$. Write $S(t) = S_1 + (S_0 - S_1)\,e^{-t/\tau}$ and check it: at $t = 0$ it gives $S_0$; as $t \to \infty$ it tends to $S_1$; and its derivative is $-(S_0 - S_1)e^{-t/\tau}/\tau = (S_1 - S)/\tau$, which equals $F_1 - S/\tau$ because $S_1/\tau = F_1$. The differential equation holds.

> **Worked example 9.1: an order backlog that has to grow**
>
> An office receives 100 orders per week and processes each with an average delay of $\tau = 4$ weeks, so the backlog is $S_0 = 400$ orders. At week 0 the arrivals rise to 150 per week.
>
> The new steady backlog is $S_1 = 150 \times 4 = 600$. So $S(t) = 600 - 200\,e^{-t/4}$.
>
> At $t = 4$ weeks: $S(4) = 600 - 200e^{-1} = 600 - 73.58 = 526.42$ orders, and the filling rate is $S/\tau = 131.61$ orders per week. The office is filling 131.6 orders per week even though 150 arrive: after one delay time, the output has made up 63 percent of the gap between 100 and 150.
>
> The time to cover 90 percent of the gap is when $200e^{-t/4} = 20$, that is $t = 4\ln 10 = 9.21$ weeks. Fixing "the backlog" takes more than two months though the office never lacks effort.

The step response has a single timescale. Here is what to remember: after a change in the inflow the *outflow* needs about $\tau$ to cover 63 percent of the gap and about $2.3\tau$ to cover 90 percent. The stock is a *memory* of the past inflows, and that memory fades at rate $1/\tau$.

## 9.4 Higher-order delays: the response of a delay

### Why we need more than one stock

Look at the slide in Recitation 4 and the note in Assignment 4. Product retirements are "a material delay of the purchase rate". The equation on the slide reads

```
Product Retirement = DELAY N(Purchase Rate, Useful Life of Product, 0, 6)
```

The four arguments are: the input flow, the average delay, an initial value, and a last number, 6. The assignment explains why a built-in delay function is used: it "captures the fact that the useful life is an average, with some units retired before, and some after." That is the key sentence. Real products do not leave with probability proportional to how many are present. They last *around* a typical life, and the spread around that life is what the delay function describes.

In Vensim, the last argument of DELAY N is, according to the standard Vensim convention, the *order* of the delay: the number of first-order stocks connected in a chain. (The slide shows the number 6, and the formulas below hold for any order, so we use order 6 for the VCR example and show orders 1 and 3 for comparison.) The recitation says the full treatment is in Chapter 11 of *Business Dynamics*; what follows is our own derivation.

### The construction: a cascade of equal stocks

Take $n$ stocks $S_1, S_2, \dots, S_n$ in a row. The outflow of one is the inflow of the next, and each has delay time $\tau/n$, so the whole chain has an average delay of $n \times \tau/n = \tau$:

$$
\begin{aligned}
\frac{dS_1}{dt} &= F_{\text{in}} - \frac{n}{\tau}S_1,\\
\frac{dS_k}{dt} &= \frac{n}{\tau}S_{k-1} - \frac{n}{\tau}S_k, \qquad k = 2, \dots, n,\\
F_{\text{out}} &= \frac{n}{\tau}S_n .
\end{aligned}
$$

Write $\lambda = n/\tau$ for the rate of one stage. This is an **order-$n$ delay**. The total stock inside is $S_1 + \dots + S_n$.

<!-- visual:f9-1 -->

The figure shows the structure for $n = 1$ and $n = 3$, with the same input. Look at where a unit has to pass: the more stages, the more intermediate stocks it must go through, so it cannot leave immediately. That is exactly the property that the first-order delay lacked.

### Deriving the pulse response for $n = 2$

Let $P$ units enter the first stage at $t = 0$. Stage 1 behaves as in Section 9.3, with rate $\lambda$:

$$
S_1(t) = P e^{-\lambda t}.
$$

Stage 2 receives that as its inflow:

$$
\frac{dS_2}{dt} = \lambda P e^{-\lambda t} - \lambda S_2, \qquad S_2(0) = 0.
$$

Try $S_2 = P\lambda t\,e^{-\lambda t}$. Its derivative, by the product rule, is $P\lambda e^{-\lambda t} - P\lambda^2 t e^{-\lambda t}$. The right side is $\lambda P e^{-\lambda t} - \lambda\cdot P\lambda t e^{-\lambda t}$, which is the same. So the guess is right, and the outflow is $F_{\text{out}} = \lambda S_2 = P\lambda^2 t\,e^{-\lambda t}$.

Notice the new feature: $F_{\text{out}}(0) = 0$. The first unit has to pass two stages. The outflow rises, reaches a peak, and then falls.

### The general result

The pattern continues. Stage $k$ has $S_k(t) = P\,\dfrac{(\lambda t)^{k-1}}{(k-1)!}\,e^{-\lambda t}$ (by induction: differentiate and use the cascade equation; Exercise 9.5 asks for the check for $k = 3$). The outflow of stage $n$ is therefore

$$
F_{\text{out}}(t) = P\,f_n(t), \qquad f_n(t) = \frac{\lambda^{n}\,t^{\,n-1}}{(n-1)!}\,e^{-\lambda t}, \qquad \lambda = \frac{n}{\tau}.
$$

This is the **pulse response of an order-$n$ delay**. Its main properties:

- The total outflow is $P$, that is, $\int_0^\infty f_n(t)\,dt = 1$: each stage is a first-order delay, which by fact 1 of Section 9.3 eventually passes on everything it receives, so all $P$ units reach the end of the chain.
- The mean exit time is $\tau$. Read unit by unit (Section 9.3), a unit spends an exponentially distributed time with mean $\tau/n$ in each stage, so the mean of the total is $n \times \tau/n = \tau$.
- The variance of the exit time is $\tau^2/n$. A unit's exit time is the sum of $n$ independent exponential waiting times, each with variance $(\tau/n)^2$ (the exponential variance of Section 9.3 with $\tau/n$ in place of $\tau$), and variances of independent quantities add: $n(\tau/n)^2 = \tau^2/n$. So the **standard deviation** is $\tau/\sqrt{n}$: the more stages, the narrower the response. For $\tau = 8$ it is 8 for $n = 1$, 4.62 for $n = 3$, 3.27 for $n = 6$.
- The peak of $f_n$ (for $n \ge 2$) is at $t = \tau(n-1)/n$: set the derivative of $t^{n-1}e^{-\lambda t}$ to zero: $(n-1)/t = \lambda$. For $n = 6$ and $\tau = 8$ the peak is at $t = 6.67$, before the mean life 8, because the response is skewed to the right.
- As $n \to \infty$ with $\tau$ fixed, the standard deviation goes to 0: every unit leaves at exactly $t = \tau$. This limit is the **pipeline delay**, such as the transit time of a ship.

> **Worked example 9.2: the same batch of 1200 VCRs, three ways to retire it**
>
> A pulse of $P = 1200$ units, average life $\tau = 8$ years. Retirement rates in units per year from $F_{\text{out}} = P f_n(t)$:
>
> | t (years) | order 1 | order 6 |
> |---|---|---|
> | 0 | 150.00 | 0.00 |
> | 4 | 90.98 | 90.74 |
> | 8 | 55.18 | 144.56 |
> | 12 | 33.47 | 54.65 |
> | 16 | 20.30 | 11.47 |
>
> Order 6 at $t = 8$: $\lambda = 6/8 = 0.75$, so $f_6(8) = 0.75^6 \cdot 8^5 \cdot e^{-6}/5! = 0.12047$ and $1200 \times 0.12047 = 144.56$.
>
> Fractions retired by year 4: 39.4 percent (order 1) against 8.4 percent (order 6). By year 8: 63.2 against 55.4 percent. By year 12: 77.7 against 88.4 percent. By year 16: 86.5 against 98.0 percent.
>
> So an order-6 delay retires almost nothing in the first four years, retires most of the batch between years 4 and 12, and leaves 2 percent for after year 16; a first-order delay retires nearly 40 percent of the batch in the first four years and still has 13.5 percent left after 16 years.

<!-- visual:f9-2 -->

In the figure, the three curves all enclose the same area, the full batch. What to notice is the *shape*: a spike at time zero for $n = 1$, a rounded hump around the average life for $n = 3$ and $n = 6$. The vertical dotted line is the average life $\tau = 8$. The humps peak to the left of it.

The practical point: *the average delay does not determine the response.* Two delays with exactly the same $\tau$ can return the output at very different times. The recitation slide poses exactly this as a sketching question ("sketch your best estimate of retirements after a pulse of purchases"); the slide gives no answer in the extracted text, so the derivation above is ours. For a DELAY N with order 6 the answer is a hump that peaks a little before the useful life (its mean is exactly the useful life), not a spike and not an exponential decay. In Section 9.5 you will see why that matters for the stock.

> **Warning: what the cascade cannot do**
>
> The formulas above hold when all stages have the same delay time and the delay time is constant. Real product lifetimes are not exactly Erlang distributed (the name for the distribution $f_n$), and a delay time that changes while units are inside needs more care. The model is a *family of smooth shapes*, of which you choose the order so that the spread resembles reality. Higher order means a narrower spread; $n$ is a modelling choice and, like any parameter, should be tested by a sensitivity run.

### An interactive: build the delay yourself

<!-- visual:i9-1 -->

Use the interactive to change the order $n$ and the delay time $\tau$ and to switch the input between a pulse and a step. Try to answer three questions before you read on. When $n$ is raised from 1 to 6 at fixed $\tau$, which moves: the mean exit time or the spread? (The spread; the mean stays $\tau$.) At which time is the outflow largest for $n = 6$? (At $6.67$, not at 8.) After a step, how long does the outflow need to reach 63 percent of the gap, and does that change with $n$? (It does change. After a step of height $H$ the outflow is $H$ times the fraction of a pulse already out, because each instant's inflow is a small pulse. For $n = 6$ the response is therefore a delayed S-shape: at $t = \tau$ it has reached only 55.4 percent of the gap and it reaches 63 percent at $t \approx 8.68$, whereas first order reaches 63 percent exactly at $t = \tau = 8$.)

## 9.5 The installed base: a stock between purchases and retirements

### The real problem

How many VCRs are in American homes in a given year? The number cannot be read off the sales figures alone. Sales say how many were *added* each year, but you must also know how many were thrown away.

### Definition

Assignment 4 puts it simply: the **installed base** is "the stock of VCRs in use", increased by the purchase rate and drained by product retirements:

$$
\frac{dB}{dt} = P(t) - R(t), \qquad R(t) = \text{DELAY}_n\bigl(P(t),\,\tau\bigr).
$$

$B$ is the installed base (units), $P$ the purchase rate (from here on $P$ is a rate, no longer the size of a pulse) and $R$ the retirement rate (both in units per year), and $\text{DELAY}_n$ stands for the order-$n$ material delay of Section 9.4 with average life $\tau$ (in the model, the parameter *Useful Life of Product*). The retirement rate is not chosen independently. It is the delayed purchase rate, which is why the base has memory of all past purchases.

A first consequence is the steady state. If $P$ is constant for a long time, $R = P$ and $B = P\tau$, whatever the order $n$: an average life of 8 years and 1000 purchases per year give a base of 8000 units. This is the relation $S = F\tau$ from Section 9.2 once more. In the course's model, the Purchase Rate is switched between an exogenous test input and the endogenous formulation of Section 9.8; the structure of $B$ is the same.

### Step test: how fast does the base fill?

Let purchases jump from 0 to $P_0$ at $t = 0$ with an empty base. Write $G(u)$ for the fraction of a batch retired by age $u$ (for order $n$ it is the area under $f_n$ from 0 to $u$). The $P_0\,dv$ units bought in a short interval around time $v$ are a small pulse, and a fraction $1 - G(t - v)$ of them is still in use at time $t$. Adding over all purchase times from 0 to $t$, and then substituting the age $u = t - v$,

$$
B(t) = P_0\int_0^{t}\bigl(1 - G(t - v)\bigr)\,dv = P_0\int_0^{t}\bigl(1 - G(u)\bigr)\,du .
$$

For $n = 1$, $1 - G(u) = e^{-u/\tau}$ and this evaluates to $B(t) = P_0\tau(1 - e^{-t/\tau})$. For higher order the integral is finite and can be computed in closed form with a Poisson sum, but we only need numbers.

> **Worked example 9.3: filling an empty base**
>
> Purchases jump to $P_0 = 1000$ units per year at $t = 0$, average life $\tau = 8$ years. The final base is $8000$ units. The base at selected times, in units:
>
> | t (years) | order 1 | order 6 |
> |---|---|---|
> | 4 | 3148 | 3932 |
> | 8 | 5057 | 6715 |
> | 16 | 6917 | 7959 |
> | 24 | 7602 | 7999 |
>
> At $t = 4$: 4000 units have been bought, and under order 6 only 68 of them have been retired, so $B = 3932$. Under order 1, retirements start immediately and the base is only 3148.
>
> The order matters even though $\tau$ is the same: the order-6 base reaches 6715 at $t = 8$, 84 percent of the final value, while the first-order base reaches 63 percent.

<!-- visual:f9-3 -->

The figure shows these two curves with the retirement rate beneath. In the lower panel, notice that the retirement rate for order 6 stays low for years and then *climbs towards the purchase rate*, whereas for order 1 it begins to rise at once. The base grows as long as purchases exceed retirements and levels off when the two lines meet.

### Why this matters for forecasting

Because retirements are a delayed echo of purchases, an installed base responds to the *history* of sales. A product that sold a million units a year for five years has a large base whose retirements will arrive years later. When the base is large, replacement demand is large; when many units were bought at the same time (a launch boom), the same cohort retires at around the same time. Assignment 4 asks why VCR sales grew quickly, peaked around 1986 and recovered around 1990. Answering needs the full feedback model, which the assignment leaves to you; the replacement echo described here is one ingredient of that answer, and our claim is only that it must be part of the model.

## 9.6 Test inputs: pulse, step, ramp and sine

### The real problem

To understand how part of a model behaves, you need to push on it in a controlled way and watch. Assignment 4 calls this *partial model testing*: each model sector starts unconnected to the others, and you explore it with *test inputs*.

### The functions

A **test input** is a simple function of time that replaces the equation of a variable. Writing $h$ for height and $t_0$ for the start time:

| Input | Definition | Use |
|---|---|---|
| STEP(h, t0) | 0 before $t_0$, $h$ from $t_0$ on | permanent change; shows the new steady state and the speed of approach |
| PULSE | $h$ for a short time (a chosen width $w$) starting at $t_0$, else 0; it delivers $h\,w$ units in total | a single batch; reveals the delay's shape and memory |
| RAMP | linear change between two chosen times and two chosen values | gradual change such as a falling price |
| sine | $a + b\sin(2\pi t/T)$ | tests frequency response and phase lag |

The batch of $P$ units at a single instant used in Sections 9.3 and 9.4 is the limit of a PULSE whose width $w$ shrinks while $h\,w = P$ is kept fixed. The assignment quotes the definition: "The STEP(Value, Step Time) function is zero before Step Time and Value afterwards." It states that the Purchase Rate for testing is built as `STEP(Change in Purchase Rate, Time to Change Purchase Rate)`. Assignment 4 also mentions the pulse and sine as members of the same family.

### Overriding a variable in Vensim

In the Synthesim mode of Vensim (used in the assignment), you right-click a variable and choose a test input; this *overrides* the equation of the variable without editing the model. The assignment's example is an exogenous price that is ramped down from \$2500 per unit in 1980 to \$0 in 1990. A ramp between two points is a straight line, so the slope is $(0 - 2500)/(1990 - 1980) = -250$ dollars per unit per year, and the price in 1985 is $2500 - 250\times 5 = \$1250$.

### What each test teaches you

- A **pulse** into a delay gives the shape of the delay (Section 9.4).
- A **step** into a delay gives the new steady state and the approach to it (Section 9.3), and in a stock-management loop it tests whether the adjustment overshoots (Section 9.9).
- A **ramp** exposes whether a variable follows a gradually changing input with a lag.
- A **sine** tests the system's response to repeated changes, as in the swing of Chapter 7.

All of these tests are only informative if the model is *dimensionally consistent*, since a test input replaces the variable's equation and must carry the variable's own units (a test purchase rate is in units per year, a test price in dollars per unit). We take up dimensional checking in the next section.

## 9.7 The stock-management structure

### The real problem

Every organisation manages stocks it cannot control directly: inventory, staff, cash, an installed base of customers. It can only act on the *flows*: order more, hire, advertise. The question is what rule turns "I would like more" into a flow, so that it can be written as an equation. Recitation 4 asks you to do this twice, first for the Beer Game inventory, then for a "simple stock-management structure". In both the stock is an inventory with a delivery flow in and a shipment flow out; on the Beer Game slide a balancing loop (marked B) connects the inventory back to the order rate.

### The assumptions of the slide

The recitation states the assumptions under which you are to write the equation for orders:

- No delays in deliveries.
- No returns.
- Shipments are exogenous: they come from outside the model, from customers.
- The firm adjusts orders to bring inventory in line with "desired inventory".
- It seeks to close any inventory gap over a 2-week period.

The slide adds a hint: "What should go into the orders variable?" We answer by building the rule in pieces.

### Building the rule

Let $S$ be the inventory (cases), $S_d$ the **desired inventory** (cases), $s$ the shipment rate (cases per week) and $O$ the order rate (cases per week). With no delivery delay, deliveries equal orders, so

$$
\frac{dS}{dt} = O - s .
$$

The **gap** is $S_d - S$ (cases). A positive gap means too little stock. The firm wants to close it over a time $AT$, the **adjustment time** (weeks), so the *adjustment* part of orders is the gap divided by the adjustment time: $(S_d - S)/AT$ has units cases per week, as it must.

Is the adjustment alone enough? Try the rule $O = (S_d - S)/AT$. Then $dS/dt = (S_d - S)/AT - s$. The inventory stops changing when $(S_d - S)/AT = s$, i.e. at

$$
S = S_d - AT\cdot s .
$$

With $S_d = 600$, $s = 100$ and $AT = 2$, the inventory settles at $600 - 200 = 400$ cases, 200 cases *below* the target, forever. The adjustment alone cannot hold the stock at target because the stock keeps leaking by shipments, and it takes a permanent gap to produce permanent orders. To avoid the permanent shortfall the order rate must *also* replace what leaves. That gives the full rule.

> **Key idea: the stock-management rule**
>
> Orders equal expected losses plus the adjustment for the gap, $O = \max\bigl(0,\; E + (S_d - S)/AT\bigr)$, where $E$ is the expected loss rate (here the expected shipments), $S_d$ the desired stock, $S$ the actual stock and $AT$ the adjustment time. The $\max$ with zero says that orders cannot be negative. The first term keeps the stock steady; the second closes the gap.

### Dimensional consistency

The slide insists that the equation be "dimensionally consistent", and it is the easiest check you have. Every term added together must have the same units. Here $E$ is in cases per week, $S_d - S$ is in cases, $AT$ is in weeks, so $(S_d - S)/AT$ is in cases per week. The common unit of all the terms is cases per week, which is also the unit of $O$. A rule such as $O = E + (S_d - S)\cdot AT$ fails the test (cases times weeks), and so does $O = E + S_d - S$ (cases per week plus cases), even though both look plausible.

### The inventory example in numbers

The slide's assumptions (no delivery delay, a 2-week adjustment time) give a model that can be solved exactly when $E = s$ (the shipments are known). As long as the $\max$ does not act, which holds whenever $S \le S_d + AT\cdot s$ and so always when the stock starts below target, substitute into $dS/dt = O - s$: the shipments cancel and

$$
\frac{dS}{dt} = \frac{S_d - S}{AT}.
$$

This is the first-order balancing loop you studied in earlier chapters. Its solution is $S(t) = S_d - (S_d - S_0)\,e^{-t/AT}$: the gap shrinks by a factor $e^{-1}$ every $AT$ weeks.

> **Worked example 9.4: closing an inventory gap**
>
> A shop wants $S_d = 600$ cases but holds $S_0 = 450$. Shipments are a steady $s = 100$ cases per week and $AT = 2$ weeks.
>
> Initial orders: $O(0) = 100 + 150/2 = 175$ cases per week. The inventory rises by $175 - 100 = 75$ cases per week at the start.
>
> The gap is $150e^{-t/2}$. After 2 weeks, $S = 600 - 150e^{-1} = 544.82$ cases and orders are $100 + 55.18/2 = 127.59$. After 4 weeks, $S = 600 - 150e^{-2} = 579.70$. The gap is down to 5 percent when $e^{-t/2} = 0.05$, i.e. at $t = 2\ln 20 = 5.99$ weeks.
>
> Orders start 75 percent above shipments and fall towards them. At the end, orders equal shipments and the inventory is at its target.

<!-- visual:f9-4 -->

The figure shows the inventory rising toward 600 while orders decay toward 100. Notice that the *order rate is highest when the gap is largest*. A firm that orders a lot because it has a big gap is following a rule, not panicking.

> **Beyond the course: when shipments are not known**
>
> If $E$ is a forecast of shipments rather than the shipments themselves, the same structure holds, but the forecast adds its own delay: the firm's belief about demand follows actual demand with an information delay, just like the material delays of this chapter.

## 9.8 Adjustment time and the purchase rate of the VCR model

### The real problem

In Assignment 4 you must replace the *exogenous* Purchase Rate of the installed base by an *endogenous* formulation. People who have decided to adopt do two things: they replace units that are retired, and they adjust purchases above or below the replacement to bring the installed base up to the desired number of units. The assignment tells you the structure in words; here it becomes an equation.

### Reading the assignment as a stock-management problem

Compare it with Section 9.7. The stock is the installed base $B$ (units), and it is filled by purchases $P$ (units per year) and drained by retirements $R$. The desired stock is

$$
B_d = A \times u,
$$

where $A$ is the number of adopters (households, from the adoption sector of the model) and $u$ the number of units desired per adopter. The assignment sets $u$ equal to one, a constant, even though it admits that affluent households wanted one per television. The "expected loss" term is the retirement rate $R$: replacing retired units keeps the base steady. The assignment says the gap is closed over an *installed base adjustment time*, because "having made the decision to adopt, people must decide which make and model to buy, then find the time to shop for it." The research quoted in the assignment puts it at about one month, 0.0833 years. So

$$
P = \max\!\Bigl(0,\; R + \frac{B_d - B}{AT}\Bigr), \qquad AT = 0.0833 \text{ years} .
$$

The assignment's last instruction, "make sure your formulation for the purchase rate is robust under extreme conditions. Hint: purchases cannot be negative", is the $\max$ in this equation.

### The balancing loop

The loop is: the gap $B_d - B$ raises $P$, a higher $P$ raises $B$, and a higher $B$ shrinks the gap. The loop is *balancing* because it counteracts the gap. When retirements and the desired base are constant, and the $\max$ does not act, $dB/dt = P - R = (B_d - B)/AT$ and the base follows $B(t) = B_d - (B_d - B_0)e^{-t/AT}$: the same first-order goal-seeking as Section 9.7, with time constant $AT$. This is the pattern of Assignment 3, part D, where the course describes a "goal-seeking process": the system state is compared to a goal, the gap is assessed, and corrective action responds to the sign and magnitude of the gap.

> **Worked example 9.5: one month to close the gap**
>
> Suppose adopters number $A = 20$ million households, $u = 1$, so $B_d = 20$ million units. The base is $B = 15$ million units and retirements are $R = 2$ million units per year. With $AT = 1/12$ year:
>
> $P = \max\bigl(0,\; 2 + (20 - 15)/(1/12)\bigr) = 2 + 5 \times 12 = 62$ million units per year.
>
> Purchases run at 62 million per year, 31 times the replacement rate, because the shortfall of 5 million is to be closed in one month. If $AT$ were a year, purchases would be $2 + 5 = 7$ million per year.
>
> Now suppose the base is *above* the desired level, say $B = 25$ million. The formula gives $2 + (20 - 25)\times 12 = -58$, which is impossible, so $P = \max(0, -58) = 0$. Buyers do not return units; they simply stop buying until retirements bring the base down.

Two lessons follow. First, a short adjustment time makes the model's purchase rate very sensitive to the gap: the adjustment term is the gap *per adjustment time*. Second, the floor changes the loop: while $P = 0$ the gap no longer drives purchases, and the base falls only because of retirements. The retirement delay of Section 9.4, not the adjustment time, then controls how fast the surplus disappears.

### Sector structure and test

The assignment asks you to test the sector before closing the loops: set the switch so that the Purchase Rate follows the exogenous STEP of Section 9.6, run the base for different values of *Useful Life of Product* and compare. Then connect the sectors by switching the exogenous options off. Once the loops are closed, the base depends on the adopters, which depend on price, which depends on cumulative purchases; later chapters take up those loops.

## 9.9 Why adjustment takes time: the supply line

### The real problem

In Section 9.7 the delivery was instantaneous and the inventory closed its gap smoothly in a few adjustment times. In the story that opened the chapter, the manager's orders took two weeks to arrive and she over-ordered. The slide's assumption "no delays in deliveries" removes the very thing that makes real stock management hard. Let us put it back. This section goes beyond the course's slide and is *Beyond the course*; the equations are our own.

### Adding a delivery delay

Orders that have been placed but have not yet arrived form a stock, the **supply line** $W$ (cases). It is a first-order material delay of the order rate with delivery time $D$ (weeks), exactly as in Section 9.3:

$$
\frac{dW}{dt} = O - \frac{W}{D}, \qquad \frac{dS}{dt} = \frac{W}{D} - s, \qquad O = \max\!\Bigl(0,\; s + \frac{S_d - S}{AT}\Bigr).
$$

Deliveries are $W/D$. The ordering rule has not changed: the manager looks only at the inventory, not at the cases already on the way, exactly as the manager of Section 9.1 did.

In a steady state $dW/dt = 0$ gives $W = D\,O$ and $dS/dt = 0$ gives $O = s$, so $W_{\text{eq}} = D\,s$: with $D = 2$ weeks and $s = 100$ cases per week, 200 cases are always in transit.

### A step in shipments

Let shipments rise from 100 to 120 cases per week at $t = 0$, with $S_d = 400$, $AT = 2$ and $D = 2$. Before the step, $S = 400$ and $W = 200$. After the step, the new equilibrium is $S = 400$ and $W = 240$. Write the deviations $x = S - 400$ and $w = W - 240$. Then

$$
\begin{aligned}
\frac{dx}{dt} &= \frac{W}{D} - 120 = \frac{w}{D},\\
\frac{dw}{dt} &= O - \frac{W}{D} = \Bigl(120 - \frac{x}{AT}\Bigr) - \Bigl(\frac{w}{D} + 120\Bigr) = -\frac{x}{AT} - \frac{w}{D}.
\end{aligned}
$$

(We assume $O > 0$, so the max does not act.) The initial values are $x(0) = 0$ and $w(0) = 200 - 240 = -40$, so $x'(0) = w(0)/D = -20$ cases per week: inventory starts to fall immediately because the 100 cases per week arriving are less than the 120 shipped.

Eliminate $w$. From the first equation $w = D x'$, so $w' = D x''$. The second equation becomes $D x'' = -x/AT - x'$, or

$$
x'' + \frac{1}{D}\,x' + \frac{1}{AT\cdot D}\,x = 0 .
$$

This is a damped oscillator. Trying $x = e^{rt}$ gives its characteristic equation $r^2 + r/D + 1/(AT\,D) = 0$ (we write $r$ for the root, because $s$ is already the shipment rate). Comparing with the standard form $r^2 + 2\zeta\omega_0 r + \omega_0^2 = 0$ gives the natural frequency $\omega_0 = 1/\sqrt{AT\cdot D}$ and the damping ratio

$$
\zeta = \frac{1/D}{2\omega_0} = \frac12\sqrt{\frac{AT}{D}} .
$$

The roots are complex, so the inventory *oscillates*, exactly when $\zeta < 1$, i.e. when $AT < 4D$. With $AT = D = 2$ we have $\zeta = 0.5$, $\omega_0 = 0.5$, the decay rate $\alpha = 1/(2D) = 0.25$ per week and the oscillation frequency $\omega = \omega_0\sqrt{1 - \zeta^2} = 0.4330$ per week. The roots are $r = -\alpha \pm i\omega$, so every solution is $e^{-\alpha t}\bigl(c_1\cos\omega t + c_2\sin\omega t\bigr)$. Since $x(0) = 0$, $c_1 = 0$ and the solution is $x(t) = C e^{-\alpha t}\sin(\omega t)$ (we write $C$ for the amplitude, because $B$ is the installed base); $x'(0) = C\omega = -20$ gives $C = -46.19$.

> **Worked example 9.6: the inventory dips, then overshoots**
>
> The inventory is $S(t) = 400 - 46.19\,e^{-0.25 t}\sin(0.433\,t)$.
>
> The first minimum is where $x' = Ce^{-\alpha t}\bigl(\omega\cos\omega t - \alpha\sin\omega t\bigr) = 0$, i.e. $\tan(\omega t) = \omega/\alpha = 1.732$, so $\omega t = \pi/3$ and $t = 2.418$ weeks. There $x = -21.85$, so the inventory falls to $378.1$ cases: 5.5 percent below target. Orders at that moment are $120 + 21.85/2 = 130.9$ cases per week.
>
> The inventory crosses 400 again at $t = \pi/\omega = 7.26$ weeks, and *overshoots*: the next maximum is at $t = 9.67$ with $S = 403.6$. By $t = 20$ it is within 0.3 cases of 400. A simulation with a small time step reproduces these values (378.14 at 2.42; 403.56 at 9.67).
>
> Two things have happened. The inventory missed its target first below, then above, and keeps swinging around it with shrinking amplitude, after a jump of only 20 percent in demand. And each miss was caused by the manager acting on the gap *while ignoring the 200 to 240 cases already ordered and not yet delivered*.

<!-- visual:f9-5 -->

The figure shows three runs of this system. Look first at the solid curve: the oscillation of Worked example 9.6. The dashed curve has $AT = 1$ (a more aggressive manager). It reaches its first minimum sooner and a little less deep (382.09 at $t = 1.83$), but it is *less* damped ($\zeta = 0.354$): its overshoot is larger (405.46 at $t = 6.58$, against 403.56) and it swings back and forth more often. Its envelope $e^{-t/(2D)}$ is the same as before, because the decay rate $\alpha = 1/(2D)$ does not depend on $AT$; what changes is the frequency, so more swings fit into the same decay time. A faster response to the gap is not safer. The third curve is the supply-line rule described next.

### Counting the supply line

The remedy, which Sterman develops in *Business Dynamics* but which is not in the extracted course text, is to include the supply line in the target: order enough to close the gap in the supply line as well,

$$
O = s + \frac{S_d - S}{AT} + \frac{W_d - W}{AT}, \qquad W_d = D\,s .
$$

The deviation equations become $x' = w/D$ and $w' = -x/AT - w/AT - w/D$, hence $x'' + (1/D + 1/AT)\,x' + x/(AT\,D) = 0$. The characteristic polynomial $r^2 + (1/D + 1/AT)\,r + 1/(AT\,D)$ factors as $(r + 1/D)(r + 1/AT)$, so the roots are $-1/D$ and $-1/AT$: real and negative. There is no oscillation for any positive $AT$ and $D$ (Exercise 9.12). For $AT = D = 2$ there is a double root at $-1/2$, so $x(t) = (c_1 + c_2 t)e^{-t/2}$; $x(0) = 0$ gives $c_1 = 0$ and $x'(0) = c_2 = -20$ (the equation $x' = w/D$ is unchanged, so again $x'(0) = w(0)/D = -40/2$), hence $x(t) = -20\,t\,e^{-t/2}$, which has its minimum at $t = 2$, $S = 400 - 40/e = 385.3$. The inventory never exceeds 400 again.

The dip of 14.7 cases has not vanished: some drop is unavoidable because 20 more cases per week leave the shelves before the first extra delivery can arrive. What disappears is the overshoot.

### An interactive: tune the manager

<!-- visual:i9-2 -->

Use the interactive to change the adjustment time $AT$ and the delivery time $D$, and to switch the supply-line correction on and off. Set the rule without the supply-line term and $AT = 2$. Raise $D$ from 1 to 4 and watch $\zeta = \tfrac12\sqrt{AT/D}$ fall from 0.71 to 0.35 and the oscillation grow. Then reduce $AT$ to 0.5 ($\zeta = 0.18$ with $D = 4$) and notice that a *faster* correction makes the oscillation less damped, with a larger overshoot. Switch the supply-line correction on and both effects disappear, though the first dip remains.

> **Warning: limits of this model**
>
> The linear equations assume the order rate never hits the floor of zero (check that $O > 0$ in the run), that shipments are known when they change, and that the delivery is a first-order delay. A real supply chain has several stages, forecasts of its own, capacity limits and noisy demand. The Beer Game exhibits the same oscillations in a richer chain, but the formulas above hold only for the single-stage model.

## 9.10 Exercises

1. **(Concept)** Classify each delay as material or information, and name the stock that sits inside it: (a) containers crossing the ocean between a factory and a shop; (b) a sales report that reaches the manager two weeks after the sales; (c) newly hired nurses who spend three months in training; (d) customers who take a year to notice that a brand's quality has dropped. In a steady state, which of these satisfies "stock equals flow times delay" with a conserved quantity?
2. **(Computation)** An office receives 50 orders per week and each waits on average $\tau = 3$ weeks (a first-order delay). (a) What is the steady backlog? (b) Arrivals rise to 80 orders per week. Find the backlog $S(t)$, the backlog at $t = 3$, and the filling rate at $t = 3$. (c) When does the filling rate reach 75 orders per week?
3. **(Computation)** A batch of $P = 600$ units enters a first-order delay with $\tau = 5$ years. Find the outflow at $t = 0$, 5 and 10; the number of units out by $t = 10$; and the time at which half of the batch is still inside.
4. **(Derivation)** For the first-order pulse response $F_{\text{out}}(t) = (P/\tau)e^{-t/\tau}$, prove that (a) the total outflow is $P$, and (b) the mean exit time $\int_0^\infty t\,F_{\text{out}}(t)\,dt\,/P$ equals $\tau$.
5. **(Derivation)** For a cascade of $n = 3$ stages, each with rate $\lambda$, show that $S_3(t) = P\,(\lambda t)^2 e^{-\lambda t}/2$ satisfies $dS_3/dt = \lambda S_2 - \lambda S_3$ when $S_2 = P\lambda t\,e^{-\lambda t}$, and $S_3(0) = 0$. Then, for an order-2 delay with $\tau = 8$, find the time of peak outflow and the peak outflow per unit of $P$, and the variance of the exit time.
6. **(Computation)** A batch of 1000 units has an average life of 8 years. Compare order 1 and order 6: the time at which the retirement rate peaks, the peak rate, the fraction retired by year 4 and by year 12, and the standard deviation of the life.
7. **(Computation)** Purchases of a product are steady at 3 million units per year and the average life is 8 years. (a) What is the installed base? (b) The average life falls to 6 years. Treat the retirement as a first-order delay with the new life, with the old base as the starting value. Find the base at $t = 6$ years, and the initial rate of change.
8. **(Computation)** In a VCR-like model the desired base is $B_d = 30$ million units, the actual base is 22 million, retirements are 3 million per year. Compute the purchase rate for $AT = 1/12$ year and for $AT = 0.25$ year. What is the purchase rate if the base is 33 million and $AT = 1/12$?
9. **(Computation)** A shop wants $S_d = 500$ cases, holds 380, and ships 60 per week. There is no delivery delay and $AT = 3$ weeks. Find the initial orders; $S(t)$; the inventory and orders at $t = 6$; and the time to close 90 percent of the gap.
10. **(Concept)** (a) Which of these order rules is dimensionally consistent when $S$ and $S_d$ are in cases, $s$ in cases per week and $AT$ in weeks? (i) $O = s + (S_d - S)/AT$; (ii) $O = s + (S_d - S)\,AT$; (iii) $O = s + S_d - S$. (b) With rule (i), what are the orders if $AT = 0.1$ week, $s = 100$ and the gap is 150 cases? Comment. (c) Without the $s$ term, where does the inventory settle for $S_d = 600$, $s = 100$, $AT = 2$?
11. **(Derivation)** Starting from $dS/dt = W/D - s$ and $dW/dt = O - W/D$ with $O = s + (S_d - S)/AT$, derive the damping ratio $\zeta = \tfrac12\sqrt{AT/D}$ and show that the inventory oscillates exactly when $AT < 4D$. For $AT = 1$, $D = 2$, and a step of shipments from 100 to 120 with $S_d = 400$, find $\zeta$, $\omega$, the minimum inventory and its time, and the oscillation period.
12. **(Derivation)** Add the supply-line correction $+ (W_d - W)/AT$ with $W_d = D s$. Show that the characteristic roots are $-1/AT$ and $-1/D$. For $AT = 1$, $D = 2$ and the step of Exercise 11, find $x(t) = S - 400$, its minimum and the time of the minimum.
13. **(Application)** A hospital wants 200 nurses and has 180. On average 10 nurses leave per year. Hiring follows the stock-management rule with adjustment time 0.5 year. (a) Find the hiring rate. (b) What is the rate if the adjustment time is 2 years? (c) What if the hospital has 210 nurses and $AT = 0.5$? Explain what the zero floor means here.
14. **(Computation)** (a) Following Assignment 4's test, a price ramp falls linearly from \$2500 per unit in 1980 to \$0 in 1990. Find the price in 1984 and the slope. (b) Assume a first-order retirement delay with $\tau = 8$ years. A pulse of 2000 units is added to the base at $t = 0$ with no further purchases. Find the base at $t = 8$, and the retirement rate at $t = 0$.
15. **(Application)** A product with average life 5 years has steady purchases of 100 million per year. Purchases rise by 20 million per year permanently. Find the base before, the final base, and the base 5 and 10 years after the step for an order-3 delay, and compare with a first-order delay of the same life. Which model says that the replacement market responds more slowly at first?

### Solutions

> **Solution 9.1**
>
> (a) Material delay; the stock is the cases (containers) in transit. (b) Information delay; the stock is the reported (perceived) value of sales, which trails the actual sales. (c) Material delay; the stock is the nurses in training. (d) Information (perception) delay; the stock is the customers' perceived quality.
>
> Only (a) and (c) conserve what enters: every container and every nurse that enters comes out later, so the stock equals flow times delay as in Section 9.2. In (b) and (d) what comes out is an estimate, and no unit is counted inside.

> **Solution 9.2**
>
> (a) $S_0 = 50 \times 3 = 150$ orders.
>
> (b) New steady state $S_1 = 80 \times 3 = 240$. $S(t) = 240 - 90\,e^{-t/3}$. At $t = 3$: $S = 240 - 90/e = 240 - 33.11 = 206.89$. The filling rate is $S/3 = 68.96$ orders per week.
>
> (c) Filling rate $= S/3 = 80 - 30\,e^{-t/3}$. Setting it to 75 gives $e^{-t/3} = 1/6$, so $t = 3\ln 6 = 5.375$ weeks.

> **Solution 9.3**
>
> The outflow is $(P/\tau)e^{-t/\tau} = 120\,e^{-t/5}$. At $t = 0$: 120 units per year. At $t = 5$: $120/e = 44.15$. At $t = 10$: $120e^{-2} = 16.24$.
>
> Units out by $t = 10$: $600(1 - e^{-2}) = 518.80$ (so 81.2 remain inside, which is $S(10) = 600e^{-2}$). Half remain when $e^{-t/5} = 1/2$: $t = 5\ln 2 = 3.466$ years.

> **Solution 9.4**
>
> (a) $\int_0^\infty (P/\tau)e^{-t/\tau}\,dt = P\,[-e^{-t/\tau}]_0^\infty = P(0 + 1) = P$.
>
> (b) Integrate by parts with $u = t$ and $dv = (1/\tau)e^{-t/\tau}dt$, so $v = -e^{-t/\tau}$: $\int_0^\infty t\,(1/\tau)e^{-t/\tau}dt = [-t e^{-t/\tau}]_0^\infty + \int_0^\infty e^{-t/\tau}dt = 0 + \tau$. The boundary term vanishes because $te^{-t/\tau} \to 0$. The mean is $\tau$ (the factor $P$ cancels).

> **Solution 9.5**
>
> Differentiate $S_3 = P\lambda^2 t^2 e^{-\lambda t}/2$: $dS_3/dt = P\lambda^2 t\,e^{-\lambda t} - P\lambda^3 t^2 e^{-\lambda t}/2$. The right side $\lambda S_2 - \lambda S_3 = \lambda\cdot P\lambda t\,e^{-\lambda t} - \lambda\cdot P\lambda^2 t^2 e^{-\lambda t}/2$ is identical. And $S_3(0) = 0$.
>
> For $n = 2$ and $\tau = 8$: $\lambda = 2/8 = 0.25$, $f_2(t) = \lambda^2 t\,e^{-\lambda t} = 0.0625\,t\,e^{-0.25t}$. The derivative is zero at $t = 1/\lambda = 4$ years (also $\tau(n-1)/n = 4$). The peak value is $f_2(4) = 0.0625 \times 4\,e^{-1} = 0.0920$ per year. The variance is $\tau^2/n = 64/2 = 32$ years squared, as the exit time is the sum of two independent exponential times each of mean 4 and variance 16.

> **Solution 9.6**
>
> Order 1: the rate peaks at $t = 0$ with $1000/8 = 125$ units per year. Fractions retired: $1 - e^{-0.5} = 39.35$ percent by year 4, $1 - e^{-1.5} = 77.69$ percent by year 12. Standard deviation 8 years.
>
> Order 6: $\lambda = 0.75$. The peak is at $t = 8 \times 5/6 = 6.667$ years, with rate $1000 f_6(6.667) = 131.6$ units per year. Fractions retired (Poisson sums): 8.39 percent by year 4 and 88.43 percent by year 12. Standard deviation $8/\sqrt6 = 3.27$ years.
>
> The higher order retires fewer units early and more units in the middle; its peak is just 5 percent above the first-order starting rate but arrives at year 6.7 instead of year 0.

> **Solution 9.7**
>
> (a) $B = 3 \times 8 = 24$ million units.
>
> (b) With $\tau = 6$: $dB/dt = 3 - B/6$. The initial rate is $3 - 24/6 = -1$ million units per year: retirements (4 million per year) exceed purchases (3). The new steady state is $3\times 6 = 18$, and $B(t) = 18 + 6\,e^{-t/6}$. At $t = 6$: $18 + 6/e = 20.21$ million units.
>
> This treats a change of the life as acting on the whole base at once, which is an approximation for a first-order delay; it would not be valid for a cascade of stages, where units already in the later stages keep their old schedule.

> **Solution 9.8**
>
> $P = R + (B_d - B)/AT$. With $AT = 1/12$: $3 + 8\times 12 = 99$ million per year. With $AT = 0.25$: $3 + 8/0.25 = 35$ million per year. A base of 33 gives $3 + (30 - 33)\times 12 = -33$, so $P = \max(0, -33) = 0$.

> **Solution 9.9**
>
> The gap is $500 - 380 = 120$. Initial orders $60 + 120/3 = 100$ per week. Because shipments cancel, $S(t) = 500 - 120\,e^{-t/3}$.
>
> At $t = 6$: the gap is $120e^{-2} = 16.24$, so $S = 483.76$ cases and orders are $60 + 16.24/3 = 65.41$ per week. 90 percent of the gap is closed when $e^{-t/3} = 0.1$, so $t = 3\ln 10 = 6.91$ weeks.

> **Solution 9.10**
>
> (a) (i) Cases per week plus cases per week: consistent. (ii) Cases per week plus cases times weeks: not consistent. (iii) Cases per week plus cases: not consistent.
>
> (b) $O = 100 + 150/0.1 = 1600$ cases per week, sixteen times the normal rate. A very short adjustment time asks for the gap to be closed almost at once, which no supplier can fill; the equation is consistent but the *parameter* is unrealistic, and in a model such a value makes orders explode.
>
> (c) Without $s$, $O = (S_d - S)/AT$, and the inventory settles where orders equal shipments: $(600 - S)/2 = 100$, so $S = 400$, 200 cases short of the target, as in Section 9.7.

> **Solution 9.11**
>
> Let $S_d = S_{\text{eq}}$ and write deviations from equilibrium ($W_{\text{eq}} = Ds$): $x = S - S_d$, $w = W - Ds$. Then $x' = W/D - s = w/D$ and $w' = O - W/D = s - x/AT - (w/D + s) = -x/AT - w/D$. Eliminating $w = Dx'$ gives $x'' + x'/D + x/(AT\,D) = 0$. With $x = e^{rt}$ the characteristic equation is $r^2 + r/D + 1/(AT\,D) = 0$. Compare with $r^2 + 2\zeta\omega_0 r + \omega_0^2 = 0$: $\omega_0^2 = 1/(AT\,D)$ and $2\zeta\omega_0 = 1/D$, so $\zeta = 1/(2D\omega_0) = \tfrac12\sqrt{AT\,D}/D = \tfrac12\sqrt{AT/D}$. The roots are $r = \omega_0\bigl(-\zeta \pm \sqrt{\zeta^2 - 1}\bigr)$, complex (oscillation) iff $\zeta < 1$, i.e. $\sqrt{AT/D} < 2$, i.e. $AT < 4D$.
>
> For $AT = 1$, $D = 2$: $\zeta = \tfrac12\sqrt{0.5} = 0.3536$, $\omega_0 = 1/\sqrt2 = 0.7071$, $\alpha = 1/(2D) = 0.25$, $\omega = \omega_0\sqrt{1-\zeta^2} = 0.6614$. With $x(0) = 0$ and $x'(0) = (200 - 240)/2 = -20$, $x = Ce^{-\alpha t}\sin\omega t$ with $C = -20/0.6614 = -30.24$. The first minimum is at $\tan\omega t = \omega/\alpha$, so $t = \arctan(2.646)/0.6614 = 1.829$ weeks, where $x = -17.91$ and $S = 382.09$. The period is $2\pi/\omega = 9.50$ weeks.

> **Solution 9.12**
>
> With the extra term, $O - s = -x/AT - w/AT$ (because $W_d - W = -w$). Then $w' = O - W/D = -x/AT - w/AT - w/D$ and $x' = w/D$, so $x'' + (1/D + 1/AT)x' + x/(AT\,D) = 0$. The characteristic polynomial $r^2 + (1/D + 1/AT)r + 1/(AT\,D)$ equals $(r + 1/D)(r + 1/AT)$ (multiply out the product to check): the roots are $-1/D$ and $-1/AT$.
>
> For $AT = 1$, $D = 2$: $x = c_1e^{-t} + c_2e^{-t/2}$ with $x(0) = 0$ so $c_2 = -c_1$, and $x'(0) = -c_1 + c_1/2 = -c_1/2 = -20$, so $c_1 = 40$. Hence $x = 40(e^{-t} - e^{-t/2})$. Setting $x' = 0$: $-e^{-t} + \tfrac12 e^{-t/2} = 0$, so $e^{-t/2} = 1/2$ and $t = 2\ln 2 = 1.386$ weeks, with $x = 40(1/4 - 1/2) = -10$, $S = 390$. The inventory never overshoots 400.

> **Solution 9.13**
>
> (a) $10 + (200 - 180)/0.5 = 50$ hires per year. (b) $10 + 20/2 = 20$ per year. (c) $10 + (200 - 210)/0.5 = -10$, so the rate is 0: the hospital stops hiring but does not fire nurses. The $\max$ with zero says that the *hiring* flow cannot be negative; a layoff would need its own flow with its own policy.

> **Solution 9.14**
>
> (a) Slope $= (0 - 2500)/10 = -250$ dollars per unit per year; in 1984: $2500 - 250\times 4 = \$1500$.
>
> (b) With no inflow, $B(t) = 2000\,e^{-t/8}$, so $B(8) = 2000/e = 735.76$ units. The retirement rate at $t = 0$ is $2000/8 = 250$ units per year.

> **Solution 9.15**
>
> Before: $100 \times 5 = 500$ million. After: $120 \times 5 = 600$ million. Increase $\Delta B(t) = 20\int_0^t \text{(fraction still in use at age } u)\,du$.
>
> Order 3 ($\lambda = 0.6$): $\int_0^5 = 3.880$ and $\int_0^{10} = 4.864$, so $B(5) = 500 + 77.6 = 577.60$ and $B(10) = 500 + 97.27 = 597.27$.
>
> First order: $\Delta B = 20\cdot 5(1 - e^{-t/5})$ gives $B(5) = 563.21$ and $B(10) = 586.47$.
>
> The order-3 base fills faster early (577.6 against 563.2 at year 5) because new units are not retired right away. The replacement demand, i.e. the retirement rate, rises by $\Delta R(t) = 20\,G(t)$ above its old value of 100, where $G$ is the fraction of a batch retired by age $t$ (Section 9.5). At $t = 2$ years, $G = 0.1205$ for order 3 and $G = 1 - e^{-0.4} = 0.3297$ for order 1, so retirements have risen by 2.41 million per year against 6.59. The order-3 delay is the one in which the replacement market responds more slowly at first.

## 9.11 Summary

A delay is a stock. Whatever travels through it spends an average time $\tau$ inside, and in a steady state the stock equals flow times delay. The *average* delay does not fix the response: a first-order delay releases material at once and decays exponentially, whereas a chain of $n$ equal stages (the DELAY N of the recitation, with $n = 6$ for retirements) releases a hump of standard deviation $\tau/\sqrt{n}$ whose mean is $\tau$ and whose peak lies a little before $\tau$, at $\tau(n-1)/n$. The installed base is the integral of purchases less retirements, and retirements are a delayed echo of purchases.

The stock-management structure sets the flow into a stock equal to the expected losses plus the gap divided by an adjustment time, floored at zero. It is dimensionally consistent and balancing. With no delay in the pipeline it closes the gap exponentially. Add a delivery delay and a manager who ignores the supply line, and the inventory undershoots and overshoots, with a damping ratio of $\tfrac12\sqrt{AT/D}$; counting the supply line removes the oscillation.

- Stock in a delay $= F\tau$ in a steady state; first-order pulse response $(P/\tau)e^{-t/\tau}$.
- Order-$n$ pulse response $P\lambda^n t^{n-1}e^{-\lambda t}/(n-1)!$ with $\lambda = n/\tau$; mean $\tau$, variance $\tau^2/n$.
- Installed base: $dB/dt = P - R$; steady base $P\tau$.
- Orders $= \max(0, E + (S_d - S)/AT)$; check the units of every term.
- With a delivery delay $D$ and no supply-line term: $\zeta = \tfrac12\sqrt{AT/D}$, oscillation iff $AT < 4D$.
- Test inputs (STEP, ramp, pulse, sine) reveal each sector's behaviour before the loops are closed.

## Sources

- MIT OpenCourseWare, 15.871 Introduction to System Dynamics, Fall 2013: https://ocw.mit.edu/courses/15-871-introduction-to-system-dynamics-fall-2013/
- Recitation 4, Modeling Product Adoption and Diffusion (slides): agenda, Part A interactive (Beer Game and simple stock-management structure), response of a delay (DELAY N), Part B pulse response of a delay.
- Assignment 4, Modeling Product Adoption and Diffusion (VCR Market): the installed base sector, material delay and STEP test input, Vensim override, the endogenous purchase rate and adjustment time (parts B2 and C1).
- Assignment 3, Mapping the Stock and Flow Structure of Systems: the manufacturing firm with order backlog (worked example), dynamics of accumulation (part C), goal-seeking processes (part D).
- Assignment 2, Problem Definition and Model Conceptualization: the requirement to show delays in physical processes, information reporting and perceptions.
- Exercises 9.2, 9.8, 9.13 and 9.14 are adapted in spirit from the situations of Recitation 4 and Assignment 4 (inventory and purchase-rate formulations, ramp override); all numbers are original. The derivations of higher-order delay responses (Section 9.4) and the supply-line model (Section 9.9) are the author's own, beyond the extracted course text; the course points to Chapter 11 and Section 17.2.1 of Sterman, *Business Dynamics* (2000), which was not used as a source here. The relation of the last DELAY N argument to the order of the delay follows the standard Vensim convention (supplementary, not in the extracted course text).
