## A pin and a potter

In 1832 the mathematician Charles Babbage published a tabulated estimate of the work in an English pin factory, drawn
up with care but, he warned, not to be expected to "represent with the minutest accuracy the cost of each part of the
work". Ten people (four men, four women and two children) made a pound of pins in seven processes, from drawing the
wire to wrapping the finished pins in paper. Babbage recorded how long each operation took, what each worker earned, and what each step cost.
Then he asked a counterfactual question. What would the same pound of pins cost if one person did every step?

His answer was devastating for the all-rounder. The person would need "sufficient skill to 'perform the most difficult,
and sufficient strength to execute the most laborious, of the operations into which the art is divided'", and would
therefore have to be paid like the most skilled worker for every hour, including the hours spent on the simplest work.
"The pins would therefore cost, in making, three times and three quarters as much as they now do by the application of
the division of labour" (Babbage, *On the Economy of Machinery and Manufactures*).

Half a century earlier, in Staffordshire, the potter Josiah Wedgwood had done something that seems to contradict Babbage. He
was a craftsman, a chemist who, his biographer Brian Dolan records, logged "over 400 experiments, filling 169 pages of his notebook" in pursuit of a white
glaze, a marketer, a factory designer and a member of a club of scientists and manufacturers that met at the full moon.
Wedgwood knew many things, and he became rich. Yet the same biography records that in his factory "The all-round worker,
once trained to see the manufacturing process through from clod of earth to packaged product, was rapidly becoming
extinct, replaced by the specialist worker who occupied a particular spot in the division of labour" (Dolan 2004,
*Josiah Wedgwood*).

The polymath *created* the specialists. This article explains why that is not a paradox. The source collection holds
Babbage's treatise and nine accounts of people who combined fields: Wedgwood; the Lunar Society of Birmingham (Jenny
Uglow's *The Lunar Men*); the German inventor-industrialist Werner von Siemens; the American inventor Elmer Sperry; the
industrial designer Raymond Loewy; the engineer-administrator Vannevar Bush; the physicist-executive Simon Ramo; the
financier and physicist Alfred Loomis; and Peter Drucker's memoir of the people he watched. The thesis is this:

> Knowing more than one thing is an advantage only when the things *interact*. Babbage showed that an all-rounder who
> does every task is expensive. The polymath's real advantage is to see where domains complement one another, to design
> the division of labour that specialists then carry out, and to integrate their work. Breadth has a price in depth and
> coordination, so its value comes from complementarity, not from the number of skills.

<!-- visual:specialist-integrator-diagram -->

Peter Drucker, the management writer whose memoir closes the collection, put the modern version of the idea in one
sentence: "The educated man is no longer an amateur in a number of areas, but a specialist capable of relating his own area
of expertise to the universe of knowledge" (Drucker, *Adventures of a Bystander*). That is the figure this article
arrives at, by arithmetic rather than by aphorism.

The models below are deliberately simple. Babbage's pin table is the source's own estimate. Everything else is an illustrative model
whose parameters are invented to show a mechanism. Nothing here is a law of polymathy, and no model claims that more skills
are always better.

## Part I — Babbage's principle

### The arithmetic of the pin

Babbage stated his principle precisely: "That the master manufacturer, by dividing the work to be executed into different
processes, each requiring different degrees of skill and force, can purchase exactly that precise quantity of both which
is necessary for each process". His table for English pins gives the time and cost of each step for one pound of pins.
Together they take about 7.6892 hours and cost 12.8732 pence.

Suppose instead that one person does everything and must be paid the top rate, Babbage's figure of six shillings a day
for the man who whitens the pins, which his arithmetic implies is 6 pence an hour over a 12-hour day. The cost is then

$$
C_{\text{single}} = H \times w_{\max} = 7.6892 \times 6 \approx 46.14 \text{ pence}, \qquad \frac{C_{\text{single}}}{C_{\text{divided}}} = \frac{46.14}{12.8732} \approx 3.58. \qquad \text{(Equation 1)}
$$

