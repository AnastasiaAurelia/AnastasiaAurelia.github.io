## The paradox of the paycheck

Here is a number that almost nobody who draws a salary has ever calculated. In the third quarter of 2026 the median full-time wage and salary worker in the United States earned $1,232 a week [BLS Q3 2026]. That is $64,064 a year. Give that worker a 3% raise every year for forty years — a raise that barely beats inflation — and the total that passes through their hands before retirement is **$4,830,506** `[FORMAL MODEL]`. Even with no raises at all, it is $2,562,560.

Now set that beside what American families actually own. The Federal Reserve's 2025 Survey of Consumer Finances puts the median family's net worth — everything owned, minus everything owed, home equity included — at $215,900 [SCF 2025, Table 2] `[EMPIRICAL]`. The ordinary career is a river of millions; the ordinary balance sheet is a puddle beside it.

The comparison is illustrative, not like-for-like. Forty years of gross pay is a flow of nominal dollars before tax, most of which must be spent on taxes, housing, food, children and everything else a life requires; net worth is a stock measured at one moment, for families of every age and income. Nobody could, or should, keep the whole river. The point is only that the river is far larger than most people picture, so small changes in what stays behind are worth far more than they look. Ric Edelman made the same observation to his readers years ago: a 35-year-old earning $6,000 a month will earn $2,160,000 by 65 "even without salary increases," which makes almost everyone a millionaire "of sorts" [Edelman, ch. 1, p. 6].

So the question in the title of this series — *can a salary make you a millionaire?* — is slightly the wrong question. The salary already makes you a multimillionaire in throughput. The real question is about retention: how much of the river stays, and what does the part that stays turn into?

This article answers that question from first principles. It builds one equation for a working life, tests it against a century of market history, audits the arithmetic that popular finance books have repeated for decades, and then asks what the books' own evidence — especially Thomas Stanley's surveys of American millionaires — can and cannot tell us. The answer comes down to four quantities:

1. **The fraction you keep** — the savings rate. It is the lever most directly in your hands, though income, essential costs and dependants set how far it can move.
2. **The time it compounds** — which turns a linear habit into an exponential result.
3. **The real return you actually capture** — after inflation, fees, and your own behaviour.
4. **The sequence history deals you** — which you cannot choose, only survive.

The first three are partly decisions — constrained, for most people, by income, essential spending, health, caring responsibilities and the state of the economy they happen to work in. The fourth is luck. Much of the confusion in personal finance comes from treating luck as if it were a decision, or a hard constraint as if it were a lack of discipline.

<!-- visual:flow -->

> **How to read this article**
>
> Every quantitative claim carries an evidence label. `[EMPIRICAL]` marks data with identified sources and methods; `[FORMAL MODEL]` marks results that hold inside a stated mathematical model; `[PRACTITIONER]` marks advice and survey self-reports from practitioner books; `[CONCEPTUAL]` marks an author's argument; `[SYNTHESIS]` marks this article's own interpretation. Book citations name the author and a chapter or page.
>
> **Maya** is a hypothetical saver used throughout: she starts at 25 on the median salary above, receives 3% raises, faces 2.5% inflation, and invests 15% of pay at the end of each year at 7% a year before a 0.10% fee. None of these numbers is a forecast. Laws and account limits are United States rules for 2026. Nothing here is personal financial advice.

## What a million is, and why it keeps moving

Before measuring a journey, fix the destination. Thomas Stanley and William Danko, whose 1996 survey book *The Millionaire Next Door* is the most influential study of ordinary wealth ever written, defined wealthy as a household net worth of $1 million or more. By that definition, they wrote, "only 3.5 million (3.5 percent) of the 100 million households in America are considered wealthy" [MND, ch. 1] `[EMPIRICAL]`.

That threshold was set in 1996 dollars. A million is a quantity of money; wealth is a quantity of purchasing power. The two drift apart at the rate of inflation, and over a working life the drift is enormous.

#### Equation 1 — From nominal to real returns

Suppose an investment grows by a nominal rate *R* in a year while prices rise by *π*. A dollar becomes 1 + *R* dollars, but each dollar now buys 1/(1 + *π*) of what it used to. The growth in purchasing power — the real return *r* — therefore satisfies

$$
1 + r = \frac{1 + R}{1 + \pi}
\qquad\Longrightarrow\qquad
r = \frac{R - \pi}{1 + \pi}
$$

Here *R*, *π* and *r* are all rates per year, written as decimals. The familiar shortcut *r* ≈ *R* − *π* overstates the real return slightly, by the factor 1 + *π*. For Maya's net return of 6.9% and inflation of 2.5%, the exact real return is 4.29%, not 4.4% `[FORMAL MODEL]`. A tenth of a point looks pedantic until you compound it for forty years.

The same relation run backwards tells you what a future sum is worth today: divide by (1 + *π*) once for every year. At 2.5% inflation, $1 million received in forty years buys what **$372,431** buys now. At 3% it is $306,557; at 4%, $208,289 `[FORMAL MODEL]`. American consumer prices rose by an average of 3.04% a year from 1928 to 2025, enough to multiply the price level 18.7 times [Damodaran 1928–2025] `[EMPIRICAL]`.

<!-- visual:pp -->

This is the first discipline the article will keep: **every result will be stated in two currencies** — future dollars, the ones your statement will print, and today's dollars, the ones your intuition understands. A plan that reaches "a million" in future dollars and a plan that reaches a million in today's dollars are different plans, and the difference between them is roughly a factor of three.

## One equation for a working life

Maya's finances are simple to describe. At the end of each working year she moves a fixed share *s* of that year's salary into an investment account. Her salary starts at *S*₀ and grows by *g* each year. The account earns *r* a year after costs. What is it worth after *n* years?

#### Equation 2 — Wealth from a growing salary

Take the contribution made at the end of year *t*. It equals *s S*₀ (1 + *g*)^(*t*−1), and it compounds for the remaining *n* − *t* years. Adding up every year's contribution:

$$
W_n \;=\; \sum_{t=1}^{n} s\,S_0\,(1+g)^{t-1}\,(1+r)^{n-t}
$$

