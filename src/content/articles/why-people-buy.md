## Mrs. Carter's morning

In 1925 a Stanford psychologist named Edward K. Strong Jr. opened his chapter on buying with a
housewife writing a grocery list. Mrs. Carter adds bread and specifies the brand. The grocer has
been sending one that is "too crumbly for toast." She adds butter, eggs and sugar "with little
consideration." She notices that the grocer's tomato soup costs more than the chain store's (12½
cents a can against 10) and orders two cans from him anyway: "I really haven't time to go over today,
so I might as well pay the nickel extra." An advertisement on
the back of a magazine reminds her about canned peaches, so she orders peaches. A saleswoman rings
the bell to demonstrate a new baking powder. Mrs. Carter, who has used the same brand since she cut
out cookies with its tin in her grandmother's kitchen, shuts the door on her (Strong 1925, ch. II)
`[PRACTITIONER]`.

Strong presents the scene as "typical". It is an illustration, not a case record. But nearly every question this article
asks is already in it. Why does a buyer pay a known premium (the extra nickel) without a second
thought? Why does one advertisement work and one saleswoman fail? Why does a habit formed in
childhood beat a better argument? And the question that runs underneath the rest: what is a seller
actually trying to produce? Is it this sale, or the next one?

Fifteen books written between 1906 and 1935 by salesmen, sales managers, professors and one
psychologist form the source material for this article. Most of them are practical manuals, and most
of their advice is moral: be honest, serve the customer, never overload a buyer. The books that
discuss it agree that honesty pays, and some are surprisingly candid about the cases where it doesn't. What
they never do is say *exactly when* it pays. This article builds the missing piece. It treats a
purchase as a forecast made under uncertainty, then follows that forecast through a funnel, a cost, a
customer's lifetime and a choice between two ways of selling. At the end the old moral claim becomes
a precise inequality, and the inequality shows both when the old writers' advice holds and when it
fails.

<!-- visual:buying-formula-diagram -->

> **How to read this article**
>
> Claims carry the series' evidence labels: `[PRACTITIONER]` for a source author's advice or
> experience, `[CONCEPTUAL]` for an author's argument, `[EMPIRICAL]` for a number a source reports
> from observation, `[FORMAL MODEL]` for a result that holds inside a stated mathematical model,
> and `[SYNTHESIS]` for this article's own interpretation. Every equation is also tagged by kind.
> An **identity** is true by definition for any valid inputs. A **model** is true only under its
> stated assumptions. An **illustration** uses numbers chosen by the author to show how a model
> behaves; they are not measurements. None of the fifteen books reports modern measurements of
> conversion, retention or acquisition cost, and this article does not invent any. The article is an
> original theoretical synthesis of historical sales literature. It is not an empirical test of how
> well any sales strategy works today. Every calculation
> was reproduced in Python; the code, the tests and every printed number are part of the article's
> verification record.

## Part I — What a purchase is

### Four elements, not three

Strong reduced Mrs. Carter's morning to a short list. "The mental processes involved in a purchase
when reduced to their simplest elements are": want, solution, purchase (Strong 1925, ch. II)
`[CONCEPTUAL]`. A want is "some difficulty" or "a deficiency of satisfaction". The solution is always
two choices at once: a *commodity* (soap flakes) and a *trade name* (Ivory, not Lux). Strong
stretches "trade name" to cover the store and the person. Buying tea "from Smith who calls at the
door, not from Jones" is a trade-name choice too.

Then he adds a fourth element, and the reason he gives is the key to this whole article. Mrs. Carter
orders Ivory flakes because they worked last time; had they not, "she would have tried something
else." So, Strong writes, "because today nearly all selling organizations are interested in repeat
orders, it is necessary to add a fourth element to our analysis of a purchase": **satisfaction**
`[CONCEPTUAL]`. The purchase is not the end of the process. It is the moment the buyer's forecast
gets tested.

Strong's finished diagram, his "buying formula", runs along a central line: want → commodity →
trade name → purchase → satisfaction (or dissatisfaction). Two dotted supports hang off it. The
buyer needs **reasons**, evidence that the commodity is adequate, and **pleasant feelings** toward
both commodity and trade name. "To insure purchase the commodity must be considered adequate and
also pleasing" `[CONCEPTUAL]`. Most of the time, he adds, neither support is active: "The majority
of objects that are bought are purchased with scarcely a thought as to why, and with a minimum of
feeling" `[CONCEPTUAL]`. Reasons and feelings are the *defences* of a habit. They come out only when
a friend's remark, a rival salesman or an advertisement challenges it.

Strong offers one small count in support, relayed from an unnamed investigator. Of 69 sales in a drug
store one morning, 32 were asked for by brand, 23 "without reference to brand", and 14 were chosen
from goods on display (Strong 1925, ch. II) `[EMPIRICAL]`. That is 46% by brand, 33% unbranded, 20%
from display. It is one store, one morning, reported second-hand, so it is an illustration of the
idea, not evidence of its size. Strong also notes the investigator's observation that branded
requests took "considerably less time" to serve, which matters later: habits are cheap to sell to.

### A short history of one slogan

Strong also records where the most famous formula in selling came from. In 1898 the advertising
teacher E. St. Elmo Lewis "used the slogan, 'Attract attention, maintain interest, create desire,'"
and later added "get action". Then "About 1907, A. F. Sheldon made the further addition of 'permanent
satisfaction' as essential to the slogan" (Strong 1925, ch. I) `[CONCEPTUAL]`. (The Sheldon volume in
this article's corpus contains his later lessons and does not include that passage, so the
attribution rests on Strong's account.) Strong's comment on the episode is the thesis of his book:
"Very few in 1907 felt the need for the last phrase, but on every hand today is heard the necessity
for rendering service, of securing the goodwill of the buyer, of selling him what he needs, of
establishing permanent satisfaction."

