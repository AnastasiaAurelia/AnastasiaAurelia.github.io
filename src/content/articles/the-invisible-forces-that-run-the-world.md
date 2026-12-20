## One metaphor, pointed at two centuries of evidence

In 1776, Adam Smith wrote that a person pursuing only their own gain is "led by an invisible hand
to promote an end which was no part of his intention." He used the phrase exactly once in *The
Wealth of Nations*, almost in passing. Two and a half centuries later it is the most quoted four
words in economics, and it has come to mean something Smith never quite said: that markets run
themselves, that prices are simply facts about scarcity and desire, and that asking who is really
in charge of a market is a bit like asking who is in charge of a sunset.

Fifteen economists, writing between 1802 and 1993, keep running into the same wall when they look
closely at an actual market: there is no single invisible hand. There are at least three separate,
nameable mechanisms, each of which can fail in its own well-documented way, and a textbook supply-
and-demand diagram quietly assumes all three are working perfectly. This article names the three,
shows exactly how each one can break, and lets you break them yourself.

<!-- visual:three-layers-diagram -->

The three layers, in the order this article covers them:

1. **Expectations.** Nobody can see the future, and every price is a bet on it.
2. **Institutions.** Before any price is quoted, somebody — a court, a legislature, a village
   assembly — has already decided who is allowed to make a deal, and on what terms.
3. **Power and distribution.** Once the first two layers finish their work, somebody still has to
   win and somebody still has to lose, and economics has a long argument about whether that split
   is part of the market mechanism or something bolted on afterward.

> **How to read this article**
>
> Evidence labels follow the rest of this series: `[CONCEPTUAL]` for an author's argument,
> `[FORMAL MODEL]` for a result that holds inside a stated mathematical model (independently
> verified in Python and TypeScript, with cross-checked parity between the two), `[HISTORICAL
> CASE]` for a documented historical episode an author cites, `[SYNTHESIS]` for this article's own
> interpretation connecting two or more sources. Two of the fifteen source books used in researching
> this article were scanned, not born-digital, and were extracted by optical character recognition;
> this article uses no verbatim quotation from either without checking it directly against the
> original scanned page image first.

## Layer one: nobody can see the future, and prices have to be set anyway

Start with the simplest possible market failure, because it has nothing to do with monopolies,
externalities, or bad regulation. It is just time.

G. L. S. Shackle, writing in 1972, made this the center of his entire critique of mainstream
economics. Standard theory, he argued, treats a decision as choosing the best option from a known
menu. But most economic decisions are not about a known menu — they are about a future nobody can
know, which means every valuation is really an act of imagination. "Valuation is expectation and
expectation is imagination," he wrote `[CONCEPTUAL]`. He called expectations *kaleidic* — like the
pattern in a kaleidoscope, capable of being rearranged completely by a single small twist, rather
than drifting smoothly from one state to the next.

