## 3.1 When probability becomes counting

Your phone asks you to pick a four-digit PIN. A friend says: "People pick random digits, so surely no digit repeats about half the time." Is she right? To find out you would compare two numbers: how many four-digit PINs there are, and how many of them have four different digits. Listing all $10\,000$ PINs by hand is hopeless, but you do not need to list anything. There are 10 choices for the first digit, then 9 for the second (one digit is used), then 8, then 7, so $10\cdot 9\cdot 8\cdot 7 = 5040$ PINs with no repeated digit. If every PIN is equally likely, the probability of no repeated digit is $5040/10\,000 = 0.504$. Your friend was right, and the answer needed only a way to count without listing.

That is the whole subject of this chapter. In Chapter 1 you met the discrete uniform probability law: when a finite sample space has equally likely outcomes, the probability of an event is a ratio of two counts. In Lecture 4 of MIT 6.041SC, Tsitsiklis opens by saying that the solution of many probability problems "actually reduces to successfully counting the cardinalities of various sets". He also stresses that there is no new probabilistic concept in the lecture: every probability rule is the one you already know, and the new work is purely in counting. This chapter builds the counting toolkit and uses it on the course's examples: dice, card hands, coin tosses, birthdays, rooks on a chessboard, random class assignments, and hats.

The toolkit has five pieces, each built on the one before.

- The **basic counting principle**: multiply the number of choices at each stage.
- **Permutations**: orderings of $n$ objects, and ordered lists of $k$ objects chosen from $n$.
- **Combinations**: unordered selections, counted by the binomial coefficient.
- **Partitions**: splitting a set into labelled groups of prescribed sizes, counted by the multinomial coefficient.
- **Probability laws that need counting**: the binomial, hypergeometric and multinomial probabilities.

The lecture's own warning applies from the start: counting is "a pretty simple affair conceptually, but it's a topic that can also get to be pretty tricky". The tricks are not mysterious. They come down to describing the objects you count through a sequence of simple choices, and checking each answer in a way that does not use the same reasoning twice. We spend as much time on the checks as on the formulas.

## 3.2 The discrete uniform law

### The problem it solves

Suppose an experiment has finitely many outcomes and nothing favours one over another: a fair die, a well-shuffled deck, a random PIN. Then one number, the size of the sample space, determines the probability of every single outcome, and the probability of any event is its share of the outcomes. The difficulty has moved from probability to *counting the outcomes of an event*, which may be described only in words.

### The law

Let $\Omega$ be a finite sample space with $N = |\Omega|$ outcomes, where $|\cdot|$ denotes the number of elements of a set (its *cardinality*). The outcomes are **equally likely** if each single-outcome event $\{\omega\}$ has the same probability.

> **Theorem 3.1 (discrete uniform law)**
>
> If $\Omega$ is finite and its outcomes are equally likely, then every outcome has probability $1/N$, and for every event $A \subseteq \Omega$
>
> $\mathbf{P}(A) = \frac{|A|}{|\Omega|} = \frac{\text{number of elements of } A}{\text{total number of outcomes}}$.

**Proof.** The single-outcome events $\{\omega_1\}, \ldots, \{\omega_N\}$ are disjoint and their union is $\Omega$. By additivity and normalization (Chapter 1), $1 = \mathbf{P}(\Omega) = \sum_{i=1}^{N} \mathbf{P}(\{\omega_i\})$. All $N$ terms are equal, so each equals $1/N$. If $A$ has $n = |A|$ elements, $A$ is the disjoint union of its $n$ single-outcome events, so $\mathbf{P}(A) = n \cdot (1/N) = |A|/|\Omega|$. $\blacksquare$

Tsitsiklis writes the same two numbers as a capital $N$ for the sample space and a little $n$ for the event, and observes: "all that we need to be able to do is to figure out" these two numbers. That sentence is the plan for the chapter.

> **Worked example 3.1: a number from 1 to 100**
>
> A number is chosen uniformly at random from $\{1, 2, \ldots, 100\}$. What is the probability that it is divisible by 6 or by 8 (or both)?
>
> Let $S$ be "divisible by 6" and $E$ be "divisible by 8". The multiples of 6 up to 100 are $6, 12, \ldots, 96$, so $|S| = \lfloor 100/6 \rfloor = 16$. The multiples of 8 are $8, 16, \ldots, 96$, so $|E| = \lfloor 100/8 \rfloor = 12$. A number divisible by both is divisible by their least common multiple, 24: the numbers $24, 48, 72, 96$, so $|S \cap E| = 4$.
>
> By inclusion–exclusion (Chapter 1), $|S \cup E| = 16 + 12 - 4 = 24$. By the uniform law, $\mathbf{P}(S \cup E) = 24/100 = 0.24$.
>
> Check by direct listing of the union: multiples of 6 (16 numbers) plus the multiples of 8 that are not multiples of 6: $8, 16, 32, 40, 56, 64, 80, 88$ (8 numbers). $16 + 8 = 24$. ✓

### Assumptions, and a classic trap

The uniform law is not a theorem about "a finite sample space". It is a theorem about a finite sample space *whose outcomes are equally likely*, and that is a modelling assumption you must justify. Roll two fair dice and record only the sum. The sample space $\{2, 3, \ldots, 12\}$ has 11 elements, but $\mathbf{P}(\text{sum} = 7) = 6/36 = 1/6$, not $1/11$. The 11 sums are not equally likely; the 36 ordered pairs of faces are. The honest way to use the uniform law is to choose a sample space whose elements *are* equally likely (here: ordered pairs), and count in that space.

> **Warning: the uniform law needs equally likely outcomes**
>
> Before dividing two counts, state in words why every outcome of your sample space has the same probability: fair die, perfect shuffle, "chosen at random", independent fair tosses. If you cannot, the ratio of counts is not a probability. A second, subtler requirement is that numerator and denominator count the *same kind of object* (both ordered lists, or both unordered sets). Sections 3.4 and 3.5 return to this.

The lecture draws the same line when it moves to biased coins (Section 3.6): with an unfair coin the sequences of tosses are not equally likely, but inside a conditioning event such as "exactly 3 heads" they are, and then counting works again.

## 3.3 The basic counting principle

### The problem

Most sets that we need to count are described through a *process*: build a licence plate, deal a hand, answer a questionnaire. Counting them one by one is impossible, but counting the ways to carry out the process is easy, because a process is a sequence of small decisions.

### Statement

> **Theorem 3.2 (basic counting principle)**
>
> Suppose a process has $r$ stages. At stage 1 there are $n_1$ choices. Whatever choice was made at stages $1, \ldots, i-1$, there are exactly $n_i$ choices at stage $i$. Then there are $n_1 n_2 \cdots n_r$ possible sequences of choices. If, in addition, each result of the process comes from exactly one sequence of choices, the process has $n_1 n_2 \cdots n_r$ possible results.

There are two hypotheses, and both are worth reading twice. First, "exactly $n_i$ choices, whatever happened earlier": the *number* of options at a stage may not depend on earlier choices, but the *identity* of the options may. When you pick three people for president, then secretary, then treasurer from 10 people, the options at stage 2 are different people depending on who became president, but there are always 9 of them. Second, "each result comes from exactly one sequence": if two different sequences of choices can produce the same result, the product counts that result more than once. Picking a two-person committee by "first member, then second member" gives $10 \cdot 9 = 90$ sequences, but the committee $\{\text{Ana}, \text{Ben}\}$ arises from two of them (Ana then Ben, Ben then Ana), so there are only $45$ committees. Section 3.5 handles exactly this kind of overcounting.

**Why it is true.** Draw the process as a tree (Figure 3.1). The root has $n_1$ branches. Each of those ends at a node with $n_2$ branches, so after two stages there are $n_1 n_2$ nodes: $n_1$ groups of $n_2$, which is multiplication by definition. Each of those has $n_3$ branches, giving $n_1 n_2 n_3$ nodes, and so on. Each leaf at the last level is reached by exactly one path from the root, so the leaves correspond one-to-one to the sequences of choices, and there are $n_1 n_2 \cdots n_r$ of them. When each result comes from exactly one sequence, the results correspond one-to-one to the leaves as well. The recitation on rooks makes the same point with a two-stage sandwich: 2 breads times 3 fillings is 6 sandwiches because "for every other option you have at the first stage, you have to add an additional three options for the second stage".

### Figure: a tree of three stages

Take the four letters A, B, C, D and form a three-letter list using each letter at most once. The tree has 4 choices at the first stage, 3 at the second and 2 at the third. In the figure, look at how the number of branches stays the same at every node of one level even though the letters on them change; the 24 leaves are the 24 lists.

<!-- visual:f3-1 -->

### Examples

> **Worked example 3.2: licence plates**
>
> A plate has three letters followed by four digits, using the 26-letter English alphabet. With repetition allowed there are 26 choices for each of three letters and 10 for each of four digits:
>
> $26^3 \cdot 10^4 = 17\,576 \cdot 10\,000 = 175\,760\,000$.
>
> If no letter may repeat and no digit may repeat, the choices shrink at each stage:
>
> $(26 \cdot 25 \cdot 24)(10 \cdot 9 \cdot 8 \cdot 7) = 15\,600 \cdot 5040 = 78\,624\,000$.
>
> The probability that a uniformly random plate (repetition allowed) has no repeated letter and no repeated digit is $78\,624\,000 / 175\,760\,000 = 0.4473\ldots$ Sanity check: it is at most $0.504$, the chance for the four digits alone from Section 3.1, and the letters can only lower it further.

