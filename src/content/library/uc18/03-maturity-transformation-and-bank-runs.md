## 3.1 Savings that want to stay liquid, projects that need time

Think about where your family keeps the money it may need next month. Probably in a checking account or a savings account, where it can be withdrawn on any day, in full, without asking anyone's permission. Now think about what the economy needs that money for. A family buying a house needs a loan it can repay over thirty years. A firm building a factory needs funds that stay put until the factory produces something, perhaps a decade later. The savers want their money *short*; the projects need it *long*.

Without some institution in the middle, these two wishes do not meet. The lecture notes of 14.02 put the question sharply: if every household wanted to keep its savings in a checking account, who would buy a 30-year mortgage? (14.02, Lecture 4.) A bank answers it. It borrows short, by issuing deposits that can be withdrawn at any time, and it lends long, by making mortgages and business loans. Economists call this **maturity transformation**. The *maturity* of a financial claim is the date at which it must be repaid; a bank turns claims of very short maturity (deposits) into claims of very long maturity (loans).

Chapter 2 studied the first reason the course gives for why banks exist: they monitor borrowers and so make it possible to fund projects that small investors alone would not fund. This chapter studies the second reason, maturity transformation, through the model of Douglas Diamond and Philip Dybvig, published in 1983 under the title "Bank runs, deposit insurance and liquidity". The title already tells you the plot. The very arrangement that makes banks useful also makes them fragile. A bank that has lent long cannot pay all its depositors at once, so if depositors start to fear that others will withdraw, each of them has a good reason to withdraw first. The fear can make itself true.

The model is small enough to solve completely with algebra, and it delivers four results that you should be able to derive yourself by the end of the chapter:

1. Without a financial system, uncertainty about when you will need to consume forces a wasteful compromise.
2. A market for bonds removes the waste, but it does not provide insurance against the bad luck of needing your money early.
3. A bank offering demand deposits can provide that insurance, and can do strictly better than the market for risk-averse savers.
4. The same deposit contract has a second, bad equilibrium, a self-fulfilling bank run, which suspension of convertibility or deposit insurance can eliminate.

We climb in the order of the lectures: first a world with no banks and no trade (Robinson Crusoe), then a market, then a bank, then runs and their remedies. Along the way we will use one running numerical example, so that every formula can be checked with numbers.

## 3.2 The model: three dates, two technologies, two types

### Dates and technologies

There are three dates, $t = 0$, $t = 1$ and $t = 2$. Think of $t = 0$ as "today", $t = 1$ as "soon" and $t = 2$ as "later". There is a single good, which we can call "output" or simply "goods"; it can be eaten or invested.

At $t = 0$ every agent owns one unit of the good, her **endowment**, and nothing else. Nobody consumes at $t = 0$; the only decision is how to invest. Two investment technologies are available.

- The **short technology** turns 1 unit invested at $t = 0$ into 1 unit at $t = 1$. It is simply storage: nothing is gained and nothing is lost. Goods available at $t = 1$ can also be stored again from $t = 1$ to $t = 2$ at the same one-for-one rate.
- The **long technology** turns 1 unit invested at $t = 0$ into $R > 1$ units at $t = 2$. If it is interrupted, or **liquidated**, at $t = 1$, it delivers only $L < 1$ units for each unit invested.

The number $R$ is the reward for patience: the long technology is more productive than storage. The number $L$ is the **liquidation value**, and $1 - L$ is the cost of pulling out early. You can think of the long technology as a factory that is profitable once finished but worth only its scrap value if abandoned half-built, or as a mortgage that pays off over decades but would sell only at a deep discount if the lender had to dispose of it in a hurry.

This gives a precise meaning to a word we will use constantly. An asset is **liquid** if it can be turned into goods for consumption quickly and without loss. Storage is perfectly liquid. The long technology is **illiquid**: at $t = 1$ each unit is worth $L < 1$, even though it would be worth $R > 1$ if we waited.

The figure shows the three dates and what each technology delivers along the way. Read it left to right: the top arrow is storage, the bottom arrow is the long technology, and the dashed branch at $t = 1$ is the costly early exit.

<!-- visual:f3-1 -->

### Two types of agents

There are many agents and, to keep the arithmetic simple, the size of the population is normalised to 1, so "the number of agents of a type" and "the fraction of agents of a type" mean the same thing. Agents come in two types.

- A **patient** agent consumes only at $t = 2$. (If she receives goods at $t = 1$ she can store them and eat them at $t = 2$.)
- An **impatient** agent consumes only at $t = 1$. Goods that reach her at $t = 2$ are worth nothing to her.

The crucial assumption is about timing and information. At $t = 0$, when investment decisions are made, *nobody knows her own type*. Each agent knows only the probabilities:

$$
\Pr(\text{patient}) = \pi, \qquad \Pr(\text{impatient}) = 1 - \pi ,
$$

with $0 < \pi < 1$. Each agent learns her type privately at $t = 1$. Because there are many agents and types are drawn independently, a fraction $\pi$ of the population turns out patient and a fraction $1 - \pi$ turns out impatient. (This step uses the law of large numbers: with very many independent draws, the realised fraction is as close as we like to the probability.) So there is no *aggregate* uncertainty: everyone knows that exactly $1 - \pi$ of the agents will need goods at $t = 1$. There is only *individual* uncertainty: nobody knows whether she will be one of them.

Being impatient is a stand-in for any unexpected need for cash: a medical bill, a lost job, a car that breaks down. The lecture notes point out the obvious benchmark: if you knew your type at $t = 0$, you would put everything into one technology. An agent who knows she is impatient stores her whole endowment and consumes 1 at $t = 1$; an agent who knows she is patient invests everything long and consumes $R$ at $t = 2$ (Problem Set 2 makes this its first question). All the interesting economics comes from not knowing.

### Preferences: expected utility and risk aversion

We need a way to rank uncertain outcomes. Write $c_1$ for the consumption of an agent who turns out impatient (she eats at $t = 1$) and $c_2$ for the consumption of an agent who turns out patient (she eats at $t = 2$). At $t = 0$ an agent faces a lottery: with probability $1 - \pi$ she will consume $c_1$, with probability $\pi$ she will consume $c_2$. Following the lecture notes, we assume she evaluates the lottery by its **expected utility**

$$
U = (1 - \pi)\,u(c_1) + \pi\,u(c_2) ,
$$

where $u$ is a **utility function**: $u(c)$ measures how much the agent values consuming $c$. Two features of $u$ matter.

1. $u$ is increasing: more consumption is better, so $u'(c) > 0$, where $u'$ is the derivative, the **marginal utility** of consumption.
2. $u$ is concave: each extra unit adds less than the previous one, so $u''(c) < 0$.

The notes also assume no discounting: a unit eaten at $t = 2$ is worth the same as a unit eaten at $t = 1$, which is why the same function $u$ appears in both terms.

