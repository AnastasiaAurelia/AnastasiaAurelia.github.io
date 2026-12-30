## 16.1 A risk with no clean instrument

Suppose you manage the treasury of a company whose profit depends on the outcome of a single yes-or-no event: a referendum, a regulatory ruling, an interest-rate decision. If the answer is "yes", you lose \$5 million. If the answer is "no", you lose nothing. Which instrument do you buy or sell to remove that risk?

The first part of Lecture 20 of 18.642 is a guest lecture by Tarek Mansour, an MIT graduate and co-founder of Kalshi, and it starts from exactly this gap. He describes the situation around the 2016 Brexit vote. Many people wanted a hedge or an exposure to a *binary* outcome, and there was no instrument built for it. They used what existed: stocks, options and other traditional instruments. In his words the result "was a proxy", it was indirect, and it was expensive because the trading was *over the counter* (OTC), that is, negotiated privately with a bank rather than on a public exchange.

Mansour then draws the conclusion that organises this chapter. There are financial markets that price equities, bonds, commodities and currencies. What if there were a market that prices "basically any question about the future"? He expected such a market to be potentially the biggest of all because it is broader than anything before it, and he reports that the main obstacle was regulatory, not mathematical: historically the United States had made such markets illegal or left them unregulated.

This chapter is different from the ones before it. The lecture contains almost no formulas: it is a talk about building something. So the chapter has two jobs. The first is to recount what the lecture actually says about how a federally regulated event exchange is built: its legal path, its order book, its collateral model, its market makers, its fees and its customers. The second is to supply the mathematics that makes each of those design choices precise, using only tools you already have from Chapter 3 (state prices and pricing measures) and Chapter 1 (discounting). Because the lecture has no formulas, every formula, theorem and model in this chapter was built by us on top of those chapters, not taken from Mansour. Passages that also need ideas the course never teaches (collateral netting, the adverse-selection model of market making) are marked "Beyond the course". Every claim about what Mansour said carries a line reference into the transcript, and none of the numbers in the worked examples are Kalshi's; they are invented for illustration, except where a number is explicitly attributed to the lecture.

> **Key idea: the question this chapter answers**
>
> An *event contract* turns a yes-or-no question about the future into a tradable asset that pays \$1 if the answer is yes and \$0 otherwise. A *prediction market* is an exchange on which such contracts trade. The engineering problem is to make that exchange safe, liquid and legal. The mathematical problem is to say what the price means and what can go wrong.

## 16.2 The event contract as a mathematical object

### The real problem

To hedge or to speculate on an event we need a payoff that depends on the event and on nothing else. A stock depends on the event but also on interest rates, the market and a hundred other things, which is why Mansour calls a stock-based hedge a proxy. We want the cleanest possible payoff.

### Definition

Fix a future date $T$ and a question whose answer will be known by then. Let $E$ denote the event "the answer is yes". The **indicator** of $E$ is the random variable

$$
\mathbf 1_E =
\begin{cases}
1 & \text{if } E \text{ occurs},\\
0 & \text{if } E \text{ does not occur.}
\end{cases}
$$

The **Yes contract** on $E$ pays $\mathbf 1_E$ dollars at time $T$. The **No contract** pays $1 - \mathbf 1_E$, which is the indicator of the complement $E^c$. A contract is a *binary option* (or digital option) in the language of Chapters 3 and 18; the new word "event" only emphasises that the underlying is not a stock price but a question.

**Notation.** $p_E$ is the price today of one Yes contract on $E$, quoted in dollars between 0 and 1 (so $p_E = 0.45$ means 45 cents). The lecture quotes spreads and slippage in the same way: "\$0.01 spread". $\rho = 1 + r_f T$ is the gross risk-free return over $[0, T]$ from Chapter 3.

### What the price means

In the one-period economy of Chapter 3 the price of any claim is its expected payoff under the pricing measure $Q$, discounted at the risk-free rate. A Yes contract pays $\mathbf 1_E$, so

$$
p_E = \frac{E_Q[\mathbf 1_E]}{\rho} = \frac{Q(E)}{\rho}.
$$

The step $E_Q[\mathbf 1_E] = Q(E)$ holds because the expectation of an indicator is the probability of the set. This is the whole content of the claim "the price is the probability". It is exact in a world with $\rho = 1$ (a short horizon, or zero interest) and with $Q$ equal to the real-world probability. It is only approximately true otherwise, for two reasons that Section 16.11 returns to: the discount factor $1/\rho$, and the difference between $Q$ and the real-world measure $P$ (the risk premium). Treat the price as a market-implied probability, not as a forecast certified by mathematics.

> **Worked example 16.1: from price to probability**
>
> A Yes contract on $E$ trades at $p_E = 0.55$ and the risk-free return over the life of the contract is $\rho = 1.02$. Then $Q(E) = \rho\, p_E = 1.02 \times 0.55 = 0.561$. The No contract must trade at $p_{E^c} = Q(E^c)/\rho = (1 - 0.561)/1.02 = 0.439/1.02 \approx 0.4304$. Check: $p_E + p_{E^c} = 0.55 + 0.4304 = 0.9804 = 1/1.02$.

### Three price relations that need no model

Three facts follow from no-arbitrage alone, and each of them becomes a trading rule on an exchange.

> **Theorem 16.1 (consistency of event prices)**
>
> In an arbitrage-free market with a pricing measure $Q$ and gross return $\rho$:
>
> 1. $p_E + p_{E^c} = 1/\rho$.
> 2. If $A \subseteq B$ (whenever $A$ occurs, $B$ occurs), then $p_A \le p_B$.
> 3. If $E_1, \dots, E_n$ are mutually exclusive and exhaustive (exactly one occurs), then $p_{E_1} + \dots + p_{E_n} = 1/\rho$.

**Proof.** Part 1: $\mathbf 1_E + \mathbf 1_{E^c} = 1$ for every outcome, so holding one Yes and one No pays \$1 for certain. A sure \$1 at time $T$ costs $1/\rho$ today (the bond), and any other price allows arbitrage. In pricing-measure language, $p_E + p_{E^c} = (Q(E) + Q(E^c))/\rho = 1/\rho$.

Part 2: if $A \subseteq B$ then $\mathbf 1_B - \mathbf 1_A = \mathbf 1_{B \setminus A} \ge 0$ in every outcome. A claim that never pays a negative amount cannot have a negative price: $p_B - p_A = Q(B \setminus A)/\rho \ge 0$. If instead $p_B < p_A$, buy $B$, sell $A$: you receive money today and owe nothing in any outcome.

Part 3: $\sum_i \mathbf 1_{E_i} = 1$ in every outcome, so the sum of the prices is the price of a sure \$1, which is $1/\rho$. ∎

Numerical sanity check of part 3 with $\rho = 1$: three candidates trading at 0.45, 0.35 and 0.20 sum to 1. If they trade at 0.45, 0.35 and 0.25 the sum is 1.05, and selling all three yields \$1.05 now for a liability of exactly \$1 later. Exercise 9 follows that trade through to the end, fees included.