The history is small but revealing. Selling theory started as a theory of *getting the first sale*:
attention, interest, desire, action. Within a decade it had grown a fifth term pointing past the sale,
toward the buyer's experience afterwards, and by 1925 Strong could treat that term as the point of
the whole exercise. The rest of this article asks why that fifth term matters
economically, and it answers in numbers.

### The formula as a chain of chances

Strong warned against taking his own diagram too literally: "any formula which represents mental
processes is inadequate and tends to misrepresent the facts" `[CONCEPTUAL]`. With that warning in
place, the formula can still be read in a way Strong did not write down. Each arrow is a step that
may or may not happen. A prospect may or may not feel the want, may or may not think of this
commodity, may or may not think of *this* trade name, may or may not buy, and may or may not be
satisfied. Selling is the business of raising the odds at each step `[SYNTHESIS]`.

That reading turns three vague questions into three precise ones. When does a buyer decide the odds
are good enough to buy (Part II)? How do the odds at each step combine (Part III)? And what is the
last step, satisfaction, worth to the seller (Parts V–VII)?

## Part II — Buying under uncertainty

### A purchase is a bet

Every buyer is uncertain about the one thing that matters: whether the goods will satisfy. Mrs.
Carter is sure about Ivory flakes because she has used them, and unsure about the new starch: "I don't
suppose it will come up to the advertisement, nothing does, quite." The simplest honest model of that
uncertainty treats the purchase as a bet with two outcomes.

**Equation 1 — model (expected surplus of one purchase).** Let *q* be the probability the buyer
assigns to the goods turning out satisfactory. Let V₁ be what satisfactory goods are worth to the
buyer and V₀ what unsatisfactory goods are worth (both in dollars, both at least zero), and let *p*
be the price. Suppose the seller offers to refund a fraction *g* of the price if the goods
disappoint (*g* = 1 is a full money-back guarantee), and claiming the refund costs the buyer a
hassle *h* in dollars. With no refund there is nothing to claim, so the hassle that actually applies,
the **effective hassle**, is

$$
h_{\text{eff}} = \begin{cases} h & \text{if } g > 0 \\ 0 & \text{if } g = 0 \end{cases}
$$

The buyer's expected surplus is

$$
S = q\,V_1 + (1-q)\,\bigl(V_0 + g\,p - h_{\text{eff}}\bigr) - p
$$

The buyer buys when *S* > 0, declines when *S* < 0 and is indifferent at exactly *S* = 0. Every symbol is a *belief* or a
*valuation* held by the buyer. Nothing here says the beliefs are correct. That gap between what the
buyer believes and what is true turns out to be the whole subject of Part VI `[FORMAL MODEL]`.

Setting *S* = 0 and solving for the price gives the highest price this buyer will pay, the
**reservation price**:

$$
p^{*} = \frac{q\,V_1 + (1-q)\,(V_0 - h_{\text{eff}})}{1 - (1-q)\,g}
$$

Write the numerator as *N* (the surplus the buyer would get if the goods were free) and the
denominator as *D*, so that *S* = *N* − *D*·*p*. The denominator lies between 0 and 1. It equals 1 with
no refund, and the formula collapses to the familiar expected value *q*V₁ + (1 − *q*)V₀. It falls
toward 0 as the refund becomes complete and failure becomes certain. The formula gives a positive
reservation price only when *D* > 0 and *N* > 0. The other cases have their own meanings:

- *N* = 0: the buyer is indifferent at a price of exactly zero and declines any positive price, so *p*∗ = 0 is genuine.
- *N* < 0: the buyer declines even free goods (for example, when the hassle of a refund outweighs everything else). There is **no acceptable price**, which is different from a reservation price of zero.
- *D* = 0, which happens only at exactly *q* = 0 and *g* = 1: the buyer is sure to be disappointed and sure to get every cent back, so price cancels out of the decision entirely. No reservation price exists. She buys at every price if V₀ exceeds the hassle, declines at every price if it falls short, and is indifferent at every price if the two are equal.

A denominator that is small but positive is not a special case. It gives a finite reservation price,
possibly a very large one. The verification code and the calculator report each of these states by
name rather than showing a misleading zero or an infinity `[FORMAL MODEL]`.

### Marden's trust premium

Orison Swett Marden, writing in *Selling Things*, describes the most common use of this equation
without any algebra: "many prefer to pay more for articles in a reliable store that guarantees their
quality than to buy similar articles at a much lower price in an unreliable store. People are afraid
to go into unreliable places. They have a feeling that they will be swindled in some way; that the
lower price only covers up poor quality" (Marden, pp. 119–120) `[PRACTITIONER]`.

Equation 1 puts a number on "pay more". Take an illustrative article worth V₁ = $120 to the buyer if
it is good and V₀ = $10 if it is not. At a store the buyer trusts, she puts *q* = 0.9; at a store she
doesn't, *q* = 0.6. With no guarantee her reservation prices are

$$
p^{*}_{\text{reliable}} = 0.9(120) + 0.1(10) = \$109, \qquad p^{*}_{\text{unreliable}} = 0.6(120) + 0.4(10) = \$76
$$

The difference, $33, is the most this buyer will pay for the reliable store's reputation on this one
item. It is a pure **trust premium**, produced entirely by the difference in *q* `[FORMAL MODEL]`.
Nothing about the article itself differs. Marden's last clause adds a second effect the model does not
capture: a *low* price can itself lower *q*, because the buyer reads it as a sign of poor quality.
Equation 1 takes *q* as given, so it treats price and belief as independent. That is listed among
the limitations at the end.

### The money-back guarantee

Two of the source books single out the guarantee. Arthur Dunn calls "agreeing to give money back to a
dissatisfied customer (the consumer) ... one of the strongest methods of getting confidence" (Dunn
1919) `[PRACTITIONER]`. Worthington Holman, writing for sales managers, finds it remarkable that the
policy took so long to arrive: "It is so obviously to the advantage of the seller to insure the
customer's satisfaction and confidence, that one is surprised that the centuries of trade slipped by
with no sign of such a desirable relationship" (Holman 1912) `[PRACTITIONER]`.

