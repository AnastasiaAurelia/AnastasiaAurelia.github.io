## 1.1 Two questions, one balance sheet

A company that earns a profit can still run out of cash. A company sitting on billions can still destroy value by spending them badly. Both failures come from the same place: nobody asked, in the right order, *what should we own* and *how should we pay for it*. MIT's Finance Theory II (15.402, Spring 2003) opens with exactly this split, and this chapter works through the opening lectures, the first two Wilson Lumber assignments and the wrap-up of the financing module.

The lecture slides define corporate finance through two policies. **Investment policy** is how the firm spends its money, on real assets such as plant and inventory and on financial assets. **Financing and payout policy** is how the firm obtains funds (debt or equity) and what it does with cash it does not need. The central question for both, in the lecture's words, is how we create value through investment and financing decisions (Lecture 1b Introduction and Case of the Unidentified Industries, slide 8). The slides' unifying observation is that firms, projects and securities all have one thing in common: you invest cash today in exchange for cash, hopefully, in the future.

The balance sheet is the single page on which both policies are visible. Its left side, the **assets**, records what the firm has bought. That is the result of investment decisions. Its right side, the **liabilities and equity**, records who paid for it. That is the result of financing decisions. Instructor Dirk Jenter's lecture note (LN01) organises the whole course along this line: the liability side (RHS) is *financing*, the asset side (LHS) is *valuation*.

| Side of the balance sheet | Question | Examples from the lecture | Part of the course |
|---|---|---|---|
| Right (liabilities and equity) | How do we fund the assets? | Forecast the funding needed. Debt or equity? What to do with excess cash? When to go to the capital market? | Part I: Financing (this chapter and the next few) |
| Left (assets) | How do we create value with the assets? | Evaluate a new plant or a market entry. Compare payoffs today and later, and projects of different risk. Value a company, a start-up, a merger. | Part II: Valuation |

Why does the order matter? Because the two sides interact, but you can study them one at a time by holding the other fixed. The Part I slides say so openly: first take the firm's assets as given and ask how to finance them; only afterwards ask how to maximise the value of the assets, taking their financing into account. The overview slide of the financing wrap-up repeats the convention: "Throughout we take 'operations' as given" (Wrap-up of Financing: capital structure theories, page 2). This chapter obeys that convention. Everything below starts from a forecast of operations and asks what that forecast implies for funding.

> **Key idea: two questions**
>
> Investment policy decides what appears on the asset side. Financing and payout policy decides what appears on the liability side. The balance sheet identity forces the two sides to equal each other, so every investment plan carries an implied financing need, and every financing plan limits the investments the firm can afford.

### Why the split is not a free lunch

The slides illustrate the investment half with General Dynamics, a defence contractor that kept investing through the 1980s as the Cold War ended. The lecture reports R&D plus capital expenditure of \$3.7 billion over 1980 to 1990, a figure that would have grown to \$5.5 billion if invested at 10%, against an ending market value of \$1.0 billion, so that "value destroyed" was \$4.5 billion (Lecture 1b Introduction and Case of the Unidentified Industries, slide 13). The arithmetic is only a subtraction, $5.5 - 1.0 = 4.5$, but the lesson is large: growth in sales, from \$4.7 billion to \$10.2 billion, is not the same as growth in value. In 1991 a new chief executive cut capital spending (from \$321 million in 1990 to \$81 million in 1991), sold divisions and returned \$3.4 billion to shareholders and debtholders over 1991 to 1993. That is the payout half of the policy: when there are no investments worth the money, the cash belongs to the people who supplied it.

The lecture also poses financing questions in the same style. A firm with \$11.4 billion in cash (the example is GM at the end of 1999) must choose between new projects and returning the cash, and if returning it, between a dividend and a repurchase. A firm needing growth capital must choose among debt, equity and a bank loan, and between bond features such as convertibility and maturity. We will not answer these here. They are the subject of the capital-structure and payout chapters that follow. This chapter builds the instrument you need before any of them can be answered: a forecast of how much money the firm needs.

### The environment

Firms do not make these choices in a vacuum. The introduction slides add three things we must understand besides the firm itself: capital markets (the types of securities, the trade-off between risk and return, and how securities are priced), taxes, and government regulation (Lecture 1b Introduction and Case of the Unidentified Industries, slides 6 and 7). Their diagram connects firms to individuals, intermediaries and the government through financial markets: the firm's current and fixed assets are financed by debt and equity that flow in from the markets, and cash flows back. We note these here because they will reappear: taxes in the value of debt, regulation as a source of uncertainty. This chapter needs only two of their consequences. Interest on debt is paid before tax is computed, which matters in Section 1.6, and outside funds have a price, which matters throughout.

### The course in one map

The slides lay out the course in three parts. Part I is financing: how to identify funding needs (the Wilson Lumber cases), then optimal capital structure in three steps (the basics, then information and agency considerations, with cases such as UST, Massey Ferguson, MCI and Intel). Part II is valuation: free cash flows, WACC and APV, real options and the valuation of companies. Part III collects selected topics, namely corporate governance and hedging and risk management (LN01 Introduction, slides 5 and 6; Lecture 1b Introduction and Case of the Unidentified Industries, slide 20). The instructors stress that the course assumes the toolkit of the prerequisite course (15.401): time value of money, portfolio theory, asset pricing theory, the efficient markets hypothesis, option pricing theory, the concept of no-arbitrage and agency theory (Lecture 1b Introduction and Case of the Unidentified Industries, slide 21). We use only the time-value idea lightly in this chapter, in Section 1.8.

The course is taught through cases, and its assessment (case memoranda, class participation, a midterm and a final) rewards decisions defended in writing. Section 1.11 returns to the memorandum, because producing a short, numerate recommendation is a skill, not only a format.

## 1.2 The balance sheet view of the firm

### The identity

