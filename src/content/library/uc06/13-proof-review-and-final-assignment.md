## 13.1 Seven problems, one skill

The last piece of graded work in 18.100A in Fall 2020 was a Final Assignment dated December 6, 2020: seven problems worth 15 points each, open book and open notes, to be "written in complete sentences where appropriate". At first sight the seven problems look like a random sample of the course. One asks you to write down negations. One asks for examples. One introduces a word, *compact*, that the lectures never defined. Others ask for a Taylor estimate, an improper integral and a statement about translated functions.

Look again and they test one skill: reading a definition precisely enough to use it. Every definition in analysis is a string of quantifiers ("for every", "there exists") followed by an inequality. To prove that an object satisfies the definition, you play the string from left to right. To prove that it does *not*, you play the negated string. To show that a theorem needs one of its hypotheses, you build an object that satisfies every hypothesis but one. Almost every proof in this book has been one of those three moves, decorated with the triangle inequality, Bolzano–Weierstrass, the Mean Value Theorem and integration by parts.

This chapter is a cumulative review organised around that skill. It works through every problem of the Final Assignment and the examples of the recitation "Final Exam Review", in the course's order, and pauses on each to name the strategy being used. Where an earlier chapter already proved a result, we cite it and spend the space on what is new: the negations as a mechanical procedure, sequential compactness, the integral form of the Taylor remainder, improper integrals, uniform convergence of translates, and the habit of reviewing a proof line by line.

| Final Assignment problem | What it asks | Main tool | Where in this book |
|---|---|---|---|
| 1 (i)–(iii) | Negate continuity, uniform continuity, uniform convergence | Quantifier rules | Section 13.3; also 7.9, 8.6, 11.5 |
| 2(a) | Examples defeating Min–Max and the IVT | Break one hypothesis | Section 13.4; also 8.3, 8.4 |
| 2(b) | Product of continuous functions | Add and subtract, $\varepsilon$ management | Section 13.5; also Theorem 7.15 |
| 3 | $[a, b]$ and $f([a, b])$ are compact | Bolzano–Weierstrass, sequences | Section 13.6 |
| 4 | Differentiable implies continuous; $x^2\sin(1/x)$ | Definition of the derivative | Section 13.7; also 9.3 |
| 5 | Taylor bound for $e^x$; integral remainder | Taylor's theorem, integration by parts | Section 13.8 |
| 6 | $\int_0^1 x\log x\,dx$; limits of integrals | Improper integral as a limit | Section 13.9; also 12.3 |
| 7 | Pointwise but not uniform; translates $f(x + \frac1n)$ | Negation, Mean Value Theorem | Sections 13.3 and 13.10 |

The recitation's own to-do list was shorter: continuity and uniform continuity, derivatives from the definition, and pointwise versus uniform convergence. It also warned that the exam could include material from the first half of the course, the Mean Value Theorem, the Fundamental Theorem of Calculus, the Intermediate Value Theorem and L'Hôpital's rule. We will meet all of them.

## 13.2 Reading a definition: quantifiers, order and dependence

### A definition is a sentence with moving parts

Take the definition of continuity from Chapter 7 (Definition 7.4) and write every quantifier explicitly. Let $S \subseteq \mathbb{R}$ and $f : S \to \mathbb{R}$. Then $f$ is **continuous at** $c \in S$ if

$$
\forall \varepsilon > 0 \;\; \exists \delta > 0 \;\; \forall x \in S : \quad \lvert x - c \rvert < \delta \;\Longrightarrow\; \lvert f(x) - f(c) \rvert < \varepsilon .
$$

The symbol $\forall$ reads "for all" and $\exists$ reads "there exists". The arrow $\Longrightarrow$ reads "implies": the statement $P \Longrightarrow Q$ is true unless $P$ is true and $Q$ is false. The colon separates the quantifiers from the condition they govern.

Three facts about this sentence matter more than anything else in the course.

1. Each variable may depend on every variable quantified to its *left*, and on nothing to its right. Here $\delta$ is chosen after $\varepsilon$ and $c$ are known, so $\delta = \delta(\varepsilon, c)$ is allowed to depend on both.
2. A variable introduced by $\forall$ is a challenge you do not control: your argument must work for every value. A variable introduced by $\exists$ is your reply: you must produce it, usually by a formula.
3. Two quantifiers of the *same* kind next to each other can be swapped ("for all $x$, for all $c$" is the same as "for all $c$, for all $x$"). Quantifiers of *different* kinds cannot.

### Moving one quantifier changes the meaning

The recitation puts the difference between continuity and uniform continuity exactly here. A function is continuous on $S$ if it is continuous at every point, which in one line is

$$
\forall c \in S \;\; \forall \varepsilon > 0 \;\; \exists \delta > 0 \;\; \forall x \in S : \quad \lvert x - c \rvert < \delta \;\Longrightarrow\; \lvert f(x) - f(c) \rvert < \varepsilon .
$$

Uniform continuity on $S$ (Definition 8.3) moves "$\forall c \in S$" to the right of the $\delta$:

$$
\forall \varepsilon > 0 \;\; \exists \delta > 0 \;\; \forall c \in S \;\; \forall x \in S : \quad \lvert x - c \rvert < \delta \;\Longrightarrow\; \lvert f(x) - f(c) \rvert < \varepsilon .
$$

Nothing else changed. But now $\delta$ is chosen before $c$ is known, so $\delta$ may depend on $\varepsilon$ (and on $f$ and $S$) but not on $c$. As the recitation notes put it, since the "$\forall x_0$" comes after the "$\delta$", the $\delta$ cannot depend on $x_0$.

The same movement separates pointwise from uniform convergence of a sequence of functions $f_n : S \to \mathbb{R}$ (Definitions 11.2 and 11.3):

$$
\begin{aligned}
\text{pointwise:}\quad & \forall x \in S \;\; \forall \varepsilon > 0 \;\; \exists M \in \mathbb{N} \;\; \forall n \ge M : \quad \lvert f_n(x) - f(x) \rvert < \varepsilon ,\\
\text{uniform:}\quad & \forall \varepsilon > 0 \;\; \exists M \in \mathbb{N} \;\; \forall x \in S \;\; \forall n \ge M : \quad \lvert f_n(x) - f(x) \rvert < \varepsilon .
\end{aligned}
$$

In the pointwise version, $M = M(x, \varepsilon)$; in the uniform one, $M = M(\varepsilon)$ serves every point at once. The recitation summarises the parallel in a two-column table, which we extend slightly.

| | Uniform continuity | Uniform convergence |
|---|---|---|
| Object | one function $f$ | a sequence $f_n$ and a limit $f$ |
| The reply | a radius $\delta$ | an index $M$ |
| "Uniform" means | the same $\delta$ works for every point $c$ | the same $M$ works for every point $x$ |
| Weaker relative | continuity at each point | pointwise convergence |
| Typical failure | $x^2$ on $\mathbb{R}$, $\frac1x$ on $(0, 1)$ | $x^n$ on $(0, 1)$ |

### The game picture, and where it breaks

A helpful way to read a quantifier string is as a game between a sceptic and a prover. The sceptic chooses every $\forall$-variable, the prover every $\exists$-variable, in the order written; the prover wins if the final inequality holds. A statement is true exactly when the prover has a winning *strategy*. For continuity at $c$, the sceptic names $\varepsilon$; the prover answers with $\delta$; the sceptic picks any $x$ within $\delta$ of $c$; the prover wins if $\lvert f(x) - f(c) \rvert < \varepsilon$.

The picture is accurate about order: the prover's $\delta$ may use $\varepsilon$ because $\varepsilon$ was announced first. It is misleading in one way. A game suggests a finite exchange you could play out and watch, but the prover's strategy must defeat *all* challenges simultaneously, infinitely many of them. You cannot establish continuity by testing a thousand values of $\varepsilon$ on a computer. A proof is a formula for the reply, valid for every challenge, together with an argument that it wins.

> **Worked example 13.1: watching $\delta$ depend on $c$**
>
> Let $f(x) = x^2$ on $\mathbb{R}$ and fix $c \in \mathbb{R}$. We show $f$ is continuous at $c$ and record what the reply $\delta$ depends on.
>
> *Scratch work.* We need $\lvert x^2 - c^2 \rvert = \lvert x - c \rvert\,\lvert x + c \rvert$ small. The factor $\lvert x - c \rvert$ is controlled by $\delta$. The factor $\lvert x + c \rvert$ is not small, but it is bounded if $x$ stays near $c$: if $\lvert x - c \rvert < 1$, the triangle inequality gives $\lvert x + c \rvert = \lvert (x - c) + 2c \rvert \le \lvert x - c \rvert + 2\lvert c \rvert < 1 + 2\lvert c \rvert$.
>
> *Proof.* Let $\varepsilon > 0$ and put $\delta = \min\big(1, \frac{\varepsilon}{2\lvert c \rvert + 1}\big)$. If $\lvert x - c \rvert < \delta$, then $\lvert x - c \rvert < 1$, so $\lvert x + c \rvert < 2\lvert c \rvert + 1$, and therefore $\lvert x^2 - c^2 \rvert < \delta\,(2\lvert c \rvert + 1) \le \varepsilon$.
>
> *Numbers.* For $\varepsilon = 0.1$: at $c = 3$, $\delta = \frac{0.1}{7} \approx 0.0142857$; at $c = 30$, $\delta = \frac{0.1}{61} \approx 0.0016393$; at $c = 300$, $\delta = \frac{0.1}{601} \approx 0.00016639$. The reply shrinks as $\lvert c \rvert$ grows, and it shrinks to $0$ as $\lvert c \rvert \to \infty$. Section 13.3 proves that this is not a weakness of our formula: no single $\delta$ works for all $c$, so $x^2$ is not uniformly continuous on $\mathbb{R}$.
>
> *Sanity check at $c = 3$.* Take $x = 3 + 0.014$, just inside the radius. Then $x^2 - 9 = 0.014 \cdot 6.014 = 0.084196 < 0.1$.

## 13.3 Negation as a mechanical procedure (Final Assignment, Problem 1)

### The four rules

Problem 1 of the Final Assignment asks you to "complete the following negations" for three definitions. Lecture 14 gave the recipe: every "for all" becomes "there exists", every "there exists" becomes "for all", and the final condition is negated. It is worth stating the rules precisely, because the final condition usually contains a hidden implication.

> **Key idea: rules for negating a statement**
>
> 1. $\text{not}\,(\forall x \in A : P(x))$ is $\exists x \in A : \text{not}\,P(x)$.
> 2. $\text{not}\,(\exists x \in A : P(x))$ is $\forall x \in A : \text{not}\,P(x)$.
> 3. $\text{not}\,(P \Longrightarrow Q)$ is "$P$ and not $Q$".
> 4. $\text{not}\,(a < b)$ is $a \ge b$, and $\text{not}\,(a \le b)$ is $a > b$.
>
> The *range* of a quantifier is never negated: "$\forall \varepsilon > 0$" becomes "$\exists \varepsilon > 0$", not "$\exists \varepsilon \le 0$".

Why rule 3? The implication $P \Longrightarrow Q$ fails in exactly one situation: when $P$ holds and $Q$ does not. Why the remark about ranges? "For every positive $\varepsilon$ the property holds" is false exactly when *some positive* $\varepsilon$ violates it; what happens for negative $\varepsilon$ is irrelevant to both statements.

A quick check that rule 1 is right, with a finite set: "every element of $\{2, 4, 7\}$ is even" is false, and its negation "some element of $\{2, 4, 7\}$ is odd" is true, witnessed by 7.

### Problem 1(i): not continuous at a point

Start from the continuity string of Section 13.2 and apply the rules one quantifier at a time, working from left to right:

$$
\begin{aligned}
&\forall \varepsilon > 0 \;\; \exists \delta > 0 \;\; \forall x \in S : \ \big(\lvert x - c \rvert < \delta \Rightarrow \lvert f(x) - f(c) \rvert < \varepsilon\big)\\
\text{not:}\quad &\exists \varepsilon > 0 \;\; \text{not}\,\big(\exists \delta > 0 \;\; \forall x \in S : \ \ldots\big)\\
&\exists \varepsilon > 0 \;\; \forall \delta > 0 \;\; \text{not}\,\big(\forall x \in S : \ \ldots\big)\\
&\exists \varepsilon > 0 \;\; \forall \delta > 0 \;\; \exists x \in S : \ \text{not}\,\big(\lvert x - c \rvert < \delta \Rightarrow \lvert f(x) - f(c) \rvert < \varepsilon\big)\\
&\exists \varepsilon > 0 \;\; \forall \delta > 0 \;\; \exists x \in S : \ \lvert x - c \rvert < \delta \ \text{ and } \ \lvert f(x) - f(c) \rvert \ge \varepsilon .
\end{aligned}
$$

> **Negation 13.1 (Final Assignment, Problem 1(i))**
>
> Let $S \subseteq \mathbb{R}$. A function $f : S \to \mathbb{R}$ is **not continuous at** $c \in S$ if there exists $\varepsilon_0 > 0$ such that for every $\delta > 0$ there exists $x \in S$ with $\lvert x - c \rvert < \delta$ and $\lvert f(x) - f(c) \rvert \ge \varepsilon_0$.

The subscript in $\varepsilon_0$ is the course's convention for a fixed "bad epsilon" (Chapter 7). In words: one tolerance that no radius can meet.

### Problem 1(ii): not uniformly continuous

The same four steps applied to the uniform continuity string, with the pair "$\forall c \in S\ \forall x \in S$" becoming "$\exists c \in S\ \exists x \in S$":

> **Negation 13.2 (Final Assignment, Problem 1(ii))**
>
> Let $S \subseteq \mathbb{R}$. A function $f : S \to \mathbb{R}$ is **not uniformly continuous on** $S$ if there exists $\varepsilon_0 > 0$ such that for every $\delta > 0$ there exist $x, c \in S$ with $\lvert x - c \rvert < \delta$ and $\lvert f(x) - f(c) \rvert \ge \varepsilon_0$.

Compare with Negation 13.1. There the point $c$ was fixed in advance and only $x$ could move with $\delta$. Here *both* points may be chosen after $\delta$ is known. That extra freedom is why a function can be continuous at every point and still fail to be uniformly continuous: the bad pairs may run away (to infinity for $x^2$) or crowd towards a missing endpoint (towards 0 for $\frac1x$ on $(0, 1)$, Theorem 8.8).

### Problem 1(iii): not uniformly convergent

For uniform convergence the condition after the quantifiers has no implication in it: "$\forall n \ge M$" is a bounded quantifier, and the range "$n \ge M$" is kept.

> **Negation 13.3 (Final Assignment, Problem 1(iii); Lecture 24)**
>
> Let $S \subseteq \mathbb{R}$. A sequence of functions $f_n : S \to \mathbb{R}$ does **not converge uniformly** to $f : S \to \mathbb{R}$ if there exists $\varepsilon_0 > 0$ such that for every $M \in \mathbb{N}$ there exist $n \ge M$ and $x \in S$ with $\lvert f_n(x) - f(x) \rvert \ge \varepsilon_0$.

This is Negation 11.1 of Chapter 11. In the Lecture 24 video Rodriguez reads it aloud in the same words: there exists some bad $\varepsilon_0$ so that for every $M$ there exist $n \ge M$ and a point $x$ in $S$ where the gap is at least $\varepsilon_0$.

