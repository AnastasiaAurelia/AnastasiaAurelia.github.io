## 1.1 Two friends, one hour, and no formula

Two friends agree to meet at the library entrance some time between noon and 1 p.m. Neither is punctual, so each arrives at some unpredictable moment in that hour. Each promises to wait 20 minutes and then leave. How likely is it that they actually meet?

You cannot look this up, and you cannot solve it by a formula until you have said precisely what you mean. What exactly can happen? What does "unpredictable" mean: is a 12:05 arrival as likely as a 12:55 one? And once those questions are answered, what rule turns the answer into a number between 0 and 1?

This chapter builds the answer to those questions. Every probability problem in the course, from coin flips to noisy communication channels, is set up in the same two steps (Lecture 1 of MIT 6.041SC, Tsitsiklis):

1. Describe everything that may happen in the experiment. This list, treated as a set, is the **sample space** $\Omega$.
2. Say how likely things are, by assigning a number to each *event* (a set of possible outcomes) in a way that obeys a short list of consistency rules, the **axioms of probability**. The resulting assignment is the **probability law**.

Together these two objects form a **probabilistic model**. Once you hold a model, Tsitsiklis stresses that you can answer any question about it: identify the event the question describes, then calculate. The rest of the course is largely about better ways to calculate and to build models. This chapter is about what a model *is*, what it must satisfy, and the two basic families you will use constantly: discrete models, where probabilities come from counting, and continuous uniform models, where probabilities come from length and area.

By the end you will be able to solve the library problem above in two different ways, and you will know why the answer is $5/9$ for 20 minutes of patience and why a sum of "probability zero" pieces can still make probability one.

Lecture 1 is also explicit about the style of the course: the aim is to understand what formulas mean, so that you can still use them a year later, and the hard part of most problems is deciding which formula to use. We will follow that spirit and derive nearly every rule from the axioms instead of memorising it.

## 1.2 Sample spaces: listing what can happen

### Experiment and outcome

By an **experiment** we mean anything that happens whose result is uncertain: flipping a coin, rolling a die, watching where a dart lands, waiting for a bus. An **outcome** is one complete possible result of the whole experiment. The **sample space** $\Omega$ (capital Greek omega) is the set of all possible outcomes. For a single coin flip,

$$
\Omega = \{H, T\}.
$$

Lecture 1 puts the requirement on this list in two phrases that are worth learning exactly.

- **Collectively exhaustive**: whatever happens, the result is one of the listed outcomes. You have not forgotten a possibility.
- **Mutually exclusive**: at the end of the experiment you can point to *exactly one* listed outcome and say "that is what happened". No two listed outcomes can both be true.

Both conditions are about the list, not about likelihood. A list can be valid even if some outcomes are almost impossible; it just must have no gaps and no overlaps.

> **Worked example 1.1: valid and invalid lists**
>
> You roll an ordinary six-sided die once and note the face. Consider four candidate lists.
>
> List 1: $\{1, 2, 3, 4, 5, 6\}$. Every roll gives one of these, and no roll gives two of them. Valid.
>
> List 2: $\{\text{even}, \text{prime}\}$. The roll 2 is both even and prime, so the entries overlap (not mutually exclusive). The roll 1 is neither, so there is a gap (not collectively exhaustive). Invalid on both counts.
>
> List 3: $\{\text{odd}, \text{even}\}$. Every face is exactly one of the two. Valid, but coarse: it cannot distinguish 2 from 6.
>
> List 4: $\{1, 2, 3, 4, 5, 6, \text{cocked die}\}$. Valid. A cocked die shows no face, so this outcome overlaps none of the others. Adding a genuinely separate outcome, however unlikely, never breaks the requirements; likelihood plays no part in them.

### The art of granularity

Lists 1 and 3 above are both legitimate sample spaces for the same die. Which one is right depends on the question you want to answer. Lecture 1 calls this the *art* of choosing the **right granularity**, the right amount of detail.

Tsitsiklis's own example is deliberately frivolous. For one flip of a coin you could use $\{H, T\}$, or you could use the three outcomes "heads", "tails and it is raining", "tails and it is not raining". Both lists are mutually exclusive and collectively exhaustive. If you believe the coin has nothing to do with the weather, you keep the small space. If you had some superstition that rain affects the coin, you might keep the larger one. The point is general: every real situation has "zillions of details", and building a model means choosing which to keep and which to neglect.

A map is a useful analogy. A map of a city leaves out most of the city, and which details it keeps depends on whether you are driving or walking. The analogy fails in one respect: a map cannot show a detail it was not drawn with, whereas you can always refine a sample space later. A finer space (separate the 12:00–12:30 arrivals into 12:00–12:15 and 12:15–12:30, say) never contradicts a coarser one, but it does demand more probabilities to be specified.

### Sequential experiments and trees

Many experiments have stages: roll, then roll again; flip, flip, flip. Lecture 1 insists on a point of vocabulary that prevents confusion later. Rolling a die twice is **one** experiment, not two repetitions of a small one. The result of the first roll is a *stage result*; the **outcome** is the whole record of all stages.

To keep pictures small, the lecture uses a four-sided die (a tetrahedron) whose roll gives one of $1, 2, 3, 4$. Roll it twice and let $X$ be the first result and $Y$ the second. Then

$$
\Omega = \{(x, y) : x, y \in \{1, 2, 3, 4\}\},
$$

which has $4 \times 4 = 16$ elements. The outcome $(2, 3)$, a 2 followed by a 3, is different from $(3, 2)$. If you were playing a board game that only counted the total, you might not care; but a model that records everything that happened must distinguish them. A description such as "a two and a three in either order" is not a single outcome at all: it is an *event*, made of the two outcomes $(2,3)$ and $(3,2)$ (Section 1.3).

There are two ways to draw this sample space. One is a grid with $X$ on the horizontal axis and $Y$ on the vertical axis, one dot per outcome. The other is a **tree**: the first stage branches into four results, and from each of those the second stage branches into four more. Each root-to-leaf path is exactly one outcome and each outcome is exactly one path, so the tree has 16 leaves too.

<!-- visual:f1-1 -->

In the figure, the left panel is the grid and the right panel is the tree. Notice that the outcome $(2, 3)$ is marked in both: it is one dot on the grid and one path on the tree. The tree is the better picture when stages are naturally ordered in time; the grid is better when you later want to shade regions such as "$X + Y \ge 6$".

### Sample spaces that are not finite

Not every sample space is a finite list.

**Countably infinite.** Flip a coin repeatedly until the first head and record the number of flips. The result could be $1$, or $10$, or a million; there is no largest possible value, so

$$
\Omega = \{1, 2, 3, \dots\}.
$$

This set is infinite, but its elements can be arranged in a sequence (first, second, third, and so on). Such sets are called **countably infinite**; we return to why this matters in Section 1.8.

**Continuous.** You throw a dart at a square target and are skilled enough never to miss it. A typical outcome is the point where the dart lands, a pair of real numbers $(x, y)$, and

$$
\Omega = \{(x, y) : 0 \le x \le 1,\ 0 \le y \le 1\}.
$$

This set is so large that its points cannot be arranged in a sequence at all. The library problem has this form too: if $s$ and $t$ are the arrival times in hours after noon, then the outcome $(s, t)$ is a point of the unit square.

> **Key idea: what a sample space is**
>
> A sample space is a set of outcomes that is mutually exclusive and collectively exhaustive, chosen at the granularity the question needs. It may be finite, countably infinite, or a continuum such as a square.

## 1.3 Events: sets of outcomes

### Why probabilities attach to sets

Having listed the outcomes, we want to say how likely they are. The obvious plan is to give each outcome a probability. For the dart this plan fails. Pick a single point of the square: what is the chance that the dart lands *exactly* there, to infinite precision? In any reasonable model, zero. If every individual point has probability zero, the list of those zeros tells us nothing, yet the dart does land somewhere and it is more likely to land in the left half than in a tiny speck. So Lecture 1 changes the plan: assign probabilities not to outcomes but to **subsets** of $\Omega$.

An **event** is a subset of the sample space. We say that event $A$ **occurs** if the outcome of the experiment is an element of $A$, and does not occur otherwise. In the two-roll experiment, "the first roll is 1" is the event

$$
\{X = 1\} = \{(1,1), (1,2), (1,3), (1,4)\},
$$

where the brace notation $\{X = 1\}$ means "the set of all outcomes for which $X = 1$". The event "the two rolls differ by exactly 3" is $\{(1,4), (4,1)\}$.

Two special events: the whole sample space $\Omega$ always occurs (it is the *certain* event), and the empty set $\varnothing$ never occurs (the *impossible* event).

### Combining events: and, or, not

Because events are sets, set operations give new events. Each has a probabilistic reading, and the translation between the two languages is something to practise until it is automatic.

| Set notation | Name | Meaning in words |
|---|---|---|
| $A^c$ | complement of $A$ (inside $\Omega$) | $A$ does not occur |
| $A \cap B$ | intersection | $A$ and $B$ both occur |
| $A \cup B$ | union | $A$ occurs, or $B$ occurs, or both |
| $A \cap B^c$ | difference, also written $A \setminus B$ | $A$ occurs but $B$ does not |
| $A \subset B$ | $A$ is contained in $B$ (equality allowed) | whenever $A$ occurs, $B$ occurs |
| $A \cap B = \varnothing$ | $A$ and $B$ are disjoint | $A$ and $B$ cannot both occur |

Tsitsiklis suggests thinking of "intersection" as the word *and* and "union" as the word *or*, with "or" meaning inclusive or: the union includes the case where both occur.

A few facts from set theory (this is the supplementary prerequisite review for the chapter) will be used repeatedly. For any events $A$, $B$:

- $A \cup A^c = \Omega$ and $A \cap A^c = \varnothing$: an event and its complement split $\Omega$ into two disjoint pieces.
- $A = (A \cap B) \cup (A \cap B^c)$ and these two pieces are disjoint: sorting the outcomes of $A$ according to whether they are in $B$.
- **De Morgan's laws**:

$$
(A \cup B)^c = A^c \cap B^c, \qquad (A \cap B)^c = A^c \cup B^c .
$$

Why are these true? Take an outcome $\omega$ and ask when it lies in $(A \cup B)^c$. It lies there exactly when it is *not* in $A \cup B$, that is, when it is not in $A$ and not in $B$, that is, when it lies in $A^c$ and in $B^c$, that is, when it is in $A^c \cap B^c$. The second law follows the same way: $\omega \notin A \cap B$ means "it is not true that ($\omega \in A$ and $\omega \in B$)", which means $\omega \notin A$ or $\omega \notin B$. In words: "not both" equals "at least one fails", and "neither" equals "both fail".

Sanity check with the die: let $A = \{1,2,3\}$ and $B = \{3,4\}$ inside $\Omega = \{1,\dots,6\}$. Then $A \cup B = \{1,2,3,4\}$, so $(A\cup B)^c = \{5,6\}$. Also $A^c = \{4,5,6\}$ and $B^c = \{1,2,5,6\}$, so $A^c \cap B^c = \{5, 6\}$. They agree.

### Disjoint events and partitions

Events $A_1, A_2, \dots$ are **disjoint** (or mutually exclusive) if no two of them share an outcome. A **partition** of $\Omega$ is a collection of events that are disjoint *and* whose union is all of $\Omega$: it cuts the sample space into non-overlapping pieces that cover everything. Exactly as for a sample space, "no overlaps, no gaps". The recitation on Geniuses and Chocolates (Katie Szeto) makes the point that dividing a sample space into a partition is frequently the best first move, because the pieces are disjoint and probabilities will add.

### Venn diagrams and three events

A **Venn diagram** draws $\Omega$ as a rectangle and events as regions inside it. Two overlapping circles $A$ and $B$ cut $\Omega$ into four pieces: in $A$ only, in $B$ only, in both, in neither. Three overlapping circles cut it into $2^3 = 8$ pieces, one for each way of answering "does $A$ occur? does $B$ occur? does $C$ occur?". Every event you can describe using $A$, $B$, $C$ and the operations above is a union of some of these eight pieces. That gives a reliable test for whether two descriptions of an event are the same: shade both and compare, or list which of the eight yes/no patterns each includes.

<!-- visual:f1-2 -->

The figure shows the eight regions labelled by their yes/no pattern, with four events shaded. Notice that "exactly one of $A$, $B$, $C$ occurs" is three separate regions, not connected to each other in the picture, even though it is a single event.

> **Worked example 1.2: translating descriptions into set expressions**
>
> Three alarms $A$, $B$, $C$ may trigger during the night, and event $A$ means "alarm $A$ triggers", and similarly for $B$ and $C$. Express each description with $A$, $B$, $C$, complements, unions and intersections.
>
> (a) At least one alarm triggers: $A \cup B \cup C$.
>
> (b) No alarm triggers: this is the complement of (a), so by De Morgan $(A \cup B \cup C)^c = A^c \cap B^c \cap C^c$. Reading the second form directly: $A$ fails and $B$ fails and $C$ fails.
>
> (c) Exactly one triggers: the first alarm only, or the second only, or the third only. Alarm $A$ only means $A$ and not $B$ and not $C$, which is $A \cap B^c \cap C^c$. So the event is $(A \cap B^c \cap C^c) \cup (A^c \cap B \cap C^c) \cup (A^c \cap B^c \cap C)$.
>
> (d) $A$ and $B$ trigger but $C$ does not: $A \cap B \cap C^c$.
>
> (e) Check: events (b) and (c) and (d) are pairwise disjoint (they belong to different yes/no patterns). In the eight-region picture, (a) is seven regions, (b) is one, so they are complements of each other, which is the identity $A \cup B \cup C = \Omega \setminus (A^c \cap B^c \cap C^c)$.

This translating skill is what Problem Set 1 of the course begins with, and it is the main hurdle in most probability word problems: the arithmetic comes later, once the event is correctly identified.

## 1.4 The axioms of probability

### The ground rules

A **probability law** assigns to every event $A$ a number $P(A)$, our measure of how likely $A$ is to occur. You are free to choose the numbers, since different experiments and different beliefs call for different laws. But a legitimate law must obey a few consistency rules, called **axioms**. These are the "rules of the game": if your assignment obeys them, all the useful reasoning of the rest of the course is available to you.

> **Axioms of probability** (Lecture 1)
>
> 1. *Nonnegativity.* $P(A) \ge 0$ for every event $A$.
> 2. *Normalization.* $P(\Omega) = 1$.
> 3. *Additivity.* If $A \cap B = \varnothing$, then $P(A \cup B) = P(A) + P(B)$.

Each rule has a reason.

*Nonnegativity.* The convention is that probabilities are numbers between 0 and 1, with 0 meaning we are sure the event will not happen and 1 meaning we are sure that it will. A negative number would make no sense as a degree of likelihood.

*Normalization.* Because the sample space is collectively exhaustive, the outcome is certain to be in $\Omega$. Certainty is represented by the number 1. This axiom also fixes the scale: everything else is measured relative to the whole.

*Additivity.* Lecture 1 offers a picture: think of probability as a pound of cream cheese spread over the sample space. $P(A)$ is the amount sitting on top of $A$. If $A$ and $B$ do not overlap, the amount on $A \cup B$ is the amount on $A$ plus the amount on $B$, just as the mass of an object made of two separate pieces is the sum of the masses. The analogy is good for intuition about adding and about the total being 1. It fails because a mass is a physical thing that can be weighed, while probability, as Section 1.10 discusses, is a number that summarises beliefs or long-run behaviour, and we have to be careful about *which* sets are allowed to carry a number (Section 1.8).

Notice what is not on the list: there is no axiom saying $P(A) \le 1$. That is a desirable property, but the lecture points out that mathematicians are laconic, saying only what they need to say, and this one can be derived. The derivation is the first example of what axioms are good for.

### A first consequence: $P(A) \le 1$, and the complement rule

Take any event $A$. The event $A$ and its complement $A^c$ are disjoint, and together they make up $\Omega$. Therefore:

$$
\begin{aligned}
1 &= P(\Omega) && \text{(Axiom 2)}\\
  &= P(A \cup A^c) && \text{(since } \Omega = A \cup A^c\text{)}\\
  &= P(A) + P(A^c) && \text{(Axiom 3, since } A \cap A^c = \varnothing\text{)}.
\end{aligned}
$$

So

$$
P(A^c) = 1 - P(A), \qquad\text{and in particular}\qquad P(A) = 1 - P(A^c) \le 1,
$$

where the inequality uses Axiom 1 for $A^c$: $P(A^c) \ge 0$. Tsitsiklis remarks that this small argument uses *each* of the three axioms.

Numerical check: for a fair six-sided die, with $A = \{1, 2\}$, $P(A) = 2/6$ and $P(A^c) = P(\{3,4,5,6\}) = 4/6$, and $2/6 + 4/6 = 1$.

### From two events to any finite number

Axiom 3 is stated for two disjoint events. We need it for three, ten, a hundred.

**Claim.** If $A_1, \dots, A_n$ are pairwise disjoint events, then

$$
P(A_1 \cup \dots \cup A_n) = P(A_1) + \dots + P(A_n).
$$

*Proof by building up one event at a time.* For $n = 2$ this is Axiom 3. Suppose it holds for $n - 1$ events, and let $B = A_1 \cup \dots \cup A_{n-1}$. Each $A_i$ with $i < n$ is disjoint from $A_n$, so no outcome of $B$ lies in $A_n$: $B \cap A_n = \varnothing$. Axiom 3 applied to $B$ and $A_n$ gives $P(B \cup A_n) = P(B) + P(A_n)$, and the induction hypothesis expands $P(B)$ as $P(A_1) + \dots + P(A_{n-1})$. $\blacksquare$

This is what Tsitsiklis does for three events by grouping $(A \cup B) \cup C$: take unions in whatever order is convenient.

Two quick corollaries follow.

1. **The impossible event has probability 0.** The events $\Omega$ and $\varnothing$ are disjoint with union $\Omega$, so $1 = P(\Omega) = P(\Omega) + P(\varnothing)$, hence $P(\varnothing) = 0$.
2. **A finite event is the sum of its outcomes.** A finite event $\{s_1, \dots, s_k\}$ is the disjoint union of the one-element events $\{s_1\}, \dots, \{s_k\}$, so

$$
P(\{s_1, s_2, \dots, s_k\}) = P(\{s_1\}) + \dots + P(\{s_k\}).
$$

By a harmless abuse of notation the lecture then writes $P(s_i)$ instead of $P(\{s_i\})$. We will do the same, remembering that probabilities are assigned to sets.

> **Key idea: where Axiom 3 gets used**
>
> Whenever you find the probability of an event by chopping it into disjoint pieces and adding, you are using Axiom 3. The craft of probability is largely the craft of choosing the pieces.

## 1.5 What the axioms imply

The axioms are few, but they imply every general rule you will need for combining events. In each derivation below, the strategy is the same: rewrite an event as a *disjoint* union of simpler ones, then apply additivity. Recitation 1 of the course asks that each step be justified by an axiom, and we will do the same.

### A toolkit of properties

Let $A$ and $B$ be events of the same model. Then:

1. **Complement:** $P(A^c) = 1 - P(A)$ (proved above).
2. **Splitting by $B$:** $P(A) = P(A \cap B) + P(A \cap B^c)$.
3. **Difference:** $P(A \cap B^c) = P(A) - P(A \cap B)$.
4. **Monotonicity:** if $A \subset B$, then $P(A) \le P(B)$.
5. **Union of two events:** $P(A \cup B) = P(A) + P(B) - P(A \cap B)$.
6. **Union bound:** $P(A \cup B) \le P(A) + P(B)$.
7. **Symmetric difference:** the probability that exactly one of $A$, $B$ occurs is $P(A) + P(B) - 2P(A \cap B)$.

*Proof of 2.* $A = (A \cap B) \cup (A \cap B^c)$, and the two pieces are disjoint because one lies inside $B$ and the other inside $B^c$. By Axiom 3, $P(A) = P(A \cap B) + P(A \cap B^c)$.

*Proof of 3.* Subtract $P(A \cap B)$ from both sides of property 2.

*Proof of 4.* If $A \subset B$ then $A \cap B = A$ and property 2 with the roles reversed reads $P(B) = P(B \cap A) + P(B \cap A^c) = P(A) + P(B \cap A^c)$. By Axiom 1, $P(B \cap A^c) \ge 0$, so $P(B) \ge P(A)$.

*Proof of 5.* Write $A \cup B$ as the disjoint union of $A$ and $B \cap A^c$ (all of $A$, plus the part of $B$ not already counted). By Axiom 3 and property 3 (with the roles of $A$ and $B$ exchanged),

$$
P(A \cup B) = P(A) + P(B \cap A^c) = P(A) + P(B) - P(A \cap B).
$$

The lecture slides, the recitations and the solution to the Geniuses and Chocolates problem all quote this formula as a basic property of probability laws.

*Proof of 6.* In property 5, $P(A \cap B) \ge 0$ by Axiom 1.

*Proof of 7.* The event "exactly one of $A$, $B$ occurs" is $(A \cap B^c) \cup (A^c \cap B)$. These two pieces are disjoint (the first lies in $B^c$, the second in $B$), so by Axiom 3 and property 3 applied twice,

$$
\begin{aligned}
P\big((A \cap B^c) \cup (A^c \cap B)\big) &= P(A \cap B^c) + P(A^c \cap B)\\
&= \big(P(A) - P(A \cap B)\big) + \big(P(B) - P(A \cap B)\big)\\
&= P(A) + P(B) - 2P(A \cap B).
\end{aligned}
$$

This is the target of Recitation 1, Problem 1, and of the recitation video "The Probability of the Difference of Two Events" (Kuang Xu). That video gives the same argument with shorter names: write $C = A \cap B^c$, $D = A^c \cap B$ and $E = A \cap B$. Then $C \cup D$ is the event of interest, $A = C \cup E$ and $B = D \cup E$ are disjoint unions, so $P(C \cup D) = P(C) + P(D) = (P(C) + P(E)) + (P(D) + P(E)) - 2P(E) = P(A) + P(B) - 2P(E)$. The short names make the structure visible: add and subtract the same quantity twice.

Numerical check of 5 and 7 with a fair die. Let $A = \{1, 2, 3\}$ and $B = \{3, 4\}$. Then $P(A) = 3/6$, $P(B) = 2/6$, $P(A \cap B) = P(\{3\}) = 1/6$. Property 5 gives $P(A \cup B) = 3/6 + 2/6 - 1/6 = 4/6$, and indeed $A \cup B = \{1, 2, 3, 4\}$ has four equally likely outcomes. Property 7 gives $3/6 + 2/6 - 2/6 = 3/6$, and the event "exactly one of the two" is $\{1, 2, 4\}$, which has three outcomes.

### Why the minus sign in the union formula

Property 5 is often misused as "just add". Think of the cream-cheese picture: if $A$ and $B$ overlap, adding $P(A)$ and $P(B)$ counts the overlap twice, so one copy must be subtracted. That is why $P(A \cup B) \le P(A) + P(B)$ and why equality (in the discrete picture) holds when the overlap is empty. A careful reader will notice that the equality case is $P(A \cap B) = 0$, which is more general than $A \cap B = \varnothing$: two events may share outcomes and still add exactly, if the shared part carries no probability. This is not just a technicality; Section 1.8 shows it happens in continuous models.

Property 6 extends to any finite number of events, by repeating it:

$$
P(A_1 \cup \dots \cup A_n) \le P(A_1) + \dots + P(A_n).
$$

(Induction: $P(B \cup A_n) \le P(B) + P(A_n)$ with $B = A_1 \cup \dots \cup A_{n-1}$.)

### Partitions: divide and conquer

The recitation on Geniuses and Chocolates highlights a technique that follows from additivity. If $S_1, \dots, S_k$ is a partition of $\Omega$, then for every event $A$,

$$
P(A) = P(A \cap S_1) + \dots + P(A \cap S_k).
$$

Why: the events $A \cap S_i$ are disjoint (they lie in different $S_i$) and their union is $A \cap (S_1 \cup \dots \cup S_k) = A \cap \Omega = A$. Property 2 is the case of the two-piece partition $\{B, B^c\}$. Chopping into a partition turns the problem about overlapping sets into a problem about non-overlapping ones, and then you only add.

> **Worked example 1.3: classifying a population (the Geniuses and Chocolates problem type)**
>
> In a survey of library members, 62% read fiction, 48% read nonfiction, and 30% read both. A member is chosen at random. What is the probability that the member reads neither?
>
> *Set up.* Let $F$ be the event "reads fiction" and $N$ the event "reads nonfiction". The information given is $P(F) = 0.62$, $P(N) = 0.48$ and $P(F \cap N) = 0.30$. We want $P(F^c \cap N^c)$.
>
> *Partition.* Draw $\Omega$ as a rectangle with two overlapping circles. Label four pieces: $X$ for neither ($F^c \cap N^c$), $Y$ for fiction only ($F \cap N^c$), $Z$ for both ($F \cap N$), and $W$ for nonfiction only ($F^c \cap N$). They are disjoint, and together they make up $\Omega$, so they form a partition.
>
> *Translate the data.* $F = Y \cup Z$ is a disjoint union, so $P(Y) + P(Z) = 0.62$. Similarly $N = Z \cup W$ gives $P(Z) + P(W) = 0.48$. Also $P(Z) = 0.30$.
>
> *Solve.* $P(Y) = 0.62 - 0.30 = 0.32$ and $P(W) = 0.48 - 0.30 = 0.18$.
>
> *Normalize.* By Axiom 2 and additivity, $1 = P(X) + P(Y) + P(Z) + P(W) = P(X) + 0.32 + 0.30 + 0.18 = P(X) + 0.80$, so $P(X) = 0.20$.
>
> *Cross-check with the formulas.* By property 5, $P(F \cup N) = 0.62 + 0.48 - 0.30 = 0.80$, and by the complement rule $P((F \cup N)^c) = 1 - 0.80 = 0.20$. The two routes agree: $20\%$ read neither.

<!-- visual:f1-3 -->

The figure shows this partition with its four probabilities written inside the regions. What to notice: the number $0.62$ is *not* the area of "fiction only"; it is the sum of two regions (fiction only plus both). The most common error in this type of problem is to treat the given percentages as if they described non-overlapping groups.

The course takeaways for such problems are two: Venn diagrams are a good tool whenever a problem asks how sets and their probabilities relate, and a partition helps because its pieces are disjoint.

## 1.6 Discrete models: probabilities by counting

### A law on a finite sample space

When $\Omega$ is finite, a probability law is fully determined by the probabilities $P(s)$ of the individual outcomes. Reason: any event $A$ is a finite disjoint union of its one-element pieces, so by Section 1.4

$$
P(A) = \sum_{s \in A} P(s).
$$

(The symbol $\sum_{s \in A}$ means "add the numbers $P(s)$ over every outcome $s$ in $A$".) The only constraints on the numbers $P(s)$ are $P(s) \ge 0$ and $\sum_{s \in \Omega} P(s) = 1$. Conversely, *any* such list of numbers defines a valid law, because sums over disjoint sets add.

Tsitsiklis summarises the procedure that works for every model you will meet: set up the sample space, state the probability law, then when a question arrives, locate the event in your picture, and add up the probabilities of its outcomes. Two pieces of advice come with this. First, say what the event is in terms of the outcomes before you compute; second, draw the picture.

### The discrete uniform law

The simplest law makes all outcomes **equally likely**. If $\Omega$ has $N$ elements and each has the same probability $p$, then $Np = 1$, so $p = 1/N$. An event $A$ with $n$ elements then has

$$
P(A) = \frac{n}{N} = \frac{\text{number of elements of } A}{\text{total number of elements of } \Omega}.
$$

This is the **discrete uniform law**. It is the formal meaning of "fair coin", "fair die" and "well-shuffled deck". Under this law, computing probabilities reduces to counting: how many outcomes are in $\Omega$, and how many are in $A$? The course will later devote a whole lecture to counting systematically; here the sets are small enough to list.

Equal likelihood is a modelling *assumption*, not a theorem. Lecture 1 is careful about this: the 1/16 for the four-sided die is chosen because well-manufactured dice empirically behave that way, and the lecturer notes that weird dice with unequal chances are possible.

