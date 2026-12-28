## 5.1 A game that looks fair

Until now every decision in this book had one decision-maker and a fixed world: you chose a production plan, and nature held still. In a *game* the world answers back. Your result depends on what you choose and on what somebody else chooses, and that somebody is trying to do well too. Lecture 7 of 15.053 opens with a puzzle taken from Marilyn vos Savant's newspaper column, which we meet in a slightly shortened form.

A stranger in a library proposes a coin game. Each of you secretly shows heads or tails. If both show heads, she pays you \$3. If both show tails, she pays you \$1. If the coins do not match, you pay her \$2. A reader reasons: both heads happens a quarter of the time and pays \$3, both tails happens a quarter of the time and pays \$1, so half the time I collect \$4 in total. A mismatch happens half the time and costs me \$2 on each occasion, which is \$4 in total. It is a fair game, so why not play?

The reasoning treats every combination as equally likely, $\tfrac14$ each. That is true only if *both* players choose heads and tails with probability one half. Nothing forces the stranger to do that, and nothing forces you to. If you flip a fair coin, she is free to answer with a biased one. The question the lecture actually asks is sharper: should you play, and *how* should you choose? We will see in Section 5.8 (Worked example 5.6) that the stranger can arrange to win \$1 per eight rounds on average, however you play, and that you can hold your loss to exactly that amount.

The tools are three. First, a table of payoffs that records everything the two players care about (Section 5.2). Second, the idea of a *guarantee*: what can each player secure no matter what the other does (Sections 5.3 to 5.5). Third, *randomization*: choosing among moves with probabilities, which turns out to improve the guarantees, and to turn the search for the best probabilities into a linear program (Sections 5.6 and 5.7). The punchline is the *minimax theorem*, a rare case where two competing optimization problems have the same answer (Section 5.9). Everything in Chapters 1 to 4 about writing and solving linear programs is now used on a new kind of problem.

## 5.2 Payoff matrices and zero-sum games

### The model

A **two-person game in normal form** has two players. We call them the **row player** (R, "you") and the **column player** (C, "she"). R has $m$ available moves, C has $n$. These moves are called **pure strategies**; the word *pure* will make sense in Section 5.6. The two players choose simultaneously and without seeing each other's choice. If R chooses row $i$ and C chooses column $j$, the outcome is a payment, and all payments can be collected in one table.

> **Definition 5.1 (zero-sum game, payoff matrix)**
>
> A two-person game is **zero-sum** if whatever one player wins, the other loses. It is then described completely by the **payoff matrix** $A = [a_{ij}]$ with $m$ rows and $n$ columns: $a_{ij}$ is the amount that C pays to R when R chooses row $i$ and C chooses column $j$. A negative $a_{ij}$ means that R pays C the amount $-a_{ij}$.

So R wants the outcome to be large, C wants it small. One table serves both players because C's payoff is just the negative of R's. The lecture's first example, in this notation, is the library game (R: heads, tails; C: heads, tails):

$$
A = \begin{bmatrix} 3 & -2\\ -2 & 1\end{bmatrix}.
$$

Entry $a_{11} = 3$: both show heads and R receives 3. Entry $a_{12} = -2$: R shows heads, C shows tails, R pays 2. Rock-Paper-Scissors (rows and columns in the order Rock, Paper, Scissors, payoff $+1$ for a win, $-1$ for a loss, 0 for a tie) is

$$
A_{\text{RPS}} = \begin{bmatrix} 0 & -1 & 1\\ 1 & 0 & -1\\ -1 & 1 & 0\end{bmatrix}.
$$

We will use one $3\times 3$ game from Lecture 7 as our running example (the two players each put out 1, 2 or 3 fingers):

$$
A = \begin{bmatrix} -2 & 1 & 2\\ 2 & -1 & 0\\ 1 & 0 & -2\end{bmatrix}.
$$

If R chooses row 3 and C chooses column 1, then $a_{31} = 1$: R receives 1 and C receives $-1$, which means C pays 1.

### Constant-sum games

The lecture's title adds "or constant sum". In a **constant-sum game** the two players' winnings always add to the same constant $k$ (a market-share fight where the shares add to 100 per cent is an example). If R gets $a_{ij}$ then C gets $k - a_{ij}$. C maximizes $k - a_{ij}$, which is the same as minimizing $a_{ij}$, so the two players still want opposite things and the same single matrix describes them. Everything in this chapter applies unchanged; we write "zero-sum" for brevity.

### What a game assumes

Three assumptions are built into the model. The players move simultaneously, or at least cannot see each other's move. Each player knows the whole matrix. And each is a **rational** opponent for the other, meaning that each simply wants the best payoff for herself and will use any pattern she can detect. The third assumption is the demanding one. A zero-sum analysis protects you against the *worst* an opponent can do; it does not try to guess an opponent who is less clever. Section 5.11 returns to this.

## 5.3 What each player can guarantee

### The problem

You cannot know what C will do. But you can ask a cautious question: if I commit to a row, what is the least I could receive? Then choose the row for which that least amount is as large as possible. This is the "guaranteed payoff" the lecture keeps returning to.

### Floors and ceilings

> **Definition 5.2 (floor and ceiling)**
>
> For a row $i$, the **floor** of the row is the smallest entry in it: $\operatorname{Floor}(R_i) = \min_j a_{ij}$. For a column $j$, the **ceiling** of the column is the largest entry in it: $\operatorname{Ceiling}(C_j) = \max_i a_{ij}$.

If R chooses row $i$, she receives *at least* $\operatorname{Floor}(R_i)$, because every entry of the row is at least its minimum. If C chooses column $j$, R receives *at most* $\operatorname{Ceiling}(C_j)$. So R can guarantee herself the **maximin value** and C can guarantee that R gets no more than the **minimax value**:

$$
\underline{v} = \max_i \min_j a_{ij}, \qquad \overline{v} = \min_j \max_i a_{ij}.
$$

(The bar below marks the lower guarantee, the bar above the upper guarantee. These are the two numbers the lecture calls "the two guarantees".)

> **Worked example 5.1: floors and ceilings of the running game**
>
> For $A$ above, the row floors are $\min\{-2,1,2\} = -2$, $\min\{2,-1,0\} = -1$ and $\min\{1,0,-2\} = -2$. The best of them is $-1$, in row 2. So R can guarantee at least $\underline{v} = -1$.
>
> The column ceilings are $\max\{-2,2,1\} = 2$, $\max\{1,-1,0\} = 1$ and $\max\{2,0,-2\} = 2$. The smallest is $1$, in column 2. So C can hold R to at most $\overline{v} = 1$.
>
> Putting the two together: the value of this game for R, whatever it is, lies somewhere between $-1$ and $1$. The two pure guarantees are not equal, so we cannot yet say what the game is worth.

The tutorial presents the same calculation as a thought experiment. Suppose R must announce her row first. Whatever she announces, C replies with her best response. Announcing row 1 gets R $-2$ (C answers column 1), row 2 gets $-1$ (column 2), row 3 gets $-2$ (column 3). Going first, R's best announcement is row 2, giving $-1$. If C had to announce first, R would reply: to column 1 with row 2 (payoff 2), to column 2 with row 1 (payoff 1), to column 3 with row 1 (payoff 2). C's best announcement is column 2, holding R to 1. Here moving first is a disadvantage for both players, and the next lemma says that this is no accident: moving first is never an advantage.

### The two guarantees are ordered

> **Lemma 5.1 (maximin never exceeds minimax)**
>
> For every payoff matrix, $\underline{v} \le \overline{v}$.

**Proof.** Take any row $i$ and any column $j$. The entry $a_{ij}$ belongs to row $i$, so it is at least the smallest entry of that row: $\operatorname{Floor}(R_i) \le a_{ij}$. It belongs to column $j$, so it is at most the largest entry of that column: $a_{ij} \le \operatorname{Ceiling}(C_j)$. Hence

$$
\operatorname{Floor}(R_i) \le a_{ij} \le \operatorname{Ceiling}(C_j) \qquad\text{for every pair } (i, j).
$$

This holds for *every* $i$ and $j$, so in particular for the row $i^\ast$ with the largest floor and the column $j^\ast$ with the smallest ceiling. Then $\underline{v} = \operatorname{Floor}(R_{i^\ast}) \le \operatorname{Ceiling}(C_{j^\ast}) = \overline{v}$. $\blacksquare$

Numerically, for our game $-1 \le 1$. The gap between the two numbers measures how much each player loses by having to commit in advance. If the gap is zero, nobody regrets committing; that is the situation of the next two sections.

## 5.4 Dominated strategies

### The problem

Sometimes a game simplifies before any computation, because a move is simply bad. The lecture asks: you are the row player in

$$
\begin{bmatrix} 100 & 50 & 5\\ 50 & 30 & 10\\ 25 & 20 & 15\end{bmatrix},
$$

which row do you choose? Row 1 holds the tempting 100. But C is not obliged to cooperate.

### Definition

> **Definition 5.3 (dominance)**
>
> Column $j$ **dominates** column $l$ if $a_{ij} \le a_{il}$ for every row $i$: whatever R does, column $j$ pays R no more than column $l$ does. Row $i$ **dominates** row $k$ if $a_{ij} \ge a_{kj}$ for every column $j$. The dominance is **strict** if the inequalities are strict for every $i$ (or every $j$).

The reason for the direction of the inequalities: C wants *small* entries, so a column dominates another when it is entrywise no larger. R wants *large* entries, so a row dominates another when it is entrywise no smaller. A rational player never loses by deleting a strictly dominated strategy, since the dominating strategy is better against everything the opponent might do.

> **Worked example 5.2: removing dominated columns, then choosing a row**
>
> Column 3 is $(5, 10, 15)$, column 1 is $(100, 50, 25)$, column 2 is $(50, 30, 20)$. Entry by entry, $5 < 100$, $10 < 50$, $15 < 25$ and $5 < 50$, $10 < 30$, $15 < 20$. Column 3 strictly dominates both other columns, so C will play column 3 and we may delete columns 1 and 2.
>
> What remains for R is the single column $(5, 10, 15)$. She picks its largest entry, row 3, and receives 15. The tempting entry 100 was never reachable.
>
> Check by floors and ceilings: the row floors are $5, 10, 15$, so $\underline{v} = 15$; the column ceilings are $100, 50, 15$, so $\overline{v} = 15$. They agree.

