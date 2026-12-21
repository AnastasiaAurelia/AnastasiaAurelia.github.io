## A company that makes nothing

In 1970 the economist Eleanor Hadley, who had worked on the American occupation's programme to break up Japan's
great business combines, published a careful definition of the institution at their centre. A holding company,
she wrote, is "a corporation which exists not for the production of goods and services but to control other
corporations" (Hadley 1970, *Antitrust in Japan*, ch. 2). It makes nothing, sells nothing and employs few people.
Its assets are shares in other companies, and its product is control.

Hadley then explained why such a thing is valuable to the people who own it. Whether one speaks of the holding
company or of the larger group it commands, "he is speaking of a business arrangement for amplifying the power of
capital." The mechanism was, she said, "of course quite simple":

> Inasmuch as a corporation can be controlled through 51 percent of its stock, a holding company can be used to
> control companies roughly twice the holding company's size, and these in turn can be used to control others
> twice their size, and so on.

This article is about that "and so on". It draws on nine sources: histories of Japan's pre-war *zaibatsu* and
post-war *keiretsu*, a study of Korea's *chaebol*, a political economy of Latin America's family business groups,
a biography of Hong Kong's Li Ka-shing, a game-theoretic study of zaibatsu investment, and two books about Berkshire
Hathaway. Their settings could hardly differ more. The structures they describe are built from the same three
separations, each with its own arithmetic:

- **Control is separated from ownership.** A chain of companies lets an owner direct far more capital than they own. Control multiplies down the chain; ownership divides.
- **Cash is separated from its owners.** Profits earned at the bottom of a chain can be kept, moved and reinvested inside it, sometimes with tax paid later rather than now, before any of them reach the people at the top.
- **Risk is separated between companies.** Each company is a separate legal person, so a failure in one need not automatically sink the others. That protection is limited, and someone else pays for it.

The thesis is this:

> The wealthy own companies that own companies because a chain of ownership is a lever. It lets a small amount of
> capital command a large economic structure. Like every lever it is neutral about direction. The same wedge
> between control and ownership that lets a capable owner move capital to its best use also lets a self-interested
> owner move value away from other shareholders. That is why outside investors charge for it, and why governments
> have at times broken such structures up. Holding companies do not abolish tax or risk. They change who decides,
> who waits and who bears the loss.

<!-- visual:holding-pyramid-diagram -->

Two warnings before the mathematics. First, the models in this article are either identities (true by the
definitions of ownership and accounting) or deliberately simple illustrations. Each section says which. Second,
company law and tax law differ sharply between countries and change over time. Where a legal or tax point
matters, the article names the jurisdiction and date. Nothing here is legal or tax advice. Lawful tax planning,
which arranges affairs within the rules, is a different thing from tax evasion, which breaks them, and no structure
in this article turns the second into the first.

## Part I — What a holding company is

Hadley's vocabulary is precise and worth keeping. A *combine* is "a complex of corporations displaying unified
business strategy arising primarily out of an ownership base". Its head organ is likely to be a holding company. If
the holding company is "pure", it only holds stock; otherwise it holds stock and runs some operations of its own. The
word *zaibatsu*, by contrast, "is a political expression referring to the estate of wealth", the family fortune that
the combine produced, and by extension the combine itself.

The historian Hidemasa Morikawa, whose *A History of Top Management in Japan* (2001) is another source here, defines a
zaibatsu more narrowly as "a multidimensional business group that has developed under the exclusive ownership and
control of its founder or his family." The two definitions point at the same fact. These were *family* structures, and
the holding company was the device that let one family's capital steer a whole industrial economy. By Hadley's account,
the top names in market after market (banking, coal, shipbuilding, electrical equipment, trading) were the same three:
Mitsui, Mitsubishi and Sumitomo. "Through top-holding companies, operations in markets as diverse as banking, coal
mining, shipbuilding, electrical equipment, trading, were integrated into single wholes."

The same pattern recurs across the source collection, with local variations. Steers, Shin and Ungson, writing on Korea
in 1989, observe that "Unlike their Japanese counterparts, most Korean companies are controlled by families through
stock ownership" (Steers, Shin and Ungson 1989, *The Chaebol*). Ben Ross Schneider reports that in the 2000s "more than
90 percent of the 32 largest business groups in Latin America were controlled by families" (Schneider 2013,
*Hierarchical Capitalism in Latin America*). Anthony Chan describes Li Ka-shing's empire in Hong Kong with a single image:
"At the apex of Li Ka-shing's empire stood the holding company of Cheung Kong" (Chan 1996, *Li Ka-shing*).

Why build the structure? The rest of this article takes the three separations in turn.

## Part II — The lever on control

### Two numbers for every chain

Take a chain of companies. The owner at the top holds a fraction $a_1$ of company 1, company 1 holds $a_2$ of company 2,
and so on down to the operating company at the bottom. Two different numbers describe the owner's position, and the
whole subject turns on the difference between them.

The first is the owner's **cash-flow right**: the share of the bottom company's profits that ultimately belongs to
the owner. Each link passes on only its own fraction, so the fractions multiply:

$$
c = a_1 \times a_2 \times \cdots \times a_n = \prod_{k=1}^{n} a_k. \qquad \text{(Equation 1)}
$$

The second is the owner's **control**. Votes do not multiply. A company that holds a majority of the next company's
votes controls it completely, whatever fraction of *its own* shares belongs to outsiders. A common convention measures
the control of a chain by its weakest link:

$$
v = \min_k \, a_k. \qquad \text{(Equation 2)}
$$

