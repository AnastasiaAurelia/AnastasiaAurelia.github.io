## 13.1 A small economy and its currency

A small country has just seen demand for its exports collapse because its main trading partner has fallen into recession. The central bank would like to cut interest rates to cushion the blow. Exporters would like a weaker currency. The finance ministry would like to spend more. Can they all have what they want? That depends on one choice made long before the recession: whether the exchange rate floats or is fixed, and whether capital may cross the border freely.

Chapter 12 gave us the accounting and one equilibrium condition. The identities say that a current account deficit has to be financed by capital inflows. The condition, uncovered interest parity (UIP), says that when capital moves freely the exchange rate and the interest rates of the two countries are tied together. This chapter puts both into the IS-LM model of Chapter 8 and the AS-AD model of Chapter 10. The result is the **Mundell–Fleming model**, named after Robert Mundell and Marcus Fleming, and the course (14.02, Problem Sets 4 and 5, Exams 2 and 3) uses it to answer questions of this form:

- Does fiscal policy raise output more or less in an open economy than in a closed one, and why?
- What happens to output, the interest rate and the exchange rate when the government spends more, the central bank prints more money, or the rest of the world slows down?
- How do the answers change if the exchange rate is fixed instead of floating?
- Why can a country not have an independent monetary policy, free capital movements and a fixed exchange rate at the same time?
- What does it mean to devalue, to defend a peg under attack, or to join a currency union?

The chapter climbs in four steps. Section 13.2 studies the goods market alone, to see how imports and exports change the multiplier. Section 13.3 adds money and UIP. Sections 13.4 to 13.7 compare the policy regimes and derive the trilemma, devaluations, speculative attacks and currency unions. Sections 13.8 to 13.11 look at the exchange rate as a policy tool, at the medium run, and at Ricardian equivalence.

A convention that runs through the whole chapter, inherited from Chapter 12: the **nominal exchange rate** $E$ is the price of one unit of *home* currency in units of *foreign* currency, so a rise in $E$ is an *appreciation* and a fall is a *depreciation* (or, under a peg, a *devaluation*). The **real exchange rate** is $\varepsilon = EP/P^\ast$, the price of home goods in terms of foreign goods, where $P$ and $P^\ast$ are the home and foreign price levels. Net exports $NX$ fall when $\varepsilon$ rises, as long as the Marshall-Lerner condition holds (Theorem 12.1). Foreign variables carry a star.

## 13.2 The goods market with imports and exports

### The problem: demand for *domestic* goods

In the closed-economy goods market of Chapter 7, output equals demand, $Y = C + I + G$. In an open economy two things change. Part of what households, firms and the government buy is produced abroad, so total **domestic demand** $Z = C + I + G$ overstates the demand that falls on domestic producers. And foreigners buy some of what we produce. **Demand for domestic goods** is therefore

$$
ZZ = C + I + G + X - IM = C + I + G + NX ,
$$

where $X$ are exports, $IM$ are imports (the part of $C + I + G$ that is produced abroad) and $NX = X - IM$ is net exports. The two letters keep the two ideas apart: $Z$ is what residents buy, $ZZ$ is what is bought from domestic producers. Equilibrium in the goods market is $Y = ZZ$.

### The linear model of Problem Set 4

Problem Set 4 (Question 3) studies a small open economy whose exchange rate is pegged to the dollar. By UIP, its interest rate equals the foreign rate, which it takes as given. The behavioural equations are

$$
\begin{aligned}
C &= c_0 + c_1 (Y - T) ,\\
I &= d_0 + d_1 Y - d_2 r ,\\
IM &= m_1 Y - m_2 r ,\\
X &= x_1 Y^\ast ,
\end{aligned}
$$

with $c_1, d_1$ the marginal propensities to consume and invest out of income, $d_2 > 0$ the sensitivity of investment to the interest rate $r$, and $x_1 > 0$ the sensitivity of exports to foreign output $Y^\ast$. The coefficient $m_1 > 0$ is the **marginal propensity to import**: each extra unit of income raises imports by $m_1$. The problem set lets the interest rate affect imports through $m_2$. Because the peg fixes $r$ at the foreign rate, $d_2 r$ and $m_2 r$ are just constants in this section.

Equilibrium requires $Y = C + I + G + X - IM$:

$$
Y = c_0 + c_1(Y - T) + d_0 + d_1 Y - d_2 r + G + x_1 Y^\ast - (m_1 Y - m_2 r) .
$$

Move every term containing $Y$ to the left. The terms $c_1 Y$, $d_1 Y$ and $-m_1 Y$ leave the right side with the signs reversed:

$$
(1 - c_1 - d_1 + m_1)\,Y = G + c_0 - c_1 T + d_0 - d_2 r + x_1 Y^\ast + m_2 r .
$$

Divide by the coefficient of $Y$. Writing $\alpha = 1/(1 - c_1 - d_1 + m_1)$ for the **open-economy multiplier**,

$$
Y = \alpha\,\big( G + c_0 - c_1 T + d_0 - d_2 r + x_1 Y^\ast + m_2 r \big) .
$$

Two derivatives follow immediately:

$$
\frac{\partial Y}{\partial G} = \alpha = \frac{1}{1 - c_1 - d_1 + m_1}, \qquad \frac{\partial Y}{\partial Y^\ast} = \frac{x_1}{1 - c_1 - d_1 + m_1} .
$$

These are the results in the Problem Set 4 solutions. The model needs $1 - c_1 - d_1 + m_1 > 0$ for the multiplier to be positive and finite, which holds whenever $c_1 + d_1 < 1 + m_1$.

### Why the multiplier is smaller

The closed-economy multiplier of Chapter 7 is $1/(1 - c_1 - d_1)$, which is what $\alpha$ becomes when $m_1 = 0$. Because $m_1 > 0$, the denominator of $\alpha$ is larger, so $\alpha$ is smaller: **the government spending multiplier is smaller in an open economy**. The reason is leakage. When income rises by one unit, consumption and investment rise by $c_1 + d_1$ in total, but $m_1$ of that extra spending falls on foreign goods and creates income abroad, not at home. The second round of the multiplier chain is smaller, so is the third, and so on. The problem-set solution phrases this as the feedback channel running positively through $c_1$ and $d_1$ and negatively through $m_1$.

The exam question that asks whether the government spending multiplier is smaller in an open economy "always", "never" or "only under flexible rates" has "always" as the answer *in this goods-market model*, which takes the interest rate as given. Section 13.4 shows that the exchange rate regime adds a second, regime-dependent effect once the interest rate is allowed to move.

> **Key idea: leakage through imports**
>
> In an open economy, demand for *domestic* goods rises more slowly with income than domestic demand does, because a fraction $m_1$ of each extra unit of income is spent abroad. The multiplier is $1/(1 - c_1 - d_1 + m_1)$, smaller than the closed-economy value $1/(1 - c_1 - d_1)$. Foreign output enters as an autonomous source of demand with coefficient $x_1$.

### Foreign output

A rise in $Y^\ast$ raises exports and therefore the autonomous spending on home output. The first-round effect is $x_1\,\Delta Y^\ast$, and the multiplier turns that into $\alpha x_1 \Delta Y^\ast$. Foreign income is the channel through which a recession abroad is *imported*: Section 13.4 returns to it.

> **Worked example 13.1: a small open economy with a peg**
>
> Take $c_0 = 100$, $c_1 = 0.6$, $T = 100$, $d_0 = 60$, $d_1 = 0.1$, $d_2 = 4$, $m_1 = 0.3$, $m_2 = 2$, $x_1 = 0.2$, $G = 200$, $Y^\ast = 500$ and a pegged interest rate $r = 5$ (per cent).
>
> The autonomous term is $G + c_0 - c_1 T + d_0 - d_2 r + x_1 Y^\ast + m_2 r = 200 + 100 - 60 + 60 - 20 + 100 + 10 = 390$. The coefficient of $Y$ is $1 - 0.6 - 0.1 + 0.3 = 0.6$, so $\alpha = 1/0.6 = 1.667$ and $Y = 390/0.6 = 650$.
>
> Check the components. $C = 100 + 0.6(650 - 100) = 430$. $I = 60 + 0.1\cdot 650 - 4\cdot 5 = 105$. $IM = 0.3\cdot 650 - 2\cdot 5 = 185$. $X = 0.2\cdot 500 = 100$. Then $C + I + G + X - IM = 430 + 105 + 200 + 100 - 185 = 650$, as required. Net exports are $-85$: a deficit.
>
> If foreign output rises by 100, $\Delta Y = \alpha x_1 \cdot 100 = 0.2\cdot 100/0.6 = 33.3$. If government spending rises by 50, $\Delta Y = 50/0.6 = 83.3$. In the closed economy ($m_1 = 0$, no trade) the same spending increase would raise output by $50/0.3 = 166.7$, twice as much.

The figure shows the mechanism with this example. The line $Z$ is domestic demand $C + I + G$, with slope $c_1 + d_1 = 0.7$. The flatter line $ZZ$ is demand for domestic goods, with slope $c_1 + d_1 - m_1 = 0.4$. Equilibrium is where $ZZ$ meets the 45-degree line. Notice that at equilibrium domestic demand $Z$ (735) exceeds output (650), and the gap is exactly the trade deficit: we are buying more than we produce.

<!-- visual:f13-1 -->

### A balanced-budget rule

Problem Set 4 also asks what happens if the government follows a rule $G = T = tY$: it spends exactly what it collects, and tax revenue is a fraction $t$ of income. Now $T = tY$ depends on income and $G$ is no longer a free parameter. Substitute into the equilibrium condition:

$$
Y = tY + c_0 + c_1 (Y - tY) + d_0 + d_1 Y - d_2 r + x_1 Y^\ast - (m_1 Y - m_2 r) .
$$

Collect the $Y$ terms. The coefficient of $Y$ on the right is $t + c_1(1 - t) + d_1 - m_1$, so

$$
\big(1 - t - c_1 + c_1 t - d_1 + m_1\big)\,Y = K, \qquad K = c_0 + d_0 - d_2 r + x_1 Y^\ast + m_2 r ,
$$

and therefore

$$
Y = \frac{K}{1 + m_1 - c_1 - d_1 - t + c_1 t} .
$$

Write $D(t)$ for the denominator, $D(t) = 1 + m_1 - c_1 - d_1 - t(1 - c_1)$. It *falls* when $t$ rises, since $1 - c_1 > 0$. The derivative is

$$
\frac{dY}{dt} = \frac{K\,(1 - c_1)}{D(t)^2} > 0 \quad (\text{for } K > 0).
$$

Lowering the tax rate therefore **lowers** equilibrium output. This is the balanced-budget multiplier at work: raising $G$ and $T$ together by the same amount still raises output, because the government spends the whole amount while households would have spent only the fraction $c_1$ of it. Under the rule, a lower $t$ shrinks government spending one for one with revenue, and the loss in public demand outweighs the extra private consumption.

