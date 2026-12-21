## Four books, four equations

The books in this article's source collection are not academic. They are popular guides to building wealth and
business, written by an entrepreneur who sold an internet company (MJ DeMarco's *The Millionaire Fastlane*, 2011), a
marketer of offers (Alex Hormozi's *$100M Offers*, 2021), an early employee of Facebook and founder of AppSumo (Noah
Kagan's *Million Dollar Weekend*, 2024, with a short companion "lost chapter") and an anthology of a Silicon Valley
investor's sayings (Eric Jorgenson's *The Almanack of Naval Ravikant*, 2020). Jorgenson warns that "Not all sources are
primary", so Naval's words here are quoted as Jorgenson compiled them.

What makes them interesting for a mathematical article is that each author, sooner or later, writes down an equation.
DeMarco writes two, one for the ordinary path to wealth and one for his alternative. Hormozi writes a "Value Equation"
for what makes an offer attractive. Kagan, less formally, gives a rule with a number in it: quit your job when your new
business covers your "Freedom Number". And Naval Ravikant reduces a career to a claim about compounding: "All the
returns in life, whether in wealth, relationships, or knowledge, come from compound interest" (Jorgenson 2020).

This article takes those equations at their word. It writes them out precisely, tests them with numbers and adds what
they leave out. The thesis is this:

> Getting ahead depends less on how much you earn this year than on the *shape* of the function your income follows.
> A wage is capped by hours. Savings compound, but slowly. A business scales with units sold, skills accumulate with
> practice, and trust grows with repetition. Each escape from the cap of hours is real, and the authors are right to
> point to it. Each also carries costs the slogans omit: fixed costs, unpaid hours, the probability of failure,
> diminishing returns and depreciation. The mathematics of getting ahead is the mathematics of those trade-offs.

<!-- visual:income-shapes-diagram -->

A warning before we start. These books are written by people for whom their methods worked, and survivors write more
books than those who failed. The collection contains no measured failure rates. Its only figure, DeMarco's "90% of all
new businesses fail after five years", is unsourced and used rhetorically. Its success stories lack denominators: Kagan
reports that "everyone who followed the process eventually launched a profitable side hustle or business", yet also that
"for every Michael, Jennifer, and Daniel, there were a thousand wantrepreneurs" who never got started, and that his first
group of beta testers "practically made ZERO progress". Every probability in this article is therefore an *input* you
choose, not a measured rate, and every model is a tool for thinking, not a forecast of anyone's outcome.

## Part I — The cage of hours

### Intrinsic value

DeMarco calls the price of your time *intrinsic value*: "the value of your time set by the marketplace and is measured
in units of time, either hourly or yearly." Its ceiling is physical: "there are only 24 hours in the day", and "Logically,
the real upper limit is 8 to 12 hours per day." Income from a job is

$$
\text{income} = w \times h, \qquad h \le \bar h, \qquad \text{(Equation 1)}
$$

where $w$ is the hourly value and $h$ the hours sold, at most some ceiling $\bar h$. Equation 1 is linear in hours and
capped. To double income you must double the rate, because doubling the hours is usually impossible.

### The slow lane, made explicit

DeMarco's version of the conventional plan adds savings: "WEALTH = (Time X Hourly or Salaried Value) + Invested Sum X
(1 + Yield)time". Written properly, saving an amount $s$ at the end of each year for $T$ years at a yield $y$, plus an
initial sum $S_0$, gives

$$
W_T = S_0 (1+y)^T + s\,\frac{(1+y)^T - 1}{y}, \qquad W_T^{\text{real}} = \frac{W_T}{(1+\pi)^T}, \qquad \text{(Equation 2)}
$$

where $\pi$ is inflation, which converts future money into today's purchasing power.

DeMarco attacks the plan by its favourite example: "A Slowlane guru preaches that a $10,000 investment grown at 15% will
be worth over $2.5 million dollars in 40 years!!!" Equation 2 confirms the arithmetic: about 2,678,635. He then lists what
the guru omits: "a 15% return year-after-year is impossible unless you invest with Bernie Madoff or Charles Ponzi", and
"your $2.5 million will likely be worth $250,000 in today's dollars". With 6 percent inflation, Equation 2 gives about
260,423 in today's money, close to his figure.

His criticism is fair, and it can be made sharper. At a more ordinary 7 percent nominal return, 10,000 becomes about
149,745 after 40 years. With 3 percent inflation that is about 45,905 in today's money. Saving 6,000 a year for 30
years at 6 percent produces about 474,349, or about 195,426 in today's money at 3 percent inflation. That is a real and
valuable sum, and it is the main route to retirement wealth for most employees (the subject of Article 01 in this
series). But it arrives late, and it cannot be accelerated much, because the only levers are the saving rate, the yield
and time.

<!-- visual:slowlane-real-nominal-chart -->

## Part II — Escaping the cage: units times margin

### DeMarco's second equation

DeMarco's alternative is to stop selling hours and start selling units: "Wealth = Net Profit + Asset Value", with "Net
Profit = (Units Sold) X (Unit Profit)". The asset value is what someone would pay for the business, commonly a multiple
of its profit. Adding the fixed costs that every business carries makes the equation honest:

$$
\text{NP} = q\,m - F, \qquad \text{Wealth} = \text{NP} + k\cdot\text{NP} \;\; (\text{NP} > 0), \qquad q^* = \frac{F}{m}. \qquad \text{(Equation 3)}
$$

Here $q$ is units sold, $m$ the profit per unit, $F$ fixed costs, $k$ an earnings multiple and $q^*$ the break-even
volume. Take 5,000 units a year at 40 each, with fixed costs of 60,000: net profit is 140,000. At an (illustrative)
multiple of 3, the business is worth about 420,000, for total "wealth" of 560,000 in DeMarco's sense. The break-even
volume is 1,500 units. Sell 1,000 and the same business loses 20,000, and in this model a loss-making business earns no
multiple at all.

Units come whole, so thresholds need care. To reach a target profit $G$ you need $\lceil (F+G)/m \rceil$ units, and to
make a strictly positive profit $\lfloor F/m \rfloor + 1$: 1,500 units exactly break even, 1,501 make a profit. Kagan's
own arithmetic slips on exactly this. He needed "only 33 sales ($1,000 target profit/$30 profit)", but 33 sales at 30
bring 990; the target needs 34.

Two numbers in the example deserve suspicion. The first is the multiple: DeMarco reports that in his industry "multipliers
ranged from 2 to 6", and his own company later drew offers "ranging from $3.3 million to $7.9 million", so the multiple is
as uncertain as the volume. The second is the profit itself. If the owner works 2,000 hours a year that the market values
at 30 an hour, 60,000 of the 140,000 is a wage, not profit. A buyer who must hire a manager pays a multiple of the
remaining 80,000: about 240,000, not 420,000. DeMarco's own case makes the point. His Jillian "earns a $90,000-a-year
profit" but "could pay $60,000 to a general manager", and feels trapped because the business is really a job.

The equation does what DeMarco says. Its variables are not capped by the clock. But it also does something his slogans
skip. It has a *fixed-cost floor* below which the business destroys money, and its "unlimited" variables are uncertain.
A wage of 30 an hour is close to a contract. A unit volume of 5,000 is a forecast.

### Two levers, not one

DeMarco's own example rewards a careful reader. His internet company earned "approximately $4 for every Web site
conversion", and he writes: "If my unit profit moves from $4 to $4.50,I raise my income to $10,800 per day from
$8,000." The arithmetic does not hold for price alone. $8,000 a day at $4 a unit means 2,000 units. At $4.50, those
2,000 units bring $9,000, not $10,800. The figure of $10,800 requires 2,400 units a day, a 20 percent rise in volume on
top of the 12.5 percent rise in price. (His monthly gain of $84,000, thirty days of $2,800, follows from the $10,800
figure.) The lesson is not that DeMarco is careless. It is that revenue has *two* levers, and moving one usually moves the
other. A higher price normally loses some customers, so a business that raises prices *and* gains volume has done two
things, not one.

### The Commandment of Entry

DeMarco adds a warning that limits his own equation, and it is the most important economic idea in his book. "The
Commandment of Entry states that as entry barriers to any business road fall, or lessen, the effectiveness of that road
declines while competition in that field subsequently strengthens." Units sold are not chosen by the seller alone. If a
business is easy to start, others start it too, and they share the same customers.

Economists model this as *free entry*. Suppose a market buys $M$ units a year at a margin $m$, firms share it equally,
each pays fixed costs $F$, and getting in costs the equivalent of $e$ a year (licences, capital, skills, reputation). With
$n$ firms each earns $Mm/n - F$. Newcomers keep arriving while they would still earn at least $e$ (an entrant that would
exactly cover its cost of entry is assumed to enter), so the number of firms settles at

$$
n^* = \left\lfloor \frac{M\,m}{F + e} \right\rfloor, \qquad \text{profit per firm} \approx e. \qquad \text{(Equation 3b)}
$$

Take a market of 200,000 units a year at a margin of 40 (8,000,000 of contribution in total) and fixed costs of 60,000
per firm:

| Annual cost of entry | Firms in equilibrium | Units per firm | Profit per firm | Profit after the cost of entry |
|---|---|---|---|---|
| none | 133 | 1,504 | 150 | 150 |
| 100,000 | 50 | 4,000 | 100,000 | 0 |
| 500,000 | 14 | 14,286 | 511,429 | 11,429 |

Read the last column first. The barrier does not make entry profitable: in equilibrium each firm's profit just repays
what it cost to get in, so profit *after* the cost of entry is close to zero at every barrier height (what is left is
only the rounding of whole firms). A high barrier does not mean a business pays better to enter. What a barrier protects
is a *rent* for whoever crosses it more cheaply than others: a firm whose own cost of entry $c$ is below the market's $e$
keeps about $e - c$ a year. That is DeMarco's real advice. The eBay sellers and bloggers he describes made money while
entry was hard for others and easy for them, and "Exceptionality breaks the odds of entry". Naval's specific knowledge
(Part VII) is a way of lowering your own $c$. The example's 50 firms sit exactly on the entry boundary; under a strict
rule, an entrant that only breaks even stays out and the count is 49.

The model also holds the margin fixed, so it shows only volume being shared. Both authors describe the other channel.
DeMarco: "higher competition creates lower margins for the participants". Hormozi: the market "drives the price down
through competition until the margins are just enough to keep the lights on". A standard price-competition model shows
it. With linear demand and $n$ identical firms competing on quantities (Cournot), the margin is $A/(n+1)$, where $A$ is
the gap between the highest price any buyer would pay and the unit cost, and entry continues while profit covers $F + e$.
With $A = 80$, a demand slope of $10^{-4}$ and $F = 60{,}000$, no barrier admits 31 firms at a margin of 2.5 and a profit
of 2,500; a barrier of 100,000 admits 19 firms at a margin of 4.0 and a profit of 100,000, again exactly the cost of
entry. Lower barriers mean thinner margins, not just smaller shares.

With no barrier, entry continues until each firm barely covers its fixed costs. That is DeMarco's "traffic", "and where
there is traffic, there is no movement." This also resolves an apparent conflict inside the source collection. Kagan's
48-hour launch is a low-barrier *test*, and cheapness is exactly what a test needs (Part V). A low-barrier *business* is
another matter. Durable profit requires something others cannot copy quickly. Part VII argues that the most personal
barrier is a skill that is hard to learn, and Part VIII that trust built over repeated dealings is another.

### Operating leverage: the same lever, both ways

Fixed costs do something else that DeMarco does not mention: they make profit more volatile than sales. Differentiate
Equation 3 with respect to volume and express the result as an elasticity, the percentage change in profit for a 1
percent change in units sold:

$$
\text{DOL} = \frac{\%\,\Delta \text{NP}}{\%\,\Delta q} = \frac{q\,m}{q\,m - F}. \qquad \text{(Equation 3a)}
$$

This *degree of operating leverage* equals 1 when there are no fixed costs and grows without limit as the business
approaches break-even. At 5,000 units (the example above) it is about 1.43: a 10 percent fall in sales cuts profit by
about 14.3 percent. At 2,000 units it is 4, and at 1,600 units 16, so a 10 percent fall in sales then wipes out the profit of 4,000
entirely and leaves a loss of 2,400. Because profit is a straight line in volume, the multiplier holds exactly for large
changes too, not only small ones. At exactly 1,500 units the elasticity is undefined, because profit is zero. At 10,000
units it has fallen to about 1.18. The same fixed costs that make a large business so profitable make a small one
fragile. It gives Kagan's advice to keep the day job a second justification he does not state himself.

The corpus has its own example. In "The Lost Chapter" Kagan writes that AppSumo has had "months where we made $50,000 . .
. and months where we've made $500,000", against monthly expenses "at least $300,000". The same lever works through
price. Hormozi reports a client whose average ticket rose fivefold, from $300 to $1,500, while profit rose 38-fold, from
$1,000 to $38,000 a week: with costs nearly fixed, a rise in price falls almost entirely to profit. It is one selected
client, with no record of the cases where higher prices lost the customers.

<!-- visual:two-wealth-equations-calculator -->

## Part III — Leverage without permission

### Naval's taxonomy

Naval Ravikant's version of the same idea is a theory of leverage. "Fortunes require leverage. Business leverage comes
from capital, people, and products with no marginal cost of replication (code and media)." He divides these sharply.
"Capital and labor are permissioned leverage": someone must lend you money or agree to work for you. "Code and media
are permissionless leverage. They're the leverage behind the newly rich. You can create software and media that works
for you while you sleep." On labour he is dismissive: "Labor leverage will impress your parents, but don't waste your
life chasing it."

"No marginal cost of replication" has a precise meaning, and a simple model shows why it matters. Suppose a product
takes $B$ hours to build, earns a margin $m$ on each copy, and each copy needs $\tau$ hours of your time afterwards
(support, delivery, customisation). Your earnings per hour of work after selling $n$ copies are

$$
e(n) = \frac{n\,m}{B + n\,\tau}. \qquad \text{(Equation 4)}
$$

As $n$ grows, $e(n)$ approaches $m/\tau$. With any marginal time per copy, earnings per hour are capped, and you are
back in a version of the hours cage. Only when $\tau = 0$, Naval's "no marginal cost of replication", does $e(n)$ grow
without limit, in proportion to copies sold.

Take 500 hours to build and a margin of 20 a copy. If copies need no further time, 1,000 copies earn 40 an hour of total
work and 10,000 copies earn 400. If each copy needs half an hour, 1,000 copies earn 20 an hour and 10,000 copies about
36.36, approaching a ceiling of 40 that no volume can break. A service business and a software business can look
alike at a hundred customers (3.64 against 4.00 an hour). At a thousand, one earns twice the other; at a hundred
thousand, a hundred times.

Why does the ceiling appear? Divide the top and bottom of Equation 4 by $n$: $e(n) = m / (B/n + \tau)$. As copies grow,
the build hours per copy $B/n$ shrink toward zero, and what remains is $m/\tau$, the margin per hour of the work each copy
still needs. Only if $\tau = 0$ does the denominator keep shrinking:

| Copies sold | Earnings per hour, no time per copy | Earnings per hour, half an hour per copy |
|---|---|---|
| 100 | 4.00 | 3.64 |
| 1,000 | 40.00 | 20.00 |
| 10,000 | 400.00 | 36.36 |
| 100,000 | 4,000.00 | 39.60 |

At small volumes the two products are almost indistinguishable, which is why early-stage founders often cannot tell
which kind of business they have. In the calculator, set the time per copy to zero and raise the copies; then set it to a
few minutes and watch the curve flatten. The model cannot tell you whether a product truly needs no time per copy. Support,
updates and refunds usually take some, and the calculator shows how quickly even a little erodes the advantage.

There is a third kind of leverage in Naval's account, and it needs no copies at all: judgment applied to a large stake.
"Imagine someone comes along who demonstrably has slightly better judgment. They're right 85 percent of the time instead
of 75 percent. You will pay them $50 million, $100 million, $200 million, whatever it takes, because 10 percent better
judgment steering a $100 billion ship is very valuable." In model terms the value of an accuracy edge is roughly the edge
times the stake it steers, here 0.10 of each decision's consequences. The income escapes the cage of hours because the
stake, not the hours, is large; the condition is the word "demonstrably", which is a reputation built over time (Part
VIII).

<!-- visual:leverage-per-hour-calculator -->

## Part IV — Don't quit your day job

### The Freedom Number

Kagan's advice is the most practical in the collection, and the most cautious: "Don't quit your day job." Build a
business "in the early mornings, evenings, and weekends", and "Once you've validated an idea, and you're pulling in
enough to cover your minimum monthly expenses—aka the Freedom Number—then you can quit."

That rule hides three distinct quantities, and confusing them is the commonest error in side-business arithmetic:
*revenue* (money customers pay), *profit* (revenue minus the costs of producing it) and the *opportunity cost of your
time* (what those evenings would have earned elsewhere). A side project can grow revenue for years while paying its
owner less per hour than the job it is meant to replace.

A model makes the distinction precise. Suppose building the project takes 200 unpaid hours, your time is worth 30 an hour
in your job, the project then earns a monthly profit of 300 growing 10 percent a month, it takes 20 hours of your time
each month to run, and your Freedom Number is 3,000 a month. Then:

- The build hours cost 6,000 of forgone earnings before the first sale.
- Monthly profit first reaches 3,000 in month 26. By Kagan's rule, that is when you could quit.
- Cumulative profit first covers the opportunity cost of all the hours spent (building plus running) in month 21.
- After twelve months, cumulative profit is about 6,415 for 440 hours of work, about 14.58 an hour, *half* the wage of the job. After two years the effective rate has risen to about 39.04 an hour.

Slow the growth to 5 percent a month and freedom arrives in month 49. With no growth, never. And all of this assumes
the project works. If you think it has a 30 percent chance, the *expected* two-year profit is about 7,965 rather than
26,549. That is an average over outcomes. With a 70 percent chance of failure, the single most likely result is no
profit at all, and the hours spent unless failure is recognised early and the project stopped, which is the purpose of
Part V.

Kagan himself states the Freedom Number as a "monthly revenue goal", chosen as much to motivate as to decide: his own
was 3,000 a month. The quitting rule is safer if it is read more strictly than he writes it. Count profit, not revenue,
after the costs of running the business and after tax, and require it month after month rather than once. The model
above already uses profit; it does not use tax. If the 3,000 must be after a 25 percent tax, the business must earn
4,000 before tax, and freedom moves from month 26 to month 29. Two further costs are left out: employer benefits lost on
quitting, and the fact that quitting frees hours that could speed growth, which cuts the other way.

Naval's version of freedom is passive rather than active: "have so much money saved that your passive income (without you
lifting a finger) covers your burn rate". Capital needed is the annual burn divided by the yield: at an illustrative 4
percent, 36,000 a year of spending needs 900,000. Kagan's route replaces the job with a business that still needs you;
Naval's replaces it with capital that does not. His rule for the time in between is an "aspirational personal hourly
rate": outsource any task that costs less than it.