The ratio $v/c$ is the **wedge** between control and ownership, and $1/c$ is the **control leverage**: the value of the
bottom company the owner directs for each unit of value they actually own in it. Equation 1 is an identity of ownership.
Equation 2 is a convention. Real control depends on how dispersed the other shareholders are, on voting agreements and on
law, and it never rested on shares alone. Hadley lists what held a zaibatsu together: "Ownership, personnel, credit,
centralized buying and selling, and the inculcation of feudal-like loyalty on the part of officers and employees to the
business families at the top". The top-holding company appointed the officers of its subsidiaries, the group bank
supplied their credit and the group trading company handled their purchases and sales. A subsidiary could not easily
defy a parent that controlled its managers, its loans and its customers, whatever the share register said, and
Hadley states the consequence plainly: "Companies of a combine or zaibatsu were not operated for their individual
advantage but collectively for the advantage of the top-holding company." The chaebol worked the same way; Steers, Shin
and Ungson point to "the ease and frequency with which chairmen move personnel around within and across the various
group companies". Votes were
also pooled. At the end of the war, by Hadley's tables, the Mitsubishi top-holding company held between 7 and 65 percent
of its key subsidiaries, the family between zero and 14 percent and other group companies between zero and 80 percent.
Control came from the *sum* of aligned blocks, which the weakest-link measure understates: a subsidiary 30 percent owned
by the top-holding company and 25 percent by sister companies is under the group's majority control.

### Hadley's doubling, worked out

Apply Hadley's rule of 51 percent at every level. One level lets the owner control a company about 1.96 times the size
of the capital they put into it. With three levels the owner's cash-flow right in the bottom company is
$0.51^3 \approx 13.3\%$, and the control leverage is about 7.5. With five levels the cash-flow right falls to about 3.5
percent, while control, link by link, never drops below a majority.

That is the "and so on". Each extra layer divides ownership again without dividing control at all. Hadley is careful
to add that the zaibatsu families did not at first use the rule at their core. Until nearly the 1930s they "insisted
the key subsidiaries be held at close to 100 percent", by the top-holding company alone or together with direct family
investments and some cross-ties, while "the network of subsidiaries of the core companies and subsidiaries that were not
core companies was held at much lower ownership levels, exemplifying control from a partial ownership base." The
doubling rule was used at the edges. War-time expansion then made family capital "manifestly insufficient. Outside
capital had to be admitted", and by 1945 the core itself was held through partial stakes, as the figures above show.
The lever was not the families' first choice. It was what let them keep control when they ran out of money.

Each extra layer multiplies the owner's cash-flow right by 0.51 and roughly doubles the control leverage, while control
stays at a majority:

| Layers of 51% holdings | Owner's share of the bottom company's profits | Value controlled per unit owned |
|---|---|---|
| 1 | 51.0% | 1.96 |
| 2 | 26.0% | 3.84 |
| 3 | 13.3% | 7.54 |
| 4 | 6.8% | 14.78 |
| 5 | 3.5% | 28.98 |

The growth is geometric. Each layer roughly doubles the leverage, which is Hadley's "twice the holding company's size ... and so on" written out.

### A real chain: Kokudo and Seibu

