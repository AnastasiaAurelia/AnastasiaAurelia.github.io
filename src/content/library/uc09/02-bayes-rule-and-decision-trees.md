## 2.1 A phone call worth money

You are in the final round of a quiz show. The last question is worth \$1,000,000, and it has four possible answers, (a) to (d). You are sure the answer is not (c) or (d). Between (a) and (b) you lean towards (a): you would put 60% on (a) and 40% on (b). You have three options.

- Walk away with \$500,000 without answering.
- Answer. If you are right you win \$1,000,000; if you are wrong you still leave with \$32,000.
- Phone a friend, listen to the advice, and then answer. You know that if the correct answer is (a), your friend says "a" with probability 80%, and if the correct answer is (b), your friend says "b" with probability 80%.

This is the setting of Question 4 of 15.060 Homework 1 (15.060, Problem Set 1). The numbers in this chapter's worked examples are our own, but the game-show data above are the course's, and we solve them completely in Sections 2.7 and 2.8.

Three separate difficulties are hidden in the problem, and each one gets a section of this chapter.

1. **Your friend is not a crystal ball.** If your friend says "b", does that mean the answer is (b)? Not for certain: the friend is right only 80% of the time, and you started out believing (a) more strongly. You need a rule for *updating* a belief after imperfect evidence. That rule is **Bayes' rule**, built on **conditional probability** (Sections 2.2 to 2.4).
2. **The same rule runs the world of medical tests**, where it produces one of the most surprising and most important results in practical probability: a positive result from a good test can still leave a patient *probably healthy* (Section 2.5).
3. **The choice itself is a sequence.** You decide whether to call, then you hear something you cannot control, then you decide what to answer. A **decision tree** is the picture that keeps such a sequence straight, and **folding back** the tree finds the best strategy (Sections 2.6 to 2.9).

Chapter 1 gave you probability tables, expected values and the binomial model. Here we use probability tables again, now with two unknowns at once: the truth, and what the evidence says about it.

> **Key idea: a plan, not a single choice**
>
> A *strategy* says what to do in every situation that might arise, including situations that depend on what you learn along the way. "Phone the friend, then answer what the friend says" is a strategy. "Answer (a)" is a different strategy. Decision analysis compares whole strategies by their expected payoff.

## 2.2 Conditional probability and the joint table

### The real problem

Probabilities change when you learn something. The chance that a randomly chosen day is rainy might be 30%. The chance that it is rainy *given that the morning forecast said rain* is a different number. We need a precise way to say "the probability of $A$ once we know $B$ happened".

### Intuition

Imagine 1000 people in a room. Some wear glasses, some are left-handed. To find the chance that a left-handed person wears glasses, you do not look at everyone: you send the right-handers out of the room, and ask what share of the people who remain wear glasses. Learning "$B$ happened" means throwing away every outcome in which $B$ did not happen, and measuring $A$ among those that remain.

### Definition

Let $A$ and $B$ be events. The notation $P(A)$ means the probability that $A$ happens, and $P(A \text{ and } B)$ (also written $P(A \cap B)$) the probability that both happen. The **conditional probability** of $A$ given $B$, written $P(A \mid B)$ and read "the probability of $A$ given $B$", is

$$
P(A \mid B) = \frac{P(A \text{ and } B)}{P(B)}, \qquad \text{defined when } P(B) > 0 .
$$

The vertical bar means "given that". The numerator counts the outcomes in which both things happen. The denominator is the whole room that remains after we throw away the outcomes outside $B$. Dividing rescales so that the remaining room has total probability 1.

Multiplying both sides by $P(B)$ gives the **multiplication rule**, which is the form we use most often to build tables:

$$
P(A \text{ and } B) = P(B)\,P(A \mid B) .
$$

In words: to get both, first get $B$, then get $A$ in the world where $B$ has happened.

> **Warning: the two directions are different questions**
>
> $P(A \mid B)$ and $P(B \mid A)$ are generally different numbers. "Most professional basketball players are tall" does not mean "most tall people are professional basketball players". The mistake of swapping them is so common that half of this chapter is a cure for it.

Two events $A$ and $B$ (with $P(B) > 0$) are **independent** when learning $B$ does not change the probability of $A$: $P(A \mid B) = P(A)$. By the multiplication rule this is the same as $P(A \text{ and } B) = P(A)\,P(B)$, the product rule for independent trials that Chapter 1 used for the binomial model.

### The joint table

A **joint probability table** lists the probability of every combination of two variables. For us, one variable is the **state** (the hidden truth, for example "the correct answer is (a)") and the other is the **signal** (the observable evidence, for example "the friend says b"). Each cell holds $P(\text{state and signal})$. The cells add to 1, and the row and column totals are the ordinary probabilities of each state and each signal. These totals are called **marginal** probabilities because, in old printed tables, they were written in the margin.

Building the table needs only the multiplication rule: for each state, take the probability of that state (the **prior**) and multiply by the probability of the signal given the state.

> **Worked example 2.1: a spam filter**
>
> Suppose 30% of the messages reaching an inbox are spam. A filter flags 90% of spam messages, and wrongly flags 5% of legitimate messages. What share of flagged messages is really spam?
>
> Take a batch of 1000 messages. Then 300 are spam and 700 are legitimate. The filter flags $0.90 \times 300 = 270$ of the spam and $0.05 \times 700 = 35$ of the legitimate ones.
>
> | | Flagged | Not flagged | Total |
> |---|---|---|---|
> | Spam | 270 | 30 | 300 |
> | Legitimate | 35 | 665 | 700 |
> | Total | 305 | 695 | 1000 |
>
> The flagged messages number $270 + 35 = 305$, and 270 of them are spam. So $P(\text{spam} \mid \text{flagged}) = 270/305 = 54/61 \approx 0.885$. As probabilities, divide every cell by 1000: for instance $P(\text{spam and flagged}) = 0.27$ and $P(\text{flagged}) = 0.305$.
>
> Notice that $P(\text{flagged} \mid \text{spam}) = 0.90$ but $P(\text{spam} \mid \text{flagged}) \approx 0.885$. These happen to be close here, largely because spam is common. Section 2.5 shows what happens when the condition being searched for is rare.

Counting "per 1000 people" like this is sometimes called the **natural frequency** method. It uses the same mathematics as fractions of probability, but whole numbers of people are easier to hold in the mind than products like $0.05 \times 0.7$.

## 2.3 The friend's advice as a table

Now we build the joint table for the game show. The state is the correct answer, (a) or (b). The signal is what your friend says, "a" or "b". We were given:

- The prior: $P(\text{answer is } a) = 0.60$ and $P(\text{answer is } b) = 0.40$.
- The friend's reliability: $P(\text{says } a \mid \text{answer is } a) = 0.80$ and $P(\text{says } b \mid \text{answer is } b) = 0.80$.

The complements follow because the friend must say one of the two letters: $P(\text{says } b \mid \text{answer is } a) = 1 - 0.80 = 0.20$, and likewise $P(\text{says } a \mid \text{answer is } b) = 0.20$. (We are assuming the friend says only "a" or "b"; the problem says nothing else.)

Apply the multiplication rule to each state:

$$
\begin{aligned}
P(\text{answer } a \text{ and says } a) &= 0.60 \times 0.80 = 0.48,\\
P(\text{answer } a \text{ and says } b) &= 0.60 \times 0.20 = 0.12,\\
P(\text{answer } b \text{ and says } a) &= 0.40 \times 0.20 = 0.08,\\
P(\text{answer } b \text{ and says } b) &= 0.40 \times 0.80 = 0.32 .
\end{aligned}
$$

| | Friend says a | Friend says b | Total |
|---|---|---|---|
| Answer is a | 0.48 | 0.12 | 0.60 |
| Answer is b | 0.08 | 0.32 | 0.40 |
| Total | 0.56 | 0.44 | 1.00 |

The four cells add to $0.48 + 0.12 + 0.08 + 0.32 = 1$, as they must. The figure draws the same table as a box whose area is divided in proportion to the cells.

<!-- visual:f2-1 -->

Look at the figure for two things. First, the column of the box is wider for state (a) than for state (b): that is the prior, 60 against 40. Second, within each column, the shaded part is the friend's reliability. The two "friend is right" boxes are the biggest ones, but the "friend is wrong" boxes are far from empty.

### Total probability

The column totals are exactly the quantity asked for in the problem: the probability that the friend says "a". The friend can say "a" in two ways that cannot both occur: the answer is (a) and the friend says "a", or the answer is (b) and the friend says "a". Add the two cells:

$$
P(\text{says } a) = 0.48 + 0.08 = 0.56 .
$$

This is the **law of total probability**. In symbols, if the states $S_1, S_2, \ldots, S_k$ are mutually exclusive and cover every possibility (they are a **partition**), each with $P(S_i) > 0$ so that $P(E \mid S_i)$ is defined, then for any event $E$

$$
P(E) = \sum_{i=1}^{k} P(S_i \text{ and } E) = \sum_{i=1}^{k} P(S_i)\,P(E \mid S_i) .
$$

The symbol $\sum$ means "add up over all $i$". The first equality holds because $E$ can happen only together with one state, and the pieces do not overlap. The second uses the multiplication rule on every piece. Here it reads $P(\text{says } a) = 0.60 \times 0.80 + 0.40 \times 0.20 = 0.56$. By the same rule, $P(\text{says } b) = 0.60 \times 0.20 + 0.40 \times 0.80 = 0.44$.

Sanity check: the friend says "a" more often than "b", which makes sense because the answer is (a) more often than (b). The two signal probabilities add to $0.56 + 0.44 = 1$.

## 2.4 Bayes' rule: updating a belief

### The problem

Your friend says "b". What is the probability that the answer really is (b)? Before the call you believed 40%. The friend's report should raise it, but how far? This is the question $P(\text{answer } b \mid \text{says } b)$, and it is a conditional probability in the *opposite* direction from the one we were given. We were told how the friend behaves *given the truth*; we want the truth *given how the friend behaved*.

### Derivation

Let $S$ be a state and $E$ the evidence, with $P(S) > 0$ and $P(E) > 0$ so that both conditional probabilities below are defined. The definition of conditional probability, applied to the same pair of events in both orders, gives

$$
P(S \text{ and } E) = P(S)\,P(E \mid S) \qquad\text{and}\qquad P(S \text{ and } E) = P(E)\,P(S \mid E) .
$$

The left sides are the same event, so the right sides are equal. Divide by $P(E)$:

$$
\boxed{\,P(S \mid E) = \frac{P(S)\,P(E \mid S)}{P(E)}\,} .
$$

This is **Bayes' rule** (also called Bayes' theorem). Each piece has a name:

- $P(S)$ is the **prior**: your belief in state $S$ before the evidence.
- $P(E \mid S)$ is the **likelihood**: how probable the evidence is if the state is $S$.
- $P(E)$ is the **evidence probability**, computed by the law of total probability.
- $P(S \mid E)$ is the **posterior**: your belief after the evidence.

In the table, Bayes' rule says nothing deep. The posterior is a cell divided by its column total: the share of the "friend says b" column that belongs to the row "answer is b".

> **Worked example 2.2: the game-show posteriors**
>
> Column "friend says b": the cells are 0.12 (answer a) and 0.32 (answer b), total 0.44. So
>
>
> $P(\text{answer } b \mid \text{says } b) = \frac{0.32}{0.44} = \frac{8}{11} \approx 0.727, \qquad P(\text{answer } a \mid \text{says } b) = \frac{0.12}{0.44} = \frac{3}{11} \approx 0.273$.
>
> Column "friend says a": cells 0.48 and 0.08, total 0.56. So
>
>
> $P(\text{answer } a \mid \text{says } a) = \frac{0.48}{0.56} = \frac{6}{7} \approx 0.857, \qquad P(\text{answer } b \mid \text{says } a) = \frac{0.08}{0.56} = \frac{1}{7} \approx 0.143$.
>
> Check: each pair adds to 1 ($8/11 + 3/11 = 1$ and $6/7 + 1/7 = 1$), as posteriors in a column must.

Compare with the friend's 80% reliability. When the friend says "a", you are 85.7% sure of (a): more than 80%, because the friend's vote agrees with your prior lean. When the friend says "b", you are only 72.7% sure of (b): less than 80%, because the friend's vote has to overcome your prior lean towards (a). The posterior is a compromise between what you believed and what you heard. The more lopsided the prior, the more evidence it takes to overturn it.

### Odds form

There is an equivalent version that makes the compromise visible. The **odds** of an event are $P(\text{event})/P(\text{not event})$: 60% corresponds to odds $0.6/0.4 = 3/2$, usually written "3 to 2".

