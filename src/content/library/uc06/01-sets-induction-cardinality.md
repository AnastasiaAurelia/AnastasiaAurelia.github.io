## 1.1 Two questions before any analysis

Real analysis is the part of mathematics that proves, with no gaps, the statements you were told in calculus: that a bounded increasing sequence settles down, that a continuous function on an interval cannot jump over a value, that the area under a curve means something. The lecturer of MIT 18.100A states the aim of the course in two lines (18.100A, Lecture 1): gain experience with proofs, and prove statements about real numbers, functions and limits. Everything in this book is an attempt to make those two aims concrete.

Before you can prove anything about the real numbers you need three pieces of equipment, and this chapter builds them.

1. A **language**: sets, the operations on sets, and functions. Without it you cannot even state what the real numbers are, because the reals are a set with extra structure.
2. A **proof technique for infinitely many statements at once**: mathematical induction. A claim such as "for every natural number $n$, $n < 2^n$" is infinitely many claims, and you cannot check them one by one.
3. A **way to compare sizes of infinite sets**. The natural numbers $1, 2, 3, \ldots$ never stop, and so do the rational numbers, and so do the real numbers. Are they all "equally infinite"? The answer, due to Georg Cantor, is no, and it is one of the first surprising results in the subject. This chapter gives the definition of size and the first half of the story. The second half (the real numbers are *larger* than the natural numbers) comes in Chapters 2 and 3.

Here is a puzzle to keep in mind. The even numbers $2, 4, 6, \ldots$ are only some of the natural numbers: the odd ones are missing. Yet if you write the two lists side by side,

$$
\begin{aligned}
&1,\ 2,\ 3,\ 4,\ 5,\ \ldots\\
&2,\ 4,\ 6,\ 8,\ 10,\ \ldots
\end{aligned}
$$

every natural number has a partner below it and every even number has a partner above it. No one is left over on either side. So are there "as many" even numbers as natural numbers, or half as many? The lecture notes sum up the situation in a line attributed to Feynman: "There are twice as many numbers as numbers." (18.100A, Lecture 2). By the end of Section 1.9 you will know exactly what that sentence means, and why it is not a contradiction.

## 1.2 Sets, subsets and the number systems

### The real problem: saying exactly what we are talking about

A statement like "every positive number has a square root" is meaningless until you say which numbers you allow. Mathematics fixes this by always naming a *collection* in which objects live. That collection is a set.

> **Definition 1.1 (set, element, empty set).** A **set** is a collection of objects, called its **elements** or **members**. The **empty set**, written $\varnothing$, is the set with no elements.

Intuitively a set is a bag: the only question you may ask of a bag is "is this object in it?". The order in which you list the contents does not matter, and listing something twice does not change the bag: $\{1, 2\} = \{2, 1\} = \{1, 1, 2\}$. The bag analogy fails in one respect: a bag may hold two identical-looking coins, but a set has no notion of "how many copies". Membership is a yes/no question.

### Notation

Every symbol is shorthand for a short English phrase. The lecture notes collect them (18.100A, Lecture 1), and you will use them on every page:

| Symbol | Meaning |
|---|---|
| $a \in S$ | $a$ is an element of $S$ |
| $a \notin S$ | $a$ is not an element of $S$ |
| $\forall$ | "for all" |
| $\exists$ | "there exists" |
| $\exists!$ | "there exists a unique" |
| $\Rightarrow$ | "implies" |
| $\Leftrightarrow$ | "if and only if" |
| $:=$ | "is defined to be" |

Finite sets are written by listing: $\{2, 3, 5\}$. A set can also be described by a property. The **set-builder notation**

$$
\{x \in A \mid P(x)\}
$$

reads "the set of all $x$ in $A$ for which the property $P(x)$ holds". The vertical bar means "such that". The notes' own example is $\{x \mid x \text{ is an even number}\}$. A concrete one: $\{x \in \mathbb{Z} \mid x^2 \le 10\}$ is the set of integers whose square is at most 10. Since $3^2 = 9 \le 10$ and $4^2 = 16 > 10$, this set is $\{-3, -2, -1, 0, 1, 2, 3\}$.

### Subsets and equality

> **Definition 1.2 (subset, equality, proper subset).** Let $A$ and $B$ be sets.
> 
> 1. $A$ is a **subset** of $B$, written $A \subset B$, if every element of $A$ is an element of $B$: $a \in A \Rightarrow a \in B$.
> 2. $A$ and $B$ are **equal**, $A = B$, if $A \subset B$ and $B \subset A$.
> 3. $A$ is a **proper subset** of $B$, written $A \subsetneq B$, if $A \subset B$ and $A \ne B$.

(In this book $A \subset B$ allows $A = B$, as in the course notes. Some books write $A \subseteq B$ for that and keep $\subset$ for proper subsets; always check the convention when you read elsewhere.)

Part 2 of the definition is the working tool of the whole chapter, so read it twice. A set has no identity beyond its elements, so to show two sets are the same you must show that they have the same elements. We split that into two one-way statements. This method is called **double inclusion**: prove "$A \subset B$", then prove "$B \subset A$".

> **Worked example 1.1: double inclusion with integers**
>
> Let $S = \{x \in \mathbb{Z} \mid x^2 \le 10\}$ and $T = \{x \in \mathbb{Z} \mid -3 \le x \le 3\}$. Prove $S = T$.
>
> *$S \subset T$.* Take any $x \in S$, so $x$ is an integer with $x^2 \le 10$. Suppose, for contradiction, that $x \notin T$, i.e. $x \ge 4$ or $x \le -4$. In either case $|x| \ge 4$, hence $x^2 = |x|^2 \ge 16 > 10$, contradicting $x^2 \le 10$. So $-3 \le x \le 3$ and $x \in T$.
>
> *$T \subset S$.* Take any $x \in T$. Then $|x| \le 3$, so $x^2 \le 9 \le 10$, and $x \in S$.
>
> Both inclusions hold, so $S = T$. A sanity check by listing: $S$ and $T$ both have the seven elements $-3, \ldots, 3$.
>
> Note what the proof did *not* do: it did not list the elements and compare. Listing works for seven elements. Double inclusion also works for $\{x \in \mathbb{R} \mid x^2 \le 10\}$, where no listing is possible.

### The number systems

Four sets carry most of analysis (18.100A, Lecture 1):

- The **natural numbers** $\mathbb{N} = \{1, 2, 3, 4, \ldots\}$. In this course (and this book) $\mathbb{N}$ *starts at 1*. Many other books include 0; check conventions when you compare sources.
- The **integers** $\mathbb{Z} = \{0, 1, -1, 2, -2, 3, -3, \ldots\}$.
- The **rational numbers** $\mathbb{Q} = \{\tfrac{m}{n} \mid m, n \in \mathbb{Z},\ n \ne 0\}$.
- The **real numbers** $\mathbb{R}$, which the course defines carefully in Lectures 3 and 4 (our Chapter 2). For the moment treat them as "the number line".

Each is a subset of the next, and each inclusion is proper:

$$
\mathbb{N} \subsetneq \mathbb{Z} \subsetneq \mathbb{Q} \subsetneq \mathbb{R}.
$$

Why is $\mathbb{N} \subset \mathbb{Z}$ proper? Because $0 \in \mathbb{Z}$ and $0 \notin \mathbb{N}$. Why is $\mathbb{Z} \subset \mathbb{Q}$? Every integer $m$ equals $\tfrac{m}{1}$. Why is it proper? $\tfrac12 \in \mathbb{Q}$ but $\tfrac12$ is not an integer. That $\mathbb{Q} \ne \mathbb{R}$ is the first real theorem of analysis and will be proved later. The lecture notes mark the question "How do we describe $\mathbb{R}$?" as the first goal of the course.

### What proofs look like

The first stated goal of the course is experience with proofs, so it is worth saying plainly what a proof is. A proof is a sequence of sentences, each of which is either an assumption, a definition, a previously proved statement, or follows from earlier lines by a rule of logic you could justify if asked. The reader should never have to take a step on trust. Three habits will serve you throughout:

1. **Say what you are proving.** Write the statement, with every quantifier ("for all", "there exists") visible.
2. **Unpack definitions.** "Let $x \in A \cap B$" immediately becomes "$x \in A$ and $x \in B$". Most beginner proofs get stuck because a definition was never unpacked.
3. **Mark the end** of the argument with a closing symbol. The lecture notes use a box; this book uses ∎.

There are two classic shapes. A **direct proof** starts from the assumptions and walks forward to the conclusion. A **proof by contradiction** assumes the conclusion is false and derives something impossible, so the assumption must have been wrong (18.100A, Lecture 1, Remark 7). You saw one above ("suppose $x \notin T$"). Both appear many times below.

The second goal, proving statements about real numbers, functions and limits, starts with the same two shapes, using only the familiar rules of arithmetic and order for real numbers. Here is one proof of each kind, so that you see the pattern before Chapter 2 makes the real numbers precise.

**Claim A (by contradiction).** Let $a, b \in \mathbb{R}$. If $a \le b + \varepsilon$ for every $\varepsilon > 0$, then $a \le b$.

*Proof.* Suppose the conclusion is false, so $a > b$. Then $\varepsilon_0 = \tfrac{a - b}{2}$ is a positive real number, and the hypothesis applies to it: $a \le b + \tfrac{a-b}{2} = \tfrac{a+b}{2}$. Subtracting $\tfrac{a+b}{2}$ from both sides of $a \le \tfrac{a+b}{2}$ gives $\tfrac{a-b}{2} \le 0$, that is $a \le b$, which contradicts $a > b$. So $a \le b$. ∎

For instance, take $a = 3$ and $b = 2.5$. Then $a > b$, $\varepsilon_0 = 0.25$, and $b + \varepsilon_0 = 2.75 < 3 = a$, so the hypothesis fails at $\varepsilon_0$, exactly as the proof predicts. This "choose $\varepsilon$ cleverly" move is the model for most limit proofs in Chapter 4.

**Claim B (direct, a statement about a function).** Let $f(x) = x^2$. If $|x - 3| < 1$, then $|f(x) - 9| < 7 \,|x - 3|$.

*Proof.* Unpack the definition: $|x - 3| < 1$ means $2 < x < 4$, so $5 < x + 3 < 7$ and $|x + 3| < 7$. Then $|f(x) - 9| = |x^2 - 9| = |x - 3|\,|x + 3| < 7\,|x - 3|$. ∎

For instance $x = 3.2$ gives $|x^2 - 9| = 1.24$ and $7 \cdot 0.2 = 1.4$, so $1.24 < 1.4$. Claim B is the key estimate for showing that $x^2$ is continuous at $3$: given $\varepsilon > 0$, choosing $\delta = \min\{1, \varepsilon/7\}$ forces $|x^2 - 9| < \varepsilon$ whenever $|x - 3| < \delta$. Chapter 4 (limits of sequences) and Chapter 7 (limits of functions and continuity) make this type of argument systematic.

## 1.3 Union, intersection, difference, complement

### The problem these operations solve

Given two collections, you constantly want to say "everything in one or the other", "what they share", "what is in one but not the other". Each is a one-line definition.

> **Definition 1.3 (set operations).** For sets $A$ and $B$:
>
> 1. The **union** $A \cup B = \{x \mid x \in A \text{ or } x \in B\}$. (In mathematics "or" is inclusive: elements in both are in the union.)
> 2. The **intersection** $A \cap B = \{x \mid x \in A \text{ and } x \in B\}$.
> 3. The **difference** $A \setminus B = \{x \in A \mid x \notin B\}$.
> 4. The **complement** $A^c = \{x \mid x \notin A\}$.
> 5. $A$ and $B$ are **disjoint** if $A \cap B = \varnothing$.

The complement needs a caution. "Everything not in $A$" cannot literally mean everything in the universe of mathematics. In practice one fixes a **universe** $U$, the set of all objects currently under discussion (for example $\mathbb{R}$, or $\mathbb{Q}$), and reads $A^c$ as $U \setminus A$. Under this reading, $A^c$ depends on the universe you chose: the complement of $\{0\}$ is a different set in $\mathbb{Z}$ than in $\mathbb{R}$.