Morikawa gives a chain with real numbers, as he reports them; Kokudo itself disclosed almost nothing about its finances.
Its shape also shows how law moulds these structures. Japanese antimonopoly law barred companies whose main purpose was
holding stock, so Kokudo also ran resorts, golf courses and hotels, in Morikawa's reading partly to meet "the
antimonopoly requirements set out by law".
When Kokudo, the family's stockholding company, was led by Yoshiaki Tsutsumi,
"40 percent of its stock was under Tsutumi's control" (the book's spelling). Kokudo in turn "held 48.7 percent of the Seibu Railways stock, and 100 percent of
the Prince Hotels and the Seibu Lions". "Seibu Railways also held a 100 percent share in its subsidiary" companies.

Follow profit from one of those wholly owned railway subsidiaries up to Tsutsumi. By Equation 1, his cash-flow right is

$$
c = 0.40 \times 0.487 \times 1.0 \approx 19.5\%,
$$

while the weakest link of control is 40 percent. The wedge is about 2.05, and the control leverage about 5.1: for every
unit of the subsidiary's value that is economically his, he directs about five. Note something else. Neither of the
first two links is a majority. Control at Kokudo and at Seibu Railways rested on *large minority* stakes, which work when
the remaining shares are scattered among many small holders who do not coordinate.

Li Ka-shing's control of Hutchison Whampoa rested on the same principle. Chan records that the Hongkong Bank reduced its
holding in Hutchison "to 22 percent —the same controlling 22 percent that would eventually become Li Ka-shing's." A
22.4 percent stake, through Cheung Kong, controlled one of Hong Kong's largest companies, a control leverage of about 4.5
before counting Li's own fraction of Cheung Kong (which had floated 25 percent of its shares in 1972). By the 1990s
Cheung Kong's stake had risen to 39.6 percent.

### Votes without capital

A chain is not the only way to separate votes from money. Schneider describes a simpler device used in Brazil: "firms
could issue two-thirds of their shares as nonvoting, so business groups could control 50 percent of voting shares with
only 17 percent of the firm's total capital". The arithmetic is one line. If voting shares are a fraction $s$ of capital,
holding a fraction $q$ of the votes costs

$$
\text{capital needed} = q \times s = 0.5 \times \tfrac{1}{3} \approx 16.7\%. \qquad \text{(Equation 3)}
$$

Combine non-voting shares with a chain, and every link can be bought at a third of the price. Schneider's summary of what
researchers find, once they unpick such arrangements, is blunt: "studies that unravel these complex structures invariably
find in the end a single controlling shareholder, family, or controlling bloc."

The same device sits at the top of Berkshire Hathaway, the article's example of a holding company *without* a large
wedge below it. *Margin of Trust* notes that Class A shares "have one vote per share and an equivalent claim to the
economic interest", while Class B shares have "1/10,000 of that voting power and 1/1,500 of that economic interest". Per
unit of economic interest, a B share therefore carries $\tfrac{1/10{,}000}{1/1{,}500} = 0.15$ of an A share's vote. If
A shares hold a fraction $\alpha$ of the economic interest, they hold a fraction
$\alpha/\bigl(\alpha + 0.15(1-\alpha)\bigr)$ of the votes. With an illustrative $\alpha$ of one half, that is about
87 percent of the votes for half of the economic interest.

<!-- visual:kokudo-seibu-chain -->

In the calculator, start from the Kokudo preset and lower any single link. Cash-flow rights fall in proportion while
control does not change until that link becomes the weakest. Then add a fourth link at 100 percent: nothing changes,
because full ownership passes everything through. The model treats a 40 percent stake as conferring control. Whether it
really does depends on how scattered the other 60 percent is, which no formula can settle.

<!-- visual:ownership-chain-explorer -->

## Part III — Following the money upward

### Dividends leak at every level

Control flows down a chain. Cash has to flow up, and it does so only when each company pays a dividend. At each level
some of the cash leaks out: to the other shareholders of that company, to tax on the dividend if the jurisdiction
charges one, and above all to *retention*, the profit each company keeps rather than pays out.

The model is an accounting identity, applied layer by layer from the bottom. The operating company earns profit $\pi$
and pays out a fraction $p_0$. Each holding company receives its share of the dividend below, pays any tax $t_k$ on it,
and pays out a fraction $p_k$ of what remains. The owner finally pays personal tax $t_P$. Every unit of the original
profit ends in exactly one of four places: the owner's pocket, other shareholders' pockets, a tax authority, or
retained inside some company in the group. The verification tests check that the four always sum to the profit.

### The Kokudo chain with illustrative payouts

Take the Seibu subsidiary earning 100. Suppose (illustratively) that it and Seibu Railways each pay out half their
profit, that Kokudo pays out everything it receives, that no tax is charged on dividends between companies, and that
the owner pays 20 percent personal tax.

- The subsidiary pays 50 to Seibu Railways and keeps 50.
- Seibu Railways keeps 25 and pays 25, of which Kokudo receives 48.7 percent.
- Kokudo passes its receipt on. The owner's 40 percent, after tax, comes to about 3.90.

Of 100 of profit, the owner receives about 3.90 in cash this year. Had he owned his 19.5 percent cash-flow right
*directly*, with the same payout at the bottom, he would have received about 7.79. In the chain, minority shareholders at
the two intermediate levels collect about 20.13 between them. The key number is the 75 retained *inside* the group,
50 at the bottom and 25 in the middle. The owner has an economic claim to only 19.5 percent of that money, yet he
decides what happens to all of it.

That asymmetry is the economic core of a business group. Retained earnings are the cheapest finance a company has: no
bank, no new shareholders, no negotiation. A controlling owner at the top of a chain commands the retained earnings of
every company below, and most of that money belongs to other people.

If each holding company had to pay 10 percent tax on the dividends it receives, the owner's cash would fall to about 3.16.
If every company paid out everything, the owner would receive about 15.58, his full 19.5 percent less personal tax. The
calculator below lets you change each layer.

<!-- visual:dividend-flow-simulator -->

### A note on tax between companies

Whether dividends between companies are taxed is purely a question of national law, and the answer varies. To give one
concrete, checked example, take United States federal law as of December 2026. Under 26 U.S.C. §243, a *corporation* that
receives a dividend from another *domestic* corporation may deduct part of it from its taxable income: 50 percent in
general, 65 percent if it owns at least 20 percent of the payer by vote and value, and 100 percent for "qualifying
dividends" between members of the same affiliated group (broadly, 80 percent ownership by vote and value), provided both
companies are members of the group on the day the dividend is received. No group election is required for the 100
percent tier; the election the statute once required was removed in 1990. The 50 and 65 percent tiers were 70 and 80
percent before the 2017 tax act, for tax years beginning before 2018. The deduction is available to a C corporation,
the kind taxed on its own income; an S corporation computes its income like an individual and has none.

Even this one rule has conditions that matter. Under 26 U.S.C. §246(c), no deduction is allowed for a dividend on stock
held for 45 days or less during the 91-day period beginning 45 days before the ex-dividend date (90 days in 181 for
certain preferred stock), and holding periods do not count while the risk of loss is hedged away, so a company cannot buy
shares just before a dividend and sell just after. Under §246(b), the 65 and 50 percent deductions together may not
exceed 65 and then 50 percent of the recipient's taxable income computed without them, except in a year with a net
operating loss. Under §246A, the 50 and 65 percent deductions shrink for *portfolio* stock bought with borrowed money;
portfolio stock means, broadly, a stake below 50 percent by vote and value, so the controlling stakes this article is
about, and qualifying dividends, fall outside that rule. Dividends from foreign corporations fall under different
provisions altogether, and groups that file consolidated returns follow their own rules.
The deduction also helps only the *receiving corporation*. When the money finally reaches a person, as in the owner's 20
percent tax in the Kokudo example, it is taxed under the individual rules.

That is the context in which *Margin of Trust* (2020) states of Berkshire Hathaway that "Cash-transferring subsidiaries
distribute cash to Berkshire without triggering any income tax consequences". It describes a group of largely wholly
owned American subsidiaries under American law. It is not a general property of holding companies. A partly owned
subsidiary, a foreign one, or shares held briefly or with borrowed money would be treated differently. The calculators'
default of no tax between layers is an assumption for illustration, not a statement of any country's rules.

United States law also anticipates the most obvious use of a holding company by a wealthy family: keeping profits inside
a corporation so that the owners are not taxed on dividends. A corporation "formed or availed of for the purpose of
avoiding the income tax with respect to its shareholders" by letting earnings accumulate beyond the reasonable needs of
its business can owe an accumulated-earnings tax of 20 percent of the accumulated income (26 U.S.C. §531–532). A closely
held company whose income is mainly passive, such as dividends, interest and rents, can owe a personal-holding-company
tax of 20 percent of its undistributed income (§541). A holding company that exists only to hold a family's investments
is the case these rules were written for.

## Part IV — The wedge's dark side

### Moving value along the chain

If the owner of a chain receives only 19.5 percent of a bottom company's profits but 40 percent of the top company's,
then every unit of value that moves *up* the chain, from the bottom company to the top one, is worth more to the owner
than it was where it started. Economists call this *tunnelling*: transferring value between companies in a group on
non-market terms, through an intragroup sale priced too low, a loan on generous terms or a fee for services.

The arithmetic is another identity. Let a transfer $T$ leave a company where the controller's cash-flow share is
$c_{\text{low}}$ and arrive at one where it is $c_{\text{high}}$, losing a fraction $\delta$ in the process (inefficiency,
fees, distortion). The controller's gain is

$$
G = T\bigl[(1-\delta)\,c_{\text{high}} - c_{\text{low}}\bigr], \qquad \text{(Equation 4)}
$$

which is positive exactly when $\delta < 1 - c_{\text{low}}/c_{\text{high}}$. At equality the controller is
indifferent. The outside owners whose claims run through the source company, at every level of the chain above it, lose
$T(1-c_{\text{low}})$; the outside owners of the destination company gain $T(1-\delta)(1-c_{\text{high}})$.

Use the Kokudo shares: $c_{\text{low}} = 19.48\%$, $c_{\text{high}} = 40\%$. Moving 100 of value up the chain without loss
gains the controller about 20.52. Even if 20 of the 100 is destroyed in the process, the controller still gains about
12.52. Outside owners whose claims run through the source company lose about 80.52, and Kokudo's own outside
shareholders recover 48 of that at the destination. Outsiders as a whole lose 32.52, which is exactly the controller's
gain of 12.52 plus the 20 destroyed. The transfer stays profitable for the controller until more than about 51.3 percent
of the value is destroyed. A transfer that destroys value overall can still
make the person who decides on it richer. That is the precise meaning of the wedge.

This is a model of an *incentive*, not an accusation. Nothing in the source collection alleges that Tsutsumi, Li or any
other person named here tunnelled value, and the example uses their published shareholdings only because they are
real numbers.

The controller's gain falls steadily as more of the transferred value is destroyed, but it stays positive far longer than
an outside observer might expect (transfer of 100, Kokudo stakes):

| Share of value destroyed in the transfer | Controller's gain |
|---|---|
| 0% | 20.52 |
| 20% | 12.52 |
| 40% | 4.52 |
| 60% | −3.48 |

In the calculator, set the two cash-flow shares equal and the gain disappears at any destruction rate. The wedge, not
the transfer, creates the incentive. The model cannot show whether such transfers happen. That depends on law,
auditors, minority-shareholder rights and reputation, which is exactly what the control premia below measure indirectly.

<!-- visual:tunneling-incentive-calculator -->

### Investors know, and charge

Outside investors understand this arithmetic, which is why control commands a large premium where minority protection is
weak.
Schneider puts the mechanism plainly: "Diversification raises information costs to outside investors, and the resulting
organizational complexity increases opportunities for majority shareholders to expropriate them." He also reports a
striking set of figures from a 2007 World Bank study, the premium paid for shares that confer control over the price paid
by minority shareholders: "34 and 36 percent in Mexico, 15 and 23 percent in Chile, 65 and 23 percent in Brazil, 16 and
29 percent in Korea, but only 2 and 2 percent in the United States". The two numbers for each country are two different
measures, block purchases and voting-share purchases.

A control premium is the market's price for the wedge. Where control can be used to take value from minority holders,
control is worth much more than its share of the profits. Where law and enforcement make that hard, the premium nearly
disappears. The figures come from one study quoted by one source. They are not a ranking of countries by honesty, and the
two measures differ in definition.

The premium also explains why such structures persist. Schneider describes a loop. Concentrated control and
diversification raise the discount outside investors demand, because complexity makes expropriation easier to hide.
"From the family perspective, if outsiders are unwilling to pay what business-group owners think their shares are
worth, then why sell them?" Few shares are sold, so stock markets stay thin, which makes diversifying through a group
more attractive and makes family control, in his words, "the default". Nobody has to choose the structure each
generation. The discount chooses it.

<!-- visual:control-premium-chart -->

## Part V — Companies that own each other

### Counting the same value twice

The keiretsu reverse the question this article asks. Their cross-holdings served not a family at the top but the managers
of each member company. Hadley observed that "not a single one of the business groupings is family-dominated", and
Miyashita and Russell explain the managers' interest: with fewer "outside" shareholders, "the company's management has
much greater freedom to act without concern for short-term consequences." The arithmetic of the lever is the same; the
people holding it are different.

Japan's post-war keiretsu solved a different problem with a different structure. After the occupation dissolved the
zaibatsu holding companies, the large firms of the old groups began to hold *each other's* shares. Kenichi Miyashita and
David Russell, in *Keiretsu* (1996), describe "stable cross-shareholdings" and their motive: "The first wave of postwar
cross-shareholding was the corporate response to that threat", the threat of foreign takeovers in the 1950s. They quote
Kiichi Miyazawa, then minister of international trade and industry and later prime minister, telling the legislature
around 1970 that "It is not necessary to employ holding
companies to carry out this stable cross-shareholding strategy", because related financial institutions could do the job.
By their account, "main banks are among the top three shareholders for more than half of the major listed companies in
Japan."

Cross-holdings have a curious effect on measured value. Suppose firm A's own business is worth $a_A$ and firm B's is
worth $a_B$, and each owns a fraction $x$ of the other. Then each firm's equity is worth its own business *plus* its stake
in the other:

$$
V_A = a_A + x V_B, \qquad V_B = a_B + x V_A.
$$

Solving the pair,

$$
V_A = \frac{a_A + x\,a_B}{1 - x^2}, \qquad V_A + V_B = \frac{a_A + a_B}{1 - x}. \qquad \text{(Equation 5)}
$$

With two businesses worth 100 each and a 25 percent cross-holding, each firm is worth about 133.3, and the two together
about 266.7. Only 200 of real business exists. The market value of the pair overstates it by a third, $x/(1-x)$, because
each firm's value includes a slice of the other's, which includes a slice of the first's, and so on. In a symmetric ring
of any size the same formula applies with $x$ read as $s$, the fraction of each firm's shares held inside the ring.

Nothing is wrong with the prices. Outside shareholders own 75 percent of each firm, and 75 percent of 266.7 is exactly 200.
The verification tests check this identity for random rings of up to five firms: outsiders always own exactly the real
assets. The overstatement exists only in the *sum* of market values. That sum matters, because it is the number quoted
for a country's stock market, a group's size and sometimes the collateral a bank will lend against. A ring of three firms
each owning 20 percent of the other two shows the effect more strongly: 300 of real business appears as 500 of market
value, two-thirds more.

The overstatement grows faster than the cross-holding itself, because it is $x/(1-x)$:

| Cross-holding x | Summed market value overstates real business by |
|---|---|
| 10% | 11.1% |
| 25% | 33.3% |
| 40% | 66.7% |
| 50% | 100% |

At 50 percent each, the pair's combined market value is twice the businesses that stand behind it. The real ratios were
large enough to matter. Miyashita and Russell give average cross-shareholding ratios of roughly 35 percent for
Mitsubishi, 27 percent for Sumitomo and 19 percent for Mitsui, against about 14 percent for the three newer groups. Read
as symmetric rings, which real groups are not, these would overstate the members' combined business by about 53.8, 37.0,
23.5 and 16.3 percent. In the calculator,
switch on the three-firm ring to see the effect compound. The model takes each firm's own business value as given and
asks only how holdings change the *count*. It says nothing about whether cross-holdings change how well the firms are run.

Cross-holdings also entrench. If 25 percent of each firm sits with friendly firms that will never sell, a hostile buyer
must win most of the remaining 75 percent. That was the point.

<!-- visual:cross-holding-diagram -->

<!-- visual:cross-shareholding-calculator -->

### Korea: family at the hub

The chaebol mixed the two designs: family ownership at the centre, and holdings among group companies around it. Steers,
Shin and Ungson report that at Hyundai "sixteen of the twenty-four companies that comprise the group are at least 50
percent owned by the founder and his family or by other companies controlled by the founder." The phrase "or by other
companies controlled by the founder" is Equation 2 at work. A company counts as family-controlled when the votes are
family votes, whether or not the cash-flow rights are.

## Part VI — The holding company as a bank

### Internal capital markets

So far the wedge has looked mainly like a tool of control. The same structure also does something genuinely productive,
and two of the sources make that case with evidence.

The first is about pre-war Japan. John P. Tang, in a 2006 Berkeley working paper built on a new dataset of firm entry
dates, found that "zaibatsu are indeed more likely to be first entrants in new industries relative to independent firms",
especially in capital-intensive sectors. He suggests that this "may be due to the zaibatsu's ability to finance
investments internally, autonomy to invest without shareholder interference, and lower risk-aversion from having
diversified holdings." In his model the advantage is a cost of capital: the affiliated investor enjoys "a lower interest
rate" on capital than an independent entrepreneur, who must produce more to earn the same return. The measured effect is
large: depending on the specification, zaibatsu affiliation raised the probability of entering a new industry by between
24 and 68 percent. He also found a cost: "zaibatsu lag independent firms in introducing more innovative technologies",
with the likelihood of first entry falling by about 6 percent in more innovative industries. He suggests that
second-generation conservatism and organisational complexity may explain the lag. Schneider makes the same point for
Latin America, where thin stock and credit markets left groups as the main way to raise large sums: even companies listed
on the Brazilian stock exchange relied on retained earnings for about 75 percent of their financing.

The second is about modern America. *Margin of Trust* describes Berkshire Hathaway as a holding company whose purpose is
internal capital allocation rather than control leverage. Berkshire owns most of its operating subsidiaries outright, so
the wedge of Equations 1–2 is close to 1. "Berkshire's conglomerate structure enables internal cash reallocation to
businesses generating the highest returns on incremental capital," write Cunningham and Cuba, and the method rests on
decentralisation: "each subsidiary is led by its CEO without interference from headquarters."

### Float and deferred tax: leverage that is not debt

Berkshire's structure also gives it unusual sources of funding. Insurance subsidiaries hold *float*, premiums received
before claims are paid, which the holding company can invest. "So long as insurance underwriting breaks even (total
premiums received equal expenses plus total claims paid) the cost of float is zero." "At Berkshire, float rose from a mere $39 million in 1970
to $1.6 billion in 1990", the authors note, and to $66 billion by 2010 by their figures. The second source is deferred
tax. "Deferred taxes are also a cheap and riskless source of leverage," they write. "Although a real liability, there are
no interest costs, covenants, or due dates." They put Berkshire's deferred taxes at around $50 billion.

