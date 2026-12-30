## 4.1 A good project that dies for want of cash

Earlier chapters explained how a bank can fail because its balance sheet is thin, and why banks exist at all: they monitor entrepreneurs whom small investors cannot monitor. This chapter asks a different question. Take a project that is profitable, run by an entrepreneur who works properly if she is given the right incentive, financed by investors and a bank that are perfectly solvent. Can it still die? The answer in the 14.02 lecture notes on liquidity is yes, and the reason is not that the project is bad but that at one particular moment the money is not in the right place.

The idea comes from the work of Jean Tirole on *inside and outside liquidity*, which the course presents in a compact numerical model. A project needs a second injection of cash halfway through its life. Cash raised from private investors turns out to be unavailable at exactly that moment, even though everyone knew at the start that the project was worth doing. A bank can insure against the shortfall, but only if it is itself spread over many projects, and the banks must be *spread in the right way*. When they are not, the government may have to supply the missing liquidity, and then a second problem appears: a government that will always rescue gives banks little reason to protect themselves.

Four ideas build on one another in this chapter.

- A **liquidity shock** is a need for cash that arrives before the project's revenue does. It makes a project that is worth finishing impossible to finish, unless someone has promised the cash in advance.
- **Inside liquidity** is cash that private market participants can supply to one another. **Outside liquidity** is cash supplied by the government, which can borrow against the tax payments of all citizens.
- A bank that sells **credit lines** (committed promises to lend) can supply inside liquidity, but only if the shocks it must cover cancel out across its borrowers. That is **diversification**, and what matters is not only that there is enough liquidity in total but that it is *dispatched* to the firm that needs it.
- A promise that is optimal to make today may not be optimal to keep tomorrow. This **time inconsistency** is why the bank must commit in advance, and it is also why a government cannot credibly promise not to rescue banks. That is the case for regulation and supervision.

Everything is done with a few numbers: a project that costs 10 and an overrun of 20. Do not be fooled by the size of the numbers. Each step of the algebra, done once with these values, is repeated with letters so that you can see which parts are specific to the example.

> **Key idea: liquidity is not solvency**
>
> A firm or bank is *insolvent* when what it owns is worth less than what it owes. It is *illiquid* when it cannot raise cash at a given moment even though what it owns is worth more than what it owes. The model of this chapter is a model of illiquidity: the projects are valuable, and they are still abandoned. (This is also the lesson of the Diamond and Dybvig bank-run model that the course tests in Exam 1: a bank can have a liquidity problem without being insolvent.)

## 4.2 The model: three dates, one overrun

Time has three dates, $t = 0, 1, 2$. The interest rate between consecutive dates is zero, so one unit of cash today is worth one unit tomorrow. A zero interest rate keeps the arithmetic clean. It also means that the "alternative" for any investor is simply to keep the money, earning nothing.

**Date 0.** An entrepreneur starts a project whose initial cost is $I = 10$. She contributes her own net worth $A = 8$ and borrows the remaining $I - A = 2$ from small investors.

**Date 1.** With probability $q = 1/2$ there is a cost overrun, which the course calls a *liquidity shock*: an extra amount $X = 20$ must be paid immediately to keep the project alive. If it is not paid the project is *liquidated* (abandoned) and yields nothing. With probability $1 - q = 1/2$ there is no overrun and nothing more must be paid.

**Date 2.** A project that has been kept alive and that the entrepreneur has run with proper effort produces revenue $R = 30$. This revenue is shared between the entrepreneur and the investors.

> **Notation for this chapter**
>
> $I$ is the initial cost, $A$ the entrepreneur's own contribution, $q$ the probability of an overrun, $X$ the size of the overrun, $R$ the revenue at date 2, $R_E$ the share of $R$ that the entrepreneur must keep for her incentives, and $P = R - R_E$ the **pledgeable income**. The baseline numbers are $I = 10$, $A = 8$, $q = 1/2$, $X = 20$, $R = 30$, $R_E = 18$, hence $P = 12$.

The following picture shows the three dates with the cash that moves at each.

<!-- visual:f4-1 -->

Read the figure from left to right. At date 0 the project absorbs 10, of which 8 is the entrepreneur's own money. At date 1 the tree splits into two equally likely branches: the lower branch, with no overrun, needs nothing more, while the upper branch demands 20 at once. At date 2 every surviving branch pays 30. Notice that the revenue is the same in both states of the world: the overrun makes the project more expensive, but it does not make it less productive once it is finished.

### Is the project worth doing at all?

An outsider with unlimited cash would decide by comparing expected outlays with expected revenue. The expected total outlay is the initial 10 plus the overrun, which occurs half the time:

$$
I + qX = 10 + \tfrac12\cdot 20 = 20 .
$$

If the project is always completed, the expected revenue is 30, so the expected net surplus is $30 - 20 = 10$. Compare this with the policy "start the project, but abandon it whenever there is an overrun". The outlay is only 10, the revenue arrives only half the time, so the surplus is $\tfrac12\cdot 30 - 10 = 5$. The ability to keep the project alive when an overrun hits is therefore worth 5 per project in expectation, and any arrangement that leads to abandonment wastes it.

The decision to complete the project after an overrun is also right *at date 1* alone. At that date the initial 10 is already spent and cannot be recovered. Paying 20 buys a revenue of 30, a gain of 10. So the overrun project is worth completing both ex ante and ex post, and the interesting question is why nobody will pay for it.

## 4.3 Pledgeable income, and why "finance as you go" fails

### What can be promised

Chapter 2 showed that the entrepreneur's effort cannot be observed, and so she must keep enough of the revenue to make working better than shirking. Here the course simply takes the result of the Holmström and Tirole model: the entrepreneur must keep $R_E = 18$ of the 30, and "18 is the amount that solves the incentive problem". What is left over is the amount she can honestly promise to outsiders, the **pledgeable income**:

$$
P = R - R_E = 30 - 18 = 12 .
$$

Define the word precisely: pledgeable income is the largest sum that can be promised to outside investors in the event of success without destroying the entrepreneur's incentive to work. If she promised them more, she would keep less than 18, investors would understand that she would not work hard, and they would reduce what they are willing to pay.

### Why the project can be financed at date 0

Suppose investors had to fund everything outside the entrepreneur, including overruns. At date 0 they expect to put in $I - A = 2$ for sure and an additional 20 half the time, so their expected contribution is

$$
(I - A) + qX = 2 + \tfrac12\cdot 20 = 12 .
$$

Because there are many competing investors and the interest rate is zero, 12 is all they need to be promised, and $P = 12$ is exactly that. At date 0 the project is financeable, if only just: expected contributions equal pledgeable income. The condition for this is

$$
P \;\ge\; (I - A) + qX . \tag{4.1}
$$

We shall meet (4.1) again, because it is also the condition under which the whole credit-line scheme of Section 4.4 works.

### Why it fails at date 1

Now move to date 1 and suppose the overrun has occurred. The entrepreneur asks the investors to put in 20. What is on offer? At most $P = 12$ at date 2, because that is all she can promise without wrecking her incentive. So an investor is asked to put in 20 in order to receive at most 12.