A balance sheet lists, at one date, what a firm owns and who has a claim on it. Let $A$ be total assets, $CL$ current liabilities (due within a year), $LTL$ long-term liabilities and $E$ equity (also called net worth or shareholders' equity, written $NW$ in the Wilson materials). Then

$$
A = CL + LTL + E .
$$

This is not a theorem about firms; it is how the accounts are built. Every asset was paid for by someone, and equity is defined as whatever is left after the liabilities: $E = A - CL - LTL$. That definition is why the identity can never fail. It is also why it is useful in forecasting: if you can forecast every item but one, the identity gives you the last one.

The slide in B13 draws the standard picture. Assets are split into current assets and fixed assets, and the latter into tangible and intangible. Liabilities are split into current liabilities, long-term debt and shareholders' equity. The lecture by Jenter shows two real examples with percentages, which is where we begin.

### Reading two real balance sheets

> **Worked example 1.1: common-size balance sheets of P&G and the manufacturing sector**
>
> LN01 prints the balance sheet of Procter and Gamble at 30 June 1999 (in millions of dollars): current assets 11,358; net fixed assets 12,626; other long-term assets 8,129; total 32,113. On the other side: current liabilities 10,761; long-term liabilities 9,294; equity 12,058; total 32,113. It also prints the US manufacturing sector at 1998 Q4 (in billions): current assets 1,700; net fixed assets 1,572; other long-term assets 1,132; total 4,404; current liabilities 1,246; long-term liabilities 1,515; equity 1,643; total 4,404.
>
> First check the identity. For P&G, $11{,}358 + 12{,}626 + 8{,}129 = 32{,}113$ and $10{,}761 + 9{,}294 + 12{,}058 = 32{,}113$. For the sector, $1{,}700 + 1{,}572 + 1{,}132 = 4{,}404$ and $1{,}246 + 1{,}515 + 1{,}643 = 4{,}404$. Both balance.
>
> A **common-size** statement divides every line by total assets, so firms of different size become comparable. For P&G, current assets are $11{,}358 / 32{,}113 = 35.4\%$, net fixed assets $39.3\%$, other long-term assets $25.3\%$. On the other side, current liabilities are $33.5\%$, long-term liabilities $28.9\%$, equity $37.5\%$. For the sector the assets are $38.6\%$, $35.7\%$ and $25.7\%$, and the liabilities side is $28.3\%$, $34.4\%$ and $37.3\%$.
>
> The two columns are strikingly alike. Equity finances about 37% to 38% of assets in both cases, current liabilities 28% to 34%, and long-term liabilities 29% to 34%. P&G is, by this crude measure, a typical manufacturer. The slide's point is the base rate: before studying any one firm, know what a typical firm looks like.

The figure below draws the two common-size sheets as paired stacked bars: assets on the left of each pair and liabilities and equity on the right, each normalised to 100%. Notice that the left bars can be cut in different places from the right bars. Nothing forces current assets to equal current liabilities. What the equal heights tell you is only that the two sides must agree in total.

<!-- visual:f1-1 -->

### What the right side hides

Two warnings. First, the accounting balance sheet records historical costs (most assets) and a residual (equity). The market value of the equity of a successful firm may be several times its book value, so the 37% above is a statement about accounting, not about how much of the firm's market value the shareholders own. Second, the liabilities side hides an important distinction between two kinds of financing. Accounts payable, accrued taxes and wages arise automatically from running the business: if you buy more inventory on credit, payables grow without anyone negotiating a loan. Bank loans, bonds and equity issues, by contrast, require a decision and a counterparty. We call the first kind **spontaneous** (or non-interest-bearing) liabilities and the second kind **financing**. The forecasting method of Section 1.5 depends on this difference: spontaneous liabilities are forecast from operations, and what is left over is the funding need.

## 1.3 Ratios: turning a balance sheet into a model

A single balance sheet tells you proportions. To forecast, you need to know how those proportions move when the business grows. That means ratios. The lecture groups them as follows, and warns "look at the definition, not the name", because different textbooks give the same name to different formulas (LN01 Introduction, slide 13).

| Group | Ratio | Definition |
|---|---|---|
| Operating | Days of inventory | $365 \times \text{Inventory} / \text{COGS}$ |
| Operating | Collection period | $365 \times \text{Accounts receivable} / \text{Sales}$ |
| Operating | Payables period | $365 \times (\text{Accounts payable} + \text{trade credit}) / \text{Purchases}$ |
| Leverage | Liabilities to net worth; interest coverage | $\text{Liabilities}/NW$; $\text{EBIT}/\text{Interest}$ |
| Profitability | Sales growth; gross margin | $\Delta \text{Sales}/\text{Sales}_{\text{last}}$; $(\text{Sales}-\text{COGS})/\text{Sales}$ |
| Profitability | Net profit margin; ROA; ROE | $(\text{EBIT}-\text{Tax})/\text{Sales}$; $NI/A$; $NI/NW$ |

Here COGS is cost of goods sold, EBIT is earnings before interest and taxes, and $NI$ is net income. The lecture prints the net profit margin as $(\text{EBIT}-\text{Tax})/\text{Sales}$, which ignores interest. From the DuPont identity onwards this chapter uses $NI/S$, where $NI = (\text{EBIT} - \text{Interest}) - \text{Tax}$; the two agree only when interest is negligible (as for Apex). A quick warning about "days": the factor 365 converts a fraction of a year into days. A collection period of 30 days says that receivables equal 30 days' worth of sales, so that customers take about a month to pay.

### Why ratios are the forecasting dials

Suppose receivables equal 12% of sales, as in the example of Section 1.6. If sales grow by 20%, and customers keep paying at the same speed, then receivables must also grow by 20%. The ratio is the rule that converts the sales forecast into a balance-sheet forecast. The lecture says this directly: "Often assume a historical average percent of sales", and "if something changes dramatically, look for [the] cause" (LN01 Introduction, slide 12). Every ratio is therefore an assumption about the future, and it is worth looking at its trend before assuming it will stay.

### The DuPont decomposition

Return on equity is the headline profitability number and it splits into three drivers. Write $S$ for sales. Multiply and divide by the same quantities:

$$
ROE = \frac{NI}{NW} = \frac{NI}{S} \times \frac{S}{A} \times \frac{A}{NW} .
$$

Check that the middle terms cancel: $\frac{NI}{S}\cdot\frac{S}{A}\cdot\frac{A}{NW} = \frac{NI \cdot S \cdot A}{S \cdot A \cdot NW} = \frac{NI}{NW}$. Provided $S$, $A$ and $NW$ are nonzero, this is an identity, not an approximation. The three factors have names: the **profit margin** $NI/S$ (profit per dollar of sales), the **asset turnover** $S/A$ (sales per dollar of assets) and the **leverage** (or equity multiplier) $A/NW$ (assets per dollar of equity). The first two together give $ROA = NI/A = (NI/S)(S/A)$, which is how the Apex example in Section 1.10 splits "0.12 times 1.82". (Section 1.9 uses opening balances for $A$ and $NW$, so that the ratios line up with a forecast year. At this point any consistent choice of date works.)

> **Worked example 1.2: a pharmaceutical manufacturer's ratios**
>
> Row 24 to 28 of the lecture's table for industry K (identified as Novo Nordisk) shows net sales/total assets $= 0.643$, net profit/net sales $= 0.106$, total assets/net worth $= 1.61$ and net profit/net worth $= 0.11$. Check the identity: $0.106 \times 0.643 \times 1.61 = 0.1097$, which rounds to the printed 0.11. The small gap is rounding in the published ratios.
>
> The same table lists receivables as 13% of assets and a receivables collection period of 74 days. Reconstruct it: receivables per dollar of sales are $0.13 / 0.643 = 0.202$, and $365 \times 0.202 = 73.8$ days. The printed 74 days is confirmed.

The collection-period check shows a general way to translate a common-size balance sheet into a "days" measure: divide the asset's share of total assets by the asset turnover, then multiply by 365.

### Ratios as a fingerprint

Ratios do something more subtle than describing a firm: they describe an *industry's business model*. A grocer's profit margin is tiny and its turnover is large; a software developer's margin is huge and its turnover small. The next section puts this to work.

## 1.4 The case of the unidentified industries

The first lecture's case gives you eleven balance sheets and the names of eleven industries, but not the match. The industries are an advertising agency, an airline, a commercial bank, a computer software developer, a department store chain, an electric and gas utility, a health maintenance organisation (HMO), a meat packer, a pharmaceutical manufacturer, a retail drug chain and a retail grocery chain. The data are the common-size percentages and ratios of one real firm in each industry (LN01 Introduction, slides 7 to 11). The answer key the lecture reveals is: A commercial bank (Citicorp), B advertising agency (Interpublic), C electric and gas utility (Consolidated Edison), D department store chain (Dayton-Hudson), E retail drug chain (Walgreen), F airline (AMR Corp.), G retail grocery chain (American Stores), H HMO (U.S. Healthcare), I meat packer (IBP), J software developer (Microsoft) and K pharmaceutical manufacturer (Novo Nordisk).

The lesson is not the answer key. It is the *method*: each balance sheet is shaped by the business, and the shape can be read. Below we reason through several of the eleven to show how the clues work. This reasoning is the author's explanation of the printed data, not a transcript of what the instructors said.

### Clues from the asset side

- **Very high receivables, almost no inventory (A, B).** A has 85% of assets in receivables and a printed collection period of 3,278 days. A collection period measured in years is meaningless for a trading firm. It signals that "receivables" are really the firm's product: loans. Combined with $A/NW = 14.1$, the highest leverage of the eleven, and with notes payable at 62% of assets, A is a bank. B also has 55% in receivables, with a 381-day collection period, and an unusually small balance of fixed assets (7%). It sells a service.
- **Huge plant, low turnover (C, F).** C has 77% of assets in net plant and equipment and sells only $0.46$ of sales per dollar of assets. F has 71% in plant and an $0.83$ turnover. These are capital-intensive businesses: a utility's pipes and plants, an airline's aircraft.
- **Inventory-heavy, tiny margins, high turnover (D, E, G, I).** E, the drug chain, holds 43% of its assets as inventory, G (grocery) 22%, D (department store) 24%. Their sales per dollar of assets are 3.2, 2.6 and 1.8, and their margins are 3.1%, 1.9% and 2.0%. The extreme case is I, the meat packer, with inventory turnover of 47.6 times a year and the highest asset turnover (6.47) and a 1.5% margin. Perishable inventory has to move quickly.
- **Mostly cash (H, J).** H holds 77% of assets in cash and securities, J 67%. H is an HMO that collects premiums before it pays claims, which is consistent with its accounts payable of 32%. J is a software firm whose real assets are people and code, which is not recorded as plant and equipment.

The figure below plots the eleven firms by profit margin (horizontal) and asset turnover (vertical), with curves along which ROA is constant. Two clusters stand out: low-margin, high-turnover retailers and meat packers in the upper left, and high-margin, low-turnover firms such as the software developer, the pharmaceutical firm and the utility in the lower right. Different routes can lead to the same return on assets, which is why ROA alone cannot identify an industry.

<!-- visual:f1-2 -->

### Clues from the liability side

Debt tells the same story. The three industries with a zero total-debt ratio are E (drug chain), H (HMO) and J (software); in the leverage table of the lecture, Walgreens and Microsoft have a debt ratio of 0.00 where their industries' means are 0.24 and 0.07 (LN01 Introduction, slide 11). By contrast C has 29% long-term debt and 21% preferred stock, typical of a regulated utility with stable cash flows that can carry a lot of fixed-claim financing, and F has 40% long-term debt with a current ratio of only $0.63$, meaning it owes more within a year than it holds in current assets.

### Putting a number on "unusual"

The lecture's last table compares each firm's total debt to total assets with its industry mean, standard deviation and median. A natural way to say how unusual a firm is: the standardised distance $z = (\text{firm} - \text{mean})/\text{std dev}$.

> **Worked example 1.3: how far from its industry?**
>
> Dayton-Hudson has a total debt ratio of 0.40 against an industry mean of 0.29 and standard deviation of 0.17, so $z = (0.40 - 0.29)/0.17 = 0.65$. Walgreens has 0.00 against a mean of 0.24 and standard deviation of 0.18, so $z = (0 - 0.24)/0.18 = -1.33$. Interpublic has 0.10 against 0.08 and 0.06, so $z = 0.33$.
>
> One of the lecture's rows deserves caution. For Novo Nordisk the printed standard deviation is 0.92 while the mean is 0.24 and the median is 0.08, giving $z = (0.22 - 0.24)/0.92 = -0.02$. A standard deviation several times the mean suggests a handful of extreme observations in that industry, so the mean and standard deviation are poor summaries there. Against the median 0.08 the firm is clearly more levered than a typical peer. Always ask whether the summary statistic describes the distribution.

The point to carry forward is that capital structure varies systematically across industries (compare utilities with software), and also *within* an industry. Both facts are explained, in later chapters, by the theories of optimal capital structure. For now we use only the first: the business model largely determines how much operating financing, such as payables and customer prepayments, comes free, and what is left to be raised.

## 1.5 Forecasting external funding needs

### The real problem

A bank, a board or an owner wants one number: *how much money will we have to raise, and when?* Profitability does not answer it. A fast-growing firm can be solidly profitable and still short of cash every year, because growth itself consumes funds: more customers means more receivables, more sales means more inventory, more capacity means more plant. The lecture's question is exactly this: "Given our operations (and the forecast thereof), will we need funding, and how much?" (Wrap-up of Financing: capital structure theories, slide 3).

### The identity does the work

The slides prescribe a general approach. First build a model of the firm's operations ("production function", in the lecture's phrase) from data, common sense and knowledge of the industry. Then forecast every balance-sheet item *except* the funding need, and infer the funding need from the identity of assets with liabilities plus net worth (Wrap-up of Financing: capital structure theories, slide 4). To see why that works, split the liabilities into the two kinds of Section 1.2. Let $SL$ be spontaneous liabilities (payables, accruals), $B$ the bank loan (or any external debt that adjusts to close the gap), $NW$ net worth. Then at each date

