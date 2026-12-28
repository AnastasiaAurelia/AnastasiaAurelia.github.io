## 17.1 One transformation, many matrices

A greyscale photograph that is 512 pixels wide and 512 pixels tall is a list of $512^2 = 262{,}144$ numbers, one grey level between 0 and 255 for each pixel. Lecture 31 of 18.06 begins exactly there: the image is a single vector $\mathbf{x}$ in $\mathbb{R}^n$ with $n = 512^2$, and a colour image needs three times as many numbers. Sending that vector pixel by pixel overloads any network, yet most of the numbers are almost copies of their neighbours. A blank blackboard is 262,144 nearly equal numbers. Strang's point is that the list of pixel values is only *one* way to write down the picture, and for storing pictures it is a poor one. A different list of numbers, the coefficients of the same picture in a better basis, can be mostly zeros.

Nothing about the picture changed. Only the coordinate system did. That is the theme of this chapter, and it has two halves that look different but are the same idea.

The first half is about *transformations*. A projection, a rotation, a reflection, the derivative of a polynomial: each is a rule that takes vectors to vectors, and each can be described without writing a single number (Lecture 30 draws the projection without any axes). When you finally compute with a transformation you must choose coordinates, and the matrix you get depends on that choice. The same projection is the matrix $\begin{bmatrix}\tfrac12 & \tfrac12\\ \tfrac12 & \tfrac12\end{bmatrix}$ in one basis and $\begin{bmatrix}1 & 0\\ 0 & 0\end{bmatrix}$ in another. Which is the "real" matrix? Neither; they are two descriptions of one object, and Sections 17.2 to 17.7 explain precisely how the descriptions are related.

The second half is about *vectors*. The same vector has different coordinates in different bases, and a good choice of basis makes a signal or an image cheap to store. Sections 17.8 to 17.11 show how that works for the Haar wavelet basis, with real numbers, and why the answer is "keep the big coefficients, throw away the small ones."

What you need from earlier chapters: bases and dimension (Chapter 6), orthogonal matrices (Chapter 9), eigenvectors and the factorization $A = S\Lambda S^{-1}$ (Chapter 11), and the Fourier matrix (Chapter 14). Similar matrices get their own full treatment in Chapter 15; here we meet them as the answer to the question "how are two matrices of the same transformation related?"

## 17.2 Linear transformations

### The real problem: what is a matrix a matrix *of*?

Up to now a matrix $A$ was a table of numbers, and multiplying $A\mathbf{x}$ was a calculation. But a matrix does something: it takes each vector $\mathbf{x}$ to a new vector $A\mathbf{x}$. Lecture 30 turns this around and starts from the doing. Strang's remark is that linear algebra courses used to begin here, and that physicists like it this way because they distrust coordinates.

A **transformation** $T$ from a vector space $V$ to a vector space $W$ is a rule that assigns to every input vector $\mathbf{v}$ in $V$ exactly one output vector $T(\mathbf{v})$ in $W$. The words *map* and *mapping* mean the same thing. It is a function, with vectors as inputs and outputs. Most transformations are useless for linear algebra. We want the ones that respect the two operations that make a vector space, adding vectors and multiplying by scalars.

> **Definition 17.1 (linear transformation)**
>
> A transformation $T$ is **linear** if for all vectors $\mathbf{u}, \mathbf{v}$ in the input space and all scalars $c, d$, we have $T(c\mathbf{u} + d\mathbf{v}) = c\,T(\mathbf{u}) + d\,T(\mathbf{v})$.

The single equation combines two simpler rules. Taking $d = 0$ gives $T(c\mathbf{u}) = cT(\mathbf{u})$: doubling the input doubles the output. Taking $c = d = 1$ gives $T(\mathbf{u} + \mathbf{v}) = T(\mathbf{u}) + T(\mathbf{v})$: transforming a sum is the same as summing the transforms. Conversely, if both rules hold then $T(c\mathbf{u} + d\mathbf{v}) = T(c\mathbf{u}) + T(d\mathbf{v}) = cT(\mathbf{u}) + dT(\mathbf{v})$, so the one equation and the pair of rules say the same thing.

A convenient intuition: a linear transformation never "bends" anything. It sends lines to lines and keeps the origin fixed, because any linear combination of inputs must turn into the same linear combination of outputs. Where this picture needs care is that a linear map may also *flatten* the space (a projection crushes the plane onto a line), so "lines to lines" includes "lines to points".

> **Theorem 17.1 (first consequences of linearity)**
>
> If $T$ is linear then (a) $T(\mathbf{0}) = \mathbf{0}$, and (b) $T(c_1\mathbf{v}_1 + \cdots + c_n\mathbf{v}_n) = c_1T(\mathbf{v}_1) + \cdots + c_nT(\mathbf{v}_n)$ for any vectors and scalars.

**Proof.** (a) Take any vector $\mathbf{v}$ and write $\mathbf{0} = 0\mathbf{v}$. Then $T(\mathbf{0}) = T(0\mathbf{v}) = 0\,T(\mathbf{v}) = \mathbf{0}$. (Lecture 30 argues the same fact with $c = 3$: $T(\mathbf{0}) = 3T(\mathbf{0})$, which forces $T(\mathbf{0}) = \mathbf{0}$.) (b) By induction on $n$. For $n = 1$ this is $T(c_1\mathbf{v}_1) = c_1T(\mathbf{v}_1)$. If it holds for $n - 1$ vectors, then $T(c_1\mathbf{v}_1 + \cdots + c_n\mathbf{v}_n) = T\big((c_1\mathbf{v}_1 + \cdots + c_{n-1}\mathbf{v}_{n-1}) + c_n\mathbf{v}_n\big)$, and the two-term rule splits this into $T(c_1\mathbf{v}_1 + \cdots + c_{n-1}\mathbf{v}_{n-1}) + c_nT(\mathbf{v}_n)$, and the induction hypothesis finishes the job. ∎

Part (a) is a fast test for *non*-linearity: a map that moves the origin is not linear.

### Examples and non-examples

Lecture 30 gives a small gallery. We add numbers so that each verdict can be checked.

**Projection** onto a line through the origin. Each vector goes to the nearest point of the line. Doubling a vector doubles its projection, and projecting $-\mathbf{v}$ gives minus the projection of $\mathbf{v}$. It is linear.

**Rotation** by an angle, say 45°. Rotating $\mathbf{v} + \mathbf{w}$ gives the same arrow as rotating each and then adding (the parallelogram rotates rigidly). It is linear.

**Shifting the plane** by a fixed vector $\mathbf{v}_0$, $T(\mathbf{v}) = \mathbf{v} + \mathbf{v}_0$. It is *not* linear: $T(\mathbf{0}) = \mathbf{v}_0 \neq \mathbf{0}$. Strang also points out that doubling $\mathbf{v}$ does not double $T(\mathbf{v})$, because only one $\mathbf{v}_0$ is added, not two.

**Length**, $T(\mathbf{v}) = \|\mathbf{v}\|$, from $\mathbb{R}^3$ to $\mathbb{R}$. Not linear. It sends $\mathbf{0}$ to 0 and it doubles when $\mathbf{v}$ doubles, but with $c = -2$ it fails: the length of $-2\mathbf{v}$ is $2\|\mathbf{v}\|$, not $-2\|\mathbf{v}\|$. This shows that checking *some* scalars is not enough.

**Multiplication by a matrix**, $T(\mathbf{v}) = A\mathbf{v}$. Always linear, because $A(c\mathbf{u} + d\mathbf{v}) = cA\mathbf{u} + dA\mathbf{v}$ is a law of matrix multiplication (Chapter 2). A matrix of shape $m$ by $n$ gives a linear transformation from $\mathbb{R}^n$ to $\mathbb{R}^m$; Lecture 30 uses a 2 by 3 matrix as the example from $\mathbb{R}^3$ to $\mathbb{R}^2$.

> **Worked example 17.1: testing five rules for linearity**
>
> (a) $T(x, y) = (x + y,\ 2x - y)$. Take $\mathbf{u} = (1, 2)$, $\mathbf{v} = (3, -1)$, $c = 2$, $d = -3$. Then $T(\mathbf{u}) = (3, 0)$ and $T(\mathbf{v}) = (2, 7)$, so $cT(\mathbf{u}) + dT(\mathbf{v}) = (6, 0) + (-6, -21) = (0, -21)$. On the other side $c\mathbf{u} + d\mathbf{v} = (2, 4) + (-9, 3) = (-7, 7)$ and $T(-7, 7) = (0, -14 - 7) = (0, -21)$. The numbers agree, as they must, because $T(\mathbf{v}) = \begin{bmatrix}1 & 1\\ 2 & -1\end{bmatrix}\mathbf{v}$ is multiplication by a matrix. **Linear.**
>
> (b) $T(x, y) = (x + 1, y)$. $T(\mathbf{0}) = (1, 0) \neq \mathbf{0}$. **Not linear** (a shift).
>
> (c) $T(x, y) = (xy, x)$. $T(\mathbf{0}) = \mathbf{0}$, so Theorem 17.1 gives no verdict. Try $\mathbf{v} = (1, 1)$, $c = 2$: $T(2\mathbf{v}) = T(2, 2) = (4, 2)$, but $2T(\mathbf{v}) = 2(1, 1) = (2, 2)$. **Not linear.**
>
> (d) $T(\mathbf{v}) = \|\mathbf{v}\|$. With $\mathbf{v} = (3, 4)$: $T(-\mathbf{v}) = 5$ but $-T(\mathbf{v}) = -5$. **Not linear.**
>
> (e) $T(x, y, z) = x - 2y + 5z$, from $\mathbb{R}^3$ to $\mathbb{R}$. It is multiplication by the 1 by 3 matrix $\begin{bmatrix}1 & -2 & 5\end{bmatrix}$. **Linear.**

The figure below applies four maps to the same house, as on the cover of Strang's textbook. The point of drawing a whole house is that a linear map shows what it does to *every* vector at once.

<!-- visual:f17-1 -->

In the figure, the top-left panel is the matrix $\begin{bmatrix}1 & 0\\ 0 & -1\end{bmatrix}$ from Lecture 30, which keeps the $x$-component and reverses the sign of $y$, so the house turns upside down. Look at how straight edges stay straight and how the origin never moves in the three linear panels. In the shifted panel the origin has moved, and that is the visible symptom of non-linearity.

## 17.3 A linear map is decided by what it does to a basis

How much must you tell someone so that they know $T(\mathbf{v})$ for *every* input $\mathbf{v}$? If $T$ were an arbitrary function you would have to list every output, infinitely many. Linearity makes the list short. This is the key observation of Lecture 30.

> **Theorem 17.2 (a linear map is determined by its values on a basis)**
>
> Let $\mathbf{v}_1, \ldots, \mathbf{v}_n$ be a basis of the input space. If $T$ and $T'$ are linear and $T(\mathbf{v}_j) = T'(\mathbf{v}_j)$ for $j = 1, \ldots, n$, then $T = T'$. Moreover, any choice of output vectors $\mathbf{y}_1, \ldots, \mathbf{y}_n$ occurs: there is exactly one linear $T$ with $T(\mathbf{v}_j) = \mathbf{y}_j$.

**Proof.** Every input $\mathbf{v}$ can be written as $\mathbf{v} = c_1\mathbf{v}_1 + \cdots + c_n\mathbf{v}_n$, and in exactly one way (that is what a basis means, Chapter 6). By Theorem 17.1(b), $T(\mathbf{v}) = c_1T(\mathbf{v}_1) + \cdots + c_nT(\mathbf{v}_n)$, and the same expression with $T'$ gives the same vector. So $T(\mathbf{v}) = T'(\mathbf{v})$ for all $\mathbf{v}$.

For existence, define $T(\mathbf{v}) = c_1\mathbf{y}_1 + \cdots + c_n\mathbf{y}_n$ where $c_1, \ldots, c_n$ are the unique coordinates of $\mathbf{v}$. The basis vector $\mathbf{v}_j$ has coordinates $1$ in place $j$ and $0$ elsewhere, so $T(\mathbf{v}_j) = \mathbf{y}_j$ as required. For linearity, write $\mathbf{u} = \sum_j a_j\mathbf{v}_j$ and $\mathbf{w} = \sum_j b_j\mathbf{v}_j$. Then $c\mathbf{u} + d\mathbf{w} = \sum_j (ca_j + db_j)\mathbf{v}_j$, and by uniqueness the numbers $ca_j + db_j$ *are* the coordinates of $c\mathbf{u} + d\mathbf{w}$. Hence $T(c\mathbf{u} + d\mathbf{w}) = \sum_j (ca_j + db_j)\mathbf{y}_j = c\,T(\mathbf{u}) + d\,T(\mathbf{w})$. Uniqueness of this $T$ is the first part of the theorem. ∎

Strang says it in words: "If I know what the transformation does to every vector in a basis, then I know everything." The condition that the $\mathbf{v}_j$ be independent matters. If $\mathbf{v}_2 = 6\mathbf{v}_1$, knowing $T(\mathbf{v}_2)$ adds nothing, since it must be $6T(\mathbf{v}_1)$, and the two values are not free to be chosen separately.

> **Worked example 17.2: rebuilding a map from two values**
>
> A linear $T$ on $\mathbb{R}^2$ satisfies $T(1, 1) = (2, 0)$ and $T(1, -1) = (0, 4)$. The vectors $\mathbf{v}_1 = (1, 1)$ and $\mathbf{v}_2 = (1, -1)$ are independent, so they are a basis and $T$ is completely decided.
>
> To find $T(3, 1)$, write $(3, 1) = 2\mathbf{v}_1 + 1\mathbf{v}_2$ (check: $(2, 2) + (1, -1) = (3, 1)$). Then $T(3, 1) = 2(2, 0) + 1(0, 4) = (4, 4)$.
>
> To find the standard matrix we need $T(\mathbf{e}_1)$ and $T(\mathbf{e}_2)$. Since $\mathbf{e}_1 = \tfrac12(\mathbf{v}_1 + \mathbf{v}_2)$ and $\mathbf{e}_2 = \tfrac12(\mathbf{v}_1 - \mathbf{v}_2)$, we get $T(\mathbf{e}_1) = \tfrac12\big((2, 0) + (0, 4)\big) = (1, 2)$ and $T(\mathbf{e}_2) = \tfrac12\big((2, 0) - (0, 4)\big) = (1, -2)$. So $A = \begin{bmatrix}1 & 1\\ 2 & -2\end{bmatrix}$.
>
> Check: $A(3, 1) = (4, 4)$, $A(1, 1) = (2, 0)$, $A(1, -1) = (0, 4)$. All three agree with the data.

