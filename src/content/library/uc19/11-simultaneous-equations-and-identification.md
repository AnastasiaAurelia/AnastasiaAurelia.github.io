## 11.1 A regression that answers no question

Every weekday before dawn, wholesale fish dealers in New York used to sell whiting, a cheap white fish, to shop owners and restaurant buyers at the Fulton Fish Market. Economists have studied this market closely because it is close to a textbook market: many buyers, many sellers, one fairly uniform product, and a price that changes from day to day. The last problem set of 14.32 hands students data from Kathryn Graddy's study of this market and asks them to estimate how sensitive the demand for whiting is to its price.

Suppose you have, for each of a hundred days, the average price $p$ and the quantity sold $q$. The obvious first step is to plot $q$ against $p$ and fit a regression line. Whatever slope you get, ask: *what is it the slope of?* A demand curve tells you how much buyers would purchase at each price, holding everything else about buyers fixed. A supply curve tells you how much dealers would sell at each price, holding everything else about sellers fixed. But each point in your plot is neither a point "on demand" nor a point "on supply". It is the *intersection* of that day's demand curve with that day's supply curve: the price and quantity at which buyers and sellers agreed. If both curves move around from day to day, the cloud of intersections need not lie along either of them. The regression line through the cloud is then a mixture of the two curves, and it answers no question anyone wanted to ask.

This is not a small technical worry. It is the reason a whole unit of the course, "Simultaneous equation models", exists, and it is a third example of the problem met in Chapters 9 and 10: a regressor correlated with the error term. In Chapter 9 the regressor (schooling) was correlated with the error because an omitted variable (ability) affected both. In Chapter 10 the regressor was measured with noise. Here the regressor (price) is correlated with the error because price is *determined by* the quantity equation itself, together with a second equation. Price and quantity are determined *simultaneously*.

The questions of this chapter follow the course's topic list for its first lecture on simultaneous equations: why economists want *structural* models at all; why ordinary least squares fails on them (*simultaneous equations bias*); when the structural parameters can be recovered from data at all (*the identification problem*); how the structure relates to the *reduced form*; and how to estimate an exactly identified system by *indirect least squares*. We then use the fish market to ask what must be true for daily shifts in quantity to identify the supply curve, how to test that with more than one shifter, and what an instrumental variables estimate means when the demand curve is not a straight line. Chapter 12 continues with two-stage least squares, which the course takes up in its second lecture on simultaneous equations.

## 11.2 Structural models: what they are and why economists want them

### Equations with a ceteris paribus meaning

A **structural equation** describes how one group of decision makers responds to the variables it takes as given. The demand equation for whiting describes buyers: how many pounds they want to buy at each price, given the weather, the day of the week, their customers' tastes and so on. The supply equation describes dealers: how many pounds they are willing to sell at each price, given their catch, their costs, and so on. Each equation has a *ceteris paribus* ("other things equal") interpretation on its own. If you could hold everything else fixed and set the price yourself, the demand equation would tell you how much buyers would take.

The parameters of these equations are called **structural parameters**. They are causal parameters in exactly the sense of Chapters 4 and 9: the slope of the demand curve is the effect on quantity demanded of an increase in price, other things equal. What makes the setting special is that in the market nobody sets the price from outside. The price is whatever makes the two equations hold at once. A structural model is the whole system: several equations, each with its own causal meaning, linked by an equilibrium condition.

A useful test of whether an equation is structural is to ask whether it would still be true if the other equations changed. The demand for whiting does not depend on how dealers set their prices; if a new regulation changed the dealers' costs, buyers would still respond to price as before. Each structural equation should be *autonomous* in this sense. A relationship that mixes the two sides of the market (we shall meet one, the "mongrel" equation of Section 11.5) would change whenever either side changed, and is not structural.

### Endogenous and exogenous variables

In a simultaneous equations model the variables fall into two groups.

> **Definition 11.1 (endogenous and exogenous variables)**
>
> A variable is **endogenous** in a system of equations if its value is determined by the system: it is a solution of the equations. A variable is **exogenous** if it is determined outside the system and is uncorrelated with every structural error term.

In the market, price and quantity are endogenous: they are the equilibrium. The weather at sea, which affects how much fish the boats bring in, is exogenous in a model of a single day's trading: nothing that buyers or dealers do on the dock changes the wind. Note that this use of "endogenous" agrees with the one in Chapter 9. There, a regressor was called endogenous if it was correlated with the error. Here, a variable determined by the system will, as Section 11.4 proves, almost always be correlated with the errors of the equations it appears in. The two meanings describe the same problem from two angles.

### What structural parameters are for

Why not settle for describing the data? Because many questions economists are asked are about situations that have not happened yet, and only the structure can answer them.

> **Worked example 11.1: who pays a tax on fish?**
>
> Suppose (with invented numbers that we shall use throughout the chapter) that demand and supply for whiting on an ordinary day are
>
> $q = 20 - 4p$ and $q = 2 + 6p$,
>
> with $q$ in thousands of pounds and $p$ in dollars per pound. The equilibrium sets $20 - 4p = 2 + 6p$, so $10p = 18$, $p = 1.80$ and $q = 20 - 4(1.80) = 12.8$ thousand pounds. Check on the supply side: $2 + 6(1.80) = 12.8$.
>
> Now the city imposes a tax of $t$ dollars per pound, paid by the dealers. A dealer who sells at price $p$ keeps only $p - t$, so supply becomes $q = 2 + 6(p - t)$. The new equilibrium solves $20 - 4p = 2 + 6p - 6t$, that is, $10p = 18 + 6t$, so
>
> $p = 1.80 + 0.6t$.
>
> Buyers pay 60 cents more for every dollar of tax; dealers' net price $p - t = 1.80 - 0.4t$ falls by 40 cents. Quantity falls by $4 \times 0.6 = 2.4$ thousand pounds per dollar of tax. A 10-cent tax raises the price by 6 cents and cuts sales by 240 pounds a day.
>
> In general, if the demand slope is $\alpha_1 < 0$ and the supply slope is $\beta_1 > 0$, the same algebra gives a buyers' share of $\beta_1/(\beta_1 - \alpha_1)$, here $6/(6 + 4) = 0.6$. The answer needs *both* slopes. No such tax has ever been levied, so no data set contains its effect; only a model of how each side of the market behaves can predict it.

Tax incidence is one example of a general pattern. Predicting the effect of a fishing quota, a subsidy for fuel, a minimum wage, or a merger between two sellers all require knowing how each side of a market responds to price. The same is true outside markets. Here are two systems that the course's main text (Wooldridge, Chapter 16) treats in the same framework; we describe them in our own words.

- Labour markets: hours of work supplied by workers rise with the wage, hours demanded by employers fall with it, and the observed wage and hours are an equilibrium.
- Police and crime: more police may reduce crime, but cities with more crime hire more police, so a regression of crime on police mixes the two relationships.

The course's topic list names "the use of structural models" as the first item of the unit. The point of that item is the one in Worked example 11.1: structural parameters are what we need for prediction under changed circumstances, and they are exactly what a naive regression does not deliver.

## 11.3 The supply and demand model

### The generic model

The recitation notes for the course's simultaneous equations unit start from a "generic model" of a market. We write it as

$$
\begin{aligned}
\text{demand:}\quad q^d &= \alpha_0 + \alpha_1 p + \alpha_2 x + \varepsilon\\
\text{supply:}\quad q^s &= \beta_0 + \beta_1 p + \beta_2 z + \nu\\
\text{equilibrium:}\quad q^s &= q^d .
\end{aligned}
$$

Every symbol deserves a sentence.

- $q^d$ and $q^s$ are the quantities demanded and supplied; $p$ is the price. In the equilibrium both quantities equal the observed quantity $q$.
- $\alpha_1$ is the slope of the demand curve (expected to be negative) and $\beta_1$ the slope of the supply curve (expected to be positive). These are the parameters we most want.
- $x$ is an observed **demand shifter**: a variable that moves the demand curve but does not appear in the supply equation, for instance whether the day falls just before a holiday when restaurants stock up. Its coefficient is $\alpha_2$.
- $z$ is an observed **supply shifter**: a variable that moves the supply curve but does not appear in the demand equation, for instance a storm at sea that reduces the catch. Its coefficient is $\beta_2$.
- $\varepsilon$ and $\nu$ are unobserved demand and supply shocks, with mean zero. We assume $x$ and $z$ are exogenous: uncorrelated with both $\varepsilon$ and $\nu$. We allow $\varepsilon$ and $\nu$ to be correlated with each other unless we say otherwise.

The most important feature of the model is what it leaves *out*. The supply shifter $z$ is missing from the demand equation, and the demand shifter $x$ is missing from the supply equation. These omissions are called **exclusion restrictions**, and Section 11.5 shows that they are what makes the slopes recoverable. They are economic claims, not conveniences: storms at sea should not change how much fish a restaurant wants at a given price, and holidays should not change how much fish a dealer is willing to sell at a given price. When they fail, everything that follows fails.

In empirical work on the fish market quantities and prices are usually in logarithms, so that the slopes are elasticities: $\alpha_1$ is then the percentage change in quantity demanded for a one percent rise in price. The algebra is identical, so we keep the variables in levels for the worked examples, where it is easier to see what is going on.

### Solving for the equilibrium

Given $x$, $z$ and the shocks, the market price and quantity are the solution of the two equations with $q^d = q^s = q$. Set the right-hand sides equal:

$$
\alpha_0 + \alpha_1 p + \alpha_2 x + \varepsilon = \beta_0 + \beta_1 p + \beta_2 z + \nu .
$$

Collect the terms in $p$ on the right and everything else on the left:

$$
\alpha_0 - \beta_0 + \alpha_2 x - \beta_2 z + \varepsilon - \nu = (\beta_1 - \alpha_1)\,p .
$$

Write $\Delta = \beta_1 - \alpha_1$ for the difference of the slopes. With downward-sloping demand and upward-sloping supply, $\Delta > 0$; all we really need is $\Delta \ne 0$, which says that the curves are not parallel and so cross exactly once. Dividing by $\Delta$:

$$
p = \frac{\alpha_0 - \beta_0}{\Delta} + \frac{\alpha_2}{\Delta}\,x - \frac{\beta_2}{\Delta}\,z + \frac{\varepsilon - \nu}{\Delta} .
$$

To find $q$, substitute this price into the demand equation, $q = \alpha_0 + \alpha_1 p + \alpha_2 x + \varepsilon$, and simplify each group of terms separately. The constant is $\alpha_0 + \alpha_1(\alpha_0 - \beta_0)/\Delta = (\alpha_0\Delta + \alpha_1\alpha_0 - \alpha_1\beta_0)/\Delta$, and since $\alpha_0\Delta + \alpha_1\alpha_0 = \alpha_0(\beta_1 - \alpha_1 + \alpha_1) = \alpha_0\beta_1$, it equals $(\alpha_0\beta_1 - \alpha_1\beta_0)/\Delta$. The coefficient on $x$ is $\alpha_1\alpha_2/\Delta + \alpha_2 = \alpha_2(\alpha_1 + \beta_1 - \alpha_1)/\Delta = \alpha_2\beta_1/\Delta$. The coefficient on $z$ is $-\alpha_1\beta_2/\Delta$. The error is $\alpha_1(\varepsilon - \nu)/\Delta + \varepsilon = (\alpha_1\varepsilon - \alpha_1\nu + \beta_1\varepsilon - \alpha_1\varepsilon)/\Delta = (\beta_1\varepsilon - \alpha_1\nu)/\Delta$. So

$$
q = \frac{\alpha_0\beta_1 - \alpha_1\beta_0}{\Delta} + \frac{\alpha_2\beta_1}{\Delta}\,x - \frac{\alpha_1\beta_2}{\Delta}\,z + \frac{\beta_1\varepsilon - \alpha_1\nu}{\Delta} .
$$

A sanity check: substituting the price into the *supply* equation must give the same $q$. The coefficient on $z$ from supply is $\beta_1(-\beta_2/\Delta) + \beta_2 = \beta_2(\Delta - \beta_1)/\Delta = -\alpha_1\beta_2/\Delta$, which agrees. (Exercise 13 asks you to check the other terms.)

These two equations express each endogenous variable in terms of exogenous variables and shocks only. They are the **reduced form** of the model, the subject of Section 11.6. For now, read off three facts that drive the rest of the chapter.

1. The price depends on *both* shocks: a positive demand shock $\varepsilon$ raises it (coefficient $1/\Delta > 0$) and a positive supply shock $\nu$ lowers it.
2. A demand shifter moves price and quantity in the same direction (coefficients $\alpha_2/\Delta$ and $\alpha_2\beta_1/\Delta$ have the same sign when $\beta_1 > 0$): the equilibrium slides *along the supply curve*.
3. A supply shifter moves them in opposite directions (coefficients $-\beta_2/\Delta$ and $-\alpha_1\beta_2/\Delta$ have opposite signs when $\alpha_1 < 0$): the equilibrium slides *along the demand curve*.

> **Worked example 11.2: the reduced form of the fish market**
>
> Extend Worked example 11.1 with shifters. Let $x = 1$ on days before a holiday and $z = 1$ on days after a storm at sea, and take
>
> $q^d = 20 - 4p + 3x + \varepsilon$, $\quad q^s = 2 + 6p - 5z + \nu$.
>
> So $\alpha_0 = 20$, $\alpha_1 = -4$, $\alpha_2 = 3$, $\beta_0 = 2$, $\beta_1 = 6$, $\beta_2 = -5$ (a storm cuts supply by 5 thousand pounds at any price), and $\Delta = 6 - (-4) = 10$.
>
> Price equation: constant $(20 - 2)/10 = 1.8$; coefficient on $x$: $3/10 = 0.3$; on $z$: $-(-5)/10 = 0.5$; error $(\varepsilon - \nu)/10$.
>
> Quantity equation: constant $(20 \times 6 - (-4)\times 2)/10 = 128/10 = 12.8$; coefficient on $x$: $3 \times 6/10 = 1.8$; on $z$: $-(-4)(-5)/10 = -2$; error $(6\varepsilon + 4\nu)/10$.
>
> So $p = 1.8 + 0.3x + 0.5z + (\varepsilon - \nu)/10$ and $q = 12.8 + 1.8x - 2z + (6\varepsilon + 4\nu)/10$.
>
> Read them in words. A holiday raises the price by 30 cents and the quantity by 1.8 thousand pounds: the demand curve shifted right along an upward-sloping supply curve, and $1.8/0.3 = 6$ is the supply slope. A storm raises the price by 50 cents and *lowers* the quantity by 2 thousand pounds: the supply curve shifted left along a downward-sloping demand curve, and $-2/0.5 = -4$ is the demand slope. Hold on to these two ratios; they are the whole of Section 11.7.
>
> Check one equilibrium directly. On a storm day with no holiday and no shocks, demand is $20 - 4p$ and supply is $2 + 6p - 5 = 6p - 3$. They are equal when $10p = 23$, $p = 2.3$, and then $q = 20 - 9.2 = 10.8$. The reduced form gives $p = 1.8 + 0.5 = 2.3$ and $q = 12.8 - 2 = 10.8$.

