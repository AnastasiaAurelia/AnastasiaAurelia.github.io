## 11.1 A decision that cannot wait for the facts

Every model so far in this book has treated its data as known. A linear program assumes the profit per unit, the machine hours and the demand are numbers you can look up. Real decisions are rarely like that. A student with a job offer in hand knows that a better offer may arrive in two weeks, or may not. A traveller who sees a fare today knows that the price will probably move before the flight. A health ministry must decide whom to test for a rare disease before it knows who is sick.

These problems have two features that a linear program does not capture. First, **uncertainty**: some quantities will only become known later, and the best we can do now is assign probabilities. Second, **sequence**: you decide, then something happens, then you decide again with more knowledge. The right second decision depends on what happened, so the right first decision depends on what you will do second.

Lectures 18 and 19 of MIT 15.053 (Orlin) give one tool for all of this, the **decision tree**, and then use it to answer a question that sounds odd at first: *what is information worth?* If a test, a forecast or a tip could reduce your uncertainty, how much should you be willing to pay for it? The answer turns out to be a number you can compute from the same tree, and it needs one piece of probability, Bayes' rule, that most people find surprisingly hard to use correctly.

The chapter proceeds in this order. Section 11.2 builds a tree and solves it by working backwards. Section 11.3 asks where the probabilities come from. Section 11.4 solves a second tree in which we minimize cost, and Section 11.5 studies how the best choice changes when the probabilities change. Sections 11.6 and 11.7 define the value of perfect and imperfect information. Section 11.8 teaches Bayes' rule, Section 11.9 uses it in the lecture's disease-testing tree, and Section 11.10 proves the general properties of the value of information. Section 11.11 lists what the method assumes. Exercises follow, including the course's Recitation 10 problems.

## 11.2 Decision trees and rolling back

### Juan Lee's problem

The lecture's running example (a modification of an example from Bertsimas and Freund's *Data, Models, and Decisions*, as the slides say) is a job search. Juan Lee is a final-year student who already holds an offer from a firm called ABC for \$72,000 a year, which he must accept or reject by 1 February. A friend, Mary Kumar, has recommended him to her own consulting firm, which is likely to offer \$80,000 but will not decide before 15 February. If Mary's firm makes an offer he must answer by 1 March. Independently, there is a consulting job fair in mid-March where he is fairly sure to get a job, but at an uncertain salary. Juan treats all the jobs as equally good in every respect except pay, and he has decided to maximize his *expected salary*.

Notice the structure. Juan's first choice, accept ABC or not, must be made *before* he learns whether Mary's firm will make an offer. If he rejects ABC and Mary's firm makes no offer, he is at the job fair. If it does make an offer, he faces a second choice. A good first decision must anticipate the second.

### Nodes, branches, and values

A **decision tree** is a diagram, read from left to right in time order, with two kinds of nodes.

- A **decision node** (drawn as a square) is a moment at which *you* choose. Each branch leaving it is one of your options.
- An **event node** or **chance node** (drawn as a circle) is a moment at which an uncertain event becomes known. Each branch leaving it is one possible outcome, labeled with its probability.
- An **end node** (a leaf) is where the story stops. Each carries a number, its **payoff** (here, annual salary in thousands of dollars).

Two rules keep the tree honest. The branches of a chance node must be **mutually exclusive and collectively exhaustive**: exactly one of them happens, so their probabilities add to 1. And every branch must take into account everything that happened earlier on the path leading to it: your options at a decision node are chosen knowing that history, and the probability on a chance branch is the **conditional** probability of that outcome given that history.

For Juan, I use the letters of the lecture's figures: A is the first decision (accept ABC or not), B is the event "Mary's firm makes an offer or not", C is Juan's decision if there is an offer, D is the job fair when there is no offer, and E is the job fair when he has rejected an offer. His best guesses (Lecture 18, slide 6) are:

- Probability that Mary's firm makes an offer: 0.6, so no offer with probability 0.4.
- Job-fair salary: \$90,000 with probability 0.1, \$70,000 with probability 0.5, \$60,000 with probability 0.4.

<!-- visual:f11-1 -->

The figure shows the tree already filled in. Read it from the leaves toward the root; the values written at the nodes are what the next subsection computes.

### Rolling back: the rule

We want the value of node A. We cannot compute it directly, but we can compute the value of every node whose successors are already known, starting from the leaves. The rule, which the lecture calls working backwards, is:

> **Key idea: rollback (backward induction)**
>
> The value of an end node is its payoff. The value of a **chance node** is the *expected value* of its branches: add up (probability of branch) times (value at the end of that branch). The value of a **decision node** is the *best* value among its branches: the maximum if payoffs are gains, the minimum if they are costs. The value of the root is the value of the whole problem; the optimal plan follows, at every decision node, a branch that attains the best value.

Why is it legal to replace a whole subtree by one number? For a chance node, the expected payoff of the future that starts there is, by the definition of expectation, the probability-weighted average of the futures of its branches. For a decision node, if you are standing at it, nothing else matters but how good each of your options is, so you take the best. The principle underneath is that an optimal plan must be optimal from every point it can reach; this is why we can fix the later decisions first.

### Worked example 11.1