Deleting a dominated line can make *another* line dominated, because the comparison now involves fewer entries. Repeating the deletion until nothing is dominated is called *iterated elimination*. Example 5.2 is already an instance: in the original matrix no row dominates another (row 3 has the smallest entries in columns 1 and 2, but the largest in column 3), yet once columns 1 and 2 are deleted, row 3 dominates rows 1 and 2. Exercise 2 practices the elimination. A warning for later: deleting strictly dominated strategies never changes the game's value and never deletes an optimal strategy. Deleting *weakly* dominated ones (where some inequalities are equalities) keeps the value but can delete optimal strategies (Exercise 16).

## 5.5 Saddle points

### Definition and the theorem behind it

In Example 5.2 the two guarantees coincided at 15 and the pair (row 3, column 3) was stable: if either player moves away alone, she does no better. The lecture names this situation.

> **Definition 5.4 (saddle point)**
>
> An entry $a_{ij}$ is a **saddle point** of the game if it is the smallest entry of its row and the largest entry of its column. Equivalently, $\operatorname{Floor}(R_i) = \operatorname{Ceiling}(C_j)$ (in which case this common number is $a_{ij}$).

In symbols, $a_{ij}$ is a saddle point when $a_{i'j} \le a_{ij} \le a_{ij'}$ for every row $i'$ and every column $j'$. The picture is a horse's saddle: the entry is a minimum along one direction and a maximum along the other. Read the inequality in words. If C stays at column $j$, R cannot do better than $a_{ij}$ by changing her row (left inequality). If R stays at row $i$, C cannot hold R below $a_{ij}$ by changing her column (right inequality). No player has an incentive to change alone: this is a **pure Nash equilibrium**, the tutorial's name for the same thing.

> **Theorem 5.1 (saddle points and the two guarantees)**
>
> The game has a saddle point if and only if $\underline{v} = \overline{v}$. In that case every saddle point has this common value, which is called the **value** of the game.

**Proof.** Suppose $a_{ij}$ is a saddle point. Then $a_{ij} = \operatorname{Floor}(R_i) \le \underline{v}$ because $\underline{v}$ is the largest floor, and $a_{ij} = \operatorname{Ceiling}(C_j) \ge \overline{v}$ because $\overline{v}$ is the smallest ceiling. So $\overline{v} \le a_{ij} \le \underline{v}$. Lemma 5.1 gives $\underline{v} \le \overline{v}$, so all are equal: $\underline{v} = \overline{v} = a_{ij}$. Conversely, if $\underline{v} = \overline{v}$, take the row $i^\ast$ with $\operatorname{Floor}(R_{i^\ast}) = \underline{v}$ and the column $j^\ast$ with $\operatorname{Ceiling}(C_{j^\ast}) = \overline{v}$. By the inequality chain in the proof of Lemma 5.1, $\underline{v} \le a_{i^\ast j^\ast} \le \overline{v}$, so $a_{i^\ast j^\ast}$ equals both and is a saddle point. $\blacksquare$

The theorem also says there can be several saddle points but they all carry the same value; Exercise 15 shows that they can be crossed over.

> **Worked example 5.3: finding the saddle point**
>
> The tutorial's matrix is $\begin{bmatrix} -1 & -2 & -1\\ 2 & 2 & 1\\ -1 & -1 & 0\end{bmatrix}$.
>
> Row floors: $-2$, $1$, $-1$, so $\underline{v} = 1$ in row 2. Column ceilings: $2$, $2$, $1$, so $\overline{v} = 1$ in column 3. They agree, so the entry $a_{23} = 1$ is a saddle point: R chooses row 2, C chooses column 3, and R receives 1. The entry is smallest in its row (row 2 is $2, 2, 1$) and largest in its column (column 3 is $-1, 1, 0$).
>
> The running game $A$ has $\underline{v} = -1 < 1 = \overline{v}$, so it has no saddle point. Neither player has a stable pure choice. This is exactly the situation the rest of the chapter solves.

<!-- visual:f5-1 -->

