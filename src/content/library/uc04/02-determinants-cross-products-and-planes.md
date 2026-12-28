## 2.1 How big is a parallelogram, and where is the flat sheet?

A surveyor walks the boundary of a triangular field and records the corners as coordinates. A graphics card has to decide how much of a triangle a light shines on. A structural engineer is given three bolts on a steel panel and has to say which direction the panel faces. All three questions ask for the same two things: a *size* (an area, or a volume) and a *direction* (which way a flat surface faces), and all three must be answered from nothing but coordinates.

Chapter 1 gave us the dot product. It measures lengths and angles through the cosine, and it can test whether two directions are perpendicular. But an area is "base times height", and the height of a parallelogram with edges $\mathbf{A}$ and $\mathbf{B}$ is $|\mathbf{B}|\sin\theta$, a *sine*, not a cosine. You could find $\cos\theta$ from the dot product, then $\sin\theta=\sqrt{1-\cos^2\theta}$, then multiply. That works, but it is clumsy, it hides the sign of $\sin\theta$, and it does not generalise to boxes in space.

This chapter replaces that detour with three connected tools from Sessions 5 to 8 of 18.02SC (taught in the Fall 2007 lectures 2 and 3):

- the **determinant**, a single number computed from the coordinates of two or three vectors that equals (up to sign) the area of the parallelogram or the volume of the box they span;
- the **cross product**, a vector that is perpendicular to two given vectors and whose length is the area of the parallelogram they span;
- the **equation of a plane**, which is the dot product of Chapter 1 used as a test for "is this point in the sheet?", with the cross product supplying the normal direction.

Each tool is built from the previous one, so we meet them in this order. Throughout, vectors are written $\mathbf{A}=\langle a_1,a_2,a_3\rangle$ as in Chapter 1, and $\mathbf{i}=\langle1,0,0\rangle$, $\mathbf{j}=\langle0,1,0\rangle$, $\mathbf{k}=\langle0,0,1\rangle$ are the unit vectors along the axes.

## 2.2 The 2 by 2 determinant and area

### The problem

Take two plane vectors $\mathbf{A}=\langle a_1,a_2\rangle$ and $\mathbf{B}=\langle b_1,b_2\rangle$ drawn from the same point. They span a **parallelogram**: the four-sided figure with edges $\mathbf{A}$ and $\mathbf{B}$ and opposite corner $\mathbf{A}+\mathbf{B}$. We want its area as a formula in $a_1,a_2,b_1,b_2$ with no square roots and no angles.

### Intuition: a sine hiding inside a dot product

Take $\mathbf{A}$ as the base. Its length is $|\mathbf{A}|$. If $\theta$ is the angle from $\mathbf{A}$ to $\mathbf{B}$, the height of the parallelogram is the distance of the tip of $\mathbf{B}$ from the line through $\mathbf{A}$, which is $|\mathbf{B}|\,|\sin\theta|$. So

$$
\text{area}=|\mathbf{A}|\,|\mathbf{B}|\,|\sin\theta| .
$$

We know how to compute cosines of angles with a dot product, and we know a way to turn a sine into a cosine: *rotate one of the vectors by a quarter turn*. A right angle is exactly the amount by which sine and cosine are shifted relative to each other ($\cos(\theta-\tfrac{\pi}{2})=\sin\theta$). In the lecture, Prof. Auroux makes this move by rotating $\mathbf{A}$ by $90^\circ$ and taking a dot product with $\mathbf{B}$. We now carry it out in full.

### Definition and derivation

Let $\mathbf{A}'$ be $\mathbf{A}$ rotated by $90^\circ$ **counterclockwise**. Section 1.6 rotated clockwise and obtained $\langle a_2,-a_1\rangle$; the opposite rotation negates it:

$$
\mathbf{A}'=\langle -a_2,\ a_1\rangle .
$$

To see that this is right, check two things: $\mathbf{A}\cdot\mathbf{A}'=-a_1a_2+a_2a_1=0$, so $\mathbf{A}'$ is perpendicular to $\mathbf{A}$; and $\mathbf{A}=\langle1,0\rangle$ goes to $\langle0,1\rangle$, which is $\mathbf{i}\mapsto\mathbf{j}$, a counterclockwise quarter turn. The two vectors have the same length, $|\mathbf{A}'|=\sqrt{a_2^2+a_1^2}=|\mathbf{A}|$.

Now write both vectors in polar form. (If either vector is $\mathbf{0}$ the parallelogram is flat and $a_1b_2-a_2b_1=0$, so assume both are non-zero.) If $\mathbf{A}$ makes angle $\alpha$ with the positive $x$-axis and $\mathbf{B}$ makes angle $\beta$, then

$$
\mathbf{A}=|\mathbf{A}|\langle\cos\alpha,\sin\alpha\rangle,\qquad
\mathbf{A}'=|\mathbf{A}|\langle-\sin\alpha,\cos\alpha\rangle,\qquad
\mathbf{B}=|\mathbf{B}|\langle\cos\beta,\sin\beta\rangle .
$$

The dot product is

$$
\mathbf{A}'\cdot\mathbf{B}=|\mathbf{A}||\mathbf{B}|\big(-\sin\alpha\cos\beta+\cos\alpha\sin\beta\big)=|\mathbf{A}||\mathbf{B}|\sin(\beta-\alpha),
$$

by the subtraction formula for sine. The number $\theta=\beta-\alpha$, after adding or subtracting $2\pi$ if necessary so that it lies between $-\pi$ and $\pi$ (this does not change its sine), is the **signed angle from $\mathbf{A}$ to $\mathbf{B}$**: positive when you turn counterclockwise to get from $\mathbf{A}$ to $\mathbf{B}$, negative when you turn clockwise. On the other hand, computing the dot product with components gives

$$
\mathbf{A}'\cdot\mathbf{B}=(-a_2)b_1+a_1b_2=a_1b_2-a_2b_1 .
$$

Putting the two computations side by side is the whole proof. The picture below shows the construction: $\mathbf{A}$, its rotated copy $\mathbf{A}'$, the vector $\mathbf{B}$, and the parallelogram.

<!-- visual:f2-1 -->

In the figure, notice that $\mathbf{A}'\cdot\mathbf{B}$ is "$|\mathbf{A}'|$ times the component of $\mathbf{B}$ along $\mathbf{A}'$", and that component is the height of the parallelogram above the base $\mathbf{A}$, with a sign (positive when $\mathbf{B}$ is on the same side of $\mathbf{A}$ as $\mathbf{A}'$). So the dot product with $\mathbf{A}'$ is the base-times-height computation, done by a dot product.

> **Definition (2 by 2 determinant)**
>
> For plane vectors $\mathbf{A}=\langle a_1,a_2\rangle$ and $\mathbf{B}=\langle b_1,b_2\rangle$, the **determinant** is the number
>
> $\det(\mathbf{A},\mathbf{B})=\begin{vmatrix} a_1 & a_2\\ b_1 & b_2\end{vmatrix}=a_1b_2-a_2b_1 .$
>
> It equals $|\mathbf{A}||\mathbf{B}|\sin\theta$, where $\theta$ is the signed angle from $\mathbf{A}$ to $\mathbf{B}$. Consequently the area of the parallelogram with edges $\mathbf{A}$ and $\mathbf{B}$ is $|\det(\mathbf{A},\mathbf{B})|$, and the area of the triangle with those two edges is $\tfrac12|\det(\mathbf{A},\mathbf{B})|$.

**Notation.** The vertical bars are the determinant symbol; they are not an absolute value, and the determinant of a table of numbers can be negative. The vectors are written as the *rows* of the table. The rule to remember is the "diagonal rule": the product down the main diagonal ($a_1b_2$) minus the product down the other diagonal ($a_2b_1$). Mattuck's notes say it well: do not memorise a formula, learn the pattern.

A triangle is half a parallelogram because the diagonal from the tip of $\mathbf{A}$ to the tip of $\mathbf{B}$ cuts the parallelogram into two congruent triangles. The formula $\tfrac12|\mathbf{A}||\mathbf{B}||\sin\theta|$ is also the familiar "half base times height".

### The sign is information

The course is careful about this point: the determinant has no reason to be positive. If $\theta$ is between $0$ and $\pi$ then $\sin\theta>0$ and $\det>0$: $\mathbf{B}$ lies counterclockwise from $\mathbf{A}$ (to its left, when you look along $\mathbf{A}$). If you swap the two vectors, the angle changes sign, so $\det(\mathbf{B},\mathbf{A})=-\det(\mathbf{A},\mathbf{B})$. The area, which is the absolute value, does not change. The sign records the **orientation** of the ordered pair $(\mathbf{A},\mathbf{B})$: counterclockwise is positive, clockwise is negative. This is not a nuisance to be ignored. In Section 2.6 it becomes the difference between a right-handed and a left-handed box.

> **Worked example 2.1: a parallelogram, a triangle and a swap**
>
> Let $\mathbf{A}=\langle4,1\rangle$ and $\mathbf{B}=\langle1,3\rangle$.
>
> The determinant is $\det(\mathbf{A},\mathbf{B})=4\cdot3-1\cdot1=12-1=11$. The parallelogram has area $11$. It is positive, so $\mathbf{B}$ is counterclockwise from $\mathbf{A}$: indeed $\mathbf{A}$ points at about $14.0^\circ$ above the $x$-axis and $\mathbf{B}$ at about $71.6^\circ$, so $\theta\approx57.5^\circ$.
>
> Cross-check with the sine formula: $|\mathbf{A}||\mathbf{B}|\sin\theta=\sqrt{17}\sqrt{10}\sin(57.53^\circ)\approx13.038\cdot0.8437\approx11.0$. The two methods agree.
>
> Swapping the vectors gives $\det(\mathbf{B},\mathbf{A})=1\cdot1-3\cdot4=-11$. Same area, opposite orientation.
>
> Now the triangle with vertices $P=(1,2)$, $Q=(5,3)$, $R=(2,5)$. Two edges from $P$ are $\overrightarrow{PQ}=\langle4,1\rangle$ and $\overrightarrow{PR}=\langle1,3\rangle$, the very same vectors, so the area is $\tfrac12\cdot11=5.5$. Choosing a different corner as the base point gives the same answer: from $Q$, the edges are $\overrightarrow{QR}=\langle-3,2\rangle$ and $\overrightarrow{QP}=\langle-4,-1\rangle$, and $\det=(-3)(-1)-(2)(-4)=3+8=11$.

The last line of the example is worth pausing on. To get the area of a triangle you never need the origin: subtract coordinates to get two edge vectors from any one corner, and take half the absolute value of their determinant.

### Properties you can see in the picture

Four facts about determinants are listed in Mattuck's notes (D-1 to D-4). For $2\times2$ determinants all four follow directly from the formula $a_1b_2-a_2b_1$, and each has a geometric meaning.

1. **Swapping two rows changes the sign.** $\det(\mathbf{B},\mathbf{A})=b_1a_2-b_2a_1=-(a_1b_2-a_2b_1)$. Geometrically, the orientation reverses.
2. **If two rows are equal, or one row is all zeros, the determinant is zero.** Equal rows give $a_1a_2-a_2a_1=0$. A flat parallelogram, with both edges on the same line, has zero area.
3. **Multiplying one row by $c$ multiplies the determinant by $c$.** $\det(c\mathbf{A},\mathbf{B})=ca_1b_2-ca_2b_1=c\det(\mathbf{A},\mathbf{B})$. Stretching one edge by the factor $c$ stretches the area by $|c|$, and a negative $c$ also flips the orientation.
4. **Adding a multiple of one row to the other changes nothing.** $\det(\mathbf{A},\mathbf{B}+t\mathbf{A})=a_1(b_2+ta_2)-a_2(b_1+ta_1)=a_1b_2-a_2b_1+t(a_1a_2-a_2a_1)=\det(\mathbf{A},\mathbf{B})$.

