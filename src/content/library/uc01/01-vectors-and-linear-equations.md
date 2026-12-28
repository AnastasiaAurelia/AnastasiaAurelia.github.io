## 1.1 Two supplements, one target

A nutritionist is planning a daily routine for a patient. One sachet of supplement 1 contains 1 mg of iron and 3 mg of zinc. One sachet of supplement 2 contains 2 mg of iron and 1 mg of zinc. The patient needs exactly 4 mg of iron and 7 mg of zinc each day. How many sachets of each should the patient take?

Call the unknown numbers of sachets $x$ and $y$. Each nutrient gives one equation:

$$
\begin{aligned}
x + 2y &= 4 \qquad \text{(iron)}\\
3x + y &= 7 \qquad \text{(zinc)}
\end{aligned}
$$

You can solve this by substitution. The zinc equation says $y = 7 - 3x$. Putting that into the iron equation gives $x + 2(7 - 3x) = 4$, that is $14 - 5x = 4$, so $x = 2$ and then $y = 7 - 6 = 1$. Two sachets of the first supplement and one of the second. Check: iron $2 + 2 = 4$, zinc $6 + 1 = 7$.

That took four lines. Now imagine twelve supplements and twelve nutrients, or an engineer's model of a bridge with ten thousand unknown forces. Substitution by hand is hopeless, and even a computer needs a method that is systematic, fast, and able to say clearly when there is no answer. Building that method, and understanding why it works, is the business of linear algebra. MIT's course 18.06 begins exactly here: in Lecture 1, Gilbert Strang calls solving a system of linear equations "the fundamental problem of linear algebra".

Before any method, we need the right way to look at the problem. There are two, and the whole subject lives on the interplay between them.

**Reading by rows.** Each equation on its own is a condition on the point $(x, y)$. The points that satisfy $x + 2y = 4$ form a straight line in the plane, and so do the points that satisfy $3x + y = 7$. The answer is the point that lies on both lines. This is the *row picture*.

**Reading by columns.** Look instead at what one sachet of each supplement delivers, written as a pair of numbers (iron, zinc). Supplement 1 delivers $(1, 3)$ and supplement 2 delivers $(2, 1)$. Taking $x$ sachets of the first and $y$ sachets of the second delivers $x$ copies of $(1, 3)$ plus $y$ copies of $(2, 1)$, and we want the total to be the target $(4, 7)$:

$$
x\begin{bmatrix}1\\3\end{bmatrix} + y\begin{bmatrix}2\\1\end{bmatrix} = \begin{bmatrix}4\\7\end{bmatrix}.
$$

This is the *column picture*: find the right amounts of given ingredients to build a target. With $x = 2$ and $y = 1$ we get $2(1, 3) + 1(2, 1) = (2, 6) + (2, 1) = (4, 7)$. Same answer, completely different picture.

In Lecture 1 Strang puts a star beside the column picture: it is the important one, and probably the one that is new to you. It is also the picture that scales to large systems, and almost every major idea in this book grows out of it.

The third view is the compact algebra that holds both pictures at once. Collect the coefficients into a rectangular table of numbers, a *matrix*:

$$
A = \begin{bmatrix}1 & 2\\ 3 & 1\end{bmatrix}, \qquad \mathbf{x} = \begin{bmatrix}x\\ y\end{bmatrix}, \qquad \mathbf{b} = \begin{bmatrix}4\\ 7\end{bmatrix}.
$$

The whole system is then written $A\mathbf{x} = \mathbf{b}$. The rows of $A$ carry the row picture (one equation per row). The columns of $A$ carry the column picture (one ingredient per column). Learning to see a matrix both ways at once is the most useful habit this course will give you.

> **Limitation: what the equations do not know**
>
> The supplement story is a model, and every model has limits. The equations do not know that sachets come in whole numbers, or that a patient cannot take a negative number of them. For the target $(5, 5)$ the algebra answers $x = 1$, $y = 2$, which is fine. For the target $(1, 8)$ it answers $x = 3$, $y = -1$: check $3 - 2 = 1$ and $9 - 1 = 8$. That is a perfectly good solution of the equations that no patient can swallow. Linear algebra answers the question "which real numbers satisfy these equations?" Extra physical requirements such as "amounts must be nonnegative" form a separate layer of the problem (they lead to linear programming, which is beyond this course).

To make the two pictures precise we need a small vocabulary: vectors, linear combinations, lengths and angles. Then we return to the row picture, the column picture, the matrix form, and finally to what goes wrong when a system has no solution or too many.

## 1.2 Vectors: arrows and lists of numbers

### Two descriptions of one object

A vector in the plane can be pictured as an arrow and recorded as a list of two numbers. The arrow from the origin $(0, 0)$ to the point $(3, 1)$ is the vector

$$
\mathbf{v} = \begin{bmatrix} 3 \\ 1 \end{bmatrix}.
$$

The numbers 3 and 1 are the *components* of $\mathbf{v}$. The first component says how far the arrow goes horizontally, the second how far it goes vertically.

**Definition.** A vector with two components is an ordered pair of real numbers written as a column, $\mathbf{v} = \begin{bmatrix}v_1\\ v_2\end{bmatrix}$. The set of all such vectors is called $\mathbf{R}^2$ (read "R two"). A vector with three components lives in $\mathbf{R}^3$, and a vector with $n$ components lives in $\mathbf{R}^n$. Two vectors are equal exactly when all of their components are equal.

**Notation.** In this book a bold lower-case letter such as $\mathbf{v}$ is a vector. An ordinary italic letter such as $c$ or $v_1$ is a single real number, which linear algebra calls a *scalar*. The subscript in $v_1$ is a label meaning "component number 1"; it is not an exponent. Columns take up space, so in running text we also write $\mathbf{v} = (3, 1)$: round brackets with commas mean the same column vector. A genuine row of numbers will be written with square brackets and no commas, such as $\begin{bmatrix}3 & 1\end{bmatrix}$; Chapter 3 explains exactly how rows and columns are related.

The arrow picture is useful because an arrow describes a *displacement*, "3 units right and 1 unit up", and the same displacement can start anywhere. The arrow from $(2, 2)$ to $(5, 3)$ is the same vector $(3, 1)$, because $5 - 2 = 3$ and $3 - 2 = 1$. The point picture is useful when we want to say where the arrow ends if it starts at the origin.

The arrow picture has a limit. A vector in $\mathbf{R}^5$, for example the prices of five items or the brightness of five pixels, has no arrow you can draw. The list of numbers is the definition; the arrow is a picture that helps in two and three dimensions and guides intuition in higher ones. Remarkably, almost every fact we discover with pictures in $\mathbf{R}^2$ and $\mathbf{R}^3$ stays true in $\mathbf{R}^n$, and we will prove it there with algebra rather than drawings.

### Adding vectors and multiplying them by numbers

Two operations make vectors useful.

**Vector addition** is done component by component:

$$
\mathbf{v} + \mathbf{w} = \begin{bmatrix}v_1\\ v_2\end{bmatrix} + \begin{bmatrix}w_1\\ w_2\end{bmatrix} = \begin{bmatrix}v_1 + w_1\\ v_2 + w_2\end{bmatrix}.
$$

Geometrically, place the tail of $\mathbf{w}$ at the head of $\mathbf{v}$; the sum is the arrow from the tail of $\mathbf{v}$ to the head of $\mathbf{w}$. Why do the two descriptions agree? Following $\mathbf{v}$ moves you $v_1$ to the right, and then following $\mathbf{w}$ moves you a further $w_1$ to the right, a total of $v_1 + w_1$. The same happens vertically. Going the other way round ($\mathbf{w}$ first, then $\mathbf{v}$) reaches the same point, so the two routes are the sides of a parallelogram and $\mathbf{v} + \mathbf{w}$ is its diagonal.

**Scalar multiplication** multiplies every component by the same number $c$:

$$
c\,\mathbf{v} = \begin{bmatrix} c\,v_1 \\ c\,v_2 \end{bmatrix}.
$$

Geometrically, $c\mathbf{v}$ lies on the same line through the origin as $\mathbf{v}$. It is $\lvert c\rvert$ times as long, and it points the opposite way when $c$ is negative. In particular $(-1)\mathbf{v} = -\mathbf{v}$ is $\mathbf{v}$ reversed, and $0\mathbf{v}$ is the *zero vector* $\mathbf{0} = (0, 0)$. Subtraction is defined by $\mathbf{v} - \mathbf{w} = \mathbf{v} + (-1)\mathbf{w}$. The difference $\mathbf{v} - \mathbf{w}$ is the arrow from the head of $\mathbf{w}$ to the head of $\mathbf{v}$, because starting at the head of $\mathbf{w}$ and adding $\mathbf{v} - \mathbf{w}$ lands you at $\mathbf{w} + (\mathbf{v} - \mathbf{w}) = \mathbf{v}$.

The same definitions work in $\mathbf{R}^n$: add matching components, and multiply every component by $c$.

### The rules of the game

Because both operations act on each component separately, they inherit the familiar rules of arithmetic. For all vectors $\mathbf{u}, \mathbf{v}, \mathbf{w}$ in $\mathbf{R}^n$ and all scalars $c, d$:

$$
\begin{aligned}
\mathbf{v} + \mathbf{w} &= \mathbf{w} + \mathbf{v}, & (\mathbf{u} + \mathbf{v}) + \mathbf{w} &= \mathbf{u} + (\mathbf{v} + \mathbf{w}),\\
c(\mathbf{v} + \mathbf{w}) &= c\mathbf{v} + c\mathbf{w}, & (c + d)\mathbf{v} &= c\mathbf{v} + d\mathbf{v},\\
c(d\mathbf{v}) &= (cd)\mathbf{v}, & \mathbf{v} + \mathbf{0} &= \mathbf{v},\\
\mathbf{v} + (-\mathbf{v}) &= \mathbf{0}, & 1\,\mathbf{v} &= \mathbf{v}.
\end{aligned}
$$

Each rule is proved one component at a time. For example, component number $k$ of $c(\mathbf{v} + \mathbf{w})$ is $c(v_k + w_k)$, and component number $k$ of $c\mathbf{v} + c\mathbf{w}$ is $cv_k + cw_k$. These are equal by the distributive law for ordinary numbers. Since every component agrees, the two vectors are equal. You can prove each of the other rules the same way. These eight rules are exactly what Chapter 4 will demand of anything that deserves the name "vector space".

> **Worked example 1.1: adding and scaling**
>
> Take $\mathbf{v} = (3, 1)$ and $\mathbf{w} = (1, 2)$.
>
> Sum: $\mathbf{v} + \mathbf{w} = (3 + 1,\ 1 + 2) = (4, 3)$.
>
> Multiples: $2\mathbf{v} = (6, 2)$ points the same way as $\mathbf{v}$ and is twice as long; $-\mathbf{w} = (-1, -2)$ points the opposite way to $\mathbf{w}$.
>
> Difference: $\mathbf{v} - \mathbf{w} = (3 - 1,\ 1 - 2) = (2, -1)$. Check: $\mathbf{w} + (\mathbf{v} - \mathbf{w}) = (1 + 2,\ 2 - 1) = (3, 1) = \mathbf{v}$.
>
> A longer combination: $2\mathbf{v} - 3\mathbf{w} = (6 - 3,\ 2 - 6) = (3, -4)$.
>
> The same arithmetic in $\mathbf{R}^4$, where no picture is available: with $\mathbf{u} = (1, 0, -2, 5)$ and $\mathbf{z} = (3, 1, 1, -1)$ we get $\mathbf{u} + \mathbf{z} = (4, 1, -1, 4)$ and $2\mathbf{u} - \mathbf{z} = (2 - 3,\ 0 - 1,\ -4 - 1,\ 10 + 1) = (-1, -1, -5, 11)$.

