## A highway that was never built

In 1932, with the American economy three years into its collapse, the journalist Garet Garrett tried to
measure the speculative boom of the late 1920s in physical terms. "In two years brokers' loans on the
New York Stock Exchange alone increased five billions of dollars," he wrote. That money, lent to
speculators so that they could buy shares with borrowed funds, would have been enough, by his
reckoning, to build an express highway a hundred feet wide from New York to San Francisco. "But the use
of it to inflate Stock Exchange prices added not one dollar of real wealth to the country" (Garrett
1932, *A Bubble That Broke the World*).

Garrett then asked the question this article is about. If the gains of a bubble were imaginary, surely
the losses were imaginary too? If nothing real was added, how could anything real be taken away? His
answer was no, and he gave three reasons. Credit had been diverted from production to speculation.
Speculators had borrowed against their paper profits and spent the money, so that "imaginary wealth is
exchanged for real wealth; and the real wealth is consumed by those who have produced nothing in place
of it." And when the pyramid fell, credit everywhere contracted in fear: "The more they contracted the
more fear there was, the more fear the more contraction, effect acting upon cause."

The source collection for this article holds nine items, and seven of them, books written between 1932 and
2009, carry the argument. They span four episodes: the American stock boom of the 1920s and the crash of 1929, the Japanese land and stock
bubble that burst in 1990, the American technology boom that peaked in 2000, and, in one physicist's
account, the statistical shape of crashes in general. The authors disagree about remedies, sometimes
sharply. But on one point the histories in the collection agree, and it is the point Garrett made first: a
bubble does its *most lasting* damage through debt. Prices alone can hurt, and Part V shows how, but a fall in price
that has no debt attached is a loss that ends when it is taken. A fall in price with debt attached becomes a repayment
schedule.

This article turns that observation into arithmetic. The thesis is simple to state:

> A bubble is a price that only the next buyer can justify, financed by a lender who accepts that price
> as collateral. Prices are set at the margin by a few buyers and can vanish in a week. Debts are fixed
> contracts that stay on balance sheets until they are paid. The most lasting damage comes from that asymmetry,
> because the price can disappear and the debt cannot.

The argument runs in six steps, each with a model you can explore. First, what a high price must
*believe* about the future. Second, what borrowing does to a buyer's gains and losses. Third, why
bubbles tend to accelerate before they end. Fourth, how credit and collateral feed each other. Fifth,
what happens to a balance sheet when the asset side shrinks and the debt side does not. Sixth, what
happens to a whole economy when everyone tries to repair their balance sheet at once.

<!-- visual:bubble-anatomy-diagram -->

A note on what the models are. Some of them are identities, statements that are true by definition
once terms are defined, like the arithmetic of a margin loan. Others are theoretical models, simplified
stories that show how a mechanism works under stated assumptions. None of them is a forecasting tool.
Each section says which kind of model it is using and what that model cannot show.
The evidence comes in three kinds, which the article keeps apart. *Historical observations* are what the sources record
about particular episodes: the 1929 call-money rates, Japan's 87 percent fall in commercial property, the Nasdaq's
peak. They describe what happened, not what must happen. *Theoretical models* are simplified accounts of mechanisms,
true only under their assumptions. *Illustrative scenarios* are invented numbers chosen to make a mechanism visible. No
illustrative number in this article is a forecast or an estimate of any real market.

## Part I — What a price must believe

### Prices are claims on the future

A share is a claim on a company's future profits. The price people pay today is, at least in
principle, a summary of what they expect those profits to be and how much they discount money that
arrives later. That is the idea behind the *dividend discount model*, the simplest bridge between a
price and the cash it is supposed to represent.

Suppose a company will pay its owners a dividend $D_1$ next year, that the dividend will grow at a
constant rate $g$ forever, and that investors require a return $r$ per year to hold it. The price that
makes the investment earn exactly $r$ is the present value of the dividend stream:

$$
P_0 = \frac{D_1}{1+r} + \frac{D_1(1+g)}{(1+r)^2} + \frac{D_1(1+g)^2}{(1+r)^3} + \cdots = \frac{D_1}{r-g}, \qquad g < r.
$$

The sum is a geometric series with ratio $(1+g)/(1+r)$. It converges only when that ratio is below
one, that is, when $g < r$. If growth were at least as fast as the discount rate forever, every future
year would be worth at least as much as this one, and no finite price would be fair. That boundary will
matter later.

Write the dividend as a fraction $b$ (the *payout ratio*) of next year's earnings $E_1$, and divide both
sides by $E_1$. The price–earnings multiple, the number newspapers quote, becomes

$$
\frac{P_0}{E_1} = \frac{b}{r-g} \quad\Longleftrightarrow\quad g = r - \frac{b}{P_0/E_1}. \qquad \text{(Equation 1)}
$$

Equation 1 runs both ways. Given a growth forecast, it produces a multiple. Given a *price*, it reveals
the growth that the price is silently assuming. This second reading is the useful one for bubbles,
because a price is a public fact and a growth forecast is a private hope.

### Reading Equation 1 backwards

Maggie Mahar, a financial journalist whose history of the 1982–2004 boom is one of the sources here,
reports a remarkable list. By August 1996, more than three years before the peak, blue-chip favourites included
"Time Warner (trading at 85 times earnings)", Microsoft at 46 and Coca-Cola at 39 (Mahar 2003, *Bull!*).
She also records the benchmark: "Over the years, the S&P 500 has traded at an average of 14 to 15 times
earnings."

The source does not say whether these multiples use past or forecast earnings. Equation 1 uses forecast earnings, so
treat what follows as approximate, and the 14.5 used later is the index average, a stand-in for an "ordinary" multiple
rather than a forecast for any single firm.

Take an illustrative company priced at 85 times earnings, paying out 30 percent of its profits, with
investors requiring 10 percent a year. Equation 1 says the implied permanent growth rate is

$$
g = 0.10 - \frac{0.30}{85} \approx 9.65\%.
$$

