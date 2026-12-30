## 7.1 Does a raise make you work harder?

Suppose your employer raises your hourly wage. Do you work more hours or fewer?

Most people answer "more" without thinking. A better wage makes every hour of work more rewarding, so work looks more attractive. That instinct is correct, but it is only half of the story. A higher wage also makes you richer. If you were happy with last week's pay cheque, a doubled wage lets you earn the same amount in half the time and spend the saved hours on something you enjoy. In the lecture's words, if I double your wage, "you can work half as hard and still meet the same budget". Two forces pull in opposite directions, and economics has no way of telling which wins until we look at preferences or data.

This is exactly why Lecture 7 of 14.01SC takes the income and substitution effects of Chapter 6 and applies them to labor supply. For the demand for ordinary goods the decomposition is something of a curiosity, because the law of demand holds in nearly every real market and the two effects usually point the same way. For labor, the two effects point in *opposite* directions even when nothing exotic is going on, and the decomposition decides whether supply slopes up or down. Lecture 8 then uses the same tools on a policy question with real stakes: when trade opens a poor country's farmers to a bigger market, do their children work more or less?

This chapter has four jobs.

1. Review the decomposition of a price change into a substitution effect and an income effect, for normal and inferior goods (Section 7.2).
2. Build the labor-leisure model: why economists model *leisure* rather than labor, why the wage is the price of leisure, and how to find the optimal number of hours (Sections 7.3 and 7.4).
3. Decompose the response to a wage change, derive the labor supply curve, and see how it can bend backward (Sections 7.5 and 7.6), with evidence on how real labor supply behaves (Section 7.7).
4. Apply the model to tax-and-transfer systems (Section 7.8), to child labor and a rice export quota in Vietnam (Section 7.9), and to a midterm-style problem (Section 7.10).

