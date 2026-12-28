## 1.1 Describing a push, a step or a velocity with numbers

A sailing boat feels the wind. A tug pulls a barge. A rower tries to cross a river that is carrying the boat sideways. In every one of these cases a single number is not enough to say what is happening: the wind has a *strength* and a *direction*, and the direction matters as much as the strength. Two tugs pulling with the same strength can cancel each other or add up, depending on where they point.

Multivariable calculus, the subject of MIT's 18.02SC, studies quantities that depend on several variables at once: the height of a landscape above a map, the temperature in a room, the velocity of water in a river. Before any calculus, we need a language for the things that have both a size and a direction, and a way to measure the sizes and directions with ordinary numbers so that a computer, or a pencil, can do the work. That language is the language of **vectors**.

This chapter builds it in four steps.

- We define a vector two ways, as an arrow and as a list of numbers, and show that the two views are the same thing.
- We measure the length of a vector, and use vectors to prove geometric facts without ever choosing coordinates.
- We meet the **dot product**, a way of multiplying two vectors that returns a single number. That number encodes both the lengths of the vectors and the angle between them.
- We use the dot product to split one vector into a part along another vector and a part perpendicular to it, which is what a sailor, an engineer and a physicist all need to do every day.

In the first 18.02 lecture the professor calls the link between the two descriptions of the dot product "the first theorem in 18.02", and the rest of the course keeps coming back to the dot product; for instance, the component of a gradient in a given direction, met later in the course, is computed with it. If you master this chapter, a large part of the rest of the book is already in your hands.

## 1.2 Vectors: arrows and lists of numbers

### The geometric view

A **vector** is a quantity that has a **magnitude** and a **direction**. We draw it as an arrow in the plane or in space. The length of the arrow is the magnitude and the way the arrow points is the direction. The notes of 18.02SC (Notes: Vectors) make an important point: two arrows with the same magnitude and the same direction represent the *same* vector, wherever they are drawn. A vector is therefore not a location. It is an instruction such as "go 3 steps east and 1 step north", which you can follow starting from any point.

Some vocabulary. The start of an arrow is its **tail**, the end is its **tip** or **head**. If $P$ and $Q$ are two points, the vector that starts at $P$ and ends at $Q$ is written $\overrightarrow{PQ}$. The magnitude of a vector $\mathbf{A}$ is written $|\mathbf{A}|$ and is also called the *length* or the *norm* of $\mathbf{A}$. On a blackboard we put an arrow over the letter; in print we use bold type, so $\mathbf{A}$ is a vector and $A$ would be an ordinary number.

An ordinary real number is called a **scalar**, because it scales vectors. There are three operations to learn.

- **Scaling.** For a scalar $c$, the vector $c\mathbf{A}$ has length $|c|\,|\mathbf{A}|$. It points the same way as $\mathbf{A}$ if $c>0$, and the opposite way if $c<0$; for $c=0$ it is the zero vector $\mathbf{0}$, which has length 0 and no direction. So $2\mathbf{A}$ is twice as long, $\tfrac12\mathbf{A}$ half as long and $-\mathbf{A}$ is the same length turned around.
- **Addition.** To add $\mathbf{A}$ and $\mathbf{B}$, place the tail of $\mathbf{B}$ at the head of $\mathbf{A}$. The sum $\mathbf{A}+\mathbf{B}$ is the arrow from the tail of $\mathbf{A}$ to the head of $\mathbf{B}$. You get the same arrow if you place $\mathbf{A}$ after $\mathbf{B}$, so $\mathbf{A}+\mathbf{B}=\mathbf{B}+\mathbf{A}$: the two orders are the two routes around a parallelogram with sides $\mathbf{A}$ and $\mathbf{B}$, and both end at the opposite corner.
- **Subtraction.** $\mathbf{A}-\mathbf{B}$ means $\mathbf{A}+(-\mathbf{B})$. Equivalently, draw $\mathbf{A}$ and $\mathbf{B}$ with their tails together; then $\mathbf{A}-\mathbf{B}$ is the arrow from the head of $\mathbf{B}$ to the head of $\mathbf{A}$.

The most useful way to think about addition is that **vectors are displacements**. $\mathbf{A}+\mathbf{B}$ is the net displacement you make by following $\mathbf{A}$ and then $\mathbf{B}$. This is exactly how the course treats the sum of three vectors: "the net displacement from following $\mathbf{A}$ then $\mathbf{B}$ then $\mathbf{C}$" (Worked Example: Vector addition). And $\mathbf{A}-\mathbf{B}$ is the displacement from the end of $\mathbf{B}$ to the end of $\mathbf{A}$.

<!-- visual:f1-1 -->

The figure above uses the concrete vectors $\mathbf{A}=\langle 3,1\rangle$ and $\mathbf{B}=\langle 1,2\rangle$. Look first at the parallelogram: the two routes from the origin to the point $(4,3)$ are the two orders of addition. Then look at the two arrows drawn tail to tail from the origin. The dashed arrow joining their heads is $\mathbf{A}-\mathbf{B}$, and it points *from $\mathbf{B}$ to $\mathbf{A}$*. Remembering that direction (from the vector being subtracted, to the vector you started with) will save you from sign errors for the rest of the course.

### The algebraic view

Arrows are good for intuition but awkward for calculation. The algebraic view fixes this. Choose an origin $O$. In the plane $O=(0,0)$ and in space $O=(0,0,0)$. Place the tail of $\mathbf{A}$ at $O$; its head lands on a point with coordinates, say, $(a_1,a_2)$. These two numbers determine the vector completely, so we write

$$
\mathbf{A}=\langle a_1,a_2\rangle .
$$

The angle brackets are only a convention to separate vectors from points: $(a_1,a_2)$ is a point of the plane, $\langle a_1,a_2\rangle$ is the arrow from the origin to it. (The 18.02SC notes also write vectors with round brackets when no confusion can arise, and we will do so occasionally.) An arrow drawn from the origin is called an **origin vector** or **position vector**, and the position vector of a point $P$ is $\overrightarrow{OP}$, often just written $\mathbf{P}$.

Two special vectors appear so often that they have their own names: $\mathbf{i}=\langle 1,0\rangle$ and $\mathbf{j}=\langle 0,1\rangle$. They are the unit steps along the $x$-axis and the $y$-axis. Any plane vector splits into steps along these:

$$
\langle a_1,a_2\rangle = a_1\mathbf{i}+a_2\mathbf{j}.
$$

The numbers $a_1$ and $a_2$ are called the $\mathbf{i}$- and $\mathbf{j}$-**components** of $\mathbf{A}$. Notice that they are *scalars*, not vectors. In space we need a third vector $\mathbf{k}=\langle 0,0,1\rangle$ and

$$
\langle a_1,a_2,a_3\rangle = a_1\mathbf{i}+a_2\mathbf{j}+a_3\mathbf{k}.
$$

Everything about arrows now translates into arithmetic on the components. For $\mathbf{A}=\langle a_1,a_2\rangle$, $\mathbf{B}=\langle b_1,b_2\rangle$ and a scalar $c$:

$$
\mathbf{A}+\mathbf{B}=\langle a_1+b_1,\ a_2+b_2\rangle,\qquad
\mathbf{A}-\mathbf{B}=\langle a_1-b_1,\ a_2-b_2\rangle,\qquad
c\,\mathbf{A}=\langle ca_1,\ ca_2\rangle .
$$

The reason is the picture of the parallelogram: moving by $\mathbf{A}$ then by $\mathbf{B}$ moves you $a_1$ and then $b_1$ along the $x$-axis, and $a_2$ and then $b_2$ along the $y$-axis. In three dimensions nothing changes except that there is a third component to add; the course notes remark that "geometrically nothing changes for vectors in three dimensions".

One more formula is used constantly. If $P=(p_1,p_2)$ and $Q=(q_1,q_2)$ are two points, then going from the origin to $P$ and then from $P$ to $Q$ is the same as going from the origin to $Q$, so $\overrightarrow{OP}+\overrightarrow{PQ}=\overrightarrow{OQ}$. Subtracting $\overrightarrow{OP}$ gives

$$
\overrightarrow{PQ}=\overrightarrow{OQ}-\overrightarrow{OP}=\langle q_1-p_1,\ q_2-p_2\rangle .
$$

"Head minus tail" is the rule for the vector between two points.

> **Worked example 1.1: adding displacements**
>
> (a) Let $\mathbf{A}=\langle 1,2\rangle$, $\mathbf{B}=\langle 1,0\rangle$, $\mathbf{C}=\langle 2,-1\rangle$. Then $\mathbf{A}+\mathbf{B}+\mathbf{C}=\langle 1+1+2,\ 2+0-1\rangle=\langle 4,1\rangle$. In the $\mathbf{i}$, $\mathbf{j}$ notation this is $(\mathbf{i}+2\mathbf{j})+\mathbf{i}+(2\mathbf{i}-\mathbf{j})=4\mathbf{i}+\mathbf{j}$, the same answer.
>
> (b) In space, $\langle 1,2,5\rangle+\langle -2,1,5\rangle=\langle -1,3,10\rangle$.
>
> (c) Vector between points. For $P=(1,2,-1)$ and $Q=(4,-2,3)$: $\overrightarrow{PQ}=\langle 4-1,\ -2-2,\ 3-(-1)\rangle=\langle 3,-4,4\rangle$. Check: $P$ plus this displacement is $(1+3,\ 2-4,\ -1+4)=(4,-2,3)=Q$.

Two remarks on limits. First, the algebraic view *depends on the coordinate axes you chose*: the same arrow has different components in a tilted coordinate system (Section 1.8 shows how to convert). The arrow itself, with its length and direction, does not depend on the axes. Second, the algebraic rules above are what a computer uses, but the geometric picture is what tells you whether the answer is reasonable. Use both: compute with components, then ask whether the arrow you imagine matches.

## 1.3 Length, unit vectors and direction

### Length from the Pythagorean theorem

Take $\mathbf{A}=\langle a_1,a_2\rangle$ drawn from the origin. Its tail is at $(0,0)$ and its head at $(a_1,a_2)$. The arrow is the hypotenuse of a right triangle whose legs have lengths $|a_1|$ and $|a_2|$. By the Pythagorean theorem,

$$
|\mathbf{A}|=\sqrt{a_1^2+a_2^2}.
$$

In space the same idea is used twice. The point $(a_1,a_2,0)$ lies in the $xy$-plane at distance $r=\sqrt{a_1^2+a_2^2}$ from the origin. The head $(a_1,a_2,a_3)$ is directly above (or below) it at height $a_3$, so the arrow, the segment of length $r$ and the vertical segment of length $|a_3|$ form a right triangle with the arrow as hypotenuse. Therefore $|\mathbf{A}|^2=r^2+a_3^2$, that is

$$
|\mathbf{A}|=\sqrt{a_1^2+a_2^2+a_3^2}.
$$

Scaling multiplies every component by $c$, so under the root a factor $c^2$ comes out, and $\sqrt{c^2}=|c|$. Hence $|c\mathbf{A}|=|c|\,|\mathbf{A}|$; in particular (with $c=-1$) $|-\mathbf{A}|=|\mathbf{A}|$, because changing every sign does not change the squares.

> **Worked example 1.2: three lengths**
>
> Let $\mathbf{A}=\langle 1,2\rangle$, $\mathbf{B}=\langle 1,-1\rangle$ and $\mathbf{C}=\mathbf{i}+2\mathbf{j}+3\mathbf{k}$.
>
> $|\mathbf{A}|=\sqrt{1^2+2^2}=\sqrt5$. The sum is $\mathbf{A}+\mathbf{B}=\langle 2,1\rangle$, so $|\mathbf{A}+\mathbf{B}|=\sqrt{4+1}=\sqrt5$ as well. And $|\mathbf{C}|=\sqrt{1+4+9}=\sqrt{14}$.
>
> It may be surprising that $\mathbf{A}$ and $\mathbf{A}+\mathbf{B}$ have the same length although $\mathbf{B}$ is not zero. The lesson is that **lengths do not add**: in general $|\mathbf{A}+\mathbf{B}|\neq|\mathbf{A}|+|\mathbf{B}|$. Here $|\mathbf{A}|+|\mathbf{B}|=\sqrt5+\sqrt2\approx 3.65$, far larger than $|\mathbf{A}+\mathbf{B}|=\sqrt5\approx2.24$. Exercise 12 proves that $|\mathbf{A}+\mathbf{B}|\le|\mathbf{A}|+|\mathbf{B}|$ always, with equality only when the vectors point the same way (or one of them is $\mathbf{0}$).

### Unit vectors and direction

A **unit vector** is a vector of length 1. We put a hat on it: $\hat{\mathbf{u}}$. The vectors $\mathbf{i}$, $\mathbf{j}$, $\mathbf{k}$ are unit vectors. Unit vectors are the pure "direction" part of a vector, with the size removed.

Any nonzero vector can be rescaled into a unit vector. If $\mathbf{A}\neq\mathbf{0}$ then $\mathbf{A}/|\mathbf{A}|$ has length $|\mathbf{A}|/|\mathbf{A}|=1$ and points the same way as $\mathbf{A}$ (we divided by a positive number). It is called the **direction** of $\mathbf{A}$:

$$
\operatorname{dir}\mathbf{A}=\frac{\mathbf{A}}{|\mathbf{A}|}\qquad(\mathbf{A}\neq\mathbf{0}).
$$

