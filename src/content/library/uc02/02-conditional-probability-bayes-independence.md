## 2.1 Learning from partial information

A radar operator watches a screen. Most of the time nothing is in the sky. Occasionally a plane flies overhead, and then the radar usually, but not always, registers a blip. Sometimes it also registers a blip when there is no plane at all, because of a flock of birds or atmospheric noise. A blip has just appeared. How worried should the operator be?

Notice what is going on. The operator already holds a probability model of the world: how often planes appear, how reliable the radar is. Then a piece of *partial information* arrives (something registered) and the operator must revise the numbers. Nothing in Chapter 1 told us how to revise a probability law when we learn that some event has occurred. This chapter does that, and the three tools it produces drive most of applied probability:

- the **multiplication rule**, which computes the probability of a long chain of events by multiplying probabilities along a tree;
- the **total probability theorem**, which computes the probability of an event by splitting the world into scenarios;
- **Bayes' rule**, which reverses the direction of conditioning: from "how likely is this symptom given this disease?" to "how likely is this disease given this symptom?".

The chapter follows Lectures 2 and 3 of MIT 6.041SC (Tsitsiklis). The second half studies the opposite situation: when does information about one event tell us *nothing* about another? That property, **independence**, is what lets us break complicated systems into small independent pieces, and it is subtler than it looks. We will see that it is not the same as "unrelated", not the same as "disjoint", and that it can appear or disappear when we condition on further information.

Throughout, $\Omega$ is the sample space, an *event* is a subset of $\Omega$, and $P$ is a probability law satisfying the axioms of Chapter 1: $P(A)\ge 0$, $P(\Omega)=1$, and $P(A\cup B)=P(A)+P(B)$ for disjoint $A$ and $B$ (and the same for countably many disjoint events). Complement is written $A^c$, intersection $A\cap B$.

## 2.2 Conditional probability

### The real problem

You roll two fair six-sided dice and a friend, who can see them, says "the total is at most 4". Before the remark, the chance of doubles was $6/36 = 1/6$. After it, many outcomes are ruled out, and the chance of doubles should change. By how much? And what is the general rule?

### Intuition: the new universe

Once we are told that event $B$ has occurred, every outcome outside $B$ is impossible. In Tsitsiklis's words, $B$ becomes our new universe. Inside that smaller universe, the outcomes keep their *relative* sizes: if one outcome was twice as likely as another before, it still is. But their probabilities must be rescaled so that the new universe has total probability 1. That rescaling is dividing by $P(B)$.

The analogy is a map that you crop. Cropping removes land, and you then zoom in so the cropped region fills the page. The analogy breaks in one respect: a probability model is not a physical object being rescaled, and "zooming" is purely our new state of knowledge. Another observer who has not heard the remark keeps the old probabilities, and both are right about their own information.

### Definition

> **Definition 2.1 (conditional probability)**
>
> Let $B$ be an event with $P(B)>0$. For any event $A$, the conditional probability of $A$ given $B$ is $P(A\mid B)=\dfrac{P(A\cap B)}{P(B)}$. If $P(B)=0$, the quantity $P(A\mid B)$ is not defined.

Read $P(A\mid B)$ as "the probability of $A$, given that $B$ occurred". The vertical bar means "given". The numerator $P(A\cap B)$ is the part of the new universe in which $A$ also happens; the denominator is the size of the new universe.

Two immediate consequences. First, $P(A\mid B)$ depends on $A$ only through $A\cap B$, so outcomes of $A$ outside $B$ are irrelevant. Second, when $\Omega$ is finite and all outcomes are equally likely, the probabilities are ratios of counts and

$$
P(A\mid B)=\frac{|A\cap B|/|\Omega|}{|B|/|\Omega|}=\frac{|A\cap B|}{|B|}.
$$

So conditioning on $B$ means: restrict the list of outcomes to $B$, and count again.

### A new probability law, not just a formula

The most useful way to think about $P(\cdot\mid B)$ is as a complete probability law of its own, living on the reduced sample space $B$.

> **Theorem 2.1 (conditional probabilities form a probability law)**
>
> If $P(B)>0$, then $Q(A)=P(A\mid B)$ satisfies the three axioms: $Q(A)\ge 0$, $Q(\Omega)=1$, and $Q(A_1\cup A_2)=Q(A_1)+Q(A_2)$ whenever $A_1\cap A_2=\varnothing$.

**Proof.** Non-negativity: $P(A\cap B)\ge 0$ and $P(B)>0$, so the quotient is non-negative. Normalisation: $\Omega\cap B=B$, so $Q(\Omega)=P(B)/P(B)=1$. Additivity: if $A_1$ and $A_2$ are disjoint, then so are $A_1\cap B$ and $A_2\cap B$, and $(A_1\cup A_2)\cap B=(A_1\cap B)\cup(A_2\cap B)$. By additivity of $P$,

$$
Q(A_1\cup A_2)=\frac{P(A_1\cap B)+P(A_2\cap B)}{P(B)}=Q(A_1)+Q(A_2).
$$

The same argument works for countably many disjoint events. ∎

The consequence is that *every* rule from Chapter 1 holds with a bar and a "given $B$" attached. For example $P(A^c\mid B)=1-P(A\mid B)$, and $P(A_1\cup A_2\mid B)=P(A_1\mid B)+P(A_2\mid B)-P(A_1\cap A_2\mid B)$. We will use this freely.

### Worked example: a die roll

> **Worked example 2.1: two four-sided dice**
>
> Roll a fair four-sided die twice. Let $X$ be the first roll, $Y$ the second, and $M=\max(X,Y)$. All $16$ pairs $(X,Y)$ are equally likely. Let $B$ be the event $\min(X,Y)=2$ (the setting of the Lecture 2 slide).
>
> The pairs in $B$ are $(2,2)$, $(2,3)$, $(2,4)$, $(3,2)$ and $(4,2)$, so $P(B)=5/16$ and the new universe has $5$ equally likely outcomes. Now read off the conditional law of $M$ by counting inside $B$.
>
> $M=1$: no pair in $B$ has maximum $1$ (a minimum of $2$ forces the maximum to be at least $2$), so $P(M=1\mid B)=0$.
>
> $M=2$: only $(2,2)$, so $P(M=2\mid B)=1/5$.
>
> $M=3$: the pairs $(2,3)$ and $(3,2)$, so $P(M=3\mid B)=2/5$.
>
> $M=4$: the pairs $(2,4)$ and $(4,2)$, so $P(M=4\mid B)=2/5$.
>
> Check: $0+1/5+2/5+2/5=1$, as it must be for a probability law. Before conditioning, $P(M=4)=7/16$, which is a noticeably different number from $2/5$.

The figure shows the same calculation for the two six-sided dice of our opening question. Each square is an outcome. The shaded region is the event $B$ ("sum at most 4") and the outlined squares are the doubles that lie inside it. Notice that you count only inside the shaded region.

<!-- visual:f2-1 -->

For the opening question, $B$ contains the six outcomes $(1,1),(1,2),(1,3),(2,1),(2,2),(3,1)$, and two of them, $(1,1)$ and $(2,2)$, are doubles. So $P(\text{doubles}\mid B)=2/6=1/3$, up from $1/6$. The remark "the total is at most 4" made doubles twice as likely, because the total can only be small if both dice are small, and small dice are more often equal.

### A warning: P(A|B) is not P(B|A)

The two conditional probabilities answer different questions and are usually different. For the dice, $P(\text{sum}\le 4\mid\text{doubles})=2/6=1/3$ happens to equal $P(\text{doubles}\mid\text{sum}\le4)=2/6$, but only because both events happen to contain six outcomes. In general $P(A\mid B)=P(A\cap B)/P(B)$ and $P(B\mid A)=P(A\cap B)/P(A)$ have the same numerator and different denominators. In the radar example of the next section we will have $P(\text{blip}\mid\text{plane})=0.99$ yet $P(\text{plane}\mid\text{blip})\approx0.34$. Confusing the two is one of the most common errors in reasoning about probability, and Bayes' rule (Section 2.5) is the cure.

### Another example: Alice's coin claim

A coin lands heads with probability $p$ on each toss, $0<p\le 1$, and it is tossed twice, the tosses being independent in the informal sense that the outcome of one does not influence the other (Section 2.7 makes this precise). Alice says that two heads is at least as likely if we know the *first toss is heads* than if we know *at least one toss is heads* (Recitation 2, problem 1). Is she right?

Let $A=\{HH\}$, $B_1=\{\text{first toss is heads}\}=\{HH,HT\}$ and $B_2=\{\text{at least one head}\}=\{HH,HT,TH\}$. Then $P(A)=p^2$, $P(B_1)=p$ and $P(B_2)=1-(1-p)^2=p(2-p)$. Since $A\subset B_1$ and $A\subset B_2$,

$$
P(A\mid B_1)=\frac{p^2}{p}=p,\qquad P(A\mid B_2)=\frac{p^2}{p(2-p)}=\frac{p}{2-p}.
$$

Because $2-p\ge1$, we get $p/(2-p)\le p$, with equality only when $p=1$. Alice is right for every bias. For a fair coin the two numbers are $1/2$ and $1/3$. The reason generalises: $B_1\subset B_2$, so conditioning on the larger set $B_2$ dilutes the weight of $A$. In general, if $A\subset B_1\subset B_2$ then $P(A\mid B_1)=P(A)/P(B_1)\ge P(A)/P(B_2)=P(A\mid B_2)$. The result did not need any particular value of $p$, which is why the recitation stresses that the bias of the coin is irrelevant to the conclusion.

## 2.3 The multiplication rule and sequential models

### The real problem

Often a probability model is described in stages: first this happens with some probability, then, given that, the next thing happens with some other probability, and so on. We want the probability that a whole chain of things happen. Rearranging the definition of conditional probability gives the answer directly.

### Two events

If $P(B)>0$, Definition 2.1 says $P(A\cap B)=P(B)\,P(A\mid B)$. If $P(A)>0$ we may exchange the roles of the two events. Hence

$$
P(A\cap B)=P(A)\,P(B\mid A)=P(B)\,P(A\mid B).
$$

