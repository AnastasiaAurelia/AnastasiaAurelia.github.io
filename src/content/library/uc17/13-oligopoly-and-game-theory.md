## 13.1 A market with a few sellers

Two airlines fly between New York and Chicago, and nobody else can get gates at both ends. How many flights should each one run, and what fare will result? Chapter 9 could answer this question if there were hundreds of airlines: each would take the market price as given and fly until price equalled marginal cost. Chapter 12 could answer it if there were one: the monopolist would set marginal revenue equal to marginal cost and read the fare off the demand curve. With two airlines neither recipe works. American cannot take the fare as given, because its own flights move the fare. But it cannot act like a monopolist either, because the fare also depends on how many flights United runs, and United is making the same calculation about American at the same time.

Lecture 16 of 14.01 opens with exactly this point. Perfect competition and monopoly are the two extremes, and Gruber argues that most real markets lie between them: a small number of firms, each large enough to move the price, protected by barriers that keep new firms out. Such a market is an **oligopoly** (from the Greek for "few sellers"); with exactly two firms it is a **duopoly**. The lecture's standard example is the car industry, where a handful of producers dominate and entry and exit happen slowly. The course's textbook (Rittenberg and Tregarthen, Chapter 11) lists others: steel, aluminium and wire, where the products are nearly identical, and cigarettes, cars, breakfast cereals and soft drinks, where they are differentiated.

The defining feature of oligopoly is **strategic interdependence**: each firm's profit depends on its own decision *and* on the decisions of its rivals, and every firm knows this. A wheat farmer does not lie awake wondering how another farmer will react to her planting decision; she reacts to the market price. A monopolist reacts to its demand curve. An oligopolist must think about what its rivals will do, knowing that they are thinking about what it will do. The textbook calls a decision made in this way a **strategic choice**.

The textbook also shows how economists measure "a few". The **four-firm concentration ratio** is the share of industry output produced by the four largest firms; in the 2002 US census data it reports, it was 78% for breakfast cereals and 48% for ice cream. A high concentration ratio suggests that firms watch their rivals closely; a low one suggests behaviour closer to competition. Concentration ratios describe a market, but they do not predict prices. For predictions we need a model of how interdependent firms behave.

Lecture 16 separates two possibilities at the outset.

- **Cooperative behaviour.** The firms agree on what to do, typically to restrict output and raise the price as a monopolist would. A group of firms that coordinates in this way is a **cartel**; the lecture's classic example is OPEC, the Organization of the Petroleum Exporting Countries, whose members coordinate oil production to move the world price.
- **Non-cooperative behaviour.** Each firm pursues its own profit, taking into account how its rivals will respond, without any binding agreement.

Gruber's claim, which this chapter will justify, is that cooperation is hard to sustain, so most oligopolies behave non-cooperatively. To analyse non-cooperative behaviour the course turns to **game theory**, the mathematics of strategic interaction. Gruber calls it one of the fundamental tools of economics of the last few decades. Sections 13.2 to 13.5 build the tools on small examples. Section 13.6 applies them to the main model of the lectures, Cournot competition in quantities. Sections 13.7 to 13.10 study cartels, compare market structures, let the number of firms grow and let one firm move first. Section 13.11 turns to competition in prices, where a surprise awaits: two firms can be enough to deliver the competitive outcome.

> **Key idea: oligopoly**
>
> An oligopoly is a market with a few firms, each large enough to affect the price, protected by barriers to entry. Each firm's profit depends on its rivals' choices, so each must choose a strategy while anticipating theirs. Oligopolists can try to cooperate (a cartel) or act independently (non-cooperative competition).

## 13.2 Games: players, strategies and payoffs

### The ingredients of a game

Lecture 16 introduces game theory with an analogy: oligopolistic firms are like people playing a board game. Each player comes to the board with a plan, and the outcome depends on how the plans combine. To make the analogy precise, a **game** in game theory has three ingredients.

1. **Players**: the decision makers. In this chapter usually two firms, A and B.
2. **Strategies**: the options available to each player. A strategy can be a discrete choice (advertise or not; confess or stay silent) or a number chosen from a range (how many seats to offer; what price to charge).
3. **Payoffs**: what each player receives for every possible combination of strategies. For firms the payoff is profit. For the prisoners of Section 13.3 it is a prison sentence, which they want to be as short as possible.

The rules also include *timing*: in a **simultaneous-move** game each player chooses without knowing the others' choices (they may literally move at once, or simply in separate rooms); in a **sequential** game one player moves first and the other sees the move before replying. Sections 13.2 to 13.9 treat simultaneous games; Section 13.10 treats a sequential one.

There is one more assumption, which Gruber made explicit when a student asked whether the point of the game is to beat the other player or to make as much as possible: each player wants to maximize *its own* payoff, not its payoff relative to its rival's. We rule out "cutting off your nose to spite your face". Firms maximize profit, as everywhere else in this course.

### The payoff matrix

When each of two players has a small number of strategies, the whole game fits in a table called a **payoff matrix**. Player A's strategies label the rows, player B's the columns, and each cell lists the two payoffs, A's first. Here is a game between two petrol stations on opposite corners of a crossroads. Each sets a high or a low price for the week; the payoffs are weekly profits in hundreds of dollars.

| | B: High price | B: Low price |
|---|---|---|
| **A: High price** | 60, 60 | 20, 90 |
| **A: Low price** | 90, 20 | 40, 40 |

Read the bottom-left cell: if A prices low while B prices high, A wins most of the customers and earns 90 while B earns 20. The game is symmetric: swapping the names of the stations swaps the payoffs.

### Dominant strategies

How should station A think? It does not know what B will do, so it considers each possibility in turn.

- If B prices high, A earns 60 by pricing high and 90 by pricing low. Low is better.
- If B prices low, A earns 20 by pricing high and 40 by pricing low. Low is better again.

Whatever B does, A is better off pricing low. A strategy with this property is called dominant.

> **Definition 13.1 (dominant and dominated strategies)**
>
> A strategy $s_i$ of player $i$ is **strictly dominant** if it gives player $i$ a strictly higher payoff than any other strategy of $i$, *whatever* strategies the other players choose. A strategy $t_i$ is **strictly dominated** by $s_i$ if $s_i$ gives a strictly higher payoff than $t_i$ against every possible choice of the others.

Notation: we write $u_A(s_A, s_B)$ for A's payoff when A plays $s_A$ and B plays $s_B$, and similarly $u_B(s_A, s_B)$. In the petrol game, $u_A(\text{Low}, \text{High}) = 90$ and $u_A(\text{High}, \text{High}) = 60$. "Low is strictly dominant for A" means $u_A(\text{Low}, s_B) > u_A(\text{High}, s_B)$ for both possible $s_B$: $90 > 60$ and $40 > 20$.

By symmetry, Low is strictly dominant for B too. A rational station with a dominant strategy plays it: there is nothing to work out about the rival. So both stations price low and each earns 40, although both pricing high would have given each of them 60. This is our first encounter with the central puzzle of the chapter, and the next section studies it in its most famous form.

> **Warning: "dominant" is about one player, not the pair**
>
> In Lecture 16, Gruber sometimes speaks of the "dominant cooperative strategy" when he means the outcome that is best for both players together (here, both pricing high). In the standard terminology used in this chapter, and in the textbook, a dominant strategy is a property of *one* player's options: it is best for that player whatever the others do. Pricing high is not dominant for either station; it is the jointly best outcome, which is a different idea. Keep the two apart and the prisoner's dilemma becomes much clearer.

## 13.3 The prisoner's dilemma

### The story

The petrol-station game has the structure of the most famous example in game theory, which both the lecture and the textbook use to introduce it. The name comes, as Gruber says, from old police films. Two suspects are caught. The police have enough evidence to convict each of a minor offence, but they can convict them of the serious crime only if one of them talks. The suspects are put in separate rooms, and each is offered the same deal.

Here is a version with our own numbers (the lecture and the textbook use slightly different ones, with the same structure). If both stay silent, each serves 1 year for the minor offence. If one confesses and implicates the other while the other stays silent, the confessor goes free and the silent one serves 7 years. If both confess, each serves 4 years. The payoffs are years in prison, so each prisoner wants the *smaller* number.

| | B: Silent | B: Confess |
|---|---|---|
| **A: Silent** | 1, 1 | 7, 0 |
| **A: Confess** | 0, 7 | 4, 4 |

> **Worked example 13.1: solving the prisoner's dilemma**
>
> *A's reasoning.* If B stays silent, A serves 1 year by staying silent and 0 by confessing: confess. If B confesses, A serves 7 years by staying silent and 4 by confessing: confess. Confessing is strictly dominant for A, because $0 < 1$ and $4 < 7$ (fewer years is better).
>
> *B's reasoning* is identical by symmetry: confessing is strictly dominant for B.
>
> *Outcome.* Both confess and each serves 4 years.
>
> *Comparison.* Had both stayed silent, each would have served 1 year. The outcome both prisoners reach by individually rational reasoning is worse *for both of them* than another available outcome. Total prison time is 8 years at the outcome, against 2 years if both had stayed silent.

Notice what is *not* the problem. The prisoners are not stupid, and neither is irrational: each picks the best response to every possible choice of the other. Nor is the problem a lack of information: each knows the whole payoff matrix. The problem is the structure of incentives. Gruber's question to the class makes this vivid: if the police let the two talk beforehand, and if they could trust each other, they would agree to stay silent. But promises made in such a conversation are not enforceable. Once back in separate rooms, each has a reason to break the promise, whatever the other does.

### The general structure

What makes a two-by-two game a prisoner's dilemma? Write each player's choices as **Cooperate** (C: stay silent, price high, do not advertise) and **Defect** (D: confess, price low, advertise). In terms of profits (larger is better), let

- $R$ (reward) be the payoff when both cooperate,
- $T$ (temptation) the payoff from defecting against a cooperator,
- $S$ (sucker) the payoff from cooperating against a defector,
- $P_D$ (punishment) the payoff when both defect.

The game is a prisoner's dilemma when

$$
T > R > P_D > S .
$$

The inequality $T > R$ says defecting pays against a cooperator; $P_D > S$ says defecting pays against a defector. Together they make D strictly dominant. The middle inequality $R > P_D$ says mutual cooperation beats mutual defection, which is the dilemma. For the petrol stations, $T = 90$, $R = 60$, $P_D = 40$ and $S = 20$, and indeed $90 > 60 > 40 > 20$. For the prisoners, measure payoffs as minus years: $T = 0$, $R = -1$, $P_D = -4$, $S = -7$, and again $0 > -1 > -4 > -7$.

<!-- visual:f13-1 -->

The figure draws the petrol-station matrix with arrows showing each player's incentive to switch. Horizontal arrows show B's incentives (B chooses the column), vertical arrows show A's (A chooses the row). Every arrow points towards the Low/Low cell, and no arrow leaves it. That cell is where the game comes to rest, even though the High/High cell, shaded as the jointly best outcome, has both players better off.

### Why this matters for firms

Lecture 16 insists that the prisoner's dilemma is not "just a cute example" but explains firm behaviour in many settings. Gruber's illustration is advertising. Imagine Coke and Pepsi were equally popular, so that with no advertising they would split the market. The lecture's made-up payoffs, in billions of dollars, are: neither advertises, 8 each; both advertise, 3 each (they still split the market, having spent heavily to stay where they were); one advertises alone, 13 for the advertiser and $-2$ for the other. Check the structure: $T = 13 > R = 8 > P_D = 3 > S = -2$. Advertising is dominant for each, and both end up with 3 instead of 8. Gruber calls this a **race to the bottom**.

He draws a striking lesson. Everything in the course so far has said that competition is good. Here competition is bad, *from the firms' point of view*: if they could cooperate, they would make more money. (Whether the advertising is bad for society is a separate question; consumers might learn something from it, or might simply be entertained.) The lecture also offers a real case: for many years makers of hard liquor did not advertise on US television. Gruber explains that this was not a government regulation, as many people believed, but a cooperative agreement among the producers, and that the agreement eventually broke down, so that spirits advertising now appears on television.

The textbook's version is a cartel game. Two equipment-rental firms have agreed to charge the price a single combined firm would charge. Each can cheat by cutting its price. Cheating raises a firm's profit if the rival does not respond, and is the better choice if the rival does cheat, so cheating is dominant; the two firms end up lowering their combined profits. Section 13.7 rebuilds this argument with real demand and cost curves.

> **Key idea: the prisoner's dilemma**
>
> In a prisoner's dilemma each player has a dominant strategy (defect), and the outcome when both play it is worse for both than mutual cooperation. Individually rational choices produce a collectively bad result. The lesson for oligopoly: firms would gain by cooperating, but each has an incentive to break any agreement.

## 13.4 Nash equilibrium and best responses

### When nobody has a dominant strategy

Dominant strategies make a game easy, but most games do not have them. A student in Lecture 16 asked what would happen if mutual confession led to 10 years each instead of 2. Gruber reworked the matrix on the spot and observed that now there is no dominant strategy: what a prisoner should do depends on what the other does, so "we can't quickly get the Nash equilibrium". We need a solution idea that does not rely on dominance. The one economists use is due to John Nash.

Gruber explains it with a picture of players around a board. Go round the circle, and ask each player: "Given what everyone else is doing, are you doing the best you can?" If every player says yes, nobody wants to change, and the game is at rest.

> **Definition 13.2 (best response and Nash equilibrium)**
>
> In a two-player game, a strategy $s_A$ is a **best response** of player A to B's strategy $s_B$ if $u_A(s_A, s_B) \ge u_A(s_A', s_B)$ for every strategy $s_A'$ of A. We write $BR_A(s_B)$ for the set of A's best responses to $s_B$; similarly $BR_B(s_A)$.
>
> A pair of strategies $(s_A^\ast, s_B^\ast)$ is a **Nash equilibrium** if each is a best response to the other:
>
> $u_A(s_A^\ast, s_B^\ast) \ge u_A(s_A, s_B^\ast)$ for every $s_A$, and $u_B(s_A^\ast, s_B^\ast) \ge u_B(s_A^\ast, s_B)$ for every $s_B$.

In words, as Gruber puts it: a Nash equilibrium is a point at which no player wants to change its strategy *given what the other players are doing*. Two features of the definition deserve attention.

First, the comparison is **unilateral**. We ask whether A could gain by changing *its own* strategy while B's stays fixed. We do not ask whether both could gain by changing together. That is why the prisoners' mutual confession is a Nash equilibrium although mutual silence is better for both: from (Confess, Confess), neither prisoner can shorten *his own* sentence by switching alone.

Second, a Nash equilibrium is a statement of **mutual consistency**, not a story about how players get there. Each player's strategy is optimal given correct beliefs about the others. In Gruber's words, the equilibrium concept is the rule that tells you when the game is "over", not in the sense that firms shut down but in the sense that you know what everybody is doing and nobody wants to change.

### Dominant strategies give Nash equilibria

The prisoner's dilemma solution is a Nash equilibrium. Given that A confesses, confessing is B's best response; given that B confesses, confessing is A's best response. The lecture makes this check explicitly. The connection holds in general.