## 11.4 Simultaneous equations bias

### Price is correlated with both errors

Now suppose you estimate the demand equation by OLS: regress $q$ on $p$ (and $x$). Chapter 9 gave the result we need. In a regression $q = \alpha_0 + \alpha_1 p + \varepsilon$ with one regressor, the OLS slope converges in probability to

$$
\operatorname*{plim}\hat\alpha_{1,OLS} = \alpha_1 + \frac{\operatorname{Cov}(p, \varepsilon)}{\operatorname{Var}(p)} ,
$$

so OLS is consistent only if the regressor is uncorrelated with the error. The reduced form shows that it is not. Price contains the term $(\varepsilon - \nu)/\Delta$, so a day with unusually high demand is also a day with an unusually high price. This is the **simultaneous equations bias** (also called *simultaneity bias*): OLS on a structural equation is inconsistent because the right-hand-side endogenous variable is partly determined by that equation's own error.

To see the bias in its cleanest form, drop the shifters for a moment (set $\alpha_2 = \beta_2 = 0$), so that

$$
q = \alpha_0 + \alpha_1 p + \varepsilon, \qquad q = \beta_0 + \beta_1 p + \nu ,
$$

and assume for now that the demand and supply shocks are uncorrelated, with variances $\sigma_\varepsilon^2 = \operatorname{Var}(\varepsilon)$ and $\sigma_\nu^2 = \operatorname{Var}(\nu)$. From the reduced form, $p = (\alpha_0 - \beta_0)/\Delta + (\varepsilon - \nu)/\Delta$.

> **Theorem 11.1 (simultaneity bias with uncorrelated shocks)**
>
> In the market model without shifters, with $\Delta = \beta_1 - \alpha_1 \ne 0$, $\operatorname{Cov}(\varepsilon, \nu) = 0$ and $\sigma_\varepsilon^2 + \sigma_\nu^2 > 0$, the OLS slope from regressing $q$ on $p$ in a random sample converges in probability to $\operatorname*{plim}\hat b_{OLS} = \dfrac{\sigma_\nu^2\,\alpha_1 + \sigma_\varepsilon^2\,\beta_1}{\sigma_\varepsilon^2 + \sigma_\nu^2}$,
>
> a weighted average of the demand and supply slopes. The weight on the demand slope is the share of the price variation that comes from supply shocks.

**Proof.** Constants do not affect covariances, and the shocks are uncorrelated, so

$$
\operatorname{Var}(p) = \frac{\operatorname{Var}(\varepsilon - \nu)}{\Delta^2} = \frac{\sigma_\varepsilon^2 + \sigma_\nu^2}{\Delta^2},
\qquad
\operatorname{Cov}(p, \varepsilon) = \frac{\operatorname{Cov}(\varepsilon - \nu,\ \varepsilon)}{\Delta} = \frac{\sigma_\varepsilon^2}{\Delta} .
$$

By the formula above, the probability limit of the slope is

$$
\alpha_1 + \frac{\sigma_\varepsilon^2/\Delta}{(\sigma_\varepsilon^2 + \sigma_\nu^2)/\Delta^2} = \alpha_1 + \frac{\sigma_\varepsilon^2}{\sigma_\varepsilon^2 + \sigma_\nu^2}\,\Delta = \alpha_1 + \frac{\sigma_\varepsilon^2}{\sigma_\varepsilon^2 + \sigma_\nu^2}\,(\beta_1 - \alpha_1) .
$$

Writing $\alpha_1 = \alpha_1(\sigma_\varepsilon^2 + \sigma_\nu^2)/(\sigma_\varepsilon^2 + \sigma_\nu^2)$ and collecting terms gives the weighted average in the theorem. ∎

The same answer comes out if you think of the regression as an attempt to estimate *supply*: $\operatorname{Cov}(p, \nu) = -\sigma_\nu^2/\Delta$, so the probability limit is also $\beta_1 - \sigma_\nu^2\Delta/(\sigma_\varepsilon^2 + \sigma_\nu^2)$, which is the same weighted average. This is as it must be: the regression of $q$ on $p$ is one number, and it does not know which curve you hoped it would estimate.

The theorem says three things.

- **The bias of OLS as an estimate of demand is positive**, $\Delta\,\sigma_\varepsilon^2/(\sigma_\varepsilon^2 + \sigma_\nu^2) > 0$: OLS makes demand look less price-sensitive than it is, because high-demand days are high-price days. As an estimate of supply, the bias is negative.
- **The extreme cases are informative.** If only supply shocks move the market ($\sigma_\varepsilon^2 = 0$), the weight on $\alpha_1$ is 1: the supply curve slides up and down a fixed demand curve, and every equilibrium lies on demand. If only demand shocks move the market, OLS recovers the supply slope. Section 11.5 builds the whole theory of identification on this observation.
- **In between, the slope can have either sign.** With equal shock variances, OLS converges to $(\alpha_1 + \beta_1)/2$, which is positive whenever $\beta_1 > -\alpha_1$, that is, whenever the supply slope is larger in absolute value than the demand slope. A researcher who regressed quantity on price could then "find" an upward-sloping demand curve.

> **Worked example 11.3: how far off is OLS?**
>
> Take the slopes of Worked example 11.1, $\alpha_1 = -4$ and $\beta_1 = 6$ (so $\Delta = 10$), and suppose the daily demand and supply shocks are uncorrelated with $\sigma_\varepsilon^2 = 1$ and $\sigma_\nu^2 = 4$ (supply shocks are larger, as one might expect in a market at the mercy of the weather).
>
> The price variance is $\operatorname{Var}(p) = (1 + 4)/10^2 = 0.05$, so the price has a standard deviation of about 22 cents. The covariance of price with the demand shock is $\operatorname{Cov}(p, \varepsilon) = 1/10 = 0.1$, a correlation of $0.1/\sqrt{0.05 \times 1} \approx 0.447$.
>
> OLS converges to $-4 + 0.1/0.05 = -4 + 2 = -2$. Equivalently, by the theorem, $0.8 \times (-4) + 0.2 \times 6 = -3.2 + 1.2 = -2$. As an estimate of supply: $\operatorname{Cov}(p, \nu) = -4/10 = -0.4$, so the limit is $6 + (-0.4)/0.05 = 6 - 8 = -2$. The same number again.
>
> The OLS slope is half the true demand slope. If you used it in the tax calculation of Worked example 11.1 as if it were the demand slope (keeping the true supply slope), you would predict a buyers' share of $6/(6 + 2) = 0.75$ instead of $0.6$.
>
> If instead the shocks had equal variances, $\sigma_\varepsilon^2 = \sigma_\nu^2 = 1$, OLS would converge to $0.5 \times (-4) + 0.5 \times 6 = 1$: a demand curve that slopes the wrong way.

The figure shows this example. Two hundred simulated days are drawn from the model; each dot is the equilibrium of one day. The solid lines are the average demand and supply curves, crossing at $(1.80, 12.8)$. The dots form a tilted cloud around that crossing, and the dashed OLS line fitted through them has slope close to $-2$, shallower than demand and not remotely like supply. Notice that no dot lies on either curve, except by accident: each dot sits on its own day's curves, which are shifted copies of the solid ones.

<!-- visual:f11-1 -->

### Correlated shocks and the general formula

Nothing forces demand and supply shocks to be uncorrelated. A cold snap may raise demand for fish soup and also keep some boats in port. Allowing a covariance $\sigma_{\varepsilon\nu} = \operatorname{Cov}(\varepsilon, \nu)$, the same steps give $\operatorname{Var}(p) = (\sigma_\varepsilon^2 + \sigma_\nu^2 - 2\sigma_{\varepsilon\nu})/\Delta^2$ and $\operatorname{Cov}(p, \varepsilon) = (\sigma_\varepsilon^2 - \sigma_{\varepsilon\nu})/\Delta$, so

$$
\operatorname*{plim}\hat b_{OLS} = \frac{(\sigma_\nu^2 - \sigma_{\varepsilon\nu})\,\alpha_1 + (\sigma_\varepsilon^2 - \sigma_{\varepsilon\nu})\,\beta_1}{\sigma_\varepsilon^2 + \sigma_\nu^2 - 2\sigma_{\varepsilon\nu}} .
$$

The two weights still add up to one, but one of them can now be negative, so the OLS slope need not even lie between the two true slopes (Exercise 12). The lesson of the uncorrelated case survives: OLS estimates a blend whose recipe depends on the relative sizes of the shocks, which are nuisance quantities with no economic interest.

Adding the shifters $x$ and $z$ to the regression does not cure the problem. In the full model, price still contains $(\varepsilon - \nu)/\Delta$, and controlling for $x$ removes only the part of price that moves with $x$. Whatever the controls, the remaining variation in price still contains $(\varepsilon - \nu)/\Delta$, whose covariance with the demand shock is $(\sigma_\varepsilon^2 - \sigma_{\varepsilon\nu})/\Delta$. So the coefficient on price in a regression of $q$ on $p$ and $x$ is still inconsistent for $\alpha_1$ (unless the two shocks happen to be correlated in exactly the way that makes $\sigma_\varepsilon^2 = \sigma_{\varepsilon\nu}$; with uncorrelated shocks, whenever $\sigma_\varepsilon^2 > 0$). What the shifters *can* do is supply a different kind of variation in price, variation that has nothing to do with the shocks. That is the subject of the next section.

## 11.5 The identification problem

### What it means for a parameter to be identified

Section 11.4 showed that one particular estimator, OLS, fails. A deeper question is whether *any* method could succeed. Imagine that you had not a hundred days of data but infinitely many, so that you knew the joint distribution of price, quantity and the shifters exactly: every mean, variance and covariance. Could you then work out the demand slope? If not, no amount of cleverness with a finite sample will help, and there is no point in discussing estimators.

> **Definition 11.2 (identification)**
>
> A **structure** is a complete specification of the model: values of all the structural parameters and the distribution of the structural errors. Two structures are **observationally equivalent** if they imply the same joint distribution of all the observed variables. A structural parameter is **identified** if it takes the same value in every structure that is observationally equivalent to the true one, so that the distribution of the observed data determines it uniquely.

Identification is a property of the model and the population, not of a sample or of an estimator. It comes logically first: if a parameter is identified, we can then look for a consistent estimator of it; if it is not, there is none.

An analogy helps. Think of the structural parameters as unknowns and of the features of the data distribution (means, variances, covariances, regression coefficients) as equations that the unknowns must satisfy. Identification asks whether the equations have a unique solution for the unknown you care about. Like any system of equations, it can fail in two ways: too few equations for the number of unknowns, or equations that look different but carry the same information. The analogy breaks down in one place: here some "equations" are not available at any price. No data set reveals what a market would have done at a price it never reached, or which part of a day's price movement came from buyers and which from sellers, unless the model itself says so.

### Two structures, one data set

Here is the identification problem in its starkest form.

> **Worked example 11.4: two markets that look identical**
>
> Consider the market without shifters, with uncorrelated shocks. Structure A is the market of Worked example 11.3: $\alpha_1 = -4$, $\beta_1 = 6$, $\sigma_\varepsilon^2 = 1$, $\sigma_\nu^2 = 4$, with $\alpha_0 = 20$ and $\beta_0 = 2$.
>
> From the reduced form, $p - 1.8 = (\varepsilon - \nu)/10$ and $q - 12.8 = (6\varepsilon + 4\nu)/10$. So the observable second moments are
>
> $\operatorname{Var}(p) = (1 + 4)/100 = 0.05$, $\quad\operatorname{Cov}(p, q) = (6 \times 1 - 4 \times 4)/100 = -0.1$, $\quad\operatorname{Var}(q) = (36 \times 1 + 16 \times 4)/100 = 1$,
>
> with means $1.8$ and $12.8$. (In the covariance, $\operatorname{Cov}(\varepsilon - \nu,\ 6\varepsilon + 4\nu) = 6\sigma_\varepsilon^2 - 4\sigma_\nu^2$ because the cross terms vanish.)
>
> Structure B has $\alpha_1 = -5$, $\beta_1 = 10/3$, $\sigma_\varepsilon^2 = 5/4$, $\sigma_\nu^2 = 20/9$. Its slope difference is $\Delta = 10/3 + 5 = 25/3$, so $\Delta^2 = 625/9$. Its reduced-form errors are $(\varepsilon - \nu)/\Delta$ for price and $(\beta_1\varepsilon - \alpha_1\nu)/\Delta = (\tfrac{10}{3}\varepsilon + 5\nu)/\Delta$ for quantity. Then
>
> $\operatorname{Var}(p) = \dfrac{5/4 + 20/9}{625/9} = \dfrac{125/36}{625/9} = 0.05$,
>
> $\operatorname{Cov}(p, q) = \dfrac{\tfrac{10}{3}\cdot\tfrac54 - 5\cdot\tfrac{20}{9}}{625/9} = \dfrac{-125/18}{625/9} = -0.1$,
>
> $\operatorname{Var}(q) = \dfrac{\tfrac{100}{9}\cdot\tfrac54 + 25\cdot\tfrac{20}{9}}{625/9} = \dfrac{625/9}{625/9} = 1$.
>
> Choosing $\alpha_0 = 12.8 + 5 \times 1.8 = 21.8$ and $\beta_0 = 12.8 - \tfrac{10}{3}\times 1.8 = 6.8$ makes the means $1.8$ and $12.8$ as well. If the shocks are normally distributed, a normal distribution is pinned down by its means, variances and covariance, so the two structures produce *exactly* the same distribution of $(p, q)$. No data, however plentiful, can tell a demand slope of $-4$ from one of $-5$. The tax calculation of Worked example 11.1 would give a buyers' share of $0.6$ in structure A and $(10/3)/(25/3) = 0.4$ in structure B.

The counting behind this example is simple. The data on $(p, q)$ supply five numbers: two means, two variances, one covariance. The structure has six unknowns even with uncorrelated shocks: $\alpha_0, \alpha_1, \beta_0, \beta_1, \sigma_\varepsilon^2, \sigma_\nu^2$ (seven if the shocks may be correlated). Five equations cannot pin down six unknowns, and a whole one-dimensional family of structures fits the data. In this family the OLS slope $-2$ is always the weighted average of Theorem 11.1. With uncorrelated shocks, and with $\alpha_1 < \beta_1$, all the data can tell you is that the demand slope is below $-2$ and the supply slope above $-2$; Exercise 14 explores this.