$$
A = SL + B + NW .
$$

Suppose there is no share issue, so net worth rises only by retained earnings. If $NI$ is the year's net income and $d$ the **dividend payout ratio** (fraction of income paid out), retained earnings are $(1-d)\,NI$ and

$$
NW_1 = NW_0 + (1-d)\,NI_1 .
$$

Subscripts 0 and 1 mean the start and end of the forecast year. Solve the identity at date 1 for the loan and subtract the loan at date 0, which satisfies the identity too:

$$
\begin{aligned}
B_1 &= A_1 - SL_1 - NW_1,\\
B_0 &= A_0 - SL_0 - NW_0,\\
B_1 - B_0 &= (A_1 - A_0) - (SL_1 - SL_0) - (NW_1 - NW_0) .
\end{aligned}
$$

Substituting $NW_1 - NW_0 = (1-d)NI_1$ gives the central formula of the chapter:

$$
\boxed{\;\text{external funding need} = B_1 - B_0 = \Delta A - \Delta SL - (1-d)\,NI_1\;}
$$

In words: new assets, less the extra credit that suppliers and accruals give for free, less the profit the firm keeps, must come from outside. A **negative** value means the firm generates more than it needs and has *excess internal funds* to repay debt, accumulate cash, or pay out. Section 1.9 shows why the profit term is the heart of "sustainable growth".

Two points are easy to miss. First, $NI_1$ depends on the interest the firm pays, which depends on how much it borrows, which is what we are trying to find. Section 1.6 resolves that circle. Second, the formula is mechanical. The art lies in the assumptions that produce $A_1$, $SL_1$ and $NI_1$.

### Pro forma statements and their assumptions

A **pro forma** statement is a projected income statement and balance sheet. The lecture lists the typical assumptions (LN01 Introduction, slide 12): sales growth; cost of goods sold, receivables, inventories and payables as historical-average percentages of sales (or days measures from Section 1.3); debt levels (sometimes assumed to keep a constant ratio); dividends and repurchases; and, always, "balance sheet must balance". The balancing item rule is explicit: if there is extra money, it can go to cash, dividends or repurchases; if money is needed, assume the firm raises it through debt or equity offerings. In the Wilson cases the lecturer instructs students to assume it comes from the bank.

The course summary gives the recipe as five steps (Wrap-up of Financing: capital structure theories, slide 5): forecast assets; forecast non-bank liabilities excluding net worth; forecast net income, after assuming a starting value for the bank loan (the **bank plug**) and computing interest on it; forecast net worth; then perform the consistency check "assets equal liabilities plus net worth?" If yes, stop; if not, adjust the plug. The slide adds a sentence worth keeping: "All we want are rough approximations."

## 1.6 The plug and the interest circularity

### Why a loop appears

Net income is $(EBIT - r B_1)(1-t)$ if the bank loan $B_1$ carries interest at rate $r$ per year, charged on the year-end balance, and tax at rate $t$ on profit after interest. A bigger loan means more interest, lower net income, less retained profit, a lower $NW_1$ and therefore, by the identity, a *bigger* loan. The loan sits on both sides of its own equation.

Analogy: this is like sizing a lifeboat that is itself part of the load it must carry. The analogy breaks in one respect that matters: the "extra weight" of the loop here is small and shrinks geometrically, as the next theorem shows. A real lifeboat has no such luck.

### Iteration: the lecture's method

The assignment text (B31) describes the procedure: forecast assets; forecast non-bank liabilities including a guess of net income; the difference is an estimate of the bank loan; recompute interest and net income from that estimate; "iterate until the balance sheet balances". Write $X = A_1 - SL_1 - NW_0$, the funding gap *before* counting any profit retention, and $k = (1-d)(1-t)$. Then $B_1 = X - (1-d)NI_1$ and $NI_1 = (EBIT - rB_1)(1-t)$, so each round of the iteration maps the old guess $B^{(n)}$ into a new guess

$$
B^{(n+1)} = X - k\,\big(EBIT - r B^{(n)}\big) = (X - k\,EBIT) + k r\, B^{(n)} .
$$

Two modelling assumptions sit behind this formula. The bank loan is the only interest-bearing debt (any other interest is already inside $EBIT$ or ignored). And the tax rule $(EBIT - rB)(1-t)$ is applied as written even if profit were negative, which means a tax refund; the formulas below are therefore trustworthy only when $EBIT - rB^\ast \ge 0$, a condition you should check in the answer. The right-hand side is a straight line in $B^{(n)}$ with slope $kr$. Since $0 \le k \le 1$ and the interest rate is a small positive number, the slope is a small positive number, far below 1.

> **Theorem 1.1 (the plug converges, and in one step if you solve it)**
>
> Let $c = X - k\,EBIT$ and suppose $0 \le kr < 1$. Then the iteration $B^{(n+1)} = c + kr\,B^{(n)}$ converges from any starting guess to the unique balance-sheet-consistent loan $B^\ast = (X - k\,EBIT)/(1 - kr)$, and the error shrinks by exactly the factor $kr$ each round: $B^{(n+1)} - B^\ast = kr\,\big(B^{(n)} - B^\ast\big)$.

**Proof.** The fixed point satisfies $B^\ast = c + kr\,B^\ast$, so $B^\ast(1 - kr) = c$, which has the stated solution because $1 - kr \neq 0$. Subtract the fixed-point equation from the iteration: $B^{(n+1)} - B^\ast = kr\,(B^{(n)} - B^\ast)$. Applying this $n$ times gives $B^{(n)} - B^\ast = (kr)^n (B^{(0)} - B^\ast)$, which tends to 0 because $0 \le kr < 1$. Uniqueness: any balanced loan satisfies the fixed-point equation, and that equation has only one solution. ∎

With a typical $k$ near 0.4 and $r$ near 8%, $kr \approx 0.03$, so each round makes the guess about thirty times more accurate. In practice three rounds suffice for a rough forecast, and the closed form is exact. The slide's "iterate until it balances" is therefore a convenience for spreadsheets, not a necessity.

