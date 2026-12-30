## 13.1 A success story that ended within a year

In April 1981 a new airline made its first flight. Four and a half years later, in October 1985, it was the fifth largest air carrier in the United States, with revenues running at about \$1 billion a year. Within the next twelve months it was bankrupt, and on 15 September 1986 it was sold to Texas Air for a small fraction of what it had been worth at its peak. The airline was People Express (PE), the first carrier formed after the US airline industry was deregulated in 1978, and the course (15.871, Assignment 5) calls it one of the most spectacular business success stories in American history up to that time.

Explaining that collapse is harder than it looks. Many businesses fail, and for most of them the story is dull: too little money, too few customers. PE failed *after* growing faster and further than almost any of its rivals, and the assignment makes this the heart of the question. It asks three things at once. How did a firm that was winning so decisively fall so fast? Were the causes *internal* (its own strategy and operating policies) or *external* (unforeseen changes in its environment)? And which policies could have kept it alive and prosperous?

You cannot answer these by reading the newspaper story, because a newspaper story is a sequence of events and the real answer is a *structure*: loops that fed on each other, delays that hid the damage, and a moment when one loop overtook another. Chapters 4 to 9 gave you the tools to describe such structures: reference modes (Chapter 4), causal loop diagrams and loop polarity (Chapter 5), stocks and flows (Chapter 6), delays and stock management (Chapter 9). This chapter is the course's integration exercise. It makes you do three things, in this order, exactly as Assignment 5 does:

1. **Fly the company.** You run PE yourself in a *management flight simulator*, quarter by quarter, first copying what the real firm did, then trying your own strategies.
2. **Explain what happened.** From your experience in the simulator you pick about ten variables, sketch their histories as reference modes, and draw a causal loop diagram on a single page that explains the rise and the fall.
3. **Design a cure.** You write down specific policies that would have produced sustainable success, explain *why* they work in terms of your diagram, and ask whether the real founder could have implemented them.

A practical remark before we begin. The simulator itself is a Windows program (it was developed by John Sterman and is distributed through Global Strategy Dynamics) and the extracted course text does not contain its equations or its reports. So this chapter cannot show you what the simulator outputs. What it can do, and what it does, is (a) explain precisely the procedure the course asks you to follow, (b) teach you how to *read* the structure of such a company, using only quantities that appear in the assignment, and (c) build a small, transparent calculation of my own, clearly labelled as **Beyond the course**, that shows the single most important mechanism in the story in numbers you can check by hand. Whenever I use a number that does not come from the course I say so.

> **Key idea: the question behind the case**
>
> The question is not "why did People Express fail?" but "how can a firm with the best growth record in its industry collapse within a year, and could its own policies have prevented it?" A good answer names the feedback loops that drove the growth, the loops that took over later, and the delays that hid the change from the managers.

## 13.2 Flying the company: the simulator and its five decisions

A *management flight simulator* is a system dynamics model wrapped in a user interface, so that you can make decisions, watch the consequences unfold, and try again. Pilots learn to handle emergencies in simulators because a mistake there costs nothing. The assignment says the same of this one: unlike the real world, in the simulator you cannot hurt yourself, your passengers or your stockholders, and you can learn a lot from conditions so extreme that you go bankrupt. The analogy with aviation is good for one reason (cheap, repeatable practice) and fails for another: a pilot's aircraft obeys physics that does not change between flights, while a company's behaviour depends on policies, expectations and delays that you can only discover by experiment. That is why the recitation insists there is no single right answer and that careful experimentation is the key.

The recitation (Recitation 5) describes the simulator as three parts: the *micro-world*, which represents the structure of PE; the *information system*, which reports the current state and the past (seven status reports under a Report menu, of which the Summary Report holds the crucial numbers); and the *simulator controls*, where you enter strategic and operational decisions. You take over at the beginning of "Year 1", so the Summary Report shows the last quarter of "Year 0". At that moment PE has 3 aircraft and 165 employees, that is 55 employees per aircraft, and reported service quality is high.

### The five decisions

Every quarter, that is every three months, you make the same five decisions (Assignment 5, "Preflight Checklist"):

| Decision | What you enter | Unit |
|---|---|---|
| Aircraft purchases | number of aircraft bought (negative: sold) in the quarter | aircraft/quarter |
| Hiring | number of people hired (negative: fired) in the quarter | people/quarter |
| Marketing expenditures | the fraction of gross revenue spent on marketing | fraction of revenue |
| Fares | the average fare | \$/seat-mile |
| Target scope of service | no-frills (low) versus full service (high) | index, 0 to 1 |

Notice what kind of quantities these are. Aircraft purchases and hiring are *flows* into the stocks "aircraft" and "employees" (Chapter 6). The recitation reminds you that you may sell aircraft by entering a negative purchase rate, and fire employees by entering a negative hiring rate, but not more than you have. Marketing is a *fraction of a flow* (revenue), so it grows automatically with the airline. Fares and the scope of service are *prices and product definitions* that the firm sets directly. Together they cover capacity, people, demand generation, price and product, which are the five levers of an airline.

### The initial position

The strategy record sheet that ends the assignment starts from an "Overall Statement of Objectives": to become a major airline within two to three years by aggressive growth, the highest quality of service and the lowest possible fares. It records the initial product positioning as follows.

| | People Express | Competitors |
|---|---|---|
| Fares | 0.09 | 0.16 |
| Scope of service | 0.60 | 1.00 |
| Target quality | 1.00 | 0.70 |

The fares are in dollars per seat-mile (the recitation says "\$0.09 per seat mile"), the others are indices. Two quick calculations make the positioning concrete. First, PE's fare is below the competitors' by

$$
1 - \frac{0.09}{0.16} = 1 - 0.5625 = 0.4375 ,
$$

that is 43.75 percent, which sits inside the "40 to 75 percent lower" range that the assignment gives for typical fares. Second, PE offered a *narrower* scope of service (0.60 against 1.00) but aimed at a *higher* quality (1.00 against 0.70). In plain words: fewer frills, but whatever you get, you get it well. That combination is the heart of the strategy, and it is also where the trouble begins, because quality is something the firm must keep supplying with people.

### The strategy record sheet and the five-year plan

Before each game you write a five-year plan for each of the five decisions on the *Strategy Record Sheet* and, after the game, you record how it went. The assignment is careful about what this plan is for. You do not have to say what you will decide every quarter; it is enough to say, for example, that your strategy needs you to become a major player in five years, so you plan to grow 80 percent a year, market aggressively and price as low as is consistent with profitability. The point is to make you think *before* you play, and to give you something to compare the result against. The assignment also warns that the aim is to prosper over the long haul and that the simulation runs for a full decade or until bankruptcy, whichever comes first.

You decide what counts as success. You are asked to monitor *cumulative profits* and the final *market value* of the firm and to write them on the record sheet, but you may also use market share and the "human side" of the firm: the workweek, employee share value, service quality. Keep this list in mind, because the "human" measures turn out to be the ones that explain the collapse. The final report must contain the record sheet, the "User Decisions" table (from the Tables menu) for your preferred strategy, and the year-10, quarter-4 values of cumulative profit and market value.

> **Worked example 13.1: what an 80 percent plan means quarter by quarter**
>
> Suppose your five-year plan says "grow the fleet 80 percent a year". The simulator decides by the quarter, so you need the quarterly growth factor $q$ such that four quarters multiply to 1.8: $q^4 = 1.8$, hence $q = 1.8^{1/4}$.
>
> Take the fourth root in two steps: $\sqrt{1.8} = 1.3416$ and $\sqrt{1.3416} = 1.1583$. So the fleet must grow 15.83 percent every quarter, not 20 percent (80/4), because growth compounds.
>
> Starting from the 3 aircraft of the takeover, after one year you want $3 \times 1.8 = 5.4$ aircraft, after two years $3 \times 1.8^2 = 9.72$, after five years $3 \times 1.8^5 = 56.69$. Aircraft come in whole numbers, so the plan is really "about 5, about 10, about 57". With the 55 employees per aircraft of the initial position, the plan implies $55 \times 56.69 = 3118$ employees in year 5, against 165 today.
>
> Check by a different route: doubling time at 80 percent a year is $\ln 2 / \ln 1.8 = 0.693/0.588 = 1.18$ years, so in five years the fleet doubles about $5/1.18 = 4.24$ times, a factor of $2^{4.24} \approx 18.9$; and indeed $1.8^5 = 18.9$.