At 15 times earnings the same arithmetic gives 8.0 percent. That gap looks small, and it is the first
lesson of the model: in the constant-growth formula, enormous multiples correspond to growth rates
only a little below the discount rate, because the formula is extremely sensitive as $g$ approaches
$r$. The price is not claiming growth of 50 percent a year. It is claiming that the company will grow
*almost as fast as investors' required return, forever*. For a company already large, that is a claim
about decades, and no company has ever kept growing faster than the economy around it indefinitely,
because it would eventually become larger than that economy.

### How many years of miracle?

"Forever" is hard to picture, so here is a more concrete version of the same question. Suppose a
company's earnings grow at a high rate $g_h$ for $n$ years, it pays no dividends in that time, and after
$n$ years it becomes an ordinary company valued at an ordinary multiple $m_T$. A buyer who pays $m_0$
times today's earnings $E_0$ earns exactly the required return $r$ if

$$
m_0 E_0 = \frac{E_0 (1+g_h)^n \, m_T}{(1+r)^n}.
$$

Cancel $E_0$, take logarithms and solve for $n$:

$$
n = \frac{\ln(m_0/m_T)}{\ln\!\left(\dfrac{1+g_h}{1+r}\right)}. \qquad \text{(Equation 2)}
$$

Equation 2 is the number of years of above-normal growth the price has already paid for. Its
denominator is the yearly rate at which growth outruns discounting. If $g_h \le r$ the denominator is
zero or negative: growth never catches up with discounting, and no number of years justifies the
price. The calculator below reports that state as *never*, not as a number.

For a company at 85 times earnings that must settle at an average multiple of 14.5, with a required
return of 10 percent:

- at 40 percent annual earnings growth, the price is justified after about 7.3 years;
- at 25 percent, after about 13.8 years;
- at 15 percent, after about 39.8 years;
- at 10 percent, never.

A buyer at 85 times earnings is not betting that the company is good. They are betting that it will
compound its profits at 25 percent a year for about fourteen consecutive years, with no setback large
enough to break the chain, *and* that someone will still pay a normal multiple at the end. That is a
long list of conditions, and the price does not tell you them unless you ask.

The years required fall quickly as the assumed growth rate rises, which is why a high price can look reasonable to an
optimist and absurd to a sceptic looking at the same company:

| Assumed growth while the multiple falls from 85 to 14.5 | Years of that growth the price requires |
|---|---|
| 20% | 20.3 |
| 25% | 13.8 |
| 30% | 10.6 |
| 40% | 7.3 |
| 50% | 5.7 |

In the calculator, try lowering the "normal" multiple the company must eventually trade at, or raising the required
return. Both lengthen the required run of growth sharply. The model cannot tell you whether a company *will* grow that
fast. It turns a price into an explicit claim that can be argued about.

<!-- visual:implied-growth-calculator -->

### When the multiple comes home

Prices can also fall without any change in a company's fortunes, simply because the multiple returns
toward its average. The arithmetic is an identity. If earnings grow at $g$ for $n$ years while the
multiple moves from $m_0$ to $m_T$, the price changes by

$$
\frac{P_n}{P_0} - 1 = (1+g)^n \frac{m_T}{m_0} - 1. \qquad \text{(Equation 3)}
$$

Mahar notes that even after the 2000–2002 crash, "in June of 2003, the S&P fetched about 31 times
earnings for the preceding 12 months". Suppose that multiple had drifted back to 15 over ten years
while earnings grew at a healthy 5 percent a year. Equation 3 gives a total price change of about
−21.2 percent over the decade, about −2.35 percent a year, despite a decade of earnings growth. With
flat earnings the fall would be about 51.6 percent. The choice of measure matters as much as the arithmetic. The
same sentence in Mahar records that the index stood at "roughly 19 times forecast earnings for the coming 12 months";
on that basis the same reversion to 15 with the same growth gives a *gain* of about 28.6 percent. Trailing multiples
look highest just after earnings have fallen. The identity is exact; its inputs are judgments. This is not a
prediction, and Mahar herself records that the long-run average multiple can move with interest rates. It shows something narrower: a
high multiple is a *debt the future owes the present*. If the future does not pay it through growth,
the multiple pays it by falling.

John Cassidy's *Dot.con* (2002) records how this arithmetic was waved away at the time. In July 1998
*Money* magazine told its readers that "Yahoo!, for instance, trades at more than 40 times sales; by
comparison, even premium-priced Microsoft goes for less than 15 times sales", and concluded that the
Internet's potential would justify such prices for many companies "in the long run" (as quoted by
Cassidy). Note the measure: *sales*, not earnings. A multiple of revenue ignores costs entirely.
A company can double its revenue and still lose money on every sale. Revenue growth is not profit,
and profit is not cash in an owner's hands. The further a valuation drifts from cash, the more of it
rests on the expectation that someone else will pay more later.

That is the working definition of a bubble used in this article: **a price that is supported mainly by
the expected resale price rather than by the cash flows the asset is expected to produce.** It is not
a definition anyone can apply with certainty in real time, because future cash flows are uncertain.
But Equations 1–3 let you ask a price what it believes, and some answers are hard to believe.

## Part II — Borrowed money

### Ten percent down

If high prices were paid only with savings, a bubble would be a private misfortune for the people who
overpaid. Borrowing changes that. Gordon Thomas and Max Morgan-Witts, in their social history of 1929,
explain the mechanism in a footnote: "In 1929 it was not uncommon for a speculator to buy stock with only
10 percent cash, the remaining 90 percent 'margin' borrowed from the broker, who, in turn, borrowed it in
the 'call money market.'" They continue: "if the value of the stocks fell, the investor would be
required by the broker to put up more margin—more cash—or the shares would be sold by the broker"
(Thomas and Morgan-Witts 1979, *The Day the Bubble Burst*).

The arithmetic of a margin purchase is an identity, and it is worth doing slowly. Buy one share at a
price of 1 (any currency, any scale). Put up a fraction $m$ in cash, the *margin*, and borrow
$L = 1 - m$. Over a holding period of $t$ years the loan accrues simple interest at an annual rate $i$.
If the price changes by a fraction $x$, the return on the cash you put in is

