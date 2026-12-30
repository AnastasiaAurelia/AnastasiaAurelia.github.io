## 10.1 When the model says one thing and the pay slip says another

Every chapter so far has leaned on one shorthand. Consumers maximize utility. Firms maximize profit. Chapter 9 used the second half of that sentence to derive the supply curve of a competitive firm: produce where price equals marginal cost, shut down below the minimum of average variable cost, and enter or exit until economic profit is zero. All of it rests on the claim that the people who run firms want profit and nothing else.

Lecture 12 of 14.01SC starts by saying that this claim is "clearly not right in reality for every firm", and then gives evidence. In 2004 the net income of the drug maker Eli Lilly fell by 29%, yet its chief executive received a 41% raise to \$12.5 million a year. In 2009, the worst year for the financial system since 1929, Citigroup and Merrill each lost more than \$27 billion, and the pay of each chief executive still rose by more than 10%, to about \$15 million. Add the corporate jet that a medium-sized company does not need, and the profit-maximizing firm of Chapter 9 starts to look like a fantasy.

There are two ways to respond, and the lecture lays out both.

The first response says that what looks wasteful is not. A superb executive may be worth far more than she is paid. The lecture's analogy is the basketball player Michael Jordan, who at his peak salary of \$33 million a year was, on the professor's reckoning, still underpaid relative to the value he added to the Chicago Bulls, which exceeded \$50 million. Pay that looks huge is not evidence of waste unless you compare it with what the person produces. The professor adds that you could have made this argument with a straight face 10 or 15 years before, but that it is hard to make now, given pay rising as profits collapse.

The second response, which the lecture prefers, is that the firm is not one decision-maker. It is a chain of people with different interests, and the people who run the firm are not the people who own it. This is the **agency problem**, and it is the subject of this chapter. We will build a small mathematical model of it, see why the standard fixes (boards, ownership stakes, stock options) work only partly, and then ask whether the profit-maximization assumption survives.

Here is the plan, in the order of the lecture:

- What separates a corporation from the sole proprietorship that the earlier chapters secretly had in mind.
- A model of a manager who spends the firm's money on perks, and how much he spends as a function of his ownership stake.
- Why owners cannot simply watch, and why boards of directors do not fully solve this.
- Stock and stock options as a way to align interests, the pay data in the lecture's Figure 12-1, and the two unintended consequences of options: excessive risk-taking and outright cheating.
- Why competition limits, but does not abolish, managerial slack, and where this leads (from the positive question of what firms do to the normative question of whether the outcome is good).

> **Key idea: the question this chapter asks**
>
> Producer theory predicts what firms do *if* they maximize profit. This chapter asks when that "if" holds. The honest answer from the lecture is "by and large, yes, but you must know what lies behind it".

## 10.2 Ownership and control

### The firm you have been assuming

In the models of the preceding chapters a firm is one person who owns the machines, hires the workers, decides what to make, and keeps whatever is left after paying the bills. The lecture calls this a **sole proprietorship** (or a partnership, if a few people share). The defining feature is a *commonality of interest*: the people who earn the profit are the people who control production. If you start a company after graduation, you will probably be there 18 hours a day, you decide, and you gain or lose directly. A person in that position has a strong reason to choose the profit-maximizing output, because the money is hers.

### The firm that actually produces most output

The lecture points out that most production in the United States does not happen this way. It happens in **corporations**, and what defines a corporation is a **separation of ownership and control**.

- The **owners** are the stockholders (also called equity holders): people who invested money in the company.
- The decisions about production are made by **managers**, who are employees of the owners.

Managers may own some shares, but by and large the owners are people who do not control the everyday decisions.

### Why separation is not a mistake

It is tempting to read the separation as a design flaw. The lecture's argument is that it is unavoidable once a company is big. If you add up the stock funds the professor owns, his stake in Microsoft is about 0.000000000001%. Giving someone with that stake a vote on each product decision would be absurd: he knows nothing about what Microsoft does, and a million such owners could not coordinate. So owners hire managers, and the managers decide.

Two facts about this arrangement matter for everything that follows.

1. The owners and the managers want different things. Owners want profit. A manager, in the lecture's words, cares not only about the profits he makes but also about how happy his life is, and some things that make his life happy are not profit-maximizing.
2. The owners cannot easily check which things the manager is doing. As the lecture says, it may be hard to figure out if you are the owner.

The second fact is the new ingredient. Up to now our models had **perfect information**: everyone knew what everything costs, and everyone could shop costlessly across providers. The lecture says explicitly that the agency problem is the first example of *imperfect information*, a theme it promises to return to later in the semester.

### Vocabulary

Economists name the two sides of the relationship.

- The **principal** is the party who wants something done: here, the shareholders.
- The **agent** is the party who does it on the principal's behalf: here, the managers (and, one level down, every employee the managers hire).
- An **agency problem** (or principal-agent problem) arises when the agent's interests differ from the principal's *and* the principal cannot perfectly observe what the agent does or knows.

Both conditions are necessary. If the interests were identical, no problem would arise. If the principal could observe everything, she could write a contract that forbids whatever she dislikes.

## 10.3 The agency problem as a model

The lecture illustrates the agency problem with a story about a private jet. We start with the story, then give a model in which the manager's behaviour can be calculated.

### The jet

