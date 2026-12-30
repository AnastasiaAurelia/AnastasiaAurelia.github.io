## 6.1 One number for a whole economy

A country makes millions of different things: bread, steel, haircuts, software, houses, medical operations. Each is counted in its own unit, in loaves or tonnes or hours. Yet when journalists say "the economy grew 2 percent" or "the economy shrank in the last quarter", they claim that all this activity can be summarised by one number, and that the number can be compared between years. Macroeconomics needs such a number, because the models of the later chapters (the goods market, IS-LM, aggregate supply and demand) all have a variable called $Y$, the economy's aggregate output, to explain.

Lecture notes 1 of 14.02 start from exactly this point: to understand how the financial crisis hit the real economy, and how monetary and fiscal policy softened the blow, "we need a model of the economy" as a whole, and "we start from the definition of the economy's aggregate output". That aggregate is **gross domestic product**, GDP.

Defining it forces us to settle three questions.

- **What counts as output?** If a mill grinds wheat and a bakery turns the flour into bread, do we count the wheat, the flour *and* the bread? Counting all three would count the same wheat three times.
- **How can output be measured?** We can look at what is produced, at what is added at each stage, or at who is paid. Section 6.2 shows that all three give the same total.
- **What if prices change?** If GDP is measured in money, it rises when prices rise even if nothing more is produced. We must separate a change in quantities (*real* growth) from a change in prices (*inflation*). With one good this is easy. With two or more goods, the answer depends on which prices we use as weights, and this ambiguity is why statistical agencies use a *chain index* (Sections 6.4 to 6.6).

The mathematics is elementary, only sums, ratios and a little algebra, but the reasoning must be exact. Every step is shown, and every number in the chapter is recomputed by a verification script.

## 6.2 Three ways to count the same output

### The setting: an economy with a production chain

To see the definitions at work, we need an economy where one firm's product is another firm's raw material. The course notes use two firms, a steel company and a car company. We use an original three-stage economy:

- a **farm** grows wheat and sells all of it to a mill;
- a **mill** buys the wheat, grinds it, and sells all the flour to a bakery;
- a **bakery** buys the flour, bakes bread, and sells all the bread to households.

Each firm has the same simple accounts. **Revenue** is what it receives from selling its product. Its **expenses** are what it pays for intermediate inputs bought from other firms, plus the wages it pays its workers. **Profit** is what remains: profit = revenue − expenses. (In this stylised economy there are no taxes, no depreciation and no foreign trade; Section 6.9 comes back to these.) All amounts are in one period, say a year, and in dollars.

| Firm | Revenue | Inputs bought | Wages | Profit |
|---|---|---|---|---|
| Farm | 40 | 0 | 30 | 10 |
| Mill | 100 | 40 (wheat) | 35 | 25 |
| Bakery | 220 | 100 (flour) | 80 | 40 |

Check each row: the farm has $40 - 0 - 30 = 10$, the mill $100 - 40 - 35 = 25$, the bakery $220 - 100 - 80 = 40$. Adding up the revenues gives $40 + 100 + 220 = 360$. But this is **not** GDP: it counts the wheat's value inside the flour's price and the flour's value inside the bread's price. This is the double-counting trap that the three definitions avoid.

### Way 1: the value of final goods

A **final good** is a good bought for its own use, by a household, by the government, by a firm adding to its capital stock, or by a foreign buyer; it is not used up as an input to further production this period. An **intermediate good** is one used up in making another good during the period.

> **Definition (GDP, first way).** GDP is the value of the final goods and services produced in the economy in a given period. (14.02 Notes 1, slide 4.)

Whether a good is final or intermediate depends on how it is used, not on what it is. Flour bought by the bakery is intermediate; the same flour bought by a household for baking at home is final.

In our economy the only final good is bread, with value 220. So $\text{GDP} = 220$.

The course notes illustrate the same idea by merging the two firms of their example into one company: all intermediate sales disappear inside the merged company, and what is left is the revenue from the final good. Let us do that here. Merge farm, mill and bakery into one firm. Its revenue is only the 220 from bread. Its expenses are the wages $30 + 35 + 80 = 145$, and its profit is $220 - 145 = 75$, which equals the sum of the three separate profits, $10 + 25 + 40 = 75$. Internal sales (wheat to mill, flour to bakery) are no longer transactions at all.

### Way 2: the sum of value added

Merging firms is a thought experiment. A way that works without merging is to measure what each firm itself contributes. The **value added** of a firm is its revenue minus the cost of the intermediate inputs it bought from other firms:

$$
\text{VA}_i = \text{revenue}_i - \text{intermediate inputs}_i .
$$

Here $i$ labels the firm. The firm took inputs that were already worth some amount, worked on them (with labour and capital), and sold the result for a higher amount. The difference is the value it added.

> **Definition (GDP, second way).** GDP is the sum of the value added in the economy in a given period. (14.02 Notes 1, slide 5.)

For our economy: the farm's value added is $40 - 0 = 40$; the mill's is $100 - 40 = 60$; the bakery's is $220 - 100 = 120$. The sum is $40 + 60 + 120 = 220$, equal to the value of bread. The two definitions agree. Why they must is proved after the third.

### Way 3: the sum of incomes

Each firm's revenue is paid out to somebody. After paying for its inputs, what remains of the revenue is split between workers (wages) and owners (profit). Wages plus profit are the *incomes* generated in the firm.

> **Definition (GDP, third way).** GDP is the sum of all incomes (profits plus wages, labour and capital income) earned in the economy in a given period. (14.02 Notes 1, slide 6.)

The farm generates $30 + 10 = 40$ of income, the mill $35 + 25 = 60$, the bakery $80 + 40 = 120$. The sum is again 220. Equivalently, total wages are $30 + 35 + 80 = 145$ and total profits $10 + 25 + 40 = 75$, and $145 + 75 = 220$.

<!-- visual:f6-1 -->

The figure stacks the three firms as a production chain and draws the three counts side by side. Notice that the value-added bar and the income bar have identical heights stage by stage (40, 60, 120), while the revenue bars (40, 100, 220) are taller everywhere except at the first stage. The extra height of the revenue bars is exactly the inputs bought from the previous stage, the double-counted part.

### Why the three counts must agree

> **Theorem 6.1 (the three ways agree)**
>
> Suppose (i) every firm's profit is defined as revenue minus all its expenses (intermediate inputs plus wages); (ii) every sale by a firm in the period is either a sale of an intermediate input to another firm of the economy or a sale of a final good to a final buyer; and (iii) every intermediate input a firm buys in the period was produced and sold in the period by a firm of the same economy (no imported inputs, no inputs taken from earlier years' production). Then
> final goods = sum of value added = sum of incomes.

**Proof.** Take $n$ firms, labelled $i = 1, \ldots, n$. For firm $i$ write $R_i$ for revenue, $M_i$ for the intermediate inputs it buys, $W_i$ for its wage bill and $\pi_i$ for its profit. The definition of profit is

$$
\pi_i = R_i - M_i - W_i .
$$

*Value added equals income, firm by firm.* By definition $\text{VA}_i = R_i - M_i$. Rearranging the profit equation gives $R_i - M_i = W_i + \pi_i$. So $\text{VA}_i = W_i + \pi_i$ for every firm, and summing over $i$ gives $\sum_i \text{VA}_i = \sum_i (W_i + \pi_i)$, the sum of incomes.

*Sum of value added equals final goods.* Add up the revenues and the inputs separately. By hypothesis (ii), total revenue $\sum_i R_i$ consists of sales of intermediate goods plus sales of final goods, $\sum_i R_i = S^{\text{int}} + S^{\text{fin}}$. Every intermediate good sold is bought by some firm as an input, and by hypothesis (iii) nothing else is bought as an input; each such transaction is one firm's revenue and another firm's input cost, so $\sum_i M_i = S^{\text{int}}$. Therefore

