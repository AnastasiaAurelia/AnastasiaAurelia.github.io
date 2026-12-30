## 2.1 Where should the money come from?

A company has decided what it wants to do. It will build a plant, or double its research budget, or buy a competitor. Chapter 1 showed how to forecast how much outside money such a plan needs. That leaves a second question, and it is the one this chapter is about: *where should the money come from?*

The firm has three broad choices. It can use internal funds (cash it already holds, or cash it keeps by cutting dividends). It can borrow, from banks or by selling bonds. Or it can sell new shares, to a venture capitalist or in a public offering. The 15.402 lecture notes on capital structure open with exactly this list and then ask the question that organises the whole financing half of the course: is there an "optimal" mix of debt and equity, and more generally, can a firm add value on the *right-hand side* of its balance sheet, by following a good financial policy rather than by making good investments? (15.402, Capital Structure 1).

The two sides of the balance sheet give the course its vocabulary. The **left-hand side** (LHS) lists the firm's assets: plants, inventories, patents, the business itself. The **right-hand side** (RHS) lists the claims on those assets: debt and equity. Investment policy is about the LHS. Financing policy is about the RHS.

Ask a room of managers whether financing matters and most will say yes, emphatically. Debt is "cheaper" than equity, they will tell you. Borrowing raises earnings per share. Some investors like bonds and others like stock, so offering both must please more people. Each of these sounds sensible. Each is wrong, at least in the form just stated, and the reason is one of the most important results in finance: the **Modigliani–Miller theorem**. It says that, under conditions we shall state precisely, the value of a firm does not depend on how it is financed at all.

That sounds like a strange place to start a study of financing. Why spend a chapter proving that the thing you are studying does not matter? Because the theorem is a benchmark, in the way a frictionless plane is a benchmark in mechanics. Real planes have friction, and real financing decisions do matter. But you cannot understand *why* they matter, or how much, until you know exactly what would make them irrelevant. Every later chapter on financing (taxes and distress in Chapter 3, information and agency in Chapter 5, payout policy in Chapter 7) is a study of one way in which the conditions of this theorem fail.

The chapter proves the theorem three ways, as the course does. It then follows the consequences through: what leverage does to the risk and required return of equity, why earnings per share is a misleading guide, and why the most common argument for debt, that it is "cheaper", is a fallacy.

## 2.2 Capital structure: who has a claim on what

### The definition

The course defines it in one line: capital structure is the mix of claims against a firm's assets and free cash flow (15.402, LN04). Let us unpack that.

A firm's operating assets generate cash. After the firm has paid its suppliers, its workers and whatever investment it needs to keep going, what is left is the **free cash flow**, the cash that is available to the people who financed the firm. (Chapter 8 builds free cash flow carefully; here the idea is enough.) The free cash flow does not belong to anyone automatically. It is divided among *claimants* according to contracts: the bond indenture, the loan agreement, the corporate charter. Capital structure is the list of those contracts.

The simplest capital structure has one claim, common equity: the shareholders get everything. The next simplest has two, debt and equity. Debt promises a fixed payment and is paid first; equity gets whatever is left.

### What distinguishes one claim from another

The course lists six characteristics of financial claims (15.402, LN04):

- **Payoff structure.** Debt promises a fixed payment (interest and principal); equity's payoff is residual and has no upper limit.
- **Priority.** Debt is paid before equity. If the firm cannot pay its debt in full, the shareholders get nothing.
- **Maturity.** Debt comes due on a date; common equity never matures.
- **Restrictive covenants.** Loan agreements may forbid the firm to pay dividends, sell assets or borrow more unless certain ratios are met.
- **Voting rights.** Shareholders elect the board; bondholders usually do not vote.
- **Options.** A convertible bond lets its holder swap it for shares; a call provision lets the firm repay a bond early.

Real capital structures mix these features in endless ways: senior and junior debt, secured and unsecured loans, preferred stock, convertibles, warrants. The course deliberately focuses on the single most important dimension, *leverage*, the split between debt and equity, and asks how it can affect the value of the firm. So shall we. Everything we prove about debt and equity extends to any finer division of the cash flows, and Section 2.12 makes that extension explicit.

### Two ways to measure leverage

The standard measure of leverage is the **debt ratio**

$$
\frac{D}{D + E},
$$

where $D$ is the value of the firm's debt and $E$ the value of its equity. It answers the question: of every dollar of claims on the firm, how many cents are debt? A related measure is the **debt-to-equity ratio** $D/E$. The two carry the same information: if $D/(D+E) = w$ then $D/E = w/(1 - w)$. A debt ratio of 50% is a debt-to-equity ratio of 1; a debt ratio of 20% is a debt-to-equity ratio of 0.25.

Should $D$ and $E$ be book values (from the accounts) or market values (from prices)? For equity the difference is large. The book value of equity records what shareholders put in, plus retained earnings, at historical cost. The market value is what the shares are worth today, which reflects expectations about future cash flows. For a growing, profitable firm the market value of equity can be many times its book value. The 15.402 slides plot both measures for US corporations from 1975 to 2001 and for six countries in 1991, labelled "book leverage" and "market leverage". The table the course uses for industries takes a hybrid: book value of debt (because debt usually trades close to its book value, and many loans have no market price) divided by book debt plus *market* equity. For value, market values are what count, because they are what investors would pay or receive.

### What firms actually do

How do real firms raise money, and how much do they borrow? The course shows four kinds of evidence. Two are charts of the *sources of funds* of US corporations (1979–97 in one version of the notes, 1980–2000 in the other) and of five large economies in 1990–94, each splitting total financing into internal funds, debt and equity. Our extracted copy of those slides preserves the legends and axes but not the plotted values, so we do not reproduce numbers from them. One feature is visible even in the extraction: the vertical axis, "% of total financing", runs from $-40\%$ to $120\%$. Shares of a total can only fall below zero or rise above 100% if some source is negative in some years, that is, if firms in aggregate retired more of some kind of security than they issued. Chapter 5 returns to these patterns, which the course explains with the *pecking order*: firms finance investment first with internal funds, then with debt, and only last with new equity.

The other evidence is a table of industry debt ratios, which we can quote exactly. This is the version in the shortened Lecture 4 notes, where the debt ratio is book debt divided by book debt plus market equity:

| Industry | Debt ratio (%) |
|---|---|
| Electric and gas | 43.2 |
| Paper and plastic | 30.4 |
| Food production | 22.9 |
| Retailers | 21.7 |
| Equipment | 19.1 |
| Chemicals | 17.3 |
| Computer software | 3.5 |
| Average over all industries | 21.5 |

The full slides give a similar 1997 table that separates high-leverage industries (building construction 60.2%, hotels and lodging 55.4%, air transport 38.8%, primary metals 29.1%, paper 28.2%) from low-leverage ones (drugs and chemicals 4.8%, electronics 9.1%, computers 9.6%, management services 12.3%, health services 15.2%).

The spread is enormous: utilities, hotels and builders finance 40 to 60 percent of their value with debt, software firms almost none. It is also systematic. Firms with tangible, stable assets borrow a lot; firms whose value lies in people, ideas and growth borrow little. If financing were irrelevant, why would whole industries settle on such different ratios? Hold that question. The Modigliani–Miller theorem will say that, in a frictionless world, nothing pins the ratio down at all. The industry pattern is therefore evidence that frictions matter, and Chapters 3 to 5 identify which ones.

## 2.3 Returns to debt and equity under leverage

### Debt is safer, so it earns less

Before asking what leverage does to *value*, we need to understand what it does to *returns*. The course reminds us of the historical record with a table of average annual returns from 1926 to 1997 (Ibbotson Associates, as reproduced in Brealey and Myers):

| Portfolio | Average nominal return (%) | Average real return (%) | Risk premium over T-bills (%) |
|---|---|---|---|
| Treasury bills | 3.8 | 0.7 | 0.0 |
| Government bonds | 5.6 | 2.6 | 1.8 |
| Corporate bonds | 6.1 | 3.0 | 2.3 |
| Common stocks (S&P 500) | 13.0 | 9.7 | 9.2 |
| Small-firm common stocks | 17.7 | 14.2 | 13.9 |

Corporate bonds earned about 6% a year, common stocks about 13%. That gap is not an accident. Bonds are paid first and promise a fixed amount; stocks are paid last and absorb every surprise. Investors who bear more risk demand, and on average receive, a higher return. This is the risk–return trade-off of Finance Theory I, and nothing in this chapter disputes it.

### Notation

We look at the firm over one period, from today (date 0) to next year (date 1). Write:

- $\tilde X$ for the total cash available to all claimholders at date 1 (the tilde marks a random quantity; its value depends on how the year turns out). We call it the *asset payoff*.
- $\tilde X_D$ and $\tilde X_E$ for the parts of $\tilde X$ paid to debtholders and to shareholders. Because there are no other claimants (no taxes, no bankruptcy lawyers), $\tilde X_D + \tilde X_E = \tilde X$ in every outcome.
- $D$ and $E$ for the market values *today* of the debt and the equity, and $V = D + E$ for the value of the firm: the total market value of all claims on it.
- $\tilde R_D = \tilde X_D/D - 1$, $\tilde R_E = \tilde X_E/E - 1$ and $\tilde R_A = \tilde X/V - 1$ for the realised returns on debt, equity and the whole firm (the subscript $A$ is for "assets", because owning all the claims means owning everything the assets produce).
- $r_D = \mathbb{E}[\tilde R_D]$, $r_E = \mathbb{E}[\tilde R_E]$ and $r_A = \mathbb{E}[\tilde R_A]$ for the expected returns. In an efficient market these are also the *required* returns, the returns investors demand for bearing each claim's risk, and so they are the *costs of capital* for debt, equity and the assets.

### The firm is a portfolio of its claims

The slides put the central fact in five words: "Firm is a portfolio of debt and equity" (15.402, Lecture 4b). If you bought all of the debt and all of the equity, you would own every claim on the firm, so you would receive the whole asset payoff $\tilde X$. Your portfolio would cost $D + E = V$. Its return is therefore $\tilde R_A$. But a portfolio's return is the value-weighted average of the returns of its parts. Let us derive that rather than assert it:

$$
\begin{aligned}
1 + \tilde R_A &= \frac{\tilde X}{V} = \frac{\tilde X_D + \tilde X_E}{V} = \frac{D}{V}\cdot\frac{\tilde X_D}{D} + \frac{E}{V}\cdot\frac{\tilde X_E}{E}\\
&= \frac{D}{V}\,(1 + \tilde R_D) + \frac{E}{V}\,(1 + \tilde R_E) = 1 + \frac{D}{V}\,\tilde R_D + \frac{E}{V}\,\tilde R_E ,
\end{aligned}
$$

where the last step uses $D/V + E/V = 1$. Subtracting 1 from both sides,

$$
\tilde R_A = \frac{D}{V}\,\tilde R_D + \frac{E}{V}\,\tilde R_E \qquad\text{in every outcome.}
$$

Taking expectations (expectation is linear, and $D$, $E$, $V$ are known numbers today):

$$
r_A = \frac{D}{V}\,r_D + \frac{E}{V}\,r_E .
$$

