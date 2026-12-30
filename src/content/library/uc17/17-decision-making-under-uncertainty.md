## 17.1 A bet most people refuse

Lecture 20 of 14.01 opens with a coin. The lecturer offers the class a bet: heads, you win \$125; tails, you lose \$100. He insists there is no right answer and asks for a show of hands. Most students refuse, and he remarks that this is the typical response he gets.

On the surface, refusing is odd. Flip the coin many times and you win \$125 about half the time and lose \$100 about half the time, so on average you come out \$12.50 ahead per flip. The bet is better than fair. Every model of choice in this book so far would say: a person who likes money should take a deal that pays money on average. Yet most people, and most of a room of MIT students, turn it down.

One student suggests that the answer depends on how much money you have. Another says that, for a student without much wealth, the position you end up in after losing feels much worse than the position after winning feels good. The lecturer agrees and names the idea that explains both remarks. People do not judge a gamble by its *expected value*. They judge it by its *expected utility*. And because utility has diminishing marginal utility, the pain of losing \$100 is larger than the joy of winning \$125.

Uncertainty is everywhere in economic life. The lecturer lists his own examples: whether to refinance a mortgage, which college to send a child to, how much life insurance to buy. Students face smaller versions, such as whether to study for the final or carry an umbrella. All the consumer theory of Chapters 4 to 6 assumed that you know exactly what a purchase gives you. This chapter drops that assumption. We need four things:

- a precise description of a risky prospect (a *lottery*) and its average outcome (its *expected value*);
- a rule for ranking lotteries (*expected utility*), and an understanding of why that rule needs more from a utility function than Chapter 4 did;
- a way to measure how much a person dislikes risk in dollars (the *certainty equivalent* and the *risk premium*);
- the applications that make the theory worth having: insurance, the pooling and spreading of risk, the trouble insurance markets get into when buyers know more than sellers, and the puzzle of why people buy lottery tickets.

## 17.2 Lotteries and expected value

### Describing a risky prospect

The real problem is to describe something whose outcome you do not yet know. Economists call any such prospect a **lottery**, whether it is a state lottery ticket, a coin flip, an exam grade or the chance your house burns down. The word is deliberately broad: a lottery is simply a list of possible outcomes with a probability attached to each.

> **Definition 17.1 (lottery)**
>
> A lottery $X$ is a finite list of possible outcomes $x_1, x_2, \ldots, x_n$ together with probabilities $\pi_1, \pi_2, \ldots, \pi_n$, where each $\pi_i \ge 0$ and $\pi_1 + \pi_2 + \cdots + \pi_n = 1$. The outcome $x_i$ occurs with probability $\pi_i$.

We measure outcomes in this chapter as **final wealth** (or final income, or consumption, which the lecture uses interchangeably). The symbol $\pi_i$ is the Greek letter pi with a subscript; it follows the notation of Problem Set 8, which writes $\pi_A$, $\pi_C$, $\pi_F$ for the probabilities of the grades A, C and F. It has nothing to do with the number 3.14159.

A sure thing is a lottery too: the lottery with one outcome, $x_1$, and probability $\pi_1 = 1$. Economists call it a **degenerate** lottery. Comparing a risky lottery with a sure amount is the basic act of this chapter.

Two warnings about the description. First, it must be in terms of final positions, not changes. The coin bet changes wealth by $-100$ or $+125$; for a student who starts with \$100, the lottery is "final wealth 0 with probability $\tfrac12$, final wealth 225 with probability $\tfrac12$". Problem Set 8 makes the same point in a hint: be sure to calculate your total wealth in each state. Second, the probabilities must be known. Here we take them as given. That is a real limitation: many important risks (a new technology, a pandemic) come without reliable probabilities. Economists sometimes call such unquantifiable uncertainty *ambiguity*; the course does not cover it, and neither will we.

### Expected value

The first summary of a lottery is its average outcome.

> **Definition 17.2 (expected value)**
>
> The expected value of a lottery $X$ is the probability-weighted average of its outcomes, $E[X] = \pi_1 x_1 + \pi_2 x_2 + \cdots + \pi_n x_n = \sum_{i = 1}^{n} \pi_i x_i$.

The lecturer's description is the same in words: the probability that you lose times the value if you lose plus the probability that you win times the value if you win. Chapter 10 used this formula to judge a manager's gamble with company money.

For the coin bet, measured as a change in wealth,

$$
E[\text{change}] = 0.5 \times (-100) + 0.5 \times 125 = -50 + 62.5 = 12.5 .
$$

Measured as final wealth for a student with \$100, $E[X] = 0.5 \times 0 + 0.5 \times 225 = 112.5$, which is the starting \$100 plus the expected gain of \$12.50. The two descriptions agree, as they must: adding a fixed amount to every outcome adds the same amount to the expected value, because the probabilities sum to 1.

Why is the expected value the natural "average"? Imagine repeating the coin bet independently a very large number of times. The **law of large numbers**, which the lecture invokes, says that the average result per repetition settles down close to the expected value. Over 10,000 flips you would win about 5,000 times and lose about 5,000 times, for an average close to \$12.50 per flip. So the expected value is what you get "on average, if I did this enough times", in the lecturer's words. The catch is that most risky choices in life are made once. You do not get 10,000 tries at choosing a college. That is why expected value alone cannot be the whole story.

> **Definition 17.3 (fair bet)**
>
> A bet, measured as a change in wealth, is **fair** if its expected value is zero, **more than fair** (favourable) if its expected value is positive, and **unfair** if its expected value is negative.

The lecture's example of a fair bet is "tails you lose \$100, heads you win \$100": $0.5(-100) + 0.5(100) = 0$. The \$125 versus \$100 bet is more than fair. A bet in which tails loses \$100 and heads wins only \$75 has expected value $0.5(-100) + 0.5(75) = -12.5$ and is unfair. And a \$1 state lottery ticket, which the lecture says returns roughly 50 cents in expectation, is badly unfair: the expected change in wealth is about $-\$0.50$ per ticket.

### How spread out is a lottery? Variance

Two lotteries can have the same expected value and very different risk. "Win or lose \$1" and "win or lose \$1,000,000" are both fair. To measure spread we use the **variance**, the expected squared distance of the outcome from its mean:

$$
\operatorname{Var}(X) = \sum_{i = 1}^{n} \pi_i \,\big(x_i - E[X]\big)^2 , \qquad \sigma_X = \sqrt{\operatorname{Var}(X)} .
$$

The square root $\sigma_X$ (sigma) is the **standard deviation**, measured in dollars like the outcomes themselves. For the coin bet with final wealth 0 or 225, each outcome is \$112.50 from the mean, so $\operatorname{Var}(X) = 0.5(112.5)^2 + 0.5(112.5)^2 = 12{,}656.25$ and $\sigma_X = 112.5$. The course does not use variance in Lecture 20, but we will need it in two places: for the approximate formula for the risk premium in Section 17.5 and for diversification in Section 17.7.

A useful shortcut for a two-outcome lottery that pays $a$ with probability $\pi$ and $b$ with probability $1 - \pi$: the mean is $\pi a + (1 - \pi) b$ and

$$
\operatorname{Var}(X) = \pi (1 - \pi) (a - b)^2 .
$$

Derivation: the distance of $a$ from the mean is $a - \pi a - (1 - \pi) b = (1 - \pi)(a - b)$, and the distance of $b$ is $b - \pi a - (1 - \pi) b = -\pi (a - b)$. So $\operatorname{Var}(X) = \pi (1 - \pi)^2 (a - b)^2 + (1 - \pi)\pi^2 (a - b)^2 = \pi (1 - \pi)(a - b)^2 \big[(1 - \pi) + \pi\big] = \pi(1 - \pi)(a - b)^2$. Check on the coin bet: $0.5 \times 0.5 \times 225^2 = 12{,}656.25$.

> **Worked example 17.1: the grade lottery (adapted from Problem Set 8)**
>
> Problem Set 8 asks you to view your grade as a lottery. You get an A with probability $\pi_A = 0.2$, a C with probability $\pi_C = 0.6$ and an F with probability $\pi_F = 0.2$. Your wealth is \$400. An A pays you \$500, an F costs you \$300, and a C changes nothing.
>
> *Final wealth in each state.* $w_A = 400 + 500 = 900$, $w_C = 400 + 0 = 400$, $w_F = 400 - 300 = 100$. Check the probabilities: $0.2 + 0.6 + 0.2 = 1$.
>
> *Expected value.* $E[w] = 0.2(900) + 0.6(400) + 0.2(100) = 180 + 240 + 20 = 440$. Equivalently, the expected change is $0.2(500) + 0.6(0) + 0.2(-300) = 100 - 60 = 40$, and $400 + 40 = 440$.
>
> *Variance.* The deviations from 440 are $460$, $-40$ and $-340$. So $\operatorname{Var}(w) = 0.2(460^2) + 0.6(40^2) + 0.2(340^2) = 42{,}320 + 960 + 23{,}120 = 66{,}400$, and $\sigma_w = \sqrt{66{,}400} \approx 257.7$.
>
> The grade lottery is more than fair: it adds \$40 to your wealth on average. Whether you would *want* it is a different question, which Worked example 17.2 answers.

## 17.3 Expected utility

### Why expected value is not enough

If people ranked lotteries by expected value alone, everyone would take the \$125/\$100 coin bet and nobody would buy insurance. (Section 17.6 shows that insurance companies must charge more than the expected value of what they pay out, so insurance is always an unfair bet for the buyer in expected-value terms.) The behaviour we see, refusing favourable bets and paying for insurance, needs a different rule.

The intuition, as the lecture puts it, is that the joy of winning is smaller than the pain of losing. Chapter 4 introduced **diminishing marginal utility**: each extra unit of a good adds less utility than the one before. The lecture's pizza image fits perfectly here. The first pizza means much more to you than the fifth, so you badly want to avoid outcomes in which you get no pizza at all. Apply the same idea to money. The \$100 you would lose are dollars you use for essentials; the \$125 you would win are extra dollars spent on less urgent things. Measured in utility, the loss is bigger than the gain even though in dollars it is smaller.

An analogy helps, and it has a limit. Think of utility as a measure of how happy a level of wealth makes you, and imagine a hiker climbing a hill that gets less steep near the top. A step down from the middle of the slope loses more height than a step up gains. Diminishing marginal utility is that flattening. The analogy breaks in one important way: utility in Chapter 4 was only *ordinal*, a ranking with no meaningful size, whereas height is measurable. We will see shortly that expected utility needs a little more than a ranking, though less than a true measurement.

### The expected utility rule

> **Definition 17.4 (expected utility)**
>
> Given a utility function $u$ defined over final wealth, the expected utility of a lottery $X$ with outcomes $x_i$ and probabilities $\pi_i$ is $EU(X) = E[u(X)] = \pi_1 u(x_1) + \pi_2 u(x_2) + \cdots + \pi_n u(x_n)$. A person who follows **expected utility theory** prefers lottery $X$ to lottery $Y$ exactly when $EU(X) > EU(Y)$.

For two outcomes this is the formula on the course's final review notes:

$$
EU = \Pr(\text{lose}) \cdot u(\text{lose}) + \Pr(\text{win}) \cdot u(\text{win}) .
$$

Notice the one change from expected value: we average the *utilities* of the outcomes, not the outcomes themselves. The function $u$ here is a **utility-of-wealth function** (economists also say a *Bernoulli utility function*, after the eighteenth-century mathematician Daniel Bernoulli, who first proposed the idea). It summarises how much a person values each level of total wealth, before the uncertainty is resolved.

### The lecture's calculation

The lecture takes the utility function from consumer theory, $u(c) = \sqrt{c}$, with consumption $c$ equal to wealth, and a student who starts with \$100.

Without the bet, wealth is \$100 for sure, so utility is $u(100) = \sqrt{100} = 10$.

With the bet, wealth is $100 - 100 = 0$ with probability $\tfrac12$ and $100 + 125 = 225$ with probability $\tfrac12$. The expected utility is

$$
EU = 0.5\,\sqrt{0} + 0.5\,\sqrt{225} = 0.5 \times 0 + 0.5 \times 15 = 7.5 .
$$

Since $7.5 < 10$, the student refuses the bet. This is the whole explanation of the show of hands. The bet raises expected *wealth* from 100 to 112.5, but it lowers expected *utility* from 10 to 7.5.

Compare with the utility of the expected value: $u(E[X]) = \sqrt{112.5} \approx 10.61$. Expected utility (7.5) is well below the utility of the average outcome (10.61). The gap between these two numbers is the signature of risk aversion, and Theorem 17.2 below explains why it always points this way when $u$ is concave.

### Seeing it on a graph

The lecture draws this as Figure 20-1, reproduced in our Figure 17-1. Wealth is on the horizontal axis and utility on the vertical axis. The curve is $u(w) = \sqrt{w}$. (The lecturer warns that we do not usually graph utility, because it is ordinal; the graph is there for intuition, and Theorem 17.1 below explains why it is legitimate for expected utility.)

<!-- visual:f17-1 -->

