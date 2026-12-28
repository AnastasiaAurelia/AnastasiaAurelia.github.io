## 12.1 When the mathematics is right and the person is wrong

Every earlier chapter of this book assumed that someone could write down the probabilities of the things that might happen and then compute. In Chapter 11 the decision tree took the numbers 0.6 and 0.4 and rolled them back to an expected value. But in real decisions the probabilities are rarely handed to you. They live in a human head, and human heads are not calculators. A juror hears that a fingerprint "matches" and must decide what that means. A manager sees a salesperson with three great quarters and must decide whether the streak is skill. A patient is offered a certain smaller outcome or a gamble and must pick one.

The last two lectures of 15.053 (Lectures 20 and 21, taught by James Orlin) step away from optimization and ask a different question: *why is elementary probability so hard to understand?* The lecture answers with a "top 10 list" of reasons, and ends with a short taste of prospect theory, the model of how people actually choose between risky options. This chapter follows that list, but it does what a textbook must do and the slides cannot: it works every example with real arithmetic, shows where intuition and calculation part ways, and says exactly which assumption caused the split.

The course's own summary of the lecture is a good compass. Elementary probability is hard for these reasons: we use it to analyse past events, conditional probability is hard to intuit, hidden assumptions are everywhere, "reasonable" perspectives lead to different conclusions, and our natural mental shortcuts sometimes lead us astray. Its suggested remedies are to use the law of large numbers to give guidance on conditional probability, to use visualizations, and to look for interesting connections between problems.

Here is the plan. Section 12.2 explains why probability "does not work backwards": the chance of the data given a hypothesis is not the chance of the hypothesis given the data. Section 12.3 introduces the question "what would Bayes say?" and the counting method that makes Bayes' rule almost mechanical. Section 12.4 shows how a hidden assumption can change a correct answer, using coins, two children and the Monty Hall problem. Section 12.5 treats what a speaker leaves unsaid. Section 12.6 covers the shortcuts (heuristics) people use, including the birthday paradox, the law of small numbers and regression to the mean. Section 12.7 studies our misreading of randomness: streaks, patterns and the gambler's fallacy. Section 12.8 turns from probability judgments to *choices* and presents prospect theory. Section 12.9 states what these models assume and where they stop being reliable. Exercises, a summary and sources follow.

A word on what this chapter is not. The lecture slides are brief; many carry a question and no answer. Where the slides give an answer, this chapter says so and recomputes it. Where they do not, the chapter computes the answer itself and marks it as the author's work. Prospect theory in particular appears in the slides as just two choice problems, so the quantitative model of Section 12.8 is marked as *beyond the course* and credited to its original authors.

> **Key idea: two kinds of error**
>
> A person can go wrong with probability in two different ways. The *calculation* can be wrong (a rule of probability is misapplied, such as treating events as independent when they are not). Or the *question* can be misread (a hidden assumption about how the information reached you is false). The lecture's examples are mostly of the second kind, and the second kind is the more dangerous because the arithmetic afterwards looks perfectly correct.

## 12.2 Probability does not work backwards

### Ten numbers and a very small probability

The lecture's first item is stated as a puzzle. Choose 10 random numbers, each between 0 and 99. What is the probability of obtaining exactly the sequence 98, 43, 38, 87, 76, 90, 28, 54, 99, 95? The four offered answers range from "1 in 100 billion" to "1 in 100 quintillion".

Count. Each of the 10 draws has 100 equally likely outcomes, and the draws are independent, so every sequence of 10 numbers has probability

$$
\left(\frac{1}{100}\right)^{10} = 10^{-20} = \frac{1}{10^{20}} .
$$

A quintillion is $10^{18}$, so $10^{20}$ is 100 quintillion, and the last option is right. Notice what the puzzle teaches. The probability is absurdly small, yet a sequence of ten numbers *did* come out, and it had to be one of the $10^{20}$ equally unlikely possibilities. A tiny probability for an event that has already happened is not, by itself, evidence of anything.

### The same trap, three times

The slide asks next: what is the probability that someone would ever be born with your exact DNA sequence? Whatever number you compute, it will be astronomically small. And yet you exist. A second slide notes that if the physical constants of the universe had been slightly different, life would have been impossible, and asks whether that is evidence that intelligent life was a reason the universe was created. The lecture asks the question without giving a verdict, and this textbook does not need to settle it either. What matters for probability is the *structure* of the argument: "the observed outcome was extremely improbable under a chance explanation, therefore chance is not the explanation". That argument is invalid as stated, because every outcome of a rich enough experiment is improbable. To weigh an explanation you must compare it with its alternatives, and that needs conditional probability.

The third slide is the cleanest. John Doe is accused of a murder. Experts say a partial fingerprint on the weapon matches his, and that less than 1 in a million random people would match this partial print. Is that extremely strong evidence that the print is his?

### Definition and notation

Let $E$ be the evidence (a match is found) and $H$ be the hypothesis (Doe left the print). The expert's statement is about

$$
P(E \mid H^c) < 10^{-6},
$$