Notice what this identity does and does not say. It is pure bookkeeping: it holds for any firm, at any prices, whether or not markets are efficient, because it only uses $\tilde X_D + \tilde X_E = \tilde X$ and the definition $V = D + E$. It does *not* say that $V$ is unaffected by leverage. That is the Modigliani–Miller theorem, which needs real assumptions and real proof.

### What leverage does to equity returns

Solve the identity for the equity return. Multiply $\tilde R_A = (D/V)\tilde R_D + (E/V)\tilde R_E$ by $V/E$:

$$
\frac{V}{E}\,\tilde R_A = \frac{D}{E}\,\tilde R_D + \tilde R_E
\quad\Longrightarrow\quad
\tilde R_E = \frac{V}{E}\,\tilde R_A - \frac{D}{E}\,\tilde R_D = \tilde R_A + \frac{D}{E}\,\big(\tilde R_A - \tilde R_D\big),
$$

using $V/E = (D + E)/E = 1 + D/E$. This is the engine of the whole chapter. Read it in words: the shareholders earn the return on the assets, *plus* an extra slice equal to $D/E$ times the gap between the asset return and the debt return. When the assets do better than the debt's fixed rate, the shareholders keep the surplus on money they did not put up, and their return is magnified. When the assets do worse, the shortfall is magnified too.

> **Worked example 2.1: realised and expected returns with safe debt**
>
> A firm's assets are worth \$1,000 today. Next year they will be worth \$1,300 if the economy does well and \$900 if it does badly, each with probability one half. (The \$1,300 and \$900 include any cash the assets produce during the year.) The asset return is therefore $+30\%$ or $-10\%$, and the expected asset return is $r_A = \tfrac12(30\%) + \tfrac12(-10\%) = 10\%$.
>
> Suppose the firm has borrowed $D = \$400$ at a riskless 5%, so it owes \$420 next year. Even in the bad state the assets are worth \$900, more than \$420, so the debt is indeed riskless: $\tilde R_D = 5\%$ in both states. Take the equity to be worth $E = V - D = \$600$, that is, take the firm's total value to be unchanged by the borrowing. This is what Theorem 2.1 (Section 2.4) asserts; Worked example 2.5 derives it for exactly this firm.
>
> Equity payoffs: good state $1{,}300 - 420 = 880$, bad state $900 - 420 = 480$. Equity returns: $880/600 - 1 = 46.67\%$ and $480/600 - 1 = -20\%$. Expected equity return: $r_E = \tfrac12(46.67\%) + \tfrac12(-20\%) = 13.33\%$.
>
> Check with the formula: $D/E = 400/600 = 2/3$, so $r_E = 10\% + \tfrac23(10\% - 5\%) = 13.33\%$. State by state: good state $30\% + \tfrac23(30\% - 5\%) = 46.67\%$; bad state $-10\% + \tfrac23(-10\% - 5\%) = -20\%$. Both agree.
>
> Check the identity: $\tfrac{400}{1000}(5\%) + \tfrac{600}{1000}(13.33\%) = 2\% + 8\% = 10\% = r_A$.
>
> The spread of equity returns, from $-20\%$ to $+46.67\%$, is $66.67$ percentage points, while the assets' spread is 40 points. The ratio is $66.67/40 = 5/3 = V/E$. Leverage has raised the expected return of equity by $3.33$ points and stretched its range of outcomes by a factor of $5/3$.

The example already contains the chapter's punchline in miniature. The shareholders' expected return went up, from 10% to 13.33%. But their risk went up too, and by a precise amount. Whether they are better off is a question about *value*, not about expected return, and that is what Modigliani and Miller answered.

## 2.4 The Modigliani–Miller theorem

In 1958 Franco Modigliani and Merton Miller published the result that now carries their names. Both later received the Nobel Prize in economics, partly for this work. The course states the theorem as a list of assumptions followed by a single conclusion (15.402, Lecture 4b, "M-M's 'Irrelevance' Theorem").

> **Theorem 2.1 (Modigliani–Miller irrelevance theorem, no taxes)**
>
> Assume (i) markets are efficient and there is no asymmetric information, so securities trade at prices that leave no arbitrage opportunities and everyone agrees on what the firm's cash flows are; (ii) there are no taxes; (iii) there are no transaction costs or bankruptcy costs; and (iv) the firm's investment policy is held fixed, so its asset payoff $\tilde X$ does not depend on how it is financed. Then the value of the firm, $V = D + E$, is independent of its capital structure. In particular, two firms with identical asset payoffs have the same total value whatever their mix of debt and equity.

The slide's one-line gloss is "Financing decisions do not matter!" Before proving it, let us be clear about the claim.

It is a claim about the *total* value $V$, the sum of all the claims. It does not say the value of equity is unaffected by borrowing. Obviously, if a firm borrows \$400 and pays it out to shareholders, its equity is worth \$400 less afterwards; the shareholders have \$400 in cash instead. What the theorem says is that the debt plus the equity are worth the same as the unlevered firm was, so the shareholders' total wealth (shares plus cash) is unchanged.

It is a claim about a *fixed* investment policy. If borrowing lets a firm do a project it could not otherwise do, the project may create value, but that value comes from the project (the LHS), not from the borrowing (the RHS). Assumption (iv) holds the LHS still so that we can isolate the RHS.

And it is a claim *conditional on its assumptions*. Each one matters. Section 2.8 goes through them one by one and shows what breaks when each is removed. For the proofs, the key assumption is (i), and specifically the absence of arbitrage.

The course gives three proofs, and the two versions of the notes number them slightly differently. We follow the full Lecture 4b slides: Proof 1 is the "pie" argument from value additivity; Proof 2 argues that every purely financial transaction has zero net present value; Proof 3 works through an explicit two-state example and shows that any violation of the theorem would be an arbitrage opportunity. (The shortened LN04 notes present the zero-NPV argument first, as the general proof, then call the two-state payoff comparison "Proof 1" and the arbitrage "Proof 2".) The three are not independent, as we shall see: they are three views of the single idea that a stream of cash flows has one price however you slice it.

## 2.5 Proof 1: the pie and value additivity

### The picture

The first proof on the slides is a picture: two pies of the same size, one labelled entirely "Equity", the other cut into "Debt" and "Equity", with an equals sign between them. A footnote gives the credit to Yogi Berra, the baseball player famous for remarks such as (in the version usually told) asking for his pizza to be cut into four slices rather than eight because he did not think he could eat eight.

The joke is the theorem. The pie is the firm's asset payoff, the cash its operations will produce. Capital structure is how the pie is cut. Cutting a pie into more pieces, or into differently shaped pieces, does not make more pie.

<!-- visual:f2-1 -->

Figure 2.1 draws the two pies for the numerical example below. Look at the areas, not the labels: the levered firm's two slices together cover exactly the same area as the unlevered firm's single slice. That equality of areas is what value additivity guarantees, and it is the whole content of the theorem.

### Where the analogy breaks

A pie is a fixed quantity of food. A firm's payoff is a *random* quantity: a list of different amounts in different states of the world. Debt and equity do not just take different-sized pieces; they take pieces of different *shapes*. Debt gets the bottom layer in every state, equity the top. So the picture leaves a real question open: why should the market value of a safe bottom layer plus a risky top layer add up to the value of the whole? Answering that needs the idea of value additivity.

### Value additivity

**Value additivity** is the statement that the market value of a combination of cash-flow streams equals the sum of their separate market values. If stream 1 is worth $P_1$ and stream 2 is worth $P_2$, then the stream "1 plus 2", which pays the sum of the two payoffs in every state, is worth $P_1 + P_2$. Finance Theory I shows that this holds in any market without arbitrage opportunities; Section 2.7 proves it in the setting we need. For now, take it as given.

> **Proof of Theorem 2.1 by value additivity (Proof 1)**
>
> Let firm U be all-equity financed and firm L be financed with debt and equity, and suppose both have the same asset payoff $\tilde X$. Firm U's shareholders receive $\tilde X$, so $V_U = E_U = \text{value of } \tilde X$.
>
> Firm L's debt pays $\tilde X_D$ and its equity pays $\tilde X_E$. Whatever the debt contract says, nothing is lost or added in the split: $\tilde X_D + \tilde X_E = \tilde X$ in every state, because by assumption there are no taxes and no bankruptcy costs, so no third party takes a share.
>
> By value additivity, $D_L + E_L = \text{value of } (\tilde X_D + \tilde X_E) = \text{value of } \tilde X = V_U$. Hence $V_L = V_U$. ∎

Notice which assumptions were used. "No taxes and no bankruptcy costs" ensured that debt and equity together receive the whole pie. "Fixed investment policy" ensured that the pie $\tilde X$ is the same for both firms. "Efficient markets", in the form of value additivity, ensured that prices add up. Remove any of these and the proof fails at an identifiable line.

### State prices make it concrete

To see value additivity at work with numbers, suppose next year has two possible states, "boom" (state 1) and "bust" (state 2). A **state price** $q_s$ is today's price of a security that pays \$1 in state $s$ and nothing otherwise. If state prices exist, any payoff $(x_1, x_2)$ can be built from $x_1$ units of the first security and $x_2$ units of the second, so its price must be

$$
P(x_1, x_2) = q_1 x_1 + q_2 x_2 .
$$

This price rule is linear, so it is automatically value additive: $P(x + y) = q_1(x_1 + y_1) + q_2(x_2 + y_2) = P(x) + P(y)$. (That an arbitrage-free market with finitely many states admits a set of positive state prices consistent with all traded prices is a theorem of Finance Theory I; here we simply assume the two prices below to compute.) A riskless \$1 costs $q_1 + q_2$ today, so the riskless interest rate is $r_f = 1/(q_1 + q_2) - 1$.

> **Worked example 2.2: two firms, one pie**
>
> Firms U and L each own assets that will be worth \$180 million in a boom and \$60 million in a bust. (Following the course, these are economic values next year: the cash the assets will have produced plus what they will then be worth.) State prices are $q_1 = 0.45$ and $q_2 = 0.50$, so a riskless dollar costs $0.95$ and $r_f = 1/0.95 - 1 = 5.26\%$.
>
> Firm U is all equity. Its value is $V_U = 0.45(180) + 0.50(60) = 81 + 30 = \$111$ million.
>
> Firm L has issued one-year zero-coupon debt with face value \$80 million. Debt is paid first. In a boom the assets cover the debt, so debtholders get 80 and shareholders get $180 - 80 = 100$. In a bust the assets are worth only 60, less than 80, so the firm defaults: debtholders take all 60 and shareholders get 0. (Shareholders have *limited liability*: they can lose their investment but never owe more.)
>
> | Claim | Boom payoff | Bust payoff | Value today |
> |---|---|---|---|
> | Firm U equity | 180 | 60 | $0.45(180) + 0.50(60) = 111$ |
> | Firm L debt | 80 | 60 | $0.45(80) + 0.50(60) = 66$ |
> | Firm L equity | 100 | 0 | $0.45(100) + 0.50(0) = 45$ |
> | Firm L debt plus equity | 180 | 60 | $66 + 45 = 111$ |
>
> The last row pays exactly what firm U's equity pays, state by state, and it is worth exactly the same, \$111 million. Firm L's capital structure has changed how the payoff is shared (about 59.5% of the value to debt and 40.5% to equity) but not its total value.