The number to remember from this example is not 57 but 3118. A growth plan stated in aircraft is *also* a hiring plan, and the hiring plan is where the difficulty lies.

## 13.3 Game one: fly the strategy the real firm used

The assignment makes a strong recommendation, printed under a heading "Important hint": for your first game, implement the strategy People Express actually followed, the "Don Burr strategy". The reason is pedagogical. You are about to build an explanation of a collapse, and an explanation is only convincing if you have *felt* the success and the stress first hand. Run the real strategy, record everything on the strategy record sheet, and keep it, because the whole analysis is built on it.

The recitation gives the recipe for the first game:

- Keep fares low from the beginning: \$0.09 per seat-mile.
- Set the target scope of service low, at 0.60.
- Expand the fleet aggressively, about 100 percent a year.
- Hire people at a comparable rate.
- Market aggressively, particularly at the start: say 12 percent of revenues in the beginning, falling to 10 percent as the load factor rises.

(The *load factor* is the fraction of the seats that carry a paying passenger. It appears in the recitation as the signal that lets marketing fall.)

Don Burr, the founder, ran an unusual company. Every employee was an owner; there were few layers of management and little hierarchy; everyone did both staff and line work. All employees except pilots and maintenance technicians were called Customer Service Managers and rotated through reservations, ticket taking, flight service and other jobs; pilots were Flight Managers. The purpose of rotation was to raise productivity by avoiding hierarchy and over-specialisation. Together with high motivation, no-frills service, a hub at the then under-used Newark airport and low wages, this let PE charge fares 40 to 75 percent lower than its competitors. Note how many of these advantages depend on *people*: motivation, ownership, versatility. Keep that in mind; it will matter in Section 13.7.

> **Worked example 13.2: the hiring bill of 100 percent growth**
>
> Follow the Burr plan on paper. Fleet doubles every year from $A_0 = 3$ aircraft and the company keeps 55 employees per aircraft. Then at the end of years 0 to 4:
>
> | End of year | 0 | 1 | 2 | 3 | 4 |
> |---|---|---|---|---|---|
> | Aircraft | 3 | 6 | 12 | 24 | 48 |
> | Employees | 165 | 330 | 660 | 1320 | 2640 |
> | People hired during the year | – | 165 | 330 | 660 | 1320 |
>
> (Hires equal the increase in employees, assuming nobody leaves.) The quarterly growth factor is $2^{1/4} = 1.1892$, so each quarter the workforce must expand by 18.9 percent.
>
> In year 4 the airline must hire 1320 people, or on average 330 per quarter. That is *twice the whole company's size at takeover* (165 employees) hired in each single quarter, and every one of them has to be recruited, trained, and fitted into a culture based on job rotation and ownership. Meanwhile, at the end of any year, half of all the staff have been with the company for less than a year, because the workforce at the end of the year is double that at its start: $(2640 - 1320)/2640 = 1/2$.

This is not yet an explanation of the collapse. It does show why growth that is "just a number" in the plan becomes "a flood of newcomers" on the ground, and it is what the next sections turn into a feedback structure.

### Then change one thing at a time

After the first game the assignment turns you into an experimenter. The recitation suggests playing again with the same price and scope but a different growth rate, or a different marketing strategy, or a different target for employees per aircraft. The assignment's hints are worth treating as a method:

- **Many quick games beat a few careful ones.** The simulator costs nothing, so play a lot and quickly.
- **Vary one aspect of the strategy at a time.** This is a controlled experiment: if you change growth rate *and* marketing at once and the result improves, you do not know which change did it.
- **Decide every quarter, and advance one quarter at a time.** The simulator lets you run several quarters in one go, but hiring, aircraft purchases and probably other decisions need to be changed each quarter in response to the rapid changes in the market and the firm.
- **Think before you play.** Do not treat the simulator as a video game: before a new game, reflect on the previous one, write a hypothesis about how to succeed, then compare the outcome with the hypothesis and formulate the next strategy.

The last hint is the core of the learning method, and it is the same loop you meet in quality management (plan, do, check, act), here applied to a company that does not exist. The recitation states the lesson as a question to ask after each run: which loops made this strategy work, and which loops did I miss? It also reminds you in a single line why the questions are hard: "Remember there can be delays, so behavior can be complex." Delays are exactly why one quarter at a time is the right pace. If you advance four quarters at once you cannot react to a problem that is developing, and, as Section 13.7 shows, problems in this system develop with a lag.

## 13.4 Internal cause or external shock?

The assignment's most important question is "were the causes of PE's failure internal or due to unforeseen external changes?" It is worth thinking about what kind of evidence could answer it before you look at a single graph.