Equation 1 shows what the guarantee does. Give the *unreliable* store a full refund (*g* = 1) and
let the buyer expect $15 of hassle in claiming it. Her reservation price there rises from $76 to

$$
p^{*} = \frac{0.6(120) + 0.4(10 - 15)}{1 - 0.4(1)} = \frac{70}{0.6} \approx \$116.67
$$

which is *above* the $109 she would pay at the trusted store with no guarantee `[FORMAL MODEL]`. At
a price of $90, the same buyer's expected surplus at the unreliable store goes from −$14 (decline)
to +$16 (buy). The guarantee is a substitute for trust. It moves the risk of disappointment from the
buyer to the seller, so the buyer's own pessimism about *q* matters less.

There is a catch, and it explains why guarantees did not simply replace reputation. The calculation
assumes the refund will actually be paid. A guarantee from a seller the buyer suspects of swindling
is itself a promise with its own *q*. Writing *g* as an expected refund rather than a printed one,
the buyer who doubts the guarantee discounts it, and the calculation slides back toward the
no-guarantee case `[SYNTHESIS]`. A guarantee transfers trust; it cannot create it from nothing.
Dunn adds a related warning aimed at sellers. A guarantee of *quality* to the consumer must never
become a guarantee of *sale* to the dealer, because "to guarantee the sale of a product will lessen
the dealers confidence in it" `[PRACTITIONER]`. An offer that is too generous can lower *q* instead of
raising it.

<!-- visual:purchase-decision-calculator -->

### Three kinds of "too expensive"

The model also sorts the objection every salesman hears most. Norris Brisco's 1921 textbook states it
flatly: "Objections to price are the most frequent of all objections" (Brisco 1921) `[PRACTITIONER]`.
He divides them into three classes. Some customers mean that the price is more than they can afford.
Some object "solely for the sake of argument". And some "sincerely believe that the prices are too
high for the goods."

Read through Equation 1, these are three different things, and they need three different responses
`[SYNTHESIS]`:

1. **A budget constraint.** The buyer's *p*∗ may exceed the price, but she cannot pay it. No argument about value helps; such customers, Brisco writes, "desire a cheaper grade of goods." Arguing quality at someone who cannot pay, he warns, is "not the cause of the objection made, and the customer knows it."
2. **A bargaining move.** *S* is already positive; the objection is an attempt to take more of it. Walter Moody, writing from twenty years on the road, puts the same point bluntly: "In nine cases out of ten, when a buyer questions your prices he is merely testing your nerve as a salesman." And he notes why yielding is costly beyond the single sale: "you are done for on price-getting with that buyer as long as you travel that territory" (Moody 1909) `[PRACTITIONER]`. A concession is a signal that changes every *future* negotiation with that buyer.
3. **A genuine valuation gap.** The buyer's V₁ or *q* is too low for the price. This is the only class that information can fix. Strong's advice on the order of a presentation follows directly: the "sale will be lost if the price is announced before the value of the goods is clear to the prospect" (Strong 1925, ch. XXVIII) `[PRACTITIONER]`. Price is the one term of *S* the buyer already knows exactly. Mention it first, and the buyer judges a certain cost against a value she doesn't yet see.

Frank Farrington, writing for retail salesmen in 1918, gives the line that connects this part to the
rest of the article: "The buyer thinks of the price while he is buying, but he thinks of the quality
while he is using" (Farrington 1918) `[PRACTITIONER]`. Price enters Equation 1 once, at the moment of
purchase. Quality is what *q* is *about*, and it keeps arriving for as long as the goods are in use.

## Part III — The funnel

### A ladder with missing rungs

Robert Ruxton, teaching printers how to write advertising in 1922, drew the sequence attention →
interest → desire → action as a ladder that readers climb. "Every missing rung, however, eliminates
people who would otherwise climb." An advertisement strong on attention but weak on the rest "has three
points of elimination, and if these losses could be seen advertisers would be staggered at their
enormity" (Ruxton 1922) `[PRACTITIONER]`.

Ruxton's ladder is what is now called a **funnel**, and its arithmetic is an identity.

**Equation 2 — identity (funnel).** If *N*₀ people enter and a fraction *r*ᵢ of those reaching
stage *i* pass it, then after *n* stages

$$
N_n = N_0 \prod_{i=1}^{n} r_i, \qquad R = \frac{N_n}{N_0} = r_1\, r_2 \cdots r_n
$$

where *R* is the overall conversion rate. This is true by definition: each *r*ᵢ is defined as a ratio
of consecutive counts, and the ratios telescope `[FORMAL MODEL]`. It says nothing about *why* people
drop out, and nothing about whether improving one stage would change the others.

### The only real funnel in the corpus

None of the fifteen books reports a customer funnel with real counts. Strong reports one for
*recruiting salesmen*, and it is a vivid case of how fast a product of fractions shrinks. A company
selling an "intangible" ran 888 newspaper advertisements. From the 11,983 replies, Strong reports, "5,537 men were
asked to call. Only 3,951 did so. From this number 521 men were hired and given a month's intensive
training course at their own expense. Of these, 255 finished and started work. And 87 finally
succeeded and remained with the company." Strong's verdict: "Seven-tenths of 1 per cent of those
originally considered made good" (Strong 1925, ch. I) `[EMPIRICAL]`.

The stage rates implied by those counts are 46.2% (asked to call), 71.4% (actually called), 13.2%
(hired), 48.9% (finished training) and 34.1% (succeeded and stayed). Their product is 87/11,983 =
0.726%, matching Strong's "seven-tenths of 1 per cent" `[FORMAL MODEL]`. The 888 advertisements are
not a stage: about 13.5 replies per advertisement is a ratio, not a probability, so it sits outside
the product. This is a hiring pipeline, not a sales pipeline. It is used here because it is real and
because the arithmetic is identical.

<!-- visual:strong-recruiting-funnel -->

### Which rung to fix