> **Theorem 13.1 (dominant-strategy equilibrium)**
>
> If every player has a strictly dominant strategy, the profile in which each plays it is a Nash equilibrium, and it is the only Nash equilibrium.

**Proof.** Let $d_A$ and $d_B$ be the strictly dominant strategies. Because $d_A$ beats every other strategy of A against *every* strategy of B, it beats them in particular against $d_B$: $u_A(d_A, d_B) > u_A(s_A, d_B)$ for all $s_A \neq d_A$. So $d_A$ is a best response to $d_B$, and likewise $d_B$ is a best response to $d_A$: $(d_A, d_B)$ is a Nash equilibrium. For uniqueness, take any profile $(s_A, s_B)$ with, say, $s_A \neq d_A$. Then $u_A(d_A, s_B) > u_A(s_A, s_B)$, so A gains by switching to $d_A$, and $(s_A, s_B)$ is not an equilibrium. The same argument applies if $s_B \neq d_B$. ∎

The converse fails: most Nash equilibria do not involve dominant strategies, as the next example shows.

### Finding equilibria by marking best responses

For a game in a matrix there is a mechanical method. For each column (each strategy of B), mark A's highest payoff in that column: those are A's best responses. For each row, mark B's highest payoff in that row. A cell in which *both* payoffs are marked is a Nash equilibrium, because each player is best-responding to the other.

Two firms choose a product design. Firm A chooses Top, Middle or Bottom; firm B chooses Left, Centre or Right. Payoffs (A, B), in millions of dollars:

| | B: Left | B: Centre | B: Right |
|---|---|---|---|
| **A: Top** | 4, 3 | 1, 5 | 6, 2 |
| **A: Middle** | 3, 1 | 5, 4 | 2, 3 |
| **A: Bottom** | 2, 6 | 3, 2 | 4, 1 |

> **Worked example 13.2: a game with no dominant strategy**
>
> *A's best responses (column by column).* Against Left, A's payoffs are 4, 3, 2: best is Top. Against Centre: 1, 5, 3: best is Middle. Against Right: 6, 2, 4: best is Top.
>
> *B's best responses (row by row).* Against Top, B's payoffs are 3, 5, 2: best is Centre. Against Middle: 1, 4, 3: best is Centre. Against Bottom: 6, 2, 1: best is Left.
>
> *Cells where both are best responses.* (Middle, Centre): A's best response to Centre is Middle, and B's best response to Middle is Centre. Check the other candidates: (Top, Left) fails because B's best response to Top is Centre; (Top, Right) fails for the same reason; (Bottom, Left) fails because A's best response to Left is Top. The unique Nash equilibrium is (Middle, Centre), with payoffs (5, 4).
>
> *No dominant strategies.* A's best response changes with B's choice (Top, Middle, Top), so A has no dominant strategy; B's changes too (Centre, Centre, Left).
>
> *A second route: deleting dominated strategies.* For B, Centre beats Right in every row ($5 > 2$, $4 > 3$, $2 > 1$), so Right is strictly dominated and a rational B never plays it. Delete it. In the remaining game, Middle beats Bottom for A in both remaining columns ($3 > 2$, $5 > 3$): delete Bottom. Now for B, Centre beats Left in both remaining rows ($5 > 3$, $4 > 1$): delete Left. With only Centre left for B, A's best choice is Middle. The deletion process lands on the same equilibrium.

The deletion route, called *iterated elimination of strictly dominated strategies*, is a useful shortcut, but it does not always reach a single cell. Marking best responses always works for a finite matrix.

### Several equilibria, or none

A game may have more than one Nash equilibrium. Return to the student's question in Lecture 16, with years in prison: both silent, 1 each; one confesses alone, 0 for him and 5 for the other; both confess, 10 each.

| | B: Silent | B: Confess |
|---|---|---|
| **A: Silent** | 1, 1 | 5, 0 |
| **A: Confess** | 0, 5 | 10, 10 |

If B is silent, A prefers to confess ($0 < 1$). If B confesses, A prefers silence ($5 < 10$). Each prisoner wants to do the *opposite* of the other. Marking best responses gives two cells: (Confess, Silent) and (Silent, Confess). Both are Nash equilibria, and the theory alone does not say which will occur. Gruber was right that there is no quick route through dominant strategies; the best-response method finds both equilibria directly (Exercise 3 asks you to verify this).

A game may also have no Nash equilibrium in the strategies we have used so far. Midterm 3 of the 2007 course asked how many Nash equilibria there are in rock, paper, scissors, where the winner gets 1, the loser $-1$, and a tie 0:

| | B: Rock | B: Paper | B: Scissors |
|---|---|---|---|
| **A: Rock** | 0, 0 | −1, 1 | 1, −1 |
| **A: Paper** | 1, −1 | 0, 0 | −1, 1 |
| **A: Scissors** | −1, 1 | 1, −1 | 0, 0 |

In every cell, someone who is losing or tying could switch and win: in (Rock, Rock) either player gains by switching to Paper; in (Rock, Paper) A gains by switching to Scissors; and so on around the table. No cell has both payoffs marked, so there is no Nash equilibrium in which each player picks one option for sure. The official answer is "0 if only pure strategy Nash equilibria are considered". The qualification matters. *Beyond the course:* if players may randomize, choosing each option with probability one third, each player's expected payoff from every option is $\tfrac13(0) + \tfrac13(1) + \tfrac13(-1) = 0$, so nobody can gain by deviating, and that random pair is a "mixed-strategy" equilibrium. Nash proved that every finite game has at least one equilibrium once randomization is allowed. The 14.01 course works only with pure strategies, and so does this chapter. Rock, paper, scissors is also **zero-sum**: in every cell the payoffs add to zero, so one player's gain is exactly the other's loss. Oligopoly games are not zero-sum, which is precisely why cooperation is tempting.

### Equilibrium is not efficiency

The prisoner's dilemma shows that a Nash equilibrium can leave every player worse off than some other outcome. Economists say an outcome is **Pareto efficient** if no other outcome makes some player better off without making another worse off. (Total surplus in Chapter 11 is a related, but stronger, criterion.) Mutual confession is not Pareto efficient, because mutual silence is better for both. Worked example 13.2 shows that an equilibrium can be efficient: every other cell leaves at least one firm worse off than at (5, 4) (for instance (6, 2) helps A but hurts B), so no cell helps one firm without hurting the other. The equilibrium concept predicts what players *will* do; whether the result is good, for the players or for society, is a separate question that we must always ask separately.

## 13.5 Repeated games: can cooperation survive?

### The promise to punish

The prisoners meet once. Firms meet again and again: Coke and Pepsi make advertising decisions every year, and the petrol stations set prices every week. Lecture 16 shows that repetition can change everything. It is, in Gruber's words, the "one thing that allows you to overcome the prisoner's dilemma".

His example: Coke tells Pepsi, "I will not advertise as long as you don't; but the first time you advertise, I will advertise forever." Consider Pepsi's options. If it breaks the deal at once, it makes 13 in the first year (Coke is not advertising) and then 3 every year after, because Coke advertises forever and Pepsi's best reply to that is to advertise too. If it keeps the deal, it makes 8 every year. As Gruber says, 8 forever is certainly a better deal than 13 once and 3 forever after. The threat of permanent punishment turns cooperation into the profit-maximizing choice. The textbook calls such a threat a **trigger strategy**, and it describes a gentler relative, **tit-for-tat**: cooperate in the first round, then copy whatever the rival did in the previous round.

### How patient must the firms be?

Gruber's comparison of "8 forever" with "13 once, then 3 forever" adds payoffs from different years as if a dollar next year were worth a dollar today. Chapter-level depth requires us to say exactly when the argument works, and the lecture itself lists "how patient" players must be as one of the questions game theory goes on to ask. *Beyond the lecture's arithmetic*, here is the standard calculation.

Suppose a payoff of 1 received one period from now is worth $\delta$ today, where $0 < \delta < 1$ is the **discount factor**. (If money earns interest $r$ per period, $\delta = 1/(1 + r)$; a firm that worries the market may end could use a lower $\delta$.) A stream of $x$ every period forever, starting today, is worth

$$
x + \delta x + \delta^2 x + \cdots = \frac{x}{1 - \delta} ,
$$

by the formula for a geometric series, which is valid because $0 < \delta < 1$. Take a prisoner's dilemma with payoffs $T > R > P_D > S$ and the trigger strategy "cooperate until the rival defects, then defect forever". If both follow it, each earns $R$ forever, worth $R/(1 - \delta)$. A player who defects today earns $T$ today and then $P_D$ forever from tomorrow, worth $T + \delta P_D/(1 - \delta)$. Cooperation is the better choice when

$$
\frac{R}{1 - \delta} \ge T + \frac{\delta P_D}{1 - \delta} .
$$