> **Worked example 13.2: the rule $G = T = tY$**
>
> Keep the parameters of Worked example 13.1 but drop $G$ and $T$ in favour of the rule. Then $K = 100 + 60 - 20 + 100 + 10 = 250$. With $t = 0.2$: $D = 0.6 - 0.2(0.4) = 0.52$ and $Y = 250/0.52 = 480.8$. With $t = 0.1$: $D = 0.6 - 0.1(0.4) = 0.56$ and $Y = 446.4$. Lowering $t$ from 0.2 to 0.1 reduces output by 34.3.
>
> The derivative at $t = 0.2$ is $250\cdot 0.4/0.52^2 = 369.8$ per unit of $t$, which predicts a fall of about $37.0$ for $\Delta t = -0.1$. The exact fall is smaller in size (34.3) because $Y(t)$ is convex.
>
> Check at $t = 0.2$: $G = T = 0.2\cdot 480.8 = 96.2$; $C = 100 + 0.6(384.6) = 330.8$; $I = 60 + 48.1 - 20 = 88.1$; $IM = 0.3\cdot 480.8 - 10 = 134.2$; $X = 100$. Sum: $96.2 + 330.8 + 88.1 + 100 - 134.2 = 480.8$.

### The goods market in terms of the real exchange rate

The linear model above treats exports and imports as functions of income only. The exchange rate enters through $\varepsilon$. An Exam 2 question works with a simple economy that makes the role of $\varepsilon$ explicit. Consumption is $C = c_0 + c_1 Y$, investment is $I = c_2 Y$ and imports are a fraction $m$ of home income, measured in units of home goods. Foreign households spend a fraction $m$ of *their* income $\tilde Y$ on our goods. A unit of foreign goods buys $1/\varepsilon$ units of home goods, so exports in home goods are $m\tilde Y/\varepsilon$:

$$
NX(Y, \tilde Y, \varepsilon) = \frac{m\,\tilde Y}{\varepsilon} - mY .
$$

Net exports fall when $\varepsilon$ rises, so the Marshall-Lerner condition holds in this economy by construction. Substituting into $Y = C + I + G + NX$ and collecting terms:

$$
Y = c_0 + c_1 Y + c_2 Y + G + \frac{m\tilde Y}{\varepsilon} - mY
\quad\Longrightarrow\quad
Y = \frac{1}{\beta}\Big( c_0 + G + \frac{m\tilde Y}{\varepsilon} \Big), \qquad \beta = 1 - c_1 - c_2 + m .
$$

The exam assumes $1 + m > c_1 + c_2 > m$, which makes $\beta$ positive and less than 1, so the multiplier $1/\beta$ is positive and greater than 1. Two policy tools can then offset a drop in confidence, $c_0 \to c_0^S < c_0$.

**Fiscal policy.** Output before the drop is $Y_0 = (c_0 + G + m\tilde Y/\varepsilon)/\beta$ and after the drop it is $Y_1 = (c_0^S + G + m\tilde Y/\varepsilon)/\beta$. Restoring $Y_0$ requires $\Delta G = c_0 - c_0^S = -\Delta c_0 > 0$: the government must replace the lost autonomous spending one for one.

**Exchange rate policy.** A real devaluation, a fall in $\varepsilon$ to $\varepsilon^S$, raises exports. The new $\varepsilon^S$ solves $\big(c_0^S + G + m\tilde Y/\varepsilon^S\big)/\beta = Y_0$, so $\varepsilon^S < \varepsilon$.

**Both targets at once.** Suppose the government wants output back at $Y_0$ *and* net exports to stay at the value $NX_1$ they took after the drop, which is *higher* than $NX_0$ because the fall in $Y$ reduced imports. Two targets need two instruments. Net exports pin down the exchange rate: $m\tilde Y/\varepsilon^S - mY_0 = NX_1$. Since $NX_1 > NX_0$, the condition gives $m\tilde Y/\varepsilon^S = NX_1 + mY_0 > NX_0 + mY_0 = m\tilde Y/\varepsilon$: exports must rise, so a real devaluation is needed, $\varepsilon^S < \varepsilon$. But this $\varepsilon^S$ is generally *not* the one that restores $Y_0$ on its own, so government spending must adjust as well. Derive it. From the net export condition,

$$
\frac{m\tilde Y}{\varepsilon^S} = \frac{m\tilde Y}{\varepsilon} + m\,(Y_0 - Y_1) ,
$$

because $NX_1 = m\tilde Y/\varepsilon - mY_1$. Insert this into the output condition $\beta Y_0 = c_0^S + G^S + m\tilde Y/\varepsilon^S$ and subtract the original equilibrium $\beta Y_0 = c_0 + G + m\tilde Y/\varepsilon$:

$$
0 = (c_0^S - c_0) + (G^S - G) + m\,(Y_0 - Y_1)
\quad\Longrightarrow\quad
G^S - G = (c_0 - c_0^S) - m\,(Y_0 - Y_1) .
$$

Since $Y_0 - Y_1 = (c_0 - c_0^S)/\beta$, we get

$$
G^S - G = (c_0 - c_0^S)\Big(1 - \frac{m}{\beta}\Big) = \frac{1 - c_1 - c_2}{1 - c_1 - c_2 + m}\,(c_0 - c_0^S) .
$$

The sign needs one more assumption. The denominator $\beta$ is positive by the exam's assumption, but the numerator $1 - c_1 - c_2$ is positive only if $c_1 + c_2 < 1$, which the condition $1 + m > c_1 + c_2 > m$ does *not* guarantee (for example, $c_1 + c_2 = 1.05$ with $m = 0.2$ satisfies it). The exam's conclusion $G^S > G$ therefore uses the extra, and natural, assumption $c_1 + c_2 < 1$: income raises domestic spending by less than one for one. Under it, the combined policy is a real devaluation *and* an increase in government spending, but a smaller spending increase than under fiscal policy alone, because the devaluation shares the burden. (If instead $c_1 + c_2 > 1$, the devaluation that hits the net-export target overshoots the output target, and $G$ must be *cut*.)

> **Worked example 13.3: a confidence shock and three policies**
>
> Let $c_0 = 100$, $c_1 = 0.6$, $c_2 = 0.1$, $m = 0.2$, $G = 150$, $\tilde Y = 800$, $\varepsilon = 1$. Then $\beta = 1 - 0.6 - 0.1 + 0.2 = 0.5$ and the conditions $1.2 > 0.7 > 0.2$ hold. Output is $Y_0 = (100 + 150 + 160)/0.5 = 820$ and $NX_0 = 160 - 164 = -4$.
>
> Confidence falls, $c_0^S = 70$: $Y_1 = (70 + 150 + 160)/0.5 = 760$, a drop of 60 $= 30/0.5$. Net exports rise to $NX_1 = 160 - 0.2\cdot 760 = 8$.
>
> Fiscal policy alone: $\Delta G = 30$ restores $Y = 820$, and then $NX = 160 - 164 = -4$ again.
>
> Devaluation alone: $\big(70 + 150 + 160/\varepsilon^S\big)/0.5 = 820$ gives $160/\varepsilon^S = 190$, so $\varepsilon^S = 0.842$, a real devaluation of about 16 per cent.
>
> Both targets: the net export condition $160/\varepsilon^S - 164 = 8$ gives $\varepsilon^S = 160/172 = 0.930$. Then $(70 + G^S + 172)/0.5 = 820$ gives $G^S = 168$, so $G^S - G = 18$. The formula gives $\frac{0.3}{0.5}\cdot 30 = 18$. As claimed, $18 < 30$.

### Two countries that depend on each other

Section 13.2 treated foreign output $\tilde Y$ as given. For a large economy it is not, because home imports are foreign exports. Suppose the foreign country has the same behavioural equations, $\tilde C = c_0 + c_1\tilde Y$, $\tilde I = c_2\tilde Y$, and foreign government spending $\tilde G$. The trade flows of the two countries must be consistent (each country's imports are the other's exports; this does *not* require trade to be balanced): home exports $m\tilde Y/\varepsilon$ (in home goods) equal foreign imports, and home imports $mY$ (in home goods) equal foreign exports, which are $m\varepsilon Y$ in foreign goods. The foreign goods market gives

$$
\tilde Y = \frac{1}{\beta}\big( c_0 + \tilde G + m\,\varepsilon\,Y \big) .
$$

Substitute this into the home equation $Y = (c_0 + G + m\tilde Y/\varepsilon)/\beta$. The $\varepsilon$ in $m\varepsilon Y$ cancels the one in $m\tilde Y/\varepsilon$:

$$
\beta Y = c_0 + G + \frac{m}{\varepsilon\beta}\big( c_0 + \tilde G \big) + \frac{m^2}{\beta}\,Y ,
$$

so that

$$
Y = \frac{c_0 + G + \dfrac{m}{\varepsilon\,\beta}\,(c_0 + \tilde G)}{\beta - m^2/\beta} .
$$

The term $m^2/\beta$ is the *echo*: home output raises foreign imports of home goods, raising home output again. The solution makes sense only if the denominator is positive, $\beta - m^2/\beta > 0$, that is $\beta > m$, which is again the assumption $c_1 + c_2 < 1$ (it holds in all the numerical examples below). The same algebra gives foreign output, $\tilde Y = \big(c_0 + \tilde G + m\varepsilon (c_0 + G)/\beta\big)/(\beta - m^2/\beta)$, which is *increasing* in $\varepsilon$. A real devaluation by the home country (a fall in $\varepsilon$) therefore raises $Y$ and lowers $\tilde Y$. Course Exam 2 asks whether a real devaluation can make both countries better off; the answer is no.

> **Worked example 13.4: a devaluation that helps one country only**
>
> Use $c_0 = 100$, $c_1 = 0.6$, $c_2 = 0.1$, $m = 0.2$, $G = \tilde G = 150$, so $\beta = 0.5$ and $\beta - m^2/\beta = 0.5 - 0.08 = 0.42$. At $\varepsilon = 1$ the economies are symmetric: $Y = \tilde Y = (250 + 0.2\cdot 250/0.5)/0.42 = 350/0.42 = 833.3$.
>
> At $\varepsilon = 0.9$: $Y = (250 + 0.2\cdot 250/(0.9\cdot 0.5))/0.42 = 361.1/0.42 = 859.8$, and $\tilde Y = (250 + 0.2\cdot 0.9\cdot 250/0.5)/0.42 = 340/0.42 = 809.5$. Home output rises by 26.5 and foreign output falls by 23.8. The devaluation shifts demand from foreign to home goods. Economists call this a *beggar-thy-neighbour* policy.

## 13.3 Adding money and the exchange rate: IS-LM-UIP

### The three equations

The goods market of Section 13.2 held the interest rate fixed. In reality the interest rate is determined in the money market, and the exchange rate depends on it. The course's open-economy model has three equations:

$$
\begin{aligned}
\textbf{IS:}\quad & Y = C(Y - T) + I(Y, i) + G + NX(Y, Y^\ast, E) ,\\
\textbf{LM:}\quad & \frac{M}{P} = Y\,L(i) ,\\
\textbf{UIP:}\quad & 1 + i = (1 + i^\ast)\,\frac{E}{E^e} \quad\Longleftrightarrow\quad i \approx i^\ast - \frac{E^e - E}{E} .
\end{aligned}
$$