George Katona spent the previous two decades testing a milder version of the same idea with actual
survey data at the University of Michigan, rather than philosophy. People's economic decisions, he
found, split into two kinds: *habitual behavior* ("we do what we did before in a similar
situation") and *genuine decisions*, which require noticing that the situation has actually changed
`[CONCEPTUAL]`. Most of the time, people and firms are not solving an optimization problem — they
are pattern-matching against the recent past, which works fine until the pattern breaks.

Ludwig Lachmann pushed the same logic into the theory of capital itself. A factory, a warehouse, a
piece of specialized machinery — none of these are "capital" in some abstract, interchangeable
sense. Each one is capital only because it fits into somebody's *plan*, and plans are made by
people guessing at a future they cannot see. When the guess turns out wrong, the physical object
does not disappear, but its role in anyone's plan does. "The accumulation of capital always
destroys some capital," Lachmann wrote — not as a paradox, but as a direct consequence of treating
capital as plan-dependent rather than as an interchangeable blob `[CONCEPTUAL]`.

So if nobody can see the future and plans keep breaking, how does anything ever get coordinated at
all? Israel Kirzner's answer, from the opposite side of the same intellectual tradition, is that
the market is not a static thing to be solved — it is a *process*, driven by entrepreneurs who are
simply more *alert* than everyone else to a mispricing that already exists but that nobody has
noticed yet. Kirzner's famous image: a profit opportunity is "a free ten-dollar bill... already
within one's grasp" `[CONCEPTUAL]`. No special skill or investment is required to pick it up — only
the alertness to see it is there. Every entrepreneur who acts on it closes the gap a little, and
the next entrepreneur who comes along finds a smaller gap to exploit.

This sets up the first real disagreement of the article, and it is worth stating plainly rather
than papering over: **Kirzner thinks the market tends to correct itself. Shackle thinks the ground
it stands on keeps shifting too fast for correction to catch up.** Both are serious arguments by
serious economists, and nothing forces you to resolve it before moving on — but you can watch it
play out.

<!-- visual:arbitrage-discovery-game -->

#### Equation 1 — How fast a discovered gap closes

Let $G_t$ be the price gap after round $t$, and let $\alpha \in [0, 1)$ be the *alertness* — the
share of the remaining gap that closes each round, as more alert entrants notice and act on it.
Each round, the gap closes by:

$$
\Delta G_t = \alpha \, G_t, \qquad G_{t+1} = G_t - \Delta G_t
$$

so after $t$ rounds with no shocks (and $\alpha$ fixed throughout), $G_t = G_0 (1-\alpha)^t$: for
any $\alpha$ strictly between 0 and 1, the gap shrinks geometrically, never reaching exactly zero
but getting arbitrarily close. At the boundary $\alpha = 0$ this reduces, exactly and without any
special-casing, to $G_t = G_0$ for every $t$ — the gap simply never closes at all, which is the
real, fully-defined behavior of this equation at that boundary, not a discontinuity to patch over.
If a surprise multiplies the gap by some factor $m$ at round $t^*$ (an unanticipated news event,
in Shackle's language), the path simply restarts from the new, larger $G_{t^*}$ and keeps shrinking
by the same rule from there `[FORMAL MODEL]` (the gap can never go negative, by construction, no
matter how many rounds run).

This recurrence models how fast a price *gap* closes — nothing more. $\Delta G_t$ is the portion
of the gap that closes this round, not a claim about realized entrepreneurial profit: a real
entrepreneur's actual take-home would still need transaction costs, competing entrants bidding the
same gap away, execution risk, and timing subtracted, none of which this equation represents.
Likewise, treat $\alpha = 0$ and $\alpha \to 1$ as *illustrative mathematical limits* of this one
simplified recurrence, not as literal representations of what Shackle, Lachmann, or Kirzner
themselves claimed: none of the three economists proposed this specific geometric formula.
$\alpha = 0$ is a convenient stand-in for Lachmann and Shackle's qualitative claim that plans are
not automatically corrected; $\alpha \to 1$ is a convenient stand-in for Kirzner's qualitative claim
that alert entrepreneurship tends to close gaps quickly. Both are illustrations borrowed to make an
abstract argument concrete, not a mathematization either economist endorsed.

Why does the boundary at $\alpha = 1$ itself matter, and why is it excluded from the model rather
than just allowed? Because $\alpha = 1$ claims that *the entire* remaining gap closes in a single
round, every round — a mathematically tidy but economically meaningless idealization (it would
mean perfect, instantaneous, costless information for everyone, which is
exactly the assumption both Shackle and Kirzner agree is false). Real alertness is always less
than total.

## Layer one, historically: a 1793 bank panic and a 1980s forecasting puzzle

Expectations do not just drift — sometimes they collapse all at once, and when they do, the
textbook remedy can make things worse.

Henry Thornton watched this happen in London in 1793. A wave of country-bank failures triggered a
scramble for Bank of England notes — not because less *real wealth* existed overnight, but because
confidence in paper credit had collapsed, and confidence, Thornton argued, is what makes money
actually circulate. "The same note may either effect ten payments in one day, or one payment in
ten days," he wrote, against Adam Smith's simpler view that the total paper money in an economy
could be treated as equivalent to an identical quantity of gold `[CONCEPTUAL]`. When confidence
collapses, each note changes hands less often — so even a fixed money supply starts behaving like
a smaller one. Contracting the money supply on top of that collapse, Thornton warned, "may even
aggravate" the very shortage of circulating medium that policymakers were trying to relieve
`[CONCEPTUAL]`.

Two centuries later, Karl Brunner and Allan Meltzer pointed to a modern, statistical illustration
of the same underlying problem. Across a set of four forecasters' 1970s–80s U.S. quarterly GNP
forecasts analyzed by the economist Victor Zarnowitz, "the median error for the four forecasters
considered by Zarnowitz, 3%, exceeds the average growth rate of real GNP, 2.4%, for the period"
`[HISTORICAL CASE]` — meaning the typical miss was itself larger than the entire thing being
predicted. That statistic says the errors were large relative to what forecasters were trying to
forecast; it does not, by itself, show that central banks or professional forecasters are worse
(or better) than any particular alternative benchmark or rival model, since no such comparison is
being made here. Brunner and Meltzer's own conclusion from it was narrower and more precise: "these
data give no support to the idea that discretionary policy based on forecasts is likely to increase
stability" `[CONCEPTUAL]`.

Nearly a century and two-thirds after Thornton, writing in 1968 — a quarter-century before Brunner
and Meltzer — the economist Axel Leijonhufvud made a related point about why no central mechanism
actually clears a real market automatically. Standard theory imagines an all-knowing "Walrasian
auctioneer" calling out prices until supply exactly matches demand before any trade happens for
real — but, Leijonhufvud pointed out, no real market has one: "there is no auctioneer. The emperor,
of course, is naked" `[CONCEPTUAL]`. Without that imaginary referee, actual price-setters face
unknown demand curves under genuine uncertainty, which is the same underlying information problem
Thornton and Brunner & Meltzer each describe from their own angle, more than a century and a half
apart from Thornton on one side and a generation apart from Brunner & Meltzer on the other.

<!-- visual:confidence-velocity-simulator -->

#### Equation 2 — Confidence, velocity, and the price level

The quantity-theory identity relates the price level $P$ to the money supply $M$, its velocity of
circulation $V$, and real output $Y$:

$$
P = \frac{M V}{Y}
$$

This article models velocity as a simple, monotone function of a confidence level
$c \in [0, 1]$ — not a claim that velocity is literally linear in any real economy, only the
simplest function consistent with Thornton's own claim that "confidence quickens circulation and
distrust slows it":

$$
V(c) = V_{\min} + (V_{\max} - V_{\min})\, c
$$

At $c = 0$ (total panic), velocity bottoms out at $V_{\min}$ — money is hoarded, not spent. At
$c = 1$ (full confidence), it reaches $V_{\max}$. Holding $M$ and $Y$ fixed, a drop in confidence
alone lowers $P$ — the same money supply supports less nominal activity, which is the liquidity
shortfall Thornton described. **Contracting $M$ at the same moment lowers $P$ further still**
`[FORMAL MODEL]`. This is not a claim that central banks should never ever adjust the money supply
during a panic — it is a precise statement of the one mechanism Thornton was pointing at:
contraction and confidence collapse point the price level in the *same* direction, so doing both
at once compounds the problem rather than offsetting it.

**A scope limit, stated plainly:** $P = MV/Y$ is an *accounting identity* — true by definition of
how $M$, $V$, $Y$, and $P$ are measured — not a causal model of how a real economy behaves. Every
conclusion above holds *conditional on* holding real output $Y$ fixed and on the specific, linear
$V(c)$ function used here, which is explicitly a simplifying illustration, not a claim that
velocity really moves in a straight line with confidence in any actual economy (see the note under
the equation above). In an actual panic, output, money demand, and expectations do not politely
hold still while a central bank decides what to do with $M$ — they can all shift in response to
the same shock that moved confidence in the first place, which is precisely why real monetary
policy is harder than this one-identity illustration can show.

## Layer two: markets run on rules nobody votes on directly

Before a single price is quoted, somebody has already decided who is allowed to show up to the
market, what counts as a legitimate deal, and what happens when a deal is broken. That somebody is
rarely "the market" itself.

John R. Commons built an entire theory of economics around this observation. The basic unit of
economic analysis, he argued, is not the commodity — it is the *transaction*, a legally-structured
transfer of rights between parties who are bound by "working rules" that come from custom, common
law, or statute. Those working rules decide bargaining power long before anyone negotiates a price.
"An institution is merely collective action in control, liberation, and expansion of individual
action," he wrote `[CONCEPTUAL]`. His most concrete illustration is almost jarring in its scale:
when Andrew Carnegie sold his steel interests, the physical assets — mills, ore, equipment — were
worth something like $75 million to rebuild. Carnegie commanded roughly $300 million in bonds for
them. The resulting U.S. Steel Corporation was capitalized at $2 billion against physical assets
Commons estimates at well under $1 billion `[HISTORICAL CASE]`. That difference — hundreds of
millions of dollars — was not a measurement error. It was the market price of something Commons
calls *intangible property*: control, reputation, and bargaining position, none of which show up
if you only count the machines.

Henry Simons argued the state has an active, positive duty here, not merely a passive one.
Classical liberalism, in his reading, is not "do nothing" — it is a specific, demanding program:
enforce real competition, legislate clear and stable monetary rules instead of discretionary
intervention, and use taxation to limit the concentration of economic power, because "the great
enemy of democracy is monopoly, in all its forms: gigantic corporations, trade associations and
other agencies for price control, trade-unions—or, in general, organization and concentration of
power within functional classes" `[CONCEPTUAL]`. A market with no rule-maker, in his account, does
not stay a free market for long — it drifts toward whichever organized group captures the state
first.

<!-- visual:commons-governance-simulator -->

#### Equation 3 — When does outside policing actually help?

Two herders share a pasture. If both restrain their grazing (*cooperate*), each nets $R = 10$. If
both overgraze (*defect*), the pasture degrades and each nets $P = 0$. If one defects while the
other cooperates, the defector nets $T = 11$ and the cooperator is left with $S = -1$ — a textbook
prisoner's dilemma ($T > R > P > S$), where defection is the individually rational choice even
though mutual cooperation would leave everyone better off. This matches the baseline numbers
Elinor Ostrom's own simplest example uses in *Governing the Commons*.

Now add an outside authority that imposes a penalty $k = 2$ on anyone it identifies as a defector,
but catches a TRUE defector only with probability $y$ (the *catch rate*) and — because real
monitoring is imperfect — SEPARATELY, mistakenly penalizes an innocent cooperator with probability
$x$ (the *error rate*). These are two genuinely different penalties, paid by two different people
for two different reasons — one deserved (a real defector gets caught), one a false positive (an
honest cooperator gets flagged anyway) — and the four expected payoffs below keep them apart
throughout:

$$
\pi_{CC} = R - xk \qquad \pi_{DD} = P - yk \qquad \pi_{DC} = T - yk \qquad \pi_{CD} = S - xk
$$

Notice which penalty lands where: cooperators (in $\pi_{CC}$ and $\pi_{CD}$) only ever pay the
*false*-penalty term $xk$ — they are never truly defecting, so they can only be hurt by a mistake.
Defectors (in $\pi_{DD}$ and $\pi_{DC}$) only ever pay the *true*-catch term $yk$ — they can only
be hurt by actually getting caught.

There are properly **three** possible outcomes here, not two, and the exact boundary between them
matters. Defection stops being the dominant strategy once catching real defectors outpaces
mis-punishing cooperators by more than the gap between $T$ and $R$ relative to the penalty:

$$
y - x \;>\; \frac{T - R}{k} = \frac{11 - 10}{2} = 0.5
$$

If $y - x < 0.5$, mutual defection remains the dominant, locked-in outcome. If $y - x > 0.5$,
sanctions flip the equilibrium to mutual cooperation. And if $y - x$ is *exactly* $0.5$ — the
threshold itself, not either side of it — the game is genuinely **indifferent**: neither strategy
strictly dominates, and there is no single, confident prediction to make. Treating that exact
boundary as a tie-break in either direction would overstate what the model actually shows.

This single threshold comparison happens to work because, for this book's own baseline numbers,
$T - R$ and $P - S$ are both exactly 1 — a property of these specific numbers, not a general law
for every prisoner's-dilemma payoff structure. "Perfect detection" ($x=0$, $y=1$, margin $=1.0 >
0.5$) flips the equilibrium to mutual cooperation; "realistic imperfect detection" ($x=0.3$,
$y=0.7$, margin $=0.4 < 0.5$) stays locked at mutual defection.

What does it actually mean for imperfect sanctions to make things "worse"? Not that mutual
defection itself gets a worse payoff than before — defectors are only ever charged the true-catch
term $yk$, which does not change with the error rate at all. What gets worse is the honest
cooperators' own payoff, $\pi_{CC} = R - xk$: every unit of error rate is a direct, pure cost paid
*only* by people who did nothing wrong, with no offsetting benefit, for as long as the equilibrium
stays at mutual defection anyway. An authority that mistakenly punishes cooperators at a high
enough rate, while still not accurately catching enough defectors to flip the equilibrium, delivers
the worst of both outcomes: cooperators are penalized for nothing, and defection is not actually
deterred. Ostrom's actual point was never "ban outside authorities" — it was that policing a
commons is itself a design problem with a real failure mode, which is exactly what the threshold
above makes precise `[FORMAL MODEL]`.

Her own fieldwork gives real institutions that avoid this failure mode without any central
authority at all — though it is worth being precise about what that means: nobody measured a
"catch rate" or "error rate" for these actual villages, so the claim here is qualitative, not a
literal numerical match to the threshold above. In Törbel, Switzerland, a formal commons
association dates to 1483, with a 1517 rule capping how many cows a family could send to the
communal alpine pasture at the number it could feed over winter — a self-enforced rule tying
grazing rights to a resource (hay) that is easy for neighbors to observe `[HISTORICAL CASE]`. In
the Philippine *zanjera* irrigation communities, every ordinary farmer's land is split the same way
as a matter of course — some plots near the head of the canal, where water arrives first, and some
near the tail, where it arrives last, so everyone shares the same risk if water runs short. On top
of that baseline fairness rule, the system sets aside a further batch of plots specifically at the
tail end as payment for the officials who run the system — the worst-watered land in the whole
scheme is handed, on purpose, to the people in charge, giving the people with the most power the
strongest personal reason to make sure water actually reaches the tail `[HISTORICAL CASE]`. Neither
case relies on an outside authority measuring error and catch rates the way the formal game above
does; both instead rely on rules that make monitoring cheap and the incentive to follow them
largely self-enforcing, which sidesteps the imperfect-detection problem rather than solving it
numerically. Neither case needed Simons's state or Commons's courts; both needed rules that fit
local conditions precisely enough that members found it in their own interest to follow them.

## Layer three: once the rules are set, somebody still has to win

Suppose expectations settle down and the institutions are fixed. Is the outcome now simply
"efficient," full stop? This is where the fifteen books split most sharply.

Vilfredo Pareto's answer, which gives the whole field of welfare economics its vocabulary, is a
careful *yes, but*: economics can identify when an allocation is efficient — no one can be made
better off without making someone else worse off — completely independently of whether it is fair.
"In this book, I am not trying to convince anybody; I am looking for the uniformities in the
phenomena," he wrote, framing economics as a positive, not a normative, science `[CONCEPTUAL]`. The
crucial, and genuinely radical, implication is that an allocation can be "efficient" at *any*
starting distribution of wealth, however unequal — efficiency and fairness are logically separate
questions, and Pareto deliberately hands the second one to sociology, not economics.

Commons's answer, from the opposite direction, is: *no, because the rules that produced the
starting distribution are themselves part of economics.* If bargaining power comes from working
rules (layer two), then calling the resulting split "efficient, full stop" quietly smuggles the
rules' fairness into the answer without examining it.

<!-- visual:edgeworth-efficiency-distribution-explorer -->

#### Equation 4 — The contract curve

Give person A a utility function $U_A = x_A^{\,a}\, y_A^{\,1-a}$ and person B
$U_B = x_B^{\,b}\, y_B^{\,1-b}$ over two goods $x$ and $y$ (the standard Cobb-Douglas form). The
marginal rate of substitution — how much $y$ a person would give up for one more unit of $x$ while
staying equally happy — is:

$$
\text{MRS}_A = \frac{a}{1-a} \cdot \frac{y_A}{x_A}
$$

At an *interior* allocation — where both people hold a strictly positive amount of both goods,
which is the only case this section's model covers — Pareto efficiency holds exactly when both
people's MRS are equal: if they differ, both sides can still find a trade that helps one without
hurting the other, which by definition means the allocation was not yet efficient. (A *boundary*
allocation, where someone holds zero of a good, needs a different, one-sided inequality test
instead — see the note below the derivation for why this model does not cover that case.) Solving
$\text{MRS}_A = \text{MRS}_B$ for $y_A$ given the
total endowment $(X, Y)$ and a chosen $x_A$, with $A = a/(1-a)$, $B = b/(1-b)$, and $k = B/A$:

$$
y_A = \frac{k\, x_A\, Y}{(X - x_A) + k\, x_A}
$$

This traces one continuous curve through the box — every point on it is efficient; none of them is
more "correct" than another on efficiency grounds alone, which is precisely Pareto's own position
and precisely what Commons objects to `[FORMAL MODEL]`.

Two scope limits worth stating directly. First, MRS equality is the right efficiency test only at
an *interior* point — where both people hold a strictly positive amount of both goods. At a
*boundary* allocation (someone holds zero of one good), the right test is a one-sided inequality
instead, not an equality; this article's explorer only plots interior points for exactly that
reason. Second, and more important: "efficient" here is a narrow, technical claim — no trade exists
that would help one person without hurting the other — and nothing more. It does not mean "fair,"
it does not mean "earned," and it does not mean the starting endowment that put each person at
their particular spot on this curve was itself justly arrived at. Pareto's own method treats that
second question as outside economics; Commons, Malthus, Harvey, and Emmanuel each argue, in their
own four separate ways below, that it cannot be cleanly separated.

Thomas Robert Malthus gives this tension a distribution-shaped, demand-side twist from a different
angle entirely, writing in 1820. Growth, he argued, is not automatic just because production
*could* expand — a society also needs enough "effectual demand" to actually buy everything it can
produce, and that requires some people who consume without directly producing: "it is necessary
that a country with great powers of production should possess a body of consumers who are not
themselves engaged in production" `[CONCEPTUAL]`. He meant, bluntly, landlords — an early and
explicit argument that a specific, unequal distribution of income is not a regrettable side effect
of the market but one of its functional requirements. Malthus himself concedes the theory cannot
say how large that class should be; political economy's own resources, he admits, "are unequal to
determine" the right proportion `[CONCEPTUAL]` — a rare moment of a classical economist naming the
exact limit of his own model.

## Crossing borders: the same three layers, between countries

The three layers do not stop at a national border — they just get an extra variable: which
country's institutions, and which country's workers, are mobile.

William Stanley Jevons supplied the marginal-utility machinery the whole field eventually built on,
arguing in 1871 against the then-dominant labour theory of value: "value depends entirely upon
utility... Prevailing opinions make labour rather than utility the origin of value" `[CONCEPTUAL]`.
David Ricardo, writing half a century earlier, had already shown — with a now-famous worked
example — that two countries can both gain from trade even if one is worse at producing
*everything*, so long as each specializes in whatever it is *relatively* less bad at.

#### Equation 5a — Ricardo's own numbers

Portugal needs 80 labor-hours to make a unit of wine and 90 to make a unit of cloth. England needs
120 hours for wine and 100 for cloth. Before specializing, producing one unit of each good in each
country costs $80+90+120+100 = 390$ hours total. Portugal's opportunity cost of wine (in cloth,
$80/90 \approx 0.89$) is lower than England's ($120/100 = 1.2$), so Portugal should specialize in
wine and England in cloth. After specializing, the same four units of output cost only
$2(80) + 2(100) = 360$ hours — **30 hours saved, with no new technology, no new resources, just a
reallocation of who makes what** `[FORMAL MODEL]`. This reallocation is feasible using each
country's own original labor supply alone: Portugal's two units of wine take $2(80) = 160$ hours,
within the $80+90 = 170$ hours it devoted to both goods before specializing, and England's two
units of cloth take $2(100) = 200$ hours, within the $120+100 = 220$ hours it devoted to both goods
before — specialization never requires either country to work more hours than it already had,
only to redirect them.