Kagan's other advice, keep the day job, follows from the same arithmetic. The job pays for the months in which the
business pays its owner less than the market would.

<!-- visual:freedom-number-calculator -->

## Part V — Test before you build

### Preselling as an option

Kagan's central technique is to sell before building: "Spend NO MONEY to quickly validate whether your idea is the real
deal (or not) by preselling it before you build it." Failure is welcome if it is cheap: "Can't get any real customers to
give you money? Awesome! We'll celebrate your victorious failure (that cost little time and no money)". The process is
"Repeat, fast and cheap, until it hits."

Decision theory explains why this works and puts a price on it. Suppose an idea works with probability $p$ and would then
earn a payoff $V$, building costs $B$, and a presale test costing $c$ reveals in advance whether the idea works. Without
the test, you build only if the expected value $pV - B$ is positive. With the test, you build only after a success:

$$
\text{EV}_{\text{test}} = -c + p\,\max(V - B,\, 0). \qquad \text{(Equation 5)}
$$

The test is worth $\text{EV}_{\text{test}} + c - \max(pV - B, 0)$, and it pays whenever that exceeds its cost. Take a
one-in-five chance, a payoff of 50,000 and a build cost of 20,000. Building blind has an expected value of −10,000, so
without a test you should not build. With a test costing 500, the expected value becomes 5,500, and the test is worth
6,000. If the chance were 60 percent, building blind would be worth 10,000, but testing first would be worth 17,500,
because the test saves the build cost in the 40 percent of cases that fail.