### Every linear map from R^n to R^m is a matrix

Theorem 17.2 with the *standard* basis gives the promised converse to "every matrix is linear". Lecture 30 announces it as "every linear transformation is associated with a matrix."

> **Theorem 17.3**
>
> If $T: \mathbb{R}^n \to \mathbb{R}^m$ is linear, let $A$ be the $m$ by $n$ matrix whose $j$-th column is $T(\mathbf{e}_j)$. Then $T(\mathbf{x}) = A\mathbf{x}$ for every $\mathbf{x}$ in $\mathbb{R}^n$.

**Proof.** The map $\mathbf{x} \mapsto A\mathbf{x}$ is linear, and it sends $\mathbf{e}_j$ to column $j$ of $A$, which is $T(\mathbf{e}_j)$. Two linear maps that agree on the basis $\mathbf{e}_1, \ldots, \mathbf{e}_n$ are equal by Theorem 17.2. ∎

So for maps between the spaces $\mathbb{R}^n$ and $\mathbb{R}^m$ with their usual coordinates, "linear transformation" and "matrix" are the same thing. Everything new in this chapter comes from *not* using the usual coordinates, or from spaces such as polynomials where there are no usual coordinates at all.

## 17.4 The matrix of a transformation in chosen bases

### Coordinates come from a basis

Take a vector space of dimension $n$ and a basis $\mathbf{v}_1, \ldots, \mathbf{v}_n$ for it. Every vector $\mathbf{x}$ is $\mathbf{x} = c_1\mathbf{v}_1 + \cdots + c_n\mathbf{v}_n$ in exactly one way. The numbers $c_1, \ldots, c_n$ are the **coordinates** of $\mathbf{x}$ in this basis, and we gather them in a column

$$
[\mathbf{x}]_V = \begin{bmatrix} c_1\\ \vdots\\ c_n\end{bmatrix}.
$$

The notation $[\mathbf{x}]_V$ is read "the coordinate vector of $\mathbf{x}$ with respect to the basis $V$". The letter $V$ also stands for the matrix whose columns are the basis vectors, so that $\mathbf{x} = V[\mathbf{x}]_V$ when the vectors live in $\mathbb{R}^n$. (A note on letters: in Section 17.2, $V$ and $W$ named the input and output *spaces*. From here on, plain capitals $U$, $V$, $W$ name *bases* and their matrices. When we need to name spaces again, in Section 17.6, we use script letters $\mathcal{U}$, $\mathcal{V}$, $\mathcal{W}$.) Strang's sentence to remember: coordinates come from a basis, and if you change the basis you change the coordinates. When someone writes $\mathbf{x} = (3, 2, 4)$ they silently mean the standard basis, and the coordinates sit in plain sight. With a different basis, for example eigenvectors, the same arrow has different coordinates.

> **Example.** In $\mathbb{R}^2$ take the basis $\mathbf{v}_1 = (1, 1)$, $\mathbf{v}_2 = (1, -1)$. The vector $\mathbf{x} = (3, 1)$ equals $2\mathbf{v}_1 + 1\mathbf{v}_2$, so $[\mathbf{x}]_V = (2, 1)$. The arrow is the same; the description changed.

### Two bases, one for inputs and one for outputs

Now let $T$ be linear from an $n$-dimensional input space to an $m$-dimensional output space. To describe $T$ with numbers we need coordinates for the input vectors and coordinates for the output vectors. The two spaces may be different, and even when they are the same space we are free to describe inputs and outputs in different bases. So we choose two bases:

- an input basis $\mathbf{v}_1, \ldots, \mathbf{v}_n$ for the inputs,
- an output basis $\mathbf{w}_1, \ldots, \mathbf{w}_m$ for the outputs.

We want a matrix $A$ that does to *coordinates* what $T$ does to *vectors*: feed it the input coordinates, and out come the output coordinates. In symbols, $A\,[\mathbf{x}]_V = [T(\mathbf{x})]_W$. Lecture 30 states the wish in words and then gives the recipe.

> **Key idea: the rule for the columns of A**
>
> Column $j$ of $A$ is the coordinate vector, in the output basis, of $T(\mathbf{v}_j)$. In other words, apply $T$ to the $j$-th input basis vector, expand the result in the output basis as $T(\mathbf{v}_j) = a_{1j}\mathbf{w}_1 + a_{2j}\mathbf{w}_2 + \cdots + a_{mj}\mathbf{w}_m$, and put the coefficients $a_{1j}, \ldots, a_{mj}$ down the $j$-th column.

**Why this is right.** Take the input $\mathbf{v}_1$. Its input coordinates are $(1, 0, \ldots, 0)$, and $A$ times that vector is the first column of $A$. By the recipe that column is $[T(\mathbf{v}_1)]_W$, exactly the output coordinates we want. The same works for $\mathbf{v}_2, \ldots, \mathbf{v}_n$. Now both sides of $A[\mathbf{x}]_V = [T(\mathbf{x})]_W$ are linear in $\mathbf{x}$ (taking coordinates is linear, by uniqueness of coordinates) and they agree on a basis, so by Theorem 17.2 they agree for every $\mathbf{x}$. Written out for $\mathbf{x} = c_1\mathbf{v}_1 + \cdots + c_n\mathbf{v}_n$:

$$
T(\mathbf{x}) = c_1T(\mathbf{v}_1) + \cdots + c_nT(\mathbf{v}_n) = \sum_{j} c_j \sum_{i} a_{ij}\mathbf{w}_i = \sum_i \Big(\sum_j a_{ij}c_j\Big)\mathbf{w}_i ,
$$

and the bracket is the $i$-th entry of $A\mathbf{c}$. ∎

We write this matrix $A_{V \to W}$ when the bases need to be named. It exists, it is unique for the chosen bases, and it changes when the bases change.

### A formula when the vectors live in R^n and R^m

Suppose $T(\mathbf{x}) = A_{\text{std}}\mathbf{x}$ with the usual coordinates, input basis matrix $V$ ($n$ by $n$, columns $\mathbf{v}_j$) and output basis matrix $W$ ($m$ by $m$, columns $\mathbf{w}_i$). Then $[\mathbf{x}]_V = V^{-1}\mathbf{x}$ and $[T\mathbf{x}]_W = W^{-1}T\mathbf{x}$, so

$$
A_{V \to W}\,[\mathbf{x}]_V = [T\mathbf{x}]_W
\quad\Longrightarrow\quad
A_{V \to W}\,V^{-1}\mathbf{x} = W^{-1}A_{\text{std}}\,\mathbf{x}
\quad\Longrightarrow\quad
A_{V \to W} = W^{-1}A_{\text{std}}\,V .
$$

The middle step holds for every $\mathbf{x}$, hence the matrices on the two sides are equal. The formula says: first convert input coordinates to ordinary vectors ($V$), then apply $T$ ($A_{\text{std}}$), then convert the result into output coordinates ($W^{-1}$). Read from right to left it is the same chain of events.

> **Worked example 17.3: different input and output bases**
>
> Let $T(x, y) = (x + 2y,\ 3x + 4y)$, so $A_{\text{std}} = \begin{bmatrix}1 & 2\\ 3 & 4\end{bmatrix}$. Choose input basis $\mathbf{v}_1 = (1, 1)$, $\mathbf{v}_2 = (1, -1)$ and output basis $\mathbf{w}_1 = (1, 0)$, $\mathbf{w}_2 = (1, 1)$.
>
> Column 1: $T(\mathbf{v}_1) = (3, 7)$. Write it as $a\mathbf{w}_1 + b\mathbf{w}_2 = (a + b,\ b)$. The second entry gives $b = 7$, the first $a = 3 - 7 = -4$. Column 1 is $(-4, 7)$.
>
> Column 2: $T(\mathbf{v}_2) = (-1, -1) = 0\,\mathbf{w}_1 - 1\,\mathbf{w}_2$. Column 2 is $(0, -1)$. So $A_{V \to W} = \begin{bmatrix}-4 & 0\\ 7 & -1\end{bmatrix}$.
>
> Cross-check with the formula: $W = \begin{bmatrix}1 & 1\\ 0 & 1\end{bmatrix}$, $W^{-1} = \begin{bmatrix}1 & -1\\ 0 & 1\end{bmatrix}$, $A_{\text{std}}V = \begin{bmatrix}3 & -1\\ 7 & -1\end{bmatrix}$, and $W^{-1}A_{\text{std}}V = \begin{bmatrix}-4 & 0\\ 7 & -1\end{bmatrix}$.
>
> Sanity check on a vector: $\mathbf{x} = (3, 1)$ has $[\mathbf{x}]_V = (2, 1)$. Then $A_{V \to W}(2, 1) = (-8, 13)$. Directly, $T(3, 1) = (5, 13)$, and $(5, 13) = -8\,\mathbf{w}_1 + 13\,\mathbf{w}_2 = (-8 + 13,\ 13)$. Both routes give the same output.

### The projection example: the choice of basis is the whole story

Lecture 30 takes the projection onto a line and uses *the same* basis for inputs and outputs: a unit vector on the line and a unit vector perpendicular to it. The projection leaves the first alone, so $T(\mathbf{v}_1) = \mathbf{v}_1 = 1\mathbf{v}_1 + 0\mathbf{v}_2$, and kills the second, $T(\mathbf{v}_2) = \mathbf{0}$. The columns are $(1, 0)$ and $(0, 0)$, so the matrix is $\begin{bmatrix}1 & 0\\ 0 & 0\end{bmatrix}$. In coordinates $(c_1, c_2) \mapsto (c_1, 0)$.

Strang then redoes it for the 45° line in the standard basis. There the matrix is the familiar projection matrix $P = \dfrac{\mathbf{a}\mathbf{a}^{\mathsf T}}{\mathbf{a}^{\mathsf T}\mathbf{a}}$ from Chapter 8, with $\mathbf{a} = (1, 1)$.

> **Worked example 17.4: one projection, three matrices**
>
> $T$ projects the plane onto the line through $(1, 1)$.
>
> *Standard basis.* $P = \dfrac{1}{2}\begin{bmatrix}1 & 1\\ 1 & 1\end{bmatrix}$. The input $(1, 0)$ goes to $(\tfrac12, \tfrac12)$ and so does $(0, 1)$ (Lecture 30 checks exactly these two).
>
> *Eigenvector basis* $\mathbf{v}_1 = (1, 1)$, $\mathbf{v}_2 = (1, -1)$. $T(\mathbf{v}_1) = \mathbf{v}_1$ and $T(\mathbf{v}_2) = \mathbf{0}$, so the matrix is $\begin{bmatrix}1 & 0\\ 0 & 0\end{bmatrix}$. It is diagonal, its diagonal entries are the eigenvalues 1 and 0, and now one can read off $P^2 = P$ at a glance (because $1^2 = 1$ and $0^2 = 0$).
>
> *A careless basis* $\mathbf{b}_1 = (1, 0)$, $\mathbf{b}_2 = (1, 1)$. $T(\mathbf{b}_1) = (\tfrac12, \tfrac12) = 0\,\mathbf{b}_1 + \tfrac12\mathbf{b}_2$ and $T(\mathbf{b}_2) = \mathbf{b}_2$. The columns are $(0, \tfrac12)$ and $(0, 1)$, giving the matrix $\begin{bmatrix}0 & 0\\ \tfrac12 & 1\end{bmatrix}$.
>
> Three matrices, one transformation. The last one is neither symmetric nor diagonal, though it still satisfies $A^2 = A$. All three have trace 1 and determinant 0. That invariance is no accident (Section 17.7).

<!-- visual:f17-2 -->

The figure draws the sample input $\mathbf{x} = (3, 1)$ and its image $(2, 2)$ in both descriptions. On the left the grid is the standard one and the matrix is full. On the right the grid is built from $\mathbf{v}_1$ and $\mathbf{v}_2$: the input has coordinates $(2, 1)$, the output $(2, 0)$, and the matrix simply deletes the second coordinate. Watch that the arrows in the plane do not move between panels. Only the grid lines, and therefore the numbers, do.

Strang's summary (Lecture 30): for a transformation that has eigenvectors, the eigenvector basis is the good basis, and it gives the diagonal matrix $\Lambda$ of eigenvalues. Section 17.7 proves that claim after we have met the derivative and the composition of transformations.

## 17.5 Differentiation is a linear transformation

The word "vector" in Chapter 4 meant anything you can add and multiply by scalars, and functions qualify. So the framework above applies to spaces of functions, and the best example is the one Strang closes Lecture 30 with: the derivative.

Let $P_n$ denote the space of polynomials of degree at most $n$, that is, all expressions $c_0 + c_1x + \cdots + c_nx^n$. It has dimension $n + 1$ and basis $1, x, x^2, \ldots, x^n$. The derivative $D = \dfrac{d}{dx}$ sends a polynomial of degree at most $n$ to one of degree at most $n - 1$, and it is linear: $D(cf + dg) = cDf + dDg$. Strang's comment is that if the derivative were not linear, taking derivatives would "take forever". We can differentiate any function built from a short list ($\sin x$, $\cos x$, $e^x$, powers) because we differentiate the pieces and combine the answers.

Take $D: P_2 \to P_1$ with input basis $1, x, x^2$ and output basis $1, x$. Apply the column rule of Section 17.4:

- $D(1) = 0 = 0\cdot 1 + 0\cdot x$, so column 1 is $(0, 0)$.
- $D(x) = 1 = 1\cdot 1 + 0\cdot x$, so column 2 is $(1, 0)$.
- $D(x^2) = 2x = 0\cdot 1 + 2\cdot x$, so column 3 is $(0, 2)$.