The figure below shows the two operations for the vectors of Worked example 1.1. In the left panel, follow the solid arrows $\mathbf{v}$ and then the dashed copy of $\mathbf{w}$, or $\mathbf{w}$ and then the dashed copy of $\mathbf{v}$: both routes end at the tip of $\mathbf{v} + \mathbf{w} = (4, 3)$, the far corner of the parallelogram. In the right panel, notice that every multiple $c\mathbf{v}$ lies on one line through the origin, on the far side of the origin when $c < 0$.

<!-- visual:f1-1 -->

Vectors appear wherever several numbers travel together. A force in physics has a size and a direction, and two forces acting on one object combine by vector addition. A velocity is a vector; so is a displacement on a map. In data work a vector is simply a list of measurements: the daily temperatures of one week form a vector in $\mathbf{R}^7$. What makes a list a vector is that adding two lists and scaling a list are meaningful operations. Adding two telephone numbers component by component is legal arithmetic but means nothing, which is a reminder that the mathematics only helps when the operations match the situation.

## 1.3 Linear combinations: everything you can build

### The central operation

Combine the two operations: multiply $\mathbf{v}$ by a number $c$, multiply $\mathbf{w}$ by a number $d$, and add.

**Definition.** A *linear combination* of $\mathbf{v}$ and $\mathbf{w}$ is any vector of the form $c\mathbf{v} + d\mathbf{w}$, where $c$ and $d$ are scalars. More generally, a linear combination of $\mathbf{v}_1, \mathbf{v}_2, \ldots, \mathbf{v}_k$ is any vector $c_1\mathbf{v}_1 + c_2\mathbf{v}_2 + \cdots + c_k\mathbf{v}_k$. The numbers $c_1, \ldots, c_k$ are the *coefficients* (or weights) of the combination.

In Lecture 1 Strang calls this "the most fundamental operation in the whole course". The opening problem was already a question about linear combinations: which combination of the supplement vectors $(1, 3)$ and $(2, 1)$ equals the target $(4, 7)$? Almost every question in this book becomes a question of the same shape: which combinations exist, and how do we find them?

A good intuition is a recipe. The vectors are ingredients, each delivering a fixed bundle of quantities, and the coefficients say how much of each ingredient to use. The analogy breaks in one important place: in mathematics the coefficients may be negative or fractional or enormous. A combination such as $3\mathbf{v} - 7\mathbf{w}$ is perfectly legal even though no recipe calls for minus seven eggs.

> **Worked example 1.2: building with two vectors**
>
> Take $\mathbf{v} = (3, 1)$ and $\mathbf{w} = (1, 2)$ again.
>
> Forward questions are pure arithmetic: $2\mathbf{v} + \mathbf{w} = (6 + 1,\ 2 + 2) = (7, 4)$; $\mathbf{v} - 2\mathbf{w} = (3 - 2,\ 1 - 4) = (1, -3)$; $-\mathbf{v} + \mathbf{w} = (-2, 1)$; and $0\mathbf{v} + 0\mathbf{w} = (0, 0)$, so the zero vector is always a combination.
>
> The reverse question is the interesting one. Which $c$ and $d$ give $c\mathbf{v} + d\mathbf{w} = (7, 4)$? Comparing components gives two equations, $3c + d = 7$ and $c + 2d = 4$. From the second, $c = 4 - 2d$. Substituting into the first: $3(4 - 2d) + d = 7$, so $12 - 5d = 7$ and $d = 1$, hence $c = 2$. Check: $2\mathbf{v} + 1\mathbf{w} = (7, 4)$, as computed above.
>
> Notice what happened: asking whether a target is a combination of given vectors produced a system of linear equations. Combinations and systems are the same subject seen from two sides.

### What do all the combinations fill?

Now let $c$ and $d$ range over all real numbers. What set do all the combinations $c\mathbf{v} + d\mathbf{w}$ fill? (This set is called the *span* of $\mathbf{v}$ and $\mathbf{w}$; Chapter 4 makes the idea precise.) There are only a few possibilities.

- One nonzero vector $\mathbf{v}$: the multiples $c\mathbf{v}$ fill the whole line through the origin in the direction of $\mathbf{v}$, in both directions.
- Two vectors on the same line, say $\mathbf{w} = k\mathbf{v}$: every combination is $c\mathbf{v} + dk\mathbf{v} = (c + dk)\mathbf{v}$, still a multiple of $\mathbf{v}$, so the combinations fill only that line. The second vector adds nothing new.
- Two vectors in $\mathbf{R}^2$ that are not on the same line: the combinations fill the whole plane. This is Theorem 1.1 below.
- Two vectors in $\mathbf{R}^3$ that are not on the same line: the combinations fill a plane through the origin, but not all of three-dimensional space.
- Three vectors in $\mathbf{R}^3$: usually they fill all of $\mathbf{R}^3$. They fail to do so exactly when one of them is a combination of the others (Chapter 6 proves this), and then the combinations fill only a plane or even just a line.

The third item deserves a proof, because it is our first real theorem and because the number it uncovers will return again and again.

> **Theorem 1.1 (two directions fill the plane)**
>
> Let $\mathbf{v} = (v_1, v_2)$ and $\mathbf{w} = (w_1, w_2)$, and define the number $D = v_1w_2 - v_2w_1$. If $D \neq 0$, then every vector $\mathbf{b} = (b_1, b_2)$ is a combination $c\mathbf{v} + d\mathbf{w}$ in exactly one way, namely $c = (b_1w_2 - b_2w_1)/D$ and $d = (v_1b_2 - v_2b_1)/D$. If $D = 0$, then one of the two vectors is a multiple of the other, so all combinations lie on a single line through the origin. Conversely, if one of the vectors is a multiple of the other, then $D = 0$; so $D \neq 0$ exactly when neither vector is a multiple of the other.

**Proof.** Writing $c\mathbf{v} + d\mathbf{w} = \mathbf{b}$ one component at a time gives two equations for the unknowns $c$ and $d$:

$$
\begin{aligned}
v_1 c + w_1 d &= b_1,\\
v_2 c + w_2 d &= b_2.
\end{aligned}
$$

To get rid of $d$, multiply the first equation by $w_2$ and the second by $w_1$, then subtract. The terms $w_1w_2d$ cancel and we are left with

$$
(v_1w_2 - v_2w_1)\,c = b_1w_2 - b_2w_1, \qquad\text{that is}\qquad D\,c = b_1w_2 - b_2w_1 .
$$

To get rid of $c$, multiply the first equation by $v_2$ and the second by $v_1$, then subtract the first from the second. The terms $v_1v_2c$ cancel and we are left with

$$
(v_1w_2 - v_2w_1)\,d = v_1b_2 - v_2b_1, \qquad\text{that is}\qquad D\,d = v_1b_2 - v_2b_1 .
$$

If $D \neq 0$ we can divide, so any solution must have the values of $c$ and $d$ stated in the theorem. That proves there is at most one way. To prove there is at least one way, substitute those values back into the first equation:

$$
v_1\frac{b_1w_2 - b_2w_1}{D} + w_1\frac{v_1b_2 - v_2b_1}{D} = \frac{b_1v_1w_2 - b_2v_1w_1 + b_2v_1w_1 - b_1v_2w_1}{D} = \frac{b_1(v_1w_2 - v_2w_1)}{D} = b_1 .
$$

The second equation checks in the same way (try it). So when $D \neq 0$ there is exactly one combination.

Now suppose $D = 0$. If $\mathbf{v} = \mathbf{0}$, then $\mathbf{v} = 0\,\mathbf{w}$ is a multiple of $\mathbf{w}$. Otherwise one component of $\mathbf{v}$ is nonzero; say $v_1 \neq 0$ (if instead $v_2 \neq 0$, the same argument works with the two components exchanged). Put $k = w_1/v_1$. Then $kv_1 = w_1$, and $kv_2 = w_1v_2/v_1 = v_1w_2/v_1 = w_2$, where we used $D = 0$ in the form $w_1v_2 = v_1w_2$. So $\mathbf{w} = k\mathbf{v}$. In every case one vector is a multiple of the other, and, as shown in the list above, all combinations then stay on one line through the origin.

For the converse, suppose $\mathbf{w} = k\mathbf{v}$. Then $D = v_1(kv_2) - v_2(kv_1) = 0$. If instead $\mathbf{v} = k\mathbf{w}$, then $D = (kw_1)w_2 - (kw_2)w_1 = 0$. ∎

(The symbol ∎ marks the end of a proof.) A numerical sanity check: for $\mathbf{v} = (3, 1)$, $\mathbf{w} = (1, 2)$ and $\mathbf{b} = (7, 4)$ we get $D = 3\cdot 2 - 1\cdot 1 = 5$, $c = (7\cdot 2 - 4\cdot 1)/5 = 2$ and $d = (3\cdot 4 - 1\cdot 7)/5 = 1$, exactly the answer of Worked example 1.2.

The number $D$ is your first meeting with a *determinant*, the subject of Chapter 10. For now it is simply a test: $D \neq 0$ means "two genuinely different directions", and two different directions reach every point of the plane.

### Explore the combinations yourself

In the explorer below you can drag the tips of $\mathbf{v}$ and $\mathbf{w}$ and move the sliders for $c$ and $d$. The thick arrow is $c\mathbf{v} + d\mathbf{w}$, built head to tail from $c\mathbf{v}$ and $d\mathbf{w}$. Try three experiments. First, keep the default vectors and find by hand the slider values that reach the target $(7, 4)$; the readout of the exact coefficients will confirm $c = 2$, $d = 1$. Second, drag $\mathbf{w}$ onto the line through $\mathbf{v}$, for instance to $(6, 2)$: the readout $D$ drops to zero, the light grid of combinations collapses onto a single line, and no choice of sliders can reach a target off that line. Third, make $\mathbf{w}$ almost parallel to $\mathbf{v}$: the target is still reachable, but the coefficients needed become very large. That last observation is an early warning about nearly singular problems, which cause real trouble in computation (Chapter 3).

<!-- visual:i1-1 -->

> **Beyond the course: colours on a screen**
>
> Every colour on a phone screen is a linear combination. Each pixel holds three tiny light sources, red, green and blue. The colour you perceive from a light can be described by three numbers (for instance, how strongly it excites each of the three kinds of colour-sensitive cone cells in the eye), and in that description light from several sources simply adds. So the colour of a pixel is $r\mathbf{R} + g\mathbf{G} + b\mathbf{B}$, where $\mathbf{R}, \mathbf{G}, \mathbf{B}$ are fixed vectors in $\mathbf{R}^3$ and $r, g, b$ are the intensities. Here is where "all combinations" meets physics: intensities cannot be negative and cannot exceed the maximum, so a screen shows only the combinations with $0 \le r, g, b \le 1$. Colours that would need a negative coefficient exist in nature but lie outside the screen's range, its *gamut*.

## 1.4 Lengths, angles and the dot product

### Measuring without a ruler

In the plane you can measure the length of an arrow with a ruler and the angle between two arrows with a protractor. In $\mathbf{R}^4$ there is no ruler. Yet we still want answers to three questions. How long is a vector? When are two vectors perpendicular? How closely do two lists of data point in the same direction? A single formula answers all three.

**Definition.** The *dot product* (or inner product) of two vectors in $\mathbf{R}^n$ is the number

$$
\mathbf{v}\cdot\mathbf{w} = v_1w_1 + v_2w_2 + \cdots + v_nw_n = \sum_{i=1}^{n} v_i w_i .
$$

The symbol $\sum_{i=1}^{n}$ ("sigma", for sum) is shorthand: it means "add up the expression that follows for $i = 1, 2, \ldots, n$". So $\sum_{i=1}^{3} v_iw_i = v_1w_1 + v_2w_2 + v_3w_3$.

The dot product of two vectors is a single number, not a vector. For example $(3, 1)\cdot(1, 2) = 3 + 2 = 5$, and $(1, 2, 2)\cdot(2, -2, 1) = 2 - 4 + 2 = 0$. Remember that second result.

Three properties follow directly from the definition, and everything else is built from them.