The ratio has a simple meaning. Divide the top and bottom by the total hours. The division of labour pays, on average,
$12.8732 / 7.6892 \approx 1.67$ pence an hour. The all-rounder must be paid 6 pence an hour throughout. So the ratio is
just the top rate divided by the average rate the work actually requires:

$$
\frac{C_{\text{single}}}{C_{\text{divided}}} = \frac{w_{\max}}{\bar w}, \qquad \bar w = \frac{\sum_i h_i w_i}{\sum_i h_i}. \qquad \text{(Equation 1a)}
$$

The more the required skill varies across tasks, and the more hours go to the least skilled ones, the larger the
saving. Babbage himself gives "46.14 pence" and calls the ratio "three times and three quarters". The precise figure from his
own totals is about 3.58, a little under his rounding, but the point stands.

The reason is visible in the table. One operation, putting on the heads, takes 4 of the 7.69 hours (about 52 percent),
and was done by a woman earning one shilling and threepence a day. Babbage notes that an all-rounder would spend "more
than one half of his time" on this work at a fraction of his skill's value. Measured by cost per hour, about 88 percent of
all the hours go to tasks paid at less than half the top rate. The three operations that need the most skill (pointing,
cutting the heads and whitening) take only about 5.8 percent of the time.

<!-- visual:babbage-pin-chart -->

In the calculator, change the rate paid to the all-rounder, or the hours of the heading step, and watch the ratio
respond. Lowering the top rate toward the average makes the division of labour worthless, which is exactly the case of a
craft whose tasks all need the same skill. The model cannot say whether one person could work as fast as ten
specialists. Babbage assumed so, which flatters the all-rounder, and practice and repetition usually make specialists
faster still.

<!-- visual:babbage-pin-calculator -->

### Dividing thought

Babbage then made a claim that "may, perhaps, appear paradoxical": "that the division of labour can be applied with
equal success to mental operations". His example was the vast mathematical tables that the French revolutionary government
commissioned to support its new decimal system, under the direction of M. Prony. Prony organised the work in three sections. The first was "five or six
of the most eminent mathematicians in France", whose duty was to choose, among the possible formulas, "that which was
most readily adapted to simple numerical calculation by many individuals employed at the same time". It "had little or
nothing to do with the actual numerical work." A second section of "seven or eight persons of considerable acquaintance
with mathematics" turned the formulas into numbers and checked the results. A third section, "whose number varied from
sixty to eighty", did the arithmetic, "using nothing more than simple addition and subtraction". Babbage adds a striking
observation: "nine-tenths of this class had no knowledge of arithmetic beyond its two first rules", and these computers
"were usually found more correct in their calculations, than those who possessed a more extensive knowledge of the
subject."

Take six designers, eight checkers and seventy computers, about 84 people. The designers were about 7.1 percent of the
workforce. Their contribution was to decide how the whole job could be broken into steps simple enough for anyone. That
is the clearest picture in the collection of what the polymath contributes. It is not a share of the routine work but
the design that makes the routine work possible. Babbage even foresaw that a calculating engine might one day replace the
whole third section, leaving the design work as the scarce part.

### What the principle does not say

Babbage's principle is about *executing* a known process. It assumes that someone has already decided what the
processes are, how they fit together and what the product should be. That someone is not on the table. In Babbage's
sentence it is "the master manufacturer", who must understand every process well enough to divide it. Babbage saw this
himself. Workmen, he wrote, are "perhaps, most successful" at contriving tools and simplifying processes, "but it requires
far other habits to combine into one machine these scattered arts": "an extensive knowledge of machinery, and the power
of making mechanical drawings". Their absence was "perhaps, one of the causes of the multitude of failures in the early
history of many of our manufactures." The rest of this article is about that person.

### When the all-rounder wins