Both phrases deserve emphasis: *a real liability*. Deferred tax is tax owed but not yet paid, usually because an
appreciated asset has not been sold. And the same authors add that float and deferred taxes "are real liabilities, of
course, so poor underwriting can be disastrous." Neither is free money. Each is borrowing on unusual terms.

### The arithmetic of waiting

Deferral has a precise value, and it is worth computing honestly, because it is the most misunderstood part of the
subject. Compare two ways for an owner to hold one unit of capital earning a return $r$ for $T$ years.

- **Pay out each year.** The return is taxed every year at rate $\tau$ and the remainder reinvested: $W_{\text{pay}} = \bigl(1 + r(1-\tau)\bigr)^T$.
- **Retain inside the group.** The capital compounds untaxed at the shareholder level, net of any holding-company overhead $k$, and the gain is taxed once at the end: $W_{\text{retain}} = 1 + \bigl((1+r-k)^T - 1\bigr)(1-\tau)$.

$$
W_{\text{retain}} - W_{\text{pay}} = 1 + \bigl((1+r-k)^T - 1\bigr)(1-\tau) - \bigl(1 + r(1-\tau)\bigr)^T. \qquad \text{(Equation 6)}
$$

With $r = 10\%$, $\tau = 20\%$, $T = 20$ years and no overhead, paying out yields about 4.66 and retaining about 5.58. The
deferral is worth about 0.92 per unit invested. But three things in that calculation matter more than the headline.