> **Warning: four classic slips in negations**
>
> 1. Writing "$\exists \varepsilon \le 0$": the range is not negated. For $\varepsilon \le 0$ the inequality $\lvert f(x) - f(c) \rvert < \varepsilon$ is false even at $x = c$, so the original property fails for every such $\varepsilon$ and this "negation" would be true for every function: it says nothing.
> 2. Negating the implication as "$\lvert x - c \rvert \ge \delta$ and $\lvert f(x) - f(c) \rvert \ge \varepsilon_0$": points far from $c$ are irrelevant to continuity. The bad point must be *close*.
> 3. Dropping "$n \ge M$" in Negation 13.3 and writing "for every $M$ there is $x$ with $\lvert f_M(x) - f(x) \rvert \ge \varepsilon_0$". This is a stronger statement (it demands failure at every index). Proving it would be enough to show non-uniform convergence, but it is not the negation: a function sequence can fail to converge uniformly while $f_M$ is close to $f$ at some indices $M$, so you may not assume it when you are *given* that convergence is not uniform.
> 4. Leaving $\varepsilon_0$ to depend on $\delta$ or $M$. In every negation above, $\varepsilon_0$ comes first; it must be one number fixed before the challenge.

### Using the negations

A negation is a recipe for a proof. Name $\varepsilon_0$. Let the challenge ($\delta$ or $M$) be arbitrary. Produce the bad point or points by a formula in terms of the challenge. Verify the two inequalities.

> **Worked example 13.2: $\sin(1/x)$ is not continuous at 0 (Negation 13.1)**
>
> Let $f(x) = \sin(1/x)$ for $x \ne 0$ and $f(0) = 0$, on $S = \mathbb{R}$. We use the calculus facts that $\sin\big(\frac{\pi}{2} + 2\pi k\big) = 1$ for every integer $k$.
>
> Take $\varepsilon_0 = \frac12$. Let $\delta > 0$. By the Archimedean property choose an integer $k \ge 1$ with $k > \frac{1}{2\pi\delta}$, and put $x = \frac{1}{\pi/2 + 2\pi k}$. Then $0 < x < \frac{1}{2\pi k} < \delta$, so $\lvert x - 0 \rvert < \delta$, and $\lvert f(x) - f(0) \rvert = \lvert \sin(\frac{\pi}{2} + 2\pi k) - 0 \rvert = 1 \ge \frac12$. Both inequalities hold, so $f$ is not continuous at 0.
>
> *Numbers.* For $\delta = 0.01$ we need $k > \frac{1}{0.02\pi} \approx 15.915$, so $k = 16$ and $x = \frac{1}{\pi/2 + 32\pi} \approx 0.0097942$, which is indeed less than $0.01$.

> **Worked example 13.3: $x^2$ is not uniformly continuous on $\mathbb{R}$ (Negation 13.2)**
>
> The recitation says $x^2$ is not uniformly continuous but does not prove it rigorously. Here is a proof. Take $\varepsilon_0 = 1$. Let $\delta > 0$. Choose $c = \frac1\delta$ and $x = c + \frac{\delta}{2}$. Then $\lvert x - c \rvert = \frac\delta2 < \delta$ and
>
> $\lvert x^2 - c^2 \rvert = (x - c)(x + c) = \frac\delta2\Big(\frac2\delta + \frac\delta2\Big) = 1 + \frac{\delta^2}{4} \ge 1 = \varepsilon_0 .$
>
> *Why this choice?* Worked example 13.1 showed that the gap over a radius $\delta$ at $c$ is about $2\lvert c \rvert\delta$. Choosing $c = 1/\delta$ makes $2c \cdot \frac\delta2 = 1$, exactly the size we want. *Numbers.* For $\delta = 0.001$: $c = 1000$, $x = 1000.0005$, and $x^2 - c^2 = 1.00000025$.