A note on symbols. Chapters 4 to 6 used $x$ and $y$ for two goods. In this chapter the two "goods" are *consumption* $c$ (measured in dollars' worth of goods, so each unit costs \$1) and *leisure* $n$ (measured in hours; the lecture calls it $N$). We write $w$ for the wage per hour, $m$ for income that does not depend on hours worked (an allowance, a pension, interest), and $h$ for hours of labor.

## 7.2 Review: income and substitution effects of a price change

### The problem the decomposition solves

When a price rises, quantity demanded usually falls. But *why* does it fall? Two different things happened at once. The good became expensive relative to other goods, so you want to switch away from it. And you became poorer in real terms, because the same money buys less. These two reasons need not agree in sign, so we pull them apart.

### Definitions

> **Definition.** A price change moves a consumer from an initial optimum $A$ to a final optimum $C$. The **substitution effect** is the change in the quantity demanded caused by the new price *ratio* while holding utility constant. The **income effect** is the remaining change, caused by the fact that the consumer's purchasing power, and therefore utility, has changed. The **total effect** is the sum.

The lecture draws it on one diagram. Take the original budget line $BC_1$ and the new one $BC_2$. Draw an imaginary budget line $BC^\ast$ that is *parallel to the new budget line* (so it has the new price ratio) but *tangent to the original indifference curve*. It touches that curve at a point $B$. Then

- the move from $A$ to $B$ is the substitution effect: new prices, same utility;
- the move from $B$ to $C$ is the income effect: the budget line shifts from $BC^\ast$ to the true $BC_2$, which changes purchasing power but not prices.

The imaginary line is a thought experiment. Nobody actually pays you extra money; it answers the question "how much would you buy if the new prices came with just enough extra income to restore your old utility?"

### A worked example with numbers

> **Worked example 7.1: movies at \$8 and then \$12**
>
> The lecture's student has \$96 to spend on movies (price $p_x$) and pizzas. The lecture's figures are not tied to a printed utility function, so we choose one that reproduces its numbers: a pizza costs \$16 and $u(x, y) = \sqrt{xy}$, where $x$ is movies and $y$ is pizzas. By Chapter 5, a consumer with this utility spends half of income on each good, so $x = I/(2p_x)$ and $y = I/(2p_y)$.
>
> **Before** ($p_x = 8$): $x_0 = 96/16 = 6$ movies, $y_0 = 96/32 = 3$ pizzas, utility $u_0 = \sqrt{18} \approx 4.243$.
>
> **After** ($p_x = 12$): $x_1 = 96/24 = 4$ movies, $y_1 = 3$ pizzas. The total effect on movies is $4 - 6 = -2$, exactly the fall from 6 to 4 in the lecture.
>
> **The imaginary budget line.** We need the bundle on the old indifference curve $\sqrt{xy} = \sqrt{18}$, i.e. $xy = 18$, where the slope matches the new price ratio. Tangency requires $y/x = p_x/p_y = 12/16$, so $y = 0.75x$. Substituting into $xy = 18$ gives $0.75x^2 = 18$, so $x^2 = 24$ and $x_c = \sqrt{24} \approx 4.899$. Then $y_c = 18/4.899 \approx 3.674$. This is the lecture's 4.89 on its horizontal axis.
>
> **Check:** the bundle costs $12(4.899) + 16(3.674) = 58.79 + 58.79 = 117.58$ dollars. Restoring the old utility at the new prices would take \$117.58, so the price rise made the student about \$21.58 worse off in purchasing power.
>
> **Decomposition for movies:** substitution effect $4.899 - 6 = -1.101$; income effect $4 - 4.899 = -0.899$; total $-2.000$. Both effects reduce movies, as they do for any normal good whose price rises. For pizza the two effects are $+0.674$ and $-0.674$ and cancel, because the pizza price did not change and its quantity returns to 3.

### The sign table

The lecture packages the possibilities in a table (Table 7.1).

| Good type | Price change | Substitution effect | Income effect | Total effect |
|---|---|---|---|---|
| Normal | Price rises | negative | negative | negative |
| Normal | Price falls | positive | positive | positive |
| Inferior | Price rises | negative | positive | ambiguous |
| Inferior | Price falls | positive | negative | ambiguous |

Here "positive" and "negative" refer to the change in quantity demanded. Two facts do all the work.

1. **The substitution effect always points against the price change.** The lecture says it is "always negative, 0 or negative" when the price rises, and that it was proved last time both mathematically and graphically: holding utility constant, a good that has become dearer is bought less (or no more).
2. **The income effect depends on the type of good.** A rise in a price makes the consumer effectively poorer. If the good is *normal* (demand rises with income), being poorer lowers demand: the income effect reinforces the substitution effect. If the good is *inferior* (demand falls with income), being poorer raises demand: the income effect works against the substitution effect.

For an inferior good the net sign is therefore ambiguous. The lecture's illustration is a family choosing between steak and potatoes, with a potato blight lifting the price of potatoes from \$1 to \$3. The substitution effect takes the family away from potatoes, but poorer families fill up on cheap potatoes, so the income effect takes them partway back. On net the family still buys fewer potatoes, but fewer by less than the substitution effect alone would suggest.

If the income effect were strong enough to outweigh the substitution effect, a higher price would raise the quantity demanded. That is a **Giffen good**. The lecture is sceptical that any good has ever behaved this way: "at most, there's maybe one or two examples people can find", and even those are controversial. Its advice is to assume that demand curves slope down, while understanding the theoretical possibility because it teaches you how the two effects combine.

> **Key idea: why labor is more interesting than movies**
>
> In consumption, the interesting case (Giffen) needs an inferior good, which is rare. In labor supply, as the next sections show, the income and substitution effects oppose each other *even though leisure is a normal good*. That makes backward-bending labor supply a serious possibility rather than a curiosity.

The review is complete. Chapter 6 develops the decomposition in more detail, including the proof that the substitution effect cannot have the wrong sign; here we need only the table and the imaginary budget line.

## 7.3 Modelling a bad: leisure and the time budget

### The problem

Most people do not enjoy work for its own sake. They work for the pay. So how do we model the choice of how much to work with the tools we already have?

Indifference curves rest on the assumption that more is better. If labor were a "good", we would draw an indifference curve between consumption and labor, but a person who dislikes labor prefers *less* of it, which violates the assumption (Chapter 4). The lecture states the difficulty directly: economists "don't know how to model bads", they know how to model trade-offs between two goods.

### The trick: model the complementary good

The lecture's modelling trick is: **turn the bad into a good by modelling its complement.** The complement of labor is leisure. A day has 24 hours; every hour not spent working is an hour of leisure, which we define broadly as everything that is not paid work. If $n$ is hours of leisure and $h$ is hours of labor, then

$$
h = 24 - n .
$$

The lecture's rule is: model the good, then solve for the bad at the end. We study the consumer's choice between consumption and leisure, find the optimal $n$, and subtract it from 24 to get labor supplied.

This step is purely a change of variables. Any model of $n$ is a model of $h$. We lose nothing, and the rest of consumer theory applies unchanged.

### The price of leisure

Every good has a price in a budget constraint. What is the price of an hour of leisure? The lecture puts the question to the class, and a student gives the answer: **the wage**. An hour on the couch is an hour in which you do not earn $w$. That is the economic idea of **opportunity cost**: the price of something is the value of the best alternative you give up. The lecture adds: when you go home and watch television for an hour, "you have just paid a price", the wage you could have earned instead.

Measure consumption in dollars of goods, so the price of one unit of $c$ is \$1 (the lecture's habit of "make as many things \$1 as you can"). If you work $h$ hours at wage $w$ and have non-labor income $m$, you can spend

$$
c = w h + m = w(24 - n) + m .
$$

Rearranging so that all uses of "full" income appear on one side gives the **time budget constraint**:

$$
c + w\,n = 24\,w + m .
$$

> **Definition (full income).** The number $Y = 24w + m$ is the consumer's **full income**: what she could spend if she worked every hour of the day and spent nothing on leisure.

Read the equation like any budget constraint from Chapter 5. The right side is full income. On the left, consumption costs \$1 per unit and leisure costs $w$ dollars per hour. Intercepts and slope follow at once.

- If $n = 0$ (work all 24 hours), consumption is $c = 24w + m$: the vertical intercept.
- If $n = 24$ (no work at all), consumption is just $c = m$: the right-hand end of the line, which for $m = 0$ lies on the horizontal axis. Leisure cannot exceed 24 hours, so the line stops there.
- Solving for $c$: $c = (24w + m) - w\,n$, so the slope is $-w$. With goods priced at \$1, the slope is the price ratio $-w/1$. Each extra hour of leisure costs $w$ units of consumption.

When $m = 0$ the lecture's Figure 7-3 results: the budget line runs from $(n, c) = (0, 24w)$ to $(24, 0)$. As you move right along the horizontal axis you take more leisure (the good) and, read from the right, less work (the bad). Non-labor income $m > 0$ shifts the whole line up by $m$ without changing its slope.

<!-- visual:f7-1 -->

The figure shows the time budget for one wage. Leisure runs along the horizontal axis from 0 to 24 hours, and the vertical axis shows consumption. Notice three things: the slope is the wage, a higher wage rotates the line steeper around the point $(24, m)$, and hours of work are measured *leftwards* from 24.

> **Worked example 7.2: reading a time budget**
>
> A worker earns $w = 12$ dollars per hour and has no other income ($m = 0$). Full income is $24 \times 12 = 288$ dollars. If she takes $n = 16$ hours of leisure, she works $h = 24 - 16 = 8$ hours and can consume $c = 12 \times 8 = 96$ dollars. Check against the budget constraint: $96 + 12 \times 16 = 96 + 192 = 288$. Each additional hour of leisure costs her 12 dollars of consumption, which is the slope.
>
> Now suppose a family member pays her an allowance of $m = 24$ dollars a day regardless of work. The vertical intercept becomes $288 + 24 = 312$ dollars. At the same 8 hours of work she can now consume $96 + 24 = 120$ dollars, and the budget line has the same slope, $-12$.

### Assumptions to keep in mind

The model makes several simplifications that the lecture accepts: consumption goods all cost \$1 (so $c$ is "real" income), the wage does not depend on how many hours you work, and the worker may choose any number of hours. Real jobs often come in fixed-hour packages (a standard shift, a 40-hour week), so the model describes what a worker would choose with flexible hours, or the tendency of choices over time and across people. The lecture also assumes leisure is a normal good throughout: "we're never going to assume people don't like leisure".

## 7.4 The optimal choice of hours

### The problem and the rule

Given the time budget, what combination of consumption and leisure does the consumer choose? The method is the one from Chapter 5: reach the highest indifference curve the budget allows. At an interior optimum the indifference curve is tangent to the budget line, so the marginal rate of substitution equals the price ratio:

$$
\frac{MU_n}{MU_c} = w .
$$

Here $MU_n$ is the marginal utility of an extra hour of leisure and $MU_c$ the marginal utility of an extra dollar of consumption. The rule says the value of an hour of leisure measured in consumption must equal what the hour costs, the wage.

The supplementary textbook (Rittenberg and Tregarthen) states the same rule as a bang-for-the-buck condition: allocate time so that the marginal utility per dollar of income equals the marginal utility per dollar's worth of leisure, $MU_Y/P_Y = MU_{Le}/W$, where $P_Y = 1$. Its argument captures the *substitution* direction of adjustment. If the wage rises, an hour of leisure now buys more forgone income, so the marginal utility of a dollar's worth of leisure falls; the worker is tempted to give up some leisure until the two sides match again. As she does, the marginal utility of the remaining leisure rises and that of consumption falls, restoring equality. This reasoning holds the worker's real income fixed and so leaves out the income effect: a higher wage also makes her richer, which raises the demand for leisure. Section 7.5 shows that the two forces compete, so the bang-for-the-buck argument alone does not tell us that hours rise.

### Solving for a specific utility function

To get numbers we need a utility function. Take a Cobb–Douglas form with a weight $\alpha$ between 0 and 1:

$$
U(c, n) = c^{\alpha}\, n^{1-\alpha} .
$$

The exponent $\alpha$ measures how much the consumer values consumption relative to leisure. The marginal utilities are

$$
MU_c = \alpha\, c^{\alpha - 1} n^{1-\alpha}, \qquad MU_n = (1-\alpha)\, c^{\alpha} n^{-\alpha} .
$$

Their ratio is

$$
\frac{MU_n}{MU_c} = \frac{(1-\alpha)\, c^{\alpha} n^{-\alpha}}{\alpha\, c^{\alpha-1} n^{1-\alpha}} = \frac{1-\alpha}{\alpha}\cdot\frac{c}{n} .
$$

Set this equal to $w$ to get the tangency condition $c = \dfrac{\alpha}{1-\alpha}\, w\, n$. Substitute into the budget constraint $c + wn = Y$ with $Y = 24w + m$:

$$
\frac{\alpha}{1-\alpha}\, w\, n + w\, n = Y
\quad\Longrightarrow\quad
w\, n \cdot \frac{\alpha + (1 - \alpha)}{1-\alpha} = Y
\quad\Longrightarrow\quad
w\, n = (1-\alpha)\, Y .
$$

So

$$
n^{\ast} = \frac{(1-\alpha)\, Y}{w}, \qquad c^{\ast} = \alpha\, Y, \qquad h^{\ast} = 24 - n^{\ast} = 24\alpha - \frac{(1-\alpha)\, m}{w} .
$$

The last form uses $Y = 24w + m$. The Cobb–Douglas consumer spends the fixed share $\alpha$ of full income on consumption and the share $1 - \alpha$ on leisure, which is "spending" in the sense of forgone wages. For $\alpha = \tfrac12$ the formulas become the ones used throughout the chapter:

$$
n^{\ast} = \frac{24w + m}{2w} = 12 + \frac{m}{2w}, \qquad c^{\ast} = \frac{24w + m}{2}, \qquad h^{\ast} = 12 - \frac{m}{2w} .
$$

Two sanity checks. With $m = 0$, $h^{\ast} = 12$ at every wage, which we will explain in Section 7.5. And the tangency condition says $c^\ast / n^\ast = w$; the formulas give $c^{\ast}/n^{\ast} = \frac{(24w+m)/2}{(24w+m)/(2w)} = w$. ✓.

> **Worked example 7.3: one worker, two wages**
>
> Take $\alpha = \tfrac12$ and non-labor income $m = 24$ dollars per day. At $w = 4$: full income $Y = 96 + 24 = 120$. Then $n^{\ast} = 120/8 = 15$ hours of leisure, $h^{\ast} = 9$ hours of work, and $c^{\ast} = 60$ dollars. Check: earnings $4 \times 9 = 36$ plus $m = 24$ gives 60. ✓ The tangency condition $c^\ast/n^\ast = 60/15 = 4 = w$ ✓.
>
> At $w = 16$: $Y = 384 + 24 = 408$, $n^{\ast} = 408/32 = 12.75$ hours, $h^{\ast} = 11.25$ hours, $c^{\ast} = 204$ dollars. Check: $16 \times 11.25 = 180$, plus 24 is 204. ✓ So a fourfold wage rise raised hours from 9 to 11.25. The next section explains why they rose by only 2.25 hours.

Notice that the whole analysis is done in terms of leisure, and labor appears only in the last line. That is the modelling trick at work.

### What the model leaves out

The optimum above is an *interior* solution: both $c$ and $n$ are positive and $h \geq 0$. If the formula returns $h^{\ast} < 0$ (for example, with a large $m$ and a small $w$), the worker would like to "work negative hours", which is impossible. The true choice is then the corner $h = 0$, and the worker does not participate in the labor market. Section 7.6 uses this to define the reservation wage.

## 7.5 Income and substitution effects of a wage change

### The decomposition in the labor-leisure diagram

Now raise the wage from $w_0$ to $w_1$. The price of leisure has gone up, so the budget line rotates upward and becomes steeper around its right-hand end. The lecture's Figure 7-4 draws the three points:

- $A$, the old optimum, with leisure $N_1$;
- $B$, the optimum on the imaginary budget line $BC^\ast$ (parallel to the new budget line, tangent to the old indifference curve), with leisure $N_2$;
- $C$, the new optimum on the true new budget line, with leisure $N_3$.

The move from $A$ to $B$ is the substitution effect. Leisure has become dearer relative to consumption, so the consumer takes less of it: $N_2 < N_1$. The lecture calls this "a very large reduction in leisure". The move from $B$ to $C$ is the income effect. The higher wage makes the worker richer, and **leisure is a normal good**, so a richer worker buys *more* of it: $N_3 > N_2$.

The total change in leisure is the sum of a negative substitution effect and a positive income effect. Its sign is not determined by theory. Since labor is $24 - n$, the signs flip when we translate into hours (Table 7.2).

| Wage rises | Substitution effect | Income effect | Total effect |
|---|---|---|---|
| Leisure | negative | positive | ambiguous |
| Labor | positive | negative | ambiguous |

This is the lecture's second table. Unlike the first table, it does not need the good to be inferior. With leisure normal, the opposition between the two effects is built into the problem. A worker who thinks "higher wage, so work more" is thinking only about the substitution effect.

Figure 7-4 in the lecture is a case in which the income effect does *not* dominate: leisure falls from $N_1$ to $N_3$, hours of work rise. Figure 7-5 is a case in which it does: $N_3 > N_1$, so the worker works *less* after a raise. Section 7.6 returns to why this can happen without anything strange in the preferences.

### Computing the effects

For the Cobb–Douglas utility of Section 7.4 we can compute the compensated bundle exactly. With non-labor income suitably adjusted to hold utility at its old level $u_0$, the tangency condition $c = \frac{\alpha}{1-\alpha} w\, n$ still holds at the *new* wage $w$. Substitute it into $u_0 = c^{\alpha} n^{1-\alpha}$:

$$
u_0 = \left(\frac{\alpha\, w}{1-\alpha}\right)^{\alpha} n^{\alpha}\, n^{1-\alpha} = \left(\frac{\alpha\, w}{1-\alpha}\right)^{\alpha} n
\quad\Longrightarrow\quad
n_c(w) = u_0 \left(\frac{\alpha\, w}{1-\alpha}\right)^{-\alpha} .
$$

Dividing the value at $w_1$ by the value at $w_0$ (where $n_c(w_0) = n_0$, the original choice),

$$
n_c(w_1) = n_0 \left(\frac{w_0}{w_1}\right)^{\alpha} .
$$

Because $\alpha > 0$ and $w_1 > w_0$, the factor is below 1: the compensated leisure is *lower*. That is the substitution effect, and the formula confirms that its sign is never in doubt.

> **Worked example 7.4: decomposing a quadrupled wage**
>
> Continue Worked example 7.3: $\alpha = \tfrac12$, $m = 24$, wage from $w_0 = 4$ to $w_1 = 16$. The original choice was $n_0 = 15$, $c_0 = 60$, $h_0 = 9$ and the utility is $u_0 = \sqrt{60 \times 15} = 30$.
>
> **Substitution effect.** $n_c = 15\sqrt{4/16} = 15/2 = 7.5$ hours of leisure. Check by finding the compensated bundle directly: at $w = 16$, tangency says $c = 16\,n$, and $\sqrt{16n \cdot n} = 4n = 30$ gives $n = 7.5$, $c = 120$. Utility $\sqrt{120 \times 7.5} = \sqrt{900} = 30$ ✓. Leisure falls by $15 - 7.5 = 7.5$ hours, so hours of work *rise* by 7.5.
>
> **Income effect.** Full income at the new wage that would just hold utility at 30 is $c + 16n = 120 + 120 = 240$ dollars (this is $24 \times 16 + m_c$ with a compensated $m_c = -144$, a lump-sum *tax* of 144 dollars). The worker actually has full income 408 dollars, 168 dollars more than the compensated 240. With that extra purchasing power she buys leisure back: from $n_c = 7.5$ to the actual $n_1 = 408/32 = 12.75$, an increase of 5.25 hours, so hours of work *fall* by 5.25.
>
> **Total effect.** Leisure moves from 15 to 12.75, a change of $-2.25$ hours; labor from 9 to 11.25, a change of $+2.25$. In terms of labor: $+7.5 - 5.25 = +2.25$. ✓ The substitution effect wins, but the income effect cancels most of it: 70% of the substitution effect's 7.5 hours is given back.

### A special case where they cancel exactly

If $m = 0$ then $h^{\ast} = 24\alpha$ at every wage. The income effect cancels the substitution effect exactly, so the labor supply curve is vertical. Take $\alpha = \tfrac12$, $w_0 = 5$, $w_1 = 10$. The choice is 12 hours of leisure and 12 of labor at both wages. But the pieces are not zero: $n_c = 12\sqrt{5/10} \approx 8.485$, so the substitution effect is $+3.515$ hours of work and the income effect is $-3.515$ hours. Do not confuse "no change in hours" with "no effect". Two strong forces can cancel.

### The income effect depends on how much you work

Why is the income effect so large for the worker in Example 7.4? The lecture gives a useful shorthand. The income effect is "how much richer you feel if your wage goes up", and that depends on how much you were earning at the start. A person working zero hours does not feel richer when the wage rises, because she has no wage income to multiply. The more hours she works, the bigger the shock. So the lecture writes the income effect of a wage change as roughly

$$
\text{income effect} \approx h \times \frac{\partial h}{\partial m} ,
$$

"hours you work times how your hours change with your income" (the lecture writes $h \cdot dh/dy$). The lecture says proving this takes "complicated algebra" and does not do it. Here is a short derivation in our notation.

> **Theorem 7.1 (the Slutsky equation for labor supply).** Let $U(c, n)$ be differentiable with $U_c > 0$, and suppose the optimum is interior (so $0 < h < 24$) and the hours function $h(w, m)$ is differentiable. Let $h^c(w)$ be hours supplied along the *compensated* labor supply curve, which holds utility fixed at its value at $(w_0, m_0)$. Then at $(w_0, m_0)$ we have $\partial h/\partial w = \partial h^c/\partial w + h\,\partial h/\partial m$. The first term is the substitution effect (it is $\geq 0$, by the Chapter 6 result that a compensated price change never moves quantity the wrong way; recall $h = 24 - n$) and the second is the income effect (negative if leisure is normal, because then $\partial h / \partial m < 0$).

**Proof.** The idea: find how much non-labor income must be taken away, per unit of wage increase, to keep utility fixed.

*Step 1 (the value of the optimum).* Let $V(w, m)$ be the highest utility available. Substitute the budget constraint $c = w(24 - n) + m$ into $U$, so that $V(w, m) = \max_n U\bigl(w(24 - n) + m,\ n\bigr)$. When a parameter changes, the maximum changes at the rate at which the objective changes *holding the choice $n$ fixed*, because the small adjustment of $n$ has zero first-order effect at an optimum (the envelope theorem). Holding $n$ fixed, $c$ changes by $(24 - n)\,dw + dm = h\,dw + dm$. Hence
$$
\frac{\partial V}{\partial w} = U_c\, h, \qquad \frac{\partial V}{\partial m} = U_c .
$$

*Step 2 (the compensating income).* Let $m^c(w)$ be the non-labor income that keeps utility at its old level: $V\bigl(w, m^c(w)\bigr) = V(w_0, m_0)$, with $m^c(w_0) = m_0$. Differentiate both sides with respect to $w$: $\partial V/\partial w + (\partial V/\partial m)\,m^{c\prime}(w) = 0$. At $w_0$ this gives
$$
m^{c\prime}(w_0) = -\frac{U_c\,h}{U_c} = -h .
$$
In words: a small wage rise adds $h\,\Delta w$ to her earnings, and taking exactly that amount away as a lump sum leaves her utility unchanged to first order.

*Step 3 (chain rule).* The compensated curve is $h^c(w) = h\bigl(w,\ m^c(w)\bigr)$, so
$$
\frac{\partial h^c}{\partial w} = \frac{\partial h}{\partial w} + \frac{\partial h}{\partial m}\cdot m^{c\prime}(w_0) = \frac{\partial h}{\partial w} - h\,\frac{\partial h}{\partial m} .
$$

Rearranging gives $\partial h/\partial w = \partial h^c/\partial w + h\,\partial h/\partial m$. ∎

**Numerical check.** For $\alpha = \tfrac12$ we have $h(w, m) = 12 - m/(2w)$. At $w = 4$, $m = 24$ the worker works $h = 9$ hours. Then $\partial h/\partial w = m/(2w^2) = 24/32 = 0.75$ and $\partial h/\partial m = -1/(2w) = -1/8$, so the income effect is $9 \times (-1/8) = -1.125$. The compensated slope must therefore be $0.75 + 1.125 = 1.875$. Independent check: the compensated *leisure* is $n_c(w) = 15\sqrt{4/w} = 30\,w^{-1/2}$, with slope $-15\,w^{-3/2} = -15/8 = -1.875$ at $w = 4$, so $h^c$ has slope $+1.875$. ✓

The theorem explains the lecture's historical argument in Section 7.7: a group whose members work few hours (so $h$ is small) has little income effect, whatever their taste for leisure.

### Experiment: pull the two effects apart

<!-- visual:i7-1 -->

In the interactive, you set the weight $\alpha$ on consumption, the non-labor income $m$, and the old and new wages. The graph shows the old and new budget lines, the imaginary line $BC^\ast$, and the three points $A$, $B$, $C$. The readouts give the three leisure levels and the decomposition of the change in labor. Try $m = 0$ and watch the substitution and income effects become equal and opposite. Then raise $m$ and see which effect dominates. Notice that with $m \geq 0$ this utility never makes the worker work *less* after a raise, because Cobb–Douglas preferences cannot make the income effect win; the next section shows which preferences can.

## 7.6 From the optimal choice to the labor supply curve

### Deriving the curve

A supply curve plots, against the price, the quantity chosen at each price. For labor the "price" is the wage. We trace the optimal hours as the wage varies, exactly as we traced demand in Chapter 6.

The lecture's Figure 7-6 shows the construction. A worker initially takes 16 hours of leisure at wage $W_1$, so she works 8 hours. When the wage rises to $W_2$ she takes 12 hours of leisure and works 12. Plotting wage against leisure gives two points on a *downward-sloping demand curve for leisure*: ordinary demand, because the price of leisure rose and quantity fell. But, in the lecture's words, "nobody cares about the demand for leisure curve. We care about the supply of labor curve." Subtract each leisure quantity from 24: 16 becomes 8 and 12 becomes 12. The same two points, replotted against hours of labor, give an upward-sloping curve.

<!-- visual:f7-2 -->

In the figure, the left panel shows the downward-sloping demand for leisure through the two points. The right panel shows the supply of labor through the mirrored points. Notice that the second panel is the first one reflected: the quantity axis is replaced by $24 - n$. As long as the substitution effect dominates, a rising wage reduces leisure and raises labor, so supply slopes upward.

### When supply bends backward

But, the lecture points out, if the income effect dominates the substitution effect, you could get a downward-sloping supply curve. This is a **backward-bending labor supply curve**: over some range, a higher wage reduces the hours supplied. Unlike a Giffen good, this needs nothing exotic. Leisure only has to be normal, and the income effect has to be strong.

The lecture's intuition is the **target income** worker. Suppose you have a fixed budget you want to meet each week: rent, food, a few extras. You do not save. If the wage doubles, you can meet the same budget with half the hours. Rather than take the extra money, you take the extra time. A worker like this has hours $h = T/w$, where $T$ is the target income. The lecture stresses that "that's not necessarily the truth", just a plausible case.

> **Worked example 7.5: a target-income worker**
>
> A worker wants \$120 a day and no more, so $h = 120/w$. At $w = 10$ she works 12 hours; at $w = 15$, 8 hours; at $w = 20$, 6 hours. Her leisure is $24 - h$: 12, 16 and 18 hours. Doubling the wage from 10 to 20 halves her hours. The wage elasticity of her labor supply is exactly $-1$ at every wage: $\frac{dh}{dw}\cdot\frac{w}{h} = \left(-\frac{120}{w^2}\right)\cdot\frac{w}{120/w} = -1$.
>
> The rule only makes sense while $h \leq 24$, i.e., for $w \geq 5$. At lower wages she cannot reach her target and works the full day. (This preference also violates the non-satiation assumption of Chapter 4, since she gets no extra pleasure from consumption beyond the target, so it is a convenient description of behaviour rather than a Cobb–Douglas-type utility function.)

A second route to a backward bend is a *subsistence* need: a minimum level $s$ of consumption that must be met before extra consumption yields much utility.

### A family of examples (author-created extension)

> **Beyond the course.** The following extension is the author's, not the lecture's. It uses the same Cobb–Douglas machinery to produce all three shapes from one formula.

Let utility be $U = (c - s)^{\alpha} n^{1-\alpha}$, defined for $c > s$. The number $s \geq 0$ is subsistence consumption. Repeat the derivation of Section 7.4 with $c - s$ in place of $c$: the budget constraint is $(c - s) + w\,n = 24w + m - s$, so the optimum is

$$
n^{\ast} = \frac{(1-\alpha)\,(24w + m - s)}{w}, \qquad h^{\ast} = 24\alpha - \frac{(1-\alpha)(m - s)}{w}
\qquad (\text{when this is between } 0 \text{ and } 24).
$$

Set $\alpha = \tfrac12$ and let $N = m - s$ be the **net unearned income** (non-labor income minus subsistence need). Then $h^{\ast} = 12 - N/(2w)$ and the sign of $N$ gives the shape:

- $N > 0$: hours *rise* with the wage. A worker with plenty of unearned income works little at low wages and more as the wage rises. There is a **reservation wage** $w_R = N/24$ below which she supplies no labor at all (hours would be negative, so she is at the corner $h = 0$). This is the lecture's woman "not working at all at \$8 an hour", for whom a raise to \$12 brings no income effect and starts her working.
- $N = 0$: hours are constant at 12, a vertical supply curve.
- $N < 0$: hours *fall* as the wage rises: $h^{\ast} = 12 + |N|/(2w)$. The worker needs to earn her subsistence, and the higher the wage, the fewer hours that takes. This is a backward-bending curve (we need $24w + m > s$ so that subsistence is affordable with some leisure left; this is exactly the condition $h^{\ast} < 24$).

> **Worked example 7.6: three workers**
>
> With $\alpha = \tfrac12$:
>
> - Worker U (unearned income): $m = 60$, $s = 0$, so $N = 60$ and $h^{\ast} = 12 - 30/w$. The reservation wage is $60/24 = 2.5$. At $w = 3$: $h = 2$; at $w = 5$: 6; at $w = 10$: 9; at $w = 20$: 10.5. The curve rises and flattens towards 12. At $w = 2$ the formula gives $12 - 15 = -3 < 0$, so she does not work.
> - Worker V (vertical): $m = s = 0$. Hours are 12 at every wage.
> - Worker S (subsistence): $m = 0$, $s = 96$, so $N = -96$ and $h^{\ast} = 12 + 48/w$. Subsistence is affordable with some leisure left only for $w > 4$ (at $w = 4$ she must work all 24 hours just to earn the 96 dollars, leaving $c - s = 0$ and zero utility). At $w = 6$: $h = 20$; at $w = 8$: 18; at $w = 12$: 16; at $w = 24$: 14.
>
> For worker S, the check at $w = 8$: $h = 18$, so $n = 6$ and $c = 8 \times 18 = 144$. The bundle gives $(c - s)/n = 48/6 = 8 = w \cdot \frac{\alpha}{1 - \alpha}$ ✓ (tangency: $c - s = \frac{\alpha}{1-\alpha} w\, n$ with $\alpha = \frac12$).

<!-- visual:i7-2 -->

The second interactive draws the labor supply curve $h^{\ast}(w)$ from these formulas. Move the net unearned income $N$ from positive to negative and watch the curve turn from upward-sloping through vertical to backward-sloping. Notice the reservation wage on the left for $N > 0$, and notice that the curve is never a hump: with this utility family the shape does not change as the wage rises. To get the hump the textbook describes, preferences must be such that the income effect gets stronger relative to the substitution effect as hours and income grow.

### The hump: substitution first, income later

The supplementary textbook (Rittenberg and Tregarthen) describes the shape of an individual labor supply curve with an example. A janitor, Meredith Wilson, earns \$10 an hour and works 42 hours a week. When her wage rises to \$15 she works 48 hours: the substitution effect dominates. The textbook's reasoning: when little labor is supplied, the marginal utility of leisure is low, "it takes only a small increase in wages to induce" more work, and because few hours are worked the income effect is small. Between \$15 and \$20 the two effects cancel and the curve is vertical. Above about \$20 the income effect becomes stronger and the curve bends backward.

<!-- visual:f7-3 -->

The figure shows these three regimes. The vertical section is the *borderline*: a point where the income effect exactly cancels the substitution effect. The textbook adds a caution that matters for the labor *market*: even if individuals have backward-bending curves, the supply of labor to a particular occupation or industry slopes upward, because workers can move from low-wage to high-wage employment. Backward bends concern the choice of total hours, not the choice of job.

### Elasticity of labor supply

The lecture says that the main focus of labor economics is "understanding the elasticity of labor supply, and is it positive or negative, and how big it is". Recall from Chapter 3 that an elasticity measures the percentage response of quantity to a one percent change in price. For hours supplied,

$$
\varepsilon = \frac{dh}{dw}\cdot\frac{w}{h} .
$$

A positive $\varepsilon$ means an upward-sloping curve, and a vertical one has $\varepsilon = 0$.

> **Worked example 7.7: the elasticity of worker U**
>
> For $h = 12 - m/(2w)$ we have $dh/dw = m/(2w^2)$, so $\varepsilon = \dfrac{m}{2w\,h}$. Since $m/(2w) = 12 - h$, this simplifies to $\varepsilon = (12 - h)/h$. With $m = 60$: at $w = 3$, $h = 2$ and $\varepsilon = 10/2 = 5$; at $w = 5$, $h = 6$ and $\varepsilon = 1$; at $w = 10$, $h = 9$ and $\varepsilon = 1/3$; at $w = 20$, $h = 10.5$ and $\varepsilon = 1.5/10.5 = 1/7$. The elasticity falls as the wage rises: workers near the margin of participation are very responsive, and workers already near their ceiling of 12 hours are not.
>
> Check by a finite change: at $w = 10$ a 1% wage rise to 10.1 gives $h = 12 - 30/10.1 = 9.0297$, up $0.33\%$ from 9, matching $\varepsilon = 1/3$.

The pattern in this example is consistent with the theorem of Section 7.5: for this utility, $\partial h/\partial m = -1/(2w)$, so the income effect $h\,\partial h/\partial m$ is large relative to the substitution effect when hours are already high, and the elasticity is small there.

## 7.7 What do real labor supply curves look like?

Theory says the slope of labor supply depends on which effect wins, and so is an empirical question. The lecture spends its second half on the evidence and uses it to show the theory in action.

### Men and women, a generation earlier

The lecturer looks back about forty years and compares married men with married women, a period when nearly all men worked and fewer than half of married women did. He asks two questions about the *sizes* of the effects.

**Which group has the larger substitution effect?** The substitution effect depends on what you can substitute *to*. If a man's wage falls, what does he do instead of working? In that period, in the lecturer's telling, nothing much: "your friends are all at work", and child care was not a man's job. A married woman had real alternatives: child rearing, social life, other unpaid work. "The substitution effect will be larger the more things there are you can substitute to." The sign is certain in both groups, since the substitution effect cannot be negative for labor; but its size is small for men and large for women.

**Which group has the larger income effect?** By the shorthand of Section 7.5, the income effect scales with the hours you already work. A man working full time feels a wage change strongly. A woman who is not working at all feels no income effect. So the income effect is large for men and small for women.

Putting the two together:

- *Women*: big substitution effect, small income effect, so the labor supply curve slopes up, much like the lecture's Figure 7-4. A woman not working at \$8 an hour and offered \$12 says: "I wasn't working at all, so there's no income effect, but now I'm going to go to work."
- *Men*: small substitution effect and a larger income effect. The two roughly offset, so labor supply is nearly vertical, and possibly bends backward, like Figure 7-5.

The lecturer reports that the data agree with this: male labor supply was "virtually vertical and maybe backward-bending" (he notes there is some controversy, with some estimates bending backward and some not), while the estimated elasticity for women was around 1, meaning that each 1% change in the wage led to about 1% more labor supply, against roughly 0 for men. He calls this "a wonderful chance to see the power of some pretty simplistic theory."

### Convergence

What has happened since? Women work more now, so their initial $h$ is larger and their income effect has grown. The outside options have also changed with social norms, so their substitution effect has shrunk. For men the opposite: it is more normal for men to take on child care, so their substitution effect has grown, and since they work somewhat fewer hours, their income effect has shrunk. The lecturer's rough numbers: women's elasticity fell from about 1 to about one half, and men's rose from about 0 to about 0.1. He emphasises that the convergence is mostly women's elasticity falling, not men's rising much.

An elasticity of one half has a concrete meaning. A worker who works 40 hours a week and receives a 10% raise, if her elasticity is 0.5, raises her hours by $0.5 \times 10\% = 5\%$, i.e. to 42 hours.

The lecturer also raises a social question: household consumption has risen, but leisure per family has fallen, and survey data show a reported decline in happiness among married women over the period. He leaves the question of whether this is a good outcome open. Economics can describe the trade-off, but not rank it without a value judgment.

### Do more workers cause more unemployment?

A student asks whether women entering the labor force would raise unemployment. The lecturer calls the underlying idea the **lump of labour** view: there is a fixed box of jobs, so more workers means more unemployment. He argues for the alternative view that the economy is dynamic. Workers earn and spend, and their spending creates jobs. He says existing evidence is that "labor supply shocks do not cause unemployment increases". (This is the lecturer's summary of a literature he works on; we do not review it here.)

### How can we measure the slope of labor supply?

The tempting method is to compare people with high wages with people with low wages. If high-wage people work more, supply slopes up. The lecture explains the flaw: people who earn more may be more talented or more driven, and so work more *and* earn more. We would document a correlation, not the causal effect of the wage on hours. The cleanest remedy is an experiment: take people who are alike, give them different wages at random, and see how their hours differ.

The lecture says that in the 1970s the US ran such an experiment, the **negative income tax experiment**, assigning different effective wages through different tax treatment, and that this gave "very convincing evidence". An experiment like this is expensive and raises ethical issues, so today economists use **natural experiments**. When a government changes the tax rate in one state and not another, two similar people in different states are, in effect, randomly assigned different wages. Comparing how their hours change gives "very, very similar answers" to a true experiment, the lecturer says.

> **Key idea: correlation is not the slope of a supply curve**
>
> A supply curve answers "what would *this* person do if her wage changed?" Comparing different people with different wages answers a different question. Experiments and natural experiments create wage differences that are unrelated to the person's character.

## 7.8 Taxes and transfers: labor supply as a policy tool

The labor-leisure model is the standard way to analyse a tax-and-transfer system, because taxes change the wage the worker takes home, and transfers change her non-labor income. The lecture's treatment appears in its discussion of redistribution, using the same diagram.

### A budget set with a tax and a guarantee

Measure time in hours per year. The lecture's worker has 2,000 hours, earns a wage of \$20, and so has full income \$40,000. Introduce two policies:

1. A 20% tax on earnings above \$20,000, so the take-home wage on the "top" part of earnings is \$16.
2. A guarantee: anyone whose income would be below \$10,000 receives enough to bring consumption up to \$10,000.

The budget constraint for consumption $c$ as a function of hours worked $h$ then has three pieces:

$$
c(h) =
\begin{cases}
10{,}000 & 0 \leq h \leq 500,\\
20\,h & 500 \leq h \leq 1000,\\
20{,}000 + 16\,(h - 1000) & 1000 \leq h \leq 2000.
\end{cases}
$$

The first piece is flat: the guarantee makes the first 500 hours of work earn nothing extra. The third piece has slope 16 rather than 20: the tax reduces the price of leisure above the \$20,000 mark. At $h = 2000$ consumption is \$36,000, not \$40,000.

<!-- visual:f7-4 -->

The figure shows the two budget sets. Leisure is on the horizontal axis (so hours worked decrease to the right), and the transfer produces a plateau from 1,500 hours of leisure onwards. Notice the kink at \$20,000 where the slope changes.

### Effect of the tax part

The tax lowers the price of leisure above the kink: an hour of leisure now costs \$16 of consumption instead of \$20. Theory says this has the usual two effects. Because the price of leisure falls, the substitution effect raises leisure; because the worker is poorer, the income effect (leisure normal) lowers it. The effect on hours is ambiguous in general. The lecturer's drawing assumes substitution dominates, so high earners work less. (A student points out that his first diagram placed the high earner's new point on the wrong side of the old one, and he corrects it in class. The lesson is to track the direction carefully: if income effects dominated, the taxed worker would work *more*.)

> **Worked example 7.8: a high earner under the tax**
>
> Preferences $U = c^{2/3} n^{1/3}$ over consumption and leisure ($n = 2000 - h$ hours per year), with no non-labor income. Without policy: the consumer spends 2/3 of full income \$40,000 on consumption and 1/3 on leisure, which costs \$20 per hour. So $c = 26{,}667$, $n = (1/3)(40{,}000)/20 = 666.7$ and $h = 1{,}333.3$ hours.
>
> With the tax, the third piece of the budget line is $c = 20{,}000 + 16(1000 - n) = 36{,}000 - 16\,n$, that is $c + 16\,n = 36{,}000$ (a line with an "effective full income" of \$36,000 and price of leisure \$16). The Cobb–Douglas solution is $n = (1/3)(36{,}000)/16 = 750$ and $c = (2/3)(36{,}000) = 24{,}000$. Is this on the third piece? It needs $h = 1250 \geq 1000$, i.e. $n = 750 \leq 1000$ ✓. So she works 1,250 hours instead of 1,333.3, a fall of 83.3 hours (6.25%), and consumes \$24,000 instead of \$26,667.
>
> The tax is a mixture of the two effects. Check the direction using the theory: the price of leisure fell by 20%, which would push hours down; the loss of \$4,000 in full income would push hours up. For this Cobb–Douglas worker, the substitution effect is bigger and net hours fall.

### Effect of the guarantee

A worker far from the kink sees the guarantee as a change in her opportunities with a "free money" feature. The guarantee eliminates the reward for working the first 500 hours, because the first \$10,000 of income is received regardless.

> **Worked example 7.9: a low earner and the guarantee**
>
> Preferences $U = c^{0.2} n^{0.8}$. Without policy, the worker spends 80% of full income \$40,000 on leisure: $n = 0.8 \times 40{,}000/20 = 1{,}600$ hours, so $h = 400$ and $c = 8{,}000$. Utility is $8000^{0.2} \times 1600^{0.8}$.
>
> With the guarantee, the point $h = 0$, $c = 10{,}000$, $n = 2{,}000$ is available. Compare: consumption is 1.25 times higher (10,000/8,000) and leisure is 1.25 times higher (2,000/1,600). Utility is multiplied by $1.25^{0.2} \times 1.25^{0.8} = 1.25$. The worker is better off by 25% in utility terms. No point with $h > 0$ does better: on the flat piece ($0 < h \leq 500$) consumption is the same as at $h = 0$ but leisure is lower; for $h \geq 500$ the budget line lies on or below the old line $c = 20h$, and every point on the old line gives at most the old optimum's utility, which is less than the utility at the new point. So she stops working altogether.

This is the lecture's "no-brainer" for the worker at the bottom. A third worker, between the two, may or may not take the guarantee depending on where her indifference curve passes relative to the plateau. The lecturer's point is that the transfer may reduce labor supply in two ways: through the taxed workers and through the guaranteed workers.

### The equity-efficiency trade-off

If both policies shrink labor supply, the quantity of labor traded falls below its competitive level, and the lecturer draws a deadweight-loss triangle: trades that would have made both sides better off do not happen. He calls it the **leak in the bucket**: redistribution loses some resources as it moves them from rich to poor. Whether it is worth it depends on how big the leak is relative to the gain to those who receive the transfer, a question for the later chapter on equity, efficiency and redistribution.

> **Beyond the course.** Real tax-and-transfer systems are more varied than this stylised example. The US Earned Income Tax Credit, for instance, pays a subsidy that *grows* with earnings over some range, which makes working more rewarding for a low earner rather than less. Using the labor-leisure diagram, that adds a section of budget line that is *steeper* than the wage line: it raises the price of leisure for people in that range. This shows that the model does not say "transfers always reduce work"; the answer depends on the design of the budget line.

### Opportunity cost can be nearly zero: the Netherlands example

The lecturer's cleanest illustration of "wage = price of leisure" is a retirement rule. In the Netherlands at age 55 the state replaces 90% of wages for people who retire. The opportunity cost of working is what you give up by not staying at home, so the *net wage* of working is the difference between the wage and the benefit.

> **Worked example 7.10: the net wage of working**
>
> A worker earns \$20 per hour. Staying at home pays 90% of that: \$18. Working for the full wage gives \$20, so the net gain is \$2 per hour: the price of leisure has collapsed from \$20 to \$2. Now add the payroll tax of about 40% that workers pay but retirees do not. Working yields $20 \times (1 - 0.40) = 12$ dollars after tax, against \$18 for staying home, so working *loses* \$6 per hour, which is 30% of the wage. The lecturer concludes that "no one works on the books after 55 in the Netherlands".
>
> The Social Security system in the US, by contrast, offers a roughly fair trade-off at age 62: delaying retirement by a year costs one year of benefits but raises each later year's payment by 6.7%, a roughly fair deal given life expectancy, in the lecturer's words. So the price of leisure stays close to the wage and people are not paid to leave.

The lesson is to read the policy as a *change in the budget line*, then ask which effects apply.

## 7.9 Child labor and the rice export quota

### The problem

Lecture 8 closes consumer theory with a policy debate. In developing countries, children are pulled out of school to work; they do not develop skills that command high wages later, and "the cycle of impoverishment continues". Education is "the key to getting out of poverty", and you cannot get education while working. A natural worry follows: **free trade lets a poor country sell more goods abroad, so its children may have to work harder to make them.** Is that so?

The lecturer's answer is that the effect is *ambiguous*, and income and substitution effects explain why.

### Step 1: the rice export quota

The lecture uses a study of Vietnam by two Dartmouth professors. Before 1989 the government in effect forbade rice farmers to sell abroad. By 1997 the quota had been removed. The lecture's Figure 8-1 shows the market for rice with three curves: the supply of Vietnamese rice $S_V$, the demand by Vietnamese buyers $D_V$, and the demand for Vietnamese rice on the world market $D_W$, which lies to the right of $D_V$. With the quota, the market clears at the quantity $Q_V$ and price $P_V$ where $S_V$ meets $D_V$. Without the quota, the market clears at $Q_W$ and $P_W$ where $S_V$ meets $D_W$, with a larger quantity and a **higher price**. A larger market means that farmers sell more at a higher price.

> **Worked example 7.11: a linear rice market (author-created numbers)**
>
> Let quantity be in million tonnes and price in dollars per tonne. Supply: $P = 100 + 10Q$. Vietnamese demand: $P = 300 - 20Q$. World-plus-domestic demand for Vietnamese rice: $P = 400 - 20Q$.
>
> **With the quota.** $100 + 10Q = 300 - 20Q$ gives $Q_V = 20/3 \approx 6.67$ and $P_V = 500/3 \approx 166.7$. Farmers' revenue is $P_V Q_V \approx 1{,}111$ million dollars.
>
> **Without it.** $100 + 10Q = 400 - 20Q$ gives $Q_W = 10$ and $P_W = 200$. Revenue is 2,000 million dollars. Producer surplus (the area between the price and the supply curve) rises from $\tfrac12 \times \tfrac{20}{3} \times \tfrac{200}{3} \approx 222$ to $\tfrac12 \times 10 \times 100 = 500$ million dollars.
>
> The price rise from 166.7 to 200 is the "lottery win" of the lecture: the same farms now sell each tonne for 20% more. Whether farmers become richer *per family* depends on how the gain is spread, but on average they are better off.

The quantity and price rise only where the market actually becomes bigger. The lecture notes that some regions, near borders, where exporting is easy, saw a "big price increase", while internal regions, where transport to the coast is very costly, saw almost nothing change. This variation is the key to the empirical test below.

### Step 2: the market for child labor

Now look at the market for child labor in the lecture's Figure 8-2. The supply curve $S_1$ slopes upward: the higher the child wage, the more children work. The demand $D_1$ slopes downward. The equilibrium is $L_1$ children working at a wage $W_1$. The lecture stresses a point of interpretation: **a child who is not working is in school**, not idle. So moving along the supply curve means moving children between work and schooling.

Free trade raises the demand for rice, hence the demand for the labor that produces it, so demand shifts out to $D_2$. If nothing else changed, equilibrium would move along $S_1$ to a higher quantity and wage: more child labor. "That's the argument for why free trade is bad for child labor."

But the argument misses an **income effect on the supply side**. The farm families are now richer. The lecture asks us to think about their utility function: they do not want their children to work, and they know education helps the children. "What would happen if they won the lottery?" They would tell the children they don't have to work any more. The higher world price of rice is "like them winning the lottery". Schooling is a normal good, so richer families buy more of it, which means *less* child labor at each child wage. In the diagram, supply shifts **inward** (to the left).

The net effect on child labor depends on the size of the two shifts.

> **Worked example 7.12: three outcomes (author-created numbers)**
>
> Let $L$ be thousands of children working and $w$ the child wage. Original supply: $w = 2 + L$. Original demand: $w = 14 - L$. Equilibrium: $2 + L = 14 - L$, so $L_1 = 6$ and $w_1 = 8$.
>
> Free trade shifts demand to $w = 20 - L$.
>
> - *No supply shift:* $2 + L = 20 - L$ gives $L = 9$, $w = 11$. Child labor *rises* by 3.
> - *Small supply shift* to $w = 5 + L$: $5 + L = 20 - L$ gives $L_2 = 7.5$, $w = 12.5$. Child labor still rises, from 6 to 7.5, though by less than 3.
> - *Large supply shift* to $w = 12 + L$: $12 + L = 20 - L$ gives $L_3 = 4$, $w = 16$. Child labor *falls* from 6 to 4, even though the demand for it rose, as the lecture describes.
>
> In every case the wage paid to children rises, which is a substitution effect pulling children *into* work. What differs is how strongly families' higher incomes pull them out.

<!-- visual:f7-5 -->

The figure draws Worked example 7.12. Demand shifts out from $D_1$ to $D_2$, and three possible new supply curves show the three outcomes. Notice that the wage rises in all three, and only the position of the new supply curve decides whether the quantity of child labor rises or falls.

A student in the lecture objects: if the children work less, how can the family keep up the higher rice output? The lecturer's reply is that the price has gone up, so families need not produce much more to be richer. In the diagram, the quantity of rice only needs to rise somewhat for farm income to rise.

### Step 3: a household model (beyond the course)

> **Beyond the course.** The lecture argues in words and diagrams. Here is a small household model, built with the same tools, that shows exactly when the income effect wins. It is the author's illustration, not the lecture's.

A family decides what fraction $\ell$ of a child's time to put to work, with $0 \leq \ell \leq 1$ (the remaining $1 - \ell$ is schooling). The child earns a wage $w_c$ per unit of time, and the household has other income $m$. Consumption is $c = m + w_c\,\ell$. Take utility $U = \ln c + \beta \ln(1 - \ell)$, where $\beta > 0$ measures how much the parents value schooling. This is the labor-leisure model with the child's time as "leisure", and the *price of schooling* is the child wage $w_c$, its opportunity cost.

At an interior optimum, setting the derivative with respect to $\ell$ to zero gives $\dfrac{w_c}{m + w_c \ell} = \dfrac{\beta}{1 - \ell}$. Multiply out: $w_c(1 - \ell) = \beta\,(m + w_c \ell)$, so

$$
\ell^{\ast} = \frac{w_c - \beta\, m}{(1 + \beta)\, w_c} \qquad (\text{and } \ell^{\ast} = 0 \text{ if } \beta m \geq w_c).
$$

Two comparative statics follow. $\partial \ell^{\ast}/\partial m = -\beta/\bigl((1+\beta)w_c\bigr) < 0$: richer families send children to work *less* (the income effect). And $\partial \ell^{\ast}/\partial w_c = \beta m/\bigl((1+\beta)w_c^2\bigr) > 0$: a higher child wage raises child labor (the substitution effect dominates in this model whenever $m > 0$).

> **Worked example 7.13: the trade shock in the household model**
>
> Take $\beta = 1$. Before trade: $w_c = 2$, $m = 1$, so $\ell^{\ast} = (2 - 1)/(2 \times 2) = 0.25$ (a quarter of the child's time).
>
> After the trade shock the child wage rises to $w_c = 3$, and the household's other income (the gain from the higher rice price) rises to $m'$.
>
> - If $m' = 2$ (a large gain): $\ell^{\ast} = (3 - 2)/(2 \times 3) = 1/6 \approx 0.167$. Child labor falls.
> - If $m' = 1.2$ (a small gain): $\ell^{\ast} = (3 - 1.2)/6 = 0.30$. Child labor rises.
> - The break-even income gain solves $(3 - m')/6 = 0.25$, so $m' = 1.5$. If the trade shock raises $m$ by more than 50% (from 1 to above 1.5), child labor falls; by less, it rises.
>
> The theory delivers no verdict by itself: the *size* of the income gain relative to the wage change decides, exactly as the lecture says.

### Step 4: what happened in the data

How do we know which case occurred in Vietnam? The lecture's method is a comparison: rice prices rose a lot in regions near the border or coast, where exporting was easy, and hardly at all in inland regions where transport costs were high. So compare child labor in the two kinds of region. The lecturer reports the result: child labor *went down* in the areas near the coast. The families "got so much richer from these higher prices that on net, they used fewer kids to work". The supply shift was larger than the demand shift: "free trade lowered overall use of child labor... good for kids, not bad for kids."

Notice what makes this a good test. The inland regions serve as a comparison group for everything else that changed over the same period, so differences between the two kinds of region are attributable to the price change. This is the same logic as the natural experiments of Section 7.7. We do not claim the result applies to every country; the theory shows only that it *can* go either way. (The lecture defers the broader case for free trade to a later part of the course.)

The general lesson is the one the lecturer wants: when you hear "more exports means more child labor", you have only looked at the substitution effect. Always ask what happens to income.

## 7.10 A midterm-style problem

Midterm 1 in 2007 asked students to find a consumer's optimal bundle for $U = DF$ (days of domestic and foreign travel), recompute demand after a price rise, find the income that would restore the original utility, and decompose the change in domestic days into substitution and income effects, with a graph. The problem is a standard test of Chapters 5 and 6. Here is the same sequence of steps with our own numbers.

> **Worked example 7.14: decomposing a price rise step by step**
>
> A traveller has $U = xy$ with $x$ the number of long weekends away and $y$ the number of short trips. Budget \$480; price of $x$ is \$6 and price of $y$ is \$8.
>
> **(a) Optimum.** Tangency: the size of the MRS, $MU_x/MU_y = y/x$, equals $p_x/p_y = 6/8$, so $y = 0.75x$. The budget $6x + 8y = 480$ becomes $6x + 6x = 480$, so $x = 40$, $y = 30$, $U = 1{,}200$.
>
> **(b) New price.** Now $p_x = 24$ and the budget is unknown, $I$. Tangency: $y/x = p_x/p_y = 24/8 = 3$, so $y = 3x$. Then $24x + 8(3x) = I$ gives $48x = I$: $x = I/48$ and $y = 3x = I/16$.
>
> **(c) Compensated income.** We need $U = xy = I^2/768 = 1{,}200$, so $I^2 = 921{,}600$ and $I = 960$.
>
> **(d) Compensated demand.** $x_c = 960/48 = 20$, $y_c = 960/16 = 60$.
>
> **(e) Demand at the original income.** $x = 480/48 = 10$, $y = 480/16 = 30$.
>
> **(f) Decomposition for $x$.** Total $10 - 40 = -30$. Substitution effect $20 - 40 = -20$ (new price ratio, same utility). Income effect $10 - 20 = -10$ (the remaining change, due to the loss in purchasing power). The two add: $-20 + (-10) = -30$ ✓.
>
> **(g) Graph.** Plot $x$ horizontally and $y$ vertically. The original point is $(40, 30)$; the compensated point $(20, 60)$ lies on the same indifference curve $xy = 1200$; the final point $(10, 30)$ lies on the lower curve $xy = 300$. The first move is the substitution effect and the second the income effect.

Two shortcuts help in an exam. First, Cobb–Douglas demand has a closed form, $x = I/(2p_x)$ for equal exponents, so the compensated income comes from solving for $I$. Second, check sign patterns against Table 7.1: the substitution effect of a price rise must be negative, and for a normal good the income effect has the same sign.

The same method covers the other consumer-theory topics tested on the midterm. For **perfect complements**, the substitution effect is zero: at the corner, a change in the price ratio does not change the optimal proportions, so the entire response is an income effect (Exercise 9 applies this to labor). A **Giffen good** needs an inferior good with an income effect strong enough to outweigh the substitution effect, which is why a numerical Giffen case is hard to build.

## 7.11 Exercises

1. **(Concept)** Why can't we draw an indifference curve between consumption and *labor* and use the usual machinery? Explain how the lecture gets around the problem, what the price of an hour of leisure is, and why the slope of the time budget line is $-w$ when consumption costs \$1 per unit.
2. **(Computation)** A worker earns $w = 15$ dollars per hour and receives $m = 60$ dollars per day of non-labor income. (a) Find full income and the two end points of the budget line in the $(n, c)$ plane. (b) How much can she consume if she works 6 hours? (c) Verify that this point satisfies $c + wn = 24w + m$.
3. **(Computation)** Take $U = c^{1/2} n^{1/2}$. (a) With $m = 0$, find optimal hours at $w = 5$ and $w = 10$. (b) With $m = 48$, find optimal hours at $w = 5$ and $w = 10$. (c) Explain the difference in terms of income and substitution effects.
4. **(Computation)** With $U = c^{1/2} n^{1/2}$, $m = 60$ and the wage rising from $w_0 = 5$ to $w_1 = 20$: find the old and new optimal leisure and hours, the compensated leisure $n_c$, and the substitution and income effects on hours of work. Check that they sum to the total.
5. **(Concept)** In consumption, a Giffen good needs an inferior good. In labor supply, backward-bending supply needs only that leisure is a *normal* good. Explain why, and say what additional condition is required for the supply curve to actually bend.
6. **(Computation)** A target-income worker wants \$150 per day and nothing more, so $h = 150/w$ when this is feasible. (a) Find hours and leisure at $w = 10$, $15$ and $30$. (b) Find the wage below which she cannot reach the target. (c) What is her wage elasticity of labor supply above that wage?
7. **(Computation)** For $U = c^{1/2} n^{1/2}$ with $m = 60$: (a) Find the reservation wage. (b) Find the elasticity of hours with respect to the wage at $w = 4$. (c) Check your answer using a 1% wage increase. (d) If her wage rises by 10%, approximately how do her hours change?
8. **(Proof)** (a) Prove the Slutsky equation for labor supply, $\partial h/\partial w = \partial h^c/\partial w + h\,\partial h/\partial m$, following the argument of Section 7.5. (b) Verify it numerically for $U = c^{1/2}n^{1/2}$ at $w = 8$ and $m = 24$.
9. **(Computation and concept)** A worker has perfect-complement preferences $U = \min(c,\, 2n)$ and no non-labor income. (a) Find optimal leisure and hours at $w = 2$ and at $w = 6$. (b) Find the substitution effect and the income effect of the wage rise. (c) What shape does the labor supply curve have, and why?
10. **(Computation)** (Adapted from the structure of Midterm 1, 2007, Question 5.) A consumer with $U = xy$ and income \$600 faces prices $p_x = 5$ and $p_y = 10$. (a) Find the optimal bundle and the utility. (b) The price of $x$ rises to 20. Find demands as functions of income $I$. (c) Find the income needed to restore the original utility, and the compensated bundle. (d) Find the demands at the original income. (e) Decompose the change in $x$ into substitution and income effects.
11. **(Application)** A worker with $U = c^{2/3} n^{1/3}$ has 2,000 hours per year, wage \$20 and no other income. A tax of 25% applies to earnings above \$20,000. (a) Find her hours with no tax. (b) Find her hours with the tax. (c) By how much do consumption and hours change?
12. **(Application)** Annual time is 2,000 hours, the wage is \$8, and a worker has $U = c^{0.4} n^{0.6}$. (a) Find her optimum with no policy. (b) A guarantee brings consumption up to \$10,000 for anyone with earnings below \$10,000 (consumption is $\max\{10{,}000,\ 8h\}$). Find her new optimum. (c) What happens to labor supply?
13. **(Application)** A country pays retirees 85% of their wage. A worker earns \$25 per hour and pays a payroll tax of 35% on wages. (a) What are her net returns to working one more hour compared with staying home? (b) What replacement rate would make her indifferent? (c) State the lesson for the price of leisure.
14. **(Application)** Use the household model $\ell^{\ast} = \dfrac{w_c - \beta m}{(1+\beta)w_c}$ with $\beta = 2$. Before trade $w_c = 3$ and $m = 1$. After trade $w_c = 4$. (a) Find $\ell^{\ast}$ before trade. (b) Find $\ell^{\ast}$ after trade if $m = 1.5$ and if $m = 1.1$. (c) Find the break-even $m$ at which child labor is unchanged. (d) What happens if $m = 2$?
15. **(Application)** The market for child labor has supply $w = 3 + L$ and demand $w = 15 - L$. Free trade shifts demand to $w = 21 - L$. (a) Find the initial equilibrium. (b) Find the new equilibrium if supply does not shift. (c) What supply curve (same slope, shifted up) would hold $L$ at its initial level? (d) What if supply becomes $w = 7 + L$?
16. **(Application and concept)** In a rice market, supply is $P = 50 + 5Q$, Vietnamese demand is $P = 200 - 10Q$ and demand for Vietnamese rice with the quota lifted is $P = 260 - 10Q$. (a) Find price, quantity, revenue and producer surplus with and without the quota. (b) Why does the lecture compare coastal regions with inland ones to find the effect of trade on child labor, instead of comparing Vietnam before and after?
17. **(Concept)** True or false? Give a reason. (a) A higher wage always increases the quantity of labor supplied. (b) A person who works 0 hours has no income effect from a wage rise. (c) If leisure were an inferior good, labor supply would have to slope upward. (d) A tax on labor income always reduces hours worked.

### Solutions

> **Solution 7.1**
>
> An indifference curve is drawn for goods: the "more is better" assumption makes curves slope downward and lets us rank bundles. If labor is a bad, a person prefers less of it, so more labor does not give a higher curve, and the usual argument fails. The lecture's trick is to model the complementary good, leisure: $h = 24 - n$. We do consumer theory in $(n, c)$ and subtract at the end.
>
> The price of an hour of leisure is the wage, since the hour spent not working forgoes $w$ dollars (opportunity cost). The budget is $c + wn = 24w + m$. Solving, $c = (24w + m) - wn$, so $dc/dn = -w/1$, with \$1 as the price of a unit of consumption. Taking an hour of leisure costs $w$ units of consumption.

> **Solution 7.2**
>
> (a) Full income is $24 \times 15 + 60 = 420$ dollars. At $n = 0$, $c = 420$. At $n = 24$ (no work), $c = m = 60$. So the line runs from $(0, 420)$ to $(24, 60)$, slope $(60 - 420)/24 = -15$.
>
> (b) Working 6 hours: $n = 18$, $c = 15 \times 6 + 60 = 150$.
>
> (c) $c + wn = 150 + 15 \times 18 = 150 + 270 = 420 = 24w + m$ ✓.

> **Solution 7.3**
>
> For $\alpha = \tfrac12$, $h^{\ast} = 12 - m/(2w)$.
>
> (a) With $m = 0$, $h^{\ast} = 12$ at both wages.
>
> (b) With $m = 48$: at $w = 5$, $h^{\ast} = 12 - 48/10 = 7.2$; at $w = 10$, $h^{\ast} = 12 - 48/20 = 9.6$.
>
> (c) With $m = 0$ all of her full income is earned, so a higher wage scales her whole budget up in proportion; she keeps spending half of full income on leisure, which is 12 hours at any wage. Substitution and income effects cancel exactly. With $m = 48$ part of her full income does not depend on the wage. A wage rise then makes her less than proportionally richer, so the income effect is weaker than the substitution effect, and hours rise.

> **Solution 7.4**
>
> Initial: $Y_0 = 24(5) + 60 = 180$. $n_0 = 180/(2 \times 5) = 18$, $h_0 = 6$, $c_0 = 90$, $u_0 = \sqrt{90 \times 18} = \sqrt{1620} \approx 40.25$.
>
> Final: $Y_1 = 24(20) + 60 = 540$. $n_1 = 540/40 = 13.5$, $h_1 = 10.5$.
>
> Compensated: $n_c = n_0\sqrt{w_0/w_1} = 18\sqrt{5/20} = 9$. Check: $c_c = w_1 n_c = 180$, $u = \sqrt{180 \times 9} = \sqrt{1620}$ ✓.
>
> Effects on leisure: substitution $9 - 18 = -9$; income $13.5 - 9 = +4.5$; total $-4.5$. On hours: substitution $+9$, income $-4.5$, total $+4.5$ (from 6 to 10.5) ✓.
>
> The compensated full income is $c_c + w_1 n_c = 180 + 180 = 360$ dollars against actual 540: the raise makes her 180 dollars richer than needed to hold utility constant, and that is what buys back the leisure.

> **Solution 7.5**
>
> A wage rise has a substitution effect that lowers leisure (raises labor) and an income effect that raises leisure (lowers labor) *if leisure is normal*. The reason the effects oppose each other is that the worker is a *seller* of time. For an ordinary good, a price rise makes the buyer poorer, and a poorer buyer of a normal good buys less, so both effects reduce demand; an upward-sloping demand curve therefore needs an *inferior* good. Here the "price" of leisure is the wage, and a higher wage makes the worker *richer*, because her income comes from selling her hours. A richer person buys more of a normal good, so the income effect raises leisure while the substitution effect lowers it.
>
> The curve bends only if the income effect is larger than the substitution effect over some range. By Theorem 7.1, the income effect is $h\,\partial h/\partial m$, which, other things equal, grows with hours worked, so it is more likely to dominate for workers who already work many hours, who have a strong preference for leisure at high income, or who have a target income. The substitution effect is large when the worker has good alternatives to work.

> **Solution 7.6**
>
> (a) $w = 10$: $h = 15$, $n = 9$. $w = 15$: $h = 10$, $n = 14$. $w = 30$: $h = 5$, $n = 19$.
>
> (b) The target is reachable if $150/w \leq 24$, i.e. $w \geq 6.25$. Below it she works 24 hours and earns less than the target.
>
> (c) $\varepsilon = (dh/dw)(w/h) = (-150/w^2)(w^2/150) = -1$.

> **Solution 7.7**
>
> (a) $h = 12 - 30/w \geq 0$ requires $w \geq 2.5$. The reservation wage is 2.5 dollars per hour.
>
> (b) At $w = 4$, $h = 12 - 7.5 = 4.5$. $\varepsilon = (12 - h)/h = 7.5/4.5 = 5/3 \approx 1.667$. Directly: $dh/dw = 30/w^2 = 30/16 = 1.875$, so $\varepsilon = 1.875 \times 4/4.5 = 1.667$ ✓.
>
> (c) At $w = 4.04$: $h = 12 - 30/4.04 = 4.5743$, a rise of $1.65\%$ over 4.5, close to 1.667.
>
> (d) Approximately $1.667 \times 10\% \approx 16.7\%$ (a linear approximation; the exact value at $w = 4.4$ is $h = 5.1818$, a 15.2% rise, since the elasticity falls as hours grow).

> **Solution 7.8**
>
> (a) Written out in Section 7.5. In outline: the envelope theorem gives $\partial V/\partial w = U_c\,h$ and $\partial V/\partial m = U_c$ for the maximum value $V(w, m)$; differentiating $V(w, m^c(w)) = V(w_0, m_0)$ gives $m^{c\prime}(w_0) = -h$, which is the compensation $\Delta m = -h\,\Delta w$ (exact to first order because at an optimum the induced change in hours has only a second-order effect on utility). Then $h^c(w) = h(w, m^c(w))$ and the chain rule give $\partial h^c/\partial w = \partial h/\partial w - h\,\partial h/\partial m$. Rearranging gives the result.
>
> (b) $h = 12 - m/(2w)$. At $w = 8$, $m = 24$: $h = 12 - 1.5 = 10.5$. $\partial h/\partial w = m/(2w^2) = 24/128 = 0.1875$; $\partial h/\partial m = -1/(2w) = -1/16$. Income term: $10.5 \times (-1/16) = -0.65625$. So $\partial h^c/\partial w = 0.1875 + 0.65625 = 0.84375$. Independent: $n_0 = 12 + 24/16 = 13.5$ and $n_c(w) = 13.5\sqrt{8/w}$, so $dn_c/dw = -13.5/(2 \cdot 8) = -0.84375$ and $dh^c/dw = +0.84375$ ✓.

> **Solution 7.9**
>
> (a) The consumer wants $c = 2n$ (the corner of the L-shaped indifference curve). The budget $c + wn = 24w$ gives $n(2 + w) = 24w$, so $n = 24w/(2+w)$. At $w = 2$: $n = 12$, $h = 12$ (and $c = 24$). At $w = 6$: $n = 144/8 = 18$, $h = 6$ (and $c = 36$).
>
> (b) Substitution effect: at the old utility level $U = 24$ the cheapest bundle at *any* wage is the corner $(c, n) = (24, 12)$, because the indifference curve has a right-angle corner and no substitution is possible. So $n_c = 12$ and the substitution effect is 0. The income effect is the whole change: leisure $+6$ hours, hours of work $-6$.
>
> (c) $h(w) = 24 - 24w/(2 + w) = 48/(2 + w)$, which falls as $w$ rises. The curve slopes downward everywhere: a pure income effect.

> **Solution 7.10**
>
> (a) Equal Cobb–Douglas exponents: $x = I/(2p_x) = 600/10 = 60$, $y = 600/20 = 30$, $U = 1{,}800$.
>
> (b) $p_x = 20$: tangency $y/x = 20/10 = 2$, so $y = 2x$; $20x + 10 \cdot 2x = I$ gives $x = I/40$, $y = I/20$.
>
> (c) $xy = I^2/800 = 1{,}800$ gives $I^2 = 1{,}440{,}000$, $I = 1{,}200$. Compensated bundle: $x_c = 30$, $y_c = 60$ (check $30 \times 60 = 1{,}800$).
>
> (d) At $I = 600$: $x = 15$, $y = 30$.
>
> (e) Total $15 - 60 = -45$; substitution $30 - 60 = -30$; income $15 - 30 = -15$. Sum $-45$ ✓.

> **Solution 7.11**
>
> (a) $n = (1/3)(40{,}000)/20 = 666.67$, $h = 1{,}333.33$, $c = 26{,}666.67$.
>
> (b) Above the \$20,000 kink the take-home wage is $20(1 - 0.25) = 15$. On that segment $c = 20{,}000 + 15(h - 1000) = 20{,}000 + 15(1000 - n) = 35{,}000 - 15n$, so $c + 15n = 35{,}000$. The Cobb–Douglas solution is $n = (1/3)(35{,}000)/15 = 777.78$ and $c = (2/3)(35{,}000) = 23{,}333.33$. This lies on the taxed segment because $n \leq 1{,}000$. Hours: $h = 1{,}222.22$.
>
> (c) Hours fall by $1{,}333.33 - 1{,}222.22 = 111.11$ and consumption falls by $3{,}333.33$.

> **Solution 7.12**
>
> (a) $n = 0.6 \times 16{,}000/8 = 1{,}200$ so $h = 800$ and $c = 6{,}400$. (Full income is $2000 \times 8 = 16{,}000$.)
>
> (b) With the guarantee, consumption is 10,000 for $h \leq 1{,}250$ (earnings $8h \leq 10{,}000$). The best point on the flat piece is $h = 0$: $c = 10{,}000$, $n = 2{,}000$. Utility ratio to the old optimum: $(10{,}000/6{,}400)^{0.4}(2{,}000/1{,}200)^{0.6} = 1.5625^{0.4} \times 1.6667^{0.6} \approx 1.195 \times 1.359 \approx 1.62$. For $h > 1{,}250$ the budget is the old line, whose unconstrained optimum $h = 800$ is not in the region, so the best point there is $h = 1{,}250$, with $c = 10{,}000$ and less leisure than at $h = 0$. So the optimum is $h = 0$.
>
> (c) Hours fall from 800 to 0: the guarantee removes the reward for working, and she withdraws from the labor market.

> **Solution 7.13**
>
> (a) Staying home: $0.85 \times 25 = 21.25$ dollars. Working: $25(1 - 0.35) = 16.25$. Net return to working: $16.25 - 21.25 = -5.00$ per hour, a loss of 20% of the wage.
>
> (b) Indifference: $25 r = 16.25$ gives $r = 0.65$.
>
> (c) The price of leisure is not the wage but the *net* gain from working relative to the best alternative. When the benefit system pays you to stay home, that price can be zero or negative, and the model predicts that people will not work.

> **Solution 7.14**
>
> (a) $\ell^{\ast} = (3 - 2 \times 1)/(3 \times 3) = 1/9 \approx 0.111$.
>
> (b) With $m = 1.5$: $(4 - 3)/(3 \times 4) = 1/12 \approx 0.083$, so child labor falls. With $m = 1.1$: $(4 - 2.2)/12 = 0.15$, so it rises.
>
> (c) $(4 - 2m)/12 = 1/9$ gives $4 - 2m = 4/3$, so $m = 4/3 \approx 1.333$. Household income must rise by more than one third.
>
> (d) With $m = 2$, $\beta m = 4 = w_c$, so the formula gives exactly 0: the corner. No child works.

> **Solution 7.15**
>
> (a) $3 + L = 15 - L$ gives $L = 6$, $w = 9$.
>
> (b) $3 + L = 21 - L$ gives $L = 9$, $w = 12$.
>
> (c) Supply $w = a + L$ with $a + 6 = 21 - 6 = 15$ gives $a = 9$: the supply curve must shift up by 6.
>
> (d) $7 + L = 21 - L$ gives $L = 7$, $w = 14$: child labor still rises, from 6 to 7.

> **Solution 7.16**
>
> (a) With the quota: $50 + 5Q = 200 - 10Q$ gives $Q = 10$, $P = 100$, revenue 1,000, producer surplus $\tfrac12 \times 10 \times 50 = 250$. Without it: $50 + 5Q = 260 - 10Q$ gives $Q = 14$, $P = 120$, revenue $1{,}680$, producer surplus $\tfrac12 \times 14 \times 70 = 490$.
>
> (b) Before and after, many things change in Vietnam at once (weather, growth, other policies), so a before-and-after comparison cannot isolate the effect of the price change. The price rose a lot near the coast and the border, where exporting is easy, and hardly at all inland. Inland regions serve as a comparison group for everything else, so the *difference* in the change in child labor between the two types of region reflects the price increase.

> **Solution 7.17**
>
> (a) False. The income effect can outweigh the substitution effect (target income, subsistence needs, perfect complements), so hours may fall.
>
> (b) True in the sense of the lecture: the income effect is roughly $h \cdot \partial h/\partial m$, which is zero when $h = 0$. The person feels no richer, since she earns nothing, so only the substitution effect applies.
>
> (c) True. If leisure is inferior, the income effect on leisure from a wage rise is negative, the same direction as the substitution effect, so leisure falls and labor rises. (The lecture, by contrast, assumes leisure is normal throughout.)
>
> (d) False. The tax lowers the wage, which has a substitution effect (less labor) and an income effect (more labor, since the worker is poorer). The net effect is ambiguous; the lecture's drawing assumes substitution dominates.

## 7.12 Summary

The labor-leisure model applies consumer theory to the choice of how hard to work. Labor is a "bad", so we model leisure, a good, and compute $h = 24 - n$. The price of leisure is the wage, because an hour not worked forgoes it. The time budget constraint is $c + wn = 24w + m$, with slope $-w$ and full income $24w + m$.

A wage change has two effects. The substitution effect always raises hours; the income effect, with leisure normal, lowers them. The Slutsky equation for labor, $\partial h/\partial w = \partial h^c/\partial w + h\,\partial h/\partial m$, shows that the income effect grows with hours worked. If the substitution effect dominates, labor supply slopes up; if the income effect dominates, it bends backward. Evidence suggests that married women's supply was elastic and men's nearly vertical a generation ago, with convergence since.

Taxes and transfers change the budget line, so the same tools predict their effect on hours. In child labor, a trade-induced rise in demand for children's work (substitution) competes with a rise in family income (income effect): theory gives no verdict, and the Vietnamese evidence favours the income effect.

- Model leisure and solve for labor. The price of leisure is the wage.
- Wage change: substitution effect raises hours, income effect lowers them. The sign of the net effect is empirical.
- Income effect $\approx h \times \partial h / \partial m$: larger for those who work more.
- Backward bend needs only a normal good, unlike a Giffen good.
- Policy: redraw the budget line, then decompose.
- Causal evidence needs experiments or natural experiments, not cross-section comparisons.

## Sources

Official course: MIT OpenCourseWare, 14.01SC Principles of Microeconomics, Fall 2011 (https://ocw.mit.edu/courses/14-01sc-principles-of-microeconomics-fall-2011/).

- Lecture 7 (video transcript, figures and tables): review of income and substitution effects; the labor-leisure model; backward-bending labor supply; labor supply of married men and women; the lump-of-labour view; the Netherlands retirement example; identifying the causal effect of wages.
- Lecture 8 (video transcript and figures): child labor, free trade and the Vietnamese rice export quota.
- The lecture on redistribution (taxes, transfers and the equity-efficiency trade-off): budget set with a tax and a guarantee (used for Section 7.8).
- Midterm 1 (2007), Question 5 and its written solution: the structure of Worked example 7.14 and Exercise 10 (numbers are the author's).
- Supplementary: Libby Rittenberg and Timothy Tregarthen, Principles of Microeconomics (the textbook in the course materials), chapters on the analysis of consumer choice and the supply of labor: the marginal decision rule for time and the backward-bending curve.
- The Midterm 1 (2011) exam and solutions were consulted, but their extracted text is unreadable, so none of their problems is reproduced here.
- Author-created material that goes beyond the course: the subsistence extension of Section 7.6 and its worked examples, the linear markets in Worked examples 7.11 and 7.12, the household model of child labor (Worked example 7.13), Worked example 7.14, the remark about the Earned Income Tax Credit, and Exercises 3, 4, 6 to 9 and 11 to 16.