1. In this model the tax is not avoided. On the retain path, a deferred tax of about 1.15 per unit is owed at the end. The benefit is the return earned on the government's money in the meantime. (*Margin of Trust*'s deferred taxes are a different deferral: the company's own tax on gains it has not realised. Equation 6 describes the shareholder's tax on profits the company has not paid out. Both are interest-free loans; only the second is modelled here.)
2. Overhead destroys the advantage quickly. An annual holding-company cost of only about 1.03 percent of assets cancels the entire deferral benefit in this example. At 0.5 percent the retain path yields about 5.11; at 2 percent, about 3.93, worse than paying out.
3. Deferral helps only if the money is used well inside. If the owner could earn 15 percent outside while the group earns 10 percent inside, paying out and reinvesting yields about 9.65, far ahead.

The value of deferral also depends heavily on time. With the same 10 percent return and 20 percent tax:

| Years | Deferral advantage per unit | Overhead that cancels it |
|---|---|---|
| 5 | 0.02 | 0.33% a year |
| 10 | 0.12 | 0.63% a year |
| 20 | 0.92 | 1.03% a year |
| 30 | 4.10 | 1.27% a year |

These figures hold under this model's assumptions, and only under them: a 10 percent annual return; one 20 percent tax
applied to annual income on the pay-out path and to the final gain on the retain path; capital that has already been
taxed, so that only its growth is taxed at the end; no tax inside the holding company on its own returns; no corporate
tax on liquidation; no step-up at death; no overhead. Under those assumptions deferral earns only interest on postponed
tax, so its value grows roughly with the square of time, about $\tau(1-\tau)\,r^2\,T(T-1)/2$ for small $rT$: almost
nothing over five years and substantial over thirty.