> **Worked example 1.4: a one-year forecast with a plug (Marlow Supply, an invented firm)**
>
> Year 0 balance sheet: cash 100, receivables 480, inventories 720, net fixed assets 1,200 (total 2,500). Liabilities: payables 400, accruals 100, bank loan 700, equity 1,300 (total 2,500). Year 0 sales were 4,000.
>
> Assumptions for year 1: sales grow 20% to 4,800. Cash stays at 100. Receivables, inventories and net fixed assets stay at 12%, 18% and 30% of sales. Payables are 10% of sales and accruals 2.5%. EBIT is 15% of sales. Interest is 8% of the *year-end* loan, tax 30%, and the payout ratio 40%.
>
> *Step 1, assets.* Receivables $0.12 \times 4{,}800 = 576$; inventories $0.18 \times 4{,}800 = 864$; fixed assets $0.30 \times 4{,}800 = 1{,}440$. Total assets $A_1 = 100 + 576 + 864 + 1{,}440 = 2{,}980$.
>
> *Step 2, spontaneous liabilities.* Payables $480$, accruals $120$, so $SL_1 = 600$.
>
> *Step 3, constants.* $EBIT = 0.15 \times 4{,}800 = 720$. The gap before retention is $X = 2{,}980 - 600 - 1{,}300 = 1{,}080$. The retention factor is $k = 0.6 \times 0.7 = 0.42$.
>
> *Step 4, iterate from the old loan.* Guess $B = 700$: interest 56, net income $(720 - 56)(0.7) = 464.8$, retained $0.6 \times 464.8 = 278.88$, so the implied loan is $2{,}980 - 600 - (1{,}300 + 278.88) = 801.12$. Use 801.12 as the new guess: net income $(720 - 64.09)(0.7) = 459.14$, implied loan $804.52$. Next round $804.63$, then $804.636$. The successive changes are 101.12, 3.40, 0.11, 0.004, each about 0.0336 times the previous one, which is $kr = 0.42 \times 0.08$, as the theorem says.
>
> *Step 5, closed form.* $B^\ast = (1{,}080 - 0.42 \times 720)/(1 - 0.42 \times 0.08) = 777.6 / 0.9664 = 804.64$.
>
> *Check.* Interest $= 0.08 \times 804.64 = 64.37$; net income $= (720 - 64.37) \times 0.7 = 458.94$; retained $= 275.36$; $NW_1 = 1{,}575.36$. Then $SL_1 + B_1 + NW_1 = 600 + 804.64 + 1{,}575.36 = 2{,}980$, equal to $A_1$. The balance sheet balances.
>
> *Conclusion.* The external funding need is $804.64 - 700 = 104.64$: even though Marlow earns almost 459 of net income, it must borrow about 105 more.

The figure below shows the iteration of Theorem 1.1 as a staircase between the line $B^{(n+1)} = c + kr\,B^{(n)}$ and the 45-degree line. Watch how each step moves most of the way to the fixed point; the line is nearly flat, which is why the process converges so quickly.

<!-- visual:f1-3 -->

The next interactive lets you change the growth rate, the payout ratio, the margin and the working-capital assumptions of Marlow and see the plug respond. Try pushing growth up to 40% and watch the loan, the leverage and the surplus or shortfall.

<!-- visual:i1-1 -->

### Variants and edge cases

- **Average-balance interest.** If interest is charged on the average of the opening and closing loan, replace $rB_1$ with $r(B_0 + B_1)/2$. The same algebra gives $B^\ast = \dfrac{X - k\,EBIT + k r B_0 / 2}{1 - kr/2}$. Exercise 1.9 asks you to derive it.
- **Negative plug.** If $B^\ast < 0$ the firm does not need a loan. The forecast is then incomplete, because a negative loan means the firm is a lender. Rerun it with $B = 0$ and put the surplus into cash, dividends or repurchases, as the lecture's balancing rule says.
- **Year-end only.** The method forecasts balances on a date. A business whose cash needs peak within the year may need a larger credit line than the year-end plug suggests.
- **Equity issues.** We assumed none. Section 1.9 explains why that matters.

## 1.7 Where the money goes: sources and uses of funds

Wilson Lumber 1 (B23) asks a diagnostic question before any forecast: *why does Mr. Wilson have to borrow money despite a record of profitable operations?* The suggested tool is a **statement of sources and uses of funds** over a period. The rules in the assignment are short and worth memorising:

- Compare the balance sheets at the start and end of the period.
- An asset that increased is a **use** of funds; an asset that decreased is a **source**.
- A liability or equity item that increased is a **source**; one that decreased is a **use**.

The logic: raising a liability brings money in, buying an asset sends it out, and a falling asset (cash drawn down, receivables collected) frees money.

> **Worked example 1.5: sources and uses for an invented firm (Kestrel Tools)**
>
> | Item | Year 0 | Year 3 | Change | Source or use |
> |---|---|---|---|---|
> | Cash | 40 | 30 | $-10$ | Source 10 |
> | Receivables | 120 | 210 | $+90$ | Use 90 |
> | Inventories | 160 | 290 | $+130$ | Use 130 |
> | Net fixed assets | 300 | 380 | $+80$ | Use 80 |
> | Accounts payable | 70 | 160 | $+90$ | Source 90 |
> | Bank loan | 130 | 280 | $+150$ | Source 150 |
> | Long-term debt | 100 | 90 | $-10$ | Use 10 |
> | Equity | 320 | 380 | $+60$ | Source 60 |
>
> Total assets rose from 620 to 910, and both sides balance in each year. Uses add up to $90 + 130 + 80 + 10 = 310$; sources to $10 + 90 + 150 + 60 = 310$. They must be equal. The identity holds at both dates, so the change in total assets equals the change in total liabilities plus equity. Write that as (asset increases) $-$ (asset decreases) $=$ (liability and equity increases) $-$ (liability and equity decreases) and move the two "decrease" terms to the opposite sides: uses (asset increases plus liability and equity decreases) equal sources (asset decreases plus liability and equity increases).
>
> Reading: Kestrel needed 310. Receivables and inventories alone absorbed 220. Retained earnings supplied only 60 and suppliers 90, so the bank supplied 150. The firm is profitable (equity rose) and still borrows, because the growth of working capital outran retained profit.

This is exactly the structure of the answer the Wilson case seeks. It prepares the forecast of Section 1.5: the sources and uses table is the past version of $\Delta A - \Delta SL - (1-d)NI$.

## 1.8 Scenario forecasts and the price of trade credit

### The Wilson Lumber 2 assignment

The second assignment (B31) turns from diagnosis to prediction. It asks whether a \$325,000 line of credit will cover Mr. Wilson's foreseeable needs and how much he will have to borrow to finance expected sales. It also asks whether, as an adviser, you would recommend further expansion and more debt, and whether, as banker, you would lend and on what conditions. The students are told to assume sales reach \$2.5 million in 1985, and to build pro forma statements for 1985 to 1988 under three scenarios: sales grow 25% a year in 1986 to 1988 with payables staying at 55 days; sales grow 25% and payables are paid by the tenth day to earn a 2% discount; sales grow 14% with the discount taken.

The retained materials give us the assignment text and the lecture's method but not the case exhibits (Wilson's own statements). We therefore cannot reproduce Wilson's numbers, and we do not invent them. Instead we run the same *three scenarios* on an invented firm, Alder Timber, to show how the plug responds, and we derive from scratch the economics of the discount.

### Alder Timber: the setup

Year 0 sales are 2,000. Cost of goods sold is 75% of sales (before any discount) and equals purchases; operating expenses (including depreciation) are 12% of sales. Cash is constant at 50; receivables are 40 days of sales; inventories 90 days of COGS; net fixed assets 20% of sales; accruals 3% of sales. In year 0 payables are 55 days of purchases, the bank loan is 400, and equity is whatever balances: 353.0. Interest is 9% on the year-end loan, tax 30%, payout ratio 25%. Each year the plug is found with the closed form of Theorem 1.1.

| Scenario | Quantity | Year 1 | Year 2 | Year 3 |
|---|---|---|---|---|
| 1. Growth 25%, payables 55 days | Sales | 2,500.0 | 3,125.0 | 3,906.3 |
| | Payables | 282.5 | 353.2 | 441.5 |
| | Bank loan | 425.2 | 453.0 | 483.9 |
| 2. Growth 25%, pay by day 10 for 2% discount | Payables | 50.3 | 62.9 | 78.7 |
| | Net income | 213.5 | 272.5 | 346.5 |
| | Bank loan | 638.6 | 709.6 | 794.1 |
| 3. Growth 14%, pay by day 10 for 2% discount | Sales | 2,280.0 | 2,599.2 | 2,963.1 |
| | Payables | 45.9 | 52.3 | 59.7 |
| | Bank loan | 554.4 | 521.8 | 479.3 |

Three things to notice. First, in scenario 1 the loan grows only modestly (400 to 484) over three years of 25% growth, because the 55-day payables, a form of free supplier credit, grow with purchases. Second, moving to the 10-day payment cuts payables by roughly 230 in year 1, and the bank must make up the difference, so the year-1 loan jumps from 425.2 to 638.6. A line of credit sized to scenario 1 would be badly short in scenario 2. Third, the same payment policy at 14% growth (scenario 3) needs a smaller and, after year 1, *falling* loan, because slower growth absorbs less working capital and lets profits retire debt. The comparison between scenarios 2 and 3 is the lesson of the assignment: the funding need depends at least as much on the growth plan as on the payment policy (by year 3 the change of growth rate moves the loan by about 315, the change of payment policy by about 310).

