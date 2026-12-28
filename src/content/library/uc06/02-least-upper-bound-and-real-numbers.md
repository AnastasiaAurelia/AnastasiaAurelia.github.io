## 2.1 Two holes in what we know

Chapter 1 ended with a list that should have felt strange. The natural numbers, the even numbers, the integers, all pairs of natural numbers and all rational numbers turned out to have the *same* size: each can be put in a bijection with $\mathbb{N}$. Two questions are left hanging.

The first is about size. Is every infinite set the same size as $\mathbb{N}$? If the answer were yes, the idea of comparing infinite sizes would be a curiosity with exactly one value. Lecture 3 of 18.100A opens by answering it with a theorem of Georg Cantor that the lecturer calls extremely clever and a bit mind-boggling: no set is as large as its own collection of subsets. There is not one infinity but an endless ladder of them.

The second question is the one this whole course is built on. Calculus uses numbers such as $\sqrt 2$, $\pi$ and $e$ every day, and it uses limits: the numbers $1,\ 1.4,\ 1.41,\ 1.414,\ 1.4142, \ldots$ "approach $\sqrt 2$". But what *is* a real number, and why should such a limit exist at all? The lecturer describes this as the first real goal of the class: to say exactly what characterises the set $\mathbb{R}$ of real numbers.

The rational numbers look like a good candidate at first. You can add, subtract, multiply and divide them (except by $0$) and stay inside $\mathbb{Q}$, and between any two rationals there is another one, their average. Yet $\mathbb{Q}$ has holes. Every number in the list $1, 1.4, 1.41, 1.414, \ldots$ is rational, their squares $1, 1.96, 1.9881, 1.999396, \ldots$ creep up towards $2$, and still no rational number has square exactly $2$. A number system with holes is a disaster for analysis, which is the study of limits: sequences that "ought" to converge would have nothing to converge to.

This chapter follows Lectures 3 and 4 of the course. We prove Cantor's theorem and meet the diagonal argument behind it. Then we make the word "hole" precise. That needs the language of **ordered sets**, **upper bounds** and **suprema**, and leads to the **least upper bound property**, which $\mathbb{Q}$ lacks. Next come the algebraic rules, the **field** and **ordered field** axioms. Putting the two together gives the characterisation of $\mathbb{R}$ that the rest of the course stands on: $\mathbb{R}$ is the ordered field containing $\mathbb{Q}$ that has the least upper bound property. We finish by using that property to build $\sqrt 2$ and $\sqrt[3]{2}$ and by learning how suprema interact with arithmetic.

## 2.2 Cantor's theorem: every set is smaller than its power set

### The power set

Given a set $A$, we can collect all of its subsets into a new set.

> **Definition 2.1 (power set).** The **power set** of a set $A$ is the set of all subsets of $A$:
>
> $\mathcal{P}(A) = \{ B \mid B \subset A \}.$

Read $\mathcal{P}(A)$ as "the power set of $A$". Its elements are themselves sets. Two subsets belong to every power set: the empty set $\varnothing$ (a subset of every set) and $A$ itself. The course's first examples are

$$
\mathcal{P}(\varnothing) = \{\varnothing\}, \qquad \mathcal{P}(\{1\}) = \{\varnothing, \{1\}\}, \qquad \mathcal{P}(\{1, 2\}) = \{\varnothing, \{1\}, \{2\}, \{1, 2\}\}.
$$

The first one deserves a second look. The empty set has no elements, but its power set has exactly one element, namely the empty set. So $\{\varnothing\}$ is not empty: it is a box containing an empty box. In the same way $1$ and $\{1\}$ are different objects: $1$ is a number, $\{1\}$ is a set whose only element is that number. We have $1 \in \{1\}$ and $\{1\} \in \mathcal{P}(\{1\})$, but $1 \notin \mathcal{P}(\{1\})$.

In the examples the sizes go $0 \to 1$, $1 \to 2$, $2 \to 4$. In general:

> **Proposition 2.1.** If $A$ is finite with $\lvert A \rvert = n$, then $\lvert \mathcal{P}(A) \rvert = 2^n$.

**Proof.** By induction on $n$. For $n = 0$, $A = \varnothing$ and $\mathcal{P}(A) = \{\varnothing\}$ has $1 = 2^0$ element. Suppose the statement holds for every set with $n$ elements, and let $A$ have $n + 1$ elements. Pick one element $a \in A$ and put $A' = A \setminus \{a\}$, which has $n$ elements. Every subset $B$ of $A$ either does not contain $a$, in which case $B$ is a subset of $A'$, or contains $a$, in which case $B = B' \cup \{a\}$ for exactly one subset $B' = B \setminus \{a\}$ of $A'$. So the subsets of $A$ split into two disjoint families, each in bijection with $\mathcal{P}(A')$, which has $2^n$ elements by the induction hypothesis. Hence $\lvert \mathcal{P}(A) \rvert = 2^n + 2^n = 2^{n+1}$. ∎

This is the reason for the name: the size of $\mathcal{P}(A)$ is $2$ to the *power* $\lvert A \rvert$. There is a second way to see the count, which will matter in Section 2.3. To choose a subset of $A$ you go through the elements one at a time and answer yes or no: is this element in the subset? Each subset is exactly one string of answers.

> **Worked example 2.1: the eight subsets of a three-element set**
>
> Let $A = \{a, b, c\}$. Record a subset $B$ as a string of three digits: the first digit is 1 if $a \in B$ and 0 if not, the second does the same for $b$, the third for $c$.
>
> - $000 \leftrightarrow \varnothing$, $100 \leftrightarrow \{a\}$, $010 \leftrightarrow \{b\}$, $001 \leftrightarrow \{c\}$,
> - $110 \leftrightarrow \{a, b\}$, $101 \leftrightarrow \{a, c\}$, $011 \leftrightarrow \{b, c\}$, $111 \leftrightarrow \{a, b, c\}$.
>
> There are $2 \cdot 2 \cdot 2 = 8$ strings, so $\lvert \mathcal{P}(A) \rvert = 8 = 2^3$. Sorted by size: one subset with 0 elements, three with 1, three with 2, one with 3, and $1 + 3 + 3 + 1 = 8$. Already $3 < 8$: the power set is larger than the set.

### The statement

For finite sets, $\lvert A \rvert = n$ is smaller than $\lvert \mathcal{P}(A) \rvert = 2^n$, as Worked example 2.1 suggests and Corollary 2.1 below confirms. Nobody would be surprised by that. What is striking is that the same is true for every infinite set.

> **Theorem 2.1 (Cantor).** If $A$ is any set, then $\lvert A \rvert < \lvert \mathcal{P}(A) \rvert$.

Recall from Chapter 1 what the symbol $<$ between cardinalities means. $\lvert A \rvert \le \lvert B \rvert$ means that there is an injection $A \to B$, and $\lvert A \rvert < \lvert B \rvert$ means $\lvert A \rvert \le \lvert B \rvert$ but $\lvert A \rvert \ne \lvert B \rvert$, that is, there is an injection but there is no bijection. So the proof has two parts.

### Part 1: an injection from $A$ into its power set

The simplest way to turn an element of $A$ into a subset of $A$ is to wrap it in braces. Define

$$
f : A \to \mathcal{P}(A), \qquad f(x) = \{x\}.
$$

This is injective: if $f(x) = f(y)$, then $\{x\} = \{y\}$. Two sets are equal when they have the same elements; the only element of the left side is $x$, the only element of the right side is $y$, so $x = y$. Therefore $\lvert A \rvert \le \lvert \mathcal{P}(A) \rvert$.

### Part 2: no function from $A$ onto its power set

Now we show $\lvert A \rvert \ne \lvert \mathcal{P}(A) \rvert$. Suppose, for contradiction, that $\lvert A \rvert = \lvert \mathcal{P}(A) \rvert$. Then there is a bijection $g : A \to \mathcal{P}(A)$. As the lecturer points out, only one half of "bijection" will be used: $g$ is **surjective**, so every subset of $A$ is $g(b)$ for some $b \in A$.

For each $x \in A$, the value $g(x)$ is a subset of $A$, so it makes sense to ask whether the element $x$ belongs to its own image $g(x)$. Collect the elements for which the answer is no:

$$
B = \{ x \in A \mid x \notin g(x) \}.
$$

$B$ is defined by a condition on elements of $A$, so it is a subset of $A$, that is, $B \in \mathcal{P}(A)$. It might be empty; that does not matter, since $\varnothing$ is also an element of $\mathcal{P}(A)$. Because $g$ is surjective, there is some $b \in A$ with

$$
g(b) = B .
$$

Now ask the question that $B$ was built to answer: is $b$ in $B$? There are two cases, and each leads to a false statement.

- If $b \in B$, then by the definition of $B$ (applied with $x = b$), $b \notin g(b)$. But $g(b) = B$, so $b \notin B$.
- If $b \notin B$, then since $B = g(b)$ we have $b \notin g(b)$, which is exactly the condition for membership of $B$; so $b \in B$.

Each case contradicts itself. Together they say "$b \in B$ if and only if $b \notin B$", which cannot be true of any object and any set. The assumption that led here, $\lvert A \rvert = \lvert \mathcal{P}(A) \rvert$, must be false. With Part 1 this proves $\lvert A \rvert < \lvert \mathcal{P}(A) \rvert$. ∎

The lecture notes point out that this is a new proof technique: **casework**. If every possible case leads to the same conclusion (here, a contradiction), the conclusion holds.

It is worth seeing the argument without the contradiction wrapper, as Recitation 2 presents it. Take *any* function $g : A \to \mathcal{P}(A)$, surjective or not, and form $B$ as above. For each $x \in A$:

- if $x \in g(x)$, then $x \notin B$, so $B$ and $g(x)$ disagree about the element $x$;
- if $x \notin g(x)$, then $x \in B$, so again $B$ and $g(x)$ disagree about $x$.

Either way $B \ne g(x)$. So $B$ is a subset of $A$ that $g$ misses, and no function from $A$ to $\mathcal{P}(A)$ is surjective. The set $B$ is constructed to differ from $g(x)$ *at the point $x$*, for every $x$ at once. That is why the argument is called **diagonal**, as the next example makes visible.

### Watching the proof on a small example

> **Worked example 2.2: the diagonal set of a map into the power set**
>
> Let $A = \{1, 2, 3, 4\}$ and define $g : A \to \mathcal{P}(A)$ by
>
> $g(1) = \{1, 2\}, \quad g(2) = \{3\}, \quad g(3) = \{1, 3, 4\}, \quad g(4) = \varnothing .$
>
> Make a table whose row $x$ records the set $g(x)$: the entry in row $x$ and column $y$ is 1 if $y \in g(x)$ and 0 if not.
>
> | $x$ | $y = 1$ | $y = 2$ | $y = 3$ | $y = 4$ | set $g(x)$ |
> |---|---|---|---|---|---|
> | 1 | **1** | 1 | 0 | 0 | $\{1, 2\}$ |
> | 2 | 0 | **0** | 1 | 0 | $\{3\}$ |
> | 3 | 1 | 0 | **1** | 1 | $\{1, 3, 4\}$ |
> | 4 | 0 | 0 | 0 | **0** | $\varnothing$ |
>
> The bold diagonal entries answer "is $x \in g(x)$?": yes, no, yes, no. The set $B = \{x \mid x \notin g(x)\}$ is obtained by *flipping* the diagonal: its indicator row is $0, 1, 0, 1$, so $B = \{2, 4\}$.
>
> Compare $B$ with each row. Row 1 is $1100$, and $B$ is $0101$: they differ in column 1 ($1 \in g(1)$ but $1 \notin B$). Row 2 is $0010$: differs in column 2. Row 3 is $1011$: differs in column 3. Row 4 is $0000$: differs in column 4. So $B \ne g(x)$ for every $x$, and $\{2, 4\}$ is not a value of $g$.
>
> Counting confirms the conclusion: $\mathcal{P}(A)$ has $2^4 = 16$ elements and $g$ has only 4 values, so $g$ misses $16 - 4 = 12$ subsets, and $\{2, 4\}$ is one of them. The point of the diagonal recipe is that it names a missed subset *without counting*, which is why it still works when $A$ is infinite and counting is impossible.

The figure below draws this table. The diagonal cells are outlined, the flipped diagonal is written underneath as the row of $B$, and an arrow from each diagonal cell marks the column in which $B$ disagrees with that row.

<!-- visual:f2-1 -->

You can try to defeat Cantor yourself in the interactive below. It shows the same $4 \times 4$ membership table, and you can toggle any cell to change the sets $g(1), \ldots, g(4)$. Whatever you do, the flipped diagonal is recomputed and reported as "missed": it never coincides with any row. Notice two things as you experiment. First, making two rows equal does not help, it only wastes a row. Second, if you set row $x$ to be the current $B$, the diagonal entry in that row flips, so $B$ changes and escapes again.

<!-- visual:i2-1 -->

### Where the argument comes from: "I am a liar"

The proof can feel like a trick. The lecturer connects it to an old puzzle of everyday language. Suppose someone says "I am a liar". If the statement is true, then the speaker is a liar, so the statement is false. If it is false, the speaker is not a liar, so the statement is true. The statement refers to itself, and the self-reference produces "true if and only if false".

Cantor's set $B$ has the same shape: whether $b$ belongs to $B$ is decided by looking at $g(b)$, which *is* $B$. Membership in $B$ refers back to $B$ itself.

The analogy has a limit, and it is an important one. The liar sentence is a genuine paradox: nothing in it can be given up, so it simply has no consistent truth value. In Cantor's proof the contradiction has a culprit, the assumption that a surjection $g$ exists. Throwing that assumption away removes the contradiction and leaves a theorem.

### A finite corollary

Applied to $A = \{1, 2, \ldots, n\}$, Cantor's theorem gives an inequality about ordinary numbers.

> **Corollary 2.1.** For every $n \in \mathbb{N} \cup \{0\}$, $n < 2^n$.

**Proof.** For $n = 0$, $0 < 1 = 2^0$. For $n \ge 1$ let $A = \{1, \ldots, n\}$. Cantor's theorem says there is an injection from $A$ into $\mathcal{P}(A)$ but no bijection. By Proposition 2.1, $\lvert \mathcal{P}(A) \rvert = 2^n$, so there is an injection from $\{1, \ldots, n\}$ into $\{1, \ldots, 2^n\}$, which forces $n \le 2^n$ by the pigeonhole principle of Chapter 1, and no bijection, which rules out $n = 2^n$. Hence $n < 2^n$. ∎

The lecture notes remark that this can also be proved by induction (Assignment 1). Numerically: $1 < 2$, $5 < 32$, $10 < 1024$; the gap grows very quickly.

## 2.3 Infinitely many infinities, and the diagonal argument

### No largest infinity

Apply Cantor's theorem again and again, starting from $\mathbb{N}$:

$$
\lvert \mathbb{N} \rvert < \lvert \mathcal{P}(\mathbb{N}) \rvert < \lvert \mathcal{P}(\mathcal{P}(\mathbb{N})) \rvert < \lvert \mathcal{P}(\mathcal{P}(\mathcal{P}(\mathbb{N}))) \rvert < \cdots
$$

Each step is a strictly bigger infinite size. The lecture notes conclude that there are infinitely many infinite sizes; in the lecturer's words, "there is an infinity of infinities". Two consequences deserve to be stated as theorems.

> **Theorem 2.2.** $\mathcal{P}(\mathbb{N})$ is uncountable. More generally, for every set $S$ there is a set $T$ with $\lvert S \rvert < \lvert T \rvert$; there is no largest cardinality.

