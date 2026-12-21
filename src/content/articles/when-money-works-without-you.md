## The asset behind the promise

"Make money while you sleep" is one of the oldest promises in personal finance and one of the most misleading. It is
true that some income arrives without its owner's working hours: a subscription renews at midnight, a royalty cheque
arrives every quarter, a song earns each time it is played, an article finds a reader years after it was written. It is
also true that none of this money is free. Someone built the thing that earns it, someone keeps it working, and it
slowly wears out.

The source collection for this article holds twelve books about income that arrives without hours. Two are about
subscriptions (Tien Tzuo's *Subscribed* and John Warrillow's *The Automatic Customer*), one about the economics of
information goods (Carl Shapiro and Hal Varian's *Information Rules*), two about content and launches (Joe Pulizzi's
*Content Inc.* and Jeff Walker's *Launch*), five about patents and licensing (Stephen Key, Karen Raugust, Kevin Rivette
and David Kline, Suzanne Harrison and Patrick Sullivan, and David Pressman's legal guide *Patent It Yourself*), one about
the music business, and one about self-publishing.

Read together, they make a single argument that none of them states outright:

> Money that works without you is the *yield on an asset*. Its value is governed by three numbers: what it cost to
> build, how fast it decays, and how much upkeep it needs. A subscription, a piece of software, a library of content and a
> licensed patent are different ways of setting those three numbers. "Passive" describes when the work is done, mostly
> before the income arrives. It does not mean that no work is done.

<!-- visual:income-asset-diagram -->

Three distinctions run through the article. *Revenue* is what customers pay. *Operating profit* is what remains after
the costs of serving them. *Distributable cash* is what the owner can actually take out after reinvestment and upkeep.
Promises of passive income usually quote the first and imply the third. All numbers below are illustrative unless a
source is cited for them, and nothing here is investment, legal or tax advice.

The article mixes three kinds of statement, and it helps to keep them apart. Some are *identities*, such as the
present-value formula or the definition of churn, which are true by construction. Some are *historical observations*
reported by the sources: IBM's royalty income, the valuation multiples Warrillow saw acquirers pay, the music royalty
rates fixed by law. These are facts about particular times and markets, not general laws. The rest are *illustrative
scenarios*, numbers invented to show how a mechanism behaves. Every figure and calculator carries one of those three
labels.

## Part I — The price of a passive income

### Capitalising a stream

Start with the question the slogan avoids: what would it cost to *buy* an income that arrives without work? If an asset
pays a net cash flow $C$ next year, and that flow changes by a net rate $g$ each year after, an investor who requires a
return $r$ would pay

$$
V = \frac{C}{1+r} + \frac{C(1+g)}{(1+r)^2} + \cdots = \frac{C}{r - g}, \qquad r > g. \qquad \text{(Equation 1)}
$$

Why does that infinite sum have such a short answer? Start with intuition. Money that arrives later is worth less today,
because money held today could be earning the required return in the meantime. At 8 percent, 12,000 arriving a year from
now is worth about 11,111.11 today, the sum that would grow into 12,000 in a year. Each later payment is discounted once
more. Call the ratio between successive terms $q = (1+g)/(1+r)$. The value is then a geometric series
$V = \frac{C}{1+r}(1 + q + q^2 + \cdots)$. Multiply both sides by $q$ and subtract, and every term cancels except the
first: $V(1 - q) = \frac{C}{1+r}$. Substituting $q$ back gives $V = C/(r - g)$. The step works only if $q < 1$, that is, if
the cash flow grows more slowly than money is discounted. Otherwise the terms never shrink, and the sum has no finite value.

For an income that *decays* at rate $\delta$ while it grows at rate $\gamma$, the net change is
$g = (1-\delta)(1+\gamma) - 1$. Upkeep costs reduce $C$ before anything else.

Take an illustrative 12,000 a year, valued at a required return of 8 percent.

- If the income lasts forever unchanged, it is worth 150,000. That is the capital you would need to buy it.
- If it decays by 15 percent a year (a customer base that thins, a product that ages), it is worth only about 52,174.
- If 3,000 a year of upkeep must be paid to keep it, the remaining 9,000 is worth 112,500.
- At a 10 percent required return, with 5 percent decay offset partly by 3 percent growth, it is worth about 98,765.

If the income grows at least as fast as the required return, the series never converges, and no finite price exists.
The calculator reports this as *undefined* rather than as a very large number. A promise of passive income that grows
faster than any reasonable discount rate forever is not a valuation. It is a story.

The lesson of Equation 1 is that decay matters as much as size. Two incomes of 12,000 a year can be worth 150,000 and
52,174. "While you sleep" tells you when the money arrives. Equation 1 tells you what it is worth.

With no growth, the formula becomes $V = C/(r + \delta)$, so decay acts exactly like an increase in the required return.
A 12,000 income valued at 8 percent is worth:

| Annual decay | Value today | Multiple of annual income |
|---|---|---|
| 0% | 150,000 | 12.5× |
| 5% | 92,308 | 7.7× |
| 10% | 66,667 | 5.6× |
| 15% | 52,174 | 4.3× |
| 25% | 36,364 | 3.0× |

The table explains a pattern in the rest of this article. Businesses whose income decays slowly (a sticky subscription,
a long-lived licence) sell for high multiples of their income. Those whose income decays fast (a viral product, a
seasonal course) sell for low ones. In the calculator below, move the decay slider first and watch the value fall. Then
add growth and watch it rise toward the point where $r \le g$, where the calculator stops reporting a number. The model
cannot tell you what decay or growth rate a real income will have. Those are judgements about customers and competitors.
What it does show is how much each judgement is worth.

<!-- visual:passive-income-price-calculator -->

## Part II — Recurring revenue

### Access instead of ownership

Tien Tzuo, cofounder and chief executive of the subscription-billing company Zuora, puts his thesis bluntly: "Ownership is dead. Access is
the new imperative." His company's index reports that "subscription businesses grew revenues about eight times faster
than S&P 500 company revenue" (Tzuo 2018, *Subscribed*). The figure comes from a company whose business is subscriptions,
so treat it as evidence of a trend rather than as a neutral measurement. John Warrillow, who built and sold a
subscription research business, explains why acquirers love the model: "When an acquirer looks at a healthy
subscription company, she sees an annuity stream of revenue throwing off years of profit into the future" (Warrillow
2015, *The Automatic Customer*).