### Shifting curves trace out the other curve

Section 11.4 found that if only supply shocks move the market, every equilibrium lies on the demand curve. Observed shifters let us exploit this idea even when both curves move. A storm moves the supply curve. If the storm does not move the demand curve, then the *difference* between stormy and calm days is a pure movement of supply, and the equilibrium moves along demand. Comparing average price and quantity on stormy and calm days therefore traces out the demand curve, even though on any single day both curves are hit by unobserved shocks.

The figure makes the point with the reduced form of Worked example 11.2, with the unobserved shocks set to zero. In the left panel only the storm dummy varies: supply shifts left by 5, and the two equilibria $(1.8, 12.8)$ and $(2.3, 10.8)$ lie on the demand curve, whose slope $-2/0.5 = -4$ can be read off. In the middle panel only the holiday dummy varies: demand shifts right by 3, and the equilibria $(1.8, 12.8)$ and $(2.1, 14.6)$ lie on the supply curve, slope $1.8/0.3 = 6$. In the right panel both vary, giving four equilibria; joining the points that differ only in the storm dummy gives two parallel segments of slope $-4$, and joining the points that differ only in the holiday gives two segments of slope 6.

<!-- visual:f11-2 -->

The idea is old. It was set out in 1927 by Elmer Working in an article with the pointed title "What do statistical 'demand curves' show?". The modern language for it is the exclusion restriction, and the next subsection turns the picture into a proof.

### Mongrel equations and the exclusion restriction

Here is a way to see exactly what an exclusion restriction buys. Take the market model of Section 11.3 and form a weighted combination of its two equations: $\lambda$ times the demand equation plus $1 - \lambda$ times the supply equation, for some number $\lambda$. Since both equations hold at the equilibrium, so does the combination:

$$
q = \big[\lambda\alpha_0 + (1 - \lambda)\beta_0\big] + \big[\lambda\alpha_1 + (1 - \lambda)\beta_1\big]\,p + \lambda\alpha_2\,x + (1 - \lambda)\beta_2\,z + \big[\lambda\varepsilon + (1 - \lambda)\nu\big] .
$$

This is sometimes called a *mongrel* equation: it is part demand, part supply. It holds for every day in the data. Its error is a combination of the two shocks and is uncorrelated with $x$ and $z$. If nothing in the model distinguished it from the demand equation, the data could never tell us which value of $\lambda$ gives the true demand curve, and the "demand slope" could be any value $\lambda\alpha_1 + (1 - \lambda)\beta_1$.

What distinguishes it is the term $(1 - \lambda)\beta_2 z$. The demand equation, by assumption, does not contain $z$. If $\beta_2 \ne 0$, the mongrel equation contains $z$ unless $\lambda = 1$, so the only combination that has the form of a demand equation is the demand equation itself. If $\beta_2 = 0$, the term disappears for every $\lambda$, and every mongrel looks like a legitimate demand equation. This is the content of the next theorem.

> **Theorem 11.2 (identification in the two-equation market model)**
>
> In the model of Section 11.3, suppose $\Delta = \beta_1 - \alpha_1 \ne 0$, the shifters $x$ and $z$ are uncorrelated with both shocks, and $1$, $x$, $z$ are not perfectly collinear: neither shifter is constant or an exact linear function of the other (so that the regression of $(p, q)$ on a constant, $x$ and $z$ is well defined). Allow the shocks to have any variances and any covariance. Then:
>
> 1. If $\beta_2 \ne 0$, every parameter of the demand equation is identified, and $\alpha_1 = \pi_{qz}/\pi_{pz}$, where $\pi_{pz}$ and $\pi_{qz}$ are the population regression coefficients on $z$ in the regressions of $p$ and $q$ on a constant, $x$ and $z$.
> 2. If $\beta_2 = 0$, the demand slope $\alpha_1$ is not identified.
>
> The same statements hold for the supply equation with $\alpha_2$ in place of $\beta_2$: supply is identified if and only if the demand equation contains an exogenous variable, with a nonzero coefficient, that the supply equation excludes.

**Proof.** (1) The reduced form of Section 11.3 writes $p$ and $q$ as linear functions of $1$, $x$, $z$ plus errors $(\varepsilon - \nu)/\Delta$ and $(\beta_1\varepsilon - \alpha_1\nu)/\Delta$. These errors are combinations of $\varepsilon$ and $\nu$, which are uncorrelated with $x$ and $z$, and they have mean zero. So they satisfy the conditions that define population regression errors (Chapter 4): the reduced-form coefficients are the population regression coefficients of $p$ and $q$ on $1$, $x$ and $z$, which are determined by the distribution of the observed data. In particular $\pi_{pz} = -\beta_2/\Delta$ and $\pi_{qz} = -\alpha_1\beta_2/\Delta$. When $\beta_2 \ne 0$, $\pi_{pz} \ne 0$ and we may divide: $\pi_{qz}/\pi_{pz} = \alpha_1$. Then $\alpha_2 = \pi_{qx} - \alpha_1\pi_{px}$ and $\alpha_0 = \pi_{q0} - \alpha_1\pi_{p0}$ follow from the demand equation (Section 11.6 shows the algebra). Every demand parameter is a function of identified quantities, so it is identified.

(2) Suppose $\beta_2 = 0$. Pick any $\lambda \ne 0$, $\lambda \ne 1$ and build a new structure: keep the supply equation, and replace the demand equation by the mongrel equation above, which (because $\beta_2 = 0$) reads $q = \alpha_0' + \alpha_1' p + \alpha_2' x + \varepsilon'$ with $\alpha_1' = \lambda\alpha_1 + (1 - \lambda)\beta_1$, $\alpha_2' = \lambda\alpha_2$, $\alpha_0' = \lambda\alpha_0 + (1 - \lambda)\beta_0$ and $\varepsilon' = \lambda\varepsilon + (1 - \lambda)\nu$. This is a structure of the required form: its demand equation contains a constant, $p$ and $x$ only; its error is uncorrelated with $x$ and $z$; its slope difference is $\beta_1 - \alpha_1' = \lambda(\beta_1 - \alpha_1) \ne 0$.