Babbage also knew that his principle needs scale: "no individual, nor in the case of pin-making could any five
individuals, ever hope to compete with an extensive establishment." His 12.87 pence assumes that every worker is kept
busy at exactly the hours the table lists. A small workshop cannot hire a fraction of a person. With whole workers, a
12-hour day and his daily wages (illustrative assumptions), a shop making one pound of pins a day would pay about 329.5
pence a pound for a full set of specialists, against 72 for one all-rounder. At seven pounds a day the all-rounders still
win, 51.4 against 53.9. At eight pounds, with 13 specialists, the division of labour first wins, 47.2 against 54.0, and
at a hundred pounds it costs 14.1 against 46.8. Below the scale at which every specialist can be kept busy, the
all-rounder is cheaper. That is the situation of most founders at the start, and it is one reason the polymaths in this
collection appear early in a field's life.

## Part II — Complements, not collections

### When one skill raises another's value

Suppose a person has two skills at levels $a$ and $b$. In the simplest model the value of holding both is

$$
V(a, b) = \alpha a + \beta b + \gamma\, a b. \qquad \text{(Equation 2)}
$$

The first two terms are what each skill is worth alone. The last is the *interaction*. If $\gamma > 0$ the skills are
*complements*: each makes the other more valuable, because the marginal value of more $b$ is $\beta + \gamma a$, rising
with $a$. If $\gamma = 0$ they are merely *unrelated*, and owning both is just owning two things. If $\gamma < 0$ they are
*substitutes*: the second duplicates part of the first. The mathematical property behind complementarity is called
supermodularity. Raising both skills together adds more value than the sum of raising each alone, by exactly
$\gamma\,\Delta a\,\Delta b$.

Now add learning costs. Take two skills at level 10, each worth 5 per level on its own. Skill A costs 40 to learn and
skill B costs 60. Alone, A is worth learning (net 10) and B is not (net −10). With no interaction, learning both nets 0,
worse than A alone, so the specialist choice is right. Complementarity changes the answer. At $\gamma = 0.1$ the two
options tie. At $\gamma = 0.2$ learning both nets 20, twice the specialist's 10. A skill that would be a waste of time on
its own becomes worth learning *because of the other one*.

Where does the break-even of 0.1 come from? Learning both is worth $\alpha a + \beta b + \gamma ab$ minus both costs, and
the best single skill is worth 10. Setting the two equal and solving for $\gamma$:

$$
\gamma^* = \frac{\text{best single net} - (\alpha a + \beta b - c_A - c_B)}{a\,b} = \frac{10 - 0}{100} = 0.1. \qquad \text{(Equation 2a)}
$$

The table shows the decision across interactions, with the single-skill option fixed at 10:

| Interaction γ | Kind of pair | Net value of both skills | Better choice |
|---|---|---|---|
| −0.1 | substitutes | −10 | specialise in A |
| 0 | unrelated | 0 | specialise in A |
| 0.1 | weak complements | 10 | indifferent |
| 0.2 | complements | 20 | learn both |
| 0.3 | strong complements | 30 | learn both |

The middle row is the important one. Two unrelated skills, however impressive, do not beat the better of the two
alone once learning costs are counted. In the calculator, set the interaction to zero and the "learn both" verdict
disappears whatever the levels. The model cannot measure $\gamma$ for real skills. What it shows is that the case for
breadth rests entirely on that number.

That is the precise sense in which knowing more than one thing is an "unfair" advantage. The value is not in owning two
skills. It lies in the interaction term. A pair of specialists can capture the interaction too, but only by talking,
which costs a channel and usually loses part of the overlap. The polymath's edge is that the overlap is captured inside
one head at no channel cost, paid for with depth (Part IV). Part VI derives when an integrator is worth having.

<!-- visual:complementarity-explorer -->

### Wedgwood's interaction term