> **Worked example 1.2: all the operations on one small universe**
>
> Let $U = \{1, 2, \ldots, 12\}$, $A = \{2, 4, 6, 8, 10, 12\}$ (the even numbers) and $B = \{3, 6, 9, 12\}$ (the multiples of 3).
>
> - $A \cup B = \{2, 3, 4, 6, 8, 9, 10, 12\}$, which has 8 elements.
> - $A \cap B = \{6, 12\}$: the multiples of 6, as it must be (a number is a multiple of 2 and of 3 exactly when it is a multiple of 6).
> - $A \setminus B = \{2, 4, 8, 10\}$ and $B \setminus A = \{3, 9\}$. These are different sets: the difference is not symmetric.
> - $A^c = \{1, 3, 5, 7, 9, 11\}$ and $B^c = \{1, 2, 4, 5, 7, 8, 10, 11\}$.
> - $A$ and $B$ are not disjoint (6 is in both). The sets $A \setminus B$ and $B \setminus A$, however, are disjoint.
>
> A counting check: $|A| + |B| = 6 + 4 = 10$, but $|A \cup B| = 8$. The two elements 6 and 12 were counted twice, so $|A \cup B| = |A| + |B| - |A \cap B| = 6 + 4 - 2 = 8$.

<!-- visual:f1-1 -->

The figure draws this example as a Venn diagram. The rectangle is the universe, the two circles are $A$ and $B$, and every number from 1 to 12 sits in the region that records exactly which of $A$, $B$ it belongs to. Notice that there are four regions (in neither, in $A$ only, in $B$ only, in both) and that every element of the universe lies in exactly one of them. That observation is the key to Section 1.4.

## 1.4 De Morgan's laws and element chasing

### The question

What is "not (in $A$ or in $B$)"? Ordinary English suggests the answer: *not in $A$ and not in $B$*. De Morgan's laws turn that observation into a theorem, and they show how to prove any identity between sets.