Two things in the example deserve a second look. First, the debt is *risky*: it pays less than its face value in the bust. The theorem does not need safe debt. Second, the proof never used probabilities. Values came from state prices alone. The theorem holds whatever investors believe about the chance of a boom, as long as they agree on the payoffs and markets leave no arbitrage.

## 2.6 Proof 2: financial transactions are zero-NPV

### The argument

The second proof, labelled "market efficiency" on the slides, starts from the firm's point of view. Suppose your firm decides to raise \$100 million. If it sells bonds, it sells bonds worth \$100 million and receives \$100 million in cash. If it sells stock, it sells stock worth \$100 million and receives \$100 million in cash. Either way, the firm hands over a claim and receives exactly what the claim is worth. In the slides' words, all purely financial transactions are zero-NPV investments: there is no arbitrage opportunity in them, so they neither increase nor decrease firm value (15.402, Lecture 4b). The shortened notes put it as a three-line proof from Finance Theory I: purely financial transactions do not change the total cash flows, so they are zero-NPV; with no arbitrage, they cannot change the total price; so they cannot change firm value (15.402, LN04).

Why must a financial transaction have zero NPV? NPV is the value of what you receive minus the value of what you give up. When the firm sells a bond for \$100 million, it receives \$100 million in cash and gives up a claim whose market value is \$100 million. For the NPV to be positive the firm would need to sell the bond for more than it is worth, and in an efficient market no investor would pay that. For it to be negative the firm would sell for less, and then the buyer would have a positive-NPV trade; competition among buyers rules that out. Only zero is consistent with fair prices on both sides.

Compare a real investment. A new plant can be worth more than it costs, because the firm may have an idea, a location or a technology that nobody else has: the market for plants is not perfectly competitive. The market for financial claims is close to perfectly competitive. That asymmetry is why the course says value is created on the LHS.

### The balance-sheet example

The slides illustrate with a firm whose assets are worth \$1 billion, financed with \$200 million of debt and \$800 million of equity, which raises \$100 million either by new debt or by new equity; either way its assets become \$1.1 billion. Here is the same calculation with different numbers.

A firm has assets worth \$2.0 billion (market value), financed with debt of \$500 million and equity of \$1.5 billion. It needs \$200 million and, to keep the investment policy fixed, we suppose the money is invested at zero NPV (for example held as cash, or spent on equipment worth exactly what it costs). Then its assets are worth \$2.2 billion whichever way it raises the funds.

| | Before | Issue \$200M of debt | Issue \$200M of equity |
|---|---|---|---|
| Assets | 2,000 | 2,200 | 2,200 |
| Debt | 500 | 700 | 500 |
| Equity | 1,500 | 1,500 | 1,700 |
| Total claims | 2,000 | 2,200 | 2,200 |

The left-hand side grows by exactly the \$200 million raised, and the right-hand side grows by the value of the new claims sold, also \$200 million. The old shareholders' stake (\$1,500 million of equity) is worth the same in both columns. In the equity column it is now shared with new shareholders who paid \$200 million for their part; in the debt column it is levered, sitting behind \$700 million of debt instead of \$500 million.

### A recapitalisation, share by share

The cleanest way to change capital structure without changing the assets is a **leveraged recapitalisation**: borrow money and use it to buy back shares. Proof 2 says such a recap leaves the share price unchanged. Here is why, and what happens if the shares are bought back at the wrong price.

> **Worked example 2.3: a recap at a fair price, and at a premium**
>
> The firm above (debt \$500 million, equity \$1,500 million) has 100 million shares, so each share is worth \$15. It borrows a further \$300 million and uses it all to repurchase shares. The asset side is unchanged at \$2,000 million.
>
> At a fair price. The firm pays \$15 a share, so it buys back $300/15 = 20$ million shares, leaving 80 million. By the theorem the firm is still worth \$2,000 million; debt is now \$800 million, so equity is worth $2{,}000 - 800 = \$1{,}200$ million, or $1{,}200/80 = \$15$ a share. Nobody gains or loses: the selling shareholders got \$15 for a \$15 share, and the remaining shareholders still hold \$15 shares.
>
> At a premium. Suppose instead the firm pays \$16 a share. Now \$300 million buys only $300/16 = 18.75$ million shares, leaving 81.25 million. Equity is still worth \$1,200 million in total (the firm is worth \$2,000 million and owes \$800 million), so each remaining share is worth $1{,}200/81.25 = \$14.769$.
>
> The sellers received \$300 million for shares that were worth $18.75 \times 15 = \$281.25$ million: a gain of \$18.75 million. The remaining shareholders lost $81.25 \times (15 - 14.769) = \$18.75$ million. The transfer is exact. The size of the pie, \$2,000 million, did not change; only who gets which slice did.

The premium case shows what Proof 2 does and does not claim. Financial transactions at the wrong price *can* move wealth between groups of claimholders. What they cannot do is create or destroy total value, because every dollar one side overpays, the other side receives.

## 2.7 Proof 3: replication and arbitrage

### Two firms, compared state by state

The third proof makes the argument airtight with an explicit example. The course uses two firms with identical assets worth \$160 million or \$40 million next year, one all-equity and one with debt of face value \$60 million. We use the firms of Worked example 2.2 instead: assets worth 180 or 60, and firm L's debt has face value 80. Write $D_L$ and $E_L$ for the market values of L's debt and equity and $E_U$ for the market value of U's equity, *whatever they turn out to be*; this time we do not assume state prices. The course labels the firms A and B; we write U for "unlevered" and L for "levered" so that the subscript $A$ can keep meaning "assets".

| Claim (\$M) | Boom | Bust |
|---|---|---|
| Firm U equity | 180 | 60 |
| Firm L debt | 80 | 60 |
| Firm L equity | 100 | 0 |
| Firm L debt plus equity | 180 | 60 |

In both states of the world the payoff to U's equity equals the sum of the payoffs to L's debt and L's equity. Two portfolios with identical payoffs in every state are, for an investor, the same asset. If they had different prices, you could buy the cheap one and sell the dear one, pocket the difference today and owe nothing tomorrow. That is an **arbitrage**: a strategy that costs nothing (or pays you) today and never requires a payment later. In an efficient market arbitrage opportunities do not survive, because everyone who sees one trades on it until prices move.

> **Worked example 2.4: catching a mispricing**
>
> Suppose firm L's debt trades at $D_L = \$66$ million and its equity at $E_L = \$45$ million, so $V_L = \$111$ million, but firm U's equity trades at $E_U = \$115$ million. MM says this cannot last. The arbitrage, scaled to 1% of each firm:
>
> | Position | Today | Boom | Bust |
> |---|---|---|---|
> | Buy 1% of L's equity | $-0.45$ | $+1.00$ | $0$ |
> | Buy 1% of L's debt | $-0.66$ | $+0.80$ | $+0.60$ |
> | Subtotal: 1% of L's assets | $-1.11$ | $+1.80$ | $+0.60$ |
> | Sell 1% of U's equity | $+1.15$ | $-1.80$ | $-0.60$ |
> | Total | $+0.04$ | $0$ | $0$ |
>
> The strategy pays \$0.04 million, \$40,000, today, and its future payoffs net to zero in both states. Every trader who sees it will sell U and buy L's securities until $E_U$ falls (or $D_L + E_L$ rises) to equality.
>
> The reverse case. If instead $E_U = \$105$ million, reverse every position: buy 1% of U for \$1.05 million, sell 1% of L's debt and equity for \$1.11 million, and collect \$0.06 million today with zero net payoffs later. Selling L's securities short may be costly in practice, but it is not needed: anyone who already *owns* L's debt and equity in these proportions can switch into U's shares, receive the same future payoffs, and pocket the difference.

The subtotal row in the table has a name. Buying L's debt and L's equity in the same proportions, 1% of each, "undoes" firm L's leverage: the combined position receives 1% of L's asset payoff, exactly like 1% of the unlevered firm. The slides make exactly this point about the shaded cells of their table (15.402, Lecture 4b, slide 21).

### The general proof

> **Proof of Theorem 2.1 by replication (Proof 3)**
>
> Let firms U and L have the same asset payoff $\tilde X$ (in any number of states), U all-equity, L with debt that pays $\tilde X_D$ and equity that pays $\tilde X_E = \tilde X - \tilde X_D$. Fix any fraction $\alpha$ with $0 < \alpha \le 1$.
>
> Portfolio P1 buys a fraction $\alpha$ of U's equity. It costs $\alpha E_U = \alpha V_U$ and pays $\alpha \tilde X$.
>
> Portfolio P2 buys a fraction $\alpha$ of L's debt and the same fraction of L's equity. It costs $\alpha(D_L + E_L) = \alpha V_L$ and pays $\alpha\tilde X_D + \alpha\tilde X_E = \alpha\tilde X$.
>
> P1 and P2 pay the same amount in every state. Suppose $V_U > V_L$. Then selling P1 and buying P2 brings in $\alpha(V_U - V_L) > 0$ today and has net payoff $\alpha\tilde X - \alpha\tilde X = 0$ in every state: an arbitrage. Suppose $V_U < V_L$. Then buying P1 and selling P2 brings in $\alpha(V_L - V_U) > 0$ today, again with zero future payoffs. With no arbitrage, neither inequality can hold, so $V_U = V_L$. ∎

This proof uses less than Proof 1. It needs no state prices and no general theory of value additivity, only the *law of one price*: two portfolios with identical payoffs in every state must have the same price. In fact the argument *is* the proof of value additivity in this setting, which is why the shortened notes introduce it with "in case you forgot where value additivity comes from" (15.402, LN04). It also needs no probabilities, no model of risk and no assumption that the debt is safe. It does need investors to be able to trade both firms' securities at market prices without transaction costs.

<!-- visual:i2-2 -->

The interactive arbitrage desk lets you set the asset payoffs, the face value of the debt and the three market prices yourself. Whenever $E_U$ differs from $D_L + E_L$, it builds the arbitrage of Worked example 2.4 and shows the profit today alongside the zero future payoffs. Try pushing the face value above 180: the debt then takes the whole payoff in both states, the equity is worthless, and the replication still works.

<!-- visual:f2-2 -->

Figure 2.3 shows the split of the pie from a different angle. The horizontal axis is the asset payoff $X$ next year; the two lines show what the debt and the equity receive. Debt receives $\min(X, F)$: all of $X$ up to the face value $F$, then a flat $F$. Equity receives $\max(X - F, 0)$: nothing until $X$ passes $F$, then every extra dollar. Stack the two lines and you get the 45-degree line $X$ itself, at every value of $X$. That vertical stacking, $\min(X, F) + \max(X - F, 0) = X$, is the identity every proof in this chapter rests on. Equity's kinked payoff is the payoff of a call option on the assets with strike $F$, a connection Chapter 11 uses.

## 2.8 Two intuitions, and the assumptions doing the work