> **Worked example 1.4: two rolls of a four-sided die**
>
> Take the 16-outcome sample space of Section 1.2 with every outcome of probability $1/16$. Compute the probability of the events:
>
> (a) $\{X + Y = 5\}$. The outcomes with sum 5 are $(1,4), (2,3), (3,2), (4,1)$: four outcomes, so $P = 4/16 = 1/4$.
>
> (b) $\{X = Y\}$. The outcomes are $(1,1), (2,2), (3,3), (4,4)$: $P = 4/16 = 1/4$.
>
> (c) $\{X + Y \ge 6\}$. The outcomes are $(2,4), (3,3), (3,4), (4,2), (4,3), (4,4)$: six outcomes, $P = 6/16 = 3/8$.
>
> (d) $\{X < Y\}$. For $X = 1$, $Y \in \{2,3,4\}$ (3 outcomes); $X = 2$: $Y \in \{3, 4\}$ (2); $X = 3$: $Y = 4$ (1); $X = 4$: none. Total $3 + 2 + 1 = 6$, so $P = 6/16 = 3/8$.
>
> (e) *Cross-check by symmetry and additivity.* The events $\{X < Y\}$, $\{X = Y\}$, $\{X > Y\}$ partition $\Omega$ and the first and third are mirror images, so they must have equal probability. Then $1 = 2P(X<Y) + 1/4$ gives $P(X < Y) = 3/8$, matching (d).

A note on the lecture's own queries for this same experiment: the probability that $(X, Y)$ is $(1,1)$ or $(1,2)$ is $2/16$, that $X = 1$ is $4/16$, that $X + Y$ is odd is $8/16$, and that the minimum of the two rolls is 2 is $5/16$; the reader is encouraged to check these on the grid in Figure 1.1 (Exercise 3 asks for similar events).

### When outcomes are not equally likely

Equal likelihood is not forced. Problem Set 1 includes a pair of four-sided dice rigged so that the probability of an outcome is proportional to the sum of the two results. The method is general: write each outcome's probability as a constant times a weight, then use normalization to find the constant.

> **Worked example 1.5: a weighted pair of dice**
>
> A pair of four-sided dice is loaded so that outcome $(x, y)$ has probability proportional to the product $xy$. Find the probability that both results are even, and that the results are equal.
>
> *Normalization.* Let $P(x, y) = c\,xy$. The weights sum to $\sum_{x=1}^{4}\sum_{y=1}^{4} xy = (1 + 2 + 3 + 4)(1 + 2 + 3 + 4) = 100$, because the double sum factorises. Axiom 2 forces $100c = 1$, so $c = 1/100$.
>
> *Both even.* The outcomes are $(x, y)$ with $x, y \in \{2, 4\}$; the sum of their weights is $(2 + 4)(2 + 4) = 36$, so the probability is $36/100 = 0.36$.
>
> *Equal results.* The weights are $1\cdot1 + 2\cdot2 + 3\cdot3 + 4\cdot4 = 30$, so the probability is $30/100 = 0.30$.
>
> *Sanity check.* Under the fair uniform law the probability of equal results would be $4/16 = 0.25$. The loaded law favours large numbers, and equal pairs such as $(4,4)$ carry large weights, so $0.30 > 0.25$ is plausible.

A simpler instance: if each even face of a six-sided die is twice as likely as each odd face, let an odd face have probability $c$; then the three odd faces and three even faces give $3c + 3(2c) = 9c = 1$, so $c = 1/9$ and, for example, $P(\{1, 2, 3\}) = c + 2c + c = 4/9$ (Recitation 1). The same recipe works every time.

### Complements save work

For events described by "at least one", the complement is often far easier. Flip a fair coin three times, with all $2^3 = 8$ sequences equally likely. The event "at least one head" has seven outcomes; but the complement "no heads", the single sequence TTT, has probability $1/8$, so by the complement rule the answer is $1 - 1/8 = 7/8$.

## 1.7 Continuous models: probability as length and area

### The uniform law on a region

Now return to the dart on the unit square. Here $\Omega$ is the set of points $(x, y)$ with $0 \le x, y \le 1$. We have just said that every single point must get probability zero, so probabilities must be assigned to *sets* of points. The simplest law, which Lecture 1 describes as a choice "for lack of imagination" and suited to complete ignorance of where the dart tends to land, is:

$$
P(A) = \text{area of } A .
$$

Equal areas mean equal probabilities, and doubling the area doubles the probability. For a general region $R$ with positive area, the **uniform law on $R$** is

$$
P(A) = \frac{\text{area of } A}{\text{area of } R}\qquad (A \subset R),
$$

and on an interval $[a, b]$ it is length divided by $b - a$. In the unit square the area of the whole is 1, so the denominator disappears.

Does this satisfy the axioms? Area is never negative (Axiom 1), the area of $R$ divided by itself is 1 (Axiom 2), and areas of disjoint regions add (Axiom 3). The lecture notes that the probability part of the work ends there: after identifying the event, what remains is geometry, possibly hard calculus, "but that's a different business".

> **Worked example 1.6: events in the unit square**
>
> Let $\Omega$ be the unit square with the uniform law, and write $(X, Y)$ for the point where the dart lands. (These are new uses of the letters $X$, $Y$, unrelated to the die rolls of Section 1.6.)
>
> (a) $P(X + Y \le 3/4)$. The boundary line $x + y = 3/4$ meets the axes at $(3/4, 0)$ and $(0, 3/4)$, so the event is a right triangle with both legs $3/4$. Its area is $\tfrac12 \cdot \tfrac34 \cdot \tfrac34 = 9/32$, so $P = 9/32 \approx 0.281$.
>
> (b) $P\big((X, Y) = (0.5, 0.3)\big) = 0$, since a single point has no area.
>
> (c) $P(Y < X^2)$. The region lies below the curve $y = x^2$, so its area is $\int_0^1 x^2\,dx = 1/3$. Hence $P = 1/3$. Here the probability reasoning is one line and the integral is the calculus part.
>
> (d) *Sanity check for (a).* The event $\{X + Y \le 1\}$ is the triangle under the line $x + y = 1$, with area $1/2$. Since $\{X+Y \le 3/4\} \subset \{X + Y \le 1\}$, monotonicity demands $P \le 1/2$, and indeed $9/32 < 1/2$.

### The meeting problem, in two models

Now solve the opening problem. Two friends arrive at unpredictable times in a one-hour window; each waits 20 minutes, which is $1/3$ of an hour. Let $s$ and $t$ be their arrival times in hours after noon. The sample space is the unit square, and "all pairs of arrival times equally likely" is the uniform law.

Before using the continuous model, follow the recitation "Uniform Probabilities on a Square" (Jimmy Li) and start with a simplified discrete version that makes the idea easy to see. Suppose each friend can only arrive at noon or at 20, 40, or 60 minutes past noon. Then each has four possible times, $\Omega$ is a $4 \times 4$ grid with 16 outcomes, and the discrete uniform law gives each outcome $1/16$. The friends meet when their arrival times differ by at most 20 minutes, which means the grid positions differ by at most one step. Count: 4 outcomes with equal positions, and $3 + 3 = 6$ outcomes with positions that differ by exactly one step (3 pairs in which the first friend is the earlier one, and 3 in which the second is). So 10 outcomes meet and

$$
P(\text{meet}) = \frac{10}{16} = 0.625 \quad\text{(grid model).}
$$

Now allow every arrival time. The sample space is the whole unit square, the law is area, and the event is $\{|s - t| \le 1/3\}$, a diagonal band. It is easier to measure what is left over: the friends *fail* to meet when $|s - t| > 1/3$, which gives two corner triangles. The triangle with $t - s > 1/3$ has vertices $(0, 1/3)$, $(0, 1)$ and $(2/3, 1)$, so both legs are $2/3$ and its area is $\tfrac12 (2/3)^2 = 2/9$. The other triangle is its mirror image. By the complement rule,

$$
P(\text{meet}) = 1 - 2\cdot\frac{2}{9} = 1 - \frac{4}{9} = \frac{5}{9} \approx 0.556 .
$$

<!-- visual:f1-4 -->

The figure shows the band and the two failing triangles, and also marks the 16 grid points of the simplified model with the ten successful ones highlighted. What to notice: the grid answer ($0.625$) is *not* the area answer ($0.556$), because on the grid the borderline pairs (exactly 20 minutes apart) count as meetings and there are many of them, 6 of the 16 outcomes. In the continuous model the borderline pairs form a line, which has no area.

In general, with grid step $1/N$ hour, a patience of $k$ steps, and $(N+1)^2$ outcomes, the number of pairs *not* meeting is $(N - k)(N - k + 1)$ (count pairs with $t - s > k/N$ and double). So $P_N(\text{meet}) = 1 - (N - k)(N - k + 1)/(N + 1)^2$. For $N = 3$ and $k = 1$ this is $1 - (2 \cdot 3)/16 = 10/16$. For $N = 60$ (one-minute steps) and $k = 20$ it is $1 - (40 \cdot 41)/61^2 = 2081/3721 \approx 0.5593$, already close to $5/9 \approx 0.5556$. As $N \to \infty$ with $k/N = w$ fixed, the grid answer tends to $1 - (1 - w)^2$, which is the area answer. The continuous model is the limit of finer and finer grids.

<!-- visual:i1-1 -->

Use the interactive to change the grid size $N$ and the patience $k$. What to notice: the discrete probability always approaches the continuous value as $N$ grows. Apart from the trivial case $k = N$, where both equal 1, the two coincide only in the limit. The grid answer is not always the larger one. At $N = 3$, $k = 2$ the grid gives $14/16 = 0.875$, while the area answer is $8/9 \approx 0.889$. At $N=3$, $k=1$ it reproduces the $10/16$ above.

> **Warning: "uniform" must say uniform in what**
>
> *Beyond the course.* A uniform law on arrival times is not the same as a uniform law on any other quantity computed from them. If $S$ is uniform on $[0,1]$, then $S^2$ is *not* uniform: $P(S^2 \le 1/4) = P(S \le 1/2) = 1/2$, whereas a uniform law would give $1/4$. When a problem says "at random", ask which variable has the equal-areas property, and treat that as a modelling statement to be justified.

## 1.8 Probability zero, and why we need countable additivity