$$
\text{ROE} = \frac{x - L\,i\,t}{m}. \qquad \text{(Equation 4)}
$$

Three consequences follow directly.

1. **Leverage multiplies everything by $1/m$.** With 10 percent cash, every 1 percent move in the price is a 10 percent move in your money, in both directions.
2. **Interest must be beaten first.** The price has to rise by $L\,i\,t$ just to break even.
3. **Your losses can exceed your cash.** If the price falls by more than $m$ (net of interest), the shares are worth less than the loan. Your cash is gone, and you still owe the difference.

Call money in early 1929 was expensive. Thomas and Morgan-Witts record that in March, "Two days later
call money had soared to 12 percent", and later that month "call money had skyrocketed to a staggering
20 percent—the highest it had been for over nine years." Take 10 percent cash, a 12 percent loan rate
and a three-month holding period:

- the interest cost is 2.7 percent of the purchase price, so the share must rise 2.7 percent just to break even (at 20 percent the hurdle is 4.5 percent);
- a 10 percent rise returns 73 percent on the cash invested;
- a 10 percent fall returns −127 percent if the price gaps down before the broker can sell, as prices did in October 1929: the entire stake is lost, and the speculator owes another 2.7 percent of the purchase price on top.

### The margin call

Brokers did not wait for the stake to vanish. A broker requires the owner's equity to stay above a
*maintenance* fraction $\mu$ of the shares' current value; below it, the owner must deposit cash or the
broker sells. The sources give the 10 percent initial cash figure but no maintenance level, so the
examples below use an illustrative $\mu$ of 5 percent. Ignoring interest, the owner's equity fraction at
price $P$ is $(P-L)/P$, and the call comes when

$$
\frac{P - L}{P} \le \mu \quad\Longleftrightarrow\quad P \le \frac{L}{1-\mu}. \qquad \text{(Equation 5)}
$$

The inequality is not strict: a position sitting exactly at the maintenance level is called. With 90
percent borrowed and a 5 percent maintenance level, the call arrives after a fall of
$1 - 0.90/0.95 \approx 5.26\%$. A buyer with 50 percent cash and a 25 percent maintenance level
survives a fall of a third before being called.

A cushion of about 5 percent is thin against the daily swings of a speculative market, and in late October 1929,
Thomas and Morgan-Witts report, "all over America people were failing to meet margin calls." That is the hidden
force of margin. It does not only magnify individual losses. It turns ordinary price noise into
*compulsory selling*, and compulsory sellers do not care what the shares are worth. They sell because a
contract says they must. Their selling pushes prices down further, which triggers the next layer of
calls. Leverage builds a ladder of trapdoors under the market, each one set at a price.

How much margin of safety does a lower loan give? With illustrative maintenance levels:

| Cash put up | Maintenance level | Leverage | Fall that triggers a call | Fall that erases the cash |
|---|---|---|---|---|
| 10% | 5% | 10× | 5.26% | 10% |
| 25% | 15% | 4× | 11.76% | 25% |
| 50% | 25% | 2× | 33.33% | 50% |

Each step down in borrowing widens the cushion more than proportionally. The table changes the loan and the maintenance
level together, as brokers' rules usually do, but the result does not depend on that: holding the maintenance level at
5 percent, the falls that trigger a call are 5.26, 21.05 and 47.37 percent. That is why margin requirements are a
policy tool, and why margins as thin as the 10 percent that Thomas and Morgan-Witts call "not uncommon" made the market
so fragile.

The lever was available in both great booms, and in both it was left alone. In March 1929, when the Federal Reserve
Board was trying to restrain speculative lending, Charles Mitchell of National City Bank arranged to borrow $25
million from the Federal Reserve Bank of New York "in open defiance of the Federal Reserve Board in Washington" and
lend it into the call market. In 2000 the Securities Exchange Act of 1934 had long since given the Fed the power to set
margins, and the initial requirement stood at 50 percent. Cassidy records that calls to raise it to 60 percent or
higher were refused: Alan Greenspan "considered such a move unfair to small investors".

<!-- visual:margin-ladder-diagram -->

The total size of that ladder was public. On the eve of the crash, according to Thomas and Morgan-Witts,
a weekly report showed an increase of $192 million in brokers' loans, "bringing the total now
borrowed—and therefore owed—to a staggering $6.8 billion." The phrase "and therefore owed" is the
point. The market value of the shares behind those loans could fall by half in weeks. The $6.8 billion
could not.

<!-- visual:margin-leverage-calculator -->

## Part III — Why bubbles accelerate

### The puzzle of the rational speculator

The first two parts explain why a high price is fragile and why borrowing makes the fragility
dangerous. They do not explain something the histories of 1929 and 2000 in this collection describe: bubbles tend to
*speed up* before they end. Prices that rose 20 percent a year begin rising 20 percent a quarter, then
a month.

The physicist Didier Sornette offers an explanation that does not require anyone to be a fool. In *Why
Stock Markets Crash* (2003) he extends a model of rational bubbles introduced by the economist
Olivier Blanchard, alone and with Mark Watson. Suppose every investor knows a crash *might* happen, though not when. As Sornette
puts it, "a crash is not certain but can be characterized by its hazard rate", the probability that the
crash happens in the next instant given that it has not happened yet. Why would a rational investor hold
an asset that might crash? Only if, in the periods when it does not crash, it rises fast enough to pay
for the risk: "investors must be compensated by a higher return in order to be induced to hold an asset
that might crash."

### The no-arbitrage condition

Make that precise. In each period (a day, a month), the price either rises by a fraction $g$, with
probability $1-h$, or crashes by a fraction $\kappa$ of its level, with probability $h$, the hazard. A
risk-neutral investor who could earn $r$ on a safe asset holds the risky one only if its *expected*
growth matches the safe rate:

$$
(1-h)(1+g) + h(1-\kappa) = 1 + r \quad\Longrightarrow\quad g = \frac{r + h\kappa}{1-h}. \qquad \text{(Equation 6)}
$$