The symbols are those of Chapters 8 and 12. $Y$ is output, $T$ taxes, $i$ the nominal interest rate, $G$ government spending, $M$ the nominal money supply and $P$ the price level (fixed in the short run). $E^e$ is the exchange rate investors expect, and $i^\ast$ is the foreign interest rate. In the short run $P = P^\ast = 1$, so the real exchange rate $\varepsilon$ equals $E$ and net exports can be written as a function of $E$ directly. The exam question on flexible exchange rates says that all relationships are "as discussed in class", with initially $E^e = E$.

There are three unknowns, $Y$, $i$ and $E$, and three equations. How the system is closed depends on the regime:

- **Floating exchange rate:** the central bank sets $M$, and $E$ moves freely. All three equations are active.
- **Fixed exchange rate** (a peg): the central bank commits to a value of $E$, which investors believe, so $E = E^e$ and UIP becomes $i = i^\ast$. The central bank gives up the freedom to set $M$: it adjusts $M$ by whatever is needed to hold $E$.

### Two channels from the interest rate to output

Combine UIP and IS. UIP solved for the exchange rate gives

$$
E = E^e\,\frac{1 + i}{1 + i^\ast} ,
$$

which is **increasing in $i$**: a higher home interest rate makes home bonds attractive, funds flow in, and the home currency appreciates today. Insert this into net exports. The interest rate now reduces demand through two channels: directly, by lowering investment, and indirectly, by raising $E$ and therefore lowering net exports (when Marshall-Lerner holds). This is why the open-economy IS curve has a different slope.

> **Proposition 13.1 (the IS curve is flatter under a floating rate)**
>
> Consider the linear model with $C = c_0 + c_1(Y - T)$, $I = b_0 + b_1 Y - b_2 i$, $NX = n_0 - n_1 Y + n_2 Y^\ast - n_3 E$, and let $b_2 > 0$, $n_3 > 0$ (the Marshall-Lerner case), $E = a(1 + i)$ with $a = E^e/(1 + i^\ast)$. Define $s = 1 - c_1 - b_1 + n_1$. Then the IS curve in the $(Y, i)$ plane has slope $di/dY = -s/(b_2 + n_3 a)$, whereas with $E$ held fixed the slope is $-s/b_2$. The floating-rate IS curve is flatter: its slope has smaller absolute value, by the factor $b_2/(b_2 + n_3 a) < 1$.

**Proof.** Substitute the behavioural equations into $Y = C + I + G + NX$ and collect the $Y$ terms on the left:

$$
(1 - c_1 - b_1 + n_1)\,Y = c_0 - c_1 T + b_0 + G + n_0 + n_2 Y^\ast - b_2 i - n_3 E .
$$

Call the sum of constants $A$ so that the left side is $sY$ and the right side is $A - b_2 i - n_3 E$. With $E$ fixed, $sY = A - n_3 E - b_2 i$, giving $di/dY = -s/b_2$. With $E = a(1 + i)$ we get $sY = A - n_3 a - (b_2 + n_3 a)\,i$, giving $di/dY = -s/(b_2 + n_3 a)$. Since $n_3 a > 0$, the denominator is larger. ∎

The exam solution derives the same conclusion by differentiating implicitly and treating the effect of output on net exports ($NX_Y$) as second order, which is why it states the result against the closed economy. Our proposition keeps $n_1$ in $s$, so it compares the floating IS with the *fixed-rate* IS of the same economy.

> **Worked example 13.5: the baseline economy of this chapter**
>
> From now on we use one numerical economy. The short run has $P = P^\ast = 1$. Behaviour: consumption $C = 100 + 0.6\,(Y - T)$ with $T = 100$; investment $I = 100 + 0.1\,Y - 1000\,i$; net exports $NX = 100 - 0.1\,Y + 0.2\,Y^\ast - 200\,E$ with $Y^\ast = 1000$; government spending $G = 200$.
>
> Money demand is $M/P = 0.2\,Y - 400\,i$ and the foreign interest rate is $i^\ast = 0.05$ (that is, 5 per cent, so $i$ is written as a decimal). Investors expect $E^e = 1$. Collecting terms in the IS equation, $0.4\,Y = 640 - 1000\,i - 200\,E$.
>
> Suppose the central bank has chosen $M = 175$. Try $i = 0.05$: UIP gives $E = E^e(1 + i)/(1 + i^\ast) = 1$. The IS equation gives $0.4\,Y = 640 - 50 - 200 = 390$, so $Y = 975$. The LM equation: $0.2\cdot 975 - 400\cdot 0.05 = 195 - 20 = 175 = M$. All three hold, so this is the baseline equilibrium: $Y = 975$, $i = 5\%$, $E = 1$.
>
> Components: $C = 100 + 0.6\cdot 875 = 625$, $I = 100 + 97.5 - 50 = 147.5$, $NX = 100 - 97.5 + 200 - 200 = 2.5$. Total with $G$: $625 + 147.5 + 200 + 2.5 = 975$.
>
> The two IS curves: with $E = 1$ fixed, $0.4Y = 440 - 1000 i$, i.e. $Y = 1100 - 2500\,i$ (slope $di/dY = -0.0004$). With floating, $E = (1 + i)/1.05$ and $0.4\,Y = 640 - 200/1.05 - (1000 + 200/1.05)\,i$, i.e. $Y = 1123.8 - 2976.2\,i$ (slope $-0.000336$). Both pass through the baseline point $(975,\ 5\%)$, and the second is flatter, as Proposition 13.1 states.

## 13.4 Policy with a floating exchange rate

Under a float, the central bank chooses $M$ and lets $E$ and $Y$ adjust. The graphs for this regime have three panels in the course: IS-LM in the $(Y, i)$ plane, the UIP curve in the $(i, E)$ plane, and the relation between $E$ and net exports that feeds back into the IS. The figure below shows a fiscal expansion in the baseline economy. Read it from the left panel to the right.

<!-- visual:f13-2 -->

### Fiscal expansion

An increase in $G$ with $T$ unchanged shifts the IS to the right. The LM does not move. Output and the interest rate rise along the LM curve. The higher $i$ moves the economy up the UIP curve to a higher $E$: the currency appreciates. The appreciation cuts net exports, which pulls the IS back to the left, but never all the way: the final IS is still to the right of the original. This is the argument in the Fall 2013 exam solution: output rises, the interest rate rises, the exchange rate appreciates, consumption goes up, net exports go down, and investment is ambiguous (output pushes it up, the interest rate pushes it down).

> **Worked example 13.6: $G$ rises from 200 to 250 under a float**
>
> Solve $0.4Y = 640 + 50 - 1000\,i - 200\,E$ with $E = (1 + i)/1.05$ and $i = (0.2Y - 175)/400$ (LM with $M = 175$). The solution is $Y = 1025.24$, $i = 7.51\%$, $E = 1.0239$.
>
> Changes from baseline: $\Delta Y = +50.24$, an appreciation of 2.4 per cent. $C = 100 + 0.6\cdot 925.24 = 655.14$ ($\Delta C = +30.14$); $I = 100 + 102.52 - 75.12 = 127.40$ ($\Delta I = -20.10$, investment falls here); $NX = 300 - 102.52 - 204.78 = -7.31$ ($\Delta NX = -9.81$). Check that the changes add up to $\Delta Y$: $30.14 - 20.10 + 50 - 9.81 = 50.23$, which is 50.24 up to rounding.
>
> The government spent 50 more and output rose by only 50.24: the multiplier is about 1.0. With $E$ fixed at 1 and $M$ free to adjust, the multiplier would be 2.5 (Section 13.5). Floating rates turn the exchange rate into a stabiliser that works *against* fiscal policy.

The multiplier can be derived in general. From the IS equation with $E = a(1 + i)$, $sY = A - n_3 a - (b_2 + n_3 a)\,i$ (Proposition 13.1). With a linear LM, $M/P = lY - h\,i$, we have $i = (lY - M/P)/h$. Substituting:

$$
\Big( s + \frac{l\,(b_2 + n_3 a)}{h} \Big) Y = A - n_3 a + \frac{b_2 + n_3 a}{h}\,\frac{M}{P} .
$$

Hence under a float

$$
\frac{\partial Y}{\partial G} = \frac{1}{s + l\,(b_2 + n_3 a)/h}, \qquad \frac{\partial Y}{\partial (M/P)} = \frac{(b_2 + n_3 a)/h}{s + l\,(b_2 + n_3 a)/h} .
$$

For the baseline, $s = 0.4$, $l = 0.2$, $h = 400$, $b_2 + n_3 a = 1000 + 200/1.05 = 1190.48$, so the fiscal multiplier is $1/(0.4 + 0.5952) = 1.0048$ and the monetary multiplier is $2.976/0.9952 = 2.99$. The crowding-out term $l(b_2 + n_3 a)/h$ contains $n_3 a$, which is the extra crowding out through net exports.

### Monetary expansion

Increasing $M$ shifts the LM to the right and lowers the interest rate. Through UIP, the lower $i$ means a lower $E$: the currency depreciates. Investment rises, and the depreciation raises net exports (Marshall-Lerner). Both channels raise demand, so monetary policy is more powerful than in the same economy with the exchange rate held fixed and capital controls in place (the multiplier below is 2.99 against 2.78).

> **Worked example 13.7: $M$ rises from 175 to 195**
>
> The solution is $Y = 1034.81$, $i = 2.99\%$ and $E = 0.9809$. Output rises by 59.81, close to the formula $20\cdot 2.99 = 59.8$. The currency depreciates by 1.9 per cent, close to the interest differential of $2.99 - 5 = -2.01$ percentage points. Exactly, UIP says $E/E^e = (1 + i)/(1 + i^\ast) = 1.0299/1.05 = 0.9809$; the differential is only the first-order approximation.
>
> $I = 100 + 103.48 - 29.90 = 173.58$, up by 26.1. $NX = 300 - 103.48 - 196.17 = 0.35$, down by 2.15. The depreciation adds $200\cdot 0.0191 = 3.8$ to net exports, but higher income raises imports by $0.1\cdot 59.81 = 6.0$. Net exports can therefore *fall* after a depreciation that comes with a demand boom. Chapter 12 gives the reason: $NX$ depends on income as well as on the exchange rate.

### Shocks from abroad

Question 2 of the Fall 2013 exam asks what happens to a floating economy when foreign output falls. Lower $Y^\ast$ cuts exports and shifts the IS to the left. The interest rate falls, which moves the economy down the UIP curve to a *depreciation*, which in turn partly offsets the original shift through net exports. The final result: output, the interest rate and the exchange rate all fall, but output falls less than under a peg (Section 13.5). In the baseline economy a drop in $Y^\ast$ from 1000 to 900 gives $Y = 954.90$ ($-20.10$), $i = 4.0\%$ and $E = 0.9904$.