Read the figure in four steps. Point $a$ is where the student starts: wealth 100, utility 10. The gamble puts the student either at the origin (wealth 0, utility 0) or at point $b$ (wealth 225, utility 15). Draw the straight line, or **chord**, from the origin to $b$. Because the two outcomes are equally likely, both the expected wealth and the expected utility sit at the *midpoint* of that chord, point $c$: wealth 112.5 and utility 7.5. Point $c$ lies below point $a$, so expected utility is lower than the utility of not betting. The concave curve bends above its chords, and that bending is the whole story.

The lecture's figure also marks the wealth 56.25 on the horizontal axis. That is the sure wealth that gives utility 7.5, because $\sqrt{56.25} = 7.5$. We will name it in Section 17.5: it is the *certainty equivalent* of the gamble.

Why does the midpoint of the chord give the expected values? A point on the chord between $(x_1, u(x_1))$ and $(x_2, u(x_2))$ can be written as $\big(\pi x_1 + (1 - \pi) x_2,\ \pi u(x_1) + (1 - \pi) u(x_2)\big)$ for some $\pi$ between 0 and 1: the same weights apply to both coordinates. The first coordinate is $E[X]$ and the second is $EU$. With $\pi = \tfrac12$ the point is the midpoint. With other probabilities it slides along the chord, closer to the more likely outcome.

> **Worked example 17.2: expected utility of the grade lottery (adapted from Problem Set 8)**
>
> Continue Worked example 17.1 with utility $u(w) = \sqrt{w}$, as in Problem Set 8.
>
> *Utilities of the three final wealths.* $\sqrt{900} = 30$, $\sqrt{400} = 20$, $\sqrt{100} = 10$.
>
> *Expected utility.* $EU = 0.2(30) + 0.6(20) + 0.2(10) = 6 + 12 + 2 = 20$.
>
> *Compare with the sure starting wealth.* Not taking the lottery leaves wealth \$400 with utility $\sqrt{400} = 20$. The lottery gives exactly the same expected utility, $EU = 20$. So the student is exactly indifferent between the grade lottery and keeping \$400 for sure, even though the lottery adds \$40 on average.
>
> *Compare with the utility of expected value.* $u(440) = \sqrt{440} \approx 20.98 > 20$. The \$40 of extra expected wealth is exactly cancelled, in utility terms, by the risk.
>
> Problem Set 8 then asks for the sure wealth $w^\ast$ that gives the same utility as the lottery. Here $\sqrt{w^\ast} = 20$, so $w^\ast = 400$. Section 17.5 calls $w^\ast$ the certainty equivalent.

### Utility over lotteries: the von Neumann–Morgenstern framework

Why should a rational person maximise expected utility, rather than some other formula? The course takes expected utility theory as a simplifying modelling assumption: the lecturer says the approach is, once again, to make simplifying assumptions that allow us to write down sensible models while capturing the key elements. There is also a deeper justification, which goes beyond the course and which we sketch for completeness.

*Beyond the course.* In 1944 the mathematician John von Neumann and the economist Oskar Morgenstern showed that expected utility follows from a few axioms about how a person ranks lotteries. Write $X \succsim Y$ for "lottery $X$ is at least as good as lottery $Y$", and write $\alpha X + (1 - \alpha) Z$ for the **compound lottery** that first flips a biased coin and then runs lottery $X$ with probability $\alpha$ or lottery $Z$ with probability $1 - \alpha$. The axioms are:

- **Completeness and transitivity.** Any two lotteries can be ranked, and the rankings are consistent. These are the same assumptions Chapter 4 made for bundles of goods.
- **Continuity.** If $X \succ Y \succ Z$, there is some probability $\alpha$ for which the mixture $\alpha X + (1 - \alpha) Z$ is exactly as good as $Y$. No outcome is infinitely good or infinitely bad.
- **Independence.** If $X \succsim Y$, then $\alpha X + (1 - \alpha) Z \succsim \alpha Y + (1 - \alpha) Z$ for every lottery $Z$ and every $\alpha$ between 0 and 1. Mixing both lotteries with the same third lottery does not reverse the ranking, because in the event that $Z$ is drawn, the choice between $X$ and $Y$ does not matter.

> **Theorem (von Neumann–Morgenstern, stated without proof; beyond the course)**
>
> If preferences over lotteries satisfy completeness, transitivity, continuity and independence, then there is a utility function $u$ over outcomes such that $X \succsim Y$ exactly when $E[u(X)] \ge E[u(Y)]$. Moreover, $u$ is unique up to a positive affine transformation: another function $v$ represents the same preferences in this way if and only if $v = \alpha + \beta u$ for constants $\alpha$ and $\beta > 0$.

The proof needs more machinery than we have room for. But the second half of the theorem, uniqueness up to positive affine transformations, has a part we can prove now, and it tells us something important about how expected utility differs from Chapter 4.

### Expected utility needs a stronger kind of utility

Chapter 4 showed that utility is ordinal: any strictly increasing transformation $f(u)$ represents the same preferences over bundles (Theorem 4.1 states the consequence for the marginal rate of substitution). Under certainty you can square a utility function, take its logarithm, or multiply it by 7, and nothing about choice changes.

Under uncertainty this is no longer true. Watch what happens to the lecture's coin bet if we replace $u(w) = \sqrt{w}$ by its square, $v(w) = \big(\sqrt{w}\big)^2 = w$. Squaring is strictly increasing on non-negative numbers, so $u$ and $v$ rank every *sure* amount identically. But for the bet:

- with $u$: $EU = 0.5\sqrt{0} + 0.5\sqrt{225} = 7.5 < u(100) = 10$, so the student refuses;
- with $v$: $EU = 0.5(0) + 0.5(225) = 112.5 > v(100) = 100$, so the student accepts.

The same ranking of sure amounts, opposite choices over the lottery. Expected utility depends on the *curvature* of $u$, not only on its ranking of outcomes. Only a restricted family of transformations preserves curvature:

> **Theorem 17.1 (positive affine transformations preserve expected-utility choices)**
>
> Let $v(w) = \alpha + \beta u(w)$ with $\beta > 0$. Then for any two lotteries $X$ and $Y$, $E[v(X)] > E[v(Y)]$ if and only if $E[u(X)] > E[u(Y)]$.

**Proof.** Let $X$ have outcomes $x_i$ with probabilities $\pi_i$. Then

$$
E[v(X)] = \sum_i \pi_i \big(\alpha + \beta u(x_i)\big) = \alpha \sum_i \pi_i + \beta \sum_i \pi_i u(x_i) = \alpha + \beta\, E[u(X)] ,
$$

where the last step uses $\sum_i \pi_i = 1$. The same holds for $Y$. Subtracting, $E[v(X)] - E[v(Y)] = \beta\big(E[u(X)] - E[u(Y)]\big)$. Since $\beta > 0$, the two differences have the same sign. ∎

This is why the lecturer can choose $u = 0.1c$ instead of $u = c$, or $u = c^2/1000$ instead of $u = c^2$, simply to make the starting utility equal to 10 in each case: rescaling by a positive constant cannot change any decision. It is also why a graph like Figure 17-1 is meaningful: its *shape* (concave, straight or convex) is preserved by every allowed transformation, even though the numbers on the vertical axis are not. Utility in expected utility theory is sometimes called **cardinal** for this reason, with the caveat that its zero and its unit remain arbitrary.

The sanity check: with $u = \sqrt{w}$ and $v = 5 + 2\sqrt{w}$, the coin bet gives $E[v] = 5 + 2(7.5) = 20$ against $v(100) = 5 + 2(10) = 25$. The student still refuses, by the same margin in $u$-units ($2.5$) scaled by $\beta = 2$ ($5$).

## 17.4 Attitudes toward risk

### Three utility functions, three people

The lecture's second step is to vary the utility function while keeping the coin bet and the starting wealth of \$100 fixed. It chooses three functions, each scaled so that the starting utility is 10:

$$
u_1(c) = \sqrt{c}, \qquad u_2(c) = 0.1\,c, \qquad u_3(c) = \frac{c^2}{1000} .
$$

Check the scaling: $\sqrt{100} = 10$, $0.1 \times 100 = 10$, $100^2/1000 = 10$.

> **Worked example 17.3: the same bet, three attitudes**
>
> In each case the lottery is final wealth 0 or 225 with probability $\tfrac12$ each, against a sure \$100.
>
> *Square root.* $EU_1 = 0.5\sqrt{0} + 0.5\sqrt{225} = 7.5 < 10$. Refuse.
>
> *Linear.* $EU_2 = 0.5(0.1 \times 0) + 0.5(0.1 \times 225) = 0.5 \times 22.5 = 11.25 > 10$. Accept.
>
> *Square.* $EU_3 = 0.5 \times 0 + 0.5 \times 225^2/1000 = 0.5 \times 50.625 = 25.3125 > 10$. Accept, with a large gain in expected utility.
>
> Now make the bet unfair: tails loses \$100, heads wins only \$75, so the winning wealth is 175 and the expected value of the change is $-12.50$.
>
> *Square root.* $EU_1 = 0.5\sqrt{175} \approx 0.5 \times 13.229 = 6.614 < 10$. Refuse.
>
> *Linear.* $EU_2 = 0.5 \times 17.5 = 8.75 < 10$. Refuse.
>
> *Square.* $EU_3 = 0.5 \times 175^2/1000 = 0.5 \times 30.625 = 15.3125 > 10$. Accept an unfair bet.
>
> These are the lecture's three cases, and the last calculation is the "work out the math" the lecturer leaves to the class: a person with $u_3$ takes a bet with negative expected value because it raises expected utility.

The three functions differ in exactly one respect: how marginal utility changes with wealth. For $u_1$ marginal utility $u_1'(c) = \tfrac{1}{2\sqrt{c}}$ falls as $c$ rises; for $u_2$ it is the constant 0.1; for $u_3$ it is $u_3'(c) = c/500$, which rises. The lecture names the three attitudes after them.

> **Definition 17.5 (attitudes toward risk)**
>
> (A lottery is non-degenerate if at least two different outcomes have positive probability.) A person is **risk averse** if, for every non-degenerate lottery $X$, she strictly prefers receiving its expected value $E[X]$ for sure to facing the lottery: $u(E[X]) > E[u(X)]$. She is **risk neutral** if she is always indifferent, $u(E[X]) = E[u(X)]$, and **risk loving** if she always prefers the lottery, $u(E[X]) < E[u(X)]$.

The 2007 midterm solution states the risk-averse case in words: the person "prefers an amount for sure than any lottery that has that amount as expected value but involves some risk". A risk-neutral person cares only about expected value, as the lecture says, and so takes any bet that is more than fair, is indifferent to fair bets, and refuses unfair ones. A risk-averse person refuses all fair bets and some favourable ones. A risk lover accepts all fair bets and some unfair ones.

Figure 17-2 shows the three cases side by side, matching the lecture's Figures 20-1, 20-2 and 20-3.

<!-- visual:f17-2 -->

In each panel, point $a$ is the starting position, $b$ is the winning outcome and $c$ is the midpoint of the chord from the losing outcome (the origin) to $b$. In the concave panel, $c$ is below $a$; in the linear panel, the chord lies along the utility line itself, and $c$ is above $a$ only because the bet is favourable; in the convex panel, $c$ is far above $a$. The curvature decides on which side of the curve the chords fall.

### The theorem behind the pictures: Jensen's inequality

The pictures suggest a general rule: concave utility means risk aversion. A function is **concave** if every chord lies on or below its graph; **strictly concave** if every chord lies strictly below the graph except at its endpoints. In symbols, $u$ is strictly concave if for all $a \ne b$ and all $\pi$ strictly between 0 and 1,

$$
u\big(\pi a + (1 - \pi) b\big) > \pi u(a) + (1 - \pi) u(b) .
$$

If $u$ is twice differentiable, a sufficient condition is $u''(w) < 0$ everywhere: marginal utility $u'$ is strictly decreasing, which is diminishing marginal utility. Convexity is the same with the inequality reversed ($u'' > 0$, increasing marginal utility), and a linear function has $u'' = 0$.

> **Theorem 17.2 (risk aversion is concavity)**
>
> Let $u$ be a utility-of-wealth function. Then $u(E[X]) > E[u(X)]$ for every non-degenerate finite lottery $X$ if and only if $u$ is strictly concave. Likewise, risk neutrality corresponds to linear $u$ (meaning $u(w) = \alpha + \beta w$) and risk loving to strictly convex $u$.

**Proof.** *Concavity implies risk aversion.* We use induction on the number of outcomes $n$, assuming without loss of generality that the outcomes are distinct and every $\pi_i > 0$ (outcomes with zero probability can be dropped; equal outcomes can be merged). For $n = 2$, the claim $u(\pi_1 x_1 + \pi_2 x_2) > \pi_1 u(x_1) + \pi_2 u(x_2)$ is exactly the definition of strict concavity with $\pi = \pi_1$ and $1 - \pi = \pi_2$.

Suppose the claim holds for every lottery with $n - 1$ distinct outcomes, and take a lottery with $n \ge 3$ distinct outcomes. Split off the last outcome. Let $s = \pi_1 + \cdots + \pi_{n-1} = 1 - \pi_n$, which lies strictly between 0 and 1, and let $m = \tfrac{1}{s}\sum_{i < n} \pi_i x_i$ be the expected value of the first $n - 1$ outcomes with probabilities rescaled to add to 1. Then $E[X] = s\,m + \pi_n x_n$. If $m \ne x_n$, the two-point case gives $u(s m + \pi_n x_n) > s\,u(m) + \pi_n u(x_n)$; if $m = x_n$, the two sides are equal. The induction hypothesis applied to the rescaled $(n - 1)$-outcome lottery gives $u(m) > \sum_{i < n} \tfrac{\pi_i}{s} u(x_i)$, so $s\,u(m) > \sum_{i < n} \pi_i u(x_i)$. Combining, and noting that at least one of the two inequalities is strict,