For small $h$ and small $r$ this is approximately $g \approx r + \kappa h$: the extra return in the no-crash state is
the size of the crash times its probability. Sornette gives exactly this example with $r = 0$: if a
30 percent crash has a 0.01 probability on a given day, the average loss is
$30\% \times 0.01 = 0.3\%$, so the market must pay holders 0.3 percent a day in compensation (Sornette
2003, p. 152). Two pages later he gives the exact figure himself, in a casino version of the same game: the fair
gain is 30/99 ≈ 0.303, which is what Equation 6 gives, because the gain arrives only in the 99 cases out of 100 with
no crash. His conclusion: "the market return from today to tomorrow is
proportional to the crash hazard rate."

The small-hazard approximation is good when crashes are rare and becomes poor when they are not. With a 30 percent crash
size:

| Hazard per period | Required gain (exact) | Approximation κh |
|---|---|---|
| 0.1% | 0.030% | 0.030% |
| 1% | 0.303% | 0.300% |
| 5% | 1.579% | 1.500% |
| 10% | 3.333% | 3.000% |
| 20% | 7.500% | 6.000% |

The exact formula divides by $1 - h$ because the gain must be earned only in the periods without a crash. As the hazard
rises, those periods become rarer and the required gain in each must grow faster than the hazard itself.

This reverses the intuition that danger should depress prices. In this model, *rising danger raises
the rate at which prices must rise*.

Sornette in fact presents two models, and it matters which is which. Both have two kinds of trader: "noise" traders who
imitate one another and "rational" traders who know the risk. In the first, the *risk-driven* model formalised in
Equation 6, the imitation of the noise traders raises the hazard and rational traders stay invested only because the
accelerating gains pay them for it. In the second, the *price-driven* model, the causation runs the other way:
"anomalous sky-rocketing prices imply an increasing crash hazard rate", and because the hazard is a strongly nonlinear
function of how far the price has drifted from fundamental value, "a crash may never happen if prices remain
reasonable." The two models describe the same association between fast gains and rising risk from opposite ends.
Neither shows which comes first in a real market.

### Accelerating hazard, accelerating prices

Now let the hazard grow, as it would if more and more traders were imitating one another and
converging on the same exit. Sornette's account attributes the rise to imitation among traders, which
builds until many "may place the same order (sell) at the same time".

In Sornette's account the hazard does not grow at a constant rate: as imitation strengthens toward a critical point,
the hazard rate "exhibits a power law acceleration", rising ever faster as a critical time approaches. The schedule
below is a simpler stand-in that keeps the qualitative feature, a hazard that grows with time.

Take an illustration with monthly periods: the crash size is 30 percent, the safe rate is zero, and
the monthly hazard starts at 1 percent and rises by 15 percent of itself each month for two years. By
month 24 the hazard is about 24.9 percent a month. Equation 6 then requires the price to rise about
0.30 percent in the first month and about 9.94 percent in the last. In the scenario where no crash
occurs, the price climbs from 100 to about 187.6, with most of the gain in the final months. The
trajectory curves upward on a logarithmic scale: a *faster-than-exponential* rise.

But the chance of reaching month 24 without a crash is only about 13.7 percent. In the other 86
percent of scenarios the crash comes first. And here is the quiet, central fact: averaged over all
scenarios, the expected price at every date is exactly 100, the starting price grown at the safe rate
of zero. The spectacular path is not free money. It is what the survivors see, and the model holds
everyone's expected wealth constant.

<!-- visual:crash-hazard-fan -->

This is why acceleration is a warning sign and not a guarantee. In both of Sornette's models even a fully inflated
bubble can, in principle, deflate smoothly. "The death of the bubble is the most probable time for the crash", but not
the only possible one. The model forecasts a rising *probability*, not a date.

Sornette himself goes further than this article does. In later chapters he fits a richer version of the model to real
prices and reports three "successful predictions" (the US market in August 1998, the Nikkei in 1999, the Nasdaq in April
2000) and two false alarms, from which he infers that about 60 percent of bubbles end in a crash and 40 percent deflate
safely. Five cases is a small sample, and this article does not test the claim. Two points from his own text limit what
any such forecast is worth to an investor. First, inside his model, rational traders who all know the most probable
crash date "are unable to make any abnormal risk-adjusted profits by using this information": the high return is the
payment for the risk, not a free gain. Second, a probability does not by itself say what to do. In his decision rule,
with $c_1$ the cost of missing a crash and $c_2$ the cost of a false alarm, one should call a crash only when

$$
P(\text{crash}) > \frac{1}{1 + c_1/c_2}.
$$

If the two errors cost the same, the threshold is 0.5; if missing a crash costs twice as much, it falls to 1/3. The
same probability can justify selling for one investor and holding for another. A rising hazard is a description of
risk, not a timing signal.

<!-- visual:crash-hazard-explorer -->