Arghiri Emmanuel's 1969 book takes Ricardo's own arithmetic and asks a question Ricardo's version
does not address: what if wages are not equalized across the two countries, even after trade opens
up? Capital, Emmanuel observes, moves freely across borders chasing the best return, so profit
rates tend to equalize internationally. Labor does not move nearly as freely — wages stay set by
local, "institutional" factors (unions, subsistence norms, national borders) rather than by any
single international labor market. His conclusion: unequal exchange, he writes, "is the elementary
transfer mechanism, and that, as such, it enables the advanced countries to begin and regularly to
give new impetus to that unevenness of development" `[CONCEPTUAL]`. He is candid that this is a
modeling choice, not a proof: "I am aware that my definition is a question-begging one. It treats
wages as the independent variable of the system" `[CONCEPTUAL]`.

<!-- visual:trade-wage-simulator -->

#### Equation 5b — Wages as an independent variable

**A scope limit, stated up front:** what follows is a deliberately SIMPLIFIED, single-equation
illustration inspired by Emmanuel's qualitative mechanism — not a reproduction of his complete
unequal-exchange theory, which is a multi-sector, multi-commodity argument with its own treatment
of the classical "transformation problem" (converting labor values into prices of production).
This illustration isolates exactly one feature of Emmanuel's argument — wages that do not have to
equalize across countries — and simplifies everything else to make that one mechanism visible in
one line of algebra. In particular, it assumes an **equal markup over wage cost** in both
countries, which is a different, simpler assumption than the classical "equal rate of return on
invested capital" that actually drives Marx's and Emmanuel's own transformation-problem reasoning —
useful for intuition, not identical to it.