Part 3 is the reason an event exchange needs a rule linking different contracts. A single "election winner" market with three candidates is three contracts that must add up. An exchange does not impose that identity; traders and market makers enforce it by arbitrage, exactly as they do for stocks and index futures.

## 16.3 Hedging a yes-or-no exposure

### The problem

Return to the treasurer of Section 16.1: a loss of $L$ dollars if $E$ occurs and nothing otherwise. The unhedged profit and loss is $-L\,\mathbf 1_E$. Throughout this section we ignore discounting over the short life of the contract (take $\rho = 1$), so that dollars paid today and dollars received at $T$ can be added directly. Suppose you buy $N$ Yes contracts at price $p$ each. Your total profit and loss is

$$
\Pi = -L\,\mathbf 1_E + N(\mathbf 1_E - p).
$$

The first term is the exposure. The second is the contract position: it earns $N(1 - p)$ if the event occurs and loses $Np$ if it does not (the purchase price is sunk either way).

### Derivation of the hedge ratio

Write the two outcomes separately:

$$
\Pi_{\text{event}} = -L + N(1 - p), \qquad \Pi_{\text{no event}} = -Np.
$$

The spread between them is $\Pi_{\text{no event}} - \Pi_{\text{event}} = L - N$, so the risk disappears exactly when $N = L$: buy one Yes contract per dollar of exposure. Then $\Pi_{\text{event}} = -L + L(1-p) = -Lp$, equal to $\Pi_{\text{no event}} = -Lp$. The hedged outcome is a certain loss of $Lp$. That sure cost is the *premium* for removing the risk. It plays the role of an insurance premium: with $\rho = 1$ we have $p = Q(E)$, so $Lp = L\,Q(E)$ is the expected loss computed with the market's pricing probability.

> **Worked example 16.2: hedging a \$5 million exposure**
>
> $L = \$5,000,000$ and the Yes contract trades at $p = 0.45$. A full hedge buys $N = 5,000,000$ contracts, costing \$2,250,000. In either outcome the net result is $-\$2,250,000$: if the event occurs, $-5,000,000 + 5,000,000 \times 0.55 = -2,250,000$; if it does not, $-5,000,000 \times 0.45 = -2,250,000$.
>
> A partial hedge with $N = 2{,}000{,}000$ gives $-5{,}000{,}000 + 2{,}000{,}000 \times 0.55 = -3{,}900{,}000$ if the event occurs and $-2{,}000{,}000 \times 0.45 = -900{,}000$ if not. The range of outcomes has shrunk from \$5 million (unhedged) to \$3 million, the difference $L - N$. (In general the range is $|L - N|$: buying more than $L$ contracts over-hedges, and you then gain if the event occurs.)

The figure shows the three position lines of this example: the exposure, the contract, and the combination.

<!-- visual:f16-1 -->

The two bars at "event" and "no event" for the unhedged exposure are far apart; the hedged bars coincide. What to notice: the hedge does not make you better off. It makes the two outcomes equal. Whether that is a good trade depends on whether $Lp$ is a fair price for the risk.

The interactive below lets you move the exposure, the contract price and the number of contracts, and shows both outcomes.

<!-- visual:i16-2 -->

### Why this beats a proxy

Mansour's point about Brexit was that a stock or option hedge leaves *basis risk*: the instrument also moves for reasons unrelated to the event. With an event contract the payoff is exactly $\mathbf 1_E$, so the basis risk is zero by construction, although you must still check that the contract's settlement rule matches the event that hurts you. (A contract defined as "the vote is for leave" does not hedge a loss that depends on the date the law takes effect.)

> **Beyond the course: size matters.** A full hedge for \$5 million of exposure needs five million contracts. Whether the market can supply that without moving the price is a question about the order book (Section 16.5), not about the formula above.

## 16.4 Exchange, bookie and natural risk

### The student's question

A student asked the obvious question: how is this different from a betting market? Mansour's answer has three parts, and we will take them in turn.

1. **It is an exchange.** "People are trading against each other. There's no bookie". On a betting site the operator sets the odds and takes the other side. On an exchange there is an *order book* of orders from independent participants, as in a stock market.
2. **The prices come from other people.** An institution hedging Brexit would not use a betting market, because the bookie sets the price; it would use an investment bank, where it negotiates bilaterally and gets poor prices. On an exchange "other people... independently pricing the events" tell you what the right price is.
3. **The risk is natural, not artificial.** Rolling a die in a casino creates a risk for entertainment; Brexit exists whether or not anyone bets, and some people are exposed to it and want to transfer it. This, Mansour says, is the delineation from a regulatory and legal perspective.

He also says the similarities are real, that he does not "discern them quite much", and that over time the two converge. A careful reader should therefore treat the three points as a description of Kalshi's position, not as a theorem separating gambling from finance. Section 16.11 returns to this.

### The order book and matching

An **order book** lists resting orders by price. A *bid* is an order to buy at or below a stated price; an *ask* (or offer) is an order to sell at or above a stated price. The best bid and best ask define the *spread*, the best ask minus the best bid. A **market order** buys or sells at whatever prices are available; a **limit order** specifies a worst acceptable price and rests in the book if it cannot be filled.

An event exchange has a neat feature. A Yes contract and a No contract are complements, so a bid for Yes at price $b$ and a bid for No at price $c$ can trade against each other whenever $b + c \ge 1$. To see why, look at what each side holds after the trade: the Yes buyer pays some $b' \le b$ and the No buyer pays some $c' \le c$ with $b' + c' = 1$ (neither pays more than its limit), and the exchange now holds exactly \$1 for a pair that will pay \$1 to exactly one of them. Such $b'$ and $c'$ exist exactly when $b + c \ge 1$: take $b' = b$ and $c' = 1 - b$, which satisfies $c' \le c$ precisely because $b + c \ge 1$. Equivalently, buying No at $c$ is the same position as selling Yes at $1 - c$: the seller of Yes at price $s$ receives $s$ and owes $\mathbf 1_E$, so profit and loss is $s - \mathbf 1_E$, while the buyer of No at $c = 1 - s$ earns $(1 - \mathbf 1_E) - (1 - s) = s - \mathbf 1_E$. The two are identical, so a single order book for Yes serves both.

> **Worked example 16.3: a Yes bid meets a No bid**
>
> A resting bid wants 1,000 Yes contracts at 0.57. A new order wants to buy 600 No contracts at up to 0.45. Since $0.57 + 0.45 = 1.02 \ge 1$ the orders cross. Trading at the resting price, the Yes buyer pays 0.57 per contract and the No buyer pays $1 - 0.57 = 0.43$, which is better than the 0.45 limit. For 600 contracts the Yes buyer pays $600 \times 0.57 = \$342$ and the No buyer pays $600 \times 0.43 = \$258$. The exchange holds \$600, and exactly \$600 will be paid out to whoever is right. The remaining 400 Yes contracts still rest in the book.