$$
A_D = \begin{bmatrix}0 & 1 & 0\\ 0 & 0 & 2\end{bmatrix}.
$$

This is the matrix Strang writes: the input $c_1 + c_2x + c_3x^2$ has coordinates $(c_1, c_2, c_3)$, and the output $c_2 + 2c_3x$ has coordinates $(c_2, 2c_3)$.

> **Worked example 17.5: differentiating by matrix multiplication**
>
> Differentiate $f(x) = 4 + 3x - 5x^2$. Its coordinates are $(4, 3, -5)$, and
>
> $A_D\begin{bmatrix}4\\ 3\\ -5\end{bmatrix} = \begin{bmatrix}0\cdot 4 + 1\cdot 3 + 0\cdot(-5)\\ 0\cdot 4 + 0\cdot 3 + 2\cdot(-5)\end{bmatrix} = \begin{bmatrix}3\\ -10\end{bmatrix}$,
>
> which are the coordinates of $3 - 10x$. Direct differentiation gives $f'(x) = 3 - 10x$. The matrix and the calculus agree.
>
> *Nullspace and column space.* The matrix has rank 2 and a one-dimensional nullspace spanned by $(1, 0, 0)$, the polynomial $1$. That is the familiar statement that the derivative of a polynomial is zero exactly when it is constant. The column space is all of $\mathbb{R}^2$, which says every polynomial of degree at most 1 is the derivative of something in $P_2$. The count $3 = 2 + 1$ (dimension of input $=$ rank $+$ dimension of the nullspace) is the rank-nullity count of Chapter 6 in a setting with no "arrows" in sight.
>
> *A different input basis.* Keep the output basis $1, x$ but take input basis $1,\ 1 + x,\ 1 + x + x^2$. Then $D(1) = 0$, $D(1 + x) = 1$, and $D(1 + x + x^2) = 1 + 2x$. The columns are $(0, 0)$, $(1, 0)$, $(1, 2)$:
>
> $\begin{bmatrix}0 & 1 & 1\\ 0 & 0 & 2\end{bmatrix}$.
>
> The same derivative, a different matrix. The input $f = 4 + 3x - 5x^2$ has coordinates in the new basis: $f = a\cdot 1 + b(1 + x) + c(1 + x + x^2)$ forces $c = -5$, then $b + c = 3$ gives $b = 8$, then $a + b + c = 4$ gives $a = 1$. Check: $1 + 8(1 + x) - 5(1 + x + x^2) = 4 + 3x - 5x^2$. Applying the new matrix to $(1, 8, -5)$ gives $(8 - 5,\ -10) = (3, -10)$, the same output coordinates as before.

### Functions that are not polynomials

The recipe needs only a basis, so it works for any finite list of independent functions that is closed under differentiation. Problem Set 10 (Section 8.5, Problem 12) asks for the differentiation matrix on the five functions $1, \cos x, \sin x, \cos 2x, \sin 2x$, the first terms of a Fourier series (Chapter 12). The derivatives are $(1)' = 0$, $(\cos x)' = -\sin x$, $(\sin x)' = \cos x$, $(\cos 2x)' = -2\sin 2x$, $(\sin 2x)' = 2\cos 2x$, and each is a combination of the five. Following the column rule, column $j$ holds the coordinates of the derivative of function $j$:

$$
D = \begin{bmatrix}0 & 0 & 0 & 0 & 0\\ 0 & 0 & 1 & 0 & 0\\ 0 & -1 & 0 & 0 & 0\\ 0 & 0 & 0 & 0 & 2\\ 0 & 0 & 0 & -2 & 0\end{bmatrix}.
$$

Check the second column, which belongs to $\cos x$: its entry in row 3 is $-1$, and row 3 is the coefficient of $\sin x$, matching $(\cos x)' = -\sin x$. The answer key printed for that problem shows the transpose of this matrix, because it writes each derivative as a *row*. Both arrangements record the same five derivatives; with the column rule used throughout this chapter, the matrix above is the one that multiplies coordinate columns correctly. The matrix is skew-symmetric, $D^{\mathsf T} = -D$, and $D^2 = \operatorname{diag}(0, -1, -1, -4, -4)$ because differentiating twice turns $\cos kx$ and $\sin kx$ into $-k^2$ times themselves. So all five basis functions are eigenvectors of $D^2$, with eigenvalues $0, -1, -1, -4, -4$. Apart from the constant function, they are *not* eigenvectors of $D$ itself, since $D$ turns $\cos x$ into $-\sin x$, a different direction. The eigenvalues of $D$ follow from those of $D^2$. If $D\mathbf{v} = \lambda\mathbf{v}$, then $D^2\mathbf{v} = \lambda^2\mathbf{v}$, so $\lambda^2$ is one of $0, -1, -4$ and $\lambda$ is one of $0, \pm i, \pm 2i$. All five occur. The constant function gives 0, and $\cos kx + i\sin kx = e^{ikx}$ has derivative $ik\,e^{ikx}$, which gives $ik$, and similarly $-ik$ for $\cos kx - i\sin kx$. These complex eigenvalues are the frequencies of the Fourier series.

## 17.6 Composition, inverses and why matrices multiply the way they do