### Is the discount worth taking?

> **Worked example 1.6: the price of trade credit**
>
> A supplier offers a 2% discount for payment by day 10 and otherwise expects payment by day 55. Per 100 of invoice, you pay 98 on day 10, or 100 on day 55. Skipping the discount means borrowing 98 for 45 days and repaying 100, which is a cost of $2/98 = 2.04\%$ per 45-day period. There are $365/45 = 8.11$ such periods in a year, and the interest compounds, so the effective annual rate is $(100/98)^{365/45} - 1 = 17.8\%$.
>
> If the firm can borrow from its bank at 9%, it is cheaper to borrow from the bank and take the discount. Alder's year-1 numbers confirm this. Purchases without discount are $0.75 \times 2{,}500 = 1{,}875$; with the discount, $1{,}837.5$, saving $37.5$. Payables fall from $1{,}875 \times 55/365 = 282.5$ to $1{,}837.5 \times 10/365 = 50.3$, a decline of 232.2 that the bank must fund. The interest on 232.2 at 9% is 20.9, less than the 37.5 saving. The net pre-tax gain is therefore about 16.6, and it shows in the model: scenario 2 has a *larger* loan but also a larger net income (213.5 against 200.7 in scenario 1). The full model's pre-tax gain is slightly higher, $(213.5 - 200.7)/0.7 = 18.3$, because the cheaper purchases also lower inventories (90 days of a smaller COGS), so the loan rises by 213.3 rather than 232.2.

The decision rule is a comparison of two costs of money, which is the first place in this course where the time value of money from 15.401 appears. Two limits apply. The 17.8% assumes the firm could really pay on day 55 without penalty; stretching payments past the due date has costs not in the formula. And the bank must actually be willing to lend more, which, as the third assignment question about conditions suggests, is a separate issue from whether the arithmetic favours the discount. The course summary notes the recurring tension: product-market goals (fast growth) against financial goals (modest leverage) (Lecture 5b Capital Structure 2, slide 49).

## 1.9 Sustainable growth

### The shortcut

The plug forecast needs a full set of assumptions. Often you want a first answer from three or four numbers: can this firm grow at 20% a year without going back to its owners or its lenders for more than they would normally give? The course summary offers a one-line tool, the **sustainable growth rate**:

$$
g^\ast = (1-d)\times ROE ,
$$

where $d$ is the dividend payout ratio and $ROE = NI/NW_0$ is the net income *of the year in question* divided by *opening* net worth. In the DuPont expansion below, $A$ and $NW$ are likewise opening balances and $S$ is that year's sales. The slides describe it as "a (very rough) measure of how fast you can grow Assets without increasing your leverage ratio or issuing equity" (Wrap-up of Financing: capital structure theories, slide 6).

### Derivation

The formula is not a rule of thumb; it follows from two conditions. Let $A_0$ and $NW_0$ be assets and net worth at the start of the year, with leverage $\lambda = A_0/NW_0$.

*Condition 1: no new equity.* Net worth grows only by retained earnings: $\Delta NW = (1-d)\,NI$.

*Condition 2: constant leverage.* Assets must stay at the same multiple of net worth, $A_1 = \lambda NW_1$, so $\Delta A = \lambda\,\Delta NW$.

The growth rate of assets is then

$$
g = \frac{\Delta A}{A_0} = \frac{\lambda\,\Delta NW}{\lambda\, NW_0} = \frac{\Delta NW}{NW_0} = \frac{(1-d)\,NI}{NW_0} = (1-d)\,ROE = g^\ast .
$$

The $\lambda$ cancels, so under the two conditions assets and equity grow at the same rate, and that rate is the plowback ratio $(1-d)$ times ROE. If assets grow faster than $g^\ast$, one of the conditions must break: either new equity is issued or leverage rises.

Expanding ROE with the DuPont identity of Section 1.3 gives the four levers named in the slide:

$$
g^\ast = (1-d)\times \frac{NI}{S} \times \frac{S}{A} \times \frac{A}{NW} .
$$

The sustainable growth rate rises when dividends fall (the first factor), when the profit margin rises, when asset turnover rises, and when leverage rises (Wrap-up of Financing: capital structure theories, slide 6). The first factor is a choice about payout; the second and third are about operations; only the last is a financing choice.

> **Worked example 1.7: Marlow's sustainable growth**
>
> From Worked example 1.4: year 0 net income was $(0.15 \times 4{,}000 - 0.08 \times 700)(1 - 0.30) = (600 - 56)(0.7) = 380.8$. Opening equity was 1,300, so $ROE = 380.8/1{,}300 = 29.3\%$. With payout 40%, $g^\ast = 0.6 \times 29.3\% = 17.6\%$.
>
> *Check the claim.* Grow assets at $g^\ast$: $2{,}500 \times 1.1758 = 2{,}939.4$. Net worth grows by retained earnings $0.6 \times 380.8 = 228.5$ to 1,528.5, which is also 1.1758 times 1,300. Leverage is unchanged: $2{,}939.4/1{,}528.5 = 1.923 = 2{,}500/1{,}300$.
>
> *Compare with the plug.* Marlow plans 20% growth, which is above the 17.6% computed from year-0 income, so the shortcut warns that the two conditions may not both hold. The plug forecast of Worked example 1.4 gives a finer answer. It issues no equity and the loan rises by 105, yet leverage does not rise: $A/NW$ goes from $2{,}500/1{,}300 = 1.923$ to $2{,}980/1{,}575.4 = 1.892$. The reason is that the shortcut used *last year's* income. The forecast year's net income is 458.9, about 20.5% above 380.8, because EBIT grows 20% while interest grows only about 15% (from 56 to 64.4). On opening equity that is $ROE = 458.9/1{,}300 = 35.3\%$, and $0.6 \times 35.3\% = 21.2\%$, which is above the planned 20%. So with the forecast year's income Marlow can sustain its plan, and with last year's income it appears slightly short. Moral: $g^\ast$ is only as good as the income figure fed into it, and the plug is the exact calculation that the shortcut approximates. (The loan still rises because working capital grows by more than the cash that suppliers and profits supply; a rising loan does not by itself mean rising leverage.)

The next interactive lets you change the four levers and the planned growth. It reports $g^\ast$, the ratio $g/g^\ast$, and the equity shortfall or surplus implied by the gap.

<!-- visual:i1-2 -->

### What the formula does and does not say

The summary slide gives four key points, and the first two are warnings (Wrap-up of Financing: capital structure theories, slide 7):

- **Key Point 0.** The concept does not tell you whether growing is good or not. $g^\ast$ is a feasibility benchmark, not a target. General Dynamics grew sales while destroying value (Section 1.1).
- **Key Point 1.** It matters only if you cannot or will not raise equity and cannot let the debt-to-equity ratio increase. A firm happy to issue shares, or to lever up, is not constrained by $g^\ast$.
- **Key Point 2.** It gives a quick picture of the firm's general dynamics: cash cows ($g \ll g^\ast$) or finance junkies ($g \gg g^\ast$). Section 1.10 develops this.
- **Key Point 3.** Financial and business strategies cannot be set independently. A growth plan implies a financing plan, and a financing constraint limits the growth plan.

Assumptions hidden in the formula: margin, turnover, leverage and payout stay constant over the year; there is no share issuance or repurchase; and equity is book value. ROE uses opening equity: the Apex table in the next section reproduces the slide's figures only with that convention. Beyond the course: if you use *ending* equity instead, the formula becomes $g = b\,ROE_{\text{end}} / (1 - b\,ROE_{\text{end}})$ with $b = 1-d$. Exercise 1.11 asks you to show this.

## 1.10 Cash cows, finance junkies and the Apex case

### Two kinds of firm

Compare actual growth $g$ with $g^\ast$. If $g$ is far below $g^\ast$, retained earnings exceed what growth consumes, and cash piles up or debt shrinks: a **cash cow**. If $g$ is far above $g^\ast$, the firm needs outside money each year to keep leverage stable: a **finance junkie**. The slide uses the symbols $g \ll g^\ast$ and $g \gg g^\ast$ without a numeric threshold; we use the words qualitatively, and the interactive of this chapter uses an author-chosen band for display only.

### Apex: a cash cow