### Trading against traditional assets

Mansour reports that the main arbitrage he sees is not against betting markets, because Kalshi is "the only legal one in the US", but against traditional financial assets. During the election, hedge funds arbitraged the election market against crypto and the S&P. The logic is the one from Chapter 3: if an event moves the S&P in a known way, then a position in the S&P and an offsetting position in the event contract form a package that is much less risky than either leg, and prices that disagree with that model are an opportunity. It is a model-dependent trade, not a riskless one: the S&P also moves for reasons that have nothing to do with the event (Section 16.10). We do not have the data to say how large the gaps were, and the lecture does not say either.

## 16.5 Depth, slippage and the walking of the book

### The problem

The quoted price of a contract is the price for the *first* contract. A hedger who needs five million contracts will exhaust the best level of the book and must trade at progressively worse prices. The relevant price is the average price for the whole order.

### Definitions

Suppose the asks (orders to sell) are $(a_1, q_1), (a_2, q_2), \dots$ with $a_1 < a_2 < \dots$, where $a_k$ is the price of level $k$ and $q_k$ the number of contracts available there. A market order to buy $n$ contracts fills level 1 first, then level 2, and so on. (We write $n$ for the order size; the letter $Q$ stays reserved for the pricing measure.) If the order consumes levels $1, \dots, m-1$ completely and $r$ contracts at level $m$, with $n = q_1 + \dots + q_{m-1} + r$ and $0 < r \le q_m$, then

$$
\text{cost} = \sum_{k=1}^{m-1} a_k q_k + a_m r, \qquad \bar a = \frac{\text{cost}}{n}, \qquad \text{slippage} = \bar a - a_1.
$$

Here $\bar a$ is the *average fill price* and *slippage* is how much worse it is than the best price visible before you traded. (Some desks measure slippage against the mid price instead; the choice should be stated.) If $n$ exceeds the total depth, the order can only be partly filled.

> **Worked example 16.4: buying 1.2 million contracts**
>
> The Yes asks are 0.52 for 400,000 contracts, 0.53 for 600,000 and 0.55 for 1,000,000. The best bid is 0.51. An order to buy 1,200,000 Yes contracts fills 400,000 at 0.52, costing \$208{,}000; 600{,}000 at 0.53, costing \$318,000; and the remaining 200,000 at 0.55, costing \$110{,}000. The total is \$636,000, so the average price is $636{,}000/1{,}200{,}000 = 0.53$ and the slippage versus the best ask is $0.53 - 0.52 = 0.01$ (one cent). Versus the mid price $(0.51 + 0.52)/2 = 0.515$ the cost is 1.5 cents.
>
> If the event occurs the position pays \$1{,}200{,}000, a profit of \$564,000; if not, the loss is the \$636,000 paid.

### The lecture's market-making requirement

The lecture gives a striking illustration of what deep liquidity means. For the election market, market makers had to quote a spread of \$0.01 with at least \$1 million on each side, and Mansour says that the traders "could do up to \$100 million within like \$0.01 slippage". Translate this with the definitions above: a book with a one-cent spread and enormous depth at the touch behaves, for a large order, almost like the idealised market of Chapter 3 in which any quantity trades at a single price. Slippage is the measure of how far a real market is from that ideal.

The interactive lets you change the order size and side on the book of Worked example 16.4 and watch the fill walk up the levels.

<!-- visual:i16-1 -->

At the default size of 1,200,000 the readout shows the fill levels, the \$636,000 cost and the 1-cent slippage. Push the size beyond 2,000,000 (the total depth) and the readout switches to a partial fill; it does not invent liquidity that is not there.

## 16.6 Collateral, margin and the clearinghouse

### The real problem

Every trade has two sides, and each side promises to pay if it loses. If a loser cannot pay, the winner is hurt. An exchange exists partly to make that impossible, so that you do not need to know or trust your counterparty. A **clearinghouse** stands between the two sides and guarantees performance; it keeps this promise by holding collateral from both sides. Mansour mentions that Kalshi has both an exchange and a clearinghouse.

### Two collateral models

Jake Xia, one of the course's instructors, asked about margin requirements and variation margin. Mansour's answer contrasts two models.

**Margin (leverage).** A hedge fund that wants \$1 million of S&P futures does not post \$1 million. It posts a fraction, which he describes as \$100,000 or \$10,000 (10 percent or 1 percent). As the price moves, the clearinghouse pays gains to the account or demands more margin to cover losses. The money in the account is a deposit against possible losses; the position can lose more than the deposit, and the clearinghouse is exposed to the gap.

**Full cash collateralisation.** Kalshi's model, at the time of the lecture, was simpler: "100% upfront" so that "there's no risk in the system". Whatever you lose, you lose from what you put up, and you cannot lose more. The lecture adds three more facts: positions are marked to market in real time; leverage is planned for later (he guessed around the end of the following year), with a margin model still undecided and regulators "becoming very strict" about avoiding anything like 2008; and some products with strong correlation already have some collateral returned to the participant.

### Why a binary contract can be collateralised exactly

The reason full collateralisation works so cleanly for an event contract is that its payoff is *bounded*. Write the contract size as $n$ contracts at a trade price $p$ in dollars.

- The Yes buyer pays $np$ and receives $n\mathbf 1_E$. The most the buyer can lose is $np$, the amount paid.
- The Yes seller receives $np$ and owes $n\mathbf 1_E$. The most the seller can lose is $n(1 - p)$, so the seller posts $n(1-p)$.
- The two postings sum to $np + n(1-p) = n$, which is the largest amount the pair will ever have to pay out.

> **Theorem 16.2 (full collateral removes counterparty risk)**
>
> Suppose every buyer deposits $np$ and every seller deposits $n(1-p)$ at the trade price $p$. Then, for every outcome, the clearinghouse holds exactly the cash needed to pay the winners and no participant owes more than has been deposited.

**Proof.** Take one matched pair of $n$ contracts. Together the two sides have deposited $n$. If $E$ occurs the buyer receives $n$, funded by the \$n held; if not, the seller receives $n$ from the same pot. In both cases the pot equals the payout, and the loser has lost exactly what it deposited (the buyer $np$ or the seller $n(1-p)$). Summing over all matched pairs gives the claim for the whole exchange. ∎

> **Worked example 16.5: margin versus full collateral**
>
> *Futures with margin (illustrative numbers).* A fund buys \$1,000,000 of index futures with 10 percent margin, depositing \$100,000. If the index falls 12 percent in a day, the loss is \$120,000, which exceeds the deposit by \$20,000. The clearinghouse is protected only if the fund is forced to pay more margin the same day, and does.
>
> *Event contract, fully collateralised.* A trader buys 100,000 Yes contracts at 0.40 and deposits \$40,000. Whatever happens, the loss is at most \$40,000. The counterparty, who sold at 0.40, deposited $100{,}000 \times 0.60 = \$60,000$ and cannot lose more than that. The pot is \$100,000, the maximum payout.