$$
\sum_i \text{VA}_i = \sum_i R_i - \sum_i M_i = (S^{\text{int}} + S^{\text{fin}}) - S^{\text{int}} = S^{\text{fin}} . 
$$

The intermediate sales cancel. ∎

*Numerical check.* In our economy $S^{\text{int}} = 40 + 100 = 140$ (wheat and flour), $S^{\text{fin}} = 220$, and $\sum R_i = 360 = 140 + 220$. Also $\sum M_i = 0 + 40 + 100 = 140 = S^{\text{int}}$. So $\sum \text{VA}_i = 360 - 140 = 220 = S^{\text{fin}}$.

The proof shows what each hypothesis does. Hypothesis (i) gives value added = income; hypotheses (ii) and (iii) give the cancellation. If one firm bought inputs that no firm of the economy produced in this period (for example, imports), hypothesis (iii) fails and so does the cancellation, and the accounting must be extended (Section 6.9). If a good is produced but unsold at the end of the year, it is not "bought", and Section 6.3 explains how to treat it.

> **Worked example 6.1: a different chain, the same total**
>
> A cotton farm, a textile mill and a shirt maker. Farm: revenue 30, no inputs, wages 20, profit 10. Mill: revenue 90, buys cotton for 30, wages 40, profit 20. Shirt maker: revenue 200, buys cloth for 90, wages 70, profit 40. All shirts are sold to households.
>
> Final goods: shirts, $200$.
>
> Value added: farm $30$, mill $90 - 30 = 60$, shirt maker $200 - 90 = 110$. Sum: $30 + 60 + 110 = 200$.
>
> Incomes: wages $20 + 40 + 70 = 130$; profits $10 + 20 + 40 = 70$. Sum: $200$.
>
> The sum of revenues is $30 + 90 + 200 = 320$, which overstates GDP by $120 = 30 + 90$, the two intermediate sales.

Experiment with the accounts of the three firms yourself: change any revenue or wage and see which counts move. (Each firm's input purchase is tied to the previous firm's revenue, so that hypotheses (ii) and (iii) of Theorem 6.1 always hold.)

<!-- visual:i6-1 -->

Try to make the three counts disagree. You cannot, as long as each firm's profit is *defined* as what is left after its expenses: change a wage, and the profit moves in the opposite direction, so income and value added are unchanged. Only a change in what is sold to final buyers (or in what the final firm charges) changes GDP, and then all three counts move together by the same amount.

> **Key idea: one quantity, three views**
>
> GDP counts what is produced once, at its final stage. The three ways are three bookkeeping routes to the same number: add up the final goods, or add up what each firm adds, or add up the incomes that result. The equality is an accounting identity, not a behavioural law, and the proof uses only the definition of profit and the cancellation of intermediate sales.

### GDP is a flow

GDP is measured per period (a quarter, a year). It is a *flow*, like water per minute through a pipe, in contrast to a *stock* like the water in a tank. The course notes stress this distinction when they introduce variables: consumption $C$ is "consumption per period, e.g. per year", whereas wealth is measured at a moment in time. That is why a statement such as "GDP is 20 trillion" always needs a period ("per year"), whereas "wealth is 20 trillion" does not.

## 6.3 Output versus sales: inventories and investment

### The problem: goods made but not sold

Way 1 said "final goods *produced* in the period"; but statistics often measure what is *sold*. What happens to bread the bakery baked this year but did not sell?

Suppose the bakery bakes bread worth 220 but sells only 200 to households. The remaining 20 of bread is stored. The course notes consider this case with the identity

$$
\text{Output}_t = \sum \text{Final Sales}_t + \Delta \text{Inventories}_t ,
$$

where $\Delta$ means "change in" and $\Delta\text{Inventories}_t$ is the change in the stock of unsold goods during year $t$. (The notes call this change **inventory investment** and add that inventories themselves are not part of demand.) The notes start from the assumption used so far, that everything produced is sold in the same year ($\Delta\text{Inventories} = 0$), and then consider the extreme case in which output is sold only one year later: this year's sales are last year's output, and this year's output becomes next year's sales. In general, sales fall short of output when inventories build up ($\Delta\text{Inventories} > 0$), and exceed it when stock is drawn down ($\Delta\text{Inventories} < 0$).

The bread produced is output, it was produced this year, and it has value. If we excluded it, GDP would fall merely because the shop did not manage to sell. The accounting convention is to treat the bakery as if it had bought its own unsold bread, as an investment in inventories, which is a use of output just like the purchase of a machine.

> **Worked example 6.2: unsold bread**
>
> Using the farm-mill-bakery economy but with the bakery selling only 200 of its 220 of bread, valuing the unsold 20 at the same market price (a simplification, see below):
>
> Final sales: $200$ to households. Inventory investment: $\Delta\text{Inventories} = +20$. GDP by Way 1: $200 + 20 = 220$.
>
> Value added of the bakery: output $220$ minus inputs $100$ is $120$, unchanged. Farm and mill are unchanged, so $\sum \text{VA} = 40 + 60 + 120 = 220$.
>
> Incomes: the bakery still paid 80 in wages and its owners still earn a profit of $220 - 100 - 80 = 40$, where the profit includes the 20 of bread in the storeroom. Total income $145 + 75 = 220$. All three counts agree at 220.
>
> Next year, if the bakery produces 230 but sells 250 (drawing down the 20 in stock, then 230 new, hence $230 + 20 = 250$), then $\Delta\text{Inventories} = -20$. Final sales of 250 minus 20 of stock drawn gives GDP of $230$, the amount actually produced that year.

The simplification is that unsold goods are valued at the market price. In practice national accountants value goods entering or leaving inventories at the prices current at that time, starting from firms' book values and adjusting them; this changes the numbers slightly but not the logic.

### Investment

In everyday speech, "investing" means buying shares or opening a savings account. In the national accounts, **investment** has a narrower meaning: it is the purchase of goods that are produced this period but used to produce other goods in the future. The course notes describe investment as depending on "the cost firms face to borrow the funds needed to acquire new machines, build a new plant", and on the level of demand $Y$, in the form $I = d_1 Y - d_2 i$ (Chapter 8 studies this equation). It has two parts:

- **fixed investment**: new machines, factories, offices and (in the national accounts) new houses. A bakery buying a new oven is investment, a final purchase, since the oven is not used up within the period;
- **inventory investment**: $\Delta\text{Inventories}$, as above.

Buying existing shares, bonds or a used machine is *not* investment: no new output is produced, only ownership changes. One person's purchase of a used oven is another's sale of it, and nothing is added to GDP.

> **Warning: the word "investment"**
>
> A purchase of a company's shares is financial investment; it moves ownership of existing assets. Investment in the sense of GDP is spending on newly produced capital goods and the change in inventories. Chapter 7's goods-market equation uses the second meaning.

The spending side of GDP, which you will meet in Chapter 7, is then built from the categories of final buyers: consumption $C$, investment $I$ (including inventories), government purchases $G$, and net exports. The present chapter only needs that $\text{GDP} = \text{final sales} + \Delta\text{Inventories}$.

## 6.4 Nominal and real GDP with one good

### The problem: money changes, and so does what it buys

Adding up the dollar value of final goods gives **nominal GDP**: each good's quantity times its current price, summed over goods. If a country's nominal GDP rises 21 percent in a year, we cannot tell how much of the rise is more output and how much is higher prices. For almost every question in macroeconomics (employment, living standards, the effect of a policy on output) we want the change in *quantities*. **Real GDP** is the attempt to measure it.

### Definition

Take an economy producing one good, with quantity $Q_t$ and price $P_t$ in year $t$. Nominal GDP is

