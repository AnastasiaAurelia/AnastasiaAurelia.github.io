## 6.1 What is accumulating here?

Open any news story about a system in trouble and you will find two kinds of numbers mixed together. "The national debt is 17 trillion dollars" is a number about how much of something there *is*. "The deficit is 600 billion dollars a year" is a number about how fast that amount is *changing*. People confuse the two constantly, and the confusion is not harmless: a government can cut its deficit in half while its debt keeps growing, and a firm can raise its shipments while its inventory shrinks. If you do not know which kind of quantity you are looking at, you cannot predict what will happen next.

Assignment 3 of MIT 15.871 (Introduction to System Dynamics, Fall 2013) is built on exactly this point. Its opening paragraph says that stocks and flows are the building blocks from which every dynamic system is constructed, and that being able to identify, map and understand the networks of stocks and flows in a system is essential to any modeling effort. In Chapter 2 you drew your first stock and flow diagram for an epidemic, with people moving from a susceptible box to an infected box. That diagram was given to you. This chapter teaches you to *produce* such diagrams from a verbal description, which is the step that comes before any equation or simulation.

The skills of the chapter, in the order the assignment trains them, are these.

- Telling a stock from a flow, including for "soft" variables such as morale, where nothing physical can be counted (Section 6.2).
- Assigning units, and using units as a detector of mistakes (Section 6.3).
- Drawing networks of stocks and flows for people, material, goods, money and energy, and proving what such a network conserves (Section 6.4).
- Linking separate networks by *information* rather than by material flow (Section 6.5).
- Deciding where the network stops: "challenging the clouds" (Section 6.6).
- Applying all of this to three descriptions from the course: a pump maintenance plant, a product development pipeline and a call center (Sections 6.7 to 6.9).

> **Key idea: dynamics come from accumulation**
>
> A system cannot change faster than its stocks can fill or drain. A map of stocks and flows therefore shows where the system has memory, where it can run out of something, and where delays hide. Feedback loops, which Chapter 5 drew as causal loop diagrams, always pass through at least one stock.

## 6.2 Stocks and flows

### The real problem: two kinds of quantity

Suppose a shop owner tells you "we sold 300 phones this week" and "we hold 1,200 phones". The first number needs a time interval to make sense: 300 per week is different from 300 per year. The second number needs no interval: it is a count of things sitting in the stockroom right now. That difference is the whole distinction of this section.

### Intuition: the bathtub, and where it breaks

The standard picture is a bathtub. The water in the tub is a **stock**. The tap adds water and the drain removes it, and these are **flows**. The amount of water in the tub at a given moment can be read off a gauge; it does not depend on how long you watch. The rate at which the tap delivers water can only be measured *over* time, in litres per minute.

The analogy tells you three true things: a stock changes only through its inflows and outflows; a stock persists when all flows are zero; and flows can be changed instantly while stocks cannot (you can slam the tap shut, but the water already in the tub does not vanish). It breaks in two places. A bathtub conserves water, but many stocks in a business model, such as morale or trust, are not conserved quantities you could pour from one container to another. And a bathtub has a physical edge, whereas the boundary of a model is a choice you make (Section 6.6).

### Definitions

A **stock** is a quantity that accumulates over time; its value at an instant is its initial value plus the accumulated difference between everything that has flowed in and everything that has flowed out since the start. A **flow** (also called a *rate*) is the quantity per unit of time that is added to a stock or removed from it. A stock is measured in some unit, say $U$. A flow into or out of that stock is measured in $U$ per unit of time.

Two tests make the definition operational.

1. **The snapshot test.** Imagine freezing time. A stock still has a value in the frozen world: you can count the phones in the stockroom. A flow does not: a rate of sales has no value if nothing is allowed to happen.
2. **The units test.** If the units are "some accumulating quantity per unit of time" (phones per day, dollars per year), it is a flow. A stock's units are a plain count, amount or level. A bare "per time" with no accumulating quantity in it, such as 0.012 per week or 5 percent per year, is a *fractional rate*: it is neither a stock nor a flow but a parameter that, multiplied by a stock, produces a flow (Section 6.3).

Neither test is a substitute for thinking, and Section 6.9 lists the cases where they need care, but together they settle most questions quickly.

Figure 6.1 applies the snapshot test to the example the assignment itself uses. Look first at the upper panel, where the order rate is a weekly series with a step in week 4. Then look at the lower panel, where the inventory it feeds is a continuous accumulation. Notice that at the frozen instant marked on the figure, the inventory has a value, but there is no such thing as the order rate at that instant, only a rate *over* the weeks around it.

<!-- visual:f6-1 -->

### Hard and soft variables

In a physical system it is usually obvious which variables are stocks and which are flows. In human and social systems, which are full of intangible "soft" variables, identification is harder; the assignment says exactly this. The remedy is to ask the same two questions, even when the unit of measure is an invented one. Employee morale does not exist in a tank, but it passes the snapshot test (a survey on a given day returns a value) and it changes by gradual improvement and erosion rather than jumping. A soft stock needs a unit you can defend, for example "points on a 0 to 100 survey index", and its flows are then "points per month".

The assignment (A1) supplies a list of fifteen variables to classify. The sheet gives no answer key in the retained materials, so the classification below is the author's own, with the reasoning in the last column. Check it against your own before reading it.

| Variable | Type | Units | Reasoning |
|---|---|---|---|
| Daily sales of the iPhone 5S | Flow | phones/day | Counted over a day; there is no sale at a frozen instant. |
| US national debt | Stock | dollars | Accumulates past deficits; has a value at any instant. |
| China's trade surplus | Flow | dollars/year | An annual net export; the *cumulative* surplus would be the stock. |
| Employee experience | Stock | person-years | Accumulates as employees work and drains when they leave. |
| Accounts payable | Stock | dollars | The amount currently owed; grows with invoices, falls with payments. |
| College athletes declaring for the pros | Flow | athletes/year | Counted per season. |
| Book value of inventory | Stock | dollars | The accounting value of goods currently on hand. |
| Promotion of senior associates to partner | Flow | people/year | Number promoted per year. |
| Fans of Lance Armstrong | Stock | people | Fans gained and lost over time. |
| Euro/dollar exchange rate | Neither | dollars per euro | A price: a ratio of two currency units, not a quantity accumulating. |
| Employee morale | Stock (soft) | index points | Builds and erodes; needs a chosen scale. |
| Greenhouse gas emissions of the US | Flow | tonnes of CO2 equivalent/year | Emissions per year; the atmospheric concentration is the stock. |
| Interest rate on the 30-year Treasury bond | Neither | percent/year | A price of money, a fractional rate with no accumulating quantity in its units; not a flow of anything. |
| Runners passing the finish line | Flow | runners/minute | Counted over time; finishers so far would be a stock. |
| Firm's cost of goods sold | Flow | dollars/month | Cost per period; cumulative cost would be a stock. |