Change the assumptions and the verdict changes, sometimes completely:

| Tax regime (one unit, 10% return) | 5 years | 30 years |
|---|---|---|
| A. This model (20% on income or final gain; capital already taxed) | 0.02 | 4.10 |
| B. The money is company profit that bears 20% dividend tax whenever it is paid out | 0.11 | 5.91 |
| C. A US C corporation paying 21% a year on its returns; owner taxed 23.8% at the end | −0.09 | −1.36 |
| D. Corporate tax of 21% on the gain at liquidation; owner taxed 23.8% at the end | −0.08 | 1.85 |
| E. As A, but the shares are held until death and the heirs' basis steps up | 0.14 | 7.39 |

In regime B the advantage grows roughly in proportion to time rather than its square, because the whole amount, not
just its growth, escapes tax while it stays inside. In regime C the company's own tax eats the advantage: retaining
loses for any horizon a family could plan for, and the break-even is 105 years. In regime D retaining loses for the
first 18 years. In regime E, discussed below, deferral becomes exemption. The 23.8 percent rate is the top US federal rate
on qualified dividends and long-term gains including the net investment income tax, used here as an illustration; the
21 percent is the US federal corporate rate. In the calculator, move the horizon and the overhead together and watch the
verdict flip, then switch the regime.

These are the conditions under which Berkshire's model works, and they are demanding: low overhead (the authors' chart of
Berkshire's headquarters lists 17 staff and 6 officers), high returns on retained capital and a long horizon. A holding
company with a costly head office and mediocre investments turns deferral into a loss.

### Succession: keeping control across generations

The longest horizon of all is a family's, and it brings a tax the models above leave out. Morikawa explains why family
enterprises shrink as they age: inheritance tax "strikes with each change to a new generation", so "the founder family's
stock holdings are almost always depleted with each inheritance levy, particularly when the company is unlisted",
and "the longer a company is family owned, the less so it becomes." If each levy is paid by selling a fraction $t$ of
the shares, a stake $s_0$ becomes
$$
s_n = s_0(1-t)^n
$$
after $n$ generations. With an illustrative 60 percent stake and a 50 percent levy, the family holds 60, 30, 15 and then
7.5 percent: a majority lost in one generation. The chain of Part II is the family's defence. A holding company can sell
or pledge shares in the companies below it to raise the tax, so that dilution happens one level down, where it reduces
the family's cash-flow right but not, until the weakest link falls below control, its votes. This is the analysis of
this article, not a claim of the sources, and real inheritance taxes have many reliefs for family businesses that it
ignores. Morikawa also notes the other defence: Kokudo stayed unlisted and disclosed as little as possible partly "to
minimize enterprise tax and inheritance tax". Steers, Shin and Ungson describe a Korean custom that concentrated the
problem, since "eldest sons inherit most family property and responsibility", and Tang suggests that heirs inherit the
wealth "but not their entrepreneurial drive".