where $H^c$ is "the print belongs to someone else", and $P(E \mid H^c)$ (read "the probability of $E$ given $H^c$") is the chance of a match if the print is someone else's. The jury's question is about a different number, $P(H \mid E)$: given the match, how likely is it that Doe left the print? Confusing the first with the second is called the **transposed conditional** (or, in legal writing, the *prosecutor's fallacy*). Probability does not work backwards: $P(E \mid H)$ and $P(H \mid E)$ are different quantities, and one cannot be read off from the other without more information.

### Reasoning: what extra information is needed

The definition of conditional probability is $P(A \mid B) = P(A \cap B)/P(B)$ when $P(B) > 0$. Writing the intersection both ways gives $P(A \cap B) = P(A \mid B)\,P(B) = P(B \mid A)\,P(A)$, and so

$$
P(H \mid E) = \frac{P(E \mid H)\,P(H)}{P(E \mid H)\,P(H) + P(E \mid H^c)\,P(H^c)} .
$$

This is Bayes' rule, already used in Chapter 11 (Theorem 11.1). The new fact is the term $P(H)$, the **prior** probability that Doe is the source of the print *before* the print is examined. The expert's one-in-a-million figure does not contain it.

> **Worked example 12.1: the fingerprint, with explicit assumptions**
>
> Beyond the course: the lecture gives only the 1-in-a-million figure, so the numbers below are the author's illustration.
>
> Suppose the police have narrowed the possible sources to a pool of 8,000,000 people, exactly one of whom left the print, and nothing else distinguishes Doe from the others. Then the prior is $P(H) = 1/8{,}000{,}000$. Assume a true source always matches, $P(E \mid H) = 1$, and each other person matches with probability $10^{-6}$.
>
> Count, as the lecture recommends, rather than plug in. Among the 7,999,999 people who are not the source, the expected number of random matches is $7{,}999{,}999 \times 10^{-6} = 7.999999$, essentially 8. Together with the real source there are about 9 people who match. Doe is one of them, and nothing singles him out among them, so
>
> $P(H \mid E) = \dfrac{1}{1 + 7.999999} = \dfrac{1}{8.999999} \approx 0.111$.
>
> The evidence moved the probability that Doe is the source from about $1.25 \times 10^{-7}$ to about 11 percent. That is a large update (a factor of about 900,000), yet it is nowhere near "extremely strong evidence" of guilt. If other evidence had already narrowed the pool to 100,000 people, the same arithmetic gives $1/(1 + 0.099999) \approx 0.909$. The identical fingerprint statistic therefore means very different things in different cases, because the prior differs.

> **Warning: what this does and does not show**
>
> The example does not say fingerprint evidence is weak, and it does not say Doe is innocent. It says the figure $P(E \mid H^c)$ alone cannot decide guilt. The pool size, the match probability for a true source, and whether the print was found by searching a database all change the answer. (Searching a large database for a match is itself a hidden assumption of the kind studied in Section 12.4.)

### Frequentists and Bayesians

The slide on this topic is titled with the pair "Frequentists vs Bayesians" and the law of large numbers. In the *frequentist* view a probability is a long-run frequency: $P(\text{heads}) = 1/2$ because in the long run half of tosses are heads. In the *Bayesian* view a probability is a degree of belief, updated by Bayes' rule when evidence arrives. Chapter 11 met this second kind as "subjective probability" in the decision tree. The two views agree on the arithmetic of conditional probability; they differ on whether $P(H)$ is meaningful for a one-off event such as Doe's guilt. For the decision-maker the practical lesson is shared: *the number you need to act on is $P(H \mid E)$, and it is built from both the evidence and the prior*.

## 12.3 What would Bayes say, and how to count instead of compute

### The two assumptions that fail most often

Item 2 of the lecture's list offers a mnemonic: when you learn new information, the assumptions most likely to lead you into error are that *events are independent* and that *events are equally likely*. To remember that these assumptions are often wrong, the lecture suggests asking "What would Bayes say?" (WWBS). In practice that means: before answering, write down what each possible explanation says about the information you just received.

### Simulating one third with a fair coin

A warm-up shows conditioning at work. You want to choose among A, B and C with equal probability, but you have only a fair coin. Flip it twice. HH means A, HT means B, TH means C, and TT means "start again". The four outcomes of two flips are equally likely, so each has probability 1/4. Given that the flips did not give TT, there are three equally likely outcomes left, and

$$
P(\text{HH} \mid \text{not TT}) = \frac{P(\text{HH})}{P(\text{not TT})} = \frac{1/4}{3/4} = \frac{1}{3} .
$$

The restart rule works *because* conditioning on "not TT" removes one outcome and renormalizes the other three to equal shares. Remove-and-renormalize is exactly what conditioning is.

### The three-coin problem

You have three coins: one with two heads (call it A), one with two tails (B) and one with a head on one side and a tail on the other (C). You pick one coin at random and look at one randomly chosen side. You see a head. What is the probability that the coin is the two-headed one? The slide offers 1/3, 1/2 and 2/3.

Many people say 1/2, reasoning "it is either the two-headed coin or the fair one". That reasoning treats the two remaining coins as *equally likely* after the observation, which is the second failure mode on the lecture's list. They are not: the two-headed coin has two ways to show a head.

**Computing with Bayes' rule.** Let $A$ be the event "the chosen coin is the two-headed one" and $H$ be the event "the side shown is a head". Prior: $P(A) = 1/3$. Likelihoods: $P(H \mid A) = 1$, $P(H \mid B) = 0$, $P(H \mid C) = 1/2$. The total probability of seeing a head is

$$
P(H) = \tfrac13\cdot 1 + \tfrac13\cdot 0 + \tfrac13\cdot \tfrac12 = \tfrac12 ,
$$

so

$$
P(A \mid H) = \frac{P(H \mid A)\,P(A)}{P(H)} = \frac{1/3}{1/2} = \frac{2}{3} .
$$

**Counting instead of computing.** Item 3 of the lecture says: "take advantage of the law of large numbers, and then turn probability analysis into counting". Label the sides of the coins A1, A2, B1, B2, C1 and C2, and let C1 be the head side of the head-and-tail coin C. Choosing a coin and a side at random picks one of these six labeled sides with probability 1/6 each. Imagine doing it 6 million times; by the law of large numbers each labeled side comes up about 1 million times. A head shows up for A1, A2 and C1, which is about 3 million times, and 2 million of those are the two-headed coin. The fraction is 2/3. No formula was used and no conditional probability was evaluated; only a table was counted.

<!-- visual:f12-1 -->

The figure above lays out this counting for the three coins. Look at the six labeled sides as six equal tiles. The three tiles showing heads are highlighted, and two of those three belong to the same coin. Whenever the lecture's problems seem to defy intuition, drawing the equal tiles is the move that works: the *tiles* are equally likely, not the *coins* given the observation.

> **Key idea: counting equally likely cases**
>
> To compute a conditional probability $P(A \mid B)$, imagine a large number $N$ of repetitions of the experiment, make a table of how many land in each case, throw away the rows where $B$ did not happen, and read off the fraction of the remaining rows where $A$ happened. This is the same as Bayes' rule, but the arithmetic is on whole numbers, and each step can be checked by eye. Psychologists call this "natural frequency" format. It is the lecture's recommended cure for the difficulty of conditional probability, and Chapter 11 used it for the medical-test example.

### Why the law of large numbers licenses counting

The law of large numbers (in its simple form) says: if an event has probability $p$ and you repeat the experiment $N$ independent times, then the fraction of repetitions in which the event occurs is within any fixed distance of $p$ with probability tending to 1 as $N \to \infty$. This justifies replacing "probability $p$" by "about $pN$ cases out of $N$". It is an approximation for finite $N$, and for the small cases in this chapter we always choose $N$ divisible by every denominator, so that the counts come out *exactly* in proportion and no randomness remains.

## 12.4 Context and hidden assumptions

### Fifty heads in a row

If you toss a fair coin 50 times and it comes up heads each time, what is the probability that it comes up heads the next time? The slide gives two options: 1/2, or "something else".

If the coin is *known* to be fair, then the tosses are independent and the answer is 1/2. The previous tosses carry no information about the next one. The assumption "known to be fair" is the context, and it is easy to forget that the problem stated it.

The lecture then restates the example from a different angle. Suppose there is a 99.9999 percent chance that the coin is fair and a 1 in a million chance that it is two-headed. If the first 50 tosses are heads, what is the probability that it is the two-headed coin? Let $T$ be "two-headed" and $D$ be "50 heads in a row". Then $P(T) = 10^{-6}$, $P(D \mid T) = 1$, and $P(D \mid T^c) = 2^{-50}$. By Bayes' rule,

$$
P(T \mid D) = \frac{10^{-6}\cdot 1}{10^{-6}\cdot 1 + (1 - 10^{-6})\,2^{-50}} .
$$

Since $2^{-50} \approx 8.88 \times 10^{-16}$, the second term in the denominator is about $8.88 \times 10^{-16}$, and the ratio of the first term to the second is about $1.13 \times 10^{9}$. Therefore

$$
P(T \mid D) = 1 - \frac{(1-10^{-6})\,2^{-50}}{10^{-6} + (1-10^{-6})\,2^{-50}} \approx 1 - 8.9 \times 10^{-10} = 0.99999999911,
$$

which matches the lecture's 99.99999991 percent. A mere one-in-a-million prior is overwhelmed after 50 heads. So the two answers are not in conflict. "1/2" is right *if* fairness is certain; once there is even a tiny chance of a trick coin, the observation of 50 heads makes a trick coin overwhelmingly likely, and the next toss is almost surely heads (the probability of heads is $P(T \mid D) \cdot 1 + (1 - P(T \mid D)) \cdot \tfrac12 \approx 1 - 4.4 \times 10^{-10}$). Which answer is correct depends on a hidden assumption about what you know before the tosses.

> **Warning: two things the 50-heads story is not**
>
> It is not a defence of the gambler's fallacy in the other direction. Believing that tails is "due" after a run of heads is wrong whenever the coin is known to be fair (Section 12.7). And it does not say "streaks are always meaningful". It says that *if* there is a live alternative hypothesis, a long streak is strong evidence for it.

### The parent with two children

A parent of two children says that at least one of them is a boy. What is the probability that both are boys? The slide offers 1/3, 1/2 and "something else".

**Counting.** Select 4 million parents of two children, and list the older child first. Take the four birth orders to be equally likely: about 1 million each of B-B, B-G, G-B and G-G. The statement "at least one is a boy" rules out only G-G, leaving three groups of equal size, of which one is B-B. So

$$
P(\text{B-B} \mid \text{at least one boy}) = \frac{1{,}000{,}000}{3{,}000{,}000} = \frac13 .
$$

**What was hidden?** The second slide asks "what does a parent of two girls reveal?" That is the pointer. The calculation above assumed that the statement "at least one is a boy" is made by a parent of B-B, B-G and G-B in the same way, which means it was a statement about *the family*, true or false. But parents do not make logical statements about families; they talk about their children. Suppose instead that the parent mentions one child, chosen at random, and says "one of them is a boy". A parent of B-B always says it. A parent of B-G or G-B says it only when the randomly chosen child happens to be the boy, which has probability 1/2. A parent of G-G never says it. So by Bayes' rule,

$$
P(\text{B-B} \mid \text{said "a boy"}) = \frac{\tfrac14\cdot 1}{\tfrac14\cdot 1 + \tfrac14\cdot\tfrac12 + \tfrac14\cdot\tfrac12 + \tfrac14\cdot 0} = \frac{1/4}{1/2} = \frac12 .
$$

In the counting language: of the 4 million parents, B-B contributes 1 million statements, B-G contributes 0.5 million, G-B contributes 0.5 million, and G-G contributes none, so of 2 million statements, 1 million come from B-B families.

The two answers, 1/3 and 1/2, are both correct, for different *processes* generating the sentence. This is the central lesson of the lecture's fourth item, and it explains the lecture's phrase that "reasonable" perspectives lead to different conclusions. When you are given a piece of information, always ask the question "under what rule was this information chosen to be given to me?"

<!-- visual:f12-2 -->

### The Monty Hall problem

You pick door number 1 out of three. Behind one door is a car and behind the other two are goats. The host, Monty Hall, opens door number 3 and shows a goat. Should you switch to door number 2? The slide labels the problem as being about the past, about conditional probabilities and hidden assumptions, and says the answer "depends on what Monty says and doesn't say".

**The standard rules.** Suppose Monty knows where the car is, always opens a door that you did not pick, always opens a door with a goat, and, when he has a choice of two goat doors, picks one at random. Count 6 million games in which you pick door 1. The car is behind door 1 in 2 million of them, behind door 2 in 2 million and behind door 3 in 2 million.

- Car behind door 1 (2 million games): Monty opens door 2 or door 3, 1 million times each.
- Car behind door 2 (2 million games): Monty must open door 3, in all 2 million games.
- Car behind door 3 (2 million games): Monty must open door 2, in all 2 million games.

The slide's situation is "Monty opens door 3". That occurs in $1 + 2 = 3$ million games. In 1 million of them (car behind door 1) switching loses, and in 2 million of them (car behind door 2) switching wins. So

$$
P(\text{switching wins} \mid \text{Monty opens door 3}) = \frac{2{,}000{,}000}{3{,}000{,}000} = \frac23 .
$$

Staying wins with probability 1/3.

**A different Monty.** Suppose instead that Monty does not know where the car is. He opens one of the two doors you did not pick, choosing at random, and this time the door shows a goat; the game continues only because he was lucky. Again count 6 million games. Each time, he picks door 2 or door 3 with probability 1/2, so he opens door 3 in 3 million of the 6 million games. With the car behind door 1, he opens door 3 in 1 million games and finds a goat; with the car behind door 2, he opens door 3 in 1 million games and finds a goat; with the car behind door 3, he opens door 3 in 1 million games and finds the car, which does not match the observation. So of the 2 million games in which he opened door 3 and showed a goat, 1 million have the car behind door 1 and 1 million behind door 2:

$$
P(\text{switching wins} \mid \text{door 3 opened, goat}) = \frac12 .
$$

The picture on the screen is identical in both versions, namely "you picked door 1, a goat is behind door 3", but the correct answers differ because the rule that produced the picture differs. This is the same lesson as the two-children problem.

**Fifty doors.** The lecture returns to the problem with a bigger cast: suppose Monty reveals all but door number 35 of 50 doors. Would you switch? Under the standard rules (he knows where the car is, never opens your door, never shows the car), your pick of one door has probability $1/50$ of being the car and the car is behind the other 49 doors with total probability $49/50$. Monty's action concentrates that whole $49/50$ onto the single door he left closed, so switching to door 35 wins with probability $49/50 = 0.98$. This makes the answer visible: it is hard to believe your first guess was lucky.

The interactive below lets you change the number of doors, the number opened, and the host's rule.

<!-- visual:i12-1 -->

Set the host to "knows and avoids the car" and watch switching rise to $(n-1)/n$ as the doors increase when all but one door are opened. Then switch the host to "opens at random": the picture on screen looks the same, but the switching advantage vanishes. Nothing about the doors changed; what changed was the rule that generated the information.

## 12.5 The sound of the dog not barking

### What is not said is evidence

Item 5 of the lecture takes its name from the Sherlock Holmes story in which the crucial clue is that a dog did *not* bark at night. Silence is data.

The slide's example: Bob brags about his high school football team and says it was ranked among the top 25 teams in Texas. What is the probability that it was one of the top 10? A naive reading treats "top 25" as a uniform random location among the 25 ranks, giving $10/25 = 40$ percent.

But think about why Bob said "top 25". If his team were in the top 10, he would have said "top 10", since that sounds better. By saying only "top 25", he *did not say* something he would probably have said if it were true. The slide pairs this example with advertising claims such as "33% more cleaning power than another popular brand", and the point is the same: the claim that is made tells you something about the claims that were *not* made.

The lecture gives no numerical answer to the question, so here is a model, the author's own. Suppose Bob's team's rank is equally likely to be any of 1 to 25 before we hear him speak, and Bob always reports the *smallest* bracket among "top 10" and "top 25" that contains his rank. Then "top 25" can be said only if the rank is between 11 and 25, and

$$
P(\text{top 10} \mid \text{said "top 25"}) = 0 .
$$

If instead Bob is careless, and a team in the top 10 would say "top 25" with probability 1/2 (and say "top 10" otherwise), while a team ranked 11 to 25 always says "top 25", then Bayes' rule gives

$$
P(\text{top 10} \mid \text{said "top 25"}) = \frac{10\cdot\tfrac{1}{25}\cdot\tfrac12}{10\cdot\tfrac{1}{25}\cdot\tfrac12 + 15\cdot\tfrac{1}{25}\cdot 1} = \frac{5}{5 + 15} = \frac14 .
$$

Neither answer is 40 percent. The correct answer depends on how Bob chooses his words, and in every plausible model, it is lower than the naive 10/25, because "top 25" is *less* likely to be said by a top-10 team than by a team ranked 11 to 25.

> **Worked example 12.2: reading the omission in a product claim**
>
> Beyond the course: this extends the slide's advertising examples with invented numbers.
>
> A brand of cleaner says on its box: "33% more cleaning power than another popular brand." The sentence leaves out *which* brand. A company whose product beat the market leader by 33 percent would very likely say "than the leading brand", because that claim sells better. By staying vague, the company is more likely to be one that could not make the stronger claim. Suppose, for illustration, that 20 percent of companies could honestly name the leader and would do so, and the rest could only beat a weak rival and would use the vague wording. Then the vague wording is used by 100 percent of the second group and 0 percent of the first, so on hearing it the probability that the leader was beaten falls from 20 percent to 0. The same sentence is much weaker evidence than it sounds.

### Segal's law and what you see

Item 7 of the lecture (placed between the heuristics and the pattern slides) is Segal's law: "a man with a watch knows what time it is; a man with two watches is never sure." Its corollary on the slide: a man with a watch refuses to believe the time given by a different watch. The lecture ties this to the idea Kahneman popularized as WYSIATI, *what you see is all there is*: people build the most coherent story from the information in front of them and do not ask what is missing. Related effects listed on the slide are hindsight bias, a bias toward an illusion of understanding, and premonitions and intuitions about the past. The dog that did not bark is the antidote: ask what a missing piece of information implies.

## 12.6 Heuristics: rules of thumb that mostly work

### What a heuristic is

Item 6 of the lecture says that we use heuristics to develop answers quickly. They are rules of thumb, and *as a rule of thumb they often work quite well.* A heuristic is not a bug. Judging that a crowded restaurant is probably good, or that a larger sample is more reliable, saves time and usually points the right way. A heuristic fails when the situation has a structure that the shortcut does not capture. The next three examples (with the kidney-cancer story inside the second) each pair a shortcut with the structure it misses.

### The birthday paradox

Twelve people are in a room. Which is more likely: (1) at least two of them share a birthday, or (2) all twelve were born in different months? Most people think that (2) sounds like the more likely event: there are 12 months and 12 people, after all, but 365 days.

**Computing.** Ignore leap years and assume that each of the 365 birthdays is equally likely and independent. The probability that all $n$ people have different birthdays is the product

$$
q_n = \frac{365}{365}\cdot\frac{364}{365}\cdots\frac{365-n+1}{365} = \prod_{k=0}^{n-1}\Bigl(1-\frac{k}{365}\Bigr) ,
$$

because the first person can have any birthday, the second must avoid 1 date, the third must avoid 2, and so on. The probability that at least two share a birthday is $1 - q_n$. For $n = 3$,

$$
1 - q_3 = 1 - \frac{364}{365}\cdot\frac{363}{365} \approx 0.0082 ,
$$

which is below 1 percent, as the slide says. For $n = 12$, the product gives $q_{12} \approx 0.833$, so $1 - q_{12} \approx 0.167 \approx 1/6$.

For the months, assume that each of 12 months is equally likely. The first person has any month; the second must avoid 1, and so on, so the chance that 12 people occupy 12 different months is $12!/12^{12}$. Compute $12! = 479{,}001{,}600$ and $12^{12} = 8{,}916{,}100{,}448{,}256$, which gives about $5.37 \times 10^{-5}$, that is, about 1 in 18,614. The slide says "less than 1/18,000" and this agrees. For the first three persons the chance of three different months is $(11/12)(10/12) = 110/144 \approx 0.764$, above 75 percent, again as on the slide.

So the answer to the 12-person question is decisive: a shared birthday (about one chance in six) is thousands of times more likely than 12 different months (about one chance in 18,600).

**Why the intuition fails.** Comparing 12 people with 365 days suggests that matches are rare. But what matters is the number of *pairs*. The next slide counts the links between people: 2 persons make 1 link, 3 persons make 3, 4 persons make 6, 12 persons make 66 and 16 persons make 120. In general $n$ people form $\binom{n}{2} = n(n-1)/2$ pairs, and each pair has a 1/365 chance of matching. Twelve people give $66/365 \approx 0.18$ expected matches, close to the true 0.167 (the expected value and the probability agree to first order when matches are rare). The shortcut "few people, many days" ignores that the number of opportunities grows *quadratically* with the number of people.

<!-- visual:f12-3 -->

> **Worked example 12.3: the 23-person room**
>
> Beyond the course: the lecture works with 12 people; the classic threshold is a short extension.
>
> The probability that $n$ people all have different birthdays is $q_n$ above. For $n = 22$, $q_{22} \approx 0.5243$, so the chance of a match is $0.4757$. For $n = 23$, $q_{23} \approx 0.4927$, so the chance of a match is $0.5073$. With 23 people a shared birthday is already more likely than not. The pair count supports this: $\binom{23}{2} = 253$ pairs, and $253/365 \approx 0.69$ expected matches. A direct check of the exponential approximation $1 - e^{-253/365} \approx 0.5000$ is very close to the exact $0.5073$.

The lecture's list item 10 recommends "interesting connections" as a memory aid and names this example: birthday paradox and coincidences. The connection is that an event that is surprising for *any particular* pair or person (say, a match with *your* birthday) is not surprising when it could have happened for *any* of many pairs. Coincidences are expected.

### The law of small numbers

A certain town is served by two hospitals. In the larger one about 45 babies are born each day and in the smaller one about 15. For a year each hospital records the days on which more than 60 percent of the babies born were boys. Which hospital records more such days: the larger, the smaller, or about the same (within 5 percent)? The slide contains the question only, under the heading "the law of small numbers"; the heading tells us the lesson, which is that sample size matters, and we compute the answer.

**Computing.** Model every birth as a boy with probability $1/2$, independently. In a hospital with $n$ births in a day, the number of boys $X$ has the binomial distribution with parameters $n$ and $1/2$. "More than 60 percent boys" means $X > 0.6n$.

- Smaller hospital, $n = 15$: $0.6 \times 15 = 9$, so the condition is $X \ge 10$. $P(X \ge 10) = \sum_{k=10}^{15}\binom{15}{k}/2^{15} = (3003 + 1365 + 455 + 105 + 15 + 1)/32768 = 4944/32768 \approx 0.1509$.
- Larger hospital, $n = 45$: $0.6 \times 45 = 27$, so the condition is $X \ge 28$, and $P(X \ge 28) \approx 0.0676$.

So the smaller hospital records such days about $0.1509/0.0676 \approx 2.2$ times as often (roughly 55 days a year versus 25). The reason is the **standard error**. The proportion of boys among $n$ births has mean $1/2$ and standard deviation

$$
\sqrt{\frac{p(1-p)}{n}} = \frac{1}{2\sqrt n} ,
$$

which is $0.129$ for $n = 15$ and $0.0745$ for $n = 45$. The 60 percent threshold is $0.775$ standard deviations above the mean in the small hospital but $1.34$ standard deviations above in the large one. Small samples are more variable, and extreme values are more likely there.

<!-- visual:f12-4 -->

**Kidney cancer.** The lecture applies this to a study of kidney-cancer incidence in 3,141 US counties. The counties with the *lowest* incidence were rural, sparsely populated and in traditionally Republican states, and the slide asks for the explanation. The follow-up slide supplies it: one would expect small counties to show larger variation, so the counties with the lowest incidence will be small counties, and so will the counties with the highest incidence. Small population, not rural life or political tradition, explains why they appear at *both* ends of the ranking. The error is trying to find a causal story for a pattern that sample size alone predicts.

**The law of very small numbers.** The slide adds three informal examples, marked as not in Kahneman's book: firing decisions are often based on a single mistake; we like or dislike someone based on a physical similarity to someone we like or dislike; and we draw conclusions about groups of people from the actions of very few of them. These are the same error with $n$ equal to 1.

> **Key idea: variation shrinks like one over the square root of n**
>
> For an average of $n$ independent observations, each with standard deviation $\sigma$, the standard deviation of the average is $\sigma/\sqrt n$. Quadrupling the sample size halves the spread. Extremes (best, worst, record highs, record lows) therefore come disproportionately from small samples.

### Regression to the mean

The lecture's slides on Israeli air-force flight instructors and on "the dice example, but in reverse order" are titled *regression to the mean*, but they contain only charts, not the explanation. The following is the author's own account of the idea.

Suppose each performance has two parts, a stable skill and a random luck component. Call a score $X = S + N$, where $S$ is skill with mean $\mu$ and variance $\sigma_S^2$, and $N$ is luck with mean 0 and variance $\sigma_N^2$, independent of $S$. On a second occasion the same person scores $X' = S + N'$ with fresh luck $N'$. The best straight-line prediction of $X'$ from $X$ (the least-squares line, a standard fact) has slope equal to $\operatorname{Cov}(X, X')/\operatorname{Var}(X)$, where the covariance measures how much $X$ and $X'$ move together. Because the luck terms are independent of everything else, $\operatorname{Cov}(X, X') = \operatorname{Var}(S) = \sigma_S^2$, and $\operatorname{Var}(X) = \sigma_S^2 + \sigma_N^2$. So

$$
\mathbb{E}[X' \mid X] \approx \mu + \rho\,(X - \mu), \qquad \rho = \frac{\sigma_S^2}{\sigma_S^2 + \sigma_N^2} ,
$$

(an equality when $S$ and $N$ are normal) where $\rho$ is strictly above 0 and at most 1 (it equals 1 only when there is no luck). The prediction for the next score lies *between* the extreme score just seen and the average. The more luck matters (the larger $\sigma_N^2$), the stronger the pull back to the mean.

> **Worked example 12.4: a performance review**
>
> Beyond the course: invented numbers, same structure as the lecture's topic.
>
> Employee scores on a test average $\mu = 100$. Skill has standard deviation $\sigma_S = 10$ and luck has standard deviation $\sigma_N = 10$, so $\rho = 100/(100 + 100) = 0.5$. A salesperson scores 130 in the first quarter. The prediction for the next quarter is $100 + 0.5 \times 30 = 115$, not 130. If she is praised and then scores 115, it is tempting to conclude that praise made her worse. If another salesperson scores 70 and is scolded, the prediction is $100 + 0.5(-30) = 85$, and an improvement from 70 to 85 is easily mistaken for proof that scolding works. Neither effect needs any cause beyond luck fading.
>
> A dice version needs no assumptions at all. The sum of two fair dice has mean 7. After observing a sum of 10 or more (probability $6/36 = 1/6$), the next roll's expected sum is still 7, since rolls are independent. The "skill" part is zero, $\rho = 0$, and all of the extreme score was luck.

## 12.7 Patterns, randomness and the gambler's fallacy

### Which of these is more likely?

The gender of six babies is observed in a hospital. Which of the following is more likely: (1) B B B G G G, (2) G G G G G G, or (3) B G B B G B? Under the usual model (boy or girl equally likely and independent), each *specific* sequence has probability $(1/2)^6 = 1/64$. All three are equally likely. Most people feel that the third looks "more random", and some feel the second is "impossible". The feeling is about the *category* "looks irregular", which contains many sequences, not about the single sequence in question. Out of 64 sequences, only 2 are all-the-same (G G G G G G and B B B B B B). The category "all the same" has probability $2/64$, and the category "looks mixed" has a large probability, but each single sequence in either category is equally likely.

### Do uniformly random points look uniform?

The next slides show two scatter plots on a 0 to 100 grid, labeled A and B, and ask whether uniform randomness looks like A, like B, or neither. The text extraction of the course does not preserve the point patterns and gives no answer, so we do not describe them. The general mathematical fact that such a slide is probing is this: independent uniform points *clump* and leave gaps, and an evenly spread arrangement is more regular than chance would usually produce.

### Which bit string is random?

The slide then shows three strings of 100 digits, A, B and C, with runs of zeros and ones highlighted, and asks which was generated uniformly at random (options: A, B, C, or all three). The slides do not state the answer, so we test the three strings ourselves. Reading the strings from the course text, each has 100 digits, and the number of ones in A, B, C is 51, 44, 49. The longest run of identical digits is 5 in all three. The number of *switches* (positions where a digit differs from the next) is 44, 50 and 56.

For 100 fair independent digits there are 99 adjacent pairs and each is a switch with probability 1/2, so the number of switches has mean $49.5$ and standard deviation $\sqrt{99}/2 \approx 4.97$. The three strings are at $-1.1$, $+0.1$ and $+1.3$ standard deviations, all unremarkable. The longest run in a fair sequence of 100 digits is at least 5 with probability about 0.97, at least 6 with probability about 0.81, and at least 7 with probability about 0.54. So a longest run of exactly 5 (probability about $0.97 - 0.81 = 0.16$) is on the short side of typical: the typical longest run is 6 or 7. A longest run of 5 or less has probability about 0.19, which is not rare enough to reject fairness, but it is a mild hint that the strings alternate slightly more than chance would. The three strings share this feature, so it cannot separate them from one another. Neither statistic gives strong evidence against any single string, and that is the lesson: a quick glance at "streaky" or "alternating" patterns is a poor test. We do not claim to know which answer the lecture intended. (Beyond the course: experiments on human judgment commonly find that people expect more alternation than fair sequences contain.) Our test does not prove a generator is random; it only fails to find evidence against randomness.

<!-- visual:f12-5 -->

### Streaks in sports and the gambler's fallacy

The lecture's slide on streaks says that the "hot hand" in basketball is nearly universally believed, that players are believed to have streaks in which they are more likely to make baskets, and that statistical analysis indicates this is almost entirely an illusion. That is the lecture's claim and we report it as such. The reasoning behind it is the one we have just seen: streaks of a given length occur in purely random sequences far more often than intuition says.

> **Warning: a beyond-the-course caveat**
>
> The strength of the "hot hand is an illusion" conclusion has been debated in later research. A 2018 reanalysis (Miller and Sanjurjo) argued that a standard method of testing for hot hands was itself biased in finite samples, so the original evidence was weaker than reported. We do not need to settle this. What the course's example shows, and what stays true, is that the *mere appearance* of streaks is not evidence of streakiness.

The opposite error is the **gambler's fallacy**: believing that after a run of heads, tails is "due". For a fair coin with independent tosses, $P(\text{tails on toss 51} \mid 50 \text{ heads}) = 1/2$, exactly. Both fallacies treat a short sequence as if it had to look like the long-run average: the hot-hand believer expects streaks to continue, and the gambler's-fallacy believer expects them to reverse. The law of large numbers says only that the *fraction* of heads approaches 1/2; it does not say the *count* is pulled back to equality. After 50 heads the count is 50 above even, and the expected excess after another million tosses is still 50.

The lecture's closing item 10 again recommends interesting connections, and lists views of randomness, streaks in sports and the gambler's fallacy, and finally seeing patterns and superstitions. The connection is that humans are pattern-detection machines, and a machine tuned to find patterns will find them in noise.

## 12.8 Prospect theory: how people actually choose

### Two choices with the same average

The lecture's ninth item turns from judging probabilities to choosing among risky options. Two problems are posed.

- Problem 1. Which do you choose? (1) \$900 for sure, or (2) a 90 percent chance to get \$1000.
- Problem 2. Which do you choose? (1) Lose \$900 for sure, or (2) a 90 percent chance to lose \$1000.

The slide gives no results, so we report only what we can compute. In Problem 1 the gamble pays \$1000 with probability 0.9 and \$0 with probability 0.1, so its expected value is $0.9 \times 1000 + 0.1 \times 0 = 900$. In Problem 2 the gamble loses \$1000 with probability 0.9 and \$0 with probability 0.1, for an expected value of $-900$. In *both* problems the sure option and the gamble have exactly the same expected value. A decision-maker who simply maximized expected monetary value, the rule we used on the decision trees of Chapter 11, would be indifferent in both. So any strong preference is information about how the person values risk.

Beyond the course: in the original experiments of Kahneman and Tversky (1979), for choices of this type, the majority of people chose the sure thing among gains and the gamble among losses. This pattern is what the lecture's two problems are designed to show, and it is the pattern that prospect theory was built to explain. We use it as the target of the next two subsections, but the slide itself does not report data.

### Why expected utility with a concave curve cannot explain both

The classical response to risk aversion is *expected utility*. Let $u(y)$ be the satisfaction from final wealth $y$ (we avoid the letter $w$, which Section 12.8 reserves for the probability-weighting function), and choose the option with the larger $\mathbb{E}[u(\text{wealth})]$. Risk aversion in the sense of preferring a sure amount to a gamble with the same average corresponds to a **concave** $u$ (the curve bends downward), because concavity means that for any two wealth levels $a$ and $b$ and any weight $\theta$ between 0 and 1,

$$
u\bigl(\theta a + (1-\theta) b\bigr) \;\ge\; \theta\,u(a) + (1-\theta)\,u(b) .
$$

(The value at the average is at least the average of the values; this is the definition of a concave function.) Let your current wealth be $W$ dollars.

- Problem 1: the sure option gives final wealth $W + 900$. The gamble gives $W + 1000$ with probability 0.9 and $W$ with probability 0.1, whose average is $0.9(W + 1000) + 0.1 W = W + 900$. Applying concavity with $\theta = 0.9$, $a = W + 1000$, $b = W$ gives $u(W + 900) \ge 0.9\,u(W + 1000) + 0.1\,u(W)$. The sure option is at least as good.
- Problem 2: the sure option gives $W - 900$. The gamble gives $W - 1000$ with probability 0.9 and $W$ with probability 0.1, whose average is $0.9(W - 1000) + 0.1 W = W - 900$. The same inequality with $a = W - 1000$ gives $u(W - 900) \ge 0.9\,u(W - 1000) + 0.1\,u(W)$. Again the sure option is at least as good.

So an expected-utility maximiser with a concave $u$ takes the sure thing in both problems; one with a convex $u$ takes the gamble in both. No single utility curve of wealth gives "sure thing for gains, gamble for losses" (Exercise 16 does this with square roots). To fit the pattern, the model must change what the curve is *about*.

### The ingredients of prospect theory

Beyond the course: the following model is from Tversky and Kahneman (1992), which is the standard quantitative form of prospect theory. The lecture mentions the topic through its two problems only.

1. **A reference point.** Outcomes are judged as gains and losses relative to a reference point (usually the status quo), not as final wealth. In the two problems above, the reference point is "no change", and \$900 is a gain in Problem 1 and a loss in Problem 2.
2. **A value function** $v$ that is concave for gains, convex for losses, and steeper for losses than for gains (**loss aversion**). With $x$ the gain or loss in dollars,

$$
v(x) = \begin{cases} x^{\alpha} & x \ge 0 \\ -\lambda\,(-x)^{\alpha} & x < 0 \end{cases}
$$

with $\alpha$ between 0 and 1 controlling the bend, and $\lambda > 1$ the loss-aversion coefficient. Their estimates were $\alpha = 0.88$ and $\lambda = 2.25$ (the paper uses a separate exponent for losses, also estimated as 0.88, and we use one symbol for both).

3. **Probability weighting.** People respond to a *weighted* probability $w(p)$ instead of $p$. The estimated form is

$$
w(p) = \frac{p^{\gamma}}{\bigl(p^{\gamma} + (1-p)^{\gamma}\bigr)^{1/\gamma}} ,
$$

with $\gamma \approx 0.61$ for gains and $\gamma \approx 0.69$ for losses. This curve overweights small probabilities (for $\gamma = 0.61$, $w(0.1) = 0.186$) and underweights moderate and large ones ($w(0.5) = 0.421$, $w(0.9) = 0.712$, $w(0.99) = 0.912$). The result is a *certainty effect*: moving from 99 percent to 100 percent matters far more than moving from 50 percent to 51 percent.

For a gamble that gives amount $x$ with probability $p$ and nothing otherwise, the **prospect value** is simply $V = w(p)\,v(x)$, and the option with the larger $V$ is chosen. (For gambles with several outcomes the theory uses a cumulative form that we do not need here.) A sure amount $x$ has $V = v(x)$ because its weight is 1.

<!-- visual:f12-6 -->

The figure shows the two curves. On the left you see the value function: rising but flattening for gains, and falling about 2.25 times as steeply to the left of the origin. On the right is the weighting curve, which starts above the diagonal at small $p$ and falls below it for larger $p$. Notice that the two bends are the whole model: no new principle is required beyond a reference point and two curves.

> **Worked example 12.5: the lecture's two problems, computed**
>
> Use $\alpha = 0.88$, $\lambda = 2.25$, $\gamma = 0.61$ for gains and $\gamma = 0.69$ for losses.
>
> **Problem 1 (gains).** Sure option: $V = v(900) = 900^{0.88} \approx 397.86$. Gamble: the weight is $w(0.9) = 0.7117$ and $v(1000) = 1000^{0.88} \approx 436.52$, so $V = 0.7117 \times 436.52 \approx 310.68$. Since $397.86 > 310.68$, the sure option wins. (The gamble loses on two counts: the concave $v$ shrinks the \$1000 prize, and $w(0.9)$ shrinks the 90 percent chance.)
>
> **Problem 2 (losses).** Sure option: $V = v(-900) = -2.25 \times 900^{0.88} \approx -895.19$. Gamble: the weight is $w(0.9) = 0.7749$ (with $\gamma = 0.69$), and $v(-1000) = -2.25 \times 436.52 \approx -982.16$, so $V = 0.7749 \times (-982.16) \approx -761.08$. Since $-761.08 > -895.19$, the gamble wins. (Now the shrinking works for the decision-maker: a 90 percent chance of loss counts as only 77 percent, and the curve is flatter for large losses than the sure loss.)
>
> The same two curves, with no change of parameters, produce the sure thing for gains and the gamble for losses. Compare with Section 12.8's earlier result, that no concave utility can.

Try the model yourself with the interactive below. Change the sizes, the probability and the three parameters, and watch which option wins. Setting $\lambda = 1$, $\alpha = 1$ and $\gamma = 1$ turns the model back into expected monetary value, where the two options in each problem tie.

<!-- visual:i12-2 -->

### Loss aversion and the mixed gamble

Loss aversion has a clean prediction. Offer a coin flip: win $x$ dollars on heads, lose 100 dollars on tails. Ignoring probability weighting (both outcomes have probability 1/2), the value is $0.5\,x^{\alpha} - 0.5\,\lambda\,100^{\alpha}$. It is positive if and only if $x^{\alpha} > \lambda\,100^{\alpha}$, that is, $x > \lambda^{1/\alpha}\cdot 100$. With the estimates above, $2.25^{1/0.88} \approx 2.51$, so a person must be offered about \$251 to risk \$100 on a fair coin, even though the expected value would be positive from \$100 upwards. For example, win \$150 or lose \$100 has expected value +\$25 but prospect value $0.5 \times 150^{0.88} - 0.5 \times 2.25 \times 100^{0.88} \approx 41.11 - 64.74 = -23.63$, and the gamble is rejected.

## 12.9 Assumptions, limits and how to help yourself

**What the lecture's analyses assume.** The calculations in Sections 12.2 to 12.7 use *models*: fair coins, independent births, equally likely birthdays, uniform months. Real birthdays are not exactly uniform and real hospitals do not have fixed birth probabilities. These departures change the numbers a little, not the conclusions, but you should always know which assumptions your numbers rest on. The lecture's own list of dangerous assumptions, independence and equal likelihood, applies to the lecture's models too.

**What counts as "an error".** In most examples above, the intuitive answer is the correct answer to a *different* question (the two-children problem when the parent mentions a random child, the Monty Hall problem with a host who guesses). Calling the intuition irrational is too strong. It is more accurate to say that the shortcut answers the question that is usually being asked in daily life, and that formal probability problems often ask another.

**What prospect theory is and is not.** The values $\alpha = 0.88$, $\lambda = 2.25$ and $\gamma = 0.61$, $0.69$ are estimates from one set of experiments with particular participants and stakes. Other studies find different values, and individuals vary. The theory is *descriptive*: it summarizes how people choose, not how they should. A decision-maker who wants to maximize expected value (a firm that makes thousands of independent bets, say) has reason to avoid loss aversion on small stakes, where the long-run average is what matters. The decision tree of Chapter 11 remains the right *normative* tool; this chapter explains why people will often not follow it by instinct.

**Practical defences, from the lecture's own list.**

- Use the law of large numbers to turn conditional probability into counting (Section 12.3).
- Ask "what would Bayes say?" and check independence and equal likelihood.
- Ask how the information reached you and what was not said (Sections 12.4 and 12.5).
- Draw a picture, such as the tiles in f12-1, or the grid of pairs in the birthday problem.
- Look for connecting examples (coincidences, streaks, superstitions) that make the same structure memorable.

## 12.10 Exercises

1. **(Computation)** Six numbers are drawn at random, each from 0 to 49, with repeats allowed. What is the probability of getting exactly the sequence 3, 17, 17, 40, 8, 25? Compare with the 10-number sequence of Section 12.2.
2. **(Concept)** A lottery picks 6 distinct numbers from 1 to 49. A friend says a ticket with 1, 2, 3, 4, 5, 6 is much less likely to win than a ticket with 8, 19, 23, 31, 40, 47. Is the friend right? Compute the probability of each ticket, and explain which true statement the friend's feeling is really about.
3. **(Computation)** Adapt Worked example 12.1: the match statistic is $10^{-6}$ again, a true source always matches, and nothing separates Doe from the other candidates. Compute the probability that Doe is the source if the pool of candidates is (a) 2,000,000 people and (b) 500 people.
4. **(Computation)** Four coins: one with two heads, one with two tails, and two fair coins (head and tail). You pick one at random, toss it, and it lands heads. (a) What is the probability that it is the two-headed coin? Check by counting 8 million cases. (b) If you toss the same coin again, what is the probability of heads?
5. **(Computation)** A coin is two-headed with prior probability $p_0$ and otherwise fair. It is tossed 10 times and lands heads every time. Find the posterior probability that it is two-headed for (a) $p_0 = 10^{-3}$ and (b) $p_0 = 10^{-6}$. Compare with the 50-toss case of Section 12.4.
6. **(Computation)** A parent has two children. Find the probability that both are boys if the parent says (a) "the older one is a boy", and (b) "at least one is a boy born on a Tuesday". For (b), assume each child is independently a boy or girl with probability 1/2 and is born on each of the seven weekdays with probability 1/7, and that the statement is a property of the family.
7. **(Concept)** In the three-door game you pick door 1. This host knows where the car is and opens the *highest-numbered* door that is not yours and hides a goat. Count 6 million games. Find the probability that switching wins (a) given that he opens door 3 and (b) given that he opens door 2. Compare with the standard host.
8. **(Proof)** There are $n$ doors, you pick door 1, and a knowing host opens $k$ of the other doors, chosen at random among the goat doors (so $0 \le k \le n-2$). Prove that if a specific other unopened door is $d$, then $P(\text{car behind } d) = (n-1)/\bigl(n(n-1-k)\bigr)$, and that the car is behind your door with probability $1/n$. Evaluate for $n = 10$ and $k = 3$, and check that $k = n-2$ recovers $(n-1)/n$.
9. **(Computation)** In the football example, let the rank be uniform on 1 to 25 before Bob speaks. A team in the top 10 would say "top 25" with probability 0.3 (and say "top 10" otherwise); a team ranked 11 to 25 always says "top 25". Compute the probability that the team is in the top 10 given that Bob says "top 25".
10. **(Computation)** Five people are in a room. Compute (a) the probability that all five were born in different months (12 equally likely months), and (b) the probability that at least two share a birthday (365 equally likely days). Which is more likely?
11. **(Proof)** Let $n$ people have independent, uniformly distributed birthdays among 365 days. Let $M$ be the number of pairs of people with the same birthday. Prove that $\mathbb{E}[M] = \binom{n}{2}/365$, and find the smallest $n$ for which $\mathbb{E}[M] \ge 1$. Why is this not the same as the smallest $n$ with a match probability of at least 1/2?
12. **(Computation)** Redo the two-hospital problem of Section 12.6 with the threshold "more than 70 percent of the babies born were boys" (daily births 15 and 45, each birth a boy with probability 1/2). Compute both probabilities and their ratio.
13. **(Proof)** Let $X_1, \dots, X_n$ be independent with common variance $\sigma^2$. Prove that the sample mean has variance $\sigma^2/n$. Apply this to the proportion of boys among $n = 15$ and $n = 45$ births, and then to two counties whose populations differ by a factor of 100.
14. **(Application)** Test scores have mean $\mu = 50$, skill standard deviation 6 and luck standard deviation 8. (a) Compute $\rho$ and the predicted next score for someone who scored 80 and for someone who scored 20. (b) What luck standard deviation would make $\rho = 0.9$?
15. **(Computation)** Six babies are born, each independently a boy or girl with probability 1/2. Let $K$ be the number of positions at which the sex differs from the previous baby. Find $P(K = k)$ for $k = 0, 1, \dots, 5$, and the value of $K$ for the sequences B B B G G G, G G G G G G and B G B B G B. Verify the six probabilities sum to 1.
16. **(Concept)** Take $u(w) = \sqrt{w}$ and wealth $W = 2000$. Compute the expected utility of both options in Problem 1 and in Problem 2 of Section 12.8, and say which option an expected-utility maximiser chooses. Why does the result not depend on the particular $u$ as long as it is concave?
17. **(Application)** Use $\alpha = 0.88$, $\lambda = 2.25$, $\gamma = 0.61$ for gains. (a) Compute the prospect value of "a 95 percent chance of \$1000" and compare with \$900 for sure. (b) The probability of \$1000 is raised to 99 percent: compare again, and say what this shows about the certainty effect. (c) How large must the win $x$ be for a 50/50 gamble "win $x$ or lose \$100" to have positive value if probabilities are not weighted?

### Solutions

> **Solution 12.1**
>
> Each of the 6 draws has 50 equally likely outcomes, independently, so the probability is $50^{-6} = 1/15{,}625{,}000{,}000 = 6.4 \times 10^{-11}$, about 1 in 15.6 billion. The 10-number sequence has probability $100^{-10} = 10^{-20}$, which is $6.4 \times 10^{9}$ times smaller. Both are tiny because the number of possible sequences is huge, not because these sequences are special: every sequence of the same kind has the same probability.

> **Solution 12.2**
>
> The number of possible tickets is $\binom{49}{6} = 13{,}983{,}816$, and each ticket is equally likely to be the drawn one, so both tickets have probability $1/13{,}983{,}816 \approx 7.15 \times 10^{-8}$. The friend is wrong. The feeling is about *categories*: "six consecutive numbers" is a pattern that looks special, and the category "six numbers that look haphazard" contains almost every ticket. A different statement that could be true is about *other* players: if many of them choose such an obvious pattern, a win would be shared among more people. That concerns other people's choices, not the probability of winning.

> **Solution 12.3**
>
> With prior $1/N$ and $N - 1$ other candidates each matching with probability $10^{-6}$, the expected number of other matches is $(N-1) \times 10^{-6}$, and $P(H \mid E) = 1/\bigl(1 + (N-1)10^{-6}\bigr)$.
>
> (a) $N = 2{,}000{,}000$: $(N - 1) \times 10^{-6} = 1.999999$, so $P = 1/2.999999 \approx 0.3333$.
>
> (b) $N = 500$: $499 \times 10^{-6} = 0.000499$, so $P = 1/1.000499 \approx 0.9995$.
>
> The same statistic gives 33 percent in one case and 99.95 percent in the other, because the prior and the number of alternative candidates differ.

> **Solution 12.4**
>
> (a) Eight labeled sides are equally likely: A1, A2 (two-headed coin A), B1, B2 (two tails), C1 (head), C2 (tail), D1 (head), D2 (tail). Among 8 million cases, heads occur for A1, A2, C1, D1, which is about 4 million cases, and 2 million of them are coin A. So the probability is $2/4 = 1/2$. Bayes agrees: $P(H) = \tfrac14(1 + 0 + \tfrac12 + \tfrac12) = \tfrac12$, so $P(A \mid H) = (\tfrac14 \cdot 1)/\tfrac12 = \tfrac12$.
>
> (b) Given heads, the coin is A with probability 1/2 (heads again with probability 1) and a fair coin with probability 1/2 (heads again with probability 1/2, since tosses are independent given the coin). So $P(\text{heads again}) = \tfrac12 \cdot 1 + \tfrac12 \cdot \tfrac12 = \tfrac34$.

> **Solution 12.5**
>
> The two-headed coin gives ten heads with probability 1, the fair coin with probability $2^{-10} = 1/1024$. So $P(T \mid D) = p_0/\bigl(p_0 + (1 - p_0)/1024\bigr)$.
>
> (a) $p_0 = 10^{-3}$: $0.001/(0.001 + 0.999/1024) = 1024/(1024 + 999) = 1024/2023 \approx 0.506$.
>
> (b) $p_0 = 10^{-6}$: $10^{-6}/(10^{-6} + 0.999999/1024) \approx 0.00102$.
>
> After 50 heads the same prior $10^{-6}$ gave $0.99999999911$; after 10 heads it is only about 0.1 percent. The *amount* of evidence matters: each extra head multiplies the odds in favor of the trick coin by 2, so 40 more heads multiply them by $2^{40} \approx 10^{12}$.

> **Solution 12.6**
>
> (a) Among the four equally likely orders B-B, B-G, G-B, G-G (older first), "the older is a boy" leaves B-B and B-G, so the probability of two boys is 1/2.
>
> (b) Each child has 14 equally likely types (sex and weekday), so there are $14^2 = 196$ equally likely ordered pairs. Pairs with no Tuesday boy: each child avoids the type "boy on Tuesday" in 13 ways, giving $13^2 = 169$. So the pairs with at least one Tuesday boy number $196 - 169 = 27$. Among them, pairs where both are boys: both boys is $7 \times 7 = 49$ pairs, of which the ones with no Tuesday boy are $6 \times 6 = 36$, leaving $49 - 36 = 13$. So the probability is $13/27 \approx 0.481$.
>
> The more specific the statement, the closer the answer is to 1/2, because naming a particular child-type makes it unlikely that both children were the named type.

> **Solution 12.7**
>
> Six million games, you pick door 1. Car behind door 1 (2 million): both doors 2 and 3 hide goats, so he opens the higher-numbered one, door 3. Car behind door 2 (2 million): he must avoid door 2, so he opens door 3. Car behind door 3 (2 million): he must avoid door 3, so he opens door 2.
>
> (a) He opens door 3 in $2 + 2 = 4$ million games, in 2 million of which the car is behind door 2. Switching wins with probability $2/4 = 1/2$.
>
> (b) He opens door 2 in 2 million games, all with the car behind door 3. Switching to door 3 wins with probability 1.
>
> The standard host gives 2/3 whichever door he opens. Here the answer depends on which door the host opens, because his rule is predictable. The overall probability that switching wins is $(2/4)(4/6) + (1)(2/6) = 2/3$, the same as for the standard host: the average over what you might see is unchanged, but each individual observation changes your odds.

> **Solution 12.8**
>
> Fix a specific set $O$ of $k$ opened doors, not containing door 1, and a specific unopened door $d \ne 1$. We compare the probability of what we saw (the host opened exactly $O$) under each possible car location. Each car location has prior $1/n$.
>
> Car behind door 1: the host chooses $k$ doors among the other $n - 1$, which are all goats, so $P(O) = 1/\binom{n-1}{k}$.
>
> Car behind an unopened door $d \ne 1$ (there are $n - 1 - k$ such doors): the host chooses $k$ doors among the $n - 2$ goat doors that remain, so $P(O) = 1/\binom{n-2}{k}$.
>
> Car behind an opened door: probability 0 because the host never shows the car.
>
> Use $\binom{n-1}{k} = \binom{n-2}{k}\,\dfrac{n-1}{n-1-k}$ (the identity $\binom{m+1}{k} = \binom{m}{k}\frac{m+1}{m+1-k}$ with $m = n-2$). Multiply every likelihood by $n\binom{n-2}{k}$. Then the car-behind-door-1 term becomes $(n-1-k)/(n-1)$ and each unopened door $d$ gets the term 1. The total is $(n-1-k)/(n-1) + (n-1-k) = (n-1-k)\,n/(n-1)$. So
>
> $P(\text{car behind } d) = \dfrac{1}{(n-1-k)\,n/(n-1)} = \dfrac{n-1}{n(n-1-k)}$, and $P(\text{car behind door 1}) = \dfrac{(n-1-k)/(n-1)}{(n-1-k)\,n/(n-1)} = \dfrac1n$.
>
> For $n = 10$, $k = 3$: $9/(10 \times 6) = 0.15$ for each of the 6 unopened other doors, and $0.1$ for your door; check $6 \times 0.15 + 0.1 = 1$. For $k = n - 2$ there is exactly one other unopened door, and the formula gives $(n-1)/(n \cdot 1) = (n-1)/n$.

> **Solution 12.9**
>
> Multiply prior by likelihood. Top-10 ranks: $10 \times \tfrac{1}{25} \times 0.3 = 0.12$. Ranks 11 to 25: $15 \times \tfrac1{25} \times 1 = 0.6$. The probability that the team is in the top 10 is $0.12/(0.12 + 0.6) = 1/6 \approx 0.167$, well below the naive $10/25 = 0.4$.

> **Solution 12.10**
>
> (a) $\dfrac{12 \cdot 11 \cdot 10 \cdot 9 \cdot 8}{12^5} = \dfrac{95{,}040}{248{,}832} = \dfrac{55}{144} \approx 0.382$.
>
> (b) $1 - \dfrac{365 \cdot 364 \cdot 363 \cdot 362 \cdot 361}{365^5} \approx 1 - 0.9729 = 0.0271$.
>
> Different months is much more likely (0.38 against 0.027). Between 5 and 12 people the order reverses: with 12 people the match probability is 0.167 and different months only $5 \times 10^{-5}$.

> **Solution 12.11**
>
> For each pair $\{i, j\}$ let $I_{ij} = 1$ if they share a birthday and $0$ otherwise, so $M = \sum I_{ij}$ over the $\binom{n}{2}$ pairs. Condition on person $i$'s birthday; person $j$ matches it with probability $1/365$, so $P(I_{ij} = 1) = 1/365$ and $\mathbb{E}[I_{ij}] = 1/365$. The expectation of a sum is the sum of expectations (this holds even though the $I_{ij}$ are not mutually independent: if persons 1 and 2 match and persons 1 and 3 match, then 2 and 3 must match), so $\mathbb{E}[M] = \binom n2/365$.
>
> $\binom{27}{2} = 351 < 365$ and $\binom{28}{2} = 378 \ge 365$, so the smallest $n$ is 28. The match probability reaches 1/2 already at $n = 23$ (where $\mathbb{E}[M] = 253/365 \approx 0.69$), because $M$ can be 2 or more: having several matches at once is possible, which makes $\mathbb{E}[M]$ larger than $P(M \ge 1)$. At $n = 28$ the match probability is about 0.654.

> **Solution 12.12**
>
> "More than 70 percent": for $n = 15$, $0.7 \times 15 = 10.5$, so at least 11 boys: $P = (1365 + 455 + 105 + 15 + 1)/32768 = 1941/32768 \approx 0.0592$. For $n = 45$, $0.7 \times 45 = 31.5$, so at least 32 boys: $P \approx 0.0033$. The ratio is $0.0592/0.0033 \approx 17.9$. The further the threshold lies in the tail, the more dramatically the smaller hospital dominates, compared with the ratio of about 2.2 at 60 percent.

> **Solution 12.13**
>
> Independence gives $\operatorname{Var}(X_1 + \dots + X_n) = \sum \operatorname{Var}(X_i) = n\sigma^2$. Dividing a random variable by $n$ divides its variance by $n^2$, so $\operatorname{Var}(\bar X) = n\sigma^2/n^2 = \sigma^2/n$ and the standard deviation is $\sigma/\sqrt n$.
>
> For a single birth indicator (1 for a boy), $\sigma^2 = p(1-p) = 1/4$, so $\sigma = 1/2$. For $n = 15$ the standard deviation of the proportion is $0.5/\sqrt{15} \approx 0.129$; for $n = 45$ it is $0.5/\sqrt{45} \approx 0.0745$. The ratio is $\sqrt{3} \approx 1.73$ because $45 = 3 \times 15$.
>
> Counties 100 times smaller have a standard deviation of the incidence rate $\sqrt{100} = 10$ times larger. A county of 10,000 people could easily show a rate far from the national average by chance alone, and it can be at either extreme.

> **Solution 12.14**
>
> (a) $\rho = 36/(36 + 64) = 0.36$. For a score of 80, the prediction is $50 + 0.36 \times 30 = 60.8$; for a score of 20, it is $50 + 0.36 \times (-30) = 39.2$.
>
> (b) $\rho = \sigma_S^2/(\sigma_S^2 + \sigma_N^2) = 0.9$ gives $\sigma_N^2 = \sigma_S^2(1/\rho - 1) = 36 \times (1/0.9 - 1) = 4$, so $\sigma_N = 2$. Check: $36/(36 + 4) = 0.9$. When luck is small, scores are consistent and extreme scores persist.

> **Solution 12.15**
>
> A sequence is determined by its first sex (2 choices) and by which of the 5 adjacent pairs are switches (choose $k$ of 5). So there are $2\binom5k$ sequences with $K = k$, each with probability $1/64$, and $P(K = k) = 2\binom5k/64 = \binom5k/32$. The values are $1/32, 5/32, 10/32, 10/32, 5/32, 1/32$ for $k = 0, \dots, 5$, which sum to $32/32 = 1$.
>
> B B B G G G has $K = 1$. G G G G G G has $K = 0$. B G B B G B switches at B-G, G-B, B-G, G-B (4 pairs) and not at B-B, so $K = 4$. The classes have probabilities $5/32$, $1/32$, $5/32$, yet each individual sequence has probability $1/64$ (the class $K = 1$ has 10 sequences). "All the same" is rare as a class (probability 1/32) because it contains only 2 sequences, not because either is less likely than the others.

> **Solution 12.16**
>
> Problem 1: the sure option gives $\sqrt{2900} \approx 53.852$. The gamble gives $0.9\sqrt{3000} + 0.1\sqrt{2000} \approx 0.9(54.772) + 0.1(44.721) = 53.767$. The sure option wins. Problem 2: the sure option gives $\sqrt{1100} \approx 33.166$; the gamble gives $0.9\sqrt{1000} + 0.1\sqrt{2000} \approx 0.9(31.623) + 0.1(44.721) = 32.933$. The sure option wins again.
>
> The result holds for any concave $u$ because, as in Section 12.8, each sure amount equals the average of its gamble's outcomes and concavity says $u(\text{average}) \ge \text{average of } u$. Hence the typical answer "sure thing for gains, gamble for losses" cannot come from a concave utility of final wealth.

> **Solution 12.17**
>
> (a) $w(0.95) = 0.95^{0.61}/\bigl(0.95^{0.61} + 0.05^{0.61}\bigr)^{1/0.61}$. Numerically $w(0.95) \approx 0.793$, so $V \approx 0.793 \times 436.52 \approx 346.24$. The sure \$900 has $V = 397.86$, so the sure amount is still preferred even though the gamble's expected value is \$950.
>
> (b) $w(0.99) \approx 0.912$ and $V \approx 0.912 \times 436.52 \approx 397.92$, which now just exceeds 397.86. At 99 percent the gamble is barely preferred. The weighting function puts the indifference point at $p \approx 0.990$: the gamble must be almost certain before it beats a sure amount that is 10 percent smaller. This is the certainty effect.
>
> (c) $0.5\,x^{0.88} - 0.5 \cdot 2.25 \cdot 100^{0.88} > 0$ gives $x > 2.25^{1/0.88} \times 100 \approx 251.3$. A fair coin flip needs a prize of about \$251 to compensate for a \$100 loss.

## 12.11 Summary

The lecture's list is a list of ways that a correct probability and the number in your head can differ. Probability does not work backwards: $P(\text{data} \mid \text{hypothesis})$ is not $P(\text{hypothesis} \mid \text{data})$, and Bayes' rule needs a prior. Independence and equal likelihood are the assumptions most often wrong after new information arrives, and counting equally likely cases (the law of large numbers in disguise) is the safest way to condition. The same words can come from different processes (the parent who mentions a child, the host who guesses), so always ask how information reached you and what was left unsaid. Shortcuts such as "few people, many days" or "sample size does not matter" fail because pairs grow quadratically and variation shrinks only like $1/\sqrt n$. Extreme scores regress toward the mean, and random sequences contain streaks. Finally, prospect theory adds a reference point, a loss-averse value function and a probability-weighting curve to describe how people choose when the probabilities are right.

- A tiny probability for something that has already happened is not evidence; compare explanations with Bayes' rule.
- To condition, draw a table of equally likely cases and keep only the rows consistent with what you saw.
- The information you receive depends on the rule that produced it: Monty Hall, two children and the "top 25" claim all turn on that rule.
- The chance of a birthday match is governed by the number of pairs, $\binom n2$; the variability of an average falls like $\sigma/\sqrt n$.
- Extremes come from small samples and from luck, and regress to the mean on repetition.
- Concave utility of wealth cannot explain "sure thing for gains, gamble for losses"; a reference point with loss aversion and probability weighting can.

## Sources

Course materials (MIT OpenCourseWare, 15.053 Optimization Methods in Management Science, Spring 2013, James B. Orlin, https://ocw.mit.edu/courses/15-053-optimization-methods-in-management-science-spring-2013/):

- Lectures 20 and 21, "Why is elementary probability so hard to understand? A top 10 list" (behavioral economics slides, May 9 and 11, 2013): the 10-random-numbers exercise, DNA, fingerprint, three-coin, 50-heads, two-children, Monty Hall, football ranking and advertising claims, birthday paradox, hospitals and kidney-cancer counties, Segal's law, WYSIATI, patterns and randomness, streaks, regression to the mean (titles only), the prospect-theory Problems 1 and 2, and the summary.
- Chapter 11 of this book (decision trees and Bayes' rule) for the earlier treatment of conditional probability and expected value.

Author-created material beyond the course: Worked examples 12.1 (numerical fingerprint model), 12.2, 12.3, 12.4, the "top 25" probability models, the regression-to-the-mean model and Exercises 1 to 17 and their solutions. The slides carry questions but, for most problems, no answers; every answer in this chapter is recomputed by the verification script.

External references (supplementary, not from the course):

- Kahneman, D. and Tversky, A. (1979), "Prospect theory: an analysis of decision under risk", Econometrica 47(2), 263-291.
- Tversky, A. and Kahneman, D. (1992), "Advances in prospect theory: cumulative representation of uncertainty", Journal of Risk and Uncertainty 5, 297-323 (the parameter estimates $\alpha = 0.88$, $\lambda = 2.25$ and the weighting form with $\gamma = 0.61$, $0.69$).
- Kahneman, D. (2011), Thinking, Fast and Slow (the source of "what you see is all there is" and the law of small numbers, which the slides cite).
- Miller, J. B. and Sanjurjo, A. (2018), "Surprised by the hot hand fallacy? A truth in the law of small numbers", Econometrica 86(6), 2019-2047.