Notice the pairs. Many quantities come as a stock and the flow that fills it: debt and deficit, atmospheric greenhouse gas and emissions, finishers so far and runners passing. Notice too the two entries marked "Neither". The word "rate" in their names is a trap, which Section 6.9 returns to.

> **Worked example 6.1: classifying and unit-checking the beer example**
>
> The assignment's own examples are the stock "Inventory of beer", in cases, and the flow "Beer order rate", in cases per week. Let us check the pair against each other.
>
> Suppose the stockroom holds 480 cases, deliveries arrive at 100 cases per week and customers draw 120 cases per week. The *net flow* is $100 - 120 = -20$ cases per week, a rate with the units of a flow. After 3 weeks, if both rates stay constant, the stock is
>
> $480\ \text{cases} + 3\ \text{weeks} \times (-20\ \text{cases/week}) = 420\ \text{cases}$.
>
> Check the units: weeks times cases per week gives cases, which can be added to the cases already in stock. The quotient inventory divided by draw rate is $480\ \text{cases} \,/\, (120\ \text{cases/week}) = 4$ weeks, a *time*: the stock would last four weeks at the present draw if nothing arrived. That it comes out as a time is another confirmation that the units fit together.

## 6.3 Units: the grammar of a stock and flow map

### The real problem

A model that mixes up widgets and orders, or dollars and dollars per year, runs without complaint and gives nonsense. Assignment 3 therefore asks you to consider the units of every variable and to make them consistent within each stock and flow chain. Units are not decoration: they are a free, built-in proof-reader.

### The rule

Let a stock $S$ have units $[S]$. Its inflows are $f_1, \ldots, f_m$ and its outflows are $g_1, \ldots, g_n$. Then

$$
\frac{dS}{dt} = \sum_{i=1}^{m} f_i - \sum_{j=1}^{n} g_j .
$$

The left side is a change in $S$ per unit time, so its units are $[S]$ per unit time. A sum can only add or subtract quantities that have the same units, so every $f_i$ and every $g_j$ must have the units $[S]$ per unit time. In a computer simulation, with time step $\Delta t$, the same statement reads

$$
S(t + \Delta t) = S(t) + \Delta t \Big( \sum_i f_i - \sum_j g_j \Big),
$$

and the units check is: $\Delta t$ in weeks, times a flow in cases per week, gives cases, which can be added to the cases in $S(t)$.

> **Key idea: the unit rule for a pipe**
>
> Every flow attached to a stock has the units of that stock divided by time. A flow that passes through a chain of stocks keeps the same unit, because what leaves one stock is exactly what enters the next.

### Where units change: conversion links

Units change only through an explicit conversion, and that conversion must appear on the map as a variable. The assignment's manufacturing example has one: the number of widgets per order. A shipment rate in widgets per week, divided by the conversion factor widgets per order, gives

$$
\frac{\text{widgets/week}}{\text{widgets/order}} = \frac{\text{widgets}}{\text{week}} \cdot \frac{\text{orders}}{\text{widgets}} = \text{orders/week}.
$$

The widgets cancel, leaving orders per week. The source states this very point: the order fulfillment rate is "the number of widgets shipped per period divided by the number of widgets per order", and it observes that considering units helps identify the linkages between the two chains. Section 6.5 uses the idea in a full example.

Another common conversion is a fraction. If 1,500 pumps are running and on average a fraction 0.012 of the running pumps fails each week (a fractional rate), then the expected number of breakdowns is

$$
1500\ \text{pumps} \times 0.012\ \tfrac{1}{\text{week}} = 18\ \text{pumps/week}.
$$

The fractional rate has units of $1/\text{week}$, a "per time" with no thing in it, which is exactly what turns a stock into a flow. Sections 6.7 and 6.8 use such fractions.

### A units checklist

1. Write the unit beside every stock: a count, amount or level.
2. Give every flow the unit of the stock it touches divided by time. If the two ends of a pipe are stocks with different units, something is missing between them.
3. For each variable that is neither stock nor flow, write the units it needs to produce the right unit downstream. An exchange rate, a fraction, a number of widgets per order are typical.
4. Read each equation aloud with units, as in the displays above, and check that both sides agree.

Chapter 2 introduced the Units Check tool in Vensim PLE, which does step 4 mechanically. It can only check the units *you typed in*, so steps 1 to 3 are your job.

## 6.4 Networks of stocks and flows

### The real problem: from one box to a system

Real systems have several stocks, and what leaves one becomes another. A pump leaves the pool of running pumps, enters the pool of broken pumps, then the pool under repair, then returns. To draw this you need a small vocabulary.

### Vocabulary of the map

- A **stock** is drawn as a rectangle.
- A **flow** is drawn as a pipe with a valve (a "bow tie"). The valve is labelled with the flow's name, and the arrow shows the direction in which material moves.
- A **cloud** is the symbol at the end of a pipe that has no stock there. A cloud at the *source* end means "we do not track where this comes from"; at the *sink* end it means "we do not track where this goes".
- A thin **information link** (an arrow without a valve) shows that one variable *influences* another. It carries no material.

The assignment asks you to represent networks of "people, material, goods, money, energy, etc." These behave the same way on the map. A pipe always carries one kind of thing and conserves it: a person who leaves "Applicants" is a person who arrives in "Students"; a dollar that leaves "Cash" is a dollar that arrives in "Accounts payable settled" or in a cloud.

### The stock and flow structure as a matrix

There is a compact way to say what a diagram means, and it will let us prove something. Number the stocks $1, \ldots, n$ and the flows $1, \ldots, m$. Let $S_i$ be the value of stock $i$ and $f_j$ the value of flow $j$, both measured in the same underlying unit (say pumps, or widgets). Build the $n$ by $m$ **structure matrix** $M$ with entries

$$
M_{ij} = \begin{cases} +1 & \text{if flow } j \text{ enters stock } i, \\ -1 & \text{if flow } j \text{ leaves stock } i, \\ 0 & \text{otherwise.} \end{cases}
$$

Each flow is a pipe with exactly one source and one sink, each of which is a stock or a cloud. Clouds get no row, since nothing accumulates in them. Assume no flow starts and ends in the same stock. Applying the stock equation of Section 6.3 to every stock at once gives

$$
\frac{d\mathbf{S}}{dt} = M\,\mathbf{f}, \qquad \mathbf{S} = (S_1, \ldots, S_n), \quad \mathbf{f} = (f_1, \ldots, f_m).
$$

Row $i$ of this equation reads "inflows to stock $i$ minus outflows from stock $i$", which is the stock equation again; the matrix just bundles all of them.

> **Theorem 6.1 (balance of a stock and flow network)**
>
> Let $T = S_1 + \cdots + S_n$ be the total of all stocks, all measured in the same unit. Then
>
> $\dfrac{dT}{dt} = \sum_{j:\ \text{source is a cloud}} f_j \;-\; \sum_{j:\ \text{sink is a cloud}} f_j$.
>
> In particular, if the network has no clouds, $T$ is constant.