### The arithmetic of churn

The engine of a subscription business is the gap between new subscribers and departing ones. Warrillow defines the
departure rate, *churn*, with a worked example: with 1,000 subscribers paying $500 a month, if 18 leave, "your churn rate
for the month is 1.8% ($9,000 divided by $500,000)". (His prose instruction, to "take your MRR at the beginning of the
month and divide it by the amount of lost MRR", states the division upside down. His example does it correctly, and
churn is lost revenue divided by starting revenue.)

Let $N_t$ be subscribers in month $t$, $a$ new subscribers a month and $c$ the monthly churn rate. Then

$$
N_{t+1} = (1-c)\,N_t + a, \qquad N^* = \frac{a}{c}, \qquad \text{lifetime} = \frac{1}{c}. \qquad \text{(Equation 2)}
$$

Churn sets a *ceiling*. However long you keep acquiring $a$ customers a month, the base levels off at $a/c$, where
departures equal arrivals. The value of one customer to the business, the *lifetime value*, is approximately the
monthly gross profit divided by churn plus the monthly discount rate $d$:

$$
\text{LTV} \approx \frac{\text{ARPU} \times \text{gross margin}}{c + d}. \qquad \text{(Equation 3)}
$$

Use Warrillow's numbers ($500 a month, 1.8 percent churn), add an illustrative 80 percent gross margin, 50 new
subscribers a month, a 1 percent monthly discount rate and an acquisition cost of 3,000 per customer:

- The base levels off near 2,778 subscribers, a monthly recurring revenue of about 1,388,889. It reaches about 272,012 of monthly revenue after a year and about 666,650 after three.
- The average customer stays about 55.6 months and is worth about 14,286 in discounted gross profit.
- Acquiring one costs 3,000, recovered in 7.5 months of gross profit, a lifetime value of about 4.76 times the cost. Warrillow reports the investors' rules of thumb these are judged against: "a company needs to have an LTV:CAC ratio of at least 3:1", and payback periods of "6-18 months are typically needed" for small-business customers.