The zero vector has no direction, and the formula would divide by zero. That is the first edge case to remember: *unit vectors exist only for nonzero vectors*.

> **Worked example 1.3: a unit vector**
>
> Find a unit vector parallel to $\langle 3,4\rangle$. Its length is $\sqrt{9+16}=5$, so $\tfrac15\langle3,4\rangle=\langle\tfrac35,\tfrac45\rangle$ is a unit vector with the same direction. Check: $\tfrac{9}{25}+\tfrac{16}{25}=1$.
>
> For $\langle 2,3\rangle$ the length is $\sqrt{13}$, so $\langle 2/\sqrt{13},\ 3/\sqrt{13}\rangle$ is the unit vector. Notice that the numbers are no longer pretty. Unit vectors usually are not.
>
> To get a vector of length 10 in the direction of $\langle 3,4\rangle$, scale the unit vector: $10\langle\tfrac35,\tfrac45\rangle=\langle6,8\rangle$.

Every nonzero vector can therefore be written as "length times direction": $\mathbf{A}=|\mathbf{A}|\,\operatorname{dir}\mathbf{A}$. This split into a scalar (how big) and a unit vector (which way) will reappear whenever we ask how fast something moves and in which direction.

## 1.4 Arguments without coordinates

Some geometric facts are true for *every* triangle or parallelogram, so it would be foolish to prove them with specific coordinates. Vectors let us prove them with no coordinates at all. This is the idea behind the 18.02SC "coordinate-free proofs". The method has three steps: label the key points by their position vectors, express the objects of interest (midpoints, medians, diagonals) with vector addition and scaling, and compare.

### The midpoint

Let $P$ and $Q$ be points with position vectors $\mathbf{P}$ and $\mathbf{Q}$. The midpoint $M$ is halfway along the displacement from $P$ to $Q$, so

$$
\mathbf{M}=\mathbf{P}+\tfrac12(\mathbf{Q}-\mathbf{P})=\tfrac12(\mathbf{P}+\mathbf{Q}).
$$

The midpoint is the *average* of the endpoints. Numerical check: the midpoint of $(2,0)$ and $(6,4)$ is $(4,2)$, and indeed $\tfrac12(2+6,\ 0+4)=(4,2)$. The formula holds for any origin, which is why no coordinates are needed.

### Medians of a triangle

A **median** of a triangle is the segment from a vertex to the midpoint of the opposite side. Let the vertices have position vectors $\mathbf{A}$, $\mathbf{B}$, $\mathbf{C}$. The midpoint of side $BC$ has position vector $\tfrac12(\mathbf{B}+\mathbf{C})$, so the median from $A$ is the vector $\tfrac12(\mathbf{B}+\mathbf{C})-\mathbf{A}$, and similarly for the other two.

> **Theorem 1.1 (the medians add up to zero)**
>
> If the three medians of a triangle are drawn as vectors from each vertex to the midpoint of the opposite side, their sum is the zero vector.

**Proof.** The three medians are $\tfrac12(\mathbf{B}+\mathbf{C})-\mathbf{A}$, $\tfrac12(\mathbf{A}+\mathbf{C})-\mathbf{B}$ and $\tfrac12(\mathbf{A}+\mathbf{B})-\mathbf{C}$. Add them. Each of $\mathbf{A}$, $\mathbf{B}$, $\mathbf{C}$ appears twice with coefficient $\tfrac12$ and once with coefficient $-1$, so each has total coefficient $\tfrac12+\tfrac12-1=0$. The sum is $\mathbf{0}$. ∎