In words: the chance that both happen is the chance that the first happens, times the chance that the second happens once the first has.

### Three events and a proof

> **Theorem 2.2 (multiplication rule)**
>
> If $P(A\cap B)>0$, then $P(A\cap B\cap C)=P(A)\,P(B\mid A)\,P(C\mid A\cap B)$. More generally, if $P(A_1\cap\cdots\cap A_{n-1})>0$, then $P(A_1\cap\cdots\cap A_n)=P(A_1)\,P(A_2\mid A_1)\,P(A_3\mid A_1\cap A_2)\cdots P(A_n\mid A_1\cap\cdots\cap A_{n-1})$.

**Proof.** Put parentheses: $A\cap B\cap C=(A\cap B)\cap C$, and treat $A\cap B$ as a single event. By the two-event rule, $P((A\cap B)\cap C)=P(A\cap B)\,P(C\mid A\cap B)$. Apply the two-event rule once more to $P(A\cap B)=P(A)\,P(B\mid A)$. Multiply the pieces together. (As Tsitsiklis says, the composite conditioning event is "just an event".) For $n$ events, the same step applied $n-1$ times, or induction on $n$, gives the formula; the positivity assumption guarantees every conditioning event has positive probability, since $A_1\cap\cdots\cap A_k\supset A_1\cap\cdots\cap A_{n-1}$ for $k\le n-1$. ∎

### Trees

The multiplication rule is a recipe for a **tree**. Each level of the tree is one stage of the experiment. Each branch is labelled with the conditional probability of that branch *given everything that led to it*, and the probability of a complete path is the product of the labels along it. The leaves of the tree are the outcomes of the sequential model, and the probabilities of all leaves add to 1 because at every node the probabilities of the outgoing branches add to 1.

> **Worked example 2.2: the radar, part 1**
>
> Let $A$ be "an airplane is flying above" and $B$ "something registers on the radar screen". The model of Lecture 2 has $P(A)=0.05$, $P(B\mid A)=0.99$ (so $P(B^c\mid A)=0.01$), and $P(B\mid A^c)=0.10$ (so $P(B^c\mid A^c)=0.90$). With $P(A^c)=0.95$ the four leaves of the tree are:
>
> $P(A\cap B)=0.05\times0.99=0.0495$ (plane, blip: a correct detection),
>
> $P(A\cap B^c)=0.05\times0.01=0.0005$ (plane, no blip: a miss),
>
> $P(A^c\cap B)=0.95\times0.10=0.095$ (no plane, blip: a false alarm),
>
> $P(A^c\cap B^c)=0.95\times0.90=0.855$ (no plane, no blip).
>
> Check: $0.0495+0.0005+0.095+0.855=1$.

The figure draws this tree. Branch labels are conditional probabilities; the number at the end of each path is the product of the labels along it. Look at how small the first leaf is compared with the third: the radar is very reliable when a plane is present (0.99), but planes themselves are rare (0.05), and a false-alarm chance of 0.10 applied to a big population of empty skies produces nearly twice as many blips as real planes do.

<!-- visual:f2-2 -->

### A three-stage example: coin tosses

Toss a coin with $P(H)=p$ three times, with the tosses independent. Each toss appears as a level in a tree with branches $p$ (for $H$) and $1-p$ (for $T$), so, for instance, $P(THT)=(1-p)\,p\,(1-p)=p(1-p)^2$. "Exactly one head" is the event $\{HTT,THT,TTH\}$, and each of its three outcomes has probability $p(1-p)^2$, so $P(\text{one head})=3p(1-p)^2$. Now ask: given that exactly one head occurred, what is the probability that it was the first toss?

$$
P(\text{first is }H\mid\text{one head})=\frac{P(HTT)}{P(\text{one head})}=\frac{p(1-p)^2}{3p(1-p)^2}=\frac13.
$$

The answer does not depend on $p$, and it matches intuition: the single head is equally likely to sit in any of the three positions. (Check with $p=1/2$: $(1/8)/(3/8)=1/3$.)

### Sampling without replacement

The multiplication rule is also how one counts "without replacement". Draw three cards from a standard 52-card deck, one after another. What is the chance that all three are hearts? Let $A_i$ be "card $i$ is a heart". Then $P(A_1)=13/52$. Given $A_1$, $12$ hearts remain among $51$ cards, so $P(A_2\mid A_1)=12/51$. Given $A_1\cap A_2$, there are $11$ hearts among $50$ cards, so $P(A_3\mid A_1\cap A_2)=11/50$. Thus

$$
P(A_1\cap A_2\cap A_3)=\frac{13}{52}\cdot\frac{12}{51}\cdot\frac{11}{50}=\frac{1716}{132600}=\frac{11}{850}\approx0.0129.
$$

Notice that the conditional probabilities *change* from stage to stage, because the earlier draws changed the deck. That is exactly the situation in which the multiplication rule is needed, and it is also the situation in which events are not independent (Section 2.7).

## 2.4 The total probability theorem

### The real problem

How likely is it that the radar registers something? We know how likely a blip is *in each scenario* (plane or no plane) and how likely each scenario is. The answer must combine them. This is "divide and conquer": split the world into cases you can handle, solve each, and add up.

### Partitions

A **partition** of the sample space is a collection of events $A_1,\dots,A_n$ that are *disjoint* (no two can happen together) and *exhaustive* (their union is $\Omega$, so one of them must happen). Think of the $A_i$ as scenarios: "nothing in the air", "an airplane", "a flock of geese". Exactly one scenario is true.

> **Theorem 2.3 (total probability theorem)**
>
> Let $A_1,\dots,A_n$ be a partition of $\Omega$ with $P(A_i)>0$ for every $i$. Then for every event $B$, $P(B)=\sum_{i=1}^{n}P(A_i)\,P(B\mid A_i)$.

**Proof.** Because the $A_i$ cover $\Omega$, we can write $B=B\cap\Omega=(B\cap A_1)\cup\cdots\cup(B\cap A_n)$. The sets $B\cap A_i$ are disjoint, because the $A_i$ are. By additivity, $P(B)=\sum_i P(B\cap A_i)$. By the multiplication rule, each term is $P(B\cap A_i)=P(A_i)\,P(B\mid A_i)$. ∎