There is a second way out: sell the business into a permanent holding company. Robert Miles quotes Warren Buffett's
offer to "an individual or a family wishing to dispose of a single fine business, but also wishing to defer personal
taxes indefinitely": take Berkshire stock in exchange, which defers the tax on the sale while the shares are held, and
choose the business's "permanent home" instead of leaving heirs to auction it off. Whether a particular exchange defers
tax depends on how the deal is structured under the law in force; this is a description of the motive, not advice.

### What happens at the end: the step-up

The closing claim that deferral is "a loan from the tax authority" needs one United States qualification. Under 26 U.S.C.
§1014, a person who inherits property takes as basis "the fair market value of the property at the date of the
decedent's death". If shares in a holding company are held until death, the shareholders' deferred tax on the company's
retained growth can lapse altogether. The company's own deferred tax, such as Berkshire's tax on unrealised gains, does
not. That is regime E in the table above, and it is why, for the very long horizon of a family, the difference between
deferring and avoiding can disappear.

<!-- visual:berkshire-capital-flow-diagram -->

<!-- visual:reinvest-or-payout-calculator -->

## Part VII — Walls between companies

Each company in a group is a separate legal person. In most corporate-law systems, shareholders' liability for a
company's debts is limited to what they invested. A parent that owns a failing subsidiary normally loses its equity in
that subsidiary, not everything it owns. That is the third separation, and it is the one most often oversold.

A simple model shows both its value and its price. Let a subsidiary fail with probability $p$, producing a loss $L$
that someone must bear. The parent has equity $E$ in the subsidiary and may have guaranteed $G$ of its debts. With
limited liability, the parent bears at most $\min(L, E+G)$, and the subsidiary's creditors bear the rest:

$$
\text{parent's expected loss} = p\,\min(L,\,E+G), \qquad \text{creditors' expected loss} = p\,\max(0,\,L - E - G). \qquad \text{(Equation 7)}
$$

Take $p = 5\%$, $L = 500$, $E = 100$ and no guarantee. Inside a separate subsidiary, the parent's expected loss is 5.
Run the same activity inside the parent, and it would be 25. The protection is worth 20, and that 20 does not
vanish. It moves to the subsidiary's creditors. A lender to the subsidiary with 400 at stake needs about 5 percentage
points of extra yield to break even (approximately; if the lender also loses the extra yield in the year of default,
the exact figure is $p/(1-p)$, about 5.26 points). The wall is real, and the lender charges for it.

That is why lenders so often ask for parent guarantees, which take the wall down again. With a guarantee of 200 the
parent's expected loss rises to 15 and the creditor's required spread falls to 2.5 percentage points. With a guarantee
of 400 or more ($E+G \ge L$) separation protects nothing at all. The trade-off is exact. Every unit of guarantee moves expected loss back
from the creditor to the parent:

| Parent guarantee | Parent's expected loss | Creditor's required spread |
|---|---|---|
| 0 | 5 | 5.00 points |
| 100 | 10 | 3.75 points |
| 200 | 15 | 2.50 points |
| 300 | 20 | 1.25 points |
| 400 | 25 | 0.00 points |

The parent's and the creditor's expected losses always sum to 25, the subsidiary's expected loss. Separation does not
reduce risk. It decides who carries it, and the interest rate adjusts to the decision.

Real protection is weaker still. Courts in many jurisdictions can disregard the separation (*pierce the veil*) in cases
of fraud, commingled assets or undercapitalisation. Group companies often cross-guarantee one another's loans. Some
regulators treat a group as one. Reputation does not respect legal boundaries either. A holding structure can
contain some risks some of the time. It is not an asset-protection guarantee, and the calculator below shows exactly what
the wall is worth under its stated assumptions, and who pays for it.

The sources show the wall bending in both directions. In post-war Japan, Miyashita and Russell report, big group
companies were in practice not allowed to fail messily: the main bank, which "should be better informed than anyone
else", was expected to have been "preparing the pumps for the inevitable bail-out". In the terms of Equation 7 the bank
acted as an unwritten guarantee $G$, and the creditors of a group company priced that in. In Korea the guarantee could
be withdrawn. Steers, Shin and Ungson describe a state that steered the chaebol "through preferential loans and interest
rates", where failing to stay connected "could—and sometimes did—lead to a termination of financing and immediate
bankruptcy", as it did for Kukje, then Korea's seventh-largest group, in 1985. And when the owner of the wall is a
private-equity fund, *Margin of Trust* observes, the incentive tilts toward debt, because "excessive debt that leads to
bankruptcy inflicts little pain" on the fund itself.

<!-- visual:liability-separation-calculator -->

## Part VIII — When governments break the lever

Because the lever amplifies power as well as capital, states have sometimes treated it as a public problem. Hadley's book
records the most thorough attempt. The Holding Company Liquidation Commission, the Japanese agency that carried out the
occupation's orders, named 10 combines for dissolution on the basis of the families that controlled them, and 83 holding
companies for "holding-company" dissolution. Nothing was confiscated: "In all instances there was compensation", though
inflation greatly reduced its value. Her later
judgement was that "the absence in the postwar period of top-holding company controls over the "majors" has resulted in
far more competitive behavior". Before the war, she hypothesised, a live-and-let-live arrangement had held, in which Mitsui did not challenge
Mitsubishi where Mitsubishi was strong; after it came genuine rivalry.