Multiply both sides by $1 - \delta > 0$ (which keeps the inequality's direction): $R \ge (1 - \delta)T + \delta P_D$. Expand and collect the terms in $\delta$: $R - T \ge -\delta(T - P_D)$, that is $\delta(T - P_D) \ge T - R$. Since $T > P_D$ we can divide:

$$
\delta \ge \delta^{\min} = \frac{T - R}{T - P_D} .
$$

The numerator is the one-period gain from cheating; the denominator is that gain plus the per-period loss from the punishment that follows ($R - P_D$). Because $T > R > P_D$, the threshold lies strictly between 0 and 1, so some patience level always works. Cooperation survives when the future matters enough.

Two points keep this honest. First, we compared cooperating forever with defecting *today*; defecting in some later period is the same comparison restarted from that date, because every period looks alike from the inside. Second, the threat must be credible: after a defection, both players defecting forever is itself a Nash equilibrium of every later period (it is the one-shot equilibrium of Section 13.3), so nobody gains by refusing to carry out the punishment.

> **Worked example 13.3: how patient must the petrol stations be?**
>
> For the petrol stations, $T = 90$, $R = 60$, $P_D = 40$. The threshold is $\delta^{\min} = (90 - 60)/(90 - 40) = 30/50 = 3/5$.
>
> Check at $\delta = 0.6$ exactly: cooperating forever is worth $60/0.4 = 150$; cheating is worth $90 + 0.6 \times 40/0.4 = 90 + 60 = 150$. The two are equal, as they should be at the threshold. At $\delta = 0.8$: cooperating is worth $60/0.2 = 300$, cheating $90 + 0.8 \times 40/0.2 = 90 + 160 = 250$. Cooperation wins.
>
> In interest-rate terms, $\delta \ge 3/5$ means $1/(1 + r) \ge 3/5$, so $r \le 2/3$ per period. Prices are set weekly, so the per-week interest rate is tiny and $\delta$ is very close to 1: cooperation is easy to sustain here, *provided* each station can see the other's price and react quickly.
>
> For the lecture's Coke and Pepsi numbers ($T = 13$, $R = 8$, $P_D = 3$), $\delta^{\min} = 5/10 = 1/2$.

### The game must not end

Lecture 16 adds a crucial qualification: repetition enforces cooperation only if the game goes on forever (or, more precisely, has no known last period). Gruber's example: suppose both firms know the government will ban soft-drink advertising in 10 years. In the last year before the ban, Pepsi should advertise, because Coke has no future in which to punish it. Coke knows this, so it advertises in that year too. But then the year before is effectively the last year in which cooperation could be rewarded, and the same logic applies there. Working backwards, cooperation unravels all the way to the first year.

This argument is called **backward induction**. Laid out for a game known to last exactly three rounds:

1. Round 3 is a one-shot prisoner's dilemma: no future, so each player defects.
2. In round 2, both know round 3 will be mutual defection whatever happens now. Behaviour in round 2 cannot change round 3, so round 2 is effectively one-shot too: each defects.
3. The same reasoning applies to round 1. Both defect from the start.

Gruber notes the assumption behind this: symmetric information. If Pepsi knew about the ban and Coke did not, Pepsi could cooperate until the next-to-last year and then exploit Coke. In real markets the "end" is rarely known with certainty, which is one reason cooperation does sometimes survive. Section 13.7 returns to these ideas for cartels, where they matter most.

> **Key idea: repetition**
>
> In a prisoner's dilemma repeated with no known last round, the threat of future punishment can sustain cooperation, provided players are patient enough: $\delta \ge (T - R)/(T - P_D)$. If the game has a known last round, backward induction unravels cooperation from the end, and players defect from the start.
## 13.6 Cournot competition: choosing quantities

### From two choices to a continuum

The games so far gave each player two or three options. Real firms choose numbers: how many flights, how many tonnes, how many seats. Lecture 16 moves from the prisoner's dilemma to a model in which each firm chooses its output from a whole continuum. The model is named after Antoine Augustin Cournot, the French mathematician who proposed it in 1838, more than a century before Nash; Nash's equilibrium idea turns out to be exactly what Cournot was using.

> **Definition 13.3 (Cournot model and Cournot equilibrium)**
>
> In the **Cournot model**, firms producing an identical good choose their *quantities* simultaneously; the market price is then whatever price makes buyers willing to purchase the total quantity, read off the market (inverse) demand curve. A **Cournot equilibrium** (or Cournot–Nash equilibrium) is a list of quantities, one per firm, such that each firm's quantity maximizes its profit given the quantities of all the other firms.

This is the Nash definition with quantities as strategies. Gruber's phrasing: you are in Cournot equilibrium when each firm says, "I'm happy with what I'm producing given what everybody else is producing."

The lecture lists the steps for solving such a model.

1. **Residual demand.** For each firm, find the demand left over for it, given the quantities of the others. This is the residual demand idea of Chapter 9: there the other firms' supply depended on price; here the others' quantities are fixed numbers.
2. **Marginal revenue.** From the residual demand, compute the firm's marginal revenue. It depends on the other firms' quantities.
3. **Best response.** Set marginal revenue equal to marginal cost and solve for the firm's quantity as a function of the others' quantities. Do steps 1 to 3 for every firm.
4. **Solve.** With $n$ firms there are now $n$ equations in $n$ unknowns. A solution is a Cournot equilibrium. (If there is no solution, there is no equilibrium of this kind.)

Gruber describes step 3 memorably: each firm acts as "a monopoly except for the stuff produced by the other guy".

### The running example

Two coach companies, Alpha and Beta, are the only operators allowed on an intercity route. Each must decide, months in advance, how many seats per month to put on the road: buying coaches and hiring drivers takes time, so capacity is the decision and the fare then adjusts until the seats are filled. (Section 13.11 explains why this "capacity first" feature makes quantity competition the right model.) Market demand for seats, in thousands per month, is

$$
P = 130 - Q, \qquad Q = q_A + q_B ,
$$

where $P$ is the fare in dollars, $q_A$ and $q_B$ are the two firms' seat numbers (thousands), and $Q$ is the total. Each firm has constant marginal cost $c = 10$ dollars per seat and no fixed cost, so marginal cost equals average cost. Profits are therefore in thousands of dollars per month.

Two benchmarks from earlier chapters come first. If Alpha were a monopolist, its marginal revenue would be $130 - 2Q$ (Chapter 12: with linear demand, marginal revenue has the same intercept and twice the slope). Setting $130 - 2Q = 10$ gives $Q = 60$ and $P = 130 - 60 = 70$, with profit $(70 - 10) \times 60 = 3600$. If the market were perfectly competitive, price would equal marginal cost: $P = 10$ and $Q = 130 - 10 = 120$, with zero profit.

### Step 1 and 2: residual demand and residual marginal revenue

Suppose Alpha believes Beta will offer $q_B$ seats. Whatever fare results, Beta's seats are part of the total, so the fare when Alpha offers $q_A$ is

$$
P = 130 - q_A - q_B = (130 - q_B) - q_A .
$$

For fixed $q_B$, this is a demand curve for Alpha alone: Alpha's **residual demand**. It is the market demand curve shifted left by $q_B$; its intercept is $130 - q_B$ and its slope is still $-1$. Alpha's revenue is

$$
TR_A = P\,q_A = (130 - q_B)\,q_A - q_A^2 ,
$$

and its marginal revenue, differentiating with respect to the only thing Alpha controls, $q_A$, while holding $q_B$ fixed, is

$$
MR_A = \frac{\partial TR_A}{\partial q_A} = 130 - 2q_A - q_B .
$$

We use the partial-derivative symbol $\partial$ to signal that $q_B$ is held constant; this is the precise meaning of "taking the other firm's output as given".

### Step 3: the best-response function

Setting $MR_A = MC$:

$$
130 - 2q_A - q_B = 10 \quad\Longrightarrow\quad 2q_A = 120 - q_B \quad\Longrightarrow\quad q_A = 60 - \tfrac12 q_B .
$$

Is this a maximum? Alpha's profit is $\pi_A = (130 - q_A - q_B)q_A - 10q_A$, whose second derivative with respect to $q_A$ is $-2 < 0$, so profit is a downward-opening parabola in $q_A$ and the critical point is its peak. One more detail: if $q_B > 120$, the formula would give a negative quantity. Then even the first seat would sell for less than its cost of \$10 (the fare at $q_A = 0$ would be $130 - q_B < 10$), so Alpha's best response is to offer nothing. The full best-response function, also called the **reaction function**, is

$$
q_A = BR_A(q_B) = \begin{cases} 60 - \tfrac12 q_B & \text{if } 0 \le q_B \le 120,\\ 0 & \text{if } q_B > 120. \end{cases}
$$

> **Worked example 13.4: Alpha's best responses**
>
> *Beta offers nothing* ($q_B = 0$). Alpha's residual demand is the whole market demand, and $BR_A(0) = 60$: Alpha behaves as a monopolist, with fare \$70.
>
> *Beta offers 50.* Residual demand is $P = 80 - q_A$, residual marginal revenue $80 - 2q_A$. Setting it equal to 10 gives $q_A = 35$; the formula agrees, $60 - 25 = 35$. Total seats 85, fare $130 - 85 = 45$, Alpha's profit $(45 - 10) \times 35 = 1225$.
>
> *Sanity check by trying neighbours.* At $q_A = 34$ the fare is 46 and profit is $36 \times 34 = 1224$; at $q_A = 36$ the fare is 44 and profit is $34 \times 36 = 1224$. Both are below 1225, as they must be at the peak.
>
> *Beta offers 120.* Then $BR_A(120) = 0$: the market is already saturated at the competitive quantity, and the fare would not cover cost on any extra seat.
>
> *Reading the slope.* Every extra seat Beta offers lowers Alpha's best response by half a seat. Alpha responds to more output by its rival with less output of its own, but it does not fully offset the rival's increase.

Why half? Alpha's residual demand shifts left by the full amount of Beta's increase, and a monopolist facing linear demand produces half of the gap between the demand intercept and marginal cost. Shifting the intercept down by 1 reduces that half-gap by $\tfrac12$.

The figure below shows the residual-demand construction at the value of $q_B$ that will turn out to be the equilibrium, $q_B = 40$. Compare it with Figure 16-2 of the lecture handout, which does the same thing for the airline example.

<!-- visual:f13-2 -->

The market demand curve $P = 130 - Q$ is the outer line. Taking Beta's 40 thousand seats as given, Alpha's residual demand is the same line shifted 40 units to the left: $P = 90 - q_A$. Its residual marginal revenue, $90 - 2q_A$, has the same intercept and twice the slope. Residual marginal revenue meets marginal cost at $q_A = 40$, and Alpha reads the fare off its residual demand curve: $90 - 40 = 50$. Notice that Alpha does exactly what the monopolist of Chapter 12 does, but on a demand curve that its rival has shrunk.

### Step 4: the equilibrium

The problem is symmetric: Beta has the same cost and faces the same market, so by exactly the same algebra with the letters swapped,

$$
q_B = BR_B(q_A) = 60 - \tfrac12 q_A \qquad (0 \le q_A \le 120).
$$

Lecture 17 points out this shortcut: in a symmetric problem, once you have one firm's best response, you can write down the other's. A Cournot equilibrium is a pair $(q_A^\ast, q_B^\ast)$ lying on *both* reaction functions. Substitute Beta's into Alpha's:

$$
q_A = 60 - \tfrac12\left(60 - \tfrac12 q_A\right) = 60 - 30 + \tfrac14 q_A = 30 + \tfrac14 q_A .
$$

Subtract $\tfrac14 q_A$ from both sides: $\tfrac34 q_A = 30$, so $q_A^\ast = 40$, and then $q_B^\ast = 60 - 20 = 40$. (In a symmetric problem you could also guess that the equilibrium is symmetric, set $q_A = q_B = q$ in one reaction function, $q = 60 - q/2$, and get $q = 40$ in one line.)

The total is $Q^\ast = 80$ and the fare is $P^\ast = 130 - 80 = 50$. Each firm earns $\pi^\ast = (50 - 10) \times 40 = 1600$, so industry profit is 3200.

*Verification that this is a Nash equilibrium.* Given $q_B = 40$, Alpha's best response is $60 - 20 = 40$; given $q_A = 40$, Beta's best response is 40. Neither firm can gain by changing its output alone. For example, if Alpha raised its output to 41, the fare would fall to 49 and its profit would be $39 \times 41 = 1599 < 1600$; if it cut to 39, the fare would rise to 51 and profit would be $41 \times 39 = 1599 < 1600$.

<!-- visual:f13-3 -->

This figure is the analogue of Figure 16-3 in the lecture handout. Alpha's output is on the horizontal axis and Beta's on the vertical. Alpha's reaction function runs from $(60, 0)$, where Alpha is a monopolist because Beta produces nothing, up to $(0, 120)$, where Beta's output is so large that Alpha produces nothing. It is the steeper line. Beta's reaction function is its mirror image in the 45-degree line, running from $(0, 60)$ to $(120, 0)$. The equilibrium is where they cross, at $(40, 40)$. Also marked are the points where total output is 60 (the dashed line of output pairs that would replicate the monopoly, including the cartel point $(30, 30)$ used in Section 13.7) and where total output is 120 (the competitive total). The equilibrium total, 80, lies between them.

Gruber's reading of the diagram is worth repeating. American might "like" the point $(96, 0)$ on the airline diagram, where it is a monopolist. But that point is not on United's reaction function: at a monopoly fare, United sees money to be made and enters. As United takes passengers, American's residual demand shrinks and American moves along its own reaction function. Only where the two reaction functions cross is each firm content with what it is doing, so only there can the market rest.

### The course's airline example

Lecture 16, following the numbers in Perloff's textbook, uses airline demand $P = 339 - Q$ (thousands of passengers) with marginal cost \$147 for both American and United. The same four steps give: as a monopolist, American would set $339 - 2Q = 147$, so $Q = 96$ thousand passengers at a fare of \$243. If American expects United to fly 64 thousand, its residual demand is $P = 275 - q_A$, its residual marginal revenue is $275 - 2q_A$, and setting this equal to 147 gives $q_A = 64$ and a fare of \$211. In general American's best response is $q_A = 96 - \tfrac12 q_U$, which hits zero when $q_U = 192$ (the "192 point" a student asked about in the lecture). The symmetric equilibrium is 64 thousand passengers each, a total of 128 thousand, at a fare of $339 - 128 = 211$ dollars. Every number in the lecture's figure handout comes from these formulas; Exercise 8 lets you rebuild the same structure in a different market.

### The general linear Cournot duopoly

Let us now do the algebra once and for all, allowing the two firms to have different costs. Market demand is $P = a - bQ$ with $a > 0$, $b > 0$; firm $i$ has constant marginal cost $c_i$, with $c_i < a$. Firm A's profit is

$$
\pi_A = (a - bq_A - bq_B)\,q_A - c_A q_A .
$$

Its first-order condition, $\partial \pi_A/\partial q_A = 0$, is

$$
a - 2bq_A - bq_B - c_A = 0 \quad\Longrightarrow\quad q_A = \frac{a - c_A - bq_B}{2b} ,
$$

and similarly $q_B = (a - c_B - bq_A)/(2b)$. To solve the pair, write them as $2bq_A + bq_B = a - c_A$ and $bq_A + 2bq_B = a - c_B$. Multiply the first by 2 and subtract the second: $3bq_A = 2(a - c_A) - (a - c_B) = a - 2c_A + c_B$. Hence, provided both quantities come out positive (the case where one does not is discussed below),

$$
q_A^\ast = \frac{a - 2c_A + c_B}{3b}, \qquad q_B^\ast = \frac{a - 2c_B + c_A}{3b}, \qquad P^\ast = \frac{a + c_A + c_B}{3} .
$$

The price follows from $P = a - b(q_A + q_B) = a - (2a - c_A - c_B)/3$. There is a tidy formula for profits too. Rearranging A's first-order condition, $a - bq_A - bq_B - c_A = bq_A$, and the left side is $P - c_A$. So **each firm's mark-up equals $b$ times its own quantity**, and

$$
\pi_i^\ast = (P^\ast - c_i)\,q_i^\ast = b\,(q_i^\ast)^2 .
$$

For the coach market ($a = 130$, $b = 1$, $c_A = c_B = 10$): $q^\ast = (130 - 20 + 10)/3 = 40$, $P^\ast = 150/3 = 50$, and $\pi^\ast = 40^2 = 1600$, as before. With identical costs $c$, the formulas simplify to $q^\ast = (a - c)/(3b)$ for each firm: each produces one third of the competitive quantity $(a - c)/b$, so together they produce two thirds of it, while a monopolist produces one half.

> **Worked example 13.5: a cost advantage**
>
> Beta's drivers win a pay rise, and its marginal cost rises to \$25, while Alpha's stays at \$10. Demand is unchanged.
>
> *Reaction functions.* Alpha: $q_A = (130 - 10 - q_B)/2 = 60 - \tfrac12 q_B$, unchanged. Beta: $q_B = (130 - 25 - q_A)/2 = 52.5 - \tfrac12 q_A$. Beta's reaction function has shifted inwards by 7.5 seats at every value of $q_A$.
>
> *Equilibrium.* $q_A^\ast = (130 - 20 + 25)/3 = 135/3 = 45$ and $q_B^\ast = (130 - 50 + 10)/3 = 90/3 = 30$. Check on the reaction functions: $60 - 15 = 45$ and $52.5 - 22.5 = 30$.
>
> *Price and profits.* $Q^\ast = 75$, $P^\ast = 130 - 75 = 55$ (and the formula gives $(130 + 10 + 25)/3 = 55$). Alpha earns $(55 - 10) \times 45 = 2025 = 45^2$; Beta earns $(55 - 25) \times 30 = 900 = 30^2$.
>
> *Comparison with the symmetric case.* The low-cost firm expands (40 to 45), the high-cost firm contracts (40 to 30), total output falls (80 to 75) and the price rises (50 to 55). Alpha's profit rises from 1600 to 2025, because its rival's misfortune leaves it a larger residual demand.

The formula $q_B^\ast = (a - 2c_B + c_A)/(3b)$ also shows when a firm is too inefficient to produce at all: Beta produces a positive amount only if $c_B < (a + c_A)/2$. With $a = 130$ and $c_A = 10$ the cut-off is \$70, which is exactly Alpha's monopoly price. That makes sense: if Beta's marginal cost is at least the price Alpha would charge as a monopolist, Beta cannot profitably sell a single seat even when Alpha behaves as a monopolist, and Alpha simply *is* a monopolist.

The firms need not be symmetric in their cost *functions* either: Lecture 17 stresses that symmetry is a convenience, not part of the model, and Problem Set 7 gives the two duopolists a quadratic and a linear cost function. The four steps are the same; only the marginal cost in step 3 changes (Exercise 9).

### How might the market get there?

The Nash equilibrium is a statement about where the market can rest, not a story about how it arrives. Still, a simple story helps intuition, and it is close to the one Gruber tells about United "stealing" passengers from a monopolist American. Suppose Alpha starts as a monopolist with 60 thousand seats. Beta enters and best-responds: $BR_B(60) = 30$. Alpha re-optimizes against 30: $BR_A(30) = 45$. Beta re-optimizes against 45: $37.5$. Then Alpha: $60 - 18.75 = 41.25$. Then Beta: $39.375$. The quantities zig-zag towards $(40, 40)$.

The algebra shows why. If one firm produces $40 + d$, the other's best response is $60 - \tfrac12(40 + d) = 40 - \tfrac12 d$: the deviation from equilibrium is halved and changes sign at every step. After $t$ rounds the deviation is $(-\tfrac12)^t$ times the starting deviation, which shrinks to zero. This adjustment converges because each reaction function has slope $-\tfrac12$, of magnitude less than 1, so each response is smaller than the deviation that provoked it. The story assumes firms that naively expect their rival never to change again, which is exactly what they keep observing to be false, so do not read it as a theory of behaviour; it is a picture of why the crossing point is the natural resting place.

The interactive figure lets you explore all of this.

<!-- visual:i13-1 -->

Use the cost sliders to give the firms different marginal costs, and watch the reaction functions shift and the equilibrium move along the other firm's reaction function (raising Beta's cost from 10 to 25 reproduces Worked example 13.5). Drag the point marking Beta's output (Alpha's guess about what Beta will do) and see Alpha's best response, the residual demand construction in the side panel, and the profit Alpha would earn. Press "Step" to run the zig-zag adjustment from any starting point, and switch on the cartel and Stackelberg overlays after reading Sections 13.7 and 13.10.

> **Key idea: Cournot equilibrium**
>
> Each firm treats its rivals' outputs as fixed, maximizes profit on its residual demand curve (marginal revenue equals marginal cost), and so obtains a best-response function. The Cournot equilibrium is where all best-response functions hold at once. With linear demand $P = a - bQ$ and constant costs, $q_i^\ast = (a - 2c_i + c_j)/(3b)$, $P^\ast = (a + c_A + c_B)/3$ and $\pi_i^\ast = b(q_i^\ast)^2$. Total output lies between the monopoly and competitive levels.

## 13.7 Collusion and cartels

### Acting as one monopolist

At the Cournot equilibrium each coach company earns 1600. Couldn't they do better by agreeing to restrict output? Lecture 17 asks exactly this, and answers that mathematically it is easy: pretend to be one firm, produce what that monopolist would produce, and split the profit. That is how a cartel works.

