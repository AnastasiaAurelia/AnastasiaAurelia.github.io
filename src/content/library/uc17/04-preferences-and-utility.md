## 4.1 Where does a demand curve come from?

In Chapters 2 and 3 the demand curve was handed to us. It sloped downward, it shifted when income or tastes changed, and it had an elasticity. We never asked *why* a person who faces a higher price buys less. Lecture 4 of 14.01SC begins by stepping "behind" supply and demand: the curves themselves have to come from the choices of individual people, and the course's claim is that all consumer behaviour starts from **utility maximisation**.

The plan is a three-step model, spread over the next few lectures:

1. Say what a consumer *wants*: assumptions about **preferences**.
2. Translate those wants into mathematics that can be differentiated and optimised: the **utility function**.
3. Say what the consumer *can afford*: the **budget constraint**. Then solve a constrained maximisation problem: of all the bundles of goods the budget allows, which one makes the consumer best off?

This chapter does steps 1 and 2 and nothing else. As the lecturer puts it, today we only talk about what people want and "put out of our mind" whether they can afford it. Prices do not appear anywhere in this chapter. The budget constraint and the optimal choice come in Chapter 5, and the demand curve itself appears when we ask how the optimal choice moves as the price changes.

Two simplifications run through the whole course. First, we think about just **two goods**, because a graph has two dimensions; the framework itself works for any number. Second, we use the lecture's running example, which the lecturer admits is not exciting: you have some money from your parents and you may spend it on **pizza** or on **movies**. On every graph in this chapter movies are on the horizontal axis ($x$) and pizzas on the vertical axis ($y$). A **bundle** is a pair $(x, y)$: $x$ movies and $y$ pizzas.

By the end of the chapter you will be able to do five things. State the assumptions that economists place on preferences and say what each is used for. Draw and read an indifference map. Write a utility function and say exactly what it does and does not mean. Compute marginal utilities. And compute the **marginal rate of substitution**, the number that links the picture to the algebra and that does most of the work in Chapter 5.

## 4.2 Preferences and the three assumptions

### Comparing bundles

Suppose I offer you two bundles, $a$ and $b$. You can say one of three things: you like $a$ better, you like $b$ better, or you like them equally. We write these as

$$
a \succ b, \qquad b \succ a, \qquad a \sim b .
$$

The symbol $\succ$ is read "is strictly preferred to", and $\sim$ is read "is indifferent to". It is also convenient to have a symbol for "at least as good as": $a \succsim b$ means $a \succ b$ or $a \sim b$. Everything about a consumer's tastes is contained in the answers to these comparisons. The lecture calls the collection of all of them the consumer's **preferences**.

To turn that raw list into a usable model, the lecture imposes three assumptions. The first two say that the comparisons are consistent. The third says what direction improvement lies in.

### Assumption 1: completeness

> **Definition (completeness).** For any two bundles $a$ and $b$, the consumer can compare them: $a \succ b$, or $b \succ a$, or $a \sim b$. "I don't know" is not an allowed answer.

A warning about the word. In the transcript the lecturer first describes completeness as "no indifference", then stops and retracts it: indifference is *allowed*, and indeed we use it all the time. Completeness only rules out being unable to rank. A student who asks "do you prefer pizza over movies?" is answered with exactly this correction: completeness means you "know how you feel about everything".

Why do we assume it? Real people do sometimes dither, but when forced they do choose, and a model needs a ranking for every pair, otherwise "the best bundle" might not exist. The lecture's graphical consequence is that every bundle sits on exactly one indifference curve (Section 4.3).

### Assumption 2: transitivity

> **Definition (transitivity).** If $a \succsim b$ and $b \succsim c$, then $a \succsim c$. In particular, if you prefer $a$ to $b$ and $b$ to $c$, you must prefer $a$ to $c$.

Two consequences are used repeatedly below. First, strict preference chains: if $a \succ b$ and $b \succ c$ then $a \succ c$. (Transitivity gives $a \succsim c$; if also $c \succsim a$, then $c \succsim a \succsim b$ would give $c \succsim b$, contradicting $b \succ c$.) Second, mixed chains: if $a \sim b$ and $b \succ c$ then $a \succ c$, and if $a \succ b$ and $b \sim c$ then $a \succ c$, by the same argument.

The lecture calls this the kind of transitivity "we've been learning since kindergarten" and says it should be uncontroversial. Its job is to stop preferences from going in circles. A consumer whose preferences contain a cycle has no best bundle at all: whatever she holds, there is something she likes better, and that thing has something better again.

> **Worked example 4.1: David and the yellow paint**
>
> This is Question 1 of Problem Set 2. At the paint store David says he prefers Canary Yellow to Bumblebee, Lime and Crayola Yellow. Annie then asks him to compare Canary with two new samples. He prefers Sunrise Yellow to Canary, School Bus Yellow to Canary, and Sunrise to School Bus. Sunrise is out of stock, so they buy School Bus and paint the apartment. David then insists they go back, buy Lime Yellow and repaint. True, false or uncertain: David's preferences are rational in the sense of our assumptions?
>
> Write down every statement. The first batch gives Canary $\succ$ Lime. The second batch gives Sunrise $\succ$ Canary, School Bus $\succ$ Canary and Sunrise $\succ$ School Bus. The last step is a behavioural fact: after painting the apartment School Bus, David pays to repaint it Lime. That shows he prefers Lime to School Bus: Lime $\succ$ School Bus.
>
> Now follow the chain Lime $\succ$ School Bus (the repaint) and School Bus $\succ$ Canary (the second batch), so transitivity would force Lime $\succ$ Canary. But the first batch says Canary $\succ$ Lime. The statements form a cycle:
>
> The chain is $\text{Lime} \succ \text{School Bus} \succ \text{Canary} \succ \text{Lime}$.
>
> No ordering of the three paints satisfies all three statements. The answer is **false**: David's preferences violate transitivity (the course solution says the same).

Notice what the example does *not* say. David's repainting is not irrational because he changed his mind (people may change their tastes). It is a problem because the three statements were made about one moment in time and cannot all be true together.

The following is an extension by the author, not in the course. Intransitive preferences can be exploited. Suppose David holds Canary and would pay a small fee to swap for something he prefers. A seller offers him School Bus for a fee, then Lime for another fee, then Canary again for a third fee. After three trades he has paid three fees and holds the paint he started with. This "money pump" is the usual argument that cycles are costly, not merely untidy.

### Assumption 3: non-satiation ("more is better")

> **Definition (non-satiation).** If bundle $a$ contains at least as much of every good as bundle $b$ and strictly more of at least one good, then $a \succ b$. More is always better.

The lecture states it in words: you would never turn down more; the extra unit may be worth only a tiny amount, "epsilon", but never zero. The lecturer calls it the most controversial of the three, and notes that we all know of contexts in which it is false, such as a person who has eaten as much as he wants. Dropping it makes modelling much harder, so the course sets it aside: we assume we are always in a range where you "can always eat a little bit more". Over large ranges, the lecture argues, this is not unreasonable, although in extremes it becomes so.

Non-satiation does the geometric work. It tells us which direction is "up" on the preference map, and, as we will see in Section 4.3, it fixes the shape of the curves.

> **Key idea: the three assumptions**
>
> Completeness: any two bundles can be ranked (ties allowed). Transitivity: rankings do not go in circles. Non-satiation: a bundle that dominates another (at least as much of everything, more of something) is strictly preferred. Together, "complete and transitive" is what the course calls *rational* preferences, and it is what the problem set says is needed for a utility representation.

## 4.3 Indifference curves

### The idea

Preferences are about comparing bundles. We would like to see them. The lecture's device is to draw all the bundles that are tied.

> **Definition (indifference curve).** An indifference curve is the set of all bundles between which the consumer is indifferent. A collection of such curves, one through every bundle, is an **indifference map** (also called a preference map).