The price of this safety is capital efficiency: a trader has to tie up more cash for the same exposure. That is why the lecture says leverage is a matter for later and a hard one, where regulators demand a careful model.

<!-- visual:f16-3 -->

The figure compares the worst-case loss of the margined futures position of Worked example 16.5 with the capped loss of the event contract. The horizontal axis is the price move; notice where the margin line is crossed (a drop of 10 percent) and the shortfall begins.

### Collateral netting for related contracts

Lecture 20 says some collateral is returned to participants when two products are strongly correlated. The lecture does not describe the rule. As an illustration only, here is what a natural rule would give in the cleanest case: nested events.

**Beyond the course.** For a portfolio of event contracts with total profit and loss $\Pi$ (a function of the outcome, counting the prices paid and received), the least collateral that guarantees the portfolio can pay in *every* outcome is $\max(0, -\min_\omega \Pi(\omega))$, the worst loss over outcomes $\omega$. Any less leaves the clearinghouse short in the worst outcome; that much always suffices, because in every outcome the trader's loss is at most the worst loss. Full collateralisation instead charges each leg separately and ignores that the legs offset.

> **Worked example 16.6: nested events**
>
> Let $A$ = "inflation is at least 3 percent" and $B$ = "inflation is at least 2 percent", so $A \subseteq B$. Buy 1,000 Yes contracts on $B$ at 0.55 and sell 1,000 Yes contracts on $A$ at 0.30. The payoff per contract of the pair is $\mathbf 1_B - \mathbf 1_A \ge 0$, and the upfront cost is $0.55 - 0.30 = 0.25$.
>
> There are three outcomes: inflation below 2 percent (neither event), between 2 and 3 percent (only $B$), at least 3 percent (both). The profit and loss of the package is $1000(\mathbf 1_B - \mathbf 1_A) - 250$, namely $-250$, $+750$, $-250$ in the three outcomes.
>
> Leg-by-leg collateral: the buyer posts $1000 \times 0.55 = 550$ and the seller of $A$ posts $1000 \times 0.70 = 700$, total \$1,250. The worst loss is only \$250, so \$1,000 could be released without ever leaving the clearinghouse short. This is the same logic as returning collateral for correlated products; Kalshi's own rule is not described in the lecture.

## 16.7 Market makers, spreads and adverse selection

### The real problem

A new exchange has no natural buyers and sellers waiting at every price. Without liquidity, the first trader sees a huge spread and goes away. The standard solution, which Mansour describes as common in traditional markets, is to bring in professional **market makers** who continuously post a bid and an ask. The lecture names firms that do this on Kalshi, mentions that they compete with each other, and states that there are definite requirements: in the election market they had to quote a \$0.01 spread with at least \$1 million on each side. Incentives are given at the start of a market's life, after which the flow itself is the reward: market makers trade against many participants and hope to earn the bid-ask spread.

### The risk the market maker takes

Quoting a 1-cent spread looks like free money: buy at 0.495, sell at 0.505, pocket one cent. It would be if every trader were equally uninformed. But some traders know more than the market maker, and they trade only when the quote is wrong. The market maker loses to them. This is called **adverse selection**. The spread has to be wide enough that the profit from uninformed traders pays for the losses to informed ones.

### A model (Beyond the course)

Let the market maker believe that the event has probability $v$ (the prior). A trader arrives. With probability $\alpha$ the trader is *informed*: this trader knows whether $E$ will occur, buys one Yes contract if it will, and sells one if it will not. With probability $1 - \alpha$ the trader is *uninformed*: buys or sells with probability $1/2$ each, regardless of $E$. The market maker sets prices so that expected profit on each trade is zero (the competitive condition when several market makers compete). As in Section 16.3 we ignore discounting ($\rho = 1$).

If the trader buys, the market maker sells a Yes contract at the ask $a$, and expects to owe $\Pr(E \mid \text{buy})$. Zero expected profit means $a = \Pr(E \mid \text{buy})$. Compute it by Bayes' rule. The probability that a trader buys, given that $E$ occurs, is $\alpha + (1-\alpha)/2 = (1+\alpha)/2$ (the informed trader surely buys; the uninformed buys half the time). Given that $E$ does not occur it is $(1-\alpha)/2$. Hence

$$
a = \Pr(E \mid \text{buy}) = \frac{v\,\tfrac{1+\alpha}{2}}{v\,\tfrac{1+\alpha}{2} + (1-v)\,\tfrac{1-\alpha}{2}} = \frac{v(1+\alpha)}{v(1+\alpha) + (1-v)(1-\alpha)}.
$$

By the same argument, for a sell the market maker buys at the bid $b$ and gets $\mathbf 1_E$:

$$
b = \Pr(E \mid \text{sell}) = \frac{v(1-\alpha)}{v(1-\alpha) + (1-v)(1+\alpha)}.
$$

> **Theorem 16.3 (zero-profit spread)**
>
> For $v = 1/2$, the zero-profit quotes are $a = (1+\alpha)/2$ and $b = (1-\alpha)/2$, so the spread $a - b$ equals $\alpha$, the fraction of informed traders.

**Proof.** Put $v = 1/2$ in the formulas: $a = (1+\alpha)/\big((1+\alpha) + (1-\alpha)\big) = (1+\alpha)/2$, and $b = (1-\alpha)/\big((1-\alpha)+(1+\alpha)\big) = (1-\alpha)/2$. Subtract. ∎

Two checks. With $\alpha = 0$ (nobody is informed) the quotes are both $1/2$, a zero spread, as they should be. With $\alpha = 1$ (everyone is informed) $a = 1$ and $b = 0$: the market maker quotes the extremes and no trade is profitable, a standard no-trade result.

> **Worked example 16.7: what a one-cent spread implies**
>
> With $v = 0.5$ and $\alpha = 0.01$ the formulas give $a = 0.505$ and $b = 0.495$, a spread of exactly 0.01. A market maker can therefore sustain a one-cent spread only if no more than about 1 percent of the order flow is informed (in this simple model). If $\alpha = 0.04$ instead, the break-even quotes are 0.52 and 0.48. A market maker who still quotes 0.505 loses an expected $0.52 - 0.505 = 0.015$ dollars per contract sold, and symmetrically on purchases.

<!-- visual:f16-4 -->

The figure plots the break-even spread against $\alpha$ for two priors, $v = 0.5$ and $v = 0.3$. Notice that for the prior away from one half the spread is *smaller* than $\alpha$ (0.0084 rather than 0.01 at $\alpha = 0.01$, and $35/207 \approx 0.169$ rather than 0.2 at $\alpha = 0.2$; Exercise 12), and the quotes are no longer symmetric about one half: they bracket the prior, $b < v < a$. A trade carries less news when the market already leans strongly one way, and as $v$ approaches 0 or 1 the spread shrinks to zero.