> **Worked example 3.3: a menu**
>
> A lunch deal has 3 breads, 4 fillings and 2 sauces, and you take exactly one of each. There are $3 \cdot 4 \cdot 2 = 24$ different lunches. If the shop adds a "no sauce" option, the third stage has 3 options and the count is $3 \cdot 4 \cdot 3 = 36$. Adding an option at a stage multiplies the total by $(n_i + 1)/n_i$, not adds one.

### Subsets: an $n$-stage binary process

Lecture 4 uses the principle to count the subsets of $\{1, 2, \ldots, n\}$. To build a subset, visit the elements in turn and decide for each: in or out. That is $n$ stages with 2 choices each, so

$$
\text{number of subsets of an } n\text{-element set} = \underbrace{2 \cdot 2 \cdots 2}_{n} = 2^n .
$$

This includes the empty set and the whole set. Check at $n = 1$: the set $\{1\}$ has the subsets $\varnothing$ and $\{1\}$, so 2. At $n = 3$, the subsets of $\{1,2,3\}$ are $\varnothing$, three singletons, three pairs and the full set: $1 + 3 + 3 + 1 = 8 = 2^3$. ✓

### Example: six dice, all different

The lecture's first probability example is rolling a fair die six times. Each outcome is a list $(d_1, \ldots, d_6)$, and by independence and fairness every list has probability $(1/6)^6$, so the outcomes are equally likely and the uniform law applies. The sample space has $6^6 = 46\,656$ outcomes (six stages, six choices each). The event "all six numbers differ" consists of the lists that use each of 1 to 6 exactly once, in some order; counting them as a process, 6 choices for the first roll, then 5, then 4, and so on, gives $6\cdot5\cdot4\cdot3\cdot2\cdot1 = 720$. Therefore

$$
\mathbf{P}(\text{all different}) = \frac{720}{46\,656} = \frac{5}{324} \approx 0.0154 .
$$

### Ordering the stages: constraints first

The principle lets you choose the order of the stages, and a good choice avoids case analysis. The choices at each stage must be the *same in number* for every earlier history, and constraints often break that.

> **Worked example 3.4: three-digit numbers with distinct digits**
>
> How many numbers from 100 to 999 have three different digits? Choose the hundreds digit first: it cannot be 0, so 9 choices. The tens digit may be 0 but not the digit used, so 9 choices. The units digit avoids two used digits: 8 choices. Total $9\cdot 9\cdot 8 = 648$.
>
> Now count those that are *even*. Choosing digits left to right fails, because the number of options for the last digit depends on whether earlier digits were even. Start with the constrained digit instead, and split into two cases that each have a fixed structure.
>
> - Units digit 0: then the hundreds digit has 9 choices (1 to 9) and the tens digit 8 choices, so $9 \cdot 8 = 72$.
> - Units digit 2, 4, 6 or 8 (4 choices): the hundreds digit cannot be 0 or the units digit, so 8 choices; the tens digit cannot be either used digit, so 8 choices. Total $4 \cdot 8 \cdot 8 = 256$.
>
> The total is $72 + 256 = 328$. (A brute-force count of the 900 numbers confirms 648 and 328; see the verification script.) The two cases are disjoint, so we *add* them. The rule of thumb: stages multiply, disjoint cases add.

## 3.4 Permutations and $k$-permutations

### Orderings of $n$ objects

A **permutation** of a set of $n$ distinct objects is a way of listing all of them in a row. For the set $\{1,2,3,4\}$, the list $(2,3,4,1)$ is one permutation. To count them, fill the $n$ slots left to right. The first slot can take any of $n$ objects, the second any of the $n-1$ left, and so on until the last slot, which has one object left and so no choice:

$$
n \cdot (n-1) \cdots 2 \cdot 1 = n! .
$$

The symbol $n!$ is read "$n$ factorial". The counting principle applies because each stage has a fixed number of options.

Factorials grow very fast: $5! = 120$, $10! = 3\,628\,800$ and $20! = 2\,432\,902\,008\,176\,640\,000$, about $2.4 \times 10^{18}$. This is why we count instead of listing.

### Why $0! = 1$

The product $n(n-1)\cdots 1$ makes no sense for $n = 0$, so $0!$ needs a definition. The lecture admits that "in some ways it's arbitrary" and defines $0! = 1$ "in a way that makes this formula right". The choice is also natural: there is exactly one way to arrange zero objects, namely the empty arrangement. With $0! = 1$ the formulas below also work at their extreme values, which Section 3.5 checks.

### Ordered lists of $k$ objects: $k$-permutations

How many ordered lists of $k$ distinct objects can be made from $n$ objects, $0 \le k \le n$? Again fill $k$ slots: $n$ choices, then $n-1$, and so on. The $k$-th slot has $n - (k-1) = n-k+1$ choices:

$$
n(n-1)(n-2)\cdots(n-k+1) = \frac{n!}{(n-k)!} .
$$

The equality holds because $n! = n(n-1)\cdots(n-k+1)\cdot(n-k)(n-k-1)\cdots 1$ and the last part is $(n-k)!$, which cancels. The lecture warns about the usual slip: the last factor is $n-k+1$, not $n-k$, because the subtractions start after the first slot. For $k = n$ this is $n!/0! = n!$, the permutations again; for $k = 0$ it is $n!/n! = 1$, the single empty list.

> **Worked example 3.5: a podium and a queue**
>
> Eight runners finish a race with no ties. In how many ways can gold, silver and bronze be awarded? This is an ordered list of 3 from 8: $8 \cdot 7 \cdot 6 = 336 = 8!/5!$. ✓ (since $8!/5! = 40\,320/120 = 336$).
>
> Six friends stand in a row for a photo, but Ana and Ben insist on standing next to each other. Treat the pair as one block: there are $5! = 120$ orders of the five units (four friends plus the block), and the block can be arranged in 2 ways (Ana left or Ben left). Total $120 \cdot 2 = 240$, out of $6! = 720$ unrestricted orders. The probability that a random photo order puts them together is $240/720 = 1/3$. Check by a second method: Ana is in one of 6 positions; in the 2 end positions Ben has 1 neighbouring slot, in the 4 interior positions 2 slots, so $P = (2 \cdot 1 + 4 \cdot 2)/(6 \cdot 5) = 10/30 = 1/3$. ✓

## 3.5 Combinations and the binomial coefficient

### The problem

Often order does not matter: a committee, a poker hand, a set of lottery numbers. A 5-person committee drawn from 100 people is a *subset*. How many subsets of size $k$ does an $n$-element set have? We do not yet know, so we give the answer a name.

> **Definition (binomial coefficient)**
>
> $\binom{n}{k}$, read "$n$ choose $k$", is the number of $k$-element subsets of a given $n$-element set, for integers $0 \le k \le n$. We also set $\binom{n}{k} = 0$ when $k > n$ or $k < 0$.

### Deriving the formula by counting a list in two ways

The lecture's argument is worth learning as a technique, because it recurs throughout the course: count the same set of objects by two different routes, and equate. The objects here are *ordered* lists of $k$ distinct items taken from $n$.

- **Route 1.** Choose the items one at a time. By Section 3.4 there are $n!/(n-k)!$ lists.
- **Route 2.** First choose which $k$ items will be in the list, in $\binom{n}{k}$ ways. Then put the chosen $k$ items in order, in $k!$ ways. By the counting principle there are $\binom{n}{k} \cdot k!$ lists.

Both routes count the same lists, so $\binom{n}{k} k! = \dfrac{n!}{(n-k)!}$, and dividing by $k!$:

$$
\binom{n}{k} = \frac{n!}{k!\,(n-k)!} .
$$

In words: the $k!$ orderings of a chosen subset all give the same subset, so the list count overcounts each subset exactly $k!$ times, and we divide it out.

### Sanity checks at the extremes

The lecture recommends testing a formula on extreme cases. With $k = n$ the formula gives $n!/(n!\,0!) = 1$: only one $n$-element subset, the whole set. With $k = 0$ it gives $n!/(0!\,n!) = 1$: only the empty subset. Both match, and both used $0! = 1$.

A numerical check: $n = 4$, $k = 2$. The pairs from $\{1,2,3,4\}$ are $12, 13, 14, 23, 24, 34$: six of them. The formula gives $4!/(2!\,2!) = 24/4 = 6$. ✓

### Symmetry

The formula is symmetric under swapping $k$ and $n-k$: $\binom{n}{k} = \binom{n}{n-k}$. The counting reason: choosing the $k$ elements to *keep* is the same decision as choosing the $n-k$ elements to *leave out*, so subsets of size $k$ and subsets of size $n-k$ pair up one-to-one. As the lecture puts it for committees, picking a subset is the same thing as partitioning the set into two pieces.

### The Pascal relation

This relation is an addition to the lecture material, included because it explains the familiar triangle of binomial coefficients. For $1 \le k \le n-1$,

$$
\binom{n}{k} = \binom{n-1}{k-1} + \binom{n-1}{k} .
$$

**Proof by counting.** Fix one particular element $x$ of the $n$-element set. Every $k$-element subset either contains $x$ or does not, and these cases are disjoint. Subsets containing $x$: the other $k-1$ members come from the remaining $n-1$ elements, in $\binom{n-1}{k-1}$ ways. Subsets not containing $x$: all $k$ members come from the remaining $n-1$ elements, in $\binom{n-1}{k}$ ways. Adding the two cases gives the left side. $\blacksquare$

