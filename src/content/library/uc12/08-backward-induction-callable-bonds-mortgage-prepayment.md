## 8.1 The option to stop

A company borrows \$100 by selling a 30-year bond that pays a 9 percent coupon. The fine print adds one sentence: just after paying any coupon, the company may hand back \$100 and walk away. A homeowner borrows \$100 on a 30-year mortgage at 7 percent. Her contract adds the same kind of sentence: after any monthly payment she may pay off the remaining balance and be free. Both sentences sound harmless, even fair. Paying back what you owe and ending the deal is the most natural thing in the world.

Lectures 16, 17 and 18 of ECON 251 show that these sentences are worth a fortune. In the lecture's own example, the 9 percent bond in an 8 percent world is worth \$113.24 without the sentence and only \$95.53 with it: the right to stop is worth almost 18 dollars on every hundred. The 7 percent mortgage in a 6 percent world is worth \$109.40 to the bank if the homeowner never uses her right, and \$95.55 if she uses it well. A bank that ignored the sentence would lose money on every loan it made.

Both contracts are examples of an **option to stop**. Someone holds a position that unfolds over time, and at each date she may end it on prearranged terms. The question is always the same: *when* should she stop, and what is the right to stop worth? Professor Geanakoplos stresses, again and again in these lectures, that most people badly underestimate such options. The cure is a method, **backward induction**: start at the end of time, where the answer is obvious, and work back to today one step at a time.

