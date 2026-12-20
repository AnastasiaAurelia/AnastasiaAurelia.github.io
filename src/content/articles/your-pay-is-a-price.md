## Two logos and an offer letter

In 1971 Phil Knight paid a design student named Carolyn Davidson $35 for the mark that became the Nike swoosh. In 2008 PepsiCo reportedly paid the design firm Arnell $1 million to redesign the Pepsi logo [Enns, Introduction] `[PRACTITIONER]`. Taken at face value and without adjusting for the 37 years or several hundred percent of cumulative inflation between them, the second price is 28,571 times the first `[FORMAL MODEL]`. This is not a controlled comparison — different decades, a design commission versus a full brand redesign engagement, a student versus an agency, a young regional sportswear company versus one of the world's largest beverage brands — and the ratio should be read as illustrative framing, not a measured estimate of *the value of design*. Blair Enns, who tells the story at the start of *Pricing Creativity*, points out what did *not* cause the difference: nobody argues that the Pepsi logo is better design, and nobody believes it took thousands of times longer to draw.

Now move the same puzzle into an ordinary office. Linda Babcock and Sara Laschever describe two 22-year-olds offered the same job at $25,000. One accepts; the other negotiates to $30,000 [Babcock, p. 5] `[PRACTITIONER]`. Same work, same employer, same week. A fifth more pay for one of them.

Both stories make the same point, and it is the point of this article: **what you are paid is a price, and a price is not a measurement of worth.** Economists have long known this about goods and are oddly reluctant to say it about people. Eduardo Porter puts the labour-market version bluntly: "Two things drive wages: productivity—how valuable the job is to the employer—and the supply and demand for workers" of a given skill, and "Rising pay has nothing to do with justice" [Porter, ch. 5, pp. 114–115] `[CONCEPTUAL]`.

If pay is a price, then "being underpaid" can mean three quite different things, and this article is organised around telling them apart:

1. **Value.** What your work is worth to the buyer — compared with the buyer's next-best alternative. This sets the *ceiling* on what anyone will pay.
2. **Alternatives.** What you can get if this deal fails. This sets your *floor*. The buyer has alternatives too, and they shape the ceiling.
3. **Share.** Where between floor and ceiling the price actually lands. This depends on information, on who asks, on anchors, and on norms that are not neutral.

Most advice about *charging what you're worth* is advice about the third layer: ask more, ask first, ask confidently. That advice helps when the problem is share. It does nothing for someone whose problem is a low ceiling or a weak floor, and it can hurt. Diagnosing which layer is binding is the first job; everything else follows from it `[SYNTHESIS]`.

<!-- visual:vas -->

> **How to read this article**
>
> Evidence labels follow the rest of this series: `[EMPIRICAL]` for data with identified sources and methods; `[FORMAL MODEL]` for results that hold inside a stated mathematical model; `[PRACTITIONER]` for practitioner advice, anecdotes and surveys run by practitioners; `[CONCEPTUAL]` for an author's argument; `[SYNTHESIS]` for this article's own interpretation. Book citations give the author and a page or chapter.
>
> Two hypothetical people appear throughout. **Lena** is a salaried analyst weighing an offer. **Theo** is a designer who has just gone freelance. Every number attached to them is illustrative, chosen to make the mechanics visible, and is not a benchmark for any real job. Current figures are United States data for 2026. Nothing here is legal, tax or career advice for an individual.

## A price is not a measurement

Start with the buyer, because the ceiling is the buyer's number, not yours.

James Anderson, Nirmalya Kumar and James Narus spent a career measuring value in business markets, and their definition is the most useful one in this collection. Value is the worth, in money, of everything a customer gets from an offering — but always *relative to an alternative*. "There always is an alternative," they write: a competitor, doing the job in-house, or simply doing nothing [Anderson, ch. 2] `[CONCEPTUAL]`. They also quote Robert Dolan and Hermann Simon's compact version: "perceived value is the maximum price the customer will pay" [Anderson, ch. 2, quoting Dolan and Simon] `[CONCEPTUAL]`.

#### Equation 1 — The buyer's ceiling

Anderson and his co-authors write the buying decision as an inequality. A customer buys offering *f* rather than the next-best alternative *a* only if it leaves more value after price:

$$
V_f - P_f \;>\; V_a - P_a
$$

Rearranged for the highest price the buyer will accept:

$$
P_f^{\max} \;=\; P_a + \left(V_f - V_a\right)
$$

Every term is in dollars per period (per year for a salary, per project for a fee). In words: **the most anyone will pay you is what their next-best option costs, plus whatever you are worth *more* than that option.** `[FORMAL MODEL]`

Three consequences follow, and each overturns a piece of folk wisdom.

First, your ceiling depends on the buyer's alternatives as much as on you. An excellent engineer in a market flooded with excellent engineers has a low *V_f − V_a*. Porter's history of labour shows the same logic at the scale of civilisations: whether landowners paid wages at all depended on how scarce workers were relative to land [Porter, ch. 5] `[CONCEPTUAL]`.