**Proof.** Adding the $n$ rows of $d\mathbf{S}/dt = M\mathbf{f}$ gives $dT/dt = \sum_i \sum_j M_{ij} f_j = \sum_j c_j f_j$, where $c_j = \sum_i M_{ij}$ is the sum of column $j$. Column $j$ has an entry for the source of flow $j$, equal to $-1$ if the source is a stock, and an entry for its sink, equal to $+1$ if the sink is a stock; no other entries. There are therefore four cases. If both ends are stocks, $c_j = -1 + 1 = 0$. If the source is a cloud and the sink a stock, $c_j = +1$. If the source is a stock and the sink a cloud, $c_j = -1$. A flow from cloud to cloud has no entries and contributes nothing, so it does not matter. Hence $dT/dt$ is the sum of flows leaving clouds minus the sum of flows entering clouds. If there are no clouds, every column sums to zero and $dT/dt = 0$. ∎

The theorem is the algebra behind a rule of thumb: *pipes between stocks conserve; only clouds create or destroy.* Its practical use is a check on a finished diagram. If your map of a physical system has stocks that are all measured in the same unit and the total ought to be constant, but your map has a cloud, you have either found an honest source or sink, or an error.

> **Worked example 6.2: the structure matrix of the widget chain**
>
> The assignment's manufacturing example has a materials chain with two stocks, Raw Materials and Inventory, and three flows: Material Arrival Rate (from a cloud into Raw Materials), Production Rate (Raw Materials into Inventory) and Shipment Rate (Inventory out to a cloud). Order the stocks as (Raw Materials, Inventory) and the flows as (Arrival, Production, Shipment). Then
>
> $M = \begin{bmatrix} 1 & -1 & 0 \\ 0 & 1 & -1 \end{bmatrix}$.
>
> Column sums are $1, 0, -1$: the arrival flow comes from a cloud, production is internal, shipment goes to a cloud. Take $\mathbf{f} = (330, 320, 300)$ widgets per week. Then
>
> $M\mathbf{f} = \begin{bmatrix} 330 - 320 \\ 320 - 300 \end{bmatrix} = \begin{bmatrix} 10 \\ 20 \end{bmatrix}\ \text{widgets/week}$.
>
> Raw Materials grows by 10 per week and Inventory by 20 per week, total 30. The theorem says the total should change by arrivals minus shipments, $330 - 300 = 30$. ✓. (This takes one unit of raw material to make one widget; the source measures both stocks in widgets.)

## 6.5 Two networks linked by information: orders and widgets

### The real problem: what flows are not pipes?

An order is not a thing that travels through the factory. Yet the number of orders waiting is a stock: it rises when customers ask and falls when we deliver. The assignment's example shows how to handle it. A manufacturing firm keeps an inventory of finished goods from which it ships to customers, and customer orders are filled after a delay for processing, credit checks and so on. The variables to map are Inventory, Raw Materials, Production, Order Backlog and Order Rate.

### The map

The source solution has two chains, as Figure 6.2 shows. Look first at the upper row, the physical chain of widgets, and then at the lower row, the chain of orders. Then notice the single thin arrow between them.

<!-- visual:f6-2 -->

The physical chain is Material Arrival Rate, Raw Materials, Production Rate, Inventory and Shipment Rate. The order chain is Order Rate, Order Backlog and Order Fulfillment Rate. Both chains begin and end in clouds. The two chains are linked by an information link: whenever a batch is physically shipped, the matching orders are removed from the backlog. The Shipment Rate, divided by the variable Widgets per Order, determines the Order Fulfillment Rate. The source calls this link "an information link, not a material flow", and adds, in parentheses, the assumption that there are no accounting glitches or inventory shrinkage.

The units, as the source lists them, are:

| Item | Units |
|---|---|
| Flows in the materials chain | widgets/time period |
| Raw Materials and Inventory | widgets |
| Order Rate | orders/time period |
| Order Backlog | orders |
| Order Fulfillment Rate | orders/time period (shipments divided by widgets per order) |

The units show *where the link must be*. A flow in orders per week cannot be removed from a stock of widgets, and a flow in widgets per week cannot be removed from a stock of orders. The only place the two chains can touch is through a conversion variable such as Widgets per Order.

### What the map leaves out, on purpose

Two honest limitations are stated in the source and are worth repeating. First, only the information links that *connect the two networks* are drawn. Other links must exist: the shipment rate must depend on the finished goods inventory, since no inventory means no shipments. That link closes a feedback loop, but the purpose of the exercise is to map stocks and flows, so it is left out for now. Second, the solution leaves out structure that a modeler might add: inventory shrinkage, order cancellations, and the installed base of the product (the stock that shipments fill up). The model could also be split further, for example into "orders awaiting credit approval" and "orders approved". The source concludes that the choice of detail is always governed by the purpose of the model. We return to this in Section 6.6.

> **Worked example 6.3: a week of the widget-and-order system, with numbers**
>
> Take the author's illustrative values, not from the source: Widgets per Order $= 20$; Shipment Rate $= 300$ widgets per week; Order Rate $= 18$ orders per week; Production Rate $= 320$ and Material Arrival Rate $= 330$ widgets per week; initial stocks Raw Materials $= 500$, Inventory $= 1000$ widgets and Order Backlog $= 60$ orders.
>
> *Step 1, the conversion.* Order Fulfillment Rate $= 300 / 20 = 15$ orders per week.
>
> *Step 2, net flows.* Backlog: $18 - 15 = +3$ orders per week. Inventory: $320 - 300 = +20$ widgets per week. Raw Materials: $330 - 320 = +10$ widgets per week.
>
> *Step 3, four weeks ahead* (rates constant, which is an assumption): Backlog $= 60 + 4 \times 3 = 72$ orders; Inventory $= 1000 + 4 \times 20 = 1080$ widgets; Raw Materials $= 500 + 4 \times 10 = 540$ widgets.
>
> *Step 4, the mistake the units catch.* Suppose a student draws the Shipment Rate as an outflow from the Order Backlog without the conversion. After the first week the backlog would be $60 + (18 - 300) = -222$ orders. A stock of orders cannot be negative, and the units did not match: widgets per week had been subtracted from orders. With the conversion in place the backlog stays at $60 + (18 - 15) = 63$ orders.
>
> *Step 5, a sanity check.* At the current rate, the backlog would take $60 / 15 = 4$ weeks to ship, a *time*, as it should be. This ratio is the usual way to see a delay in a stock-and-flow map, and Chapter 7 develops it.

### A third chain: money

The same map extends to a money chain by one more conversion. Let the cost of making one widget be 12 dollars. Then Book Value of Inventory, in dollars, is $12\ \text{dollars/widget} \times \text{widgets in Inventory}$, and Cost of Goods Sold, in dollars per week, is $12 \times \text{Shipment Rate}$. With the values above, book value starts at $12 \times 1000 = 12{,}000$ dollars; cost of goods sold is $12 \times 300 = 3{,}600$ dollars per week; book value grows by $12 \times 20 = 240$ dollars per week. Here book value is a *stock* of dollars derived from the widget stock by an information link, and cost of goods sold a *flow* of dollars per week derived from the shipment flow. This assumes a constant unit cost; real accounting methods that value inventory by purchase date (first-in-first-out, say) would need more structure.