If the markup $\rho$ over wage cost is assumed identical in both countries, the market price of a
good made with $h$ labor-hours at wage $w$ becomes:

$$
\text{price} = w \cdot h \cdot (1 + \rho)
$$

For country A's good (made with $h_1$ hours at wage $w_A$) against country B's good (made with
$h_2$ hours at wage $w_B$), the market exchange ratio is $\dfrac{w_A h_1 (1+\rho)}{w_B h_2
(1+\rho)} = \dfrac{w_A h_1}{w_B h_2}$ — the markup cancels out entirely, leaving the ratio of
*wage-weighted* labor costs. Compare that to what the ratio would be if wages were equal in both
countries ($h_1/h_2$, pure embodied labor time): the ratio of these two ratios is exactly $w_A/w_B$.
**If country A's wage is higher, its good trades for more of country B's good than embodied labor
time alone would justify — by precisely the wage ratio itself** `[FORMAL MODEL]`.

Several distinct questions have come up in this section, and it matters that this one equation does
not answer all of them. *Feasible production and specialization* — which good each country should
make, given the four labor-hour numbers — is settled by comparative advantage alone (Equation 5a,
needing no wage assumption at all). *Aggregate production-cost savings* — the 30 real labor-hours
freed up by specializing — is likewise fixed once those same four numbers and the specified
production quantities are given (also Equation 5a); it is a statement about hours, not about who
ends up with them. *Mutually beneficial terms of trade* is a range, not a single number: any
exchange ratio **strictly between** the two countries' own autarky opportunity costs ($0.89$ to
$1.2$ units of cloth per unit of wine, from Equation 5a's own numbers) leaves both countries
strictly better off than not trading at all. At either endpoint itself, the country whose own
opportunity cost equals that endpoint is merely indifferent between trading and not trading, while
the other country still strictly gains — comparative advantage alone does not pin down exactly
where in that open range the real terms of trade land. Equation 5b speaks only to this last, narrower point: it is an
*illustrative wage-weighted relative price*, not a determination of *country-specific gains from
trade* in actual labor-hours. It shows how a wage gap can shift the market exchange ratio away from
the pure-embodied-labor benchmark — a real, if simplified, effect on relative prices — but
converting that price shift into "who captures how much of the 30 hours" would need a full
general-equilibrium trade model this illustration does not attempt. Equal wages are simply the
boundary at which THIS simplified equation's own wage-driven term happens to vanish, not a hidden
requirement buried inside Ricardo's 1817 theory — Ricardo's own arithmetic above needs no wage
assumption whatsoever, and the two equations are better read as answering different questions than
as one being "nested inside" the other.