### Intuition 1: value comes from the assets

The course's first intuition restates Proof 1: if firm U adopted firm L's capital structure, its total value would not change, and vice versa. Its value is ultimately the value of the cash flows generated by its operating assets (plant, inventories, people, know-how). Financial policy divides that cash-flow pie among claimants, but the size of the pie does not depend on how it is divided (15.402, Lecture 4b, "M-M Intuition 1").

### Intuition 2: investors will not pay for what they can do themselves

The second intuition comes from Proof 3. Investors will not pay a premium for firms that carry out financial transactions the investors could carry out themselves at the same cost. They will not pay extra for firm U for having less debt, because by holding L's debt and equity together any investor can "unlever" firm L and reproduce U's cash flow (15.402, Lecture 4b, "M-M: Intuition 2"). The argument runs the other way too. Investors will not pay extra for firm L for having *more* debt, because any investor can lever up U's shares by borrowing on her own account. This is called **homemade leverage**.

> **Worked example 2.5: homemade leverage**
>
> Return to the firm of Worked example 2.1: assets worth \$1,000 today and \$1,300 or \$900 next year. Firm U is the all-equity version; firm L has borrowed \$400 at a riskless 5% and owes \$420. Suppose U's shares are worth $V_U = \$1{,}000$ in total.
>
> An investor would like 1% of L's equity, which pays $0.01(1{,}300 - 420) = \$8.80$ or $0.01(900 - 420) = \$4.80$. She can manufacture it from U without L's help: buy 1% of U for \$10.00, and borrow \$4 at the riskless 5% on her own account, so she owes \$4.20 next year.
>
> Payoffs: good state $0.01(1{,}300) - 4.20 = 13.00 - 4.20 = \$8.80$; bad state $0.01(900) - 4.20 = 9.00 - 4.20 = \$4.80$. Identical to 1% of L's equity in both states. Her net cost today is $10.00 - 4.00 = \$6.00$.
>
> By the law of one price, 1% of L's equity must therefore cost \$6.00, so $E_L = \$600$ and $V_L = 600 + 400 = \$1{,}000 = V_U$. If L's equity traded at \$650 in total, an investor could sell 1% of it short for \$6.50, manufacture the identical payoff for \$6.00, and keep \$0.50 risk-free.
>
> Undoing leverage works the same way in reverse. An investor holding 1% of L's equity (worth \$6) who would rather have U's risk buys 1% of L's debt for \$4. Her payoffs become $8.80 + 4.20 = \$13.00$ and $4.80 + 4.20 = \$9.00$: exactly 1% of U, for a total outlay of \$10.

The example used safe debt so that personal borrowing at the riskless rate would match the firm's borrowing exactly. With risky debt, homemade leverage needs the investor to borrow on the same terms as the firm, including limited liability. In the two-state firm of Worked example 2.2, a personal loan of face value 80 secured only by the investor's U shares (so the lender takes the shares and nothing more in the bust) would replicate L's equity; so would buying U's equity and short-selling L's debt, which pays $\tilde X - \min(\tilde X, F) = \max(\tilde X - F, 0)$. Either way the logic is the same: if investors can replicate a capital structure themselves, they will not pay a firm to provide it.

### The assumptions, one by one

Each of the theorem's assumptions appears somewhere in the proofs. Here is where, and what happens when it fails. The second half of this list is the course's slide "What's missing from the simple M-M story?" (15.402, LN05).

- **No arbitrage (efficient markets).** Used in every proof. If prices can stay out of line, firms may be able to issue overpriced securities, and financing decisions matter.
- **No asymmetric information.** Used when we said "both firms have payoff $\tilde X$" and everyone agrees on its price. If managers know more than investors, the choice to issue equity rather than debt sends a signal, and investors react to it. This is the subject of Chapter 5.
- **No taxes.** Used in "$\tilde X_D + \tilde X_E = \tilde X$". With corporate taxes, the government takes a slice, and interest is deductible while dividends are not, so the slice depends on capital structure. The full Lecture 4b slides end by previewing this, and the next lecture develops it; Chapter 3 works it out.
- **No bankruptcy or distress costs.** Also used in "$\tilde X_D + \tilde X_E = \tilde X$". If default brings lawyers' fees, lost customers or forced fire sales, these come out of the pie, and their expected size depends on how much debt the firm has. Chapter 3 again.
- **No transaction costs for issuing securities or for investors' own trades.** Used in Proof 3, where investors replicate and arbitrage at market prices. If an investor cannot borrow on the terms a firm can, corporate leverage provides something homemade leverage cannot.
- **Fixed investment policy.** Used to say both firms have the same $\tilde X$. If capital structure changes managers' incentives (debt disciplining a manager who would otherwise waste cash, or tempting shareholders to gamble when the firm is near default), it changes the pie itself. This is the agency theme of Chapter 5.

> **Key idea: irrelevance as a benchmark**
>
> The Modigliani–Miller theorem says the value of a firm is the value of its asset cash flows, and in a frictionless market slicing those cash flows into claims cannot change their total value. When financing does matter in practice, it is because one of the listed assumptions fails. So the useful question about any financing decision is: which assumption fails here, and how much is that failure worth?

## 2.9 Leverage, beta and the required return on equity

### Asset risk belongs to the assets

Theorem 2.1 is about values. Its companion is about returns and risk. The slides state the principle in one sentence: asset risk is determined by the type of projects, not by how the projects are financed (15.402, Lecture 4b, "Leverage, returns, and risk"). Changes in leverage therefore do not affect $r_A$ or the asset beta $\beta_A$; leverage affects $r_E$ and $\beta_E$.

Why is that a consequence of MM rather than a separate assumption? The expected return on the assets is $r_A = \mathbb{E}[\tilde X]/V - 1$. The investment policy is fixed, so $\mathbb{E}[\tilde X]$ does not change with leverage. By Theorem 2.1, $V$ does not change either. So $r_A$ is pinned down by the assets alone. In Worked example 2.1, $r_A = 10\%$ whether the firm borrows nothing, \$400 or any amount that keeps the debt safe.

### The cost of equity rises with leverage

Now combine two facts: the identity $r_A = (D/V)r_D + (E/V)r_E$ from Section 2.3, which holds at any leverage, and MM's conclusion that $r_A$ is fixed. Solving the identity for $r_E$ exactly as we did for realised returns gives the second key formula of the chapter.

> **Theorem 2.2 (leverage and the cost of equity)**
>
> Under the assumptions of Theorem 2.1, the expected return on a firm's equity is
>
> $r_E = r_A + \dfrac{D}{E}\,(r_A - r_D)$,
>
> where $r_A$, the expected return on the assets, does not depend on capital structure. If the firm's debt is riskless, $r_D = r_f$ and the cost of equity rises in a straight line with the debt-to-equity ratio $D/E$, with slope $r_A - r_f$.

Many textbooks call this "MM Proposition II" and Theorem 2.1 "MM Proposition I"; the course uses the formulas without the labels.

**Proof.** Multiply $r_A = (D/V)r_D + (E/V)r_E$ by $V/E$ to get $(V/E)r_A = (D/E)r_D + r_E$. Since $V/E = 1 + D/E$, this reads $r_A + (D/E)r_A = (D/E)r_D + r_E$, and rearranging gives $r_E = r_A + (D/E)(r_A - r_D)$. Theorem 2.1 supplies the fact that $r_A$ is independent of leverage. ∎

The formula has a direct reading. The term $r_A$ is the reward for **business risk**, the risk of the assets themselves. The term $(D/E)(r_A - r_D)$ is the reward for **financial risk**, the extra risk shareholders bear because they stand behind the debtholders. When $D = 0$ the second term vanishes and $r_E = r_A$.

### Betas behave the same way

The same portfolio logic applies to systematic risk. Recall from Finance Theory I that the **beta** of a security is $\beta_i = \mathrm{Cov}(\tilde R_i, \tilde R_M)/\mathrm{Var}(\tilde R_M)$, where $\tilde R_M$ is the market return; it measures how strongly the security moves with the market, and in the Capital Asset Pricing Model (CAPM) the required return is $r_i = r_f + \beta_i\,(r_M - r_f)$, with $r_M - r_f$ the market risk premium.

Covariance is linear in its first argument: $\mathrm{Cov}(a\tilde Y + b\tilde Z, \tilde R_M) = a\,\mathrm{Cov}(\tilde Y, \tilde R_M) + b\,\mathrm{Cov}(\tilde Z, \tilde R_M)$ for constants $a$ and $b$. Apply this to the realised-return identity $\tilde R_A = (D/V)\tilde R_D + (E/V)\tilde R_E$ and divide by $\mathrm{Var}(\tilde R_M)$:

$$
\beta_A = \frac{D}{V}\,\beta_D + \frac{E}{V}\,\beta_E ,
\qquad\text{hence}\qquad
\beta_E = \beta_A + \frac{D}{E}\,\big(\beta_A - \beta_D\big).
$$

These are the slide formulas (15.402, Lecture 4b, slides 29–30). The second follows from the first by the same multiply-by-$V/E$ step as before. With riskless debt, $\beta_D = 0$ and

$$
\beta_E = \beta_A\Big(1 + \frac{D}{E}\Big) = \beta_A\,\frac{V}{E} .
$$

The CAPM and Theorem 2.2 fit together exactly. Substituting the CAPM for $r_A$ and $r_D$,

$$
r_A + \frac{D}{E}(r_A - r_D) = r_f + \beta_A(r_M - r_f) + \frac{D}{E}(\beta_A - \beta_D)(r_M - r_f) = r_f + \beta_E\,(r_M - r_f),
$$

which is the CAPM for equity. So the beta formula and the return formula are one fact, stated twice. You do not need the CAPM for Theorem 2.2; you need it only if you want to express required returns through betas.

The same argument gives volatility when the debt is riskless: $\tilde R_E = (V/E)\tilde R_A - (D/E)r_f$, and a constant does not affect a standard deviation, so $\sigma_E = (V/E)\,\sigma_A$. In Worked example 2.1 the range of equity returns was $5/3$ times the range of asset returns for exactly this reason.

> **Worked example 2.6: betas and required returns at three leverage levels**
>
> A firm's assets have beta $\beta_A = 0.9$. The riskless rate is $r_f = 4\%$ and the market risk premium is $r_M - r_f = 6\%$. So $r_A = 4\% + 0.9(6\%) = 9.4\%$ at every capital structure.
>
> Safe debt ($\beta_D = 0$, $r_D = 4\%$). At $D/E = 0.5$: $\beta_E = 0.9(1.5) = 1.35$ and $r_E = 4\% + 1.35(6\%) = 12.1\%$. Check with Theorem 2.2: $9.4\% + 0.5(9.4\% - 4\%) = 9.4\% + 2.7\% = 12.1\%$. At $D/E = 1$: $\beta_E = 1.8$ and $r_E = 14.8\%$; check: $9.4\% + 1(5.4\%) = 14.8\%$.
>
> Risky debt. At $D/E = 1$ suppose the debt has beta $\beta_D = 0.2$, so $r_D = 4\% + 0.2(6\%) = 5.2\%$. Then $\beta_E = 0.9 + 1(0.9 - 0.2) = 1.6$ and $r_E = 4\% + 1.6(6\%) = 13.6\%$. Check: $9.4\% + 1(9.4\% - 5.2\%) = 13.6\%$.
>
> Going the other way (unlevering). An analyst observes that a comparable firm's equity beta is 1.5, its debt ratio $D/V$ is 0.4 and its debt beta is 0.1. Its asset beta is $\beta_A = 0.4(0.1) + 0.6(1.5) = 0.04 + 0.9 = 0.94$. Chapter 9 turns this unlevering and relevering into the standard way of estimating a project's cost of capital.