- Symmetry: $\mathbf{v}\cdot\mathbf{w} = \mathbf{w}\cdot\mathbf{v}$, because $v_iw_i = w_iv_i$ for every $i$.
- Linearity: $(c\mathbf{u} + d\mathbf{v})\cdot\mathbf{w} = c(\mathbf{u}\cdot\mathbf{w}) + d(\mathbf{v}\cdot\mathbf{w})$, because each term $(cu_i + dv_i)w_i$ equals $cu_iw_i + dv_iw_i$.
- Positivity: $\mathbf{v}\cdot\mathbf{v} = v_1^2 + \cdots + v_n^2 \ge 0$, and it equals 0 only when every $v_i = 0$, that is, only for $\mathbf{v} = \mathbf{0}$.

### Length

**Definition.** The *length* (or norm) of $\mathbf{v}$ is $\lVert\mathbf{v}\rVert = \sqrt{\mathbf{v}\cdot\mathbf{v}} = \sqrt{v_1^2 + \cdots + v_n^2}$.

In the plane this is Pythagoras' theorem: the arrow $(3, 4)$ is the hypotenuse of a right triangle with legs 3 and 4, so its length is $\sqrt{9 + 16} = 5$. In three dimensions it is Pythagoras used twice. For $\mathbf{v} = (1, 2, 2)$, the shadow of the arrow on the floor, $(1, 2, 0)$, has length $\sqrt{1 + 4} = \sqrt 5$ by the plane case; the arrow itself is the hypotenuse of a right triangle with that shadow as one leg and the height 2 as the other, so $\lVert\mathbf{v}\rVert = \sqrt{5 + 4} = 3$. That agrees with $\sqrt{1 + 4 + 4} = 3$ from the formula. In $\mathbf{R}^n$ for $n \ge 4$ we cannot draw the triangles, so the formula becomes the definition.

Scaling a vector scales its length: $\lVert c\mathbf{v}\rVert = \lvert c\rvert\,\lVert\mathbf{v}\rVert$. Proof: $\lVert c\mathbf{v}\rVert^2 = (c\mathbf{v})\cdot(c\mathbf{v}) = c^2(\mathbf{v}\cdot\mathbf{v})$, by linearity used twice (once in each slot, the second time after swapping the slots by symmetry); now take square roots, remembering that $\sqrt{c^2} = \lvert c\rvert$.

A *unit vector* is a vector of length 1. Any nonzero $\mathbf{v}$ can be shrunk or stretched to a unit vector pointing the same way: $\mathbf{u} = \mathbf{v}/\lVert\mathbf{v}\rVert$, because by the scaling rule $\lVert\mathbf{u}\rVert = \lVert\mathbf{v}\rVert/\lVert\mathbf{v}\rVert = 1$. For example $(3, 4)/5 = (0.6, 0.8)$. The *standard unit vectors* point along the axes: in $\mathbf{R}^2$ they are $\mathbf{i} = (1, 0)$ and $\mathbf{j} = (0, 1)$, and in $\mathbf{R}^n$ they are $\mathbf{e}_1 = (1, 0, \ldots, 0)$ up to $\mathbf{e}_n = (0, \ldots, 0, 1)$. In the plane, every unit vector has the form $(\cos\theta, \sin\theta)$, where $\theta$ is its angle with the horizontal axis.

### Perpendicular vectors

When is $\mathbf{v}$ perpendicular to $\mathbf{w}$? Draw both from the origin. The third side of the triangle they form is $\mathbf{v} - \mathbf{w}$. Pythagoras' theorem and its converse say that the angle between $\mathbf{v}$ and $\mathbf{w}$ is a right angle exactly when $\lVert\mathbf{v}\rVert^2 + \lVert\mathbf{w}\rVert^2 = \lVert\mathbf{v} - \mathbf{w}\rVert^2$. Expand the right-hand side using linearity and symmetry:

$$
\lVert\mathbf{v} - \mathbf{w}\rVert^2 = (\mathbf{v} - \mathbf{w})\cdot(\mathbf{v} - \mathbf{w}) = \mathbf{v}\cdot\mathbf{v} - \mathbf{v}\cdot\mathbf{w} - \mathbf{w}\cdot\mathbf{v} + \mathbf{w}\cdot\mathbf{w} = \lVert\mathbf{v}\rVert^2 + \lVert\mathbf{w}\rVert^2 - 2\,\mathbf{v}\cdot\mathbf{w}.
$$

So the Pythagoras condition holds exactly when $\mathbf{v}\cdot\mathbf{w} = 0$. In $\mathbf{R}^n$ we turn this into the definition: $\mathbf{v}$ and $\mathbf{w}$ are *perpendicular* (or *orthogonal*) when $\mathbf{v}\cdot\mathbf{w} = 0$. The pair $(1, 2, 2)$ and $(2, -2, 1)$ above is perpendicular.

### The angle between two vectors

> **Theorem 1.2 (the dot product measures angles)**
>
> If $\theta$ is the angle between nonzero vectors $\mathbf{v}$ and $\mathbf{w}$ in the plane or in space, then $\mathbf{v}\cdot\mathbf{w} = \lVert\mathbf{v}\rVert\,\lVert\mathbf{w}\rVert\cos\theta$.

**Proof by trigonometry** (adapted from Problem Set 1 of the course). First take unit vectors in the plane, $\mathbf{u} = (\cos\alpha, \sin\alpha)$ and $\mathbf{U} = (\cos\beta, \sin\beta)$, making angles $\alpha$ and $\beta$ with the horizontal axis. The angle between them is $\theta = \pm(\beta - \alpha)$ (modulo a full turn, and measured the short way round); since cosine is even and has period $2\pi$, in every case $\cos\theta = \cos(\beta - \alpha)$. The subtraction formula of trigonometry gives

$$
\mathbf{u}\cdot\mathbf{U} = \cos\alpha\cos\beta + \sin\alpha\sin\beta = \cos(\beta - \alpha) = \cos\theta .
$$

For general nonzero vectors in the plane write $\mathbf{v} = \lVert\mathbf{v}\rVert\,\mathbf{u}$ and $\mathbf{w} = \lVert\mathbf{w}\rVert\,\mathbf{U}$ with unit vectors $\mathbf{u}, \mathbf{U}$ (dividing by a positive length does not change a direction, so $\mathbf{u}$ and $\mathbf{U}$ make the same angle $\theta$ as $\mathbf{v}$ and $\mathbf{w}$). By linearity, $\mathbf{v}\cdot\mathbf{w} = \lVert\mathbf{v}\rVert\,\lVert\mathbf{w}\rVert\,(\mathbf{u}\cdot\mathbf{U}) = \lVert\mathbf{v}\rVert\,\lVert\mathbf{w}\rVert\cos\theta$. ∎ This argument uses coordinates in the plane. The second proof uses only lengths of the sides of a triangle, so it works equally well for two vectors in space.

**A second proof, by the law of cosines.** For a triangle with sides $a$, $b$ and the angle $\theta$ between them, the opposite side $c$ satisfies $c^2 = a^2 + b^2 - 2ab\cos\theta$. Our triangle has sides $\lVert\mathbf{v}\rVert$, $\lVert\mathbf{w}\rVert$ and $\lVert\mathbf{v} - \mathbf{w}\rVert$, so $\lVert\mathbf{v} - \mathbf{w}\rVert^2 = \lVert\mathbf{v}\rVert^2 + \lVert\mathbf{w}\rVert^2 - 2\lVert\mathbf{v}\rVert\lVert\mathbf{w}\rVert\cos\theta$. Comparing with the expansion in the previous subsection, the terms $-2\,\mathbf{v}\cdot\mathbf{w}$ and $-2\lVert\mathbf{v}\rVert\lVert\mathbf{w}\rVert\cos\theta$ must be equal. (If $\mathbf{v}$ and $\mathbf{w}$ lie on one line there is no genuine triangle, but the formula still holds: for $\mathbf{w} = c\mathbf{v}$ we have $\mathbf{v}\cdot\mathbf{w} = c\lVert\mathbf{v}\rVert^2$, while $\theta = 0^\circ$ for $c > 0$ and $180^\circ$ for $c < 0$ give $\lVert\mathbf{v}\rVert\lVert\mathbf{w}\rVert\cos\theta = \lvert c\rvert\lVert\mathbf{v}\rVert^2\cos\theta = c\lVert\mathbf{v}\rVert^2$.) ∎

The figure below makes the second proof concrete for $\mathbf{v} = (4, 1)$ and $\mathbf{w} = (1, 3)$. The dot product is $4 + 3 = 7$, and $\lVert\mathbf{v}\rVert^2 = 17$, $\lVert\mathbf{w}\rVert^2 = 10$. The third side is $\mathbf{v} - \mathbf{w} = (3, -2)$, with $\lVert\mathbf{v} - \mathbf{w}\rVert^2 = 13$, and indeed $13 = 17 + 10 - 2\cdot 7$. The angle satisfies $\cos\theta = 7/\sqrt{170} \approx 0.5369$, so $\theta \approx 57.53^\circ$. Look at the dashed side: it is the gap the dot product measures. If you imagine opening the angle to $90^\circ$, the dot product falls to zero and the dashed side becomes the hypotenuse of a right triangle.

<!-- visual:f1-2 -->

The sign of the dot product tells you the kind of angle at a glance, because $\lVert\mathbf{v}\rVert\lVert\mathbf{w}\rVert > 0$: a positive dot product means $\theta < 90^\circ$, zero means $\theta = 90^\circ$, and a negative dot product means $\theta > 90^\circ$.

### Angles in any dimension: the Cauchy–Schwarz inequality

In $\mathbf{R}^4$ and beyond there is no protractor, so we turn Theorem 1.2 around and use it as a definition: the angle between nonzero $\mathbf{v}$ and $\mathbf{w}$ is the $\theta$ between $0^\circ$ and $180^\circ$ with

$$
\cos\theta = \frac{\mathbf{v}\cdot\mathbf{w}}{\lVert\mathbf{v}\rVert\,\lVert\mathbf{w}\rVert}.
$$

This definition is only legitimate if the right-hand side always lies between $-1$ and $1$, since no angle has a cosine outside that range. That is exactly what the next theorem guarantees, in every dimension.

> **Theorem 1.3 (Cauchy–Schwarz inequality)**
>
> For all vectors $\mathbf{v}$ and $\mathbf{w}$ in $\mathbf{R}^n$, $\lvert\mathbf{v}\cdot\mathbf{w}\rvert \le \lVert\mathbf{v}\rVert\,\lVert\mathbf{w}\rVert$. Equality holds exactly when one of the vectors is a multiple of the other.

**Proof.** If $\mathbf{v}$ or $\mathbf{w}$ is the zero vector, both sides are 0 and there is nothing to prove (and the zero vector is a multiple of any vector). Otherwise let $\mathbf{u} = \mathbf{v}/\lVert\mathbf{v}\rVert$ and $\mathbf{U} = \mathbf{w}/\lVert\mathbf{w}\rVert$, two unit vectors, so $\mathbf{u}\cdot\mathbf{u} = \mathbf{U}\cdot\mathbf{U} = 1$. A squared length is never negative, so

$$
\begin{aligned}
0 \le \lVert\mathbf{u} - \mathbf{U}\rVert^2 &= \mathbf{u}\cdot\mathbf{u} - 2\,\mathbf{u}\cdot\mathbf{U} + \mathbf{U}\cdot\mathbf{U} = 2 - 2\,\mathbf{u}\cdot\mathbf{U},\\
0 \le \lVert\mathbf{u} + \mathbf{U}\rVert^2 &= \mathbf{u}\cdot\mathbf{u} + 2\,\mathbf{u}\cdot\mathbf{U} + \mathbf{U}\cdot\mathbf{U} = 2 + 2\,\mathbf{u}\cdot\mathbf{U}.
\end{aligned}
$$