**Proof.** Take $T = \mathcal{P}(S)$ and apply Cantor's theorem. For $S = \mathbb{N}$: $\mathcal{P}(\mathbb{N})$ is infinite (it contains the infinitely many sets $\{n\}$) and is not in bijection with $\mathbb{N}$, so it is not countable. If some set $S$ had the largest cardinality, then $\lvert \mathcal{P}(S) \rvert \le \lvert S \rvert$ would hold, contradicting $\lvert S \rvert < \lvert \mathcal{P}(S) \rvert$. ∎

So uncountable sets exist; Chapter 1's question is answered. There is one subtle point in reading the displayed chain. To conclude, say, $\lvert \mathbb{N} \rvert < \lvert \mathcal{P}(\mathcal{P}(\mathbb{N})) \rvert$ from the two individual steps, we need the relation $<$ between cardinalities to be transitive. That is true, but it needs the Cantor–Schröder–Bernstein theorem of Chapter 1.

> **Theorem 2.3 (transitivity of $<$ for cardinalities).** If $\lvert A \rvert < \lvert B \rvert$ and $\lvert B \rvert < \lvert C \rvert$, then $\lvert A \rvert < \lvert C \rvert$.

**Proof.** There are injections $f : A \to B$ and $h : B \to C$, and the composition $h \circ f : A \to C$ is an injection (Chapter 1), so $\lvert A \rvert \le \lvert C \rvert$. Suppose $\lvert A \rvert = \lvert C \rvert$: there is a bijection $k : C \to A$. Then $f \circ k : C \to B$ is an injection, so $\lvert C \rvert \le \lvert B \rvert$. Together with $\lvert B \rvert \le \lvert C \rvert$ (given by $h$), Cantor–Schröder–Bernstein gives $\lvert B \rvert = \lvert C \rvert$, contradicting $\lvert B \rvert < \lvert C \rvert$. Hence $\lvert A \rvert \ne \lvert C \rvert$ and $\lvert A \rvert < \lvert C \rvert$. ∎

### Subsets of $\mathbb{N}$ as infinite strings of 0s and 1s

Worked example 2.1 recorded a subset of a three-element set as a string of three binary digits. The same works for subsets of $\mathbb{N}$, except that the strings become infinitely long. To $S \subset \mathbb{N}$ assign the sequence $(s_1, s_2, s_3, \ldots)$ with

$$
s_n = \begin{cases} 1 & \text{if } n \in S,\\ 0 & \text{if } n \notin S. \end{cases}
$$

This sequence is called the **indicator sequence** of $S$. Some examples:

- $\varnothing \leftrightarrow 0000000\ldots$ and $\mathbb{N} \leftrightarrow 1111111\ldots$;
- the even numbers $\leftrightarrow 0101010\ldots$;
- the primes $2, 3, 5, 7, 11, \ldots$ $\leftrightarrow 0110101000101\ldots$.

Different subsets give different sequences (they differ at some $n$ that lies in one set but not the other), and every 0–1 sequence comes from the subset of positions where it has a 1. So this is a bijection between $\mathcal{P}(\mathbb{N})$ and the set of all infinite binary sequences, and by Theorem 2.2 the latter set is uncountable too.

### The diagonal argument as a table

Recitation 2 presents Cantor's proof as a table, and in the binary-sequence picture the table becomes infinite. Suppose someone claims to have listed all subsets of $\mathbb{N}$ as $S_1, S_2, S_3, \ldots$ (this is a function $n \mapsto S_n$ from $\mathbb{N}$ to $\mathcal{P}(\mathbb{N})$). Write the indicator sequence of $S_n$ as row $n$ of an infinite table. Go down the diagonal, flip every digit, and read the result as the indicator sequence of a set $B$. Then $B$ differs from $S_n$ in position $n$, for every $n$, so $B$ is not on the list. This is exactly the set $B = \{n \mid n \notin S_n\}$ of the proof.

> **Worked example 2.3: flipping the diagonal of a list of subsets of $\mathbb{N}$**
>
> Suppose a list begins with $S_1 =$ the even numbers, $S_2 =$ the primes, $S_3 =$ the multiples of 3, $S_4 = \{1\}$, $S_5 = \mathbb{N}$, $S_6 =$ the perfect squares $\{1, 4, 9, \ldots\}$. The first six digits of each indicator sequence are
>
> | $n$ | set $S_n$ | 1 | 2 | 3 | 4 | 5 | 6 |
> |---|---|---|---|---|---|---|---|
> | 1 | evens | **0** | 1 | 0 | 1 | 0 | 1 |
> | 2 | primes | 0 | **1** | 1 | 0 | 1 | 0 |
> | 3 | multiples of 3 | 0 | 0 | **1** | 0 | 0 | 1 |
> | 4 | $\{1\}$ | 1 | 0 | 0 | **0** | 0 | 0 |
> | 5 | $\mathbb{N}$ | 1 | 1 | 1 | 1 | **1** | 1 |
> | 6 | squares | 1 | 0 | 0 | 1 | 0 | **0** |
>
> The diagonal reads $0, 1, 1, 0, 1, 0$. Flipped: $1, 0, 0, 1, 0, 1$. So $B \cap \{1, \ldots, 6\} = \{1, 4, 6\}$. Check against the definition $B = \{n \mid n \notin S_n\}$: $1$ is not even, so $1 \in B$; $2$ is prime, so $2 \notin B$; $3$ is a multiple of 3, so $3 \notin B$; $4 \notin \{1\}$, so $4 \in B$; $5 \in \mathbb{N}$, so $5 \notin B$; $6$ is not a square, so $6 \in B$.
>
> Whatever the rest of the list looks like, $B$ already differs from $S_1, \ldots, S_6$, each in its own diagonal position, and the same rule continues forever down the diagonal.

### Preview: the same idea shows that $\mathbb{R}$ is uncountable