The model so far assumes a *perfect* test. Real presales are noisy: friends buy out of kindness, and good ideas can sell
badly in a weekend. Let a good idea pass the test with probability $s$ and a bad one with probability $f$. Building after
a pass is then worth

$$
\text{EV}_{\text{test}} = -c + p\,s\,(V - B) - (1-p)\,f\,B. \qquad \text{(Equation 5b)}
$$

With the example's numbers, a test that catches 80 percent of good ideas but also passes 30 percent of bad ones is worth
nothing: building after a pass breaks even, and the expected value with the test is −500, its own cost. Cut the false
passes to 10 percent and the test is worth 3,200. Kagan's rule that "your first customer is a friend, the second
customer is someone in your family, but your third customer is HARD" is, in this light, a way of cutting $f$: the
stranger is the customer who will not buy out of kindness.

### Repeat until it hits

Repetition compounds the advantage. If each idea independently has a one-in-five chance, the chance that at least one of
five works is $1 - 0.8^5 \approx 67.2\%$, and of ten, about 89.3 percent. On average the first success arrives on the fifth
try. Cheap tests turn a low hit rate into a high chance of *some* hit. Note the strong assumptions: ideas are not really
independent, and the hit rate is unknown. Kagan's own illustration of speed is AppSumo: "Total time to build AppSumo.com: 48 hours."