The first line gives $\mathbf{u}\cdot\mathbf{U} \le 1$ and the second gives $\mathbf{u}\cdot\mathbf{U} \ge -1$, so $\lvert\mathbf{u}\cdot\mathbf{U}\rvert \le 1$. Since $\mathbf{v}\cdot\mathbf{w} = \lVert\mathbf{v}\rVert\lVert\mathbf{w}\rVert\,(\mathbf{u}\cdot\mathbf{U})$, multiplying by the positive number $\lVert\mathbf{v}\rVert\lVert\mathbf{w}\rVert$ gives the inequality.

Equality $\lvert\mathbf{u}\cdot\mathbf{U}\rvert = 1$ means that one of the two squared lengths above is exactly 0, so $\mathbf{U} = \mathbf{u}$ or $\mathbf{U} = -\mathbf{u}$; in other words $\mathbf{w}$ is a multiple of $\mathbf{v}$. Conversely, if $\mathbf{w} = c\mathbf{v}$ then $\lvert\mathbf{v}\cdot\mathbf{w}\rvert = \lvert c\rvert\,\lVert\mathbf{v}\rVert^2 = \lVert\mathbf{v}\rVert\,\lVert c\mathbf{v}\rVert$, so equality holds. ∎

Notice that this proof never used a picture or a protractor, only the three properties of the dot product. That is why it works in $\mathbf{R}^{100}$ just as well as in the plane. ZoomNotes, the course's summary notes, makes the same point the other way round: in the plane, $\lvert\cos\theta\rvert \le 1$ is one way to see the inequality.

A second inequality follows immediately, and it says that a straight path is never longer than a detour.

> **Theorem 1.4 (triangle inequality)**
>
> For all $\mathbf{v}, \mathbf{w}$ in $\mathbf{R}^n$, $\lVert\mathbf{v} + \mathbf{w}\rVert \le \lVert\mathbf{v}\rVert + \lVert\mathbf{w}\rVert$.

**Proof.** Expand and then apply Cauchy–Schwarz to the middle term:

$$
\lVert\mathbf{v} + \mathbf{w}\rVert^2 = \lVert\mathbf{v}\rVert^2 + 2\,\mathbf{v}\cdot\mathbf{w} + \lVert\mathbf{w}\rVert^2 \le \lVert\mathbf{v}\rVert^2 + 2\lVert\mathbf{v}\rVert\lVert\mathbf{w}\rVert + \lVert\mathbf{w}\rVert^2 = \big(\lVert\mathbf{v}\rVert + \lVert\mathbf{w}\rVert\big)^2 .
$$

Both $\lVert\mathbf{v} + \mathbf{w}\rVert$ and $\lVert\mathbf{v}\rVert + \lVert\mathbf{w}\rVert$ are nonnegative, so taking square roots keeps the inequality. ∎

> **Worked example 1.3: an angle in four dimensions**
>
> Let $\mathbf{v} = (1, 2, 3, 4)$ and $\mathbf{w} = (4, 3, 2, 1)$ in $\mathbf{R}^4$.
>
> Dot product: $\mathbf{v}\cdot\mathbf{w} = 4 + 6 + 6 + 4 = 20$.
>
> Lengths: $\lVert\mathbf{v}\rVert^2 = 1 + 4 + 9 + 16 = 30$ and likewise $\lVert\mathbf{w}\rVert^2 = 30$, so both lengths are $\sqrt{30} \approx 5.477$.
>
> Angle: $\cos\theta = 20/(\sqrt{30}\sqrt{30}) = 20/30 = 2/3$, so $\theta \approx 48.19^\circ$.
>
> Cauchy–Schwarz check: $\lvert 20\rvert \le 30$. Triangle inequality check: $\mathbf{v} + \mathbf{w} = (5, 5, 5, 5)$ has length $\sqrt{100} = 10$, which is less than $2\sqrt{30} \approx 10.954$.

> **Worked example 1.4: an angle you can see in a cube**
>
> Let $\mathbf{v} = (1, 1, 0)$ and $\mathbf{w} = (1, 0, 1)$. Then $\mathbf{v}\cdot\mathbf{w} = 1$ and both lengths are $\sqrt 2$, so $\cos\theta = 1/2$ and $\theta = 60^\circ$.
>
> Sanity check without the formula: $\mathbf{v}$ and $\mathbf{w}$ are diagonals of two faces of the unit cube that meet at the origin. The third side of their triangle is $\mathbf{v} - \mathbf{w} = (0, 1, -1)$, also of length $\sqrt 2$. A triangle with three equal sides is equilateral, and every angle of an equilateral triangle is $60^\circ$.

### Where the dot product earns its keep

Physics: when a constant force $\mathbf{F}$ moves an object through a displacement $\mathbf{d}$, the work done is $W = \mathbf{F}\cdot\mathbf{d}$. Only the part of the force along the motion does work. A force of $(3, 4)$ newtons moving an object $(2, 0)$ metres does $W = 6$ joules of work; the vertical part of the force does nothing for horizontal motion. Economics: if you buy quantities $\mathbf{q} = (3, 2, 5)$ of three goods at prices $\mathbf{p} = (4, 10, 1)$, the bill is $\mathbf{q}\cdot\mathbf{p} = 12 + 20 + 5 = 37$ currency units. (ZoomNotes lists both examples, "work = movements · forces" and "income = quantities · prices".)

> **Beyond the course: how similar are two documents?**
>
> Search engines and recommendation systems often represent a document by a vector of word counts. Suppose we count the words "matrix", "vector" and "cake". Document A has counts $\mathbf{a} = (2, 1, 0)$, document B has $\mathbf{b} = (4, 2, 1)$ and document C has $\mathbf{c} = (0, 1, 3)$. The *cosine similarity* $\mathbf{a}\cdot\mathbf{b}/(\lVert\mathbf{a}\rVert\lVert\mathbf{b}\rVert) = 10/(\sqrt5\sqrt{21}) \approx 0.976$ says A and B are about the same topic, even though B is longer. For A and C it is $1/(\sqrt5\sqrt{10}) \approx 0.141$: different topics. Dividing by the lengths is what makes the measure ignore document size, and Cauchy–Schwarz guarantees the answer always lies between $-1$ and 1 (here between 0 and 1, since counts are never negative).

> **Warning: lengths depend on units**
>
> The length of a vector is meaningful only when its components are measured in comparable units. If one component is a mass in grams and another a distance in kilometres, changing grams to kilograms changes the length and every angle. In applications, rescaling the components sensibly (or deciding that only the dot product, not the angle, matters) is part of the modelling, not part of the mathematics.

## 1.5 The row picture: one equation at a time

### Two equations, two lines

Return to the opening system $x + 2y = 4$, $3x + y = 7$. In the row picture each equation is drawn separately as the set of all points $(x, y)$ that satisfy it.

An equation $a x + b y = c$ with $a$ and $b$ not both zero describes a straight line. (This is where the word *linear* comes from.) The easiest way to draw it is through two of its points. For $x + 2y = 4$: when $y = 0$, $x = 4$; when $x = 0$, $y = 2$. So the line passes through $(4, 0)$ and $(0, 2)$. For $3x + y = 7$: when $x = 0$, $y = 7$; when $y = 0$, $x = 7/3$. The two lines cross at the only point that satisfies both equations, $(2, 1)$.

The dot product explains which way each line runs. The equation $a x + b y = c$ says $(a, b)\cdot(x, y) = c$. If $\mathbf{p}$ and $\mathbf{q}$ are two points on the line, then $(a, b)\cdot(\mathbf{p} - \mathbf{q}) = c - c = 0$. So every arrow lying along the line is perpendicular to the row $(a, b)$ of coefficients: each row of the matrix is a *normal vector* to its own line.

Two lines in a plane can meet in three ways, and the next figure shows all three.

- They cross at one point: exactly one solution. This is the normal case, the opening example.
- They are parallel and distinct: no solution. Example: $x + 2y = 4$ and $2x + 4y = 3$. Doubling the first equation gives $2x + 4y = 8$, which contradicts $2x + 4y = 3$.
- They are the same line: infinitely many solutions. Example: $x + 2y = 4$ and $2x + 4y = 8$. The second equation is just the first one doubled, so every point of the line is a solution.

<!-- visual:f1-3 -->

When are two lines parallel? Exactly when their normal vectors, the rows $(a_1, b_1)$ and $(a_2, b_2)$, point along the same line. By Theorem 1.1 and its converse, that happens exactly when $a_1b_2 - a_2b_1 = 0$. Now look back at the column picture of the same system: the columns are $(a_1, a_2)$ and $(b_1, b_2)$, and Theorem 1.1 said they fail to fill the plane exactly when $D = a_1b_2 - a_2b_1 = 0$. It is the same number. For a 2 by 2 system the rows are parallel exactly when the columns are parallel. This is a first glimpse of a deep fact proved in Chapter 6: the rows and the columns of any matrix always carry the same amount of independent information.

### Three equations, three planes

With three unknowns $x, y, z$, each equation describes a plane in three-dimensional space. Take the system

$$
\begin{aligned}
2x + y \phantom{{}+z} &= 1\\
x + 3y + z &= 3\\
y + 2z &= 1 .
\end{aligned}
$$

The first plane does not involve $z$ at all, so it is "vertical": whenever $(x, y, 0)$ lies on it, so does $(x, y, z)$ for every height $z$. Two planes that are not parallel meet in a line. Let us find the line where the first two planes meet. The first equation gives $y = 1 - 2x$; substituting into the second gives $z = 3 - x - 3(1 - 2x) = 5x$. So the line consists of the points $(x,\ 1 - 2x,\ 5x) = (0, 1, 0) + x(1, -2, 5)$. The third plane cuts this line where $(1 - 2x) + 2(5x) = 1$, that is $8x = 0$. So $x = 0$ and the three planes share exactly one point, $(0, 1, 0)$. Check in all three equations: $0 + 1 = 1$, $0 + 3 + 0 = 3$, $1 + 0 = 1$.

In three dimensions there are more ways to fail. Two of the planes might be parallel. More subtly, the three planes can fail to have a common point even when no two of them are parallel. Consider

$$
x + y = 1, \qquad y + z = 1, \qquad x + 2y + z = 3 .
$$

The first two planes meet in the line $(x,\ 1 - x,\ x)$, since $y = 1 - x$ and then $z = 1 - y = x$. On that line the third left side is $x + 2(1 - x) + x = 2$, never 3. So the line misses the third plane entirely: it runs parallel to it. The reason is visible in the rows: the third left side is exactly the sum of the first two, so any common solution would need $1 + 1 = 3$. If the third right side were 2 instead of 3, every point of the line would satisfy all three equations, and there would be infinitely many solutions. (Problem Set 1 of the course asks for a third equation of exactly this kind.)

### Many equations: hyperplanes

With $n$ unknowns, a single equation $a_1x_1 + \cdots + a_nx_n = b$ describes a "flat" piece of $\mathbf{R}^n$ of one dimension less, called a *hyperplane*. The row picture of $n$ equations is $n$ hyperplanes, which in the good case meet in exactly one point. As Strang remarks in Lecture 1, the row picture becomes harder and harder to see as the dimension grows: two lines are easy, three planes are already hard to draw, and four-dimensional pictures are out of reach. That is one reason to prefer the column picture.

## 1.6 The column picture: combining columns

The column picture reads the same equations as one vector equation. For the opening system,

$$
x\begin{bmatrix}1\\3\end{bmatrix} + y\begin{bmatrix}2\\1\end{bmatrix} = \begin{bmatrix}4\\7\end{bmatrix}.
$$

The columns of the coefficient table are vectors, the unknowns are the coefficients, and solving the system means finding the linear combination of the columns that equals the right-hand side. The row picture and the column picture are not two different problems: they are the same equations read along the rows or down the columns.

The interactive below shows both pictures of a 2 by 2 system. Type in the matrix and the right-hand side, then use the toggle. In the row picture you see two lines and their crossing point. In the column picture you see the two columns, a stretched copy of each laid head to tail, and the right-hand side $\mathbf{b}$ at the end. The numbers $x$ and $y$ in the readout are the coordinates of the crossing point in one view and the stretching factors in the other. Then try a singular matrix such as rows $(1, 2)$ and $(2, 4)$: the lines become parallel, and at the same moment the two columns fall onto one line.