The interactive below lets you play the uniform continuity game yourself. You choose $\varepsilon$ and $\delta$ and then drag the point $c$; the display shows the worst gap $\lvert f(x) - f(c) \rvert$ over all $x$ with $\lvert x - c \rvert < \delta$. For $x^2$, notice that however small you make $\delta$, dragging $c$ far enough to the right turns the status red: that is Negation 13.2 in action. Switch to $\frac{1}{1 + x^2}$ (the function of the recitation's Problem 10, treated in Section 13.5) and notice that once $\delta$ is below the guaranteed value $\varepsilon/0.6495$, no position of $c$ turns the status red.

<!-- visual:i13-1 -->

> **Worked example 13.4: $x^n$ on $(0, 1)$, pointwise but not uniform (Negation 13.3; Final Assignment, Problem 7(a))**
>
> Problem 7(a) asks for continuous functions on $(0, 1)$ converging pointwise to a *continuous* function, but not uniformly. Take $f_n(x) = x^n$ on $S = (0, 1)$ and $f = 0$.
>
> *Pointwise.* For fixed $x \in (0, 1)$, $x^n \to 0$ (Theorem 4.7). So $f_n \to 0$ pointwise, and the limit, the constant $0$, is continuous. (On $[0, 1]$ the limit would jump at $x = 1$; removing the endpoint removes the jump but not the difficulty.)
>
> *Not uniform.* Take $\varepsilon_0 = \frac14$. Let $M \in \mathbb{N}$. Choose $n = M$ and $x = \big(\frac12\big)^{1/M}$, which lies in $(0, 1)$ because its $M$th power $\frac12$ does. Then $\lvert f_M(x) - 0 \rvert = \frac12 \ge \frac14$.
>
> *The picture.* Every graph $x^n$ climbs to values near 1 as $x \to 1^-$, so $\sup_{x \in (0, 1)} \lvert f_n(x) - 0 \rvert = 1$ for every $n$: the graphs never enter the tube of half-width $\frac14$ around 0. *Numbers.* For $M = 10$, $x = 0.5^{0.1} \approx 0.933033$ and $x^{10} = 0.5$.

The explanation the problem wants is exactly this picture: the graphs converge at each fixed point, but the place where $f_n$ is still far from $0$ moves towards the missing endpoint 1 as $n$ grows. Exercise 13.5 gives a second answer, a bump that slides towards the missing endpoint 0 and keeps its height.

## 13.4 Examples that stop theorems (Final Assignment, Problems 2(a) and 4(a)(ii))

### What a counterexample must do

A theorem has hypotheses $H_1, \ldots, H_k$ and a conclusion $C$. To show that the hypothesis $H_1$ cannot be dropped, you need one object that satisfies $H_2, \ldots, H_k$ and fails $C$. Two things go wrong in practice: the example accidentally fails another hypothesis too (then it shows nothing about $H_1$), or the conclusion accidentally holds. So every counterexample deserves a checklist: list each hypothesis and tick it, then exhibit the failure of the conclusion.

Problem 2(a) asks for "explanation, but not a formal proof". That means the checklist, in sentences.

### Problem 2(a)(i): breaking "closed" in the Min–Max theorem

The Min–Max theorem (Theorem 8.2) says a continuous function on a closed bounded interval $[a, b]$ attains an absolute maximum and minimum. Problem 2(a)(i) asks for a continuous function on $(0, 1)$ with neither.

> **Worked example 13.5: no maximum, no minimum**
>
> Let $f(x) = x$ on $(0, 1)$.
>
> *Hypotheses kept.* $f$ is continuous (polynomials are continuous, Theorem 7.17), the domain is bounded, and $f$ is even bounded: $0 < f(x) < 1$.
>
> *Conclusion fails.* Suppose $f$ had an absolute maximum at $d \in (0, 1)$. The point $\frac{d + 1}{2}$ also lies in $(0, 1)$ and $f\big(\frac{d + 1}{2}\big) = \frac{d + 1}{2} > d = f(d)$, a contradiction. Similarly $\frac{d}{2} \in (0, 1)$ beats any proposed minimum at $d$. The supremum 1 and infimum 0 of the values exist, but they would be attained only at the missing endpoints.
>
> *Which hypothesis broke.* Only closedness of the domain. In the proof of Theorem 8.2, a maximising sequence $x_n$ with $f(x_n) \to 1$ is forced to converge to $1$, outside the domain, so continuity at the limit cannot be used.

Notice what the example does *not* prove: that every continuous function on $(0, 1)$ lacks extrema. The function $\sin(1/x)$ is continuous on $(0, 1)$ and attains the maximum 1 (at $x = \frac{2}{\pi} \approx 0.6366$) and the minimum $-1$ (at $x = \frac{2}{3\pi} \approx 0.2122$). Dropping a hypothesis removes the guarantee; it does not guarantee failure.

### Problem 2(a)(ii): breaking "continuous" in the IVT

Problem 2(a)(ii) asks for a function on $[0, 1]$ with an absolute minimum at 0, an absolute maximum at 1, and a value $y$ strictly between $f(0)$ and $f(1)$ that $f$ never takes. Bolzano's IVT (Theorem 8.4) forbids this for continuous functions, so continuity must go.

> **Worked example 13.6: a staircase that skips values**
>
> Let $h(x) = \frac{\lfloor 2x \rfloor}{2}$ on $[0, 1]$, where $\lfloor t \rfloor$ is the largest integer $\le t$. Concretely, $h(x) = 0$ for $0 \le x < \frac12$, $h(x) = \frac12$ for $\frac12 \le x < 1$, and $h(1) = 1$.
>
> *Min and max.* The only values are $0$, $\frac12$ and $1$. So $h(0) = 0$ is an absolute minimum and $h(1) = 1$ is an absolute maximum.
>
> *A skipped value.* $y = \frac14$ lies in $(h(0), h(1)) = (0, 1)$, but it is none of $0, \frac12, 1$. So $\frac14$ is not in the range. So are all the values in $(0, \frac12)$ and $(\frac12, 1)$: the range is the three-point set $\{0, \frac12, 1\}$.
>
> *Which hypothesis broke.* Continuity, at $x = \frac12$ and at $x = 1$. Exercise 13.3 proves the discontinuity at $\frac12$ with Negation 13.1.

Chapter 8 (Section 8.4) used a different example, a line with a jump; any function with a jump inside $[0, 1]$ and the right endpoint values will do.

### Problem 4(a): differentiable implies continuous, not conversely

Problem 4(a)(i) asks for the proof of Theorem 9.4: if $f : (a, b) \to \mathbb{R}$ is differentiable at $c$, then $f$ is continuous at $c$. The proof is one line once the right identity is written down. For $x \ne c$,

$$
f(x) - f(c) = \frac{f(x) - f(c)}{x - c}\cdot (x - c) .
$$

As $x \to c$ the first factor tends to $f'(c)$ (definition of the derivative) and the second to $0$, so by the product law for limits of functions (Theorem 7.10) the left side tends to $f'(c)\cdot 0 = 0$. Hence $\lim_{x \to c} f(x) = f(c)$, which is continuity at $c$ (Theorem 7.13). The trick of *multiplying and dividing by the same nonzero quantity* is the derivative-world version of "add and subtract", which Section 13.5 uses for products.

Problem 4(a)(ii) asks for a function showing that the converse is false. The standard answer is $f(x) = \lvert x \rvert$ on $(-1, 1)$ at $c = 0$: it is continuous (it satisfies $\lvert\, \lvert x \rvert - \lvert c \rvert\, \rvert \le \lvert x - c \rvert$), but the difference quotient $\frac{\lvert h \rvert}{h}$ is $1$ for $h > 0$ and $-1$ for $h < 0$, so the two one-sided limits are $1$ and $-1$ and the derivative does not exist at 0. Chapter 9 went much further: Weierstrass's function (Theorem 9.10) is continuous everywhere and differentiable nowhere.

> **Key idea: counterexample checklist**
>
> State the theorem. Pick the hypothesis to break. Build the simplest object that keeps every other hypothesis. Tick each kept hypothesis explicitly. Show the conclusion fails with an explicit witness (a point, a value, an $\varepsilon_0$).

## 13.5 Managing epsilons: products and a uniform estimate

### Problem 2(b): the product of continuous functions

Problem 2(b) asks: if $f, g : S \to \mathbb{R}$ are continuous at $c \in S$, prove that the product $fg$ is continuous at $c$. Chapter 7 already proved this (Theorem 7.15) through sequences: if $x_n \to c$ then $f(x_n) \to f(c)$ and $g(x_n) \to g(c)$, so the product law for sequences (Theorem 4.12) gives $f(x_n)g(x_n) \to f(c)g(c)$, and Theorem 7.13(3) converts this back into continuity. That is a complete and acceptable answer. Here we give the direct $\varepsilon$–$\delta$ proof instead, because it shows in miniature every technique of "epsilon management" that analysis proofs use.

*Scratch work.* We must make $\lvert f(x)g(x) - f(c)g(c) \rvert$ small, and we control only the two differences $\lvert f(x) - f(c) \rvert$ and $\lvert g(x) - g(c) \rvert$. The standard move is to **add and subtract** a mixed term, here $f(x)g(c)$:

$$
f(x)g(x) - f(c)g(c) = f(x)\big(g(x) - g(c)\big) + g(c)\big(f(x) - f(c)\big) .
$$

(Check by expanding: $f(x)g(x) - f(x)g(c) + g(c)f(x) - g(c)f(c)$, and the middle terms cancel.) The second term is a fixed number $g(c)$ times a small difference: fine. The first term is a small difference times $f(x)$, which *moves* with $x$. We need a bound on $\lvert f(x) \rvert$ for $x$ near $c$, and continuity supplies it: with tolerance $1$, there is a radius on which $\lvert f(x) - f(c) \rvert < 1$, hence $\lvert f(x) \rvert < \lvert f(c) \rvert + 1$. Finally, each term should be made smaller than $\frac\varepsilon2$.

> **Theorem 13.1 (product of continuous functions; Final Assignment, Problem 2(b))**
>
> Let $S \subseteq \mathbb{R}$ and let $f, g : S \to \mathbb{R}$ be continuous at $c \in S$. Then $fg : S \to \mathbb{R}$ is continuous at $c$.

**Proof.** Let $\varepsilon > 0$. Put $A = \lvert f(c) \rvert + 1$ and $B = \lvert g(c) \rvert + 1$; both are at least 1, so dividing by them is safe even when $f(c)$ or $g(c)$ is $0$.

- By continuity of $f$ at $c$ with tolerance $1$, there is $\delta_1 > 0$ such that $x \in S$, $\lvert x - c \rvert < \delta_1$ imply $\lvert f(x) - f(c) \rvert < 1$, and therefore $\lvert f(x) \rvert \le \lvert f(x) - f(c) \rvert + \lvert f(c) \rvert < A$.
- By continuity of $g$ at $c$ with tolerance $\frac{\varepsilon}{2A}$, there is $\delta_2 > 0$ such that $\lvert x - c \rvert < \delta_2$ implies $\lvert g(x) - g(c) \rvert < \frac{\varepsilon}{2A}$.
- By continuity of $f$ at $c$ with tolerance $\frac{\varepsilon}{2B}$, there is $\delta_3 > 0$ such that $\lvert x - c \rvert < \delta_3$ implies $\lvert f(x) - f(c) \rvert < \frac{\varepsilon}{2B}$.

Let $\delta = \min(\delta_1, \delta_2, \delta_3) > 0$, and let $x \in S$ with $\lvert x - c \rvert < \delta$. All three conclusions hold, so by the identity above and the triangle inequality,

$$
\begin{aligned}
\lvert f(x)g(x) - f(c)g(c) \rvert &\le \lvert f(x) \rvert\,\lvert g(x) - g(c) \rvert + \lvert g(c) \rvert\,\lvert f(x) - f(c) \rvert\\
&< A\cdot\frac{\varepsilon}{2A} + B\cdot\frac{\varepsilon}{2B} = \varepsilon .
\end{aligned}
$$

(In the second line we used $\lvert f(x) \rvert < A$ and $\lvert g(c) \rvert < B$. Strictness is safe: the second term is at most $\lvert g(c) \rvert\frac{\varepsilon}{2B} \le \frac\varepsilon2$, while the first is strictly less than $\frac\varepsilon2$, because if $g(x) = g(c)$ it is $0$, and otherwise it is a product of a number less than $A$ and a positive number less than $\frac{\varepsilon}{2A}$.) Hence $fg$ is continuous at $c$. $\blacksquare$

> **Worked example 13.7: running the recipe for $x \cdot x$ at $c = 3$**
>
> Take $f(x) = g(x) = x$, $c = 3$ and $\varepsilon = 0.1$. Then $A = B = 4$.
>
> $\delta_1$: $\lvert x - 3 \rvert < 1$ gives $\lvert x \rvert < 4$, so $\delta_1 = 1$. $\delta_2$: we need $\lvert x - 3 \rvert < \frac{0.1}{8} = 0.0125$, so $\delta_2 = 0.0125$. $\delta_3$: the same, $0.0125$. So $\delta = 0.0125$.
>
> *Check.* If $\lvert x - 3 \rvert < 0.0125$ then $\lvert x + 3 \rvert < 6.0125$ and $\lvert x^2 - 9 \rvert < 0.0125 \cdot 6.0125 = 0.07515625 < 0.1$.
>
> *Comparison.* Worked example 13.1 found the larger radius $\frac{0.1}{7} \approx 0.0142857$ for the same function and tolerance. Both are correct. The general recipe is more cautious because it cannot use the special structure $x^2 - 9 = (x - 3)(x + 3)$. Any smaller $\delta$ than a working one also works, so there is never a prize for the largest $\delta$.

> **Key idea: epsilon management**
>
> 1. Add and subtract a mixed term to split the quantity into pieces that each contain one controlled difference.
> 2. Bound every factor that is not small, using continuity with tolerance 1 (local boundedness) if it moves with $x$.
> 3. Aim each of $k$ pieces at $\frac{\varepsilon}{k}$; use $\lvert t \rvert + 1$ rather than $\lvert t \rvert$ in denominators to avoid dividing by zero.
> 4. Take the minimum of finitely many radii (never of infinitely many: an infimum of positive numbers can be 0).
> 5. End by checking that the chain of inequalities really ends in "$< \varepsilon$".

### The recitation's Problem 10: a uniform estimate

The recitation's Problem 10 asks for a proof that $f(x) = \frac{1}{x^2 + 1}$ is uniformly continuous on $\mathbb{R}$. Here the challenge is different: the radius may not depend on the point. So we need an estimate of the form $\lvert f(x) - f(c) \rvert \le K\lvert x - c \rvert$ with one constant $K$ for all $x, c$. That is a Lipschitz estimate (Definition 8.4), and Lipschitz implies uniform continuity (Theorem 8.11).

Combine the fractions over a common denominator:

$$
f(x) - f(c) = \frac{(c^2 + 1) - (x^2 + 1)}{(x^2 + 1)(c^2 + 1)} = \frac{(c - x)(c + x)}{(x^2 + 1)(c^2 + 1)} .
$$

So $\lvert f(x) - f(c) \rvert = \lvert x - c \rvert\cdot Q(x, c)$, where $Q(x, c) = \frac{\lvert x + c \rvert}{(x^2 + 1)(c^2 + 1)}$. We need a bound on $Q$ that holds for all $x$ and $c$. Split with the triangle inequality and drop a factor $\ge 1$ from each denominator:

$$
Q(x, c) \le \frac{\lvert x \rvert}{(x^2 + 1)(c^2 + 1)} + \frac{\lvert c \rvert}{(x^2 + 1)(c^2 + 1)} \le \frac{\lvert x \rvert}{x^2 + 1} + \frac{\lvert c \rvert}{c^2 + 1} \le \frac12 + \frac12 = 1 .
$$

The last step is the inequality $\frac{\lvert t \rvert}{t^2 + 1} \le \frac12$, which is $2\lvert t \rvert \le t^2 + 1$, which is $(\lvert t \rvert - 1)^2 \ge 0$. Hence $\lvert f(x) - f(c) \rvert \le \lvert x - c \rvert$ for all $x, c$. Given $\varepsilon > 0$, the choice $\delta = \varepsilon$ works for every $c$ at once: if $\lvert x - c \rvert < \delta$ then $\lvert f(x) - f(c) \rvert \le \lvert x - c \rvert < \varepsilon$.

> **Warning: a slip in the written solution**
>
> The recitation notes argue that $Q(x, c)$ is bounded by some constant $B$ (because it is continuous and tends to 0 at infinity) and then set "$\delta = B\varepsilon$". With that choice the final chain reads $\lvert f(x) - f(c) \rvert \le B\lvert x - c \rvert < B\delta = B^2\varepsilon$, which is less than $\varepsilon$ only if $B \le 1$. The correct choice is $\delta = \varepsilon/B$, giving $B\delta = \varepsilon$. Also, "continuous and tends to 0 at infinity, hence bounded" is a statement about a function of *two* variables that the course has not proved; the explicit bound $B = 1$ above avoids it. Reviewing a proof means checking exactly this kind of line.

How good is the constant 1? Since $f$ is differentiable with $f'(x) = -\frac{2x}{(x^2 + 1)^2}$, Theorem 9.19 says the best Lipschitz constant is $\sup \lvert f' \rvert$. Setting the derivative of $\frac{2x}{(1 + x^2)^2}$ to zero for $x > 0$ gives $2(1 + x^2) - 8x^2 = 0$, so $x^2 = \frac13$, and the maximum is

$$
\frac{2/\sqrt3}{(4/3)^2} = \frac{9}{8\sqrt3} = \frac{3\sqrt3}{8} \approx 0.649519 .
$$

So $\delta = \varepsilon/0.6495$ also works, and nothing larger is guaranteed by a Lipschitz argument. For $\varepsilon = 0.01$ the two choices are $\delta = 0.01$ and $\delta \approx 0.015396$. This is the "guaranteed $\delta$" shown in Interactive i13-1.

## 13.6 Sequential compactness (Final Assignment, Problem 3)

### The pattern behind three theorems

Look back at three proofs in Chapter 8: that a continuous function on $[a, b]$ is bounded (Theorem 8.1), that it attains its maximum (Theorem 8.2), and that it is uniformly continuous (Theorem 8.10, proved in Lecture 17). Each proof did the same four things. It produced a sequence of points in $[a, b]$; it used Bolzano–Weierstrass to extract a convergent subsequence; it used closedness of $[a, b]$ to keep the limit inside the interval; and it applied continuity *at that limit*. Lecture 17 calls this the "philosophy" of combining the sequential form of continuity with Bolzano–Weierstrass, and the lecturer remarks that the closed bounded interval could be replaced by "what's called a compact set, which I may put in the assignment". He did. Problem 3 of the Final Assignment defines the property and asks for its two basic facts.

> **Definition 13.1 (compact set; Final Assignment, Problem 3)**
>
> A set $K \subseteq \mathbb{R}$ is **compact** if for every sequence $\{x_n\}$ of elements of $K$ there exist a subsequence $\{x_{n_k}\}$ and a point $x \in K$ such that $\lim_{k \to \infty} x_{n_k} = x$. In words: every sequence in $K$ has a subsequence converging *in* $K$.

Other books call this property *sequential compactness* and define compactness through open covers (Lebl, Section 7.4). For subsets of $\mathbb{R}$ the two definitions agree (Lebl, Theorem 7.4.11, supplementary); in this chapter "compact" always means Definition 13.1.

*Intuition.* A compact set is one a sequence cannot escape from. There are two ways to escape: run off to infinity, or converge to a point that is missing from the set. Compactness rules out both. Think of a room with walls (bounded) and no gaps in the walls (closed). Where the analogy breaks: compactness does not stop a sequence from wandering forever inside the room without converging, like $(-1)^n$ in $[-1, 1]$; it only promises that *some* subsequence settles down.

### Examples and non-examples

The definition is a "for every sequence there exists" statement, so its negation (by the rules of Section 13.3) is: $K$ is **not compact** if there is a sequence in $K$ such that *no* subsequence converges to a point of $K$. Each non-example below names one such sequence.

- $(0, 1]$ is not compact: $x_n = \frac1n$ converges to $0$, so every subsequence converges to $0$ too (Theorem 4.8), and $0 \notin (0, 1]$. A subsequence cannot converge to two limits (Theorem 4.3), so none converges in the set.
- $[0, \infty)$ is not compact: $x_n = n$. Every subsequence $x_{n_k} = n_k \ge k$ is unbounded, and convergent sequences are bounded (Theorem 4.4).
- $\mathbb{Q} \cap [0, 2]$ is not compact: the decimal truncations $1, 1.4, 1.41, 1.414, \ldots$ of $\sqrt2$ are rational and converge to $\sqrt2$, which is irrational (Chapter 2), so no subsequence converges to a point of the set.
- Every finite set $\{a_1, \ldots, a_m\}$ is compact: a sequence with only $m$ possible values takes one of them, say $a_j$, for infinitely many indices $n_1 < n_2 < \cdots$, and the constant subsequence $x_{n_k} = a_j$ converges to $a_j$.

The first example is closed-but-not-quite (missing an endpoint), the second unbounded, the third full of holes. Exercise 13.8 proves that these are the only ways to fail: a compact subset of $\mathbb{R}$ is closed and bounded.

### Problem 3(a): closed bounded intervals are compact

The Final Assignment's hint points to "a theorem named after two men, one with an Italian surname and the other with a German surname": Bolzano–Weierstrass (Theorem 5.6).

> **Theorem 13.2 (Final Assignment, Problem 3(a))**
>
> If $a < b$, then $[a, b]$ is compact.

**Proof.** Let $\{x_n\}$ be a sequence of elements of $[a, b]$. Then $a \le x_n \le b$ for every $n$, so the sequence is bounded. By the Bolzano–Weierstrass theorem it has a convergent subsequence: there are indices $n_1 < n_2 < \cdots$ and a real number $x$ with $x_{n_k} \to x$. It remains to show $x \in [a, b]$. For every $k$, $a \le x_{n_k} \le b$, and limits preserve non-strict inequalities (Theorem 4.11), so $a \le x \le b$. $\blacksquare$

Both halves of "closed and bounded" were used: boundedness to apply Bolzano–Weierstrass, closedness (in the form "limits of points of $[a, b]$ stay in $[a, b]$", Theorem 4.16) to keep the limit inside. The same proof, word for word, shows that every closed and bounded set is compact.

### Problem 3(b): continuous images of $[a, b]$ are compact

> **Theorem 13.3 (Final Assignment, Problem 3(b))**
>
> Let $a < b$ and let $f : [a, b] \to \mathbb{R}$ be continuous. Then $f([a, b]) = \{ f(x) : x \in [a, b] \}$ is compact.

**Proof.** Let $\{y_n\}$ be a sequence of elements of $f([a, b])$. By definition of the image, for each $n$ there is a point $x_n \in [a, b]$ with $f(x_n) = y_n$; choose one. By Theorem 13.2 there are a subsequence $\{x_{n_k}\}$ and a point $x \in [a, b]$ with $x_{n_k} \to x$. Since $f$ is continuous at $x$, the sequential criterion (Theorem 7.13(3)) gives $f(x_{n_k}) \to f(x)$. But $f(x_{n_k}) = y_{n_k}$, so $\{y_{n_k}\}$, which is a subsequence of $\{y_n\}$ because it uses the same increasing indices $n_k$, converges to $f(x)$, and $f(x) \in f([a, b])$ because $x \in [a, b]$. $\blacksquare$

Read the proof for its structure. The given sequence lives in the *target*; we pulled it back to the *domain* (choosing preimages), used compactness there, and pushed the convergent subsequence forward with continuity. Nothing about $[a, b]$ was used except its compactness, so the same proof shows that the continuous image of any compact set is compact (Exercise 13.10).

There is a second proof. By Theorem 8.5, $f([a, b])$ is the closed interval $[m, M]$ between the minimum and maximum values, and closed intervals are compact by Theorem 13.2 (if $m = M$ the image is a single point, a finite set). That proof leans on the Min–Max theorem and the IVT. The first proof is more economical and more general, and it can even be run backwards: Exercise 13.9 derives the Min–Max theorem from Theorem 13.3.

> **Worked example 13.8: following one sequence through the proof**
>
> Let $f(x) = x^2 + x$ on $[-2, 2]$ and $x_n = (-1)^n\big(1 + \frac1n\big)$, so $x_1 = -2$, $x_2 = 1.5$, $x_3 = -\frac43$, $x_4 = 1.25$. The image sequence $y_n = f(x_n)$ begins $y_1 = 2$, $y_2 = 3.75$, $y_3 = \frac49 \approx 0.4444$, $y_4 = 2.8125$.
>
> *The image sequence diverges.* For even $n$, $x_n = 1 + \frac1n \to 1$ and $y_n \to f(1) = 2$; for odd $n$, $x_n \to -1$ and $y_n \to f(-1) = 0$. Two subsequences with different limits rule out convergence (Theorem 4.8).
>
> *The proof's subsequence.* Choosing $n_k = 2k$ gives $x_{n_k} = 1 + \frac{1}{2k} \to 1 \in [-2, 2]$ and $y_{n_k} = f(x_{n_k}) \to 2 \in f([-2, 2])$. For instance $y_{20} = 1.05^2 + 1.05 = 2.1525$.
>
> *The image itself.* $f(x) = (x + \frac12)^2 - \frac14$, so the minimum on $[-2, 2]$ is $-\frac14$ at $x = -\frac12$ and the maximum is $f(2) = 6$. Hence $f([-2, 2]) = [-\frac14, 6]$, compact as promised.

The figure shows the same example. On the left, the points $x_n$ hop between neighbourhoods of $-1$ and $1$ inside $[-2, 2]$; the even-indexed ones are highlighted. On the right, their images under $f$ hop between neighbourhoods of $0$ and $2$, and the highlighted images converge to $f(1) = 2$, a point of the image interval $[-\frac14, 6]$. Notice that the subsequence is chosen in the domain and then carried across by $f$; that is the whole proof.

<!-- visual:f13-1 -->

### The subsequence argument, revisited

With compactness in hand, the Lecture 17 proof that continuity on $[a, b]$ implies uniform continuity (Theorem 8.10) becomes short, and it shows the three strategies of this chapter working together: contradiction, negation, and subsequences.

> **Theorem 13.4 (Theorem 8.10 in the language of compactness)**
>
> Let $K \subseteq \mathbb{R}$ be compact and $f : K \to \mathbb{R}$ continuous. Then $f$ is uniformly continuous on $K$.

**Proof.** Suppose not. By Negation 13.2 there is $\varepsilon_0 > 0$ such that for every $\delta > 0$ there are $x, c \in K$ with $\lvert x - c \rvert < \delta$ and $\lvert f(x) - f(c) \rvert \ge \varepsilon_0$. Apply this with $\delta = \frac1n$ for each $n \in \mathbb{N}$ to obtain $x_n, c_n \in K$ with $\lvert x_n - c_n \rvert < \frac1n$ and $\lvert f(x_n) - f(c_n) \rvert \ge \varepsilon_0$. By compactness some subsequence $x_{n_k}$ converges to a point $p \in K$. The *same* indices give $c_{n_k} = x_{n_k} + (c_{n_k} - x_{n_k})$, and $\lvert c_{n_k} - x_{n_k} \rvert < \frac{1}{n_k} \le \frac1k \to 0$, so $c_{n_k} \to p$ as well. By continuity at $p$ (Theorem 7.13(3)), $f(x_{n_k}) \to f(p)$ and $f(c_{n_k}) \to f(p)$, so $\lvert f(x_{n_k}) - f(c_{n_k}) \rvert \to 0$. But every term is at least $\varepsilon_0 > 0$, and limits preserve $\ge$ (Theorem 4.11), so $0 \ge \varepsilon_0$: a contradiction. $\blacksquare$

The lecture's version extracts a second subsequence from the $c_{n_k}$ (by Bolzano–Weierstrass again) before showing that both limits coincide. That is correct, but the second extraction is not needed: once $x_{n_k}$ converges and the gaps tend to $0$, the partner sequence converges to the same limit automatically. Spotting a step that can be removed is also part of reviewing a proof. The fact $n_k \ge k$, used above, holds for every subsequence because the indices strictly increase.

## 13.7 Derivatives from the definition (Final Assignment, Problem 4; recitation Problems 11 and 12)

### Problem 4(b): $x^2\sin(1/x)$

Let $f(x) = x^2\sin(1/x)$ for $x \ne 0$ and $f(0) = 0$. Problem 4(b) asks for a proof from the definition that $f$ is differentiable at 0; this is Theorem 9.6 of Chapter 9, and the whole proof is one squeeze. For $h \ne 0$,

$$
\left\lvert \frac{f(h) - f(0)}{h} - 0 \right\rvert = \lvert h\sin(1/h) \rvert \le \lvert h \rvert ,
$$

because $\lvert \sin \rvert \le 1$. Given $\varepsilon > 0$, the radius $\delta = \varepsilon$ makes the left side less than $\varepsilon$ whenever $0 < \lvert h \rvert < \delta$. So $f'(0) = 0$. (Chapter 9 shows that $f'$ is not continuous at $0$, so this $f$ is differentiable everywhere without being continuously differentiable.)