The figure shows two payoff matrices side by side, with the floor of each row written to its right and the ceiling of each column below it. In the left matrix (the tutorial's) one entry is both a row minimum and a column maximum, and it is marked. In the right matrix (the running game) no entry is, and the gap between the two guarantees, from $-1$ to $1$, is shown on a number line. Notice that finding a saddle point takes only $m$ row minima and $n$ column maxima, with no equation solving.

## 5.6 Mixed strategies and expected payoff

### The problem

When there is no saddle point, any pure choice of R is exploited: if she always plays the same row, a clever C finds out and answers it. The cure is the one everybody uses in Rock-Paper-Scissors: be unpredictable. R chooses her row by a random device with chosen probabilities. The device is hers; the *probabilities* are the decision.

### Definition

> **Definition 5.5 (mixed strategy)**
>
> A **mixed strategy** for the row player is a vector $x = (x_1, \dots, x_m)$ of probabilities, $x_i \ge 0$ and $x_1 + \dots + x_m = 1$. She plays row $i$ with probability $x_i$. A mixed strategy for the column player is $y = (y_1, \dots, y_n)$ with $y_j \ge 0$ and $\sum_j y_j = 1$. A pure strategy is the special case in which one probability is 1.

The mixing is done independently of the opponent's choice, and the opponent does not see the outcome of the randomization before she moves. In a worst-case analysis we even allow her to know the probabilities $x$ themselves; what she cannot know is which row the device will pick this time.

### Expected payoff

If R uses $x$ and C uses $y$, R's payoff is random. Its average over many plays is the **expected payoff**

$$
E(x, y) = \sum_{i=1}^{m}\sum_{j=1}^{n} x_i\, a_{ij}\, y_j = x^{\mathsf T} A\, y.
$$

The probability that the pair (row $i$, column $j$) occurs is $x_i y_j$, because the two choices are independent, and it pays $a_{ij}$. For one column $j$ chosen by C, R's expected payoff is $E_x(C_j) = \sum_i x_i a_{ij}$; for one row $i$ chosen by R, C's choice gives $E_y(R_i) = \sum_j a_{ij} y_j$. In terms of these,

$$
E(x, y) = \sum_j y_j\, E_x(C_j) = \sum_i x_i\, E_y(R_i).
$$

Read the first equality. R's expected payoff against a mixed $y$ is a *weighted average* of the numbers $E_x(C_j)$, with weights $y_j$. A weighted average is never smaller than the smallest of its terms and never larger than the largest. So the worst that C can do to R, over all her mixed strategies $y$, is attained by a *pure* column:

$$
\min_y E(x, y) = \min\{E_x(C_1), \dots, E_x(C_n)\}.
$$

This is why the lecture defines R's guaranteed expected payoff as the smallest of the expected column payoffs. It is the same trick as "floors", with expected values in place of entries.

> **Worked example 5.4: two mixed strategies for the running game**
>
> Take $x = (\tfrac12, 0, \tfrac12)$: flip a coin, play row 1 on heads and row 3 on tails. Against each column,
>
> $E_x(C_1) = \tfrac12(-2) + \tfrac12(1) = -\tfrac12$, $E_x(C_2) = \tfrac12(1) + \tfrac12(0) = \tfrac12$, $E_x(C_3) = \tfrac12(2) + \tfrac12(-2) = 0$.
>
> The smallest is $-\tfrac12$, so this mixture guarantees $-\tfrac12$. The best pure row, row 2, guarantees only $-1$, and $-\tfrac12 > -1$. The mixture guarantees *more* than any pure strategy can.
>
> Take instead $x = (\tfrac13, \tfrac13, \tfrac13)$. Then $E_x(C_1) = \tfrac13(-2 + 2 + 1) = \tfrac13$, $E_x(C_2) = \tfrac13(1 - 1 + 0) = 0$, $E_x(C_3) = \tfrac13(2 + 0 - 2) = 0$. The guarantee is $0$, better still. The tutorial tries $(\tfrac12, \tfrac12, 0)$ and obtains expected payoffs $(0, 0, 1)$ and again a guarantee of $0$.

Where is the best mixture? Better than 0 is possible (we will find $\tfrac19$), and the search for it is an optimization problem. This is where linear programming enters.

Before solving it, try to find a good mixture by hand. The interactive below fixes the running game and lets you move two probabilities ($x_1$ and $x_2$; the third, $x_3 = 1 - x_1 - x_2$, follows). It shows the three expected column payoffs and, in bold, the smallest of them: your guarantee. Start from the uniform mixture, which guarantees 0, and see how close you can get to the optimum before reading on. Notice that the guarantee is largest at a point where *several* columns give the same expected payoff.

<!-- visual:i5-1 -->

## 5.7 The row player's linear program

### Turning "best guarantee" into an LP

R wants the mixture $x$ whose guarantee is as large as possible. Using the formula at the end of Section 5.6, that is the problem

$$
\max_{x}\ \min\{E_x(C_1), \dots, E_x(C_n)\} \quad\text{subject to}\quad x_1 + \dots + x_m = 1,\ x_i \ge 0.
$$

A maximum of a minimum is not a linear objective, but Chapter 1's trick for such problems applies: introduce one new variable $z$ meant to stand for the guarantee, and demand that it be no larger than every expected column payoff. Then maximize $z$.

> **Key idea: the row player's LP (the maximin problem)**
>
> Maximize $z$ subject to $z \le \sum_{i=1}^{m} a_{ij}x_i$ for each column $j = 1, \dots, n$, to $x_1 + \dots + x_m = 1$, and to $x_i \ge 0$ for each $i$.
>
> The variable $z$ is *free* (it may be negative, because a game can favor the opponent). Its optimal value is the best guarantee.

Why is this the same problem as "maximize the minimum"? For a fixed $x$, the constraints say exactly that $z \le \min_j E_x(C_j)$. Making $z$ as large as the constraints allow makes it *equal* to that minimum, since if $z$ were strictly smaller than the minimum we could raise it without breaking any constraint. So the LP's optimum over $(x, z)$ equals the maximum over $x$ of the minimum. Every piece is linear: $z$ and the $x_i$ appear to the first power, with constant coefficients $a_{ij}$.

For the running game the column payoffs are $-2x_1 + 2x_2 + x_3$, $x_1 - x_2$ and $2x_1 - 2x_3$, as in the lecture, so the program is

$$
\begin{aligned}
\max\ & z\\
\text{s.t. } & z \le -2x_1 + 2x_2 + x_3 && (E_x(C_1))\\
& z \le x_1 - x_2 && (E_x(C_2))\\
& z \le 2x_1 - 2x_3 && (E_x(C_3))\\
& x_1 + x_2 + x_3 = 1,\quad x_1, x_2, x_3 \ge 0.
\end{aligned}
$$

A caution about the sign of $z$. The posted solutions to Problem Set 4 add "$z \ge 0$" to the program, which is harmless there because Ortiz's scoring probabilities are never negative. In general you must not add it: a game that favors C has a negative value, and forcing $z \ge 0$ would make the LP infeasible. Either declare $z$ free, or add a constant to the whole matrix to make all entries positive (Exercise 14 shows that this changes nothing but the value).

### The column player's linear program

C wants a mixture $y$ so that the largest expected row payoff is as small as possible. With a new variable $w$ standing for that maximum:

> **Key idea: the column player's LP (the minimax problem)**
>
> Minimize $w$ subject to $w \ge \sum_{j=1}^{n} a_{ij}y_j$ for each row $i = 1, \dots, m$, to $y_1 + \dots + y_n = 1$, and to $y_j \ge 0$ for each $j$. The variable $w$ is free.

For the running game, $w \ge -2y_1 + y_2 + 2y_3$, $w \ge 2y_1 - y_2$, $w \ge y_1 - 2y_3$, with $y_1 + y_2 + y_3 = 1$. The recipe is mechanical: Recitation 5 asks for exactly these two programs for a different $3\times 3$ game, and Exercise 7 asks you to write and check them.

Both programs are ordinary LPs of the kind solved in Chapters 3 and 4. Any LP solver, including the spreadsheet solver of Chapter 1, finds $x^\ast$ and $z^\ast$ from the first program and $y^\ast$ and $w^\ast$ from the second. Notice also that the second program is the first one "turned around": its constraints use the *rows* of $A$ where the first uses the *columns*. Section 5.9 explains how deep that resemblance is.

### Solving the running game by hand

You can solve the first program without a solver, in a way that also shows what the optimum looks like. The key observation is geometric. At the optimum, the guarantee $z$ is limited by constraints that hold with equality. Suppose all three column constraints are tight. Then the three expected payoffs are equal, call the common value $z$:

$$
-2x_1 + 2x_2 + x_3 = x_1 - x_2 = 2x_1 - 2x_3 = z, \qquad x_1 + x_2 + x_3 = 1.
$$

> **Worked example 5.5: solving the equalizing equations**
>
> From $x_1 - x_2 = 2x_1 - 2x_3$ we get $x_2 = 2x_3 - x_1$. From $-2x_1 + 2x_2 + x_3 = x_1 - x_2$ we get $3x_2 = 3x_1 - x_3$, so $x_3 = 3x_1 - 3x_2$. Substitute the first into the second: $x_3 = 3x_1 - 3(2x_3 - x_1) = 6x_1 - 6x_3$, so $7x_3 = 6x_1$ and $x_3 = \tfrac67 x_1$. Then $x_2 = 2\cdot\tfrac67 x_1 - x_1 = \tfrac57 x_1$.
>
> The probabilities must add to 1: $x_1\bigl(1 + \tfrac57 + \tfrac67\bigr) = \tfrac{18}{7}x_1 = 1$, so
>
> $x_1 = \tfrac{7}{18}$, $x_2 = \tfrac{5}{18}$, $x_3 = \tfrac{6}{18} = \tfrac13$, and $z = x_1 - x_2 = \tfrac{2}{18} = \tfrac19$.
>
> Check against each column: $E_x(C_1) = \tfrac{-14 + 10 + 6}{18} = \tfrac{2}{18}$, $E_x(C_2) = \tfrac{7-5}{18} = \tfrac{2}{18}$, $E_x(C_3) = \tfrac{14 - 12}{18} = \tfrac{2}{18}$. All three equal $\tfrac19$, and all probabilities are non-negative, so $x^\ast = (\tfrac{7}{18}, \tfrac{5}{18}, \tfrac13)$ is feasible and guarantees $\tfrac19$.

This is the strategy printed in the lecture, with guaranteed payoff $\tfrac19$. But have we shown that $\tfrac19$ is the *best* guarantee? Assuming that all three constraints are tight was a guess. It is confirmed by C's side. Solve the column program in the same way, assuming all three row constraints are tight: $-2y_1 + y_2 + 2y_3 = 2y_1 - y_2 = y_1 - 2y_3 = w$ with $\sum y_j = 1$. The lecture's answer is $y^\ast = (\tfrac13, \tfrac59, \tfrac19)$ and indeed

$$
E_y(R_1) = -\tfrac23 + \tfrac59 + \tfrac29 = \tfrac19,\qquad
E_y(R_2) = \tfrac23 - \tfrac59 = \tfrac19,\qquad
E_y(R_3) = \tfrac13 - \tfrac29 = \tfrac19.
$$

So C can hold R to at most $\tfrac19$ with $y^\ast$, while R can secure at least $\tfrac19$ with $x^\ast$. The value cannot be above $\tfrac19$ (C prevents it) and cannot be below $\tfrac19$ (R prevents it), so it is exactly $\tfrac19$.

> **Key idea: a certificate of optimality**
>
> If you find a mixed strategy $x$ for R that guarantees $g$ and a mixed strategy $y$ for C that holds R to at most $g$, then $g$ is the value of the game and both strategies are optimal. You do not need to know how they were found, and you never need to "trust" the solver: two lists of expectations settle it. This is the game's version of the certificate of Chapter 1 and the optimality test of Chapter 3.

The lecture phrases the same fact as two versions of one claim. Version 1: you play $x^\ast$ against the most intelligent opponent with the most powerful computer; your average payoff is $\tfrac19$ (no matter what she does, it is at least $\tfrac19$, and she can hold it to $\tfrac19$). Version 2: you have the most powerful computer and a brilliant game theorist, but she plays $y^\ast$; you can do no better than $\tfrac19$ on average.

A side remark on the simple mixture $(\tfrac13, \tfrac13, \tfrac13)$ for C: it gives expected row payoffs $(\tfrac13, \tfrac13, -\tfrac13)$, so it holds R to at most $\tfrac13$. That is a valid guarantee, but weaker than $\tfrac19$: C should prefer $y^\ast$. Because the value is $\tfrac19 > 0$, this particular game favors the row player. The lecture's poll about "who has the advantage" asks about a variant with an extra row; Exercise 10 shows that the extra row $(-5, 2, -5)$ would not change the value.

## 5.8 Two strategies: solving by a picture

### The problem

When R has only two rows, the LP has just three unknowns, $x_1$, $x_2$ and $z$, and since $x_2 = 1 - x_1$ only two are free. Write $p$ for the probability of row 1. Then you can *draw* the program, and the picture shows what the optimum is.

### The lower envelope

Let the matrix be $\begin{bmatrix} a & b\\ c & d\end{bmatrix}$. If R plays row 1 with probability $p$ and row 2 with probability $1 - p$, then

$$
E_p(C_1) = a p + c(1 - p), \qquad E_p(C_2) = b p + d(1 - p).
$$

Each is a straight line in $p$. R's guarantee at $p$ is the *smaller* of the two, so the graph of the guarantee is the lower of the two lines at each $p$, a "tent" with a peak. The best $p$ is the peak. This is the lecture's technique: write $z$ as a minimization of linear functions and graph it against $p$.

> **Worked example 5.6: the library game**
>
> The matrix is $\begin{bmatrix} 3 & -2\\ -2 & 1\end{bmatrix}$. With $p$ the probability that you show heads,
>
> $E_p(C_1) = 3p - 2(1 - p) = 5p - 2$ and $E_p(C_2) = -2p + (1 - p) = 1 - 3p$.
>
> The first line rises, the second falls. They cross where $5p - 2 = 1 - 3p$, that is $8p = 3$, so $p = \tfrac38$. At that point both equal $5\cdot\tfrac38 - 2 = \tfrac{15}{8} - \tfrac{16}{8} = -\tfrac18$. For $p < \tfrac38$ the lower line is $5p - 2$, which rises toward the crossing; for $p > \tfrac38$ it is $1 - 3p$, which falls away. So the peak is at $p = \tfrac38$, and your best guarantee is $-\tfrac18$ per round.
>
> Now take the stranger's side. If she shows heads with probability $y$, your payoff against your pure choices is $E_y(R_1) = 3y - 2(1 - y) = 5y - 2$ and $E_y(R_2) = -2y + (1 - y) = 1 - 3y$. She wants to minimize the *larger* of the two, which is the upper envelope; it has its lowest point at the crossing $y = \tfrac38$, value $-\tfrac18$.
>
> The two guarantees agree, so the value of the game is $-\tfrac18$ and the "fair" game is not fair: whatever you do, she can arrange that you lose $\tfrac18$ of a dollar per round on average, and by playing $p = \tfrac38$ you can hold your loss to that. Over 80 rounds this is \$10. Lecture 8 reports that Marilyn vos Savant's published answer amounted to the stranger showing heads with probability $y = \tfrac13$. That choice is not optimal: it gives you $\max\{-\tfrac13, 0\} = 0$ at best, so against it you can break even, and she gives away the $\tfrac18$ she was entitled to.

<!-- visual:f5-2 -->

In the left panel of the figure the two lines are your expected payoffs against her two pure choices, and the thick tent is the lower of them, your guarantee. Notice that the peak is where the two lines cross, and that neither pure strategy (the endpoints $p = 0$ and $p = 1$) reaches it: at both endpoints the guarantee is $-2$. The right panel shows her side, with the upper envelope and its lowest point.

### A formula for $2 \times 2$ games

Setting the two lines equal, $ap + c(1 - p) = bp + d(1 - p)$, gives $p(a - c - b + d) = d - c$. Hence, with $D = a + d - b - c$,

$$
p^\ast = \frac{d - c}{D}, \qquad v = a p^\ast + c(1 - p^\ast) = \frac{ad - bc}{D},
$$

and by the same argument for the column player, $q^\ast = \dfrac{d - b}{D}$ is her probability of column 1. Check on the library game: $a = 3$, $b = c = -2$, $d = 1$, so $D = 3 + 1 + 2 + 2 = 8$, $p^\ast = \tfrac{1 + 2}{8} = \tfrac38$, $v = \tfrac{3 - 4}{8} = -\tfrac18$. 

The formula needs a condition: the crossing must lie inside $[0, 1]$ *and* be the peak of the lower envelope. Two lines can cross inside the interval without the crossing being the peak: if both lines rise, the envelope keeps rising after the crossing and its peak is at $p = 1$. Both requirements hold whenever the game has *no saddle point*. The argument has two steps, and each uses the fact that if one row or one column (weakly) dominates the other, the game has a saddle point.

- *The lines cross inside the interval.* If they did not, one line would lie on or below the other over the whole of $[0, 1]$. At $p = 1$ and $p = 0$ that says $a \le b$ and $c \le d$ (or the reverse), so one column dominates the other. Say column 1 is entrywise no larger, and let $i$ be the row holding the larger entry of column 1. That entry is the maximum of column 1 and, being no larger than the other entry of row $i$, the minimum of row $i$: a saddle point.
- *The crossing is the peak.* The slope of the first line is $a - c$ and that of the second is $b - d$. If both slopes were $\ge 0$, we would have $a \ge c$ and $b \ge d$: row 1 dominates row 2, and by the same reasoning the smaller entry of row 1 is a saddle point. Both slopes $\le 0$ is the same with row 2. So without a saddle point one line strictly rises and the other strictly falls. To the left of the crossing the lower line is the rising one and to the right it is the falling one, so the envelope rises up to the crossing and falls after it.

The two slopes also differ, so $D = (a - c) - (b - d)$ is not zero and the formula never divides by zero. So the procedure for a $2\times 2$ game is: look for a saddle point first (floors and ceilings), and only if there is none apply the formula.

> **Worked example 5.7: the even-odd game**
>
> From Recitation 5 (Problem 4). Players Odd (rows) and Even (columns) each call out 1 or 2 at the same time. If the sum is odd, Odd wins that sum in dollars; if it is even, Even wins that sum. Payoffs to Odd: both 1 (sum 2, even): $-2$. Odd 1, Even 2 (sum 3): $+3$. Odd 2, Even 1: $+3$. Both 2 (sum 4): $-4$. So $A = \begin{bmatrix} -2 & 3\\ 3 & -4\end{bmatrix}$.
>
> Row floors $-2, -4$ give $\underline{v} = -2$; column ceilings $3, 3$ give $\overline{v} = 3$. No saddle point, so use the formula. $D = -2 - 4 - 3 - 3 = -12$, $ad - bc = 8 - 9 = -1$, so $v = \tfrac{-1}{-12} = \tfrac{1}{12}$. Odd's probability of calling 1 is $p^\ast = \tfrac{d - c}{D} = \tfrac{-4 - 3}{-12} = \tfrac{7}{12}$. Check with the lines: $-2p + 3(1 - p) = 3 - 5p = 3 - \tfrac{35}{12} = \tfrac{1}{12}$, and $3p - 4(1 - p) = 7p - 4 = \tfrac{49}{12} - \tfrac{48}{12} = \tfrac{1}{12}$.
>
> The value is positive, so Odd has the advantage: with optimal play he wins $\tfrac{1}{12}$ of a dollar per round on average, although the biggest single payment, \$4, goes to Even. The tutorial's coin-matching game ($+2$ for both heads, $+4$ for both tails, $-3$ otherwise) has the negated matrix of this one, and value $-\tfrac1{12}$ for the first player (Exercise 5).

The interactive lets you check the formula yourself and see the saddle-point cases. Type any four payoffs and drag $p$. It draws both lines and the envelope, shows your guarantee at the current $p$, and shows the optimal $p^\ast$ and value $v$. Try the library game first, then change one entry so that a saddle point appears, and watch the peak slide to an endpoint.

<!-- visual:i5-2 -->

## 5.9 The minimax theorem

### Statement

With two lines the two players' problems had the same answer, $-\tfrac18$ and $\tfrac1{12}$ in the examples; for the running game both gave $\tfrac19$. The lecture states that this always happens. Let $X$ be the set of all mixed strategies of R and $Y$ the set of all mixed strategies of C. Define

$$
z^\ast = \max_{x \in X}\ \min_j E_x(C_j), \qquad w^\ast = \min_{y \in Y}\ \max_i E_y(R_i).
$$

These are the optimal values of the two linear programs of Section 5.7.

> **Theorem 5.2 (minimax theorem, "fundamental theorem of 2-person 0-sum game theory")**
>
> For every payoff matrix, $z^\ast = w^\ast$. The common number $v$ is the **value** of the game: over *mixed* strategies, the maximin value equals the minimax value.

Be careful with the words. The pure maximin $\underline{v}$ and pure minimax $\overline{v}$ of Section 5.3 can differ (the running game has $-1$ and $1$); the theorem is about $z^\ast$ and $w^\ast$. The two notions fit together. A pure strategy is a special mixed strategy, so R's best mixed guarantee is at least her best pure one, and C's likewise: $\underline{v} \le z^\ast = w^\ast \le \overline{v}$. When there is a saddle point, $\underline{v} = \overline{v}$ and all four numbers are equal, so the "value" of Theorem 5.1 and the value here are the same number.

The easy half is the same argument as Lemma 5.1. For any $x \in X$ and $y \in Y$,

$$
\min_j E_x(C_j) \ \le\ E(x, y)\ \le\ \max_i E_y(R_i).
$$

The left inequality holds because $E(x, y)$ is a weighted average of the numbers $E_x(C_j)$ and so is at least their minimum; the right inequality because $E(x, y) = \sum_i x_i E_y(R_i)$ is a weighted average of the numbers $E_y(R_i)$. Maximize the left side over $x$ and minimize the right side over $y$: $z^\ast \le w^\ast$. This is "R's best guarantee cannot exceed C's best guarantee". In words: no guarantee of R can ever exceed a guarantee of C.

The hard half is that *equality* holds, and this is where linear programming earns its keep. The lecture states the theorem and attributes the foundations of game theory to John von Neumann and Oskar Morgenstern; it does not prove it. The tutorial states that both optimal strategies come from LPs and that the two optimal values are equal. The following argument is **beyond the course** and uses a result that is not proved in this chapter: the **strong duality theorem** of linear programming (if an LP has an optimal solution, so does its dual, and their optimal values are equal).

> **Beyond the course: why the two LPs are duals of one another**
>
> Write R's program with one inequality for each column, $z - \sum_i a_{ij}x_i \le 0$, and the equation $\sum_i x_i = 1$. Attach a multiplier $y_j \ge 0$ to the $j$-th inequality and a free multiplier $w$ to the equation. The dual is a minimization of the right-hand sides weighted by the multipliers: the right-hand sides are $0$ for the inequalities and $1$ for the equation, so the dual objective is $\sum_j y_j\cdot 0 + w\cdot 1 = w$. It has one constraint for each primal variable. The constraint for the free variable $z$ is the equation $\sum_j y_j = 1$; the constraint for each $x_i \ge 0$ is $w - \sum_j a_{ij}y_j \ge 0$. This is exactly C's program. Both programs are feasible (take any $x \in X$ with $z$ small enough, any $y \in Y$ with $w$ large enough) and bounded (every feasible $z$ is at most $E_x(C_1)$, hence at most the largest entry of $A$; every feasible $w$ is at least the smallest entry), so they have optimal solutions and, by strong duality, the same optimal value.

Whether or not you follow the duality step, you have the logical shape: the theorem says that no gap opens when players randomize, even though gaps exist for pure strategies (Section 5.3).

### Optimal strategies form an equilibrium

Let $x^\ast$ be optimal for R and $y^\ast$ optimal for C, and let $v$ be the value. Then $\min_j E_{x^\ast}(C_j) = v$ and $\max_i E_{y^\ast}(R_i) = v$. For any $x$ and $y$ whatsoever,

$$
E(x, y^\ast) \le v \le E(x^\ast, y).
$$

The left inequality holds because $E(x, y^\ast)$ is a weighted average of the numbers $E_{y^\ast}(R_i)$, each at most $v$. The right inequality holds because $E(x^\ast, y)$ is a weighted average of the numbers $E_{x^\ast}(C_j)$, each at least $v$. Setting $x = x^\ast$ and $y = y^\ast$ in both gives $E(x^\ast, y^\ast) = v$. So if C stays at $y^\ast$, R gains nothing by leaving $x^\ast$; if R stays at $x^\ast$, C gains nothing by leaving $y^\ast$. The pair $(x^\ast, y^\ast)$ is a **mixed Nash equilibrium**, the mixed analogue of a saddle point. The pure saddle point of Section 5.5 is the case where both strategies are pure.

### Who uses which strategies: equalization

> **Lemma 5.2 (support lemma)**
>
> Let $x^\ast, y^\ast$ be optimal with value $v$. If $y^\ast_j > 0$, then $E_{x^\ast}(C_j) = v$. If $x^\ast_i > 0$, then $E_{y^\ast}(R_i) = v$.

**Proof.** Every $E_{x^\ast}(C_j) \ge v$, and $\sum_j y^\ast_j E_{x^\ast}(C_j) = E(x^\ast, y^\ast) = v$. Therefore $\sum_j y^\ast_j\bigl(E_{x^\ast}(C_j) - v\bigr) = 0$ is a sum of non-negative terms; every term must be zero, so $E_{x^\ast}(C_j) = v$ whenever $y^\ast_j > 0$. The second statement is symmetric. $\blacksquare$

In words: a player puts probability only on moves that are *exactly as good as the value* against the opponent's optimal mixture. This explains Section 5.7. The optimal $y^\ast$ of the running game has all three entries positive, so all three column payoffs of $x^\ast$ must equal $v$: the "tight constraints" guess was forced, and solving the three equalizing equations was legitimate. It also gives a method for larger games: guess which strategies are used, solve the equalizing equations, and verify the certificate of Section 5.7. A strictly dominated pure strategy is never used by an optimal mixture (Exercise 3).

Two consequences are worth remembering. First, the value of a game is a single number, so we can ask whether a game is **fair** ($v = 0$) or favors one player. Second, a **skew-symmetric** game ($A^{\mathsf T} = -A$, like Rock-Paper-Scissors) is fair, because the two players are in identical positions; Exercise 9 asks you to prove it and solve a lopsided example.

## 5.10 Applications and conservative analysis

The minimax theorem gives a recipe that is used far beyond parlor games: when you must act against an uncertain or hostile environment and want a guarantee, play the maximin strategy. The lecture and Problem Set 4 show three settings.

### A baseball decision (Problem Set 4, Problem 3)

It is the bottom of the ninth inning, two outs, bases loaded, score tied. Ortiz (the batter, R) can prepare for a curveball or for a fastball. Rivera (the pitcher, C) can throw a high inside fastball, a high outside fastball or a high inside curve. The probability that Ortiz scores is

| Ortiz prepares for | High inside fastball | High outside fastball | High inside curve |
|---|---|---|---|
| Curveball | 0.3 | 0.3 | 0.4 |
| Fastball | 0.5 | 0.2 | 0.3 |

This is a constant-sum game: what Ortiz gains in probability of scoring, Rivera loses. The problem asks both players to follow the conservative analysis of Lecture 7. Write $x_c$ and $x_f$ for the probabilities that Ortiz prepares for a curveball and a fastball. Ortiz's program, in the notation of Section 5.7, is

$$
\begin{aligned}
\max\ & z\\
\text{s.t. } & 0.3x_c + 0.5x_f \ge z && \text{(high inside fastball)}\\
& 0.3x_c + 0.2x_f \ge z && \text{(high outside fastball)}\\
& 0.4x_c + 0.3x_f \ge z && \text{(high inside curve)}\\
& x_c + x_f = 1,\quad x_c, x_f \ge 0,
\end{aligned}
$$

and Rivera's, with probabilities $u_1, u_2, u_3$ for his three pitches, is $\min w$ subject to $0.3u_1 + 0.3u_2 + 0.4u_3 \le w$ (Ortiz prepared for a curve), $0.5u_1 + 0.2u_2 + 0.3u_3 \le w$ (prepared for a fastball), $u_1 + u_2 + u_3 = 1$, $u_j \ge 0$.

> **Worked example 5.8: Ortiz's best preparation**
>
> Put $p = x_c$, so $x_f = 1 - p$. The three constraint lines are
>
> $0.5 - 0.2p$ (high inside fastball), $0.2 + 0.1p$ (high outside fastball) and $0.3 + 0.1p$ (high inside curve).
>
> At $p = 1$ they equal $0.3$, $0.3$ and $0.4$. The envelope (the lowest of the three lines) is the high-outside-fastball line $0.2 + 0.1p$ for all $p \in [0, 1]$, as the other two lines are never below it: $0.5 - 0.2p \ge 0.2 + 0.1p$ exactly when $p \le 1$, and $0.3 + 0.1p > 0.2 + 0.1p$ always. It rises with $p$, so its maximum is at $p = 1$, where it equals $0.3$.
>
> So Ortiz's best strategy is to prepare for the curveball *every time*: a pure strategy, with guaranteed scoring probability $0.3$. The numbers agree with the saddle-point test: the row floors are $0.3$ (curve) and $0.2$ (fastball); the column ceilings are $0.5$, $0.3$ and $0.4$; the largest floor equals the smallest ceiling, $0.3$, at (curveball, high outside fastball).
>
> Question (d) of the problem asks for the probability that Ortiz is out if Rivera uses his best mixed strategy, *without solving Rivera's program*. The minimax theorem says the value of the game is the same for both: Rivera's best strategy holds Ortiz to $0.3$, so (with Ortiz also playing optimally) Ortiz is out with probability $1 - 0.3 = 0.7$. In fact the saddle point shows that one optimal strategy for Rivera is the pure high outside fastball: against it Ortiz scores with probability $0.3$ if he prepares for a curve and $0.2$ if he prepares for a fastball, so at most $0.3$. It is not Rivera's only optimal strategy: any mix of the two fastballs with probability at most $\tfrac13$ on the high inside one also holds Ortiz to $0.3$ (prepared for a fastball, he scores $0.5u_1 + 0.2(1 - u_1) = 0.2 + 0.3u_1 \le 0.3$).

<!-- visual:f5-3 -->

The left panel of the figure shows the three lines for Ortiz. The thick envelope, which is the guarantee, reaches its highest point at $p = 1$, on the right edge. Because the peak is at an *endpoint* rather than at a crossing of two lines, the optimal strategy is pure.

### Bluffing in a betting game (Lecture 8)

Bluffing looks irrational, yet mixed strategies explain why it pays. A coin is tossed and you alone see the result. The basic bet is \$100: heads you win \$100, tails you lose \$100. You may *double* the bet to \$200. Your opponent, who cannot see the coin, then accepts the doubled bet or declines it. If she declines, you win the original \$100. If she accepts, you win \$200 on heads and lose \$200 on tails. You have two relevant strategies: *double on heads and tails* (a bluff on tails), or *double on heads only*. She has two: *accept* or *decline*.

> **Worked example 5.9: the expected payoffs, and how often to bluff**
>
> Each cell is an average over the coin (heads and tails each with probability $\tfrac12$).
>
> - Bluff, she accepts: $\tfrac12(200) + \tfrac12(-200) = 0$.
> - Bluff, she declines: $\tfrac12(100) + \tfrac12(100) = 100$, since declining after a double gives you \$100 in either case.
> - Double on heads only, she accepts: $\tfrac12(200) + \tfrac12(-100) = 50$, since with tails you do not double and lose \$100.
> - Double on heads only, she declines: $\tfrac12(100) + \tfrac12(-100) = 0$.
>
> The payoff matrix, with rows (bluff, honest) and columns (accept, decline), is $\begin{bmatrix} 0 & 100\\ 50 & 0\end{bmatrix}$. The floors are $0$ and $0$, the ceilings $50$ and $100$: no saddle point, so mix. Let $y$ be the probability that you double on tails (bluff). (A notation warning: we keep the lecture's letters here, so in this example $y$ is *your* probability and $w$ below is the *opponent's*; elsewhere in the chapter $y$ is the column player's mixed strategy and $w$ her LP variable.) Against *accept* you get $0\cdot y + 50(1 - y)$; against *decline* you get $100y + 0\cdot(1 - y)$. Equating, $50 - 50y = 100y$, so $y = \tfrac13$, and the guarantee is $100\cdot\tfrac13 = \tfrac{100}{3} \approx 33.33$ dollars per game.
>
> Her side: let $w$ be the probability that she accepts a double. Against your bluff she pays $0\cdot w + 100(1 - w)$ and against honesty $50w$. Equating, $100 - 100w = 50w$, so $w = \tfrac23$, and the value is again $\tfrac{100}{3}$. The two guarantees match. (With the formulas of Section 5.8, $D = 0 + 0 - 100 - 50 = -150$, $p^\ast = \tfrac{d - c}{D} = \tfrac{-50}{-150} = \tfrac13$.)
>
> Compare with never bluffing (always the second row): she declines and you get 0, or she accepts and you get 50, so she declines, and you guarantee only 0. Bluffing one time in three is worth about \$33 a game.

The lecture's comment: if bluffing is done optimally as part of a mixed strategy, it guarantees an improved performance whether or not any particular bluff is accepted; but it works only if the opponent cannot tell when you are bluffing, and the right proportion depends on the situation. The right panel of the figure plots your payoff against $y$ for the two replies of the opponent.

### Choosing a commute under uncertainty (robust optimization)

Lecture 8 closes with a different use of the same mathematics. When we build an LP, the data are rarely known for certain (profits, supplies, forecasts: recall Chapter 4). Among the approaches the lecture lists, sensitivity analysis and lots of scenarios, modeling with probability distributions, and **robust optimization**, the last one chooses the decision that is best in the worst case.

You have three ways to get to work (rows) and four possible days (columns); the entries are minutes.

| Minutes | Good day | Bad for highway | Bad for local roads | Bad for MBTA |
|---|---|---|---|---|
| Highway | 30 | 80 | 30 | 30 |
| Local roads | 40 | 40 | 90 | 40 |
| MBTA | 50 | 50 | 50 | 75 |

Here you *minimize* the entry, so "nature" plays the role of the maximiser. The theory is the same with the roles reversed: the row player now wants a small number. The worst case for the highway is 80, for the local roads 90, for the MBTA 75. The most conservative pure choice is the MBTA, with a guarantee of 75 minutes.

> **Worked example 5.10: mixing the commute**
>
> Suppose you choose a route by a random device: highway with probability $\tfrac14$, local roads $\tfrac14$, MBTA $\tfrac12$. The expected time on each kind of day is
>
> - Good day: $\tfrac14(30) + \tfrac14(40) + \tfrac12(50) = 42.5$.
> - Bad for highway: $\tfrac14(80) + \tfrac14(40) + \tfrac12(50) = 55$.
> - Bad for local roads: $\tfrac14(30) + \tfrac14(90) + \tfrac12(50) = 55$.
> - Bad for MBTA: $\tfrac14(30) + \tfrac14(40) + \tfrac12(75) = 55$.
>
> So whichever day arrives, your *average* commute is at most 55 minutes, against 75 for the best pure choice. The certificate that 55 cannot be improved is a mixed strategy for the "adversary": days chosen with probabilities $(0, \tfrac12, \tfrac{3}{10}, \tfrac15)$ give the average times $\tfrac12(80) + \tfrac3{10}(30) + \tfrac15(30) = 55$ for the highway, $\tfrac12(40) + \tfrac3{10}(90) + \tfrac15(40) = 55$ for the local roads, and $\tfrac12(50) + \tfrac3{10}(50) + \tfrac15(75) = 55$ for the MBTA. Against these odds no choice of yours beats 55.

Two cautions. The averaging is over *your own* randomization; the lecture notes that there are no probabilities for the columns. And the adversary's mixture $(0, \tfrac12, \tfrac3{10}, \tfrac15)$ is the "least favourable" mix that makes the bound tight, not a forecast of the weather.

## 5.11 Mixed strategies in practice, and the limits of the model

*A mixed strategy needs a random device.* The lecture asks whether you are better than average at Rock-Paper-Scissors and points out that a person cannot reliably randomize each symbol with probability $\tfrac13$. The lecture makes the point with an exercise: write 100 "random" symbols, each one of two kinds with probability $\tfrac12$, in 80 seconds, then compare the longest streak you produced with histograms for genuinely random strings. The related *gambler's fallacy* is the belief that after four identical symbols the next is more likely to differ; for an independent fair choice between the two symbols the probability of the same symbol is still $\tfrac12$. To use $x^\ast$ you should draw the row with a die or a random number generator, not "feel random".

*The guarantee is an average.* The value $\tfrac19$ is the average payoff over many plays. A single play of the running game pays $-2$, $-1$, $0$, $1$ or $2$, never $\tfrac19$. The guarantee tells you nothing about luck in one round.

*Zero-sum is a strong assumption.* The model needs the two players' interests to be exactly opposed. Many real conflicts are not (both players can gain or lose together); for them the maximin strategy is still a safe level, but the minimax theorem and the equilibrium argument of this chapter do not apply. The model also assumes that the payoff matrix is known and fixed, and that moves are simultaneous. Games with sequential moves and hidden information can be converted to matrices (as in the doubling game, where the "strategies" are rules telling you what to do on each coin result), but the matrices grow quickly; then the LP of Section 5.7 is what makes them tractable.

*A conservative strategy is not always the best reply.* If you know that the opponent plays suboptimally (for example, the stranger really uses $y = \tfrac13$), you can do better than the value by exploiting her. The maximin strategy protects you from an opponent who plays *perfectly*; it does not try to profit from one who does not. The advantage of the guarantee is that you need to know nothing about her.

## 5.12 Exercises

1. **(Concept)** For $A = \begin{bmatrix} 4 & 2 & 3\\ 1 & 0 & 5\\ 3 & 2 & 2\end{bmatrix}$ find all row floors and column ceilings, $\underline{v}$ and $\overline{v}$, and every saddle point. Are the optimal pure strategies unique?
2. **(Computation)** Solve the game $\begin{bmatrix} 3 & 1 & 4\\ 2 & 0 & 3\\ 1 & 2 & 2\end{bmatrix}$ completely. Use dominance to reduce it, solve the reduced game, and prove your answer optimal for the full game by checking certificates.
3. **(Concept and proof)** True or false? Give a reason or a counterexample. (a) A game with a saddle point has exactly one saddle point. (b) $\underline{v} \le \overline{v}$ for every payoff matrix. (c) If $\underline{v} < \overline{v}$ the game has no value. (d) A strictly dominated row can have positive probability in an optimal mixed strategy of R (prove your answer with Lemma 5.2).
4. **(Proof)** Let $z(x) = \min_j E_x(C_j)$ and $w(y) = \max_i E_y(R_i)$. Prove that $z(x) \le w(y)$ for all mixed strategies $x, y$, and deduce that if $z(x) = w(y)$ for some pair, then $x$ and $y$ are optimal and the common number is the value.
5. **(Computation)** In the tutorial's coin-matching game each player shows a coin. Both heads: Player 1 wins \$2. Both tails: Player 1 wins \$4. Otherwise Player 1 pays \$3. Write the payoff matrix, show that there is no saddle point, and find both optimal mixed strategies and the value. Which player has the advantage?
6. **(Computation)** For the running game $A$, compute the expected column payoffs of $x = (\tfrac12, \tfrac14, \tfrac14)$ and the expected row payoffs of $y = (\tfrac12, \tfrac12, 0)$. State what each tells you about the value, and check that both statements are consistent with the value $\tfrac19$.
7. **(Computation)** For the recitation game $\begin{bmatrix} 2 & 3 & -2\\ 3 & 1 & 0\\ -3 & -3 & 3\end{bmatrix}$ write the two linear programs (do not solve them). Then show that $x = (0, \tfrac67, \tfrac17)$ and $y = (0, \tfrac37, \tfrac47)$ are optimal and find the value.
8. **(Derivation)** (a) For the $2 \times 2$ game $\begin{bmatrix} a & b\\ c & d\end{bmatrix}$ without a saddle point, derive the formulas $q^\ast = \dfrac{d - b}{a + d - b - c}$ for the column player and $v = \dfrac{ad - bc}{a + d - b - c}$ from the column player's side. (b) Apply the formulas to $\begin{bmatrix} 5 & 1\\ 2 & 4\end{bmatrix}$ and check the result from both lines.
9. **(Proof)** Let $K$ be a skew-symmetric matrix, $K^{\mathsf T} = -K$. (a) Show that $x^{\mathsf T}Kx = 0$ for every vector $x$. (b) Using the minimax theorem, prove that the value of the game with payoff matrix $K$ is $0$. (c) For $K = \begin{bmatrix} 0 & -2 & 1\\ 2 & 0 & -3\\ -1 & 3 & 0\end{bmatrix}$ find an optimal strategy for each player.
10. **(Computation)** Add a fourth row $(-5, 2, -5)$ to the running game. Show that the value is still $\tfrac19$ and that the new row is not played in an optimal strategy of R, although no row dominates it.
11. **(Application)** Modify the baseball problem: Ortiz scores with probabilities $\begin{bmatrix} 0.3 & 0.4 & 0.2\\ 0.5 & 0.2 & 0.4\end{bmatrix}$ (rows: prepares for curve, for fastball; columns: three pitches). Find Ortiz's optimal mixed strategy graphically, the value, and an optimal mixed strategy for the pitcher.
12. **(Application)** In the doubling game of Section 5.10 the doubled bet is \$400 instead of \$200 (the original bet is still \$100, and declining still pays you \$100). Find the payoff matrix, the optimal probability of bluffing, the optimal probability that the opponent accepts, and the value.
13. **(Application)** You choose between two routes (rows) and face three possible days (columns); the entries are minutes: route A $(20, 50, 30)$ and route B $(40, 25, 35)$. Find the pure strategy with the best worst-case time, then the best mixed strategy and its guaranteed average time. Give a certificate that it cannot be improved.
14. **(Proof)** Let $A' = cA + k\mathbf{1}\mathbf{1}^{\mathsf T}$ with $c > 0$, that is, every entry is multiplied by $c$ and then increased by $k$. Prove that $A$ and $A'$ have the same optimal strategies and that $v' = cv + k$. Use this to explain why the condition $z \ge 0$ is harmless if all entries are positive, and illustrate with $A + 3$ for the running game.
15. **(Proof)** Suppose $a_{i_1 j_1}$ and $a_{i_2 j_2}$ are both saddle points of a payoff matrix. Prove that they are equal and that $a_{i_1 j_2}$ and $a_{i_2 j_1}$ are also saddle points. Illustrate with Exercise 1.
16. **(Concept)** For $W = \begin{bmatrix} 1 & 1\\ 1 & 0\end{bmatrix}$ find the saddle points. Show that a weakly dominated strategy of the column player is optimal, so deleting weakly dominated strategies can delete an optimal strategy while keeping the value.

### Solutions

> **Solution 5.1**
>
> Row floors: $\min\{4,2,3\} = 2$, $\min\{1,0,5\} = 0$, $\min\{3,2,2\} = 2$, so $\underline{v} = 2$, attained by rows 1 and 3. Column ceilings: $\max\{4,1,3\} = 4$, $\max\{2,0,2\} = 2$, $\max\{3,5,2\} = 5$, so $\overline{v} = 2$, attained by column 2. They agree, so there are saddle points.
>
> $a_{12} = 2$: it is the minimum of row 1 and the maximum of column 2 $(2, 0, 2)$. $a_{32} = 2$: it is the minimum of row 3 $(3, 2, 2)$ and the maximum of column 2. These are the saddle points; $a_{33} = 2$ is not one, since column 3 contains 5. The value is 2. The optimal pure strategy of R is not unique (rows 1 and 3); C's is unique (column 2).

> **Solution 5.2**
>
> Row 2 is $(2, 0, 3)$ and row 1 is $(3, 1, 4)$; $2 \le 3$, $0 \le 1$, $3 \le 4$, so row 1 dominates row 2: delete row 2. Remaining rows 1 and 3. Column 1 is $(3, 1)$, column 3 is $(4, 2)$; $3 \le 4$ and $1 \le 2$, so column 1 dominates column 3 (C wants small entries): delete column 3. The reduced game is $\begin{bmatrix} 3 & 1\\ 1 & 2\end{bmatrix}$ (rows 1, 3; columns 1, 2).
>
> Floors $1, 1$; ceilings $3, 2$; $\underline{v} = 1 < 2 = \overline{v}$: no saddle point. With $a = 3$, $b = 1$, $c = 1$, $d = 2$: $D = 3 + 2 - 1 - 1 = 3$, $p^\ast = \tfrac{2 - 1}{3} = \tfrac13$, $v = \tfrac{6 - 1}{3} = \tfrac53$, $q^\ast = \tfrac{2 - 1}{3} = \tfrac13$.
>
> Candidate strategies for the full game: $x = (\tfrac13, 0, \tfrac23)$, $y = (\tfrac13, \tfrac23, 0)$. Column expectations of $x$: $\tfrac13\cdot 3 + \tfrac23\cdot 1 = \tfrac53$, $\tfrac13\cdot 1 + \tfrac23\cdot 2 = \tfrac53$, $\tfrac13\cdot 4 + \tfrac23\cdot 2 = \tfrac83$. The minimum is $\tfrac53$: $x$ guarantees $\tfrac53$. Row expectations of $y$: $3\cdot\tfrac13 + 1\cdot\tfrac23 = \tfrac53$, $2\cdot\tfrac13 + 0\cdot\tfrac23 = \tfrac23$, $1\cdot\tfrac13 + 2\cdot\tfrac23 = \tfrac53$. The maximum is $\tfrac53$: $y$ holds R to $\tfrac53$. So the value is $\tfrac53$ and both strategies are optimal.

> **Solution 5.3**
>
> (a) False. Exercise 1 has two saddle points, $(1, 2)$ and $(3, 2)$.
>
> (b) True: Lemma 5.1.
>
> (c) False. The pure guarantees may differ, but by Theorem 5.2 the mixed guarantees $z^\ast$ and $w^\ast$ always agree, so the game has a value; for the running game it is $\tfrac19$ although $-1 < 1$.
>
> (d) False. Suppose row $i$ strictly dominates row $k$: $a_{ij} > a_{kj}$ for every $j$. Let $y^\ast$ be an optimal strategy of C, with value $v$. Since the $y^\ast_j$ are non-negative and sum to 1, $E_{y^\ast}(R_i) = \sum_j a_{ij}y^\ast_j > \sum_j a_{kj}y^\ast_j = E_{y^\ast}(R_k)$. Because $y^\ast$ is optimal, $E_{y^\ast}(R_i) \le \max_{i'} E_{y^\ast}(R_{i'}) = v$, so $E_{y^\ast}(R_k) < v$. By Lemma 5.2, an optimal $x^\ast$ with $x^\ast_k > 0$ would need $E_{y^\ast}(R_k) = v$. Therefore $x^\ast_k = 0$.

> **Solution 5.4**
>
> $E(x, y) = \sum_j y_j E_x(C_j)$ is a weighted average of the numbers $E_x(C_j)$ (weights $y_j \ge 0$, $\sum y_j = 1$). A weighted average is at least the smallest term: $E(x, y) \ge \min_j E_x(C_j) = z(x)$. Likewise $E(x, y) = \sum_i x_i E_y(R_i) \le \max_i E_y(R_i) = w(y)$. So $z(x) \le E(x, y) \le w(y)$.
>
> Now suppose $z(x) = w(y) = g$ for one pair. For any other mixed $x'$, $z(x') \le w(y) = g = z(x)$, so $x$ maximizes $z$; for any other $y'$, $w(y') \ge z(x) = g = w(y)$, so $y$ minimizes $w$. Hence $z^\ast = g = w^\ast$ and $g$ is the value.