Take the lecture's three bundles. Using (movies, pizzas) as coordinates: bundle $A = (1, 2)$ is two pizzas and one movie, bundle $B = (2, 1)$ is one pizza and two movies, and bundle $C = (2, 2)$ is two of each. The lecture *assumes* that you are indifferent between $A$ and $B$ ("I'm not saying you are", but let us imagine you are), and that you like $C$ better than either, since it dominates both. So $A$ and $B$ lie on one indifference curve, and $C$ lies on a higher one.

<!-- visual:f4-1 -->

The figure shows the three bundles and the two curves through them. Notice that the curve through $A$ and $B$ is drawn through *every* point between them, not only at the two bundles: we assume the consumer is indifferent along the whole curve, including bundles with fractions of a pizza or a movie. And notice that the curve through $C$ lies further from the origin.

### Four properties

The lecture says that "four key properties" follow from the assumptions. They are worth proving, because each one shows where an assumption is used.

> **Property 1: higher curves are preferred.** The further an indifference curve is from the origin, the better.

*Proof.* Take two curves $I$ and $I'$, with $I'$ further out, meaning that some bundle $b'$ on $I'$ has at least as much of both goods as some bundle $b$ on $I$, and strictly more of one. By non-satiation $b' \succ b$. Every other point $a'$ of $I'$ is indifferent to $b'$, and every other point $a$ of $I$ is indifferent to $b$, so by transitivity $a' \sim b' \succ b \sim a$ gives $a' \succ a$. Every point on the outer curve beats every point on the inner curve. ∎

> **Property 2: indifference curves slope downward.** If you hold more of one good, you must hold less of the other to stay indifferent.

*Proof.* Suppose two bundles $a = (x_1, y_1)$ and $b = (x_2, y_2)$ are on the same curve with $x_2 > x_1$. If $y_2 \ge y_1$, then $b$ has more movies and at least as many pizzas, so non-satiation gives $b \succ a$, contradicting $a \sim b$. So $y_2 < y_1$: moving right along a curve must lower the height. The curve has no upward-sloping, flat or vertical part. ∎

The lecture's example of the forbidden case is an upward-sloping curve through $(1, 1)$ and $(2, 2)$. It would say that one pizza and one movie are as good as two pizzas and two movies, which contradicts "more is better".

> **Property 3: indifference curves cannot cross.**

*Proof.* Suppose two different curves $I_1$ and $I_2$ both pass through a bundle $X$. Because they are different curves, $I_1$ contains some bundle $B = (x, y_B)$ that is not on $I_2$ (or vice versa; swap the names). Let $C = (x, y_C)$ be the point of $I_2$ with the same movie count $x$. (We take the curves to be drawn as unbroken curves over the range of $x$ in question, so that $C$ exists; this is how the lecture draws them.) Since $B$ is not on $I_2$, $y_B \neq y_C$, so one of the two bundles has strictly more pizza and the same number of movies, and non-satiation gives a strict preference between $B$ and $C$. But $B \sim X$ (same curve $I_1$) and $X \sim C$ (same curve $I_2$), so transitivity gives $B \sim C$. Contradiction. ∎

This is the lecture's argument, which draws two crossing curves with three labelled points and observes that one point dominates another with the same number of movies and more pizza. The lecturer sums it up: "by the combination of transitivity and non-satiation indifference curves can't cross." (Strictly, the proof needs $I_2$ to extend over the movie count $x$. A set of tied bundles that is not an unbroken curve is outside what the lecture draws; Property 4 below gives the purely logical reason that two different tied-sets cannot share a bundle.)

> **Property 4: exactly one indifference curve passes through each bundle.**

This is where completeness is used (together with transitivity). Completeness applied to a bundle and itself says $a \sim a$, so every bundle lies on at least one set of tied bundles, and every other bundle is either tied with it or strictly ranked above or below it. Transitivity then shows the tied-sets cannot overlap: if bundle $X$ were on two tied-sets, every member of one would be tied with $X$ and hence, by transitivity, with every member of the other, so the two sets would be the same set. So each bundle belongs to one and only one set of mutually tied bundles. The lecture puts it as "you can't have two indifference curves through a bundle saying, I'm not sure which indifference curve I'm on".

<!-- visual:f4-2 -->

The figure shows two ways to draw an indifference curve incorrectly. The left panel shows the upward-sloping curve of Property 2, and the right panel shows two crossing curves with the points $X$, $B$ and $C$ of the proof. Check that you can say for each which assumption it breaks.

### A real use of an indifference map

The lecture tells a story of a graduate student choosing a job. He cared about two things, the quality of the academic department and the location, and drew an indifference map: he was equally happy with a department that is excellent but in a poor location (Princeton in the story) and one that is merely good in a wonderful location (Santa Cruz). He ended up taking a third job, at the IMF, which lay between the two on both attributes.

A student in the lecture asked whether the third job might have been *above* the curve. It could. The choice reveals that the IMF was not *below* the curve (otherwise he would have taken one of the others), but we cannot tell whether it lay on the curve (a three-way tie, so any choice is fine) or above it (a better offer). Observing a choice tells us a bundle is at least as good as the alternatives, not how much better.

## 4.4 Utility functions: a number for every bundle

### The problem a picture cannot solve

An indifference map contains everything there is to know about preferences. But it is awkward to calculate with. If we want to find the best bundle among many, to prove a theorem, or to ask how fast something changes, we want an *equation*. The lecture's answer is the utility function, and it insists that this is all it is: "a mathematical representation of preferences".

> **Definition (utility function).** A utility function $u$ assigns a number $u(x, y)$ to every bundle $(x, y)$ so that
>
> $a \succsim b \iff u(a) \ge u(b)$.
>
> In words: a bundle gets a higher number exactly when the consumer likes it better, and tied bundles get equal numbers. The unit is informally called a "util".

Two consequences follow at once. Every indifference curve is a **level set** of $u$, a set of the form $u(x, y) = k$ for a constant $k$. And the higher-is-better direction on the map is simply the direction in which $u$ increases. A utility representation requires at least that preferences be complete and transitive (this is why Problem Set 2 reminds you that its preferences "should be assumed to be complete and transitive (as required for utility representation)").

### The lecture's example

The lecture uses $u(x, y) = \sqrt{xy}$, with $x$ the number of movies and $y$ the number of pizzas. Return to the bundles of Section 4.3:

$$
u(1, 2) = \sqrt{2}, \qquad u(2, 1) = \sqrt{2}, \qquad u(2, 2) = \sqrt{4} = 2 .
$$

Bundles $A$ and $B$ have the same utility $\sqrt 2 \approx 1.414$, so the consumer is indifferent between them, and $C$ has utility $2 > \sqrt 2$, so $C$ is preferred. These are exactly the preferences we assumed in Figure 4-1. The indifference curve through $A$ and $B$ is the set where $\sqrt{xy} = \sqrt 2$, that is $xy = 2$, or $y = 2/x$. The curve through $C$ is $xy = 4$, or $y = 4/x$. Both are hyperbolas, downward sloping and never meeting, as the four properties demand.

Does this function satisfy non-satiation? For $x, y > 0$, increasing $x$ with $y$ fixed increases the product $xy$ and so increases $\sqrt{xy}$; the same holds for $y$. Yes, on the open quadrant. (On the axes it fails in its strict form: $u = 0$ for every bundle with $x = 0$ or $y = 0$, so $(0, 1)$ and $(0, 2)$ are tied. We work with positive quantities.)

### Utility is ordinal, not cardinal

The lecturer is emphatic. The number $2$ attached to $C$ does not mean "two units of happiness". It means that $C$ ranks above $A$ and $B$. The lecture calls utility an *ordinal* concept, not a *cardinal* one: we can rank bundles, but we cannot say "how happy" someone is in an absolute sense. The lecturer comments that you should not imbue utility functions with "too much magic": they are tools for comparing bundles, not "the answer to the value of your soul".

The reason is that the representation is not unique. Suppose $v = f(u)$ where $f$ is a strictly increasing function (it never decreases and never stays flat: whenever $s < t$ we have $f(s) < f(t)$). Then for any bundles $a$ and $b$,

$$
v(a) \ge v(b) \iff f(u(a)) \ge f(u(b)) \iff u(a) \ge u(b) \iff a \succsim b .
$$