> **Worked example 11.1: Juan's tree, solved**
>
> **Node E** (job fair after rejecting Mary's offer). Expected salary: $0.1\times 90 + 0.5\times 70 + 0.4\times 60 = 9 + 35 + 24 = 68$ thousand.
>
> **Node D** (job fair because there was no offer). Same distribution, so the value is also 68.
>
> **Node C** (offer in hand). Juan chooses between accepting Mary's offer, worth 80, and rejecting it, worth the value of E, namely 68. The decision node takes the maximum: $\max(80, 68) = 80$. He accepts.
>
> **Node B** (waiting to hear from Mary's firm). A chance node: $0.6\times 80 + 0.4\times 68 = 48 + 27.2 = 75.2$.
>
> **Node A** (first decision). Accept ABC and get 72, or reject it and face B worth 75.2. $\max(72, 75.2) = 75.2$.
>
> **Optimal plan:** reject ABC. If Mary's firm makes an offer, accept it; if not, go to the job fair. Expected salary \$75,200.

Check the value of waiting: the plan beats the sure thing by $75.2 - 72 = 3.2$ thousand dollars of expected salary, even though 40% of the time Juan ends up at the job fair earning on average only \$68,000, less than the \$72,000 he gave up. The sure offer is better in 40% of the worlds and worse in 60%, and the 60% is better by enough: $0.6\times(80-72) + 0.4\times(68-72) = 4.8 - 1.6 = 3.2$.

This is the first lesson of the chapter. A decision tree compares *plans*, not outcomes. A plan can be right even if, in some outcomes, you would have preferred the other plan.

## 11.3 Where the probabilities come from

Juan "does not know how to evaluate" his excellent chances at Mary's firm, nor what to expect at the fair; the 0.6 and the job-fair distribution are his best guesses. The lecture says directly that such numbers are not probabilities in the sense of frequencies. They are called **Bayesian** or **subjective** probabilities. You cannot run Juan's January ten thousand times and count how often Mary's firm offers him a job.

> **Definition: subjective probability**
>
> A subjective probability of an event is a number between 0 and 1 expressing your degree of belief that the event will occur, calibrated so that it can be used in the same arithmetic as frequencies. Most decision problems rely on such "best guesses", whether they come from detailed analysis or from a first guess at something not known at all.

### Probability as indifference between bets

How do you pin down a degree of belief? The lecture gives a test, "probability as indifference between bets". Suppose Event 1 is "no offer from Mary's firm" with unknown probability $p$, and Event 2 is "a fair 20-sided die shows 8 or less", with probability $8/20 = 0.4$. If Juan is indifferent between a prize for Event 1 and the same prize for Event 2, his belief about Event 1 must be $p = 0.4$. If he would rather bet on the die, his $p$ is below 0.4; if he would rather bet on the event, it is above.

The idea is that a subjective probability is *measured* against a reference whose probability is known. The die is a ruler. The method is good at forcing you to commit to a number, and weak in that two honest people may give different numbers for the same event. That is why Section 11.5 matters: if the decision does not change over a wide range of plausible probabilities, the disagreement does not matter.

### Probabilities attached to later branches depend on earlier events

The lecture's second Juan example shows why the second rule from Section 11.2 matters. Juan reasons that if Mary's firm does make him an offer, he must be viewed highly by the market, so his job-fair prospects *given an offer* are better: High 60%, Medium 30%, Low 10%. If there is no offer, the original 10/50/40 still applies.

Recompute the tree. Node E (job fair after rejecting an offer) is now $0.6\times 90 + 0.3\times 70 + 0.1\times 60 = 54 + 21 + 6 = 81$. Node C is $\max(80, 81) = 81$: **Juan now prefers to reject Mary's offer and go to the fair**. Node D is unchanged at 68. Node B is $0.6\times 81 + 0.4\times 68 = 48.6 + 27.2 = 75.8$, and node A is $\max(72, 75.8) = 75.8$.

Two things changed. The value went up by 0.6, and the *plan* changed at node C, with no change in any number the decision at C directly depends on except the job-fair distribution *conditional on the offer*. Putting the same probabilities on E and D, as in the first version, would have been an error here, because the events leading to E and D are different pieces of information. The tree forces you to ask, at each node, "what do I know on this path?"

> **Warning**
>
> A probability on a branch is always a *conditional* probability: the chance of that outcome given everything on the path from the root to the node. Copying the same numbers onto branches that follow different histories is the most common mistake in drawing trees.

The question "is the best plan robust to these guesses?" is exactly what Section 11.5 answers. First, a second tree, with costs in place of gains.

## 11.4 Minimizing cost: the airfare problem

### The problem

A tree works just as well when the payoff is a cost; only the word "best" changes from maximum to minimum. The lecture's second example, repeated in Recitation 10 (Problem 1), is the airfare problem. You want the cheapest ticket home. Today you find:

- a **non-refundable** ticket for \$400, which cannot be refunded or exchanged;
- a **refundable** ticket for \$450, which can be returned for \$430, so returning it costs you \$20.

In one week the price will change, and you can buy once more. The future price is \$300 with probability 0.5 and \$600 with probability 0.5. You want to minimize the expected amount you pay.

You have three first moves. **Buy the non-refundable ticket now** (cost 400, nothing uncertain). **Wait a week** with no ticket in hand. **Buy the refundable ticket now** and keep the right to change your mind.

<!-- visual:f11-2 -->

### Solving it

Work backwards from the leaves.

*Wait a week (node B).* No ticket is held, so next week you buy at the new price: \$300 or \$600. Expected cost $0.5\times 300 + 0.5\times 600 = 450$.

*Buy the refundable ticket (node C).* Next week there are two cases.

- If the price is \$300 (node D) you have two options. Keep the \$450 ticket (cost 450). Or return it for \$430 and buy at \$300, for a net cost of $450 - 430 + 300 = 320$. The minimum is 320, so you return it.
- If the price is \$600 (node E) you keep your \$450 ticket, because the alternative costs \$20 plus \$600 and is much worse. Cost 450.

So node C is worth $0.5\times 320 + 0.5\times 450 = 160 + 225 = 385$.

*Root (node A).* Compare 400 (non-refundable), 450 (wait), 385 (refundable). The minimum is 385: **buy the refundable ticket, and if the price falls to \$300, return it and rebuy.** This is the answer given in the recitation solution.

Notice what the \$20 refund fee really is: the price of an *option*. By paying \$450 instead of \$400 you pay \$50 more today for the right to switch next week at a cost of only \$20. The right is valuable because in half the futures the price falls by \$150. The \$20 fee is paid only in the world in which switching is worth it. The expected saving over buying now is $400 - 385 = 15$, which is positive but small, and a change in the probability of a price drop could easily reverse it. That is the next question.

## 11.5 Sensitivity of the best choice

### Why the tree is only the beginning

Every number in a tree is an estimate. The lecture's remark is that decision trees "work well" in such conditions, because they invite sensitivity analysis "the old fashioned way": vary a number, re-solve, see whether the best decision changes, and look for the change in the data that *does* alter the decision. The question is not "what is the true probability?" but "how wrong could my probability be before I would act differently?"

### One parameter, exactly

Let $q$ denote the probability that next week's price is \$300 (so $1-q$ is the probability of \$600). Redo the three expected costs with $q$ in place of 0.5.

$$
\begin{aligned}
\text{buy now:}\quad & 400,\\
\text{wait:}\quad & 300q + 600(1-q) = 600 - 300q,\\
\text{refundable:}\quad & 320q + 450(1-q) = 450 - 130q .
\end{aligned}
$$

Each is a straight line in $q$ (the refundable and wait costs fall as $q$ rises, buy-now is flat). The best policy is the lowest line. Find where the lines cross.

Refundable equals buy-now when $450 - 130q = 400$, that is $q = 50/130 = 5/13 \approx 0.385$. Wait equals buy-now when $600 - 300q = 400$, so $q = 2/3$. Wait equals refundable when $600 - 300q = 450 - 130q$, so $150 = 170q$ and $q = 15/17 \approx 0.882$.

Numerical check at $q = 5/13$: $450 - 130\cdot 5/13 = 450 - 50 = 400$. 

> **Worked example 11.2: which policy for which $q$?**
>
> Below $q = 5/13$ the flat \$400 line is lowest: price drops are too unlikely to pay for the option, so buy now. Between $5/13$ and $15/17$ the refundable line is lowest. Above $15/17$, a price drop is so likely that the \$20 fee is not worth paying and it is cheaper to wait with no ticket.
>
> Test one value in each interval, listing (buy now, wait, refundable). At $q = 0.3$: 400, 510, 411, so buy now. At $q = 0.6$: 400, 420, 372, so refundable. At $q = 0.95$: 400, 315, 326.5, so wait.

Notice why "wait" loses at $q = 0.5$. Waiting exposes you to the \$600 price with nothing to protect you, while the refundable ticket caps what you pay at \$450 in that case and still lets you profit from the \$300 price. A right to choose later is worth something, and it is worth more the more the future price can vary.

<!-- visual:i11-1 -->

The interactive shows the three lines and the winning policy for whatever probability, refund fee and fixed price you choose. Drag $q$ and watch the best policy change at the crossings. Then increase the refund fee: the refundable line moves up, the middle region shrinks, and at a large enough fee it disappears altogether.

### The same question for Juan

Juan's tree has the same structure. Let $p$ be the probability that Mary's firm makes an offer (so far 0.6), keeping the other numbers. Node B is worth $80p + 68(1-p) = 68 + 12p$, and Juan rejects ABC when $68 + 12p > 72$, that is $p > 1/3$. So Juan needs to believe the chance of an offer is above one in three; his 0.6 is comfortably above, and this decision is robust to quite large errors in $p$.

Now vary the salary $s$ that Mary's firm offers, with $p = 0.6$ fixed. Node B is worth $0.6s + 0.4\times 68$ as long as $s \ge 68$, and rejecting ABC wins when $0.6s + 27.2 > 72$, that is $s > 74.67$. Mary's offer would have to fall below about \$74,700 to make ABC the better choice.

Finally, the distribution at the fair given an offer mattered (Section 11.3). With an offer in hand, the fair is worth more than 80 once its mean exceeds 80. The mean can be changed by shifting probability among the three salaries; for example with High 0.55, Medium 0.35 and Low 0.10 the mean is $49.5 + 24.5 + 6 = 80$ exactly, a tie, and any slightly better distribution flips the decision at C.

These three computations show what to look for: a *threshold* at which the best plan changes, and how far the best-guess value is from the threshold. A threshold far from the estimate means the answer is robust. A threshold close to the estimate says "this is where to gather better data" and leads straight to the question of the next sections: how much would better data be worth?

## 11.6 The value of perfect information

### The problem

Suppose that before choosing, you could learn something that currently is uncertain. How much should you pay? The answer cannot be more than what the information would let you gain, and the way to compute that gain is to build a second tree in which the information arrives *before* the decision, and compare.

### A blackjack bet

The lecture's example is a gambler, John, at a blackjack table. He can bet \$10 or do nothing. The chance that a bet wins is 49.5%. A bet wins \$10 or loses \$10. His expected gain from betting is

$$
0.495\times 10 + 0.505\times(-10) = 4.95 - 5.05 = -0.10 ,
$$

so with only this information he should not bet, and the value of the problem is 0. (The negative edge is the house advantage.)

Now imagine that before betting John is told, with 100% accuracy, whether he will win or lose. How much is that worth?

<!-- visual:f11-3 -->

### The tree with information

In the new tree the first event is the message: "you will win" with probability 0.495 and "you will lose" with probability 0.505 (the message is only as likely as the thing it reports). After the message John decides. If told he will win, he bets \$10 and wins 10; if told he will lose, he does not bet and gets 0. Hence

$$
\text{value with perfect information} = 0.495\times 10 + 0.505\times 0 = 4.95 .
$$

A student in the lecture asks why the probability that John wins is 1 at the decision node after the message "you will win" and not 0.495. The answer is that 0.495 was the probability *before* the message. After a perfectly reliable message, the relevant probability is the conditional probability of winning given the message, which is 1.

### Definition

Using the lecture's abbreviations:

> **Definition: EVWOI, EVWPI, EVPI**
>
> **EVWOI**, the expected value with original information, is the value of the tree you started with. **EVWPI**, the expected value with perfect information, is the value of the tree in which the uncertainty is revealed before the decision. The **expected value of perfect information** is $\text{EVPI} = \text{EVWPI} - \text{EVWOI}$.

For John: EVWOI = 0, EVWPI = 4.95, so EVPI = \$4.95. That is the most he should pay for the perfect tip; paying more would leave him worse off than the no-information plan.

> **Key idea: what EVPI measures**
>
> EVPI is the expected amount by which your decisions improve if you could always choose with the uncertainty resolved. It is an *upper bound* on the price of any information about that uncertainty, perfect or not.

A formula helps. Let $a$ range over your actions, let $\theta$ stand for the uncertain outcome (win or lose, in the example), and let $u(a,\theta)$ be the payoff. Then

$$
\text{EVWOI} = \max_a\, \mathbb{E}[u(a,\theta)], \qquad
\text{EVWPI} = \mathbb{E}\!\left[\max_a u(a,\theta)\right].
$$

(For a cost problem, replace max by min and define EVPI $=$ EVWOI $-$ EVWPI, so that it is again non-negative.) Read them aloud: *choose the best action, then average* (no information) versus *average the best action for each outcome* (perfect information). For John, $\max_a\mathbb{E}[u]=\max(-0.10, 0)=0$ and $\mathbb{E}[\max_a u]=0.495\times\max(10,0)+0.505\times\max(-10,0)=4.95$.

## 11.7 The value of imperfect information

### The problem

Perfect information is rare. A forecast is usually right only most of the time; a test misses some cases and raises some false alarms. The tree handles these as well: the information becomes a chance node whose branches are the *signals*, and the signal changes the probabilities of what follows.

### A card counter

Suppose John counts cards. The lecture gives these numbers: when the deck is "good" his chance of winning a bet is 52%, when it is "bad" it is 49%, and the deck is good 20% of the time. He learns which kind of deck it is before betting.

Compute the value of a \$10 bet in each case.

- Good deck: $0.52\times 10 + 0.48\times(-10) = 5.2 - 4.8 = +0.40$. He bets.
- Bad deck: $0.49\times 10 + 0.51\times(-10) = 4.9 - 5.1 = -0.20$. He does not bet.

The value of the tree is $0.20\times 0.40 + 0.80\times 0 = 0.08$. The original tree (a bet with no information about the deck) has value 0, so the **expected value of imperfect information** (EVII, the value EVWII of the tree with the signal, minus EVWOI) is

$$
\text{EVII} = \text{EVWII} - \text{EVWOI} = 0.08 - 0 = 0.08,
$$

eight cents per hand, much smaller than EVPI = 4.95 (about 4.96 if one uses the deck mixture's 49.6% win chance, a rounding-level difference). That makes sense: the counter learns about the deck, not about the outcome of the particular hand, and the deck is only a slightly better or worse predictor.

### The same information, used badly

The lecture then constrains John to bet *either* \$10 or \$25: if the deck is good he bets \$25 and if bad he bets \$10, with no option to sit out. In the good deck his value is $25\times 0.04 = +1.00$ (since $0.52\times 25 - 0.48\times 25 = 1$). In the bad deck, betting is forced and costs $-0.20$. The tree is worth $0.20\times 1 + 0.80\times(-0.20) = 0.20 - 0.16 = 0.04$.

This is lower than 0.08, because here John must bet in the bad deck. We should compare with the right baseline, though: with no information and no option to abstain, the best he can do is bet \$10 and lose on average. Against the lecture's 49.5% win chance that loss is 0.10, and the information is worth $0.04 - (-0.10) = 0.14$. (The card counter's own numbers imply a slightly different overall win chance, $0.2\times 0.52 + 0.8\times 0.49 = 0.496$, so a \$10 bet then loses 0.08 and the gain is 0.12; the two baselines differ only because the lecture's 49.5% and its deck probabilities are not exactly consistent.) This comparison is my extension; the lecture shows only the tree value. The point is general: the value of information depends on what you do with it, and on what you could do without it. That is exactly what the lecture's summary says: the value "depends on what information is available in the original decision problem, and what information is introduced".

<!-- visual:i11-2 -->

The second interactive lets you change the probability that the deck is good, the two winning chances and the stake, and see EVWOI, EVII and EVPI together. Notice that with the lecture's numbers the card counter earns a very small edge per hand, but a positive one, and that EVII reaches zero if the winning probabilities in the good and bad decks are both below one half or both above: in that case the signal never changes the decision.

### Positive expected value is not yet comfortable

The lecture follows with a reminder about what an expected value does and does not promise. An edge of 0.08 per hand sounds negligible, and yet it is real money over many hands. But expected value is a long-run average. Suppose John counts cards for 200 hands and bets \$10 only when the deck is good. His expected winnings are $200\times 0.08 = 16$. Each hand's winnings have variance about $0.2\times 100 - 0.08^2$, so after 200 hands the standard deviation is about \$63. A direct computation (summing over the binomial number of good-deck hands and the binomial number of wins among them) gives a probability of about 56.9% of being ahead after 200 hands: a slight edge, and yet 43% of the time he is not ahead. The lecture displays a histogram from simulation making the same point. The average is positive; the path is noisy. This is a reason to prefer expected value only when you can repeat the decision many times, and it leads into Section 11.11.

### Tom and the carnival

Recitation 10 (Problem 2) has an instructive tree in which information covers only part of the uncertainty. Tom pays \$1 to play a game with 5 shells and a ball hidden under one of them, each shell equally likely (probability 0.2). If he picks the right shell, he wins a stuffed monkey he values at \$3.

*Without information.* Winning gives net $3 - 1 = +2$; losing gives $-1$. Expected value of playing: $0.2\times 2 + 0.8\times(-1) = -0.4$. So Tom should not play, EVWOI = 0.

*The carnie answers one question first.* The carnie is known to be truthful. Tom asks, before deciding, whether the ball is under shell 3. With probability 0.2 the answer is yes; Tom plays and wins, value 2. With probability 0.8 the answer is no, so there are 4 shells left, each with probability 1/4: playing is worth $\tfrac14\times 2 + \tfrac34\times(-1) = -0.25$, so he does not play, value 0. The value of the tree is $0.2\times 2 + 0.8\times 0 = 0.4$. The value of the information is $0.4 - 0 = \$0.40$ at most.

Compare with *full* perfect information (Tom is told which shell hides the ball): he plays and wins every time, so EVWPI = 2 and EVPI = 2. The one-shell question gets only a fifth of that, because it resolves only a little of the uncertainty.

The recitation's Part 2.B asks the version in which the question comes *after* Tom has decided whether to play. Its solution computes $0.2\times 2 + 0.8\times(-0.25) = 0.2$ and reports \$0.20 as the value of the information. The tree figure is not in the extracted text, so I can only say what the arithmetic is: it averages "yes" (value 2) and "no" (the play value $-0.25$, with no chance to back out), measured from the staying-away baseline of 0. Part 2.C, with the question before the decision, is cleaner: its baseline is the best no-information plan, 0, and the solution's answer is \$0.40, which is the number I derived above. The lesson is the one the lecture ends with: "value of information" always needs a stated baseline and a stated moment at which the information arrives.

## 11.8 Bayes' rule: updating probabilities when information arrives

### The problem

A test is usually described by how it behaves *given the truth*: "if the person is sick, it is positive 98% of the time". But a patient or a decision maker asks the reverse question: "the test is positive; how likely is it that I am sick?" The two are different numbers, and mixing them up is one of the most expensive errors in applied probability. Every tree that contains a test needs the second kind of number as a branch probability, so we must be able to convert.

### Conditional probability from a table

Start with the lecture's small example, because it shows the whole idea in a table. A class of 100 students has 60 males and 40 females, and 30 seniors and 70 sophomores or juniors. The proportion of females who are seniors is 35%. What proportion of seniors are female?

The statement gives a *conditional* probability, $P(\text{senior}\mid\text{female}) = 0.35$, where the vertical bar reads "given". We need the reverse, $P(\text{female}\mid\text{senior})$. Fill in a table of joint proportions. Female seniors are $0.35$ of the $0.40$ who are female: $0.35\times 0.40 = 0.14$. Then female non-seniors are $0.40 - 0.14 = 0.26$. Male seniors are $0.30 - 0.14 = 0.16$ and male non-seniors are $0.60 - 0.16 = 0.44$. The table is

| | Male | Female | Total |
|---|---|---|---|
| Not senior | 0.44 | 0.26 | 0.70 |
| Senior | 0.16 | 0.14 | 0.30 |
| Total | 0.60 | 0.40 | 1.00 |

Among the seniors (30% of the class), 14 percentage points are female, so $P(\text{female}\mid\text{senior}) = 0.14/0.30 = 14/30 \approx 0.467$. In a class of 100, that is 14 of the 30 seniors.

### The rule

What we just did has a general formula. The proportion of people who are both $X$ and $Y$ can be built in two orders:

$$
P(X \text{ and } Y) = P(X)\,P(Y\mid X) = P(Y)\,P(X\mid Y).
$$

(Take the proportion of $X$, then the proportion of those that are also $Y$; or the reverse.) Dividing the second equality by $P(Y)$ gives

> **Theorem 11.1 (Bayes' rule)**
>
> If $P(Y) > 0$, then $P(X\mid Y) = \dfrac{P(Y\mid X)\,P(X)}{P(Y)}$.
>
> When $X$ and its complement are the two possibilities, the denominator expands to $P(Y) = P(Y\mid X)P(X) + P(Y\mid \text{not } X)P(\text{not } X)$.

*Notation.* $P(X)$ is the **prior** probability of $X$ (before the information), $P(Y\mid X)$ is the **likelihood** of the information if $X$ is true, and $P(X\mid Y)$ is the **posterior** probability of $X$ (after the information). In the class example we want $P(\text{female}\mid\text{senior})$, so $X$ = "female" and $Y$ = "senior". The prior is $P(\text{female}) = 0.40$, the likelihood is $P(\text{senior}\mid\text{female}) = 0.35$, and $P(\text{senior}) = 0.30$. The posterior is $0.35\times 0.40/0.30 = 0.14/0.30$, the same as the table gave.

The proof of Bayes' rule is the two lines above, and nothing more: it is the definition of conditional probability, written twice. Its power is in the arithmetic of the denominator, as the next example shows.

### Testing a rare condition

The lecture's disease example: about 1 in 10,000 people has the condition. A test is positive for 98% of people who have it (false negative rate 2%) and negative for 99% of people who do not (false positive rate 1%). A randomly selected person tests positive. What is the probability that the person has the condition? Most people's first answer is "98%" or "99%". Compute.

> **Worked example 11.3: positive test for a rare condition**
>
> Take 1,000,000 people. By the prior, $1{,}000{,}000\times 0.0001 = 100$ have the condition and $999{,}900$ do not.
>
> Among the 100 who have it, 98% test positive: 98 true positives, and 2 false negatives.
>
> Among the 999,900 who do not, 1% test positive: $999{,}900\times 0.01 = 9{,}999$ false positives, and $989{,}901$ true negatives.
>
> Everybody who tests positive: $98 + 9{,}999 = 10{,}097$. The probability of having the condition given a positive test is $P(\text{sick}\mid +) = 98/10{,}097 \approx 0.0097$,
>
> about **1%**. A positive result among the *tested population* is overwhelmingly a false alarm, because there are about ten thousand times more healthy people than sick ones (999,900 against 100), and 1% of a very large group exceeds 98% of a very small one.
>
> A negative test: $P(\text{healthy}\mid -) = 989{,}901/(989{,}901 + 2) \approx 0.999998$. The negative result is almost conclusive.
>
> Check by Bayes' rule with probabilities: numerator $0.98\times 0.0001 = 0.000098$; denominator $0.000098 + 0.01\times 0.9999 = 0.000098 + 0.009999 = 0.010097$; ratio 0.0097.

<!-- visual:f11-4 -->

The figure is the same computation as a diagram: a population of one million is split first by the condition, then by the test result, and the highlighted boxes show that the positive group is dominated by the false positives. Read the posterior as *one part true positives over all positives*.

> **Warning: a slip in the source table**
>
> The lecture's table lists "no condition, positive" as 0.010099 and the positive total as 0.010197. The correct values are $0.9999\times 0.01 = 0.009999$ and $0.000098 + 0.009999 = 0.010097$. The slide then uses the rounding 0.0001/0.01 = 1/100 for the posterior, which agrees with the exact 0.0097 to the accuracy that matters. I use the corrected numbers throughout.

Why does the posterior come out so far from the 98% that was quoted? Because the quoted 98% is the *likelihood* $P(+\mid\text{sick})$. A useful way to see the structure is the odds form. Divide the posterior odds by the prior odds:

$$
\underbrace{\frac{P(\text{sick}\mid +)}{P(\text{healthy}\mid +)}}_{\text{posterior odds}}
= \underbrace{\frac{P(\text{sick})}{P(\text{healthy})}}_{\text{prior odds}}\times
\underbrace{\frac{P(+\mid\text{sick})}{P(+\mid\text{healthy})}}_{\text{likelihood ratio}} .
$$

Here the prior odds are $0.0001/0.9999 \approx 1/9999$, the likelihood ratio is $0.98/0.01 = 98$, and the posterior odds are $98/9999$, which is the ratio $98 : 9{,}999$ of true positives to false positives found above. A test that multiplies your odds by 98 is strong evidence, and still not strong enough to overcome odds of one in ten thousand. The lecture summarizes: with rare diseases there are many more false positives than real positives, and it matters how many more.

## 11.9 A tree with tests inside: the ALAS problem

### The problem

We now combine decision trees, information and Bayes' rule in the lecture's final example. ALAS is a fictional viral disease, and about 1 in 10,000 people have it. Treatment costs \$100,000. If the disease is found in time, treatment cures 100% of patients; if it is not, only 10% survive. The government has ordered testing of the whole population, about 300 million people. Which tests should be given?

There are three tests.

| Test | If person has ALAS | If person has no ALAS | Cost | Result time |
|---|---|---|---|---|
| Test 1 | always positive | always negative | \$500 | 24 hours |
| Test 2 | positive 98% | negative 99% | \$100 | 5 minutes |
| Test 3 | positive 100% | negative 90% | \$100 | 5 minutes |

Three plans (options) are compared. Option 1: give everyone Test 1. Option 2: give everyone Test 2 and treat if positive. Option 3: give Test 3, and only if it is positive give Test 1. Two modeling conventions from the lecture: anyone who is positive on a test that is 100% accurate is treated; and a false-positive person who is treated *also costs \$100,000* (the treatment is applied before one knows the mistake).

### Option 1: the perfect test

With probability 0.0001 the person has ALAS: cost $500 + 100{,}000 = 100{,}500$. With probability 0.9999 the test is negative: cost 500. Expected cost per person:

$$
0.0001\times 100{,}500 + 0.9999\times 500 = 10.05 + 499.95 = 510 .
$$

### Option 2: the quick, cheap test

By Section 11.8, 1.0097% of tested people are positive; each gets treated: $100 + 100{,}000 = 100{,}100$. The rest cost \$100 each, plus the small risk of a missed case. The joint probability of "has ALAS and tests negative" is $0.0001\times 0.02 = 2\times 10^{-6}$. Writing $K$ for the *additional* cost of a missed case (the lecture leaves this entry as an unspecified "$K$"), the expected cost is

$$
0.010097\times 100{,}100 + 0.989903\times 100 + (2\times 10^{-6})K \approx 1{,}109.7 + (2\times 10^{-6})K .
$$

The lecture rounds this to about \$1,100 (taking the positive rate as 1%). Whatever $K$ is, the second term is tiny unless $K$ runs into the millions, and even $K = 0$ gives 1,109.7, more than twice Option 1's \$510. The reason: 1% of the population is treated at \$100,000 a head, almost all of them needlessly. The cheap test is the expensive plan.

### Option 3: a cheap screen, then the perfect test

Test 3 never misses a case, so a negative result is conclusive: don't treat. A positive result is not conclusive (10% of healthy people are positive), so follow with Test 1.

First the probabilities, all by Bayes' rule. Positive on Test 3: $0.0001\times 1 + 0.9999\times 0.1 = 0.0001 + 0.09999 = 0.10009$, about 0.1. Given a positive Test 3, the probability of ALAS is $0.0001/0.10009 \approx 0.001$.

Now roll back the tree.

- Positive on Test 3 (node B): pay $100 + 500 = 600$ for both tests, plus \$100,000 if Test 1 confirms ALAS (probability about 0.001): $600 + 0.001\times 100{,}000 = 700$ (exact: 699.9).
- Negative on Test 3: stop, cost 100.
- Root: $0.1\times 700 + 0.9\times 100 = 70 + 90 = 160$ (exact: 160.04).

> **Worked example 11.4: ALAS, option by option**
>
> Option 1 costs \$510 per person, Option 2 about \$1,110 or more, and Option 3 about \$160. The best plan is Option 3, saving $510 - 160 = 350$ per person against the next best. Over about 300 million people the saving is $350\times 3\times 10^8 = 1.05\times 10^{11}$, about **\$105 billion**.

Why does Option 3 win? Test 3 does one job well: it removes 90% of the population as certainly healthy for \$100 each. Test 1 does a different job well: it separates the real cases from the false alarms. The tree shows the value of *sequencing* information: use the cheap, error-prone screen where the answer is nearly always "healthy", and the expensive, accurate test only on the 10% who need it. The false-positive trap of Option 2 comes from acting on an imperfect test without confirming.

### A limitation hidden in the numbers

All the costs here are dollars. The tree has no number for a death avoided or a brain injury, and the choice of plan above is by cost only. **Beyond the course.** Testing everyone has to be compared with testing no one. Spread over the one case in 10,000, Option 3's \$160 per person is $160/0.0001 = 1.6$ million dollars per case found, and Option 1's \$510 is \$5.1 million per case. Whether that is worth paying depends on how the avoided harm is valued, which is exactly the kind of judgment a tree can organize but not make for you. (This is the author's arithmetic, not the lecture's.)

## 11.10 The value of information: general theory

### An original example: whether to test before drilling

**Beyond the course.** A company can drill a well costing \$4 million. If there is oil, the oil is worth \$15 million; if the well is dry, it earns nothing. The geologists' prior probability of oil is 0.3. A seismic test is available. If there is oil, the test reads "positive" with probability 0.8; if the well is dry, it reads positive with probability 0.1. What is the most the company should pay for the test?

> **Worked example 11.5: pricing a seismic test**
>
> **Without the test.** Drilling is worth $0.3\times 15 - 4 = 0.5$ million. Drilling is better than not drilling (0), so EVWOI = 0.5.
>
> **Probability of each signal.** $P(+) = 0.3\times 0.8 + 0.7\times 0.1 = 0.24 + 0.07 = 0.31$, and $P(-) = 0.69$.
>
> **Posterior probabilities (Bayes).** $P(\text{oil}\mid +) = 0.24/0.31 = 24/31 \approx 0.774$. $P(\text{oil}\mid -) = 0.06/0.69 = 6/69 \approx 0.087$.
>
> **Decisions after each signal.** After $+$: drilling is worth $(24/31)\times 15 - 4 \approx 11.61 - 4 = 7.61$, so drill. After $-$: $(6/69)\times 15 - 4 \approx 1.30 - 4 = -2.70$, so do not drill (value 0).
>
> **Value with the test.** $0.31\times 7.61 + 0.69\times 0 = 2.36$. An easier way to compute the same number: the joint probability of oil and a positive test is 0.24, so $0.24\times 15 - 0.31\times 4 = 3.6 - 1.24 = 2.36$.
>
> **EVII** $= 2.36 - 0.5 = 1.86$ million. This is the most the company should pay for the test.
>
> **EVPI.** Learning the truth before drilling: drill only if there is oil, so EVWPI $= 0.3\times(15 - 4) + 0.7\times 0 = 3.3$. With EVWOI $= 0.5$ this gives EVPI $= 3.3 - 0.5 = 2.8$ million. Check: $\text{EVPI} = 2.8 \ge 1.86 = \text{EVII}$, as Theorem 11.2 below requires.

Observe the consistency: the imperfect test is worth 1.86 of the 2.8 that perfect knowledge would be worth.

### The general formula

Let $S$ denote the signal the information can send, with possible values $s$, and let $u(a,\theta)$ be the payoff of action $a$ when the uncertain outcome is $\theta$. Then

$$
\text{EVWII} = \sum_s P(s)\,\max_a \mathbb{E}[u(a,\theta)\mid s], \qquad
\text{EVII} = \text{EVWII} - \max_a \mathbb{E}[u(a,\theta)] .
$$

In words: for every signal, compute the posterior probabilities with Bayes' rule, choose the action that is best under them, and average over the signals. The lecture's trees are these sums drawn out: each branch from the root is a signal, each next node is a decision made with the posterior.

### Properties, with proofs

The lecture asks which of four statements is false: (1) EVII $\ge 0$, (2) EVPI $\ge$ EVII, (3) EVPI $> 0$, and (4) doubling all payoffs doubles EVPI and EVII. Statement 3 is the false one. EVPI $> 0$ fails, for example, when one action is best whatever happens. Here is why the others hold.

> **Theorem 11.2 (information never hurts)**
>
> Let the outcome $\theta$ and the signal $S$ take finitely many values, with $P(s)>0$ for the values $s$ that are summed, and suppose the signal changes neither the available actions nor the payoffs (it only changes what you know). For any such signal $S$, $\text{EVII} \ge 0$. For perfect information about $\theta$, which is the finest signal, $\text{EVPI} \ge \text{EVII}$ for every other signal about $\theta$.

*Proof of the first claim.* Fix any action $a_0$. For each signal $s$, $\max_a \mathbb{E}[u\mid s] \ge \mathbb{E}[u(a_0,\theta)\mid s]$, because the maximum is at least the value of any particular action. Multiply by $P(s)$ and sum over $s$: the left side becomes EVWII, and the right side becomes $\sum_s P(s)\mathbb{E}[u(a_0,\theta)\mid s] = \mathbb{E}[u(a_0,\theta)]$ (the law of total expectation). So EVWII $\ge \mathbb{E}[u(a_0,\theta)]$ for every $a_0$, hence EVWII is at least $\max_{a_0}\mathbb{E}[u(a_0,\theta)]$, and that maximum is EVWOI. ∎

*Proof of the second claim.* For each signal $s$ and each action $a$, $\mathbb{E}[u(a,\theta)\mid s] \le \mathbb{E}[\max_{a'} u(a',\theta)\mid s]$, since the payoff of action $a$ is at most the best payoff in each possible outcome. Take the maximum over $a$ on the left, which leaves the right side unchanged, then multiply by $P(s)$ and sum: EVWII is at most $\mathbb{E}[\max_{a'} u(a',\theta)]$, which is EVWPI. Subtract EVWOI from both sides. ∎

*Doubling.* If every payoff is multiplied by $c > 0$, every expected value and maximum is multiplied by $c$, so EVPI and EVII are multiplied by $c$. Adding a constant to all payoffs changes every expected value by the same constant and leaves EVPI and EVII unchanged. (If $c < 0$, maxima become minima and the statement changes: that is the cost version of the problem, where "best" means "smallest".)

The first claim has a clear meaning: you could always *ignore* the information, so you can never be worse off, in expectation, by having it. The lecture's \$25/\$10 example looks like a counterexample, but it is not: that tree had *removed* the option to sit out, so it is a different baseline problem. The proof also shows one case where EVII is zero: if a single action $a_0$ is best after every signal, then $\max_a\mathbb{E}[u\mid s] = \mathbb{E}[u(a_0,\theta)\mid s]$ for every $s$, so EVWII $=\sum_s P(s)\,\mathbb{E}[u(a_0,\theta)\mid s] = \mathbb{E}[u(a_0,\theta)] \le$ EVWOI, and with the first claim EVII $=0$: nothing is gained.

Finally, a caution that matches the lecture's last slide. The value of information is computed *before* seeing the result and averaged over results. A signal can turn out to be "bad news" and lead to no change in decision, and you still paid for it. The price you should be willing to pay is the average gain, never more.

## 11.11 Assumptions and limits

- **Expected value as the criterion.** The tree maximizes (or minimizes) an average. That is the right objective if you can repeat similar decisions many times, or if outcomes are small relative to your resources. Section 11.7 showed that a positive average still allows a long losing streak. For a one-off decision with a large downside, a risk-neutral EV may not describe what you want; the course's treatment is risk-neutral and does not model that.
- **Probabilities are judgements.** Subjective probabilities can be wrong, and the tree cannot detect it. Sensitivity analysis (Section 11.5) shows which errors matter.
- **Branches must be exhaustive and exclusive, and conditional.** The probabilities along a path must be conditional on what is known at that node.
- **Single-number payoffs.** Juan's tree treats all jobs as equal except for pay, and ALAS's tree prices everything in dollars. Where other things matter, reducing them to one number is itself a modeling choice.
- **Trees grow quickly.** Each chance node multiplies the number of paths. Real trees are built with software, and the lecture's own advice is to keep only the events that can change a decision.
- **Information is assumed to be free of side effects.** EVPI and EVII are *the most you should pay*. Real information also takes time (the lecture notes that Test 1 takes 24 hours); the trees above ignore delay.

## 11.12 Exercises

1. **(Concept)** (a) In a decision tree, what is the value of a chance node, and what is the value of a decision node? (b) Juan is indifferent between betting on "no offer from Mary's firm" and betting on "a fair 20-sided die shows 12 or less". What probability does the indifference test assign to "no offer"? (c) A student copies the probabilities 0.1, 0.5, 0.4 onto every job-fair branch of a tree, including one that follows an event which makes high salaries more likely. Which rule of Section 11.2 is broken?
2. **(Computation)** Change Juan's problem so that ABC offers \$78,000. Everything else is as in Section 11.2. Solve the tree. Then let $p$ be the probability that Mary's firm makes an offer, and find the value of $p$ at which Juan is indifferent between accepting ABC and waiting.
3. **(Computation)** In Juan's problem (ABC offers \$72,000) suppose that, *given* an offer from Mary's firm, the job-fair distribution is High 50%, Medium 40%, Low 10%, while without an offer it stays 10/50/40. Solve the tree and state the optimal plan.
4. **(Computation)** In the airfare problem let the probability that the price falls to \$300 be $q = 0.9$. Compute the expected cost of each of the three plans and name the best.
5. **(Computation)** In the airfare problem with $q = 0.5$, let the cost of returning the refundable ticket be $f$ dollars (so you get \$450 $-$ $f$ back, and $f = 20$ in the lecture). For which $f$ is the refundable plan better than buying the non-refundable ticket now? Assume throughout that $300 + f \le 450$.
6. **(Computation)** (Bayes in a table.) A school has 200 students: 120 men and 80 women. In all, 40 of the 200 students are seniors, and a quarter of the women are seniors. What fraction of the seniors are women?
7. **(Computation)** A condition affects 2% of a population. A test is positive for 90% of people who have it and negative for 95% of people who do not. Find the probability of having the condition given a positive test, and given a negative test. Also give the answers as counts out of 10,000 people.
8. **(Proof)** Let EVPI be computed for a problem with a finite set of actions and outcomes. (a) Show that multiplying all payoffs by $c > 0$ multiplies EVPI by $c$, and adding a constant $k$ to all payoffs leaves EVPI unchanged. (b) Verify both on the blackjack tree of Section 11.6 using $c = 2$ and $k = 7$.
9. **(Computation)** (Adapted from Recitation 10, Problem 2.) A game costs Tom \$1 to play. There are 4 shells, a ball under one of them chosen equally at random, and picking the right shell wins a prize he values at \$5. (a) Should he play? (b) The truthful carnie will say, before Tom decides, whether the ball is under shell 3. How much is that worth? (c) What is EVPI, if instead Tom were told exactly where the ball is?
10. **(Application)** (Beyond the course.) A drilling project costs \$6 million and pays \$20 million if there is oil. The prior probability of oil is 0.25. A test is positive with probability 0.9 if there is oil and 0.2 if there is not. Find EVWOI, EVWII, EVII and EVPI.
11. **(Computation)** (Adapted from Recitation 10, Problem 3, part A.) Gerber's tree, with payoffs as changes in sales in millions of dollars. The two reports (favorable, unfavorable) have probability 0.5 each. Proactive: after a favorable report, +1 with probability 0.8 and $-1$ with probability 0.2; after an unfavorable report, 0 with probability 0.25 and $-1.25$ with probability 0.75. Passive (wait for the report): after a favorable report, 0 with probability 0.25 and $-2$ with probability 0.75; after an unfavorable report, $+0.5$ with probability 0.2 and $-10$ with probability 0.8. Find the expected value of each plan and the best.
12. **(Computation)** (Adapted from Recitation 10, Problem 3, part B.) In Exercise 11, suppose that in the passive plan after an unfavorable report the loss branch is compensated: its payoff becomes $c - 10$ instead of $-10$. Find the smallest $c$ at which the passive plan is at least as good as the proactive plan.
13. **(Proof)** Prove that if one action $a_0$ is at least as good as every other action in every outcome, then EVPI $= 0$. Give a numerical example with two actions and two equally likely outcomes, and verify that EVPI $= 0$ there.
14. **(Application)** A rare condition has prevalence 0.001. Test A is perfectly accurate and costs \$200. Test B costs \$20, is positive for everyone who has the condition, and is positive for 10% of those who do not. Treatment costs \$50,000 and is given only to those whom Test A (the perfect test) confirms. Compare (i) giving Test A to everyone and (ii) giving Test B, then Test A to those who test positive on B. Also find the probability of having the condition given a positive Test B.
15. **(Proof)** Show that Bayes' rule can be written in odds form: posterior odds = prior odds $\times$ likelihood ratio. Use it to find the likelihood ratio that a test needs for a positive result to give a 50% posterior probability when the prior is 1 in 10,000.
16. **(Concept)** In the ALAS problem, Option 2 (Test 2 for all, treat on positive) was priced at about \$1,109.70 $+\ 2\times 10^{-6}K$, with $K \ge 0$ the extra cost of a missed case. Explain why no value of $K \ge 0$ can make Option 2 cheaper than Option 1 (\$510 per person), and say what that tells you about the role of false positives.

### Solutions

> **Solution 11.1**
>
> (a) The value of a chance node is the expected value of its branches (the sum of probability times value); the value of a decision node is the best branch value (maximum for gains, minimum for costs).
>
> (b) The die shows 12 or less with probability $12/20 = 0.6$. Indifference means the same belief, so $P(\text{no offer}) = 0.6$.
>
> (c) The rule that every branch probability must be conditional on everything that happened on the path to it. After an event that changes what is likely, the same numbers cannot be reused.

> **Solution 11.2**
>
> Node E (job fair) and D are as before: 68. Node C: $\max(80, 68) = 80$. Node B: $0.6\times 80 + 0.4\times 68 = 48 + 27.2 = 75.2$. Node A: $\max(78, 75.2) = 78$. Now Juan **accepts ABC**: the sure \$78,000 beats the expected \$75,200.
>
> With a general $p$: node B is worth $80p + 68(1 - p) = 68 + 12p$. Setting $68 + 12p = 78$ gives $p = 10/12 = 5/6$. He should wait only if he believes the chance of Mary's offer exceeds 5/6. Check: at $p = 0.6$, $68 + 7.2 = 75.2$.

> **Solution 11.3**
>
> Node E (given an offer, reject it): $0.5\times 90 + 0.4\times 70 + 0.1\times 60 = 45 + 28 + 6 = 79$. Node C: $\max(80, 79) = 80$, so he still accepts the offer. Node D: 68. Node B: $0.6\times 80 + 0.4\times 68 = 75.2$. Node A: $\max(72, 75.2) = 75.2$. Optimal plan: reject ABC, accept Mary's offer if there is one, otherwise go to the fair.
>
> The mean 79 is below 80 by 1, so the better prospects do not yet change the decision; compare Section 11.3 where the mean 81 did.

> **Solution 11.4**
>
> Buy now: 400. Wait: $0.9\times 300 + 0.1\times 600 = 270 + 60 = 330$. Refundable: $0.9\times 320 + 0.1\times 450 = 288 + 45 = 333$. The best is to **wait** (330), narrowly ahead of the refundable ticket (333). These agree with the formulas $600 - 300q = 330$ and $450 - 130q = 333$, and $q = 0.9 > 15/17 \approx 0.882$ places us in the region where waiting wins.

> **Solution 11.5**
>
> If the price falls to \$300, you return the refundable ticket and pay $450 - (450 - f) + 300 = 300 + f$; otherwise you keep it at 450. Expected cost: $0.5(300 + f) + 0.5\times 450 = 375 + 0.5f$. The refundable plan beats the sure 400 when $375 + 0.5f < 400$, that is $f < 50$. At $f = 50$ the two plans cost the same (400); at the lecture's $f = 20$, the refundable plan costs 385. (This assumes switching is worth it in the low-price case, $300 + f \le 450$, true for $f \le 150$.)

> **Solution 11.6**
>
> Women who are seniors: $0.25\times 80 = 20$. Seniors in all: 40. So the fraction of seniors who are women is $20/40 = 1/2$. Check with Bayes' rule: $P(\text{senior}\mid\text{woman})P(\text{woman})/P(\text{senior}) = 0.25\times 0.4/0.2 = 0.5$.

> **Solution 11.7**
>
> Prior 0.02, sensitivity 0.90, false positive rate $1 - 0.95 = 0.05$. Joint probabilities: has it and positive $0.02\times 0.90 = 0.018$; has it and negative $0.02\times 0.10 = 0.002$; does not and positive $0.98\times 0.05 = 0.049$; does not and negative $0.98\times 0.95 = 0.931$.
>
> $P(+) = 0.018 + 0.049 = 0.067$, so $P(\text{condition}\mid +) = 0.018/0.067 = 18/67 \approx 0.269$.
>
> $P(-) = 0.002 + 0.931 = 0.933$, so $P(\text{condition}\mid -) = 0.002/0.933 = 2/933 \approx 0.0021$.
>
> Counts out of 10,000: 200 have it, of whom 180 test positive and 20 negative; 9,800 do not, of whom 490 test positive and 9,310 negative. Among 670 positives, 180 are true: $180/670 = 18/67$.

> **Solution 11.8**
>
> (a) Write $u(a,\theta)$ for the payoff and $p_\theta$ for the probabilities. Replace $u$ by $cu + k$. Then $\mathbb{E}[cu + k] = c\,\mathbb{E}[u] + k$ for each action, and the maximum over $a$ is $c\max_a\mathbb{E}[u] + k$ because $c > 0$. Likewise $\max_a (cu + k) = c\max_a u + k$ in each outcome, so $\mathbb{E}[\max_a(cu + k)] = c\,\mathbb{E}[\max_a u] + k$. Subtracting: $\text{EVPI}' = c(\text{EVWPI} - \text{EVWOI}) + (k - k) = c\,\text{EVPI}$.
>
> (b) Blackjack: payoffs $(10, -10)$ for betting and $(0, 0)$ for not betting, probabilities $(0.495, 0.505)$; EVPI $= 4.95$. With $c = 2$: EVWOI $= \max(-0.2, 0) = 0$, EVWPI $= 0.495\times 20 = 9.9$, so EVPI $= 9.9 = 2\times 4.95$. With $k = 7$ added to every payoff: betting gives $(17, -3)$ and not betting $(7, 7)$. EVWOI $= \max(0.495\times 17 - 0.505\times 3, 7) = \max(6.9, 7) = 7$; EVWPI $= 0.495\times 17 + 0.505\times 7 = 8.415 + 3.535 = 11.95$; EVPI $= 4.95$, unchanged.

> **Solution 11.9**
>
> (a) Winning nets $5 - 1 = 4$ and losing nets $-1$. Expected value of playing: $\tfrac14\times 4 - \tfrac34\times 1 = 1 - 0.75 = 0.25 > 0$. So Tom should play; EVWOI $= 0.25$.
>
> (b) If the answer is "yes" (probability $1/4$) Tom plays and wins: 4. If "no" (probability $3/4$), three shells remain, each with probability $1/3$: playing is worth $\tfrac13\times 4 - \tfrac23\times 1 = 2/3 > 0$, so he plays. The tree value is $\tfrac14\times 4 + \tfrac34\times\tfrac23 = 1 + 0.5 = 1.5$. The value of the information is $1.5 - 0.25 = 1.25$.
>
> (c) Told exactly where the ball is, Tom always wins: EVWPI $= 4$, so EVPI $= 4 - 0.25 = 3.75$. Check: $1.25 \le 3.75$.

> **Solution 11.10**
>
> EVWOI: drilling is worth $0.25\times 20 - 6 = -1$; not drilling, 0; so EVWOI $= 0$.
>
> Signals: $P(+) = 0.25\times 0.9 + 0.75\times 0.2 = 0.225 + 0.15 = 0.375$. $P(\text{oil}\mid +) = 0.225/0.375 = 0.6$. $P(\text{oil}\mid -) = 0.25\times 0.1/0.625 = 0.025/0.625 = 0.04$.
>
> After $+$: drilling is worth $0.6\times 20 - 6 = 6$, so drill. After $-$: $0.04\times 20 - 6 = -5.2$, so do not drill.
>
> EVWII $= 0.375\times 6 + 0.625\times 0 = 2.25$, so EVII $= 2.25$ million. Alternatively: $0.225\times 20 - 0.375\times 6 = 4.5 - 2.25 = 2.25$.
>
> EVPI: drill only if oil: EVWPI $= 0.25\times(20 - 6) = 3.5$, so EVPI $= 3.5$. Indeed $2.25 \le 3.5$.

> **Solution 11.11**
>
> Proactive: favorable branch $0.8(1) + 0.2(-1) = 0.6$; unfavorable branch $0.25(0) + 0.75(-1.25) = -0.9375$; overall $0.5(0.6) + 0.5(-0.9375) = 0.3 - 0.46875 = -0.16875$.
>
> Passive: favorable branch $0.25(0) + 0.75(-2) = -1.5$; unfavorable branch $0.2(0.5) + 0.8(-10) = 0.1 - 8 = -7.9$; overall $0.5(-1.5) + 0.5(-7.9) = -0.75 - 3.95 = -4.7$.
>
> The best (maximum) is proactive, $-0.16875$ million, against $-4.7$ for passive. The recitation solution agrees that Gerber should act proactively. (The recitation's tree figure is not in the extracted text; I rebuilt the tree from the problem statement, and it reproduces the value $-0.16875$ that the solution prints.)

> **Solution 11.12**
>
> Passive with compensation: $0.5(-1.5) + 0.5\left(0.8(c - 10) + 0.2(0.5)\right) = -0.75 + 0.5(0.8c - 8 + 0.1) = -0.75 + 0.4c - 3.95 = -4.7 + 0.4c$. Set $-4.7 + 0.4c = -0.16875$: $0.4c = 4.53125$, so $c = 11.328125$ million dollars (the recitation prints \$11.329 million, which is this value rounded up rather than to the nearest thousandth, 11.328). The compensation would have to exceed the loss itself, \$10 million, which turns the loss branch into a gain of about \$1.3 million.

> **Solution 11.13**
>
> Suppose $u(a_0,\theta) \ge u(a,\theta)$ for every action $a$ and every outcome $\theta$. Then in each outcome $\max_a u(a,\theta) = u(a_0,\theta)$, so EVWPI $= \mathbb{E}[u(a_0,\theta)]$. Also $\mathbb{E}[u(a_0,\theta)] \ge \mathbb{E}[u(a,\theta)]$ for every $a$, because expectation preserves inequalities, so EVWOI $= \mathbb{E}[u(a_0,\theta)]$. Hence EVPI $=$ EVWPI $-$ EVWOI $= 0$.
>
> Example: actions $a_0$ with payoffs $(5, 4)$ and $a_1$ with payoffs $(1, 0)$ in two equally likely outcomes. EVWOI $= \max(4.5, 0.5) = 4.5$. EVWPI $= 0.5\times 5 + 0.5\times 4 = 4.5$. EVPI $= 0$: knowing the outcome never changes the best action.

> **Solution 11.14**
>
> (i) Test A for all: $200 + 0.001\times 50{,}000 = 200 + 50 = 250$ per person.
>
> (ii) $P(B\text{ positive}) = 0.001 + 0.999\times 0.1 = 0.001 + 0.0999 = 0.1009$. Everyone pays \$20 for B; the 10.09% positive also pay \$200 for A; one in a thousand (the true cases) receive treatment worth \$50,000 on average per person: $20 + 0.1009\times 200 + 0.001\times 50{,}000 = 20 + 20.18 + 50 = 90.18$ per person.
>
> The screening plan saves $250 - 90.18 = 159.82$ per person. Probability of the condition given a positive B: $0.001/0.1009 = 10/1009 \approx 0.0099$, about 1%.

> **Solution 11.15**
>
> By definition, $P(X\mid Y) = P(Y\mid X)P(X)/P(Y)$ and $P(\bar X\mid Y) = P(Y\mid\bar X)P(\bar X)/P(Y)$, where $\bar X$ is "not $X$". Dividing the first by the second, $P(Y)$ cancels: $\dfrac{P(X\mid Y)}{P(\bar X\mid Y)} = \dfrac{P(X)}{P(\bar X)}\cdot\dfrac{P(Y\mid X)}{P(Y\mid\bar X)}$. That is posterior odds $=$ prior odds $\times$ likelihood ratio.
>
> A 50% posterior has odds 1. The prior odds are $0.0001/0.9999 = 1/9999$. We need a likelihood ratio $L$ with $L/9999 = 1$, so $L = 9999$. The test in the lecture has $L = 0.98/0.01 = 98$, about a hundred times too weak. A check: with $L = 9999$ the posterior odds are 1, so the posterior probability is $1/(1+1) = 0.5$.

> **Solution 11.16**
>
> The first term alone, $0.010097\times 100{,}100 + 0.989903\times 100 \approx 1{,}109.7$, already exceeds 510. The term $2\times 10^{-6}K$ is non-negative when $K \ge 0$, so adding it can only increase the cost. Therefore no $K \ge 0$ makes Option 2 cheaper than Option 1. (Equivalently, the break-even $K$ would be negative: $(510 - 1109.7)/(2\times 10^{-6}) = -3\times 10^8$.)
>
> The cost is driven by the false positives: about 1% of everyone is treated at \$100,000, and almost all of them are healthy. The cheap test is cheap only if you do not act on its false alarms; this is why Option 3 confirms every positive with a perfect test before treating.

## 11.13 Summary

A decision tree lays out choices and uncertain events in time order. Solving it means working backwards: a chance node takes the probability-weighted average of its branches and a decision node takes the best of its branches. The result is a *plan*, with a choice at every decision node that can be reached, and its expected value. Probabilities may be subjective, measured by indifference against a reference bet, and every branch probability must be conditional on the path that leads to it.

Sensitivity analysis varies one number at a time and finds the *threshold* at which the best plan changes. In the airfare problem the thresholds in the price-drop probability are $5/13$, $2/3$ and $15/17$, giving three regions. In Juan's problem the plan "reject ABC" survives as long as the probability of an offer exceeds $1/3$.

The value of information is the increase in the value of the tree when new information is added before a decision. EVPI $=$ EVWPI $-$ EVWOI is the value of perfect information, and EVII is the corresponding value of an imperfect signal. Bayes' rule, $P(X\mid Y) = P(Y\mid X)P(X)/P(Y)$, converts the likelihoods that describe a test into the posterior probabilities that the tree needs. For rare conditions, a positive test is mostly false positives.

To remember:

- Roll back: expectation at chance nodes, best at decision nodes.
- A plan can be right even if one outcome of it looks bad; compare plans, not outcomes.
- Sensitivity analysis finds thresholds; far thresholds mean robust decisions.
- EVII $\ge 0$ and EVPI $\ge$ EVII; EVPI is the most any information about the same uncertainty is worth.
- Posterior odds equal prior odds times the likelihood ratio.
- In the ALAS tree, a cheap screen followed by a perfect confirming test saves about \$350 per person against testing everyone with the perfect test.

## Sources

- MIT OpenCourseWare, 15.053 Optimization Methods in Management Science, Spring 2013 (Orlin): https://ocw.mit.edu/courses/15-053-optimization-methods-in-management-science-spring-2013/
- Lecture 18, Decision Trees 1 (Juan Lee's job search, the airfare problem, sensitivity analysis).
- Lecture 19, Decision Trees 2: the value of information (blackjack, Bayes' rule, ALAS testing).
- Recitation 10 problems and solutions (airfare, Tom's carnival game, Gerber Products). Exercises 9, 11 and 12 are adapted from these.
- Exercises 1 to 8, 10 and 13 to 16 are original. The oil-drilling example in Section 11.10 and Exercise 10 are "Beyond the course" author-created applications, as are the cost-per-case remark in Section 11.9 and the forced-bet comparison in Section 11.7.
- The course syllabus lists Quiz 7 on decision trees; no Quiz 7 study guide is among the retained materials used here.
- Supplementary: Bertsimas and Freund, *Data, Models, and Decisions*, mentioned in Lecture 18 as the source of the first-half example (not consulted).