The slides develop an example, the Apex Corporation, again in the capital-structure module. Its figures for 1988 to 1992 (Wrap-up of Financing: capital structure theories, slides 30 to 36), in millions of dollars: net income 277.9, 306.2, 348.4, 396.0, 445.9; total assets 1,510.9, 1,611.3, 1,862.2, 2,090.7, 2,370.3; net worth 991.5, 1,035.3, 1,178.0, 1,322.0, 1,472.8; cash 358.8, 322.9, 436.6, 493.8, 593.3; total debt 7.8, 10.3, 13.7, 10.3, 13.9. Earnings per share rise from 1.75 to 2.84 and dividends per share from 1.00 to 1.70.

> **Worked example 1.8: rebuilding Apex's sustainable growth table**
>
> For 1992: opening net worth is 1,322.0, so $ROE = 445.9/1{,}322.0 = 0.337$. The payout ratio is DPS/EPS $= 1.70/2.84 = 0.599$ and plowback $= 0.401$. Then $g^\ast = 0.401 \times 0.337 = 0.135$. The slide shows 0.34, 0.60 and 0.14 after rounding. Actual asset growth was $2{,}370.3/2{,}090.7 - 1 = 13.4\%$.
>
> Repeat for 1989 to 1991: $g^\ast$ is 12.6%, 13.4% and 13.5%, against asset growth of 6.7%, 15.6% and 12.3%. Only in 1990 did assets grow faster than $g^\ast$. The slide's verdict, "in most years assets grew slower than the sustainable rate", checks out, and the firm never raised outside funds: a cash cow.
>
> *Why is $g^\ast$ high despite low leverage and a 60% payout?* Decompose 1992 with opening assets 2,090.7: $ROA = 445.9/2{,}090.7 = 0.213$ and leverage $= 2{,}090.7/1{,}322.0 = 1.58$, so $ROE = 0.213 \times 1.58 = 0.337$. ROA splits into margin $445.9/3{,}799 = 0.117$ and turnover $3{,}799/2{,}090.7 = 1.82$. The slide's wording: high profit margins and asset turnover offset the mechanical effect of low leverage and high payout.
>
> The leverage evidence: debt over total assets is below 1% in every year (0.5% to 0.7%), and net of cash, $(D - \text{Cash})/A = (13.9 - 593.3)/2{,}370.3 = -24\%$. Apex's cash is more than forty times its debt.

The figure compares actual asset growth with $g^\ast$ for each year.

<!-- visual:f1-4 -->

### Apex in 1993: the plug under a profit squeeze

The slide then runs a one-year forecast with the method of Section 1.5: sales grow 11%, but the profit margin falls to 7%.

> **Worked example 1.9: Apex 1993**
>
> *Sales:* $3{,}799 \times 1.11 \approx 4{,}216$. *Net income:* $0.07 \times 4{,}216 = 295$. *Retained earnings* at payout 60%: $0.4 \times 295 = 118$. *Net worth:* $1{,}473 + 118 = 1{,}591$.
>
> *Assets:* cash stays at 593 and all other assets grow 11%: $593 + (2{,}370 - 593) \times 1.11 = 2{,}566$. *Payables and other non-interest-bearing liabilities* (884) grow 11% to 981.
>
> *Plug:* $2{,}566 - 1{,}591 - 981 = -6$ (with unrounded numbers, $-6.8$; the slide rounds first). In 1992 the same plug (the debt) was $2{,}370 - 1{,}473 - 884 = 13$ (the slide shows 14, from unrounded numbers). The external funding need is $-6 - 14 = -20$: Apex has about 20 of excess internal funds even though profits dropped.

Apex has no interest circularity worth solving: its debt is tiny, so interest is negligible. The lesson is the pairing of tools: the plug gives the number, and the sustainable-growth comparison explains why the number is negative. Apex's management, the slides note, has not tried to raise leverage voluntarily; a cash cow can end up with too little leverage if it follows financing habits blindly and ignores the trade-offs studied in the next chapters (Wrap-up of Financing: capital structure theories, slide 23).

### The mirror image

The lecture notes elsewhere that fast-growing firms reluctant to issue equity end up with debt ratios above the level a checklist of tax shields and distress costs would suggest (Lecture 5b Capital Structure 2, slide 49). That is the tension noted in the Wilson case. Alder Timber in Scenario 2 is a small example: by year 3 its bank loan is 40% of assets, against 24% in Scenario 1, and the bank is its only outside source.

Strategy follows. A cash cow must decide what to do with the cash: invest, repay, pay out, or change its capital structure. A finance junkie must decide how to keep financing: slow down, retain more, accept more leverage, or issue equity. Neither decision is purely financial. Key Point 3 says exactly this.

## 1.11 Writing the decision memorandum

The course assesses the cases through short memoranda: a "professional memo to the decision maker", teams of three or four, "two pages (not counting charts and tables)", double spaced, 11 or 12 point font, with Wilson I and II counting as a single case (LN01 Introduction, slides 4 and 5). The first Wilson assignment asks for a memo that is "typed, short, precise and to the point". The format teaches a skill that this chapter has made concrete.

A memorandum for a funding decision answers four questions in order. We suggest this structure as the author's advice, not as a course requirement.

1. **Recommendation first.** State the decision (lend, do not lend, lend with conditions) and the amount.
2. **The number and where it comes from.** The funding need, in one sentence, with the assumptions that drive it: growth, margin, working-capital days.
3. **Sensitivity.** The funding need if the key assumption is wrong. The Alder table shows how the answer moves with the payment policy and the growth rate.
4. **Conditions and alternatives.** What would reduce the risk: a smaller growth plan, equity, covenants, a different source.

Everything else goes into exhibits. Exercise 1.17 asks you to write one.

## 1.12 Exercises

1. **(Concept)** For each decision, say whether it is mainly an investment decision (asset side) or a financing or payout decision (liability side), and name the balance-sheet line that changes first: (a) building a new warehouse; (b) issuing bonds to pay for it; (c) repurchasing shares with surplus cash; (d) giving customers 60 days to pay instead of 30; (e) paying suppliers in 10 days instead of 55.
2. **(Computation)** Linden Cycles has cash 90, receivables 210, inventories 300, net fixed assets 400; accounts payable 180, accrued expenses 40, notes payable 80, long-term debt 250, equity 450. Check that it balances, build the common-size balance sheet, compute the current ratio, and say what fraction of assets is financed by spontaneous (non-interest-bearing) liabilities.
3. **(Computation)** A firm has sales 3,650, COGS 2,555, purchases 2,500, receivables 300, inventories 350, accounts payable 250, EBIT 400 and interest expense 50. Compute the collection period, days of inventory, payables period, the sum "collection period plus days of inventory minus payables period", gross margin and interest coverage. Interpret the sum.
4. **(Computation)** Firm P has margin 2%, asset turnover 4.0 and leverage $A/NW = 2.5$. Firm Q has margin 12.5%, turnover 0.8 and leverage 2.0. Compute each ROE and ROA. Then compute P's ROE if its margin falls to 1.5%, and say what fall in P's turnover would have the same effect.
5. **(Application)** In the style of the unidentified-industries case, match each profile (invented numbers) to one of: commercial bank, software developer, discount retailer. Profile X: cash 62% of assets, receivables 8%, inventories 1%, net plant 10%, no debt, margin 28%, turnover 0.8, leverage 1.2. Profile Y: receivables (loans) 80% of assets, notes payable 55% of assets, leverage 12, turnover 0.09, margin 12%. Profile Z: inventories 45% of assets, plant 35%, payables 18%, turnover 3.2, margin 3%, leverage 1.9. Compute ROE for each and explain the clues.
6. **(Computation)** Tern Marine has, at year 0 and year 2: cash 25 and 45; receivables 90 and 130; inventories 110 and 160; net fixed assets 275 and 310; payables 60 and 85; bank loan 40 and 95; long-term debt 150 and 150; equity 250 and 315. Build the statement of sources and uses, check that it balances, and say what share of the uses was financed by retained earnings.
7. **(Computation)** A firm has assets 800 (all proportional to sales), spontaneous liabilities 200, bank loan 150 and equity 450. Sales are 1,000 and are forecast to grow 20%. Net income is 8% of sales, and the payout ratio is 50%. There is no interest term. Find the new bank loan and the external funding need. Compute $g^\ast$ from year-0 data and say whether the firm is a cash cow or a finance junkie.
8. **(Proof)** Take $X = 500$, $EBIT = 200$, $r = 10\%$, $t = 40\%$, $d = 50\%$. (a) Compute $k$ and the closed-form loan. (b) Start the iteration at $B^{(0)} = 0$ and compute three rounds. (c) Show that the error after each round is $kr$ times the previous error, and find how many rounds guarantee an error below 0.01.
9. **(Derivation)** Same data as Exercise 8 with opening loan $B_0 = 400$. Derive the loan when interest is charged on the average balance, $r(B_0+B_1)/2$, and compute it. Compare with the year-end-interest answer.
10. **(Application)** A supplier sells on terms "1.5/10, net 40": 1.5% discount if paid by day 10, otherwise full payment on day 40. (a) Find the effective annual rate of skipping the discount. (b) Annual purchases are 3,000 and the bank charges 12%. By how much do payables fall if the firm takes the discount, what is the extra interest, and what is the saving? Is it worth it?
11. **(Proof)** (Beyond the course.) Let $b = 1-d$ and let $ROE_{\text{end}} = NI/NW_1$. Assuming no new equity, show that the growth of net worth is $g = b\,ROE_{\text{end}}/(1 - b\,ROE_{\text{end}})$. For $b = 0.6$ and $ROE_{\text{end}} = 20\%$ find $g$, and check it against $b \times NI/NW_0$ for $NW_0 = 1{,}000$.
12. **(Computation)** (Adapted from the Apex example, wrap-up of financing.) Redo Apex 1993 with sales growth 11% but profit margin falling to 5% instead of 7%. Use 1992 net worth 1,473, cash 593, total assets 2,370, payables and other liabilities 884, debt 13, payout 60%. Find the plug and the external funding need. At what margin is the external funding need exactly zero?
13. **(Application)** Classify each firm, given $g^\ast$ from the four levers: Firm A has margin 10%, turnover 1.5, leverage 1.5, payout 50%, planned growth 3%. Firm B has margin 4%, turnover 2.0, leverage 3.0, payout 10%, planned growth 40%. Firm C has margin 6%, turnover 1.0, leverage 2.0, payout 30%, planned growth 9%. For A with assets 1,000, how much of retained earnings is not needed to hold leverage constant?
14. **(Computation)** A firm has margin 5%, turnover 2.0 and payout 40%. What leverage $A/NW$ would let it grow at 20% a year with no new equity? What fraction of its assets would then be financed by liabilities?
15. **(Concept)** True or false, with a reason: (a) A high $g^\ast$ means the firm should grow fast. (b) A firm that can freely issue equity is constrained by $g^\ast$. (c) Cutting dividends raises $g^\ast$. (d) Raising asset turnover raises $g^\ast$ if everything else is fixed. (e) If $g < g^\ast$, retained earnings exceed the equity needed to hold leverage constant.
16. **(Computation)** Using the lecture's leverage table (total debt/total assets: firm, industry mean, standard deviation), compute $z$ for Consolidated Edison (0.29; 0.35; 0.05), IBP (0.19; 0.31; 0.24) and American Stores (0.31; 0.35; 0.20). Which is most unusual, and why might a small standard deviation make the same gap look bigger?
17. **(Application)** Using the data of Exercise 7, write a recommendation memo of no more than 120 words for a banker asked to lend. Include the funding need, one sensitivity (margin 6%, and growth 10%) and one condition.