### One-sided limits glue a derivative together

When a function is defined by different formulas on the two sides of a point, the derivative *at* the junction must be computed from the definition, by computing both one-sided limits of the difference quotient. The recitation's Problem 11 is a model.

> **Worked example 13.9: the recitation's glued function (Problem 11)**
>
> Let $f(x) = \sqrt{x^2 + 1}$ for $x \ge 0$ and $f(x) = x^2 + 1$ for $x < 0$. Both formulas give $f(0) = 1$, so the pieces meet.
>
> *Away from 0.* For $x > 0$ the chain rule gives $f'(x) = \frac{x}{\sqrt{x^2 + 1}}$; for $x < 0$, $f'(x) = 2x$. (Each formula is valid on an open interval around $x$, where $f$ agrees with a single differentiable expression.)
>
> *At 0, from the right.* For $h > 0$, rationalise:
>
> $\dfrac{f(h) - f(0)}{h} = \dfrac{\sqrt{h^2 + 1} - 1}{h}\cdot\dfrac{\sqrt{h^2 + 1} + 1}{\sqrt{h^2 + 1} + 1} = \dfrac{h^2}{h\big(\sqrt{h^2 + 1} + 1\big)} = \dfrac{h}{\sqrt{h^2 + 1} + 1} \to 0 .$
>
> *At 0, from the left.* For $h < 0$, $\dfrac{(h^2 + 1) - 1}{h} = h \to 0$.
>
> Both one-sided limits equal $0$ (Theorem 7.12 turns equal one-sided limits into a limit), so $f'(0) = 0$, and $f'(x) = \frac{x}{\sqrt{x^2 + 1}}$ for $x \ge 0$, $f'(x) = 2x$ for $x < 0$. Since both formulas tend to $0$ at $0$, $f'$ is continuous.
>
> *Is $f$ twice differentiable at 0?* Apply the definition to $f'$. For $h > 0$: $\frac{f'(h) - f'(0)}{h} = \frac{1}{\sqrt{h^2 + 1}} \to 1$. For $h < 0$: $\frac{2h - 0}{h} = 2$. The one-sided limits are $1$ and $2$, so $f''(0)$ does not exist.
>
> *Numbers.* At $h = 0.1$ the right quotient is $\frac{1}{\sqrt{1.01}} \approx 0.995037$; at $h = -0.1$ the left quotient is exactly $2$. The first derivative's quotients at $h = \pm 0.1$ are $\frac{0.1}{\sqrt{1.01} + 1} \approx 0.049876$ and $-0.1$, both near $0$.

The recitation reaches the same conclusion a slightly different way. It computes $f''(x) = (x^2 + 1)^{-3/2}$ for $x > 0$ and $f''(x) = 2$ for $x < 0$, and observes that the one-sided limits of $f''$ at $0$ are $1$ and $2$. That argument is valid, but it needs a reason, which is the Mean Value Theorem. For $h > 0$, $f'$ is continuous on $[0, h]$ and differentiable on $(0, h)$, so $\frac{f'(h) - f'(0)}{h} = f''(\xi_h)$ for some $\xi_h \in (0, h)$; as $h \to 0^+$, $\xi_h \to 0^+$, and so the quotient tends to $\lim_{x \to 0^+} f''(x) = 1$. The same works on the left. Without the MVT the step "the one-sided limits of $f''$ differ, so $f''(0)$ does not exist" would be unjustified: a limit of derivatives and a derivative at a point are different objects, as $x^2\sin(1/x)$ shows (there $f'(0)$ exists while $\lim_{x \to 0} f'(x)$ does not). The difference quotient is the safe default.

The figure shows this function and its derivative. The graph of $f$ is smooth-looking at $0$: both pieces have a horizontal tangent there. The graph of $f'$ is continuous but has a corner at $0$, with slope $1$ on the right and slope $2$ on the left. That corner is the missing second derivative.

<!-- visual:f13-2 -->

### The derivative of an integral with a moving endpoint

The recitation's Problem 12 asks for $\frac{d}{dx}\int_0^{x^2}\sin(t^2)\,dt$ and advises going "a bit slowly". Here is the slow version. Let $G(u) = \int_0^u \sin(t^2)\,dt$ for $u \ge 0$. The integrand is continuous, so by the Fundamental Theorem of Calculus, part 2 (Theorem 10.12), $G$ is differentiable with $G'(u) = \sin(u^2)$. The quantity to differentiate is $G(q(x))$ with $q(x) = x^2 \ge 0$. By the chain rule (Theorem 9.12),

$$
\frac{d}{dx}\int_0^{x^2}\sin(t^2)\,dt = G'(x^2)\cdot 2x = 2x\sin\big((x^2)^2\big) = 2x\sin(x^4) .
$$

The common error is to write $\sin(x^2)$ or $2x\sin(x^2)$: the upper limit must be substituted into the integrand *in place of $t$*, which gives $\sin((x^2)^2)$. At $x = 1$ the derivative is $2\sin 1 \approx 1.682942$. A numerical sanity check: the symmetric difference quotient $\frac{G(1.001^2) - G(0.999^2)}{0.002}$ evaluates to $1.682941$ to six decimals, within $10^{-6}$ of the exact value, as expected for a symmetric quotient with step $0.001$.

## 13.8 Taylor estimates and the integral remainder (Final Assignment, Problem 5)

### A bound that holds on a whole interval

A calculator that evaluates $e^x$ by a polynomial must promise an accuracy for *every* input in its working range, not just at one point. Taylor's theorem with the Lagrange remainder (Theorem 9.23) gives an exact formula for the error at each $x$ in terms of an unknown point $c$. Problem 5(a) of the Final Assignment turns that into a bound that is the same for all $x$ in an interval. Write

$$
P_n(x) = \sum_{j = 0}^{n}\frac{x^j}{j!} = 1 + x + \frac{x^2}{2} + \cdots + \frac{x^n}{n!}
$$

for the $n$th Taylor polynomial of $e^x$ at $0$. As the assignment allows, we use the calculus facts that $e^x$ is differentiable with $(e^x)' = e^x$, that $e^0 = 1$, and that $e^x$ is increasing and positive.

> **Theorem 13.5 (Final Assignment, Problem 5(a))**
>
> Let $R > 0$ and $n \ge 0$. For all $x \in [-R, R]$,
>
> $\displaystyle \Big\lvert e^x - \sum_{j = 0}^{n}\frac{x^j}{j!} \Big\rvert \le \frac{e^R R^{n + 1}}{(n + 1)!} .$

**Proof.** Every derivative of $f(x) = e^x$ is $e^x$, so $f$ has derivatives of all orders on $[-R, R]$, all continuous, and $f^{(k)}(0) = 1$ for every $k$. The Taylor polynomial of order $n$ at $x_0 = 0$ is therefore $\sum_{k = 0}^{n}\frac{1}{k!}x^k = P_n(x)$.

Fix $x \in [-R, R]$. If $x = 0$, the left side is $\lvert 1 - 1 \rvert = 0$ and there is nothing to prove. If $x \ne 0$, Theorem 9.23 on $[-R, R]$ with $x_0 = 0$ gives a point $c$ strictly between $0$ and $x$ with

$$
e^x - P_n(x) = \frac{f^{(n + 1)}(c)}{(n + 1)!}x^{n + 1} = \frac{e^c}{(n + 1)!}x^{n + 1} .
$$

Since $c$ lies between $0$ and $x$, $c < \lvert x \rvert \le R$, so $e^c \le e^R$ because $e^x$ is increasing. Also $\lvert x \rvert^{n + 1} \le R^{n + 1}$. Taking absolute values,

$$
\lvert e^x - P_n(x) \rvert = \frac{e^c\,\lvert x \rvert^{n + 1}}{(n + 1)!} \le \frac{e^R R^{n + 1}}{(n + 1)!} . \qquad\blacksquare
$$

The right-hand side does not depend on $x$. That is the point: it is a bound on $\sup_{x \in [-R, R]}\lvert e^x - P_n(x) \rvert$.

*The bound tends to 0.* Let $b_n = \frac{e^R R^{n + 1}}{(n + 1)!}$. Then $\frac{b_{n + 1}}{b_n} = \frac{R}{n + 2}$, which is at most $\frac12$ as soon as $n + 2 \ge 2R$. From that index on, each $b_n$ is at most half the previous one, so $b_n \to 0$ (compare with a geometric sequence, Theorem 4.7, and squeeze). Consequently $P_n \to e^x$ **uniformly** on $[-R, R]$ for every $R > 0$, and since every real $x$ lies in some $[-R, R]$, $e^x = \sum_{j = 0}^{\infty}\frac{x^j}{j!}$ for all $x$. This is the link to Chapters 11 and 12: the partial sums of the exponential series converge uniformly on bounded intervals, so they may be integrated and differentiated term by term there.

> **Worked example 13.10: six correct decimals of $e$**
>
> Take $x = 1$ and $R = 1$. The bound is $\frac{e}{(n + 1)!}$, and since $e < 3$ it is less than $\frac{3}{(n + 1)!}$. We want this below $10^{-6}$.
>
> For $n = 8$: $\frac{3}{9!} = \frac{3}{362880} \approx 8.27 \times 10^{-6}$, too large. For $n = 9$: $\frac{3}{10!} = \frac{3}{3628800} \approx 8.27 \times 10^{-7} < 10^{-6}$. So $P_9(1) = \sum_{j = 0}^{9}\frac{1}{j!}$ is guaranteed to be within $10^{-6}$ of $e$.
>
> *Check.* $P_9(1) = \frac{98641}{36288} \approx 2.7182815256$, while $e \approx 2.7182818285$. The actual error is about $3.03 \times 10^{-7}$, comfortably below the guarantee $8.27 \times 10^{-7}$.

> **Worked example 13.11: how pessimistic is the bound?**
>
> Take $R = 2$ and $n = 5$. The bound is $\frac{e^2\cdot 2^6}{6!} = \frac{64e^2}{720} \approx 0.656805$.
>
> The actual worst error on $[-2, 2]$ occurs at $x = 2$. Indeed, for every $x \in [-R, R]$, $e^x - P_n(x) = \sum_{j > n}\frac{x^j}{j!}$, so $\lvert e^x - P_n(x) \rvert \le \sum_{j > n}\frac{\lvert x \rvert^j}{j!} \le \sum_{j > n}\frac{R^j}{j!} = e^R - P_n(R)$. At $R = 2$: $e^2 - P_5(2) = 7.389056 - 7.266667 \approx 0.122389$, where $P_5(2) = 1 + 2 + 2 + \frac43 + \frac23 + \frac{4}{15} = \frac{109}{15}$.
>
> So the bound overestimates by a factor of about $0.656805 / 0.122389 \approx 5.37$. It can never be off by more than $e^R$: the first omitted term alone gives $e^R - P_n(R) \ge \frac{R^{n + 1}}{(n + 1)!}$, which is the bound divided by $e^R \approx 7.389$.

The interactive below plots the actual error $\lvert e^x - P_n(x) \rvert$ across $[-R, R]$ together with the constant bound of Theorem 13.5. Increase $n$ and watch both fall, the bound always on top; notice that the error curve is lopsided, much smaller for negative $x$ (where the omitted terms alternate in sign) than for positive $x$. Increase $R$ and notice how many more terms are needed for the same accuracy: the readout "smallest $n$ with bound below $10^{-6}$" is $9$ for $R = 1$ but $14$ for $R = 2$.

<!-- visual:i13-2 -->

### Problem 5(b): the remainder as an integral

The Lagrange remainder contains an unknown point. Problem 5(b) asks for a remainder with no unknown point at all, as an integral, and the hint says to use "a theorem which ends in 'parts'".