David Harvey's account of twentieth-century capitalism describes, at a larger scale, what happens
when a country facing exactly this kind of pressure tries to escape it by exporting capital
abroad rather than raising wages or redesigning institutions at home — what he calls the *spatial
fix*. It works, for a while. Then the region that absorbed the capital overaccumulates in its own
right and starts competing on the same terms, so "uneven geographical development and expansion
cannot possibly cure the internal contradictions to which capitalism is heir. The problems of
capitalism cannot, therefore, be resolved through the instant magic of some 'spatial fix'"
`[CONCEPTUAL]`. Harvey and Emmanuel are describing the same underlying pressure — surplus capital
and unequal wages looking for somewhere to land — from two different theoretical traditions that
rarely cite each other.

## What five models can show, and what they can't

Five formal models ran through this article. It's worth being precise, in one place, about what
kind of claim each one actually is — because "illustrative functional form," "a result that holds
inside a stated theoretical model," "a documented historical statistic," and "a real-world causal
explanation" are four different kinds of claim, and this article has used all four without always
flagging which was which.

- The **arbitrage model** (Equation 1) is an illustrative functional form: a geometric recurrence
  chosen because it is simple and has the right qualitative shape, not because Kirzner, Lachmann,
  or Shackle proposed this specific equation. $\Delta G_t$ is the price gap that closes each round,
  not a forecast of real trading profit.