A failure is *external* if it would have happened to any firm with sensible policies, because the environment changed in a way nobody could foresee: a shock to fuel prices, a recession, a competitor's price war. A failure is *internal* if the firm's own decision rules produced it, so that a firm with the same environment but different policies would have survived. The two are not exclusive (an external shock can trigger a collapse that the firm's own structure makes fatal), and system dynamics gives a direct way to separate them: *run the model with the same environment and different policies.*

The management flight simulator is exactly that experiment, and the assignment's design is built around it:

- If you fly the Burr strategy and the airline collapses even though the environment in the simulator is fixed and known, you have shown that the firm's own policy is *sufficient* to produce the collapse. You did not need an unforeseen shock.
- If you then find a policy, in the same environment, that avoids the collapse, you have shown that the collapse was *avoidable* by the firm. That is a much stronger statement than "it failed".

There is a caution which the course makes you responsible for. What the simulator's micro-world includes (for example, how competitors react) is documented in the simulator's Help menu, and the extracted text I read does not reproduce it. Before claiming that a collapse in the simulator is "purely internal" you must check what the model assumes about the environment. The correct conclusion is conditional: *within the structure of the simulator*, the collapse is produced by the firm's own growth policy; the simulator cannot tell you that nothing outside also hurt the real firm.

> **Warning: a model answers the question it contains**
>
> A simulator proves that a structure is *capable* of producing a pattern. It does not prove that this structure is what happened historically. That is why the assignment asks you for reference modes (Section 13.5) and for a diagram that fits them, and why every conclusion in your report should say "in the model" or "according to my dynamic hypothesis" where it applies.

## 13.5 Ten variables and their reference modes

After the experiments you stop playing and start modelling. This follows the sequence of Chapter 4: define the problem with graphs over time (reference modes), then hypothesise the structure behind it.

### Choosing about ten variables

Assignment 5, step 5, asks you to list the variables you would need in a model of PE, keeping the list "in the neighborhood of ten". The rules:

- Each variable must be a *quantity that can be graphed over time*, that can rise or fall, and that is specific. "Competition" is not a variable; "competitor fares" is. "Customer attitude towards service quality" is not; "service quality perceived by customers" is.
- Give *units of measure*, but do not exclude a concept merely because it is hard to measure.
- *Aggregate*: brainstorm every variable you think relevant, then group similar ones. The assignment's own example: overbooking, lost baggage, delays and similar dimensions of the flying experience become one aggregate "service quality".
- A model must be simple enough to communicate to the managers who have to act on it.

One reasonable list, built from what the assignment and the recitation mention (the author's choice, not the course's official answer), is:

| # | Variable | Unit | Why it is on the list |
|---|---|---|---|
| 1 | Aircraft in the fleet | aircraft | capacity; the stock the growth decision changes |
| 2 | Employees | people | the stock the hiring decision changes |
| 3 | Employees per aircraft | people/aircraft | 55 at takeover; links staffing to the fleet |
| 4 | Workweek | hours/week per employee | a "human side" measure named by the assignment |
| 5 | Service quality perceived by customers | index, 1.00 = target | the variable customers react to |
| 6 | People Express fare | \$/seat-mile | 0.09 in the initial position |
| 7 | Competitor fare | \$/seat-mile | 0.16 in the initial position |
| 8 | Passengers carried | passengers/quarter | the demand actually served |
| 9 | Load factor | fraction of seats filled | the link between demand and capacity |
| 10 | Profit | \$/quarter | the resource that finances growth |
| 11 | Marketing spending | fraction of revenue | 12 percent falling to 10 percent in the Burr plan |

Eleven is "in the neighborhood of ten". Cumulative profit and the market value of the firm are *outcome measures* that the assignment asks you to report, and they can be added to the list.

### Reference modes from 1981 to 1987

Step 6 asks you for a reference mode for each variable: a sketch of its behaviour over the historical period 1981 to 1987. The assignment is explicit about the standard. Do not spend time on exact values; the *qualitative character and consistency* of the dynamics matter far more than precise numbers. Variables with the same unit go on the same graph (the PE fare and the competitor fare are both in \$/seat-mile, so they share a graph). The recitation adds the conventions from Chapter 4:

- State the time horizon explicitly and use the *same horizon* on all charts, so that charts can be compared.
- Use different charts for variables with different units; combine them only to show an explicit relationship (revenues against costs gives profit).
- Be *consistent across graphs*: if inflow exceeds outflow at some time, the stock must be rising then.
- Find a *rationale for each feature* of a reference mode ("cable revenues fall because the subscription fee falls"). The rationale is what later tells you which loop to look for.

The course's own anchor points are few. From the assignment: first flight April 1981; the fifth largest US carrier in October 1985; revenues at about \$1 billion a year at the end of 1985; bankruptcy and sale to Texas Air within a year of that (sale on 15 September 1986). Everything else in the sketches that follow is a *hypothesis in the shape of a graph*, to be replaced by your own simulator runs or by data from the case.

<!-- visual:f13-1 -->

Figure 13.1 shows eight panels on a common time axis from 1981 to 1987. Look first at the top two panels, fleet and employees. Both rise steeply to a peak in 1985 and then fall. Now look at the third panel, employees per aircraft: it does something different. It *starts falling before* the fleet peaks, because aircraft are added faster than staff can be recruited and trained. That consistency check, "if aircraft grow faster than employees, the ratio must fall", is the sort of reasoning that the recitation asks you to apply. Then the workweek rises as the ratio falls, perceived service quality falls *later* than the staffing ratio does, and load factor and profit follow quality down. The order in which the curves turn is evidence about causal direction: a cause must turn before, or with, its effect.

> **Worked example 13.3: one reference mode, with its rationale**
>
> Take the panel "employees per aircraft" and write the rationale for each feature, as the recitation asks.
>
> - *The first year or two: flat near 55.* Hiring tracks the fleet, because the fleet is small and new people can be absorbed one by one.
> - *The fast-growth years: falls well below 55.* The fleet doubles roughly every year, but employees must be recruited and trained, which takes months, so the stock of employees is always catching up with a rising target.
> - *The final year: rises again.* The fleet stops growing and is cut, while employees leave more slowly than aircraft are sold, so for a time the ratio increases.
>
> The first two rationales will be made quantitative in Section 13.7: a hiring delay of half a year and fleet growth of 100 percent a year give a ratio about 26 percent below target. The third is only a conjecture; if your simulator run shows something else, change your graph, not the simulator.

## 13.6 The one-page causal loop diagram

Step 7 asks for the central product of the assignment: a causal loop diagram that includes all the variables of the list and any extra concepts needed to make the story sensible, showing stock-and-flow structure if it helps, with a polarity on every link, and fitting on one 8.5 by 11 inch page. The purpose is to communicate the *essence* of the structure, the few feedbacks that matter most, so that a manager can read it.

The recitation lists the conventions (the same ones as Chapter 5):

- Name variables in a meaningful, measurable way, so that the sign of the link makes sense. "Costs rise → price rises" is wrong; "Costs → Price (+)" is right. "Criticism → unhappiness (+)" is better written "Criticism → happiness (−)" because happiness is the measurable quantity.
- Make loops easy to see: curved arrows, few crossings, and *do not box* variables (boxes are reserved for stocks).
- *Assign polarity to every link.*
- Find the nature of each loop the right way, by counting negative links (Theorem 5.1 of Chapter 5: an even number of negative links gives a reinforcing loop, an odd number a balancing loop), not the fast way by guessing. This helps you debug your own diagram.
- *Name your loops*: R or B, a number, and a meaningful label ("word of mouth", "inventory depletion").

### The variables of the diagram

The diagram adds a few concepts to the list of Section 13.5: **aircraft purchases** and **hiring** (the decisions, which will be flows into the two stocks), **revenue** and **turnover** (people leaving). Morale is left out on purpose, in the spirit of aggregation: its effect is folded into the link from workweek to turnover. Everything below is a *dynamic hypothesis* built by the author from the assignment's cues (it is not an answer key from the course; I found none).

### The links and their signs

Read each link as "if the first variable rises, the second rises (+) or falls (−), everything else equal".

| Link | Sign | Reason |
|---|---|---|
| Profit → Aircraft purchases | + | profit finances new aircraft |
| Aircraft purchases → Aircraft | + | purchases add to the fleet (a flow into a stock) |
| Aircraft → Passengers carried | + | more capacity serves more passengers, when demand exists |
| Passengers carried → Revenue | + | each passenger pays a fare |
| Revenue → Profit | + | revenue is the main item of profit |
| Revenue → Marketing spending | + | marketing is a fraction of revenue |
| Marketing spending → Passengers carried | + | marketing attracts demand |
| Aircraft → Load factor | − | more seats with the same passengers means emptier planes |
| Passengers carried → Load factor | + | more passengers fill more seats |
| Load factor → Profit | + | fixed costs are spread over more passengers |
| Aircraft → Employees per aircraft | − | the same staff spread over more aircraft |
| Employees → Employees per aircraft | + | more staff per plane |
| Employees per aircraft → Workweek | − | fewer staff per plane means longer hours |
| Workweek → Service quality perceived by customers | − | tired, stretched staff serve worse |
| Service quality perceived by customers → Passengers carried | + | better quality attracts and keeps customers |
| Employees per aircraft → Hiring | − | the lower the ratio, the greater the shortfall to be filled |
| Hiring → Employees | + | hiring adds to the workforce (flow into a stock) |
| Workweek → Turnover | + | stretched staff leave |
| Turnover → Employees | − | leavers reduce the workforce |

Two further influences are *inputs* rather than loop members: **fares** (a lower PE fare raises passengers carried, so Fare → Passengers carried is (−); a lower competitor fare reduces them, so Competitor fare → Passengers carried is (+)). They matter for the policy discussion but are drawn as arrows entering the diagram, not as parts of a loop.

### The loops

With the signs in hand, find the loops and count negative links, as Chapter 5 teaches.

**R1, "Growth financed by profit"** (reinforcing). Profit → Aircraft purchases (+) → Aircraft (+) → Passengers carried (+) → Revenue (+) → Profit (+). No negative links, so R1 is reinforcing. This is the loop of the success story: profit buys aircraft, aircraft carry more passengers, passengers pay fares, and fares become profit.

**R2, "Marketing"** (reinforcing). Revenue → Marketing spending (+) → Passengers carried (+) → Revenue (+). No negatives. Marketing is a fraction of revenue, so success automatically funds more marketing, which brings more passengers. In Burr's plan it is also largest at the start (12 percent of revenue).

**B1, "Empty seats"** (balancing). Aircraft → Load factor (−) → Profit (+) → Aircraft purchases (+) → Aircraft (+). One negative link, so B1 is balancing. If capacity grows faster than demand, planes fly emptier, profit per seat falls and the purchases slow down. B1 is the loop that *should* stop growth gently, by the market's own signal.

**B2, "Quality erosion"** (balancing). Aircraft → Employees per aircraft (−) → Workweek (−) → Service quality perceived by customers (−) → Passengers carried (+) → Revenue (+) → Profit (+) → Aircraft purchases (+) → Aircraft (+). Count the negatives: three (Aircraft to Employees per aircraft, Employees per aircraft to Workweek, Workweek to Service quality). Three is odd, so B2 is balancing. It says: the faster the fleet grows relative to staff, the more the quality suffers, which finally lowers demand, revenue, profit and purchases. It is a brake on growth, but, crucially, a brake whose signal arrives late.

**B3, "Hiring catches up"** (balancing). Employees → Employees per aircraft (+) → Hiring (−) → Employees (+). One negative: balancing. This is the goal-seeking loop of Chapter 8, with the goal "55 employees per aircraft" and with a delay (recruiting and training).

**R3, "Burnout spiral"** (reinforcing). Employees → Employees per aircraft (+) → Workweek (−) → Turnover (+) → Employees (−). Count: two negatives. Even, so R3 is reinforcing. Whenever it starts, it feeds itself: fewer employees per aircraft means longer hours, which means more people leaving, which means fewer employees. This link (Workweek to Turnover) is the least supported by the extracted course text, which names the workweek only as a measure of the human side of the firm; treat it as a hypothesis that you should test in the simulator if its reports give turnover.

<!-- visual:f13-2 -->

Figure 13.2 shows the one-page diagram. Read it in this order. First find R1 and R2 on the right: they involve only aircraft, passengers, revenue and profit, and every arrow is a plus. Then find B1 closing around load factor. Then follow the long chain on the left, from aircraft to employees per aircraft to workweek to service quality, which feeds back into passengers: that is B2, with three minus signs. Notice that B3 and R3 both pass through "employees per aircraft": that variable is the *hinge* of the whole story, the place where growth in the fleet translates into pressure on people.

### Delays in the diagram

A causal loop diagram with no delays is dangerous, because delays decide when each loop acts. Mark three, as in Chapter 5, with a double bar across the link:

- *Hiring → Employees.* Recruiting and training take months (a material delay).
- *Service quality (actual) → perceived by customers.* Customers form their opinion slowly, and tell others slowly (a perception delay). The variable on our diagram is *perceived* quality, and the loop B2 reacts to the perception, not to the reality.
- *Aircraft purchases → Aircraft.* Aircraft are ordered and delivered; the same delay as the supply line of Chapter 9.

These delays are why the course says, in one line of the recitation, "there can be delays, so behavior can be complex".

## 13.7 Why growth eats quality: the hiring lag in numbers

**Beyond the course.** The assignment gives you a simulator but no equations. To see the main mechanism in numbers, here is a deliberately small calculation of my own. It is *not* the simulator's model, and its parameter values are illustrative assumptions; what it demonstrates is a structural fact that holds for any firm with these loops.

### The real problem: a target that keeps running away

Loop B3 ("Hiring catches up") is a goal-seeking loop of the kind you studied in Chapter 8. Let $A(t)$ be the number of aircraft and $w$ the target number of employees per aircraft (55 at takeover). The *desired* workforce is $wA(t)$. Let $E(t)$ be the actual number of employees. Hiring closes the gap, but not instantly: recruiting and training take time, which we summarise by one number, the *hiring delay* $\tau_h$ (in years). The stock $E$ then obeys exactly the first-order adjustment structure of Chapter 8 and Chapter 9:

$$
\frac{dE}{dt} = \frac{wA(t) - E}{\tau_h}.
$$

Every symbol is defined: $dE/dt$ is net hiring in people per year; $wA - E$ is the shortfall in people; dividing by $\tau_h$ says that a fraction $1/\tau_h$ of the shortfall is closed per year. If the fleet were constant, $E$ would approach $wA$ exponentially and the ratio would settle at one. The question is what happens when the *target itself* grows.

Suppose the fleet grows at a steady annual percentage $G$ (for example $G = 1.00$ for 100 percent). Growth by a factor $1 + G$ per year is continuous exponential growth at the rate $g = \ln(1+G)$ per year, so

$$
A(t) = A_0\, e^{gt}.
$$

(Check: after one year $A = A_0 e^{\ln(1+G)} = A_0(1+G)$, as it should.)

### Definition and derivation

Define the *staffing ratio* $r(t) = E(t)/\bigl(wA(t)\bigr)$: the fraction of the desired workforce that is actually on the payroll. Employees per aircraft equals $w\,r$. Our task is to find how $r$ evolves. Differentiate $r = E/(wA)$ with the quotient rule:

$$
\frac{dr}{dt} = \frac{1}{wA}\frac{dE}{dt} - \frac{E}{wA^2}\frac{dA}{dt}.
$$

The first term, by the equation for $E$, is $\dfrac{1}{wA}\cdot\dfrac{wA - E}{\tau_h} = \dfrac{1 - r}{\tau_h}$. In the second term, $E/(wA) = r$ and $\dfrac{1}{A}\dfrac{dA}{dt} = g$ for exponential growth, so the second term equals $r g$. Hence

$$
\frac{dr}{dt} = \frac{1 - r}{\tau_h} - g\,r = \frac{1}{\tau_h} - \Bigl(\frac{1}{\tau_h} + g\Bigr) r .
$$

This is a first-order linear equation in $r$ alone. Set $dr/dt = 0$ to find where it settles:

$$
r^\ast = \frac{1/\tau_h}{1/\tau_h + g} = \frac{1}{1 + g\,\tau_h}.
$$

Define $\lambda = \dfrac{1 + g\tau_h}{\tau_h}$. Then $dr/dt = \lambda\,(r^\ast - r)$, whose solution with $r(0) = r_0$ is

$$
r(t) = r^\ast + (r_0 - r^\ast)\,e^{-\lambda t}.
$$

(Verify by differentiating: $dr/dt = -\lambda(r_0 - r^\ast)e^{-\lambda t} = \lambda(r^\ast - r)$.) Three facts follow, and they are the point of the section:

1. **The firm never catches up.** For any steady growth $g > 0$ the long-run ratio is $r^\ast = 1/(1 + g\tau_h) < 1$. The shortfall does not vanish; it settles at a fixed fraction of the target. The gap is $1 - r^\ast = g\tau_h/(1 + g\tau_h)$, which grows with both the growth rate and the delay.
2. **The gap appears fast.** The time constant is $1/\lambda = \tau_h/(1 + g\tau_h)$, *shorter* than the hiring delay itself, because the target keeps running away.
3. **The faster you grow, the more thinly you are staffed**, for the same hiring machinery.

> **Worked example 13.4: staffing at 100 percent growth**
>
> Take $G = 100$ percent, so $g = \ln 2 = 0.6931$ per year, and assume (an illustrative assumption, not a course number) that recruiting and training take $\tau_h = 0.5$ year. Start fully staffed, $r_0 = 1$.
>
> The product $g\tau_h = 0.6931 \times 0.5 = 0.3466$, so $r^\ast = 1/1.3466 = 0.7426$. At the takeover target of $w = 55$ people per aircraft, the long-run staffing is $55 \times 0.7426 = 40.8$ people per aircraft, about 14 people per aircraft short.
>
> The rate of approach is $\lambda = 1.3466/0.5 = 2.693$ per year (time constant $0.371$ year, about 4.5 months). Hence $r(0.25) = 0.7426 + 0.2574\,e^{-0.673} = 0.8739$, $r(0.5) = 0.8096$, $r(1) = 0.7600$ and $r(2) = 0.7438$. After a year the ratio is within 0.02 of its limit (0.7600 against 0.7426), and after two years within 0.002.
>
> If the same work must be done with fewer people, hours per person scale by $1/r$. Starting from an assumed 40-hour week, the long-run workweek is $40/0.7426 = 53.9$ hours.
>
> Check by another route: the same equation at the slower pace $G = 25$ percent ($g = 0.2231$) gives $r^\ast = 1/(1 + 0.1116) = 0.8996$ and a week of $44.5$ hours, a much milder strain. The same hiring machine, run less hard, keeps staff at 90 percent of target.

The calculation shows how a *growth decision* (aircraft purchases at 100 percent a year) creates a *people problem* (a 35 percent heavier load, a loss of about a quarter of the needed staff) without anyone deciding to cut service. That is what Section 13.6 called the hinge of the diagram.

<!-- visual:f13-3 -->

Figure 13.3 plots $r(t)$ for three fleet growth rates, 25, 50 and 100 percent a year, with the same hiring delay of half a year. Notice that all three curves start at one and fall quickly, and all three flatten at a level below one, and that the faster-growing the fleet, the lower the plateau (0.90, 0.83, 0.74). The dotted line marks 0.95, a level that you might think of as "adequate staffing".

### A sustainable pace

How fast can the fleet grow while keeping staffing at, say, 95 percent of target in the long run? Solve $r^\ast \ge 0.95$ for $g$: $1/(1 + g\tau_h) \ge 0.95 \iff g\tau_h \le 1/0.95 - 1 = 0.05263$, so with $\tau_h = 0.5$ we need $g \le 0.1053$, which is $G = e^{0.1053} - 1 = 11.1$ percent per year. Under the assumed hiring delay, sustaining quality caps growth at about 11 percent a year, one tenth of Burr's plan. If the hiring delay is cut to a quarter of a year, the cap doubles to $g \le 0.2105$, that is $G = 23.4$ percent.

That is a sobering result, but it is a statement about *this* policy of hiring only after the fleet has been ordered. The next section shows how hiring in advance changes it.

### Hiring ahead

Suppose that, instead of aiming at $wA(t)$, the hiring rule aims at the fleet the airline will operate $T$ years from now, $wA(t+T) = wA(t)e^{gT}$. (Aircraft are ordered ahead of delivery, so that the future fleet is partly known; this is the supply-line idea of Chapter 9.) The same derivation then gives $r^\ast = e^{gT}/(1 + g\tau_h)$. The ratio equals one exactly when

$$
e^{gT} = 1 + g\tau_h \quad\Longleftrightarrow\quad T^\ast = \frac{\ln(1 + g\tau_h)}{g}.
$$

For $g = \ln 2$ and $\tau_h = 0.5$: $T^\ast = \ln(1.3466)/0.6931 = 0.2975/0.6931 = 0.4293$ years, which is $1.72$ quarters. So at 100 percent growth the company should be hiring for the fleet it will have about 1.7 quarters from now. Compare this with the hiring delay: it is slightly *less* than the delay (0.5 year), because $\ln(1 + x) < x$ for every $x > 0$ (Exercise 13.17 asks you to show this).

### The perception delay: why the damage is hidden

Customers do not respond to the actual staffing ratio. They respond to the *service quality they perceive*, and perception lags reality (Chapter 5, Section 5.4). Model it as a first-order delay with perception time $\tau_P$: perceived quality $Q$ follows actual quality $q$ as $dQ/dt = (q - Q)/\tau_P$. For the illustration take actual quality equal to the staffing ratio, $q = r$ (when $r \le 1$), with $Q(0) = 1$. Substituting $r(t) = r^\ast + (1 - r^\ast)e^{-\lambda t}$ and solving the linear equation gives, if $\lambda\tau_P \ne 1$,

$$
Q(t) = r^\ast + (1 - r^\ast)\,\frac{e^{-\lambda t} - \lambda\tau_P\, e^{-t/\tau_P}}{1 - \lambda\tau_P}.
$$

(Derivation sketch: write $y = Q - r^\ast$; then $y' = (1 - r^\ast)e^{-\lambda t}/\tau_P - y/\tau_P$. A particular solution is $c\,e^{-\lambda t}$ with $c = (1 - r^\ast)/(1 - \lambda\tau_P)$, and the homogeneous part $De^{-t/\tau_P}$ is fixed by $y(0) = 1 - r^\ast$.)

> **Worked example 13.5: the manager's blind year**
>
> Use the numbers of Example 13.4 ($r^\ast = 0.7426$, $\lambda = 2.693$) and assume (an illustration) a perception time $\tau_P = 1$ year, so $\lambda\tau_P = 2.693$ and $1 - \lambda\tau_P = -1.693$.
>
> At $t = 1$: $e^{-\lambda} = e^{-2.693} = 0.0676$ and $\lambda\tau_P e^{-1} = 2.693 \times 0.3679 = 0.9908$. The fraction is $(0.0676 - 0.9908)/(-1.693) = 0.5452$, so $Q(1) = 0.7426 + 0.2574 \times 0.5452 = 0.8829$. At $t = 2$: $Q(2) = 0.7973$. At $t = 0.5$: $Q(0.5) = 0.9514$.
>
> Now compare with the fleet. After one year the fleet has doubled ($e^{g} = 2$) and after two years it has quadrupled. So while perceived quality is still $0.88$, the *real* staffing ratio has already fallen to $0.76$ and the fleet is twice as large as when the problem began; when customers finally perceive $0.80$, the fleet is four times its starting size and the next doubling is under way.
>
> The lesson: the quality loop B2 "works" (quality does fall and demand eventually responds) but its signal arrives after several more rounds of growth. The correction is late enough to be violent.

<!-- visual:i13-1 -->

Use the interactive to experiment with the growth rate, the hiring delay, the perception delay and the hiring-ahead time. Set the growth rate to 100 percent and watch the staffing ratio fall within the first year while perceived quality is still high; then raise the hiring-ahead time to 0.43 years and watch the staffing ratio hold at one. Next, shorten the hiring delay and see how much less growth you need to give up.

### Assumptions and limits

This is a calculation, not a model of PE. Be clear about what it assumes. Growth is smooth and exponential; quality is proportional to staffing (it would be nonlinear in reality, as Chapter 11 explains for nonlinear effects); hiring never fails for lack of money; experience and morale effects are ignored. All delay values are invented. Within these limits, though, the conclusion is robust, because it does not depend on the values: *any* positive hiring delay combined with steady growth leaves the firm permanently understaffed, by the fraction $g\tau_h/(1 + g\tau_h)$.

## 13.8 Telling the story: how one loop overtook another

Step 8 asks for an account of the rise and fall *in terms of loops*, written for a senior manager. Here is the structure of such an account, using the diagram of Figure 13.2. It is my hypothesis, to be tested against your simulator runs, and it uses the course's logic: a shift of loop dominance (Chapter 5, Section 5.6; the S-shaped growth of Chapter 10 is the simplest example).

**The rise.** PE enters with fares far below the competitors' and a quality target above theirs. Passengers fill the planes. Loop R1 (profit buys aircraft) and loop R2 (revenue funds marketing) both run: more aircraft carry more passengers, and each passenger pays. Every arrow on those loops is a plus, so growth feeds on itself. Meanwhile the balancing loops are weak. Load factor stays high (B1 is dormant), staff are easily recruited when the company is small, and hiring keeps pace (B3 works), so employees per aircraft stay near 55 and quality stays high. The company looks as if nothing can stop it.

**The turn.** The fleet doubles each year. By Section 13.7, hiring cannot keep up, and employees per aircraft fall. This feeds the chain on the left of the diagram: a longer workweek, and, with the turnover link, more departures, so that R3 begins to feed itself. Actual service quality falls. But the loop B2 has a perception delay, and customers still believe PE is excellent. The firm, seeing full planes, interprets this as a green light for more growth. This is the key moment: *the signal that should slow growth (falling quality) is delayed; the signal that speeds it up (load factor and profit) is immediate.*

**The collapse.** When perceived quality finally falls, demand weakens. Now a load factor that was supported by an excellent reputation drops (B1 acts, but with a fleet that has been bought for much higher demand). Profit falls. A reinforcing loop does not care about direction: R1 and R2, which drove the growth, now run *backwards*. Less profit means fewer purchases and less hiring; less revenue means less marketing; fewer passengers means less revenue. Meanwhile R3 keeps pushing out staff. The same loops, with the same signs, are now vicious cycles. Within a short time the company that was growing fastest in its industry is losing money fast, with a large fleet and a falling workforce.

<!-- visual:f13-4 -->

Figure 13.4 draws this as a *loop dominance map*: a band for each loop, thick where the loop dominates the behaviour and thin where it is weak. Read it from left to right, noticing that the shift from the growth loops to the limiting loops occurs in the middle, and that the same reinforcing loops appear again at the right, with the opposite effect.

### Thin margins make the shift fatal

One more ingredient makes collapse fast. A low-fare strategy leaves little room for error. **Beyond the course**: here is a worked illustration with *assumed* costs (the course gives the fare, \$0.09 per seat-mile, but not PE's cost per seat-mile).

> **Worked example 13.6: break-even load factor**
>
> Revenue per available seat-mile is $\text{fare} \times \text{load factor}$. Suppose (assumption) the cost per available seat-mile is \$0.065. Profit per seat-mile at fare $f = 0.09$ and load factor $L$ is $0.09L - 0.065$. It is zero at $L = 0.065/0.09 = 0.7222$: the *break-even load factor* is 72.2 percent.
>
> At $L = 0.75$: profit $= 0.09 \times 0.75 - 0.065 = +0.0025$ per seat-mile, a margin of $0.0025/0.0675 = 3.7$ percent of revenue. At $L = 0.65$ (ten points lower): profit $= 0.0585 - 0.065 = -0.0065$, a loss of $11.1$ percent of revenue.
>
> A fall in load factor from 75 to 65 percent, which is a loss of about 13 percent of the passengers, therefore turns a small profit into a large loss. At \$0.10 the break-even load factor is 65 percent: a one-cent fare increase would have removed the loss at 65 percent load factor, but only if customers did not leave because of it.

The numbers are invented, but the structure is general. The lower the fare relative to cost, the higher the break-even load factor (cost divided by fare) and the closer it sits to the load factor actually achieved, so the more a modest drop in demand (caused, say, by degraded quality) matters. In the language of the diagram, a thin margin makes the link Load factor → Profit very steep, and makes loop B1 act like a cliff rather than a gentle slope.

### Internal or external, again

Now we can say what the course's question requires. In this hypothesis, the *trigger* of the collapse is the airline's own policy: growth faster than people could be hired, in a firm whose advantage rested on people. A competitor's response or a recession might make the fall faster, and the assignment leaves open that external changes mattered, but the loops that turn growth into collapse are in the firm. That is a hypothesis that your flight-simulator experiments can confirm (a run with the same environment and slower, staffed growth should survive) or refute (if it does not). The assignment is clear that the simulator, not the author, is the judge.

## 13.9 Designing policies for sustainable success

Step 9 turns you into the CEO in 1981 and asks what policies you would propose. It sets a demanding standard: **be specific**. The assignment's example is the key to the whole section: "I would maintain service quality" is *not* a policy but a goal. A policy is a rule that links information to action: *when X is observed, do Y.* If you want to keep service quality high, say what steps and procedures you would adopt to ensure it. And then explain why the policy works by pointing at your diagram (that is, in terms of feedback structure), and say whether the real founder could have followed it and what would have stood in the way.

A useful test for any proposal: does it name (1) an observable *signal*, (2) a *rule*, and (3) the *link or loop* in the diagram that it changes? Here are four policies that follow from the structure above. They are my own proposals, the kind of answer the assignment asks for, and not the course's official answer.

| Policy (a rule) | Loop or link it acts on | Why it should work |
|---|---|---|
| **Gate purchases on staffing.** Order no aircraft in a quarter unless employees per aircraft was at least 95 percent of target (52.25 of 55) in the last quarter. | Adds a positive link from employees per aircraft to aircraft purchases. With Aircraft purchases → Aircraft (+) and Aircraft → Employees per aircraft (−) it closes a new balancing loop (call it B4): a fast, in-house version of B2's brake. | The signal (staffing ratio) is measured in-house and arrives immediately, unlike perceived quality. |
| **Hire ahead.** Set the hiring target as 55 times the fleet expected in about 1.7 quarters (Section 13.7), not the fleet now. | Shortens the effective delay in B3. | With the assumed lags, restores the staffing ratio to one at 100 percent growth. |
| **Cap growth by hiring capacity.** Set the fleet growth plan at the rate the training pipeline can supply, for example about 11 percent a year under a half-year hiring delay (Section 13.7), and raise it only as the delay is shortened by investing in training. | Moves the policy from "growth goal" to "growth limited by the slowest loop". | Growth then never outruns the people the firm's strategy depends on. |
| **Tie marketing to quality and load.** Reduce the marketing share when load factor is already above target or perceived quality is below target. | Cuts the strength of R2 when R2 would only bring in more customers for a degraded service. | Prevents the firm from selling the product it can no longer deliver. |

A fifth lever concerns *fares and scope* and calls for care. Raising the fare in the early, high-load period would raise the margin and slow the buildup of demand; it raises the break-even buffer of Example 13.6. But it dilutes the founding promise of the lowest fares. Whether this is the right trade is exactly what the simulator can test: change *only* the fare, replay, and compare cumulative profit and market value.

### Could Burr have done it?

The assignment's last question is a real management question: what implementation issues arise? The extracted course text does not answer it, but the structure suggests where to look. Slower growth means a smaller firm for longer; a company that espoused ownership by its employees, and counted growth in its aim to become "a major airline within two to three years", would have had to ask its owners to accept a smaller, slower plan. The fares that gave PE its advantage rested on a hub at an under-used airport and low wages: both are advantages that grow harder to keep as a firm grows. Also, a rule such as "no aircraft unless staffed" will sometimes mean leaving a profitable route to a competitor. Each of these is a trade-off between present opportunity and long-run survival, the characteristic trade-off of a growth strategy, and it is the sort of discussion the assignment wants in your report.

> **Worked example 13.7: a purchase-gating rule in action**
>
> Quarter by quarter, the rule is: buy aircraft only if employees per aircraft $\ge 0.95 \times 55 = 52.25$. In this example (and Exercise 14) we apply it conservatively, to the fleet *after* the purchase: the new fleet must already be staffed to 52.25 per aircraft.
>
> Suppose at the start of a quarter the fleet is $A = 12$ aircraft and employees $E = 600$. The ratio is $600/12 = 50.0 < 52.25$, so the rule says *no purchase*: hiring must come first.
>
> How many employees are needed to buy two more aircraft (so that the fleet would be 14 and the post-purchase ratio still 52.25)? We need $E \ge 52.25 \times 14 = 731.5$, so 732 employees, 132 more than now. At the half-year hiring delay of Section 13.7 the training pipeline, not the money, decides how fast the fleet grows. This is exactly the point of the policy: growth is paced by the slowest part of the system.

## 13.10 Lessons for rapid-growth startups

The assignment closes with a question beyond the case: what lessons do the rise and fall hold for rapid-growth startups today? Here are five lessons that follow from the loops above, each stated with its limits.

1. **Strategy is a bet on feedback loops, and the bet includes the loops that limit you.** PE's early strategy activated R1 and R2 powerfully. A strategy should name the balancing loop that will stop it, and say when.
2. **Success contains the seeds of the limit.** The same growth that brought success reduced staffing per aircraft. In general, a resource on which the strategy rests (here, well-staffed, motivated people) must grow as fast as the strategy does.
3. **Delays hide the harm.** Customers' perception of quality lags the real thing, so the market tells you the truth late. Build *internal* indicators that arrive early (staffing ratio, workweek, turnover) and tie decisions to them.
4. **Thin margins remove the shock absorbers.** A lowest-fare strategy needs a high load factor to break even; keep a margin of safety.
5. **Fast experiments beat slow arguments.** The best part of the assignment is the flight simulator: you may play many games, change one thing at a time, and learn from bankruptcies. Real startups cannot replay, but they can build small models, and they can run small, reversible experiments before committing the whole firm.

Each lesson has limits. Not every fast-growing firm depends on staffing the way an airline does; some are limited by supply, by regulation or by cash, and their loops differ. The method carries over (variables, reference modes, loops, delays, policy rules); the particular diagram does not.

## 13.11 Exercises

1. **(Concept)** The assignment says "I would maintain service quality" is a goal and not a policy. Rewrite it as a policy by giving (a) an observable signal, (b) a rule that links the signal to a decision, and (c) the link or loop of Figure 13.2 that the rule changes.
2. **(Computation)** A student plans fleet growth of 50 percent a year from the 3 aircraft of the takeover, with 55 employees per aircraft. Find the quarterly growth factor, the fleet after eight quarters, and the number of employees the plan implies then.
3. **(Computation)** Extend Worked example 13.2 to year 5 under 100 percent growth. Find the fleet, the workforce, the people hired during year 5 (assuming nobody leaves), the average hired per quarter, and how many times larger that quarterly figure is than the 165 employees of the takeover.
4. **(Concept)** Classify each loop as reinforcing or balancing by counting negative links, using the signs of Section 13.6. (a) Revenue → Marketing spending → Passengers carried → Revenue. (b) Aircraft → Load factor → Profit → Aircraft purchases → Aircraft. (c) Employees per aircraft → Hiring → Employees → Employees per aircraft. (d) Workweek → Turnover → Employees → Employees per aircraft → Workweek.
5. **(Concept)** A student draws one graph with the fleet (aircraft) and the PE fare (\$/seat-mile) on the same axis, a second graph with the PE fare and the competitor fare, and describes the fleet as rising while employees *per aircraft* stays at 55 and the number of employees stays flat. Which of these violate the conventions of Section 13.5, and why?
6. **(Computation)** A competitor cuts its fare from \$0.16 to \$0.12 per seat-mile. By what percent is PE's \$0.09 fare now below the competitor's? What PE fare would restore the original gap of 43.75 percent?
7. **(Computation)** Fleet growth is 60 percent a year and the hiring delay is 0.25 year. Find $g$, the long-run staffing ratio $r^\ast$, and the long-run employees per aircraft for $w = 55$.
8. **(Computation)** What is the maximum annual fleet growth for which the long-run staffing ratio is at least 0.90, (a) with a hiring delay of 0.5 year and (b) with a delay of 0.25 year?
9. **(Computation)** For 80 percent growth and a hiring delay of half a year, find the hiring-ahead time $T^\ast$ in years and in quarters, and check that the staffing ratio becomes 1.
10. **(Computation)** Using the closed form for $Q(t)$ from Section 13.7 with $G = 100$ percent, $\tau_h = 0.5$ year and a *shorter* perception time $\tau_P = 0.5$ year, find $Q(1)$ and compare it with the value 0.8829 for $\tau_P = 1$. What does faster perception change?
11. **(Derivation)** Under steady exponential growth of the workforce at rate $g$ and no turnover, show that the fraction of the workforce that was hired during the last year is $1 - e^{-g}$. Evaluate it for fleet growth of 100, 80 and 25 percent a year.
12. **(Application)** Suppose the fare is \$0.10, cost per seat-mile \$0.07 (illustrative). Find the break-even load factor, and the profit per seat-mile and margin at load factors 0.80 and 0.65. At 0.65, what fare would break even?
13. **(Concept)** Design a controlled experiment in the simulator to decide whether the Burr strategy's failure was caused by its growth rate, and say what result would count against your hypothesis. What must you check in the simulator's documentation first?
14. **(Application)** Under the purchase-gating rule of Example 13.7 (employees per aircraft at least 52.25), a fleet has 20 aircraft and 1000 employees. May it buy aircraft? How many employees are needed to buy 3 more, and how many must be hired?
15. **(Concept)** In the collapse phase loops R1 and R2 "run backwards". Explain why a reinforcing loop can produce decline as well as growth, and illustrate with marketing at 10 percent of revenue when revenue falls from 120 to 90 (million dollars a quarter).
16. **(Application)** **Beyond the course.** A delivery startup grows its fleet of couriers 150 percent a year, and recruiting and training a courier takes 3 months. Find the long-run staffing ratio, the weekly hours if a fully staffed week is 40 hours, and the hiring-ahead time. Propose one policy, with signal, rule and loop.
17. **(Proof)** Show that the hiring-ahead time $T^\ast = \ln(1 + g\tau_h)/g$ is always less than $\tau_h$, and find its limit as $g \to 0$. Interpret both facts.

### Solutions

> **Solution 13.1**
>
> A model answer. (a) Signal: employees per aircraft, measured each quarter, with target 55. (b) Rule: order new aircraft only if the ratio was at least 95 percent of target (52.25) in the last quarter, and set hiring to aim at the fleet expected in about 1.7 quarters. (c) The rule adds a positive link from the staffing ratio to aircraft purchases; with Aircraft purchases → Aircraft (+) and Aircraft → Employees per aircraft (−) this closes a fast balancing loop (one negative link) around the staffing ratio, and the hire-ahead rule shortens the delay of loop B3. Without a signal, a rule and a loop it acts on, the sentence stays a wish.

> **Solution 13.2**
>
> The quarterly factor is $1.5^{1/4}$: $\sqrt{1.5} = 1.2247$, $\sqrt{1.2247} = 1.1067$. After eight quarters (two years) the fleet is $3 \times 1.5^2 = 6.75$ aircraft, and the implied workforce is $55 \times 6.75 = 371.25$, about 371 employees. Check: $1.1067^8 = 2.25 = 1.5^2$.

> **Solution 13.3**
>
> At the end of year 5 the fleet is $3 \times 2^5 = 96$ aircraft and the workforce $55 \times 96 = 5280$. At the end of year 4 it was $2640$, so $5280 - 2640 = 2640$ people were hired during year 5, an average of $660$ per quarter. That is $660/165 = 4$ times the entire company at takeover, hired every quarter. (Check: the fraction hired in the year is $2640/5280 = 1/2$.)

> **Solution 13.4**
>
> (a) Three positive links (Revenue to Marketing, Marketing to Passengers, Passengers to Revenue) and no negative: reinforcing. (b) One negative link (Aircraft to Load factor): balancing. (c) One negative link (Employees per aircraft to Hiring): balancing. (d) The links are Workweek to Turnover (plus), Turnover to Employees (minus), Employees to Employees per aircraft (plus) and Employees per aircraft to Workweek (minus). That is two negatives, an even number: reinforcing.

> **Solution 13.5**
>
> Fleet (aircraft) and fare (\$/seat-mile) have different units, so they belong on separate graphs; the combination is not an explicit relationship such as revenue against cost. The second graph is correct: both fares are in \$/seat-mile and the comparison is the point. The third description is inconsistent: if the fleet rises and employees *per aircraft* stays at 55, the number of employees must rise in proportion ($E = 55A$), not stay flat. Either employees per aircraft must fall or employees must rise.

> **Solution 13.6**
>
> The gap is $1 - 0.09/0.12 = 1 - 0.75 = 0.25$, so PE is now 25 percent below, down from 43.75 percent. To restore the gap, PE's fare $f$ must satisfy $f = 0.12 \times (1 - 0.4375) = 0.12 \times 0.5625 = 0.0675$. The competitor's cut forces PE either to accept a smaller price advantage or to cut its own fare by 25 percent, a squeeze on a thin margin.

> **Solution 13.7**
>
> $g = \ln 1.6 = 0.4700$. Then $g\tau_h = 0.4700 \times 0.25 = 0.1175$ and $r^\ast = 1/1.1175 = 0.8949$. Employees per aircraft $= 55 \times 0.8949 = 49.2$. Check: $0.8949 \times 1.1175 = 1.000$.

> **Solution 13.8**
>
> We need $1/(1 + g\tau_h) \ge 0.90$, that is $g\tau_h \le 1/0.9 - 1 = 0.1111$. (a) $\tau_h = 0.5$: $g \le 0.2222$, so $G = e^{0.2222} - 1 = 0.249$, about 24.9 percent a year. (b) $\tau_h = 0.25$: $g \le 0.4444$, $G = e^{0.4444} - 1 = 0.560$, about 56.0 percent a year. Halving the hiring delay more than doubles the sustainable growth rate, because $G$ grows faster than $g$.

> **Solution 13.9**
>
> $g = \ln 1.8 = 0.5878$, $g\tau_h = 0.2939$, $T^\ast = \ln(1.2939)/0.5878 = 0.2577/0.5878 = 0.4383$ years $= 1.753$ quarters (the last digit uses unrounded values). Check: $e^{gT^\ast} = e^{0.2577} = 1.2939 = 1 + g\tau_h$, so $r^\ast = e^{gT^\ast}/(1 + g\tau_h) = 1$.

> **Solution 13.10**
>
> From Example 13.4: $r^\ast = 0.7426$, $\lambda = 2.6931$. With $\tau_P = 0.5$: $\lambda\tau_P = 1.3466$, $1 - \lambda\tau_P = -0.3466$. At $t = 1$: $e^{-\lambda} = 0.06764$ and $\lambda\tau_P e^{-t/\tau_P} = 1.3466 \times e^{-2} = 1.3466 \times 0.13534 = 0.18225$. Then $(0.06764 - 0.18225)/(-0.3466) = 0.3307$ and $Q(1) = 0.7426 + 0.2574 \times 0.3307 = 0.8277$. With $\tau_P = 1$ it was 0.8829. Faster perception makes perceived quality fall sooner (0.828 against 0.883 after a year), so the brake B2 acts earlier and the fleet has less time to grow before the market responds.

> **Solution 13.11**
>
> With no turnover, the workforce is $E(t) = E_0 e^{gt}$. People hired during the last year are those on the payroll now but not a year ago: $E(t) - E(t-1) = E(t)(1 - e^{-g})$. So the fraction is $1 - e^{-g}$. With $g = \ln(1 + G)$, $e^{-g} = 1/(1+G)$, so the fraction is $G/(1+G)$: for $G = 1$: $0.5$; for $G = 0.8$: $0.8/1.8 = 0.444$; for $G = 0.25$: $0.25/1.25 = 0.2$. At 100 percent growth, half of the staff are in their first year.

> **Solution 13.12**
>
> Break-even load factor $= 0.07/0.10 = 0.70$. At $L = 0.80$: profit $= 0.10 \times 0.80 - 0.07 = +0.01$ per seat-mile; revenue $0.08$, margin $0.01/0.08 = 12.5$ percent. At $L = 0.65$: profit $= 0.065 - 0.07 = -0.005$; revenue $0.065$, margin $-0.005/0.065 = -7.7$ percent. To break even at 0.65: fare $= 0.07/0.65 = 0.1077$, a rise of 7.7 percent.

> **Solution 13.13**
>
> First read the simulator's Help documentation to see what the micro-world assumes about competitors and demand, so you know what is held fixed. Then run the Burr strategy as a baseline, and run a second game that changes only the fleet growth rate (say from 100 to 25 percent a year) with hiring at the same 55 employees per aircraft and everything else identical. Record cumulative profit, market value, employees per aircraft and perceived service quality. The hypothesis "growth rate caused the collapse" is supported if the slower run survives to year 10 and keeps quality high. It is weakened if the slow run also fails (then something else, such as price or scope, is responsible), and a further one-change-at-a-time run on fares or marketing should be done.

> **Solution 13.14**
>
> The ratio is $1000/20 = 50 < 52.25$, so no purchases are allowed. For a fleet of 23 the requirement is $E \ge 52.25 \times 23 = 1201.75$, so 1202 employees, which means $1202 - 1000 = 202$ more.

> **Solution 13.15**
>
> A reinforcing loop amplifies whatever change enters it; it does not decide the direction. Starting from a fall in revenue, Revenue to Marketing (+) lowers marketing, Marketing to Passengers (+) lowers passengers, and Passengers to Revenue (+) lowers revenue again: the loop pushes further down. Numerically, marketing at 10 percent of revenue is $12$ when revenue is 120 and $9$ when revenue is 90, so marketing falls by 3 million dollars a quarter just as demand needs support. Growth and collapse are the two faces of the same loop; what changes is the sign of the initial disturbance, and whether a balancing loop is strong enough to resist it.

> **Solution 13.16**
>
> $g = \ln 2.5 = 0.9163$, $g\tau_h = 0.9163 \times 0.25 = 0.2291$, $r^\ast = 1/1.2291 = 0.8136$. Weekly hours $= 40/0.8136 = 49.2$. Hiring-ahead time $T^\ast = \ln(1.2291)/0.9163 = 0.2063/0.9163 = 0.2251$ years $= 0.90$ quarter (about 11.7 weeks). Policy (model): signal, couriers per 100 daily deliveries scheduled; rule, accept new city launches only if the ratio was at least 95 percent of target last month, and start recruiting for each launch about 11 weeks before its launch date; loop, the rule adds a positive link from the staffing ratio to expansion, closing a fast balancing loop (one negative link) like the one in Solution 13.1.

> **Solution 13.17**
>
> For $x > 0$, $\ln(1 + x) < x$ (the logarithm lies below its tangent line $y = x$ at 0, by concavity). Take $x = g\tau_h$: $\ln(1 + g\tau_h) < g\tau_h$, and dividing by $g > 0$: $T^\ast < \tau_h$. For the limit, $\ln(1 + x) = x - x^2/2 + \cdots$, so $T^\ast = \tau_h - g\tau_h^2/2 + \cdots \to \tau_h$ as $g \to 0$. Interpretation: in steady state $E = wA/(1 + g\tau_h) = wA(t - T^\ast)$, so the first-order delay makes the workforce trail the fleet by exactly $T^\ast$ years, and hiring $T^\ast$ ahead cancels the lag. For slow growth (a nearly straight-line target) the effective lag is almost the whole delay $\tau_h$; for exponential growth the target is steeper, so the effective lag is somewhat shorter. (At exactly $g = 0$ no lead is needed since the target does not move; the limit describes the lead as growth becomes small but positive.) Numerically for $g = \ln 2$, $\tau_h = 0.5$: $T^\ast = 0.4293 < 0.5$.

## 13.12 Summary

The People Express case integrates the course. Its procedure is: fly the real strategy first, then change one thing at a time; pick about ten variables that can be graphed; sketch reference modes with a consistent time horizon and a rationale for each feature; draw a one-page causal loop diagram with polarity on every link and named loops; tell the story in terms of the loops that dominated at each stage; and propose *policies*, rules that link a signal to an action, rather than goals.

In the structure proposed here, growth loops (profit buys aircraft; revenue funds marketing) drove the success, while a set of balancing loops, whose signals arrive late (perceived quality) or are weak while the firm is small (load factor, hiring), eventually took over. The same reinforcing loops then run backwards. A small calculation shows the mechanism that connects growth to quality: with fleet growth rate $g$ and hiring delay $\tau_h$, the long-run staffing ratio is $1/(1 + g\tau_h)$, never one.

- Name the signal, rule and loop for every policy; "maintain quality" is a goal.
- Reinforcing loops produce collapse as well as growth; dominance shifts as delays play out.
- Steady growth with a hiring delay leaves the firm permanently understaffed by the fraction $g\tau_h/(1 + g\tau_h)$.
- Hiring about $\ln(1 + g\tau_h)/g$ years ahead of the fleet restores full staffing in this simple model.
- A thin margin turns a modest loss of demand into a large loss of profit: break-even load factor = cost per seat-mile / fare.
- Vary one thing at a time, and check what the simulator assumes before calling a failure internal.

## Sources

- MIT OpenCourseWare, 15.871 Introduction to System Dynamics, Fall 2013 (https://ocw.mit.edu/courses/15-871-introduction-to-system-dynamics-fall-2013/): Assignment 5, "Integrating Systems Thinking and Strategy (People Express)": the People Express background, the problem statement, the five decisions, the strategy record sheet and initial positioning, the procedure for flying the company and the analysis steps 5 to 9, and the submission guidelines.
- Recitation 5, "People Express Flight Simulation" (slides): agenda and deliverables, the structure of the simulator, the takeover position (3 aircraft, 165 employees), the Don Burr strategy, the helpful hints, and the reminders on reference modes and causal loop diagrams (which cite chapter 5 of Sterman, Business Dynamics).
- Supplementary and author-created: the variable list, the causal loop diagram and its loops, the reference-mode sketches, the staffing-lag and perception-delay calculation, the break-even example, the policy table and all exercise numbers are the author's own constructions, not course answers. The extracted course text contains no simulator output and no answer key; the real-world facts used are only those stated in Assignment 5 (dates, fares, rankings, revenue run-rate, sale to Texas Air). Exercises 13 and 16 and the examples marked "Beyond the course" go beyond the course; Exercise 13 adapts the assignment's experimental hints.