The middle step is exactly the statement that a strictly increasing function preserves order, in both directions. (If $u(a) \ge u(b)$ then $f(u(a)) \ge f(u(b))$, because equal inputs give equal outputs and $s > t$ gives $f(s) > f(t)$. Conversely, if $u(a) < u(b)$ then $f(u(a)) < f(u(b))$, so $f(u(a)) \ge f(u(b))$ cannot hold.) So $v$ ranks every pair of bundles exactly as $u$ does: it represents the same preferences. This is the lecture's remark that, because utility is ordinal, "you will always get the same ranking with a monotone transformation of the utility function" (an exam review sheet in the course says the same in a single line: a utility function "provides only an ordinal ranking, not a cardinal one").

> **Worked example 4.2: three utility functions, one set of preferences**
>
> Take five bundles $(x, y)$ with movies first: $P = (1, 9)$, $Q = (2, 4)$, $R = (3, 3)$, $S = (4, 2.5)$ and $T = (1, 1)$. Compare the three functions $u = \sqrt{xy}$, $v = xy$ (the square of $u$, a strictly increasing function of $u$ since $u > 0$) and $w = \ln x + \ln y$ (which equals $2\ln u$).
>
> | Bundle | $xy$ | $u = \sqrt{xy}$ | $v = xy$ | $w = \ln x + \ln y$ |
> |---|---|---|---|---|
> | $P = (1, 9)$ | 9 | 3 | 9 | 2.197 |
> | $Q = (2, 4)$ | 8 | 2.828 | 8 | 2.079 |
> | $R = (3, 3)$ | 9 | 3 | 9 | 2.197 |
> | $S = (4, 2.5)$ | 10 | 3.162 | 10 | 2.303 |
> | $T = (1, 1)$ | 1 | 1 | 1 | 0 |
>
> All three columns give the same ranking: $S \succ P \sim R \succ Q \succ T$. In particular $P$ and $R$ are tied under all three. What the columns disagree about is *size*: under $u$, $S$ is $3.162/1 = 3.16$ times as good as $T$; under $v$ it is $10$ times as good; under $w$ the ratio is not even defined because $w(T) = 0$. The ratio is not a fact about the consumer, it is an artefact of the chosen representation.

(A function that is not increasing does *not* work. For $u > 0$ the function $-u$ reverses every ranking: it represents the opposite preferences.)

<!-- visual:i4-2 -->

In the interactive, change the transformation and the three bundles and watch two things: the utility numbers move, but the ranking of the bundles never does, until you choose the decreasing transformation, which the page flags.

### Beyond what the lecture states

Even the *differences* in utility are meaningless in this framework: $u(C) - u(A) = 2 - 1.414 = 0.586$, while the same bundles under $v$ give $4 - 2 = 2$. This is one reason the lecture is careful about marginal utility, the topic of the next section. The lecture itself says that it will illustrate marginal utility with numbers "even though we can't measure utility as a cardinal concept". Only the sign of a utility difference, and the ratio of marginal utilities in Section 4.6, will turn out to be meaningful.

## 4.5 Marginal utility and diminishing marginal utility

### The question

How much does one more movie add? The lecture calls the answer "the single most important concept for consumer theory" and the first of many "marginal" concepts in the course.

> **Definition (marginal utility).** The marginal utility of a good is the change in utility from consuming one more unit of it, holding the other goods fixed. For a utility function $u(x, y)$,
>
> $MU_x = \dfrac{\partial u}{\partial x}$ and $MU_y = \dfrac{\partial u}{\partial y}$.

The symbol $\partial u / \partial x$ is a **partial derivative**: differentiate with respect to $x$ and treat $y$ as a constant. In the lecture's words, marginal utility is "the derivative of the utility function with respect to one of the inputs"; without calculus, it is "as you add each unit… how does utility change". The two versions are related. The discrete version is $\Delta u / \Delta x$ over a one-unit step; the derivative is its limit for very small steps.

### The lecture's movie example

Fix pizza at $y = 2$ ("you've got two pizzas, they're there") and let the number of movies $x$ vary, with $u = \sqrt{xy}$. Then $u = \sqrt{2x}$ and utility takes the values

$$
u(0) = 0, \quad u(1) = \sqrt 2 \approx 1.414, \quad u(2) = 2, \quad u(3) = \sqrt 6 \approx 2.449, \quad u(4) = \sqrt 8 \approx 2.828 .
$$

The marginal utility of each movie is the step up in utility:

| Movie number | Utility before | Utility after | Marginal utility |
|---|---|---|---|
| 1st | 0 | 1.414 | 1.414 |
| 2nd | 1.414 | 2 | 0.586 |
| 3rd | 2 | 2.449 | 0.449 |
| 4th | 2.449 | 2.828 | 0.379 |

The lecture reports these as 1.4, 0.6, 0.45 and 0.38. Two things are worth noticing. Each marginal utility is *positive*: this is non-satiation. And each one is *smaller* than the last. That is **diminishing marginal utility**: each extra movie adds less than the previous one, so utility rises but at a decreasing rate.

<!-- visual:f4-3 -->

The left panel of the figure shows utility itself as a rising, bending curve, and the right panel shows the successive steps as bars that shrink. The lecture also flags that its own Figure 4-5 plots the *level* of marginal utility for each movie (the first bar is the whole step from nothing to the first movie), which is the table above.

In calculus terms, for $u = \sqrt{xy}$,

$$
MU_x = \frac{\partial}{\partial x}\left(x^{1/2} y^{1/2}\right) = \frac{1}{2}\, x^{-1/2}\, y^{1/2} = \frac{1}{2}\sqrt{\frac{y}{x}}, \qquad \frac{\partial MU_x}{\partial x} = -\frac{1}{4}\, x^{-3/2}\, y^{1/2} < 0 .
$$

The sign of the second derivative is what "diminishing" means mathematically. As a check, at $y = 2$ and $x = 1.5$ (the midpoint of the second step) $MU_x = \tfrac12\sqrt{2/1.5} = 0.577$, close to the discrete value $0.586$ for the step from 1 to 2 movies.

Why would marginal utility diminish? The lecture appeals to ordinary experience. Among the movies you want to see, the one ranked first is worth more than the one ranked second, and by the fourth you may be getting "not much utility from it at all". The same with pizza: the first pizza of the day when you are hungry is worth a lot, the second less, and a fourth "would probably violate non-satiation". A student asked whether the movies are the same movie watched again or different movies. The answer is that this has to be specified in the problem; it is natural to expect marginal utility to diminish much faster when it is the same movie. So **marginal utility diminishes at different rates for different goods**.

### What the course assumes, and what is really needed

The lecturer is candid about a subtlety. For the course, assume marginal utility is always diminishing. But "when you go to grad school" you learn that this is not strictly needed: what you really need, and what is always shown, is that the *marginal rate of substitution* diminishes. We will see in Section 4.6 and Exercise 4 why the second statement is the more fundamental one.

### Warning: marginal utility is as ordinal as utility

If you replace $u$ with $v = f(u)$, you replace $MU_x$ with $f'(u)\,MU_x$ (the chain rule), so marginal utilities change when you change the representation. For example $u = \sqrt{xy}$ gives $MU_x = \tfrac12\sqrt{y/x}$, while $v = xy$ gives $MU_x = y$. At $(2, 2)$ these are $0.5$ and $2$. The first may diminish with $x$ (it does) while the second does not diminish at all (it does not depend on $x$). So "diminishing marginal utility" is not a property of the *preferences*; it depends on the representation. What does not depend on the representation is the ratio of marginal utilities, which we study next.

## 4.6 The marginal rate of substitution

### The link between the utility function and the map

The lecture presents the marginal rate of substitution as the concept linking utility to preference maps.

> **Definition (marginal rate of substitution).** The **marginal rate of substitution** ($MRS$) at a bundle is the slope of the indifference curve through that bundle, with $y$ (here pizza) on the vertical axis and $x$ (here movies) on the horizontal axis:
>
> $MRS = \dfrac{dy}{dx}$ along the indifference curve.