### A single point has probability zero, but is not impossible

In the uniform law on the unit square, every point has zero area and therefore probability zero. The same is true of a diagonal line segment such as $\{s = t\}$: in Problem Set 1 (the Alice and Bob problem) the event "the two numbers are equal" has area 0 inside a square of area 4, hence probability 0.

This is a surprise the first time you meet it: an event of probability zero is not the same as an impossible event. Some point of the square does turn out to be where the dart lands, and that point had probability zero beforehand. Probability 1 likewise does not mean "must happen": the event "the dart does not land exactly at the centre" has probability 1, but the centre is not forbidden. In a discrete model with all outcomes of positive probability, zero does mean impossible; in continuous models it means only "negligible". Zero is a statement about the *model*.

A second subtlety: the square is the union of all its points, each of probability zero, and yet $P(\text{square}) = 1$. There is no contradiction, because Axiom 3 adds the probabilities of *two* disjoint events, and (as we now see) the strengthened version below adds probabilities over *sequences*. A square has far more points than any sequence can list, so the sum "of all the zeros" is not covered by any axiom.

### The experiment that needs more than additivity

Flip a fair coin until the first head and record the number $N$ of flips. Suppose someone tells us that the probability law is

$$
P(N = n) = 2^{-n}, \qquad n = 1, 2, 3, \dots
$$

(The origin of this law is a later topic.) Check normalization: $\sum_{n \ge 1} 2^{-n} = 1/2 + 1/4 + 1/8 + \dots = 1$, as it should be. Now ask: what is the probability that $N$ is even?

Any reasonable person adds:

$$
P(N \text{ is even}) = P(2) + P(4) + P(6) + \dots = \frac14 + \frac1{16} + \frac1{64} + \dots .
$$

This is a geometric series with first term $1/4$ and ratio $r = 1/4$. For any ratio with $|r| < 1$, the partial sum is $r + r^2 + \dots + r^n = r(1 - r^n)/(1 - r)$ (multiply the sum by $1 - r$ and the middle terms cancel), and since $r^n \to 0$ the infinite sum is $r/(1 - r)$. With $r = 1/4$:

$$
\frac{1/4}{1 - 1/4} = \frac{1/4}{3/4} = \frac13 .
$$

So $P(N \text{ is even}) = 1/3$ and $P(N \text{ is odd}) = 2/3$, which add to 1 as the complement rule requires.

But *why* is the first equality legal? The event "even" is a union of infinitely many one-point events, and finite additivity (Section 1.4) only handles finitely many. With Axioms 1 to 3 alone you can still get partway. For every $n$ the event "even" contains $\{2, 4, \dots, 2n\}$, so by monotonicity and finite additivity $P(\text{even}) \ge \frac14 + \dots + \frac1{4^n}$, and letting $n$ grow gives $P(\text{even}) \ge 1/3$. The same argument gives $P(\text{odd}) \ge 2/3$, and since the two add to $P(\Omega) = 1$, both inequalities must be equalities. So in this example a clever squeeze rescues the answer. It works only because we were told that the one-point probabilities add up to 1, though, and Axioms 1 to 3 cannot guarantee that. It is a known fact (beyond this course) that Axioms 1 to 3 allow strange "laws" on $\{1, 2, 3, \dots\}$ that give every single integer probability 0 and yet give the whole space probability 1. Such a law would make it impossible to compute anything by adding outcome probabilities, which is exactly the method of Section 1.6. So the axiom list needs strengthening.

> **Axiom 3, strengthened: countable additivity**
>
> If $A_1, A_2, A_3, \dots$ is an infinite *sequence* of pairwise disjoint events, then $P(A_1 \cup A_2 \cup A_3 \cup \dots) = P(A_1) + P(A_2) + P(A_3) + \dots$

The word *sequence* matters: it means the events can be listed as first, second, third, and so on, which is what "countable" means. The even numbers are countable, so $P(\text{even}) = \sum P(2k)$ is justified. The points of a square are not, so the axiom does *not* say that the probability of the square is the sum of the probabilities of its points, which is just as well, since that sum of zeros would be zero. Lecture 1 promises more on this subtlety next lecture. Countable additivity also rules out the strange laws mentioned above: if every integer had probability 0, countable additivity would give $P(\{1, 2, 3, \dots\}) = 0 + 0 + \dots = 0$, contradicting normalization.

Two remarks. First, countable additivity contains the finite version: take $A_{n+1} = A_{n+2} = \dots = \varnothing$, and use $P(\varnothing) = 0$. Strictly, this argument needs $P(\varnothing) = 0$ first, and countable additivity itself supplies it. Take every $A_i = \varnothing$; these are pairwise disjoint and their union is $\varnothing$, so $P(\varnothing) = P(\varnothing) + P(\varnothing) + \dots$. If $P(\varnothing)$ were some positive number, the right side would grow without bound and could not equal it, so $P(\varnothing) = 0$. Second, in a model where every single point has probability zero (such as the uniform law on the square), any *countable* set of points also has probability zero, because it is a countable union of one-point events and its probability is a sum of zeros. So in such models nonempty events of probability zero are not a curiosity: every finite or countable set of points is one.

### Do all sets have probabilities?

Lecture 1 raises one last caution and then tells us we can forget it. We have said every event is a subset of $\Omega$, and every event gets a probability. For a finite $\Omega$ that is fine. For a continuum such as the square, there exist extremely irregular subsets that are impossible to visualise and that cannot be given a probability consistent with the axioms. In practice these never appear: every region you can describe by lines, curves, unions and limits is fine. Mathematicians handle this by declaring that probabilities are defined only for a suitable family of subsets. For this course the lecturer advises that you can immediately forget it, and so shall we, keeping only the awareness that "assign a probability to every subset" is not always possible.

## 1.9 Continuity of probability

Countable additivity has a useful reformulation that explains why limits of events behave well. It appears as the graduate-level problem marked G1 in Recitation 1 (the continuity property of probabilities) and again in Problem Set 1.

> **Theorem 1.1 (continuity of probability)**
>
> (a) If $A_1 \subset A_2 \subset A_3 \subset \dots$ is an increasing sequence of events and $A = \bigcup_{n=1}^\infty A_n$, then $P(A) = \lim_{n \to \infty} P(A_n)$.
>
> (b) If $A_1 \supset A_2 \supset A_3 \supset \dots$ is a decreasing sequence of events and $A = \bigcap_{n=1}^\infty A_n$, then $P(A) = \lim_{n \to \infty} P(A_n)$.

**Proof of (a).** Make the events disjoint by keeping only what is new at each step: set $B_1 = A_1$ and $B_n = A_n \cap A_{n-1}^c$ for $n \ge 2$. Take any outcome $\omega$ of $A$ and let $n$ be the first index with $\omega \in A_n$. Then $\omega \in B_n$. It is not in any $B_m$ with $m < n$, because it is not in $A_m$. It is not in any $B_m$ with $m > n$ either, because it is already in $A_{m-1} \supset A_n$. So the sets $B_n$ are pairwise disjoint, each outcome of $A$ lies in exactly one of them, $A_1 \cup \dots \cup A_n = B_1 \cup \dots \cup B_n = A_n$ because the sequence is increasing, and $A = \bigcup_n B_n$. By countable additivity and the definition of an infinite sum as a limit of partial sums,

$$
P(A) = \sum_{n=1}^{\infty} P(B_n) = \lim_{n \to \infty} \sum_{k=1}^{n} P(B_k) = \lim_{n \to \infty} P(A_n),
$$

where the last step is finite additivity: $\sum_{k \le n} P(B_k) = P(B_1 \cup \dots \cup B_n) = P(A_n)$.

**Proof of (b).** The complements $A_n^c$ form an increasing sequence, and by De Morgan's law the union $\bigcup_n A_n^c = (\bigcap_n A_n)^c = A^c$. Applying (a), $P(A^c) = \lim P(A_n^c)$, that is, $1 - P(A) = \lim (1 - P(A_n)) = 1 - \lim P(A_n)$. Cancelling the 1 gives the claim. $\blacksquare$

Check with the first-head law: let $A_n = \{N > n\}$, a decreasing sequence with empty intersection (no integer exceeds all $n$). Then $P(A_n) = \sum_{k > n} 2^{-k} = 2^{-n}$, which tends to $0 = P(\varnothing)$. ✓.

**Corollary (a model on the real line).** If the sample space is the real line, then $P([0, \infty)) = \lim_n P([0, n])$ (apply (a) to $A_n = [0, n]$) and $\lim_n P([n, \infty)) = 0$ (apply (b) to $A_n = [n, \infty)$, whose intersection is empty). Likewise, if $a_n \uparrow a$ and $b_n \downarrow b$ (that is, $a_1 \le a_2 \le \dots$ increase to $a$ and $b_1 \ge b_2 \ge \dots$ decrease to $b$), the intervals $[a_n, b_n]$ decrease to $[a, b]$ and so $P([a_n, b_n]) \to P([a, b])$ by (b).

*Why the direction of the limit matters.* Problem Set 1's solution gives a counterexample to the reverse situation. Let the sequences approach from inside: $a_n = a + 1/n$ and $b_n = b - 1/n$, so (once $n$ is large enough that $a_n \le b_n$) the intervals $[a_n, b_n]$ *increase* to the open interval $(a, b)$, which leaves out its endpoints. Let the law put probability $1/2$ on the point $a$ and $1/2$ on the point $b$ and nothing else. Then every $[a_n, b_n]$ contains neither point, so $P([a_n, b_n]) = 0$ for all $n$, and the limit is $0$; but $P([a, b]) = 1$. The limit of the probabilities is the probability of the limiting set $(a, b)$, which is $0$, as (a) says, but it is not the probability of the closed interval. The theorem is about the union of the increasing sets, not about whatever set you hoped to approximate.