The model's assumptions are strong: risk-neutral investors, a fixed crash size, the same information
for everyone. Its value is not that markets satisfy them. It is that even under these conditions, where the investors
who hold the bubble are rational and know the risk (the danger itself comes from other traders' imitation), a bubble's
no-crash path must accelerate, and the people who ride it are being paid for a risk that will, for most of them,
eventually arrive.

## Part IV — Credit and collateral, effect acting upon cause

### A loop in four steps

Garrett described the 1920s boom as a pyramid that "devours credit in an uncontrollable manner, more
and more to the very end; credit feeds its velocity." His general rule is sharper: such a pyramid "must
be any artificial or inflated price structure, requiring credit to support it."

The loop he describes has four steps:

1. Someone buys an asset, and its price rises.
2. Everyone who already owns that asset now holds more valuable collateral.
3. Lenders, who lend against collateral value, are willing to lend more.
4. Some of the new borrowing is spent on the same asset, and the price rises again.

The same loop runs in reverse. A fall in price shrinks collateral, lenders demand repayment or more
margin, borrowers sell, and the price falls again. The reverse loop has two versions, and the sources describe both.
In 1929 it was *lender-driven*: margin calls forced sales. In Japan after 1990, Koo argues, it was *borrower-driven*:
banks were willing to lend at the lowest rates in history, but firms with holes in their balance sheets would not
borrow. In the model below, the first is a fall in the loan-to-value ratio $\lambda$, the second a fall in the share
$\beta$ that borrowers spend. The arithmetic is the same; the cure, as Part VI shows, is not.

### An illustrative multiplier

To see how strong this loop can be, here is a deliberately simple model. It is a theoretical
illustration, not an estimate of any real market. Let an initial net purchase of size $S$ raise the
total market value of the asset by $\varphi S$, where $\varphi$ is a *price-impact* coefficient. In a
thin market a small amount of buying can reprice the whole stock, so $\varphi$ can exceed 1. Lenders
extend a fraction $\lambda$ (the loan-to-value ratio) of every gain in collateral value, and borrowers
spend a fraction $\beta$ of new loans on the same asset. Each round of value gain $\Delta V_k$
produces the next:

$$
\Delta V_{k+1} = \lambda\,\beta\,\varphi\;\Delta V_k = \rho\,\Delta V_k, \qquad \Delta V_0 = \varphi S.
$$

The total is a geometric series:

$$
\Delta V_{\text{total}} = \varphi S\,(1 + \rho + \rho^2 + \cdots) = \frac{\varphi S}{1-\rho}, \qquad \rho = \lambda\beta\varphi < 1. \qquad \text{(Equation 7)}
$$

With a loan-to-value ratio of 0.6, half of new credit spent on the asset and a price impact of 1.5,
$\rho = 0.45$ and the multiplier is about 1.82. A purchase of 100 eventually adds about 272.7 to the
asset's market value and creates about 163.6 of new credit. Raise the loan-to-value ratio to 0.8 and
the reinvested share to 0.75, and $\rho = 0.9$: the multiplier is 10, and the same purchase of 100 adds
1,500.

When $\rho \ge 1$ the series has no finite sum. Each round is at least as large as the last, and the
model's only limit is whatever eventually breaks the loop: lenders stop lending, buyers run out, or
the price stops responding. The calculator labels this state *explosive* and shows the partial sums,
not a total.

In the calculator, raise the loan-to-value ratio gradually and watch the multiplier. It rises slowly at first and then
very fast as $\rho$ approaches 1, the signature of a geometric series near its limit. Then enter a negative purchase to
see the same loop work in reverse. The model cannot say what $\lambda$, $\beta$ or $\varphi$ are in any real market. It
shows why small changes in lending standards near the top of a boom can have large effects.

<!-- visual:collateral-loop-simulator -->

### A pyramid of debt: "We were paying ourselves"

Garrett found the same loop in international finance. American loans to Germany paid German reparations to the
Allies, and the reparations paid the Allies' interest on their war debts to the United States Treasury: "We were paying
ourselves." The structure has a precise condition. If the interest $i$ on a debt $D_0$ is paid only with new borrowing,
and never out of earnings, the debt grows as

$$
D_t = D_0(1+i)^t,
$$

and the new lending needed each year, $iD_t$, must grow at the same rate for ever. At 5 percent the debt, and the
annual lending required to service it, doubles about every 14.2 years. Garrett named the end condition: "When new
creditors fail to present themselves faster than the old creditors demand to be paid off, the bubble bursts." His
test for any borrowing, private or national, was the same: if a project "can pay interest and put the debt to death out
of its earnings", it is not a pyramid. That is the condition $C > iD$ of the deleveraging clock in Part V, stated in
1932.

### What sets ρ

Every part of $\rho$ moves with the cycle, and this is the deeper lesson of the model. Lending
standards loosen when collateral has recently risen, so $\lambda$ climbs in a boom. Reinvestment $\beta$
climbs when recent returns have been high. And price impact $\varphi$ depends on how many willing
sellers there are, which shrinks when everyone expects prices to keep rising. A boom raises its own
multiplier.

James Grant, in *The Trouble with Prosperity* (1996), locates one of the master switches in the price of
credit itself. Drawing on the Austrian School, he argues that "Booms do not merely precede busts. In
some important sense, they cause them," and that "people in markets periodically miscalculate
together." The interest rates set by central banks are, in his account, one important source of that
shared miscalculation: "A too-low rate provokes high spirits and speculation; a too-high rate induces
morbidity and contraction." Grant also argues that public guarantees such as federal deposit insurance,
by removing the fear of a bank run, allowed debt to build further than it otherwise would have. That
is a contested claim, and this article does not adjudicate it. But it fits the model. Anything that
makes lenders less afraid of collateral falling raises $\lambda$, and a higher $\lambda$ raises $\rho$.

The same multiplier then works in reverse, and the contraction phase is the "effect acting upon cause"
Garrett described in 1932. In the model, a negative purchase of 100 removes exactly as much value as
a positive one added. Real markets are worse than the model. Selling into a falling market usually
moves prices *more* than buying into a rising one, because buyers step back.

## Part V — The asymmetry: prices fall, debts do not

### The balance sheet after the party

Everything so far concerns prices. The lasting damage happens on balance sheets, and to see it one
needs only the accounting identity

$$
\text{Assets} = \text{Debt} + \text{Equity}.
$$

Assets are valued at market prices, which a bubble's collapse can cut by most of their value. Debt is a
contract with a fixed face value. Equity, the owner's stake, is the residual, and it absorbs the entire
shock. A firm with 1,000 of property and 600 of debt has 400 of equity. If the property falls 50
percent, equity becomes −100: the firm owes more than it owns. It is *insolvent on its balance sheet*,
even if it is still selling goods, paying wages and earning cash.

Japan supplies the extreme case. Richard Koo, an economist whose analysis rests on flow-of-funds data compiled at the Nomura Research
Institute and the central source for this part, reports that after the 1990 peak "Golf-club memberships and commercial
real estate had fallen 95 percent and 87 percent, respectively, from their peaks" by 2003–04. Falling
land and share prices "alone accounted for the unprecedented loss of ¥1,500 trillion in wealth" (Koo
2009, *The Holy Grail of Macroeconomics*, ch. 1). The debts taken on to buy those assets did not fall
87 percent. They stayed at face value.

<!-- visual:peak-to-trough-chart -->

The chart above compares the declines that the sources record. They are not measured on the same basis: an
index of share prices, a land-price index and a market for club memberships, over different periods.
Read it as four statements from the sources, not as a single dataset; the Nasdaq end point is the level Mahar records
at the end of 2002, not a measured trough. The Dow's 89 percent fall from
381.17 in September 1929 to 41.22 in July 1932 means the index needed to rise about 9.2-fold to
recover. The Nasdaq's fall from 5,048.6 at its March 2000 peak to roughly 1,335 by the end of 2002, about 73.6 percent, needed a 3.8-fold rise.
Percentage falls understate the climb back, because the recovery starts from the smaller base.

### Can prices alone do the damage?

The strongest objection to this article's thesis comes from its own sources. Prices alone can hurt. Garrett's first
two losses needed no debt default at all: credit diverted to speculation and paper profits consumed. Cassidy describes
a "deflationary circle" after 2000 in which shrinking stock-market wealth cut business and consumer spending, which cut
profits, which cut prices again. Mahar records that $10,000 put into an S&P 500 index fund three years before the end of
2002 was worth "less than $6,300", a loss of about 37 percent for savers who never borrowed. A bubble can also leave
something real behind: after the dotcom collapse, Cassidy notes, "the Internet remains a technological wonder."

The 2000 episode is therefore the natural test of the thesis, and it supports a calibrated version of it. The price fall
was enormous, but the debt attached to it was modest: margin debt peaked at $243.5 billion, 1.57 percent of the stock
market's value, and the initial margin requirement was 50 percent, against the 10 percent cash of some 1929 buyers. Nothing
in Cassidy's or Mahar's account of the aftermath resembles Japan's fifteen years of corporate debt repayment or the
bank failures that followed 1929. When a price falls and no debt is attached, the loss is a loss. When debt is attached, it becomes
a repayment schedule, and the schedule outlives the price.

<!-- visual:balance-sheet-asymmetry-diagram -->

### The deleveraging clock

An insolvent firm that is still earning cash has one sensible course: use the cash to pay down debt
until its balance sheet is acceptable again. How long does that take? Let assets fall by a fraction
$d$, from $A$ to $A' = A(1-d)$. The firm wants its debt down to a target fraction $\theta$ of its
remaining assets, $D^* = \theta A'$. It devotes a fixed cash flow $C$ a year to repayment, and the
debt accrues interest at rate $i$. The debt after $t$ years is

$$
D_t = D(1+i)^t - C\,\frac{(1+i)^t - 1}{i}, \qquad i > 0,
$$

and setting $D_t = D^*$ gives the time to reach the target:

$$
t^* = \frac{\ln\!\left(\dfrac{C/i - D^*}{C/i - D}\right)}{\ln(1+i)}, \qquad C > iD. \qquad \text{(Equation 8)}
$$

With no interest the formula reduces to $t^* = (D - D^*)/C$. The condition $C > iD$ has a plain
meaning: the cash flow must exceed the interest on the debt, or the debt never shrinks. At equality,
$C = iD$, the firm pays exactly the interest each year and the principal never moves; the calculator
reports *never*.

Take the illustrative firm again (1,000 of property and 600 of debt) and apply Koo's 87 percent
commercial property decline. Assets fall to 130, equity to −470. To bring its debt down to half its
remaining assets, a target of 65, the firm must repay 535 of principal. With 60 a year of free cash
flow:

- at 0 percent interest it takes about 8.9 years;
- at 2 percent, about 10.2 years;
- at 5 percent, about 13.1 years;
- if its cash flow were 12 a year or less (2 percent of 600), at 2 percent interest it would never get there.

With a 50 percent fall instead of 87, the same firm still ends up with negative equity (−100) and
still needs about 6.9 years at 2 percent. These numbers are illustrations, not measurements of
Japanese firms. They show the mechanism Koo describes: firms that were *profitable* spent years
directing their profits to the past instead of the future.

Koo's data put a measured length on the clock. Corporate net debt repayment kept rising until 2003, began to decline in
2004 and reached zero by the end of 2005. In his reading of the bank-loan data, "firms stopped repaying debt after they
managed to reduce their bank borrowings to 1985—that is, pre-bubble—levels", which made the real clock about fifteen
years. The natural target $D^*$ for a firm repairing a bubble was not a ratio chosen by an analyst but the debt it had
carried before the bubble began.

In the calculator, first change the size of the price fall, then the interest rate. The fall decides *whether* the firm is
insolvent. The rate and the cash flow decide *how long* the repair takes. When the cash flow only just exceeds the
interest, the clock runs for decades, and at equality it never ends. The model holds asset prices at their post-crash
level. A recovery in land prices would shorten every clock, and a further fall would lengthen it.

<!-- visual:deleveraging-clock -->

### How a debt finally disappears

The face value of a debt is fixed, but a debt can end in three ways, and only one of them is repayment. The second is
default. If the illustrative firm above stopped paying, its lender could recover at most its remaining assets: 130 of
the 600 owed, about 21.7 percent. The other 470 does not vanish. It moves to the lender's balance sheet, and that is
how a fall in land or share prices becomes a banking problem and then a contraction of credit for borrowers who never
speculated. The third is inflation or a change in the law, which reduces what the debt is worth in real terms.

Grant's history of the office tower at 40 Wall Street, built at the top of the 1920s boom, shows all three at work. Interest
was its "most crushing expense", its second-mortgage bonds defaulted in 1935, and in 1933 its first-mortgage bonds
traded at about 46 cents on the dollar. In the same year, he notes, President
Roosevelt "erased the gold-clause language from bond indentures", so that creditors "would have to accept payment in
whatever money the government chose to dispense." The promise was not revised by opinion. It was revised by default and
by law, and in each case someone other than the original borrower took the loss.

### Minimising debt instead of maximising profit

Koo's central observation is that standard economics had no place for this behaviour. Textbook firms
borrow when interest rates are low enough to make investment profitable. Japan's firms did the
opposite. Interest rates fell to zero and "companies paid down debt at the rate of several tens of
trillion yen a year despite interest rates that were close to zero." Koo's explanation is that "a
company suffering from a debt overhang will not ask to borrow more just because loans have grown
cheaper." Its priority has changed, and the firm is "no longer maximizing profits, but [is] minimizing
debt instead".

The deleveraging clock shows why. For an insolvent firm, cheap credit does not change the sign of its
equity; only repayment (or a recovery in asset prices it cannot control) does that. And as Koo notes,
a firm with a hidden hole in its balance sheet has a strong reason to fill it quickly and quietly,
before lenders, suppliers or customers find out.

## Part VI — When everyone repays at once

### The fallacy of composition

Paying down debt is prudent for one firm. Koo's most important argument is what happens when every
firm does it at the same moment. He calls it a fallacy of composition: "Although repaying loans is the
correct (and responsible) course of action for individual firms, when pursued by all firms at once it
leads to a disastrous fallacy of composition."

His illustration is a small piece of arithmetic, reproduced here exactly. A household earns ¥1,000,
spends ¥900 and saves ¥100. Normally the bank lends the ¥100 to a business that spends it, so the full
¥1,000 becomes someone else's income. But if no one will borrow (because every business is repairing
its balance sheet), the ¥100 sits in the bank. Only ¥900 becomes income. The next household saves 10
percent of that, and so on: "As this process is repeated, the initial ¥1,000 of income is reduced to
¥900, ¥810, ¥729, and so on, sending the economy into a deflationary spiral."