For the coach market the monopoly total is $Q = 60$ at a fare of \$70, with industry profit $(70 - 10) \times 60 = 3600$. Splitting it equally, each firm offers 30 thousand seats and earns 1800, compared with 1600 in the Cournot equilibrium: an increase of $200/1600 = 12.5\%$, one eighth.

The lecture's airline numbers give exactly the same ratio. As a cartel, American and United would fly 48 thousand passengers each at the monopoly fare of \$243, each earning $48 \times (243 - 147) = 4608$, that is \$4,608,000. As Cournot competitors each earned $64 \times (211 - 147) = 4096$, or \$4,096,000. Gruber notes that cartelization raises profits by an eighth. This is no coincidence.

> **Theorem 13.2 (the cartel premium in the linear duopoly)**
>
> With linear demand $P = a - bQ$ and two firms with the same constant marginal cost $c < a$, each firm's profit when the two share the monopoly profit equally is exactly $\tfrac98$ of its Cournot profit.

**Proof.** The monopoly sets $a - 2bQ = c$, so $Q_m = (a - c)/(2b)$ and $P_m - c = a - bQ_m - c = (a - c)/2$. Monopoly profit is $(P_m - c)Q_m = (a - c)^2/(4b)$, and half of it is $(a - c)^2/(8b)$. In the Cournot equilibrium, $q^\ast = (a - c)/(3b)$ and $\pi^\ast = b(q^\ast)^2 = (a - c)^2/(9b)$. The ratio is $\dfrac{(a - c)^2/(8b)}{(a - c)^2/(9b)} = \dfrac{9}{8}$. ∎

Check with the coach numbers: $(a - c)^2 = 120^2 = 14400$, so half the monopoly profit is $14400/8 = 1800$ and Cournot profit is $14400/9 = 1600$. With the airline numbers, $(339 - 147)^2 = 192^2 = 36864$, so $36864/8 = 4608$ and $36864/9 = 4096$.

Just as the prisoners would both have been better off staying silent, the two firms would both be better off forming the cartel. So why, Gruber asks, don't we see cartels everywhere? He gives two reasons and insists on their order: economists always put the economics first and the law second.

### Reason 1: every member wants to cheat

Suppose the cartel is running: 30 thousand seats each, fare \$70, profit 1800 each. Alpha quietly adds 2 thousand seats. Total output rises to 62 and the fare falls to \$68. Has Alpha shot itself in the foot by lowering the price? Alpha's profit is now $32 \times (68 - 10) = 1856$, *more* than 1800. Beta, still offering 30, now earns $30 \times 58 = 1740$. Alpha has gained at Beta's expense.

The lecture runs the same experiment with the airlines: American raises its flights from 48 to 50, the total rises to 98, the fare falls to \$241, and American's profit becomes $50 \times (241 - 147) = 4700$, above the cartel's 4608, while United's falls to $48 \times 94 = 4512$.

Gruber's intuition goes back to the poisoning effect of Chapter 12. When a monopolist sells one more unit it gains the price of that unit but "poisons" the price of every unit it was already selling, and at the monopoly output the two effects balance exactly. When one cartel member sells more, it gets *all* of the gain from the extra unit but bears only *its share* of the poisoning effect; the rest falls on the other members' sales. A monopolist would never "cheat itself", because it would feel the whole poisoning effect. A cartel member does not. Here is the general statement.

> **Theorem 13.3 (cartels are unstable)**
>
> Let inverse demand $P(Q)$ be differentiable with $P'(Q) < 0$, and let each of two firms have constant marginal cost $c$. Suppose the firms produce the joint-profit-maximizing total $Q_m > 0$, split as $q_A + q_B = Q_m$ with $q_B > 0$. Then increasing $q_A$ slightly raises firm A's profit.

**Proof.** Joint profit is $(P(Q) - c)Q$. At its maximum the first-order condition holds:

$$
P(Q_m) + Q_m P'(Q_m) - c = 0 .
$$

Firm A's own profit is $\pi_A = (P(q_A + q_B) - c)\,q_A$. Its derivative with respect to $q_A$, holding $q_B$ fixed, is

$$
\frac{\partial \pi_A}{\partial q_A} = P(Q_m) - c + q_A P'(Q_m) = \underbrace{\big[P(Q_m) + Q_m P'(Q_m) - c\big]}_{=\,0} - q_B P'(Q_m) = -q_B P'(Q_m) .
$$

The second equality writes $q_A = Q_m - q_B$. Since $P' < 0$ and $q_B > 0$, the result is positive. ∎

The term $-q_B P'(Q_m)$ is precisely the part of the poisoning effect that lands on the *other* firm's sales, which A ignores when acting alone. For the coach cartel, $-q_B P' = -30 \times (-1) = 30$: each extra seat Alpha adds raises its profit by about \$30 (thousand per thousand seats) at the margin. Directly: $P - c + q_A P' = 60 + 30 \times (-1) = 30$.

How far would a cheating Alpha go? If it expects Beta to stick to 30, its best response is $BR_A(30) = 60 - 15 = 45$. The fare falls to $130 - 75 = 55$, and Alpha earns $45 \times 45 = 2025$ while the loyal Beta earns $30 \times 45 = 1350$.

> **Worked example 13.6: the cartel as a prisoner's dilemma**
>
> Restrict each coach company to two choices: **Keep** the cartel quota of 30, or **Cheat** by producing the Cournot quantity, 40. Compute each cell from $P = 130 - q_A - q_B$ and $\pi_i = (P - 10)q_i$.
>
> - Both keep: $Q = 60$, $P = 70$, each earns $60 \times 30 = 1800$.
> - Alpha cheats, Beta keeps: $Q = 70$, $P = 60$, Alpha earns $50 \times 40 = 2000$, Beta earns $50 \times 30 = 1500$.
> - Both cheat: $Q = 80$, $P = 50$, each earns $40 \times 40 = 1600$.
>
> In the notation of Section 13.3, $T = 2000 > R = 1800 > P_D = 1600 > S = 1500$: a prisoner's dilemma. Cheating is dominant ($2000 > 1800$ and $1600 > 1500$), and the equilibrium is the Cournot outcome.