### Expected is not guaranteed

Hormozi opens his book with a quotation from Jeff Bezos: "Given a 10 percent chance of a 100 times payoff, you should take
that bet every time. But you're still going to be wrong nine times out of ten". Both halves are arithmetic. The bet is
worth ten times its stake on average. Yet the chance of no hit in five such bets is $0.9^5 \approx 0.59$, so most people
who make only five lose everything they staked. When payoffs are this skewed, the average outcome and the likely outcome
are far apart. Only bets cheap enough to survive many times let anyone play long enough for the average to matter, which
is the real case for cheap tests.

### Getting paid first

Preselling has a second advantage that is easy to miss: it reverses the timing of cash. A conventional small business
pays for its inputs before customers pay for its output. The gap is measured by the *cash conversion cycle*:

$$
\text{CCC} = \text{days of inventory} + \text{days to collect from customers} - \text{days to pay suppliers}. \qquad \text{(Equation 5a)}
$$

When the cycle is positive, the owner must finance it. A business that holds stock for 30 days, waits 45 days for
customers to pay and pays suppliers in 30 days has a cycle of 45 days. With costs of 500 a day, that ties up 22,500 of
working capital, even if every sale is profitable. This is how growing businesses run out of cash while reporting a
profit: each new sale needs more working capital before it pays.