Concavity is what makes an agent **risk averse**. Compare a sure consumption of 2.5 with a lottery that gives 1 or 4 with equal probability. Both have the same expected consumption, $\tfrac12\cdot 1 + \tfrac12\cdot 4 = 2.5$. With the concave function $u(c) = -1/c$, the sure thing has utility $-1/2.5 = -0.4$, while the lottery has expected utility $\tfrac12(-1) + \tfrac12(-\tfrac14) = -0.625$. The agent strictly prefers the sure thing. In general, for concave $u$, $u$ of the average is at least the average of $u$ (Jensen's inequality), so a risk-averse agent would pay something to remove risk. That willingness to pay is what makes insurance possible, and it will be the reason a bank can improve on a market.

We will often use a convenient family of utility functions, those with **constant relative risk aversion** (CRRA):

$$
u(c) = \frac{c^{1-\gamma}}{1-\gamma} \quad (\gamma > 0,\ \gamma \neq 1), \qquad u(c) = \ln c \quad (\gamma = 1) .
$$

The parameter $\gamma$ ("gamma") measures risk aversion: the bigger $\gamma$, the more the agent dislikes risk. Its marginal utility is especially simple, $u'(c) = c^{-\gamma}$, in every case including the logarithm. For $\gamma = 2$ the function is $u(c) = -1/c$, the one used above. The limiting case $\gamma = 0$ gives $u(c) = c$: the agent cares only about expected consumption and is **risk neutral**. Problem Set 2 works with this risk-neutral case; the lecture notes work with risk-averse agents. We will do both and see that the difference is decisive.

A useful way to report an expected utility is its **certainty equivalent**: the sure consumption $\bar c$ that the agent likes exactly as much as the lottery, defined by $u(\bar c) = U$. For $u(c) = -1/c$ it is $\bar c = -1/U$. In the example above the lottery's certainty equivalent is $1/0.625 = 1.6$: the agent is indifferent between the lottery (1 or 4) and 1.6 for sure.

> **Key idea: insurance against a liquidity shock**
>
> Each agent faces a private risk of needing her goods early, when the productive investment is not yet finished. Agents would like to insure against this risk. The rest of the chapter asks which arrangements (none, a market, a bank) provide that insurance, and at what price in fragility.

An analogy helps, and then we must say where it breaks. Being hit by an early need for cash is like having your house catch fire: a private misfortune, independent across people, against which it makes sense to pool risks. The analogy fails in one important respect. A fire insurer can send an inspector to see whether your house really burned. Nobody can inspect whether you are really impatient; your type is in your head. Any arrangement that hands out more to impatient agents must therefore make sure that patient agents do not want to pretend to be impatient. This will be the incentive constraint of Section 3.6.

The symbols of the model, collected for reference:

| Symbol | Meaning |
|---|---|
| $t = 0, 1, 2$ | dates: invest, early consumption, late consumption |
| $R > 1$ | return at $t = 2$ of one unit invested long at $t = 0$ |
| $L < 1$ | liquidation value at $t = 1$ of one unit invested long |
| $\pi$ | probability of being patient (and fraction of patient agents) |
| $1 - \pi$ | probability of being impatient (and fraction of impatient agents) |
| $I$ | amount invested in the long technology at $t = 0$ (Problem Set 2 calls it $a$) |
| $c_1$, $c_2$ | consumption of an impatient agent (at $t = 1$) and of a patient agent (at $t = 2$) |
| $u$, $\gamma$ | utility function and its coefficient of relative risk aversion |
| $p$ | price at $t = 1$ of a bond paying 1 unit at $t = 2$ |

## 3.3 Robinson Crusoe: no banks and no one to trade with

### The allocation in autarky

The lecture begins in the world of Robinson Crusoe: no banks, and no one with whom to trade. Each agent is on her own. This situation is called **autarky** (from the Greek for "self-sufficiency"), and we mark its outcomes with a superscript $A$.

At $t = 0$ the agent invests $I$ in the long technology and stores the rest, $1 - I$, with $0 \le I \le 1$. At $t = 1$ she learns her type.

If she is impatient, she needs everything now. She has $1 - I$ from storage, and she liquidates the long investment, receiving $LI$. So

$$
c_1^A = (1 - I) + LI = 1 - (1 - L)\,I .
$$

Since $1 - L > 0$, this is at most 1, and it equals 1 only when $I = 0$. Every unit put into the long technology costs an impatient agent $1 - L$ units of consumption.

If she is patient, she does not liquidate. She stores the $1 - I$ goods from $t = 1$ to $t = 2$ and collects $RI$ from the long technology:

$$
c_2^A = (1 - I) + RI = 1 + (R - 1)\,I .
$$

Since $R - 1 > 0$, this is at most $R$, and it equals $R$ only when $I = 1$. Every unit *not* put into the long technology costs a patient agent $R - 1$ units.

(Problem Set 2 assumes, unlike the lecture, that goods cannot be stored from $t = 1$ to $t = 2$, but that patient agents are happy to eat at either date. A patient agent then eats $1 - I$ at $t = 1$ and $RI$ at $t = 2$, for the same total $1 + (R - 1)I$. Nothing below depends on which version we use.)

Here is the dilemma in one sentence: the impatient agent wishes she had chosen $I = 0$, the patient agent wishes she had chosen $I = 1$, and at $t = 0$ she does not know which she will be. Whatever she picks, she will regret it with positive probability.

### Maximising expected consumption (the risk-neutral case)

Problem Set 2 asks which $I$ maximises expected consumption. Expected consumption is

$$
\begin{aligned}
E[c] &= (1 - \pi)\big[1 - (1 - L)I\big] + \pi\big[1 + (R - 1)I\big]\\
&= 1 + I\big[\pi(R - 1) - (1 - \pi)(1 - L)\big] .
\end{aligned}
$$

The second line collects the terms in $I$: the constants add to $(1 - \pi) + \pi = 1$. Expected consumption is a straight line in $I$, so the best choice is at an end of the interval $[0, 1]$, unless the slope is exactly zero. The slope is positive when the expected gain from investing, $\pi(R - 1)$, exceeds the expected loss, $(1 - \pi)(1 - L)$. Rearranging,

$$
\pi(R - 1) > (1 - \pi)(1 - L) \iff \pi(R - 1) + \pi(1 - L) > 1 - L \iff \pi > \frac{1 - L}{R - L} .
$$

So a risk-neutral Crusoe invests everything long ($I = 1$) if $\pi > (1 - L)/(R - L)$, stores everything ($I = 0$) if $\pi < (1 - L)/(R - L)$, and is indifferent if the two are equal. The intuition, as the problem-set solution puts it, is that the more likely you are to be patient, the more attractive the long technology. With $I = 1$, expected consumption is $\pi R + (1 - \pi)L$; with $I = 0$ it is 1.

### Choosing the investment under risk aversion

A risk-averse agent maximises expected utility instead:

$$
U^A(I) = (1 - \pi)\,u\big(1 - (1 - L)I\big) + \pi\,u\big(1 + (R - 1)I\big) .
$$

Differentiate with respect to $I$, using the chain rule on each term (the inner derivatives are $-(1 - L)$ and $R - 1$):

$$
\frac{dU^A}{dI} = -(1 - \pi)(1 - L)\,u'(c_1^A) + \pi(R - 1)\,u'(c_2^A) .
$$

Why is setting this to zero enough? Each term of $U^A$ is a concave function of $I$ (a concave function of a linear function of $I$), so $U^A$ is concave and its derivative is decreasing. If the derivative is zero somewhere in $(0, 1)$, that point is the maximum. If it is negative already at $I = 0$, the best choice is $I = 0$; if it is still positive at $I = 1$, the best choice is $I = 1$. At an interior optimum,

$$
\pi(R - 1)\,u'(c_2^A) = (1 - \pi)(1 - L)\,u'(c_1^A) .
$$

Read it as a balance: the left side is the expected marginal benefit of investing one more unit long (a gain of $R - 1$ if patient, valued at the marginal utility then), the right side the expected marginal cost (a loss of $1 - L$ if impatient).

With CRRA utility, $u'(c) = c^{-\gamma}$, and the condition becomes

$$
\left(\frac{c_2^A}{c_1^A}\right)^{\gamma} = \frac{\pi(R - 1)}{(1 - \pi)(1 - L)}, \qquad\text{so}\qquad \frac{c_2^A}{c_1^A} = k, \quad k = \left(\frac{\pi(R - 1)}{(1 - \pi)(1 - L)}\right)^{1/\gamma} .
$$

Substituting the formulas for $c_1^A$ and $c_2^A$ into $c_2^A = k\,c_1^A$:

$$
1 + (R - 1)I = k\big(1 - (1 - L)I\big) \quad\Longrightarrow\quad I\big[(R - 1) + k(1 - L)\big] = k - 1 \quad\Longrightarrow\quad I^A = \frac{k - 1}{(R - 1) + k(1 - L)} .
$$

This lies in $[0, 1]$ exactly when $1 \le k \le R/L$; if $k < 1$ the agent stores everything, and if $k > R/L$ she invests everything. (Check the upper end: $I^A \le 1$ means $k - 1 \le R - 1 + k - kL$, that is, $kL \le R$.)

> **Worked example 3.1: Crusoe's best compromise**
>
> Take the running example used throughout this chapter: $R = 4$, $L = \tfrac14$, $\pi = \tfrac12$, and $u(c) = -1/c$ (CRRA with $\gamma = 2$).
>
> The ratio inside $k$ is $\pi(R - 1)/\big((1 - \pi)(1 - L)\big) = (\tfrac12\cdot 3)/(\tfrac12\cdot\tfrac34) = \tfrac32 / \tfrac38 = 4$, so $k = 4^{1/2} = 2$. Then $I^A = (2 - 1)/(3 + 2\cdot\tfrac34) = 1/4.5 = \tfrac29$.
>
> Consumption: $c_1^A = 1 - \tfrac34\cdot\tfrac29 = 1 - \tfrac16 = \tfrac56$ and $c_2^A = 1 + 3\cdot\tfrac29 = 1 + \tfrac23 = \tfrac53$. Check the first-order condition: $c_2^A / c_1^A = (5/3)/(5/6) = 2 = k$.
>
> Expected utility: $U^A = \tfrac12\big(-\tfrac65\big) + \tfrac12\big(-\tfrac35\big) = -\tfrac35 - \tfrac{3}{10} = -\tfrac{9}{10}$. The certainty equivalent is $1/0.9 = \tfrac{10}{9} \approx 1.111$.
>
> Compare with the two extremes. With $I = 0$, both types consume 1, so $U = -1$. With $I = 1$, $c_1 = \tfrac14$ and $c_2 = 4$, so $U = \tfrac12(-4) + \tfrac12(-\tfrac14) = -2.125$. The interior choice $-0.9$ beats both. A risk-neutral agent with the same $R$, $L$, $\pi$ would instead choose $I = 1$, because $\pi = \tfrac12 > (1 - L)/(R - L) = \tfrac34/\tfrac{15}{4} = \tfrac15$; her expected consumption would be $\tfrac12\cdot 4 + \tfrac12\cdot\tfrac14 = 2.125$.

The figure plots Crusoe's expected utility against $I$ for the running example. Notice the hump: investing a little long is good, investing a lot is very bad, because an impatient agent with $I$ near 1 is left with almost nothing. The two horizontal lines show the expected utility that the market and the bank of the next sections will deliver; both lie above the top of the hump, whatever $I$ Crusoe chooses.

<!-- visual:f3-2 -->

### Why autarky is inefficient

Whatever $I$ is chosen, autarky wastes resources. If $I > 0$, every impatient agent liquidates and destroys $(1 - L)I$ units. If $I < 1$, every patient agent has kept $1 - I$ units in storage that could have earned $R$ instead of 1. The lecture notes say it directly: the autarkic equilibrium is inefficient because there is always some liquidation (or, at $I = 0$, no use at all of the productive technology). The waste is not a mistake by Crusoe; it is the best she can do alone. What she lacks is someone to swap with at $t = 1$: the impatient agent has a long investment she cannot use, and the patient agent has stored goods she does not need until later. A market lets them trade.

## 3.4 A market for bonds at date 1

### The bond and its price

Now suppose that at $t = 1$, after types are known, agents can trade. As in the lecture, the traded asset is a **bond**: a promise to deliver 1 unit of the good at $t = 2$. Its price at $t = 1$ is $p$, measured in goods at $t = 1$:

$$
p = \frac{\text{units of } t = 1 \text{ goods}}{\text{units of } t = 2 \text{ goods}} .
$$

So $p$ is a *relative price* between goods at two dates, and $1/p$ is how many $t = 2$ goods one $t = 1$ good buys. If $p < 1$, buying bonds earns a gross return $1/p > 1$ between $t = 1$ and $t = 2$. We mark market outcomes with a superscript $M$.

At $t = 0$ every agent still invests $I$ long and stores $1 - I$; she now anticipates the price $p$ at which she will be able to trade. At $t = 1$:

- An agent who finds she is impatient will receive $RI$ at $t = 2$, which is useless to her. Instead of liquidating, she issues bonds against it: she promises $RI$ units at $t = 2$ and sells the promise for $pRI$ units now. Adding her stored goods, $c_1^M = (1 - I) + pRI$.
- An agent who finds she is patient has $1 - I$ goods at $t = 1$, which she does not need. She uses them to buy bonds, obtaining $(1 - I)/p$ units of $t = 2$ goods, on top of her own $RI$. So $c_2^M = (1 - I)/p + RI$.

### Which prices allow trade

Before solving for $p$, ask which prices could possibly support trade.

*Upper bound.* A patient agent can always store her $t = 1$ goods one-for-one until $t = 2$. Buying a bond gives her $1/p$ per unit. She buys only if $1/p \ge 1$, that is, $p \le 1$. Above 1, there is no demand for bonds.

*Lower bound.* An impatient agent can always liquidate: each unit of long investment gives her $L$ now. Selling the claim to that unit's output gives $pR$ now. She prefers to sell rather than liquidate only if $pR \ge L$, that is, $p \ge L/R$. Below $L/R$, there is no supply of bonds.

So trade can happen only at prices with $L/R \le p \le 1$. (Problem Set 2 states the band as $L \le p \le 1$. The upper bound is the same. For the lower bound, the careful comparison is between the price of the claims on one unit of long investment, $pR$, and its liquidation value $L$, which gives $L/R$; the equilibrium price we are about to find, $p = 1/R$, lies in the band $L/R \le p \le 1$ always, and in the problem set's band $L \le p \le 1$ only when $LR \le 1$; the running example has $LR = 1$, so both bands contain it. Exercise 5(c) gives a case where only the first does.)

### Everyone wants the same investment: a dominance argument

Here is a step that makes the market economy surprisingly easy. Rewrite the two consumption levels:

$$
c_1^M = 1 + I\,(pR - 1), \qquad c_2^M = \frac{1 - I}{p} + RI = \frac{1}{p}\Big(1 - I + pRI\Big) = \frac{c_1^M}{p} .
$$

At $t = 1$ each agent's position is worth $W = 1 + I(pR - 1)$ units of $t = 1$ goods, and she spends it on $t = 1$ goods if impatient and on $t = 2$ goods (at price $p$ each) if patient. Both $c_1^M$ and $c_2^M$ are proportional to $W$. So an agent does not need to know her type, or even her utility function beyond the fact that it is increasing, to choose $I$: she simply makes $W$ as large as possible. (These formulas assume $L/R \le p \le 1$. Outside the band the same conclusion holds with different formulas. For $p > 1$ a patient agent stores rather than buys bonds, so $c_2 = 1 + (R - 1)I$ and $c_1 = 1 + I(pR - 1)$ both increase with $I$, and she chooses $I = 1$. For $p < L/R$ an impatient agent liquidates, so $c_1 = 1 - (1 - L)I$ and $c_2 = (1 - I)/p + RI$, with $1/p > R/L > R$, both decrease with $I$, and she chooses $I = 0$.)

- If $pR > 1$ (equivalently $1/p < R$: the long technology beats buying bonds later), $W$ increases with $I$, and every agent chooses $I = 1$.
- If $pR < 1$ (equivalently $1/p > R$: buying bonds later beats the long technology), $W$ decreases with $I$, and every agent chooses $I = 0$.
- If $pR = 1$, $W = 1$ whatever $I$ is, and every agent is indifferent.

This is the lecture's argument in compact form: if $1/p > R$, agents choose $I = 0$ because by trading at price $p$ they do better than by investing at return $R$, and if $1/p < R$, they choose $I = 1$.

### Market clearing pins down the price

At $t = 1$ the supply of bonds comes from impatient agents, who each promise $RI$ units at $t = 2$; there are $1 - \pi$ of them. The demand comes from patient agents, who each buy $(1 - I)/p$ units; there are $\pi$ of them. The bond market clears when

$$
(1 - \pi)\,R\,I = \pi\,\frac{1 - I}{p} .
$$

> **Theorem 3.1 (the market equilibrium)**
>
> In the market economy the only equilibrium has bond price $p = 1/R$ and aggregate long investment $I^M = \pi$. Impatient agents consume $c_1^M = 1$ and patient agents consume $c_2^M = R$.

**Proof.** Suppose $p > 1/R$. Then $pR > 1$ and every agent chooses $I = 1$. Supply of bonds is $(1 - \pi)R > 0$, but no agent has any stored goods, so demand is $\pi\cdot 0/p = 0$. Supply exceeds demand: no equilibrium. (The lecture phrases this as infeasibility: the promised $c_1^M = pR > 1$ would require goods at $t = 1$ that nobody has stored.)

Suppose $p < 1/R$. Then every agent chooses $I = 0$. Demand for bonds is $\pi/p > 0$, but nobody has a long investment to sell claims against, so supply is 0. Demand exceeds supply: no equilibrium. (In the lecture's words, $c_2^M = 1/p > R$ would exceed what the economy can produce at $t = 2$.)

So $p = 1/R$. Each agent is then indifferent about $I$, and the aggregate $I$ is determined by market clearing: with $p = 1/R$ the condition reads $(1 - \pi)RI = \pi R(1 - I)$, so $(1 - \pi)I = \pi(1 - I)$, that is, $I = \pi$. (Because every agent is indifferent, individuals could in principle pick different $I$; supply and demand then depend on the average $I$, and the same algebra gives average $I = \pi$. We take all agents to choose the same $I$.) Finally $W = 1 + I(pR - 1) = 1$, so $c_1^M = 1$ and $c_2^M = W/p = R$. ∎

Check feasibility directly, as the lecture does. At $t = 1$ the impatient agents eat $(1 - \pi)\cdot 1$, and the economy has stored $1 - I^M = 1 - \pi$: exactly enough, with no liquidation. At $t = 2$ the patient agents eat $\pi R$, and the long technology delivers $RI^M = R\pi$: exactly enough. Notice too that $p = 1/R$ lies inside the band $L/R \le p \le 1$, because $L < 1 < R$.

> **Worked example 3.2: the bond market in the running example**
>
> With $R = 4$, $L = \tfrac14$, $\pi = \tfrac12$: the equilibrium price is $p = \tfrac14$, so one good at $t = 1$ buys four goods at $t = 2$, exactly the return of the long technology. Aggregate long investment is $I^M = \tfrac12$.
>
> Each impatient agent (half the population) has stored $\tfrac12$ and holds a long investment that will pay $4\cdot\tfrac12 = 2$ at $t = 2$. She sells bonds promising 2 units, receiving $\tfrac14\cdot 2 = \tfrac12$, and eats $\tfrac12 + \tfrac12 = 1$. Total bond supply: $\tfrac12\cdot 2 = 1$ unit of $t = 2$ goods.
>
> Each patient agent spends her stored $\tfrac12$ on $\tfrac12/\tfrac14 = 2$ bonds and receives 2 from her own investment, eating $2 + 2 = 4$. Total bond demand: $\tfrac12\cdot 2 = 1$. Supply equals demand.
>
> Expected utility with $u(c) = -1/c$: $U^M = \tfrac12(-1) + \tfrac12(-\tfrac14) = -\tfrac58 = -0.625$, certainty equivalent 1.6. Compare autarky: $-0.9$, certainty equivalent about 1.111. Expected consumption is $\tfrac12\cdot 1 + \tfrac12\cdot 4 = 2.5$, against 2.125 for a risk-neutral Crusoe.

### What the market achieves, and what it does not

The market outcome is exactly the allocation agents would have chosen *had they known their type at $t = 0$*: 1 for the impatient, $R$ for the patient. The market has removed the inefficiency caused by uncertainty. No goods are liquidated, and no goods that could earn $R$ sit idle.

The market beats autarky for every agent, in every state, whatever $I$ autarky used: $c_1^A = 1 - (1 - L)I \le 1 = c_1^M$ and $c_2^A = 1 + (R - 1)I \le R = c_2^M$. At least one of these inequalities is strict (the first if $I > 0$, the second if $I < 1$). So any agent with increasing utility, risk averse or not, prefers the market. In the risk-neutral language of Problem Set 2, expected consumption rises from at most $\max\{1, \pi R + (1 - \pi)L\}$ to $(1 - \pi) + \pi R$.

But the market does something else too: it leaves each agent fully exposed to the luck of her type. The impatient agent gets 1, the patient agent gets $R$, and with $R = 4$ that is a lottery between 1 and 4. The next section asks whether a risk-averse agent would rather have a less extreme lottery, and who could offer it.

## 3.5 Can we do better than the market? Insurance against being impatient

### The question

Imagine you could sign a contract at $t = 0$, before you know your type, with all the other agents. What allocation $(c_1, c_2)$ would you choose? This is the question a social planner would ask: among all allocations the economy can afford, which one gives the highest expected utility to an agent who does not yet know her type? Because everyone is identical at $t = 0$, the planner's answer is also the contract that every agent would sign unanimously. We mark it with a star, $(c_1^\ast, c_2^\ast)$.

### What the economy can afford

Goods for impatient agents must be ready at $t = 1$. The cheapest way to have them ready is storage: each unit stored at $t = 0$ delivers one unit at $t = 1$. (Liquidation would be wasteful, since it turns one unit invested into only $L < 1$.) To give each of the $1 - \pi$ impatient agents $c_1$, the economy must store $(1 - \pi)c_1$.

Goods for patient agents are needed at $t = 2$. The cheapest way is the long technology: each unit invested delivers $R > 1$ at $t = 2$, better than storing for two periods. To give each of the $\pi$ patient agents $c_2$, the economy must invest $\pi c_2/R$.

Total investment at $t = 0$ cannot exceed the total endowment, 1. Using it all (wasting nothing),

$$
(1 - \pi)\,c_1 + \frac{\pi\,c_2}{R} = 1 .
$$

This is the **resource constraint** of the lecture notes. You can read it as a budget line: a unit of consumption at $t = 1$ "costs" 1 unit of endowment, a unit of consumption at $t = 2$ "costs" only $1/R$, and the weights $1 - \pi$ and $\pi$ count how many people receive each.

Check that the market allocation is on this line: $(1 - \pi)\cdot 1 + \pi R/R = 1 - \pi + \pi = 1$. Is the autarky allocation on it? No. With $c_1^A = \tfrac56$ and $c_2^A = \tfrac53$ in the running example, $\tfrac12\cdot\tfrac56 + \tfrac12\cdot\tfrac53/4 = \tfrac{5}{12} + \tfrac{5}{24} = \tfrac{15}{24} = \tfrac58 < 1$. Three eighths of the endowment are wasted, through liquidation and idle storage. The market eliminates that waste; the question now is whether $(1, R)$ is the best point *on* the line.

### A small move away from the market allocation

Start at the market allocation $(1, R)$ and give each impatient agent a little more, $dc_1 > 0$. Staying on the resource line, the patient agents must give up $dc_2$, where (differentiating the constraint) $(1 - \pi)\,dc_1 + (\pi/R)\,dc_2 = 0$, so

$$
dc_2 = -\frac{(1 - \pi)R}{\pi}\,dc_1 .
$$

The change in expected utility is

$$
dU = (1 - \pi)\,u'(1)\,dc_1 + \pi\,u'(R)\,dc_2 = (1 - \pi)\,dc_1\,\big[u'(1) - R\,u'(R)\big] .
$$

So agents want to move consumption towards the impatient state, that is, they want to buy insurance against impatience, exactly when

$$
u'(1) > R\,u'(R) .
$$

Read the two sides. Giving one unit to an impatient agent is worth $u'(1)$ to her. It costs patient agents, in aggregate terms, $R$ units, each worth $u'(R)$. Insurance pays if the marginal utility of the unlucky is high enough to outweigh the productivity lost by moving goods out of the long technology. (The lecture notes give this insurance condition in a footnote, in terms of the marginal utilities at $1$ and at $R$ weighted by $1 - \pi$ and $\pi$. In our copy the inequality sign is unreadable and the footnote has no factor $R$, so we do not rely on it. The condition $u'(1) > R\,u'(R)$ derived above is exact: it comes from differentiating along the resource line, and the factor $R$ is there because moving one unit of goods to an impatient agent costs patient agents $R$ units of long-technology output.)

For CRRA utility, $u'(1) = 1$ and $R\,u'(R) = R\cdot R^{-\gamma} = R^{1-\gamma}$. Since $R > 1$, $R^{1-\gamma} < 1$ exactly when $1 - \gamma < 0$. So:

- if $\gamma > 1$ (more risk averse than the logarithm), agents want insurance: $c_1^\ast > 1$;
- if $\gamma = 1$ (logarithmic utility), the market allocation is already optimal;
- if $\gamma < 1$ (including the risk-neutral case $\gamma = 0$), agents would rather have *less* than 1 when impatient.

Diamond and Dybvig assume relative risk aversion above 1, the case in which insurance is wanted; this is why the lecture says the market outcome is "in general" not optimal.

### The optimal allocation

Now find the best point on the line. Solve the resource constraint for $c_2$:

$$
c_2 = \frac{R}{\pi}\big(1 - (1 - \pi)c_1\big) .
$$

Substitute into expected utility, so that it depends on $c_1$ alone, and differentiate (the chain rule gives the factor $dc_2/dc_1 = -(1 - \pi)R/\pi$):

$$
\frac{dU}{dc_1} = (1 - \pi)\,u'(c_1) + \pi\,u'(c_2)\cdot\left(-\frac{(1 - \pi)R}{\pi}\right) = (1 - \pi)\big[u'(c_1) - R\,u'(c_2)\big] .
$$

As $c_1$ rises, $u'(c_1)$ falls (concavity) and $c_2$ falls, so $u'(c_2)$ rises: the bracket is decreasing in $c_1$. Expected utility is therefore concave along the line, and it is maximised where the derivative is zero:

$$
u'(c_1^\ast) = R\,u'(c_2^\ast) .
$$

This is the optimality condition. It says that at the optimum, the last unit of endowment produces the same utility whether it is stored for an impatient agent (one unit of consumption worth $u'(c_1^\ast)$) or invested for a patient agent ($R$ units, each worth $u'(c_2^\ast)$).

> **Theorem 3.2 (properties of the optimal allocation)**
>
> Suppose $u$ is increasing and strictly concave, $R > 1$, and the optimum is interior. Then (a) $c_1^\ast < c_2^\ast$: patient agents always get more than impatient ones; (b) $c_1^\ast > 1$ and $c_2^\ast < R$ if and only if $u'(1) > R\,u'(R)$.

**Proof.** (a) From the optimality condition, $u'(c_1^\ast) = R\,u'(c_2^\ast) > u'(c_2^\ast)$, because $R > 1$ and $u'(c_2^\ast) > 0$. Since $u'$ is strictly decreasing, a larger marginal utility means a smaller consumption: $c_1^\ast < c_2^\ast$.

(b) Define $g(c_1) = u'(c_1) - R\,u'(c_2(c_1))$, where $c_2(c_1)$ is the point on the resource line. We showed $g$ is strictly decreasing, and the optimum is where $g = 0$. At $c_1 = 1$ the resource line gives $c_2 = (R/\pi)(1 - (1 - \pi)) = R$, so $g(1) = u'(1) - R\,u'(R)$. If $g(1) > 0$, the zero of the decreasing function $g$ lies to the right of 1, so $c_1^\ast > 1$; on the resource line a larger $c_1$ means a smaller $c_2$, so $c_2^\ast < R$. Conversely if $g(1) \le 0$, the zero lies at or to the left of 1, so $c_1^\ast \le 1$. ∎

Part (a) will matter a great deal: it means a patient agent never wants to pretend to be impatient. Part (b) says the optimal contract offers insurance (more than 1 to the unlucky, less than $R$ to the lucky) exactly when agents are risk averse enough.

### The CRRA case in closed form

With $u'(c) = c^{-\gamma}$ the optimality condition $c_1^{-\gamma} = R\,c_2^{-\gamma}$ gives $(c_2/c_1)^\gamma = R$, so

$$
\frac{c_2^\ast}{c_1^\ast} = R^{1/\gamma} .
$$

Substitute $c_2 = R^{1/\gamma}c_1$ into the resource constraint: $(1 - \pi)c_1 + \pi R^{1/\gamma}c_1/R = 1$, so

$$
c_1^\ast = \frac{1}{(1 - \pi) + \pi R^{1/\gamma - 1}}, \qquad c_2^\ast = R^{1/\gamma}\,c_1^\ast .
$$

Sanity checks. For $\gamma = 1$: $R^{0} = 1$, so $c_1^\ast = 1/(1 - \pi + \pi) = 1$ and $c_2^\ast = R$, the market allocation, as the marginal argument predicted. For $\gamma > 1$: $1/\gamma - 1 < 0$, so $R^{1/\gamma - 1} < 1$, the denominator is below 1, and $c_1^\ast > 1$. As $\gamma$ grows without bound, $R^{1/\gamma} \to 1$, so $c_1^\ast$ and $c_2^\ast$ approach each other: an extremely risk-averse agent wants nearly full insurance, the same consumption in both states. On the resource line that common value is $1/\big((1 - \pi) + \pi/R\big)$.

> **Worked example 3.3: the optimal allocation in the running example**
>
> With $R = 4$, $\pi = \tfrac12$, $\gamma = 2$: $R^{1/\gamma} = 2$ and $R^{1/\gamma - 1} = \tfrac12$. So
>
> $c_1^\ast = 1/(\tfrac12 + \tfrac12\cdot\tfrac12) = 1/\tfrac34 = \tfrac43$ and $c_2^\ast = 2\cdot\tfrac43 = \tfrac83$.
>
> Resource check: $\tfrac12\cdot\tfrac43 + \tfrac12\cdot\tfrac83/4 = \tfrac23 + \tfrac13 = 1$. Optimality check: $u'(c_1^\ast) = (3/4)^2 = \tfrac{9}{16}$ and $R\,u'(c_2^\ast) = 4\cdot(3/8)^2 = 4\cdot\tfrac{9}{64} = \tfrac{9}{16}$.
>
> Expected utility: $U^\ast = \tfrac12(-\tfrac34) + \tfrac12(-\tfrac38) = -\tfrac38 - \tfrac{3}{16} = -\tfrac{9}{16} = -0.5625$, with certainty equivalent $\tfrac{16}{9} \approx 1.778$.
>
> Ranking the three arrangements by certainty equivalent: autarky $\tfrac{10}{9} \approx 1.111$, market $1.6$, optimum $\tfrac{16}{9} \approx 1.778$. The impatient agent gains a third of a unit relative to the market ($\tfrac43$ instead of 1); the patient agent gives up $\tfrac43$ ($\tfrac83$ instead of 4). Since there are equally many of each, the patient agents give up 4 times as much, in total, as the impatient agents receive. That is the factor $R = 4$: every unit kept in storage for the impatient is a unit not earning 4 in the long technology. Agents accept this because, at $t = 0$, a unit of consumption in the bad state is worth much more to them than a unit in the good state.

The figure puts the three allocations in one picture. The horizontal axis is $c_1$ and the vertical axis $c_2$. The straight line is the resource constraint; points below it waste resources. Autarky sits strictly inside, the market sits on the line at $(1, 4)$, and the optimum sits on the line at $(\tfrac43, \tfrac83)$ where an indifference curve of expected utility just touches it. Notice that the optimum is closer to the 45-degree line, where consumption would be the same in both states: that is what insurance means geometrically.

<!-- visual:f3-3 -->

The interactive lets you change the parameters and watch the three allocations move. Two experiments are worth doing. First, set $\gamma = 1$ and see the optimum land exactly on the market point. Second, raise $\gamma$ to 5 and watch the optimum slide towards the 45-degree line, while the "run possible" indicator (explained in Section 3.7) stays on.

<!-- visual:i3-1 -->

### Why trading cannot deliver the optimum

The market reaches $(1, R)$, not $(c_1^\ast, c_2^\ast)$. Why can trade not do better? At $t = 1$, when the bond market opens, types are already known. An impatient agent's wealth is $W = 1 + I(pR - 1) = 1$ at the equilibrium price, whatever she invested. To consume $\tfrac43$ she would need someone to give her an extra third of a unit for nothing. A patient agent who has just learned that she is patient has no reason to do that: the insurance she might have wanted at $t = 0$ is worthless to her once she knows she does not need it. Voluntary trade after the uncertainty is resolved can reallocate goods between dates, but it cannot transfer resources from the lucky to the unlucky.

Insurance must be bought *before* the uncertainty is resolved, at $t = 0$, behind what philosophers call a veil of ignorance. That requires a contract signed at $t = 0$ that pays differently depending on whether you turn out impatient or patient. Exam 1 of the course asks exactly this in multiple-choice form: the reason a bank may improve on the market when agents want to smooth consumption is that it provides insurance against the uncertainty about one's type.

### The risk-neutral case: insurance not wanted

The bonus question of Problem Set 2 asks what a bank should do if it maximises expected consumption, the risk-neutral case $u(c) = c$. The resource constraint still holds, and expected consumption is

$$
(1 - \pi)c_1 + \pi c_2 = (1 - \pi)c_1 + R\left(1 - (1 - \pi)c_1\right) = R - (R - 1)(1 - \pi)\,c_1 ,
$$

using $\pi c_2 = R(1 - (1 - \pi)c_1)$. This decreases in $c_1$, so the best choice is $c_1 = 0$: invest everything long and give impatient agents nothing. Patient agents then get $c_2 = R/\pi$, and expected consumption is $R$, above the market's $(1 - \pi) + \pi R$ (because $R - [(1 - \pi) + \pi R] = (1 - \pi)(R - 1) > 0$). A risk-neutral agent is happy to play this lottery: nothing if impatient, $R/\pi$ if patient. As the problem-set solution notes, a pure trading economy cannot deliver it either, because an agent who turns out impatient has no incentive to hand over her consumption; only coercion or a contract signed at $t = 0$ could achieve it. With risk-averse agents, such a lottery would never be optimal: as $c_1 \to 0$, $u'(c_1)$ becomes very large for CRRA utility, and the optimality condition rules it out.

## 3.6 A bank as an insurance contract

### Demand deposits

Diamond and Dybvig's insight is that an ordinary bank deposit is exactly such a contract. At $t = 0$ each agent deposits her unit of endowment in the bank. In return the bank offers a **demand deposit**: the right to withdraw $c_1$ at $t = 1$ or, if she does not withdraw early, $c_2$ at $t = 2$. The depositor chooses when to withdraw; the bank does not ask why. (It could not check anyway, since types are private.)

To honour the contract when only impatient agents withdraw early, the bank must, at $t = 0$,

- store $(1 - \pi)c_1$, enough to pay the $1 - \pi$ impatient depositors at $t = 1$;
- invest $\pi c_2/R$ in the long technology, enough to pay the $\pi$ patient depositors at $t = 2$.

These two uses of funds add up to the deposits only if $(1 - \pi)c_1 + \pi c_2/R = 1$, which is the resource constraint again. So the bank can offer any point on the resource line, including the market allocation and the optimum. Exam 1 of the course asks this in two steps: the largest $c_2$ a bank can promise given $c_1$ is the one that satisfies the resource constraint with equality, and the bank's long investment is $\pi c_2/R$, the rest being stored.

### First step: the bank can replicate the market

Problem Set 2 asks you to show that a bank can reproduce the trading equilibrium even if agents cannot trade. Offer $c_1 = 1$ and $c_2 = R$. The bank stores $(1 - \pi)\cdot 1 = 1 - \pi$ and invests $\pi R/R = \pi$. At $t = 1$ the short technology yields $1 - \pi$, exactly what the impatient depositors withdraw. At $t = 2$ the long technology yields $\pi R$, exactly what the patient depositors withdraw. The bank's long investment equals the market's $I^M = \pi$.

> **Worked example 3.4: the bank's balance sheet**
>
> Running example, $R = 4$, $L = \tfrac14$, $\pi = \tfrac12$.
>
> *Market-replicating contract* $(c_1, c_2) = (1, 4)$. At $t = 0$: liabilities are deposits of 1; assets are storage $\tfrac12$ and long investment $\tfrac12$. At $t = 1$ the impatient half withdraw $\tfrac12\cdot 1 = \tfrac12$, paid from storage. At $t = 2$ the long investment pays $4\cdot\tfrac12 = 2$, and the patient half withdraw $\tfrac12\cdot 4 = 2$.
>
> *Optimal contract* $(c_1, c_2) = (\tfrac43, \tfrac83)$. At $t = 0$: storage $(1 - \pi)c_1 = \tfrac12\cdot\tfrac43 = \tfrac23$; long investment $\pi c_2/R = \tfrac12\cdot\tfrac83/4 = \tfrac13$; total $\tfrac23 + \tfrac13 = 1$. At $t = 1$ the impatient withdraw $\tfrac12\cdot\tfrac43 = \tfrac23$, exactly the storage. At $t = 2$ the long investment pays $4\cdot\tfrac13 = \tfrac43$, and the patient withdraw $\tfrac12\cdot\tfrac83 = \tfrac43$. The books balance at every date.
>
> Notice the shift: to insure impatient depositors, the bank holds more liquid assets ($\tfrac23$ instead of $\tfrac12$) and less long investment ($\tfrac13$ instead of $\tfrac12$) than the market economy.

### Second step: the bank can offer insurance

The lecture then goes beyond the market: the bank offers $(c_1^\ast, c_2^\ast)$ with $1 < c_1^\ast < c_2^\ast < R$. Impatient depositors receive more than the market would give them, patient depositors less. Ex post, patient agents would have been better off in the market ($\tfrac83 < 4$ in the example); ex ante, before anyone knows her type, everybody prefers the bank ($U^\ast = -0.5625 > U^M = -0.625$). That is the nature of insurance: those who turn out lucky pay for those who turn out unlucky, and everyone signs up willingly beforehand.

### The incentive constraint

Everything rests on one assumption, which the lecture states explicitly: the bank achieves the optimal allocation provided no depositor withdraws at $t = 1$ unless she discovers she is impatient. Is that reasonable? Consider a patient depositor who believes all other patient depositors will wait. If she also waits, she gets $c_2$. If she pretends to be impatient, she withdraws $c_1$ at $t = 1$, stores it, and eats $c_1$ at $t = 2$. She waits if

$$
c_2 \ge c_1 .
$$

This is the **incentive compatibility** constraint. By Theorem 3.2(a), the optimal contract satisfies it automatically, with strict inequality: $c_2^\ast > c_1^\ast$. As the lecture puts it, it would be irrational for a patient consumer to withdraw early pretending to be impatient. Notice the self-selection at work: the bank never learns anyone's type, yet each type chooses the withdrawal date meant for her.

But read the assumption again: "provided no *other* depositor withdraws early unless impatient". The incentive argument took the behaviour of the other patient depositors as given. What if a patient depositor believes that the others will *not* wait? The next section shows that the answer turns a useful institution into a fragile one.

## 3.7 Bank runs: solvent but illiquid

### The withdrawal game at date 1

At $t = 1$ every depositor learns her type and decides whether to go to the bank. Impatient depositors always withdraw: goods at $t = 2$ are worthless to them. The real decision belongs to the patient depositors, and each one's best choice depends on what she expects the *other* patient depositors to do. This is a game, and we look for its **equilibria**: situations in which every depositor's choice is her best response to the choices of the others.

One modelling assumption, used by Diamond and Dybvig, completes the description: the bank serves depositors in the order in which they arrive and pays $c_1$ to each until it has nothing left. This is called **sequential service**. It captures the fact that a demand deposit is a promise of a fixed amount, paid on request, to whoever asks first. The bank does not know at the start of the day how many depositors will come.

Fix a deposit contract $(c_1, c_2)$ on the resource line with $c_1 \le c_2$, and recall the bank's portfolio: storage $y = (1 - \pi)c_1$ and long investment $x = \pi c_2/R$. Let $f$ be the fraction of *patient* depositors who withdraw at $t = 1$, with $0 \le f \le 1$. Total early withdrawals are then

$$
w = (1 - \pi) + \pi f
$$

depositors, demanding $w\,c_1$ goods.

### What a depositor gets if she waits

The storage $y$ covers exactly the impatient depositors. Each patient depositor who withdraws early forces the bank to liquidate long investment: to raise $c_1$ it must liquidate $c_1/L$ units, because each unit liquidated yields only $L$. For the $\pi f$ patient withdrawers it liquidates

$$
\ell = \frac{\pi f\,c_1}{L} .
$$

The bank can do this only while $\ell \le x$, that is, $\pi f c_1/L \le \pi c_2/R$, or

$$
f \le \bar f = \frac{L\,c_2}{R\,c_1} .
$$

Call $\bar f$ the **failure point**: beyond it, the bank has liquidated everything and still cannot pay all who ask.

For $f \le \bar f$, the long investment that survives, $x - \ell$, pays $R(x - \ell)$ at $t = 2$, shared equally by the $\pi(1 - f)$ patient depositors who waited. Each receives

$$
c_2(f) = \frac{R(x - \ell)}{\pi(1 - f)} = \frac{R\big(\pi c_2/R - \pi f c_1/L\big)}{\pi(1 - f)} = \frac{c_2 - f\,c_1\,R/L}{1 - f} .
$$

Check: with $f = 0$ this is $c_2$, as promised. For $f > \bar f$ nothing is left at $t = 2$, so a waiting depositor gets 0.

A depositor who withdraws early receives $c_1$ as long as $f \le \bar f$. If $f > \bar f$, the bank's total resources at $t = 1$ are $y + xL$, shared out at $c_1$ each in order of arrival; a depositor with a random place in the queue is paid with probability $(y + xL)/(w c_1)$, so her expected receipt is $(y + xL)/w$.

### The tipping point

Waiting is better than withdrawing exactly when $c_2(f) \ge c_1$. Multiply by $1 - f > 0$:

$$
c_2 - f\,c_1\frac{R}{L} \ge c_1(1 - f) \iff c_2 - c_1 \ge f\,c_1\Big(\frac{R}{L} - 1\Big) \iff f \le \hat f = \frac{c_2/c_1 - 1}{R/L - 1} .
$$

> **Proposition 3.3 (the tipping point)**
>
> Let $c_1 \le c_2$ and $L < R$. A patient depositor prefers to wait if she expects a fraction $f \le \hat f$ of the other patient depositors to withdraw, and prefers to withdraw if she expects $f > \hat f$, where $\hat f = (c_2/c_1 - 1)/(R/L - 1)$.

**Proof.** Note first that $\hat f \ge 1 \iff c_2/c_1 \ge R/L \iff \bar f \ge 1$ (compare the formulas for $\hat f$ and $\bar f$). Two cases.

*Case $\bar f \ge 1$ (so $\hat f \ge 1$).* The bank can meet any fraction of early withdrawals, so $c_2(f)$ is the formula above for every $f < 1$, and the chain of equivalences shows $c_2(f) \ge c_1$ for all such $f$: waiting is best. (At $f = 1$ nobody else waits and one waiter is negligible, so we read $c_2(f)$ as its limit as $f \to 1$, which is $c_2 \ge c_1$ if $\bar f = 1$ exactly, and grows without bound if $\bar f > 1$ (the numerator $c_2 - c_1R/L$ is then positive while $1 - f \to 0$); waiting is still best.)

*Case $\bar f < 1$ (so $\hat f < 1$).* For $f \le \bar f$ the comparison of $c_2(f)$ with $c_1$ is the chain of equivalences above; each step multiplies or rearranges by positive quantities ($1 - f > 0$, $c_1 > 0$, $R/L - 1 > 0$). For $f > \bar f$, waiting gives 0 and withdrawing gives a positive amount, so withdrawing is better. It remains to check that the two regions fit together, that is, $\hat f < \bar f$. At $f = \bar f < 1$ we have $c_2(\bar f) = 0 < c_1$, so $\bar f$ lies in the "withdraw" region of the first comparison, which means $\bar f > \hat f$. ∎

The number $\hat f$ is a tipping point. Below it, each depositor who waits is rewarded; above it, each withdrawal makes the next one more attractive, because each liquidation destroys a fraction $1 - L$ of a long investment that would have paid the waiters.

### Two equilibria

> **Theorem 3.4 (Diamond and Dybvig: good and bad equilibria)**
>
> Consider a deposit contract $(c_1, c_2)$ on the resource line with $c_1 \le c_2$. (a) There is always an equilibrium in which no patient depositor withdraws early, and every agent receives the promised $c_1$ or $c_2$. (b) There is also an equilibrium in which all depositors withdraw at $t = 1$ (a **bank run**) if and only if $(1 - \pi)\,c_1 + (\pi c_2/R)\,L < c_1$, or equivalently $c_2/c_1 < R/L$.

**Proof.** (a) If no other patient depositor withdraws ($f = 0$), a patient depositor who waits gets $c_2(0) = c_2 \ge c_1$, so waiting is a best response. Impatient depositors withdraw and are paid from storage. Every agent is choosing optimally.

(b) The two inequalities are the same: subtract $(1 - \pi)c_1$ from both sides of the first to get $\pi c_2 L/R < \pi c_1$, and divide by $\pi c_1 L/R > 0$. Now suppose all patient depositors withdraw ($f = 1$). The left side of the first inequality is everything the bank can raise at $t = 1$, storage plus the liquidation value of the whole long investment, and $c_1$ is what all depositors together demand. If the inequality holds, the bank cannot pay everyone even by liquidating everything ($\bar f = Lc_2/(Rc_1) < 1$, so $f = 1$ is beyond the failure point). Nothing is left for $t = 2$, so a depositor who waits gets 0, while one who joins the queue gets a positive expected amount. Withdrawing is the best response: the run is an equilibrium. If instead $c_2/c_1 \ge R/L$, then $c_2/c_1 - 1 \ge R/L - 1$ and $\hat f \ge 1$, so by Proposition 3.3 waiting is a best response whatever the others do, and a run cannot be an equilibrium. ∎

The theorem is the formal version of the lecture's argument: a patient depositor who anticipates that all other patient depositors will pretend to be impatient knows the bank must liquidate all its long investment, and that this will not be enough if $c_2/c_1 < R/L$.

When does that condition hold? The lecture notes observe that it always holds for the contracts we care about. If $c_1 \ge 1$ and $c_2 \le R$, then $c_2/c_1 \le R < R/L$, the last step because $L < 1$. So:

- the optimal contract, which has $c_1^\ast > 1$ and $c_2^\ast < R$ when agents are risk averse enough, is always vulnerable to a run;
- even the market-replicating contract $(1, R)$ is vulnerable, because $R < R/L$: in a run the bank can raise only $(1 - \pi) + \pi L < 1$.

The only way to make a contract on the resource line run-proof is $c_2/c_1 \ge R/L$, a very steep contract that gives impatient agents little; it gives up precisely the insurance the bank exists to provide.

> **Worked example 3.5: how fragile is the optimal bank?**
>
> Running example: $R = 4$, $L = \tfrac14$, $\pi = \tfrac12$, contract $(c_1, c_2) = (\tfrac43, \tfrac83)$, storage $y = \tfrac23$, long investment $x = \tfrac13$.
>
> *Full run.* The bank can raise $y + xL = \tfrac23 + \tfrac13\cdot\tfrac14 = \tfrac23 + \tfrac{1}{12} = \tfrac34$. All depositors together demand $c_1 = \tfrac43$. Since $\tfrac34 < \tfrac43$, the bank fails: it can pay only $\tfrac34 / \tfrac43 = \tfrac{9}{16}$ of its depositors, about 56 percent. Equivalently, $c_2/c_1 = 2 < R/L = 16$. A depositor who queues receives on average $\tfrac34$ (that is, $\tfrac43$ with probability $\tfrac{9}{16}$), and one who waits receives nothing.
>
> *Failure point.* $\bar f = L c_2/(R c_1) = \tfrac14\cdot 2/4 = \tfrac18$. If more than one patient depositor in eight withdraws, the bank is wiped out at $t = 1$.
>
> *Tipping point.* $\hat f = (2 - 1)/(16 - 1) = \tfrac{1}{15}$. A patient depositor who expects more than one in fifteen of the other patient depositors to withdraw should withdraw herself. For example, at $f = \tfrac{1}{20}$ waiting yields $c_2(f) = (\tfrac83 - \tfrac{1}{20}\cdot\tfrac43\cdot 16)/(1 - \tfrac{1}{20}) = (\tfrac83 - \tfrac{16}{15})\cdot\tfrac{20}{19} = \tfrac{24}{15}\cdot\tfrac{20}{19} = \tfrac{32}{19} \approx 1.684 > \tfrac43$, so she waits. At $f = \tfrac{1}{10}$ waiting yields $(\tfrac83 - \tfrac{32}{15})\cdot\tfrac{10}{9} = \tfrac{8}{15}\cdot\tfrac{10}{9} = \tfrac{16}{27} \approx 0.593 < \tfrac43$, so she runs.
>
> *Why so fragile?* To raise one unit of goods at $t = 1$ the bank must liquidate $1/L = 4$ units of long investment, which would have paid $4R = 16$ units at $t = 2$. So every unit paid out early to a patient depositor costs the waiting depositors $R/L = 16$ units later. With liquidation this destructive, a small run quickly eats the waiters' payoff.

The first figure shows the bank's balance sheet in the two equilibria of Worked example 3.5. In the good equilibrium the assets, valued at what they will actually pay, cover the deposits at both dates: the bank is **solvent**. In the run, the same assets valued at what they fetch *at $t = 1$* fall far short of the deposits that are demanded *at $t = 1$*. Look at the long-investment block: it is worth $\tfrac43$ if held to $t = 2$ and only $\tfrac{1}{12}$ if liquidated.

<!-- visual:f3-4 -->

The interactive lets you play the withdrawal game. Drag the slider for $f$, the fraction of patient depositors you expect to withdraw, and compare the two curves: the payoff from waiting, $c_2(f)$, and the payoff from withdrawing. Where the waiting curve lies above, you wait; where it lies below, you run. Then switch on a remedy (Section 3.8) and watch the waiting curve change.

<!-- visual:i3-2 -->

### Solvent but illiquid

The lecture's bottom line is worth memorising: bank runs can happen because banks may be **solvent but illiquid**. *Solvent* means that the value of the bank's assets, if held to maturity, covers its liabilities; in the good equilibrium the bank pays everything it promised. *Illiquid* means that its assets cannot be turned into cash (here, consumption at $t = 1$) quickly without large losses. Exam 1 asks why a bank run happens in the Diamond–Dybvig model, and the correct answer is exactly this: banks can have a liquidity problem without being insolvent. The wrong answers on that exam are instructive too. Runs do not require anyone to be irrational: every depositor in the run equilibrium is choosing her best response. Nor do they come from the bank having to borrow, or from agents not knowing their types at $t = 0$ (that uncertainty is the reason the bank is useful, not the reason it fails).

Contrast this with the insolvency of Chapter 1, where a bank fails because its assets lose value. Here nothing happens to the fundamentals: $R$, $L$ and $\pi$ are the same in both equilibria. The run destroys value only because depositors expect it, which is why it is called a **self-fulfilling prophecy**.

### Which equilibrium happens?

The model has two equilibria and does not say which one occurs. The lecture notes include a figure on when runs can happen that is third-party material and is not reproduced here. What the model itself tells us is that anything which makes depositors expect others to withdraw can tip the bank, even news that is irrelevant to its fundamentals: a rumour, a run at another bank, a queue seen on television. (Beyond the course: Diamond and Dybvig's paper suggests that a run might be triggered by any commonly observed random event, and later research has built models in which the probability of a run depends on how weak the bank's fundamentals are.) The fragility comes from two features together: the deposit contract promises a fixed $c_1$ on demand, and the bank's assets are illiquid ($L < 1$). Remove either and the run disappears. That is the logic of the remedies.

## 3.8 Remedies

The lecture lists three remedies: narrow banking, suspension of convertibility and deposit insurance. We add a fourth, the lender of last resort, which works through the same mechanism. Each is analysed in the model, with its cost.

### Narrow banking

A **narrow bank** invests nothing in the illiquid technology and stores everything. It can then pay $c_1 = 1$ at $t = 1$ to everybody, with no liquidation; the depositor who waits gets $c_2 = 1$ (the stored goods, kept until $t = 2$). A run is harmless because the bank's assets are perfectly liquid.

The cost is that the narrow bank does no maturity transformation at all. In the running example its depositors get $U = u(1) = -1$, worse even than Robinson Crusoe ($-0.9$), who at least invested $\tfrac29$ in the long technology. Narrow banking removes the fragility by removing the reason for having a bank.

### Suspension of convertibility

Under **suspension of convertibility** the bank announces at $t = 0$ that it will pay $c_1$ to at most a fraction $1 - \pi$ of its depositors at $t = 1$, and then stop. Any depositor who arrives after that sees, in the lecture's words, her demand deposit transformed into a two-period bond: she will be paid at $t = 2$.

Why does this eliminate the run? The bank never needs to liquidate, because it never pays out more than its storage $y = (1 - \pi)c_1$. At $t = 2$ the long investment pays $Rx = \pi c_2$, shared among the depositors who were not paid at $t = 1$; since exactly a fraction $1 - \pi$ were paid, there are $\pi$ of them, and each receives $c_2$. So a patient depositor who waits gets $c_2$ *whatever the others do*. If she tries to withdraw early, she gets $c_1$ if she is among the first $1 - \pi$ in line and $c_2$ otherwise, an expected amount strictly below $c_2$ whenever she has any chance of being served. Waiting is a **dominant strategy**. (If patient depositors did queue early they would take places that impatient depositors need; but since waiting is dominant this never happens.) No patient depositor runs, the suspension is never actually triggered, and the bank delivers the optimal allocation.

The limitation is that suspension works perfectly only because the bank knows exactly how many depositors are impatient. If the fraction of impatient agents were itself uncertain, a bank that stops paying at a fixed number would sometimes turn away genuinely impatient depositors, who would then consume nothing. (Beyond the course: this is the case in which Diamond and Dybvig argue that deposit insurance does better than suspension.)

### Deposit insurance

Under **deposit insurance**, as the lecture puts it, the government steps in when the bank runs out of cash. Suppose the government guarantees that every depositor will receive what the contract promises: $c_1$ if she withdraws at $t = 1$, $c_2$ if she waits, with taxes covering any shortfall. A patient depositor's payoff from waiting is now $c_2 > c_1$ regardless of $f$. The waiting curve of the interactive becomes a flat line at $c_2$, above $c_1$ everywhere. Waiting is dominant, nobody runs, and the guarantee is never called upon: in equilibrium the insurance costs nothing.

The limitations are outside the model but real. The guarantee works only if it is *credible*: depositors must believe the government can and will pay. A government with weak finances cannot stop a run by promising money it does not have; this is the theme of outside liquidity in Chapter 4. And a guarantee changes the bank's incentives: if depositors are protected whatever happens, they stop watching what the bank does with their money. (Beyond the course: this moral hazard is the main argument for combining deposit insurance with the capital requirements and supervision discussed in Chapters 1 and 4.)

### The lender of last resort (beyond the course)

The lecture's remedies list ends with deposit insurance. A closely related policy, which central banks have used since the nineteenth century, is the **lender of last resort**: the central bank lends to a bank facing withdrawals, against the security of its long-term assets, so that the bank does not have to liquidate them. The classic statement is Walter Bagehot's advice, in *Lombard Street* (1873), to lend freely, at a penalty rate, against good collateral.

We can analyse it with the tools of Section 3.7. Suppose that at $t = 1$ the central bank lends the bank whatever it needs, to be repaid at $t = 2$ with gross interest $r$ per unit. To pay $\pi f$ patient withdrawers, the bank borrows $\pi f c_1$ and owes $r\pi f c_1$ at $t = 2$. Its long investment pays $Rx = \pi c_2$ at $t = 2$, so each of the $\pi(1 - f)$ waiters receives

$$
c_2^{LR}(f) = \frac{\pi c_2 - r\pi f c_1}{\pi(1 - f)} = \frac{c_2 - r f c_1}{1 - f} .
$$

This is the formula for $c_2(f)$ with $R/L$ replaced by $r$: borrowing at gross rate $r$ instead of liquidating at $L$ means each unit of $t = 1$ cash costs $r$ units of $t = 2$ goods instead of $R/L$. The same algebra as before shows that waiting beats withdrawing if and only if

$$
f \le \frac{c_2/c_1 - 1}{r - 1} \quad (r > 1).
$$

If the central bank charges $r \le c_2/c_1$, the right side is at least 1, waiting is best whatever the others do, and the run disappears. (The bank can always repay: it owes at most $r\pi c_1 \le \pi c_2$, which its long investment delivers.) A penalty rate is fine, but it must not exceed $c_2/c_1$. The policy works because the bank in the model is solvent: the central bank is lending against assets that really will pay $R$. In practice the hard part is telling an illiquid bank from an insolvent one at the moment of the crisis.

> **Worked example 3.6: comparing the remedies in the running example**
>
> Contract $(c_1, c_2) = (\tfrac43, \tfrac83)$, $R = 4$, $L = \tfrac14$, $\pi = \tfrac12$.
>
> *No remedy:* tipping point $\hat f = \tfrac{1}{15}$; runs are an equilibrium.
>
> *Narrow banking:* everyone gets 1; $U = -1$, certainty equivalent 1, below autarky's $\tfrac{10}{9}$.
>
> *Suspension:* the bank pays at most half its depositors at $t = 1$ (that uses exactly its storage $\tfrac23$). Waiters always receive $4\cdot\tfrac13/\tfrac12 = \tfrac83$; a patient depositor who tries to withdraw gets $\tfrac43$ or $\tfrac83$, never more than $\tfrac83$. Waiting is dominant, and $U = -\tfrac{9}{16}$ is achieved.
>
> *Deposit insurance:* waiting yields $\tfrac83$ for every $f$; no run; the government pays nothing.
>
> *Lender of last resort:* $c_2/c_1 = 2$. At $r = 1.5$ the threshold is $(2 - 1)/(1.5 - 1) = 2 \ge 1$: no run. At $r = 3$ the threshold is $(2 - 1)/(3 - 1) = \tfrac12$: the run is again an equilibrium, though it now takes the expectation that half the patient depositors run, rather than one in fifteen, to tip the bank.

| Remedy | How it removes the run | Cost or limitation |
|---|---|---|
| Narrow banking | assets fully liquid, nothing to liquidate | no maturity transformation, no insurance |
| Suspension of convertibility | waiters' payoff protected by capping early payments | needs exact knowledge of the number of impatient depositors |
| Deposit insurance | government guarantees the waiters' payoff | needs a credible, solvent government; moral hazard |
| Lender of last resort (beyond the course) | borrowing replaces liquidation at rate $r \le c_2/c_1$ | must tell illiquid from insolvent banks |

## 3.9 A firm instead of a bank: shares cannot be run on

Exam 1 of the course contains a long question that modifies the model in an illuminating way. Replace the bank with a **firm** that has the same two technologies. Instead of a deposit contract, the firm gives each agent who hands over her unit of endowment one **share**. A share pays a dividend $D_1$ at $t = 1$ and $D_2$ at $t = 2$ to whoever owns it, patient or impatient. After $D_1$ is paid and types are known, agents can buy and sell shares at a price $P_s$. The firm makes zero profit, so it stores $D_1$ (to pay the $t = 1$ dividend on all shares, of which there is one per agent) and invests $1 - D_1$, giving

$$
D_2 = R\,(1 - D_1) .
$$

Can the firm reproduce a deposit contract $(c_1^\ast, c_2^\ast)$? The exam's answer is yes. Set $D_1 = (1 - \pi)c_1^\ast$ and suppose that at $t = 1$ the impatient agents sell all their shares to the patient agents, who pay for them with their own dividends.

*Price.* The patient agents together spend $\pi D_1$; the impatient agents together sell $1 - \pi$ shares. Market clearing means total spending equals the value of the shares sold:

$$
(1 - \pi)\,P_s = \pi\,D_1 \quad\Longrightarrow\quad P_s = \frac{\pi}{1 - \pi}\,D_1 .
$$

*Impatient consumption.* Each impatient agent eats her dividend plus the price of her share: $D_1 + P_s = D_1\big(1 + \tfrac{\pi}{1 - \pi}\big) = \dfrac{D_1}{1 - \pi} = c_1^\ast$. (Equivalently, as in the exam solution: the impatient agents together receive all the patient agents' dividends plus their own, $D_1$ in total, which is $D_1/(1 - \pi)$ each.)

*Patient consumption.* All the shares (one per agent) end up with the $\pi$ patient agents, so each holds $1/\pi$ shares and receives $D_2/\pi$ at $t = 2$:

$$
\frac{D_2}{\pi} = \frac{R\big(1 - (1 - \pi)c_1^\ast\big)}{\pi} = c_2^\ast ,
$$

the last step being the resource constraint solved for $c_2$.

Are these trades voluntary? An impatient agent values $t = 2$ goods at zero, so she sells at any positive price. A patient agent compares a share, which costs $P_s$ and pays $D_2$, with storage, which pays 1 per unit. The share's return is

$$
\frac{D_2}{P_s} = \frac{R\big(1 - (1 - \pi)c_1^\ast\big)(1 - \pi)}{\pi(1 - \pi)c_1^\ast} = \frac{c_2^\ast}{c_1^\ast} \ge 1 ,
$$

so she is happy to spend her whole dividend on shares.

> **Worked example 3.7: the share economy in numbers**
>
> Running example, $(c_1^\ast, c_2^\ast) = (\tfrac43, \tfrac83)$, $\pi = \tfrac12$, $R = 4$. The dividend is $D_1 = \tfrac12\cdot\tfrac43 = \tfrac23$. The firm stores $\tfrac23$ and invests $\tfrac13$, so $D_2 = 4\cdot\tfrac13 = \tfrac43$. The share price is $P_s = (\tfrac12/\tfrac12)\cdot\tfrac23 = \tfrac23$.
>
> Each impatient agent eats $\tfrac23 + \tfrac23 = \tfrac43$. Each patient agent spends her dividend $\tfrac23$ on one more share (price $\tfrac23$), holds 2 shares, and eats $2\cdot\tfrac43 = \tfrac83$ at $t = 2$. The share's return is $(4/3)/(2/3) = 2 = c_2^\ast/c_1^\ast$.

### Why there is no run

The exam's last question asks whether a run is possible, that is, whether the firm can be liquidated although it is solvent. The answer is no. The firm owes nothing at $t = 1$ beyond the dividend $D_1$, which it has already paid from storage. Shareholders have no right to demand anything else at $t = 1$, so nobody can force it to liquidate the long investment. If some patient agents decided not to buy shares, they could not hurt the firm; they would only lower the share price, which would make shares more attractive to the remaining patient buyers. In the bank, a fall in confidence shows up as a *quantity*, more withdrawals at a fixed price $c_1$, and quantities force liquidation. In the share economy it shows up as a *price*, and prices cannot liquidate a factory.

This exam question adds a useful nuance to Section 3.5. Pure trading at $t = 1$ could not deliver the optimum, because nobody would give up resources after learning her type. But trading *combined with a contract signed at $t = 0$*, the firm's commitment to pay $D_1 = (1 - \pi)c_1^\ast$ to every shareholder, can. The insurance is built into the dividend policy, and the market at $t = 1$ only reshuffles claims. (Beyond the course: the idea that equity can provide the same liquidity insurance as deposits without the fragility is associated with Charles Jacklin's work in the 1980s; it relies on there being no aggregate uncertainty about $\pi$ and on impatient agents not having access to other markets.)

## 3.10 Maturity transformation outside banks

The model speaks about banks with checking accounts, but its logic applies to any institution that finances illiquid, long-term assets with short-term debt that its creditors can refuse to renew. The course makes this connection itself in its lectures on the financial crisis. A bank in Texas making mortgages could sell them to a specialised "factory" that bundled thousands of mortgages and issued claims on their cash flows. The factory financed its purchases partly by selling these securities and partly by borrowing from the market through three-month commercial paper, a special kind of deposit. The slides draw the conclusion: the factory did two things at once, diversification through bundling, and maturity transformation, issuing short-term debt to buy long-term mortgages.

Map this onto the model. The commercial paper plays the role of the demand deposit: every three months its holders decide whether to roll it over, which is the decision to "wait", or to take their money out, the decision to "withdraw". The mortgage securities are the long technology. Their liquidation value $L$ is the price they fetch in a fire sale when many holders try to sell at once, exactly the mechanism of Section 1.9. And because commercial paper was not insured, the remedy that protects ordinary depositors did not protect these lenders.

Beyond the course, history offers many instances of the model's prediction. Waves of bank runs in the early 1930s in the United States led to the creation of federal deposit insurance in 1933. In September 2007 depositors queued outside branches of the British bank Northern Rock, which had funded long-term mortgages largely with short-term market borrowing. In March 2023 Silicon Valley Bank, most of whose deposits exceeded the insured limit, faced withdrawal requests of about \$42 billion in a single day and was closed. The details differ in each case, and in several the bank's solvency was also in doubt, so none is a pure Diamond–Dybvig run. But in each, the speed of the collapse came from the mechanism of this chapter: short-term creditors who rush to withdraw because they expect others to do the same.

Chapter 4 continues this line of thought with Tirole's distinction between *inside* liquidity, which market participants provide to each other, and *outside* liquidity, which only a government can supply through its power to tax, the same power that makes deposit insurance credible.

## 3.11 Exercises

Unless stated otherwise, the "second example" in these exercises is $R = \tfrac94$, $L = \tfrac12$, $\pi = \tfrac35$ (60 percent of agents patient).

1. **(Concept)** In your own words, using the model's three dates and two technologies, explain why an economy in which every household insists on being able to withdraw its savings at $t = 1$ could not, without a bank, fund long investments. What exactly does the bank "transform", and why is the transformation safe when only impatient depositors withdraw?
2. **(Computation)** Second example, autarky. (a) For $I = 0.4$ compute $c_1^A$ and $c_2^A$. (b) Compute expected consumption at $I = 0.4$, and find the investment that maximises expected consumption, with the resulting expected consumption. (c) Show that the allocation in (a) wastes resources by computing $(1 - \pi)c_1^A + \pi c_2^A/R$, and split the waste into the part due to liquidation and the part due to idle storage.
3. **(Computation)** (Adapted from Problem Set 2.) Let $R = \tfrac32$ and $L = \tfrac12$, and let agents maximise expected consumption in autarky. (a) Find the threshold probability $\bar\pi$ above which they invest everything long. (b) Give the optimal investment and expected consumption for $\pi = 0.4$ and for $\pi = 0.6$. (c) Compare each with the expected consumption agents would get if they knew their type at $t = 0$.
4. **(Derivation)** Autarky with logarithmic utility, $u(c) = \ln c$. (a) Show that when the optimum is interior, $I^A = \dfrac{\pi}{1 - L} - \dfrac{1 - \pi}{R - 1}$. (b) Compute $I^A$, $c_1^A$, $c_2^A$ for the second example and for the running example ($R = 4$, $L = \tfrac14$, $\pi = \tfrac12$). (c) Check your answer for the running example against the general CRRA formula $I^A = (k - 1)/\big((R - 1) + k(1 - L)\big)$.
5. **(Concept and computation)** (a) Explain why no bond can be traded at $t = 1$ at a price above 1 or below $L/R$. (b) In the running example, suppose agents expected the price $p = \tfrac12$. What would every agent invest, and what would the supply and demand of bonds be? Repeat for $p = \tfrac18$. (c) Problem Set 2 states the trading band as $L \le p \le 1$. For the second example, compute $1/R$, $L$ and $L/R$, and decide whether the equilibrium price lies in each band.
6. **(Computation)** (Adapted from Problem Set 2.) Second example, market economy. (a) Find the equilibrium bond price and aggregate long investment. (b) Verify that bond supply equals bond demand. (c) Compute expected consumption and compare it with the best risk-neutral autarky value from Exercise 2. (d) Show that the market allocation beats the autarky allocation with $I = 0.4$ in each state separately.
7. **(Computation)** (Adapted from Problem Set 2.) Second example. Agents cannot trade but deposit their endowment in a bank. Describe the bank's investment and its payments at $t = 1$ and $t = 2$ that replicate the trading equilibrium, and verify that the bank's books balance at both dates.
8. **(Derivation)** For CRRA utility with coefficient $\gamma$, (a) derive $c_1^\ast = 1/\big((1 - \pi) + \pi R^{1/\gamma - 1}\big)$ and $c_2^\ast = R^{1/\gamma}c_1^\ast$ from the optimality condition and the resource constraint; (b) show that $c_1^\ast$ increases with $\gamma$; (c) find the limits of $c_1^\ast$ as $\gamma \to \infty$ and as $\gamma \to 0$, and interpret them.
9. **(Computation)** Second example with $u(c) = -1/c$. (a) Compute $c_1^\ast$, $c_2^\ast$ and check the optimality condition. (b) How much does the bank store and invest? (c) Compute expected utility and the certainty equivalent for the optimal contract and for the market allocation.
10. **(Computation)** (Adapted from Problem Set 2, bonus question.) Second example with risk-neutral agents. (a) Find the contract that maximises expected consumption, and compare expected consumption with the market. (b) Why can a pure trading economy not deliver it? (c) Is this contract vulnerable to a run?
11. **(Proof)** Show that a deposit contract on the resource line with $c_1 > c_2$ would make the bank fail even without any panic: every patient depositor withdraws early, and the bank cannot pay. Explain how Theorem 3.2(a) rules this out for the optimal contract.
12. **(Computation)** Second example, optimal contract of Exercise 9. (a) In a full run, how much can the bank raise at $t = 1$, and what fraction of depositors is paid? (b) Compute the failure point $\bar f$ and the tipping point $\hat f$. (c) Compute a waiting depositor's payoff $c_2(f)$ for $f = \tfrac{1}{10}$ and $f = \tfrac15$, and say what she does in each case.
13. **(Concept)** (Adapted from Exam 1.) True or false? Give a reason. (a) In the Diamond–Dybvig model, runs happen because some depositors are irrational. (b) A bank that suffers a run in the model must have made bad investments. (c) The bank improves on the market because it lets agents consume as if they knew their type at $t = 0$. (d) If $L = 1$, the market-replicating contract $(1, R)$ cannot suffer a run. (e) Deposit insurance that is never paid out achieves nothing.
14. **(Proof)** (a) Prove that every contract on the resource line with $c_1 \ge 1$ satisfies $c_2/c_1 < R/L$. (b) Find the run-proof contract on the resource line with the largest $c_1$, and show that its $c_1$ is below 1. (c) Compute it, and its expected utility with $u(c) = -1/c$, for the running example, and compare with autarky and narrow banking.
15. **(Computation)** Second example, optimal contract of Exercise 9. (a) Under suspension of convertibility, at what fraction of depositors does the bank stop paying, and what does each waiting depositor receive? (b) If all patient depositors try to withdraw anyway, what is a patient depositor's expected payoff from joining the queue? Compare it with waiting. (c) Compute expected utility under narrow banking and compare.
16. **(Computation)** (Adapted from Exam 1.) Second example. A firm replaces the bank and issues shares as in Section 3.9, aiming to implement the optimal contract of Exercise 9. (a) Find $D_1$, the firm's investment, and $D_2$. (b) Find the share price $P_s$. (c) Verify the consumption of both types and the number of shares each patient agent buys. (d) Explain why the firm cannot suffer a run.
17. **(Application)** A securitisation "factory" funds mortgage securities with commercial paper. Model it with $\pi = \tfrac{7}{10}$ (70 percent of paper holders have no need for cash at $t = 1$), $R = \tfrac54$, fire-sale value $L = \tfrac12$, and the contract $c_1 = 1$ for holders who do not roll over. (a) Find $c_2$ on the resource line. (b) Is a run an equilibrium? Compute the share of holders paid in a full run, $\bar f$ and $\hat f$. (c) Suppose market support raises the fire-sale value to $L = \tfrac45$; recompute $\hat f$ and the full-run resources. (d) For which $L < 1$, if any, would this contract be run-proof? Which remedy of Section 3.8 is relevant for lenders who are not insured?
18. **(Proof)** (Beyond the course.) A central bank lends to the bank at $t = 1$ at gross rate $r$. (a) Derive the payoff $c_2^{LR}(f)$ of a waiting depositor. (b) Prove that waiting is a best response for every $f$ if and only if $r \le c_2/c_1$, and that the bank can then always repay. (c) For the optimal contract of Exercise 9, find the highest such rate, and the tipping point at $r = 2$.

### Solutions

> **Solution 3.1**
>
> A household that insists on withdrawing at $t = 1$ can only use the short technology, storage: anything put into the long technology is worth only $L < 1$ at $t = 1$. If every saver behaves this way, nobody invests long, and the economy forgoes the return $R > 1$; in the real world, nobody funds the 30-year mortgage.
>
> The bank transforms maturities: its liabilities are demand deposits, claims that can be cashed at $t = 1$, while its assets include long investment that pays only at $t = 2$. The transformation is safe when only impatient depositors withdraw because the bank knows, by the law of large numbers, that exactly a fraction $1 - \pi$ of depositors will need cash at $t = 1$. It stores just enough, $(1 - \pi)c_1$, to pay them and invests the rest long for the patient depositors, who withdraw at $t = 2$. Pooling many depositors turns unpredictable individual needs into a predictable aggregate need. The danger is that this calculation fails if patient depositors also withdraw early.

> **Solution 3.2**
>
> (a) $c_1^A = 1 - (1 - \tfrac12)(0.4) = 0.8$ and $c_2^A = 1 + (\tfrac94 - 1)(0.4) = 1 + 0.5 = 1.5$.
>
> (b) $E[c] = 0.4\cdot 0.8 + 0.6\cdot 1.5 = 0.32 + 0.9 = 1.22$. Check with the formula: $1 + 0.4\,[0.6\cdot 1.25 - 0.4\cdot 0.5] = 1 + 0.4\cdot 0.55 = 1.22$. The slope $0.55$ is positive, so the optimum is $I = 1$; equivalently $\pi = 0.6 > (1 - L)/(R - L) = 0.5/1.75 = \tfrac27$. Then $E[c] = \pi R + (1 - \pi)L = 1.35 + 0.2 = 1.55$.
>
> (c) $(1 - \pi)c_1^A + \pi c_2^A/R = 0.4\cdot 0.8 + 0.6\cdot 1.5/2.25 = 0.32 + 0.4 = 0.72$. So $0.28$ of the endowment is wasted. Liquidation: each impatient agent destroys $(1 - L)I = 0.5\cdot 0.4 = 0.2$, and there are $0.4$ of them, so $0.08$. Idle storage: each patient agent eats $0.6$ from storage, which could have been produced by investing only $0.6/2.25 = \tfrac{4}{15}$, so she wastes $0.6 - \tfrac{4}{15} = \tfrac13$; times $0.6$ patient agents gives $0.2$. Total $0.08 + 0.2 = 0.28$.

> **Solution 3.3**
>
> (a) $\bar\pi = (1 - L)/(R - L) = (\tfrac12)/(1) = \tfrac12$.
>
> (b) For $\pi = 0.4 < \tfrac12$ the slope $\pi(R - 1) - (1 - \pi)(1 - L) = 0.2 - 0.3 = -0.1$ is negative, so $I = 0$ and $E[c] = 1$. For $\pi = 0.6$ the slope is $0.3 - 0.2 = 0.1 > 0$, so $I = 1$ and $E[c] = 0.6\cdot 1.5 + 0.4\cdot 0.5 = 1.1$.
>
> (c) Knowing her type, an agent consumes 1 if impatient and $R$ if patient, so $E[c] = (1 - \pi) + \pi R$: $0.6 + 0.6 = 1.2$ for $\pi = 0.4$, and $0.4 + 0.9 = 1.3$ for $\pi = 0.6$. In both cases uncertainty costs $0.2$ in expected consumption: with $\pi = 0.4$ the patient agents lose $R - 1 = 0.5$ each ($0.4\cdot 0.5 = 0.2$); with $\pi = 0.6$ the impatient agents lose $1 - L = 0.5$ each ($0.4\cdot 0.5 = 0.2$).

> **Solution 3.4**
>
> (a) With $u'(c) = 1/c$ the first-order condition is $\dfrac{\pi(R - 1)}{1 + (R - 1)I} = \dfrac{(1 - \pi)(1 - L)}{1 - (1 - L)I}$. Cross-multiplying: $\pi(R - 1)\big(1 - (1 - L)I\big) = (1 - \pi)(1 - L)\big(1 + (R - 1)I\big)$. Collect the terms in $I$: $\pi(R - 1) - (1 - \pi)(1 - L) = I\,(R - 1)(1 - L)\,[\pi + (1 - \pi)] = I\,(R - 1)(1 - L)$. Dividing, $I^A = \dfrac{\pi}{1 - L} - \dfrac{1 - \pi}{R - 1}$.
>
> (b) Second example: $I^A = 0.6/0.5 - 0.4/1.25 = 1.2 - 0.32 = 0.88 = \tfrac{22}{25}$; $c_1^A = 1 - 0.5\cdot 0.88 = 0.56 = \tfrac{14}{25}$; $c_2^A = 1 + 1.25\cdot 0.88 = 2.1$. Check: $\pi(R - 1)/c_2^A = 0.75/2.1 = \tfrac{5}{14}$ and $(1 - \pi)(1 - L)/c_1^A = 0.2/0.56 = \tfrac{5}{14}$. Running example: $I^A = 0.5/0.75 - 0.5/3 = \tfrac23 - \tfrac16 = \tfrac12$; $c_1^A = 1 - \tfrac34\cdot\tfrac12 = \tfrac58$; $c_2^A = 1 + 3\cdot\tfrac12 = \tfrac52$.
>
> (c) With $\gamma = 1$, $k = \pi(R - 1)/\big((1 - \pi)(1 - L)\big) = 1.5/0.375 = 4$, so $I^A = (4 - 1)/(3 + 4\cdot 0.75) = 3/6 = \tfrac12$. The two formulas agree. (Compare $I^A = \tfrac29$ for $\gamma = 2$ in Worked example 3.1: the more risk-averse agent invests less in the illiquid technology.)

> **Solution 3.5**
>
> (a) A patient agent can store a $t = 1$ good and eat it at $t = 2$; a bond gives her $1/p$ instead. If $p > 1$ she gets less than 1 and does not buy: no demand. An impatient agent can liquidate a unit of long investment for $L$, or sell the claims to its output, $R$ units at $t = 2$, for $pR$. If $p < L/R$, then $pR < L$ and she liquidates instead of selling: no supply.
>
> (b) At $p = \tfrac12$: $pR = 2 > 1$, so everyone sets $I = 1$. Bond supply is $(1 - \pi)RI = \tfrac12\cdot 4 = 2$; demand is $\pi(1 - I)/p = 0$. Excess supply: the price must fall. At $p = \tfrac18$: $pR = \tfrac12 < 1$, so everyone sets $I = 0$. Supply is 0; demand is $\tfrac12\cdot 1/\tfrac18 = 4$. Excess demand: the price must rise.
>
> (c) $1/R = \tfrac49 \approx 0.444$, $L = 0.5$, $L/R = \tfrac29 \approx 0.222$. The equilibrium price $\tfrac49$ lies in our band $[\tfrac29, 1]$ but not in the band $[L, 1] = [0.5, 1]$. At $p = \tfrac49$ an impatient agent selling the claims to one unit of long investment gets $pR = 1 > L = 0.5$, so she is indeed better off selling than liquidating. The band with $L/R$ is the one that follows from comparing these two options.

> **Solution 3.6**
>
> (a) $p = 1/R = \tfrac49$ and $I^M = \pi = \tfrac35$.
>
> (b) Supply: $(1 - \pi)RI = 0.4\cdot 2.25\cdot 0.6 = 0.54$. Demand: $\pi(1 - I)/p = 0.6\cdot 0.4\cdot 2.25 = 0.54$.
>
> (c) $c_1^M = 1$ and $c_2^M = \tfrac94$, so $E[c] = 0.4 + 0.6\cdot 2.25 = 1.75$, above the best autarky value $1.55$ by $0.2$. The gain is exactly the liquidation loss avoided: in autarky with $I = 1$, impatient agents ($0.4$ of the population) liquidated and lost $1 - L = 0.5$ each.
>
> (d) With $I = 0.4$, autarky gives $c_1^A = 0.8 < 1 = c_1^M$ and $c_2^A = 1.5 < 2.25 = c_2^M$. The market is better in both states.

> **Solution 3.7**
>
> The bank offers $(c_1, c_2) = (1, \tfrac94)$. At $t = 0$ it receives deposits of 1, stores $(1 - \pi)c_1 = 0.4$ and invests $\pi c_2/R = 0.6\cdot 2.25/2.25 = 0.6$ long, the same long investment as the market. At $t = 1$ storage yields $0.4$; the impatient depositors ($0.4$ of the population) withdraw 1 each, total $0.4$. At $t = 2$ the long investment yields $0.6\cdot 2.25 = 1.35$; the patient depositors ($0.6$) withdraw $2.25$ each, total $1.35$. Both dates balance exactly, with no liquidation.

> **Solution 3.8**
>
> (a) With $u'(c) = c^{-\gamma}$, $u'(c_1) = R\,u'(c_2)$ reads $c_1^{-\gamma} = R\,c_2^{-\gamma}$, so $(c_2/c_1)^\gamma = R$ and $c_2 = R^{1/\gamma}c_1$. Substituting into $(1 - \pi)c_1 + \pi c_2/R = 1$ gives $c_1\big[(1 - \pi) + \pi R^{1/\gamma}/R\big] = 1$, and $R^{1/\gamma}/R = R^{1/\gamma - 1}$.
>
> (b) As $\gamma$ increases, the exponent $1/\gamma - 1$ decreases. Since $R > 1$, the function $s \mapsto R^{s}$ is increasing, so $R^{1/\gamma - 1}$ decreases. The denominator $(1 - \pi) + \pi R^{1/\gamma - 1}$ therefore decreases and $c_1^\ast$ increases.
>
> (c) As $\gamma \to \infty$, $1/\gamma - 1 \to -1$, so $c_1^\ast \to 1/\big((1 - \pi) + \pi/R\big)$, and $c_2^\ast/c_1^\ast = R^{1/\gamma} \to 1$: full insurance, equal consumption in both states. As $\gamma \to 0$, $R^{1/\gamma - 1} \to \infty$, so $c_1^\ast \to 0$ and $c_2^\ast = R^{1/\gamma}c_1^\ast$ approaches the risk-neutral solution $R/\pi$ (from the resource constraint with $c_1 = 0$): no insurance at all, as in Exercise 10.

> **Solution 3.9**
>
> (a) $\gamma = 2$: $R^{1/2} = \tfrac32$ and $R^{-1/2} = \tfrac23$. So $c_1^\ast = 1/(0.4 + 0.6\cdot\tfrac23) = 1/0.8 = \tfrac54$ and $c_2^\ast = \tfrac32\cdot\tfrac54 = \tfrac{15}{8}$. Check: $u'(c_1^\ast) = (4/5)^2 = \tfrac{16}{25}$ and $R\,u'(c_2^\ast) = \tfrac94\cdot(8/15)^2 = \tfrac94\cdot\tfrac{64}{225} = \tfrac{16}{25}$.
>
> (b) Storage $(1 - \pi)c_1^\ast = 0.4\cdot 1.25 = \tfrac12$; long investment $\pi c_2^\ast/R = 0.6\cdot\tfrac{15}{8}\cdot\tfrac49 = \tfrac12$.
>
> (c) Optimal: $U^\ast = -0.4\cdot\tfrac45 - 0.6\cdot\tfrac{8}{15} = -\tfrac{8}{25} - \tfrac{8}{25} = -\tfrac{16}{25} = -0.64$, certainty equivalent $\tfrac{25}{16} = 1.5625$. Market: $U^M = -0.4\cdot 1 - 0.6\cdot\tfrac49 = -0.4 - \tfrac{4}{15} = -\tfrac23 \approx -0.667$, certainty equivalent $1.5$. The bank raises the certainty equivalent by $0.0625$.

> **Solution 3.10**
>
> (a) Expected consumption on the resource line is $R - (R - 1)(1 - \pi)c_1$, decreasing in $c_1$, so $c_1 = 0$ and $c_2 = R/\pi = \tfrac94/\tfrac35 = \tfrac{15}{4}$. Expected consumption is $0.6\cdot\tfrac{15}{4} = 2.25 = R$, against $1.75$ in the market.
>
> (b) Impatient agents would have to accept nothing. At $t = 1$, once an agent knows she is impatient, she will never give up her goods voluntarily; only a commitment made at $t = 0$ (or coercion) can enforce the lottery.
>
> (c) No. A depositor who withdraws early receives $c_1 = 0$, so no patient depositor ever gains by withdrawing, whatever others do. Formally $c_2/c_1$ is unbounded, so the condition $c_2/c_1 < R/L$ fails. A contract that provides no insurance has nothing to run on.

> **Solution 3.11**
>
> If $c_1 > c_2$ and no other patient depositor withdraws, a patient depositor who waits gets $c_2$, while one who withdraws and stores gets $c_1 > c_2$. So every patient depositor withdraws: $f = 1$ is forced, not feared. The bank then owes $c_1$ in total at $t = 1$ and can raise at most $(1 - \pi)c_1 + (\pi c_2/R)L$. Because $L < 1 < R$ we have $c_2 L/R < c_2 < c_1$, so $(1 - \pi)c_1 + \pi c_2 L/R < (1 - \pi)c_1 + \pi c_1 = c_1$: the bank fails. Theorem 3.2(a) shows the optimal contract has $c_1^\ast < c_2^\ast$, so the optimum is incentive compatible and this failure does not arise; the only danger is the panic of Section 3.7.

> **Solution 3.12**
>
> (a) Storage $\tfrac12$ plus liquidation value $\tfrac12\cdot\tfrac12 = \tfrac14$ gives $\tfrac34$. Demand is $c_1 = \tfrac54$, so the fraction paid is $\tfrac34/\tfrac54 = \tfrac35$.
>
> (b) $c_2/c_1 = \tfrac32$ and $R/L = \tfrac92$. $\bar f = L c_2/(R c_1) = \tfrac12\cdot\tfrac32/\tfrac94 = \tfrac13$. $\hat f = (\tfrac32 - 1)/(\tfrac92 - 1) = \tfrac12/\tfrac72 = \tfrac17$.
>
> (c) $c_1 R/L = \tfrac54\cdot\tfrac92 = \tfrac{45}{8}$. For $f = \tfrac{1}{10}$: $c_2(f) = (\tfrac{15}{8} - \tfrac{45}{80})/\tfrac{9}{10} = \tfrac{105}{80}\cdot\tfrac{10}{9} = \tfrac{35}{24} \approx 1.458 > \tfrac54$: she waits ($\tfrac{1}{10} < \tfrac17$). For $f = \tfrac15$: $c_2(f) = (\tfrac{15}{8} - \tfrac98)/\tfrac45 = \tfrac68\cdot\tfrac54 = \tfrac{15}{16} \approx 0.938 < \tfrac54$: she withdraws ($\tfrac15 > \tfrac17$).

> **Solution 3.13**
>
> (a) False. In the run equilibrium every depositor is choosing her best response given what the others do; the run is self-fulfilling, not irrational.
>
> (b) False. $R$, $L$ and $\pi$ are the same in both equilibria, and in the good equilibrium the same bank pays everything it promised. The bank is solvent but illiquid.
>
> (c) False. That describes the *market* outcome $(1, R)$, the allocation agents would choose knowing their type. The bank does better by providing insurance against the type, giving impatient agents more than 1.
>
> (d) True. With $L = 1$, $R/L = R = c_2/c_1$, so the strict inequality $c_2/c_1 < R/L$ fails. Directly: in a full run the bank can raise $(1 - \pi) + \pi\cdot 1 = 1$, enough to pay everyone $c_1 = 1$, and $c_2(f) = (R - fR)/(1 - f) = R > 1$ for every $f < 1$, so waiting is always better.
>
> (e) False. Its value lies in changing expectations: because waiting is guaranteed $c_2$, nobody runs, and the good equilibrium is the only one. It is precisely when it works best that it is never paid out.

> **Solution 3.14**
>
> (a) On the resource line with $c_1 \ge 1$: $(1 - \pi)c_1 \ge 1 - \pi$, so $\pi c_2/R = 1 - (1 - \pi)c_1 \le \pi$, that is $c_2 \le R$. Then $c_2/c_1 \le R/1 = R < R/L$, since $L < 1$.
>
> (b) A contract is run-proof if and only if $c_2/c_1 \ge R/L$. On the resource line, raising $c_1$ lowers $c_2$, so $c_2/c_1$ falls as $c_1$ rises; the largest run-proof $c_1$ has $c_2 = (R/L)c_1$. Substituting: $(1 - \pi)c_1 + \pi c_1/L = 1$, so $c_1 = 1/\big((1 - \pi) + \pi/L\big)$. Since $L < 1$, $\pi/L > \pi$ and the denominator exceeds 1, so $c_1 < 1$.
>
> (c) Running example: $c_1 = 1/(\tfrac12 + 2) = \tfrac25$ and $c_2 = 16\cdot\tfrac25 = \tfrac{32}{5}$. Check: $\tfrac12\cdot\tfrac25 + \tfrac12\cdot\tfrac{32}{5}/4 = \tfrac15 + \tfrac45 = 1$. Expected utility: $-\tfrac12\cdot\tfrac52 - \tfrac12\cdot\tfrac{5}{32} = -\tfrac54 - \tfrac{5}{64} = -\tfrac{85}{64} \approx -1.328$. This is worse than autarky ($-0.9$) and narrow banking ($-1$). Making a contract run-proof by design destroys the insurance it was meant to provide.

> **Solution 3.15**
>
> (a) The bank stops after paying a fraction $1 - \pi = \tfrac25$ of depositors, which uses exactly its storage $\tfrac25\cdot\tfrac54 = \tfrac12$. It never liquidates, so at $t = 2$ the long investment pays $\tfrac94\cdot\tfrac12 = \tfrac98$, shared among the remaining $\tfrac35$ of depositors: $\tfrac98/\tfrac35 = \tfrac{15}{8}$ each.
>
> (b) If all depositors queue ($w = 1$), a patient depositor is served with probability $\tfrac25$ and otherwise receives $\tfrac{15}{8}$ at $t = 2$: expected payoff $\tfrac25\cdot\tfrac54 + \tfrac35\cdot\tfrac{15}{8} = \tfrac12 + \tfrac98 = \tfrac{13}{8} = 1.625 < \tfrac{15}{8} = 1.875$. Waiting is better, so the run collapses.
>
> (c) Narrow banking gives everyone 1, so $U = -1$, against $U^\ast = -0.64$ with suspension. Narrow banking is safe but throws away all the gains from the long technology.

> **Solution 3.16**
>
> (a) $D_1 = (1 - \pi)c_1^\ast = 0.4\cdot 1.25 = \tfrac12$. The firm stores $\tfrac12$ and invests $\tfrac12$, so $D_2 = \tfrac94\cdot\tfrac12 = \tfrac98$.
>
> (b) $(1 - \pi)P_s = \pi D_1$ gives $P_s = (0.6/0.4)\cdot\tfrac12 = \tfrac34$.
>
> (c) Impatient: $D_1 + P_s = \tfrac12 + \tfrac34 = \tfrac54 = c_1^\ast$. Patient: the $0.4$ shares sold are bought by $0.6$ patient agents, $\tfrac{0.4}{0.6} = \tfrac23$ share each, costing $\tfrac23\cdot\tfrac34 = \tfrac12 = D_1$. Each holds $1 + \tfrac23 = \tfrac53$ shares and eats $\tfrac53\cdot\tfrac98 = \tfrac{15}{8} = c_2^\ast$. The share's return is $\tfrac98/\tfrac34 = \tfrac32 = c_2^\ast/c_1^\ast \ge 1$, so patient agents buy willingly.
>
> (d) The firm has no obligation at $t = 1$ other than $D_1$, already paid from storage. Shareholders cannot demand early repayment, so nothing can force liquidation. Pessimism would lower $P_s$, a price, rather than trigger withdrawals, a quantity.

> **Solution 3.17**
>
> (a) $(1 - \pi)c_1 + \pi c_2/R = 1$: $0.3 + 0.7\,c_2/1.25 = 1$, so $c_2 = 1.25 = R$. This is the market-replicating contract.
>
> (b) $c_2/c_1 = 1.25 < R/L = 2.5$, so a run is an equilibrium. Full-run resources: $0.3 + 0.7\cdot 0.5 = 0.65$, so 65 percent of holders are paid. $\bar f = L c_2/(R c_1) = 0.5\cdot 1.25/1.25 = \tfrac12$; $\hat f = (1.25 - 1)/(2.5 - 1) = \tfrac{0.25}{1.5} = \tfrac16$.
>
> (c) With $L = 0.8$: $R/L = 1.5625$, $\hat f = 0.25/0.5625 = \tfrac49$; full-run resources $0.3 + 0.7\cdot 0.8 = 0.86 < 1$. The factory is much harder to tip (it takes the expectation that $\tfrac49$ of the others stop rolling over, rather than $\tfrac16$), but a full run is still an equilibrium.
>
> (d) Run-proof requires $c_2/c_1 \ge R/L$, that is $1.25 \ge 1.25/L$, that is $L \ge 1$. No $L < 1$ works: as shown in Section 3.7, the market-replicating contract is always run-prone when liquidation is costly. Holders of commercial paper were not covered by deposit insurance, so the relevant remedies are those that supply liquidity from outside: a lender of last resort, or outside liquidity provided by a government (Chapter 4). (The application to 2007 is beyond the course.)

> **Solution 3.18**
>
> (a) To pay $\pi f$ patient withdrawers $c_1$ each, the bank borrows $\pi f c_1$ and owes $r\pi f c_1$ at $t = 2$. Its long investment pays $Rx = \pi c_2$. The remainder is shared by $\pi(1 - f)$ waiters: $c_2^{LR}(f) = (\pi c_2 - r\pi f c_1)/(\pi(1 - f)) = (c_2 - r f c_1)/(1 - f)$.
>
> (b) Waiting is at least as good as withdrawing when $c_2 - r f c_1 \ge c_1(1 - f)$, that is $c_2 - c_1 \ge f c_1 (r - 1)$. If $r \le 1$ the right side is at most 0 and the inequality holds for every $f$. If $r > 1$ it holds for every $f \le 1$ exactly when it holds at $f = 1$, that is $c_2 - c_1 \ge c_1(r - 1)$, or $r \le c_2/c_1$. Conversely, if $r > c_2/c_1$, the inequality fails for $f$ close to 1; in a full run the bank would owe $r\pi c_1 > \pi c_2$, more than its long investment can repay, so it cannot borrow enough against its assets, a waiting depositor gets nothing, and the run is an equilibrium. Repayment: the bank owes at most $r\pi c_1 \le (c_2/c_1)\pi c_1 = \pi c_2 = Rx$, which its long investment delivers.
>
> (c) $c_2^\ast/c_1^\ast = \tfrac32$, so the highest rate is $r = 1.5$. At $r = 2$ the tipping point is $(\tfrac32 - 1)/(2 - 1) = \tfrac12$: a run occurs only if depositors expect more than half of the other patient depositors to withdraw (compare $\tfrac17$ without the central bank).

## 3.12 Summary

Diamond and Dybvig model the second reason the course gives for why banks exist. Savers face a private risk of needing their resources early, while the most productive investments take time and lose value if interrupted. Alone, like Robinson Crusoe, an agent must compromise between storage and the long technology, and whichever she chooses she wastes resources: impatient agents liquidate, patient agents hold idle storage. A bond market at $t = 1$ removes that waste; its price is $p = 1/R$, aggregate long investment equals the fraction $\pi$ of patient agents, and everyone gets what she would have chosen had she known her type, 1 or $R$. But the market leaves agents exposed to the luck of their type. If they are risk averse enough, $u'(1) > R\,u'(R)$, they would rather insure, and the insurance can only be arranged at $t = 0$.

A bank offering demand deposits provides exactly that insurance. By storing $(1 - \pi)c_1$ and investing $\pi c_2/R$ it can offer any allocation on the resource line, including the optimum with $1 < c_1^\ast < c_2^\ast < R$, and patient depositors have no reason to withdraw early as long as they expect the others to wait. Yet the same contract has a second equilibrium. If patient depositors expect others to withdraw, the bank must liquidate long assets at $L < 1$, which lowers what is left for those who wait, and above a tipping point every patient depositor prefers to run. Runs are possible whenever $c_2/c_1 < R/L$, which is always the case for contracts that insure. They are self-fulfilling and hit banks that are solvent but illiquid. Narrow banking removes runs by removing maturity transformation; suspension of convertibility and deposit insurance remove them by guaranteeing the payoff of those who wait, and in equilibrium they cost nothing. A firm issuing tradable shares can deliver the same insurance with no possibility of a run, because a loss of confidence lowers a price instead of forcing liquidation.

- Two technologies: storage (1 for 1) and the long technology ($R > 1$ at $t = 2$, only $L < 1$ if liquidated at $t = 1$); types are private and learned at $t = 1$.
- Autarky: $c_1^A = 1 - (1 - L)I$, $c_2^A = 1 + (R - 1)I$; always some waste.
- Market: $p = 1/R$, $I^M = \pi$, $(c_1^M, c_2^M) = (1, R)$; trade is possible only for $L/R \le p \le 1$.
- Resource constraint $(1 - \pi)c_1 + \pi c_2/R = 1$; optimum $u'(c_1^\ast) = R\,u'(c_2^\ast)$, with $c_1^\ast < c_2^\ast$; for CRRA, $c_2^\ast/c_1^\ast = R^{1/\gamma}$.
- Bank: stores $(1 - \pi)c_1$, invests $\pi c_2/R$; incentive compatible because $c_1 \le c_2$.
- Runs: a run equilibrium exists if and only if $c_2/c_1 < R/L$; tipping point $\hat f = (c_2/c_1 - 1)/(R/L - 1)$.
- Remedies: narrow banking, suspension of convertibility, deposit insurance, and (beyond the course) a lender of last resort charging at most $c_2/c_1$.

## Sources

- MIT OpenCourseWare, 14.02 Principles of Macroeconomics, Spring 2014, Francesco Giavazzi: [course page](https://ocw.mit.edu/courses/14-02-principles-of-macroeconomics-spring-2014/).
- Lecture notes for the first sessions, "Macroeconomics and the Financial Crisis" (Lectures 4 and 5, Diamond–Dybvig I and II): why banks exist (heterogeneity of preferences), the model of maturity transformation, agents' types, the world of Robinson Crusoe, the market economy and its equilibrium, why the market outcome is in general not optimal, how a bank can improve on the market, why and when bank runs can happen, and possible remedies. A third-party figure in these notes is not reproduced.
- Problem Set 2 and its solutions, "Bank Run Model": known types, autarky with expected consumption, the bond-price band, the trading equilibrium, the bank replicating it, and the risk-neutral bonus question; adapted for Exercises 3, 5, 6, 7 and 10.
- Exam 1, Long Question "A Modification of the Diamond-Dybvig model", with solutions: the bank's maximum promise and investment, and the firm issuing shares; adapted for Section 3.9, Worked example 3.7 and Exercise 16. Exam 1 multiple-choice questions on Diamond and Dybvig, adapted for Exercise 13.
- Lecture notes "Financial Crisis and Our Models": review of the two reasons banks exist, and securitisation "factories" funded by three-month commercial paper; used in Section 3.10 and Exercise 17.
- D. Diamond and P. Dybvig, "Bank runs, deposit insurance, and liquidity", Journal of Political Economy 91 (1983), the paper the lectures follow.
- Beyond the course (supplementary): the tipping-point analysis and the payoff function $c_2(f)$ under sequential service (Section 3.7), the CRRA closed forms, the lender-of-last-resort analysis (Section 3.8, Exercise 18) and W. Bagehot, *Lombard Street* (1873); the remark on equity contracts associated with C. Jacklin; the historical episodes in Section 3.10 (US deposit insurance in 1933, Northern Rock in 2007, Silicon Valley Bank in 2023). All numerical examples are the author's own.