Recitation 2 also uses a diagonal table to show $\lvert \mathbb{R} \rvert > \lvert \mathbb{N} \rvert$: list real numbers by their decimal expansions (the recitation's list starts $2.71828\ldots$, $1.61803\ldots$, $3.14159\ldots$), take the $n$-th decimal digit of the $n$-th number, change each one, and assemble a number that differs from the $n$-th number in its $n$-th decimal place. Here the diagonal digits are $7$ (first decimal of $2.71828\ldots$), $1$ (second decimal of $1.61803\ldots$), $1$ (third decimal of $3.14159\ldots$), and so on.

One trap needs care, and Chapter 3 returns to the argument with the course's own rigorous treatment. Some real numbers have two decimal expansions, for example $0.1999\ldots = 0.2000\ldots$, so "different digits" does not automatically mean "different numbers". One standard fix is to use only the digits 4 and 5 when changing: put 5 wherever the diagonal digit is not 5, and 4 wherever it is. A number written with only 4s and 5s has a unique expansion, so the new number really is different from every number on the list. With the diagonal $7, 1, 1, \ldots$ the new number starts $0.555\ldots$. We postpone the details, because they need facts about decimal expansions that depend on the real numbers we are about to define.

> **Key idea: diagonalisation**
>
> To show that a list (a function from $A$) misses something, build an object that disagrees with the $x$-th entry of the list at the $x$-th place, for every $x$ simultaneously. For maps $g : A \to \mathcal{P}(A)$ that object is $B = \{x \in A \mid x \notin g(x)\}$. Consequently $\lvert A \rvert < \lvert \mathcal{P}(A) \rvert$ for every set, $\mathcal{P}(\mathbb{N})$ is uncountable, and there is no largest infinite size.

## 2.4 What are the real numbers? The goal

Lecture notes 3 summarise the idea in one sentence: the real numbers should be the set with all of the algebraic and ordering properties of the rational numbers, "but none of the holes". The course then states its destination before deriving anything.

> **Theorem 2.4 (the real numbers).** There exists an ordered field containing $\mathbb{Q}$ (as an ordered subfield) with the least upper bound property, and it is unique up to isomorphism, that is, up to renaming its elements in a way that respects addition, multiplication and order. This field is denoted $\mathbb{R}$.

The lecturer is candid that on first hearing you should not expect to understand this sentence; the goal of Lectures 3 and 4 is to make sense of its words. There are two technical phrases.

- **Ordered field** describes the *algebra and the order*: you can add, subtract, multiply, divide, and compare, and the usual rules for equations and inequalities hold. Section 2.9 and Section 2.10 define it. $\mathbb{Q}$ is an ordered field too, so this phrase does not separate $\mathbb{R}$ from $\mathbb{Q}$.
- **Least upper bound property** describes the *absence of holes*. Sections 2.5 to 2.7 define it, and Section 2.8 proves that $\mathbb{Q}$ does not have it. This is what separates $\mathbb{R}$ from $\mathbb{Q}$. As the lecturer puts it, if you dropped this property and asked only for an ordered field containing $\mathbb{Q}$, $\mathbb{Q}$ itself would already do; nothing would need to be added.

The course does not prove Theorem 2.4. Proving that such a field exists means *constructing* it out of $\mathbb{Q}$, which is long and mostly algebraic; the lecturer prefers to spend the time on the properties of $\mathbb{R}$ rather than on building it, and remarks that this is common in mathematics. We follow the same plan: we take Theorem 2.4 as given and derive everything else from it.

The figure below places $\mathbb{R}$ in the story the lecturer tells at the end of Lecture 4. Each number system was enlarged because some simple equation could not be solved in it.

<!-- visual:f2-2 -->

In $\mathbb{N}$ you cannot solve $x + 3 = 0$, so we pass to $\mathbb{Z}$. In $\mathbb{Z}$ you cannot solve $2x + 1 = 0$, so we pass to $\mathbb{Q}$. In $\mathbb{Q}$ you cannot solve $x^2 - 2 = 0$. The first two defects are purely algebraic, and they are cured by adding the missing solutions. The third looks algebraic too, but the lecturer's point is that it is really a defect of the *order*: $\mathbb{Q}$ is incomplete as an ordered set. Curing it by throwing in "all solutions of polynomial equations" would not be enough for analysis (the number $\pi$ solves no polynomial equation with rational coefficients, a fact we will not prove). What is needed is a property of the order that fills every hole at once. That property is the least upper bound property.

## 2.5 Ordered sets

### Comparing any two elements

To talk about holes we must first talk about order: which element is "to the left of" which.

> **Definition 2.2 (ordered set).** An **ordered set** is a set $S$ together with a relation $<$, called an **order**, such that
>
> 1. (comparability) for all $x, y \in S$, exactly one of $x < y$, $x = y$, $y < x$ holds;
> 2. (transitivity) if $x < y$ and $y < z$, then $x < z$.
>
> We write $x \le y$ if $x < y$ or $x = y$, and $y > x$ means $x < y$, $y \ge x$ means $x \le y$.

The symbol $<$ here is not necessarily the familiar "less than" on numbers. It is any relation with these two properties, which is why the definition is useful: it covers numbers, words, pairs and more. The lecturer's advice is to keep a non-numerical example in mind so as not to use facts about numbers by accident.

> **Worked example 2.4: three orders and one non-order**
>
> **(a) $\mathbb{Z}$.** Define $m < n$ to mean $n - m \in \mathbb{N}$. Comparability: for integers $m \ne n$, the difference $n - m$ is a nonzero integer, so exactly one of $n - m$ and $m - n$ is in $\mathbb{N}$. Transitivity: if $n - m \in \mathbb{N}$ and $p - n \in \mathbb{N}$, then $p - m = (p - n) + (n - m)$ is a sum of natural numbers, so $p - m \in \mathbb{N}$. For example $-7 < 2$ because $2 - (-7) = 9 \in \mathbb{N}$.
>
> **(b) $\mathbb{Q}$.** Define $p < q$ to mean $q - p = m/n$ for some $m, n \in \mathbb{N}$, that is, $q - p$ is a positive rational. For example $\tfrac{2}{3} < \tfrac{3}{4}$ because $\tfrac34 - \tfrac23 = \tfrac{1}{12}$.
>
> **(c) The dictionary order on $\mathbb{Q} \times \mathbb{Q}$.** Define $(a, b) < (c, d)$ if either $a < c$, or $a = c$ and $b < d$. Compare first coordinates; only if they tie, compare second coordinates, exactly as a dictionary compares first letters and only then second letters. So $(1, 100) < (2, -5)$ (first coordinates decide) and $(3, -1) < (3, \tfrac12)$ (tie, then second coordinates decide). Both properties of an order can be checked case by case (Exercise 2.8 uses this order).
>
> **(d) Subsets of $\mathbb{N}$ under inclusion is not an ordered set.** On $\mathcal{P}(\mathbb{N})$ declare $A \prec B$ if $A$ is a proper subset of $B$. Transitivity holds. Comparability fails: for $A = \{1\}$ and $B = \{2\}$, neither $A \prec B$ nor $B \prec A$ nor $A = B$. In an ordered set any two elements must be comparable, and here they are not.

### A word about notation

In any ordered set, $x \le y$ and $y \le x$ together force $x = y$: if $x \ne y$, then $x \le y$ means $x < y$ and $y \le x$ means $y < x$, and comparability says these cannot both hold. This small fact is behind every "prove two inequalities to get an equality" argument in the chapter. The lecturer calls it a common trick in analysis.

## 2.6 Upper bounds, suprema and infima

### Upper and lower bounds

> **Definition 2.3 (bounded above and below).** Let $S$ be an ordered set and $E \subset S$.
>
> 1. If there is $b \in S$ such that $x \le b$ for all $x \in E$, then $E$ is **bounded above** and $b$ is an **upper bound** of $E$.
> 2. If there is $c \in S$ such that $x \ge c$ for all $x \in E$, then $E$ is **bounded below** and $c$ is a **lower bound** of $E$.
>
> $E$ is **bounded** if it is bounded above and below.

Two details matter. An upper bound must belong to the big set $S$, but it need not belong to $E$. And an upper bound is never unique when there is a bigger element available: if $b$ is an upper bound and $b < b'$ in $S$, then $b'$ is also an upper bound, by transitivity. So a set bounded above typically has a whole half-line of upper bounds, and the interesting question is whether that half-line has a *first* element.

### The least upper bound

> **Definition 2.4 (supremum and infimum).** Let $S$ be an ordered set and $E \subset S$.
>
> - $b_0 \in S$ is the **least upper bound** or **supremum** of $E$, written $b_0 = \sup E$, if (A) $b_0$ is an upper bound of $E$, and (B) $b_0 \le b$ for every upper bound $b$ of $E$.
> - $c_0 \in S$ is the **greatest lower bound** or **infimum** of $E$, written $c_0 = \inf E$, if (A) $c_0$ is a lower bound of $E$, and (B) $c \le c_0$ for every lower bound $c$ of $E$.

Condition (A) says $b_0$ sits above everything in $E$; condition (B) says it sits below every other upper bound. "Supremum" is Latin for "highest" and "infimum" for "lowest"; read $\sup E$ as "soup of $E$" and $\inf E$ as "inf of $E$".

A supremum is unique if it exists. If $b_0$ and $b_0'$ both satisfy the definition, then (B) for $b_0$, applied to the upper bound $b_0'$, gives $b_0 \le b_0'$, and (B) for $b_0'$ gives $b_0' \le b_0$; so $b_0 = b_0'$. That is why we may say "*the* supremum" and use the notation $\sup E$.

It helps to restate (B) in its contrapositive form, because that is how it is used. Condition (B) says: *anything smaller than $b_0$ is not an upper bound*. And "$b$ is not an upper bound of $E$" means: some element of $E$ is bigger than $b$. So

$$
b_0 = \sup E \iff \begin{cases} x \le b_0 \text{ for every } x \in E, \text{ and}\\ \text{for every } b < b_0 \text{ there is some } x \in E \text{ with } x > b. \end{cases}
$$

This is the form in which almost every supremum is computed in practice: show the candidate is an upper bound, then show that each smaller element is beaten by some member of the set. (For the infimum, swap all the inequalities.) Lebl's Figure 1.1 pictures this as $E$ sitting to the left of the half-line of upper bounds, with the supremum at the left end of the half-line.

### Examples, and three warnings

> **Worked example 2.5: suprema and infima in $\mathbb{Z}$ and $\mathbb{Q}$**
>
> **(a)** $S = \mathbb{Z}$, $E = \{-3, -1, 0, 4\}$. The upper bounds of $E$ in $\mathbb{Z}$ are $4, 5, 6, \ldots$; the least of them is $4$, so $\sup E = 4$. Likewise $\inf E = -3$. Both belong to $E$.
>
> **(b)** $S = \mathbb{Q}$, $E = \{q \in \mathbb{Q} \mid -1 < q \le 3\}$. Then $\sup E = 3$: it is an upper bound by definition of $E$, and any $b < 3$ is not an upper bound because $3 \in E$ and $3 > b$. Now the infimum. The number $-1$ is a lower bound. Let $c > -1$; we show $c$ is not a lower bound by finding an element of $E$ below it. Put $d = \min(c, 3)$ and $m = \tfrac{-1 + d}{2}$, the midpoint of $-1$ and $d$. Since $-1 < d$, we get $-1 < m < d$, so $-1 < m \le 3$ and $m$ is rational: $m \in E$. And $m < d \le c$. So $c$ is not a lower bound, and $\inf E = -1$. For instance, with $c = -\tfrac12$: $d = -\tfrac12$, $m = -\tfrac34$, and indeed $-\tfrac34 \in E$ with $-\tfrac34 < -\tfrac12$. Here the infimum $-1$ is *not* in $E$.
>
> **(c)** $S = \mathbb{Z}$, $E = \mathbb{N}$. Then $\inf E = 1$, but $E$ has no upper bound in $\mathbb{Z}$ at all, so $\sup E$ does not exist.

These examples carry three warnings.

- The supremum may or may not belong to the set. In (a) it does; in (b) the infimum $-1$ does not. The course's own example is $\{q \in \mathbb{Q} \mid 0 \le q < 1\}$, whose supremum is $1 \notin E$.
- The supremum may fail to exist because the set is not bounded, as in (c).
- When $\sup E \in E$, it is the largest element of $E$, called the **maximum** $\max E$; similarly $\inf E \in E$ is the **minimum** $\min E$. A maximum is a supremum, but a supremum need not be a maximum. Exercise 2.6 proves that a nonempty finite set always has both a maximum and a minimum.

There is a fourth way a supremum can fail to exist, and it is the subject of the rest of the chapter: a set can be bounded above, so that there are upper bounds, while the collection of upper bounds has no least element. The upper bounds come down towards a point that is missing from $S$.

## 2.7 The least upper bound property

> **Definition 2.5 (least upper bound property).** An ordered set $S$ has the **least upper bound property** if every subset $E \subset S$ that is nonempty and bounded above has a supremum in $S$.

The property is also called **completeness** (Lebl mentions the name Dedekind completeness, after Richard Dedekind). Notice what it does *not* say. It does not promise that every set has a supremum: the empty set and sets with no upper bound are excluded, and the property says nothing about them. And it does not promise that the supremum lies in $E$; only that it lies in $S$.

Small examples come first. The lecturer starts with the silliest one: a set with one element has the property, since its only nonempty subset is itself and that element is its supremum. A two-element set $\{0, 1\}$ with $0 < 1$ also has it: the nonempty subsets are $\{0\}$, $\{1\}$, $\{0, 1\}$ with suprema $0$, $1$, $1$. In fact every finite ordered set has it, by Exercise 2.6.

> **Proposition 2.2.** The set of negative integers $-\mathbb{N} = \{-1, -2, -3, \ldots\}$, with the order of $\mathbb{Z}$, has the least upper bound property.

**Proof.** Every subset of $-\mathbb{N}$ is bounded above by $-1$, so let $E \subset -\mathbb{N}$ be nonempty. The set $-E = \{-x \mid x \in E\}$ is a nonempty subset of $\mathbb{N}$, so by the well-ordering property of $\mathbb{N}$ (Chapter 1) it has a least element $m$. Then $m \le -x$ for all $x \in E$, which means $x \le -m$ for all $x \in E$: $-m$ is an upper bound of $E$. And $-m \in E$ because $m \in -E$. An upper bound that belongs to the set is its supremum (Exercise 2.5): any upper bound $b$ satisfies $-m \le b$ simply because $-m \in E$. So $\sup E = -m$ exists in $-\mathbb{N}$. ∎

For example, if $E = \{-4, -9, -13\}$, then $-E = \{4, 9, 13\}$ has least element $m = 4$ and $\sup E = -4$. The lecturer notes that the same trick, reflecting a set bounded above into a set to which well-ordering applies, shows that $\mathbb{Z}$ also has the least upper bound property. But $\mathbb{Z}$ is of no use to us for a different reason: we cannot divide in it. We want both completeness and the four operations of arithmetic.

## 2.8 The rationals have holes

### Square roots of 2 are not rational

The ancient discovery that the diagonal of a unit square is not a ratio of whole numbers is the source of the trouble. (The lecturer retells the legend that the young man who found it was thrown off a cliff, and is careful to call it possibly Greek mythology.)

> **Proposition 2.3.** There is no $x \in \mathbb{Q}$ with $x^2 = 2$.

**Proof (the classical argument, Lebl Example 1.1.4).** Suppose $x = m/n$ with $m, n$ integers, $n \ne 0$, and the fraction in lowest terms, satisfies $x^2 = 2$. Then $m^2 = 2n^2$, so $m^2$ is even. If $m$ were odd, $m = 2j + 1$, then $m^2 = 4j^2 + 4j + 1$ would be odd; so $m$ is even, $m = 2k$. Substituting, $4k^2 = 2n^2$, so $n^2 = 2k^2$ is even, and the same odd-square argument applied to $n$ shows that $n$ is even. Then $m$ and $n$ share the factor 2, contradicting lowest terms. ∎

Later in this section we give a second proof, due to Dedekind, that uses the order of $\mathbb{N}$ instead of divisibility. First we turn the missing square root into a missing supremum.

### A bounded set of rationals with no supremum

Consider the set

$$
E = \{ q \in \mathbb{Q} \mid q > 0 \text{ and } q^2 < 2 \}.
$$

It is nonempty ($1 \in E$ because $1^2 = 1 < 2$) and bounded above by $2$: if $q \ge 2$ then $q^2 \ge 4 > 2$, so every element of $E$ is less than $2$. If $\mathbb{Q}$ had the least upper bound property, $E$ would have a supremum in $\mathbb{Q}$. Look at it numerically. The rationals $1.4$, $1.41$, $1.414$, $1.4142$ lie in $E$ (their squares are $1.96$, $1.9881$, $1.999396$, $1.99996164$), and the rationals $1.5$, $1.42$, $1.415$, $1.4143$ are upper bounds (their squares are $2.25$, $2.0164$, $2.002225$, $2.00024449$, all bigger than $2$; and a positive number whose square exceeds 2 is above every element of $E$, as we prove below). Elements of $E$ and upper bounds of $E$ press together from both sides, but they are pressing on $\sqrt 2$, which is not there. The next two theorems prove that the supremum does not exist in $\mathbb{Q}$. The course does it in two steps: first, *if* the supremum were rational, its square would have to be 2; second, no rational number has square 2.

> **Theorem 2.5.** If $x \in \mathbb{Q}$ and $x = \sup E$, where $E = \{ q \in \mathbb{Q} \mid q > 0,\ q^2 < 2 \}$, then $x > 0$ and $x^2 = 2$.

The strategy is the "two inequalities" trick. We show that $x^2 < 2$ is impossible and that $x^2 > 2$ is impossible. In each case we construct an explicit small rational step $h > 0$.

- If $x^2 < 2$, then $x$ is "too small": we find $h > 0$ with $(x + h)^2 < 2$, so $x + h \in E$, and $x$ was not an upper bound after all.
- If $x^2 > 2$, then $x$ is "too big": we find $h > 0$ with $(x - h)^2 > 2$, and show $x - h$ is still an upper bound; so $x$ was not the *least* one.

**Proof.** *Step 0: $x > 0$.* Since $1 \in E$ and $x$ is an upper bound of $E$, $1 \le x$, so $x > 0$.

*Step 1: $x^2 \ge 2$.* Suppose instead $x^2 < 2$. Define

$$
h = \min\left\{ \frac12,\ \frac{2 - x^2}{2(2x + 1)} \right\}.
$$

Both numbers in the braces are positive rationals (the second because $2 - x^2 > 0$ and $2x + 1 > 0$), so $h$ is a positive rational with $h \le \tfrac12 < 1$. Expand:

$$
(x + h)^2 = x^2 + 2xh + h^2 = x^2 + h(2x + h).
$$

Because $0 < h < 1$, we have $2x + h < 2x + 1$, and multiplying by $h > 0$ preserves this inequality, so $h(2x + h) < h(2x + 1)$. Next, $h \le \frac{2 - x^2}{2(2x+1)}$ and $2x + 1 > 0$ give $h(2x + 1) \le \frac{2 - x^2}{2}$. Chaining:

$$
\begin{aligned}
(x + h)^2 &< x^2 + h(2x + 1) \\
&\le x^2 + \frac{2 - x^2}{2} \\
&= \frac{x^2 + 2}{2} \\
&< \frac{2 + 2}{2} = 2 .
\end{aligned}
$$

The last line uses $x^2 < 2$. So $x + h$ is a positive rational with $(x + h)^2 < 2$, that is, $x + h \in E$. But $x + h > x$, so $x$ is not an upper bound of $E$, contradicting $x = \sup E$. Hence $x^2 \ge 2$.

*Step 2: $x^2 \le 2$.* Suppose instead $x^2 > 2$. Define

$$
h = \frac{x^2 - 2}{2x}.
$$

This is a positive rational, and

$$
x - h = x - \frac{x^2 - 2}{2x} = \frac{2x^2 - x^2 + 2}{2x} = \frac{x^2 + 2}{2x} > 0 .
$$

Expanding, and using $2xh = x^2 - 2$:

$$
(x - h)^2 = x^2 - 2xh + h^2 = x^2 - (x^2 - 2) + h^2 = 2 + h^2 > 2 .
$$

We claim $x - h$ is an upper bound of $E$. Let $q \in E$. Then $q^2 < 2 < (x - h)^2$, so

$$
0 < (x - h)^2 - q^2 = \big((x - h) - q\big)\big((x - h) + q\big).
$$

The second factor is positive (both $x - h$ and $q$ are positive), so the first factor must be positive too: a product of a positive number and a number that is $\le 0$ is $\le 0$. Hence $q < x - h$. This holds for every $q \in E$, so $x - h$ is an upper bound of $E$ that is smaller than $x$. That contradicts condition (B) for $x = \sup E$. Hence $x^2 \le 2$.

Steps 1 and 2 give $x^2 = 2$. ∎

Two features of this proof are worth noticing, because they recur in every supremum proof of the course.

First, every quantity constructed is rational when $x$ is rational: $h$ is built from $x$ by the four arithmetic operations and a minimum. So the argument never leaves $\mathbb{Q}$, which is what allows it to say something about suprema *in* $\mathbb{Q}$.

Second, the formulas for $h$ were not found by magic. Lebl remarks that the order in which a proof is written is not the order in which it is discovered. You discover $h$ by asking what you need: in Step 1 you need $h(2x + h) < 2 - x^2$; the $h$ inside the bracket is annoying, so bound it by 1 (forcing $h < 1$), and then it suffices that $h(2x + 1) \le \tfrac{2 - x^2}{2}$, half of the available room. Section 2.13 makes this scratch work explicit for the cube root of 2.

> **Worked example 2.6: the proof's steps with actual numbers**
>
> Take the candidate $x = \tfrac75 = 1.4$. Then $x^2 = 1.96 < 2$, so Step 1 applies: $2 - x^2 = 0.04$ and $2(2x + 1) = 2 \cdot 3.8 = 7.6$, so
>
> $h = \min\{0.5,\ 0.04/7.6\} = \tfrac{1}{190} \approx 0.0052632 .$
>
> Then $x + h = \tfrac75 + \tfrac{1}{190} = \tfrac{267}{190} \approx 1.4052632$ and $(x + h)^2 = \tfrac{71289}{36100} \approx 1.9747645 < 2$. So $\tfrac{267}{190} \in E$ and $1.4$ is not an upper bound. The proof's bound predicted $(x + h)^2 \le \tfrac{x^2 + 2}{2} = 1.98$; the actual value $1.9748$ is indeed below it.
>
> Now take $x = \tfrac32 = 1.5$. Then $x^2 = 2.25 > 2$, so Step 2 applies: $h = \tfrac{0.25}{3} = \tfrac{1}{12}$ and $x - h = \tfrac{17}{12} \approx 1.4166667$, with $(x - h)^2 = \tfrac{289}{144} \approx 2.0069444 = 2 + h^2$ (check: $h^2 = \tfrac{1}{144} \approx 0.0069444$). So $\tfrac{17}{12}$ is a smaller upper bound than $\tfrac32$.

The interactive below lets you run both steps for any candidate. Drag $x$: when $x^2 < 2$ it shows the step $h$ of Step 1 and the new element $x + h$ of $E$; when $x^2 > 2$ it shows the step of Step 2 and the smaller upper bound $x - h$. No position of the slider is ever "the supremum": every candidate is beaten one way or the other. A switch replaces squares by cubes, using the formulas we derive in Section 2.13.

<!-- visual:i2-2 -->

### Dedekind's proof that $\sqrt 2$ is not rational

Theorem 2.5 says that a rational supremum of $E$ would be a rational square root of 2. To finish, we must rule out a rational $x$ with $x^2 = 2$, which is Proposition 2.3 again. The course does this in a way the lecturer calls pretty cool and attributes to Dedekind: it uses the well-ordering of $\mathbb{N}$ rather than even and odd numbers. The proof below does not use Proposition 2.3; it derives the contradiction directly for a positive rational $x$ with $x^2 = 2$.

> **Theorem 2.6.** The set $E = \{ q \in \mathbb{Q} \mid q > 0,\ q^2 < 2 \}$ has no supremum in $\mathbb{Q}$. Consequently $\mathbb{Q}$ does not have the least upper bound property.

**Proof.** Suppose $x \in \mathbb{Q}$ and $x = \sup E$. By Theorem 2.5, $x > 0$ and $x^2 = 2$.

*Locating $x$.* If $x \le 1$, then $x^2 \le 1 < 2$ (multiply $x \le 1$ by $x > 0$ to get $x^2 \le x \le 1$). So $x > 1$. If $x \ge 2$, then $x^2 \ge 4 > 2$. So $1 < x < 2$.

*A set of denominators.* Since $x$ is a positive rational, $x = m/n$ with $m, n \in \mathbb{N}$, and then $nx = m \in \mathbb{N}$. So the set

$$
S = \{ k \in \mathbb{N} \mid kx \in \mathbb{N} \}
$$

is nonempty ($n \in S$). By well-ordering, $S$ has a least element $k_0$.

*A smaller element of $S$.* Put $k_1 = k_0 x - k_0$. This is an integer, as a difference of the natural numbers $k_0 x$ and $k_0$. It is positive because $k_1 = k_0(x - 1)$ with $x > 1$, so $k_1 \in \mathbb{N}$. It is smaller than $k_0$ because $x < 2$ gives $k_1 = k_0(x - 1) < k_0(2 - 1) = k_0$. Now use $x^2 = 2$:

$$
x k_1 = x(k_0 x - k_0) = k_0 x^2 - k_0 x = 2k_0 - k_0 x = k_0 - (k_0 x - k_0) = k_0 - k_1 .
$$

Since $k_0$ and $k_1$ are natural numbers with $k_1 < k_0$, the difference $k_0 - k_1$ is a natural number. So $x k_1 \in \mathbb{N}$, which means $k_1 \in S$. But $k_1 < k_0$, and $k_0$ was the least element of $S$. Contradiction.

Hence no rational $x$ is the supremum of $E$. Since $E$ is a nonempty subset of $\mathbb{Q}$ that is bounded above, $\mathbb{Q}$ fails the least upper bound property. ∎

The proof hides a neat idea. If $x = m/n$ were a square root of 2, then $k_0$ would be the smallest possible denominator for $x$, and the computation produces a strictly smaller denominator: $x = \frac{k_0 - k_1}{k_1}$. Rewriting a fraction with a smaller denominator forever is impossible in $\mathbb{N}$.

> **Worked example 2.7: where does $x^2 = 2$ get used?**
>
> Run the construction with a rational that is *not* a square root of 2, say $x = \tfrac75$ (with $1 < x < 2$, and $x^2 = \tfrac{49}{25} \ne 2$). The set $S = \{k \in \mathbb{N} \mid \tfrac{7k}{5} \in \mathbb{N}\}$ consists of the multiples of 5, so $k_0 = 5$. Then $k_1 = k_0 x - k_0 = 7 - 5 = 2$, a natural number below $k_0$, as the proof says. But $x k_1 = \tfrac{14}{5}$, not a natural number, so $k_1 \notin S$ and there is no contradiction. The identity $x k_1 = k_0 - k_1$ fails: $k_0 x^2 - k_0 x = 5 \cdot \tfrac{49}{25} - 7 = \tfrac{14}{5}$, whereas $k_0 - k_1 = 3$. The one place where $x^2 = 2$ enters, replacing $k_0 x^2$ by $2k_0$, is exactly the step that breaks.

### What the hole means

In the lecturer's summary, $\mathbb{Q}$ "has holes and $\mathbb{R}$ does not", and this slogan now has a precise meaning: the least upper bound property. The algebraic defect (no solution of $x^2 - 2 = 0$) shows up as an order defect (a bounded set with no least upper bound). The figure below contrasts the two pictures.

<!-- visual:f2-3 -->

> **Key idea: completeness**
>
> An ordered set has the least upper bound property if every nonempty set with an upper bound has a *least* upper bound in the set. $\mathbb{Q}$ fails it: the positive rationals with square below 2 are bounded above, yet for every rational candidate $x$ there is a better one, $x + h$ inside the set or $x - h$ above it. The real numbers are designed to have the property.

## 2.9 Fields: the rules of arithmetic

### The axioms

Lecture 4 begins by asking what it means to say that $\mathbb{Q}$ "is a field". A field is a set with an addition and a multiplication that obey the rules you have used since primary school. Rather than list every rule you know, we list a small number of them, the **axioms**, and derive the rest.

> **Definition 2.6 (field).** A set $F$ is a **field** if it has two operations, addition $x + y$ and multiplication $x \cdot y$ (also written $xy$), with the following properties.
>
> - (A1) If $x, y \in F$, then $x + y \in F$.
> - (A2) (commutativity) $x + y = y + x$ for all $x, y \in F$.
> - (A3) (associativity) $(x + y) + z = x + (y + z)$ for all $x, y, z \in F$.
> - (A4) There is an element $0 \in F$ with $0 + x = x$ for all $x \in F$.
> - (A5) For every $x \in F$ there is $y \in F$ with $x + y = 0$; we write $y = -x$.
> - (M1) If $x, y \in F$, then $xy \in F$.
> - (M2) (commutativity) $xy = yx$ for all $x, y \in F$.
> - (M3) (associativity) $(xy)z = x(yz)$ for all $x, y, z \in F$.
> - (M4) There is an element $1 \in F$, with $1 \ne 0$, such that $1x = x$ for all $x \in F$.
> - (M5) For every $x \in F$ with $x \ne 0$ there is $x^{-1} \in F$ with $x x^{-1} = 1$; we also write $x^{-1} = 1/x$.
> - (D) (distributivity) $x(y + z) = xy + xz$ for all $x, y, z \in F$.

Notation: $-x$ is the **additive inverse** of $x$, and $x^{-1}$ its **multiplicative inverse**. Subtraction and division are not new operations; they are abbreviations: $x - y$ means $x + (-y)$, and $x/y$ means $x y^{-1}$ for $y \ne 0$. The requirement $1 \ne 0$ in (M4) is in Lebl's version of the axioms; it rules out the one-element "field" $\{0\}$, in which $0 + 0 = 0 \cdot 0 = 0$ satisfies everything else.

The rules (A1) to (A5) involve only addition, (M1) to (M5) only multiplication, and (D) is the single rule linking the two. Many familiar facts, such as $0 \cdot x = 0$, are not on the list; we will prove them.

### Examples and non-examples

$\mathbb{Q}$ is a field with its usual operations. $\mathbb{R}$ will be one by Theorem 2.4. $\mathbb{Z}$ is not: there is no integer $x$ with $2x = 1$, so (M5) fails, and Lebl remarks that (M5) is the only axiom $\mathbb{Z}$ fails. $\mathbb{N}$ fails (A4) and (A5) as well.

More surprising are fields with finitely many elements. The course's examples are $\mathbb{Z}_2 = \{0, 1\}$ with $1 + 1 = 0$, and $\mathbb{Z}_3 = \{0, 1, 2\}$ with arithmetic **modulo 3**: add or multiply as integers and keep the remainder after division by 3. For instance, in $\mathbb{Z}_3$, $2 + 1 = 3 = 0$ and $2 \cdot 2 = 4 = 3 + 1 = 1$, so $2$ is its own multiplicative inverse. The lecturer adds that arithmetic modulo any prime $p$ gives a field (a **finite field**).

> **Worked example 2.8: solving equations in the five-element field**
>
> In $\mathbb{Z}_5 = \{0, 1, 2, 3, 4\}$ with arithmetic modulo 5, the multiplicative inverses are found from the multiplication table: $1 \cdot 1 = 1$, $2 \cdot 3 = 6 = 1$, $4 \cdot 4 = 16 = 1$. So $1^{-1} = 1$, $2^{-1} = 3$, $3^{-1} = 2$, $4^{-1} = 4$, and (M5) holds. The additive inverses are $-1 = 4$, $-2 = 3$, $-3 = 2$, $-4 = 1$.
>
> Solve $3x + 4 = 1$ using only the axioms. Add $-4 = 1$ to both sides: $3x = 1 + 1 = 2$. Multiply both sides by $3^{-1} = 2$: $x = 2 \cdot 2 = 4$. Check: $3 \cdot 4 + 4 = 16 = 1$ modulo 5. The procedure is the one you would use in $\mathbb{Q}$; only the arithmetic table differs.
>
> By contrast $\mathbb{Z}_4$ with arithmetic modulo 4 is not a field: $2 \cdot 0 = 0$, $2 \cdot 1 = 2$, $2 \cdot 2 = 0$, $2 \cdot 3 = 2$, so no element times 2 gives 1, and (M5) fails. The culprit is $2 \cdot 2 = 0$, which Proposition 2.4(e) below shows can never happen in a field.

### Consequences of the axioms

The lecturer's "blockbuster theorem" is that $0 \cdot x = 0$. It is worth proving slowly, because it shows how every manipulation must be justified by an axiom.

> **Proposition 2.4.** Let $F$ be a field and $x, y \in F$. Then
>
> (a) $0 \cdot x = 0$;
>
> (b) the element $0$ of (A4) and the additive inverse $-x$ are unique;
>
> (c) $(-1)x = -x$;
>
> (d) $(-x)(-y) = xy$; in particular $(-1)(-1) = 1$;
>
> (e) if $xy = 0$, then $x = 0$ or $y = 0$.

**Proof.** (a) The course writes this as one line, which we expand with the axioms named:

$$
\begin{aligned}
0 &= 0 \cdot x + \big(-(0 \cdot x)\big) && \text{(A5)}\\
&= (0 + 0) \cdot x + \big(-(0 \cdot x)\big) && \text{(A4): } 0 + 0 = 0\\
&= \big(0 \cdot x + 0 \cdot x\big) + \big(-(0 \cdot x)\big) && \text{(D), with (M2)}\\
&= 0 \cdot x + \big(0 \cdot x + (-(0 \cdot x))\big) && \text{(A3)}\\
&= 0 \cdot x + 0 = 0 \cdot x && \text{(A5), (A4), (A2)}.
\end{aligned}
$$

(b) If $0$ and $0'$ both satisfy (A4), then $0' = 0 + 0' = 0' + 0 = 0$, using (A4) for $0$, then (A2), then (A4) for $0'$. If $y$ and $y'$ both satisfy $x + y = 0 = x + y'$, then

$$
y = y + 0 = y + (x + y') = (y + x) + y' = 0 + y' = y'
$$

using (A4), (A2), the hypothesis, (A3), and the hypothesis again with (A2). So "the" additive inverse $-x$ is well defined.

(c) $x + (-1)x = 1x + (-1)x = (1 + (-1))x = 0 \cdot x = 0$ by (M4), (D) with (M2), (A5) and part (a). So $(-1)x$ is an additive inverse of $x$, and by uniqueness (b) it equals $-x$.

(d) First $-(-x) = x$, because $x$ is an additive inverse of $-x$ (by (A5) and (A2), $-x + x = 0$) and inverses are unique. Then, using (c), (M2) and (M3), $(-x)(-y) = (-1)x(-1)y = (-1)(-1)xy$, and $(-1)(-1) = -(-1) = 1$ by (c) applied to $x = -1$. So $(-x)(-y) = xy$.

(e) Suppose $xy = 0$ and $x \ne 0$. Multiply by $x^{-1}$: $y = 1y = (x^{-1}x)y = x^{-1}(xy) = x^{-1} \cdot 0 = 0$, using (M4), (M5) with (M2), (M3) and part (a). ∎

From now on, as the lecturer says, you may use the ordinary rules of algebra in any field without citing axioms: they can all be proved this way. He adds a personal remark that algebra deals with equalities while analysis deals with inequalities, which are much more subtle. Inequalities need the next definition.

## 2.10 Ordered fields: the rules of inequalities

### The definition

A field can be an ordered set as well, but the two structures should cooperate; an order that ignored the arithmetic would be useless. The lecturer phrases it as the algebraic structure and the order "cohabitating nicely".

> **Definition 2.7 (ordered field).** A field $F$ is an **ordered field** if it is also an ordered set with an order $<$ such that, for all $x, y, z \in F$,
>
> - (O1) if $x < y$, then $x + z < y + z$;
> - (O2) if $x > 0$ and $y > 0$, then $xy > 0$.
>
> If $x > 0$, $x$ is **positive**; if $x < 0$, **negative**; if $x \ge 0$, **nonnegative**; if $x \le 0$, **nonpositive**.

(O1) says you may add the same number to both sides of an inequality. (O2) says the product of positives is positive. $\mathbb{Q}$ with its usual order is an ordered field.

### Finite fields cannot be ordered

> **Worked example 2.9: $\mathbb{Z}_2$ is not an ordered field (Lecture 4)**
>
> An order on $\{0, 1\}$ must make exactly one of $0 < 1$ or $1 < 0$ true. Remember that "$<$" is any order, not necessarily the one the symbols suggest.
>
> - If $0 < 1$, add $1$ to both sides using (O1): $0 + 1 < 1 + 1$, that is $1 < 0$. Now both $0 < 1$ and $1 < 0$ hold, which comparability forbids.
> - If $1 < 0$, add $1$: $1 + 1 < 0 + 1$, that is $0 < 1$. Again both hold.
>
> Either way (O1) fails, so no order turns $\mathbb{Z}_2$ into an ordered field.

The lecturer observes that the same idea shows there are no finite ordered fields at all. Here is a proof.

> **Proposition 2.5.** Every ordered field $F$ is infinite. In fact the elements $1, 1 + 1, 1 + 1 + 1, \ldots$ are all different.

**Proof.** First, $1 > 0$. (This is Proposition 2.6(d) below, whose proof does not use the present result.) Write $n_F = 1 + 1 + \cdots + 1$ ($n$ terms). Adding $n_F$ to both sides of $0 < 1$ by (O1) gives $n_F < n_F + 1 = (n+1)_F$. So $1_F < 2_F < 3_F < \cdots$, and by transitivity $m_F < n_F$ whenever $m < n$. Comparability says $m_F < n_F$ excludes $m_F = n_F$. So the elements $n_F$ are distinct, one for each $n \in \mathbb{N}$, and $F$ is infinite. ∎

For $\mathbb{Z}_2$ the argument fails at once, since $1 + 1 = 0$. In $\mathbb{Z}_p$ it fails after $p$ steps, since $p_F = 0$. The complex numbers are another non-example (Lebl, Example 1.1.10): $\mathbb{C}$ is an infinite field, but in any ordered field squares of nonzero elements are positive and $-1 < 0$ (Proposition 2.6), while in $\mathbb{C}$ the square of $i$ is $-1$.

### The familiar rules of inequalities

The lecture notes prove two rules and point to Lebl's Proposition 1.1.8 for the others. Each proof uses only (O1), (O2) and the field rules.

> **Proposition 2.6.** Let $F$ be an ordered field and $x, y, z, w \in F$.
>
> (a) If $x > 0$, then $-x < 0$, and if $x < 0$, then $-x > 0$.
>
> (b) If $x > 0$ and $y < z$, then $xy < xz$.
>
> (c) If $x < 0$ and $y < z$, then $xy > xz$.
>
> (d) If $x \ne 0$, then $x^2 > 0$. In particular $1 > 0$.
>
> (e) If $0 < x < y$, then $0 < 1/y < 1/x$.
>
> (f) If $x > 0$ and $y < 0$, or $x < 0$ and $y > 0$, then $xy < 0$.
>
> (g) If $0 < x < y$, then $x^2 < y^2$.
>
> (h) If $x \le y$ and $z \le w$, then $x + z \le y + w$.

**Proof.** (a) If $x > 0$, add $-x$ to both sides of $0 < x$ by (O1): $-x < 0$. If $x < 0$, adding $-x$ gives $0 < -x$.

(b) From $y < z$, adding $-y$ gives $0 < z - y$. By (O2), $0 < x(z - y) = xz - xy$. Adding $xy$ gives $xy < xz$.

(c) This is Lebl's Exercise 1.1.1 and our Exercise 2.11.

(d) If $x > 0$, then $x^2 = x \cdot x > 0$ by (O2). If $x < 0$, then $-x > 0$ by (a), and $x^2 = (-x)(-x) > 0$ by Proposition 2.4(d) and (O2). Since $1 \ne 0$ and $1 = 1^2$, we get $1 > 0$.

(e) First $1/x \ne 0$, since $x \cdot (1/x) = 1 \ne 0$ while $x \cdot 0 = 0$. If $1/x < 0$, then $-1/x > 0$ and (O2) gives $x(-1/x) = -1 > 0$, contradicting $1 > 0$ (with (a)). So $1/x > 0$, and likewise $1/y > 0$, so $(1/x)(1/y) > 0$. Multiply $x < y$ by this positive number using (b): $\tfrac{1}{x}\tfrac{1}{y}x < \tfrac{1}{x}\tfrac{1}{y}y$, that is, $1/y < 1/x$.

(f) This is the course's Theorem 8. If $x > 0$ and $y < 0$, then $-y > 0$, so $-(xy) = x(-y) > 0$ by (O2) (using (c) and (d) of Proposition 2.4 to move the minus sign), and by (a), $xy < 0$. The other case is the same with the roles exchanged.

(g) and (h) are Exercise 2.11 and Exercise 2.12. ∎

The lecturer's practical advice: unless an exercise asks you to prove a simple inequality from the axioms, use the high-school inequality rules freely; they hold in every ordered field. The point of the axioms is not to make you re-derive them each time, but to make clear which properties of numbers analysis actually relies on.

A warning about (O2) going backwards: the product of two positives is positive, but a positive product does not force both factors to be positive. $(-2)(-3) = 6 > 0$. Lebl's Proposition 1.1.9 gives the correct converse: if $xy > 0$, then $x$ and $y$ are both positive or both negative.

## 2.11 Infima come for free

The least upper bound property speaks only of suprema. It is natural to ask, as the lecture notes do, whether there is a matching "greatest lower bound property": does every nonempty set that is bounded below have an infimum? In an ordered field *that has the least upper bound property* the answer is yes, and the reason is a reflection. (Without that property the answer is no: $\mathbb{Q}$ is an ordered field, and the set $\{q \in \mathbb{Q} \mid q > 0,\ q^2 > 2\}$ is bounded below but has no infimum in $\mathbb{Q}$, by the mirror image of Section 2.8.) Multiplying by $-1$ reverses inequalities, so it turns lower bounds into upper bounds and infima into suprema.

The figure below shows the idea on an example: a set $A$ bounded below, its mirror image $-A$, a lower bound $b$ of $A$ reflected to an upper bound $-b$ of $-A$, and the supremum of $-A$ reflected back to the infimum of $A$.

<!-- visual:f2-4 -->

> **Theorem 2.7 (greatest lower bound property).** Let $F$ be an ordered field with the least upper bound property. If $A \subset F$ is nonempty and bounded below, then $\inf A$ exists in $F$, and
>
> $\inf A = -\sup(-A), \quad \text{where } -A = \{-x \mid x \in A\}.$

**Proof.** Let $a$ be a lower bound of $A$: $a \le x$ for all $x \in A$. Multiplying by $-1$ reverses the inequality (Proposition 2.6(c)), so $-x \le -a$ for all $x \in A$. That is, $-a$ is an upper bound of $-A$. The set $-A$ is nonempty because $A$ is. By the least upper bound property, $c = \sup(-A)$ exists in $F$.

*$-c$ is a lower bound of $A$.* For every $x \in A$, $-x \in -A$, so $-x \le c$; reversing, $-c \le x$.

*$-c$ is the greatest lower bound.* Let $y$ be any lower bound of $A$. The argument of the first paragraph, with $y$ in place of $a$, shows that $-y$ is an upper bound of $-A$. Since $c$ is the *least* upper bound of $-A$, $c \le -y$; reversing, $y \le -c$.

So $-c$ satisfies both conditions of Definition 2.4, and $\inf A = -c = -\sup(-A)$. ∎

For example, if $A = \{x \in \mathbb{R} \mid 1 < x \le 3\}$, then $-A = \{x \mid -3 \le x < -1\}$, whose supremum is $-1$, so $\inf A = -(-1) = 1$. The proof shows exactly where the field structure enters: the negatives $-x$ must exist and must reverse inequalities. In a mere ordered set there is no "minus", and this argument cannot even be stated.

*Beyond the course:* the conclusion is nevertheless true in every ordered set with the least upper bound property, by a different argument. If $A$ is nonempty and bounded below, let $L$ be the set of all lower bounds of $A$. $L$ is nonempty (by assumption), and every element of $A$ is an upper bound of $L$, so $\alpha = \sup L$ exists. Every $x \in A$ is an upper bound of $L$, so $\alpha \le x$: $\alpha$ is a lower bound of $A$, i.e. $\alpha \in L$. And every lower bound $y$ of $A$ lies in $L$, so $y \le \alpha$. Hence $\alpha = \inf A$. The course's reflection proof is the one to remember for ordered fields, because the formula $\inf A = -\sup(-A)$ is useful in computations.

## 2.12 The real numbers

### The characterisation

We can now read Theorem 2.4 word by word. Here it is in the form of the Lecture 4 notes.

> **Theorem 2.8 (characterisation of $\mathbb{R}$).** There exists a "unique" ordered field $\mathbb{R}$ such that $\mathbb{Q} \subset \mathbb{R}$ and $\mathbb{R}$ has the least upper bound property.

Each part means something definite.

- **Ordered field**: the eleven field axioms and the order axioms (O1), (O2) hold, so all of algebra and all of the high-school inequality rules are available.
- **Containing $\mathbb{Q}$**: the rationals sit inside $\mathbb{R}$ with their usual arithmetic and order.
- **Least upper bound property**: every nonempty subset of $\mathbb{R}$ that is bounded above has a supremum in $\mathbb{R}$. By Theorem 2.7, every nonempty subset bounded below has an infimum.
- **"Unique"**: the quotation marks are the lecture notes' own. Any two such fields are the same up to renaming their elements, in a way that respects addition, multiplication and order; mathematicians say **unique up to isomorphism**. The lecturer's gloss: what you call apples, I call *manzanas*.

The course does not prove existence. It mentions the two standard constructions: by **Dedekind cuts**, or as equivalence classes of **Cauchy sequences** of rationals (Cauchy sequences appear later in the course). *Beyond the course:* in the first construction, a real number literally *is* a hole-or-point of $\mathbb{Q}$: one defines a "cut" as a set of rationals such as $\{q \in \mathbb{Q} \mid q < 0 \text{ or } q^2 < 2\}$, everything to the left of a spot on the line, and checks that the collection of all cuts is an ordered field with the least upper bound property. You will not need the construction in this course; everything is derived from the properties in Theorem 2.8.

This has a practical consequence for how you work from now on. Whenever you want to prove something about real numbers, the only tools are: the field axioms and their consequences, the ordered field rules, the fact that $\mathbb{Q} \subset \mathbb{R}$, and the least upper bound property. Anything that "feels true" about the number line must ultimately come from these.

### Where $\mathbb{Q}$ failed, $\mathbb{R}$ succeeds

The first consequence of completeness is the existence of $\sqrt 2$, which is the lecturer's closing theme of Lecture 4: where $\mathbb{Q}$ failed, $\mathbb{R}$ succeeds.

> **Theorem 2.9.** There is exactly one $r \in \mathbb{R}$ with $r > 0$ and $r^2 = 2$. It is denoted $\sqrt 2$, and $\sqrt 2 \notin \mathbb{Q}$.

**Proof.** *Existence.* Let $\tilde E = \{ x \in \mathbb{R} \mid x > 0 \text{ and } x^2 < 2\}$. It is nonempty ($1 \in \tilde E$) and bounded above by $2$ (if $x \ge 2$ then $x^2 \ge 4$). By the least upper bound property of $\mathbb{R}$, $r = \sup \tilde E$ exists in $\mathbb{R}$. Now repeat the proof of Theorem 2.5 word for word with $\mathbb{R}$ in place of $\mathbb{Q}$: $r \ge 1 > 0$; if $r^2 < 2$, the number $h = \min\{\tfrac12, \tfrac{2 - r^2}{2(2r+1)}\}$ gives $r + h \in \tilde E$, contradicting that $r$ is an upper bound; if $r^2 > 2$, the number $h = \tfrac{r^2 - 2}{2r}$ makes $r - h$ a smaller upper bound. That proof used only field and order rules, which hold in $\mathbb{R}$. So $r^2 = 2$.

*Uniqueness.* Suppose also $\tilde r > 0$ and $\tilde r^2 = 2$. Then

$$
0 = r^2 - \tilde r^2 = (r + \tilde r)(r - \tilde r).
$$

Since $r + \tilde r > 0$, in particular $r + \tilde r \ne 0$, Proposition 2.4(e) gives $r - \tilde r = 0$, so $r = \tilde r$.

*Irrationality.* By Proposition 2.3 (or Theorem 2.6), no rational number has square 2. ∎

Compare Theorem 2.5 and Theorem 2.9. The calculation is identical. What changed is the conclusion we may draw. In $\mathbb{Q}$ the calculation says "a supremum would have to square to 2, and there is no such rational, so there is no supremum". In $\mathbb{R}$ the least upper bound property guarantees the supremum exists, so the same calculation says "the supremum squares to 2". The existence of $\sqrt 2$ comes, in the lecturer's words, not from an algebraic property of $\mathbb{R}$ but from a property of its order.

The set $\mathbb{R} \setminus \mathbb{Q}$ is called the set of **irrational numbers**. We now know it is nonempty. Chapter 3 shows it is much larger than $\mathbb{Q}$.

## 2.13 How to write a supremum proof: the cube root of 2

### The recipe

Recitation 2 opens with advice on proofs about suprema and infima, using Problem 7 of Assignment 2 as the example. Such proofs usually ask you to show that a supremum exists and then that it has some property. They have a fixed shape.

1. **Existence.** Show the set is nonempty and bounded above. Then the least upper bound property of $\mathbb{R}$ hands you the supremum; give it a name, say $r$.
2. **Identification.** To show $r$ has a property such as $r^3 = 2$, prove two inequalities, $r^3 \ge 2$ and $r^3 \le 2$, each by contradiction.
3. **Each contradiction** is produced by an explicit small step $h > 0$. If $r$ is too small, $r + h$ is still in the set, so $r$ was not an upper bound. If $r$ is too big, $r - h$ is still an upper bound, so $r$ was not the least one.

The only creative part is finding $h$, and this is done in scratch work that does not appear in the final proof. We now carry out the whole process for Assignment 2, Problem 7, which asks you to prove that the set $\{x \in \mathbb{R} \mid x > 0,\ x^3 < 2\}$ is bounded above and that its supremum $r$ satisfies $r > 0$ and $r^3 = 2$. (The assignment's hint is to adapt the proof for $\sqrt 2$.)

### Scratch work: finding the steps

*Too small.* Suppose $r^3 < 2$. We want $h > 0$ with $(r + h)^3 < 2$. Expand:

$$
(r + h)^3 = r^3 + 3r^2 h + 3r h^2 + h^3 = r^3 + h\,(3r^2 + 3rh + h^2).
$$

We need $h(3r^2 + 3rh + h^2) < 2 - r^3$. The $h$'s inside the bracket are a nuisance, so restrict to $h < 1$: then $3rh < 3r$ and $h^2 < 1$, and the bracket is less than $3r^2 + 3r + 1$. It therefore suffices to have $h(3r^2 + 3r + 1) \le \tfrac{2 - r^3}{2}$, using half of the available room so that the final inequality is strict. That suggests

$$
h = \min\left\{ \frac12,\ \frac{2 - r^3}{2(3r^2 + 3r + 1)} \right\}.
$$

*Too big.* Suppose $r^3 > 2$. We want $h > 0$ with $(r - h)^3 > 2$ and $r - h > 0$. Expand, grouping as Recitation 2 does:

$$
(r - h)^3 = r^3 - 3r^2 h + 3r h^2 - h^3 = r^3 - 3r^2 h + h^2 (3r - h).
$$

If $0 < h < 3r$, the last term is positive, so $(r - h)^3 > r^3 - 3r^2 h$. The recitation's observation is that it is then enough to have $r^3 - 3r^2 h \ge 2$. Choosing equality gives

$$
h = \frac{r^3 - 2}{3r^2}.
$$

We must still check $h < 3r$ and $r - h > 0$; both follow from $h < r/3$, since $h = \frac{r^3 - 2}{3r^2} < \frac{r^3}{3r^2} = \frac{r}{3}$.

### The proof as it should be written

> **Theorem 2.10 (cube root of 2; Assignment 2, Problem 7).** Let $E = \{ x \in \mathbb{R} \mid x > 0,\ x^3 < 2 \}$. Then $E$ is nonempty and bounded above, and $r = \sup E$ satisfies $r > 0$ and $r^3 = 2$. Moreover $r$ is the only positive real number whose cube is 2.

We use one inequality fact: if $0 < x < y$, then $x^3 < y^3$. (Multiply $x < y$ by $x^2 > 0$ and by $y^2 > 0$ and by $xy > 0$, using Proposition 2.6(b): $x^3 < x^2 y < x y^2 < y^3$.)

**Proof.** *Existence of $r$.* $1 \in E$ since $1^3 = 1 < 2$. If $x \ge 2$, then $x^3 \ge 8 > 2$, so $x \notin E$; hence every element of $E$ is less than 2, and 2 is an upper bound. By the least upper bound property, $r = \sup E$ exists. As $1 \in E$, $r \ge 1 > 0$.

*$r^3 \ge 2$.* Suppose $r^3 < 2$. Let $h = \min\{\tfrac12,\ \tfrac{2 - r^3}{2(3r^2 + 3r + 1)}\}$; then $0 < h < 1$. Since $3rh < 3r$ and $h^2 < 1$,

$$
\begin{aligned}
(r + h)^3 &= r^3 + h\,(3r^2 + 3rh + h^2) \\
&< r^3 + h\,(3r^2 + 3r + 1) \\
&\le r^3 + \frac{2 - r^3}{2} = \frac{r^3 + 2}{2} < 2 .
\end{aligned}
$$

So $r + h \in E$ and $r + h > r$, contradicting that $r$ is an upper bound of $E$.

*$r^3 \le 2$.* Suppose $r^3 > 2$. Let $h = \tfrac{r^3 - 2}{3r^2} > 0$. As computed above, $h < r/3$, so $r - h > 0$ and $3r - h > 0$. Then

$$
(r - h)^3 = r^3 - 3r^2 h + h^2(3r - h) > r^3 - 3r^2 h = r^3 - (r^3 - 2) = 2 .
$$

Let $x \in E$. If $x \ge r - h$, then $x^3 \ge (r - h)^3 > 2$ (by the cube inequality, as $0 < r - h \le x$), contradicting $x^3 < 2$. So $x < r - h$ for every $x \in E$: $r - h$ is an upper bound of $E$ smaller than $r$. This contradicts that $r$ is the least upper bound.

Hence $r^3 = 2$.

*Uniqueness.* If $s > 0$ and $s^3 = 2$, then $0 = s^3 - r^3 = (s - r)(s^2 + sr + r^2)$, and $s^2 + sr + r^2 > 0$; so $s = r$. ∎

The number $r$ is written $\sqrt[3]{2}$. Lebl notes that the same technique proves that for every $x > 0$ and every $n \in \mathbb{N}$ there is a unique positive real $r$ with $r^n = x$, written $x^{1/n}$. We will use this fact (it also follows more quickly from the intermediate value theorem of Chapter 8, applied to $t \mapsto t^n$).

> **Worked example 2.10: the steps of Theorem 2.10 with numbers**
>
> *A candidate that is too small:* $r = 1.25$. Then $r^3 = 1.953125 < 2$, $3r^2 + 3r + 1 = 4.6875 + 3.75 + 1 = 9.4375$, and
>
> $h = \min\{0.5,\ 0.046875 / 18.875\} \approx 0.0024834 .$
>
> So $r + h \approx 1.2524834$ and $(r + h)^3 \approx 1.9648$, which is below 2 (and below the proof's bound $\tfrac{r^3 + 2}{2} = 1.9765625$). So $1.25$ is not an upper bound of $E$.
>
> *A candidate that is too big:* $r = 1.3$. Then $r^3 = 2.197 > 2$ and $h = 0.197 / 5.07 \approx 0.0388560$, below $r/3 \approx 0.4333$. So $r - h \approx 1.2611440$ and $(r - h)^3 \approx 2.00583 > 2$. So $1.2611440$ is a smaller upper bound than $1.3$.
>
> The true value is $\sqrt[3]{2} = 1.259921\ldots$, between the two refined candidates $1.2525$ and $1.2611$. Switch the interactive i2-2 to cubes to try other candidates.

### Beyond the course: why a piano is never perfectly in tune

Lebl's footnote to the irrationality of $\sqrt 2$ mentions that roots of 2 being irrational means no piano can be tuned perfectly in all keys. The cube root of 2 shows why. A modern piano divides the octave (frequency ratio 2) into 12 equal steps, so a step has ratio $2^{1/12}$ and the major third, four steps, has ratio $2^{4/12} = \sqrt[3]{2} \approx 1.259921$. The acoustically pure major third has ratio $\tfrac54 = 1.25$. These can never agree, because $\sqrt[3]{2}$ is irrational. (If $\left(\tfrac{m}{n}\right)^3 = 2$ in lowest terms, then $m^3 = 2n^3$ forces $m$ even, $m = 2k$, then $n^3 = 4k^3$ forces $n$ even: contradiction.) Equal temperament accepts a third that is sharp by a factor $\sqrt[3]{2}/1.25 \approx 1.00794$, about 0.8 percent, in exchange for sounding equally good in every key.

## 2.14 Suprema and arithmetic

### Sums and multiples of sets

Suprema interact well with addition and multiplication. For sets $A, B \subset \mathbb{R}$ and a number $x \in \mathbb{R}$, define

$$
x + A = \{x + a \mid a \in A\}, \qquad xA = \{xa \mid a \in A\},
$$

$$
A + B = \{a + b \mid a \in A,\ b \in B\}, \qquad AB = \{ab \mid a \in A,\ b \in B\}.
$$

For example, if $A = \{1, 2, 3\}$ and $B = \{0, 10\}$, then $5 + A = \{6, 7, 8\}$, $-2A = \{-2, -4, -6\}$, $A + B = \{1, 2, 3, 11, 12, 13\}$ and $AB = \{0, 10, 20, 30\}$.

> **Proposition 2.7 (Lebl, Proposition 1.2.6).** Let $A \subset \mathbb{R}$ be nonempty and $x \in \mathbb{R}$.
>
> (a) If $A$ is bounded above, then $\sup(x + A) = x + \sup A$.
>
> (b) If $x > 0$ and $A$ is bounded above, then $\sup(xA) = x \sup A$.
>
> (c) If $x < 0$ and $A$ is bounded below, then $\sup(xA) = x \inf A$.

**Proof.** (a) Let $s = \sup A$. For each $a \in A$, $a \le s$, so $x + a \le x + s$: thus $x + s$ is an upper bound of $x + A$, and $x + A$ (nonempty) has a supremum with $\sup(x + A) \le x + s$. Conversely, put $t = \sup(x + A)$. For each $a \in A$, $x + a \le t$, so $a \le t - x$: thus $t - x$ is an upper bound of $A$, and $s \le t - x$, i.e. $x + s \le t$. The two inequalities give $t = x + s$.

(b) For $a \in A$, $a \le s$ and $x > 0$ give $xa \le xs$, so $\sup(xA) \le xs$. Conversely, with $t = \sup(xA)$: for $a \in A$, $xa \le t$, and multiplying by $1/x > 0$ gives $a \le t/x$, so $s \le t/x$ and $xs \le t$.

(c) The set $A$ is nonempty and bounded below, so $i = \inf A$ exists by Theorem 2.7. For $a \in A$, $a \ge i$; multiplying by $x < 0$ reverses it: $xa \le xi$. So $xi$ is an upper bound of $xA$ and $\sup(xA) \le xi$. Conversely, with $t = \sup(xA)$: $xa \le t$ for all $a$, and multiplying by $1/x < 0$ gives $a \ge t/x$, so $t/x$ is a lower bound of $A$ and $t/x \le i$; multiplying by $x < 0$ reverses this: $t \ge xi$. ∎

Part (c) says multiplying by a negative number exchanges suprema and infima, just as it reverses inequalities. Theorem 2.7 is the special case $x = -1$.

The proofs share a pattern worth learning. To show $\sup X = \sup Y + (\text{something})$, first show the right side is an upper bound of $X$ (giving $\le$); then turn the inequality around, showing that $\sup X$ minus the something is an upper bound of $Y$ (giving $\ge$). No "epsilons" are needed. (Chapter 3 develops an equivalent characterisation of the supremum with a small positive $\varepsilon$, which is often more convenient.)

### Comparing two sets, and the trap of strict inequalities

> **Proposition 2.8 (Lebl, Proposition 1.2.7).** Let $A, B \subset \mathbb{R}$ be nonempty and suppose $a \le b$ whenever $a \in A$ and $b \in B$. Then $A$ is bounded above, $B$ is bounded below, and $\sup A \le \inf B$.

**Proof.** Each $b \in B$ is an upper bound of $A$, so $\sup A$ exists and $\sup A \le b$ for all $b \in B$. So $\sup A$ is a lower bound of $B$, hence $B$ is bounded below and $\sup A \le \inf B$. ∎

Here "applying sup twice" is the whole proof. Lebl stresses a subtle point: strict inequalities do not survive. If $a < b$ for all $a \in A$ and $b \in B$, we still only get $\sup A \le \inf B$. Example: $A = \{x \in \mathbb{R} \mid x < 0\}$ and $B = \{x \in \mathbb{R} \mid 0 \le x \le 1\}$. Every element of $A$ is strictly below every element of $B$, but $\sup A = 0 = \inf B$. ($0$ is an upper bound of $A$; any $c < 0$ is beaten by $c/2 \in A$, since $c < c/2 < 0$. And $\inf B = \min B = 0$.)

### The supremum of a sum set

> **Theorem 2.11 (Lebl, Exercise 1.2.9; Assignment 2, Problem 6).** If $A, B \subset \mathbb{R}$ are nonempty and bounded above, then $A + B$ is bounded above and
>
> $\sup(A + B) = \sup A + \sup B .$

**Proof.** Write $\alpha = \sup A$, $\beta = \sup B$.

*$\le$:* for $a \in A$, $b \in B$, we have $a \le \alpha$ and $b \le \beta$, so $a + b \le \alpha + \beta$ (Proposition 2.6(h)). So $A + B$ (nonempty) is bounded above by $\alpha + \beta$, its supremum $\gamma = \sup(A + B)$ exists, and $\gamma \le \alpha + \beta$.

*$\ge$:* fix $b \in B$. For every $a \in A$, $a + b \in A + B$, so $a + b \le \gamma$, i.e. $a \le \gamma - b$. So $\gamma - b$ is an upper bound of $A$ and $\alpha \le \gamma - b$, i.e. $b \le \gamma - \alpha$. This holds for every $b \in B$, so $\gamma - \alpha$ is an upper bound of $B$ and $\beta \le \gamma - \alpha$. Rearranged, $\alpha + \beta \le \gamma$. ∎

The second half uses the trick of Recitation 1: *fix one variable, take the supremum over the other, then release the first.*

> **Worked example 2.11: a sum set**
>
> Let $A = \{x \in \mathbb{R} \mid 0 < x < 1\}$ and $B = \{x \in \mathbb{R} \mid -3 \le x < 2\}$. Then $\sup A = 1$ and $\sup B = 2$ (each by the midpoint argument of Worked example 2.5(b)), so $\sup(A + B) = 3$. Sanity check with elements: $0.9 + 1.9 = 2.8$ and $0.99 + 1.99 = 2.98$ are in $A + B$ and creep up towards 3, while no sum can reach 3, since $a < 1$ and $b < 2$ give $a + b < 3$. For infima, Theorem 2.7 together with Exercise 2.15 gives $\inf(A + B) = 0 + (-3) = -3$, which is not attained because $a > 0$.

### The supremum of a product set

> **Theorem 2.12 (Lebl, Exercise 1.2.10; Recitation 1).** If $A, B \subset \mathbb{R}$ are nonempty, bounded above, and contain only positive numbers, then $AB$ is bounded above and
>
> $\sup(AB) = \sup A \cdot \sup B .$

**Proof** (following Recitation 1). Write $\alpha = \sup A$, $\beta = \sup B$; both are positive since $A$ and $B$ contain positive numbers.

*Step 1: existence and $\le$.* For $a \in A$, $b \in B$ we have $0 < a \le \alpha$ and $0 < b \le \beta$. Then $ab \le \alpha b \le \alpha \beta$ (multiply $a \le \alpha$ by $b > 0$, then $b \le \beta$ by $\alpha > 0$). So $AB$ is bounded above by $\alpha\beta$; let $\gamma = \sup(AB)$, so $\gamma \le \alpha\beta$. Recitation 1 notes that establishing existence is almost always the first step in a problem like this.

*Step 2: $\ge$.* Fix $b \in B$, so $b > 0$. For every $a \in A$, $ab \le \gamma$, so $a \le \gamma/b$. Thus $\gamma/b$ is an upper bound of $A$ and $\alpha \le \gamma/b$, which gives $b \le \gamma/\alpha$ (here we use $\alpha > 0$, which holds because $A$ is nonempty and positive). This holds for all $b \in B$, so $\beta \le \gamma/\alpha$, i.e. $\alpha\beta \le \gamma$. ∎

> **Warning: signs matter**
>
> Theorem 2.12 fails without positivity. Take $A = B = \{-2, -1\}$. Then $AB = \{4, 2, 1\}$, so $\sup(AB) = 4$, while $\sup A \cdot \sup B = (-1)(-1) = 1$. The step "multiply $a \le \alpha$ by $b$" is only legal for $b > 0$. Recitation 1 leaves the case of nonnegative sets (allowing 0) as an exercise; it is our Exercise 2.16.

For instance, with $A = \{x \mid 0 < x \le 2\}$ and $B = \{x \mid 1 \le x < 3\}$, Theorem 2.12 gives $\sup(AB) = 2 \cdot 3 = 6$; the element $2 \cdot 2.9 = 5.8$ of $AB$ is close, and no product reaches 6.

## 2.15 Exercises

1. **(Computation)** (a) How many subsets of $\{1, 2, 3, 4\}$ have exactly $k$ elements, for $k = 0, 1, 2, 3, 4$? Check that the total is $2^4$. (b) Let $g : \{1, 2, 3\} \to \mathcal{P}(\{1, 2, 3\})$ be given by $g(1) = \{2, 3\}$, $g(2) = \{2\}$, $g(3) = \{1, 2\}$. Compute the diagonal set $B = \{x \mid x \notin g(x)\}$, verify that $B$ is not a value of $g$, and count how many subsets $g$ misses.
2. **(Concept)** Run the proof of Cantor's theorem for $A = \varnothing$ and for $A = \{1\}$. For $A = \{1\}$, list both functions $g : A \to \mathcal{P}(A)$ and compute the diagonal set for each. What does the theorem say for $A = \varnothing$, and why is there no function $\varnothing \to \mathcal{P}(\varnothing)$ that is surjective?
3. **(Proof)** For each list $S_1, S_2, \ldots$ of subsets of $\mathbb{N}$, find the diagonal set $B = \{n \mid n \notin S_n\}$ and explain directly why it is not on the list: (a) $S_n$ = the multiples of $n$; (b) $S_n = \{k \in \mathbb{N} \mid k > n\}$; (c) $S_n = \{1, 2, \ldots, n\}$.
4. **(Proof)** (a) Show that $\lvert \mathbb{N} \rvert < \lvert \mathcal{P}(\mathcal{P}(\mathbb{N})) \rvert$. (b) *Beyond the course.* Suppose there were a set $U$ whose elements are all sets, every set being an element of $U$. Use Cantor's theorem to derive a contradiction.
5. **(Proof)** (Adapted from Lebl, Exercise 1.1.5, assigned in Assignment 2.) Let $S$ be an ordered set, $A \subset S$, and suppose $b$ is an upper bound of $A$ with $b \in A$. Prove $b = \sup A$. Use this to find $\sup E$ and $\inf E$ for $E = \{q \in \mathbb{Q} \mid q^2 \le 9\}$ in $\mathbb{Q}$.
6. **(Proof)** (Lebl, Exercise 1.1.2, assigned in Assignment 2.) Let $S$ be an ordered set and $A \subset S$ a nonempty finite set. Prove by induction on the number of elements that $A$ has a maximum and a minimum (so $\sup A$ and $\inf A$ exist and lie in $A$).
7. **(Computation)** Find the supremum and infimum, with proof, and say whether they belong to the set: (a) $E_1 = \{(-1)^n (1 + \tfrac{1}{n}) \mid n \in \mathbb{N}\} \subset \mathbb{R}$; (b) $E_2 = \{x \in \mathbb{Q} \mid 0 < x < \tfrac12\} \subset \mathbb{Q}$.
8. **(Proof)** Give $\mathbb{Q} \times \mathbb{Q}$ the dictionary order of Worked example 2.4(c). Let $E = \{(0, t) \mid t \in \mathbb{Q}\}$. Show that $E$ is bounded above, find all its upper bounds, and prove that $E$ has no supremum. Conclude that $\mathbb{Q} \times \mathbb{Q}$ with this order does not have the least upper bound property.
9. **(Computation)** In $\mathbb{Z}_7$ (arithmetic modulo 7): (a) find the multiplicative inverse of each nonzero element; (b) solve $4x + 5 = 2$; (c) find all $x$ with $x^2 = 2$. (d) Explain, using Proposition 2.4(e), why $\mathbb{Z}_6$ (arithmetic modulo 6) is not a field.
10. **(Proof)** In a field $F$, prove from the axioms and Proposition 2.4: (a) if $x + z = y + z$, then $x = y$; (b) $-(x + y) = (-x) + (-y)$; (c) if $x \ne 0$ and $y \ne 0$, then $xy \ne 0$ and $(xy)^{-1} = x^{-1} y^{-1}$.
11. **(Proof)** (Lebl, Exercises 1.1.1 and 1.1.3; the first is assigned in Assignment 2.) Let $F$ be an ordered field. Prove: (a) if $x < 0$ and $y < z$, then $xy > xz$; (b) if $0 < x < y$, then $x^2 < y^2$.
12. **(Proof)** (Adapted from Lebl, Exercises 1.1.11 and 1.1.8.) Let $F$ be an ordered field. (a) Prove that $x \le y$ and $z \le w$ imply $x + z \le y + w$, and that $x < y$ and $z \le w$ imply $x + z < y + w$. (b) Show directly that no order makes $\mathbb{Z}_3$ an ordered field.
13. **(Proof)** (Lebl, Exercise 1.2.7, assigned in Assignment 2.) Prove the arithmetic–geometric mean inequality for two positive reals: $\sqrt{xy} \le \tfrac{x + y}{2}$, with equality if and only if $x = y$. (You may use that every positive real has a unique positive square root.) Check it for $x = 4$, $y = 9$ and for $x = 2$, $y = 8$.
14. **(Proof)** Prove that there is a positive real $r$ with $r^2 = 5$, by showing that $E = \{x \in \mathbb{R} \mid x > 0,\ x^2 < 5\}$ is nonempty and bounded above and that $r = \sup E$ satisfies $r^2 = 5$. Give explicit steps $h$. Then evaluate your steps for the candidates $2.2$ and $2.3$.
15. **(Proof)** (Lebl, Exercise 1.2.9, assigned in Assignment 2.) Let $A, B \subset \mathbb{R}$ be nonempty and bounded. Show that $A + B$ is bounded and $\inf(A + B) = \inf A + \inf B$. (The supremum half is Theorem 2.11.) Check both formulas for $A = \{x \mid 2 < x \le 5\}$ and $B = \{-1, 4\}$.
16. **(Proof)** (Recitation 1, the exercise left to the student.) Let $A, B \subset \mathbb{R}$ be nonempty, bounded, and contain only nonnegative numbers. Prove $\sup(AB) = \sup A \cdot \sup B$. Then compute $\sup(AB)$ and $\sup A \cdot \sup B$ for $A = \{-1, 2\}$, $B = \{-3, 1\}$.
17. **(Application)** *Beyond the course.* The Babylonian method for $\sqrt 2$ replaces a guess $x > 0$ by $N(x) = \tfrac{x^2 + 2}{2x}$, which is exactly the number $x - h$ of Step 2 in Theorem 2.5. (a) Prove $N(x)^2 - 2 = \tfrac{(x^2 - 2)^2}{4x^2}$. (b) Deduce that if $x^2 > 2$, then $N(x)$ is an upper bound of $\{q > 0 \mid q^2 < 2\}$ with $\sqrt 2 < N(x) < x$. (c) Starting from $x_0 = \tfrac32$, compute $x_1, x_2, x_3$ as fractions and the errors $x_k^2 - 2$. Roughly how many correct decimal digits does each step add?
18. **(Proof)** (Lebl, Exercise 1.1.6, assigned in Assignment 2.) Let $S$ be an ordered set and $A \subset S$ nonempty and bounded above. Suppose $\sup A$ exists and $\sup A \notin A$. Show that $A$ contains a countably infinite subset. Illustrate the construction with $A = \{q \in \mathbb{Q} \mid 0 \le q < 1\}$ starting from $a_1 = 0$.

### Solutions

> **Solution 2.1**
>
> (a) Choosing a $k$-element subset of a 4-element set: $k = 0$: only $\varnothing$, 1 subset. $k = 1$: $\{1\}, \{2\}, \{3\}, \{4\}$, 4 subsets. $k = 2$: $\{1,2\}, \{1,3\}, \{1,4\}, \{2,3\}, \{2,4\}, \{3,4\}$, 6 subsets. $k = 3$: the complements of the four singletons, 4 subsets. $k = 4$: the whole set, 1 subset. Total $1 + 4 + 6 + 4 + 1 = 16 = 2^4$.
>
> (b) Diagonal questions: is $1 \in g(1) = \{2, 3\}$? No, so $1 \in B$. Is $2 \in g(2) = \{2\}$? Yes, so $2 \notin B$. Is $3 \in g(3) = \{1, 2\}$? No, so $3 \in B$. Hence $B = \{1, 3\}$. Compare: $B \ne g(1)$ because they disagree about 1 ($1 \in B$, $1 \notin g(1)$); $B \ne g(2)$ because they disagree about 2; $B \ne g(3)$ because they disagree about 3. The power set has $2^3 = 8$ elements and $g$ has 3 distinct values, so $g$ misses $8 - 3 = 5$ subsets: $\varnothing$, $\{1\}$, $\{3\}$, $\{1, 3\}$, $\{1, 2, 3\}$. The diagonal set $\{1, 3\}$ is one of them.

> **Solution 2.2**
>
> For $A = \{1\}$, $\mathcal{P}(A) = \{\varnothing, \{1\}\}$ and there are two functions. If $g(1) = \varnothing$, then $1 \notin g(1)$, so $B = \{1\}$, which is not $g(1)$. If $g(1) = \{1\}$, then $1 \in g(1)$, so $B = \varnothing$, which is not $g(1)$. In both cases the diagonal set is exactly the subset the function misses, as the theorem predicts ($1 < 2$).
>
> For $A = \varnothing$: $\mathcal{P}(\varnothing) = \{\varnothing\}$ has one element and the theorem says $0 < 1$. There is exactly one function $\varnothing \to \{\varnothing\}$ (the empty function, with no values), and it is injective vacuously, giving $\lvert \varnothing \rvert \le \lvert \mathcal{P}(\varnothing) \rvert$. It is not surjective because the element $\varnothing$ of the codomain is not a value. The diagonal set is $B = \{x \in \varnothing \mid \ldots\} = \varnothing$, which is indeed the missed element. In the proof by contradiction, the step "there is $b$ with $g(b) = B$" already fails, since there is no $b$ at all.

> **Solution 2.3**
>
> (a) $n$ is a multiple of $n$, so $n \in S_n$ for every $n$ and $B = \varnothing$. $B$ is not on the list because every $S_n$ contains $n$, while $B$ contains nothing.
>
> (b) $n \notin S_n$ for every $n$ (since $n \not> n$), so $B = \mathbb{N}$. Not on the list: $S_n$ omits $n$, while $B$ contains $n$.
>
> (c) $n \in \{1, \ldots, n\}$, so again $B = \varnothing$. Not on the list: $S_n$ contains $n$, $B$ does not. (Lists (a) and (c) have the same diagonal set; the diagonal set only depends on the diagonal entries.) In each case $B$ differs from $S_n$ precisely at the element $n$, which is the diagonal argument.

> **Solution 2.4**
>
> (a) Cantor's theorem gives $\lvert \mathbb{N} \rvert < \lvert \mathcal{P}(\mathbb{N}) \rvert$ (with $A = \mathbb{N}$) and $\lvert \mathcal{P}(\mathbb{N}) \rvert < \lvert \mathcal{P}(\mathcal{P}(\mathbb{N})) \rvert$ (with $A = \mathcal{P}(\mathbb{N})$). By transitivity, Theorem 2.3, $\lvert \mathbb{N} \rvert < \lvert \mathcal{P}(\mathcal{P}(\mathbb{N})) \rvert$.
>
> (b) Every subset of $U$ is a set, so it is an element of $U$: $\mathcal{P}(U) \subset U$. The inclusion map $\iota : \mathcal{P}(U) \to U$, $\iota(X) = X$, is injective, so $\lvert \mathcal{P}(U) \rvert \le \lvert U \rvert$. Cantor gives $\lvert U \rvert \le \lvert \mathcal{P}(U) \rvert$ as well, so by Cantor–Schröder–Bernstein $\lvert U \rvert = \lvert \mathcal{P}(U) \rvert$, contradicting $\lvert U \rvert < \lvert \mathcal{P}(U) \rvert$. So there is no "set of all sets". (This is the starting point of Russell's paradox in the foundations of mathematics.)

> **Solution 2.5**
>
> Condition (A) of Definition 2.4 holds because $b$ is an upper bound. For (B), let $c$ be any upper bound of $A$. Since $b \in A$, $b \le c$. So $b$ is the least upper bound: $b = \sup A$.
>
> For $E = \{q \in \mathbb{Q} \mid q^2 \le 9\}$: if $q > 3$, then $q^2 > 9$ (by $0 < 3 < q$ and Proposition 2.6(g)), so every $q \in E$ satisfies $q \le 3$: 3 is an upper bound. And $3 \in E$ since $3^2 = 9 \le 9$. By the first part, $\sup E = 3 = \max E$. Similarly, if $q < -3$, then $-q > 3$ and $q^2 = (-q)^2 > 9$, so $-3$ is a lower bound, and $-3 \in E$; the mirror-image argument (swap all inequalities) gives $\inf E = -3 = \min E$.

> **Solution 2.6**
>
> Induction on $n = \lvert A \rvert \ge 1$. *Base case* $n = 1$: $A = \{a\}$, and $a$ is both the largest and smallest element. *Step:* assume every $n$-element subset of $S$ has a maximum and minimum, and let $A$ have $n + 1$ elements. Pick $a \in A$ and let $A' = A \setminus \{a\}$, a nonempty set with $n$ elements. By hypothesis $A'$ has a maximum $m'$. By comparability, either $a \le m'$ or $m' < a$. If $a \le m'$, then $m'$ is $\ge$ every element of $A' \cup \{a\} = A$, and $m' \in A$, so $m' = \max A$. If $m' < a$, then every $x \in A'$ satisfies $x \le m' < a$, so $x < a$ by transitivity, and $a = \max A$. The minimum is handled the same way with inequalities reversed. By Exercise 2.5 (and its mirror image for lower bounds), the maximum is $\sup A$ and the minimum is $\inf A$.

> **Solution 2.7**
>
> (a) The elements are $n = 1$: $-2$; $n = 2$: $\tfrac32$; $n = 3$: $-\tfrac43$; $n = 4$: $\tfrac54$; $n = 5$: $-\tfrac65$; and so on. For even $n \ge 2$, $1 + \tfrac1n \le 1 + \tfrac12 = \tfrac32$ (as $\tfrac1n \le \tfrac12$ by Proposition 2.6(e)), and for odd $n$ the element is negative, hence $< \tfrac32$. So $\tfrac32$ is an upper bound, and it belongs to $E_1$ ($n = 2$): by Exercise 2.5, $\sup E_1 = \max E_1 = \tfrac32$. For odd $n$, $1 + \tfrac1n \le 2$, so the element $-(1 + \tfrac1n) \ge -2$; even-$n$ elements are positive. So $-2$ is a lower bound, attained at $n = 1$: $\inf E_1 = \min E_1 = -2$.
>
> (b) $\tfrac12$ is an upper bound of $E_2$. If $b < \tfrac12$ is rational, we find an element of $E_2$ above $b$: if $b \le 0$, then $\tfrac14 \in E_2$ and $\tfrac14 > b$. If $0 < b < \tfrac12$, the midpoint $m = \tfrac{b + 1/2}{2}$ is rational with $b < m < \tfrac12$, so $m \in E_2$ and $m > b$. So no $b < \tfrac12$ is an upper bound, and $\sup E_2 = \tfrac12 \notin E_2$. Similarly, $0$ is a lower bound; if $c > 0$, then $m = \tfrac{\min(c, 1/2)}{2}$ satisfies $0 < m < \min(c, \tfrac12)$, so $m \in E_2$ and $m < c$. Thus $\inf E_2 = 0 \notin E_2$. For example $b = 0.4$ gives $m = 0.45$, and $c = 0.1$ gives $m = 0.05$.

> **Solution 2.8**
>
> *Upper bounds.* A pair $(s, u)$ is an upper bound of $E$ if $(0, t) \le (s, u)$ for all $t \in \mathbb{Q}$. If $s > 0$, this holds for every $t$ since the first coordinates decide. If $s = 0$, we would need $t \le u$ for all rationals $t$, which fails for $t = u + 1$. If $s < 0$, then $(s, u) < (0, t)$, so it is not an upper bound. Hence the upper bounds are exactly the pairs $(s, u)$ with $s > 0$; for instance $(1, 0)$, so $E$ is bounded above.
>
> *No least upper bound.* Let $(s, u)$ be any upper bound, so $s > 0$. Then $(\tfrac{s}{2}, u)$ is also an upper bound (since $\tfrac{s}{2} > 0$) and $(\tfrac s2, u) < (s, u)$ because $\tfrac s2 < s$. So no upper bound is the least one, and $\sup E$ does not exist. Since $E$ is nonempty and bounded above, $\mathbb{Q} \times \mathbb{Q}$ fails the least upper bound property. (The same argument works for $\mathbb{R} \times \mathbb{R}$, so this failure has nothing to do with $\sqrt 2$: the dictionary order has a "hole" just to the right of every vertical line.)

> **Solution 2.9**
>
> (a) Products modulo 7: $1 \cdot 1 = 1$; $2 \cdot 4 = 8 = 1$; $3 \cdot 5 = 15 = 1$; $6 \cdot 6 = 36 = 1$. So $1^{-1} = 1$, $2^{-1} = 4$, $3^{-1} = 5$, $4^{-1} = 2$, $5^{-1} = 3$, $6^{-1} = 6$.
>
> (b) Add $-5 = 2$: $4x = 2 + 2 = 4$. Multiply by $4^{-1} = 2$: $x = 4 \cdot 2 = 8 = 1$. Check: $4 \cdot 1 + 5 = 9 = 2$.
>
> (c) Squares modulo 7: $0, 1, 4, 9 = 2, 16 = 2, 25 = 4, 36 = 1$ for $x = 0, \ldots, 6$. So $x^2 = 2$ exactly for $x = 3$ and $x = 4$. (So 2 has a square root in this field. That is no contradiction with Section 2.8: $\mathbb{Z}_7$ is not an ordered field and does not contain $\mathbb{Q}$.)
>
> (d) In $\mathbb{Z}_6$, $2 \cdot 3 = 6 = 0$ with $2 \ne 0$ and $3 \ne 0$. In a field this is impossible by Proposition 2.4(e). Concretely, 2 has no inverse: $2 \cdot x \in \{0, 2, 4\}$ for all $x$.

> **Solution 2.10**
>
> (a) Add $-z$ to both sides: $(x + z) + (-z) = (y + z) + (-z)$. By (A3), (A5) and (A4), the left side is $x + (z + (-z)) = x + 0 = x$, and the right side is $y$. So $x = y$.
>
> (b) Compute $(x + y) + ((-x) + (-y))$. Rearranging with (A2) and (A3), it equals $(x + (-x)) + (y + (-y)) = 0 + 0 = 0$. So $(-x) + (-y)$ is an additive inverse of $x + y$, and by uniqueness (Proposition 2.4(b)) it equals $-(x + y)$.
>
> (c) If $xy = 0$, Proposition 2.4(e) would give $x = 0$ or $y = 0$; so $xy \ne 0$. Then $(xy)(x^{-1}y^{-1}) = (x x^{-1})(y y^{-1}) = 1 \cdot 1 = 1$ by (M2), (M3), (M5), (M4). Inverses are unique by the same argument as in Proposition 2.4(b) (replace $+$, $0$ by $\cdot$, $1$), so $(xy)^{-1} = x^{-1} y^{-1}$.

> **Solution 2.11**
>
> (a) From $y < z$, (O1) with $-y$ gives $0 < z - y$. From $x < 0$, Proposition 2.6(a) gives $-x > 0$. By (O2), $(-x)(z - y) > 0$. Expanding, $(-x)(z - y) = -xz + xy$, so $xy - xz > 0$, and adding $xz$ by (O1): $xy > xz$.
>
> (b) Since $0 < x < y$, both are positive. By Proposition 2.6(b) with the positive multiplier $x$: $x \cdot x < x \cdot y$. With the positive multiplier $y$: $x y < y \cdot y$. By transitivity, $x^2 < xy < y^2$.

> **Solution 2.12**
>
> (a) First, $x \le y$ implies $x + z \le y + z$: if $x < y$ this is (O1), and if $x = y$ both sides are equal. Likewise $z \le w$ implies $y + z \le y + w$ (add $y$, using (A2) to put it on the left). The relation $\le$ is transitive: if $p \le q$ and $q \le t$, then either one of the two is an equality, and the claim is immediate, or both are strict and $p < t$ by transitivity of $<$. So $x + z \le y + z \le y + w$ gives $x + z \le y + w$. If moreover $x < y$, then $x + z < y + z$ by (O1), and $y + z \le y + w$; a strict inequality followed by $\le$ gives a strict inequality (by the same case check), so $x + z < y + w$.
>
> (b) In any ordered field $1 > 0$ (Proposition 2.6(d)). Adding 1 twice by (O1): $0 < 1 < 1 + 1 < 1 + 1 + 1$. In $\mathbb{Z}_3$, $1 + 1 + 1 = 0$, so we would get $0 < 0$, which comparability forbids. Hence no order makes $\mathbb{Z}_3$ an ordered field. (This is Proposition 2.5 in the special case $p = 3$.)

> **Solution 2.13**
>
> Let $x, y > 0$, and let $a = \sqrt x$, $b = \sqrt y$, positive reals with $a^2 = x$, $b^2 = y$. Then $\sqrt{xy} = ab$ (since $ab > 0$ and $(ab)^2 = xy$, and positive square roots are unique). Now
>
> $\tfrac{x + y}{2} - \sqrt{xy} = \tfrac{a^2 + b^2 - 2ab}{2} = \tfrac{(a - b)^2}{2} \ge 0,$
>
> because a square is $\ge 0$ (Proposition 2.6(d), with $0^2 = 0$). So $\sqrt{xy} \le \tfrac{x + y}{2}$. Equality holds iff $(a - b)^2 = 0$, iff $a = b$, iff $x = a^2 = b^2 = y$ (for "$\Leftarrow$" of the last step, $x = y$ forces $a = b$ by uniqueness of positive square roots).
>
> Checks: $x = 4$, $y = 9$: $\sqrt{36} = 6 \le 6.5$, with difference $\tfrac{(2 - 3)^2}{2} = 0.5$. $x = 2$, $y = 8$: $\sqrt{16} = 4 \le 5$, with difference $\tfrac{(\sqrt 2 - 2\sqrt 2)^2}{2} = \tfrac{2}{2} = 1$.

> **Solution 2.14**
>
> *Existence.* $1 \in E$ ($1 < 5$). If $x \ge 3$, then $x^2 \ge 9 > 5$, so every element of $E$ is below 3. Let $r = \sup E$; then $r \ge 1 > 0$.
>
> *$r^2 \ge 5$.* Suppose $r^2 < 5$ and let $h = \min\{\tfrac12, \tfrac{5 - r^2}{2(2r + 1)}\}$, so $0 < h < 1$. Then $(r + h)^2 = r^2 + h(2r + h) < r^2 + h(2r + 1) \le r^2 + \tfrac{5 - r^2}{2} = \tfrac{r^2 + 5}{2} < 5$. So $r + h \in E$, contradicting that $r$ is an upper bound.
>
> *$r^2 \le 5$.* Suppose $r^2 > 5$ and let $h = \tfrac{r^2 - 5}{2r} > 0$. Then $r - h = \tfrac{r^2 + 5}{2r} > 0$ and $(r - h)^2 = r^2 - (r^2 - 5) + h^2 = 5 + h^2 > 5$. For $x \in E$: $(r - h)^2 - x^2 > 0$ factors as $(r - h - x)(r - h + x)$ with the second factor positive, so $x < r - h$. Thus $r - h$ is a smaller upper bound, a contradiction. Hence $r^2 = 5$.
>
> *Numbers.* Candidate $2.2$: $2.2^2 = 4.84 < 5$, $h = \min\{0.5, \tfrac{0.16}{10.8}\} = \tfrac{2}{135} \approx 0.0148148$, and $(2.2 + h)^2 = \left(\tfrac{299}{135}\right)^2 \approx 2.2148148^2 \approx 4.9054047 < 5$. Candidate $2.3$: $2.3^2 = 5.29 > 5$, $h = \tfrac{0.29}{4.6} \approx 0.0630435$, $2.3 - h \approx 2.2369565$, and $(2.3 - h)^2 = 5 + h^2 \approx 5.0039745 > 5$. Indeed $\sqrt 5 = 2.2360679\ldots$ lies between $2.2148$ and $2.2370$.

> **Solution 2.15**
>
> *Bounded.* If $a_1 \le a \le a_2$ for $a \in A$ and $b_1 \le b \le b_2$ for $b \in B$, then $a_1 + b_1 \le a + b \le a_2 + b_2$ by Exercise 2.12(a). So $A + B$ is bounded (and nonempty).
>
> *Infimum.* Let $\alpha = \inf A$, $\beta = \inf B$, and $\gamma = \inf(A + B)$, which exists by Theorem 2.7. For $a \in A$, $b \in B$, $a + b \ge \alpha + \beta$, so $\alpha + \beta$ is a lower bound of $A + B$ and $\alpha + \beta \le \gamma$. Conversely, fix $b \in B$: for all $a \in A$, $a + b \ge \gamma$, so $a \ge \gamma - b$; thus $\gamma - b$ is a lower bound of $A$, so $\gamma - b \le \alpha$, i.e. $b \ge \gamma - \alpha$. As $b \in B$ was arbitrary, $\gamma - \alpha$ is a lower bound of $B$, so $\gamma - \alpha \le \beta$, i.e. $\gamma \le \alpha + \beta$. Hence $\gamma = \alpha + \beta$. (Alternatively, apply Theorem 2.11 to $-A$ and $-B$ and use $\inf X = -\sup(-X)$.)
>
> *Check.* $A = \{x \mid 2 < x \le 5\}$ has $\sup A = 5$, $\inf A = 2$; $B = \{-1, 4\}$ has $\sup B = 4$, $\inf B = -1$. Here $A + B = \{x \mid 1 < x \le 4\} \cup \{x \mid 6 < x \le 9\}$, whose supremum is $9 = 5 + 4$ (attained at $5 + 4$) and whose infimum is $1 = 2 + (-1)$ (not attained, as $a > 2$).

> **Solution 2.16**
>
> Let $\alpha = \sup A \ge 0$ and $\beta = \sup B \ge 0$. *Existence and $\le$:* for $a \in A$, $b \in B$, $0 \le a \le \alpha$ and $0 \le b \le \beta$ give $ab \le \alpha b \le \alpha\beta$ (multiplying by the nonnegative numbers $b$ and $\alpha$ preserves $\le$; when the multiplier is 0 both sides are 0). So $\gamma = \sup(AB)$ exists and $\gamma \le \alpha\beta$.
>
> *$\ge$:* note $\gamma \ge 0$, because $AB$ is nonempty and its elements are nonnegative. If $\alpha = 0$, then $\alpha\beta = 0 \le \gamma$ and we are done. So let $\alpha > 0$; we show $\gamma/\alpha$ is an upper bound of $B$. Take $b \in B$. If $b = 0$, then $b \le \gamma/\alpha$ because $\gamma/\alpha \ge 0$. If $b > 0$, then for every $a \in A$, $ab \le \gamma$, so $a \le \gamma/b$; thus $\gamma/b$ is an upper bound of $A$, so $\alpha \le \gamma/b$, and multiplying by the positive number $b/\alpha$ gives $b \le \gamma/\alpha$. Hence $\beta \le \gamma/\alpha$, i.e. $\alpha\beta \le \gamma$. Together with the first part, $\gamma = \alpha\beta$.
>
> *Example with negatives.* $AB = \{(-1)(-3), (-1)(1), 2(-3), 2 \cdot 1\} = \{3, -1, -6, 2\}$, so $\sup(AB) = 3$, but $\sup A \cdot \sup B = 2 \cdot 1 = 2$. The formula fails, as it must once negative numbers are allowed.

> **Solution 2.17**
>
> (a) $N(x)^2 - 2 = \tfrac{(x^2 + 2)^2 - 8x^2}{4x^2} = \tfrac{x^4 + 4x^2 + 4 - 8x^2}{4x^2} = \tfrac{x^4 - 4x^2 + 4}{4x^2} = \tfrac{(x^2 - 2)^2}{4x^2}$.
>
> (b) If $x^2 > 2$, the right side of (a) is positive, so $N(x)^2 > 2$; and $N(x) > 0$. As in Step 2 of Theorem 2.5, a positive number with square above 2 is an upper bound of $\{q > 0 \mid q^2 < 2\}$, and it exceeds $\sqrt 2$ (if $0 < N(x) \le \sqrt 2$ then $N(x)^2 \le 2$). Finally $x - N(x) = h = \tfrac{x^2 - 2}{2x} > 0$, so $N(x) < x$.
>
> (c) $x_1 = N(\tfrac32) = \tfrac{9/4 + 2}{3} = \tfrac{17}{12} \approx 1.4166667$. $x_2 = N(\tfrac{17}{12}) = \tfrac{577}{408} \approx 1.4142157$. $x_3 = N(\tfrac{577}{408}) = \tfrac{665857}{470832} \approx 1.4142135624$. Errors: $x_0^2 - 2 = \tfrac14$; $x_1^2 - 2 = \tfrac{289}{144} - 2 = \tfrac{1}{144}$; $x_2^2 - 2 = \tfrac{332929}{166464} - 2 = \tfrac{1}{166464}$; $x_3^2 - 2 = \tfrac{1}{470832^2} = \tfrac{1}{221682772224} \approx 4.5 \times 10^{-12}$. By (a), each error is roughly the square of the previous one divided by $4x^2 \approx 8$, so the number of correct digits roughly doubles each step: $x_1$ has 2 correct decimals, $x_2$ has 5, $x_3$ has 11 ($\sqrt 2 = 1.41421356237\ldots$). This "too big, step down by $h$" idea from the proof is essentially how calculators compute square roots (Newton's method).

> **Solution 2.18**
>
> Write $s = \sup A$. *Key fact:* every $a \in A$ satisfies $a < s$, since $a \le s$ and $a \ne s$ (as $s \notin A$). So no element of $A$ is an upper bound of $A$: if $a \in A$ were an upper bound, Exercise 2.5 would give $a = \sup A = s \in A$. Hence for every $a \in A$ there is some $a' \in A$ with $a' > a$.
>
> *Construction.* Pick $a_1 \in A$ ($A$ is nonempty). Having chosen $a_n \in A$, use the key fact to choose $a_{n+1} \in A$ with $a_{n+1} > a_n$. By induction this defines $a_n$ for every $n \in \mathbb{N}$, with $a_1 < a_2 < a_3 < \cdots$.
>
> *Countably infinite.* By transitivity, $m < n$ implies $a_m < a_n$, so $a_m \ne a_n$: the map $n \mapsto a_n$ is injective. Therefore $C = \{a_n \mid n \in \mathbb{N}\}$ is a subset of $A$ in bijection with $\mathbb{N}$, i.e. countably infinite.
>
> *Example.* For $A = \{q \in \mathbb{Q} \mid 0 \le q < 1\}$, $\sup A = 1 \notin A$ (Section 2.6). A valid choice is $a_{n+1} = \tfrac{a_n + 1}{2}$, the midpoint between $a_n$ and 1, which stays in $A$ and is larger than $a_n$. From $a_1 = 0$: $a_2 = \tfrac12$, $a_3 = \tfrac34$, $a_4 = \tfrac78$, and in general $a_n = 1 - 2^{1-n}$.

## 2.16 Summary

The chapter answered two questions left by Chapter 1. **Cantor's theorem** says $\lvert A \rvert < \lvert \mathcal{P}(A) \rvert$ for every set: the map $x \mapsto \{x\}$ is an injection, and no map $g$ is surjective because the diagonal set $\{x \mid x \notin g(x)\}$ disagrees with every $g(x)$ at $x$. So $\mathcal{P}(\mathbb{N})$ is uncountable and there is an endless ladder of infinite sizes.

The second question was what the real numbers are. An **ordered set** lets us compare elements; an **upper bound** sits above a set, and the **supremum** is the least upper bound. The **least upper bound property** demands a supremum for every nonempty set that is bounded above. $\mathbb{Q}$ fails it: the positive rationals with square below 2 have no rational supremum, because a supremum would square to 2 (Theorem 2.5) and no rational does (Dedekind's argument, Theorem 2.6). A **field** obeys the eleven axioms of arithmetic; an **ordered field** adds an order compatible with addition and with products of positives, which yields all the usual inequality rules and forces the field to be infinite. In an ordered field the least upper bound property also gives infima, by reflection. $\mathbb{R}$ is characterised as the ordered field containing $\mathbb{Q}$ with the least upper bound property, unique up to renaming. Completeness then produces $\sqrt 2$ and $\sqrt[3]{2}$ by the same proof that showed they are missing from $\mathbb{Q}$, and suprema respect sums and positive multiples.

- $\lvert A \rvert < \lvert \mathcal{P}(A) \rvert$; diagonal set $B = \{x \in A \mid x \notin g(x)\}$; there is no largest infinity.
- $b_0 = \sup E$ means: $b_0$ is an upper bound, and nothing smaller is; the supremum need not lie in $E$.
- Least upper bound property: every nonempty, bounded-above subset has a supremum in the set. $\mathbb{Z}$ has it, $\mathbb{Q}$ does not.
- Field axioms (A1)–(A5), (M1)–(M5), (D); ordered field axioms (O1), (O2); there are no finite ordered fields.
- $\inf A = -\sup(-A)$ in an ordered field with the least upper bound property.
- $\mathbb{R}$ = the ordered field containing $\mathbb{Q}$ with the least upper bound property; all proofs about $\mathbb{R}$ use only these properties.
- Supremum proofs: prove existence (nonempty, bounded above), then two inequalities, each by contradiction with an explicit step $h$.
- $\sup(x + A) = x + \sup A$; $\sup(xA) = x\sup A$ for $x > 0$ and $x \inf A$ for $x < 0$; $\sup(A + B) = \sup A + \sup B$; $\sup(AB) = \sup A \sup B$ for nonnegative sets only.

## Sources

Course materials (MIT OpenCourseWare, 18.100A Real Analysis, Fall 2020, Casey Rodriguez, https://ocw.mit.edu/courses/18-100a-real-analysis-fall-2020/):

- Lecture 3, "Cantor's Remarkable Theorem and the Rationals' Lack of the Least Upper Bound Property" (lecture notes and video transcript): power sets, Cantor's theorem and its proof by casework, the chain of infinite cardinalities, the corollary $n < 2^n$, the statement of the characterisation of $\mathbb{R}$, ordered sets and their examples, bounds, suprema and infima, the least upper bound property and the example of the negative integers, Theorems 14 and 15 (the course's Theorems 2.5 and 2.6 here), the liar remark and the remark that the order proof of irrationality is due to Dedekind.
- Lecture 4, "The Characterization of the Real Numbers" (lecture notes and video transcript): field axioms, $\mathbb{Z}_2$ and $\mathbb{Z}_3$, $0 \cdot x = 0$, ordered fields, $\mathbb{Z}_2$ is not ordered, the remark that finite fields cannot be ordered, Theorems 7, 8 and 10 (the greatest lower bound property), the characterisation of $\mathbb{R}$ up to isomorphism, existence and uniqueness of $\sqrt 2$, and the narrative from $\mathbb{N}$ to $\mathbb{R}$ used in Figure f2-2.
- Assignment 2: Problem 7 (cube root of 2, Theorem 2.10 and Section 2.13) and Problems 1 to 6, which are Lebl's Exercises 1.1.1, 1.1.2, 1.1.5, 1.1.6, 1.2.7, 1.2.9 (used as Exercises 2.11(a), 2.6, 2.5, 2.18, 2.13, and Theorem 2.11 with Exercise 2.15).
- Recitation 1: Lebl's Exercise 1.2.10 on $\sup(AB)$ (Theorem 2.12) and the nonnegative case left to students (Exercise 2.16).
- Recitation 2: the recipe for supremum proofs with the cube-root example (Section 2.13), and diagonalisation arguments for $\lvert \mathcal{P}(A) \rvert > \lvert A \rvert$ and $\lvert \mathbb{R} \rvert > \lvert \mathbb{N} \rvert$ (Sections 2.2 and 2.3).

Supplementary (assigned reading in Assignment 2): Jiří Lebl, *Basic Analysis: Introduction to Real Analysis*, Volume I, Section 1.1 "Basic properties" (Definitions 1.1.1 to 1.1.7, Example 1.1.4, Propositions 1.1.8, 1.1.9, 1.1.11, Example 1.1.10 on $\mathbb{C}$, Exercises 1.1.1, 1.1.2, 1.1.3, 1.1.5, 1.1.6, 1.1.8, 1.1.11) and Section 1.2 "The set of real numbers" (Theorem 1.2.1, Example 1.2.3, Propositions 1.2.6 and 1.2.7, Exercises 1.2.7, 1.2.9, 1.2.10, and the footnote on piano tuning).

Author-supplied (beyond the course): the proof of Proposition 2.1, the transitivity Theorem 2.3, the binary-sequence picture and Worked examples 2.1 to 2.3 and 2.6, 2.7, 2.10, 2.11, the proof of Proposition 2.5, the description of Dedekind cuts, the piano-tuning calculation, the "set of all sets" argument in Exercise 2.4(b), the Babylonian-method application in Exercise 2.17, and Exercises 2.1 to 2.4, 2.7 to 2.10, 2.14.