(This is from the course's worked example "Proofs using vectors". Geometrically, the result says that if you move the three median arrows, without turning them, so that they are placed head to tail, they close up into a triangle and you end where you started.)

### The centroid

A stronger statement is that the three medians pass through a single point, and that point is two thirds of the way from each vertex to the opposite midpoint. Joel Lewis proves this in Recitation 1. Let $M$ be the midpoint of $BC$ and let $P$ be the point two thirds of the way from $A$ to $M$. Then

$$
\overrightarrow{OP}=\mathbf{A}+\tfrac23\overrightarrow{AM}
=\mathbf{A}+\tfrac23\Big(\tfrac12(\mathbf{B}+\mathbf{C})-\mathbf{A}\Big)
=\tfrac13\mathbf{A}+\tfrac13\mathbf{B}+\tfrac13\mathbf{C}.
$$

The step in the middle is just distributing $\tfrac23$: $\tfrac23\cdot\tfrac12=\tfrac13$ in front of $\mathbf{B}+\mathbf{C}$, and $\mathbf{A}-\tfrac23\mathbf{A}=\tfrac13\mathbf{A}$. The final expression is *symmetric* in $\mathbf{A}$, $\mathbf{B}$, $\mathbf{C}$. If we repeat the argument for the median from $B$ (swap the roles of $\mathbf{A}$ and $\mathbf{B}$) we get the same expression, and likewise for $C$. Thus the three "two-thirds points" have the same position vector: they are one point, the **centroid**

$$
\mathbf{G}=\tfrac13(\mathbf{A}+\mathbf{B}+\mathbf{C}).
$$

The centroid is the average of the three vertices. It is also where a cardboard triangle balances on a pin.

> **Worked example 1.4: the centroid with numbers**
>
> Take the triangle with vertices $A=(1,1)$, $B=(7,2)$, $C=(3,6)$. The midpoint of $BC$ is $M=(5,4)$. The vector from $A$ to $M$ is $\langle4,3\rangle$, and two thirds of it is $\langle\tfrac83,2\rangle$. So the point two thirds of the way along this median is $(1+\tfrac83,\ 1+2)=(\tfrac{11}{3},3)$.
>
> The formula gives $\tfrac13(1+7+3,\ 1+2+6)=(\tfrac{11}{3},3)$, the same point. For the median from $B$: the midpoint of $AC$ is $(2,\tfrac72)$ and the vector from $B$ to it is $\langle-5,\tfrac32\rangle$; two thirds of it is $\langle-\tfrac{10}{3},1\rangle$, and $B$ plus this is $(7-\tfrac{10}{3},\ 3)=(\tfrac{11}{3},3)$ again. The medians really do meet at one point.

<!-- visual:f1-2 -->

The figure shows this triangle with its three medians and the centroid $G=(\tfrac{11}{3},3)$. Notice on each median the two pieces: the part from the vertex to $G$ is exactly twice as long as the part from $G$ to the midpoint.

### Other proofs of the same flavour

The method is the same in every case: introduce vectors for the sides, use the hypotheses, and let the algebra reach the conclusion. The course lists two more.

> **Theorem 1.2 (the diagonals of a parallelogram bisect each other)**
>
> In a parallelogram $ABCD$ the midpoints of the diagonals $AC$ and $BD$ coincide.

**Proof.** The hypothesis "parallelogram" means that opposite sides are equal as vectors: $\overrightarrow{AB}=\overrightarrow{DC}$. Take $A$ as origin and write $\mathbf{b}=\overrightarrow{AB}$, $\mathbf{d}=\overrightarrow{AD}$. Going from $A$ to $D$ and then from $D$ to $C$ gives $\overrightarrow{AC}=\overrightarrow{AD}+\overrightarrow{DC}=\mathbf{d}+\mathbf{b}$, because $\overrightarrow{DC}=\overrightarrow{AB}=\mathbf{b}$. The midpoint of $AC$ is at $\tfrac12(\mathbf{b}+\mathbf{d})$. The midpoint of $BD$ is $\tfrac12(\mathbf{b}+\mathbf{d})$ too, because $B$ has position vector $\mathbf{b}$ and $D$ has position vector $\mathbf{d}$. The two midpoints are the same point. ∎

Notice where the hypothesis was used: it is the equality $\overrightarrow{DC}=\overrightarrow{AB}$, which put $C$ at $\mathbf{b}+\mathbf{d}$. (The same calculation with $\overrightarrow{AC}=\overrightarrow{AB}+\overrightarrow{BC}$ shows that $\overrightarrow{BC}=\mathbf{d}=\overrightarrow{AD}$: the other pair of opposite sides is equal too.) The course's notes on finding proofs say the same: use the hypotheses, play with the figure, and then simplify the proof once you have it.

> **Theorem 1.3 (the midpoints of a quadrilateral form a parallelogram)**
>
> Join the midpoints of the four sides of any quadrilateral in space, taken in order. The result is a parallelogram.

**Proof.** Let the four vertices have position vectors $\mathbf{p}_1,\mathbf{p}_2,\mathbf{p}_3,\mathbf{p}_4$ in order around the quadrilateral. The side midpoints are $\mathbf{m}_{12}=\tfrac12(\mathbf{p}_1+\mathbf{p}_2)$, $\mathbf{m}_{23}$, $\mathbf{m}_{34}$, $\mathbf{m}_{41}$ similarly. Then
$$
\mathbf{m}_{23}-\mathbf{m}_{12}=\tfrac12(\mathbf{p}_3-\mathbf{p}_1)
\quad\text{and}\quad
\mathbf{m}_{34}-\mathbf{m}_{41}=\tfrac12(\mathbf{p}_3-\mathbf{p}_1).
$$
Two opposite sides of the midpoint figure are the same vector, so they are equal and parallel, and the figure is a parallelogram. The other pair of sides works the same way, each equal to $\tfrac12(\mathbf{p}_4-\mathbf{p}_2)$. ∎

The quadrilateral need not be flat. The proof never used that, which is why the statement holds in space. (This is adapted from Vector problems, problem 4.)

## 1.5 The dot product

### The problem it solves

So far we can add vectors and stretch them, and we can compute lengths. We cannot yet say anything about *angles*. Are two vectors perpendicular? What is the angle between a wall and a rope? How much of a force acts along a given direction? We want a single operation on two vectors that answers all these questions and that is easy to compute from components. The professor in Lecture 1 puts it plainly: the operation looks artificial at first, but "it tells us at the same time about lengths and about angles", and it is very easy to compute.

### Definition, algebraic version

> **Definition (dot product)**
>
> For $\mathbf{A}=\langle a_1,a_2\rangle$ and $\mathbf{B}=\langle b_1,b_2\rangle$ the **dot product** is the number $\mathbf{A}\cdot\mathbf{B}=a_1b_1+a_2b_2$. In space, for $\mathbf{A}=\langle a_1,a_2,a_3\rangle$ and $\mathbf{B}=\langle b_1,b_2,b_3\rangle$, it is $\mathbf{A}\cdot\mathbf{B}=a_1b_1+a_2b_2+a_3b_3$.

Multiply matching components, then add. The output is a *scalar*, which is why the dot product is also called the **scalar product**. Do not confuse it with the multiplication of a scalar by a vector, whose output is a vector.

For example, $\langle 6,5\rangle\cdot\langle1,2\rangle=6\cdot1+5\cdot2=16$, and $(\mathbf{i}+2\mathbf{j})\cdot(3\mathbf{i}+4\mathbf{j})=1\cdot3+2\cdot4=11$.

### Rules of calculation

Four rules follow at once from the definition, by checking them component by component.

1. **Symmetry:** $\mathbf{A}\cdot\mathbf{B}=\mathbf{B}\cdot\mathbf{A}$ (because $a_ib_i=b_ia_i$).
2. **Distributivity:** $\mathbf{A}\cdot(\mathbf{B}+\mathbf{C})=\mathbf{A}\cdot\mathbf{B}+\mathbf{A}\cdot\mathbf{C}$. In components, $a_1(b_1+c_1)+a_2(b_2+c_2)=(a_1b_1+a_2b_2)+(a_1c_1+a_2c_2)$.
3. **Scalars come out:** $(c\mathbf{A})\cdot\mathbf{B}=c\,(\mathbf{A}\cdot\mathbf{B})=\mathbf{A}\cdot(c\mathbf{B})$.
4. **Length:** $\mathbf{A}\cdot\mathbf{A}=a_1^2+a_2^2+a_3^2=|\mathbf{A}|^2$. This is the link between the dot product and length: **the squared length of a vector is its dot product with itself**.

Rules 1 to 3 say that the dot product expands "like ordinary multiplication", so for example $(\mathbf{A}-\mathbf{B})\cdot(\mathbf{A}-\mathbf{B})=\mathbf{A}\cdot\mathbf{A}-2\,\mathbf{A}\cdot\mathbf{B}+\mathbf{B}\cdot\mathbf{B}$. We will use that expansion again and again.

Be careful with what is *not* true. The expression $(\mathbf{A}\cdot\mathbf{B})\cdot\mathbf{C}$ has no meaning, because $\mathbf{A}\cdot\mathbf{B}$ is a number, and a number cannot be dotted with a vector. And $\mathbf{A}\cdot\mathbf{B}=\mathbf{A}\cdot\mathbf{C}$ does *not* imply $\mathbf{B}=\mathbf{C}$: you cannot "cancel" $\mathbf{A}$ (Exercise 10 gives a concrete counterexample).

### Definition, geometric version

Let $\theta$ be the angle between $\mathbf{A}$ and $\mathbf{B}$ when they are drawn from the same point, with $0\le\theta\le\pi$ (180 degrees). Then

$$
\mathbf{A}\cdot\mathbf{B}=|\mathbf{A}|\,|\mathbf{B}|\cos\theta .
$$

This looks like a different definition. Why are the two the same number? Before the proof, test it on the two examples from the course notes. If $|\mathbf{A}|=2$, $|\mathbf{B}|=5$ and $\theta=\pi/4$, the geometric formula gives $2\cdot5\cdot\cos(\pi/4)=10\cdot\tfrac{\sqrt2}{2}=5\sqrt2$. The geometric formula is the only one that applies there, because no components were given. For $\mathbf{A}=\mathbf{i}+2\mathbf{j}$ and $\mathbf{B}=3\mathbf{i}+4\mathbf{j}$ the algebraic formula gives 11, and the geometric one would give $\sqrt5\cdot5\cos\theta$, so the angle must satisfy $\cos\theta=11/(5\sqrt5)\approx0.984$, an angle of about $10.3^\circ$. A sketch of $\langle1,2\rangle$ and $\langle3,4\rangle$ confirms that they are almost parallel.

### Why the two versions agree

The proof has two ingredients: the law of cosines, and the expansion rules above. We first prove the law of cosines using only the Pythagorean theorem.

**The law of cosines.** Draw a triangle with two sides of lengths $a$ and $b$ meeting at an angle $\theta$, and let $c$ be the third side. Turn the triangle so that the side of length $a$ lies along the positive $x$-axis starting at the origin, and the other side starts at the origin too. The vertices are then $(a,0)$ and $(b\cos\theta,\ b\sin\theta)$. The distance formula (the Pythagorean theorem again) gives

$$
c^2=(a-b\cos\theta)^2+(b\sin\theta)^2=a^2-2ab\cos\theta+b^2\cos^2\theta+b^2\sin^2\theta=a^2+b^2-2ab\cos\theta,
$$

using $\cos^2\theta+\sin^2\theta=1$. When $\theta=\pi/2$ the last term vanishes and we recover Pythagoras. (Rotating a triangle does not change its side lengths, which is why we were allowed to put it in this position.)

**The theorem.** Draw $\mathbf{A}$ and $\mathbf{B}$ from a common point. The third side of the triangle they form is the vector $\mathbf{A}-\mathbf{B}$, from the head of $\mathbf{B}$ to the head of $\mathbf{A}$. Compute $|\mathbf{A}-\mathbf{B}|^2$ in two ways.

First, by the law of cosines, $|\mathbf{A}-\mathbf{B}|^2=|\mathbf{A}|^2+|\mathbf{B}|^2-2|\mathbf{A}||\mathbf{B}|\cos\theta$.

Second, by rule 4 and the expansion rules,

$$
|\mathbf{A}-\mathbf{B}|^2=(\mathbf{A}-\mathbf{B})\cdot(\mathbf{A}-\mathbf{B})=\mathbf{A}\cdot\mathbf{A}-2\,\mathbf{A}\cdot\mathbf{B}+\mathbf{B}\cdot\mathbf{B}=|\mathbf{A}|^2+|\mathbf{B}|^2-2\,\mathbf{A}\cdot\mathbf{B}.
$$

The two right-hand sides are equal and both contain $|\mathbf{A}|^2+|\mathbf{B}|^2$. Cancelling it and dividing by $-2$ leaves

$$
\mathbf{A}\cdot\mathbf{B}=|\mathbf{A}|\,|\mathbf{B}|\cos\theta. \qquad\blacksquare
$$

Two cases slip through this argument, because there is no genuine triangle. If $\mathbf{A}$ or $\mathbf{B}$ is $\mathbf{0}$ there is no angle at all (see "Reading the sign" below), and both sides of the formula are simply $0$. If $\mathbf{A}$ and $\mathbf{B}$ are nonzero and parallel, the "triangle" is flat. Then $\mathbf{B}=t\mathbf{A}$ for a number $t\neq0$ (because the two arrows lie along the same line), and the algebraic rules give $\mathbf{A}\cdot\mathbf{B}=t\,|\mathbf{A}|^2$. On the other side $|\mathbf{B}|=|t|\,|\mathbf{A}|$, and $\cos\theta=1$ if $t>0$ ($\theta=0$) or $-1$ if $t<0$ ($\theta=\pi$), so $|\mathbf{A}||\mathbf{B}|\cos\theta$ is again $t\,|\mathbf{A}|^2$. The formula therefore holds for all nonzero vectors.

Lecture 1 describes the same argument and adds a nice remark: if you had not known the law of cosines, this computation would be a *proof* of it, so the law of cosines and the geometric dot product formula are equivalent statements. The "algebraic" definition makes computation easy and the "geometric" one gives it meaning; the theorem is the bridge.

The special case $\mathbf{B}=\mathbf{A}$ is worth checking separately. The angle between $\mathbf{A}$ and itself is $0$ and $\cos0=1$, so the geometric formula gives $|\mathbf{A}||\mathbf{A}|=|\mathbf{A}|^2$, in agreement with rule 4.

<!-- visual:f1-3 -->

The figure draws $\mathbf{A}=\langle4,1\rangle$ and $\mathbf{B}=\langle1,3\rangle$ together with $\mathbf{A}-\mathbf{B}=\langle3,-2\rangle$ to complete the triangle. The numbers check out: $\mathbf{A}\cdot\mathbf{B}=4+3=7$, $|\mathbf{A}|^2=17$, $|\mathbf{B}|^2=10$ and $|\mathbf{A}-\mathbf{B}|^2=9+4=13$. The law of cosines says $13=17+10-2\cdot7$, which is true. The figure also shows the shadow of $\mathbf{B}$ on the line through $\mathbf{A}$, which we meet in Section 1.8.

### Reading the sign of a dot product

Since $|\mathbf{A}|$ and $|\mathbf{B}|$ are positive for nonzero vectors, the sign of $\mathbf{A}\cdot\mathbf{B}$ is the sign of $\cos\theta$.

| Dot product | Angle $\theta$ | Meaning |
|---|---|---|
| $\mathbf{A}\cdot\mathbf{B}>0$ | $0\le\theta<\pi/2$ | the vectors point "more or less the same way" (acute angle) |
| $\mathbf{A}\cdot\mathbf{B}=0$ | $\theta=\pi/2$ | perpendicular |
| $\mathbf{A}\cdot\mathbf{B}<0$ | $\pi/2<\theta\le\pi$ | the vectors point "more or less opposite ways" (obtuse angle) |

These words, "more or less the same direction", are Auroux's own in Lecture 1. This table is the reason a sign is often all you need.

Edge case: if one of the vectors is $\mathbf{0}$, the dot product is $0$ whatever the other vector is, and there is no angle at all (the zero vector has no direction). The formula is still true as a formula, but the angle is meaningless.

> **Worked example 1.5: computing a dot product both ways**
>
> (a) With lengths and angle: $|\mathbf{A}|=2$, $|\mathbf{B}|=5$, $\theta=\pi/4$ gives $\mathbf{A}\cdot\mathbf{B}=5\sqrt2\approx7.07$.
>
> (b) With components: $\mathbf{A}=\langle2,-1,3\rangle$ and $\mathbf{B}=\langle-1,4,2\rangle$ give $2(-1)+(-1)(4)+3\cdot2=-2-4+6=0$. The vectors are perpendicular.
>
> (c) Sign test: $\langle1,-2,2\rangle\cdot\langle3,1,0\rangle=3-2+0=1>0$, an acute angle.

## 1.6 Angles, orthogonality and direction cosines

### The angle between two vectors

Solve the geometric formula for the cosine:

$$
\cos\theta=\frac{\mathbf{A}\cdot\mathbf{B}}{|\mathbf{A}|\,|\mathbf{B}|},\qquad \theta=\arccos\frac{\mathbf{A}\cdot\mathbf{B}}{|\mathbf{A}|\,|\mathbf{B}|}\in[0,\pi].
$$

Both vectors must be nonzero. The arccosine returns exactly one angle in $[0,\pi]$, and this is the right range: the angle between two arrows is by convention between $0$ and $\pi$. Because only the *direction* matters, you can also replace each vector by its unit vector and compute $\cos\theta=\hat{\mathbf{A}}\cdot\hat{\mathbf{B}}$.

> **Worked example 1.6: the angle between two vectors in space**
>
> Find the angle between $\mathbf{A}=\mathbf{i}+\mathbf{j}+2\mathbf{k}$ and $\mathbf{B}=2\mathbf{i}-\mathbf{j}+\mathbf{k}$.
>
> Algebraically, $\mathbf{A}\cdot\mathbf{B}=1\cdot2+1\cdot(-1)+2\cdot1=3$. The lengths are $|\mathbf{A}|=\sqrt{1+1+4}=\sqrt6$ and $|\mathbf{B}|=\sqrt{4+1+1}=\sqrt6$. Therefore $\cos\theta=\dfrac{3}{\sqrt6\sqrt6}=\dfrac36=\dfrac12$, and $\theta=\pi/3$ (60 degrees). This is the example of Recitation 2 and the worked example "Uses of the dot product".

> **Worked example 1.7: an angle of a triangle in space**
>
> Lecture 1 asks for the angle at the point $P=(1,0,0)$ of the triangle with the other vertices $Q=(0,1,0)$ and $R=(0,0,2)$. We cannot measure this with a ruler on a picture, but the dot product finds it.
>
> The sides leaving $P$ are $\overrightarrow{PQ}=\langle-1,1,0\rangle$ and $\overrightarrow{PR}=\langle-1,0,2\rangle$ (head minus tail). Then $\overrightarrow{PQ}\cdot\overrightarrow{PR}=1+0+0=1$, $|\overrightarrow{PQ}|=\sqrt2$ and $|\overrightarrow{PR}|=\sqrt5$. So $\cos\theta=1/\sqrt{10}\approx0.316$ and $\theta\approx71.57^\circ$. The dot product is positive, so the angle is acute, as it should be.

### Orthogonality

Two vectors are **orthogonal** (perpendicular) when the angle between them is $\pi/2$. Since $\cos(\pi/2)=0$, the geometric formula gives a clean test, valid in any dimension:

$$
\mathbf{A}\perp\mathbf{B}\iff\mathbf{A}\cdot\mathbf{B}=0 .
$$

Strictly, "$\Leftarrow$" requires both vectors to be nonzero; the zero vector has dot product $0$ with everything, and by convention it is counted as orthogonal to everything. The test is powerful because it needs no trigonometry. It is also the reason $\mathbf{i}\cdot\mathbf{j}=\mathbf{i}\cdot\mathbf{k}=\mathbf{j}\cdot\mathbf{k}=0$ while $\mathbf{i}\cdot\mathbf{i}=\mathbf{j}\cdot\mathbf{j}=\mathbf{k}\cdot\mathbf{k}=1$.

> **Worked example 1.8: three orthogonality questions**
>
> (a) Are $\langle1,3\rangle$ and $\langle-2,2\rangle$ orthogonal? The dot product is $-2+6=4\neq0$, so no.
>
> (b) For what $a$ are $\langle1,a\rangle$ and $\langle2,3\rangle$ at right angles? We need $2+3a=0$, so $a=-\tfrac23$.
>
> (c) For which $a$ do the points $P=(a,1,-1)$, $Q=(0,1,1)$, $R=(a,-1,3)$ form a right angle at $Q$? The sides are $\overrightarrow{QP}=\langle a,0,-2\rangle$ and $\overrightarrow{QR}=\langle a,-2,2\rangle$, so $\overrightarrow{QP}\cdot\overrightarrow{QR}=a^2+0-4=a^2-4$. This is zero for $a=2$ and for $a=-2$: two different triangles have a right angle at $Q$. (This is Recitation 2.)
>
> (d) Is the triangle with vertices $A=(4,3,6)$, $B=(-2,0,8)$, $C=(1,5,0)$ a right triangle? We have $\overrightarrow{AC}=\langle-3,2,-6\rangle$ and $\overrightarrow{AB}=\langle-6,-3,2\rangle$, and $\overrightarrow{AC}\cdot\overrightarrow{AB}=18-6-12=0$. Yes, the angle at $A$ is a right angle.

### Rotating a vector by 90 degrees

In the plane there is a neat formula that comes from the orthogonality test. Given $\mathbf{A}=\langle a_1,a_2\rangle$, the vector $\langle a_2,-a_1\rangle$ has the same length (same squares under the root) and $\langle a_1,a_2\rangle\cdot\langle a_2,-a_1\rangle=a_1a_2-a_2a_1=0$, so it is orthogonal to $\mathbf{A}$. The minus sign on the second entry turns it clockwise. In the course's example the vector $\mathbf{B}_1=\langle a_2,-a_1\rangle$ is $\mathbf{A}$ rotated $90^\circ$ clockwise and $\mathbf{B}_2=\langle-a_2,a_1\rangle$ is $\mathbf{A}$ rotated $90^\circ$ counterclockwise. A test: $\mathbf{A}=\mathbf{i}=\langle1,0\rangle$ should rotate counterclockwise to $\mathbf{j}$, and the formula gives $\langle0,1\rangle$.

### Direction cosines

The three angles $\alpha,\beta,\gamma$ that a vector makes with $\mathbf{i},\mathbf{j},\mathbf{k}$ describe its direction in engineering practice. Let $\mathbf{A}=\langle a,b,c\rangle\neq\mathbf{0}$ and use the formula $\cos\theta=\mathbf{A}\cdot\mathbf{B}/(|\mathbf{A}||\mathbf{B}|)$ with $\mathbf{B}=\mathbf{i}$, $\mathbf{j}$ and $\mathbf{k}$ in turn:

$$
\cos\alpha=\frac{a}{|\mathbf{A}|},\qquad\cos\beta=\frac{b}{|\mathbf{A}|},\qquad\cos\gamma=\frac{c}{|\mathbf{A}|}.
$$

These three numbers are the components of the unit vector in the direction of $\mathbf{A}$:

$$
\operatorname{dir}\mathbf{A}=\cos\alpha\,\mathbf{i}+\cos\beta\,\mathbf{j}+\cos\gamma\,\mathbf{k}.
$$

They are the **direction cosines** of $\mathbf{A}$. Since $\operatorname{dir}\mathbf{A}$ has length 1,

$$
\cos^2\alpha+\cos^2\beta+\cos^2\gamma=1 .
$$

Conversely, any three numbers $t,u,v$ with $t^2+u^2+v^2=1$ are the direction cosines of some vector, namely the unit vector $\langle t,u,v\rangle$. For $\langle-1,2,2\rangle$ the length is $3$ and the direction cosines are $-\tfrac13,\tfrac23,\tfrac23$. The angle with $\mathbf{i}$ is $\arccos(-1/3)\approx109.5^\circ$, an obtuse angle, because the $\mathbf{i}$-component is negative. (Direction cosines come from the supplementary problems of the course, not from the lectures.)

Notice that the three angles are *not* independent: if you know two of them, the identity above fixes $\cos^2$ of the third. For the plane vector of length 3 that makes an angle of $30^\circ$ with $\mathbf{i}$ and $60^\circ$ with $\mathbf{j}$ the components are $3\cos30^\circ=\tfrac{3\sqrt3}{2}$ and $3\cos60^\circ=\tfrac32$. The second angle is not redundant: the first alone allows $\langle\tfrac{3\sqrt3}2,\pm\tfrac32\rangle$, and only the second tells us the sign (Exercise 7).

## 1.7 Identities that the dot product delivers

The expansion rules of Section 1.5 produce a small family of identities. Each is a one-line algebra argument, and each turns a geometric fact into a computation.

### Polarization

Expand $|\mathbf{u}+\mathbf{v}|^2$ and $|\mathbf{u}-\mathbf{v}|^2$ using the rules. Since $\mathbf{u}\cdot\mathbf{v}=\mathbf{v}\cdot\mathbf{u}$,

$$
\begin{aligned}
|\mathbf{u}+\mathbf{v}|^2&=\mathbf{u}\cdot\mathbf{u}+2\,\mathbf{u}\cdot\mathbf{v}+\mathbf{v}\cdot\mathbf{v},\\
|\mathbf{u}-\mathbf{v}|^2&=\mathbf{u}\cdot\mathbf{u}-2\,\mathbf{u}\cdot\mathbf{v}+\mathbf{v}\cdot\mathbf{v}.
\end{aligned}
$$

Subtracting gives the **polarization identity**

$$
\mathbf{u}\cdot\mathbf{v}=\tfrac14\big(|\mathbf{u}+\mathbf{v}|^2-|\mathbf{u}-\mathbf{v}|^2\big).
$$

It says that the dot product is determined by lengths alone: if you can measure all lengths you can recover all angles. Adding the two displayed equations instead gives the **parallelogram law**, $|\mathbf{u}+\mathbf{v}|^2+|\mathbf{u}-\mathbf{v}|^2=2|\mathbf{u}|^2+2|\mathbf{v}|^2$: the squared diagonals of a parallelogram add up to the sum of the squared sides. (The parallelogram law is a companion of the polarization identity that we add here; it is not stated in the course material we used.)

Numerical check with $\mathbf{u}=\langle3,1\rangle$ and $\mathbf{v}=\langle1,2\rangle$: $\mathbf{u}+\mathbf{v}=\langle4,3\rangle$ has squared length $25$, $\mathbf{u}-\mathbf{v}=\langle2,-1\rangle$ has squared length $5$, and $\tfrac14(25-5)=5=3\cdot1+1\cdot2$.

### Diagonals of a parallelogram

> **Theorem 1.4 (diagonals of equal length)**
>
> The diagonals of a parallelogram have equal lengths if and only if the parallelogram is a rectangle.

**Proof.** Let the two sides leaving a corner be $\mathbf{u}$ and $\mathbf{v}$. The diagonals are $\mathbf{u}+\mathbf{v}$ and $\mathbf{u}-\mathbf{v}$ (in the notation of the course, $\overrightarrow{AC}=\overrightarrow{AB}+\overrightarrow{BC}$ and $\overrightarrow{BD}=\overrightarrow{BC}-\overrightarrow{AB}$). By the expansions above, $|\mathbf{u}+\mathbf{v}|^2-|\mathbf{u}-\mathbf{v}|^2=4\,\mathbf{u}\cdot\mathbf{v}$. So the diagonals have equal length exactly when $\mathbf{u}\cdot\mathbf{v}=0$, that is, when the sides are perpendicular, which is the definition of a rectangle for a parallelogram. ∎

The same proof, with one change, shows that the diagonals are perpendicular exactly when the parallelogram is a rhombus (Exercise 11).

### The bisector of an angle

Given two nonzero vectors $\mathbf{u}$ and $\mathbf{v}$, which vector splits the angle between them in two equal halves? If $\mathbf{u}$ and $\mathbf{v}$ are *unit* vectors, the answer is $\mathbf{u}+\mathbf{v}$, because the parallelogram built on two equal-length sides is a rhombus, and a rhombus's diagonal bisects its angle. A computation confirms it: $(\mathbf{u}+\mathbf{v})\cdot\mathbf{u}=1+\mathbf{u}\cdot\mathbf{v}=(\mathbf{u}+\mathbf{v})\cdot\mathbf{v}$, so $\mathbf{u}+\mathbf{v}$ makes the same dot product with each of the two, and since the lengths $|\mathbf{u}|=|\mathbf{v}|=1$ are equal, it makes the same cosine, hence the same angle. For general nonzero $\mathbf{u}$ and $\mathbf{v}$ we first normalise:

$$
\text{unit bisector}=\frac{\hat{\mathbf{u}}+\hat{\mathbf{v}}}{|\hat{\mathbf{u}}+\hat{\mathbf{v}}|}.
$$

(This is Problem Set 1, Part II, problem 2.) The formula fails when $\hat{\mathbf{u}}+\hat{\mathbf{v}}=\mathbf{0}$, that is when $\mathbf{v}$ points exactly opposite to $\mathbf{u}$: then the angle is $\pi$ and the formula would divide by zero. The bisector direction is then any vector perpendicular to $\mathbf{u}$, and there is no single answer.

### The Cauchy–Schwarz and triangle inequalities

Because $|\cos\theta|\le1$, the geometric formula gives immediately

$$
|\mathbf{A}\cdot\mathbf{B}|\le|\mathbf{A}|\,|\mathbf{B}|.
$$

This is the **Cauchy–Schwarz inequality**. Equality needs $|\cos\theta|=1$, that is $\theta=0$ or $\theta=\pi$: the vectors are parallel (or one is zero). In components, for plane vectors it reads $(a_1b_1+a_2b_2)^2\le(a_1^2+a_2^2)(b_1^2+b_2^2)$. Numerical check with $\langle1,2\rangle$ and $\langle3,4\rangle$: $11^2=121\le5\cdot25=125$.

The same expansion then gives the **triangle inequality**. For any $\mathbf{A},\mathbf{B}$, Cauchy–Schwarz gives $\mathbf{A}\cdot\mathbf{B}\le|\mathbf{A}\cdot\mathbf{B}|\le|\mathbf{A}||\mathbf{B}|$, so $|\mathbf{A}+\mathbf{B}|^2=|\mathbf{A}|^2+2\,\mathbf{A}\cdot\mathbf{B}+|\mathbf{B}|^2\le|\mathbf{A}|^2+2|\mathbf{A}||\mathbf{B}|+|\mathbf{B}|^2=(|\mathbf{A}|+|\mathbf{B}|)^2$, and taking square roots (both sides are nonnegative) gives $|\mathbf{A}+\mathbf{B}|\le|\mathbf{A}|+|\mathbf{B}|$. This is the rigorous version of "a straight line is the shortest path".

### Subtraction of angles

A last identity shows the dot product at work in trigonometry. Take two unit vectors at angles $\theta_1$ and $\theta_2$ from the positive $x$-axis: $\mathbf{u}_1=\langle\cos\theta_1,\sin\theta_1\rangle$ and $\mathbf{u}_2=\langle\cos\theta_2,\sin\theta_2\rangle$. Their dot product in components is $\cos\theta_1\cos\theta_2+\sin\theta_1\sin\theta_2$. Geometrically the angle between them is $|\theta_1-\theta_2|$ (when it is at most $\pi$), so the dot product is $\cos(\theta_1-\theta_2)$. Hence

$$
\cos(\theta_1-\theta_2)=\cos\theta_1\cos\theta_2+\sin\theta_1\sin\theta_2 .
$$

One of the standard formulas of trigonometry has been derived without a single triangle diagram (Exercise 14 asks you to finish the details).

<!-- visual:i1-1 -->

The interactive experiment above lets you drag the heads of $\mathbf{A}$ and $\mathbf{B}$ and watch the dot product, the angle, the sign table and the shadow of one vector on the other change together. Try making the angle exactly $90^\circ$ and watch the dot product hit zero; then swing $\mathbf{B}$ past the perpendicular and watch the sign flip.

## 1.8 Components and projections: the part of one vector along another

### The problem

A boat's keel lets it slide forward but not sideways, so only the part of the wind's push that points along the boat's axis moves the boat. A pendulum's weight pulls straight down, but only the part along the arc makes it swing. In both cases we have a vector $\mathbf{A}$ (a force) and a direction, and we want to know "how much of $\mathbf{A}$ lies along that direction". Lecture 2 gives exactly these two pictures, and the dot product answers the question.

### Intuition and definition

Choose a unit vector $\hat{\mathbf{u}}$ to specify the direction. Draw $\mathbf{A}$ and $\hat{\mathbf{u}}$ from the same point at angle $\theta$, and drop a perpendicular from the head of $\mathbf{A}$ onto the line through $\hat{\mathbf{u}}$. This makes a right triangle with hypotenuse $\mathbf{A}$ and one leg along $\hat{\mathbf{u}}$. The leg along $\hat{\mathbf{u}}$ is the *shadow* of $\mathbf{A}$ on the line, if the light shines perpendicular to the line. Its length is $|\mathbf{A}|\cos\theta$ when $\theta$ is acute. We give this a sign:

> **Definition (component and projection)**
>
> Let $\hat{\mathbf{u}}$ be a unit vector. The **component of $\mathbf{A}$ in the direction of $\hat{\mathbf{u}}$** is the *scalar* $\mathbf{A}\cdot\hat{\mathbf{u}}$. The leg parallel to $\hat{\mathbf{u}}$, the vector $(\mathbf{A}\cdot\hat{\mathbf{u}})\,\hat{\mathbf{u}}$, is the **orthogonal projection** of $\mathbf{A}$ on $\hat{\mathbf{u}}$.

Why does the scalar $\mathbf{A}\cdot\hat{\mathbf{u}}$ deserve to be called the shadow length? By the geometric dot product formula and $|\hat{\mathbf{u}}|=1$, $\mathbf{A}\cdot\hat{\mathbf{u}}=|\mathbf{A}||\hat{\mathbf{u}}|\cos\theta=|\mathbf{A}|\cos\theta$, which is exactly the adjacent side of the right triangle. When $\theta>\pi/2$ the cosine is negative and so is the component: the shadow points *backwards* relative to $\hat{\mathbf{u}}$. A negative component is perfectly legitimate and tells you that the vector has a part against the chosen direction.

The course stresses one point several times: **the component is a scalar; the projection is a vector.** They are related by projection $=$ component times $\hat{\mathbf{u}}$.

If the direction is given by a nonzero vector $\mathbf{B}$ that is not of unit length, first normalise: $\hat{\mathbf{u}}=\mathbf{B}/|\mathbf{B}|$. Then

$$
\operatorname{comp}_{\mathbf{B}}\mathbf{A}=\frac{\mathbf{A}\cdot\mathbf{B}}{|\mathbf{B}|},\qquad
\operatorname{proj}_{\mathbf{B}}\mathbf{A}=\frac{\mathbf{A}\cdot\mathbf{B}}{|\mathbf{B}|^2}\,\mathbf{B}.
$$

The second formula follows from the first, since the projection is the component times $\hat{\mathbf{u}}$: $\big(\operatorname{comp}_{\mathbf{B}}\mathbf{A}\big)\,\hat{\mathbf{u}}=\dfrac{\mathbf{A}\cdot\mathbf{B}}{|\mathbf{B}|}\,\dfrac{\mathbf{B}}{|\mathbf{B}|}$ (a number times a vector, not a dot product). The length of $\mathbf{B}$ matters only through its direction: doubling $\mathbf{B}$ does not change either result. The formulas break down for $\mathbf{B}=\mathbf{0}$, which has no direction.

> **Worked example 1.9: three components**
>
> (a) $|\mathbf{A}|=2$, $|\mathbf{B}|=5$, $\theta=\pi/4$. The component of $\mathbf{A}$ in the direction of $\mathbf{B}$ is $|\mathbf{A}|\cos\theta=2\cos(\pi/4)=\sqrt2$. The length 5 of $\mathbf{B}$ is irrelevant.
>
> (b) $\mathbf{A}=\mathbf{i}+2\mathbf{j}$, $\mathbf{B}=3\mathbf{i}+4\mathbf{j}$. Here $|\mathbf{B}|=5$, so $\hat{\mathbf{u}}=\langle\tfrac35,\tfrac45\rangle$ and the component is $\tfrac35+\tfrac85=\tfrac{11}5=2.2$. The projection vector is $\tfrac{11}{5}\langle\tfrac35,\tfrac45\rangle=\langle\tfrac{33}{25},\tfrac{44}{25}\rangle$.
>
> (c) $\mathbf{A}=\langle2,2\rangle$ and $\hat{\mathbf{u}}=\langle-1,0\rangle$ (already a unit vector). The component is $-2$. The negative sign says the projection points opposite to $\hat{\mathbf{u}}$: indeed $\mathbf{A}$ leans towards $+x$ while $\hat{\mathbf{u}}$ points towards $-x$.
>
> Check of (b) in a different way: the length of $\mathbf{A}$ is $\sqrt5\approx2.236$, and a component of $2.2$ is slightly smaller, which is consistent with the small angle of about $10.3^\circ$ computed in Section 1.5.

### Special case: reading off components

If $\hat{\mathbf{u}}=\mathbf{i}$ the component is $\mathbf{A}\cdot\mathbf{i}=a_1$. So the components $a_1,a_2,a_3$ of a vector are exactly its components in the directions of $\mathbf{i},\mathbf{j},\mathbf{k}$, as Lecture 2 points out. The new idea is that $\mathbf{i}$ is no more special than any other unit vector.

### Splitting a vector into a parallel part and a perpendicular part

Given $\mathbf{A}$ and a nonzero $\mathbf{B}$, write $\mathbf{A}_\parallel=\operatorname{proj}_{\mathbf{B}}\mathbf{A}$ and $\mathbf{A}_\perp=\mathbf{A}-\mathbf{A}_\parallel$. Then $\mathbf{A}=\mathbf{A}_\parallel+\mathbf{A}_\perp$ by definition, and the second part is perpendicular to $\mathbf{B}$:

$$
\mathbf{A}_\perp\cdot\mathbf{B}=\mathbf{A}\cdot\mathbf{B}-\frac{\mathbf{A}\cdot\mathbf{B}}{|\mathbf{B}|^2}\,\mathbf{B}\cdot\mathbf{B}=\mathbf{A}\cdot\mathbf{B}-\mathbf{A}\cdot\mathbf{B}=0 .
$$

So *every* vector is the sum of one piece along $\mathbf{B}$ and one piece perpendicular to it (this is supplementary problem 1B-9 of the course). Because the pieces are perpendicular, the Pythagorean theorem applies: $|\mathbf{A}|^2=|\mathbf{A}_\parallel|^2+|\mathbf{A}_\perp|^2$. This is the key check you should make whenever you compute a decomposition.

> **Worked example 1.10: parallel and perpendicular parts in space**
>
> Let $\mathbf{A}=\langle3,1,-2\rangle$ and $\mathbf{B}=\langle2,2,1\rangle$. Then $\mathbf{A}\cdot\mathbf{B}=6+2-2=6$ and $|\mathbf{B}|=\sqrt{4+4+1}=3$, so the component of $\mathbf{A}$ along $\mathbf{B}$ is $6/3=2$.
>
> The projection is $\dfrac{6}{9}\langle2,2,1\rangle=\langle\tfrac43,\tfrac43,\tfrac23\rangle$. The perpendicular part is $\mathbf{A}_\perp=\langle3-\tfrac43,\ 1-\tfrac43,\ -2-\tfrac23\rangle=\langle\tfrac53,-\tfrac13,-\tfrac83\rangle$.
>
> Checks: $\mathbf{A}_\perp\cdot\mathbf{B}=\tfrac{10}3-\tfrac23-\tfrac83=0$. Lengths: $|\mathbf{A}|^2=14$, $|\mathbf{A}_\parallel|^2=\tfrac{16+16+4}{9}=4$ and $|\mathbf{A}_\perp|^2=\tfrac{25+1+64}{9}=10$, and $4+10=14$.

### A tilted coordinate system

Components also let us change the coordinate axes. Suppose $\mathbf{i}'$ and $\mathbf{j}'$ are two perpendicular unit vectors. Any plane vector $\mathbf{A}$ can be written $\mathbf{A}=x\,\mathbf{i}'+y\,\mathbf{j}'$ for some scalars $x,y$. Dot both sides with $\mathbf{i}'$: since $\mathbf{i}'\cdot\mathbf{i}'=1$ and $\mathbf{j}'\cdot\mathbf{i}'=0$, we get $\mathbf{A}\cdot\mathbf{i}'=x$. Likewise $y=\mathbf{A}\cdot\mathbf{j}'$. So the new components are just the components along the new axes. The same argument works for three mutually perpendicular unit vectors in space; the supplementary problems 1B-7 and 1B-8 use it, and so does Exercise 8.

> **Worked example 1.11: new axes**
>
> Let $\mathbf{i}'=\tfrac15\langle3,4\rangle$ and $\mathbf{j}'=\tfrac15\langle-4,3\rangle$. Both have length 1 and $\mathbf{i}'\cdot\mathbf{j}'=\tfrac{-12+12}{25}=0$. For $\mathbf{A}=\langle4,1\rangle$ the new components are $x=\mathbf{A}\cdot\mathbf{i}'=\tfrac{12+4}5=\tfrac{16}5$ and $y=\mathbf{A}\cdot\mathbf{j}'=\tfrac{-16+3}5=-\tfrac{13}5$. Check: $x^2+y^2=\tfrac{256+169}{25}=17=|\mathbf{A}|^2$, and $x\mathbf{i}'+y\mathbf{j}'=\tfrac{1}{25}\langle48+52,\ 64-39\rangle=\langle4,1\rangle$.

Notice that $|\mathbf{A}|$ is the same in both coordinate systems. That is the point: the *vector* has not changed, only the way we write it down.

Section 1.9 now puts these projections to work on three physical problems.

## 1.9 Forces, rivers and sailing against the wind

The mathematics of Sections 1.2 to 1.8 is enough to solve some real problems. In each of the three below, translate the story into vectors first, and only then compute.

### Two tugs and a barge

Force is a vector: it has a size (measured in newtons) and a direction. When several forces act on one object, the object responds to their vector sum. In the course's worked example, two tugs pull a barge. One tug pulls with $20000$ newtons at an angle of $40^\circ$ above the barge's intended straight path, and the other pulls at $35^\circ$ below it. How hard must the second tug pull for the barge to go straight?

Place the axis of travel along $+x$. The forces are $\mathbf{F}_1=20000\langle\cos40^\circ,\ \sin40^\circ\rangle$ and $\mathbf{F}_2=F\langle\cos35^\circ,\ -\sin35^\circ\rangle$. Going *straight* means that the sum has no $y$-component:

$$
20000\sin40^\circ-F\sin35^\circ=0\quad\Longrightarrow\quad F=\frac{20000\sin40^\circ}{\sin35^\circ}\approx22413.32\ \text{newtons}.
$$

The $x$-components then add: $20000\cos40^\circ+F\cos35^\circ\approx15320.89+18359.92\approx33680.81$ newtons is the net forward force. Sanity check: the second tug pulls at the smaller angle off the axis, so its sideways part per newton is smaller, and it must pull harder than the first tug to cancel the same sideways force. Indeed $22413>20000$.

### Crossing a river

A river flows at 3 miles per hour and a rower rows at 6 miles per hour *relative to the water*. At what heading should the rower point the boat to travel straight across? Let the river flow along $+x$, so its velocity vector is $\langle3,0\rangle$, and let the rower head at angle $\theta$ upstream from straight across, so that the velocity relative to water is $\langle-6\sin\theta,\ 6\cos\theta\rangle$. The velocity over the ground is the *sum* of the two, and it goes straight across when its $x$-component is zero:

$$
3-6\sin\theta=0\quad\Longrightarrow\quad\sin\theta=\tfrac12,\quad\theta=30^\circ .
$$

The rower then crosses at $6\cos30^\circ=3\sqrt3\approx5.20$ miles per hour. The right triangle formed by the three velocities makes the same argument geometrically.

Now reverse the numbers: a river flowing at 6 and a rower rowing at 3. We need $\sin\theta=6/3=2$, which is impossible since $\sin\theta\le1$. So no heading works: the current is stronger than the rower and carries the boat downstream however it is pointed. A mathematical impossibility is here telling us something physical.

### Tacking: sailing against the wind

The most striking application of projections in the course is Problem Set 1, which asks how a sailing boat can make progress *into* the wind. The wind pushes on the sail with the part of its force perpendicular to the sail. The keel allows the boat to move only along its own axis. So the force that moves the boat is obtained by projecting the wind *twice*: first onto the line perpendicular to the sail, then onto the axis of the boat.

Set up a model. The wind is $\mathbf{w}=\langle a,0\rangle$ with $a>0$ (blowing in the $+x$ direction). Let the line perpendicular to the sail have unit direction $\mathbf{s}=\langle\cos\alpha,\sin\alpha\rangle$ and the boat's axis have unit direction $\mathbf{b}=\langle\cos(\alpha+\beta),\sin(\alpha+\beta)\rangle$, with $0\le\alpha<\pi/2$ and $0\le\beta<\pi/2$. The angle between $\mathbf{s}$ and $\mathbf{b}$ is $\beta$.

**First projection.** $\mathbf{w}_1=(\mathbf{w}\cdot\mathbf{s})\,\mathbf{s}=a\cos\alpha\,\langle\cos\alpha,\sin\alpha\rangle$. Its $x$-component is $a\cos^2\alpha\ge0$ for every $\alpha$. So the wind projected on the line perpendicular to the sail never has a component *against* the wind. The sail by itself cannot point the force into the wind.

**Second projection.** $\mathbf{w}_2=(\mathbf{w}_1\cdot\mathbf{b})\,\mathbf{b}$. Because $\mathbf{w}_1=(a\cos\alpha)\mathbf{s}$, we have $\mathbf{w}_1\cdot\mathbf{b}=a\cos\alpha\,(\mathbf{s}\cdot\mathbf{b})=a\cos\alpha\cos\beta$, so

$$
\mathbf{w}_2=a\cos\alpha\cos\beta\,\langle\cos(\alpha+\beta),\ \sin(\alpha+\beta)\rangle .
$$

The $x$-component of $\mathbf{w}_2$ is $a\cos\alpha\cos\beta\cos(\alpha+\beta)$. Since $\cos\alpha>0$ and $\cos\beta>0$, it is negative exactly when $\cos(\alpha+\beta)<0$, that is,

$$
\boxed{\alpha+\beta>\pi/2}.
$$

The boat is pushed into the wind when the sail and keel are set so that the two angles together exceed a right angle. Two projections, each of which loses some force, can turn a push downwind into a push upwind.

> **Worked example 1.12: how much force goes upwind?**
>
> For $\alpha=\beta=\pi/3$ the formula gives an $x$-component of $a\cos\tfrac\pi3\cos\tfrac\pi3\cos\tfrac{2\pi}3=a\cdot\tfrac12\cdot\tfrac12\cdot(-\tfrac12)=-\tfrac a8$. One eighth of the wind's strength acts against its direction. For $\alpha=50^\circ$ and $\beta=60^\circ$ (sum $110^\circ>90^\circ$) the component is $a\cos50^\circ\cos60^\circ\cos110^\circ\approx-0.1099\,a$, a little less. For $\alpha=\beta=30^\circ$ (sum $60^\circ<90^\circ$) the component is $a\cdot\tfrac{\sqrt3}2\cdot\tfrac{\sqrt3}2\cdot\tfrac12=\tfrac{3a}{8}>0$, and the boat is pushed downwind.

Can you do better than one eighth? The course's solution uses calculus to find the most negative value. We can do it with what we have. If $\alpha+\beta\le\pi/2$ the component is $\ge0$, so the most negative value must occur when $\alpha+\beta>\pi/2$. In that case $\pi/2<\alpha+\beta<\pi$, so $c=-\cos(\alpha+\beta)$ lies in $(0,1)$. Write $\cos\alpha\cos\beta=\tfrac12\big(\cos(\alpha+\beta)+\cos(\alpha-\beta)\big)=\tfrac12(d-c)$, where $d=\cos(\alpha-\beta)$ lies in $(0,1]$ because $|\alpha-\beta|<\pi/2$. Then the $x$-component divided by $a$ is $f=-\tfrac12c\,(d-c)=\tfrac12c^2-\tfrac12cd$. For a fixed $c$ (that is, a fixed sum $\alpha+\beta$) this is smallest when $d$ is as large as possible, because $c>0$ and so $f$ decreases as $d$ grows. The largest value is $d=1$, reached by taking $\alpha=\beta=\tfrac12(\alpha+\beta)$, which is allowed because $\tfrac12(\alpha+\beta)<\pi/2$. Then $f\ge\tfrac12(c^2-c)=\tfrac12\big((c-\tfrac12)^2-\tfrac14\big)\ge-\tfrac18$, with equality at $c=\tfrac12$, which means $\alpha+\beta=2\pi/3$ and so $\alpha=\beta=\pi/3$. The best any boat can do in this model is to direct one eighth, $12.5\%$, of the wind's strength upwind. This matches the answer in the Problem Set 4 solution of the course, which obtains it by setting partial derivatives to zero.

<!-- visual:i1-2 -->

The second interactive explores this model. Move $\alpha$ and $\beta$ and watch the two shadows $\mathbf{w}_1$ and $\mathbf{w}_2$ shrink and rotate. Find the settings where the final arrow just flips to point against the wind (they lie along $\alpha+\beta=90^\circ$), and then find the best setting.

The model has assumptions. It treats the wind as a constant vector, ignores the water's resistance and the aerodynamics of a real sail, and says nothing about how fast the boat actually moves. It is a statement about *which directions* are possible, not a performance prediction.

## 1.10 A challenge: the dihedral angle of a regular tetrahedron

A regular tetrahedron has four faces that are equilateral triangles. The angle between two faces, measured inside the solid along their common edge, is the **dihedral angle**. It is not at all obvious from a picture. Problem Set 1 asks for it, and the dot product answers it.

**Setting up.** Because every regular tetrahedron is just a scaled copy of any other, we may choose a convenient one: put it inside the unit cube with vertices $V_0=(0,0,0)$, $V_1=(1,1,0)$, $V_2=(0,1,1)$, $V_3=(1,0,1)$. All six edges have length $\sqrt2$ (the difference of any two vertices has two entries $\pm1$ and one entry $0$), so it is regular.

<!-- visual:f1-4 -->

**Normal vectors to the faces.** The angle between two planes is read off from vectors perpendicular to them. For the face through $V_0,V_1,V_3$ we want a nonzero vector $\mathbf{n}=\langle p,q,r\rangle$ perpendicular to the two edges $\overrightarrow{V_0V_1}=\langle1,1,0\rangle$ and $\overrightarrow{V_0V_3}=\langle1,0,1\rangle$. The conditions $p+q=0$ and $p+r=0$ give $\mathbf{n}_1=\langle-1,1,1\rangle$ (up to a scalar multiple). For the face through $V_0,V_1,V_2$ we need $\mathbf{n}\cdot\langle1,1,0\rangle=0$ and $\mathbf{n}\cdot\langle0,1,1\rangle=0$, so $\mathbf{n}_2=\langle1,-1,1\rangle$. These two faces share the edge $V_0V_1$. (The next chapter finds normals with the cross product; here the orthogonality test is enough.)

**The angle.** $\mathbf{n}_1\cdot\mathbf{n}_2=-1-1+1=-1$ and $|\mathbf{n}_1|=|\mathbf{n}_2|=\sqrt3$, so the angle between the normals has $\cos=-\tfrac13$. A normal can point out of the solid or into it, so the angle between planes is obtained from the *absolute value*:

$$
\cos\theta=\frac{|\mathbf{n}_1\cdot\mathbf{n}_2|}{|\mathbf{n}_1||\mathbf{n}_2|}=\frac13,\qquad\theta=\arccos\tfrac13\approx1.231\ \text{rad}\approx70.53^\circ .
$$

To confirm that this is the *interior* angle and not its supplement, use outward normals. The centre of the tetrahedron is $(\tfrac12,\tfrac12,\tfrac12)$. The vertex $V_2=(0,1,1)$ gives $\mathbf{n}_1\cdot V_2=2>0$ and the centre gives $\mathbf{n}_1\cdot(\tfrac12,\tfrac12,\tfrac12)=\tfrac12>0$, so $\mathbf{n}_1$ points towards the inside of the solid, and the outward normal of that face is $-\mathbf{n}_1=\langle1,-1,-1\rangle$. In the same way $\mathbf{n}_2\cdot V_3=2>0$ and the centre gives $\tfrac12>0$, so the outward normal is $-\mathbf{n}_2=\langle-1,1,-1\rangle$. The two outward normals have dot product $-1-1+1=-1$, so the angle between them is $\arccos(-\tfrac13)\approx109.47^\circ$. Why is the interior dihedral angle the *supplement* of this? Look along the common edge, in a plane perpendicular to it. The two faces appear as two rays from the edge making the dihedral angle $\varphi$, and each outward normal is perpendicular to its face and points away from the solid. Draw each outward normal as a line leaving a point of its face; the two lines meet outside the solid, and together with the two rays they form a quadrilateral with right angles where the normals leave the faces. So the remaining two angles add up to $360^\circ-90^\circ-90^\circ=180^\circ$: the angle between the outward normals is $180^\circ-\varphi$. Hence $\varphi=180^\circ-109.47^\circ=70.53^\circ$. Everything agrees. (Taking the absolute value, as above, gives the *acute* angle between the two planes. That is the dihedral angle here, but for other solids the interior angle can be obtuse, and only the outward-normal check tells which one it is.)

A sanity check: a flat sheet has dihedral angle $180^\circ$, a cube corner $90^\circ$, so a sharper solid corner like the tetrahedron should have less than $90^\circ$, and $70.5^\circ$ does.

## 1.11 Exercises

1. **(Computation)** Let $P=(2,-1,4)$ and $Q=(5,3,-8)$. Find $\overrightarrow{PQ}$, its length, a unit vector in its direction, the midpoint of $PQ$, and the point one third of the way from $P$ to $Q$.
2. **(Computation)** Let $\mathbf{A}=\langle2,-1,3\rangle$ and $\mathbf{B}=\langle-1,4,2\rangle$. Compute $\mathbf{A}+\mathbf{B}$, $\mathbf{A}-\mathbf{B}$, $3\mathbf{A}-2\mathbf{B}$, and the lengths $|\mathbf{A}|$, $|\mathbf{B}|$, $|\mathbf{A}+\mathbf{B}|$, $|3\mathbf{A}-2\mathbf{B}|$.
3. **(Computation)** (a) Find a unit vector in the direction of $\langle5,-12\rangle$. (b) Find a vector of length 39 pointing in the opposite direction. (c) Why can no unit vector be parallel to $\mathbf{0}$?
4. **(Concept)** True or false? Give a reason or a counterexample. (a) $|\mathbf{A}+\mathbf{B}|=|\mathbf{A}|+|\mathbf{B}|$ for all vectors. (b) If $\mathbf{A}\cdot\mathbf{B}=0$ then $\mathbf{A}=\mathbf{0}$ or $\mathbf{B}=\mathbf{0}$. (c) $|c\mathbf{A}|=c|\mathbf{A}|$ for every real number $c$. (d) $\mathbf{A}\cdot(\mathbf{B}+\mathbf{C})=\mathbf{A}\cdot\mathbf{B}+\mathbf{A}\cdot\mathbf{C}$. (e) $(\mathbf{A}\cdot\mathbf{B})\cdot\mathbf{C}$ is a well-defined number. (f) For unit vectors $\hat{\mathbf{u}}$, $\hat{\mathbf{v}}$ we always have $-1\le\hat{\mathbf{u}}\cdot\hat{\mathbf{v}}\le1$.
5. **(Computation)** Find the angle between $\mathbf{A}=\langle1,2,2\rangle$ and $\mathbf{B}=\langle4,0,3\rangle$, and the three direction cosines of $\mathbf{A}$.
6. **(Computation)** (a) For which $t$ are $\langle t,2,-1\rangle$ and $\langle t,t,4\rangle$ orthogonal? (b) Show that $A=(1,1,1)$, $B=(3,2,-1)$, $C=(2,-1,1)$ are the vertices of a right triangle, say which vertex has the right angle, and confirm with the Pythagorean theorem.
7. **(Computation)** (Adapted from Supplementary Problems 1A-5 and 1A-7.) (a) A plane vector of length 3 makes an angle of $30^\circ$ with $\mathbf{i}$ and $60^\circ$ with $\mathbf{j}$. Find its components, and say whether the second condition is redundant. (b) Rotate $\mathbf{A}=\langle3,-2\rangle$ by $90^\circ$ clockwise and by $90^\circ$ counterclockwise, and check that each result is orthogonal to $\mathbf{A}$ and has the same length.
8. **(Computation)** (Adapted from Supplementary Problem 1B-7.) Verify that $\mathbf{i}'=(\mathbf{i}+\mathbf{j})/\sqrt2$ and $\mathbf{j}'=(-\mathbf{i}+\mathbf{j})/\sqrt2$ are perpendicular unit vectors, and express $\mathbf{A}=\langle-2,5\rangle$ in the $\mathbf{i}'\mathbf{j}'$-system using the dot product. Check by computing the length in the new system.
9. **(Computation)** Let $\mathbf{A}=\langle1,4,-3\rangle$ and $\mathbf{B}=\langle2,-1,2\rangle$. Find the component of $\mathbf{A}$ along $\mathbf{B}$, the projection of $\mathbf{A}$ on $\mathbf{B}$, and the part of $\mathbf{A}$ perpendicular to $\mathbf{B}$. Verify that the squared lengths of the two parts add up to $|\mathbf{A}|^2$.
10. **(Concept)** Let $\mathbf{A}=\langle1,1\rangle$, $\mathbf{B}=\langle2,0\rangle$, $\mathbf{C}=\langle0,2\rangle$. Show that $\mathbf{A}\cdot\mathbf{B}=\mathbf{A}\cdot\mathbf{C}$ but $\mathbf{B}\neq\mathbf{C}$. What is true about $\mathbf{B}-\mathbf{C}$ in general when $\mathbf{A}\cdot\mathbf{B}=\mathbf{A}\cdot\mathbf{C}$?
11. **(Proof)** (Adapted from Supplementary Problem 1B-11.) Prove using vector methods, without coordinates, that the diagonals of a parallelogram are perpendicular if and only if it is a rhombus (all four sides equal).
12. **(Proof)** Prove that $|\mathbf{A}+\mathbf{B}|\le|\mathbf{A}|+|\mathbf{B}|$ for all vectors, and that equality holds exactly when $\mathbf{A}$ and $\mathbf{B}$ point in the same direction or one of them is $\mathbf{0}$. Test with $\langle1,2\rangle,\langle2,4\rangle$ and with $\langle1,2\rangle,\langle1,-1\rangle$.
13. **(Proof)** (Adapted from Supplementary Problem 1B-12.) Prove that an angle inscribed in a semicircle is a right angle.
14. **(Proof)** (Adapted from Supplementary Problem 1B-13.) (a) Prove $\cos(\theta_1-\theta_2)=\cos\theta_1\cos\theta_2+\sin\theta_1\sin\theta_2$ with a dot product of two unit vectors. (b) Deduce the formula for $\cos(\theta_1+\theta_2)$. (c) Check numerically with $\theta_1=75^\circ$ and $\theta_2=30^\circ$.
15. **(Computation and proof)** (Adapted from Problem Set 1, Part II.) (a) Find the unit vector that bisects the angle between $\mathbf{u}=\langle3,4\rangle$ and $\mathbf{v}=\langle5,12\rangle$. (b) Verify that it makes equal angles with both. (c) Prove the parallelogram law $|\mathbf{u}+\mathbf{v}|^2+|\mathbf{u}-\mathbf{v}|^2=2|\mathbf{u}|^2+2|\mathbf{v}|^2$ and check it for these two vectors.
16. **(Application)** (Adapted from the worked example "Force is a vector".) Two tugs pull a barge along a canal. The first pulls with 15000 N at $30^\circ$ above the canal's axis, the second at $50^\circ$ below it. How hard must the second pull for the barge to move straight along the axis, and what is then the total force along the axis?
17. **(Application)** (Adapted from "Vector problems".) A river flows at 3 mph; a rower can row at 5 mph relative to the water, and the river is 2 miles wide. (a) What heading takes the rower straight across, and how long does the crossing take? (b) If the rower instead heads straight across (perpendicular to the banks), how long does the crossing take and how far downstream does the boat land?
18. **(Application)** (Adapted from Problem Set 1, problem 3.) In the tacking model of Section 1.9 take wind strength $a=1$. (a) For $\alpha=45^\circ$ and $\beta=60^\circ$, find the $x$-component of $\mathbf{w}_2$. (b) For $\alpha=\beta=40^\circ$, is the boat pushed into the wind or with the wind? (c) Show that for $\alpha+\beta=90^\circ$ the $x$-component of $\mathbf{w}_2$ is exactly zero. (d) *Beyond the course:* the work done by a constant force $\mathbf{F}$ over a displacement $\mathbf{d}$ is $\mathbf{F}\cdot\mathbf{d}$. Find the work done by $\mathbf{F}=\langle10,-5\rangle$ newtons over $\mathbf{d}=\langle4,3\rangle$ metres.
19. **(Challenge)** Two planes have normal vectors $\mathbf{n}_1=\langle1,-2,2\rangle$ (plane $x-2y+2z=1$) and $\mathbf{n}_2=\langle3,0,4\rangle$ (plane $3x+4z=2$). (a) Explain why the coefficients of $x,y,z$ in a plane equation give a normal vector. (b) Find the angle between the planes. (c) A cube has side 1. Pick one vertex and draw from it a body diagonal, an edge and a face diagonal, all three as arrows starting at that vertex. Find the angle between the body diagonal and the edge, and between the body diagonal and the face diagonal.
20. **(Proof)** In a parallelogram $ABCD$, let $M$ be the midpoint of side $BC$. Prove using vectors that the segment $AM$ cuts the diagonal $BD$ at the point one third of the way from $B$ to $D$.

### Solutions

> **Solution 1.1**
>
> $\overrightarrow{PQ}=\langle5-2,\ 3-(-1),\ -8-4\rangle=\langle3,4,-12\rangle$. Its length is $\sqrt{9+16+144}=\sqrt{169}=13$. The unit vector is $\tfrac1{13}\langle3,4,-12\rangle=\langle\tfrac3{13},\tfrac4{13},-\tfrac{12}{13}\rangle$.
>
> The midpoint is $\tfrac12(P+Q)=\tfrac12(7,2,-4)=(\tfrac72,1,-2)$. The point one third of the way is $P+\tfrac13\overrightarrow{PQ}=(2+1,\ -1+\tfrac43,\ 4-4)=(3,\tfrac13,0)$.
>
> Check of the last point: $-1+\tfrac43=\tfrac13$, so the point is $(3,\tfrac13,0)$. It lies on the line from $P$ to $Q$ because it is $P$ plus a multiple of $\overrightarrow{PQ}$ by construction.

> **Solution 1.2**
>
> $\mathbf{A}+\mathbf{B}=\langle1,3,5\rangle$. $\mathbf{A}-\mathbf{B}=\langle3,-5,1\rangle$. $3\mathbf{A}-2\mathbf{B}=\langle6,-3,9\rangle-\langle-2,8,4\rangle=\langle8,-11,5\rangle$.
>
> Lengths: $|\mathbf{A}|=\sqrt{4+1+9}=\sqrt{14}$, $|\mathbf{B}|=\sqrt{1+16+4}=\sqrt{21}$, $|\mathbf{A}+\mathbf{B}|=\sqrt{1+9+25}=\sqrt{35}$, $|3\mathbf{A}-2\mathbf{B}|=\sqrt{64+121+25}=\sqrt{210}$.
>
> Check with the triangle inequality: $\sqrt{35}\approx5.92\le\sqrt{14}+\sqrt{21}\approx3.74+4.58=8.32$.

> **Solution 1.3**
>
> (a) $|\langle5,-12\rangle|=\sqrt{25+144}=13$, so the unit vector is $\langle\tfrac5{13},-\tfrac{12}{13}\rangle$.
>
> (b) The opposite direction is $-\langle\tfrac5{13},-\tfrac{12}{13}\rangle$. Multiplying by 39 gives $\langle-15,36\rangle$, whose length is $\sqrt{225+1296}=\sqrt{1521}=39$.
>
> (c) A unit vector has length 1, but every multiple of $\mathbf{0}$ is $\mathbf{0}$, whose length is 0. Equivalently, $\mathbf{0}/|\mathbf{0}|$ divides by zero.

> **Solution 1.4**
>
> (a) False. $\mathbf{A}=\langle1,0\rangle$, $\mathbf{B}=\langle0,1\rangle$: $|\mathbf{A}+\mathbf{B}|=\sqrt2$ but $|\mathbf{A}|+|\mathbf{B}|=2$.
>
> (b) False. $\mathbf{i}\cdot\mathbf{j}=0$ with both vectors nonzero (perpendicular vectors).
>
> (c) False for $c<0$: $|{-2}\mathbf{A}|=2|\mathbf{A}|$, not $-2|\mathbf{A}|$. The correct rule is $|c\mathbf{A}|=|c||\mathbf{A}|$.
>
> (d) True; it is the distributive rule, checked componentwise in Section 1.5.
>
> (e) False. $\mathbf{A}\cdot\mathbf{B}$ is a number, and the dot product is defined for two vectors, not for a number and a vector. (The expression $(\mathbf{A}\cdot\mathbf{B})\mathbf{C}$, a number times a vector, is fine.)
>
> (f) True. $\hat{\mathbf{u}}\cdot\hat{\mathbf{v}}=\cos\theta$ for unit vectors, and $|\cos\theta|\le1$.

> **Solution 1.5**
>
> $\mathbf{A}\cdot\mathbf{B}=4+0+6=10$, $|\mathbf{A}|=\sqrt{1+4+4}=3$, $|\mathbf{B}|=\sqrt{16+0+9}=5$. So $\cos\theta=\tfrac{10}{15}=\tfrac23$ and $\theta=\arccos\tfrac23\approx48.19^\circ$ (0.841 rad). The dot product is positive and the angle is acute, as it should be.
>
> The direction cosines of $\mathbf{A}$ are $\tfrac13,\tfrac23,\tfrac23$. Check: $\tfrac19+\tfrac49+\tfrac49=1$.

> **Solution 1.6**
>
> (a) $\langle t,2,-1\rangle\cdot\langle t,t,4\rangle=t^2+2t-4=0$. By the quadratic formula $t=\dfrac{-2\pm\sqrt{4+16}}{2}=-1\pm\sqrt5$, that is $t\approx1.236$ or $t\approx-3.236$.
>
> (b) $\overrightarrow{AB}=\langle2,1,-2\rangle$, $\overrightarrow{AC}=\langle1,-2,0\rangle$, so $\overrightarrow{AB}\cdot\overrightarrow{AC}=2-2+0=0$: the right angle is at $A$. Also $\overrightarrow{BC}=\langle-1,-3,2\rangle$. The squared lengths are $|\overrightarrow{AB}|^2=9$, $|\overrightarrow{AC}|^2=5$, $|\overrightarrow{BC}|^2=14$, and $9+5=14$, which is Pythagoras with $BC$ the hypotenuse.

> **Solution 1.7**
>
> (a) The components are $3\cos30^\circ=\tfrac{3\sqrt3}2\approx2.598$ along $\mathbf{i}$ and $3\cos60^\circ=\tfrac32$ along $\mathbf{j}$, so the vector is $\langle\tfrac{3\sqrt3}2,\tfrac32\rangle$. Check: the length squared is $\tfrac{27}4+\tfrac94=9$. The second condition is *not* redundant. The first condition alone gives the $\mathbf{i}$-component $\tfrac{3\sqrt3}2$ and leaves $\pm\tfrac32$ for the $\mathbf{j}$-component (two possible vectors, mirror images across the $x$-axis); the second condition, an acute angle with $\mathbf{j}$, picks the plus sign.
>
> (b) Clockwise: $\langle a_2,-a_1\rangle=\langle-2,-3\rangle$. Counterclockwise: $\langle-a_2,a_1\rangle=\langle2,3\rangle$. Dot products with $\mathbf{A}=\langle3,-2\rangle$: $3(-2)+(-2)(-3)=0$ and $3\cdot2+(-2)\cdot3=0$. Lengths: $\sqrt{4+9}=\sqrt{13}=|\mathbf{A}|$ in both cases.

> **Solution 1.8**
>
> $|\mathbf{i}'|^2=\tfrac{1+1}2=1$, $|\mathbf{j}'|^2=\tfrac{1+1}2=1$, and $\mathbf{i}'\cdot\mathbf{j}'=\tfrac{-1+1}{2}=0$.
>
> The new components are $x=\mathbf{A}\cdot\mathbf{i}'=\tfrac{-2+5}{\sqrt2}=\tfrac3{\sqrt2}$ and $y=\mathbf{A}\cdot\mathbf{j}'=\tfrac{2+5}{\sqrt2}=\tfrac7{\sqrt2}$. Then $x^2+y^2=\tfrac{9+49}2=29=(-2)^2+5^2=|\mathbf{A}|^2$. We can also rebuild the vector: $x\mathbf{i}'+y\mathbf{j}'=\tfrac{3}{2}\langle1,1\rangle+\tfrac72\langle-1,1\rangle=\langle-2,5\rangle$.

> **Solution 1.9**
>
> $\mathbf{A}\cdot\mathbf{B}=2-4-6=-8$ and $|\mathbf{B}|=3$. Component of $\mathbf{A}$ along $\mathbf{B}$: $-\tfrac83\approx-2.667$ (negative: more against $\mathbf{B}$ than along it).
>
> Projection: $\tfrac{-8}{9}\langle2,-1,2\rangle=\langle-\tfrac{16}9,\tfrac89,-\tfrac{16}9\rangle$. Perpendicular part: $\langle1+\tfrac{16}9,\ 4-\tfrac89,\ -3+\tfrac{16}9\rangle=\langle\tfrac{25}9,\tfrac{28}9,-\tfrac{11}9\rangle$.
>
> Check of perpendicularity: $\tfrac{50}9-\tfrac{28}9-\tfrac{22}9=0$. Squared lengths: $|\mathbf{A}|^2=1+16+9=26$; $|\mathbf{A}_\parallel|^2=\tfrac{64}9$; $|\mathbf{A}_\perp|^2=\tfrac{625+784+121}{81}=\tfrac{1530}{81}=\tfrac{170}9$; and $\tfrac{64}9+\tfrac{170}9=\tfrac{234}9=26$.

> **Solution 1.10**
>
> $\mathbf{A}\cdot\mathbf{B}=2+0=2$ and $\mathbf{A}\cdot\mathbf{C}=0+2=2$, but $\mathbf{B}=\langle2,0\rangle\neq\langle0,2\rangle=\mathbf{C}$. In general $\mathbf{A}\cdot\mathbf{B}=\mathbf{A}\cdot\mathbf{C}$ means $\mathbf{A}\cdot(\mathbf{B}-\mathbf{C})=0$, so $\mathbf{B}-\mathbf{C}$ is *orthogonal to $\mathbf{A}$* (or zero). Here $\mathbf{B}-\mathbf{C}=\langle2,-2\rangle$ and $\langle1,1\rangle\cdot\langle2,-2\rangle=0$. The dot product with $\mathbf{A}$ only sees the part of a vector along $\mathbf{A}$, so two vectors with the same component along $\mathbf{A}$ cannot be told apart. Geometrically, all vectors $\mathbf{X}$ with $\mathbf{A}\cdot\mathbf{X}=2$ form a whole line.

> **Solution 1.11**
>
> Let the sides leaving a vertex be $\mathbf{u}$ and $\mathbf{v}$. The diagonals are $\mathbf{u}+\mathbf{v}$ and $\mathbf{u}-\mathbf{v}$. Their dot product is $(\mathbf{u}+\mathbf{v})\cdot(\mathbf{u}-\mathbf{v})=\mathbf{u}\cdot\mathbf{u}-\mathbf{u}\cdot\mathbf{v}+\mathbf{v}\cdot\mathbf{u}-\mathbf{v}\cdot\mathbf{v}=|\mathbf{u}|^2-|\mathbf{v}|^2$, using symmetry to cancel the middle terms.
>
> So the diagonals are perpendicular if and only if $|\mathbf{u}|^2=|\mathbf{v}|^2$, that is, $|\mathbf{u}|=|\mathbf{v}|$. In a parallelogram opposite sides are equal, so two adjacent sides being equal means all four are equal: a rhombus. Conversely, in a rhombus $|\mathbf{u}|=|\mathbf{v}|$ and the dot product is zero. Both directions hold because every step was an equivalence.

> **Solution 1.12**
>
> By Cauchy–Schwarz, $\mathbf{A}\cdot\mathbf{B}\le|\mathbf{A}\cdot\mathbf{B}|\le|\mathbf{A}||\mathbf{B}|$. Then $|\mathbf{A}+\mathbf{B}|^2=|\mathbf{A}|^2+2\,\mathbf{A}\cdot\mathbf{B}+|\mathbf{B}|^2\le(|\mathbf{A}|+|\mathbf{B}|)^2$, and taking square roots of nonnegative numbers keeps the inequality.
>
> Equality needs $\mathbf{A}\cdot\mathbf{B}=|\mathbf{A}||\mathbf{B}|$, that is $\cos\theta=1$ when both are nonzero, so $\theta=0$: the same direction. If one vector is $\mathbf{0}$, both sides are equal trivially.
>
> Tests. $\langle1,2\rangle,\langle2,4\rangle$ are parallel in the same direction: $|\mathbf{A}+\mathbf{B}|=|\langle3,6\rangle|=3\sqrt5=\sqrt5+2\sqrt5$, equality. $\langle1,2\rangle,\langle1,-1\rangle$: $|\langle2,1\rangle|=\sqrt5\approx2.236<\sqrt5+\sqrt2\approx3.65$, strict inequality.

> **Solution 1.13**
>
> Let the semicircle have centre $O$ (origin), radius $r$, with diameter endpoints $\mathbf{a}$ and $-\mathbf{a}$, $|\mathbf{a}|=r$. Let $P$ be any other point on the circle with position vector $\mathbf{p}$, so $|\mathbf{p}|=r$. The two sides of the inscribed angle at $P$ are $\mathbf{a}-\mathbf{p}$ and $-\mathbf{a}-\mathbf{p}$. Their dot product is $(\mathbf{a}-\mathbf{p})\cdot(-\mathbf{a}-\mathbf{p})=-\mathbf{a}\cdot\mathbf{a}-\mathbf{a}\cdot\mathbf{p}+\mathbf{p}\cdot\mathbf{a}+\mathbf{p}\cdot\mathbf{p}=-|\mathbf{a}|^2+|\mathbf{p}|^2=-r^2+r^2=0$. By the orthogonality test the angle at $P$ is a right angle.

> **Solution 1.14**
>
> (a) Let $\mathbf{u}_1=\langle\cos\theta_1,\sin\theta_1\rangle$, $\mathbf{u}_2=\langle\cos\theta_2,\sin\theta_2\rangle$, both unit vectors. Components give $\mathbf{u}_1\cdot\mathbf{u}_2=\cos\theta_1\cos\theta_2+\sin\theta_1\sin\theta_2$. The angle $\varphi\in[0,\pi]$ between them is not always $|\theta_1-\theta_2|$: for $\theta_1=350^\circ$, $\theta_2=10^\circ$ it is $20^\circ$, not $340^\circ$. But $\varphi$ always differs from $\theta_1-\theta_2$ only by a sign and a whole multiple of $2\pi$, and the cosine is even and has period $2\pi$, so $\cos\varphi=\cos(\theta_1-\theta_2)$ in every case. The geometric formula gives $\mathbf{u}_1\cdot\mathbf{u}_2=1\cdot1\cdot\cos\varphi=\cos(\theta_1-\theta_2)$. Equate.
>
> (b) Replace $\theta_2$ by $-\theta_2$ in the result, using $\cos(-\theta_2)=\cos\theta_2$ and $\sin(-\theta_2)=-\sin\theta_2$: $\cos(\theta_1+\theta_2)=\cos\theta_1\cos\theta_2-\sin\theta_1\sin\theta_2$.
>
> (c) $\cos75^\circ\approx0.258819$, $\cos30^\circ\approx0.866025$, $\sin75^\circ\approx0.965926$, $\sin30^\circ=0.5$. Part (a): $0.258819\cdot0.866025+0.965926\cdot0.5\approx0.224144+0.482963=0.707107=\cos45^\circ$. Part (b): $0.224144-0.482963=-0.258819=\cos105^\circ$.

> **Solution 1.15**
>
> (a) $\hat{\mathbf{u}}=\langle\tfrac35,\tfrac45\rangle$ and $\hat{\mathbf{v}}=\langle\tfrac5{13},\tfrac{12}{13}\rangle$. Their sum is $\langle\tfrac{39+25}{65},\tfrac{52+60}{65}\rangle=\langle\tfrac{64}{65},\tfrac{112}{65}\rangle=\tfrac{16}{65}\langle4,7\rangle$. Its length is $\tfrac{16}{65}\sqrt{65}$, so the unit bisector is $\dfrac{\langle4,7\rangle}{\sqrt{65}}\approx\langle0.496,0.868\rangle$.
>
> (b) With $\hat{\mathbf{b}}=\langle4,7\rangle/\sqrt{65}$: $\hat{\mathbf{b}}\cdot\hat{\mathbf{u}}=\tfrac{12+28}{5\sqrt{65}}=\tfrac8{\sqrt{65}}$ and $\hat{\mathbf{b}}\cdot\hat{\mathbf{v}}=\tfrac{20+84}{13\sqrt{65}}=\tfrac{104}{13\sqrt{65}}=\tfrac8{\sqrt{65}}$. Equal cosines, so equal angles: $\arccos(8/\sqrt{65})\approx7.13^\circ$ each. The full angle between $\mathbf{u}$ and $\mathbf{v}$ has cosine $\tfrac{15+48}{5\cdot13}=\tfrac{63}{65}$, about $14.25^\circ$, twice $7.13^\circ$ as expected.
>
> (c) Add the two expansions from Section 1.7: $(|\mathbf{u}|^2+2\,\mathbf{u}\cdot\mathbf{v}+|\mathbf{v}|^2)+(|\mathbf{u}|^2-2\,\mathbf{u}\cdot\mathbf{v}+|\mathbf{v}|^2)=2|\mathbf{u}|^2+2|\mathbf{v}|^2$. Check: $\mathbf{u}+\mathbf{v}=\langle8,16\rangle$ has squared length $320$; $\mathbf{u}-\mathbf{v}=\langle-2,-8\rangle$ has squared length $68$; the sum is $388$. And $2\cdot25+2\cdot169=388$.

> **Solution 1.16**
>
> The sideways forces must cancel: $15000\sin30^\circ=F\sin50^\circ$, so $F=\dfrac{7500}{\sin50^\circ}\approx9790.55$ N. The total force along the axis is $15000\cos30^\circ+F\cos50^\circ\approx12990.38+6293.25\approx19283.63$ N.
>
> Sanity check: the second tug pulls at the larger angle to the axis, so each newton it applies has a bigger sideways part ($\sin50^\circ>\sin30^\circ$), and fewer newtons are needed to cancel the $15000\sin30^\circ=7500$ N sideways pull of the first tug. Indeed $9790<15000$.

> **Solution 1.17**
>
> (a) Straight across means the ground velocity has no component along the river: $3-5\sin\theta=0$, so $\sin\theta=\tfrac35$ and $\theta=\arcsin0.6\approx36.87^\circ$ upstream from the perpendicular. The crossing speed is $5\cos\theta=5\cdot\tfrac45=4$ mph (since $\cos\theta=\sqrt{1-0.36}=0.8$). Time $=2/4=0.5$ hours.
>
> (b) Heading straight across, the crossing speed is 5 mph, so the time is $2/5=0.4$ hours, and during that time the river carries the boat $3\cdot0.4=1.2$ miles downstream. Faster across, but it lands 1.2 miles off target.

> **Solution 1.18**
>
> (a) $x$-component $=\cos45^\circ\cos60^\circ\cos105^\circ\approx0.70711\cdot0.5\cdot(-0.25882)\approx-0.0915$. Into the wind, since $105^\circ>90^\circ$.
>
> (b) For $\alpha=\beta=40^\circ$ the sum is $80^\circ<90^\circ$ and the component is $\cos^240^\circ\cos80^\circ\approx0.5868\cdot0.17365\approx0.1019>0$: pushed *with* the wind.
>
> (c) If $\alpha+\beta=90^\circ$ then $\cos(\alpha+\beta)=0$, so the component $\cos\alpha\cos\beta\cos(\alpha+\beta)$ is $0$. This is the boundary between the two behaviours.
>
> (d) $\mathbf{F}\cdot\mathbf{d}=10\cdot4+(-5)\cdot3=40-15=25$ joules. The negative part of the force's $y$-component works against the motion in $y$, and the dot product accounts for that automatically.

> **Solution 1.19**
>
> (a) Let $P$ and $Q$ be two points of the plane $ax+by+cz=d$. Subtracting the two equations gives $a(q_1-p_1)+b(q_2-p_2)+c(q_3-p_3)=0$, that is $\langle a,b,c\rangle\cdot\overrightarrow{PQ}=0$. So $\langle a,b,c\rangle$ is perpendicular to every vector lying in the plane, which is the meaning of a normal.
>
> (b) $\mathbf{n}_1\cdot\mathbf{n}_2=3+0+8=11$, $|\mathbf{n}_1|=\sqrt{1+4+4}=3$, $|\mathbf{n}_2|=5$. So $\cos\theta=\tfrac{11}{15}$ and $\theta=\arccos\tfrac{11}{15}\approx42.83^\circ$. (The angle between two planes is taken as the smaller of the angle between the normals and its supplement, so we use the absolute value of the dot product; here it is positive anyway.)
>
> (c) Body diagonal $\langle1,1,1\rangle$ and edge $\langle1,0,0\rangle$: $\cos\theta=\tfrac1{\sqrt3}$, $\theta\approx54.74^\circ$. Body diagonal and face diagonal $\langle1,1,0\rangle$: $\cos\theta=\tfrac{2}{\sqrt3\sqrt2}=\tfrac{\sqrt6}3\approx0.8165$, $\theta\approx35.26^\circ$. Check: the face diagonal is the projection of the body diagonal onto the face plane, and $54.74^\circ+35.26^\circ=90^\circ$ as it must be, since the edge $\langle0,0,1\rangle$ is perpendicular to that face and the diagonal makes the angle $\arccos(1/\sqrt3)$ with it.

> **Solution 1.20**
>
> Take $A$ as the origin and let $\mathbf{b}=\overrightarrow{AB}$, $\mathbf{d}=\overrightarrow{AD}$. These are not parallel, so if $x\mathbf{b}+y\mathbf{d}=x'\mathbf{b}+y'\mathbf{d}$ then $x=x'$ and $y=y'$. (Otherwise $(x-x')\mathbf{b}=(y'-y)\mathbf{d}$ with $x\neq x'$ would make $\mathbf{b}$ a multiple of $\mathbf{d}$; and if $x=x'$ then $(y'-y)\mathbf{d}=\mathbf{0}$ forces $y=y'$ since $\mathbf{d}\neq\mathbf{0}$.) Then $C=\mathbf{b}+\mathbf{d}$ and the midpoint of $BC$ is $M=\mathbf{b}+\tfrac12\mathbf{d}$. Points of line $AM$ are $s\mathbf{b}+\tfrac s2\mathbf{d}$; points of line $BD$ are $\mathbf{b}+t(\mathbf{d}-\mathbf{b})=(1-t)\mathbf{b}+t\mathbf{d}$.
>
> At an intersection, comparing coefficients gives $s=1-t$ and $\tfrac s2=t$. So $s=2t$ and $2t=1-t$, hence $t=\tfrac13$ and $s=\tfrac23$. The intersection is at $t=\tfrac13$ along $BD$, one third of the way from $B$ to $D$. It is also two thirds of the way from $A$ to $M$ (the parameter $s=\tfrac23$). That is no accident: the diagonals bisect each other, so $AM$ and the half-diagonal from $B$ to the centre are two medians of triangle $ABC$, and they meet at its centroid (Section 1.4).

## 1.12 Summary

A vector has a magnitude and a direction. Drawn as an arrow it is a displacement; written with components it is a list of numbers, and the two views are bridged by the unit vectors $\mathbf{i},\mathbf{j},\mathbf{k}$. Addition and scaling are done component by component, length comes from the Pythagorean theorem, and a unit vector is a vector divided by its own length. Vectors let us prove geometric facts, such as the centroid and parallelogram theorems, with no coordinates at all.

The dot product multiplies two vectors into a scalar. Its algebraic form $a_1b_1+a_2b_2+a_3b_3$ is easy to compute, its geometric form $|\mathbf{A}||\mathbf{B}|\cos\theta$ has meaning, and the law of cosines proves that they agree. Everything about angle and length follows.

- $\mathbf{A}\cdot\mathbf{A}=|\mathbf{A}|^2$; length is the square root of the dot product with itself.
- $\cos\theta=\dfrac{\mathbf{A}\cdot\mathbf{B}}{|\mathbf{A}||\mathbf{B}|}$ for nonzero vectors; the sign of $\mathbf{A}\cdot\mathbf{B}$ tells acute, right or obtuse.
- $\mathbf{A}\perp\mathbf{B}\iff\mathbf{A}\cdot\mathbf{B}=0$.
- The component of $\mathbf{A}$ along $\hat{\mathbf{u}}$ is the scalar $\mathbf{A}\cdot\hat{\mathbf{u}}$; the projection is the vector $(\mathbf{A}\cdot\hat{\mathbf{u}})\hat{\mathbf{u}}$; for a general $\mathbf{B}$, divide by $|\mathbf{B}|$ for the component and by $|\mathbf{B}|^2$ for the projection formula.
- Every vector splits into a part along $\mathbf{B}$ and a part perpendicular to it, and the squared lengths add.
- Expanding dot products gives the law of cosines, the polarization identity, the Cauchy–Schwarz and triangle inequalities, and the bisector formula.
- Edge cases: the zero vector has no direction and no angle; cancellation fails ($\mathbf{A}\cdot\mathbf{B}=\mathbf{A}\cdot\mathbf{C}$ does not give $\mathbf{B}=\mathbf{C}$); dot products are only defined between two vectors.

The next chapter introduces determinants and the cross product, the other way of multiplying vectors, and uses them to write the equations of planes. The dot product of this chapter will reappear there: a plane is described by one normal vector, and the orthogonality test is how normals are checked.

## Sources

Course: MIT OpenCourseWare 18.02SC Multivariable Calculus, Fall 2010 (https://ocw.mit.edu/courses/18-02sc-multivariable-calculus-fall-2010/). Materials used for this chapter:

- Lecture 1 and Lecture 2 video transcripts of 18.02 Fall 2007 (Denis Auroux): the definition of the dot product, its geometric formula via the law of cosines, angles from dot products, components along a direction, the pendulum picture.
- 18.02SC Notes: Vectors; Notes: Dot Product; Notes: Components and Projection (Jeremy Orloff).
- 18.02SC Worked Examples: Vector Lengths; Vector addition; Proofs Using Vectors; Uses of the dot product; Force is a vector.
- 18.02SC Recitations 1 (coordinate-free proofs: centroid of a triangle), 2 (dot products and angles) and 3 (vector components), transcripts and videos.
- Problems and solutions: Vector problems; Dot product problems; Uses of the Dot Product; Vector Components.
- 18.02SC Supplementary Problems on Vectors and Matrices (problems 1A-5, 1A-7, 1A-8, 1B-6 to 1B-15) and Problem Set 1 with solutions (dihedral angle, polarization identity, tacking), Problem Set 4 solutions (the best tacking angle by calculus).
- OCW course pages: Session 1 (Vectors), Session 2 (Dot Products), Session 3 (Uses of the Dot Product: Lengths and Angles), Session 4 (Vector Components).

Exercises 7, 8, 11, 13, 14, 15, 16, 17 and 18 are adapted from the course problems named in their statements; numbers and all solutions are the author's. The elementary proof that one eighth is the best tacking fraction, the parallelogram law, the outward-normal check for the dihedral angle and Exercise 20 are author-created additions. The work-done formula in Exercise 18(d) is supplementary and goes beyond the material of this chapter.