> **Solution 5.5**
>
> With Player 1 as row player and heads first, $A = \begin{bmatrix} 2 & -3\\ -3 & 4\end{bmatrix}$. Row floors $-3, -3$; column ceilings $2, 4$; $\underline{v} = -3 < 2 = \overline{v}$: no saddle point.
>
> $D = 2 + 4 + 3 + 3 = 12$, $ad - bc = 8 - 9 = -1$. So $v = -\tfrac1{12}$, $p^\ast = \tfrac{d - c}{D} = \tfrac{4 + 3}{12} = \tfrac7{12}$, $q^\ast = \tfrac{d - b}{D} = \tfrac{4 + 3}{12} = \tfrac7{12}$. Check: the line for column 1 is $2p - 3(1 - p) = 5p - 3$, which equals $\tfrac{35}{12} - \tfrac{36}{12} = -\tfrac1{12}$ at $p = \tfrac7{12}$; the line for column 2 is $-3p + 4(1 - p) = 4 - 7p = \tfrac{48}{12} - \tfrac{49}{12} = -\tfrac1{12}$. Player 1 should show heads with probability $\tfrac7{12}$ and Player 2 likewise. The value is negative, so Player 2 has the advantage: Player 1 loses $\tfrac1{12}$ of a dollar per game on average.

