## 2.1 Predicting what a crowd of traders will do

Put a few hundred people in a room. Each of them owns some goods, each of them wants some goods, and nobody knows what anybody else owns or wants. Let them shout offers at each other for two minutes. Can you predict, before they start, at what price things will change hands, who will buy, who will sell, and how much each person will end up holding? And once you have a prediction, can you say whether the outcome is good for the people in the room?

Those two questions, *what will happen* and *is it good*, are the subject of the first part of Yale's ECON 251. Chapter 1 described the class experiment in which students traded football tickets in a noisy double auction. This chapter builds the theory that predicts the outcome of such a market, extends it from one good traded in single units to several goods traded in any quantity, and then does what John Geanakoplos insists on in Lecture 2: it turns every question into a number. He warns his students that the course "won't be hard, but it'll be relentless" about numbers, and that every problem will have a number you are supposed to find.

The route has four stages.

1. Say precisely what an economic *model* is: a list of things the model takes as given, a list of things it must explain, and a system of simultaneous equations that connects them. A solution of the equations is called an *equilibrium*.
2. Study the oldest and most important model, supply and demand in one market, and see why it fits the classroom experiment and many real markets.
3. Generalise it to a *general equilibrium* or *exchange economy*: many people, several goods, quantities that can be any non-negative real number, people described by a *utility function* and an *endowment*.
4. Write down the equilibrium equations of the exchange economy and solve them, first by hand for two families of utility functions and then by computer.

The method you learn here is the engine of the whole course. Later chapters feed stocks, bonds, interest rates and uncertainty into the same machine, and the answer is always found the same way: write down what each agent is allowed to do, write down what each agent wants, impose that markets clear, and solve.

## 2.2 What an economic model is

### The problem a model solves

An economy is too complicated to describe in full, and you cannot run controlled experiments on it. You cannot make interest rates double next year just to see what happens to house prices. A model is a replacement laboratory: a small, exact mathematical world in which you can ask "what if?" and get a definite answer.

### Exogenous and endogenous variables

Lecture 2 defines a model by splitting its variables into two kinds.

- **Exogenous variables**, written $E$, are things the people in the model cannot control and the model does not try to explain. Geanakoplos's example is the weather. In a market model the exogenous variables are each person's tastes and each person's initial holdings.
- **Endogenous variables**, written $X$, are the things the model is trying to predict: prices, how much each person consumes, how much income each person has.

The word *exogenous* means "generated outside" and *endogenous* means "generated inside". The model takes $E$ as input and produces $X$ as output.

### Equilibrium as a solution of simultaneous equations

The theory connecting the two is a system of equations

$$
F(E, X) = 0 .
$$

Here $F$ is a list of functions, one for each equation, and the $0$ on the right is a list of zeros of the same length. Each equation expresses one requirement: a person spends exactly what she can afford, a person cannot gain by changing her plan, the amount of a good bought equals the amount sold. Given the exogenous variables $E$, an **equilibrium** is a value of the endogenous variables $X$ that satisfies every equation at once. When there is exactly one such value we write it $X(E)$ to stress that it depends on the environment.

"Simultaneous" matters. The equations have to hold together, because what one person does depends on prices, and prices depend on what everybody does. You cannot solve for one person first and then for the next; you have to solve for everyone at once. Aumann's two-word summary, which Geanakoplos retells in Lecture 3, is that equilibrium means "rational interaction".

### Comparative statics and counterfactual reasoning

The most useful thing a model lets you do is called **comparative statics**. Change the environment from $E$ to a new environment $E'$. The old solution $X(E)$ will usually no longer satisfy the equations, so a different $X(E')$ is needed to restore equilibrium. The prediction "if $E$ changes this way, then $X$ changes that way" is a comparative-statics statement. It is *comparative* because it compares two equilibria and *static* because it says nothing about the path from one to the other.

Geanakoplos stresses that this is counterfactual reasoning. A historian may spend two sentences on what would have happened if an event had gone differently; an economist spends the whole analysis on it. The model's job is to say what *would* happen in environments we have not observed.

### Why build a model at all, and the objection to doing so

Lecture 2 gives several reasons. One model describes many different settings, which saves time. Its counterfactual predictions can be tested. It makes understanding sharper. And, most important for this course, a model has *properties*. If the equilibrium of a model always makes everyone as well off as possible, that is an argument against regulation; to test such an argument you need the model.

The first economist to argue with a model rather than with words was David Ricardo. He made his case for free trade between England and Portugal with a small numerical example of hours of labor and bottles of wine, and derived a conclusion that sounded paradoxical at the time. His friend and rival Thomas Malthus objected that a model begins with an error, and that pushing the deductions deeper and deeper only compounds the error. Malthus compared modellers to the tailors of Laputa in *Gulliver's Travels*, whose small slip at the start sent every later stitch further wrong. Geanakoplos's verdict is that history sided with Ricardo: modelling turned out to be how economics makes progress, and the Cowles Foundation, at Yale since 1955, was the institution that did most to spread mathematics through the subject. Malthus's warning survives as a rule of practice: always ask which assumption a conclusion depends on.

### Paradox is a feature, not a bug

A good economic model, says Geanakoplos, almost always delivers a paradox. The reason is structural. When an exogenous variable changes, the direct effect is usually obvious. But the endogenous variables then *react*, and the reaction can be large enough to reverse the obvious direct effect. His example is Keynes's paradox of thrift: if everybody tries to save more, everybody may end up saving less. The model is valuable exactly when it shows that the reaction of $X$ outweighs the direct change in $E$.

> **Worked example 2.1: a linear market model and its comparative statics**
>
> A town's demand for firewood, in tonnes per week, is $D(p) = a - 2p$, where $p$ is the price in dollars per tonne and $a$ measures how cold the week is. Supply is $S(p) = 10 + 3p$. Take the exogenous variable to be $E = a$ and the endogenous variables to be $X = (p, q)$, the price and the quantity traded. The model's equations are $q - (a - 2p) = 0$ (buyers get what they demand) and $q - (10 + 3p) = 0$ (sellers sell what they supply).
>
> Subtract the second equation from the first: $-(a - 2p) + (10 + 3p) = 0$, so $5p = a - 10$ and $p = (a - 10)/5$. Then $q = 10 + 3p = 10 + 3(a - 10)/5 = (3a + 20)/5$.
>
> For a mild week, $a = 60$: $p = 50/5 = 10$ dollars and $q = 200/5 = 40$ tonnes. Check: $D(10) = 60 - 20 = 40$ and $S(10) = 10 + 30 = 40$.
>
> Comparative statics: a cold snap raises $a$ to $75$. Now $p = 65/5 = 13$ and $q = 245/5 = 49$. Each extra unit of $a$ raises the price by $1/5$ and the quantity by $3/5$. Notice that demand at the *old* price would have risen by the full 15 tonnes, to 55, but the quantity traded rises only by 9. The price reaction choked off 6 tonnes of the extra demand: $2 \times 3 = 6$. That gap between the direct effect and the equilibrium effect is exactly what a model exists to measure.

### Running the model backwards

Lecture 2 points out one more use. Economic theory normally goes forwards: from exogenous tastes to predicted prices. Financial theory often goes *backwards*: we observe prices and ask what they reveal about the tastes and beliefs that produced them. In the supply-and-demand model below, the price will turn out to equal the valuation of a particular *marginal* person, so seeing the price tells you something about that person. This inverse use of the model returns repeatedly in later chapters, where market prices of bonds and stocks are read as evidence about interest rates and risk.

### Do the equations always have a solution?

A system of equations written down at random usually has no solution. Geanakoplos's example in Lecture 3 is the single equation $x^2 + 1 = 0$, which has no real solution at all. With many simultaneous equations there is even less reason to expect one. It is therefore a remarkable theorem, proved in the 1950s by Kenneth Arrow and Gérard Debreu and independently by Lionel McKenzie, building on John Nash's existence argument for games, that the equations of the exchange economy studied in this chapter always have a solution under conditions such as diminishing marginal utility together with a taste for more (each good is always wanted, and every good is present in the economy). Without such conditions existence can fail: Section 2.8 shows an economy of satiated agents with no equilibrium at a positive price. The course does not prove this theorem, and neither do we; we use it as a guarantee that, in economies satisfying its conditions, when we search for an equilibrium something is there to be found.

## 2.3 Supply and demand in one market

### The facts the model must explain

Recall the structure of the football-ticket experiment from Chapter 1. Some students were buyers, each with a private *reservation price*: the most that a ticket was worth to that buyer. Others were sellers, each holding one ticket and a private reservation price: the least for which she would part with it. Nobody knew anybody else's number. Everybody had an incentive to lie. Buyers argued that the tickets were nearly worthless; sellers argued that they were precious. The entire two minutes of trading was an argument about the price.

### The theory: price taking, optimization, market clearing

The supply-and-demand theory, as Lecture 2 presents it, is the exact opposite of that scene. It says: suppose a single price appears "out of thin air", that everyone takes it as given, believing they have no power to change it, and that at that price each person does what is best for herself. A buyer whose reservation price is above the price buys; a buyer whose reservation price is below it does not. A seller whose reservation price is below the price sells; one whose reservation price is above it keeps her ticket. Finally, the price is exactly the one at which the number of tickets people want to buy equals the number people want to sell. Nobody argues; nobody haggles.

Geanakoplos lists four ingredients of equilibrium, which we will meet again in every model of the course:

- **Price taking**: every agent knows the prices before acting and treats them as fixed.
- **Agent optimization**: every agent does the best she can given the prices.
- **Rational expectations**: every agent understands all the relevant prices, including those of goods she is not trading at the moment, and takes all the tradeoffs into account.
- **Market clearing**: for every buyer there is a seller; the quantity demanded equals the quantity supplied in every market.

### Demand and supply as step functions

Let buyer $b$ have reservation price $r_b$ and seller $s$ have reservation price $c_s$. At a price $p$, buyer $b$ demands one ticket if $r_b > p$, none if $r_b < p$, and is indifferent if $r_b = p$. The **demand** at price $p$ is the number of buyers who want a ticket:

$$
D(p) = \#\{\, b : r_b > p \,\} \quad\text{(plus any indifferent buyers who choose to buy)} .
$$

The symbol $\#$ means "the number of elements in". Similarly, **supply** is $S(p) = \#\{\, s : c_s < p \,\}$, plus any indifferent sellers who choose to sell. As $p$ rises, demand can only fall and supply can only rise, so the graphs are a falling staircase and a rising staircase. A **market-clearing price** is a $p$ at which the two staircases meet.

There is a tidy way to compute the clearing prices. List the buyers' reservation prices from highest to lowest, $r_{(1)} \ge r_{(2)} \ge \dots$, and the sellers' from lowest to highest, $c_{(1)} \le c_{(2)} \le \dots$. The parentheses in the subscripts mean "the $k$-th in the sorted list". The $k$-th ticket can be traded only if the $k$-th most eager buyer values it at least as much as the $k$-th most eager seller, $r_{(k)} \ge c_{(k)}$. Let $q$ be the largest $k$ for which this holds. Then exactly $q$ tickets trade, and a price clears the market exactly when it keeps the $q$ traders in and the next pair out:

$$
\max\big(r_{(q+1)},\ c_{(q)}\big) \;\le\; p \;\le\; \min\big(r_{(q)},\ c_{(q+1)}\big) .
$$

The lower bound says the price is high enough that the first excluded buyer does not want to buy and the last included seller is willing to sell; the upper bound says it is low enough that the last included buyer still wants to buy and the first excluded seller does not want to sell. If one side has run out of people, drop the corresponding term.

> **Worked example 2.2: a ticket market**
>
> Eight buyers have reservation prices 50, 42, 37, 31, 24, 18, 12, 9 (already sorted from highest to lowest). Eight sellers have reservation prices 5, 11, 16, 22, 28, 35, 40, 46 (sorted from lowest to highest). All numbers are in dollars.
>
> Compare the lists pair by pair: $50 \ge 5$, $42 \ge 11$, $37 \ge 16$, $31 \ge 22$, but $24 < 28$. So $q = 4$ tickets trade.
>
> The clearing prices satisfy $\max(24, 22) \le p \le \min(31, 28)$, that is, $24 \le p \le 28$. Check at $p = 26$: buyers above 26 are 50, 42, 37, 31, so $D(26) = 4$; sellers below 26 are 5, 11, 16, 22, so $S(26) = 4$. At $p = 30$ demand is still 4 but supply is 5, an excess supply; at $p = 20$ demand is 5 and supply is 3, an excess demand.
>
> The total gain from trade is the sum of the traders' buyer values minus the sum of their seller values: $(50 + 42 + 37 + 31) - (5 + 11 + 16 + 22) = 160 - 54 = 106$ dollars. The price only decides how the 106 is split between buyers and sellers; it does not change the total.