- The **confidence/velocity model** (Equation 2) is an accounting identity ($P = MV/Y$) combined
  with one assumed, simplified functional form for velocity — a theoretical result that holds
  *inside* that stated model, conditional on holding real output fixed, not a causal account of
  what actually happens to output, money demand, and expectations together during a real panic.
- The **commons sanctioning model** (Equation 3) is a genuine theoretical result: given the stated
  payoff structure, the threshold that flips the equilibrium is an exact, derived fact about that
  game. It is not, by itself, evidence that any specific real institution sits on one side of that
  threshold — Ostrom's own field cases are separate, qualitative historical evidence, not
  numerical confirmations of this particular game's parameters.
- The **Edgeworth-box model** (Equation 4) is a textbook theoretical result (Cobb-Douglas
  preferences, interior allocations only) illustrating a genuine logical point — that efficiency
  and fairness are separable *as questions*, whatever one thinks of Pareto's choice to separate
  them *as a method*.
- The **trade/wage model** (Equations 5a-5b) splits into a non-negotiable arithmetic fact (the
  390-to-360-hour saving, which only needs the four labor-hour numbers and no further assumptions)
  and a deliberately simplified illustration of one mechanism from a much larger theory (the
  wage-markup distortion), which should not be mistaken for a complete model of Emmanuel's actual
  argument.