The exam adds a nuance: no policy can lower the interest rate while leaving output and net exports unchanged. Net exports depend on $Y$, $Y^\ast$ and $E$, and they are strictly decreasing in $E$. If $Y$ and $NX$ are unchanged for a given $Y^\ast$, then $E$ must be the same, and by UIP (with $E^e$ and $i^\ast$ given) the interest rate must be the same.

Here is an interactive laboratory for the three regimes in the baseline economy.

<!-- visual:i13-1 -->

### Assumptions and limits

The floating-rate analysis assumes perfect capital mobility, prices fixed in the short run, a given expected exchange rate $E^e$ and the Marshall-Lerner condition. If the J-curve of Chapter 12 holds in the very short run, depreciation first *worsens* the trade balance, and the net export channel runs the other way for a time.

## 13.5 Fixed exchange rates and the loss of monetary autonomy

### What a peg commits the central bank to

Under a fixed exchange rate the central bank announces a value $\bar E$ and stands ready to buy or sell home currency for foreign currency at that price. If investors believe the announcement, they expect $E^e = \bar E$, and with $E = E^e$ the UIP condition says $1 + i = 1 + i^\ast$, so

$$
i = i^\ast .
$$

The domestic interest rate is no longer a choice. It is the foreign interest rate. The LM equation $M/P = Y\,L(i)$ then has $i$ and $Y$ determined elsewhere, and it simply tells us how much money the economy demands: $M = P\,Y\,L(i^\ast)$. **The money supply becomes endogenous.** The central bank has to supply whatever amount of money is demanded at that income and that interest rate, because that is the only way to keep $E$ where it is.

Why? Suppose the central bank tried to raise $M$ above what the public wants to hold. The excess money would be spent on bonds, pushing $i$ below $i^\ast$. Investors would sell home bonds, convert the proceeds into foreign currency and buy foreign bonds. Selling home currency pushes $E$ down, so to keep $E$ at $\bar E$ the central bank must buy home currency with its foreign-currency reserves. That *reduces* the money supply, one for one, until the original $M$ is restored. The attempt to expand money merely drained reserves. Problem Set 4 states the conclusion as a yes/no question, and the answer is no: with perfect capital mobility and a credible peg, monetary policy is ineffective, because the domestic interest rate "will be determined by the UIP equation".

### The multipliers

With $E$ and $i$ both fixed, the IS equation has no remaining interest-rate or exchange-rate channels:

$$
s\,Y = A - b_2 i^\ast - n_3 \bar E , \qquad\text{so}\qquad \frac{\partial Y}{\partial G} = \frac{1}{s}, \quad \frac{\partial Y}{\partial Y^\ast} = \frac{n_2}{s}, \quad \frac{\partial Y}{\partial M} = 0 .
$$

Fiscal policy is *more* effective than under a float, because it does not crowd out investment through a rise in $i$ and does not crowd out net exports through an appreciation. In the baseline economy $s = 0.4$, so the multiplier is $2.5$ against $1.005$ under a float.

> **Worked example 13.8: the same shocks under a peg**
>
> Peg $\bar E = 1$, $i = i^\ast = 5\%$, baseline $M = 175$.
>
> Fiscal expansion, $G$ from 200 to 250: $0.4\,Y = 690 - 50 - 200 = 440$, so $Y = 1100$, a rise of 125 (multiplier 2.5). The money market must now supply $M = 0.2\cdot 1100 - 400\cdot 0.05 = 200$: the central bank lets $M$ rise by 25 as it buys foreign currency to resist appreciation pressure.
>
> Monetary expansion attempted: the central bank tries $M = 195$. Output cannot move (nothing in the IS has changed), so the extra 20 of money drains out through reserve sales and $M$ returns to 175. Reserves fall by 20.
>
> Foreign recession, $Y^\ast$ from 1000 to 900: net exports fall by $0.2\cdot 100 = 20$, so $0.4\,Y = 640 - 20 - 50 - 200 = 370$ and $Y = 925$, a fall of 50. The central bank has to *contract* the money supply to $M = 0.2\cdot 925 - 20 = 165$ to prevent a depreciation.

The table collects the results for the three experiments in the baseline economy (changes from the baseline equilibrium $Y = 975$).

| Shock | Floating rate: $\Delta Y$ | Pegged rate: $\Delta Y$ |
|---|---|---|
| $G$ up by 50 | $+50.2$ | $+125.0$ |
| $M$ up by 20 | $+59.8$ | $0$ (reserves fall by 20) |
| $Y^\ast$ down by 100 | $-20.1$ | $-50.0$ |

The last row is the answer to the exam question on a decrease in foreign output. Under a peg the central bank has to tighten to keep the interest rate unchanged, and the exchange rate cannot depreciate to soften the blow, so the fall in output is larger. The Exam 2 multiple-choice question about fiscal consolidation says the same thing: contraction is larger under a fixed rate than under a flexible one, because under a float the exchange rate depreciates and offsets part of it.

<!-- visual:f13-3 -->

> **Key idea: what a peg changes**
>
> With perfect capital mobility and a credible peg, $i = i^\ast$ and the money supply is endogenous. Monetary policy is lost, fiscal policy is strengthened, and external shocks hit output with their full multiplier. The central bank's foreign reserves are the shock absorber.

## 13.6 The trilemma

### Three goals, only two at once

A government would like all of the following:

1. an independent monetary policy, so that it can set $i$ according to domestic conditions;
2. free movement of capital across its borders (perfect capital mobility);
3. a fixed exchange rate, for stable trade prices and an anchor against inflation.

The **trilemma** (or "impossible trinity") says that these cannot be had together. The argument is the algebra of the last sections in one line. If capital is perfectly mobile, UIP holds: $1 + i = (1 + i^\ast)E/E^e$. If the exchange rate is fixed and credible, $E = E^e$, so $i = i^\ast$. Then the interest rate is set abroad, and the central bank cannot use it. Problem Set 4, Question 4, puts it in four steps.

> **Proposition 13.2 (the trilemma)**
>
> Under UIP and a credible peg, $i = i^\ast$ for every value of the money supply, so monetary policy cannot affect the interest rate, output, or the exchange rate. Hence at most two of the three goals can hold together. To recover monetary effectiveness, a government must give up either capital mobility (so that UIP fails) or the peg (so that $E$ can move with $i$); a government that keeps both has, by the first sentence, given up the independence of monetary policy.

The four parts of the problem set, restated with answers:

1. *Perfect capital mobility and a trusted peg: is monetary policy effective?* No. UIP pins down $i$.
2. *The government controls who can buy and sell foreign currency. Does UIP hold, and can money supply affect the domestic interest rate?* UIP need not hold. If $i$ is lowered, investors cannot buy foreign bonds because they cannot obtain foreign currency, so the interest rate can differ from $i^\ast$. This is imperfect capital mobility, and the central bank can move $i$ by changing $M$ even with a fixed $E$.
3. *Without a peg, does money supply affect the interest rate?* Yes. UIP still holds, but now $E$ can adjust to the change in $i$ (the solutions say "one for one"; precisely, $E/E^e = (1 + i)/(1 + i^\ast)$, so $E$ moves by about the same percentage as $i$ moves in percentage points), so there is no pressure on reserves.
4. *Can a country have an effective monetary policy, perfect capital mobility and a fixed rate?* No.

> **Worked example 13.9: monetary policy behind capital controls**
>
> Keep the peg $E = 1$ but suppose capital controls make UIP fail, so $i$ is free. The IS with $E = 1$ is $0.4\,Y = 440 - 1000\,i$, that is $Y = 1100 - 2500\,i$. The LM is $i = (0.2\,Y - M)/400$. With $M = 175$ the solution is $Y = 975$, $i = 5\%$. Raise $M$ to 195: substituting, $400\,i = 0.2(1100 - 2500\,i) - 195 = 25 - 500\,i$, so $900\,i = 25$ and $i = 2.78\%$, $Y = 1030.56$. Output rises by $55.56$, a multiplier of 2.78 on money. This is the result in part 2: the controls let monetary policy work.
>
> But now $i = 2.78\% < i^\ast = 5\%$. Without controls, investors would rush to convert home bonds into foreign ones, and the reserves would drain. Controls are what keeps $E$ at 1. The cost is the one the course names under the trilemma: the free flow of capital is gone.

The figure arranges the three goals at the corners of a triangle. Each regime occupies an edge, which is a pair of goals, and the missing goal sits on the opposite corner.

<!-- visual:f13-4 -->

Beyond the course: a currency board such as Hong Kong's takes the side "fixed rate and open capital, no monetary independence", the United States and Japan float with open capital and use monetary policy, and China has historically managed its rate tightly while controlling capital flows. The assignment of countries to sides is an illustration written for this chapter, not part of the course materials.

## 13.7 Devaluation, speculative attacks and currency unions

### Devaluing a peg

A **devaluation** is a decision to reset the peg at a lower value of $E$. With $P$ and $P^\ast$ fixed in the short run, a lower $E$ is also a lower $\varepsilon$: a real devaluation. Net exports rise by $n_3\,|\Delta E|$ at given income, and the multiplier amplifies this. If investors expect no further change after the devaluation, $E^e$ equals the new peg and UIP gives $i = i^\ast$ again. The interest rate is unchanged, as in the exam question on a devaluation whose answer is "unchanged"; only the IS moves. The LM adjusts passively, because the central bank must supply more money to match higher income.

> **Worked example 13.10: a 10 per cent devaluation**
>
> Move the peg from $\bar E = 1$ to $0.9$ in the baseline economy. With $G = 200$ the IS constant is 640, so $0.4\,Y = 640 - 1000\cdot 0.05 - 200\cdot 0.9 = 640 - 50 - 180 = 410$ and $Y = 1025$. Output rises by 50 $= 2.5 \times 200 \times 0.1$. The money supply must rise to $0.2\cdot 1025 - 20 = 185$, up by 10. Net exports are $300 - 102.5 - 180 = 17.5$, up by 15: the direct effect $+20$ is partly undone by $-5$ from extra imports.

### Expectations of a devaluation: the currency attack

Suppose the peg is $\bar E$ but investors begin to expect a devaluation, so $E^e < \bar E$. UIP no longer gives $i = i^\ast$. It gives

$$
1 + i = (1 + i^\ast)\,\frac{\bar E}{E^e} > 1 + i^\ast ,
$$

so home bonds must pay *more* than foreign bonds to compensate for the expected capital loss. If the government wants to keep the peg, it must raise $i$ to this level by shrinking the money supply, which moves the economy up along the IS and lowers output. The course describes this as the case of a currency attack. The alternative is to *meet* expectations by devaluing to $E^e$; then $i = i^\ast$ again and the IS shifts right, so output rises.

The same logic is behind a Spring 2014 exam question where the government fixes the exchange rate at the current floating rate. The medium-run interest rate after the earlier float was above $i^\ast$ (Section 13.10). If investors believe the peg, UIP requires $i = i^\ast$, so the central bank must push $i$ *down* by raising real money, and output ends up above its natural level. If instead the currency is expected to devalue by a lot, the rate UIP requires can exceed even the earlier medium-run rate, and the central bank would have to *reduce* the money supply, which lowers output.