The recitation notes give the economic reading: it is "the rate at which a consumer is ready to give up one good in exchange for another good while maintaining the same level of utility." The lecture says the same, adding a clarification that matters. You are not actually trading on some market (it is "not like baseball cards"); "trade off" means that with a limited budget, money spent on pizza cannot be spent on movies. And the MRS "purely comes from your preferences": it has nothing to do with prices. Prices enter only in the next chapter, when the consumer compares this willingness to trade with the rate at which the market allows trade.

A note on sign. Because indifference curves slope downward, the MRS is a negative number: the lecture says so explicitly when a student asks, and it computes $-2$ and $-\tfrac12$ for the segments below. Many textbooks, including the supplementary one used in the course materials, define the MRS as the *absolute value* of the slope and then speak of "diminishing MRS". In this chapter we follow the lecture and the problem-set solutions and keep the sign, so that the MRS is the signed slope; when we say it "diminishes" we mean that its size shrinks.

### Computing slopes between points

Figure 4-6 of the lecture shows the indifference curve through the bundles $(1, 4)$, $(2, 2)$ and $(4, 1)$, written (movies, pizzas). These all have $xy = 4$, so they lie on the curve for $u = \sqrt{xy} = 2$.

- From $(1, 4)$ to $(2, 2)$: $\Delta y = 2 - 4 = -2$ and $\Delta x = 2 - 1 = 1$, so the slope is $-2/1 = -2$. You would give up two pizzas to get one more movie.
- From $(2, 2)$ to $(4, 1)$: $\Delta y = 1 - 2 = -1$ and $\Delta x = 4 - 2 = 2$, so the slope is $-1/2$. Now you would give up only half a pizza for one more movie.

Compare the trade at each end. Starting from four pizzas and one movie, you would happily give up two pizzas for a second movie. Starting from two pizzas and two movies, you want two additional movies to compensate for one lost pizza. The rate at which you are willing to trade pizza for movies falls as you have less pizza and more movies. That is the **diminishing marginal rate of substitution**. (These slopes are averages over a segment. The lecture says "assume the segments were linear" and notes that the true rate changes everywhere along the curve.)

<!-- visual:f4-4 -->

### Deriving the MRS from utility

Now to connect to marginal utility. An indifference curve is the set $u(x, y) = k$. Move a short distance along it: $x$ changes by $dx$ and $y$ by $dy$, and utility must stay at $k$. To first order the change in utility is the sum of the effect of each good, so

$$
0 = du = MU_x\, dx + MU_y\, dy .
$$

Solve for the slope: $MU_y\, dy = -MU_x\, dx$, and so

$$
\boxed{\;MRS = \frac{dy}{dx} = -\frac{MU_x}{MU_y}\;}
$$

This is the lecture's "first key formula": the MRS is the ratio of marginal utilities, with $MU$ of the good on the horizontal axis on top. (Justification, step by step: a one-unit gain in $x$ raises utility by about $MU_x$. To keep utility unchanged you must lose $|dy|$ units of $y$, each of which is worth about $MU_y$. Balance requires $MU_x \cdot 1 = MU_y \cdot |dy|$, so $|dy| = MU_x / MU_y$.)

The lecturer pauses on the apparent flip. The slope $\Delta y / \Delta x$ puts $y$ on top, yet the formula puts $MU_x$ on top. The explanation is intuitive: marginal utility *falls* with quantity. The slope compares how many pizzas you give up to how many movies you gain; the more movies you already hold, the less each is worth (the numerator $MU_x$ falls) and the fewer pizzas you have, the more each is worth (the denominator $MU_y$ rises).

> **Worked example 4.3: the MRS of $\sqrt{xy}$**
>
> For $u = \sqrt{xy}$ we found $MU_x = \tfrac12\sqrt{y/x}$. By symmetry $MU_y = \tfrac12\sqrt{x/y}$. Then
>
> $MRS = -\dfrac{MU_x}{MU_y} = -\dfrac{\tfrac12\sqrt{y/x}}{\tfrac12\sqrt{x/y}} = -\dfrac{y}{x}$, because $\sqrt{y/x} \div \sqrt{x/y} = \sqrt{y/x}\cdot\sqrt{y/x} = y/x$.
>
> At $(1, 4)$ the MRS is $-4$, at $(2, 2)$ it is $-1$, and at $(4, 1)$ it is $-1/4$. Check against Section 4.6's segment slopes. The segment slope $-2$ from $(1, 4)$ to $(2, 2)$ lies between the end-point values $-4$ and $-1$, and the segment slope $-1/2$ from $(2, 2)$ to $(4, 1)$ lies between $-1$ and $-1/4$. That is what we expect from a slope that changes steadily along the curve.
>
> A numerical check at $(2, 2)$: move to $x = 2.1$ along the curve $y = 4/x$, giving $y = 1.9048$. Then $\Delta y / \Delta x = (1.9048 - 2)/0.1 = -0.952$, close to the MRS of $-1$ (it approaches $-1$ as the step shrinks).

At the bundle $(2, 2)$ the consumer will give up one pizza for one movie "at the margin". The same check can be done with $v = xy$: $MU_x = y$ and $MU_y = x$, so $MRS = -y/x$, identical. This is not a coincidence.

> **Theorem 4.1 (the MRS is representation-free).** If $v = f(u)$ with $f$ strictly increasing and differentiable, with $f'(u) > 0$, then $v$ has the same MRS as $u$ at every bundle.

*Proof.* By the chain rule, $MU^v_x = f'(u)\, MU^u_x$ and $MU^v_y = f'(u)\, MU^u_y$. Then $-MU^v_x/MU^v_y = -f'(u)\,MU^u_x \,/\, (f'(u)\,MU^u_y) = -MU^u_x/MU^u_y$, since $f'(u) > 0$ cancels. ∎

So the MRS depends only on the indifference map, which is the same for all representations. This is why the MRS, and not marginal utility, is the reliable object: it is the slope of a curve, and the curve does not care which numbers label it.

### Diminishing MRS and convexity

The lecture's argument for a diminishing MRS goes as follows. Move down and to the right along an indifference curve: more movies, less pizza. The marginal utility of movies falls (you have more of them) and the marginal utility of pizza rises (you have fewer). The ratio $MU_x / MU_y$ has a falling numerator and a rising denominator, so it falls. Hence the MRS diminishes in size as you move right.

Geometrically, the slope starts steep and flattens: the curve is **convex to the origin** (it bows toward the origin). For $y = c/x$ you can see it directly: $dy/dx = -c/x^2$, which is increasing (less negative) in $x$, and the second derivative $d^2y/dx^2 = 2c/x^3 > 0$.

The lecture also asks what the world would look like otherwise. Imagine an indifference curve *concave* to the origin with an increasing MRS. You would be indifferent between four pizzas and one movie, three pizzas and two movies, and one pizza and three movies. Starting from four pizzas you give up one pizza for the second movie, and then two pizzas for the third. But if you would give up only one pizza to see a movie a second time, why would you give up two to see it a third time? "It makes no sense at all." The lecture's conclusion is that we should assume the MRS is diminishing, though it *can* be constant ("it could actually remain constant", as with someone who enjoys a third viewing as much as the first). The lecture's one exception is an addictive good, which it sets aside because the demand for such a good would eventually violate the budget constraint.