None of these five models is, or claims to be, a real-world causal explanation on its own — each
one isolates a single mechanism by holding everything else fixed, which is exactly what makes the
mechanism visible and exactly why none of them is a complete account of how a real economy, panic,
commons, trade relationship, or distribution of wealth actually behaves. The historical cases in
this article (the 1793 panic, the Carnegie/U.S. Steel capitalization gap, Törbel, the zanjeras, the
Brunner-Meltzer forecast-error statistic) are a different kind of evidence again: documented facts
an author cites, not confirmations that a specific formal model's parameters match the real event
numerically.

## So who actually runs the world?

Not one invisible hand. At least three visible-once-you-look mechanisms, each with its own
documented failure mode, that interact constantly: a confidence collapse (layer one) can make a bad
institutional design (layer two) worse, because panicked actors are exactly the ones least able to
absorb a policy mistake; an institutional choice about who can bargain (layer two) is also always a
distributive choice (layer three), whether or not anyone admits it; and the distributive outcome
feeds back into expectations (layer one), because people's beliefs about what they can plausibly
get shape what they bother asking for.

Two real, unresolved disagreements run through all of this, and this article has deliberately not
tried to settle either of them:

- **Does the market tend to correct its own mistakes, or does the ground keep shifting faster than
  correction can work?** Kirzner says yes, eventually, through entrepreneurial alertness. Shackle
  and Lachmann say the underlying expectations are too unstable to guarantee it.