The two structures produce the same price and quantity on every day. Any $(p, q)$ that satisfies the original pair of equations satisfies the new pair, because the new demand equation is a combination of the old two. Conversely, any $(p, q)$ that satisfies the new pair satisfies the original demand equation, because the original demand equation is recovered as $\frac{1}{\lambda}\big[(\text{new demand}) - (1 - \lambda)(\text{supply})\big]$. Since each pair has exactly one solution, the two structures generate the same $(p, q)$ from the same $(x, z, \varepsilon, \nu)$ (the new structure's demand shock being $\varepsilon' = \lambda\varepsilon + (1 - \lambda)\nu$), and hence the same joint distribution of all observed variables. (If the model also requires a downward-sloping demand curve, take $\lambda$ close enough to 1 that $\alpha_1' < 0$.) They are observationally equivalent. But $\alpha_1' - \alpha_1 = (1 - \lambda)(\beta_1 - \alpha_1) \ne 0$, so the demand slopes differ. The demand slope is therefore not identified. ∎

The step "combine equations, then recover the old ones" is the same reversibility argument that justifies elimination in linear algebra: replacing one equation of a system by a combination with a nonzero multiple of itself never changes the solutions. That is exactly why the data cannot see the difference.

Two remarks on the proof.

- **The error covariance matters.** In part (2), the new demand error $\varepsilon' = \lambda\varepsilon + (1 - \lambda)\nu$ is correlated with the supply error $\nu$ even if $\varepsilon$ and $\nu$ were not. That is why the theorem allows an arbitrary covariance. *Beyond the course:* if you are willing to assume that the true shocks are uncorrelated, that assumption is an extra restriction, and it can sometimes identify a parameter that exclusions alone do not. Such covariance restrictions are rarely convincing in practice: it is hard to argue that nothing affects both buyers and sellers on the same day.
- **Identification uses only the excluded variable of the other equation.** To identify demand we needed a variable in the *supply* equation that is excluded from demand. The demand shifter $x$ plays no role in identifying demand: it is in the demand equation, so it cannot separate demand from supply. It plays the starring role in identifying supply.

### The order and rank conditions

Theorem 11.2 is the two-equation version of a general pair of conditions. In a system of $G$ structural equations with $G$ endogenous variables, write each equation with one endogenous variable on the left, some endogenous variables on the right, and some exogenous variables.

> **Definition 11.3 (order condition)**
>
> An equation satisfies the **order condition** if the number of exogenous variables excluded from it is at least as large as the number of endogenous variables included on its right-hand side.

For the two-equation market, each equation has one right-hand-side endogenous variable (price), so each needs at least one excluded exogenous variable. The order condition is a counting condition and is **necessary** for identification by exclusion restrictions (the only kind we use; restrictions on the error covariances, mentioned below, can change the count): with fewer excluded exogenous variables than right-hand-side endogenous variables, there are not enough sources of outside variation to separate the effects.

It is not sufficient. The excluded variables must actually appear, with nonzero coefficients, elsewhere in the system and move the right-hand-side endogenous variables in independent ways. That stronger condition is the **rank condition**. In the two-equation model it is exactly the statement of Theorem 11.2: the first equation is identified if and only if the second contains at least one exogenous variable, with a nonzero coefficient, that the first excludes. (For general $G$ the rank condition is a statement about the rank of a matrix built from the coefficients of the excluded variables; the course's optional text by Goldberger treats it, and we do not need it.)

The order condition also sorts identified equations into two kinds.

- An equation is **exactly identified** (or *just identified*) if the number of excluded exogenous variables equals the number of right-hand-side endogenous variables, and the rank condition holds.
- It is **overidentified** if there are more excluded exogenous variables than right-hand-side endogenous variables, and the rank condition holds. The difference between the two numbers is the number of **overidentifying restrictions**.
- It is **underidentified** (or *unidentified*) if the rank condition fails, in particular whenever the order condition fails.

The recitation notes for the course's simultaneous equations unit point out that in the generic model "both the supply and demand equations are exactly identified": each excludes exactly one exogenous variable and includes exactly one endogenous regressor.

> **Worked example 11.5: counting exclusions**
>
> In each system in the table below, price $p$ and quantity $q$ are endogenous, and $h$ (holiday), $s$ (storm), $w$ (wave height) and $c$ (price of a substitute fish) are exogenous. Coefficients not listed are zero; coefficients listed are nonzero unless stated. For each equation, count the exogenous variables it excludes and compare with its one right-hand-side endogenous variable, price; then check that at least one excluded variable really appears in the other equation.

| System | Demand includes | Supply includes | Demand | Supply |
|---|---|---|---|---|
| A | $p$, $h$ | $p$, $s$ | exactly identified (excludes $s$) | exactly identified (excludes $h$) |
| B | $p$, $h$ | $p$, $s$, $w$ | overidentified, 1 restriction (excludes $s$, $w$) | exactly identified (excludes $h$) |
| C | $p$, $h$, $s$ | $p$, $s$ | underidentified (excludes nothing) | exactly identified (excludes $h$) |
| D | $p$, $h$, $c$ | $p$, $s$ | exactly identified (excludes $s$) | overidentified, 1 restriction (excludes $h$, $c$) |
| E | $p$, $h$ | $p$, and $s$ with true coefficient 0 | underidentified: order condition holds, rank fails | exactly identified (excludes $h$) |

> **Reading the table**
>
> In system C, storms are allowed to affect demand (perhaps restaurants cancel deliveries in bad weather). The storm then no longer separates demand from supply, and nothing else does: demand is lost. Supply is still identified by the holiday. In system E, the model *says* storms shift supply, so the order condition is met, but in truth they do not; the reduced-form coefficient $\pi_{ps}$ is then zero, and dividing by it is impossible. The rank condition is a statement about the true coefficients, so it can fail even when the model is written down correctly. Fortunately it can be checked in data: a reduced-form (first-stage) regression of price on the shifters shows whether $\pi_{ps}$ is far from zero.

## 11.6 Structure and the reduced form

### Definitions

The course's topic list puts "the structure and the reduced form" right after the identification problem, and we have already used both. Here are the definitions.

> **Definition 11.4 (structural form and reduced form)**
>
> The **structural form** of a simultaneous equations model is the set of equations that describe the behaviour of the agents, each with its own causal interpretation, together with any equilibrium conditions. The **reduced form** expresses each endogenous variable as a function of the exogenous variables and the errors only. The coefficients of the reduced form are the **reduced-form parameters**.

For the generic market model, the reduced form is

$$
\begin{aligned}
p &= \pi_{p0} + \pi_{px}\,x + \pi_{pz}\,z + v_p\\
q &= \pi_{q0} + \pi_{qx}\,x + \pi_{qz}\,z + v_q ,
\end{aligned}
$$

with the reduced-form parameters and errors derived in Section 11.3:

| Reduced-form term | Price equation | Quantity equation |
|---|---|---|
| constant | $\pi_{p0} = (\alpha_0 - \beta_0)/\Delta$ | $\pi_{q0} = (\alpha_0\beta_1 - \alpha_1\beta_0)/\Delta$ |
| demand shifter $x$ | $\pi_{px} = \alpha_2/\Delta$ | $\pi_{qx} = \alpha_2\beta_1/\Delta$ |
| supply shifter $z$ | $\pi_{pz} = -\beta_2/\Delta$ | $\pi_{qz} = -\alpha_1\beta_2/\Delta$ |
| error | $v_p = (\varepsilon - \nu)/\Delta$ | $v_q = (\beta_1\varepsilon - \alpha_1\nu)/\Delta$ |

### Why OLS works on the reduced form

The reduced-form errors are linear combinations of the structural shocks, which are uncorrelated with the exogenous variables. Every right-hand-side variable in the reduced form is exogenous. So the reduced form is a pair of regressions whose regressors are uncorrelated with the errors, and OLS estimates each of them consistently, exactly as in Chapter 4. This is the key asymmetry of the chapter: **OLS fails on the structure but works on the reduced form.**

The reduced form has its own uses. If a fish wholesaler wants to forecast tomorrow's price after a storm warning, the reduced-form coefficient $\pi_{pz}$ is what she needs: it summarises everything, buyers' and sellers' responses together, that follows from a storm. In Chapter 9, the regression of earnings on the instrument was also called the reduced form, for the same reason: it is the effect of an exogenous variable on an endogenous outcome, with everything in between "reduced" away.

What the reduced form cannot do is answer a question about a change that does not work through $x$ or $z$. The tax of Worked example 11.1 changes the supply equation in a new way, through $\beta_1 t$, and its effect depends on $\alpha_1$ and $\beta_1$ separately. For that we must climb back from the reduced form to the structure.

### From the reduced form back to the structure

The reduced form has six coefficients; the structure has six coefficients $\alpha_0, \alpha_1, \alpha_2, \beta_0, \beta_1, \beta_2$. When $\alpha_2 \ne 0$ and $\beta_2 \ne 0$, the map from structure to reduced form can be inverted. Dividing entries in the table:

$$
\frac{\pi_{qz}}{\pi_{pz}} = \frac{-\alpha_1\beta_2/\Delta}{-\beta_2/\Delta} = \alpha_1,
\qquad
\frac{\pi_{qx}}{\pi_{px}} = \frac{\alpha_2\beta_1/\Delta}{\alpha_2/\Delta} = \beta_1 .
$$

The other four structural coefficients follow by substituting the reduced form back into each structural equation. Because the demand equation holds for every value of $x$ and $z$, the coefficients on each variable must match on the two sides: the coefficient on $x$ in $q$ equals $\alpha_1$ times the coefficient on $x$ in $p$ plus $\alpha_2$, and similarly for the constant and for $z$. That gives

$$
\begin{aligned}
\alpha_2 &= \pi_{qx} - \alpha_1\pi_{px}, & \alpha_0 &= \pi_{q0} - \alpha_1\pi_{p0},\\
\beta_2 &= \pi_{qz} - \beta_1\pi_{pz}, & \beta_0 &= \pi_{q0} - \beta_1\pi_{p0}.
\end{aligned}
$$

(The demand equation matched on $z$ gives $\pi_{qz} = \alpha_1\pi_{pz}$, which is the first ratio again. The supply equation matched on $x$ gives $\pi_{qx} = \beta_1\pi_{px}$, the second.) Even the structural shocks can be recovered from the reduced-form errors: $v_q - \alpha_1 v_p = \big(\beta_1\varepsilon - \alpha_1\nu - \alpha_1\varepsilon + \alpha_1\nu\big)/\Delta = \varepsilon$, and in the same way $v_q - \beta_1 v_p = \nu$. So the three variances and covariances of the shocks are identified too. In the exactly identified model, structure and reduced form carry precisely the same information, arranged differently.

A numerical check with Worked example 11.2: $\pi_{qz}/\pi_{pz} = -2/0.5 = -4$; $\pi_{qx}/\pi_{px} = 1.8/0.3 = 6$; $\alpha_2 = 1.8 - (-4)(0.3) = 3$; $\beta_2 = -2 - 6(0.5) = -5$; $\alpha_0 = 12.8 + 4(1.8) = 20$; $\beta_0 = 12.8 - 6(1.8) = 2$. All six structural coefficients come back.

### The ratio is an instrumental variables estimand

The formula $\alpha_1 = \pi_{qz}/\pi_{pz}$ should look familiar. In Chapter 9 the causal effect was the reduced form divided by the first stage, $\rho = \phi/\pi$. Here the "reduced form" is the effect of the storm on quantity and the "first stage" is the effect of the storm on price. The storm is an **instrument** for price in the demand equation: it is relevant ($\pi_{pz} \ne 0$, which is the rank condition) and excluded ($z$ does not appear in the demand equation and is uncorrelated with $\varepsilon$).

The recitation notes write the same estimand as a ratio of covariances with the demand shifter partialled out. Let $\tilde z$ be the residual from the population regression of $z$ on a constant and $x$. By regression anatomy (Theorem 4.2), the coefficient on $z$ in the regression of $p$ on $1$, $x$, $z$ is $\pi_{pz} = \operatorname{Cov}(p, \tilde z)/\operatorname{Var}(\tilde z)$, and likewise $\pi_{qz} = \operatorname{Cov}(q, \tilde z)/\operatorname{Var}(\tilde z)$. Dividing, $\operatorname{Var}(\tilde z)$ cancels:

$$
\alpha_1 = \frac{\operatorname{Cov}(q, \tilde z)}{\operatorname{Cov}(p, \tilde z)} .
$$

You can also derive this directly from the demand equation, exactly as in Chapter 9. Take covariances of both sides with $\tilde z$: $\operatorname{Cov}(q, \tilde z) = \alpha_1\operatorname{Cov}(p, \tilde z) + \alpha_2\operatorname{Cov}(x, \tilde z) + \operatorname{Cov}(\varepsilon, \tilde z)$. The middle term is zero because a regression residual is uncorrelated with the regressors it was purged of; the last is zero because $\tilde z$ is a linear combination of $1$, $x$ and $z$, all uncorrelated with $\varepsilon$. Dividing by $\operatorname{Cov}(p, \tilde z) \ne 0$ gives the formula. The notes emphasise the practical consequence, that the effect of $x$ must be partialled out of everything before the IV ratio is formed, and that two-stage least squares does this by including $x$ in its first stage. Chapter 12 develops that point.

## 11.7 Indirect least squares

### The procedure

Section 11.6 turns directly into an estimator. Since OLS works on the reduced form, and the structural parameters are known functions of the reduced-form parameters, we can estimate the reduced form and then apply the functions. This is **indirect least squares** (ILS), the last item on the course's topic list for the first simultaneous equations lecture.

> **Definition 11.5 (indirect least squares)**
>
> In an exactly identified equation, the **indirect least squares** estimator is obtained in two steps:
>
> 1. Estimate each reduced-form equation by OLS: regress every endogenous variable on all the exogenous variables in the system.
> 2. Solve the equations linking structural and reduced-form parameters, with the estimates $\hat\pi$ in place of the unknown $\pi$.

For the generic market model the second step uses the formulas of Section 11.6:

$$
\hat\alpha_{1,ILS} = \frac{\hat\pi_{qz}}{\hat\pi_{pz}},\qquad
\hat\beta_{1,ILS} = \frac{\hat\pi_{qx}}{\hat\pi_{px}},\qquad
\hat\alpha_2 = \hat\pi_{qx} - \hat\alpha_1\hat\pi_{px},\qquad
\hat\beta_2 = \hat\pi_{qz} - \hat\beta_1\hat\pi_{pz},
$$

and $\hat\alpha_0 = \hat\pi_{q0} - \hat\alpha_1\hat\pi_{p0}$, $\hat\beta_0 = \hat\pi_{q0} - \hat\beta_1\hat\pi_{p0}$.

> **Theorem 11.3 (consistency of indirect least squares)**
>
> In the generic market model with exogenous $x$ and $z$, suppose $\Delta \ne 0$, $1$, $x$ and $z$ are not perfectly collinear, $\beta_2 \ne 0$, and the data are a random sample. Then $\hat\alpha_{1,ILS}$, $\hat\alpha_{2}$ and $\hat\alpha_{0}$ are consistent for $\alpha_1$, $\alpha_2$ and $\alpha_0$. If $\alpha_2 \ne 0$, the supply estimators are consistent likewise.

**Proof.** The reduced-form regressors are uncorrelated with the reduced-form errors, so each OLS coefficient $\hat\pi$ converges in probability to the corresponding $\pi$ (Chapter 4). The function $(a, b) \mapsto a/b$ is continuous wherever $b \ne 0$, and $\pi_{pz} = -\beta_2/\Delta \ne 0$. By the continuous mapping theorem (the same step used for the IV estimator in Chapter 9), $\hat\pi_{qz}/\hat\pi_{pz}$ converges in probability to $\pi_{qz}/\pi_{pz} = \alpha_1$. The remaining demand estimators are continuous functions of $\hat\alpha_{1,ILS}$ and reduced-form coefficients, so they converge too. ∎

Consistency is a large-sample property. In a finite sample $\hat\pi_{pz}$ is a noisy number, and a ratio with a noisy denominator near zero can be wildly off. This is the weak-instrument problem of Chapter 9 in new clothes: if storms barely move prices, ILS is unreliable however correct the model.

> **Worked example 11.6: indirect least squares from a hundred market days**
>
> A researcher has 100 days of data, 25 in each combination of the holiday dummy $x$ and the storm dummy $z$. The table below gives the average price (dollars per pound) and quantity (thousands of pounds) in each cell.

| | calm ($z = 0$) | stormy ($z = 1$) |
|---|---|---|
| ordinary day ($x = 0$) | $p = 1.80$, $q = 12.80$ | $p = 2.26$, $q = 10.90$ |
| before a holiday ($x = 1$) | $p = 2.10$, $q = 14.66$ | $p = 2.60$, $q = 12.72$ |

> **Worked example 11.6, continued: the computation**
>
> *Step 1: the reduced form.* Because every cell has the same number of days, $x$ and $z$ are uncorrelated in the sample. The multiple regression coefficient on $x$ is then the same as the bivariate one, which for a dummy regressor is the difference in means between days with $x = 1$ and $x = 0$ (Chapter 3). Each of those group means averages a calm and a stormy cell with equal weight, so the coefficient is the average of the two within-column differences:
>
> $\hat\pi_{px} = \tfrac12\big[(2.10 - 1.80) + (2.60 - 2.26)\big] = \tfrac12(0.30 + 0.34) = 0.32$, $\quad\hat\pi_{pz} = \tfrac12\big[(2.26 - 1.80) + (2.60 - 2.10)\big] = \tfrac12(0.46 + 0.50) = 0.48$,
>
> $\hat\pi_{qx} = \tfrac12\big[(14.66 - 12.80) + (12.72 - 10.90)\big] = \tfrac12(1.86 + 1.82) = 1.84$, $\quad\hat\pi_{qz} = \tfrac12\big[(10.90 - 12.80) + (12.72 - 14.66)\big] = \tfrac12(-1.90 - 1.94) = -1.92$.
>
> The overall means are $\bar p = 8.76/4 = 2.19$ and $\bar q = 51.08/4 = 12.77$, and each dummy has mean $0.5$, so the intercepts are $\hat\pi_{p0} = 2.19 - 0.32(0.5) - 0.48(0.5) = 1.79$ and $\hat\pi_{q0} = 12.77 - 1.84(0.5) + 1.92(0.5) = 12.81$.
>
> *Step 2: back to the structure.* The demand slope is $\hat\alpha_1 = -1.92/0.48 = -4.00$ and the supply slope is $\hat\beta_1 = 1.84/0.32 = 5.75$. Then $\hat\alpha_2 = 1.84 - (-4)(0.32) = 3.12$, $\hat\beta_2 = -1.92 - 5.75(0.48) = -4.68$, $\hat\alpha_0 = 12.81 + 4(1.79) = 19.97$ and $\hat\beta_0 = 12.81 - 5.75(1.79) \approx 2.52$.
>
> *Compare with the naive regression.* A least-squares line of quantity on price through the four cell means has slope exactly $-1.00$: a quarter of the ILS demand slope, and nothing like the supply slope.
>
> *Sanity check.* Within ordinary days, storms change price by $0.46$ and quantity by $-1.90$, a slope of $-4.13$; within holiday days the slope is $-1.94/0.50 = -3.88$. ILS combines the two comparisons into $-4.00$. Similarly the within-row supply slopes are $1.86/0.30 = 6.20$ and $1.82/0.34 \approx 5.35$, and ILS gives $5.75$.

The interactive lets you run this market yourself. You choose the true slopes, the sizes of the unobserved shocks and the strengths of the two shifters; the simulator draws a sample of days, plots the equilibria, and reports the naive OLS slope and the ILS estimates of both curves alongside their probability limits. Three experiments are worth doing. First, make the supply shocks large and the demand shocks small, then the reverse, and watch the OLS slope swing between the two curves as Theorem 11.1 predicts, while ILS stays put. Second, set the storm effect $\beta_2$ to zero: the demand estimate becomes undefined and the simulator says why, while supply is still estimated. Third, make $\beta_2$ small but not zero and press "new sample" repeatedly: the ILS demand estimate jumps around, because its denominator $\hat\pi_{pz}$ is close to zero.

<!-- visual:i11-1 -->

### Indirect least squares and instrumental variables

In the exactly identified model, ILS is not a new estimator at all. By the sample version of regression anatomy (Theorem 4.3), $\hat\pi_{pz} = \sum_i \hat r_i p_i/\sum_i \hat r_i^2$ and $\hat\pi_{qz} = \sum_i \hat r_i q_i/\sum_i \hat r_i^2$, where $\hat r_i$ are the residuals from regressing $z$ on a constant and $x$. So

$$
\hat\alpha_{1,ILS} = \frac{\sum_i \hat r_i\,q_i}{\sum_i \hat r_i\,p_i} ,
$$

which is the IV estimator of the demand slope with the storm as instrument after partialling out the holiday dummy: the sample analogue of the covariance ratio in Section 11.6. The recitation notes say that the slopes can be estimated "using indirect least squares or two-stage least squares"; in an exactly identified equation the two give the same number, and Chapter 12 proves it.

### When indirect least squares is not enough

ILS works smoothly only when an equation is exactly identified. Suppose the supply equation contains two shifters excluded from demand, a storm dummy $s$ and the wave height $w$, so that demand is overidentified (system B of Worked example 11.5). The reduced form now gives two routes to the demand slope:

$$
\alpha_1 = \frac{\pi_{qs}}{\pi_{ps}} \quad\text{and}\quad \alpha_1 = \frac{\pi_{qw}}{\pi_{pw}} .
$$

In the population both ratios equal $\alpha_1$, because each excluded variable moves the equilibrium along the same demand curve. In a sample the two estimated ratios will differ, and ILS gives no rule for choosing between them or combining them. Two-stage least squares, the subject of Chapter 12, combines all the excluded variables into a single best instrument. The fact that the population ratios must agree is itself a testable implication of the model, an *overidentifying restriction*, and the fish market provides a good example of testing one.

## 11.8 Identifying supply at the Fulton fish market

### The problem set's question

Part D of the course's Problem Set VI uses data from Graddy's paper on the Fulton Fish Market. It first asks for two-stage least squares estimates of the elasticity of demand for whiting, with day-of-the-week dummies included as exogenous covariates in the demand equation; Chapter 12 works through that estimation. Then it turns to the other side of the market. It observes that the quantity of fish sold differs from day to day, and asks a question we can now answer:

> "What must be true for you to be able to use these daily shifts to identify the supply equation?"
>
> (Problem Set VI, part D)

The problem set goes on to ask for 2SLS estimates of the supply elasticity using the day-of-the-week dummies as instruments, whether the results make sense, and whether there is any way to test that the day dummies are valid instruments, with a hint to the textbook's section on testing overidentifying restrictions (Wooldridge, Section 15.5).

### What must be true

Write the market in logarithms, so that slopes are elasticities. The demand equation contains the day-of-the-week dummies; with five trading days, use four dummies $D_{Tue}, D_{Wed}, D_{Thu}, D_{Fri}$ with Monday as the base:

$$
\begin{aligned}
\text{demand:}\quad \ln q &= \alpha_0 + \alpha_1\ln p + \delta_2 D_{Tue} + \delta_3 D_{Wed} + \delta_4 D_{Thu} + \delta_5 D_{Fri} + \varepsilon\\
\text{supply:}\quad \ln q &= \beta_0 + \beta_1\ln p + \nu .
\end{aligned}
$$

By Theorem 11.2 and the order condition, the supply equation is identified by the day dummies if:

1. **The day dummies are excluded from supply.** Dealers' willingness to sell at a given price must not differ systematically across weekdays: the mean of the supply shock $\nu$ must be the same on every day. This is the exclusion restriction, and it is an economic claim about the market.
2. **The day dummies really shift demand**, so that they move the price. Quantity differing from day to day is not enough. If quantity varied across days with no change in price, then either supply would be perfectly elastic (horizontal), or the shifts in quantity would come from supply rather than demand. What is needed is that at least one $\delta_d \ne 0$, which shows up as day-to-day differences in average price in the reduced form. This is the rank condition, and it can be checked with a first-stage regression of $\ln p$ on the day dummies.
3. **The day dummies are uncorrelated with the supply shocks**, which is the exogeneity half of the instrument conditions of Chapter 9. For a calendar variable this is the same statement as condition 1: a dummy is correlated with $\nu$ exactly when $\nu$ has a different mean on that weekday, which is what it means for the dummy to belong in the supply equation. We list them separately because Chapter 9 does, and because they are two names for one economic claim.

Is condition 1 plausible? There are reasons to worry, and thinking them through is the real content of the question. Boats may land more fish at the start of the week after not fishing at the weekend. Fish that is unsold on one day can be held over, so dealers' stocks may build up or run down through the week. If any of this makes supply systematically larger on some weekdays than others, the day dummies belong in the supply equation and cannot identify it. On the other hand, many demand-side reasons for daily patterns are easy to name: restaurants and retail shops buy on a weekly cycle, and some customers buy more before the weekend. The case for the instruments rests on the demand-side variation being large and the supply-side variation small.

Even if the conditions hold, a supply elasticity estimated this way can look strange. The estimate can be imprecise if the average price differences across days are small (a weak first stage). And a negative estimated supply elasticity is a warning sign that something is wrong: with day-specific supply shifts, the slope through the day means is not a supply slope at all. With our tools we can see why by looking at the day means directly.

### What two-stage least squares does with day dummies

> **Worked example 11.7: supply traced by the days of the week**
>
> Suppose a market has 110 trading days, 22 of each weekday, with the (invented) average log price and log quantity shown in the table below.

| Day | Mon | Tue | Wed | Thu | Fri |
|---|---|---|---|---|---|
| mean $\ln p$ | $-0.10$ | $-0.20$ | $-0.15$ | $0.00$ | $0.05$ |
| mean $\ln q$ | $8.68$ | $8.55$ | $8.60$ | $8.82$ | $8.86$ |

> **Worked example 11.7, continued: four estimates and one**
>
> If the day dummies shift only demand, then on average each weekday's equilibrium lies on the supply curve, so the five points $(\overline{\ln p}_d, \overline{\ln q}_d)$ should lie on one straight line of slope $\beta_1$, up to sampling noise.
>
> *Four exactly identified estimates.* Comparing each day with Monday gives a Wald estimate of the supply elasticity (Chapter 9): Tuesday $(8.55 - 8.68)/(-0.20 + 0.10) = -0.13/-0.10 = 1.3$; Wednesday $(8.60 - 8.68)/(-0.15 + 0.10) = -0.08/-0.05 = 1.6$; Thursday $(8.82 - 8.68)/(0.00 + 0.10) = 0.14/0.10 = 1.4$; Friday $(8.86 - 8.68)/(0.05 + 0.10) = 0.18/0.15 = 1.2$.
>
> *One combined estimate.* With all four dummies as instruments, the first-stage fitted value of $\ln p$ for any day is simply that weekday's mean log price. The 2SLS slope is therefore $\sum_i(\widehat{\ln p}_i - \overline{\ln p})(\ln q_i - \overline{\ln q})\big/\sum_i(\widehat{\ln p}_i - \overline{\ln p})(\ln p_i - \overline{\ln p})$, and grouping the sums by weekday turns it into the slope of a least-squares line through the five day means, each weighted by its number of days. With equal numbers of days, the means of the day means are $\overline{\ln p} = -0.40/5 = -0.08$ and $\overline{\ln q} = 43.51/5 = 8.702$. The deviations of log price are $-0.02, -0.12, -0.07, 0.08, 0.13$ and of log quantity $-0.022, -0.152, -0.102, 0.118, 0.158$. Then $\sum(\text{price dev})^2 = 0.043$ and $\sum(\text{price dev})(\text{quantity dev}) = 0.0558$, so
>
> $\hat\beta_{1,2SLS} = 0.0558/0.043 \approx 1.298$,
>
> with intercept $8.702 - 1.298(-0.08) \approx 8.806$. The combined estimate is a compromise among the four Wald estimates, which range from 1.2 to 1.6.

The figure plots the five day means with the fitted supply line. The question of validity becomes a visual one: do the points line up? Here they nearly do, with vertical deviations of at most 0.015 in log quantity. If Monday's supply were systematically larger because of weekend landings, the Monday point would sit off the line in a predictable direction (higher quantity and lower price than the others would imply), and, since all four Wald estimates use Monday as the base, every one of them would be distorted, each by a different amount.

<!-- visual:f11-3 -->

### Testing overidentifying restrictions

Four instruments for one endogenous variable leave three overidentifying restrictions: four separate estimates of $\beta_1$ that, if all the dummies are valid, estimate the same number. The test that the problem set's hint points to asks whether the instruments agree more closely than sampling noise alone would make them. In the form given in Wooldridge's Section 15.5, it works as follows.

> **Procedure (test of overidentifying restrictions)**
>
> 1. Estimate the structural equation by 2SLS using all the instruments, and save the residuals $\hat u_i$ (computed with the actual, not the fitted, endogenous variable).
> 2. Regress $\hat u_i$ on all the exogenous variables (the included ones and the instruments) and record the $R^2$ of this regression.
> 3. Under the null hypothesis that all instruments are uncorrelated with the structural error, and with homoskedastic errors, the statistic $nR^2$ is approximately chi-squared with $q$ degrees of freedom, where $q$ is the number of instruments minus the number of endogenous right-hand-side variables. Reject if $nR^2$ exceeds the chi-squared critical value.

Why does this work? If every instrument is uncorrelated with the error, then the residuals, which estimate the error, should be nearly unrelated to every instrument, and the $R^2$ should be close to zero. The 2SLS estimate is chosen to make the residuals as uncorrelated with the instruments as possible, but with more instruments than parameters it cannot make them exactly uncorrelated with all of them; how far it falls short measures the disagreement among the instruments. With one instrument per endogenous variable, by contrast, the IV residuals are exactly uncorrelated with the instrument by construction, $R^2$ is zero, and there is nothing to test; that is the reason Chapter 9 gave for why a just-identified instrument cannot test itself.

> **Worked example 11.8: the test for the day dummies**
>
> Continue Worked example 11.7. Regressing the 2SLS residuals on a constant and the four day dummies fits, for each day, the average residual of that weekday. Because the line passes through the grand mean, those averages are the vertical deviations of the five day means from the fitted line: $0.0040$, $0.0037$, $-0.0112$, $0.0142$ and $-0.0107$. The explained sum of squares is $22 \times (0.0040^2 + 0.0037^2 + 0.0112^2 + 0.0142^2 + 0.0107^2) \approx 22 \times 0.000470 \approx 0.0103$.
>
> Suppose the total sum of squared 2SLS residuals is $0.258$ (a residual standard deviation of about 0.048 in log quantity). Then $R^2 \approx 0.0103/0.258 \approx 0.040$ and $nR^2 \approx 110 \times 0.040 = 4.4$.
>
> There are four instruments and one endogenous variable, so $q = 3$. The 5 percent critical value of the chi-squared distribution with 3 degrees of freedom is 7.81, and the $p$-value of 4.4 is about 0.22. The test does not reject: the day means are close enough to a straight line that the differences among the four Wald estimates could be due to chance.

### What the test can and cannot tell you

A test of overidentifying restrictions is useful but limited, and the limits are worth stating carefully.

- It tests *agreement*, not validity. If all the instruments are invalid in the same way, they can agree perfectly and still give the wrong answer. Suppose supply rose on exactly those days when demand rose, by an amount proportional to the demand shift: the day means would lie on a straight line, the test would pass, and the slope of that line would not be the supply elasticity.
- It needs at least one more instrument than endogenous variables. An exactly identified equation, like the demand and supply equations of the generic model, cannot be tested this way.
- A rejection says that something is wrong but not what. It could be an invalid instrument; it could also be that the supply curve is not a straight line, so that different instruments, which move the price over different ranges, estimate different average slopes. The next section makes that second possibility precise.
- The $nR^2$ form assumes homoskedastic errors; versions robust to heteroskedasticity exist (Chapter 7 explains why such robustness matters), but they are beyond what the course requires.

## 11.9 What instrumental variables estimate when demand is not a straight line

### Chord, not tangent

Everything so far has assumed straight-line (or straight-line-in-logs) demand and supply. Real demand curves need not be straight, and then "the" demand slope does not exist: the slope differs at different prices. What does the ratio $\pi_{qz}/\pi_{pz}$ estimate in that case? The course's reading list includes a paper that answers this question for the fish market: J. Angrist, K. Graddy and G. Imbens, "The Interpretation of Instrumental Variables Estimators in Simultaneous Equations Models with an Application to the Demand for Fish" (2000). We present its central idea in the simplest setting, in our own words.

> **Worked example 11.9: a curved demand curve**
>
> Let demand be $q = 60/p$ (thousands of pounds, dollars per pound), with no shocks for now. On calm days the price is 2 and on stormy days the storm shifts supply so that the price is 3. The quantities are $60/2 = 30$ and $60/3 = 20$.
>
> The ILS (Wald) estimate of the demand slope is $(20 - 30)/(3 - 2) = -10$. The slope of the demand curve itself is $D'(p) = -60/p^2$: it is $-15$ at $p = 2$ and $-60/9 \approx -6.67$ at $p = 3$. Neither equals $-10$. What $-10$ is, is the slope of the *chord* joining the two equilibria, which equals the average slope of the curve between the two prices:
>
> $\displaystyle \frac{1}{3 - 2}\int_2^3 -\frac{60}{t^2}\,dt = 60\Big[\frac{1}{t}\Big]_2^3 = 60\Big(\frac13 - \frac12\Big) = -10$.
>
> In logarithms this demand curve is a straight line, $\ln q = \ln 60 - \ln p$, with elasticity $-1$ at every price, and the Wald estimate in logs is $(\ln 20 - \ln 30)/(\ln 3 - \ln 2) = -1$ exactly. Whether the curve is "straight" depends on the units in which the model is written; the course's fish-market exercises use logarithms.

The figure draws this example: the curved demand curve, the two equilibria, the chord of slope $-10$ through them, and the tangent lines at the two prices with slopes $-15$ and $-6.67$. The chord is what IV estimates. It lies between the two tangents, and it would change if the storm moved prices over a different range.

<!-- visual:f11-4 -->

### A weighted average of slopes

In a real market, calm-day and stormy-day prices are not single numbers; they vary from day to day for other reasons. The general result says that IV still estimates an average of the demand curve's slopes, now weighted by how often the instrument pushes the price across each value.

To state it, we need one new idea, which the paper uses: **potential prices**. For each day $i$, let $p_i(0)$ be the price that would prevail if there were no storm and $p_i(1)$ the price if there were a storm, all else about the day being the same. Only one of the two is observed. Let demand be $q = D(p) + \varepsilon_i$, with $D$ a differentiable function, the same on every day, and $\varepsilon_i$ the day's demand shock.

> **Theorem 11.4 (IV as a weighted average of demand slopes)**
>
> Let $D$ be continuously differentiable with $E|D(p_i(0))|$ and $E|D(p_i(1))|$ finite. Suppose (i) the storm dummy $z$ is independent of each day's demand shock and potential prices $(\varepsilon_i, p_i(0), p_i(1))$; (ii) **monotonicity**: a storm never lowers the price, $p_i(1) \ge p_i(0)$ for every day; (iii) the storm raises the price on average, $E[p_i(1) - p_i(0)] > 0$. Then the Wald (ILS) estimand is
>
> $\dfrac{E[q \mid z = 1] - E[q \mid z = 0]}{E[p \mid z = 1] - E[p \mid z = 0]} = \displaystyle\int D'(t)\,\omega(t)\,dt$, with weights $\omega(t) = \dfrac{P\big(p_i(0) < t \le p_i(1)\big)}{E[p_i(1) - p_i(0)]}$,
>
> which are nonnegative and integrate to 1.

**Proof.** On a stormy day the observed price is $p_i(1)$, so by independence $E[q \mid z = 1] = E[D(p_i(1)) + \varepsilon_i]$, and similarly $E[q \mid z = 0] = E[D(p_i(0)) + \varepsilon_i]$. The shock terms cancel in the difference, which is $E[D(p_i(1)) - D(p_i(0))]$. By the fundamental theorem of calculus, for each day

$$
D(p_i(1)) - D(p_i(0)) = \int_{p_i(0)}^{p_i(1)} D'(t)\,dt = \int D'(t)\,\mathbf 1\{p_i(0) < t \le p_i(1)\}\,dt ,
$$

where $\mathbf 1\{\cdot\}$ equals 1 when the condition holds and 0 otherwise; monotonicity ensures that the lower limit is below the upper one. Taking expectations and exchanging the expectation with the integral (allowed for well-behaved $D$),

$$
E[q \mid z = 1] - E[q \mid z = 0] = \int D'(t)\,P\big(p_i(0) < t \le p_i(1)\big)\,dt .
$$

The same steps with $D(t) = t$, whose derivative is 1, give the denominator: $E[p \mid z = 1] - E[p \mid z = 0] = E[p_i(1) - p_i(0)] = \int P\big(p_i(0) < t \le p_i(1)\big)\,dt$. Dividing gives the theorem, and the weights integrate to 1 because the denominator is the integral of the numerator of $\omega$. They are nonnegative because they are probabilities divided by a positive number. ∎

Three consequences follow.

- If demand is a straight line, $D'(t) = \alpha_1$ for all $t$, and the weighted average is $\alpha_1$ whatever the weights: we are back to Section 11.7.
- If demand is curved, IV estimates the average slope over the range of prices that the instrument actually moves, with most weight where the most days' prices are pushed across. Two valid instruments that move prices over different ranges can therefore estimate different numbers, which is the second explanation for a rejected overidentification test in Section 11.8.
- Monotonicity matters. If storms raised the price on some days and lowered it on others, some weights could be negative, and the IV estimate could fall outside the range of the curve's slopes. In the fish market, monotonicity is plausible: bad weather reduces the catch, and less fish cannot plausibly lower the price.

For a numerical illustration, let calm-day prices be spread evenly between \$1 and \$2 (uniform on $[1, 2]$) and suppose a storm raises every day's price by exactly \$1, with demand $q = 60/p$ again. Then a value $t$ between 1 and 2 is crossed on the days with $p_i(0) < t$, a fraction $t - 1$ of them, and a value $t$ between 2 and 3 is crossed on the days with $p_i(0) \ge t - 1$, a fraction $3 - t$. The weights form a triangle on $[1, 3]$ peaked at 2. The Wald estimand is

$$
E\Big[\frac{60}{p_i(0) + 1} - \frac{60}{p_i(0)}\Big] = \int_1^2\Big(\frac{60}{u + 1} - \frac{60}{u}\Big)du = 60\big(\ln\tfrac32 - \ln 2\big) = 60\ln 0.75 \approx -17.26 .
$$

For comparison, the slope of demand is $-26.67$ at \$1.50, $-15$ at \$2.00 and $-9.60$ at \$2.50. The IV estimate is a blend, closest to the slopes near \$2 where the weight is greatest. The interactive lets you change the size of the storm's price effect, the spread of calm-day prices and the curvature of demand, and shows the weights, the demand slopes they average, and the resulting IV estimand.

<!-- visual:i11-2 -->

The paper itself goes further than our version: for example, it allows every day to have its own demand curve and treats instruments that take many values. In its application to the Fulton Fish Market, weather conditions at sea serve as the instrument for price in the demand for whiting. The practical message for this chapter is modest but important: an IV estimate in a simultaneous equations model is a *weighted average* of slopes over the prices the instrument moves, and you should know which prices those are before generalising from it.

## 11.10 Exercises

1. **(Concept)** Assume straight-line demand and supply curves. In each market, say which curve (if any) a regression of quantity on price would trace out, and why. (a) A coffee market in which frosts in growing regions make harvests vary a lot from year to year while consumers' tastes are stable. (b) Umbrella sales in a city where rainfall varies from day to day and shops' stock and costs are stable. (c) A market in which both kinds of shock are important. (d) A regression of city crime rates on police officers per resident: explain why OLS is likely to be biased for the effect of police on crime, and in which direction.
2. **(Computation)** In the market without shifters, let $\alpha_1 = -1$, $\beta_1 = 2$, $\sigma_\varepsilon^2 = 2$, $\sigma_\nu^2 = 1$ and $\operatorname{Cov}(\varepsilon, \nu) = 0$. (a) Find $\operatorname{Var}(p)$, $\operatorname{Cov}(p, \varepsilon)$ and the probability limit of the OLS slope of $q$ on $p$. (b) What supply-shock variance $\sigma_\nu^2$ would make the OLS slope converge to 0? (c) With $\sigma_\varepsilon^2 = 2$, how large must $\sigma_\nu^2$ be for the OLS slope to be within 0.1 of the demand slope?
3. **(Computation)** Find the reduced form of the market $q^d = 50 - 2p + 4x + \varepsilon$, $q^s = 10 + 3p - 6z + \nu$: all six reduced-form coefficients and both reduced-form errors. Check that the ratios of Section 11.6 return the two slopes, and verify the equilibrium at $x = z = 0$ with no shocks directly.
4. **(Computation)** A researcher estimates the reduced form of a market by OLS and finds $\hat p = 2.5 + 0.4x + 0.25z$ and $\hat q = 40 + 1.0x - 0.75z$, where $x$ is a demand shifter excluded from supply and $z$ a supply shifter excluded from demand. (a) Compute the ILS estimates of all six structural coefficients. (b) What share of a small per-unit tax on sellers do these estimates say buyers would bear?
5. **(Computation)** Six market days have storm dummy $z = (0, 0, 0, 1, 1, 1)$, price $p = (1.7, 1.8, 1.9, 2.2, 2.3, 2.4)$ and quantity $q = (12.6, 12.8, 13.0, 10.6, 10.8, 11.0)$. There is no demand shifter. (a) Compute the IV (Wald) estimate of the demand slope with $z$ as instrument, both as a ratio of differences in means and as $\sum(z_i - \bar z)(q_i - \bar q)/\sum(z_i - \bar z)(p_i - \bar p)$. (b) Compute the OLS slope of $q$ on $p$. (c) Within each storm group, what is the slope of $q$ on $p$, and what does it suggest about the source of the within-group variation?
6. **(Concept)** (a) In a labour market, hours supplied are $h = a_0 + a_1 w + a_2 n + a_3 k + u_1$ and hours demanded are $h = b_0 + b_1 w + b_2 m + u_2$, where $w$ is the wage, $n$ non-labour income, $k$ the number of young children and $m$ an index of output prices. Hours and the wage are endogenous. Classify each equation as exactly identified, overidentified or underidentified, and give the number of overidentifying restrictions. (b) How do the answers change if $m$ also appears in the supply equation? (c) A crime equation $c = c_0 + c_1 \text{police} + c_2 \text{income} + e_1$ and a police equation $\text{police} = d_0 + d_1 c + d_2 \text{income} + e_2$ are proposed. Is either identified? What kind of variable would identify the crime equation?
7. **(Application)** Use the ILS estimates of Worked example 11.6. (a) What share of a per-pound tax on dealers do buyers bear? For a 10-cent tax, by how much do the price buyers pay and the quantity sold change? (b) Repeat (a) using the naive slope $-1.00$ through the four cell means as if it were the demand slope (with the ILS supply slope). How large is the error in the predicted fall in sales?
8. **(Computation)** Demand is $q = 48/p$. On calm days the price is 3 and on stormy days it is 4, with no other shocks. (a) Compute the Wald estimate of the demand slope and compare it with the slope of the demand curve at both prices. (b) At what price does the tangent to the demand curve have the same slope as the chord? (c) Compute the Wald estimate in logarithms and interpret it.
9. **(Computation)** A market trades on Monday, Wednesday and Friday, 20 days each. Mean log prices are $0.0$, $0.1$, $0.3$ and mean log quantities $8.00$, $8.05$, $8.25$. The day dummies are used as instruments for log price in the supply equation. (a) Compute the three pairwise Wald estimates of the supply elasticity. (b) Compute the 2SLS estimate and intercept as the line through the day means. (c) Compute each day mean's vertical deviation from the line. (d) How many overidentifying restrictions are there? If the 2SLS residual sum of squares is 0.30, compute the $nR^2$ statistic and state the conclusion at the 5 percent level.
10. **(Application)** A demand equation for whiting in logarithms, with day-of-the-week dummies as covariates, is estimated by 2SLS on 97 days, using two weather variables (a "stormy" dummy and a "mixed weather" dummy) as instruments for log price. Regressing the 2SLS residuals on all exogenous variables gives $R^2 = 0.052$. (a) Carry out the test of overidentifying restrictions at the 5 and 1 percent levels. (b) Give two different explanations of a rejection. (c) Why could the test not be performed if only the stormy dummy were used?
11. **(Application)** (Adapted from Problem Set VI, part D.) You want to use day-of-the-week dummies to identify the supply curve for whiting. (a) State the conditions required, saying which can be checked in the data and how. (b) Give two concrete reasons why the conditions might fail in a wholesale fish market. (c) Your 2SLS estimate of the supply elasticity is negative. List three possible explanations.
12. **(Proof)** In the market without shifters, allow $\operatorname{Cov}(\varepsilon, \nu) = \sigma_{\varepsilon\nu}$. (a) Derive the general formula for the probability limit of the OLS slope given in Section 11.4, and show that the two weights add up to 1. (b) Evaluate it for $\alpha_1 = -4$, $\beta_1 = 6$, $\sigma_\varepsilon^2 = 1$, $\sigma_\nu^2 = 4$, $\sigma_{\varepsilon\nu} = 1.5$, check that these numbers form a valid covariance matrix, and show that the limit lies outside the interval between the two slopes.
13. **(Proof)** For the generic model of Section 11.3: (a) derive the constant, the coefficient on $x$ and the error of the quantity equation of the reduced form by substituting the price into the *supply* equation, and check that they agree with the table of Section 11.6; (b) show that both reduced-form errors are uncorrelated with $x$ and $z$; (c) show that $v_q - \beta_1 v_p = \nu$.
14. **(Computation and proof)** Return to Worked example 11.4, where the data have $\operatorname{Var}(p) = 0.05$, $\operatorname{Cov}(p, q) = -0.1$ and $\operatorname{Var}(q) = 1$, and the shocks are uncorrelated. (a) Verify that structure C, with $\alpha_1 = -6$, $\beta_1 = 2$ and $\sigma_\varepsilon^2 = \sigma_\nu^2 = 1.6$, reproduces these moments. (b) Find a structure with $\alpha_1 = -3$ that reproduces them. (c) Compute the buyers' share of a tax in structures A, B, C and the structure of (b). (d) Prove that no structure with uncorrelated shocks and $\alpha_1 > -2$ can reproduce these moments.
15. **(Proof)** Take the market $q^d = 20 - 4p + \varepsilon$ (no demand shifter) and $q^s = 2 + 6p - 5z + \nu$. (a) Form the combination one half times demand plus one half times supply, and show that it has the form of a supply equation. (b) Show that the original model and the model with this new supply equation give the same equilibrium for $z = 0$ and $z = 1$ when there are no shocks. (c) Show that the two models have identical reduced forms for price, including the error. (d) What does this prove about the supply slope?
16. **(Proof)** Demand is $q = D(p) + \varepsilon$ with $D(p) = 60/p$, and a binary instrument $z$ is independent of the shocks and potential prices. (a) Half the days have potential prices $p(0) = 2$, $p(1) = 3$ and half have $p(0) = 3$, $p(1) = 3.5$. Compute the Wald estimand directly, then compute the weights $\omega(t)$ of Theorem 11.4 and verify the formula. (b) Now half the days have $p(0) = 3$, $p(1) = 4$ and half have $p(0) = 2.5$, $p(1) = 2$. Compute the Wald estimand and compare it with the slopes of the demand curve between prices 2 and 4. Which assumption of the theorem fails?
17. **(Proof)** (a) In the market with a supply shifter $z$ that is a dummy and no demand shifter, show that the ILS estimate of the demand slope equals the Wald estimator $(\bar q_1 - \bar q_0)/(\bar p_1 - \bar p_0)$, where the subscripts denote the value of $z$. (b) In the generic model, show that if $x$ and $z$ happen to be exactly uncorrelated in the sample, the ILS estimate of $\alpha_1$ equals the simple IV estimator $\sum(z_i - \bar z)(q_i - \bar q)/\sum(z_i - \bar z)(p_i - \bar p)$ that ignores $x$.

### Solutions

> **Solution 11.1**
>
> (a) The supply curve moves a lot and demand hardly at all, so the equilibria slide along a nearly fixed demand curve. By Theorem 11.1 with $\sigma_\varepsilon^2$ small relative to $\sigma_\nu^2$, the regression slope is close to the demand slope: it traces out demand.
>
> (b) Now demand shifts (rainy days raise it) and supply is stable, so the equilibria slide along the supply curve; the regression traces out supply and has a positive slope.
>
> (c) The regression slope is the weighted average of Theorem 11.1 (or, with correlated shocks, of the general formula). It traces out neither curve and can have either sign.
>
> (d) Police affect crime, but crime also affects police: cities with more crime hire more officers. The second relationship makes the police variable positively correlated with the error of the crime equation (a city with an unusually high crime shock tends to have more police). By the bias formula, OLS is biased upward: the estimated effect of police on crime is less negative than the true effect, and could even be positive.

> **Solution 11.2**
>
> (a) $\Delta = 2 - (-1) = 3$. $\operatorname{Var}(p) = (\sigma_\varepsilon^2 + \sigma_\nu^2)/\Delta^2 = 3/9 = 1/3$. $\operatorname{Cov}(p, \varepsilon) = \sigma_\varepsilon^2/\Delta = 2/3$. The OLS slope converges to $-1 + (2/3)/(1/3) = -1 + 2 = 1$. Check with Theorem 11.1: $(1 \times (-1) + 2 \times 2)/(2 + 1) = 3/3 = 1$. The "demand curve" slopes upward.
>
> (b) We need $\sigma_\nu^2\alpha_1 + \sigma_\varepsilon^2\beta_1 = 0$: $-\sigma_\nu^2 + 4 = 0$, so $\sigma_\nu^2 = 4$.
>
> (c) The bias is $\Delta\,\sigma_\varepsilon^2/(\sigma_\varepsilon^2 + \sigma_\nu^2) = 3 \times 2/(2 + \sigma_\nu^2)$. Requiring this to be at most 0.1 gives $6 \le 0.1(2 + \sigma_\nu^2)$, so $\sigma_\nu^2 \ge 58$: the supply shocks must have 29 times the variance of the demand shocks.

> **Solution 11.3**
>
> Here $\alpha_0 = 50$, $\alpha_1 = -2$, $\alpha_2 = 4$, $\beta_0 = 10$, $\beta_1 = 3$, $\beta_2 = -6$ and $\Delta = 3 - (-2) = 5$.
>
> Price: $\pi_{p0} = (50 - 10)/5 = 8$, $\pi_{px} = 4/5 = 0.8$, $\pi_{pz} = -(-6)/5 = 1.2$, $v_p = (\varepsilon - \nu)/5$.
>
> Quantity: $\pi_{q0} = (50 \times 3 - (-2) \times 10)/5 = 170/5 = 34$, $\pi_{qx} = 4 \times 3/5 = 2.4$, $\pi_{qz} = -(-2)(-6)/5 = -2.4$, $v_q = (3\varepsilon + 2\nu)/5$.
>
> Ratios: $\pi_{qz}/\pi_{pz} = -2.4/1.2 = -2 = \alpha_1$ and $\pi_{qx}/\pi_{px} = 2.4/0.8 = 3 = \beta_1$.
>
> Direct check at $x = z = 0$: $50 - 2p = 10 + 3p$ gives $5p = 40$, $p = 8$, and $q = 50 - 16 = 34 = 10 + 24$.

> **Solution 11.4**
>
> (a) $\hat\alpha_1 = \hat\pi_{qz}/\hat\pi_{pz} = -0.75/0.25 = -3$. $\hat\beta_1 = \hat\pi_{qx}/\hat\pi_{px} = 1.0/0.4 = 2.5$. $\hat\alpha_2 = \hat\pi_{qx} - \hat\alpha_1\hat\pi_{px} = 1.0 + 3(0.4) = 2.2$. $\hat\beta_2 = \hat\pi_{qz} - \hat\beta_1\hat\pi_{pz} = -0.75 - 2.5(0.25) = -1.375$. $\hat\alpha_0 = \hat\pi_{q0} - \hat\alpha_1\hat\pi_{p0} = 40 + 3(2.5) = 47.5$. $\hat\beta_0 = 40 - 2.5(2.5) = 33.75$.
>
> Check: at $x = z = 0$ the estimated structure gives $47.5 - 3p = 33.75 + 2.5p$, so $5.5p = 13.75$ and $p = 2.5$, $q = 40$, matching the reduced-form intercepts.
>
> (b) Buyers' share $= \hat\beta_1/(\hat\beta_1 - \hat\alpha_1) = 2.5/5.5 \approx 0.455$: buyers bear about 45 percent of the tax.

> **Solution 11.5**
>
> (a) Mean prices: $\bar p_0 = (1.7 + 1.8 + 1.9)/3 = 1.8$ and $\bar p_1 = 2.3$. Mean quantities: $\bar q_0 = 12.8$ and $\bar q_1 = 10.8$. Wald: $(10.8 - 12.8)/(2.3 - 1.8) = -2.0/0.5 = -4$.
>
> Covariance form: $\bar z = 0.5$, so $z_i - \bar z = \pm 0.5$. Since $\sum(z_i - \bar z) = 0$, we may drop $\bar q$ and $\bar p$: $\sum(z_i - \bar z)q_i = 0.5(32.4 - 38.4) = -3.0$ and $\sum(z_i - \bar z)p_i = 0.5(6.9 - 5.4) = 0.75$, so the ratio is $-3.0/0.75 = -4$.
>
> (b) $\bar p = 12.3/6 = 2.05$ and $\bar q = 70.8/6 = 11.8$. Price deviations: $-0.35, -0.25, -0.15, 0.15, 0.25, 0.35$. Quantity deviations: $0.8, 1.0, 1.2, -1.2, -1.0, -0.8$. $\sum(\text{dev}_p)^2 = 2(0.1225 + 0.0625 + 0.0225) = 0.415$ and $\sum \text{dev}_p\,\text{dev}_q = -0.28 - 0.25 - 0.18 - 0.18 - 0.25 - 0.28 = -1.42$. OLS slope $= -1.42/0.415 \approx -3.42$.
>
> (c) Within each group, price rises by 0.1 and quantity by 0.2 from one day to the next: a slope of $+2$. Within a storm group the supply shifter is fixed, so this variation comes from other shocks; an upward slope suggests mostly demand shocks moving the market along the supply curve. OLS mixes this within-group slope with the between-group slope $-4$, which is why it is too shallow.

> **Solution 11.6**
>
> (a) Each equation has one right-hand-side endogenous variable, the wage. The supply equation excludes $m$, which appears in demand: exactly identified if $b_2 \ne 0$. The demand equation excludes $n$ and $k$: two excluded variables for one endogenous regressor, so it is overidentified with $2 - 1 = 1$ overidentifying restriction, provided at least one of $a_2$, $a_3$ is nonzero.
>
> (b) If $m$ is in the supply equation, supply excludes nothing and is underidentified. Demand is unaffected: it still excludes $n$ and $k$.
>
> (c) Neither equation excludes any exogenous variable (income appears in both), so neither satisfies the order condition. To identify the crime equation we need a variable that shifts the number of police but has no direct effect on crime, and is unrelated to the crime equation's error: for instance, a feature of the city's budget or hiring rules that changes police numbers for reasons unrelated to crime. It would enter the police equation and be excluded from the crime equation.

> **Solution 11.7**
>
> (a) Buyers' share $= \hat\beta_1/(\hat\beta_1 - \hat\alpha_1) = 5.75/(5.75 + 4) = 5.75/9.75 \approx 0.590$. A 10-cent tax raises the price by about $0.590 \times 10 \approx 5.9$ cents, and dealers' net price falls by about 4.1 cents. The quantity change is $\hat\alpha_1 \times 0.059 = -4 \times 0.059 \approx -0.236$ thousand pounds, about 236 pounds a day.
>
> (b) With $-1.00$ as the demand slope: share $= 5.75/6.75 \approx 0.852$, a price rise of about 8.5 cents, and a quantity change of $-1 \times 0.085 \approx -0.085$ thousand pounds, about 85 pounds. The naive calculation understates the fall in sales by a factor of almost three.

> **Solution 11.8**
>
> (a) $D(3) = 16$ and $D(4) = 12$, so the Wald estimate is $(12 - 16)/(4 - 3) = -4$. The demand slope is $D'(p) = -48/p^2$: $-48/9 \approx -5.33$ at $p = 3$ and $-48/16 = -3$ at $p = 4$. The Wald estimate lies between them; it equals $\int_3^4 -48/t^2\,dt = 48(1/4 - 1/3) = -4$, the average slope over the interval.
>
> (b) Solve $-48/t^2 = -4$: $t^2 = 12$, $t = \sqrt{12} \approx 3.46$. (For curves of the form $K/p$ this is always the geometric mean of the two prices, since $K/t^2 = K/(p_0p_1)$ when $t^2 = p_0p_1$.)
>
> (c) $(\ln 12 - \ln 16)/(\ln 4 - \ln 3) = \ln(3/4)/\ln(4/3) = -1$. In logarithms the demand curve is the straight line $\ln q = \ln 48 - \ln p$ with elasticity $-1$ everywhere, so the Wald estimate in logs recovers the elasticity exactly.

> **Solution 11.9**
>
> (a) Wednesday versus Monday: $0.05/0.1 = 0.5$. Friday versus Monday: $0.25/0.3 \approx 0.833$. Friday versus Wednesday: $0.20/0.20 = 1.0$.
>
> (b) Means of the day means: $\overline{\ln p} = 0.4/3 \approx 0.1333$ and $\overline{\ln q} = 24.3/3 = 8.1$. Price deviations: $-0.1333, -0.0333, 0.1667$; quantity deviations: $-0.10, -0.05, 0.15$. $\sum \text{dev}_p\,\text{dev}_q = 0.01333 + 0.00167 + 0.025 = 0.04$ and $\sum \text{dev}_p^2 = 0.01778 + 0.00111 + 0.02778 = 0.04667$. The 2SLS slope is $0.04/0.04667 = 6/7 \approx 0.857$, and the intercept is $8.1 - (6/7)(0.4/3) = 8.1 - 0.8/7 \approx 7.9857$.
>
> (c) Fitted values: Monday $7.9857$, Wednesday $7.9857 + 0.0857 = 8.0714$, Friday $7.9857 + 0.2571 = 8.2429$. Deviations: $8.00 - 7.9857 = 0.0143$, $8.05 - 8.0714 = -0.0214$, $8.25 - 8.2429 = 0.0071$ (exactly $0.1/7$, $-0.15/7$ and $0.05/7$; they sum to zero).
>
> (d) Two instruments (two dummies, with Monday as the base) for one endogenous variable give $2 - 1 = 1$ overidentifying restriction. The regression of the residuals on the dummies fits each day's mean residual, so its explained sum of squares is $20(0.0143^2 + 0.0214^2 + 0.0071^2) = 20 \times 0.035/49 \approx 0.01429$. Then $R^2 = 0.01429/0.30 \approx 0.0476$ and $nR^2 = 60 \times 0.0476 \approx 2.86$. The 5 percent critical value of the chi-squared distribution with 1 degree of freedom is 3.84, so we do not reject (the $p$-value is about 0.09). The disagreement between the Wald estimates is within what chance could produce.

> **Solution 11.10**
>
> (a) Two instruments for one endogenous variable: $q = 1$. $nR^2 = 97 \times 0.052 = 5.044$. The critical values of the chi-squared distribution with 1 degree of freedom are 3.84 (5 percent) and 6.63 (1 percent). We reject at 5 percent ($p \approx 0.025$) but not at 1 percent.
>
> (b) First, one of the weather variables may be invalid: for instance, stormy weather might also reduce demand directly if restaurants expect fewer customers, so it would belong in the demand equation. Second, both may be valid but the demand curve may not be a straight line in logs, so the two instruments, which move prices over different ranges and on different days, estimate different weighted averages of the slope (Section 11.9). The test cannot tell these apart.
>
> (c) With one instrument for one endogenous variable the equation is exactly identified. The IV residuals are then exactly uncorrelated with the instrument (and with the included exogenous variables) in the sample, so the $R^2$ of the test regression is zero by construction and there is nothing to test.

> **Solution 11.11**
>
> (a) The supply equation must exclude the day dummies: at a given price, dealers' willingness to sell must not differ systematically across weekdays (the supply shock has the same mean every day). This cannot be checked directly with exact identification, but with four dummies and one endogenous variable the three overidentifying restrictions can be tested as in Section 11.8. The dummies must also shift demand enough to move the price: check with a first-stage regression of log price on the dummies (and any other exogenous variables), testing jointly that the dummy coefficients are zero. Finally, the dummies must be uncorrelated with the supply shocks, which is natural for a calendar variable once its own effect on supply is ruled out.
>
> (b) Fishing boats may not go out at the weekend, so landings and therefore supply could be different on Mondays. Dealers can carry unsold fish over to the next day, so their stocks, and their willingness to sell at a given price, may build up or run down over the week.
>
> (c) The day dummies may shift supply as well as demand, so the line through the day means is not a supply curve; the first stage may be weak, so the estimate is very noisy and its sign unreliable; or the supply curve may not be a straight line, so different days' shifts estimate different slopes and the combination is misleading. (A further possibility is that dealers behave strategically rather than as price takers, so that no stable supply curve exists in the sense of the model.)

> **Solution 11.12**
>
> (a) From the reduced form, $p - E[p] = (\varepsilon - \nu)/\Delta$ and $q - E[q] = (\beta_1\varepsilon - \alpha_1\nu)/\Delta$. So $\operatorname{Var}(p) = (\sigma_\varepsilon^2 + \sigma_\nu^2 - 2\sigma_{\varepsilon\nu})/\Delta^2$ and
>
> $\operatorname{Cov}(p, q) = \dfrac{\beta_1\sigma_\varepsilon^2 - \alpha_1\sigma_{\varepsilon\nu} - \beta_1\sigma_{\varepsilon\nu} + \alpha_1\sigma_\nu^2}{\Delta^2} = \dfrac{\alpha_1(\sigma_\nu^2 - \sigma_{\varepsilon\nu}) + \beta_1(\sigma_\varepsilon^2 - \sigma_{\varepsilon\nu})}{\Delta^2}$.
>
> The OLS slope converges to $\operatorname{Cov}(p, q)/\operatorname{Var}(p)$, in which $\Delta^2$ cancels, giving the formula of Section 11.4. The weights $(\sigma_\nu^2 - \sigma_{\varepsilon\nu})$ and $(\sigma_\varepsilon^2 - \sigma_{\varepsilon\nu})$ add up to $\sigma_\varepsilon^2 + \sigma_\nu^2 - 2\sigma_{\varepsilon\nu}$, the denominator, so the normalised weights add up to 1.
>
> (b) Validity: the covariance matrix has positive diagonal entries and determinant $1 \times 4 - 1.5^2 = 1.75 > 0$, so it is positive definite. The weights are $4 - 1.5 = 2.5$ and $1 - 1.5 = -0.5$, and the denominator is $1 + 4 - 3 = 2$. The limit is $(2.5 \times (-4) - 0.5 \times 6)/2 = -13/2 = -6.5$. As a check, $\operatorname{Var}(p) = 2/100 = 0.02$ and $\operatorname{Cov}(p, \varepsilon) = (1 - 1.5)/10 = -0.05$, so the limit is $-4 + (-0.05)/0.02 = -6.5$. This is below both $-4$ and $6$: with a negative weight, OLS can overshoot both curves.

> **Solution 11.13**
>
> (a) Substitute $p = (\alpha_0 - \beta_0)/\Delta + (\alpha_2/\Delta)x - (\beta_2/\Delta)z + (\varepsilon - \nu)/\Delta$ into $q = \beta_0 + \beta_1 p + \beta_2 z + \nu$. Constant: $\beta_0 + \beta_1(\alpha_0 - \beta_0)/\Delta = (\beta_0\beta_1 - \beta_0\alpha_1 + \beta_1\alpha_0 - \beta_1\beta_0)/\Delta = (\alpha_0\beta_1 - \alpha_1\beta_0)/\Delta$. Coefficient on $x$: $\beta_1\alpha_2/\Delta$. Error: $\beta_1(\varepsilon - \nu)/\Delta + \nu = (\beta_1\varepsilon - \beta_1\nu + \beta_1\nu - \alpha_1\nu)/\Delta = (\beta_1\varepsilon - \alpha_1\nu)/\Delta$. All agree with the table (the coefficient on $z$ was checked in Section 11.3).
>
> (b) $\operatorname{Cov}(v_p, x) = [\operatorname{Cov}(\varepsilon, x) - \operatorname{Cov}(\nu, x)]/\Delta = 0$ because both shocks are uncorrelated with $x$; the same holds for $z$ and for $v_q = (\beta_1\varepsilon - \alpha_1\nu)/\Delta$, by linearity of covariance.
>
> (c) $v_q - \beta_1 v_p = (\beta_1\varepsilon - \alpha_1\nu - \beta_1\varepsilon + \beta_1\nu)/\Delta = (\beta_1 - \alpha_1)\nu/\Delta = \nu$.

> **Solution 11.14**
>
> (a) Structure C: $\Delta = 2 + 6 = 8$, $\Delta^2 = 64$. $\operatorname{Var}(p) = (1.6 + 1.6)/64 = 0.05$. $\operatorname{Cov}(p, q) = (\beta_1\sigma_\varepsilon^2 + \alpha_1\sigma_\nu^2)/\Delta^2 = (3.2 - 9.6)/64 = -0.1$. $\operatorname{Var}(q) = (\beta_1^2\sigma_\varepsilon^2 + \alpha_1^2\sigma_\nu^2)/\Delta^2 = (4 \times 1.6 + 36 \times 1.6)/64 = 64/64 = 1$. Intercepts $\alpha_0 = 12.8 + 6 \times 1.8 = 23.6$ and $\beta_0 = 12.8 - 2 \times 1.8 = 9.2$ match the means.
>
> (b) Let $r = \sigma_\nu^2/\sigma_\varepsilon^2$. The ratio $\operatorname{Cov}(p, q)/\operatorname{Var}(p) = -2$ requires $(\beta_1 + \alpha_1 r)/(1 + r) = -2$, and $\operatorname{Var}(q)/\operatorname{Var}(p) = 20$ requires $(\beta_1^2 + \alpha_1^2 r)/(1 + r) = 20$. With $\alpha_1 = -3$ the first gives $\beta_1 = -2 - 2r + 3r = r - 2$. Substituting into the second: $(r - 2)^2 + 9r = 20 + 20r$, so $r^2 - 15r - 16 = 0$, $(r - 16)(r + 1) = 0$, and $r = 16$ (a variance ratio must be positive). Then $\beta_1 = 14$, $\Delta = 17$, and $\operatorname{Var}(p) = \sigma_\varepsilon^2(1 + 16)/289 = \sigma_\varepsilon^2/17 = 0.05$ gives $\sigma_\varepsilon^2 = 0.85$ and $\sigma_\nu^2 = 13.6$. Check: $\operatorname{Cov}(p, q) = (14 \times 0.85 - 3 \times 13.6)/289 = (11.9 - 40.8)/289 = -0.1$ and $\operatorname{Var}(q) = (196 \times 0.85 + 9 \times 13.6)/289 = (166.6 + 122.4)/289 = 1$.
>
> (c) Buyers' share $\beta_1/(\beta_1 - \alpha_1)$: A $6/10 = 0.6$; B $(10/3)/(25/3) = 0.4$; C $2/8 = 0.25$; structure (b) $14/17 \approx 0.82$. The same data are consistent with buyers bearing a quarter of the tax or more than four-fifths of it.
>
> (d) With uncorrelated shocks, Theorem 11.1 says the OLS limit $-2$ is a weighted average of $\alpha_1$ and $\beta_1$ with nonnegative weights. A weighted average with nonnegative weights lies between the two numbers, so $\min(\alpha_1, \beta_1) \le -2 \le \max(\alpha_1, \beta_1)$. Since demand slopes down and supply up, $\alpha_1 < \beta_1$, and therefore $\alpha_1 \le -2 \le \beta_1$. If $\alpha_1 > -2$, then $\beta_1 > \alpha_1 > -2$ as well, and every weighted average of the two exceeds $-2$. So no such structure exists. (Strictly, $\alpha_1 = -2$ would need all the weight on $\alpha_1$, that is $\sigma_\varepsilon^2 = 0$, but then $\operatorname{Var}(q)/\operatorname{Var}(p) = \alpha_1^2 = 4 \ne 20$, so $\alpha_1 = -2$ is impossible too.)

> **Solution 11.15**
>
> (a) $\tfrac12(20 - 4p + \varepsilon) + \tfrac12(2 + 6p - 5z + \nu) = 11 + p - 2.5z + \tfrac12(\varepsilon + \nu)$. It contains a constant, price with a positive slope 1, the supply shifter $z$ and an error uncorrelated with $z$: exactly the form of a supply equation. (It would not have the form of a supply equation if demand contained a variable $x$ excluded from supply, because the combination would then contain $2x$, say.)
>
> (b) Original model, $z = 0$: $20 - 4p = 2 + 6p$, $p = 1.8$, $q = 12.8$. New model, $z = 0$: $20 - 4p = 11 + p$, $5p = 9$, $p = 1.8$, $q = 12.8$. Original, $z = 1$: $20 - 4p = 6p - 3$, $p = 2.3$, $q = 10.8$. New, $z = 1$: $20 - 4p = 8.5 + p$, $5p = 11.5$, $p = 2.3$, $q = 10.8$.
>
> (c) Original: $\Delta = 10$, $p = 1.8 + 0.5z + (\varepsilon - \nu)/10$. New: $\Delta' = 1 - (-4) = 5$, constant $(20 - 11)/5 = 1.8$, coefficient on $z$ is $-(-2.5)/5 = 0.5$, error $(\varepsilon - \tfrac12(\varepsilon + \nu))/5 = (\tfrac12\varepsilon - \tfrac12\nu)/5 = (\varepsilon - \nu)/10$. Identical. Quantity is then $20 - 4p + \varepsilon$ in both models, so its reduced form is identical too.
>
> (d) Two structures with supply slopes 6 and 1 generate the same price and quantity from the same shocks and the same $z$, hence the same distribution of the data. The supply slope is not identified, as Theorem 11.2 says, because demand contains no exogenous variable excluded from supply. The demand slope, by contrast, is the same ($-4$) in both structures.

> **Solution 11.16**
>
> (a) Direct: on the first half of days the expected change in quantity is $D(3) - D(2) = 20 - 30 = -10$ and in price $1$; on the second half it is $D(3.5) - D(3) = 120/7 - 20 = -20/7$ and in price $0.5$. Averaging, the numerator is $\tfrac12(-10 - 20/7) = -45/7$ and the denominator $\tfrac12(1 + 0.5) = 0.75$, so the Wald estimand is $(-45/7)/0.75 = -60/7 \approx -8.57$.
>
> Weights: a price $t$ in $(2, 3]$ is crossed by the first half of days only, and a price in $(3, 3.5]$ by the second half only, so $P(p(0) < t \le p(1)) = 0.5$ on $(2, 3.5]$ and 0 elsewhere. Dividing by $E[p(1) - p(0)] = 0.75$ gives $\omega(t) = 2/3$ on $(2, 3.5]$, which integrates to $(2/3)(1.5) = 1$. Then $\int D'(t)\omega(t)\,dt = \tfrac23[D(3.5) - D(2)] = \tfrac23(120/7 - 30) = \tfrac23 \cdot (-90/7) = -60/7$, matching.
>
> (b) First half: $D(4) - D(3) = 15 - 20 = -5$, price change $+1$. Second half: $D(2) - D(2.5) = 30 - 24 = 6$, price change $-0.5$. Numerator $\tfrac12(-5 + 6) = 0.5$; denominator $\tfrac12(1 - 0.5) = 0.25$. Wald $= 0.5/0.25 = +2$. Yet the demand curve slopes down everywhere between 2 and 4, with slopes from $-15$ (at 2) to $-3.75$ (at 4). The IV estimand has the wrong sign. Monotonicity fails: the instrument raises the price on some days and lowers it on others, so the second group's slopes enter with negative weight, and the average is no longer a proper weighted average.

> **Solution 11.17**
>
> (a) With only a constant and the dummy $z$ in the reduced form, each OLS slope is a difference in means (Chapter 3): $\hat\pi_{pz} = \bar p_1 - \bar p_0$ and $\hat\pi_{qz} = \bar q_1 - \bar q_0$. ILS divides them: $\hat\alpha_1 = (\bar q_1 - \bar q_0)/(\bar p_1 - \bar p_0)$, which is the Wald estimator.
>
> (b) By the sample version of regression anatomy (Theorem 4.3), $\hat\pi_{pz} = \sum\hat r_i p_i/\sum\hat r_i^2$ and $\hat\pi_{qz} = \sum\hat r_i q_i/\sum\hat r_i^2$, where $\hat r_i$ is the residual from regressing $z$ on a constant and $x$. If $\sum(x_i - \bar x)(z_i - \bar z) = 0$, the slope of that regression is zero and its intercept is $\bar z$, so $\hat r_i = z_i - \bar z$. Hence $\hat\alpha_{1,ILS} = \sum(z_i - \bar z)q_i/\sum(z_i - \bar z)p_i$. Because $\sum(z_i - \bar z) = 0$, subtracting $\bar q$ from $q_i$ and $\bar p$ from $p_i$ changes neither sum, which gives the simple IV estimator. Worked example 11.6, with its balanced cells, is a case in point.

## 11.11 Summary

In a market, price and quantity are determined together by a demand equation and a supply equation. Each structural equation describes one group of agents and has a causal, other-things-equal meaning; the structural parameters are what economists need to predict the effects of changes that have not yet happened, such as a new tax. But every observed price-quantity pair is an equilibrium, an intersection of curves that both move. Price is correlated with the shocks to both equations, so OLS on either equation is inconsistent. With uncorrelated shocks and no shifters, the regression of quantity on price converges to a weighted average of the demand and supply slopes, with the weight on demand equal to the share of price variation coming from supply shocks; it can have either sign.

Identification asks whether the structure could be recovered from the population distribution of the data. Without exogenous shifters it cannot: different structures produce identical data, and the tax incidence they imply can range widely. An observed variable that shifts one curve and is excluded from the other moves the equilibrium along the other curve and identifies it. The mongrel-equation argument makes this precise: in a two-equation system an equation is identified if and only if the other equation contains an exogenous variable, with a nonzero coefficient, that it excludes (the rank condition), which requires at least as many excluded exogenous variables as included endogenous regressors (the order condition). Equations are exactly identified, overidentified or underidentified.

The reduced form expresses the endogenous variables in terms of the exogenous variables only. Its errors are uncorrelated with its regressors, so OLS estimates it consistently, and in an exactly identified system the structure can be solved from it: this is indirect least squares, and its demand slope $\pi_{qz}/\pi_{pz}$ is the IV estimator with the supply shifter as instrument. With more instruments than needed, the separate estimates should agree, and that overidentifying restriction can be tested with $nR^2$ from a regression of 2SLS residuals on the exogenous variables. Day-of-the-week dummies at the Fulton Fish Market can identify supply only if they shift demand but not supply. Finally, when demand is not a straight line, an IV estimate is a weighted average of the slopes of the demand curve over the prices the instrument moves, provided the instrument moves prices in one direction.

- Generic model: $q^d = \alpha_0 + \alpha_1 p + \alpha_2 x + \varepsilon$, $q^s = \beta_0 + \beta_1 p + \beta_2 z + \nu$, $q^s = q^d$; $\Delta = \beta_1 - \alpha_1$.
- Reduced form: $p = [(\alpha_0 - \beta_0) + \alpha_2 x - \beta_2 z + \varepsilon - \nu]/\Delta$; $q = [(\alpha_0\beta_1 - \alpha_1\beta_0) + \alpha_2\beta_1 x - \alpha_1\beta_2 z + \beta_1\varepsilon - \alpha_1\nu]/\Delta$.
- Simultaneity bias (no shifters, uncorrelated shocks): $\operatorname*{plim}\hat b_{OLS} = (\sigma_\nu^2\alpha_1 + \sigma_\varepsilon^2\beta_1)/(\sigma_\varepsilon^2 + \sigma_\nu^2)$.
- Identification: demand needs a supply shifter excluded from demand ($\beta_2 \ne 0$); supply needs a demand shifter excluded from supply ($\alpha_2 \ne 0$).
- Order condition: excluded exogenous variables $\ge$ included right-hand-side endogenous variables; the rank condition adds that the excluded variables really move the endogenous ones.
- ILS: $\hat\alpha_1 = \hat\pi_{qz}/\hat\pi_{pz}$, $\hat\beta_1 = \hat\pi_{qx}/\hat\pi_{px}$; equal to IV and 2SLS when exactly identified.
- Overidentification test: $nR^2 \sim \chi^2_q$ approximately, $q$ = instruments minus endogenous regressors; it tests agreement among instruments, not validity of all.
- Nonlinear demand: IV $= \int D'(t)\,\omega(t)\,dt$ with $\omega(t) \propto P(p(0) < t \le p(1))$ under independence and monotonicity.

## Sources

Course: MIT OpenCourseWare 14.32 Econometrics, Spring 2007, Joshua Angrist, James Berry and Emre Kocatulum, [course home page](https://ocw.mit.edu/courses/14-32-econometrics-spring-2007/).

- Syllabus and Readings pages: unit G, "Simultaneous equation models", topic 15 "Simultaneous equations models I" with its five subtopics (the use of structural models; simultaneous equations bias; the identification problem; the structure and the reduced form; indirect least squares), which fix the order of Sections 11.2 to 11.7, and topic 16 (IV for the simultaneous equations model, two-stage least squares, sampling variance), which Chapter 12 covers. Lecture notes 15 ("Simultaneous equations models: motivation and identification") and 16 ("Simultaneous equations models: estimation") are listed on the Readings page, but their text was not available in the retained materials; the derivations in this chapter are the author's, following the topic list. Readings: Wooldridge, Chapter 16; Goldberger, Chapters 32 to 34; Angrist, Imbens and Graddy (2000).
- Recitation notes "Additional Notes on 2SLS and Simultaneous Equations" (James Berry, recitation of 11 May 2007): the generic supply and demand model with a demand shifter and a supply shifter (Section 11.3), the statement that both equations are exactly identified and can be estimated by indirect least squares or two-stage least squares (Sections 11.5 and 11.7), and the IV formula as a ratio of covariances with the demand shifter partialled out (Sections 11.6 and 11.7). The notes' account of the two-stage least squares mechanics and the PROC SYSLIN syntax belong to Chapter 12.
- Problem Set VI: part C lists Wooldridge problems 16.1, 16.2 and 16.6, whose texts were not available in the retained materials; Exercises 2 to 6 and 12 to 15 practise the same chapter's skills with original problems. Part D uses data from Graddy's study of the Fulton Fish Market; question 3 (what must be true for day-to-day shifts to identify supply, 2SLS with day-of-the-week dummies as instruments, and how to test their validity, with the hint to Wooldridge Section 15.5) is the basis of Section 11.8 and Exercise 11 (adapted from Problem Set VI). Questions 1, 2 and 4 (2SLS demand estimates, standard errors, 3SLS) are treated in Chapter 12. The data were not available; all numbers in the worked examples and exercises are invented.

Reading on the course list, summarised by the author (not part of the retained materials): J. Angrist, K. Graddy and G. Imbens, "The Interpretation of Instrumental Variables Estimators in Simultaneous Equations Models with an Application to the Demand for Fish", *Review of Economic Studies* 67 (2000). Section 11.9 presents a simplified version of its central result (a single demand curve, a binary instrument); the proof given is the author's.

Supplementary, outside the course: E. J. Working, "What Do Statistical 'Demand Curves' Show?", *Quarterly Journal of Economics* 41 (1927); K. Graddy, "Testing for Imperfect Competition at the Fulton Fish Market", *RAND Journal of Economics* 26 (1995); J. D. Sargan, "The Estimation of Economic Relationships Using Instrumental Variables", *Econometrica* 26 (1958), for the test of overidentifying restrictions. The tax-incidence application, the observationally equivalent structures, the mongrel-equation proof of Theorem 11.2, the grouped-means view of 2SLS with day dummies, and all invented data are the author's.