### The leakage model

Generalise the example. Let a fraction $s$ of income be saved and a fraction $b$ of those savings be
borrowed and spent by someone else. Firms also make net debt repayments $R$ per round, which Koo
notes are a further leakage: in reality "aggregate demand would shrink by an amount equal to the sum
of net household savings plus net debt repayment by firms." Government borrowing and spending of $G$
per round can replace part of the lost demand. Income in successive rounds follows

$$
Y_{t+1} = \bigl(1 - s(1-b)\bigr)\,Y_t - R + G. \qquad \text{(Equation 9)}
$$

The *leak rate* is $k = s(1-b)$, the share of each round's income that is saved and not borrowed. Koo's
example is $s = 0.1$, $b = 0$, $R = G = 0$, so $k = 0.1$ and income shrinks by 10 percent each round: by
round 10 it is about ¥348.7.

Two results follow from Equation 9. First, if $k > 0$, income settles at the fixed point
$Y^* = (G - R)/k$. With $G = 50$ and nothing else changed, income settles at 500. Second, the
government spending that holds income *exactly constant* at $Y_0$ is $G = kY_0 + R$. In Koo's example
that is ¥100 per round, which is precisely the savings that nobody else will borrow. The government
does not create the demand. It borrows the savings the private sector has stopped borrowing.