Factor out *s S*₀ (1 + *r*)^(*n*−1) and what remains is a geometric series with ratio *q* = (1 + *g*)/(1 + *r*):

$$
W_n \;=\; s\,S_0\,(1+r)^{n-1}\sum_{k=0}^{n-1} q^{k}
\;=\; s\,S_0\,(1+r)^{n-1}\,\frac{1-q^{n}}{1-q}
$$

Multiplying through gives the closed form used everywhere in this article:

$$
W_n \;=\; s\,S_0\;\frac{(1+r)^{n} - (1+g)^{n}}{r - g}
$$

Every symbol has a unit. *W*ₙ and *S*₀ are dollars (nominal, if *r* and *g* are nominal rates; today's dollars, if both are real). *s* is a fraction of salary. *r* and *g* are rates per year. *n* is years. When *r* = *g* the formula is 0/0, and the limit is *n s S*₀ (1 + *r*)^(*n*−1): each year's contribution then grows to exactly the same final size `[FORMAL MODEL]`.

Notice what the equation says before any number goes in. **Wealth is proportional to the savings rate**: double *s* and you double *W*. It is proportional to starting salary too. But it is exponential in time, and it depends on the *gap* between the return and the growth of pay. A raise does two things at once — it increases what you can save, and it raises the standard of living your savings must eventually replace.

### Maya's forty years

Put in the baseline: *s* = 0.15, *S*₀ = $64,064, *g* = 0.03, *r* = 0.07 − 0.001 = 0.069, *n* = 40. Maya's first contribution is $9,610. The formula returns **$2,750,492**, and a year-by-year simulation of the same assumptions returns the same figure to the cent `[FORMAL MODEL]`.

Three facts about that number matter more than its size.

First, Maya contributed $724,576 in total. The other **74%** of her balance is investment growth — money earned by money. Over a long horizon, compounding rather than thrift produces most of the final balance, but compounding needs thrift to have anything to work on.

Second, her balance crosses $1 million in future dollars in year 28, at age 53. That million, deflated to today, is worth $500,878.

Third, the *real* million — $1 million of today's purchasing power — arrives only in year 40, at 65, when the balance is worth $1,024,367 in today's dollars. So the honest answer to the title question, under these assumptions, is: *a median salary saved at 15% produces a nominal million in the early fifties and a real million around retirement*.

The salary lab below lets you change every assumption. Two experiments are worth running immediately: set the savings rate to 10% and watch the real million disappear; then set fees to 1% and watch most of the remaining gap reopen.

<!-- visual:lab -->

## Three levers, three different shapes

Equation 2 contains three levers — the savings rate, the number of years, and the net return — that a person can influence to different degrees, and they act with different mathematical shapes. Holding everything else at Maya's baseline:

| Savings rate | Balance at 65 (future $) | In today's $ | First nominal $1M | First real $1M |
|---|---|---|---|---|
| 5% | $916,831 | $341,456 | never | never |
| 10% | $1,833,661 | $682,912 | year 33 | never |
| 15% | $2,750,492 | $1,024,367 | year 28 | year 40 |
| 20% | $3,667,322 | $1,365,823 | year 25 | year 35 |
| 25% | $4,584,153 | $1,707,279 | year 23 | year 31 |

The savings rate is **linear**: each extra five points of pay adds the same $341,456 of real wealth `[FORMAL MODEL]`. Time is **exponential**: twenty years of saving produce $299,521 in today's dollars, thirty years $584,344, forty years $1,024,367 and forty-five years $1,326,571. The last five years add more than the first fifteen. Return is exponential too, but it is the lever you control least — you can choose costs and asset mix, not what markets pay: moving the assumed nominal return from 5% to 7% raises Maya's real balance from $662,038 to $1,024,367, and nobody can choose which of those two decades they will live through.

#### Equation 3 — The rule of 72, derived

The exponential lever has a convenient handle. Money growing at rate *r* doubles when (1 + *r*)ⁿ = 2, so

$$
n_{\text{double}} \;=\; \frac{\ln 2}{\ln(1+r)} \;\approx\; \frac{0.693}{r} + 0.35
$$

The approximation uses ln(1 + *r*) ≈ *r* − *r*²/2. In the formula *r* is a decimal (0.07); the table writes the same rule with the rate in percent, *R* = 100*r* = 7, so 0.693/*r* becomes 69.3/*R*. Practitioners round 69.3 up to 72 because 72 divides neatly and happens to be almost exact near 8% — the rule taught by Edelman and many others [Edelman, p. 39] `[FORMAL MODEL]`.

| Annual rate *R* (%) | Exact years to double | Rule of 72 (72/*R*) | 69.3/*R* + 0.35 |
|---|---|---|---|
| 2% | 35.00 | 36.00 | 35.00 |
| 4% | 17.67 | 18.00 | 17.68 |
| 7% | 10.24 | 10.29 | 10.25 |
| 10% | 7.27 | 7.20 | 7.28 |
| 15% | 4.96 | 4.80 | 4.97 |

At Maya's real return of about 4.3%, purchasing power doubles roughly every 16.5 years. A 25-year-old's first contribution will double about twice and a half before retirement; a 45-year-old's will double barely once. That is the entire mathematical case for starting early, and it does not depend on any particular market.

### The price of waiting ten years

Suppose a second saver starts at 35 instead of 25, on the salary Maya would by then be earning, and retires on the same day. To finish with Maya's real $1,024,367 she must save **25.05%** of pay, not 15%. If she saves 15% she ends with $613,482 `[FORMAL MODEL]`. A decade's delay costs either two-fifths of the outcome or two-thirds more effort every year for the rest of a career.

## Auditing the folklore

Popular finance books teach compounding through vivid examples. Because they are memorable, they are copied, and because they are copied, almost nobody re-computes them. This article did. The results are instructive less for the errors — there are few outright errors — than for what the examples silently assume.

### The barber's dollar a day

In David Chilton's *The Wealthy Barber* (1989), the barber Roy asks what $30 a month, saved from 18 to 65 at a 15% annual return, would become. "The answer is approximately $2,000,000!" he says — and a few lines later, the same savings will "magically turn into over two and a half million" [Chilton, ch. "The Ten-Percent Solution", pp. 34–35] `[PRACTITIONER]`.

Both figures are defensible, and that is the lesson. Re-computed `[FORMAL MODEL]`:

| Convention for "15% a year" | Value at 65 of $30/month for 47 years |
|---|---|
| Annual deposits of $360, compounded yearly | $1,707,654 |
| Monthly deposits, 15% effective annual rate | $1,822,093 |
| Monthly deposits, 15% nominal rate compounded monthly (16.1% effective) | $2,646,156 |
| Same, at 7% a year | $122,277 |
| Same, at 4.4% a year (7% nominal less 2.5% inflation — a real return) | $54,805 |

The contributions total $16,920. A convention that most readers would never notice moves the answer by 55%. And the 15% itself belongs to its moment: the book was written after a decade of double-digit interest rates and inflation, so a large part of that 15% was compensation for rising prices, not growth in purchasing power. In real terms, a dollar a day for 47 years is a pleasant five-figure sum, not a fortune.

### The twins who should not have tied

Chilton's second example is the most famous compounding parable in personal finance. Two 22-year-old twins: one saves $2,000 a year for six years and stops; the other starts in the seventh year and saves $2,000 a year for 37 years. At 12% a year, "they would each have approximately $1,200,000" at 65 [Chilton, ch. on RRSPs, pp. 111–112] `[PRACTITIONER]`.

The arithmetic checks out: with deposits at the start of each year, the early twin ends with $1,203,964 and the late twin with $1,217,661 `[FORMAL MODEL]`. But the tie is a coincidence of the chosen rate. The two twins finish level only at a return of about **12.1%**. At 5% real — a generous long-run assumption for a diversified portfolio — the early twin ends with $86,867 of today's money and the late twin with $213,419. The late, steady saver wins by a factor of 2.5.

The parable is usually told as *start early and you can stop*. The arithmetic supports a narrower conclusion. Which twin wins depends on the contribution amounts, their timing, how many years each saves and the return earned; at the high return Chilton chose, six early years match thirty-seven later ones, while at the lower real returns used in this article the longer contributor finishes well ahead. The robust lesson is the one both cases share: early contributions and sustained contributions each add wealth, and a saver who can do both does best `[SYNTHESIS]`.

### The audit table

| Source and claim | Re-computed | Verdict |
|---|---|---|
| Quinn (Morse table): $1,000/yr for 15 years at 5% compounded daily → $22,903 at year 15, $169,205 at year 55 [Quinn, Step 2] | $22,902 and $169,204 | Reproduced (rounding). The late saver's 40 deposits reach $130,990. |
| Tobias: $5,000/yr from 25 to 65 at 6% after inflation → $794,000 [Tobias, ch. 2] | $773,810 (year-end deposits), $820,238 (year-start) | Within the range of conventions; not uniquely reproducible. |
| Bogle: earning 9% instead of 10% captures 86% of the capital gain over 10 years and 76% over 25 [Bogle, ch. 4] | 85.8% and 77.5% | First figure reproduced; second slightly understated. |
| Edelman: $6,000 a month from 35 to 65 = $2,160,000 [Edelman, ch. 1] | $2,160,000 | Exact. |
| Chilton twins at 12% → about $1,200,000 each | $1,203,964 / $1,217,661 | Reproduced; tie holds only near 12.1%. |

No source in this collection made a serious arithmetic error. Their examples mislead in a quieter way: by quoting nominal returns from high-inflation eras, by leaving the compounding convention unstated, and by choosing a return at which the story comes out neatly `[SYNTHESIS]`.

## The savings rate works twice

The equations so far treat the savings rate as fuel for growth. But it does a second, less advertised job: it sets how much you need. A household that saves 40% of its income has learned to live on 60% of it, and a portfolio only has to replace what is spent.

#### Equation 4 — Years of saving until work becomes optional

Take a household with steady real income *Y* that saves a fraction *s* and spends the rest. Call it financially independent, *in this model*, when an assumed withdrawal rate *w* on its portfolio covers its spending: *w W* ≥ (1 − *s*) *Y*. With end-of-year contributions growing at a real return *r*,

$$
s\,Y\,\frac{(1+r)^{n}-1}{r} \;=\; \frac{(1-s)\,Y}{w}
$$

Income cancels — the answer does not depend on how much you earn, only on the share you keep — and solving for *n*:

$$
n \;=\; \frac{\ln\!\left(1 + \dfrac{r\,(1-s)}{s\,w}\right)}{\ln(1+r)}
$$

With a 4.5% real return and a 4% withdrawal rate `[FORMAL MODEL]`:

| Savings rate | 5% | 10% | 15% | 20% | 25% | 30% | 40% | 50% | 60% |
|---|---|---|---|---|---|---|---|---|---|
| Years to independence | 70.6 | 54.7 | 45.4 | 38.7 | 33.5 | 29.3 | 22.5 | 17.1 | 12.7 |

The curve is brutally convex at the low end. Moving from 5% to 15% saves twenty-five years of work; moving from 50% to 60% saves four and a half. That is why the books disagree less than they seem to. Jane Bryant Quinn's advice to "tithe" 10% of income, rising to at least 15 to 20% by late middle age [Quinn, Step 2] `[PRACTITIONER]`, and the self-reported habit of Stanley's surveyed millionaires of investing "a minimum of 15 percent" [MND, ch. 2] `[EMPIRICAL]`, sit on the steep part of the same curve. They are practitioner rules of thumb and survey descriptions, not thresholds proven to work for everyone: the right rate depends on income, age, existing assets, pensions and Social Security, and what a household can save without cutting essentials.

A 4% withdrawal rate is itself a rule of thumb. Andrew Hallam summarizes the back-tests behind it: "if a retiree withdraws an inflation‐adjusted 4 percent per year, they shouldn't run out of money during a 30‐year retirement" [Hallam, ch. 14] `[EMPIRICAL]`. Those back-tests use United States history; a retirement longer than thirty years, or a less fortunate market, calls for a lower rate. In this article *w* is a planning assumption, not a guaranteed sustainable rate: no withdrawal rate is safe in every possible future, and the years in the table move substantially if *w* or *r* changes.

### Checking Bernstein's 15%

William Bernstein's booklet *If You Can* gives the most explicit derivation of a savings rule among these books. Start at 25 by saving 15% of salary; assume "a portfolio that is two thirds stocks and one third bonds should have a long-term expected real return of around 3%"; aim "to accumulate around 12 years of living expenses," with Social Security supplying roughly the other half of the 25 years a typical retiree needs [Bernstein, If You Can] `[CONCEPTUAL]`.

Run it through Equation 2 with constant real pay: 15% of salary for 40 years at 3% real accumulates 0.15 × 75.401 = **11.31 times salary**. If the household spends the other 85% of pay, that is **13.3 years of spending** `[FORMAL MODEL]`. Bernstein's rule is internally consistent and, if anything, has a small safety margin — but only because his return assumption is cautious. Applied to Maya's salary with no real raises, it produces $724,576 of today's money: a comfortable retirement alongside Social Security, but not a real million. Bernstein's promise of becoming "a millionaire over time" is a nominal promise.

<!-- visual:fi -->

## What a century of markets actually paid

Models need returns, and returns come from history. Using Aswath Damodaran's widely used annual series for the United States from 1928 to 2025 — the S&P 500 and its predecessors with dividends reinvested, 10-year Treasury bonds, three-month Treasury bills, and consumer prices — the compound annual returns were `[EMPIRICAL]`:

| Asset, 1928–2025 | Nominal | Real (after CPI inflation) |
|---|---|---|
| US stocks (S&P 500, dividends reinvested) | 10.02% | 6.78% |
| 10-year Treasury bonds | 4.53% | 1.45% |
| 3-month Treasury bills | 3.37% | 0.33% |
| Consumer prices | 3.04% | — |

Stocks' real return was also violent. The worst real year was 1931 (−38.1%), the best 1954 (+53.7%), and 31 of 98 years lost purchasing power [Damodaran 1928–2025]. Over 10-year windows the real compound return ranged from −3.8% a year (starting 1999) to +17.9% (starting 1949); over 40-year windows the range narrowed to between 4.19% (starting 1969) and 9.21% (starting 1982) `[EMPIRICAL]`. John Bogle, using Jeremy Siegel's longer series back to 1802, reports the same narrowing: across 172 overlapping 25-year periods, "real annual returns on stocks fell within a positive range of 2 percent to 12 percent" [Bogle, ch. 2] `[EMPIRICAL]`.

### Replaying every career

A more relevant question for a saver is not what a lump sum earned, but what *a stream of contributions* became. So this article replayed every 40-year career that fits in the data: a worker with a constant real salary who invests a fixed share of pay at the end of each year, rebalanced annually, with no fees or taxes.

| Strategy (40-year careers, 59 start years) | Worst start | Median | Best start |
|---|---|---|---|
| 15% of pay, 100% stocks | 18.4× salary (1942–81) | 30.9× | 53.7× (1929–68) |
| 15% of pay, 60% stocks / 40% bonds | 9.8× (1942–81) | 21.2× | 29.6× (1981–2020) |
| 10% of pay, 100% stocks | 12.3× (1942–81) | 20.6× | 35.8× (1929–68) |

On Maya's starting salary, the median all-stock career at 15% ends with $1,979,350 of today's money and the *worst* one with $1,180,792 `[EMPIRICAL]`. In this replay of one country's record — with no fees, taxes, missed years or withdrawals, and a salary constant in real terms — steady 15% saving into stocks never failed to produce a real million on a median salary. That is a statement about 59 overlapping slices of United States history, not a probability for any future career.

Two cautions keep that sentence honest. Bogle himself warns that these long-run data "cover solely the financial markets of the United States," that most studies show other countries' stocks "have provided lower returns and far higher risks," and that early data are biased toward the companies that survived [Bogle, ch. 1] `[CONCEPTUAL]`. The 2026 Global Investment Returns Yearbook of Elroy Dimson, Paul Marsh and Mike Staunton puts the US equity record since 1900 at an implied 6.6% real a year [DMS 2026] `[EMPIRICAL]`; secondary summaries of the same Yearbook report about 4.5% for the world outside the United States. The United States is the market that *turned out* to be the winner of the twentieth century, and nobody investing in 1928 knew it would be. And the 59 careers are not 59 independent experiments: they overlap almost entirely, so the "worst case" here is a worst case of one history, not of possible futures.

<!-- visual:history -->

## Average is not typical

Why did stocks' *average* real return of 8.61% a year translate into a *compound* return of only 6.78%? Because volatility subtracts from growth, and the subtraction is mathematical, not psychological.

#### Equation 5 — The volatility tax

Lose 50% and gain 50%, and the average return is zero while the money has fallen by a quarter. In general, if yearly returns *R* have arithmetic mean *μ* and standard deviation *σ*, the compound (geometric) growth rate is approximately

$$
g \;\approx\; \mu - \frac{\sigma^{2}}{2}
$$

which follows from expanding ln(1 + *R*) to second order and taking expectations. If 1 + *R* is exactly lognormal, the median growth rate is

$$
g \;=\; \frac{1+\mu}{\sqrt{1+\left(\dfrac{\sigma}{1+\mu}\right)^{2}}} \;-\; 1
$$

For US stocks, *μ* = 8.61% and *σ* = 19.30%: the approximation gives 6.75%, the lognormal formula 6.93%, and history delivered 6.78% `[FORMAL MODEL]`. Both formulas assume independent years with a stable distribution; the second-order approximation also degrades as volatility rises — at *μ* = 8% and *σ* = 35% it gives 1.88% against the lognormal 2.74% — and neither captures fat tails or crashes that cluster. Averages are what a forecaster reports; compound growth is what a saver lives on.

### One saver, two thousand histories

A deterministic model gives one answer. A world with volatility gives a distribution. The simulation below runs 2,000 forty-year careers for Maya with independently drawn real returns. The default assumption — an arithmetic real return of 6% with 17% volatility, which compounds at about 4.7% — is deliberately more cautious than the US record, roughly midway between the US and the rest of the world `[SYNTHESIS]`.

Under that assumption, the middle outcome is $1,171,825 in today's money, an unlucky tenth of careers end below $511,380, a lucky tenth above $2,973,285, and **about 60%** of simulated careers reach a real million `[FORMAL MODEL]`. That percentage is a property of the assumed return distribution, not an estimate of real-world odds: change the assumed mean or volatility and it moves a great deal. The same habits, applied with the same discipline, produce outcomes that differ by a factor of six. That spread is the fourth quantity from the opening — the sequence — and it is why no honest calculator can promise anyone a million.

<!-- visual:uncertainty -->

The simulation is a model, not a market. It draws each year independently, while real markets cluster bad years together and sometimes revert; it holds volatility constant; and it ignores the job losses and emergencies that tend to arrive in the same recessions as the bad returns.

## The leak you never see

Some costs are paid once and remembered. Investment costs are paid every year and forgotten, because no one ever writes a cheque for them: they are subtracted from the return before the statement is printed.

#### Equation 6 — The fee drag

A fee *f* charged on assets every year turns a net return *r* into *r* − *f*. The fraction of final wealth it consumes is

$$
D(f) \;=\; 1 - \frac{W_n(r - f)}{W_n(r)}
$$

For a single lump sum this is 1 − [(1 + *r* − *f*)/(1 + *r*)]ⁿ ≈ 1 − e^(−*n f*/(1+*r*)): **the damage is driven by the product of the years and the fee**. It is roughly proportional to *n f* while that product is small, then grows more slowly: a 1% fee on a lump sum held 40 years at 7% removes 31.3% of the ending value, not 40%. A contribution stream loses less than a lump sum, because later contributions are exposed to the fee for fewer years.