<!-- visual:i1-2 -->

The column picture pays off in three dimensions. The 3 by 3 system of the previous section reads

$$
x\begin{bmatrix}2\\1\\0\end{bmatrix} + y\begin{bmatrix}1\\3\\1\end{bmatrix} + z\begin{bmatrix}0\\1\\2\end{bmatrix} = \begin{bmatrix}1\\3\\1\end{bmatrix}.
$$

Look at the right-hand side: it *is* the second column. So one copy of column 2 and nothing of the others does the job, $(x, y, z) = (0, 1, 0)$, the same point the three planes shared. Now change the right-hand side to $(2, 2, 2)$. In the row picture this gives three new planes (parallel to the old ones, since the left sides have not changed) meeting at some new point that we would have to recompute. In the column picture the three columns stay exactly where they were and only the target moves. Since $(2, 1, 0) + (0, 1, 2) = (2, 2, 2)$, the new target is column 1 plus column 3, and the solution is $(1, 0, 1)$. Check in the rows: $2 + 0 = 2$, $1 + 0 + 1 = 2$, $0 + 2 = 2$.

This is the column picture's great strength: the matrix stays fixed while the right-hand side changes, so its columns are a permanent set of building blocks. It also turns the most important question about a system into a question about those building blocks:

> **Key idea: the central question**
>
> Can $A\mathbf{x} = \mathbf{b}$ be solved for every right-hand side $\mathbf{b}$? In the language of combinations: do the linear combinations of the columns of $A$ fill the whole space?

For the 2 by 2 opening system the answer is yes, by Theorem 1.1, because $D = 1\cdot 1 - 3\cdot 2 = -5 \neq 0$. For the 3 by 3 system above the answer is also yes: its three columns do not lie in a common plane. Chapter 2 gives the systematic test (three nonzero pivots), so we postpone the proof until then. Section 1.8 looks at matrices for which the answer is no.

## 1.7 Matrices and the product Ax

### Matrices

**Definition.** An $m$ by $n$ matrix is a rectangular array of numbers with $m$ rows and $n$ columns. The number in row $i$ and column $j$ is called the $(i, j)$ *entry* and is written $a_{ij}$: row number first, column number second.

A 2 by 3 example:

$$
A = \begin{bmatrix} 1 & 2 & 0 \\ 3 & -1 & 4 \end{bmatrix}, \qquad a_{11} = 1,\quad a_{12} = 2,\quad a_{21} = 3,\quad a_{23} = 4 .
$$

We can view $A$ as three columns sitting side by side, $\mathbf{a}_1 = (1, 3)$, $\mathbf{a}_2 = (2, -1)$ and $\mathbf{a}_3 = (0, 4)$, each a vector in $\mathbf{R}^2$; or as two rows stacked on top of each other, $\begin{bmatrix}1 & 2 & 0\end{bmatrix}$ and $\begin{bmatrix}3 & -1 & 4\end{bmatrix}$.

### Multiplying a matrix by a vector, by columns

The column picture tells us what $A\mathbf{x}$ must mean.

**Definition.** If $A$ is $m$ by $n$ with columns $\mathbf{a}_1, \ldots, \mathbf{a}_n$, and $\mathbf{x} = (x_1, \ldots, x_n)$ is a vector in $\mathbf{R}^n$, then

$$
A\mathbf{x} = x_1\mathbf{a}_1 + x_2\mathbf{a}_2 + \cdots + x_n\mathbf{a}_n .
$$

In words: **$A\mathbf{x}$ is a linear combination of the columns of $A$, and the components of $\mathbf{x}$ are the coefficients.** This is the sentence to remember from this chapter. Notice the shapes: $\mathbf{x}$ must have one component for each column of $A$, and the result has one component for each row of $A$, so it lives in $\mathbf{R}^m$.

### The same product, by rows

Look at component number $i$ of $x_1\mathbf{a}_1 + \cdots + x_n\mathbf{a}_n$. Column $\mathbf{a}_j$ contributes its $i$-th entry $a_{ij}$ multiplied by $x_j$, so component $i$ equals

$$
(A\mathbf{x})_i = a_{i1}x_1 + a_{i2}x_2 + \cdots + a_{in}x_n = \sum_{j=1}^{n} a_{ij}x_j .
$$

That is precisely the dot product of row $i$ of $A$ with $\mathbf{x}$. So there are two ways to compute $A\mathbf{x}$: by columns (a combination of columns) and by rows (one dot product per row). They always agree, because they add up exactly the same products $a_{ij}x_j$, only grouped differently. Each equation of the system $A\mathbf{x} = \mathbf{b}$ is "row $i$ dotted with $\mathbf{x}$ equals $b_i$", which is the row picture.

> **Worked example 1.5: one product, computed two ways**
>
> Let $A = \begin{bmatrix} 1 & 2 & 0 \\ 3 & -1 & 4 \end{bmatrix}$ and $\mathbf{x} = (2, 1, 3)$.
>
> By columns: $A\mathbf{x} = 2\begin{bmatrix}1\\3\end{bmatrix} + 1\begin{bmatrix}2\\-1\end{bmatrix} + 3\begin{bmatrix}0\\4\end{bmatrix} = \begin{bmatrix}2 + 2 + 0\\ 6 - 1 + 12\end{bmatrix} = \begin{bmatrix}4\\17\end{bmatrix}$.
>
> By rows: the first row gives $(1, 2, 0)\cdot(2, 1, 3) = 2 + 2 + 0 = 4$, and the second row gives $(3, -1, 4)\cdot(2, 1, 3) = 6 - 1 + 12 = 17$.
>
> Both give $A\mathbf{x} = (4, 17)$. In Lecture 1 Strang computes a 2 by 2 product both ways in the same spirit.

Which way should you use? The course's ZoomNotes give practical advice: the row way (dot products) is usually the convenient way to compute with numbers, while the column way (combinations of columns) is the way to understand what is going on. Both give the same answer from the same multiplications.

### Two first properties

The *identity matrix* $I$ has 1s on its main diagonal (the entries $a_{11}, a_{22}, \ldots$) and 0s everywhere else. Its columns are the standard unit vectors, so $I\mathbf{x} = x_1\mathbf{e}_1 + \cdots + x_n\mathbf{e}_n = \mathbf{x}$ for every $\mathbf{x}$. It plays the role of the number 1.

Matrix–vector multiplication is *linear*: for all vectors $\mathbf{x}, \mathbf{y}$ and scalars $c, d$,

$$
A(c\mathbf{x} + d\mathbf{y}) = c\,A\mathbf{x} + d\,A\mathbf{y} .
$$

Proof: the vector $c\mathbf{x} + d\mathbf{y}$ has components $cx_j + dy_j$, so by the column definition $A(c\mathbf{x} + d\mathbf{y}) = \sum_j (cx_j + dy_j)\mathbf{a}_j = c\sum_j x_j\mathbf{a}_j + d\sum_j y_j\mathbf{a}_j = c\,A\mathbf{x} + d\,A\mathbf{y}$, using the rules of vector arithmetic from Section 1.2. ∎ Linearity is the property that gives *linear* algebra its name; Chapter 17 turns it into the definition of a linear transformation.

### Solvable means "b is a combination of the columns"

Since $A\mathbf{x}$ ranges over all combinations of the columns, we have the cleanest possible test: $A\mathbf{x} = \mathbf{b}$ has a solution exactly when $\mathbf{b}$ is a linear combination of the columns of $A$. This holds for rectangular matrices too, and it is often the quickest way to see that a system has no solution.

> **Worked example 1.6: three equations, two unknowns**
>
> Let $A = \begin{bmatrix} 1 & 2\\ 3 & 1\\ 2 & 4\end{bmatrix}$. Is $\mathbf{b} = (5, 5, 10)$ a combination of its two columns? Is $\mathbf{b}' = (5, 5, 9)$?
>
> We need $x(1, 3, 2) + y(2, 1, 4) = \mathbf{b}$. The first two components give $x + 2y = 5$ and $3x + y = 5$. From the first, $x = 5 - 2y$; then $3(5 - 2y) + y = 5$ gives $15 - 5y = 5$, so $y = 2$ and $x = 1$. These are the only values that satisfy the first two equations, so everything depends on the third component: $2x + 4y = 2 + 8 = 10$.
>
> For $\mathbf{b} = (5, 5, 10)$ the third equation holds, so $\mathbf{b} = 1\cdot(\text{column 1}) + 2\cdot(\text{column 2})$ and $\mathbf{x} = (1, 2)$.
>
> For $\mathbf{b}' = (5, 5, 9)$ the third equation would need $10 = 9$, so there is no solution: $\mathbf{b}'$ is not a combination of the columns.
>
> Geometrically, two columns in $\mathbf{R}^3$ fill only a plane through the origin. Most vectors of $\mathbf{R}^3$ are off that plane. The vector $(5, 5, 10)$ happens to lie on it and $(5, 5, 9)$ does not. Exam 1 of the course asks exactly this kind of question about a 3 by 2 matrix.

## 1.8 Singular systems: when the pictures fail

### Nonsingular and singular

We now name the good and the bad cases. A square matrix $A$ (one with $n$ rows and $n$ columns) is called *nonsingular* when $A\mathbf{x} = \mathbf{b}$ has exactly one solution for every $\mathbf{b}$ in $\mathbf{R}^n$; otherwise it is *singular*. Strang also calls the good matrices *invertible*, and Chapter 2 will justify that word by constructing the inverse matrix. Chapter 2 also proves that, for a square matrix, "a solution for every $\mathbf{b}$", "exactly one solution for every $\mathbf{b}$" and "only $\mathbf{x} = \mathbf{0}$ solves $A\mathbf{x} = \mathbf{0}$" are all the same condition. For now we look at what singularity means in the two pictures.

### The column picture of a singular matrix

Strang describes the failure in Lecture 1 with three columns in $\mathbf{R}^3$: if all three columns lie in the same plane, then every combination of them lies in that plane too. Right-hand sides in the plane can be reached; right-hand sides off the plane cannot. The columns then fail to fill space, and the matrix is singular.

How can three columns end up in one plane? When one of them is a combination of the others, for example column 3 = column 1 + column 2. Then column 3 contributes nothing new. The same thing can be said in a symmetric way that does not single out any column: some combination of the columns, with coefficients not all zero, equals the zero vector. When that happens we call the columns *dependent* (Chapter 6 makes the word precise). Dependence has two immediate consequences.

- There is a nonzero vector $\mathbf{x}_0$ with $A\mathbf{x}_0 = \mathbf{0}$: its components are the coefficients of the combination that gives zero.
- Solutions are never unique. If $A\mathbf{x} = \mathbf{b}$, then by linearity $A(\mathbf{x} + t\mathbf{x}_0) = A\mathbf{x} + t\,A\mathbf{x}_0 = \mathbf{b}$ for every number $t$, so there are infinitely many solutions.

So a square matrix with dependent columns is singular: for each $\mathbf{b}$ there are either no solutions or infinitely many. For 2 by 2 matrices Theorem 1.1 shows that dependent columns also leave some $\mathbf{b}$ unreachable (if $D \neq 0$, Theorem 1.1 with $\mathbf{b} = \mathbf{0}$ allows only the zero combination, so dependent columns force $D = 0$, and then all combinations lie on one line); for $n$ by $n$ matrices the same is true, and Chapter 2 proves it.

