## 2.1 Savings looking for projects

Somewhere a retired teacher has savings in a bank account. Somewhere else an engineer has a design for a solar-powered cold store that would let farmers keep their produce fresh for weeks, but she does not have the money to build it. The economy is better off if the teacher's savings pay for the engineer's cold store. Making that happen is the job of the **financial system**. The 14.02 lecture notes define its role in one sentence: to transfer the savings of households to those who need funds to finance real economic activity, such as setting up a new company or expanding an existing one.

That sounds like plumbing, and Chapter 1 might suggest it is plumbing that bursts under pressure. This chapter asks a more basic question first: why is the plumbing needed at all, and why does it take the particular form of *banks*? The answer the course gives comes from a model by Bengt Holmström and Jean Tirole (1997). Its central idea is that a lender cannot see how hard a borrower works, and that this blindness limits how much money a borrower can raise. Banks exist, in this model, because they can partially see.

### Robinson Crusoe has no need of banks

The lecture starts from the simplest economy there is: Robinson Crusoe alone on his island. Robinson has a project, a piece of land to farm. There is no financial system because there is nobody to trade with. His balance sheet (Chapter 1) has a single entry on each side:

| Assets | Liabilities |
|---|---|
| Projects (the farm) | Equity (Robinson's own) |

The project is entirely owned by the person who runs it. There is no borrowing and no *delegation*, so nobody has to check that the manager is doing a good job. The owner of the capital and the manager are the same man, and he bears every consequence of his own laziness.

### Delegation: the owner of capital is rarely the best manager

Real economies are different. The lecture puts it plainly: whoever owns the capital is rarely the best person to run a project that uses it. The teacher is not an engineer. Modern economies work because contracts let owners of capital *delegate* the running of projects to more skilful people, and the financial system provides the institutional framework for those contracts.

There are two ways to delegate. In the first, households lend directly to firms by buying their bonds and shares. In the second, a bank stands in between: households hold deposits and bank shares, and the bank lends to firms. The figure below shows the three balance sheets in each arrangement.

<!-- visual:f2-1 -->

Read the figure from left to right. On Robinson's island the project and its owner sit on one balance sheet. With direct finance the project sits on the firm's balance sheet, financed by debt and equity, and those claims reappear as assets (firm's bonds, firm's shares) on the household's balance sheet. With a bank, the firm's liabilities include a bank loan, the bank's assets include that loan, and the household's assets include bank deposits and bank shares. Every liability of one sector is an asset of another, which is why Chapter 1's balance-sheet accounting is the natural language for finance.

### Why do banks exist? Because people are different

The lecture's answer is a single word: *heterogeneity*. People differ in their skills and in their needs, and banks, along with the financial system more broadly, help solve the problems these differences create. The notes give two examples.

- Heterogeneity in skills: entrepreneurs can turn ideas into projects, investors own capital but lack those skills. The lending contract between them is complicated, because the entrepreneur may not work diligently once she has the money, and the investor cannot see whether she does.
- Heterogeneity in liquidity needs: some people want very liquid assets such as demand deposits, others need to borrow for 30 years. Banks *transform maturities*: they borrow short and lend long.

This chapter is about the first example. Chapter 3 studies the second through the model of Diamond and Dybvig. The notes add, honestly, that the list is not exhaustive: banks may also be better than others at evaluating which projects are good.

The lecture sketches the answer before building the model: the lack of trust between investor and entrepreneur can be overcome if the entrepreneur risks enough of her own money in the project, and banks can make the contract easier by *monitoring* the entrepreneur. The rest of the chapter turns both halves of that sentence into mathematics.

## 2.2 The model: entrepreneurs, small investors and banks

### Three actors

The Holmström–Tirole economy has three kinds of actors.

- **Entrepreneurs.** There are many of them. Each has an idea for a project and a limited amount of her own cash.
- **Small investors.** Households with savings. They are "small" in a specific sense: none of them has the resources to monitor how diligently the entrepreneur runs her project.
- **Banks.** Lenders that, unlike small investors, can monitor the entrepreneur, at a cost.

We first leave the banks out (Sections 2.2 to 2.5) and see what goes wrong. Then we bring them in (Sections 2.6 to 2.8).

### The project

There are two dates, today and tomorrow. Each entrepreneur's project needs the following.

- An investment of $I$ dollars today. The letter $I$ stands for "investment".
- The entrepreneur owns cash $A$ that she can put into her idea, with $A < I$. The letter $A$ stands for "assets"; the course also calls it the entrepreneur's **net worth**. Because $A < I$, she needs outside money.
- If the project is carried out, tomorrow it yields $R > 0$ with probability $p$ (success) and $0$ with probability $1 - p$ (failure). Nothing in between.
- Anyone who does not invest in a project can instead buy a safe government bond. One dollar in the bond today pays $\gamma$ dollars tomorrow, for certain. $\gamma$ is the Greek letter gamma; it is a *gross* return, so $\gamma = 1.05$ means 5 percent interest. The entrepreneur's own cash, if not put into her project, earns $\gamma$ too.

All agents are risk neutral: they care only about expected (average) payoffs. That is an assumption of the model, and it is what lets us compare a risky payoff with a safe one simply by comparing expected values.

### Effort, private benefits and the two probabilities

Here is the twist. The probability of success is not fixed by nature; the entrepreneur influences it by how much effort she puts in. The course models this as a binary choice.

- If she works diligently, the probability of success is $p_H$ (H for high) and she gets no private benefit.
- If she shirks, the probability of success is only $p_L < p_H$ (L for low), but she enjoys a **private benefit** $B > 0$. The lecture's example is that she spends more time on the beach and less on her project. $B$ is measured in dollars: it is how much the beach time is worth to her.

We write

$$
\Delta p = p_H - p_L > 0
$$

for the gain in the probability of success that diligence buys. ($\Delta$, capital delta, is the usual symbol for "change in".) This one number will appear in every formula of the chapter.

The private benefit is enjoyed only by the entrepreneur. It cannot be handed to investors, and it does not show up in any account. That is what *private* means here.

### The two assumptions that make the problem interesting

The course assumes that investing in the project beats the safe bond only if the entrepreneur works:

$$
p_H R > \gamma I \qquad\text{and}\qquad p_L R + B < \gamma I .
$$

Read them as statements about society as a whole. If $I$ dollars are put into the project and the entrepreneur works, the expected output is $p_H R$; if the same dollars go into bonds they become $\gamma I$. The first inequality says the diligent project is worth doing. If she shirks, the expected output is $p_L R$, and the entrepreneur also enjoys $B$; the second inequality says that even counting the private benefit, a shirked project is worse than the bond.

Together they tell us exactly what a good outcome is: projects should be carried out, and carried out diligently. The question is whether the financial system can bring about this outcome.

> **Worked example 2.1: the cold-store project**
>
> We will follow one economy through the whole chapter. Money is measured in thousands of dollars. The cold store costs $I = 100$ and, if it succeeds, earns $R = 150$. With diligent effort it succeeds with probability $p_H = 0.9$; if the engineer shirks, with probability $p_L = 0.6$, so $\Delta p = 0.3$. Shirking is worth $B = 15$ to her. The safe bond has gross return $\gamma = 1.125$. (A 12.5 percent safe return is high for one year; think of one "period" as several years.)
>
> Check the assumptions. Diligent project: $p_H R = 0.9 \times 150 = 135$. Bond: $\gamma I = 1.125 \times 100 = 112.5$. Shirked project: $p_L R + B = 0.6 \times 150 + 15 = 90 + 15 = 105$. Since $135 > 112.5 > 105$, both assumptions hold. Every diligent cold store creates $135 - 112.5 = 22.5$ of expected value beyond what bonds would give.

These numbers are not from the course; they are chosen so that every threshold in the chapter comes out as a round number you can check by hand.

## 2.3 Moral hazard: the incentive constraint

### The problem

Suppose the engineer has $A = 25$ and needs $I - A = 75$ from small investors. They would happily lend if they could be sure she will work, since a diligent project earns more than bonds. But they cannot observe effort. They can observe only the outcome, success or failure, and a failure might be bad luck rather than laziness. Once she has the money, what stops her from going to the beach?

This situation has a name. **Moral hazard** is the risk that a party who is protected from the consequences of an action, or whose action cannot be observed, behaves differently from how she would if she bore the full consequences. The term comes from insurance: a fully insured driver may drive less carefully. In the lecture's words, the ability of entrepreneurs to affect $p$ through unobservable effort "creates a moral hazard".

### An analogy, and where it fails

Think of a landlord who rents a farm to a tenant for a share of the harvest. The landlord lives far away and cannot see how hard the tenant works; he sees only the harvest, which also depends on the weather. If the tenant's share is small, working hard mostly benefits the landlord, and the tenant may slack. The cure is to give the tenant a share large enough that hard work pays *for him*.

The analogy captures the core of the model. It fails in one respect: in the model there are no partial efforts and no weather to learn about. Effort is either high or low, and the only randomness is success or failure with known probabilities. That simplification is what makes the problem solvable with a single inequality.

### The incentive constraint

The contract the lecture considers is simple. If the project succeeds, its return $R$ is divided: $R_E$ goes to the entrepreneur and $R_S$ to the small investors, with

$$
R = R_E + R_S .
$$

If the project fails there is nothing to divide, and both get zero. (Limited liability: the entrepreneur cannot be made to pay out of nothing.)

Given her share $R_E$, the entrepreneur compares her two options.

- Work: expected payoff $p_H R_E$.
- Shirk: expected payoff $p_L R_E + B$.

She works if and only if working pays at least as much as shirking (we break ties in favour of working):

$$
p_H R_E \ge p_L R_E + B .
$$

Subtract $p_L R_E$ from both sides. The left side becomes $(p_H - p_L)R_E = \Delta p \, R_E$:

$$
\Delta p \, R_E \ge B .
$$

Because $\Delta p > 0$, dividing by it keeps the direction of the inequality:

$$
R_E \ge \frac{B}{\Delta p} .
$$

This is the entrepreneur's **incentive compatibility constraint**, IC for short. A contract is *incentive compatible* if the action it is meant to induce is the one the agent actually prefers.

> **Key idea: the incentive constraint**
>
> An entrepreneur who cannot be watched works only if her reward in case of success is at least $B/\Delta p$: the private benefit of shirking divided by the gain in success probability that effort buys.

Why $B$ divided by $\Delta p$ and not just $B$? Working does not guarantee success; it raises the probability of collecting $R_E$ by $\Delta p$. To compensate for giving up $B$ for certain, the reward must be large enough that $\Delta p$ times it covers $B$. The smaller the effect of effort on success, the larger the reward must be.

> **Worked example 2.2: how large must her share be?**
>
> In the cold-store economy, $B/\Delta p = 15/0.3 = 50$. Try three shares.
>
> $R_E = 50$: working gives $0.9 \times 50 = 45$; shirking gives $0.6 \times 50 + 15 = 30 + 15 = 45$. She is exactly indifferent, and by our tie-breaking rule she works.
>
> $R_E = 40$: working gives $36$, shirking gives $24 + 15 = 39$. She shirks.
>
> $R_E = 60$: working gives $54$, shirking gives $36 + 15 = 51$. She works.
>
> So the engineer must be promised at least 50 of the 150 that a successful cold store earns.

The next figure draws the two payoff lines as functions of $R_E$. Working pays $p_H R_E$, a line through the origin with slope 0.9. Shirking pays $p_L R_E + B$, a flatter line (slope 0.6) that starts at height 15. The flatter line is above for small shares, the steeper one for large shares, and they cross where $R_E = B/\Delta p = 50$.

<!-- visual:f2-2 -->

Notice what the figure says about the slopes. The vertical gap between the lines grows at rate $\Delta p$ per dollar of $R_E$ and must make up a head start of $B$; hence the crossing point $B/\Delta p$. The dashed line in the figure, which uses a smaller private benefit $b = 9$, previews Section 2.6: if shirking were less attractive, the crossing would move left to $9/0.3 = 30$.

Two edge cases are worth naming. If $B = 0$, shirking has no attraction and the constraint becomes $R_E \ge 0$: no moral hazard. The lecture stresses the opposite extreme: as $p_L$ approaches $p_H$, $\Delta p$ approaches 0, the required $R_E$ grows without limit, and the contract becomes infeasible because no share of $R$ is large enough to make effort worthwhile.

## 2.4 Pledgeable income and the minimum net worth

### Not all income can be promised away

The incentive constraint has a striking consequence. Out of a successful project's return $R$, at least $B/\Delta p$ must stay with the entrepreneur. Only the rest can be promised credibly to outside investors:

$$
R_S = R - R_E \le R - \frac{B}{\Delta p} .
$$

The right-hand side is called the project's **pledgeable income**:

$$
\mathcal{P}_0 = R - \frac{B}{\Delta p} .
$$

(The script letter $\mathcal{P}$ is our label, with subscript 0 for "no monitoring"; the course writes the expression out.) An entrepreneur can of course *write* a contract promising investors more than $\mathcal{P}_0$. But such a promise is not credible: with so little left for herself she would shirk, the success probability would fall to $p_L$, and investors would be worse off than the contract says.

In the cold-store economy, $\mathcal{P}_0 = 150 - 50 = 100$. Of the 150 the project earns in success, only 100 can be pledged.

The lecture underlines the point: limited pledgeability arises because of the entrepreneur's moral hazard, it is what makes contract theory interesting, and it opens a role for banks, because they can sometimes attenuate the moral hazard problem.

### The investors' participation constraint

Now look at the deal from the small investors' side. They put up $I - A$. If they did not, they would buy the safe bond and receive $\gamma(I - A)$ tomorrow. They receive $R_S$ only if the project succeeds, which (if the entrepreneur works) happens with probability $p_H$. So they lend only if

$$
p_H R_S \ge \gamma (I - A) .
$$

This is the small investors' **individual rationality constraint**, IR for short, also called a *participation constraint*: each party must be at least as well off joining as staying out.

Many small investors compete to lend. If the contract gave them an expected return above $\gamma$, other investors would offer the entrepreneur slightly better terms. Competition drives their expected return down to $\gamma$, the return on their alternative. That is why we can treat the IR constraint as holding with equality whenever a project is financed: $p_H R_S = \gamma(I - A)$.

### Theorem: the minimum net worth

Put the two constraints together.

> **Theorem 2.1 (minimum net worth for direct finance)**
>
> Assume $p_H R > \gamma I$ and $p_L R + B < \gamma I$. Without banks, an entrepreneur with net worth $A$ can raise the remaining $I - A$ from small investors, under a contract that induces her to work, if and only if $A \ge \bar{A}(\gamma)$, where $\bar{A}(\gamma)$ is defined in the display below.

$$
\bar{A}(\gamma) = I - \frac{p_H}{\gamma}\left(R - \frac{B}{\Delta p}\right).
$$

The bar over $A$ marks a threshold, following the course's notation, and writing $\gamma$ in brackets reminds us that the threshold depends on the safe return.

**Proof.** *Necessity.* Suppose a contract $(R_E, R_S)$ with $R_E + R_S = R$ satisfies both IC and IR. From IC, $R_S = R - R_E \le R - B/\Delta p$. Multiply by $p_H > 0$ and combine with IR:

$$
\gamma(I - A) \le p_H R_S \le p_H\left(R - \frac{B}{\Delta p}\right).
$$

Divide by $\gamma > 0$:

$$
I - A \le \frac{p_H}{\gamma}\left(R - \frac{B}{\Delta p}\right),
$$

and move terms across to get $A \ge I - (p_H/\gamma)(R - B/\Delta p) = \bar A(\gamma)$.

*Sufficiency.* Suppose $A \ge \bar A(\gamma)$. Define the contract that gives investors exactly their outside option:

$$
R_S = \frac{\gamma (I - A)}{p_H}, \qquad R_E = R - R_S .
$$

IR holds with equality by construction. For IC, note that $A \ge \bar A(\gamma)$ rearranges (reversing the steps above) to $\gamma(I - A)/p_H \le R - B/\Delta p$, that is, $R_S \le R - B/\Delta p$, so $R_E = R - R_S \ge B/\Delta p$. Finally, the entrepreneur wants this contract: she expects $p_H R_E = p_H R - \gamma(I - A)$, and

$$
p_H R - \gamma (I - A) - \gamma A = p_H R - \gamma I > 0
$$

by the first assumption, so she does better than by putting her own $A$ into bonds. ∎

This is the result of Problem Set 1's first Holmström–Tirole question, and it is the formal version of the lecture's slogan: unless the entrepreneur contributes a minimum amount of her own, she cannot credibly commit to working.

### Reading the formula

The formula for $\bar A(\gamma)$ has a clean economic reading. The term $p_H \mathcal{P}_0$ is the most investors can expect to receive tomorrow. Dividing by $\gamma$ converts it into today's dollars: it is the most money investors will put up today, since each dollar they put in must return $\gamma$ in expectation. Call it the project's **borrowing capacity**. The entrepreneur must fill the rest of $I$ herself:

$$
\bar A(\gamma) = I - \underbrace{\frac{p_H \mathcal{P}_0}{\gamma}}_{\text{borrowing capacity}} .
$$

Three cases are possible. If borrowing capacity exceeds $I$, then $\bar A(\gamma) < 0$ and every entrepreneur is financed, even one with nothing. If it is below $I$, entrepreneurs with too little net worth are shut out. And if pledgeable income is negative (when $B/\Delta p > R$), then $\bar A(\gamma) > I$: since $A < I$ by assumption, no entrepreneur can be financed at all, however good her project.

> **Worked example 2.3: who gets a cold store?**
>
> Pledgeable income $\mathcal{P}_0 = 100$. Investors can expect at most $p_H \mathcal{P}_0 = 0.9 \times 100 = 90$ tomorrow, so they will lend at most $90/1.125 = 80$ today. The threshold is $\bar A(\gamma) = 100 - 80 = 20$.
>
> An engineer with $A = 25$ borrows $75$. Investors need $p_H R_S = 1.125 \times 75 = 84.375$, so $R_S = 84.375/0.9 = 93.75$ and $R_E = 150 - 93.75 = 56.25$. Check IC: $56.25 \ge 50$. Her expected payoff is $0.9 \times 56.25 = 50.625$, against $1.125 \times 25 = 28.125$ from bonds; she gains $22.5$, exactly the project's social surplus $p_H R - \gamma I$.
>
> An engineer with $A = 15$ needs $85$. Investors would require $R_S = 1.125 \times 85/0.9 = 106.25$, more than the pledgeable $100$. Any contract that pays them that much leaves her less than 50, so she would shirk. Her project, which is socially valuable, is not financed.

The last line is the heart of the model. The cold store is worth $22.5$ beyond bonds whether the engineer is rich or poor. But only the rich engineer can convince investors she will work. *Net worth is a credibility device.*

The figure below shows the split of a successful project's 150. The left bar is the direct-finance contract: at least 50 must go to the entrepreneur, so at most 100 can be pledged. The right bar previews the monitored contract of Section 2.6, with three claimants.

<!-- visual:f2-3 -->

Notice in the left bar that the size of the entrepreneur's block is set by incentives, not by how much money she put in. That is the sense in which net worth matters: it is not that her own money earns a special return, but that it reduces what she must borrow to a level her pledgeable income can cover.

## 2.5 Can a planner help by redistributing wealth?

### The question

Suppose that in some economy every entrepreneur has net worth below $\bar A(\gamma)$, so no project is started, even though each would create value. A natural thought: a benevolent social planner could take money from small investors before projects start and give it to entrepreneurs, lifting them to the threshold. More projects would be started. Could everyone end up better off? Problem Set 1 asks exactly this.

To answer, we need the right yardstick. A **Pareto improvement** is a change that makes at least one agent better off and nobody worse off. (The problem set phrases it as everyone better off; the argument below rules out even the weaker version.) An allocation is **Pareto efficient** if no Pareto improvement is possible. Total output can rise without a Pareto improvement, if some people lose.

### The answer: no Pareto improvement

> **Theorem 2.2 (redistribution cannot be Pareto improving)**
>
> In the economy without banks, let an entrepreneur have $A < \bar A(\gamma)$. No transfer of wealth from small investors to her, made before projects start, combined with any contract she can sign afterwards, leaves the small investors (including those who paid the transfer) no worse off than without the transfer while also financing her project.

**Proof.** Suppose the planner transfers $\tau \ge 0$ to the entrepreneur (the Greek letter tau), so she now has $A + \tau$. If her project is to be started, she borrows $I - A - \tau$ from small investors. The investors as a group have given up $\tau$ (the transfer) plus $I - A - \tau$ (the loan), a total of $I - A$ dollars today. To leave them no worse off, they must expect at least what those dollars would have earned in bonds:

$$
\text{expected repayment} \ge \gamma \tau + \gamma (I - A - \tau) = \gamma (I - A) .
$$

But the most any incentive-compatible contract can credibly give investors is $p_H \mathcal{P}_0$, by the IC constraint. And $A < \bar A(\gamma)$ means precisely $\gamma(I - A) > p_H \mathcal{P}_0$. So the investors' requirement cannot be met. (A contract under which she shirks is no help: Exercise 4 shows that no shirking contract can leave both sides at least as well off as bonds.) ∎

The problem-set solution phrases the same argument as a contradiction: if a compensating contract existed after the transfer, then the same contract with the investors simply lending the extra $\tau$ themselves would have financed the project *without* the planner, contradicting the definition of $\bar A$. The transfer changes who holds the money, not what the entrepreneur can credibly promise. The equilibrium is therefore **constrained efficient**: efficient given the information problem that nobody, planner included, can make disappear.

> **Worked example 2.4: the planner's transfer in numbers**
>
> In the cold-store economy, let the engineer have $A = 15 < 20$. The planner takes $\tau = 5$ from small investors and gives it to her, so she has $20$ and can borrow the remaining $80$.
>
> For the investors to be no worse off they must expect $1.125 \times (5 + 80) = 1.125 \times 85 = 95.625$ back. The most she can credibly promise is $p_H \mathcal{P}_0 = 90$. The shortfall is $95.625 - 90 = 5.625 = 1.125 \times 5$: exactly the transfer, grown at the bond rate. The investors lose what the planner took.

### If the planner cares about investment instead

The problem set then asks what changes if the planner cares only about GDP or total investment, not about Pareto improvements. Now redistribution clearly helps. Transferring wealth from small investors, or from some entrepreneurs to others, lets more entrepreneurs reach $\bar A(\gamma)$, so more projects start and investment rises. Since each diligent project creates $p_H R - \gamma I > 0$ of expected value, total expected output rises too. The donors are worse off, which is why it is not a Pareto improvement. Exercise 13 works out a version in which the planner concentrates the wealth of ten entrepreneurs.

> **Warning: what the theorem does and does not say**
>
> Theorem 2.2 is about redistribution *alone*, within this model. It does not say that policy can never help, nor that the distribution of wealth is irrelevant to output: the GDP calculation shows the opposite. It says that, given the moral hazard, the market already uses every credible promise there is. To do better one needs a new technology that relaxes the incentive constraint itself. Banks are such a technology.

## 2.6 Banks as monitors

### What a bank can do that small investors cannot

A bank finances the entrepreneur's project like a small investor, but it can also watch how she runs it. The lecture is careful about how much watching achieves. The bank cannot control the entrepreneur perfectly, that is, it cannot push her private benefit to zero. But by spending money it can prevent "extreme" negligence: it can reduce the private benefit she gets from shirking from $B$ to a smaller value $b$, with $0 \le b < B$. Think of a loan officer who visits the cold store every month: the engineer can still slack, but not by disappearing to the beach for weeks. If she does shirk under monitoring, she enjoys only $b$, and the success probability is still $p_L$. Monitoring costs the bank $c > 0$.

So monitoring does not remove the moral hazard. It makes shirking *less attractive*, and that is enough to matter.

### Three claims on a successful project

With a bank involved, a successful project's return is split three ways:

$$
R = R_E + R_S + R_B ,
$$

where $R_B$ is the bank's share. Two incentive constraints must now hold.

**The entrepreneur's.** The argument of Section 2.3 is unchanged except that the private benefit is $b$. Working gives $p_H R_E$, shirking gives $p_L R_E + b$, so she works if and only if

$$
R_E \ge \frac{b}{\Delta p} .
$$

Because $b < B$, the entrepreneur can be kept honest with a smaller share than before.

**The bank's.** Monitoring is costly and nobody can see whether the bank actually does it. The bank has its own moral hazard. (The Latin question "who will guard the guards?" is exactly the issue.) If the bank monitors, it pays $c$ and the entrepreneur, facing private benefit $b$ and a share $R_E \ge b/\Delta p$, works: the bank expects $p_H R_B - c$. If the bank does not monitor, it saves $c$, but the entrepreneur's private benefit is back to $B$; her share is designed for $b$, not $B$, so she shirks and success has probability $p_L$: the bank expects $p_L R_B$. (This step needs the entrepreneur's share to be below $B/\Delta p$, so that without monitoring she really would shirk. We take $R_E = b/\Delta p$, the smallest share that works under monitoring, which is below $B/\Delta p$ because $b < B$. In the cold-store economy every entrepreneur who needs a bank, that is every one with $A < 20$, gets a share below 50. More generally, when $\beta \ge \gamma$ and $A < \bar A(\gamma)$ the share of an entrepreneur who needs a bank is below $B/\Delta p$, because the bank's money lowers the promise owed to small investors by $\gamma I_B/p_H$, and this is at most the stake $c/\Delta p$ that the bank takes in return.)

The bank monitors if and only if

$$
p_H R_B - c \ge p_L R_B .
$$

Subtracting $p_L R_B$ from both sides and adding $c$ gives $\Delta p \, R_B \ge c$, so

$$
R_B \ge \frac{c}{\Delta p} .
$$

This has exactly the same shape as the entrepreneur's constraint, with the monitoring cost $c$ playing the role of the private benefit. To the bank, *not monitoring* is a private benefit worth $c$: it is the money saved.

### What is left for small investors

With both constraints satisfied, the most that can be promised to small investors is what remains:

$$
R_S = R - R_E - R_B \le R - \frac{b}{\Delta p} - \frac{c}{\Delta p} = R - \frac{b + c}{\Delta p} .
$$

We call this the pledgeable income *with monitoring*:

$$
\mathcal{P}_m = R - \frac{b + c}{\Delta p} .
$$

Compare it with $\mathcal{P}_0 = R - B/\Delta p$. The difference is

$$
\mathcal{P}_m - \mathcal{P}_0 = \frac{B - b - c}{\Delta p} .
$$

Monitoring takes $(B - b)/\Delta p$ off the entrepreneur's required share but adds $c/\Delta p$ for the bank. It increases what can be pledged to small investors if and only if $b + c < B$: the reduction in the private benefit must exceed the cost of achieving it. Section 2.8 studies both cases.

> **Worked example 2.5 (part 1): the three shares**
>
> In the cold-store economy, a bank can cut the engineer's private benefit from $B = 15$ to $b = 9$ at a cost $c = 3$. Then $b/\Delta p = 9/0.3 = 30$ and $c/\Delta p = 3/0.3 = 10$.
>
> Entrepreneur check at $R_E = 30$: working gives $0.9 \times 30 = 27$, shirking gives $0.6 \times 30 + 9 = 18 + 9 = 27$. Indifferent, so she works.
>
> Bank check at $R_B = 10$: monitoring gives $0.9 \times 10 - 3 = 9 - 3 = 6$; not monitoring gives $0.6 \times 10 = 6$. Indifferent, so it monitors.
>
> Small investors can be promised at most $\mathcal{P}_m = 150 - 30 - 10 = 110$, compared with $\mathcal{P}_0 = 100$ without a bank. Here $b + c = 12 < 15 = B$, and indeed $\mathcal{P}_m - \mathcal{P}_0 = (15 - 12)/0.3 = 10$.

Look back at the right bar of the figure in Section 2.4: the entrepreneur's block shrinks from 50 to 30, a new bank block of 10 appears, and the small investors' block grows from 100 to 110.

## 2.7 Bank capital: the price of a credible promise to monitor

### How much must the bank put in?

The bank must be promised $R_B \ge c/\Delta p$ to monitor. But why would the bank put money into the project at all? Couldn't it just be paid for its services? The lecture's answer is that the bank's stake $R_B$ must be *bought*. Let $I_B$ be the amount the bank contributes to the project, and let $\beta$ (beta) be the gross return the bank can earn by investing elsewhere in the economy, its outside option. A competitive bank is willing to contribute $I_B$ in exchange for a claim $R_B$ if its expected return, net of the monitoring cost, matches what $I_B$ would earn elsewhere:

$$
\beta I_B = p_H R_B - c .
$$

Now use the smallest stake that makes monitoring credible, $R_B = c/\Delta p$:

$$
\beta I_B = p_H \frac{c}{\Delta p} - c = c\left(\frac{p_H}{\Delta p} - 1\right) = c\,\frac{p_H - \Delta p}{\Delta p} = \frac{c\,p_L}{\Delta p},
$$

where the last step uses $p_H - \Delta p = p_H - (p_H - p_L) = p_L$. Dividing by $\beta$:

$$
I_B(\beta) = \frac{c\,p_L}{\beta\,\Delta p} .
$$

This is Problem Set 1's third Holmström–Tirole question.

> **Warning: a slip in the slides**
>
> On the slides that discuss what can go wrong, the minimum bank contribution is printed with $p_H$ in place of $p_L$ in the numerator. The derivation on the earlier slide, and the problem-set solution, give $c\,p_L/(\beta \Delta p)$, which is what the algebra above produces. The qualitative lessons drawn on those slides do not depend on the slip.

### Why less capital means no monitoring

Why is $I_B(\beta)$ a *minimum*? Suppose a bank contributes some amount $x$ and is paid competitively for it, so its claim $R_B(x)$ satisfies $p_H R_B(x) - c = \beta x$, that is,

$$
R_B(x) = \frac{\beta x + c}{p_H} .
$$

This claim is large enough for monitoring, $R_B(x) \ge c/\Delta p$, exactly when $\beta x + c \ge p_H c/\Delta p$, that is, $\beta x \ge c\,p_L/\Delta p$, that is, $x \ge I_B(\beta)$. A bank that puts in less than $I_B(\beta)$ holds too small a stake in the project's success to make its monitoring effort worthwhile, and so, rationally, it does not monitor. In the lecture's words, the bank's return would be insufficient to cover the cost of monitoring. *Bank capital is what makes the bank's promise to monitor credible*, just as the entrepreneur's net worth makes her promise to work credible.

The lecture draws a sharp conclusion: a bank that has no capital, contributes nothing of its own and finances all its loans by issuing deposits is useless, at least if the main reason banks exist is to monitor firms. Section 2.8 shows that Problem Set 1 refines this statement in an instructive way.

### Why the entrepreneur borrows no more than that from the bank

Bank money is expensive. To give the bank a net return of $\beta$, the entrepreneur must pay it, in expectation, $\beta I_B + c$: the bank's outside return *plus* its monitoring cost. Per dollar of bank money, the expected gross repayment is

$$
\frac{\beta I_B + c}{I_B} = \beta + \frac{c}{I_B} .
$$

The lecture's example takes $\beta = \gamma$: even then each bank dollar costs $\gamma + c/I_B$, more than the $\gamma$ that a dollar from small investors costs. Economists call bank money *informed capital* and small investors' money *uninformed capital*. Informed capital is needed only in the amount that makes monitoring credible, so the entrepreneur takes exactly $I_B(\beta)$ from the bank and raises the rest from small investors. The reason is the margin: once the stake is large enough, each extra bank dollar costs her $\beta$ in expected repayment (the stake must grow by $\beta/p_H$), while a dollar from small investors costs $\gamma$; when $\beta \ge \gamma$ the extra bank dollar is no cheaper.

### The minimum net worth with a bank

Small investors now put up $I - A - I_B(\beta)$ and can be promised at most $\mathcal{P}_m$. Their participation constraint is

$$
\gamma\left[I - A - I_B(\beta)\right] \le p_H\left(R - \frac{b + c}{\Delta p}\right).
$$

Solving for $A$ exactly as in Theorem 2.1:

> **Theorem 2.3 (minimum net worth with bank monitoring)**
>
> Suppose a bank with outside return $\beta$ can reduce the private benefit from $B$ to $b$ at cost $c$, and suppose $I - A - I_B(\beta) \ge 0$. The entrepreneur can finance her project with a bank contribution $I_B(\beta) = c\,p_L/(\beta\,\Delta p)$ and the rest from small investors, under a contract in which she works and the bank monitors, if and only if $A \ge \bar A(\gamma, \beta)$, defined below.

$$
\bar A(\gamma,\beta) = I - I_B(\beta) - \frac{p_H}{\gamma}\left(R - \frac{b + c}{\Delta p}\right).
$$

**Proof.** *Necessity:* the bank and entrepreneur IC constraints give $R_S \le \mathcal{P}_m$; combined with the small investors' IR constraint this is the displayed inequality, which rearranges to $A \ge \bar A(\gamma,\beta)$. *Sufficiency:* if $A \ge \bar A(\gamma,\beta)$, set $R_B = c/\Delta p$, let the bank contribute $I_B(\beta)$ (its IR then holds with equality, as computed above), set $R_S = \gamma[I - A - I_B(\beta)]/p_H$, which is at most $\mathcal{P}_m$ by the assumption on $A$, and give the entrepreneur $R_E = R - R_B - R_S \ge R - c/\Delta p - \mathcal{P}_m = b/\Delta p$. All four constraints hold. ∎

Theorem 2.3 is a statement about feasibility: every constraint of the bank and the small investors can be met. The entrepreneur must also want the deal, and by the computation just below her gain is $(p_H R - \gamma I) - c - (\beta - \gamma)I_B$, which does not depend on $A$. We assume this is positive, as it is in every example here.

The condition $I - A - I_B(\beta) \ge 0$ says the entrepreneur still needs small investors. The case where she and the bank together have more than $I$ is Problem Set 1's last question; Section 2.11 returns to it.

### Who prefers which kind of finance?

How much does the entrepreneur gain from a monitored project? Her expected payoff is $p_H R_E = p_H(R - R_B - R_S)$. Substitute $p_H R_B = \beta I_B + c$ and $p_H R_S = \gamma(I - A - I_B)$, and subtract what her own $A$ would earn in bonds:

$$
p_H R - (\beta I_B + c) - \gamma(I - A - I_B) - \gamma A = (p_H R - \gamma I) - c - (\beta - \gamma) I_B .
$$

With direct finance her gain is $p_H R - \gamma I$ (Theorem 2.1's proof). Monitoring costs her the monitoring cost $c$ and the premium $(\beta - \gamma)I_B$ on the bank's money. So when $\beta \ge \gamma$, an entrepreneur who *can* finance directly prefers to: the bank is used only by those who need it.

> **Worked example 2.5 (part 2): the bank's contribution and the new threshold**
>
> Let the bank's outside return be $\beta = 1.2$. The bank must contribute $I_B = (3 \times 0.6)/(1.2 \times 0.3) = 1.8/0.36 = 5$. Check its IR: $p_H R_B - c = 0.9 \times 10 - 3 = 6 = 1.2 \times 5$.
>
> Small investors can expect at most $p_H \mathcal{P}_m = 0.9 \times 110 = 99$, so they lend at most $99/1.125 = 88$ today. The threshold is $\bar A(\gamma,\beta) = 100 - 5 - 88 = 7$, far below the direct-finance threshold of 20.
>
> Take an engineer with $A = 12$: too poor for direct finance, rich enough with a bank. Small investors put in $100 - 12 - 5 = 83$ and need $p_H R_S = 1.125 \times 83 = 93.375$, so $R_S = 93.375/0.9 = 103.75$. The engineer keeps $R_E = 150 - 10 - 103.75 = 36.25 \ge 30$. Her expected payoff is $0.9 \times 36.25 = 32.625$ against $1.125 \times 12 = 13.5$ in bonds, a gain of $19.125$. The formula agrees: $22.5 - 3 - (1.2 - 1.125) \times 5 = 22.5 - 3 - 0.375 = 19.125$.
>
> The bank's expected gross return per dollar is $(6 + 3)/5 = 1.8 = 1.2 + 3/5$, far above the $1.125$ small investors get. That is the price of informed capital.

### Three classes of entrepreneur

Theorems 2.1 and 2.3 divide entrepreneurs by net worth into three groups, as the figure below shows for the cold-store economy.

- $A < \bar A(\gamma,\beta)$: not financed at all.
- $\bar A(\gamma,\beta) \le A < \bar A(\gamma)$: financed only with a monitoring bank (*intermediated finance*).
- $A \ge \bar A(\gamma)$: financed directly by small investors, which entrepreneurs prefer when $\beta \ge \gamma$.

<!-- visual:f2-4 -->

The horizontal axis is the entrepreneur's net worth, from 0 to the project cost 100. The two tick marks at 7 and 20 are the thresholds. The middle band, 13 units wide, is the contribution of banks to this economy: every entrepreneur in it runs a valuable project that would otherwise not exist. The dots mark the engineers of Worked examples 2.3 and 2.5.

The interactive below lets you change every parameter of the model and watch the two thresholds, the shares and the engineer's regime respond.

<!-- visual:i2-1 -->

Things to try: raise $b$ toward $B$ and watch the middle band shrink; raise $c$ and notice that the threshold with a bank moves less than you might expect, because the bank's required contribution $I_B$ grows too; push $p_L$ up toward $p_H$ and watch both thresholds climb past $I$ (at which point nobody is financed) as incentives become impossible to provide. For the bank threshold this needs $\beta \ge \gamma$ or similar; the cold-store numbers satisfy it.

## 2.8 When does monitoring help?

### The general condition

Banks lower the net worth an entrepreneur needs if and only if $\bar A(\gamma,\beta) < \bar A(\gamma)$. Subtract the two formulas. The $I$ cancels:

$$
\bar A(\gamma) - \bar A(\gamma,\beta) = I_B(\beta) + \frac{p_H}{\gamma}\left(\mathcal{P}_m - \mathcal{P}_0\right) = \frac{c\,p_L}{\beta\,\Delta p} - \frac{p_H}{\gamma}\cdot\frac{b + c - B}{\Delta p} .
$$

Factor out $1/\Delta p$:

$$
\bar A(\gamma) - \bar A(\gamma,\beta) = \frac{1}{\Delta p}\left[\frac{c\,p_L}{\beta} - \frac{p_H\,(b + c - B)}{\gamma}\right].
$$

Monitoring helps exactly when the bracket is positive. Two forces are at work. The first term is the bank's own money: the bank brings $I_B$ dollars into the project, which the entrepreneur does not need to find. The second term is the change in pledgeable income: positive help if $b + c < B$, a drag if $b + c > B$.

For the cold-store economy the bracket is $3 \times 0.6/1.2 - 0.9 \times (12 - 15)/1.125 = 1.5 + 2.4 = 3.9$, and $3.9/0.3 = 13 = 20 - 7$, the width of the middle band.

### Case b + c < B: a bank with no capital can still monitor

Problem Set 1 asks what happens when $b + c < B$. Then $\mathcal{P}_m > \mathcal{P}_0$ and both terms in the bracket are positive: monitoring always helps. More surprisingly, it helps *even if the bank has no capital at all*.

Here is why. What disciplines the bank is its stake $R_B \ge c/\Delta p$ in the project's success, not the money it put in. A bank with no capital can still be given that stake. Its incentive constraint holds, and its participation constraint holds too, since it expects $p_H R_B - c = c\,p_L/\Delta p \ge 0$ while contributing nothing. In the bracket, a bank that contributes nothing corresponds to $I_B = 0$; the problem-set solution notes that mathematically this is the limit $\beta \to \infty$, where $c\,p_L/\beta \to 0$. The threshold becomes

$$
\bar A(\gamma, \infty) = I - \frac{p_H}{\gamma}\,\mathcal{P}_m ,
$$

which is below $\bar A(\gamma)$ exactly when $\mathcal{P}_m > \mathcal{P}_0$, that is, when $b + c < B$. The entrepreneur gives the bank a stake worth $c\,p_L/\Delta p$ in expectation for free (economists call such an unearned payment a *rent*), because the monitoring it buys raises what small investors will lend by more than the stake costs.

How does this square with the lecture's statement that a capital-less bank is useless? The lecture's argument assumes banks are paid a competitive return on what they contribute; then a bank with no contribution earns no stake and has no reason to monitor. The problem set asks what happens if the stake is simply granted. Both are right within their assumptions. The robust lesson is that *what makes a monitor credible is having something to lose if the project fails*, and capital is the normal way a competitive bank comes to have it.

### Case b + c > B: monitoring that costs more than it saves

If $b + c > B$, monitoring *reduces* pledgeable income: the bank's required stake $c/\Delta p$ exceeds the saving $(B - b)/\Delta p$ on the entrepreneur's share. A bank without capital then makes things worse, since it shrinks what small investors can be promised, and, as the problem-set solution concludes, there is no monitoring.

A bank *with* capital can still help, through the first term of the bracket: its own money substitutes for the entrepreneur's. That happens when

$$
\frac{c\,p_L}{\beta} > \frac{p_H\,(b + c - B)}{\gamma} .
$$

Since $\beta$ appears in the denominator on the left, this is easier to satisfy when bank capital is cheap (low $\beta$). The 2014 Exam 1 asks the same question, "when does monitoring encourage more investment?", in the variable-scale version of the model of Section 2.10. There the bank's participation constraint is written without the monitoring cost, so its required contribution has $p_H$ where ours has $p_L$, and the answer comes out as $\gamma/\beta > (b + c - B)/c$. The exam's solution notes that both conventions were accepted. In either form, $b + c < B$ makes the right-hand side negative, so monitoring always helps.

> **Worked example 2.6: a bank with no capital, and an expensive monitor**
>
> *No capital.* In the cold-store economy, $b + c = 12 < 15$. A bank with no capital that is granted the stake $R_B = 10$ gives $\bar A(\gamma,\infty) = 100 - 0.9 \times 110/1.125 = 100 - 88 = 12 < 20$. Entrepreneurs with net worth between 12 and 20 are rescued by a bank that puts in nothing. The bank's rent is $c\,p_L/\Delta p = 3 \times 0.6/0.3 = 6$.
>
> *Expensive monitoring.* Suppose instead monitoring only lowers the private benefit to $b = 12$ and costs $c = 6$, so $b + c = 18 > 15$. Then $\mathcal{P}_m = 150 - 18/0.3 = 150 - 60 = 90 < 100$. A bank without capital gives $\bar A(\gamma,\infty) = 100 - 0.9 \times 90/1.125 = 100 - 72 = 28 > 20$: worse than no bank. But a bank with capital at $\beta = 1.2$ contributes $I_B = 6 \times 0.6/(1.2 \times 0.3) = 10$, and then $\bar A(\gamma,\beta) = 100 - 10 - 72 = 18 < 20$. Check with the bracket: $6 \times 0.6/1.2 = 3$ against $0.9 \times 3/1.125 = 2.4$; the difference $0.6$, divided by $\Delta p = 0.3$, is $2 = 20 - 18$.

## 2.9 Comparative statics: safe returns, net worth, bank capital and the crisis

### Asking "what if?" with derivatives

*Comparative statics* asks how an equilibrium changes when one parameter changes and everything else is held fixed. Our thresholds are explicit formulas, so we can answer with derivatives. Recall the two thresholds:

$$
\bar A(\gamma) = I - \frac{p_H\,\mathcal{P}_0}{\gamma}, \qquad \bar A(\gamma,\beta) = I - \frac{c\,p_L}{\beta\,\Delta p} - \frac{p_H\,\mathcal{P}_m}{\gamma} .
$$

A higher threshold means fewer entrepreneurs qualify.

### A higher safe return

The term $p_H \mathcal{P}_0/\gamma$ is $p_H\mathcal{P}_0$ times $\gamma^{-1}$, and the derivative of $\gamma^{-1}$ is $-\gamma^{-2}$. So

$$
\frac{\partial \bar A(\gamma)}{\partial \gamma} = \frac{p_H\,\mathcal{P}_0}{\gamma^{2}} > 0 \quad\text{whenever } \mathcal{P}_0 > 0 .
$$

A higher return on safe assets raises the net worth needed for direct finance, so *fewer projects can be financed directly*. This is a true/false question from the course's 2012 Quiz 1, and the official answer is "true", with the explanation that investors ask for higher returns and so less is left to give the entrepreneur incentives. In terms of borrowing capacity: the pledgeable income is unchanged, but it is worth less in today's money when investors' alternative pays more.

The same argument applies with a bank: $\partial \bar A(\gamma,\beta)/\partial\gamma = p_H \mathcal{P}_m/\gamma^2 > 0$.

### A higher return on bank capital

Only the bank's contribution depends on $\beta$:

$$
\frac{\partial \bar A(\gamma,\beta)}{\partial \beta} = \frac{c\,p_L}{\beta^{2}\,\Delta p} > 0 .
$$

If banks can earn more elsewhere, each of the bank's dollars must be paid a higher return, so for the same stake $R_B = c/\Delta p$ the bank hands over fewer of today's dollars. It contributes less, and the entrepreneur must find more of her own. (The stake does not change; what changes is how much money it buys.)

### The moral-hazard parameters

A larger private benefit raises the direct threshold: $\partial \bar A(\gamma)/\partial B = p_H/(\gamma\,\Delta p) > 0$. A higher success probability under shirking, $p_L$, shrinks $\Delta p$ and so lowers pledgeable income:

$$
\frac{\partial \mathcal{P}_0}{\partial p_L} = \frac{\partial}{\partial p_L}\left(R - \frac{B}{p_H - p_L}\right) = -\frac{B}{(p_H - p_L)^2} < 0 .
$$

This is the answer to a multiple-choice question on the 2014 Exam 1, which asks which change *lowers* pledgeable income: raising the chance that the project succeeds when the entrepreneur does not put in effort. It sounds like good news, but it makes effort matter less, and so it makes effort harder to reward.

The monitoring cost enters $\bar A(\gamma,\beta)$ twice, with opposite signs:

$$
\frac{\partial \bar A(\gamma,\beta)}{\partial c} = -\frac{p_L}{\beta\,\Delta p} + \frac{p_H}{\gamma\,\Delta p} = \frac{1}{\Delta p}\left(\frac{p_H}{\gamma} - \frac{p_L}{\beta}\right).
$$

A higher $c$ shrinks pledgeable income (second term) but also forces the bank to put in more capital (first term). The net effect is positive, so a higher monitoring cost makes investment harder, whenever $p_H/\gamma > p_L/\beta$; that holds in particular whenever $\beta \ge \gamma$, because $p_H > p_L$.

> **Worked example 2.7: a rise in the safe rate**
>
> In the cold-store economy, let the safe return rise from $\gamma = 1.125$ to $\gamma = 1.25$, with $\beta = 1.2$ unchanged. (Both standing assumptions still hold, since $105 < 125 < 135$.)
>
> Direct finance: $\bar A = 100 - 90/1.25 = 100 - 72 = 28$, up from 20. With a bank: $\bar A(\gamma,\beta) = 100 - 5 - 99/1.25 = 100 - 5 - 79.2 = 15.8$, up from 7.
>
> At the original $\gamma$ the derivatives are $90/1.125^2 = 90/1.265625 \approx 71.11$ and $99/1.265625 \approx 78.22$. A small rise to $\gamma = 1.15$ changes the direct threshold to $100 - 90/1.15 \approx 21.739$; the linear approximation $20 + 0.025 \times 71.11 \approx 21.778$ is close, slightly too high because $\bar A$ is concave in $\gamma$.
>
> For the monitoring cost: $\partial\bar A(\gamma,\beta)/\partial c = (0.9/1.125 - 0.6/1.2)/0.3 = (0.8 - 0.5)/0.3 = 1$. Raising $c$ from 3 to 4.5 gives $I_B = 4.5 \times 0.6/0.36 = 7.5$, $\mathcal{P}_m = 150 - 13.5/0.3 = 105$, and $\bar A(\gamma,\beta) = 100 - 7.5 - 0.9 \times 105/1.125 = 100 - 7.5 - 84 = 8.5$: up by exactly $1.5 \times 1$.

The figure below plots both thresholds against $\gamma$ across the whole range where the standing assumptions hold for the cold-store project.

<!-- visual:f2-5 -->

Both curves rise and flatten as $\gamma$ grows. The vertical gap between them is the band of entrepreneurs who need a bank. Here it equals $5 + 0.9 \times 10/\gamma = 5 + 9/\gamma$: the bank's own contribution of 5, which does not depend on $\gamma$, plus the extra 10 of pledgeable income that monitoring creates, converted into today's money. The gap narrows from about 13.5 at $\gamma = 1.06$ to about 11.9 at $\gamma = 1.30$, because a higher safe rate makes that extra pledgeable income worth less today. Notice also that near $\gamma = 1.06$ the bank threshold is close to zero: almost every engineer could be financed with a bank when safe assets pay little.

### What can go wrong

The lecture uses the model to list three ways intermediated finance can break down.

1. **Net worth falls.** Suppose the entrepreneur's contribution is real estate, say the land the project is built on. If real-estate prices fall, $A$ falls. Entrepreneurs who drop below $\bar A(\gamma)$ can no longer attract small investors alone and now need a bank; those who drop below $\bar A(\gamma,\beta)$ cannot invest at all.
2. **The monitoring cost is underestimated.** If a bank believes, or claims, that $c$ is smaller than it really is, it contributes too little. Ex post its stake is too small to make monitoring worthwhile, so it does not monitor, the entrepreneur's private benefit stays at $B$, and she shirks: $p = p_L$. The lecture's label for this case is subprime lending.
3. **Bank capital is short.** A bank that cannot put at least $I_B(\beta)$ into the project cannot credibly commit to monitor.

> **Worked example 2.8: an underestimated monitoring cost**
>
> In the cold-store economy the true monitoring cost is $c = 3$, but suppose the bank prices its loan as if $c = 1.5$. It contributes $1.5 \times 0.6/0.36 = 2.5$ and, paid competitively, receives the stake $R_B = (1.2 \times 2.5 + 1.5)/0.9 = 4.5/0.9 = 5$, which is $1.5/\Delta p$, the stake appropriate for the believed cost. Facing the true cost, monitoring pays $0.9 \times 5 - 3 = 1.5$, while not monitoring pays $0.6 \times 5 = 3$. The bank does not monitor. The engineer's share was designed for $b = 9$, so it is below $B/\Delta p = 50$, and she shirks.

### The crisis through the model's eyes

The lecture then argues that all three things went wrong before and during the 2007–08 crisis.

- *Banks' stakes shrank.* Before the crisis, banks reduced their direct investment in the projects they financed by selling their loans to other investors: *securitization*, which assembles many mortgages into a single security. The benefit was less exposure to risk; the cost was a weaker incentive to monitor. The course's crisis slides draw the extreme case: a bank that has sold the mortgage, with no capital left in it ($I_B = 0$), has no incentive to monitor the homeowner.
- *Bank capital fell during the crisis*, leaving banks less capital for direct lending.
- *Asset prices fell*, real estate above all, cutting the net worth $A$ that entrepreneurs could commit.

Notice how securitization fits the zero-capital discussion of Section 2.8. What disciplines a bank is a *retained stake* in the project's success. Selling the loan sells the stake; it is not the same as a capital-less bank that keeps $R_B$. In the model, a bank with no stake is a bank that does not monitor.

The 2014 Exam 1 tests the same list from the other side: of a fall in entrepreneurs' net worth, an unexpected rise in monitoring costs, a fall in bank capital and a reduction in entrepreneurs' private benefit, only the last does not make investment more difficult. Our derivatives agree: $\partial\bar A/\partial B > 0$, so a smaller $B$ *lowers* the threshold.

## 2.10 A project of any size

### The variable-scale model

So far each project had a fixed size $I$. The 2014 Exam 1 asks what happens if a project can be run at any scale. With an investment of $I$ the project returns $RI$ if it succeeds and 0 otherwise, and the private benefit of shirking is $BI$. Now $R$ and $B$ are *per dollar invested*. The entrepreneur has net worth $A_0$.

First, is the project worth doing, and at what size? Total expected payoffs (output plus private benefits) are $p_H R I$ with effort, $p_L R I + BI$ without, and $\gamma I$ if the money goes into bonds. The diligent project is best if

$$
p_H R I > p_L R I + B I \qquad\text{and}\qquad p_H R I > \gamma I .
$$

Every term contains $I$, so dividing by $I > 0$ removes it: the conditions $p_H R > p_L R + B$ and $p_H R > \gamma$ say nothing about scale. With constant returns, if one dollar is worth investing, so is a million.

### The minimum net worth is proportional to scale

The incentive constraint scales too. The argument of Section 2.3 with $BI$ in place of $B$ gives $R_E(I) \ge BI/\Delta p$, so pledgeable income is

$$
R_S(I) = RI - \frac{BI}{\Delta p} = \left(R - \frac{B}{\Delta p}\right) I .
$$

Investors' participation constraint is $\gamma(I - A_0) \le p_H R_S(I)$. Expanding and collecting the terms in $I$:

$$
\gamma I - \gamma A_0 \le p_H\left(R - \frac{B}{\Delta p}\right) I
\quad\Longleftrightarrow\quad
A_0 \ge \left[1 - \frac{p_H}{\gamma}\left(R - \frac{B}{\Delta p}\right)\right] I = \alpha I ,
$$

where we divided by $\gamma > 0$ and defined (with the exam's notation)

$$
\alpha = 1 - \frac{p_H}{\gamma}\left(R - \frac{B}{\Delta p}\right).
$$

The minimum net worth $A(I) = \alpha I$ is proportional to scale. An entrepreneur who wants to grow as large as possible picks the largest $I$ allowed:

$$
I = \frac{A_0}{\alpha} .
$$

This needs $0 < \alpha \le 1$. If $\alpha \le 0$, borrowing capacity per dollar is at least one dollar and the scale is unbounded: the model then says the project can grow without limit, a sign that constant returns are no longer a reasonable assumption.

In the language of Chapter 1, $1/\alpha$ is the entrepreneur's **leverage**: total assets $I$ divided by her equity $A_0$. Moral hazard sets a ceiling on leverage. It also means that any fall in net worth is multiplied: lose one dollar of $A_0$ and investment falls by $1/\alpha$ dollars. Chapter 5 builds a whole theory of amplification on this kind of multiplier.

### Adding a bank

Let a bank reduce the private benefit from $BI$ to $bI$ at cost $cI$. Its incentive constraint is $R_B(I) \ge cI/\Delta p$, its contribution (with the monitoring cost in its participation constraint, as in Section 2.7) is $I_B = c\,p_L I/(\beta\,\Delta p)$, and the small investors' constraint $\gamma(I - I_B - A_0) \le p_H(R - (b + c)/\Delta p)I$ gives $A_0 \ge \alpha' I$ with

$$
\alpha' = 1 - \frac{c\,p_L}{\beta\,\Delta p} - \frac{p_H}{\gamma}\left(R - \frac{b + c}{\Delta p}\right).
$$

Monitoring encourages more investment exactly when $\alpha' < \alpha$, which is the per-dollar version of the bracket condition of Section 2.8. On the exam, the bank's participation constraint is written as $p_H R_B \ge \beta I_B$, leaving out the monitoring cost, which turns $p_L$ into $p_H$ in the middle term.

> **Worked example 2.9: how big a cold store?**
>
> Make the cold store scalable: per dollar, $R = 1.5$ and $B = 0.15$, with $p_H = 0.9$, $p_L = 0.6$ and $\gamma = 1.125$ as before. Then $B/\Delta p = 0.5$, pledgeable income per dollar is $1.5 - 0.5 = 1$, and
>
> $\alpha = 1 - (0.9/1.125) \times 1 = 1 - 0.8 = 0.2$.
>
> Leverage is capped at $1/0.2 = 5$. An engineer with $A_0 = 7$ can build a store of size $35$.
>
> With a bank ($b = 0.09$, $c = 0.03$ per dollar, $\beta = 1.2$): $(b + c)/\Delta p = 0.12/0.3 = 0.4$, the bank's contribution per dollar is $0.03 \times 0.6/(1.2 \times 0.3) = 0.05$, and
>
> $\alpha' = 1 - 0.05 - 0.8 \times (1.5 - 0.4) = 1 - 0.05 - 0.88 = 0.07$.
>
> Now $A_0 = 7$ supports $I = 7/0.07 = 100$, with the bank contributing $0.05 \times 100 = 5$. This is the fixed-size cold store again: at scale 100 the per-dollar numbers reproduce the fixed-size economy, and $\alpha \times 100 = 20$ and $\alpha' \times 100 = 7$ are its two thresholds. Under the exam's convention the middle term would be $0.9 \times 0.03/0.36 = 0.075$, giving $\alpha' = 0.045$.

## 2.11 Poor in net worth, rich in bank capital

Problem Set 1 ends with a corner case: what happens to an entrepreneur with $A < \bar A(\gamma)$ but $A + I_B > I$? She cannot finance directly, yet her own money plus the bank's required contribution already exceed the project's cost. The official answer: such firms demand only informed capital (the bank's) and invest their excess funds in the market.

Let us check the logic. Suppose the bank contributes $x$ with $I - A \le x$, and receives the stake $R_B = c/\Delta p$ that makes it monitor. Small investors are not needed. The entrepreneur keeps $R_E = R - c/\Delta p$, which satisfies her incentive constraint provided $\mathcal{P}_m \ge 0$, and she puts the surplus $A + x - I$ into bonds. The bank participates if $p_H R_B - c = c\,p_L/\Delta p \ge \beta x$, that is, if $x \le I_B(\beta)$. Her expected payoff,

$$
p_H\left(R - \frac{c}{\Delta p}\right) + \gamma\,(A + x - I),
$$

increases with $x$ as long as the stake stays at $c/\Delta p$, that is for $x \le I_B(\beta)$. Beyond $I_B(\beta)$ the bank would need a bigger stake, and each extra bank dollar costs her $\beta$ while earning only $\gamma$ in bonds, so when $\beta \ge \gamma$ she stops at $x = I_B(\beta)$. With any smaller $x$ the bank would earn more than its outside return for the same stake; a competing bank would offer more money for it. So she takes exactly the bank's minimum contribution and parks what she does not need, as the problem set says.

> **Warning: beyond the course, when can this case happen?**
>
> The corner case sits uneasily with the standing assumptions. Exercise 16 shows that if $p_L R + B < \gamma I$ and $\beta \ge \gamma$, then $A < \bar A(\gamma)$ together with $A + I_B > I$ forces the monitoring cost to exceed the project's surplus, $c > p_H R - \gamma I$; the entrepreneur would then rather not invest at all. So the case is economically relevant only when bank capital's outside return is lower than the safe rate, $\beta < \gamma$. This is the author's analysis, not a claim made in the course materials.

## 2.12 Exercises

Several exercises use a second economy, which we call **economy E**: $I = 30$, $R = 50$, $p_H = 0.8$, $p_L = 0.5$, $B = 6$, $\gamma = 1.2$. Others use the cold-store economy of the chapter ($I = 100$, $R = 150$, $p_H = 0.9$, $p_L = 0.6$, $B = 15$, $\gamma = 1.125$, and with a bank $b = 9$, $c = 3$, $\beta = 1.2$).

1. **(Concept)** (a) Explain why Robinson Crusoe's economy needs neither a financial system nor monitoring. (b) With direct finance, on which balance sheets do a firm's bonds appear, and on which side? (c) Name the two kinds of heterogeneity the course uses to explain why banks exist, and say which chapter of this book studies each.
2. **(Computation)** For economy E: (a) check the two standing assumptions; (b) find the smallest share $R_E$ that makes the entrepreneur work; (c) compute the pledgeable income $\mathcal{P}_0$ and the threshold $\bar A(\gamma)$; (d) for an entrepreneur with $A = 14$, find the competitive contract $(R_S, R_E)$, check that she works, and compute her gain over bonds; (e) explain why an entrepreneur with $A = 8$ is not financed.
3. **(Concept)** (a) What happens to the incentive constraint, the pledgeable income and $\bar A(\gamma)$ if $B = 0$? (b) What happens as $p_L$ approaches $p_H$, and why does it make economic sense? (c) Why can't small investors simply write "the entrepreneur shall work hard" into the contract? (d) Explain in words why the entrepreneur's minimum share is $B/\Delta p$ and not $B$.
4. **(Proof)** Prove that, under the standing assumptions, there is no contract $(R_E, R_S)$ with $R_E + R_S = R$ under which the entrepreneur shirks and which leaves small investors with at least $\gamma(I - A)$ and the entrepreneur with at least $\gamma A$ in expectation. Explain why this closes the gap left open in the proof of Theorem 2.2.
5. **(Computation)** Add a bank to economy E, with $b = 3$, $c = 1.2$ and $\beta = 1.25$. Compute (a) the minimum shares $R_E$ and $R_B$; (b) the pledgeable income $\mathcal{P}_m$; (c) the bank's contribution $I_B(\beta)$, and check the bank's participation constraint; (d) the threshold $\bar A(\gamma,\beta)$; (e) the bank's expected gross return per dollar contributed; (f) for $A = 6$, the contract $(R_E, R_B, R_S)$ and the entrepreneur's gain, checked against the formula of Section 2.7.
6. **(Proof)** (Adapted from Problem Set 1.) Derive the minimum bank contribution $I_B(\beta) = c\,p_L/(\beta\,\Delta p)$. Then show that a competitively paid bank that contributes $x < I_B(\beta)$ strictly prefers not to monitor.
7. **(Computation)** (Adapted from Problem Set 1.) In economy E: (a) with $b = 3$ and $c = 1.2$, compute $\bar A(\gamma,\infty)$ for a bank with no capital that is granted the stake $c/\Delta p$, and the bank's rent; (b) with $b = 4.5$ and $c = 2.4$, show that a capital-less bank raises the threshold above $\bar A(\gamma)$, but a bank with $\beta = 1.25$ lowers it, and confirm with the bracket formula of Section 2.8.
8. **(Proof)** (Adapted from 2014 Exam 1.) (a) Derive the formula $\bar A(\gamma) - \bar A(\gamma,\beta) = \frac{1}{\Delta p}\left[c\,p_L/\beta - p_H(b + c - B)/\gamma\right]$. (b) Deduce that if $b + c < B$, monitoring lowers the threshold for every $\beta > 0$. (c) Suppose instead the bank's contribution is $p_H c/(\beta\,\Delta p)$, as on the exam. Show that monitoring lowers the threshold if and only if $\gamma/\beta > (b + c - B)/c$.
9. **(Concept)** True or false? Justify each answer with the model. (a) An increase in the return on safe assets $\gamma$ decreases the number of projects that can be financed by small investors alone (adapted from the 2012 Quiz 1). (b) Increasing the chance that the project succeeds when the entrepreneur does not put in effort lowers pledgeable income (adapted from 2014 Exam 1). (c) A reduction in entrepreneurs' private benefit makes investment more difficult. (d) A bank that holds no stake in the project's success will still monitor if monitoring is cheap enough. (e) If $b + c > B$, banks can never help entrepreneurs.
10. **(Computation)** In the cold-store economy: (a) evaluate $\partial\bar A(\gamma)/\partial\gamma$, $\partial\bar A(\gamma,\beta)/\partial\beta$, $\partial\bar A(\gamma)/\partial B$ and $\partial\bar A(\gamma,\beta)/\partial c$ at the baseline; (b) use the $\beta$-derivative to estimate $\bar A(\gamma,\beta)$ at $\beta = 1.5$, compute the exact value, and explain the sign of the error; (c) do the same for $B$ rising from 15 to 18 in $\bar A(\gamma)$, and explain why the estimate is exact.
11. **(Application)** Four engineers in the cold-store economy have net worth 5, 12, 18 and 22. (a) Classify each at baseline (no finance, bank finance, direct finance) and compute total investment. (b) A real-estate crash cuts every net worth by 30 percent. Classify again. (c) In addition, banks' capital falls so that no bank can put more than 3 into a project. Classify again and compute total investment. (d) Explain in terms of the model why securitizing a loan removes the bank's incentive to monitor.
12. **(Computation)** (Adapted from Problem Set 1.) In economy E an entrepreneur has $A = 7$. A planner transfers 3 from small investors to her. (a) How much must she then borrow? (b) How much must small investors expect back to be no worse off overall? (c) What is the most she can credibly promise, and what is the shortfall? (d) What share $R_E$ would a contract paying investors enough leave her, and what would she do?
13. **(Application)** (Adapted from Problem Set 1.) In the cold-store economy *without* banks, ten entrepreneurs each have net worth 15. (a) How many projects are started? (b) A planner who cares only about investment redistributes wealth among the entrepreneurs. What is the largest number of projects she can get started, and what is total investment? (c) Compute the change in total expected surplus, the gain of each recipient and the total loss of the donors, and check that they add up. (d) Is this a Pareto improvement? (e) What changes if banks with $b = 9$, $c = 3$, $\beta = 1.2$ exist?
14. **(Computation)** (Adapted from 2014 Exam 1.) A scalable project has, per dollar invested, $R = 1.6$ and $B = 0.2$, with $p_H = 0.8$, $p_L = 0.4$ and $\gamma = 1.2$. The entrepreneur has $A_0 = 8$. (a) Compute $\alpha$, the maximum scale and the maximum leverage without banks. (b) A bank can cut the private benefit to $b = 0.075$ per dollar at cost $c = 0.025$ per dollar, with $\beta = 1.25$. Compute $\alpha'$, the maximum scale, the bank's contribution and the leverage. (c) What would $\alpha'$ and the scale be under the exam's convention? (d) By how much does investment fall, with and without a bank, if $A_0$ falls by 1?
15. **(Proof)** (Adapted from 2014 Exam 1.) In the variable-scale model: (a) show that the conditions for the diligent project to be socially best do not depend on $I$; (b) show that the minimum net worth for scale $I$ is $\alpha I$ and that the maximum scale is $A_0/\alpha$ when $0 < \alpha \le 1$; (c) show that $\alpha - \alpha'$ equals the per-dollar bracket of Section 2.8 divided by $\Delta p$, and deduce that monitoring raises the maximum scale whenever $b + c < B$ and $\alpha' > 0$.
16. **(Proof, harder)** (Beyond the course, built on Problem Set 1's last question.) Assume $p_H R > \gamma I$, $p_L R + B < \gamma I$ and $\beta \ge \gamma$, and let $\rho = p_H R - \gamma I > 0$ (rho). Suppose $A < \bar A(\gamma)$ and $A + I_B(\beta) > I$. (a) Show that $c\,p_L/(\beta\,\Delta p) > (p_H/\gamma)\mathcal{P}_0$. (b) Show that $\mathcal{P}_0 > \rho/\Delta p$ and deduce $c > (\beta/\gamma)(p_H/p_L)\rho > \rho$. (c) Show that the entrepreneur's best gain from bank-only finance, $\rho - p_H c/\Delta p + \gamma\,c\,p_L/(\beta\,\Delta p)$, is at most $\rho - c$, and conclude that she prefers not to invest.

### Solutions

> **Solution 2.1**
>
> (a) Robinson owns his project and runs it himself. There is nobody to borrow from or lend to, so there is no financial system, and since the owner of the capital is also the manager there is no delegation: he bears every consequence of his own effort, so nobody needs to check on him. His balance sheet is projects on the asset side and his own equity on the liability side.
>
> (b) The bonds are a liability (debt) on the firm's balance sheet and an asset on the household's balance sheet. The same holds for the firm's shares, which are equity of the firm and an asset of the household.
>
> (c) Heterogeneity in skills (entrepreneurs versus owners of capital), studied in this chapter through the Holmström–Tirole model; and heterogeneity in liquidity needs (some want liquid deposits, others long loans), studied in Chapter 3 through the Diamond–Dybvig model of maturity transformation.

> **Solution 2.2**
>
> (a) $p_H R = 0.8 \times 50 = 40$, $\gamma I = 1.2 \times 30 = 36$, $p_L R + B = 0.5 \times 50 + 6 = 31$. Since $40 > 36 > 31$, both assumptions hold.
>
> (b) $\Delta p = 0.3$, so $R_E \ge B/\Delta p = 6/0.3 = 20$.
>
> (c) $\mathcal{P}_0 = 50 - 20 = 30$. Investors can expect at most $0.8 \times 30 = 24$, worth $24/1.2 = 20$ today. So $\bar A(\gamma) = 30 - 20 = 10$.
>
> (d) She borrows $30 - 14 = 16$. Competition sets $p_H R_S = 1.2 \times 16 = 19.2$, so $R_S = 19.2/0.8 = 24$ and $R_E = 50 - 24 = 26 \ge 20$. Working pays $0.8 \times 26 = 20.8$; shirking pays $0.5 \times 26 + 6 = 13 + 6 = 19$; she works. Her gain over bonds is $20.8 - 1.2 \times 14 = 20.8 - 16.8 = 4$, which equals $p_H R - \gamma I = 40 - 36$.
>
> (e) She would need $30 - 8 = 22$, so investors would require $R_S = 1.2 \times 22/0.8 = 33$, above the pledgeable 30. Any such contract leaves her $R_E \le 17 < 20$, so she would shirk. Equivalently, $8 < \bar A(\gamma) = 10$.

> **Solution 2.3**
>
> (a) With $B = 0$ the constraint is $R_E \ge 0$, which every contract satisfies. Pledgeable income is the whole return, $\mathcal{P}_0 = R$, and $\bar A(\gamma) = I - p_H R/\gamma < 0$ because $p_H R > \gamma I$. Every entrepreneur is financed: without a private benefit there is no moral hazard.
>
> (b) As $p_L \to p_H$, $\Delta p \to 0$ and $B/\Delta p \to \infty$, so $\mathcal{P}_0 \to -\infty$ and $\bar A(\gamma) \to \infty$: no entrepreneur can be financed. Economically, if effort barely changes the chance of success, then success is almost no evidence of effort, and rewarding success hardly rewards effort. The reward needed to beat the private benefit becomes impossibly large.
>
> (c) Effort cannot be observed by investors, and so it cannot be verified by a court either. A contract can only be enforced on things both parties and a judge can see, here the project's outcome. A clause about effort would be unenforceable.
>
> (d) Working does not guarantee the reward; it only raises the probability of getting it by $\Delta p$. The expected value of working instead of shirking is $\Delta p \, R_E$, and it must cover the sure private benefit $B$. So $R_E$ must be $B$ scaled up by $1/\Delta p$.

> **Solution 2.4**
>
> Suppose the entrepreneur shirks under the contract. Then investors expect $p_L R_S$ and the entrepreneur expects $p_L R_E + B$. If both are at least their outside options, then $p_L R_S \ge \gamma(I - A)$ and $p_L R_E + B \ge \gamma A$. Adding the two inequalities and using $R_E + R_S = R$:
>
> $p_L R + B \ge \gamma(I - A) + \gamma A = \gamma I$,
>
> which contradicts the standing assumption $p_L R + B < \gamma I$. So no such contract exists.
>
> In Theorem 2.2 the transfer $\tau$ changes who holds the money but not the totals. For a Pareto improvement, investors as a group must expect at least $\gamma(I - A)$ (they gave up $\tau$ plus the loan $I - A - \tau$), and the entrepreneur must expect at least $\gamma A$, what she would have had without the transfer. If she shirks, adding these two requirements gives exactly the same contradiction. So a shirking contract cannot rescue the planner either, and the proof of Theorem 2.2, which only considered contracts under which she works, is complete.

> **Solution 2.5**
>
> (a) $R_E \ge b/\Delta p = 3/0.3 = 10$ and $R_B \ge c/\Delta p = 1.2/0.3 = 4$.
>
> (b) $\mathcal{P}_m = 50 - 10 - 4 = 36$, up from $\mathcal{P}_0 = 30$ (here $b + c = 4.2 < 6 = B$).
>
> (c) $I_B = 1.2 \times 0.5/(1.25 \times 0.3) = 0.6/0.375 = 1.6$. Bank's IR: $p_H R_B - c = 0.8 \times 4 - 1.2 = 3.2 - 1.2 = 2$ and $\beta I_B = 1.25 \times 1.6 = 2$. It holds with equality.
>
> (d) Small investors expect at most $0.8 \times 36 = 28.8$, worth $28.8/1.2 = 24$ today. $\bar A(\gamma,\beta) = 30 - 1.6 - 24 = 4.4$.
>
> (e) $(\beta I_B + c)/I_B = (2 + 1.2)/1.6 = 2$, which is $\beta + c/I_B = 1.25 + 0.75$.
>
> (f) Small investors put in $30 - 6 - 1.6 = 22.4$ and need $p_H R_S = 1.2 \times 22.4 = 26.88$, so $R_S = 33.6 \le 36$. With $R_B = 4$, the entrepreneur keeps $R_E = 50 - 4 - 33.6 = 12.4 \ge 10$. Her gain: $0.8 \times 12.4 - 1.2 \times 6 = 9.92 - 7.2 = 2.72$. Formula: $(40 - 36) - 1.2 - (1.25 - 1.2) \times 1.6 = 4 - 1.2 - 0.08 = 2.72$.

> **Solution 2.6**
>
> The bank monitors if $p_H R_B - c \ge p_L R_B$, i.e. $R_B \ge c/\Delta p$. A competitive bank contributing $I_B$ requires $\beta I_B = p_H R_B - c$. At the smallest credible stake, $\beta I_B = p_H c/\Delta p - c = c(p_H - \Delta p)/\Delta p = c\,p_L/\Delta p$, so $I_B(\beta) = c\,p_L/(\beta\,\Delta p)$.
>
> Now let the bank contribute $x$ and be paid competitively: $p_H R_B(x) - c = \beta x$, so $R_B(x) = (\beta x + c)/p_H$. Monitoring beats not monitoring by $\Delta p\,R_B(x) - c$. This is negative exactly when $R_B(x) < c/\Delta p$, i.e. $\beta x + c < p_H c/\Delta p$, i.e. $\beta x < c\,p_L/\Delta p$, i.e. $x < I_B(\beta)$. So for $x < I_B(\beta)$ the bank strictly prefers not to monitor.

> **Solution 2.7**
>
> (a) With $b = 3$, $c = 1.2$: $\mathcal{P}_m = 36$ (Solution 2.5), so $\bar A(\gamma,\infty) = 30 - 0.8 \times 36/1.2 = 30 - 24 = 6 < 10$. The bank contributes nothing and expects $p_H R_B - c = 0.8 \times 4 - 1.2 = 2$, which equals the rent $c\,p_L/\Delta p = 1.2 \times 0.5/0.3 = 2$.
>
> (b) With $b = 4.5$, $c = 2.4$: $b + c = 6.9 > 6 = B$. Then $(b + c)/\Delta p = 6.9/0.3 = 23$ and $\mathcal{P}_m = 27 < 30$. A capital-less bank gives $\bar A(\gamma,\infty) = 30 - 0.8 \times 27/1.2 = 30 - 18 = 12 > 10$: worse than no bank. With $\beta = 1.25$, $I_B = 2.4 \times 0.5/(1.25 \times 0.3) = 1.2/0.375 = 3.2$, so $\bar A(\gamma,\beta) = 30 - 3.2 - 18 = 8.8 < 10$. Bracket: $c\,p_L/\beta = 1.2/1.25 = 0.96$ and $p_H(b + c - B)/\gamma = 0.8 \times 0.9/1.2 = 0.6$; $(0.96 - 0.6)/0.3 = 1.2 = 10 - 8.8$.

> **Solution 2.8**
>
> (a) Subtract: $\bar A(\gamma) - \bar A(\gamma,\beta) = I_B(\beta) + (p_H/\gamma)(\mathcal{P}_m - \mathcal{P}_0)$. Since $\mathcal{P}_m - \mathcal{P}_0 = (B - b - c)/\Delta p = -(b + c - B)/\Delta p$ and $I_B(\beta) = c\,p_L/(\beta\,\Delta p)$, factoring out $1/\Delta p$ gives the formula.
>
> (b) If $b + c < B$, the term $-p_H(b + c - B)/\gamma$ is positive, and $c\,p_L/\beta > 0$. The bracket is positive for every $\beta > 0$, so $\bar A(\gamma,\beta) < \bar A(\gamma)$.
>
> (c) With contribution $p_H c/(\beta\,\Delta p)$ the difference becomes $\frac{p_H}{\Delta p}\left[c/\beta - (b + c - B)/\gamma\right]$. This is positive iff $c/\beta > (b + c - B)/\gamma$. Multiplying both sides by $\gamma/c > 0$ preserves the inequality and gives $\gamma/\beta > (b + c - B)/c$.

> **Solution 2.9**
>
> (a) True. $\partial\bar A(\gamma)/\partial\gamma = p_H\mathcal{P}_0/\gamma^2 > 0$ when pledgeable income is positive: a higher safe return makes investors demand more, leaving less to incentivize the entrepreneur, so the threshold rises and fewer entrepreneurs qualify.
>
> (b) True. $\partial\mathcal{P}_0/\partial p_L = -B/(\Delta p)^2 < 0$: effort matters less, so it takes a larger share to motivate it.
>
> (c) False. $\partial\bar A(\gamma)/\partial B = p_H/(\gamma\,\Delta p) > 0$, so a smaller $B$ lowers the threshold and makes investment easier. This is why it is the correct answer to the 2014 exam's question about what does *not* make investment harder in a crisis.
>
> (d) False. With no stake, $R_B = 0$: monitoring pays $-c < 0$, not monitoring pays $0$. However cheap, monitoring is never chosen unless $c = 0$.
>
> (e) False. With capital, a bank brings its own money; Worked example 2.6 and Exercise 7(b) show it can lower the threshold even when $b + c > B$.

> **Solution 2.10**
>
> (a) $\partial\bar A(\gamma)/\partial\gamma = p_H\mathcal{P}_0/\gamma^2 = 90/1.265625 = 640/9 \approx 71.11$. $\partial\bar A(\gamma,\beta)/\partial\beta = c\,p_L/(\beta^2\Delta p) = 1.8/(1.44 \times 0.3) = 1.8/0.432 = 25/6 \approx 4.167$. $\partial\bar A(\gamma)/\partial B = p_H/(\gamma\,\Delta p) = 0.9/0.3375 = 8/3 \approx 2.667$. $\partial\bar A(\gamma,\beta)/\partial c = (0.8 - 0.5)/0.3 = 1$.
>
> (b) Estimate: $7 + 0.3 \times 25/6 = 7 + 1.25 = 8.25$. Exact: $I_B = 1.8/(1.5 \times 0.3) = 4$, so $\bar A(\gamma,\beta) = 100 - 4 - 88 = 8$. The estimate is too high because $\bar A(\gamma,\beta)$ is concave in $\beta$ (its second derivative $-2c\,p_L/(\beta^3\Delta p)$ is negative), so the tangent line lies above the curve.
>
> (c) Estimate: $20 + 3 \times 8/3 = 28$. Exact: $B/\Delta p = 60$, $\mathcal{P}_0 = 90$, $\bar A = 100 - 0.9 \times 90/1.125 = 100 - 72 = 28$. They agree because $\bar A(\gamma)$ is a linear function of $B$.

> **Solution 2.11**
>
> (a) Thresholds 7 and 20. Net worth 5: not financed. 12 and 18: bank finance. 22: direct finance. Three projects, total investment 300.
>
> (b) New net worth: $3.5$, $8.4$, $12.6$, $15.4$. Now $3.5$: not financed; $8.4$, $12.6$ and $15.4$: bank finance. The engineer who was rich enough for direct finance now needs a bank. Investment is still 300, but every project now depends on banks.
>
> (c) Banks need to contribute $I_B = 5 > 3$ to monitor credibly, so no bank monitors and only direct finance remains, with threshold 20. All four engineers are below 20: nobody is financed and investment falls from 300 to 0. The two shocks together are far worse than either alone.
>
> (d) Securitization sells the loan, and with it the bank's claim $R_B$ on the project's success. With no stake, the bank's payoff no longer depends on whether the project succeeds, so it saves the monitoring cost and does not monitor. The entrepreneur's private benefit returns to $B$, her share was set for $b$, and she shirks: $p = p_L$.

> **Solution 2.12**
>
> (a) After the transfer she has $10 = \bar A(\gamma)$ and borrows $30 - 10 = 20$.
>
> (b) Investors as a group gave up $3 + 20 = 23$ today, so they need $1.2 \times 23 = 27.6$ in expectation.
>
> (c) At most $p_H\mathcal{P}_0 = 0.8 \times 30 = 24$. Shortfall: $27.6 - 24 = 3.6 = 1.2 \times 3$, the transfer grown at the safe rate.
>
> (d) Investors would need $R_S = 27.6/0.8 = 34.5$, leaving $R_E = 50 - 34.5 = 15.5 < 20$. She would shirk (working pays $12.4$, shirking $7.75 + 6 = 13.75$), and the contract would not deliver what it promised.

> **Solution 2.13**
>
> (a) Each has $15 < 20$: no projects.
>
> (b) Total wealth is $150$, and each project needs an entrepreneur with $20$. At most $\lfloor 150/20 \rfloor = 7$ projects (the brackets mean "round down"), using $140$ and leaving $10$. Investment rises from $0$ to $700$.
>
> (c) Each project adds $p_H R - \gamma I = 22.5$, so total expected surplus rises by $7 \times 22.5 = 157.5$. Each recipient goes from $15$ to $20$; financed directly, she expects $p_H R - \gamma(100 - 20) = 135 - 90 = 45$ instead of $1.125 \times 15 = 16.875$, a gain of $28.125$. The three donors give $35$ in total, losing $1.125 \times 35 = 39.375$. Net: $7 \times 28.125 - 39.375 = 196.875 - 39.375 = 157.5$.
>
> (d) No: the donors are worse off. It raises investment and total expected output but is not a Pareto improvement, consistent with Theorem 2.2.
>
> (e) With banks the threshold is 7, so all ten engineers ($15 \ge 7$) are financed without any redistribution: investment is $1000$, and each gains $19.125$, total $191.25$. The monitoring technology achieves what redistribution could not.

> **Solution 2.14**
>
> (a) $\Delta p = 0.4$, $B/\Delta p = 0.5$, pledgeable income per dollar $1.6 - 0.5 = 1.1$. $\alpha = 1 - (0.8/1.2) \times 1.1 = 1 - 11/15 = 4/15 \approx 0.2667$. Maximum scale $8/(4/15) = 30$; leverage $15/4 = 3.75$.
>
> (b) $(b + c)/\Delta p = 0.1/0.4 = 0.25$, so $\mathcal{P}_m$ per dollar is $1.35$. Bank contribution per dollar: $0.025 \times 0.4/(1.25 \times 0.4) = 0.02$. $\alpha' = 1 - 0.02 - (2/3) \times 1.35 = 1 - 0.02 - 0.9 = 0.08$. Maximum scale $8/0.08 = 100$, bank contribution $0.02 \times 100 = 2$, leverage $1/0.08 = 12.5$.
>
> (c) Middle term $p_H c/(\beta\,\Delta p) = 0.8 \times 0.025/0.5 = 0.04$, so $\alpha' = 1 - 0.04 - 0.9 = 0.06$ and the scale is $8/0.06 \approx 133.33$.
>
> (d) Investment is $A_0$ times leverage, so it falls by $3.75$ without a bank and by $12.5$ with one (under the class convention). Higher leverage means larger amplification.

> **Solution 2.15**
>
> (a) The conditions $p_H R I > p_L R I + BI$ and $p_H R I > \gamma I$ have $I > 0$ in every term; dividing by $I$ gives $p_H R > p_L R + B$ and $p_H R > \gamma$, which do not involve $I$.
>
> (b) IC: $p_H R_E \ge p_L R_E + BI$ gives $R_E \ge BI/\Delta p$, so $R_S(I) \le (R - B/\Delta p)I$. Investors' IR: $\gamma(I - A_0) \le p_H R_S(I) \le p_H(R - B/\Delta p)I$. Rearranging, $\gamma A_0 \ge [\gamma - p_H(R - B/\Delta p)]I$; dividing by $\gamma$ gives $A_0 \ge \alpha I$. Sufficiency follows as in Theorem 2.1 with $R_S(I) = \gamma(I - A_0)/p_H$. If $0 < \alpha \le 1$, the feasible scales are $I \le A_0/\alpha$, so the maximum is $A_0/\alpha$.
>
> (c) $\alpha - \alpha' = \frac{c\,p_L}{\beta\,\Delta p} + \frac{p_H}{\gamma}\left(\mathcal{P}_m - \mathcal{P}_0\right) = \frac{1}{\Delta p}\left[\frac{c\,p_L}{\beta} - \frac{p_H(b + c - B)}{\gamma}\right]$ with all quantities per dollar, which is the bracket of Section 2.8. If $b + c < B$, both terms are positive, so $\alpha' < \alpha$; when also $\alpha' > 0$, $A_0/\alpha' > A_0/\alpha$.

> **Solution 2.16**
>
> (a) From $A + I_B(\beta) > I$ and $A < \bar A(\gamma)$: $I_B(\beta) > I - A > I - \bar A(\gamma) = (p_H/\gamma)\mathcal{P}_0$, and $I_B(\beta) = c\,p_L/(\beta\,\Delta p)$.
>
> (b) From $p_L R + B < \gamma I$: $B < \gamma I - p_L R$, so $\mathcal{P}_0 = R - B/\Delta p > (\Delta p\,R - \gamma I + p_L R)/\Delta p = (p_H R - \gamma I)/\Delta p = \rho/\Delta p$. Substituting into (a): $c\,p_L/(\beta\,\Delta p) > p_H\rho/(\gamma\,\Delta p)$, so $c > (\beta/\gamma)(p_H/p_L)\rho$. Since $\beta \ge \gamma$ and $p_H > p_L$, this exceeds $\rho$.
>
> (c) Section 2.11 showed that bank-only finance pays her most when the bank contributes $I_B(\beta)$; her gain over bonds is then $p_H(R - c/\Delta p) + \gamma(A + I_B - I) - \gamma A = \rho - p_H c/\Delta p + \gamma\,c\,p_L/(\beta\,\Delta p)$. Since $\gamma/\beta \le 1$, this is at most $\rho - p_H c/\Delta p + c\,p_L/\Delta p = \rho - c$, which is negative by (b). So she prefers to keep her money in bonds. When $\beta < \gamma$ the last term can be larger, because she earns $\gamma$ on bank money that costs only $\beta$, and the conclusion can fail.

## 2.13 Summary

A financial system exists to move savings from people who have them to people who can use them. On Robinson Crusoe's island no such system is needed, because owner and manager are the same person. As soon as capital is delegated to someone else, a new problem appears: the lender cannot see how hard the borrower works.

The Holmström–Tirole model makes this precise. An entrepreneur who shirks gains a private benefit $B$ and lowers the chance of success from $p_H$ to $p_L$. To make her work, she must keep at least $B/\Delta p$ of a successful project's return. Only the remainder, the pledgeable income $R - B/\Delta p$, can be promised to outside investors, and so only entrepreneurs with net worth at least $\bar A(\gamma)$ can raise funds, however good their projects. Redistributing wealth cannot create a Pareto improvement, because it does not change what can be credibly promised, though it can raise investment.

Banks change the constraint itself. By monitoring, at cost $c$, they reduce the private benefit to $b$. But a monitor must itself be motivated: the bank needs a stake of at least $c/\Delta p$, and a competitive bank buys that stake with its own capital, at least $I_B(\beta) = c\,p_L/(\beta\,\Delta p)$. With banks the net-worth threshold falls to $\bar A(\gamma,\beta)$, and a middle class of entrepreneurs can invest who otherwise could not. Shocks to entrepreneurs' net worth, to bank capital, or to the reliability of monitoring all shrink investment, which is how the course reads the 2007–08 crisis.

- Moral hazard: unobservable effort means a borrower's reward must satisfy $R_E \ge B/\Delta p$.
- Pledgeable income $\mathcal{P}_0 = R - B/\Delta p$ limits borrowing; net worth is a credibility device.
- Minimum net worth for direct finance: $\bar A(\gamma) = I - (p_H/\gamma)(R - B/\Delta p)$.
- The constrained equilibrium cannot be Pareto improved by redistribution alone.
- Monitoring banks: $R_E \ge b/\Delta p$, $R_B \ge c/\Delta p$, pledgeable income $R - (b + c)/\Delta p$.
- Bank capital makes monitoring credible: $I_B(\beta) = c\,p_L/(\beta\,\Delta p)$; with banks, $\bar A(\gamma,\beta) = I - I_B(\beta) - (p_H/\gamma)(R - (b + c)/\Delta p)$.
- Monitoring helps when $c\,p_L/\beta > p_H(b + c - B)/\gamma$, always if $b + c < B$.
- Higher $\gamma$, $\beta$ or $B$, a higher $p_L$ (for the direct threshold) and (normally) a higher $c$ all raise the thresholds; lower $A$ pushes entrepreneurs below them.
- With a variable scale the threshold is proportional to scale, and $1/\alpha$ is a leverage ceiling that amplifies net-worth shocks.

## Sources

- MIT OpenCourseWare, 14.02 Principles of Macroeconomics, Spring 2014, Prof. Francesco Giavazzi: [course home page](https://ocw.mit.edu/courses/14-02-principles-of-macroeconomics-spring-2014/). Licensed CC BY-NC-SA.
- 14.02 lecture notes for sessions 1 to 7, "Macroeconomics and the Financial Crisis": the role of the financial system; Robinson Crusoe's economy; delegation with and without banks and the corresponding balance sheets; why banks exist (heterogeneity of skills and of liquidity needs); the Holmström–Tirole model with entrepreneurs, small investors and banks (set-up, the two standing assumptions, the entrepreneur's incentive constraint, pledgeable income, the minimum net worth, monitoring, the bank's incentive constraint, the minimum bank contribution, the small investors' constraint with a bank, the cost of informed capital, the remark on banks without capital); what can go wrong; and what happened before and during the crisis. Used in Sections 2.1 to 2.9.
- 14.02 slides "Financial Crisis and Our Models": the review of the two reasons banks are useful, and the slides on a bank that has sold its mortgages and has no capital left in them. Used in Section 2.9 and Exercise 11.
- 14.02 Problem Set 1, Question 3, and its solutions: minimum net worth with direct investment, redistribution and Pareto improvements, the minimum bank capital, the cases $b + c < B$ and $b + c > B$, and entrepreneurs with $A + I_B > I$. Adapted in Theorems 2.1 and 2.2, Sections 2.7, 2.8 and 2.11, and Exercises 6, 7, 12, 13 and 16.
- 14.02 Spring 2014 Exam 1 with solutions: multiple-choice items on pledgeable income and on what makes investment harder in a crisis, and Question 2 on a variable-scale version of Holmström and Tirole (1997). Adapted in Sections 2.8 to 2.10 and Exercises 8, 9, 14 and 15.
- 14.02 Quiz 1 of Spring 2012 (posted with the 2014 course as a practice exam) and its solutions: the true/false question on the safe return and direct finance. Adapted in Section 2.9 and Exercise 9.
- Supplementary (cited by the lecture, not read for this chapter): Bengt Holmström and Jean Tirole, "Financial intermediation, loanable funds and the real sector", Quarterly Journal of Economics, 1997.
- Author-created material, not from the course: the cold-store economy and economy E with all their numbers; the landlord analogy; the notation $\mathcal{P}_0$ and $\mathcal{P}_m$; the decomposition of the entrepreneur's gain under bank finance; the derivatives in Section 2.9 beyond the sign of the effect of $\gamma$; Worked examples 2.7 and 2.8; Exercises 1 to 5, 10 and 11; and the analysis of when the corner case of Section 2.11 can arise (Exercise 16).