A presale turns the receivable negative. Customers pay *before* the product exists. With customers paying 30 days ahead
and no inventory, the cycle is −30 days (assuming suppliers are paid on delivery), and at 500 a day the customers are
financing 15,000 of the business. That money is owed back if the product is not delivered, and consumer rules on
pre-orders and refunds vary by jurisdiction. Kagan's
advice to "Spend NO MONEY" before validating is, in this light, also advice about cash flow. A business funded by its
customers can grow without its owner's savings, and without a bank.

<!-- visual:cash-cycle-calculator -->

<!-- visual:presell-calculator -->

## Part VI — A value equation, read carefully

Hormozi's "Value Equation" is the most quoted formula in the collection. In his diagram the value of an offer has two
drivers on top and two on the bottom: "Two of the drivers (on top), you will seek to increase. The other two (on the
bottom), you will seek to decrease." On top are the *dream outcome* and the *perceived likelihood of achievement*. On the
bottom are the *perceived time delay* and the *perceived effort and sacrifice*. Written as he draws it,

$$
\text{Value} = \frac{\text{Dream outcome} \times \text{Perceived likelihood}}{\text{Time delay} \times \text{Effort \& sacrifice}}. \qquad \text{(Equation 6)}
$$

Read as mathematics, the form has two consequences. Taking logarithms turns the product into a sum,
$\ln V = \ln D + \ln L - \ln T - \ln E$, so each driver has an elasticity of exactly plus or minus one: a small
percentage change in any driver changes value by the same percentage. First, every driver has the same power. Halving the time delay raises
value exactly as much as doubling the dream outcome. Hormozi draws the right strategic conclusion: big promises are cheap
("After all, anyone can make a promise"), so "The best companies in the world focus all their attention on the bottom side
of the equation."