The chapter climbs in four stages. First, backward induction on a tree where nobody chooses anything (Section 8.2, a bond that may default), then on trees where players choose (Section 8.3, Zermelo's theorem about chess). Next comes the general principle of optimal stopping (Section 8.4) and two games that show how surprisingly valuable the option to continue can be: a card game (Section 8.5) and the optimal marriage problem (Section 8.6). Third, we build trees for uncertain interest rates (Section 8.7) and use them to value callable bonds (Section 8.8) and mortgages (Section 8.9). Finally, we face the fact that real homeowners do not prepay optimally, and learn how Wall Street modeled their behavior to value mortgages (Section 8.10).

Throughout, the tools of Chapter 5 carry over: present values computed backwards along a path (dynamic present value, Theorem 5.6), and the remaining balance $B_t$ of an amortizing loan (Section 5.7). The tools of Chapter 7 carry over too: expectations $E[X] = \sum_s \pi_s X(s)$ over states of the world. What is new is that at some nodes of the tree someone *chooses*, and the choice depends on what will be chosen later.

## 8.2 Backward induction without choices: default as extra discounting

### The real problem: what is a risky promise worth?

Lecture 16 opens by finishing a question from the previous lecture. A borrower promises coupons $C$ and a final $100 + C$, but he might default. How much less is the promise worth, and can we read the market's default probabilities off bond prices? Chapter 7 (Section 7.8) answered the second question with zero-coupon prices: the ratio of a risky to a safe zero price is a survival probability. Lecture 16 adds a shortcut for coupon bonds that works through forward rates, and it is a first, decision-free use of backward induction.

### The model

Suppose the one-period interest rates are known in advance: $f_0$ from date 0 to date 1, $f_1$ from date 1 to date 2, and so on (the forward rates of Chapter 5, under perfect foresight). The borrower promises cash flows $C_1, C_2, \ldots, C_T$. The lecture makes a deliberately simple assumption about default: people default exactly when a payment is due (never in between), and once they default they pay nothing ever again. Let $d_t$ be the probability that, having paid everything so far, the borrower defaults at date $t$ instead of paying $C_t$.

Let $P_t$ be the value of the remaining promise just after the payment at date $t$ has been made, given that the borrower has not defaulted. At the end, $P_T = 0$: nothing is left. One period earlier, at date $t - 1$, two things can happen at date $t$. With probability $1 - d_t$ the borrower pays $C_t$, and the remaining promise is then worth $P_t$. With probability $d_t$ he defaults and everything from then on is worth 0. Discounting the expected value by one period:

$$
P_{t-1} = \frac{(1 - d_t)\,(C_t + P_t) + d_t \cdot 0}{1 + f_{t-1}} = \frac{1 - d_t}{1 + f_{t-1}}\,\big(C_t + P_t\big).
$$

Without default ($d_t = 0$) this is exactly the backward recursion of Theorem 5.6. With default, each backward step multiplies by one extra factor $1 - d_t$. A student in the lecture asked whether the factors pile up; they do, but automatically. $P_t$ already contains $1 - d_{t+1}$, $1 - d_{t+2}$ and so on, so when we multiply $C_t + P_t$ by $1 - d_t$ every later default probability is carried along inside $P_t$.

### Default is like a higher interest rate

The lecturer's key observation is that the factor $(1 - d_t)/(1 + f_{t-1})$ looks exactly like an ordinary discount factor $1/(1 + \hat f_{t-1})$ with a higher interest rate $\hat f_{t-1}$. Define $\hat f_{t-1}$ by

$$
\frac{1}{1 + \hat f_{t-1}} = \frac{1 - d_t}{1 + f_{t-1}}, \qquad\text{that is,}\qquad 1 - d_t = \frac{1 + f_{t-1}}{1 + \hat f_{t-1}} .
$$

Someone who believed the borrower could never default would explain the low price of his bonds by imagining that the forward rates are $\hat f$ instead of $f$. Since $1 - d_t < 1$, $\hat f_{t-1} > f_{t-1}$. The gap $\hat f_{t-1} - f_{t-1}$ is called a **default spread**.

How big is the spread? Write $1 - d = 1/(1 + s)$, so $s = d/(1 - d)$. Then $(1 - d)/(1 + f) = 1/\big((1 + f)(1 + s)\big) = 1/(1 + f + s + fs)$, so

$$
\hat f = f + s + fs, \qquad s = \frac{d}{1 - d} .
$$

When $f$ and $d$ are small, $s \approx d$ and $fs$ is tiny, so $\hat f \approx f + d$: **the spread is approximately the default probability.** The lecture's illustration: if dollar bonds of a risky country yield 8 percent while equally long U.S. bonds yield 3 percent, "somebody must think the probability of default is 5 percent". The exact formula gives $d = 1 - 1.03/1.08 = 4.63$ percent, close to 5.

> **Theorem 8.1 (default probabilities from forward rates)**
>
> Suppose a risky borrower and a safe borrower issue bonds in the same currency, and investors can move freely between them, so the safe one-period rates $f_0, f_1, \ldots$ apply to both, and bonds are priced at their expected discounted payoff (no extra risk premium for default). Suppose the risky borrower, if he defaults at date $t$, pays nothing at $t$ or after, and let $d_t$ be the probability of default at $t$ given no earlier default. If $\hat f_0, \hat f_1, \ldots$ are the forward rates that price the risky bonds *as if* they could not default, then for every $t \ge 1$
>
> $1 - d_t = \dfrac{1 + f_{t-1}}{1 + \hat f_{t-1}}$.

**Proof.** By the recursion above, every risky bond's value satisfies $P_{t-1} = \frac{1 - d_t}{1 + f_{t-1}}(C_t + P_t)$, with the same factor for every bond because default hits all of the borrower's bonds at once. Pricing as if there were no default means using $P_{t-1} = \frac{1}{1 + \hat f_{t-1}}(C_t + P_t)$. The forward rates $\hat f$ are pinned down by the bond prices (Chapter 5: from coupon bonds of every maturity we can solve for the one-period discount factors one at a time). Both sets of factors reproduce all the same prices, so the factors are equal: $\frac{1}{1 + \hat f_{t-1}} = \frac{1 - d_t}{1 + f_{t-1}}$. Rearranging gives the formula. ∎

The lecturer adds two cautions. The zero-recovery assumption is unrealistic: after a sovereign default there is usually a negotiation in which creditors accept a write-down of principal, so they recover part of what they were owed. With partial recovery the calculation changes, though, he says, not by much if recovery is small. And the method uses forwards; one could equally use zero prices, but forwards make the computation shortest.

> **Worked example 8.1: a defaultable three-year bond**
>
> A bond pays coupons of 6 at dates 1 and 2 and $106$ at date 3. Safe forward rates are $f_0 = 3\%$, $f_1 = 4\%$, $f_2 = 5\%$. The issuer defaults (with zero recovery) at date 1, 2, 3 with conditional probabilities $d_1 = 2\%$, $d_2 = 3\%$, $d_3 = 4\%$.
>
> Without default, backward induction from $P_3 = 0$: $P_2 = 106/1.05 = 100.952$; $P_1 = (6 + 100.952)/1.04 = 102.839$; $P_0 = (6 + 102.839)/1.03 = 105.669$.
>
> With default: $P_2 = 0.96 \times 106/1.05 = 96.914$; $P_1 = 0.97 \times (6 + 96.914)/1.04 = 95.987$; $P_0 = 0.98 \times (6 + 95.987)/1.03 = 97.037$.
>
> The risk of default costs $105.669 - 97.037 = 8.632$. The forward rates that would explain the price \$97.037 with no default are $\hat f_0 = 1.03/0.98 - 1 = 5.102\%$, $\hat f_1 = 1.04/0.97 - 1 = 7.216\%$, $\hat f_2 = 1.05/0.96 - 1 = 9.375\%$. The spreads are 2.102, 3.216 and 4.375 percentage points, each a little above the default probability 2, 3, 4 percent, exactly as $\hat f = f + s + fs$ with $s = d/(1-d)$ predicts. Check for the last period: $s = 0.04/0.96 = 0.041667$ and $0.05 + 0.041667 + 0.05 \times 0.041667 = 0.09375$.

Nothing in this section involved a decision. The borrower's default was a coin toss. The next step is to let someone choose.

## 8.3 Backward induction with choices: Zermelo and chess

### Trees in which players move

The lecture now extends the idea of a tree. A tree still has a root and branches, and each node has finitely many successors, but now each node is labelled by *who moves* there, and the end nodes carry outcomes. In a two-move "chess game", White moves up or down, then Black moves up or down, and the game ends in a win for White, a win for Black, or a draw.

Who first spelled out backward induction formally? The lecture credits the mathematician Ernst Zermelo (of the Zermelo–Fraenkel axioms), who around 1910, the lecturer says "within a couple of years", proved by backward induction that chess has an optimal strategy.

> **Worked example 8.2: a two-move game**
>
> Score outcomes from White's point of view: $+1$ a White win, $-1$ a Black win, $0$ a draw. White moves first. If White goes up, Black can then choose between $+1$ (up) and $-1$ (down). If White goes down, both of Black's moves lead to a draw, $0$.
>
> Work backwards. After White's "up", Black, who wants the score as low as possible, chooses down and wins: so the node after "up" is worth $-1$ already, even though the game has not ended. After White's "down", Black gets 0 whatever she does: that node is worth $0$. White now chooses between a node worth $-1$ and a node worth $0$, and goes down. With correct play the game is a draw: its value is $0$.

The lesson is in the middle step. White, standing at the root, can pretend that the tree is shorter: the node after "up" can be replaced by its value $-1$, as if the game ended there. Backward induction propagates values from the end nodes back to the root, and at each node the mover picks the successor with the best value for her.

### Zermelo's theorem

> **Theorem 8.2 (Zermelo)**
>
> In a finite two-player game of perfect information, where each end node is a win for one player or a draw, there is a value $v \in \{-1, 0, +1\}$ and a strategy for each player such that White can guarantee a score of at least $v$ and Black can guarantee a score of at most $v$. In particular, either White can force a win, or Black can force a win, or both can force at least a draw.

Here *finite* means that every path from the root ends after a bounded number of moves, and *perfect information* means that each mover knows exactly where in the tree she is.

**Proof.** By induction on the length $n$ of the longest path from a node to the end of the tree, prove: every node $x$ has a value $v(x)$ such that the White player can guarantee at least $v(x)$ from $x$, and Black can guarantee at most $v(x)$ from $x$. If $n = 0$, $x$ is an end node; let $v(x)$ be its outcome; there is nothing to play. Suppose the claim holds for all nodes of length less than $n$, and let $x$ have length $n$. Every successor $y$ of $x$ has length less than $n$, so has a value $v(y)$ with guaranteeing strategies. If White moves at $x$, put $v(x) = \max_y v(y)$. White can guarantee $v(x)$ by moving to a maximizing $y$ and then following her strategy from $y$. Black can guarantee at most $v(x)$: whichever $y$ White moves to, Black follows her own strategy from $y$, holding the score to at most $v(y) \le v(x)$. If Black moves at $x$, put $v(x) = \min_y v(y)$ and argue symmetrically. This completes the induction; apply it to the root. ∎

The proof is constructive. If a computer could hold the whole chess tree, it could compute the value of every position and play perfectly. Chess is finite, the lecture notes, because of rules such as the draw by threefold repetition, but its tree is so astronomically large that nobody can compute it.

### Positional values: how real players and computers cope

The lecture describes how practice works around this. Wilhelm Steinitz, the world champion of the late nineteenth century, wrote that while the backward-induction value of a position cannot be computed, a player with good *positional* understanding (doubled pawns are bad, control of the center is good) can assign approximate values to positions and look just one move ahead. If the positional values were exactly right, this "strategic" thinking would agree with the exhaustive "tactical" analysis. Claude Shannon, the engineer and information theorist, proposed the method computer chess still uses: look as many moves ahead as the computer can, assign positional values to the positions at that pseudo-end of the tree, and then do backward induction from there. After the opponent replies, look ahead again from the new position.

The analogy with finance is direct. A bond trader cannot enumerate every future, but she can truncate the tree at a horizon where values are known (at maturity the bond pays its face) and induct backwards from there. Unlike chess, the trees we need in finance are small enough to compute in full.

## 8.4 Optimal stopping: the general principle

### Stopping problems

Lecture 16 then turns to a special class of decision trees, which the lecturer calls *stopping games*. At every node the decision maker has just two choices: stop, and collect something, or continue and see what happens next. There is no opponent; nature moves at random, with known probabilities. The lecturer's link to economics is explicit: "when you prepay on a mortgage or when you call a bond you're stopping the thing, the contract's ending."

**Definition (finite stopping problem).** A finite stopping problem consists of

- a finite tree of nodes $s$, with a root, in which each non-end node $s$ has successors $s'$ reached with known probabilities $p(s' \mid s) > 0$ that add up to 1;
- a **stopping payoff** $g(s)$ received if you stop at node $s$;
- a **running payoff** $h(s')$ received on moving into node $s'$ (often zero), and a one-period **discount factor** $\beta(s) > 0$ applied at $s$ (equal to 1 for games, $1/(1 + r_s)$ for money);
- at an end node, you must stop.

A **stopping rule** says, at every node, whether to stop or continue. Its expected discounted payoff from node $s$ is its value from $s$.

The **continuation value** at $s$ is what you expect if you take one step and then behave optimally:

$$
\mathrm{Cont}(s) = \beta(s) \sum_{s'} p(s' \mid s)\,\big[h(s') + V(s')\big],
$$

and the **value** of the problem at $s$ is

$$
V(s) = \max\big\{\, g(s),\; \mathrm{Cont}(s) \,\big\}, \qquad V(s) = g(s) \text{ at an end node.}
$$

This is a **Bellman equation**: the value today is defined through the values tomorrow. Because the tree is finite, the equation can be solved backwards from the end nodes, one layer at a time. When the decision maker wants to *minimize* (a borrower minimizing what she pays), the max becomes a min.

> **Theorem 8.3 (backward induction solves optimal stopping)**
>
> In a finite stopping problem, let $V$ be computed by the Bellman equation from the end nodes backwards. Then (a) no stopping rule has a value from $s$ larger than $V(s)$; (b) the rule "stop at $s$ exactly when $g(s) \ge \mathrm{Cont}(s)$" has value exactly $V(s)$ from every node $s$.

**Proof.** Induction on the height $n$ of $s$ (the length of the longest path from $s$ to an end node). For $n = 0$, $s$ is an end node, every rule stops there and gets $g(s) = V(s)$. Suppose (a) and (b) hold at all nodes of height less than $n$, and let $s$ have height $n$. Every successor $s'$ has smaller height.

(a) Take any rule $\tau$. If $\tau$ stops at $s$ it gets $g(s) \le V(s)$. If it continues, it gets $h(s')$ and then whatever $\tau$ does from $s'$, which by the induction hypothesis is worth at most $V(s')$. Its value from $s$ is therefore at most $\beta(s)\sum_{s'} p(s' \mid s)[h(s') + V(s')] = \mathrm{Cont}(s) \le V(s)$. (We used $\beta(s) > 0$ and $p \ge 0$, so replacing each term by a larger one cannot lower the sum.)

(b) If $g(s) \ge \mathrm{Cont}(s)$ the rule stops and gets $g(s) = V(s)$. Otherwise it continues, and by the induction hypothesis follows a rule worth exactly $V(s')$ from each successor, so its value is $\mathrm{Cont}(s) = V(s)$. ∎

Two consequences recur in every example of this chapter.

First, **the option never hurts.** Compare the stopping problem with a *committed* plan, say "never stop until the end", whose value is $V^{\text{commit}}(s)$. That plan is one particular stopping rule, so by part (a) $V(s) \ge V^{\text{commit}}(s)$. The difference $V(s) - V^{\text{commit}}(s) \ge 0$ is the **option value** of being able to stop.

Second, **the optimal rule looks forward but is computed backward.** Whether to stop today depends on $V$ at tomorrow's nodes, which depends on the day after, and so on. Intuition that looks only one step ahead ("the next draw is unfavorable, so stop") ignores the fact that tomorrow you will again have the option. That is exactly the mistake the lecture's examples expose.

> **Warning: what the theorem does not say**
>
> Theorem 8.3 maximizes *expected* payoff with known probabilities. It says nothing about risk aversion: a risk-averse person maximizing expected utility of her final wealth faces a different problem (the wealth gathered so far becomes part of the state, because it changes how much a further gamble matters), and her best rule can differ, for instance by stopping earlier. A student in Lecture 16 asks exactly this, how to tell a risk-averse person from one who "just can't make the calculation"; the lecturer postpones the question and says that in his view it is usually the second. Also, the theorem needs a finite tree. Infinite-horizon stopping problems require extra conditions, which this course avoids by always having a final date.

## 8.5 The red and the black

### The game

The first stopping game of Lecture 16 is one the lecturer says he invented, only to discover later that it was not as original as he thought. A shuffled deck of 52 cards, 26 red and 26 black, lies face down. You may turn over the top card. If it is black, you win \$1; if it is red, you lose \$1. The card is thrown away. You may quit whenever you like, and you know at every moment how many cards of each color remain, because you have seen what came up. Would you play, and how?

The class's first reactions are instructive. One student says a risk-averse person should not play a fair coin toss. Another points out that you cannot lose: if you never quit, you play to the end of the deck and break even, winning 26 and losing 26. A third suggests a simple strategy: draw once; if black, quit with \$1; if red, play to the end and get 0. That earns $\tfrac12 \times 1 + \tfrac12 \times 0 = \$0.50$ on average. A fourth says you should quit as soon as you are \$1 ahead, because the deck is then against you: after one black card, 25 black and 26 red remain, so the next draw is more likely red. The lecturer says this last piece of common sense is wrong, and that the reason is the one everybody makes: "You underestimate the option."

### The Bellman equation of the game

Following the lecture, let $V(B, R)$ be the expected winnings from playing optimally from now on when $B$ black and $R$ red cards are left. (Chapter 1 previewed this game with lower-case letters.) At such a position you can quit, which is worth 0, or draw. The draw is black with probability $B/(B + R)$: you win \$1 and face the deck $(B - 1, R)$. It is red with probability $R/(B + R)$: you lose \$1 and face $(B, R - 1)$. So, for $B \ge 1$ and $R \ge 1$,

$$
V(B, R) = \max\Big\{\, 0,\;\; \frac{B}{B + R}\big(1 + V(B - 1, R)\big) + \frac{R}{B + R}\big(-1 + V(B, R - 1)\big) \Big\}.
$$

This is the Bellman equation of Section 8.4 with stopping payoff $g = 0$ and discount factor $\beta = 1$; the running payoff is $+1$ or $-1$. The boundary values are obvious. With only black cards left you draw them all: $V(B, 0) = B$. With only red cards left you quit at once: $V(0, R) = 0$. The lecturer emphasizes that $V(0, 1)$ is 0, not $-1$: "that difference between 0 and minus 1, that's the whole heart of the thing."

Every position $(B, R)$ refers only to positions with one card fewer. So we can fill a table, as the lecture's spreadsheet does: first the edges $B = 0$ and $R = 0$, then the positions with 2 cards, then 3, and so on, each cell computed from the cell above it and the cell to its left.

> **Worked example 8.3: small decks**
>
> $V(1, 1)$: drawing gives $\tfrac12(1 + V(0, 1)) + \tfrac12(-1 + V(1, 0)) = \tfrac12(1 + 0) + \tfrac12(-1 + 1) = \tfrac12$. Since $\tfrac12 > 0$, draw. If the first card is black, stop with \$1; if it is red, take the last card, which is black, and end at 0.
>
> $V(1, 2)$: drawing gives $\tfrac13(1 + V(0, 2)) + \tfrac23(-1 + V(1, 1)) = \tfrac13(1) + \tfrac23(-\tfrac12) = \tfrac13 - \tfrac13 = 0$. Two thirds of the time the first card is red, yet the position is worth exactly as much as quitting: the lecture's point is that after a red card you reach the favorable even deck $(1, 1)$.
>
> $V(2, 1)$: $\tfrac23(1 + V(1, 1)) + \tfrac13(-1 + V(2, 0)) = \tfrac23 \cdot \tfrac32 + \tfrac13 \cdot 1 = \tfrac43$.
>
> $V(2, 2)$: $\tfrac12(1 + V(1, 2)) + \tfrac12(-1 + V(2, 1)) = \tfrac12(1 + 0) + \tfrac12(\tfrac13) = \tfrac23$.
>
> The same steps fill the whole table for decks of up to 4 of each color:
>
> | | $R = 0$ | $R = 1$ | $R = 2$ | $R = 3$ | $R = 4$ |
> |---|---|---|---|---|---|
> | $B = 0$ | 0 | 0 | 0 | 0 | 0 |
> | $B = 1$ | 1 | 1/2 | 0 | 0 | 0 |
> | $B = 2$ | 2 | 4/3 | 2/3 | 1/5 | 0 |
> | $B = 3$ | 3 | 9/4 | 3/2 | 17/20 | 12/35 |
> | $B = 4$ | 4 | 16/5 | 12/5 | 58/35 | 1 |
>
> Notice $V(2, 3) = \tfrac15 > 0$: with 2 black and 3 red cards, a deck against you, you should still draw.

### The full deck, and the run of blacks

For the full deck the recursion gives $V(26, 26) = \$2.6245$, which the lecture reports as "2.6 dollars", more than five times the 50 cents of the simple strategy. Now follow the lecture's run of black cards. After $k$ blacks in a row the deck is $(26 - k, 26)$, and the table gives:

| Blacks drawn so far | Deck $(B, R)$ | Single next draw, $(B - R)/(B + R)$ | $V(B, R)$ | Decision |
|---|---|---|---|---|
| 0 | (26, 26) | 0 | 2.6245 | draw |
| 1 | (25, 26) | $-0.0196$ | 1.9273 | draw |
| 2 | (24, 26) | $-0.0400$ | 1.2960 | draw |
| 3 | (23, 26) | $-0.0612$ | 0.7513 | draw |
| 4 | (22, 26) | $-0.0833$ | 0.3223 | draw |
| 5 | (21, 26) | $-0.1064$ | 0.0510 | draw |
| 6 | (20, 26) | $-0.1304$ | 0 | stop |

After five blacks in a row you are \$5 up, the next card is red with probability $26/47$, and yet drawing is still worth \$0.051 more than quitting. The lecture's claim, "Five consecutive black draws ... You should draw again", is exactly right. After a sixth black, the continuation value at $(20, 26)$ is $-0.1152$, so you stop. Chapter 1's preview reached the same conclusion.

Why does the option beat a deck that is against you? The lecturer's explanation: when you are \$5 up, you can never lose more than those \$5, because you can always play to the end of the deck and finish at 0 overall. The downside is limited. The upside, a further run of blacks, is improbable but large. Whether the limited downside or the unfavorable deck matters more is "impossible to intuit", he says; backward induction settles it.

The optimal rule is a threshold. For each number $R$ of red cards left, there is a largest number of black cards at which you stop: with $R = 26$ you stop when $B \le 20$; with $R = 10$, when $B \le 7$; with $R = 5$, when $B \le 3$; with $R = 2$ or $R = 3$, when $B \le 1$; with $R = 1$ you never stop while a black card remains. In the whole 26-by-26 table of positions with at least one card of each color, 251 of the 676 positions are stopping positions.

> **Proposition 8.4 (bounds for the red and the black)**
>
> For all $B, R \ge 0$: (a) $\max\{0, B - R\} \le V(B, R) \le B$; (b) if $B, R \ge 1$, then $V(B, R) \ge \dfrac{B + R(B - R)}{B + R}$; in particular $V(B, R) > 0$ whenever $B \ge R$ and $B \ge 1$ (for $R = 0$ use (a): $V(B, 0) = B$).

**Proof.** (a) Quitting at once is a stopping rule worth 0, and "never quit" is a stopping rule worth exactly $B - R$ (you turn every card). By Theorem 8.3(a) the optimal value is at least each of these. For the upper bound, induct on $B + R$: $V(B, 0) = B$ and $V(0, R) = 0$; if $V(B - 1, R) \le B - 1$ and $V(B, R - 1) \le B$, the drawing value is at most $\frac{B}{B+R}(1 + B - 1) + \frac{R}{B+R}(-1 + B) < B$, so $V(B, R) \le \max\{0, B\} = B$.

(b) Consider the rule "draw once; if black, stop; if red, play to the end". After a red first card the deck is $(B, R - 1)$, and playing it out gives $B - (R - 1)$, so the total after the red card is $-1 + B - R + 1 = B - R$. The rule is worth $\frac{B}{B+R} \cdot 1 + \frac{R}{B+R}(B - R) = \frac{B + R(B - R)}{B + R}$, and $V$ is at least that. If $B \ge R$ and $B \ge 1$, the numerator is at least $B > 0$. ∎

At $(26, 26)$ the bound in (b) is $26/52 = 0.5$: it is the third student's strategy, and the optimal value 2.6245 beats it by a wide margin.

### Explore the deck yourself

The interactive below shows the whole table of $V(B, R)$ as a heat map, with stopping positions shaded. Choose a deck with the two sliders and read off the value, the continuation value, the expected value of a single draw, and the decision. Start from the full deck and click "draw black" repeatedly to follow the run of blacks of the table above; notice that the single-draw value turns negative at once while $V$ stays positive for five more draws.

<!-- visual:i8-1 -->

Where the analogy with finance breaks: in this game the probabilities change because cards are not replaced, which is what makes the deck "turn against you". In the interest-rate trees below, the probabilities stay fixed and it is the payoffs that move. The logic of the option, limited downside and open upside, is the same.

## 8.6 The optimal marriage problem

### The problem

The second example of Lecture 16 is, as the lecturer admits, told in an old-fashioned way. You know you will meet 1,000 potential partners, one after another. Each one's suitability to you is unknown until you meet, and is then revealed exactly; before the meeting it is a random number uniformly distributed between 0 (worst) and 1 (best), independently for each person. After each meeting you must decide at once: marry this person, or move on. You can never go back to someone you passed over. What should you do?

A student guesses the shape of the answer immediately: "The further you get into the game the less selective you should be." You set a high standard at the start; as the remaining number of candidates shrinks, the standard falls, and with the last candidate you accept whoever it is. The real question is how high the standard should be.

The lecture gives a benchmark. If you could see all $N$ suitabilities at once and choose the best, you would get on average $N/(N + 1)$, which for $N = 1000$ is $1000/1001$. The second-best of $N$ uniform draws is on average $(N - 1)/(N + 1)$, which is $999/1001$. (These are the expected order statistics of a uniform sample; the lecture connects them to the wartime problem of estimating how many German tanks had been built from the serial numbers on captured ones.) The lecturer's claim is surprising: playing optimally, you do almost as well as if you could pick the second best with hindsight.

### Backward induction

Let $V(t)$ be your expected suitability, playing optimally, when $t$ candidates remain including the one you are about to meet. With one left you take her: $V(1) = E[x] = \tfrac12$.

With $t \ge 2$ left, you meet a candidate with suitability $x$. If you pass, you face $t - 1$ candidates and expect $V(t - 1)$. So you should accept exactly when $x \ge V(t - 1)$: the **threshold** with $t$ candidates left is $V(t - 1)$. To compute $V(t)$, write $v = V(t - 1)$ and use two facts about a uniform $x$ on $[0, 1]$ and a number $v$ in $[0, 1]$:

- the probability that $x \ge v$ is $1 - v$, the length of the interval $[v, 1]$;
- given $x \ge v$, $x$ is uniform on $[v, 1]$, so its conditional expectation is the midpoint $(1 + v)/2$.

Then

$$
V(t) = (1 - v)\cdot\frac{1 + v}{2} + v \cdot v = \frac{1 - v^2}{2} + v^2 = \frac{1 + v^2}{2},
\qquad\text{so}\qquad V(t) = \frac{1 + V(t - 1)^2}{2}.
$$

This is the lecture's formula "V(t) equals some function of V(t-1)", which it programs into a spreadsheet.

> **Worked example 8.4: three candidates**
>
> $V(1) = \tfrac12$. With two left, accept the first if $x \ge \tfrac12$. Then $V(2) = \tfrac12 \cdot \tfrac34 + \tfrac12 \cdot \tfrac12 = \tfrac38 + \tfrac14 = \tfrac58$, which agrees with $(1 + (1/2)^2)/2 = \tfrac58$. With three left, accept the first if $x \ge \tfrac58$; this happens with probability $\tfrac38$, and then $x$ averages $(1 + \tfrac58)/2 = \tfrac{13}{16}$. So $V(3) = \tfrac38 \cdot \tfrac{13}{16} + \tfrac58 \cdot \tfrac58 = \tfrac{39}{128} + \tfrac{50}{128} = \tfrac{89}{128} = 0.6953$.
>
> Compare with hindsight: the best of 3 uniforms averages $3/4 = 0.75$ and the second best $2/4 = 0.5$. Sequential choice with the option to wait gets 0.6953, much closer to the best than to the second best when $N$ is this small.

Continuing the recursion: $V(4) = 0.7417$, $V(5) = 0.7751$, $V(10) = 0.8611$, $V(100) = 0.98121$, $V(1000) = 0.998017$. The benchmark $(N - 1)/(N + 1)$ is $0.8182$ at $N = 10$, $0.98020$ at $N = 100$ and $0.998002$ at $N = 1000$. The two numbers converge, as the lecture's spreadsheet shows, and at $N = 1000$ they differ by only $0.0000152$.

> **Theorem 8.5 (the marriage recursion)**
>
> Let $V(1) = \tfrac12$ and $V(t) = \tfrac12(1 + V(t - 1)^2)$ for $t \ge 2$. Then (a) $V(t)$ is the optimal expected suitability with $t$ candidates left, and accepting exactly when $x \ge V(t - 1)$ is optimal; (b) $V(t)$ increases strictly and $1 - V(t) \le 2/(t + 3)$, so $V(t) \to 1$; (c) for every $N \ge 1$, $V(N) > (N - 1)/(N + 1)$.

**Proof.** (a) Theorem 8.3 is stated for finite trees, and here each meeting has a continuum of possible $x$, so we repeat its argument directly, by induction on $t$. For $t = 1$ you must take the one candidate, worth $E[x] = \tfrac12$ on average. Suppose that with $t - 1$ candidates left no rule can expect more than $V(t - 1)$, and that some rule achieves it. With $t$ left, meet a candidate of suitability $x$. If you accept you get $x$; if you pass, you face $t - 1$ fresh independent candidates (the past tells you nothing about them), so by the induction hypothesis you expect at most $V(t - 1)$. Hence for every $x$ the best you can do is at most $\max\{x, V(t - 1)\}$, and accepting exactly when $x \ge V(t - 1)$ attains it. Averaging over $x$ gives $V(t) = E[\max\{x, V(t - 1)\}]$, which is the formula computed above.

(b) Write $e_t = 1 - V(t)$. Then $e_1 = \tfrac12$ and

$$
e_t = 1 - \frac{1 + (1 - e_{t-1})^2}{2} = \frac{2 - 1 - 1 + 2e_{t-1} - e_{t-1}^2}{2} = e_{t-1} - \frac{e_{t-1}^2}{2} = e_{t-1}\Big(1 - \frac{e_{t-1}}{2}\Big).
$$

If $0 < e_{t-1} \le \tfrac12$, then $0 < e_t < e_{t-1}$; by induction every $e_t$ lies in $(0, \tfrac12]$ and the sequence decreases strictly, so $V(t)$ increases strictly. Take reciprocals, and use $1/(1 - x) \ge 1 + x$ for $0 \le x < 1$ (multiply out: $(1 - x)(1 + x) = 1 - x^2 \le 1$):

$$
\frac{1}{e_t} = \frac{1}{e_{t-1}}\cdot\frac{1}{1 - e_{t-1}/2} \ge \frac{1}{e_{t-1}}\Big(1 + \frac{e_{t-1}}{2}\Big) = \frac{1}{e_{t-1}} + \frac12 .
$$

Adding these inequalities from 2 to $t$: $1/e_t \ge 1/e_1 + (t - 1)/2 = 2 + (t - 1)/2 = (t + 3)/2$, so $e_t \le 2/(t + 3)$.

(c) By (b), $1 - V(N) \le 2/(N + 3) < 2/(N + 1) = 1 - (N - 1)/(N + 1)$. ∎

So the lecture's remark is, in this model, slightly too modest: the optimal player does a bit *better* on average than the expected second-best, though for large $N$ the difference is negligible. The lecturer turns the result into a joke about novels: if you play optimally there should be about one other person you regret not having waited for.

The figure below plots $V(t)$ against $t$ together with the two hindsight benchmarks, best $t/(t + 1)$ and second best $(t - 1)/(t + 1)$. Read the thresholds off the same curve: the standard you apply with $t$ candidates left is the height of the curve at $t - 1$. Notice how fast the curve rises at first and how it hugs the second-best line from above for large $t$.

<!-- visual:f8-1 -->

Where the model breaks down is obvious, and the lecturer plays it for laughs. Suitability is not a number known exactly after one meeting, candidates are not independent draws from a known distribution, and the other side also chooses. The point of the example is the option: the right to keep looking is worth so much that sequential choice comes close to choice with hindsight.

## 8.7 Trees for interest rates

### Why a tree?

Callable bonds and mortgages are options whose value depends on future interest rates. To value them by backward induction we need a tree of possible interest-rate paths with known probabilities. Lecture 17 uses the simplest such tree, and then argues that the simplification costs little.

### The geometric random walk

Let $r_0$ be today's one-year interest rate. Each year the rate moves up or down with probability $\tfrac12$ each:

$$
r_{\text{next}} = r \, e^{\sigma + d} \quad\text{(up)}, \qquad r_{\text{next}} = r\, e^{-\sigma + d} \quad\text{(down)}.
$$

Here $\sigma > 0$ is the **volatility** and $d$ the **drift**. Multiplying by $e^{\sigma}$ and then by $e^{-\sigma}$ returns you to where you were (apart from the drift), so an up move followed by a down move gives the same rate as a down move followed by an up move: the tree **recombines**. After $t$ years with $j$ up moves and $t - j$ down moves the rate is

$$
r_{t,j} = r_0 \exp\big(\sigma(2j - t) + d\,t\big), \qquad j = 0, 1, \ldots, t,
$$

so date $t$ has only $t + 1$ nodes rather than $2^t$. The node $(t, j)$ is reached by $\binom{t}{j}$ paths. The lecture explains the exponential notation practically: the computer can add exponents instead of multiplying, which is faster when there are enormous numbers of nodes. The drift lets the rate trend: with $d > 0$, the middle path $r_0 e^{dt}$ rises steadily. Practitioners quote volatility in percent; "a volatility of 16" means $\sigma = 0.16$, which the lecture calls a standard annual volatility for rates.

With the lecture's numbers, $r_0 = 8\%$, $\sigma = 0.16$, $d = 0$: after one year the rate is $8\% \times e^{0.16} = 9.388\%$ or $8\% \times e^{-0.16} = 6.817\%$. After two years it is $11.017\%$, $8\%$ or $5.809\%$. The middle of the tree stays at 8 percent forever.

### Does it matter that only two things can happen?

A student should object, the lecturer says, that life has many more than two possibilities next year. His answer is that what matters is the mean and the spread. Replace the binomial step by a **trinomial** step: from $r$, move to $r e^{\hat\sigma}$ with probability $\tfrac14$, stay at $r$ with probability $\tfrac12$, move to $r e^{-\hat\sigma}$ with probability $\tfrac14$ (drift zero). These probabilities are those of two half-year binomial moves: up-up, up-down or down-up, down-down. How large must $\hat\sigma$ be for the trinomial to be "comparable" to the binomial?

> **Proposition 8.6 (matching the variance)**
>
> The exponent of the one-year move has mean 0 in both trees. Its variance is $\sigma^2$ in the binomial tree and $\tfrac12\hat\sigma^2$ in the trinomial tree. The two agree when $\hat\sigma = \sqrt2\,\sigma$.

**Proof.** Binomial: $\tfrac12\sigma^2 + \tfrac12(-\sigma)^2 = \sigma^2$, with mean $\tfrac12\sigma - \tfrac12\sigma = 0$. Trinomial: mean $\tfrac14\hat\sigma + \tfrac12 \cdot 0 - \tfrac14\hat\sigma = 0$, variance $\tfrac14\hat\sigma^2 + \tfrac12 \cdot 0 + \tfrac14\hat\sigma^2 = \tfrac12\hat\sigma^2$. Setting $\tfrac12\hat\sigma^2 = \sigma^2$ gives $\hat\sigma^2 = 2\sigma^2$. ∎

With $\sigma = 0.16$, $\hat\sigma = 0.2263$: from 8 percent the rate moves to $10.031\%$, stays at $8\%$ or falls to $6.380\%$; two up moves take it to $12.579\%$, the lecture's "up to 10 or down to 6.3, and then ... 12 and 1 half". The outer branches stick out further because some probability is stuck in the middle.

The same idea scales to any number of branches. Split the year into $n$ tiny binomial steps, each with volatility $\sigma/\sqrt n$ and drift $d/n$. After $n$ steps the exponent has mean $d$ and variance $n \cdot \sigma^2/n = \sigma^2$, the same as the one-step binomial, and by the central limit theorem it is approximately normal. Since a normal distribution is determined by its mean and variance, every such tree describes nearly the same uncertainty. Section 8.8 confirms that it also gives nearly the same prices: the binomial and trinomial trees value the lecture's bonds within half a dollar of each other.

> **Key idea: a model of uncertainty that is good enough**
>
> A recombining binomial tree with $r_{t,j} = r_0 e^{\sigma(2j - t) + dt}$ and probabilities $\tfrac12$ is the workhorse. Making the periods shorter, rather than adding branches, is how one gets "a million things" happening in a year; with the variance matched, the answers barely change.

## 8.8 Callable bonds

### The contract

Corporations often issue **callable bonds**. The lecture's example promises a coupon of 9 every year for 30 years plus the face value 100 in year 30, so the last payment is 109. The issuer also has the right, just after paying any coupon (or at the very start, before paying any), to pay 100 and cancel all remaining payments. The amount that dissolves the contract is called the **remaining balance**; for a callable bond it is always the face, 100. A **non-callable** bond with the same coupons has no such escape: the issuer must pay 9 a year and 109 at the end.

Why would anyone write the call clause? The lecture's reasons are practical: a borrower may want a clean way to end the debt, for example if the company is wound up, or, for the old mortgages with a large final "balloon" payment, if the house backing the loan is sold. "Just agree to pay 100 and call it quits" seems the obvious, fair way out. The lecture's question is how much that clause changes the value of the promise.

### Valuing the non-callable bond

Use the tree of Section 8.7 with $r_0 = 8\%$, $\sigma = 0.16$, $d = 0$, and write $s$ for a node $(t, j)$, $su$ and $sd$ for its up and down successors. Let $V_s$ be the value of the remaining payments **just after the coupon at $s$ has been paid**. This timing matters: it is exactly when the issuer may call. From $s$, the next coupon arrives one year later in either successor, and is followed by the remaining value there. So

$$
V_s^{\text{NC}} = \frac{1}{1 + r_s}\Big[\tfrac12\big(9 + V_{su}^{\text{NC}}\big) + \tfrac12\big(9 + V_{sd}^{\text{NC}}\big)\Big],
$$

with $V^{\text{NC}} = 0$ at date 30 and the payment 109 instead of 9 on the step into date 30. (The lecture's spreadsheet does precisely this, and the lecturer marvels that the spreadsheet program sorts out the order of computation by itself, starting at the end of the tree.) The result is $V^{\text{NC}} = 113.236$.

The bond is worth far more than 100 because it pays 9 a year in a world where rates hover around 8 percent: the middle of the tree is always 8 percent. "Obviously the bond issuer is giving a very good deal to the buyer." After one year the value is 98.76 if rates went up to 9.388 percent, and 127.83 if they went down to 6.817 percent.

### Valuing the callable bond

With the call option, the issuer, who wants to *minimize* the value of what he owes, compares two things at every node: paying the balance 100 now, or continuing. Continuing has the same form as before, except that the successors' values already take the future call option into account:

$$
V_s^{\text{C}} = \min\Big\{\, 100,\;\; \frac{1}{1 + r_s}\Big[\tfrac12\big(9 + V_{su}^{\text{C}}\big) + \tfrac12\big(9 + V_{sd}^{\text{C}}\big)\Big] \Big\}.
$$

This is the Bellman equation of Section 8.4 with "min" for a borrower, stopping payoff 100 and running payoff 9. The answer: $V^{\text{C}} = 95.529$. The call option is worth $113.236 - 95.529 = 17.707$ on a bond with face 100, "a huge thing", as the lecturer says. An innocent-looking clause turned a promise worth 113 into a promise worth 95.5.

### When does the issuer call?

Puzzle: the issuer is paying 9 percent while rates are 8 percent, losing money from the very start. Why not call at once? A student gives the answer: the issuer hopes that interest rates go up. If rates jump to 11 percent after two years, the issuer is borrowing at 9 and could invest at 11; the present value of what he owes falls below 100. If instead rates fall, he does not suffer much, because he can always cut his losses by calling at 100. Limited downside, open upside: the logic of the red and the black.

The tree shows exactly where he calls. At date 1 he does not call even after rates fall to 6.817 percent: continuing is worth 99.97, just below 100 (the lecture's "99.9"). If rates fall a second time, to 5.809 percent at date 2, continuing would be worth 103.01, so he calls. But the boundary moves with time. At date 5, a rate of 6.817 percent *does* trigger a call (continuing would be worth 100.03), although at date 1 the same rate did not. A student explains why: "There's not enough time left" for rates to climb back above the coupon. By date 26 the issuer calls even at 8 percent.

> **Worked example 8.5: a three-year callable bond**
>
> Shorten the lecture's bond to 3 years: coupon 9, face 100, so payments 9, 9, 109, on the same tree ($r_0 = 8\%$; $9.388\%$ or $6.817\%$ at date 1; $11.017\%$, $8\%$ or $5.809\%$ at date 2).
>
> Date 2 (one payment, 109, left): non-call values $109/1.05809 = 103.0156$, $109/1.08 = 100.9259$, $109/1.11017 = 98.1831$. The issuer calls at the first two nodes, so the callable values are $100$, $100$, $98.1831$.
>
> Date 1, down node ($6.817\%$): non-call $\big(9 + \tfrac12(103.0156 + 100.9259)\big)/1.06817 = 103.8885$; callable continuation $\big(9 + \tfrac12(100 + 100)\big)/1.06817 = 102.0435 > 100$, so call: value 100.
>
> Date 1, up node ($9.388\%$): non-call $\big(9 + \tfrac12(100.9259 + 98.1831)\big)/1.09388 = 99.2380$; callable continuation $\big(9 + \tfrac12(100 + 98.1831)\big)/1.09388 = 98.8148 < 100$, so continue.
>
> Date 0: non-call $\big(9 + \tfrac12(103.8885 + 99.2380)\big)/1.08 = 102.3734$; callable continuation $\big(9 + \tfrac12(100 + 98.8148)\big)/1.08 = 100.3772 > 100$. The issuer calls immediately, and the callable bond is worth 100.
>
> With three years left there is too little time for rates to rise enough, so the issuer stops at once. With thirty years left, at the same rates and coupon, it pays to wait. The option is worth $102.3734 - 100 = 2.3734$ here and 17.707 for the thirty-year bond.

The following figure shows the whole thirty-year tree. Each dot is a node $(t, r_{t,j})$; filled dots are nodes where the issuer calls. Look at how the call region begins at date 2 only at the lowest rate, then creeps upward as maturity approaches until, near the end, the issuer calls at any rate below the coupon. (Compare dates of the same parity: the rates on the tree at odd dates, such as 6.817 and 9.388 percent, differ from those at even dates, such as 5.809, 8 and 11.017 percent, so the highest calling node jumps up and down slightly from one date to the next, for example 4.95 percent at date 3 against 5.809 percent at date 2. The trend is upward.)

<!-- visual:f8-2 -->

> **Theorem 8.7 (structure of the callable bond)**
>
> In the binomial tree, for every node $s$: (a) $V_s^{\text{C}} \le \min\{100, V_s^{\text{NC}}\}$; (b) at each date $t$, the values $V^{\text{C}}_{t,j}$ and the continuation values are nonincreasing in $j$ (higher rate, lower value); consequently, if calling is optimal at $(t, j)$, it is optimal at every node $(t, j')$ with $j' < j$. The call region at each date is the set of rates at or below a threshold.

**Proof.** (a) Induction backwards in $t$. At date 30 both values are 0. Suppose $V^{\text{C}} \le V^{\text{NC}}$ at date $t + 1$. At date $t$ the callable continuation has the same formula as $V^{\text{NC}}_s$ but with smaller (or equal) successor values, so it is at most $V^{\text{NC}}_s$; the callable value is the minimum of 100 and that continuation, so it is at most both.

(b) Again backwards in $t$. At date 29 the continuation is $109/(1 + r_{29,j})$, which decreases as $j$ increases because $r_{29,j} = r_0 e^{\sigma(2j - 29)}$ increases with $j$. Suppose that at date $t + 1$ the values $V^{\text{C}}_{t+1,j}$ are nonincreasing in $j$ (and positive). The continuation at $(t, j)$ is

$$
\frac{9 + \tfrac12\big(V^{\text{C}}_{t+1,j+1} + V^{\text{C}}_{t+1,j}\big)}{1 + r_{t,j}} .
$$

As $j$ increases, the numerator does not increase (each successor value is nonincreasing in $j$) and stays positive, while the denominator strictly increases. So the continuation strictly decreases in $j$, and therefore $V^{\text{C}}_{t,j} = \min\{100, \text{continuation}\}$ is nonincreasing in $j$, which restores the induction hypothesis at date $t$. Calling is optimal at $(t, j)$ when the continuation is at least 100; if this holds at $j$ it holds at every smaller $j'$. ∎

The theorem is what makes "the call boundary" a meaningful phrase: at each date there is one critical interest rate, and the issuer calls exactly when the rate falls to it or below.

### A check with the trinomial tree

The lecture then re-does the valuation on the trinomial tree of Proposition 8.6, with probabilities $\tfrac14, \tfrac12, \tfrac14$ and $\hat\sigma = \sqrt2 \times 0.16$, and the same backward induction with three successors:

$$
V_s^{\text{C}} = \min\Big\{100,\ \frac{1}{1 + r_s}\Big[\tfrac14\big(9 + V^{\text{C}}_{su}\big) + \tfrac12\big(9 + V^{\text{C}}_{s\,\text{same}}\big) + \tfrac14\big(9 + V^{\text{C}}_{sd}\big)\Big]\Big\}.
$$

The non-callable bond is worth 113.230 (binomial: 113.236) and the callable bond 95.142 (binomial: 95.529). The variance-matched trees differ by 0.387 (about 0.4 percent) on the option-laden bond and by 0.006 on the plain one. That is the evidence for the claim of Section 8.7 that one can "restrict yourself to binomial without any loss of generality" if the periods are short enough.

### Explore the tree

The interactive below solves the tree for a callable bond or a mortgage (Section 8.9). Change the coupon, the starting rate, the volatility and the maturity, and watch the three readouts: the value without the option, the value with optimal exercise, and their difference, the option value. The tree display marks the exercise nodes. Two experiments are worth doing. First, raise the volatility: the option value grows, because the option protects against bad outcomes while keeping good ones, and more spread means more of both. Second, shorten the maturity at fixed rates: the call region moves to the root, as in Worked example 8.5.

<!-- visual:i8-2 -->

## 8.9 The fixed-rate amortizing mortgage as a callable bond

### Level payments and the remaining balance

"The most important callable bond", the course overview of Lecture 17 says, "is the fixed rate amortizing mortgage." Chapter 5 (Section 5.7) set up the arithmetic; here it is again with the lecture's numbers, and with the payment called $X$ as in the lecture (Chapter 5 called it $p$, a letter we now need for probabilities).

A 30-year fixed-rate mortgage at a **mortgage rate** (or coupon) $M = 7\%$ on a loan of 100 does *not* pay 7 a year. It pays a level amount $X$ every year for 30 years, with $X$ chosen so that the payments, discounted at the mortgage rate, are worth exactly the loan:

$$
\sum_{t=1}^{30} \frac{X}{1.07^t} = 100 \quad\Longrightarrow\quad X = \frac{100 \times 0.07}{1 - 1.07^{-30}} = 8.0586 .
$$

(The lecture rounds this to 8.05.) $X$ must exceed 7: paying only 7 a year would leave the 100 still owed at the end. The extra $1.0586$ a year, spread over 30 years, is worth the same as the 100 at the end.

The contract must also say what it costs to get out early. The only logical answer, a student says, is the present value of what is left, discounted at the mortgage rate. This is the **remaining balance**. Just after the first payment,

$$
B_1 = \sum_{k=1}^{29} \frac{X}{1.07^k} = 107 - 8.0586 = 98.9414 .
$$

The second expression is the lecturer's explanation in class. You borrowed 100 at the agreed 7 percent, so a year later you owe 107. You paid 8.0586. What remains owed is the difference. In general $B_t = (1 + M)B_{t-1} - X$ (Chapter 5): each payment splits into **interest** $M B_{t-1}$ and **scheduled principal reduction** $X - M B_{t-1}$.

> **Worked example 8.6: the balances of the 7 percent mortgage**
>
> $B_0 = 100$. $B_1 = 107 - 8.0586 = 98.9414$: interest 7, principal 1.0586. $B_2 = 1.07 \times 98.9414 - 8.0586 = 97.8086$: interest 6.9259, principal 1.1327. Near the end the principal reductions are large: $B_{27} = 21.1484$, $B_{28} = 14.5702$, $B_{29} = 7.5314$, $B_{30} = 0$ (the lecture's "21 to 14 to 7 to 0"). Check the last step: $1.07 \times 7.5314 = 8.0586 = X$, so the last payment exactly repays the last balance with its interest.
>
> The principal reductions grow by the factor 1.07 each year, because $(X - MB_t) = (X - MB_{t-1})(1 + M)$. Proof: $X - MB_t = X - M\big((1 + M)B_{t-1} - X\big) = (1 + M)X - M(1 + M)B_{t-1} = (1 + M)(X - MB_{t-1})$. So the balance falls slowly at first and faster and faster later.

The lecture explains why mortgages are built this way. Older mortgages were balloon loans: 8, 8, 8, ..., 108. In the Depression, borrowers facing the huge final payment defaulted en masse, so lenders switched to level payments. With amortization the amount owed falls every year while the same house stands behind the loan, so the lender becomes safer and safer.

### The prepayment option

The rules of a mortgage add one more right. After any payment the homeowner may **prepay**: pay the remaining balance $B_t$ (or any part of it) and be free. So a mortgage is a callable bond whose call price is not fixed at 100 but falls along the schedule $B_t$. The lecture gives a useful way to see the contract: after the payment at date $t$, the remaining 30 − t years are treated exactly as if the homeowner had *just borrowed $B_t$ at 7 percent* for that term. A mortgage is the right to keep re-borrowing at 7 percent a shrinking amount, with the option to cancel at any time.

That perspective makes the lecturer's provocative claim clear. When do homeowners do well? Most think they hope for rates to fall, so they can refinance cheaply. "They just have it all backwards." If rates rise to 12 percent, the homeowner keeps borrowing at 7 and can invest at 12; the present value of her remaining payments falls far below $B_t$. If rates fall, she is protected: she prepays at $B_t$. Like the issuer of the callable bond, she gains from rising rates and is insured against falling ones.

### Valuing a mortgage by backward induction

Let $V_s$ be the present value of the homeowner's remaining payments just after the payment at node $s$ at date $t$. If she never prepays,

$$
V_s^{\text{never}} = \frac{1}{1 + r_s}\Big[\tfrac12\big(X + V_{su}^{\text{never}}\big) + \tfrac12\big(X + V_{sd}^{\text{never}}\big)\Big], \qquad V = 0 \text{ at date } 30 .
$$

If she prepays optimally, minimizing the present value of what she pays,

$$
V_s^{\text{opt}} = \min\Big\{\, B_t,\;\; \frac{1}{1 + r_s}\Big[\tfrac12\big(X + V_{su}^{\text{opt}}\big) + \tfrac12\big(X + V_{sd}^{\text{opt}}\big)\Big] \Big\}.
$$

(In class the lecturer first wrote this without the discount factor and a student asked, "What happened to the interest rate?" It belongs there.) The value to the bank is the same number: what the homeowner pays is what the bank receives.

The lecture's case: $M = 7\%$, today's rate $r_0 = 6\%$, volatility $\sigma = 0.20$ (so the rate goes to 7.33 or 4.91 percent after a year). The bank is charging 7 percent in a 6 percent world, and the house fully protects it from default. Yet:

| Mortgage rate $M$ | Payment $X$ | Never prepays | Prepays optimally |
|---|---|---|---|
| 7.0% | 8.0586 | 109.400 | 95.550 |
| 7.5% | 8.4671 | 114.946 | 97.192 |
| 8.0% | 8.8827 | 120.588 | 98.837 |

Against a homeowner who never prepays, a 7 percent mortgage is worth 109.40 to a bank that lent 100. Against one who prepays optimally it is worth only 95.55: "the option's so valuable to the guy" that the bank loses money even though it is overcharging. Raising the mortgage rate helps, but slowly. Even at 8 percent the optimal prepayer pays only 98.84 (the lecture's next session quotes "98"). The mortgage rate at which an optimally prepaid mortgage is worth exactly 100 is $M = 8.378\%$, more than 2.3 points above the 6 percent interest rate. The lecturer, trying rates in class, says "it's going to have to be 9 percent or something".

Yet, the lecturer observes, when the short rate is 6 percent mortgage rates are typically about 7.5 percent. A student offers the explanation: "Maybe there are enough dumb people who don't prepay to make up for the smart people who do?" The lecturer agrees and adds a line worth remembering: "You not only have to count on them, you have to count them."

> **Worked example 8.7: counting the homeowners who do not prepay**
>
> Suppose a fraction $\varphi$ of borrowers prepay optimally and the rest never prepay. At $M = 7.5\%$ the pool is worth, per 100 lent, $114.946(1 - \varphi) + 97.192\varphi$. This equals 100 when
>
> $\varphi = \dfrac{114.946 - 100}{114.946 - 97.192} = \dfrac{14.946}{17.754} = 0.842 .$
>
> So a 7.5 percent mortgage breaks even if at most 84 percent of borrowers are optimal. The calculation is crude (real borrowers are not all-or-nothing) but it shows the logic of the lecture: the price of a mortgage depends on a forecast of *behavior*, and the forecast must be calibrated to data.

### One dollar of remaining balance

Lecture 18 re-does the calculation in a "trickier way" that makes the prepayment decisions visible. The key observation is that nothing is special about 100: if the loan were 200, every payment and every balance would double. So value per dollar of balance is enough.

> **Theorem 8.8 (value per dollar of remaining balance)**
>
> Let $q_t = B_{t+1}/B_t$ for $t < 30$ (with $B_{30} = 0$), and define $W$ backwards by $W = 1$ at date 30 (any value; it is multiplied by $q_{29} = 0$) and
>
> $W_s = \min\Big\{\, 1,\;\; \dfrac{(1 + M) - q_t + q_t\cdot\tfrac12\big(W_{su} + W_{sd}\big)}{1 + r_s} \Big\}$.
>
> Then $V^{\text{opt}}_s = B_t\,W_s$ at every node $s$ at date $t$. In particular $V^{\text{opt}}_s \le B_t$: an optimally prepaid mortgage is never worth more than its remaining balance, and the homeowner prepays exactly at the nodes where the continuation term is at least 1 (there $W_s = 1$).

**Proof.** First, the payment per dollar of balance. From $B_{t+1} = (1 + M)B_t - X$ we get $X/B_t = (1 + M) - B_{t+1}/B_t = (1 + M) - q_t$. Now induct backwards. At date 30 there is nothing left: $V^{\text{opt}} = 0 = B_{30}W$. Suppose $V^{\text{opt}}_{s'} = B_{t+1}W_{s'}$ at all nodes $s'$ of date $t + 1$. Then the continuation at $s$ is

$$
\frac{X + \tfrac12 B_{t+1}\big(W_{su} + W_{sd}\big)}{1 + r_s} = B_t \cdot \frac{(1 + M) - q_t + q_t \cdot \tfrac12\big(W_{su} + W_{sd}\big)}{1 + r_s},
$$

dividing and multiplying by $B_t > 0$. Since $\min\{B_t, B_t y\} = B_t \min\{1, y\}$ for $B_t > 0$, $V^{\text{opt}}_s = B_t W_s$. The bound $W_s \le 1$ is built into the minimum. ∎

The formula has a clean reading. If the successors are worth par ($W_{su} = W_{sd} = 1$), the continuation per dollar is $(1 + M)/(1 + r_s)$, which exceeds 1 exactly when $r_s < M$. So at the last decision date the homeowner prepays exactly when the current rate is below the mortgage rate. Earlier, the successors are typically worth less than par because of the option still to come, and she waits for rates further below $M$.

For $M = 8\%$, $r_0 = 6\%$, $\sigma = 0.20$, the per-dollar value at the root is $W_0 = 0.98837$, which is $98.837/100$. The 1s mark the prepayments: at date 1 she prepays if the rate fell to 4.91 percent, at date 2 if it fell twice to 4.02 percent, and at date 3 at either 3.29 or 4.91 percent; she does not prepay at the 6 percent node of date 2, where $W = 0.98991$. The rate 4.91 percent triggers prepayment at both dates 1 and 3; as with the callable bond, the boundary is a rate threshold at each date (Exercise 13), and it moves as the remaining term shortens.

Lecture 18 also restates the 8 percent contract in the lecture's own numbers: $X = 8.8827$ ("8.88"), $B_1 = 99.1173$ ("99.117") and, after three payments, $B_3 = 97.1343$ ("97.13").

## 8.10 Modeling prepayments and valuing mortgages

### The evidence: homeowners do not prepay optimally

Lecture 18 opens with a reminder of what a mortgage is: a promise, backed by collateral, with a prearranged way to dissolve it by prepaying. The lecturer notes that mortgages are ancient (cuneiform tablets from Babylonian times record them). The prepayment right, the **refinancing option**, is what makes a mortgage harder to value than a coupon bond, and therefore something a hedge fund might hope to make money trading.

If everyone prepaid optimally, Section 8.9 would be the end of the story. The lecture shows a chart of actual prepayments for the pool of 8 percent mortgages issued in 1986, the annualized percentage of remaining balance prepaid, from 1986 to 1999. Prepayments were low for years, then shot up in the early 1990s (the chart's peak is around September 1993), fell back, and rose again. A student suggests the stock market; the lecturer says it had almost nothing to do with it. The driver was interest rates: after the early-1990s recession rates were cut again and again, and the 8 percent borrowers refinanced.

Two features of the chart prove that borrowers were not all optimal. First, since every borrower in the pool had the same contract and faced the same rates, the backward-induction solution says they should all prepay at the same moment: the curve should jump from 0 to 100 percent. Instead, even in the year of greatest incentive, with twelve monthly chances, only about 60 percent prepaid; and in quiet years about 10 percent prepaid anyway. Second, as Section 8.9 showed, banks charge mortgage rates well below what an optimally prepaid mortgage would require. "They would just go out of business" if they did that while everyone was optimal.

The lecturer is careful about the words. He first calls the non-prepayers "the dumb guys", then corrects himself: they may be the smartest people, busy with other things, for whom refinancing is a hassle. Some prepay even when rates are high because they move house or divorce. The modeling problem is to forecast this behavior.

### Contingent forecasts

How should one forecast prepayments? The lecturer contrasts the way some economists forecast (one path: unemployment will peak at some level next year and then decline) with what anyone betting money must do. A single-path forecast is "a sure thing it's going to be wrong", because it makes no allowance for the many things that might happen. The right approach, as a student says, is to forecast scenario by scenario: a **contingent forecast** assigns a prediction to every node of the tree. Since there are far too many nodes to write predictions down by hand, a contingent forecast needs a **model**: a rule that produces the prepayment at any node. The lecturer recalls that when he arrived at Kidder Peabody in 1990 the firm was still making one-scenario predictions, and that Wall Street had been making scenario predictions for about twenty years at the time of the lecture.

### The old-fashioned model: a prepayment function

The first generation of models, the lecture explains, fitted a function to aggregate data. Let $\psi_s$ be the **prepayment rate** at node $s$: the fraction of the pool's remaining balance (just after the scheduled payment) that is prepaid there. The function the lecturer writes down has the form

$$
\psi_s = 0.10 + \min\Big\{\, 0.60,\;\; 15 \cdot \max\Big\{0,\; M - r_s - \frac{\sigma}{133}\Big\} \Big\}.
$$

Read it piece by piece. The baseline 10 percent is the prepayment that happens whatever rates do (moving, divorce). When the rate $r_s$ is at or above $M - \sigma/133$ (roughly, above the mortgage rate), the max is 0 and only the baseline prepays. As $r_s$ falls below $M$, the incentive grows and prepayments rise, at slope 15, but the extra prepayment never exceeds 60 percent, because some people never pay attention; so $\psi$ never exceeds 70 percent. The lecture says to "leave aside" the volatility term $\sigma/133$; we read $\sigma$ as the decimal volatility, so with $\sigma = 0.20$ it shifts the incentive by a small hurdle of 0.15 percentage points. Practitioners then fitted fancier S-shaped curves in $M - r$, with many parameters.

With $M = 8\%$ and $\sigma = 0.20$:

| Rate $r_s$ | 10% | 8% | 7% | 6% | 5% | 4% | 3% |
|---|---|---|---|---|---|---|---|
| $\psi_s$ | 10.0% | 10.0% | 22.7% | 37.7% | 52.7% | 67.7% | 70.0% |

To value a mortgage under such a rule, replace the homeowner's min by the rule. Per dollar of remaining balance at node $s$, the fraction $\psi_s$ is paid off at once (the bank receives \$1 for each such dollar), and the rest continues:

$$
W_s = \psi_s \cdot 1 + (1 - \psi_s)\cdot \frac{(1 + M) - q_t + q_t \cdot \tfrac12\big(W_{su} + W_{sd}\big)}{1 + r_s}.
$$

Here nobody is optimizing; "they're just prepaying." For the 8 percent mortgage with $r_0 = 6\%$, $\sigma = 0.20$, and prepayments starting at date 1 (the loan has just been made at date 0), this gives a value of 102.15 per 100 lent: between the optimal prepayer's 98.84 and the never-prepayer's 120.59. A bank that believed this function would think an 8 percent mortgage earns it about 2 percent.

### A puzzle the prepayment function cannot solve

The lecturer used to ask job candidates at Kidder Peabody and Ellington a question that, he says, most of the genius mathematicians got wrong. Interest rates have been constant. For one month they collapse, and 60 percent of a mortgage pool prepays. Then rates return exactly to where they were. Is the remaining 40 percent of the pool worth 40 percent of the original pool's value, more, or less?

More. The borrowers who left were the alert ones; those who remain are the ones who did not prepay even when it paid to, so they are likely to keep paying above-market rates. The lecturer calls this the opposite of adverse selection: the event selects the remaining borrowers *favorably* for the lender. A prepayment function that depends only on the current node cannot see this: it predicts the same prepayments and the same value per dollar at the same rate, whatever happened before.

> **Worked example 8.8: favorable selection in a two-type pool**
>
> Take the 8 percent mortgage with $r_0 = 6\%$, $\sigma = 0.20$. Half the borrowers (by balance) are optimal, half never prepay, as in the lecture's first two-type model. From the trees of Section 8.9, the per-dollar values at the root are 0.98837 (optimal) and 1.20588 (never), so the pool is worth $\tfrac12(0.98837) + \tfrac12(1.20588) = 1.09713$ per dollar.
>
> At date 2, the middle node has rate 6 percent again, and the per-dollar values there are $W^{\text{opt}} = 0.98991$ and $W^{\text{never}} = 1.19375$. There are two ways to get there.
>
> Path up-down: rates go to 7.33 percent, then back to 6 percent. Optimal borrowers do not prepay at either node, so the pool is still half and half: worth $\tfrac12(0.98991) + \tfrac12(1.19375) = 1.09183$ per remaining dollar.
>
> Path down-up: rates fall to 4.91 percent at date 1, where every optimal borrower prepays (Section 8.9), then return to 6 percent. Only the never-prepayers remain: the pool is worth 1.19375 per remaining dollar, 9.3 percent more than on the other path, at the same node, the same rate and the same remaining term.

### The modern approach: agent-based models

What did the lecturer's team do instead? Model *individuals*, then add them up. "The world, all we can see is the aggregate, but the people really acting are individuals." The half-optimal, half-asleep pool is the simplest example. Real borrowers lie between the extremes, and the lecture describes two dimensions along which they differ:

- a **cost of prepaying** $c$: refinancing takes time and effort (a day off work, fees), so a borrower prepays only if the gain exceeds the cost; infinite cost looks like the borrower who never prepays, zero cost like the optimal one;
- an **alertness** $a$: the fraction of months in which the borrower is paying attention at all.

Here is one way to write such a model in the per-dollar language of Theorem 8.8 (the lecture gives the ingredients, not formulas; this formalization is ours). For a type $(c, a)$, with the cost measured per dollar of remaining balance, let $U_s$ be the present value of what the borrower pays per dollar, counting her cost of prepaying, and $L_s$ the value to the lender per dollar. The continuation values are

$$
U^{\text{cont}}_s = \frac{(1 + M) - q_t + q_t\cdot\tfrac12\big(U_{su} + U_{sd}\big)}{1 + r_s}, \qquad L^{\text{cont}}_s = \frac{(1 + M) - q_t + q_t\cdot\tfrac12\big(L_{su} + L_{sd}\big)}{1 + r_s}.
$$

When paying attention at a payment date $t \ge 1$, she prepays if $U^{\text{cont}}_s > 1 + c$, that is, if continuing costs more than paying off the dollar plus the hassle. (At date 0 the loan has just been made, so nobody prepays; in our examples this convention changes no number, because no type would prepay at the root anyway.) So

$$
U_s = a \cdot \min\{1 + c,\ U^{\text{cont}}_s\} + (1 - a)\cdot U^{\text{cont}}_s, \qquad
L_s = a \cdot \big(1 \text{ if she prepays, else } L^{\text{cont}}_s\big) + (1 - a)\cdot L^{\text{cont}}_s .
$$

The lender receives 1, not $1 + c$: the hassle is a cost to the borrower, not income to the bank. A borrower with $c = 0$ and $a = 1$ is the optimal prepayer of Section 8.9; one with $a = 0$ never prepays.

The lecture's model assumed costs and alertness normally distributed across the population, so it had four parameters: the mean and standard deviation of each. Those four numbers were fitted to thousands of pools over hundreds of months; one fixed population was applied at the start of every pool, and each type's behavior was computed on the tree. The lecturer reports that the fit was remarkably close, that it stayed reliable for years because the population of borrowers was stable, and that it broke down after about 2003, when many people who had never had mortgages before got them. A student asks whether there are more than two factors; the lecturer mentions age and growing sophistication, which his team added as a "smart factor".

> **Worked example 8.9: a three-type population (author's illustration)**
>
> Take three equally common types: *alert* $(c, a) = (0, 1)$, *sluggish* $(0.03, 0.5)$ and *sleepy* $(0.08, 0.2)$. For the 8 percent mortgage with $r_0 = 6\%$ and $\sigma = 0.20$, backward induction for each type gives lender values per dollar of 0.98837, 1.00449 and 1.03779. The pool is worth their average, $1.01022$ per dollar: the bank makes about a 1 percent profit at 8 percent. The mortgage rate at which this pool is worth exactly 100 is $7.720\%$, between the lecture's observed "7 and 1 half percent" and the all-optimal 8.378 percent.
>
> One feature of the computation is worth noticing. At the 6 percent node of date 2 the sleepy type prepays if she is paying attention, although the alert type does not. She knows she will probably miss future opportunities, so an opportunity in hand is worth more to her.

Agent-based models produce, without being told, regularities that the prepayment-function modelers had to build in by hand. The lecture names two.

**Burnout.** A pool that has already been through a refinancing opportunity prepays more slowly than a fresh pool at the same rate, because its alert members are gone. In the figure below, the three-type pool follows the interest-rate path down, down, up, up, down, down, up, up, so the rate visits 4.02 percent at dates 2 and 6. The pool prepays 31.5 percent of its balance at date 2 and only 24.8 percent at date 6. The prepayment function, which depends only on the rate, predicts 67.4 percent both times.

<!-- visual:f8-3 -->

**Volatility slows prepayments.** If interest rates become more volatile, the option to wait is worth more (Section 8.8), so optimizing borrowers wait for deeper rate drops before prepaying. The regression modelers, the lecturer says, had to notice this in the data and add a volatility term to their function; in a model where borrowers optimize on the tree it comes out automatically.

### Negative convexity

How does a mortgage's value respond to interest rates? For an ordinary bond, lower rates mean a higher present value, without limit: the price curve bends upward, it is *convex*. A mortgage held against optimal prepayers cannot rise above its remaining balance (Theorem 8.8): as rates fall the curve flattens and stops at 100. The lecture calls this shape **negative convexity**. If borrowers are not fully rational, the value can rise above 100 when rates fall moderately, but, the lecturer argues, if rates fall so far that the advantage becomes "blindingly obvious", even the slowest borrowers act and the value comes back toward 100.

The figure plots the value, per 100 of balance, of a freshly scheduled 30-year 8 percent mortgage at a payment date (so borrowers may prepay at once) against the current rate $r$, with $\sigma = 0.20$. It shows four curves: borrowers who never prepay, optimal prepayers, the three-type pool, and a variant of the pool in which attention rises with the gain from prepaying. In the variant, a type whose gain $U^{\text{cont}}_s - (1 + c)$ is positive pays attention with probability $a + (1 - a)\min\{1, \text{gain}/0.10\}$, so a gain of 10 cents per dollar or more makes everyone attentive. At $r = 2\%$ the never-prepay value is 192.69 and the optimal value 100; the three-type pool is worth 108.67 and the variant 100.92. At $r = 4\%$ the variant is worth 101.26, so its curve rises above 100 and comes back down. Notice that in our three-type pool the value keeps rising at low rates, because the sleepy type stays sleepy; the lecturer's hump appears only when attention responds to the size of the incentive. That variant is our own construction, built to show which assumption produces the shape he describes.

<!-- visual:f8-4 -->

"Very tricky", the lecturer writes on the board. A bank holding mortgages worth 102 can see that value melt to 100 if rates fall, or collapse below 100 if rates rise. That is why mortgages are risky even when nobody defaults, and why the next chapter turns to hedging.

> **Warning: what these models leave out**
>
> All the valuations in this chapter discount at the tree's interest rates using the tree's probabilities, and ignore default (the house is assumed to protect the lender fully). Real valuation must handle default, the risk premia investors demand, monthly rather than annual payments, and partial prepayments. The agent-based types in Worked example 8.9 are illustrative numbers, not estimates. The lecture's own model fitted its four parameters to data that are not reproduced in the course materials.

## 8.11 Exercises

1. **(Concept)** (a) The callable bond of Section 8.8 pays a 9 percent coupon when rates are 8 percent. Explain in words why the issuer does not call at once, and why the same reasoning makes the homeowner of Section 8.9 "pray for interest rates to go up". (b) Why does the call boundary move toward higher rates as maturity approaches?
2. **(Computation)** A two-year bond pays 5 at date 1 and 105 at date 2. Safe forward rates are $f_0 = 2\%$ and $f_1 = 3\%$. The issuer defaults with zero recovery with probability $d_1 = 1\%$ at date 1 and $d_2 = 2\%$ at date 2. Find the bond's price with and without default risk, the forward rates $\hat f_0$, $\hat f_1$ that would explain the risky price with no default, and the spreads.
3. **(Computation)** In a three-move game, White moves L or R, then Black moves L or R, then White moves L or R. The outcomes (for White: $+1$ win, $0$ draw, $-1$ loss) after the move sequences LLL, LLR, LRL, LRR, RLL, RLR, RRL, RRR are $-1, 0, 1, -1, 1, -1, 0, 1$. Find the value of the game and optimal play by backward induction.
4. **(Computation)** (In the spirit of the small-deck homework the lecture mentions.) Using the table of Worked example 8.3, verify $V(3, 3) = \tfrac{17}{20}$ and $V(3, 4) = \tfrac{12}{35}$ from the Bellman equation. In the position $(3, 4)$ the deck is against you: should you draw?
5. **(Proof)** For the red and the black, prove that (a) $V(B, 1) = B^2/(B + 1)$ for every $B \ge 1$; (b) $V(1, R) = 0$ for every $R \ge 2$.
6. **(Proof)** Change the red and the black so that each card is put back and the deck reshuffled after every draw, so every draw is black with probability $\tfrac12$; you may make at most $n$ draws and may quit at any time. Prove that the value of the game is 0 for every $n$. Explain why the option to quit is worthless here but valuable without replacement.
7. **(Computation)** In the marriage problem with $N = 4$ candidates, find $V(4)$, the four thresholds, and the probability that you marry the first person you meet.
8. **(Computation)** Suppose suitabilities are not uniform but take the values $0$, $\tfrac12$, $1$ with probability $\tfrac13$ each. Using $V(t) = E\big[\max\{x, V(t - 1)\}\big]$, compute $V(1)$ to $V(4)$ and the thresholds. What should you do when a candidate's suitability exactly equals the threshold?
9. **(Proof)** In the uniform marriage problem prove $V(t) \le t/(t + 1)$, the expected best of $t$ suitabilities, and derive that expectation from $P(\max \le x) = x^t$. Combine with Theorem 8.5 to get $(t - 1)/(t + 1) < V(t) \le t/(t + 1)$, and check it for $t = 2$ and $t = 3$.
10. **(Computation)** (a) A trinomial step moves the exponent by $+\hat\sigma$, 0, $-\hat\sigma$ with probabilities $\tfrac16, \tfrac23, \tfrac16$. Find $\hat\sigma$ matching a binomial volatility $\sigma = 0.16$. (b) If a year is split into 250 daily binomial steps, what daily volatility gives annual variance $\sigma^2$?
11. **(Computation)** A two-year bond pays coupon 8 at date 1 and 108 at date 2 and is callable at 100 just after any coupon (or at date 0). The rate is 8 percent at date 0 and, with probability $\tfrac12$ each, 10 percent or 6 percent at date 1. Find the values of the non-callable and the callable bond, the optimal call policy and the option value.
12. **(Computation)** A three-year mortgage at $M = 6\%$ on a loan of 100 is valued on the tree: rate 6 percent at date 0; 7 or 5 percent at date 1; 8, 6 or 4 percent at date 2 (each up or down move has probability $\tfrac12$, and the tree recombines). Find $X$, $B_1$, $B_2$, the value if the homeowner never prepays, the value if she prepays optimally, and where she prepays.
13. **(Proof)** Using the per-dollar recursion of Theorem 8.8 on the binomial tree, prove that at each date the set of nodes where an optimal homeowner prepays is a set of rates at or below a threshold.
14. **(Proof)** (a) Prove that $V^{\text{opt}}_s \le V^{\text{never}}_s$ at every node. (b) Prove that at the last decision date $t = N - 1$ the optimal homeowner prepays exactly when $r_s < M$ (and is indifferent when $r_s = M$).
15. **(Application)** The lecturer's interview puzzle, with numbers. A pool of the 8 percent mortgage of Worked example 8.8 is 60 percent optimal borrowers and 40 percent never-prepayers. At the date-2 node with rate 6 percent, per-dollar values are $W^{\text{opt}} = 0.98991$ and $W^{\text{never}} = 1.19375$. Suppose the pool has a balance of 100 at that node if rates went up then down. If instead rates went down then up, every optimal borrower prepaid at date 1, so only the never-prepayers' 40 remain. Compare the value of those 40 with 40 percent of the value on the other path.
16. **(Application)** Using the table of Section 8.9 ($\sigma = 0.20$, $r_0 = 6\%$), find for $M = 7\%$ and for $M = 8\%$ the fraction $\varphi$ of optimal prepayers (the rest never prepay) at which the mortgage is worth exactly 100. Explain why the answer increases with $M$.
17. **(Application)** With the prepayment function of Section 8.10 ($M = 8\%$, $\sigma = 0.20$), compute $\psi$ at $r = 7\%$, $5.5\%$ and $3\%$. Then explain (a) why this function predicts the same behavior on both paths of Exercise 15, and what the agent-based model predicts instead, and (b) why a mortgage's price curve shows negative convexity.

### Solutions

> **Solution 8.1**
>
> (a) Calling now locks in a cost of 100. Waiting keeps two possibilities open. If rates rise, the issuer is borrowing at 9 percent when money earns more, and the present value of what he owes falls below 100: a gain. If rates fall further, he can still call later at 100, so his loss from waiting is limited. Waiting has a limited downside and an open upside, so its value can exceed the small, certain cost of overpaying for a year; in the 30-year tree it does (continuing is worth 95.529 < 100 at the root). The homeowner is in the same position: she owes fixed payments at rate $M$; rising rates make those payments cheap in present-value terms, and falling rates are capped by prepayment at $B_t$. (b) With less time left, there are fewer years in which rates could rise far enough above the coupon to make waiting pay off, while the cost of overpaying continues. So the continuation value moves toward its "no further option" level and the issuer calls at higher rates; formally, the boundary of Theorem 8.7 shifts upward, as the tree shows (calling at 6.817 percent at date 5 but not at date 1, and at 8 percent at date 26). The shift is clean only between dates of the same parity, because the tree's rates at odd and even dates lie on different grids.

> **Solution 8.2**
>
> Without default: $P_1 = 105/1.03 = 101.942$ and $P_0 = (5 + 101.942)/1.02 = 104.845$.
>
> With default: $P_1 = 0.98 \times 105/1.03 = 99.903$, then $P_0 = 0.99 \times (5 + 99.903)/1.02 = 101.818$. Default risk costs $3.027$.
>
> Risky forwards: $1 + \hat f_0 = 1.02/0.99$, so $\hat f_0 = 3.030\%$; $1 + \hat f_1 = 1.03/0.98$, so $\hat f_1 = 5.102\%$. Check: $105/1.05102 = 99.903$ and $(5 + 99.903)/1.03030 = 101.818$. Spreads: $1.030$ and $2.102$ percentage points, close to $d_1 = 1\%$ and $d_2 = 2\%$ (exactly $s + fs$ with $s = d/(1-d)$: $0.010101 + 0.02 \times 0.010101 = 0.010303$).

> **Solution 8.3**
>
> White moves last, so at each of the four nodes after two moves White takes the larger outcome: after LL, $\max(-1, 0) = 0$; after LR, $\max(1, -1) = 1$; after RL, $\max(1, -1) = 1$; after RR, $\max(0, 1) = 1$. Black moves second and takes the smaller value: after L, $\min(0, 1) = 0$ (Black plays L); after R, $\min(1, 1) = 1$. White's first move: $\max(0, 1) = 1$, so White plays R and wins whatever Black does: after RL White plays L, after RR White plays R. The value of the game is $+1$. Note that L would only have drawn, because Black would answer L.

> **Solution 8.4**
>
> From the table, $V(2, 3) = \tfrac15$ and $V(3, 2) = \tfrac32$. Drawing at $(3, 3)$: $\tfrac12\big(1 + \tfrac15\big) + \tfrac12\big(-1 + \tfrac32\big) = \tfrac35 + \tfrac14 = \tfrac{17}{20} > 0$, so $V(3, 3) = \tfrac{17}{20}$.
>
> At $(3, 4)$ we need $V(2, 4) = 0$ and $V(3, 3) = \tfrac{17}{20}$. Drawing: $\tfrac37(1 + 0) + \tfrac47\big(-1 + \tfrac{17}{20}\big) = \tfrac37 - \tfrac47 \cdot \tfrac{3}{20} = \tfrac{60}{140} - \tfrac{12}{140} = \tfrac{48}{140} = \tfrac{12}{35}$. This is positive, so you should draw, even though the next card is red with probability $\tfrac47$ and a single draw is worth $-\tfrac17$.

> **Solution 8.5**
>
> (a) Induction on $B$. For $B = 1$: $V(1, 1) = \tfrac12 = 1^2/2$. Suppose $V(B - 1, 1) = (B - 1)^2/B$. Drawing at $(B, 1)$ gives
>
> $\dfrac{B}{B + 1}\Big(1 + \dfrac{(B - 1)^2}{B}\Big) + \dfrac{1}{B + 1}\big(-1 + V(B, 0)\big) = \dfrac{B + (B - 1)^2}{B + 1} + \dfrac{B - 1}{B + 1} = \dfrac{B + B^2 - 2B + 1 + B - 1}{B + 1} = \dfrac{B^2}{B + 1}$,
>
> using $V(B, 0) = B$. This is positive, so it is the maximum, and $V(B, 1) = B^2/(B + 1)$. Check: $B = 2, 3, 4$ give $\tfrac43, \tfrac94, \tfrac{16}5$, as in the table.
>
> (b) Induction on $R \ge 2$. Drawing at $(1, R)$ is worth $\frac{1}{R + 1}(1 + V(0, R)) + \frac{R}{R + 1}(-1 + V(1, R - 1)) = \frac{1}{R + 1} + \frac{R}{R + 1}(-1 + V(1, R - 1))$. For $R = 2$, $V(1, 1) = \tfrac12$ gives $\tfrac13 - \tfrac13 = 0$, so $V(1, 2) = 0$. If $V(1, R - 1) = 0$ with $R \ge 3$, drawing is worth $\frac{1 - R}{R + 1} < 0$, so $V(1, R) = 0$.

> **Solution 8.6**
>
> Let $W(n)$ be the value with at most $n$ draws left. $W(0) = 0$. For $n \ge 1$, drawing gives $\tfrac12(1 + W(n - 1)) + \tfrac12(-1 + W(n - 1)) = W(n - 1)$, so $W(n) = \max\{0, W(n - 1)\}$. By induction $W(n) = 0$ for all $n$: the option to quit is worthless and so is the game. With replacement, every future position looks exactly like the present one, so nothing you learn ever makes continuing more or less attractive; there are no good situations to exploit or bad ones to escape. Without replacement, the cards you see change the deck: after many reds the deck is rich in blacks, and you can continue then and quit in bad situations. The option to stop is valuable only when the future can differ from the present in a way you will observe.

> **Solution 8.7**
>
> $V(1) = \tfrac12$, $V(2) = \tfrac58$, $V(3) = \tfrac{89}{128}$, $V(4) = \big(1 + (89/128)^2\big)/2 = \big(1 + \tfrac{7921}{16384}\big)/2 = \tfrac{24305}{32768} = 0.7417$.
>
> Thresholds: at the first meeting (4 left) accept if $x \ge V(3) = 0.6953$; at the second, if $x \ge V(2) = 0.625$; at the third, if $x \ge V(1) = 0.5$; at the fourth accept anyone (threshold 0). The first candidate is accepted with probability $1 - \tfrac{89}{128} = \tfrac{39}{128} = 0.3047$.

> **Solution 8.8**
>
> $V(1) = E[x] = \tfrac13(0 + \tfrac12 + 1) = \tfrac12$. $V(2) = E[\max\{x, \tfrac12\}] = \tfrac13(\tfrac12 + \tfrac12 + 1) = \tfrac23$. $V(3) = \tfrac13(\tfrac23 + \tfrac23 + 1) = \tfrac79$. $V(4) = \tfrac13(\tfrac79 + \tfrac79 + 1) = \tfrac{23}{27}$.
>
> Thresholds: with $t$ left, accept if $x \ge V(t - 1)$. With 2 left the threshold is $\tfrac12$; with 3 left, $\tfrac23$, so only a 1 is accepted; with 4 left, $\tfrac79$, again only a 1. With two left, a candidate at exactly $\tfrac12$ ties the threshold: accepting and passing both give expected $\tfrac12$, so either choice is optimal; the value is the same. The formula $E[\max\{x, v\}]$ already treats the tie correctly.

> **Solution 8.9**
>
> Any rule picks one of the $t$ suitabilities, which is at most their maximum; so every rule's expected payoff is at most $E[\max]$, and so is $V(t)$. For $t$ independent uniforms, $P(\max \le x) = P(\text{all} \le x) = x^t$ for $0 \le x \le 1$. Then $E[\max] = \int_0^1 P(\max > x)\,dx = \int_0^1 (1 - x^t)\,dx = 1 - \frac{1}{t + 1} = \frac{t}{t + 1}$. With Theorem 8.5(c): $(t - 1)/(t + 1) < V(t) \le t/(t + 1)$. Check: $t = 2$: $\tfrac13 < \tfrac58 = 0.625 \le \tfrac23$. $t = 3$: $\tfrac12 < 0.6953 \le 0.75$.

> **Solution 8.10**
>
> (a) Variance of the trinomial exponent: $\tfrac16\hat\sigma^2 + \tfrac23 \cdot 0 + \tfrac16\hat\sigma^2 = \tfrac13\hat\sigma^2$ (mean 0). Setting $\tfrac13\hat\sigma^2 = \sigma^2$ gives $\hat\sigma = \sqrt3\,\sigma = 1.7321 \times 0.16 = 0.2771$. (b) Independent steps add variances: $250\,\sigma_{\text{day}}^2 = \sigma^2$, so $\sigma_{\text{day}} = 0.16/\sqrt{250} = 0.16/15.811 = 0.01012$.

> **Solution 8.11**
>
> Date 1 (one payment of 108 left): up node $108/1.10 = 98.182$, down node $108/1.06 = 101.887$. Non-callable at date 0: $\big(8 + \tfrac12(98.182 + 101.887)\big)/1.08 = (8 + 100.034)/1.08 = 100.032$.
>
> Callable: at date 1, up, continuing (98.182) beats calling; down, continuing costs 101.887 > 100, so call: value 100. At date 0 the continuation is $\big(8 + \tfrac12(98.182 + 100)\big)/1.08 = (8 + 99.091)/1.08 = 99.158 < 100$, so do not call. Callable value 99.158; option value $100.032 - 99.158 = 0.874$.
>
> Notice the non-callable value exceeds 100, yet the issuer does not call at once: he waits to see whether rates fall (then calls) or rise (then keeps the cheap debt).

> **Solution 8.12**
>
> $X = 100 \times 0.06/(1 - 1.06^{-3}) = 37.411$. $B_1 = 106 - 37.411 = 68.589$; $B_2 = 1.06 \times 68.589 - 37.411 = 35.293$; $B_3 = 0$.
>
> Date 2 (one payment left): never-prepay values $37.411/1.08 = 34.640$, $37.411/1.06 = 35.293$, $37.411/1.04 = 35.972$. Optimal: compare with $B_2 = 35.293$: at 8 percent continue (34.640); at 6 percent indifferent ($37.411/1.06 = B_2$ exactly, because $r = M$); at 4 percent prepay: 35.293.
>
> Date 1, up (7 percent): never $\big(37.411 + \tfrac12(34.640 + 35.293)\big)/1.07 = 67.643$; optimal continuation uses the same successors (both $\le B_2$ already), 67.643 < 68.589: continue. Down (5 percent): never $\big(37.411 + \tfrac12(35.293 + 35.972)\big)/1.05 = 69.565$; optimal continuation $\big(37.411 + \tfrac12(35.293 + 35.293)\big)/1.05 = 69.242 > B_1 = 68.589$: prepay, value 68.589.
>
> Date 0: never $\big(37.411 + \tfrac12(67.643 + 69.565)\big)/1.06 = 100.014$; optimal $\big(37.411 + \tfrac12(67.643 + 68.589)\big)/1.06 = 99.554 < 100$, so no prepayment at date 0. The homeowner prepays at date 1 if the rate fell to 5 percent, and at date 2 if it is at 4 percent (a node reachable only through date 1's 5 percent node, where she has already prepaid). The bank lent 100 and the loan is worth 99.554 against an optimal borrower.

> **Solution 8.13**
>
> Write $W_{t,j}$ for the per-dollar value at node $(t, j)$, and $C_{t,j}$ for the continuation $\big[(1 + M) - q_t + q_t\tfrac12(W_{t+1,j+1} + W_{t+1,j})\big]/(1 + r_{t,j})$. Claim: for each $t$, $W_{t,j}$ and $C_{t,j}$ are nonincreasing in $j$. At $t = N - 1$, $q_t = 0$ and $C = (1 + M)/(1 + r_{t,j})$, decreasing in $j$ because $r_{t,j}$ increases with $j$. Suppose $W_{t+1,\cdot}$ is nonincreasing. Then the numerator of $C_{t,j}$ is nonincreasing in $j$ (since $q_t \ge 0$) and positive (since $1 + M - q_t \ge 0$, as $X/B_t \ge 0$, and $W \ge 0$), while the denominator increases; so $C_{t,j}$ decreases in $j$, and $W_{t,j} = \min\{1, C_{t,j}\}$ is nonincreasing. The homeowner prepays where $C_{t,j} \ge 1$ (taking the tie as prepay); since $C$ decreases in $j$, this set is $\{j \le j^\ast(t)\}$: all rates at or below a threshold.

> **Solution 8.14**
>
> (a) Backwards induction: both are 0 at the end. If $V^{\text{opt}} \le V^{\text{never}}$ at date $t + 1$, then the optimal continuation at $s$ has the same formula with smaller successor values, so it is $\le V^{\text{never}}_s$, and $V^{\text{opt}}_s$, the minimum of $B_t$ and that continuation, is also $\le V^{\text{never}}_s$. (b) At $t = N - 1$ only the payment $X$ remains, with $X = (1 + M)B_{N-1}$ (since $B_N = 0$). Continuing costs $X/(1 + r_s) = B_{N-1}(1 + M)/(1 + r_s)$, which exceeds $B_{N-1}$ exactly when $r_s < M$ and equals it when $r_s = M$. Solution 8.12 shows the tie at $r = M = 6\%$.

> **Solution 8.15**
>
> Up-down path: the balance 100 consists of 60 optimal and 40 never; value $60 \times 0.98991 + 40 \times 1.19375 = 59.395 + 47.750 = 107.145$. Down-up path: only the 40 never-prepayers remain, worth $40 \times 1.19375 = 47.750$. Forty percent of the first value is $0.4 \times 107.145 = 42.858$. The burned-out pool is worth $47.750/42.858 = 1.114$ times as much: 11.4 percent more than its share of the balance suggests. The remaining borrowers are a favorable selection.

> **Solution 8.16**
>
> The pool value per 100 is $V^{\text{never}}(1 - \varphi) + V^{\text{opt}}\varphi$; it equals 100 when $\varphi = (V^{\text{never}} - 100)/(V^{\text{never}} - V^{\text{opt}})$. For $M = 7\%$: $\varphi = 9.400/13.850 = 0.679$. For $M = 8\%$: $\varphi = 20.588/21.750 = 0.947$. A higher mortgage rate makes the never-prepayers much more profitable (their value rises from 109.40 to 120.59) and the optimal ones less costly (from 95.55 to 98.84), so the bank can tolerate a larger fraction of optimal borrowers.

> **Solution 8.17**
>
> With $M - \sigma/133 = 0.08 - 0.0015038 = 0.0784962$: at 7 percent, $15 \times 0.0084962 = 0.1274$, so $\psi = 0.2274$; at 5.5 percent, $15 \times 0.0234962 = 0.3524$, so $\psi = 0.4524$; at 3 percent, $15 \times 0.0484962 = 0.7274 > 0.6$, so the cap binds and $\psi = 0.70$.
>
> (a) The function depends only on the current rate (and fixed parameters), so on both paths the 6 percent node of date 2 gets $\psi = 0.3774$ and the same per-dollar value. The agent-based model tracks which types remain: after the down-up path the alert types are gone, so the pool prepays less there and is worth more per dollar (Solution 8.15). (b) As rates fall, the present value of the promised payments rises, but prepayment caps what the lender receives near the remaining balance; the more alert the borrowers, the more firmly the cap binds. So the value curve bends downward at low rates instead of upward, the opposite of a bond's convexity.

## 8.12 Summary

Every problem in this chapter had the same structure: a tree of possible futures, values known at the end, and at some nodes a choice between stopping and continuing. Backward induction solves all of them. Start at the end, compute the value of each node from the values of its successors, and at decision nodes take the best of stopping and continuing. Zermelo used the method to prove that chess has a value; the Bellman equation of optimal stopping is the same idea with chance in place of an opponent.

The examples share a moral the lecturer repeats: options are worth more than intuition says. Being able to quit makes the red and the black worth \$2.62 although every single draw is fair or worse. Being able to wait gets the marriage seeker almost the second-best of 1,000 candidates. Being able to call turns a bond worth 113 into one worth 95.5. Being able to prepay makes a 7 percent mortgage in a 6 percent world a losing loan for the bank. The value always comes from limited downside and open upside.

Real homeowners do not exercise optimally, and valuing mortgages means forecasting their behavior contingently, node by node. Prepayment functions fitted to aggregate data miss favorable selection and burnout. Agent-based models, in which heterogeneous borrowers each solve the stopping problem with their own costs and attention, produce them automatically.

- Default with zero recovery multiplies each backward step by $1 - d_t$; $1 - d_t = (1 + f_{t-1})/(1 + \hat f_{t-1})$ and the spread is approximately $d$.
- Finite games and stopping problems are solved by backward induction (Theorems 8.2 and 8.3); option value is never negative.
- Red and black: $V(B, R) = \max\{0, \frac{B}{B+R}(1 + V(B-1, R)) + \frac{R}{B+R}(-1 + V(B, R-1))\}$, $V(26, 26) = 2.6245$.
- Marriage: accept if $x \ge V(t-1)$, $V(t) = (1 + V(t-1)^2)/2$, and $(t-1)/(t+1) < V(t) \le t/(t+1)$.
- Rate tree: $r_{t,j} = r_0 e^{\sigma(2j - t) + dt}$; a trinomial step with probabilities $\tfrac14, \tfrac12, \tfrac14$ needs $\hat\sigma = \sqrt2\sigma$.
- Callable bond: $V_s = \min\{100, \frac{1}{1 + r_s}[\tfrac12(c + V_{su}) + \tfrac12(c + V_{sd})]\}$; lecture example 113.236 versus 95.529; the call region is a set of low rates that widens as maturity approaches.
- Mortgage: replace 100 by $B_t$; per dollar, $W_s = \min\{1, [(1 + M) - q_t + q_t \bar W]/(1 + r_s)\}$; optimal value never exceeds the balance.
- Prepayment models: aggregate function $\psi_s$ versus agent-based types $(c, a)$; favorable selection, burnout and negative convexity.

## Sources

- Yale ECON 251, *Financial Theory*, Professor John Geanakoplos, Open Yale Courses, [course page](https://oyc.yale.edu/economics/econ-251).
- Lecture 16, "Backward Induction and Optimal Stopping Times": default probabilities as spreads in forward rates, Zermelo, chess and backward induction (Steinitz, Shannon), the red and the black, the optimal marriage problem. [Lecture 16](https://oyc.yale.edu/economics/econ-251/lecture-16).
- Lecture 17, "Callable Bonds and the Mortgage Prepayment Option": the geometric random-walk interest-rate tree, the 9 percent callable bond (113.236 and 95.529), the trinomial comparison (113.230 and 95.142), the fixed-rate amortizing mortgage, the prepayment option and how banks set mortgage rates. [Lecture 17](https://oyc.yale.edu/economics/econ-251/lecture-17).
- Lecture 18, "Modeling Mortgage Prepayments and Valuing Mortgages": value per dollar of remaining balance, the 1986 8 percent pool, contingent forecasts, the prepayment function, the favorable-selection puzzle, the agent-based cost and alertness model, burnout, volatility and negative convexity. [Lecture 18](https://oyc.yale.edu/economics/econ-251/lecture-18). The World Series hedging example at the end of Lecture 18 is treated with dynamic hedging in Chapter 9.
- The course's problem sets are not among the retained materials. Exercise 4 is in the spirit of the small-deck homework that Lecture 16 mentions; all exercises, solutions and numerical examples are the author's and are checked by the chapter's verification script.
- Beyond the course (author's material, marked in the text): the bounds of Proposition 8.4 and Theorem 8.5(b)–(c), the threshold theorems 8.7(b) and Exercise 13, the formal per-dollar agent-based model and the three-type population of Worked example 8.9, the attention-rises-with-incentive variant in the negative-convexity figure, and the burnout path figure.
- Notation for dynamic present value and the remaining balance follows Chapter 5; expectation notation follows Chapter 7.