The model is a stripped-down version of what the market-microstructure literature calls the Glosten-Milgrom model; here it is built from scratch and has nothing to do with the lecture. In particular it ignores inventory risk, fees, the market maker's capital cost and the fact that real market makers update their prior after each trade.

## 16.8 Fees, customers and the business of an exchange

### Where the money comes from

Mansour is asked whether Kalshi is profitable. He answers that it could be, but that growth matters more at this stage, and that exchanges are hard to establish and, once they have liquidity, among the most profitable businesses. He lists three revenue sources:

1. **Trading fees**, as at CME or the New York Stock Exchange: a fee on each transaction, which he describes as taking \$1 to \$2 for each \$100 of cash put in.
2. **Market making**, through a separate arm, as in the market-making business of a large trading firm.
3. **Data**, which at the time was free and open source, with the possibility of capturing value later.

Treat "\$1 to \$2 per \$100" as a fee rate $\varphi$ between 0.01 and 0.02 applied to the cash committed. That is our modelling reading, not a statement of Kalshi's fee schedule.

### Fees create a no-trade band

A risk-neutral trader believes the event has probability $q$ (again ignoring discounting). The Yes contract costs $p$ per contract, plus a fee $\varphi p$ on the cash committed. The expected profit per contract is $q - p - \varphi p = q - p(1+\varphi)$. It is positive only when $q > p(1 + \varphi)$. On the other side, buying No at price $1 - p$ with the same proportional fee has expected profit $(1-q) - (1-p)(1+\varphi)$, which is positive when $q < 1 - (1-p)(1+\varphi)$.

> **Worked example 16.8: the no-trade band**
>
> Take $p = 0.40$ and $\varphi = 0.015$. The Yes buyer needs $q > 0.40 \times 1.015 = 0.406$. The No buyer (paying $1 - p = 0.60$) needs $q < 1 - 0.60 \times 1.015 = 1 - 0.609 = 0.391$. For any belief between 0.391 and 0.406, a trader with that belief does nothing. The band has width $0.015$, equal to $\varphi$. This is exact, not an approximation: whenever the Yes and No prices are $p$ and $1 - p$, the width is $p(1+\varphi) - \big(1 - (1-p)(1+\varphi)\big) = (1+\varphi) - 1 = \varphi$, whatever $p$ is.

Small fees therefore reduce trading, and the prices can sit off a "true" probability by as much as the band without anyone profiting. The lecture notes that retail customers can be charged more than institutions; the next subsection takes this up.

### Institutions and retail

The lecture gives the breakdown of volume as 30 to 40 percent institutional and the rest retail, expected to move toward 50/50. Institutions trade more volume but can be charged less; retail trades less volume and can be charged more. Mansour argues that the big incumbent exchanges were built institution-first, that this was a strategic error, and that prediction markets are "retail first", with institutions following. He compares Coinbase, which charges more per dollar traded but has much less volume, with CME, whose volume he calls "like a quadrillion"; take those as loose speech, not data.

Let the institutional share of volume be $s$, with fee rates $\varphi_I < \varphi_R$. Revenue per dollar of volume is

$$
R(s) = s\varphi_I + (1-s)\varphi_R.
$$

> **Worked example 16.9: the mix and the revenue (illustrative fee rates)**
>
> Take $\varphi_I = 0.3\%$ and $\varphi_R = 1.8\%$, numbers chosen for illustration, not taken from the lecture. At $s = 0.35$ the revenue per \$100 of volume is $100(0.35 \times 0.003 + 0.65 \times 0.018) = 100(0.00105 + 0.0117) = \$1.275$. At $s = 0.5$ it is $100(0.0015 + 0.009) = \$1.05$. To keep fee revenue the same while the mix moves from 35 percent to 50 percent institutional, total volume must grow by a factor $1.275/1.05 \approx 1.214$, about 21 percent.

Mansour reports more than a billion dollars of volume in the month before the lecture. If "volume" means dollars committed, and fees are 1 to 2 percent, then fee revenue for that month would be about \$10 million to \$20 million. That is an order-of-magnitude illustration and not a figure from the lecture; the lecture does not state revenue.

## 16.9 Building the exchange: the regulatory path and the architecture

### What the lecture says about the path

The narrative part of the lecture is short and factual. It can be set out in order.

1. **Starting out.** Instead of going back to Citadel, Mansour and his co-founder Luana Lopes Lara started Kalshi with the premise of a first large-scale prediction market built as a *regulated financial exchange*, an asset class that large hedge funds, institutions and brokers might one day trade.
2. **The legal answer.** They called, in his account, nearly every securities and derivatives lawyer in the country. Replies ranged from laughter to "this is just not going to work", on the grounds that the CFTC (the Commodity Futures Trading Commission, the federal regulator of futures and similar derivatives) and regulators never wanted anything like it.
3. **Two objections.** The first was that such markets could be manipulated; he answered that this is "solvable, same way we solved the stock market". The second was that it is gambling; he answered with the grain futures comparison: some people bet on grain futures and some hedge, and "it's the same thing for Brexit".
4. **The time scale.** It took "two years and a half to three" to get regulated and to launch what he describes as the first legal prediction market in the US.
5. **The election lawsuit.** The regulator did not let Kalshi list the election market. Kalshi sued the federal government, which Mansour calls one of the first examples of a regulated company suing its own regulator, and says it won earlier that fall. He describes the win as the first time in 100 years that one could legally trade on a US election, and says its effect is to widen the universe of things that count as financial instruments.
6. **After the win.** Volume of more than a billion dollars in a month, and expansion into financial services, sports and, in his words, "a market for every single piece of news". Brokerage integration with Schwab, Robinhood and Fidelity was planned, so that customers could trade from their existing accounts. Investors named include Sequoia, KKR, Schwab and Y Combinator, with more than \$100 million raised.

Two cautions. These are one founder's recollections in a talk, not a legal history; the case details, dates and the regulator's reasoning are not in the transcript and are not asserted here. And Mansour attributes the difficulty partly to one administration and expects another to be friendlier; those are political judgments that the text records but does not endorse.

### Why the structure of US regulation matters

He makes one more structural observation. Stock exchanges compete with each other under rules the SEC has set up, but in the CFTC world "there's not a lot of competition. It's actually very monopolistic in nature": each exchange owns its product families, such as CME's interest-rate swaps and S&P futures, or ICE's energy products. He expects Kalshi to dominate whatever is event-related. The practical meaning is that a new contract category is a franchise: whoever obtains regulatory approval to list it may keep it. That helps to explain why the regulatory fight, rather than the mathematics, was the long pole in the tent.

### The pieces, as the lecture describes them

<!-- visual:f16-2 -->