> **Warning (author's note).** The lecture's explanation says "marginal utility of $x$ falls as $x$ rises, marginal utility of $y$ rises as $y$ falls". For a function where $MU_x$ also depends strongly on $y$, the argument needs more care, because $y$ is falling along the curve. The lecturer concedes that diminishing marginal utility is not strictly the right assumption, and that diminishing MRS is. In Exercise 4 you will meet a utility function whose marginal utility of $y$ is *increasing* in $y$ while the curves are still convex.

## 4.7 Special preferences: a gallery of shapes

So far the examples have used $u = \sqrt{xy}$. Problem Set 2, Question 2, asks for the opposite direction: from a description of tastes to a utility function and a sketch of the curves. The cases form a small catalogue that you will reuse throughout the course. For each I give the utility function, the indifference curve and the MRS. These utility functions are standard; the descriptions come from the problem set and its recitations, and the algebra is mine.

### Perfect substitutes

Nancy likes peanut butter ($x$, ounces) and jelly ($y$, ounces) and "always gets the same additional satisfaction from an ounce of peanut butter as she does from two ounces of jelly" (Problem Set 2, Question 2e). So one ounce of $x$ is worth exactly two ounces of $y$, at every quantity: $MU_x = 2\,MU_y$. A utility function is

$$
u(x, y) = 2x + y, \qquad MU_x = 2, \quad MU_y = 1, \quad MRS = -2 .
$$

Indifference curves are straight lines $y = k - 2x$ of slope $-2$. Because the MRS is constant, they are not convex: they are the boundary case between convex and concave. The recitation notes record this: with perfect substitutes, "the marginal rate of substitution is constant". Check: $(3, 1)$ and $(1, 5)$ are tied, since $u = 2\cdot 3 + 1 = 7$ and $u = 2 \cdot 1 + 5 = 7$.

### Perfect complements

Edward "always buys three white tank tops ($x$) for every pair of jeans ($y$)" (Question 2d). The goods are useful only in the fixed ratio $x : y = 3 : 1$, so extra tank tops without extra jeans add nothing. The number of complete "sets" is the smaller of $x/3$ and $y$:

$$
u(x, y) = \min\left(\frac{x}{3},\; y\right) .
$$

Indifference curves are L-shaped, with their corners on the ray $y = x/3$. Above the corner (too many jeans) utility is $x/3$ and the curve is vertical. To the right of the corner it is $y$ and the curve is horizontal. At the corner the MRS is undefined (the marginal utilities jump), on the vertical part $MRS = -\infty$ in a limiting sense, and on the horizontal part $MRS = 0$. Bundles $(9, 2)$ and $(6, 2)$ both give $u = \min(3, 2) = 2$ and $\min(2, 2) = 2$: they are tied.

This case bends our assumptions slightly. Non-satiation in its strict form fails (extra tank tops add nothing), though the weaker "never worse, strictly better if more of *both*" holds, and the curves still do not cross. Because the strict form fails, the proof of Property 2 no longer applies: the L has vertical and horizontal pieces, not a strictly downward slope. A later recitation writes a similar case as $u = \min(x, y/4)$.

### Cobb–Douglas

The lecture's $\sqrt{xy}$ is a member of a family:

$$
u(x, y) = x^{a} y^{1 - a}, \qquad 0 < a < 1, \qquad MRS = -\frac{a}{1 - a}\cdot\frac{y}{x} .
$$

Derivation: $MU_x = a\,x^{a-1} y^{1-a} = a u / x$ and $MU_y = (1 - a)\,u / y$, so the ratio is $\frac{a u/x}{(1-a)u/y} = \frac{a}{1-a}\cdot\frac{y}{x}$. For $a = \tfrac12$ it is the lecture's $-y/x$. Curves are convex hyperbola-like curves that never touch the axes. Lauren's utility in Problem Set 2, Question 4, $0.6\ln p + 0.4 \ln e$, is the logarithm of $p^{0.6} e^{0.4}$: the same preferences as a Cobb–Douglas with $a = 0.6$ (Theorem 4.1 again). The word "Cobb–Douglas" itself belongs to the course's later lectures on production; I use it here only as a name for this family.

### Quasi-linear

In Problem Set 2, Question 3, a consumer's preferences are represented by $u(x, y) = x^{1/2} + y$. Here the second good enters linearly and the first through a concave function:

$$
u(x, y) = \sqrt{x} + y, \qquad MU_x = \frac{1}{2\sqrt{x}}, \quad MU_y = 1, \quad MRS = -\frac{1}{2\sqrt{x}} .
$$

The MRS depends on $x$ only, not on $y$. So at a given $x$ every indifference curve has the same slope: the curves are *vertical translations* of one another ($y = k - \sqrt{x}$ for each level $k$). This matches the problem solution's $MRS = -\tfrac12 x^{-1/2}$. The curves are convex but they cut the $y$-axis (and, for large $k$, the $x$-axis): bundles with $x = 0$ are not "infinitely bad". The same function will return in Chapter 5, where the problem's second part, the optimal bundle, is solved.

### Goods you do not want

Question 2 also contains two cases in which preferences are complete and transitive but not monotone. Plamen "loves mocha swirl ice cream ($x$) but hates mushrooms ($y$)": more $y$ makes him *worse* off, so to compensate for more mushrooms he needs more ice cream. A utility function is $u = x - y$. The indifference curves $y = x - k$ slope **upward**, and utility increases to the lower right. Jennifer "likes Cheerios ($x$) and neither likes nor dislikes Frosted Flakes ($y$)", so $u = x$: the indifference curves are vertical lines, and $y$ is a **neutral** good.

Neither of these is a mistake. The lecture's argument that indifference curves must slope downward used non-satiation for *both* goods. When one of the goods is a "bad", the argument no longer applies, and the curve slopes upward, exactly like the lecture's forbidden Figure 4-2. This is the one case in which an upward-sloping curve is correct: the assumption fails, and so does the conclusion.

Finally, Jessica's description in Question 2a ("consuming more of one makes consuming the other more enjoyable": bagels and coffee) points, on my reading, to complements in the loose sense of a taste for balance: a function such as $u = xy$, whose $MU_x = y$ increases with the amount of the other good.

<!-- visual:f4-5 -->

> **Key idea: the shape tells the story**
>
> Straight lines: constant MRS, perfect substitutes. L-shapes: perfect complements. Smooth convex curves: both goods wanted, with a willingness to trade that falls as you hold more of one. Vertical lines: a neutral good. Upward-sloping lines: one of the goods is a bad.

A table collects the catalogue. The MRS is $dy/dx$ and $x$ is on the horizontal axis.

| Case | Utility function | MRS | Curve shape |
|---|---|---|---|
| Perfect substitutes | $2x + y$ | $-2$ (constant) | straight line, slope $-2$ |
| Perfect complements | $\min(x/3, y)$ | $0$ or $-\infty$ (undefined at corner) | L with corner on $y = x/3$ |
| Cobb–Douglas | $x^a y^{1-a}$ | $-\frac{a}{1-a}\frac{y}{x}$ | convex, never touches axes |
| Quasi-linear | $\sqrt{x} + y$ | $-\frac{1}{2\sqrt{x}}$ | convex, translated copies |
| Neutral good $y$ | $x$ | undefined (infinite slope) | vertical lines |
| Bad $y$ | $x - y$ | $+1$ | upward-sloping lines |

The last two rows deserve a comment on the MRS: for $u = x$, $MU_y = 0$, so $-MU_x/MU_y$ is not defined (the slope is vertical); for $u = x - y$, $MU_y = -1$ and $-MU_x/MU_y = -1/(-1) = +1$.

<!-- visual:i4-1 -->

The interactive lets you move along one indifference curve of $x^a y^{1-a}$ and see the MRS, the two marginal utilities, and a small trade, all at once. Notice that the tangent slope equals $-MU_x/MU_y$ at every position, and that increasing $a$ makes the curve steeper at a given point (you value movies more).

## 4.8 Exercises

Movies are the horizontal good $x$ and pizza the vertical good $y$ unless stated. No prices or budgets are needed anywhere in this set.

1. **(Concept)** Say which assumption (completeness, transitivity or non-satiation) each statement breaks, or whether it breaks none. (a) Sam says coffee is better than tea, tea is better than juice, and juice is better than coffee. (b) Asked to compare $(3, 1)$ with $(1, 3)$, Rosa answers "I can't say". (c) Lee says $(2, 2)$ and $(3, 2)$ are equally good. (d) Kim says $(3, 1) \sim (2, 2)$ and $(3, 2) \sim (2, 2)$.
2. **(Computation)** Let $u(x, y) = \sqrt{xy}$. Compute $u$ at $(1, 8)$, $(2, 4)$, $(4, 2)$, $(8, 1)$, $(3, 3)$ and $(2, 2)$. Rank the bundles, name those that lie on one indifference curve, and give the equation of that curve. Then repeat the ranking with $v = xy$.
3. **(Concept)** Let $u = xy$ for $x, y > 0$. Which of these represent the same preferences as $u$? (a) $(xy)^3$ (b) $-xy$ (c) $xy + 5$ (d) $\ln x + \ln y$ (e) $1/(xy)$ (f) $(xy - 3)^2$. For any that fail, give two bundles that show the failure.
4. **(Computation and concept)** Let $u = x y^2$. Find $MU_x$, $MU_y$ and the MRS. Show that $MU_y$ is increasing in $y$. Take the indifference curve through $(3, 4)$ and compute the MRS at the three points of it with $x = 3$, $6$ and $12$. Does the MRS diminish?
5. **(Computation)** Fix pizza at $y = 8$ and let $u = \sqrt{8x}$ with $x = 1, 2, 3, 4$ movies. Compute the marginal utility of each movie as a step of utility. Compare with the derivative $\partial u / \partial x$ at the midpoints $x = 1.5, 2.5, 3.5$.
6. **(Computation)** Let $u = x^{0.3} y^{0.7}$. Find the MRS at $(3, 7)$, $(6, 7)$ and $(3, 14)$. Show that $v = 0.3\ln x + 0.7\ln y$ gives the same MRS. Starting at $(3, 7)$, find the exact number of pizzas you can give up for $0.1$ more movies while staying on the curve, and compare it with the first-order value.
7. **(Proof)** Let $y = g(x)$ be the indifference curve $u(x, y) = k$. Differentiate $u(x, g(x)) = k$ to prove $g'(x) = -MU_x / MU_y$. Then prove that for $u = x^{a} y^{1-a}$ the MRS is $-\frac{a}{1-a}\,\frac{y}{x}$, and evaluate it for $a = 0.25$ at $(8, 2)$.
8. **(Proof)** Prove that if a utility function $u$ represents the preference relation $\succsim$, then $\succsim$ is complete and transitive.
9. **(Computation)** (Adapted from Problem Set 2, Question 2.) Nancy's utility is $u = 2x + y$ ($x$ ounces of peanut butter, $y$ ounces of jelly). Edward's is $u = \min(x/3, y)$ ($x$ tank tops, $y$ pairs of jeans). (a) Show that Nancy is indifferent between $(4, 0)$, $(2, 4)$ and $(0, 8)$ and state her MRS. (b) Compute Edward's utility at $(9, 2)$, $(6, 2)$, $(9, 3)$ and $(12, 4)$, and describe all bundles tied with $(12, 4)$.
10. **(Concept)** (Adapted from Problem Set 2, Question 2.) Plamen loves ice cream ($x$) and hates mushrooms ($y$); Jennifer likes Cheerios ($x$) and is indifferent to Frosted Flakes ($y$). Using $u = x - y$ and $u = x$ respectively, find the slope of each person's indifference curves, say what happens to the "downward-sloping" property of Section 4.3, and give two tied bundles for each.
11. **(Proof)** A quasi-linear utility function is $u = v(x) + y$ with $v' > 0$ and $v'' < 0$. Prove (a) $MRS = -v'(x)$ depends only on $x$, (b) any two indifference curves are vertical translations of one another, (c) the curves are convex to the origin. For $v(x) = \sqrt{x}$, find the curve through $(4, 3)$ and the curve at utility level $7$, and show that they differ by a constant vertical gap.
12. **(Computation)** (Adapted from Problem Set 2, Question 3a.) For $u = \sqrt{x} + y$, find the MRS at $x = 0.25$, $1$ and $4$. Show that $(1, 4)$, $(4, 3)$ and $(9, 2)$ are on one indifference curve. Is the MRS at $(4, 3)$ the same as at $(4, 100)$?
13. **(Application)** (Adapted from Problem Set 2, Question 4.) Lauren has $24$ hours to study before two exams. Her utility is $u(p, e) = 0.6\ln p + 0.4\ln e$, where $p$ and $e$ are her physics and economics scores. Each hour of physics adds $2$ points to $p$ and each hour of economics adds $3$ points to $e$. (a) Find the MRS of $u$ with $e$ on the vertical axis. (b) Find the best split of her $24$ hours by writing $u$ as a function of the economics hours $H_e$, and the resulting scores and utility. (c) Show that at the optimum the MRS equals the slope of the trade-off between scores. (d) A tutor raises the economics gain to $5$ points per hour but costs $4$ hours of study time. Is it worth it?
14. **(Concept)** True or false, with a reason. (a) "Because $u(C) = 4$ and $u(A) = 2$, she likes $C$ twice as much as $A$." (b) "The MRS depends on the prices the consumer faces." (c) "Convex indifference curves require every marginal utility to be diminishing." (d) "Two different utility functions can have the same indifference curves." (e) "An indifference curve can never slope upward."
15. **(Application)** (Beyond the course.) A graduate chooses a job by salary $s$ (thousands of dollars per year, horizontal) and vacation days $d$ (vertical), with $u = \sqrt{sd}$. Offer A is $(s, d) = (60, 20)$. (a) How many vacation days must an offer with salary $s = 50$ give to be tied with A? And one with salary $s = 80$? (b) Find the MRS at A and say in words what it means. (c) Check it against the slope of the segment from A to the offer with $s = 50$.
16. **(Concept and computation)** The lecture's concave example has indifference points $(1, 4)$, $(2, 3)$ and $(3, 1)$. (a) Compute the slope of each segment and explain why the MRS is increasing in size. (b) Take the midpoint of $(1, 4)$ and $(3, 1)$. Is it better than, tied with, or worse than the two end points? (c) Repeat (b) for the convex curve $xy = 4$ with points $(1, 4)$ and $(4, 1)$, and say what the difference tells you about the shape.

### Solutions

> **Solution 4.1**
>
> (a) Transitivity. Coffee $\succ$ tea and tea $\succ$ juice would force coffee $\succ$ juice, but Sam says juice $\succ$ coffee: a cycle.
>
> (b) Completeness. "I can't say" is not one of the allowed answers; "equally good" would have been allowed.
>
> (c) Non-satiation. $(3, 2)$ has one more movie and the same pizzas, so it must be strictly better.
>
> (d) Transitivity (together with non-satiation). From $(3, 1) \sim (2, 2)$ and $(2, 2) \sim (3, 2)$ transitivity gives $(3, 1) \sim (3, 2)$. But $(3, 2)$ has the same movies and one more pizza, so non-satiation says $(3, 2) \succ (3, 1)$. The two assumptions cannot both hold with Kim's statements. This is the crossing argument of Section 4.3.

> **Solution 4.2**
>
> $u(1, 8) = u(2, 4) = u(4, 2) = u(8, 1) = \sqrt 8 = 2.828$, $u(3, 3) = \sqrt 9 = 3$, $u(2, 2) = \sqrt 4 = 2$.
>
> Ranking: $(3, 3) \succ$ the four bundles with $xy = 8$ (all tied) $\succ (2, 2)$.
>
> The four tied bundles lie on the curve $\sqrt{xy} = \sqrt 8$, that is $xy = 8$ or $y = 8/x$. Check: $x = 1$ gives $8$, $x = 2$ gives $4$, $x = 4$ gives $2$, $x = 8$ gives $1$.
>
> With $v = xy$ the values are $8, 8, 8, 8, 9, 4$: the same ranking ($v$ is the square of $u$, which is increasing for $u \ge 0$).

> **Solution 4.3**
>
> (a) Cubing is strictly increasing: yes. (b) $-xy$ reverses the order: no (for example $(1, 1)$ has $u = 1$ and $(2, 2)$ has $u = 4$, so $(2, 2)$ is better, but $-1 > -4$ ranks $(1, 1)$ higher). (c) Adding $5$ is increasing: yes. (d) $\ln x + \ln y = \ln(xy)$, and $\ln$ is increasing: yes. (e) $1/(xy)$ is decreasing in $xy$: no (it reverses every ranking; for example $(1, 1)$ and $(2, 2)$ give $1$ and $1/4$, so $v$ ranks $(1, 1)$ higher while $u$ ranks $(2, 2)$ higher). (f) $(xy - 3)^2$ is decreasing for $xy < 3$ and increasing after: no. Counter-example: $(1, 1)$ has $xy = 1$ and $(1, 5)$ has $xy = 5$, but both give $(1 - 3)^2 = (5 - 3)^2 = 4$, so $v$ says they are tied while $u$ says $(1, 5) \succ (1, 1)$.

> **Solution 4.4**
>
> $MU_x = \partial(xy^2)/\partial x = y^2$ and $MU_y = \partial(xy^2)/\partial y = 2xy$. So $MRS = -y^2/(2xy) = -y/(2x)$.
>
> $\partial MU_y / \partial y = 2x > 0$: the marginal utility of $y$ *increases* with $y$.
>
> The curve through $(3, 4)$ has $u = 3 \cdot 16 = 48$, so $y = \sqrt{48/x}$. At $x = 3$: $y = 4$, MRS $= -4/6 = -0.667$. At $x = 6$: $y = \sqrt 8 = 2.828$, MRS $= -2.828/12 = -0.236$. At $x = 12$: $y = 2$, MRS $= -2/24 = -0.083$.
>
> The MRS shrinks in size as $x$ rises: it diminishes. So the curves are convex even though $MU_y$ is increasing in $y$. This is why the lecture says diminishing marginal *rate of substitution*, not diminishing marginal utility, is the essential property.

> **Solution 4.5**
>
> Utilities: $u(0) = 0$, $u(1) = \sqrt 8 = 2.828$, $u(2) = \sqrt{16} = 4$, $u(3) = \sqrt{24} = 4.899$, $u(4) = \sqrt{32} = 5.657$.
>
> Marginal utilities (steps): $2.828$, $4 - 2.828 = 1.172$, $4.899 - 4 = 0.899$, $5.657 - 4.899 = 0.758$.
>
> Derivative $\partial u / \partial x = \sqrt 8/(2\sqrt x)$: at $1.5$: $1.155$; at $2.5$: $0.894$; at $3.5$: $0.756$. These are close to the steps for movies $2$, $3$ and $4$ ($1.172$, $0.899$, $0.758$), since each derivative is evaluated at the midpoint of its step. All steps are positive and decreasing.

> **Solution 4.6**
>
> $MU_x = 0.3\,u/x$ and $MU_y = 0.7\,u/y$, so $MRS = -\frac{0.3}{0.7}\frac{y}{x} = -\frac37\frac yx$. At $(3, 7)$: $-\frac37 \cdot \frac73 = -1$. At $(6, 7)$: $-\frac37\cdot\frac76 = -0.5$. At $(3, 14)$: $-\frac37\cdot\frac{14}{3} = -2$.
>
> For $v = 0.3\ln x + 0.7\ln y$: $MU_x = 0.3/x$, $MU_y = 0.7/y$, so the ratio is $-\frac{0.3/x}{0.7/y} = -\frac37\frac yx$: the same, as Theorem 4.1 says.
>
> Exact trade: staying on the curve means $x^{0.3}y^{0.7}$ is constant, so $y = 7\,(3/3.1)^{3/7} = 6.9023$, giving $\Delta y = -0.0977$. First order: $MRS \times 0.1 = -0.1$. They agree to within $0.003$, and the exact trade is a little smaller in size because the MRS shrinks as $x$ grows.

> **Solution 4.7**
>
> Differentiating $u(x, g(x)) = k$ with respect to $x$ by the chain rule: $\partial u/\partial x + (\partial u/\partial y)\,g'(x) = 0$, that is $MU_x + MU_y\,g'(x) = 0$. Solving, $g'(x) = -MU_x/MU_y$ (valid when $MU_y \ne 0$; that condition is also what guarantees, by the implicit function theorem, that the curve really is a differentiable function $y = g(x)$ near the point).
>
> For $u = x^a y^{1-a}$: $MU_x = a x^{a-1}y^{1-a} = a u/x$ and $MU_y = (1-a)x^a y^{-a} = (1-a)u/y$. The ratio is $\dfrac{a u/x}{(1-a)u/y} = \dfrac{a}{1-a}\dfrac{y}{x}$, so $MRS = -\frac{a}{1-a}\frac yx$.
>
> For $a = 0.25$ at $(8, 2)$: $-\frac{0.25}{0.75}\cdot\frac28 = -\frac13\cdot\frac14 = -\frac1{12}$.

> **Solution 4.8**
>
> By definition $a \succsim b$ exactly when $u(a) \ge u(b)$.
>
> Completeness: for any bundles $a, b$ the real numbers $u(a), u(b)$ satisfy $u(a) \ge u(b)$ or $u(b) \ge u(a)$ (or both). Hence $a \succsim b$ or $b \succsim a$: any two bundles can be compared.
>
> Transitivity: suppose $a \succsim b$ and $b \succsim c$. Then $u(a) \ge u(b)$ and $u(b) \ge u(c)$, so $u(a) \ge u(c)$ because $\ge$ is transitive on the real numbers, and hence $a \succsim c$. ∎
>
> This is why only complete and transitive preferences can have utility representations, and why David in Worked example 4.1 cannot have a utility function: no assignment of numbers can satisfy $u(\text{Lime}) > u(\text{School Bus}) > u(\text{Canary}) > u(\text{Lime})$.

> **Solution 4.9**
>
> (a) $u(4, 0) = 8$, $u(2, 4) = 4 + 4 = 8$, $u(0, 8) = 8$: tied. The curve is $2x + y = 8$, a line of slope $-2$, and $MRS = -MU_x/MU_y = -2/1 = -2$ everywhere.
>
> (b) $u(9, 2) = \min(3, 2) = 2$, $u(6, 2) = \min(2, 2) = 2$, $u(9, 3) = \min(3, 3) = 3$, $u(12, 4) = \min(4, 4) = 4$.
>
> Bundles tied with $(12, 4)$ have $\min(x/3, y) = 4$: either $x = 12$ and $y \ge 4$, or $y = 4$ and $x \ge 12$. That is an L with its corner at $(12, 4)$ on the ray $y = x/3$. For example $(12, 5)$ and $(15, 4)$ are tied with it: spare tank tops or jeans add nothing.

> **Solution 4.10**
>
> Plamen, $u = x - y$: the curve $x - y = k$ is $y = x - k$, slope $+1$. Tied bundles: $(3, 1)$ and $(5, 3)$ (both $u = 2$). Utility rises as $x$ rises and as $y$ falls, so the preferred direction is down and to the right.
>
> Jennifer, $u = x$: the curves are vertical lines $x = k$ (slope infinite). Tied bundles: $(2, 7)$ and $(2, 100)$. Preferred direction is to the right.
>
> In both cases the proof of Property 2 fails because it used "more of either good is better". For Plamen more $y$ is worse, so an upward slope is correct. For Jennifer more $y$ is neither better nor worse, so the curve is vertical.

> **Solution 4.11**
>
> (a) $MU_x = v'(x)$ and $MU_y = 1$, so $MRS = -v'(x)/1 = -v'(x)$, which does not contain $y$.
>
> (b) The level-$k$ curve is $v(x) + y = k$, i.e. $y = k - v(x)$. For another level $k'$ the curve is $y = k' - v(x)$. At every $x$ the two differ by $k' - k$, a constant: one curve is the other moved vertically.
>
> (c) $y = k - v(x)$ has $y' = -v'(x) < 0$ and $y'' = -v''(x) > 0$, so the curve is downward sloping and convex.
>
> For $v = \sqrt x$: $u(4, 3) = 2 + 3 = 5$, so the curve is $y = 5 - \sqrt x$ (points $(1, 4)$, $(4, 3)$, $(9, 2)$). The level-$7$ curve is $y = 7 - \sqrt x$ (for example $(4, 5)$). The gap is $7 - 5 = 2$ at every $x$.

> **Solution 4.12**
>
> $MU_x = 1/(2\sqrt x)$ and $MU_y = 1$, so $MRS = -1/(2\sqrt x)$. At $x = 0.25$: $-1/(2 \cdot 0.5) = -1$. At $x = 1$: $-1/2$. At $x = 4$: $-1/4$.
>
> $u(1, 4) = 1 + 4 = 5$, $u(4, 3) = 2 + 3 = 5$, $u(9, 2) = 3 + 2 = 5$. They are tied; the curve is $y = 5 - \sqrt x$.
>
> At $(4, 100)$ the MRS is again $-1/4$: the MRS does not depend on $y$, which is the signature of quasi-linear preferences.

> **Solution 4.13**
>
> (a) $MU_p = 0.6/p$ and $MU_e = 0.4/e$. With $e$ on the vertical axis and $p$ on the horizontal, $MRS = -MU_p/MU_e = -\dfrac{0.6/p}{0.4/e} = -1.5\,\dfrac{e}{p}$.
>
> (b) With $H_p = 24 - H_e$: $p = 2(24 - H_e)$ and $e = 3H_e$. Then $u = 0.6\ln(48 - 2H_e) + 0.4\ln(3H_e)$. Setting the derivative to zero: $0.6\cdot\dfrac{-2}{48 - 2H_e} + \dfrac{0.4}{H_e} = 0$, so $0.4(48 - 2H_e) = 1.2H_e$, i.e. $19.2 = 2.0H_e$, hence $H_e = 9.6$ and $H_p = 14.4$. Scores $e = 3 \cdot 9.6 = 28.8$, $p = 2 \cdot 14.4 = 28.8$. Utility $= 0.6\ln 28.8 + 0.4\ln 28.8 = \ln 28.8 = 3.36$.
>
> (c) The trade-off between scores: $p = 48 - 2H_e$ and $e = 3H_e$, so $e = 72 - 1.5\,p$, slope $-1.5$. At $(28.8, 28.8)$ the MRS is $-1.5 \cdot 28.8/28.8 = -1.5$. They are equal: the indifference curve touches the trade-off line. (The next chapter shows this tangency is the general rule.)
>
> (d) With the tutor she has $20$ hours: $p = 2(20 - H_e)$, $e = 5H_e$, and $u = 0.6\ln(40 - 2H_e) + 0.4\ln(5H_e)$. Setting the derivative to zero: $0.4(40 - 2H_e) = 1.2H_e$, so $16 = 2H_e$ and $H_e = 8$, $H_p = 12$. Scores: $p = 24$, $e = 40$. Utility $= 0.6\ln 24 + 0.4\ln 40 = 3.38$. Since $3.38 > 3.36$ she should go to the tutor, but only just. (The course solution reaches the same answer.) The trade-off slope is now $-2.5$ and the MRS at $(24, 40)$ is $-1.5\cdot 40/24 = -2.5$, tangent again.

> **Solution 4.14**
>
> (a) False. Utility is ordinal: under $v = u + 10$ the numbers are $14$ and $12$, and under $u^2$ they are $16$ and $4$. The ratio changes with the representation, so it carries no information; only "$C$ is preferred" does.
>
> (b) False. The MRS is the slope of an indifference curve, which depends only on preferences. Prices enter in the next chapter, when MRS is compared with the market's rate of exchange.
>
> (c) False. Exercise 4 has $u = xy^2$ with $MU_y = 2xy$ increasing in $y$, yet its curves are convex. Diminishing MRS is what convexity requires.
>
> (d) True. $u$ and any strictly increasing transformation of it share their level sets.
>
> (e) False. If one good is a bad, as for mushrooms in Exercise 10, the curve slopes upward. Under non-satiation for both goods it cannot.

> **Solution 4.15**
>
> (a) Offer A has $u^2 = sd = 60 \cdot 20 = 1200$. At $s = 50$: $d = 1200/50 = 24$ days. At $s = 80$: $d = 1200/80 = 15$ days.
>
> (b) $MRS = -y/x$ with $x = s$, $y = d$: $-20/60 = -1/3$. At A she would trade a third of a vacation day for each extra thousand dollars; equivalently about \$3,000 of salary per day of vacation.
>
> (c) The segment from $(60, 20)$ to $(50, 24)$ has slope $\Delta d/\Delta s = 4/(-10) = -0.4$. The MRS at the other end, $(50, 24)$, is $-24/50 = -0.48$. The segment slope $-0.4$ lies between $-0.333$ and $-0.48$, as expected.
>
> (Limitation: this is the author's illustration, with a utility function chosen for convenience.)

> **Solution 4.16**
>
> (a) From $(1, 4)$ to $(2, 3)$: $-1/1 = -1$. From $(2, 3)$ to $(3, 1)$: $-2/1 = -2$. The size of the MRS rises as you move right: the willingness to give up pizza for a movie *grows* as you hold more movies. That is the "makes no sense" case of the lecture, and the curve is concave to the origin.
>
> (b) The midpoint of $(1, 4)$ and $(3, 1)$ is $(2, 2.5)$. On the curve at $x = 2$ the pizza amount is $3$; $2.5 < 3$, so the midpoint lies below the curve and is *worse* than both end points.
>
> (c) The midpoint of $(1, 4)$ and $(4, 1)$ is $(2.5, 2.5)$ with $xy = 6.25 > 4$, so it is *better* than both end points. Convex curves favour balanced bundles (mixtures are at least as good as the extremes); concave curves favour extremes. This is the economic content of "diminishing MRS".

## 4.9 Summary

A consumer's wants are captured by preferences over bundles of goods. The course assumes that they are **complete** (any two bundles can be ranked, ties allowed), **transitive** (no cycles), and satisfy **non-satiation** (more is better). Together these imply four properties of the indifference map: higher curves are better, curves slope downward, curves do not cross and one curve passes through each bundle.

A **utility function** is a numerical scoreboard that agrees with the preferences. It is ordinal: any strictly increasing transformation represents the same preferences, so sizes and differences of utility have no meaning. The **marginal utility** of a good is the partial derivative of $u$ with respect to it; the course assumes it is positive and diminishing, though only the diminishing MRS is essential. The **marginal rate of substitution**, the slope of an indifference curve, equals $-MU_x/MU_y$, does not depend on the representation, and says how much of $y$ you will give up for one more $x$.

- Assumptions: completeness, transitivity, non-satiation; utility representation needs at least the first two.
- Indifference curves are level sets $u(x, y) = k$; from the three assumptions they slope down and do not cross. Bowing toward the origin is the additional diminishing-MRS assumption, not a consequence of the three.
- $MRS = dy/dx = -MU_x/MU_y$; invariant under increasing transformations of $u$.
- Perfect substitutes: straight lines. Perfect complements: L shapes. Cobb–Douglas: smooth convex. Quasi-linear: translated copies. Bads give upward slopes.
- Prices and income are absent. Chapter 5 adds the budget constraint and finds the best affordable bundle.

## Sources

Official course: MIT OpenCourseWare, 14.01SC Principles of Microeconomics, Fall 2011 (https://ocw.mit.edu/courses/14-01sc-principles-of-microeconomics-fall-2011/).

- Lecture 4 (video transcript and figures 4-1 to 4-6): preference assumptions, indifference curves and their properties, utility functions, marginal utility, the marginal rate of substitution and its diminishing size.
- Recitation 3 notes: definition of the marginal rate of substitution and perfect substitutes.
- Problem Set 2, Questions 1 to 4, with the written solutions (Worked example 4.1 follows Question 1; Exercises 9, 10 and 12 are adapted from Questions 2 and 3; Exercise 13 is adapted from Question 4; the optimal bundle in Question 3b is left for Chapter 5).
- Supplementary: Libby Rittenberg and Timothy Tregarthen, Principles of Microeconomics (the textbook used in the course materials), Chapter 7 on the analysis of consumer choice (the textbook defines the MRS as an absolute value).
- Exam review notes (ordinal utility) and a later recitation (perfect complements), used for one remark each.
- Author-created material that goes beyond the course: the money-pump remark in Section 4.2, the proof of Property 3 in its present form, Worked example 4.2, the Cobb–Douglas, quasi-linear, bad and neutral-good gallery of Section 4.7 beyond Problem Set 2's descriptions, the warning in Section 4.6, and Exercises 7, 8, 11, 15 and 16.