At 4 percent churn the ceiling falls to 1,250 subscribers and lifetime value to 8,000. Churn is the subscription
business's version of decay in Equation 1, and Warrillow is right that "churn viewed in isolation is not as meaningful as
looking at churn in relation to how much it costs you to win new cus[tomers]".

Churn dominates everything else in Equations 2 and 3. Holding the other illustrative inputs fixed (50 new subscribers a
month, $500 a month, 80 percent margin, a 1 percent monthly discount rate and an acquisition cost of 3,000):

| Monthly churn | Ceiling on subscribers | Average lifetime | Lifetime value | Value ÷ acquisition cost |
|---|---|---|---|---|
| 1% | 5,000 | 100 months | 20,000 | 6.67 |
| 1.8% | 2,778 | 55.6 months | 14,286 | 4.76 |
| 4% | 1,250 | 25 months | 8,000 | 2.67 |
| 8% | 625 | 12.5 months | 4,444 | 1.48 |

Doubling churn halves the ceiling on the business and roughly halves what each customer is worth. Nothing else in the
model has that much leverage, which is why Warrillow's advice to judge churn "in relation to how much it costs you to win
new cus[tomers]" is the right test. A business with high churn and cheap acquisition can still work. One with high churn and
expensive acquisition cannot.

### Revenue, profit and cash: the subscription trough

Monthly recurring revenue is *revenue*. To see why the distinction matters, follow the same illustrative business month
by month. Each month it earns gross profit of $0.8 \times 500 = 400$ per subscriber, and it spends $50 \times 3{,}000 = 150{,}000$
acquiring new ones. Its monthly contribution, gross profit minus acquisition spending, is

$$
\text{contribution}_t = N_t \times 400 - 150{,}000. \qquad \text{(Equation 3a)}
$$

In the first month, with 50 subscribers, contribution is −130,000. It turns positive only in month 8, once the base
exceeds 375 subscribers. Cumulative cash bottoms out in month 7 at about −509,713, at the moment the business has
already collected about 675,359 of revenue. The cumulative cash position does not return to zero until month 16.

This is the subscription business's version of the side-project trap and of the working-capital gap in any
growing firm. Revenue rises from the first month, but the cash needed to acquire customers is spent before their
revenue arrives. The faster the business grows, the deeper the trough. The model has no fixed costs, salaries or
churn-driven refunds, all of which would deepen it further. "Recurring" describes the revenue. Whether there is cash to
distribute depends on churn, acquisition cost and patience.

Warrillow's own cure is to be paid before you deliver. His test is a ratio he calls CUF:CAC, "cash up front" per unit of
acquisition cost. With the same inputs, a customer paying monthly brings 500 of cash against 3,000 of acquisition cost,
a ratio of 1:6. A customer who prepays a year at a 16 percent discount brings 5,040, a ratio of about 1.7, so each new
customer funds the next. The catch is that the cash is owed in service: prepaid revenue is a liability until it is
earned, and churn moves to the annual renewal. Tzuo makes the related point that a company converting from one-off sales
to subscriptions passes through the same trough, and that the spending which creates it is better read as investment
than as cost.

### Why buyers pay more

Warrillow reports what acquirers paid. A conventional business with at least $3 million of revenue "has been offered 4.6
times its pretax profit". A business with $5 million of revenue and a 10 percent pretax margin would therefore be worth
about $2,300,000. Subscription software companies, by his account, sold for "24-48 x MRR (2-4 times ARR)" at the small
end and up to "72-96 x MRR (6-8 times ARR)" for fast growers with low churn. The two figures are in different units. At a 10 percent margin, 2–4 times revenue is 20–40 times
profit, far above 4.6. Part of the premium is Equation 1: a stream that decays slowly has a small $r - g$. But even the
smallest software firms in that bracket have "subscription cancellation rates (i.e., 'churn') in the area of 2-4% per
month", and Equation 3, at an 80 percent margin and a 1 percent monthly discount rate, values such a customer base at
only about 16 to 27 months of revenue. Buyers are also paying for customers not yet acquired, which is growth, and for
upgrades by existing ones. The premium collapses if churn rises or growth stops.

<!-- visual:valuation-multiples-chart -->

<!-- visual:recurring-revenue-simulator -->

## Part III — Costly to produce, cheap to reproduce