$$
\text{NGDP}_t = P_t Q_t .
$$

To strip out price changes we value every year's quantity at the prices of one fixed **base year** $b$:

$$
\text{Real GDP}_t \text{ (in year-}b\text{ prices)} = P_b Q_t .
$$

In the base year real and nominal GDP coincide: $P_b Q_b = \text{NGDP}_b$. The course notes illustrate this with a table of cars: real GDP "in 2005 dollars" equals nominal GDP in 2005, and in the other years it is the number of cars times the 2005 price.

Here is an original example with tablet computers, using 2020 as the base year.

| Year | Quantity $Q_t$ | Price $P_t$ (dollars) | Nominal GDP | Real GDP in 2020 prices |
|---|---|---|---|---|
| 2019 | 50 | 1,000 | 50,000 | 55,000 |
| 2020 | 55 | 1,100 | 60,500 | 60,500 |
| 2021 | 66 | 1,150 | 75,900 | 72,600 |

The real GDP column is $1{,}100 \times Q_t$: $1100 \times 50 = 55{,}000$, $1100 \times 55 = 60{,}500$, $1100 \times 66 = 72{,}600$.

### Growth rates and the deflator

The growth *factor* of real GDP from 2020 to 2021 is $72{,}600 / 60{,}500 = 1.20$, so real GDP grew 20 percent; nominal GDP grew by $75{,}900 / 60{,}500 = 1.2545\ldots$, or about 25.45 percent. The difference is the price rise: the tablet price went from 1,100 to 1,150, a growth factor of $1150/1100 = 1.04545\ldots$, about 4.55 percent.

The three growth factors are tied by an identity. For any two years $t$ and $t+1$,

$$
\frac{\text{NGDP}_{t+1}}{\text{NGDP}_t} = \frac{P_{t+1} Q_{t+1}}{P_t Q_t} = \frac{Q_{t+1}}{Q_t} \cdot \frac{P_{t+1}}{P_t} .
$$

Numerically $1.20 \times 1.04545\ldots = 1.25454\ldots$. In words: the growth factor of nominal GDP is the growth factor of quantity times the growth factor of price. Growth *rates* approximately add ($20\% + 4.55\% \approx 24.55\%$, close to the exact $25.45\%$), the gap being the cross term $0.20 \times 0.0455 \approx 0.91$ percentage points. The approximation is good when both rates are small and poor when they are large.

The ratio of nominal to real GDP, times 100, is the **GDP deflator**:

$$
\text{deflator}_t = 100 \times \frac{\text{NGDP}_t}{\text{Real GDP}_t} = 100 \times \frac{P_t Q_t}{P_b Q_t} = 100 \times \frac{P_t}{P_b} .
$$

With one good it is just the price relative to the base-year price: $100 \times 1000/1100 = 90.91$ in 2019, 100 in 2020, $100 \times 1150/1100 = 104.55$ in 2021.

<!-- visual:f6-2 -->

The figure draws nominal GDP and real GDP (in 2020 prices) for the three years. The two lines cross in the base year; before it, nominal GDP is below real because prices were lower than in 2020, and after it nominal is above. What to notice is that the *gap* between the lines is the effect of prices alone.

### Does the choice of base year matter?

With one good, it does not change growth. If we use 2021 as base instead, real GDP is $1150 \times Q_t$: $57{,}500$, $63{,}250$, $75{,}900$. The growth factor 2020 to 2021 is $75{,}900/63{,}250 = 1.20$, the same as before. The *levels* changed, but every growth rate is the same. In the notes' words, with one good "the two ways of computing it are obviously identical":

$$
\frac{Y_{t+1}}{Y_t} = \frac{P_t Q_{t+1}}{P_t Q_t} = \frac{Q_{t+1}}{Q_t} \quad\text{or}\quad \frac{Y_{t+1}}{Y_t} = \frac{P_{t+1} Q_{t+1}}{P_{t+1} Q_t} = \frac{Q_{t+1}}{Q_t} .
$$

The first valuation uses the old year's price, the second the new year's, and the price cancels either way. Section 6.5 shows what breaks when there are two goods.

> **Worked example 6.3: pizza ovens in three years**
>
> A one-good economy: quantities $20, 24, 27$ ovens and prices $500, 550, 600$ dollars in years 1, 2, 3. Take year 2 as the base.
>
> Nominal GDP: $500 \times 20 = 10{,}000$; $550 \times 24 = 13{,}200$; $600 \times 27 = 16{,}200$.
>
> Real GDP in year-2 prices: $550 \times 20 = 11{,}000$; $13{,}200$; $550 \times 27 = 14{,}850$.
>
> Real growth year 2 to 3: $14{,}850 / 13{,}200 = 1.125$, that is 12.5 percent. Inflation: $600/550 = 1.0909\ldots$, 9.09 percent. Nominal growth: $16{,}200/13{,}200 = 1.22727\ldots$, and indeed $1.125 \times 1.0909\ldots = 1.22727\ldots$.
>
> Deflator: year 1, $100 \times 10{,}000/11{,}000 = 90.91$; year 3, $100 \times 16{,}200/14{,}850 = 109.09$.

## 6.5 Two goods: the answer depends on the weights

### The problem

Real GDP in base-year prices uses the base year's prices as weights. With one good there is only one price, and the issue disappears. With two or more goods, the weights are *relative* prices, and relative prices change. Then the growth of real GDP depends on which year's prices we use. This is the central difficulty of the chapter.

### Two ways to measure the same growth

Let there be two goods, with prices $P_{1,t}, P_{2,t}$ and quantities $Q_{1,t}, Q_{2,t}$ in year $t$. The first symbol in each subscript names the good, the second the year. The course notes compare two measures of the change in real GDP from year $t$ to year $t+1$.

*Valuing both years at old prices (year $t$):*