Wedgwood's career shows a documented interaction term. Transfer printing let a pair of printers turn out tiles "more in
number and better and neater, than one hundred skilled pot painters could have painted", but "printing could not be done
on just any piece of pottery": the surface had to be smooth. Wedgwood's glaze chemistry made the ware printable, and the
printing made the glaze valuable. Neither skill was worth as much alone. He did not do everything himself. His partner
Thomas Bentley ran the London showroom and the fashionable trade; Wedgwood ran the chemistry and the works. And his
division of labour had a second purpose that only the integrator could exploit: the specialist worker, "knowledgeable only
in specific aspects of the production line, was not worth bribing to relinquish secrets." Only the person who held the
whole held the secret. The same partner pattern recurs in the collection. Werner von Siemens entrusted the construction of
his telegraphs "to a young mechanician named Halske", and in Uglow's account Matthew Boulton agreed "to bear all the costs
of getting patents, carrying out experiments, providing stock, managing the workmen and making deals" so that James Watt
could engineer. Uglow's account of the Lunar Society shows the same pattern in a group:
manufacturers like Matthew Boulton and Wedgwood met natural philosophers like Joseph Priestley and the physician Erasmus
Darwin, and practical problems met theoretical tools. Boulton's famous boast to James Boswell, "I sell here, Sir, what all
the world desires to have — Power", was a sales line that rested on James Watt's engineering.

## Part III — Depth or breadth? The allocation of learning

### Two forces

A person has a limited number of hours to learn. Should they go deep in one field or spread across two? Let $x$ of $T$
hours go to skill A and the rest to B, and let skill grow with hours as $s = h^\beta$:

$$
V(x) = p_A\, x^\beta + p_B\, (T - x)^\beta + \gamma\, x^\beta (T - x)^\beta. \qquad \text{(Equation 3)}
$$

The exponent $\beta$ captures the shape of learning. With $\beta < 1$ the first hours in a field teach the most:
diminishing returns. With $\beta > 1$ depth pays disproportionately: increasing returns, as in fields where only the very
best are paid much. The calculator finds the best split on a fine grid of 2,001 points.

Three illustrative cases show the forces at work, with 1,000 hours and equal prices unless stated.

- **Diminishing returns alone favour breadth.** With $\beta = 0.5$ and no interaction, splitting evenly yields about 44.72, against about 31.62 for either specialisation, about 41 percent more. This needs no complementarity at all: the second field's first hours are simply more productive than the first field's last hours.
- **Increasing returns favour depth.** With $\beta = 1.2$ and skill B priced at 0.6 of A, specialising in A yields about 3,981 and in B about 2,389. Every interior split does worse, and the specialist wins.
- **Complementarity can overturn increasing returns.** Keep $\beta = 1.2$ and the same prices, but add an interaction, $\gamma = 0.0005$, that looks tiny in these units but supplies about 31 percent of the value at the optimum. The best allocation becomes about 64 percent A and 36 percent B, worth about 4,393. The interaction term has made breadth pay even in a field that rewards depth.

Why do the forces split this way? Consider the first case. At the best split, an extra hour must add the same value in
either field. Otherwise moving it would help. With $V = x^\beta + (T-x)^\beta$, that condition is
$\beta x^{\beta-1} = \beta (T-x)^{\beta-1}$, which holds at $x = T/2$, and with $\beta < 1$ the curve is concave, so the
midpoint is a maximum. With $\beta > 1$ the same curve is convex. The midpoint becomes the *worst* point, and the best
choices are the two ends. The interaction term adds $\gamma x^\beta (T-x)^\beta$, which is zero at both ends and largest in
the middle, so it always pulls toward combination. Whether it pulls hard enough depends on its size relative to the
convexity. Here the threshold is about $\gamma = 0.00033$, where the optimum leaps from 100 percent to about 76 percent
in A; at $\gamma = 0.0005$ it sits at 64 percent.

The three cases correspond to recognisable careers. Where returns diminish quickly, a second field is cheap value. Where
only the top performers are paid (concert soloists, frontier research), specialisation dominates, *unless* the second
field interacts strongly with the first. Siemens, trained as an artillery officer with a scientist's curiosity, is the
classic case of the third. His telegraph work was valuable precisely because he could do both the physics and the
business of building a telegraph company.