$$
\text{contribution } 20 \;>\; \text{best possible repayment } 12 .
$$

At date 0 the investors accepted the same deal because they were compensated for the possible overrun by the *other* state of the world, the one in which they received 12 and paid nothing more. At date 1 that other state no longer exists: the coin has landed on overrun, and the 8 shortfall is a pure loss. A reasonable investor refuses. The project, which is worth 10 more alive than dead, is abandoned.

<!-- visual:f4-2 -->

The bar chart on the left of the figure shows what the entrepreneur needs (20) against what she can pledge (12). The gap of 8 is what no private investor will fund. The panel on the right shows the one idea that an economist might try next, and why it fails.

### Seniority does not help

Perhaps the obvious fix is to bring in *new* investors and promise them priority over the old ones, so that the new money is safe. The course considers this and rejects it. Let us check it with numbers. Suppose the entrepreneur promises the new investors the entire pledgeable income of 12 and tells the old investors they get nothing. A new investor puts in 20 and is repaid at most 12. The old investors have been paid zero. There is not another unit of promisable income anywhere, so the new investor still loses 8. Making the new claim senior moves value between investors; it does not create any. The size of the pledge is limited by the entrepreneur's incentives, and seniority leaves that limit untouched.

> **Worked example 4.1: the arithmetic of a failed refinancing**
>
> Use $I = 10$, $A = 8$, $q = 1/2$, $X = 20$, $R = 30$, $R_E = 18$.
>
> Date 0: investors expect to contribute $2 + \tfrac12\cdot 20 = 12$; they are promised $P = 30 - 18 = 12$. Feasible with equality.
>
> Date 1, overrun: the needed contribution is 20; the largest promise is 12; the shortfall is $20 - 12 = 8$.
>
> Date 1 with seniority: new investors promised all of 12 and old investors 0; the shortfall is still $20 - 12 = 8$.
>
> Consequence: with probability one half the project is abandoned although continuing is worth $30 - 20 = 10$ at date 1. The expected loss of surplus is $\tfrac12 \cdot 10 = 5$, which is precisely the 10 - 5 gap computed in Section 4.2.

> **Warning: what the model assumes**
>
> The conclusion depends on the assumption that the entrepreneur cannot pledge more than 12. If revenue could be pledged in full, investors would simply put up 20 at date 1 against a claim of 30. The model's insight is that moral hazard limits the pledge, and a limited pledge limits the amount that can be raised *after* the uncertainty is resolved, even though it was enough *before*. It is a model of private finance with a tight incentive constraint, not a claim that every refinancing fails.

## 4.4 Insuring against the shock: the committed credit line

### The idea

If the trouble is that investors will not fund the overrun at date 1, then the cure is to arrange the funding at date 0, before the coin is tossed, from a party who is *contractually bound* to provide it. A **credit line** (also called a *liquidity facility* or *commitment*) is exactly that: at date 0 the bank signs a contract that says "if you need 20 at date 1, I will lend it to you, and the bank cannot back out". In exchange, the entrepreneur pays a fee.

The word to notice is *senior*. When the bank lends 20 at date 1, it becomes the first creditor to be repaid at date 2. From the pledgeable income of 12 it takes everything. The old investors get nothing in that state of the world.

### What the fee must be

The bank is competitive, so it must break even. At date 0 it collects the fee $f$. At date 1 it pays out 20 with probability $q$, and in that case it receives $P = 12$ at date 2. If there is no overrun it pays and receives nothing more. Zero expected profit means

$$
f - qX + qP = 0 \quad\Longrightarrow\quad f = q\,(X - P) .
$$

For the baseline: $f = \tfrac12 (20 - 12) = 4$. As a check, $4 - \tfrac12\cdot 20 + \tfrac12 \cdot 12 = 4 - 10 + 6 = 0$. The fee is the expected loss the bank suffers on the loan it makes, and the loss per overrun is the gap $X - P = 8$, the very same 8 that private investors refused to cover.

### What the investors must now put in

The fee has to be paid out of someone's pocket at date 0, and the entrepreneur has already put in all her wealth. So the investors put in the fee as well: they contribute $(I - A) + f = 2 + 4 = 6$. What do they get in return? If there is no overrun (probability $1 - q$) they receive $P = 12$; if there is an overrun the bank is senior and they receive nothing. Their expected return is $(1 - q)P = \tfrac12\cdot 12 = 6$, equal to their contribution, so they agree.

The books at date 0 balance: the project costs 10 and the fee is 4, total 14, financed by the entrepreneur's 8 and the investors' 6.

> **Worked example 4.2: the credit line with a fee**
>
> Baseline parameters. Fee: $f = q(X - P) = \tfrac12\cdot 8 = 4$.
>
> Bank: $4 - \tfrac12\cdot 20 + \tfrac12\cdot 12 = 0$.
>
> Investors: put in $2 + 4 = 6$, expect $\tfrac12\cdot 12 = 6$.
>
> Entrepreneur: puts in 8 and receives 18 in both states of the world (the project is never abandoned), so her expected payoff is 18. Without the line it would be received only half the time: $\tfrac12 \cdot 18 = 9$.
>
> Total expected surplus: $30 - 10 - \tfrac12\cdot 20 = 10$, compared with 5 when overruns lead to abandonment.

### The general condition

Let us redo the calculation with letters, since the result is more general than it looks. The bank breaks even when $f = q(X - P)$. Investors accept when their expected return covers their contribution:

$$
(1 - q)P \;\ge\; (I - A) + f = (I - A) + q(X - P) .
$$

(Throughout this section we assume $X > P$, the case in which private investors cannot refinance the overrun. If $X \le P$ the fee $q(X-P)$ would be negative and no credit line is needed.) Move all terms with $P$ to the left: $(1 - q)P + qP \ge (I - A) + qX$, that is

$$
P \;\ge\; (I - A) + qX ,
$$

which is exactly (4.1). The credit line is feasible if and only if the project would have been feasible had the investors themselves been obliged to fund overruns, which is exactly the condition of date 0 in Section 4.3. There is nothing contradictory in this. The credit line does not make the project richer; it converts a promise that was impossible to keep at date 1 into one that is enforceable. Its role is purely one of *commitment*.

Check the baseline: $P = 12$ against $(I - A) + qX = 2 + 10 = 12$, equality again. This is no accident. The numbers have been chosen, as many textbook numbers are, so that the condition is exactly tight. Changing the overrun probability from 1/2 to anything larger makes the project infeasible even with a credit line (Exercise 6 asks for the details).

### Paying the bank in shares instead of a fee

There is a second way to pay the bank, and the course gives the numbers. Instead of a fee the firm gives the bank *free shares*. The firm issues new shares so that its total capital becomes 6, of which 4 (two thirds) is held by the bank and 2 (one third) by the original investors who put in 2. Check each party's expected return, computed at date 0:

- Investors, who pay 2 and hold one third of the shares, get one third of 12 when there is no overrun, nothing in the overrun state: $\tfrac12\cdot\tfrac13\cdot 12 + \tfrac12\cdot 0 = 2$. They break even.
- The bank pays nothing for its shares. If there is no overrun it receives two thirds of 12, which is 8. If there is an overrun it pays 20 and, being senior, takes the whole of 12. Hence $\tfrac12\cdot 8 + \tfrac12(12 - 20) = 4 - 4 = 0$. The bank also breaks even.

The two payment methods are economically equivalent in this model: in both the investors and bank end up with zero expected profit and the entrepreneur gets 18. The difference lies in who has to find cash at date 0. With a fee, the investors have to contribute 6; with shares they contribute only 2. This is the idea behind a multiple-choice question in the course's 2014 Exam 1: a firm may want to give free equity to a bank because that way *investors need not finance the credit line*.

> **Key idea: a credit line is liquidity insurance**
>
> The entrepreneur buys insurance against the overrun. The premium is the fee (or the shares). The insurer is the bank, which promises to supply the cash, and the policy pays out the same way every time because the bank has signed a contract. A credit line works only if the insurer can in fact pay when it must. Who pays the insurer is the topic of Section 4.6.

## 4.5 Time inconsistency: why the promise must be made at date 0

The credit line has an odd feature. At date 1, after the overrun has happened, the bank pays 20 and receives only 12. It makes a loss of 8. The fee it collected is already in its pocket, and it is irrelevant to the decision at date 1: this is what economists call a **sunk** amount. If the bank could decide freely at date 1, it would refuse to lend.

That is the textbook case of **time inconsistency**: a plan that is optimal at one date (date 0, when the commitment earns the fee and avoids the abandonment) is no longer optimal at a later date (date 1, when only the loss remains). The course puts it simply: financing the overrun at date 1 is a money-losing operation, so the bank would not be willing to do it unless it is bound by a contract. Hence the credit line must be arranged at date 0, and the bank must be unable to renege.

Compare the cases:

| | At date 0 (before the shock) | At date 1 (after an overrun) |
|---|---|---|
| Bank's view of the line | zero expected profit, fine | loses 8 if it lends |
| Private investors' view | break-even, fine | would lose 8 if they lend |
| Entrepreneur's view | wants the project to survive | wants the project to survive |
| What the bank would choose freely | to sign | to refuse |

The table shows that nothing about the *economics* has changed between the dates, only the information. The commitment device, a binding contract, is what protects the entrepreneur from the bank's own later wishes.

### The same structure in monetary policy

The course meets exactly the same logic in its note on *time inconsistency and the inflation bias*. There a central bank announces zero inflation, workers believe it and set wages accordingly, and then the central bank is tempted to surprise them with positive inflation, because once expectations are set it is stuck with them. The note computes three outcomes. In the *discretionary* solution $D$ the central bank picks inflation after expectations are set and so surprises the private sector; it has the smallest loss, but it is not an equilibrium because the private sector is fooled. In the *commitment* solution $C$ inflation stays at zero, with loss $L_C$. In the *rational-expectations* solution $RE$ the private sector anticipates the central bank's temptation and expects the inflation it will in fact choose. The ordering of losses is $L_{RE} > L_C > L_D$, and the only equilibrium without commitment is $RE$, which is worse than $C$. So commitment beats the equilibrium, but is attainable *only if the central bank is able to bind itself*, because once expectations are set it gains by deviating. The note observes that this is a kind of prisoner's dilemma. The note's remedy is institutional: tie the central bank's hands. In this chapter's model the credit-line contract is the tool that binds the bank. In Section 4.9 we meet the same structure once more, with the government in the role of the central bank.

The remaining sections ask where the bank gets the 20, and what happens when it does not have it.

## 4.6 Where does the bank find the 20? Diversification

### The problem

A bank that sells one credit line of 20 to one firm is taking a bet: with probability one half it must pay out 20, with probability one half it pays out nothing. If it can only spend what it has earned from that one firm, the bet is lost in the bad state. The bank therefore needs a *source* of cash for the date-1 payout. The course's answer is that the bank sells credit lines to many firms whose overruns are **uncorrelated**: whether one firm has an overrun tells you nothing about whether another does. Then the overruns cancel out in the aggregate, like the heads and tails of many coin tosses.

The setting is: a large number of firms, normalised to a total mass of 1; each faces an overrun with probability $q = 1/2$ independently; so exactly half of them, a mass of $1/2$, need liquidity at date 1, and there is no *aggregate* shock. The bank (a single bank in this first example) sells a credit line to each firm.

### Paying the bank in shares of every firm

Suppose the bank is paid in shares, as in Section 4.4: at date 0 it receives a fraction $s$ of the shares of every firm in return for its promise. We can find $s$ by writing the bank's break-even condition. The bank's date-2 receipts, per firm, are $P$ if the firm had an overrun (it is senior and takes everything) and $sP$ if not (it shares the pledgeable income with the small investors). Its date-1 payment is $X$ per firm that has an overrun. Expected over the many firms:

$$
\underbrace{q\,P + (1 - q)\,s\,P}_{\text{value of the bank's shares}} \;-\; \underbrace{q\,X}_{\text{liquidity it must pay out}} = 0 .
$$

Solve for $s$:

$$
s = \frac{q\,(X - P)}{(1 - q)\,P} . \tag{4.2}
$$

With the baseline numbers, $s = \dfrac{\tfrac12\cdot 8}{\tfrac12\cdot 12} = \dfrac{4}{6} = \dfrac23$, the two thirds of the shares quoted in the course. Check by plugging back in: $\tfrac12\cdot 12 + \tfrac12\cdot\tfrac23\cdot 12 = 6 + 4 = 10$ and $qX = \tfrac12\cdot 20 = 10$. The two sides are equal, as they must be.

The first term of the equation is the *value of the bank's portfolio*. That portfolio is worth 10: 6 from the firms with a liquidity shock, 4 from the firms without. The course's presentation takes this as follows: by selling its entire portfolio, the bank raises 10 at date 1, which is just enough to pay 20 to each firm of the half that needs it, since $\tfrac12\cdot 20 = 10$.

> **Worked example 4.3: one diversified bank**
>
> A mass 1 of firms, each as in the baseline. The bank holds two thirds of every firm.
>
> Firms with an overrun (mass $1/2$): bank claim $P = 12$ each, worth $\tfrac12\cdot 12 = 6$ in total.
>
> Firms without (mass $1/2$): bank claim $\tfrac23\cdot 12 = 8$ each, worth $\tfrac12\cdot 8 = 4$ in total.
>
> Portfolio value: $6 + 4 = 10$.
>
> Cash to pay out: $\tfrac12\cdot 20 = 10$.
>
> The bank can pay every firm that needs it. Small investors in firms with an overrun get nothing; in firms without one they receive one third of 12, which is 4, with expected value $\tfrac12\cdot 4 = 2$ as required.

> **Warning: a simplification the course makes**
>
> The calculation assumes that "a market exists in which the bank can sell its entire portfolio" at the stated values. The notes say so explicitly. It means that outsiders with cash will buy claims on the firms at their fair value even in the bad state. Notice that the *total* cash in the economy is not an issue here, since the overruns of half the firms are financed by the claims on the other half; what is assumed is only that the buyers are there. If the buyers were also short of cash, we would be asking the same question again one level up.

### Why law-of-large-numbers is not a free lunch

The argument "half of the firms need cash, half do not" holds exactly only with a continuum of firms. A real bank has a finite number $n$ of borrowers, and the number $K$ of firms with an overrun is random. The following derivation is **beyond the course**, but it explains why the bank's problem is serious even before correlation enters.

At date 1 the portfolio of a bank with $n$ firms, of which $K$ have overruns, is worth $KP + (n - K)\,sP = 12K + 8(n - K) = 8n + 4K$. The bank must pay $20K$. It can pay if and only if

$$
8n + 4K \ge 20K \quad\Longleftrightarrow\quad K \le \frac{n}{2} .
$$

So the bank is solvent exactly when at most half of its firms have an overrun. With $n = 10$ and $q = 1/2$ the number $K$ has a binomial distribution and $\Pr(K \le 5) = 638/1024 \approx 0.623$. For $n = 100$ the probability is about 0.540, and for $n = 1000$ about 0.513, and it tends to one half, not to one, as $n$ grows. The reason is that the fee has been set so that the bank *exactly* breaks even on average, with no cushion. In half the cases the realised overruns are slightly above average and the bank is slightly short, however many firms it has. A real bank would keep a buffer of cash or capital: a buffer $\rho$ changes the condition to $K \le (8n + \rho)/16$. With $n = 8$ and $\rho = 16$ the bank survives when $K \le 5$, which has probability $219/256 \approx 0.855$, against $163/256 \approx 0.637$ for $\rho = 0$.

The moral is that diversification *reduces* the shortfall, relative to the size of the portfolio, to something a buffer can absorb: the number $K$ typically differs from $n/2$ by about $\sqrt n/2$, so the buffer must grow in proportion to $\sqrt n$ (a fixed buffer does not push the probability towards one as $n$ grows). It is a matter of degree except in the idealised continuum. Capital requirements, which a supervisor can impose, are the practical counterpart of $\rho$.

<!-- visual:i4-1 -->

The first interactive lets you vary the parameters of the credit-line contract and see whether the project is financeable, how big the fee must be, and what share the bank would need to hold. Start from the baseline and push the overrun probability above one half: notice that the feasibility test of equation (4.1) fails and that no fee can rescue the project. Then lower the overrun size $X$ below the pledgeable income $P$ and observe that the credit line becomes unnecessary: investors can refinance by themselves.

<!-- visual:i4-2 -->

The second interactive isolates the diversification calculation. Pick the number of firms $n$ in the bank's portfolio and the number $K$ that have an overrun, and compare the portfolio value with the cash needed. The probability panel gives the chance that the bank is solvent. Notice how a buffer moves the threshold and how the probability decreases as the buffer shrinks.

## 4.7 Inside liquidity must be dispatched: the two-bank example

### The question of the lecture

The course asks two questions about liquidity. Is inside liquidity *sufficient*, or must outside liquidity be added to prevent abandonment? And, even if it is sufficient in total, is it *dispatched* to the firms that need it? Section 4.6 answered the first for a perfectly diversified bank: yes, enough. The second question exposes the weakness.

### Two banks, each lending to one firm

Keep the baseline but change who lends to whom. There are two firms and two banks. Each bank sells a credit line of 20 to one firm only, charging the fee 4. Suppose that exactly one firm has an overrun and the other does not. There is no aggregate shock: one firm needs liquidity, one does not. Now compare the two banks.

- The bank whose firm has the overrun receives its fee of 4, pays 20 and receives the pledgeable income 12 at date 2. Net: $4 - 20 + 12 = -8 + 4 = -4$, a loss of 4.
- The bank whose firm has no overrun receives its fee of 4 and pays nothing: a profit of 4.

Total profit of the two banks together: $-4 + 4 = 0$. In the aggregate there is exactly enough: the profit of the lucky bank is the loss of the unlucky one. Yet the unlucky firm is in trouble, as the next calculation, which is **beyond the course**, shows.

<!-- visual:f4-3 -->

What the figure shows. On the left, a single bank holds claims on many firms; the two flows of cash it needs to move (the payment of 20 to the firm in difficulty and the receipt of fees and claims from the other firms) are inside one balance sheet, and the bank sees them as one number, 10 net. On the right, two banks each hold one firm. The unlucky bank has on its books only its own fee 4 and its claim 12, so at date 1 it can assemble at most $4 + 12 = 16$ (assuming it can borrow no more than the 12 it will receive), against a need of 20. The shortfall, $20 - 16 = 4$, is exactly the profit sitting in the other bank. The money is there. It is just in the wrong place.

> **Worked example 4.4: dispatching, in numbers**
>
> Two firms, two banks, baseline credit lines. Firm 1 has an overrun.
>
> Bank 1: cash at date 1: fee 4. Claim at date 2: 12, which can be sold or borrowed against up to 12. Available: $4 + 12 = 16$. Needed: 20. Shortfall: 4.
>
> Bank 2: holds the fee 4 and owes nothing.
>
> Aggregate: $4 + 4 + 12 = 20$, which equals the need. The aggregate is sufficient, the individual position is not.
>
> The transfer that would save the project is 4, from bank 2 to bank 1. Bank 2 has no reason to make it: the transfer is a pure gift, and bank 2 has no contract with firm 1.

The course states the conclusion in one sentence: there is enough liquidity in the aggregate, but it is not dispatched to the firm that needs it, because the bank that makes a profit has no incentive to give it up so that the other bank can honour its committed credit line. This is the reasoning behind a true-or-false question in the 2012 Exam 1, which proposes that "provided there is enough liquidity in the economy, the market will always allocate it to the firms that face an unexpected liquidity shortage", and whose official solution is that this is false: ex post, banks may not have the right incentive to provide the liquidity to those who need it. The second ingredient, again, is the time-inconsistency of Section 4.5. The transfer from bank 2 to bank 1 is something both banks would have agreed to *before* knowing which firm would be unlucky; after the coin has landed, the winner declines.

> **Warning: what the example does not say**
>
> The course does not discuss whether the banks could write a binding agreement at date 0 to pool their losses. If they could, they would be doing in contract form what the single diversified bank of Section 4.6 does inside one balance sheet. Because the course's argument is that ex-post incentives can fail, the natural reading is that such pooling is not something one can rely on, and the "perfect diversification" of the next section is the clean version of the pooling. The case that banks hold *similar* exposures and so are all short at once is a different failure, an aggregate shock, which the course treats with other models in later chapters.

### Diversification is a property of each bank

The lesson is precise. It is not enough that the *economy* contains offsetting risks. Each bank must be itself diversified, otherwise the offset is invisible to the contracts. In the one-bank example the shocks cancel out inside the bank, which is therefore "perfectly diversified". In the two-bank example each bank is fully exposed to the idiosyncratic shock of a single firm. Supervision enters here: only an outsider with the authority to look at each bank's book can check whether the bank's exposures really cancel. A look at the course's slides on securitisation drives the point home: they warn that securitisation gave banks the *illusion* of diversification, and that diversification is "a wonderful idea, provided it is done right".

## 4.8 Outside liquidity: why the government can provide what the market cannot

If banks are not perfectly diversified, firms with an overrun may be shut down in an economy that, as a whole, has enough liquidity. The course gives the government two ways to deal with this.

1. **Regulation toward perfect diversification.** Make sure that every bank is perfectly diversified, so that none is exposed to idiosyncratic shocks. The course calls this the superior, though probably unrealistic, solution.
2. **Outside liquidity.** If regulation fails to achieve perfect diversification, the government can step in to supply liquidity to the firms to which it was not dispatched.

### Why the government can do what the private sector cannot

The second solution seems paradoxical, since we showed in Section 4.3 that no private investor can fund the date-1 overrun. Why can the government? The notes' answer is one sentence. The government can raise funds at date 1 by taxing citizens and promising to pay them back at date 2.

Look at where the difference comes from. A private lender of 20 can be repaid only out of the project's pledgeable income, 12, a limit imposed by the entrepreneur's incentive. The government's claim is on something much larger: the tax capacity of *all* citizens. Its ability to repay does not depend on this one project. This is the sense of the phrase in the notes that outside liquidity is liquidity provided by the government "through its ability to borrow against future tax revenues".

> **Worked example 4.5: the government rescues the unlucky firm**
>
> Take firm 1 of Worked example 4.4, and suppose the government finances the whole overrun of 20 (it could also pay only the shortfall of 4; the whole sum makes the arithmetic cleaner).
>
> Date 1: citizens lend 20 to the government, which is promised repayment of 20 at date 2 (interest is zero). The government pays the 20 to the firm.
>
> Date 2: the project pays 30. The government, as the senior creditor, takes the pledgeable income of 12, and the entrepreneur keeps 18. The government owes citizens 20 and has received 12, so the other 8 must come from taxes.
>
> Real surplus created at date 1: revenue 30 minus the extra cost 20, which is 10. Distribution: entrepreneur gains 18, taxpayers lose 8, and $18 - 8 = 10$, the real surplus.

The example shows two things. First, the rescue creates 10 of real value, which is why it can be worth doing. Second, it also transfers 8 from taxpayers to the entrepreneur, and it needs the tax system to do so. An exam question in the course reminds the reader to be careful: of four statements about Tirole's paper, the one flagged as *not* true is "The paper explains why bailing out a bank always implies a loss to the government". The key is that the paper does not claim this; the source does not say more. A reasonable reading of our numbers is that the size of the loss depends on how much of the project's surplus the government can recover. If it could tax back the entrepreneur's gain without destroying her incentive, it would break even; in our example the entrepreneur's 18 is exactly what her incentives require, so the government's 8 is a true transfer. The claim that outside liquidity is *feasible* is therefore not the claim that it is *free*.

> **Warning: limits of outside liquidity**
>
> The notes treat taxation as a way to raise funds and give no further account of it. In reality taxes distort behaviour, governments face borrowing limits, and the political process decides who is rescued. All of these limit outside liquidity, and the next section shows that the central fact, that the government *will* step in, has a cost of its own.

## 4.9 Time inconsistency of bailouts, and the case for supervision

### Two commitment problems, one lesson

Section 4.5 identified a commitment problem *inside* the contract: the bank would not lend at date 1 unless bound. Now consider the commitment problem of the *government*. The government has two ways to prevent liquidations: regulate banks into perfect diversification, or provide outside liquidity afterwards. The second one is always available as a last resort, and that fact is what makes the first one necessary.

Here is the argument in words. Suppose banks believe that the government will always rescue firms that run short. Then a bank has less reason to bear the cost of diversifying, since diversification is costly and rescue is free to the bank. The government would prefer, *before* the shock, that banks diversify, since then no rescue is ever needed. But *after* a shock, with an unlucky firm about to be liquidated, rescuing it is the best thing to do. Anticipating this, banks do not diversify. The government's best announcement ("we shall not bail anyone out") is not credible, because it is not the best thing to do when the time comes.

The course states the elements of this story separately: the government may have to step in, and ex post banks may lack the incentive to pass liquidity on. The step of putting them together as a game between government and banks is **beyond the course**. I present it as a small illustration, with made-up numbers, of why the lecture's two policy options appear in the order they do. It is not a result of the course.

### A stylised game (beyond the course)

Keep the baseline project. Expected surplus per firm is 10 if every overrun is financed, and 5 if overruns lead to liquidation (Section 4.2). Add three ingredients.

- **Cost of diversification.** A bank that diversifies perfectly bears a cost $k = 1$ per firm, because it has to turn down concentrated business.
- **Franchise loss.** A bank that is concentrated and cannot honour a credit line loses a franchise value $F = 3$ in the bad state (half the time), unless it is rescued.
- **Distortion of taxes.** Each unit of public money costs $\lambda = 0.5$ of extra waste, since taxes distort behaviour. A rescue of a firm with an overrun, as in Worked example 4.5, costs the government 8 per rescued firm.

The three possible outcomes per firm, measured as expected welfare (surplus minus waste minus real costs):

$$
\begin{aligned}
\text{banks diversify:}\quad & W_D = 10 - k = 9 ,\\
\text{banks concentrate, government rescues:}\quad & W_{C,\text{rescue}} = 10 - q\cdot 8\cdot\lambda = 10 - 2 = 8 ,\\
\text{banks concentrate, no rescue:}\quad & W_{C,\text{none}} = 5 - qF = 5 - 1.5 = 3.5 .
\end{aligned}
$$

Now play it backwards, as a game theorist would.

1. **Last stage.** If banks have concentrated and the overrun comes, the government compares 8 with 3.5 and rescues. Rescue is the best response, however loudly it announced the opposite.
2. **First stage.** A bank that expects rescue has expected cost 0 from concentrating (the franchise is saved) and cost $k = 1$ from diversifying. It concentrates.
3. **Outcome.** Concentration and rescue, with welfare 8.

Compare with what the government could achieve if it were able to commit to "no rescue". A bank would then compare $-qF = -1.5$ from concentrating with $-k = -1$ from diversifying, and it would diversify. Welfare would be 9, since no rescue is ever needed. The difference $9 - 8 = 1$ is the cost of the government's inability to commit.

<!-- visual:f4-4 -->

The figure shows the three outcomes as bars next to the bank's incentive in each case. Notice that the best outcome is not reached by any pure rescue policy, and that the second-best outcome in the figure is exactly where rational players end up.

### Why this motivates regulation and supervision

If the government cannot credibly say "no rescue", it can do the next best thing: *remove the choice* by regulation. A rule that says banks must be diversified, with a supervisor who checks the books, does not rely on a promise to be tough ex post. It changes what banks can do ex ante. This is the logic behind the course's ranking of the two options: regulation to ensure perfect diversification is the superior solution, since with perfectly diversified banks no firm is stranded and no rescue is needed. It is "probably unrealistic" because supervisors cannot see everything, and because a bank's exposures change faster than inspections.

That is why the second option, outside liquidity, remains as the backstop, and why its mere existence is a reason to supervise. A supervisor addresses the question of the previous section, whether each bank's exposures cancel out in its own balance sheet, and does so *before* any shock.

> **Key idea: the structure of the argument**
>
> 1. Private (inside) liquidity can be enough in total yet fail to reach the firm that needs it, if banks are not each perfectly diversified.
> 2. The government can supply outside liquidity because it can tax, but it cannot credibly promise not to.
> 3. Anticipated rescue weakens the banks' incentive to diversify.
> 4. Regulation and supervision, which act before the shock, are therefore the first line of defence, and outside liquidity the second.

### When does the time-inconsistency window exist?

The numbers of the game can be varied. A rescue is the best response at the last stage if $10 - 4\lambda > 5 - F/2$; with $F = 3$ this means $\lambda < 1.625$. A bank diversifies under a credible no-rescue promise if $F/2 > k$. Committing is better for society than rescuing if $10 - k > 10 - 4\lambda$, that is $k < 4\lambda$, so that with $k = 1$ the condition is $\lambda > 0.25$. For $0.25 < \lambda < 1.625$ the government *wants* to commit and cannot: this is the window of time inconsistency. Outside the window, if taxes are costless ($\lambda$ near 0) the rescue is harmless and the bank's incentive problem is minor; if taxes are very costly ($\lambda > 1.625$), rescue is not worth doing even ex post and the threat is credible. Exercise 10 asks for the same calculation with another set of numbers.

> **Warning: how much weight this section can bear**
>
> The game is an illustration of the structure of the argument, with invented numbers. It omits many things that matter in practice: banks' risk-taking, depositors, the form of the rescue, and the possibility that diversification is *impossible* when shocks are aggregate. The reading of the lecture that it supports is limited to this: an ex-post rescue and an ex-ante incentive to avoid needing one pull in different directions, which is the same shape as the commitment problems of Section 4.5.

## 4.10 Exercises

1. **(Concept)** True, false or uncertain, with a short explanation: "Provided there is enough liquidity in the economy, the market will always allocate it to the firms that face an unexpected liquidity shortage." (Adapted from the 2012 Exam 1.) Use the two-bank example of Section 4.7.
2. **(Computation)** A project has cost $I = 12$, entrepreneur's contribution $A = 8$, revenue $R = 30$ of which the entrepreneur must keep $R_E = 20$. With probability $q = 1/4$ an overrun of $X = 24$ occurs at date 1. (a) Find the pledgeable income and check condition (4.1). (b) Show that private investors alone cannot refinance the overrun. (c) Find the credit-line fee, the investors' date-0 contribution, and verify that bank and investors break even. (d) Compute the expected surplus with and without the credit line.
3. **(Proof)** Prove that a credit line with a break-even fee exists and is accepted by break-even investors if and only if $P \ge (I - A) + qX$. Then check it for Exercise 2.
4. **(Computation)** Two firms and two banks, each bank sells one credit line. The parameters are $I - A = 2$, $q = 1/2$, $X = 16$, $P = 10$. (a) Check (4.1), and find the fee and the investors' contribution. (b) Exactly one firm has an overrun. Find each bank's profit. (c) Assume a bank can raise at date 1 only its fee plus the 10 it will receive. Find the shortfall and compare it with the other bank's profit. (d) Find the share $s$ a single diversified bank would hold, and verify the portfolio covers the payout.
5. **(Concept)** Explain, without algebra, why the government can finance a date-1 overrun that no private investor will finance. In the baseline, how much of the date-2 revenue of the rescued project can go to the government's lenders as a pledge, how large is the difference with what is owed, and who bears it? Is it correct to say "a rescue always loses money for the government"?
6. **(Computation)** Baseline project but with a variable overrun probability $q$. (a) For which $q$ is (4.1) satisfied, with $X = 20$? What happens for $q = 0.6$? (b) For $q = 0.4$ find the fee, the share $s$ of a diversified bank, the portfolio value, and the surplus left in the pockets of investors.
7. **(Proof)** For $0 < q < 1$ and $P > 0$ show that $s$ in equation (4.2) satisfies $s > 0$ if and only if $X > P$, and $s \le 1$ if and only if $qX \le P$. Explain why every project satisfying (4.1) has $s \le 1$, and what $s > 1$ would mean.
8. **(Computation)** A bank holds $n = 8$ baseline firms, each of which has an overrun with probability $1/2$ independently. (a) Show that with a cash buffer $\rho$ the bank can pay if and only if $K \le (8n + \rho)/16$. (b) Compute the probability that the bank can pay for $\rho = 0$, $16$ and $32$.
9. **(Application)** A regional bank holds $n = 4$ baseline firms, all in the same town, so that their shocks are perfectly correlated: either all four have an overrun (probability $1/2$) or none. (a) Find the portfolio value and the cash needed in each case, and the shortfall when all four are hit. (b) How large a buffer would cover it? (c) Compare with a bank holding four firms whose shocks are independent. (d) How much surplus is at stake if the four projects are liquidated?
10. **(Application)** Use the game of Section 4.9 with $k = 0.8$, $F = 2$, $\lambda = 0.3$ (other numbers as before). (a) Compute $W_D$, $W_{C,\text{rescue}}$, $W_{C,\text{none}}$. (b) Find the equilibrium without commitment and the cost of the inability to commit. (c) Find the range of $\lambda$ for which there is a time-inconsistency problem.
11. **(Concept)** Compare the structure of the government-and-banks game of Section 4.9 with the inflation-bias game of the course's note on time inconsistency. Identify the announcement, the reaction after expectations are set, the anticipation, and the remedy in each case. Where does the analogy fail?
12. **(Computation)** For the project of Exercise 2, pay the bank in shares instead of a fee. (a) Find the share $s$ the bank must hold. (b) Verify that investors and bank break even. (c) Compare how much cash investors must contribute at date 0 under the two methods and explain which of the two a firm would prefer.

### Solutions

> **Solution 4.1**
>
> False. Take Worked example 4.4. In total the two banks hold exactly the 20 that firm 1 needs ($4 + 4 + 12 = 20$), so liquidity is sufficient. Bank 1, the lender of firm 1, has only $4 + 12 = 16$, and the missing 4 is the profit of bank 2. Bank 2 would have to hand over 4 for nothing in return, and after the shock it has no incentive to do so. So the firm with the overrun is liquidated although the economy has enough liquidity. A market that would put the money where it is needed would require the banks to be committed, ex ante, to share their liquidity, which is time-inconsistent: both banks would have wanted to agree before the shock, and the winner refuses after it.

> **Solution 4.2**
>
> (a) $P = R - R_E = 30 - 20 = 10$. Condition (4.1): $(I - A) + qX = 4 + \tfrac14\cdot 24 = 4 + 6 = 10$. So $P = 10$ equals 10 and the condition holds with equality.
>
> (b) At date 1 after the overrun, investors are asked for $X = 24$ and the best promise is $P = 10$. They would lose $24 - 10 = 14$, so they refuse; the project would be abandoned with probability $1/4$.
>
> (c) Fee: $f = q(X - P) = \tfrac14\cdot 14 = 3.5$. Bank: $3.5 - \tfrac14\cdot 24 + \tfrac14\cdot 10 = 3.5 - 6 + 2.5 = 0$. Investors contribute $(I - A) + f = 4 + 3.5 = 7.5$, and receive $P = 10$ with probability $1 - q = 3/4$: $0.75\cdot 10 = 7.5$. Break-even.
>
> (d) With the line the project is always completed: $R - I - qX = 30 - 12 - 6 = 12$. Without it the project is completed only with probability $3/4$ and its cost is 12: $\tfrac34\cdot 30 - 12 = 22.5 - 12 = 10.5$. The line is worth $12 - 10.5 = 1.5$ in expected surplus, which equals the loss from abandonment, $q\cdot(30 - 24) = \tfrac14\cdot 6 = 1.5$.

> **Solution 4.3**
>
> Assume $X > P$ (otherwise investors can refinance the overrun themselves and no line is needed). Let $f$ be the fee. Break-even for the bank: the bank receives $f$ at date 0, pays $X$ with probability $q$, and in that case receives $P$ at date 2. So $f - qX + qP = 0$, which means $f = q(X - P)$. Break-even for the investors: they contribute $(I - A) + f$ and expect $P$ in the $1 - q$ states in which there is no overrun, while in the overrun states the bank is senior and takes the whole pledgeable income. The condition for them to participate is $(1 - q)P \ge (I - A) + f$.
>
> Substitute $f$: $(1 - q)P \ge (I - A) + qX - qP$. Adding $qP$ to both sides gives $P \ge (I - A) + qX$. Every step is reversible (addition of the same quantity to both sides), so the two statements are equivalent: if the inequality holds, a fee exists that makes both parties participate, and if a fee exists then the inequality holds.
>
> Check with Exercise 2: $P = 10$ and $(I - A) + qX = 4 + 6 = 10$, equality; the fee of 3.5 found there is the one that makes investors exactly indifferent ($7.5$ against $7.5$).

> **Solution 4.4**
>
> (a) $(I - A) + qX = 2 + 8 = 10 = P$, equality. Fee $f = \tfrac12(16 - 10) = 3$. Investors contribute $2 + 3 = 5$ and expect $\tfrac12\cdot 10 = 5$.
>
> (b) Bank 1 (overrun): $3 - 16 + 10 = -3$. Bank 2: $+3$. Total zero.
>
> (c) Bank 1 can raise $3 + 10 = 13$ against a need of 16: shortfall 3, equal to bank 2's profit. The aggregate: $3 + 3 + 10 = 16$, exactly the need.
>
> (d) $s = \dfrac{q(X - P)}{(1 - q)P} = \dfrac{\tfrac12\cdot 6}{\tfrac12\cdot 10} = \dfrac35$. Portfolio: $\tfrac12\cdot 10 + \tfrac12\cdot\tfrac35\cdot 10 = 5 + 3 = 8$, and the payout is $qX = \tfrac12\cdot 16 = 8$. They are equal.

> **Solution 4.5**
>
> A private lender can be repaid only from the pledgeable income of the one project, because anything more would remove the entrepreneur's incentive. The government's claim is on the taxes of every citizen at date 2, not on this project, so it can borrow today against the whole economy's future income and pay back from there. In the baseline the project can pledge 12 against an overrun of 20, so the gap is 8; the lenders to the government are repaid in full, and the 8 is met out of taxes, that is, it is borne by taxpayers and in effect transferred to the entrepreneur, who keeps 18.
>
> It is not correct to say that a rescue *always* loses money: the course's exam item says only that Tirole's paper does not explain such a claim. The loss in this example is 8 because the government cannot recover the entrepreneur's 18 without damaging her incentives. If it could recover part of that gain (say by a charge on firms that benefit from rescues), the loss would shrink or disappear. What is true in the example is that the rescue creates real value of $30 - 20 = 10$, so the rescue is *socially* worthwhile whenever its fiscal distortion costs less than that.

> **Solution 4.6**
>
> (a) Condition (4.1) with $I - A = 2$, $P = 12$, $X = 20$: $2 + 20q \le 12$, so $q \le 1/2$. At $q = 0.6$ the left side is $2 + 12 = 14 > 12$, short by 2: investors cannot be promised enough to cover the expected funding, whatever the contract. At the baseline $q = 1/2$ the condition is tight.
>
> (b) $f = 0.4\cdot 8 = 3.2$. $s = \dfrac{0.4\cdot 8}{0.6\cdot 12} = \dfrac{3.2}{7.2} = \dfrac49$. Portfolio: $0.4\cdot 12 + 0.6\cdot\tfrac49\cdot 12 = 4.8 + 3.2 = 8 = qX = 0.4\cdot 20$. Investors contribute $2 + 3.2 = 5.2$ and expect $0.6\cdot 12 = 7.2$, a surplus of 2, which is exactly the slack $P - (I - A) - qX = 12 - 2 - 8 = 2$. With competition among investors, the entrepreneur would promise less than 12 or keep this slack.

> **Solution 4.7**
>
> With $0 < q < 1$ and $P > 0$ the denominator $(1 - q)P$ is positive, so the sign of $s$ is the sign of $X - P$: $s > 0 \iff X > P$. Next, $s \le 1 \iff q(X - P) \le (1 - q)P \iff qX - qP \le P - qP \iff qX \le P$.
>
> Condition (4.1) says $P \ge (I - A) + qX$, and since $I - A > 0$ this gives $P > qX$, so every project satisfying (4.1) has $s < 1$. A value $s > 1$ would mean $qX > P$: the expected overrun exceeds the entire pledgeable income, and even owning every firm outright would not pay the bank for its commitments. Baseline check: $s = 2/3$, $X = 20 > 12$, and $qX = 10 \le 12$.

> **Solution 4.8**
>
> (a) With $K$ firms hit, $12K + 8(n - K) + \rho = 8n + 4K + \rho$ must be at least $20K$. Subtracting $4K$: $8n + \rho \ge 16K$, so $K \le (8n + \rho)/16$.
>
> (b) With $n = 8$: $\rho = 0$ gives $K \le 4$, and $\sum_{k=0}^{4}\binom8k = 1 + 8 + 28 + 56 + 70 = 163$, so the probability is $163/256 \approx 0.637$. $\rho = 16$ gives $K \le 5$, and $163 + 56 = 219$, so $219/256 \approx 0.855$. $\rho = 32$ gives $K \le 6$, and $219 + 28 = 247$, so $247/256 \approx 0.965$.

> **Solution 4.9**
>
> (a) With $n = 4$ the portfolio is worth $8n + 4K = 32 + 4K$. If $K = 0$ it is worth 32 and nothing is needed. If $K = 4$ it is worth $32 + 16 = 48$ and the need is $4\cdot 20 = 80$, so the shortfall is $80 - 48 = 32$.
>
> (b) A buffer of $\rho = 32$ (8 per firm) would cover it, matching the condition $K \le (8n + \rho)/16 = (32 + 32)/16 = 4$.
>
> (c) With independent shocks the number hit is on average 2, and the condition $K \le 2$ with $\rho = 0$ holds in $\tfrac{1 + 4 + 6}{16} = 11/16$ of cases; the town bank has a shortfall in half of all cases, and when it does the shortfall is always the maximum, 32. The independent bank is short with probability $5/16$ ($K = 3$ with probability $4/16$, shortfall $60 - 44 = 16$; $K = 4$ with probability $1/16$, shortfall 32).
>
> (d) Each liquidated project forfeits a surplus of $30 - 20 = 10$ at date 1, so 40 for the four.

> **Solution 4.10**
>
> (a) $W_D = 10 - 0.8 = 9.2$. $W_{C,\text{rescue}} = 10 - \tfrac12\cdot 8\cdot 0.3 = 10 - 1.2 = 8.8$. $W_{C,\text{none}} = 5 - \tfrac12\cdot 2 = 4$.
>
> (b) After the shock the government compares 8.8 with 4 and rescues. A bank expecting rescue compares 0 (concentrate) with $-0.8$ (diversify), and concentrates. Equilibrium welfare is 8.8; with a credible no-rescue promise the bank would compare $-\tfrac12\cdot 2 = -1$ with $-0.8$ and diversify, giving 9.2. The cost of not being able to commit is $9.2 - 8.8 = 0.4$.
>
> (c) Rescue is the best response ex post if $10 - 4\lambda > 5 - F/2 = 4$, that is $\lambda < 1.5$. Commitment is worth having if $10 - k > 10 - 4\lambda$, that is $\lambda > k/4 = 0.2$. The bank must also respond to commitment, which requires $F/2 = 1 > k = 0.8$, true. So the problem exists for $0.2 < \lambda < 1.5$.

> **Solution 4.11**
>
> Inflation game: the central bank announces zero inflation (the announcement); wages are then set according to expectations; with expectations fixed, the bank would gain from surprising inflation (the reaction after expectations are set); workers, knowing this, set expectations equal to the inflation the bank will choose in response (the anticipation); the only equilibrium is the rational-expectations outcome, with $L_{RE} > L_C > L_D$ ($D$, the surprise, is not an equilibrium). The note's remedies are institutional: tying the hands of the central bank.
>
> Bailout game: the government announces no rescue; banks choose their exposures; after the shock the government rescues; banks, anticipating, concentrate; the equilibrium is worse than commitment. The remedy is regulation, which removes the bank's choice before the shock.
>
> Where it fails: in the inflation game the loss under commitment is *higher* than under a successful surprise ($L_C > L_D$), so even the committed outcome is not the best for the central bank. In the bailout game, when banks diversify there is nothing to rescue, so the best outcome is reached by commitment itself. The two games share an *order of moves*, not their payoffs. Also, the bailout game here is my own illustration, not the lecture's.

> **Solution 4.12**
>
> (a) $s = \dfrac{q(X - P)}{(1 - q)P} = \dfrac{\tfrac14\cdot 14}{\tfrac34\cdot 10} = \dfrac{3.5}{7.5} = \dfrac{7}{15}$.
>
> (b) Investors hold $1 - s = 8/15$ of the pledgeable income and receive it only when there is no overrun: $\tfrac34\cdot\tfrac{8}{15}\cdot 10 = 4 = I - A$, so they break even. Bank: $\tfrac34\cdot\tfrac{7}{15}\cdot 10 + \tfrac14(10 - 24) = 3.5 - 3.5 = 0$.
>
> (c) Under the fee investors contribute 7.5; under shares, only 4. The entrepreneur's own 8 plus the investors' 4 covers the project cost 12 exactly. A firm would prefer shares when raising 7.5 from outside investors is harder than raising 4, because the shares let the bank be paid without anyone finding extra cash at date 0. This is the point of the exam item on free equity for a bank.

## 4.11 Summary

A project can be profitable and still be abandoned, because a cash need that arises after the uncertainty is resolved must be financed from the pledgeable income, which the entrepreneur's incentive constraint holds below the need. In the baseline the need is 20 and the pledgeable income 12, so private refinancing fails even with seniority. A committed credit line, priced at fee $f = q(X - P)$ or paid in shares, solves it, and it is feasible exactly when $P \ge (I - A) + qX$. It must be arranged at date 0 because lending at date 1 loses money: that is time inconsistency.

For the bank to honour its lines it must be diversified, holding firms whose shocks cancel. A diversified bank holding a share $s = q(X - P)/((1 - q)P)$ of every firm has a portfolio worth exactly its liquidity commitments. But liquidity must also be dispatched: two banks each tied to one firm may have enough in total and still strand the firm that needs it, because the winner has no incentive to pay the loser. The government can supply outside liquidity because it can borrow against taxes, but its readiness to rescue weakens banks' incentive to diversify, which is why regulation and supervision before the shock come first.

- Liquidity is not solvency: illiquid, valuable projects are abandoned.
- Pledgeable income caps what can be raised after the shock; seniority does not raise it.
- A credit line is feasible if and only if $P \ge (I - A) + qX$.
- Inside liquidity must be sufficient in total and dispatched to those who need it.
- The government can lend against taxes, but cannot credibly promise not to; hence supervision.

## Sources

- MIT OpenCourseWare, 14.02 Principles of Macroeconomics, Spring 2014: https://ocw.mit.edu/courses/14-02-principles-of-macroeconomics-spring-2014/
- Lecture notes for sessions 1 to 7, "Macroeconomics and the Financial Crisis": the sections on inside and outside liquidity, liquidity shocks, pledgeable income, credit lines, time inconsistency, diversification, the need for banking supervision, and the summary of liquidity crises. The notes cite J. Tirole, "Illiquidity and all its Friends" (2010) and "Inside and Outside Liquidity" (MIT Press, 2010).
- "Time Inconsistency and the Inflation Bias" (course note), used in Section 4.5 and Exercise 11.
- 14.02 Spring 2014 Exam 1 (items on Diamond and Dybvig and on Tirole 2010) and Exam 1 Spring 2012 with its solutions (the true or false item on the allocation of liquidity); Exercise 1 is adapted from the latter.
- "Financial Crisis and Our Models" (course slides), used for the remark on securitisation and the illusion of diversification.
- Beyond the course (author-built): the finite-portfolio calculation in Section 4.6, the resource accounting in Worked example 4.4, and the government-and-banks game of Section 4.9 with its numbers, and Exercises 8 to 10.