The diagram collects the actors that the lecture names and shows who sends money and orders to whom. *Participants* (retail and institutions) reach the exchange either through the exchange's own site or through brokerages. The *exchange* matches orders in an order book. The *clearinghouse* holds the cash collateral of Section 16.6 and settles the contracts. *Market makers* sit on the same book and supply the two-sided quotes of Section 16.7. The *regulator* supervises the exchange and decides which contracts may be listed. Read the arrows as flows of orders and cash; nothing in the diagram is Kalshi's internal design, only what the lecture says about its parts.

## 16.10 Arbitrage, fees and how prices stay consistent

Section 16.2 listed three price identities. On a real exchange they hold only *approximately*, and the fees of Section 16.8 set how large a violation has to be before it can be exploited.

### Buying both sides

If you buy one Yes at ask $a_Y$ and one No at ask $a_N$ you hold a position that pays exactly \$1. With a fee rate $\varphi$ on cash committed, the total outlay is $(a_Y + a_N)(1 + \varphi)$. The trade is profitable only if

$$
(a_Y + a_N)(1 + \varphi) < 1 \quad\Longleftrightarrow\quad a_Y + a_N < \frac{1}{1+\varphi}.
$$

For $\varphi = 0.015$ the threshold is $1/1.015 \approx 0.9852$. The price violation has to exceed about one and a half cents before the trade pays; arbitrage keeps $a_Y + a_N$ from falling more than that below 1, rather than holding it exactly at 1. This is the same effect as the no-trade band of Section 16.8: fees of rate $\varphi$ let prices drift by about $\varphi$ before anyone profits from correcting them.

### Selling a partition

For $n$ mutually exclusive and exhaustive outcomes (Theorem 16.1, part 3), if the Yes prices add to more than 1, sell all of them. Under full collateral the seller of each contract posts $1 - p_i$, so the capital tied up is $n - \sum_i p_i$, and the profit is $\sum_i p_i - 1$ in every outcome. Exercise 9 asks you to compute this with fees.

### What about the election and the S&P?

Cross-market arbitrage, such as an election contract against the S&P or crypto, is harder to state as a formula: it depends on a model of how the event moves the other asset. The lecture reports that hedge funds did it. In Chapter 3 terms, it is a trade in a market with more states than traded assets, and only a model, not a no-arbitrage identity, links the prices.

## 16.11 What a price does not tell you

**A price is not a probability, in general.** Section 16.2 showed $p_E = Q(E)/\rho$. Three things separate this from the real-world probability. First, $\rho$; over a few weeks it is negligible. Second, $Q$ differs from $P$ when the event is correlated with the wealth of investors. Third, hedgers: if many companies buy Yes to hedge an exposure, their demand raises the price above the "true" probability, the same way insurance demand does. Mansour's own description of hedging demand is a reason to expect this effect.

**Thin markets.** The theory assumes prices reflect many independent views. A contract with a one-sided book or a single large participant says little. The slippage formulas of Section 16.5 tell you how far an order of a given size moves the price: in a thin book a modest order can move the quoted "probability" a long way, so the quote says little about what many independent traders believe.

**Manipulation.** The first objection that Mansour reports was that such a market could be manipulated. His answer was that it is solvable in the same way as for stocks, which is a statement about regulation and surveillance, not a proof. The mathematics of this chapter says nothing about it.

**Gambling.** The natural-versus-artificial risk distinction of Section 16.4 is a legal and economic argument, not a mathematical one. It has an obvious grey area: a person with no exposure to the event who buys a Yes contract is speculating, and the same is true of a person who buys a stock without needing it. The lecture itself says that the two kinds of market are converging. Exercise 15 asks you to test the distinction on examples.

**Selection of events.** Not every question has a clean settlement rule. A contract is only as good as its resolution criterion, and the legal question of what may be listed (the subject of the election lawsuit) is separate from the pricing question.

> **Warning: what this chapter does not claim**
>
> The lecture is a talk by a founder to a class. It contains no data on prediction accuracy, no calibration study and no legal analysis. This chapter therefore teaches the structure of an event exchange and the mathematics of its contracts; it does not assert that such prices are well calibrated, that any specific regulatory outcome was correct, or that the business numbers quoted would persist.

## 16.12 Exercises

1. **(Concept)** Mansour sums up the difference between an event exchange and a betting market as "two main differences". State them, and say who sets the prices in each kind of market. Why, according to him, would an institution hedging Brexit not use a betting market?
2. **(Computation)** The gross risk-free return over the life of a contract is $\rho = 1.04$ and the Yes contract on $E$ trades at 0.60. Find $Q(E)$, the arbitrage-free price of the No contract, and verify that the two prices sum to $1/\rho$.
3. **(Computation)** A resting bid wants 800 Yes contracts at 0.62. A new order wants to buy 500 No contracts at up to 0.41. Do they cross? If they trade at the resting Yes price, what does each side pay per contract and in total, how much does the exchange hold, and how many Yes contracts remain in the book?
4. **(Computation)** The Yes asks are 0.60 for 200,000 contracts, 0.61 for 300,000 and 0.63 for 500,000. A market order buys 700,000 contracts. Find the cost, the average price, the slippage versus the best ask, and the profit or loss in each of the two outcomes.
5. **(Computation)** A firm loses \$3 million if $E$ occurs and nothing otherwise; the Yes contract costs 0.35. Find the number of contracts for a perfect hedge, its cost and the result in each outcome. Then find the results with a partial hedge of 1,200,000 contracts.
6. **(Computation)** The fee is 2 percent of cash committed. For a contract at $p = 0.70$ find the range of beliefs $q$ for which a trader neither buys Yes nor buys No, and its width.
7. **(Computation)** In the model of Section 16.7 with $v = 0.5$ and $\alpha = 0.04$, find the zero-profit bid and ask. If a market maker quotes 0.495 and 0.505 instead, what is the expected profit per contract sold at 0.505?
8. **(Computation)** A fund buys \$2 million of index futures with 5 percent margin, and the index falls 8 percent. Find the loss and the shortfall relative to the deposit. A trader buys 250,000 event contracts at 0.40 with full collateral: find the deposit, the maximum loss and the counterparty's deposit.
9. **(Computation)** Three mutually exclusive, exhaustive outcomes have Yes prices 0.45, 0.35 and 0.25 (take $\rho = 1$). Sell one contract of each. Find the guaranteed gross profit, the capital posted under full collateralisation, the fee at 1.5 percent of cash committed, and the net profit and return on capital.
10. **(Computation)** $A \subseteq B$, with $p_A = 0.20$ and $p_B = 0.35$. A trader buys 500 Yes contracts on $B$ and sells 500 on $A$. Find the leg-by-leg collateral, the worst loss and the amount that could be released. What would be the arbitrage if instead $p_B = 0.18$?
11. **(Proof)** Prove that, for $\rho = 1$ and events $A$ and $B$, $p_{A \cup B} = p_A + p_B - p_{A \cap B}$. If $p_A = 0.30$, $p_B = 0.25$ and $p_{A\cap B} = 0.10$, what must $p_{A \cup B}$ be? If it trades at 0.50, describe the arbitrage and its profit.
12. **(Proof)** Derive the zero-profit ask $a$ and bid $b$ of Section 16.7 for a general prior $v$. For $v = 0.3$ and $\alpha = 0.2$ compute both and the spread, and show that the spread differs from $\alpha$.
13. **(Application)** Fee rates are 0.2 percent for institutions and 1.5 percent for retail. Find the fee revenue per \$100 of volume when the institutional share is 40 percent and when it is 50 percent, and the volume growth needed to keep revenue constant.
14. **(Application)** A market maker must quote a bid of 0.49 and an ask of 0.50 with 1,000,000 contracts on each side. Under leg-by-leg full collateral (Section 16.6), how much capital does it need if both quotes are hit, what is the profit on a completed round trip, and what is the return on that capital?
15. **(Concept)** Classify each as a natural or an artificial risk in Mansour's sense, and say whether a Yes contract could be a real hedge: (a) a farm's harvest depends on rainfall in July; (b) a roll of a die in a casino; (c) whether a particular central bank raises its rate at a coming meeting, for a bank with floating-rate loans; (d) the outcome of a match between two teams, for a person with no connection to either. What does your answer to (d) say about the difference between *the risk* and *the trader*?
16. **(Application)** The best Yes ask is 0.53 and the best No ask is 0.46. Is buying both profitable with a 1.5 percent fee on cash committed? What if the asks are 0.50 and 0.46? What is the largest total ask $a_Y + a_N$ at which the trade breaks even?
17. **(Computation)** Three outcomes: low, mid, high. A trader buys 1,000 Yes contracts on {low} at 0.25 and 2,000 on {high} at 0.30. Find the profit and loss in each outcome, the worst loss, and the full-collateral cost. Why is nothing released here, unlike in Worked example 16.6?