In the calculator, start from the "increasing returns" preset and raise the interaction slowly. The optimum stays at a
corner, then jumps to an interior split. It does not glide. That jump is a real property of convex problems, and it is one
reason career advice about breadth so often sounds contradictory: small differences in how two fields interact can flip
the answer. The model cannot tell you a field's $\beta$. It shows which way each force pushes.

<!-- visual:learning-allocation-frontier -->

## Part IV — Recombination and its ceiling

### Pairs grow faster than skills

New ideas often come from combining existing ones. The number of possible pairs among $n$ elements is

$$
\binom{n}{2} = \frac{n(n-1)}{2}, \qquad \text{(Equation 4)}
$$

which grows roughly with the square of $n$. Each new element adds $n$ new pairs. Uglow lists twelve "principal Lunar
men", giving 66 possible pairs and 220 possible trios. A club of twelve people, each an expert in something different,
has a great many conversations available to it.

<!-- visual:lunar-network-diagram -->

### But a single mind has a budget

For a single person the arithmetic is less generous, because skills compete for the same hours. Suppose a learning budget
$H$ is spread evenly over $n$ skills, so each has depth $H/n$. Let a combination of two skills be useful only if both are
deep enough, with a probability that rises with depth as $q = d/(d + h)$, where $h$ is the depth at which a skill is
"half useful". The expected number of fruitful pairs is

$$
E(n) = p\,\binom{n}{2}\left(\frac{H}{H + n h}\right)^2 \;<\; \frac{p\,H^2}{2h^2}. \qquad \text{(Equation 5)}
$$

Why is there a ceiling? For large $n$, $\binom{n}{2} \approx n^2/2$ and $H/(H + nh) \approx H/(nh)$, so the product
approaches $\frac{n^2}{2} \cdot \frac{H^2}{n^2 h^2} = \frac{H^2}{2h^2}$. The $n^2$ in the number of pairs is cancelled
exactly by the $n^2$ in the square of the diluted depth. The ceiling on the right never moves, however many skills are
added. With an illustrative budget of 2,000 hours, a
half-useful depth of 250 hours and a 5 percent chance that a pair of adequate skills produces something useful, the
ceiling is 1.6 fruitful combinations. Two skills give about 0.032 (2 percent of the ceiling). Six give about 0.245
(about 15 percent), twelve about 0.528 (33 percent), twenty about 0.776, and forty about 1.08 (about 68 percent),
by which point each skill has 50 hours, a fifth of the depth needed to be half useful, so its usefulness is only 0.17.

| Skills | Pairs | Depth quality per skill | Expected fruitful pairs | Share of ceiling |
|---|---|---|---|---|
| 2 | 1 | 0.80 | 0.032 | 2.0% |
| 6 | 15 | 0.57 | 0.245 | 15.3% |
| 12 | 66 | 0.40 | 0.528 | 33.0% |
| 20 | 190 | 0.29 | 0.776 | 48.5% |
| 40 | 780 | 0.17 | 1.083 | 67.7% |
| 200 | 19,900 | 0.04 | 1.472 | 92.0% |

Pairs explode while their quality collapses. Going from 40 skills to 200 multiplies the pairs by more than 25 and adds
only about 0.39 expected fruitful combinations.

The lesson is the one the polymath literature usually skips. The combinatorics of breadth are real, but a single person's
recombinations are capped by depth. The Lunar Society escaped the cap because its twelve members each brought their own
lifetime of depth. A club of specialists who talk can have both the pairs *and* the depth. That is a strong argument for
the polymath as *convenor* rather than as sole performer.

<!-- visual:recombination-calculator -->

## Part V — The weakest link and the integrator

### Projects that need every part

Many projects fail if any part fails. A technology product needs the engineering to work, the manufacturing to work and
the sales to work. If each succeeds independently with probability $q_i$, the project succeeds with probability

$$
P = \prod_{i=1}^{k} q_i, \qquad \frac{\partial P}{\partial q_i} = \prod_{j \ne i} q_j = \frac{P}{q_i}. \qquad \text{(Equation 6)}
$$