<!-- visual:i6-1 -->

The interactive above lets you change Widgets per Order and the shipment rate and watch the backlog trajectory. Compare the correct version, where the link divides by Widgets per Order, with the broken version that removes widgets from orders. Notice that when Widgets per Order is 1 the two versions coincide: the units mismatch is hidden when the conversion factor happens to equal one, which is one reason to write the unit on the map anyway.

### Information links versus material flows: a test

Whenever you are unsure whether a connection is a pipe or an information link, ask three questions.

1. Does the same *thing* leave one stock and arrive in another? If so, it is a pipe.
2. Does the connection itself remove anything from the stock at its tail? A pipe does. An information link only lets the receiving variable *read* a value; the quantity at the tail stays where it is.
3. Are the units equal at both ends? Pipes preserve units; links through a conversion change them.

The Shipment-to-Fulfillment link fails question 1 (a widget does not become an order) and has different units on both ends; it is an information link.

## 6.6 Challenging the clouds

### The real problem: where does the map stop?

Every pipe must end somewhere. Drawing a cloud at the end says "beyond here, we do not care". That is a modeling decision, and it can be wrong. The assignment asks: what are the sources and sinks of the network, and are you tracking them far enough upstream and downstream? It names the practice **challenging the clouds**, because you question whether each cloud really is an unlimited source or sink.

### Definition and test

A cloud is **acceptable** for a given model purpose and time horizon if two conditions hold.

1. *Unlimited:* what lies beyond the cloud cannot run out, or fill up, within the horizon, so it never restricts the flow.
2. *No return influence:* what happens beyond the cloud does not come back to influence the system's stocks or flows within the horizon.

If either fails, extend the network and replace the cloud by a stock, possibly with a new cloud further out. The two conditions are the author's formalization of the question in the source; the source itself gives the practice and the questions, not a formal test.

For each cloud on a draft map, ask four questions.

1. Source cloud: what supplies this flow, and could that supply be depleted or be affected by my system?
2. Sink cloud: where does this go, and could it return as an inflow somewhere else on the map?
3. Is the destination ever *counted* in the model's purpose? (If the purpose is about delivered products, the stock of retired products is irrelevant.)
4. What is the time horizon? A cloud that is fine for next month may be wrong for ten years.

### Worked application: the product development pipeline

The assignment's problem B1 asks for the stock and flow map of new product development in a typical high-tech firm. The stages are concept generation, detailed design, prototyping, testing and launch. At each stage projects are evaluated, and some continue while the rest are cancelled. It adds a hint: *challenge the clouds*, and in particular ask what happens after new products are launched and how long they stay on the market.

A first map has four stocks of projects, one per stage before launch: Concepts, Detailed Designs, Prototypes, Tests. Between them are pipes: Concept Start Rate (from a cloud into Concepts), Design Start Rate, Prototype Start Rate, Test Start Rate and Launch Rate. Each stage also has a Cancellation flow into a cloud. If you stopped there, the Launch Rate would be a sink cloud, and the map would silently claim that a launched product disappears the moment it is launched. The hint in the source is exactly the challenge to that cloud. Extending downstream adds a stock, Products on Market, which fills with the Launch Rate and drains with a Product Retirement flow into a final cloud. The question "how long do new products remain on the market?" is the question of how fast that new flow drains the new stock.

Look at Figure 6.3. Notice first the five stocks in a row and the four cancellation pipes that fall into clouds. Then notice the original source cloud at the left, which could be challenged too: concepts come from engineers and customers, so the supply of concepts is not unlimited and is influenced by the products that succeed on the market. We leave that cloud in place for now and say why: the assignment does not ask for it, and extending further would add stocks the question does not need. Both choices are visible on the map.

<!-- visual:f6-3 -->

> **Worked example 6.4: flows in a steady-state pipeline**
>
> Author's illustrative numbers, not from the source. Concepts begin at 100 per year. At the four review gates the fractions of projects that *continue* are 0.6, 0.7, 0.8 and 0.9. Assume the pipeline is in steady state, so that every stock is constant and each stage's inflow equals its total outflow.
>
> Design Start Rate $= 100 \times 0.6 = 60$ per year, so Concept Cancellations $= 100 - 60 = 40$. Prototype Start Rate $= 60 \times 0.7 = 42$, so Design Cancellations $= 18$. Test Start Rate $= 42 \times 0.8 = 33.6$, so Prototype Cancellations $= 8.4$. Launch Rate $= 33.6 \times 0.9 = 30.24$, so Test Cancellations $= 3.36$.
>
> Check by the balance theorem: flows from clouds in $= 100$; flows into clouds are the cancellations $40 + 18 + 8.4 + 3.36 = 69.76$ plus retirements. In steady state retirements equal launches, 30.24. So the total out is $69.76 + 30.24 = 100$ ✓.
>
> If a launched product stays on the market 5 years on average, then in steady state the Products on Market stock equals the launch rate times the average stay, $30.24 \times 5 = 151.2$ products. This "stock equals flow times residence time" relation holds only in steady state, and Chapter 7 develops it; here it shows why the question in the source matters: if the stay were 2 years instead of 5, the market stock would be 60.48, not 151.2, for the same development effort.

## 6.7 A closed network: pump maintenance

### The real problem

A chemical plant has thousands of pumps. Recitation 3 describes the state of each pump: running; in working condition and available to run if needed; broken down and awaiting repair; under repair; or taken down for preventive maintenance. The stated goal of maintenance is to maximize equipment availability while keeping maintenance costs low. To manage that goal you have to know how many pumps are in each state and how pumps move between states.

### The map

The solution in the course materials uses five stocks and nine flows. The stocks are Working and Available (reserve) Pumps, Running Pumps, Pumps in Preventive Maintenance (PM), Broken and Awaiting Repair, and Under Repair. The flow labels in the solution are Putting in Service, Putting in Reserve, Reserve Sent to PM, Take Down for PM, Return to Service from PM, Break Down Rate, Repair Starts, Return to Service from Repair and Return to Reserve from Repair. The text of the solution retains the labels but not the exact routing of the arrows, so the routing used below is the author's reading, chosen to be consistent with every label.

| Flow | From | To |
|---|---|---|
| Putting in Service | Reserve | Running |
| Putting in Reserve | Running | Reserve |
| Reserve Sent to PM | Reserve | In PM |
| Take Down for PM | Running | In PM |
| Return to Service from PM | In PM | Running |
| Break Down Rate | Running | Broken |
| Repair Starts | Broken | Under Repair |
| Return to Service from Repair | Under Repair | Running |
| Return to Reserve from Repair | Under Repair | Reserve |

Figure 6.4 shows the map. Look at the box in the middle, Running Pumps, which touches six of the nine pipes. Notice that *no clouds appear*: every pipe starts at a stock and ends at a stock.