Second, value is not effort. A logo that took an afternoon can carry a large *V_f − V_a* for a company whose brand is worth billions, and a month of careful work can carry almost none for a client who had a cheap, adequate alternative. This is the arithmetic beneath Enns's swoosh-and-Pepsi puzzle.

Third, price does not change value. As Anderson and colleagues insist, "raising or lowering the price of an offering does not change the value that offering provides to a customer firm" [Anderson, ch. 2] `[CONCEPTUAL]`. Cutting your rate does not make you more valuable; it only changes how the value is split.

## The floor: what you can do instead

Your side of the table has its own alternative. Negotiation teachers call it the BATNA — the best alternative to a negotiated agreement — and Babcock and Laschever define the number that follows from it, the *reservation value*: "the maximum amount you'd be willing to pay or the minimum amount you'd be willing to accept" [Babcock, p. 85] `[CONCEPTUAL]`. For a job, it is the lowest salary at which you would still prefer this offer to your best alternative, after counting commute, growth, security and everything else that is not salary.

Between the two reservation values lies what they call the contract zone. In their example a recruiter will pay up to $75,000 and a candidate will accept anything over $70,000; any agreement must fall in that $5,000 band [Babcock, p. 86] `[CONCEPTUAL]`.

#### Equation 2 — Splitting the surplus

Call your floor *F* and the buyer's ceiling *C*. If *C* < *F* there is no deal worth making, however well anyone negotiates. If *C* ≥ *F*, the agreement creates a surplus *S* = *C* − *F*, and the price lands somewhere inside it:

$$
W \;=\; F + \beta\,(C - F), \qquad 0 \le \beta \le 1
$$

where *β* is the share of the surplus you capture. The money left on the table is (1 − *β*) *S*. John Nash's axiomatic bargaining solution picks out one particular split of the surplus as the unique outcome satisfying four conditions (Pareto efficiency, symmetry, independence of irrelevant alternatives, and invariance to how the gains are measured); under the extra assumption that both sides value a dollar of surplus equally — formally, linear, risk-neutral utility in money, with disagreement normalised to the floor and ceiling — that unique outcome is the even split, *β* = ½ `[FORMAL MODEL]`. This is a result about what *symmetric* bargaining power implies, not a prediction that real negotiations land there: it requires equal patience and equal information to make the *disagreement point* symmetric, but it also requires the equal-utility assumption above, which real negotiators (with different wealth, risk tolerance or need for this particular deal) need not satisfy. A separate, non-axiomatic result — Ariel Rubinstein's alternating-offers bargaining game — shows that if both sides can make counteroffers and have equal patience (discount factor), the unique subgame-perfect equilibrium converges to this same even split as the time between offers shrinks to zero; it is a different argument for the same number, not a restatement of it, and it still assumes equal patience, not merely equal information `[CONCEPTUAL]`.

Here is Lena. Her current employer will match $70,000, so that is her floor. The hiring firm's next-best candidate would cost about $74,000, and Lena's experience is worth roughly $9,000 a year more to them, so their ceiling is $83,000 (Equation 1). The surplus is $13,000. If she accepts the first figure at her floor, she captures none of it and leaves $13,000 a year on the table; at an even split she earns $76,500; with three-quarters of the surplus, $79,750 `[FORMAL MODEL]`.

<!-- visual:zone -->

The equation makes the three layers precise. **Value** moves *C*. **Alternatives** move *F* — and the buyer's alternatives move *C*. **Share** is *β*. The same $6,500 raise can come from building a skill the employer cannot easily replace, from getting a competing offer, or from negotiating a better split of an unchanged zone. They are different projects with different costs and risks `[SYNTHESIS]`.

## Who captures the surplus

If *β* were purely a matter of skill and nerve, it would be a private matter. The evidence in these books suggests it is shaped by expectations on both sides of the table.

Start with employers. Robin Pinkley and Gregory Northcraft surveyed employers about job offers: all of them said it was acceptable for applicants to negotiate, and "90 percent told us that their initial offer was less that they were willing to pay because they expected the applicant to negotiate" [Pinkley, p. 4] `[EMPIRICAL]`. Yet only half of the applicants they surveyed said they had negotiated their last offer, and "Recruiters told us that in reality only about 25 percent of applicants negotiate" [Pinkley, p. 7] `[EMPIRICAL]`. If both statements are roughly right, a first offer is a price set *expecting* a counteroffer that most people never make.

What is a counteroffer worth? Pinkley and Northcraft cite a study of MBA graduates by Barry Gerhart and Sara Rynes: "men who negotiate receive 4.3 percent higher salaries than men who do not, while women who negotiate receive on average 2.7 percent higher salaries than women who do not" [Pinkley, p. 5; Gerhart and Rynes 1991] `[EMPIRICAL]`. That is a correlation among people who chose to negotiate, not an experiment, but the size is plausible: a few percent, not a fortune, in any single negotiation.

The asymmetry by sex is where the evidence becomes uncomfortable. At Carnegie Mellon's Heinz School, Babcock found that in 2002 "only 12.5 percent of the women had negotiated their offers while four times as many men, 51.5 percent, negotiated theirs." Three years of workshops and teaching later, 68% of the women and 65% of the men in the 2005 class had negotiated — "a difference with no statistical significance" — and they raised their starting salaries by 14% and 16% respectively [Babcock, pp. 14–15] `[EMPIRICAL]`. The change is striking, but it comes from a single school with no control group, so it shows that the gap *can* close, not exactly why it closed.