The derivative shows the key fact. An improvement is worth most where quality is *lowest*. With three components at 0.9,
0.9 and 0.5, the project succeeds with probability 0.405, although the average component is 0.77. Raising either strong
component by 0.1 adds 0.045. Raising the weak one by 0.1 adds 0.081, nearly twice as much.

Taking logarithms makes the structure clear: $\ln P = \sum_i \ln q_i$. A 10 percent *proportional* improvement in any
component raises success by the same 10 percent, whichever component it is. But improvements usually come in
*points*, not proportions, and a point is worth $P/q_i$: twice as much for a component at 0.5 as for one at 1.0. In the
example the same 0.1-point improvement raises success by about 11.1 percent when applied to a strong component and by 20
percent when applied to the weak one. (Article 04 in this series found the same arithmetic in a sales funnel.)

A specialist naturally improves their own component. A person who understands every component can see which one is
weakest and fix it, or know whom to hire to fix it. Elmer Sperry's biographer quotes the inventor Hudson Maxim, who argued
that "This is an age of specialists", and that any inventor needed to master the special requirements of naval matters
"before he can qualify himself to be of much use". Sperry's success in naval gyroscopes came from doing exactly that:
adding the missing domain knowledge to his engineering (Hughes 1971, *Elmer Sperry*).

There is a second remedy, which Simon Ramo used on the ballistic-missile programme: "If there was doubt about the success
of any new technology, at least two parallel approaches would be started." Two independent attempts at a component that
succeeds with probability $q$ succeed with probability $1 - (1-q)^2$. For the weak component at 0.5 that is 0.75, which
raises the project's chance from 0.405 to 0.6075, against 0.486 from a 0.1-point improvement, at the cost of paying for
both attempts.

Hughes describes Sperry's method in terms that fit Equation 6 closely. Sperry concentrated "on critical problems which in
his judgment could probably be solved by invention", and "The problem was critical if it was retarding technological or
industrial development." With the gyrocompass, "he looked for the weak points in earlier devices invented by others" and
"concentrated on surmounting those." Hughes also says where the skill of finding them came from: the better informed and
more experienced the inventor, "the more likely that he, like Sperry, would concentrate on the critical problems." Hughes
credits Sperry's depth, not his breadth. Sperry narrowed his choices "by focusing his attention upon problems that demanded
knowledge and experience in his special competence: electrical technology", and though his fields looked diverse they
all applied it. He was a deep specialist in control who carried one competence across many industries, which is
Drucker's specialist "capable of relating his own area of expertise" to others. Hughes also notes that Sperry tended "to
have lost interest in a field after about five years", once an in-rush of engineers and corporations arrived. The
generalist-inventor's advantage was largest while a field was young.

In the calculator, set one component low and compare the gains bar by bar. Then raise all components to the same level
and the gains become equal. The weakest-link advantage disappears in a balanced project. The model assumes components
fail independently and are all essential. It cannot capture a product that partly works.

<!-- visual:weakest-link-calculator -->

## Part VI — Specialists need someone to tie them together

### The arithmetic of coordination

Specialists must communicate, and the number of possible channels among $n$ people is again $n(n-1)/2$. If each specialist
adds value $d$ and each channel costs $c$ to maintain, the team's value is

$$
V(n) = n\,d - c\,\frac{n(n-1)}{2}, \qquad n^* \approx \frac{d}{c} + \frac{1}{2}. \qquad \text{(Equation 7)}
$$

Where does $n^*$ come from? Adding the $n$-th specialist adds $d$ of value but $n - 1$ new channels, costing $c(n-1)$. It
pays while $d \ge c(n-1)$, that is, up to $n = d/c + 1$, and the continuous optimum sits half a person earlier. Beyond
$n^*$, each extra specialist adds less than the coordination they require. With $d = 10$ and $c = 1$, the best
team has 10 specialists (11 is equally good) and is worth 55, with 45 channels to maintain.