> **Worked example 1.7: three columns in one plane**
>
> Let $S = \begin{bmatrix} 1 & 2 & 4\\ 0 & 1 & 1\\ 2 & 3 & 7\end{bmatrix}$. Its third column is $2(1, 0, 2) + (2, 1, 3) = (4, 1, 7)$, twice column 1 plus column 2. So $2\cdot(\text{col }1) + 1\cdot(\text{col }2) - 1\cdot(\text{col }3) = \mathbf{0}$, which means $S\mathbf{x}_0 = \mathbf{0}$ for $\mathbf{x}_0 = (2, 1, -1)$. Check by rows: $2 + 2 - 4 = 0$, $0 + 1 - 1 = 0$, $4 + 3 - 7 = 0$.
>
> Which right-hand sides can be reached? The rows are dependent too: row 3 equals $2\cdot(\text{row }1) - (\text{row }2)$, since $2(1, 2, 4) - (0, 1, 1) = (2, 3, 7)$. Apply the same combination to the three equations: twice equation 1 minus equation 2 has exactly the left side of equation 3, so a solution can exist only if $b_3 = 2b_1 - b_2$, that is, $-2b_1 + b_2 + b_3 = 0$. All three columns satisfy this test (for example $-2 + 0 + 2 = 0$ for column 1), so they lie in the plane $-2b_1 + b_2 + b_3 = 0$, and so do all their combinations. Conversely, columns 1 and 2 are not parallel, so their combinations already fill a whole plane through the origin; that plane lies inside the plane $-2b_1 + b_2 + b_3 = 0$, hence equals it. So the reachable right-hand sides are exactly those satisfying the test.
>
> Reachable case: $\mathbf{b} = (3, 1, 5)$ passes the test, since $-6 + 1 + 5 = 0$. In fact $\mathbf{b}$ is column 1 plus column 2, so $\mathbf{x} = (1, 1, 0)$ is one solution, and every $\mathbf{x} = (1, 1, 0) + t(2, 1, -1) = (1 + 2t,\ 1 + t,\ -t)$ is another. With $t = 1$: $\mathbf{x} = (3, 2, -1)$ and $S\mathbf{x} = (3 + 4 - 4,\ 0 + 2 - 1,\ 6 + 6 - 7) = (3, 1, 5)$.
>
> Unreachable case: $\mathbf{b} = (1, 0, 0)$ fails the test, since $-2 + 0 + 0 = -2 \neq 0$. No combination of the columns reaches it, and the system has no solution.

The row picture of the same matrix tells the same story. The three planes have normal vectors $(1, 2, 4)$, $(0, 1, 1)$ and $(2, 3, 7)$, no two of them parallel. But the third left side is a combination of the first two, so the third plane either contains the whole line where the first two planes meet (when $b_3 = 2b_1 - b_2$, infinitely many solutions) or runs parallel to that line and misses it (otherwise, no solution). Singular means the same thing in both pictures: the columns fail to fill space, and the rows fail to pin down a single point.

The next figure shows the simplest singular case, in the plane, where everything can be drawn exactly. The matrix $\begin{bmatrix}2 & 4\\ 1 & 2\end{bmatrix}$ has columns $(2, 1)$ and $(4, 2)$, and the second is twice the first. All combinations lie on the line through $(2, 1)$. The target $(6, 3)$ is on that line and can be reached in infinitely many ways, for instance $3\cdot(2, 1)$, or $1\cdot(2, 1) + 1\cdot(4, 2)$. The target $(1, 3)$ is off the line and cannot be reached at all.

<!-- visual:f1-4 -->

### Thinking in nine dimensions

In Lecture 1 Strang invites his students to imagine nine equations in nine unknowns. The column picture then has nine columns, each a vector in $\mathbf{R}^9$, and the question is whether their combinations fill all of $\mathbf{R}^9$. Nobody can visualise this, yet the reasoning is identical to the plane: if the ninth column happens to equal the eighth, it contributes nothing new, and the combinations fill at most an eight-dimensional flat piece inside $\mathbf{R}^9$ (exactly eight if the remaining eight columns are independent, fewer if there is further dependence). Some right-hand sides are then out of reach. Strang also remarks that a 9 by 9 matrix produced by a computer's random-number generator would be invertible: singular matrices are special, and an arbitrary choice of numbers essentially never produces one. Much of this course is about understanding those special cases, because in applications they are exactly the ones that carry meaning.

> **Key idea: two pictures, one question**
>
> Row picture: each equation is a line, a plane, or a hyperplane, and a solution is a point common to all of them. Column picture: $A\mathbf{x}$ is a combination of the columns, and a solution is a set of coefficients that produces $\mathbf{b}$. A square matrix is nonsingular when its columns are independent enough to fill the whole space; then the hyperplanes meet in exactly one point. If some combination of the columns gives zero, the matrix is singular, and each system $A\mathbf{x} = \mathbf{b}$ has either no solution or infinitely many.

## 1.9 Exercises

1. **(Computation)** Let $\mathbf{u} = (2, -1, 3)$ and $\mathbf{v} = (1, 4, -2)$. Compute $\mathbf{u} + \mathbf{v}$, $\mathbf{u} - \mathbf{v}$ and $3\mathbf{u} - 2\mathbf{v}$. Find the vector $\mathbf{w}$ with $\mathbf{u} + \mathbf{w} = \mathbf{0}$. Find the number $c$ for which $\mathbf{u} + c\mathbf{v}$ has third component zero, and write down that vector.
2. **(Concept)** Describe geometrically the set of all combinations: (a) $c(1, 3)$ in $\mathbf{R}^2$; (b) $c(1, 3) + d(-2, -6)$; (c) $c(1, 3) + d(2, 1)$; (d) $c(1, 0, 0) + d(0, 1, 1)$ in $\mathbf{R}^3$; (e) $c(1, 0, 0) + d(0, 1, 1) + e(1, 1, 1)$.
3. **(Computation)** Find $c$ and $d$ with $c(2, 1) + d(1, 3) = (8, 9)$, first by solving two equations and then with the formula of Theorem 1.1.
4. **(Computation)** For $\mathbf{v} = (2, -1, 2)$ and $\mathbf{w} = (3, 0, 4)$ find $\lVert\mathbf{v}\rVert$, $\lVert\mathbf{w}\rVert$, unit vectors in the directions of $\mathbf{v}$ and $\mathbf{w}$, the dot product $\mathbf{v}\cdot\mathbf{w}$, and the angle between $\mathbf{v}$ and $\mathbf{w}$. Check the Cauchy–Schwarz inequality.
5. **(Computation and concept)** (a) Find all vectors in $\mathbf{R}^2$ perpendicular to $(3, 4)$, and the two unit vectors among them. (b) Describe all vectors in $\mathbf{R}^3$ perpendicular to $(1, 1, 1)$, and show that they are exactly the combinations of $(1, -1, 0)$ and $(1, 0, -1)$.
6. **(Proof)** (Adapted from Problem Set 1.) (a) Find three vectors in the plane whose three pairwise dot products are all negative. (b) Prove that four nonzero vectors in the plane cannot have all six pairwise dot products negative.
7. **(Proof)** Prove the parallelogram law $\lVert\mathbf{v} + \mathbf{w}\rVert^2 + \lVert\mathbf{v} - \mathbf{w}\rVert^2 = 2\lVert\mathbf{v}\rVert^2 + 2\lVert\mathbf{w}\rVert^2$ for all vectors in $\mathbf{R}^n$, check it for $\mathbf{v} = (3, 1)$ and $\mathbf{w} = (1, 2)$, and say what it means for a parallelogram.
8. **(Proof)** Give a second proof of the Cauchy–Schwarz inequality: for $\mathbf{w} \neq \mathbf{0}$ consider $f(t) = \lVert\mathbf{v} - t\mathbf{w}\rVert^2$, which is never negative, and evaluate it at its lowest point. Check the steps numerically for $\mathbf{v} = (1, 2, 3, 4)$ and $\mathbf{w} = (4, 3, 2, 1)$.
9. **(Computation)** Decide for each system whether there is one solution, none, or infinitely many, and describe the row picture: (a) $2x - y = 1$, $x + y = 5$; (b) $2x - y = 1$, $-4x + 2y = 3$; (c) $2x - y = 1$, $-4x + 2y = -2$. (d) For which number $k$ does the system $x + ky = 2$, $3x + 6y = 5$ fail to have exactly one solution, and what happens then?
10. **(Concept)** (Adapted from Problem Set 1.) The planes $x + y + z = 2$ and $x + 2y + 3z = 1$ meet in a line. Find a third equation, whose plane is parallel to neither of them, that cannot be solved together with them. Explain the row picture.
11. **(Computation)** Let $A$ have columns $(1, 2, 4)$ and $(1, 3, 1)$. (a) Is $\mathbf{b} = (3, 8, 6)$ a combination of the columns? (b) Is $\mathbf{b}' = (3, 8, 5)$? (c) Find the single equation that a vector $(b_1, b_2, b_3)$ must satisfy to be a combination of the columns.
12. **(Computation)** Compute $A\mathbf{x}$ by columns and by rows for $A = \begin{bmatrix} 2 & 0 & -1\\ 1 & 3 & 2\\ 0 & -2 & 5\end{bmatrix}$ and $\mathbf{x} = (3, 1, 2)$. Write the third component of $A\mathbf{x}$ with the summation sign, using the entries $a_{3j}$.
13. **(Concept and computation)** (Adapted from Problem Set 1.) Let $\mathbf{w}_1 = (1, 1, 0)$, $\mathbf{w}_2 = (0, 1, 1)$ and $\mathbf{w}_3 = (1, 3, 2)$. (a) Find a combination $x_1\mathbf{w}_1 + x_2\mathbf{w}_2 + x_3\mathbf{w}_3$ with not all $x_i$ zero that gives the zero vector. (b) Explain why the three vectors lie in a plane. (c) Find the condition on $\mathbf{b}$ for the matrix $W$ with these columns to have a solution of $W\mathbf{x} = \mathbf{b}$, and show that $(1, 0, 0)$ is unreachable.
14. **(Application)** (Adapted from Problem Set 1.) A population moves between a city and its suburbs. Each year 90% of city residents stay and 10% move out, while 20% of suburban residents move into the city and 80% stay. With $\mathbf{u}_k$ = (fraction in city, fraction in suburbs) in year $k$, this says $\mathbf{u}_{k+1} = A\mathbf{u}_k$ with $A = \begin{bmatrix} 0.9 & 0.2\\ 0.1 & 0.8\end{bmatrix}$. (a) Starting from $\mathbf{u}_0 = (1, 0)$ compute $\mathbf{u}_1$, $\mathbf{u}_2$, $\mathbf{u}_3$. (b) Prove that the components of $A\mathbf{u}$ always have the same sum as those of $\mathbf{u}$. (c) Find the vector $\mathbf{s}$ with components adding to 1 and $A\mathbf{s} = \mathbf{s}$.
15. **(Application)** A foundry has three alloys. Per kilogram, alloy 1 contains 0.6 kg copper, 0.3 kg zinc and 0.1 kg tin; alloy 2 contains 0.8, 0.1 and 0.1 kg; alloy 3 contains 0.5, 0.2 and 0.3 kg. (a) Write the problem "blend $x$, $y$, $z$ kilograms to obtain exactly 6.4 kg of copper, 2.2 kg of zinc and 1.4 kg of tin" in the column picture and as $A\mathbf{x} = \mathbf{b}$. (b) Verify that $(x, y, z) = (5, 3, 2)$ works. (c) Show, without solving, that every solution must satisfy $x + y + z = 10$, and explain this in words. (d) Which requirement of the real problem is not expressed by the equations?
16. **(Concept)** (Adapted from Problem Set 1.) Every row of a 100 by 100 matrix $A$ is $(1, 2, 3, \ldots, 100)$. (a) Describe the row picture and the column picture of $A\mathbf{x} = \mathbf{0}$. (b) Write down two different nonzero solutions. (c) Find the lengths of the columns.

### Solutions