### Solutions

> **Solution 16.1**
>
> The two main differences are, first, that it is an exchange with an order book in which people trade against each other, and second, that the underlying risk exists independently of the trading (natural risk) rather than being created for entertainment. On a betting site the bookie sets the prices; on the exchange there is no bookie and the prices come from independent participants. An institution hedging Brexit would not use a betting market because the bookie sets the price; it would use an investment bank, where it negotiates bilaterally and gets poor prices. On an exchange, other people independently pricing the event let it see the right price.

> **Solution 16.2**
>
> $Q(E) = \rho p_E = 1.04 \times 0.60 = 0.624$. So $Q(E^c) = 0.376$ and $p_{E^c} = 0.376/1.04 = 0.361538\ldots$. The sum is $0.60 + 0.361538 = 0.961538$, and $1/1.04 = 0.961538$. ✓.

> **Solution 16.3**
>
> $0.62 + 0.41 = 1.03 \ge 1$, so the orders cross. The No buyer pays $1 - 0.62 = 0.38$ per contract, better than the 0.41 limit. For 500 contracts the Yes buyer pays $500 \times 0.62 = \$310$ and the No buyer pays $500 \times 0.38 = \$190$; the exchange holds \$500 and 300 Yes contracts remain.

> **Solution 16.4**
>
> Cost: $200{,}000 \times 0.60 = 120{,}000$; $300{,}000 \times 0.61 = 183{,}000$; the remaining 200,000 at 0.63 cost 126,000. Total \$429,000. Average price $429,000/700,000 = 0.612857$; slippage $0.612857 - 0.60 = 0.012857$. If $E$ occurs the payoff is \$700,000 and the profit is \$271,000; if not, the loss is \$429,000.

> **Solution 16.5**
>
> A perfect hedge needs $N = L = 3{,}000{,}000$ contracts, costing $3{,}000{,}000 \times 0.35 = \$1,050,000$. In each outcome the result is $-\$1{,}050{,}000$ (event: $-3{,}000{,}000 + 3{,}000{,}000 \times 0.65 = -1{,}050{,}000$; no event: $-1{,}050{,}000$). With $N = 1{,}200{,}000$: event $-3{,}000{,}000 + 1{,}200{,}000 \times 0.65 = -2{,}220{,}000$; no event $-1{,}200{,}000 \times 0.35 = -420{,}000$. The range is $1{,}800{,}000 = L - N$.

> **Solution 16.6**
>
> Yes needs $q > 0.70 \times 1.02 = 0.714$. No (price 0.30) needs $q < 1 - 0.30 \times 1.02 = 0.694$. The no-trade band is $[0.694, 0.714]$, of width $0.020 = \varphi$.

> **Solution 16.7**
>
> By Theorem 16.3, $a = (1 + 0.04)/2 = 0.52$ and $b = 0.48$. A market maker selling at 0.505 owes $\Pr(E \mid \text{buy}) = 0.52$ on average, so the expected profit is $0.505 - 0.52 = -0.015$, a loss of 1.5 cents per contract.

> **Solution 16.8**
>
> Loss on the futures: $0.08 \times 2{,}000{,}000 = \$160,000$. Margin is $0.05 \times 2,000,000 = \$100{,}000$. Shortfall \$60,000. Event contracts: deposit $250,000 \times 0.40 = \$100{,}000$, which is also the maximum loss. The counterparty sold at 0.40 and deposits $250{,}000 \times 0.60 = \$150,000$. The total pot is \$250,000, the maximum payout.

> **Solution 16.9**
>
> Selling one of each yields $0.45 + 0.35 + 0.25 = 1.05$ and owes exactly \$1, so the gross profit is \$0.05 in every outcome. Capital posted under full collateralisation: $(1 - 0.45) + (1 - 0.35) + (1 - 0.25) = 0.55 + 0.65 + 0.75 = 1.95$. Fee: $0.015 \times 1.95 = 0.02925$. Net profit $0.05 - 0.02925 = 0.02075$, a return on capital of $0.02075/1.95 = 1.064$ percent (the gross return is $0.05/1.95 = 2.564$ percent).

> **Solution 16.10**
>
> Leg-by-leg: the buyer posts $500 \times 0.35 = 175$ and the seller posts $500 \times 0.80 = 400$, total \$575. The package pays $500(\mathbf 1_B - \mathbf 1_A) \ge 0$ against a cost of $500 \times 0.15 = 75$, so the worst loss is \$75 and \$500 could be released. If $p_B = 0.18 < p_A = 0.20$, the same trade earns $500 \times 0.02 = \$10$ up front and can never pay a negative amount: an arbitrage.