Simon Ramo, a physicist whose Ramo-Wooldridge Corporation provided the systems engineering for the US intercontinental
ballistic missile programme,
describes the remedy in *The Business of Science* (1988). His firm "would be particularly strong in systems engineering (the
discipline of the design of the whole, to realize a harmonious and effective ensemble, as distinct from the design of the
parts)", and "Our specialists' contributions would be tied together by our seasoned generalists". In the model, an
integrator who halves the cost of each channel, at a fixed cost of 15, raises the best team size to 20 and its value to
90, with 190 channels to manage. The generalist does not replace the specialists. They make a larger team of specialists
possible. With the default numbers a team of 5 is worth 40, a team of 9 is worth 54, the optimum of 10 or 11 is worth 55,
and a team of 12 falls back to 54.

The integrator's halving of channel costs is an assumption in that calculation, so it is worth deriving when an
integrator pays at all. With full communication among $n$ specialists the coordination cost is $c\,n(n-1)/2$. If instead
all communication passes through an integrator, each member costs $c_h$ to connect and the integrator a fixed $F$:

$$
C_{\text{mesh}} = c\,\frac{n(n-1)}{2}, \qquad C_{\text{hub}} = c_h\,n + F, \qquad \text{hub pays} \iff n - 1 > \frac{2\,(c_h + F/n)}{c}. \qquad \text{(Equation 8)}
$$

With $c = c_h = 1$ and $F = 15$, a mesh of seven costs 21 against 22 for a hub, but a mesh of eight costs 28 against 23:
the integrator pays from eight specialists, and the gap widens with every person added because the mesh grows with the
square of $n$ and the hub only linearly. No one can integrate unlimited numbers, so a span limit then forces several
integrators who coordinate with one another. With a span of ten, thirty people need three integrators, and coordination
costs 78 against 435 for a full mesh. Hierarchy is not assumed here; it falls out of the arithmetic. Ramo's practical
version was a weekly "town meeting" where scientists and engineers "could voice their ideas" and "maintain close
communication", and the Lunar Society, Uglow notes, felt "the need for a common language and common standards of
measurement", a way of lowering $c$ itself.

Prony's organisation shows the same structure. If all 84 people in his three sections had to coordinate with each other,
there would be 3,486 possible channels. In a tree in which each computer reports to one checker, each checker to all six
designers, and the designers talk among themselves, there are about 133. Babbage records only the sections' sizes and
that the second section could verify results "without the necessity of repeating, or even of examining the whole of the
work done by the third section". A lean tree is consistent with that, but the reporting lines are this article's
assumption.

These are counts of possible channels and model units, not measurements. No source here measures how many channels any
team used or what each cost; the arithmetic shows how quickly the potential burden grows, not what any organisation
achieved. The same holds for the 66 possible pairs among the Lunar men: the book does not record which pairs actually
collaborated.

Vannevar Bush, who directed American wartime research, made the same point about public decisions, calling for "the
bringing to bear of diverse disciplines, financial, economic, scientific, engineering, management" (Bush 1970, *Pieces of the
Action*). Alfred Loomis, whom a contemporary press account quoted in Jennet Conant's *Tuxedo Park* calls "the banker-scientist",
ran a private laboratory that
brought physicists together with the money and connections of Wall Street.

<!-- visual:team-coordination-calculator -->

### Knowing where the limit is

Raymond Loewy, the industrial designer whose memoir *Never Leave Well Enough Alone* (1951) is in the collection, offers a
final example of an interaction term between two fields, engineering possibility and consumer psychology. He called the
point where they meet the "MAYA (Most Advanced Yet Acceptable) stage": "the smart industrial designer is the one who has a
lucid understanding of where the shock-zone lies in each particular problem." Neither an engineer nor a market researcher
alone can locate that point, because it is defined by both.