<!-- visual:f2-1 -->

The figure draws the two staircases for Worked example 2.2. The horizontal axis counts tickets and the vertical axis is the price. The demand staircase steps down at each buyer's reservation price; the supply staircase steps up at each seller's. Notice the vertical segment where they overlap at quantity 4: every price on it, from 24 to 28, clears the market. In a market with many traders the steps become tiny and the interval shrinks to almost a single price.

### Why this outcome is good

At first sight the outcome looks unfair: in Worked example 2.2 four buyers and four sellers are left standing with no trade. Lecture 2 asks what is so good about it, and answers: the tickets end up in the hands of the people who value them most. The four buyers who hold tickets afterwards value them at 50, 42, 37 and 31. The four sellers who keep theirs value them at 28, 35, 40 and 46. Those are exactly the eight highest valuations among all sixteen people: 50, 46, 42, 40, 37, 35, 31, 28. No other assignment of the eight tickets produces a larger total value, and the market found that assignment without anybody revealing a number. Geanakoplos quotes Hayek's description of the market as a great calculating machine. (Why total value is the right yardstick in this example, and why it stops being the right yardstick in richer examples, is a question for Chapter 3.)

### The marginal trader sets the price

The price in Worked example 2.2 is not the average of anybody's valuation. It is pinned between 24 and 28, the valuations of the *marginal* traders: the first buyer left out (24) and the first seller left out (28), with the last buyer and seller in (31 and 22) as outer limits. Lecture 2 makes this the second lesson of the model: price is determined at the margin.

That produces the first paradoxical comparative statics.

- Raise the top buyer's value from 50 to 70. The buyers now look more desperate, but the clearing interval is still $[24, 28]$: the top buyer is not marginal.
- Change the lowest seller from 5 to 1 or to 9. No effect on the price, for the same reason.
- Add a new buyer with value 26. Now the sorted buyer list is 50, 42, 37, 31, 26, 24, ..., still $q = 4$ (because $26 < 28$), but the lower bound becomes $\max(26, 22) = 26$, so the interval shrinks to $[26, 28]$. Adding a buyer who argues the price should be low ends up raising the lowest possible price.
- Add a new buyer with value 10. Nothing changes at all.

### How well does the model fit?

Lecture 2 reports how the class experiment compared with the theory. The theoretical price was about 25, and the actual prices were all between 20 and 25. Of the ten people who should have traded, nine did; the only discrepancy was that a buyer with value 20 bought in place of the one with value 26. Geanakoplos also lists the many very different ways real markets are organized: posted prices at a supermarket, haggling in an old-city bazaar, prices set by government, the old Paris Bourse where a provisional price was announced and adjusted until supply equalled demand (*tâtonnement*, "groping"), the shouting of a commodities pit, online bid and ask quotes, the stock-exchange specialist who must clear the market. His claim is that, looked at after the fact, all of them fit the same supply-and-demand model. The model ignores the institution and keeps only tastes, holdings, and the requirement that markets clear.

The football-ticket analogy has a limit you should notice now. In the experiment each person wanted at most one ticket and the only other "good" was money. Real economies have people who want many units of many goods. The next two sections remove both restrictions.

<!-- visual:i2-1 -->

In the interactive you can change any of the sixteen reservation prices. Try to predict, before you move a slider, whether the change will affect the clearing interval; then check. You should find that only changes that cross the marginal values move the price.

## 2.4 Many units: utility and marginal utility

### The diamond–water puzzle

Adam Smith asked why water, without which we die, is cheap, while diamonds, which are nearly useless, are expensive. If the price were the value to some marginal buyer, surely the marginal buyer values water more than diamonds? Answering the puzzle requires a model in which one person can consume many units of a good.

### From a crowd of one-ticket buyers to one many-ticket buyer

Lecture 2 builds the bridge with the football tickets. Imagine a single buyer whose total satisfaction from holding tickets is 44 for one ticket, 84 for two (the second, for a friend, is worth a little less: 40), and 120 for three (the third adds 36), with no gain from a fourth. The numbers 44, 84, 120 are his **total utility**; the increments 44, 40, 36 are his **marginal utility**, the extra utility from one more ticket.

Suppose he also holds money $M$ and that his overall welfare is $U(x) + M$, where $x$ is the number of tickets and $U$ gives the total utilities above. If the price is 42 and he buys one ticket, he gains 44 in ticket utility and loses 42 in money: a net gain of 2. A second ticket would add 40 and cost another 42: a net loss of 2. So he buys exactly one ticket. In general he keeps buying as long as the marginal utility of the next ticket exceeds the price. That is exactly what three separate one-ticket buyers with reservation prices 44, 40 and 36 would do together. Geanakoplos's point, repeated in Lecture 3, is that a single buyer with diminishing marginal utility behaves just like a crowd of single-unit buyers whose reservation prices are his marginal utilities. The important numbers are the marginal ones, not the totals.

Now the diamond–water puzzle dissolves. The *total* value of water, the sum of all its marginal utilities, is enormous. But there is so much water that the *marginal* utility of one more litre is tiny, and price is set at the margin. In Lecture 3's words, the total value is the area under the demand curve, but the price is the height of the curve at the quantity actually consumed.

### Diminishing marginal utility and concave functions

The marginalists Jevons, Menger and Walras, all in 1871, made diminishing marginal utility the cornerstone of economic theory: the more you have of something, the less an extra unit adds. There are exceptions (one shoe is useless without the other), but beyond such indivisibilities it is a reasonable description of consumption. Early marginalists even tried to measure utility physically, with skin temperature and smiles; they gave that up, but kept the principle.

For continuous quantities we replace the staircase by a smooth curve. A function $u(x)$ has **diminishing marginal utility** if its derivative $u'(x)$, the marginal utility, is positive but decreasing as $x$ grows. For a twice-differentiable function that means $u'(x) > 0$ and $u''(x) < 0$. A function with $u'' < 0$ everywhere is called **strictly concave**: its graph bends downwards, and every chord between two points of the graph lies below the graph.

### The two families used throughout the course

Lecture 2 announces that the course will use essentially two kinds of utility function, so that every example can be solved with real numbers:

$$
W(x, y) = 100x - \tfrac12 x^2 + y \qquad\text{and}\qquad W(x, y) = \tfrac13 \ln x + \tfrac23 \ln y .
$$

The first is **quasi-linear** (linear in $y$) with a quadratic part in $x$; the second is **logarithmic**, also called **Cobb–Douglas**. In this course $\ln$ always means the natural logarithm. The marginal utilities are the partial derivatives. For the quadratic function,

$$
\frac{\partial W}{\partial x} = 100 - x, \qquad \frac{\partial W}{\partial y} = 1 .
$$

The symbol $\partial W/\partial x$ (read "partial $W$ by partial $x$") means: differentiate $W$ with respect to $x$ while holding $y$ fixed. The derivative of $100x$ is $100$, the derivative of $\tfrac12 x^2$ is $\tfrac12 \cdot 2x = x$, and $y$ does not change when only $x$ moves, so it contributes nothing. The marginal utility of $x$ falls by one for each extra unit, which is diminishing marginal utility; the marginal utility of $y$ is constant. Notice that $100 - x$ turns negative when $x > 100$: this person is *satiated* at $x = 100$ and would not accept more $x$ even for free. We shall have to remember that.

For the logarithmic function, using $\tfrac{d}{dx}\ln x = 1/x$,

$$
\frac{\partial W}{\partial x} = \frac{1}{3x}, \qquad \frac{\partial W}{\partial y} = \frac{2}{3y} .
$$

Both marginal utilities fall as the quantity grows, and both shoot up to infinity as the quantity falls to zero. That second property means a logarithmic consumer will always want at least a little of each good, which keeps her choices away from awkward corners.

A quick numerical check of what "marginal" means: with $W = 100x - \tfrac12 x^2 + y$, going from $x = 30$ to $x = 31$ changes the quadratic part from $3000 - 450 = 2550$ to $3100 - 480.5 = 2619.5$, an increase of $69.5$. The derivative at the midpoint, $100 - 30.5 = 69.5$, matches exactly (for a quadratic the midpoint derivative is always exact).

<!-- visual:f2-2 -->

The figure puts the discrete and continuous pictures side by side. On the left, the staircase of a three-ticket buyer's total utility (44, 84, 120) with the slopes 44, 40, 36 marked on each step, and the smooth concave curve $u(x) = 100x - \tfrac12 x^2$. On the right, the corresponding marginal utilities: the bars 44, 40, 36 and the falling line $100 - x$. Read the right panel as a demand curve: at price $p$, a quasi-linear consumer buys up to the point where marginal utility has fallen to $p$.

### Separable utility

Lecture 2 writes each person's welfare in the **separable** form $W^i(x, y) = u_i(x) + v_i(y)$, with $u_i$ and $v_i$ showing diminishing marginal utility (in the quasi-linear case $v_i$ is the limiting case of constant marginal utility). Both families above are separable: for the quadratic family $v_i(y) = y$, and for the logarithmic family $u_i(x) = a_i \ln x$ and $v_i(y) = b_i \ln y$. Separability is not essential to the theory, but it makes the marginal utility of $x$ depend on $x$ alone, which is why the calculations below are so short.

## 2.5 The exchange economy: utilities, endowments and budget sets

### The exogenous variables: who is in the economy

We now build the general model that Lecture 2 calls general equilibrium. Following the lecture's notation, the agents are individuals $i \in I$ (read "$i$ in $I$": $I$ is the set of all agents and $i$ is one of them) and the goods are $c \in C$. For most of this chapter there are two goods, called $X$ and $Y$. You can think of $X$ as football tickets and $Y$ as money, or of $X$ as apples and $Y$ as bread; the mathematics does not care.

Each agent $i$ is completely described by two things.

- A **utility function** $W^i(x, y)$: the welfare agent $i$ gets from consuming $x$ units of $X$ and $y$ units of $Y$. The superscript $i$ is a label, not a power.
- An **endowment** $e^i = (e^i_x, e^i_y)$: the quantities of $X$ and $Y$ that agent $i$ owns before any trade.

These are the exogenous variables. Each agent knows her own utility and endowment; the modeller may not, and certainly no agent knows anyone else's. Two agents can differ in both. In Lecture 2's picture, one agent owns mostly $X$ and another mostly $Y$, and their indifference curves (defined below) have quite different shapes. There might be two agents, or 150 students, or 300 million citizens; the model is the same.

Lecture 3 adds a clarification that matters for interpreting every example. When an example has "agent A" and "agent B", think of a million identical agents of type A and a million of type B. With only one of each there would be bargaining and threats, a different problem. With many of each type, competition makes it reasonable that each agent takes prices as given.

### The endogenous variables: prices and final consumptions

The model must explain the **prices** $p_x$ and $p_y$ of the two goods, and the **final consumption** $(x^i, y^i)$ of each agent. Lecture 2 points out that trades need not be listed separately: if agent $i$ ends with $x^i > e^i_x$ she must have bought $x^i - e^i_x$ units of $X$, and if $y^i < e^i_y$ she must have sold $e^i_y - y^i$ units of $Y$. So the endogenous variables are the prices and the final consumptions, and trades are their differences from endowments.

### The budget set

Lecture 2 calls the budget set "an extremely clever idea" and warns that students who find it obvious in a goods market will stumble when the same idea reappears in financial markets. Here it is.

Agent $i$ starts at her endowment. At prices $p_x, p_y$, suppose she wants to end with more $X$ than she started with. The extra $X$ costs $p_x(x^i - e^i_x)$. She pays for it by selling some $Y$, which brings in $p_y(e^i_y - y^i)$. Spending equals revenue:

$$
p_x\,(x^i - e^i_x) = p_y\,(e^i_y - y^i) .
$$

Move everything to one side:

$$
p_x\,(x^i - e^i_x) + p_y\,(y^i - e^i_y) = 0 .
$$

The clever part, Geanakoplos explains, is that the signs do not matter. If instead $x^i < e^i_x$, she is selling $X$; the first term is negative, and the second term is positive by the same amount, because she uses the proceeds to buy more $Y$. One equation covers buying and selling in either direction. In words: *the value of what you buy equals the value of what you sell*, with sales counted as negative purchases.

Expanding the products gives an equivalent and often more convenient form:

$$
p_x x^i + p_y y^i = p_x e^i_x + p_y e^i_y =: w^i .
$$

The symbol $:=$ (here written $=:$ because the new name is on the right) means "is defined to be". The number $w^i$ is agent $i$'s **wealth** or **income** at these prices: what her endowment would fetch if she sold all of it. A key assumption, which Lecture 3 calls "very shocking", is that each agent believes she could sell her whole endowment at the going prices and spend the proceeds however she likes.

Strictly, the budget *set* is all bundles she can afford,