Attitudes help explain the original gap. Lisa Barron asked men and women whether they agreed that "I determine my own worth and it is up to me to make sure that my company pays me what I'm worth." 85% of the men agreed and 17% of the women did. Reworded as "My worth is determined by what my company pays me," the numbers reversed: 83% of women and 15% of men agreed [Babcock, p. 41] `[EMPIRICAL]`. The second statement is the exact confusion of price with worth that this article is arguing against.

But the women in these studies were not simply wrong to hesitate. In an experiment by Hannah Riley Bowles, Babcock and Lei Lai, evaluators watched videos of interns asking — or not asking — for more pay. Male evaluators penalised women who asked but not men who asked: they "were 50 percent more likely to hire a woman if she did not ask for the salary increase" [Babcock, p. 254; Bowles et al. 2007] `[EMPIRICAL]`. Female evaluators were also less inclined to hire women who pressed for more. Asking has a cost, and the cost is not distributed evenly.

For context only: in the third quarter of 2026, American women working full time had median weekly earnings of $1,127, or 83.4% of men's $1,352 [BLS Q3 2026] `[EMPIRICAL]`. That ratio reflects occupation, hours, experience and much else, and nothing in this article attributes it to negotiation. The narrower, defensible conclusion is that *β* depends partly on whether a person asks and on how the asking is received — and that both are shaped by norms an individual did not choose `[SYNTHESIS]`.

## Should you name the first number?

The most common tactical question has two confident and opposite answers in this collection.

Pinkley and Northcraft say yes, once the offer is made: the first number anchors the other side's sense of what is possible, and "When you don't make the first move, you lose an important strategic opportunity" [Pinkley, p. 78] `[PRACTITIONER]`. Enns makes "Anchor High" one of his rules for creative firms [Enns, Rule #3] `[PRACTITIONER]`. The psychology behind them is real. Leigh Caldwell describes an experiment by Dan Ariely and colleagues in which students wrote down the last two digits of their social security numbers before bidding on wine and gadgets: "Those with high digits ended up bidding about 50% more than those with low digits" [Caldwell, p. 68] `[EMPIRICAL]`. An arbitrary number moved real valuations.

Babcock and Laschever are more cautious. If you know the other side's limit, go first. But "when you don't have much information about the other side's intentions or resources, it's usually a good idea to let them start the negotiation if you can" [Babcock, p. 194] `[PRACTITIONER]`. Their own house-hunting story shows why it cuts both ways: a seller in Lincoln, Massachusetts, listed her house $350,000 above its appraised value; Laschever walked away; and "After waiting eighteen months, the owner of the Lincoln house found a buyer willing to pay her price and sold" [Babcock, p. 193] `[PRACTITIONER]`. The anchor worked — eventually, and only because she could afford to wait.

Both camps are right, about different information. A simple model shows where the line falls.

#### Equation 3 — Asking under uncertainty

Suppose Lena does not know the firm's ceiling *C*; she believes it is equally likely to be anywhere between *L* and *H*. She names a figure *a* and, in the harshest version of the game, the firm accepts if *a* ≤ *C* and walks away otherwise. Her expected gain over her floor is the gain if accepted times the chance of acceptance:

$$
G(a) \;=\; (a - F)\cdot\Pr(C \ge a) \;=\; (a - F)\,\frac{H - a}{H - L}, \qquad L \le a \le H
$$

This is a downward parabola in *a*. Setting its derivative to zero gives the best ask:

$$
a^{*} \;=\; \frac{H + F}{2}
$$

(but never below *L*, where acceptance is certain). The best ask lies halfway between your floor and the *top* of what they might pay — not halfway between the bottom and top of their range `[FORMAL MODEL]`.

With Lena's floor of $70,000 and a belief that the firm's ceiling lies between $68,000 and $92,000, the best one-shot ask is $81,000. It is accepted 45.8% of the time and has an expected gain of $5,042 a year. A "safe" ask of $75,000 is accepted 70.8% of the time but is worth only $3,542 in expectation; a bold $90,000 is worth $1,667 `[FORMAL MODEL]`.

<!-- visual:ask -->

The model illustrates why both camps can be right, without settling the tactical question in general. When the range *H* − *L* is narrow — you know the market — the optimal ask is close to the buyer's true limit and going first captures it: Pinkley's case. When the range is wide, the best ask still has a large chance of rejection, and a first offer from the other side is valuable information that shrinks the range: Babcock and Laschever's case `[SYNTHESIS]`. This is a single take-it-or-leave-it comparison, not a model of what information either side should reveal strategically or how a counteroffer changes the other side's belief; a full treatment of whether to move first is a signalling and bargaining-strategy question this model does not formalise.