Numerical check: $\binom{6}{2} = 15$ and $\binom{5}{1} + \binom{5}{2} = 5 + 10 = 15$. ✓

The relation lets you build all binomial coefficients by addition: each entry of *Pascal's triangle* is the sum of the two entries above it. The figure shows rows 0 to 8 and highlights the example above. Notice that each row is symmetric and that its entries add to a power of 2.

<!-- visual:f3-3 -->

### Summing over all sizes

The lecture asks for $\sum_{k=0}^{n} \binom{n}{k}$ and warns that expanding the factorial formula would be "half an hour" of algebra. Use meaning instead. Term $k$ counts the subsets of size $k$; the sum over all $k$ counts all subsets of all sizes, and Section 3.3 showed that number is $2^n$:

$$
\sum_{k=0}^{n} \binom{n}{k} = 2^n .
$$

Check at $n = 6$: $1 + 6 + 15 + 20 + 15 + 6 + 1 = 64 = 2^6$. ✓ Such arguments, giving a meaning to each side of an identity and showing they count the same thing, are called *combinatorial proofs*.

> **Worked example 3.6: a committee with a chair and a vice-chair**
>
> Problem Set 3 asks you to show $\sum_{k=2}^{n} k(k-1)\binom{n}{k} = n(n-1)\,2^{n-2}$ for $n \ge 2$. Count the ways to form a committee of any size from $n$ people, with one member designated chair and a different member designated vice-chair.
>
> *Route 1.* Pick the chair ($n$ ways), then the vice-chair ($n-1$ ways), then decide for each of the other $n-2$ people whether to join ($2^{n-2}$ ways). Total $n(n-1)2^{n-2}$.
>
> *Route 2.* Condition on the committee size $k$ (which must be at least 2). Choose the members in $\binom{n}{k}$ ways, then the chair among them in $k$ ways and the vice-chair in $k - 1$ ways. That is $k(k-1)\binom{n}{k}$ committees of size $k$; sum over $k$.
>
> Both count the same objects, so the identity holds. Numerical check at $n = 5$: the left side is $2\cdot1\cdot10 + 3\cdot2\cdot10 + 4\cdot3\cdot5 + 5\cdot4\cdot1 = 20 + 60 + 60 + 20 = 160$, and the right side is $5\cdot 4\cdot 2^3 = 160$. ✓

### Applications to card hands

A poker hand is an unordered set of 5 cards from 52, so there are $\binom{52}{5} = 2\,598\,960$ equally likely hands. A *flush* (all five cards of one suit, here including straight flushes) is chosen by picking the suit (4 ways) and then 5 of its 13 cards: $4\binom{13}{5} = 4 \cdot 1287 = 5148$ hands. So

$$
\mathbf{P}(\text{flush}) = \frac{5148}{2\,598\,960} = \frac{33}{16\,660} \approx 0.00198 .
$$

*Four of a kind*: pick the rank (13 ways) and then the fifth card from the remaining 48: $13 \cdot 48 = 624$ hands, so $\mathbf{P} = 624/2\,598\,960 = 1/4165 \approx 0.00024$. The count of ways to pick *five-person committees from 100 people*, which the lecture poses, is $\binom{100}{5} = 75\,287\,520$.

> **Warning: unordered in the numerator means unordered in the denominator**
>
> The hand counts above treat a hand as a *set*, so the denominator is $\binom{52}{5}$, not $52\cdot51\cdot50\cdot49\cdot48$. You could instead work with ordered deals in both numerator and denominator, and the ratio would be the same. What you must never do is mix them. Ordered numerator over unordered denominator (or the reverse) is the commonest counting mistake.

## 3.6 Binomial probabilities

### The problem

Toss a coin $n$ times. What is the probability of exactly $k$ heads? The tosses are independent and each lands heads with probability $p$ (not necessarily $1/2$). The sample space is the set of $2^n$ sequences of H and T, but with $p \ne 1/2$ the sequences are not equally likely, so the uniform law does not apply to the whole space. Counting still does the work, in two steps.

### Step 1: every sequence with $k$ heads has the same probability

By independence, the probability of a sequence is the product of the probabilities of its tosses: a factor $p$ for each H and a factor $1-p$ for each T. A sequence with $k$ heads has $n - k$ tails, so

$$
\mathbf{P}(\text{this particular sequence}) = p^{k}(1-p)^{n-k} .
$$

The order of the symbols does not matter. In the lecture's example with $n = 6$, the sequence HTTHHH has probability $p^4(1-p)^2$, and so does THHHTH.

### Step 2: count the sequences with $k$ heads

A sequence with exactly $k$ heads is determined by *which $k$ of the $n$ positions* hold the heads. That is a $k$-element subset of the $n$ positions, so there are $\binom{n}{k}$ such sequences. The sequences are disjoint events, so by additivity:

> **Theorem 3.3 (binomial probabilities)**
>
> In $n$ independent tosses of a coin with $\mathbf{P}(\text{heads}) = p$, for $k = 0, 1, \ldots, n$,
>
> $\mathbf{P}(k \text{ heads}) = \binom{n}{k}\,p^{k}(1-p)^{n-k}$.
>
> For $k > n$ the probability is 0. (If $p = 0$ or $p = 1$, read $0^0$ as $1$.)

The symbols: $p$ is the chance of heads in one toss, $n$ the number of tosses, $k$ the number of heads asked about. The factor $\binom{n}{k}$ counts patterns, and $p^k(1-p)^{n-k}$ is the probability of each pattern. Later chapters will call the number of heads a *binomial random variable*; here we only need the events "exactly $k$ heads".

> **Worked example 3.7: fair and biased**
>
> *Fair coin, 10 tosses, exactly 3 heads.* Here $p = 1/2$, so every sequence has probability $2^{-10}$, and we are in the uniform setting: $\binom{10}{3} = 120$ sequences out of $2^{10} = 1024$, so $\mathbf{P} = 120/1024 = 15/128 \approx 0.1172$.
>
> *Biased coin, $p = 0.3$, 6 tosses, exactly 2 heads.* There are $\binom{6}{2} = 15$ patterns, each with probability $0.3^2 \cdot 0.7^4 = 0.09 \cdot 0.2401 = 0.021609$. So $\mathbf{P} = 15 \cdot 0.021609 = 0.324135$.
>
> Sanity check of the second answer: the most likely single sequence (all tails) has probability $0.7^6 \approx 0.1176$. Fifteen patterns that are each far less likely than that, but not tiny, sum to about a third. Plausible.

### The probabilities sum to 1

The events "0 heads", "1 head", ..., "$n$ heads" are disjoint and together cover every outcome, so

$$
\sum_{k=0}^{n} \binom{n}{k}\,p^{k}(1-p)^{n-k} = 1 .
$$

The lecture gives this argument (we have exhausted all the possibilities) and notes that proving it algebraically "would have to suffer quite a bit". There is also a one-line algebraic route you may know: the left side is the binomial expansion of $(p + (1-p))^n = 1^n$. With $p = 1/2$ it reduces to $\sum_k \binom{n}{k} = 2^n$ from Section 3.5, so the two results agree. For the second part of Worked example 3.7, the seven probabilities for $k = 0, \ldots, 6$ add to 1 (checked numerically in the verification script).

### The shape of the distribution

Use the interactive below to see how the probabilities of $k = 0, 1, \ldots, n$ vary with $n$ and $p$. Notice three things: with $p = 1/2$ the bars are symmetric (because $\binom{n}{k} = \binom{n}{n-k}$); changing $p$ moves the peak, which always sits near $np$; and for larger $n$ the bars near the middle are individually small although they must add to 1.

<!-- visual:i3-1 -->

### A conditioning problem: inside the event, outcomes are equally likely

The lecture's harder coin problem: toss a coin 10 times, with *any* $p$ strictly between 0 and 1 (if $p = 0$ or $p = 1$, three heads cannot happen and there is nothing to condition on). You are told that exactly 3 heads occurred (event $B$). What is the conditional probability of $A$, the event that the first two tosses were heads?

The whole sample space is not uniform when $p \neq 1/2$. But every outcome *inside* $B$ is a sequence with 3 heads, and by Step 1 each has the same probability $p^3(1-p)^7$. Conditioning keeps probabilities in the same proportions (Chapter 2), so the conditional law on $B$ is uniform and we can count inside $B$:

- $|B| = \binom{10}{3} = 120$ (choose the three positions of heads).
- $|A \cap B|$: positions 1 and 2 are heads and the third head sits in one of the other 8 positions, so $|A \cap B| = 8$.

$$
\mathbf{P}(A \mid B) = \frac{|A \cap B|}{|B|} = \frac{8}{\binom{10}{3}} = \frac{8}{120} = \frac{1}{15} .
$$

Check by the definition of conditional probability: $\mathbf{P}(A \cap B) = 8\,p^3(1-p)^7$ and $\mathbf{P}(B) = 120\,p^3(1-p)^7$, and the common factor cancels, leaving $8/120$. ✓ The answer does not depend on $p$ at all. Two more checks of the same kind: given 3 heads, the chance that toss 1 is a head is $\binom{9}{2}/120 = 36/120 = 3/10$, which is exactly the fraction of heads, as symmetry suggests; the chance that both the first and last tosses are heads is $8/120 = 1/15$, equal to the chance for the first two.

## 3.7 Partitions and the multinomial coefficient

### The problem