Fact 4 is a shear. Keep $\mathbf{A}$ fixed and slide the tip of $\mathbf{B}$ along a line parallel to $\mathbf{A}$. The base $|\mathbf{A}|$ is the same, and the height (the distance from the tip to the line through $\mathbf{A}$) is the same, so the area cannot change. This is Cavalieri's idea of a deck of cards pushed sideways.

<!-- visual:f2-2 -->

In the figure, $\mathbf{A}=\langle4,1\rangle$ stays fixed while $\mathbf{B}_t=\langle1,3\rangle+t\langle4,1\rangle$ moves. Notice that the shaded parallelograms all lean differently and all have the same height measured from the line through $\mathbf{A}$. For $t=2$ the second edge is $\langle9,5\rangle$ and $4\cdot5-1\cdot9=11$ again.

Facts 2 and 3 lead to the most useful consequence for the whole chapter: **$\det(\mathbf{A},\mathbf{B})=0$ exactly when the two vectors lie on one line through the origin** (when they are parallel, or one is zero). One direction is immediate: if $\mathbf{B}=c\mathbf{A}$, then by fact 3 (applied to the second row) and fact 2, $\det(\mathbf{A},c\mathbf{A})=c\det(\mathbf{A},\mathbf{A})=0$. The converse, that a zero determinant forces the vectors onto one line, needs a short argument, which Exercise 4 gives. For example, $\det(\langle4,1\rangle,\langle8,2\rangle)=8-8=0$, because the second vector is twice the first.

### Beyond the course: the surveyor's formula

The opening problem of this chapter was a field described by its corners. The triangle formula extends to any polygon whose edges do not cross one another (a *simple* polygon; for a self-crossing figure such as a bow tie the sum below is not its area). List the corners $P_1,\dots,P_n$ in counterclockwise order and write each corner as a vector from the origin. Cut the polygon into triangles by joining the origin to every corner: each edge $P_iP_{i+1}$ makes a triangle with the origin whose signed area is $\tfrac12\det(P_i,P_{i+1})$. Triangles on the "far side" of an edge, as seen from the origin, come with a negative sign and exactly cancel the parts that stick out of the polygon, so

$$
\text{area}=\tfrac12\Big(\det(P_1,P_2)+\det(P_2,P_3)+\dots+\det(P_n,P_1)\Big).
$$

For the pentagon $(0,0),(5,0),(6,3),(3,5),(-1,2)$ the five determinants are $0$, $5\cdot3-0\cdot6=15$, $6\cdot5-3\cdot3=21$, $3\cdot2-5\cdot(-1)=11$ and $0$, so the area is $\tfrac12\cdot47=23.5$. If you list the corners clockwise, the result has the opposite sign, which is another appearance of orientation. This is the formula that surveying software uses, and it is worth checking once by hand on a shape you can also cut into triangles; Exercise 3 is one such shape (apply the formula to it and you get $9.5$ again). We state it without a complete proof of the cancellation claim.

### Experiment

Try the numbers in this interactive. Drag the tips of $\mathbf{A}$ and $\mathbf{B}$, watch the sign flip when $\mathbf{B}$ crosses the line through $\mathbf{A}$, and watch the area go to zero when the two vectors line up.

<!-- visual:i2-1 -->

### Assumptions and limits

The determinant formula measures the area of the parallelogram in the plane where the coordinates live. In space, two vectors $\langle a_1,a_2,a_3\rangle$ and $\langle b_1,b_2,b_3\rangle$ do not make a $2\times2$ table; the cross product of Section 2.4 takes over. The factor $\tfrac12$ is for triangles only. And the area formula needs no angle information at all: the whole point is that the angle has been absorbed into the determinant.

## 2.3 The 3 by 3 determinant

### The problem

Three vectors in space span a slanted box, a **parallelepiped**. Its volume must be a number computed from nine coordinates, and by analogy with the plane it should be a determinant of a table with three rows. The lecture states the definition first and justifies the volume statement only after the cross product has been introduced. We follow the same order: the definition here, the volume theorem in Section 2.6.

### Definition: expansion along the first row

For three vectors $\mathbf{A}=\langle a_1,a_2,a_3\rangle$, $\mathbf{B}=\langle b_1,b_2,b_3\rangle$ and $\mathbf{C}=\langle c_1,c_2,c_3\rangle$ the $3\times3$ determinant is built from three $2\times2$ determinants:

$$
\det(\mathbf{A},\mathbf{B},\mathbf{C})=\begin{vmatrix} a_1 & a_2 & a_3\\ b_1 & b_2 & b_3\\ c_1 & c_2 & c_3\end{vmatrix}
= a_1\begin{vmatrix} b_2 & b_3\\ c_2 & c_3\end{vmatrix}
- a_2\begin{vmatrix} b_1 & b_3\\ c_1 & c_3\end{vmatrix}
+ a_3\begin{vmatrix} b_1 & b_2\\ c_1 & c_2\end{vmatrix}.
$$

**How to read it.** Take each entry of the first row in turn. Cross out the row and the column that contain it. What is left is a $2\times2$ table, whose determinant multiplies the entry. The signs alternate $+,-,+$. In the lecture's words, it looks a little weird but it is a formula you should learn, because it is really useful.

### Minors, cofactors and the checkerboard

We need names, because we will expand along other rows and columns too. Write $a_{ij}$ for the entry in row $i$ and column $j$ of a $3\times3$ table. Mattuck's notes call the determinant left after deleting row $i$ and column $j$ the **minor** (we write $M_{ij}$) and the minor together with the correct sign the **cofactor** (we write $C_{ij}$):

$$
C_{ij}=(-1)^{i+j}M_{ij}.
$$

The sign $(-1)^{i+j}$ follows a checkerboard that starts with $+$ in the top left corner:

$$
\begin{bmatrix}+&-&+\\-&+&-\\+&-&+\end{bmatrix}.
$$

> **Key idea: Laplace expansion**
>
> The determinant can be computed by choosing *any one row or column*, multiplying each entry by its cofactor, and adding. For row $i$: $\ \det=a_{i1}C_{i1}+a_{i2}C_{i2}+a_{i3}C_{i3}$. For column $j$: $\ \det=a_{1j}C_{1j}+a_{2j}C_{2j}+a_{3j}C_{3j}$.

The definition above is the expansion along row 1. That every other row and column gives the same number is stated in the course's notes (Determinants 1). We confirm it in the next example and prove it below, by showing that every one of the six expansions produces the same six-term formula. The practical rule is: **expand along the row or column with the most zeros**, because a zero entry kills its whole term.

<!-- visual:f2-3 -->

The figure highlights, for the matrix of the next example, the entry $a_{22}=3$, the row and column that are crossed out, the surviving $2\times2$ minor, and the checkerboard sign. Notice that the sign belongs to the *position*, not to the number sitting there.

> **Worked example 2.2: two expansions and the six-term formula**
>
> Let the rows be $\mathbf{A}=\langle2,0,1\rangle$, $\mathbf{B}=\langle1,3,-2\rangle$, $\mathbf{C}=\langle4,1,5\rangle$.
>
> **Row 1.** $\begin{vmatrix}2&0&1\\1&3&-2\\4&1&5\end{vmatrix}=2\begin{vmatrix}3&-2\\1&5\end{vmatrix}-0\begin{vmatrix}1&-2\\4&5\end{vmatrix}+1\begin{vmatrix}1&3\\4&1\end{vmatrix}=2(15+2)-0+(1-12)=34-11=23.$
>
> **Column 2** (entries $0,3,1$; signs $-,+,-$). $-0\begin{vmatrix}1&-2\\4&5\end{vmatrix}+3\begin{vmatrix}2&1\\4&5\end{vmatrix}-1\begin{vmatrix}2&1\\1&-2\end{vmatrix}=0+3(10-4)-(-4-1)=18+5=23.$
>
> Both expansions give $23$.

### Why every expansion agrees: the six-term formula