> **Solution 5.6**
>
> For $x = (\tfrac12, \tfrac14, \tfrac14)$: $E_x(C_1) = -1 + \tfrac12 + \tfrac14 = -\tfrac14$; $E_x(C_2) = \tfrac12 - \tfrac14 + 0 = \tfrac14$; $E_x(C_3) = 1 + 0 - \tfrac12 = \tfrac12$. The smallest is $-\tfrac14$: R can guarantee at least $-\tfrac14$, so $v \ge -\tfrac14$.
>
> For $y = (\tfrac12, \tfrac12, 0)$: $E_y(R_1) = -1 + \tfrac12 = -\tfrac12$; $E_y(R_2) = 1 - \tfrac12 = \tfrac12$; $E_y(R_3) = \tfrac12 + 0 = \tfrac12$. The largest is $\tfrac12$: C can hold R to at most $\tfrac12$, so $v \le \tfrac12$.
>
> Hence $-\tfrac14 \le v \le \tfrac12$, and $v = \tfrac19$ lies in this interval. Neither strategy is optimal: $x$ guarantees only $-\tfrac14 < \tfrac19$, and $y$ lets R reach $\tfrac12 > \tfrac19$. (The two bounds not meeting shows only that the pair is not *both* optimal; it is the known value $\tfrac19$ that rules out each one separately.)