The statement is also true for a partition into a countably infinite sequence of events; the proof is identical but uses countable additivity. (Tsitsiklis notes this in Lecture 2 in answer to a student's question.)

### Why it is a weighted average

The numbers $P(A_1),\dots,P(A_n)$ are non-negative and add to $1$, because $A_1,\dots,A_n$ is a partition. So the formula says that $P(B)$ is a *weighted average* of the conditional probabilities $P(B\mid A_i)$, each weighted by how likely its scenario is. Two sanity checks follow at once. First, $P(B)$ must lie between the smallest and largest $P(B\mid A_i)$. Second, if all scenarios are equally likely, $P(B)$ is the plain average of the $P(B\mid A_i)$. If all $P(B\mid A_i)$ are the same number $c$, then $P(B)=c$ whatever the weights: learning the scenario would not change the chance of $B$, a situation we shall call independence in Section 2.7.

> **Worked example 2.3: the radar, part 2 (total probability)**
>
> With the partition $\{A,A^c\}$ from Example 2.2, the event $B$ ("blip") is the union of the two leaves $A\cap B$ and $A^c\cap B$:
>
> $P(B)=P(A)P(B\mid A)+P(A^c)P(B\mid A^c)=0.05\times0.99+0.95\times0.10=0.0495+0.095=0.1445.$
>
> So the radar registers something on about $14.5\%$ of occasions, and about two thirds of those blips ($0.095$ out of $0.1445$, about $66\%$) are false alarms. That already hints at the answer to the operator's question.

<!-- visual:i2-1 -->

The interactive above lets you change the prior probability of a plane and the two conditional probabilities, and shows the tree totals and the reversed probability that we derive in the next section. Try making planes rarer (0.01) and watch how the share of false alarms among blips grows even though the radar itself did not change.

### Another example: a mixture of opponents

You enter a chess tournament. Half the players are of "type 1" and you beat them with probability $0.3$; a quarter are type 2 (probability $0.4$); a quarter are type 3 (probability $0.5$). Facing a randomly chosen opponent, $P(\text{win})=0.5\times0.3+0.25\times0.4+0.25\times0.5=0.15+0.10+0.125=0.375$ (Recitation 2, problem 3). This is a weighted average of $0.3$, $0.4$ and $0.5$, and indeed $0.375$ lies between them, closer to $0.3$ because type-1 opponents carry the largest weight.

## 2.5 Bayes' rule

### The real problem

The radar model is a *causal* model. It states how likely the effect (a blip) is, given each cause (a plane, or no plane). But the operator sees the effect and needs to reason backwards to the cause. A doctor knows how often a disease produces a positive test and needs to know how often a positive test means disease. A spam filter knows how often spam contains the word "prize" and needs to know how likely a message containing "prize" is to be spam. In every case we are given $P(B\mid A_i)$ and want $P(A_i\mid B)$. Reversing the order of conditioning is Bayes' rule.

### Derivation

Start from the definition of conditional probability, then use the multiplication rule on the numerator and the total probability theorem on the denominator:

$$
P(A_i\mid B)=\frac{P(A_i\cap B)}{P(B)}=\frac{P(A_i)\,P(B\mid A_i)}{P(B)}=\frac{P(A_i)\,P(B\mid A_i)}{\sum_{j=1}^{n}P(A_j)\,P(B\mid A_j)}.
$$

> **Theorem 2.4 (Bayes' rule)**
>
> Let $A_1,\dots,A_n$ be a partition of $\Omega$ with $P(A_i)>0$ for all $i$, and let $B$ be an event with $P(B)>0$. Then $P(A_i\mid B)=\dfrac{P(A_i)\,P(B\mid A_i)}{\sum_{j}P(A_j)\,P(B\mid A_j)}$.

### Vocabulary

The probabilities $P(A_i)$ are the **prior probabilities**: our initial beliefs about the scenarios *before* we see the evidence. The numbers $P(B\mid A_i)$ describe the measuring device or the causal mechanism and are called the **likelihoods** of the evidence $B$ under each scenario. The results $P(A_i\mid B)$ are the **posterior probabilities**: the revised beliefs after observing that $B$ occurred. Bayes' rule is the machine that turns priors and likelihoods into posteriors. The denominator is the same for every $i$; it is the total probability of the evidence and only normalises the posteriors so that they add to 1. The rule is named for Thomas Bayes, an eighteenth-century British minister. Tsitsiklis points out that it addresses a basic question, how to learn systematically from experience, and calls it the foundation of almost all inference from partial observations.

> **Worked example 2.4: the radar, part 3 (Bayes' rule)**
>
> Given that the radar registered something, how likely is it that a plane is present? With the numbers of Example 2.2 and the total probability $P(B)=0.1445$ from Example 2.3,
>
> $P(A\mid B)=\dfrac{P(A)P(B\mid A)}{P(B)}=\dfrac{0.0495}{0.1445}=\dfrac{99}{289}\approx0.3426.$
>
> The prior probability of a plane was $5\%$; after the blip, it is about $34\%$ (the lecture rounds this to 34%). The blip is strong evidence, because it raised the probability almost seven-fold, yet it is far from certain: false alarms, though individually unlikely, come from a much larger pool.
>
> The same machine works for the opposite observation. If the screen is blank, $P(A\mid B^c)=\dfrac{0.05\times0.01}{0.05\times0.01+0.95\times0.90}=\dfrac{0.0005}{0.8555}=\dfrac{1}{1711}\approx0.0006$.

A numerical sanity check by "natural frequencies": picture $20{,}000$ radar sweeps. In $5\%$ of them, $1{,}000$ sweeps, a plane is present, and the radar registers a blip in $990$ of those. In the other $19{,}000$ sweeps there is no plane, but a false blip appears in $10\%$, namely $1{,}900$. All told $990+1{,}900=2{,}890$ sweeps produce a blip, and the plane was really there in $990$ of them: $990/2890=99/289$. This is the same calculation as Bayes' rule with the probabilities replaced by counts, and it is often the easiest way to check your intuition.

### Base rates: a medical test

> **Worked example 2.5: a screening test (author-created numbers)**
>
> A disease affects $1\%$ of a population. A test is positive for $90\%$ of the people who have the disease (the sensitivity) and for $8\%$ of the people who do not (the false-positive rate). Let $D$ be "has the disease" and $T$ "test is positive". Then $P(D)=0.01$, $P(T\mid D)=0.90$, $P(T\mid D^c)=0.08$.
>
> Total probability: $P(T)=0.01\times0.90+0.99\times0.08=0.009+0.0792=0.0882$.
>
> Bayes: $P(D\mid T)=\dfrac{0.009}{0.0882}=\dfrac{5}{49}\approx0.102$.
>
> In a group of $10{,}000$ people, $100$ are sick and $90$ of them test positive; $9{,}900$ are healthy and $792$ of them also test positive. Of the $882$ positives, only $90$, about one in ten, are sick. A test that is right $90\%$ of the time when disease is present can still leave a positive result at about $10\%$ chance of disease, because the disease is rare.

This is the same structure as the radar: a rare cause and a fairly good detector. People who read "the test is 90% accurate" and conclude "I am 90% likely to be ill" have confused $P(T\mid D)$ with $P(D\mid T)$, the warning of Section 2.2. The missing ingredient is the prior probability, the *base rate*. Section 2.8 shows what happens to the posterior when the test is repeated.

The interactive uses the same formulas. Read its numbers as the radar of Example 2.4 by default (prior $0.05$, likelihoods $0.99$ and $0.10$). Set the prior to $0.01$, the true-positive rate to $0.90$ and the false-positive rate to $0.08$ to reproduce Example 2.5.

### Assumptions and limits

Bayes' rule is a theorem, so it never "fails", but it is only as good as its inputs. The prior is part of the model: two people with different priors reach different posteriors from the same evidence, and no theorem tells you which prior is right. The likelihoods $P(B\mid A_i)$ must describe the situation in which the evidence was actually collected. If the "blip" were only reported when an operator chose to look, the relevant probabilities would be different. And the partition must be genuinely exhaustive: scenarios you forgot to include take probability that the rule silently redistributes among the ones you did include.

## 2.6 Monty Hall and the king's sibling: stating the assumptions

Two famous puzzles show that conditioning problems are decided by the *rules of the game*, not by the numbers one sees.

### The Monty Hall problem

A prize is equally likely to be behind any of three closed doors. You point to one door. A friend who knows where the prize is opens one of the other two doors, always choosing an empty one. You may now stay with your door or switch to the remaining closed door. Which is better? (Recitation 2, problem 4, and the Monty Hall recitation video.)

**A quick argument.** Staying wins exactly when your first guess was right, which has probability $1/3$. Switching wins exactly when your first guess was wrong, because then the friend is forced to open the only other empty door and the remaining door hides the prize. That has probability $2/3$. Switching is twice as good.

**A conditioning argument.** Let door $i$ hide the prize with probability $1/3$ each, and suppose you point to door $1$. If the prize is behind door $1$, the friend may open door $2$ or $3$; say he opens door $2$ with some probability $p$ and door $3$ with probability $1-p$. If the prize is behind door $2$ he *must* open door $3$ (probability $1$), and if it is behind door $3$ he must open door $2$. The tree has three first-level branches ($1/3$ each) and the leaves:

$P(\text{prize }1,\ \text{opens }2)=\tfrac13 p$, $P(\text{prize }1,\ \text{opens }3)=\tfrac13(1-p)$, $P(\text{prize }2,\ \text{opens }3)=\tfrac13$, $P(\text{prize }3,\ \text{opens }2)=\tfrac13$.

Suppose he opens door $2$. By Bayes' rule,

$$
P(\text{prize }3\mid\text{opens }2)=\frac{1/3}{\tfrac13 p+\tfrac13}=\frac{1}{1+p},\qquad P(\text{prize }1\mid\text{opens }2)=\frac{p}{1+p}.
$$

For $p=1/2$ these are $2/3$ and $1/3$, agreeing with the quick argument. Notice that the answer does depend on how the friend chooses when he has a choice: if $p=1$ and he opens door $2$, then your door has probability $1/2$ (when $p=1$, $p/(1+p)=1/2$), whereas if $p=0$ and he opens door $2$, the prize is certainly behind door $3$.

**The mixed strategy.** The recitation also analyses the strategy "point to door $1$; do not switch if door $2$ is opened; switch if door $3$ is opened". It wins when the prize is behind door $1$ and door $2$ is opened (probability $\tfrac13p$) or when the prize is behind door $2$ and door $3$ is opened (probability $\tfrac13$). So

$$
P(\text{win})=\frac{p+1}{3}\in\Big[\frac13,\frac23\Big].
$$

It is never better than always switching ($2/3$) and never worse than always staying ($1/3$), for every $p\in[0,1]$.

A third way to see why the answer is not $1/2$: with a thousand doors, where you pick one and your friend opens $998$ empty ones, the one door left closed has probability $999/1000$ of hiding the prize. The friend's act is not random: the $999$ doors you did not pick held probability $999/1000$ together, and his deliberate opening of $998$ empty ones pushes all of that onto the single door he leaves shut. The assumptions that matter are, explicitly: the prize is uniform, the friend always opens a *different* door from yours, he always avoids the prize, and he always opens some door. Exercise 7 shows that if he opens a random door and merely happens to avoid the prize, the answer is $1/2$.

### The king's sibling

Lecture 3 ends with another puzzle. A royal family has two children, and boys take precedence, so there is a king exactly when at least one child is a boy. Given that there is a king, what is the probability that the king's sibling is a girl?

Assume each child is a boy or a girl with probability $1/2$, independently. The four outcomes $BB,BG,GB,GG$ (older child first) are equally likely. "There is a king" removes $GG$, leaving three equally likely outcomes. In two of them, $BG$ and $GB$, the sibling is a girl, so the probability is $2/3$, not $1/2$. The tempting argument "the sibling is an independent child, so $1/2$" ignores that "there is a king" is information about the *pair*.

Tsitsiklis then undercuts his own answer. It depends on a hidden assumption about how the family came to have exactly two children. If the parents instead had children until the first boy and then stopped, then given that they have two children, the first was a girl, and the sibling is a girl with probability $1$. The lesson, in the lecturer's words, is that one must be careful with loosely worded problems and decide exactly what is being assumed before computing.

## 2.7 Independence of two events

### The real problem

Sometimes learning that $A$ occurred should not change your belief about $B$ at all. If you toss a coin now and another tomorrow, the first result tells you nothing about the second. We need a precise form of "tells nothing", and we need it to behave well in edge cases.

### From intuition to definition

The intuitive definition is $P(B\mid A)=P(B)$: the occurrence of $A$ provides no information about $B$. By the multiplication rule $P(A\cap B)=P(A)\,P(B\mid A)$, this means $P(A\cap B)=P(A)\,P(B)$. The conditional version has a drawback: it requires $P(A)>0$ to make sense. The product version does not, so it is the definition.

> **Definition 2.2 (independence of two events)**
>
> Events $A$ and $B$ are **independent** if $P(A\cap B)=P(A)\,P(B)$.

Properties, all immediate from the definition:

- The definition is symmetric in $A$ and $B$.
- If $P(A)>0$, independence is equivalent to $P(B\mid A)=P(B)$; if $P(B)>0$, it is equivalent to $P(A\mid B)=P(A)$.
- It applies even when some probability is $0$. If $P(A)=0$, then $A\cap B\subset A$ gives $P(A\cap B)=0=P(A)P(B)$, so an event of probability $0$ is independent of every event. The same holds for any event $A$ with $P(A)=1$: then $P(A^c)=0$, so $P(A^c\cap B)=0$ and $P(A\cap B)=P(B)-P(A^c\cap B)=P(B)=P(A)P(B)$. (For $A=\Omega$ this is simply $P(\Omega\cap B)=P(B)$.) This is harder to reconcile with the intuition, but it is a harmless consequence of the definition.

Independence is something to *check* with the definition or to *argue* from the physical set-up. When two events are determined by unrelated physical mechanisms (two coins, two experiments in different places, noise sources that do not interact), we model them as independent. Occasionally independence also appears through a numerical accident, as the next example shows.

> **Worked example 2.6: independence is a numerical statement**
>
> Roll two fair dice. Let $A$ be "the first die shows $3$", $B$ be "the sum is $7$", and $B'$ be "the sum is $8$". Then $P(A)=1/6$; $P(B)=6/36=1/6$; $P(A\cap B)=P(\{(3,4)\})=1/36=P(A)P(B)$. So $A$ and $B$ **are** independent, even though the sum obviously depends on the first die: whatever the first die shows, exactly one value of the second die makes the sum $7$. In contrast $P(B')=5/36$ and $P(A\cap B')=P(\{(3,5)\})=1/36$, while $P(A)P(B')=5/216$. So $A$ and $B'$ are not independent: given a $3$ on the first die, the probability of sum $8$ is $1/6$, higher than $5/36$.

### Independence is not disjointness

If $A$ and $B$ are disjoint and both have positive probability, then $P(A\cap B)=0\ne P(A)P(B)$, so they are *not* independent. Indeed, if $A$ occurs, we are certain that $B$ did not, which is as strong a piece of information as one can have. Tsitsiklis calls such events "as dependent as Siamese twins". A Venn diagram with two separate regions suggests "unrelated", but separate is the opposite of independent.

> **Theorem 2.5 (what independence excludes)**
>
> (a) Two disjoint events are independent only if at least one of them has probability $0$. (b) If $A\subset B$, then $A$ and $B$ are independent only if $P(A)=0$ or $P(B)=1$. (c) An event $A$ is independent of itself only if $P(A)=0$ or $P(A)=1$.

**Proof.** (a) $0=P(A\cap B)=P(A)P(B)$ forces one factor to be $0$. (b) If $A\subset B$ then $A\cap B=A$, so independence means $P(A)=P(A)P(B)$, that is $P(A)\,(1-P(B))=0$. (c) Take $B=A$ in the definition: $P(A)=P(A)^2$, so $P(A)\in\{0,1\}$. ∎

(b) matches intuition: if $A\subset B$ and $B$ is not certain, then learning $A$ occurred makes $B$ certain, which changes our beliefs about $B$.

### The area picture

Draw the unit square, with probability equal to area. Let $A$ be a vertical strip of width $P(A)$, spanning the full height, and $B$ a horizontal strip of height $P(B)$, spanning the full width. They cross in a rectangle of area $P(A)P(B)$, so $A$ and $B$ are independent. Learning that you are inside $A$ keeps the *fraction* of $A$ occupied by $B$ equal to $P(B)$. Compare with two disjoint blobs that do not touch: the overlap has area $0$.

<!-- visual:f2-3 -->

The left panel shows independent events as crossing strips, with the fraction of $A$ inside $B$ the same as the fraction of the whole square inside $B$. The right panel shows disjoint events, where that fraction drops to zero: maximal dependence.

### Complements

If $A$ and $B$ are independent, so are $A$ and $B^c$ (and likewise $A^c$ with $B$, and $A^c$ with $B^c$). Proof: $A$ is the disjoint union of $A\cap B$ and $A\cap B^c$, so

$$
P(A\cap B^c)=P(A)-P(A\cap B)=P(A)-P(A)P(B)=P(A)\,\big(1-P(B)\big)=P(A)\,P(B^c).
$$

Applying this twice gives the other cases. It matches intuition: if knowing $A$ tells you nothing about whether $B$ happens, it tells you nothing about whether $B$ fails to happen.

### Independence of experiments

When we say the two tosses of a coin are independent we mean that *every* event about the first toss is independent of *every* event about the second. For coin tosses with $P(H)=p$, this is why a path of $n$ tosses containing $k$ heads has probability $p^{k}(1-p)^{n-k}$ and why, in the three-toss tree of Section 2.3, the branch probabilities do not depend on the history: the probability of heads on the second toss is $p$ whether the first toss was heads or tails.

## 2.8 Conditional independence

### The real problem

Independence is a property of a probability law. Conditioning on an event $C$ gives a *new* probability law, $P(\cdot\mid C)$, by Theorem 2.1. So we can ask whether $A$ and $B$ are independent in that new law. The answer may differ from the answer in the old one, and the difference is where most of the traps lie.

### Definition

> **Definition 2.3 (conditional independence)**
>
> Let $P(C)>0$. Events $A$ and $B$ are **conditionally independent given $C$** if $P(A\cap B\mid C)=P(A\mid C)\,P(B\mid C)$. This is exactly independence under the probability law $P(\cdot\mid C)$.

If additionally $P(B\cap C)>0$, the definition is equivalent to $P(A\mid B\cap C)=P(A\mid C)$: once we know $C$, learning $B$ adds nothing about $A$. (To see it, write $P(A\cap B\mid C)=P(A\mid B\cap C)\,P(B\mid C)$ by the multiplication rule applied inside the law $P(\cdot\mid C)$, and cancel $P(B\mid C)$.)

### Independence does not imply conditional independence

> **Worked example 2.7: two fair tosses, told that they differ**
>
> Toss a fair coin twice, outcomes $HH,HT,TH,TT$ equally likely. Let $H_1$ be "first toss heads", $H_2$ "second toss heads", and $D$ "the two tosses differ" (Recitation 3, problem 1).
>
> Unconditionally, $P(H_1)=P(H_2)=1/2$ and $P(H_1\cap H_2)=1/4$, so $H_1$ and $H_2$ are independent.
>
> Given $D$ (which has probability $1/2$ and consists of $HT$ and $TH$): $P(H_1\mid D)=1/2$, $P(H_2\mid D)=1/2$, but $P(H_1\cap H_2\mid D)=0$ since $HH\notin D$. Since $0\ne\tfrac14$, the events are **not** conditionally independent given $D$. Indeed once we know the tosses differ, the first toss determines the second.

### Conditional independence does not imply independence

> **Worked example 2.8: two unfair coins**
>
> You have two coins. Coin $A$ has $P(H)=0.9$, coin $B$ has $P(H)=0.1$. You pick one of them with probability $1/2$ each, without looking, and toss it repeatedly. Given which coin it is, the tosses are independent. We ask whether the tosses are independent when the coin is unknown.
>
> Total probability: $P(\text{toss }1=H)=\tfrac12(0.9)+\tfrac12(0.1)=0.5$, and likewise for toss $2$. The probability of two heads is
>
> $P(HH)=\tfrac12(0.9)^2+\tfrac12(0.1)^2=\tfrac12(0.81+0.01)=0.41.$
>
> If the tosses were independent we would get $0.5\times0.5=0.25$. They are not. The first toss carries information about *which coin we hold*, and that information changes the odds for the second: $P(\text{toss }2=H\mid\text{toss }1=H)=0.41/0.5=0.82$.
>
> The effect grows with evidence. Writing $a=0.9$ and $b=0.1$, after $10$ heads in a row, $P(\text{toss }11=H\mid\text{first }10\text{ heads})=\dfrac{a^{11}+b^{11}}{a^{10}+b^{10}}\approx0.9000$, whereas unconditionally $P(\text{toss }11=H)=0.5$. After $10$ heads you are almost sure that the coin is $A$.

The interactive lets you set the two bias values, the prior on coin $A$, and a sequence of observed tosses; it reports the posterior probability of coin $A$ and the probability that the next toss is heads, both for the unknown-coin model and for the coin-known model.

<!-- visual:i2-2 -->

Notice the two probabilities side by side. For the known coin, the next-toss probability never moves from $0.9$ (or $0.1$), however many heads you see: that is conditional independence in action. For the unknown coin, it moves with the evidence: that is the failure of unconditional independence. The mechanism, "the first observations are evidence about a hidden cause that also governs the later ones", underlies much of statistics, since repeated measurements are usually independent only *given* the unknown parameter.

### Conditioning on the cause: repeated medical tests

Return to Example 2.5. Suppose that, given the disease status, successive tests are independent: $P(T_1\cap T_2\mid D)=P(T_1\mid D)P(T_2\mid D)$ and the same given $D^c$. This is conditional independence given $D$ (the test errors do not depend on each other once the true status is fixed), which is *not* the same as the two test results being independent. They are not: a first positive makes disease more likely and so makes a second positive more likely. After two positives, with the numbers of Example 2.5, the numerator is $0.01\times0.90^2=0.0081$ and the denominator is $0.0081+0.99\times0.08^2=0.0081+0.006336=0.014436$, so $P(D\mid T_1\cap T_2)\approx0.561$. A second positive moved the posterior from about $10\%$ to about $56\%$. (This assumes the errors really are independent given the status. Exercise 8 explores a similar case, and a real test may fail that assumption if the same biological quirk causes both false positives.)

> **Key idea: conditioning can create or destroy independence**
>
> Independence and conditional independence are different properties, and neither implies the other. Always say which probability law (conditional on what) you are using.

## 2.9 Independence of a collection of events

### The real problem

A reliable system may have dozens of components; a sample may contain thousands of coin tosses. We need independence for *many* events at once, and a definition that captures the intuition: information about some of the events tells us nothing about the probabilities of the remaining ones. Pairing events off two at a time turns out not to be enough.

### Definition

> **Definition 2.4 (independence of $n$ events)**
>
> Events $A_1,\dots,A_n$ are **independent** if for every subcollection of distinct indices $i,j,\dots,q$ chosen from $\{1,\dots,n\}$, $P(A_i\cap A_j\cap\cdots\cap A_q)=P(A_i)\,P(A_j)\cdots P(A_q)$. They are **pairwise independent** if this holds only for subcollections of size two.

For three events $A,B,C$ there are four conditions: $P(A\cap B)=P(A)P(B)$, $P(A\cap C)=P(A)P(C)$, $P(B\cap C)=P(B)P(C)$ and $P(A\cap B\cap C)=P(A)P(B)P(C)$. In general there are $2^n-n-1$ conditions (all subsets of size at least two). The intuitive reading is this: knowing anything about some of the events (for instance that $A_5$ occurred and $A_6$ did not) leaves unchanged the probability of any event built from the others, as in $P\big(A_1\cap(A_2^c\cup A_3)\mid A_5\cap A_6^c\big)=P\big(A_1\cap(A_2^c\cup A_3)\big)$ (Lecture 3 slide).

### Pairwise independence is not enough

> **Worked example 2.9: pairwise independent, not independent**
>
> Toss a fair coin twice. Let $A$ be "first toss heads", $B$ "second toss heads" and $C$ "the two tosses give the same result" (the Lecture 3 example).
>
> $P(A)=P(B)=P(C)=1/2$, since $C=\{HH,TT\}$. $P(A\cap B)=P(\{HH\})=1/4$, $P(A\cap C)=P(\{HH\})=1/4$ and $P(B\cap C)=P(\{HH\})=1/4$. Each equals $\tfrac12\cdot\tfrac12$, so the three events are pairwise independent. Knowing $A$ alone says nothing about $C$: given a head on the first toss, the second toss matches with probability $1/2$.
>
> But $P(A\cap B\cap C)=P(\{HH\})=1/4$, whereas $P(A)P(B)P(C)=1/8$. The triple condition fails, so $A,B,C$ are **not independent**. Indeed $P(C\mid A\cap B)=1$: two heads together force the tosses to agree.

The figure shows the four equally likely outcomes with the three events marked.

<!-- visual:f2-4 -->

Read the figure as follows. Each event covers two of the four squares, so each has probability $1/2$. Any two events share exactly one square, which is why every pair multiplies correctly. But all three events share the same single square $HH$, which has probability $1/4$, not the $1/8$ that independence would require. The lesson: "any two tell me nothing" does not mean "two together tell me nothing".

### Useful consequences

The independence of a whole collection is what one needs to compute with it, and the following results are the ones used in practice (Problem Set 2, problem 5).

**Complements.** If $A_1,\dots,A_n$ are independent, they remain independent when any of them is replaced by its complement. *Proof for one replacement.* Replace $A_1$ by $A_1^c$ and take any subcollection $S$ containing index $1$. Let $E=\bigcap_{i\in S\setminus\{1\}}A_i$, so $P(E)=\prod_{i\in S\setminus\{1\}}P(A_i)$ by independence. Then $P(E\cap A_1^c)=P(E)-P(E\cap A_1)=P(E)-P(A_1)P(E)=(1-P(A_1))\,P(E)=P(A_1^c)\prod_{i\in S\setminus\{1\}}P(A_i)$. Subcollections not containing $1$ are unchanged. Repeating the argument for each index in turn gives the claim. ∎

**Unions.** If $A,B,C$ are independent then $A$ and $B\cup C$ are independent. Indeed $P(B\cup C)=P(B)+P(C)-P(B)P(C)$ and, by distributivity and independence,

$$
P\big(A\cap(B\cup C)\big)=P(A\cap B)+P(A\cap C)-P(A\cap B\cap C)=P(A)\big[P(B)+P(C)-P(B)P(C)\big]=P(A)\,P(B\cup C).
$$

More generally, events built from *disjoint* subcollections of an independent family are independent of each other.

**The probability of at least one.** For independent $A_1,\dots,A_n$, the complements are independent, so

$$
P(A_1\cup\cdots\cup A_n)=1-P(A_1^c\cap\cdots\cap A_n^c)=1-\prod_{i=1}^{n}\big(1-P(A_i)\big).
$$

This is the formula behind "the chance that at least one of $n$ independent attempts succeeds". For example, with five independent attempts, each succeeding with probability $0.2$, the chance of at least one success is $1-0.8^5=0.67232$, not $5\times0.2=1$. The shortcut "add the probabilities" is only an upper bound.

## 2.10 Models built from independence and conditioning

This section applies the whole chapter to four problems from the course's tutorials and recitations. In each, notice the two steps: *model* (what is independent of what, what is conditional on what), then *calculate* (multiply along paths, add over scenarios, divide for the posterior).

### Network reliability: series and parallel

(Tutorial: Network Reliability; Tutorial 1, problem 2.) Components are "good" with probability $p$, independently. A system is operational if there is a path of good components from point $A$ to point $B$. Only two building blocks are needed.

**Series.** For $k$ components in a line, a path exists only if all are good, so by independence $P(\text{works})=p^k$.

**Parallel.** For $k$ components side by side, the system works unless all fail. By independence of the complements, $P(\text{works})=1-(1-p)^k$.

Independence extends to disjoint groups of components: the group between two points is independent of the group between the next two points. So a complicated network is reduced block by block, each block either a series or a parallel combination of earlier blocks.

> **Worked example 2.10: a small network with $p=0.9$ (author-created numbers)**
>
> Consider a system in three stages in series: one single component; then two parallel branches, each branch being two components in series; then two components in parallel.
>
> Stage 1: $0.9$.
>
> Stage 2: each branch works with probability $0.9\times0.9=0.81$. The two branches are independent, so the stage works with probability $1-(1-0.81)^2=1-0.0361=0.9639$.
>
> Stage 3: $1-(1-0.9)^2=1-0.01=0.99$.
>
> The stages involve disjoint sets of components, hence are independent, and all three must work: $P(\text{system works})=0.9\times0.9639\times0.99=0.8588349$.

The figure shows the network with each stage's reliability. Observe that stage $1$, a single component, is the weakest link: redundancy in the later stages cannot compensate for it, because a series system is no more reliable than its weakest block.

<!-- visual:f2-5 -->

### Communication over a noisy channel

(Recitation 3, problem 3, and the Noisy Channel recitation.) A transmitter sends a binary symbol, $0$ with probability $p$ and $1$ with probability $1-p$. The channel flips a transmitted $0$ with probability $\varepsilon_0$ and a transmitted $1$ with probability $\varepsilon_1$, independently for different symbols. The receiver wants to infer what was sent. This is exactly the shape of Bayes' rule: causes are the sent symbols, effects are the received ones.

> **Worked example 2.11: repetition code (author-created numbers)**
>
> Take $p=1/2$ and a symmetric channel with $\varepsilon_0=\varepsilon_1=\varepsilon=0.1$. To protect a symbol, send it three times, and decode by majority vote.
>
> A transmitted $0$ is sent as $000$. The majority decoder is right if at most one of the three symbols is flipped. By independence of the flips, the chance of no flip is $0.9^3=0.729$, and the chance of exactly one flip is $3\times0.1\times0.9^2=0.243$ (three places for the flip). So $P(\text{correct})=0.729+0.243=0.972$. A single unprotected symbol would be correct with probability $0.9$.
>
> Now suppose the receiver sees $101$. What is the probability that $000$ was sent? The likelihood of seeing $101$ if $000$ was sent is $0.1\times0.9\times0.1=0.009$ (first and third symbols flipped, middle one not). If $111$ was sent, the likelihood is $0.9\times0.1\times0.9=0.081$ (only the middle flipped). By Bayes' rule with equal priors,
>
> $P(000\mid101)=\dfrac{0.5\times0.009}{0.5\times0.009+0.5\times0.081}=\dfrac{0.009}{0.090}=0.1.$
>
> The majority rule's verdict "decode as $1$" is therefore right with probability $0.9$ here. The channel's independence is what let us multiply per-symbol probabilities, and Bayes' rule turned the *likelihood of the received string* into a statement about the *sent string*.

### A random walker

(Recitation: A Random Walker; Recitation 3, problem 2.) A walker on a long rope takes each step forward with probability $p$ and backward with probability $1-p$, independently of earlier steps. After two steps he is back at the start only if one step was forward and one backward, in either order: $2p(1-p)$. After three steps he is exactly one step ahead if two steps were forward and one backward, in any of three orders ($FFB$, $FBF$, $BFF$), each with probability $p^2(1-p)$, so $P(\text{one ahead after 3})=3p^2(1-p)$. Now condition: given that he is one step ahead after three steps, what is the probability that the first step was forward? The outcomes consistent with the conditioning are $FFB$, $FBF$, $BFF$, equally likely, and the first step is forward in two of them. So the answer is $2/3$, for every value of $p$: independence makes the ordering of steps irrelevant once the number of forward steps is fixed, so the answer reduces to counting.

### A sequential model with a decision rule: the chess championship

(Tutorial: A Chess Tournament Problem; Tutorial 1, problem 3.) Bo and Ci play a two-game match. If one of them wins both games, he plays a second round against the champion Al, which is also a two-game match, except that if Al wins the first game of the second round no more games are played. Al keeps the title unless a second round is required and the challenger wins both its games. Games are independent, with $P(\text{Bo beats Ci})=0.6$, $P(\text{Al beats Bo})=0.5$ and $P(\text{Al beats Ci})=0.7$.

> **Worked example 2.12: the championship**
>
> First round: Bo wins both games with probability $0.6^2=0.36$, Ci wins both with probability $0.4^2=0.16$. A second round is required exactly in these two disjoint cases: $0.36+0.16=0.52$.
>
> Al retains the title if the second round is not needed ($1-0.52=0.48$), or if Bo is the challenger and does not win both games against Al ($0.36\times(1-0.5^2)=0.36\times0.75=0.27$), or if Ci is the challenger and does not win both ($0.16\times(1-0.3^2)=0.16\times0.91=0.1456$). By total probability, $P(\text{Al retains})=0.48+0.27+0.1456=0.8956$.
>
> Given that the second round is required, the surviving challenger is Bo with probability $0.36/0.52=9/13\approx0.692$, and Al retains with probability $(0.27+0.1456)/0.52=0.4156/0.52\approx0.799$.
>
> Finally, suppose the second round turned out to have comprised only one game, so Al won its first game. Who won the first round? By Bayes' rule on the two disjoint scenarios, $P(\text{Bo}\cap\text{one game})=0.36\times0.5=0.18$ and $P(\text{Ci}\cap\text{one game})=0.16\times0.7=0.112$, hence $P(\text{Bo}\mid\text{one game})=0.18/(0.18+0.112)=45/73\approx0.616$. Learning that the second round was short makes Bo less likely than before ($0.692$), because Bo is the tougher opponent for Al: Al wins a game against Bo with probability only $0.5$, against Ci with probability $0.7$. A quick Al win is therefore more typical when the challenger is Ci.

This example uses three tools in one problem: the *multiplication rule* to get leaf probabilities, *total probability* to combine scenarios, and *Bayes' rule* to reverse the conditioning. As the tutorial concludes, once the tree is drawn correctly the arithmetic is routine.

## 2.11 Exercises

1. **(Computation)** Two fair six-sided dice are rolled, all $36$ outcomes equally likely. (a) Given that at least one die shows an even number, what is the probability that the sum is $8$? (b) Given that the two dice show different numbers, what is the probability that at least one die shows a $6$?
2. **(Concept)** A fair coin is tossed three times. Compute $P(HHH\mid\text{the first toss is }H)$, $P(HHH\mid\text{the first two tosses are }H)$ and $P(HHH\mid\text{at least one toss is }H)$, and put them in increasing order. Explain in one sentence why the order is what it is. (Adapted from Recitation 2, problem 1.)
3. **(Computation)** In a game, $50\%$ of your opponents are beginners (you win against them with probability $0.8$), $30\%$ are intermediate ($0.5$) and $20\%$ are experts ($0.2$). You play one randomly chosen opponent. (a) What is the probability that you win? (b) Given that you win, what is the probability that the opponent was a beginner? (c) Given that you lose, what is the probability that the opponent was an expert? (Adapted from Recitation 2, problem 3.)
4. **(Application)** Victor carries an umbrella depending on a forecast. When the forecast says "rain" it actually rains with probability $0.8$; when it says "no rain", it rains with probability $0.1$. In fall and winter the forecast says "rain" on $70\%$ of days; in spring and summer, on $20\%$ of days. One day it rained and Victor had missed the forecast. What is the probability that the forecast had said "rain" if it was winter? If it was summer? Explain why the two answers differ. (Adapted from Problem Set 2, problem 1(a).)
5. **(Computation)** A shop has $20$ old widgets, of which $3$ are defective, and $60$ new widgets, of which $3$ are defective. A fair coin decides whether a customer is sold two old widgets or two new ones, drawn at random without replacement. (a) What is the probability that both widgets sold are defective? (b) Given that both are defective, what is the probability that they were old? (Adapted from Problem Set 2, problem 3, with smaller numbers.)
6. **(Application)** Oscar's dog is lost in forest $A$ (prior probability $0.4$) or forest $B$ ($0.6$). If the dog is in the forest where Oscar searches for a day, he finds it that day with probability $0.25$ in $A$ and $0.15$ in $B$. (a) Where should he look on day one to maximise the chance of finding the dog? (b) Given that he looked in $A$ on day one and did not find the dog, what is the probability that the dog is in $A$? (c) If he flips a fair coin to choose the forest on day one and finds the dog, what is the probability that he looked in $A$? (d) Oscar decides to look in $A$ on both days. If the dog is alive and not found on day one, it dies that night with probability $1/3$. What is the probability that he finds a live dog for the first time on day two? (Adapted from Problem Set 2, problem 4.)
7. **(Concept)** Monty Hall with a careless host. You point to door $1$. The host does not know where the prize is: he opens door $2$ or door $3$ with probability $1/2$ each, regardless of where the prize is, and may reveal it. Door $2$ is opened and turns out to be empty. What is the probability that the prize is behind door $1$, and what is it for door $3$? Compare with the case in which the host knows where the prize is, and say what made the difference.
8. **(Computation)** A disease has prevalence $0.5\%$. A test has sensitivity $0.99$ and false-positive rate $0.02$. (a) What is the probability of disease given one positive test? (b) Suppose a second, independent repetition of the test (errors independent given the true status) is also positive; what is the probability of disease given both positives? (c) Show that the two test results are *not* independent unconditionally by computing $P(T_2\mid T_1)$ and $P(T_2)$.
9. **(Proof)** (a) Let $A$ and $B$ be independent. Prove directly, using inclusion-exclusion, that $A^c$ and $B^c$ are independent. (b) Let $0<P(B)<1$. Prove that if $P(A\mid B)=P(A\mid B^c)$, then $A$ and $B$ are independent.
10. **(Concept)** (a) Suppose $P(A)=0.3$, $P(B)=0.5$ and $P(A\cup B)=0.65$. Are $A$ and $B$ independent? (b) Suppose $A$ and $B$ are independent with $P(A)=0.4$ and $P(A\cup B)=0.7$. Find $P(B)$. (c) True or false, with a reason: if $A\subset B$, $P(A)>0$ and $P(B)<1$, then $A$ and $B$ cannot be independent.
11. **(Concept)** A fair coin is tossed three times. Let $A$ be "toss $1$ equals toss $2$", $B$ "toss $2$ equals toss $3$", and $C$ "toss $1$ equals toss $3$". Show that $A$, $B$, $C$ are pairwise independent but not independent. What does $A\cap B$ say about $C$?
12. **(Proof)** Odds form of Bayes' rule. (a) Show that for any events with $P(A)\in(0,1)$ and $P(B\mid A^c)>0$, $\dfrac{P(A\mid B)}{P(A^c\mid B)}=\dfrac{P(A)}{P(A^c)}\cdot\dfrac{P(B\mid A)}{P(B\mid A^c)}$. (b) Use it to recompute the radar posterior $P(A\mid B)$ of Example 2.4. (c) In Exercise 8, how do the odds of disease change with each positive test, assuming errors are conditionally independent given the status?
13. **(Application)** (Adapted from Tutorial: Network Reliability.) Components work independently with probability $0.8$. A system consists of two stages in series. Stage 1 has two parallel branches: the upper branch is three components in series; the lower branch is one component. Stage 2 is two components in parallel. (a) Find the probability that the system works. (b) How many identical components with working probability $0.8$ must be placed in parallel for the parallel block to work with probability at least $0.9999$?
14. **(Application)** (Adapted from Recitation 3, problem 3.) A binary source sends $0$ with probability $0.6$ and $1$ with probability $0.4$. A $0$ is received as $1$ with probability $\varepsilon_0=0.1$; a $1$ is received as $0$ with probability $\varepsilon_1=0.2$; errors on different symbols are independent. (a) What is the probability that a randomly chosen symbol is received correctly? (b) If $1011$ is sent, what is the probability that it is received correctly? (c) With each bit sent three times and decoded by majority, what is the probability that a transmitted $0$ is decoded correctly? (d) With this scheme, what is the probability that a $0$ was sent, given that $101$ was received?
15. **(Computation)** (Adapted from Recitation 3, problem 2.) A walker takes each step forward with probability $p=0.6$ and backward with probability $0.4$, independently. (a) What is the probability that after four steps he is two steps ahead of the start? (b) What is the probability that after four steps he is back at the start? (c) Given that he is two steps ahead after four steps, what is the probability that his first step was forward?
16. **(Proof)** (Adapted from Problem Set 2, problem G1.) Alice, Bob and Caroll play a tournament. Game $1$ is Alice against Bob; the player who sits out a game plays the winner of that game next; the tournament ends when someone wins two successive games. A history is the list of game winners, such as ACBAA. (a) Show that there are exactly two possible histories of each length $k\ge2$, and describe them. (b) Given that each history of $k$ games has probability $2^{-k}$, show that this is a legitimate probability law. (c) Find the probability that the tournament lasts at most $5$ games, and the probability that each of the three players wins the tournament.
17. **(Computation)** Two coins: coin $A$ lands heads with probability $0.9$, coin $B$ with probability $0.1$. One is picked with $P(A)=0.2$, then tossed repeatedly. (a) After three tosses, all heads, find the posterior probability that the coin is $A$. (b) Find the probability that the fourth toss is heads. (c) Are the tosses independent given the coin? Are they independent unconditionally? Justify with a number.
18. **(Concept)** (Lecture 3, the king's sibling.) Each child is a boy or a girl with probability $1/2$ independently, and a family has exactly two children. (a) Given that the older child is a boy, what is the probability that the younger is a girl? (b) Given that at least one child is a boy, what is the probability that the other is a girl? (c) Suppose instead the parents have children until the first boy, but never more than two children. Given that the family has a king (a boy), what is the probability that the king has a sister?

### Solutions

> **Solution 2.1**
>
> (a) The event "at least one die even" is the complement of "both odd", which has $3\times3=9$ outcomes, so it has $36-9=27$ outcomes. The sums equal to $8$ are $(2,6),(3,5),(4,4),(5,3),(6,2)$. Those with at least one even die are $(2,6),(4,4),(6,2)$, three of them. Counting inside the new universe, $P=3/27=1/9$.
>
> (b) Different numbers: $36-6=30$ outcomes. Among them, outcomes with at least one six are $(6,x)$ and $(x,6)$ for $x=1,\dots,5$, that is $10$ outcomes. $P=10/30=1/3$.

> **Solution 2.2**
>
> $P(HHH\mid\text{first is }H)=\dfrac{1/8}{1/2}=\dfrac14$. $P(HHH\mid\text{first two are }H)=\dfrac{1/8}{1/4}=\dfrac12$. $P(HHH\mid\text{at least one }H)=\dfrac{1/8}{7/8}=\dfrac17$.
>
> Increasing order: $\tfrac17<\tfrac14<\tfrac12$. The three conditioning events are nested, $\{\text{first two }H\}\subset\{\text{first }H\}\subset\{\text{at least one }H\}$, and $HHH$ lies in all three; the smaller the conditioning set, the larger the share of it occupied by $HHH$.

> **Solution 2.3**
>
> (a) $P(\text{win})=0.5(0.8)+0.3(0.5)+0.2(0.2)=0.40+0.15+0.04=0.59$.
>
> (b) $P(\text{beginner}\mid\text{win})=\dfrac{0.40}{0.59}=\dfrac{40}{59}\approx0.678$.
>
> (c) $P(\text{lose})=1-0.59=0.41$. The joint probabilities of losing are $0.5(0.2)=0.10$, $0.3(0.5)=0.15$ and $0.2(0.8)=0.16$, which add to $0.41$. So $P(\text{expert}\mid\text{lose})=0.16/0.41=16/41\approx0.390$.

> **Solution 2.4**
>
> Let $F$ be "the forecast said rain" and $R$ "it rained". $P(R\mid F)=0.8$, $P(R\mid F^c)=0.1$. Winter: $P(F)=0.7$. $P(R)=0.7(0.8)+0.3(0.1)=0.56+0.03=0.59$, so $P(F\mid R)=0.56/0.59=56/59\approx0.949$.
>
> Summer: $P(F)=0.2$. $P(R)=0.2(0.8)+0.8(0.1)=0.16+0.08=0.24$, so $P(F\mid R)=0.16/0.24=2/3$.
>
> The likelihoods are the same in both seasons; only the prior $P(F)$ changed. In winter a "rain" forecast is common, so rain on a day with an unseen forecast most likely came with a "rain" forecast. In summer, "rain" forecasts are rare, so rain is relatively more often a surprise on a "no rain" day.

> **Solution 2.5**
>
> Let $O$ be "old widgets sold". (a) Given $O$, the chance that both are defective is $\frac{3}{20}\cdot\frac{2}{19}=\frac{6}{380}=\frac{3}{190}$ (multiplication rule: the second draw is made from $19$ widgets with $2$ defectives left). Given the new widgets, $\frac{3}{60}\cdot\frac{2}{59}=\frac{6}{3540}=\frac{1}{590}$. By total probability, $P(\text{both defective})=\tfrac12\big(\tfrac{3}{190}+\tfrac{1}{590}\big)$. Over the common denominator $11210=190\times59=590\times19$: $\tfrac{3}{190}=\tfrac{177}{11210}$ and $\tfrac1{590}=\tfrac{19}{11210}$, so the sum is $\tfrac{196}{11210}$ and $P=\tfrac{98}{11210}=\tfrac{49}{5605}\approx0.00874$.
>
> (b) By Bayes' rule, $P(O\mid\text{both defective})=\dfrac{\tfrac12\cdot\tfrac{177}{11210}}{\tfrac12\cdot\tfrac{196}{11210}}=\dfrac{177}{196}\approx0.903$. The coin flip is fair, so the posterior reflects only the likelihoods, and "both defective" is about nine times as likely from the old stock as from the new ($177/19\approx9.3$).

> **Solution 2.6**
>
> (a) Looking in $A$ finds the dog with probability $0.4\times0.25=0.10$ (dog in $A$, then found). Looking in $B$: $0.6\times0.15=0.09$. Look in $A$.
>
> (b) Let $\text{NF}$ be "not found". Looking in $A$: $P(\text{dog in }A\cap\text{NF})=0.4\times0.75=0.30$, and $P(\text{dog in }B\cap\text{NF})=0.6\times1=0.60$ (the dog in $B$ cannot be found by looking in $A$). Posterior: $0.30/0.90=1/3$.
>
> (c) $P(\text{found})=\tfrac12(0.4\times0.25)+\tfrac12(0.6\times0.15)=\tfrac12(0.10)+\tfrac12(0.09)=0.095$. $P(\text{looked in }A\mid\text{found})=0.05/0.095=10/19\approx0.526$.
>
> (d) The dog must be in $A$ (probability $0.4$), not found on day one ($0.75$), survive the night ($1-\tfrac13=\tfrac23$), and be found on day two ($0.25$). By the multiplication rule $P=0.4\times0.75\times\tfrac23\times0.25=0.05=\tfrac1{20}$.

> **Solution 2.7**
>
> The tree has leaves for (prize location, door opened). With the careless host, the door opened is independent of the prize: $P(\text{opens }2\mid\text{any prize location})=\tfrac12$. The event "door $2$ opened and empty" is the union of: prize behind $1$ and door $2$ opened, probability $\tfrac13\cdot\tfrac12=\tfrac16$; prize behind $3$ and door $2$ opened, probability $\tfrac13\cdot\tfrac12=\tfrac16$. (Prize behind $2$ and door $2$ opened is excluded, because then door $2$ would not be empty.) The total is $\tfrac13$. So $P(\text{prize at }1\mid\ldots)=\dfrac{1/6}{1/3}=\tfrac12$ and the same for door $3$: switching gives no advantage.
>
> With the knowing host (choosing at random, $p=1/2$, when the prize is behind door $1$), "door $2$ opened" is impossible when the prize is behind door $2$ and certain when the prize is behind door $3$; the event "opens $2$" has probability $\tfrac13\cdot\tfrac12+\tfrac13=\tfrac12$ and gives $P(\text{prize at }3)=\tfrac{1/3}{1/2}=\tfrac23$. The difference: the knowing host's choice carries information (he never opens the prize door and he is forced to open door $3$ if the prize is at $2$). The careless host's choice carries information only through the fact that the revealed door happened to be empty; that rules out "prize behind door $2$" and leaves doors $1$ and $3$ symmetric, since either would have allowed him to open door $2$ with the same probability $\tfrac12$.

> **Solution 2.8**
>
> (a) $P(T)=0.005(0.99)+0.995(0.02)=0.00495+0.0199=0.02485$. $P(D\mid T)=0.00495/0.02485=99/497\approx0.199$.
>
> (b) Given the status, results are independent. $P(D\cap T_1\cap T_2)=0.005\times0.99^2=0.0049005$ and $P(D^c\cap T_1\cap T_2)=0.995\times0.02^2=0.000398$. The posterior is $0.0049005/0.0052985=9801/10597\approx0.925$.
>
> (c) $P(T_1\cap T_2)=0.0049005+0.000398=0.0052985$. $P(T_2\mid T_1)=0.0052985/0.02485\approx0.2132$, whereas $P(T_2)=0.02485$. They differ by a factor of about $8.6$, so $T_1,T_2$ are strongly dependent unconditionally, even though conditionally independent given $D$ and given $D^c$.

> **Solution 2.9**
>
> (a) $P(A^c\cap B^c)=1-P(A\cup B)=1-P(A)-P(B)+P(A\cap B)=1-P(A)-P(B)+P(A)P(B)=(1-P(A))(1-P(B))=P(A^c)P(B^c)$.
>
> (b) Let $c$ be the common value $P(A\mid B)=P(A\mid B^c)$. Total probability over the partition $\{B,B^c\}$: $P(A)=P(A\mid B)P(B)+P(A\mid B^c)P(B^c)=c\,P(B)+c\,(1-P(B))=c$. Hence $P(A\mid B)=P(A)$, and $P(A\cap B)=P(A\mid B)P(B)=P(A)P(B)$.

> **Solution 2.10**
>
> (a) $P(A\cap B)=P(A)+P(B)-P(A\cup B)=0.3+0.5-0.65=0.15=0.3\times0.5$. Independent.
>
> (b) For independent events, $P(A\cup B)=P(A)+P(B)-P(A)P(B)$. So $0.7=0.4+P(B)(1-0.4)=0.4+0.6\,P(B)$, so $P(B)=0.3/0.6=0.5$.
>
> (c) True. Independence of $A\subset B$ means $P(A)=P(A)P(B)$, so $P(A)(1-P(B))=0$, which requires $P(A)=0$ or $P(B)=1$; both are excluded by the hypotheses. (This is Theorem 2.5(b).)

> **Solution 2.11**
>
> The eight outcomes are equally likely. $A$ holds for $HHH,HHT,TTH,TTT$, so $P(A)=1/2$; likewise $P(B)=P(C)=1/2$. $A\cap B$ means toss $1=$ toss $2=$ toss $3$: $\{HHH,TTT\}$, probability $1/4=P(A)P(B)$. Likewise $A\cap C=B\cap C=\{HHH,TTT\}$ with probability $1/4$. So the events are pairwise independent. But $A\cap B\cap C=\{HHH,TTT\}$ has probability $1/4\ne\tfrac18=P(A)P(B)P(C)$. Not independent.
>
> $A\cap B\subset C$: if toss $1$ equals toss $2$ and toss $2$ equals toss $3$, then toss $1$ equals toss $3$. So $P(C\mid A\cap B)=1$, whereas $P(C)=\tfrac12$: two of the events together determine the third.

> **Solution 2.12**
>
> (a) By Definition 2.1 and the multiplication rule, $P(A\mid B)=\dfrac{P(A)P(B\mid A)}{P(B)}$ and $P(A^c\mid B)=\dfrac{P(A^c)P(B\mid A^c)}{P(B)}$. Dividing, $P(B)$ cancels (it is positive, since $P(B\mid A^c)>0$ and $P(A^c)>0$), which gives the stated identity: posterior odds equal prior odds times the likelihood ratio.
>
> (b) Prior odds of a plane: $0.05/0.95=1/19$. Likelihood ratio: $0.99/0.10=9.9$. Posterior odds $=9.9/19=99/190$. A probability with odds $o$ is $o/(1+o)$, so $P(A\mid B)=\dfrac{99/190}{289/190}=\dfrac{99}{289}\approx0.3426$, matching Example 2.4.
>
> (c) Each positive multiplies the odds by $0.99/0.02=49.5$, when the errors are conditionally independent given the status. The prior odds are $0.005/0.995=1/199$. After one positive: $49.5/199=0.2487$, so the probability is $0.2487/1.2487=0.1992$ (as in Exercise 8(a)). After two: $49.5^2/199=2450.25/199=12.313$, giving $12.313/13.313=0.9249$, matching Exercise 8(b).

> **Solution 2.13**
>
> (a) Upper branch: $0.8^3=0.512$. Lower branch: $0.8$. The branches are independent and in parallel: $1-(1-0.512)(1-0.8)=1-0.488\times0.2=1-0.0976=0.9024$. Stage $2$: $1-0.2^2=0.96$. The two stages use disjoint components, so they are independent and in series: $0.9024\times0.96=0.866304$.
>
> (b) With $n$ components in parallel, the block works with probability $1-0.2^n$. We need $0.2^n\le10^{-4}$. $0.2^5=0.00032$ is too large and $0.2^6=0.000064$ suffices. So $n=6$.

> **Solution 2.14**
>
> (a) $P(\text{correct})=0.6(1-0.1)+0.4(1-0.2)=0.54+0.32=0.86$.
>
> (b) The symbols are $1,0,1,1$. By independence, $P=(1-\varepsilon_1)(1-\varepsilon_0)(1-\varepsilon_1)^2=0.8\times0.9\times0.64=0.4608$.
>
> (c) A transmitted $0$ is sent as $000$. Majority is correct if at most one symbol flips: $0.9^3+3(0.1)(0.9)^2=0.729+0.243=0.972$.
>
> (d) $P(101\mid000)=\varepsilon_0(1-\varepsilon_0)\varepsilon_0=0.1\times0.9\times0.1=0.009$. $P(101\mid111)=(1-\varepsilon_1)\varepsilon_1(1-\varepsilon_1)=0.8\times0.2\times0.8=0.128$. By Bayes with priors $0.6$ and $0.4$: $P(000\mid101)=\dfrac{0.6(0.009)}{0.6(0.009)+0.4(0.128)}=\dfrac{0.0054}{0.0566}=\dfrac{27}{283}\approx0.0954$.

> **Solution 2.15**
>
> (a) Two ahead after four steps needs three forward and one backward steps, in $4$ orders, each with probability $p^3(1-p)$. So $P=4(0.6)^3(0.4)=4\times0.216\times0.4=0.3456$.
>
> (b) Back at the start needs two forward and two backward steps, in $\binom42=6$ orders, each with probability $p^2(1-p)^2$. So $P=6\times0.36\times0.16=0.3456$ (equal to (a), by coincidence of these numbers).
>
> (c) The four orders are $FFFB$, $FFBF$, $FBFF$, $BFFF$, all with the same probability $p^3(1-p)$. The first step is forward in three of them, so the answer is $3/4$, whatever the value of $p$.

> **Solution 2.16**
>
> (a) After game $1$ is won by $W\in\{A,B\}$, the sitter $C$ plays $W$. If $W$ wins, the tournament ends. If $C$ wins, then $C$ plays the player who sat out game $2$, namely the loser of game $1$, and so on: at every game the new winner is either the previous winner (the tournament ends) or the player who sat out (the tournament continues). So a history that continues is forced, and there is exactly one choice at each step, namely whether to end. If game $1$ is won by Alice, the continuing winners are $A,C,B,A,C,B,\dots$; if by Bob, $B,C,A,B,C,A,\dots$. A history of length $k$ consists of the first $k-1$ letters of the cycle followed by a repetition of the $(k-1)$-th letter. Examples: $AA$, $ACC$, $ACBB$, $ACBAA$, and $BB$, $BCC$, $BCAA$, $BCABB$. So exactly two histories exist for each $k\ge2$.
>
> (b) All probabilities $2^{-k}$ are non-negative. The finite histories are disjoint and by (a) there are two of each length, so their total is $\sum_{k\ge2}2\cdot2^{-k}=2\cdot\tfrac12=1$ (geometric series: $\sum_{k\ge2}2^{-k}=\tfrac14/(1-\tfrac12)=\tfrac12$). The only other conceivable outcomes are the two never-ending sequences $ACBACB\dots$ and $BCABCA\dots$; since the finite histories already carry total probability $1$, these must be given probability $0$. On a countable set of outcomes, non-negative probabilities that sum to $1$ define a legitimate law, with $P(E)$ the sum over the outcomes in $E$, so additivity holds automatically.
>
> (c) At most five games: $2(2^{-2}+2^{-3}+2^{-4}+2^{-5})=2\cdot\tfrac{15}{32}=\tfrac{15}{16}$. The winner of a history of length $k$ is the $(k-1)$-th letter of the cycle. For a history starting $A$ (cycle $A,C,B$): Alice wins for $k-1\equiv1\pmod 3$, i.e. $k=2,5,8,\dots$, with total $\tfrac14/(1-\tfrac18)=\tfrac27$. For a history starting $B$ (cycle $B,C,A$): Alice wins for $k-1\equiv0\pmod3$, i.e. $k=4,7,\dots$, with total $\tfrac1{16}/(1-\tfrac18)=\tfrac1{14}$. So $P(\text{Alice})=\tfrac27+\tfrac1{14}=\tfrac5{14}$. By symmetry between Alice and Bob, $P(\text{Bob})=\tfrac5{14}$, and $P(\text{Caroll})=1-\tfrac{10}{14}=\tfrac4{14}=\tfrac27$. Direct check for Caroll: she wins when $k-1\equiv2\pmod3$, i.e. $k=3,6,\dots$, from either start: $2\times\tfrac18/(1-\tfrac18)=\tfrac27$.

> **Solution 2.17**
>
> (a) $P(HHH\mid A)=0.9^3=0.729$ and $P(HHH\mid B)=0.1^3=0.001$. $P(A\mid HHH)=\dfrac{0.2(0.729)}{0.2(0.729)+0.8(0.001)}=\dfrac{0.1458}{0.1466}=\dfrac{729}{733}\approx0.9945$.
>
> (b) By total probability over the coin, using conditional independence of tosses given the coin: $P(\text{4th is }H\mid HHH)=P(A\mid HHH)(0.9)+P(B\mid HHH)(0.1)=\dfrac{729}{733}(0.9)+\dfrac{4}{733}(0.1)=\dfrac{656.1+0.4}{733}=\dfrac{656.5}{733}\approx0.8956$.
>
> (c) Given the coin, tosses are independent by the construction of the model. Unconditionally, $P(\text{toss }1=H)=0.2(0.9)+0.8(0.1)=0.26$, so independence would give $P(\text{toss }4=H\mid HHH)=0.26$, but we found $0.8956$. So not independent.

> **Solution 2.18**
>
> (a) The two children are independent, so $P(\text{younger is a girl}\mid\text{older is a boy})=1/2$. Counting: the outcomes with the older child a boy are $BB$ and $BG$.
>
> (b) With "at least one boy", the possible outcomes are $BB,BG,GB$, each with probability $1/4$ originally; so each has conditional probability $1/3$. The other child is a girl in $BG$ and $GB$: $2/3$. The difference from (a): (a) pins down *which* child is a boy, (b) does not.
>
> (c) The outcomes under this plan are $B$ (probability $1/2$), $GB$ (probability $1/4$) and $GG$ (probability $1/4$). "There is a king" means the outcome is $B$ or $GB$, with probability $3/4$. The king has a sister only in $GB$, so the answer is $(1/4)/(3/4)=1/3$. Compare with (b): both condition on "there is a boy", yet the answers are $2/3$ and $1/3$, because the family-planning rule changes which outcomes are possible (here a one-child family $B$ is possible, and $BB$, $BG$ are not) and how likely they are. The answer depends on the way the family was formed, exactly as Tsitsiklis warns.

## 2.12 Summary

Conditioning means restricting attention to the event $B$ that has occurred and rescaling so that it has probability $1$: $P(A\mid B)=P(A\cap B)/P(B)$ when $P(B)>0$. The result is a genuine probability law on the reduced sample space, so every rule of Chapter 1 still holds under the bar. Three tools follow from the definition.

- Multiplication rule: $P(A_1\cap\cdots\cap A_n)=P(A_1)P(A_2\mid A_1)\cdots P(A_n\mid A_1\cap\cdots\cap A_{n-1})$, which says "multiply along the branches of a tree".
- Total probability: for a partition $A_1,\dots,A_n$, $P(B)=\sum_i P(A_i)P(B\mid A_i)$, a weighted average over scenarios.
- Bayes' rule: $P(A_i\mid B)=P(A_i)P(B\mid A_i)/P(B)$, which turns a causal model (likelihoods) and prior beliefs into posterior beliefs. Watch the base rate: a good test for a rare condition can still yield mostly false alarms, as in the radar and screening examples.

Independence of events means $P(A\cap B)=P(A)P(B)$, which also covers events of probability $0$ or $1$; it is not disjointness (disjoint events with positive probability are strongly dependent), and it is preserved by taking complements. Conditional independence given $C$ is independence under $P(\cdot\mid C)$; it neither implies nor is implied by unconditional independence. For a collection of events, independence requires the product rule for *every* subcollection, and pairwise independence is strictly weaker. For independent events, the probability that all occur is a product, and the probability that at least one occurs is $1-\prod(1-P(A_i))$. Finally, loosely worded problems (Monty Hall, the king's sibling) have answers that depend on the unstated rules of the game, so write the model down before computing.

## Sources

- MIT OpenCourseWare, 6.041SC Probabilistic Systems Analysis and Applied Probability, Fall 2013 (https://ocw.mit.edu/courses/6-041sc-probabilistic-systems-analysis-and-applied-probability-fall-2013/). Lecture 2 (conditioning and Bayes' rule): slides and video transcript (Tsitsiklis); Lecture 3 (independence): slides and video transcript (Tsitsiklis). Fall 2011 caption transcripts of the same lectures were consulted as an alternate delivery.
- Problem Set 2 and its solutions (exercises 4, 5, 6, 16 and part of 9 and 12 are adapted from Problems 1, 3, 4, G1 and 5).
- Recitation 2 (problems 1 to 4: Alice's coin claim, dice conditioning, chess opponents, Monty Hall) and Recitation 3 (problems 1 to 4: two coins and conditional independence, tightrope walker, noisy channel, independence proofs), problems and solutions.
- Tutorial 1 (problems 1 to 3: events and independence, system reliability, the Belmont chess championship), problems and solutions.
- Recitation and tutorial videos: Conditional Probability Example; The Monty Hall Problem; Communication over a Noisy Channel; A Random Walker; Network Reliability; A Chess Tournament Problem; A Coin Tossing Puzzle.
- Textbook referred to by the course: D. P. Bertsekas and J. N. Tsitsiklis, Introduction to Probability, sections 1.3 to 1.5 (supplementary; the chapter's prose, numbers and exercises are original except where stated).
- Author-created beyond the course: the medical screening example (Example 2.5), the network of Example 2.10 and the repetition-code numbers of Example 2.11, the widget, ranking and test numbers in the exercises.