$$
\frac{Y'_{t+1}}{Y_t} = \frac{P_{1,t} Q_{1,t+1} + P_{2,t} Q_{2,t+1}}{P_{1,t} Q_{1,t} + P_{2,t} Q_{2,t}} .
$$

*Valuing both years at new prices (year $t+1$):*

$$
\frac{Y''_{t+1}}{Y_t} = \frac{P_{1,t+1} Q_{1,t+1} + P_{2,t+1} Q_{2,t+1}}{P_{1,t+1} Q_{1,t} + P_{2,t+1} Q_{2,t}} .
$$

Here $Y'$ and $Y''$ are the notes' notation for real GDP in year $t+1$ measured by the two methods. Read each left side as a name for the whole fraction on its right: in the second formula the denominator is *not* year-$t$ nominal GDP but year-$t$ quantities valued at year-$(t+1)$ prices. In index-number language the first is a **Laspeyres** quantity index and the second a **Paasche** quantity index; the course does not use these names, but they are standard and we use them as labels ($L$ for the first and $\mathrm{Pa}$ for the second). Write $L_{t+1}$ and $\mathrm{Pa}_{t+1}$ for the two growth factors.

> **Worked example 6.4: computers and rice**
>
> Good 1 is a technology product whose price collapses while its quantity explodes; good 2 is a staple. Year 1: $P_1 = 100$, $Q_1 = 10$; $P_2 = 10$, $Q_2 = 100$. Year 2: $P_1 = 60$, $Q_1 = 30$; $P_2 = 11$, $Q_2 = 102$.
>
> Nominal GDP: year 1, $100 \cdot 10 + 10 \cdot 100 = 2000$. Year 2, $60 \cdot 30 + 11 \cdot 102 = 1800 + 1122 = 2922$. Nominal growth factor: $2922/2000 = 1.461$.
>
> Old prices (year 1): numerator $100 \cdot 30 + 10 \cdot 102 = 3000 + 1020 = 4020$; denominator $2000$. $L = 4020/2000 = 2.01$: real GDP more than doubled, up 101 percent.
>
> New prices (year 2): denominator $60 \cdot 10 + 11 \cdot 100 = 600 + 1100 = 1700$; numerator $2922$. $\mathrm{Pa} = 2922/1700 = 1.7188\ldots$: up 71.88 percent.
>
> The two honest calculations disagree by about 29 percentage points. Neither is a mistake. Computers, whose quantity tripled, get a large weight in the first and a small weight in the second (their price fell from 100 to 60).

### When do the two measures agree?

Divide the numerator and denominator of the old-price measure by $P_{2,t}$ and write $\rho_t = P_{1,t}/P_{2,t}$ for the **relative price** of good 1 in terms of good 2. Abbreviate the quantities $A_i = Q_{i,t+1}$ (new) and $B_i = Q_{i,t}$ (old). Then

$$
L = \frac{\rho_t A_1 + A_2}{\rho_t B_1 + B_2}, \qquad \mathrm{Pa} = \frac{\rho_{t+1} A_1 + A_2}{\rho_{t+1} B_1 + B_2} .
$$

(The second follows in the same way, dividing by $P_{2,t+1}$.) So both are values of one function of the relative price,

$$
f(\rho) = \frac{\rho A_1 + A_2}{\rho B_1 + B_2}, \qquad L = f(\rho_t), \quad \mathrm{Pa} = f(\rho_{t+1}) ,
$$

and the question becomes: when does $f$ take the same value at two relative prices?

> **Theorem 6.2 (Laspeyres equals Paasche only in special cases)**
>
> Assume all prices and quantities are positive (two goods). For any two positive relative prices $\rho$ and $\rho'$, $f(\rho) - f(\rho') = \dfrac{(\rho - \rho')(A_1 B_2 - A_2 B_1)}{(\rho B_1 + B_2)(\rho' B_1 + B_2)}$. Hence $L = \mathrm{Pa}$ if and only if either the relative price did not change ($\rho_t = \rho_{t+1}$) or both goods' quantities grew by the same factor ($A_1/B_1 = A_2/B_2$).

**Proof.** Put the difference over a common denominator:

$$
f(\rho) - f(\rho') = \frac{(\rho A_1 + A_2)(\rho' B_1 + B_2) - (\rho' A_1 + A_2)(\rho B_1 + B_2)}{(\rho B_1 + B_2)(\rho' B_1 + B_2)} .
$$

Expand the numerator. The first product is $\rho\rho' A_1 B_1 + \rho A_1 B_2 + \rho' A_2 B_1 + A_2 B_2$, the second is $\rho\rho' A_1 B_1 + \rho' A_1 B_2 + \rho A_2 B_1 + A_2 B_2$. Subtracting, the terms $\rho\rho' A_1 B_1$ and $A_2 B_2$ cancel, leaving $\rho A_1 B_2 - \rho' A_1 B_2 + \rho' A_2 B_1 - \rho A_2 B_1 = (\rho - \rho')(A_1 B_2 - A_2 B_1)$. The denominator is positive, so the difference is zero exactly when $\rho = \rho'$ or $A_1 B_2 = A_2 B_1$, and the last equation is $A_1/B_1 = A_2/B_2$. ∎

The course notes state the first condition: the two ways agree "only if" the relative price is unchanged, and then remark that relative prices change over time, so "the two expressions will give you two different changes in real GDP". The theorem adds the second, degenerate case: if every good grows at the same rate, then any weights give that same rate.

*Numerical check on Example 6.4.* The relative prices are $\rho_1 = 100/10 = 10$ and $\rho_2 = 60/11 = 5.4545\ldots$; $A = (30, 102)$, $B = (10, 100)$, so $A_1 B_2 - A_2 B_1 = 3000 - 1020 = 1980$. The theorem gives
$$
L - \mathrm{Pa} = \frac{(10 - 60/11)\cdot 1980}{(10\cdot 10 + 100)(\tfrac{60}{11}\cdot 10 + 100)} = \frac{9000}{30909.09\ldots} = 0.29117\ldots ,
$$
and directly $2.01 - 1.71882\ldots = 0.29117\ldots$. ✓.

The sign tells us more. $L > \mathrm{Pa}$ exactly when $(\rho_t - \rho_{t+1})(A_1 B_2 - A_2 B_1) > 0$, that is, when both factors have the same sign. Since $A_1 B_2 > A_2 B_1$ means $A_1/B_1 > A_2/B_2$, this happens in two ways: good 1 became cheaper relative to good 2 *and* its quantity grew faster, or good 1 became dearer *and* its quantity grew more slowly. In both cases the good that grew faster is the one whose relative price fell. That is the typical pattern for technology goods: the old-price index then shows higher growth than the new-price index, because it prices the fast-growing good at its old, high price.

<!-- visual:f6-3 -->

The curve in the figure is $f(\rho)$ for the data of Example 6.4: it falls as the relative price falls. The two marked points are $L$ at $\rho_1 = 10$ and $\mathrm{Pa}$ at $\rho_2 = 5.45$. The vertical distance between the points is the disagreement. Imagine pushing the second point towards the first (a smaller change in relative price): the gap shrinks to zero.

## 6.6 The chain index

### The idea

If two valid methods give different answers, the notes' resolution is to use both. The **chain index** defines the growth factor of real GDP from year $t$ to $t+1$ as the simple average of the two:

$$
g_{t+1/t} = \frac{1}{2} \left[ \frac{Y'_{t+1}}{Y_t} + \frac{Y''_{t+1}}{Y_t} \right] = \tfrac{1}{2}(L_{t+1} + \mathrm{Pa}_{t+1}) .
$$

(14.02 Notes 1, slide 10.) The result is then expressed as an index that is, by convention, 100 in an arbitrary starting ("base") year $0$ and is built up year by year:

$$
\text{chain index}_0 = 100, \qquad \text{chain index}_{t+1} = \text{chain index}_t \times g_{t+1/t} .
$$

This is a *chain*: each link is one year-to-year growth factor, and the index in any year is the product of all links since the base year, times 100.

*Why "arbitrarily set to 100" is harmless.* Setting 100 in one year is a choice of units, like measuring in kilometres instead of miles. Dividing the whole series by a constant changes no ratio between years, so it changes no growth rate. If you want to see 2024 as 100, divide every entry by its 2024 value and multiply by 100.

> **Worked example 6.5: the chain index for computers and rice**
>
> We extend Example 6.4 to a third year. Year 3: $P_1 = 50$, $Q_1 = 60$; $P_2 = 12$, $Q_2 = 103$. Nominal GDP in year 3 is $50 \cdot 60 + 12 \cdot 103 = 3000 + 1236 = 4236$.
>
> *Link 1 (year 1 to 2):* $L = 2.01$, $\mathrm{Pa} = 1.71882\ldots$ from Example 6.4. $g = \tfrac12(2.01 + 1.71882) = 1.86441\ldots$. Chain index year 2: $100 \times 1.86441 = 186.44$.
>
> *Link 2 (year 2 to 3):* old (year 2) prices: numerator $60 \cdot 60 + 11 \cdot 103 = 3600 + 1133 = 4733$; denominator $2922$; $L = 4733/2922 = 1.61978\ldots$. New (year 3) prices: numerator $4236$; denominator $50 \cdot 30 + 12 \cdot 102 = 1500 + 1224 = 2724$; $\mathrm{Pa} = 4236/2724 = 1.55506\ldots$. Hence $g = \tfrac12(1.61978 + 1.55506) = 1.58742\ldots$.
>
> Chain index year 3: $186.44 \times 1.58742\ldots = 295.96$.
>
> *Compare with fixed bases.* Valuing all three years at year-1 prices gives real GDP $2000, 4020, 7030$, so year 3 over year 1 is $7030/2000 = 3.515$: growth of 251.5 percent. At year-3 prices the three real GDPs are $1700, 2724, 4236$, and year 3 over year 1 is $4236/1700 = 2.4918$: growth of 149.2 percent. The chain gives $2.9596$: growth of 195.96 percent, between the two.
>
> *Rebasing.* To make year 3 equal to 100 divide the chain series by $2.9596\ldots$: $33.79,\ 63.00,\ 100$. Year 3 over year 1 is still $100/33.79 = 2.9596$.

The spread 251.5 versus 149.2 for the same economy over the same two years is the **base-year ambiguity**: depending on whose prices are used as weights, the answer to "how much did output grow?" changes by about 100 percentage points. This is why a growth rate in a fixed base year can be revised dramatically when the base year is updated, and why the course's Exam 1 (F11 edition) asked students to explain why chain weighting is the preferable way to construct macroeconomic time series and which problem it addresses.

Chain weighting addresses that problem in two ways.

- The weights are always *recent*: each link uses the prices of two adjacent years, never the prices of a distant base year, so that obsolete relative prices (the price of computers in 1990) do not distort growth in 2024.
- Each link uses *both* years' prices symmetrically (it averages the old-price and the new-price factor), so that neither the old nor the new prices are favoured.

The base year in a chain index is only a normalisation (100), not a choice of weights; this removes the arbitrary element.

<!-- visual:i6-2 -->

In the interactive, change the second good's price path and watch three series move: the fixed-base index at year-1 prices, the fixed-base index at year-3 prices and the chain index. Notice what happens when you make the relative price constant in all three years (set the prices to move in the same proportion): the three series coincide. This is Theorem 6.2 at work.

### Limits of the chain index

Chaining is not a perfect cure. Here is a drawback that follows from the definition, and which we can prove.

> **Theorem 6.3 (a round trip does not return to 100)**
>
> Move from situation A (prices and quantities) to situation B and back to A, using the average-of-two chain link. Let $L$ and $\mathrm{Pa}$ be the old-price and new-price growth factors of the step $A \to B$. Then the product of the two links is $\dfrac{(L + \mathrm{Pa})^2}{4 L\,\mathrm{Pa}} \ge 1$, with equality only if $L = \mathrm{Pa}$.

**Proof.** For the step $B \to A$ the roles of the years swap. The old-price growth factor is $\sum P_{B} Q_A / \sum P_B Q_B$, which is the reciprocal of the new-price factor of the step $A \to B$, namely $\sum P_B Q_B / \sum P_B Q_A = \mathrm{Pa}$. So the old-price factor of the step $B \to A$ is $1/\mathrm{Pa}$, and likewise its new-price factor is $1/L$. The link back is $\tfrac12(1/\mathrm{Pa} + 1/L) = \tfrac12 (L + \mathrm{Pa})/(L\,\mathrm{Pa})$. The product of the two links is $\tfrac12(L+\mathrm{Pa}) \cdot \tfrac12 (L+\mathrm{Pa})/(L\,\mathrm{Pa}) = (L+\mathrm{Pa})^2/(4 L\,\mathrm{Pa})$. Since $(L+\mathrm{Pa})^2 - 4 L\,\mathrm{Pa} = (L - \mathrm{Pa})^2 \ge 0$, the product is at least 1, with equality exactly when $L = \mathrm{Pa}$. ∎

For Example 6.4, $L = 2.01$ and $\mathrm{Pa} = 1.71882$: the product is $(3.72882)^2 / (4 \cdot 2.01 \cdot 1.71882) = 13.9041/13.8193 = 1.0061$. After a round trip through year 2 and back to the year-1 situation the index would read 100.61, not 100. A drift of 0.6 percent is small here, but it shows that the arithmetic-average chain index does not return to its starting value when the economy does. (Statistical agencies reduce the drift by using the geometric mean $\sqrt{L\,\mathrm{Pa}}$ instead of the arithmetic mean, the so-called Fisher form; for the round trip this gives exactly 1. This is background beyond the course notes.)

A second drawback, again beyond the course: the chained real components of GDP (consumption, investment and so on) do not add up exactly to chained real GDP, because each is chained separately with its own weights.

## 6.7 Prices: deflator, consumption basket and CPI

This section is supplementary: the 2011 exam asks students to define a "consumption basket", but the notes used for this chapter do not develop price indexes, so what follows is an author-written bridge to later chapters on inflation.

Real GDP answers "how much did quantities grow?" The mirror question is "how much did prices grow?" Two common answers use the same two formulas as before, with the roles of price and quantity exchanged.

A **consumption basket** is a fixed list of the quantities of goods and services that a typical household buys. The **consumer price index** (CPI) is the cost of that fixed basket at today's prices divided by its cost at base-year prices, times 100. In symbols, for the basket $Q_0$ of the base year, $\text{CPI}_t = 100 \times \sum_i P_{i,t} Q_{i,0} / \sum_i P_{i,0} Q_{i,0}$. This is a Laspeyres price index: it holds quantities fixed at the old basket.

The **GDP deflator** from Section 6.4, nominal GDP divided by real GDP, uses the current year's quantities. With two years and the earlier year $t$ as base, the deflator is 100 in year $t$ and $100 \times \sum P_{t+1} Q_{t+1} / \sum P_t Q_{t+1}$ in year $t+1$, so its growth factor is the Paasche price index $\sum P_{t+1} Q_{t+1} / \sum P_t Q_{t+1}$.

*Numbers from Example 6.4.* The basket of year 1 is 10 units of good 1 and 100 of good 2; at year-1 prices it costs $2000$, at year-2 prices it costs $60 \cdot 10 + 11 \cdot 100 = 1700$. So the CPI-type index is $1700/2000 = 0.85$, a price *fall* of 15 percent. The deflator uses year-2 quantities: $2922$ at year-2 prices and $100 \cdot 30 + 10 \cdot 102 = 4020$ at year-1 prices, so the deflator ratio is $2922/4020 = 0.72687\ldots$, a fall of 27.3 percent. The two measures of inflation differ because they weight prices by different quantities.

The four index numbers are tied together by the identity

$$
\frac{\text{NGDP}_{t+1}}{\text{NGDP}_t} = L^{Q} \times \mathrm{Pa}^{\text{price}} = \mathrm{Pa}^{Q} \times L^{\text{price}} ,
$$

(nominal growth is the old-weighted quantity index times the new-weighted price index, and also the new-weighted quantity index times the old-weighted price index). The proof is one cancellation each: $\dfrac{\sum P_t Q_{t+1}}{\sum P_t Q_t} \cdot \dfrac{\sum P_{t+1} Q_{t+1}}{\sum P_t Q_{t+1}} = \dfrac{\sum P_{t+1} Q_{t+1}}{\sum P_t Q_t}$, and $\dfrac{\sum P_{t+1} Q_{t+1}}{\sum P_{t+1} Q_t} \cdot \dfrac{\sum P_{t+1} Q_t}{\sum P_t Q_t} = \dfrac{\sum P_{t+1} Q_{t+1}}{\sum P_t Q_t}$. Check on the example: $2.01 \times 0.72687 = 1.461$ and $1.71882 \times 0.85 = 1.461$, both equal to $2922/2000 = 1.461$.

The CPI covers the goods households consume, including imports; the deflator covers everything produced domestically, including investment goods and exports. This is why the two can behave differently even in the same year.

## 6.8 Potential GDP and the output gap

Everything so far measures *actual* output. Macroeconomics also needs a benchmark, the output the economy could sustain. The exam question that asks for "potential (natural) GDP" treats the two names as synonyms, and the course's later chapters define the **natural level of output** $Y_n$ as the output level produced when unemployment is at its natural rate (Chapter 9 and Chapter 10 derive it). Until then you can read it as *the level of GDP at which unemployment is at its normal, sustainable level, and there is no pressure on prices to speed up or slow down.* One consequence, stated in the solutions to a course exam, is that when the natural rate of unemployment falls, the natural level of output rises.

Potential GDP differs from GDP in an important way: GDP is *measured* from transactions, potential GDP must be *estimated* from a model. No firm reports it.

The **output gap** compares the two:

$$
\text{gap}_t = \frac{Y_t - Y_n}{Y_n} \times 100\% .
$$

Here $Y_t$ is real GDP and $Y_n$ is potential GDP, both in the same prices. A negative gap is a **recessionary gap**: the economy operates below potential. The 2011 exam asks how such a gap would close without government intervention, a question answered with the aggregate supply and demand model of Chapter 10.

> **Worked example 6.6: a recessionary gap**
>
> Suppose real GDP is 19,000 and potential GDP is 20,000 (billions of dollars, in the same base-year prices). Then the gap is $\dfrac{19{,}000 - 20{,}000}{20{,}000} = -0.05$, that is $-5\%$: output is 1,000 below potential, five percent of potential.

Note that this uses real GDP. Comparing nominal GDP with potential output would confuse a price rise with an output gain.

## 6.9 Assumptions, edge cases and limits

- **What GDP leaves out.** Only goods produced *this period* count: the sale of a used car or of existing shares moves ownership, not output. Unpaid work (housework, caring for family) is excluded because it is not sold on a market, even though it is valuable. Illegal and informal activity is difficult to measure. These are limitations of the *measure*, not of the arithmetic.
- **Beyond the course: taxes, depreciation, trade.** Our accounts had no taxes, no foreign sector and no wear of machines. With sales taxes, the value of output at market prices exceeds the incomes of firms' owners and workers, and the accountants must add taxes to incomes for the third way to match. With imports, the value-added route counts only the value added domestically, and final goods are counted net of the imported part. With depreciation, "gross" domestic product counts output before subtracting the wear of capital. The three-way equality holds in the full accounts after these adjustments, but the simple proof of Theorem 6.1 must be extended to include them.
- **Time-sensitive material.** The 2011 exam closes with a bonus question asking for the *current* US nominal GDP and unemployment rate. Such numbers change every quarter and are not reproduced here; the arithmetic of this chapter does not depend on them.
- **Real GDP is not welfare.** GDP says nothing about distribution, leisure, or environmental damage.
- **Index numbers are conventions.** The chain index is a sensible compromise, not "the true" real GDP; Theorem 6.3 shows a flaw that its definition cannot escape.

## 6.10 Exercises

1. **(Concept)** In the bread economy of Section 6.2, decide for each item whether it is an intermediate good, a final good, or not part of this year's GDP, and say why: (a) flour bought by the bakery; (b) flour bought by a household for baking at home; (c) a new oven bought by the bakery; (d) a used oven the bakery sells to another bakery; (e) bread worth 20 dollars baked this year and still on the shelf on 31 December; (f) bread sold to a customer abroad.
2. **(Computation)** A lumber camp, a sawmill and a furniture maker. Camp: revenue 50, no inputs, wages 35. Sawmill: revenue 130, buys lumber for 50, wages 50. Furniture maker: revenue 300, buys boards for 130, wages 110. Profit is revenue minus all expenses, and all furniture is sold to households. Compute the profits, then GDP by the final-goods, value-added and income methods. What is the sum of revenues, and by how much does it overstate GDP?
3. **(Computation)** In Exercise 2 suppose the furniture maker sells only 260 of its 300 of furniture this year. (a) Find inventory investment and GDP by the final-goods method. (b) Find the furniture maker's value added and profit, and check that the value-added GDP is the same. (c) Next year it produces 280 and sells 310. Find inventory investment and GDP.
4. **(Computation)** A one-good economy produces 80, 90 and 108 bicycles in years 1, 2, 3 at prices 300, 320 and 340 dollars. Take year 2 as the base year. Find nominal GDP, real GDP in year-2 prices, the deflator in each year, and the growth rates of nominal GDP, real GDP and the price from year 2 to year 3.
5. **(Computation)** Repeat the real-GDP calculation of Exercise 4 with year 3 as the base year. Which numbers change and which do not?
6. **(Proof)** In a one-good economy, show that the ratio of the deflator in year $t+1$ to the deflator in year $t$ equals $P_{t+1}/P_t$ whatever the base year $b$, and that the growth factor of nominal GDP equals the growth factor of real GDP times the growth factor of the deflator. Check both with Exercise 4.
7. **(Computation)** Two goods. Year 1: prices $(4, 10)$, quantities $(50, 20)$. Year 2: prices $(5, 9)$, quantities $(40, 30)$. Compute nominal GDP in both years, the old-price and new-price growth factors of real GDP, the chain growth factor from year 1 to year 2, and the Fisher (geometric-mean) factor.
8. **(Proof and computation)** For the data of Exercise 7: (a) compute the relative prices $\rho_1, \rho_2$, evaluate the right side of the identity in Theorem 6.2 and check that it equals the difference of your two growth factors. (b) Keeping the prices, find a year-2 quantity vector for which the two growth factors are equal although the relative price has changed, and check it.
9. **(Computation)** Add a year 3 to Exercise 7: prices $(6, 8)$, quantities $(35, 40)$. Compute the chain index for years 1, 2, 3 (year 1 equals 100), and compare the year-3 value with the fixed-base indexes computed at year-1 prices and at year-3 prices (each also set to 100 in year 1).
10. **(Concept)** (Adapted from Exam 1.) Explain why chain weighting is a preferable way of constructing macroeconomic time series. What problem does it help address? Use Exercise 9 in your answer.
11. **(Computation)** For the data of Exercise 7, compute the Laspeyres price index (basket of year 1) and the Paasche price index (basket of year 2) from year 1 to year 2. Verify the identity that links them to the quantity growth factors and nominal growth.
12. **(Proof)** Show that the chain growth factor $\tfrac12(L + \mathrm{Pa})$ always lies between $L$ and $\mathrm{Pa}$, and that it is never smaller than the geometric mean $\sqrt{L\,\mathrm{Pa}}$ (for positive $L$ and $\mathrm{Pa}$). Check with Exercise 7.
13. **(Computation)** For the data of Exercise 7, find the product of the link from year 1 to year 2 and the link back from year 2 to year 1, using the arithmetic chain formula, and compare with Theorem 6.3.
14. **(Application)** Nominal GDP grows 8 percent in a year while the GDP deflator rises 5 percent. (a) Find exact real growth, and compare with the approximation "8 minus 5". (b) In another year real GDP falls 1 percent while the deflator rises 5 percent. Find nominal growth.
15. **(Application)** Real GDP is 47,500 (billions, in constant prices) and potential GDP is 50,000. (a) Find the output gap in percent. (b) A reform lowers the natural rate of unemployment, raising potential GDP to 52,000 with actual output unchanged. Find the new gap.
16. **(Proof)** A production chain has $n$ firms; firm 1 uses no intermediate inputs, firm $i$ ($i \ge 2$) buys all of its inputs from firm $i-1$, and only firm $n$ sells to final buyers. Let $R_i$ be the revenue of firm $i$. Show that the sum of value added equals $R_n$. Check with Exercise 2.

### Solutions

> **Solution 6.1**
>
> (a) Intermediate: used up in making bread this year. (b) Final: bought by a household for its own use, so it is consumption. (c) Final: it is a new capital good, produced this year and not used up, so it counts as fixed investment. (d) Not part of this year's GDP: the oven was produced in an earlier year, so the sale only transfers ownership. (e) Counted: the bread was produced this year; it enters as inventory investment, $\Delta\text{Inventories} = +20$. (f) Final: the buyer is a foreign customer who uses it, so it is not an intermediate input of a domestic firm.

> **Solution 6.2**
>
> Profits: camp $50 - 0 - 35 = 15$; sawmill $130 - 50 - 50 = 30$; furniture maker $300 - 130 - 110 = 60$.
>
> Final goods: furniture, $300$.
>
> Value added: camp $50$; sawmill $130 - 50 = 80$; furniture maker $300 - 130 = 170$. Sum $50 + 80 + 170 = 300$.
>
> Incomes: camp $35 + 15 = 50$, sawmill $50 + 30 = 80$, furniture maker $110 + 60 = 170$. Equivalently wages $35 + 50 + 110 = 195$ and profits $15 + 30 + 60 = 105$, and $195 + 105 = 300$.
>
> Sum of revenues: $50 + 130 + 300 = 480$. It overstates GDP by $180 = 50 + 130$, the sales of lumber and boards.

> **Solution 6.3**
>
> (a) Final sales are $260$, unsold furniture is $300 - 260 = 40$, so $\Delta\text{Inventories} = +40$. GDP $= 260 + 40 = 300$.
>
> (b) The furniture maker's output is still $300$ and its inputs $130$, so value added is $170$. Its profit is $300 - 130 - 110 = 60$ (the unsold 40 is valued as part of output). The value-added GDP is $50 + 80 + 170 = 300$, the same as in (a).
>
> (c) $\Delta\text{Inventories} = \text{output} - \text{sales} = 280 - 310 = -30$. GDP $= 310 + (-30) = 280$, the amount actually produced this year.

> **Solution 6.4**
>
> Nominal GDP: $300 \cdot 80 = 24{,}000$; $320 \cdot 90 = 28{,}800$; $340 \cdot 108 = 36{,}720$.
>
> Real GDP in year-2 prices: $320 \cdot 80 = 25{,}600$; $28{,}800$; $320 \cdot 108 = 34{,}560$.
>
> Deflator $= 100 \times \text{nominal}/\text{real}$: year 1 $100 \cdot 24{,}000/25{,}600 = 93.75$; year 2 $100$; year 3 $100 \cdot 36{,}720/34{,}560 = 106.25$.
>
> Growth year 2 to 3: nominal $36{,}720/28{,}800 = 1.275$ (27.5 percent); real $34{,}560/28{,}800 = 1.20$ (20 percent); price $340/320 = 1.0625$ (6.25 percent). Check: $1.20 \times 1.0625 = 1.275$.

> **Solution 6.5**
>
> With year 3 as base, real GDP is $340 \cdot Q_t$: $27{,}200$, $30{,}600$, $36{,}720$. All three real GDP levels change (with year 2 as base they were $25{,}600$, $28{,}800$, $34{,}560$), and real now equals nominal in year 3 instead of year 2. The nominal GDP figures do not change. The growth factor year 2 to 3 is $36{,}720/30{,}600 = 1.20$, as in Exercise 4, and year 1 to 2 is $30{,}600/27{,}200 = 1.125$, which equals $90/80$ as before. With one good, growth rates do not depend on the base year; only levels do.

> **Solution 6.6**
>
> Deflator $= 100 \cdot P_t Q_t/(P_b Q_t) = 100 P_t/P_b$, since $Q_t$ cancels. So the ratio of deflators is $(100 P_{t+1}/P_b)/(100 P_t/P_b) = P_{t+1}/P_t$: the base price cancels. Nominal growth: $\dfrac{P_{t+1} Q_{t+1}}{P_t Q_t} = \dfrac{Q_{t+1}}{Q_t} \cdot \dfrac{P_{t+1}}{P_t}$, and real growth factor (with any fixed base) is $P_b Q_{t+1}/(P_b Q_t) = Q_{t+1}/Q_t$, so the nominal factor is the real factor times the deflator factor.
>
> Check with Exercise 4: deflator ratio $106.25/100 = 1.0625 = 340/320$. Nominal $1.275 = 1.20 \cdot 1.0625$.

> **Solution 6.7**
>
> Nominal GDP: year 1, $4 \cdot 50 + 10 \cdot 20 = 200 + 200 = 400$; year 2, $5 \cdot 40 + 9 \cdot 30 = 200 + 270 = 470$.
>
> Old prices (year 1): numerator $4 \cdot 40 + 10 \cdot 30 = 160 + 300 = 460$, denominator $400$: $L = 460/400 = 1.15$.
>
> New prices (year 2): denominator $5 \cdot 50 + 9 \cdot 20 = 250 + 180 = 430$, numerator $470$: $\mathrm{Pa} = 470/430 = 47/43 = 1.09302\ldots$.
>
> Chain: $g = \tfrac12(1.15 + 1.09302) = 1.12151\ldots$, about 12.15 percent growth. Fisher: $\sqrt{1.15 \cdot 1.09302} = \sqrt{1.25698} = 1.12115\ldots$.

> **Solution 6.8**
>
> (a) $\rho_1 = 4/10 = 0.4$, $\rho_2 = 5/9 = 0.5556$. $A = (40, 30)$, $B = (50, 20)$, so $A_1 B_2 - A_2 B_1 = 40 \cdot 20 - 30 \cdot 50 = 800 - 1500 = -700$. Then the right side of the identity is $\dfrac{(0.4 - 0.5556)(-700)}{(0.4 \cdot 50 + 20)(0.5556 \cdot 50 + 20)} = \dfrac{108.89}{40 \cdot 47.78} = 0.05698$,
>
> and $1.15 - 1.09302 = 0.05698$. ✓ (Here good 1 got *more* expensive relatively and its quantity fell relatively, so $\rho_1 < \rho_2$ and $A_1 B_2 < A_2 B_1$; both factors are negative and the product is positive, hence $L > \mathrm{Pa}$.)
>
> (b) By Theorem 6.2 both goods must grow by the same factor, e.g. 1.2: year-2 quantities $(60, 24)$. Then $L = (4 \cdot 60 + 10 \cdot 24)/400 = 480/400 = 1.2$ and $\mathrm{Pa} = (5 \cdot 60 + 9 \cdot 24)/(5 \cdot 50 + 9 \cdot 20) = 516/430 = 1.2$. Equal, although the relative price moved from 0.4 to 0.5556.

> **Solution 6.9**
>
> Year 3 nominal: $6 \cdot 35 + 8 \cdot 40 = 210 + 320 = 530$.
>
> Link 1 (from Exercise 7): $g_1 = 1.12151\ldots$.
>
> Link 2: old prices (year 2): numerator $5 \cdot 35 + 9 \cdot 40 = 175 + 360 = 535$, denominator $470$: $L = 535/470 = 1.13830$. New prices (year 3): denominator $6 \cdot 40 + 8 \cdot 30 = 240 + 240 = 480$, numerator $530$: $\mathrm{Pa} = 530/480 = 1.10417$. $g_2 = \tfrac12(1.13830 + 1.10417) = 1.12123\ldots$.
>
> Chain index: $100$; $112.15$; $112.15 \cdot 1.12123 = 125.75$.
>
> Fixed base, year-1 prices: real GDP year 1 $400$; year 3 $4 \cdot 35 + 10 \cdot 40 = 140 + 400 = 540$; index $100 \cdot 540/400 = 135.0$. Fixed base, year-3 prices: year 1 $6 \cdot 50 + 8 \cdot 20 = 300 + 160 = 460$; year 3 $530$; index $100 \cdot 530/460 = 115.22$.
>
> The three answers for year 3 are $135.0$, $115.2$ and $125.7$; the chain value lies between the two fixed-base values.

> **Solution 6.10**
>
> A fixed-base real GDP series values every year's quantities at the prices of one year. When goods have different growth rates and relative prices change, the measured growth depends on which year's prices are used: in Exercise 9 the growth from year 1 to year 3 is 35.0 percent at year-1 prices and 15.2 percent at year-3 prices, for the same economy. The base year is arbitrary, so the answer is ambiguous, and as time passes the base prices become outdated: fast-growing goods whose prices have fallen (like computers) get a weight that is too high in an old base year. Chain weighting addresses this: it computes each year-to-year growth factor as the average of the old-price and new-price measures (Section 6.6), so that the weights are always those of the two adjacent years, and it links these growth factors into a series. The base year then only fixes the units (100) and does not influence any growth rate. In Exercise 9 the chain gives 25.7 percent, between the two fixed-base figures.

> **Solution 6.11**
>
> Laspeyres price index (basket of year 1): cost at year-2 prices $5 \cdot 50 + 9 \cdot 20 = 430$, cost at year-1 prices $400$. $430/400 = 1.075$.
>
> Paasche price index (basket of year 2): cost at year-2 prices $470$, at year-1 prices $460$. $470/460 = 47/46 = 1.02174$.
>
> Identity: nominal growth $470/400 = 1.175$. Old-price quantity factor times new-price price factor: $1.15 \cdot 1.02174 = 1.175$. New-price quantity factor times old-price price factor: $1.09302 \cdot 1.075 = 1.175$. ✓

> **Solution 6.12**
>
> Suppose $L \le \mathrm{Pa}$ (the other case is the same with the roles swapped). Then $2L \le L + \mathrm{Pa} \le 2\mathrm{Pa}$, so dividing by 2, $L \le \tfrac12(L + \mathrm{Pa}) \le \mathrm{Pa}$: the average lies between them.
>
> For the second claim, $\left(\sqrt{L} - \sqrt{\mathrm{Pa}}\right)^2 \ge 0$. Expanding, $L - 2\sqrt{L\,\mathrm{Pa}} + \mathrm{Pa} \ge 0$, so $\tfrac12(L + \mathrm{Pa}) \ge \sqrt{L\,\mathrm{Pa}}$, with equality only if $L = \mathrm{Pa}$.
>
> Check with Exercise 7: $1.09302 \le 1.12151 \le 1.15$, and $1.12151 \ge 1.12115$. ✓

> **Solution 6.13**
>
> The step 1 to 2 has $L = 1.15$, $\mathrm{Pa} = 47/43$ and link $1.12151\ldots$. For the step 2 to 1 the old-price factor is $1/\mathrm{Pa} = 43/47 = 0.91489$ and the new-price factor is $1/L = 0.86957$. The link back is $\tfrac12(0.91489 + 0.86957) = 0.89223$. The product is $1.12151 \cdot 0.89223 = 1.00065$. Theorem 6.3: $(L + \mathrm{Pa})^2/(4 L\,\mathrm{Pa}) = (2.24302)^2/(4 \cdot 1.15 \cdot 1.09302) = 5.03115/5.02790 = 1.00065$. ✓ The index returns to 100.065 instead of 100.

> **Solution 6.14**
>
> (a) Real growth factor $= 1.08/1.05 = 1.028571\ldots$, so 2.857 percent. The approximation $8 - 5 = 3$ percent is slightly high, because $1.08 = 1.02857 \cdot 1.05$ involves a cross term $0.02857 \cdot 0.05 = 0.00143$.
>
> (b) Nominal growth factor $= 0.99 \cdot 1.05 = 1.0395$, so 3.95 percent, not $-1 + 5 = 4$ percent.

> **Solution 6.15**
>
> (a) $(47{,}500 - 50{,}000)/50{,}000 = -2500/50{,}000 = -0.05$: a gap of $-5\%$.
>
> (b) $(47{,}500 - 52{,}000)/52{,}000 = -4500/52{,}000 = -0.08654$: $-8.65\%$. Output has not changed, but the economy is now further from what it could produce.

> **Solution 6.16**
>
> First, firm $i-1$ (for $i \ge 2$) sells only to firm $i$: it does not sell to final buyers (only firm $n$ does), and the only firm that buys inputs from firm $i-1$ is firm $i$. So all of firm $i-1$'s revenue is spent by firm $i$ on inputs, and all of firm $i$'s inputs come from firm $i-1$; hence $M_i = R_{i-1}$ for $i \ge 2$, and $M_1 = 0$. Value added of firm $i$ is $R_i - M_i$. So $\text{VA}_1 = R_1$ and $\text{VA}_i = R_i - R_{i-1}$. The sum is $R_1 + (R_2 - R_1) + (R_3 - R_2) + \cdots + (R_n - R_{n-1}) = R_n$, because each $R_i$ with $i < n$ appears once with a plus sign and once with a minus sign (a telescoping sum). Firm $n$ sells only final goods, so $R_n$ is the value of final goods.
>
> Check with Exercise 2: $R = (50, 130, 300)$; $\text{VA} = 50, 130 - 50, 300 - 130 = 50, 80, 170$, sum $300 = R_3$. ✓

## 6.11 Summary

GDP is a single number for the output of a whole economy in one period, and it can be reached by three routes that must give the same total: the value of final goods (intermediate goods are excluded to avoid double counting), the sum of each firm's value added (revenue minus intermediate inputs), and the sum of incomes (wages plus profits). The agreement is an accounting identity: value added is income firm by firm, and intermediate sales cancel in the total (Theorem 6.1). Output that is produced but not sold counts as inventory investment, so $\text{GDP} = \text{final sales} + \Delta\text{Inventories}$.

Nominal GDP values quantities at current prices; real GDP values them at the prices of a fixed base year. With one good, growth does not depend on the base year. With several goods it does: old prices and new prices give different growth factors in general. With two goods they are equal only if the relative price is unchanged or both quantities grow at the same rate (Theorem 6.2); with more goods the corresponding conditions (all relative prices unchanged, or all quantities growing at the same rate) are still sufficient, but no longer necessary: the two factors can also coincide by accident. The chain index takes the average of the two growth factors each year and links them into a series set to 100 in an arbitrary year, so weights are always recent and the base year only normalises. It is a compromise and not a perfect measure (Theorem 6.3).

Remember:

- GDP counts final goods, or equivalently value added, or equivalently incomes; revenue counts intermediate goods repeatedly.
- Nominal growth factor = real growth factor times price (deflator) growth factor.
- Two goods: $L \ne \mathrm{Pa}$ unless the relative price is unchanged or growth rates are equal.
- Chain growth factor: $g = \tfrac12(L + \mathrm{Pa})$; index$_{t+1}$ = index$_t \times g$.
- Potential GDP is estimated, not measured; the output gap is $(Y - Y_n)/Y_n$.

## Sources

Course: MIT OpenCourseWare 14.02 Principles of Macroeconomics, Spring 2014, https://ocw.mit.edu/courses/14-02-principles-of-macroeconomics-spring-2014/.

- Lecture notes 1, "Macroeconomics: Intro and the IS-LM Model" (the three ways of measuring GDP, nominal and real GDP, the chain index, inventories, investment).
- Exam 1 (F11 edition), questions 1 and 2 (definitions of GDP, potential GDP and investment; chain weighting). Exercise 10 is adapted from question 2. The bonus question on the then-current US unemployment rate and nominal GDP is time-sensitive and is not used.
- Exam 2 solutions (natural level of output increases when the natural rate of unemployment falls).

Supplementary, author-written (not from the course notes): the Laspeyres, Paasche and Fisher terminology, the proofs of Theorems 6.2 and 6.3, the discussion of the CPI and the GDP deflator in Section 6.7, and the remarks on taxes, depreciation and trade in Section 6.9. All numerical examples are original.