$$
u(E[X]) \ge s\,u(m) + \pi_n u(x_n) > \sum_{i < n} \pi_i u(x_i) + \pi_n u(x_n) = E[u(X)] .
$$

*Risk aversion implies concavity.* Suppose $u(E[X]) > E[u(X)]$ for every non-degenerate lottery. Take any $a \ne b$ and $\pi$ strictly between 0 and 1, and let $X$ pay $a$ with probability $\pi$ and $b$ with probability $1 - \pi$. Then $E[X] = \pi a + (1 - \pi) b$, and the assumption says $u(\pi a + (1 - \pi) b) > \pi u(a) + (1 - \pi) u(b)$, which is the definition of strict concavity.

The linear and convex cases are the same argument with $=$ and $<$ in place of $>$. ∎

The inequality $u(E[X]) \ge E[u(X)]$ for concave $u$ is known in mathematics as **Jensen's inequality**. The course's final review notes put the economic content in one line: expected utility is different from the utility of expected value, since utility functions are usually concave (diminishing marginal utility of income). Concave, linear and convex utility give risk aversion, neutrality and love of risk respectively.

The sanity check on the lecture's numbers: $u_1(E[X]) = \sqrt{112.5} \approx 10.61 > 7.5 = E[u_1(X)]$; $u_2(E[X]) = 11.25 = E[u_2(X)]$; $u_3(E[X]) = 112.5^2/1000 \approx 12.66 < 25.31 = E[u_3(X)]$.

### Diagnosing a utility function

To decide someone's attitude toward risk, compute the second derivative.