The keiretsu story shows the limit of such reforms. By the 1950s, cross-shareholdings and main banks had begun to provide
much of the stability the holding companies had provided, and a minister could say openly that holding companies were not
necessary for the purpose. Structures adapt to rules. That is one more reason to analyse them by what they *do*, which is
separating control from ownership, cash from owners and risk between companies, rather than by their legal labels.

## What these models can and cannot show

- **Equations 1–3 (chains and dual-class shares)** are identities of ownership plus one convention: the weakest-link measure of control. Real control depends on the dispersion of other shareholders, voting agreements and law. A 40 percent stake can be decisive or useless.
- **The dividend-flow model** is an accounting identity under stated payout and tax inputs. The payouts in the Kokudo example are illustrative. Real groups also move cash by loans, fees and transfer prices, which the model omits.
- **Equation 4 (tunnelling)** models an incentive under the assumption that the controller cares only about cash-flow claims. It ignores legal penalties, reputation and private benefits, and it is not evidence that anyone tunnelled.
- **Equation 5 (cross-holdings)** is exact for the stated holdings. The worked examples use invented values; the keiretsu ratios are group averages read as symmetric rings, an approximation.
- **Equation 6 (deferral)** in its basic form uses one flat tax rate for annual returns and final gains, assumes the capital was already taxed and that the holding company pays no tax of its own, and treats returns as certain. The regime table shows how far the result moves when those assumptions change: corporate-level taxes are not identical on both paths in general, and can reverse the verdict. Inflation, exit costs, the accumulated-earnings and personal-holding-company taxes, and state taxes are not modelled. The 21 and 23.8 percent rates are US federal illustrations, not advice.
- **Succession** uses an illustrative stake and levy and ignores the reliefs that real inheritance-tax systems give family businesses.
- **Berkshire's dual-class wedge** uses the class ratios stated by *Margin of Trust*; the 50 percent economic split is illustrative.
- **Equation 7 (liability)** is a one-period expected-value illustration with risk-neutral creditors; the required spread $EL/D$ is an approximation that ignores the spread lost in the default year. Veil-piercing, cross-guarantees and regulation are discussed but not modelled.
- **The control-premium chart** reports one World Bank study as quoted by Schneider. Its two measures are not interchangeable, and the figures are not current market data.

None of this is legal, tax or investment advice for any jurisdiction.

## Control multiplied, ownership divided

Return to Hadley's sentence. A holding company "can be used to control companies roughly twice the holding company's
size, and these in turn can be used to control others twice their size, and so on." The mathematics confirms the claim
and adds the qualifications a careful reader needs.

Control multiplies down a chain while ownership divides, and the gap between them, the wedge, is the structure's real
product. In the hands of an owner who reinvests well and keeps the head office small, the wedge becomes an internal bank
that can enter new industries faster than outsiders, as Tang found for the zaibatsu and as Berkshire's history suggests.
In the hands of an owner who reinvests badly, it becomes a way to spend other people's money, and the same arithmetic
that makes it profitable to move value up a chain makes it profitable even when the move destroys value. Investors price
that risk through control premia, and governments have at times dismantled the lever altogether.

Holding companies do not abolish taxes. The deferral they allow is usually a loan from the tax authority, repaid on
sale or liquidation; where the law forgives the shareholders' tax at death, as the United States does through the
step-up, it can become something more, and where the law taxes the company itself, it can be worth less than nothing. They
do not abolish risk either, because the wall between subsidiaries moves losses to creditors, who charge for it, and a
guarantee removes the wall. What they change is who decides, who waits and who bears the loss. For the families who built
the zaibatsu, the chaebol and the Latin American groups, that was enough to make them, in Hadley's phrase, an "estate of
wealth".

---

### Sources

All nine items in the source collection are quoted or used above, in publication order: Eleanor M. Hadley,
*Antitrust in Japan* (Princeton University Press, 1970). Richard M. Steers, Yoo Keun Shin and Gerardo R. Ungson, *The
Chaebol: Korea's New Industrial Might* (Ballinger, 1989). Kenichi Miyashita and David Russell, *Keiretsu: Inside the
Hidden Japanese Conglomerates* (McGraw-Hill, 1996). Anthony B. Chan, *Li Ka-shing: Hong Kong's Elusive Billionaire*
(1996). Hidemasa Morikawa, *A History of Top Management in Japan: Managerial Enterprises and Family Enterprises* (Oxford
University Press, 2001). John P. Tang, "The Role of Financial Conglomerates in Industry" (working paper, University of
California, Berkeley, November 2006). Ben Ross Schneider, *Hierarchical Capitalism in Latin America: Business, Labor, and
the Challenges of Equitable Development* (2013). Lawrence A. Cunningham and Stephanie Cuba, *Margin of Trust: The
Berkshire Business Model* (Columbia University Press, 2020). Robert P. Miles, *The Warren Buffett CEO* (the edition in the collection carries a 2026 preface), quoted on
selling a family business into Berkshire.

United States tax law, checked on 21 December 2026 at the Legal Information Institute (law.cornell.edu): 26 U.S.C. §243
and its amendment notes (Pub. L. 101-508 of 1990, which removed the affiliated-group election, and Pub. L. 115-97 of
2017, which changed the 70 and 80 percent tiers to 50 and 65 percent), §246, §246A, §531, §532, §541, §1014 and §11.
Earlier drafts also relied on an IRS Chief Counsel memorandum (AM 2024-002), which could not be re-opened for this
check; no statement here depends on it.

Quotations that a source attributes to someone else (Kiichi Miyazawa, quoted by Miyashita and Russell; the World Bank's
control-premium figures, quoted by Schneider) are cited as the source reports them and were not checked against the
originals. Citations give the chapter rather than the page, because the electronic copies available have no verified
printed page numbers.
