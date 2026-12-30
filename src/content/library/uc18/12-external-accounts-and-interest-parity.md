## 12.1 Keeping the books on a country's dealings with the world

Until now the economy in this book has been a closed box. Households bought goods made at home, firms borrowed from home banks, and the central bank set one interest rate. Real economies are not closed. A shop in Jakarta sells phones assembled abroad, a Dutch pension fund owns Brazilian bonds, and a British firm sells whisky in Japan. Every one of those transactions leaves a record, and the records add up to a few numbers that newspapers report as "the trade deficit" or "the current account". Two questions follow at once.

First, what do those numbers actually measure, and why do economists insist that a deficit in one of them must be matched by a surplus somewhere else? Second, once goods and bonds are traded across borders, a new price appears: the price of one currency in terms of another. How is that price related to the prices of goods, and to the interest rates on bonds in the two countries?

This chapter answers both questions with accounting identities and one equilibrium condition. The identities (Sections 12.2 and 12.3) are true by definition, so they need no assumptions, only careful bookkeeping. The condition (Section 12.8), *uncovered interest parity*, is an assumption about how investors behave, and it is the one that links the exchange rate to interest rates. Chapter 13 puts both pieces into the IS-LM model to study monetary and fiscal policy in an open economy.

The running data come from the 14.02 lecture notes on the US trade balance and current account in 2009. We begin with them because real numbers show how small and large pieces fit together.

## 12.2 The trade balance and the current account

### From goods to the whole account

The simplest record of dealings with the world is the **trade balance**, the value of what the country sells abroad minus the value of what it buys from abroad:

$$
TB = X - IM .
$$

Here $X$ is the value of exports (goods and services sold to foreigners) and $IM$ the value of imports (goods and services bought from foreigners), both measured in the same units, for instance billions of dollars. The same quantity is called net exports, $NX = X - IM$, in the open-economy goods market (Section 12.7 and Chapter 13); the trade balance is net exports. A negative trade balance is a **trade deficit**.

Trade in goods is not the only way money crosses a border. A country also owns assets abroad (shares in foreign firms, foreign bonds, factories) and foreigners own assets in the country. Those assets pay income, and the income crosses the border too. Governments and households also send money abroad without receiving goods in return: foreign aid, remittances sent home by workers. Adding these gives the broader measure.

> **Key idea: the current account**
>
> The **current account** is the trade balance plus the net income received on external assets plus net transfers:
>
> $CA = TB + NI + NT$.
>
> It records every payment into and out of the country that is not itself the purchase or sale of an asset.

### Notation for the pieces

Let $A^\ast$ denote the stock of foreign assets owned by residents of the home country, and let $A$ denote the stock of home assets owned by foreigners. (This follows the 14.02 lecture notes. The star marks "foreign".) Suppose home residents earn an average return $r^\ast$ on what they own abroad, and foreigners earn an average return $r$ on what they own at home. Then

$$
NI = r^\ast A^\ast - r A .
$$

The first term is income received from abroad, the second is income paid to foreigners. $NT$ stands for net transfers: grants and aid sent abroad enter with a minus sign, transfers received with a plus sign. Putting everything together,

$$
CA = \underbrace{X - IM}_{TB} + \underbrace{r^\ast A^\ast - r A}_{NI} + NT .
$$

A positive $CA$ is a **current account surplus**: the country receives more money from the rest of the world than it pays. A negative $CA$ is a **current account deficit**. The next section shows what a deficit means economically. First, real numbers.

### The United States in 2009

The lecture notes list the 2009 US flows, in billions of dollars. Read them as a sum of four lines:

> **Worked example 12.1: the US current account in 2009**
>
> Trade balance: $TB = X - IM = -374$. Income received on assets owned abroad: $r^\ast A^\ast = +350$. Income paid on US assets owned by foreigners: $rA = 230$, which enters with a minus sign. Grants and aid sent to foreign countries: $-124$.
>
> $CA = -374 + 350 - 230 - 124 = -378$ billion dollars.
>
> So the US was a net payer of 378 billion dollars to the rest of the world that year, even though the investment income line is positive: the net income $NI = 350 - 230 = +120$ partly cushioned the large trade deficit.
>
> The notes also give the asset stocks: $A^\ast = 19{,}200$ and $A = 22{,}800$ billion dollars. Dividing income by stock gives average returns $r^\ast = 350/19{,}200 \approx 1.82\%$ on what Americans owned abroad and $r = 230/22{,}800 \approx 1.01\%$ on what foreigners owned in the United States.

<!-- visual:f12-1 -->

The figure builds the current account as a staircase. It starts at the trade balance, adds the two investment-income bars one after the other and ends after the grants at $-378$. Notice that the trade deficit alone is slightly smaller in size than the total deficit (374 against 378), because the net income of $+120$ is almost exactly cancelled by the grants of $-124$. Each income bar is large, but their difference, 120, is much smaller than either.

### Assumptions and limits

The identity $CA = TB + NI + NT$ holds by definition. What is *not* a law of nature is the interpretation of the pieces. The returns $r$ and $r^\ast$ above are averages obtained as income divided by stock, so they hide the mix of assets (bonds, shares, direct investment) and the fact that asset values are measured at market prices that change. Section 12.4 takes up what the gap between the two averages means.

## 12.3 Net foreign assets and how a deficit is financed

### The problem: where does the money come from?

If the US pays out 378 billion dollars more than it takes in, the money has to come from somewhere. Households and firms cannot simply spend dollars they do not have, and the dollars sent abroad do not vanish: foreigners end up holding them and will use them to buy something in the United States. The only thing left to buy that is not a current purchase is *assets*. A current account deficit is therefore financed by foreigners acquiring claims on the deficit country.

An analogy: think of a household whose spending exceeds its income this year. The gap is covered by borrowing or by selling something it owns, so its net wealth falls by exactly the gap. Replace "household" by "country" and the analogy is a good one. It breaks down in one respect: a country is not one decision maker. The "household" here is the sum of millions of independent decisions, and nobody in the country chooses the deficit as a target.

### Definition and identity

Two stocks describe the country's position at a date: $A^\ast$ (foreign assets owned by residents) and $A$ (home assets owned by foreigners). Their difference is the **net foreign asset position**,

$$
NFA = A^\ast - A .
$$

If $NFA < 0$ the country is a net debtor to the rest of the world; if $NFA > 0$ it is a net creditor. The lecture notes list the corresponding *changes* during 2009: the increase in foreign assets owned by US residents was $\Delta A^\ast = +1{,}222$ billion dollars and the increase in US assets owned by foreigners was $\Delta A = 1{,}600$ billion dollars. Then

$$
\Delta NFA = \Delta A^\ast - \Delta A = 1{,}222 - 1{,}600 = -378 = CA .
$$

The change in net foreign assets equals the current account. This is the central identity of the section:

> **Key idea: financing the current account**
>
> $CA = \Delta A^\ast - \Delta A = \Delta NFA$.
>
> A current account deficit is exactly matched by a fall in the country's net foreign assets: it sells assets to foreigners, or borrows from them, by the amount of the deficit. A surplus is matched by a rise in net foreign assets.