Two transformations can be performed one after the other. If $T$ takes the space $\mathcal{U}$ to the space $\mathcal{V}$ and $S$ takes $\mathcal{V}$ to $\mathcal{W}$, the **composition** $S \circ T$ takes $\mathcal{U}$ to $\mathcal{W}$ by $(S \circ T)(\mathbf{u}) = S(T(\mathbf{u}))$. It is linear: $S(T(c\mathbf{u} + d\mathbf{u}')) = S(cT\mathbf{u} + dT\mathbf{u}') = cS(T\mathbf{u}) + dS(T\mathbf{u}')$, using the linearity of $T$ and then of $S$.

> **Theorem 17.4 (matrix of a composition)**
>
> Choose bases $U$, $V$, $W$ for the three spaces $\mathcal{U}$, $\mathcal{V}$, $\mathcal{W}$. If $A$ is the matrix of $T$ from basis $U$ to basis $V$, and $B$ is the matrix of $S$ from basis $V$ to basis $W$, then the matrix of $S \circ T$ from $U$ to $W$ is the product $BA$.

**Proof.** For every $\mathbf{u}$, $[S(T\mathbf{u})]_W = B\,[T\mathbf{u}]_V = B\,A\,[\mathbf{u}]_U$. The matrix that turns $[\mathbf{u}]_U$ into $[(S \circ T)\mathbf{u}]_W$ for every $\mathbf{u}$ is unique (it is determined by its action on the basis coordinates, by Theorem 17.2), so it is $BA$. ∎

Note the order: the transformation applied first sits *on the right*, next to the vector, exactly as in $B(A\mathbf{x})$. Note also that the basis $V$ for the middle space must be the *same* in both matrices. Strang ends Lecture 30 with this remark: matrix multiplication really came from linear transformations, because the product of two matrices is the matrix of the product of the two transformations.

> **Worked example 17.6: composing a rotation and a reflection**
>
> Let $T$ be rotation by 90° counter-clockwise, $R = \begin{bmatrix}0 & -1\\ 1 & 0\end{bmatrix}$ (columns are $T(\mathbf{e}_1) = (0, 1)$ and $T(\mathbf{e}_2) = (-1, 0)$), and let $S$ be reflection in the $x$-axis, $F = \begin{bmatrix}1 & 0\\ 0 & -1\end{bmatrix}$, the matrix from the house picture. "Rotate, then reflect" has matrix
>
> $FR = \begin{bmatrix}1 & 0\\ 0 & -1\end{bmatrix}\begin{bmatrix}0 & -1\\ 1 & 0\end{bmatrix} = \begin{bmatrix}0 & -1\\ -1 & 0\end{bmatrix}$.
>
> Test on $(2, 1)$: rotation gives $(-1, 2)$, reflection gives $(-1, -2)$; and $FR(2, 1) = (-1, -2)$. The other order, "reflect, then rotate", has matrix $RF = \begin{bmatrix}0 & 1\\ 1 & 0\end{bmatrix}$, which sends $(2, 1)$ to $(1, 2)$. So $FR \neq RF$: the order of transformations matters, and that is the geometric reason why matrix multiplication is not commutative.
>
> Rotation by 45° applied twice must be rotation by 90°. With $R_{45} = \tfrac{\sqrt2}{2}\begin{bmatrix}1 & -1\\ 1 & 1\end{bmatrix}$ the product is $\tfrac12\begin{bmatrix}1 - 1 & -1 - 1\\ 1 + 1 & -1 + 1\end{bmatrix} = \begin{bmatrix}0 & -1\\ 1 & 0\end{bmatrix} = R$, as it should.

**Inverses.** Suppose $T$ from an $n$-dimensional space to itself (or to another $n$-dimensional space) has a matrix $A$ that is invertible. The transformation with matrix $A^{-1}$, going from the output basis back to the input basis, satisfies $A^{-1}A = I$, and by Theorem 17.4 the composition has matrix $I$, so it returns every vector to itself. The matrix of the inverse transformation is the inverse matrix. Strang states this in the lecture and we adopt it. It also explains the earlier fact that $A$ is invertible exactly when its columns are independent: the transformation can only be undone if no two inputs are sent to the same output.

The derivative shows what happens when it fails. Let $I_{\int}: P_1 \to P_2$ be integration from 0 to $x$, $\int_0^x f(t)\,dt$. On the bases $1, x$ and $1, x, x^2$: $1 \mapsto x$, $x \mapsto \tfrac12x^2$, so

$$
A_{\int} = \begin{bmatrix}0 & 0\\ 1 & 0\\ 0 & \tfrac12\end{bmatrix}.
$$

> **Worked example 17.7: one-sided inverse**
>
> Multiply the derivative matrix by the integration matrix: $A_D A_{\int} = \begin{bmatrix}0 & 1 & 0\\ 0 & 0 & 2\end{bmatrix}\begin{bmatrix}0 & 0\\ 1 & 0\\ 0 & \tfrac12\end{bmatrix} = \begin{bmatrix}1 & 0\\ 0 & 1\end{bmatrix}$. Integrate and then differentiate: you get the function back. In the other order $A_{\int}A_D = \begin{bmatrix}0 & 0\\ 1 & 0\\ 0 & \tfrac12\end{bmatrix}\begin{bmatrix}0 & 1 & 0\\ 0 & 0 & 2\end{bmatrix} = \begin{bmatrix}0 & 0 & 0\\ 0 & 1 & 0\\ 0 & 0 & 1\end{bmatrix}$, which is the identity with its first entry deleted: differentiating first destroys the constant term, and integrating cannot bring it back. The derivative has a right-inverse but no inverse, and the 2 by 3 shape of $A_D$ already told us so.

**The identity transformation in two bases.** Take $T(\mathbf{x}) = \mathbf{x}$ and use basis $V$ for the input and basis $W$ for the output. Its matrix is not $I$: column $j$ is the coordinate vector of $\mathbf{v}_j$ in the basis $W$. For vectors of $\mathbb{R}^n$ the formula of Section 17.4 gives $W^{-1}IV = W^{-1}V$. This matrix converts coordinates in one basis into coordinates in the other, and the next section builds on it.

## 17.7 Change of basis and similar matrices

### New coordinates for the same vector

Let $M$ be an invertible $n$ by $n$ matrix whose columns $\mathbf{m}_1, \ldots, \mathbf{m}_n$ are a new basis of $\mathbb{R}^n$. A vector with standard coordinates $\mathbf{x}$ and new coordinates $\mathbf{c}$ satisfies

$$
\mathbf{x} = M\mathbf{c}, \qquad \mathbf{c} = M^{-1}\mathbf{x}.
$$

The first equation says that $\mathbf{c}$ lists how much of each new basis vector is in $\mathbf{x}$, which is the definition of coordinates written as a matrix product (Lecture 31 writes the pixel vector as $P = Wc$ and finds the coefficients as $c = W^{-1}P$). The second is the step to solve for $\mathbf{c}$. In practice the change of basis is a *linear system* $M\mathbf{c} = \mathbf{x}$, and a basis is good only if this system can be solved quickly. Remember this; it returns in Section 17.9.

> **Worked example 17.8: new coordinates**
>
> Let $\mathbf{m}_1 = (2, 1)$, $\mathbf{m}_2 = (1, 1)$ and $\mathbf{x} = (5, 1)$. Here $M = \begin{bmatrix}2 & 1\\ 1 & 1\end{bmatrix}$ has determinant $1$ and $M^{-1} = \begin{bmatrix}1 & -1\\ -1 & 2\end{bmatrix}$. So $\mathbf{c} = M^{-1}\mathbf{x} = (5 - 1,\ -5 + 2) = (4, -3)$. Check: $4(2, 1) - 3(1, 1) = (8 - 3,\ 4 - 3) = (5, 1)$.

If you have coordinates $[\mathbf{x}]_V$ in one non-standard basis and want coordinates in another basis $W$, go through the standard coordinates: $[\mathbf{x}]_W = W^{-1}V[\mathbf{x}]_V$. This is the matrix of the identity transformation from the end of Section 17.6.

### New matrix for the same transformation

Now a transformation $T$ from $\mathbb{R}^n$ to itself, with standard matrix $A$. Use the *same* new basis $M$ for inputs and outputs. By the formula of Section 17.4 with $V = W = M$:

> **Theorem 17.5 (change of basis for a transformation)**
>
> The matrix of $T$ in the basis given by the columns of $M$ is $B = M^{-1}AM$. It satisfies $B[\mathbf{x}]_M = [A\mathbf{x}]_M$ for every $\mathbf{x}$.

**Reading the formula.** From right to left: $M$ converts new coordinates into ordinary ones, $A$ applies the transformation, $M^{-1}$ converts the answer back into new coordinates. Every vector got new coordinates (by $M^{-1}$), and every transformation got a new matrix (by $M^{-1}AM$), and, as Lecture 31 notes, the same matrix $M$ does both jobs: it is the change-of-basis matrix for vectors and the matrix in the similarity for transformations.

Matrices related in this way have a name. Two square matrices $A$ and $B$ are **similar** if $B = M^{-1}AM$ for some invertible $M$. Theorem 17.5 says: *the matrices of one transformation in different bases are similar* (Lecture 31 states this conclusion). The converse also holds: if $B = M^{-1}AM$, then $B$ is the matrix of $\mathbf{x} \mapsto A\mathbf{x}$ in the basis formed by the columns of $M$, which is Theorem 17.5 read backwards. Chapter 15 studies the family of matrices similar to a given one in depth; here is the part we need.

> **Theorem 17.6 (what similar matrices share)**
>
> If $B = M^{-1}AM$, then (a) $A$ and $B$ have the same characteristic polynomial, hence the same eigenvalues, trace and determinant. (b) If $A\mathbf{x} = \lambda\mathbf{x}$ then $B(M^{-1}\mathbf{x}) = \lambda(M^{-1}\mathbf{x})$. (c) $B^k = M^{-1}A^kM$ for every $k$, so $A^k \to 0$ if and only if $B^k \to 0$.

**Proof.** (a) $B - \lambda I = M^{-1}AM - \lambda M^{-1}M = M^{-1}(A - \lambda I)M$, so $\det(B - \lambda I) = \det M^{-1}\det(A - \lambda I)\det M = \det(A - \lambda I)$, using $\det M^{-1}\det M = 1$. Eigenvalues are the roots of this polynomial; the trace and determinant are, up to sign, two of its coefficients (Chapter 11). (b) $B(M^{-1}\mathbf{x}) = M^{-1}AMM^{-1}\mathbf{x} = M^{-1}A\mathbf{x} = \lambda M^{-1}\mathbf{x}$, and $M^{-1}\mathbf{x} \neq \mathbf{0}$ because $\mathbf{x} \neq \mathbf{0}$ and $M^{-1}$ is invertible. (c) $B^2 = M^{-1}AMM^{-1}AM = M^{-1}A^2M$, and by induction $B^k = M^{-1}A^kM$. If $A^k \to 0$, every entry of $M^{-1}A^kM$ is a fixed linear combination of entries of $A^k$, so it also tends to 0; the same argument, with the roles exchanged, gives the converse. ∎

Part (b) says that eigenvectors are *not* shared: they are the same arrows, described by different coordinates. Part (a) is the reason why Strang insists that the eigenvalues belong to the transformation and not to a particular matrix. The final exam of 18.06 asks for the statement (c); its official answer goes through eigenvalues, ours is a direct proof.

> **Worked example 17.9: one transformation, three matrices**
>
> Let $A = \begin{bmatrix}1 & 2\\ 3 & 0\end{bmatrix}$. Its characteristic polynomial is $\lambda^2 - \lambda - 6 = (\lambda - 3)(\lambda + 2)$, so the eigenvalues are 3 and $-2$. For $\lambda = 3$: $A - 3I = \begin{bmatrix}-2 & 2\\ 3 & -3\end{bmatrix}$, an eigenvector is $(1, 1)$. For $\lambda = -2$: $A + 2I = \begin{bmatrix}3 & 2\\ 3 & 2\end{bmatrix}$, an eigenvector is $(2, -3)$.
>
> *A basis that is only half good.* Take $M_1 = \begin{bmatrix}1 & 0\\ 1 & 1\end{bmatrix}$, whose first column is the eigenvector $(1, 1)$ and whose second is the unrelated vector $(0, 1)$. Then $AM_1 = \begin{bmatrix}3 & 2\\ 3 & 0\end{bmatrix}$ and $M_1^{-1} = \begin{bmatrix}1 & 0\\ -1 & 1\end{bmatrix}$, so $B_1 = M_1^{-1}AM_1 = \begin{bmatrix}3 & 2\\ 0 & -2\end{bmatrix}$. Triangular: the first column is $(3, 0)$ because the first basis vector is an eigenvector. The eigenvalues sit on the diagonal.
>
> *The eigenvector basis.* $S = \begin{bmatrix}1 & 2\\ 1 & -3\end{bmatrix}$, with $\det S = -5$ and $S^{-1} = \tfrac15\begin{bmatrix}3 & 2\\ 1 & -1\end{bmatrix}$. Then $AS = \begin{bmatrix}3 & -4\\ 3 & 6\end{bmatrix}$ and
>
> $S^{-1}AS = \tfrac15\begin{bmatrix}3\cdot 3 + 2\cdot 3 & 3\cdot(-4) + 2\cdot 6\\ 1\cdot 3 - 1\cdot 3 & 1\cdot(-4) - 1\cdot 6\end{bmatrix} = \begin{bmatrix}3 & 0\\ 0 & -2\end{bmatrix}$.
>
> Check Theorem 17.6: all three matrices have trace $1 = 3 + (-2)$ and determinant $-6 = 3\cdot(-2)$.

### The eigenvector basis makes the matrix diagonal

The calculation above is an instance of the principal conclusion of Lecture 30 and Lecture 31, which we now state and prove.

> **Theorem 17.7 (eigenvector bases diagonalize)**
>
> Let $T$ be linear from an $n$-dimensional space to itself and let $\mathbf{v}_1, \ldots, \mathbf{v}_n$ be a basis. The matrix of $T$ in this basis (the same basis for input and output) is diagonal if and only if every $\mathbf{v}_j$ is an eigenvector of $T$. In that case the diagonal entries are the eigenvalues, $\Lambda = \operatorname{diag}(\lambda_1, \ldots, \lambda_n)$.

**Proof.** Column $j$ of the matrix holds the coordinates of $T(\mathbf{v}_j)$. If $T(\mathbf{v}_j) = \lambda_j\mathbf{v}_j$, then $T(\mathbf{v}_j)$ is already written in the basis: $\lambda_j$ times the $j$-th basis vector and 0 times the others, so column $j$ is $\lambda_j$ in position $j$ and zeros elsewhere. Doing this for each $j$ gives a diagonal matrix. Conversely, if the matrix is diagonal with entries $d_j$, column $j$ says $T(\mathbf{v}_j) = d_j\mathbf{v}_j$, so $\mathbf{v}_j$ is an eigenvector with eigenvalue $d_j$. ∎

With $T(\mathbf{x}) = A\mathbf{x}$ and the eigenvectors collected as the columns of $S$, Theorem 17.5 reads $S^{-1}AS = \Lambda$, which is $A = S\Lambda S^{-1}$ from Chapter 11. So diagonalization *is* a change of basis, and the eigenvalue and eigenvector facts of Chapter 11 are statements about the one basis in which a transformation is as simple as it can be. In Strang's words: the eigenvector basis is the good basis, though for image processing finding it would cost too much, so one uses a cheaper basis like wavelets or Fourier.

Three limits are worth stating plainly.

- **Not every matrix has an eigenvector basis.** The shear $\begin{bmatrix}1 & 1\\ 0 & 1\end{bmatrix}$ has only one eigenvector direction, so no basis diagonalizes it. The best one can do is the Jordan form of Chapter 15.
- **Real matrices may need complex eigenvectors.** A rotation by 90° has no real eigenvector; its eigenbasis is complex (Chapter 14).
- **A diagonal matrix in an orthonormal basis is better still.** If the new basis is orthonormal, $M = Q$ with $Q^{-1} = Q^{\mathsf T}$, and $B = Q^{\mathsf T}AQ$ needs no inversion. For a symmetric $A$ an orthonormal eigenbasis always exists (Chapter 13). Section 17.9 uses the orthonormal half of this idea: the Haar basis is not an eigenvector basis, but because it is orthogonal, changing to it needs no inversion.

<!-- visual:i17-1 -->

In the interactive, the transformation is fixed and you choose the basis. Start with the standard basis, where the matrix of the transformation is $A$ itself. Move the basis vectors and watch $M^{-1}AM$ change while the trace and determinant stay put. Then press the eigenvector button and see the diagonal matrix of Worked example 17.9. If you make the two basis vectors parallel the program will tell you that they no longer form a basis.

## 17.8 An image is a vector, and the standard basis is a poor description

Return to the problem of Section 17.1. A black and white image of $512 \times 512$ pixels gives a vector $\mathbf{x}$ in $\mathbb{R}^n$ with $n = 512^2 = 262{,}144$. Each entry is a grey level from 0 to 255, which is $2^8$ possibilities, or 8 bits (Lecture 31). Stored plainly that is $262{,}144 \times 8 = 2{,}097{,}152$ bits, or $262{,}144$ bytes; a colour picture needs three numbers per pixel and so $786{,}432$ bytes. Satellites, climate models and video cameras produce such pictures by the million.

Some compression is *lossless*: it exploits redundancy and recovers every bit. Lecture 31 concentrates on the other kind, *lossy* compression, which deliberately discards information that the eye is unlikely to miss.

The numbers in the standard basis are the **pixel values**: $x_i$ is the grey level of pixel $i$. They are the coordinates of the picture with respect to the standard basis $\mathbf{e}_1, \ldots, \mathbf{e}_n$, where $\mathbf{e}_i$ is the image with grey level 1 at pixel $i$ and 0 (black) everywhere else. Strang's observation is that this basis ignores a plain fact about pictures: neighbouring pixels tend to have nearly the same grey level. A blue shirt is a few hundred pixels with values like 121, 124, 123, and a blank blackboard is tens of thousands of almost identical numbers. Telling someone such an image pixel by pixel is wasteful, and "the standard basis is lousy" for it.

What basis would be better? Lecture 31 starts with simple candidates in $\mathbb{R}^n$:

- the **all-ones vector** $(1, 1, \ldots, 1)$. One coefficient of this vector describes a solid image completely;
- the **checkerboard** vector $(1, -1, 1, -1, \ldots)$, which would carry the whole signal of a checkerboard image;
- a vector with **half ones and half minus ones**, for an image dark on one side and bright on the other.

A real picture is a mix: mostly smooth with a few edges. The coefficient of the all-ones vector is large (the average brightness), those of the slowly varying vectors are moderate, and those of the very fast alternating vectors are tiny. Strang calls the choice of basis "a billion-dollar decision", and notes that the television and film industries have preferred different answers.

> **Key idea: the two steps of lossy compression**
>
> 1. *Change basis* (lossless). From the pixel vector $\mathbf{x}$ compute the coefficient vector $\mathbf{c}$ of the same image in a better basis. No information is lost: $\mathbf{x}$ can be recovered exactly from $\mathbf{c}$.
> 2. *Threshold* (lossy). Set the small coefficients to zero, keeping $\hat{\mathbf{c}}$ with many zeros. Store only what is left, and rebuild an approximate picture $\hat{\mathbf{x}}$ from the surviving terms.

In Lecture 31's account of JPEG, the image is broken into $8 \times 8$ blocks. Each block is 64 pixels and the change of basis happens in $\mathbb{R}^{64}$: 64 pixels go in, 64 coefficients come out, and after thresholding perhaps only two or three coefficients are nonzero. "From sixty-four down to three," Strang says, is a compression of 21 to 1. For a $512 \times 512$ image there are $(512/8)^2 = 4096$ blocks. Keeping 3 coefficients per block means $12{,}288$ numbers in place of $262{,}144$, and $64/3 \approx 21.3$.

Do not read "21 to 1" as a promise. It depends on the picture: smooth images compress a lot and a photograph of noise hardly at all. Also the coefficients must be *recorded*, along with their positions, which costs something; Exercise 15 estimates the effect.

## 17.9 The Haar wavelet basis

### Definition for R^8

Strang describes the wavelet basis, "the competition for Fourier", in the case of eight pixels in one row. We write the eight vectors as columns of a matrix $H$. The first is all ones. The rest come in levels, from coarse to fine:

$$
H = \begin{bmatrix}
1 & 1 & 1 & 0 & 1 & 0 & 0 & 0\\
1 & 1 & 1 & 0 & -1 & 0 & 0 & 0\\
1 & 1 & -1 & 0 & 0 & 1 & 0 & 0\\
1 & 1 & -1 & 0 & 0 & -1 & 0 & 0\\
1 & -1 & 0 & 1 & 0 & 0 & 1 & 0\\
1 & -1 & 0 & 1 & 0 & 0 & -1 & 0\\
1 & -1 & 0 & -1 & 0 & 0 & 0 & 1\\
1 & -1 & 0 & -1 & 0 & 0 & 0 & -1
\end{bmatrix}.
$$

Check the columns against the description in the lecture. Column 1 is eight ones. Column 2 is four ones and four minus ones. Columns 3 and 4 hold two ones and two minus ones with four zeros (first on the left half, then on the right half). Columns 5 to 8 are $(1, -1)$ placed on each of the four neighbouring pairs of pixels, the rest zeros. We write $\mathbf{h}_1, \ldots, \mathbf{h}_8$ for the columns. The **Haar basis** is the simplest wavelet basis, with the single-jump vectors you see here. (Beyond the course: the name is that of the mathematician Alfred Haar, who introduced these functions in 1910.)

<!-- visual:f17-3 -->

The figure draws each of the eight columns as a bar chart over the eight pixel positions. Notice the three levels: one vector spreads over all eight pixels, two over four pixels each, four over two pixels each. Coarse vectors answer the question "how bright is this region overall?", and fine vectors answer "how different are these two neighbours?". Everything a row of eight pixels can say is some combination of those two kinds of statements.

### The eight vectors are orthogonal

A basis is only a basis if the eight vectors are independent. The Haar vectors are better than that: they are mutually orthogonal, as Strang points out ("take the dot product... you get four plus ones and four minus ones").

> **Theorem 17.8 (the Haar vectors are orthogonal)**
>
> For $j \neq k$, $\mathbf{h}_j \cdot \mathbf{h}_k = 0$. The squared lengths are $\|\mathbf{h}_1\|^2 = \|\mathbf{h}_2\|^2 = 8$, $\|\mathbf{h}_3\|^2 = \|\mathbf{h}_4\|^2 = 4$ and $\|\mathbf{h}_5\|^2 = \cdots = \|\mathbf{h}_8\|^2 = 2$.

**Proof.** The lengths are counts of nonzero entries, each $\pm 1$. For the dot products, take two different vectors. Either their nonzero entries sit in disjoint sets of positions, in which case every product is $0$; or the support of one lies inside a stretch where the other is *constant* (all $+1$ or all $-1$). Then the dot product is $\pm$ the sum of the entries of the first vector, and every vector except $\mathbf{h}_1$ has as many $+1$ as $-1$ entries, so the sum is zero. This covers $\mathbf{h}_1$ against any other vector (the others sum to zero), $\mathbf{h}_2$ against $\mathbf{h}_3, \ldots, \mathbf{h}_8$ (each of those lies entirely in the first half, where $\mathbf{h}_2$ is $+1$, or entirely in the second half, where it is $-1$), $\mathbf{h}_3$ against $\mathbf{h}_5$ and $\mathbf{h}_6$, and $\mathbf{h}_4$ against $\mathbf{h}_7$ and $\mathbf{h}_8$ (each of these lies where $\mathbf{h}_3$, respectively $\mathbf{h}_4$, is constant). The remaining pairs, such as $\mathbf{h}_3$ with $\mathbf{h}_4$ or $\mathbf{h}_5$ with $\mathbf{h}_6$, have disjoint supports. ∎

Divide each column by its length ($\sqrt8, \sqrt8, 2, 2, \sqrt2, \sqrt2, \sqrt2, \sqrt2$) to get unit vectors, and call the resulting matrix $H_n$. Its columns are orthonormal, so $H_n^{\mathsf T}H_n = I$ and, as in Chapter 9 (and as Strang says in the lecture), **the inverse is the transpose**: $H_n^{-1} = H_n^{\mathsf T}$. Inverting an arbitrary $8 \times 8$ matrix is real work. Inverting $H_n$ costs nothing: transposing it is free.

### Finding the coefficients

Let $\mathbf{p} = (p_1, \ldots, p_8)$ be the eight pixel values in a row. Writing it as a combination of the basis,

$$
\mathbf{p} = c_1\mathbf{h}_1 + c_2\mathbf{h}_2 + \cdots + c_8\mathbf{h}_8 = H\mathbf{c},
$$

is exactly the change of basis $\mathbf{x} = M\mathbf{c}$ of Section 17.7, with $M = H$. Lecture 31 calls this the transform step: solve $P = Wc$, so that the coefficients are $c = W^{-1}P$. Because the columns are orthogonal we need not invert anything. Dot both sides with $\mathbf{h}_k$: all cross terms vanish, leaving $\mathbf{h}_k\cdot\mathbf{p} = c_k\,\|\mathbf{h}_k\|^2$, so

$$
c_k = \frac{\mathbf{h}_k \cdot \mathbf{p}}{\mathbf{h}_k \cdot \mathbf{h}_k}.
$$

In words: $c_1$ is an average, and every other coefficient is *half a difference of two averages*. The coefficient $c_1$ is the average of all eight pixels. The coefficient $c_2 = \tfrac18\big(p_1 + p_2 + p_3 + p_4 - p_5 - p_6 - p_7 - p_8\big)$ is half of (average of the left four) minus (average of the right four). Similarly $c_3$ is half the difference of the averages of $p_1, p_2$ and $p_3, p_4$. And $c_5 = \tfrac12(p_1 - p_2)$ is half the difference between neighbours.

> **Worked example 17.10: eight pixels**
>
> A row of eight grey levels across an edge, $\mathbf{p} = (87, 91, 93, 95, 188, 190, 195, 197)$: a dark region, then a bright one.
>
> $c_1 = \tfrac18(87 + 91 + 93 + 95 + 188 + 190 + 195 + 197) = \tfrac{1136}{8} = 142$.
>
> $c_2 = \tfrac18(366 - 770) = -50.5$, because the first four sum to 366 and the last four to 770.
>
> $c_3 = \tfrac14(87 + 91 - 93 - 95) = -2.5$ and $c_4 = \tfrac14(188 + 190 - 195 - 197) = -3.5$.
>
> $c_5 = \tfrac12(87 - 91) = -2$, $c_6 = \tfrac12(93 - 95) = -1$, $c_7 = \tfrac12(188 - 190) = -1$, $c_8 = \tfrac12(195 - 197) = -1$.
>
> The coefficient vector is $\mathbf{c} = (142, -50.5, -2.5, -3.5, -2, -1, -1, -1)$. Check by rebuilding the first pixel: $c_1 + c_2 + c_3 + c_5 = 142 - 50.5 - 2.5 - 2 = 87$ ✓. And the last: pixel 8 equals $c_1 - c_2 - c_4 - c_8 = 142 + 50.5 + 3.5 + 1 = 197$ ✓.
>
> Eight numbers in, eight numbers out: nothing was thrown away. But look at the coefficients. After the average 142 and the edge $-50.5$, the other six are between $-3.5$ and $-1$. In the original numbers, none could be dropped; here, six of eight are small.

### A fast transform

Computing eight dot products of length eight costs 64 multiplications, and for a long signal of length $n$ it costs $n^2$. That is the cost of any dense change of basis. For the Fourier basis Strang's answer is the fast Fourier transform (Chapter 14), which brings $n^2$ down to about $\tfrac12n\log_2n$. The Haar basis is faster still, because each level works on a signal half as long as the one before. For each pair of neighbours compute the *average* $a = \tfrac12(p_1 + p_2)$ and half the *difference* $d = \tfrac12(p_1 - p_2)$. The differences are already the coefficients $c_5, \ldots, c_8$. The four averages are a signal of length 4; repeat on them: its differences are $c_3, c_4$, and its two averages produce one more average, $c_1$, and one more difference, $c_2$.

For the example: pair averages $(89, 94, 189, 196)$ and differences $(-2, -1, -1, -1)$; then averages of those $(91.5, 192.5)$ with differences $(-2.5, -3.5)$; then $(142)$ with difference $(-50.5)$. The same eight numbers appear. The total work is $4 + 2 + 1 = 7$ pairs. For length $n$ it is $n/2 + n/4 + \cdots + 1 = n - 1$ pairs, each needing one sum and one difference. That is about $2n$ additions and subtractions (plus as many halvings, which we do not count), against $n^2$ multiplications for a dense matrix. For a picture with $n = 512^2$ that is the difference between about half a million operations and $68{,}719{,}476{,}736$. This is what makes a basis usable: Strang's first requirement is that multiplying by $H$ and by $H^{-1}$ both be *fast*.

## 17.10 Thresholding: where the compression happens

A lossless change of basis does not compress anything by itself: eight numbers in, eight numbers out. Compression arrives with the lossy step. Pick a threshold and set to zero every coefficient that is small enough that its basis vector cannot matter much. Then rebuild.

How should "small" be measured? The unnormalised coefficients $c_k$ multiply vectors of different lengths, so compare the sizes of the *contributions*, $|c_k|\,\|\mathbf{h}_k\|$, which are the coefficients in the orthonormal basis $H_n$. Section 17.11 explains why this is the right yardstick.

> **Worked example 17.11: threshold the edge row**
>
> For the row of Worked example 17.10 the contributions $|c_k|\|\mathbf{h}_k\|$ are $142\sqrt8 \approx 401.6$, $50.5\sqrt8 \approx 142.8$, $2.5\cdot 2 = 5$, $3.5\cdot 2 = 7$, and $2\sqrt2 \approx 2.83$, then $\sqrt2 \approx 1.41$ three times.
>
> *Keep two coefficients* ($c_1$ and $c_2$, set the other six to zero). The rebuilt pixels are $c_1 + c_2 = 91.5$ for the first four and $c_1 - c_2 = 192.5$ for the last four: $\hat{\mathbf{p}} = (91.5, 91.5, 91.5, 91.5, 192.5, 192.5, 192.5, 192.5)$. The error vector $\mathbf{p} - \hat{\mathbf{p}} = (-4.5, -0.5, 1.5, 3.5, -4.5, -2.5, 2.5, 4.5)$ has squared length $88$, against $\|\mathbf{p}\|^2 = 181{,}802$. The relative error is $\sqrt{88/181{,}802} \approx 0.022$: about 2%. The image of a dark block beside a bright block is preserved; the small ramps inside each block are lost.
>
> *Keep four coefficients* ($c_1$ to $c_4$). The rebuilt row is $(89, 89, 94, 94, 189, 189, 196, 196)$, with error $(-2, 2, -1, 1, -1, 1, -1, 1)$, squared length 14 and relative error $\sqrt{14/181{,}802} \approx 0.0088$, under 1%.
>
> *The same budget in the standard basis.* To keep 2 of the 8 numbers in the standard basis, keep the largest pixels, 195 and 197, and set the rest to zero. The error is $181{,}802 - 195^2 - 197^2 = 104{,}968$, relative error $\sqrt{104{,}968/181{,}802} \approx 0.76$. Six pixels turned black. This is the "picture just gone dark" of the lecture. Keeping 2 numbers in the Haar basis gives a 2% error; in the pixel basis, 76%.

<!-- visual:f17-4 -->

The figure shows the same row three ways: the original, the 2-coefficient and 4-coefficient Haar reconstructions, and the 2-largest-pixels reconstruction. Compare how the Haar versions keep the step from dark to bright in the right place, while the pixel version keeps only two bright spikes.

The lesson is general. In the new basis the numbers $c_k$ are *very unequal*: a few carry almost all of the picture. Thresholding exploits this inequality, and it needs a basis in which the inequality exists. For pixels that are pure noise (independent random values with no correlation), no basis fixed in advance helps. On average the energy spreads evenly over the coefficients of every orthonormal basis, so no small group of coefficients carries most of it. Strang's remark about video applies here too: the problem in compression is always to use the correlation between neighbouring values.

Try it on a longer signal yourself.

<!-- visual:i17-2 -->

In the interactive, the signal has 16 samples: a slowly rising dark region followed by a bright region. Slide the number of kept coefficients from 16 down to 1 and watch the reconstruction and the error. Switch between the Haar basis and the pixel basis at the same budget, and see how many numbers each needs for a picture within, say, 3% of the original.

## 17.11 Why the right basis compresses

### Errors are sums of squares of dropped coefficients

The comparison above was an example; the following theorem is the explanation, and it is the reason why Strang insists on orthogonal bases.

> **Theorem 17.9 (orthonormal bases: coefficients, energy and error)**
>
> Let $\mathbf{q}_1, \ldots, \mathbf{q}_n$ be an orthonormal basis of $\mathbb{R}^n$ and $\mathbf{x} = c_1\mathbf{q}_1 + \cdots + c_n\mathbf{q}_n$. Then (a) $c_k = \mathbf{q}_k^{\mathsf T}\mathbf{x}$; (b) $\|\mathbf{x}\|^2 = c_1^2 + \cdots + c_n^2$; (c) if $\hat{\mathbf{x}}$ keeps the terms with $k$ in a set $K$ and drops the others, then $\|\mathbf{x} - \hat{\mathbf{x}}\|^2 = \sum_{k \notin K} c_k^2$; (d) among all choices of $K$ with $|K| = m$, the error in (c) is smallest when $K$ contains the indices of the $m$ coefficients largest in absolute value.

**Proof.** (a) Take the dot product of $\mathbf{x} = \sum c_j\mathbf{q}_j$ with $\mathbf{q}_k$; orthonormality leaves $c_k$. (b) $\|\mathbf{x}\|^2 = \mathbf{x}\cdot\mathbf{x} = \sum_j\sum_k c_jc_k\,\mathbf{q}_j\cdot\mathbf{q}_k = \sum_k c_k^2$. (c) $\mathbf{x} - \hat{\mathbf{x}} = \sum_{k \notin K}c_k\mathbf{q}_k$, and (b) applies to this vector. (d) By (c) the error is the sum of the squares of the dropped coefficients, which equals $\sum_k c_k^2$ minus the sum of the squares of the kept ones. To make it small we keep the largest squares. ∎

Statement (b) is the Pythagorean theorem in $n$ dimensions, and it is why "energy" is the right word: the total squared length is split among the coefficients with no cross terms. Statement (c) turns a geometric question (how far is the compressed picture from the original?) into arithmetic: add up the squares of what you threw away. For the Haar basis, whose vectors are orthogonal but not unit, replace $c_k^2$ by $c_k^2\|\mathbf{h}_k\|^2$. This is the number we used in Worked example 17.11: $2.5^2\cdot 4 = 25$ and so on, and $25 + 49 + 8 + 2 + 2 + 2 = 88$, the squared error with two coefficients kept.

Statement (d) is the answer to "what should I throw away?": the smallest coefficients, and no cleverness is required. The standard basis is orthonormal too, so (d) applies to it as well, and it says the best 2-term pixel picture keeps the two largest pixels. It is just that for images those are bad numbers. Which basis is better depends on how unequal its coefficients are for pictures, and that is a statement about the pictures, not only about linear algebra.

### What makes a basis good for compression

Lecture 31 sets two requirements.

1. **Fast.** Both the change of basis $\mathbf{c} = H^{-1}\mathbf{p}$ and its inverse must be quick to compute. The Fourier basis has the FFT; the Haar basis has the averaging and differencing above; both have orthonormal versions whose inverse is the transpose (the *conjugate* transpose for the complex Fourier basis, Chapter 14). The fastest of all is to change nothing, but see the second requirement.
2. **Compressing.** A few basis vectors should come close to the signal. The standard basis fails here. In the lecture's words, if you throw away ninety percent of the pixel values "my picture's just gone dark", but in a good basis the discarded coefficients are "little blips that are probably there in very small amounts".

The theoretically best basis for a particular transformation is its eigenvector basis, where the matrix is diagonal (Theorem 17.7). Lecture 31 closes with this remark: for images the eigenvectors would be too expensive to compute, so one uses a cheaper basis, Fourier or wavelets, that is close enough.

### From one row to an image block

A picture is two-dimensional. Strang's JPEG description cuts the image into $8 \times 8$ blocks and treats each block as a vector of 64 pixels, with a basis of 64 vectors for $\mathbb{R}^{64}$ and 64 coefficients. One natural way to get a 64-vector basis from the eight Haar vectors is to use all products: the 64 matrices $\mathbf{q}_a\mathbf{q}_b^{\mathsf T}$ (with $\mathbf{q}_a$ the orthonormal columns of $H_n$), each read as an $8 \times 8$ array of pixels. Treat two such arrays as 64-vectors and take their dot product, the sum of the products of matching entries. Entry $(i, j)$ of $\mathbf{q}_a\mathbf{q}_b^{\mathsf T}$ is $(\mathbf{q}_a)_i(\mathbf{q}_b)_j$, so the dot product of $\mathbf{q}_a\mathbf{q}_b^{\mathsf T}$ with $\mathbf{q}_c\mathbf{q}_d^{\mathsf T}$ is $\sum_{i,j}(\mathbf{q}_a)_i(\mathbf{q}_c)_i(\mathbf{q}_b)_j(\mathbf{q}_d)_j = (\mathbf{q}_a\cdot\mathbf{q}_c)(\mathbf{q}_b\cdot\mathbf{q}_d)$. This is 1 when $a = c$ and $b = d$, and 0 otherwise. So the 64 arrays are orthonormal. By Theorem 17.9(a) the coefficient of a block $X$ on $\mathbf{q}_a\mathbf{q}_b^{\mathsf T}$ is that same dot product, $\sum_{i,j}(\mathbf{q}_a)_iX_{ij}(\mathbf{q}_b)_j = \mathbf{q}_a^{\mathsf T}X\mathbf{q}_b$. Collected in an array, the coefficients are $C = H_n^{\mathsf T}XH_n$, with $X = H_nCH_n^{\mathsf T}$. That is one matrix product on each side, and Theorem 17.9 holds unchanged for the 64 coefficients. (This product construction is an author's illustration; the lecture does not spell it out.)

> **Worked example 17.12: a block with a vertical edge**
>
> Let $X$ be the $8 \times 8$ array with $X_{ij} = 50 + 6i + 120\cdot[j \geq 4]$ for rows $i = 0, \ldots, 7$ and columns $j = 0, \ldots, 7$, where $[j \geq 4]$ is 1 when the column index is at least 4 and 0 otherwise. In words, brightness rises slowly down each column and jumps by 120 halfway across. The block has 64 pixel values, 16 of them different: $50, 56, \ldots, 92$ on the left and $170, 176, \ldots, 212$ on the right. Yet its Haar coefficient array $C = H_n^{\mathsf T}XH_n$ has only **nine** nonzero entries out of 64. Their absolute values are 1048, 480, 96, $33.94$ (twice) and 12 (four times). The energy is $\|X\|_F^2$, the sum of the squares of all 64 pixels, and the squared error left by keeping the $m$ largest coefficients is the sum of squares of the dropped ones (Theorem 17.9):
>
> | coefficients kept | squared error | relative error |
> |---|---|---|
> | 1 | 242,496 | 0.425 |
> | 2 | 12,096 | 0.095 |
> | 3 | 2,880 | 0.046 |
> | 5 | 576 | 0.021 |
> | 9 | 0 | 0 |
>
> Keeping 5 of the 64 coefficients reproduces the block to within about 2% in relative length of the error, and keeping 9 reproduces it exactly: 64 pixel values were really 9 numbers.

<!-- visual:f17-5 -->

The figure reconstructs this block from 1, 2, 3, 5 and 9 coefficients next to the original. Look at where the errors appear: with one coefficient the block is a flat grey; with two, the left half and the right half are separate flat greys; with three the top half becomes darker than the bottom half; by five the slow rise down the columns is nearly right and it is hard to see a difference.

### Real compression is more than this

*Beyond the course.* The numbers above compare *errors* only. A real format must also store which coefficients were kept and how large they are. Exercise 15 shows that this overhead lowers the ratio quoted above. Practical JPEG uses a real cosine variant of the Fourier basis on $8 \times 8$ blocks, together with rounding (quantisation) and entropy coding of the coefficients; the lecture's single description, "Fourier basis, threshold the coefficients," is the mathematical core. For video, Lecture 31 adds one more idea: successive frames are strongly correlated, so one codes a prediction from the previous frame plus a small correction, and compresses the correction. At the time of the lecture Strang said that the coming JPEG 2000 standard would include wavelets, and that the FBI's fingerprint archive used a smoother wavelet than the jump-shaped one here.

## 17.12 Exercises

1. **(Concept)** Decide whether each map is linear. Give a reason or a counterexample. (a) $T(x, y) = (2x - y,\ x)$. (b) $T(x, y) = (x^2, y)$. (c) $T(x, y) = (y,\ x + 3)$. (d) $T(x, y, z) = x + y + z$. (e) $T(x, y) = (|x|, y)$.
2. **(Computation)** A linear $T$ on $\mathbb{R}^2$ has $T(\mathbf{e}_1) = (2, 1)$ and $T(\mathbf{e}_2) = (-1, 3)$. Find its standard matrix, compute $T(4, -2)$, and find the matrix of the inverse transformation.
3. **(Computation)** A linear $T$ on $\mathbb{R}^2$ satisfies $T(1, 2) = (3, 0)$ and $T(2, 3) = (1, 1)$. Find the standard matrix of $T$ and check it on both given vectors.
4. **(Computation)** Let $P$ be the projection of $\mathbb{R}^2$ onto the line through $(1, 2)$. Find its standard matrix. Then find its matrix in the basis $\mathbf{v}_1 = (1, 2)$, $\mathbf{v}_2 = (2, -1)$ (same basis for inputs and outputs) in two ways: from the column rule and from $V^{-1}PV$.
5. **(Computation)** Let $T: \mathbb{R}^3 \to \mathbb{R}^2$ be $T(x, y, z) = (x + y,\ y + z)$. Find its matrix from the input basis $(1, 0, 0), (1, 1, 0), (1, 1, 1)$ to the output basis $(1, 1), (1, -1)$.
6. **(Computation)** Find the matrix of $D = d/dx$ from $P_3$ (basis $1, x, x^2, x^3$) to $P_2$ (basis $1, x, x^2$). Use it to differentiate $2 - x + 4x^3$, and find the nullspace and the rank, checking that rank plus nullity equals 4.
7. **(Computation)** Find the matrix of $D: P_2 \to P_1$ with input basis $1,\ x - 1,\ (x - 1)^2$ and output basis $1 + x,\ 1 - x$. Use it to differentiate $f(x) = 3(x - 1)^2 + 2(x - 1) - 5$, and compare with differentiating directly.
8. **(Proof)** Let $R_\theta = \begin{bmatrix}\cos\theta & -\sin\theta\\ \sin\theta & \cos\theta\end{bmatrix}$ be the matrix of rotation by $\theta$. (a) Explain why rotating by $\alpha$ and then by $\beta$ is rotating by $\alpha + \beta$, and compute the product $R_\beta R_\alpha$. (b) Deduce the formulas for $\cos(\alpha + \beta)$ and $\sin(\alpha + \beta)$. (c) Use $75° = 45° + 30°$ to find $\cos 75°$ exactly.
9. **(Computation)** Let $A = \begin{bmatrix}3 & -2\\ 1 & 0\end{bmatrix}$ and take the new basis $\mathbf{m}_1 = (2, 1)$, $\mathbf{m}_2 = (1, 1)$. (a) Find the new coordinates $\mathbf{c}$ of $\mathbf{x} = (4, 3)$. (b) Find $B = M^{-1}AM$. (c) Use $B$ to compute $A\mathbf{x}$ and check against direct multiplication. (d) What do the entries of $B$ tell you about $\mathbf{m}_1$ and $\mathbf{m}_2$?
10. **(Computation)** For $A = \begin{bmatrix}1 & 2\\ 3 & 0\end{bmatrix}$ use the eigenvector basis of Worked example 17.9 to compute $A^5$, and check by repeated multiplication.
11. **(Proof)** (Adapted from Problem Set 10, Section 6.6 Problem 20, and the final exam, Problem 8.) (a) If $A$ is similar to $B$, prove that $A^2$ is similar to $B^2$. (b) Show that $A^2$ and $B^2$ can be similar when $A$ and $B$ are not: use $A = \begin{bmatrix}0 & 0\\ 0 & 0\end{bmatrix}$ and $B = \begin{bmatrix}0 & 1\\ 0 & 0\end{bmatrix}$. (c) Prove that if $B = M^{-1}AM$ and $A^k \to 0$ as $k \to \infty$ then $B^k \to 0$.
12. **(Computation)** In $\mathbb{R}^4$ the Haar basis is $\mathbf{h}_1 = (1, 1, 1, 1)$, $\mathbf{h}_2 = (1, 1, -1, -1)$, $\mathbf{h}_3 = (1, -1, 0, 0)$, $\mathbf{h}_4 = (0, 0, 1, -1)$. Check that they are orthogonal, find their lengths, find the coefficients of $\mathbf{p} = (6, 4, 5, 1)$, then drop the coefficient whose contribution $|c_k|\|\mathbf{h}_k\|$ is smallest, rebuild, and verify that the squared error equals the squared contribution.
13. **(Computation)** Transform the 8-pixel row $\mathbf{p} = (10, 12, 11, 9, 30, 28, 29, 31)$ by averaging and differencing, and list $c_1, \ldots, c_8$. Keep only the two coefficients with the largest contributions, rebuild, and compute the relative error. Compare with keeping the two largest pixels.
14. **(Proof)** Let $\mathbf{h}_1, \ldots, \mathbf{h}_n$ be an *orthogonal* (not necessarily unit) basis of $\mathbb{R}^n$ and $\mathbf{x} = \sum c_k\mathbf{h}_k$. (a) Prove $c_k = \mathbf{h}_k\cdot\mathbf{x}/\|\mathbf{h}_k\|^2$ and $\|\mathbf{x}\|^2 = \sum c_k^2\|\mathbf{h}_k\|^2$. (b) Prove that if some coefficients are dropped, the squared error is the sum of $c_k^2\|\mathbf{h}_k\|^2$ over the dropped indices, and explain which $m$ indices to keep to make the error smallest. (c) Check (a) on Exercise 12.
15. **(Application)** A $512 \times 512$ greyscale image has 8 bits per pixel. (a) How many bytes does it use raw, and how many for a colour version with 3 numbers per pixel? (b) JPEG-style processing divides it into $8 \times 8$ blocks and keeps 3 coefficients per block. How many blocks, how many coefficients are kept, and what is the ratio of 262,144 to the kept count? (c) *Beyond the course.* Suppose each kept coefficient needs 8 bits for its value and 6 bits to say which of the 64 positions it occupies. What is the true compression ratio relative to $64 \times 8$ bits per block? What if 6 coefficients are kept? (d) A dense change of basis on a vector with $n = 512^2$ entries costs $n^2$ multiplications; the Haar averaging scheme costs about $2n$ operations (additions and subtractions; ignore the halvings). How many times cheaper is it?
16. **(Concept)** True or false, with a reason. (a) The map $\mathbf{x} \mapsto A\mathbf{x} + \mathbf{b}$ with $\mathbf{b} \neq \mathbf{0}$ is linear. (b) A linear transformation can have different matrices in different bases. (c) The unnormalised Haar matrix $H$ of Section 17.9 satisfies $H^{-1} = H^{\mathsf T}$. (d) Changing from the pixel basis to the Haar basis loses information. (e) If $B = M^{-1}AM$ then $A$ and $B$ have the same eigenvectors.
17. **(Application)** (Adapted from Problem Set 10, Section 8.5 Problem 12.) Let $D$ be differentiation on the span of $1, \cos x, \sin x, \cos 2x, \sin 2x$. (a) Write its $5 \times 5$ matrix in this basis. (b) Compute $D^2$. (c) Use $D$ to differentiate $f = 3 + 2\cos x - \sin x + 5\sin 2x$ and compare with direct differentiation.
18. **(Proof)** (Adapted from the final exam, Problem 8.) Let $S = \begin{bmatrix}1 & 2\\ 1 & -3\end{bmatrix}$. Let $\mathcal{S}$ be the set of all $2 \times 2$ matrices $A$ such that $S^{-1}AS$ is diagonal. (a) Prove that $\mathcal{S}$ is a subspace of the space of $2 \times 2$ matrices. (b) Find a basis for it and state its dimension. (c) Write $A = \begin{bmatrix}1 & 2\\ 3 & 0\end{bmatrix}$ in this basis.

### Solutions

> **Solution 17.1**
>
> (a) Linear: $T$ is multiplication by $\begin{bmatrix}2 & -1\\ 1 & 0\end{bmatrix}$. (b) Not linear: $T(2, 0) = (4, 0)$ but $2T(1, 0) = (2, 0)$. (c) Not linear: $T(0, 0) = (0, 3) \neq \mathbf{0}$. (d) Linear: multiplication by $\begin{bmatrix}1 & 1 & 1\end{bmatrix}$. (e) Not linear: $T(-1, 0) = (1, 0)$ but $-T(1, 0) = (-1, 0)$, so the rule fails for the scalar $c = -1$ even though $T(\mathbf{0}) = \mathbf{0}$.

> **Solution 17.2**
>
> The columns are the images of $\mathbf{e}_1$ and $\mathbf{e}_2$: $A = \begin{bmatrix}2 & -1\\ 1 & 3\end{bmatrix}$. Then $T(4, -2) = 4(2, 1) - 2(-1, 3) = (8 + 2,\ 4 - 6) = (10, -2)$. Since $\det A = 6 + 1 = 7 \neq 0$, $A$ is invertible, $A^{-1} = \tfrac17\begin{bmatrix}3 & 1\\ -1 & 2\end{bmatrix}$, and this is the matrix of the inverse transformation (Section 17.6). Check: first row of $AA^{-1}$ is $\tfrac17(2\cdot 3 + (-1)(-1),\ 2\cdot 1 + (-1)\cdot 2) = (1, 0)$.

> **Solution 17.3**
>
> The matrix $A$ satisfies $A\begin{bmatrix}1 & 2\\ 2 & 3\end{bmatrix} = \begin{bmatrix}3 & 1\\ 0 & 1\end{bmatrix}$ (the columns are the given inputs and outputs), so $A = \begin{bmatrix}3 & 1\\ 0 & 1\end{bmatrix}V^{-1}$ with $V = \begin{bmatrix}1 & 2\\ 2 & 3\end{bmatrix}$. We have $\det V = 3 - 4 = -1$ and $V^{-1} = -\begin{bmatrix}3 & -2\\ -2 & 1\end{bmatrix} = \begin{bmatrix}-3 & 2\\ 2 & -1\end{bmatrix}$. Then $A = \begin{bmatrix}3\cdot(-3) + 1\cdot 2 & 3\cdot 2 + 1\cdot(-1)\\ 0 + 2 & 0 - 1\end{bmatrix} = \begin{bmatrix}-7 & 5\\ 2 & -1\end{bmatrix}$. Check: $A(1, 2) = (-7 + 10,\ 2 - 2) = (3, 0)$ and $A(2, 3) = (-14 + 15,\ 4 - 3) = (1, 1)$.

> **Solution 17.4**
>
> With $\mathbf{a} = (1, 2)$, $P = \mathbf{a}\mathbf{a}^{\mathsf T}/\mathbf{a}^{\mathsf T}\mathbf{a} = \tfrac15\begin{bmatrix}1 & 2\\ 2 & 4\end{bmatrix}$.
>
> Column rule: $P\mathbf{v}_1 = \tfrac15(1 + 4,\ 2 + 8) = (1, 2) = \mathbf{v}_1$, so column 1 is $(1, 0)$. $P\mathbf{v}_2 = \tfrac15(2 - 2,\ 4 - 4) = (0, 0)$, so column 2 is $(0, 0)$. The matrix is $\begin{bmatrix}1 & 0\\ 0 & 0\end{bmatrix}$.
>
> Formula: $V = \begin{bmatrix}1 & 2\\ 2 & -1\end{bmatrix}$ has $\det V = -5$ and $V^{-1} = \tfrac15\begin{bmatrix}1 & 2\\ 2 & -1\end{bmatrix}$. We have $PV = \begin{bmatrix}1 & 0\\ 2 & 0\end{bmatrix}$ and $V^{-1}PV = \tfrac15\begin{bmatrix}1 + 4 & 0\\ 2 - 2 & 0\end{bmatrix} = \begin{bmatrix}1 & 0\\ 0 & 0\end{bmatrix}$. The two methods agree, and $\mathbf{v}_1, \mathbf{v}_2$ are the eigenvectors with eigenvalues 1 and 0.

> **Solution 17.5**
>
> The standard matrix is $\begin{bmatrix}1 & 1 & 0\\ 0 & 1 & 1\end{bmatrix}$. Images of the input basis: $T(1, 0, 0) = (1, 0)$, $T(1, 1, 0) = (2, 1)$, $T(1, 1, 1) = (2, 2)$. Output basis $\mathbf{w}_1 = (1, 1)$, $\mathbf{w}_2 = (1, -1)$: $a\mathbf{w}_1 + b\mathbf{w}_2 = (a + b,\ a - b)$, so $a = \tfrac12(\text{first} + \text{second})$ and $b = \tfrac12(\text{first} - \text{second})$.
>
> $(1, 0) \mapsto (\tfrac12, \tfrac12)$; $(2, 1) \mapsto (\tfrac32, \tfrac12)$; $(2, 2) \mapsto (2, 0)$. The matrix is $\begin{bmatrix}\tfrac12 & \tfrac32 & 2\\ \tfrac12 & \tfrac12 & 0\end{bmatrix}$. Check column 2: $\tfrac32(1, 1) + \tfrac12(1, -1) = (2, 1)$ ✓.

> **Solution 17.6**
>
> $D(1) = 0$, $D(x) = 1$, $D(x^2) = 2x$, $D(x^3) = 3x^2$ give the matrix $\begin{bmatrix}0 & 1 & 0 & 0\\ 0 & 0 & 2 & 0\\ 0 & 0 & 0 & 3\end{bmatrix}$. The polynomial $2 - x + 4x^3$ has coordinates $(2, -1, 0, 4)$ and the product is $(-1,\ 0,\ 12)$, which is $-1 + 12x^2$. Direct: $\frac{d}{dx}(2 - x + 4x^3) = -1 + 12x^2$ ✓.
>
> The nullspace consists of $(c_0, 0, 0, 0)$: the constant polynomials, dimension 1. The pivots are in columns 2, 3, 4, so the rank is 3. Rank plus nullity is $3 + 1 = 4$, the dimension of $P_3$.

> **Solution 17.7**
>
> $D(1) = 0 = 0(1 + x) + 0(1 - x)$, column $(0, 0)$. $D(x - 1) = 1 = \tfrac12(1 + x) + \tfrac12(1 - x)$, column $(\tfrac12, \tfrac12)$. $D((x - 1)^2) = 2x - 2 = a(1 + x) + b(1 - x)$ requires $a - b = 2$ and $a + b = -2$, so $a = 0$, $b = -2$, column $(0, -2)$. The matrix is $\begin{bmatrix}0 & \tfrac12 & 0\\ 0 & \tfrac12 & -2\end{bmatrix}$.
>
> The polynomial $f = 3(x - 1)^2 + 2(x - 1) - 5$ has coordinates $(-5, 2, 3)$. The product is $(\tfrac12\cdot 2,\ \tfrac12\cdot 2 - 2\cdot 3) = (1, -5)$, which means $1\cdot(1 + x) - 5(1 - x) = -4 + 6x$. Direct: $f'(x) = 6(x - 1) + 2 = 6x - 4$ ✓.

> **Solution 17.8**
>
> (a) Rotating by $\alpha$ and then by $\beta$ rotates every vector through $\alpha + \beta$ in total, so the composition is $R_{\alpha + \beta}$. By Theorem 17.4 its matrix is the product $R_\beta R_\alpha$:
>
> $R_\beta R_\alpha = \begin{bmatrix}\cos\beta\cos\alpha - \sin\beta\sin\alpha & -\cos\beta\sin\alpha - \sin\beta\cos\alpha\\ \sin\beta\cos\alpha + \cos\beta\sin\alpha & -\sin\beta\sin\alpha + \cos\beta\cos\alpha\end{bmatrix}$.
>
> (b) Comparing with $R_{\alpha + \beta}$, whose first column is $(\cos(\alpha + \beta), \sin(\alpha + \beta))$: $\cos(\alpha + \beta) = \cos\alpha\cos\beta - \sin\alpha\sin\beta$ and $\sin(\alpha + \beta) = \sin\alpha\cos\beta + \cos\alpha\sin\beta$.
>
> (c) $\cos 75° = \cos 45°\cos 30° - \sin 45°\sin 30° = \tfrac{\sqrt2}{2}\cdot\tfrac{\sqrt3}{2} - \tfrac{\sqrt2}{2}\cdot\tfrac12 = \tfrac{\sqrt6 - \sqrt2}{4} \approx 0.2588$.

> **Solution 17.9**
>
> (a) $M = \begin{bmatrix}2 & 1\\ 1 & 1\end{bmatrix}$, $\det M = 1$, $M^{-1} = \begin{bmatrix}1 & -1\\ -1 & 2\end{bmatrix}$. $\mathbf{c} = M^{-1}(4, 3) = (4 - 3,\ -4 + 6) = (1, 2)$. Check: $1(2, 1) + 2(1, 1) = (4, 3)$ ✓.
>
> (b) $AM = \begin{bmatrix}3\cdot 2 - 2\cdot 1 & 3 - 2\\ 2 & 1\end{bmatrix} = \begin{bmatrix}4 & 1\\ 2 & 1\end{bmatrix}$ and $B = M^{-1}AM = \begin{bmatrix}4 - 2 & 1 - 1\\ -4 + 4 & -1 + 2\end{bmatrix} = \begin{bmatrix}2 & 0\\ 0 & 1\end{bmatrix}$.
>
> (c) $B\mathbf{c} = (2, 2)$, and these are the coordinates of $A\mathbf{x}$ in the new basis: $A\mathbf{x} = 2(2, 1) + 2(1, 1) = (6, 4)$. Directly, $A(4, 3) = (12 - 6,\ 4) = (6, 4)$ ✓.
>
> (d) $B$ is diagonal, so $\mathbf{m}_1 = (2, 1)$ and $\mathbf{m}_2 = (1, 1)$ are eigenvectors with eigenvalues 2 and 1 (Theorem 17.7). Check: $A\mathbf{m}_1 = (6 - 2,\ 2) = (4, 2) = 2\mathbf{m}_1$ and $A\mathbf{m}_2 = (3 - 2,\ 1) = (1, 1) = \mathbf{m}_2$.

> **Solution 17.10**
>
> With $S = \begin{bmatrix}1 & 2\\ 1 & -3\end{bmatrix}$, $\Lambda = \operatorname{diag}(3, -2)$ and $S^{-1} = \tfrac15\begin{bmatrix}3 & 2\\ 1 & -1\end{bmatrix}$, $A^5 = S\Lambda^5S^{-1}$ because $A^5 = (S\Lambda S^{-1})^5$ and the inner factors cancel. $\Lambda^5 = \operatorname{diag}(243, -32)$. $S\Lambda^5 = \begin{bmatrix}243 & -64\\ 243 & 96\end{bmatrix}$. Multiplying by $S^{-1}$: $\tfrac15\begin{bmatrix}243\cdot 3 - 64 & 243\cdot 2 + 64\\ 243\cdot 3 + 96 & 243\cdot 2 - 96\end{bmatrix} = \tfrac15\begin{bmatrix}665 & 550\\ 825 & 390\end{bmatrix} = \begin{bmatrix}133 & 110\\ 165 & 78\end{bmatrix}$.
>
> Check by repeated multiplication: $A^2 = \begin{bmatrix}7 & 2\\ 3 & 6\end{bmatrix}$, $A^4 = \begin{bmatrix}55 & 26\\ 39 & 42\end{bmatrix}$, and $A^5 = A^4A = \begin{bmatrix}55 + 78 & 110\\ 39 + 126 & 78\end{bmatrix} = \begin{bmatrix}133 & 110\\ 165 & 78\end{bmatrix}$ ✓.

> **Solution 17.11**
>
> (a) If $B = M^{-1}AM$ then $B^2 = M^{-1}AMM^{-1}AM = M^{-1}A^2M$, so $B^2$ is similar to $A^2$ using the same $M$.
>
> (b) $A$ is the zero matrix, and $B^2 = \begin{bmatrix}0 & 1\\ 0 & 0\end{bmatrix}^2 = \begin{bmatrix}0 & 0\\ 0 & 0\end{bmatrix} = A^2$, so $A^2$ and $B^2$ are equal, hence similar. But $A$ is not similar to $B$: for every invertible $M$, $M^{-1}AM = M^{-1}\,0\,M = 0 \neq B$.
>
> (c) $B^k = M^{-1}A^kM$ (as in (a), by induction). Each entry of $B^k$ is a sum $\sum_{i,j}(M^{-1})_{pi}(A^k)_{ij}M_{jq}$ with fixed coefficients. If every entry of $A^k$ tends to 0, each such finite sum tends to 0. So $B^k \to 0$.

> **Solution 17.12**
>
> Dot products: $\mathbf{h}_1\cdot\mathbf{h}_2 = 1 + 1 - 1 - 1 = 0$; $\mathbf{h}_1\cdot\mathbf{h}_3 = 1 - 1 = 0$; $\mathbf{h}_1\cdot\mathbf{h}_4 = 0$; $\mathbf{h}_2\cdot\mathbf{h}_3 = 1 - 1 = 0$; $\mathbf{h}_2\cdot\mathbf{h}_4 = -1 + 1 = 0$; $\mathbf{h}_3\cdot\mathbf{h}_4 = 0$. Squared lengths $4, 4, 2, 2$.
>
> Coefficients $c_k = \mathbf{h}_k\cdot\mathbf{p}/\|\mathbf{h}_k\|^2$: $c_1 = 16/4 = 4$, $c_2 = (6 + 4 - 5 - 1)/4 = 1$, $c_3 = (6 - 4)/2 = 1$, $c_4 = (5 - 1)/2 = 2$. Check: $4\mathbf{h}_1 + \mathbf{h}_2 + \mathbf{h}_3 + 2\mathbf{h}_4 = (4 + 1 + 1,\ 4 + 1 - 1,\ 4 - 1 + 2,\ 4 - 1 - 2) = (6, 4, 5, 1)$ ✓.
>
> Contributions $|c_k|\|\mathbf{h}_k\|$: $8$, $2$, $\sqrt2 \approx 1.41$, $2\sqrt2 \approx 2.83$. The smallest is $c_3$. Rebuilding without it: $4\mathbf{h}_1 + \mathbf{h}_2 + 2\mathbf{h}_4 = (5, 5, 5, 1)$. The error is $(6, 4, 5, 1) - (5, 5, 5, 1) = (1, -1, 0, 0)$, squared length $2 = (\sqrt2)^2$ ✓. Also $\|\mathbf{p}\|^2 = 78 = 64 + 4 + 2 + 8$, the sum of the squared contributions.

> **Solution 17.13**
>
> Pair averages $(11, 10, 29, 30)$ and half-differences $(-1, 1, 1, -1)$: these are $c_5, c_6, c_7, c_8$. Averages of those: $(10.5, 29.5)$, half-differences $(0.5, -0.5)$: these are $c_3, c_4$. Finally the average is $20$ and the half-difference $-9.5$: $c_1 = 20$ and $c_2 = -9.5$. So $\mathbf{c} = (20, -9.5, 0.5, -0.5, -1, 1, 1, -1)$.
>
> Contributions: $20\sqrt8 \approx 56.6$, $9.5\sqrt8 \approx 26.9$, $0.5\cdot 2 = 1$, $1$, and $\sqrt2 \approx 1.41$ four times. Keep $c_1$ and $c_2$: the rebuilt row is $(10.5, 10.5, 10.5, 10.5, 29.5, 29.5, 29.5, 29.5)$. The error is $(-0.5, 1.5, 0.5, -1.5, 0.5, -1.5, -0.5, 1.5)$, squared length $4\cdot 0.25 + 4\cdot 2.25 = 10$. Also $10 = 1 + 1 + 4\cdot 2$ from the dropped contributions ✓. Since $\|\mathbf{p}\|^2 = 3932$, the relative error is $\sqrt{10/3932} \approx 0.050$, about 5%.
>
> Keeping the two largest pixels, 31 and 30: the error is $3932 - 961 - 900 = 2071$, relative error $\sqrt{2071/3932} \approx 0.726$. Haar: 5% error; pixels: 73%.

> **Solution 17.14**
>
> (a) Dot $\mathbf{x} = \sum_j c_j\mathbf{h}_j$ with $\mathbf{h}_k$. Orthogonality kills every term except $c_k\,\mathbf{h}_k\cdot\mathbf{h}_k$, so $c_k = \mathbf{h}_k\cdot\mathbf{x}/\|\mathbf{h}_k\|^2$. Then $\|\mathbf{x}\|^2 = \sum_j\sum_k c_jc_k\,\mathbf{h}_j\cdot\mathbf{h}_k = \sum_k c_k^2\|\mathbf{h}_k\|^2$, since only $j = k$ survives.
>
> (b) If $K$ is the set of kept indices, $\mathbf{x} - \hat{\mathbf{x}} = \sum_{k \notin K}c_k\mathbf{h}_k$, and part (a) applied to this vector gives squared length $\sum_{k \notin K}c_k^2\|\mathbf{h}_k\|^2$. The total $\sum_k c_k^2\|\mathbf{h}_k\|^2$ is fixed, so the error is smallest when the kept terms have the largest values of $c_k^2\|\mathbf{h}_k\|^2$, i.e. the $m$ largest contributions $|c_k|\|\mathbf{h}_k\|$. (The ranking is by contribution, not by $|c_k|$ alone: a small coefficient on a long vector can outweigh a larger one on a short vector.)
>
> (c) In Exercise 12: $\|\mathbf{p}\|^2 = 36 + 16 + 25 + 1 = 78$, and $\sum c_k^2\|\mathbf{h}_k\|^2 = 16\cdot 4 + 1\cdot 4 + 1\cdot 2 + 4\cdot 2 = 64 + 4 + 2 + 8 = 78$ ✓.

> **Solution 17.15**
>
> (a) $512^2 = 262{,}144$ pixels at 1 byte each (8 bits) is $262{,}144$ bytes. Colour: $3 \times 262{,}144 = 786{,}432$ bytes.
>
> (b) $(512/8)^2 = 64^2 = 4096$ blocks. Keeping 3 per block gives $3 \cdot 4096 = 12{,}288$ coefficients, and $262{,}144/12{,}288 = 64/3 \approx 21.33$.
>
> (c) Per kept coefficient $8 + 6 = 14$ bits, so $3 \cdot 14 = 42$ bits per block against $64 \cdot 8 = 512$ bits raw: ratio $512/42 \approx 12.19$. With 6 kept: $6 \cdot 14 = 84$ bits, ratio $512/84 \approx 6.10$. Recording positions multiplies the naive ratio ($64/3 \approx 21.3$, or $64/6 \approx 10.7$) by $8/14 \approx 0.57$, which cuts it by more than 40%. (Practical codecs use clever codes for positions and values; this is only a first model.)
>
> (d) $n^2/(2n) = n/2 = 262{,}144/2 = 131{,}072$. The averaging scheme is about 131,000 times cheaper. (For comparison, the FFT's $\tfrac12n\log_2 n$ with $\log_2 n = 18$ is $9n$, about $2.4$ million operations; also very fast, but its cost grows like $n\log_2 n$, while the Haar scheme grows only like $n$.)

> **Solution 17.16**
>
> (a) False: $T(\mathbf{0}) = \mathbf{b} \neq \mathbf{0}$. (b) True: Worked example 17.4 shows three matrices for one projection. (c) False: the columns of $H$ are orthogonal but not unit vectors, so $H^{\mathsf T}H = \operatorname{diag}(8, 8, 4, 4, 2, 2, 2, 2) \neq I$. After dividing each column by its length, the matrix $H_n$ does satisfy $H_n^{-1} = H_n^{\mathsf T}$. (d) False: the change of basis is invertible ($\mathbf{p} = H\mathbf{c}$), so nothing is lost. The loss comes from thresholding afterwards. (e) False: $B$ and $A$ have the same eigenvalues but if $A\mathbf{x} = \lambda\mathbf{x}$ the eigenvector of $B$ is $M^{-1}\mathbf{x}$ (Theorem 17.6). In Worked example 17.9, $A$ has eigenvector $(1, 1)$ for eigenvalue 3 but the diagonal matrix $B = \operatorname{diag}(3, -2)$ has eigenvector $(1, 0)$.

> **Solution 17.17**
>
> (a) Column $j$ holds the coordinates of the derivative of function $j$: $(1)' = 0$, $(\cos x)' = -\sin x$, $(\sin x)' = \cos x$, $(\cos 2x)' = -2\sin 2x$, $(\sin 2x)' = 2\cos 2x$. So $D = \begin{bmatrix}0 & 0 & 0 & 0 & 0\\ 0 & 0 & 1 & 0 & 0\\ 0 & -1 & 0 & 0 & 0\\ 0 & 0 & 0 & 0 & 2\\ 0 & 0 & 0 & -2 & 0\end{bmatrix}$. (The printed answer key lists the transpose, with each derivative as a row.)
>
> (b) Multiplying out, the nonzero entries pair up: rows 2 and 3 give $(2, 2)$ entry $-1$ and $(3, 3)$ entry $-1$; rows 4 and 5 give $(4, 4)$ entry $-4$ and $(5, 5)$ entry $-4$. So $D^2 = \operatorname{diag}(0, -1, -1, -4, -4)$: the second derivative of $\cos kx$ or $\sin kx$ is $-k^2$ times itself, and of a constant is 0.
>
> (c) $f$ has coordinates $(3, 2, -1, 0, 5)$. $D$ times that is $(0,\ -1,\ -2,\ 10,\ 0)$, which means $-\cos x - 2\sin x + 10\cos 2x$. Direct: $f' = -2\sin x - \cos x + 10\cos 2x$ ✓.

> **Solution 17.18**
>
> (a) Let $A_1, A_2 \in \mathcal{S}$, so $S^{-1}A_1S$ and $S^{-1}A_2S$ are diagonal. For scalars $c, d$: $S^{-1}(cA_1 + dA_2)S = c\,S^{-1}A_1S + d\,S^{-1}A_2S$, a combination of diagonal matrices, hence diagonal. So $cA_1 + dA_2 \in \mathcal{S}$. The zero matrix is in $\mathcal{S}$ ($S^{-1}0S = 0$ is diagonal). Hence $\mathcal{S}$ is a subspace.
>
> (b) $A \in \mathcal{S}$ exactly when $A = S\Lambda S^{-1}$ for a diagonal $\Lambda$. The diagonal matrices have basis $D_1 = \operatorname{diag}(1, 0)$, $D_2 = \operatorname{diag}(0, 1)$, and $\Lambda \mapsto S\Lambda S^{-1}$ is an invertible linear map, so it carries this basis to a basis of $\mathcal{S}$: $E_1 = SD_1S^{-1}$, $E_2 = SD_2S^{-1}$. With $S^{-1} = \tfrac15\begin{bmatrix}3 & 2\\ 1 & -1\end{bmatrix}$: $E_1 = \begin{bmatrix}1\\ 1\end{bmatrix}\cdot\tfrac15\begin{bmatrix}3 & 2\end{bmatrix} = \begin{bmatrix}\tfrac35 & \tfrac25\\ \tfrac35 & \tfrac25\end{bmatrix}$ and $E_2 = \begin{bmatrix}2\\ -3\end{bmatrix}\cdot\tfrac15\begin{bmatrix}1 & -1\end{bmatrix} = \begin{bmatrix}\tfrac25 & -\tfrac25\\ -\tfrac35 & \tfrac35\end{bmatrix}$. The dimension is 2. (For $n \times n$ the dimension is $n$.) Note $E_1 + E_2 = I$.
>
> (c) $S^{-1}AS = \operatorname{diag}(3, -2)$ by Worked example 17.9, so $A = 3E_1 - 2E_2$. Check: $3E_1 - 2E_2 = \begin{bmatrix}\tfrac95 - \tfrac45 & \tfrac65 + \tfrac45\\ \tfrac95 + \tfrac65 & \tfrac65 - \tfrac65\end{bmatrix} = \begin{bmatrix}1 & 2\\ 3 & 0\end{bmatrix}$ ✓.

## 17.13 Summary

A linear transformation is a rule that respects adding and scaling vectors; it exists without any coordinates, and it is decided completely by what it does to one basis. Coordinates come from a basis, and a matrix comes from two bases: column $j$ of the matrix is the output-basis coordinates of the image of the $j$-th input basis vector. Different bases give different matrices for the same transformation. The matrices of one transformation are related by $B = M^{-1}AM$ ("similar" matrices), and they share eigenvalues, trace and determinant. When the basis consists of eigenvectors the matrix is diagonal, which is the factorization $A = S\Lambda S^{-1}$ in a new light. Composition of transformations is multiplication of matrices, and inverse transformations are inverse matrices. The derivative of polynomials and of Fourier functions is a linear transformation too.

Changing the basis of a vector is solving $M\mathbf{c} = \mathbf{x}$. A good basis for compression is *fast* (cheap to apply and to invert; orthonormal bases invert by transposing) and *compressing* (a few coefficients carry almost all the picture). For an orthonormal basis, the error from dropping coefficients is the sum of their squares, so one keeps the largest. The Haar wavelet basis has both properties for step-like signals, as the computations of this chapter show.

- A transformation $T$ is linear if $T(c\mathbf{u} + d\mathbf{v}) = cT(\mathbf{u}) + dT(\mathbf{v})$; in particular $T(\mathbf{0}) = \mathbf{0}$.
- Knowing $T$ on a basis determines $T$ everywhere; every linear map from $\mathbb{R}^n$ to $\mathbb{R}^m$ is a matrix.
- The matrix of $T$ from input basis $V$ to output basis $W$ is $W^{-1}A_{\text{std}}V$; its columns are $[T(\mathbf{v}_j)]_W$.
- The same transformation has matrices $A$ and $M^{-1}AM$; eigenvector bases make it diagonal.
- Composition corresponds to the product $BA$, inversion to $A^{-1}$.
- Lossy compression is a lossless change of basis followed by thresholding; with orthonormal bases the squared error is the sum of the dropped squared coefficients.
- Haar vectors for $\mathbb{R}^8$ are orthogonal, with squared lengths 8, 8, 4, 4, 2, 2, 2, 2; their transform costs about $2n$ additions and subtractions.

## Sources

- MIT OpenCourseWare, 18.06 Linear Algebra, Spring 2010, Prof. Gilbert Strang: [course home page](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/). Licensed CC BY-NC-SA.
- 18.06 Lecture 30 (video transcript, linear transformations and their matrices): the definition by $T(c\mathbf{v} + d\mathbf{w})$, the projection, rotation, shift and length examples and non-examples, $T(\mathbf{0}) = \mathbf{0}$, the house picture and the matrix $\operatorname{diag}(1, -1)$, multiplication by a matrix, the statement that every linear transformation has a matrix, information needed to know $T$ (values on a basis), coordinates from a basis, the construction of the matrix for input and output bases column by column, the projection onto a line in the eigenvector basis (diagonal) and in the standard basis ($\tfrac12$ everywhere), the derivative from $P_2$ to $P_1$, and the closing remark that products of matrices correspond to products of transformations and inverses to inverses.
- 18.06 Lecture 31 (video transcript, change of basis and image compression): pixels as a vector of length $512^2$, lossless versus lossy compression, the standard basis as a poor basis, vectors of all ones and of alternating signs, JPEG with $8 \times 8$ blocks, the lossless change of basis followed by thresholding to get $\hat{\mathbf{c}}$, the 64 to 3 (21 to 1) example, video prediction and correction, the Haar wavelet basis for $\mathbb{R}^8$, $P = Wc$ and $c = W^{-1}P$, the two requirements of speed and compression, the inverse as transpose for orthonormal columns, the FFT, the FBI and JPEG 2000 remarks, the relation of the matrices of one transformation in two bases ($B = M^{-1}AM$, similar), and the diagonal matrix in an eigenvector basis.
- 18.06 Problem Set 10 solutions, Section 6.6 Problem 20 (similar matrices and squares), adapted as Exercise 11; Section 8.5 Problem 12 (the $5 \times 5$ differentiation matrix on $1, \cos x, \sin x, \cos 2x, \sin 2x$; the printed matrix is the transpose of the column-rule matrix used here), adapted as Exercise 17 and used in Section 17.5.
- 18.06 Final exam and solutions, Problem 8: (a) similar matrices and $A^k \to 0$, adapted as Exercise 11; (b) and (c) the space of matrices diagonalized by a fixed $S$ and its basis, adapted as Exercise 18.
- Author-created material, not from the course: every numerical example other than those attributed above, including the matrices and bases of Worked examples 17.1 to 17.9 (apart from the projection and the derivative setting taken from the lectures); the proofs of Theorems 17.2 to 17.9 in their present form; the Haar example rows and the averaging-and-differencing walk-through; the $8 \times 8$ block with a vertical edge and its coefficient table; the figures and interactives; Exercises 1 to 10, 12 to 16.
- Beyond the course (supplementary, clearly marked in the text): the remark about Alfred Haar; the product construction of a 64-vector Haar basis from the one-dimensional basis; the storage model with positions in Exercise 15(c); the comment that practical JPEG uses a cosine variant of the Fourier basis with quantisation and entropy coding.