Shapiro and Varian's *Information Rules* (1999) states the economics of information goods in one sentence: "Information
is costly to produce but cheap to reproduce." Economists, they write, "say that production of an information good
involves high fixed costs but low marginal costs." A book, a course or a piece of software has a large *first-copy cost*
$F$ and a small cost $m$ per extra copy. The average cost of $q$ copies, and the break-even volume at a price $p$, are

$$
\text{AC}(q) = \frac{F}{q} + m, \qquad q^* = \frac{F}{p - m}, \qquad p > m. \qquad \text{(Equation 4)}
$$

Take a first-copy cost of 200,000, a marginal cost of 1 and a price of 20. The average cost is about 201 per copy at 1,000
copies, about 14.33 at 15,000 and about 1.20 at a million. Break-even comes at about 10,526 copies. At 15,000 copies the
product earns 85,000.

The economics hide a trap that Shapiro and Varian spend much of their book on. In a competitive market, price tends
toward marginal cost, and at $p = m$ the first-copy cost is *never* recovered, at any volume. Information businesses
therefore survive by avoiding pure price competition: by differentiating, versioning, building lock-in and owning
rights. "Cheap to reproduce" is what makes the income scalable. It is also what makes it fragile, because a competitor's
copy is cheap too.

The numbers make the trap concrete. The average cost falls from 201 per copy at 1,000 copies to 41.00 at 5,000, 5.00 at
50,000 and 1.20 at a million, always approaching the marginal cost of 1 but never reaching it. If competition drives the
price down to 1, every copy covers only its own cost, and the business loses the full 200,000 of first-copy cost at any
volume. Two strategies in *Information Rules* explain how real information businesses escape.

### Lock-in

The first is *lock-in*. Customers who have invested in learning a product, storing their files in its format or
connecting it to other systems face costs if they switch. Shapiro and Varian give a rule of thumb for what that is worth:
"the profits a supplier can expect to earn from a customer are equal to the total switching costs, as just defined, plus
the value of other competitive advantages the supplier enjoys". In symbols, an incumbent can charge up to

$$
p_{\max} = p_{\text{rival}} + S + A, \qquad \text{(Equation 4a)}
$$

where $S$ is the total cost of switching, including what a rival must spend to win the customer, and $A$ the value of
any genuine advantage (a better product, lower costs). Suppose a rival sells a near-identical copy at its marginal cost of
1. A customer who would lose 15 in time and data by switching, and who values the incumbent's better features at 4, will
pay up to 20 for a *single, last* purchase. The incumbent's margin on that sale is 19.

Equation 4a must not be charged on every sale. A customer squeezed for 19 on every renewal would switch once, pay the 15,
and save every period after. Shapiro and Varian's rule is a present value over the whole relationship: their telephone
customer with switching costs of 100 is worth "precisely $100 in extra profits ... in present-value terms", which "might
come in the form of a $1 per month premium". Spread over a long relationship, $S + A$ is a premium of about $r(S + A)$ per
period: with $S + A = 19$ and an 8 percent annual rate, about 1.52 a year in perpetuity. Lock-in is a recurring source of
income in that smaller sense. And it is competed for in advance. In what they call the lock-in cycle, rivals bid for
customers before they are locked in, so much of the future rent is paid out up front as discounts and acquisition
subsidies, the acquisition cost of Part II.

### Versioning

The second is *versioning*: "offering your information product in different versions for different market segments."
Suppose 1,000 professionals value a premium version at 100 and a basic one at 40, while 4,000 students value them at 30
and 25. With a single product, the best price is 30, selling to everyone for 150,000 (selling only to professionals at
100 yields 100,000). With two versions, sell the basic one at 25 to students. The premium price must leave professionals
at least as well off as buying basic: $100 - p \ge 40 - 25$, so $p = 85$. Revenue becomes 100,000 from students plus
85,000 from professionals, 185,000 in all, about 23.3 percent more than the best single price, from the same first copy.
The basic version exists mainly to price the premium one. This is the logic Shapiro and Varian see in the hardback and the
later paperback ("the key to versioning books is to delay before offering less expensive versions").

<!-- visual:information-good-calculator -->

## Part IV — Rights that pay: royalties and licences

### A percentage of someone else's sales