Expanding the first-row definition completely (this is Example 1.4 of Mattuck's notes), for a table with entries $a,b,c;\ d,e,f;\ g,h,i$:

$$
\begin{aligned}
\begin{vmatrix}a&b&c\\d&e&f\\g&h&i\end{vmatrix}
&=a(ei-fh)-b(di-fg)+c(dh-eg)\\
&=aei+bfg+cdh-ceg-afh-bdi .
\end{aligned}
$$

Each of the six terms takes exactly one entry from every row and one from every column. Three have a plus sign and three a minus. You can read the signs off by the diagonal pattern: the plus terms run along the main diagonal and its two wrap-around parallels, the minus terms along the antidiagonal and its wrap-around parallels.

Now expand along row 2 instead. Its entries $d,e,f$ have checkerboard signs $-,+,-$:

$$
-d(bi-ch)+e(ai-cg)-f(ah-bg)=-bdi+cdh+aei-ceg-afh+bfg .
$$

These are exactly the same six terms with the same signs. The same bookkeeping for row 3, $g(bf-ce)-h(af-cd)+i(ae-bd)$, and for each of the three columns (column 1, for instance, is $a(ei-fh)-d(bi-ch)+g(bf-ce)$) again gives the same six signed terms, as the Mattuck notes remark. So all six Laplace expansions equal the six-term formula, and therefore equal each other. That is the proof that the Key idea is correct for $3\times3$ determinants.

For Worked example 2.2 the six-term formula gives $aei+bfg+cdh=2\cdot3\cdot5+0\cdot(-2)\cdot4+1\cdot1\cdot1=31$ and $ceg+afh+bdi=1\cdot3\cdot4+2\cdot(-2)\cdot1+0\cdot1\cdot5=12-4+0=8$, so $31-8=23$ once more.

> **Warning: the six-term pattern is special to 3 by 3.** The same trick does not work for $4\times4$ determinants, which have 24 terms. For larger tables use cofactor expansion, as in Example 1.5 of the notes.

The six-term form also proves the four properties for $3\times3$ determinants. With the formula in hand, each argument is a few lines:

1. **Swapping two rows reverses the sign.** Swap rows 1 and 2, which sends $a\leftrightarrow d$, $b\leftrightarrow e$, $c\leftrightarrow f$. The term $aei$ becomes $dbi=bdi$, $bfg$ becomes $ecg=ceg$, and $cdh$ becomes $fah=afh$, so the three plus terms become the three products that had minus signs, and the minus terms become the products that had plus signs. Every term changes sign. Swapping any other pair of rows works in the same way.
2. **Two equal rows, or a zero row, give $0$.** If you swap two equal rows the table does not change, yet by property 1 the determinant changes sign. A number equal to its own negative is $0$. A zero row makes every one of the six terms $0$.
3. **Multiplying a row by $c$ multiplies the determinant by $c$**, because each of the six terms contains exactly one entry from that row.
4. **Adding a multiple of one row to another changes nothing.** Each term contains exactly one entry of row 1, so if row 1 is replaced by $\mathbf{A}+t\mathbf{U}$ for any vector $\mathbf{U}$, the determinant splits into two: $\det(\mathbf{A}+t\mathbf{U},\mathbf{B},\mathbf{C})=\det(\mathbf{A},\mathbf{B},\mathbf{C})+t\det(\mathbf{U},\mathbf{B},\mathbf{C})$. Take $\mathbf{U}=\mathbf{B}$: the second determinant has two equal rows and vanishes by property 2. The same argument works for any row.

All four hold for columns as well. Transposing the table, that is, swapping $b\leftrightarrow d$, $c\leftrightarrow g$, $f\leftrightarrow h$, merely permutes the six terms without changing any sign (for instance $bfg$ becomes $dhc=cdh$ and back), so rows and columns have the same properties.

### Using the properties to compute

Property 4 is a calculating tool. It is the same move as elimination in a system of linear equations: subtract multiples of one row from the others to create zeros, then expand along a row or column that is mostly zeros.

> **Worked example 2.3: creating zeros**
>
> Evaluate $\Delta=\begin{vmatrix}1&2&3\\4&5&6\\7&8&10\end{vmatrix}$.
>
> Subtract $4\times$row 1 from row 2 and $7\times$row 1 from row 3. By property 4 the determinant does not change:
>
> $\Delta=\begin{vmatrix}1&2&3\\0&-3&-6\\0&-6&-11\end{vmatrix}.$
>
> Expand along column 1. Only the entry $1$ survives, with sign $+$:
>
> $\Delta=1\cdot\big((-3)(-11)-(-6)(-6)\big)=33-36=-3.$
>
> Check against the six-term formula. The plus terms are $aei=1\cdot5\cdot10=50$, $bfg=2\cdot6\cdot7=84$, $cdh=3\cdot4\cdot8=96$, total $230$. The minus terms are $ceg=3\cdot5\cdot7=105$, $afh=1\cdot6\cdot8=48$, $bdi=2\cdot4\cdot10=80$, total $233$. Then $230-233=-3$. The two methods agree.

The six terms are easy to mis-assign by hand, which is one reason to prefer row operations followed by a cofactor expansion when the numbers are awkward. Whichever route you take, finish with an independent check.

### Larger determinants

The cofactor rule for a $4\times4$ table is the same: pick a row, multiply each entry by its cofactor (now a $3\times3$ determinant with a checkerboard sign $(-1)^{i+j}$), and add. This is an *inductive* definition: a determinant of order $n$ is expressed through determinants of order $n-1$. In this course we only need $2\times2$ and $3\times3$, but the recursion is worth seeing once.

> **Worked example 2.4: a 4 by 4 determinant**
>
> Evaluate $D=\begin{vmatrix}2&0&0&1\\1&3&0&0\\0&1&4&2\\3&0&1&5\end{vmatrix}$ by expanding along row 1. The entries are $2,0,0,1$ in positions $(1,1),\dots,(1,4)$ with signs $+,-,+,-$. Only the first and last survive.
>
> $2\begin{vmatrix}3&0&0\\1&4&2\\0&1&5\end{vmatrix}-1\begin{vmatrix}1&3&0\\0&1&4\\3&0&1\end{vmatrix}.$
>
> The first $3\times3$ determinant is $3(20-2)=54$ (expand along its first row; the zeros kill the other terms). The second is $1(1-0)-3(0-12)+0=37$. So $D=2\cdot54-37=71$.

The course states that $n\times n$ determinants measure hypervolume in $n$-space, but all that we will need is the $2\times2$ and $3\times3$ cases.

## 2.4 The cross product: a vector built from area

### The problem

In the plane, the determinant turned two vectors into one signed number, the area. In space a parallelogram has an area, but it also *faces* somewhere: it lies in a plane, and that plane has a direction. Engineers need both, for example to find the force of a fluid on a flat panel. The **cross product** packs both facts into one vector: its length is the area and its direction is perpendicular to the parallelogram. It is defined only for vectors in three-dimensional space; the lecture says explicitly that it is "specific to three dimensions", and there is no cross product of two plane vectors.

### Definition

> **Definition (cross product)**
>
> For $\mathbf{A}=\langle a_1,a_2,a_3\rangle$ and $\mathbf{B}=\langle b_1,b_2,b_3\rangle$,
>
> $\mathbf{A}\times\mathbf{B}=\langle\,a_2b_3-a_3b_2,\ \ a_3b_1-a_1b_3,\ \ a_1b_2-a_2b_1\,\rangle .$

The result is a **vector** (hence the other name, *vector product*), unlike the dot product, which is a number. The lecture insists that you draw the $\times$ clearly so that it is not mistaken for a dot.

**A way to remember it.** Expand a table whose first row consists of the unit vectors:

$$
\mathbf{A}\times\mathbf{B}=\begin{vmatrix}\mathbf{i}&\mathbf{j}&\mathbf{k}\\a_1&a_2&a_3\\b_1&b_2&b_3\end{vmatrix}
=\mathbf{i}\begin{vmatrix}a_2&a_3\\b_2&b_3\end{vmatrix}-\mathbf{j}\begin{vmatrix}a_1&a_3\\b_1&b_3\end{vmatrix}+\mathbf{k}\begin{vmatrix}a_1&a_2\\b_1&b_2\end{vmatrix}.
$$

Both the lecture and the written notes (Orloff, Cross Product) admit that this is not a true determinant, since its first row holds vectors rather than numbers. It is a mnemonic that gives the right answer: the coefficient of $\mathbf{i}$ is $a_2b_3-a_3b_2$, the coefficient of $\mathbf{j}$ is $-(a_1b_3-a_3b_1)=a_3b_1-a_1b_3$, and the coefficient of $\mathbf{k}$ is $a_1b_2-a_2b_1$. The minus in front of $\mathbf{j}$ is the same checkerboard minus as in Section 2.3. The component formula in the box above is the actual definition.

Notice what one component of the answer does: the $\mathbf{k}$-component uses only the $x$- and $y$-coordinates, so it is the $2\times2$ determinant of the shadows of $\mathbf{A}$ and $\mathbf{B}$ in the $xy$-plane. This is Orloff's remark in disguise: for two vectors lying in the $xy$-plane ($a_3=b_3=0$) the cross product is $\langle0,0,\det(\mathbf{A},\mathbf{B})\rangle$.

> **Worked example 2.5: the unit vectors, and a general product**
>
> **(a)** With $\mathbf{i}=\langle1,0,0\rangle$ and $\mathbf{j}=\langle0,1,0\rangle$: the $\mathbf{i}$-component is $0\cdot0-0\cdot1=0$, the $\mathbf{j}$-component is $0\cdot0-1\cdot0=0$, the $\mathbf{k}$-component is $1\cdot1-0\cdot0=1$. So $\mathbf{i}\times\mathbf{j}=\mathbf{k}$. By the same computation $\mathbf{j}\times\mathbf{k}=\mathbf{i}$ and $\mathbf{k}\times\mathbf{i}=\mathbf{j}$.
>
> **(b)** Let $\mathbf{A}=\langle2,-1,3\rangle$ and $\mathbf{B}=\langle1,4,-2\rangle$. The components are
>
> $a_2b_3-a_3b_2=(-1)(-2)-3\cdot4=2-12=-10$,
>
> $a_3b_1-a_1b_3=3\cdot1-2\cdot(-2)=3+4=7$,
>
> $a_1b_2-a_2b_1=2\cdot4-(-1)\cdot1=8+1=9$.
>
> So $\mathbf{A}\times\mathbf{B}=\langle-10,7,9\rangle$.
>
> **Check.** The product should be perpendicular to both factors: $\mathbf{A}\cdot(\mathbf{A}\times\mathbf{B})=-20-7+27=0$ and $\mathbf{B}\cdot(\mathbf{A}\times\mathbf{B})=-10+28-18=0$. Both vanish.

Always do that check. It costs two dot products and catches nearly every arithmetic slip.

### Algebraic rules

The cross product obeys different rules from ordinary multiplication. The course lists four.

1. **$\mathbf{A}\times\mathbf{A}=\mathbf{0}$.** The parallelogram spanned by a vector and itself is flat.
2. **Anticommutativity: $\mathbf{A}\times\mathbf{B}=-\mathbf{B}\times\mathbf{A}$.** Exchanging $\mathbf{A}$ and $\mathbf{B}$ in the component formula turns $a_2b_3-a_3b_2$ into $b_2a_3-b_3a_2=-(a_2b_3-a_3b_2)$, and likewise for the other two components. Whenever you are tempted to write $\mathbf{A}\times\mathbf{B}=\mathbf{B}\times\mathbf{A}$, put in a minus sign. Rule 1 follows too: $\mathbf{A}\times\mathbf{A}=-\mathbf{A}\times\mathbf{A}$ forces the zero vector.
3. **Distributive law: $\mathbf{A}\times(\mathbf{B}+\mathbf{C})=\mathbf{A}\times\mathbf{B}+\mathbf{A}\times\mathbf{C}$,** and $(c\mathbf{A})\times\mathbf{B}=c(\mathbf{A}\times\mathbf{B})$. Every component of the cross product is *linear* in $\mathbf{B}$: it is a sum of terms, each of which is an entry of $\mathbf{A}$ times exactly one entry of $\mathbf{B}$. Replacing $\mathbf{B}$ by $\mathbf{B}+\mathbf{C}$ therefore splits each term into a $\mathbf{B}$-part plus a $\mathbf{C}$-part, so the formula distributes. The same holds in $\mathbf{A}$, and with anticommutativity this also gives $(\mathbf{A}+\mathbf{B})\times\mathbf{C}=\mathbf{A}\times\mathbf{C}+\mathbf{B}\times\mathbf{C}$. Exercise 9 asks you to write out the check.
4. **It is not associative: $(\mathbf{A}\times\mathbf{B})\times\mathbf{C}\ne\mathbf{A}\times(\mathbf{B}\times\mathbf{C})$ in general.** For example, $(\mathbf{i}\times\mathbf{j})\times\mathbf{j}=\mathbf{k}\times\mathbf{j}=-\mathbf{i}$, but $\mathbf{i}\times(\mathbf{j}\times\mathbf{j})=\mathbf{i}\times\mathbf{0}=\mathbf{0}$. The expression $\mathbf{A}\times\mathbf{B}\times\mathbf{C}$ is therefore meaningless without brackets. (Matrix multiplication, by contrast, is associative, as Lecture 3 stresses and Chapter 3 uses.)

These four rules are enough to multiply without any determinant, provided you know $\mathbf{i}\times\mathbf{j}=\mathbf{k}$, $\mathbf{j}\times\mathbf{k}=\mathbf{i}$, $\mathbf{k}\times\mathbf{i}=\mathbf{j}$ and the reversed versions with minus signs.

> **Worked example 2.6: multiplying out like algebra**
>
> Compute $(3\mathbf{i}-\mathbf{j})\times(\mathbf{i}+4\mathbf{j})$.
>
> Distribute: $3\,\mathbf{i}\times\mathbf{i}+12\,\mathbf{i}\times\mathbf{j}-\mathbf{j}\times\mathbf{i}-4\,\mathbf{j}\times\mathbf{j}$.
>
> Use $\mathbf{i}\times\mathbf{i}=\mathbf{j}\times\mathbf{j}=\mathbf{0}$, $\mathbf{i}\times\mathbf{j}=\mathbf{k}$ and $\mathbf{j}\times\mathbf{i}=-\mathbf{k}$: the sum is $0+12\mathbf{k}+\mathbf{k}-0=13\mathbf{k}$.
>
> Check with the $2\times2$ determinant of the two shadows: $\begin{vmatrix}3&-1\\1&4\end{vmatrix}=12+1=13$. The two methods agree.

### Geometry: length and direction

The algebra above says nothing about *why* anyone should care. The geometric meaning is the reason the cross product exists.

> **Theorem (geometry of the cross product)**
>
> Let $\mathbf{A}$ and $\mathbf{B}$ be non-zero vectors in space and let $\theta\in[0,\pi]$ be the angle between them. (If either vector is $\mathbf{0}$, every component of $\mathbf{A}\times\mathbf{B}$ is $0$, so $\mathbf{A}\times\mathbf{B}=\mathbf{0}$, matching the zero area.) Then
>
> 1. $\mathbf{A}\times\mathbf{B}$ is perpendicular to both $\mathbf{A}$ and $\mathbf{B}$;
> 2. $|\mathbf{A}\times\mathbf{B}|=|\mathbf{A}||\mathbf{B}|\sin\theta$, the area of the parallelogram spanned by $\mathbf{A}$ and $\mathbf{B}$;
> 3. the direction is given by the **right-hand rule**: point the fingers of your right hand along $\mathbf{A}$ and curl them towards $\mathbf{B}$; the thumb points along $\mathbf{A}\times\mathbf{B}$.

**Proof of 1.** Expand the dot product:

$$
\mathbf{A}\cdot(\mathbf{A}\times\mathbf{B})=a_1(a_2b_3-a_3b_2)+a_2(a_3b_1-a_1b_3)+a_3(a_1b_2-a_2b_1).
$$

Multiplying out gives six terms: $a_1a_2b_3-a_1a_3b_2+a_2a_3b_1-a_1a_2b_3+a_1a_3b_2-a_2a_3b_1$. The first and fourth cancel, the second and fifth cancel, the third and sixth cancel. The sum is $0$. The same calculation with the roles of the letters exchanged gives $\mathbf{B}\cdot(\mathbf{A}\times\mathbf{B})=0$. ∎

**Proof of 2.** The course quotes the *Lagrange identity* and says that it is checked by expanding both sides in components:

$$
|\mathbf{A}\times\mathbf{B}|^2=|\mathbf{A}|^2|\mathbf{B}|^2-(\mathbf{A}\cdot\mathbf{B})^2 .
$$

We do that expansion. The left side is the sum of the squares of the three components:

$$
|\mathbf{A}\times\mathbf{B}|^2=(a_2b_3-a_3b_2)^2+(a_3b_1-a_1b_3)^2+(a_1b_2-a_2b_1)^2 .
$$

Squaring each bracket gives six "square" terms and three "cross" terms:

$$
=a_2^2b_3^2+a_3^2b_2^2+a_3^2b_1^2+a_1^2b_3^2+a_1^2b_2^2+a_2^2b_1^2-2\big(a_2a_3b_2b_3+a_1a_3b_1b_3+a_1a_2b_1b_2\big).
$$

For the right side, $|\mathbf{A}|^2|\mathbf{B}|^2=(a_1^2+a_2^2+a_3^2)(b_1^2+b_2^2+b_3^2)$ has nine terms, three of the form $a_i^2b_i^2$ and the six mixed terms $a_i^2b_j^2$ with $i\ne j$. And $(\mathbf{A}\cdot\mathbf{B})^2=(a_1b_1+a_2b_2+a_3b_3)^2$ has the three terms $a_i^2b_i^2$ plus $2(a_1b_1a_2b_2+a_1b_1a_3b_3+a_2b_2a_3b_3)$. Subtracting, the three $a_i^2b_i^2$ terms cancel and what remains is exactly the six mixed terms minus $2(a_1a_2b_1b_2+a_1a_3b_1b_3+a_2a_3b_2b_3)$, which is the left side. Now use $\mathbf{A}\cdot\mathbf{B}=|\mathbf{A}||\mathbf{B}|\cos\theta$ from Chapter 1:

$$
|\mathbf{A}\times\mathbf{B}|^2=|\mathbf{A}|^2|\mathbf{B}|^2(1-\cos^2\theta)=\big(|\mathbf{A}||\mathbf{B}|\sin\theta\big)^2 .
$$

Because $0\le\theta\le\pi$ we have $\sin\theta\ge0$, so taking square roots gives $|\mathbf{A}\times\mathbf{B}|=|\mathbf{A}||\mathbf{B}|\sin\theta$. ∎

Numerical sanity check with Worked example 2.5: $|\mathbf{A}|^2=4+1+9=14$, $|\mathbf{B}|^2=1+16+4=21$, $\mathbf{A}\cdot\mathbf{B}=2-4-6=-8$. The identity gives $14\cdot21-64=294-64=230$, and directly $|\langle-10,7,9\rangle|^2=100+49+81=230$.

**On part 3.** The right-hand rule decides between the two directions perpendicular to the plane, "up" and "down". It is a convention about the coordinate axes: we always draw $x,y,z$ so that $\mathbf{i}\times\mathbf{j}=\mathbf{k}$ points along your right thumb when your fingers curl from the $x$-axis to the $y$-axis. The component formula and the rule agree in the following check that we *can* make here: for two vectors in the $xy$-plane the cross product is $\langle0,0,\det(\mathbf{A},\mathbf{B})\rangle$ (shown above), and by Section 2.2 the determinant is positive exactly when $\mathbf{B}$ is counterclockwise from $\mathbf{A}$. Seen from above, fingers curling counterclockwise from $\mathbf{A}$ to $\mathbf{B}$ send the thumb up, along $+\mathbf{k}$. That the rule keeps holding when the pair is rotated to any position in space is a fact the course states without proof, and we accept it. If you use your left hand by mistake you will get the opposite vector, a common error that the lecture jokes about.

<!-- visual:f2-4 -->

In the figure, $\mathbf{A}=\langle2,1,0\rangle$ and $\mathbf{B}=\langle0,1,3\rangle$. Their cross product is $\langle3,-6,2\rangle$, of length $\sqrt{9+36+4}=7$. Notice that the arrow is perpendicular to the shaded parallelogram, and that the number $7$ is the parallelogram's area. As an independent check, $|\mathbf{A}||\mathbf{B}|\sin\theta$ with $\cos\theta=\mathbf{A}\cdot\mathbf{B}/(|\mathbf{A}||\mathbf{B}|)=1/\sqrt{50}$ gives $\sqrt{50}\cdot\sqrt{49/50}=7$.

### Dot product and cross product side by side

| | Dot product $\mathbf{A}\cdot\mathbf{B}$ | Cross product $\mathbf{A}\times\mathbf{B}$ |
|---|---|---|
| Output | a number | a vector |
| Value or length | value $\lvert\mathbf{A}\rvert\lvert\mathbf{B}\rvert\cos\theta$ (can be negative) | length $\lvert\mathbf{A}\rvert\lvert\mathbf{B}\rvert\sin\theta$ |
| Swap the factors | unchanged | changes sign |
| Zero when | the vectors are perpendicular (or one is $\mathbf{0}$) | the vectors are parallel (or one is $\mathbf{0}$) |
| Dimension | any | defined in three only |

They answer complementary questions: the dot product measures how much two vectors point the same way, and the cross product how much they point *different* ways.

## 2.5 Uses of the cross product

### Area of a triangle in space

The area of a triangle with vertices $P,Q,R$ is half the area of the parallelogram on $\overrightarrow{PQ}$ and $\overrightarrow{PR}$:

$$
\text{area}=\tfrac12\,\big|\overrightarrow{PQ}\times\overrightarrow{PR}\big| .
$$

This is the three-dimensional version of the $\tfrac12|\det|$ formula of Section 2.2. The course's note is: "don't forget the geometry". A cross product is not only a recipe, it is an area and a direction.

> **Worked example 2.7: a triangle in space**
>
> Find the area of the triangle with vertices $P=(1,0,2)$, $Q=(3,1,5)$, $R=(2,4,3)$, and a vector perpendicular to its plane.
>
> The edges from $P$ are $\overrightarrow{PQ}=\langle2,1,3\rangle$ and $\overrightarrow{PR}=\langle1,4,1\rangle$. The cross product is
>
> $\overrightarrow{PQ}\times\overrightarrow{PR}=\langle1\cdot1-3\cdot4,\ 3\cdot1-2\cdot1,\ 2\cdot4-1\cdot1\rangle=\langle-11,1,7\rangle .$
>
> Its length is $\sqrt{121+1+49}=\sqrt{171}=3\sqrt{19}$. So the triangle's area is $\tfrac12\sqrt{171}=\tfrac{3\sqrt{19}}{2}\approx6.54$.
>
> Perpendicular check: $\langle-11,1,7\rangle\cdot\langle2,1,3\rangle=-22+1+21=0$ and $\langle-11,1,7\rangle\cdot\langle1,4,1\rangle=-11+4+7=0$.
>
> Dividing by the length gives a **unit normal** $\tfrac{1}{3\sqrt{19}}\langle-11,1,7\rangle$. The opposite vector is also a unit normal; swapping the order of the two edges would give it.

> **Worked example 2.8: a parallelogram in space**
>
> Three corners of a parallelogram are $P=(0,1,1)$, $Q=(2,2,0)$ and $S=(1,4,3)$, with $PQ$ and $PS$ as adjacent edges. Find the fourth corner and the area.
>
> The edges are $\overrightarrow{PQ}=\langle2,1,-1\rangle$ and $\overrightarrow{PS}=\langle1,3,2\rangle$. The fourth corner is $P+\overrightarrow{PQ}+\overrightarrow{PS}=(3,5,2)$.
>
> The cross product: $\langle1\cdot2-(-1)\cdot3,\ (-1)\cdot1-2\cdot2,\ 2\cdot3-1\cdot1\rangle=\langle5,-5,5\rangle$. Its length is $\sqrt{75}=5\sqrt3\approx8.66$, which is the area of the parallelogram.
>
> Check: $\langle5,-5,5\rangle\cdot\langle2,1,-1\rangle=10-5-5=0$ and $\langle5,-5,5\rangle\cdot\langle1,3,2\rangle=5-15+10=0$. The vector $\langle1,-1,1\rangle$ is a shorter normal, and the plane through $P$ is $x-y+z=0$ (the value at $P$ is $0-1+1=0$).

### A normal vector to a plane through three points

The vector $\overrightarrow{PQ}\times\overrightarrow{PR}$ is perpendicular to the plane through $P,Q,R$, because it is perpendicular to the two edges $\overrightarrow{PQ}$ and $\overrightarrow{PR}$, which lie in that plane. A vector perpendicular to a plane is called a **normal** to the plane. Section 2.7 uses this to write the equation of the plane. It needs the three points not to lie on one line: if $P,Q,R$ are collinear then the two edge vectors are parallel, the cross product is $\mathbf{0}$, and the answer "area $0$" is correct, since the triangle is flat. Any plane through the points would do, and no single plane is determined.

### More than one right answer

A plane has infinitely many normals: any non-zero scalar multiple of one normal is another. Your answer to a "find a normal" question may differ from a textbook's by a factor, and it may point the opposite way, which is fine as long as it is perpendicular to the plane.

## 2.6 Volumes: the triple product and the 3 by 3 determinant

### The problem

Three vectors $\mathbf{A},\mathbf{B},\mathbf{C}$ drawn from one corner span a **parallelepiped**, a box whose six faces are parallelograms. What is its volume?

### Derivation: base times height

The volume of any such box is (area of base) $\times$ (height).

Take the base to be the parallelogram spanned by $\mathbf{B}$ and $\mathbf{C}$, and assume for now that $\mathbf{B}\times\mathbf{C}\ne\mathbf{0}$ (otherwise $\mathbf{B}$ and $\mathbf{C}$ are parallel, the base is flat, the box has volume $0$, and the formula below also gives $0$). By Section 2.4 its area is $|\mathbf{B}\times\mathbf{C}|$, and the vector $\mathbf{B}\times\mathbf{C}$ is perpendicular to the base. Let $\mathbf{n}=\dfrac{\mathbf{B}\times\mathbf{C}}{|\mathbf{B}\times\mathbf{C}|}$ be the unit vector in that direction. The height of the box is how far $\mathbf{A}$ rises above the base plane, which is the length of the component of $\mathbf{A}$ along $\mathbf{n}$ (Chapter 1): height $=|\mathbf{A}\cdot\mathbf{n}|$. Therefore

$$
\text{volume}=|\mathbf{B}\times\mathbf{C}|\cdot|\mathbf{A}\cdot\mathbf{n}|=\big|\mathbf{A}\cdot(\mathbf{B}\times\mathbf{C})\big| .
$$

The expression $\mathbf{A}\cdot(\mathbf{B}\times\mathbf{C})$ is the **scalar triple product**. The order of operations matters: you must form the cross product first, then dot. Written the other way, $(\mathbf{A}\cdot\mathbf{B})\times\mathbf{C}$, you would be crossing a number with a vector, which does not exist.

<!-- visual:f2-5 -->

In the figure, the base is shaded, $\mathbf{B}\times\mathbf{C}$ stands on it, and the height is the shadow of $\mathbf{A}$ on that normal direction. Notice that moving the top of the box sideways along the plane parallel to the base does not change the height, which is the 3D version of the shear in Section 2.2.

### The triple product is the determinant

Compare the dot product with the first-row expansion of Section 2.3. Dotting $\mathbf{A}$ with $\mathbf{B}\times\mathbf{C}=\langle b_2c_3-b_3c_2,\ b_3c_1-b_1c_3,\ b_1c_2-b_2c_1\rangle$ gives

$$
\mathbf{A}\cdot(\mathbf{B}\times\mathbf{C})=a_1(b_2c_3-b_3c_2)+a_2(b_3c_1-b_1c_3)+a_3(b_1c_2-b_2c_1).
$$

The first-row expansion is $a_1(b_2c_3-b_3c_2)-a_2(b_1c_3-b_3c_1)+a_3(b_1c_2-b_2c_1)$. The middle term of the expansion has the minus sign in front, and $-(b_1c_3-b_3c_1)=b_3c_1-b_1c_3$. The two are identical. This answers the question a student asks in the lecture, "why is there a minus sign?": the minus sign is exactly what makes the determinant equal the triple product, and the volume formula only works with it. (The lecture adds a deeper reason about the orientation of space, which is the sign discussion below.)

> **Theorem (volume of a parallelepiped)**
>
> $\det(\mathbf{A},\mathbf{B},\mathbf{C})=\mathbf{A}\cdot(\mathbf{B}\times\mathbf{C}),$
>
> and the volume of the parallelepiped with edges $\mathbf{A},\mathbf{B},\mathbf{C}$ is $|\det(\mathbf{A},\mathbf{B},\mathbf{C})|$.

### The sign: orientation again

The determinant is positive when $\mathbf{A}$ is on the same side of the plane of $\mathbf{B},\mathbf{C}$ as $\mathbf{B}\times\mathbf{C}$ (the angle between them is acute), negative when it is on the opposite side. A triple $(\mathbf{A},\mathbf{B},\mathbf{C})$ with positive determinant is called **right-handed**: $\mathbf{i},\mathbf{j},\mathbf{k}$ is the standard example, with $\det(\mathbf{i},\mathbf{j},\mathbf{k})=1$. Swapping two of the vectors reverses the handedness and the sign. Rotating the order cyclically does not: since moving the first row to the bottom is two row swaps, 

$$
\mathbf{A}\cdot(\mathbf{B}\times\mathbf{C})=\mathbf{B}\cdot(\mathbf{C}\times\mathbf{A})=\mathbf{C}\cdot(\mathbf{A}\times\mathbf{B}).
$$

> **Worked example 2.9: a volume, three ways**
>
> Let $\mathbf{A}=\langle2,1,0\rangle$, $\mathbf{B}=\langle0,3,1\rangle$, $\mathbf{C}=\langle1,0,4\rangle$.
>
> **Determinant.** Expanding along row 1: $2\begin{vmatrix}3&1\\0&4\end{vmatrix}-1\begin{vmatrix}0&1\\1&4\end{vmatrix}+0=2\cdot12-1\cdot(-1)=25$. The volume is $25$.
>
> **Triple product.** $\mathbf{B}\times\mathbf{C}=\langle3\cdot4-1\cdot0,\ 1\cdot1-0\cdot4,\ 0\cdot0-3\cdot1\rangle=\langle12,1,-3\rangle$ and $\mathbf{A}\cdot\langle12,1,-3\rangle=24+1+0=25$.
>
> **Base times height.** The base area is $|\mathbf{B}\times\mathbf{C}|=\sqrt{144+1+9}=\sqrt{154}\approx12.41$. The height is $25/\sqrt{154}\approx2.01$.
>
> **Cyclic check.** $\mathbf{C}\times\mathbf{A}=\langle0\cdot0-4\cdot1,\ 4\cdot2-1\cdot0,\ 1\cdot1-0\cdot2\rangle=\langle-4,8,1\rangle$ and $\mathbf{B}\cdot\langle-4,8,1\rangle=0+24+1=25$. Same value.
>
> A **tetrahedron** with the same three edges from one corner has as base the triangle on $\mathbf{B},\mathbf{C}$ (half the parallelogram) and the same height, and a pyramid has one third of base times height. So its volume is $\tfrac13\cdot\tfrac12\cdot\text{(box)}=\tfrac16\cdot25=25/6\approx4.17$.

### Flat boxes: the coplanarity test

If $\det(\mathbf{A},\mathbf{B},\mathbf{C})=0$ the box has no volume: it has been squashed flat. If $\mathbf{B}\times\mathbf{C}\ne\mathbf{0}$, the vanishing triple product says $\mathbf{A}$ is perpendicular to $\mathbf{B}\times\mathbf{C}$. The plane through the origin containing $\mathbf{B}$ and $\mathbf{C}$ has normal $\mathbf{B}\times\mathbf{C}$, and (as Section 2.7 shows) it consists exactly of the vectors perpendicular to its normal. So $\mathbf{A}$ lies in the plane of $\mathbf{B}$ and $\mathbf{C}$. (If $\mathbf{B}\times\mathbf{C}=\mathbf{0}$, then $\mathbf{B}$ and $\mathbf{C}$ are parallel and all three vectors fit in a plane anyway.) The test also works in the other direction, and this is the form in which the course problems use it (Supplementary Problem 1C-10): if three origin vectors lie in a common plane through the origin, their determinant is zero. Indeed, if $\mathbf{B}\times\mathbf{C}\ne\mathbf{0}$ it is normal to that plane, and $\mathbf{A}$ lies in the plane, so $\mathbf{A}\cdot(\mathbf{B}\times\mathbf{C})=0$; if $\mathbf{B}\times\mathbf{C}=\mathbf{0}$ the triple product is $0$ at once. So: **$\det(\mathbf{A},\mathbf{B},\mathbf{C})=0$ exactly when the three vectors lie in one plane through the origin.**

> **Worked example 2.10: three vectors in a plane**
>
> The rows $\langle1,2,3\rangle,\langle2,3,4\rangle,\langle3,4,5\rangle$ have determinant $1(15-16)-2(10-12)+3(8-9)=-1+4-3=0$. So the three vectors are coplanar. Indeed $\langle3,4,5\rangle=2\langle2,3,4\rangle-\langle1,2,3\rangle$: the third is a combination of the first two.

## 2.7 Equations of planes

### The problem

A line in the plane has an equation $y=mx+b$. A plane in space cannot be a graph of one variable, so how do we describe it so that we can test, for any point $(x,y,z)$, whether the point is on it? The answer uses the dot product: a plane is the set of points whose displacement from a fixed point is perpendicular to a fixed direction.

### Intuition: a sheet pinned at one point

Imagine a table top. Choose one point $P_0$ on it, and a stick $\mathbf{N}$ standing at that point perpendicular to the table. The table is every point that can be reached from $P_0$ by a displacement at right angles to the stick. The analogy breaks in one respect: the table has an edge, while the plane goes on forever.

### Derivation

Let $P_0=(x_0,y_0,z_0)$ be a point on the plane and $\mathbf{N}=\langle a,b,c\rangle$ a non-zero vector normal to it. A point $P=(x,y,z)$ lies in the plane exactly when $\overrightarrow{P_0P}$ lies in the plane, which means exactly when it is perpendicular to $\mathbf{N}$:

$$
\mathbf{N}\cdot\overrightarrow{P_0P}=0\iff\langle a,b,c\rangle\cdot\langle x-x_0,\,y-y_0,\,z-z_0\rangle=0\iff a(x-x_0)+b(y-y_0)+c(z-z_0)=0 .
$$

This is the **point-normal form**. Multiplying out and collecting the constants gives the standard form

$$
ax+by+cz=d,\qquad d=ax_0+by_0+cz_0=\mathbf{N}\cdot P_0 .
$$

(In $\mathbf{N}\cdot P_0$ the point $P_0$ is read as its position vector $\langle x_0,y_0,z_0\rangle$; we use this shorthand for the rest of the chapter.)

<!-- visual:f2-6 -->

In the figure, the plane is the shaded sheet, $\mathbf{N}$ stands on $P_0$, and the vector $\overrightarrow{P_0P}$ lies flat in the sheet. Notice the right angle between them.

> **Key idea: reading a plane equation**
>
> In $ax+by+cz=d$, the coefficients $\langle a,b,c\rangle$ form a normal vector. The constant $d$ only selects *which* of the parallel planes with that normal you are on: $d$ equals $\mathbf{N}\cdot P_0$ for any point $P_0$ of the plane, so you can find it by substituting one known point. Multiplying the whole equation by a non-zero number gives the same plane.

> **Worked example 2.11: a plane from a point and a normal**
>
> Find the plane through $P_0=(2,-1,3)$ with normal $\mathbf{N}=\langle4,-2,1\rangle$.
>
> Point-normal form: $4(x-2)-2(y+1)+(z-3)=0$. Expanding: $4x-8-2y-2+z-3=0$, so $4x-2y+z=13$.
>
> Shortcut: the left side must be $4x-2y+z$, and the right side is its value at $P_0$: $4\cdot2-2\cdot(-1)+3=8+2+3=13$. 
>
> A parallel plane through the origin has the same normal and $d=0$: $4x-2y+z=0$. The point $(1,1,1)$ gives $4-2+1=3$, which is neither $13$ nor $0$, so it lies on neither plane.

Special cases are worth knowing. With normal $\mathbf{k}$ and a point $(0,0,3)$ the plane is $z=3$, a horizontal sheet. In the plane the same idea describes a line: for a point $(x_0,y_0)$ and normal $\langle a,b\rangle$, $a(x-x_0)+b(y-y_0)=0$. For the line through $(1,4)$ and $(5,2)$: a direction is $\langle4,-2\rangle$, a normal is $\langle2,4\rangle$ (dot product $8-8=0$), and $2(x-1)+4(y-4)=0$, which simplifies to $x+2y=9$. Both points satisfy it: $1+8=9$ and $5+4=9$.

### Plane through three points

Normals come from cross products, so three non-collinear points $P_1,P_2,P_3$ determine a plane, and the plane's normal is $\overrightarrow{P_1P_2}\times\overrightarrow{P_1P_3}$.

> **Worked example 2.12: three points**
>
> Find the plane through $P_1=(1,2,0)$, $P_2=(3,1,1)$, $P_3=(2,4,-1)$.
>
> Edges: $\overrightarrow{P_1P_2}=\langle2,-1,1\rangle$ and $\overrightarrow{P_1P_3}=\langle1,2,-1\rangle$.
>
> Normal: $\mathbf{N}=\langle(-1)(-1)-1\cdot2,\ 1\cdot1-2\cdot(-1),\ 2\cdot2-(-1)\cdot1\rangle=\langle-1,3,5\rangle$.
>
> Point-normal form with $P_1$: $-(x-1)+3(y-2)+5z=0$, which is $-x+3y+5z=5$.
>
> **Check all three points.** $P_1$: $-1+6+0=5$. $P_2$: $-3+3+5=5$. $P_3$: $-2+12-5=5$. All equal $5$.

The lecture gives a second route to the same equation, which uses Section 2.6. A point $P$ is in the plane exactly when the box with edges $\overrightarrow{P_1P}$, $\overrightarrow{P_1P_2}$, $\overrightarrow{P_1P_3}$ is flat, so $\det(\overrightarrow{P_1P},\overrightarrow{P_1P_2},\overrightarrow{P_1P_3})=0$. For the example this determinant is

$$
\begin{vmatrix}x-1&y-2&z\\2&-1&1\\1&2&-1\end{vmatrix}=(x-1)(1-2)-(y-2)(-2-1)+z(4+1)=-(x-1)+3(y-2)+5z .
$$

It is the *same* expression, which should not surprise us: by the theorem of Section 2.6 the determinant is $\overrightarrow{P_1P}\cdot(\overrightarrow{P_1P_2}\times\overrightarrow{P_1P_3})$, which is $\overrightarrow{P_1P}\cdot\mathbf{N}$. The two descriptions, "the box is flat" and "$\overrightarrow{P_1P}$ is perpendicular to the normal", are one condition written two ways.

### Intercepts

If a plane meets the axes at $(a,0,0)$, $(0,b,0)$, $(0,0,c)$ with $a,b,c\ne0$, its equation is

$$
\frac{x}{a}+\frac{y}{b}+\frac{z}{c}=1 .
$$

Each of the three points satisfies it (for instance $(a,0,0)$ gives $a/a=1$), and a plane through three non-collinear points is unique. For intercepts $2,3,6$: $\frac x2+\frac y3+\frac z6=1$, and multiplying by $6$, $3x+2y+z=6$. Exercise 16 derives this with the cross product.

### Lines and planes: parallel, perpendicular, contained

A vector $\mathbf{v}$ is **perpendicular to the plane** $ax+by+cz=d$ if it is parallel to $\mathbf{N}=\langle a,b,c\rangle$, and **parallel to the plane** if it is perpendicular to $\mathbf{N}$: $\mathbf{v}\cdot\mathbf{N}=0$. It is neither if both fail.

There is a trap, raised by a student in Lecture 4 of the recording, and it deserves a careful answer. Substituting the components of $\mathbf{v}$ into the left side of the equation computes $\mathbf{v}\cdot\mathbf{N}$. If this is $0$, then $\mathbf{v}$ is parallel to the plane. But that does *not* mean the point $(v_1,v_2,v_3)$ lies on the plane: for that you need the left side to equal $d$. The two questions are different, one about a direction and one about a location.

> **Worked example 2.13: is the line parallel to the plane?**
>
> The plane is $2x-y+3z=7$, so $\mathbf{N}=\langle2,-1,3\rangle$. Let $\mathbf{v}=\langle1,5,1\rangle$.
>
> $\mathbf{v}\cdot\mathbf{N}=2-5+3=0$. So $\mathbf{v}$ is parallel to the plane. It is not perpendicular: $\mathbf{v}$ is not a multiple of $\mathbf{N}$.
>
> The left side evaluated at the point $(1,5,1)$ is also $0$, but $0\ne7$, so that *point* is not on the plane.
>
> Now consider the lines $\mathbf{r}(t)=P_0+t\mathbf{v}$. With $P_0=(0,-7,0)$: $0+7+0=7$, so $P_0$ is on the plane, and since $\mathbf{v}$ is parallel to the plane the whole line stays in it. With $P_0=(0,0,0)$: $0\ne7$, so the line is parallel to the plane and never meets it. If $\mathbf{v}\cdot\mathbf{N}\ne0$ the line crosses the plane at exactly one point. The reason is that a point $P_0+t\mathbf{v}$ of the line is on the plane when $\mathbf{N}\cdot P_0+t\,(\mathbf{N}\cdot\mathbf{v})=d$, and this equation has exactly one solution $t=(d-\mathbf{N}\cdot P_0)/(\mathbf{N}\cdot\mathbf{v})$. When $\mathbf{N}\cdot\mathbf{v}=0$ the $t$ drops out, and the equation either holds for every $t$ (the line is in the plane) or for none (parallel, never meeting). Exercise 15 practises all three cases.

### Beyond the course: how far is the plane from the origin?

The course does not ask for distances, but the formula follows at once. The closest point of the plane $\mathbf{N}\cdot\langle x,y,z\rangle=d$ to the origin lies along the normal, at $t\mathbf{N}$ with $t\,\mathbf{N}\cdot\mathbf{N}=d$, so $t=d/|\mathbf{N}|^2$ and the distance is $|t||\mathbf{N}|=|d|/|\mathbf{N}|$. To see that this point really is the closest, take any point $X$ of the plane and write $X=t\mathbf{N}+(X-t\mathbf{N})$. Then $(X-t\mathbf{N})\cdot\mathbf{N}=d-t|\mathbf{N}|^2=0$, so the two pieces are perpendicular and Pythagoras gives $|X|^2=|t\mathbf{N}|^2+|X-t\mathbf{N}|^2\ge|t\mathbf{N}|^2$. For $2x-3y+6z=14$ we have $|\mathbf{N}|=\sqrt{4+9+36}=7$, $t=14/49=2/7$, the closest point is $\tfrac27\langle2,-3,6\rangle=\langle\tfrac47,-\tfrac67,\tfrac{12}7\rangle$ and the distance is $14/7=2$. Check: $2\cdot\tfrac47-3\cdot(-\tfrac67)+6\cdot\tfrac{12}7=\tfrac{8+18+72}{7}=14$. The point is on the plane.

### Experiment

In the interactive below, move the three points and watch the normal, the equation and the triangle's area update. A fourth point lets you test the equation: its left side minus $d$ is zero exactly when the point is on the plane.

<!-- visual:i2-2 -->

## 2.8 Exercises

1. **(Concept)** Let $\mathbf{A}=\langle3,1\rangle$. For each of $\mathbf{B}_1=\langle1,2\rangle$, $\mathbf{B}_2=\langle2,-1\rangle$, $\mathbf{B}_3=\langle6,2\rangle$, compute $\det(\mathbf{A},\mathbf{B})$ and say what it tells you about the position of $\mathbf{B}$ relative to $\mathbf{A}$ and about the parallelogram.
2. **(Computation)** (Adapted from the Worked Example on areas and determinants.) (a) Find the area of the parallelogram with edges $\langle5,2\rangle$ and $\langle-1,4\rangle$. (b) Find the area of the triangle with vertices $(1,1)$, $(6,3)$, $(2,7)$.
3. **(Computation)** Find the area of the quadrilateral with vertices $(0,0)$, $(4,0)$, $(5,3)$, $(1,2)$, taken in this order, by cutting it into two triangles along the diagonal from $(0,0)$ to $(5,3)$. Explain why the cut is legitimate.
4. **(Proof)** (a) Prove from the formula that $\det(\mathbf{A},\mathbf{B}+t\mathbf{A})=\det(\mathbf{A},\mathbf{B})$ and $\det(c\mathbf{A},\mathbf{B})=c\det(\mathbf{A},\mathbf{B})$. (b) Prove that if $\mathbf{A}\ne\mathbf{0}$ then $\det(\mathbf{A},\mathbf{B})=0$ if and only if $\mathbf{B}=s\mathbf{A}$ for some number $s$.
5. **(Computation)** (Adapted from the notes and problems on computing $3\times3$ determinants.) (a) Evaluate $\begin{vmatrix}1&-2&0\\3&1&4\\2&5&-1\end{vmatrix}$ by expansion along row 1, by expansion along column 3, and by the six-term formula. (b) Evaluate $\begin{vmatrix}1&0&2&0\\0&3&1&1\\2&0&1&4\\0&1&0&2\end{vmatrix}$ by expansion along row 1.
6. **(Computation)** Evaluate $\begin{vmatrix}1&2&-1\\3&7&0\\-2&1&5\end{vmatrix}$ by using row operations to create zeros in column 1, then expanding along that column.
7. **(Computation)** (Adapted from the cross product problems.) (a) Compute $\langle2,0,-1\rangle\times\langle1,3,4\rangle$ and check that the result is perpendicular to both factors. (b) Compute $(\mathbf{i}-2\mathbf{j}+\mathbf{k})\times(3\mathbf{j}-\mathbf{k})$ twice, once by the determinant mnemonic and once by distributing and using $\mathbf{i}\times\mathbf{j}=\mathbf{k}$ and its relatives.
8. **(Concept)** True or false? Give a reason or a counterexample. (a) $\mathbf{A}\times\mathbf{B}=\mathbf{B}\times\mathbf{A}$. (b) $|\mathbf{A}\times\mathbf{B}|\le|\mathbf{A}||\mathbf{B}|$, with equality exactly when $\mathbf{A}\perp\mathbf{B}$. (c) If $\mathbf{A}\times\mathbf{B}=\mathbf{0}$ then $\mathbf{A}=\mathbf{0}$ or $\mathbf{B}=\mathbf{0}$. (d) $\mathbf{A}\times(\mathbf{B}\times\mathbf{C})=(\mathbf{A}\times\mathbf{B})\times\mathbf{C}$. (e) $(\mathbf{A}\times\mathbf{B})\cdot\mathbf{A}=0$. (f) If $\mathbf{A}\times\mathbf{B}=\mathbf{A}\times\mathbf{C}$ and $\mathbf{A}\ne\mathbf{0}$ then $\mathbf{B}=\mathbf{C}$.
9. **(Proof)** Prove from the component formula that (a) $\mathbf{A}\times\mathbf{B}=-\mathbf{B}\times\mathbf{A}$ and (b) $\mathbf{A}\times(\mathbf{B}+\mathbf{C})=\mathbf{A}\times\mathbf{B}+\mathbf{A}\times\mathbf{C}$. Hint for (b): look at one component at a time.
10. **(Computation)** Find the area of the triangle with vertices $P=(2,1,0)$, $Q=(4,-1,1)$, $R=(4,2,-2)$, a unit vector perpendicular to its plane, and the equation of the plane.
11. **(Computation)** (Adapted from the problems on volumes and determinants.) Let $\mathbf{A}=\langle1,0,2\rangle$, $\mathbf{B}=\langle3,1,-1\rangle$, $\mathbf{C}=\langle0,2,1\rangle$. Find the volume of the parallelepiped with these edges, the height above the base spanned by $\mathbf{B}$ and $\mathbf{C}$, the volume of the tetrahedron with these edges, and say whether the triple is right-handed.
12. **(Application)** Four points $P=(1,0,0)$, $Q=(2,1,3)$, $R=(0,2,1)$, $S=(3,k,2)$ are the corners of a rigid frame. For which $k$ do the four corners lie in one plane?
13. **(Computation)** (a) Find the plane through $(3,-1,2)$ with normal $\langle2,5,-4\rangle$. (b) Find the parallel plane through $(1,1,1)$. (c) Is $\mathbf{v}=\langle5,-2,0\rangle$ parallel to these planes?
14. **(Computation)** (Adapted from the Equation of a Plane problems.) Find the plane through $(0,1,2)$, $(3,1,0)$, $(1,4,2)$ with the cross product, and confirm it with the determinant $\det(\overrightarrow{P_1P},\overrightarrow{P_1P_2},\overrightarrow{P_1P_3})=0$.
15. **(Concept)** (Adapted from Lecture 4 of the Fall 2007 recording.) The line $\mathbf{r}(t)=\langle1+2t,\,-t,\,3+t\rangle$ is compared with four planes: (a) $x+y-z=-2$; (b) $x+y-z=5$; (c) $x+2y+3z=1$; (d) $4x-2y+2z=1$. For each, decide whether the line lies in the plane, is parallel to it without meeting it, or meets it in exactly one point (find the point). When it meets the plane in one point, say also whether the line is perpendicular to the plane.
16. **(Proof)** Show with the cross product that the plane through $(a,0,0)$, $(0,b,0)$, $(0,0,c)$ ($a,b,c\ne0$) is $\frac xa+\frac yb+\frac zc=1$. Then find the plane with intercepts $4,-2,3$.
17. **(Application)** A triangular roof panel has corners $A=(0,0,2)$, $B=(6,0,2)$, $C=(2,4,5)$ (metres, $z$ vertical). Find its area, the equation of its plane, and the angle at which the panel is tilted from horizontal. Check the area against the area of the panel's shadow on the ground when the sun is directly overhead (the shadow is then the vertical projection of the panel onto the $xy$-plane).

### Solutions

> **Solution 2.1**
>
> $\det(\mathbf{A},\mathbf{B}_1)=3\cdot2-1\cdot1=5>0$: $\mathbf{B}_1$ is counterclockwise from $\mathbf{A}$, and the parallelogram has area $5$.
>
> $\det(\mathbf{A},\mathbf{B}_2)=3\cdot(-1)-1\cdot2=-5<0$: $\mathbf{B}_2$ is clockwise from $\mathbf{A}$; the area is again $5$.
>
> $\det(\mathbf{A},\mathbf{B}_3)=3\cdot2-1\cdot6=0$: $\mathbf{B}_3=2\mathbf{A}$ is parallel to $\mathbf{A}$, and the parallelogram is a flat segment of area $0$.

> **Solution 2.2**
>
> (a) $\begin{vmatrix}5&2\\-1&4\end{vmatrix}=20-(-2)=22$, so the area is $22$.
>
> (b) Edges from $(1,1)$: $\langle5,2\rangle$ and $\langle1,6\rangle$. $\det=30-2=28$, so the area is $\tfrac12\cdot28=14$.

> **Solution 2.3**
>
> Triangle $O,(4,0),(5,3)$: $\det(\langle4,0\rangle,\langle5,3\rangle)=12$, area $6$. Triangle $O,(5,3),(1,2)$: $\det(\langle5,3\rangle,\langle1,2\rangle)=10-3=7$, area $3.5$. The total is $9.5$.
>
> The cut is legitimate when the two triangles do not overlap and together make up the quadrilateral. That happens exactly when the other two corners, $(4,0)$ and $(1,2)$, lie on opposite sides of the diagonal line through $(0,0)$ and $(5,3)$: then the triangles sit on opposite sides of their common edge, and their outer edges are the four sides of the quadrilateral. The sign of the determinant tells us the side (Section 2.2): $\det(\langle5,3\rangle,\langle4,0\rangle)=0-12=-12<0$, so $(4,0)$ is clockwise from the diagonal, while $\det(\langle5,3\rangle,\langle1,2\rangle)=10-3=7>0$, so $(1,2)$ is counterclockwise from it. They are on opposite sides, so the cut is legitimate.
>
> (The quadrilateral is in fact convex. Its edges, in order, are $\langle4,0\rangle,\langle1,3\rangle,\langle-4,-1\rangle,\langle-1,-2\rangle$, and the determinants of consecutive pairs, $12$, $-1+12=11$, $8-1=7$ and $0+8=8$, are all positive: every turn is to the left. For a quadrilateral that is enough to guarantee convexity, but not for polygons in general: a five-pointed star also turns left at every corner.)

> **Solution 2.4**
>
> (a) $\det(\mathbf{A},\mathbf{B}+t\mathbf{A})=a_1(b_2+ta_2)-a_2(b_1+ta_1)=a_1b_2-a_2b_1+t(a_1a_2-a_2a_1)=\det(\mathbf{A},\mathbf{B})$. And $\det(c\mathbf{A},\mathbf{B})=(ca_1)b_2-(ca_2)b_1=c(a_1b_2-a_2b_1)$.
>
> (b) If $\mathbf{B}=s\mathbf{A}$ then $\det=a_1(sa_2)-a_2(sa_1)=0$. Conversely suppose $a_1b_2=a_2b_1$ and $\mathbf{A}\ne\mathbf{0}$. If $a_1\ne0$, put $s=b_1/a_1$; then $sa_1=b_1$ and $sa_2=b_1a_2/a_1=a_1b_2/a_1=b_2$, so $\mathbf{B}=s\mathbf{A}$. If $a_1=0$ then $a_2\ne0$, and $a_2b_1=a_1b_2=0$ gives $b_1=0$; put $s=b_2/a_2$, and then $sa_1=0=b_1$ and $sa_2=b_2$. In both cases $\mathbf{B}=s\mathbf{A}$.

> **Solution 2.5**
>
> (a) Row 1: $1\begin{vmatrix}1&4\\5&-1\end{vmatrix}-(-2)\begin{vmatrix}3&4\\2&-1\end{vmatrix}+0=(-1-20)+2(-3-8)=-21-22=-43$.
>
> Column 3 (entries $0,4,-1$, signs $+,-,+$): $0-4\begin{vmatrix}1&-2\\2&5\end{vmatrix}+(-1)\begin{vmatrix}1&-2\\3&1\end{vmatrix}=-4(5+4)-(1+6)=-36-7=-43$.
>
> Six terms: $aei=1\cdot1\cdot(-1)=-1$, $bfg=(-2)\cdot4\cdot2=-16$, $cdh=0$; $ceg=0$, $afh=1\cdot4\cdot5=20$, $bdi=(-2)\cdot3\cdot(-1)=6$. So $(-1-16+0)-(0+20+6)=-17-26=-43$. All three agree.
>
> (b) The entries of row 1 are $1,0,2,0$ with signs $+,-,+,-$. So the determinant is $1\begin{vmatrix}3&1&1\\0&1&4\\1&0&2\end{vmatrix}+2\begin{vmatrix}0&3&1\\2&0&4\\0&1&2\end{vmatrix}$. The first is $3(2-0)-1(0-4)+1(0-1)=6+4-1=9$. The second is $0-3(4-0)+1(2-0)=-12+2=-10$. Total: $9+2(-10)=-11$.

> **Solution 2.6**
>
> Subtract $3\times$row 1 from row 2 and add $2\times$row 1 to row 3 (property 4, no change in value): row 2 becomes $\langle0,1,3\rangle$ and row 3 becomes $\langle0,5,3\rangle$. Expand along column 1: $1\begin{vmatrix}1&3\\5&3\end{vmatrix}=3-15=-12$. Check by row 1 directly: $1(35-0)-2(15-0)+(-1)(3+14)=35-30-17=-12$.

> **Solution 2.7**
>
> (a) Components: $0\cdot4-(-1)\cdot3=3$; $(-1)\cdot1-2\cdot4=-9$; $2\cdot3-0\cdot1=6$. The product is $\langle3,-9,6\rangle$. Checks: $\langle2,0,-1\rangle\cdot\langle3,-9,6\rangle=6-6=0$ and $\langle1,3,4\rangle\cdot\langle3,-9,6\rangle=3-27+24=0$.
>
> (b) Determinant: the vectors are $\langle1,-2,1\rangle$ and $\langle0,3,-1\rangle$. Components: $(-2)(-1)-1\cdot3=-1$; $1\cdot0-1\cdot(-1)=1$; $1\cdot3-(-2)\cdot0=3$. So the result is $\langle-1,1,3\rangle$.
>
> Distributing: $\mathbf{i}\times3\mathbf{j}=3\mathbf{k}$; $\mathbf{i}\times(-\mathbf{k})=-(\mathbf{i}\times\mathbf{k})=-(-\mathbf{j})=\mathbf{j}$; $-2\mathbf{j}\times3\mathbf{j}=\mathbf{0}$; $-2\mathbf{j}\times(-\mathbf{k})=2\mathbf{j}\times\mathbf{k}=2\mathbf{i}$; $\mathbf{k}\times3\mathbf{j}=3(-\mathbf{i})$; $\mathbf{k}\times(-\mathbf{k})=\mathbf{0}$. The sum is $3\mathbf{k}+\mathbf{j}+2\mathbf{i}-3\mathbf{i}=-\mathbf{i}+\mathbf{j}+3\mathbf{k}$. Agrees.

> **Solution 2.8**
>
> (a) False. $\mathbf{i}\times\mathbf{j}=\mathbf{k}$ but $\mathbf{j}\times\mathbf{i}=-\mathbf{k}$.
>
> (b) True. $|\mathbf{A}\times\mathbf{B}|=|\mathbf{A}||\mathbf{B}|\sin\theta\le|\mathbf{A}||\mathbf{B}|$ because $\sin\theta\le1$. For non-zero vectors equality holds exactly when $\sin\theta=1$, that is $\mathbf{A}\perp\mathbf{B}$. (If one vector is zero both sides are $0$, and the zero vector counts as perpendicular to everything because its dot product with any vector is $0$.)
>
> (c) False. $\langle1,2,3\rangle\times\langle2,4,6\rangle=\mathbf{0}$ with both factors non-zero. The correct statement: $\mathbf{A}\times\mathbf{B}=\mathbf{0}$ exactly when $\mathbf{A},\mathbf{B}$ are parallel or one is zero.
>
> (d) False. $\mathbf{i}\times(\mathbf{j}\times\mathbf{j})=\mathbf{0}$ but $(\mathbf{i}\times\mathbf{j})\times\mathbf{j}=\mathbf{k}\times\mathbf{j}=-\mathbf{i}$.
>
> (e) True: the cross product is perpendicular to both factors (Section 2.4).
>
> (f) False. Take $\mathbf{C}=\mathbf{B}+\mathbf{A}$: then $\mathbf{A}\times\mathbf{C}=\mathbf{A}\times\mathbf{B}+\mathbf{A}\times\mathbf{A}=\mathbf{A}\times\mathbf{B}$ but $\mathbf{C}\ne\mathbf{B}$. Cross products cannot be cancelled.

> **Solution 2.9**
>
> (a) The components of $\mathbf{B}\times\mathbf{A}$ are $b_2a_3-b_3a_2$, $b_3a_1-b_1a_3$, $b_1a_2-b_2a_1$. Each is the negative of the corresponding component $a_2b_3-a_3b_2$, $a_3b_1-a_1b_3$, $a_1b_2-a_2b_1$ of $\mathbf{A}\times\mathbf{B}$.
>
> (b) The first component of $\mathbf{A}\times(\mathbf{B}+\mathbf{C})$ is $a_2(b_3+c_3)-a_3(b_2+c_2)=(a_2b_3-a_3b_2)+(a_2c_3-a_3c_2)$, which is the sum of the first components of $\mathbf{A}\times\mathbf{B}$ and $\mathbf{A}\times\mathbf{C}$. The second component, $a_3(b_1+c_1)-a_1(b_3+c_3)$, and the third, $a_1(b_2+c_2)-a_2(b_1+c_1)$, split in the same way.

> **Solution 2.10**
>
> $\overrightarrow{PQ}=\langle2,-2,1\rangle$ and $\overrightarrow{PR}=\langle2,1,-2\rangle$. The cross product has components $(-2)(-2)-1\cdot1=3$; $1\cdot2-2\cdot(-2)=6$; $2\cdot1-(-2)\cdot2=6$. So $\mathbf{N}=\langle3,6,6\rangle$, $|\mathbf{N}|=\sqrt{9+36+36}=9$.
>
> Area $=\tfrac12\cdot9=4.5$. Unit normal $\tfrac19\langle3,6,6\rangle=\langle\tfrac13,\tfrac23,\tfrac23\rangle$ (or its negative).
>
> Plane: $\langle1,2,2\rangle\cdot\langle x,y,z\rangle=d$ with $d$ from $P$: $2+2+0=4$. So $x+2y+2z=4$. Check $Q$: $4-2+2=4$. Check $R$: $4+4-4=4$.

> **Solution 2.11**
>
> $\det=1\begin{vmatrix}1&-1\\2&1\end{vmatrix}-0+2\begin{vmatrix}3&1\\0&2\end{vmatrix}=1(1+2)+2(6)=3+12=15$. Volume $15$. Positive, so right-handed.
>
> Check: $\mathbf{B}\times\mathbf{C}=\langle1\cdot1-(-1)\cdot2,\ (-1)\cdot0-3\cdot1,\ 3\cdot2-1\cdot0\rangle=\langle3,-3,6\rangle$ and $\mathbf{A}\cdot\langle3,-3,6\rangle=3+0+12=15$.
>
> Base area $=|\langle3,-3,6\rangle|=\sqrt{54}=3\sqrt6$. Height $=15/(3\sqrt6)=5/\sqrt6\approx2.04$. Tetrahedron: $15/6=2.5$.

> **Solution 2.12**
>
> The four points are coplanar exactly when the box on $\overrightarrow{PQ}=\langle1,1,3\rangle$, $\overrightarrow{PR}=\langle-1,2,1\rangle$, $\overrightarrow{PS}=\langle2,k,2\rangle$ is flat. $\det=1(4-k)-1(-2-2)+3(-k-4)=4-k+4-3k-12=-4k-4$. This is $0$ exactly when $k=-1$.
>
> Check with $k=-1$: the normal of the plane through $P,Q,R$ is $\langle1,1,3\rangle\times\langle-1,2,1\rangle=\langle1-6,\,-3-1,\,2+1\rangle=\langle-5,-4,3\rangle$, and $\overrightarrow{PS}=\langle2,-1,2\rangle$ gives $-10+4+6=0$. So $S$ is in the plane.

> **Solution 2.13**
>
> (a) $2(x-3)+5(y+1)-4(z-2)=0$, so $2x+5y-4z=6-5-8=-7$. Check the point: $6-5-8=-7$.
>
> (b) Same normal, $d=2+5-4=3$: $2x+5y-4z=3$.
>
> (c) $\mathbf{v}\cdot\langle2,5,-4\rangle=10-10+0=0$, so $\mathbf{v}$ is parallel to both planes.

> **Solution 2.14**
>
> $P_1=(0,1,2)$, $\overrightarrow{P_1P_2}=\langle3,0,-2\rangle$, $\overrightarrow{P_1P_3}=\langle1,3,0\rangle$. The cross product components are $0\cdot0-(-2)\cdot3=6$; $(-2)\cdot1-3\cdot0=-2$; $3\cdot3-0\cdot1=9$. So $\mathbf{N}=\langle6,-2,9\rangle$ and $d=\mathbf{N}\cdot P_1=0-2+18=16$. The plane is $6x-2y+9z=16$. Check $P_2$: $18-2+0=16$. $P_3$: $6-8+18=16$.
>
> Determinant: $\begin{vmatrix}x&y-1&z-2\\3&0&-2\\1&3&0\end{vmatrix}=x(0+6)-(y-1)(0+2)+(z-2)(9-0)=6x-2y+2+9z-18=6x-2y+9z-16$. Setting this to zero gives the same plane.

> **Solution 2.15**
>
> The direction of the line is $\mathbf{v}=\langle2,-1,1\rangle$ and the point at $t=0$ is $(1,0,3)$.
>
> (a) $\mathbf{N}=\langle1,1,-1\rangle$, $\mathbf{v}\cdot\mathbf{N}=2-1-1=0$ so the line is parallel to the plane. The point $(1,0,3)$ gives $1+0-3=-2$, which equals $d$. So the line lies in the plane. (Substituting: $1+2t-t-3-t=-2$ for every $t$.)
>
> (b) Same normal, so again parallel. But $-2\ne5$, so the line does not touch the plane.
>
> (c) $\mathbf{N}=\langle1,2,3\rangle$, $\mathbf{v}\cdot\mathbf{N}=2-2+3=3\ne0$: the line crosses the plane once. Substituting: $(1+2t)+2(-t)+3(3+t)=10+3t=1$, so $t=-3$ and the point is $(-5,3,0)$. Check: $-5+6+0=1$. The line is not perpendicular to the plane, because $\mathbf{N}=\langle1,2,3\rangle$ is not a multiple of $\mathbf{v}=\langle2,-1,1\rangle$.
>
> (d) $\mathbf{N}=\langle4,-2,2\rangle$, $\mathbf{v}\cdot\mathbf{N}=8+2+2=12\ne0$, so the line meets the plane once. Substituting: $4(1+2t)-2(-t)+2(3+t)=10+12t=1$, so $t=-\tfrac34$ and the point is $(-\tfrac12,\tfrac34,\tfrac94)$. Check: $-2-\tfrac32+\tfrac92=1$. Here $\mathbf{N}=2\mathbf{v}$, so the direction of the line is parallel to the normal: the line is perpendicular to the plane.

> **Solution 2.16**
>
> The vectors from $(a,0,0)$ to the other points are $\langle-a,b,0\rangle$ and $\langle-a,0,c\rangle$. Their cross product has components $b\cdot c-0\cdot0=bc$; $0\cdot(-a)-(-a)\cdot c=ac$; $(-a)\cdot0-b\cdot(-a)=ab$. So $\mathbf{N}=\langle bc,ac,ab\rangle$, non-zero because $a,b,c\ne0$. Point-normal form at $(a,0,0)$: $bc(x-a)+ac\,y+ab\,z=0$, that is $bcx+acy+abz=abc$. Dividing by $abc$ gives $\frac xa+\frac yb+\frac zc=1$.
>
> For intercepts $4,-2,3$: $\frac x4-\frac y2+\frac z3=1$; multiply by $12$: $3x-6y+4z=12$. Check: $(4,0,0)\mapsto12$, $(0,-2,0)\mapsto12$, $(0,0,3)\mapsto12$.

> **Solution 2.17**
>
> $\overrightarrow{AB}=\langle6,0,0\rangle$, $\overrightarrow{AC}=\langle2,4,3\rangle$. The cross product components: $0\cdot3-0\cdot4=0$; $0\cdot2-6\cdot3=-18$; $6\cdot4-0\cdot2=24$. So $\overrightarrow{AB}\times\overrightarrow{AC}=\langle0,-18,24\rangle$, of length $\sqrt{324+576}=30$. The area is $15\ \text{m}^2$.
>
> A shorter normal is $\langle0,-3,4\rangle$ (divide by $6$). Then $d=\langle0,-3,4\rangle\cdot A=8$, so the plane is $-3y+4z=8$. Check $B$: $8$. Check $C$: $-12+20=8$.
>
> The tilt of the panel from horizontal equals the angle between its normal and the vertical $\mathbf{k}$ (choose the normal pointing upwards, or take the acute angle, so that the tilt is between $0^\circ$ and $90^\circ$). $\cos\phi=\dfrac{\langle0,-3,4\rangle\cdot\langle0,0,1\rangle}{5}=\dfrac45$, so $\phi=\arccos0.8\approx36.9^\circ$.
>
> Check with the shadow: the panel's shadow on the ground is the triangle $(0,0)$, $(6,0)$, $(2,4)$ of area $\tfrac12\cdot6\cdot4=12$. The area times $\cos\phi$ is $15\cdot0.8=12$. The two agree, and not by accident. For any flat triangle with edge vectors $\mathbf{u},\mathbf{w}$, the shadow has edges equal to the $xy$-parts of $\mathbf{u},\mathbf{w}$, so its area is $\tfrac12$ times the absolute value of the $\mathbf{k}$-component of $\mathbf{u}\times\mathbf{w}$ (Section 2.4). That component is $|\mathbf{u}\times\mathbf{w}|$ times the cosine of the angle between the normal and $\mathbf{k}$, up to sign. Hence shadow area $=$ panel area $\times\cos\phi$ for every tilted triangle, here $24/2=12$.

## 2.9 Summary

Determinants, the cross product and the equation of a plane are three faces of one idea: coordinates, combined by a short formula, give area, volume, direction and flatness without measuring any angle.

- The **$2\times2$ determinant** $a_1b_2-a_2b_1$ equals $|\mathbf{A}||\mathbf{B}|\sin\theta$ with $\theta$ the signed angle from $\mathbf{A}$ to $\mathbf{B}$. Its absolute value is the area of the parallelogram; half of it is the area of the triangle. The sign is the orientation.
- The **$3\times3$ determinant** is computed by cofactor expansion along any row or column, with the checkerboard signs. Swapping two rows changes the sign, equal rows or a zero row give zero, scaling a row scales the determinant, and adding a multiple of one row to another changes nothing.
- The **cross product** $\mathbf{A}\times\mathbf{B}$ is a vector perpendicular to both $\mathbf{A}$ and $\mathbf{B}$, with length $|\mathbf{A}||\mathbf{B}|\sin\theta$ (the parallelogram's area) and direction by the right-hand rule. It is anticommutative, distributive and *not* associative, and it is defined only in space.
- **Volume.** $\det(\mathbf{A},\mathbf{B},\mathbf{C})=\mathbf{A}\cdot(\mathbf{B}\times\mathbf{C})$, and its absolute value is the volume of the parallelepiped. A zero value means the three vectors lie in a plane.
- **Planes.** The plane through $P_0$ with normal $\mathbf{N}=\langle a,b,c\rangle$ is $ax+by+cz=d$ with $d=\mathbf{N}\cdot P_0$. A normal to the plane through three points is $\overrightarrow{P_1P_2}\times\overrightarrow{P_1P_3}$. A direction $\mathbf{v}$ is parallel to the plane when $\mathbf{v}\cdot\mathbf{N}=0$.

Common mistakes: forgetting the sign in the middle term of a cofactor expansion; writing $\mathbf{A}\times\mathbf{B}=\mathbf{B}\times\mathbf{A}$; dotting before crossing in the triple product; reading $d$ as part of the normal; confusing "the vector $\mathbf{v}$ satisfies the equation's left side" with "the point is on the plane".

Chapter 3 combines the equation of a plane with the idea of several planes meeting at once, which leads to matrices and systems of linear equations.

## Sources

Course: MIT OpenCourseWare 18.02SC Multivariable Calculus, Fall 2010 (https://ocw.mit.edu/courses/18-02sc-multivariable-calculus-fall-2010/). Materials used for this chapter:

- Lecture 2 video transcript, 18.02 Fall 2007 (Denis Auroux): the determinant and area, the $3\times3$ determinant by expansion along the first row, the cross product, the right-hand rule and the triple product. Lecture 3 transcript: anticommutativity of the cross product, the equation of a plane through three points and the equivalence of the determinant and normal-vector derivations. Lecture 4 transcript (supplementary): the plane equation $ax+by+cz=d$, finding $d$ by substituting a point, and the test of a vector against a plane.
- 18.02SC Notes: Cross Product (Jeremy Orloff); Notes: Equations of Planes (Orloff); Mattuck Notes: Determinants 1 (cofactors, Laplace expansion and the four properties) and Determinants 2, Area and Volume.
- 18.02SC Worked Examples: Areas and Determinants; Equation of a Plane.
- Problems and solutions: Volumes and determinants; Computing 3x3 determinants; Cross product; Equation of a plane. Problem Set 1 (its list of supplementary problems on cross products and determinants).
- OCW course pages: Session 5 (Area and Determinants in 2D), Session 6 (Volumes and Determinants in Space), Session 7 (Cross Products), Session 8 (Equations of Planes).

Exercises 2, 5, 7, 11, 14 and 15 follow the problem types named in their statements; the numbers and all solutions are the author's. The proof of the area formula by a signed angle, the full expansion of the Lagrange identity, the proof of the properties of the $3\times3$ determinant from the six-term formula, the distance from the origin to a plane and the roof-panel application (Exercise 17) go beyond the course's own presentation and are the author's.