Suppose you own a medium-sized company. Its head is jealous of friends at bigger companies who have their own jets, while he flies commercial. (The lecture's joke is a billionaires' club in a television cartoon that downgrades its member to the millionaires' club when his wealth falls.) He knows that a jet is not profit-maximizing: priced at competitive rates, commercial travel is cheaper. So he prepares a polished presentation that shows the company would save 20% by buying a jet. What the slides do not say is that, for the commercial side of the comparison, he used the *highest* fares from A to B rather than the lowest. Unless you are an expert on air fares, you will not notice. You approve the jet, and the "saving" does not exist.

The numbers are easy to build, and they show how strong the effect of one hidden choice can be.

> **Worked example 10.1: cooking the comparison**
>
> The company makes 200 round trips a year. The highest fare on the route is \$1,500 per trip and the lowest is \$900. Owning a jet costs \$240,000 a year in total.
>
> What the manager presents: commercial travel at the highest fare costs $200 \times 1500 = 300{,}000$ dollars. The jet costs 240,000, so it "saves" $300{,}000 - 240{,}000 = 60{,}000$ dollars, which is $60{,}000/300{,}000 = 20\%$ of the commercial bill. That matches the 20% in the lecture's story.
>
> What is true if the company buys the cheapest tickets: commercial travel costs $200 \times 900 = 180{,}000$ dollars. The jet costs $240{,}000 - 180{,}000 = 60{,}000$ dollars *more*, which is $60{,}000/180{,}000 = 33.3\%$ more.
>
> The same \$60,000 appears in both calculations with opposite signs. Shareholders lose \$60,000 a year, and the entire difference comes from one number the owner could not check. Notice that *nothing in the story requires the manager to break a law*; he only needs to know more than the owner.

This is the pattern the lecture wants you to remember: the agent has information the principal lacks (here, the true cost of flying), and uses it to serve himself.

### A model with numbers

To turn this story into economics we need three ingredients: what the manager gains from perks, what the perks cost the firm, and how much of the cost lands on him.

Let $x \ge 0$ be the amount (in millions of dollars per year) that the manager spends on perks: jets, lavish offices, a larger staff than needed. Let $\pi_0$ be the firm's profit *before* any perk spending. The firm's profit after the perks is

$$
\pi(x) = \pi_0 - x .
$$

The profit-maximizing level of perks is therefore $x = 0$: every dollar spent on perks is a dollar less profit.

The manager enjoys perks, with diminishing marginal enjoyment (the first jet matters more than the third). We use the simple form

$$
v(x) = a x - \tfrac12 x^2 ,
$$

where $a > 0$ is a taste parameter. The marginal enjoyment of the next dollar of perks is $v'(x) = a - x$, which starts at $a$ and falls to zero at $x = a$. Using the language of earlier chapters, $v$ is the manager's utility from perks, and the formula is the same diminishing-marginal-utility pattern you met in Chapter 4.

Finally, let $s$ be the fraction of the firm's equity (shares) the manager owns, with $0 \le s \le 1$. His share of the profit is $s\,\pi(x)$. For simplicity his salary is fixed, so it does not depend on $x$ and can be ignored. The manager's utility from his choice of $x$ is

$$
U(x) = s\,(\pi_0 - x) + a x - \tfrac12 x^2 .
$$

### Solving the manager's problem

He chooses $x \ge 0$ to maximize $U$. The derivative is

$$
U'(x) = -s + a - x ,
$$

and the second derivative is $U''(x) = -1 < 0$, so $U$ is strictly concave: a point where the derivative is zero is the unique maximum. Setting $U'(x) = 0$ gives $x = a - s$. If that is negative (which can only happen when $a < s$), then $U'(x) = a - s - x < 0$ for every $x \ge 0$, so $U$ is falling on the whole allowed range and the best choice is the corner $x = 0$. So

$$
x^{\ast}(s) = \max\{\,a - s,\; 0\,\} .
$$

The economic reading is a marginal condition you know from Chapter 5: spend on perks until the marginal enjoyment $v'(x)$ equals the marginal cost *to him*. A dollar of perks costs the firm one dollar, but costs the manager only $s$ dollars, because he bears only his share $s$ of the lost profit. The rest, $1 - s$, is borne by the other shareholders. This is the problem in one sentence: **the agent decides, but the principal pays**.

> **Worked example 10.2: a manager with a 1% stake**
>
> Take $a = 3$, $\pi_0 = 20$ (millions of dollars) and $s = 0.01$.
>
> The manager's marginal condition is $3 - x = 0.01$, so $x^{\ast} = 2.99$. The firm's profit is $20 - 2.99 = 17.01$ million.
>
> The manager's own utility is $U = 0.01 \times 17.01 + 3(2.99) - \tfrac12 (2.99)^2 = 0.1701 + 8.97 - 4.47005 = 4.67005$.
>
> Compare a manager with no stake at all ($s = 0$): $x^{\ast} = 3$, profit $17$. And a manager who owns the firm outright ($s = 1$): $x^{\ast} = 2$, profit $18$.
>
> Two lessons. First, even a 1% stake barely changes the behaviour of a manager with no stake. Second, the sole proprietor of Chapter 9 does not choose zero perks either. He chooses $x = 2$, because there the last dollar of perks gives him exactly one dollar of enjoyment. He is not a profit maximizer in the narrow sense; he is a happiness maximizer who pays for his own happiness.

### What the agency problem actually costs

That last observation deserves care, because it changes what "waste" means. The *total* benefit of perks minus their cost is

$$
W(x) = v(x) - x = (a - 1)x - \tfrac12 x^2 ,
$$

which counts the manager's enjoyment and the firm's loss together (a dollar transferred between owners and manager cancels out). Its derivative is $a - 1 - x$, so the combination is maximized at $x_e = a - 1$ when $a \ge 1$. This is the **efficient** level of perk spending: the point at which the marginal enjoyment equals the full marginal cost. It is positive. A world with zero perks is not efficient when people truly enjoy them and pay for them in their own pocket.

The sole proprietor ($s = 1$) chooses $x = a - 1 = x_e$: he takes the efficient amount. A manager with $s < 1$ spends more than that, because he pays only a fraction of the cost. The shortfall, the **agency loss**, is the efficient total minus the actual total:

$$
L(s) = W(x_e) - W(x^{\ast}) .
$$

Since $W(x) = \tfrac12 (a-1)^2 - \tfrac12 (x - (a-1))^2$ (complete the square), and $x^{\ast} - x_e = (a - s) - (a - 1) = 1 - s$, we obtain

$$
L(s) = \tfrac12 (1 - s)^2 \qquad (a \ge 1,\ 0 \le s \le 1).
$$

Check with the numbers of Worked example 10.2. For $s = 0.01$: $L = \tfrac12 (0.99)^2 = 0.49005$. Direct calculation: for $a = 3$ we have $W(x) = 2x - \tfrac12 x^2$, so $W(2) = 4 - 2 = 2$ and $W(2.99) = 5.98 - 4.47005 = 1.50995$; the difference is $0.49005$. The two routes agree.

Here is how the loss and the profit behave as the stake grows.

| Manager's stake $s$ | Perk spending $x^{\ast} = 3 - s$ | Profit $20 - x^{\ast}$ | Agency loss $\tfrac12(1-s)^2$ |
|---|---|---|---|
| 0 | 3.00 | 17.00 | 0.5000 |
| 0.01 | 2.99 | 17.01 | 0.4901 |
| 0.10 | 2.90 | 17.10 | 0.4050 |
| 0.25 | 2.75 | 17.25 | 0.2813 |
| 0.50 | 2.50 | 17.50 | 0.1250 |
| 1.00 | 2.00 | 18.00 | 0.0000 |

Profit rises with the stake, but slowly: since $x^{\ast} = 3 - s$, raising $s$ by 0.1 raises profit by only 0.1 million. The profit-maximizing level of perks is zero, and even a full owner does not go there. The picture below shows the same relationship, together with the efficient level.

<!-- visual:f10-1 -->

The figure draws perk spending as a straight line falling from 3 at $s = 0$ to 2 at $s = 1$, with the horizontal line at the efficient level 2. Notice that the gap between the two is $1 - s$ and that the agency loss is the *square* of that gap (halved). The loss falls fastest per unit of stake when the stake is small and flattens as $s$ approaches 1, but a stake of 1% is a change of only 0.01 in $s$, so it removes almost none of the loss. The interactive below lets you change the manager's taste $a$ and stake $s$.

<!-- visual:i10-1 -->

> **Warning: what the model leaves out**
>
> The model has one manager, one kind of waste, a fixed salary and an observable stake. It describes the direction of the effect (smaller stake, more spending on perks, lower profit) and gives an exact formula inside the assumptions. It does not tell you how big perk spending is in any real company; that is an empirical question outside the lecture. The numbers $a = 3$ and $\pi_0 = 20$ are author-chosen, "Beyond the course": the lecture gives the story and the logic, not this functional form.

## 10.4 Watching the agent: monitoring, free riders and boards

### Why owners do not simply watch

If the cost of perks is paid by shareholders, shareholders should police it. The trouble is that policing is itself costly (time, accountants, investigators), and the benefit of policing is shared by *all* owners while its cost falls on whoever does it. A shareholder with a tiny stake gains a tiny fraction of the saving, so she will not do it. This is a **free-rider problem**, a term not used in the lecture, though the lecture's remark about owning 0.000000000001% of Microsoft is exactly this logic.

The calculation is short. Suppose monitoring costs $c$ dollars and would stop waste of $w$ dollars a year. An owner holding a fraction $s$ of the firm keeps $s\,w$ of the saving. Monitoring pays for that owner only if

$$
s\,w \ge c, \qquad\text{that is,}\qquad s \ge \frac{c}{w}.
$$

> **Worked example 10.3: who is willing to monitor?**
>
> Waste of \$8 million a year could be stopped by an investigation that costs \$1 million. The threshold stake is $c/w = 1/8 = 12.5\%$.
>
> An index-fund investor holding 0.1% would gain $0.001 \times 8{,}000{,}000 = 8{,}000$ dollars, against a cost of 1,000,000: she will not act. An investor holding 20% would gain $0.2 \times 8{,}000{,}000 = 1{,}600{,}000$ dollars, a net gain of 600,000, and she acts.
>
> Even though the investigation is worth 8 times its cost to the owners as a group, a firm with only tiny owners never carries it out. This is a gap between what is good for the owners together and what is rational for each owner separately.

At the end of the lecture the professor remarks on empirical evidence that fits this logic: companies with much more concentrated ownership (his example is firms in which Warren Buffett holds 20%) do a much better job with chief executive pay than companies owned by a crowd of tiny shareholders. The calculation above is the reason one would expect it. We take the lecture's remark as a report of findings, not as something proved in this chapter.

### The board of directors

Corporations have known about the problem "from time immemorial", and the standard response is an intermediary: a **board of directors**, a set of people appointed by the owners and paid to watch the managers. The lecture's example is that a director of a Fortune 500 company makes \$100,000 or more a year for what is essentially a part-time job: "we can't afford to pay attention, but we will appoint you".

The lecture then explains why this does not fully work.

- It is hard for a director to figure out what is really happening inside the company.
- The directors are often chosen by the management of the company, not by the owners. Managers can fill the board with friends who will be kind to them. (The lecture also describes the typical board as retired executives who are the manager's golf partners.)

The professor's example is Richard Grasso, who rose from the mail room to head the New York Stock Exchange and retired with a severance package of \$187 million. The lecture says the board consisted of friends who had known him since he was young, and that when directors were questioned, several did not realize how large the package was.

The conclusion in the lecture is that a board *does not solve* the agency problem: there is still too much of an information gap between managers and the board, not to mention between managers and owners. It describes the information structure in three layers. The owners of a big company are a diffuse set of people who do not know what is going on. The managers know exactly what they are doing. The board is in between: partly informed, partly not. Each layer is an agent of the one above and an informed insider relative to it.

## 10.5 Aligning incentives: stock, options and the data on CEO pay

### The idea

About 25 years before the lecture, the thinking was that the fix is to **align the incentives** of managers and owners: make the managers care about profit enough that they will pursue it even when it makes their life a little uncomfortable. The way to do that is to turn them into (part) owners. If the manager's income is tied to the company's profitability, then, as in our model, the cost of a perk to him goes up. Formally, raising $s$ in Section 10.3 raises his marginal cost of perks from $s$ to something closer to 1. The lecture gives two ways to do it.

1. Pay in **stock**: instead of cash, give shares. His fortunes are then tied directly to the company's performance.
2. Pay in **stock options**, which the lecture says is cheaper, at least in principle.

### What an option is

A share of stock says you own a tiny piece of the company. A **stock option** is not a piece of the company. It is a document that grants you the *right to buy* a share at a fixed price, called the **strike price**, which is typically today's price.

> **Worked example 10.4: the lecture's million options**
>
> A company's stock is trading at \$100. The board grants its chief executive 1,000,000 options with a strike price of \$100.
>
> If the stock rises to \$150, the executive exercises the options: he buys 1,000,000 shares at \$100 each, paying \$100 million, and sells them at \$150, receiving \$150 million. His gain is $1{,}000{,}000 \times (150 - 100) = 50{,}000{,}000$ dollars, the \$50 million the lecture mentions.
>
> If the stock ends at \$80, the right to buy at \$100 is worthless (nobody pays \$100 for a share worth \$80), and he receives nothing. He does not pay anything either.
>
> The payoff of one option at the time of exercise is therefore $\max\{S - K, 0\}$, where $S$ is the stock price and $K$ is the strike price. With $K = 100$: the payoff is 0 for $S \le 100$ and $S - 100$ for $S > 100$.

The lecture also makes two comments about the owners' side of the deal.

First, options are cheap for the company at the time they are given. The lecture's rough claim is that an option at today's price costs about half as much, in the value transferred, as handing over the share itself. (The exact ratio depends on how volatile the stock is and how long the option lasts; the lecture states only "about half" and we will not go beyond it.) The owners get "all the incentive" to raise the price, "but it costs you half as much".

Second, an option is not free. When the stock is \$150 and the executive buys at \$100, the owners could have sold that share to someone else at \$150. By letting the executive take it for \$100, the owners give up \$50. A member of the audience asked whether "the market" pays; the professor replied that the owners do, in the sense that the value of the transfer comes out of their pockets even though the actual transaction takes place in the market.

<!-- visual:f10-2 -->

The figure above shows the payoff of one share held until the end of the year and one option on that share. The stock payoff is a diagonal line through the starting price. The option payoff is flat at zero up to the strike and then rises with the same slope: it is the stock line with the losses cut off. Keep that "kink" in mind: Section 10.6 is about it.

### Figure 12-1: how CEO pay changed

The lecture's Figure 12-1 plots the pay of a typical chief executive from 1984 to 2006, broken into components. Before 1992 the data separate only two categories (salary and bonus versus options); from 1992 the figure splits salary and bonus separately and also shows options. The professor reads the following off the figure.

- In 1984 the typical CEO earned about \$500,000, all of it salary and bonus: essentially no options.
- By 1992 the figure was about \$1 million, and a decent share was already in options.
- At the peak around 2002, the typical pay was about \$3.5 million and the majority was options.
- Salary and bonus "barely grew" between 1992 and 2002; the growth was in options.

The vertical axis of the printed figure is labelled "Median CEO pay", while the lecture speaks of "mean" pay in one place and "typical" in another; the chapter uses the word typical for that reason. We do not reproduce intermediate values from the picture, because the text extracted from the figure does not give them. The four points above are the facts we can state from the lecture.

> **Worked example 10.5: how fast did pay grow?**
>
> From \$0.5 million in 1984 to \$3.5 million in 2002 is a factor of $3.5/0.5 = 7$ over 18 years. The constant yearly growth factor $g$ solves $g^{18} = 7$, so $g = 7^{1/18}$. Since $\ln 7 = 1.9459$ and $1.9459/18 = 0.10811$, we get $g = e^{0.10811} = 1.1142$: about 11.4% a year.
>
> For 1992 to 2002 the factor is $3.5/1.0 = 3.5$ over 10 years, so $g = 3.5^{1/10} = e^{0.12528} = 1.1335$: about 13.3% a year, faster than the longer period. (These are growth rates of the dollar amounts as read from the figure; the lecture does not say whether they are adjusted for inflation, so no real-terms claim is made.)
>
> If the majority (more than half) of the \$3.5 million was options, then options were worth more than \$1.75 million and salary plus bonus was below \$1.75 million. The 1992 split between cash and options is not given in the lecture, so we cannot compute the growth of salary and bonus alone; the lecture's own statement is only that it "barely grew".

<!-- visual:f10-3 -->

The figure above summarizes the four anchor points. It is deliberately sparse: it marks what the lecture says and nothing more.

The lecture's story of the 1990s is the following. The new pay arrangement was seen as a cheap way to align incentives. Michael Jensen of Harvard Business School, who suggested it, "made fortunes" doing so, and many people attributed the strong economy of the 1990s to it: a new era of productivity brought by finally solving the incentive problem. Then, the professor says, "people were wrong": growth slowed in the 2000s and the economy later "crashed". The reason is the economist's favourite one, **unintended consequences**. Options produced two of them.

## 10.6 Unintended consequence one: excessive gambling

### The real problem

A shareholder is hurt when the company falls in value. An option holder is not hurt in the same way: if the share price is below the strike, the option is worth zero whether the price is 99 or 20. The option payoff has a floor of zero but no ceiling. A person with that payoff has reason to like gambles that a shareholder would reject.

### The lecture's comparison

Two employees work at a company whose stock is worth \$100. Each will leave in exactly a year (the lecture sets aside long-run dynamics). One is given a share of stock, the other an option to buy a share at \$100. Someone offers the company an investment with two outcomes.

- With probability 0.10, the company's value doubles: a return of +100%.
- With probability 0.90, its value falls by 20%.

The right benchmark for profit maximization is *expected value*: the probability of winning times the value if you win, plus the probability of losing times the value if you lose. (The lecture says it will come back to this concept when it studies uncertainty.) A profit-maximizing firm should take only gambles with positive expected value.

For the firm, per \$100 of value:

$$
0.10 \times (+100) + 0.90 \times (-20) = 10 - 18 = -8 .
$$

The expected return is $-8\%$. The law of large numbers (repeat the gamble many times and the average outcome approaches the expected value) tells us the firm loses about 8% on average. It lowers profits.

The **stockholder** holds \$100 of shares. With probability 0.1 they become \$200; with probability 0.9 they become \$80. Her expected value is $0.1 \times 200 + 0.9 \times 80 = 20 + 72 = 92$. She loses 8 on average, so she votes no.

The **option holder** has the right to buy at \$100. In the good outcome the share is worth \$200, so the option pays $200 - 100 = 100$. In the bad outcome the share is worth \$80 and the option pays 0, not $-20$. His expected payoff is

$$
0.1 \times 100 + 0.9 \times 0 = 10 .
$$

Without the gamble the share stays at \$100 and the option is worth zero at exercise. The gamble raises his expected payoff from 0 to 10. He votes yes: "heads he wins, tails he walks away".

<!-- visual:i10-2 -->

### The general result

Let the gamble win with probability $p$ and return $+W$ (as a fraction, so $W = 1$ means +100%), and lose with probability $1 - p$ with return $-L$ (so $L = 0.2$ means a 20% fall), with $0 < L < 1$. Per \$100 of stock held:

- Stockholder's expected change: $100\,[\,pW - (1-p)L\,]$. This is positive exactly when $p(W + L) > L$.
- Option holder's expected payoff (strike \$100, price \$100 today): $100\,p\,W$. This is positive for *every* $p > 0$.

The stockholder therefore accepts the gamble exactly when

$$
p > p^{\ast} = \frac{L}{W + L}.
$$

With $W = 1$ and $L = 0.2$ the threshold is $p^{\ast} = 0.2/1.2 = 1/6 \approx 0.167$. At $p = 0.10$ the shareholder says no and the option holder says yes, as we computed. The agreement region of the two parties is $p > 1/6$. For $0 < p < 1/6$ the option holder wants gambles that destroy value.

The reason is the shape of the payoff, not any special feature of the numbers. It is worth stating as a proposition, with proof, because it is the mathematical core of the lecture's point.

> **Proposition 10.1 (options reward risk)**
>
> Let $S$ be a random share price with finite possible values and expected value $E[S] = K$, and let the option have strike $K$. Then the expected option payoff satisfies $E[\max\{S - K, 0\}] \ge 0$, with strict inequality whenever $S$ takes a value above $K$ with positive probability. The expected stock gain $E[S] - K$ equals zero.

**Proof.** Each outcome has $\max\{S - K, 0\} \ge 0$, so the average is at least 0. If some outcome with positive probability has $S > K$, that outcome contributes a strictly positive term while no term is negative, so the average is strictly positive. The stock gain $E[S - K] = E[S] - K = 0$ by hypothesis. ∎

So a gamble that leaves the *expected* price unchanged (a mean-preserving spread) gives the shareholder nothing and the option holder something. For example, if the price is 120 or 80 with equal probability and $K = 100$, the stock has expected value $0.5 \times 120 + 0.5 \times 80 = 100$ (no gain), while the option has expected payoff $0.5 \times 20 + 0.5 \times 0 = 10$. In the lecture's gamble the expected price *falls* (to 92), yet the option holder still gains, because the upside is large enough.

> **Key idea: why options distort risk**
>
> A share loses when the company loses. An option holder cannot lose more than the zero floor, so for him spreading outcomes out raises his expected payoff. The incentive fix that makes managers care about the share price also makes them love volatility. The lecture reports that this is "exactly what we saw in the economy": companies and managers gambling on things that sounded very good, some of which worked and some of which did not.

The lecture's discussion with the audience added that more sophisticated packages can be designed, for example by mixing instruments. That points to the second problem, which concerns who designs them.

## 10.7 Unintended consequence two: cheating and fraud

### The designers benefit from the design

The second problem the lecture names is: who decided the structure of the options? The managers. Executive compensation committees designed the options the managers received, and, as noted in Section 10.4, those committees and boards are often staffed by friends of the manager. The best incentive structure for the owners is not the structure that makes the manager richest, and the second is the one that gets chosen.

### Backdating

The lecture describes a Wall Street Journal investigation of a list of stock option grants. It found that companies frequently **backdated** options. The scheme is: the stock has just risen; the company pretends the option was granted *before* the rise, with the earlier, lower strike price. The recipient receives a gain for doing nothing.

> **Worked example 10.6: the value of a backdate**
>
> A company's shares trade at \$100. During the week they rise to \$130. The compensation committee now grants 1,000,000 options but records the grant date as a week earlier, with a strike of \$100.
>
> If the executive exercises immediately, he gains $1{,}000{,}000 \times (130 - 100) = 30{,}000{,}000$ dollars. A *properly dated* grant at the strike of \$130 would be worth nothing at that moment ($\max\{130 - 130, 0\} = 0$). The whole \$30 million is a pure transfer from the shareholders, and no future performance is required for the executive to earn it.
>
> Incentive property: the \$30 million does not depend on anything the executive does from now on. It is a lump sum added to whatever the options would later pay for performance. A payment that does not reward effort is not an incentive; it is a gift.

The lecture gives two illustrations. In the first, a chief executive received six option grants, each of which happened, on paper, to be dated the day before a big jump in the share price. The executive said he was lucky; the Journal's simulation put the chance of such luck at about 1 in 1 billion.

To see why such a probability is plausible, here is a hypothetical (the lecture does not give the Journal's method). If each grant independently had a 3% chance of landing on the day before a big jump, then all six would do so with probability $0.03^6 = 7.29 \times 10^{-10}$, about 1 in 1.4 billion. With a 10% chance per grant it would be $10^{-6}$, 1 in a million. The conclusion is not sensitive to the exact assumption: six independent coincidences are very rare.

In the second illustration, the Cablevision company granted and backdated options to its vice chairman from 1997 to 2002, but he had died in 1999. In the lecture's quotation (the professor quoted a published remark), trying "to incentivize a corpse" was not complying with the spirit of the shareholder-approved option plans. Here the incentive property fails in the most extreme way: a person who is not working puts in no effort, so the payment cannot reward any.

### Fraud

Backdating, in the lecture's words, is "sort of cheating", and one can go further to outright fraud. The lecture's example is Enron. Its executives reported figures that were wrong, the stock price rose, they cashed in their options and left. If you are caught, the lecture says, the fine was about one third of what you made.

The lecture draws the broader conclusion that much of the wealth that appeared in the stock market in the 1990s was "false wealth", created by people saying their companies were worth more than they were.

The economics of deterrence is simple. Suppose the gain from fraud is $G$, the probability of detection is $d$, and the penalty is a multiple $f$ of the gain. The expected net payoff is

$$
G - d\,f\,G = G\,(1 - d f) .
$$

Fraud has a negative expected payoff, and is therefore deterred, only if $d f > 1$ (at $d f = 1$ it merely breaks even). With the lecture's penalty $f = 1/3$ the product $d f \le 1/3 < 1$ even if detection is certain ($d = 1$). So no detection rate can deter, and the net payoff is at least $\tfrac23 G$. To deter at a detection probability $d = 0.25$ one would need $f > 4$. (This arithmetic ignores jail, reputation and other costs of being caught that the lecture does not discuss.)

### No right answer

The lecture closes this thread by stressing that in this problem "there is no right answer". If you do not give managers incentives, they may not maximize profit. If you do give incentives, they may cheat to maximize *their* profit rather than the company's. That is why the structure has to be complicated, with owners, committees and monitors, and why the lecture describes the corporate-finance field (courses 15.401 and 15.402 at MIT) as the place to study how such arrangements are really built. The professor adds an honest caveat about his own presentation: half of what he said, he admits, comes from a non-specialist, and the specialists are in that other field.

## 10.8 Does competition keep managers honest?

### The argument

After the lecture has shown how firms can depart from profit maximization it says, in the next breath, that the course will "go back after this and assume corporations maximize profits again", because "by and large, it's right". Is there an argument for that conclusion? The lecture does not spell one out. The mechanism of Chapter 9 supplies one, and the problem-solving video on the market with identical firms (Problem Set 5, Problem 4) shows the mechanism at work: if existing firms earn economic profit, more firms enter until profit is driven down to zero and every firm is forced to produce at the minimum of average cost, "lean and mean".

Now add a firm that carries **slack**: an extra cost $k$ per year (perks, waste, an unnecessary jet) that its rivals do not carry. If rivals can sell at a price equal to their minimum average cost, the slack firm cannot match it without losing money. The argument is that competition *selects*: firms with slack lose money and leave, and what remains is close to profit-maximizing. The word "selection" and the slack parameter $k$ are the author's; this section is "Beyond the course" in the sense that the lecture states the conclusion and Chapter 9's mechanism provides the steps.

### A worked example with numbers

> **Worked example 10.7: slack under short-run profit and long-run competition**
>
> Every efficient firm has cost $C(q) = 9 + q^2$, where $q$ is output. Then marginal cost is $MC = 2q$, average cost is $AC = 9/q + q$, and the minimum of average cost is where $MC = AC$: $2q = 9/q + q$, so $q^2 = 9$ and $q = 3$, with $AC = 3 + 3 = 6$. The long-run price will therefore be \$6.
>
> Market demand is $Q = 36 - p$.
>
> **Short run, 6 firms.** Each firm supplies where $p = MC = 2q$, so $q = p/2$. (In the short run the fixed cost 9 is sunk and average variable cost is $q$, whose minimum is 0, so the firm supplies at every positive price; the price 6 matters only for the long run.) With 6 firms, $Q = 6 \cdot p/2 = 3p$. Setting supply equal to demand: $3p = 36 - p$, so $p = 9$, $Q = 27$ and each firm sells $q = 4.5$. Profit per firm is $9 \times 4.5 - (9 + 4.5^2) = 40.5 - 29.25 = 11.25$.
>
> A firm with slack $k$ has cost $9 + q^2 + k$ and the same marginal cost, so it also produces 4.5 and earns $11.25 - k$. It survives (profit at least zero) as long as $k \le 11.25$.
>
> **Long run.** Profits of 11.25 attract entry until price falls to the minimum of average cost, \$6. Then $Q = 36 - 6 = 30$, each firm produces $q = 3$, and the number of firms is $30/3 = 10$. Profit per efficient firm is $6 \times 3 - (9 + 9) = 0$.
>
> The slack firm at \$6 earns $6 \times 3 - (18 + k) = -k$ if it produces 3; at any output its average cost has a minimum of $2\sqrt{9 + k} > 6$ for $k > 0$, so it loses money at the long-run price whatever it does. It cannot stay in business unless its owner subsidizes it.

The two cases give the lesson of this section: slack of up to the amount of economic profit can survive; in a long-run competitive market where profit is zero, no slack can survive *unless someone is willing to pay for it*.

<!-- visual:f10-4 -->

The figure plots the profit of a firm with slack $k$ against $k$, in the short run (price 9) and the long run (price 6). Notice that the long-run line starts at zero and goes straight down. This makes the point of the previous paragraph visible: at the break-even point of the short-run line, $k = 11.25$, the long-run firm has already lost 11.25.

### Where the argument stops

The selection argument is persuasive but incomplete, and the lecture's own examples show why.

- **It needs competition.** In markets with persistent economic profit, which the lecture says will be studied starting two lectures later (monopoly and oligopoly), there is room for slack equal to the profit. A monopoly that earns 100 a year can carry slack of up to 100 a year without any entry or exit.
- **It needs the owner to be the loser.** A sole proprietor who enjoys perks (Section 10.3) willingly accepts lower accounting profit. The selection argument eliminates slack only to the extent that owners cannot afford it.
- **It acts slowly.** The slack firm in Worked example 10.7 survives through the whole short run. The 1990s fraud described in Section 10.7 lasted for years before it ended.
- **It does not address pay at the top directly.** Executive pay is a small fraction of the cost of a large company. A firm can pay its chief executive more than he is worth and still sell at the competitive price if the excess is small relative to total cost; the argument above bites on large amounts of slack.

The last point is a plausible observation of the author about orders of magnitude, not a statement in the lecture; we flag it as such. What the lecture does say is the practical conclusion: use the profit-maximization assumption because it delivers the right big picture, and remember what is behind it.

## 10.9 From what firms do to whether it is good

The remainder of Lecture 12 has a different purpose, and it is the bridge to the next stage of the course. Producer theory so far is **positive** analysis: the study of the way things are (why firms produce this many widgets, why they hire this many workers). The lecture now introduces **normative** analysis: the study of the way things *should* be. The lecture's examples: is it good that the company made so much profit; would it be better with or without a minimum wage? Chapter 9 showed that in the long run, with free entry and exit, firms earn zero profit and the supply curve is horizontal. We did not ask whether that is a good outcome. The professor, who owns stock in profitable companies, says he is not sure he would like it.

Normative analysis of this kind is called **welfare economics**. Here welfare means well-being, not payments to the poor, which is another use of the word. Without it, the lecture says, you cannot discuss the role of government at all: until you talk about welfare you can only describe what happens, not whether it should.

### The measurement problem

Welfare analysis is harder than positive analysis for a reason stated in the chapter on utility: utility is *ordinal*, not cardinal. A utility function tells you whether you prefer package A to package B, but "utils" have no meaning in themselves. So welfare economics measures well-being in dollars.

- For firms this is easy: it is profit.
- For consumers the lecture uses **compensating variation**: instead of asking how sad you would be without something, ask how many dollars it would take to compensate you. How much more would you pay for a Lexus than for a Hyundai? The answer, in dollars, is a measure of the difference in your utility.

### Consumer surplus

The dollar measure leads to the idea that will be used from now on: **consumer surplus** is the benefit a consumer gets from consuming a good beyond what she paid for it. The ingredients are the willingness to pay, which is what the demand curve measures (each point on the demand curve is the highest price at which you would still buy that unit), and the actual price.

> **Worked example 10.8: surplus on five units**
>
> A consumer would pay at most \$20 for the first unit of a good, \$18 for the second, \$16 for the third, \$14 for the fourth and \$12 for the fifth (diminishing marginal utility makes each unit worth less). The price is \$12.
>
> She buys all five units, because on each one her willingness to pay is at least the price. Her surplus on each unit is willingness to pay minus price: $8, 6, 4, 2, 0$. The total is $8 + 6 + 4 + 2 + 0 = 20$ dollars.
>
> The fifth unit has zero surplus. That is no accident: the last unit she buys is, by definition, the one on which her surplus has been driven to (about) zero, because if surplus were substantial she would buy one more. If the price rises to \$15, she buys only the first three units (the fourth is worth \$14, less than \$15) and her surplus is $5 + 3 + 1 = 9$ dollars.

Graphically, consumer surplus is the area under the demand curve and above the price. The lecture notes that mathematically it is an integral of that area, but the course will treat it as a triangle. It also says the idea depends on diminishing marginal utility, and that an upward-sloping demand curve (a Giffen good, which the lecture calls a fantasy) would give an undefined, infinite surplus. Next, the course adds producer surplus on the firm side and uses the pair to ask whether market outcomes are good or bad.

The connection back to this chapter is that welfare analysis needs a trustworthy model of what firms do. The agency problem is a reminder that profit, the dollar measure of the firm's welfare, may be the firm's owners' welfare but not the managers'. In Worked example 10.2 the sole proprietor's perk spending lowers profit but raises his own well-being by exactly as much as it costs him at the margin. Whether an outcome is "good" depends on whose well-being you count.

## 10.10 Exercises

1. **(Concept and computation)** The lecture offers two explanations for large pay at the top: either the executives are worth it, or there is an agency problem. (a) For Eli Lilly in 2004 (net income down 29%, pay up 41% to \$12.5 million) compute what the CEO's pay *would* have been in 2004 had it fallen by 29% from its earlier level. (b) Which of the two explanations does the evidence support and why? (c) What kind of evidence would support the "worth it" explanation?
2. **(Computation)** In the model of Section 10.3 take $a = 4$, $\pi_0 = 30$ and $s = 0.2$. Find the manager's perk spending, the firm's profit, the efficient perk level, the agency loss, and the manager's utility $U$.
3. **(Derivation)** For $a \ge 1$, the agency loss is $L(s) = \tfrac12 (1-s)^2$. (a) Show that $L$ is decreasing in $s$ on $[0, 1]$. (b) What stake $s$ halves the loss compared with a manager who has no stake? (c) What stake removes 75% of it?
4. **(Computation)** A firm makes 120 trips a year. The highest fare on its route is \$2,000, the lowest is \$1,100, and a jet would cost \$150,000 a year. (a) What saving does a manager who uses the highest fare claim, in dollars and as a percentage of the commercial bill he presents? (b) What is the true difference if the firm buys the cheapest tickets? (c) By what percentage is the jet more expensive than the true commercial cost?
5. **(Application)** Investigating a suspected waste of \$12 million a year costs \$0.9 million. (a) What is the minimum ownership stake that makes it worthwhile for a single owner? (b) What does an owner with 0.5% gain, and what does one with 10% gain? (c) Suppose a group of owners, each with 0.5%, shares the cost in proportion to their stakes. How many must join for each to break even, and what does each pay?
6. **(Computation)** A chief executive is granted 2,000,000 options at a strike of \$80 when the stock trades at \$80. (a) What is the payoff if the price at exercise is \$125? \$80? \$70? (b) If the final price is \$125 or \$70 with equal probabilities, what is the expected payoff? What is the expected gain of an executive who had been given 2,000,000 shares instead of options?
7. **(Computation)** Take the gamble in Section 10.6 with a 30% chance of a 50% gain and a 70% chance of a 30% loss, for a holding of \$100. (a) Find the stockholder's expected change and the option holder's expected payoff (strike \$100). (b) Find the threshold probability $p^{\ast}$ above which the stockholder accepts. (c) Does the gamble raise or lower the company's expected value?
8. **(Proof)** Let $S$ be a random price taking finitely many values and let $K$ be any strike price. (a) Prove that $E[\max\{S - K, 0\}] \ge \max\{E[S] - K,\ 0\}$. (b) Apply it to a price that is \$140 or \$60 with equal probability, and $K = 100$. (c) What does (a) say about the value to an option holder of an increase in risk that leaves the mean unchanged?
9. **(Computation)** A company grants 500,000 options backdated to a date when the stock was \$60. The stock is now \$72, and 40 million shares are outstanding. (a) What is the transfer to the executive if he exercises immediately? (b) What is the cost per share outstanding, in dollars and as a percentage of the current price?
10. **(Application)** A fraud would bring a gain $G = 12$ million. The penalty is one third of the gain. (a) Find the expected net payoff if the detection probability is $d = 0.5$. (b) Find the penalty, as a multiple of $G$ and in dollars, needed to deter fraud at $d = 0.25$. (c) Is there a detection probability that deters fraud when the penalty is $G/3$?
11. **(Application)** A hypothetical company paid its chief executive \$1.0 million in 1992, of which \$0.7 million was cash, and \$3.5 million in 2002, of which 60% was options. (This breakdown is invented for the exercise; the lecture gives no 1992 split.) Compute the yearly growth rate of the cash part and of the options part from 1992 to 2002, and compare both with the 13.3% yearly growth of total pay.
12. **(Computation)** Efficient firms have cost $C(q) = 16 + q^2$, and demand is $Q = 48 - p$. (a) Find the minimum average cost and the long-run price. (b) With 6 firms in the short run, find price, quantity per firm and profit. (c) How many firms are there in the long run, and how much does each produce? (d) A firm carries slack of $k$ per year. For which values of $k$ does it survive in the short run (6 firms) and in the long run?
13. **(Concept)** (a) A shareholder proposes to solve the problem of captured boards by adding a second board to watch the first. Using the three-layer information structure of Section 10.4, explain whether this solves the agency problem. (b) Why do the lecture's remarks about firms with concentrated ownership suggest a different kind of solution?
14. **(Application)** Use the model of Section 10.3 with $a = 3$ and $\pi_0 = 20$. A board considers raising the manager's stake from 10% to 80% (assume the shares are simply given to him). (a) Find perk spending and profit in each case. (b) Find the part of profit that goes to the manager, $s\,\pi$, and to the other shareholders, $(1 - s)\,\pi$, in each case. (c) Comment on whether the move helps the other shareholders.
15. **(Computation)** A consumer's willingness to pay is \$20, \$18, \$16, \$14, \$12 for units 1 to 5. Find her consumer surplus at a price of \$12 and at a price of \$15. Explain why the marginal unit has about zero surplus.
16. **(Concept)** Classify each statement as positive or normative. (a) In the long run, with free entry and exit, firms in a competitive market earn zero economic profit. (b) Zero economic profit is a good outcome. (c) Chief executive pay should be capped. (d) The share of options in typical CEO pay rose between 1984 and 2002.

### Solutions

> **Solution 10.1**
>
> (a) Pay rose 41%, so the earlier pay was $12.5/1.41 = 8.865$ million dollars. Had pay fallen 29% with income, it would be $8.865 \times 0.71 = 6.294$ million dollars, about \$6.3 million instead of \$12.5 million.
>
> (b) The "worth it" explanation predicts that pay follows the value the executive adds, which would show up in the company's results. Here results fell sharply and pay rose, so it fits poorly. Both the agency problem and the board's weak oversight explain the pattern more easily. The lecture's own comment is that the "worth it" argument is hard to make with a straight face today.
>
> (c) Evidence that pay moves with performance (pay falls when results are bad), that firms cannot hire equally able people for less, or that executives in comparable roles are paid similar amounts when the market for their services is competitive. One year of data for one company is not conclusive either way.

> **Solution 10.2**
>
> The manager's optimum is $x^{\ast} = a - s = 4 - 0.2 = 3.8$. Profit is $30 - 3.8 = 26.2$. The efficient level is $x_e = a - 1 = 3$. The agency loss is $\tfrac12 (1 - 0.2)^2 = \tfrac12 (0.64) = 0.32$.
>
> Check via $W(x) = 3x - \tfrac12 x^2$: $W(3) = 9 - 4.5 = 4.5$ and $W(3.8) = 11.4 - 7.22 = 4.18$, difference $0.32$. 
>
> The manager's utility is $U = 0.2 \times 26.2 + 4 \times 3.8 - \tfrac12 (3.8)^2 = 5.24 + 15.2 - 7.22 = 13.22$.

> **Solution 10.3**
>
> (a) $L'(s) = -(1 - s)$, which is negative for $s < 1$ and zero at $s = 1$. So $L$ is decreasing on $[0, 1]$, from $L(0) = 0.5$ to $L(1) = 0$.
>
> (b) Half of $L(0) = 0.5$ is $0.25$. Solve $\tfrac12 (1 - s)^2 = 0.25$: $(1 - s)^2 = 0.5$, so $1 - s = 1/\sqrt{2} = 0.70711$ and $s = 0.29289$. A stake of about 29.3%.
>
> (c) Keep 25%: $L = 0.125$, so $(1 - s)^2 = 0.25$ and $1 - s = 0.5$, $s = 0.5$. A stake of 50%.
>
> Check: $L(0.5) = \tfrac12 (0.25) = 0.125 = 0.25 \times 0.5$. The loss falls quickly at first, but a stake of about 29% is needed just to halve it.

> **Solution 10.4**
>
> (a) Presented commercial bill: $120 \times 2000 = 240{,}000$. The jet at 150,000 "saves" $240{,}000 - 150{,}000 = 90{,}000$, which is $90{,}000/240{,}000 = 37.5\%$.
>
> (b) True commercial bill: $120 \times 1100 = 132{,}000$. The jet costs $150{,}000 - 132{,}000 = 18{,}000$ dollars more per year.
>
> (c) $18{,}000/132{,}000 = 13.64\%$ more expensive.

> **Solution 10.5**
>
> (a) An owner with stake $s$ gains $s \times 12$ million and pays 0.9 million: $s \ge 0.9/12 = 0.075$, so a stake of at least 7.5%.
>
> (b) 0.5%: $0.005 \times 12{,}000{,}000 = 60{,}000$ dollars, far below 900,000. 10%: $0.1 \times 12{,}000{,}000 = 1{,}200{,}000$, net gain $300{,}000$.
>
> (c) A group needs a total stake of 7.5%, which is $7.5/0.5 = 15$ owners. Each pays $900{,}000/15 = 60{,}000$ dollars and gains 60,000, so each exactly breaks even. Anything less than the full 15 makes the cost per member larger than the gain. This is the free-rider problem: it takes coordination of 15 owners to break even.

> **Solution 10.6**
>
> (a) The payoff per option is $\max\{S - 80, 0\}$. At 125: $45 \times 2{,}000{,}000 = 90{,}000{,}000$ dollars. At 80 and at 70: 0.
>
> (b) Expected payoff $= 0.5 \times 90{,}000{,}000 + 0.5 \times 0 = 45{,}000{,}000$. An executive given 2,000,000 shares would gain $45 \times 2{,}000{,}000 = 90$ million at 125 and lose $10 \times 2{,}000{,}000 = 20$ million at 70, an expected gain of $0.5(90) + 0.5(-20) = 35$ million. The shares here have a lower expected gain than the options (35 million against 45 million) because the shares can lose and the options cannot. This compares payoffs to the executive only; it says nothing about what each form of pay costs the company when it is granted.

> **Solution 10.7**
>
> (a) Stockholder: $100 \times [\,0.3 \times 0.5 - 0.7 \times 0.3\,] = 100 \times (0.15 - 0.21) = -6$ dollars. Option holder: $100 \times 0.3 \times 0.5 = 15$ dollars.
>
> (b) $p^{\ast} = L/(W + L) = 0.3/(0.5 + 0.3) = 0.375$. At $p = 0.3 < 0.375$ the stockholder refuses.
>
> (c) The expected change in the company's value is the stockholder's $-6$ per \$100 of value, so the gamble lowers expected value by 6%. The option holder wants it anyway.

> **Solution 10.8**
>
> (a) For each value $s_i$ of $S$, $\max\{s_i - K, 0\} \ge 0$, and $\max\{s_i - K, 0\} \ge s_i - K$. Taking the expectation (a weighted average with nonnegative weights summing to 1) preserves both inequalities, so $E[\max\{S-K,0\}] \ge 0$ and $E[\max\{S-K,0\}] \ge E[S] - K$. A number at least as large as both 0 and $E[S] - K$ is at least as large as the larger of the two. ∎
>
> (b) $E[S] = 0.5 \times 140 + 0.5 \times 60 = 100$, so the right side of (a) is $\max\{0, 0\} = 0$. The actual option value is $0.5 \times 40 + 0.5 \times 0 = 20 > 0$. The stock gain is 0.
>
> (c) With the mean fixed at $K$, the stock holder gains nothing from more risk, while the option holder's expected payoff is at least 0 and in fact strictly positive whenever a price above $K$ is possible. For instance, a spread to 110 or 90 gives 5; to 140 or 60 gives 20; in this sequence, the wider the spread, the more valuable. (That a wider mean-preserving spread never lowers the value follows from the convex shape of $\max\{S-K,0\}$; we only checked it on these examples.) An option holder prefers more risk.

> **Solution 10.9**
>
> (a) $500{,}000 \times (72 - 60) = 6{,}000{,}000$ dollars.
>
> (b) $6{,}000{,}000/40{,}000{,}000 = 0.15$ dollars per share. As a fraction of the \$72 price, $0.15/72 = 0.2083\%$.

> **Solution 10.10**
>
> (a) Expected net payoff $= G(1 - d f) = 12\,(1 - 0.5/3) = 12 \times 0.8333 = 10$ million dollars.
>
> (b) Deterrence needs $d f > 1$, so $f > 1/0.25 = 4$: a penalty above four times the gain, which is more than $4 \times 12 = 48$ million dollars.
>
> (c) With $f = 1/3$ the product $d f \le 1/3$ for every $d \le 1$, so the net payoff is at least $\tfrac23 G = 8$ million even when detection is certain. No detection probability deters.

> **Solution 10.11**
>
> Cash in 2002 is $0.4 \times 3.5 = 1.4$ million. Growth over 10 years: $1.4/0.7 = 2$, so the yearly factor is $2^{1/10} = 1.0718$, about 7.2% a year. Options in 1992 were $1.0 - 0.7 = 0.3$ million and in 2002 were $0.6 \times 3.5 = 2.1$ million, a factor of 7, so the yearly factor is $7^{1/10} = e^{0.19459} = 1.2148$, about 21.5% a year. Total pay grew $3.5^{1/10} = 1.1335$, about 13.3% a year. In this invented split cash grew much more slowly than total pay and options much faster, consistent with the lecture's statement that the rise was in options.

> **Solution 10.12**
>
> (a) $MC = 2q$, $AC = 16/q + q$. Setting them equal: $2q = 16/q + q$, so $q = 4$ and $AC = 4 + 4 = 8$. The long-run price is \$8.
>
> (b) Supply per firm $q = p/2$; six firms: $Q = 3p$. $3p = 48 - p$ gives $p = 12$, $Q = 36$, $q = 6$. Profit $= 12 \times 6 - (16 + 36) = 72 - 52 = 20$.
>
> (c) At $p = 8$: $Q = 40$, $q = 4$, so $40/4 = 10$ firms. Profit per firm: $8 \times 4 - (16 + 16) = 0$.
>
> (d) Short run: profit is $20 - k$, so the firm survives for $k \le 20$. Long run: the firm's minimum average cost is $2\sqrt{16 + k} > 8$ for any $k > 0$, so it loses money at price 8 and must leave. For example, $k = 5$ survives the short run with profit 15 but loses 5 in the long run at $q = 4$.

> **Solution 10.13**
>
> (a) Not by itself. A second board is a new agent that is again less informed than the managers and, if chosen by the same people, equally friendly. It adds another layer between the owners and the facts and raises costs. The problem is the information gap and the way the watchers are chosen, not the number of layers.
>
> (b) With concentrated ownership, one owner has a large enough stake that monitoring pays for itself (Worked example 10.3), so she monitors directly instead of relying on a board, and has the vote power to choose it. The lecture reports that such companies do a much better job with executive pay.

> **Solution 10.14**
>
> (a) $s = 0.1$: $x^{\ast} = 2.9$ and profit $= 17.1$. $s = 0.8$: $x^{\ast} = 2.2$ and profit $= 17.8$.
>
> (b) $s = 0.1$: manager $0.1 \times 17.1 = 1.71$, others $0.9 \times 17.1 = 15.39$. $s = 0.8$: manager $0.8 \times 17.8 = 14.24$, others $0.2 \times 17.8 = 3.56$.
>
> (c) Profit rises by only 0.7 while the other shareholders' take falls from 15.39 to 3.56, a loss of 11.83. A bigger stake does align incentives, but when the shares are simply handed over, the transfer far outweighs the gain. (In practice the manager would give up salary, or pay for the shares; the exercise shows why alignment through ownership is expensive, and why the lecture says there is no right answer.)

> **Solution 10.15**
>
> At \$12 she buys all five units. The surplus per unit is $8, 6, 4, 2, 0$, total $20$ dollars. At \$15 she buys three units, with surpluses $5, 3, 1$, total 9 dollars. At the marginal unit (the fifth at \$12, the third at \$15) surplus is zero or small: if surplus on the next unit were large she would buy it, and she stops at the point where willingness to pay falls to the price. The units before it carry positive surplus.

> **Solution 10.16**
>
> (a) Positive: it describes what happens. (b) Normative: it judges whether the outcome is good. (c) Normative: it says what should be done. (d) Positive: a statement of fact that can be checked against data (and that the lecture's Figure 12-1 reports).

## 10.11 Summary

The standard model says firms maximize profit. Lecture 12 says that is a very useful shorthand, mostly right, but not true of every firm. The reason is the separation of ownership and control in a corporation. Owners (principals) are too many and too small to run the firm; managers (agents) run it and care about their own well-being as well as profit. Because owners cannot see everything managers do, managers can spend the firm's money in ways that raise their own welfare, and in our model the amount they spend depends on how much of the cost they bear themselves.

- **Separation of ownership and control** is unavoidable in large companies and creates an agency problem. It is the first example of imperfect information in the course.
- **Perk model:** with perk enjoyment $v(x) = a x - \tfrac12 x^2$ and ownership stake $s$, the manager chooses $x^{\ast} = a - s$ and the efficiency loss is $\tfrac12 (1-s)^2$.
- **Monitoring** is a public good for owners, so only large owners find it worthwhile (the threshold stake is $c/w$). Boards do not fix this when management chooses the board.
- **Stock and options** align interests; the lecture's Figure 12-1 shows typical CEO pay rising from about \$0.5 million (1984) to about \$1 million (1992) to about \$3.5 million (2002), mostly through options.
- **Options have two side effects:** a payoff $\max\{S - K, 0\}$ rewards risk (the lecture's gamble has expected value $-8\%$ for a shareholder but a positive payoff for an option holder), and when managers design their own pay it invites backdating and fraud.
- **Competition** removes slack that exceeds economic profit, which is why the profit-maximization assumption is a good approximation in competitive markets; it is a weaker guide where profits persist.
- **Next step:** from positive to normative analysis. Welfare is measured in dollars: profit for firms and consumer surplus for consumers.

## Sources

Primary course materials (MIT OpenCourseWare, 14.01SC Principles of Microeconomics, Fall 2011, https://ocw.mit.edu/courses/14-01sc-principles-of-microeconomics-fall-2011/):

- Lecture 12, Competition III: video transcript (agency problem, board of directors, stock options, backdating, positive versus normative economics, consumer surplus).
- Lecture 12 figures: Figure 12-1, CEO compensation.
- Problem-solving video on Problem Set 5, Problem 4 (aggregate supply with identical firms, entry and long-run equilibrium), used for the entry and zero-profit mechanism behind Worked example 10.7 and Exercise 12, with new numbers.

Author-created material beyond the course: the perk model and its numbers (Section 10.3), the free-rider threshold (Section 10.4), the probability illustration for backdating, the deterrence formula, the slack and selection argument (Section 10.8), and Exercises 3, 5, 8, 11, 13 and 14.