<!-- visual:f6-4 -->

### What the structure matrix says

Order the stocks (Reserve, Running, In PM, Broken, Under Repair) and the flows as in the table. The structure matrix, from the rule of Section 6.4, is

$$
M = \begin{bmatrix}
-1 & +1 & -1 & 0 & 0 & 0 & 0 & 0 & +1 \\
+1 & -1 & 0 & -1 & +1 & -1 & 0 & +1 & 0 \\
0 & 0 & +1 & +1 & -1 & 0 & 0 & 0 & 0 \\
0 & 0 & 0 & 0 & 0 & +1 & -1 & 0 & 0 \\
0 & 0 & 0 & 0 & 0 & 0 & +1 & -1 & -1
\end{bmatrix}.
$$

Every column contains exactly one $+1$ and one $-1$, so every column sums to zero, and by Theorem 6.1 the total number of pumps is constant: $\sum_i S_i$ never changes, whatever the nine flows do. That is a very strong statement for a diagram that merely lists which pumps can move where, and it is the reason the map is useful as an audit: a pump that is "lost" in a simulation of this map is a bug.

> **Worked example 6.5: pumps in one week**
>
> Author's illustrative numbers. Stocks: Reserve 300, Running 1500, In PM 80, Broken 40, Under Repair 80, total 2000 pumps. Flows in pumps per week, in table order: 36, 22, 8, 28, 30, 18, 16, 10, 6. The Break Down Rate is $1500 \times 0.012 = 18$, as in Section 6.3.
>
> The net change of each stock is inflows minus outflows:
>
> - Reserve: $22 + 6 - 36 - 8 = -16$.
> - Running: $36 + 30 + 10 - 22 - 28 - 18 = +8$.
> - In PM: $8 + 28 - 30 = +6$.
> - Broken: $18 - 16 = +2$.
> - Under Repair: $16 - 10 - 6 = 0$.
>
> The five net changes add to $-16 + 8 + 6 + 2 + 0 = 0$, as Theorem 6.1 requires. After one week (Euler step of one week, Chapter 2): Reserve 284, Running 1508, In PM 86, Broken 42, Under Repair 80, total still 2000.
>
> Availability, which the author defines here as the share of pumps that are either running or ready to run, is $(1500 + 300)/2000 = 0.90$ now and $(1508 + 284)/2000 = 0.896$ a week later: the plant is slowly losing availability under these flows, because pumps are piling up in PM and waiting for repair.

### Challenging the clouds, again

The closed map is correct for a few months. Over years pumps are scrapped and new ones are bought. Adding a Pump Purchase Rate (from a cloud into Reserve) and a Scrap Rate (from Broken to a cloud) breaks closure: by Theorem 6.1 the total then changes at $\text{purchase} - \text{scrap}$. With purchases of 3 and scrap of 1 pumps per week, the fleet grows by 2 per week. Whether this matters depends on the time horizon, which is the whole point of the practice.

<!-- visual:i6-2 -->

Use the interactive above to set the nine flows yourself. Watch the five net changes and the total. Notice that the total stays exactly zero for *any* choice of flows until you switch on the purchase and scrap flows.

## 6.8 Routing structure: the call center

### The real problem

Problem B2 of the assignment describes a computer manufacturer's call center. Incoming calls are answered by a voice recognition system that routes them to an automated system or, if the customer asks, to a live customer service representative (CSR). Calls default to the automated system but the caller can at any time press "0" or say "representative", or hang up. Callers who choose a CSR may wait on hold until an agent is free. If the call is answered before the caller loses patience and hangs up, the CSR may resolve it, or may forward it to a supervisor or specialist department, which may or may not resolve it. The task: map the stock and flow structure of *calls*. The problem also says to treat all channels and call types as one flow of incoming calls.

### A map

All the stocks here count calls, so every flow is in calls per unit time. One workable map has four stocks: Calls in Automated System, Calls on Hold, Calls with CSR, and Calls with Specialists. The flows are Incoming Call Rate (cloud into Automated), Self-Service Resolution Rate and Automated Hang-up Rate (out of Automated to clouds), Agent Request Rate (Automated to Hold), Hold Abandonment Rate (Hold to a cloud), Answer Rate (Hold to CSR), CSR Resolution Rate (CSR to a cloud), Escalation Rate (CSR to Specialists), Specialist Resolution Rate and Specialist Unresolved Rate (Specialists to clouds). That is four stocks and ten flows.

Two choices deserve comment. The source describes the incoming calls as divided into those electing the automated system and those electing an agent. The map above treats every call as entering the automated stock first (because calls "default to the automated system") and then lets the Agent Request Rate move callers on. A second, equally valid map would split the incoming flow at the door into two inflows; the first is simpler and still captures press-0-at-any-time. Second, the sinks are five different clouds (self-served, hung up, abandoned, resolved by CSR, specialist outcomes) that could be drawn as one; they are split here because the outcomes are different and will matter for measuring service quality.

Figure 6.5 draws the map. Look at the flow of calls from left to right and see that three of the four stocks have two or three ways out, one of which leads onward and the others into clouds.

<!-- visual:f6-5 -->

> **Worked example 6.6: calls per hour through the system**
>
> Author's illustrative numbers. 1000 calls arrive each hour. Of calls leaving the Automated stage, 55% are resolved there, 15% hang up and 30% ask for an agent. Of calls leaving Hold, 10% abandon and 90% are answered. The CSR resolves 60% of the calls answered and escalates 40%. Specialists resolve 75% of escalated calls and fail on 25%. Assume steady state.
>
> - Self-service resolved: $0.55 \times 1000 = 550$. Hung up: $150$. Agent requests: $300$.
> - Hold: abandon $0.10 \times 300 = 30$; answered $270$.
> - CSR: resolved $0.60 \times 270 = 162$; escalated $108$.
> - Specialists: resolved $0.75 \times 108 = 81$; unresolved $27$.
>
> Check: total leaving into clouds $= 550 + 150 + 30 + 162 + 81 + 27 = 1000$ calls per hour, equal to the Incoming Call Rate, so no call was lost ✓.
>
> The share of callers who leave unsatisfied, meaning hung up, abandoned or unresolved, is $(150 + 30 + 27)/1000 = 20.7\%$, that is 207 calls per hour. If the average time on hold is 3 minutes $= 0.05$ hours, then in steady state the Calls on Hold stock equals the hold outflow times the hold time, $300 \times 0.05 = 15$ calls waiting.

Beyond the course: the clouds on this map deserve a challenge. The 207 unsatisfied callers per hour do not vanish; they are likely to call again, which would return them to the Incoming Call Rate and create a loop. The source does not say that, and the correct treatment depends on data the problem does not give; the point is that "hung up" and "unresolved" are weak candidates for an unlimited sink, because those customers are still customers.

## 6.9 Mistakes, limits and judgement