### Solutions

> **Solution 1.1**
>
> (a) Investment; net fixed assets rise first. (b) Financing; long-term debt rises. (c) Payout (the financing side of the sheet): equity falls and cash falls. (d) Investment in working capital: receivables rise, since each sale is now outstanding twice as long. (e) Financing: payables fall, so a spontaneous source of funds is lost and some other source must replace it. Items (d) and (e) show that operating policies are financing decisions in disguise.

> **Solution 1.2**
>
> Assets: $90 + 210 + 300 + 400 = 1{,}000$. Liabilities and equity: $180 + 40 + 80 + 250 + 450 = 1{,}000$. It balances.
>
> Common-size: cash 9%, receivables 21%, inventories 30%, fixed assets 40%; payables 18%, accruals 4%, notes 8%, long-term debt 25%, equity 45%.
>
> Current assets are $90 + 210 + 300 = 600$ and current liabilities $180 + 40 + 80 = 300$, so the current ratio is $600/300 = 2.0$. Spontaneous liabilities are $180 + 40 = 220$, which is 22% of assets.

> **Solution 1.3**
>
> Collection period $= 365 \times 300/3{,}650 = 30$ days. Days of inventory $= 365 \times 350/2{,}555 = 50$ days. Payables period $= 365 \times 250/2{,}500 = 36.5$ days. The sum $30 + 50 - 36.5 = 43.5$ days. Gross margin $= (3{,}650 - 2{,}555)/3{,}650 = 30\%$. Interest coverage $= 400/50 = 8$.
>
> The 43.5 days is how long, on average, a unit of cash is tied up between paying suppliers and collecting from customers (the "cash conversion cycle", our name for it, not the lecture's). Each extra day costs the firm one day of sales (or purchases) in financing, which is why payables policy matters (Section 1.8).

> **Solution 1.4**
>
> P: $ROA = 0.02 \times 4.0 = 8\%$, $ROE = 0.08 \times 2.5 = 20\%$. Q: $ROA = 0.125 \times 0.8 = 10\%$, $ROE = 0.10 \times 2.0 = 20\%$. The two have the same ROE by different routes: P by volume, Q by margin.
>
> If P's margin falls to 1.5%, $ROE = 0.015 \times 4.0 \times 2.5 = 15\%$. The same effect from turnover: need $0.02 \times T \times 2.5 = 0.15$, so $T = 3.0$. A 25% fall in turnover (4.0 to 3.0) equals a 25% fall in margin (2% to 1.5%), because ROE is the product of the three factors.

> **Solution 1.5**
>
> $ROE_X = 0.28 \times 0.8 \times 1.2 = 26.9\%$. $ROE_Y = 0.12 \times 0.09 \times 12 = 13.0\%$. $ROE_Z = 0.03 \times 3.2 \times 1.9 = 18.2\%$.
>
> X is the software developer: mostly cash, no debt, almost no inventory or plant, a very high margin and low turnover. Y is the bank: its main asset is receivables (loans), funded by borrowing (notes payable), with very high leverage and tiny turnover. Z is the discount retailer: inventory-heavy, thin margin, high turnover. These matches mirror the clues of Section 1.4, and they are judgements from the pattern, not proofs.

> **Solution 1.6**
>
> Changes: cash $+20$ (use), receivables $+40$ (use), inventories $+50$ (use), fixed assets $+35$ (use), payables $+25$ (source), bank loan $+55$ (source), long-term debt $0$, equity $+65$ (source).
>
> Uses $= 20 + 40 + 50 + 35 = 145$. Sources $= 25 + 55 + 65 = 145$. They balance; total assets rose from $25 + 90 + 110 + 275 = 500$ to $645$, an increase of 145.
>
> Retained earnings (the rise in equity, assuming no share issue) financed $65/145 = 44.8\%$. Suppliers financed 17.2% and the bank 37.9%.

> **Solution 1.7**
>
> New assets $= 800 \times 1.2 = 960$; spontaneous liabilities $= 240$. Sales are 1,200, so $NI = 0.08 \times 1{,}200 = 96$ and retained earnings $= 0.5 \times 96 = 48$, giving $NW_1 = 498$. The bank loan is $960 - 240 - 498 = 222$ and the external funding need is $222 - 150 = 72$.
>
> Year-0 $NI = 0.08 \times 1{,}000 = 80$, $ROE = 80/450 = 17.8\%$, $g^\ast = 0.5 \times 17.8\% = 8.9\%$. Planned growth of 20% is more than twice $g^\ast$, so the firm is a finance junkie, consistent with leverage rising from $800/450 = 1.78$ to $960/498 = 1.93$.

> **Solution 1.8**
>
> (a) $k = (1-0.5)(1-0.4) = 0.3$. $B^\ast = (500 - 0.3 \times 200)/(1 - 0.3 \times 0.1) = 440/0.97 = 453.61$.
>
> (b) $B^{(1)} = 500 - 0.3(200 - 0) = 440$. $B^{(2)} = 500 - 0.3(200 - 44) = 453.2$. $B^{(3)} = 500 - 0.3(200 - 45.32) = 453.596$.
>
> (c) Errors: $440 - 453.608 = -13.608$; $453.2 - 453.608 = -0.408$; $453.596 - 453.608 = -0.012$. Each is 0.03 times the previous one ($0.408/13.608 = 0.030$), as Theorem 1.1 says since $kr = 0.03$. The initial error is $453.608$. After $n$ rounds it is $453.608 \times 0.03^n$; $n = 3$ gives $0.012$, which is above 0.01, and $n = 4$ gives $0.0004$. So four rounds from a zero start are guaranteed.

> **Solution 1.9**
>
> The loan solves $B_1 = X - k\,(EBIT - r(B_0 + B_1)/2)$. Expand: $B_1 = X - k\,EBIT + \frac{kr}{2}B_0 + \frac{kr}{2}B_1$, so $B_1\left(1 - \frac{kr}{2}\right) = X - k\,EBIT + \frac{kr}{2}B_0$. With $k = 0.3$, $r = 0.1$, $B_0 = 400$: $kr/2 = 0.015$, so $B_1 = (440 + 0.015 \times 400)/0.985 = 446/0.985 = 452.79$.
>
> Check: interest $= 0.1 \times (400 + 452.79)/2 = 42.64$; retained $= 0.3 \times (200 - 42.64) = 47.21$; $500 - 47.21 = 452.79$. The year-end version gave 453.61, a difference of 0.82, because interest on the average balance is slightly smaller.

> **Solution 1.10**
>
> (a) Skipping costs 1.5 on 98.5 for 30 days: $(1/0.985)^{365/30} - 1 = 20.2\%$.
>
> (b) Payables at 40 days of purchases: $3{,}000 \times 40/365 = 328.77$. With the discount the purchases are $2{,}955$ and payables at 10 days $= 2{,}955 \times 10/365 = 80.96$. The fall is $247.81$. Extra interest at 12% is $0.12 \times 247.81 = 29.74$. The saving is $0.015 \times 3{,}000 = 45$. Net gain $= 15.26$. Take the discount. The saving divided by the extra funding is 18.2%, so a bank rate above 18.2% would reverse the decision.

> **Solution 1.11**
>
> Let $NW_1 = NW_0(1+g)$ and $\Delta NW = b\,NI$. Since $NI = ROE_{\text{end}}\,NW_1$, $NW_1 = NW_0 + b\,ROE_{\text{end}}\,NW_1$, so $NW_1(1 - b\,ROE_{\text{end}}) = NW_0$ and $1 + g = 1/(1 - b\,ROE_{\text{end}})$. Subtract 1: $g = b\,ROE_{\text{end}}/(1 - b\,ROE_{\text{end}})$.
>
> With $b = 0.6$ and $ROE_{\text{end}} = 0.2$: $b\,ROE_{\text{end}} = 0.12$, $g = 0.12/0.88 = 13.64\%$. Check: $NW_1 = 1{,}000/0.88 = 1{,}136.36$, $NI = 0.2 \times 1{,}136.36 = 227.27$, and $b \times NI/NW_0 = 0.6 \times 0.22727 = 13.64\%$.

> **Solution 1.12**
>
> Sales $= 3{,}799 \times 1.11 = 4{,}216.9$; $NI = 0.05 \times 4{,}216.9 = 210.8$; retained $= 0.4 \times 210.8 = 84.3$; $NW_1 = 1{,}557.3$. Assets $= 593 + 1{,}777 \times 1.11 = 2{,}565.5$. Liabilities $= 884 \times 1.11 = 981.2$. Plug $= 2{,}565.5 - 1{,}557.3 - 981.2 = 26.9$. External funding need $= 26.9 - 13 = 13.9$: a small borrowing need replaces the surplus of Worked example 1.9.
>
> Zero need means plug $= 13$: $2{,}565.47 - 981.24 - 1{,}473 - 0.4\,m \times 4{,}216.89 = 13$, so $0.4\,m \times 4{,}216.89 = 98.23$ and $m = 5.82\%$. The margin where Apex neither borrows nor has a surplus is about 5.8%.

> **Solution 1.13**
>
> A: $ROE = 0.10 \times 1.5 \times 1.5 = 22.5\%$, $g^\ast = 0.5 \times 22.5\% = 11.25\%$; planned 3% is far below, so a cash cow. B: $ROE = 0.04 \times 2 \times 3 = 24\%$, $g^\ast = 0.9 \times 24\% = 21.6\%$; planned 40% is almost twice $g^\ast$, so a finance junkie. C: $ROE = 0.06 \times 1 \times 2 = 12\%$, $g^\ast = 0.7 \times 12\% = 8.4\%$; planned 9% is within a whisker, so near balance.
>
> For A with assets 1,000: net worth $= 1{,}000/1.5 = 666.7$, $NI = 0.225 \times 666.7 = 150$, retained $= 75$. Growth of 3% needs net worth to rise by $0.03 \times 666.7 = 20$ to hold leverage. The surplus is $75 - 20 = 55$.

> **Solution 1.14**
>
> $g^\ast = (1-d)\,ROE$, so $ROE = 0.20/0.6 = 33.3\%$. Then leverage $= ROE/(\text{margin} \times \text{turnover}) = 0.3333/(0.05 \times 2.0) = 3.33$. Liabilities finance $1 - 1/3.33 = 70\%$ of assets. Check: $0.6 \times 0.05 \times 2.0 \times 3.33 = 0.20$.

> **Solution 1.15**
>
> (a) False (Key Point 0): $g^\ast$ is a feasibility benchmark, not a value judgement. (b) False (Key Point 1): such a firm can fund faster growth with new shares. (c) True: lowering $d$ raises the plowback ratio $(1-d)$. (d) True: turnover is a factor of $g^\ast$. (e) True: with leverage constant, the equity needed is $g\,NW_0$, and retained earnings are $g^\ast NW_0$, which is larger when $g < g^\ast$.

> **Solution 1.16**
>
> Con Edison: $(0.29 - 0.35)/0.05 = -1.2$. IBP: $(0.19 - 0.31)/0.24 = -0.5$. American Stores: $(0.31 - 0.35)/0.20 = -0.2$. Con Edison is the most unusual (1.2 standard deviations below its industry mean). Its raw gap (0.06) is smaller than IBP's (0.12), but the standard deviation is small: utilities cluster tightly around 0.35, so a firm 0.06 below is far from its peers, while the meat-packing industry is widely spread and IBP's larger gap is unremarkable there. A given gap looks bigger when the standard deviation is small.

> **Solution 1.17**
>
> Model memo (about 110 words). *Recommendation: lend, raising the limit by 90 (from 150 to 240).* The firm earns 8% on sales, retains half, and plans 20% growth, which needs a loan of 222 against 150 today: an increase of 72. At growth of 10% the increase is only 16; at 6% margin and 20% growth it is 84. The growth plan is more than twice what profits can fund (sustainable growth 8.9%), so leverage rises from 1.78 to 1.93. Conditions: draw only against the growth plan, and require that payout stay at or below 50% while the loan exceeds 200. If growth slips, the loan shrinks accordingly.
>
> Numbers: margin 6%: $NI = 72$, retained 36, $NW_1 = 486$, loan $960 - 240 - 486 = 234$, need 84. Growth 10%: assets 880, liabilities 220, $NI = 88$, retained 44, $NW_1 = 494$, loan 166, need 16.

## 1.13 Summary

The balance sheet is where the two decisions of corporate finance meet: investments sit on the left and financing on the right, and the identity $A = SL + B + NW$ ties them together. Industries differ greatly in the shape of their balance sheets (ratios, DuPont drivers, leverage), and the shape reflects the business model.

To forecast external funding, forecast operations first, then solve the identity for the bank-loan plug:

$$
\text{external funding need} = \Delta A - \Delta SL - (1-d)\,NI .
$$

Interest creates a circle, which converges quickly and has a closed form: $B^\ast = (X - k\,EBIT)/(1-kr)$. The sustainable growth rate $g^\ast = (1-d)\,ROE$ is a quick feasibility check, equal to the growth that keeps leverage constant without new equity. Compare $g$ with $g^\ast$ to find cash cows and finance junkies, and remember Key Point 3: financial and business strategy cannot be set independently.

- The two policies: investment (assets) and financing and payout (liabilities).
- Common-size sheets, ratios and the DuPont identity turn a balance sheet into forecasting rules.
- Sources and uses explains the past; the plug forecasts the future.
- $g^\ast = (1-d)\times$ margin $\times$ turnover $\times$ leverage.
- $g \ll g^\ast$ means a cash cow; $g \gg g^\ast$ means a finance junkie.

## Sources

- MIT OpenCourseWare, 15.402 Finance Theory II, Spring 2003 (Dirk Jenter and Katharina Lewellen): https://ocw.mit.edu/courses/15-402-finance-theory-ii-spring-2003/
- LN01 Introduction (Dirk Jenter): the P&G and manufacturing-sector balance sheets, the case of the unidentified industries, the leverage table, the ratio list, pro forma assumptions and course requirements.
- Lecture 1b, Introduction and Case of the Unidentified Industries (Katharina Lewellen, 5 February 2003): investment and financing policy, General Dynamics, course outline and prerequisites.
- Assignment 1, Wilson Lumber 1, and Assignment 2, Wilson Lumber 2: the sources and uses method, the three scenarios and the plug-and-iterate instruction. The case exhibits are not in the retained materials.
- Wrap-up of Financing: forecasting and sustainable growth (pp. 1 to 7), and the Apex example in the same lecture (slides 30 to 36), used in Exercise 12.
- Supplementary (one slide, read via the research packet): the capital-structure lecture, slide 49, on the tension between growth and leverage.
- Exercise 12 is adapted from the Apex forecast in the wrap-up lecture. All other exercises, the Marlow, Alder and Kestrel examples, Theorem 1.1 and the average-balance and ending-equity derivations are the author's own. Items marked "Beyond the course" go beyond the retained materials.