> **Solution 1.1**
>
> Componentwise: $\mathbf{u} + \mathbf{v} = (2 + 1,\ -1 + 4,\ 3 - 2) = (3, 3, 1)$ and $\mathbf{u} - \mathbf{v} = (2 - 1,\ -1 - 4,\ 3 + 2) = (1, -5, 5)$.
>
> $3\mathbf{u} = (6, -3, 9)$ and $2\mathbf{v} = (2, 8, -4)$, so $3\mathbf{u} - 2\mathbf{v} = (6 - 2,\ -3 - 8,\ 9 + 4) = (4, -11, 13)$.
>
> $\mathbf{u} + \mathbf{w} = \mathbf{0}$ forces each component of $\mathbf{w}$ to be minus the matching component of $\mathbf{u}$: $\mathbf{w} = -\mathbf{u} = (-2, 1, -3)$.
>
> The third component of $\mathbf{u} + c\mathbf{v}$ is $3 - 2c$, which is zero for $c = 3/2$. Then $\mathbf{u} + \tfrac32\mathbf{v} = (2 + 1.5,\ -1 + 6,\ 3 - 3) = (3.5, 5, 0)$.

> **Solution 1.2**
>
> (a) All multiples of $(1, 3)$: the line through the origin with slope 3 (it contains $(1, 3)$, $(-1, -3)$, $(2, 6)$ and so on).
>
> (b) Since $(-2, -6) = -2(1, 3)$, every combination equals $(c - 2d)(1, 3)$, so we get the same line as in (a). The second vector adds nothing.
>
> (c) For $\mathbf{v} = (1, 3)$ and $\mathbf{w} = (2, 1)$, $D = 1\cdot 1 - 3\cdot 2 = -5 \neq 0$, so by Theorem 1.1 the combinations fill the whole plane $\mathbf{R}^2$.
>
> (d) $c(1, 0, 0) + d(0, 1, 1) = (c, d, d)$. These are exactly the points whose second and third coordinates are equal: the plane $y = z$ through the origin. It contains the $x$-axis and the direction $(0, 1, 1)$.
>
> (e) The third vector is $(1, 1, 1) = (1, 0, 0) + (0, 1, 1)$, already in that plane, so it adds nothing new: the combinations still fill the plane $y = z$, not all of $\mathbf{R}^3$. Indeed $(c + e,\ d + e,\ d + e)$ always has equal second and third coordinates.

> **Solution 1.3**
>
> The components give $2c + d = 8$ and $c + 3d = 9$. From the second, $c = 9 - 3d$; then $2(9 - 3d) + d = 8$, so $18 - 5d = 8$, $d = 2$ and $c = 3$. Check: $3(2, 1) + 2(1, 3) = (6 + 2,\ 3 + 6) = (8, 9)$.
>
> With the formula: $\mathbf{v} = (2, 1)$, $\mathbf{w} = (1, 3)$, $D = v_1w_2 - v_2w_1 = 6 - 1 = 5$. Then $c = (b_1w_2 - b_2w_1)/D = (8\cdot 3 - 9\cdot 1)/5 = 15/5 = 3$ and $d = (v_1b_2 - v_2b_1)/D = (2\cdot 9 - 1\cdot 8)/5 = 10/5 = 2$.

> **Solution 1.4**
>
> $\lVert\mathbf{v}\rVert = \sqrt{4 + 1 + 4} = 3$ and $\lVert\mathbf{w}\rVert = \sqrt{9 + 0 + 16} = 5$.
>
> Unit vectors: $\mathbf{v}/3 = (2/3, -1/3, 2/3)$ and $\mathbf{w}/5 = (3/5, 0, 4/5)$. Check: $4/9 + 1/9 + 4/9 = 1$ and $9/25 + 16/25 = 1$.
>
> $\mathbf{v}\cdot\mathbf{w} = 6 + 0 + 8 = 14$, so $\cos\theta = 14/(3\cdot 5) = 14/15 \approx 0.9333$ and $\theta \approx 21.04^\circ$. The vectors point in fairly similar directions.
>
> Cauchy–Schwarz: $\lvert 14\rvert \le 3\cdot 5 = 15$. True, and nearly an equality, which matches the small angle.

> **Solution 1.5**
>
> (a) We need $(x, y)\cdot(3, 4) = 3x + 4y = 0$, so $y = -3x/4$. Writing $x = 4c$ gives all vectors $c(4, -3)$: a line through the origin. Since $\lVert(4, -3)\rVert = 5$, the unit vectors are $(4/5, -3/5)$ and $(-4/5, 3/5)$.
>
> (b) We need $x + y + z = 0$: a plane through the origin with normal vector $(1, 1, 1)$. Both $(1, -1, 0)$ and $(1, 0, -1)$ satisfy it, and so does every combination of them (if two vectors have dot product zero with $(1, 1, 1)$, linearity gives the same for every combination). Conversely, if $x + y + z = 0$ then $x = -y - z$ and
>
> $-y(1, -1, 0) - z(1, 0, -1) = (-y - z,\ y,\ z) = (x, y, z)$.
>
> So every perpendicular vector is a combination of the two, and the two descriptions give the same plane.