## 1.10 What do probabilities mean? Beliefs, frequencies, and checking models

The axioms say how probabilities must behave, not what they are. Two readings are common.

**Belief.** Lecture 1 describes the probability law as describing "our beliefs about which outcomes are more likely to occur compared to other outcomes", and says probabilities are meant to describe your beliefs about which sets are more likely. On this reading $P(A) = 0.9$ is a statement about how strongly you expect $A$.

**Relative frequency.** *Beyond the course, in this chapter.* On this reading $P(A)$ is the fraction of times $A$ would occur in a long run of repetitions. The course returns to this reading later (for Markov chains the lectures say that "one can sometimes think of probabilities as frequencies"), and a later lecture on limit theorems makes the claim precise. Here we only note why it is consistent with the axioms. In $n$ repetitions, let $f_n(A)$ be the fraction of repetitions in which $A$ occurred. Then $f_n(A) \ge 0$, $f_n(\Omega) = 1$, and if $A \cap B = \varnothing$ no repetition can count for both, so $f_n(A \cup B) = f_n(A) + f_n(B)$. Frequencies obey exactly the three rules, which is part of why the axioms are a sensible choice.

Neither reading tells you which law to *choose*. The law $P = 1/16$ per outcome for the four-sided die is a modelling decision, justified (as Lecture 1 says) because well-manufactured dice empirically behave that way. If someone hands you a suspicious die, the axioms cannot tell you whether it is fair; only data and judgement can. A model has to be validated: derive predictions (the probability of an event), compare with observed relative frequencies, and revise the model if they disagree persistently. The same applies to the sample space itself: in the tree for two coins, treating "one head and one tail" as a single outcome gives a different model from treating HT and TH as separate outcomes (Exercise 17), and the data decide which describes your coins.

The interactive below generates synthetic repetitions of the two-roll experiment, so that you can watch relative frequencies settle near the model probabilities, and see how large the wobble is for few trials.

<!-- visual:i1-2 -->

What to notice: with $10$ trials the observed fraction can be far from $6/16$, with $10{,}000$ it is usually close, but it is never *guaranteed* to be exactly the model value. A rough size of the wobble, previewing later chapters, is $\sqrt{p(1-p)/n}$. The simulation illustrates the model; it does not prove it, because the simulator itself uses the model's probabilities.

> **Key idea: what a probabilistic model is**
>
> A model is a sample space plus a probability law satisfying the axioms. The axioms guarantee consistency; modelling judgement chooses the space and the numbers; data can challenge the choices.

## 1.11 Exercises

1. **(Concept)** You roll two ordinary six-sided dice and record the sum. Decide which of these lists is a valid sample space (mutually exclusive and collectively exhaustive), and explain any failure: (i) $\{2, 3, \dots, 12\}$; (ii) $\{\text{sum} < 7,\ \text{sum} > 7\}$; (iii) $\{\text{sum is even},\ \text{sum} \ge 7\}$; (iv) $\{\text{doubles},\ \text{sum is } 7,\ \text{anything else}\}$. Then compare $P(\text{sum} = 7)$ and $P(\text{sum} = 2)$ when the 36 ordered pairs are equally likely, and say whether giving each element of (i) probability $1/11$ is reasonable.
2. **(Computation)** For events $A$, $B$, $C$ write each of the following with unions, intersections and complements, and state how many of the eight regions of the three-circle Venn diagram each occupies: (a) exactly two of $A$, $B$, $C$ occur; (b) $A$ occurs but $B$ and $C$ do not both occur; (c) at least two occur; (d) the complement of $(A \cap B) \cup C$, rewritten with De Morgan's laws.
3. **(Computation)** Two rolls of a fair four-sided die give $(X, Y)$ with all 16 outcomes equally likely. Find (a) $P(\max(X, Y) = 3)$, (b) $P(|X - Y| = 1)$, (c) $P(XY \text{ is even})$.
4. **(Computation)** A six-sided die is loaded so that face $k$ has probability proportional to $k$. Find the probability of each face, and then $P(\text{even})$, $P(\text{face} \ge 5)$ and $P(\text{face is prime})$.
5. **(Application)** In a town, 55% of households have broadband, 40% have a landline, and 25% have both. A household is chosen at random. Find the probability that it has (a) neither, (b) exactly one of the two, (c) broadband but no landline.
6. **(Proof)** Prove, using only the properties of Section 1.5, the inclusion-exclusion formula for three events
$$P(A \cup B \cup C) = P(A) + P(B) + P(C) - P(A \cap B) - P(A \cap C) - P(B \cap C) + P(A \cap B \cap C),$$
and check it on a fair die with $A = \{1,2,3\}$, $B = \{2,4,6\}$, $C = \{3,4,5,6\}$.
7. **(Proof)** (Adapted from Problem Set 1, Problem 6.) Prove that for any three events, $P(A \cap B \cap C) \ge P(A) + P(B) + P(C) - 2$. If $P(A) = 0.9$, $P(B) = 0.8$ and $P(C) = 0.7$, what does this guarantee? Can the bound be attained?
8. **(Proof)** Show that $P(A \cup B) \le P(A) + P(B)$ with equality if and only if $P(A \cap B) = 0$. Give an example in the uniform law on $[0, 1]$ where $A \cap B \ne \varnothing$ but equality holds.
9. **(Proof and computation)** (Adapted from Recitation 1, Problem 1.) Show that the probability that exactly one of $A$ and $B$ occurs equals $P(A \cup B) - P(A \cap B)$. If $P(A) = 0.5$, $P(B) = 0.4$ and $P(A \cup B) = 0.7$, find $P(A \cap B)$ and the probability that exactly one occurs, and confirm the formula $P(A) + P(B) - 2P(A \cap B)$.
10. **(Computation)** (Adapted from Problem Set 1, Problem 4.) Alice and Bob each choose a number in $[0, 4]$; the pair is uniform on the square $[0,4]^2$. Let $A$: $|x - y| > 1$; $B$: at least one number exceeds 1; $C$: the numbers are equal; $D$: Alice's number $x$ exceeds 1. Find $P(B)$, $P(C)$, $P(A)$ and $P(A \cap D)$.
11. **(Computation)** (Adapted from Problem Set 1, Problem 5.) A dart board is a disk of radius 8 inches. A dart landing within 2 inches of the centre scores 100, between 2 and 5 inches scores 50, and beyond 5 inches scores 10. Mike's dart is uniform on the board. (a) Find $P(100)$ and $P(50)$ for Mike. (b) John is right-handed: his dart is twice as likely to land in the right half as in the left half, and uniform within each half. Find $P(100)$ and $P(50)$ for John, and explain the relationship between the answers.
12. **(Computation)** In the meeting problem of Section 1.7, the friend who arrives first waits only until the other arrives or the patience runs out, but now the two friends have *different* patience: Friend 1 waits 20 minutes and Friend 2 waits 40 minutes. Arrival times $(s, t)$ in hours after noon are uniform on the unit square (Friend 1 arrives at $s$, Friend 2 at $t$). Find $P(\text{meet})$. Check that equal patience of 20 minutes recovers $5/9$.
13. **(Computation)** A model on $\{1, 2, 3, \dots\}$ has $P(n) = c \cdot 3^{-n}$. Find $c$, then $P(n \text{ is even})$ and $P(n \ge 4)$, and justify each step by the axiom used.
14. **(Proof)** A probability law on the real line satisfies $P([0, x]) = 1 - e^{-x}$ for every $x > 0$. Using Theorem 1.1, find (a) $P([0, \infty))$, (b) $P(\{0\})$, (c) $P([2, \infty))$.
15. **(Concept)** In the uniform law on the unit square: (a) give a nonempty event of probability 0; (b) give an event of probability 1 that is not all of $\Omega$; (c) explain why $P(\Omega) = 1$ does not contradict the fact that every point has probability 0; (d) in the first-head model $P(N = n) = 2^{-n}$, can a nonempty event have probability 0?
16. **(Application)** *Beyond the course.* Two sensors share a radio channel. Each sends one packet of duration $d$ milliseconds, starting at a time uniformly distributed in $[0, 1]$ ms, and the two start times are uniform on the unit square. The packets collide if their start times differ by less than $d$. (a) Find the collision probability for $d = 0.2$ ms. (b) Find the longest packet duration for which the collision probability is at most $5\%$.
17. **(Concept)** Two fair coins that look identical are flipped. Model A uses $\Omega_A = \{HH, HT, TH, TT\}$ with equal probabilities; Model B uses $\Omega_B = \{\text{two heads}, \text{one of each}, \text{two tails}\}$ with equal probabilities. Both lists are mutually exclusive and collectively exhaustive. What does each model say about $P(\text{one of each})$? In 1000 trials you observe 503 mixed results. Which model does that support, and what does it say about how to choose a sample space?

### Solutions

> **Solution 1.1**
>
> (i) Valid. (ii) Invalid: the sum 7 is in neither list, so the list is not collectively exhaustive. (iii) Invalid: a sum of 8 is both even and at least 7, so the entries overlap; a sum of 3 is neither, so there is also a gap. (iv) Valid: doubles have even sums, so they cannot have sum 7; "anything else" collects all the remaining pairs.
>
> Counting ordered pairs among 36: the sum 7 arises from $(1,6), (2,5), (3,4), (4,3), (5,2), (6,1)$, six pairs, so $P(\text{sum} = 7) = 6/36 = 1/6$. The sum 2 arises only from $(1,1)$, so $P(\text{sum} = 2) = 1/36$.
>
> Giving each element of list (i) probability $1/11$ would make these two equal, contradicting the counts above. List (i) is a valid sample space but its outcomes are not equally likely; the 36-pair space is the one on which the discrete uniform law is appropriate.