- **Is the distribution of wealth a separate question from whether a market is "efficient," or is
  it part of the same mechanism?** Pareto says separate, explicitly, as a matter of method. Commons,
  Malthus, Harvey, and Emmanuel each say — for four different reasons, spanning two centuries and
  three continents — that it is not.

Neither disagreement has a textbook answer, because both are still live arguments among serious
economists. What the fifteen books agree on, underneath their disagreements, is harder to miss once
you have seen all three layers named: a price is never just a number. It is the visible residue of
a belief about the future, a set of rules somebody wrote, and a fight over who gets what — compressed
into something that looks, from a distance, like a simple fact.

---

### Sources

All fifteen researched books are cited directly in the text above. In original-publication order:
Henry Thornton, *An Enquiry into the Nature and Effects of the Paper Credit of Great Britain*
(1802, ed. F. A. Hayek). Thomas Robert Malthus, *Principles of Political Economy* (1st ed. 1820,
2nd ed. 1836). William Stanley Jevons, *The Theory of Political Economy* (1871). Vilfredo Pareto,
*Manual of Political Economy* (Italian ed. 1906, French ed. 1909; cited from the Variorum
Translation and Critical Edition). John R. Commons, *Institutional Economics, Vol. 2* (1934). Henry
Simons, *Economic Policy for a Free Society* (1948). George Katona, *Psychological Analysis of
Economic Behavior* (1951). Ludwig Lachmann, *Capital and Its Structure* (1956). Axel Leijonhufvud,
*On Keynesian Economics and the Economics of Keynes* (1968). Arghiri Emmanuel, *Unequal Exchange: A
Study of the Imperialism of Trade* (1969, trans., with comments by Charles Bettelheim). G. L. S.
Shackle, *Epistemics and Economics* (1972). Israel Kirzner, *Competition and Entrepreneurship*
(1973). David Harvey, *The Limits to Capital* (1st ed. 1982, Basil Blackwell). Elinor Ostrom,
*Governing the Commons: The Evolution of Institutions for Collective Action* (1990). Karl Brunner &
Allan Meltzer, *Money and the Economy: Issues in Monetary Analysis* (Cambridge UP, 1993; based on
the Raffaele Mattioli Lectures delivered in Milan, November 1987) — the specific forecast-error
statistic cited above (3% vs. 2.4%) is itself drawn from the book's own citation of Victor
Zarnowitz, "The Record and Improvability of Economic Forecasting," *Economic Forecasts* 3 (December
1986): 22-30.