> **Theorem 2.1 (Bayes' rule in odds form)**
>
> For two states $S_1$, $S_2$ that partition the possibilities, with $P(S_1) > 0$ and $P(S_2) > 0$, and evidence $E$ with $P(E \mid S_2) > 0$ (so that $P(E) > 0$ and $P(S_2 \mid E) > 0$):
>
>
> $\frac{P(S_1 \mid E)}{P(S_2 \mid E)} = \frac{P(S_1)}{P(S_2)} \times \frac{P(E \mid S_1)}{P(E \mid S_2)}$.
>
> In words: posterior odds = prior odds $\times$ likelihood ratio.

**Proof.** Write Bayes' rule for each state: $P(S_i \mid E) = P(S_i)P(E \mid S_i)/P(E)$. Divide the equation for $S_1$ by the equation for $S_2$. The common factor $P(E)$ cancels, which leaves the stated identity. ∎

Check with the game show, evidence "says b", $S_1$ = answer is (b), $S_2$ = answer is (a): prior odds $0.40/0.60 = 2/3$, likelihood ratio $0.80/0.20 = 4$, so posterior odds $= 8/3$. Convert to a probability by $\text{odds}/(1 + \text{odds})$: $(8/3)/(11/3) = 8/11$. This matches Worked example 2.2. The likelihood ratio 4 measures how strong the friend's advice is; the prior odds measure what you believed before. Evidence multiplies.

> **Key idea: the table is enough**
>
> The course itself uses probability tables rather than a "Bayes' theorem formula" for these problems, so that the idea stays intuitive (15.060, Session 2 summary). Build the joint table, add up the right column, and divide. The formula only records what the table does.

## 2.5 Medical tests and the base-rate trap

### The real problem

Medical tests are imperfect. A test for a disease can miss an infection, and it can also raise a false alarm in a healthy person. What does a positive result tell the patient? The answer depends on a quantity people tend to forget: how common the disease is.

### Error rates and their names

Let $M$ be the event "the person has the disease", and $+$ the event "the test is positive". Question 5 of 15.060 Homework 1 gives these facts about a malaria test:

- If a person has malaria, the test fails to reveal it with probability 0.06. This is the **false-negative rate**, $P(- \mid M) = 0.06$.
- If a person does not have malaria, the test correctly says so with probability 0.91. This is the **correct-negative rate** (also called the **specificity**), $P(- \mid \text{not } M) = 0.91$.

From these we derive what the test does in the other two cells. Because a test result is either positive or negative, the probabilities for a given person add to 1:

$$
P(+ \mid M) = 1 - 0.06 = 0.94, \qquad P(+ \mid \text{not } M) = 1 - 0.91 = 0.09 .
$$

The first number, $P(+ \mid M) = 0.94$, is the probability of detection (also called the **sensitivity**); it is the answer to part (a) of the course question. The second, $0.09$, is the **false-positive rate**.

Do not confuse these four numbers about the *test*, which describe what the test does to a person whose true status is already known, with the number a patient actually wants: $P(M \mid +)$, which is about the *patient*, given a result.

### At least one positive among several healthy people

Part (b) of the course question asks: three unrelated people who do not have malaria take the test; what is the probability that at least one is flagged positive? "At least one" is the complement of "none", so we compute the easier probability and subtract. Each healthy person is correctly cleared with probability 0.91. We assume the three tests behave independently, which is reasonable for unrelated people. Then

$$
P(\text{none flagged}) = 0.91^3 = 0.753571, \qquad P(\text{at least one flagged}) = 1 - 0.91^3 = 0.246429 .
$$

Even though each individual false-positive rate is only 9%, testing three healthy people raises the chance of at least one false alarm to about 24.6%. False alarms accumulate. (This is the same "at least one" complement trick as in Chapter 1, Section 1.8.)

### The posterior with a base rate

Part (c) supposes that in a particular area 20% of the population has malaria, so the prior is $P(M) = 0.20$. A random person from this area tests positive. What is the chance that this person really has malaria?

> **Worked example 2.3: malaria with a 20% base rate**
>
> Natural frequencies, 1000 people. 200 have malaria and 800 do not.
>
> - Of the 200 sick, $0.94 \times 200 = 188$ test positive and 12 test negative.
> - Of the 800 healthy, $0.09 \times 800 = 72$ test positive and 728 test negative.
>
> | | Positive | Negative | Total |
> |---|---|---|---|
> | Malaria | 188 | 12 | 200 |
> | No malaria | 72 | 728 | 800 |
> | Total | 260 | 740 | 1000 |
>
> The positive column has $188 + 72 = 260$ people, of whom 188 are sick:
>
>
> $P(M \mid +) = \frac{188}{260} = \frac{47}{65} \approx 0.723$.
>
> The same number from the formula: $P(+) = 0.20 \times 0.94 + 0.80 \times 0.09 = 0.188 + 0.072 = 0.260$, and $P(M \mid +) = 0.188/0.260 = 0.723$. In odds form: prior odds $0.20/0.80 = 1/4$, likelihood ratio $0.94/0.09 \approx 10.44$, posterior odds $\approx 2.61$, which is probability $2.61/3.61 \approx 0.723$.

So a positive test raises the chance of malaria from 20% to about 72%. That is a large update. It is also well below the 94% detection rate: nearly 28% of the people who test positive in this area are healthy.

### The rare disease: where the trap closes

Now change only the base rate. In a different population, say only 1% have the disease, and use a better test: it detects 95% of cases ($P(+ \mid M) = 0.95$) and clears 97% of healthy people ($P(- \mid \text{not } M) = 0.97$, so the false-positive rate is 0.03).

> **Worked example 2.4: a good test and a rare disease**
>
> Take 10,000 people. 100 have the disease and 9,900 do not.
>
> - Of the 100 sick, $0.95 \times 100 = 95$ test positive.
> - Of the 9,900 healthy, $0.03 \times 9900 = 297$ test positive.
>
> The positive group has $95 + 297 = 392$ people, of whom 95 are sick:
>
>
> $P(M \mid +) = \frac{95}{392} \approx 0.242$.
>
> A 95%-sensitive, 97%-specific test: and a positive result means only about a 24% chance of disease.

The reason is simple arithmetic. The healthy are so numerous (9,900) that even a small false-positive rate produces more false alarms (297) than the sick produce true detections (95). The figure shows the two populations side by side.

<!-- visual:f2-3 -->

Look at the left grid (malaria, 20%) and the right grid (rare disease, 1%). In each, the dark cells are the people who test positive; the question "what share of the dark cells are sick?" has a very different answer for the two grids, even though the right-hand test is the better test. What changed is the **base rate**, the prior probability of the disease before testing. Ignoring the base rate and reading $P(+ \mid M)$ as if it were $P(M \mid +)$ is called the *base-rate fallacy*.

Try it yourself below. Move the prevalence slider and watch the posterior; then change the error rates and see which has the stronger effect in the rare-disease region.

<!-- visual:i2-2 -->

> **Warning: limits of the model**
>
> These calculations treat the error rates as fixed numbers that apply equally to every person. In reality sensitivity and specificity may depend on the stage of the infection, the sample, or the patient. And "a random person from this area" matters: a patient who walks into a clinic with a fever is not a random person, and their prior probability is higher than the area's base rate. Bayes' rule is exact given its inputs; it cannot repair a prior that does not describe the person in front of you.

## 2.6 Decision trees and folding back

### The real problem

Decisions come in sequences: choose, then see what happens, then choose again. The second choice may depend on what happened in between. If we try to hold all of this in our heads, we confuse "what I choose" with "what chance decides". A **decision tree** separates the two.

### Definition and notation

A decision tree is read from left to right in time order. It has three kinds of parts.

- A **decision node**, drawn as a square, is a point where *you* choose. Each branch leaving it is one of your options.
- A **chance node**, drawn as a circle, is a point where *nature* decides. Each branch leaving it is a possible outcome, labelled with its probability. The probabilities on the branches of one chance node add to 1, and they are conditional on everything that has happened to the left of the node.
- A **leaf** (the right-hand end of a branch) carries a **payoff**: the money you finish with if that path is followed. In this chapter the payoffs are amounts of money, and we compare uncertain options by their **expected monetary value** (EMV), the probability-weighted average of the payoffs:

$$
\text{EMV} = \sum_{i} p_i\,x_i ,
$$

where $x_i$ is the payoff on outcome $i$ and $p_i$ is its probability. This is the expected value of Chapter 1, Section 1.3, applied to a payoff.

### Folding back

The best strategy is found by **folding back** (also called backward induction), working from the right-hand end towards the root:

1. At a leaf, the value is the payoff.
2. At a chance node, the value is the expected value of the values of its branches, weighted by their probabilities.
3. At a decision node, the value is the largest of the values of its branches, and the best option is the branch that achieves it. The other branches are "pruned", often drawn with a double slash.

Why start at the right? A late decision is made only after everything to its left has happened, so the best choice there depends only on where you stand, not on what you planned earlier. Replace each late decision node by the value of its best branch. A chance node to its left then averages these best values, and no other plan for its branches could give a larger average: each branch's value is already as large as it can be, and the choices made in different branches do not affect one another. Once every late decision has been replaced in this way, the earlier decisions are choices between plain numbers. Repeating the step back to the root produces a strategy whose EMV is the largest of all the strategies in the tree.

> **Worked example 2.5: the no-information tree**
>
> Without the phone call, you face one decision with three branches.
>
> - Walk away: payoff \$500,000 for certain.
> - Answer (a): chance node. With probability 0.60 you win \$1,000,000, and with probability 0.40 you win \$32,000. EMV $= 0.60 \times 1{,}000{,}000 + 0.40 \times 32{,}000 = 600{,}000 + 12{,}800 = 612{,}800$.
> - Answer (b): chance node. With probability 0.40 you win \$1,000,000, and with probability 0.60 you win \$32,000. EMV $= 400{,}000 + 19{,}200 = 419{,}200$.
>
> The largest value is \$612,800, from answering (a). Answering beats walking away by \$112,800 in expectation, although it is a gamble and walking away is not.

## 2.7 Phone a friend: solving the whole tree

Now add the phone-call option. After you call, the friend's words are a chance event: "a" with probability 0.56, "b" with probability 0.44 (Section 2.3). After you hear them, you choose again, and what is the probability that the answer is (a) or (b) at that point? It is the posterior of Section 2.4, because the chance node to the right of "friend says a" must carry probabilities that are conditional on what you have heard.

The figure shows the tree with every number.

<!-- visual:f2-2 -->

Read the figure from right to left, as we fold. The tree has two decision nodes after the call, one for each thing the friend might say.

Strictly, the course's rules say that after phoning you must answer. We still draw a walk-away branch after each reply, so that the same tree also covers the variant in which you may walk away after the call (as in the interactive below and Exercise 2.8). Folding back shows that the walk-away branch is never chosen after the call here, so the best strategy and its value are the same under either rule.

> **Worked example 2.6: folding back the phone-a-friend branch**
>
> **Branch "friend says a"** (probability 0.56). The posterior is 6/7 for (a) and 1/7 for (b). The options:
>
> - Answer (a): EMV $= \tfrac67 \times 1{,}000{,}000 + \tfrac17 \times 32{,}000 = (6{,}000{,}000 + 32{,}000)/7 = 861{,}714.29$.
> - Answer (b): EMV $= \tfrac17 \times 1{,}000{,}000 + \tfrac67 \times 32{,}000 = (1{,}000{,}000 + 192{,}000)/7 = 170{,}285.71$.
> - Walk away: \$500,000.
>
> The best option is to answer (a), worth \$861,714.29.
>
> **Branch "friend says b"** (probability 0.44). The posterior is 8/11 for (b) and 3/11 for (a). The options:
>
> - Answer (b): EMV $= \tfrac{8}{11} \times 1{,}000{,}000 + \tfrac{3}{11} \times 32{,}000 = (8{,}000{,}000 + 96{,}000)/11 = 736{,}000$.
> - Answer (a): EMV $= \tfrac{3}{11} \times 1{,}000{,}000 + \tfrac{8}{11} \times 32{,}000 = (3{,}000{,}000 + 256{,}000)/11 = 296{,}000$.
> - Walk away: \$500,000.
>
> The best option is to answer (b), worth \$736,000.
>
> **The chance node for the friend's words.** Its value is the average of the two best values:
>
>
> $0.56 \times 861{,}714.29 + 0.44 \times 736{,}000 = 482{,}560 + 323{,}840 = 806{,}400$.

The phone call is worth \$806,400 in expectation. That beats answering (a) without help (\$612,800) and walking away (\$500,000). The best strategy, in words: **phone your friend and answer whatever your friend says**; in this problem the friend's advice, though imperfect, is strong enough to override your prior lean towards (a) when it says "b", and you never walk away.

### A shortcut with joint probabilities

You can fold back the friend's chance node without ever computing a posterior. Weight each answer's payoffs by the *joint* cells of the table, not by posteriors. For "friend says a" and answer (a), the expected contribution is

$$
0.48 \times 1{,}000{,}000 + 0.08 \times 32{,}000 = 480{,}000 + 2{,}560 = 482{,}560 .
$$

This equals $0.56 \times 861{,}714.29$, the probability of the branch times its conditional value, because $0.56 \times (6/7) = 0.48$ and $0.56 \times (1/7) = 0.08$. Similarly "friend says b" and answer (b) gives $0.32 \times 1{,}000{,}000 + 0.12 \times 32{,}000 = 323{,}840$. The sum, \$806,400, is the same. In general, the EMV of the best strategy that consults a signal is

$$
\text{EMV with the signal} = \sum_{s} \max_{\text{act}} \sum_{\text{state}} P(\text{state and } s)\,u(\text{act}, \text{state}),
$$

where $s$ ranges over the signals and $u$ is the payoff. The posterior is hidden inside the joint probability, which is why the shortcut works.

### An unexpected coincidence

Suppose the prior had been 50% for each answer instead of 60/40. With the friend's reliability unchanged at 80%, the cells are $0.40, 0.10, 0.10, 0.40$, and you would always follow the friend. Then your expected payoff is $0.80 \times 1{,}000{,}000 + 0.20 \times 32{,}000 = 806{,}400$: exactly the same! The reason is that once you follow the friend in every case, you win exactly when the friend is right, and the friend is right with probability 0.80 whatever the prior. The prior affects the posterior and the *reasoning*, but not the *payoff of the follow-the-friend strategy*. It does change the payoff of the no-information strategy, which drops from \$612,800 to \$516,000, so the friend becomes more valuable (Exercise 2.10).

<!-- visual:i2-1 -->

The interactive lets you vary the prior, the friend's reliability and the walk-away amount. Notice three things. First, the best strategy changes at definite thresholds, not gradually. Second, with your 60% prior, a friend who is right only 60% of the time (or less) makes no difference at all (Theorem 2.3). Third, if walking away is allowed after the call, a walk-away amount between \$736,000 and about \$861,714 makes walking away best after "b" but not after "a"; above about \$861,714 walking away wins whatever the friend says, and the call is worth nothing.

## 2.8 The value of imperfect information

The friend's advice raised your expected winnings from \$612,800 to \$806,400. The difference

$$
\text{value of the information} = 806{,}400 - 612{,}800 = 193{,}600
$$

is the most you should be willing to pay for this phone call, measured in expected dollars, if the call were for sale. (It is free in the game show.) More generally, the **expected value of sample information** is

$$
\text{EVSI} = (\text{EMV of the best strategy with the signal}) - (\text{EMV of the best strategy without it}) .
$$

A perfect friend, who always says the true answer, would be worth $1{,}000{,}000$ in expectation and so add $1{,}000{,}000 - 612{,}800 = 387{,}200$. This is the **expected value of perfect information**, an upper bound on what any friend or test can add: no strategy can do better than always knowing the true answer. Your actual friend recovers $193{,}600/387{,}200 = 50\%$ of it.

> **Theorem 2.2 (information never hurts)**
>
> If an observation is free and you may ignore it, then the best EMV with the observation is at least the best EMV without it: $\text{EVSI} \ge 0$.

**Proof.** Fix the best strategy without the signal; call its act $a^\ast$. Using $a^\ast$ whatever the signal says is also a strategy with the signal. Its EMV is the old best value $V_0$: the payoff of $a^\ast$ in each state does not depend on the signal, so its EMV is $\sum_{\text{state}} P(\text{state})\,u(a^\ast, \text{state})$, and adding the joint cells $P(\text{state and } s)$ over the signals $s$ gives back $P(\text{state})$ (the law of total probability, read along a row). The best strategy with the signal is at least as good as any strategy with the signal, so its value $V_1$ satisfies $V_1 \ge V_0$. ∎

The inequality is an equality when $a^\ast$ is still a best act after every possible signal: then the best strategy with the signal can simply play $a^\ast$ throughout, and the signal adds nothing. It is strict when, after some signal that has positive probability, another act is strictly better than $a^\ast$: switching there raises that branch's term and leaves the others unchanged. In short, information is valuable only when it can change what you would do. The next result finds that boundary for the game show.

> **Theorem 2.3 (when does a symmetric friend matter?)**
>
> Suppose the payoffs are \$1,000,000 for a correct answer and \$32,000 for a wrong one, walking away pays \$500,000, the prior is $P(a) = 0.6$, and the friend says the true letter with probability $q$, with $0.5 \le q \le 1$. Answering (a) after hearing "b" is better than answering (b) exactly when $q < 0.6$ (they tie at $q = 0.6$). For $q \le 0.6$ the friend's advice never changes the best answer, so it adds nothing; for $q > 0.6$ it adds a positive amount.

**Proof.** After "b", answer (b) beats answer (a) exactly when its probability of being correct is larger, that is when $P(b \mid \text{says } b) > 1/2$, because the two payoffs are the same for both answers (win or lose amounts do not depend on the letter). By Bayes' rule,

$$
P(b \mid \text{says } b) = \frac{0.4\,q}{0.4\,q + 0.6\,(1 - q)} .
$$

A fraction $x/(x + y)$ with $x > 0$ and $y \ge 0$ exceeds $1/2$ exactly when $x > y$. So this exceeds $1/2$ when $0.4q > 0.6(1 - q)$, that is $0.4q > 0.6 - 0.6q$, that is $q > 0.6$; it equals $1/2$ at $q = 0.6$ and is below $1/2$ for $q < 0.6$.

After "a" the answer (a) is always best. By Theorem 2.1 the posterior odds of (a) are $(0.6/0.4) \times q/(1 - q) \ge 1.5$ when $0.5 \le q < 1$, because $q \ge 1 - q$; and when $q = 1$ the posterior of (a) is 1. Odds of 1.5 are a probability of $1.5/2.5 = 0.6$, so either way $P(a \mid \text{says } a) \ge 0.6 > 1/2$.

Walking away is never best. After either reply the two posteriors add to 1, so the better answer has probability at least $1/2$ of being correct and is worth at least $0.5 \times 1{,}000{,}000 + 0.5 \times 32{,}000 = 516{,}000 > 500{,}000$. Without the call, answering (a) gives \$612,800, which beats walking away.

So for $q \le 0.6$ answering (a) is a best act after either reply. That is the same act as the best act without the call, so by the remark after Theorem 2.2 the friend adds nothing. For $q > 0.6$ the reply "b" has positive probability, $0.6(1 - q) + 0.4q > 0$, and after it answering (b) is strictly better than answering (a). By the same remark, the friend then adds a positive amount. ∎

Numerical check: with $q = 0.8$ the posterior is $0.32/0.44 = 0.727 > 0.5$, and the formula gives $0.4(0.8)/(0.4(0.8) + 0.6(0.2)) = 0.32/0.44$. At $q = 0.6$ it gives $0.24/(0.24 + 0.24) = 0.5$ exactly, a tie, which is the threshold.

> **Key idea: information is worth something only if it can change your mind**
>
> A signal that cannot change your decision is worth nothing, however accurate it looks. Once it can change your decision, its value is the gain from deciding better in the situations where it speaks against your default.

## 2.9 A second decision tree: should we buy a survey?

> **Worked example 2.7: market survey for a product launch**
>
> A company can launch a new product or not. If it launches and the product succeeds, profit is \$300,000; if it launches and the product fails, the loss is \$100,000. Not launching earns \$0. The company believes the chance of success is 40%.
>
> A survey costs \$20,000 and will come back "favourable" or "unfavourable". Past surveys were favourable for 90% of products that went on to succeed, and also (wrongly) for 30% of products that went on to fail.
>
> **Without the survey.** Launching has EMV $0.40 \times 300{,}000 - 0.60 \times 100{,}000 = 120{,}000 - 60{,}000 = 60{,}000$. Not launching has EMV 0. Launch, for \$60,000.
>
> **The joint table.** Success and favourable: $0.40 \times 0.90 = 0.36$. Success and unfavourable: $0.04$. Failure and favourable: $0.60 \times 0.30 = 0.18$. Failure and unfavourable: $0.42$. So $P(\text{favourable}) = 0.36 + 0.18 = 0.54$ and $P(\text{unfavourable}) = 0.46$.
>
> **Posteriors.** $P(\text{success} \mid \text{favourable}) = 0.36/0.54 = 2/3$. $P(\text{success} \mid \text{unfavourable}) = 0.04/0.46 = 2/23 \approx 0.087$.
>
> **Folding back, ignoring the fee.** After "favourable": launching has EMV $\tfrac23 \times 300{,}000 - \tfrac13 \times 100{,}000 = 200{,}000 - 33{,}333.33 = 166{,}666.67$; not launching has 0; launch. After "unfavourable": launching has EMV $\tfrac{2}{23} \times 300{,}000 - \tfrac{21}{23} \times 100{,}000 = (600{,}000 - 2{,}100{,}000)/23 = -65{,}217.39$; not launching has 0; do not launch. The survey node has value $0.54 \times 166{,}666.67 + 0.46 \times 0 = 90{,}000$.
>
> **Compare.** The survey is worth $90{,}000 - 60{,}000 = 30{,}000$ before its fee. After the \$20,000 fee, buying it gives \$70,000 against \$60,000 without it. Buy the survey. The strategy: launch if the survey is favourable, abandon if it is unfavourable. The break-even fee is \$30,000.

Here the value of the information comes entirely from the unfavourable branch, where it lets the company avoid a launch that would lose money in expectation. The favourable branch gives the same action as the default.

## 2.10 Assumptions and limits

- **Probabilities are inputs.** Bayes' rule converts probabilities you supply into probabilities you need. The 60/40 prior in the game show is your own judgement; the 80% reliability is a claim about your friend. If these are wrong, the output is wrong.
- **EMV treats a dollar as a dollar.** Folding back with expected money assumes you care only about the average. A person who treats \$500,000 for certain as much more attractive than a gamble with a slightly higher average is *risk-averse*; EMV does not capture that. In this chapter EMV is the criterion, because that is how the course sets the problem.
- **Conditional independence.** Repeating a test, or counting on several friends, needs the results to be independent *given the true state*. Two tests that fail for the same reason (the same flawed sample) are not independent, and multiplying their likelihood ratios would usually overstate the evidence (Exercise 2.14).
- **The tree must list what you can really do.** A decision tree is only as good as its branches. A friend who might say "I don't know" is a third signal, and the table needs a third column.
- **No cost of time, nor hidden costs.** The survey example subtracts the fee after folding back. That is legitimate because the fee is paid on every path through the survey branch: subtracting the same amount from every leaf lowers every expected value in the branch by that amount and does not change which act is best. Any cost that depends on the outcome (or a risk-averse attitude to the fee) would have to be put into the leaves instead.

## 2.11 Exercises

1. **(Concept)** In the malaria test of Section 2.5 the numbers 0.06, 0.91, 0.94 and 0.20 appear. For each, say which conditional or unconditional probability it is, in the notation $P(\cdot \mid \cdot)$. Then explain in two sentences why 0.94 is not the answer to "this person tested positive; what is the chance they have malaria?".
2. **(Computation)** Of 500 customers, 90 were shown a phone offer and bought, 60 were not shown it and bought, 110 were shown it and did not buy, and 240 were not shown it and did not buy. Find $P(\text{buy})$, $P(\text{buy} \mid \text{shown})$ and $P(\text{shown} \mid \text{buy})$. Are "buy" and "shown" independent?
3. **(Computation)** Rain falls on 30% of days. A forecast says "rain" on 85% of the days that turn out rainy and on 20% of the days that stay dry. Build the joint table, find $P(\text{forecast says rain})$, and find $P(\text{rain} \mid \text{forecast says rain})$.
4. **(Computation)** In Exercise 3, find $P(\text{forecast says no rain})$ and $P(\text{rain} \mid \text{forecast says no rain})$. Does a "no rain" forecast make rain less likely than the 30% prior? By how much?
5. **(Computation)** A disease affects 1% of a population. A test detects it in 95% of the sick and clears 97% of the healthy. A person tests positive. What is the probability of disease? Compare with Worked example 2.4 and say what, if anything, has changed.
6. **(Computation)** (a) Five healthy people take a test with a 97% correct-negative rate; assume independence. What is the probability that at least one of them tests positive? (b) What is the smallest number $n$ of healthy people for which the probability of at least one positive exceeds 50%?
7. **(Proof)** Let $S$ be a state and $E$ a signal with $0 < P(S) < 1$ and $P(E) > 0$. Prove that if $P(E \mid S) = P(E \mid \text{not } S)$, then $P(S \mid E) = P(S)$: a signal that is equally likely under both states is useless. Illustrate with the game-show friend when $q = 0.5$.
8. **(Computation)** In the game show, change the walk-away amount to \$750,000 and leave everything else unchanged. Fold back the tree with the walk-away option available after the friend speaks (a change to the course's rules, under which you must answer after calling). What is the best strategy and its EMV? What is the value of the friend's information now?
9. **(Computation)** Suppose the friend is right with probability $q = 0.7$ (both letters), other data as in the course. (a) Compute $P(\text{says } a)$, both posteriors, and the best strategy's EMV. (b) Check the case $q = 0.6$ against Theorem 2.3.
10. **(Computation and concept)** Suppose the prior were 50% for each letter and the friend is right with probability 0.8. Find the EMV of phoning and following the friend, the EMV of the best strategy without a call, and the value of the information. Explain why the EMV of phoning is the same as in the 60/40 case.
11. **(Application)** An outdoor event earns \$10,000 if it stays dry and loses \$4,000 if it rains; moving indoors earns \$3,000 whatever the weather. Use the forecast of Exercises 3 and 4 and decide: with no forecast, and with the forecast. Give the strategy and the value of the forecast.
12. **(Computation)** A test misses 10% of infected people and correctly clears 95% of uninfected people. (a) The probability that an infected person tests positive? (b) Three uninfected people are tested: the probability that at least one tests positive? (c) In a region where 4% are infected, a random person tests positive. What is the probability of infection?
13. **(Computation and concept)** For the malaria test of Section 2.5 ($P(+ \mid M) = 0.94$, $P(+ \mid \text{not } M) = 0.09$), find the prevalence at which a positive result means exactly a 50% chance of malaria. What does a lower prevalence imply?
14. **(Application)** In the 20%-prevalence setting of Worked example 2.3, a person has two independent positive tests (independent given their true status). What is the probability of malaria? State the assumption that makes your answer valid, and describe a realistic way it could fail.
15. **(Proof)** In the game show with prior $P(a) = \pi$ for $\tfrac12 \le \pi < 1$ and a friend who is right with probability $q \ge \tfrac12$ for both letters, prove that the friend changes the best answer after "b" exactly when $q > \pi$. For $\pi = 0.75$, evaluate the posterior at $q = 0.7$ and $q = 0.8$.
16. **(Concept)** True or false, with a reason. (a) $P(A \mid B) = P(B \mid A)$ whenever $P(A) = P(B)$. (b) A test with 99% sensitivity means that a positive result gives a 99% chance of disease. (c) At a decision node, folding back takes the probability-weighted average of the branch values. (d) A free, optional signal can lower the best achievable EMV.

### Solutions

> **Solution 2.1**
>
> 0.06 is $P(- \mid M)$, the false-negative rate. 0.91 is $P(- \mid \text{not } M)$, the correct-negative rate. 0.94 is $P(+ \mid M) = 1 - 0.06$, the probability of detection. 0.20 is $P(M)$, the prevalence, an unconditional probability (the prior).
>
> 0.94 describes what the test does to a person who *has* malaria. The question starts from a positive result and asks about the person's health, which is $P(M \mid +)$, a different conditional that also depends on the prevalence and the false-positive rate. It equals $0.188/0.260 = 0.723$.

> **Solution 2.2**
>
> $P(\text{buy}) = (90 + 60)/500 = 0.30$. Shown: $90 + 110 = 200$ customers, so $P(\text{buy} \mid \text{shown}) = 90/200 = 0.45$. Buyers: 150, so $P(\text{shown} \mid \text{buy}) = 90/150 = 0.60$. These three numbers are all different, and the last two answer different questions.
>
> Independence would need $P(\text{buy} \mid \text{shown}) = P(\text{buy})$. Here $0.45 \ne 0.30$, so they are not independent: being shown the offer goes with a higher buying rate.

> **Solution 2.3**
>
> Cells: rain and "rain" forecast $0.30 \times 0.85 = 0.255$; rain and "no rain" forecast $0.045$; dry and "rain" forecast $0.70 \times 0.20 = 0.14$; dry and "no rain" forecast $0.56$. These add to 1.
>
> $P(\text{forecast says rain}) = 0.255 + 0.14 = 0.395$.
>
> $P(\text{rain} \mid \text{forecast says rain}) = 0.255/0.395 = 51/79 \approx 0.646$.

> **Solution 2.4**
>
> $P(\text{forecast says no rain}) = 0.045 + 0.56 = 0.605$ (also $1 - 0.395$). Then $P(\text{rain} \mid \text{no rain forecast}) = 0.045/0.605 = 9/121 \approx 0.074$.
>
> The prior was 0.30, so a "no rain" forecast cuts the chance of rain by about 0.226, to about 7.4%. A "rain" forecast raised it from 30% to 64.6%.

> **Solution 2.5**
>
> $P(+) = 0.01 \times 0.95 + 0.99 \times 0.03 = 0.0095 + 0.0297 = 0.0392$. Then $P(\text{disease} \mid +) = 0.0095/0.0392 = 95/392 \approx 0.242$.
>
> This is the same as Worked example 2.4 (it is the same data); the calculation per 10,000 people, 95 sick positives among 392 positives, gives the same ratio. Nothing has changed: working with proportions or with people-counts gives one answer.

> **Solution 2.6**
>
> (a) $P(\text{none positive}) = 0.97^5 = 0.858734$, so $P(\text{at least one}) = 1 - 0.858734 = 0.141266$, about 14.1%.
>
> (b) We need $1 - 0.97^n > 0.5$, that is $0.97^n < 0.5$. Taking logarithms, $n \ln 0.97 < \ln 0.5$, and since $\ln 0.97 < 0$ dividing flips the inequality: $n > \ln 0.5/\ln 0.97 \approx 22.76$. Check: $0.97^{22} = 0.5117$ (still above 0.5) and $0.97^{23} = 0.4963$. So $n = 23$.

> **Solution 2.7**
>
> Write $c = P(E \mid S) = P(E \mid \text{not } S)$. By the law of total probability, $P(E) = P(E \mid S)P(S) + P(E \mid \text{not } S)P(\text{not } S) = c\,P(S) + c\,(1 - P(S)) = c$. Bayes' rule then gives $P(S \mid E) = P(S)\,c/c = P(S)$ (we need $c = P(E) > 0$, which holds by assumption).
>
> For the friend with $q = 0.5$: $P(\text{says } a \mid a) = 0.5 = P(\text{says } a \mid b)$. Then $P(\text{says } a) = 0.5$ and $P(a \mid \text{says } a) = 0.6 \times 0.5/0.5 = 0.6$, the prior.

> **Solution 2.8**
>
> After "a" (probability 0.56): answer (a) is worth \$861,714.29, answer (b) \$170,285.71, walking \$750,000. Best: answer (a), \$861,714.29. After "b" (probability 0.44): answer (b) is worth \$736,000, answer (a) \$296,000, walking \$750,000. Best: walk away, \$750,000.
>
> EMV $= 0.56 \times 861{,}714.29 + 0.44 \times 750{,}000 = 482{,}560 + 330{,}000 = 812{,}560$.
>
> Strategy: phone; answer (a) if the friend says "a"; walk away if the friend says "b". Without the call the best option is now to walk away (\$750,000 beats \$612,800), so the value of the information is $812{,}560 - 750{,}000 = 62{,}560$.
>
> Under the course's rule (you must answer after calling), phoning is worth $0.56 \times 861{,}714.29 + 0.44 \times 736{,}000 = 806{,}400$, still more than \$750,000, so phoning remains best but the call adds only $806{,}400 - 750{,}000 = 56{,}400$. The option to walk away after a "b" is itself worth \$6,160.

> **Solution 2.9**
>
> (a) $P(\text{says } a) = 0.6 \times 0.7 + 0.4 \times 0.3 = 0.54$, $P(\text{says } b) = 0.46$. Posteriors after "a": $P(a \mid \text{says } a) = 0.42/0.54 = 7/9$, $P(b \mid \text{says } a) = 2/9$. After "b": $P(b \mid \text{says } b) = 0.28/0.46 = 14/23$, $P(a \mid \text{says } b) = 9/23$.
>
> After "a": answer (a) is worth $\tfrac79 \times 1{,}000{,}000 + \tfrac29 \times 32{,}000 = 7{,}064{,}000/9 = 784{,}888.89$. After "b": answer (b) is worth $\tfrac{14}{23} \times 1{,}000{,}000 + \tfrac{9}{23} \times 32{,}000 = 14{,}288{,}000/23 = 621{,}217.39$. Both exceed walking away (\$500,000) and the opposite answers (answer (a) after "b" is worth $\tfrac{9}{23} \times 1{,}000{,}000 + \tfrac{14}{23} \times 32{,}000 = 9{,}448{,}000/23 = 410{,}782.61$). EMV $= 0.54 \times 784{,}888.89 + 0.46 \times 621{,}217.39 = 423{,}840 + 285{,}760 = 709{,}600$. Strategy: phone and follow the friend. Value of the information: $709{,}600 - 612{,}800 = 96{,}800$.
>
> (b) For $q = 0.6$ the cells are $0.36, 0.24, 0.16, 0.24$ (answer a and says a, answer a and says b, answer b and says a, answer b and says b). After "b" the posterior of (b) is $0.24/0.48 = 0.5$, a tie, so answering (a) is as good as answering (b). Using the joint-probability shortcut of Section 2.7, each contributes $0.24 \times 1{,}000{,}000 + 0.24 \times 32{,}000 = 247{,}680$ (that is, $P(\text{says } b) = 0.48$ times the conditional value \$516,000). After "a", answer (a) contributes $0.36 \times 1{,}000{,}000 + 0.16 \times 32{,}000 = 365{,}120$. Total $365{,}120 + 247{,}680 = 612{,}800$, exactly the no-information value, as Theorem 2.3 says.

> **Solution 2.10**
>
> Cells with prior 0.5 and $q = 0.8$: 0.40, 0.10, 0.10, 0.40. After either word the posterior of the stated letter is $0.40/0.50 = 0.8$, so you follow the friend. EMV $= 0.8 \times 1{,}000{,}000 + 0.2 \times 32{,}000 = 806{,}400$. Without a call: answering either letter gives $0.5 \times 1{,}000{,}000 + 0.5 \times 32{,}000 = 516{,}000$, more than walking away. Value of the information $806{,}400 - 516{,}000 = 290{,}400$.
>
> The EMV of phoning is the same as in the 60/40 case because, when you always follow the friend, you win exactly when the friend is right. The friend is right with probability $0.8$ whatever the prior, since $0.6 \times 0.8 + 0.4 \times 0.8 = 0.8$. The prior changes only what you could do without the friend.

> **Solution 2.11**
>
> No forecast: outdoors $0.70 \times 10{,}000 - 0.30 \times 4{,}000 = 7{,}000 - 1{,}200 = 5{,}800$; indoors 3,000. Choose outdoors, \$5,800.
>
> With the forecast ($P(\text{rain forecast}) = 0.395$, $P(\text{rain} \mid \text{rain forecast}) = 51/79$): outdoors $\tfrac{28}{79} \times 10{,}000 - \tfrac{51}{79} \times 4{,}000 = 76{,}000/79 = 962.03$, indoors 3,000, so go indoors. After "no rain" ($0.605$; $P(\text{rain}) = 9/121$): outdoors $\tfrac{112}{121} \times 10{,}000 - \tfrac{9}{121} \times 4{,}000 = 1{,}084{,}000/121 = 8{,}958.68$, indoors 3,000, so stay outdoors.
>
> EMV $= 0.395 \times 3{,}000 + 0.605 \times 8{,}958.68 = 1{,}185 + 5{,}420 = 6{,}605$. Strategy: move indoors if rain is forecast, otherwise stay outdoors. The forecast is worth $6{,}605 - 5{,}800 = 805$.

> **Solution 2.12**
>
> (a) $1 - 0.10 = 0.90$. (b) The correct-negative rate is 0.95, so $P(\text{at least one positive}) = 1 - 0.95^3 = 1 - 0.857375 = 0.142625$. (c) $P(+) = 0.04 \times 0.90 + 0.96 \times 0.05 = 0.036 + 0.048 = 0.084$, and $P(\text{infected} \mid +) = 0.036/0.084 = 3/7 \approx 0.429$.

> **Solution 2.13**
>
> A posterior of 50% means posterior odds 1. By Theorem 2.1, prior odds $\times\ 0.94/0.09 = 1$, so prior odds $= 0.09/0.94 = 9/94$. Prevalence $p$ satisfies $p/(1 - p) = 9/94$, so $94p = 9 - 9p$ and $p = 9/103 \approx 0.0874$.
>
> Check: with $p = 9/103$, $P(+) = (9 \times 0.94 + 94 \times 0.09)/103 = 16.92/103$ and $P(M \cap +) = 8.46/103$, ratio 0.5 ✓. Below 8.7% prevalence, a positive test means that the person is *more likely healthy than sick*.

> **Solution 2.14**
>
> Likelihood ratio for one positive: $0.94/0.09 = 94/9$. Two independent positives multiply: $(94/9)^2 = 8836/81$. Prior odds $1/4$. Posterior odds $= 8836/324 = 2209/81 \approx 27.27$. Probability $= 2209/(2209 + 81) = 2209/2290 \approx 0.9646$.
>
> Assumption: the two results are independent *given the person's status*, so that the probability of two positives is the product of the single-test probabilities. It fails if both tests share a weakness, such as the same blood sample contaminated, or a cross-reacting infection that gives false positives in the same patient both times. Then the second positive carries less new information, and 96.5% would be too high.

> **Solution 2.15**
>
> After "b", answer (b) beats answer (a) iff $P(b \mid \text{says } b) > 1/2$ (equal payoffs for right or wrong, either letter). $P(b \mid \text{says } b) = (1 - \pi)q/\big((1 - \pi)q + \pi(1 - q)\big)$. It exceeds $1/2$ iff $(1 - \pi)q > \pi(1 - q)$, i.e. $q - \pi q > \pi - \pi q$, i.e. $q > \pi$. After "a" the posterior of (a) is at least $\pi \ge 1/2$ whenever $q \ge 1/2$: by Theorem 2.1 its posterior odds are the prior odds $\pi/(1 - \pi)$ times $q/(1 - q) \ge 1$ (and the posterior is 1 if $q = 1$), so the odds, and hence the probability, cannot fall. So (a) stays best after "a", and the no-call best answer is (a) because $\pi \ge 1/2$. This agrees with Theorem 2.3 at $\pi = 0.6$.
>
> For $\pi = 0.75$: $q = 0.7$ gives $0.25 \times 0.7/(0.25 \times 0.7 + 0.75 \times 0.3) = 0.175/0.400 = 0.4375 < 0.5$, so the friend's "b" does not move you off (a). $q = 0.8$ gives $0.20/(0.20 + 0.15) = 4/7 \approx 0.571 > 0.5$.

> **Solution 2.16**
>
> (a) True (given $P(B) > 0$ and $P(A) > 0$): $P(A \mid B) = P(A \cap B)/P(B)$ and $P(B \mid A) = P(A \cap B)/P(A)$ have the same numerator, so they are equal when $P(A) = P(B)$. (The converse needs $P(A \cap B) > 0$: if $A$ and $B$ cannot happen together, both conditionals are 0 whatever $P(A)$ and $P(B)$ are.) (b) False: 99% is $P(+ \mid M)$; the chance of disease given a positive also depends on the base rate and the false-positive rate (Worked example 2.4). (c) False: at a *decision* node you take the *largest* branch value; averaging is for *chance* nodes. (d) False: Theorem 2.2; you can always ignore the signal.

## 2.12 Summary

Conditional probability restricts attention to the outcomes in which a condition holds and rescales: $P(A \mid B) = P(A \text{ and } B)/P(B)$. Building a joint table from a prior and a likelihood, adding a column gives the evidence probability (the law of total probability), and dividing a cell by its column total gives the posterior (Bayes' rule). A decision tree has square decision nodes and round chance nodes; folding back takes expectations at chance nodes and maxima at decision nodes, giving the best strategy.

- $P(A \text{ and } B) = P(B)\,P(A \mid B)$; $P(E) = \sum_i P(S_i)\,P(E \mid S_i)$; $P(S \mid E) = P(S)\,P(E \mid S)/P(E)$.
- Posterior odds = prior odds $\times$ likelihood ratio.
- Do not swap $P(+ \mid M)$ and $P(M \mid +)$; the base rate matters, and a rare condition produces mostly false alarms even from a good test.
- "At least one" is $1 -$ P(none); under independence, P(none) is a product such as $0.91^3$.
- Game show (course data): prior 60/40, friend 80%: $P(\text{says } a) = 0.56$, $P(b \mid \text{says } b) = 8/11$, best strategy is phone and follow the friend, EMV \$806,400, against \$612,800 for the best no-help answer and \$500,000 for walking away.
- Information is worth something only if it can change a decision, and is never worth less than zero when free.
- Malaria data (course): $P(+ \mid M) = 0.94$; three healthy people give a $1 - 0.91^3 = 0.2464$ chance of at least one positive; with 20% prevalence a positive gives $47/65 \approx 0.723$.

## Sources

- MIT OpenCourseWare, 15.060 Data, Models, and Decisions, Fall 2014. Course page: [15.060 on MIT OpenCourseWare](https://ocw.mit.edu/courses/15-060-data-models-and-decisions-fall-2014/)
- 15.060 Homework 1 (Problem Set 1), Question 4 (game show: walk away, answer, phone a friend; probability table, posterior, decision tree) and Question 5 (malaria test: detection probability, at least one positive among three, posterior with 20% prevalence). The setting and the data of Sections 2.1, 2.3 to 2.8 and the course-data parts of 2.5 are the course's; worked examples 2.1, 2.4 and 2.7 use original numbers. Exercises 2.8, 2.9, 2.12 and 2.13 are adapted from Problem Set 1 with changed numbers or settings.
- 15.060 lecture summaries page (decision analysis session and the session on conditional probabilities and Bayes' rule), for the course's statement that probability tables are used in place of a Bayes' formula.
- Beyond the course (author-created, clearly marked): the odds form and proof in Section 2.4, Theorems 2.2 and 2.3, the joint-probability shortcut in Section 2.7, the survey example in Section 2.9, and Exercises 2.2 to 2.7, 2.10, 2.11, 2.14, 2.15 and 2.16.