Licensing turns an idea into a claim on someone else's sales. Stephen Key, a product licensor, defines the payment:
"A royalty is a percentage of the wholesale sales of your product." His rule of thumb: "As a rule of thumb, 10 percent is too
high and 1 percent is too low", and "For most ideas, five to seven percent is a fair royalty rate" (Key 2011, *One Simple
Idea*). Karen Raugust's *Licensing Business Handbook* gives a wider range for brand and character licensing: "The royalty
percentage most commonly falls between 5% and 14%, but can be as low as 1% or as high as 20% and beyond." Her example: a
manufacturer selling 1,000,000 licensed T-shirts at $5.00 wholesale, at a 5 percent royalty, pays the licensor $250,000.
She also describes the *guarantee*, "the minimum amount the licensee agrees to pay the licensor at the end of each year or
contract period regardless of sales".

At the corporate scale the numbers become large. Rivette and Kline, writing in 2000, report that "Today, IBM earns a
phenomenal $1 billion per year in patent royalties", and add: "That's one-ninth of its yearly pretax profit!" (Rivette and
Kline 2000, *Rembrandts in the Attic*).

### A stream with an end date

A patent-based royalty stream has a legal end date. David Pressman's *Patent It Yourself* (20th edition, 2020) explains
that under United States law a utility patent's in-force period "lasts from the date it issues until 20 years from the
filing date of its first Regular Patent Application, provided maintenance fees are paid", so that the practical period of
exclusivity is "typically about 17 to 18 years". Licence sales also decay, as products age and competitors arrive. A
royalty stream therefore combines a rate, a decay and a term:

$$
\text{PV} = \sum_{t=1}^{T} \frac{\max\bigl(G,\; \rho\,p\,Q_0 (1-\delta)^{t-1}\bigr)}{(1+r)^t}. \qquad \text{(Equation 5)}
$$

Here $\rho$ is the royalty rate, $p$ the wholesale price, $Q_0$ first-year units, $\delta$ the annual decay in sales, $G$
the guaranteed minimum and $r$ the discount rate.

Start from Raugust's example: 250,000 in the first year, then let sales fall 15 percent a year over a ten-year licence,
discounted at 8 percent. Total royalties come to about 1,338,543 and their present value to about 987,836. For a smaller
licence (200,000 units at 10, a 5 percent royalty and 20 percent annual decay, over the same ten-year term at 8
percent), royalties fall from 100,000 to 51,200 by
the fourth year. A guarantee of 50,000 then becomes the floor for every later year. With the guarantee the stream is worth
about 419,516 today, against about 339,380 without it. Subtracting 15,000 of up-front costs (patenting and legal) leaves
a net present value of about 404,516.

That 80,000 is an upper bound, because Equation 5 treats the guarantee as a free floor honoured every year to the end.
Real guarantees are negotiated: Raugust says they "usually equal a percentage (often about 50%) of expected royalties",
that "licensees can always pass on a deal for which guarantees seem too high", and that the guarantee is charged against
royalties over the whole period, with any shortfall paid at its end. Settled that way, a single ten-year guarantee of
500,000 is worth about 364,248 today. And in Key's contracts the licensor's remedy for an unpaid minimum is that "you get
back the licensing rights", not the cash. If the licensee hands the rights back in the fifth year, the first year
royalties would fall short of 50,000, and nobody else takes the licence, the stream is worth about 249,618.

What does a royalty rate mean economically? At 5 percent of wholesale, the licensee must sell 20 units of product
value for each unit the licensor receives. The other 95 percent pays for manufacturing, distribution, selling and the
licensee's own profit. The licensor's income is "passive" because someone else does nearly all the work and carries most
of the risk, and the rate is the licensor's share of the outcome in exchange for the idea and the legal right. Key notes
the timing too: "Companies pay licensing royalties four times a year, once per fiscal quarter based on the previous fiscal
quarter." The cash arrives months after the sales. In the calculator, raise the decay rate and watch the guarantee take
over the later years. That shows why a licensor facing an uncertain product values a guaranteed minimum even at a lower
rate. The model cannot tell you whether a licensee will actually sell. The guarantee exists because nobody knows.

<!-- visual:patent-term-timeline -->