- $u(w) = \sqrt{w}$: $u' = \tfrac12 w^{-1/2}$, $u'' = -\tfrac14 w^{-3/2} < 0$ for $w > 0$. Risk averse. (This is Jane's utility in the 2007 midterm, where the solution concludes she is risk averse "by the concavity of her utility function".)
- $u(w) = w$: $u'' = 0$. Risk neutral. (Paul's utility in the same exam.)
- $u(w) = \ln w$: $u' = 1/w$, $u'' = -1/w^2 < 0$. Risk averse.
- $u(w) = w^2$: $u'' = 2 > 0$. Risk loving.
- $u(w) = w^\rho$ for $w > 0$: $u'' = \rho(\rho - 1) w^{\rho - 2}$, negative for $0 < \rho < 1$, zero for $\rho = 1$, positive for $\rho > 1$.

A utility function need not have the same curvature everywhere. Section 17.9 meets a function that is concave at low wealth and convex at high wealth, which is how Friedman and Savage tried to explain why the same people buy insurance and lottery tickets.

### Small bets: everyone is nearly risk neutral

The lecture's third experiment shrinks the bet by a factor of 100: tails you lose \$1, heads you win \$1.25. Far more hands go up. Why should the same risk-averse student accept the small bet but refuse the large one?

The lecturer's answer: a smooth utility function is *locally linear*. Zoom in on Figure 17-1 near point $a$ and the curve looks like a straight line. For a bet that is tiny relative to wealth, utility barely bends between the two outcomes, so the risk-averse person behaves almost like a risk-neutral one and accepts any favourable bet. With $u = \sqrt{w}$ and wealth 100:

$$
EU = 0.5\sqrt{99} + 0.5\sqrt{101.25} \approx 0.5(9.94987) + 0.5(10.06231) = 10.00609 > 10 .
$$

The small bet raises expected utility, so the student accepts. The big bet lowered it from 10 to 7.5. The lecturer draws the general moral: what decides whether you take a gamble is your degree of risk aversion together with the size of the risk relative to your resources. A rich person would happily take the \$100/\$125 bet, and the lecturer says he would.

This also answers a student's question about the law of large numbers. If you could play the \$100/\$125 bet many times, wouldn't the risk average out? The lecture's reply has two parts. A risk-neutral person would take the bet whether it is offered once or a hundred times, because only the expected value matters to her. For a risk-averse person, the number of repetitions does matter, and Section 17.7 shows why: spreading a risk across many independent pieces is exactly how insurers and investors reduce it.

## 17.5 Certainty equivalent and risk premium

### Measuring dislike of risk in dollars

Expected utility tells us *whether* a person accepts a gamble, but the number itself (7.5 "utils") means nothing on its own, since by Theorem 17.1 we could rescale it at will. We want a measure of how much a person dislikes a risk that is in dollars, can be compared across people, and does not depend on an arbitrary choice of units. The lecture finds it with a thought experiment: suppose the teacher could force you to take the \$100/\$125 bet unless you paid him. How much would you pay to escape?

To answer, find the sure amount of wealth that makes you exactly as well off as the gamble.

> **Definition 17.6 (certainty equivalent)**
>
> The certainty equivalent $CE$ of a lottery $X$ is the sure wealth that gives the same utility as the lottery's expected utility: $u(CE) = E[u(X)]$. If $u$ is continuous and strictly increasing, $CE$ exists (the expected utility lies between the utilities of the worst and best outcomes, so some wealth between them has exactly that utility) and $CE = u^{-1}\big(E[u(X)]\big)$.

Problem Set 8 phrases it as the guaranteed payoff at which a person is indifferent between accepting the guaranteed payoff and facing the lottery. Because $u$ is strictly increasing (more wealth is better), the inverse function $u^{-1}$ exists and the certainty equivalent is unique.

For the lecture's student with $u = \sqrt{w}$: $\sqrt{CE} = 7.5$, so $CE = 7.5^2 = 56.25$. Facing the coin bet is exactly as good, for this student, as holding \$56.25 for sure. That is the number on the horizontal axis of Figure 17-1: go across from the expected utility 7.5 to the curve, then down to the wealth axis.

> **Definition 17.7 (risk premium)**
>
> The risk premium of a lottery $X$ is the difference between its expected value and its certainty equivalent: $RP = E[X] - CE$. It is the amount of expected wealth a person would give up to replace the lottery by a sure amount.

For the coin bet, $RP = 112.5 - 56.25 = 56.25$. The student would accept a sure \$56.25 in place of a lottery worth \$112.50 on average.

### Paying to avoid a gamble

The lecture's question was slightly different: starting from \$100, how much would you pay to avoid being forced into the gamble? If you pay $x$, you keep $100 - x$ for sure. You are willing to pay as long as $u(100 - x) \ge E[u(X)]$, so the maximum is the $x$ with $100 - x = CE$:

$$
x_{\max} = w_0 - CE = 100 - 56.25 = 43.75 .
$$

This is the lecture's answer: you would pay \$43.75, almost half your wealth, to escape a bet that on average gives you \$12.50. In class, a student proposed "the difference between the two utilities" and the lecturer made it precise by converting utilities to dollars: utility 10 corresponds to \$100, and utility 7.5 corresponds to $7.5^2 = \$56.25$.

How do the two numbers, 43.75 and 56.25, relate? Write the gamble's expected value as the starting wealth plus the expected gain, $E[X] = w_0 + g$ with $g = 12.5$. Then

$$
w_0 - CE = \big(E[X] - g\big) - CE = RP - g = 56.25 - 12.5 = 43.75 .
$$

So the most you would pay to avoid a gamble equals the risk premium minus the gamble's expected gain. The lecture uses the phrase "risk premium" loosely for the \$43.75, the payment to avoid this gamble. We keep the standard textbook definition $RP = E[X] - CE$ throughout. In the insurance example of Section 17.6 the lecture defines the risk premium as the amount a person pays *above the fair price* of insurance, and that amount, \$99, is exactly $E[X] - CE$ for the uninsured lottery.

### How favourable must a bet be?

The lecture turns the question around: how large would the heads payoff $G$ have to be before the student accepts? She accepts if $EU \ge 10$, that is,

$$
0.5\sqrt{0} + 0.5\sqrt{100 + G} \ge 10 \iff \sqrt{100 + G} \ge 20 \iff 100 + G \ge 400 \iff G \ge 300 .
$$

A student in class found the same answer: utility must reach 20 when you win, and $20^2 = 400$. The bet must pay \$300 against a \$100 loss, odds of 3 to 1 on a fair coin, before this student would accept. At $G = 300$ the expected gain is $0.5(300) - 0.5(100) = 100$, and the student is only just indifferent. The lecturer's comment is worth repeating: the square root was a perfectly ordinary utility function in consumer theory, yet under uncertainty it predicts that a person pays almost half her wealth to avoid a favourable bet and needs 3-to-1 odds to accept one. That is the power of diminishing marginal utility.

### The sign of the risk premium

> **Theorem 17.3 (the risk premium and the shape of utility)**
>
> Let $u$ be continuous and strictly increasing. Then the risk premium is positive for every non-degenerate lottery if and only if $u$ is strictly concave; it is zero for every lottery if and only if $u$ is linear; and it is negative for every non-degenerate lottery if and only if $u$ is strictly convex.

**Proof.** Because $u$ is strictly increasing, comparing two wealth levels is the same as comparing their utilities: $CE < E[X]$ if and only if $u(CE) < u(E[X])$. By definition $u(CE) = E[u(X)]$. So $RP = E[X] - CE > 0$ if and only if $E[u(X)] < u(E[X])$, which by Theorem 17.2 holds for every non-degenerate lottery exactly when $u$ is strictly concave. The linear and convex cases follow in the same way. ∎

A negative risk premium means a risk lover would *pay* to take on risk: her certainty equivalent exceeds the expected value. With $u_3 = c^2/1000$ and the lecture's coin bet, $E[u_3] = 25.3125$, so $CE^2/1000 = 25.3125$, $CE = \sqrt{25{,}312.5} \approx 159.10$, and $RP = 112.5 - 159.10 \approx -46.60$. And a risk-neutral person has $CE = E[X]$ and pays no risk premium at all, as the lecture says.

The certainty equivalent also gives a quick decision rule that never needs utility numbers: **accept a lottery instead of a sure amount $s$ if and only if $CE > s$**. That is because $u$ is increasing, so $E[u(X)] > u(s)$ exactly when $u(CE) > u(s)$, exactly when $CE > s$.

> **Worked example 17.4: to pay or not to pay for parking (adapted from Midterm 1, 2007)**
>
> Jane has daily income \$100 and utility $u(I) = \sqrt{I}$. If she skips the parking meter, she is caught with probability $\tfrac14$ and fined \$36. What is the most she would pay for a day's parking? Paul has the same income and odds but utility $u(I) = I$. If parking costs \$9.25, who pays and who cheats?
>
> *Attitudes.* Jane's utility is strictly concave ($u'' = -\tfrac14 I^{-3/2} < 0$), so she is risk averse. Paul's is linear, so he is risk neutral.
>
> *Jane's cheating lottery.* Income $100 - 36 = 64$ with probability $\tfrac14$, income 100 with probability $\tfrac34$. $EU = 0.25\sqrt{64} + 0.75\sqrt{100} = 0.25(8) + 0.75(10) = 2 + 7.5 = 9.5$. Her certainty equivalent is $9.5^2 = 90.25$.
>
> *Jane's maximum price.* Paying $x$ leaves $100 - x$ for sure. She is indifferent when $\sqrt{100 - x} = 9.5$, i.e. $100 - x = 90.25$, so $x = 9.75$. Paying the meter is insurance against the ticket, and \$9.75 is her maximum premium.
>
> *Paul's maximum price.* His expected income from cheating is $0.25(64) + 0.75(100) = 16 + 75 = 91$, so he pays at most $100 - 91 = 9$, the expected fine $\tfrac14 \times 36$.
>
> *At a price of \$9.25.* Paul compares $100 - 9.25 = 90.75$ with 91 and cheats, since $90.75 < 91$. Jane compares $\sqrt{90.75} \approx 9.5263$ with 9.5 and pays the meter, since \$9.25 is below her \$9.75.
>
> *Jane's risk premium.* The expected value of her cheating lottery is 91 and its certainty equivalent 90.25, so $RP = 0.75$. Her maximum price, 9.75, is the expected fine (9) plus the risk premium (0.75).

### Experiment: how curvature drives the certainty equivalent

The interactive below lets you change the curvature of utility and the size of the bet. Utility is $u(w) = w^\rho$, which covers all three attitudes: $0 < \rho < 1$ is concave, $\rho = 1$ linear, $\rho > 1$ convex. The default reproduces the lecture: $\rho = 0.5$, starting wealth \$100, a loss of \$100 and a gain of \$125 with probability $\tfrac12$ each.

<!-- visual:i17-1 -->

Things to try. Keep $\rho = 0.5$ and raise the gain until the decision flips to "accept": it happens at \$300, the lecture's 3-to-1 odds. Set $\rho = 1$: the certainty equivalent equals the expected value, the risk premium is zero, and the decision depends only on whether the expected gain is positive. Set $\rho = 2$: the readout shows the lecture's risk lover, with a certainty equivalent of about \$159 and a negative risk premium. Finally, shrink both the loss and the gain to \$1 and \$1.25 at $\rho = 0.5$: the risk premium almost vanishes, which is the next topic.

### Why small risks hardly matter: the Arrow–Pratt approximation

*Beyond the course.* The lecture's observation that small bets make everyone nearly risk neutral can be made quantitative. The result is due to Kenneth Arrow and John Pratt (1960s).

Write the lottery as its mean plus a random deviation: $X = \bar w + \varepsilon$, where $\bar w = E[X]$, the deviation $\varepsilon$ has $E[\varepsilon] = 0$, and $\operatorname{Var}(\varepsilon) = \sigma^2$. Suppose the deviations are small compared with $\bar w$ and $u$ is smooth. We approximate both sides of $u(CE) = E[u(X)]$ by Taylor's theorem around $\bar w$.

Right side, to second order:

$$
E[u(\bar w + \varepsilon)] \approx E\Big[u(\bar w) + u'(\bar w)\,\varepsilon + \tfrac12 u''(\bar w)\,\varepsilon^2\Big] = u(\bar w) + u'(\bar w)\,E[\varepsilon] + \tfrac12 u''(\bar w)\,E[\varepsilon^2] = u(\bar w) + \tfrac12 u''(\bar w)\,\sigma^2 .
$$

The middle term vanishes because $E[\varepsilon] = 0$, and $E[\varepsilon^2] = \sigma^2$ because the mean of $\varepsilon$ is zero.

Left side: $CE = \bar w - RP$, and the risk premium is small when the risk is small, so a first-order approximation suffices: $u(\bar w - RP) \approx u(\bar w) - u'(\bar w)\,RP$.

Setting the two sides equal and cancelling $u(\bar w)$:

$$
-u'(\bar w)\,RP \approx \tfrac12 u''(\bar w)\,\sigma^2 \quad\Longrightarrow\quad RP \approx \tfrac12\,A(\bar w)\,\sigma^2, \qquad A(w) = -\frac{u''(w)}{u'(w)} .
$$

The quantity $A(w)$ is the **coefficient of absolute risk aversion**. It is positive for concave $u$, zero for linear $u$ and negative for convex $u$, matching Theorem 17.3. It is unchanged by positive affine transformations: if $v = \alpha + \beta u$, then $v' = \beta u'$ and $v'' = \beta u''$, so the $\beta$ cancels. This is reassuring: by Theorem 17.1, a measure of risk aversion that changed under rescaling would be meaningless.

For $u = \sqrt{w}$: $u' = \tfrac12 w^{-1/2}$ and $u'' = -\tfrac14 w^{-3/2}$, so $A(w) = \dfrac{\tfrac14 w^{-3/2}}{\tfrac12 w^{-1/2}} = \dfrac{1}{2w}$. For $u = \ln w$: $A(w) = \dfrac{1/w^2}{1/w} = \dfrac1w$. In both cases risk aversion *falls* with wealth, which is the lecture's point that a rich person happily takes a bet a poor student refuses.

The approximation explains the small-bet result. The risk premium is proportional to the *variance*, which grows with the *square* of the stakes. Scale a bet down by a factor of 100 and its expected gain falls by a factor of 100, but its risk premium falls by a factor of about 10,000. For small enough bets the expected gain always wins.

Sanity checks, with $u = \sqrt{w}$ and starting wealth 100:

- Small bet (lose \$1 or win \$1.25): $\bar w = 100.125$ and $\sigma^2 = 0.25 \times 2.25^2 = 1.265625$, so $RP \approx \tfrac12 \times \tfrac{1}{200.25} \times 1.265625 \approx 0.0031601$. The exact value is $\bar w - CE = 100.125 - 10.006090^2 \approx 0.0031602$. Excellent agreement.
- Large bet (lose \$100 or win \$125): $\bar w = 112.5$ and $\sigma^2 = 12{,}656.25$, so $RP \approx \tfrac12 \times \tfrac{1}{225} \times 12{,}656.25 = 28.125$. The exact value is 56.25. The approximation is off by a factor of 2, because the bet is so large that it reaches the steep part of the curve near zero wealth, where the second-order Taylor expansion is poor.

So the Arrow–Pratt formula is a guide to small risks, not a substitute for the exact calculation when the stakes are a large share of wealth.

## 17.6 Insurance

### Insurance is paying to avoid a gamble

The lecture's first application follows directly from the thought experiment of Section 17.5. You would pay \$43.75 to avoid a gamble your teacher forces on you. Nature forces gambles on all of us: you might get sick, your house might burn down, you might be hit by a car. **Insurance** lets you pay a sure amount, the **premium**, in exchange for a promise that the insurer will cover the loss if the bad event happens. In the lecture's words, insurance is a way to avoid taking a gamble, and you pay an insurer to avoid gambling that you might have to go to the hospital just as you would pay to avoid the coin bet.

### Actuarially fair insurance

The lecture's example is a healthy 25-year-old with income \$40,000, a 1% chance each year of being hit by a car, and \$30,000 of hospital bills if he is. His utility is $u(c) = \sqrt{c}$.

The expected cost of the accident is $0.01 \times 30{,}000 = \$300$ per year. Over a long life, accidents happen about once every 100 years, so an insurer charging \$300 a year would collect $100 \times 300 = 30{,}000$ in premiums per accident and pay out \$30,000 in benefits.

> **Definition 17.8 (actuarially fair premium)**
>
> Insurance that pays the full loss $L$ if a bad event of probability $p$ occurs is **actuarially fair** if its premium equals the expected payout: premium $= p \times L$.

The lecture's definition: the price of insurance equals the probability of the bad outcome times the cost of the bad outcome. Over a large population, the premiums paid in at a fair price are paid out in claims, so a fair insurer just breaks even. Real insurers must also pay for administration and want a profit, so real premiums exceed $pL$. The excess per dollar of coverage is called the **loading**.

### How much will a risk-averse person pay?

> **Worked example 17.5: the lecture's insurance calculation**
>
> *Without insurance.* Income is $40{,}000 - 30{,}000 = 10{,}000$ with probability 0.01 and 40,000 with probability 0.99. $EU = 0.01\sqrt{10{,}000} + 0.99\sqrt{40{,}000} = 0.01(100) + 0.99(200) = 1 + 198 = 199$. As the lecture notes, this is close to the utility of 200 he would have with no risk at all, because the accident is rare.
>
> *With full insurance at premium $x$.* If he is hit, his income is $40{,}000 - 30{,}000 + 30{,}000 - x = 40{,}000 - x$: the loss and the insurer's payment cancel, and he still pays the premium. If he is not hit, his income is $40{,}000 - x$. Full insurance makes his income certain, so $EU = \sqrt{40{,}000 - x}$.
>
> *Maximum premium.* He buys if $\sqrt{40{,}000 - x} \ge 199$, i.e. $40{,}000 - x \ge 199^2 = 39{,}601$, i.e. $x \le 399$. He will pay up to \$399 for insurance whose expected payout is \$300.
>
> *At the fair premium.* $\sqrt{40{,}000 - 300} = \sqrt{39{,}700} \approx 199.249 > 199$. He strictly gains from fair insurance.
>
> *In the language of Section 17.5.* The uninsured lottery has expected value $0.01(10{,}000) + 0.99(40{,}000) = 39{,}700$ and certainty equivalent $199^2 = 39{,}601$, so its risk premium is $39{,}700 - 39{,}601 = 99$. The maximum premium is the starting income minus the certainty equivalent, $40{,}000 - 39{,}601 = 399$, which is the expected loss plus the risk premium: $300 + 99$.

The lecture calls the extra \$99 the **risk premium**: what he pays above the fair price because he is risk averse. His reasoning, in the lecture's paraphrase: if nothing happens, paying \$399 is a shame but only about 1% of income; if he is hit, he is spared a \$30,000 loss that would leave him with a quarter of his income. Diminishing marginal utility makes the bad state matter much more than its 1% probability suggests.

The same numbers explain why insurers can make money. A risk-neutral insurer facing many independent customers needs only \$300 per customer on average (Section 17.7 makes "many" precise). Any premium between \$300 and \$399 makes both sides better off. The lecturer cites the size of the industry: about \$800 billion a year for US health insurance and about \$1.5 trillion a year spent by American society on insuring risks of all kinds (the lecture's round figures for the United States at the time). He adds that this is not a criticism of insurance: risk aversion is the nature of our utility functions, and paying a risk premium to shed risk is perfectly sensible.

### What makes the risk premium large?

The lecture leaves an exercise for the class: show, with the same kind of mathematics, that the risk premium rises with the size of the loss, falls with income for a given loss, and rises with the degree of risk aversion. Here is the calculation for $u = \sqrt{c}$ and $p = 0.01$. In each case $RP = (w - pL) - \big(p\sqrt{w - L} + (1 - p)\sqrt{w}\big)^2$.

| Income $w$ | Loss $L$ | Expected loss $pL$ | Maximum premium | Risk premium $RP$ |
|---|---|---|---|---|
| 40,000 | 10,000 | 100 | 107.11 | 7.11 |
| 40,000 | 20,000 | 200 | 233.97 | 33.97 |
| 40,000 | 30,000 | 300 | 399.00 | 99.00 |
| 90,000 | 30,000 | 300 | 330.00 | 30.00 |
| 160,000 | 30,000 | 300 | 315.40 | 15.40 |

Tripling the loss from \$10,000 to \$30,000 triples the expected loss but multiplies the risk premium by about 14. Quadrupling income from \$40,000 to \$160,000, with the same loss, cuts the risk premium from \$99 to about \$15. What matters, as the lecture says, is the size of the loss *relative to income*. The Arrow–Pratt formula of Section 17.5 shows why, roughly: the variance $p(1 - p)L^2$ grows with the square of the loss, and the absolute risk aversion $1/(2w)$ falls with income. For the third comparison, take the same $w = 40{,}000$, $L = 30{,}000$, $p = 0.01$ with $u = \ln c$, whose absolute risk aversion $1/c$ is twice that of $\sqrt{c}$: the certainty equivalent is $e^{EU} \approx 39{,}449.31$, the maximum premium about \$550.69 and the risk premium about \$250.69, against \$99 for the square root. And a risk-neutral person, with $A = 0$, pays no risk premium at all. Figure 17-3 plots the risk premium as a function of the loss and of income.

<!-- visual:f17-3 -->

The left panel holds income at \$40,000 and varies the loss from 0 to \$39,000: the risk premium starts flat and then climbs steeply as the loss approaches the whole income, where the square root is steepest. The right panel holds the loss at \$30,000 and varies income: the premium falls quickly as the loss becomes a smaller share of income. The dots mark the five rows of the table.

### Experiment: the insurance decision

<!-- visual:i17-2 -->

The interactive starts at the lecture's numbers. Move the premium slider from \$300 upward and watch expected utility with insurance fall until it crosses the uninsured level at \$399. Then raise income or lower the loss and see the maximum premium approach the fair premium. Switch the utility to "linear" and the maximum premium collapses to exactly the fair premium: a risk-neutral person never pays a loading.

### Choosing how much coverage to buy

*Beyond the course.* The lecture considers only full insurance. In reality people choose deductibles and coverage limits. A short extension shows that the fair premium has a striking property: at that price a risk-averse person wants *exactly* full coverage.

Let wealth be $w$, the loss $L$ occur with probability $p$, and suppose the insurer sells any amount of coverage $q$ (dollars paid out if the loss happens) at price $\gamma$ per dollar of coverage, so the premium is $\gamma q$. The two final wealths are

$$
w_1 = w - L + q - \gamma q = w - L + (1 - \gamma)\,q \ \ \text{(loss)}, \qquad w_2 = w - \gamma q \ \ \text{(no loss)} .
$$

Expected utility as a function of $q$ is $EU(q) = p\,u(w_1) + (1 - p)\,u(w_2)$, and by the chain rule

$$
EU'(q) = p(1 - \gamma)\,u'(w_1) - (1 - p)\,\gamma\,u'(w_2) .
$$

The first term is the extra utility in the loss state from one more dollar of coverage (net of its price), and the second is the utility lost in the no-loss state from paying for it.

> **Theorem 17.4 (full insurance at a fair price)**
>
> If $u$ is strictly concave and differentiable and coverage is priced fairly, $\gamma = p$, then the expected-utility-maximising coverage is full coverage, $q = L$. If instead $\gamma > p$, the optimal coverage is less than $L$.

**Proof.** With $\gamma = p$ the derivative becomes $EU'(q) = p(1 - p)\big[u'(w_1) - u'(w_2)\big]$. Now $w_2 - w_1 = L - q$. If $q < L$, then $w_1 < w_2$, and because strict concavity makes $u'$ strictly decreasing, $u'(w_1) > u'(w_2)$, so $EU'(q) > 0$: more coverage raises expected utility. If $q > L$, the inequalities reverse and $EU'(q) < 0$. So $EU$ rises up to $q = L$ and falls after it, and $q = L$ is the maximum. At $q = L$ both wealths equal $w - pL$: the person is fully insured and pays the fair premium.

If $\gamma > p$, evaluate the derivative at $q = L$, where $w_1 = w_2 = w - \gamma L$ and so $u'(w_1) = u'(w_2)$: $EU'(L) = u'(w - \gamma L)\big[p(1 - \gamma) - (1 - p)\gamma\big] = u'(w - \gamma L)\,(p - \gamma) < 0$. Reducing coverage slightly below $L$ raises expected utility, so full coverage is not optimal. To see that the optimum lies below $L$ and not above it, note that $EU(q)$ is a sum of two strictly concave functions of $q$ ($u$ is strictly concave and $w_1$, $w_2$ are straight-line functions of $q$), so $EU'(q)$ is decreasing in $q$. Since $EU'(L) < 0$, we get $EU'(q) < 0$ for every $q \ge L$, so no coverage level at or above $L$ can be the maximiser. ∎

The intuition: at a fair price, insurance moves wealth between states one for one in expected terms, so it is worth buying until the marginal utility of wealth is equal in the two states, which, since $u'$ is decreasing, means equal wealth. When insurance is loaded, the last dollars of coverage cost more than they are worth in expectation, and a person trades a little risk for a lower premium. This is one economic rationale for deductibles.

> **Worked example 17.6: partial insurance at a loaded price**
>
> Let $u = \sqrt{w}$, wealth $w = 10{,}200$, loss $L = 6{,}600$ with probability $p = 0.2$, and price $\gamma = 0.25$ per dollar of coverage (the fair price would be 0.2).
>
> *First-order condition.* $EU'(q) = 0$ means $p(1 - \gamma)\,u'(w_1) = (1 - p)\gamma\,u'(w_2)$. With $u'(w) = \tfrac{1}{2\sqrt{w}}$ this is $\dfrac{0.2 \times 0.75}{\sqrt{w_1}} = \dfrac{0.8 \times 0.25}{\sqrt{w_2}}$, so $\sqrt{w_2/w_1} = 0.2/0.15 = 4/3$ and $w_2 = \tfrac{16}{9}w_1$.
>
> *Solve for coverage.* $w_1 = 10{,}200 - 6{,}600 + 0.75q = 3{,}600 + 0.75q$ and $w_2 = 10{,}200 - 0.25q$. Then $10{,}200 - 0.25q = \tfrac{16}{9}(3{,}600 + 0.75q) = 6{,}400 + \tfrac43 q$, so $3{,}800 = \big(\tfrac43 + \tfrac14\big)q = \tfrac{19}{12}q$, and $q = 2{,}400$.
>
> *Final wealths.* $w_1 = 3{,}600 + 1{,}800 = 5{,}400$ and $w_2 = 10{,}200 - 600 = 9{,}600$; the premium is $0.25 \times 2{,}400 = 600$. Check: $9{,}600/5{,}400 = 16/9$.
>
> *Compare the options.* Optimal coverage: $EU = 0.2\sqrt{5{,}400} + 0.8\sqrt{9{,}600} \approx 0.2(73.485) + 0.8(97.980) = 14.697 + 78.384 = 93.081$. No insurance: $EU = 0.2\sqrt{3{,}600} + 0.8\sqrt{10{,}200} \approx 12 + 80.796 = 92.796$. Full insurance at the loaded price (premium $0.25 \times 6{,}600 = 1{,}650$): $EU = \sqrt{8{,}550} \approx 92.466$.
>
> Partial coverage beats both extremes. The person insures \$2,400 of the \$6,600 loss and bears the rest himself, like a policy with a large deductible. Since $EU(q)$ is a sum of concave functions of $q$, it is concave, so the first-order condition does give the maximum.

## 17.7 Pooling, spreading and diversifying risk

### Why can an insurer bear what an individual cannot?

Section 17.6 left a question open. The 25-year-old pays \$99 above the expected loss to get rid of his risk. The insurer takes the risk on. Why is the insurer not just as worried about a \$30,000 claim as he was?

The answer is that the insurer does not hold one risk; it holds thousands of independent ones, and their *average* is far more predictable than any single one. The course comes back to this in Lecture 26 on health care: insurance works well through the law of large numbers, which says that as the sample gets large enough the mean is predictable. The lecturer's example is MIT itself. Its insurers know it has around 10,000 to 12,000 employees, a large enough group that they can predict MIT's total health costs and set premiums accordingly.

An analogy: one coin flip is anyone's guess, but the fraction of heads in 10,000 flips will be very close to one half. The analogy breaks in one important place, which we will reach shortly: real risks are not always independent like coin flips. A hurricane hits many houses at once.

### The mathematics of pooling

Let $Y_1, Y_2, \ldots, Y_n$ be the payouts on $n$ policies. Assume each has the same mean $\mu$ and variance $\sigma^2$, and that they are **independent**: what happens on one policy tells you nothing about the others. The insurer cares about the average payout per policy,

$$
\bar Y_n = \frac{Y_1 + Y_2 + \cdots + Y_n}{n} .
$$

> **Theorem 17.5 (pooling independent risks)**
>
> Under these assumptions, $E[\bar Y_n] = \mu$ and $\operatorname{Var}(\bar Y_n) = \sigma^2/n$, so the standard deviation of the average payout is $\sigma/\sqrt{n}$. Consequently, for any margin $k > 0$, the probability that the average payout differs from $\mu$ by $k$ or more is at most $\sigma^2/(n k^2)$, which tends to zero as $n$ grows (the weak law of large numbers).

**Proof.** *Mean.* Expectation is linear (the expected value of a sum is the sum of the expected values, because a probability-weighted sum can be split term by term), so $E[\bar Y_n] = \tfrac1n(\mu + \cdots + \mu) = \tfrac1n \cdot n\mu = \mu$.

*Variance.* Write $D_i = Y_i - \mu$ for the deviation of policy $i$, so $E[D_i] = 0$ and $E[D_i^2] = \sigma^2$. The sum of the payouts minus its mean is $D_1 + \cdots + D_n$, and

$$
\operatorname{Var}\Big(\sum_i Y_i\Big) = E\Big[\Big(\sum_i D_i\Big)^2\Big] = \sum_i E[D_i^2] + \sum_{i \ne j} E[D_i D_j] .
$$

Expanding the square gives $n$ squared terms and $n(n - 1)$ cross terms. For independent $Y_i$ and $Y_j$, the expectation of a product is the product of the expectations, so $E[D_i D_j] = E[D_i]\,E[D_j] = 0 \times 0 = 0$. Hence $\operatorname{Var}(\sum_i Y_i) = n\sigma^2$. Dividing the sum by $n$ divides the variance by $n^2$ (every deviation is divided by $n$, and the variance is a square), so $\operatorname{Var}(\bar Y_n) = n\sigma^2/n^2 = \sigma^2/n$.

*Probability bound.* Let $Z = (\bar Y_n - \mu)^2$, which is never negative. Split its expectation into outcomes with $|\bar Y_n - \mu| \ge k$, where $Z \ge k^2$, and the rest, where $Z \ge 0$. Then $E[Z] \ge k^2 \Pr(|\bar Y_n - \mu| \ge k)$. Since $E[Z] = \operatorname{Var}(\bar Y_n) = \sigma^2/n$, we get $\Pr(|\bar Y_n - \mu| \ge k) \le \sigma^2/(n k^2)$. (This step is Chebyshev's inequality.) ∎

Apply it to the lecture's policy: a \$30,000 loss with probability 0.01. Then $\mu = 300$ and, by the two-outcome formula of Section 17.2, $\sigma^2 = 0.01 \times 0.99 \times 30{,}000^2 = 8{,}910{,}000$, so $\sigma \approx \$2{,}984.96$. For one policy, the payout is either 0 or 30,000: a standard deviation ten times the mean. Pooling changes that dramatically:

| Number of policies $n$ | Mean payout per policy | Standard deviation per policy $\sigma/\sqrt{n}$ |
|---|---|---|
| 1 | 300 | 2,984.96 |
| 10 | 300 | 943.93 |
| 100 | 300 | 298.50 |
| 10,000 | 300 | 29.85 |

With 10,000 policies, an MIT-sized group, the average claim is \$300 give or take about \$30. Chebyshev's bound says the chance of an average claim of \$400 or more (a margin $k = 100$) is at most $8{,}910{,}000/(10{,}000 \times 100^2) = 0.0891$, under 9%. The true probability is far smaller (well under one in a thousand, as an exact binomial calculation shows), since Chebyshev's bound is crude. So a premium of \$400, a third above the fair premium, would cover the pool's claims in all but very rare years. That is why an insurer with a large pool behaves almost like a risk-neutral party and can sell at a price close to the fair premium, which the risk-averse customer happily pays.

Figure 17-4 shows the same fact as a picture.

<!-- visual:f17-4 -->

Each panel shows the probability distribution of the average payout per policy for a pool of $n$ policies. With one policy there are two bars, at 0 and 30,000. With 10 policies the average is still lumpy, mostly 0 or 3,000. With 100 policies there are several bars between 0 and 1,500. By 1,000 policies the distribution is a hump centred on 300 with a standard deviation of about \$94, which is narrow compared with the \$30,000 range of a single policy. The mean never moves; only the spread shrinks, in proportion to $1/\sqrt{n}$.

### When risks move together

*Beyond the course.* The proof used independence in exactly one place: the cross terms $E[D_i D_j]$ vanished. Suppose instead that every pair of policies has the same **correlation** $\rho$ (the Greek letter rho; it lies between $-1$ and 1, and for $n$ policies with a common correlation it cannot be below $-1/(n-1)$), meaning $E[D_i D_j] = \rho\sigma^2$ for $i \ne j$. Then the $n(n - 1)$ cross terms add $n(n - 1)\rho\sigma^2$ and

$$
\operatorname{Var}(\bar Y_n) = \frac{n\sigma^2 + n(n - 1)\rho\sigma^2}{n^2} = \sigma^2\Big(\rho + \frac{1 - \rho}{n}\Big) .
$$

Check: $\rho = 0$ gives $\sigma^2/n$, as before; $\rho = 1$ (all policies pay out together) gives $\sigma^2$, as if there were one policy. For $0 < \rho < 1$, as $n \to \infty$ the variance falls towards $\rho\sigma^2$, not to zero. With $\rho = 0.1$ and the lecture's policy, the standard deviation per policy can never fall below $\sqrt{0.1} \times 2{,}984.96 \approx 943.93$, the same as a pool of just 10 independent policies, however many customers the insurer signs up. That is why floods, earthquakes and pandemics, which hit many policyholders at once, are hard to insure privately: pooling cannot make them predictable.

### Spreading a risk among many people

Pooling combines many separate risks. **Risk spreading** does the opposite: it divides one risk among many people. Go back to the lecture's coin bet, which a student with \$100 and $u = \sqrt{w}$ refuses. Suppose four such students form a syndicate and share the bet equally, so each loses \$25 or wins \$31.25:

$$
EU = 0.5\sqrt{75} + 0.5\sqrt{131.25} \approx 0.5(8.6603) + 0.5(11.4564) = 10.0583 > 10 .
$$

Each member now accepts. With two members (each losing \$50 or winning \$62.50), $EU = 0.5\sqrt{50} + 0.5\sqrt{162.5} \approx 9.9093 < 10$, still a refusal; with three, $EU \approx 10.0337$, an acceptance. Spreading works because the risk premium falls roughly with the square of each person's share (Section 17.5) while each person's expected gain falls only in proportion. With $N$ sharers, each bears $1/N$ of the deviation, so each one's variance is $\sigma^2/N^2$, each one's risk premium is about $\tfrac12 A\sigma^2/N^2$, and the *total* risk premium across all $N$ members is about $\tfrac12 A\sigma^2/N$, which vanishes as $N$ grows. This is the logic of joint-stock companies, of insurance syndicates such as Lloyd's of London, and of the argument (beyond the course) that a government spreading a project's risk over millions of taxpayers can evaluate it almost by expected value alone.

### Diversification

*Beyond the course.* An investor faces the same arithmetic. "Do not put all your eggs in one basket" is diversification: hold several imperfectly correlated risks instead of one.

> **Worked example 17.7: one risky asset or two**
>
> An investor with $u = \sqrt{w}$ has \$100 to invest. Each of two assets turns every \$100 invested into \$169 or \$49 with probability $\tfrac12$ each, and the two assets' outcomes are independent.
>
> *All in one asset.* Final wealth is 169 or 49. $E[w] = 0.5(169) + 0.5(49) = 109$. $EU = 0.5(13) + 0.5(7) = 10$, so $CE = 100$ and $RP = 109 - 100 = 9$. The variance is $0.25 \times 120^2 = 3{,}600$.
>
> *Half in each.* Each half becomes 84.5 or 24.5. Total wealth is $84.5 + 84.5 = 169$ (both good, probability $\tfrac14$), $84.5 + 24.5 = 109$ (one good, one bad, probability $\tfrac12$), or $24.5 + 24.5 = 49$ (both bad, probability $\tfrac14$). $E[w] = 0.25(169) + 0.5(109) + 0.25(49) = 42.25 + 54.5 + 12.25 = 109$, the same as before. $EU = 0.25(13) + 0.5\sqrt{109} + 0.25(7) \approx 3.25 + 5.2202 + 1.75 = 10.2202$, so $CE \approx 10.2202^2 \approx 104.45$ and $RP \approx 4.55$. The variance is $0.25(60^2) + 0.5(0) + 0.25(60^2) = 1{,}800$, half as large.
>
> Diversifying keeps the expected return and halves the variance; the risk premium falls from \$9 to about \$4.55 and the certainty equivalent rises by about \$4.45. If the two assets were perfectly correlated (always good or bad together), the split portfolio would be identical to holding one asset and the gain would disappear.

The eggs-and-baskets analogy breaks in the same place as the coin-flip analogy: baskets that all fall when the same person trips offer no protection. Diversification helps exactly to the extent that risks are not perfectly correlated.

## 17.8 When the buyer knows more: a preview of insurance market failure

### Insurance depends on knowing the odds

Every calculation in Sections 17.6 and 17.7 assumed that the insurer knows the probability of loss. Lecture 25 asks what happens when it does not, and when the buyer knows more about her own risk than the seller does. Information held unequally by the two sides of a trade is called **asymmetric information**. In the course this belongs to the later lectures on social insurance and health care, which Chapter 19 covers; here we preview the core mechanism, because it is a direct consequence of the expected-utility reasoning above.

The lecture starts from Akerlof's **lemons problem** in the used-car market: buyers suspect that a car offered for sale is a bad one, so they offer less, so owners of good cars decline to sell, and trades that would benefit both sides never happen. Insurance is the mirror image. The buyer knows whether she skydives, smokes in bed or feels unwell; the insurer does not.

> **Worked example 17.8: the MIT graduates' insurance company (from Lecture 25)**
>
> You plan to sell health insurance to 100 new MIT graduates. Next year, 90 of them will have no medical costs and 10 will spend \$1,000, but nobody knows in advance who.
>
> *Symmetric ignorance.* Expected claims are $10 \times 1{,}000 = 10{,}000$, or \$100 per graduate, the actuarially fair premium. At \$110, risk-averse graduates still buy (the \$10 is a modest risk premium), so you collect $100 \times 110 = 11{,}000$ and earn \$1,000 in expectation.
>
> *Some buyers know they are healthy.* Suppose 50 of the 90 healthy graduates know for sure they will spend nothing. They will not pay \$110 for insurance they know they will not use. The remaining 50 (40 healthy who do not know it, and the 10 who will get sick) buy. You collect $50 \times 110 = 5{,}500$ but pay out the full \$10,000. You lose \$4,500.
>
> *Raising the price.* To cover \$10,000 of claims from 50 buyers you need at least \$200 each; at \$210 you would collect $50 \times 210 = 10{,}500$ if all 50 stayed. But at \$210 some of the 40 who are probably healthy will decide the price is too high and drop out, while the 10 who will be sick stay. Revenue falls again while claims do not.

The lecture's conclusion is that the insurer can never win this race: as the price rises, healthier and healthier customers leave, until only the sickest remain and the company cannot make money. This process is called **adverse selection**, and when it runs to the end the market for insurance fails: people who would gladly buy insurance at a fair price for their own risk cannot get it.

How bad the problem is depends, according to the lecture, on two factors. The first is how asymmetric the information is: if buyers know their costs exactly, nobody but the sick buys and no price works; if nobody knows anything, nobody drops out. The second is risk aversion: very risk-averse people may buy insurance at a price above their own expected cost, because the risk premium they are willing to pay covers the gap, and then the healthy stay in the pool. That second factor is exactly the risk premium of Section 17.6 at work. Exercise 15 puts numbers on it.

Lecture 26 adds the practical consequence: large employer groups, like MIT's 10,000 or so employees, do not suffer from adverse selection because everyone in the group is enrolled whatever their health, so the law of large numbers does its work. Individuals buying on their own face suspicious insurers, high prices and exclusions for pre-existing conditions. Lecture 25 also introduces the other side of asymmetric information, **moral hazard**: insuring people against an adverse outcome encourages adverse behaviour, because the insurer cannot fully observe what the insured person does or how badly she is really hurt. Both problems, and the case they make for government social insurance, are the subject of Chapter 19.

## 17.9 The lottery puzzle

### A terrible bet that people love

The lecture's second application is the state lottery, which it calls a total rip-off: a \$1 ticket returns roughly 50 cents in expectation. Yet lotteries are wildly popular and have become a major source of revenue for state governments. Expected value says no one should play. What does expected utility say?

The lecture considers four theories, inserting a fifth along the way.

### Theory 1: people are risk loving

If utility were convex, people would accept unfair bets (Worked example 17.3). But the lecture rules this out at once: the same people buy enormous amounts of insurance, around \$1.5 trillion a year across American society by the lecture's estimate, and insurance is an unfair bet that only a risk-averse person accepts. A person cannot be risk loving everywhere and still buy insurance.

### Theory 2: Friedman–Savage preferences

Milton Friedman and Leonard Savage proposed that utility might be concave at low wealth and convex at high wealth. Such a person is risk averse about losses that could make her poor, so she insures against them, but risk loving about gambles that could make her rich, so she buys a lottery ticket with a life-changing prize. The lecture's Figure 20-4 shows the shape; our Figure 17-5 draws a specific example.

*An author-built example.* Measure wealth $w$ in thousands of dollars and let

$$
u(w) = w - 0.06\,w^2 + \frac{0.004}{3}\,w^3, \qquad 0 \le w \le 40 .
$$

Then $u'(w) = 1 - 0.12\,w + 0.004\,w^2$. This quadratic has discriminant $0.12^2 - 4(0.004)(1) = 0.0144 - 0.016 < 0$ and a positive leading coefficient, so $u'(w) > 0$ for every $w$: more wealth is always better. And $u''(w) = -0.12 + 0.008\,w$, which is negative for $w < 15$ and positive for $w > 15$. So $u$ is concave below \$15,000 and convex above.

<!-- visual:f17-5 -->

Now compare two fair 50-50 gambles of the same size, \$4,000 either way.

- *Poor person*, wealth 6: the gamble gives 2 or 10. $u(2) \approx 1.7707$ and $u(10) \approx 5.3333$, so $EU \approx 3.5520$, while $u(6) = 4.128$. She refuses, and would buy insurance against such a risk.
- *Richer person*, wealth 22: the gamble gives 18 or 26. $u(18) = 6.336$ and $u(26) \approx 8.8747$, so $EU \approx 7.6053$, while $u(22) \approx 7.1573$. She accepts a fair gamble, and would accept a somewhat unfair one.

These are the points $b^\ast$ (no gamble) and $b$ (gamble) in the concave region, and $d^\ast$ and $d$ in the convex region of the lecture's figure. As the lecturer clarifies in answer to a student's question, what matters is not the size of the gamble but whether it can carry you into the high-wealth, convex region.

The theory is not crazy, the lecture says, but it fails a test. Most lottery play is not for life-changing jackpots; it is for small scratch tickets where you bet \$1 to win \$10. Those prizes cannot carry anyone into a new region of the utility function, so for them a Friedman–Savage person is risk averse, and should refuse an unfair bet just as she refuses the coin bet. The popularity of small lotteries contradicts the theory.

### Theory 3: entertainment

Our utility functions so far depend only on consumption, but people may also get utility from the thrill of scratching a ticket and seeing whether it wins. This theory fits the evidence on small lotteries: if the thrill comes from each win, many small chances of winning give more thrills than one tiny chance at a jackpot. A student suggested that people prefer small lotteries because they have a much better chance of winning; the lecturer pointed out that, in dollars, the bigger prizes would compensate for the lower frequency, so the student's idea only works if the utility comes from the experience of winning itself, which is the entertainment theory. Its weakness: it is very expensive entertainment, at 50 cents lost per dollar.

### An inserted theory: loss aversion

The lecture inserts a fifth idea, **loss aversion**: people judge outcomes relative to a reference point, typically where they start, and they are far more sensitive to losses than to gains of the same size. Some students might refuse even the tiny bet (lose \$1, win \$1.25), the lecture suggests, and that cannot be ordinary risk aversion, because such a small bet is nearly linear on any smooth utility curve (Section 17.4). It must be that a loss stings in itself.

*An author-built illustration.* Value a change $x$ in wealth by $v(x) = x$ for gains and $v(x) = 2x$ for losses (losses weighted twice as much). For the tiny bet,

$$
0.5\,v(1.25) + 0.5\,v(-1) = 0.5(1.25) + 0.5(-2) = 0.625 - 1 = -0.375 < 0 ,
$$

so the person refuses, even though a smooth expected-utility maximiser accepts (Section 17.4). Loss aversion fits insurance well, since a burned-down house is a painful loss. It can fit lottery play if people do not code the \$1 ticket as a loss. But, the lecture notes, it still does not explain why people favour the small lotteries; that again points to entertainment.

### Theory 4: people misjudge the odds

The last theory, which the lecturer states in deliberately provocative terms, is that people simply do not understand how bad a deal the lottery is. Few students in the class knew the expected payoff was as low as 50 cents per dollar, while television shows the winners of enormous prizes.

### Why the answer matters for policy

The lecture stresses that choosing among these theories is not academic. If people play for entertainment, or have Friedman–Savage or loss-averse preferences, a state lottery is a win-win: players get what they want and the state raises money for schools. Economists sometimes call the lottery a *voluntary tax*, and the lecture notes that politicians who attack taxes rarely attack lotteries. But if people play because they misjudge the odds, the lottery is a bad way to raise revenue, because it raises money from people's mistakes, and there are much better ways to raise revenue (the subject of the course's lectures on taxation, Chapter 18). The final review notes record the state of the debate in one line: lottery behaviour is a puzzle, perhaps explained by risk aversion at low incomes and risk loving at high incomes.

### Assumptions and limits of expected utility

It is worth collecting the assumptions behind this chapter's model.

- Probabilities are known and correctly perceived. The lottery puzzle suggests that real people sometimes misjudge them, and many real risks come with no reliable probabilities at all.
- Preferences satisfy the von Neumann–Morgenstern axioms, especially independence. Experiments (beyond the course) find systematic violations, which led to alternative theories such as prospect theory, of which loss aversion is one ingredient.
- Utility depends only on final wealth. Loss aversion says the reference point matters; the entertainment theory says the process of gambling matters.
- The decision is made in isolation. In reality people hold many risks at once, and a new risk should be judged by how it adds to the others, which is the point of Section 17.7.

None of this makes expected utility useless. As the lecture concludes, a small extension of the consumer model explains a great deal: why people refuse favourable bets, why they insure, why insurers can profit, and why some insurance markets fail. Where it fails, it fails in instructive ways.

## 17.10 Exercises

1. **(Concept and computation)** A bet wins \$40 with probability 0.25 and loses \$10 with probability 0.75. (a) Find its expected value and variance. (b) For what winning amount would the bet be exactly fair? (c) Which of a risk-neutral person, a risk-averse person and a risk lover is certain to accept the original bet, whatever their wealth and utility function? Explain.
2. **(Computation)** Redo the lecture's coin bet (lose \$100 or win \$125, probability $\tfrac12$ each) for a student with $u = \sqrt{w}$ whose wealth is \$400 instead of \$100. Find her expected utility, her decision, the certainty equivalent and the risk premium. What does the comparison with the \$100 student illustrate?
3. **(Computation)** (Adapted from Problem Set 8.) Your wealth is \$1,600 and your utility is $u = \sqrt{w}$. You get an A with probability 0.3, a C with probability 0.5 and an F with probability 0.2. An A pays you \$900, an F costs you \$700, and a C changes nothing. (a) Find your expected wealth and expected utility. (b) Find the certainty equivalent and the risk premium. (c) Would you rather take the grade lottery or keep \$1,600 for sure? By how much, in dollars?
4. **(Computation)** (Adapted from Midterm 1, 2007.) Jane ($u = \sqrt{I}$) and Paul ($u = I$) each have daily income \$100. Skipping the parking meter, a driver is caught with probability 0.2 and fined \$51. (a) Find the maximum price each would pay for a day's parking. (b) If parking costs \$11, who pays and who cheats? (c) What happens at a price of \$12?
5. **(Concept)** Classify each utility function as risk averse, risk neutral or risk loving on the stated domain, using the second derivative: (a) $\ln w$; (b) $w^{1/3}$; (c) $5 + 3w$; (d) $w^3$ for $w > 0$; (e) $-e^{-0.01w}$; (f) $w - 0.01w^2$ for $0 < w < 50$. For (e), compute the coefficient of absolute risk aversion and say what is special about it.
6. **(Proof)** (a) Let $u$ be strictly increasing and strictly convex. Prove that $CE > E[X]$ for every non-degenerate lottery $X$. (b) A risk lover has $u(w) = w^2$ and wealth \$100. Find the smallest heads payoff $G$ for which she accepts a coin bet that loses \$100 on tails, and compute the expected value of that bet.
7. **(Proof)** (a) Show that replacing $u(w) = \sqrt{w}$ by $v(w) = u(w)^4 = w^2$ reverses the choice between \$100 for sure and the lecture's lottery (0 or 225 with equal probability), although $u$ and $v$ rank all sure amounts identically. (b) Prove that the certainty equivalent is unchanged by any positive affine transformation $v = \alpha + \beta u$, $\beta > 0$, of a strictly increasing $u$.
8. **(Computation)** A student with $u = \ln w$ and wealth \$200 is offered the lecture's coin bet. (a) Does she accept? (b) Find her certainty equivalent, risk premium and the most she would pay to avoid being forced to take the bet. (c) Show that for logarithmic utility and a 50-50 lottery, the certainty equivalent is the geometric mean of the two outcomes.
9. **(Computation)** A student has $u = \sqrt{w}$ and \$100. (a) A coin bet loses \$36 on tails. What must heads pay for her to be indifferent? What is the expected gain of that bet? (b) Repeat for a loss of \$64. (c) Comment on how the required expected gain grows with the size of the loss.
10. **(Computation)** A person with $u = \sqrt{w}$ and wealth \$62,500 faces a 5% chance of losing \$40,000. (a) Find the expected utility without insurance, the maximum premium for full insurance, the fair premium and the risk premium. (b) Repeat with wealth \$250,000. (c) Repeat with wealth \$62,500 and a loss of \$20,000. (d) Which principles of Section 17.6 do (b) and (c) illustrate?
11. **(Proof)** Use the coverage model of Section 17.6 (coverage $q$ at price $\gamma$ per dollar, loss $L$ with probability $p$). (a) Show that a risk-neutral person is indifferent among all coverage levels when $\gamma = p$, and buys no coverage when $\gamma > p$. (b) Show that a risk lover with strictly convex, differentiable $u$ facing $\gamma = p$ and coverage restricted to $0 \le q \le L$ is worst off at full coverage and best off with no coverage.
12. **(Computation)** A person with $u = \sqrt{w}$ has wealth \$13,200 and faces a loss of \$8,300 with probability 0.25. Coverage costs \$0.30 per dollar. (a) Find the optimal coverage, the premium and the final wealth in each state. (b) Compare expected utility at the optimum with no insurance and with full insurance.
13. **(Application)** An insurer sells policies that each pay \$20,000 with probability 0.05, independently. (a) Find the mean and standard deviation of one policy's payout, and the standard deviation of the average payout per policy in a pool of 400. (b) Use Chebyshev's inequality to bound the probability that the average payout in the pool of 400 is \$1,500 or more. (c) How large must the pool be for the same bound to guarantee at most a 1% chance that the average payout deviates from its mean by \$100 or more? (d) If every pair of policies has correlation 0.05, what is the standard deviation of the average payout for 400 policies, and what is its limit as the pool grows without bound?
14. **(Computation)** An investor with $u = \sqrt{w}$ invests \$100. Each of two assets turns \$100 into \$144 or \$64 with probability $\tfrac12$. (a) Find the expected value, certainty equivalent and risk premium if she puts everything in one asset. (b) Repeat if she splits equally and the assets are independent. (c) Repeat if she splits equally and the assets are perfectly negatively correlated (one is good exactly when the other is bad).
15. **(Application)** A town has 50 safe drivers, who have an accident with probability 0.02, and 50 risky drivers, with probability 0.10. An accident costs \$10,000. Every driver has wealth \$10,000 and $u = \sqrt{w}$, and the insurer cannot tell the types apart. (a) Find the fair premium if everyone buys full insurance. (b) Find each type's maximum premium for full insurance. (c) What happens if the insurer charges the pooled fair premium? Where does the market end up? (d) What is lost?
16. **(Application)** (a) A \$1 scratch ticket pays \$10 with probability 0.05 and nothing otherwise. Find the expected change in wealth. (b) For the Friedman–Savage utility of Section 17.9, compare a fair gamble of \$8,000 either way for a person with wealth 14 and for a person with wealth 22 (thousands of dollars). (c) Explain why a Friedman–Savage person with any wealth would still refuse the scratch ticket. (d) Under the entertainment theory, how much must the thrill of one ticket be worth to a risk-neutral player?
17. **(Proof and computation)** (a) For $u(w) = -e^{-aw}$ with $a > 0$, show that the coefficient of absolute risk aversion is $a$, and prove that the amount a person would pay to avoid any given gamble does not depend on her wealth. (b) For $u = \sqrt{w}$, wealth \$10,000 and a fair bet of \$100 either way, compare the Arrow–Pratt approximation of the risk premium with its exact value. (c) Do the same for $u = \ln w$.

### Solutions

> **Solution 17.1**
>
> (a) $E = 0.25(40) + 0.75(-10) = 10 - 7.5 = 2.5$. By the two-outcome formula, $\operatorname{Var} = 0.25 \times 0.75 \times (40 - (-10))^2 = 0.1875 \times 2{,}500 = 468.75$, so $\sigma \approx 21.65$.
>
> (b) Fair means $0.25x - 0.75(10) = 0$, so $x = 30$.
>
> (c) The bet is favourable (expected value $+2.5$). A risk-neutral person accepts any favourable bet, since $EU$ is a positive multiple of expected wealth plus a constant. A risk lover also accepts: with $w_0$ her wealth and $X$ her final wealth, $E[u(X)] > u(E[X]) = u(w_0 + 2.5) > u(w_0)$, by convexity (Theorem 17.2) and then because $u$ is increasing. A risk-averse person may or may not accept: for her, $E[u(X)] < u(w_0 + 2.5)$, which may be above or below $u(w_0)$ depending on her wealth and curvature.

> **Solution 17.2**
>
> Final wealth is 300 or 525. $EU = 0.5\sqrt{300} + 0.5\sqrt{525} \approx 0.5(17.3205) + 0.5(22.9129) = 20.1167$. Without the bet, $u(400) = 20$. Since $20.1167 > 20$ she accepts.
>
> $CE = 20.1167^2 \approx 404.68$. The expected wealth is $0.5(300) + 0.5(525) = 412.5$, so $RP \approx 412.5 - 404.68 = 7.82$.
>
> With \$100 the risk premium was 56.25 and exceeded the expected gain of 12.50, so she refused; with \$400 it is only 7.82, below the expected gain, so she accepts. The same bet is a smaller risk relative to her resources, as the lecture emphasises.

> **Solution 17.3**
>
> (a) Final wealths: $1{,}600 + 900 = 2{,}500$, $1{,}600$, and $1{,}600 - 700 = 900$. $E[w] = 0.3(2{,}500) + 0.5(1{,}600) + 0.2(900) = 750 + 800 + 180 = 1{,}730$. $EU = 0.3(50) + 0.5(40) + 0.2(30) = 15 + 20 + 6 = 41$.
>
> (b) $\sqrt{CE} = 41$, so $CE = 1{,}681$. $RP = 1{,}730 - 1{,}681 = 49$.
>
> (c) Keeping \$1,600 gives $u = 40 < 41$, so take the lottery. In dollars, the lottery is worth $CE - 1{,}600 = 81$ more than the sure \$1,600: you would pay up to \$81 to be allowed to take it.

> **Solution 17.4**
>
> (a) Jane's cheating lottery: income 49 with probability 0.2 and 100 with probability 0.8. $EU = 0.2(7) + 0.8(10) = 1.4 + 8 = 9.4$, so $CE = 9.4^2 = 88.36$ and her maximum price is $100 - 88.36 = 11.64$. Paul's expected income from cheating is $0.2(49) + 0.8(100) = 9.8 + 80 = 89.8$, so his maximum price is $100 - 89.8 = 10.2$, the expected fine $0.2 \times 51$.
>
> (b) At \$11: Paul gets 89 for sure by paying, less than 89.8, so he cheats. Jane gets $\sqrt{89} \approx 9.434 > 9.4$, so she pays (equivalently, \$11 is below her \$11.64).
>
> (c) At \$12: Paul cheats (88 < 89.8). Jane gets $\sqrt{88} \approx 9.381 < 9.4$, so she cheats too. Her risk premium, $89.8 - 88.36 = 1.44$, covers prices up to $10.2 + 1.44 = 11.64$ only.

> **Solution 17.5**
>
> (a) $u'' = -1/w^2 < 0$: risk averse. (b) $u' = \tfrac13 w^{-2/3}$, $u'' = -\tfrac29 w^{-5/3} < 0$ for $w > 0$: risk averse. (c) $u'' = 0$: risk neutral (by Theorem 17.1 it ranks lotteries exactly as $u = w$). (d) $u'' = 6w > 0$: risk loving. (e) $u' = 0.01e^{-0.01w} > 0$ and $u'' = -0.0001e^{-0.01w} < 0$: risk averse. (f) $u' = 1 - 0.02w > 0$ for $w < 50$ and $u'' = -0.02 < 0$: risk averse.
>
> For (e), $A(w) = -u''/u' = 0.0001/0.01 = 0.01$, a constant. Its absolute risk aversion does not change with wealth, so (by the Arrow–Pratt approximation, and exactly, as Exercise 17 shows) this person's attitude to a given dollar gamble is the same whether she is poor or rich. Contrast $\sqrt{w}$ and $\ln w$, where $A$ falls with wealth.

> **Solution 17.6**
>
> (a) Since $u$ is strictly increasing, $CE > E[X]$ if and only if $u(CE) > u(E[X])$, i.e. $E[u(X)] > u(E[X])$. For strictly convex $u$ and a non-degenerate lottery this is the convex case of Theorem 17.2 (Jensen's inequality reversed).
>
> (b) She accepts if $0.5(0)^2 + 0.5(100 + G)^2 \ge 100^2$, i.e. $(100 + G)^2 \ge 20{,}000$, i.e. $100 + G \ge 100\sqrt2 \approx 141.42$, so $G \ge 41.42$. The expected value of that bet is $0.5(41.42) - 0.5(100) \approx -29.29$: she accepts a bet that loses \$29.29 on average.

> **Solution 17.7**
>
> (a) With $u$: $EU = 0.5(0) + 0.5(15) = 7.5 < 10 = u(100)$, so she keeps the \$100. With $v = w^2$: $E[v] = 0.5(0) + 0.5(225^2) = 25{,}312.5 > 10{,}000 = v(100)$, so she takes the lottery. Because $f(t) = t^4$ is strictly increasing for $t \ge 0$, $u$ and $v$ order sure amounts identically, yet the choice reverses: expected utility is not invariant to nonlinear increasing transformations.
>
> (b) Let $CE_u$ satisfy $u(CE_u) = E[u(X)]$. Then $v(CE_u) = \alpha + \beta u(CE_u) = \alpha + \beta E[u(X)] = E[\alpha + \beta u(X)] = E[v(X)]$, using linearity of expectation and $\sum \pi_i = 1$. So $CE_u$ also solves $v(CE) = E[v(X)]$. Since $v$ is strictly increasing ($\beta > 0$), that solution is unique, so $CE_v = CE_u$.

> **Solution 17.8**
>
> (a) Final wealth is 100 or 325. $EU = 0.5\ln 100 + 0.5\ln 325 \approx 0.5(4.6052) + 0.5(5.7838) = 5.1945$, while $\ln 200 \approx 5.2983$. She refuses.
>
> (b) $CE = e^{5.1945} \approx 180.28$. Expected wealth is $0.5(100) + 0.5(325) = 212.5$, so $RP \approx 32.22$. The most she would pay to avoid the bet is $200 - 180.28 = 19.72$, which equals $RP$ minus the expected gain: $32.22 - 12.50$.
>
> (c) $\ln CE = 0.5\ln a + 0.5\ln b = \ln\big(a^{1/2}b^{1/2}\big)$, so $CE = \sqrt{ab}$. Here $\sqrt{100 \times 325} = \sqrt{32{,}500} \approx 180.28$.

> **Solution 17.9**
>
> (a) Indifference: $0.5\sqrt{64} + 0.5\sqrt{100 + x} = 10$, so $4 + 0.5\sqrt{100 + x} = 10$, $\sqrt{100 + x} = 12$, $x = 44$. Expected gain: $0.5(44) - 0.5(36) = 4$.
>
> (b) $0.5\sqrt{36} + 0.5\sqrt{100 + x} = 10$, so $\sqrt{100 + x} = 14$, $x = 96$. Expected gain: $0.5(96) - 0.5(64) = 16$.
>
> (c) Increasing the loss from 36 to 64 (by a factor of about 1.8) raises the required expected gain from 4 to 16, a factor of 4; and for the lecture's loss of 100 the required gain is 300 with expected gain 100. The compensation needed rises much faster than the stake, consistent with a risk premium roughly proportional to the variance, which grows with the square of the stake.

> **Solution 17.10**
>
> (a) Without insurance: $EU = 0.05\sqrt{22{,}500} + 0.95\sqrt{62{,}500} = 0.05(150) + 0.95(250) = 7.5 + 237.5 = 245$. $CE = 245^2 = 60{,}025$. Maximum premium: $62{,}500 - 60{,}025 = 2{,}475$. Fair premium: $0.05 \times 40{,}000 = 2{,}000$. Risk premium: $475$.
>
> (b) $EU = 0.05\sqrt{210{,}000} + 0.95\sqrt{250{,}000} \approx 0.05(458.258) + 0.95(500) = 22.913 + 475 = 497.913$. $CE \approx 247{,}917.23$. Maximum premium $\approx 2{,}082.77$, fair premium 2,000, risk premium $\approx 82.77$.
>
> (c) $EU = 0.05\sqrt{42{,}500} + 0.95(250) \approx 0.05(206.155) + 237.5 = 247.808$. $CE \approx 61{,}408.69$. Maximum premium $\approx 1{,}091.31$, fair premium 1,000, risk premium $\approx 91.31$.
>
> (d) (b): for a given loss, the risk premium falls with wealth (475 to about 83). (c): halving the loss cuts the risk premium by more than a factor of 5 (475 to about 91), since what matters is the loss relative to wealth, and the premium grows faster than the loss.

> **Solution 17.11**
>
> (a) With $u = w$: $EU(q) = p\big(w - L + (1 - \gamma)q\big) + (1 - p)(w - \gamma q) = w - pL + q\big(p(1 - \gamma) - (1 - p)\gamma\big) = w - pL + q(p - \gamma)$. If $\gamma = p$ the coefficient of $q$ is zero, so every $q$ gives the same expected utility. If $\gamma > p$ the coefficient is negative, so $q = 0$ is best. (The same holds for any linear $u = \alpha + \beta w$ by Theorem 17.1.)
>
> (b) With $\gamma = p$, $EU'(q) = p(1 - p)\big[u'(w_1) - u'(w_2)\big]$ with $w_2 - w_1 = L - q$. Strict convexity makes $u'$ strictly increasing. For $0 \le q < L$, $w_1 < w_2$, so $u'(w_1) < u'(w_2)$ and $EU'(q) < 0$. So $EU$ strictly decreases on $[0, L]$: $q = L$ gives the lowest expected utility and $q = 0$ the highest. A risk lover would rather keep the gamble than pay even a fair price to shed it.

> **Solution 17.12**
>
> (a) First-order condition: $\dfrac{p(1 - \gamma)}{\sqrt{w_1}} = \dfrac{(1 - p)\gamma}{\sqrt{w_2}}$, so $\sqrt{w_2/w_1} = \dfrac{0.75 \times 0.30}{0.25 \times 0.70} = \dfrac{0.225}{0.175} = \dfrac97$ and $w_2 = \tfrac{81}{49}w_1$. With $w_1 = 13{,}200 - 8{,}300 + 0.7q = 4{,}900 + 0.7q$ and $w_2 = 13{,}200 - 0.3q$: $13{,}200 - 0.3q = \tfrac{81}{49}(4{,}900 + 0.7q) = 8{,}100 + \tfrac{81}{70}q$. So $5{,}100 = \big(\tfrac{21}{70} + \tfrac{81}{70}\big)q = \tfrac{102}{70}q$ and $q = 3{,}500$. Premium $0.3 \times 3{,}500 = 1{,}050$. Final wealths $w_1 = 4{,}900 + 2{,}450 = 7{,}350$ and $w_2 = 13{,}200 - 1{,}050 = 12{,}150$. Check: $12{,}150/7{,}350 = 81/49$.
>
> (b) Optimum: $EU = 0.25\sqrt{7{,}350} + 0.75\sqrt{12{,}150} \approx 0.25(85.732) + 0.75(110.227) = 21.433 + 82.670 = 104.103$. No insurance: $0.25\sqrt{4{,}900} + 0.75\sqrt{13{,}200} \approx 17.5 + 0.75(114.891) = 103.668$. Full insurance (premium $0.3 \times 8{,}300 = 2{,}490$): $\sqrt{10{,}710} \approx 103.489$. Partial coverage is best, as Theorem 17.4 predicts for $\gamma > p$.

> **Solution 17.13**
>
> (a) Mean $\mu = 0.05 \times 20{,}000 = 1{,}000$. Variance $0.05 \times 0.95 \times 20{,}000^2 = 19{,}000{,}000$, so $\sigma \approx 4{,}358.90$. For 400 policies, $\sigma/\sqrt{400} = \sigma/20 \approx 217.94$.
>
> (b) The margin is $k = 500$. Chebyshev: $\Pr \le \sigma^2/(n k^2) = 19{,}000{,}000/(400 \times 250{,}000) = 0.19$. (The bound covers deviations in either direction, so it also bounds the one-sided event.)
>
> (c) We need $\sigma^2/(n \times 100^2) \le 0.01$, i.e. $n \ge 19{,}000{,}000/(0.01 \times 10{,}000) = 190{,}000$ policies.
>
> (d) $\operatorname{Var}(\bar Y) = \sigma^2\big(0.05 + 0.95/400\big) = 19{,}000{,}000 \times 0.052375 = 995{,}125$, so the standard deviation is about 997.56, more than four times the independent case. As $n \to \infty$ it falls only to $\sigma\sqrt{0.05} \approx 974.68$.

> **Solution 17.14**
>
> (a) Wealth 144 or 64. $E = 104$. $EU = 0.5(12) + 0.5(8) = 10$, so $CE = 100$ and $RP = 4$.
>
> (b) Each half becomes 72 or 32. Totals: 144 (probability $\tfrac14$), 104 ($\tfrac12$), 64 ($\tfrac14$). $E = 36 + 52 + 16 = 104$. $EU = 0.25(12) + 0.5\sqrt{104} + 0.25(8) \approx 3 + 5.0990 + 2 = 10.0990$, so $CE \approx 101.99$ and $RP \approx 2.01$.
>
> (c) Exactly one asset is good, so wealth is always $72 + 32 = 104$. $CE = E = 104$ and $RP = 0$: perfect negative correlation removes all risk without lowering the expected return.

> **Solution 17.15**
>
> (a) The average accident probability is $0.5(0.02) + 0.5(0.10) = 0.06$, so the pooled fair premium is $0.06 \times 10{,}000 = 600$.
>
> (b) Safe: $EU = 0.02\sqrt{0} + 0.98\sqrt{10{,}000} = 98$, $CE = 9{,}604$, maximum premium $10{,}000 - 9{,}604 = 396$. Risky: $EU = 0.90 \times 100 = 90$, $CE = 8{,}100$, maximum premium $1{,}900$.
>
> (c) At \$600 safe drivers refuse ($396 < 600$) and risky drivers buy. The insurer's buyers then cost $0.10 \times 10{,}000 = 1{,}000$ each on average, so it loses \$400 per policy and must raise the premium to \$1,000. Risky drivers still buy at \$1,000 (below their \$1,900), so the market settles with only risky drivers insured at their own fair premium.
>
> (d) Safe drivers would happily pay up to \$396 for insurance that costs \$200 in expectation to provide; those gains from trade, a risk premium of \$196 per safe driver, are lost because the insurer cannot identify them. This is adverse selection.

> **Solution 17.16**
>
> (a) $0.05 \times 10 - 1 = -0.50$: half the ticket price is lost on average.
>
> (b) Wealth 14: outcomes 6 or 22. $EU = 0.5(4.128) + 0.5(7.1573) \approx 5.6427 < u(14) \approx 5.8987$: refuse. Wealth 22: outcomes 14 or 30. $EU = 0.5(5.8987) + 0.5(12) \approx 8.9493 > u(22) \approx 7.1573$: accept. The first gamble straddles the inflection at 15 but its downside sits in the steep concave region; the second lies mostly in the convex region.
>
> (c) A \$1 ticket with a \$10 prize changes wealth by at most \$10, a hundredth of the \$1,000 unit in which $w$ is measured, so over that range $u$ is almost linear (Section 17.4). Any smooth expected-utility maximiser then behaves almost as if risk neutral and refuses a bet with expected value $-0.50$, whatever her wealth.
>
> (d) A risk-neutral player buys if the money value of the thrill, $t$, satisfies $t - 0.50 \ge 0$: the thrill must be worth at least 50 cents per ticket.

> **Solution 17.17**
>
> (a) $u' = a e^{-aw}$ and $u'' = -a^2 e^{-aw}$, so $A = a^2 e^{-aw}/(a e^{-aw}) = a$. For a gamble that adds a random $\varepsilon$ to wealth $w_0$: $E[u(w_0 + \varepsilon)] = -e^{-aw_0}E[e^{-a\varepsilon}]$. The certainty equivalent solves $-e^{-a\,CE} = -e^{-aw_0}E[e^{-a\varepsilon}]$, so $CE = w_0 - \tfrac1a \ln E[e^{-a\varepsilon}]$. The amount she would pay to avoid the gamble, $w_0 - CE = \tfrac1a\ln E[e^{-a\varepsilon}]$, does not involve $w_0$.
>
> (b) $\sigma^2 = 100^2 = 10{,}000$ and $A = 1/(2 \times 10{,}000)$, so $RP \approx \tfrac12 \times \tfrac{1}{20{,}000} \times 10{,}000 = 0.25$. Exactly: $EU = 0.5\sqrt{9{,}900} + 0.5\sqrt{10{,}100} \approx 99.998750$, $CE \approx 9{,}999.7500$, $RP \approx 0.2500$.
>
> (c) $A = 1/10{,}000$, so $RP \approx \tfrac12 \times \tfrac{1}{10{,}000} \times 10{,}000 = 0.5$. Exactly: $CE = \sqrt{9{,}900 \times 10{,}100} = \sqrt{99{,}990{,}000} \approx 9{,}999.5000$, so $RP \approx 0.5000$. For a bet of 1% of wealth the approximation is excellent; the log-utility person, twice as risk averse at this wealth, demands twice the premium.

## 17.11 Summary

Most important choices are made before we know how they will turn out. Expected utility theory handles them by describing each option as a lottery, a list of outcomes with probabilities, and ranking lotteries by the probability-weighted average of the utility of their outcomes. The expected value, the average outcome, is what you would get per play over many repetitions; it is the right criterion only for a risk-neutral person.

The shape of the utility-of-wealth function carries the person's attitude to risk. Concave utility, which is diminishing marginal utility of wealth, means risk aversion: the person prefers the expected value for sure to the lottery, refuses fair bets and some favourable ones, and pays to shed risk. Linear utility means risk neutrality, convex utility means risk loving. Because expected utility depends on curvature, it is unique only up to positive affine transformations, a stronger requirement than the ordinal utility of Chapter 4.

The certainty equivalent converts a lottery into a sure sum, and the risk premium (expected value minus certainty equivalent) measures, in dollars, what risk costs a person. It grows with the size of the risk relative to wealth and with risk aversion, roughly as one half of absolute risk aversion times the variance. Small bets are nearly costless to bear; large ones can be enormously costly, as the lecture's \$43.75 to avoid a favourable \$100 bet shows.

Insurance is the market for shedding risk. A risk-averse person pays more than the actuarially fair premium, and at a fair price buys full coverage. Insurers can accept these risks because pooling many independent risks makes the average loss predictable, while correlated risks resist pooling. Spreading one risk across many people and diversifying across imperfectly correlated assets work on the same principle. When buyers know more about their risks than insurers, adverse selection can unravel the market, the subject of Chapter 19. And the popularity of lotteries remains a puzzle that ordinary expected utility does not solve.

- Expected value $E[X] = \sum \pi_i x_i$; expected utility $EU = \sum \pi_i u(x_i)$.
- Concave, linear, convex $u$: risk averse, neutral, loving (Jensen's inequality, Theorem 17.2).
- Certainty equivalent: $u(CE) = EU$; risk premium $RP = E[X] - CE$; payment to avoid a gamble $= w_0 - CE$.
- Lecture benchmarks: $u = \sqrt{c}$, \$100, coin bet: $EU = 7.5$, $CE = 56.25$, pay \$43.75 to avoid, need a \$300 win to accept.
- Actuarially fair premium $= pL$; the lecture's driver pays up to \$399 for \$300 of expected cover, a risk premium of \$99.
- At a fair price a risk-averse person fully insures; with loading, partially.
- Pooling $n$ independent risks divides the variance of the average by $n$; correlation puts a floor under it.
- Asymmetric information and adverse selection can make insurance markets fail.

## Sources

- MIT OpenCourseWare, 14.01SC Principles of Microeconomics, Fall 2011, Lecture 20 (Uncertainty), video transcript and Figures 20-1 to 20-4: https://ocw.mit.edu/courses/14-01sc-principles-of-microeconomics-fall-2011/
- Problem Set 8 (Fall 2010 version), Problem 4 (grades lottery), with solutions, adapted in Worked examples 17.1 and 17.2 and in Exercise 3.
- Midterm Exam 1 (Fall 2007), Question 3 (Jane and Paul, parking meters), with solutions, adapted in Worked example 17.4 and in Exercise 4.
- 14.01 Final Review notes, section on Lecture 20 (decision-making under uncertainty).
- Lecture 25 (US social insurance programs), video transcript: asymmetric information, the lemons problem, the MIT graduates' insurance example (Worked example 17.8) and moral hazard.
- Lecture 26 (health care economics), video transcript: the law of large numbers in insurance and the contrast between large-group and non-group insurance.
- Course reading listed as optional on the OCW session page: Perloff, Microeconomics, Chapter 17, "Uncertainty".
- Supplementary (beyond the course): J. von Neumann and O. Morgenstern, Theory of Games and Economic Behavior (1944), for the expected utility axioms; J. W. Pratt, "Risk Aversion in the Small and in the Large", Econometrica (1964), and K. J. Arrow, Aspects of the Theory of Risk-Bearing (1965), for the coefficient of absolute risk aversion; M. Friedman and L. J. Savage, "The Utility Analysis of Choices Involving Risk", Journal of Political Economy (1948); G. Akerlof, "The Market for 'Lemons'", Quarterly Journal of Economics (1970); D. Kahneman and A. Tversky, "Prospect Theory", Econometrica (1979), for loss aversion.
- Author-created and not from the course: the variance discussion, Worked examples 17.6 and 17.7, the coverage-choice model and Theorem 17.4, the Arrow–Pratt derivation, the correlation and risk-spreading calculations of Section 17.7, the cubic Friedman–Savage utility and the loss-aversion weight of 2 in Section 17.9, the comparative-statics table of Section 17.6 (the lecture states the conclusions and leaves the calculation to students), and the numbers of Exercises 1 to 17 other than those adapted from the course.