> **Theorem 13.6 (Taylor's formula with integral remainder; Final Assignment, Problem 5(b))**
>
> Suppose $f : \mathbb{R} \to \mathbb{R}$ is twice continuously differentiable (that is, $f''$ exists and is continuous). Then for all $c < x$,
>
> $\displaystyle f(x) = f(c) + f'(c)(x - c) + \int_c^x f''(t)(x - t)\,dt .$

**Proof.** Fix $c < x$ and work on the interval $[c, x]$, with $t$ as the variable of integration. Apply integration by parts (Theorem 10.13) to the two functions $u(t) = f'(t)$ and $v(t) = x - t$. Both are continuously differentiable on $[c, x]$: $u' = f''$ is continuous by hypothesis, and $v' = -1$. Theorem 10.13 says $\int_c^x u'v = \big(u(x)v(x) - u(c)v(c)\big) - \int_c^x uv'$, which here reads

$$
\int_c^x f''(t)(x - t)\,dt = \big(f'(x)\cdot 0 - f'(c)(x - c)\big) - \int_c^x f'(t)\cdot(-1)\,dt = -f'(c)(x - c) + \int_c^x f'(t)\,dt .
$$

Since $f$ is differentiable on $[c, x]$ with continuous derivative $f'$, the Fundamental Theorem of Calculus, part 1 (Theorem 10.12), gives $\int_c^x f'(t)\,dt = f(x) - f(c)$. Substituting,

$$
\int_c^x f''(t)(x - t)\,dt = f(x) - f(c) - f'(c)(x - c),
$$

which rearranges to the formula. $\blacksquare$

Notice the choice of $v(t) = x - t$ rather than $t - x$ or $t$: it vanishes at the upper endpoint $t = x$, which kills one boundary term. Choosing the antiderivative that vanishes where you want it is a standard trick with integration by parts.

> **Worked example 13.12: checking the formula for $e^t$**
>
> Take $f(t) = e^t$, $c = 0$ and $x = 1$. The formula predicts $\int_0^1 e^t(1 - t)\,dt = f(1) - f(0) - f'(0)\cdot 1 = e - 2 \approx 0.718282$.
>
> *Direct computation.* An antiderivative of $e^t(1 - t)$ is $e^t(2 - t)$, because its derivative is $e^t(2 - t) - e^t = e^t(1 - t)$. So the integral is $e(2 - 1) - e^0(2 - 0) = e - 2$. The two agree.

### From the integral form back to the Lagrange form

The integral form contains the Lagrange form. On $[c, x]$ the weight $x - t$ is $\ge 0$. By the Min–Max theorem, $f''$ has a minimum $m$ and a maximum $M$ on $[c, x]$, so $m(x - t) \le f''(t)(x - t) \le M(x - t)$ for all $t \in [c, x]$. Integrating (Theorem 10.9) and using $\int_c^x (x - t)\,dt = \frac{(x - c)^2}{2}$,

$$
m\,\frac{(x - c)^2}{2} \le \int_c^x f''(t)(x - t)\,dt \le M\,\frac{(x - c)^2}{2} .
$$

So the number $\lambda = \frac{2}{(x - c)^2}\int_c^x f''(t)(x - t)\,dt$ lies in $[m, M]$, and by the IVT (Theorem 8.5) $\lambda = f''(\xi)$ for some $\xi \in [c, x]$. Hence $f(x) = f(c) + f'(c)(x - c) + \frac{f''(\xi)}{2}(x - c)^2$, the case $n = 1$ of Theorem 9.23 (with $\xi$ possibly at an endpoint). For Worked example 13.12, $\lambda = 2(e - 2) \approx 1.436564$, and $e^\xi = 1.436564$ gives $\xi \approx 0.362254$, which does lie in $[0, 1]$.

Repeating the integration by parts gives the general formula $f(x) = P_n(x) + \frac{1}{n!}\int_c^x f^{(n + 1)}(t)(x - t)^n\,dt$ for $f$ with $n + 1$ continuous derivatives, where $P_n$ is the Taylor polynomial at $c$; Exercise 13.13 does the case $n = 2$.

> **Beyond the course: why numerical analysts like the integral form**
>
> The integral remainder can be estimated without knowing where an unknown point lies: $\lvert \int_c^x f''(t)(x - t)\,dt \rvert \le \max\lvert f'' \rvert\cdot\frac{(x - c)^2}{2}$. The same idea, written for quadrature rules instead of Taylor polynomials, gives the "Peano kernel" error formulas used to certify numerical integration methods.

## 13.9 Improper integrals and limits of integrals (Final Assignment, Problem 6)

### Problem 6(a): an integrand that is not defined at an endpoint

The Riemann integral of Chapter 10 is defined for continuous functions on a closed bounded interval. The function $x\log x$ is continuous on $(0, 1]$ but not defined at $0$, so $\int_0^1 x\log x\,dx$ has no meaning yet. Problem 6(a) gives it one.

> **Definition 13.2 (improper integral at an endpoint; Final Assignment, Problem 6(a))**
>
> Let $g : (0, 1] \to \mathbb{R}$ be continuous. If the limit $\displaystyle \lim_{a \to 0^+}\int_a^1 g(x)\,dx$ exists, we write $\displaystyle \int_0^1 g(x)\,dx$ for it and say the **improper integral converges**. Otherwise it **diverges**.

For each $a \in (0, 1)$, $\int_a^1 g$ is an ordinary Riemann integral of a continuous function on $[a, 1]$. The improper integral is a limit of those numbers. Lebl (Section 5.5, supplementary) develops the general theory, including integrals over unbounded intervals.

> **Worked example 13.13: $\int_0^1 x\log x\,dx = -\frac14$**
>
> *Step 1: integrate on $[a, 1]$.* Integration by parts (Theorem 10.13) with $u(x) = \log x$ (so $u'(x) = \frac1x$) and $v(x) = \frac{x^2}{2}$ (so $v'(x) = x$), both continuously differentiable on $[a, 1]$ because $a > 0$:
>
> $\displaystyle \int_a^1 x\log x\,dx = \Big[\frac{x^2}{2}\log x\Big]_a^1 - \int_a^1 \frac{x^2}{2}\cdot\frac1x\,dx = \Big(0 - \frac{a^2}{2}\log a\Big) - \frac{1 - a^2}{4} .$
>
> (We used $\log 1 = 0$ and $\int_a^1 \frac{x}{2}\,dx = \frac{1 - a^2}{4}$.)
>
> *Step 2: the limit of $a^2\log a$.* Write $a^2\log a = \frac{\log a}{a^{-2}}$. As $a \to 0^+$, the numerator tends to $-\infty$ and the denominator to $+\infty$, the denominator is never $0$, and the ratio of derivatives is $\frac{1/a}{-2a^{-3}} = -\frac{a^2}{2} \to 0$. The version of L'Hôpital's rule allowed by the assignment gives $a^2\log a \to 0$.
>
> *Step 3: conclude.* $\displaystyle \int_0^1 x\log x\,dx = \lim_{a \to 0^+}\Big(-\frac{a^2}{2}\log a - \frac{1 - a^2}{4}\Big) = 0 - \frac14 = -\frac14 .$
>
> *Numbers.* The truncated integrals are $-0.235987$ at $a = 0.1$, $-0.249745$ at $a = 0.01$ and $-0.249996$ at $a = 0.001$, approaching $-0.25$.
>
> *Sanity checks.* On $(0, 1)$, $x > 0$ and $\log x < 0$, so the integrand is negative and a negative answer is expected. The minimum of $x\log x$ on $(0, 1]$ is $-\frac1e \approx -0.3679$ (at $x = \frac1e$, where the derivative $\log x + 1$ vanishes), so the area cannot exceed $\frac1e$ in size; $\frac14$ is consistent.

The figure shows the graph of $x\log x$ on $(0, 1]$, the region between the graph and the axis from $a$ to $1$ (shaded), and the value of $\int_a^1 x\log x\,dx$ as a function of $a$ in a second panel. As $a$ decreases to $0$ the shaded region grows only by a thin sliver, because the graph returns to $0$ at the left end, and the second panel levels off at $-\frac14$.

<!-- visual:f13-3 -->

### Why this improper integral had to converge

Since $x\log x \to 0$ as $x \to 0^+$ (Worked example 9.10), the function $\tilde g$ equal to $x\log x$ on $(0, 1]$ and to $0$ at $0$ is continuous on $[0, 1]$, so it has an ordinary Riemann integral. For $0 < a < 1$, additivity (Theorem 10.7) gives $\int_0^1 \tilde g - \int_a^1 \tilde g = \int_0^a \tilde g$, and the bounds of Theorem 10.8 with $\lvert \tilde g \rvert \le \frac1e$ give $\lvert \int_0^a \tilde g \rvert \le \frac{a}{e} \to 0$. So the improper integral exists *and equals the Riemann integral of the continuous extension*. Definition 13.2 is really needed only when the integrand cannot be extended continuously, typically when it is unbounded near the endpoint. Then anything can happen:

- $\int_0^1 \frac{1}{\sqrt x}\,dx$ converges: $\int_a^1 x^{-1/2}\,dx = 2 - 2\sqrt a \to 2$, although the integrand is unbounded.
- $\int_0^1 \frac1x\,dx$ diverges: $\int_a^1 \frac1x\,dx = -\log a \to \infty$.

### Problems 6(b) and 6(c): limits of integrals

The other two parts of Problem 6 are about limits of integrals of sequences of functions, the subject of Chapter 12, where both are proved (Worked example 12.4 and Theorem 12.4). They are worth recalling here for the strategies they use, because in both cases the obvious tool fails.

For 6(b), $\lim_{n \to \infty}\int_0^1 x^n\sin x\,dx = 0$: the functions $x^n\sin x$ converge pointwise on $[0, 1]$ to the function that is $0$ on $[0, 1)$ and $\sin 1$ at $1$; that limit is discontinuous, so the convergence is not uniform (Theorem 12.1), and the interchange theorem for uniform limits (Theorem 12.2) does not apply. The strategy is *replace by something bigger*: $0 \le x^n\sin x \le x^n$ on $[0, 1]$, so $0 \le \int_0^1 x^n\sin x\,dx \le \int_0^1 x^n\,dx = \frac{1}{n + 1} \to 0$, and the squeeze theorem finishes.

For 6(c), $\lim_{n \to \infty}\int_{-\pi}^{\pi}\sin(nx)f(x)\,dx = 0$ for continuously differentiable $f$: the functions $\sin(nx)f(x)$ in general have no pointwise limit (at $x = \frac\pi2$, $\sin(nx)$ cycles through $0, 1, 0, -1$, so $\sin(nx)f(x)$ has no limit whenever $f(\frac\pi2) \ne 0$), so no limit function is available to compare with. The strategy is the hint, $\sin(nx) = \big(-\frac1n\cos(nx)\big)'$, and *integration by parts moves the derivative onto $f$*, producing a factor $\frac1n$ in front of quantities bounded independently of $n$.

## 13.10 Uniform convergence of translates (Final Assignment, Problem 7(b); recitation Problems 15 and 16)

### Shifting a function a little

If you shift the graph of $f$ to the left by $h$, you get $x \mapsto f(x + h)$. Does the shifted function approach $f$ uniformly as $h \to 0$? For a signal recorded with a small clock offset, this asks whether the error is small at all times simultaneously. Problem 7(b) answers it for functions with a bounded derivative, using the shifts $h = \frac1n$.

> **Theorem 13.7 (Final Assignment, Problem 7(b))**
>
> Let $f : \mathbb{R} \to \mathbb{R}$ be differentiable with $\lvert f'(c) \rvert \le L$ for all $c \in \mathbb{R}$, where $L > 0$.
>
> (i) $f$ is Lipschitz continuous on $\mathbb{R}$: $\lvert f(x) - f(y) \rvert \le L\lvert x - y \rvert$ for all $x, y$.
>
> (ii) The functions $f_n(x) = f\big(x + \frac1n\big)$ converge to $f$ uniformly on $\mathbb{R}$.

**Proof.** (i) This is Theorem 9.19. For $x \ne y$, the Mean Value Theorem on the interval between them gives a point $c$ with $f(x) - f(y) = f'(c)(x - y)$, so $\lvert f(x) - f(y) \rvert = \lvert f'(c) \rvert\,\lvert x - y \rvert \le L\lvert x - y \rvert$. For $x = y$ both sides are $0$.

(ii) By (i) with $y = x + \frac1n$, for every $x \in \mathbb{R}$ and every $n$,

$$
\lvert f_n(x) - f(x) \rvert = \Big\lvert f\Big(x + \frac1n\Big) - f(x) \Big\rvert \le \frac{L}{n} .
$$

Let $\varepsilon > 0$. By the Archimedean property choose $M \in \mathbb{N}$ with $M > \frac{L}{\varepsilon}$. For all $n \ge M$ and all $x \in \mathbb{R}$, $\lvert f_n(x) - f(x) \rvert \le \frac{L}{n} \le \frac{L}{M} < \varepsilon$. The index $M$ depends only on $\varepsilon$ and $L$, not on $x$, so the convergence is uniform. $\blacksquare$

The proof contains the most useful pattern for uniform convergence: find a bound $\lvert f_n(x) - f(x) \rvert \le b_n$ in which **$x$ has disappeared**, with $b_n \to 0$. Then uniform convergence is automatic.

> **Worked example 13.14: translates of $\sin$**
>
> For $f = \sin$ we may take $L = 1$ (since $\lvert \cos \rvert \le 1$), so Theorem 13.7 guarantees $\sup_x\lvert \sin(x + \frac1n) - \sin x \rvert \le \frac1n$. To get below $\varepsilon = 0.001$ the proof's recipe takes $M = 1001$.
>
> *Exact value.* The identity $\sin A - \sin B = 2\cos\frac{A + B}{2}\sin\frac{A - B}{2}$ gives $\sin(x + \frac1n) - \sin x = 2\cos\big(x + \frac{1}{2n}\big)\sin\frac{1}{2n}$, whose largest absolute value over $x$ is $2\sin\frac{1}{2n}$. At $n = 1001$ this is $\approx 0.000999$, just under $\frac{1}{1001} \approx 0.000999001$. The Lipschitz bound is almost exact here, because $\lvert\cos\rvert$ reaches its maximum 1.

### When the derivative is unbounded

The hypothesis $\lvert f' \rvert \le L$ is not decoration. For $f(x) = x^2$,

$$
f_n(x) - f(x) = \Big(x + \frac1n\Big)^2 - x^2 = \frac{2x}{n} + \frac{1}{n^2} .
$$

At each fixed $x$ this tends to $0$: the translates converge pointwise. But not uniformly. Use Negation 13.3 with $\varepsilon_0 = 1$: given $M$, take $n = M$ and $x = M$, so $f_M(M) - f(M) = 2 + \frac{1}{M^2} \ge 1$. The error at time $x$ grows linearly in $x$, so no single index makes it small everywhere.

The figure compares the gap functions $x \mapsto f(x + \frac15) - f(x)$ for $f = \sin$ and $f = x^2$. The first stays inside the band of half-width $\frac{L}{n} = \frac15$; the second is a straight line of slope $\frac25$ that leaves every band.

<!-- visual:f13-4 -->

A bounded derivative is sufficient but not necessary. What the proof really used is that $f(x + h) - f(x)$ is small for small $h$, *uniformly in $x$*. That is exactly uniform continuity.

> **Theorem 13.8 (translates of a uniformly continuous function)**
>
> If $f : \mathbb{R} \to \mathbb{R}$ is uniformly continuous, then $f\big(x + \frac1n\big) \to f(x)$ uniformly on $\mathbb{R}$.

**Proof.** Let $\varepsilon > 0$ and take the $\delta > 0$ of uniform continuity. Choose $M \in \mathbb{N}$ with $M > \frac1\delta$. For $n \ge M$ and every $x$, the points $x + \frac1n$ and $x$ are at distance $\frac1n \le \frac1M < \delta$, so $\lvert f(x + \frac1n) - f(x) \rvert < \varepsilon$. $\blacksquare$

Note the order: $\delta$ comes from $\varepsilon$, then $M$ comes from $\delta$. Exercise 13.16 applies this to $\sqrt{\lvert x \rvert}$, which is uniformly continuous but not Lipschitz.

### The recitation's Problems 15 and 16

The recitation's Example 15 shows the "make $x$ disappear" pattern in its simplest form. For $x \in \mathbb{R}$ let $f_n(x) = \frac{nx + 1}{n(x^2 + 1)}$ and $f(x) = \frac{x}{x^2 + 1}$. Splitting the fraction,

$$
f_n(x) = \frac{x}{x^2 + 1} + \frac{1}{n(x^2 + 1)}, \qquad\text{so}\qquad \lvert f_n(x) - f(x) \rvert = \frac{1}{n(x^2 + 1)} \le \frac1n .
$$

Given $\varepsilon > 0$ the recitation takes $N$ to be the smallest natural number with $\frac1N < \varepsilon$; then for $n > N$ and all $x$ the gap is below $\frac1n < \frac1N < \varepsilon$. For $\varepsilon = 0.003$: $\frac{1}{333} \approx 0.003003$ is too big and $\frac{1}{334} \approx 0.002994$ is small enough, so $N = 334$.

The recitation's final Problem 16 is about averages. For $f : \mathbb{R} \to \mathbb{R}$ continuous, let

$$
f_n(x) = \frac{n}{2}\int_{x - 1/n}^{x + 1/n} f(t)\,dt ,
$$

the average value of $f$ over the window $[x - \frac1n, x + \frac1n]$ of length $\frac2n$ (that explains the factor $\frac n2$, as the recitation points out).

> **Theorem 13.9 (moving averages; recitation, Problem 16)**
>
> If $f : \mathbb{R} \to \mathbb{R}$ is uniformly continuous, then $f_n \to f$ uniformly on $\mathbb{R}$.

**Proof.** Since $\frac n2\int_{x - 1/n}^{x + 1/n} 1\,dt = \frac n2\cdot\frac2n = 1$, we can write $f(x)$ as an average of the constant $f(x)$, and by linearity (Theorem 10.6)

$$
f_n(x) - f(x) = \frac{n}{2}\int_{x - 1/n}^{x + 1/n}\big(f(t) - f(x)\big)\,dt .
$$

Let $\varepsilon > 0$ and take $\delta > 0$ from uniform continuity with tolerance $\frac\varepsilon2$. Choose $M \in \mathbb{N}$ with $M > \frac1\delta$. For $n \ge M$, every $x$, and every $t$ in the window, $\lvert t - x \rvert \le \frac1n < \delta$, so $\lvert f(t) - f(x) \rvert < \frac\varepsilon2$. The triangle inequality for integrals and the bounds of Theorems 10.8 and 10.9 give

$$
\lvert f_n(x) - f(x) \rvert \le \frac n2\int_{x - 1/n}^{x + 1/n}\lvert f(t) - f(x) \rvert\,dt \le \frac n2\cdot\frac2n\cdot\frac\varepsilon2 = \frac\varepsilon2 < \varepsilon ,
$$

for all $n \ge M$ and all $x \in \mathbb{R}$. $\blacksquare$

The recitation's route is different and also valid: with $F$ an antiderivative of $f$ (FTC part 2), $f_n(x) = \frac{F(x + 1/n) - F(x - 1/n)}{2/n}$, and the Mean Value Theorem gives $f_n(x) = f(\xi)$ for some $\xi$ within $\frac1n$ of $x$. Its last line reads "let $\delta = \frac1N$". In a careful write-up the order is the other way round: $\delta$ is *given* by uniform continuity, and the index must be *chosen* so that $\frac1N < \delta$. That is the same order as in Theorem 13.8.

> **Worked example 13.15: moving averages of $\sin$**
>
> For $f = \sin$, using $\cos(A - B) - \cos(A + B) = 2\sin A\sin B$,
>
> $\displaystyle f_n(x) = \frac n2\Big[-\cos t\Big]_{x - 1/n}^{x + 1/n} = \frac n2\Big(\cos\big(x - \tfrac1n\big) - \cos\big(x + \tfrac1n\big)\Big) = n\sin\big(\tfrac1n\big)\sin x .$
>
> So $f_n(x) - f(x) = \big(n\sin\frac1n - 1\big)\sin x$, and $\sup_x\lvert f_n(x) - f(x) \rvert = 1 - n\sin\frac1n$. At $n = 10$ this is $1 - 10\sin(0.1) \approx 0.0016658$. It tends to $0$, confirming uniform convergence; in fact it is about $\frac{1}{6n^2}$, which is $0.0016667$ at $n = 10$ (from the Taylor expansion $\sin h = h - \frac{h^3}{6} + \cdots$). Averaging shrinks the wave slightly, by the same factor everywhere.

> **Beyond the course: moving averages in practice**
>
> Replacing each value of a noisy signal by its average over a short window is the simplest smoothing filter used in signal processing and in finance ("moving average"). Theorem 13.9 is the reassuring half of the story: as the window shrinks, the smoothed version of a uniformly continuous signal reproduces the signal uniformly. The other half, that averaging damps rapid oscillations such as noise, is visible in Worked example 13.15: replacing $\sin x$ by $\sin(kx)$, the damping factor becomes $\frac nk\sin\frac kn$, which is small when the frequency $k$ is large compared with $n$.

## 13.11 Reviewing a proof: strategies and a checklist

### Eight strategies, one course

Every proof in this chapter used one or more of the following strategies. The table is a map of the course as much as of the final assignment.

| Strategy | When it is the natural move | Where in this chapter |
|---|---|---|
| Unpack the definition and write the goal with quantifiers | Always first | Sections 13.2, 13.6 |
| Negation plus an explicit witness | Proving that something fails | Worked examples 13.2–13.4 |
| Add and subtract; bound factors; split $\varepsilon$ | Products, sums, compositions | Theorem 13.1 |
| Find a bound with the variable eliminated | Uniform statements | Section 13.5 (Problem 10), Theorems 13.5, 13.7 |
| Contradiction, $\delta = \frac1n$, subsequence | Statements on compact sets | Theorems 13.3, 13.4 |
| Break exactly one hypothesis | Showing a theorem is sharp | Section 13.4 |
| Mean Value Theorem | Turning differences into derivatives | Theorem 13.7, Worked example 13.9 |
| Integration by parts and the FTC | Moving derivatives, computing integrals | Theorem 13.6, Worked example 13.13 |

### A checklist for reading your own proof

1. Is every variable introduced before it is used, and does each reply ($\delta$, $M$, a point) depend only on what was chosen before it?
2. Is each reply given by an explicit rule ("let $\delta = \min(1, \varepsilon/7)$") rather than by "a small enough $\delta$"?
3. Was every hypothesis used? If one was not, either the theorem is stronger than stated or there is a gap.
4. Are strict and non-strict inequalities in the right places, especially at the last step ("$< \varepsilon$")?
5. Is anything divided by a quantity that might be $0$? Is any inequality multiplied by a quantity that might be negative?
6. Is a limit used only after it is known to exist?
7. In a subsequence argument, do all subsequences use the same indices where they must?
8. Is the order of choices right: $\delta$ from $\varepsilon$, then $M$ from $\delta$, never the reverse?

> **Worked example 13.16: finding the false step**
>
> *Claim (false).* If each $f_n : [0, 1] \to \mathbb{R}$ is continuous and $f_n \to f$ pointwise, then $f$ is continuous.
>
> *"Proof".* Fix $c \in [0, 1]$ and $\varepsilon > 0$. Choose $M$ such that $\lvert f_M(y) - f(y) \rvert < \frac\varepsilon3$ for all $y \in [0, 1]$. Since $f_M$ is continuous at $c$, choose $\delta > 0$ with $\lvert f_M(x) - f_M(c) \rvert < \frac\varepsilon3$ when $\lvert x - c \rvert < \delta$. Then for such $x$, $\lvert f(x) - f(c) \rvert \le \lvert f(x) - f_M(x) \rvert + \lvert f_M(x) - f_M(c) \rvert + \lvert f_M(c) - f(c) \rvert < \varepsilon$.
>
> *Review.* The claim is false: $f_n(x) = x^n$ on $[0, 1]$ converges pointwise to a function that jumps at $1$ (Chapter 11). So some line must fail checklist item 1. It is the first choice. Pointwise convergence supplies, for each point $y$, an index $M(y, \varepsilon)$; the "proof" chose one $M$ for *all* $y$ simultaneously, which is uniform convergence. With only pointwise convergence one can choose $M$ to work at $c$, but the middle step needs it at the unknown point $x$ too, which is chosen afterwards. For $x^n$ at $c = 1$ there is no such $M$: for any $M$, points $x$ just below $1$ have $x^M$ near $1$ while $f(x) = 0$.
>
> *Repair.* Replace "pointwise" by "uniformly" in the hypothesis. The argument is then correct; it is the "$\frac\varepsilon3$ argument" that proves uniform limits of continuous functions are continuous (Theorem 12.1).

## 13.12 Exercises

1. **(Concept)** Write the negation of each statement, with every quantifier explicit. (a) $f : S \to \mathbb{R}$ is Lipschitz: there is $K > 0$ with $\lvert f(x) - f(y) \rvert \le K\lvert x - y \rvert$ for all $x, y \in S$. (b) $f_n \to f$ pointwise on $S$. (c) The sequence $\{x_n\}$ is Cauchy. (d) Use (a) to prove that $\sqrt x$ is not Lipschitz on $[0, 1]$.
2. **(Concept)** Let $f : \mathbb{R} \to \mathbb{R}$ and $c \in \mathbb{R}$. Compare (A) $\forall \varepsilon > 0\ \exists \delta > 0\ \forall x : \lvert x - c \rvert < \delta \Rightarrow \lvert f(x) - f(c) \rvert < \varepsilon$; (B) $\exists \delta > 0\ \forall \varepsilon > 0\ \forall x : \lvert x - c \rvert < \delta \Rightarrow \lvert f(x) - f(c) \rvert < \varepsilon$; (C) $\forall \varepsilon > 0\ \forall \delta > 0\ \exists x : \lvert x - c \rvert < \delta$ and $\lvert f(x) - f(c) \rvert < \varepsilon$. Describe in words which functions satisfy each, decide which statements imply which, and give a function satisfying (A) but not (B).
3. **(Proof)** (Adapted from Final Assignment, Problems 1(i) and 2(a)(ii).) Let $h(x) = \frac{\lfloor 2x \rfloor}{2}$ on $[0, 1]$, as in Worked example 13.6. Use Negation 13.1 to prove that $h$ is not continuous at $\frac12$, and use the definition to prove that $h$ is continuous at $\frac14$.
4. **(Proof)** Use Negation 13.2 to prove that $x^3$ is not uniformly continuous on $\mathbb{R}$. Evaluate your bad pair for $\delta = 0.01$.
5. **(Proof)** (A second answer to Final Assignment, Problem 7(a).) Let $g_n(x) = \frac{nx}{1 + n^2x^2}$ on $(0, 1)$. (a) Prove that $g_n \to 0$ pointwise on $(0, 1)$. (b) Prove that $0 < g_n(x) \le \frac12$, with equality at $x = \frac1n$ for $n \ge 2$. (c) Use Negation 13.3 to prove that the convergence is not uniform. (d) Compute $g_{10}(0.5)$.
6. **(Computation)** Let $f(x) = 2x + 1$, $g(x) = x - 4$, $c = 2$ and $\varepsilon = 0.05$. (a) Compute $A$, $B$, $\delta_1$, $\delta_2$, $\delta_3$ and $\delta$ as in the proof of Theorem 13.1, and verify directly that $\lvert f(x)g(x) - f(2)g(2) \rvert < 0.05$ when $\lvert x - 2 \rvert < \delta$. (b) Find the largest $\delta$ that works and compare.
7. **(Proof)** Let $g : S \to \mathbb{R}$ be continuous at $c \in S$, with $g(x) \ne 0$ for all $x \in S$. Prove directly from the definition that $\frac1g$ is continuous at $c$. Run your proof for $g(x) = x$ on $(0, \infty)$, $c = 0.5$, $\varepsilon = 0.1$, and check the resulting $\delta$ at the worst point.
8. **(Proof)** (Final Assignment, Problem 3, continued.) Let $K \subseteq \mathbb{R}$ be compact. (a) Prove that $K$ is bounded. (b) Prove that $K$ is closed. (c) Decide which of the following are compact: $(0, 1]$, $[0, \infty)$, $\mathbb{Q} \cap [0, 1]$, $\{\frac1n : n \in \mathbb{N}\}$, $\{0\} \cup \{\frac1n : n \in \mathbb{N}\}$.
9. **(Proof)** (a) Prove that a nonempty compact set $K$ contains its supremum. (b) Deduce the Min–Max theorem (Theorem 8.2) from Theorem 13.3 and part (a).
10. **(Proof)** (a) Let $K$ be compact and $f : K \to \mathbb{R}$ continuous. Prove that $f(K)$ is compact. (b) Show by examples that a continuous function can map a non-compact set onto a compact set, and a non-compact set onto a non-compact set, and that the preimage of a compact set under a continuous function need not be compact.
11. **(Computation)** (Adapted from the recitation's Problem 11.) Let $g(x) = 1 + x + x^2$ for $x \ge 0$ and $g(x) = e^x$ for $x < 0$. (a) Show that $g$ is continuous at $0$. (b) Compute $g'(0)$ from the definition. (c) Show that $g''(0)$ does not exist. (d) Evaluate the two one-sided second difference quotients at $h = \pm 0.01$.
12. **(Computation)** (Adapted from Final Assignment, Problem 5(a).) (a) Using Theorem 13.5 with $R = \frac12$, find the smallest $n$ for which the bound guarantees $\lvert e^x - P_n(x) \rvert \le 10^{-4}$ on $[-\frac12, \frac12]$. (b) Compute the actual errors at $x = \frac12$ and $x = -\frac12$ for that $n$.
13. **(Proof)** (Extending Final Assignment, Problem 5(b).) Suppose $f : \mathbb{R} \to \mathbb{R}$ is three times continuously differentiable. Prove that for $c < x$, $f(x) = f(c) + f'(c)(x - c) + \frac{f''(c)}{2}(x - c)^2 + \frac12\int_c^x f'''(t)(x - t)^2\,dt$. Check the formula for $f(x) = x^3$, $c = 1$, $x = 2$.
14. **(Computation)** (Adapted from Final Assignment, Problem 6(a).) Compute, or show divergence of, the improper integrals $\int_0^1 x^2\log x\,dx$, $\int_0^1 \log x\,dx$ and $\int_0^1 \frac{dx}{x^2}$. For the first, evaluate the truncated integral at $a = 0.01$.
15. **(Proof)** (Adapted from the recitation's Problem 16.) Let $f_n(x) = \frac n2\int_{x - 1/n}^{x + 1/n} f(t)\,dt$. (a) For $f(x) = x^2$, compute $f_n$ exactly and prove $f_n \to f$ uniformly on $\mathbb{R}$, although $x^2$ is not uniformly continuous. (b) For $f(x) = x^3$, compute $f_n$ and prove that the convergence is not uniform on $\mathbb{R}$. (c) What does (a) say about the hypothesis of Theorem 13.9?
16. **(Application)** (Adapted from Final Assignment, Problem 7(b).) A sensor records $s(t) = \sin t + \frac12\sin(3t)$, but its clock runs $\frac1n$ seconds ahead, so it reports $s(t + \frac1n)$. (a) Find a constant $L$ with $\lvert s' \rvert \le L$ on $\mathbb{R}$ and show that no smaller constant works. (b) Find the smallest $n$ for which the proof of Theorem 13.7 guarantees that the reported value is within $0.01$ of the true one at all times. (c) Compute the exact worst-case error for that $n$. (d) Show that for $f(x) = \sqrt{\lvert x \rvert}$, which is not Lipschitz, the translates $f(x + \frac1n)$ still converge uniformly, with $\sup_x\lvert f(x + \frac1n) - f(x) \rvert = \frac{1}{\sqrt n}$.
17. **(Proof review)** Each argument below contains an error. Find it, explain it with a concrete counterexample or numbers, and repair the argument if the claim is true. (a) "Claim: $[0, \infty)$ is compact. Proof: a sequence in $[0, \infty)$ is bounded below by $0$, so by Bolzano–Weierstrass it has a convergent subsequence; its limit is $\ge 0$ by Theorem 4.11." (b) "Claim: $x^2$ is uniformly continuous on $[0, 10]$. Proof: let $\varepsilon > 0$ and $c \in [0, 10]$, and let $\delta = \frac{\varepsilon}{2c + 1}$; then $\lvert x - c \rvert < \delta$ implies $\lvert x^2 - c^2 \rvert < \varepsilon$." (c) "Claim: $f(x) = 3x$ is uniformly continuous. Proof: $\lvert f(x) - f(c) \rvert \le B\lvert x - c \rvert$ with $B = 3$; let $\delta = B\varepsilon$; then $\lvert f(x) - f(c) \rvert < \varepsilon$."

### Solutions

> **Solution 13.1**
>
> (a) $f$ is **not Lipschitz** on $S$ if for every $K > 0$ there exist $x, y \in S$ with $\lvert f(x) - f(y) \rvert > K\lvert x - y \rvert$. (The original is "$\exists K > 0\ \forall x, y$"; the range $K > 0$ is kept and $\le$ becomes $>$.)
>
> (b) $f_n$ does **not converge pointwise** to $f$ on $S$ if there exist $x \in S$ and $\varepsilon_0 > 0$ such that for every $M \in \mathbb{N}$ there is $n \ge M$ with $\lvert f_n(x) - f(x) \rvert \ge \varepsilon_0$. In words: at some single point the numbers $f_n(x)$ fail to converge to $f(x)$.
>
> (c) $\{x_n\}$ is **not Cauchy** if there is $\varepsilon_0 > 0$ such that for every $M \in \mathbb{N}$ there exist $m, n \ge M$ with $\lvert x_m - x_n \rvert \ge \varepsilon_0$.
>
> (d) Let $K > 0$. Take $y = 0$ and $x = \min\big(1, \frac{1}{4K^2}\big) \in (0, 1]$. We need $\sqrt x > Kx$, which (dividing by $\sqrt x > 0$) is $1 > K\sqrt x$. If $x = \frac{1}{4K^2}$ then $K\sqrt x = \frac12 < 1$. If $x = 1$, this happens only when $\frac{1}{4K^2} \ge 1$, that is $K \le \frac12$, and then $K\sqrt x = K \le \frac12 < 1$. Either way $\lvert \sqrt x - \sqrt 0 \rvert > K\lvert x - 0 \rvert$, so by (a) $\sqrt x$ is not Lipschitz on $[0, 1]$. For example, $K = 10$ gives $x = 0.0025$, $\sqrt x = 0.05 > 0.025 = Kx$.

> **Solution 13.2**
>
> (A) is continuity at $c$.
>
> (B) says there is one radius $\delta$ such that $\lvert f(x) - f(c) \rvert < \varepsilon$ for *every* $\varepsilon > 0$ and every $x$ within $\delta$ of $c$. A nonnegative number smaller than every positive number is $0$, so (B) says $f(x) = f(c)$ for all $x \in (c - \delta, c + \delta)$: $f$ is constant near $c$.
>
> (C) is true for every function: given $\varepsilon$ and $\delta$, take $x = c$; then $\lvert x - c \rvert = 0 < \delta$ and $\lvert f(x) - f(c) \rvert = 0 < \varepsilon$.
>
> Implications: (B) implies (A) (given $\varepsilon$, use the $\delta$ of (B), which works for all $\varepsilon$ at once; in general "$\exists\delta\,\forall\varepsilon$" implies "$\forall\varepsilon\,\exists\delta$"). (A) implies (C) and (B) implies (C) trivially, since (C) always holds. (A) does not imply (B): $f(x) = x$ is continuous at every $c$ but is not constant on any interval. (C) implies neither: the step function of Worked example 13.6 satisfies (C) at $\frac12$ but not (A).

> **Solution 13.3**
>
> *Not continuous at $\frac12$.* We have $h(\frac12) = \frac12$ and $h(x) = 0$ for $0 \le x < \frac12$. Take $\varepsilon_0 = \frac14$. Let $\delta > 0$, put $\eta = \min(\delta, \frac12)$, and let $x = \frac12 - \frac\eta2$. Then $\frac14 \le x < \frac12$, so $x \in [0, 1]$ and $h(x) = 0$; also $\lvert x - \frac12 \rvert = \frac\eta2 < \delta$. And $\lvert h(x) - h(\frac12) \rvert = \frac12 \ge \frac14$. By Negation 13.1, $h$ is not continuous at $\frac12$. (For $\delta = 0.1$: $x = 0.45$, $h(0.45) = \frac{\lfloor 0.9 \rfloor}{2} = 0$.)
>
> *Continuous at $\frac14$.* Let $\varepsilon > 0$ and take $\delta = \frac14$. If $\lvert x - \frac14 \rvert < \frac14$ then $0 < x < \frac12$, so $h(x) = 0 = h(\frac14)$ and $\lvert h(x) - h(\frac14) \rvert = 0 < \varepsilon$. Here $\delta$ does not even depend on $\varepsilon$, because $h$ is constant near $\frac14$ (statement (B) of Exercise 13.2).

> **Solution 13.4**
>
> Take $\varepsilon_0 = 1$. Let $\delta > 0$ and put $\eta = \min(\delta, 1)$, $c = \frac1\eta$ and $x = c + \frac\eta2$. Then $\lvert x - c \rvert = \frac\eta2 < \delta$. Since $x > c > 0$,
>
> $x^3 - c^3 = (x - c)(x^2 + xc + c^2) \ge \frac\eta2\cdot 3c^2 = \frac\eta2\cdot\frac{3}{\eta^2} = \frac{3}{2\eta} \ge \frac32 \ge 1 ,$
>
> using $x^2 \ge c^2$, $xc \ge c^2$ and $\eta \le 1$. By Negation 13.2, $x^3$ is not uniformly continuous on $\mathbb{R}$. The cap $\eta \le 1$ is needed because for a large $\delta$, say $\delta = 100$, the choice $c = \frac1\delta$ would give a small $c$ and a small cubic gap.
>
> *Numbers.* For $\delta = 0.01$: $\eta = 0.01$, $c = 100$, $x = 100.005$, and $x^3 - c^3 = 3\cdot 100^2\cdot 0.005 + 3\cdot 100\cdot 0.005^2 + 0.005^3 = 150.007500125 \ge 1$.

> **Solution 13.5**
>
> (a) Fix $x \in (0, 1)$. Since $1 + n^2x^2 > n^2x^2$, we have $0 < g_n(x) < \frac{nx}{n^2x^2} = \frac{1}{nx}$, and $\frac{1}{nx} \to 0$, so $g_n(x) \to 0$ by the squeeze theorem.
>
> (b) Positivity is clear. The inequality $g_n(x) \le \frac12$ is $2nx \le 1 + n^2x^2$, that is $(nx - 1)^2 \ge 0$, with equality exactly when $nx = 1$. For $n \ge 2$, the point $x = \frac1n$ lies in $(0, 1)$ and $g_n(\frac1n) = \frac{1}{1 + 1} = \frac12$.
>
> (c) Take $\varepsilon_0 = \frac12$. Let $M \in \mathbb{N}$, and choose $n = M + 1 \ge 2$ and $x = \frac1n \in (0, 1)$. Then $\lvert g_n(x) - 0 \rvert = \frac12 \ge \varepsilon_0$. By Negation 13.3 the convergence is not uniform. Each $g_n$ is continuous (a quotient of polynomials with nonzero denominator) and the limit $0$ is continuous, so this answers Problem 7(a): the bump keeps its height $\frac12$ and slides towards the missing endpoint $0$.
>
> (d) $g_{10}(0.5) = \frac{5}{1 + 25} = \frac{5}{26} \approx 0.192308$; compare the bound $\frac{1}{nx} = 0.2$ from (a).

> **Solution 13.6**
>
> (a) $f(2) = 5$ and $g(2) = -2$, so $A = 6$ and $B = 3$. Since $\lvert f(x) - f(2) \rvert = 2\lvert x - 2 \rvert$ and $\lvert g(x) - g(2) \rvert = \lvert x - 2 \rvert$:
>
> $\delta_1$: $2\lvert x - 2 \rvert < 1$ needs $\delta_1 = \frac12$. $\delta_2$: $\lvert x - 2 \rvert < \frac{\varepsilon}{2A} = \frac{0.05}{12} = \frac{1}{240}$, so $\delta_2 = \frac{1}{240}$. $\delta_3$: $2\lvert x - 2 \rvert < \frac{\varepsilon}{2B} = \frac{0.05}{6} = \frac{1}{120}$, so $\delta_3 = \frac{1}{240}$. Hence $\delta = \frac{1}{240} \approx 0.0041667$.
>
> *Direct check.* $f(x)g(x) = (2x + 1)(x - 4) = 2x^2 - 7x - 4$ and $f(2)g(2) = -10$, so $f(x)g(x) + 10 = 2x^2 - 7x + 6 = (2x - 3)(x - 2)$. If $\lvert x - 2 \rvert < \frac{1}{240}$ then $\lvert 2x - 3 \rvert = \lvert 1 + 2(x - 2) \rvert < 1 + \frac{2}{240} = \frac{121}{120}$, so $\lvert f(x)g(x) + 10 \rvert < \frac{1}{240}\cdot\frac{121}{120} = \frac{121}{28800} \approx 0.0042014 < 0.05$.
>
> (b) On $\lvert x - 2 \rvert < \delta$ write $x = 2 + s$ with $\lvert s \rvert < \delta$; then $\lvert (2x - 3)(x - 2) \rvert = \lvert (1 + 2s)s \rvert$, whose supremum over $\lvert s \rvert < \delta$ is $\delta(1 + 2\delta)$ (approached as $s \to \delta$). A radius works exactly when $\delta(1 + 2\delta) \le 0.05$, that is $2\delta^2 + \delta - 0.05 \le 0$. The positive root is $\delta = \frac{-1 + \sqrt{1.4}}{4} \approx 0.045804$. The recipe's $\frac{1}{240}$ is about 11 times smaller, which is the price of a proof that works for all continuous $f$ and $g$.

> **Solution 13.7**
>
> *Scratch work.* $\frac{1}{g(x)} - \frac{1}{g(c)} = \frac{g(c) - g(x)}{g(x)g(c)}$. The numerator is controlled. The denominator must be kept away from $0$: if $g(x)$ is within $\frac{\lvert g(c) \rvert}{2}$ of $g(c)$, then $\lvert g(x) \rvert \ge \lvert g(c) \rvert - \lvert g(x) - g(c) \rvert > \frac{\lvert g(c) \rvert}{2}$.
>
> *Proof.* Let $\varepsilon > 0$ and $\gamma = \lvert g(c) \rvert > 0$. Continuity of $g$ at $c$ gives $\delta_1 > 0$ with $\lvert g(x) - g(c) \rvert < \frac\gamma2$ when $\lvert x - c \rvert < \delta_1$, and $\delta_2 > 0$ with $\lvert g(x) - g(c) \rvert < \frac{\varepsilon\gamma^2}{2}$ when $\lvert x - c \rvert < \delta_2$. Let $\delta = \min(\delta_1, \delta_2)$. For $x \in S$ with $\lvert x - c \rvert < \delta$, we have $\lvert g(x) \rvert > \frac\gamma2$, so
>
> $\Big\lvert \frac{1}{g(x)} - \frac{1}{g(c)} \Big\rvert = \frac{\lvert g(c) - g(x) \rvert}{\lvert g(x) \rvert\,\gamma} < \frac{\varepsilon\gamma^2/2}{(\gamma/2)\gamma} = \varepsilon .$
>
> *Numbers.* For $g(x) = x$, $c = 0.5$, $\varepsilon = 0.1$: $\gamma = 0.5$, $\delta_1 = 0.25$, $\delta_2 = \frac{0.1\cdot 0.25}{2} = 0.0125$, so $\delta = 0.0125$. On $(0.4875, 0.5125)$ the worst point is near the left end, where $\big\lvert \frac{1}{0.4875} - 2 \big\rvert \approx 0.051282 < 0.1$.

> **Solution 13.8**
>
> (a) Suppose $K$ is not bounded. Then for every $n \in \mathbb{N}$ there is $x_n \in K$ with $\lvert x_n \rvert > n$. By compactness some subsequence $x_{n_k}$ converges, so it is bounded (Theorem 4.4): $\lvert x_{n_k} \rvert \le C$ for all $k$. But $\lvert x_{n_k} \rvert > n_k \ge k$, which exceeds $C$ for $k > C$. Contradiction.
>
> (b) By Theorem 4.16 it suffices to show: if $x_n \in K$ and $x_n \to x \in \mathbb{R}$, then $x \in K$. By compactness some subsequence $x_{n_k}$ converges to a point $p \in K$. But every subsequence of a convergent sequence converges to the same limit (Theorem 4.8), so $x_{n_k} \to x$, and limits are unique (Theorem 4.3), so $x = p \in K$.
>
> (c) $(0, 1]$: not closed (Section 13.6), not compact. $[0, \infty)$: unbounded, not compact. $\mathbb{Q} \cap [0, 1]$: not closed (rational truncations of $\frac{\sqrt2}{2} \approx 0.7071$ converge to an irrational point of $[0, 1]$), not compact. $\{\frac1n\}$: the sequence $\frac1n$ in the set converges to $0$, which is not in the set, so it is not closed and not compact. $\{0\} \cup \{\frac1n\}$: compact. It is bounded, and closed: if $p$ is a limit of points of the set and $p \ne 0$, then $p > 0$, the terms are eventually greater than $\frac p2$, and only finitely many points of the set exceed $\frac p2$. A convergent sequence that eventually takes values in a finite set is eventually constant (if $d > 0$ is the smallest distance between two of those values, the terms are eventually within $\frac d2$ of $p$, hence within $d$ of each other, hence equal), so $p$ is one of those values and lies in the set; and if $p = 0$, it is in the set by definition. Closed and bounded sets are compact by the proof of Theorem 13.2.

> **Solution 13.9**
>
> (a) By Exercise 13.8(a), $K$ is bounded, and it is nonempty, so $s = \sup K$ exists by the least upper bound property. By Theorem 4.18 there are $x_n \in K$ with $x_n \to s$. By compactness a subsequence converges to some $p \in K$; it also converges to $s$ (Theorem 4.8), so $s = p \in K$ (Theorem 4.3).
>
> (b) Let $f : [a, b] \to \mathbb{R}$ be continuous. By Theorem 13.3, $f([a, b])$ is compact, and it is nonempty. By (a) it contains its supremum: $\sup f([a, b]) = f(d)$ for some $d \in [a, b]$, and then $f(x) \le f(d)$ for all $x$, an absolute maximum. The function $-f$ is also continuous, so it has an absolute maximum at some $c$; then $f(c) \le f(x)$ for all $x$, an absolute minimum. This is the Min–Max theorem, proved here without the separate boundedness theorem (Theorem 8.1), which is contained in Exercise 13.8(a).

> **Solution 13.10**
>
> (a) Copy the proof of Theorem 13.3 with $[a, b]$ replaced by $K$. Let $y_n \in f(K)$ and choose $x_n \in K$ with $f(x_n) = y_n$. Compactness of $K$ gives $x_{n_k} \to x \in K$. Continuity at $x$ and Theorem 7.13(3) give $y_{n_k} = f(x_{n_k}) \to f(x) \in f(K)$.
>
> (b) $\sin$ maps the non-compact set $\mathbb{R}$ onto $[-1, 1]$, which is compact. The identity map $x \mapsto x$ maps $(0, 1)$ onto $(0, 1)$, not compact; so does $\frac1x$, which maps $(0, 1]$ onto $[1, \infty)$. For preimages: the constant function $f(x) = 0$ on $\mathbb{R}$ is continuous, $\{0\}$ is compact, and its preimage is all of $\mathbb{R}$, which is not compact. So continuity carries compactness *forwards*, not backwards.

> **Solution 13.11**
>
> We use the calculus facts $e^0 = 1$ and $\lim_{h \to 0}\frac{e^h - 1}{h} = 1$ (the derivative of $e^x$ at $0$).
>
> (a) $g(0) = 1$. From the right, $1 + x + x^2 \to 1$; from the left, $e^x \to 1$ by continuity of $e^x$. Equal one-sided limits equal to $g(0)$ give continuity (Theorems 7.12 and 7.13).
>
> (b) For $h > 0$: $\frac{g(h) - 1}{h} = \frac{h + h^2}{h} = 1 + h \to 1$. For $h < 0$: $\frac{e^h - 1}{h} \to 1$. So $g'(0) = 1$.
>
> (c) $g'(x) = 1 + 2x$ for $x > 0$ and $g'(x) = e^x$ for $x < 0$, with $g'(0) = 1$. For $h > 0$: $\frac{g'(h) - g'(0)}{h} = \frac{2h}{h} = 2$. For $h < 0$: $\frac{e^h - 1}{h} \to 1$. The one-sided limits are $2 \ne 1$, so $g''(0)$ does not exist.
>
> (d) At $h = 0.01$ the right quotient is exactly $2$. At $h = -0.01$ the left quotient is $\frac{e^{-0.01} - 1}{-0.01} \approx 0.995017$, close to $1$.

> **Solution 13.12**
>
> (a) We need $\frac{e^{1/2}(1/2)^{n + 1}}{(n + 1)!} \le 10^{-4}$, with $e^{1/2} \approx 1.648721$. For $n = 4$: $\frac{1.648721 \cdot 0.03125}{120} \approx 4.294 \times 10^{-4}$, too large. For $n = 5$: $\frac{1.648721 \cdot 0.015625}{720} \approx 3.578 \times 10^{-5} \le 10^{-4}$. So $n = 5$. (Without a calculator, $e^{1/2} < 2$ gives the slightly weaker bound $\frac{2}{64\cdot 720} \approx 4.34 \times 10^{-5}$, which also suffices.)
>
> (b) $P_5(\frac12) = 1 + 0.5 + 0.125 + 0.0208333 + 0.0026042 + 0.0002604 = 1.6486979$, so $e^{1/2} - P_5(\frac12) \approx 2.335 \times 10^{-5}$. And $P_5(-\frac12) = 1 - 0.5 + 0.125 - 0.0208333 + 0.0026042 - 0.0002604 = 0.6065104$, so $e^{-1/2} - P_5(-\frac12) \approx 2.025 \times 10^{-5}$. Both are below the guaranteed $3.578 \times 10^{-5}$, and the error at $-\frac12$ is smaller, as Worked example 13.11 predicts.

> **Solution 13.13**
>
> Apply integration by parts on $[c, x]$ to $u(t) = f''(t)$ and $v(t) = (x - t)^2$, both continuously differentiable ($u' = f'''$ is continuous, $v'(t) = -2(x - t)$):
>
> $\displaystyle \int_c^x f'''(t)(x - t)^2\,dt = \big(f''(x)\cdot 0 - f''(c)(x - c)^2\big) + 2\int_c^x f''(t)(x - t)\,dt .$
>
> By Theorem 13.6 (which applies, since $f$ is in particular twice continuously differentiable), $\int_c^x f''(t)(x - t)\,dt = f(x) - f(c) - f'(c)(x - c)$. Dividing by 2 and substituting,
>
> $\displaystyle \frac12\int_c^x f'''(t)(x - t)^2\,dt = -\frac{f''(c)}{2}(x - c)^2 + f(x) - f(c) - f'(c)(x - c),$
>
> which rearranges to the claimed formula.
>
> *Check.* For $f(x) = x^3$: $f(1) = 1$, $f'(1) = 3$, $f''(1) = 6$, $f''' = 6$. The polynomial part at $x = 2$ is $1 + 3 + \frac62 = 7$, and the remainder is $\frac12\int_1^2 6(2 - t)^2\,dt = 3\cdot\frac13 = 1$. Total $8 = 2^3$.

> **Solution 13.14**
>
> (a) By parts with $u = \log x$, $v = \frac{x^3}{3}$ on $[a, 1]$: $\int_a^1 x^2\log x\,dx = \big[\frac{x^3}{3}\log x\big]_a^1 - \int_a^1 \frac{x^2}{3}\,dx = -\frac{a^3}{3}\log a - \frac{1 - a^3}{9}$. As $a \to 0^+$, $a^3\log a = a\cdot(a^2\log a) \to 0\cdot 0 = 0$ (Worked example 13.13). So $\int_0^1 x^2\log x\,dx = -\frac19 \approx -0.111111$. At $a = 0.01$ the truncated value is $\frac{10^{-6}}{3}\cdot 4.605170 - \frac{1 - 10^{-6}}{9} \approx -0.1111095$.
>
> (b) An antiderivative of $\log x$ on $(0, \infty)$ is $x\log x - x$ (its derivative is $\log x + 1 - 1$). So $\int_a^1 \log x\,dx = (0 - 1) - (a\log a - a) \to -1$, using $a\log a \to 0$ (Worked example 9.10). Hence $\int_0^1 \log x\,dx = -1$.
>
> (c) $\int_a^1 x^{-2}\,dx = \big[-x^{-1}\big]_a^1 = \frac1a - 1 \to \infty$ as $a \to 0^+$, so the improper integral diverges.

> **Solution 13.15**
>
> (a) $f_n(x) = \frac n2\Big[\frac{t^3}{3}\Big]_{x - 1/n}^{x + 1/n} = \frac{n}{6}\Big(\big(x + \tfrac1n\big)^3 - \big(x - \tfrac1n\big)^3\Big) = \frac n6\Big(\frac{6x^2}{n} + \frac{2}{n^3}\Big) = x^2 + \frac{1}{3n^2}$. So $\lvert f_n(x) - f(x) \rvert = \frac{1}{3n^2}$ for every $x$; given $\varepsilon > 0$, any $M$ with $M^2 > \frac{1}{3\varepsilon}$ works for all $x$, so the convergence is uniform. Yet $x^2$ is not uniformly continuous (Worked example 13.3).
>
> (b) Using $(x + h)^4 - (x - h)^4 = 8x^3h + 8xh^3$ with $h = \frac1n$: $f_n(x) = \frac n8\big((x + h)^4 - (x - h)^4\big) = x^3 + \frac{x}{n^2}$. Take $\varepsilon_0 = 1$; given $M$, choose $n = M$ and $x = M^2$; then $\lvert f_M(x) - f(x) \rvert = \frac{M^2}{M^2} = 1 \ge \varepsilon_0$. By Negation 13.3 the convergence is not uniform (though it is pointwise, since $\frac{x}{n^2} \to 0$ for fixed $x$).
>
> (c) Uniform continuity is sufficient for Theorem 13.9 but not necessary: the averages of $x^2$ converge uniformly anyway, because the second derivative of $x^2$ is constant and the averaging error depends only on it. For $x^3$ the second derivative $6x$ is unbounded, and uniform convergence fails.

> **Solution 13.16**
>
> (a) $s'(t) = \cos t + \frac32\cos(3t)$, so $\lvert s'(t) \rvert \le 1 + \frac32 = \frac52$. At $t = 0$, $s'(0) = \frac52$, so no smaller constant bounds $\lvert s' \rvert$. Take $L = 2.5$.
>
> (b) The proof gives $\lvert s(t + \frac1n) - s(t) \rvert \le \frac{L}{n}$ for all $t$. We need $\frac{2.5}{n} < 0.01$, that is $n > 250$, so $n = 251$.
>
> (c) With $h = \frac{1}{251}$ and the identity of Worked example 13.14, $s(t + h) - s(t) = 2\cos(t + \frac h2)\sin\frac h2 + \cos(3t + \frac{3h}{2})\sin\frac{3h}{2}$. Its absolute value is at most $2\sin\frac h2 + \sin\frac{3h}{2}$, with equality at $t = -\frac h2$, where both cosines equal $1$. Numerically the worst error is $\approx 0.0099601$, just below $0.01$ and very close to the Lipschitz bound $\frac{2.5}{251} \approx 0.0099602$.
>
> (d) For $a, b \ge 0$, $\lvert \sqrt a - \sqrt b \rvert \le \sqrt{\lvert a - b \rvert}$: if $a \ge b$, this is $\sqrt a \le \sqrt b + \sqrt{a - b}$, which follows by squaring, since $(\sqrt b + \sqrt{a - b})^2 = a + 2\sqrt{b(a - b)} \ge a$. With $a = \lvert x + h \rvert$, $b = \lvert x \rvert$ and the reverse triangle inequality $\lvert\, \lvert x + h \rvert - \lvert x \rvert\, \rvert \le h$, we get $\lvert f(x + h) - f(x) \rvert \le \sqrt h$ for every $x$. At $x = 0$ the value is exactly $\sqrt h$, so $\sup_x\lvert f(x + \frac1n) - f(x) \rvert = \frac{1}{\sqrt n} \to 0$: uniform convergence. For $n = 100$ the worst error is $0.1$. The function is not Lipschitz near $0$, by the argument of Exercise 13.1(d), so Theorem 13.7 does not apply, but Theorem 13.8 does.

> **Solution 13.17**
>
> (a) Bolzano–Weierstrass needs a sequence bounded above *and* below. The sequence $x_n = n$ lies in $[0, \infty)$ and has no convergent subsequence. The claim is false; there is nothing to repair. (Theorem 4.11 was used correctly; the gap is earlier.)
>
> (b) The radius $\delta = \frac{\varepsilon}{2c + 1}$ depends on $c$, so this proves continuity at each point, not uniform continuity (checklist item 1). The claim is true. Repair: for $x, c \in [0, 10]$, $\lvert x + c \rvert \le 20$, so $\lvert x^2 - c^2 \rvert \le 20\lvert x - c \rvert$; take $\delta = \frac{\varepsilon}{20}$, which does not depend on $c$. (Alternatively, Theorem 8.10.)
>
> (c) With $\delta = B\varepsilon = 3\varepsilon$ the chain gives only $\lvert f(x) - f(c) \rvert < B\delta = 9\varepsilon$. Concretely, for $\varepsilon = 0.1$: $\delta = 0.3$, and $x = 0.2$, $c = 0$ satisfy $\lvert x - c \rvert < \delta$ but $\lvert f(x) - f(c) \rvert = 0.6 > 0.1$. The claim is true; repair: $\delta = \frac{\varepsilon}{B} = \frac\varepsilon3$, giving $\lvert f(x) - f(c) \rvert \le 3\lvert x - c \rvert < 3\cdot\frac\varepsilon3 = \varepsilon$. This is the slip found in Section 13.5.

## 13.13 Summary

The Final Assignment of 18.100A is a compressed version of the whole course, and the skill it tests is reading definitions as quantifier strings. The order of the quantifiers encodes what may depend on what: moving "for all points" to the right of "there exists $\delta$" or "there exists $M$" turns continuity into uniform continuity and pointwise convergence into uniform convergence. Negating a definition is mechanical (swap the quantifiers, keep their ranges, turn "$P$ implies $Q$" into "$P$ and not $Q$"), and the negation is itself a recipe for a proof: name the bad $\varepsilon_0$, take the challenge as arbitrary, and produce explicit witnesses.

The positive proofs use a small set of tools over and over: adding and subtracting to split a quantity, bounding the factors that do not shrink, finding an estimate from which the variable has disappeared, and arguing by contradiction through sequences and subsequences. Sequential compactness names the property that makes the subsequence argument work: $[a, b]$ is compact by Bolzano–Weierstrass, continuous images of compact sets are compact, and from these the Min–Max theorem and uniform continuity on $[a, b]$ follow. Taylor's theorem gives bounds uniform on intervals; integration by parts turns it into an exact integral formula. Improper integrals are limits of ordinary integrals. A bounded derivative, or more generally uniform continuity, makes small translates and moving averages converge uniformly.

- Each variable in a definition may depend only on the variables quantified before it.
- Negation: $\forall \leftrightarrow \exists$, ranges kept, $\text{not}(P \Rightarrow Q) = P$ and not $Q$, $<$ becomes $\ge$.
- A counterexample must keep every hypothesis but one; tick each one.
- $\varepsilon$ management: add and subtract, bound moving factors by local boundedness, split $\varepsilon$, take a minimum of finitely many radii.
- Compact (sequential): every sequence has a subsequence converging in the set. For subsets of $\mathbb{R}$: closed and bounded.
- $\lvert e^x - P_n(x) \rvert \le \frac{e^R R^{n + 1}}{(n + 1)!}$ on $[-R, R]$, and $f(x) = f(c) + f'(c)(x - c) + \int_c^x f''(t)(x - t)\,dt$.
- $\int_0^1 x\log x\,dx = \lim_{a \to 0^+}\int_a^1 x\log x\,dx = -\frac14$.
- $\lvert f' \rvert \le L$ gives $\sup_x\lvert f(x + \frac1n) - f(x) \rvert \le \frac Ln$; uniform continuity is enough for uniform convergence of translates.
- Review every proof: order of choices, unused hypotheses, strictness at the last step, division by zero, and $\delta = \varepsilon/B$ rather than $B\varepsilon$.

## Sources

- MIT OpenCourseWare, 18.100A Real Analysis, Fall 2020, instructor Casey Rodriguez: [course page](https://ocw.mit.edu/courses/18-100a-real-analysis-fall-2020/).
- 18.100A Final Assignment (December 6, 2020), Problems 1–7: the three negations of Problem 1 (Negations 13.1–13.3), the examples of Problem 2(a) (Worked examples 13.5, 13.6), the product theorem of Problem 2(b) (Theorem 13.1), the definition of compactness and Problem 3 (Definition 13.1, Theorems 13.2, 13.3), Problem 4 (Section 13.7), Problem 5 (Theorems 13.5, 13.6), Problem 6 (Definition 13.2, Worked example 13.13, Section 13.9), Problem 7 (Worked example 13.4, Theorem 13.7).
- 18.100A Recitation: Final Exam Review (Korina Digalaki): the definitions of continuity and uniform continuity and the remark on the position of the quantifier; Problem 10 (Section 13.5, including the slip $\delta = B\varepsilon$); Problem 11 (Worked example 13.9); Problem 12 (Section 13.7); Examples 13–15 and the comparison table of uniform continuity and uniform convergence (Sections 13.2, 13.10); Problem 16 (Theorem 13.9).
- Lecture 14 (negation recipe and Negation 13, via Chapter 7), Lecture 15 (Theorem 4, algebra of continuous functions), Lecture 17 video (the proof by contradiction and Bolzano–Weierstrass that continuity on $[a, b]$ implies uniform continuity, and the remark on compact sets), Lecture 20 (Taylor's theorem, via Chapter 9), Lecture 22 (integration by parts, via Chapter 10) and Lecture 24 video (the negation of uniform convergence).
- Exercises: 13.3 adapted from Final Assignment Problems 1(i) and 2(a)(ii); 13.5 a second answer to Problem 7(a); 13.8–13.10 extend Problem 3; 13.11 adapted from the recitation's Problem 11; 13.12 adapted from Problem 5(a); 13.13 extends Problem 5(b); 13.14 adapted from Problem 6(a); 13.15 adapted from the recitation's Problem 16; 13.16 adapted from Problem 7(b); 13.17(c) based on the recitation's Problem 10. All other exercises and all solutions are original.
- Supplementary: Jiří Lebl, *Basic Analysis: Introduction to Real Analysis*, Section 7.4 (compactness and sequential compactness, Theorem 7.4.11), Section 5.5 (improper integrals) and Section 4.3 (Taylor's theorem).
- Earlier chapters of this book used here: Theorems 4.3, 4.4, 4.7, 4.8, 4.11, 4.12, 4.16, 4.18 (sequences), 5.6 (Bolzano–Weierstrass), 7.10, 7.12, 7.13, 7.15, 7.17 (limits and continuity), 8.1, 8.2, 8.4, 8.5, 8.8, 8.10, 8.11 (continuity on intervals), 9.4, 9.6, 9.10, 9.12, 9.19, 9.23 and Worked example 9.10 (differentiation), 10.6–10.9, 10.12, 10.13 (integration), Negation 11.1 and Theorems 11.5, 12.1, 12.2, 12.4 and Worked example 12.4 (sequences of functions).