> **Solution 16.11**
>
> For every outcome $\mathbf 1_{A \cup B} = \mathbf 1_A + \mathbf 1_B - \mathbf 1_{A \cap B}$ (check the four cases: neither, only $A$, only $B$, both gives 0, 1, 1, 1). Taking prices (with $\rho = 1$, prices are linear in payoffs) gives $p_{A \cup B} = p_A + p_B - p_{A\cap B}$. Numerically $0.30 + 0.25 - 0.10 = 0.45$. If $A \cup B$ trades at 0.50: sell it at 0.50, buy $A$ at 0.30 and $B$ at 0.25, sell $A \cap B$ at 0.10. Cash: $0.50 - 0.30 - 0.25 + 0.10 = +0.05$. Payoff in every outcome: $-\mathbf 1_{A\cup B} + \mathbf 1_A + \mathbf 1_B - \mathbf 1_{A\cap B} = 0$. Guaranteed profit \$0.05 per set.

> **Solution 16.12**
>
> The probability that a trader buys given $E$ is $\alpha + (1 - \alpha)/2 = (1 + \alpha)/2$; given $E^c$ it is $(1 - \alpha)/2$. By Bayes, $a = \Pr(E \mid \text{buy}) = v(1+\alpha)/\big(v(1+\alpha) + (1-v)(1-\alpha)\big)$. Similarly given a sell the probabilities are $(1-\alpha)/2$ and $(1+\alpha)/2$, so $b = v(1-\alpha)/\big(v(1-\alpha) + (1-v)(1+\alpha)\big)$.
>
> For $v = 0.3$, $\alpha = 0.2$: $a = 0.3 \times 1.2/(0.3 \times 1.2 + 0.7 \times 0.8) = 0.36/0.92 = 9/23 \approx 0.3913$; $b = 0.3 \times 0.8/(0.3 \times 0.8 + 0.7 \times 1.2) = 0.24/1.08 = 2/9 \approx 0.2222$. The spread is $9/23 - 2/9 = 35/207 \approx 0.1691$, not $\alpha = 0.2$: the equality holds only at $v = 1/2$.

> **Solution 16.13**
>
> $R(s) = 100\,(0.002 s + 0.015(1 - s))$. At $s = 0.4$: $100(0.0008 + 0.009) = \$0.98$. At $s = 0.5$: $100(0.001 + 0.0075) = \$0.85$. Volume must grow by $0.98/0.85 \approx 1.153$, about 15 percent.

> **Solution 16.14**
>
> The bid buys Yes at 0.49: $1{,}000{,}000 \times 0.49 = \$490,000$. The ask sells Yes at 0.50: the seller posts $1,000,000 \times 0.50 = \$500{,}000$. Total \$990,000. A completed round trip earns $1,000,000 \times (0.50 - 0.49) = \$10{,}000$, a return of $10{,}000/990{,}000 = 1.0101$ percent.

> **Solution 16.15**
>
> (a) Natural; a Yes contract on "July rainfall below a threshold", if one were listed with a matching definition, could be a hedge. (b) Artificial: the risk is created for entertainment. (c) Natural for the bank; a contract on the rate decision is a hedge, though imperfect because its loans respond to the rate path rather than to a single decision. (d) The match is a natural risk to its participants and fans but there is no exposure for this person; buying Yes would be speculation. The exercise shows that "natural versus artificial" is a property of the underlying risk, whereas hedging versus speculating is a property of the trader's position; the same contract can be either, depending on who holds it.

> **Solution 16.16**
>
> Cost $0.53 + 0.46 = 0.99$; gross profit 0.01; fee $0.015 \times 0.99 = 0.01485$; net $-0.00485$, a loss. With asks 0.50 and 0.46: cost 0.96, gross 0.04, fee 0.0144, net 0.0256. The break-even total $c$ solves $1 - c = 0.015c$, giving $c = 1/1.015 \approx 0.9852$.

> **Solution 16.17**
>
> Payoff per outcome. Low: $1000(1 - 0.25) + 2000(0 - 0.30) = 750 - 600 = 150$. Mid: $1000(-0.25) + 2000(-0.30) = -250 - 600 = -850$. High: $-250 + 2000(1 - 0.30) = -250 + 1400 = 1150$. Worst loss \$850, in the mid outcome. Full collateral cost: $1000 \times 0.25 + 2000 \times 0.30 = 250 + 600 = 850$. They are equal because there is an outcome, mid, in which *every* leg suffers its maximum loss: both legs are long Yes contracts and neither pays in the mid outcome. When one outcome makes every leg lose its whole collateral at once, the worst loss equals the leg-by-leg collateral, so netting cannot release anything. In Worked example 16.6 the long and short legs were nested, so the short leg's loss could only occur together with the long leg's gain; the payoff of the pair was never negative and the worst loss was only the net price paid.

## 16.13 Summary

An event contract pays \$1 if a yes-or-no event occurs. In the one-period model of Chapter 3 its price is $p_E = Q(E)/\rho$, so a price quoted in cents is a pricing-measure probability up to discounting. Three identities need no model: Yes plus No costs $1/\rho$, nested events have ordered prices, and a partition's prices sum to $1/\rho$.

Mansour's lecture explains why such a market was missing and how a regulated one was built: it is an exchange rather than a bookmaker, it lists *natural* risks, it matches orders in an order book, and it needed years of regulatory work and a lawsuit. The design choices that the lecture describes, namely full cash collateral, market-maker spread requirements, a fee on cash committed, a retail-first customer base, and brokerage distribution, each have a clean mathematical counterpart that this chapter derived: bounded payoff and exact collateral, slippage along the book, adverse selection and the zero-profit spread, no-trade bands from fees, and revenue as a mix of two fee rates.

- Price is a market-implied probability, discounted and risk-adjusted, not a certified forecast.
- A perfect hedge buys one Yes contract per dollar of exposure and replaces risk with the certain cost $Lp$.
- Slippage measures how far a real book is from the ideal single-price market; the average fill price is the relevant price.
- Full collateral makes counterparty risk zero for bounded payoffs; netting related contracts could release capital, but the lecture gives no rule.
- A spread of $\alpha$ is the cost of the fraction $\alpha$ of informed traders (at prior one half in the toy model).
- Fees of rate $\varphi$ open a no-trade band of width exactly $\varphi$ around every price (when the Yes and No prices sum to 1).

## Sources

- MIT OpenCourseWare, 18.642 Topics in Mathematics with Applications in Finance, Fall 2024: [course page](https://ocw.mit.edu/courses/18-642-topics-in-mathematics-with-applications-in-finance-fall-2024/). Lecture 20, application lecture by Tarek Mansour (Kalshi), video transcript: the primary source for every statement attributed to the lecturer.
- The mathematics of event prices, collateral, slippage, adverse selection and fee bands is original to this chapter (the lecture has no formulas); the parts that need ideas not taught in the course (collateral netting, the adverse-selection model) are marked "Beyond the course". It rests on the pricing measure and no-arbitrage results of Chapter 3 of this textbook (18.642 notes on one-period models).
- The zero-profit spread model of Section 16.7 is in the spirit of standard market-microstructure models (supplementary, not part of the course); the course does not teach it.
- All numerical examples and exercises are original and illustrative; none reports a Kalshi price, fee or volume except where a number is attributed to the lecture by line reference.