Cutting a set into *two* labelled pieces of sizes $k$ and $n-k$ is a choice of a subset, so there are $\binom{n}{k}$ ways. What if there are four players and a deck of 52 cards dealt 13 each, as in bridge? Or twelve people to be assigned to three differently-named teams? We need the number of ways to cut an $n$-element set into $r$ labelled groups of prescribed sizes $n_1, \ldots, n_r$ with $n_1 + \cdots + n_r = n$. Such a splitting is a **partition** in the lecture's sense. The groups are labelled (group 1, group 2, ...), the order inside a group does not matter, and every element belongs to exactly one group.

### Derivation 1: choose the groups one after another (the lecture)

Choose the members of group 1 from all $n$ elements, $\binom{n}{n_1}$ ways. Choose group 2 from the $n - n_1$ elements left, $\binom{n-n_1}{n_2}$ ways. Continue; the last group has no choice. By the counting principle the number of partitions is

$$
\binom{n}{n_1}\binom{n-n_1}{n_2}\binom{n-n_1-n_2}{n_3}\cdots
= \frac{n!}{n_1!\,(n-n_1)!}\cdot\frac{(n-n_1)!}{n_2!\,(n-n_1-n_2)!}\cdot\frac{(n-n_1-n_2)!}{n_3!\,(n-n_1-n_2-n_3)!}\cdots
$$

In the product each numerator factorial cancels the denominator factorial before it, and the final denominator is $0! = 1$. What remains:

$$
\binom{n}{n_1, n_2, \ldots, n_r} = \frac{n!}{n_1!\,n_2!\cdots n_r!} .
$$

This is the **multinomial coefficient**; the notation on the left is read "$n$ choose $n_1, n_2, \ldots, n_r$". For $r = 2$ it is $\binom{n}{n_1, n_2} = \dfrac{n!}{n_1!\,n_2!} = \binom{n}{n_1}$, the binomial coefficient, since $n_2 = n - n_1$.

### Derivation 2: arrange the items in slots (Recitation 4)

A second argument, from Recitation 4, uses the double-counting method of Section 3.5. Take the $n$ items and line them up in $n$ slots: there are $n!$ arrangements. Cut the row of slots into consecutive segments of lengths $n_1, \ldots, n_r$, and read each segment as a group. Each arrangement gives a partition. But two arrangements give the *same* partition whenever they differ only by reordering the items *within* segments, and each segment $i$ can be reordered in $n_i!$ ways. So every partition arises from exactly $n_1!\,n_2!\cdots n_r!$ arrangements, and the number of partitions is $n!/(n_1!\cdots n_r!)$. The same formula, by a different route, is the kind of cross-check this chapter keeps recommending.

> **Worked example 3.8: teams and words**
>
> *Teams.* Twelve people are assigned to three named teams of sizes 5, 4 and 3: $\dfrac{12!}{5!\,4!\,3!} = \dfrac{479\,001\,600}{120\cdot 24\cdot 6} = 27\,720$. Check by the product of binomials: $\binom{12}{5}\binom{7}{4}\binom{3}{3} = 792 \cdot 35 \cdot 1 = 27\,720$. ✓
>
> *Words.* How many different strings can be formed by rearranging the letters of MISSISSIPPI (1 M, 4 I, 4 S, 2 P)? Assign each of the 11 positions a letter: that is a partition of the 11 positions into four groups of sizes 1, 4, 4, 2, so there are $\dfrac{11!}{1!\,4!\,4!\,2!} = \dfrac{39\,916\,800}{1152} = 34\,650$ strings.

> **Warning: labelled versus unlabelled groups**
>
> The formula counts partitions into *labelled* groups. If the groups are interchangeable and have equal sizes, different labellings give the same split, and you must divide by the number of ways to relabel. Splitting 10 people into five unlabelled pairs: labelled pairs give $10!/(2!)^5 = 113\,400$; there are $5! = 120$ ways to name the pairs, so there are $113\,400/120 = 945$ splits into pairs. When groups have different sizes (like 5, 4, 3), the sizes already act as labels and no division is needed. In a mixed case, divide by $j!$ for each size that is shared by $j$ unlabelled groups: splitting 5 people into unlabelled groups of sizes 2, 2, 1 gives $\dfrac{5!}{2!\,2!\,1!}\big/2! = 30/2 = 15$.

### The bridge problem: each player gets exactly one ace

A well-shuffled 52-card deck is dealt 13 cards to each of 4 players. A deal is a partition of the 52 cards into four labelled hands of 13, and all deals are equally likely, so the uniform law applies. What is the probability that every player gets exactly one ace (event $A$)?

*Denominator.* $|\Omega| = \dfrac{52!}{13!\,13!\,13!\,13!}$.

*Numerator.* Build a favourable deal in two stages. Stage 1: distribute the four aces one per player. The first ace has 4 recipients, the second 3, the third 2, the last 1: $4! = 24$ ways. (This is also the partition count $4!/(1!\,1!\,1!\,1!)$.) Stage 2: deal the other 48 cards, 12 to each player: $\dfrac{48!}{12!\,12!\,12!\,12!}$ ways. So

$$
\mathbf{P}(A) = \frac{4!\;\dfrac{48!}{(12!)^4}}{\dfrac{52!}{(13!)^4}} = \frac{24 \cdot 48!\,(13!)^4}{52!\,(12!)^4} .
$$

Simplification (the lecture calls the raw expression "a horrible mess" that simplifies to "something really, really simple"): since $13!/12! = 13$, the factor $\bigl(13!/12!\bigr)^4 = 13^4$. And $52!/48! = 52\cdot51\cdot50\cdot49$. So $\mathbf{P}(A) = \dfrac{24 \cdot 13^4}{52\cdot51\cdot50\cdot49} = \dfrac{24 \cdot 28561}{6\,497\,400} = \dfrac{2197}{20\,825} \approx 0.1055$.

The factor-by-factor check: $24\cdot 13^4 = 685\,464$ and $685\,464/6\,497\,400$ reduces by 312 to $2197/20\,825$ (note $2197 = 13^3$). The answer says that a little more than one deal in ten (about one in $9.5$) gives everybody an ace.

### Multinomial probabilities

The coin argument of Section 3.6 extends to more than two outcomes. Each of $n$ independent draws gives colour $i$ with probability $p_i$ ($i = 1, \ldots, r$, $\sum_i p_i = 1$). A particular sequence with exactly $n_i$ draws of colour $i$ has probability $p_1^{n_1}\cdots p_r^{n_r}$, and the number of such sequences is the number of partitions of the $n$ draw positions into groups of sizes $n_1, \ldots, n_r$. So (Recitation 4, problem 5):

$$
\mathbf{P}(n_1 \text{ of colour } 1, \ldots, n_r \text{ of colour } r) = \binom{n}{n_1, \ldots, n_r}\,p_1^{n_1}\cdots p_r^{n_r} .
$$

> **Worked example 3.9: coloured balls**
>
> An urn holds red, blue and green balls in proportions $0.5, 0.3, 0.2$. Draw 10 balls *with replacement*. The probability of 5 red, 3 blue and 2 green is
>
> $\frac{10!}{5!\,3!\,2!}\,(0.5)^5(0.3)^3(0.2)^2 = 2520 \cdot 0.03125 \cdot 0.027 \cdot 0.04 = 0.08505$.
>
> Here $10!/(5!\,3!\,2!) = 3\,628\,800/(120\cdot6\cdot2) = 2520$. Consistency check with Section 3.3: six rolls of a fair die with each face once is a multinomial with $n = 6$, all $n_i = 1$, all $p_i = 1/6$: $\dfrac{6!}{1!\cdots1!}(1/6)^6 = 720/46\,656 = 5/324$, the same number as before. ✓

## 3.8 Sampling without replacement: hypergeometric probabilities

### The problem

Draw cards from a deck, or balls from an urn, *without putting them back*. Now draws are not independent, so the binomial formula is wrong. Counting still works, because every subset of the drawn size is equally likely.

### The setup and the formula

An urn contains $n$ balls, of which exactly $m$ are red. We draw $k$ balls at random without replacement, so each of the $\binom{n}{k}$ subsets of $k$ balls is equally likely. What is the probability that exactly $i$ drawn balls are red?

*Sample space:* $|\Omega| = \binom{n}{k}$. *Favourable subsets:* choose which $i$ of the $m$ red balls were drawn, $\binom{m}{i}$ ways, and which $k - i$ of the $n - m$ non-red balls, $\binom{n-m}{k-i}$ ways, and multiply by the counting principle (the number of ways to choose the non-red balls is the same whichever red balls were chosen). Therefore

$$
\mathbf{P}(i \text{ red}) = \frac{\binom{m}{i}\binom{n-m}{k-i}}{\binom{n}{k}} .
$$

This is the **hypergeometric probability** (Recitation 4, problem 3, and the video recitation on hypergeometric probabilities). The probability is positive only when $0 \le i \le m$ and $0 \le k - i \le n - m$, with the convention $\binom{a}{b} = 0$ for $b > a$ or $b < 0$.

Summing over $i$ must give 1 because the events "$i$ red" are disjoint and exhaust all subsets. Counting the same thing, this says $\sum_i \binom{m}{i}\binom{n-m}{k-i} = \binom{n}{k}$ (every $k$-subset has some number $i$ of red balls); Exercise 11 asks you to write this out.