Rates fixed by law age too. *This Business of Music* records that the compulsory "statutory rate of 2 cents was first
established in the Copyright Act of 1909" for mechanical reproductions of songs, and that by January 2002 the rate was 8
cents per composition (Krasilovsky and Shemel 2003). A royalty fixed in money loses value to inflation as surely as a
licence loses value to competitors. That is decay too.

Copyright lasts far longer than a patent: for a work by an individual, *This Business of Music* explains, "That
measurement is life plus 70 years." For a song or a book the legal end date rarely binds; decay does. And a recording
artist's royalties arrive only after the label has recouped its costs from them. The book notes, citing the RIAA, that
"most albums fail to recoup their recording and marketing costs".

<!-- visual:royalty-stream-calculator -->

## Part V — Content: a stock that leaks

Joe Pulizzi's *Content Inc.* (2021) advises building an audience with free content first and monetising later, and admits
that it takes time: "It takes a few months to find your sweet spot". Jeff Walker's *Launch* sells episodic events, from
its first chapter, "From Stay-at-Home Dad to Six Figures in Seven Days", with the candid aside that "most (but not all)
of those PLF Owners are small, even micro-sized businesses."

Pulizzi's argument is that the content itself is not the asset. The *audience* is: "That audience is what will
ultimately power your entire business model." He names the measure that matters: "subscribers are the number one
metric". A launch, in Walker's sense, is an event that converts part of that audience into buyers at one time.

Content behaves like a reservoir with a leak. Each new piece brings readers, and each piece's audience fades as it ages.
If you publish $n$ items a month, each first attracting $v_0$ visits, and traffic to old items decays at a monthly rate
$\delta$, library traffic follows

$$
V_{t+1} = (1-\delta)\,V_t + n\,v_0, \qquad V^* = \frac{n\,v_0}{\delta}, \qquad t_{1/2} = \frac{\ln 2}{-\ln(1-\delta)}. \qquad \text{(Equation 6)}
$$

With four items a month, 300 first-month visits each, 5 percent monthly decay and revenue of 0.02 per visit, the library
approaches 24,000 visits and 480 a month. After two years it earns about 339.85 a month. Stop publishing at that point
and income halves roughly every 13.5 months, to about 99.23 a month two years later.

Where does the steady state come from? In a steady state, inflow equals outflow. Each month the library gains $n v_0$
visits from new items and loses a fraction $\delta$ of its existing visits, so the level stops changing when
$\delta V = n v_0$. Halve the decay rate and the library holds twice the traffic, from the same publishing effort:

| Monthly decay | Steady-state visits | Monthly income | Half-life after stopping |
|---|---|---|---|
| 2% | 60,000 | 1,200 | 34.3 months |
| 5% | 24,000 | 480 | 13.5 months |
| 10% | 12,000 | 240 | 6.6 months |
| 20% | 6,000 | 120 | 3.1 months |

Making content that ages slowly (reference material rather than news) multiplies the library's value as surely as
publishing more. In the calculator, set a stopping month and compare the two paths. The model cannot say how fast real
content decays. That rate differs by topic, platform and search engine, and it is the input most worth measuring.