Why must this be true (given that $A^\ast$ includes the central bank's reserves and we ignore the small statistical discrepancy and valuation changes)? Every payment across the border has two sides. If a resident buys a foreign good (a current account item), foreigners receive home currency or a claim on home money; what they do with it is either to buy home goods (which would cancel the deficit) or to hold home assets. Summed over all transactions, the net amount of home assets acquired by foreigners less the net amount of foreign assets acquired by residents equals the net current outflow. It is double-entry bookkeeping: each current payment has a matching financial flow.

The 14.02 materials also use the term **capital account** for the mirror image. Define the capital account balance as the net inflow of capital: $KA = \Delta A - \Delta A^\ast$. Then $CA + KA = 0$ always. (Official statistics split the financial flows into several accounts and add a small "statistical discrepancy", but the logic is this one.) In the course's usage, "capital account" is thus simply minus the current account, and a country with a current account deficit has a capital account surplus: capital flows in.

> **Worked example 12.2: a deficit and its financing**
>
> A country has exports $X = 420$, imports $IM = 465$, net transfers $NT = -15$ (aid paid abroad). Its residents own $A^\ast = 3{,}000$ of foreign assets earning $r^\ast = 3\%$, and foreigners own $A = 3{,}500$ of its assets earning $r = 2\%$. All numbers are in billions of the home currency.
>
> Trade balance: $TB = 420 - 465 = -45$. Income received: $0.03 \cdot 3{,}000 = 90$. Income paid: $0.02 \cdot 3{,}500 = 70$, so $NI = +20$. Current account: $CA = -45 + 20 - 15 = -40$.
>
> The position at the start of the year is $NFA = 3{,}000 - 3{,}500 = -500$. Suppose during the year residents buy $\Delta A^\ast = 300$ of new foreign assets. The identity $CA = \Delta A^\ast - \Delta A$ then forces $\Delta A = \Delta A^\ast - CA = 300 + 40 = 340$: foreigners must acquire 340 of home assets. The end-of-year position is $NFA = -500 - 40 = -540$, if asset prices do not move (see below).

Check: $(3{,}000 + 300) - (3{,}500 + 340) = 3{,}300 - 3{,}840 = -540$. ✓

### What a deficit means, via saving and investment

There is a second, equally important way to read the current account. Start from the goods-market identity of Chapter 7, $Y = C + I + G$, which assumed a closed economy, and add trade: income earned at home is spent on consumption $C$, investment $I$, government purchases $G$ and net exports,

$$
Y = C + I + G + NX .
$$

Add the net income and transfers received from abroad to get the income available to residents, $Y + NI + NT$. National saving is what remains after consumption and government purchases: $S = Y + NI + NT - C - G$. Then

$$
\begin{aligned}
S - I &= (Y + NI + NT - C - G) - I \\
&= (C + I + G + NX + NI + NT - C - G) - I \\
&= NX + NI + NT = CA .
\end{aligned}
$$

The second line replaces $Y$ by $C + I + G + NX$. The result,

$$
CA = S - I ,
$$

says that a country has a current account deficit exactly when it invests more than it saves. The gap is filled by borrowing from abroad. A 14.02 exam question states this fact as "the current account equals net saving". Two consequences follow (the reading is the author's). A budget deficit lowers national saving, so unless private saving rises or investment falls, the current account moves toward deficit; but the identity does not say that budget deficits *cause* current account deficits, only that the three quantities are linked. And a deficit is not automatically a sign of weakness: a fast-growing country with many profitable investment projects may rightly invest more than it saves.

> **Warning: identities are not causes**
>
> $CA = S - I$ and $CA = \Delta NFA$ hold by definition. They tell you what must add up, not what drives what. A depreciation, a fiscal contraction or a boom in investment can each change $CA$; the identities only guarantee that when $CA$ changes, $S - I$ and $\Delta NFA$ change with it.

### A caveat: prices of assets also move

The identity $CA = \Delta NFA$ treats $A^\ast$ and $A$ as quantities that change only through purchases. In reality the stocks are measured at market value, so a rise in foreign stock prices raises $A^\ast$ with no current account transaction. In practice, then, net foreign assets also change through **valuation effects**, and the identity should be read as "the part of $\Delta NFA$ caused by transactions equals $CA$". (Beyond the course: the lecture notes state the identity without valuation terms.) The notes include a chart of US net foreign assets over time, from the Bureau of Economic Analysis, to show the long-run picture.

<!-- visual:f12-2 -->

The second figure shows the 2009 financing as two bars, the rise in foreign assets held by Americans and the rise in American assets held by foreigners, and their difference, which is the deficit. What to notice: both bars are very large compared with the deficit. Gross flows are several times larger than net flows, so the deficit is a small difference of two big numbers.

## 12.4 Return differentials: the "US privilege"

The lecture notes make a remark on the 2009 numbers that is easy to skip: the average return $r^\ast$ that the US earns abroad (1.82%) is higher than the average return $r$ that it pays on its liabilities (1.01%). The notes call this the "US privilege": $r^\ast > r$. The US net foreign assets in 2009 were

$$
NFA = A^\ast - A = 19{,}200 - 22{,}800 = -3{,}600 \text{ billion dollars,}
$$

so the United States was a large net debtor, and yet its net investment income was **positive**, $NI = +120$. If net debt were costing the US what it costs a typical borrower, the income balance would be negative. What does the return gap contribute?

Suppose, as a counterfactual, that foreigners earned the same $r^\ast = 1.82\%$ on their US assets that Americans earn abroad. The payment would be $r^\ast A = 0.01823 \cdot 22{,}800 \approx 415.6$ rather than 230. The difference, about $185.6$ billion dollars, is the annual advantage the return gap is worth. Without it the income balance would be $350 - 415.6 = -65.6$ instead of $+120$.

> **Worked example 12.3: what the privilege is worth**
>
> $r^\ast = 350/19{,}200 = 1.823\%$ and $r = 230/22{,}800 = 1.009\%$, so the gap is $r^\ast - r \approx 0.81$ percentage points.
>
> Applied to the liabilities $A = 22{,}800$: $(r^\ast - r)\,A = 415.625 - 230 = 185.625$ billion dollars a year.
>
> Net income decomposes as $NI = r^\ast A^\ast - rA = r^\ast (A^\ast - A) + (r^\ast - r)A = 1.823\% \cdot (-3{,}600) + 185.625 = -65.625 + 185.625 = 120$.

The decomposition in the last line is exact algebra: expand $r^\ast A^\ast - rA$ by adding and subtracting $r^\ast A$. The first term is "interest on net assets at the foreign rate" and is negative for a debtor; the second is the return gap times the liabilities.

Limits to keep in mind. The notes state the privilege without explaining it, and an average return computed as income divided by market value depends on what kinds of assets are held on each side (for instance, safe government bonds on the liabilities side and riskier direct investment on the asset side would give exactly such a gap). Such an explanation would be an interpretation beyond the lecture notes, so treat it as a hypothesis. And one year of data says nothing about whether the gap persists. The identity above is exact; the story about *why* $r^\ast > r$ is not.

## 12.5 The nominal exchange rate

### The real problem: two prices for the same thing

A Japanese firm that sells a car in the United States receives dollars but pays its workers in yen. To compare prices, profits or bond returns across countries, we need a price of one currency in terms of the other: the **nominal exchange rate**. It is a price like any other, and it has the same trap as any price: it can be quoted two ways, "yen per dollar" or "dollars per yen", and the two quotes are reciprocals. Confusing them reverses the meaning of "rise" and "fall". So the first job is to fix a convention and keep it.

### Convention used in this book

We follow the notation of the 14.02 exams. Call one country *home* and the other *foreign* (variables of the foreign country carry a star). The nominal exchange rate is

$$
E = \text{the price of one unit of home currency, measured in units of foreign currency.}
$$

For instance, if home is the euro area and foreign is the United States, $E = 1.25$ means one euro costs 1.25 dollars. An increase in $E$ means that the home currency buys more foreign currency: the home currency has **appreciated**. A decrease in $E$ is a **depreciation** of the home currency. (Under a fixed exchange rate regime, the corresponding words for a deliberate policy change are *revaluation* and *devaluation*.) Several other textbooks define the rate the other way round, so that a rise means depreciation; when you meet a formula elsewhere, check which way the rate is quoted before comparing.

The 14.02 exam solutions use exactly this direction: when the interest rate rises, "the nominal exchange rate must also increase", and a higher $E$ is called an appreciation, since money flows in to buy high-yielding bonds.

### Percentage changes, and the trap of reciprocals

The percentage change in the exchange rate between today (rate $E$) and a later date (rate $E'$) is $(E' - E)/E$. If $E$ rises from 0.80 to 0.84, the home currency has appreciated by $0.04/0.80 = 5\%$.

Now look at the same event from the foreign side. The foreign currency price of home money is 0.80, so the home currency price of one foreign unit is $1/E = 1.25$; afterwards it is $1/0.84 \approx 1.1905$. That is a fall of $(1.1905 - 1.25)/1.25 \approx -4.76\%$. So a 5% appreciation of one currency is a 4.76% depreciation of the other. The two percentages are not equal and opposite, because the base of the percentage differs; for small changes they are nearly equal, which is why people often ignore the difference. Exact formula: if $E$ grows by the factor $1 + g$, then $1/E$ grows by $1/(1+g)$, a change of $-g/(1+g)$.

> **Worked example 12.4: reading an exchange rate in both directions**
>
> Home is a country whose currency is the "crown", foreign is the United States, and $E = 0.80$ dollars per crown. A year later $E' = 0.84$.
>
> Crown appreciation: $(0.84 - 0.80)/0.80 = 5\%$. Dollars per crown rose, so a crown buys more.
>
> The reciprocal quote, crowns per dollar, moves from $1/0.80 = 1.25$ to $1/0.84 = 1.1905$, a fall of 4.76%. The dollar depreciated against the crown, by a slightly smaller percentage than the crown appreciated.

Notice that the single event is described by two statements, and neither is wrong. Always say which currency you are talking about.

### Expected exchange rates

Investors who decide today where to put money are comparing returns over a year, so they care about the exchange rate that they *expect* a year from now, which we write $E^e$. The expected rate of appreciation of the home currency is $(E^e - E)/E$. A negative value is an expected depreciation. This expectation is the missing ingredient in Section 12.8.

## 12.6 The real exchange rate

### Why the nominal rate is not enough

Suppose $E$ doubles. If, at the same time, all prices in the home country double and foreign prices stay put, nothing has really changed for a foreign tourist: the home currency buys twice as many dollars but every item costs twice as many crowns. The price that matters for trade is the price of home goods *relative* to foreign goods, both measured in the same currency. That relative price is the **real exchange rate**.

### Definition and derivation

Let $P$ be the price level of a basket of goods at home (in home currency) and $P^\ast$ the price level of the foreign basket (in foreign currency). One home basket costs $P$ home currency units. Convert to foreign currency: since one home unit is worth $E$ foreign units, the basket costs $EP$ foreign units. The foreign basket costs $P^\ast$ foreign units. The real exchange rate is the ratio of the two prices:

$$
\varepsilon = \frac{E\,P}{P^\ast} .
$$

Interpretation (the lecture's definition, used in the exam): $\varepsilon$ is the number of foreign baskets that one home basket exchanges for. If $\varepsilon = 1$, a home basket buys exactly one foreign basket, which is purchasing power parity in the baskets. A rise in $\varepsilon$ is a **real appreciation** of the home country: its goods have become more expensive relative to foreign goods. A fall is a **real depreciation**.

Which variables does $\varepsilon$ depend on, in the short and the medium run? In the 14.02 exam on open-economy IS-LM-AS-AD, $P^\ast$ is exogenous, $P$ is fixed in the short run but adjusts in the medium run, and $E$ is endogenous because it depends on the interest rate through uncovered interest parity. So the real exchange rate can move even if prices do not, because of $E$, and can move even if $E$ does not, because of $P$.

### How fast does it move?

Take logarithms: $\ln\varepsilon = \ln E + \ln P - \ln P^\ast$. For small changes, the difference in logs is the growth rate, so

$$
g_\varepsilon \approx g_E + \pi - \pi^\ast ,
$$

where $g_x$ is the growth rate of $x$, $\pi = g_P$ is home inflation and $\pi^\ast$ is foreign inflation. This is what a 14.02 multiple-choice question tests: the growth rate of the nominal exchange rate can differ from that of the real exchange rate only if inflation differs between the two countries. If $\pi = \pi^\ast$, nominal and real appreciation proceed at the same pace.

The exact version uses the growth factors: $\varepsilon'/\varepsilon = \dfrac{E'}{E}\cdot\dfrac{1+\pi}{1+\pi^\ast}$.

> **Worked example 12.5: real exchange rate from prices**
>
> Today $E = 0.80$, $P = 125$, $P^\ast = 100$: $\varepsilon = 0.80\cdot 125/100 = 1.00$. A year later, the nominal rate has risen to $E' = 0.84$ (5% appreciation), home inflation was 3% and foreign inflation 1%.
>
> New prices: $P' = 125\cdot 1.03 = 128.75$, $P^{\ast\prime} = 100\cdot 1.01 = 101$. Then $\varepsilon' = 0.84\cdot 128.75/101 = 1.0708$.
>
> Check with growth factors: $(0.84/0.80)(1.03/1.01) = 1.05\cdot 1.019802 = 1.0708$. ✓ The approximation $5\% + 3\% - 1\% = 7\%$ is close to the exact 7.08%.
>
> A nominal appreciation plus higher home inflation compound each other: home goods became 7.08% more expensive relative to foreign goods.

<!-- visual:f12-3 -->

The figure decomposes this real appreciation into the three contributions, $E$, $P$ and $P^\ast$, as stacked growth factors, so you can see which one matters. Try the opposite case in the exercises: a nominal appreciation together with a real *depreciation*, which happens when foreign inflation is far above home inflation.

### Limits

The ratio $EP/P^\ast$ depends on which price index is used for $P$ and $P^\ast$: consumer prices, GDP deflators, export prices. Different baskets give different real exchange rates, and the level of $\varepsilon$ has no unit meaning unless baskets are comparable. For that reason economists mostly look at *changes* in $\varepsilon$ relative to a base year, as the next section does.

## 12.7 Net exports as a function of output and the exchange rate

### The behavioural question

The trade balance is not a constant. It responds to income at home, income abroad and relative prices. The IS-LM models of the next chapter need an explicit function, so we state its shape and justify each sign.

$$
NX = NX(Y,\; Y^\ast,\; \varepsilon) , \qquad \frac{\partial NX}{\partial Y} < 0, \quad \frac{\partial NX}{\partial Y^\ast} > 0, \quad \frac{\partial NX}{\partial \varepsilon} < 0 \ \text{(under Marshall-Lerner)} .
$$

Here $Y$ is home output, $Y^\ast$ foreign output, and $\varepsilon$ the real exchange rate. The reasoning, in order:

- **Home output.** When income rises, part of the extra spending falls on imported goods, so imports rise and $NX$ falls. The 14.02 exam says exactly this: a rise in domestic demand for goods exceeds the rise in demand for domestic goods because some of it is for imports.
- **Foreign output.** When foreigners are richer they buy more of our goods, so exports and $NX$ rise. In the problem-set economy exports are simply $X = x_1 Y^\ast$.
- **Real exchange rate.** A real appreciation makes home goods more expensive for foreigners and foreign goods cheaper for residents. Quantities of exports fall and quantities of imports rise. Whether $NX$ falls depends on the size of these responses, because each unit imported now also costs less, which works the other way. The next subsection resolves this.

> **Worked example 12.6: a numerical net export function**
>
> Take $NX = 20 + 0.08\,Y^\ast - 0.12\,Y - 25\,\varepsilon$ with $Y = 500$ and $Y^\ast = 800$. Then $NX = 20 + 64 - 60 - 25\varepsilon = 24 - 25\varepsilon$.
>
> At $\varepsilon = 1$: $NX = -1$, a small deficit. A 10% real depreciation to $\varepsilon = 0.9$: $NX = 24 - 22.5 = +1.5$, a surplus. If instead $Y$ rises by 50 with $\varepsilon = 1$, $NX$ falls by $0.12\cdot 50 = 6$ to $-7$.

### The Marshall-Lerner condition

Here is the issue in detail. A real depreciation lowers $\varepsilon$ and does two things at once. The *volume* effect: exports rise and imports fall. The *price* effect: each imported unit now costs more home goods, so the import bill per unit rises. $NX$ rises only if the volume effect wins.

Measure $NX$ in units of home goods. Let exports be $X(Y^\ast, \varepsilon)$, decreasing in $\varepsilon$, and let imports $IM(Y, \varepsilon)$ be the number of *foreign* baskets bought, increasing in $\varepsilon$. A foreign basket costs $1/\varepsilon$ home baskets, so

$$
NX = X(\varepsilon) - \frac{IM(\varepsilon)}{\varepsilon} .
$$

(Other arguments are held fixed.) Define the elasticities as positive numbers: $\xi_X = -\dfrac{\varepsilon X_\varepsilon}{X}$, the percentage fall of export volume per percentage rise of $\varepsilon$, and $m = \dfrac{\varepsilon\, IM_\varepsilon}{IM}$, the percentage rise of import volume per percentage rise of $\varepsilon$. Differentiate with the quotient rule:

$$
\frac{dNX}{d\varepsilon} = X_\varepsilon - \frac{IM_\varepsilon}{\varepsilon} + \frac{IM}{\varepsilon^{2}} .
$$

Start from balanced trade, $X = IM/\varepsilon$. Multiply the derivative by $\varepsilon/X$ and substitute $IM_\varepsilon = m\,IM/\varepsilon$ and $X_\varepsilon = -\xi_X X/\varepsilon$:

$$
\begin{aligned}
\frac{\varepsilon}{X}\frac{dNX}{d\varepsilon} &= \frac{\varepsilon X_\varepsilon}{X} - \frac{IM_\varepsilon}{X} + \frac{IM}{\varepsilon X} \\
&= -\xi_X - m\,\frac{IM}{\varepsilon X} + \frac{IM}{\varepsilon X} \\
&= 1 - \xi_X - m ,
\end{aligned}
$$

where the last step uses $IM/(\varepsilon X) = 1$ at balanced trade.

> **Theorem 12.1 (Marshall-Lerner condition)**
>
> Starting from balanced trade, $NX$ is decreasing in the real exchange rate ($dNX/d\varepsilon < 0$), so a real depreciation improves the trade balance, if and only if $\xi_X + m > 1$: the sum of the export and import volume elasticities exceeds one.

Proof: the identity above gives $\frac{dNX}{d\varepsilon} = \frac{X}{\varepsilon}(1 - \xi_X - m)$, and $X/\varepsilon > 0$, so the derivative is negative exactly when $1 - \xi_X - m < 0$. This is a local statement at the starting point, for $X > 0$ and differentiable $X(\varepsilon)$, $IM(\varepsilon)$. (If trade is not initially balanced, the condition changes slightly; the exam solution simply assumes that Marshall-Lerner holds, so that $NX$ is decreasing in $\varepsilon$.)

> **Worked example 12.7: checking the condition with numbers**
>
> Let $X = 100\,\varepsilon^{-0.7}$ and $IM = 100\,\varepsilon^{0.5}$, so $\xi_X = 0.7$, $m = 0.5$, with trade balanced at $\varepsilon = 1$. Then $NX(\varepsilon) = 100\varepsilon^{-0.7} - 100\varepsilon^{-0.5}$.
>
> The formula gives $\dfrac{\varepsilon}{X}\dfrac{dNX}{d\varepsilon} = 1 - 1.2 = -0.2$, i.e. $dNX/d\varepsilon = -0.2\cdot 100 = -20$ at $\varepsilon = 1$. Direct differentiation: $-70 + 50 = -20$. ✓
>
> A 10% real depreciation ($\varepsilon = 0.9$) gives $NX = 100\cdot 0.9^{-0.7} - 100\cdot 0.9^{-0.5} = 107.65 - 105.41 = +2.24$. A 10% real appreciation ($\varepsilon = 1.1$) gives $-1.80$. The linear estimate $-20\cdot(-0.1) = +2$ is close to the exact $+2.24$.

### The J-curve

Elasticities are not constant over time. In the very short run contracts are written, shipping takes weeks and habits persist, so export and import volumes barely move, while prices adjust immediately. A 14.02 exam solution describes it this way: prices adjust rapidly after exchange rate movements while quantities adjust with a lag, so right after a depreciation the trade balance deteriorates, and only after quantities adjust does net exports rise (assuming Marshall-Lerner holds). The path of $NX$ over time resembles the letter J.

> **Worked example 12.8: a J-curve**
>
> Keep balanced trade at $\varepsilon = 1$. In the short run take $\xi_X = 0.2$, $m = 0.3$ (sum 0.5 < 1), so $NX_{SR} = 100\varepsilon^{-0.2} - 100\varepsilon^{-0.7}$. In the long run take $\xi_X = 0.8$, $m = 0.6$ (sum 1.4 > 1), so $NX_{LR} = 100\varepsilon^{-0.8} - 100\varepsilon^{-0.4}$.
>
> After a 10% real depreciation, $\varepsilon = 0.9$: $NX_{SR} = 102.13 - 107.65 = -5.52$, a deterioration; $NX_{LR} = 108.79 - 104.30 = +4.49$, an improvement.

<!-- visual:f12-4 -->

The curve first dips below zero then rises above it: the J. The interactive below lets you change the two elasticities and the size of the depreciation, and see the threshold at which the sign flips.

<!-- visual:i12-1 -->

### Application: why a deficit does not vanish on a depreciation alone

An exam question asks when depreciations intended to reduce the trade deficit will actually increase it. The correct answer in the course is that quantities respond with a delay, which is the J-curve. The wrong options (for instance that Marshall-Lerner holds) are exactly the ones that would make a depreciation work. In the medium run, the other channel matters as well: when output is above its natural level, prices rise and offset the depreciation (Chapter 13).

## 12.8 Uncovered interest parity

### The problem: bonds in two currencies

An investor with one unit of home currency has two obvious choices for one year. She can buy a home bond that pays the home interest rate $i$. Or she can convert to foreign currency, buy a foreign bond paying $i^\ast$ and convert back at the end. The second choice involves a risk that the first does not: the exchange rate may have moved. When capital moves freely across borders, investors will pick the higher expected return, and money will flow until the two expected returns are equal. That equality is **uncovered interest parity**, UIP. ("Uncovered" means that the investor does not buy a forward contract to lock in the future exchange rate: the exchange rate risk is left open.)

### Derivation

Compute the return from each route, per unit of home currency invested.

Route 1, home bond: $1 + i$ home units at the end of the year.

Route 2, foreign bond: today, one home unit buys $E$ foreign units. Investing them at $i^\ast$ gives $E(1 + i^\ast)$ foreign units at the end of the year. Converted back at the *expected* future rate, $E^e$ foreign units per home unit, the payoff in home currency is $E(1+i^\ast)/E^e$.

Setting expected returns equal:

$$
1 + i = (1 + i^\ast)\,\frac{E}{E^e} .
$$

This is the form given in the 14.02 exam (written there with time subscripts). One simplification is hidden in it: the payoff $E(1+i^\ast)/E'$ depends on the unknown future rate $E'$, and we replaced it by the payoff at the expected rate $E^e$. The average of $1/E'$ is not exactly $1/E^e$ (Jensen's inequality), but the difference is second order for small uncertainty, and the course ignores it. Solve for the exchange rate today:

$$
E = E^e\,\frac{1 + i}{1 + i^\ast} .
$$

### Reading the equation

Three variables move $E$:

- A higher home interest rate $i$ raises $E$: the home currency appreciates today, because home bonds are more attractive and funds flow in. An exam solution describes UIP as an increasing relationship between $i$ and $E$, a rising curve in the $(i, E)$ plane.
- A higher foreign interest rate $i^\ast$ lowers $E$.
- A higher expected future rate $E^e$ raises $E$: an expected appreciation tomorrow makes the home currency attractive today.

<!-- visual:f12-5 -->

### Expected depreciation form

Let $g^e = (E^e - E)/E$ be the expected appreciation of the home currency. Then $E/E^e = 1/(1 + g^e)$ and UIP reads $1 + i = (1+i^\ast)/(1+g^e)$. Multiply out: $(1+i)(1+g^e) = 1 + i^\ast$, so $i + g^e + i\,g^e = i^\ast$. For small rates the product $i\,g^e$ of two small numbers can be dropped, giving the approximation used in the exam:

$$
i \approx i^\ast - \frac{E^e - E}{E} .
$$

If the home currency is expected to *depreciate* ($E^e < E$), the home interest rate must exceed the foreign one, to compensate investors for the expected loss in value. This is the reasoning of the 14.02 multiple-choice question about a fixed-rate regime: when investors expect a devaluation, the domestic interest rate is higher than the foreign one, because investors must be compensated for the potential fall in the value of domestic assets.

> **Worked example 12.9: using UIP**
>
> Home interest rate $i = 5\%$, foreign rate $i^\ast = 2\%$, today's rate $E = 0.80$. What exchange rate is expected in a year?
>
> $E^e = E(1+i^\ast)/(1+i) = 0.80\cdot 1.02/1.05 = 0.7771$. The expected change is $(0.7771 - 0.80)/0.80 = 1.02/1.05 - 1 = -2.857\%$: the home currency is expected to depreciate by 2.86%.
>
> The approximation says $i - i^\ast = 3\%$, close to 2.86%. The investor holding the home bond gets 5%; the investor holding the foreign bond gets 2% plus the exchange-rate gain of $1/0.97143 - 1 = 2.94\%$ when converting back. In home currency: $1.02/0.97143 = 1.05$. ✓ The returns agree.

### Where UIP holds and what it does not say

UIP is an equilibrium condition, not an accounting identity. It requires (i) perfect capital mobility, so that money flows until returns are equal; (ii) investors who care only about the expected return, with no premium for risk; and (iii) bonds that are equally safe in every other respect. The exam text says that it "generally holds" in an open economy and holds in the question *because* perfect capital mobility is assumed. In Section 12.10 we drop condition (iii) and see what happens. Beyond the course: empirical work on exchange rates often finds that UIP fits poorly over short horizons. The 14.02 materials do not discuss this evidence, and the model of this chapter should be read as a benchmark.

### Fixed exchange rates

Under a fixed rate the central bank commits to keep $E$ at a target. If investors believe the commitment, $E^e = E$, and UIP gives $i = i^\ast$: the home interest rate equals the foreign rate and the central bank cannot choose it independently. An exam question asks what happens when a devaluation occurs by surprise and investors do not expect any further change: the interest rate is unchanged, since both before and after the event $E^e = E$ and so $i = i^\ast$. If instead investors expect a devaluation, say $E$ will fall by 6% (from 1 to $E^e = 0.94$), with $i^\ast = 3\%$, then $1 + i = 1.03\cdot 1/0.94$, so $i = 9.57\%$: the home rate has to rise more than six points above the foreign one.

A related result is that policymakers cannot lower the nominal interest rate while keeping output and net exports unchanged under flexible rates. If $Y$, $Y^\ast$ and $NX$ are fixed, $\varepsilon$ must be fixed; with prices fixed and $NX$ strictly monotone in $\varepsilon$ that means $E$ must be fixed, and UIP then forces $i$ to be unchanged (for given $E^e$ and $i^\ast$). This is the exam's argument, restated.

## 12.9 Bond yields across currencies and implied expected exchange rates

### The problem

Governments sell bonds of several maturities, and the yield on a $n$-year bond differs by currency. Do the differences tell us what the market expects for the exchange rate in $n$ years?

### Derivation

The **yield to maturity** $y_n$ of an $n$-year bond is the annualised return if the bond is held to maturity (the lecture solution uses this definition). We treat each bond as paying everything at maturity (a zero-coupon bond), so that $y_n$ is exactly the compound annual return, and we use the same expected-rate shortcut as in Section 12.8. Investing one home unit for $n$ years in the home bond yields $(1 + y_n)^n$. In the foreign bond, one home unit buys $E_0$ foreign units, which grow to $E_0(1+y_n^\ast)^n$ foreign units, converted back at the expected rate $E_n^e$ in $n$ years. Equating, as in the one-year case,

$$
(1 + y_n)^n = (1 + y_n^\ast)^n\,\frac{E_0}{E_n^e}
\qquad\Longrightarrow\qquad
E_n^e = E_0\left(\frac{1 + y_n^\ast}{1 + y_n}\right)^{n} .
$$

For $n = 1$ this is the formula of Section 12.8. When one-year rates are equal, the expected rate in one year equals today's rate.

### Worked example

> **Worked example 12.10: expected exchange rates from a yield curve**
>
> Home currency: one-year rate 2%, two-year yield 3%. Foreign currency: one-year rate 2%, two-year yield 5%. Today's rate is $E_0 = 0.50$ foreign units per home unit.
>
> After one year: both one-year rates are 2%, so $E_1^e = 0.50\cdot 1.02/1.02 = 0.50$. No change is expected over the first year.
>
> After two years: $E_2^e = 0.50\,(1.05/1.03)^2 = 0.50\cdot 1.039211 = 0.5196$. The home currency is expected to appreciate by about 3.92% in total over two years, that is, all of it in the second year.
>
> Implied one-year rates from year 1 to year 2: home $f = 1.03^2/1.02 - 1 = 4.01\%$ and foreign $f^\ast = 1.05^2/1.02 - 1 = 8.09\%$. Applying the one-year UIP to the second year alone gives $E_2^e/E_1^e = (1+f^\ast)/(1+f) = 1.0809/1.0401 = 1.0392$, the same answer. ✓

The logic: the currency with the higher yield at the two-year horizon is expected to depreciate. Here the foreign yield is higher, so the home currency is expected to appreciate. The 14.02 problem-set example is the mirror image: with the UK (home, pound) two-year yield of 4% above the US yield of 2%, the pound is expected to depreciate, i.e. the dollar to appreciate, and $E_2^e = 1.7\,(1.02/1.04)^2 \approx 1.635$ dollars per pound. Note how the second-year implied rates $f$ and $f^\ast$ come from the same formula as "forward" rates on a yield curve: the one-year rate between years 1 and 2 that makes the two-year bond equivalent to rolling over one-year bonds.

<!-- visual:i12-2 -->

The interactive converts a pair of yield curves into the expected exchange rate path. Move the foreign two-year yield up and watch the expected appreciation of the home currency in year 2 respond.

### Limits

The result assumes UIP at every horizon and the same risk in all bonds. If default risk differs, or investors demand a risk premium, yield differences no longer isolate expected exchange rate changes; the next section pursues this.

## 12.10 Default risk premium versus currency risk in a monetary union

### The real problem

Imagine that the government bonds of one euro-area country pay several points more than those of another, although both countries use the euro (a 14.02 exam describes Spanish and French yields that differ by two to four points). If the interest rate differential cannot reflect an exchange rate expectation, because there is only one currency, what does it reflect? The 14.02 problem set asks this with numbers (one-year Spanish rate 6%, German rate 1%).

### The two readings

*Same currency.* In a monetary union the exchange rate between the two countries is fixed at 1 for ever: $E = E^e = 1$. Applying UIP, which requires equal expected returns, the interest rates would be equal. If they are not, the difference must reflect something other than currency: the possibility that the borrower defaults. The gap is the **default risk premium**. In the problem-set solution, the premium is 5% when rates are 6% and 1% (the difference of the two rates). Precisely, the premium implied by $1 + i = (1+i^\ast)(1+\rho)$ is $\rho = 1.06/1.01 - 1 = 4.95\%$, which rounds to the course's answer of 5 percentage points.

*Separate currency.* Now suppose investors believe that Spain would repay its debt in its own currency, the peseta. There is no default risk by assumption, so the entire difference should be currency risk: UIP gives an expected rate. With the peseta as the home currency and $E = 1$, $E^e = E(1+i^\ast)/(1+i)$ and in pesetas per euro, $1/E^e = 1.06/1.01 = 1.0495$. The course gives about 1.05 pesetas per euro. The euro is expected to appreciate by 4.95% against the peseta, which is the same as the peseta losing $1 - 1.01/1.06 = 4.72\%$ of its value in euros: again the two percentages differ, as in Section 12.5.

The conclusion, which the course draws in part (c): the sign of the interest rate differential cannot always be read as the sign of expected depreciation. A positive differential reflects two terms, expected depreciation and default risk (and in reality other risks, such as liquidity). Only if default risk is zero does the differential measure expected depreciation.

> **Worked example 12.11: separating the two parts**
>
> Country S pays $i = 7\%$ and country G pays $i^\ast = 2\%$ on one-year bonds.
>
> Case 1, same currency: all of the gap is default premium, $\rho = 1.07/1.02 - 1 = 4.90\%$.
>
> Case 2, different currencies, no default risk: S's currency is expected to depreciate. From UIP, $E^e/E = 1.02/1.07 = 0.9533$, a depreciation of $1 - 0.9533 = 4.67\%$.
>
> Case 3 (author's decomposition, beyond the course): both. Combine the two effects multiplicatively, $1 + i = (1+i^\ast)\,(E/E^e)\,(1+\rho)$. If S's currency is expected to depreciate by 3% ($E^e/E = 0.97$), then $1 + \rho = 1.07\cdot 0.97/1.02 = 1.01754$, i.e. a default premium of 1.75%. Check: $1.02/0.97\cdot 1.01754 = 1.07$. ✓
>
> From the number $i - i^\ast = 5$ points alone we cannot tell which case we are in. That is the content of the answer to part (c).

Beyond the course: if a bond pays nothing in default, with probability $p$, then equating expected returns to the safe rate gives $(1-p)(1+i) = 1 + i^\ast$, so $p = 1 - 1.02/1.07 = 4.67\%$ in Case 1. The default premium and the probability of default are related but not equal, because the premium compensates for expected loss.

## 12.11 Exercises

1. **(Concept)** True or false, with a reason or a numerical example. (a) A country with a trade deficit must have a current account deficit. (b) A country with a current account deficit must have a capital account surplus (in the sense of Section 12.3). Test (a) with $X = 300$, $IM = 320$, $A^\ast = 1{,}000$ earning $r^\ast = 5\%$, $A = 500$ earning $r = 3\%$, $NT = 0$.
2. **(Computation)** A country has $X = 610$, $IM = 575$, $A^\ast = 5{,}000$ with $r^\ast = 4\%$, $A = 6{,}000$ with $r = 2.5\%$ and net transfers $NT = -30$. Find $TB$, $NI$, $CA$ and $NFA$. If residents buy $\Delta A^\ast = 180$ of foreign assets during the year, how many home assets must foreigners buy, and what is $NFA$ at the end (ignoring valuation changes)?
3. **(Computation)** A country has $A^\ast = 8{,}000$ with income received 280, and $A = 6{,}000$ with income paid 150. Find $r^\ast$, $r$, $NFA$ and $NI$. Decompose $NI = r^\ast(A^\ast - A) + (r^\ast - r)A$ and compute how much of $NI$ is due to the return gap.
4. **(Computation)** The euro is worth 1.25 dollars and rises to 1.30. (a) By what percentage did the euro appreciate? (b) What is the percentage change of the dollar price in euros? Now suppose the euro instead falls from 1.25 to 1.20. (c) Repeat (a) and (b).
5. **(Computation)** Home has $E = 0.90$, $P = 110$ and foreign $P^\ast = 95$. Compute $\varepsilon$. Next year $E$ is unchanged, home inflation is 2% and foreign inflation is 3%. Compute the new $\varepsilon$ exactly, and compare with the approximation $g_\varepsilon \approx g_E + \pi - \pi^\ast$.
6. **(Concept)** The nominal exchange rate $E$ appreciates by 2% over a year, home inflation is 1% and foreign inflation 4%. Does the home country experience a real appreciation or a real depreciation? Compute exactly. What does this show about reading a nominal appreciation as "goods are more expensive"?
7. **(Proof)** Let exports be $X = 100\,\varepsilon^{-0.6}$ and imports $IM = 100\,\varepsilon^{0.7}$ (foreign baskets), so $NX = X - IM/\varepsilon$. (a) Show that $\dfrac{\varepsilon}{X}\dfrac{dNX}{d\varepsilon} = 1 - \xi_X - m$ at $\varepsilon = 1$ for general $X(\varepsilon)$ and $IM(\varepsilon)$ with balanced trade. (b) Evaluate it here. (c) Compute $NX$ at $\varepsilon = 0.95$ and $1.05$. (d) Would $\xi_X = 0.3$, $m = 0.5$ satisfy Marshall-Lerner?
8. **(Computation)** Using the J-curve functions of Worked example 12.8, compute $NX_{SR}$ and $NX_{LR}$ after a 20% real depreciation ($\varepsilon = 0.8$). Which regime shows the J-shaped dip?
9. **(Computation)** In the economy $NX = 30 + 0.1\,Y^\ast - 0.15\,Y - 20\,\varepsilon$ with $Y = 400$, $Y^\ast = 600$: (a) find $NX$ at $\varepsilon = 1.2$ and the $\varepsilon$ that balances trade; (b) starting from balance, find the change in $NX$ if $Y$ rises by 40, and the change in $\varepsilon$ that restores balance; (c) the change in $NX$ if $Y^\ast$ falls by 50.
10. **(Computation)** $i = 4\%$, $i^\ast = 1.5\%$, $E = 2.00$. Use UIP to find the expected exchange rate in a year and the expected percentage change, exactly and by the approximation.
11. **(Computation)** Take $E^e = 0.80$, $i = 3\%$, $i^\ast = 2\%$. (a) Find $E$ from UIP. (b) If $i$ rises to 5% with $E^e$ unchanged, what is the new $E$ and the percentage change? (c) Instead, $E^e$ falls by 3% to 0.776 with $i = 3\%$: what is the new $E$ and its percentage change?
12. **(Computation)** (Adapted from Problem Set 4.) One-year rates are 4% at home and 4% abroad; two-year yields are 3% at home and 5% abroad; $E_0 = 1.50$ foreign units per home unit. Find $E_1^e$ and $E_2^e$, and the implied one-year rates between year 1 and year 2 in each currency. Check that they reproduce $E_2^e/E_1^e$.
13. **(Application)** (Adapted from Problem Set 4.) Country S pays 9% and country G pays 3% on one-year bonds. (a) If they share a currency, what is the default risk premium? (b) If they have separate currencies and S bonds carry no default risk, what is the expected change of S's currency against G's, and the expected rate in S-currency units per G-currency unit if $E = 1$ today? (c) If S's currency is expected to depreciate by 2%, how large is the default premium in the combined decomposition $1+i = (1+i^\ast)(E/E^e)(1+\rho)$? (d) Can the sign of $i - i^\ast$ be read as the sign of expected depreciation?
14. **(Proof)** Show that the exact UIP, $1 + i = (1 + i^\ast)/(1 + g)$ with $g = (E^e - E)/E$, differs from the approximation $i \approx i^\ast - g$ by exactly $g(g - i^\ast)/(1 + g)$. Evaluate for $i^\ast = 2\%$ and $g = -5\%$.
15. **(Proof)** Prove $CA = S - I$ using $Y = C + I + G + NX$ and $S = Y + NI + NT - C - G$. Check with $Y = 1{,}000$, $C = 640$, $I = 200$, $G = 190$, $NI = 12$, $NT = -6$.
16. **(Concept)** A country fixes $E = 1$ and the foreign interest rate is 3%. (a) What is $i$ if investors believe the peg? (b) What is $i$ if investors expect a devaluation to $E^e = 0.94$? (c) A devaluation to 0.94 occurs by surprise and investors expect no further change: what is $i$ afterwards?
17. **(Application)** Beyond the course. An investor holds home bonds at $i = 7\%$ rather than foreign bonds at $i^\ast = 2\%$, with $E = 1.00$. Show what UIP says about the expected exchange rate, and compare the realised returns on 1,000 units if the rate a year later is (a) unchanged at 1.00; (b) 0.90. Why does the realised return not violate UIP, which is a statement about expectations?

### Solutions

> **Solution 12.1**
>
> (a) False. With the data given: $TB = 300 - 320 = -20$; income received $0.05\cdot 1{,}000 = 50$; income paid $0.03\cdot 500 = 15$; $NI = 35$. Then $CA = -20 + 35 + 0 = +15 > 0$. The investment income outweighs the trade deficit.
>
> (b) True, by the identity $CA = \Delta A^\ast - \Delta A$. A deficit means $\Delta A > \Delta A^\ast$, so net capital flows in: $KA = \Delta A - \Delta A^\ast = -CA > 0$. The statement holds in the usage of the course, where the capital account means the net capital inflow.

> **Solution 12.2**
>
> $TB = 610 - 575 = 35$. Income received $0.04\cdot 5{,}000 = 200$, paid $0.025\cdot 6{,}000 = 150$, so $NI = 50$. $CA = 35 + 50 - 30 = 55$. $NFA = 5{,}000 - 6{,}000 = -1{,}000$.
>
> From $CA = \Delta A^\ast - \Delta A$: $\Delta A = \Delta A^\ast - CA = 180 - 55 = 125$. End position: $(5{,}000 + 180) - (6{,}000 + 125) = 5{,}180 - 6{,}125 = -945$, which equals $-1{,}000 + 55$ as it should: a surplus raises net foreign assets.

> **Solution 12.3**
>
> $r^\ast = 280/8{,}000 = 3.5\%$, $r = 150/6{,}000 = 2.5\%$, $NFA = 8{,}000 - 6{,}000 = +2{,}000$, $NI = 280 - 150 = 130$.
>
> Decomposition: $r^\ast(A^\ast - A) = 0.035\cdot 2{,}000 = 70$, and $(r^\ast - r)A = 0.01\cdot 6{,}000 = 60$. Sum: $70 + 60 = 130$ ✓. So 60 of the 130 comes from the return gap, the rest from simply being a net creditor. (Counterfactual: paying $r^\ast$ on $A$ would cost $0.035\cdot 6{,}000 = 210$, which is 60 more than the actual 150.)

> **Solution 12.4**
>
> (a) $(1.30 - 1.25)/1.25 = 4\%$ appreciation of the euro.
>
> (b) Dollar price of a euro $\to$ euro price of a dollar: $1/1.25 = 0.8$ becomes $1/1.30 = 0.76923$. The change is $0.76923/0.8 - 1 = -3.846\%$: the dollar depreciated by 3.85%.
>
> (c) Euro falls to 1.20: $(1.20 - 1.25)/1.25 = -4\%$. Euro price of a dollar: $1/1.20 = 0.83333$, a change of $0.83333/0.8 - 1 = +4.167\%$: the dollar appreciated by 4.17%. Note the asymmetry: 4% one way is 4.17% or 3.85% the other way.

> **Solution 12.5**
>
> $\varepsilon = EP/P^\ast = 0.90\cdot 110/95 = 99/95 = 1.0421$.
>
> Next year: $\varepsilon' = \varepsilon\cdot\dfrac{E'}{E}\cdot\dfrac{1.02}{1.03} = 1.0421\cdot 0.990291 = 1.0320$, a change of $-0.971\%$. The approximation gives $0 + 2\% - 3\% = -1\%$, close to the exact $-0.97\%$.

> **Solution 12.6**
>
> Exact: $\varepsilon'/\varepsilon = 1.02\cdot 1.01/1.04 = 1.0302/1.04 = 0.99058$, a change of $-0.94\%$: a real *depreciation*. The approximation $2\% + 1\% - 4\% = -1\%$ gives the same sign.
>
> A nominal appreciation does not imply that home goods became more expensive relative to foreign goods, because foreign prices rose faster. What matters for trade is $\varepsilon$, not $E$.

> **Solution 12.7**
>
> (a) Differentiate $NX = X - IM/\varepsilon$ with the quotient rule: $\dfrac{dNX}{d\varepsilon} = X_\varepsilon - \dfrac{IM_\varepsilon}{\varepsilon} + \dfrac{IM}{\varepsilon^2}$. Multiply by $\varepsilon/X$ and use $\xi_X = -\varepsilon X_\varepsilon/X$, $m = \varepsilon IM_\varepsilon/IM$ and $IM = \varepsilon X$ (balanced trade): the three terms are $-\xi_X$, $-IM_\varepsilon/X = -m\,IM/(\varepsilon X) = -m$ and $IM/(\varepsilon X) = 1$. The sum is $1 - \xi_X - m$.
>
> (b) Here $\xi_X = 0.6$, $m = 0.7$, so the value is $1 - 1.3 = -0.3$, and $dNX/d\varepsilon = -0.3\cdot 100 = -30$ at $\varepsilon = 1$. Direct check: $NX = 100\varepsilon^{-0.6} - 100\varepsilon^{-0.3}$, derivative $-60\varepsilon^{-1.6} + 30\varepsilon^{-1.3} = -30$ at 1. ✓
>
> (c) $NX(0.95) = 100(0.95^{-0.6} - 0.95^{-0.3}) = 100(1.03125 - 1.01551) = 1.57$ and $NX(1.05) = 100(1.05^{-0.6} - 1.05^{-0.3}) = -1.43$. (Values: $+1.57$ and $-1.43$, close to $\mp 30\cdot 0.05 = \mp 1.5$.)
>
> (d) $\xi_X + m = 0.8 < 1$: no. The derivative factor is $1 - 0.8 = +0.2 > 0$, so a real depreciation would *worsen* the trade balance.

> **Solution 12.8**
>
> $NX_{SR}(0.8) = 100(0.8^{-0.2} - 0.8^{-0.7}) = 100(1.04564 - 1.16906) = -12.34$.
>
> $NX_{LR}(0.8) = 100(0.8^{-0.8} - 0.8^{-0.4}) = 100(1.19544 - 1.09337) = +10.21$.
>
> The short-run regime (elasticity sum 0.5 < 1) shows the dip: the trade balance falls first, then rises once volumes adjust (sum 1.4 > 1).

> **Solution 12.9**
>
> (a) $NX = 30 + 60 - 60 - 20\varepsilon = 30 - 20\varepsilon$. At $\varepsilon = 1.2$, $NX = 30 - 24 = 6$. Balance requires $\varepsilon = 30/20 = 1.5$.
>
> (b) $\Delta NX = -0.15\cdot 40 = -6$, so $NX = -6$ at $\varepsilon = 1.5$. To restore zero we need $-20\,\Delta\varepsilon = +6$, so $\Delta\varepsilon = -0.3$: a real depreciation to $\varepsilon = 1.2$.
>
> (c) $\Delta NX = 0.1\cdot(-50) = -5$.

> **Solution 12.10**
>
> $E^e = E(1 + i^\ast)/(1 + i) = 2.00\cdot 1.015/1.04 = 1.9519$. The change is $1.015/1.04 - 1 = -2.404\%$: the home currency is expected to depreciate. The approximation is $i - i^\ast = 2.5\%$, which gives an expected depreciation of 2.5%.

> **Solution 12.11**
>
> (a) $E = E^e(1+i)/(1+i^\ast) = 0.80\cdot 1.03/1.02 = 0.80784$.
>
> (b) $E = 0.80\cdot 1.05/1.02 = 0.82353$, a rise of $0.82353/0.80784 - 1 = 1.94\%$ (the ratio is $1.05/1.03$): the home currency appreciates when $i$ rises.
>
> (c) $E = 0.776\cdot 1.03/1.02 = 0.78361$. The change relative to 0.80784 is exactly $-3\%$, since $E$ is proportional to $E^e$.

> **Solution 12.12**
>
> One-year rates are equal, so $E_1^e = E_0 = 1.50$.
>
> $E_2^e = 1.50\,(1.05/1.03)^2 = 1.50\cdot 1.03921 = 1.5588$.
>
> Implied one-year rates for year 2: home $f = 1.03^2/1.04 - 1 = 1.0609/1.04 - 1 = 2.0096\%$; foreign $f^\ast = 1.05^2/1.04 - 1 = 1.1025/1.04 - 1 = 6.0096\%$. Then $E_2^e/E_1^e = (1 + f^\ast)/(1 + f) = 1.060096/1.020096 = 1.03921$ and $E_1^e\cdot 1.03921 = 1.5588$. ✓ The home currency is expected to appreciate by 3.92% in the second year.

> **Solution 12.13**
>
> (a) Same currency: $E = E^e = 1$, so the whole gap is default risk. $\rho = 1.09/1.03 - 1 = 5.83\%$ (about 6 points).
>
> (b) UIP with no default risk: $E^e/E = (1+i^\ast)/(1+i) = 1.03/1.09 = 0.94495$: S's currency is expected to depreciate by $1 - 0.94495 = 5.50\%$. In S-currency units per G-currency unit, $1.09/1.03 = 1.0583$.
>
> (c) $1 + \rho = (1+i)(E^e/E)/(1+i^\ast) = 1.09\cdot 0.98/1.03 = 1.03709$, so $\rho = 3.71\%$. Check: $1.03\cdot(1/0.98)\cdot 1.03709 = 1.09$ ✓.
>
> (d) No. A positive gap of 6 points is consistent with a pure default premium (a), pure expected depreciation (b), or a mixture (c). The gap alone cannot tell them apart.

> **Solution 12.14**
>
> From $1 + i = (1+i^\ast)/(1+g)$, $i - (i^\ast - g) = \dfrac{1 + i^\ast}{1+g} - 1 - i^\ast + g$. Put everything over $1 + g$: numerator $= 1 + i^\ast - (1+g)(1 + i^\ast - g) = 1 + i^\ast - (1 + i^\ast - g + g + g i^\ast - g^2) = -g i^\ast + g^2 = g(g - i^\ast)$. So the error is $g(g - i^\ast)/(1+g)$.
>
> With $i^\ast = 0.02$, $g = -0.05$: exact $i = 1.02/0.95 - 1 = 7.368\%$; approximation $2\% + 5\% = 7\%$; error formula $(-0.05)(-0.07)/0.95 = 0.368$ percentage points. ✓ The error is second order, small when rates and expected changes are small.

> **Solution 12.15**
>
> $S - I = (Y + NI + NT - C - G) - I$. Substitute $Y = C + I + G + NX$: $= C + I + G + NX + NI + NT - C - G - I = NX + NI + NT = CA$.
>
> Numbers: $NX = Y - C - I - G = 1{,}000 - 640 - 200 - 190 = -30$. $CA = -30 + 12 - 6 = -24$. $S = 1{,}000 + 12 - 6 - 640 - 190 = 176$ and $S - I = 176 - 200 = -24 = CA$ ✓. The country invests 24 more than it saves and so its net foreign assets fall by 24.

> **Solution 12.16**
>
> (a) Believed peg: $E^e = E = 1$, so $i = i^\ast = 3\%$.
>
> (b) $1 + i = (1 + i^\ast)E/E^e = 1.03/0.94 = 1.09574$: $i = 9.57\%$, that is 6.57 points above the foreign rate, more than the 6% expected loss because of compounding.
>
> (c) After the surprise devaluation the new peg is believed, so $E^e = E$ and $i = i^\ast = 3\%$: the interest rate is unchanged, as in the exam question.

> **Solution 12.17**
>
> UIP: $E^e = E(1+i^\ast)/(1+i) = 1.02/1.07 = 0.9533$: the home currency is expected to lose 4.67%.
>
> Home bond: $1{,}000\cdot 1.07 = 1{,}070$. Foreign bond: $1{,}000\cdot 1.02\cdot E/E_{\text{later}}$, in home currency.
>
> (a) Rate unchanged at 1.00: foreign bond gives 1,020. The home bond wins by 50. (b) Rate falls to 0.90: foreign bond gives $1{,}020/0.90 = 1{,}133.33$; the foreign bond wins by 63.33.
>
> UIP says the expected returns are equal when the expected rate is 0.9533: at that rate the foreign bond gives $1{,}020/0.9533 = 1{,}070$. Realised rates differ from expectations, so realised returns differ; one outcome says nothing about the expected return. Only systematic patterns in many outcomes would be evidence on UIP.

## 12.12 Summary

The chapter has two halves. The first is accounting. The current account is the trade balance plus net income from abroad plus net transfers: $CA = TB + NI + NT$. It equals the change in the country's net foreign assets, $CA = \Delta A^\ast - \Delta A$, and equals saving minus investment, $CA = S - I$. A deficit is financed by foreigners acquiring assets, so the capital account is minus the current account. Gross flows are much bigger than net flows, and the return a country earns on its assets can differ from what it pays on its liabilities.

The second half is about prices. The nominal exchange rate $E$ is the price of home currency in foreign currency (up means appreciation). The real exchange rate $\varepsilon = EP/P^\ast$ compares the cost of the two baskets and moves with $E$ plus the inflation differential. Net exports fall with home output, rise with foreign output and, if the Marshall-Lerner condition $\xi_X + m > 1$ holds, fall with $\varepsilon$; the J-curve shows that the condition can fail in the short run. Uncovered interest parity, $1 + i = (1 + i^\ast)E/E^e$, ties the exchange rate to interest rates and expectations; for $n$-year bonds it gives $E_n^e = E_0[(1+y_n^\ast)/(1+y_n)]^n$. In a monetary union the interest differential measures default risk; outside it, it mixes default risk and expected depreciation.

- $CA = TB + NI + NT = \Delta NFA = S - I$.
- $\varepsilon = EP/P^\ast$, and $g_\varepsilon \approx g_E + \pi - \pi^\ast$.
- Marshall-Lerner: depreciation improves $NX$ if $\xi_X + m > 1$.
- UIP: $E = E^e(1+i)/(1+i^\ast)$; approximately $i \approx i^\ast - (E^e - E)/E$.
- An interest differential does not alone identify expected depreciation.

## Sources

Official course page: MIT OpenCourseWare, 14.02 Principles of Macroeconomics, Spring 2014 (https://ocw.mit.edu/courses/14-02-principles-of-macroeconomics-spring-2014/).

- Lecture notes, "U.S. Trade Balance and Current Account in 2009" (Francesco Giavazzi), April 2, 2014: trade balance, income, grants, net foreign assets, the return gap and the financing of the deficit (Sections 12.2 to 12.4).
- Problem Set 4, Question 2 (uncovered interest rate parity) and its solutions: yields and expected exchange rates, default risk premium versus currency risk (Sections 12.9 and 12.10; Exercises 12 and 13 are adapted from it).
- Exam 3 (Spring 2014) and its solutions: UIP statement, open-economy IS-LM-AS-AD, real exchange rate definition and endogeneity, fixed-rate devaluation (Sections 12.6 to 12.8; Exercise 16 adapted).
- Exam 2 and Exam 2 (second version) multiple-choice questions and solutions, and Exam 3 (Fall 2013): the relation between nominal and real exchange rate growth, current account and saving, J-curve, net exports in an open economy (Sections 12.3, 12.6 and 12.7).
- Beyond the course: the exercises on the default-probability link, the combined multiplicative decomposition, the UIP approximation error and the realised-return comparison are author-created.