The resulting payoff matrix (Alpha's profit first, thousands of dollars per month):

| | Beta: Keep (30) | Beta: Cheat (40) |
|---|---|---|
| **Alpha: Keep (30)** | 1800, 1800 | 1500, 2000 |
| **Alpha: Cheat (40)** | 2000, 1500 | 1600, 1600 |

A student in Lecture 17 asked whether the Cournot equilibrium was "the lower right hand box" of the prisoner's dilemma. Gruber's answer was cautious: the parallel that matters, he said, is the equilibrium concept, and the firms end up "in that lower corner" because they do not cooperate. The matrix makes the parallel exact: restricted to these two quantities, the cartel game *is* a prisoner's dilemma, and its lower right-hand box is the Cournot outcome.

Knowing that its partner is tempted, each firm expects to be cheated, and so cheats first; Gruber says the whole thing falls apart. The repeated-game argument of Section 13.5 offers a way out: if each firm credibly threatens to return to Cournot output forever after any cheating, and the relationship has no known end, cooperation can be enforced. For the coach cartel, the best one-period cheat yields 2025 instead of 1800, and the punishment reduces profit from 1800 to 1600 per period, so cooperation is sustainable when $\delta \ge (2025 - 1800)/(2025 - 1600) = 225/425 = 9/17$ (Exercise 13 derives this). But the lecture stresses the condition: this works only if the game never ends, or at least has no known end, and only if cheating can be *seen*.

### Reason 2: cartels are illegal

Gruber puts the law second, because firms are often clever enough to get around laws. In the United States in the late nineteenth century, cartels called **trusts** were common in sugar, railroads and other industries; the lecture says this is how the robber barons made their fortunes. Congress then passed the **antitrust laws** (the first, the Sherman Act, dates from 1890), which forbid such agreements, and the Antitrust Division of the Department of Justice exists to prosecute them. Most other countries have similar laws.

But firms can collude without a written agreement. Gruber describes the trick: "you raise your price and I'll do it two weeks later", so that it looks as if one firm is simply following the other. The textbook calls this **tacit collusion**, often through **price leadership**, and notes the difficulty for enforcers: in a perfectly competitive market prices also move together when costs or demand change, so parallel pricing alone proves nothing.

### What makes cartels easier or harder

The lecture and the textbook point to several features that decide whether a cartel survives.

- **Number of members.** With two firms, cheating is easy to detect and to blame. With many it is hard to tell who is cheating. Gruber's example is OPEC: an organization of many countries whose individual sales are hard to track, so that a member can quietly pump extra oil. The textbook adds that OPEC acted much like a monopoly in the 1970s but was weakened by the mid-1980s, both by cheating and by expanded output from non-members such as Mexico and Norway.
- **Entry.** The lecture describes a mercury cartel in which Italy and Spain controlled the market successfully until other countries entered and the cartel broke down. Outsiders can undercut the cartel price.
- **Monitoring devices.** Anything that lets members observe each other's output makes cheating easier to punish. Gruber's striking case is the 1981 **voluntary export restraint** on Japanese cars. Rather than impose a quota on imports, the Reagan administration persuaded Japanese producers to "voluntarily" limit their US sales. The lecture offers two explanations for why they agreed: fear that a real quota would follow, or delight that the US government had just handed them what they could not achieve themselves, an enforced cartel with public monitoring of how many cars each sold. Gruber concludes that it worked like a quota: American consumers paid higher prices, and Japanese producers earned large profits.
- **Enforceable penalties.** If cheating could be punished by a binding penalty, cooperation would be easy. Midterm 3 of the 2007 course asks how large a penalty, paid to the partner in case of deviation, would make a cartel agreement self-enforcing. The answer is the gain from the best deviation: in the coach market, $2025 - 1800 = 225$. Of course, such a contract is exactly what antitrust law refuses to enforce.

> **Key idea: cartels**
>
> A cartel maximizes joint profit by acting as a monopolist and dividing the output. At the cartel quantities, each member gains by producing more, because it captures all the revenue from the extra output but bears only part of the resulting price fall. The cartel is a prisoner's dilemma whose non-cooperative outcome is the Cournot equilibrium. Cartels survive only with patience, good monitoring and few members, and they are illegal under antitrust law.

## 13.8 Comparing market structures

### Quantity, price and profit

We now have three answers to "what happens in a market with this demand and this cost?". Lecture 17 puts them side by side for the airline example: monopoly (or a cartel) carries 96 thousand passengers, with profit of \$4,608,000 per firm if the two airlines split it; Cournot duopoly carries 128 thousand, with \$4,096,000 per firm; and perfect competition carries 192 thousand at a fare equal to marginal cost, \$147, with zero profit. The coach market gives the same pattern.

| Market structure | Total seats $Q$ | Fare $P$ | Profit per firm | Industry profit | Consumer surplus | Deadweight loss |
|---|---|---|---|---|---|---|
| Monopoly or cartel (2 firms) | 60 | 70 | 3600 (cartel: 1800 each) | 3600 | 1800 | 1800 |
| Cournot duopoly | 80 | 50 | 1600 | 3200 | 3200 | 800 |
| Perfect competition | 120 | 10 | 0 | 0 | 7200 | 0 |

Oligopoly leads to less output and more profit than perfect competition; monopoly to even less output and even more profit. Prices rank the other way.

### Welfare

How do the structures compare in total surplus? We use the tools of Chapter 11. With demand $P = 130 - Q$ and constant marginal cost 10, the surplus-maximizing quantity is the competitive one, 120, and the maximum total surplus is the triangle between the demand curve and the marginal-cost line: $\tfrac12 \times 120 \times 120 = 7200$. At any quantity $Q$ below 120 with price $P = 130 - Q$:

- consumer surplus is the triangle under demand and above the price, $\tfrac12 \times Q \times (130 - P) = \tfrac12 Q^2$;
- producer surplus is industry profit, $(P - 10) \times Q$, since there are no fixed costs;
- deadweight loss is the triangle between demand and marginal cost over the units not traded, $\tfrac12 \times (120 - Q) \times (P - 10) = \tfrac12 (120 - Q)^2$.

For the Cournot duopoly, $Q = 80$: consumer surplus $\tfrac12 \times 80^2 = 3200$, producer surplus 3200, deadweight loss $\tfrac12 \times 40^2 = 800$, and indeed $3200 + 3200 + 800 = 7200$. For the monopoly, $1800 + 3600 + 1800 = 7200$. Total surplus is 7200 under competition, 6400 under Cournot duopoly and 5400 under monopoly.

<!-- visual:f13-4 -->

The figure places the three outcomes on one demand diagram. Each outcome is a point on the demand curve: monopoly at $(60, 70)$, Cournot duopoly at $(80, 50)$, competition at $(120, 10)$. For each, the deadweight-loss triangle sits to the right of the outcome, between demand and the marginal-cost line. Notice how the triangle shrinks as the outcome slides down the demand curve towards the competitive point: its two legs, $120 - Q$ and $P - 10$, shrink together, so the area falls with the *square* of the output shortfall.

Lecture 17 draws the conclusion: social welfare is highest under perfect competition and lowest under monopoly, with oligopoly in between. Gruber also offers a rule of thumb. Deadweight loss comes from trades that are not made, and under perfect competition every trade with positive surplus is made. So **quantity is a good indicator of welfare**: the closer total output is to the competitive level, the smaller the deadweight loss, roughly speaking. He is careful to say this is not always true. It can fail, for instance, when output is produced inefficiently (high-cost firms producing while low-cost firms are held back, as can happen in asymmetric Cournot markets), or when the competitive benchmark is not available because of economies of scale. Exercise 15 explores the second case.

The ranking leads straight to Gruber's next question: does the number of firms determine welfare? One firm, two firms, "infinitely many" firms: can we fill in the cases in between?
## 13.9 Cournot with many firms

### The n-firm equilibrium

Lecture 17 answers Gruber's question for the Cournot model: the more firms there are, the closer the market comes to perfect competition. Gruber tells the class that solving with three firms is "the same math", three equations in three unknowns. Let us do it for any number $n$ of identical firms at once.

Demand is $P = a - bQ$, where now $Q = q_1 + q_2 + \cdots + q_n$, and every firm has constant marginal cost $c < a$. Fix a firm $i$ and write $Q_{-i}$ for the total output of all the *other* firms (read "Q minus i"). Firm $i$'s residual demand is $P = (a - bQ_{-i}) - bq_i$, and its profit is

$$
\pi_i = (a - bQ_{-i} - bq_i - c)\,q_i .
$$

Setting $\partial \pi_i/\partial q_i = 0$, with $Q_{-i}$ held fixed:

$$
a - bQ_{-i} - 2bq_i - c = 0 .
$$

Since $Q_{-i} + 2q_i = Q + q_i$, this can be written $a - c - bQ - bq_i = 0$, or

$$
q_i = \frac{a - c - bQ}{b} .
$$

The right-hand side is the same for every firm, so in any Cournot equilibrium in which every firm produces a positive amount, **all firms produce the same amount**: $q_i = q$ for all $i$, and $Q = nq$. (This is a proof that the equilibrium is symmetric, not an assumption. A firm producing zero cannot coexist with a producing rival: it would need $a - c - bQ \le 0$, while the rival's equation says $a - c - bQ = bq_j > 0$.) Substituting $Q = nq$: $bq = a - c - bnq$, so $(n + 1)bq = a - c$ and

$$
q^\ast = \frac{a - c}{(n + 1)b}, \qquad Q^\ast = \frac{n}{n + 1}\cdot\frac{a - c}{b}, \qquad P^\ast = c + \frac{a - c}{n + 1} .
$$

Conversely, each firm's profit is a downward-opening parabola in its own $q_i$, so the first-order condition identifies its maximum and this symmetric profile really is an equilibrium. The price formula follows from $P^\ast = a - bQ^\ast = a - \frac{n}{n + 1}(a - c) = c + \frac{a - c}{n + 1}$. As before, each firm's mark-up is $P^\ast - c = bq^\ast$, so each earns $\pi^\ast = b(q^\ast)^2 = (a - c)^2/\big((n + 1)^2 b\big)$.

Check the special cases. With $n = 1$, $Q^\ast = \tfrac12 (a - c)/b$ and $P^\ast = c + \tfrac12(a - c) = (a + c)/2$: the monopoly outcome. With $n = 2$, we recover the duopoly of Section 13.6. As $n \to \infty$, $n/(n + 1) \to 1$ and $(a - c)/(n + 1) \to 0$, so $Q^\ast \to (a - c)/b$ and $P^\ast \to c$: the competitive outcome. This is precisely the claim in the course's review notes: as the number of firms goes to infinity, Cournot equilibrium approaches competitive equilibrium; as it goes to one, it approaches monopoly.

> **Worked example 13.7: adding coach companies**
>
> In the coach market, $a - c = 120$ and $b = 1$, so $q^\ast = 120/(n + 1)$, $P^\ast = 10 + 120/(n + 1)$, $\pi^\ast = (120/(n + 1))^2$, and the deadweight loss is $\tfrac12(120 - Q^\ast)^2 = \tfrac12 (120/(n + 1))^2$.
>
> - $n = 3$: each firm offers $120/4 = 30$, total 90, fare $10 + 30 = 40$, profit per firm $30^2 = 900$, industry profit 2700, deadweight loss $\tfrac12 \times 30^2 = 450$.
> - $n = 5$: each offers 20, total 100, fare 30, profit per firm 400, industry profit 2000, deadweight loss 200.
> - $n = 11$: each offers 10, total 110, fare 20, profit per firm 100, industry profit 1100, deadweight loss 50.
> - $n = 119$: each offers 1, total 119, fare 11, profit per firm 1, deadweight loss 0.5.
>
> The gap between price and marginal cost is $(a - c)/(n + 1)$: 60 for a monopolist, 40 for a duopoly, 30 with three firms. It shrinks in proportion to $1/(n + 1)$, while the deadweight loss shrinks with the *square* of $1/(n + 1)$: 1800, 800, 450, and so on.

### The mark-up formula

Lecture 17 states the result in the form of a mark-up rule, citing the textbook's derivation; Gruber says the class needs the intuition rather than the math. We can derive it in a few lines, and for *any* downward-sloping demand curve, not just a straight line.

> **Theorem 13.4 (Cournot mark-up rule)**
>
> Let inverse demand $P(Q)$ be differentiable with $P'(Q) < 0$, and let $n$ identical firms with constant marginal cost $c$ be in a symmetric Cournot equilibrium in which each firm produces a positive quantity, with total output $Q$ and price $P > 0$. Then
>
> $\dfrac{P - c}{P} = -\dfrac{1}{n\,\varepsilon}$, where $\varepsilon = \dfrac{dQ}{dP}\,\dfrac{P}{Q}$ is the market elasticity of demand at the equilibrium.

**Proof.** Firm $i$'s profit is $(P(Q) - c)\,q_i$ with $Q = Q_{-i} + q_i$. Its first-order condition, holding $Q_{-i}$ fixed (so that $dQ/dq_i = 1$), is

$$
P(Q) + q_i P'(Q) - c = 0 .
$$

In the symmetric equilibrium $q_i = Q/n$, so $P - c = -\dfrac{Q}{n} P'(Q)$. Divide both sides by $P > 0$:

$$
\frac{P - c}{P} = -\frac{1}{n}\cdot\frac{Q}{P}\,P'(Q) = -\frac{1}{n}\cdot\frac{1}{\varepsilon} ,
$$

because $P'(Q) = dP/dQ = 1/(dQ/dP)$ wherever $P'(Q) \neq 0$ (which our hypothesis $P' < 0$ guarantees), so $\dfrac{Q}{P}\dfrac{dP}{dQ}$ is the reciprocal of $\varepsilon = \dfrac{dQ}{dP}\dfrac{P}{Q}$. ∎

The left side is the Lerner index of Chapter 12. For a monopolist ($n = 1$) the theorem is exactly the inverse-elasticity rule, Theorem 12.1. With $n$ firms, Gruber says, "we now divide by $n$": for a given elasticity of demand, the more firms compete, the closer the mark-up is to zero. One way to read the formula is that each Cournot firm behaves like a monopolist facing a residual demand $n$ times as elastic as the market demand: its own output is only a fraction $1/n$ of the total, so a 1% change in its output is only about a $1/n$ % change in total output.

*Check with the coach market.* With $n = 5$: $P = 30$, $Q = 100$, and $dQ/dP = -1$, so $\varepsilon = -30/100 = -0.3$. The theorem predicts a mark-up of $-1/(5 \times (-0.3)) = 1/1.5 = 2/3$, and indeed $(30 - 10)/30 = 2/3$. With $n = 2$: $\varepsilon = -50/80 = -0.625$ and $-1/(2 \times (-0.625)) = 0.8 = (50 - 10)/50$.

The check reveals something Chapter 12 would have forbidden: at the five-firm equilibrium market demand is *inelastic* ($|\varepsilon| = 0.3 < 1$). A monopolist never operates where demand is inelastic, because there marginal revenue is negative. A Cournot firm can, because what matters to it is $n\varepsilon = -1.5$, which is elastic. In general the mark-up rule requires $n|\varepsilon| > 1$.

<!-- visual:i13-2 -->

The interactive figure plots the equilibrium fare, total output, profit per firm, industry profit and deadweight loss against the number of firms. Move the slider for $n$ from 1 to 50 and watch the fare fall towards marginal cost and the deadweight loss collapse. A toggle overlays the Bertrand outcome of Section 13.11, which jumps to the competitive result as soon as there are two firms. You can also change the demand intercept and marginal cost to confirm that the mark-up rule holds for every combination.

### Mergers: fewer firms, but perhaps lower costs

If more firms mean more competition, should the government ever allow the number of firms to shrink? That is what a **merger** does. Gruber puts the question to the class, and the student's answer is the one he wants: **economies of scale**. Two firms each running a plant at half capacity might be much cheaper as one firm running one plant at full capacity. The merged firm has more market power, but if its costs are low enough, consumers or society as a whole could still gain. Weighing these two effects, the lecture explains, is what the economists of the Department of Justice do when they review mergers, and it is hard, partly because the data are controlled by the firms themselves.

Gruber's cautionary tale is hospitals. Over two decades many hospitals merged, including Beth Israel and Deaconess in Boston, arguing that hospitals are rarely full and so have large economies of scale from pooling capacity. Regulators allowed most of these mergers. According to the lecture, many merged hospitals then kept their production exactly as before, each keeping its own building, and simply charged more: the efficiencies never materialized, and the merger delivered only the market power.

> **Worked example 13.8: a merger that saves a depot**
>
> Suppose each coach company also pays a fixed cost of 1200 (thousand dollars a month) for its depot. As Cournot duopolists, each earns $1600 - 1200 = 400$; consumer surplus is 3200 and total surplus is $3200 + 2 \times 400 = 4000$.
>
> *Merger with savings.* The companies merge into a monopolist that closes one depot. It produces 60 at a fare of \$70, earning $3600 - 1200 = 2400$. Consumer surplus falls to 1800. Total surplus is $1800 + 2400 = 4200$: higher than before by 200, because the saved depot (1200) outweighs the extra deadweight loss ($1800 - 800 = 1000$). Yet consumers lose 1400, and the firms gain $2400 - 800 = 1600$.
>
> *Merger without savings (the hospital case).* If the merged firm keeps both depots, its profit is $3600 - 2400 = 1200$ and total surplus is $1800 + 1200 = 3000$, a loss of 1000 relative to the duopoly. Every dollar of the merged firm's gain comes out of consumers, and more besides.
>
> Whether the first merger is "good" depends on what we count. By total surplus it is an improvement; by consumer surplus it is not. The second merger is bad by both measures.

## 13.10 Moving first: the Stackelberg leader

### Sequential quantity choices

In the Cournot model the firms choose simultaneously. Lecture 16 lists, among the questions game theory goes on to ask, what happens if one player moves first and the other responds. The course's review notes and the problem-solving video for Problem Set 8 take up this case under the name **Stackelberg model** (after the German economist Heinrich von Stackelberg).

One firm, the **leader**, chooses its quantity first and commits to it: the coaches are bought and the timetable is published. The other, the **follower**, observes the leader's choice and then chooses its own. The follower's problem is exactly a Cournot best-response problem, because the leader's output is now a known fact: the follower plays $q_F = BR_F(q_L)$. The difference lies with the leader. As the review notes put it, the leader's decision "takes into account" that the follower will respond to the leader's output.

### Solving by backward induction

We solve the game from the end, as in Section 13.5: first the follower's choice for every possible leader output, then the leader's choice given that knowledge. Let Alpha lead in the coach market. Beta's response is its reaction function, $q_B = 60 - \tfrac12 q_A$. Alpha knows this, so when it considers output $q_A$, it knows the fare will be

$$
P = 130 - q_A - \left(60 - \tfrac12 q_A\right) = 70 - \tfrac12 q_A .
$$

Alpha's profit, as a function of its own output alone, is

$$
\pi_A = \left(70 - \tfrac12 q_A - 10\right) q_A = 60\,q_A - \tfrac12 q_A^2 .
$$

Differentiate: $d\pi_A/dq_A = 60 - q_A$, which is zero at $q_A = 60$ (and the second derivative, $-1$, confirms a maximum).

> **Worked example 13.9: Alpha leads**
>
> *Leader.* $q_A = 60$.
>
> *Follower.* $q_B = 60 - \tfrac12 \times 60 = 30$.
>
> *Market.* $Q = 90$, $P = 130 - 90 = 40$.
>
> *Profits.* Alpha: $(40 - 10) \times 60 = 1800$. Beta: $(40 - 10) \times 30 = 900$.
>
> *Comparison with Cournot (40 each, fare 50, 1600 each).* The leader produces more and earns 200 more; the follower produces less and earns 700 less. Total output rises from 80 to 90 and the fare falls from 50 to 40, so industry profit falls from 3200 to 2700. Consumer surplus rises from 3200 to $\tfrac12 \times 90^2 = 4050$, and the deadweight loss falls from 800 to $\tfrac12 \times 30^2 = 450$.

The problem-solving video for Problem Set 8 draws the same lessons from its own numbers: the leader produces more and earns more, the follower's profit falls, and because total output rises, the price and total profits fall compared with Cournot.

With general linear demand and common marginal cost, the same steps give $q_L = (a - c)/(2b)$, the monopoly output, and $q_F = (a - c)/(4b)$. It is no accident that the leader produces the monopoly quantity here. The fare the leader faces, $P = 70 - \tfrac12 q_A$, is half as steep as market demand, and its height above marginal cost at $q_A = 0$ is $70 - 10 = 60$, half of the market's $130 - 10 = 120$. A firm facing linear demand produces (height above cost) divided by (twice the slope); halving both leaves the answer unchanged at $120/2 = 60$, the monopoly quantity.

### Why moving first helps: commitment

Why does the leader produce more than in Cournot? In Cournot, Alpha takes Beta's output as fixed, so it thinks one extra seat lowers the fare by \$1. As a leader, it knows each extra seat it commits to makes Beta cut back by half a seat, so the fare falls by only \$0.50. The leader faces a less steep residual demand, and so expands. The follower, faced with a large committed rival, retreats along its reaction function.

The advantage depends entirely on **commitment**. Once Beta has chosen 30, Alpha would like to revise: its best response to 30 is $BR_A(30) = 45$, not 60. If Alpha could secretly change its output after Beta moves, Beta would anticipate this, and we would be back to simultaneous moves and the Cournot outcome. That is why the leader's choice must be irreversible: coaches bought, capacity built. The video describes the leader as making a credible threat to produce the large quantity. Conversely, Beta might "threaten" to flood the market unless Alpha restrains itself, but once Alpha's 60 is fixed, flooding the market would only hurt Beta, so the threat is not credible.

How much is the right to move first worth? Midterm 3 of the 2007 course asks how much a firm would pay (in its example, as a bribe to the government) to be allowed to choose first. The answer is the profit difference: in the coach market, $1800 - 1600 = 200$ per month.

The Stackelberg point appears in the reaction-function figure of Section 13.6 and in the interactive figure as a point on Beta's reaction function, to the right of the Cournot point. It is *not* on Alpha's reaction function, because Alpha is not best-responding to Beta's quantity; it is best-responding to Beta's *reaction function*.

## 13.11 Price competition: Bertrand

### A different model of rivalry

Lecture 17 ends with a confession: Cournot competition might not even be the first model to come to mind. If you imagine two firms competing to sell the same thing, you probably imagine them fighting over the price, each undercutting the other. Gruber's description: if I charge marginal cost plus a dollar, you charge marginal cost plus 99 cents; then I charge plus 98 cents; and so on, "until we both are charging marginal cost plus a penny", because buyers purchase only the cheaper of two identical goods.

This is the **Bertrand model**, named after the French mathematician Joseph Bertrand, who, reviewing Cournot's book in 1883, argued that rival firms would set prices rather than quantities. The contrast, in the lecture's words: in Cournot competition firms set quantities and the market gives them the price; in Bertrand competition firms set prices and produce whatever quantity the market demands at that price.

> **Definition 13.4 (Bertrand duopoly with identical goods)**
>
> Two firms sell an identical good and have the same constant marginal cost $c$. They choose prices $p_A$ and $p_B$ simultaneously. All buyers purchase from the cheaper firm; if the prices are equal, the buyers split equally. Market demand $D(p)$ is continuous and non-increasing, with $D(c) > 0$, and each firm supplies whatever is demanded from it. So firm A sells $D(p_A)$ if $p_A < p_B$, $\tfrac12 D(p_A)$ if $p_A = p_B$, and nothing if $p_A > p_B$, and earns $(p_A - c)$ times its sales.

### Two firms are enough

> **Theorem 13.5 (Bertrand paradox)**
>
> In the Bertrand duopoly of Definition 13.4, the unique Nash equilibrium is $p_A = p_B = c$. Both firms earn zero profit, and the market produces the competitive quantity $D(c)$.

**Proof.** *First, $p_A = p_B = c$ is an equilibrium.* Each firm earns zero. If A raises its price, it sells nothing and still earns zero. If A lowers its price below $c$, it sells $D(p_A) > 0$ at a loss. No deviation helps, and the same holds for B.

*Second, no other pair of prices is an equilibrium.* Take any other pair and look at the lower price, $p_{\min} = \min(p_A, p_B)$.

1. If $p_{\min} < c$, the firm charging it sells a positive quantity below cost and makes a loss; raising its price to $c$ would give it zero or more. Not an equilibrium.
2. If $p_{\min} = c$ but the other price is higher, say $p_A = c < p_B$: A earns zero but could raise its price slightly, to a level above $c$ but below $p_B$, still sell to everyone, and earn a positive profit. (Demand is positive at prices slightly above $c$, because $D$ is continuous and $D(c) > 0$.) Not an equilibrium.
3. If $p_{\min} > c$ and the prices differ, say $c < p_A < p_B$: B sells nothing and earns zero, but could charge a price slightly above $c$ and below $p_A$, take the whole market and earn a positive profit. Not an equilibrium.
4. If both charge the same price $p > c$: each earns $\tfrac12 (p - c) D(p)$. If $D(p) = 0$, both earn zero, and either could earn a positive profit by charging slightly above $c$, as in case 2. If $D(p) > 0$ and A cuts its price slightly to $p - e$ with $e > 0$ small, it takes the whole market and earns $(p - e - c) D(p - e)$. As $e$ shrinks to zero this approaches $(p - c)D(p)$, twice what A earns now (here we use continuity of $D$). So a small enough cut is profitable. Not an equilibrium.

These cases cover every pair except $p_A = p_B = c$. ∎

In the coach market, Bertrand competition would mean both companies charging \$10, selling 120 thousand seats between them, and earning nothing: exactly the competitive outcome, with only two firms. Gruber calls this "crazy": in Cournot duopoly there are still large profits to be made, but in Bertrand competition two firms are enough to deliver perfect competition. You do not need $n$ firms.

Gruber's penny version is worth one more thought. If prices must be whole cents, then "both charging marginal cost plus one cent" can also be an equilibrium: undercutting to exactly marginal cost would earn nothing, so neither firm wants to cut, and raising its price would lose all its customers. Exercise 16 checks this, and shows that "plus two cents" is not an equilibrium in the coach market. The paradox survives in spirit: price ends up a hair above cost.

<!-- visual:f13-5 -->

The figure shows Alpha's best response to Beta's price in the coach market (both costs \$10, monopoly fare \$70). If Beta charges more than \$70, Alpha simply charges the monopoly fare, which already undercuts Beta. If Beta charges between \$10 and \$70, Alpha's best response is to charge just below Beta: the best-response curve runs a hair beneath the 45-degree line. (Strictly, with prices measured continuously there is no single best price here, since a smaller undercut is always slightly better; the curve drawn a small distance below the diagonal represents "undercut by as little as possible".) If Beta charges \$10 or less, Alpha cannot sell profitably and charges \$10 (any price at or above Beta's earns zero, and a lower one earns a loss). Beta's best-response curve is the mirror image. The only point where each price is a best response to the other is $(10, 10)$.

### Different costs

Problem Set 8 asks what happens when one firm's cost falls. Suppose Alpha's marginal cost is \$10 and Beta's \$25. Beta cannot profitably charge less than \$25. Alpha can take the whole market by charging just below \$25 (or exactly \$25 if ties go to the low-cost firm, a common modelling convention). Raising its price above 25 would hand the market to Beta; cutting it further would only reduce its margin. So Alpha charges (just under) \$25, sells about $130 - 25 = 105$ thousand seats, and earns about $(25 - 10) \times 105 = 1575$, while Beta sells nothing. The official solution makes the further point that if the low-cost firm's monopoly price were *below* the rival's cost, it would simply charge its monopoly price. In the coach market Alpha's monopoly fare is \$70, so this would apply if Beta's cost were above \$70.

Compare the Cournot version of the same costs (Worked example 13.5): there the high-cost firm still sells 30 and the price is \$55. Under price competition, a cost advantage is decisive; under quantity competition, it is an advantage of degree.

### Which model, when?

Cournot and Bertrand give dramatically different answers for the same two firms. Which is right? Gruber's honest answer: we don't know for sure, but we can say when each is more plausible.

- **Quantity competition** is more likely when there are lags in production, so that a firm cannot simply announce a price and serve whoever turns up. An airline has only so many planes; a car maker only so much plant. Capacity is chosen first, and price then adjusts to fill it. That is why the coach market, with seats committed months in advance, was modelled with Cournot.
- **Price competition** is more likely when supply can be replenished almost instantly, as with breakfast cereal in a supermarket, which can be restocked overnight, and when buyers can compare prices easily.

Gruber stresses that this is not a very clean distinction. *Beyond the course:* a well-known result in industrial organization (by David Kreps and José Scheinkman, 1983) makes the connection precise: if firms first choose capacities and then compete in prices, the outcome under certain conditions is the Cournot outcome. Capacity choice is quantity choice in disguise.

### Escaping Bertrand: product differentiation

Bertrand competition is, in Gruber's blunt summary, a terrible market to be in. How do firms escape it? A student in Lecture 17 gives the answer: **differentiate the product**. Once products are not perfect substitutes, a firm that charges a little more than its rival does not lose every customer, and it can price above marginal cost. That, the lecture argues, is why supermarkets stock so many kinds of cereal, toothpaste and shampoo. Gruber notes that the textbook treats such markets as *monopolistic competition*, which is beyond the course's scope.

His example is Apple Cinnamon Cheerios. Plain Cheerios were easy to copy, and supermarkets sold identical generic versions at about half the price. General Mills responded with a differentiated product that generics could not immediately copy, keeping its price above marginal cost for a while. Is that bad for consumers? As with patents in Chapter 12, it depends on how much the new product is valued. The lecture reports a famous study by Gruber's MIT colleague Jerry Hausman, which estimated that the introduction of Apple Cinnamon Cheerios raised consumer welfare by about \$67 million a year, despite the high prices, because consumers valued the new variety so much.

> **Worked example 13.10 (beyond the course): price competition with differentiated products**
>
> Suppose the two coach companies offer different services (different departure times and seats), so that each keeps some customers even when its fare is higher. Let firm A's demand be $q_A = 100 - 2p_A + p_B$ and B's be $q_B = 100 - 2p_B + p_A$: a firm loses 2 thousand seats for each dollar it raises its own fare and gains 1 thousand for each dollar its rival raises theirs. Marginal cost is \$10.
>
> *Best response.* A's profit is $(p_A - 10)(100 - 2p_A + p_B)$. Differentiating with respect to $p_A$ by the product rule: $(100 - 2p_A + p_B) - 2(p_A - 10) = 120 - 4p_A + p_B$. Setting this to zero gives $p_A = 30 + \tfrac14 p_B$. Now best responses slope *upwards*: if the rival raises its price, you raise yours.
>
> *Equilibrium.* By symmetry $p = 30 + p/4$, so $p = 40$. Each firm sells $100 - 80 + 40 = 60$ and earns $(40 - 10) \times 60 = 1800$.
>
> *Check.* At $p_B = 40$, A's profit at $p_A = 39$ is $29 \times 62 = 1798$ and at $p_A = 41$ is $31 \times 58 = 1798$, both below 1800.
>
> With differentiated products, price competition no longer drives price to marginal cost: the price is four times marginal cost here. The more alike the products, the more customers a price cut steals, and the lower the equilibrium price; Exercise 17 shows this.

> **Key idea: Bertrand competition**
>
> When firms selling identical products with equal costs compete in prices, undercutting drives price down to marginal cost: two firms are enough for the competitive outcome. Price competition is most plausible when output can be adjusted quickly; quantity competition when capacity is fixed in advance. Firms escape Bertrand competition by differentiating their products.

### The whole picture

The coach market has now been solved under every model in the chapter. Total surplus is 7200 minus the deadweight loss in each case.

| Model | Total seats | Fare | Profits | Consumer surplus | Deadweight loss |
|---|---|---|---|---|---|
| Monopoly or cartel | 60 | 70 | 3600 in total | 1800 | 1800 |
| Cournot duopoly | 80 | 50 | 1600 each | 3200 | 800 |
| Stackelberg (Alpha leads) | 90 | 40 | 1800 and 900 | 4050 | 450 |
| Cournot, three firms | 90 | 40 | 900 each | 4050 | 450 |
| Bertrand duopoly | 120 | 10 | 0 | 7200 | 0 |
| Perfect competition | 120 | 10 | 0 | 7200 | 0 |

The same two firms can produce anything from the monopoly outcome to the competitive one, depending on whether they cooperate, on whether they compete in quantities or prices, and on who moves first. That is the deepest lesson of oligopoly theory: the number of firms alone does not determine the outcome; the nature of the strategic interaction does.
## 13.12 Exercises

1. **(Concept)** True, false or uncertain? Explain each answer. (a) Two Cournot duopolists agree to produce half the monopoly output each and split the profit. Since monopoly profit is the highest the industry can earn, they will stick to the agreement even if it is not binding. (b) If both players in a game have dominant strategies, the resulting outcome is the best available for both. (c) In a Bertrand duopoly with identical products and identical constant marginal costs, each firm earns a positive profit. (d) In every Nash equilibrium each player plays a dominant strategy. (e) In the Cournot model with identical firms, constant marginal cost and linear demand, the market price falls as the number of firms rises.
2. **(Computation)** Two airlines decide whether to **Expand** service on a route or **Hold** it at its current level. Payoffs (A, B), in millions: (Expand, Expand) = (3, 3); (Expand, Hold) = (8, 1); (Hold, Expand) = (1, 8); (Hold, Hold) = (6, 6). (a) Find each airline's dominant strategy, if any, and the Nash equilibrium. Is it Pareto efficient? (b) A regulator fines any airline that expands by 3 million. Write the new matrix and find the new equilibrium.
3. **(Computation)** (From the student's question in Lecture 16.) Two prisoners face these sentences in years: both silent, 1 each; one confesses alone, 0 for the confessor and 5 for the other; both confess, 10 each. (a) Does either prisoner have a dominant strategy? (b) Find every pure-strategy Nash equilibrium. (c) Why can't the theory alone predict which prisoner confesses?
4. **(Computation)** In the game below, (a) identify all strictly dominated strategies; (b) find every Nash equilibrium; (c) list every outcome that gives *both* players more than the equilibrium. Payoffs (A, B): row Up: (3, 2), (4, 1), (2, 1) against Left, Centre, Right; row Middle: (1, 4), (5, 3), (4, 3); row Down: (2, 1), (3, 0), (1, 0).
5. **(Concept)** (Adapted from Midterm 3, Fall 2007.) For rock, paper, scissors with payoffs 1 for a win, $-1$ for a loss and 0 for a tie: (a) show that there is no pure-strategy Nash equilibrium by checking every cell; (b) *beyond the course:* show that if B chooses each option with probability one third, every option gives A the same expected payoff, and explain why both players randomizing this way is an equilibrium; (c) explain what "zero-sum" means and why oligopoly games are not zero-sum.
6. **(Proof)** (a) Prove that a strictly dominated strategy is never played in any Nash equilibrium. (b) Show by example that a *weakly* dominated strategy (one that is never better and sometimes worse than another) can be part of a Nash equilibrium.
7. **(Application)** Use the lecture's Coke and Pepsi payoffs (billions): neither advertises, 8 each; both advertise, 3 each; one advertises alone, 13 for it and $-2$ for the other. (a) Find the one-shot Nash equilibrium. (b) In the infinitely repeated game with discount factor $\delta$, Coke plays the trigger strategy "no advertising until Pepsi advertises, then advertise forever". Find the smallest $\delta$ for which Pepsi prefers never to advertise. (c) Compute both values for Pepsi at $\delta = 0.9$. (d) Explain why cooperation collapses if both firms know that advertising will be banned after 10 years. (e) Relate Gruber's comparison "8 forever versus 13 once and then 3 forever" to the condition in (b).
8. **(Computation)** (Adapted from Midterm 3, Fall 2007.) Two firms are the only producers of bottled water. Demand is $P = 100 - Q_1 - Q_2$; each firm has marginal cost 16 and no fixed cost. (a) Find the reaction functions. (b) Find the Cournot equilibrium quantities, price and profits. (c) Firm 1 can pay the government for the right to choose its quantity first. Find the Stackelberg quantities and profits, and the most firm 1 would pay. (d) If the firms collude and split the profit equally, what does each produce and earn? (e) Without reputational concerns, they sign a contract imposing a penalty on any firm that deviates from (d). What is the smallest penalty that makes the agreement self-enforcing?
9. **(Computation)** (Adapted from Problem Set 7.) Firm 1 has cost $C_1(q_1) = q_1^2$ and firm 2 has cost $C_2(q_2) = 10q_2$. Inverse demand is $P = 130 - Q$ with $Q = q_1 + q_2$. (a) Find each firm's reaction function. (b) Find the Cournot equilibrium outputs, price and profits. (c) Describe the reaction-function diagram: intercepts, slopes and crossing point.
10. **(Computation)** (Adapted from Problem Set 8 and problem-solving video 8.2.) Market demand is $Q = 170 - P$. Firm A has total cost $20q_A$ and firm B has total cost $\tfrac12 q_B^2$. (a) Find the Cournot equilibrium quantities, price and profits. (b) Now A chooses first as a Stackelberg leader. Find quantities, price and profits. (c) Compare (a) and (b). (d) Find the competitive outcome if both firms acted as price takers, and rank total output across (a), (b), (d).
11. **(Proof)** For $n$ identical Cournot firms with demand $P = a - bQ$ and marginal cost $c < a$: (a) show that industry profit $n(a - c)^2/\big((n + 1)^2 b\big)$ falls as $n$ rises for $n \ge 1$; (b) show that the deadweight loss is $(a - c)^2/\big(2b(n + 1)^2\big)$; (c) in the coach market ($a = 130$, $b = 1$, $c = 10$), find the smallest number of firms for which the fare is within \$5 of marginal cost, and the smallest for which the deadweight loss is at most 1% of the maximum total surplus.
12. **(Proof)** (a) Generalize Theorem 13.3 to a cartel of $n$ identical members each producing $Q_m/n$: show that each member's marginal profit from expanding is $-\tfrac{n - 1}{n} Q_m P'(Q_m)$. (b) In the coach market with three firms forming a cartel, find each member's quota and profit, its marginal profit at the quota, and its best one-period deviation and profit. (c) Compare the percentage gain from cheating with the two-firm case and interpret.
13. **(Proof)** (a) For the two-firm coach cartel with grim-trigger punishment (Cournot output forever after any deviation), prove that cooperation is sustainable if and only if $\delta \ge 9/17$. (b) If the punishment were instead a permanent price war at marginal cost (Bertrand, zero profit), what is the threshold? Explain.
14. **(Concept)** (Adapted from Problem Set 8.) Two firms produce an identical good with marginal cost \$25 each; demand is $P = 145 - Q$. (a) Find output and price under collusion, Cournot and Bertrand. Then find what happens under each model when: (b) demand shifts left to $P = 125 - Q$; (c) firm B's marginal cost falls to \$20; (d) both firms' marginal costs rise to \$31.
15. **(Application)** Three coach companies compete à la Cournot in the coach market ($P = 130 - Q$, marginal cost \$10). Two of them merge, and the merged firm's marginal cost falls to 0 thanks to economies of scale; the third keeps marginal cost \$10. (a) Find the post-merger outputs and fare. (b) Compute consumer surplus, profits and total surplus before and after. (c) Does Gruber's rule of thumb "more output means more welfare" hold here? Why? (d) *Beyond the course:* without any cost saving, would the merger be profitable for the merging firms?
16. **(Computation)** Bertrand competition in the coach market. (a) With both marginal costs at \$10, state the equilibrium prices, output and profits. (b) If prices must be whole cents, show that both charging \$10.01 is a Nash equilibrium but both charging \$10.02 is not. (c) If Alpha's cost is \$10 and Beta's \$25, describe the outcome (assume ties go to the low-cost firm). (d) Repeat (c) if Beta's cost is \$80.
17. **(Application)** *Beyond the course.* Return to Worked example 13.10 but make the services closer substitutes: $q_A = 100 - 3p_A + 2p_B$ and $q_B = 100 - 3p_B + 2p_A$, marginal cost \$10. (a) Find the best-response functions and the equilibrium prices, quantities and profits. (b) Compare with Worked example 13.10. (c) For $q_i = 100 - kp_i + (k - 1)p_j$ with $k > 1$, find the symmetric equilibrium price and its limit as $k \to \infty$. Interpret.

### Solutions

> **Solution 13.1**
>
> (a) False (Problem Set 7). Given that the partner produces half the monopoly output, each firm's best response is to produce more (Theorem 13.3): it captures all the revenue from its extra output but bears only part of the price fall. Without enforcement (a binding contract, or credible punishment in an infinitely repeated game) the agreement unravels towards the Cournot outcome.
>
> (b) False. In the prisoner's dilemma both players have dominant strategies, and the outcome is worse for both than mutual cooperation.
>
> (c) False. By Theorem 13.5 the unique equilibrium has both firms pricing at marginal cost, with zero profit.
>
> (d) False. In Worked example 13.2 neither player has a dominant strategy, yet (Middle, Centre) is a Nash equilibrium.
>
> (e) True. $P^\ast = c + (a - c)/(n + 1)$, which falls as $n$ rises and tends to $c$.

> **Solution 13.2**
>
> (a) For A: if B expands, Expand gives 3 and Hold 1; if B holds, Expand gives 8 and Hold 6. Expand is strictly dominant. By symmetry it is dominant for B. The equilibrium is (Expand, Expand) with (3, 3). It is not Pareto efficient: (Hold, Hold) gives (6, 6). This is a prisoner's dilemma with $T = 8 > R = 6 > P_D = 3 > S = 1$.
>
> (b) Subtract 3 from the payoff of every airline that expands: (Expand, Expand) = (0, 0); (Expand, Hold) = (5, 1); (Hold, Expand) = (1, 5); (Hold, Hold) = (6, 6). For A: against Expand, Hold gives 1 and Expand 0; against Hold, Hold gives 6 and Expand 5. Hold is now strictly dominant for both, and the equilibrium is (Hold, Hold) with (6, 6). Changing payoffs by enforcement changes the equilibrium, which is exactly what a cartel would like a government to do for it (compare the voluntary export restraint in Section 13.7).

> **Solution 13.3**
>
> (a) Fewer years is better. If B is silent, A prefers to confess ($0 < 1$). If B confesses, A prefers silence ($5 < 10$). A's best choice depends on B's, so A has no dominant strategy; by symmetry neither has B.
>
> (b) Check all four cells. (Silent, Silent): A would switch to Confess (0 < 1). Not an equilibrium. (Confess, Confess): A would switch to Silent (5 < 10). Not an equilibrium. (Confess, Silent): A's best response to Silent is Confess, and B's best response to Confess is Silent. Equilibrium, with sentences (0, 5). (Silent, Confess): by symmetry, an equilibrium with sentences (5, 0). There are two pure-strategy equilibria.
>
> (c) The two equilibria are mirror images. The Nash condition only says that each player's choice is optimal *given* the other's; it does not say which pattern of beliefs the players will hold. Something outside the model (who is braver, who moves first, a convention) must select the equilibrium.

> **Solution 13.4**
>
> (a) For B, compare columns in each row. Left gives B (2, 4, 1) in rows Up, Middle, Down; Centre gives (1, 3, 0); Right gives (1, 3, 0). Left is strictly better than Centre and than Right in every row, so Centre and Right are strictly dominated (Left is strictly dominant for B). For A, Up gives (3, 4, 2) and Down gives (2, 3, 1) against Left, Centre, Right: Down is strictly dominated by Up. Middle is not dominated (it is best against Centre and Right).
>
> (b) B always plays Left. A's best response to Left: Up gives 3, Middle 1, Down 2, so Up. The unique Nash equilibrium is (Up, Left) with payoffs (3, 2). Check: B's best response to Up is Left (2 > 1).
>
> (c) (Middle, Centre) gives (5, 3) and (Middle, Right) gives (4, 3); both give A more than 3 and B more than 2. The equilibrium is not Pareto efficient. B's dominant strategy prevents the players from reaching the cells both prefer.

> **Solution 13.5**
>
> (a) In each tie cell, either player gains by switching to the option that beats the other's: e.g. at (Rock, Rock), A switching to Paper raises A's payoff from 0 to 1. In each cell with a winner, the loser gains by switching to the option that beats the winner's: at (Rock, Paper) A loses ($-1$) and switching to Scissors gives 1; at (Rock, Scissors) B loses and switching to Paper gives B 1; and similarly at (Paper, Rock), (Paper, Scissors), (Scissors, Rock) and (Scissors, Paper). All nine cells have a profitable unilateral deviation, so there is no pure-strategy equilibrium. This matches the official answer, "0 if only pure strategy Nash equilibria are considered".
>
> (b) If B plays each option with probability $\tfrac13$, A's expected payoff from Rock is $\tfrac13(0) + \tfrac13(-1) + \tfrac13(1) = 0$; from Paper $\tfrac13(1) + \tfrac13(0) + \tfrac13(-1) = 0$; from Scissors $\tfrac13(-1) + \tfrac13(1) + \tfrac13(0) = 0$. Every option, and therefore every mixture of options, gives A exactly 0, so A cannot do better than mixing uniformly. By symmetry the same holds for B. Each player's strategy is a best response to the other's: a mixed-strategy Nash equilibrium.
>
> (c) In a zero-sum game the payoffs in every cell add to zero, so one player gains exactly what the other loses and there is nothing to gain by cooperating. In oligopoly games joint profits differ across cells (1800 + 1800 in the cartel cell against 1600 + 1600 in the Cournot cell of Worked example 13.6), so both players can gain from cooperation, which is what makes the prisoner's dilemma possible.

> **Solution 13.6**
>
> (a) Suppose $t_A$ is strictly dominated by $s_A$, and suppose $(t_A, s_B)$ were a Nash equilibrium for some $s_B$. Strict dominance means $u_A(s_A, s_B') > u_A(t_A, s_B')$ for every $s_B'$, in particular for $s_B' = s_B$. So A could gain by switching from $t_A$ to $s_A$ while B keeps $s_B$, contradicting the definition of Nash equilibrium. Hence no Nash equilibrium uses $t_A$.
>
> (b) Let payoffs (A, B) be (Top, Left) = (1, 1), (Top, Right) = (0, 0), (Bottom, Left) = (0, 0), (Bottom, Right) = (0, 0). Bottom is weakly dominated by Top for A (never better, worse against Left), and Right is weakly dominated by Left for B. Yet (Bottom, Right) is a Nash equilibrium: given Right, A gets 0 from either row, so Bottom is a best response; given Bottom, B gets 0 from either column, so Right is a best response. (The other equilibrium is (Top, Left).) Weak dominance does not rule a strategy out of equilibrium; strict dominance does.

> **Solution 13.7**
>
> (a) Advertising is dominant for each firm ($13 > 8$ and $3 > -2$), so the one-shot equilibrium is both advertising, with 3 each.
>
> (b) With $T = 13$, $R = 8$, $P_D = 3$: cooperating forever is worth $8/(1 - \delta)$; advertising now is worth $13 + 3\delta/(1 - \delta)$ (Coke advertises forever afterwards, and advertising is then Pepsi's best reply). Cooperation is preferred when $8 \ge 13(1 - \delta) + 3\delta = 13 - 10\delta$, i.e. $\delta \ge \tfrac12$. This matches $\delta^{\min} = (T - R)/(T - P_D) = 5/10$.
>
> (c) At $\delta = 0.9$: cooperation is worth $8/0.1 = 80$; deviating is worth $13 + 0.9 \times 3/0.1 = 13 + 27 = 40$. Cooperation is far better.
>
> (d) In the last year before the ban there is no future punishment, so advertising is dominant that year. Knowing that, the year before is effectively the last year in which behaviour matters, so both advertise then too; by backward induction both advertise from the first year (assuming both know the date of the ban).
>
> (e) Gruber compares undiscounted totals: over many years, 8 per year beats a single 13 followed by 3 per year, because the 5 gained once is outweighed by 5 lost in every later year. That corresponds to $\delta$ close to 1, comfortably above the threshold $\tfrac12$. The threshold makes precise how patient the firms must be.

> **Solution 13.8**
>
> (a) Firm 1's profit is $(100 - Q_1 - Q_2 - 16)Q_1$. Setting the derivative to zero: $84 - 2Q_1 - Q_2 = 0$, so $Q_1 = 42 - \tfrac12 Q_2$. By symmetry $Q_2 = 42 - \tfrac12 Q_1$.
>
> (b) Symmetric solution: $Q = 42 - Q/2$, so $Q_1 = Q_2 = 28$. Price $100 - 56 = 44$. Profits $(44 - 16) \times 28 = 784$ each (also $28^2$, by the rule $\pi = b q^2$ with $b = 1$).
>
> (c) Firm 2 follows with $Q_2 = 42 - \tfrac12 Q_1$, so firm 1's price is $100 - Q_1 - 42 + \tfrac12 Q_1 = 58 - \tfrac12 Q_1$ and its profit is $(42 - \tfrac12 Q_1)Q_1$. The derivative $42 - Q_1 = 0$ gives $Q_1 = 42$; then $Q_2 = 21$, price $100 - 63 = 37$, profits $21 \times 42 = 882$ for firm 1 and $21 \times 21 = 441$ for firm 2. Firm 1 would pay at most $882 - 784 = 98$.
>
> (d) Joint monopoly: $100 - 2Q = 16$ gives $Q = 42$, price 58, joint profit $42 \times 42 = 1764$. Each produces 21 and earns 882.
>
> (e) If the partner produces 21, a firm's best response is $42 - 10.5 = 31.5$. Price $100 - 52.5 = 47.5$, profit $31.5 \times 31.5 = 992.25$. Deviation gains $992.25 - 882 = 110.25$, so the penalty must be at least 110.25.

> **Solution 13.9**
>
> (a) Firm 1: $MR_1 = 130 - 2q_1 - q_2$ and $MC_1 = 2q_1$. Setting them equal: $4q_1 = 130 - q_2$, so $q_1 = (130 - q_2)/4$. Its profit has second derivative $-4 < 0$, so this is a maximum. Firm 2: $130 - q_1 - 2q_2 = 10$, so $q_2 = 60 - \tfrac12 q_1$.
>
> (b) Substitute: $4q_1 = 130 - 60 + \tfrac12 q_1$, so $3.5q_1 = 70$ and $q_1 = 20$. Then $q_2 = 60 - 10 = 50$. Price $130 - 70 = 60$. Profits: $\pi_1 = 60 \times 20 - 20^2 = 1200 - 400 = 800$; $\pi_2 = (60 - 10) \times 50 = 2500$.
>
> (c) Firm 1's reaction function runs from $(32.5, 0)$ on the $q_1$-axis to $(0, 130)$ on the $q_2$-axis (slope $-4$ in the $(q_1, q_2)$ plane, so it is the steep line). Firm 2's runs from $(0, 60)$ to $(120, 0)$ (slope $-\tfrac12$). They cross at $(20, 50)$. Firm 1's rising marginal cost keeps it small even though it is the cheaper producer for its first units.

> **Solution 13.10**
>
> Inverse demand is $P = 170 - q_A - q_B$.
>
> (a) A: $170 - 2q_A - q_B = 20$, so $q_A = 75 - \tfrac12 q_B$. B: $170 - q_A - 2q_B = q_B$, so $q_B = (170 - q_A)/3$. Substituting: $q_A = 75 - (170 - q_A)/6$, so $6q_A = 450 - 170 + q_A$, $5q_A = 280$, $q_A = 56$; then $q_B = 114/3 = 38$. Price $170 - 94 = 76$. Profits: $\pi_A = (76 - 20) \times 56 = 3136$; $\pi_B = 76 \times 38 - \tfrac12 \times 38^2 = 2888 - 722 = 2166$.
>
> (b) A anticipates $q_B = (170 - q_A)/3$, so $P = 170 - q_A - (170 - q_A)/3 = \tfrac23(170 - q_A)$ and $\pi_A = \big(\tfrac23(170 - q_A) - 20\big)q_A$. Derivative: $\tfrac23(170 - 2q_A) - 20 = 0$, so $170 - 2q_A = 30$ and $q_A = 70$. Then $q_B = 100/3 \approx 33.33$ and $P = \tfrac23 \times 100 = 200/3 \approx 66.67$. Profits: $\pi_A = (200/3 - 20) \times 70 = 9800/3 \approx 3266.67$; $\pi_B = (200/3)(100/3) - \tfrac12 (100/3)^2 = 20000/9 - 5000/9 = 5000/3 \approx 1666.67$.
>
> (c) As leader, A produces more (70 against 56) and earns more (3266.67 against 3136); B produces less and earns less (1666.67 against 2166). Total output rises from 94 to about 103.33 and the price falls from 76 to about 66.67, so total profit falls from 5302 to about 4933.33. These are the patterns described in problem-solving video 8.2.
>
> (d) As price takers, A supplies any amount at \$20 and B supplies where $P = q_B$. The price cannot exceed 20 (A would expand without limit) and at 20 demand is $170 - 20 = 150$; B supplies 20 and A the remaining 130. Total output ranks: competition 150 > Stackelberg 103.33 > Cournot 94.

> **Solution 13.11**
>
> (a) Industry profit is $\tfrac{(a - c)^2}{b} f(n)$ with $f(n) = n/(n + 1)^2$. Treating $n$ as continuous, $f'(n) = \dfrac{(n + 1)^2 - 2n(n + 1)}{(n + 1)^4} = \dfrac{1 - n}{(n + 1)^3}$, which is negative for $n > 1$. For whole numbers, $f(1) = \tfrac14 > f(2) = \tfrac29 > f(3) = \tfrac{3}{16} > \cdots$. Industry profit falls as firms are added.
>
> (b) The competitive quantity is $(a - c)/b$ and the shortfall is $(a - c)/b - Q^\ast = \dfrac{a - c}{(n + 1)b}$. The deadweight loss is the triangle with this base and height $P^\ast - c = (a - c)/(n + 1)$: $\tfrac12 \cdot \dfrac{a - c}{(n + 1)b} \cdot \dfrac{a - c}{n + 1} = \dfrac{(a - c)^2}{2b(n + 1)^2}$.
>
> (c) Fare minus cost is $120/(n + 1) \le 5$ when $n + 1 \ge 24$, i.e. $n \ge 23$ (with $n = 22$ the gap is $120/23 \approx 5.22$). Maximum surplus is 7200, so 1% is 72; $\tfrac12 (120/(n + 1))^2 \le 72$ means $120/(n + 1) \le 12$, i.e. $n \ge 9$ (with $n = 9$ the loss is exactly 72; with $n = 8$ it is $\tfrac12 \times (120/9)^2 \approx 88.9$).

> **Solution 13.12**
>
> (a) Member $i$'s profit is $(P(Q) - c)q_i$, so $\partial\pi_i/\partial q_i = P(Q_m) - c + q_i P'(Q_m)$. The cartel's first-order condition gives $P(Q_m) - c = -Q_m P'(Q_m)$. With $q_i = Q_m/n$: $\partial\pi_i/\partial q_i = -Q_m P' + \tfrac{Q_m}{n}P' = -\tfrac{n - 1}{n}Q_m P'(Q_m) > 0$ for $n \ge 2$.
>
> (b) The cartel produces $Q_m = 60$ at \$70, so each of three members has quota 20 and profit $60 \times 20 = 1200$. Marginal profit at the quota: $-\tfrac23 \times 60 \times (-1) = 40$. If the other two keep 20 each, a cheater maximizes $(130 - 40 - q - 10)q = (80 - q)q$, so $q = 40$; the fare is $130 - 80 = 50$ and its profit is $40 \times 40 = 1600$.
>
> (c) The gain from cheating is $400/1200 \approx 33\%$ with three members, against $225/1800 = 12.5\%$ with two. Each member's share of the poisoning effect shrinks as membership grows, so the temptation grows. Together with the harder task of detecting who cheated, this explains why cartels with many members, such as OPEC, struggle.

> **Solution 13.13**
>
> (a) Cooperation yields 1800 per period, worth $1800/(1 - \delta)$. The best deviation yields $BR(30) = 45$ seats at fare 55, profit 2025, followed by Cournot profit 1600 forever: worth $2025 + 1600\delta/(1 - \delta)$. Cooperation is sustainable if and only if $1800 \ge 2025(1 - \delta) + 1600\delta$, i.e. $425\delta \ge 225$, i.e. $\delta \ge 225/425 = 9/17 \approx 0.53$. (The punishment is credible because Cournot output is a Nash equilibrium of each period's game, so neither firm gains by departing from it once the war has started.)
>
> (b) With zero profit after a deviation: $1800 \ge 2025(1 - \delta)$, so $\delta \ge 225/2025 = 1/9$. A harsher credible punishment makes cooperation easier to sustain. A permanent Bertrand price war is credible in the same sense, since pricing at marginal cost is an equilibrium of the one-shot price game.

> **Solution 13.14**
>
> Here $a = 145$ and $c = 25$, so $a - c = 120$.
>
> (a) Collusion: $Q = 60$, $P = 85$. Cournot: 40 each, $Q = 80$, $P = 65$. Bertrand: $P = 25$, $Q = 120$.
>
> (b) Demand $P = 125 - Q$, so $a - c = 100$. Collusion: $Q = 50$, $P = 75$ (output and price fall). Cournot: each $100/3 \approx 33.33$, $Q \approx 66.67$, $P = 125 - 200/3 = 175/3 \approx 58.33$ (both reaction functions shift in; output and price fall). Bertrand: $P = 25$ unchanged, $Q = 100$ (output falls).
>
> (c) $c_B = 20$. Collusion: to maximize joint profit all output comes from the cheaper firm B: $145 - 2Q = 20$, $Q = 62.5$, $P = 82.5$ (output up, price down; A produces nothing). Cournot: $q_A = (145 - 50 + 20)/3 = 115/3 \approx 38.33$, $q_B = (145 - 40 + 25)/3 = 130/3 \approx 43.33$, $Q = 245/3 \approx 81.67$, $P = 190/3 \approx 63.33$ (B's reaction function shifts out; B up, A down, total up, price down). Bertrand: B prices at (just under) \$25, its rival's cost, and serves the whole market, about 120; A sells nothing; the price stays at about 25. (B's monopoly price, 82.5, is above 25, so the limit price applies.) These are the official Problem Set 8 conclusions.
>
> (d) $c = 31$, so $a - c = 114$. Collusion: $Q = 57$, $P = 88$. Cournot: 38 each, $Q = 76$, $P = 69$. Bertrand: $P = 31$, $Q = 114$. In all three, output falls and the price rises.

> **Solution 13.15**
>
> (a) Merged firm M has $c_M = 0$, outsider O has $c_O = 10$: $q_M = (130 - 0 + 10)/3 = 140/3 \approx 46.67$ and $q_O = (130 - 20 + 0)/3 = 110/3 \approx 36.67$. Total $250/3 \approx 83.33$, fare $130 - 250/3 = 140/3 \approx 46.67$.
>
> (b) Before: $Q = 90$, fare 40, consumer surplus $\tfrac12 \times 90^2 = 4050$, profits $3 \times 900 = 2700$, total 6750. After: consumer surplus $\tfrac12 (250/3)^2 = 31250/9 \approx 3472.22$; profits $\pi_M = q_M^2 = 19600/9 \approx 2177.78$ (mark-up equals quantity since $b = 1$) and $\pi_O = q_O^2 = 12100/9 \approx 1344.44$; total surplus $62950/9 \approx 6994.44$.
>
> (c) Output falls (90 to 83.33) and the fare rises, so consumers lose about 577.78; but total surplus *rises* by about 244.44, because much of the output is now produced at zero marginal cost instead of \$10. The rule of thumb assumes that output is produced at the same cost under each structure; with economies of scale it can fail, which is why Gruber calls it a rule of thumb.
>
> (d) Without savings the merger turns three identical firms into two: each earns 1600 (Section 13.6), so the merged firm earns 1600, less than the $2 \times 900 = 1800$ the two firms earned separately. In this linear Cournot model, a merger of two out of three firms is unprofitable without cost savings, because the outsider expands in response.

> **Solution 13.16**
>
> (a) Both charge \$10 (Theorem 13.5), sell 120 thousand seats between them (60 each) and earn zero.
>
> (b) At (10.01, 10.01) each sells $\tfrac12(130 - 10.01) = 59.995$ thousand seats and earns $0.01 \times 59.995 = 0.59995$ thousand dollars. Raising the price loses every customer (profit 0); cutting to \$10.00 earns zero margin (profit 0); cutting below cost gives a loss. No deviation helps, so this is a Nash equilibrium. At (10.02, 10.02) each earns $0.02 \times \tfrac12(119.98) = 1.1998$. Undercutting to \$10.01 captures the whole market: $0.01 \times 119.99 = 1.1999 > 1.1998$. So (10.02, 10.02) is not an equilibrium.
>
> (c) Alpha charges \$25, Beta's marginal cost; with ties going to Alpha it sells $130 - 25 = 105$ and earns $(25 - 10) \times 105 = 1575$. Beta sells nothing. Alpha cannot do better: a higher price would give the market to Beta (who can profitably charge just under it), and a lower price reduces Alpha's margin on a demand that rises by only one seat per dollar, which does not compensate (Alpha's monopoly price, 70, is above 25, so its profit rises with price up to 25).
>
> (d) Beta's cost (80) exceeds Alpha's monopoly fare (70), so Alpha simply charges its monopoly fare \$70, sells 60 and earns 3600.

> **Solution 13.17**
>
> (a) A's profit is $(p_A - 10)(100 - 3p_A + 2p_B)$. Derivative: $(100 - 3p_A + 2p_B) - 3(p_A - 10) = 130 - 6p_A + 2p_B$. Setting it to zero: $p_A = (130 + 2p_B)/6$, and symmetrically for B. In a symmetric equilibrium $6p = 130 + 2p$, so $p = 32.5$. Each sells $100 - 97.5 + 65 = 67.5$ and earns $22.5 \times 67.5 = 1518.75$.
>
> (b) Compared with Worked example 13.10 (price 40, profit 1800), the closer substitutes lead to a lower price and lower profit: a price cut now steals more customers from the rival, so each firm's incentive to undercut is stronger.
>
> (c) The derivative of $(p_i - 10)(100 - kp_i + (k - 1)p_j)$ is $100 - kp_i + (k - 1)p_j - k(p_i - 10)$. In a symmetric equilibrium $p_i = p_j = p$: $100 + 10k - 2kp + (k - 1)p = 0$, so $(k + 1)p = 100 + 10k$ and $p = (100 + 10k)/(k + 1)$. For $k = 2$ this gives 40 and for $k = 3$ it gives 32.5. As $k \to \infty$, $p \to 10$: as the products become perfect substitutes, the equilibrium approaches the Bertrand outcome, price equal to marginal cost.

## 13.13 Summary

Oligopoly is the market structure between competition and monopoly: a few firms, each large enough to move the price, each aware that its profit depends on its rivals' choices. Game theory analyses such strategic interdependence. A game has players, strategies and payoffs; a dominant strategy is best whatever the others do; and a Nash equilibrium is a set of strategies, one per player, each a best response to the others, so that no player wants to change unilaterally. Dominant strategies, when they exist, give the unique equilibrium, but most games must be solved by finding best responses, and some have several equilibria or none in pure strategies.

The prisoner's dilemma shows that equilibrium need not be efficient: each player's dominant strategy leads to an outcome worse for both than cooperation. Repetition can rescue cooperation through the threat of punishment, if players are patient enough and the game has no known end; backward induction destroys cooperation in games with a known last round.

In the Cournot model firms choose quantities. Each maximizes profit on its residual demand curve, giving a best-response function; the equilibrium is where the best-response functions cross. Its output lies between the monopoly and competitive levels and moves towards the competitive level as the number of firms grows, with mark-up $(P - c)/P = -1/(n\varepsilon)$. A cartel could raise every member's profit by acting as a monopolist, but each member gains by cheating, because it captures all the gain from extra output while sharing the price fall; cartels are therefore unstable as well as illegal. A Stackelberg leader that commits to its output first produces more and earns more than in Cournot. In the Bertrand model firms set prices; with identical products and costs, undercutting drives price to marginal cost even with two firms, which is why firms differentiate their products.

- Nash equilibrium: each player's strategy is a best response to the others'; dominant-strategy profiles are the special case where one strategy is best against everything.
- Prisoner's dilemma: $T > R > P_D > S$; individually rational play gives a collectively bad outcome; cooperation can be sustained in an infinitely repeated game when $\delta \ge (T - R)/(T - P_D)$.
- Cournot recipe: residual demand, marginal revenue, best response, solve the system. Linear duopoly: $q_i^\ast = (a - 2c_i + c_j)/(3b)$, $P^\ast = (a + c_A + c_B)/3$, $\pi_i^\ast = b(q_i^\ast)^2$.
- With $n$ identical firms: $P^\ast = c + (a - c)/(n + 1)$, approaching the competitive price as $n$ grows.
- Cartel: joint monopoly output split among members; each member's marginal profit at the quota is $-q_j P' > 0$, so cartels invite cheating.
- Welfare ranking (usually): competition > oligopoly > monopoly; more output generally means less deadweight loss.
- Stackelberg: the leader produces the monopoly quantity (linear case), the follower half of that; commitment is the source of the advantage.
- Bertrand: identical products and costs give price equal to marginal cost with only two firms; differentiation restores market power.

## Sources

Course materials, MIT 14.01SC Principles of Microeconomics, Fall 2011, Jonathan Gruber, MIT OpenCourseWare: [course page](https://ocw.mit.edu/courses/14-01sc-principles-of-microeconomics-fall-2011/).

- Lecture 16, Oligopoly I: video transcript (Fall 2011, with the Fall 2010 version) and figure handout (Figures 16-1 to 16-3: monopoly output in the airline example, profit-maximizing output under duopoly using residual demand, American and United's best-response curves). Source of the cooperative/non-cooperative distinction, Nash equilibrium, the prisoner's dilemma and its variant with 10-year sentences, the Coke and Pepsi advertising game, the hard-liquor advertising example, repeated games and the finite-horizon argument, the Cournot solution steps and the airline example.
- Lecture 17, Oligopoly II: video transcript (Fall 2011, with the Fall 2010 version) and figure handout (Figure 16-3 reissued). Source of the Cournot mathematics, cartel profits and the incentive to cheat, antitrust and trusts, the 1981 voluntary export restraint, the comparison of market structures, quantity as an indicator of welfare, Cournot with many firms and the mark-up rule, mergers and economies of scale (hospital mergers), cartel size (OPEC, the mercury cartel), Bertrand competition, the choice between quantity and price competition, and product differentiation (Apple Cinnamon Cheerios and the study by Jerry Hausman as reported in the lecture).
- Exam review notes for Lecture 17 (Oligopoly continued): Cournot math, cartels, comparison of equilibria, many firms with the mark-up formula, price competition and the Stackelberg model.
- Problem Set 7 (Fall 2010), Question 1(c) and Question 4: Exercise 1(a) and Exercise 9 are adapted from them.
- Problem Set 8 (Fall 2010), Question 1, with solutions: Exercise 14 is adapted from it. Problem Set 8, Question 2 as worked in problem-solving video 8.2 (Cournot and Stackelberg with asymmetric costs): Exercise 10 is adapted from it.
- Midterm 3 (Fall 2007), Questions 2 and 4, with solutions: Exercise 5 (rock, paper, scissors) and Exercise 8 (spring water duopoly) are adapted from them.
- Course textbook: Libby Rittenberg and Timothy Tregarthen, *Principles of Microeconomics*, Chapter 11, The World of Imperfect Competition (section 11.2, Oligopoly: Competition Among the Few): interdependence, concentration ratios, collusion and cartels, OPEC, tacit collusion and price leadership, the prisoners' dilemma, repeated oligopoly games, tit-for-tat and trigger strategies.

Supplementary references (beyond the course, marked as such in the text):

- Antoine Augustin Cournot, *Researches into the Mathematical Principles of the Theory of Wealth* (1838), the origin of the quantity-competition model.
- Joseph Bertrand, review of Cournot's book in the *Journal des Savants* (1883), the origin of the price-competition model.
- David M. Kreps and José A. Scheinkman, "Quantity Precommitment and Bertrand Competition Yield Cournot Outcomes", *Bell Journal of Economics* 14 (1983): capacity choice followed by price competition.
- The repeated-game discount-factor condition, mixed-strategy equilibrium and the differentiated-products price model of Worked example 13.10 and Exercise 17 are standard results added by the author to complete the course's arguments.