The model is deliberately severe. Real negotiations allow counteroffers, so a high ask is rarely fatal, which is why both books recommend anchoring somewhat above your target. But the severity is useful: it shows that an ask is a bet, and that its value depends on information you can often buy cheaply before the conversation — salary surveys, peers, recruiters, a competing offer. The acceptance probabilities above are this model's own assumption (a uniform belief about where the other side's limit falls), not a measured rate from any study; if your floor turns out to be at or above the top of what the other side could possibly pay, no ask clears both tests at once, and the honest answer is that no deal is available on these terms.

### The same equation in a shop window

Look at Equation 3 from the seller's side of a market. If a firm's customers have willingness to pay spread evenly between *L* and *H*, and each unit costs *v* to supply, then the share of customers who buy at price *p* is (*H* − *p*)/(*H* − *L*), profit per customer is (*p* − *v*) times that share, and the best price is (*H* + *v*)/2. It is Lena's equation with "floor" renamed "unit cost". A person setting an asking salary and a firm setting a list price are solving the same problem: choosing a point on the distribution of the other side's willingness to pay `[SYNTHESIS]`. The rest of this article borrows freely from the firm's toolkit for that reason.

## What one negotiation is worth over a career

The most quoted argument for negotiating a first salary is that the gap compounds. Babcock and Laschever give three examples, and this article re-computed each of them.

Their 22-year-olds: the negotiator banks the extra $5,000, plus every later difference as both salaries rise 3% a year, in an account earning 3%, until 65. "By the time he's ready to retire at sixty-five, that account contains $784,192" [Babcock, p. 5] `[PRACTITIONER]`. The MBA pair, $100,000 versus $115,000 at 30, end $1,519,486 apart; the 40-year-olds, $70,000 versus $77,000, $381,067 apart [Babcock, pp. 5–6].

#### Equation 4 — The value of a pay gap

If the first-year gap is *d*, it grows with raises at *g*, and each year's difference is invested at *r* at the end of the year for *n* years, the account holds the growing annuity from Article 1 of this series:

$$
V_n \;=\; d\,\frac{(1+r)^n - (1+g)^n}{r - g}
\;\xrightarrow{\;r\,=\,g\;}\; n\,d\,(1+r)^{n-1}
$$

With deposits at every age from the starting age to 65 inclusive — 44, 36 and 26 deposits — the formula returns $784,194, $1,519,486 and $381,068 `[FORMAL MODEL]`. All three of the book's figures are reproduced to within rounding.

So the arithmetic is right. The interpretation needs two corrections.

**The first is money illusion.** Babcock and Laschever's account earns 3% while pay rises 3% — rates close to the general inflation of recent decades. Define "today's dollars" precisely: deflate the balance by every year of assumed 3% inflation between now (age 22, before the first deposit) and the valuation date (age 65, immediately after the 44th deposit) — 44 years of deflation for 44 deposits, not 43. Done that way, the $784,194 is worth $213,592 in today's purchasing power, not simply *44 years times $5,000* (which would give $220,000): even the very first $5,000, deposited a full year from now, is already discounted by one year of inflation before it counts, and every later deposit is discounted by more. ($220,000 is what you get only if you divide by one fewer year than the number of deposits — an easy timing slip, since it happens to equal 44 × $5,000 exactly whenever the discount rate, raise rate and inflation rate are all assumed equal, which can look like confirmation when it is really an artifact of the mismatch.) Not investing the money at all, the negotiator simply receives $445,242 more pay over the career, in nominal dollars `[FORMAL MODEL]`. These are still large numbers. They are not three-quarters of a million dollars of purchasing power, and the real figure is closer to a fifth of a million than a quarter.

**The second is persistence.** The calculation assumes the gap never closes. In practice later raises, promotions and job changes often re-price people, partly competing the gap away — and sometimes widen it, since Pinkley and Northcraft note that salary history is used to set later offers [Pinkley, p. 6] `[PRACTITIONER]`. If the gap shrinks by half every eight years, the 22-year-old's $784,194 becomes $209,995 `[FORMAL MODEL]`. Which assumption is closer to the truth depends on the labour market, and these books do not measure it.

Pinkley and Northcraft offer an even larger claim: over a 50-year career that starts at $50,000, with 3–4% raises and a new job every eight years, men who negotiate "will receive $1,714,779 more" and women $1,040,917 more [Pinkley, p. 6] `[PRACTITIONER]`. The method is not stated precisely enough to reproduce. The closest reconstruction here — the 4.3% and 2.7% gains repeated at each job change and compounding, with 4% raises — gives $1,651,998 and $1,002,641 `[FORMAL MODEL]`: the same order of magnitude, under generous assumptions.

<!-- visual:gap -->