$$
B^i(p_x, p_y) = \{\, (x, y) : x \ge 0,\ y \ge 0,\ p_x x + p_y y \le w^i \,\},
$$

and the equation above is its upper boundary, the **budget line**. When more of either good is always better, an optimizing agent never wastes money, so she ends on the budget line itself. In the $(x, y)$ plane the budget line passes through the endowment point $(e^i_x, e^i_y)$, because the endowment is always affordable, and its slope is

$$
\frac{dy}{dx} = -\frac{p_x}{p_y} .
$$

To see the slope, solve the budget equation for $y$: $y = (w^i - p_x x)/p_y = w^i/p_y - (p_x/p_y)\,x$, a straight line with intercept $w^i/p_y$ and slope $-p_x/p_y$. Giving up one unit of $X$ buys $p_x/p_y$ units of $Y$. Two agents facing the same prices have *parallel* budget lines; the one whose endowment is worth more has the line further out.

> **Worked example 2.3: a budget line**
>
> Agent $i$ is endowed with $e^i = (6, 10)$ and faces prices $p_x = 2$, $p_y = 1$. Her wealth is $w^i = 2 \cdot 6 + 1 \cdot 10 = 22$. The budget line is $2x + y = 22$, with intercepts $x = 11$ (sell all $Y$, buy only $X$) and $y = 22$ (sell all $X$, buy only $Y$), and slope $-2$.
>
> The bundle $(8, 6)$ costs $16 + 6 = 22$: affordable, on the line. In trade terms she buys $8 - 6 = 2$ units of $X$ for $2 \cdot 2 = 4$ and sells $10 - 6 = 4$ units of $Y$ for $4 \cdot 1 = 4$: purchases equal sales. The bundle $(3, 16)$ costs $6 + 16 = 22$ too; now she *sells* 3 units of $X$ for 6 and *buys* 6 units of $Y$ for 6. In the signed equation, $2(3 - 6) + 1(16 - 10) = -6 + 6 = 0$. The bundle $(9, 5)$ costs $23 > 22$ and is not affordable.

### Indifference curves

Lecture 2 credits Edgeworth with the **indifference curve**: the set of bundles that give an agent the same utility. For $W(x, y) = \tfrac13 \ln x + \tfrac23 \ln y$, the indifference curve through a bundle is the set of $(x, y)$ with $\tfrac13 \ln x + \tfrac23 \ln y$ equal to a constant $k$. Multiply by 3 and exponentiate: $x y^2 = e^{3k}$, so $y = e^{3k/2}/\sqrt{x}$. These curves slope downwards (to stay equally happy with less $X$ you need more $Y$) and are bowed towards the origin. Lecture 2 calls this tradeoff the heart of economics.

How steep is an indifference curve? Move along it by a small amount $dx$ of $X$ and $dy$ of $Y$. Utility changes by approximately $\tfrac{\partial W}{\partial x}\,dx + \tfrac{\partial W}{\partial y}\,dy$, and along an indifference curve that change is zero. So

$$
\frac{dy}{dx}\bigg|_{W = \text{const}} = -\,\frac{\partial W/\partial x}{\partial W/\partial y} .
$$

The ratio of marginal utilities on the right is called the **marginal rate of substitution**, $\mathrm{MRS}$. It says how many units of $Y$ the agent would give up for one more unit of $X$, at the margin, and still be equally happy. For the logarithmic example, $\mathrm{MRS} = \dfrac{1/(3x)}{2/(3y)} = \dfrac{y}{2x}$.

## 2.6 Agent optimization: the marginal condition

### The intuition: equal value for the last dollar

Each agent chooses the bundle on her budget line that she likes best. Lecture 2 calls the resulting condition the trickiest equation, the one that Smith, Ricardo and Marx never found and that Gossen (1851), then Jevons, Menger and Walras (1871), discovered.

Suppose $p_x = p_y$. Then the agent can always swap one unit of $X$ for one unit of $Y$. If her marginal utility of $Y$ were double her marginal utility of $X$, she could give up a unit of $X$ (losing, say, one util), get a unit of $Y$ (gaining two utils) and be better off. So at her best bundle the two marginal utilities must be equal. With general prices the same argument says: the last dollar spent on $X$ must buy the same extra utility as the last dollar spent on $Y$. A dollar buys $1/p_x$ units of $X$, worth $\tfrac{\partial W}{\partial x}/p_x$ utils, and $1/p_y$ units of $Y$, worth $\tfrac{\partial W}{\partial y}/p_y$ utils. If these differed, moving a dollar from the worse use to the better would raise utility.

### The theorem and its proof