Pulizzi is careful about one word: no one owns an audience. He quotes Jeff Rohrs: "you simply do not own your audience.
They can get up and leave". Followers on a platform are rented. When Facebook changed its algorithm, Pulizzi notes, "some
businesses have seen organic reach (traffic that you don't pay for) on Facebook fall to 1 percent or less". In Equation 6
that is not a slow leak but a sudden jump in $\delta$, which a constant-decay model cannot show. An email list is the
closest thing to an owned audience.

This is the clearest case of what "passive" really means. The income keeps arriving while you sleep, but only because of
work done in the past, and it fades unless the work continues. The steady state is set by the *rate of production*
divided by the *rate of decay*. Most content businesses are active businesses with a delay.

<!-- visual:content-library-calculator -->

## Part VI — Build it, or keep working?

All the cases above share one decision: spend time and money now to build an asset, or keep selling hours. An honest
comparison counts the hours as a cost, valued at what they would have earned, and counts upkeep as a continuing cost:

$$
\text{NPV} = \sum_{t=1}^{T} \frac{C_0 (1-\delta)^{t-1} - u\,w}{(1+r)^t} - (H\,w + K). \qquad \text{(Equation 7)}
$$

Here $H$ is build hours, $w$ the value of an hour, $K$ capital, $C_0$ the first year's cash, $\delta$ its decay, $u$
annual upkeep hours and $T$ the asset's life.

Read Equation 7 term by term. The bracketed sum is the present value of what the asset earns net of the time it still
takes. The final term is what it costs to build, counting the hours as if they had been sold at the market rate. The asset
is worth building only if the first is larger than the second.

Take 500 build hours worth 30 each, 2,000 of capital, a first-year cash flow of 10,000 decaying 20 percent a year, 40
hours of upkeep a year, an 8 percent discount rate and an eight-year life. The asset is worth building, with a net present
value of about 8,581. It breaks even with a first-year cash flow of about 7,358. Over its life it pays about 48.31 per
hour of total work, against the 30 the hours would have earned, and about 61 percent of the lifetime hours are spent up
front. That is the true meaning of "passive". If the asset decays at 40 percent a year instead of 20, the same project has
a net present value of about −3,252: it would have been better to keep working. The 48.31 an hour is undiscounted, and
it is what the asset pays *if it works*; at a 50 percent chance of success the expected figure is about 28.5, below the
wage.

The same project across decay rates shows how quickly the case weakens. The build cost is 17,000 throughout:

| Annual decay | Net present value | First-year cash needed to break even | Success probability needed |
|---|---|---|---|
| 0% | 33,570 | 4,158 | 33.6% |
| 10% | 18,739 | 5,605 | 47.6% |
| 20% | 8,581 | 7,358 | 66.5% |
| 30% | 1,600 | 9,372 | 91.4% |
| 40% | −3,252 | 11,575 | not reachable |

### The books are written by survivors

The last column adds what the earlier calculation left out: many new assets do not work at all, and the books in this
collection are written by people whose assets did. Walker calls his own showcase launch "one example, one story, one
review out of thousands. And it's certainly not typical". Rivette and Kline, who celebrate IBM's patent income, report that
Xerox's royalties in 1997 were "barely $1,000 per patent versus the $75,000 that each of IBM's 15,000 patents generated
that same year", "a figure so low it didn't even cover the maintenance costs of the portfolio". Harrison and Sullivan add
that it "took a substantial investment in both R&D and legal resources to generate that $1 billion royalty stream". The
base rates in the collection point the same way. Pulizzi cites the US Census Bureau: "the majority of businesses fail in
their first five years". *This Business of Music*, citing the RIAA, says most albums do not recoup their costs, and
Raugust notes that a licensed property can "fail altogether, resulting in a lifespan of zero years". These are base rates
for whole populations, not your odds, but they are where an estimate of $p$ should start. Success stories show what is
possible; base rates show what is likely.

If the asset fails, the 17,000 of hours and capital is lost and nothing comes back. With a probability $p$ that it works,
and $B$ the bracketed sum in Equation 7,

$$
\mathbb{E}[\text{NPV}] = p\,B - (H\,w + K), \qquad p^* = \frac{H\,w + K}{B} \;\; (B > 0). \qquad \text{(Equation 7')}
$$

If $p^*$ exceeds 1 no probability makes the asset worthwhile, and if $B \le 0$ it loses money even when it works. At 20
percent decay a coin-flip chance of success turns the expected value from 8,581 to about −4,209, and the project is worth
starting only if its chance of working exceeds about 66.5 percent.

Three cautions apply. First, an expected value is an average over many tries. Anyone who builds one asset gets one draw:
here either about +8,581 or −17,000, never −4,209. If you can afford only one attempt, treat the expected value as a test
the project must pass comfortably, not as a forecast. Second, count failure once. If the 8 percent discount rate already
includes a premium for the chance of failure, multiplying by $p$ counts it twice; at 4 percent the required probability
is about 59.7 percent and at 12 percent about 73.4 percent, so the two inputs must be chosen together. Third, failure can
be made cheaper. Key's provisional patent application exists to "test the waters", so that the cost of a failed idea is
the test, not the whole build. Key goes further: building a company around an idea "takes so much time, money, and
effort that, in my opinion and experience, it just doesn't make sense for most ideas", and licensing it to a company
that already makes and sells cuts the hours and capital in exchange for a royalty of a few percent. Three independent attempts at a 30 percent chance give about a 65.7 percent chance that
at least one works. The probability is the hardest input to know, and one that can reverse the verdict on its own. The
calculator lets you set it explicitly instead of assuming success.

<!-- visual:build-or-work-calculator -->

## What these models can and cannot show

- **Equation 1** is the standard growing-perpetuity identity. It requires $r > g$, and its output is only as good as the required return and decay you assume.
- **Equations 2–3** assume constant churn and acquisition. The lifetime-value formula is the usual approximation: with the first payment undiscounted, the exact discrete sum is larger by the factor $1 + d$. Warrillow's valuation multiples are his report of a market at one time, not current prices.
- **Equation 4** treats marginal cost as constant and ignores the demand curve. Real pricing depends on competition and versioning.
- **Equation 5** uses a constant royalty rate and decay and a fixed term, and models the guarantee as a yearly floor, an upper bound; real guarantees are negotiated, often cumulative over the contract and may lapse with the licence. Real licences include audits, deductions, advances and disputes. Patent terms are United States rules as Pressman (2020) describes them, and other countries differ.
- **Equation 6** treats all content alike and lets every item decay at the same rate. Some content compounds through search or recommendations, some vanishes in a week, and a platform change can raise decay suddenly.
- **Equations 7 and 7′** value hours at a constant wage and treat success as a single probability revealed at the start, with no upkeep after a failure. Real outcomes are a spread, not success or failure, and the expected value describes many attempts, not one.
- **Equation 4a and the versioning example** assume customers know their switching costs and valuations, and that groups can be kept apart only by their choices. Equation 4a applies to a single purchase; over a relationship the rent is a present value. The valuations are invented.
- The self-publishing manual in the collection could not be used. Its text layer is garbled by a font-encoding problem, and no claim here rests on it.

None of this is investment, legal or tax advice.

## Money that works without you

"While you sleep" describes timing, not cost. Every income in this article that arrives without its owner's hours
rests on an asset that someone built, that someone maintains and that loses value over time. Subscriptions lose customers
to churn, and their value depends on churn relative to acquisition cost. Information goods are cheap to copy and
therefore cheap for competitors to copy. Royalties face decaying sales, fixed terms and inflation. Content leaks
audience month by month. In each case a single structure governs the value, Equation 1's ratio of net cash flow to the
gap between required return and net growth. Most of the work of "passive" income goes into widening that ratio: building
something worth paying for, making it decay slowly and keeping its upkeep small.

None of that makes the promise false. Owning a stream of income that does not need your hours is one of the most
valuable positions in economic life, as IBM's billion dollars of annual royalties show, though that stream took a
substantial investment to build and Xerox's patents in the same years did not even cover their upkeep. But the money works without you only because, at some earlier time, you or someone else worked without
it.

---

### Sources

Eleven of the twelve items in the source collection are quoted above, in publication order: Carl Shapiro and Hal R.
Varian, *Information Rules: A Strategic Guide to the Network Economy* (1999). Kevin G. Rivette and David Kline,
*Rembrandts in the Attic: Unlocking the Hidden Value of Patents* (2000). Karen Raugust, *The Licensing Business Handbook*
(EPM Communications, 2002 edition). M. William Krasilovsky and Sidney Shemel, *This Business of Music* (9th edition, with
rates through 2004). Stephen Key, *One Simple Idea* (2011). Suzanne S. Harrison and Patrick H. Sullivan, *Edison in the
Boardroom Revisited* (2011/2012), quoted on the cost of IBM's royalty stream. John
Warrillow, *The Automatic Customer* (2015). Tien Tzuo with Gabe Weisert, *Subscribed* (Portfolio/Penguin, 2018). David
Pressman (with David E. Blau), *Patent It Yourself* (20th edition, October 2020). Joe Pulizzi, *Content Inc.* (2021). Jeff
Walker, *Launch* (updated and expanded edition, 2021). Not used: Dan Poynter, *The Self-Publishing Manual*. Its extracted
text is unreadable (font-encoding damage, possibly a consistent glyph substitution), and re-extraction was outside the
scope of this work, so its content could not be evaluated.

Quotations that sources attribute to others (for example, the subscription valuation multiples and the Zuora index)
are cited as the sources report them. Two passages from *Patent It Yourself* were checked against images of the printed
pages (pp. 10 and 14), because the book's two-column layout scrambles its machine-read text. Other citations give the
book rather than the page.