> **Theorem 1.1 (De Morgan's laws).** For sets $A, B, C$:
>
> 1. $(B \cup C)^c = B^c \cap C^c$
> 2. $(B \cap C)^c = B^c \cup C^c$
> 3. $A \setminus (B \cup C) = (A \setminus B) \cap (A \setminus C)$
> 4. $A \setminus (B \cap C) = (A \setminus B) \cup (A \setminus C)$

In words: the complement of a union is the intersection of the complements, and vice versa. Laws 3 and 4 are the same statements "relative to $A$" rather than relative to the whole universe.

### The method: element chasing

To prove an equation $X = Y$ between sets, use double inclusion (Definition 1.2). To prove $X \subset Y$, take an arbitrary element $x \in X$, unpack the definition of $X$ into statements about membership, rewrite those with logic, and arrive at the definition of $Y$. Because $x$ was arbitrary, the conclusion holds for every element of $X$. This procedure is called **element chasing**.

**Proof of law 1.** We must show $(B \cup C)^c \subset B^c \cap C^c$ and $B^c \cap C^c \subset (B \cup C)^c$.

*First inclusion.* Let $x \in (B \cup C)^c$. By definition of complement, $x \notin B \cup C$. By definition of union, "$x \in B$ or $x \in C$" is false, which means $x \notin B$ **and** $x \notin C$. (The negation of "P or Q" is "not P and not Q": for "P or Q" to fail, both P and Q must fail.) So $x \in B^c$ and $x \in C^c$, i.e. $x \in B^c \cap C^c$.

*Second inclusion.* Let $x \in B^c \cap C^c$. Then $x \notin B$ and $x \notin C$. So it is false that "$x \in B$ or $x \in C$", i.e. $x \notin B \cup C$, i.e. $x \in (B \cup C)^c$.

Both inclusions hold, so the sets are equal. ∎

**Proof of law 3.** Let $x \in A \setminus (B \cup C)$. Then $x \in A$ and $x \notin B \cup C$, so $x \notin B$ and $x \notin C$. Hence $x \in A$ and $x \notin B$, so $x \in A \setminus B$; likewise $x \in A \setminus C$. Therefore $x \in (A \setminus B) \cap (A \setminus C)$.

Conversely let $x \in (A \setminus B) \cap (A \setminus C)$. Then $x \in A \setminus B$ and $x \in A \setminus C$, so $x \in A$, $x \notin B$ and $x \notin C$. Since $x$ is in neither $B$ nor $C$, $x \notin B \cup C$, hence $x \in A \setminus (B \cup C)$. ∎

Laws 2 and 4 are proved the same way, with "and" and "or" exchanged (the negation of "P and Q" is "not P or not Q"); they are Exercise 1.3.

> **Worked example 1.3: a numerical sanity check of De Morgan**
>
> With the sets of Worked example 1.2: $(A \cup B)^c = U \setminus \{2, 3, 4, 6, 8, 9, 10, 12\} = \{1, 5, 7, 11\}$, while $A^c \cap B^c = \{1, 3, 5, 7, 9, 11\} \cap \{1, 2, 4, 5, 7, 8, 10, 11\} = \{1, 5, 7, 11\}$. Equal, as law 1 says.
>
> For law 2: $A \cap B = \{6, 12\}$, so $(A \cap B)^c$ has $12 - 2 = 10$ elements, namely everything except 6 and 12. And $A^c \cup B^c = \{1, 3, 5, 7, 9, 11\} \cup \{1, 2, 4, 5, 7, 8, 10, 11\} = \{1, 2, 3, 4, 5, 7, 8, 9, 10, 11\}$, also 10 elements, also everything except 6 and 12.
>
> For law 3, take $A' = \{1, \ldots, 9\}$, $B' = \{2, 4, 6, 8\}$ (evens), $C' = \{3, 6, 9\}$ (multiples of 3). Then $B' \cup C' = \{2, 3, 4, 6, 8, 9\}$ and $A' \setminus (B' \cup C') = \{1, 5, 7\}$. On the other side $A' \setminus B' = \{1, 3, 5, 7, 9\}$, $A' \setminus C' = \{1, 2, 4, 5, 7, 8\}$, and their intersection is $\{1, 5, 7\}$. Equal.

A numerical check is evidence, not proof: it tests one choice of sets. The proof above works for all sets.

### Why a Venn diagram can be a proof (for finitely many sets)

Look back at the Venn diagram of two sets. Every element of the universe belongs to exactly one of 4 regions, determined by the pair (is it in $A$? is it in $B$?). With three sets $A, B, C$ there are $2^3 = 8$ regions, one for each yes/no triple. An element's membership in *any* set built from $A, B, C$ by unions, intersections, differences and complements depends only on its region. So an identity between two such sets is true for all sets exactly when both sides contain the same regions out of those 8. That is a finite check, and it is a legitimate proof, provided you check all 8 regions and not just a sketch.

The interactive below lets you do this check yourself for the four De Morgan laws, the two distributive laws (Exercise 1.4), and one *false* identity so that you can see what failure looks like.

<!-- visual:i1-1 -->

Select an identity and watch the two sides. For law 1, the left side $(B \cup C)^c$ and the right side $B^c \cap C^c$ both consist of exactly the two regions lying outside both $B$ and $C$ (one inside $A$, one outside it), so the readout says they agree on all 8 regions. Then select the false identity $A \setminus (B \cap C) = (A \setminus B) \cap (A \setminus C)$: the left side has 3 regions, the right side only 1, and the explorer names the two regions where they differ. It is the "and" versus "or" difference between laws 3 and 4.

> **Warning.** The region argument only works for identities built from finitely many sets, and only checks the identity. For an infinite family of sets (for example $A_1, A_2, A_3, \ldots$), or when you are asked to prove something about functions between sets, you need element chasing.

## 1.5 Functions: images and preimages

### The problem

Sets alone say nothing about how objects relate. A function relates the elements of two sets, and analysis is largely the study of functions from $\mathbb{R}$ to $\mathbb{R}$. We need a definition precise enough to prove things with.

> **Definition 1.4 (function).** Let $A$ and $B$ be sets. A **function** $f : A \to B$ is a rule that assigns to each $x \in A$ a *unique* element of $B$, written $f(x)$. $A$ is the **domain** and $B$ the **codomain**. The set $f(A)$ of values actually taken is the **range**.

The word *unique* matters: every $x$ gets exactly one value. Different $x$'s may share a value. (Lebl, Section 0.3, makes the definition fully set-theoretic by identifying $f$ with its graph, a subset of $A \times B$. The "rule" description is enough for us.)

Notice that domain and codomain are part of the function: $x \mapsto x^2$ as a function $\mathbb{R} \to \mathbb{R}$ and as a function $[0, \infty) \to [0, \infty)$ are different functions, with different properties, as we shall see in Section 1.6.

### Image and preimage

Two constructions extend a function from points to sets (18.100A, Lecture 2).

> **Definition 1.5 (image and preimage).** Let $f : A \to B$.
>
> 1. For $C \subset A$, the **image** of $C$ is $f(C) := \{ y \in B \mid y = f(x) \text{ for some } x \in C\}$.
> 2. For $D \subset B$, the **preimage** (or inverse image) of $D$ is $f^{-1}(D) := \{ x \in A \mid f(x) \in D\}$.

The image answers "where does $C$ go?"; the preimage answers "what lands in $D$?". Warning about notation: the symbol $f^{-1}(D)$ is defined for **every** function and every subset $D$ of the codomain. It does *not* assume that $f$ has an inverse function; it is just a name for a set (it may be empty).

> **Worked example 1.4: a function on a finite set**
>
> Define $f : \{1, 2, 3, 4, 5, 6\} \to \{a, b, c, d, e\}$ by $f(1) = b$, $f(2) = d$, $f(3) = b$, $f(4) = a$, $f(5) = d$, $f(6) = b$.
>
> Images: $f(\{1, 2, 3\}) = \{b, d\}$; $f(\{1, 3, 6\}) = \{b\}$; and the range $f(\{1, \ldots, 6\}) = \{a, b, d\}$.
>
> Preimages: $f^{-1}(\{b\}) = \{1, 3, 6\}$; $f^{-1}(\{a, d\}) = \{2, 4, 5\}$; $f^{-1}(\{c\}) = \varnothing$ because nothing is sent to $c$; $f^{-1}(\{a, b, c\}) = \{1, 3, 4, 6\}$.
>
> Every one of the six inputs lands in exactly one preimage of a single value: $f^{-1}(\{a\}) \cup f^{-1}(\{b\}) \cup f^{-1}(\{d\}) = \{4\} \cup \{1, 3, 6\} \cup \{2, 5\}$, which is all of $\{1, \ldots, 6\}$ with no overlaps. This is always true: a function sorts its domain into disjoint "fibres", one for each value taken.

> **Worked example 1.5: a function on the real line**
>
> Let $g : \mathbb{R} \to \mathbb{R}$, $g(x) = x^2$. Then $g([-2, 1]) = [0, 4]$: the squares of numbers between $-2$ and $1$ run from $0$ (at $x = 0$) up to $4$ (at $x = -2$). The preimage $g^{-1}([1, 4]) = [-2, -1] \cup [1, 2]$, because $1 \le x^2 \le 4$ means $1 \le |x| \le 2$. And $g^{-1}([-5, -1]) = \varnothing$, since squares are never negative.

### Preimages respect the set operations; images do not

Take $f : A \to B$ and subsets $C, D \subset B$. Preimages behave perfectly with unions, intersections and complements; Lebl's Proposition 0.3.15 states all three, proves the union case and leaves the rest to the reader. We prove the intersection case here.

> **Theorem 1.2 (preimage of an intersection).** $f^{-1}(C \cap D) = f^{-1}(C) \cap f^{-1}(D)$.

**Proof.** Let $x \in A$. Then
$$
x \in f^{-1}(C \cap D) \iff f(x) \in C \cap D \iff (f(x) \in C \text{ and } f(x) \in D) \iff (x \in f^{-1}(C) \text{ and } x \in f^{-1}(D)) \iff x \in f^{-1}(C) \cap f^{-1}(D).
$$
Each "$\iff$" is just the definition of preimage or of intersection, applied in either direction, so we have both inclusions at once. ∎

The same style proves $f^{-1}(C \cup D) = f^{-1}(C) \cup f^{-1}(D)$ and $f^{-1}(B \setminus C) = A \setminus f^{-1}(C)$ (Exercise 1.6). In Worked example 1.4 take $C = \{a, b\}$ and $D = \{b, d\}$. Then $f^{-1}(C) = \{1, 3, 4, 6\}$, $f^{-1}(D) = \{1, 2, 3, 5, 6\}$, and their intersection is $\{1, 3, 6\}$; on the other side $C \cap D = \{b\}$ and $f^{-1}(\{b\}) = \{1, 3, 6\}$. They agree.

For *images* only half of the intersection law survives: $f(C \cap D) \subset f(C) \cap f(D)$ for $C, D \subset A$, and equality can fail. Take $g(x) = x^2$ with $C = \{-1\}$ and $D = \{1\}$. Then $C \cap D = \varnothing$, so $g(C \cap D) = \varnothing$, but $g(C) = g(D) = \{1\}$, so $g(C) \cap g(D) = \{1\}$. Two different points, $-1$ and $1$, are sent to the same value, and the image of the intersection cannot see that. (Section 1.6 will say this in one word: $g$ is not injective.)

## 1.6 Injective, surjective and bijective functions

### The problem: which functions can be reversed, and which "preserve size"?

When does a function lose information, and when does it miss part of its codomain? Three adjectives give a precise vocabulary, and the third is the heart of Cantor's definition of size.

> **Definition 1.6.** Let $f : A \to B$.
>
> 1. $f$ is **injective** (or one-to-one) if $f(x_1) = f(x_2) \Rightarrow x_1 = x_2$.
> 2. $f$ is **surjective** (or onto) if $f(A) = B$, i.e. every $y \in B$ equals $f(x)$ for some $x \in A$.
> 3. $f$ is **bijective** if it is both injective and surjective.

An analogy: $A$ is a set of guests, $B$ a set of chairs, and $f$ assigns each guest a chair. *Injective*: no two guests share a chair. *Surjective*: no chair stays empty. *Bijective*: each chair has exactly one guest, a perfect pairing. The analogy misleads for infinite sets. With finitely many guests and *exactly as many* chairs, seating every guest in a different chair leaves no chair empty. In a hotel with infinitely many chairs, one chair per guest, this fails: as you will see, it is perfectly possible to seat every guest in a different chair and still have infinitely many empty chairs.

<!-- visual:f1-2 -->

The figure shows four arrow diagrams between small sets. Read each by asking two questions. *Does any target receive two arrows?* If so, the function is not injective. *Does any target receive no arrow?* If so, it is not surjective. Only in the bijective diagram are both answers "no".

### Proving the properties

To prove injectivity, assume $f(x_1) = f(x_2)$ and deduce $x_1 = x_2$. To prove surjectivity, take an arbitrary $y \in B$ and produce an $x$ with $f(x) = y$. To disprove either, exhibit a counterexample.

> **Worked example 1.6: sorting some functions**
>
> 1. $f : \mathbb{R} \to \mathbb{R}$, $f(x) = 3x - 5$ is bijective. *Injective:* if $3x_1 - 5 = 3x_2 - 5$ then $3x_1 = 3x_2$ and $x_1 = x_2$. *Surjective:* given $y \in \mathbb{R}$, put $x = (y + 5)/3$; then $f(x) = 3 \cdot \tfrac{y+5}{3} - 5 = y$. For instance $f(4) = 7$ and $x = (7 + 5)/3 = 4$ recovers it.
> 2. $g : \mathbb{R} \to \mathbb{R}$, $g(x) = x^2$ is neither: $g(-2) = g(2) = 4$ (not injective) and no $x$ has $g(x) = -1$ (not surjective).
> 3. The *same formula* $h : [0, \infty) \to [0, \infty)$, $h(x) = x^2$ is bijective: if $x_1^2 = x_2^2$ with both nonnegative then $x_1 = x_2$, and every $y \ge 0$ equals $(\sqrt{y})^2$. This illustrates why the domain and codomain are part of the function.
> 4. $u : \mathbb{N} \to \mathbb{N}$, $u(n) = 2n$ is injective ($2n = 2m \Rightarrow n = m$) but not surjective (no $n$ gives $u(n) = 3$).
> 5. $v : \mathbb{N} \to \mathbb{N}$, $v(n) = \lceil n/2 \rceil$ (round up) is surjective, since $v(2k) = k$, but not injective: $v(1) = v(2) = 1$.

For a *finite* set $A$, a function $f : A \to A$ from the set to itself is injective exactly when it is surjective: $n$ inputs with $n$ different values fill all $n$ places, and $n$ inputs can only fill all $n$ places if no two share a value. For infinite sets this tidy picture is false, as items 4 and 5 show with $A = B = \mathbb{N}$: $u$ is injective but not surjective, and $v$ is surjective but not injective.

### Inverse functions and composition

If $f : A \to B$ is bijective then every $y \in B$ equals $f(x)$ for exactly one $x$ (at least one by surjectivity, at most one by injectivity). Sending $y$ to that $x$ defines the **inverse function** $f^{-1} : B \to A$, with $f(f^{-1}(y)) = y$ for all $y \in B$ and $f^{-1}(f(x)) = x$ for all $x \in A$. Here the symbol $f^{-1}$ names a function, and it exists only because $f$ is bijective. For $f(x) = 3x - 5$ above, $f^{-1}(y) = (y + 5)/3$.

The **composition** of $f : A \to B$ and $g : B \to C$ is $g \circ f : A \to C$, $(g \circ f)(x) = g(f(x))$. Composition is the way we will chain bijections together, so we need to know that it behaves.

> **Theorem 1.3.** (a) The composition of injective functions is injective. (b) The composition of surjective functions is surjective. (c) If $f$ is bijective, so is $f^{-1}$. Hence compositions and inverses of bijections are bijections.

**Proof.** (a) Let $f : A \to B$, $g : B \to C$ be injective and suppose $(g \circ f)(x_1) = (g \circ f)(x_2)$, i.e. $g(f(x_1)) = g(f(x_2))$. Injectivity of $g$ gives $f(x_1) = f(x_2)$, and injectivity of $f$ gives $x_1 = x_2$.

(b) Let $z \in C$. Since $g$ is surjective there is $y \in B$ with $g(y) = z$. Since $f$ is surjective there is $x \in A$ with $f(x) = y$. Then $(g \circ f)(x) = g(y) = z$.

(c) For $x \in A$, $f^{-1}(f(x)) = x$, so $f^{-1}$ takes every $x$ as a value (surjective). If $f^{-1}(y_1) = f^{-1}(y_2)$ then applying $f$ to both sides gives $y_1 = y_2$ (injective). ∎

## 1.7 Mathematical induction

### The problem: infinitely many statements

Suppose you suspect that $1 + 2 + \cdots + n = n(n+1)/2$ for every natural number $n$. You can check $n = 1$ ($1 = 1$), $n = 2$ ($3 = 3$), $n = 3$ ($6 = 6$), but no finite number of checks covers all of $\mathbb{N}$. You need an argument that *passes the baton*: if the claim holds at one step, it holds at the next.

An analogy: infinitely many dominoes stand in a row. If the first falls, and each falling domino knocks over the next, then every domino falls. The analogy captures the structure but not the status: dominoes obey physics, while induction is a statement about the natural numbers that we prove from an axiom about their ordering. The hidden assumption in the dominoes picture is that every domino is reachable from the first by finitely many steps, and that is exactly what the axiom below provides.

### The well-ordering axiom and the induction theorem

> **Axiom 1.1 (well-ordering of $\mathbb{N}$).** Every nonempty subset $S \subset \mathbb{N}$ has a least element: there is $x \in S$ with $x \le y$ for all $y \in S$.

An **axiom** is a statement we agree to assume without proof (18.100A, Lecture 1, Axiom 5). Notice what it excludes: it forbids an infinite descending staircase of natural numbers, such as $5 > 4 > 3 > \cdots$ going down forever. The same statement with $\mathbb{N}$ replaced by another number set is false: a nonempty set of positive *reals* need not have a least element (the open interval $(0, 1)$ has none), and neither need a nonempty set of integers (the set of all integers has none). That is why the property is special to $\mathbb{N}$.

> **Theorem 1.4 (induction).** Let $P(n)$ be a statement depending on $n \in \mathbb{N}$. Suppose
>
> 1. **(base case)** $P(1)$ is true, and
> 2. **(inductive step)** for every $m \in \mathbb{N}$, if $P(m)$ is true then $P(m + 1)$ is true.
>
> Then $P(n)$ is true for every $n \in \mathbb{N}$.

**Proof.** (This follows the lecture notes.) Let $S = \{n \in \mathbb{N} \mid P(n) \text{ is not true}\}$. We show $S = \varnothing$, by contradiction. Suppose $S \ne \varnothing$. By well-ordering, $S$ has a least element $m$. Since $P(1)$ is true, $1 \notin S$, so $m \ne 1$, i.e. $m > 1$; therefore $m - 1$ is a natural number. Because $m$ is the *least* element of $S$ and $m - 1 < m$, we have $m - 1 \notin S$, which means $P(m - 1)$ is true. By the inductive step (applied with $m - 1$ in the role of $m$), $P(m)$ is true, so $m \notin S$. But $m \in S$ by choice: a contradiction. Hence $S = \varnothing$, and $P(n)$ holds for all $n$. ∎

### How to write an induction proof

An induction proof has the same five parts every time, and a grader looks for each of them:

1. State $P(n)$ explicitly, with the variable $n$ free.
2. **Base case:** verify $P(1)$ (or the first value the claim is made for).
3. **Inductive hypothesis:** "Assume $P(m)$ holds for some $m \in \mathbb{N}$." (You assume it for one fixed, arbitrary $m$, not for all $n$: assuming all $n$ would be assuming what you want to prove.)
4. **Inductive step:** starting from $P(m)$, derive $P(m + 1)$. The step where the hypothesis is *used* should be visible.
5. Conclude "by induction, $P(n)$ holds for all $n \in \mathbb{N}$."

> **Worked example 1.7: the geometric sum**
>
> *Claim* (18.100A, Lecture 1, Theorem 8). For every real $c \ne 1$ and every $n \in \mathbb{N}$: $1 + c + c^2 + \cdots + c^n = \dfrac{1 - c^{n+1}}{1 - c}$. Here $P(n)$ is this equation, with $c \ne 1$ fixed.
>
> *Base case* ($n = 1$). The left side is $1 + c$. The right side is $\dfrac{1 - c^2}{1 - c} = \dfrac{(1 - c)(1 + c)}{1 - c} = 1 + c$ (we may cancel $1 - c$ because $c \ne 1$). They agree.
>
> *Inductive step.* Assume $1 + c + \cdots + c^m = \dfrac{1 - c^{m+1}}{1 - c}$. Add $c^{m+1}$ to both sides. The left side becomes $1 + c + \cdots + c^m + c^{m+1}$ and the right side becomes
>
> - $\dfrac{1 - c^{m+1}}{1 - c} + c^{m+1}$
> - $= \dfrac{1 - c^{m+1} + c^{m+1}(1 - c)}{1 - c}$ (common denominator)
> - $= \dfrac{1 - c^{m+1} + c^{m+1} - c^{m+2}}{1 - c}$ (multiply out)
> - $= \dfrac{1 - c^{m+2}}{1 - c}$ (the terms $-c^{m+1}$ and $+c^{m+1}$ cancel).
>
> This is exactly $P(m + 1)$, because $(m+1) + 1 = m + 2$. By induction the claim holds for all $n \in \mathbb{N}$. ∎
>
> *Numerical checks.* For $c = 2$, $n = 5$: the left side is $1 + 2 + 4 + 8 + 16 + 32 = 63$; the right side is $(1 - 64)/(1 - 2) = (-63)/(-1) = 63$. For $c = \tfrac12$, $n = 3$: the left side is $1 + \tfrac12 + \tfrac14 + \tfrac18 = \tfrac{15}{8}$; the right side is $\dfrac{1 - 1/16}{1/2} = \dfrac{15}{16} \cdot 2 = \tfrac{15}{8}$.

Why is $c \ne 1$ needed? For $c = 1$ the right side is $0/0$, which means nothing, while the left side is simply $n + 1$. The hypothesis is not decoration: the algebra divides by $1 - c$.

The second example from the lecture is an *inequality*, where the inductive step needs more care.

> **Worked example 1.8: Bernoulli's inequality**
>
> *Claim* (18.100A, Lecture 1, Theorem 9). For every real $c \ge -1$ and every $n \in \mathbb{N}$: $(1 + c)^n \ge 1 + nc$.
>
> *Base case* ($n = 1$): $(1 + c)^1 = 1 + 1 \cdot c$, so equality holds.
>
> *Inductive step.* Assume $(1 + c)^m \ge 1 + mc$. Now $(1 + c)^{m+1} = (1 + c)^m \cdot (1 + c) \ge (1 + mc)(1 + c)$. The inequality in the middle multiplies both sides of the hypothesis by $1 + c$. **This is legal only because $1 + c \ge 0$**, which is exactly what the hypothesis $c \ge -1$ gives; multiplying an inequality by a negative number reverses it. Expanding, $(1 + mc)(1 + c) = 1 + c + mc + mc^2 = 1 + (m + 1)c + mc^2 \ge 1 + (m + 1)c$, since $mc^2 \ge 0$. So $(1 + c)^{m+1} \ge 1 + (m + 1)c$, which is $P(m + 1)$. ∎
>
> *Numerical check.* For $c = \tfrac12$, $n = 4$: $(3/2)^4 = 81/16 = 5.0625 \ge 1 + 4 \cdot \tfrac12 = 3$.
>
> *The hypothesis matters.* For $c = -3$ and $n = 5$ we get $(1 - 3)^5 = (-2)^5 = -32$, but $1 + 5(-3) = -14$, and $-32 < -14$. The claim is false there. The proof breaks where it must: $1 + c = -2 < 0$ and the multiplication step flips the inequality.

### Common mistakes

An induction proof is a **logical chain with two links**, and removing either destroys it.

> **Warning 1.1: the missing base case.** Let $P(n)$ be "$n^2 + n$ is odd". The inductive step is perfectly valid: if $m^2 + m$ is odd, then $(m+1)^2 + (m+1) = (m^2 + m) + 2(m + 1)$ is odd plus even, hence odd. So $P(m) \Rightarrow P(m + 1)$ for every $m$. But $P(n)$ is false for every $n$: $n^2 + n = n(n+1)$ is a product of consecutive integers, hence even. The base case $P(1)$ says "$1 + 1 = 2$ is odd", which fails. The chain of implications has no first domino.

> **Warning 1.2: a step that is not valid for all $m$.** The inductive step must hold for *every* $m \in \mathbb{N}$, including the smallest ones. The famous "proof" that all horses have the same colour proves "any set of $m + 1$ horses has one colour" from the case of $m$ horses by removing one horse at a time and noting that two overlapping groups of $m$ horses share a horse. For $m = 1$ the two groups of one horse do not overlap, so the step from 1 horse to 2 horses fails, and with it the entire chain.

Induction does not have to start at 1. If $P(n)$ is claimed only for $n \ge n_0$, verify $P(n_0)$ as base case and apply the same step. Exercise 1.12 does this with $n_0 = 5$.

## 1.8 The AM–GM inequality: induction in a different shape

### The problem

The **arithmetic mean** of nonnegative numbers $x_1, \ldots, x_n$ is $\tfrac{x_1 + \cdots + x_n}{n}$ and their **geometric mean** is $\sqrt[n]{x_1 x_2 \cdots x_n}$. The geometric mean answers "what single number $g$ gives the same product, $g^n = x_1 \cdots x_n$?". The AM–GM inequality says the arithmetic mean is always at least as big. It is used constantly, for instance to bound products by sums, and the standard way to prove it shows that induction need not step from $n$ to $n + 1$ (18.100A, Recitation 1).

> **Theorem 1.5 (AM–GM).** For nonnegative real numbers $x_1, \ldots, x_n$: $\dfrac{x_1 + \cdots + x_n}{n} \ge \sqrt[n]{x_1 x_2 \cdots x_n}$.

Why is the ordinary step $n \to n + 1$ awkward? The right-hand side changes its root as well as its content when $n$ grows. The recitation therefore proves it in two moves: (i) for $n = 2^k$ by induction on $k$, then (ii) for general $n$ by padding.

### Step 1: the case $n = 2$

For $x_1, x_2 \ge 0$,
$$
\frac{x_1 + x_2}{2} - \sqrt{x_1 x_2} = \frac{x_1 - 2\sqrt{x_1}\sqrt{x_2} + x_2}{2} = \frac{(\sqrt{x_1} - \sqrt{x_2})^2}{2} \ge 0.
$$
(The recitation notes that this case was a homework problem.) For $n = 1$ the statement reads $x_1 \ge x_1$ and is trivial.

### Step 2: from $2^k$ to $2^{k+1}$

Assume the inequality holds for any $2^k$ nonnegative numbers. Let $x_1, \ldots, x_{2^{k+1}}$ be nonnegative and split them into two halves of $2^k$ numbers each. Write $a$ for the arithmetic mean of the first half and $g_1$ for its geometric mean, $b$ and $g_2$ for the second half. The hypothesis gives $a \ge g_1$ and $b \ge g_2$. The mean of all $2^{k+1}$ numbers is the mean of the two half-means:
$$
\frac{x_1 + \cdots + x_{2^{k+1}}}{2^{k+1}} = \frac{a + b}{2} \ge \frac{g_1 + g_2}{2} \ge \sqrt{g_1 g_2}.
$$
The first inequality adds $a \ge g_1$ and $b \ge g_2$; the second is the case $n = 2$. Finally $g_1 g_2 = \sqrt[2^k]{x_1 \cdots x_{2^k}} \cdot \sqrt[2^k]{x_{2^k + 1} \cdots x_{2^{k+1}}} = \big(x_1 \cdots x_{2^{k+1}}\big)^{1/2^k}$, so $\sqrt{g_1 g_2} = \big(x_1 \cdots x_{2^{k+1}}\big)^{1/2^{k+1}}$, the geometric mean of all the numbers. With the base case $k = 1$ ($n = 2$, Step 1), induction on $k$ proves AM–GM for all $n = 2^k$.

> **Worked example 1.9: four numbers**
>
> Take $(x_1, x_2, x_3, x_4) = (1, 4, 2, 8)$. The halves $(1, 4)$ and $(2, 8)$ have arithmetic means $a = 2.5$ and $b = 5$ and geometric means $g_1 = 2$ and $g_2 = 4$. The chain of the proof reads $\dfrac{1 + 4 + 2 + 8}{4} = \dfrac{2.5 + 5}{2} = 3.75 \ \ge\ \dfrac{2 + 4}{2} = 3 \ \ge\ \sqrt{2 \cdot 4} = \sqrt{8} \approx 2.828$, and indeed $\sqrt[4]{1 \cdot 4 \cdot 2 \cdot 8} = \sqrt[4]{64} = \sqrt{8}$.

### Step 3: any $n$, by padding

Let $n$ be arbitrary and choose $m = 2^k \ge n$. Let $\mu = \tfrac{x_1 + \cdots + x_n}{n}$ be the arithmetic mean of the original numbers and **pad** the list with $m - n$ extra copies of $\mu$: $x_{n+1} = \cdots = x_m = \mu$. The padding does not change the arithmetic mean:
$$
\frac{x_1 + \cdots + x_n + (m - n)\mu}{m} = \frac{n\mu + (m - n)\mu}{m} = \mu.
$$
Apply Step 2 (valid because $m = 2^k$) to the $m$ padded numbers:
$$
\mu \ge \sqrt[m]{x_1 \cdots x_n \cdot \mu^{m-n}}, \quad\text{so}\quad \mu^m \ge x_1 \cdots x_n \cdot \mu^{m-n}.
$$
If $\mu = 0$ then all the $x_i$ are $0$ (they are nonnegative with sum $0$) and AM–GM reads $0 \ge 0$. If $\mu > 0$, divide by $\mu^{m-n}$ to get $\mu^n \ge x_1 \cdots x_n$ and take $n$-th roots (the $n$-th root is increasing on $[0, \infty)$): $\mu \ge \sqrt[n]{x_1 \cdots x_n}$. ∎

> **Worked example 1.10: three numbers via four**
>
> Take $(x_1, x_2, x_3) = (1, 2, 9)$. Then $\mu = 12/3 = 4$. Padding to $m = 4$ numbers gives $(1, 2, 9, 4)$, whose mean is $16/4 = 4 = \mu$ and whose product is $72$. The four-number case gives $4^4 = 256 \ge 72$. Dividing by $\mu^{m-n} = 4^1 = 4$ gives $\mu^3 = 64 \ge 18 = x_1 x_2 x_3$, so $\mu = 4 \ge \sqrt[3]{18} \approx 2.621$.

AM–GM is the first of many inequalities in this course whose proof chains simple facts together. The second item of the recitation, a statement about suprema of products, belongs with the definition of the supremum in Chapter 2.

## 1.9 Cantor's idea of size

### The problem: comparing infinite collections

For finite sets, "same size" means "same number of elements", and you count. For infinite sets counting never ends, so we need a test that does not count. Cantor's answer, according to the lecture notes, is the one a shepherd could use: "two sets have the same size when you can pair each element in one set with a unique element in the other" (18.100A, Lecture 2). A shepherd with a field of sheep and a bag of pebbles does not count them. He moves one pebble for each sheep passing through the gate, and if no pebbles and no sheep are left over, the two collections match.

### The definition

> **Definition 1.7 (cardinality).** Sets $A$ and $B$ have the **same cardinality** if there exists a bijection $f : A \to B$. We write $\lvert A \rvert = \lvert B \rvert$.

Notice the logical form: "there exists a bijection". To show two sets have the same size, build one pairing. To show they do **not**, you must rule out *every possible* pairing, which is harder, and the real numbers will provide the first example.

The notation $\lvert A \rvert = \lvert B \rvert$ looks like an equation between numbers, but it is only shorthand for "there exists a bijection" (the lecturer stresses this: do not read $\lvert A\rvert$ as an absolute value; read it as "the size of $A$"). Being "same size" is an **equivalence relation**, as it should be for a sensible notion of equal size (Lebl, Section 0.3):

- *Reflexive:* the identity map $x \mapsto x$ is a bijection $A \to A$.
- *Symmetric:* if $f : A \to B$ is a bijection, so is $f^{-1} : B \to A$ (Theorem 1.3c).
- *Transitive:* if $f : A \to B$ and $g : B \to C$ are bijections, $g \circ f : A \to C$ is a bijection (Theorem 1.3a, b).

### Finite sets, and ordering sizes

> **Definition 1.8.** $A$ is **finite** with $\lvert A \rvert = n$ if there is a bijection $A \to \{1, 2, \ldots, n\}$ (and $\lvert\varnothing\rvert = 0$). A set that is not finite is **infinite**. We write
>
> - $\lvert A \rvert \le \lvert B \rvert$ if there exists an **injection** $A \to B$;
> - $\lvert A \rvert < \lvert B \rvert$ if $\lvert A \rvert \le \lvert B \rvert$ but $\lvert A \rvert \ne \lvert B \rvert$.

The number $n$ in "$\lvert A \rvert = n$" is well defined because of the **pigeonhole principle**: if $n > m$ there is no injection from $\{1, \ldots, n\}$ into $\{1, \ldots, m\}$ (some two of the $n$ "pigeons" must share one of the $m$ "holes"). In particular $\{1, \ldots, n\}$ and $\{1, \ldots, m\}$ are not in bijection when $n \ne m$. Lebl leaves the proof as an exercise (Exercise 0.3.5) and we use it without proof.

An injection $A \to B$ pairs every element of $A$ with its own element of $B$, perhaps leaving some elements of $B$ unpaired. That is exactly "$A$ is no bigger than $B$". For example $\{1, 2, 3\} \to \{a, b, c, d\}$, $1 \mapsto a$, $2 \mapsto b$, $3 \mapsto c$, is an injection, so $\lvert \{1,2,3\} \rvert \le \lvert \{a,b,c,d\} \rvert$, and since $3 \ne 4$ the two sets do not have the same size, so $\lvert\{1,2,3\}\rvert < \lvert\{a,b,c,d\}\rvert$.

### Countable sets

> **Definition 1.9.** If $\lvert A \rvert = \lvert \mathbb{N} \rvert$, the set $A$ is **countably infinite**. If $A$ is finite or countably infinite, $A$ is **countable**. Otherwise $A$ is **uncountable**.

A countably infinite set is one whose elements can be listed in a sequence $a_1, a_2, a_3, \ldots$ in which every element appears exactly once: the bijection $n \mapsto a_n$ is the list. Whether *uncountable* sets exist is the subject of Chapters 2 and 3.

### Part and whole

Finite experience says a proper part of a set is smaller than the whole. Definition 1.7 shows that for infinite sets this fails: the next section proves that $\mathbb{N}$ has the same cardinality as its proper subset $\{2, 4, 6, \ldots\}$. Lebl notes (without proof) that this is in fact a *characterisation* of infinite sets: a set is infinite exactly when it is in bijection with one of its proper subsets. That is the precise content of Feynman's remark.

## 1.10 The Cantor–Schröder–Bernstein theorem

### The problem

To prove $\lvert A \rvert = \lvert B \rvert$ we must construct a bijection, and constructing a bijection directly can be hard. But injections are often easy to find. Consider the question: is $\mathbb{N} \times \mathbb{N}$ (all pairs of natural numbers) as large as $\mathbb{N}$? It is easy to inject $\mathbb{N}$ into $\mathbb{N} \times \mathbb{N}$, by $n \mapsto (n, 1)$. Is there an injection back? And if there are injections in *both* directions, can we conclude the sets have the same size?

> **Theorem 1.6 (Cantor–Schröder–Bernstein).** If $\lvert A \rvert \le \lvert B \rvert$ and $\lvert B \rvert \le \lvert A \rvert$, then $\lvert A \rvert = \lvert B \rvert$. In other words: if there is an injection $f : A \to B$ and an injection $g : B \to A$, then there is a bijection $h : A \to B$.

For real numbers, "$a \le b$ and $b \le a$ implies $a = b$" is a basic fact. For sizes of sets the same statement is a *theorem*, and it is not obvious: there is no reason that two one-way pairings should combine into a perfect two-way one, especially for infinite sets. The lecture states the theorem without proof, calling it beyond the scope of the course (18.100A, Lecture 2 video), and Lebl states it without proof too. Because it drives everything in the rest of the chapter, here is a complete proof. **Beyond the course:** the proof below is the standard one, written out by the author; it is not part of the lecture notes.

### The idea

The map $f : A \to B$ uses up only *part* of $B$, and $g : B \to A$ uses up only part of $A$. The trouble is the elements of $A$ that $g$ misses. We split $A$ into two classes. On one class we use $f$ and on the other we use $g^{-1}$ (which makes sense there because $g$ is injective and those elements are values of $g$). The cleverness is in choosing the classes so that no element of $B$ is used twice and none is missed.

### The proof

**Proof of Theorem 1.6.** Let $f : A \to B$ and $g : B \to A$ be injections. Define subsets of $A$ one after another:

$$
A_0 = A \setminus g(B), \qquad A_{n+1} = g\big(f(A_n)\big) \ \text{ for } n \ge 0, \qquad X = A_0 \cup A_1 \cup A_2 \cup \cdots.
$$

In words: $A_0$ is the set of elements of $A$ that $g$ does not hit. $A_1$ is what you reach from $A_0$ by going to $B$ with $f$ and back with $g$, $A_2$ what you reach by repeating that, and so on. $X$ is everything reachable this way from the elements nobody hits. Define $h : A \to B$ by
$$
h(x) = \begin{cases} f(x) & \text{if } x \in X,\\ g^{-1}(x) & \text{if } x \notin X. \end{cases}
$$

*$h$ is well defined.* If $x \notin X$ then in particular $x \notin A_0$, so $x \in g(B)$: there is some $b \in B$ with $g(b) = x$, and since $g$ is injective this $b$ is unique. So $g^{-1}(x)$ makes sense.

*$h$ is injective.* Let $x, y \in A$ with $h(x) = h(y)$.

- If $x, y \in X$, then $f(x) = f(y)$, so $x = y$ since $f$ is injective.
- If $x, y \notin X$, then $g^{-1}(x) = g^{-1}(y)$; apply $g$ to get $x = y$.
- If $x \in X$ and $y \notin X$ (the case $x \notin X$, $y \in X$ is symmetric), then $f(x) = g^{-1}(y)$. Applying $g$ gives $g(f(x)) = y$. But $x \in A_n$ for some $n$, so $y = g(f(x)) \in g(f(A_n)) = A_{n+1} \subset X$, contradicting $y \notin X$. So this case cannot happen.

*$h$ is surjective.* Let $b \in B$ and consider $g(b) \in A$.

- If $g(b) \notin X$, then $h(g(b)) = g^{-1}(g(b)) = b$.
- If $g(b) \in X$, then $g(b) \in A_n$ for some $n$. It cannot be $n = 0$, because $A_0$ consists of elements *not* in $g(B)$ while $g(b) \in g(B)$. So $n = k + 1$ and $g(b) \in g(f(A_k))$: there is $a \in A_k$ with $g(b) = g(f(a))$. Since $g$ is injective, $b = f(a)$. And $a \in A_k \subset X$, so $h(a) = f(a) = b$.

In both cases $b$ is a value of $h$. Hence $h$ is a bijection and $\lvert A \rvert = \lvert B \rvert$. ∎

### A complete example

> **Worked example 1.11: running the construction**
>
> Let $A = B = \mathbb{N}$, with the injections $f(n) = 2n$ and $g(m) = 3m$. Neither is a bijection: $f$ misses the odd numbers and $g$ misses everything that is not a multiple of 3. Run the construction.
>
> - $g(B) = \{3, 6, 9, \ldots\}$, so $A_0 = \{n \in \mathbb{N} \mid 3 \nmid n\} = \{1, 2, 4, 5, 7, 8, \ldots\}$.
> - $A_1 = g(f(A_0)) = \{3 \cdot 2n \mid n \in A_0\} = 6A_0$, and generally $A_{k+1} = 6A_k$. So $X = \{ j \cdot 6^k \mid j \in \mathbb{N},\ 3 \nmid j,\ k \ge 0\}$.
> - $h(x) = 2x$ for $x \in X$ and $h(x) = x/3$ for $x \notin X$. (Every $x \notin X$ is a multiple of 3, as it must be.)
>
> The first twelve values are
>
> | $x$ | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |
> |---|---|---|---|---|---|---|---|---|---|---|---|---|
> | in $X$? | yes | yes | no | yes | yes | yes | yes | yes | no | yes | yes | yes |
> | $h(x)$ | 2 | 4 | 1 | 8 | 10 | 12 | 14 | 16 | 3 | 20 | 22 | 24 |
>
> Check three entries. $x = 6 = 1 \cdot 6^1$ lies in $A_1 \subset X$, so $h(6) = f(6) = 12$. $x = 3$ is a multiple of 3 and is neither in $A_0$ nor of the form $j \cdot 6^k$ with $k \ge 1$ (it is not even), so $3 \notin X$ and $h(3) = 3/3 = 1$. $x = 9$: likewise $9 \notin X$ and $h(9) = 3$. Since $h(1) = 2$ and $h(3) = 1$ and $h(9) = 3$, the values $1, 2, 3$ are each used exactly once, as required of a bijection. (The chapter's verification script checks by machine that $h$ takes different values at $x = 1, \ldots, 5000$ and that every $b \le 999$ is one of those values.)

<!-- visual:f1-3 -->

The figure draws this bijection as two columns of numbers with arrows from $A$ to $B$, colouring the numbers of $X$ (arrows follow $f$, doubling) differently from those not in $X$ (arrows follow $g^{-1}$, dividing by 3). Notice that the same number plays two roles: it is an element of $A$ on the left and a target in $B$ on the right, and that the two colours never collide at a target.

### Using the theorem

> **Worked example 1.12: $\mathbb{N} \times \mathbb{N}$ has the same size as $\mathbb{N}$**
>
> *Injection $\mathbb{N} \to \mathbb{N} \times \mathbb{N}$:* $n \mapsto (n, 1)$, which is injective since $(n, 1) = (m, 1)$ forces $n = m$.
>
> *Injection $\mathbb{N} \times \mathbb{N} \to \mathbb{N}$:* $(a, b) \mapsto 2^a 3^b$. It is injective by the uniqueness of prime factorisation: if $2^a 3^b = 2^c 3^d$ then comparing exponents of 2 gives $a = c$ and of 3 gives $b = d$. For example $(3, 2) \mapsto 8 \cdot 9 = 72$ and $(1, 1) \mapsto 6$.
>
> By Theorem 1.6, $\lvert \mathbb{N} \times \mathbb{N} \rvert = \lvert \mathbb{N} \rvert$. We never wrote down a bijection. (A bijection exists, by the theorem, and the diagonal listing $(1,1), (1,2), (2,1), (1,3), (2,2), (3,1), \ldots$ in Lebl's Example 0.3.31 is one.) The set of all pairs looks vastly larger than $\mathbb{N}$, as it contains infinitely many copies of $\mathbb{N}$, and still has the same size.

## 1.11 Countable sets: evens, odds, integers, rationals

This section builds the explicit bijections that the course asks for (18.100A, Lecture 2, Example 4, and Assignment 1).

### Even and odd numbers

**The even numbers.** Let $E = \{2n \mid n \in \mathbb{N}\}$. Define $f : \mathbb{N} \to E$, $f(n) = 2n$. *Injective:* $2n = 2m \Rightarrow n = m$. *Surjective:* every element of $E$ is of the form $2n$ for some $n \in \mathbb{N}$, which is exactly $f(n)$. So $\lvert E \rvert = \lvert \mathbb{N} \rvert$ (18.100A, Lecture 2, Example 4.1).

**The odd numbers.** Let $O = \{2n - 1 \mid n \in \mathbb{N}\}$ and $f(n) = 2n - 1$. Injective: $2n - 1 = 2m - 1 \Rightarrow n = m$. Surjective: an element of $O$ is by definition $2n - 1$ for some $n$. So $\lvert O \rvert = \lvert \mathbb{N} \rvert$ (Example 4.2).

Combining them, $\mathbb{N} = E \cup O$ with $E \cap O = \varnothing$ splits into two sets each of the same size as $\mathbb{N}$: "twice as many numbers as numbers".

### The integers

The notes list $\mathbb{Z}$ as $0, 1, -1, 2, -2, \ldots$, and that listing *is* the bijection. Written as a formula, $g : \mathbb{N} \to \mathbb{Z}$ with
$$
g(n) = \begin{cases} n/2 & \text{if } n \text{ is even},\\ -(n - 1)/2 & \text{if } n \text{ is odd}. \end{cases}
$$
The first values are $g(1) = 0$, $g(2) = 1$, $g(3) = -1$, $g(4) = 2$, $g(5) = -2$. The inverse is explicit: $z \in \mathbb{Z}$ with $z > 0$ is sent to $2z$ and $z \le 0$ is sent to $1 - 2z$. Check: $z = 2 \mapsto 4$, $z = -2 \mapsto 5$, $z = 0 \mapsto 1$ (matching the list). We check both compositions on the two cases. If $z > 0$, $2z$ is even so $g(2z) = z$. If $z \le 0$, $1 - 2z$ is odd and $g(1 - 2z) = -(1 - 2z - 1)/2 = z$. Conversely if $n$ is even, $g(n) = n/2 > 0$ and it is sent back to $2 \cdot n/2 = n$; if $n$ is odd, $g(n) = -(n-1)/2 \le 0$ and it is sent back to $1 + (n - 1) = n$. Both composites are the identity, so $g$ is a bijection and $\lvert \mathbb{Z} \rvert = \lvert \mathbb{N} \rvert$.

<!-- visual:f1-4 -->

The figure shows these pairings as three strips: $\mathbb{N}$ against the evens, against the odds, and against $\mathbb{Z}$, with the arrows drawn for the first eight values. Notice how in the third strip the arrows alternate between the positive and negative side of $\mathbb{Z}$, so that no integer is ever skipped.

### The positive rationals: a prime-factorisation bijection

The rational numbers sit densely on the number line: between any two there is another. One would expect $\mathbb{Q}$ to be far bigger than $\mathbb{N}$. Assignment 1 (Problem 6) shows $\lvert \{q \in \mathbb{Q} \mid q > 0\} \rvert = \lvert \mathbb{N} \rvert$ with a map built from prime factorisations, and it is worth understanding in detail.

**The input.** Write a positive rational number in lowest terms. By unique prime factorisation (which the assignment allows us to use without proof), every positive rational is a product of primes raised to **nonzero integer exponents**, positive exponents for the primes in the numerator, negative for those in the denominator, and the representation is unique. For example
$$
\frac{7}{12} = \frac{7}{2^2 \cdot 3} = 2^{-2} \cdot 3^{-1} \cdot 7^{1}, \qquad \frac{15}{2} = 2^{-1} \cdot 3^{1} \cdot 5^{1}.
$$
Only finitely many primes occur, and $1$ is the empty product.

**The map.** The assignment's map sends a positive rational $q$ with numerator primes $p_i$ (exponents $r_i$) and denominator primes $\ell_j$ (exponents $s_j$; the assignment calls these primes $q_j$, renamed here so they cannot be confused with the rational $q$) to the *natural number*
$$
f(q) = p_1^{2r_1} \cdots p_N^{2r_N} \cdot \ell_1^{2s_1 - 1} \cdots \ell_M^{2s_M - 1}, \qquad f(1) = 1.
$$
So an exponent $e > 0$ in the numerator becomes the even exponent $2e$, and an exponent $-s$ in the denominator becomes the odd exponent $2s - 1$. Define $\varphi : \mathbb{Z} \to \{0, 1, 2, \ldots\}$ by
$$
\varphi(e) = \begin{cases} 2e & e > 0,\\ 0 & e = 0,\\ -2e - 1 & e < 0. \end{cases}
$$
Then $f$ replaces each exponent $e$ of $q$ by $\varphi(e)$. Check: $\varphi(1) = 2$, $\varphi(2) = 4$, $\varphi(-1) = 1$, $\varphi(-2) = 3$, so the positive exponents go to the even numbers $2, 4, \ldots$, the negative exponents to the odd numbers $1, 3, \ldots$, and $0 \mapsto 0$. This is the same alternating trick as the bijection $\mathbb{N} \to \mathbb{Z}$ above, and $\varphi$ is a bijection from $\mathbb{Z}$ onto $\{0, 1, 2, \ldots\}$.

> **Worked example 1.13: running the map in both directions**
>
> *Forward.* $q = 7/12 = 2^{-2} \cdot 3^{-1} \cdot 7^{1}$. The exponents $-2, -1, 1$ become $\varphi(-2) = 3$, $\varphi(-1) = 1$, $\varphi(1) = 2$. So $f(7/12) = 2^3 \cdot 3^1 \cdot 7^2 = 8 \cdot 3 \cdot 49 = 1176$. Also $f(7) = 7^2 = 49$ and $f(1/7) = 7^1 = 7$.
>
> *Backward.* Which $q$ has $f(q) = 450$? Factor $450 = 2^1 \cdot 3^2 \cdot 5^2$. Each exponent is undone by $\varphi^{-1}$: the odd exponent 1 on the prime 2 is $\varphi(-1)$, so $2^{-1}$; the even exponent 2 on 3 is $\varphi(1)$, so $3^1$; likewise $5^1$. Hence $q = 3 \cdot 5 / 2 = 15/2$. Check: $f(15/2) = 3^2 \cdot 5^2 \cdot 2^1 = 9 \cdot 25 \cdot 2 = 450$.

<!-- visual:i1-2 -->

The interactive runs the map for any positive fraction and also runs it backwards from any natural number, showing the factorisation at each step. Start with $7/12$ and see $1176$; then try the natural number $450$ and see $15/2$. Notice that numbers whose prime exponents are all even (like $36$) always come from *whole numbers* ($36 = f(6)$, since $6 = 2 \cdot 3$ gives exponents $2, 2$ and $\varphi(1) = 2$), while any prime with an odd exponent in $n$ forces that prime into the denominator.

**Why $f$ is a bijection.** *Injective:* if $f(q) = f(q')$, the two sides have the same prime factorisation (uniqueness for natural numbers), so for every prime the exponents agree: $\varphi(e) = \varphi(e')$, hence $e = e'$ since $\varphi$ is injective. All exponents of $q$ and $q'$ agree, so $q = q'$ by uniqueness of the factorisation of positive rationals. *Surjective:* let $n \in \mathbb{N}$. Factor $n = \prod p^{a_p}$ (only finitely many $a_p > 0$; $n = 1$ gives the empty product). For each prime put $e_p = \varphi^{-1}(a_p)$ and let $q = \prod p^{e_p}$, a positive rational (finitely many $e_p \ne 0$ since $\varphi^{-1}(0) = 0$). Then $f(q) = n$. So $\lvert \{q \in \mathbb{Q} \mid q > 0\}\rvert = \lvert \mathbb{N} \rvert$.

### All of $\mathbb{Q}$

Let $r_n = f^{-1}(n)$ be the positive rational paired with $n$. Define $\rho : \mathbb{N} \to \mathbb{Q}$ by $\rho(1) = 0$, $\rho(2n) = r_n$, $\rho(2n + 1) = -r_n$. Each rational appears exactly once: $0$ at position 1, each positive rational $r_n$ at the even position $2n$, each negative rational $-r_n$ at the odd position $2n + 1 \ge 3$. So $\rho$ is a bijection and $\mathbb{Q}$ is countably infinite.

### What we did and did not show

We showed $\mathbb{N}$, $E$, $O$, $\mathbb{Z}$, $\mathbb{N} \times \mathbb{N}$ and $\mathbb{Q}$ all have the same size, which one might summarise as: at this level of precision there is only one "size of infinity" among them. We did **not** show that every infinite set has this size. Chapter 2 proves Cantor's theorem that a set is always strictly smaller than its power set, and Chapter 3 proves that $\mathbb{R}$ is uncountable.

> **Beyond the course: counting computer inputs.** Every finite string of 0s and 1s (including the empty string) can be read as a binary numeral after putting a 1 in front. The empty string gives "1", i.e. 1; "0" gives "10" = 2; "1" gives "11" = 3; "00" gives "100" = 4. Every positive integer has exactly one binary numeral and it begins with 1, so this is a bijection from the set of finite binary strings onto $\mathbb{N}$. Any program, file, or message written in a finite alphabet is such a string, so there are only countably many of them. After Chapter 3 shows that $\mathbb{R}$ is uncountable, this will mean that no list of programs can name every real number. We state this as a preview; it is not proved in this chapter.

## 1.12 Exercises

1. **(Concept)** Let $A = \{x \in \mathbb{Z} \mid x^2 < 20\}$ and $C = \{x \in \mathbb{Z} \mid \lvert x \rvert < 4\}$. List both sets, prove $C \subset A$ by element chasing, and decide whether the inclusion is proper.
2. **(Computation)** Let $U = \{1, \ldots, 20\}$, $A$ the even numbers in $U$, $B$ the multiples of 5 in $U$, and $C$ the primes in $U$. List $A \cup B$, $A \cap B$, $A \setminus B$, $(A \cup B)^c$, $A \cap C$ and $C \setminus A$. Then verify De Morgan's law 1 for $A$ and $B$ by computing $A^c \cap B^c$, and check the count $\lvert A \cup B \rvert = \lvert A \rvert + \lvert B \rvert - \lvert A \cap B \rvert$.
3. **(Proof)** Prove De Morgan's laws 2 and 4: $(B \cap C)^c = B^c \cup C^c$ and $A \setminus (B \cap C) = (A \setminus B) \cup (A \setminus C)$. (Adapted from Lebl, Exercise 0.3.1.)
4. **(Proof)** Prove $A \cap (B \cup C) = (A \cap B) \cup (A \cap C)$ and $A \cup (B \cap C) = (A \cup B) \cap (A \cup C)$. (Adapted from Assignment 1, Exercise 1, i.e. Lebl Exercise 0.3.6.)
5. **(Computation)** Let $f : \{1, \ldots, 8\} \to \{p, q, r, s, t\}$ be given by $f(1) = q$, $f(2) = s$, $f(3) = q$, $f(4) = p$, $f(5) = s$, $f(6) = r$, $f(7) = q$, $f(8) = p$. Compute $f(\{1, 2, 3\})$, $f(\{4, 8\})$, the range, $f^{-1}(\{q\})$, $f^{-1}(\{p, r\})$, $f^{-1}(\{t\})$ and $f^{-1}(\{q, s, t\})$. Is $f$ injective? Surjective? If we delete one element from the codomain, can $f$ become surjective?
6. **(Proof)** For $f : A \to B$ and $C, D \subset B$, prove $f^{-1}(C \cup D) = f^{-1}(C) \cup f^{-1}(D)$ and $f^{-1}(B \setminus C) = A \setminus f^{-1}(C)$. Check the second statement on the function of Exercise 5 with $C = \{p, q\}$.
7. **(Proof)** For $f : A \to B$ and $C, D \subset A$, prove (a) $f(C \cup D) = f(C) \cup f(D)$, (b) $f(C \cap D) \subset f(C) \cap f(D)$, and (c) equality holds in (b) for all $C, D$ if $f$ is injective. For $g(x) = x^2$ on $\mathbb{R}$ with $C = [-3, 0]$ and $D = [0, 2]$, compute both sides of (b). (Adapted from Lebl, Exercise 0.3.4.)
8. **(Proof)** Let $f : A \to B$ and $g : B \to C$. (a) Prove that if $g \circ f$ is injective then $f$ is injective. (b) Prove that if $g \circ f$ is surjective then $g$ is surjective. (c) Give an example where $g \circ f$ is bijective but neither $f$ nor $g$ is. (Adapted from Lebl, Exercise 0.3.10.)
9. **(Proof)** Prove by induction that $n < 2^n$ for all $n \in \mathbb{N}$. (Assignment 1, Exercise 2, i.e. Lebl Exercise 0.3.11.)
10. **(Proof)** Prove by induction that $n^3 + 5n$ is divisible by 6 for all $n \in \mathbb{N}$. Tabulate $n = 1, 2, 3, 4$ first. (Assignment 1, Exercise 4, i.e. Lebl Exercise 0.3.15.)
11. **(Proof)** Prove by induction that $\dfrac{1}{1 \cdot 2} + \dfrac{1}{2 \cdot 3} + \cdots + \dfrac{1}{n(n+1)} = \dfrac{n}{n+1}$ for all $n \in \mathbb{N}$, and check $n = 3$ by hand. (Adapted from Lebl, Exercise 0.3.13.)
12. **(Concept)** For which $n \in \mathbb{N}$ is $n^2 < 2^n$? Tabulate $n = 1, \ldots, 6$, then prove by induction, starting at the right base case, that the inequality holds for all $n$ beyond the last exception. (Adapted from Lebl, Exercise 0.3.17.)
13. **(Application)** (a) Use AM–GM for two numbers to show $x + \tfrac1x \ge 2$ for every $x > 0$. (b) Three positive numbers have sum 30. Show their product is at most 1000, and show that 1000 is attained. Test on $(5, 10, 15)$ and $(8, 10, 12)$. (c) Run the padding argument of Section 1.8 on $(1, 2, 3, 4, 10)$ with $m = 8$ and report each inequality.
14. **(Computation)** Give an explicit bijection from $\mathbb{N}$ onto each of (a) $\{n \in \mathbb{N} \mid n \ge 10\}$, (b) $\{3k \mid k \in \mathbb{N}\}$, (c) $\{k^2 \mid k \in \mathbb{N}\}$. Prove (a) is a bijection, and compute the preimage of 2026 in (a), of 2025 in (b) and of 144 in (c).
15. **(Proof)** Prove that the relation $\lvert A \rvert \le \lvert B \rvert$ is reflexive and transitive. Then use the Cantor–Schröder–Bernstein theorem to explain why it is also antisymmetric when $=$ means "same cardinality".
16. **(Computation)** Let $f$ be the prime-factorisation map of Section 1.11. Compute $f(9/10)$, $f(2/3)$ and $f(36)$. Find the positive rational $q$ with $f(q) = 360$. Which natural numbers are values of $f$ at integers?
17. **(Proof)** Suppose $A \subset B \subset C$ and $\lvert A \rvert = \lvert C \rvert$. Prove $\lvert B \rvert = \lvert C \rvert$. Apply this with $A = E$ (the evens) and $C = \mathbb{N}$ to show that the set of natural numbers that are even or prime has the same cardinality as $\mathbb{N}$.
18. **(Proof)** Run the Cantor–Schröder–Bernstein construction for $A = B = \mathbb{N}$ with $f(n) = n + 1$ and $g(m) = m + 1$. Find $A_0, A_1, A_2$, the set $X$, and the bijection $h$. Prove directly that $h$ is a bijection.
19. **(Proof)** Prove by induction on $n$ that a set with $n$ elements has exactly $2^n$ subsets, and list all subsets of $\{1, 2, 3\}$. (Assignment 1, Exercise 3, i.e. Lebl Exercise 0.3.12.)
20. **(Concept)** Give an example of a countably infinite collection of finite sets $A_1, A_2, A_3, \ldots$ whose union is not finite. Why does this not contradict the fact that the union of finitely many finite sets is finite? (Assignment 1, Exercise 5, i.e. Lebl Exercise 0.3.19.)

### Solutions

> **Solution 1.1**
>
> Since $4^2 = 16 < 20$ and $5^2 = 25 \ge 20$, $A = \{-4, -3, \ldots, 4\}$ has 9 elements. $C = \{-3, \ldots, 3\}$ has 7. *Element chasing:* if $x \in C$ then $\lvert x \rvert \le 3$, so $x^2 \le 9 < 20$ and $x \in A$. So $C \subset A$. The inclusion is proper: $4 \in A$ because $16 < 20$, but $4 \notin C$ because $\lvert 4 \rvert = 4 \not< 4$. Note $A \ne C$ even though both consist of "small" integers; equality needs both inclusions.

> **Solution 1.2**
>
> $A = \{2, 4, \ldots, 20\}$ (10 elements), $B = \{5, 10, 15, 20\}$, $C = \{2, 3, 5, 7, 11, 13, 17, 19\}$.
>
> $A \cup B = \{2, 4, 5, 6, 8, 10, 12, 14, 15, 16, 18, 20\}$ (12 elements). $A \cap B = \{10, 20\}$. $A \setminus B = \{2, 4, 6, 8, 12, 14, 16, 18\}$. $(A \cup B)^c = \{1, 3, 7, 9, 11, 13, 17, 19\}$ (8 elements). $A \cap C = \{2\}$. $C \setminus A = \{3, 5, 7, 11, 13, 17, 19\}$.
>
> $A^c$ = the odd numbers $\{1, 3, \ldots, 19\}$ and $B^c = U \setminus \{5, 10, 15, 20\}$. Their intersection is the odd numbers other than 5 and 15: $\{1, 3, 7, 9, 11, 13, 17, 19\} = (A \cup B)^c$, as law 1 says.
>
> Counting: $10 + 4 - 2 = 12 = \lvert A \cup B \rvert$.

> **Solution 1.3**
>
> *Law 2.* Let $x \in (B \cap C)^c$. Then $x \notin B \cap C$, so it is false that ($x \in B$ and $x \in C$); so $x \notin B$ or $x \notin C$. Hence $x \in B^c$ or $x \in C^c$, i.e. $x \in B^c \cup C^c$. Conversely, if $x \in B^c \cup C^c$, then $x \notin B$ or $x \notin C$, so $x$ is not in both, i.e. $x \notin B \cap C$ and $x \in (B \cap C)^c$.
>
> *Law 4.* Let $x \in A \setminus (B \cap C)$: $x \in A$ and $x \notin B \cap C$, so $x \notin B$ or $x \notin C$. If $x \notin B$, then $x \in A \setminus B$; if $x \notin C$, then $x \in A \setminus C$. Either way $x \in (A \setminus B) \cup (A \setminus C)$. Conversely, if $x \in A \setminus B$ then $x \in A$ and $x \notin B$, so $x \notin B \cap C$ and $x \in A \setminus (B \cap C)$; the case $x \in A \setminus C$ is identical. ∎
>
> Check with $A = \{1, \ldots, 9\}$, $B$ the evens and $C$ the multiples of 3: $B \cap C = \{6\}$, $A \setminus \{6\} = \{1,2,3,4,5,7,8,9\}$; and $(A \setminus B) \cup (A \setminus C) = \{1,3,5,7,9\} \cup \{1,2,4,5,7,8\} = \{1,2,3,4,5,7,8,9\}$.

> **Solution 1.4**
>
> *First identity.* If $x \in A \cap (B \cup C)$, then $x \in A$ and ($x \in B$ or $x \in C$). If $x \in B$, then $x \in A \cap B$; if $x \in C$, then $x \in A \cap C$. So $x \in (A \cap B) \cup (A \cap C)$. Conversely, if $x \in A \cap B$ then $x \in A$ and $x \in B \subset B \cup C$, so $x \in A \cap (B \cup C)$; the same for $x \in A \cap C$.
>
> *Second identity.* If $x \in A \cup (B \cap C)$: either $x \in A$, and then $x \in A \cup B$ and $x \in A \cup C$; or $x \in B \cap C$, and then $x \in B \subset A \cup B$ and $x \in C \subset A \cup C$. So $x \in (A \cup B) \cap (A \cup C)$. Conversely, let $x \in (A \cup B) \cap (A \cup C)$. If $x \in A$ we are done. If $x \notin A$, then $x \in A \cup B$ forces $x \in B$ and $x \in A \cup C$ forces $x \in C$, so $x \in B \cap C \subset A \cup (B \cap C)$. ∎

> **Solution 1.5**
>
> $f(\{1, 2, 3\}) = \{q, s\}$; $f(\{4, 8\}) = \{p\}$; range $= \{p, q, r, s\}$. $f^{-1}(\{q\}) = \{1, 3, 7\}$; $f^{-1}(\{p, r\}) = \{4, 8\} \cup \{6\} = \{4, 6, 8\}$; $f^{-1}(\{t\}) = \varnothing$; $f^{-1}(\{q, s, t\}) = \{1, 3, 7\} \cup \{2, 5\} = \{1, 2, 3, 5, 7\}$.
>
> Not injective: $f(1) = f(3) = q$. Not surjective: nothing maps to $t$. Deleting $t$ from the codomain makes $f$ surjective onto $\{p, q, r, s\}$, which is the range; it remains non-injective.

> **Solution 1.6**
>
> For $x \in A$: $x \in f^{-1}(C \cup D) \iff f(x) \in C \cup D \iff (f(x) \in C \text{ or } f(x) \in D) \iff (x \in f^{-1}(C) \text{ or } x \in f^{-1}(D)) \iff x \in f^{-1}(C) \cup f^{-1}(D)$.
>
> Also $x \in f^{-1}(B \setminus C) \iff f(x) \in B \text{ and } f(x) \notin C \iff x \notin f^{-1}(C)$ (note $f(x) \in B$ always holds) $\iff x \in A \setminus f^{-1}(C)$.
>
> Check: $C = \{p, q\}$ gives $f^{-1}(C) = \{4, 8\} \cup \{1, 3, 7\} = \{1, 3, 4, 7, 8\}$ and $A \setminus f^{-1}(C) = \{2, 5, 6\}$. On the other side $B \setminus C = \{r, s, t\}$ and $f^{-1}(\{r, s, t\}) = \{6\} \cup \{2, 5\} \cup \varnothing = \{2, 5, 6\}$. Equal.

> **Solution 1.7**
>
> (a) $y \in f(C \cup D) \iff y = f(x)$ for some $x \in C \cup D \iff y = f(x)$ for some $x \in C$, or $y = f(x)$ for some $x \in D \iff y \in f(C) \cup f(D)$.
>
> (b) If $y \in f(C \cap D)$, then $y = f(x)$ with $x \in C$ and $x \in D$. So $y \in f(C)$ (witness $x$) and $y \in f(D)$ (same witness).
>
> (c) Let $f$ be injective and $y \in f(C) \cap f(D)$. Then $y = f(x_1)$ with $x_1 \in C$ and $y = f(x_2)$ with $x_2 \in D$. Injectivity gives $x_1 = x_2$, so this point lies in $C \cap D$ and $y \in f(C \cap D)$.
>
> Example: $C \cap D = \{0\}$ so $g(C \cap D) = \{0\}$. But $g(C) = [0, 9]$ and $g(D) = [0, 4]$, so $g(C) \cap g(D) = [0, 4]$. The inclusion in (b) is very strict. (Reason: $g$ is not injective, and for instance $g(-1) = g(1) = 1$ puts $1 \in g(C) \cap g(D)$ although $-1 \in C$ and $1 \in D$ are different points.)

> **Solution 1.8**
>
> (a) Suppose $f(x_1) = f(x_2)$. Applying $g$ gives $(g \circ f)(x_1) = (g \circ f)(x_2)$, so $x_1 = x_2$ by injectivity of $g \circ f$.
>
> (b) Let $z \in C$. Surjectivity of $g \circ f$ gives $x \in A$ with $g(f(x)) = z$. Then $y = f(x) \in B$ satisfies $g(y) = z$.
>
> (c) Let $A = \{1\}$, $B = \{a, b\}$, $C = \{z\}$, $f(1) = a$, $g(a) = g(b) = z$. Then $g \circ f : \{1\} \to \{z\}$ is a bijection. But $f$ is not surjective (nothing maps to $b$) and $g$ is not injective ($g(a) = g(b)$).

> **Solution 1.9**
>
> $P(n)$: $n < 2^n$. *Base case:* $1 < 2 = 2^1$. *Step:* assume $m < 2^m$. Then $2^{m+1} = 2 \cdot 2^m > 2m$. Since $m \ge 1$ we have $2m = m + m \ge m + 1$. So $2^{m+1} > 2m \ge m + 1$, which is $P(m + 1)$. By induction $P(n)$ holds for all $n \in \mathbb{N}$. ∎ (Check: $m = 3$: $2^{4} = 16 > 6 \ge 4$.)

> **Solution 1.10**
>
> Table: $n = 1$: $1 + 5 = 6$; $n = 2$: $8 + 10 = 18 = 3 \cdot 6$; $n = 3$: $27 + 15 = 42 = 7 \cdot 6$; $n = 4$: $64 + 20 = 84 = 14 \cdot 6$.
>
> *Base case:* 6 is divisible by 6. *Step:* assume $6 \mid m^3 + 5m$. Expand $(m+1)^3 + 5(m+1) = m^3 + 3m^2 + 3m + 1 + 5m + 5 = (m^3 + 5m) + 3m(m + 1) + 6$. The first term is divisible by 6 by hypothesis, and the last obviously. The product $m(m+1)$ of two consecutive integers is even (one of them is even), say $m(m+1) = 2k$, so $3m(m+1) = 6k$ is divisible by 6. A sum of three multiples of 6 is a multiple of 6. ∎ (Check: $m = 3$: $42 + 3 \cdot 12 + 6 = 84$.)

> **Solution 1.11**
>
> Check $n = 3$: $\tfrac12 + \tfrac16 + \tfrac1{12} = \tfrac{6 + 2 + 1}{12} = \tfrac{9}{12} = \tfrac34 = \tfrac{3}{3+1}$.
>
> *Base case:* $\tfrac{1}{1 \cdot 2} = \tfrac12 = \tfrac{1}{1+1}$. *Step:* assume the formula for $m$. Then the sum up to $m + 1$ equals $\dfrac{m}{m+1} + \dfrac{1}{(m+1)(m+2)} = \dfrac{m(m+2) + 1}{(m+1)(m+2)} = \dfrac{m^2 + 2m + 1}{(m+1)(m+2)} = \dfrac{(m+1)^2}{(m+1)(m+2)} = \dfrac{m+1}{m+2}$. That is the formula for $m + 1$. ∎

> **Solution 1.12**
>
> $n = 1$: $1 < 2$ true. $n = 2$: $4 < 4$ false. $n = 3$: $9 < 8$ false. $n = 4$: $16 < 16$ false. $n = 5$: $25 < 32$ true. $n = 6$: $36 < 64$ true. So the exceptions are $n = 2, 3, 4$ and the inequality holds for $n = 1$ and for all $n \ge 5$.
>
> *Proof for $n \ge 5$.* Base case $n = 5$: $25 < 32$. Step: let $m \ge 5$ and assume $m^2 < 2^m$. Then $2^{m+1} = 2 \cdot 2^m > 2m^2$. Now $2m^2 - (m+1)^2 = m^2 - 2m - 1 = (m - 1)^2 - 2 \ge 16 - 2 > 0$ for $m \ge 5$, so $2m^2 > (m+1)^2$. Hence $2^{m+1} > (m+1)^2$. ∎ (The induction needs $m \ge 3$ only in the algebra, but the base case must be 5 because the inequality is false at 3 and 4.)

> **Solution 1.13**
>
> (a) For $x > 0$, $\tfrac1x > 0$ and AM–GM with two numbers gives $\tfrac{x + 1/x}{2} \ge \sqrt{x \cdot \tfrac1x} = 1$, so $x + \tfrac1x \ge 2$.
>
> (b) AM–GM for three numbers: $\tfrac{x + y + z}{3} = 10 \ge \sqrt[3]{xyz}$, so $xyz \le 10^3 = 1000$ (cube both sides; the cube is increasing on positive numbers). The value 1000 is attained at $x = y = z = 10$, which has sum 30 and product $10 \cdot 10 \cdot 10 = 1000$. Tests: $5 \cdot 10 \cdot 15 = 750 \le 1000$ and $8 \cdot 10 \cdot 12 = 960 \le 1000$.
>
> (c) $n = 5$, $\mu = (1 + 2 + 3 + 4 + 10)/5 = 4$. Pad with three 4s: the eight numbers $1, 2, 3, 4, 10, 4, 4, 4$ have mean $32/8 = 4 = \mu$ and product $1 \cdot 2 \cdot 3 \cdot 4 \cdot 10 \cdot 4^3 = 240 \cdot 64 = 15360$. The case $n = 8$ gives $\mu^8 = 4^8 = 65536 \ge 15360$. Dividing by $\mu^{m-n} = 4^3 = 64$: $\mu^5 = 1024 \ge 240 = x_1 \cdots x_5$. So $\mu = 4 \ge 240^{1/5} \approx 2.99$.

> **Solution 1.14**
>
> (a) $a(n) = n + 9$. *Injective:* $n + 9 = m + 9 \Rightarrow n = m$. *Surjective:* if $k \ge 10$ then $k - 9 \ge 1$ lies in $\mathbb{N}$ and $a(k - 9) = k$. Preimage of 2026: $n = 2026 - 9 = 2017$.
>
> (b) $b(n) = 3n$ (same two checks as for the evens). Preimage of 2025: $n = 2025/3 = 675$.
>
> (c) $c(n) = n^2$. Injective on $\mathbb{N}$: $n^2 = m^2$ with $n, m > 0$ gives $n = m$. Surjective by definition of the set of squares. Preimage of 144: $n = 12$.

> **Solution 1.15**
>
> *Reflexive:* the identity $A \to A$ is injective. *Transitive:* if $f : A \to B$ and $g : B \to C$ are injective, then $g \circ f : A \to C$ is injective (Theorem 1.3a). So $\lvert A \rvert \le \lvert B \rvert$ and $\lvert B \rvert \le \lvert C \rvert$ give $\lvert A \rvert \le \lvert C \rvert$.
>
> *Antisymmetric:* if $\lvert A \rvert \le \lvert B \rvert$ and $\lvert B \rvert \le \lvert A \rvert$, there are injections in both directions, so by Theorem 1.6 there is a bijection, i.e. $\lvert A \rvert = \lvert B \rvert$. Without that theorem, we would only have two injections and no reason to think a bijection exists.

> **Solution 1.16**
>
> $9/10 = 3^2 \cdot 2^{-1} \cdot 5^{-1}$. Exponents: $\varphi(2) = 4$ on 3, $\varphi(-1) = 1$ on 2 and on 5. So $f(9/10) = 3^4 \cdot 2 \cdot 5 = 81 \cdot 10 = 810$.
>
> $2/3 = 2^1 \cdot 3^{-1}$: $f(2/3) = 2^{2} \cdot 3^{1} = 12$.
>
> $36 = 2^2 \cdot 3^2$: $f(36) = 2^{4} \cdot 3^{4} = 16 \cdot 81 = 1296$.
>
> $360 = 2^3 \cdot 3^2 \cdot 5^1$. Undo $\varphi$: exponent 3 (odd) on 2 is $\varphi(-2)$, so $2^{-2}$; exponent 2 on 3 is $\varphi(1)$, so $3^1$; exponent 1 on 5 is $\varphi(-1)$, so $5^{-1}$. Hence $q = 3/(2^2 \cdot 5) = 3/20$. Check: $20 = 2^2 \cdot 5$, so $f(3/20) = 3^2 \cdot 2^3 \cdot 5^1 = 9 \cdot 8 \cdot 5 = 360$.
>
> Values at integers: an integer has all exponents $\ge 0$, and $\varphi(e)$ is even exactly when $e \ge 0$. So $n$ is $f(\text{integer})$ exactly when every prime in $n$ has an even exponent, i.e. $n$ is a perfect square. Check: $f(36) = 1296 = 36^2$, and in general $f(m) = m^2$ for $m \in \mathbb{N}$. The number 12 is not a square, consistent with $12 = f(2/3)$ where 2/3 is not an integer.

> **Solution 1.17**
>
> Let $h : A \to C$ be a bijection. The inclusion $B \hookrightarrow C$ ($b \mapsto b$) is injective, so $\lvert B \rvert \le \lvert C \rvert$. For the other direction use $h^{-1} : C \to A$ (a bijection by Theorem 1.3c) followed by the inclusion $A \hookrightarrow B$ (injective because $A \subset B$): the composition $C \to B$ is injective (Theorem 1.3a), so $\lvert C \rvert \le \lvert B \rvert$. By Theorem 1.6, $\lvert B \rvert = \lvert C \rvert$. ∎
>
> Application: let $P = \{n \in \mathbb{N} \mid n \text{ is even or } n \text{ is prime}\} = \{2, 3, 4, 5, 6, 7, 8, 10, 11, \ldots\}$. Every even number is in $P$, so $E \subset P \subset \mathbb{N}$, and $\lvert E \rvert = \lvert \mathbb{N} \rvert$ by the bijection $n \mapsto 2n$ of Section 1.11. The result just proved gives $\lvert P \rvert = \lvert \mathbb{N} \rvert$. We never had to write down a bijection $\mathbb{N} \to P$, which would require knowing where the primes are.

> **Solution 1.18**
>
> $g(\mathbb{N}) = \{2, 3, 4, \ldots\}$, so $A_0 = \{1\}$. $A_1 = g(f(A_0)) = g(f(1)) = g(2) = 3$, so $A_1 = \{3\}$. $A_2 = g(f(3)) = g(4) = 5$, so $A_2 = \{5\}$. In general $A_k = \{2k + 1\}$ (induction: $g(f(2k+1)) = 2k + 3$). So $X = \{1, 3, 5, \ldots\}$, the odd numbers.
>
> $h(x) = f(x) = x + 1$ for odd $x$; $h(x) = g^{-1}(x) = x - 1$ for even $x$. So $h(1) = 2$, $h(2) = 1$, $h(3) = 4$, $h(4) = 3$, $h(5) = 6$, $h(6) = 5$: $h$ swaps $2k - 1$ and $2k$.
>
> *Direct proof.* $h(h(x)) = x$ for every $x$: if $x$ is odd, $h(x) = x + 1$ is even and $h(x + 1) = x$; if $x$ is even, $h(x) = x - 1$ is odd and $h(x - 1) = x$. A function with $h \circ h = \mathrm{id}$ is its own inverse, hence a bijection. ∎ (Here a bijection was easy to see; the construction found it mechanically.)

> **Solution 1.19**
>
> *Base case* $n = 1$: a one-element set $\{a\}$ has exactly the subsets $\varnothing$ and $\{a\}$, and $2^1 = 2$. (The claim is also true for $n = 0$: $\varnothing$ has exactly one subset, itself, and $2^0 = 1$. Since $0 \notin \mathbb{N}$ in this book, that case is checked separately rather than used as the base of Theorem 1.4.)
>
> *Step.* Assume every set with $m$ elements has $2^m$ subsets, and let $A$ have $m + 1$ elements. Fix $a \in A$ and put $A' = A \setminus \{a\}$, which has $m$ elements. Every subset of $A$ is of exactly one of two kinds. (i) Subsets not containing $a$: these are exactly the subsets of $A'$, and there are $2^m$ of them. (ii) Subsets containing $a$: each has the form $S \cup \{a\}$ for a unique subset $S \subset A'$ (namely $S = (\text{subset}) \setminus \{a\}$), so these correspond one-to-one with the subsets of $A'$, and there are $2^m$ of them. Total: $2^m + 2^m = 2^{m+1}$. ∎
>
> For $\{1, 2, 3\}$ the $2^3 = 8$ subsets are $\varnothing$, $\{1\}$, $\{2\}$, $\{3\}$, $\{1, 2\}$, $\{1, 3\}$, $\{2, 3\}$, $\{1, 2, 3\}$.

> **Solution 1.20**
>
> Let $A_n = \{1, 2, \ldots, n\}$. Each $A_n$ is finite and there are countably many (one for each $n \in \mathbb{N}$). Their union is $\bigcup_{n=1}^\infty A_n = \mathbb{N}$, which is infinite: if there were a bijection $\mathbb{N} \to \{1, \ldots, k\}$ for some $k$, restricting it to the $k + 1$ distinct elements $1, \ldots, k + 1$ would give an injection $\{1, \ldots, k + 1\} \to \{1, \ldots, k\}$, which the pigeonhole principle of Section 1.9 forbids. Another example: $A_n = \{n\}$.
>
> There is no contradiction: finite unions of finite sets are finite (for $A_1 \cup \cdots \cup A_k$ in our example the union is just $A_k$, with $k$ elements). The argument for finite unions is an induction on the number of sets and it breaks down at "infinitely many": induction proves statements for each *finite* $k$, never for "all at once".

## 1.13 Summary

You now own the three tools of the opening section. **Sets** are described by their elements, and set equality is proved by double inclusion; De Morgan's laws turn complements of unions into intersections of complements, and every identity is proved by element chasing. **Functions** relate sets, and images and preimages behave very differently: preimages commute with unions, intersections and complements, images only with unions. Injective, surjective and bijective functions are the three ways a function can be well behaved, and compositions and inverses of bijections are bijections. **Induction** proves infinitely many statements from a base case and a step, and its validity rests on the well-ordering axiom for $\mathbb{N}$. The AM–GM inequality showed that the step need not be from $n$ to $n + 1$.

Finally, **cardinality** replaces counting by pairing: $\lvert A \rvert = \lvert B \rvert$ means a bijection exists, and $\lvert A \rvert \le \lvert B \rvert$ means an injection exists. The Cantor–Schröder–Bernstein theorem says that injections in both directions give a bijection. With it and explicit bijections we found that $\mathbb{N}$, the evens, the odds, $\mathbb{Z}$, $\mathbb{N} \times \mathbb{N}$ and $\mathbb{Q}$ all have the same size.

- A set is determined by its elements; prove $A = B$ by showing $A \subset B$ and $B \subset A$.
- De Morgan: $(B \cup C)^c = B^c \cap C^c$ and $(B \cap C)^c = B^c \cup C^c$; the same holds with $A \setminus$ in place of the complement.
- $f^{-1}$ of a set is always defined; $f^{-1}(C \cap D) = f^{-1}(C) \cap f^{-1}(D)$, but $f(C \cap D) \subset f(C) \cap f(D)$ can be strict.
- Induction needs both a base case and a step valid for every $m$; hypotheses (like $c \ge -1$ in Bernoulli's inequality) are used in the step.
- $\lvert A \rvert = \lvert B \rvert$ means "there is a bijection"; $\lvert A \rvert \le \lvert B \rvert$ means "there is an injection"; Cantor–Schröder–Bernstein ties them together.
- Countable means finite or in bijection with $\mathbb{N}$; $\mathbb{Q}$ is countable, and the existence of uncountable sets is the next step of the course.

## Sources

Course materials (MIT OpenCourseWare, 18.100A Real Analysis, Fall 2020, https://ocw.mit.edu/courses/18-100a-real-analysis-fall-2020/):

- Lecture 1, "Sets, Set Operations, and Mathematical Induction" (complete lecture notes and video transcript): sets, symbols, subsets, De Morgan's laws, well-ordering, the induction theorem, the geometric sum and Bernoulli's inequality.
- Lecture 2, "Cantor's Theory of Cardinality (Size)" (complete lecture notes and video transcript): functions, images and preimages, injective/surjective/bijective, cardinality, the Cantor–Schröder–Bernstein theorem (stated, not proved), countable sets, Example 4.
- Assignment 1, Problem 6 (the prime-factorisation map for the positive rationals; Section 1.11 and Exercise 1.16 are adapted from it with different numbers) and Exercises 1 to 5 (Lebl 0.3.6, 0.3.11, 0.3.12, 0.3.15, 0.3.19, adapted as Exercises 1.4, 1.9, 1.19, 1.10 and 1.20).
- Recitation 1 (the AM–GM inequality by induction on powers of two and padding).

Supplementary (not a course lecture, but assigned reading in Assignment 1): Jiří Lebl, *Basic Analysis: Introduction to Real Analysis*, Volume I, Section 0.3 "Basic set theory" (images and preimages, injections, cardinality, countable sets, and Exercises 0.3.1, 0.3.4, 0.3.10, 0.3.13, 0.3.17 adapted for Exercises 1.3, 1.7, 1.8, 1.11, 1.12; Lebl proves the union part of Proposition 0.3.15 and leaves the rest as Exercise 0.3.3; Theorem 1.2 and the complement part of Exercise 1.6 supply that rest).

Author-supplied (beyond the course): the two introductory proofs about real numbers (Claims A and B) in Section 1.2, the full proof of the Cantor–Schröder–Bernstein theorem in Section 1.10 and the Worked example 1.11 built on it, the $2^a 3^b$ application in Worked example 1.12, the formula-level presentation of the prime-factorisation map through the bijection $\varphi$, the binary-string remark, the warnings about missing base cases, and Exercises 1.1, 1.2, 1.5, 1.13 to 1.15, 1.17 and 1.18.