<!-- visual:koo-leakage-staircase -->

The model is stylised in one important way: it has no floor. Real households do not cut consumption
to zero as income falls, because they draw on savings, transfers and necessities, so actual spirals
slow down. Koo does not claim the arithmetic plays out to zero. He uses it to show the *direction*
of the force. He then points to the magnitude: "The corporate demand lost as a result of this shift in
corporate behavior amounted to more than 20 percent of GDP" in Japan from 1990 to 2003. He contrasts
this with the United States after 1929, when, he notes, "GNP plunged by 46 percent in just four years"
(nominal GNP, a figure that includes falling prices). Japan, in his account, avoided that fate only
because government borrowing filled the gap.

In the calculator, press *Fill the gap* to set government borrowing equal to the leakage, and the staircase becomes flat.
Then raise the share of savings that private borrowers take up: as $b$ approaches 1 the leak closes by itself, which is
the normal economy Koo describes before the bubble. The model cannot say how large real leakages are or how strongly
public borrowing affects private behaviour. Those are the empirical questions that divide Koo from his critics.

<!-- visual:balance-sheet-recession-simulator -->

### Two diagnoses from one corpus

The source collection does not agree about what follows. Koo argues that in a balance-sheet recession
the government *must* borrow and spend, because it is the borrower of last resort for savings that no
one else will use. His evidence is specific. Japan's problem, he argues, was not a credit crunch: if banks had been
turning willing borrowers away, firms would have issued bonds, foreign banks would have expanded, and loan rates would
have risen, and none of these happened. With no private demand for funds, "independent monetary policy ceases to exist",
and the money supply grows only if the government borrows. He reads the United States after 1929 the same way: its
money supply fell by 33 percent, and he argues that the cause was the collapse of borrowing, not only the bank failures.
His natural experiment is 1997, when the Hashimoto government raised taxes and cut spending to reduce the deficit by
¥15 trillion. The economy shrank for five quarters, and instead the deficit rose by ¥16 trillion, to ¥38 trillion.

Grant, writing a decade earlier and from the Austrian tradition, sees the cure in the opposite direction. In his own
words, "The errors of the up cycle must be sorted out, reorganized, or auctioned off", and he worries that public
guarantees postpone that sorting and let more debt build. Japan's banks, he observes, had not seen a single postwar
failure until Hyogo Bank in 1995, and the banks that financed the property bubble "were still in business" a decade
after the lending abuses began. His model of success is America's "short, sharp depression" of the early 1920s,
against Japan's "chronic, lingering recession" of the 1990s. That comparison has a limit the reader should see. The
depression of 1920–21 followed a wartime inflation of commodity prices, not a debt-financed bubble in land and shares
of Japan's size, so it tests the benefit of letting *prices* fall quickly but not Koo's claim about what happens when
the *debts* stay. Garrett, in 1932, distrusted the official price-supporting schemes of his own day, which he called
"pyramids" too.

The models in this article do not settle that argument, and it would be dishonest to pretend they
do. They clarify what each side must believe. Koo's prescription rests on Equation 9: if private
borrowers have disappeared, someone else must borrow or income falls. Grant's warning rests on the
multiplier of Equation 7: anything that makes lenders less afraid raises $\rho$ and makes the next
boom larger. Both can be true at once, at different points in the cycle. That is uncomfortable, and it
is probably why the argument never ends.

## Where the comparisons stop

The three great episodes in the sources are often treated as one story. They share mechanisms: leverage, forced selling
and debt overhang. They differ in almost everything that decides how large and how long the damage is:

| | United States, 1929 | Japan, 1990 | United States, 2000 |
|---|---|---|---|
| What the debt was secured on | Shares, through call loans | Land and shares, through bank loans | Shares, through margin loans; most buying unleveraged |
| How thin the owner's stake was | 10 percent cash "not uncommon" | Bank loans against inflated land values | 50 percent initial margin; margin debt 1.57 percent of market value |
| Who lent | Brokers, funded in the call-money market | Banks | Brokers, under Federal Reserve margin rules |
| The policy lever | Federal Reserve Board defied by a New York bank, March 1929 | No bank failure until 1995 | Margin requirement left at 50 percent |
| What the sources record afterwards | Dow down 89 percent by July 1932 | Commercial property down 87 percent; about fifteen years of debt repayment | Nasdaq down about 73.6 percent by the end of 2002 |

The rule that follows is narrow. Comparisons between bubbles hold for mechanisms and fail for magnitudes and timing,
because the leverage, the lenders and the institutions differ. A crash model fitted to one episode says nothing about
the size of the next, and the 1929 call-money market has no modern equivalent. Mahar, who used historical cycles
herself, put the limit plainly: "no system can be turned into a crystal ball", and "every financial mania is unique, the
product of the peculiar folly of its time."

## What these models can and cannot show

Every model above simplifies, and each simplification matters.

- **Equations 1–3 (valuation).** The constant-growth formula is a theoretical model that assumes a single permanent growth rate and a known required return; real required returns are unobserved and change. Equation 2 assumes no payouts during the growth phase and a single terminal multiple. These equations ask what a price *implies*. They cannot say whether the implication is false; companies occasionally do compound for decades.
- **Equations 4–5 (margin).** These are identities of a loan contract, accurate as far as they go. They use simple interest, ignore commissions and taxes, and use an illustrative maintenance level, because the sources state the 10 percent initial margin and the call-money rates but not the maintenance rules of 1929 brokers.
- **Equation 6 (crash hazard).** A theoretical model with risk-neutral, identically informed investors and a fixed crash size. With risk-averse investors the required gain would be larger. The hazard schedule in the example is invented for illustration. The model explains why acceleration and risk go together; it does not identify bubbles in real data. Sornette's own forecasting claims rest on five cases and are reported, not tested, here. Nothing in the model is a market-timing tool.
- **Equation 7 (collateral loop).** A deliberately simple illustration. Its three parameters are not measured for any real market, they change during a cycle, and real price impact is asymmetric. Use it to understand why loops amplify, not to estimate how much.
- **Equation 8 (deleveraging).** Assumes constant cash flow, constant interest, no asset recovery, no new borrowing and no default. The example firm is illustrative and is not calibrated to Japanese data; Koo's fifteen-year clock is a historical observation, not an output of the model.
- **Equation 9 (leakage).** A stylised round-by-round model with no floor on consumption, no prices and no time scale. It shows the direction of a force, not the size of a recession.
- **The source data in the decline chart** come from four different measures and periods, as stated by the sources, and are not comparable as a single series. The Nasdaq end point is an end-2002 level, not a trough.

Nothing here is investment advice, and none of it can tell you when a particular market will turn. The
narrower claim is that once credit is involved, the arithmetic of a boom and the arithmetic of its end
are not mirror images. Prices are set by the last trade. Debts are set by the original contract.

## Borrowed belief

Return to Garrett's question. If the gains were imaginary, why were the losses real?

The models give a precise answer. The gains were measured in prices, and prices are opinions about the
future, revised every day by the last buyer and the last seller. The losses were measured in debts, and
debts are promises made at the old prices that cannot be revised by opinion, only by repayment, default or inflation, and each of those hands the loss to someone. A margin loan written
against a share at 85 times earnings, a mortgage written against land at its 1990 price, a broker's
loan against a share at its September 1929 high: each converts a passing belief into a fixed obligation.
When the belief fails, the obligation remains. Someone must then spend years of real income, earned
from real work, to pay it down. That is where Garrett's highway went. It was never built, but it was
paid for.

A bubble, then, is not mainly a story about foolish buyers. Some were foolish. Many were rational
in the way Sornette's model shows, paid well for a risk that most of them knew existed. The story that
matters is about *borrowed belief*: belief financed with someone else's money, secured on a price that
depended on that belief continuing. The mathematics shows why such a structure is self-reinforcing on
the way up, why it accelerates near the top, and why its collapse lasts so much longer than its
rise.

---

### Sources

Seven of the nine books in the source collection are quoted or used above, in publication order:
Garet Garrett, *A Bubble That Broke the World* (Little, Brown, 1932; cited from the 2012 Laissez Faire
Books reprint). Gordon Thomas and Max Morgan-Witts, *The Day the Bubble Burst: A Social History of the
Wall Street Crash of 1929* (1979). James Grant, *The Trouble with Prosperity: The Loss of Fear, the Rise
of Speculation, and the Risk to American Savings* (Times Books, 1996). John Cassidy, *Dot.con: The
Greatest Story Ever Sold* (HarperCollins, 2002). Maggie Mahar, *Bull! A History of the Boom and Bust,
1982–2004* (HarperBusiness, 2003). Didier Sornette, *Why Stock Markets Crash: Critical Events in
Complex Financial Systems* (Princeton University Press, 2003). Richard C. Koo, *The Holy Grail of
Macroeconomics: Lessons from Japan's Great Recession* (revised ed., John Wiley & Sons (Asia), 2009).

Two items in the collection were not used. *The Great Mirror of Folly: Finance, Culture, and the Crash
of 1720* was available only as page images without a text layer, so this article makes no claims about
the 1720 bubbles. *Bubble in the Sun*, on the Florida land boom of the 1920s, was present only as a short
third-party summary rather than Christopher Knowlton's book, and no claim here rests on it.

Quotations that the sources themselves quote from others (the 1998 *Money* magazine article, quoted by
Cassidy) are cited as the source reports them and were not checked against the original publication.
Sornette's numerical example was checked against an image of the printed page (p. 152). Other
citations give the chapter or date, because the electronic editions available have no verified
printed page numbers.