Drucker adds a condition on hierarchy itself. Of the decentralisation he studied at General Motors, he concluded that it
"applies only where a part of a company can be organized as a distinct business, with its distinct markets and with clear
profit and loss responsibility." Integration is needed exactly where the parts cannot stand alone.

## What these models can and cannot show

- **Equation 1** uses Babbage's own table, which he presents as an approximate estimate. The table's per-process costs are not exactly hours times the listed wages for every row (the source's own data), so the calculator uses his cost column and his 6 pence an hour for the all-rounder, reproducing his 46.14 pence. It assumes the all-rounder works as fast as the specialists, as Babbage did, which flatters the all-rounder, and it assumes enough output to keep every specialist busy; the scale example uses whole workers and a 12-hour day as illustrative assumptions. Breadth also has a switching cost that no model here includes: "time is always lost in changing from one occupation to another", and Babbage adds that "a similar result seems to take place in any change of mental exertion".
- **Equation 2** is the simplest model of complementarity. Real interactions are rarely constant, and $\gamma$ is not measured for any pair of skills.
- **Equation 3** uses an invented learning curve and invented prices. It shows which way the forces push, not where any real person should stop.
- **Equation 5** assumes even spreading, independent pairs and a single depth threshold. Its numbers illustrate a ceiling, not a forecast.
- **Equation 6** assumes independent components. Real components are correlated, and a single integrator can fail too.
- **Equations 7 and 8** treat every channel as equally costly, and the integrator's costs are illustrative inputs. The optimal team size is per team, not per organisation: Ramo's firm grew far larger through hierarchy. Channel counts are potential channels, not measured ones.
- **The biographies** describe successful people, and failed generalists write fewer memoirs. Hughes records the other side: when the US Navy asked the public for inventions in 1917, "Of the 110,000 'inventions' sent to the board, only 110 were deemed worthy of further development", and "only one reached production before the war ended" (checked on the printed page, p. 255). Breadth without depth in the field was almost worthless there. Conant adds that professional scientists had "closed rank to keep amateurs from playing a prominent role in research". Nothing in these biographies measures how often breadth pays.

## Knowing more than one thing

Babbage was right: an all-rounder who does every task costs several times as much as a team of specialists, about 3.58
times in his pin factory. The polymaths in this collection did not win by ignoring him. Wedgwood built a division of labour.
Ramo built teams of specialists. Siemens and Sperry built companies around their inventions. What they knew that others did
not was *how the pieces fit*: which skills complemented which, where the weakest link lay, how the work should be
divided and how it should be joined back together.

That is the unfair advantage, and its conditions are now precise. It exists when the interaction term is positive, when
depth can be borrowed from others instead of spread thin in one mind, and when someone must design and integrate the whole.
When those conditions fail, as in a field that rewards only depth or with skills that never interact, knowing more than one
thing is simply knowing less of each.

---

### Sources

All ten books in the source collection are used above, in order of the events they describe: Charles Babbage, *On the
Economy of Machinery and Manufactures* (1832; cited from an edition whose pin table appears at paras 169–179). Brian Dolan,
*Josiah Wedgwood: Entrepreneur to the Enlightenment* (2004). Jenny Uglow, *The Lunar Men: The Inventors of the Modern World
1730–1810* (2002; 2011 printing). Werner von Siemens, *Inventor and Entrepreneur: Recollections* (English translation).
Thomas Parke Hughes, *Elmer Sperry: Inventor and Engineer* (1971). Raymond Loewy, *Never Leave Well Enough Alone* (1951).
Jennet Conant, *Tuxedo Park* (2002). Vannevar Bush, *Pieces of the Action* (1970). Peter F. Drucker, *Adventures of a
Bystander* (1979; 1994 edition). Simon Ramo, *The Business of Science* (1988).

Quotations that sources attribute to others (Hudson Maxim, quoted by Hughes; Boulton's remark, recorded by Boswell and
quoted by Uglow; the press description of Loomis, quoted by Conant) are cited as the sources report them. Citations give the book rather than the page, because most of the
scanned editions have no verified printed page numbers.