Two features of the risky-debt case are worth noticing. The cost of equity at $D/E = 1$ is *lower* with risky debt (13.6%) than with safe debt (14.8%). That is not because risky debt is good for shareholders. It is because risky debtholders now bear part of the business risk, so less of it is concentrated on equity. And the asset return is the same 9.4% in both cases: the business risk is shared differently, but its total is unchanged.

<!-- visual:f2-3 -->

Figure 2.4 reproduces, with our numbers, the pair of graphs on the course's slides 31 and 32, which plot $\beta_E$, $\beta_A$, $\beta_D$ and then $r_E$, $r_A$, $r_D$ against the debt-to-equity ratio from 0 to 1.4. In each panel the asset line is flat: leverage does not change business risk. The equity line rises. With safe debt (solid) it rises in a straight line; with debt whose beta grows as the firm borrows more (dashed, an illustrative schedule) the debt line bends up and the equity line bends down, because the debtholders take on a growing share of the risk. The flat asset line is the visual content of MM.

<!-- visual:i2-1 -->

The leverage lab lets you move the debt ratio and watch every line of Theorem 2.2 respond at once. Keep your eye on the WACC readout while you drag the slider; Section 2.11 explains why it does not move.

### Real applications

The beta formulas are used every day. An analyst valuing a private company cannot regress its stock returns on the market, because it has no stock price. She takes listed comparables, unlevers each comparable's equity beta to an asset beta with $\beta_A = (D/V)\beta_D + (E/V)\beta_E$, averages, and relevers at the target firm's capital structure. Regulators setting allowed returns for utilities do the same. The course returns to this procedure in its valuation module (Chapter 9).

### Assumptions and limits

The derivation needs MM's assumptions, because it uses the fact that $r_A$ is fixed. With corporate taxes the formulas change, because the government's claim must be accounted for; Chapter 9 gives the tax-adjusted versions. The formulas also hold at one moment for a given capital structure. If a firm's leverage drifts over time, the betas drift with it, and estimates from past returns average over different capital structures.

## 2.10 The EPS fallacy

### The claim

The course lists three fallacies that MM exposes: the WACC fallacy, the Win-Win fallacy and the EPS fallacy (15.402, Lecture 4b, "Using M-M Sensibly"). The EPS fallacy says: "Debt is better when it makes EPS go up." The slides grade each half: EPS can indeed go up (or down) when a company increases its leverage (true); companies should choose their financial policy to maximise EPS (false).

**Earnings per share** (EPS) is net income divided by the number of shares outstanding. In our no-tax world, net income is EBIT (earnings before interest and taxes, the operating profit of the assets) minus interest.

> **Worked example 2.7: a recap that raises expected EPS but not the share price**
>
> An all-equity firm has assets worth \$2,000,000 and 40,000 shares trading at \$50. Its EBIT will be \$120,000 in a bad year or \$360,000 in a good year, each with probability one half, so expected EBIT is \$240,000. These earnings are expected to continue for ever, and the firm pays out everything as dividends. There are no taxes.
>
> Before. EPS is $120{,}000/40{,}000 = \$3$ or $360{,}000/40{,}000 = \$9$, with expected value \$6. Because all earnings are paid out for ever, the share is a perpetuity, and the required return on equity is $r_E = \text{EPS}/\text{price} = 6/50 = 12\%$. Since the firm is all equity, this is also $r_A$.
>
> The recap. The firm borrows \$800,000 at a riskless 8% on an interest-only (perpetual) loan, so that, like the earnings, the debt service continues for ever, and buys back $800{,}000/50 = 16{,}000$ shares, leaving 24,000. Annual interest is $0.08 \times 800{,}000 = \$64{,}000$.
>
> | | Bad | Expected | Good |
> |---|---|---|---|
> | EBIT | 120,000 | 240,000 | 360,000 |
> | Interest | 64,000 | 64,000 | 64,000 |
> | Net income | 56,000 | 176,000 | 296,000 |
> | EPS, 24,000 shares | \$2.33 | \$7.33 | \$12.33 |
> | EPS before recap, 40,000 shares | \$3.00 | \$6.00 | \$9.00 |
>
> Expected EPS has risen from \$6.00 to \$7.33. Has the share price risen? By Theorem 2.2, the cost of equity is now $r_E = 12\% + (800{,}000/1{,}200{,}000)(12\% - 8\%) = 12\% + 2.67\% = 14.67\%$. The share is still a perpetuity, so its price is $7.333/0.14667 = \$50.00$. Unchanged.
>
> The range of EPS has grown from \$6 (from \$3 to \$9) to \$10 (from \$2.33 to \$12.33): a factor of $10/6 = 5/3$, which is $V/E = 2{,}000{,}000/1{,}200{,}000$. Higher expected EPS has been bought with exactly enough extra risk to leave the price where it was.

The slides explain the result in three lines. EBIT is unaffected by a change in capital structure. Creditors receive the safe (or safest) part of EBIT. Expected EPS might increase, but EPS has become riskier (15.402, Lecture 4b, "EPS Fallacy (cont.)"). The same course example, with its own numbers, appears on slides 33 to 35 of the full Lecture 4b.

<!-- visual:f2-4 -->

Figure 2.6 shows why leverage can push EPS either way. Each line gives EPS as a function of EBIT, before and after the recap. The levered line is steeper (each extra dollar of EBIT is shared among fewer shares) but starts lower (interest comes first). The lines cross at EBIT = \$160,000, where EPS is \$4 under both structures. Setting $\text{EBIT}/40{,}000 = (\text{EBIT} - 64{,}000)/24{,}000$ gives $24{,}000\,\text{EBIT} = 40{,}000\,\text{EBIT} - 2{,}560{,}000{,}000$, so $\text{EBIT} = 160{,}000$. This is exactly the EBIT at which the assets earn the interest rate: $160{,}000/2{,}000{,}000 = 8\%$. Above it, leverage raises EPS; below it, leverage lowers EPS. Because expected EBIT (\$240,000) is above the crossing point, expected EPS rises. That is a statement about expected return, not value.

### Two practical warnings

The slides draw two remarks from the fallacy. First, be careful with price–earnings ratios. Our firm's P/E ratio was $50/6 = 8.33$ before the recap and $50/7.33 = 6.82$ after, though nothing real changed; comparing P/E ratios of firms with different capital structures compares different risks. Second, share repurchases add a further confusion: both the number of shares and expected earnings change, so EPS moves for two reasons at once.

## 2.11 The WACC fallacy

### The claim

The most common argument for debt goes like this, as the course states it: because, for essentially all firms, debt is safer than equity, investors demand a lower return for holding debt than for holding equity (true). The difference is significant (the slides cite 4% against 13% in one version and 6% against 13% in another). So companies should always finance themselves with debt, because they give away less return to investors, that is, debt is cheaper (false) (15.402, Lecture 4b and LN05, "WACC Fallacy").

### The hidden cost of debt

The flaw is that this reasoning ignores the "hidden" cost of debt: raising more debt makes the existing equity more risky, so the shareholders demand more (15.402, LN05). The **weighted average cost of capital** of a firm is the value-weighted average of the costs of its claims,

$$
\text{WACC} = \frac{D}{V}\,r_D + \frac{E}{V}\,r_E .
$$