For Maya's 40-year contribution stream at a 7% gross return `[FORMAL MODEL]`:

| Annual cost | Share of final balance lost | Context |
|---|---|---|
| 0.05% | 1.1% | Cheapest broad index funds |
| 0.09% | 2.0% | Average broad index fund, 2025 |
| 0.32% | 7.0% | Asset-weighted average US fund, 2025 |
| 0.57% | 12.1% | Average actively managed fund, 2025 |
| 1.00% | 20.0% | Common advisory fee |
| 2.00% | 35.5% | Active fund plus advisory fee |

The 2025 averages are from Morningstar's fund fee study, which found the asset-weighted average expense ratio fell from 0.80% in 2006 to 0.32% in 2025, with broad index funds at 0.09% and active funds at 0.57% [Morningstar Fee Study 2026] `[EMPIRICAL]`. At 1% a year, Maya loses $563,967 of a $2,813,792 balance — $210,038 in today's money — to a cost she may never have noticed. Who collects those costs, and why the arrangement persists, is the subject of [How Financial Middlemen Get Paid](https://anastasiaaurelia.github.io/articles/how-financial-middlemen-get-paid).

Bogle's argument for why costs dominate is pure arithmetic. All investors together own the market, so before costs they earn the market's return; after costs, they must earn less, by exactly what they pay. "Because active and passive investments together must, by definition, earn equal gross returns, passive investors must earn the higher net return" [Bogle, ch. 1] `[CONCEPTUAL]`. The record agrees: according to S&P's SPIVA scorecard cited by Hallam, "83.22 percent of US actively managed stock market funds underperformed the broad US stock market index over the 10 years ending December 31, 2020" [Hallam, ch. 3] `[EMPIRICAL]`.

<!-- visual:fees -->

## The behaviour gap: 4.7 points or 1.2?

The most dramatic number in these books is not a fee. Nick Murray, quoting the research firm DALBAR, writes that from 1992 through 2011 the average US equity fund returned 8.2% a year while "the average equity fund investor earned an average annual return of 3.5%" [Murray, ch. 6, p. 150] `[EMPIRICAL]`. Paul Farrell cites DALBAR's 2003 report: the average equity investor earned 2.57% a year against 12.22% for the S&P 500 [Farrell, p. 96] `[EMPIRICAL]`. A 4.7-point annual gap compounded over Murray's twenty years would consume 59% of the ending wealth `[FORMAL MODEL]`. If true, behaviour would matter more than every other lever combined.

It is probably not true at that size, and the disagreement is worth understanding because it is about method, not ideology. An investor's experience is a *dollar-weighted* return — an internal rate of return on the actual timing of contributions and withdrawals. A fund's published return is *time-weighted* — the result of one lump sum held throughout. Critics of DALBAR's proprietary method, including analysts writing for [Kitces.com](https://www.kitces.com/blog/does-the-dalbar-study-grossly-overstate-the-behavior-gap-guest-post) and Advisor Perspectives, argue that it compares investors who added money gradually against a lump sum invested at the start, so a rising market by itself makes investors look foolish `[CONCEPTUAL]`.

Morningstar's "Mind the Gap" study computes dollar-weighted returns from actual monthly fund flows, with a published method. Its 2025 edition found the average dollar in US mutual funds and ETFs earned 7.0% a year over the ten years to 2024, against 8.2% for the funds themselves — a gap of **1.2 percentage points**, about 15% of the total return, and consistent with the previous four editions [Morningstar 2025 Mind the Gap] `[EMPIRICAL]`. Hallam cites an earlier edition: 0.93 points a year over the decade to 2019, while investors in all-in-one portfolio funds *beat* their funds' returns by 0.40 points [Hallam, ch. 11] `[EMPIRICAL]`. A dollar-weighted gap measures the cost of timing, not its cause; part of it can come from the ordinary rhythm of saving and spending rather than from panic `[SYNTHESIS]`. Morningstar's own practical conclusion is modest: hold fewer, widely diversified funds "that automate routine tasks like asset allocation and rebalancing" [Morningstar 2025 Mind the Gap].

So the defensible estimate is roughly one point a year, not four or five — but one point a year is still a 20% leak over a career. And the gap and the fee stack: an investor in an average active fund (0.57%) who also suffers a 1.2-point timing gap loses **32%** of a forty-year balance `[FORMAL MODEL]`.

The behaviour is old. Bogle documents that after the 1973–74 bear market fund investors withdrew money for 24 consecutive quarters, then poured it back in during the run-up to the 1987 crash [Bogle, ch. 1] `[EMPIRICAL]`. The remedy the evidence supports is structural rather than heroic: automatic contributions, few funds, and rules decided in calm weather `[SYNTHESIS]`.

## Who the millionaires really were

If the mathematics says a median salary can become a million, what does the evidence say about the people who actually got there? The best-known answer comes from Stanley's surveys, which this production read directly from the original books rather than from summaries.

### The portrait

Stanley and Danko's prototypical millionaire of 1996 is unglamorous. Median household income was $131,000 a year [MND, ch. 1] `[EMPIRICAL]`; median net worth was $1.6 million; "about 80 percent of us are first-generation affluent"; and "on average, we invest nearly 20 percent of our household realized income each year" [MND, ch. 1]. They wore inexpensive suits and drove American-made cars, usually not the current model year [MND, ch. 1]. The book's central claim is stated in its introduction: "Wealth is what you accumulate, not what you spend" [MND, Introduction] — high income is neither necessary nor sufficient.

The most persuasive evidence for that claim is a comparison of middle-income households of similar age and similar income. In Table 3-5 of the book, the 205 "prodigious accumulators of wealth" had an average income of $51,500 and the 215 "under accumulators" $48,900 — only 5% less. Their average net worth: $629,400 versus $105,700, a ratio of nearly **six to one** [MND, ch. 3, Table 3-5] `[EMPIRICAL]`. The same pattern appears in Stanley's case of two brothers: a teacher with $71,000 of household income and a net worth of $834,000, and an attorney with $123,000 of income and a net worth of $553,000 [MND, ch. 5] `[PRACTITIONER]`.

### The yardstick

To judge accumulation against income, the authors proposed a rule of thumb: "Multiply your age times your realized pretax annual household income from all sources except inheritances. Divide by ten." Someone with twice that amount is a "prodigious accumulator" (PAW); someone with half or less is an "under accumulator" (UAW) [MND, ch. 1] `[PRACTITIONER]`.

#### Equation 7 — Stanley and Danko's expected net worth

$$
\text{Expected net worth} \;=\; \frac{\text{age} \times \text{pretax household income}}{10}
$$

The rule is linear in age; compounding is not. Applied to Maya, who follows exactly the disciplined path the book recommends, the yardstick labels her a near-UAW at 35 and a PAW only by 65 `[FORMAL MODEL]`:

| Maya's age | Income | Expected net worth (rule) | Maya's portfolio | Ratio |
|---|---|---|---|---|
| 35 | $83,589 | $292,561 | $149,054 | 0.51 |
| 45 | $112,337 | $505,515 | $490,800 | 0.97 |
| 55 | $150,971 | $830,341 | $1,225,700 | 1.48 |
| 65 | $202,892 | $1,318,801 | $2,750,492 | 2.09 |

(Her portfolio excludes any home equity, which the rule counts.) The yardstick is a reasonable mid-career diagnostic and an unfair one for the young, because a saver's wealth is back-loaded by design `[SYNTHESIS]`. Use it to ask whether income is leaking into consumption, not to grade a 30-year-old.

<!-- visual:benchmark -->

### What the surveys cannot prove

The millionaire books are better evidence than their critics allow and weaker evidence than their fans assume. Read with a researcher's eye, the methodology appendix explains why.

- **Selection on the outcome.** Respondents were found by first selecting "sample neighborhoods that rank significantly higher than average along the estimated net-worth scale" [MND, Appendix 1] `[EMPIRICAL]`. A study that samples people who already succeeded can describe them; it cannot measure how often the same habits fail.
- **Response.** Of 3,000 households surveyed in 1995–96, 1,115 completed questionnaires — 37% [MND, Appendix 1]. *The Millionaire Mind*'s 1998 survey had a 19.8% response rate, and its millionaires were much richer than the first book's, with a median net worth of $4.3 million [MMind, ch. 1 and Appendix] `[EMPIRICAL]`. Frugal, conscientious people may be exactly the ones who fill in an eight-page questionnaire for a dollar bill.
- **Self-report and recall.** Stanley himself notes that his millionaires' average SAT score of 1,190 "may be a bit inflated," because strong students remembered their scores and weaker ones often did not [MMind, ch. 1] `[PRACTITIONER]`.
- **Era.** The data describe Americans who built wealth through the strongest long bull market of the twentieth century.

William Bernstein, who calls *The Millionaire Next Door* the most important book a young saver can read, still concedes that "statisticians and economists like to pooh-pooh this book for its methodological flaws, which admittedly are many" [Bernstein, If You Can] `[PRACTITIONER]`. The fair reading is that Stanley's surveys establish that wealth and income are only loosely coupled, and that frugality is common among the wealthy. They do not establish that frugality *causes* wealth in any given household.

### The finding that cuts against this article's title

One result in Stanley's data deserves more attention than it usually gets. "About two-thirds of us who are working are self-employed," the millionaires report, although self-employed people were under 20% of American workers [MND, ch. 1] `[EMPIRICAL]`. The typical millionaire in these books did not get there on a salary.

That does not refute the arithmetic. It says that business ownership, with its concentrated risk and concentrated upside, was the more common route *among survivors*. A salaried path is slower and narrower, but it is the path with the most predictable mathematics — which is exactly why it can be planned `[SYNTHESIS]`.

## Debt, houses, and the guaranteed return

On debt, the books in this collection genuinely disagree. Andrew Tobias: "The simplest, safest, most sensible way to earn 18% or 20% on your money is to pay off your credit cards" [Tobias, ch. 2] `[CONCEPTUAL]`. Jane Bryant Quinn makes the same argument: the return on paying off a debt equals its interest rate, guaranteed [Quinn, Step 2]. Ric Edelman, on mortgages, says the opposite: "Get as big a mortgage as you can, and never pay it off" [Edelman, ch. on mortgages, p. 437] `[PRACTITIONER]`.

They are not as far apart as they sound, once the comparison is set up correctly. Repaying a debt that costs *i* a year earns exactly *i* — with certainty. Investing instead earns an *expected* return with risk. The right comparison for a guaranteed return is therefore another guaranteed return, not the stock market's average `[SYNTHESIS]`.

- At 20%, a credit card beats any plausible portfolio. Carrying $5,000 for a year costs $1,000; investing the same $5,000 at a 7% expected return would earn about $350, uncertainly. There is no contest.
- A mortgage at, say, 6% is a closer call. Repaying it earns a certain 6% (less any tax benefit, which applies only to households that itemize deductions). Investing instead is a bet that a risky portfolio beats 6% after tax. That bet has often paid in the past, which is Edelman's case; but it is leverage — borrowing against your house to own stocks — and leverage is precisely what makes a bad sequence of returns dangerous.

The defensible rule is an order: eliminate high-interest consumer debt first; treat a low fixed-rate mortgage as a choice about how much risk to carry, not as a free return in either direction.

## The accounts and the match

Tax law changes the return without changing the investment. Two features matter for almost every American employee.

**The employer match is the highest return in personal finance.** A plan that adds 50 cents for each dollar an employee saves is a 50% return on the day of the contribution, before any market movement — "There's no better deal in the entire U.S. of A.," Quinn writes [Quinn, Step 2] `[PRACTITIONER]`. In Maya's lab settings, a 50% match on savings up to 6% of pay adds $204,873 of today's money to her retirement balance `[FORMAL MODEL]`.

**Traditional and Roth accounts are mathematically twins at equal tax rates.** A traditional account taxes the money on the way out; a Roth taxes it on the way in. If the tax rate *t* is the same at both ends,

$$
P\,(1+r)^{n}(1-t) \;=\; P\,(1-t)\,(1+r)^{n}
$$

because multiplication commutes: $10,000 of pre-tax salary at 7% for 30 years with a 22% tax at either end leaves $59,376 either way `[FORMAL MODEL]`. The choice between them is a bet on whether your tax rate will be higher now or later, plus differences in withdrawal rules — not a question of which grows faster.

For 2026 the US limits are $24,500 of employee contributions to a 401(k), 403(b), governmental 457 or Thrift Savings Plan, with $8,000 of additional catch-up contributions at 50 or older and $11,250 between ages 60 and 63; and $7,500 to an IRA [IRS 2026] `[EMPIRICAL]`. Maya's 15% — $9,610 in her first year — fits comfortably inside a 401(k) for her entire career in the baseline. Readers in other countries should read this section as a pattern (a deferred-tax account, a tax-exempt account, and an employer contribution) rather than as rules. When the question is whether to pay tax now to move money between investments, the companion article [The Math of Keeping More](https://anastasiaaurelia.github.io/articles/the-math-of-keeping-more) works through the break-even arithmetic.

## Where the model breaks

Every result above lives inside assumptions, and the honest way to end the mathematical part of this article is to list the ways the real world differs.

- **Income is not a smooth curve.** The model assumes uninterrupted employment and steady raises. Real careers include layoffs, illness and caregiving, and they tend to arrive during recessions — exactly when markets are cheapest and savings are most likely to be withdrawn. Every book here recommends an emergency reserve for this reason; Quinn suggests that after a job loss, essential bills be covered for at least nine months [Quinn, Step 2] `[PRACTITIONER]`.
- **The early years are mostly human capital.** At 25, Maya's most valuable asset is not her account but her future earnings. Their present value, at a 3% to 5% real discount rate, is roughly $1.17 million to $1.60 million `[FORMAL MODEL]`. Protecting that asset — skills, health, disability insurance — matters more in the first decade than optimizing a portfolio of a few thousand dollars `[SYNTHESIS]`.
- **Inflation is not constant.** A decade like 1973–1982, when consumer prices rose 8.7% a year [Damodaran 1928–2025], does more damage to a fixed-income-heavy saver than any fee.
- **Taxes are not zero.** The model ignores taxes on withdrawals and on taxable accounts; real-world results after tax will be lower, by an amount that depends on account choice and law.
- **The house, Social Security and inheritances are outside the model.** For most families, home equity and Social Security are larger components of retirement wealth than the investment account. Stanley's own data show that gifts from parents change both wealth and spending in ways a savings equation cannot see [MND, ch. 5] `[EMPIRICAL]`.
- **A million is not a goal; a spending level is.** Equation 4 already showed that the target depends on what you spend. "A million dollars" is a cultural landmark, not a financial requirement.

## An order of operations

Taken together, the equations and the evidence suggest a sequence that puts the largest *certain* returns first and the uncertain ones last. It is a synthesis of the books' advice, ordered by this article's logic, and it is general education rather than advice for any individual.

<!-- visual:sequence -->

If one sentence had to survive from this article, it would be this: choose a savings *rate* rather than an amount, automate it so that raises increase it without a decision, invest it broadly at the lowest cost available, and then protect it from your own reactions for long enough that the exponential part of the equation can do its work `[SYNTHESIS]`.

## What the books show, and what this article adds

- **From the books.** Saving a fixed share of income first is the habit both the advisers (Chilton, Quinn, Tobias, Edelman) and the survey evidence (Stanley) identify, commonly recommending 10% as a starting point and 15–20% as a target range — practitioner guidance rather than a tested threshold. Costs determine the share of the market's return that investors keep (Bogle, Hallam). Investors lose part of their funds' returns through timing (Murray, Farrell, Hallam, Bogle), though the size of that loss is disputed. Wealth is loosely coupled to income, and many wealthy households live below their income (Stanley and Danko). Stocks have rewarded long horizons in American history, which is a single country's history (Bogle, Bernstein).
- **From current data.** 2026 median earnings (BLS), 2025 family net worth (Federal Reserve SCF), 2025 fund costs and the 2025 behaviour-gap estimate (Morningstar), 2026 contribution limits (IRS), and 1928–2025 market returns (Damodaran; Dimson, Marsh and Staunton).
- **This article's own work.** The growing-annuity model and its derivations; the independence equation and table; the replay of all 59 forty-year US careers; the volatility comparison; the Monte Carlo; the fee and behaviour-gap tables; the audit of the books' compounding examples; the test of Stanley's yardstick against a disciplined saver; and the reconciliation of the debt disagreement. None of the books analyses Maya, and none gives the probability of any outcome.

## Methods, data, and limitations

This article draws on twelve books, listed in the references. One (Farrell) was available only as page images and was read through optical character recognition of all 315 pages. Every quotation was checked character-for-character against the source texts by a script. Bogle's book was read in full; Quinn's was read in full for its saving and debt chapters; the others were read through topic-indexed passages and targeted chapters rather than cover to cover.

Three limitations follow from the sources themselves. Tables and figures inside the books were not reliably captured, and 65 image-only pages in four of the books (Quinn, Murray, Edelman and Chilton) were not converted to text, so numbers are cited only where the running text states them and nothing here depends on an unread table. Page numbers are given where the printed page could be identified, and chapters otherwise; Farrell's page number comes from the scanned page. The return of world markets outside the United States is taken from secondary summaries of the 2026 Global Investment Returns Yearbook, because the full report could not be retrieved.

All calculations are reproducible. The models are implemented twice — once in Python for verification and once in TypeScript for the interactive figures — and automated tests require the two to agree. Historical returns are Damodaran's annual series as published in August 2026. The interactive figures are illustrations of mechanisms; they make no forecast, and no past return in them is a promise about future ones.

## References

### Books

- Bernstein, William J. *If You Can: How Millennials Can Get Rich Slowly.* E-booklet (edition and year not stated in the source text used).
- Bogle, John C. *Common Sense on Mutual Funds.* Fully updated 10th anniversary edition. Hoboken, NJ: John Wiley & Sons, 2010. Cited: chs. 1, 2, 4.
- Chilton, David Barr. *The Wealthy Barber: The Common Sense Guide to Successful Financial Planning.* Toronto: Stoddart, 1989. Cited: "The Ten-Percent Solution", pp. 34–35; RRSP chapter, pp. 111–112.
- Edelman, Ric. *The Truth About Money.* 4th ed. New York: HarperCollins, 2010. Cited: ch. 1, p. 6; Rule of 72, p. 39; mortgage chapter, p. 437.
- Farrell, Paul B. *The Lazy Person's Guide to Investing.* New York: Warner Business Books, 2004. Cited: p. 96 (page number read from OCR).
- Hallam, Andrew. *Millionaire Expat: How to Build Wealth Living Overseas.* Hoboken, NJ: John Wiley & Sons, 2022. Cited: chs. 3, 11, 14.
- Murray, Nick. *Simple Wealth, Inevitable Wealth.* 5th ed. The Nick Murray Company, 2013. Cited: ch. 6, p. 150.
- Quinn, Jane Bryant. *Making the Most of Your Money Now.* Completely revised edition. New York: Simon & Schuster, 2009. Cited: Step 2, "Finding the Money".
- Stanley, Thomas J., and William D. Danko. *The Millionaire Next Door.* © 1996; electronic edition New York: RosettaBooks, 2010. Cited: chs. 1, 2, 3 (Table 3-5), 5; Appendix 1.
- Stanley, Thomas J. *The Millionaire Mind.* © 2001; electronic edition New York: RosettaBooks, 2010. Cited: ch. 1 (Table 1-1); methodology appendix.
- Tobias, Andrew. *The Only Investment Guide You'll Ever Need.* Revised edition. New York: HarperCollins, 2022. Cited: ch. 2, "A Penny Saved Is Two Pennies Earned"; Appendix 8.

Also consulted but not cited: Stanley, Thomas J. *Millionaire Women Next Door* (© 2004, 2005).

### Data and official sources

- Board of Governors of the Federal Reserve System. *Changes in U.S. Family Finances from 2022 to 2025: Evidence from the Survey of Consumer Finances.* October 2026 (released October 9, 2026). Table 2. [federalreserve.gov](https://www.federalreserve.gov/publications/files/scf26.pdf)
- U.S. Bureau of Labor Statistics. *Usual Weekly Earnings of Wage and Salary Workers, Third Quarter 2026* (USDL-26-1604, October 21, 2026). [bls.gov](https://www.bls.gov/news.release/wkyeng.nr0.htm)
- Internal Revenue Service. "401(k) limit increases to $24,500 for 2026, IRA limit increases to $7,500." IR-2025-111, November 13, 2025. [irs.gov](https://www.irs.gov/newsroom/401k-limit-increases-to-24500-for-2026-ira-limit-increases-to-7500)
- Damodaran, Aswath. "Historical Returns on Stocks, Bonds and Bills: 1928–2025" (histretSP.xls). NYU Stern; file dated August 24, 2026. [stern.nyu.edu](https://pages.stern.nyu.edu/~adamodar/pc/datasets/histretSP.xls)
- Dimson, Elroy, Paul Marsh, and Mike Staunton. *UBS Global Investment Returns Yearbook 2026* (press release, 3 March 2026). [ubs.com](https://www.ubs.com/global/en/media/display-page-ndp/en-20260303-global-investment-returns-yearbook-2026.html)
- Morningstar. *2026 Annual US Fund Fee Study* (data to December 31, 2025). [morningstar.com](https://www.morningstar.com/business/insights/research/annual-us-fund-fee-study)
- Ptak, Jeffrey. "The More Investors Traded, the Less Their Average Dollar Made" (summary of *Mind the Gap 2025*). Morningstar, August 13, 2025. [morningstar.com](https://www.morningstar.com/financial-advisors/volatility-bedevils-fund-investors)
- "Does the DALBAR Study Grossly Overstate the Behavior Gap?" Guest post, Kitces.com. [kitces.com](https://www.kitces.com/blog/does-the-dalbar-study-grossly-overstate-the-behavior-gap-guest-post)

### Figure credits

All figures and interactive tools were built for this article. Maya and all scenario inputs are hypothetical. Historical figures use Damodaran's 1928–2025 series. Numbers in the text are computed by the article's verification scripts and checked against the interactive implementation by automated tests.