> **Worked example 13.11: defend or devalue?**
>
> The peg is $\bar E = 1$ and investors expect $E^e = 0.95$. UIP requires $1 + i = 1.05/0.95 = 1.1053$, so $i = 10.53\%$.
>
> *Defend.* With $E = 1$ the IS is $0.4\,Y = 640 - 1000\cdot 0.1053 - 200 = 334.7$, so $Y = 836.8$, a fall of 138.2 from the baseline. The LM requires $M = 0.2\cdot 836.8 - 400\cdot 0.1053 = 125.3$, a cut of 49.7.
>
> *Devalue to the expected rate.* If the peg moves to $0.95$ and investors expect no more, $i = 5\%$ and $0.4\,Y = 640 - 50 - 190 = 400$, so $Y = 1000$, up 25, with $M = 0.2\cdot 1000 - 20 = 180$.
>
> Defending the peg costs 138 units of output; yielding to the market raises it by 25. That asymmetry is why a government that is not sure it can win may prefer to devalue at the first sign of pressure, and why investors who suspect this make attacks self-fulfilling. The interactive below lets you move the expected rate and watch the cost of defence.

<!-- visual:i13-2 -->

### Currency unions

In a **currency union** (the Fall 2013 exam question 6 uses a union with the economy's trading partners) $E$ and $E^e$ are fixed and equal. The country has no nominal exchange rate of its own, so it *cannot devalue*, and it has no independent monetary policy either. The question asks for a policy that reduces the trade deficit "with certainty". Only output can move, so the policy has to be a contractionary one. A fiscal contraction lowers $Y$; because the union fixes $i = i^\ast$, any tendency of $i$ to fall is met by outflows of money, so $M$ shrinks automatically. Imports fall with income and net exports rise.

> **Worked example 13.12: cutting a deficit inside a union**
>
> Baseline economy with $\bar E = 1$, $i = 5\%$. Cut $G$ by 40. The multiplier is $2.5$, so $\Delta Y = -100$. Consumption falls by $0.6\cdot 100 = 60$, investment by $0.1\cdot 100 = 10$, and net exports *rise* by $0.1\cdot 100 = 10$ because imports fall with income. Check: $-60 - 10 - 40 + 10 = -100$. The interest rate and exchange rate stay the same. The trade balance improves, but at the cost of an output loss of about 10 per cent ($100/975$). The only route to a lasting fix without recession would be a real depreciation, which in a union has to come through lower domestic prices relative to the partners (Section 13.10).

## 13.8 The exchange rate as a policy instrument

Exporters in many countries complain when the local currency appreciates and press their central banks for depreciation. Exam 3 (Fall 2011) asks three things about it. The retained text gives the questions but no solutions, so what follows is the author's own reasoning from the model.

**How can the central bank depreciate the currency?** Under a float, by lowering $i$: an expansion of $M$ shifts the LM, $i$ falls, and UIP then requires $E$ to fall (Worked example 13.7). Under a peg, by buying foreign assets with newly created home currency, which expands $M$ and, if the central bank lets it, resets the peg to a lower $\bar E$ (Worked example 13.10). The mechanism in each case is the central bank changing the relative supply of the two currencies.

**What effects follow for exports, the current account and output?** Exports rise, because foreign buyers pay less in their own currency for home goods. Imports become more expensive, which reduces them. If Marshall-Lerner holds and the J-curve has run its course, net exports improve and so does the current account. Output rises through the extra demand. A peg moved to $0.95$ adds $25$ to output and $7.5$ to net exports ($NX = 300 - 100 - 190 = 10$, against $2.5$). The caveat of Worked example 13.7 stays: when a depreciation comes with a floating-rate monetary expansion, higher income raises imports and may offset the price effect.

**Why not do it all the time?** The retained materials suggest several reasons. In the short run the J-curve can make the trade balance *worse* before it improves. In the medium run the price level adjusts and undoes the real depreciation (Section 13.10). Trading partners lose output (Worked example 13.4) and may retaliate with their own depreciations. Cheaper home currency also makes imported goods dearer, which feeds inflation. None of these says that depreciation never works, only that the gain is temporary, uncertain and partly at the expense of neighbours.

## 13.9 A peg as a disinflation policy; deficits under a peg

Many countries with high inflation fix their exchange rate. Fall 2011 Exam 3 asks why this is effective, why it is more common than simply halting money growth, and what happens if large deficits continue. Again the questions are retained but not the solutions, so the reasoning is ours.

**Why it lowers inflation.** Rewrite the real exchange rate $\varepsilon = EP/P^\ast$ in growth rates: $g_\varepsilon \approx g_E + \pi - \pi^\ast$, where $\pi$ is home inflation and $\pi^\ast$ foreign inflation (Chapter 12). If $\varepsilon$ is to stay constant while $E$ is fixed ($g_E = 0$), then $\pi = \pi^\ast$. A credible peg ties home inflation to foreign inflation. Prices of traded goods are anchored by the exchange rate, and expectations of inflation can be revised immediately.

**Why a peg rather than a money target.** A money growth target cannot be checked by the public every day, while an exchange rate is announced and observable. The relationship between money growth and prices also drifts in high inflation. A peg is a commitment that can be monitored, so it can be more believable. (This is an argument, not a theorem.)

**The cost.** Inflation rarely drops at once, so the real exchange rate appreciates. If $\pi = 40\%$, $\pi^\ast = 3\%$ and $E$ is frozen, then $\varepsilon$ rises by $1.40/1.03 - 1 = 35.9$ per cent in a year, hurting exports and widening the deficit. The peg then comes under pressure of the kind in Section 13.7.

**Deficits under a peg.** If the government's deficit is financed by money creation, $M$ rises, and as in Section 13.5 the excess money flows out as reserve sales. The peg lasts only while reserves last.

> **Worked example 13.13: how long do reserves last?**
>
> A central bank holds reserves of 60 and is made to monetise a deficit of 15 per year, with no change in money demand. The public converts the new money into foreign currency, so reserves fall by 15 per year: $60/15 = 4$ years. Investors who see this forecast the end of the peg earlier than year 4, and the attack of Section 13.7 can begin at once. The numbers are illustrative; the logic, not the figures, is the point.

## 13.10 The medium run: prices adjust

### Prices move the real exchange rate

In the short run $P$ is fixed, so $\varepsilon = EP/P^\ast$ moves only through $E$. In the medium run $P$ changes, wage setters revise expected prices ($P^e$) until $Y = Y_n$ (Chapter 10), and so $\varepsilon$ moves through both $E$ and $P$. Foreign price $P^\ast$ is exogenous, $P$ is endogenous in the medium run, and $E$ is endogenous because it depends on $i$ through UIP.

**Floating rate, fiscal expansion.** In the short run a rise in $G$ raises $Y$ above $Y_n$, so prices rise above expectations. Rising prices lower real money $M/P$ and shift the LM to the left; the real exchange rate also rises as $P$ rises. In the medium run $Y$ returns to $Y_n$. The medium-run real exchange rate is higher than in the short run, and the long-run effect is crowding out: government spending displaces investment and net exports.

> **Theorem 13.1 (medium run versus short run after a fiscal expansion under a float)**
>
> In the linear model with $E^e$ and $P^\ast = 1$ given, $n_3 > 0$, $b_2 > 0$ and $s = 1 - c_1 - b_1 + n_1 > 0$, suppose a rise in $G$ lifts short-run output above $Y_n$ and that the medium-run price level $P_M$ exceeds the initial price level $P_0 = 1$. Let $\varepsilon_S$ and $\varepsilon_M$ be the short-run and medium-run real exchange rates. Then $\varepsilon_M > \varepsilon_S$.

**Proof.** Suppose, for contradiction, that $\varepsilon_M \le \varepsilon_S$. Write the IS as $sY = A - b_2 i - n_3\varepsilon$ (with $P^\ast = 1$, $\varepsilon = EP$), for both equilibria with the same $A$ (including the new $G$). In the medium run $Y = Y_n$ and in the short run $Y = Y_S > Y_n$, so
$$
s\,Y_n = A - b_2 i_M - n_3 \varepsilon_M, \qquad s\,Y_S = A - b_2 i_S - n_3 \varepsilon_S .
$$
Subtracting the first equation from the second: $b_2 i_M + n_3\varepsilon_M - b_2 i_S - n_3\varepsilon_S = s\,(Y_S - Y_n) > 0$, positive because $s > 0$ and $Y_S > Y_n$. Rearranged, $b_2(i_M - i_S) = s\,(Y_S - Y_n) + n_3(\varepsilon_S - \varepsilon_M)$. If $\varepsilon_M \le \varepsilon_S$, the last term is $\ge 0$, so $b_2(i_M - i_S) > 0$ and, since $b_2 > 0$, $i_M > i_S$. By UIP, with the same $E^e$ and $i^\ast$ in both equilibria, $E_M = a(1 + i_M) > a(1 + i_S) = E_S$. In the short run the price level has not moved, $P_S = P_0 = 1$, while $P_M > 1$, so $\varepsilon_M = E_M P_M > E_S \cdot 1 = \varepsilon_S$. This contradicts $\varepsilon_M \le \varepsilon_S$. ∎

The argument is the one in the Spring 2014 Exam 3 solution (which states "price channel will always dominate"), made explicit. The upshot: the theorem does not sign the change in the *nominal* exchange rate between the short and the medium run (lower output lowers money demand, while higher prices lower real money, so $i$ and hence $E$ can move either way), but the *real* exchange rate is unambiguously higher in the medium run, so the term $-n_3\varepsilon$ pulls net exports down further than in the short run.

> **Worked example 13.14: the medium run after a fiscal expansion**
>
> In the baseline economy raise $G$ from 200 to 250, with $M = 175$ and $E^e = 1$ unchanged. The short run was $Y = 1025.24$, $E = 1.0239$ (Worked example 13.6), so $\varepsilon_S = 1.0239$. In the medium run $Y = Y_n = 975$ (the baseline, assumed natural). The IS gives $1000\,i + 200\,\varepsilon = 300$, UIP gives $E = (1 + i)/1.05$, and the LM gives $P = 175/(195 - 400\,i)$, with $\varepsilon = EP$. The solution is $i_M = 7.95\%$, $E_M = 1.0281$, $P_M = 1.0723$, so $\varepsilon_M = 1.1025$: larger than $\varepsilon_S = 1.0239$.
>
> Composition at $Y = 975$: $C = 625$ (unchanged), $I = 100 + 97.5 - 79.5 = 118.0$ (down 29.5), $NX = 300 - 97.5 - 220.5 = -18.0$ (down 20.5), and $G$ is up by 50. Net: $-29.5 - 20.5 + 50 = 0$. All of the fiscal expansion is crowded out in the medium run.

**Fixed rate.** If $E$ is fixed and output is below $Y_n$ (say after a foreign shock) while investors do not expect a devaluation, wage setters revise expectations downward, prices fall and the AS shifts down. The price level falls until output returns to $Y_n$. The real exchange rate $\varepsilon = \bar E P/P^\ast$ falls with $P$, so the economy achieves a real depreciation *without* a nominal devaluation, but through prolonged unemployment. Economists call this an internal devaluation.

### The open-economy AS-AD model with numbers

Exam 3 (Fall 2011) gives a complete numerical economy. Aggregate supply is $Y = 250 + 25P$. Demand components are $C = 156 + 0.6(Y - T) - 25P$, $G = 800$, $T = 10$, $I = 175 - 20i + 0.3Y$ and $NX = 100 - 0.1Y + 0.5/e$. Money market: $M^S = 100$ and $M^D = 200 - 20i + 0.2Y$. The exchange-rate line is $1/e = 350 - \beta\,i$ with $\beta = 20$. The exam defines $e$ as the price of foreign currency in home currency, so $1/e$ plays the role of our $E$.

One caution about signs. Under Chapter 12's convention, a higher $E$ lowers net exports, whereas here $NX$ *rises* with $1/e$, and $1/e$ *falls* when $i$ rises. The two signs offset each other in the end, because the model's reduced form is the same one as ours: a higher interest rate lowers net exports. We therefore work only with the reduced form $NX = 100 - 0.1\,Y + 0.5(350 - \beta\,i) = 275 - 0.1\,Y - 0.5\,\beta\,i$, and do not interpret the intermediate step.

**IS.** Substitute into $Y = C + I + G + NX$:
$$
Y = 156 + 0.6(Y - 10) - 25P + 175 - 20 i + 0.3Y + 800 + 275 - 0.1Y - 0.5\beta\, i .
$$
Constants: $156 - 6 + 175 + 800 + 275 = 1400$. Output terms: $0.6 + 0.3 - 0.1 = 0.8$, so $0.2\,Y = 1400 - 25P - (20 + 0.5\beta)\,i$. For $\beta = 20$ the interest coefficient is 30:
$$
\text{IS:}\quad 0.2\,Y = 1400 - 25P - 30\,i .
$$

**LM.** $100 = 200 - 20 i + 0.2 Y$ (money supply taken as the real balances in the exam), so $i = 5 + 0.01\,Y$.

**AD.** Substituting the LM into the IS: $0.2\,Y = 1400 - 25P - 30(5 + 0.01 Y)$, so $0.5\,Y = 1250 - 25P$, that is $Y = 2500 - 50\,P$.

**Equilibrium.** Set AS equal to AD: $250 + 25P = 2500 - 50P$, so $75P = 2250$, $P = 30$ and $Y = 1000$. Then $i = 15$, $1/e = 350 - 300 = 50$ and $NX = 100 - 100 + 25 = 25$. The components are $I = 175 - 300 + 300 = 175$ and $C = 156 + 0.6(990) - 750 = 0$. (Consumption comes out at zero; the exam's numbers are chosen for convenient algebra, not realism, so read this only as an arithmetic check: $0 + 175 + 800 + 25 = 1000$.)

**How does $\beta$ matter?** The exam asks whether fiscal policy gets more or less effective as $\beta$ rises, to be answered by reasoning. A larger $\beta$ means that the exchange rate responds more strongly to the interest rate, so each rise in $i$ takes more net exports with it. Write $k = 20 + 0.5\beta$ for the total interest sensitivity of demand. The AD multiplier of government spending is $1/(0.2 + 0.01\,k)$, decreasing in $k$. For $\beta = 20$, $k = 30$ and the multiplier is $2$; for $\beta = 40$, $k = 40$ and it is $1.67$. Fiscal policy is less effective as $\beta$ rises, because the crowding out through the exchange rate grows.

> **Worked example 13.15: a fiscal expansion in the Fall 2011 economy**
>
> Raise $G$ from 800 to 900. The constant in the IS becomes 1500, so $0.5\,Y = 1350 - 25P$, i.e. AD is $Y = 2700 - 50P$. With AS, $75P = 2450$, so $P = 32.67$ and $Y = 1066.7$. Output rises by 66.7, while AD shifted by 200 at a given price: the rise in $P$ takes back the rest (AS slopes upward). With $\beta = 40$: AD is $Y = 2000 - 41.67\,P$ for $G = 800$, giving $P = 26.25$, $Y = 906.25$; with $G = 900$: $P = 28.75$, $Y = 968.75$, a rise of only 62.5. Larger $\beta$, weaker fiscal policy, as argued.

## 13.11 Ricardian equivalence inside the Mundell–Fleming model

Question 3 of the Spring 2012 Exam 3 combines the model with the Ricardian-equivalence argument of Chapter 14. Consider a small open economy with a flexible exchange rate. The government cuts spending today, and we ask how the cut is financed.

1. **Myopic households, current taxes unchanged.** The cut shifts the IS to the left. Output falls, unemployment rises, and the interest rate and exchange rate fall (depreciation).
2. **The cut accompanied by an equal cut in current taxes.** Households' disposable income rises and consumption rises by $c_1$ times the tax cut, which is less than the spending cut when the marginal propensity to consume is below one. The IS still shifts left, but less. Output falls by less and the depreciation is smaller.
3. **Households with perfect credit access, and the cut financed by lower *future* taxes.** The answer is the same as in 2: Ricardian equivalence says that households react identically to present and future tax cuts with the same present value.
4. **No access to credit.** Households cannot borrow against future tax cuts, so the future cut raises consumption *less* than a current cut would, and the contraction is bigger.
5. **A cut in spending as a signal.** If households read today's cut as a signal of larger future cuts in spending and taxes, the present value of their taxes falls by more than the current spending cut. Consumption can rise enough to offset the cut, so AD can rise.

> **Worked example 13.16: the four cases in numbers**
>
> In the baseline economy with a float ($M = 175$), cut $G$ by 20. Interest rate for discounting: $r = 10\%$.
>
> Case 1 (taxes unchanged): $Y = 954.90$ (down 20.10), $i = 4.0\%$, $E = 0.9904$.
>
> Case 2 (current taxes also cut by 20): consumption rises by $0.6\cdot 20 = 12$. In the model this is $T = 80$. Then $Y = 966.96$ (down 8.04), $i = 4.6\%$, $E = 0.9962$. The contraction and the depreciation are both smaller.
>
> Case 3 (future taxes cut instead): the present value of a tax cut of 22 next year is $22/1.1 = 20$, the same as a cut of 20 today. If households can borrow, consumption rises by 12 either way, so the equilibrium is that of Case 2.
>
> Case 4 (no borrowing, same future cut): consumption does not move today, and the equilibrium equals Case 1.
>
> The rule that a household spends the fraction $c_1$ of a change in the present value of its taxes is a simplification of the model's consumption function, used for illustration.

## 13.12 Assumptions, edge cases and what the model leaves out

- **Perfect capital mobility.** UIP is an extreme case. In Problem Set 4, Question 4, parts 2 and 3 are cases where it fails or where its consequences differ. With partial mobility, policy has an intermediate effect.
- **Credibility.** The fixed-rate results assume $E^e = \bar E$. If investors doubt the peg, Section 13.7 shows how $i$ and $Y$ change.
- **Prices.** The short-run analysis fixes $P$ and $P^\ast$, and the medium-run analysis treats $E^e$ as given. Expectations of the exchange rate over the medium run are not modelled in the course exam solutions we have used.
- **Marshall-Lerner and the J-curve.** If the condition fails, every exchange-rate channel in this chapter reverses sign. The course assumes it holds.
- **Small country.** $i^\ast$, $Y^\ast$ and $P^\ast$ are exogenous. The two-country model of Section 13.2 shows that this fails for large economies.

## 13.13 Exercises

Unless stated otherwise, the "baseline economy" is the one of Worked example 13.5.

1. **(Concept and computation)** An economy has $c_1 = 0.7$ and $d_1 = 0.1$. Compute the multiplier of government spending when $m_1 = 0$, $m_1 = 0.1$ and $m_1 = 0.4$. By how much does output rise after a spending increase of 100 in each case? Explain in words why the multiplier falls as $m_1$ rises, using the distinction between domestic demand and demand for domestic goods.
2. **(Computation)** (Adapted from Problem Set 4.) In the model of Section 13.2 let $c_0 = 80$, $c_1 = 0.75$, $T = 80$, $d_0 = 40$, $d_1 = 0.05$, $d_2 = 3$, $m_1 = 0.25$, $m_2 = 1$, $x_1 = 0.3$, $r = 4$, $G = 150$ and $Y^\ast = 400$. Find equilibrium output, verify that the components add up, and find the effects of a rise in $Y^\ast$ by 50 and of a rise in $G$ by 20.
3. **(Computation)** (Adapted from Problem Set 4.) With the parameters of Exercise 2, let the government follow $G = T = tY$. Find $Y$ for $t = 0.25$ and $t = 0.20$, and compare the actual change with the prediction of the derivative at $t = 0.25$. Why does lowering $t$ lower output?
4. **(Computation)** (Adapted from Exam 2.) In the real-exchange-rate economy of Section 13.2 let $c_0 = 60$, $c_1 = 0.5$, $c_2 = 0.2$, $m = 0.3$, $G = 100$, $\tilde Y = 600$ and $\varepsilon = 1$. Confidence falls so that $c_0$ drops to $36$. (a) Find $Y_0$ and $Y_1$. (b) By how much must $G$ rise to restore $Y_0$? (c) What real exchange rate restores $Y_0$ with $G$ unchanged? (d) Find the pair $(\varepsilon^S, G^S)$ that restores $Y_0$ *and* keeps net exports at their post-shock level.
5. **(Proof)** (Adapted from Exam 2.) Show that in the economy of Exercise 4 the combined policy requires $G^S - G = \dfrac{1 - c_1 - c_2}{1 - c_1 - c_2 + m}\,(c_0 - c_0^S)$, and explain why this is smaller than the spending increase of Exercise 4(b).
6. **(Computation)** Two identical countries have $c_0 = 60$, $c_1 = 0.5$, $c_2 = 0.2$, $m = 0.3$ and $G = \tilde G = 100$. Find $Y$ and $\tilde Y$ at $\varepsilon = 1$ and at $\varepsilon = 0.8$. Does the devaluation raise world output?
7. **(Concept)** (Adapted from Problem Set 4.) For each country, say which corner of the trilemma it has given up and whether a rise in its money supply lowers its interest rate: (a) an economy with free capital flows and a credible peg; (b) an economy with a peg and strict capital controls; (c) an economy with free capital flows and a float; (d) a member of a currency union. Then explain in two sentences why no country can have effective monetary policy, perfect capital mobility and a fixed rate.
8. **(Computation)** In the baseline economy the government cuts $G$ from 200 to 170. Find the new $Y$, $i$ and $E$ under a float, and $Y$ and $M$ under a peg. Compare the two output losses.
9. **(Computation)** In the baseline economy the central bank cuts $M$ from 175 to 145. Find $Y$, $i$ and $E$ under a float. What happens under the peg?
10. **(Proof)** Derive the floating-rate government spending multiplier $1/(s + l(b_2 + n_3 a)/h)$ for the linear model of Section 13.4. Show that it is smaller than the fixed-rate multiplier $1/s$, compute it for the baseline economy, and say what happens when $h \to \infty$ (money demand infinitely interest-elastic).
11. **(Computation)** Foreign output rises from 1000 to 1150. Find the effect on $Y$ under a float (with $i$ and $E$) and under a peg (with the necessary change in $M$).
12. **(Application)** The government wants to raise output by 40 under a peg using only a devaluation. What new peg is needed? How much extra money must the central bank supply, and by how much do net exports change?
13. **(Application)** Under the peg $\bar E = 1$, investors expect $E^e = 0.90$. Find the interest rate UIP requires, and the output and money supply if the government defends the peg. Compare with devaluing to $0.90$.
14. **(Application)** (Adapted from Exam 3.) The economy is in a currency union with its partners ($\bar E = 1$, $i = 5\%$). The government wants to raise net exports by 20. Find the required change in $G$, and the changes in $C$, $I$ and $Y$. What does this say about the claim that a union member can reduce a trade deficit "with certainty"?
15. **(Application)** (Adapted from Exam 3.) In the baseline economy with a float, $G$ is cut by 25. Compare four cases: taxes unchanged; current taxes also cut by 25; a cut of 30 in taxes one year from now with $r = 20\%$, households free to borrow; the same future tax cut with households unable to borrow.
16. **(Computation)** In the Fall 2011 AS-AD economy of Section 13.10 let $\beta = 10$. Find the IS, the AD curve and the equilibrium. Then raise $G$ from 800 to 900 and find the change in equilibrium output. Compare with the changes for $\beta = 20$ and $\beta = 40$.
17. **(Proof)** In the baseline economy raise $G$ from 200 to 250 *under a peg*. (a) Show that the medium-run real exchange rate must rise by $\Delta G/n_3$. (b) Find $P_M$, the medium-run money supply and the medium-run net exports. (c) Compare with the floating-rate medium run of Worked example 13.14.
18. **(Application)** A country with inflation of 25 per cent a year, against foreign inflation of 2 per cent, fixes its exchange rate. (a) By how much does the real exchange rate rise in the first year if inflation does not fall? (b) And after three years? (c) The central bank has reserves of 90 and is forced to monetise a deficit of 12 a year. How long can the peg last on that basis, and why will it probably end sooner?

### Solutions

> **Solution 13.1**
>
> The multiplier is $1/(1 - c_1 - d_1 + m_1) = 1/(0.2 + m_1)$. For $m_1 = 0$ it is $5$, for $m_1 = 0.1$ it is $1/0.3 = 3.33$, for $m_1 = 0.4$ it is $1/0.6 = 1.67$. A spending increase of 100 raises output by 500, 333 and 167 respectively.
>
> Domestic demand $C + I + G$ rises by $c_1 + d_1 = 0.8$ for every extra unit of income, but a fraction $m_1$ of it is spent on foreign goods, so demand for *domestic* goods rises by only $0.8 - m_1$. Each round of the multiplier chain is smaller, so the total is smaller.

> **Solution 13.2**
>
> The autonomous term is $150 + 80 - 0.75\cdot 80 + 40 - 3\cdot 4 + 0.3\cdot 400 + 1\cdot 4 = 150 + 80 - 60 + 40 - 12 + 120 + 4 = 322$. The coefficient is $1 - 0.75 - 0.05 + 0.25 = 0.45$. So $Y = 322/0.45 = 715.56$.
>
> Components: $C = 80 + 0.75(635.56) = 556.67$; $I = 40 + 35.78 - 12 = 63.78$; $IM = 0.25\cdot 715.56 - 4 = 174.89$; $X = 120$. Sum: $556.67 + 63.78 + 150 + 120 - 174.89 = 715.56$.
>
> $\Delta Y = x_1\,\Delta Y^\ast/0.45 = 0.3\cdot 50/0.45 = 33.33$. $\Delta Y = \Delta G/0.45 = 44.44$.

> **Solution 13.3**
>
> $K = c_0 + d_0 - d_2 r + x_1 Y^\ast + m_2 r = 80 + 40 - 12 + 120 + 4 = 232$ and $D(t) = 1 + m_1 - c_1 - d_1 - t(1 - c_1) = 0.45 - 0.25\,t$. At $t = 0.25$: $D = 0.3875$ and $Y = 232/0.3875 = 598.71$. At $t = 0.20$: $D = 0.40$ and $Y = 580.00$. Output falls by 18.71.
>
> The derivative is $K(1 - c_1)/D^2 = 232\cdot 0.25/0.3875^2 = 386.26$, predicting a fall of $0.05\cdot 386.26 = 19.31$. The exact fall is smaller because $Y(t)$ is convex. Lowering $t$ lowers $G$ and $T$ one for one. The loss in public spending is $\Delta G$ while the gain in private spending is only $c_1\,\Delta T$, so total demand falls.

> **Solution 13.4**
>
> (a) $\beta = 1 - 0.5 - 0.2 + 0.3 = 0.6$. $Y_0 = (60 + 100 + 0.3\cdot 600)/0.6 = 340/0.6 = 566.67$. $Y_1 = (36 + 100 + 180)/0.6 = 526.67$.
>
> (b) $\Delta G = c_0 - c_0^S = 24$.
>
> (c) $(36 + 100 + 180/\varepsilon^S)/0.6 = 566.67$ gives $136 + 180/\varepsilon^S = 340$, so $\varepsilon^S = 180/204 = 15/17 = 0.882$, a real devaluation of 11.8 per cent.
>
> (d) Post-shock net exports: $NX_1 = 0.3\cdot 600 - 0.3\cdot 526.67 = 180 - 158 = 22$. Requiring $180/\varepsilon^S - 0.3\cdot 566.67 = 22$ gives $180/\varepsilon^S = 192$, so $\varepsilon^S = 0.9375$. Then $(36 + G^S + 192)/0.6 = 566.67$ gives $G^S = 340 - 228 = 112$, so $G^S - G = 12$.

> **Solution 13.5**
>
> From the net export target, $m\tilde Y/\varepsilon^S = m\tilde Y/\varepsilon + m(Y_0 - Y_1)$, because $NX_1 = m\tilde Y/\varepsilon - mY_1$ and the target is $m\tilde Y/\varepsilon^S - mY_0 = NX_1$. The output condition is $\beta Y_0 = c_0^S + G^S + m\tilde Y/\varepsilon^S$. The original equilibrium is $\beta Y_0 = c_0 + G + m\tilde Y/\varepsilon$. Subtract:
>
> $0 = (c_0^S - c_0) + (G^S - G) + m(Y_0 - Y_1)$, so $G^S - G = (c_0 - c_0^S) - m(Y_0 - Y_1)$.
>
> Since $Y_0 - Y_1 = (c_0 - c_0^S)/\beta$, we get $G^S - G = (c_0 - c_0^S)(1 - m/\beta) = (c_0 - c_0^S)(\beta - m)/\beta$, and $\beta - m = 1 - c_1 - c_2$. Numerically $0.3/0.6\cdot 24 = 12$, matching Exercise 4(d).
>
> The factor $(1 - c_1 - c_2)/\beta$ is below 1 whenever $m > 0$ (because $\beta = (1 - c_1 - c_2) + m$ and $\beta > 0$), so $G^S - G < c_0 - c_0^S$, the increase needed with fiscal policy alone. It is positive when $c_1 + c_2 < 1$, as here ($0.7 < 1$). The devaluation supplies the rest, through exports.

> **Solution 13.6**
>
> $\beta = 0.6$, $\beta - m^2/\beta = 0.6 - 0.09/0.6 = 0.45$. With $c_0 + G = c_0 + \tilde G = 160$:
>
> At $\varepsilon = 1$: $Y = (160 + 0.3\cdot 160/0.6)/0.45 = 240/0.45 = 533.33 = \tilde Y$.
>
> At $\varepsilon = 0.8$: $Y = (160 + 0.3\cdot 160/(0.8\cdot 0.6))/0.45 = 260/0.45 = 577.78$. $\tilde Y = (160 + 0.3\cdot 0.8\cdot 160/0.6)/0.45 = 224/0.45 = 497.78$.
>
> Home output rises by 44.4 and foreign output falls by 35.6. Whether "world output" rises depends on how the two outputs are added, because $Y$ is measured in home goods and $\tilde Y$ in foreign goods, and the devaluation changes their relative price. Adding the two numbers as they stand (that is, valuing both goods at the *initial* relative price $\varepsilon = 1$) gives a rise from 1066.7 to 1075.6. With $A = c_0 + G = c_0 + \tilde G$ and $D = \beta - m^2/\beta$, this sum is $Y + \tilde Y = A\big(2 + (m/\beta)(\varepsilon + 1/\varepsilon)\big)/D$, and $\varepsilon + 1/\varepsilon$ is smallest at $\varepsilon = 1$, so any move away from $\varepsilon = 1$ raises it. Valued in foreign goods at the *new* relative price, however, world output is $\varepsilon Y + \tilde Y = A(1 + \varepsilon)(1 + m/\beta)/D$, which falls from 1066.7 to $1.8 \cdot 240/0.45 = 960$; valued in home goods, $Y + \tilde Y/\varepsilon$ rises to 1200. There is no unit-free answer. The robust conclusion is the one the exam asks for: the devaluation raises home output and lowers foreign output, so its main effect is redistribution between the two countries, not a gain for both.

> **Solution 13.7**
>
> (a) Gives up monetary independence; the money supply is endogenous, so a rise in $M$ does not lower $i$. (b) Gives up free capital movements; UIP fails and a rise in $M$ lowers $i$. (c) Gives up the fixed rate; a rise in $M$ lowers $i$ and the currency depreciates. (d) Gives up both an own currency and monetary independence (the union's rate is $i^\ast$ as far as a member is concerned); a rise in a member's money supply does not lower its interest rate.
>
> With perfect capital mobility UIP gives $1 + i = (1 + i^\ast)E/E^e$. With a fixed, credible rate $E = E^e$, so $i = i^\ast$ for every value of $M$, and monetary policy has nothing left to act on.

> **Solution 13.8**
>
> Float: $0.4\,Y = 610 - 1000\,i - 200\,E$ with $E = (1 + i)/1.05$ and $i = (0.2Y - 175)/400$. The solution is $Y = 944.86$, $i = 3.49\%$, $E = 0.9856$: output falls by $30.14$, interest rate and exchange rate fall.
>
> Peg: $0.4\,Y = 610 - 50 - 200 = 360$, so $Y = 900$, a fall of 75 (multiplier 2.5). $M = 0.2\cdot 900 - 20 = 160$, a cut of 15.
>
> The peg makes the contraction two and a half times as large.

> **Solution 13.9**
>
> Float: $Y = 885.29$, $i = 8.01\%$, $E = 1.0287$. Output falls by 89.71, which is $30\times 2.99$. The currency appreciates by 2.9 per cent.
>
> Peg: nothing changes. A lower $M$ would raise $i$ above $i^\ast$, capital would flow in, and the central bank would have to buy foreign currency with newly created home currency to stop the appreciation, which expands $M$ back to 175. Reserves rise by 30.

> **Solution 13.10**
>
> Start from $sY = A - n_3 a - (b_2 + n_3 a)\,i$ and substitute $i = (lY - m)/h$ with $m = M/P$. Then $sY = A - n_3 a - \frac{b_2 + n_3 a}{h}(lY - m)$, so $\big(s + l(b_2 + n_3 a)/h\big)Y = A - n_3 a + (b_2 + n_3 a)m/h$. Since $G$ enters $A$ with coefficient 1, $\partial Y/\partial G = 1/(s + l(b_2 + n_3 a)/h)$.
>
> The added term $l(b_2 + n_3 a)/h$ is positive, so the denominator exceeds $s$ and the multiplier is below $1/s$.
>
> Baseline: $b_2 + n_3 a = 1000 + 200/1.05 = 1190.476$, so $l(b_2 + n_3 a)/h = 0.2\cdot 1190.476/400 = 0.5952$ and the multiplier is $1/0.9952 = 1.0048 = 210/209$.
>
> As $h \to \infty$ the added term tends to 0 and the multiplier tends to $1/s$: when money demand is infinitely elastic (a liquidity trap), the interest rate does not rise, so there is no crowding out and no appreciation, and a float behaves like a peg for fiscal policy.

> **Solution 13.11**
>
> Float: $Y = 1005.14$, up 30.14; $i = 6.51\%$, up; $E = 1.0144$, an appreciation of 1.4 per cent. Higher interest rates and appreciation cap the gain.
>
> Peg: net exports rise by $0.2\cdot 150 = 30$, so $0.4\,Y = 640 + 30 - 50 - 200 = 420$ and $Y = 1050$, up by 75. The central bank must supply $M = 0.2\cdot 1050 - 20 = 190$, up by 15, to hold the exchange rate.

> **Solution 13.12**
>
> Output responds with multiplier $2.5$ to a change in $n_3\bar E$, so $\Delta Y = 2.5\cdot 200\cdot(-\Delta\bar E) = 40$ gives $\Delta\bar E = -0.08$ and a new peg at $0.92$. The money supply must rise by $0.2\cdot 40 = 8$ (the interest rate stays at 5 per cent). Net exports change by $-200\,\Delta\bar E - 0.1\,\Delta Y = 16 - 4 = +12$.

> **Solution 13.13**
>
> UIP: $1 + i = 1.05/0.90 = 1.1667$, so $i = 16.67\%$.
>
> Defend: $0.4\,Y = 640 - 166.67 - 200 = 273.33$, so $Y = 683.33$, down 291.67. $M = 0.2\cdot 683.33 - 400\cdot 0.1667 = 136.67 - 66.67 = 70$, down 105.
>
> Devalue to $0.90$: $i = 5\%$ and $0.4\,Y = 640 - 50 - 180 = 410$, so $Y = 1025$, up 50, with $M = 185$.
>
> The defence costs 30 per cent of output against a 5 per cent gain from yielding. The bigger the expected devaluation, the more costly the defence.

> **Solution 13.14**
>
> In a union, output is the only channel: $\Delta NX = -0.1\,\Delta Y = 20$ gives $\Delta Y = -200$. The multiplier is 2.5, so $\Delta G = -200/2.5 = -80$. Then $\Delta C = 0.6\cdot(-200) = -120$ and $\Delta I = 0.1\cdot(-200) = -20$. Check: $-120 - 20 - 80 + 20 = -200$. Output falls from 975 to 775, a fall of about 20.5 per cent.
>
> The deficit falls for certain because imports depend on income, which the contraction lowers, and no exchange rate offsets it. But the price is a large recession, and a union member cannot soften it through depreciation or lower interest rates. "With certainty" does not mean "cheaply".

> **Solution 13.15**
>
> Case 1 (taxes unchanged): $G = 175$, $T = 100$. $Y = 949.88$, a fall of 25.12; $i = 3.74\%$; $E = 0.9880$.
>
> Case 2 (current taxes also cut by 25): consumption rises by $0.6\cdot 25 = 15$, which is the same as $T = 75$. $Y = 964.95$, a fall of only 10.05; $i = 4.5\%$; $E = 0.9952$.
>
> Case 3 (future cut, free borrowing): the present value of 30 next year at 20 per cent is $30/1.2 = 25$, the same as 25 today. By Ricardian equivalence the result is that of Case 2.
>
> Case 4 (no borrowing): consumption does not respond today, so the result is that of Case 1: $Y = 949.88$.

> **Solution 13.16**
>
> With $\beta = 10$: $k = 20 + 0.5\cdot 10 = 25$. IS: $0.2\,Y = 1400 - 25P - 25\,i$. With $i = 5 + 0.01\,Y$: $0.2\,Y + 0.25\,Y = 1400 - 125 - 25P$, so $0.45\,Y = 1275 - 25P$ and AD is $Y = 2833.33 - 55.56\,P$. With AS $Y = 250 + 25P$: $80.56\,P = 2583.33$, so $P = 32.07$ and $Y = 1051.72$.
>
> With $G = 900$: $0.45\,Y = 1375 - 25P$, AD is $Y = 3055.56 - 55.56\,P$, $P = 34.83$, $Y = 1120.69$. The change is $+68.97$.
>
> The changes for $\beta = 10, 20, 40$ are $69.0$, $66.7$, $62.5$: fiscal policy gets weaker as $\beta$ rises.

> **Solution 13.17**
>
> (a) Under a peg $E = \bar E = 1$ and $i = i^\ast$, so in the medium run $Y = Y_n = 975$ and the IS gives $s\,Y_n = A' - b_2 i^\ast - n_3\,\varepsilon_M$ (with $P^\ast = 1$, $\varepsilon = \bar E P$). In the baseline, $s\,Y_n = A - b_2 i^\ast - n_3\bar E$ with the old $A$. The new $A$ is larger by $\Delta G$, so $0 = \Delta G - n_3(\varepsilon_M - \bar E)$, i.e. $\varepsilon_M - \bar E = \Delta G/n_3 = 50/200 = 0.25$.
>
> (b) $\varepsilon_M = 1.25$, hence $P_M = 1.25$. Real money must be at its baseline value ($i$ and $Y$ are the baseline), so $M = 1.25\cdot 175 = 218.75$, nominal money up by 43.75. Net exports: $300 - 97.5 - 200\cdot 1.25 = -47.5$, down by 50, which is exactly $\Delta G$. Investment and consumption are unchanged, so the crowding out is entirely through net exports.
>
> (c) Under the float, the crowding out was split between investment ($-29.5$) and net exports ($-20.5$), because the interest rate rose to 7.95 per cent. Under the peg the interest rate does not move, so only the net exports channel can absorb the spending, and the real exchange rate rises more ($1.25$ against $1.10$).

> **Solution 13.18**
>
> (a) $\varepsilon$ rises by the factor $1.25/1.02 = 1.2255$ in a year: 22.5 per cent.
>
> (b) After three years: $1.2255^3 = 1.8405$, so 84.0 per cent. A real appreciation of that size will almost certainly have destroyed the country's exports, widened the current account deficit and made a devaluation the market's expectation.
>
> (c) Reserves fall by 12 a year, so the peg lasts $90/12 = 7.5$ years at most. Investors who foresee the end will move earlier: expected devaluation raises the interest rate required by UIP (Section 13.7), and a run on reserves makes the last years shorter.

## 13.14 Summary

An open economy leaks demand through imports and receives demand through exports. The goods-market multiplier $1/(1 - c_1 - d_1 + m_1)$ is smaller than the closed-economy one, foreign output enters as an autonomous source of demand, and a real devaluation raises output by raising net exports. Adding money and UIP gives the Mundell–Fleming model: IS, LM and the condition $1 + i = (1 + i^\ast)E/E^e$.

What the model predicts depends on the exchange rate regime.

- Under a float, the central bank controls $M$ and $E$ adjusts. Fiscal expansion raises $i$ and $E$, so it crowds out net exports and its multiplier is small. Monetary expansion lowers $i$ and $E$ and is powerful. A foreign recession is partly absorbed by depreciation.
- Under a credible peg, $i = i^\ast$ and $M$ is endogenous. Fiscal policy has its full multiplier, monetary policy is impotent and foreign shocks hit output in full.
- The trilemma: an independent monetary policy, perfect capital mobility and a fixed exchange rate cannot be had together.
- A devaluation raises output and leaves $i$ unchanged if it is not expected to be repeated. Expected devaluation forces a higher $i$ to defend a peg, which lowers output. A currency union member cannot devalue and must adjust through output.
- In the medium run prices move the real exchange rate, so a fiscal expansion is fully crowded out. After a fiscal expansion under a float the real exchange rate is higher in the medium run than in the short run.
- Ricardian equivalence carries over: with free credit access the timing of taxes does not matter, with credit constraints it does.

Remember:

- $E$ is home currency in foreign units; up is appreciation. $\varepsilon = EP/P^\ast$.
- Floating IS is flatter; the fiscal multiplier falls from $1/s$ to $1/(s + l(b_2 + n_3 a)/h)$.
- Pegs: $i = i^\ast$, $M$ endogenous, $\Delta Y = \Delta G/s$.
- Defending against an expected devaluation requires $1 + i = (1 + i^\ast)\bar E/E^e$.

## Sources

Official course page: MIT OpenCourseWare, 14.02 Principles of Macroeconomics, Spring 2014 (https://ocw.mit.edu/courses/14-02-principles-of-macroeconomics-spring-2014/).

- Problem Set 4 and its solutions, Questions 3 and 4: the open-economy goods market with a peg, the balanced-budget rule, and the trilemma (Sections 13.2 and 13.6; Exercises 2, 3 and 7 are adapted from them).
- Exam 3 (Fall 2013), Question 2, flexible exchange rates, with solutions: IS slope, UIP, fiscal expansion, foreign output shock, currency union (Sections 13.3, 13.4, 13.5, 13.7; Exercise 14 is adapted from it).
- Exam 3 (Spring 2014), Long Question on the open-economy IS/LM-AS/AD model, with solutions: UIP, medium-run real exchange rate, fixing the rate (Sections 13.7 and 13.10).
- Exam 2 (Spring 2011), Long Question on the open-economy IS, with solutions, and its multiple-choice questions on multipliers and fixed rates (Sections 13.2 and 13.5; Exercises 4 to 6 are adapted from it).
- Exam 3 (Spring 2012), Question 3, Ricardian equivalence and the Mundell–Fleming model, with solutions, and the Problem Set 5 questions on AD under fixed and flexible rates and on currency attacks (Sections 13.7, 13.10 and 13.11; Exercise 15 is adapted from it).
- Exam 3 (Fall 2011), Questions 3, 4 and 6 (fixing and depreciating the exchange rate; the AS-AD economy with numbers). The retained text contains the questions only; the reasoning on pegs and depreciation in Sections 13.8 and 13.9 is the author's. Exercise 16 extends Question 6.
- Beyond the course (author-created): the country examples in Section 13.6, Worked example 13.13, and the numerical baseline economy of Worked example 13.5 and all exercises built on it.