> **Theorem 2.1 (the marginal condition for an interior optimum)**
>
> Let $W(x, y) = u(x) + v(y)$ with $u$ and $v$ twice differentiable, $v$ strictly increasing ($v' > 0$), $v'' \le 0$ and $u'' < 0$ (so $u$ is strictly concave, and $v$ is concave; $v(y) = y$ is allowed, and so is a logarithm), and let prices $p_x, p_y$ and wealth $w$ be positive. Suppose the agent's best affordable bundle $(x^\ast, y^\ast)$ has $x^\ast > 0$ and $y^\ast > 0$. Then it lies on the budget line and satisfies $\dfrac{u'(x^\ast)}{p_x} = \dfrac{v'(y^\ast)}{p_y}$, or equivalently $\dfrac{u'(x^\ast)}{v'(y^\ast)} = \dfrac{p_x}{p_y}$.
>
> Conversely, any bundle with positive coordinates on the budget line that satisfies this equation is the unique best affordable bundle.

**Proof.** First, the best bundle is on the budget line: if $p_x x^\ast + p_y y^\ast < w$, the agent could add a little $Y$ and stay within budget, and since $v$ is strictly increasing her utility would rise, a contradiction.

So we may substitute the budget line $y = (w - p_x x)/p_y$ into the utility and maximize a function of one variable,

$$
g(x) = u(x) + v\!\left(\frac{w - p_x x}{p_y}\right), \qquad 0 \le x \le \frac{w}{p_x} .
$$

By the chain rule, the derivative of $v\big((w - p_x x)/p_y\big)$ with respect to $x$ is $v'(y)$ times the derivative of the inside, which is $-p_x/p_y$. Therefore

$$
g'(x) = u'(x) - \frac{p_x}{p_y}\, v'\!\left(\frac{w - p_x x}{p_y}\right) .
$$

At an interior maximum the derivative must be zero (otherwise moving $x$ slightly in the direction of the sign of $g'$ would raise $g$). Setting $g'(x^\ast) = 0$ and writing $y^\ast = (w - p_x x^\ast)/p_y$ gives $u'(x^\ast) = (p_x/p_y)\,v'(y^\ast)$; divide both sides by $p_x$ to get the first form.

For the converse, differentiate once more. Using the chain rule again,

$$
g''(x) = u''(x) + \left(\frac{p_x}{p_y}\right)^{2} v''(y) ,
$$

which is negative because $u'' < 0$ and $v'' \le 0$. (Concave functions need not have second derivatives, but for the functions in this course they do; the general argument uses that a strictly concave function plus a concave function of a linear expression is strictly concave.) A function with $g'' < 0$ has a decreasing derivative, so it can cross zero at most once, and where it does the function has its unique maximum. ∎

The tangency picture says the same thing. The budget line has slope $-p_x/p_y$; the indifference curve has slope $-\mathrm{MRS}$. At the best bundle the highest attainable indifference curve just touches the budget line, so the slopes are equal: $\mathrm{MRS} = p_x/p_y$. Lecture 2 puts it this way: if the market lets you trade $X$ for $Y$ at 3 to 1, you are optimizing when your own marginal tradeoff is also 3 to 1.

### What the hypotheses are doing

The proof assumed an *interior* optimum. If the marginal condition would require a negative quantity, the best choice is at a corner, where the agent consumes none of one good, and then the marginal condition becomes an inequality. Logarithmic utility rules this out, because the marginal utility of a good becomes infinite as its quantity falls to zero, so a little of each good is always worth buying. Quasi-linear utility does not rule it out, and we shall see corners in Section 2.8. The marginal condition also needs differentiability; the staircase utilities of Section 2.4 have kinks, which is why there the condition reads "buy while marginal utility exceeds the price" instead of an equation.

> **Worked example 2.4: optimizing on a budget line**
>
> Take $W(x, y) = \tfrac13 \ln x + \tfrac23 \ln y$, endowment $(6, 10)$ and prices $(2, 1)$ as in Worked example 2.3, so $w = 22$. The marginal condition reads $\dfrac{1/(3x)}{2} = \dfrac{2/(3y)}{1}$, that is $\dfrac{1}{6x} = \dfrac{2}{3y}$. Cross-multiplying gives $3y = 12x$, so $y = 4x$.
>
> Substitute into the budget line $2x + y = 22$: $2x + 4x = 22$, so $x = 11/3$ and $y = 44/3$. The agent sells $6 - 11/3 = 7/3$ units of $X$, receiving $14/3$, and buys $44/3 - 10 = 14/3$ units of $Y$, paying $14/3$. Check the tangency: $\mathrm{MRS} = y/(2x) = (44/3)/(22/3) = 2 = p_x/p_y$.
>
> Notice that she spends $2 \cdot 11/3 = 22/3$ on $X$, exactly one third of her wealth 22, and $44/3$ on $Y$, exactly two thirds. The weights $\tfrac13$ and $\tfrac23$ in the utility function have reappeared as spending shares. Section 2.9 shows this is no coincidence.

<!-- visual:f2-3 -->

The figure shows this agent's choice. The straight line is the budget line $2x + y = 22$ through the endowment $(6, 10)$. Three indifference curves are drawn: one through the endowment, the tangent one through $(11/3, 44/3)$, and one further out that the agent cannot reach. Notice that the endowment's indifference curve cuts the budget line: there are affordable bundles above it, so staying at the endowment is not optimal. At the chosen bundle the curve and the line touch without crossing.

## 2.7 The equilibrium equations, and two ways to shrink them

### Writing equilibrium as a system of equations

We can now say exactly what an equilibrium of the two-good exchange economy is. In Lecture 2's words, equilibrium is a price of $X$, a price of $Y$, and what every person ends up with. Formally:

> **Definition (competitive equilibrium of an exchange economy)**
>
> Given utilities $W^i$ and endowments $e^i$ for $i \in I$, an equilibrium is a list of prices $(p_x, p_y)$, not both zero, and final consumptions $(x^i, y^i)$ for every $i \in I$, such that
>
> (a) each agent's bundle is the best one she can afford at the prices $(p_x, p_y)$, and
>
> (b) every market clears: $\sum_{i \in I} x^i = \sum_{i \in I} e^i_x$ and $\sum_{i \in I} y^i = \sum_{i \in I} e^i_y$.

The four ingredients of Section 2.3 are all here. Price taking: each agent optimizes against fixed prices. Agent optimization: condition (a). Rational expectations: agents act on the correct prices of all goods. Market clearing: condition (b). The symbol $\sum_{i \in I}$ means "add up over all agents".

For two agents $A$ and $B$ with interior optima, Theorem 2.1 turns condition (a) into two equations per agent, and the whole equilibrium becomes six equations in six unknowns $p_x, p_y, x^A, y^A, x^B, y^B$:

$$
\begin{aligned}
&(1)\quad x^A + x^B = e^A_x + e^B_x &&\text{market for } X\\
&(2)\quad y^A + y^B = e^A_y + e^B_y &&\text{market for } Y\\
&(3)\quad p_x x^A + p_y y^A = p_x e^A_x + p_y e^A_y &&\text{budget of } A\\
&(4)\quad p_x x^B + p_y y^B = p_x e^B_x + p_y e^B_y &&\text{budget of } B\\
&(5)\quad \frac{\partial W^A/\partial x}{p_x} = \frac{\partial W^A/\partial y}{p_y} &&\text{marginal condition of } A\\
&(6)\quad \frac{\partial W^B/\partial x}{p_x} = \frac{\partial W^B/\partial y}{p_y} &&\text{marginal condition of } B
\end{aligned}
$$

with the marginal utilities in (5) and (6) evaluated at the agents' own bundles. Lecture 3 says this reduction is the critical insight: an "incredibly complicated" social interaction has become a list of equations that can be handed to a computer. Two observations by Walras, both in Lecture 3, make the list shorter.

### Only relative prices matter

> **Theorem 2.2 (homogeneity of degree zero)**
>
> If $(p_x, p_y)$ together with consumptions $(x^i, y^i)_{i \in I}$ is an equilibrium, then for every number $\lambda > 0$, the prices $(\lambda p_x, \lambda p_y)$ with the *same* consumptions are also an equilibrium.

**Proof.** Prices enter the definition of equilibrium only through the budget sets. Multiplying both prices by $\lambda$ multiplies both sides of the budget inequality $p_x x + p_y y \le p_x e^i_x + p_y e^i_y$ by $\lambda > 0$, which does not change which bundles satisfy it. So every agent faces exactly the same budget set, makes the same best choice, and the market-clearing equations, which do not involve prices at all, still hold. ∎

Lecture 3 compares this to switching from dollars to cents: every price is multiplied by 100, but nothing real changes. Consequence: the model determines only the **relative price** $p_x/p_y$, and we may fix one price at any positive value we like. The good whose price we fix at 1 is called the **numeraire**, and all other prices are measured in units of it. Asked in class whether you can set $p_y$ to any number, Geanakoplos answers that you can; with $p_y = 2$ every price simply doubles.

Theorem 2.2 removes one unknown. It also explains why the six equations cannot have a unique solution: if they have one, they have a whole ray of them. That is not a defect but a signal that one equation must be redundant. Walras found which.

### Walras's law: the last market clears by itself

> **Theorem 2.3 (Walras's law)**
>
> Suppose every agent is on her budget line. Define the **excess demands** $z_x = \sum_i x^i - \sum_i e^i_x$ and $z_y = \sum_i y^i - \sum_i e^i_y$. Then, at any prices, $p_x z_x + p_y z_y = 0$.
>
> In particular, if $p_y > 0$ and the market for $X$ clears ($z_x = 0$), then the market for $Y$ clears too ($z_y = 0$).

**Proof.** Agent $i$'s budget line says $p_x(x^i - e^i_x) + p_y(y^i - e^i_y) = 0$. Add this equation over all agents $i \in I$. The left side becomes

$$
p_x \sum_i (x^i - e^i_x) + p_y \sum_i (y^i - e^i_y) = p_x z_x + p_y z_y ,
$$

and the right side is a sum of zeros. So $p_x z_x + p_y z_y = 0$. If $z_x = 0$ this leaves $p_y z_y = 0$, and dividing by $p_y > 0$ gives $z_y = 0$. ∎

Lecture 3 gives the economic reading. If the $X$ market clears, then collectively the agents spend on $X$ exactly what they collectively receive from selling $X$. Since every agent spends all her income, the rest of the income, which all came from selling $Y$, must collectively be spent on $Y$. So the $Y$ market clears. The argument extends word for word to any number of goods: $\sum_c p_c z_c = 0$, so if all markets but one clear and the last price is positive, the last clears as well.

Walras's law also gives a useful check on any computation: at *any* trial prices, not only equilibrium prices, the value of total excess demand is zero. A computed demand that violates it contains an arithmetic error.

### Five equations in five unknowns

Putting the two observations together: fix $p_y = 1$ (or $p_x = 1$) and drop equation (2). We are left with five equations, (1) and (3) to (6), in five unknowns. That is still a lot, but for our two families of utility functions there is a much faster route: use (3) to (6) to find each agent's demand as a function of the one remaining price, and then solve the single equation (1). This is what Lecture 3 describes as Walras's approach: forget all the other equations, look at demand, and see where demand equals supply.

## 2.8 First computation by hand: quasi-linear utilities

### Deriving the demands

Suppose every agent has a quasi-linear utility of the form

$$
W^i(x, y) = \alpha_i x - \tfrac12 x^2 + y ,
$$

where $\alpha_i > 0$ is a number describing how much agent $i$ likes $X$. The marginal utilities are $\partial W^i/\partial x = \alpha_i - x$ and $\partial W^i/\partial y = 1$. Choose $Y$ as numeraire, $p_y = 1$, and write $p$ for $p_x$. The marginal condition (5) becomes

$$
\frac{\alpha_i - x^i}{p} = \frac{1}{1} \quad\Longleftrightarrow\quad \alpha_i - x^i = p \quad\Longleftrightarrow\quad x^i = \alpha_i - p .
$$

This is agent $i$'s demand for $X$: a straight line falling one-for-one with the price. It does not depend on the agent's wealth at all. That is the special feature of quasi-linear utility: because the marginal utility of $Y$ is a constant 1, every extra unit of wealth is spent on $Y$, and the demand for $X$ is fixed by tastes and price alone. This is the continuous version of the football-ticket buyer who compares marginal utility with the price, with $Y$ playing the role of money.

The demand formula is valid while $0 \le \alpha_i - p$. If $p > \alpha_i$, agent $i$'s marginal utility of the first unit of $X$, which is $\alpha_i$, is below the price; she wants none, and her demand is $0$. Strictly, the demand is $x^i = \max(\alpha_i - p,\ 0)$.

Once $p$ and $x^i$ are known, the budget equation (3) gives $Y$:

$$
y^i = e^i_y + p\,(e^i_x - x^i) .
$$

She ends with her original $Y$, plus the revenue from any $X$ she sold (or minus the cost of any $X$ she bought).

### Clearing the market for X

Suppose there are $n$ agents and every demand is positive at the equilibrium price. Market clearing (1) reads

$$
\sum_{i=1}^{n} (\alpha_i - p) = E_x, \qquad\text{where } E_x = \sum_{i=1}^{n} e^i_x
$$

is the total endowment of $X$. The sum on the left is $\sum_i \alpha_i - n p$, so

$$
p = \frac{\sum_i \alpha_i - E_x}{n} .
$$

A numerical sanity check: if each $\alpha_i = 100$ and each agent owns 30 units of $X$, then $E_x = 30n$ and $p = (100n - 30n)/n = 70$, and each agent demands $100 - 70 = 30$: everyone keeps her endowment, as she should when everyone is identical.

> **Worked example 2.5: a quasi-linear economy solved by hand**
>
> Agent $A$ has $W^A = 60x - \tfrac12 x^2 + y$ and endowment $e^A = (10, 2000)$. Agent $B$ has $W^B = 40x - \tfrac12 x^2 + y$ and endowment $e^B = (50, 500)$.
>
> **Step 1: numeraire.** Set $p_y = 1$ and write $p = p_x$.
>
> **Step 2: demands.** From the marginal conditions, $x^A = 60 - p$ and $x^B = 40 - p$.
>
> **Step 3: clear the $X$ market.** Total $X$ is $10 + 50 = 60$. So $(60 - p) + (40 - p) = 60$, that is $100 - 2p = 60$, and $p = 20$. The formula agrees: $p = (60 + 40 - 60)/2 = 20$.
>
> **Step 4: quantities of $X$.** $x^A = 40$ and $x^B = 20$. Both positive, so the interior formulas were legitimate. Check: $40 + 20 = 60$.
>
> **Step 5: quantities of $Y$ from the budgets.** $y^A = 2000 + 20\,(10 - 40) = 2000 - 600 = 1400$ and $y^B = 500 + 20\,(50 - 20) = 500 + 600 = 1100$.
>
> **Step 6: Walras's law check.** Total $Y$ consumed is $1400 + 1100 = 2500$, which equals the total endowment $2000 + 500$. The $Y$ market clears without our having imposed it.
>
> **Interpretation.** $A$ buys 30 units of $X$ from $B$ at 20 each, paying 600 units of $Y$. At the equilibrium both agents' marginal utility of $X$ equals the price: $60 - 40 = 20$ and $40 - 20 = 20$. Exactly as in the ticket market, the marginal valuations of the two agents are lined up with each other and with the price.

<!-- visual:f2-4 -->

The figure shows the economy of Worked example 2.5 as Walras would draw it. The two thin falling lines are the individual demands $x^A = 60 - p$ and $x^B = \max(40 - p, 0)$. The thick line is their sum, the aggregate demand: it has a kink at $p = 40$, where $B$ drops out, and it equals $100 - 2p$ below that price. The vertical line at 60 is the fixed total supply of $X$. The equilibrium price 20 is where aggregate demand crosses supply. Notice that the supply curve is vertical: in an exchange economy nobody produces anything, so the supply of $X$ is simply what exists.

### Lecture 3's own example

Lecture 3 works the same calculation with $W^A = 100x - \tfrac12 x^2 + y$, $e^A = (4, 5000)$ and $W^B = 30x - \tfrac12 x^2 + y$, $e^B = (80, 1000)$. The demands are $x^A = 100 - p$ and $x^B = 30 - p$, total supply is 84, so $130 - 2p = 84$ and $p = 23$. Then $x^A = 77$ and $x^B = 7$, which indeed add to 84. The lecture stops there and says the $Y$ quantities follow from the budgets; completing that step, $y^A = 5000 + 23(4 - 77) = 5000 - 1679 = 3321$ and $y^B = 1000 + 23(80 - 7) = 1000 + 1679 = 2679$, which add to 6000, the total endowment of $Y$.

### Comparative statics, and a warning

The price formula $p = (\sum_i \alpha_i - E_x)/n$ makes the comparative statics transparent.

- More $X$ in the economy lowers its price: each extra unit of $E_x$ cuts $p$ by $1/n$.
- Stronger tastes for $X$ raise its price: each extra unit of any $\alpha_i$ raises $p$ by $1/n$.
- *Redistributing* $X$ between agents, keeping $E_x$ fixed, changes nothing about the price or the final holdings of $X$. Only the agents' $Y$ changes. This is the quasi-linear version of the ticket-market lesson that the price depends on the marginal valuations, not on who started with what.

The formula carries a warning. It requires every demand to be positive and it requires the price it produces to make sense. Two things can go wrong.

1. **A corner.** If the formula gives $p > \alpha_j$ for some agent $j$, then $j$ demands nothing, the formula with $j$ included is wrong, and you must recompute the price with $j$ removed from the sum (and $n$ reduced by one). Agent $j$ then simply sells all her $X$. The new price is higher than the old one, so $j$ is still out; but it may push another agent out too, in which case repeat the step until every remaining agent has a positive demand.
2. **Satiation.** If $E_x > \sum_i \alpha_i$, the formula gives a negative price. At $p = 0$ every agent would demand $\alpha_i$, and in total they still do not want all the $X$ there is: each is satiated. In the model as written there is then no equilibrium with $p_x > 0$. If agents can throw unwanted goods away at no cost (*free disposal*), the equilibrium has $p_x = 0$, each agent consuming $\alpha_i$, with the surplus discarded. Walras's law still holds: $p_x z_x = 0 \cdot z_x = 0$ even though $z_x < 0$.

There is one more hidden assumption. The budget formula $y^i = e^i_y + p(e^i_x - x^i)$ can produce a negative $y^i$ if an agent buys a lot of $X$ with too little $Y$. The examples in the course give every agent a large endowment of $Y$ precisely so that this does not happen. When it does, the agent hits the corner $y^i = 0$ and her demand for $X$ is limited by her wealth.

## 2.9 Second computation by hand: logarithmic (Cobb–Douglas) utilities

### A more symmetric economy

In the quasi-linear economy, good $Y$ was special: its marginal utility was constant, so it behaved like money and the example was really the football-ticket market in continuous form. Lecture 3's second example removes the special good. Both goods now have diminishing marginal utility, and the two goods enter symmetrically. Geanakoplos credits Irving Fisher at Yale with first insisting on this more symmetric treatment.

Each agent has a logarithmic utility

$$
W^i(x, y) = a_i \ln x + (1 - a_i) \ln y, \qquad 0 < a_i < 1 .
$$

The number $a_i$ measures how much agent $i$ cares about $X$ relative to $Y$. Lecture 3 uses $W^C = \tfrac34 \ln x + \tfrac14 \ln y$ and $W^D = \tfrac23 \ln x + \tfrac13 \ln y$, weights that add to 1. (Weights that do not add to 1 change nothing essential; see Exercise 9.)

### The key property: fixed spending shares

> **Proposition 2.4 (Cobb–Douglas demand)**
>
> An agent with utility $a \ln x + (1 - a) \ln y$, $0 < a < 1$, facing positive prices $p_x, p_y$ with wealth $w > 0$, spends the fraction $a$ of her wealth on $X$ and the fraction $1 - a$ on $Y$: $p_x x = a\,w$ and $p_y y = (1 - a)\,w$, so her demands are $x = \dfrac{a\,w}{p_x}$ and $y = \dfrac{(1 - a)\,w}{p_y}$.

**Proof.** The marginal utilities are $a/x$ and $(1 - a)/y$. Because they tend to infinity as $x$ or $y$ tends to zero (indeed $\ln 0 = -\infty$, so any bundle with a zero coordinate is worse than every bundle with both coordinates positive), the best bundle has both coordinates positive, so Theorem 2.1 applies. The marginal condition is

$$
\frac{a/x}{p_x} = \frac{(1 - a)/y}{p_y} .
$$

Take reciprocals of both sides, which is legal because both sides are positive:

$$
\frac{p_x x}{a} = \frac{p_y y}{1 - a} .
$$

Call this common value $k$. Then $p_x x = a k$ and $p_y y = (1 - a) k$. Adding, and using the budget line $p_x x + p_y y = w$, gives $a k + (1 - a) k = w$, that is, $k = w$. So $p_x x = a w$ and $p_y y = (1 - a) w$. ∎

Lecture 3 calls this "the crucial insight" for log utilities: read the marginal condition as "spending on $X$ relative to $a$ equals spending on $Y$ relative to $1 - a$", and since total spending is all of wealth, the shares are $a$ and $1 - a$. Worked example 2.4 already showed it: weights $\tfrac13$, $\tfrac23$ produced spending $22/3$ and $44/3$ out of 22.

Geanakoplos tells the origin of the name. As he recounts it, a Senator Douglas from Illinois had noticed that labor seemed always to receive a roughly constant share, two thirds or three quarters, of income, with capital getting the rest, and asked his college mathematics teacher, Cobb, for a utility function with the property that a fixed share of money is always spent on each good. The result, the sum of logarithms, became the Cobb–Douglas function. Beyond the course: the economist Paul Douglas and the mathematician Charles Cobb published the function in 1928 as a *production* function relating output to labor and capital, years before Douglas entered the Senate; the fixed-share property is the same in both uses.

### Solving for the equilibrium price

With $Y$ as numeraire ($p_y = 1$) and $p = p_x$, agent $i$'s wealth is $w^i = p\,e^i_x + e^i_y$ and her demand for $X$ is

$$
x^i(p) = \frac{a_i\,(p\,e^i_x + e^i_y)}{p} .
$$

By Walras's law it is enough to clear the $X$ market, $\sum_i x^i(p) = E_x$. Multiply both sides by $p$:

$$
\sum_i a_i\,(p\,e^i_x + e^i_y) = p\,E_x .
$$

Expand the left side and collect the terms containing $p$:

$$
p \sum_i a_i e^i_x + \sum_i a_i e^i_y = p \sum_i e^i_x
\quad\Longleftrightarrow\quad
\sum_i a_i e^i_y = p \sum_i (1 - a_i)\, e^i_x .
$$

> **Proposition 2.5 (equilibrium price with Cobb–Douglas utilities)**
>
> In a two-good exchange economy where agent $i$ has utility $a_i \ln x + (1 - a_i)\ln y$ with $0 < a_i < 1$, and where both goods are present in positive total amounts, there is exactly one equilibrium relative price,
>
> $\dfrac{p_x}{p_y} = \dfrac{\sum_i a_i\, e^i_y}{\sum_i (1 - a_i)\, e^i_x}$.

The derivation above proves it: the equation for $p$ is linear with a positive coefficient, so it has exactly one solution. (The denominator is positive because $E_x > 0$ and each $1 - a_i > 0$; the numerator is positive because $E_y > 0$ and each $a_i > 0$.)

The formula has a clean economic reading. The numerator $\sum_i a_i e^i_y$ is the value (in units of $Y$) that agents spend on $X$ out of the wealth they hold *as $Y$*. The denominator times $p$, $\sum_i (1 - a_i)\,p\,e^i_x$, is the value they spend on $Y$ out of the wealth they hold *as $X$*. In equilibrium these two cross-flows must balance: the money moving from $Y$ into $X$ equals the money moving from $X$ into $Y$. The rest of each agent's spending stays within the good she already owns and needs no trade.

> **Worked example 2.6: a Cobb–Douglas economy solved by hand**
>
> Agent $C$ has $W^C = \tfrac12 \ln x + \tfrac12 \ln y$ and endowment $e^C = (3, 1)$. Agent $D$ has $W^D = \tfrac14 \ln x + \tfrac34 \ln y$ and endowment $e^D = (1, 3)$. Total endowments: $E_x = 4$, $E_y = 4$.
>
> **Step 1: numeraire.** Set $p_y = 1$, $p = p_x$.
>
> **Step 2: wealths.** $w^C = 3p + 1$ and $w^D = p + 3$.
>
> **Step 3: demands for $X$.** $x^C = \tfrac12 (3p + 1)/p$ and $x^D = \tfrac14 (p + 3)/p$.
>
> **Step 4: clear the $X$ market.** $\tfrac12(3p + 1)/p + \tfrac14(p + 3)/p = 4$. Multiply by $p$: $\tfrac32 p + \tfrac12 + \tfrac14 p + \tfrac34 = 4p$. Collect: $\tfrac54 = 4p - \tfrac74 p = \tfrac94 p$. So $p = 5/9$. Proposition 2.5 agrees: $(\tfrac12 \cdot 1 + \tfrac14 \cdot 3)/(\tfrac12 \cdot 3 + \tfrac34 \cdot 1) = \tfrac54 / \tfrac94 = \tfrac59$.
>
> **Step 5: allocations.** $w^C = 3 \cdot \tfrac59 + 1 = \tfrac83$ and $w^D = \tfrac59 + 3 = \tfrac{32}{9}$. Then $x^C = \tfrac12 \cdot \tfrac83 \big/ \tfrac59 = \tfrac{12}{5}$, $y^C = \tfrac12 \cdot \tfrac83 = \tfrac43$, $x^D = \tfrac14 \cdot \tfrac{32}{9} \big/ \tfrac59 = \tfrac85$ and $y^D = \tfrac34 \cdot \tfrac{32}{9} = \tfrac83$.
>
> **Step 6: checks.** $X$: $\tfrac{12}{5} + \tfrac85 = 4$. $Y$: $\tfrac43 + \tfrac83 = 4$, cleared by Walras's law. Marginal rates of substitution: for $C$, $\mathrm{MRS} = \dfrac{(1/2)/x}{(1/2)/y} = \dfrac{y}{x} = \dfrac{4/3}{12/5} = \dfrac59$; for $D$, $\mathrm{MRS} = \dfrac{(1/4)/x}{(3/4)/y} = \dfrac{y}{3x} = \dfrac{8/3}{24/5} = \dfrac59$. Both equal the price ratio.
>
> **Interpretation.** $C$ sells $3 - \tfrac{12}{5} = \tfrac35$ of $X$, worth $\tfrac35 \cdot \tfrac59 = \tfrac13$, and buys $\tfrac43 - 1 = \tfrac13$ of $Y$. $D$ does the reverse. Even though $C$ is the agent who likes $X$ more (weight $\tfrac12$ against $\tfrac14$), she sells some of it, because she started with so much of it that at the margin she values the last units of $X$ less than the market does.

### Lecture 3's own example

Lecture 3 solves $W^C = \tfrac34 \ln x + \tfrac14 \ln y$, $e^C = (2, 1)$ and $W^D = \tfrac23 \ln x + \tfrac13 \ln y$, $e^D = (1, 2)$ the same way. With $p_y = 1$ the market-clearing equation becomes $\tfrac32 p + \tfrac34 + \tfrac23 p + \tfrac43 = 3p$; Geanakoplos collects $\tfrac56 p = \tfrac{25}{12}$ on the board and gets $p_x = \tfrac52$. Proposition 2.5 confirms it: $(\tfrac34 \cdot 1 + \tfrac23 \cdot 2)/(\tfrac14 \cdot 2 + \tfrac13 \cdot 1) = \tfrac{25}{12} / \tfrac56 = \tfrac52$. With $p_x = \tfrac52$ the wealths are $6$ for $C$ and $\tfrac92$ for $D$, giving $x^C = \tfrac34 \cdot 6 / \tfrac52 = 1.8$ (the value the lecture's spreadsheet reports), $x^D = 1.2$, and $y^C = y^D = 1.5$.

### The excess demand function

It helps to look at the single equation we solved as a function. Define the **excess demand** for $X$ at price $p$ (with $p_y = 1$):

$$
z_x(p) = \sum_i x^i(p) - E_x = \frac{\sum_i a_i e^i_y}{p} - \sum_i (1 - a_i)\, e^i_x .
$$

(Divide the market-clearing equation by $p$ to see the second form.) In Worked example 2.6, $z_x(p) = \dfrac{5/4}{p} - \dfrac94$. Equilibrium is a zero of $z_x$. Because $z_x$ is strictly decreasing, positive for small $p$ (when $X$ is cheap everybody wants it) and negative for large $p$, it has exactly one zero. The excess demand for $Y$ is determined by Walras's law: $z_y(p) = -p\,z_x(p)$.

<!-- visual:i2-2 -->

The interactive lets you play the role of the Paris Bourse's price-setter for any two-agent Cobb–Douglas economy. Set the tastes and endowments, then announce a price for $X$. The display shows each agent's demanded bundle on her budget line, the excess demands for both goods, and the Walras's-law check $p\,z_x + z_y$, which stays at zero for *every* price you announce, not just the equilibrium. Notice that when $z_x > 0$ (too many buyers of $X$), raising the price is the right correction, and that the excess demand for $Y$ always has the opposite sign.

## 2.10 Computing equilibrium by computer

### Why a computer method is needed

The two families of utility functions were chosen so that the demands come out in closed form. With other utilities, more agents or more goods, you cannot solve by inspection. Lecture 3 ends by solving the Cobb–Douglas example in Excel in a few minutes, and Geanakoplos tells the class they will do the same in problem sets. The method is general and worth understanding precisely.

### Step 1: residuals

Write every equilibrium equation in the form "left side minus right side $= 0$". The left side minus the right side is called the **residual** of the equation. A list of trial values for the endogenous variables is an equilibrium exactly when every residual is zero. For the two-agent Cobb–Douglas economy, the six residuals are

$$
\begin{aligned}
r_1 &= x^C + x^D - (e^C_x + e^D_x)\\
r_2 &= y^C + y^D - (e^C_y + e^D_y)\\
r_3 &= p_x e^C_x + p_y e^C_y - (p_x x^C + p_y y^C)\\
r_4 &= p_x e^D_x + p_y e^D_y - (p_x x^D + p_y y^D)\\
r_5 &= \frac{a_C}{p_x x^C} - \frac{1 - a_C}{p_y y^C}\\
r_6 &= \frac{a_D}{p_x x^D} - \frac{1 - a_D}{p_y y^D} .
\end{aligned}
$$

The last two are the marginal conditions $\tfrac{a/x}{p_x} = \tfrac{(1-a)/y}{p_y}$ with everything moved to one side, as in the lecture's spreadsheet.

### Step 2: squared error

Add up the squares:

$$
S = r_1^2 + r_2^2 + r_3^2 + r_4^2 + r_5^2 + r_6^2 .
$$

Each square is non-negative, so $S \ge 0$, and $S = 0$ if and only if every residual is zero. Finding an equilibrium is therefore the same as finding a point where $S$ reaches its smallest possible value, zero. Lecture 3 points this out: once the sum of squares becomes zero, every equation above it must hold.

### Step 3: fix the numeraire and minimize

By Theorem 2.2 we fix one price, say $p_x = 1$, and let the computer search over the remaining five unknowns. Lecture 3 does exactly this: it starts from the deliberately bad guess that both prices are 1 and that each agent consumes her endowment, and asks Excel's Solver to minimize $S$ by changing the five cells. At that starting guess the budget and market residuals are automatically zero (consuming your endowment is affordable and clears the markets) but the marginal residuals are not: the agents are not optimizing.

Here is the same computation for Worked example 2.6, written in Python with SciPy's least-squares routine instead of a spreadsheet:

```python
from scipy.optimize import least_squares

a_C, e_C = 0.5, (3.0, 1.0)
a_D, e_D = 0.25, (1.0, 3.0)
p_x = 1.0                                   # numeraire

def residuals(v):
    p_y, x_C, y_C, x_D, y_D = v
    return [x_C + x_D - (e_C[0] + e_D[0]),                  # market for X
            y_C + y_D - (e_C[1] + e_D[1]),                  # market for Y
            p_x*e_C[0] + p_y*e_C[1] - (p_x*x_C + p_y*y_C),  # budget of C
            p_x*e_D[0] + p_y*e_D[1] - (p_x*x_D + p_y*y_D),  # budget of D
            a_C/(p_x*x_C) - (1 - a_C)/(p_y*y_C),            # marginal condition of C
            a_D/(p_x*x_D) - (1 - a_D)/(p_y*y_D)]            # marginal condition of D

guess = [1.0, 3.0, 1.0, 1.0, 3.0]           # p_y = 1, everyone keeps her endowment
sol = least_squares(residuals, guess)
print(sol.x)                                # about [1.8, 2.4, 1.3333, 1.6, 2.6667]
```

At the starting guess the residuals are $r_1 = r_2 = r_3 = r_4 = 0$, $r_5 = \tfrac{1/2}{3} - \tfrac{1/2}{1} = -\tfrac13$ and $r_6 = \tfrac{1/4}{1} - \tfrac{3/4}{3} = 0$, so $S = \tfrac19$. Agent $D$ happens to be optimizing already at those prices; agent $C$ is not: she has too much $X$ relative to its price. The routine drives $S$ to zero at $p_y = 1.8$ with the consumptions $(2.4, \tfrac43)$ and $(1.6, \tfrac83)$. Compare with the hand solution: there $p_x/p_y = 5/9$; here $p_x/p_y = 1/1.8 = 5/9$. The prices differ by the factor $9/5$, the consumptions are identical, exactly as Theorem 2.2 predicts. In the same way, the lecture's spreadsheet, with $p_x$ fixed at 1, returns $p_y = 0.4$ for the lecture's example, which is the hand answer $p_x/p_y = 5/2$ rescaled.

### Why the numeraire must be fixed, and other practical points

If you let the computer search over all six unknowns, the minimum $S = 0$ is reached along a whole ray of price vectors (every rescaling of a solution is a solution, Theorem 2.2), so the equations no longer pin down a single point and the search can drift along the ray, towards prices near zero or very large where divisions become numerically unreliable. Fixing one price pins the solution down.

Geanakoplos warns that Solver "is not very smart about searching" and sometimes never finds an answer. A search that stops with $S > 0$ has not proved that no equilibrium exists; it has only failed to find one, perhaps because it stalled in a local dip of $S$ or wandered into a region where a logarithm or a division is undefined. Good practice is to start from a sensible guess (endowments are a fine choice), to keep quantities and prices positive, and always to check the final residuals.

### A second route: one equation in one unknown

Walras's law and the closed-form demands reduce the whole problem to the single equation $z_x(p) = 0$. A one-dimensional equation with a continuous, decreasing left side can be solved by **bisection**: find a price where $z_x > 0$ and one where $z_x < 0$, test the midpoint, keep the half-interval where the sign changes, and repeat. Each step halves the interval, so twenty steps pin the price down to within one millionth of the starting width. In Worked example 2.6, $z_x(0.1) = 12.5 - 2.25 > 0$ and $z_x(1) = 1.25 - 2.25 < 0$, so the equilibrium lies between 0.1 and 1, and bisection homes in on $5/9 \approx 0.5556$.

### A third route: the auctioneer's groping

The Paris Bourse procedure described in Lecture 2 suggests a third method, *tâtonnement*: announce a price, see the excess demand, and raise the price if demand exceeds supply, lower it if supply exceeds demand. As an algorithm,

$$
p_{k+1} = p_k + \lambda\, z_x(p_k),
$$

where $k = 0, 1, 2, \ldots$ counts rounds and $\lambda > 0$ is the size of the adjustment. For Worked example 2.6 with $p_0 = 1$ and $\lambda = 0.2$:

| round $k$ | price $p_k$ | excess demand $z_x(p_k)$ |
|---|---|---|
| 0 | 1.0000 | −1.0000 |
| 1 | 0.8000 | −0.6875 |
| 2 | 0.6625 | −0.3632 |
| 3 | 0.5899 | −0.1308 |
| 4 | 0.5637 | −0.0325 |
| 5 | 0.5572 | −0.0066 |
| 6 | 0.5559 | −0.0013 |
| 7 | 0.5556 | −0.0002 |

The price falls towards $5/9 \approx 0.5556$ and the excess supply shrinks to almost nothing. Like the market in the classroom, the procedure finds the price without anyone knowing the others' tastes: at each round only the total excess demand is needed.

The analogy with a real auctioneer has limits. In the algorithm no trade takes place until the price has settled; in a real market people trade at the wrong prices along the way, which changes their endowments for the next round. And the adjustment can fail. With $\lambda = 0.5$ in the same economy the price jumps from 1 to 0.5, then to 0.625, then back to 0.5, and cycles forever (Exercise 16 asks you to explain why). Beyond the course: Herbert Scarf constructed a classic three-good exchange economy, with a unique equilibrium, in which the continuous-time version of tâtonnement circles around the equilibrium forever instead of approaching it. Existence of equilibrium (Section 2.2) is guaranteed; that a particular groping process finds it is not.

## 2.11 What the computations teach, and where the method goes next

### Everyone's marginal tradeoff is the same

In both worked examples every agent's marginal rate of substitution equalled the same price ratio: $20$ for both agents in Worked example 2.5, $5/9$ for both in Worked example 2.6. That is forced by the equations. Each agent sets her own $\mathrm{MRS}$ equal to $p_x/p_y$, and all face the same prices, so all end with the *same* marginal tradeoff between the goods. If two agents' marginal tradeoffs differed, they could trade a little with each other and both gain. In equilibrium no such mutually beneficial small trade remains. Chapter 3 turns this observation into the theorem that equilibrium is *Pareto efficient*.

### Two examples that differ in an important way

Lecture 3 closes with a warning about the two examples. The quasi-linear one is special: like the football-ticket market, its equilibrium maximizes the *sum* of the agents' utilities. The Cobb–Douglas one does not, and there is no reason it should. The nineteenth-century argument that markets are good because they maximize total utility therefore fails in an example as simple as Worked example 2.6, and a different criterion, Pareto efficiency, is needed. Chapter 3 develops that criterion, and the course then argues that once financial assets are added, even Pareto efficiency should not be expected automatically.

### Comparative statics in the computed economies

The closed-form answers make comparative statics a matter of reading formulas. In the Cobb–Douglas economy, Proposition 2.5 shows that:

- Multiplying *every* endowment by the same factor $t > 0$ multiplies the numerator and denominator by $t$ and leaves the relative price unchanged; each agent's wealth and consumption are multiplied by $t$. This is the sense of Geanakoplos's answer to a student in Lecture 3 that doubling everybody's endowment changes nothing: prices stay put, and each agent simply gets twice as much of what she had.
- Changing *one* agent's endowment, or the endowment of one good, generally changes the price. More $X$ (a larger denominator) makes $X$ cheaper relative to $Y$; more $Y$ makes $X$ dearer. Exercise 13 computes an example.
- A stronger taste for $X$ (larger $a_i$) raises the numerator and lowers the denominator, so $X$ becomes dearer (unless agent $i$ owns nothing, in which case her taste does not matter).

### Running the computed model backwards

Because every agent's $\mathrm{MRS}$ equals the price ratio, an observed price tells you each agent's marginal tradeoff, even without knowing her utility function. This is the inverse use of a model from Section 2.2, and it is how finance reads market prices: the price of an asset reveals how the marginal investors value it.

### From goods to assets

Lecture 2 lists the generalizations the course needs: many commodities, many units of each, and then financial things, stocks and bonds. Lecture 3's overview states the plan: the same method of computation will be extended to compute equilibrium in financial economies with stocks, bonds and other financial assets. The ingredients will not change. The agents will still have utilities and endowments; a stock's dividends or a bond's payments will be fed into the agents' endowments and budget sets; and equilibrium will still be a solution of budget equations, marginal conditions and market-clearing equations. Geanakoplos's warning from Lecture 2 is worth repeating: the budget set seems obvious now, but when it reappears in a financial problem it is the step students most often get wrong. Chapter 3 takes the first step by treating the same good at two different dates as two different commodities.

## 2.12 Exercises

1. **(Concept)** In the two-good exchange economy of Section 2.5, classify each item as exogenous or endogenous, with a one-sentence reason: (a) agent $i$'s endowment $e^i_x$; (b) the price $p_y$; (c) agent $i$'s final consumption $x^i$; (d) the taste parameter $a_i$ in a Cobb–Douglas utility; (e) the amount of $X$ that agent $i$ sells; (f) agent $i$'s wealth $w^i$.
2. **(Computation)** Demand for a good is $D(p) = 120 - 3p$ and supply is $S(p) = 20 + 2p$. (a) Find the equilibrium price and quantity. (b) The demand intercept rises from 120 to 135. Find the new equilibrium. (c) By how much would demand have risen at the old price, by how much does the traded quantity rise, and how much of the extra demand is choked off by the price rise?
3. **(Computation)** Six buyers have reservation prices 45, 38, 33, 29, 21, 15 and six sellers, each holding one ticket, have reservation prices 8, 14, 19, 27, 34, 40. Find the number of tickets traded, the interval of market-clearing prices, and the total gain from trade. Verify that after trade the tickets are held by the six people with the highest valuations.
4. **(Concept)** Start again from the market of Exercise 3 and make each change separately. Find the new quantity traded and clearing interval, and say which traders are marginal. (a) The top buyer's value rises from 45 to 60. (b) A new buyer with value 28 arrives. (c) The seller with value 27 changes her value to 30. (d) A new seller with value 20 arrives.
5. **(Computation)** A buyer has welfare $U(x) + M$, where $M$ is money and his total utilities for $x = 1, 2, 3, 4, 5$ units are 30, 55, 75, 90, 100 (and $U(0) = 0$). (a) List his marginal utilities. (b) How many units does he buy at prices 35, 22 and 12? (c) At price 22, compare his net gain from buying 1, 2 and 3 units. (d) Which five single-unit buyers would behave, together, exactly as he does?
6. **(Computation)** (a) For $u(x) = 80x - \tfrac12 x^2$ find $u'$ and $u''$, the satiation point, and the exact increase in $u$ from $x = 20$ to $x = 21$; compare with $u'(20.5)$. (b) For $v(x) = \tfrac25 \ln x$ find $v'$ and $v''$, and compute the increase in $v$ from 1 to 2 and from 2 to 3. Explain how both parts show diminishing marginal utility.
7. **(Computation)** An agent is endowed with $(4, 12)$ and faces prices $p_x = 3$, $p_y = 2$. (a) Find her wealth, the budget line, its intercepts and slope. (b) For each of the bundles $(6, 9)$, $(2, 15)$ and $(7, 8)$, say whether it is affordable and, if it is on the budget line, describe the trade that reaches it and check that purchases equal sales. (c) What happens to the budget line if both prices double?
8. **(Proof)** Let $W(x, y)$ be any differentiable utility function, not necessarily separable, with $\partial W/\partial y > 0$ everywhere. Prove that if the best affordable bundle $(x^\ast, y^\ast)$ at positive prices has $x^\ast > 0$ and $y^\ast > 0$, then it lies on the budget line and $\dfrac{\partial W/\partial x}{\partial W/\partial y} = \dfrac{p_x}{p_y}$ there.
9. **(Derivation)** (a) For $W(x, y) = a \ln x + b \ln y$ with $a, b > 0$ (not necessarily $a + b = 1$), show that the agent spends the fraction $a/(a + b)$ of her wealth on $X$. (b) Show that the indifference curves of $\tfrac13 \ln x + \tfrac23 \ln y$ are exactly the curves $x y^2 = \text{constant}$, and explain why the utility functions $\tfrac13 \ln x + \tfrac23 \ln y$ and $x y^2$ must produce the same demands.
10. **(Computation)** Agent $A$ has $W^A = 50x - \tfrac12 x^2 + y$ and endowment $(10, 1000)$; agent $B$ has $W^B = 30x - \tfrac12 x^2 + y$ and endowment $(20, 1000)$. Find the equilibrium relative price $p_x/p_y$ and all four consumptions. Check both markets and both marginal conditions.
11. **(Computation: edge cases)** Keep the utilities of Exercise 10. (a) Suppose instead that the endowments are $(5, 1000)$ for $A$ and $(5, 1000)$ for $B$. Show that the formula $p = (\sum \alpha_i - E_x)/n$ gives a price at which $B$'s demand would be negative, then find the true equilibrium and all consumptions. (b) Suppose the endowments of $X$ total 100. What goes wrong, and what is the equilibrium if goods can be discarded at no cost?
12. **(Computation)** (Adapted from Lecture 3.) Agent $C$ has $W^C = \tfrac34 \ln x + \tfrac14 \ln y$ and endowment $(2, 1)$; agent $D$ has $W^D = \tfrac23 \ln x + \tfrac13 \ln y$ and endowment $(1, 2)$. (a) With $p_y = 1$, find $p_x$ by clearing the $X$ market. (b) Find all four consumptions and check the $Y$ market. (c) Restate the equilibrium with $p_x = 1$ instead.
13. **(Computation)** In the economy of Worked example 2.6, (a) double agent $C$'s endowment to $(6, 2)$, leaving $D$'s at $(1, 3)$, and find the new equilibrium price and consumptions; (b) instead double both agents' endowments, and show that the price is unchanged while every consumption doubles. In (a), did the relative price of $X$ rise or fall, and why?
14. **(Proof)** Consider an exchange economy with agents $i = 1, \ldots, n$ and goods $c = 1, \ldots, m$, prices $p_1, \ldots, p_m$ and excess demands $z_c = \sum_i (x^i_c - e^i_c)$. (a) Prove that if every agent is on her budget line, $\sum_{c=1}^{m} p_c z_c = 0$. (b) Deduce that if markets $1, \ldots, m - 1$ clear and $p_m > 0$, market $m$ clears. (c) Show by the satiation example of Exercise 11(b) that the conclusion of (b) can fail when the remaining price is zero.
15. **(Computation)** Three agents have Cobb–Douglas utilities with $a_1 = \tfrac12$, $a_2 = \tfrac13$, $a_3 = \tfrac34$ (the weight on $X$; the weight on $Y$ is $1 - a_i$) and endowments $(2, 0)$, $(0, 3)$, $(1, 1)$. Find the equilibrium relative price and all six consumptions, and check both markets.
16. **(Application: price adjustment)** For the economy of Worked example 2.6, $z_x(p) = \dfrac{5/4}{p} - \dfrac94$ (with $p_y = 1$). (a) Run three rounds of tâtonnement $p_{k+1} = p_k + \lambda z_x(p_k)$ from $p_0 = 1$ with $\lambda = 0.5$ and show that the price cycles. (b) Near the equilibrium $p^\ast = 5/9$, use the approximation $z_x(p) \approx z_x'(p^\ast)(p - p^\ast)$ to show that $p_{k+1} - p^\ast \approx (1 + \lambda z_x'(p^\ast))(p_k - p^\ast)$, and find the range of $\lambda$ for which the procedure converges when started close to $p^\ast$. (c) Why does $\lambda = 0.5$ fail?
17. **(Application: computing by computer)** For the economy of Exercise 10, with $p_y = 1$ fixed: (a) list the five unknowns and write the six residuals in the style of Section 2.10, writing the marginal conditions as $\dfrac{\alpha_i - x^i}{p_x} - \dfrac{1}{p_y}$; (b) evaluate every residual and the sum of squares $S$ at the starting guess $p_x = 1$, consumptions equal to endowments; (c) verify that all six residuals vanish at your answer to Exercise 10; (d) explain why a solver that reports $S > 0$ has not shown that no equilibrium exists.

### Solutions

> **Solution 2.1**
>
> (a) Exogenous: the endowment is given to the agent before the model starts. (b) Endogenous: prices are what the model must explain. (c) Endogenous: final consumption is chosen by the agent in response to prices. (d) Exogenous: tastes are part of the data describing the agent. (e) Endogenous: the amount sold is $e^i_x - x^i$, the difference between an exogenous and an endogenous variable, so it is determined by the model. (f) Endogenous: $w^i = p_x e^i_x + p_y e^i_y$ depends on the endogenous prices, even though the quantities in it are exogenous. The same endowment is worth more or less depending on the equilibrium prices.

> **Solution 2.2**
>
> (a) Setting $120 - 3p = 20 + 2p$ gives $5p = 100$, so $p = 20$ and $q = 120 - 60 = 60$. Check: $S(20) = 20 + 40 = 60$.
>
> (b) $135 - 3p = 20 + 2p$ gives $5p = 115$, $p = 23$, $q = 135 - 69 = 66$. Check: $S(23) = 20 + 46 = 66$.
>
> (c) At the old price 20, demand would have been $135 - 60 = 75$, a rise of 15. The traded quantity rises only from 60 to 66, by 6. The price rise of 3 cuts demand by $3 \times 3 = 9$, which is the part choked off; $15 - 9 = 6$. The equilibrium effect is less than half of the direct effect.

> **Solution 2.3**
>
> Pair the sorted lists: $45 \ge 8$, $38 \ge 14$, $33 \ge 19$, $29 \ge 27$, but $21 < 34$. So $q = 4$ tickets trade.
>
> Clearing interval: $\max(r_{(5)}, c_{(4)}) = \max(21, 27) = 27$ and $\min(r_{(4)}, c_{(5)}) = \min(29, 34) = 29$, so $27 \le p \le 29$. Check at $p = 28$: buyers above 28 are 45, 38, 33, 29 (demand 4); sellers below 28 are 8, 14, 19, 27 (supply 4).
>
> Gain from trade: $(45 + 38 + 33 + 29) - (8 + 14 + 19 + 27) = 145 - 68 = 77$.
>
> After trade the tickets are held by buyers 45, 38, 33, 29 and by the sellers who did not sell, 34 and 40. The six highest of all twelve valuations are 45, 40, 38, 34, 33, 29; the next is 27. They match.

> **Solution 2.4**
>
> (a) Nothing changes: $q = 4$ and the interval is $[27, 29]$. The top buyer is not marginal.
>
> (b) Buyers sorted: 45, 38, 33, 29, 28, 21, 15. Pairing with sellers 8, 14, 19, 27, 34, 40: the fifth pair is $28 < 34$, so still $q = 4$. The interval is $[\max(28, 27), \min(29, 34)] = [28, 29]$. The new buyer does not trade, but as the first excluded buyer she becomes marginal and raises the bottom of the price interval from 27 to 28.
>
> (c) Sellers sorted: 8, 14, 19, 30, 34, 40. Now the fourth pair is $29 < 30$, so $q = 3$. The interval is $[\max(r_{(4)}, c_{(3)}), \min(r_{(3)}, c_{(4)})] = [\max(29, 19), \min(33, 30)] = [29, 30]$. The marginal traders are buyer 29 (now excluded) and seller 30 (now excluded). One fewer ticket trades and the price rises.
>
> (d) Sellers sorted: 8, 14, 19, 20, 27, 34, 40. Fourth pair $29 \ge 20$, fifth pair $21 < 27$: $q = 4$. Interval $[\max(21, 20), \min(29, 27)] = [21, 27]$. The new seller sells, the seller with value 27 is pushed out and becomes marginal, and the price interval falls.

> **Solution 2.5**
>
> (a) Marginal utilities: $30$, $55 - 30 = 25$, $75 - 55 = 20$, $90 - 75 = 15$, $100 - 90 = 10$.
>
> (b) He buys every unit whose marginal utility exceeds the price. At 35: none. At 22: two units (30 and 25 exceed 22, 20 does not). At 12: four units (30, 25, 20, 15 exceed 12, 10 does not).
>
> (c) At price 22: one unit gives $30 - 22 = 8$; two give $55 - 44 = 11$; three give $75 - 66 = 9$. Two is best.
>
> (d) Five buyers with single-unit reservation prices 30, 25, 20, 15, 10. At any price, the number of them who buy equals the number of units he buys.

> **Solution 2.6**
>
> (a) $u'(x) = 80 - x$ and $u''(x) = -1 < 0$. Marginal utility is zero at $x = 80$, the satiation point. $u(21) = 1680 - 220.5 = 1459.5$ and $u(20) = 1600 - 200 = 1400$, so the increase is $59.5$, which equals $u'(20.5) = 80 - 20.5 = 59.5$.
>
> (b) $v'(x) = \tfrac{2}{5x}$ and $v''(x) = -\tfrac{2}{5x^2} < 0$. From 1 to 2: $\tfrac25 \ln 2 \approx 0.2773$. From 2 to 3: $\tfrac25 \ln \tfrac32 \approx 0.1622$.
>
> In both cases the second derivative is negative, so the marginal utility falls as consumption rises; in (b) the same one-unit increase adds less utility the second time.

> **Solution 2.7**
>
> (a) $w = 3 \cdot 4 + 2 \cdot 12 = 36$. Budget line $3x + 2y = 36$, intercepts $x = 12$ and $y = 18$, slope $-3/2$.
>
> (b) $(6, 9)$ costs $18 + 18 = 36$: on the line. She buys 2 units of $X$ for 6 and sells 3 units of $Y$ for 6. $(2, 15)$ costs $6 + 30 = 36$: on the line. She sells 2 units of $X$ for 6 and buys 3 units of $Y$ for 6; in signed form $3(2 - 4) + 2(15 - 12) = -6 + 6 = 0$. $(7, 8)$ costs $21 + 16 = 37 > 36$: not affordable.
>
> (c) Wealth doubles to 72 and the line becomes $6x + 4y = 72$, which is the same line (divide by 2). Nothing about her opportunities changes: this is Theorem 2.2 for a single agent.

> **Solution 2.8**
>
> On the budget line: if $p_x x^\ast + p_y y^\ast < w$, a slightly larger $y$ is still affordable and, since $\partial W/\partial y > 0$ makes $W$ strictly increasing in $y$, gives higher utility, contradicting optimality.
>
> So the best bundle maximizes $g(x) = W\big(x,\ (w - p_x x)/p_y\big)$ over $0 \le x \le w/p_x$, and $x^\ast$ is interior. By the chain rule for a function of two variables, each depending on $x$, $g'(x) = \dfrac{\partial W}{\partial x} + \dfrac{\partial W}{\partial y} \cdot \dfrac{d}{dx}\Big(\dfrac{w - p_x x}{p_y}\Big) = \dfrac{\partial W}{\partial x} - \dfrac{p_x}{p_y}\,\dfrac{\partial W}{\partial y}$.
>
> At an interior maximum $g'(x^\ast) = 0$, so $\partial W/\partial x = (p_x/p_y)\,\partial W/\partial y$ at $(x^\ast, y^\ast)$. Because $\partial W/\partial y > 0$ by hypothesis, we may divide by it to get $\mathrm{MRS} = p_x/p_y$. This is a necessary condition only; sufficiency needs extra assumptions such as those of Theorem 2.1.

> **Solution 2.9**
>
> (a) The marginal condition is $\dfrac{a/x}{p_x} = \dfrac{b/y}{p_y}$, so $\dfrac{p_x x}{a} = \dfrac{p_y y}{b} = k$. Then $p_x x = a k$, $p_y y = b k$, and the budget line gives $(a + b)k = w$, so $k = w/(a + b)$ and $p_x x = \dfrac{a}{a + b}\,w$.
>
> (b) $\tfrac13 \ln x + \tfrac23 \ln y = \tfrac13 \ln(x y^2)$. This equals a constant $k$ exactly when $x y^2 = e^{3k}$, a constant. Since $t \mapsto \tfrac13 \ln t$ is strictly increasing, $\tfrac13 \ln(xy^2)$ ranks every pair of bundles exactly as $x y^2$ does, so the best affordable bundle is the same for both. Demands depend only on the ranking of bundles, not on the numbers attached to them.

> **Solution 2.10**
>
> Set $p_y = 1$, $p = p_x$. Demands: $x^A = 50 - p$, $x^B = 30 - p$. Total $X$ is 30, so $80 - 2p = 30$ and $p = 25$. Then $x^A = 25$ and $x^B = 5$, both positive.
>
> Budgets: $y^A = 1000 + 25\,(10 - 25) = 1000 - 375 = 625$ and $y^B = 1000 + 25\,(20 - 5) = 1000 + 375 = 1375$.
>
> Checks: $25 + 5 = 30$; $625 + 1375 = 2000$. Marginal conditions: $(50 - 25)/25 = 1 = 1/p_y$ and $(30 - 5)/25 = 1$. Agent $A$ buys 15 units of $X$ from $B$ for 375 units of $Y$.

> **Solution 2.11**
>
> (a) $E_x = 10$. The formula gives $p = (50 + 30 - 10)/2 = 35$, at which $x^B = 30 - 35 = -5 < 0$: impossible. So $B$ is at the corner $x^B = 0$. With only $A$ demanding, $50 - p = 10$ gives $p = 40$; check that $B$ indeed wants nothing: her marginal utility of the first unit is $30 < 40$. Consumptions: $x^A = 10$, $x^B = 0$, $y^A = 1000 + 40\,(5 - 10) = 800$, $y^B = 1000 + 40 \cdot 5 = 1200$. Total $Y$: 2000.
>
> (b) With $E_x = 100$ the formula gives $p = (80 - 100)/2 = -10$, a negative price. Even at $p = 0$ the agents want only $50 + 30 = 80$ units: they are satiated. No equilibrium has $p_x > 0$. With free disposal the equilibrium is $p_x = 0$, $x^A = 50$, $x^B = 30$, and the remaining 20 units are thrown away. Each agent keeps her $Y$, since $X$ costs nothing.

> **Solution 2.12**
>
> (a) With $p_y = 1$: $w^C = 2p + 1$, $w^D = p + 2$, and the $X$ market requires $\tfrac34 (2p + 1)/p + \tfrac23 (p + 2)/p = 3$. Multiply by $p$: $\tfrac32 p + \tfrac34 + \tfrac23 p + \tfrac43 = 3p$. The $p$ terms on the left sum to $\tfrac96 p + \tfrac46 p = \tfrac{13}{6} p$ and the constants to $\tfrac{9}{12} + \tfrac{16}{12} = \tfrac{25}{12}$. So $\tfrac{25}{12} = (3 - \tfrac{13}{6})p = \tfrac56 p$ and $p = \tfrac{25}{12} \cdot \tfrac65 = \tfrac52$.
>
> (b) $w^C = 5 + 1 = 6$ and $w^D = \tfrac52 + 2 = \tfrac92$. $x^C = \tfrac34 \cdot 6 / \tfrac52 = \tfrac{18}{10} = 1.8$, $y^C = \tfrac14 \cdot 6 = 1.5$, $x^D = \tfrac23 \cdot \tfrac92 / \tfrac52 = 3 / \tfrac52 = 1.2$, $y^D = \tfrac13 \cdot \tfrac92 = 1.5$. Check: $1.8 + 1.2 = 3$ and $1.5 + 1.5 = 3$.
>
> (c) Divide both prices by $\tfrac52$: $p_x = 1$, $p_y = 0.4$, with the same consumptions. This is the answer the lecture's spreadsheet returns.

> **Solution 2.13**
>
> (a) By Proposition 2.5, $p = \dfrac{\tfrac12 \cdot 2 + \tfrac14 \cdot 3}{\tfrac12 \cdot 6 + \tfrac34 \cdot 1} = \dfrac{7/4}{15/4} = \dfrac{7}{15}$. Wealths: $w^C = 6 \cdot \tfrac{7}{15} + 2 = \tfrac{24}{5}$ and $w^D = \tfrac{7}{15} + 3 = \tfrac{52}{15}$. Consumptions: $x^C = \tfrac12 \cdot \tfrac{24}{5} \cdot \tfrac{15}{7} = \tfrac{36}{7}$, $y^C = \tfrac{12}{5}$, $x^D = \tfrac14 \cdot \tfrac{52}{15} \cdot \tfrac{15}{7} = \tfrac{13}{7}$, $y^D = \tfrac34 \cdot \tfrac{52}{15} = \tfrac{13}{5}$. Checks: $\tfrac{36}{7} + \tfrac{13}{7} = 7$ and $\tfrac{12}{5} + \tfrac{13}{5} = 5$.
>
> The relative price of $X$ fell from $5/9 \approx 0.556$ to $7/15 \approx 0.467$. Total $X$ rose from 4 to 7 (a 75% increase) while total $Y$ rose from 4 to 5 (25%), and $C$, who received the extra goods, spends half her wealth on each; $X$ became relatively more plentiful, so it became cheaper. In the formula: the numerator rose from $5/4$ to $7/4$ (by 40%) while the denominator rose from $9/4$ to $15/4$ (by about 67%), so the ratio fell.
>
> (b) Doubling every endowment doubles the numerator and the denominator of Proposition 2.5, so $p = 5/9$ again. Each wealth doubles ($w^C = \tfrac{16}{3}$, $w^D = \tfrac{64}{9}$), and since demands are proportional to wealth at fixed prices, every consumption doubles: $(\tfrac{24}{5}, \tfrac83)$ and $(\tfrac{16}{5}, \tfrac{16}{3})$.

> **Solution 2.14**
>
> (a) Agent $i$'s budget line is $\sum_{c=1}^{m} p_c (x^i_c - e^i_c) = 0$. Summing over $i$ and exchanging the order of the two finite sums gives $0 = \sum_{i=1}^{n} \sum_{c=1}^{m} p_c (x^i_c - e^i_c) = \sum_{c=1}^{m} p_c \sum_{i=1}^{n} (x^i_c - e^i_c) = \sum_{c=1}^{m} p_c z_c$.
>
> (b) If $z_1 = \cdots = z_{m-1} = 0$, the sum reduces to $p_m z_m = 0$, and $p_m > 0$ gives $z_m = 0$.
>
> (c) In Exercise 11(b), with $p_x = 0$ and $p_y = 1$, the $Y$ market clears (each agent keeps her $Y$) but $z_x = 80 - 100 = -20 \ne 0$. Walras's law still holds, $0 \cdot (-20) + 1 \cdot 0 = 0$, but it cannot force $z_x = 0$ because the price multiplying $z_x$ is zero.

> **Solution 2.15**
>
> Totals: $E_x = 2 + 0 + 1 = 3$ and $E_y = 0 + 3 + 1 = 4$, both positive. By Proposition 2.5, $p = \dfrac{\tfrac12 \cdot 0 + \tfrac13 \cdot 3 + \tfrac34 \cdot 1}{\tfrac12 \cdot 2 + \tfrac23 \cdot 0 + \tfrac14 \cdot 1} = \dfrac{7/4}{5/4} = \dfrac75$.
>
> Wealths: $w^1 = \tfrac{14}{5}$, $w^2 = 3$, $w^3 = \tfrac75 + 1 = \tfrac{12}{5}$. Consumptions:
>
> $x^1 = \tfrac12 \cdot \tfrac{14}{5} / \tfrac75 = 1$, $y^1 = \tfrac12 \cdot \tfrac{14}{5} = \tfrac75$; $x^2 = \tfrac13 \cdot 3 / \tfrac75 = \tfrac57$, $y^2 = \tfrac23 \cdot 3 = 2$; $x^3 = \tfrac34 \cdot \tfrac{12}{5} / \tfrac75 = \tfrac97$, $y^3 = \tfrac14 \cdot \tfrac{12}{5} = \tfrac35$.
>
> Checks: $1 + \tfrac57 + \tfrac97 = 3$ and $\tfrac75 + 2 + \tfrac35 = 4$.

> **Solution 2.16**
>
> (a) $z_x(1) = 1.25 - 2.25 = -1$, so $p_1 = 1 - 0.5 = 0.5$. $z_x(0.5) = 2.5 - 2.25 = 0.25$, so $p_2 = 0.5 + 0.125 = 0.625$. $z_x(0.625) = 2 - 2.25 = -0.25$, so $p_3 = 0.625 - 0.125 = 0.5 = p_1$. From then on the price alternates between 0.5 and 0.625.
>
> (b) Since $z_x(p^\ast) = 0$, subtract $p^\ast$ from both sides of the update: $p_{k+1} - p^\ast = (p_k - p^\ast) + \lambda z_x(p_k) \approx (p_k - p^\ast) + \lambda z_x'(p^\ast)(p_k - p^\ast) = (1 + \lambda z_x'(p^\ast))(p_k - p^\ast)$. Here $z_x'(p) = -\tfrac{5/4}{p^2}$, so $z_x'(\tfrac59) = -\tfrac54 \cdot \tfrac{81}{25} = -\tfrac{81}{20} = -4.05$. The error shrinks when $|1 - 4.05\lambda| < 1$, that is $0 < \lambda < \tfrac{2}{4.05} = \tfrac{40}{81} \approx 0.494$.
>
> (c) $\lambda = 0.5$ is just above $40/81$: each correction overshoots the equilibrium by slightly more than the previous error, so near $p^\ast$ the price would oscillate with slowly growing amplitude; away from $p^\ast$ the curvature of $z_x$ stops the growth and the price settles into the exact two-cycle found in (a). The cure is a smaller step: with $\lambda = 0.2$ the factor is $1 - 0.81 = 0.19$, and the table of Section 2.10 converges quickly.

> **Solution 2.17**
>
> (a) Unknowns: $p_x$, $x^A$, $y^A$, $x^B$, $y^B$. Residuals:
>
> $r_1 = x^A + x^B - 30$, $r_2 = y^A + y^B - 2000$, $r_3 = 10 p_x + 1000 p_y - (p_x x^A + p_y y^A)$, $r_4 = 20 p_x + 1000 p_y - (p_x x^B + p_y y^B)$, $r_5 = \dfrac{50 - x^A}{p_x} - \dfrac{1}{p_y}$, $r_6 = \dfrac{30 - x^B}{p_x} - \dfrac{1}{p_y}$.
>
> (b) At $p_x = 1$ with consumptions $(10, 1000)$ and $(20, 1000)$: $r_1 = r_2 = r_3 = r_4 = 0$, $r_5 = 40 - 1 = 39$, $r_6 = 10 - 1 = 9$, so $S = 39^2 + 9^2 = 1521 + 81 = 1602$.
>
> (c) At $p_x = 25$, $(25, 625)$, $(5, 1375)$: $r_1 = 30 - 30 = 0$; $r_2 = 2000 - 2000 = 0$; $r_3 = 250 + 1000 - (625 + 625) = 0$; $r_4 = 500 + 1000 - (125 + 1375) = 0$; $r_5 = 25/25 - 1 = 0$; $r_6 = 25/25 - 1 = 0$.
>
> (d) A numerical search can stop at a point where $S$ is positive but cannot be reduced by small changes (a local minimum), or it can be blocked by an undefined expression, or it can simply run out of iterations. None of those shows that $S = 0$ is impossible somewhere else. Only a proof, such as the existence theorem of Section 2.2, or an explicit solution, settles whether an equilibrium exists.

## 2.13 Summary

An economic model separates exogenous variables, which describe the environment, from endogenous variables, which the model predicts, and links them by simultaneous equations. A solution of those equations is an equilibrium, and comparing equilibria for different environments, comparative statics, is the core of economic reasoning. Because the endogenous variables react to every change, the conclusions are often paradoxical.

The oldest model, supply and demand in one market, assumes price taking, optimization, rational expectations and market clearing. In a ticket market it predicts a narrow range of prices set by the marginal traders, and an outcome that places the goods with those who value them most. It fits the classroom experiment and many differently organized real markets.

General equilibrium describes each agent by a utility function and an endowment. The budget line says that the value of what you buy equals the value of what you sell. Optimization equates the marginal rate of substitution with the price ratio. Only relative prices matter, and Walras's law makes one market-clearing equation redundant, so a two-good, two-agent economy reduces to five equations in five unknowns, and for the course's two families of utility functions to one equation in one price.

- Equilibrium: prices and consumptions such that every agent optimizes on her budget set and every market clears.
- Budget line: $p_x(x^i - e^i_x) + p_y(y^i - e^i_y) = 0$, valid whether the agent buys or sells.
- Marginal condition: $\dfrac{\partial W^i/\partial x}{p_x} = \dfrac{\partial W^i/\partial y}{p_y}$ at an interior optimum.
- Homogeneity: scaling all prices changes nothing, so fix a numeraire.
- Walras's law: $\sum_c p_c z_c = 0$, so the last market clears if the others do and its price is positive.
- Quasi-linear $\alpha_i x - \tfrac12 x^2 + y$: demand $x^i = \alpha_i - p_x/p_y$; price $p_x/p_y = (\sum_i \alpha_i - E_x)/n$ when all demands are positive.
- Cobb–Douglas $a_i \ln x + (1 - a_i)\ln y$: spend the share $a_i$ on $X$; price $p_x/p_y = \sum_i a_i e^i_y / \sum_i (1 - a_i)e^i_x$.
- By computer: write residuals, minimize their sum of squares with one price fixed; or solve the one-dimensional excess-demand equation by bisection or price adjustment, remembering that adjustment can cycle.

## Sources

Course materials (Yale ECON 251, Financial Theory, John Geanakoplos; Open Yale Courses, [course page](https://oyc.yale.edu/economics/econ-251)):

- Lecture 2, "Utilities, Endowments, and Equilibrium" ([transcript](https://oyc.yale.edu/economics/econ-251/lecture-2)): exogenous and endogenous variables, equilibrium as simultaneous equations, comparative statics and counterfactual reasoning, Ricardo and Malthus, market institutions, supply and demand and its fit to the class experiment, the marginal buyer, the diamond–water puzzle, diminishing marginal utility and the two utility families, endowments, the budget set, indifference curves, the marginal condition, and the equilibrium equations. Sections 2.2 to 2.7.
- Lecture 3, "Computing Equilibrium" ([transcript](https://oyc.yale.edu/economics/econ-251/lecture-3)): one-unit buyers versus a many-unit buyer, the quasi-linear and Cobb–Douglas examples and their hand solutions, homogeneity and the numeraire, Walras's law, the existence theorem of Arrow, Debreu and McKenzie, the fixed-share property of Cobb–Douglas utility, the spreadsheet method of minimizing squared residuals, and the plan to extend the method to financial assets. Sections 2.2, 2.4 and 2.7 to 2.11. Exercise 12 is adapted from the second example of this lecture; all other examples and exercises are original.
- Lecture 1, "Why Finance?", for the football-ticket experiment, as described in Chapter 1.
- The course's assigned reading for Lecture 2 is Sharpe, *Investments*, pp. 85–91; it was not used in writing this chapter.

Supplementary references (beyond the course):

- K. J. Arrow and G. Debreu, "Existence of an Equilibrium for a Competitive Economy", *Econometrica* 22 (1954), and L. W. McKenzie, "On Equilibrium in Graham's Model of World Trade and Other Competitive Systems", *Econometrica* 22 (1954): the existence theorem mentioned in Section 2.2.
- C. W. Cobb and P. H. Douglas, "A Theory of Production", *American Economic Review* 18 (1928): the origin of the Cobb–Douglas function (Section 2.9).
- H. Scarf, "Some Examples of Global Instability of the Competitive Equilibrium", *International Economic Review* 1 (1960): the non-convergence of tâtonnement mentioned in Section 2.10.