The fair summary: a single negotiation is worth a few percent of pay; whether that few percent becomes a large lifetime sum depends on whether the gap persists, and whether it is saved. The compounding examples assume the gap neither closes nor grows; later raises, promotions and job changes can shrink it (the $209,995 case above) but can just as easily widen it (Pinkley and Northcraft's point about salary history), so "persists forever" is a simplifying assumption, not a floor or a ceiling on what is possible — and the headline figures are nominal dollars, not today's purchasing power `[SYNTHESIS]`.

## Price is the strongest lever — and the most dangerous

Firms think about price differently from employees, and the difference is instructive. Dolan and Simon open *Power Pricing* with a simple identity: profit equals volume times price, minus costs [Dolan, ch. 1]. Their fictional company POWERSTAR sells a million units a year at $100, with a variable cost of $60 a unit and fixed costs of $30 million, for a profit of $10 million. Improve each driver by 10% and compare `[FORMAL MODEL]`:

| 10% improvement in… | New profit | Change |
|---|---|---|
| Price ($100 → $110) | $20 million | +100% |
| Variable cost ($60 → $54) | $16 million | +60% |
| Volume (1.0m → 1.1m units) | $14 million | +40% |
| Fixed costs ($30m → $27m) | $13 million | +30% |

"A 10% price improvement with no change in any other value yields a 100% profit improvement" [Dolan, ch. 2, p. 24] `[FORMAL MODEL]`. They cite Michael Marn and Robert Rosiello's observation that price improvements typically have "three to four times the effect on profitability as proportionate increases in volume" [Dolan, p. 24] `[PRACTITIONER]`.

The phrase that matters is "with no change in any other value." A higher price usually sells fewer units, and the same leverage works in reverse.

#### Equation 5 — How much volume a price change must win or may lose

Let the contribution margin be *m* = (*p* − *v*)/*p*, the share of each sale left after variable cost. A price change of *Δp* (as a fraction) leaves total contribution unchanged only if volume changes by

$$
\frac{\Delta Q}{Q} \;=\; -\,\frac{\Delta p}{m + \Delta p}
$$

which comes from setting (1 + *ΔQ/Q*)(*p*(1 + *Δp*) − *v*) equal to *p* − *v*. For POWERSTAR, *m* = 40%. A 10% price **cut** must raise volume by 33.3% just to stand still; a 10% price **rise** can afford to lose 20% of volume. With a 20% margin a 10% cut must *double* volume, while a 60% margin needs only 20% more `[FORMAL MODEL]`.

The asymmetry is the most useful single fact in pricing. Discounts are expensive precisely when margins are thin, and price increases are forgiving precisely when margins are thin. Dolan and Simon's own figure shows the boundary case: if a 10% increase costs POWERSTAR 20% of its volume, profit is unchanged at $10 million — the 100% gain from price is exactly cancelled.

<!-- visual:leverage -->

For a freelancer, *v* is small (most costs are time and overheads, not per-unit materials), so *m* is high and the break-even volume loss for a price rise is smaller than for a manufacturer — but the volume at stake is your own working hours, which brings us to elasticity.

## How sensitive are buyers?

Price elasticity measures how strongly volume responds to price: the percentage change in quantity divided by the percentage change in price. Dolan and Simon give the practitioner's rule — "if a price elasticity less than 1 is found, a price increase can immediately be recommended," because revenue rises and costs fall [Dolan, p. 30] `[PRACTITIONER]`. How elastic is demand in practice? They cite Gerard Tellis's review of 367 published estimates, which "found a mean absolute value of 1.76," and add that Tellis suspected the true average was nearer 2 to 2.5 because of estimation biases [Dolan, ch. 3, p. 74] `[EMPIRICAL]`.

#### Equation 6 — The best price under constant elasticity

If demand has the constant-elasticity form *Q* = *A p*^−*ε* with *ε* > 1, profit (*p* − *v*)*Q* is maximised where

$$
\frac{p^{*} - v}{p^{*}} \;=\; \frac{1}{\varepsilon}
\qquad\Longrightarrow\qquad
p^{*} \;=\; v\,\frac{\varepsilon}{\varepsilon - 1}
$$

the Lerner condition: the optimal margin is the inverse of the elasticity. With a $60 unit cost, elasticity 1.76 implies a price of $138.95 (a 56.8% margin); elasticity 2.5 implies exactly $100 — POWERSTAR's actual price and its 40% margin; elasticity 4 implies $80 `[FORMAL MODEL]`.

Two lessons hide in the curve. First, more sensitive buyers justify lower margins, and less sensitive buyers higher ones; a seller's margin is information about its customers. Second, profit is flat near the optimum. At elasticity 2.5, pricing 10% below the best price gives up 2.4% of maximum profit, and pricing 10% above gives up 1.5% `[FORMAL MODEL]`. Small mistakes are cheap; systematic underpricing, compounded over every sale, is not.

<!-- visual:elasticity -->

Constant elasticity is a local approximation, and the real curve can surprise. Dolan and Simon report a small company whose electric shaver looked like a Braun but cost much less; buyers read the low price as low quality, and "After the company doubled the price, market share quadrupled" [Dolan, p. 74] `[PRACTITIONER]`. Price is also a signal, which is one more reason "cheaper" is not automatically "more competitive" for a person selling expertise.

## Selling hours: the freelancer's arithmetic

Theo was paid the 2026 median: $1,232 a week, or $64,064 a year [BLS Q3 2026] `[EMPIRICAL]` — about $30.80 an hour over 2,080 paid hours. Going freelance, he plans to charge about double. Is that a raise?

An employer's cost of employing Theo was never just his wage. In September 2026, private employers in the United States spent an average of $47.39 per hour worked on compensation: $33.17 in wages and $14.22 in benefits — paid leave, insurance, retirement contributions and legally required payroll taxes, which include the employer's own matching share of Social Security and Medicare [BLS ECEC Sept 2026] `[EMPIRICAL]`. Benefits added 42.9% on top of wages. Freelance Theo must now fund the employer side of that package himself — insurance, retirement, and the roughly 7.65% employer FICA match baked into "benefits" — which the 42.9% load above stands in for. He also personally owes the self-employment tax: 15.3% of 92.35% of his net self-employment earnings, of which 12.4 points (Social Security) apply only up to the annual wage base and 2.9 points (Medicare) apply to all of it, plus an additional 0.9% Medicare surtax above IRS income thresholds [IRS 2026] `[EMPIRICAL]`. That is not a cost stacked *on top of* the benefit load — it is the employee-side counterpart to the payroll tax an employee already has withheld from their own gross wage, which is why this section compares gross wage to gross freelance revenue throughout, before either person's own taxes `[SYNTHESIS]`.

He also sells fewer hours than he works. Some weeks are holidays and illness; some hours go to finding clients, quoting, invoicing and learning. Only *billable* hours earn.

#### Equation 7 — The rate that replaces a salary

To replace a wage *W*, a benefit load *b*, and business overheads *O*, over *k* working weeks of *h* hours with a share *u* of them billable:

$$
r_{\text{required}} \;=\; \frac{W\,(1 + b) + O}{k\,h\,u}
$$

With *W* = $64,064, *b* = 42.87%, illustrative overheads of $8,000 a year, 46 working weeks of 40 hours and 60% of hours billable — 1,104 billable hours — Theo must charge **$90.15 an hour**, 2.93 times his old hourly wage. At 75% billable it is $72.12; at 50%, $108.18 `[FORMAL MODEL]`.

Run the equation backwards and *about double* looks different. At $61.60 an hour, Theo's income buys the same package as an employee wage of $42,001 — about two-thirds of what he left `[FORMAL MODEL]`. Double the hourly wage is a pay cut.

<!-- visual:rate -->

The weeks, hours, overheads and billable share are illustrative assumptions, not measured averages, and the calculator lets you replace every one of them. The structural point does not depend on them: an hourly rate has to carry everything an employer used to pay for and every hour no client pays for `[SYNTHESIS]`.

## Pricing outcomes instead of time

Equation 7 still treats time as the thing being sold. Enns argues that this is the deeper mistake. A firm can price inputs (hours and materials), outputs (a logo, a website) or value — the revenue gained or cost avoided by the client — and "these three categories of inputs, outputs, and value represent the three main pricing approaches, each of which can lead to significantly different prices" [Enns, ch. 3] `[CONCEPTUAL]`.

Time-based pricing has a perverse property that is easy to state mathematically. Under hourly billing, revenue is *r* × *h*: if Theo becomes twice as fast, he earns half as much for the same job. Under value pricing, the fee is a share *α* of the value *V* created for the client, and his effective hourly earnings are

$$
r_{\text{effective}} \;=\; \frac{\alpha\,V}{h}
$$

which *rises* as he becomes more efficient. Suppose a project will be worth $150,000 to a client and Theo can credibly charge 10% of that — $15,000. At 120 hours that is $125 an hour, against $10,800 billed hourly at $90; at 40 hours it is $375 an hour, against $3,600 billed hourly `[FORMAL MODEL]`. Hourly billing transfers the gains from skill to the client; value pricing lets the seller keep some of them.

Ronald Baker, who consulted with professional firms on exactly this shift, reports the ceiling's practical signature: a quoted hourly rate is a maximum the firm almost never collects in full, because "average realization rates in professional firms around the world are between 50 and 95 percent of the standard hourly rate" [Baker, p. 121] `[PRACTITIONER]`. The billable hour caps the upside — a faster Theo bills the same hours for less work — without protecting the downside already built into that gap between stated and collected rate.

<!-- visual:value -->

Enns reports a pattern from his consulting: most creative firms earn around $150,000 of adjusted gross income per full-time employee — "the median at or just below $150k" — while a separate group earning $250,000 and more "almost always value price their engagements" [Enns, ch. 3] `[PRACTITIONER]`. That is an adviser's observation of his own clients, not a sample, and it is open to the obvious reverse explanation that successful firms are the ones able to value price. Stephan Liozu's survey of 748 members of the Professional Pricing Society similarly found that firms with stronger pricing capabilities report better performance, and concluded that "companies have much more control than they think they do over the prices they charge" [Liozu, ch. 1] `[EMPIRICAL]` — again a correlation in self-reported data.

Value pricing also has preconditions the enthusiasts underplay. Someone has to estimate *V*, and buyers rarely volunteer it; Anderson and colleagues devote a whole book to documenting customer value because suppliers who cannot demonstrate it end up matching competitors' prices [Anderson, ch. 1] `[CONCEPTUAL]`. It suits work with measurable outcomes and is hard to apply where the outcome is diffuse or the client shares the risk.

### Many prices for one product

If customers value the same thing differently, one price must be wrong for most of them. Rafi Mohammed's central idea in *The Art of Pricing* is that "customers place different values on the same products," so the right strategy is several prices for several kinds of customer — early-bird menus, memberships, premium seating [Mohammed, ch. 1] `[CONCEPTUAL]`. Caldwell reports that offering lower and higher versions can produce "an increase of up to 50% in total income" [Caldwell, p. 34] `[PRACTITIONER]`, and Enns tells creative firms always to present three options, because "Human beings cannot subjectively perceive absolute values" — a buyer can judge an option only against another [Enns, Rule #2] `[CONCEPTUAL]`.

The psychology is sound; one of the numbers attached to it is not. Enns argues that a single take-it-or-leave-it proposal has "only two outcomes, 50% of which are positive and 50% of which are negative," so three options "increase the percentage of positive outcomes by half" [Enns, Rule #2] `[PRACTITIONER]`. Two possible outcomes do not imply equal probabilities, and nothing in the argument establishes the 50% or the improvement. Options plausibly help, through comparison and segmentation; the specific arithmetic is rhetoric `[SYNTHESIS]`.

## The limits of asking

Everything above can be misread as *always ask for more*. The sources themselves supply the counterarguments.

- **Most of the price is not negotiable.** Porter's point stands: productivity and the supply of competing workers set the level of pay; bargaining moves you inside a band that the market has already drawn [Porter, ch. 5]. Henry Ford's famous five-dollar day doubled most workers' pay because it paid *Ford* — "one of the finest cost-cutting moves we ever made," he said [Porter, p. 116] `[PRACTITIONER]` — and Porter attributes the generosity of such firms to their monopoly profits. The surplus available to share depends on the rents the employer earns.
- **Some zones are empty or rigid.** Fixed pay scales, collective agreements and public-sector grades narrow *β* almost to nothing; the lever there is *C* (a different grade or role) or *F* (another employer), not tactics.
- **Asking has costs, unevenly distributed.** The Bowles experiment is the clearest evidence in these books that the same request is received differently depending on who makes it [Babcock, p. 254]. Babcock and Laschever's response — a cooperative, "relentlessly pleasant" style that stays firm on substance — is advice for navigating a bias, not evidence that the bias is gone.
- **An anchor can end the conversation.** The Lincoln house sold at its price only after eighteen months on the market [Babcock, p. 193]. Equation 3 shows that every ask trades the size of the gain against the chance of any deal.
- **Practitioner evidence is selective.** The success stories in pricing books come from authors' clients and students. Surveys of pricing professionals and the AGI-per-employee patterns are correlations, open to reverse causation and to the survival of the firms that were asked.
- **Price discrimination has a fairness boundary.** Versioning and segment prices are legal and common, but charging different people different prices for the same thing can be perceived as unfair or, in some markets and for some protected characteristics, be unlawful.

None of this weakens the core argument. It sharpens it: the question is never just *should I ask for more?* but *which of the three layers is binding, and what does moving it cost?* `[SYNTHESIS]`.

## A diagnosis before a negotiation

The framework reduces to three questions, asked in order. Each has a different evidence test and a different remedy.

<!-- visual:diagnosis -->

For Lena, the diagnosis is a share problem: the zone exists, she knows roughly where it lies, and she has a credible floor. Information and a well-chosen ask are worth thousands a year. For Theo, it is first a ceiling problem disguised as a rate problem: hourly pricing caps what he can earn from becoming better at his work, and no negotiation tactic fixes that.

## What the books show, and what this article adds

- **From the books.** Value is comparative and set by the buyer's alternatives (Anderson, Kumar and Narus; Dolan and Simon). Wages follow productivity and labour supply (Porter). The bargaining zone, reservation values and the case for setting high targets (Babcock and Laschever; Pinkley and Northcraft). Evidence on who negotiates and how asking is received (Babcock and Laschever, citing Barron, Gerhart and Rynes, and Bowles, Babcock and Lai). Price leverage, break-even analysis and elasticity (Dolan and Simon; Tellis via Dolan and Simon). Pricing creative work by value and with options (Enns, Baker, Caldwell, Mohammed). Organisational pricing capability (Liozu).
- **From current data.** 2026 median earnings and the earnings ratio by sex (BLS), employer compensation costs (BLS), and self-employment tax rules (IRS, SSA).
- **This article's own work.** The three-layer diagnosis of underpayment; the bargaining equations applied to a worked example; the ask-under-uncertainty model and its use to reconcile the books' disagreement about first offers; the demonstration that an asking salary and a list price are the same optimisation; the re-computation of Babcock and Laschever's compounding examples and their real-dollar and persistence corrections; the attempted reconstruction of Pinkley and Northcraft's career totals; the POWERSTAR break-even and elasticity checks; the freelance-rate equation with 2026 cost data; and the critique of the claim that options improve the odds by half.

## Methods, data, and limitations

This article draws on ten books, listed in the references, read through topic-indexed passages and targeted chapters rather than cover to cover. One of them (Baker) was available only as page images and was read through optical character recognition. Quotations were checked character-for-character against the OCR'd source text by a script, and the single Baker quotation used in this article was separately checked by eye against the original scanned page image — that check also corrected its citation, from an earlier chapter to its actual location (ch. 17, p. 121). About fifty image-only pages scattered across five of the other books were not converted, and the books' tables and figures were not captured, so numbers are cited only where the running text states them. Page numbers are given where the printed page could be identified; EPUB editions are cited by chapter.

Several of the negotiation studies cited here are decades old and describe specific, dated samples, not current population-wide rates: the Gerhart and Rynes MBA-salary study is from 1991, the Bowles, Babcock and Lai hiring-evaluator experiment from 2007, and Babcock's Carnegie Mellon cohort comparison is a single school's classes of 2002 and 2005. They are evidence that these effects have been observed and measured in those settings, not current, generalisable population estimates, and this article does not treat them as such.

Every calculation is reproducible: the models are implemented once in Python for verification and once in TypeScript for the interactive figures, and automated tests require the two to agree, including boundary cases (a floor above the top of the buyer's possible range, a degenerate single-value ceiling belief, and a price cut large enough to eliminate the contribution margin). The ask model assumes a uniform belief about the other side's limit and a single take-it-or-leave-it offer — its acceptance probabilities are the model's own assumption, not a measured rate, and it does not formalise counteroffers or strategic information revelation; the elasticity model assumes constant elasticity; the freelance model compares gross wage to gross freelance revenue, before either person's own income tax, and treats the BLS average benefit load as a proxy for what a self-employed person must separately fund. Lena, Theo, the POWERSTAR company and every slider default are illustrations, not data, and none of the figures is a forecast of any individual's pay.

## References

### Books

- Anderson, James C., Nirmalya Kumar, and James A. Narus. *Value Merchants: Demonstrating and Documenting Superior Value in Business Markets.* Boston: Harvard Business School Press, 2007. Cited: chs. 1–2.
- Babcock, Linda, and Sara Laschever. *Ask For It: How Women Can Use the Power of Negotiation to Get What They Really Want.* New York: Bantam Books, 2008. Cited: pp. 5–6, 14–15, 41, 85–86, 193–194, 254.
- Baker, Ronald J. *Implementing Value Pricing: A Radical Business Model for Professional Firms.* Hoboken, NJ: John Wiley & Sons, 2011. Cited: ch. 17 ("The Deleterious Effects of Hourly Billing"), p. 121.
- Caldwell, Leigh. *The Psychology of Price.* Richmond: Crimson Publishing, 2012. Cited: pp. 34, 68.
- Dolan, Robert J., and Hermann Simon. *Power Pricing: How Managing Price Transforms the Bottom Line.* New York: The Free Press, 1996. Cited: chs. 1–3, pp. 24, 30, 74.
- Enns, Blair. *Pricing Creativity: A Guide to Profit Beyond the Billable Hour.* RockBench Publishing, 2018. Cited: Introduction; ch. 3; Rules #2–#3.
- Liozu, Stephan M. *The Pricing Journey: The Organizational Transformation Toward Pricing Excellence.* Stanford, CA: Stanford Business Books, 2015. Cited: ch. 1.
- Mohammed, Rafi. *The Art of Pricing: How to Find the Hidden Profits to Grow Your Business.* 2005. Cited: ch. 1.
- Pinkley, Robin L., and Gregory B. Northcraft. *Get Paid What You're Worth: The Expert Negotiators' Guide to Salary and Compensation.* New York: St. Martin's Press, 2000. Cited: pp. 4–7, 76–78.
- Porter, Eduardo. *The Price of Everything: The Cost of Birth, the Price of Death, and the Value of Everything in Between.* London: William Heinemann, 2011. Cited: ch. 5, pp. 114–116.

### Studies cited through the books

- Bowles, Hannah Riley, Linda Babcock, and Lei Lai. "Social incentives for gender differences in the propensity to initiate negotiations: Sometimes it does hurt to ask." *Organizational Behavior and Human Decision Processes* 103, no. 1 (2007): 84–103. (Via Babcock and Laschever.)
- Gerhart, Barry, and Sara Rynes. "Determinants and Consequences of Salary Negotiations by Male and Female MBA Graduates." *Journal of Applied Psychology* 76 (1991): 256–262. (Via Pinkley and Northcraft.)

### Data and official sources

- U.S. Bureau of Labor Statistics. *Usual Weekly Earnings of Wage and Salary Workers, Third Quarter 2026* (USDL-26-1604, October 21, 2026). [bls.gov](https://www.bls.gov/news.release/wkyeng.nr0.htm)
- U.S. Bureau of Labor Statistics. *Employer Costs for Employee Compensation — September 2026* (USDL-26-1860, December 16, 2026). [bls.gov](https://www.bls.gov/news.release/ecec.nr0.htm)
- Internal Revenue Service. "Self-employment tax (Social Security and Medicare taxes)." [irs.gov](https://www.irs.gov/businesses/small-businesses-self-employed/self-employment-tax-social-security-and-medicare-taxes)
- Social Security Administration. "Contribution and Benefit Base." [ssa.gov](https://www.ssa.gov/oact/cola/cbb.html)

### Figure credits

All figures and interactive tools were built for this article. Lena, Theo and all scenario inputs are hypothetical; POWERSTAR is Dolan and Simon's illustrative company. Numbers in the text are computed by the article's verification scripts and checked against the interactive implementation by automated tests.