> **Worked example 3.10: aces in a seven-card hand**
>
> Draw 7 cards from a well-shuffled deck. What is the probability that exactly 3 are aces? Here $n = 52$, $m = 4$ aces, $k = 7$, $i = 3$:
>
> $\frac{\binom{4}{3}\binom{48}{4}}{\binom{52}{7}} = \frac{4 \cdot 194\,580}{133\,784\,560} = \frac{9}{1547} \approx 0.00582$.
>
> Sanity check by a sequential argument. The probability that the first three cards are aces and the next four are not is $\frac{4}{52}\cdot\frac{3}{51}\cdot\frac{2}{50}\cdot\frac{48}{49}\cdot\frac{47}{48}\cdot\frac{46}{47}\cdot\frac{45}{46}$. The three aces can occupy any 3 of the 7 positions, and each placement has the same probability, so multiply by $\binom{7}{3} = 35$. Evaluating gives the same $9/1547$ (see the verification script). ✓

> **Worked example 3.11: Alice and Bob's cards (Problem Set 3)**
>
> Alice picks 4 cards, memorizes them and puts them back. Bob then picks 8 cards. Alice wins if Bob's 8 cards include all her 4. Given Alice's cards, Bob's hand is equally likely to be any of $\binom{52}{8}$ subsets. A winning hand contains Alice's 4 cards and 4 more from the other 48: $\binom{48}{4}$ subsets. So
>
> $\mathbf{P}(\text{Alice wins}) = \frac{\binom{48}{4}}{\binom{52}{8}} = \frac{194\,580}{752\,538\,150} = \frac{2}{7735} \approx 0.00026$.
>
> This is a hypergeometric probability with $m = 4$ "red" (Alice's cards), $k = 8$, $i = 4$: $\binom{4}{4}\binom{48}{4}/\binom{52}{8}$.

### Position does not matter: the king problem

Tutorial 2 asks two questions about a player dealt 13 cards. (a) What is the probability that the 13th card dealt is a king? Nothing is known about the first 12 cards, so the 13th card is as likely to be any card as the first is: $4/52 = 1/13$. This is a *symmetry argument*: before looking, every position in the deck is equally likely to hold any given card. (b) What is the probability that the 13th card is the *first* king? Two ways, which agree.

*Counting.* We need exactly one king among the first 13 cards (hypergeometric: $\binom{4}{1}\binom{48}{12}/\binom{52}{13}$), and that king must be in position 13. Given exactly one king among the 13, it is equally likely to be in any of the 13 positions, so the chance it is last is $1/13$. Hence

$$
\frac{1}{13}\cdot\frac{4\binom{48}{12}}{\binom{52}{13}} \approx 0.03376 .
$$

*Sequential.* The first 12 cards are non-kings, then a king: $\dfrac{48}{52}\cdot\dfrac{47}{51}\cdots\dfrac{37}{41}\cdot\dfrac{4}{40}$. Both expressions equal $0.03376\ldots$ (exact equality is asserted in the verification script).

### Without replacement versus with replacement

Take an urn with 20 balls, 8 red. Draw 5. With replacement each draw is red with probability $0.4$ and the binomial formula gives $\mathbf{P}(2\text{ red}) = \binom{5}{2}(0.4)^2(0.6)^3 = 10\cdot 0.16 \cdot 0.216 = 0.3456$. Without replacement the hypergeometric formula gives $\binom{8}{2}\binom{12}{3}/\binom{20}{5} = 28 \cdot 220 / 15\,504 = 385/969 \approx 0.3973$. The two models differ noticeably when the sample is a large fraction of the population (here $5/20$). They are close when the population is huge compared with the sample, which is why pollsters can treat sampling without replacement as nearly independent.

## 3.9 The birthday problem

### The problem

At a party of $n$ people, what is the probability that everyone has a different birthday? (Recitation 4, from problem 1.50 of the course text.) The assumptions matter, so state them: each person is equally likely to be born on any of the 365 days, independently of everyone else, and 29 February is ignored. These are modelling assumptions, not facts; real birthdays are not exactly uniform.

### Counting

An outcome is the list of the $n$ birthdays. Each person has 365 options, so $|\Omega| = 365^n$, and under the assumptions all lists are equally likely. A list with no repeated birthday: 365 choices for the first person, 364 for the second, and so on, for $n \le 365$ (a $k$-permutation of the 365 days):

$$
\mathbf{P}(\text{all distinct}) = \frac{365\cdot364\cdots(365-n+1)}{365^{n}}, \qquad 
\mathbf{P}(\text{some shared birthday}) = 1 - \mathbf{P}(\text{all distinct}) .
$$

For $n > 365$ the probability of all distinct is 0 (pigeonhole). Taking the complement is natural: "at least two share" is hard to count directly, but its complement is a single product.

> **Worked example 3.12: the surprising 23**
>
> For $n = 23$, $\mathbf{P}(\text{all distinct}) = \dfrac{365\cdot364\cdots343}{365^{23}} = 0.4927\ldots$, so $\mathbf{P}(\text{shared birthday}) = 0.5073\ldots$ The course solution remarks that for $n$ as small as 23 the probability of a shared birthday exceeds $1/2$. Other values, computed exactly in the verification script:
>
> | $n$ | 10 | 20 | 23 | 30 | 40 | 50 | 57 | 70 |
> |---|---|---|---|---|---|---|---|---|
> | P(shared birthday) | 0.1169 | 0.4114 | 0.5073 | 0.7063 | 0.8912 | 0.9704 | 0.9901 | 0.9992 |

Why is 23 so small when there are 365 days? Because the number of *pairs* grows quadratically: 23 people form $\binom{23}{2} = 253$ pairs, and each pair has a $1/365$ chance of matching. A rough check: let $M_j$ be the event that pair $j$ matches, so "some shared birthday" is the union $M_1 \cup \cdots \cup M_{253}$. The probability of a union is at most the sum of the probabilities (the union bound: inclusion–exclusion from Chapter 1 shows $\mathbf{P}(M_1 \cup M_2) \le \mathbf{P}(M_1) + \mathbf{P}(M_2)$, and repeating the step handles any finite union). So $\mathbf{P}(\text{shared}) \le 253/365 \approx 0.69$. The bound is not tight because the events $M_j$ overlap (several pairs can match at once), and the exact value $0.51$ is indeed below it. (This is only a heuristic. A pairs-based approximation, $\mathbf{P}(\text{all distinct}) \approx e^{-n(n-1)/(2\cdot 365)}$, is mentioned as a *Beyond the course* remark; at $n = 23$ it gives $e^{-0.693}\approx 0.5000$ against the exact $0.4927$.)

Explore it below: change the number of people and the number of possible days $d$ (a year with $d = 365$ gives the curve plotted in the course's recitation handout, which also shows the same probability on a logarithmic scale for larger $n$).

<!-- visual:i3-2 -->

## 3.10 Rooks on a chessboard

### The problem

Place 8 rooks on a chessboard at random, every placement equally likely. A rook attacks along its row and its column. What is the probability that the rooks are *safe*: no two share a row or a column?

### Sample space and denominator

The sample space is the set of all placements of the 8 rooks (treated as distinguishable, placed one at a time), all equally likely, so the uniform law applies. Place the rooks sequentially: 64 squares for the first, 63 for the second (a square cannot hold two rooks), and so on down to $57$ for the eighth. By the counting principle $|\Omega| = 64\cdot63\cdots57 = 64!/56!$.

### Numerator: each rook removes a row and a column

Count safe placements by the same sequential process. The first rook has 64 squares. Once it is placed, its row and column are forbidden. The recitation's picture: cut the forbidden cross out of the board and slide the four remaining pieces together, and you have a $7 \times 7$ board in which any square is safe for the second rook. So the second rook has $49$ choices. The same step shrinks the board to $6\times6$, $5\times5$, and so on. The numbers of choices are $64, 49, 36, 25, 16, 9, 4, 1$, the squares $8^2, 7^2, \ldots, 1^2$ (the course solution writes the product up to the factor 4, since the last factor is 1). Hence the number of safe placements is $(8!)^2 = 40\,320^2 = 1\,625\,702\,400$, and

$$
\mathbf{P}(\text{safe}) = \frac{64\cdot49\cdot36\cdot25\cdot16\cdot9\cdot4\cdot1}{64\cdot63\cdot62\cdot61\cdot60\cdot59\cdot58\cdot57} = \frac{(8!)^2\,56!}{64!} \approx 9.1\times10^{-6} .
$$

<!-- visual:f3-2 -->

The figure shows the first two placements and how each one shrinks the available board: notice that the count of free squares is always a perfect square, which is why the numerator is a product of squares.

### A cross-check with an unordered count

Rooks are interchangeable pieces, so we may count *sets* of 8 squares instead. Then $|\Omega| = \binom{64}{8} = 4\,426\,165\,368$. A safe set has one rook in each row and each column, so it corresponds to a permutation (which column the rook in row 1 uses, and so on): $8! = 40\,320$ safe sets. So $\mathbf{P}(\text{safe}) = 8!/\binom{64}{8} = 40\,320/4\,426\,165\,368 = 560/61\,474\,519 \approx 9.109\times10^{-6}$.

The two methods agree exactly, because the ordered counts are the unordered counts multiplied by $8!$ (the ways to assign rook labels) in both numerator and denominator. This is the warning of Section 3.5 in action: both counts must be ordered, or both unordered. A smaller case you can verify by hand: 3 rooks on a $3\times3$ board. Ordered: $\dfrac{9\cdot4\cdot1}{9\cdot8\cdot7} = \dfrac{36}{504} = \dfrac{1}{14}$. Unordered: $3!/\binom{9}{3} = 6/84 = 1/14$. ✓

## 3.11 Random splits: Joe and Jane

### The problem

Ninety students, including Joe and Jane, are split at random into three classes of 30. What is the probability that Joe and Jane end up in the same class? (Tutorial 2, problem 3.)

### Solution 1: counting partitions

Name the classes A, B and C; "at random" means that all $\binom{90}{30,\,30,\,30}$ partitions into the three labelled classes are equally likely. Class A is a 30-subset of the 90 students, and all 30-subsets are equally likely to be class A: whichever subset is chosen for A, the remaining 60 students can be split into B and C in the same number of ways, $\binom{60}{30}$. So the probability of an event about class A alone is a ratio of 30-subset counts. The number of class-A subsets containing both Joe and Jane is $\binom{88}{28}$: choose the other 28 members from the remaining 88 students. So

$$
\mathbf{P}(\text{both in A}) = \frac{\binom{88}{28}}{\binom{90}{30}} .
$$

The same argument, with the roles of the classes exchanged, gives the same value for B and for C; these three events are disjoint, so

$$
\mathbf{P}(\text{same class}) = 3\,\frac{\binom{88}{28}}{\binom{90}{30}} .
$$

### Solution 2: let Joe pick first

Joe lands in some class, using one of its 30 places. Jane then has 89 remaining places (all places other than Joe's are equally likely for her), and 29 of them are in Joe's class. So $\mathbf{P} = 29/89$.

### Why the answers agree

Simplify $\binom{88}{28}\big/\binom{90}{30}$: write both with factorials, $\dfrac{88!}{28!\,60!}\cdot\dfrac{30!\,60!}{90!} = \dfrac{30\cdot29}{90\cdot 89}$, since $30!/28! = 30\cdot29$ and $90!/88! = 90\cdot89$. Multiplying by 3 gives $\dfrac{3\cdot30\cdot29}{90\cdot89} = \dfrac{29}{89}$. ✓ Both solutions give $29/89 \approx 0.3258$.

In general, with $N$ students in groups of size $s$, the probability is $(s-1)/(N-1)$. A tiny case checks it: 6 students in 3 classes of 2: $1/5$. By counting partitions directly (and by a full listing in the verification script), the number of ways to split 6 students into three labelled pairs is $6!/(2!)^3 = 90$; the ways in which Joe and Jane share a pair: choose which of the 3 pairs is theirs (3 ways) and split the other 4 into the two remaining labelled pairs ($\binom42 = 6$ ways): $18$, and $18/90 = 1/5$. ✓

## 3.12 Hats, and counting solutions of an equation

### Hat matching (Problem Set 3)

The hats of $n$ people are thrown in a box and every assignment of hats to people is equally likely: $n!$ assignments. Then:

- (a) *Everyone gets their own hat:* one assignment, probability $1/n!$.
- (b) *The first $m$ people get their own hats:* the other $n-m$ hats can be distributed in $(n-m)!$ ways, so the probability is $(n-m)!/n!$.
- (c) *Each of the first $m$ people gets a hat belonging to one of the last $m$ people* (this needs $2m \le n$ for the two groups to be disjoint): the $m$ hats of the last $m$ people are distributed among the first $m$ in $m!$ ways, and the remaining $n - m$ hats in $(n-m)!$ ways, so the probability is $m!\,(n-m)!/n! = 1/\binom{n}{m}$.

With $n = 7$, $m = 3$: (a) $1/5040$; (b) $4!/7! = 1/210$; (c) $3!\,4!/7! = 144/5040 = 1/35 = 1/\binom{7}{3}$. ✓

Now suppose also that each hat independently gets dirty with probability $p$. (d) The first $m$ people get clean hats: by independence $(1-p)^m$. (e) Exactly $m$ people get clean hats: a group $G$ of $m$ people gets clean hats and everyone else dirty ones, with probability $(1-p)^m p^{n-m}$; there are $\binom{n}{m}$ disjoint choices of $G$, so the probability is $\binom{n}{m}(1-p)^m p^{n-m}$, a binomial probability. Notice that part (e) follows the pattern of Section 3.6 exactly.

### Counting solutions: stars and bars (optional problem G1)

Problem Set 3's optional problem asks for the largest number of jars a candy factory can package if no two jars have the same colour distribution. Each jar has 200 beans in eight colours, with red = orange, yellow = green, black = blue + 1 and violet = white + 3. Writing $x_1, \ldots, x_4$ for the number of red, yellow, blue and white beans, the jar is determined by $(x_1,x_2,x_3,x_4)$ and the total is $2x_1 + 2x_2 + (2x_3 + 1) + (2x_4 + 3) = 200$, which gives $x_1 + x_2 + x_3 + x_4 = 98$. So we need the number of non-negative integer solutions of this equation.

For $x_1 + \cdots + x_k = n$, write the solution as a row of $n$ circles (the units) and $k - 1$ bars splitting them into $k$ groups; the number of circles in group $i$ is $x_i$. Each solution is one such row of $n + k - 1$ symbols, and vice versa, so the number of solutions is the number of ways to choose which $k - 1$ of the $n+k-1$ places hold bars:

$$
\binom{n+k-1}{k-1} = \binom{n+k-1}{n} .
$$

For the jars, $n = 98$ and $k = 4$ give $\binom{101}{3} = \dfrac{101\cdot100\cdot99}{6} = 166\,650$ jars. Small check: $x_1 + x_2 = 2$ has the solutions $(0,2),(1,1),(2,0)$: three, and $\binom{3}{1} = 3$. ✓ This is an *extension* beyond the required lecture content (the problem is marked optional for 6.041 in the problem set) but it uses nothing except choosing positions.

## 3.13 Choosing a method and checking it

Counting problems go wrong in the same few ways, so here is a procedure that experienced counters follow, with one example.

1. **Decide whether the outcomes are equally likely**, and choose the sample space so they are (Section 3.2). Say what an outcome is: an ordered list, a set, an assignment of people to groups.
2. **Count the sample space** in the way that matches your outcome type: stages (multiply), orderings ($n!$, $n!/(n-k)!$), subsets ($\binom{n}{k}$), labelled groups (multinomial).
3. **Count the event the same way**, describing it as a process. If the description splits into cases, make the cases disjoint and add. If it is easier to count the complement, do that.
4. **Check** with a second method, with a small case you can list by hand, or at an extreme value ($k = 0$, $k = n$).

The most common errors are: counting ordered objects in one place and unordered in another; counting the same object twice because two descriptions of a process overlap (overcounting); and treating non-equally likely outcomes as equally likely. A short example of the complement trick: the probability that a 5-card hand contains *at least one ace* is $1 - \binom{48}{5}/\binom{52}{5} = 1 - 1\,712\,304/2\,598\,960 \approx 0.3412$, which is much easier than summing the cases of 1, 2, 3 or 4 aces.

> **Key idea: counting probabilities**
>
> For equally likely outcomes, $\mathbf{P}(A) = |A|/|\Omega|$. Count by describing a process: stages multiply ($n_1 n_2\cdots n_r$); ordered lists of $k$ from $n$ number $n!/(n-k)!$; subsets of size $k$ number $\binom{n}{k} = \frac{n!}{k!(n-k)!}$; labelled partitions number $\frac{n!}{n_1!\cdots n_r!}$. Dividing out the orderings you do not care about is the same move in every formula.

## 3.14 Exercises

1. **(Concept)** A student computes the probability that two cards drawn from a deck are both aces as $\binom{4}{2}\big/(52\cdot51)$. Explain what is wrong, give the correct value, and show that it agrees with a sequential argument.
2. **(Computation)** A password has 8 characters, each a lowercase letter or a digit (36 symbols), chosen uniformly and independently. How many passwords contain at least one digit? What is the probability that a random password contains no digit?
3. **(Computation)** Seven different books stand on a shelf in random order: 3 maths books and 4 novels. In how many orders are the three maths books next to one another? What is the probability that this happens?
4. **(Computation)** A committee of 5 is chosen at random from 4 women and 6 men. Find the probability that it has exactly 2 women, and the probability that it has at least one woman.
5. **(Computation)** Find the probability that a 5-card poker hand is a *full house* (three cards of one rank and two cards of another rank).
6. **(Computation)** A coin with $\mathbf{P}(\text{heads}) = 0.6$ is tossed 8 times, independently. Find the probability of exactly 5 heads, and of at least 7 heads.
7. **(Computation)** (Adapted from the lecture's coin-tossing problem.) A coin with unknown $p$, $0 < p < 1$, is tossed 12 times and you are told that exactly 4 heads occurred. What is the probability that the first toss was a tail and the last two tosses were heads? Does the answer depend on $p$?
8. **(Computation)** Nine students are assigned at random to three named projects, three students per project. (a) How many assignments are there? (b) How many ways are there to split them into three unnamed groups of three? (c) What is the probability that three particular students all end up on the same project?
9. **(Application)** A lottery draws 6 distinct numbers from $\{1, \ldots, 49\}$ at random. You buy a ticket with 6 distinct numbers. What is the probability that exactly 3 of your numbers are drawn?
10. **(Computation)** (Adapted from the bridge example.) In a deal of 52 cards to four players, 13 each, what is the probability that a particular player (say, North) receives all four aces? Compute it by a counting argument and by a sequential argument.
11. **(Proof)** Prove that the hypergeometric probabilities of Section 3.8 add to 1, that is, $\sum_{i}\binom{m}{i}\binom{n-m}{k-i} = \binom{n}{k}$, and check it for $n = 7$, $m = 3$, $k = 4$.
12. **(Proof)** Prove, by counting committees with a chair, that $\sum_{k=1}^{n} k\binom{n}{k} = n\,2^{n-1}$. Check it for $n = 5$.
13. **(Proof)** *Beyond the course.* Prove that $\sum_{k=0}^{n}\binom{n}{k}^2 = \binom{2n}{n}$ by counting, and check it for $n = 3$.
14. **(Application)** (Birthday problem on another planet.) On a planet with a year of $d = 100$ days, with birthdays equally likely and independent, what is the smallest number of people for which the probability that two share a birthday is at least $1/2$? Give the probabilities for the two values of $n$ around the threshold.
15. **(Application)** Ten people are paired up into five unnamed pairs at random for a tournament, every pairing equally likely. How many pairings are there? What is the probability that two particular people are paired together?
16. **(Computation)** (Adapted from Recitation 4's rooks problem.) Four rooks are placed at random on a $6\times6$ board. Find the probability that they are safe, by ordered counting and by unordered counting.
17. **(Computation)** (Adapted from Problem Set 3, problem G1.) (a) How many non-negative integer solutions has $x_1 + x_2 + x_3 + x_4 + x_5 = 12$? (b) How many have every $x_i \ge 1$? (c) In how many ways can 12 identical cookies be given to 5 children?
18. **(Concept)** (Adapted from Problem Set 3, problem 1.) The hats of $n = 8$ people are returned at random. Find the probability that (a) the first 2 people get their own hats; (b) the first 2 people get hats that belong to the last 2 people. If each hat is dirty with probability $0.2$, independently, find the probability that exactly 2 people get clean hats.

### Solutions

> **Solution 3.1**
>
> The numerator $\binom{4}{2} = 6$ counts *unordered* pairs of aces, but the denominator $52\cdot51 = 2652$ counts *ordered* pairs of cards. The two counts are of different kinds of object, so the ratio $6/2652 = 1/442$ is not a probability.
>
> Correct, unordered in both: $\binom{4}{2}/\binom{52}{2} = 6/1326 = 1/221$. Correct, ordered in both: $4\cdot 3/(52\cdot 51) = 12/2652 = 1/221$. Sequential: $\frac{4}{52}\cdot\frac{3}{51} = \frac{12}{2652} = \frac{1}{221}$. All agree. The student's answer is exactly half the true value, because each unordered pair corresponds to $2$ ordered pairs.

> **Solution 3.2**
>
> There are $36^8 = 2\,821\,109\,907\,456$ passwords. Those without a digit use only the 26 letters: $26^8 = 208\,827\,064\,576$. So the passwords with at least one digit number $36^8 - 26^8 = 2\,612\,282\,842\,880$.
>
> The probability of no digit is $26^8/36^8 = (13/18)^8 \approx 0.0740$. So about $7.4\%$ of passwords have no digit and about $92.6\%$ have at least one.

> **Solution 3.3**
>
> Glue the three maths books into one block. The block and the four novels are 5 units, which can be ordered in $5! = 120$ ways, and the maths books inside the block can be ordered in $3! = 6$ ways: $120\cdot 6 = 720$ orders. The total number of orders is $7! = 5040$, all equally likely, so the probability is $720/5040 = 1/7$.
>
> Check by another count: a block of 3 consecutive slots can start in 5 places among 7 slots; the maths books fill it in $3!$ orders and the novels the other 4 slots in $4!$ orders, so $5\cdot6\cdot24 = 720$ again. ✓

> **Solution 3.4**
>
> All $\binom{10}{5} = 252$ committees are equally likely. For exactly 2 women: $\binom{4}{2}$ ways to choose the women and $\binom{6}{3}$ for the men, so $\dfrac{6\cdot 20}{252} = \dfrac{120}{252} = \dfrac{10}{21} \approx 0.476$.
>
> For at least one woman, use the complement: no woman means all 5 are men, $\binom{6}{5} = 6$ committees. So the probability is $1 - 6/252 = 246/252 = 41/42 \approx 0.976$.

> **Solution 3.5**
>
> Choose the rank that appears three times (13 ways) and which 3 of its 4 suits ($\binom{4}{3} = 4$). Choose a different rank for the pair (12 ways) and 2 of its 4 suits ($\binom{4}{2} = 6$). Number of full houses: $13\cdot 4\cdot 12\cdot 6 = 3744$.
>
> The hands are equally likely, so $\mathbf{P} = 3744/\binom{52}{5} = 3744/2\,598\,960 = 6/4165 \approx 0.00144$.

> **Solution 3.6**
>
> By Theorem 3.3, $\mathbf{P}(5\text{ heads}) = \binom{8}{5}(0.6)^5(0.4)^3 = 56\cdot0.07776\cdot0.064 = 0.27869184$.
>
> At least 7 heads is 7 or 8 heads (disjoint events): $\binom{8}{7}(0.6)^7(0.4) + (0.6)^8 = 8\cdot0.0279936\cdot0.4 + 0.01679616 = 0.08957952 + 0.01679616 = 0.10637568$.

> **Solution 3.7**
>
> Let $B$ be "exactly 4 heads", $A$ the event described. Every sequence in $B$ has probability $p^4(1-p)^8$, so inside $B$ outcomes are equally likely and $\mathbf{P}(A\mid B) = |A\cap B|/|B|$.
>
> $|B| = \binom{12}{4} = 495$. In $A \cap B$, toss 1 is T and tosses 11 and 12 are H, so 2 of the 4 heads are placed; the other 2 heads go among tosses 2 to 10 (9 positions): $\binom{9}{2} = 36$. So $\mathbf{P}(A\mid B) = 36/495 = 4/55 \approx 0.0727$.
>
> The factor $p^4(1-p)^8$ cancels, so the answer does not depend on $p$.

> **Solution 3.8**
>
> (a) Partitions of 9 students into three named groups of 3: $\dfrac{9!}{3!\,3!\,3!} = \dfrac{362\,880}{216} = 1680$.
>
> (b) Unnamed groups: each split into three unnamed groups corresponds to $3! = 6$ namings, so $1680/6 = 280$.
>
> (c) Count assignments where the three particular students are on the same project. Choose which project they share (3 ways); the other 6 students fill the remaining places on that project (none) and are split between the other two named projects, 3 each: $\binom{6}{3} = 20$ ways. So $3\cdot 20 = 60$ assignments, and $\mathbf{P} = 60/1680 = 1/28$. Check: the second student shares the first one's project with probability $2/8$, and then the third with probability $1/7$: $\frac{2}{8}\cdot\frac{1}{7} = \frac{1}{28}$. ✓

> **Solution 3.9**
>
> The draw is a random 6-subset of 49 numbers, so all $\binom{49}{6} = 13\,983\,816$ subsets are equally likely. Treat your 6 numbers as the "red" ones: $n = 49$, $m = 6$, $k = 6$, $i = 3$. Favourable draws: 3 of your 6 numbers ($\binom{6}{3} = 20$) and 3 of the other 43 ($\binom{43}{3} = 12\,341$). Hence
>
> $\mathbf{P} = \frac{20\cdot 12\,341}{13\,983\,816} = \frac{246\,820}{13\,983\,816} = \frac{8815}{499\,422} \approx 0.01765$.

> **Solution 3.10**
>
> *Counting.* A deal is a partition into four hands of 13. If North holds all four aces, North's hand is the 4 aces plus 9 of the other 48 cards: $\binom{48}{9}$ hands. All $\binom{52}{13}$ hands for North are equally likely, so $\mathbf{P} = \binom{48}{9}/\binom{52}{13} = 11/4165 \approx 0.00264$. (The rest of the deal is irrelevant.)
>
> *Sequential.* Think of North's 13 cards as positions among the first 13 of a shuffled deck. The probability that the first four cards are aces is $\frac{4}{52}\cdot\frac{3}{51}\cdot\frac{2}{50}\cdot\frac{1}{49}$; the aces can occupy any 4 of the 13 positions, so multiply by $\binom{13}{4} = 715$. Evaluating: $\frac{24}{6\,497\,400}\cdot715 = \frac{17\,160}{6\,497\,400} = \frac{11}{4165}$. ✓

> **Solution 3.11**
>
> Let $\Omega$ be the set of all $k$-element subsets of the $n$ balls, $|\Omega| = \binom{n}{k}$. Classify each subset by the number $i$ of red balls it contains, where $i$ ranges over $0, \ldots, k$. Each subset has exactly one value of $i$, so the classes are disjoint and cover $\Omega$, and the sizes add up: $\binom{n}{k} = \sum_i |\{\text{subsets with } i \text{ red}\}|$. A subset with $i$ red balls is made by choosing the red balls ($\binom{m}{i}$ ways) and the other $k - i$ balls from the $n - m$ non-red ones ($\binom{n-m}{k-i}$ ways), so the class has $\binom{m}{i}\binom{n-m}{k-i}$ elements. Substituting proves the identity. $\blacksquare$
>
> Check: $n = 7$, $m = 3$, $k = 4$: $\binom{3}{0}\binom{4}{4} + \binom{3}{1}\binom{4}{3} + \binom{3}{2}\binom{4}{2} + \binom{3}{3}\binom{4}{1} = 1 + 12 + 18 + 4 = 35 = \binom{7}{4}$. ✓

> **Solution 3.12**
>
> Count pairs (committee, chair) where the committee is any non-empty subset of $n$ people and the chair is one of its members.
>
> *Route 1.* Choose the chair first ($n$ ways); each of the other $n-1$ people is independently in or out, $2^{n-1}$ ways. Total $n\,2^{n-1}$.
>
> *Route 2.* Condition on the committee size $k$ ($1 \le k \le n$): choose the members, $\binom{n}{k}$ ways, and the chair among them, $k$ ways. Summing gives $\sum_k k\binom{n}{k}$.
>
> Both routes count the same pairs, so the sum equals $n\,2^{n-1}$. $\blacksquare$ Check at $n = 5$: $1\cdot5 + 2\cdot10 + 3\cdot10 + 4\cdot5 + 5\cdot1 = 5 + 20 + 30 + 20 + 5 = 80 = 5\cdot 2^4$. ✓

> **Solution 3.13**
>
> Count the $n$-element subsets of a $2n$-element set that is split into two halves $L$ and $R$ of size $n$ each. Directly there are $\binom{2n}{n}$. Classify each subset by the number $k$ of its elements lying in $L$; the other $n - k$ lie in $R$. Choosing them: $\binom{n}{k}\binom{n}{n-k} = \binom{n}{k}^2$ subsets (using the symmetry $\binom{n}{n-k} = \binom{n}{k}$). Summing over $k = 0, \ldots, n$ gives $\sum_k\binom{n}{k}^2 = \binom{2n}{n}$. $\blacksquare$ (This is the identity of Exercise 11 with $m = n$, total $2n$ and sample size $n$.)
>
> Check at $n = 3$: $1 + 9 + 9 + 1 = 20 = \binom{6}{3}$. ✓

> **Solution 3.14**
>
> With $d = 100$ days, $\mathbf{P}(\text{all distinct}) = \dfrac{100\cdot99\cdots(100-n+1)}{100^n}$. Evaluating the product term by term: for $n = 12$ it is $0.5032$, so $\mathbf{P}(\text{shared}) = 0.4968 < 1/2$. For $n = 13$ it is $0.4428$, so $\mathbf{P}(\text{shared}) = 0.5572 \ge 1/2$. The product decreases as $n$ grows, so no smaller $n$ works. The smallest group size is $n = 13$.

> **Solution 3.15**
>
> Pairings into unnamed pairs: name the pairs (there are $10!/(2!)^5 = 113\,400$ ways to assign people to five named pairs), then divide by the $5! = 120$ ways of naming the pairs: $945$.
>
> If two particular people are paired, the other 8 people are paired up in $8!/((2!)^4\,4!) = 40\,320/384 = 105$ ways. So $\mathbf{P} = 105/945 = 1/9$. Check: the first person's partner is equally likely to be any of the other 9 people, so the chance it is the particular one is $1/9$. ✓

> **Solution 3.16**
>
> *Ordered* (rooks distinguishable, placed one at a time). Total placements: $36\cdot35\cdot34\cdot33 = 1\,413\,720$. Safe placements: 36 squares for the first rook, then the board shrinks to $5\times5$, $4\times4$, $3\times3$: $36\cdot25\cdot16\cdot9 = 129\,600$. So $\mathbf{P} = 129\,600/1\,413\,720 = 120/1309 \approx 0.0917$.
>
> *Unordered* (sets of 4 squares). Total $\binom{36}{4} = 58\,905$. A safe set uses 4 different rows and 4 different columns: choose the rows ($\binom{6}{4} = 15$), the columns (15), and match rows to columns bijectively ($4! = 24$ ways): $15\cdot15\cdot24 = 5400$. So $\mathbf{P} = 5400/58\,905 = 120/1309$. ✓ Both agree.

> **Solution 3.17**
>
> (a) Stars and bars with $n = 12$, $k = 5$: place 4 bars among $12 + 4 = 16$ symbols: $\binom{16}{4} = 1820$.
>
> (b) Put $y_i = x_i - 1 \ge 0$. Then $y_1 + \cdots + y_5 = 12 - 5 = 7$, with $\binom{7+4}{4} = \binom{11}{4} = 330$ solutions.
>
> (c) Give child $i$ $x_i$ cookies; every distribution is a non-negative solution of $x_1 + \cdots + x_5 = 12$, and vice versa, so there are $1820$ ways (330 if every child must get at least one).

> **Solution 3.18**
>
> All $8! = 40\,320$ assignments are equally likely. (a) The first 2 people get their own hats; the other 6 hats are distributed in $6!$ ways: $6!/8! = 1/56$. (b) The hats of the last 2 people go to the first 2 people in $2!$ ways, and the other 6 hats to the other 6 people in $6!$ ways: $2!\,6!/8! = 1/28 = 1/\binom{8}{2}$ (the two groups are disjoint since $2\cdot 2 \le 8$).
>
> Each hat is clean with probability $0.8$, independently of the others and of who picks it up; a fixed group of 2 people has clean hats and the other 6 dirty hats with probability $(0.8)^2(0.2)^6$, and there are $\binom{8}{2} = 28$ such groups, disjoint events. So $\mathbf{P} = 28\cdot 0.64\cdot 0.000064 = 0.00114688$.

## 3.15 Summary

Counting turns probability questions about equally likely outcomes into ratios of cardinalities. The discrete uniform law, $\mathbf{P}(A) = |A|/|\Omega|$, holds only when the outcomes of the sample space you chose are equally likely, and numerator and denominator must count the same kind of object. Everything else in the chapter is a technique for counting.

- **Counting principle.** A process with $r$ stages and $n_i$ choices at stage $i$ (the *number* of choices fixed, whatever the earlier choices) has $n_1n_2\cdots n_r$ outcomes. Disjoint cases add. A set of size $n$ has $2^n$ subsets.
- **Permutations.** $n!$ orderings of $n$ objects, with $0! = 1$; $n!/(n-k)!$ ordered lists of $k$ of them.
- **Combinations.** $\binom{n}{k} = \frac{n!}{k!(n-k)!}$ subsets of size $k$, derived by counting ordered lists two ways; symmetric ($\binom{n}{k} = \binom{n}{n-k}$), Pascal's relation $\binom{n}{k} = \binom{n-1}{k-1} + \binom{n-1}{k}$, and $\sum_k\binom{n}{k} = 2^n$.
- **Binomial probabilities.** $\binom{n}{k}p^k(1-p)^{n-k}$: every sequence with $k$ heads has the same probability, and there are $\binom{n}{k}$ of them. Inside the event "exactly $k$ heads" the outcomes are equally likely for any $p$.
- **Partitions.** $\frac{n!}{n_1!\cdots n_r!}$ labelled partitions; divide further by the number of relabellings for equal unlabelled groups. Multinomial probabilities multiply it by $p_1^{n_1}\cdots p_r^{n_r}$.
- **Hypergeometric probabilities.** $\binom{m}{i}\binom{n-m}{k-i}\big/\binom{n}{k}$ for $i$ red among $k$ draws without replacement.
- **Worked problems.** Birthdays (use the complement; 23 people give a better-than-even chance of a match), rooks (a product of squares, checked by a second count), Joe and Jane ($29/89$), hats, and stars and bars.
- **Checking.** Use two methods, a small case, or an extreme value. If a formula claimed for all $0 \le k \le n$ fails at $k = 0$ or $k = n$, it is wrong.

Chapter 4 turns to numerical quantities attached to outcomes, random variables, and the binomial probabilities of this chapter will reappear as one of their most important examples.

## Sources

Course: MIT OpenCourseWare 6.041SC *Probabilistic Systems Analysis and Applied Probability*, Fall 2013, [https://ocw.mit.edu/courses/6-041sc-probabilistic-systems-analysis-and-applied-probability-fall-2013/](https://ocw.mit.edu/courses/6-041sc-probabilistic-systems-analysis-and-applied-probability-fall-2013/).

- Lecture 4 (Counting), slides and video transcript by John Tsitsiklis (Fall 2013), plus the alternate Fall 2011 caption transcript: discrete uniform law, counting principle, permutations, $k$-permutations, combinations, binomial probabilities, the conditional coin problem, partitions and the bridge-aces example.
- Problem Set 3 and solutions (Fall 2010 problems; hats, Alice and Bob's cards, the chair and vice-chair identity, the optional jelly-bean problem). Worked examples 3.6 and 3.11, Section 3.12 and Exercises 12, 17 and 18 are adapted from it.
- Recitation 4 problems and solutions: the birthday problem, rooks on a chessboard, hypergeometric probabilities, the multinomial coefficient (second derivation) and multinomial probabilities. Exercises 7, 10 and 16 are adapted from the course's lecture and recitation examples.
- Tutorial 2 problems and solutions: the king problem, Joe and Jane, and the aces-in-seven-cards problem.
- Video recitations "Rooks on a Chessboard" and "Hypergeometric Probabilities" (Fall 2013).
- Textbook cited by the course: D. P. Bertsekas and J. N. Tsitsiklis, *Introduction to Probability*, Section 1.6 (counting), referenced by the course; not reproduced here.

Author-created extensions beyond the course: the Pascal relation (Section 3.5, stated with a proof by the author and marked there), the poker-hand examples, the pairing example and Exercise 13 (marked *Beyond the course*). The pairs approximation to the birthday probability in Section 3.9 is a *Beyond the course* remark.