**Words with "rate" in them.** The interest rate on a bond and the euro/dollar exchange rate are not flows of anything: they are prices, and the "rate" is a ratio of two quantities. The course makes a related point in a later part of Assignment 3. The defect rate of a semiconductor process, in parts per million, "is not a rate of flow, but a stock characterizing the state of the system", a ratio of defective dies to dies produced. (The source's word "stock" here means a state variable, a level that characterizes the system; its units, parts per million, are a fraction, not a quantity per time.) The lesson is not that every ratio is a stock; it is that you must ask whether the quantity has an inflow and an outflow that change it. If you model how an exchange rate adjusts, it becomes a stock; if you treat it as given, it is an auxiliary variable.

**Aggregation changes the answer.** Sales per day is a flow. Cumulative sales since launch is a stock. The same data can be one or the other, depending on whether you integrate it. Always say which you mean and state the units.

**Stocks that "should" have an outflow.** If your map shows a stock with inflows but no outflow, either the stock grows without bound by assumption or you have forgotten a drain. A stock of customers that only grows is almost never correct.

**Information mapped as material.** Section 6.5's test applies: if something is removed from a stock only as a bookkeeping consequence of another event, use an information link.

**Detail without purpose.** The source states that the choice of detail is always governed by the purpose of the model. A map with sixty stocks answers no question that a map with six does not answer more clearly. Keep it simple, as the assignment says, and add structure only when the purpose requires it.

**Conservation is a check, not a law of nature.** Theorem 6.1 holds because pipes were drawn to conserve. It does not prove that the real system conserves, only that your map does. Test the map against reality by asking whether a thing could really leave one stock without arriving in the next.

> **Key idea: the mapping procedure**
>
> 1. Name the quantities that accumulate and write their units. 2. Name what changes each one and give the flows units of stock per time. 3. Connect pipes so that every pipe starts at a stock or a cloud and ends at a stock or a cloud. 4. Add conversion variables where units change. 5. Challenge every cloud for the model's purpose and time horizon. 6. Draw only those information links needed to connect the networks; leave the feedback links for the next step.

## 6.10 Exercises

1. **(Concept)** Classify each quantity as a stock, a flow or neither, and give units: (a) students enrolled at a university; (b) graduations per year; (c) a savings balance; (d) interest earned per month; (e) vehicles on a motorway segment at 08:00; (f) vehicles passing a sensor per minute; (g) public trust in a brand, measured on a 0 to 100 survey index; (h) the posted speed limit.
2. **(Computation)** A warehouse holds 840 cases. Customers draw 210 cases per week and deliveries arrive at 180 cases per week. (a) What are the units of inventory divided by the draw rate, and what is its value? (b) Assuming both rates stay constant, what is the inventory after 5 weeks? (c) How many weeks of cover does that remaining inventory represent at the draw rate?
3. **(Computation)** In the widget and order system of Section 6.5, let Widgets per Order be 25, Shipment Rate 500 widgets per week, Order Rate 24 orders per week, Production Rate 520 and Material Arrival Rate 510 widgets per week. Initial stocks: Raw Materials 300 widgets, Inventory 800 widgets, Order Backlog 90 orders. Find the Order Fulfillment Rate, the three net flows, the three stocks after 5 weeks (rates constant), and the number of weeks needed to clear the backlog at the fulfillment rate.
4. **(Concept)** For the system of Exercise 3, a student draws the Shipment Rate as an outflow from the Order Backlog, without the conversion. Show with numbers what happens to the backlog in the first week, and say which unit rule is broken.
5. **(Computation)** A university's student pipeline has stocks Applicants, Students and Graduates, and six flows: Application Rate (cloud to Applicants), Admission Rate (Applicants to Students), Rejection Rate (Applicants to cloud), Graduation Rate (Students to Graduates), Dropout Rate (Students to cloud) and Leaving Rate (Graduates to cloud). Write the structure matrix $M$. For flows $(1000, 300, 700, 250, 30, 20)$ people per year, compute the net change of each stock, and verify Theorem 6.1.
6. **(Proof)** Let a network have $n$ stocks, all in the same unit, and no clouds. (a) Prove that the rows of $M$ add up to the zero vector, so that $M$ has rank at most $n - 1$. (b) Deduce that the net-change vector $M\mathbf{f}$ can never equal $(1, 0, \ldots, 0)$. (c) Compute the rank of the pump matrix of Section 6.7.
7. **(Computation)** Pump plant: Reserve 250, Running 1600, In PM 60, Broken 50, Under Repair 40. Flows in table order (pumps per week): 40, 25, 10, 30, 35, 20, 18, 12, 6. Compute the five net changes, check they add to zero, give the stocks after one week, and find the fraction of running pumps that break down each week.
8. **(Computation)** With the flows of Exercise 7: (a) what Return to Service from PM rate makes the In PM stock constant? (b) Keep that value and find the Putting in Service rate that makes Reserve constant. (c) With both changes, what is the net change of Running, and why is it forced to be that?
9. **(Application)** A product development pipeline starts 80 concepts per year. The fractions that continue past the four gates are 0.5, 0.8, 0.75 and 0.9. Assume steady state. (a) Find the four stage start rates and the four cancellation flows. (b) Find the launch rate and verify the balance theorem. (c) With an average market life of 4 years, find the Products on Market stock. (d) What concept start rate is needed to keep 100 products on the market?
10. **(Concept)** A map of a university has a source cloud labelled Applicants and a sink cloud labelled Graduates. For each purpose say whether the clouds are acceptable and why: (a) forecasting next year's lecture hall demand; (b) forecasting donations from alumni over 30 years; (c) studying how application numbers respond to the university's reputation.
11. **(Application)** Call center: 800 calls arrive per hour. Of calls leaving the automated stage, 50% are resolved, 20% hang up and 30% request an agent. Of the callers who ask for an agent, 25% abandon while on hold and the rest are answered. The CSR resolves 60% of answered calls and escalates the rest. Specialists resolve 75% of escalated calls. Assume steady state. (a) Find every flow. (b) Check the total leaving into clouds. (c) What fraction of arriving calls leave unsatisfied (hung up, abandoned or unresolved)? (d) If the average hold time is 4 minutes, how many calls are on hold?
12. **(Concept)** For each connection, say whether it is a pipe or an information link, with a reason: (a) Production Rate to Inventory; (b) Shipment Rate to Order Fulfillment Rate; (c) Employees in Training to Employees; (d) the workload on the support team to the hiring decision.
13. **(Computation)** Inventory is 2400 widgets, the unit cost is 15 dollars per widget, shipments are 360 widgets per week and production is 400 widgets per week. Find the Book Value of Inventory, the Cost of Goods Sold per week, the weekly change in book value, and the book value after 4 weeks. Show it equals 15 dollars times the widget stock after 4 weeks.
14. **(Application)** Accounts Payable is 40,000 dollars; invoices arrive at 12,000 dollars per month and payments leave at 10,000 per month. (a) Find Accounts Payable after 3 months. (b) Find the ratio of the stock to the payment rate and its units. (c) If payments rise to 14,000 per month, find the stock after 3 months and the time to reach zero, assuming rates stay constant.
15. **(Derivation)** In the system of Section 6.5 with Order Rate 18 orders per week, the Order Fulfillment Rate is $F = q/w$, where $q$ is the Shipment Rate in widgets per week and $w$ is Widgets per Order. (a) Derive the shipment rate at which the backlog is constant, in terms of $w$ and the order rate $r$. (b) Evaluate it for $w = 20$ and $w = 25$. (c) With $q = 300$, what is the net change in backlog for each $w$?
16. **(Application)** Map a library's copies of books. Stocks: On Shelf, On Loan, Overdue, Being Repaired. Flows (books per week): Checkout 500 (Shelf to Loan), On-Time Return 420 (Loan to Shelf), Become Overdue 60 (Loan to Overdue), Late Return 45 (Overdue to Shelf), Damaged Return 10 (Loan to Repair), Repair Complete 8 (Repair to Shelf), Lost 5 (Overdue to cloud), Purchase 5 (cloud to Shelf). (a) Compute the net change of each stock. (b) Check Theorem 6.1. (c) Challenge the Lost cloud and the Purchase cloud.

### Solutions

> **Solution 6.1**
>
> (a) Stock, students. (b) Flow, students per year. (c) Stock, dollars. (d) Flow, dollars per month. (e) Stock, vehicles; it passes the snapshot test. (f) Flow, vehicles per minute; there is no flow in a frozen instant. (g) Stock (soft), index points; it builds and erodes. (h) Neither: a posted limit is a parameter, a constant of the system, not something that accumulates or flows.

> **Solution 6.2**
>
> (a) Cases divided by cases per week gives weeks: $840/210 = 4$ weeks.
>
> (b) The net flow is $180 - 210 = -30$ cases per week. After 5 weeks, $840 + 5 \times (-30) = 690$ cases.
>
> (c) Cover is $690/210 = 23/7 \approx 3.29$ weeks. The units again work out to a time.

> **Solution 6.3**
>
> Fulfillment $= 500/25 = 20$ orders per week. Net flows: Backlog $24 - 20 = +4$; Inventory $520 - 500 = +20$; Raw Materials $510 - 520 = -10$.
>
> After 5 weeks: Backlog $90 + 20 = 110$ orders; Inventory $800 + 100 = 900$ widgets; Raw Materials $300 - 50 = 250$ widgets.
>
> Clearing time: $90/20 = 4.5$ weeks, as a pure time. (This presumes no new orders; with the current order rate the backlog is in fact growing, so 4.5 weeks is the time the *present* backlog would last at the fulfillment rate, not a prediction.)

> **Solution 6.4**
>
> After one week the backlog would be $90 + (24 - 500) = -386$ orders. Negative orders are impossible. The unit rule broken: every flow attached to a stock must have the stock's units per time. Widgets per week were subtracted from a stock measured in orders. Dividing by Widgets per Order, $500/25 = 20$ orders per week, restores the rule and gives $90 + (24 - 20) = 94$.

> **Solution 6.5**
>
> Order the stocks (Applicants, Students, Graduates) and the flows as listed.
>
> $M = \begin{bmatrix} 1 & -1 & -1 & 0 & 0 & 0 \\ 0 & 1 & 0 & -1 & -1 & 0 \\ 0 & 0 & 0 & 1 & 0 & -1 \end{bmatrix}$.
>
> Net changes: Applicants $1000 - 300 - 700 = 0$; Students $300 - 250 - 30 = 20$; Graduates $250 - 20 = 230$ people per year. Total $= 250$.
>
> Column sums are $1, 0, -1, 0, -1, -1$, so the theorem predicts total change $= 1000 - (700 + 30 + 20) = 250$ ✓.

> **Solution 6.6**
>
> (a) Each column has one $+1$ (where the flow arrives) and one $-1$ (where it leaves), because with no clouds both ends of every pipe are stocks. Adding the $n$ rows of $M$ therefore gives, in column $j$, $+1 - 1 = 0$. So row 1 $+ \cdots +$ row $n = \mathbf{0}$, which means the rows are linearly dependent, and the rank of $M$ is at most $n - 1$.
>
> (b) By part (a), $\mathbf{1}^{T} M = \mathbf{0}^{T}$, where $\mathbf{1}$ is the vector of all ones, so $\mathbf{1}^{T} M \mathbf{f} = 0$. The vector $(1, 0, \ldots, 0)$ has entry sum 1, so it cannot be $M\mathbf{f}$.
>
> (c) The pump matrix has $n = 5$, so rank $\le 4$. Exact computation (done in the verification script) gives rank 4: for example the Putting in Service, Reserve Sent to PM, Break Down Rate and Repair Starts columns are independent.

> **Solution 6.7**
>
> - Reserve: $25 + 6 - 40 - 10 = -19$.
> - Running: $40 + 35 + 12 - 25 - 30 - 20 = +12$.
> - In PM: $10 + 30 - 35 = +5$.
> - Broken: $20 - 18 = +2$.
> - Under Repair: $18 - 12 - 6 = 0$.
>
> Sum: $-19 + 12 + 5 + 2 + 0 = 0$ ✓.
>
> After one week: Reserve 231, Running 1612, In PM 65, Broken 52, Under Repair 40; total $231 + 1612 + 65 + 52 + 40 = 2000$ ✓.
>
> Breakdown fraction: $20/1600 = 0.0125$ per week.

> **Solution 6.8**
>
> (a) In PM is constant when inflow equals outflow: $10 + 30 = 40$, so Return to Service from PM $= 40$ pumps per week.
>
> (b) Reserve inflows are $25 + 6 = 31$; outflows are Putting in Service plus 10. Setting $31 = x + 10$ gives $x = 21$.
>
> (c) Running net change: $21 + 40 + 12 - 25 - 30 - 20 = -2$. This is forced: with the other four stocks having net changes $0$ (Reserve), $0$ (In PM), $+2$ (Broken) and $0$ (Under Repair), the zero-sum property of Theorem 6.1 requires Running to change by $-2$.

> **Solution 6.9**
>
> (a) Design Start $= 80 \times 0.5 = 40$; Prototype Start $= 40 \times 0.8 = 32$; Test Start $= 32 \times 0.75 = 24$; Launch $= 24 \times 0.9 = 21.6$. Cancellations: $80 - 40 = 40$; $40 - 32 = 8$; $32 - 24 = 8$; $24 - 21.6 = 2.4$.
>
> (b) Launch rate 21.6 per year. Cloud inflow 80. Cloud outflows: cancellations $40 + 8 + 8 + 2.4 = 58.4$, plus retirements, equal to launches in steady state, 21.6: $58.4 + 21.6 = 80$ ✓.
>
> (c) $21.6 \times 4 = 86.4$ products.
>
> (d) The overall survival fraction is $0.5 \times 0.8 \times 0.75 \times 0.9 = 0.27$. To hold 100 products with a 4-year life we need a launch rate of $100/4 = 25$ per year, so the concept start rate is $25/0.27 = 2500/27 \approx 92.6$ per year.

> **Solution 6.10**
>
> A cloud is acceptable if what lies beyond it is effectively unlimited and does not feed back within the horizon.
>
> (a) Acceptable. Next year's lecture halls depend on current students; neither the supply of applicants nor the destination of graduates changes within a year.
>
> (b) The Graduates sink cloud is *not* acceptable: alumni are the very stock that gives donations, so the map must hold a stock of Alumni, with an outflow for those who die or stop giving. The Applicants cloud is still acceptable.
>
> (c) The Applicants cloud is not acceptable: applications respond to reputation, which depends on graduates' success, so a feedback passes through the cloud. The map needs a stock for reputation or, at least, an information link from graduate outcomes back to the application rate.

> **Solution 6.11**
>
> (a) Automated resolved $0.50 \times 800 = 400$; hung up $160$; agent requests $240$. Hold: abandon $0.25 \times 240 = 60$; answered $180$. CSR: resolved $0.60 \times 180 = 108$; escalated $72$. Specialists: resolved $0.75 \times 72 = 54$; unresolved $18$.
>
> (b) Into clouds: $400 + 160 + 60 + 108 + 54 + 18 = 800$, equal to the arrival rate ✓.
>
> (c) Unsatisfied: $(160 + 60 + 18)/800 = 238/800 = 0.2975$, about 29.8%.
>
> (d) $4$ minutes $= 1/15$ hour. In steady state the stock on hold equals the outflow times the average time: $240/15 = 16$ calls.

> **Solution 6.12**
>
> (a) Pipe: the Production Rate is the pipe through which the same widgets leave Raw Materials and arrive in Inventory. (b) Information link: widgets shipped do not become orders; the link converts through Widgets per Order. (c) Pipe: the same people leave one stock and enter the other. (d) Information link: workload does not move anything out of a stock; it influences the size of a flow.

> **Solution 6.13**
>
> Book value $= 2400 \times 15 = 36{,}000$ dollars. Cost of Goods Sold $= 360 \times 15 = 5400$ dollars per week. Book value change $= (400 - 360) \times 15 = 600$ dollars per week. After 4 weeks: $36{,}000 + 4 \times 600 = 38{,}400$. Widgets after 4 weeks: $2400 + 4 \times 40 = 2560$, and $2560 \times 15 = 38{,}400$ ✓.

> **Solution 6.14**
>
> (a) Net flow $12{,}000 - 10{,}000 = +2000$ per month. After 3 months $40{,}000 + 6000 = 46{,}000$ dollars.
>
> (b) $40{,}000 / 10{,}000 = 4$, with units dollars divided by dollars per month, so 4 months: the time the current balance would take to pay off at the present payment rate if no new invoices arrived. (It equals the average time an invoice stays unpaid only in a steady state, and here invoices exceed payments, so the stock is growing.)
>
> (c) Net flow $12{,}000 - 14{,}000 = -2000$ per month. After 3 months $40{,}000 - 6000 = 34{,}000$. Time to zero: $40{,}000/2000 = 20$ months.

> **Solution 6.15**
>
> (a) Backlog is constant when the net flow is zero: $r - q/w = 0$, so $q = r\,w$ widgets per week.
>
> (b) $w = 20$: $q = 18 \times 20 = 360$. $w = 25$: $q = 18 \times 25 = 450$.
>
> (c) $w = 20$: $18 - 300/20 = 18 - 15 = +3$ orders per week. $w = 25$: $18 - 300/25 = 18 - 12 = +6$ orders per week.
>
> Orders that need more widgets each need more shipments to fill, so the backlog grows faster at the same shipment rate.

> **Solution 6.16**
>
> (a) On Shelf: inflows $420 + 45 + 8 + 5 = 478$, outflow $500$, net $-22$. On Loan: inflow $500$, outflows $420 + 60 + 10 = 490$, net $+10$. Overdue: inflow $60$, outflows $45 + 5 = 50$, net $+10$. Being Repaired: inflow $10$, outflow $8$, net $+2$.
>
> (b) Sum $= -22 + 10 + 10 + 2 = 0$. Cloud flows: Purchase in 5, Lost out 5, difference 0 ✓.
>
> (c) Lost books leave the system, but that is a cloud that matters over time: a library with higher loss rates must buy more, so a decision rule for Purchase would depend on Lost; the clouds are linked through the budget. Purchase draws on a budget, which is limited; for the horizon of one term the cloud is fine, over years it hides a constraint.

## 6.11 Summary

A **stock** is an accumulation with a value at any instant; a **flow** is a quantity per unit time that changes a stock. The snapshot test and the units test separate them, even for soft variables such as morale. Every flow touching a stock has that stock's units per time; units change only through explicit conversion variables, such as Widgets per Order, and this is what links two chains of different kinds. A stock and flow network is a set of conserving pipes: with $M$ the structure matrix, $d\mathbf{S}/dt = M\mathbf{f}$, and the total of all stocks (in the same unit) changes only through clouds. Pipes carry material; information links carry influence, and the networks of orders, goods and money are connected by information links. The final skill is to challenge each cloud against the model's purpose and horizon.

- Stock: has a value in a frozen world, units $U$; flow: units $U$ per time.
- $S(t + \Delta t) = S(t) + \Delta t\,(\text{inflows} - \text{outflows})$; units check.
- $d\mathbf{S}/dt = M\mathbf{f}$; total changes only by cloud-in minus cloud-out (Theorem 6.1).
- Information links connect networks through conversions; pipes conserve.
- A cloud is acceptable only if unlimited and without return influence within the horizon.
- Steady state: stock $=$ flow $\times$ average residence time (a preview of Chapter 7).

## Sources

- MIT OpenCourseWare, 15.871 Introduction to System Dynamics, Fall 2013, [course home page](https://ocw.mit.edu/courses/15-871-introduction-to-system-dynamics-fall-2013/). All lecture, assignment and recitation materials below are from this course.
- Assignment 3, "Mapping the Stock and Flow Structure of Systems": Part A (identifying stocks and flows, list of fifteen variables, adapted in Section 6.2 and Exercise 1); Part B (networks, information links, challenging the clouds, the manufacturing example, problems B1 and B2, adapted in Sections 6.5, 6.6, 6.8 and Exercises 9 to 11); and, for the defect-rate remark in Section 6.9, the instructions of a later part of the same assignment.
- Recitation 3, "Examples and Solutions", Part B (pump maintenance network and its solution, adapted in Section 6.7 and Exercises 6 to 8).
- Course reading list: Sterman, *Business Dynamics*, Chapter 6 (mapping stock and flow structure) and Chapter 7, named as the reading for this topic. The chapter was not consulted directly and is not quoted.
- Supplementary, author-created, not from the course: the structure matrix and Theorem 6.1, the formal acceptability test for clouds, the money chain, the library and student pipeline applications, and all numerical examples. Numbers in the worked examples and exercises are the author's own.