Equation 2 has a property that looks like a paradox. Raise *any* stage by 10%, as a proportion of
itself, and the output rises by exactly 10%, whichever stage you pick. Taking logarithms,
ln *R* = Σ ln *r*ᵢ, so the elasticity of *R* with respect to each *r*ᵢ is exactly 1:

$$
\frac{\partial \ln R}{\partial \ln r_i} = 1, \qquad \frac{\partial R}{\partial r_i} = \frac{R}{r_i}
$$

The second expression resolves the paradox. Improvements in practice are usually made in
*percentage points*, not proportions, and one point is worth the most at the stage with the smallest
rate. In Strong's funnel, one extra percentage point at each stage, one at a time, adds:

| Stage | Rate | Output gain from +1 point | Extra successes (of 87) |
|---|---|---|---|
| Asked to call | 46.2% | +2.2% | 1.9 |
| Actually called | 71.4% | +1.4% | 1.2 |
| Hired | 13.2% | +7.6% | 6.6 |
| Finished training | 48.9% | +2.0% | 1.8 |
| Succeeded and stayed | 34.1% | +2.9% | 2.5 |

The weakest rung, hiring at 13.2%, gives more than five times the leverage of the strongest
`[FORMAL MODEL]`. Ruxton's instinct to look for the missing rung is correct as arithmetic. Two caveats
keep it honest. First, a point at a low-rate stage may be much more expensive to win than a point
elsewhere; the table compares *effects*, not *costs*. Second, the stages are not independent in
reality. Hiring more of the people who called would very likely lower the share who later succeed,
because the marginal hire is weaker. The identity holds; the one-stage-at-a-time thought
experiment is a model, and a crude one.

Norval Hawkins makes the companion point for the salesman's own last rung: "the measure of success
in selling is not 100% of closed sales" (Hawkins, *Certain Success*) `[PRACTITIONER]`. Every *r*ᵢ is
below one. The only question is which one to work on.

<!-- visual:funnel-leverage-simulator -->

## Part IV — What a customer costs

### Acquisition cost is a ratio

Early in his first chapter Strong makes an economic argument, not a psychological one. A Congressional report on
distribution had found "no excessive profits" in many trades, so lower prices could not come from
lower margins. "There remains the possibility of decreasing the price of goods by decreasing the cost
of selling those goods" (Strong 1925, ch. I) `[CONCEPTUAL]`. The cost of selling one customer is the
quantity his book is ultimately about.

**Equation 3 — identity (acquisition cost).** If reaching each prospect costs *c* dollars and a
fraction *R* of prospects become customers, the cost of acquiring one customer is

$$
\text{CAC} = \frac{c}{R}
$$

This is an accounting identity: total spending divided by customers won. It is undefined when *R* = 0
(no customers, so no cost per customer), and the verification code refuses that input rather than
returning infinity `[FORMAL MODEL]`. The modern name *customer acquisition cost* does not appear in
any of the fifteen books. The concept does, in Strong's "cost of selling" and in the axioms he quotes
from Sidney Anderson, one of which holds that it "costs more to sell a commodity for which consumer
demand has not been definitely established" than one whose demand already exists (quoted in Strong
1925, ch. VI) `[CONCEPTUAL]`.

An illustration: if each sales contact costs $5 and 2% of contacts buy, then CAC = $5 / 0.02 = $250.
If each purchase leaves $100 of margin, the first sale repays only 40% of what it cost to win; the
seller needs 2.5 purchases from that customer just to break even `[FORMAL MODEL]`. Whether this
customer was worth acquiring depends entirely on what happens after the first sale. That is the
subject of Part V.

### The "law of average"

Ruxton distinguishes two kinds of seller. The positive salesman "works intensively", turning
individual prospects into buyers. The "negative" one, the constant plugger, simply covers enough
people that "by the Law of Average" he finds "someone eventually who wants to buy." Mass advertisements
work the same way: put into a small-circulation medium they "would hardly pay their way"; in a large
one, "they may pay their way", because the law of average "gets to work as numbers are covered"
(Ruxton 1922) `[PRACTITIONER]`.

That is a break-even calculation.

**Equation 4 — model (campaign break-even).** A campaign reaching *N* people has fixed cost *F*,
variable cost *c* per person reached, conversion *R* and margin *m* per sale. Its expected profit
and break-even reach are

$$
\Pi(N) = N R m - F - N c, \qquad N^{*} = \frac{F}{R m - c}
$$

provided *Rm* > *c*. If each contact costs at least as much as it is expected to earn, no reach
repays the fixed cost and *N*∗ does not exist `[FORMAL MODEL]`. Ruxton's claim about circulation
follows: the same weak advertisement loses money below *N*∗ and makes money above it. With an
illustrative $2,000 advertisement, a 0.1% response and $20 margin per sale (and no per-reader cost),
*N*∗ = 100,000 readers. At 50,000 readers the expected result is −$1,000; at 250,000 it is +$3,000
`[FORMAL MODEL]`. This is an *expected* value. A small campaign is a gamble on a handful of responses,
and its actual result can miss the expectation badly in either direction, which a pure expected-value
calculation does not show.

<!-- visual:acquisition-cost-calculator -->

## Part V — What a customer is worth

### A customer is a habit

Strong's sixth chapter carries his book's thesis in its title: "A Customer, Not a Sale, the Objective
of Selling." He opens with a line from the British advertising man Thomas Russell: "Advertising sells
the goods once. The goods must sell the goods thereafter" (quoted in Strong 1925, ch. VI)
`[CONCEPTUAL]`. Then he defines the term: "A customer is one who has a habit of buying certain things
in a certain place" `[CONCEPTUAL]`. And he explains why that matters economically: "it costs money and
effort to form a habit of buying. Once the habit is established the buyer tends to continue buying."