> **Solution 1.6**
>
> (a) Take $\mathbf{a} = (1, 0)$, $\mathbf{b} = (-1, 1)$, $\mathbf{c} = (-1, -2)$. Then $\mathbf{a}\cdot\mathbf{b} = -1$, $\mathbf{a}\cdot\mathbf{c} = -1$ and $\mathbf{b}\cdot\mathbf{c} = 1 - 2 = -1$. All three are negative. (The course's solution uses three unit vectors $120^\circ$ apart; any three vectors whose pairwise angles all exceed $90^\circ$ work.)
>
> (b) Suppose four nonzero vectors in the plane had all pairwise dot products negative. A negative dot product means the angle between the two vectors is strictly more than $90^\circ$ (Section 1.4). In particular no two of the vectors point in the same direction (that angle would be $0^\circ$). Mark the four directions on a circle around the origin and go once around the circle. The four directions cut the full turn into four gaps $g_1, g_2, g_3, g_4$, each positive, with $g_1 + g_2 + g_3 + g_4 = 360^\circ$. Each gap lies between two neighbouring vectors, and the angle between those two vectors is the smaller of $g$ and $360^\circ - g$. For that angle to exceed $90^\circ$ we need $g > 90^\circ$. So all four gaps exceed $90^\circ$, and their sum exceeds $360^\circ$, a contradiction. Hence four such vectors cannot exist. ∎

> **Solution 1.7**
>
> Expand both squared lengths with the dot-product rules: $\lVert\mathbf{v} + \mathbf{w}\rVert^2 = \lVert\mathbf{v}\rVert^2 + 2\,\mathbf{v}\cdot\mathbf{w} + \lVert\mathbf{w}\rVert^2$ and $\lVert\mathbf{v} - \mathbf{w}\rVert^2 = \lVert\mathbf{v}\rVert^2 - 2\,\mathbf{v}\cdot\mathbf{w} + \lVert\mathbf{w}\rVert^2$. Adding, the terms $\pm 2\,\mathbf{v}\cdot\mathbf{w}$ cancel and we get $2\lVert\mathbf{v}\rVert^2 + 2\lVert\mathbf{w}\rVert^2$. ∎
>
> Check: $\mathbf{v} + \mathbf{w} = (4, 3)$ has squared length 25, and $\mathbf{v} - \mathbf{w} = (2, -1)$ has squared length 5, total 30. Also $2\lVert\mathbf{v}\rVert^2 + 2\lVert\mathbf{w}\rVert^2 = 2\cdot 10 + 2\cdot 5 = 30$.
>
> Meaning: in a parallelogram with sides $\mathbf{v}$ and $\mathbf{w}$, the diagonals are $\mathbf{v} + \mathbf{w}$ and $\mathbf{v} - \mathbf{w}$. The sum of the squares of the two diagonals equals the sum of the squares of the four sides.

> **Solution 1.8**
>
> Expand: $f(t) = (\mathbf{v} - t\mathbf{w})\cdot(\mathbf{v} - t\mathbf{w}) = \lVert\mathbf{v}\rVert^2 - 2t\,(\mathbf{v}\cdot\mathbf{w}) + t^2\lVert\mathbf{w}\rVert^2$. This is a quadratic in $t$ with positive leading coefficient $\lVert\mathbf{w}\rVert^2$, and it is never negative because it is a squared length.
>
> Its lowest point is where the derivative $-2\,\mathbf{v}\cdot\mathbf{w} + 2t\lVert\mathbf{w}\rVert^2$ vanishes, at $t^\ast = (\mathbf{v}\cdot\mathbf{w})/\lVert\mathbf{w}\rVert^2$. (Without calculus: complete the square.) Substituting,
>
> $f(t^\ast) = \lVert\mathbf{v}\rVert^2 - 2\dfrac{(\mathbf{v}\cdot\mathbf{w})^2}{\lVert\mathbf{w}\rVert^2} + \dfrac{(\mathbf{v}\cdot\mathbf{w})^2}{\lVert\mathbf{w}\rVert^2} = \lVert\mathbf{v}\rVert^2 - \dfrac{(\mathbf{v}\cdot\mathbf{w})^2}{\lVert\mathbf{w}\rVert^2} \ge 0$.
>
> Multiplying by $\lVert\mathbf{w}\rVert^2 > 0$ gives $(\mathbf{v}\cdot\mathbf{w})^2 \le \lVert\mathbf{v}\rVert^2\lVert\mathbf{w}\rVert^2$, and taking square roots gives $\lvert\mathbf{v}\cdot\mathbf{w}\rvert \le \lVert\mathbf{v}\rVert\lVert\mathbf{w}\rVert$. (If $\mathbf{w} = \mathbf{0}$ both sides are 0.) ∎
>
> Numerically: $\mathbf{v}\cdot\mathbf{w} = 20$ and $\lVert\mathbf{w}\rVert^2 = 30$, so $t^\ast = 2/3$ and $f(t^\ast) = 30 - 400/30 = 50/3$. Directly, $\mathbf{v} - \tfrac23\mathbf{w} = (-5/3,\ 0,\ 5/3,\ 10/3)$ has squared length $(25 + 0 + 25 + 100)/9 = 150/9 = 50/3$. Positive, as promised.

> **Solution 1.9**
>
> (a) Adding the equations gives $3x = 6$, so $x = 2$, and then $y = 5 - 2 = 3$. One solution, $(2, 3)$: two lines crossing at that point. Check: $4 - 3 = 1$ and $2 + 3 = 5$.
>
> (b) Multiplying the first equation by $-2$ gives $-4x + 2y = -2$, which contradicts $-4x + 2y = 3$. No solution: two distinct parallel lines.
>
> (c) The second equation is $-2$ times the first, so both describe the same line $y = 2x - 1$. Infinitely many solutions: every point $(x, 2x - 1)$.
>
> (d) The rows $(1, k)$ and $(3, 6)$ are parallel when $1\cdot 6 - 3k = 0$, that is $k = 2$. Then three times the first equation reads $3x + 6y = 6$, which contradicts $3x + 6y = 5$: the lines are parallel and distinct, and there is no solution. For every other $k$ there is exactly one solution.

> **Solution 1.10**
>
> Any left side that is a combination of the two given left sides, with a right side that does not follow the same combination, will do. Twice the first equation plus the second gives $3x + 4y + 5z = 2\cdot 2 + 1 = 5$, which every common solution satisfies. So $3x + 4y + 5z = 0$ (or any right side other than 5) cannot be solved together with the other two. Its normal vector $(3, 4, 5)$ is not a multiple of $(1, 1, 1)$ or of $(1, 2, 3)$, so the new plane is parallel to neither.
>
> Row picture: subtracting the first equation from the second gives $y + 2z = -1$, so $y = -1 - 2z$ and $x = 2 - y - z = 3 + z$. The first two planes meet in the line $(3 + z,\ -1 - 2z,\ z) = (3, -1, 0) + z(1, -2, 1)$. On this line $3x + 4y + 5z = 9 + 3z - 4 - 8z + 5z = 5$ for every $z$, never 0. The line runs parallel to the third plane, and the three planes meet pairwise in three parallel lines with no common point.

> **Solution 1.11**
>
> We need $x(1, 2, 4) + y(1, 3, 1) = \mathbf{b}$, that is $x + y = b_1$, $2x + 3y = b_2$, $4x + y = b_3$.
>
> The first two equations determine $x$ and $y$: subtracting twice the first from the second gives $y = b_2 - 2b_1$, and then $x = b_1 - y = 3b_1 - b_2$.
>
> (a) For $\mathbf{b} = (3, 8, 6)$: $y = 8 - 6 = 2$ and $x = 9 - 8 = 1$. Third equation: $4 + 2 = 6$. It holds, so $\mathbf{b}$ = column 1 + 2(column 2) and $\mathbf{x} = (1, 2)$.
>
> (b) For $\mathbf{b}' = (3, 8, 5)$: again $x = 1$, $y = 2$ are forced, but $4 + 2 = 6 \neq 5$. Not a combination.
>
> (c) In general the third equation requires $4(3b_1 - b_2) + (b_2 - 2b_1) = b_3$, that is $b_3 = 10b_1 - 3b_2$, or $-10b_1 + 3b_2 + b_3 = 0$. This is the plane in which both columns lie (check: $-10 + 6 + 4 = 0$ and $-10 + 9 + 1 = 0$).

> **Solution 1.12**
>
> By columns: $A\mathbf{x} = 3(2, 1, 0) + 1(0, 3, -2) + 2(-1, 2, 5) = (6 + 0 - 2,\ 3 + 3 + 4,\ 0 - 2 + 10) = (4, 10, 8)$.
>
> By rows: $(2, 0, -1)\cdot(3, 1, 2) = 6 + 0 - 2 = 4$; $(1, 3, 2)\cdot(3, 1, 2) = 3 + 3 + 4 = 10$; $(0, -2, 5)\cdot(3, 1, 2) = 0 - 2 + 10 = 8$.
>
> Third component: $(A\mathbf{x})_3 = \sum_{j=1}^{3} a_{3j}x_j = a_{31}x_1 + a_{32}x_2 + a_{33}x_3 = 0\cdot 3 + (-2)\cdot 1 + 5\cdot 2 = 8$.

> **Solution 1.13**
>
> (a) Notice $\mathbf{w}_1 + 2\mathbf{w}_2 = (1, 1, 0) + (0, 2, 2) = (1, 3, 2) = \mathbf{w}_3$. So $\mathbf{w}_1 + 2\mathbf{w}_2 - \mathbf{w}_3 = \mathbf{0}$, with coefficients $(1, 2, -1)$.
>
> (b) $\mathbf{w}_1$ and $\mathbf{w}_2$ are not parallel, so their combinations fill a plane through the origin. $\mathbf{w}_3$ is one of those combinations, so all three vectors (and all their combinations) lie in that plane.
>
> (c) $W$ has rows $(1, 0, 1)$, $(1, 1, 3)$, $(0, 1, 2)$. Row 1 minus row 2 plus row 3 is $(1 - 1 + 0,\ 0 - 1 + 1,\ 1 - 3 + 2) = (0, 0, 0)$. Applying the same combination to the equations $W\mathbf{x} = \mathbf{b}$ gives $0 = b_1 - b_2 + b_3$, so solvability requires $b_1 - b_2 + b_3 = 0$. All three columns pass this test, for example $1 - 3 + 2 = 0$ for $\mathbf{w}_3$, so this is the plane of part (b). For $(1, 0, 0)$ we get $1 - 0 + 0 = 1 \neq 0$: unreachable.

> **Solution 1.14**
>
> (a) $\mathbf{u}_1 = A\mathbf{u}_0 = 1\cdot(0.9, 0.1) + 0\cdot(0.2, 0.8) = (0.9, 0.1)$, the first column.
>
> $\mathbf{u}_2 = A\mathbf{u}_1 = 0.9(0.9, 0.1) + 0.1(0.2, 0.8) = (0.81 + 0.02,\ 0.09 + 0.08) = (0.83, 0.17)$.
>
> $\mathbf{u}_3 = A\mathbf{u}_2 = 0.83(0.9, 0.1) + 0.17(0.2, 0.8) = (0.747 + 0.034,\ 0.083 + 0.136) = (0.781, 0.219)$.
>
> (b) By columns, $A\mathbf{u} = u_1(0.9, 0.1) + u_2(0.2, 0.8)$. Each column has components adding to 1, so the components of $A\mathbf{u}$ add to $u_1(0.9 + 0.1) + u_2(0.2 + 0.8) = u_1 + u_2$. In words: nobody appears or disappears, people only move. Indeed $0.9 + 0.1$, $0.83 + 0.17$ and $0.781 + 0.219$ all equal 1.
>
> (c) $A\mathbf{s} = \mathbf{s}$ means $0.9s_1 + 0.2s_2 = s_1$, that is $0.2s_2 = 0.1s_1$, so $s_1 = 2s_2$. (The second equation, $0.1s_1 + 0.8s_2 = s_2$, says the same thing.) With $s_1 + s_2 = 1$ we get $\mathbf{s} = (2/3, 1/3)$. Check: $0.9\cdot\tfrac23 + 0.2\cdot\tfrac13 = 0.6 + \tfrac{0.2}{3} = \tfrac{2}{3}$. The sequence $\mathbf{u}_0, \mathbf{u}_1, \mathbf{u}_2, \ldots$ approaches $\mathbf{s}$; Chapter 12 explains why.

> **Solution 1.15**
>
> (a) Column picture: $x(0.6, 0.3, 0.1) + y(0.8, 0.1, 0.1) + z(0.5, 0.2, 0.3) = (6.4, 2.2, 1.4)$. Matrix form: $A\mathbf{x} = \mathbf{b}$ with $A = \begin{bmatrix} 0.6 & 0.8 & 0.5\\ 0.3 & 0.1 & 0.2\\ 0.1 & 0.1 & 0.3\end{bmatrix}$, $\mathbf{x} = (x, y, z)$ and $\mathbf{b} = (6.4, 2.2, 1.4)$.
>
> (b) $5(0.6, 0.3, 0.1) + 3(0.8, 0.1, 0.1) + 2(0.5, 0.2, 0.3) = (3 + 2.4 + 1,\ 1.5 + 0.3 + 0.4,\ 0.5 + 0.3 + 0.6) = (6.4, 2.2, 1.4)$.
>
> (c) Add the three equations. The coefficient of $x$ becomes $0.6 + 0.3 + 0.1 = 1$, and likewise for $y$ and $z$, because each column sums to 1. The right sides add to $6.4 + 2.2 + 1.4 = 10$. So $x + y + z = 10$. In words: each kilogram of any alloy is one kilogram of metal, so the blend must weigh as much as the metal it contains (conservation of mass).
>
> (d) The amounts must be nonnegative, since you cannot use a negative quantity of an alloy. Here the solution happens to be positive, but nothing in the equations guarantees that for other targets.

> **Solution 1.16**
>
> (a) Row picture: every equation is $x_1 + 2x_2 + 3x_3 + \cdots + 100x_{100} = 0$, so the row picture is the same hyperplane in $\mathbf{R}^{100}$ drawn 100 times. Column picture: column $j$ is $j(1, 1, \ldots, 1)$, so all 100 columns lie on the single line through $(1, 1, \ldots, 1)$; the system asks for a combination of them equal to $\mathbf{0}$.
>
> (b) $(2, -1, 0, \ldots, 0)$ works, since twice column 1 minus column 2 is $2(1, \ldots, 1) - 2(1, \ldots, 1) = \mathbf{0}$. So does $(3, 0, -1, 0, \ldots, 0)$, since $3 - 3 = 0$ in every row. Both are nonzero, so $A$ is singular.
>
> (c) Column $j$ has 100 components equal to $j$, so its length is $\sqrt{100j^2} = 10j$: the lengths are $10, 20, \ldots, 1000$.

## 1.10 Summary

A vector is a list of numbers that can be added to other vectors and multiplied by scalars; in two and three dimensions it can be drawn as an arrow. Linear combinations $c\mathbf{v} + d\mathbf{w}$ are the basic construction of the subject, and the central question is what all combinations of given vectors can reach. Two non-parallel vectors in the plane reach everything, and the number $D = v_1w_2 - v_2w_1$ tells whether they are parallel.

The dot product turns geometry into algebra. It gives lengths through Pythagoras, perpendicularity through $\mathbf{v}\cdot\mathbf{w} = 0$, and angles through $\cos\theta = \mathbf{v}\cdot\mathbf{w}/(\lVert\mathbf{v}\rVert\lVert\mathbf{w}\rVert)$. The Cauchy–Schwarz inequality makes angles meaningful in every dimension, and the triangle inequality follows from it.

A system of linear equations has two pictures. In the row picture each equation is a line, plane or hyperplane, and solutions are common points. In the column picture $A\mathbf{x}$ is a combination of the columns of $A$, and solving $A\mathbf{x} = \mathbf{b}$ means finding the coefficients that build $\mathbf{b}$. A square matrix is nonsingular when the combinations of its columns fill the whole space; when some combination of the columns is zero, the matrix is singular, and the system has either no solution or infinitely many.

- $c\mathbf{v} + d\mathbf{w}$: the fundamental construction. Two vectors in $\mathbf{R}^2$ fill the plane exactly when $v_1w_2 - v_2w_1 \neq 0$.
- $\mathbf{v}\cdot\mathbf{w} = \sum v_iw_i$, $\lVert\mathbf{v}\rVert = \sqrt{\mathbf{v}\cdot\mathbf{v}}$, $\mathbf{v}\cdot\mathbf{w} = \lVert\mathbf{v}\rVert\lVert\mathbf{w}\rVert\cos\theta$, and $\lvert\mathbf{v}\cdot\mathbf{w}\rvert \le \lVert\mathbf{v}\rVert\lVert\mathbf{w}\rVert$.
- $A\mathbf{x} = x_1\mathbf{a}_1 + \cdots + x_n\mathbf{a}_n$ by columns; $(A\mathbf{x})_i = \sum_j a_{ij}x_j$ by rows.
- $A\mathbf{x} = \mathbf{b}$ is solvable exactly when $\mathbf{b}$ is a combination of the columns of $A$.
- Dependent columns ($A\mathbf{x}_0 = \mathbf{0}$ with $\mathbf{x}_0 \neq \mathbf{0}$) make a square matrix singular: no solution or infinitely many.

## Sources

- MIT OpenCourseWare, 18.06 Linear Algebra, Spring 2010, Prof. Gilbert Strang: [course home page](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/). Licensed CC BY-NC-SA.
- 18.06 Lecture 1 (video transcript): the fundamental problem, the row picture, the column picture, the matrix form, $A\mathbf{x}$ as a combination of columns and by rows, singular systems with columns in a plane, and the nine-dimensional thought experiment.
- 18.06 Problem Set 1 solutions: Section 1.2 problems 23 (the angle formula through $\cos(\beta - \alpha)$) and 28 (three vectors with negative dot products), adapted in Section 1.4 and Exercise 6; Section 1.3 problems 4 (dependent vectors in a plane) and 13 (a singular difference matrix), adapted in Exercise 13; Section 2.1 problems 29 and 30 (a Markov matrix and its steady state), adapted in Exercise 14; Section 2.2 problems 20 (three planes with no common point) and 32 (a singular 100 by 100 matrix), adapted in Section 1.5 and Exercises 10 and 16; Section 2.3 problem 22 (index notation), adapted in Exercise 12.
- 18.06 Exam 1 (Quiz 1, March 2010) and its solutions: problem 4 (is $\mathbf{b}$ in the column space of a 3 by 2 matrix?), adapted in Worked example 1.6 and Exercise 11.
- ZoomNotes for Linear Algebra (Gilbert Strang), course summary notes, Sections 1.1 to 1.3: linear combinations, dot products, lengths, angles and the Schwarz inequality, and the row and column ways to compute $A\mathbf{x}$; the work and income examples of the dot product appear in Section 2.6.
- Author-created material beyond the course, marked in the text: the colour-mixing and document-similarity applications, the supplement and alloy problems, and the warning about units.