> **Solution 1.2**
>
> (a) Exactly two: $(A \cap B \cap C^c) \cup (A \cap B^c \cap C) \cup (A^c \cap B \cap C)$, three regions.
>
> (b) "$B$ and $C$ do not both occur" is $(B \cap C)^c = B^c \cup C^c$, so the event is $A \cap (B^c \cup C^c)$. It consists of the regions "A only", "A and B only", "A and C only": three regions. (Equivalently $A$ minus $A \cap B \cap C$, which has the same three regions.)
>
> (c) At least two: $(A \cap B) \cup (A \cap C) \cup (B \cap C)$. This contains the three "exactly two" regions and the region where all three occur: four regions.
>
> (d) By De Morgan, $((A \cap B) \cup C)^c = (A \cap B)^c \cap C^c = (A^c \cup B^c) \cap C^c$. It consists of the outcomes outside $C$ that are not in both $A$ and $B$: the regions "none", "A only", "B only" (all outside $C$), so three regions.

> **Solution 1.3**
>
> (a) $\max = 3$: the pairs with a 3 and both entries at most 3 are $(3,1), (3,2), (3,3), (1,3), (2,3)$. So $P = 5/16$.
>
> (b) $|X - Y| = 1$: $(1,2), (2,1), (2,3), (3,2), (3,4), (4,3)$. So $P = 6/16 = 3/8$.
>
> (c) The product is odd only when both numbers are odd, i.e. both in $\{1, 3\}$: $2 \times 2 = 4$ outcomes. By the complement rule, $P(XY \text{ even}) = 1 - 4/16 = 12/16 = 3/4$.

> **Solution 1.4**
>
> Let $P(k) = ck$. Normalization: $c(1 + 2 + 3 + 4 + 5 + 6) = 21c = 1$, so $c = 1/21$ and $P(k) = k/21$.
>
> $P(\text{even}) = (2 + 4 + 6)/21 = 12/21 = 4/7$. $P(\text{face} \ge 5) = (5 + 6)/21 = 11/21$. The primes among the faces are 2, 3, 5: $P = (2 + 3 + 5)/21 = 10/21$.
>
> Check: $P(\text{odd}) = (1 + 3 + 5)/21 = 9/21$, and $12/21 + 9/21 = 1$.

> **Solution 1.5**
>
> Let $B$ be broadband and $L$ landline: $P(B) = 0.55$, $P(L) = 0.40$, $P(B \cap L) = 0.25$.
>
> (a) $P(B \cup L) = 0.55 + 0.40 - 0.25 = 0.70$, so $P(\text{neither}) = 1 - 0.70 = 0.30$.
>
> (b) Exactly one: $P(B) + P(L) - 2P(B \cap L) = 0.55 + 0.40 - 0.50 = 0.45$. Check via the partition: broadband only $= 0.55 - 0.25 = 0.30$, landline only $= 0.40 - 0.25 = 0.15$, sum $0.45$.
>
> (c) Broadband but no landline: $P(B \cap L^c) = P(B) - P(B \cap L) = 0.30$.
>
> Check: neither $0.30$ + broadband only $0.30$ + both $0.25$ + landline only $0.15$ $= 1$.

> **Solution 1.6**
>
> Apply property 5 to the events $A \cup B$ and $C$:
> $P(A \cup B \cup C) = P(A \cup B) + P(C) - P((A \cup B) \cap C)$.
> Expand the first term with property 5 again: $P(A \cup B) = P(A) + P(B) - P(A \cap B)$.
> The distributive law gives $(A \cup B) \cap C = (A \cap C) \cup (B \cap C)$, and the intersection of those two events is $A \cap B \cap C$, so property 5 gives
> $P((A \cap C) \cup (B \cap C)) = P(A \cap C) + P(B \cap C) - P(A \cap B \cap C)$.
> Substituting both expansions:
> $P(A \cup B \cup C) = P(A) + P(B) - P(A \cap B) + P(C) - P(A \cap C) - P(B \cap C) + P(A \cap B \cap C)$, which is the claim.
>
> Numerical check: $P(A) = 3/6$, $P(B) = 3/6$, $P(C) = 4/6$. The pair intersections are $A \cap B = \{2\}$, $A \cap C = \{3\}$, $B \cap C = \{4, 6\}$, with probabilities $1/6, 1/6, 2/6$, and $A \cap B \cap C = \varnothing$. The formula gives $3/6 + 3/6 + 4/6 - (1/6 + 1/6 + 2/6) + 0 = 10/6 - 4/6 = 1$. Directly, $A \cup B \cup C = \{1, 2, 3, 4, 5, 6\}$ has probability 1. ✓

> **Solution 1.7**
>
> By De Morgan, $(A \cap B \cap C)^c = A^c \cup B^c \cup C^c$. The union bound for three events (Section 1.5) gives $P(A^c \cup B^c \cup C^c) \le P(A^c) + P(B^c) + P(C^c) = (1 - P(A)) + (1 - P(B)) + (1 - P(C))$. Hence
> $P(A \cap B \cap C) = 1 - P(A^c \cup B^c \cup C^c) \ge 1 - 3 + P(A) + P(B) + P(C) = P(A) + P(B) + P(C) - 2$.
>
> With the given numbers: $0.9 + 0.8 + 0.7 - 2 = 0.4$, so all three events occur together with probability at least $0.4$.
>
> The bound is attained exactly when the union bound is an equality. That happens when $A^c$, $B^c$, $C^c$ are pairwise disjoint, and more generally whenever their pairwise intersections all have probability zero (compare Exercise 8). For example, partition $\Omega$ into $A^c$ (probability $0.1$), $B^c$ ($0.2$), $C^c$ ($0.3$), and a remainder of probability $0.4$; then $P(A \cap B \cap C) = 0.4$.

> **Solution 1.8**
>
> By property 5, $P(A \cup B) = P(A) + P(B) - P(A \cap B)$. Since $P(A \cap B) \ge 0$ (Axiom 1), $P(A \cup B) \le P(A) + P(B)$. The difference $P(A) + P(B) - P(A \cup B)$ equals $P(A \cap B)$, so equality holds if and only if $P(A \cap B) = 0$.
>
> Example: uniform law on $[0, 1]$ (probability is length), $A = [0, 0.5]$ and $B = [0.5, 1]$. They share the point $0.5$, so $A \cap B = \{0.5\} \ne \varnothing$, but a point has length 0, so $P(A \cap B) = 0$ and $P(A \cup B) = 1 = 0.5 + 0.5$.

> **Solution 1.9**
>
> The event $A \cup B$ splits into two disjoint pieces: the part where both occur, $A \cap B$, and the part where exactly one occurs, $(A \cap B^c) \cup (A^c \cap B)$. By Axiom 3, $P(A \cup B) = P(A \cap B) + P(\text{exactly one})$, so $P(\text{exactly one}) = P(A \cup B) - P(A \cap B)$. Substituting property 5 for $P(A \cup B)$ gives $P(A) + P(B) - 2P(A \cap B)$, the same formula as property 7.
>
> Numbers: $P(A \cap B) = P(A) + P(B) - P(A \cup B) = 0.5 + 0.4 - 0.7 = 0.2$. Exactly one: $0.7 - 0.2 = 0.5$, and by the other formula $0.5 + 0.4 - 2(0.2) = 0.5$. ✓

> **Solution 1.10**
>
> The square has area $16$.
>
> $B$: the complement is "both numbers are at most 1", a square of side 1 and area 1. So $P(B) = 1 - 1/16 = 15/16$.
>
> $C$: the diagonal $x = y$ is a line with area 0, so $P(C) = 0$.
>
> $A$: the event $|x - y| > 1$ consists of two triangles. The part with $y - x > 1$ has vertices $(0, 1), (0, 4), (3, 4)$, legs 3, area $9/2$; the other part is its mirror image. Total area $9$, so $P(A) = 9/16$.
>
> $A \cap D$: the part with $x - y > 1$ forces $x > 1$, so all of that triangle (area $9/2$) lies in $D$. For the part $y - x > 1$ we need $x > 1$ too: for $1 < x < 3$ the allowed $y$ range from $x + 1$ to $4$, length $3 - x$, so the area is $\int_1^3 (3 - x)\,dx = 2$. Total area $9/2 + 2 = 13/2$, so $P(A \cap D) = (13/2)/16 = 13/32$.
>
> Check: the part of $A$ with $x \le 1$ is $\int_0^1 (3 - x)\,dx = 5/2$, and $13/2 + 5/2 = 9$. ✓

> **Solution 1.11**
>
> (a) Area is proportional to radius squared; the board has area $64\pi$. The inner disk has area $4\pi$, so $P(100) = 4\pi/(64\pi) = 1/16$. The ring from 2 to 5 inches has area $25\pi - 4\pi = 21\pi$, so $P(50) = 21/64$.
>
> (b) The right half carries total probability $2/3$ and the left half $1/3$ (they add to 1 and the right is twice the left). Within the right half the law is uniform, so the probability of the part of the inner disk lying in the right half is $(2/3)\cdot (2\pi)/(32\pi) = (2/3)(1/16)$, since the right half of the inner disk has area $2\pi$ and the right half of the board has area $32\pi$. Similarly the left half contributes $(1/3)(1/16)$. Total $P(100) = (2/3 + 1/3)/16 = 1/16$.
>
> The ring behaves the same way: the right half of the ring has area $21\pi/2$ out of $32\pi$, a fraction $21/64$, and likewise on the left, so $P(50) = (2/3)(21/64) + (1/3)(21/64) = 21/64$.
>
> John's answers match Mike's. Each zone is symmetric under a left-right reflection, so it occupies the same *fraction* of each half; the weighting between halves therefore drops out because the two weights add to 1.