> **Solution 5.7**
>
> Row program: $\max z$ subject to $z \le 2x_1 + 3x_2 - 3x_3$, $z \le 3x_1 + x_2 - 3x_3$, $z \le -2x_1 + 3x_3$ (one constraint per column, with the column's entries as coefficients), $x_1 + x_2 + x_3 = 1$, $x \ge 0$, $z$ free. Column program: $\min w$ subject to $w \ge 2y_1 + 3y_2 - 2y_3$, $w \ge 3y_1 + y_2$, $w \ge -3y_1 - 3y_2 + 3y_3$, $y_1 + y_2 + y_3 = 1$, $y \ge 0$, $w$ free.
>
> For $x = (0, \tfrac67, \tfrac17)$: column 1 gives $3\cdot\tfrac67 - 3\cdot\tfrac17 = \tfrac{15}{7}$; column 2 gives $\tfrac67 - \tfrac37 = \tfrac37$; column 3 gives $0 + 3\cdot\tfrac17 = \tfrac37$. The minimum is $\tfrac37$.
>
> For $y = (0, \tfrac37, \tfrac47)$: row 1 gives $3\cdot\tfrac37 - 2\cdot\tfrac47 = \tfrac17$; row 2 gives $\tfrac37 + 0 = \tfrac37$; row 3 gives $-3\cdot\tfrac37 + 3\cdot\tfrac47 = \tfrac37$. The maximum is $\tfrac37$.
>
> The certificate shows that $x$ guarantees $\tfrac37$ and $y$ holds R to $\tfrac37$, so the value is $\tfrac37$. Consistent with Lemma 5.2: $y_1 = 0$ and column 1 pays $\tfrac{15}{7} > v$; $x_1 = 0$ and row 1 pays $\tfrac17 < v$.

> **Solution 5.8**
>
> (a) C plays column 1 with probability $q$. Then $E_q(R_1) = aq + b(1 - q)$ and $E_q(R_2) = cq + d(1 - q)$. C minimizes the larger of these. The argument of Section 5.8, with the roles of rows and columns exchanged, shows that without a saddle point the two lines cross inside $[0, 1]$, one rising and one falling, so the lowest point of the upper envelope is the crossing. Setting them equal: $q(a - b - c + d) = d - b$, so $q^\ast = \dfrac{d - b}{D}$ with $D = a + d - b - c$. The common value is $b + q^\ast(a - b) = \dfrac{bD + (a - b)(d - b)}{D}$, and $bD + (a - b)(d - b) = ab + bd - b^2 - bc + ad - ab - bd + b^2 = ad - bc$, so $v = \dfrac{ad - bc}{D}$.
>
> (b) $a = 5$, $b = 1$, $c = 2$, $d = 4$. Floors $1, 2$, ceilings $5, 4$: $\underline{v} = 2 < 4 = \overline{v}$, no saddle point. $D = 5 + 4 - 1 - 2 = 6$; $p^\ast = \tfrac{4 - 2}{6} = \tfrac13$, $q^\ast = \tfrac{4 - 1}{6} = \tfrac12$, $v = \tfrac{20 - 2}{6} = 3$. Row player's lines at $p = \tfrac13$: $5p + 2(1 - p) = \tfrac53 + \tfrac43 = 3$ and $p + 4(1 - p) = \tfrac13 + \tfrac83 = 3$. Column player's lines at $q = \tfrac12$: $5q + (1 - q) = \tfrac52 + \tfrac12 = 3$ and $2q + 4(1 - q) = 1 + 2 = 3$.

> **Solution 5.9**
>
> (a) $x^{\mathsf T}Kx$ is a number, so it equals its transpose: $x^{\mathsf T}Kx = (x^{\mathsf T}Kx)^{\mathsf T} = x^{\mathsf T}K^{\mathsf T}x = -x^{\mathsf T}Kx$. A number equal to its own negative is 0.
>
> (b) Let $x^\ast$ and $y^\ast$ be optimal with value $v$. Because $K$ is square, both players have the same number of moves, so $x^\ast$ may also be used as a strategy of C and $y^\ast$ as a strategy of R. Then every $E_{x^\ast}(C_j) \ge v$, so $v \le \sum_j x^\ast_j E_{x^\ast}(C_j) = E(x^\ast, x^\ast) = (x^\ast)^{\mathsf T}Kx^\ast = 0$. And every $E_{y^\ast}(R_i) \le v$, so $0 = (y^\ast)^{\mathsf T}Ky^\ast = \sum_i y^\ast_i E_{y^\ast}(R_i) \le v$. Hence $v = 0$. (This uses Theorem 5.2: the existence of optimal strategies with a common value.)
>
> (c) Column conditions $x^{\mathsf T}K = 0$: column 1 gives $2x_2 - x_3 = 0$, column 2 gives $-2x_1 + 3x_3 = 0$, column 3 gives $x_1 - 3x_2 = 0$. From the first, $x_3 = 2x_2$; from the second, $x_1 = \tfrac32 x_3 = 3x_2$; the third then holds ($3x_2 - 3x_2 = 0$). Sum $= 3x_2 + x_2 + 2x_2 = 6x_2 = 1$, so $x = (\tfrac12, \tfrac16, \tfrac13)$. All column payoffs are 0, so R guarantees 0. For C, $Kx = -K^{\mathsf T}x = -(x^{\mathsf T}K)^{\mathsf T} = 0$: with $y = x$ all row payoffs are 0, so C holds R to 0. The certificate shows the value is 0 and both players use $(\tfrac12, \tfrac16, \tfrac13)$. The game is fair, even though the payments are lopsided.

> **Solution 5.10**
>
> Take $x^\ast = (\tfrac7{18}, \tfrac5{18}, \tfrac13, 0)$. Row 4 has weight 0, so the column expectations are those of the three-row game: $\tfrac19, \tfrac19, \tfrac19$. R guarantees $\tfrac19$.
>
> For $y^\ast = (\tfrac13, \tfrac59, \tfrac19)$, rows 1 to 3 give $\tfrac19$ each (Section 5.7) and row 4 gives $-5\cdot\tfrac13 + 2\cdot\tfrac59 - 5\cdot\tfrac19 = -\tfrac{15}{9} + \tfrac{10}{9} - \tfrac59 = -\tfrac{10}{9}$. The maximum is $\tfrac19$, so C holds R to $\tfrac19$. By the certificate the value is $\tfrac19$. Row 4 is unused by *every* optimal strategy of R, not just by this one: $y^\ast$ is optimal and $E_{y^\ast}(R_4) = -\tfrac{10}{9} < v$, so Lemma 5.2 forces $x_4 = 0$ in any optimal $x$.
>
> Row 4 $= (-5, 2, -5)$ is not dominated: row 1 $= (-2, 1, 2)$ has $1 < 2$ in column 2; row 2 $= (2, -1, 0)$ has $-1 < 2$; row 3 $= (1, 0, -2)$ has $0 < 2$. So no row is entrywise at least row 4, but it is still useless: against C's optimal mixture it earns $-\tfrac{10}{9}$, well below $\tfrac19$. Dominance is sufficient, not necessary, for a strategy to be unused.

> **Solution 5.11**
>
> With $p$ the probability of preparing for a curve, the three pitches give $0.3p + 0.5(1 - p) = 0.5 - 0.2p$, $0.4p + 0.2(1 - p) = 0.2 + 0.2p$ and $0.2p + 0.4(1 - p) = 0.4 - 0.2p$. The first is always above the third ($0.5 - 0.2p > 0.4 - 0.2p$), so it never gives the minimum. The other two cross where $0.2 + 0.2p = 0.4 - 0.2p$, so $p = \tfrac12$, value $0.3$. For $p < \tfrac12$ the minimum is $0.2 + 0.2p$ (rising) and for $p > \tfrac12$ it is $0.4 - 0.2p$ (falling). At $p = \tfrac12$ the three values are $0.4, 0.3, 0.3$. Ortiz prepares for each pitch type half the time and scores with probability $0.3$.
>
> Pitcher: throw the high outside fastball and the high inside curve each with probability $\tfrac12$. If Ortiz prepared for a curve, he scores $\tfrac12(0.4) + \tfrac12(0.2) = 0.3$; if for a fastball, $\tfrac12(0.2) + \tfrac12(0.4) = 0.3$. Both guarantees equal $0.3$, so it is the value and both strategies are optimal. The high inside fastball is never thrown.

> **Solution 5.12**
>
> Bluff and she accepts: $\tfrac12(400) + \tfrac12(-400) = 0$. Bluff and she declines: $100$. Honest (double on heads only) and she accepts: $\tfrac12(400) + \tfrac12(-100) = 150$. Honest and she declines: $\tfrac12(100) + \tfrac12(-100) = 0$. Matrix $\begin{bmatrix} 0 & 100\\ 150 & 0\end{bmatrix}$; floors $0, 0$, ceilings $150, 100$: no saddle point.
>
> Let $y$ be the probability of a bluff. Against accept: $150(1 - y)$; against decline: $100y$. Setting equal: $150 = 250y$, so $y = \tfrac35$, value $60$. Opponent accepts with probability $w$: against a bluff she pays $100(1 - w)$; against honesty $150w$: $100 = 250w$, $w = \tfrac25$, value $60$. Both give 60, so you should bluff 60 per cent of the time on tails, she should accept 40 per cent of doubles, and the game is worth \$60. A higher raise makes bluffing more frequent and more valuable than the \$100/\$200 case ($\tfrac13$ and $\tfrac{100}{3}$). In general, with original bet $s$ and doubled bet $t > s$, the matrix is $\begin{bmatrix} 0 & s\\ \tfrac{t - s}{2} & 0\end{bmatrix}$ and the formulas of Section 5.8 give the bluffing probability $\tfrac{t - s}{t + s}$ and the value $\tfrac{s(t - s)}{t + s}$; for $t = 200$ and $t = 400$ (with $s = 100$) these are $\tfrac13, \tfrac{100}{3}$ and $\tfrac35, 60$.

> **Solution 5.13**
>
> The worst cases are 50 for route A and 40 for route B, so the best pure strategy is B with a guarantee of 40 minutes.
>
> Mixed: let $p$ be the probability of A. The three days give the average times $20p + 40(1 - p) = 40 - 20p$, $50p + 25(1 - p) = 25 + 25p$, $30p + 35(1 - p) = 35 - 5p$. We minimize the *largest*. The first falls and the second rises; they are equal at $40 - 20p = 25 + 25p$, so $p = \tfrac13$, with value $\tfrac{100}{3} \approx 33.3$. At $p = \tfrac13$ the third line is $35 - \tfrac53 = \tfrac{100}{3}$ as well: all three lines pass through this point. For $p < \tfrac13$ the first line is largest and decreasing; for $p > \tfrac13$ the second is largest and increasing; so $p = \tfrac13$ minimizes the maximum. Choose A with probability $\tfrac13$ and B with probability $\tfrac23$: the average time is at most $33.3$ minutes whatever the day, against 40 for the best pure route.
>
> Certificate: days chosen with probabilities $(0, \tfrac16, \tfrac56)$ give $\tfrac{50}{6} + \tfrac{150}{6} = \tfrac{100}{3}$ for route A and $\tfrac{25}{6} + \tfrac{175}{6} = \tfrac{100}{3}$ for route B, so no route (pure or mixed) does better than $\tfrac{100}{3}$ against those odds.

> **Solution 5.14**
>
> For all $x, y$: $E'(x, y) = \sum_{i,j} x_i(c\,a_{ij} + k)y_j = c\sum_{i,j} x_i a_{ij} y_j + k\sum_i x_i\sum_j y_j = cE(x, y) + k$. Likewise $E'_x(C_j) = cE_x(C_j) + k$, and since $c > 0$ keeps the order of numbers, $z'(x) = \min_j E'_x(C_j) = cz(x) + k$. So $z'$ and $z$ have the same maximiser, and $z'^\ast = cz^\ast + k$. The same argument applies to $w'(y) = cw(y) + k$. Therefore the optimal strategies coincide and $v' = cv + k$.
>
> If all entries of $A'$ are positive then $v' > 0$, so the LP variable $z$ is automatically positive and the constraint $z \ge 0$ loses nothing. For the running game with $k = 3$ (and $c = 1$) all entries become at least $1$, and the optimal strategies are unchanged, $x^\ast = (\tfrac{7}{18}, \tfrac5{18}, \tfrac13)$, with column payoffs $\tfrac19 + 3 = \tfrac{28}{9}$ each, so $v' = \tfrac{28}{9}$.

> **Solution 5.15**
>
> A saddle point is an entry that is the minimum of its row and the maximum of its column. For $(i_1, j_1)$ and $(i_2, j_2)$ this gives $a_{i_1 j_1} \le a_{i_1 j_2}$ (minimum of row $i_1$) and $a_{i_1 j_2} \le a_{i_2 j_2}$ (maximum of column $j_2$). Likewise $a_{i_2 j_2} \le a_{i_2 j_1}$ (minimum of row $i_2$) and $a_{i_2 j_1} \le a_{i_1 j_1}$ (maximum of column $j_1$). Chaining, $a_{i_1 j_1} \le a_{i_1 j_2} \le a_{i_2 j_2} \le a_{i_2 j_1} \le a_{i_1 j_1}$, so all four are equal.
>
> Hence $a_{i_1 j_2}$ equals the minimum of row $i_1$ (since it equals $a_{i_1 j_1}$) and equals the maximum of column $j_2$ (since it equals $a_{i_2 j_2}$): it is a saddle point. The same holds for $a_{i_2 j_1}$. In Exercise 1 the saddle points $(1, 2)$ and $(3, 2)$ share column 2, so the crossed pairs are $(1, 2)$ and $(3, 2)$ again, both of value 2: the theorem agrees with the table.

> **Solution 5.16**
>
> Row floors $1, 0$, column ceilings $1, 1$. So $\underline{v} = \overline{v} = 1$ and the saddle points are $a_{11}$ and $a_{12}$, both of value 1. Row 1 $(1, 1)$ is at least row 2 $(1, 0)$ in every entry: row 1 weakly dominates row 2. Column 2 $= (1, 0)$ is at most column 1 $= (1, 1)$ in every entry: column 2 weakly dominates column 1 (equality in the first entry).
>
> Column 1 is nevertheless optimal for C: its ceiling is $\max\{1, 1\} = 1$, which equals the value, so playing column 1 holds R to at most 1. Deleting the weakly dominated column 1 removes this optimal strategy (column 2 remains and is also optimal), and the value stays 1. Row 2, by contrast, is not optimal: its floor $0$ is below 1. The exercise shows why the section on dominance insists on *strict* dominance when you need to keep every optimal strategy.

## 5.13 Summary

A two-person zero-sum game is a payoff matrix: R chooses a row, C chooses a column, $a_{ij}$ is what R receives. R can guarantee her best row floor (maximin), C can hold her to the smallest column ceiling (minimax), and always maximin $\le$ minimax. When they are equal, there is a saddle point, a pure Nash equilibrium whose entry is the value of the game. When they are not, randomization closes the gap: a mixed strategy $x$ guarantees the smallest of its expected column payoffs, and the best one solves the linear program $\max z$ with $z \le \sum_i a_{ij}x_i$ for every column, $\sum_i x_i = 1$, $x \ge 0$. The column player's program is the mirror image. The minimax theorem says the two optimal values are equal; its consequences are an equilibrium of mixed strategies and an equalization rule for the strategies actually used.

- Floor of a row: its smallest entry. Ceiling of a column: its largest entry. Always $\max$ floors $\le$ $\min$ ceilings.
- Saddle point: minimum of its row and maximum of its column. It exists exactly when the two numbers are equal.
- Delete strictly dominated rows and columns first; weak dominance keeps the value but may delete optimal strategies.
- Mixed strategy: a probability vector. Guarantee of $x$ is $\min_j E_x(C_j)$.
- Solve with the row LP (maximin) and the column LP (minimax). For two rows, graph the lines $E_p(C_j)$ and find the peak of their lower envelope; for $2\times 2$, $p^\ast = (d - c)/D$, $v = (ad - bc)/D$ when there is no saddle point.
- Certificate: a strategy for each player with the same guarantee proves optimality.
- Minimax theorem: over mixed strategies, maximin value $=$ minimax value. Optimal strategies form an equilibrium; used strategies are equalized.
- Applications: baseball, bluffing, and robust optimization under uncertainty. Limits: random devices, one-shot variance, strictly opposed interests.

## Sources

- MIT 15.053 Optimization Methods in Management Science, Spring 2013, https://ocw.mit.edu/courses/15-053-optimization-methods-in-management-science-spring-2013/ : Lecture 7, *Game theory 1: 2-person 0-sum, or constant sum* (payoff matrices, floors and ceilings, dominance, saddle points, mixed strategies, the row and column programs, the fundamental theorem).
- Lecture 8, *Game theory 2* (the library coin game, graphical solution, bluffing and doubling, difficulty of randomizing, robust optimization with mixed strategies).
- Tutorial 8, *2-person 0-sum games* (normal form, guaranteed payoffs and who moves first, pure Nash equilibrium, mixed Nash equilibrium, the two-dimensional method, the even-odd and coin-matching games).
- Problem Set 4, Problem 3 and its solutions (Ortiz and Rivera); the table of probabilities and the two programs are used in Section 5.10, Exercise 11 is adapted from it.
- Recitation 5, Problems 3 and 4 and their solutions (writing the two programs for a $3\times3$ game; the even-odd game). Exercise 7 is adapted from Problem 3 and Worked example 5.7 from Problem 4.
- Supplementary, beyond the course: the argument through linear programming duality for the hard half of the minimax theorem, Lemma 5.2 and the equilibrium inequality (Section 5.9), and the formula for general $2\times 2$ games (Section 5.8). Worked example 5.9 recomputes the matrix of the lecture's bluffing table from the rules of the game. Exercises 1 to 4, 6, 8 to 10 and 12 to 16 are original to this book; Exercise 5 uses the tutorial's coin-matching game.