Second, the formula breaks at zero, and Hormozi knows it: "If you can make the bottom part of the equation equal to zero,
you're golden", because "anything divided by zero equals infinity (which is technically undefined for the math nerds)".
The honest reading is that Equation 6 is a *heuristic*, a memorable way to say that customers value speed and ease, not a
measured relationship. Its terms have no units, and no data in the book estimate it. Taken literally, it would say that
an instant, effortless offer is infinitely valuable whatever it promises. Taken as a heuristic, it says where to look for
improvement, which is all Hormozi claims for it.

<!-- visual:value-equation-diagram -->

## Part VII — Skills: accumulation, diminishing returns and decay

Naval's favourite asset is not money but *specific knowledge*: "Specific knowledge is knowledge you cannot be trained
for." It is built by practice, and like any capital it accumulates, saturates and decays. The books describe this in words.
A simple model makes it concrete without claiming to measure it.

Let $K_t$ be a skill stock in arbitrary units. Each year, practice adds $a\,h^\beta$, where $h$ is hours of practice and
$\beta < 1$ captures diminishing returns: the thousandth hour in a year teaches less than the first. Unused skill decays at
rate $\delta$, as tools change and memory fades:

$$
K_{t+1} = (1-\delta)\,K_t + a\,h^\beta, \qquad K^* = \frac{a\,h^\beta}{\delta}. \qquad \text{(Equation 7)}
$$