(In the course's valuation module this is written $k_D\,D/(D + E) + k_E\,E/(D + E)$, with $k$ for "cost of capital"; Chapter 9 adds taxes.) But this is precisely the right-hand side of the portfolio identity of Section 2.3. So

$$
\text{WACC} = r_A ,
$$

and by Theorem 2.1, $r_A$ does not depend on capital structure. The WACC is independent of leverage (15.402, Lecture 14b, "The WACC Fallacy (Revisited)"). Every time the firm replaces a dollar of equity by a dollar of "cheap" debt, the cost of the remaining equity rises by exactly enough to keep the average fixed.

Let us check this with numbers rather than trust the algebra. Suppose $r_A = 10\%$ and the firm can borrow safely at 6%.

| $D/V$ | $D/E$ | $r_E = r_A + (D/E)(r_A - r_D)$ | WACC $= (D/V)(6\%) + (E/V)\,r_E$ |
|---|---|---|---|
| 0 | 0 | 10% | 10% |
| 0.2 | 0.25 | 11% | $1.2\% + 8.8\% = 10\%$ |
| 0.5 | 1 | 14% | $3\% + 7\% = 10\%$ |

The slides add a pointed question: is the hidden cost still there when the default probability is zero? Yes. The note in LN05 says the effect is unrelated to default risk and true even if debt is risk-free. Every row of the table uses riskless debt. The equity becomes riskier not because the firm might go bankrupt but because a fixed claim now sits ahead of it, so every fluctuation in the assets lands on a smaller equity base.

> **Worked example 2.8: a "cheap" loan for a bad project**
>
> The firm in the table, with assets whose cost of capital is $r_A = 10\%$, is offered a project of the same risk as its existing business. It costs \$50 million and will produce \$4.5 million a year for ever. The chief financial officer argues: "We can borrow the \$50 million at 6%, so interest costs us \$3 million a year and we clear \$1.5 million a year. Take it."
>
> The project's cash flows have the risk of the firm's assets, so their required return is 10% whoever finances them. Their value is $4.5/0.10 = \$45$ million, and the NPV is $45 - 50 = -\$5$ million. The project destroys value.
>
> Where did the "profit" go? Funding the project with debt raises the firm's leverage, so the existing shareholders now bear the residual risk of the new project on top of their old risk. The \$1.5 million a year they appear to clear is a risky residual worth less than the extra risk they have taken on. If the new debt is fairly priced (worth the \$50 million lent), the firm's value rises by only \$45 million while its debt rises by \$50 million, so the existing equity falls by \$5 million, the project's NPV, however the CFO presents it.

### Milk, and two meanings of "cheap"

The slides offer an analogy: whole milk equals cream plus skimmed milk. Cream sells at a high price per litre and skimmed milk at a low one. A dairy that separates its whole milk does not get richer by noticing that skimmed milk is "cheap": the price of the cream and the price of the skim, weighted by the quantities, add up to the price of the whole milk. If you insist on selling more of the cheap skimmed milk, what is left is richer cream, worth more per litre. Debt is the skimmed milk, the safe low-return layer; equity is the cream, the risky high-return layer; the assets are the whole milk.

The analogy breaks in an instructive place. A real dairy can create value by separating, because there are separate groups of buyers who want cream or skim and cannot easily make one from the other at home. That is the Win-Win argument of Section 2.12, and it works only where investors cannot do the separating themselves. For debt and equity they usually can.

The slides also warn that people confuse two meanings of "cheap": *low cost* and *good deal*. Debt has a low cost, in the sense that its required return is low. That does not make it a good deal. A good deal is a positive-NPV trade, and in an efficient market a fairly priced bond is a zero-NPV trade for both the firm and the buyer. The low required return is not a gift; it is the fair price of a low-risk claim.

## 2.12 Using MM sensibly

### The curse of MM

The theorem was first stated for capital structure. But the proofs never used anything special about debt and equity. Proof 3 works for any split of $\tilde X$ into claims, and Proof 2 works for any purely financial transaction. So, as the course puts it in "The Curse of M-M", the argument applies to all aspects of financial policy: under MM's assumptions capital structure is irrelevant, long-term versus short-term debt is irrelevant, dividend policy is irrelevant, risk management is irrelevant, and so on, because all financial transactions are zero-NPV transactions (15.402, LN04). Chapter 7 makes the dividend case in detail.

It is called a curse because it leaves the corporate finance specialist apparently nothing to do. The way out is the next point.

### Ask how the move changes the size of the pie

The course is explicit that MM is not a literal statement about the real world; it obviously leaves important things out. But it gets you to ask the right question: how is this financing move going to change the size of the pie? (15.402, LN04, "Using M-M Sensibly"). The practical implications on the slides are a two-step method (15.402, Lecture 4b and LN05, "Practical Implications").

- When evaluating a decision, for example the effect of a merger, separate the financial (RHS) and real (LHS) parts of the move; MM says most value is created on the LHS.
- When evaluating an argument for a financial decision, first understand why it would be wrong under MM's assumptions, then ask which departures from those assumptions it relies on. If none, the argument is very dubious. If some, try to measure how large they are.

### The Win-Win fallacy

The third fallacy says: "Debt is better because some investors prefer debt to equity." Again the slides grade the halves. Investors differ in their preferences and needs and want different cash-flow streams, for example young professionals and retirees (true). The sum of what all investors will pay is greater if the firm issues different securities tailored to different clienteles, which the slides call "financial marketing" (false).

The flaw is the hidden assumption of *incomplete markets*: that the clienteles exist, that they are unsatisfied, and that investors cannot replicate the desired security at the same or lower cost themselves. The slides observe that a large unsatisfied clientele for corporate debt is unlikely, since there are close substitutes for any particular firm's debt, and that financial intermediaries are in the business of finding unsatisfied clienteles anyway. A genuine win-win is more plausible for exotic securities or sophisticated arrangements (15.402, Lecture 4b, slide 37). This is the dairy's legitimate gain from separating milk, and its limit.

### A worked application: a "financial" merger

Beyond the course: here is the two-step method applied to an argument often heard in mergers. Two all-equity firms, X worth \$600 million and Y worth \$400 million, plan to merge, with no operating synergies. Their assets have required returns of 12% and 9% and produce expected perpetual cash flows of \$72 million and \$36 million. An adviser argues that the merged firm is more diversified, so it will have a lower cost of capital, and "at 10% the combined cash flow of \$108 million is worth \$1,080 million".

Separate LHS from RHS. On the LHS nothing has changed: the combined assets are the two old sets of assets. Their required return is the value-weighted average, $0.6(12\%) + 0.4(9\%) = 10.8\%$, and $108/0.108 = \$1{,}000$ million: exactly the sum of the parts. The adviser's 10% is just a lower number pulled from nowhere. Diversification at the firm level is a financial service investors can perform themselves by holding both shares (Intuition 2), so they will not pay for it. Any real gain from the merger must come from the LHS (cost savings, better management), and should be valued as such.

### What the simple MM story leaves out

The Lecture 5 notes open by listing five things missing from the simple MM story (15.402, LN05): taxes (corporate and personal), costs of financial distress, transaction costs for issuing debt or equity, asymmetric information about the firm's investments, and the influence of capital structure on managers' investment decisions. Each is the failure of one MM assumption, and each is a later chapter:

- Taxes and distress costs: Chapter 3, which combines them into the trade-off theory, and Chapter 4, which applies it to two cases.
- Asymmetric information and managers' incentives (agency costs): Chapter 5, the pecking order and the free-cash-flow problem.
- Transaction costs: under MM's logic they matter only where a firm can do something more cheaply than its investors could do it for themselves, and they appear in the later chapters alongside the other frictions rather than as a theory of their own.

The full Lecture 4b slides close by previewing the first of these. Interest payments are tax-deductible for the firm while dividends and retained earnings are not, so "the IRS gets a slice too" and financial policy can shrink that slice. MM's logic survives: the pie of before-tax cash flows is unaffected by capital structure, but the government's share of it is not. That is where Chapter 3 begins.

> **Warning: what MM does not say**
>
> MM does not say that a firm's financing is unimportant in practice, that debt is riskless, that the cost of equity is constant, or that leverage cannot raise expected earnings per share. It says that, under its assumptions, leverage cannot change the total value of the firm. Leverage can raise expected EPS and the expected return on equity; it does so by raising risk in exact proportion.

## 2.13 Exercises

1. **(Concept)** For each security, list which of the six characteristics of Section 2.2 (payoff structure, priority, maturity, covenants, voting rights, options) distinguish it from plain common stock: (a) a ten-year secured bank loan whose agreement caps dividends; (b) a convertible bond; (c) non-voting preferred stock with a fixed dividend paid before common dividends. Then explain in one sentence why, under MM, none of these features changes the total value of the firm.
2. **(Computation)** A firm has book debt of \$240 million, book equity of \$360 million and 40 million shares trading at \$24. (a) Compute its debt ratio as defined in the course's industry table (book debt over book debt plus market equity). (b) Compute its book leverage $D/(D + E)$ using book values only. (c) Which number is closer to the electric-and-gas average of 43.2%, and which to the chemicals average of 17.3%? What does the comparison show about measuring leverage?
3. **(Computation)** A firm's debt is worth \$300 million with expected return 6%, and its equity is worth \$700 million with expected return 15%. (a) Find $r_A$. (b) Assuming MM and that the debt stays riskless at 6%, find $r_E$ after a recap that raises debt to \$500 million and lowers equity to \$500 million. (c) Verify that the WACC is unchanged.
4. **(Computation)** Assets will be worth 200 in state 1 and 50 in state 2. State prices are $q_1 = 0.5$ and $q_2 = 0.4$, and the true probabilities are $p_1 = 0.6$ and $p_2 = 0.4$. A levered firm has zero-coupon debt with face value 70. (a) Find the payoffs and the values of the debt, the equity and the whole firm. (b) Find $r_f$, $r_A$, $r_D$ and $r_E$. (c) Verify $r_A = (D/V)r_D + (E/V)r_E$ and Theorem 2.2.
5. **(Proof)** (a) Starting from $\tilde X_D + \tilde X_E = \tilde X$ and $V = D + E$, prove the realised-return identity $\tilde R_A = (D/V)\tilde R_D + (E/V)\tilde R_E$. (b) Deduce $\beta_E = \beta_A + (D/E)(\beta_A - \beta_D)$, stating which property of covariance you use. (c) Show that if the debt is riskless, $\beta_E = \beta_A V/E$.
6. **(Computation)** In the setting of Exercise 4, firm L's debt and equity trade at 55 and 65, but the identical all-equity firm U trades at 112. Construct an arbitrage using 1% of each firm, show its cash flows today and in each state, and state the profit in dollars if all figures are in millions of dollars.
7. **(Computation)** Firm U is all equity, worth \$800 million, with assets that will be worth \$1,000 million or \$700 million next year. Firm L has identical assets and has borrowed \$300 million at a riskless 5%. (a) Show how an investor can replicate 2% of L's equity using U's shares and personal borrowing, and find the cost. (b) What must L's equity be worth? (c) If L's equity traded at \$520 million, describe the arbitrage and its profit today.
8. **(Computation)** In Exercise 7, an investor owns 5% of L's equity but wants the risk of an all-equity firm. Show how she can undo L's leverage, give her payoffs in both states, and confirm that her total outlay equals 5% of $V_U$.
9. **(Computation)** A comparable firm has equity beta 1.6, debt ratio $D/V = 0.35$ and debt beta 0.15. (a) Find its asset beta. (b) Relever it for a firm with the same business risk, debt ratio $D/V = 0.5$ and debt beta 0.25. (c) With $r_f = 4.5\%$ and market risk premium 6%, find $r_A$, $r_D$ and $r_E$ for the second firm, and check Theorem 2.2.
10. **(Computation)** An all-equity firm has 50,000 shares at \$40 and perpetual EBIT of \$100,000, \$300,000 or \$500,000 with probabilities 0.25, 0.5 and 0.25; it pays out all earnings and there are no taxes. It borrows \$500,000 at a riskless 10% and repurchases shares. (a) Compute EPS in each state before and after. (b) Compute expected EPS and the cost of equity before and after. (c) Show that the share price stays at \$40. (d) Find the EBIT at which EPS is the same under both structures, and interpret it.
11. **(Concept)** A CFO says: "Our bonds (treat them as riskless) yield 5% and our shareholders expect 14%. This 9% project of the same risk as our business, costing \$50 million and paying \$4.5 million a year for ever, clears our cost of debt by 4 points, so we should fund it with bonds." The firm's assets have $r_A = 10\%$. Identify the fallacy, compute the project's NPV, and explain where the CFO's "4 points" go.
12. **(Computation)** A firm's assets have $r_A = 11\%$. Its debt is riskless at 5% up to $D/V = 0.4$; at $D/V = 0.6$ it becomes risky with $r_D = 7\%$. Compute $r_E$ and the WACC at $D/V = 0, 0.2, 0.4, 0.6$. Comment on how $r_E$ behaves between 0.4 and 0.6.
13. **(Proof)** Suppose the debt is riskless. (a) Prove that $\sigma_E = (V/E)\sigma_A$. (b) Prove that the Sharpe ratio of equity, $(r_E - r_f)/\sigma_E$, equals that of the assets, $(r_A - r_f)/\sigma_A$. (c) Evaluate $\sigma_E$ when $\sigma_A = 20\%$ and $D/V = 0.4$. What does (b) say about whether leverage is a "good deal" for shareholders?
14. **(Proof)** Generalise Proof 3. Let there be $S$ states, with asset payoff $X_s$ in state $s$, and let firm L have debt of face value $F > 0$ (any value, possibly above every $X_s$). (a) Show that L's debt and equity pay $\min(X_s, F)$ and $\max(X_s - F, 0)$, and that these always add to $X_s$. (b) Prove by contradiction that no arbitrage implies $V_L = V_U$. (c) Explain why the proof needs neither probabilities nor positive state prices.
15. **(Application)** Two all-equity firms with no operating synergies plan to merge: X is worth \$600 million with $r_A = 12\%$, Y is worth \$400 million with $r_A = 9\%$, and each produces a perpetual expected cash flow. A banker claims the merged firm deserves a 10% discount rate "because it is diversified" and values it at \$1,080 million. (a) Find each firm's expected cash flow. (b) Find the merged firm's correct $r_A$ and value. (c) Explain, using MM's Intuition 2, why diversification at the firm level does not create value here.
16. **(Concept)** True or false? Give a reason. (a) MM requires the firm's debt to be riskless. (b) If a recap raises expected EPS, it raises the share price. (c) Under MM, a higher $r_E$ after a recap means shareholders are worse off. (d) Under MM, a firm's dividend policy does not affect its value. (e) Because $r_D < r_E$, replacing equity with debt lowers the WACC.
17. **(Proof and computation)** Use the two-state firm of Worked example 2.2: asset payoffs 180 and 60, state prices 0.45 and 0.50, probabilities 0.6 and 0.4. (a) For debt face values $F = 50$, $80$ and $120$, compute $D$, $E$, $D/E$, $r_D$, $r_E$ and the WACC. (b) Show that the WACC equals $r_A$ in every case. (c) Prove that $r_E = 1/3$ for every $F$ with $60 \le F < 180$, and explain why the cost of equity stops rising once the debt is risky in this model, even though Theorem 2.2 still holds.

### Solutions

> **Solution 2.1**
>
> (a) The bank loan differs in payoff structure (fixed promised payments), priority (paid before equity, and secured, so ahead of other creditors on the pledged assets), maturity (ten years) and covenants (the dividend cap). It has no votes and no options.
>
> (b) The convertible bond differs in payoff structure, priority and maturity like any bond, and it carries an option: the holder can exchange it for shares.
>
> (c) The preferred stock differs in payoff structure (fixed dividend, no share of growth), priority (paid before common dividends) and voting rights (none). It typically has no maturity.
>
> Under MM, each feature only changes how the asset payoff $\tilde X$ is divided among claimants; since the claims together still receive exactly $\tilde X$ in every state, value additivity gives the same total value.

> **Solution 2.2**
>
> Market equity is $40 \times 24 = \$960$ million.
>
> (a) Course debt ratio: $240/(240 + 960) = 240/1{,}200 = 20\%$.
>
> (b) Book leverage: $240/(240 + 360) = 240/600 = 40\%$.
>
> (c) On the market-equity measure the firm (20%) looks like the chemicals industry (17.3%); on book values (40%) it looks like electric and gas (43.2%). The same balance sheet can look moderately or highly levered depending on the measure, because market equity reflects expected future growth that book equity does not record. Comparisons of leverage are meaningful only if every firm is measured the same way.

> **Solution 2.3**
>
> (a) $V = 300 + 700 = 1{,}000$. $r_A = 0.3(6\%) + 0.7(15\%) = 1.8\% + 10.5\% = 12.3\%$.
>
> (b) Under MM, $r_A$ stays 12.3% and $V$ stays \$1,000 million. After the recap $D/E = 500/500 = 1$, so $r_E = 12.3\% + 1(12.3\% - 6\%) = 18.6\%$.
>
> (c) WACC after: $0.5(6\%) + 0.5(18.6\%) = 3\% + 9.3\% = 12.3\%$, the same as before.

> **Solution 2.4**
>
> (a) Debt pays $\min(200, 70) = 70$ in state 1 and $\min(50, 70) = 50$ in state 2; equity pays $130$ and $0$. Values: $V = 0.5(200) + 0.4(50) = 100 + 20 = 120$; $D = 0.5(70) + 0.4(50) = 35 + 20 = 55$; $E = 0.5(130) + 0.4(0) = 65$. Indeed $55 + 65 = 120$.
>
> (b) $r_f = 1/(0.5 + 0.4) - 1 = 1/0.9 - 1 = 11.11\%$. Expected payoffs: assets $0.6(200) + 0.4(50) = 140$, debt $0.6(70) + 0.4(50) = 62$, equity $0.6(130) = 78$. So $r_A = 140/120 - 1 = 16.67\%$, $r_D = 62/55 - 1 = 12.73\%$, $r_E = 78/65 - 1 = 20\%$. The debt is risky (it defaults in state 2), so $r_D$ exceeds $r_f$.
>
> (c) $(55/120)(12.727\%) + (65/120)(20\%) = (7 + 13)/120 = 16.67\%$, since $55 \times 0.12727 = 7$ and $65 \times 0.2 = 13$. Theorem 2.2: $D/E = 55/65 = 0.84615$, and $16.667\% + 0.84615(16.667\% - 12.727\%) = 16.667\% + 3.333\% = 20\%$.

> **Solution 2.5**
>
> (a) $1 + \tilde R_A = \tilde X/V = (\tilde X_D + \tilde X_E)/V = (D/V)(\tilde X_D/D) + (E/V)(\tilde X_E/E) = (D/V)(1 + \tilde R_D) + (E/V)(1 + \tilde R_E)$. Because $D/V + E/V = 1$, the right side is $1 + (D/V)\tilde R_D + (E/V)\tilde R_E$; subtract 1.
>
> (b) Covariance with $\tilde R_M$ is linear: $\mathrm{Cov}(a\tilde Y + b\tilde Z, \tilde R_M) = a\,\mathrm{Cov}(\tilde Y, \tilde R_M) + b\,\mathrm{Cov}(\tilde Z, \tilde R_M)$ for constants $a$, $b$. With $a = D/V$ and $b = E/V$ (known today) and dividing by $\mathrm{Var}(\tilde R_M)$, $\beta_A = (D/V)\beta_D + (E/V)\beta_E$. Multiply by $V/E$: $(1 + D/E)\beta_A = (D/E)\beta_D + \beta_E$, so $\beta_E = \beta_A + (D/E)(\beta_A - \beta_D)$.
>
> (c) Riskless debt has a constant return, whose covariance with anything is zero, so $\beta_D = 0$ and $\beta_E = \beta_A(1 + D/E) = \beta_A V/E$.

> **Solution 2.6**
>
> $V_L = 55 + 65 = 120 > 112 = E_U$, so buy U and sell L's securities. In \$ millions:
>
> | Position | Today | State 1 | State 2 |
> |---|---|---|---|
> | Buy 1% of U | $-1.12$ | $+2.00$ | $+0.50$ |
> | Sell 1% of L's debt | $+0.55$ | $-0.70$ | $-0.50$ |
> | Sell 1% of L's equity | $+0.65$ | $-1.30$ | $0$ |
> | Total | $+0.08$ | $0$ | $0$ |
>
> The profit today is \$0.08 million, \$80,000, with no future obligations. Holders of L's securities who sell them and buy U achieve the same without short-selling.

> **Solution 2.7**
>
> L owes $300 \times 1.05 = 315$. L's equity pays $1{,}000 - 315 = 685$ or $700 - 315 = 385$; the debt is riskless because $700 > 315$.
>
> (a) 2% of L's equity pays 13.70 or 7.70. Buy 2% of U (cost $0.02 \times 800 = 16$, payoff 20 or 14) and borrow 6 at 5% (repay 6.30). Payoffs: $20 - 6.30 = 13.70$ and $14 - 6.30 = 7.70$. Net cost: $16 - 6 = 10$ (\$ millions).
>
> (b) By the law of one price, 2% of $E_L$ is 10, so $E_L = 500$, and $V_L = 500 + 300 = 800 = V_U$.
>
> (c) At $E_L = 520$, sell 2% of L's equity for 10.40, buy 2% of U for 16 and borrow 6. Today: $10.40 - 16 + 6 = +0.40$, that is \$400,000. Next year the homemade position pays exactly what is owed on the shares sold, in both states.

> **Solution 2.8**
>
> 5% of L's equity costs $0.05 \times 500 = 25$ and pays $34.25$ or $19.25$. Buy 5% of L's debt for $0.05 \times 300 = 15$; it pays $0.05 \times 315 = 15.75$ in both states. Combined payoffs: $34.25 + 15.75 = 50$ and $19.25 + 15.75 = 35$, which are 5% of U's payoffs (1,000 and 700). Total outlay $25 + 15 = 40 = 0.05 \times 800$.

> **Solution 2.9**
>
> (a) $\beta_A = 0.35(0.15) + 0.65(1.6) = 0.0525 + 1.04 = 1.0925$.
>
> (b) $D/E = 0.5/0.5 = 1$, so $\beta_E = 1.0925 + 1(1.0925 - 0.25) = 1.935$.
>
> (c) $r_A = 4.5\% + 1.0925(6\%) = 11.055\%$; $r_D = 4.5\% + 0.25(6\%) = 6\%$; $r_E = 4.5\% + 1.935(6\%) = 16.11\%$. Check: $11.055\% + 1(11.055\% - 6\%) = 16.11\%$.

> **Solution 2.10**
>
> Before: $V = E = 50{,}000 \times 40 = \$2{,}000{,}000$. The firm buys back $500{,}000/40 = 12{,}500$ shares, leaving 37,500. Interest is \$50,000.
>
> (a) Before: EPS $= 100{,}000/50{,}000 = \$2$, \$6 and \$10. After: net income 50,000, 250,000 and 450,000, so EPS $= \$1.33$, \$6.67 and \$12.00.
>
> (b) Expected EBIT is $0.25(100{,}000) + 0.5(300{,}000) + 0.25(500{,}000) = 300{,}000$. Expected EPS before: \$6, so $r_E = r_A = 6/40 = 15\%$. After: $0.25(1.333) + 0.5(6.667) + 0.25(12) = 6.667$; equivalently $(300{,}000 - 50{,}000)/37{,}500 = 6.667$. By Theorem 2.2, $r_E = 15\% + (500{,}000/1{,}500{,}000)(15\% - 10\%) = 16.67\%$.
>
> (c) Price $= 6.667/0.16667 = \$40$.
>
> (d) $\text{EBIT}/50{,}000 = (\text{EBIT} - 50{,}000)/37{,}500$ gives $37{,}500\,\text{EBIT} = 50{,}000\,\text{EBIT} - 2{,}500{,}000{,}000$, so $\text{EBIT} = 200{,}000$, with EPS \$4 either way. At that EBIT the assets earn $200{,}000/2{,}000{,}000 = 10\%$, the interest rate; above it leverage raises EPS, below it leverage lowers EPS.

> **Solution 2.11**
>
> It is the WACC fallacy: it compares the project with the cost of debt alone. The project has the risk of the firm's assets, so its required return is $r_A = 10\%$ whichever claims finance it. Value $4.5/0.10 = \$45$ million; NPV $45 - 50 = -\$5$ million.
>
> The 4 points (more precisely, \$4.5 million minus \$2.5 million of interest, so \$2 million a year) are a risky residual that goes to the shareholders. Raising debt makes their claim riskier, so their required return rises (Theorem 2.2). Valued at that higher rate, the residual is worth less than the risk they take on: if the new debt is fairly priced, the firm gains \$45 million of assets and \$50 million of debt, so the equity falls by \$5 million.

> **Solution 2.12**
>
> Use $r_E = r_A + (D/E)(r_A - r_D)$ and WACC $= (D/V)r_D + (E/V)r_E$.
>
> $D/V = 0$: $r_E = 11\%$, WACC 11%.
>
> $D/V = 0.2$: $D/E = 0.25$, $r_E = 11\% + 0.25(6\%) = 12.5\%$, WACC $= 1\% + 10\% = 11\%$.
>
> $D/V = 0.4$: $D/E = 2/3$, $r_E = 11\% + (2/3)(6\%) = 15\%$, WACC $= 2\% + 9\% = 11\%$.
>
> $D/V = 0.6$: $D/E = 1.5$, $r_D = 7\%$, $r_E = 11\% + 1.5(4\%) = 17\%$, WACC $= 4.2\% + 6.8\% = 11\%$.
>
> From 0.4 to 0.6, $r_E$ rises by only 2 points, against 2.5 points from 0.2 to 0.4. Once debt is risky, debtholders bear part of the business risk and demand more ($r_D$ rises), so the gap $r_A - r_D$ narrows and equity's required return rises more slowly. The WACC stays at 11% throughout.

> **Solution 2.13**
>
> (a) With $\tilde R_D = r_f$ constant, $\tilde R_E = (V/E)\tilde R_A - (D/E)r_f$. Adding a constant does not change a standard deviation, and multiplying by the positive constant $V/E$ multiplies it by $V/E$: $\sigma_E = (V/E)\sigma_A$.
>
> (b) From Theorem 2.2 with $r_D = r_f$: $r_E - r_f = r_A - r_f + (D/E)(r_A - r_f) = (V/E)(r_A - r_f)$. Dividing by $\sigma_E = (V/E)\sigma_A$ gives $(r_E - r_f)/\sigma_E = (r_A - r_f)/\sigma_A$.
>
> (c) $V/E = 1/0.6$, so $\sigma_E = 20\%/0.6 = 33.33\%$.
>
> Leverage moves shareholders along the same line of risk and reward: they earn more expected return per unit of extra risk at exactly the rate the assets already offered, which investors could have obtained themselves by borrowing. It is not a good deal; it is a fair one.

> **Solution 2.14**
>
> (a) Debt has priority up to $F$. If $X_s \ge F$, debt gets $F = \min(X_s, F)$ and equity the rest, $X_s - F = \max(X_s - F, 0)$. If $X_s < F$, the firm defaults, debt takes all $X_s = \min(X_s, F)$ and equity, protected by limited liability, gets $0 = \max(X_s - F, 0)$. In both cases the sum is $X_s$.
>
> (b) Suppose $V_U > V_L$. Sell a fraction $\alpha$ of U's equity and buy the fraction $\alpha$ of L's debt and of L's equity. Cash today: $\alpha(V_U - V_L) > 0$. In state $s$: $-\alpha X_s + \alpha\min(X_s, F) + \alpha\max(X_s - F, 0) = 0$ by (a). This is an arbitrage, a contradiction. The case $V_U < V_L$ is symmetric with all positions reversed. Hence $V_U = V_L$.
>
> (c) The argument compares payoffs state by state and invokes only the law of one price. It never weights states, so it needs no probabilities and no state prices; it holds for any beliefs investors may have, as long as they agree on the payoffs.

> **Solution 2.15**
>
> (a) For a perpetuity, cash flow $=$ value $\times$ rate: X produces $600 \times 0.12 = \$72$ million and Y produces $400 \times 0.09 = \$36$ million, \$108 million in total.
>
> (b) The merged assets are a portfolio of the two sets of assets, so $r_A = 0.6(12\%) + 0.4(9\%) = 10.8\%$, and the value is $108/0.108 = \$1{,}000$ million $= 600 + 400$.
>
> (c) Any investor can hold both X and Y shares in the proportions 60:40 and obtain the merged firm's cash flows; she will not pay a premium for a firm that does this for her (Intuition 2). The banker's 10% understates the risk of the combined cash flows; the extra \$80 million is a discount-rate error, not value.

> **Solution 2.16**
>
> (a) False. The proofs used only $\tilde X_D + \tilde X_E = \tilde X$ and no arbitrage; Worked example 2.2 has risky debt.
>
> (b) False. Expected EPS can rise because equity has become riskier; the higher cost of equity offsets it exactly (Worked example 2.7).
>
> (c) False. A higher $r_E$ is the fair compensation for higher risk; their wealth is unchanged by Theorem 2.1.
>
> (d) True, under MM's assumptions: paying a dividend is a purely financial transaction, so by Proof 2 it has zero NPV (the "curse of MM"). Chapter 7 studies why it may matter in practice.
>
> (e) False. Replacing equity by debt raises $r_E$ by exactly enough to keep WACC $= r_A$; this is the WACC fallacy.

> **Solution 2.17**
>
> $V = 0.45(180) + 0.50(60) = 111$; expected asset payoff $0.6(180) + 0.4(60) = 132$; $r_A = 132/111 - 1 = 18.92\%$.
>
> (a) $F = 50$: debt pays 50 in both states (riskless), $D = 0.95 \times 50 = 47.5$, $r_D = 50/47.5 - 1 = 5.26\%$. Equity pays 130 and 10, $E = 58.5 + 5 = 63.5$, expected payoff $78 + 4 = 82$, $r_E = 82/63.5 - 1 = 29.13\%$. $D/E = 0.748$.
>
> $F = 80$: $D = 66$, $E = 45$, $D/E = 1.467$, $r_D = 72/66 - 1 = 9.09\%$, $r_E = 60/45 - 1 = 33.33\%$ (Worked example 2.2).
>
> $F = 120$: debt pays 120 and 60, $D = 54 + 30 = 84$, expected payoff $72 + 24 = 96$, $r_D = 96/84 - 1 = 14.29\%$. Equity pays 60 and 0, $E = 27$, expected payoff 36, $r_E = 36/27 - 1 = 33.33\%$. $D/E = 3.111$.
>
> (b) WACC $\times V$ is the expected payoff of debt plus equity minus their value: for $F = 50$, $(50 - 47.5) + (82 - 63.5) = 2.5 + 18.5 = 21$; for $F = 80$, $6 + 15 = 21$; for $F = 120$, $12 + 9 = 21$. So WACC $= 21/111 = 18.92\% = r_A$ in every case.
>
> (c) If $60 \le F < 180$, equity pays $180 - F > 0$ in state 1 and 0 in state 2 (at $F = 60$ the debt is exactly riskless; at $F \ge 180$ the equity is worthless and $r_E$ is undefined). Its value is $0.45(180 - F)$ and its expected payoff $0.6(180 - F)$, so $1 + r_E = 0.6/0.45 = 4/3$, whatever $F$ in this range. Once the debt is risky, equity is a pure claim on state 1, and every such claim has the same expected return. Theorem 2.2 still holds: at $F = 120$, $18.92\% + 3.111(18.92\% - 14.29\%) = 33.33\%$. The increase in $D/E$ is offset exactly by the narrowing of $r_A - r_D$ as the debtholders take on more of the risk. With more states the cost of equity typically keeps rising, but more slowly, which is the shape of the dashed curves in Figure 2.4.

## 2.14 Summary

Capital structure is the way a firm's asset cash flows are divided among claimants. Firms and industries differ widely in how much they borrow, and that variety is the puzzle the financing half of the course sets out to explain. This chapter set up the benchmark against which every explanation is measured.

The Modigliani–Miller theorem says that if markets have no arbitrage and no asymmetric information, there are no taxes, transaction or bankruptcy costs, and investment policy is fixed, then the value of a firm does not depend on its capital structure. We proved it three ways: by value additivity (the pie), by observing that every purely financial transaction is zero-NPV, and by showing that any violation would allow an arbitrage, because investors can unlever a levered firm or lever an unlevered one on their own account. The three proofs are views of one fact: a cash-flow stream has one price, however it is sliced.

Leverage does not change the risk or the required return of the assets, but it concentrates that risk on the shareholders. The required return on equity rises with leverage, $r_E = r_A + (D/E)(r_A - r_D)$, and so does the equity beta. Higher expected EPS and higher expected equity returns are fair compensation for higher risk, not value creation. Because the WACC equals $r_A$, "cheap" debt does not lower the cost of capital: its hidden cost is the extra return the shareholders demand.

- The firm is a portfolio of its claims: $r_A = (D/V)r_D + (E/V)r_E$ and $\beta_A = (D/V)\beta_D + (E/V)\beta_E$ always hold.
- MM: under its assumptions, $V$ is independent of capital structure, with risky or riskless debt alike.
- The proofs need only the law of one price; they need no probabilities and no model of risk.
- Leverage raises $r_E$, $\beta_E$, the risk of EPS and (when EBIT exceeds the break-even level) expected EPS, all without changing value.
- WACC fallacy: debt has a low cost but is not a good deal; WACC $= r_A$ is independent of leverage.
- Win-Win and EPS fallacies: tailoring securities and raising EPS do not create value unless markets are incomplete or an MM assumption fails.
- Use MM by separating the LHS from the RHS and asking which assumption a financing argument relies on, and how much its failure is worth.

## Sources

- MIT OpenCourseWare, 15.402 Finance Theory II, Spring 2003 (Dirk Jenter and Katharina Lewellen): [course home page](https://ocw.mit.edu/courses/15-402-finance-theory-ii-spring-2003/).
- 15.402 Lecture 4b, "Capital Structure" full slides (Katharina Lewellen, February 18 and 19, 2003): key questions of corporate finance, financing policy, capital structures of US and international corporations, sources of funds, 1997 industry leverage table, MM irrelevance theorem and Proofs 1–3, MM intuitions 1 and 2, the curse of MM, using MM sensibly, the WACC, EPS and Win-Win fallacies, leverage, returns and risk (slides 29–32), the EPS recap example (slides 33–35), practical implications, and the preview of corporate taxes (slides 39–47). Used throughout Sections 2.1–2.12.
- 15.402 LN04, "Capital Structure I" shortened lecture notes (Dirk Jenter): definition and characteristics of capital structure, sources of funds 1979–97, industry debt ratios, the Ibbotson returns table 1926–1997, MM theorem with the zero-NPV proof, Proof 1 (state payoffs) and Proof 2 (arbitrage), MM intuitions, the curse of MM and using MM sensibly. Used in Sections 2.2–2.8 and 2.12.
- 15.402 LN05, "Capital Structure 2" lecture notes (Dirk Jenter), opening pages: the WACC fallacy (including the remark that the hidden cost of debt is unrelated to default risk), practical implications of MM, and what is missing from the simple MM story. Used in Sections 2.8, 2.11 and 2.12.
- 15.402 Lecture 14b, "Cost of Capital" full slides: business risk versus financial risk and "The WACC Fallacy (Revisited)", for the statement that WACC is independent of leverage and the $k_D$, $k_E$ notation. Used in Sections 2.9 and 2.11.
- Exercises are original; Exercises 6, 7 and 10 follow the structure of the course's two-firm arbitrage example and EPS recap example with new numbers. Worked examples 2.1–2.8 use original numbers. The merger application in Section 2.12 and Exercise 15 are author-created ("Beyond the course").
- Supplementary: F. Modigliani and M. H. Miller, "The Cost of Capital, Corporation Finance and the Theory of Investment", American Economic Review 48 (1958), 261–297, the original statement of the theorem. The state-price formalism of Section 2.5 is standard Finance Theory I material, used here as a computational device.