> **Solution 1.12**
>
> Let $s$ and $t$ be the arrival times of Friend 1 (patience $a = 1/3$ hour) and Friend 2 (patience $b = 2/3$ hour). If $s < t$, Friend 1 arrives first and waits for $a$ hours, so they meet if and only if $t - s \le a$; they fail to meet when $t - s > a$. If $t < s$, Friend 2 arrives first and waits for $b$ hours, so they fail to meet when $s - t > b$.
>
> The failing region $t - s > 1/3$ is a right triangle with legs $1 - 1/3 = 2/3$: area $\tfrac12 (2/3)^2 = 2/9$. The failing region $s - t > 2/3$ is a right triangle with legs $1 - 2/3 = 1/3$: area $\tfrac12 (1/3)^2 = 1/18$. These regions are disjoint, so
>
> $P(\text{fail}) = 2/9 + 1/18 = 5/18$ and $P(\text{meet}) = 13/18 \approx 0.722$.
>
> With both patiences $1/3$, the two triangles each have area $2/9$, so $P(\text{meet}) = 1 - 4/9 = 5/9$, matching Section 1.7. ✓ The extra patience of Friend 2 raises the meeting probability from $0.556$ to $0.722$.

> **Solution 1.13**
>
> Normalization (Axiom 2) with countable additivity: $1 = \sum_{n \ge 1} c\,3^{-n} = c \cdot \dfrac{1/3}{1 - 1/3} = c \cdot \dfrac12$. So $c = 2$ and $P(n) = 2 \cdot 3^{-n}$.
>
> Even: by countable additivity applied to the disjoint events $\{2\}, \{4\}, \{6\}, \dots$,
> $P(\text{even}) = \sum_{k \ge 1} 2 \cdot 3^{-2k} = 2 \sum_{k \ge 1} 9^{-k} = 2 \cdot \dfrac{1/9}{1 - 1/9} = 2 \cdot \dfrac18 = \dfrac14$.
>
> At least 4: $P(n \ge 4) = \sum_{n \ge 4} 2 \cdot 3^{-n} = 2 \cdot \dfrac{3^{-4}}{1 - 1/3} = 2 \cdot \dfrac{1}{81} \cdot \dfrac32 = \dfrac1{27}$.
>
> Check by the complement rule: $P(n \le 3) = 2(1/3 + 1/9 + 1/27) = 2 \cdot 13/27 = 26/27$ (finite additivity), and $1 - 26/27 = 1/27$. ✓

> **Solution 1.14**
>
> (a) The sets $[0, n]$ increase to $[0, \infty)$, so by Theorem 1.1(a), $P([0, \infty)) = \lim_{n} (1 - e^{-n}) = 1$.
>
> (b) The formula is given only for $x > 0$, so $P(\{0\})$ is not handed to us directly. The sets $[0, 1/n]$ decrease, and their intersection is $\{0\}$ (the only number in every $[0, 1/n]$ is $0$). By Theorem 1.1(b), $P(\{0\}) = \lim_n (1 - e^{-1/n}) = 1 - e^0 = 0$.
>
> (c) The sets $[0, 2 - 1/n]$ increase to $[0, 2)$, so $P([0, 2)) = \lim_n (1 - e^{-(2 - 1/n)}) = 1 - e^{-2}$. The event $[2, \infty)$ is the complement of $[0, 2)$ within $[0, \infty)$, which has probability 1 by (a); hence $P([2, \infty)) = 1 - (1 - e^{-2}) = e^{-2} \approx 0.1353$.
>
> Consistency check: $P([2, \infty)) = \lim_n P([2, n]) = \lim_n (e^{-2} - e^{-n}) = e^{-2}$, using $P([2, n]) = P([0, n]) - P([0, 2))$.

> **Solution 1.15**
>
> (a) Any single point such as $(0.5, 0.3)$, or the diagonal segment $\{y = x\}$: area 0, so probability 0 (and the events are nonempty).
>
> (b) The square minus its centre point: its area is $1 - 0 = 1$, so its probability is 1, though it is not $\Omega$.
>
> (c) $\Omega$ is a union of uncountably many points, each of probability 0. Axiom 3 and its countable version only add the probabilities of two, finitely many, or a *sequence* of disjoint events; the points of a square cannot be listed as a sequence, so no axiom says $P(\Omega)$ is the sum of the point probabilities. The law is defined through areas of regions, and the area of the whole square is 1.
>
> (d) No. Every one-point event $\{n\}$ has probability $2^{-n} > 0$, and any nonempty event contains at least one such point, so by monotonicity its probability is at least $2^{-n} > 0$. Here, unlike in the continuous model, probability zero does mean impossible (empty).

> **Solution 1.16**
>
> (a) Collision means $|s - t| < d$. The failing region (no collision) is $|s - t| \ge d$: two triangles with legs $1 - d$, total area $(1 - d)^2$. So $P(\text{collision}) = 1 - (1 - d)^2$. For $d = 0.2$: $1 - 0.64 = 0.36$.
>
> (b) We need $1 - (1 - d)^2 \le 0.05$, i.e. $(1 - d)^2 \ge 0.95$, so $1 - d \ge \sqrt{0.95} \approx 0.974679$ and $d \le 1 - \sqrt{0.95} \approx 0.02532$ ms, about $25.3$ microseconds.
>
> Check: $d = 0.02532$ gives $1 - (0.97468)^2 = 1 - 0.95000 \approx 0.05$. ✓
>
> This is the meeting problem with "patience" $d$ for both parties; the sensors are the two friends, and a collision is a meeting.

> **Solution 1.17**
>
> Model A: one of each is $\{HT, TH\}$, two of four equally likely outcomes, so $P = 2/4 = 1/2$. Model B: one of three equally likely outcomes, so $P = 1/3$.
>
> With 1000 trials the models predict about $500$ and about $333$ mixed results. The observed 503 is close to 500 and far from 333, so the data support Model A.
>
> The lesson: both lists are valid sample spaces, but a uniform law is only appropriate for outcomes that are really equally likely. Treating the coins as distinguishable (first coin, second coin) even when they look identical produces outcomes that are equally likely; lumping $HT$ and $TH$ into one outcome gives an outcome twice as likely as the others. The sample space and the law are both modelling choices, and the data can challenge them.

## 1.12 Summary

A probabilistic model has two parts. The **sample space** $\Omega$ lists all possible outcomes so that they are mutually exclusive and collectively exhaustive, at a granularity suited to the question. The **probability law** assigns to each **event**, a subset of $\Omega$, a number $P(A)$. Events combine through set operations, and the translation "complement = not, intersection = and, union = or" is the basic skill for setting up problems.

The law must obey three axioms: nonnegativity, normalization $P(\Omega) = 1$, and additivity for disjoint events, strengthened to countable additivity for infinite sequences of disjoint events. From them follow all the general rules you will need.

- Complement: $P(A^c) = 1 - P(A)$, hence $P(A) \le 1$ and $P(\varnothing) = 0$.
- Monotonicity: $A \subset B$ implies $P(A) \le P(B)$.
- Union: $P(A \cup B) = P(A) + P(B) - P(A \cap B) \le P(A) + P(B)$.
- Exactly one of $A$, $B$: $P(A) + P(B) - 2P(A \cap B)$.
- Partitions: $P(A) = \sum_i P(A \cap S_i)$ for any partition $S_1, S_2, \dots$ of $\Omega$ (finite, or countable using countable additivity).
- Discrete uniform law: $P(A) = |A|/|\Omega|$, so probability becomes counting. Equal likelihood is a modelling assumption.
- Continuous uniform law on a region: $P(A) = \text{area}(A)/\text{area}(\Omega)$. Single points have probability 0, and probability 0 does not mean impossible.
- Continuity: increasing unions and decreasing intersections of events pass through the limit of $P$.

The recipe for every problem in this chapter is the one Lecture 1 describes: set up the sample space, state the law, translate the question into an event, draw the event, and compute. Probabilities then mean beliefs or long-run frequencies, but the choice of law is a modelling decision that data can confirm or reject.

## Sources

Course: MIT OpenCourseWare 6.041SC Probabilistic Systems Analysis and Applied Probability, Fall 2013 (John Tsitsiklis and staff), https://ocw.mit.edu/courses/6-041sc-probabilistic-systems-analysis-and-applied-probability-fall-2013/ . Licensed by MIT OpenCourseWare under a Creative Commons licence.

- Lecture 1 (video transcript, Fall 2013, and the lecture slides): sample spaces, granularity, sequential descriptions, events, the axioms, discrete and continuous uniform laws, countable additivity. The 2011 caption version of the same lecture was consulted as an alternate delivery.
- Problem Set 1 and its solutions: the event-translation problem, the weighted dice, the uniform law on a square, the dart board, Bonferroni's inequality and the continuity-of-limits problem. Exercises 7, 10 and 11 are adapted from Problem Set 1.
- Recitation 1 (problems and solutions): the symmetric-difference derivation, the Geniuses and Chocolates problem, the loaded die, the meeting problem and the continuity property. Exercise 9 is adapted from Recitation 1.
- Recitation videos: "Geniuses and Chocolates" (Katie Szeto), "The Probability of the Difference of Two Events" (Kuang Xu), and "Uniform Probabilities on a Square" (Jimmy Li).
- Textbook readings cited in the lecture slides: Bertsekas and Tsitsiklis, *Introduction to Probability*, Sections 1.1 and 1.2.

Author-created material (not from the course): all numerical examples and exercises other than those marked as adapted; the frequency discussion in Section 1.10, the uniform-in-what warning in Section 1.7, the collision application in Exercise 16, and the two interactives.