The steady state $K^*$ is where practice just offsets decay. With illustrative values of 500 practice hours a year,
$a = 1$, $\beta = 0.7$ and 10 percent decay, the skill approaches about 775 units. It reaches 90 percent of that level
after about 21.9 years, and an unrefreshed skill loses half its value in about 6.6 years. Doubling practice to 1,000 hours
raises the steady state only by a factor of $2^{0.7} \approx 1.62$, to about 1,259, because of diminishing returns. Halving
decay to 5 percent doubles it to about 1,550. At 20 percent decay, the half-life is about 3.1 years.

The steady state comes from the same balance used for content libraries and subscriber bases: the stock stops changing
when what is added each year equals what decays, $\delta K^* = a h^\beta$. The half-life comes from solving
$(1-\delta)^t = \tfrac{1}{2}$, so $t = \ln 2 / (-\ln(1-\delta))$. With 500 practice hours a year:

| Annual decay | Steady-state skill | Half-life without practice |
|---|---|---|
| 5% | 1,550 | 13.5 years |
| 10% | 775 | 6.6 years |
| 20% | 387 | 3.1 years |

None of these parameters is measured. The model's purpose is to show three structural facts the motivational literature
tends to blur. Skills accumulate, because each year adds to the last. They saturate, because decay grows with the stock.
(The model deliberately leaves out true compounding, in which each year's learning would depend on the skill already held;
Naval's claim that knowledge compounds is a stronger statement than this model makes.)
And *what you practise* (a slow-decaying, rare skill) can matter as much as how many hours you put in. That is Naval's
point about knowledge that cannot be trained: it is scarce because it is slow to build, and valuable if it is slow to
decay.

Naval's advice on *how* to choose is notably unmathematical: "Specific knowledge is found by pursuing your genuine
curiosity and passion rather than whatever is hot right now." Read beside Equation 3b, the advice has an economic logic. A
skill that is "hot right now" is one that many others are also acquiring, a low barrier to entry, so its returns will be
competed away. A skill built from an unusual combination of curiosities is slow for others to copy, which makes it a
barrier in the sense of DeMarco's commandment. Naval pairs it with accountability: "Embrace accountability, and take
business risks under your own name." A reputation attached to a name is also hard to copy.

A skill pays only through income, and DeMarco supplies the arithmetic for the most common investment in one. His Steve
Ambrose enrols in an MBA costing "$44,000 and 800 hours". If the degree raises a wage of 30 an hour by 15 percent over
2,000 working hours a year, it repays its cash cost and forgone hours in about 7.6 years, undiscounted and before tax; at
50 an hour, in about 5.6. DeMarco's objection is that the higher wage is still sold by the hour. Naval's answer is the
specific knowledge above, which lowers *your* cost of entry rather than raising your rate.

In the calculator, compare doubling the practice hours with halving the decay. With $\beta < 1$ the second usually wins,
which is the model's version of *choose what lasts*. The model cannot say which real skills decay slowly. That is a
judgement about technology and markets.

<!-- visual:skill-stock-simulator -->

## Part VIII — Long-term games

Naval's most quoted advice is about people: "Pick an industry where you can play long-term games with long-term people",
and "Play iterated games." Game theory gives the phrase a precise content.

In a single deal, a partner can gain by cheating. Call the payoff from mutual cooperation $R$ per period, the one-time gain
from cheating $T$, and the payoff after trust breaks down $P$, with $T > R > P$. If the relationship continues each period
with probability (or discount factor) $d$, cooperating forever is worth $R/(1-d)$, while cheating once is worth
$T + dP/(1-d)$. Cooperation pays exactly when

$$
d \ge d^* = \frac{T - R}{T - P}. \qquad \text{(Equation 8)}
$$

At equality a partner is indifferent. With $R = 3$, $T = 5$ and $P = 1$, the threshold is 0.5. With a continuation
probability of 0.6, cooperating is worth 7.5 against 6.5 for cheating. At 0.4 it is worth 5.0 against about 5.67, and
cheating pays. The expected length of the relationship at $d = 0.6$ is 2.5 periods.

The threshold follows in three lines. Cooperating forever is worth $R + dR + d^2R + \cdots = R/(1-d)$. Cheating is worth
$T$ now plus $P$ in every later period, $T + dP/(1-d)$. Setting the first at least as large as the second, multiplying by
$1-d$ and collecting terms gives $d(T - P) \ge T - R$, which is Equation 8. The bigger the temptation, the longer the
relationship must be expected to last. With $R = 3$ and $P = 1$:

| One-time gain from cheating $T$ | Continuation needed $d^*$ | Expected relationship length at $d^*$ |
|---|---|---|
| 4 | 0.33 | 1.5 periods |
| 6 | 0.60 | 2.5 periods |
| 8 | 0.71 | 3.5 periods |

That is the mathematics behind "long-term people". It also explains Naval's emphasis on character in partners: "Pick
business partners with high intelligence, energy, and, above all, integrity." A partner with integrity does not need the
threat of the future to behave well, so trust works even when the expected relationship is short. Trust is not merely a virtue. It is an equilibrium that exists only
when the future is long enough to outweigh today's temptation. Industries with repeated dealings, reputations that travel
and partners who expect to meet again make honesty profitable. One-off markets do not.

In the calculator, raise the temptation and watch the threshold move up. Then lower the continuation probability below it
and the verdict flips. The model's assumptions are strong: the partner punishes forever, and both sides know the payoffs.
It cannot measure trust. It shows why industries with repeated dealings and portable reputations sustain it more easily
than one-off markets.

<!-- visual:long-term-games-calculator -->

## What these models can and cannot show

- **Equations 1–2** are identities of compounding under the stated rates. Returns and inflation are uncertain, and taxes and fees are ignored.
- **Equation 3** adds fixed costs to DeMarco's equation. Volumes, margins and the multiple are illustrative, and the owner's own labour is counted as profit unless priced separately. Real businesses have variable costs that change with scale, and their volumes are uncertain.
- **Equation 3b (entry)** assumes identical firms, equal shares, a fixed margin (relaxed only in the Cournot illustration), an annualised entry cost and an inclusive entry rule.
- **Equation 4** assumes constant margin and constant time per copy. In practice support time often falls with scale but rarely to zero, and margins on copies often fall under competition.
- **The Freedom Number model** uses smooth geometric growth, constant hours, a single success probability, pre-tax profit and a single month at the target. Real projects are lumpy and most do not grow at a constant rate.
- **Equations 5 and 5b** assume a known probability; 5b's test accuracies are illustrative. Real probabilities are guesses.
- **Equation 6** is a heuristic with no units and no estimated parameters. It is undefined at zero, as its author notes.
- **Equation 7** is an illustrative accumulation model without compounding. Its parameters are invented, and it is not a law of human learning. The MBA payback is undiscounted and pre-tax.
- **Equation 8** is the standard repeated-game condition under strong assumptions: a permanent breakdown after cheating and known payoffs.
- **The sources** describe the authors' own experience and contain no measured failure rates (DeMarco's 90 percent is unsourced). Survivorship bias is not corrected anywhere in this article except by making probability an explicit input.