The practitioners agree, in their own idiom. "One permanent customer is worth many transient
buyers," writes Nathaniel Fowler (Fowler 1911) `[PRACTITIONER]`. Brisco defines salesmanship itself
as "the ability to sell goods at a profit, and to the mutual benefit of seller and buyer", and
adds that "A sale does not end with the passing of goods but is in operation as long as the goods
are in use" (Brisco 1921) `[CONCEPTUAL]`. Strong cites a Los Angeles furniture store, Barker
Bros., which held that "customers with 'the habit of coming to the store' are worth much more than
the ability of a salesman to sell big orders by the high-pressure method." One of its salesmen sold
close to $50,000 in a month, and "not one of his customers was new" (quoted in Strong 1925, ch.
VI) `[PRACTITIONER]`. That is a single reported month at a single store, offered as an example, not
a measurement.

### What "worth much more" means

None of the books says *how much* more. The simplest model that can answer is a geometric one.

**Equation 5 — model (value of a newly won customer).** A customer buys once now (period 0) and
then, in each later period, is still buying with probability *r* (the **retention rate**), the same
every period and independent of history. Each period of buying leaves margin *m*. Future money is
discounted at rate *d* per period. The expected discounted margin from one new customer is

$$
\text{LTV} = \sum_{t=0}^{\infty} m \left(\frac{r}{1+d}\right)^{t} = m\,\frac{1+d}{1+d-r}
$$

The sum is geometric with ratio *r*/(1 + *d*), which is below 1 whenever *r* < 1 or *d* > 0. The
single excluded case is *r* = 1 with *d* = 0: a customer who never leaves, with money that never
loses value, is worth an infinite amount, and the code rejects that input instead of returning
infinity. Without discounting, the expected number of purchases (including the first) is 1/(1 − *r*)
`[FORMAL MODEL]`.

With illustrative numbers, *m* = $100 per year, *r* = 0.7 and *d* = 0.08:

$$
\text{LTV} = 100 \times \frac{1.08}{1.08 - 0.7} = 100 \times \frac{1.08}{0.38} \approx \$284.21
$$

The undiscounted expected number of purchases is 1/0.3 ≈ 3.33. Drop retention to 0.3 and the same
customer is worth $138.46; at 0.9 she is worth $600. A customer who never returns (*r* = 0) is worth
exactly one margin, $100 `[FORMAL MODEL]`.

Combine this with Part IV's $250 acquisition cost. At *r* = 0.7 the customer returns about $34 more
than she cost to win; at *r* = 0.3 she loses the seller $111.54 `[FORMAL MODEL]`. The same
advertising campaign, the same conversion rate and the same price are profitable or ruinous depending
on a number that no one sees on the day of the sale.

### The share of value that arrives after the sale

Equation 5 gives a compact version of Russell's line. The first purchase is worth *m*, so the share of
a customer's value that arrives *after* the first sale is

$$
1 - \frac{m}{\text{LTV}} = \frac{r}{1+d}
$$

This is an identity inside the model `[FORMAL MODEL]`. At *r* = 0.7 and *d* = 0.08 it is 64.8%:
nearly two-thirds of what this illustrative customer is worth is still in the future on the day she
first buys. "The goods must sell the goods thereafter" is, in this model, a statement about which
of two numbers is bigger.

Marden notices a channel the model leaves out. "The satisfied customer is a perpetual advertisement.
He not only comes again, but he sends his friends" (Marden, p. 120) `[PRACTITIONER]`. Brisco says
the same. Referrals would add a further term to Equation 5, the customers a customer brings, which
makes the value of satisfaction *larger* than the model shows. It is left out because none of the
sources gives any basis for its size, and a guessed referral rate would dominate the result.

<!-- visual:customer-value-explorer -->

## Part VI — Honest and high-pressure selling

### What the old books agree on

Book after book in the corpus condemns the quick, forced sale. Fowler: the shrewd
salesman "may over-load the customer to his loss and to the transient benefit of the seller. This may
give present profit, but is suicidal in the end" (Fowler 1911) `[PRACTITIONER]`. James Samuel Knox:
"If we are ambitious to make all we can out of to-day's transaction, regardless of the effect upon
the future, we cannot call ourselves business builders, but business killers" (Knox 1926, p. 128)
`[PRACTITIONER]`. Marden: "You may bring customers to your store once by shrewd schemes and
advertising, but you cannot hold them by this means alone" (Marden, p. 120) `[PRACTITIONER]`.

Strong adds a mechanism. High-pressure selling, "the exact opposite of selling in terms of needs",
works on emotion, and "Its defect is that after the buyer 'comes to' he is dissatisfied and
frequently cancels the order." He cites a life-insurance salesman who "had lost, on the average,
$25,000 of business every year after he had received checks for the policies" because he gave his
prospects no reasons, only feelings (Strong 1925, ch. XIV) `[PRACTITIONER]`.

Two of the books also concede the exception, and it is the more interesting half. Knox admits that
dishonesty is "sometimes temporarily profitable" (Knox 1926, p. 128). His example of it is the
merchant who "disgusts trade and drives it away by marking $2.00 shirts up to $2.50 and then marking
them down to $1.95," set against Marshall Field's reputation for reliability. Brisco is precise about the boundary: "The only case in which selling customers what they do
not wish does not interfere with business is where the business is entirely transient" (Brisco 1921)
`[CONCEPTUAL]`.

So the old literature holds two claims at once. Honest selling pays, *except* when it doesn't. The
next section states exactly when each holds.

### The model

Compare two ways of approaching the same prospect, **honest** (h) and **pressure** (p). Each style
has three numbers:

- *c*, the conversion probability: the chance the prospect signs.
- *k*, the cancellation probability: the chance a signed sale is undone before it earns anything (Strong's insurance applicants who "refused to be examined or frankly demanded the check back").
- *r*, the retention rate: once a sale is kept, the chance per period that the customer keeps buying.

Margin *m* and discount rate *d* are the same for both styles.

**Equation 6 — model (value of one prospect).** Combining a kept first sale with Equation 5, the
expected discounted margin from approaching one prospect is

$$
W = c\,(1-k)\,m\,\frac{1+d}{1+d-r}
$$

for each style. Pressure is assumed to win the first sale more often after cancellations are counted.
That advantage is measured by the ratio of kept first sales:

$$
A = \frac{c_p\,(1-k_p)}{c_h\,(1-k_h)}
$$

The threshold below needs four conditions, which hold in every example in this article: the margin
is positive (*m* > 0), each style keeps some sales (*c*ₕ(1 − *k*ₕ) > 0 and *c*ₚ(1 − *k*ₚ) > 0, so *A*
is a positive number), and each customer's value is finite (*r* < 1 or *d* > 0). Honest selling is
worth more per prospect exactly when *W*ₕ > *W*ₚ. Dividing both sides by the common factor
*m*(1 + *d*) and by *c*ₕ(1 − *k*ₕ), and using the fact that both denominators 1 + *d* − *r* are
positive, this becomes (1 + *d* − *r*ₚ)/(1 + *d* − *r*ₕ) > *A*, which rearranges to a
threshold on honest retention:

$$
r_h > r_h^{*} = 1 + d - \frac{1 + d - r_p}{A}
$$

At *r*ₕ = *r*ₕ∗ the two styles are worth exactly the same, a genuine tie that the code reports as
TIE rather than assigning it to either side `[FORMAL MODEL]`. When the four conditions fail, retention
does not decide anything and no threshold exists. With zero margin, or if neither style keeps a sale,
both are worth nothing and they tie at every retention rate. If only one style keeps any sales, that
style wins at every retention rate. The code classifies these degenerate cases separately instead of
forcing them through the formula.

### Worked example

Take illustrative values. Honest: *c*ₕ = 0.20, *k*ₕ = 0.02, *r*ₕ = 0.70. Pressure: *c*ₚ = 0.30,
*k*ₚ = 0.20, *r*ₚ = 0.30. Margin $100 a year, *d* = 0.08. Out of 100 prospects, honest selling keeps
19.6 first sales and pressure keeps 24, so *A* = 0.24/0.196 ≈ 1.22. Pressure wins 22% more customers
after its cancellations are counted. But each pressure customer is worth $138.46 and each honest
customer $284.21, so per prospect

$$
W_h = 0.196 \times 284.21 \approx \$55.71, \qquad W_p = 0.24 \times 138.46 \approx \$33.23
$$

and honest selling is worth about two-thirds more per prospect approached. The break-even honest
retention is *r*ₕ∗ = 1.08 − 0.78/1.2245 ≈ 0.443. With pressure's numbers fixed, honest selling is strictly better when more than about 44.3% of
its customers return each year, and the two styles are exactly equal at the break-even value itself
`[FORMAL MODEL]`.

### Brisco's exception, derived

Now make the trade transient: nobody returns under either style, *r*ₕ = *r*ₚ = 0. Each customer is
worth exactly one margin, so *W*ₕ = 0.196 × $100 = $19.60 and *W*ₚ = 0.24 × $100 = $24.00, and
**pressure wins** `[FORMAL MODEL]`. In general, with *r*ₕ = *r*ₚ = 0 the comparison reduces to *A* > 1:
whichever style keeps more first sales is better, because there is no second sale for honesty to
earn.

That is Brisco's sentence, stated as a theorem inside the model. Selling customers what they don't
want "does not interfere with business" exactly where the business is "entirely transient", and only
there is the first-sale advantage the whole story `[SYNTHESIS]`. The moral literature's rule and its
exception are the two sides of one inequality.

### Three regimes, and the one that surprises

The threshold *r*ₕ∗ can fall in three places, and the verification code classifies each explicitly:

- **Interior** (0 ≤ *r*ₕ∗ ≤ 1). Honest selling wins when its retention exceeds *r*ₕ∗. This is the ordinary case, and the worked example sits in it.
- **Always honest** (*r*ₕ∗ < 0). Pressure's first-sale advantage is so small, or its retention so poor, that honest selling wins even if no honest customer ever returns. With *d* = 0.08 and *r*ₚ = 0.30, this happens whenever *A* is below (1 + *d* − *r*ₚ)/(1 + *d*) ≈ 0.72. For example, *A* = 0.7 gives *r*ₕ∗ ≈ −0.03.
- **Never honest** (*r*ₕ∗ > 1). With discounting, even a customer who never leaves is worth only *m*(1 + *d*)/*d*, a finite amount. If pressure's first-sale advantage is large enough, no retention rate can catch it. With *d* = 0.08 and *r*ₚ = 0.30, this requires *A* > (1 + *d* − *r*ₚ)/*d* = 9.75, pressure keeping almost ten times as many first sales. At *A* = 12, *r*ₕ∗ ≈ 1.015, out of reach `[FORMAL MODEL]`.

The third regime is the honest answer to the question the old books never asked. "Honesty pays"
is not a law. It is a claim that the buyer's future is worth more than the distortion's present
gain, and with steep enough discounting or a large enough first-sale advantage, the claim is false.
Without discounting (*d* = 0), this regime cannot occur at all, because a sufficiently loyal customer
is worth an unbounded amount. How much a seller cares about the future is therefore not a side
issue. It is one of the two numbers that decide the question.

<!-- visual:honest-vs-pressure-comparator -->

<!-- visual:selling-regime-map -->

### The swindler as a limiting case

Strong quotes at length a confessed seller of fake mining stock, writing in *Collier's* in 1921, who
explains how he sold to men who had "been stung before". Strong's own comment: "Here is the secret of
selling worthless stock to people who have been stung before, who would advise any friend not to buy,
but who themselves buy again and again" (Strong 1925, ch. XIV) `[PRACTITIONER]`.

In the model, the swindler lives at the corner of the transient case. He never expects a second sale
from the same buyer, so *r*ₚ, the retention he cares about, is effectively zero by design, and
anything that raises his first-sale conversion is profitable `[SYNTHESIS]`. Nothing in the model's
logic restrains him. The restraint has to come from outside the transaction: from reputations that
travel faster than the swindler can move, from the Better Business Bureaus and advertising "Vigilance
Committees" Strong mentions (ch. I), or from the law. The model suggests one reason such
institutions exist: they try to manufacture a future for transactions that otherwise have none.

## Part VII — The sales-report trap

If honest selling can pay more, as it does in the worked example, why did so many firms in these
books push their salesmen the other way? One answer is the time profile of the two styles. Pressure collects its advantage at once;
honesty collects it slowly.

**Equation 7 — model (cumulative margin from a cohort).** Approach *N* prospects in period 0 with one
style. The cumulative discounted margin collected through the first *T* periods is

$$
\Pi(T) = N\,c\,(1-k)\,m\,\frac{1 - \rho^{T}}{1 - \rho}, \qquad \rho = \frac{r}{1+d}
$$

As *T* grows, Π(*T*) approaches *N* × *W*. The **crossover period** is the first *T* at which honest
selling's cumulative margin catches up with pressure's. When pressure keeps more first sales but
retains fewer customers, the per-period difference starts negative and turns positive once and for
all, so the cumulative curves cross at most once. The crossover has no simple closed form; the code
finds it by stepping forward one period at a time `[FORMAL MODEL]`.

Measure in months and the trap appears. Take illustrative monthly numbers: the same conversion and
cancellation figures as before, but monthly retention of 0.95 (honest) and 0.80 (pressure), a margin
of $10 a month, and *d* = 0.0064 a month (about 8% a year). For 1,000 prospects:

| Months | Honest (cumulative) | Pressure (cumulative) |
|---|---|---|
| 1 | $1,960 | $2,400 |
| 3 | $5,557 | $5,824 |
| 4 | $7,205 | $7,030 |
| 12 | $17,468 | $10,957 |
| 24 | $26,212 | $11,655 |

Pressure leads for three months. A quarterly sales report would show the pressure team ahead. Honest
selling overtakes it in the fourth month and is worth more than twice as much by the end of the second
year `[FORMAL MODEL]`. Strong described the mentality that the quarterly report rewards: "hardly more
than the thought of putting over the immediate sale, and no worrying about tomorrow until tomorrow
comes" (Strong 1925, ch. VI) `[PRACTITIONER]`. The model offers one explanation of how that mentality
can survive inside firms that would, over two years, be better off without it. The evidence that would condemn pressure
selling arrives after the evaluation that rewards it.

<!-- visual:sales-report-trap-simulator -->

## Part VIII — Persuasion and manipulation

The model supplies a working line between the two, and the sources supply its two sides.

In Equation 1, the buyer acts on her *beliefs*: the probability *q* that the goods will satisfy and the
value V₁ she will get if they do. But what she later experiences depends on the *truth*. Call the gap
between the believed and the true probability of satisfaction her **forecast error** `[SYNTHESIS]`.

- **Persuasion** moves the buyer's beliefs *toward* the truth, or brings a real want to mind. Strong's definition of the job is exactly this: "The truly complete goal in selling is to lead a prospect to want what he needs." When the want is real and the forecast accurate, satisfaction follows, and in his words, the buyer "will be satisfied because he possesses what he needs" `[CONCEPTUAL]`. Arthur Sheldon draws the same line from the other side: salesmanship "founded on the law of mutual benefit, instead of nullifying the will, merely influences it to the end of intelligent choice and action" (Sheldon 1906) `[CONCEPTUAL]`. Forbes Lindsay's advice to life-insurance agents, to say plainly "This policy will guarantee the payment of $10,000 at your death" instead of explaining every clause, is persuasion in this sense. It makes the true value *easier to see* (Forbes Lindsay 1914) `[PRACTITIONER]`.
- **Manipulation** moves beliefs *away* from the truth, in the direction that raises today's conversion. Ben Vardaman describes the emotional power a salesman can command and names its abuse without hesitation: "It is the same power used by the patent medicine vendor when he makes people feel that they have symptoms of the very diseases his nostrums are guaranteed to cure" (Vardaman 1911) `[PRACTITIONER]`. The patent-medicine vendor does not inflate *q* for an existing want; he manufactures the want.

The distinction matters economically because the forecast error does not disappear at the moment of
sale. It comes due at Strong's fourth element. A buyer persuaded into an accurate forecast is
satisfied about as often as she expected. A buyer manipulated into an optimistic one is disappointed
more often than she expected, which means cancellations (*k*) and lost repeat purchases (*r*). That is
the bridge to Part VI: pressure's higher conversion *c* and its lower retention *r* are not two
independent facts about a sales style. They are, plausibly, the same forecast error showing up at two
different stages `[SYNTHESIS]`. The model in Part VI treats them as separate inputs. Making the link
formal would need data on how forecast errors translate into cancellations and churn, and no book
in this corpus provides it.

### Numbers that measure and numbers that decorate

The sources also offer a smaller lesson about evidence. Knox, explaining that a salesman should
appeal to as many senses as possible, assigns 20% per sense: appeal to all five and "you have made a
100% mental approach" (Knox 1926) `[PRACTITIONER]`. The percentages are not measured. They are the
number of senses times twenty. Strong's book reports numbers of a different kind: 11,983 replies and
87 survivors, 69 sales and 32 by brand. These are counts of something that happened, even when, as
with the drug store, Strong is relaying someone else's count.

The difference is worth keeping in mind while reading the models above. Every input in Parts II
through VII is labelled an illustration because the corpus contains no measured conversion,
cancellation or retention rates for the honest and pressure styles. The *structure* of each result,
the trust premium, the leverage of the weakest stage, the threshold *r*ₕ∗ and the crossover, does
not depend on the illustrative values. The specific dollar figures do.

## What these models can and cannot show

Every limitation below applies to a specific equation. They are gathered here so none of them has to
be repaired by a footnote elsewhere.

1. **Beliefs are taken as given (Eq. 1).** The purchase model uses the buyer's *q*, V₁ and V₀ but does not explain where they come from. Marden's observation that a low price can itself lower *q* (price read as a quality signal) is outside the model, as are anchoring, social proof and every other psychological effect not stated in the equation.
2. **Risk neutrality (Eq. 1, 4).** Buyers and sellers are treated as caring only about expected values. A real buyer may pay extra to avoid a small chance of a large loss, and a small campaign's actual result can be far from its expected one.
3. **Guarantees are assumed credible (Eq. 1).** A refund the buyer doubts should enter as an expected refund. The model has no separate parameter for the credibility of the promise.
4. **Funnel stages are treated as independent (Eq. 2).** The product identity is exact, but the improve-one-stage thought experiment assumes the other rates stay fixed. Real stages interact (selection effects). Strong's funnel is a recruiting funnel, used for its arithmetic only.
5. **Costs scale linearly (Eq. 3, 4).** CAC = *c*/*R* assumes each contact costs the same. Real campaigns have setup costs, saturation and diminishing returns.
6. **Retention is constant and memoryless (Eq. 5–7).** Real customers are more likely to leave early than late, differ from one another, and change with prices and competitors. The geometric model is the simplest possible assumption, chosen because the sources give no basis for a richer one.
7. **No referrals (Eq. 5–7).** Marden's and Brisco's word-of-mouth effect is omitted. Including it would generally strengthen the case for satisfaction, but its size is unknown.
8. **Two pure styles, nondegenerate inputs (Eq. 6–7).** The threshold *r*ₕ∗ exists only when the margin is positive and both styles keep some sales; otherwise retention does not decide the comparison. Real selling is a mixture, and the same salesman may be honest with one buyer and pushy with the next. Conversion also varies enormously between salespeople. Strong relays a study of 10,000 life-insurance salesmen in which "20 per cent sold 80 per cent of all the business secured" (Strong 1925, ch. I) `[EMPIRICAL]`, so a single *c* per style hides most of the real variation.
9. **Period consistency (Eq. 5–7).** *r*, *d* and *m* must all refer to the same period. Annual retention with a monthly discount rate gives meaningless results.
10. **No parameter in this article is a measurement.** The only real numbers are the counts Strong reports (and relays) and the prices in the period anecdotes. The models establish *conditions*, such as the condition that honest selling pays when *r*ₕ > *r*ₕ∗, not *facts* about how often those conditions hold. Nothing here shows that honest selling *does* pay in any particular industry, only what would have to be true for it to pay.

## Why people buy

People buy because they expect to be glad they did. Strong's four elements, want, solution, purchase
and satisfaction, say the same thing more carefully. The first three describe the forecast; the
fourth checks it. A seller can work on the forecast honestly, by making the real value easier to see,
or dishonestly, by making the expected value look larger than the true one. Both raise today's
odds of a sale. Only the honest forecast survives the fourth element intact. Whether surviving it
also pays depends, as Part VI showed, on whether there is a future to collect.

The salesmen of 1906–1935 knew this from experience and said it as morality. What they could not say
was how big the future had to be for honesty to win. The answer, inside the simplest model that can
ask the question, is the threshold *r*ₕ∗. It depends on just three things: how much more often
pressure closes and keeps a sale, how often each style's customers come back, and how much the seller
cares about next year. When customers come back often enough and the seller is patient, the model
agrees with the old books. In a transient trade, or for a seller who discounts the future steeply
enough, it does not, and Brisco, almost alone among them, said so. Whether a particular business
today is on one side of the threshold or the other is an empirical question these models cannot answer.

Wherever customers can return, the second sale is where the economics of selling lives. The first
sale only buys the chance to make it.

---

### Sources

All fifteen books in the source collection were consulted. The fourteen quoted above, in
publication order: Arthur Frederick Sheldon, *The Science of Successful Salesmanship* (volume with
Lessons XI onward, new 1906 edition; The Sheldon School). Walter D. Moody, *Men Who Sell Things*
(5th ed., A. C. McClurg, 1909; first published 1907). Ben R. Vardaman, *The Master Salesman; or, How
to Lead Men* (Merchants Trade Journal, 1911). Nathaniel C. Fowler Jr., *Practical Salesmanship*
(Little, Brown, 1911; 1912 printing). Worthington C. Holman, *Ginger Talks* (Sheldon University
Press, 1912). Forbes Lindsay, *The Psychology of a Sale* (Pacific Mutual Life Insurance Company,
1914). Orison Swett Marden, *Selling Things* (c. 1916; cited from a 2015 facsimile reprint). Frank
Farrington, *The Successful Salesman* (Laird & Lee, 1918). Arthur Dunn, *Scientific Selling and
Advertising* (2nd ed., Irwin Press, 1919). Norval A. Hawkins, *Certain Success* (c. 1920; cited from
a 2022 Good Press edition). Norris A. Brisco, *Fundamentals of Salesmanship* (D. Appleton, 1916;
1921 printing). Robert Ruxton, *Salesmanship in Print* (American Writing Paper Company, 1922). Edward
K. Strong Jr., *The Psychology of Selling and Advertising* (McGraw-Hill, 1925). James Samuel Knox,
*Salesmanship and Business Efficiency* (revised school edition, Gregg, 1926). Also consulted but not
quoted: Thomas H. Russell, *Salesmanship: Theory and Practice* (Oxford Institute, 1935), whose
advice to "talk value, not price" agrees with Strong's ordering of price and value.

Quotations attributed by Strong to other writers (E. St. Elmo Lewis, A. F. Sheldon's 1907 addition,
Thomas Russell, Sidney Anderson, Barker Bros., the drug-store investigator, the 10,000-salesman study
and the stock seller in *Collier's*) are cited as Strong reports them and were not checked against
those writers' own publications. Page numbers are given where they were checked against an image of
the printed page (Marden pp. 119–120, Knox p. 128). Elsewhere citations give the chapter, because
the remaining scanned books were available only as machine-read text, with no page images to check
printed page numbers against.