## The shape of an income

The four authors disagree about tone. DeMarco is combative, Hormozi tactical, Kagan cautious and Naval aphoristic. Their
equations, written out, agree on one structural point. An income that is a rate times hours is capped. An income that is
units times margin, copies without marginal time, or relationships that repeat can grow past the cap. Getting ahead is
mostly a matter of moving, carefully and gradually, from the first kind of function to the second.

The arithmetic adds the cautions the slogans leave out. Units have a break-even floor. Copies scale only when they
truly need no time. A side business pays less than the job for a long while, and the Freedom Number is wise once it is read as
profit after tax, sustained, rather than revenue. Barriers protect those who cross them cheaply, not everyone who
enters. Tests are valuable because most ideas fail, and expected values hide how often. Skills accumulate but also decay,
and trust pays only when the game is long. None of that is discouraging. It is what makes the escape from the cage of
hours a plan rather than a wish.

---

### Sources

All five items in the source collection are used above, in publication order: MJ DeMarco, *The Millionaire Fastlane:
Crack the Code to Wealth and Live Rich for a Lifetime* (2011). Eric Jorgenson, *The Almanack of Naval Ravikant: A Guide to
Wealth and Happiness* (2020), an edited collection of Naval Ravikant's statements, cited by Jorgenson's title. Alex
Hormozi, *$100M Offers: How to Make Offers So Good People Feel Stupid Saying No* (2021). Noah Kagan with Tahl Raz,
*Million Dollar Weekend: The Surprisingly Simple Way to Launch a 7-Figure Business in 48 Hours* (Portfolio/Penguin Random
House, 2024), and its short companion "The Lost Chapter", quoted in Part II on AppSumo's monthly swings.

Hormozi's equation is reproduced from his description of his own diagram, which appears as an image in the book. The
game-theory result in Part VIII (Equation 8) is a standard textbook condition, not drawn from the sources. Citations
give the book, not the page, because the electronic copies have no verified printed page numbers.
