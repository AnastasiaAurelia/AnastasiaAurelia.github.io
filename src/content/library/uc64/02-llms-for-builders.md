## 2.1 Why an agent builder must look inside the model

An agent from Chapter 1 is a loop. Each turn the harness builds a text, sends it to a language model, receives text back, parses a tool call out of it, runs the tool and appends the result. Everything interesting that the agent does is decided by one function: the model that turns the text so far into the next piece of text.

You could treat that function as a black box. Then every surprise becomes a mystery. Why does the same prompt give a different answer on the second run? Why does a 100,000-token transcript make the agent slower and *worse*, not just slower? Why does inserting one sentence at the top of the prompt make the next call several times more expensive? Why does a model that "knows" JSON still occasionally emit a trailing comma? Why does asking the model to think for longer fix some tasks and not others?

Each of these has a precise answer, and each answer is a design decision made somewhere in the model's life: in its architecture, in how it was trained, in how it is run at inference time. Stanford's CS 329Z puts this at the start of the course for exactly that reason. The lecture says the course operates "at the highest level of the LLM stack", but that it is still important to understand a bit about how the models work. Its two learning objectives are to explain the core design decisions in training and running modern large language models (LLMs), and to see how those decisions create limitations that shape the way applications use them (CS329Z, Lecture 2).

This chapter follows the lecture's order. We define a language model as a probability distribution (Section 2.2), meet tokens (2.3), and see how text is drawn from the distribution (2.4). Then we open the box: the transformer and its attention mechanism (2.5), the linear and hybrid variants that trade accuracy for cost (2.6), and the inference machinery with its KV cache, which decides what long context really costs (2.7). Training comes next, from pretraining to post-training (2.8), followed by test-time scaling (2.9). The last three sections are about the interface between model and agent: structured output and constrained decoding (2.10), context engineering (2.11), and the model properties that matter when you choose one (2.12).

> **Key idea: every limitation has a mechanism**
>
> For an agent builder, a model is a probability distribution over the next token, produced by a fixed network from a limited window of text, trained for particular objectives and run on particular hardware. Almost every practical behaviour you will fight (randomness, cost growth, forgetting, malformed output) can be traced to one of those four facts.

## 2.2 What a language model is

### The real problem: assigning probability to text

Suppose you want a machine that can write the next sentence of an email. A rule-based approach would need rules for grammar, meaning, politeness and every topic on Earth. A different approach asks something humbler. Out of all the ways text could continue, which continuations are plausible, and how plausible is each? A **language model** is a function that answers that question with numbers.

### Definition

Let a text be split into **tokens** $x_1, x_2, \ldots, x_n$ (Section 2.3 says exactly what a token is; for now think "word-like piece"). Let $V$ be the **vocabulary**, the finite set of all tokens the model can read and write; its size is $|V|$. A language model assigns a probability to every token sequence. By the chain rule of probability, that probability factors into one *next-token* distribution per position:

$$
P(x_1, \ldots, x_n) \;=\; \prod_{t=1}^{n} P(x_t \mid x_1, \ldots, x_{t-1}).
$$

Read this as the lecture does: the probability of a sequence equals the product, from the first to the last token, of the probability of the current token given the previous tokens. For $t = 1$ the condition is empty, so $P(x_1)$ is the probability of starting with that token. Each factor $P(\,\cdot \mid x_1, \ldots, x_{t-1})$ is a probability distribution over all $|V|$ tokens: its entries are non-negative and sum to 1. The network's real job is to compute that one distribution, called the **next-token distribution** (or *conditional*), for any prefix.

(To make this a distribution over texts of any length, the vocabulary includes a special end-of-text token that the model emits when the text is finished; the "." in our examples plays that role informally.) The chain rule is an identity of probability theory, not a modelling assumption. The modelling happens in how the network approximates each factor.

> **Worked example 2.1: probability of a four-token sentence**
>
> Suppose a model gives the sentence "agents use tools ." these conditionals: $P(\text{agents}) = 0.02$, $P(\text{use} \mid \text{agents}) = 0.10$, $P(\text{tools} \mid \text{agents use}) = 0.25$, $P(\text{.} \mid \text{agents use tools}) = 0.40$. (The numbers are invented for illustration.)
>
> The sequence probability is the product: $0.02 \times 0.10 \times 0.25 \times 0.40 = 2 \times 10^{-4}$.
>
> The lecture's own example is the sentence "The class was about agents ." with first factors $0.0377$, $0.0001$, $0.0344$ and a last factor $0.0252$; the full product on its slide is of order $10^{-17}$. Products of many small numbers shrink fast. For 1000 tokens that each have probability $0.01$ the product is $10^{-2000}$, which a standard 64-bit floating-point number cannot store: it underflows to exactly 0. So in practice, as the slide's footnote says, we add the *logarithms* instead:
>
> $\ln P = \sum_{t} \ln P(x_t \mid x_{<t})$.
>
> Here $x_{<t}$ is shorthand for "all tokens before position $t$". For our sentence: $\ln 0.02 = -3.9120$, $\ln 0.10 = -2.3026$, $\ln 0.25 = -1.3863$, $\ln 0.40 = -0.9163$, which sum to $-8.5172$. Taking $e^{-8.5172}$ gives back $2 \times 10^{-4}$, as it must. The 1000-token sequence has log-probability $1000 \ln 0.01 = -4605.17$, which is perfectly storable.

### Generative versus discriminative

The lecture asks a knowledge-check question: is a model of $P(x_1, \ldots, x_n)$ generative or discriminative? A **discriminative** model learns to separate classes: given an input it outputs a label (logistic regression and support vector machines are the lecture's examples). A **generative** model learns the *distribution of the data itself* (naive Bayes and diffusion models are the lecture's examples). A language model models how text is distributed, so it is generative. The practical consequence the lecture draws is the one that matters to you: because it is generative, **we can sample from it**. Sampling means drawing a token from the next-token distribution, appending it, and repeating. Nothing else is needed to produce text.

The lecture's example distribution for the prefix "The class was about" lists the most likely next tokens: "to" at $0.3171$, "as" at $0.0491$, "the" at $0.036$, "a" at $0.033$, "two" at $0.0147$, "how" at $0.0124$, and so on. The highest-probability token has less than one chance in three. The model is *uncertain*, and that uncertainty is real information about language: many continuations are fine.

### Training signal: cross-entropy loss

How is the distribution learned? The training text provides, for each position, the token that actually came next. The model is penalised for giving that token low probability. If the correct next token is $x_t$ and the model gives it probability $P(x_t \mid x_{<t})$, the penalty is $-\ln P(x_t \mid x_{<t})$: zero when the probability is 1 and growing without bound as the probability approaches 0.

To see why that is called *cross-entropy*, write the target as a one-hot vector $y$ over the vocabulary, with $y_v = 1$ if $v$ is the true token and $0$ otherwise, and let $p_v$ be the model's probability for token $v$. Then

$$
\mathcal{L} \;=\; -\sum_{v \in V} y_v \ln p_v \;=\; -\ln p_{\text{true}}.
$$

Every term of the sum is zero except the true token's, because $y_v = 0$ for all others. This is exactly the lecture's "cross entropy loss" slide: a 1 for the true token, a 0 for all other tokens, times the log-probability of each token.

The lecture's example continues the training sentence "The class was about how agents work, ..." and the model gave the true next token "how" the probability $0.0124$. The slide reports the loss $-\log(0.0124) = 1.907$. A careful reader should check which logarithm that is. With base 10, $-\log_{10} 0.0124 = 1.9066$, which matches the slide. With the natural logarithm that frameworks usually use, the loss is $4.390$ nats; in base 2 it is $6.334$ bits. The three numbers differ by a constant factor ($\ln 10 = 2.3026$ and $\ln 2 = 0.6931$) and describe the same fact: the model was surprised.

Training averages this penalty over every position of every training text and adjusts the network's parameters to reduce it. A common way to report the result is **perplexity**, the exponential of the average per-token loss in nats:

$$
\text{PPL} \;=\; \exp\!\Big(\frac{1}{n}\sum_{t=1}^{n} -\ln P(x_t \mid x_{<t})\Big).
$$

Perplexity reads as "the model is as unsure as if it were choosing uniformly among PPL equally likely tokens". For three positions with true-token probabilities $0.0124$, $0.5$ and $0.25$, the losses are $4.390$, $0.693$ and $1.386$ nats, the mean is $2.1565$ and $\text{PPL} = e^{2.1565} = 8.64$.

> **Warning: a good language model is not a truthful one**
>
> The loss rewards predicting what text *usually says*. It does not directly reward being correct, being safe or following an instruction. Sections 2.8 and 2.9 describe how later training stages push the model towards those goals, and why they only partly succeed. Keep the distinction in mind whenever you design a check on a model's answer.

## 2.3 Tokens, and what they mean for agents

> **Beyond the course.** The lecture lists tokenizers as further reading but does not teach them. This section is author-written background that supports the rest of the chapter. It makes no claim about any specific commercial tokenizer.

The model does not read characters or words. It reads **tokens**: integers that index into the vocabulary $V$. A **tokenizer** is the fixed program that converts a string into a list of token ids before the model sees it, and converts the model's output ids back into text. The vocabulary is usually built by a data-driven procedure such as **byte-pair encoding** (BPE): start from single characters (or bytes), repeatedly find the most frequent adjacent pair in a training corpus and merge it into a new token, and stop after a chosen number of merges.

> **Worked example 2.2: four merges of byte-pair encoding**
>
> Take a toy corpus with word counts low (5), lower (2), newest (6), widest (3). Start with each word as a sequence of single characters.
>
> Merge 1. The pair (e, s) occurs in newest and widest: $6 + 3 = 9$ times. The pair (s, t) also occurs 9 times. Break ties alphabetically: merge (e, s) into the new token "es". Merge 2. The pair (es, t) now occurs 9 times: merge into "est". Merge 3. The pairs (l, o) and (o, w) each occur $5 + 2 = 7$ times; merge (l, o) into "lo". Merge 4. The pair (lo, w) occurs 7 times: merge into "low".
>
> The corpus is now low (5), low e r (2), n e w est (6), w i d est (3). The new words behave as follows. "lowest" becomes two tokens, "low" and "est", although it has six characters. "newer" is not covered by any of the four merges (the pair e, w never merged) and stays five single-character tokens n, e, w, e, r. "slow" becomes "s" and "low".

The example shows the three properties that matter for agents.

1. **Cost and limits are counted in tokens, not characters.** The context window, the price per call and the budget of Chapter 1's loop are all token quantities. A common word may be one token; a rare identifier, a number or a string in a less common language may cost several tokens per word.
2. **The model never sees letters directly.** A question like "how many times does the letter e occur in this word" asks about structure that the tokens may have hidden. Failures on character-level tasks are a tokenization effect, not a lack of intelligence.
3. **The tokenizer is part of the model.** The same text gives different token counts under different tokenizers, so a budget calibrated for one model does not transfer to another.

## 2.4 Sampling: turning a distribution into text

The model hands you a distribution, but a program needs one token. The rule that converts the first into the second is the **decoding strategy** (or *sampling strategy*). The lecture is explicit that we do not always have to pick the most likely token, and names greedy decoding, nucleus (top-p) sampling and top-k sampling, plus temperature and beam search.

We use the lecture's second example, the prefix "The class was about to". Its ten most likely next tokens were: be $0.1501$, begin $0.0855$, go $0.0627$, start $0.0496$, get $0.0390$, become $0.0342$, enter $0.0313$, take $0.0220$, end $0.0192$, graduate $0.0180$. These ten sum to $0.5116$; the rest of the probability is spread over the other tens of thousands of tokens, which the slide does not show. To keep the arithmetic exact we work with the *restricted* distribution: divide each number by $0.5116$. Then be $=0.2934$, begin $=0.1671$, go $=0.1226$, start $=0.0970$, and so on down to graduate $=0.0352$. Call this restricted distribution $q$. (A real decoder works with the whole vocabulary; the ten-token restriction is only a teaching device, and it is itself a top-k step with $k = 10$.)

### Greedy decoding

**Greedy decoding** picks the single most probable token at every step: $x_t = \arg\max_v P(v \mid x_{<t})$. Here it picks "be", every time. It is deterministic (same prompt, same output, given identical numerics) and fast. Its weakness is that locally best does not mean globally best, and it can fall into repetitive loops, because after one repeated phrase the most probable continuation is often to repeat again.

### Sampling and temperature

**Pure sampling** draws the next token at random according to the distribution: "be" with probability $0.2934$, "begin" with $0.1671$, and so on. This gives diversity, but it also gives the occasional odd choice from the long tail.

**Temperature** $T > 0$ reshapes the distribution before sampling. The model's final layer produces real numbers called **logits** $z_v$, one per token, and the distribution is the softmax of the logits:

$$
p_v \;=\; \frac{e^{z_v}}{\sum_{u \in V} e^{z_u}}.
$$

With temperature, divide the logits by $T$ before the softmax:

$$
p_v^{(T)} \;=\; \frac{e^{z_v / T}}{\sum_{u \in V} e^{z_u / T}} \;=\; \frac{p_v^{\,1/T}}{\sum_{u \in V} p_u^{\,1/T}} .
$$

The second form follows because $e^{z_v/T} = (e^{z_v})^{1/T}$ and $e^{z_v} \propto p_v$ (the softmax denominator is the same for all $v$ and cancels in the normalisation). The lecture's slide says to "divide all the probabilities by some temperature $T$ and then renormalize to sum to 1". Taken literally that does nothing: dividing every probability by the same constant and renormalizing returns the original distribution, because the constant cancels. The operation that changes the shape is dividing the *logits* (equivalently, raising the probabilities to the power $1/T$), and that is what every library implements.

> **Worked example 2.3: temperature on the "about to" distribution**
>
> For $T = 0.5$, raise each $q_v$ to the power $2$ and renormalize. The squares are $0.0861$ for be, $0.0279$ for begin, $0.0150$ for go, and so on; their sum is $0.1569$. Dividing, be becomes $0.5485$, begin $0.1780$, go $0.0957$. The top token's share has grown from $0.2934$ to $0.5485$, and the entropy $H = -\sum p \ln p$ has dropped from $2.0665$ to $1.4751$ nats.
>
> For $T = 2$ raise each $q_v$ to the power $1/2$. Now be becomes $0.1816$ and graduate (the least likely) becomes $0.0629$, up from $0.0352$. The distribution is flatter and the entropy has risen to $2.2452$ nats.
>
> Limits: as $T \to 0$ the largest probability takes all the mass and sampling becomes greedy; as $T \to \infty$ every $p_v^{1/T} \to 1$ and the distribution becomes uniform over $V$ (Exercise 2.6 proves both).

### Top-k and top-p (nucleus) sampling

Temperature keeps every token possible. The tail of tiny-probability tokens is dangerous for two reasons: each is unlikely, but there are very many of them, so their combined mass can be large; and they are often nonsense. Two truncation rules cut the tail before sampling.

**Top-k sampling** keeps only the $k$ most probable tokens, renormalizes their probabilities, and samples among them. For $k = 3$ on $q$: be, begin and go have $0.2934 + 0.1671 + 0.1226 = 0.5831$ of the mass; renormalized they are $0.5032$, $0.2866$ and $0.2102$.

**Top-p sampling** (also called **nucleus sampling**) keeps the smallest set of top tokens whose cumulative probability reaches at least $p$. The cumulative sums of $q$ are $0.2934$, $0.4605$, $0.5831$, $0.6800$, ... For $p = 0.5$ the set is {be, begin, go}: three tokens, because $0.4605 < 0.5 \le 0.5831$. For $p = 0.8$ it takes six tokens (the cumulative sum reaches $0.8231$ at the sixth). The point of the rule is that the *size* of the kept set adapts: when the model is confident, a few tokens pass the threshold; when it is unsure, many do. Top-k cannot adapt that way.

In practice the three controls are applied in sequence: temperature first, then top-k and top-p truncation, then renormalisation. Tempering first with $T = 0.5$ and then keeping $k = 3$ gives be $0.6671$, begin $0.2165$, go $0.1164$.

The interactive below lets you apply the three controls to the lecture's distribution.

<!-- visual:i2-1 -->

Move the temperature slider down and watch the bars concentrate on "be" and the effective set size fall. Then set $T = 1$ and lower top-p: the bars at the right disappear one by one, and the survivors are rescaled so the heights still sum to 1.

### Beam search

Greedy decoding chooses one token at a time. **Beam search** keeps the $B$ best partial sequences at every step (the **beam width** $B$), extends each by every possible next token, scores each extension by its total log-probability, and keeps the best $B$ again. With $B = 1$ it is greedy decoding. It looks for the highest-probability *sequence*, not merely the highest-probability token at each step.

> **Worked example 2.4: greedy loses, a beam of two wins**
>
> A toy model has a two-step future. Step 1: A with probability $0.5$, B with $0.4$, C with $0.1$. After A, the next token is x with $0.4$, y with $0.3$, z with $0.3$. After B: x with $0.9$, y with $0.1$. After C: x with $1.0$.
>
> Greedy takes A (the largest first step), then x (the largest after A) for a sequence probability $0.5 \times 0.4 = 0.20$. The sequences and their probabilities are: Ax $0.20$, Ay $0.15$, Az $0.15$, Bx $0.36$, By $0.04$, Cx $0.10$. The best is Bx at $0.36$.
>
> A beam of width 2 keeps A ($0.5$) and B ($0.4$) after step 1 and discards C. After step 2 it scores Ax $0.20$, Ay $0.15$, Az $0.15$, Bx $0.36$, By $0.04$ and keeps the best two: Bx and Ax. Its top answer is Bx, the true best sequence. Greedy committed to A too early because A's own continuations were spread out, while B's were concentrated.

Beam search is not free: it multiplies time and memory by about the beam width. And it is usually a poor fit for open-ended generation, where the most probable sequence tends to be bland. It is more common for tasks with one right answer, such as translation.

### Choosing a strategy for an agent

The lecture's guidance is short. Each strategy has trade-offs. Temperature, top-p and top-k help with *diversity*. The right choice depends on the task: maths and code are more predictable, so use a lower temperature; creative writing may benefit from more diversity. The choice also depends on budget, because beam search costs more time and memory.

For an agent this has a concrete reading. A tool call must have exactly the right name and arguments, so a low temperature (or greedy decoding) reduces the chance that a random low-probability token corrupts it. But there is a second, subtler point: setting the temperature to zero gives *one* answer per prompt, and later in this chapter (Section 2.9) we shall see that generating *several* diverse answers and picking the best can be better than generating one. Randomness is a resource, not just a hazard.

> **Warning: "temperature 0" is not a guarantee of identical outputs**
>
> Greedy decoding is deterministic *given identical probabilities*. Real systems batch requests together, split floating-point sums in different orders and update the model, so the probabilities can differ in the last digits, which can flip a near-tie. Treat low temperature as "much more repeatable", never as a proof of reproducibility. Chapter 1's evaluation concerns apply: measure variation rather than assuming it away.

## 2.5 The transformer: attention, layers and the next-token head

### A short history, and the problem it solved

The lecture sketches the history of language-model architectures: n-gram models (before the 2010s), the first neural language model (2003), recurrent neural network language models (2010), and long short-term memory networks (invented in 1997 and popularised for language models around 2014). A **recurrent** network reads text one token at a time and carries a fixed-size summary (a hidden state) forward. Two things make that awkward. Training cannot be parallelised along the sequence, since step $t$ needs the result of step $t-1$. And everything the network remembers about the past must squeeze through one vector.

The transformer of "Attention Is All You Need" (Vaswani et al., 2017) removes both difficulties. The lecture's comparison table makes the trade explicit: attention needs only $O(1)$ *sequential* operations per layer, which is "a huge deal for parallel training on GPUs", but its cost grows as $O(n^2)$ in the sequence length $n$, so "long context becomes expensive". The lecture adds that transformers were both better and cheaper than the recurrent models they replaced. Nearly all current agent models descend from the **decoder-only transformer**, the version that predicts the next token from earlier ones, so that is what we build.

### From text to vectors

The input "The class was about" is first tokenized (Section 2.3). Each token id selects a row of a learned table, its **embedding**, a vector in $\mathbb{R}^{d}$ where $d$ is the model dimension. Stack the $n$ embeddings as the rows of a matrix $X \in \mathbb{R}^{n \times d}$.

The attention formula below uses only dot products between rows, so apart from the causal mask it treats its inputs as a *set*: shuffle the rows and, without the mask, the outputs shuffle the same way. Nothing in the dot products says which token came first. But word order matters ("dog bites man" is not "man bites dog"). So the model adds a **positional embedding** to each token embedding, a vector that depends on the position, so that row $i$ of $X$ carries both what the token is and where it sits. (There are several ways to encode position. The lecture's diagram shows them as added vectors; its later remark about context length depends on this choice, as we shall see.)

### Attention, one query at a time

**The problem.** To predict the token after "The class was about", the model must combine information from earlier tokens, but *which* earlier tokens matter depends on the content: for a pronoun the relevant token is its antecedent; for a closing bracket it is the matching opener. We want a mechanism that lets each position look back over all earlier positions and take a weighted blend of what it finds, with weights computed from the content itself.

**Intuition.** Think of searching a library. You hold a *query* (what you are looking for). Every book has a *key* (a short description of what it contains) and a *value* (its content). You compare your query with every key, decide how well each matches, and read a mix of the books weighted by those matches. The analogy fails in three ways: the comparison is a learned numerical similarity, not a keyword match; the read-out is a soft weighted average, never a single book; and every position does this simultaneously, at every layer.

**Definition.** From the layer's input $X \in \mathbb{R}^{n\times d}$ compute three matrices by multiplying with three learned weight matrices:

$$
Q = X W_Q, \qquad K = X W_K, \qquad V = X W_V,
$$

with $W_Q, W_K \in \mathbb{R}^{d \times d_k}$ and $W_V \in \mathbb{R}^{d \times d_v}$. Row $i$ of $Q$ is the query $q_i$ of position $i$, row $j$ of $K$ is the key $k_j$ of position $j$, row $j$ of $V$ is the value $v_j$. The **attention output** is

$$
\text{Attention}(Q, K, V) \;=\; \text{softmax}\!\Big(\frac{Q K^{\top}}{\sqrt{d_k}} + M\Big)\, V,
$$

where the softmax is applied to each row separately and $M$ is the **causal mask**: $M_{ij} = 0$ if $j \le i$ and $M_{ij} = -\infty$ if $j > i$. Unpacking it from the inside out:

1. $Q K^{\top}$ is an $n \times n$ matrix whose entry $(i, j)$ is the dot product $q_i \cdot k_j$: a similarity score between query $i$ and key $j$.
2. Dividing by $\sqrt{d_k}$ rescales the scores (the reason is derived below).
3. Adding $M$ sets the scores for future positions $j > i$ to $-\infty$. Since $e^{-\infty} = 0$, the softmax gives them weight exactly zero. This is what makes the model *causal*: position $i$ may use positions $1, \ldots, i$ and nothing later. Without it the model could read the very token it is supposed to predict.
4. The row-wise softmax turns each row of scores into non-negative weights that sum to 1.
5. Multiplying by $V$ makes output row $i$ the weighted average $\sum_{j \le i} a_{ij}\, v_j$, with $a_{ij}$ the weights of row $i$.

> **Worked example 2.5: attention on three tokens**
>
> Let the three input rows be $X = \begin{bmatrix} 1 & 0\\ 0 & 1\\ 1 & 1\end{bmatrix}$ and use $d = d_k = d_v = 2$ with $W_Q = \begin{bmatrix} 1 & 1\\ 0 & 1\end{bmatrix}$, $W_K = \begin{bmatrix} 1 & 0\\ 1 & 1\end{bmatrix}$, $W_V = \begin{bmatrix} 2 & 0\\ 0 & 1\end{bmatrix}$ (tiny numbers chosen for hand calculation).
>
> The projections are $Q = \begin{bmatrix} 1 & 1\\ 0 & 1\\ 1 & 2\end{bmatrix}$, $K = \begin{bmatrix} 1 & 0\\ 1 & 1\\ 2 & 1\end{bmatrix}$, $V = \begin{bmatrix} 2 & 0\\ 0 & 1\\ 2 & 1\end{bmatrix}$.
>
> Scores: $Q K^{\top} = \begin{bmatrix} 1 & 2 & 3\\ 0 & 1 & 1\\ 1 & 3 & 4\end{bmatrix}$. Divide by $\sqrt 2 = 1.4142$: the lower triangle becomes $0.7071$; $0, 0.7071$; $0.7071, 2.1213, 2.8284$. Apply the causal mask: the upper triangle is removed.
>
> Row 1 can only see itself, so its weight is 1 and its output is $v_1 = (2, 0)$.
>
> Row 2 has scores $(0, 0.7071)$. The weights are $1/(1 + e^{0.7071}) = 0.3302$ and $0.6698$. Output: $0.3302\,(2,0) + 0.6698\,(0,1) = (0.6605, 0.6698)$.
>
> Row 3 has scores $(0.7071, 2.1213, 2.8284)$. Exponentials: $2.0281$, $8.3421$, $16.9188$, sum $27.2890$. Weights: $0.0743$, $0.3057$, $0.6200$. Output: $0.0743\,(2,0) + 0.3057\,(0,1) + 0.6200\,(2,1) = (1.3886, 0.9257)$.
>
> Sanity checks: each row of weights sums to 1; row 3 puts most weight on token 3 because its score, the dot product of query $(1,2)$ with key $(2,1)$, is the largest ($4$ before scaling). If you change the key and value of token 3, rows 1 and 2 do not change at all. That invariance is what the mask guarantees, and it is what makes caching possible in Section 2.7.

<!-- visual:f2-2 -->

The figure shows the weight matrix of the example as a heat map. Each row is one query position, each column one key position. The upper triangle is blank because of the mask; within a row the darkness shows how that query splits its attention among the visible keys. Notice that the weights always form a lower-triangular matrix whose rows sum to 1.

**Why divide by $\sqrt{d_k}$?** Suppose the entries of a query and a key are independent random numbers with mean 0 and variance 1. The dot product is $\sum_{i=1}^{d_k} q_i k_i$. Each term has mean $0$ and variance $E[q_i^2]\,E[k_i^2] = 1$ (independence lets the expectation of a product factor), and the terms are independent of one another, so the variances add: the dot product has variance $d_k$ and standard deviation $\sqrt{d_k}$. Dividing by $\sqrt{d_k}$ restores a standard deviation of 1.

Why does it matter? The softmax saturates when scores are large. With $d_k = 64$ the typical scores spread over a standard deviation of 8. Take one key that scores exactly 8 and 63 keys that score 0. The softmax gives the high key the weight $e^{8}/(e^{8} + 63) = 0.9793$ and all others about $0.0003$: attention is nearly one-hot, and the gradient through the softmax almost vanishes, so learning stalls. With the division the same key scores $1$ and receives $e/(e + 63) = 0.0414$: attention is spread, gradients flow, and the model can learn to sharpen it where it should.

### Several heads in parallel

One attention pattern per layer is limiting: a position may need to find its antecedent *and* the previous token *and* the nearest open bracket. **Multi-head attention** runs $h$ attention computations side by side, each with its own $W_Q^{(i)}, W_K^{(i)}, W_V^{(i)}$ (the lecture's step 1, "multiple weight matrices"), usually with $d_k = d_v = d/h$ so the total work is about that of one full-width head. The $h$ outputs are concatenated side by side (step 2), and a final learned matrix $W_O \in \mathbb{R}^{h d_v \times d}$ projects the result back to the model dimension (step 3, the "bigger projection matrix"):

$$
\text{MultiHead}(X) \;=\; \big[\text{head}_1 \;\|\; \cdots \;\|\; \text{head}_h\big]\, W_O, \qquad \text{head}_i = \text{Attention}(X W_Q^{(i)}, X W_K^{(i)}, X W_V^{(i)}).
$$

### Layers: residuals, normalisation and the feed-forward network

The multi-head output is not used alone. The lecture's diagrams build the layer from these pieces, each a standard part of the decoder-only design:

- **Residual connection.** The layer's output is added to its input, $X + \text{MultiHead}(\cdot)$. The layer therefore learns a *correction* to what it received, and gradients can travel through the addition unchanged, which makes very deep stacks trainable.
- **Layer normalisation.** Each row is rescaled to zero mean and unit variance (then re-scaled by learned parameters) so that numbers stay in a stable range. The lecture draws it in front of the attention layer and in front of the feed-forward layer.
- **Feed-forward network.** A small network applied to each position independently (the lecture's "Feed Forward" box): two linear maps with a non-linearity between, usually widening the vector and then shrinking it again. Attention moves information *between* positions; the feed-forward network processes it *within* a position. Much of a model's stored factual knowledge is thought to live there, but the lecture does not say so, and it is not needed for what follows.

One attention sub-layer plus one feed-forward sub-layer, each wrapped in its normalisation and residual connection, form a **transformer block**. The model stacks the block $N$ times (the "xN" of the lecture's diagram). After the last block come one final layer normalisation and the **language-model head**: a linear map from $\mathbb{R}^{d}$ to $\mathbb{R}^{|V|}$ producing the logits, followed by the softmax of Section 2.4. Each of the $n$ positions yields its own distribution over the next token (the lecture's row of "Softmax" boxes), which is why one forward pass over a training text delivers a training signal at every position at once.

<!-- visual:f2-1 -->

Read the figure from bottom to top, as data flows. Tokens become embeddings plus positions, pass through $N$ identical blocks, then one head produces a probability distribution per position. The two narrow arrows around each sub-layer are the residual connections.

> **Beyond the course: how big is a block?** With the common design in which the feed-forward network widens the vector to $4d$, a block has about $4d^2$ parameters in attention (the four matrices $W_Q, W_K, W_V, W_O$, each $d \times d$ when $h d_k = d$) and $8d^2$ in the feed-forward network (two matrices of size $d \times 4d$), $12d^2$ in total. For $d = 4096$ that is $201\,326\,592$ per block and, for $32$ blocks, $6\,442\,450\,944$ parameters, about 6.4 billion, before counting the embedding table. Parameter counts of that order are what people call a "7-billion-parameter model", which is a useful sanity check when you read a model card.

### What attention costs

For $n$ tokens the score matrix has $n^2$ entries per head; the causal mask removes the upper triangle, leaving $n(n+1)/2$ of them. For $n = 1000$ that is $500\,500$ entries, about half of $10^6$. The saving is only a constant factor, so the cost is still quadratic: doubling the context quadruples the score computation. That is the "$O(n^2)$ in sequence length" of the lecture's table, and it motivates the next section.

## 2.6 Linear and hybrid attention: trading exactness for cost

### The problem

Softmax attention lets every token look back at every earlier token, but it needs $O(n^2)$ time for a sequence and, as Section 2.7 shows, memory that grows with every token stored. For an agent whose transcript can run to hundreds of thousands of tokens (Chapter 1's quadratic cost growth is the harness-level echo of this), can we get a cheaper attention?

### Derivation: drop the softmax and change the grouping

Take attention and **drop the softmax** (the lecture's phrase), keeping the causal mask. The output at position $t$ is then

$$
o_t \;=\; \sum_{j \le t} (q_t \cdot k_j)\, v_j .
$$

Everything is now linear, so we may change the order of operations. Each term $(q_t \cdot k_j)\, v_j$ is a number times a vector. Write $q_t \cdot k_j = k_j^{\top} q_t$ and group differently: $v_j (k_j^{\top} q_t) = (v_j k_j^{\top})\, q_t$, where $v_j k_j^{\top}$ is the *outer product*, a matrix of size $d_v \times d_k$. Matrix multiplication is associative, so we may sum the matrices first:

$$
o_t \;=\; \Big(\sum_{j \le t} v_j k_j^{\top}\Big) q_t \;=\; S_t\, q_t, \qquad S_t = S_{t-1} + v_t k_t^{\top}, \quad S_0 = 0 .
$$

The matrix $S_t$ is the **state**. Read the equation as a recurrent network: at each new token, add the outer product $v_t k_t^{\top}$ to the state, then read out the answer by multiplying the state by the current query. This is the lecture's picture of the "update rule" and its title for the underlying paper, "Transformers are RNNs". Per token the work is $O(d_k d_v)$, independent of $t$. Over $n$ tokens the cost is linear in $n$, and the memory is a fixed $d_v \times d_k$ matrix per head, however long the text.

> **Worked example 2.6: the same numbers, two ways**
>
> Use $Q$, $K$, $V$ of Worked example 2.5, without softmax and with the mask. Directly: the lower triangle of $QK^{\top}$ is $\begin{bmatrix} 1 & 0 & 0\\ 0 & 1 & 0\\ 1 & 3 & 4\end{bmatrix}$ and multiplying by $V$ gives outputs $(2, 0)$, $(0, 1)$ and $(10, 7)$.
>
> Recurrently: $S_1 = v_1 k_1^{\top} = \begin{bmatrix} 2\\ 0\end{bmatrix}\begin{bmatrix} 1 & 0\end{bmatrix} = \begin{bmatrix} 2 & 0\\ 0 & 0\end{bmatrix}$, so $o_1 = S_1 q_1 = (2, 0)$. Then $S_2 = S_1 + v_2 k_2^{\top} = \begin{bmatrix} 2 & 0\\ 0 & 0\end{bmatrix} + \begin{bmatrix} 0 & 0\\ 1 & 1\end{bmatrix} = \begin{bmatrix} 2 & 0\\ 1 & 1\end{bmatrix}$ and $o_2 = S_2 (0, 1) = (0, 1)$. Finally $S_3 = S_2 + \begin{bmatrix} 4 & 2\\ 2 & 1\end{bmatrix} = \begin{bmatrix} 6 & 2\\ 3 & 2\end{bmatrix}$ and $o_3 = S_3 (1, 2) = (10, 7)$.
>
> Both routes give the same three outputs. The state after three tokens is a $2 \times 2$ matrix whatever the number of tokens.

For long text the saving is large. With $n = 100\,000$ tokens and $d = 128$, the softmax route needs about $2 n^2 d = 2.56 \times 10^{12}$ multiply-add pairs for the two matrix products of one head, while the state route needs about $2 n d^2 = 3.28 \times 10^{9}$: a ratio of $n/d = 781$.

> **Beyond the course: the cost of a feature map.** The "Transformers are RNNs" paper cited on the lecture's slide keeps some non-linearity by applying a positive feature map to $q$ and $k$ before the dot product, and normalises by a running sum. The derivation above is the skeleton they share; practical variants differ in how they update the state.

### The price: a compressed memory

The state $S_t$ is a fixed-size summary. When $t$ exceeds the state's capacity, old information must be overwritten or blurred. The lecture's slide on the comparison is direct:

| Property | Full softmax attention | Linear attention |
|---|---|---|
| Time in context length $n$ | $O(n^2)$ | $O(n)$ |
| What new tokens see | All prior tokens | A compressed state |
| Long-context quality | Helps long context | Harder for long context |
| Memory during generation | KV cache grows $O(n)$ | State of constant size |

The lecture shows that linear attention is "way faster and has a better memory footprint", then that it "struggles more with longer context" on the RULER benchmark (the figures are images; no numbers are available to quote here). The state diagrams also show an update rule that can *clear unimportant memory*: modern linear-attention variants add forgetting so that the fixed-size state is used for what matters. How a given variant does it is not in the lecture's text; the principle is that a bounded state needs a policy for what to discard.

<!-- visual:f2-3 -->

The figure compares memory against context length in a hypothetical model of Section 2.7's dimensions. Notice the crossover at 64 tokens, after which the fixed state is smaller than the growing cache, and the gap at 100 000 tokens.

### Hybrids

The lecture's observation is that in practice people mix global (softmax) attention and linear attention. Its example is Kimi K3, whose diagram alternates feed-forward blocks with multi-head (latent) attention and with linear attention layers. We do not have the paper's text, so we state only what the slide shows: some layers keep full attention to retain exact recall over the whole context, and others use the cheap linear form. To see why this is attractive, take an invented illustration: 32 layers, 8 of them full attention and 24 linear, with the dimensions of Section 2.7. The full-attention layers hold $8 \times 4096 = 32\,768$ bytes of cache per token, which is $3.28$ GB at $100\,000$ tokens; the linear layers hold $24 \times 262\,144 = 6.29$ MB regardless of length. The total, about $3.28$ GB, is a quarter of the $13.1$ GB of an all-full-attention version.

### A note on context length

The lecture adds a warning: nothing in the transformer or in linear attention *enforces* a maximum context length, **except the way the model processes positional embeddings**. The model must learn to use positions, and it can only be trusted on positions it was trained on. So the advertised context length of a model is the length it was trained to handle; beyond that the behaviour is unreliable even though the program will run.

### Why this matters for agents

The lecture closes the architecture section with four reasons. Agents can deal with extremely long contexts. Inference efficiency is a design consideration when building agentic systems. Knowing the underlying architecture helps you pick the right model for your application. And building the harness and scaffolding around a particular model's strengths and weaknesses makes you a better agent engineer.

## 2.7 Inference: prefill, decode, the KV cache and context length

### Two phases with different bottlenecks

Generating text from a trained model happens in two phases, and the lecture's slides walk through both.

1. **Prefill.** The prompt, $n$ tokens already known, is processed in *one* forward pass. All positions are computed in parallel (the matrices of Section 2.5 are exactly what a GPU is good at). At the end of the pass we have the next-token distribution for the last position, and we sample the first new token.
2. **Decode.** Each new token must be processed alone, since it did not exist before it was sampled. A decode step takes the one new row $x_{n+1}$, computes its query, key and value, and produces the next distribution. This repeats once per generated token, strictly in sequence.

The lecture shows why decode is cheap per step: the attention of the new token needs the *keys and values of all earlier tokens* but they have not changed. Because of the causal mask, an earlier position never depends on a later one (the invariance we checked in Worked example 2.5). So we compute each position's key and value once and keep them: the **KV cache**. At a decode step the new token computes its query, key and value, appends its key and value to the cache and attends over the whole cache. The query of a token is never needed again, so queries are not cached.

### What the cache costs in memory

Per token and per layer the cache stores one key and one value vector for each key-value head. If the model has $L$ layers, $h_{kv}$ key-value heads, head dimension $d_h$ and $b$ bytes per number, the cache holds

$$
\text{KV bytes per token} \;=\; 2 \cdot L \cdot h_{kv} \cdot d_h \cdot b ,
$$

the 2 counting keys and values. The cache grows linearly with the number of tokens kept, which is the lecture's "KV cache (memory) grows $O(n)$".

> **Worked example 2.7: a cache for a 100 000-token transcript**
>
> Take an invented but typical-looking configuration: $L = 32$ layers, $h_{kv} = 8$ key-value heads, $d_h = 128$, and 16-bit numbers ($b = 2$ bytes). Then per token: $2 \cdot 32 \cdot 8 \cdot 128 \cdot 2 = 131\,072$ bytes (128 KiB). For $100\,000$ tokens: $131\,072 \times 100\,000 = 13\,107\,200\,000$ bytes, about $13.1$ GB (12.2 GiB). If instead each of the 32 layers had 32 key-value heads (plain multi-head attention) the cost would be four times larger: $524\,288$ bytes per token, $52.4$ GB for the same transcript. The state of a linear-attention layer with 8 heads of size $128 \times 128$ is $8 \cdot 128 \cdot 128 \cdot 2 = 262\,144$ bytes per layer, or $8\,388\,608$ bytes (about $8.4$ MB) for all 32 layers, independent of length. The cache exceeds that once $n > 8\,388\,608 / 131\,072 = 64$ tokens, the crossover in the previous figure.
>
> The cache lives on the accelerator next to the model weights. A longer context therefore means fewer simultaneous conversations per machine, and that is what you pay for when a provider prices long inputs higher.

### Why decode is slow: a roofline view

The lecture presents the roofline performance model (as an image). Its idea: a computation needs to do arithmetic and to move numbers from memory. Define the **arithmetic intensity** as the ratio

$$
I \;=\; \frac{\text{floating-point operations}}{\text{bytes moved from memory}} .
$$

An accelerator has a peak arithmetic rate (FLOP/s) and a memory bandwidth (bytes/s). The attainable rate is $\min(\text{peak},\ \text{bandwidth} \times I)$. The **ridge point** $I^\ast = \text{peak}/\text{bandwidth}$ separates *memory-bound* work ($I < I^\ast$) from *compute-bound* work.

Consider the weight matrices. One matrix with $m \cdot k$ entries stored in 16 bits is $2mk$ bytes. Multiplying it by one token vector takes $2mk$ operations (a multiply and an add per entry). So decoding one token has $I = 2mk / 2mk = 1$ FLOP per byte. If the same pass processes $B$ tokens (a prompt of $B$ tokens in prefill, or $B$ different requests batched together) the weights are still read once but the operations are $B$ times as many: $I = B$.

> **Worked example 2.8: prefill versus decode on a hypothetical accelerator**
>
> Let the accelerator have peak $10^{15}$ FLOP/s and bandwidth $3 \times 10^{12}$ bytes/s, so the ridge is $I^\ast = 333.3$ FLOP/byte. The model has $P = 8 \times 10^{9}$ parameters in 16 bits: $16$ GB of weights, and about $2P = 16$ GFLOP per token (ignoring attention and cache reads for simplicity).
>
> Decode, one token at a time: memory time $= 16\,\text{GB} / 3\,\text{TB/s} = 5.33$ ms; compute time $= 16\,\text{GFLOP} / 10^{15} = 0.016$ ms. Memory dominates by a factor of about 333, and the token rate is at most $1/0.00533 = 187.5$ tokens/s. The accelerator's arithmetic units are idle more than $99\%$ of the time (it attains $3 \times 10^{12} \cdot 1 = 3$ TFLOP/s, $0.3\%$ of peak).
>
> Prefill of a $2000$-token prompt: $2000 \times 16$ GFLOP $= 3.2 \times 10^{13}$ operations, so $32$ ms of compute, versus $5.33$ ms to read the weights once. It is compute-bound ($I = 2000 > 333$), with a rate of $2000 / 0.032 = 62\,500$ tokens/s. Reading the same $2000$ tokens by decode steps would take $2000 \times 5.33 = 10.7$ s.

<!-- visual:f2-4 -->

The figure puts the two phases on one roofline chart. Both axes are logarithmic. Decode sits far left on the sloped part of the roof; prefill sits right of the ridge on the flat part. Batching moves decode to the right because the weights are read once for the whole batch (each request still needs its own KV cache, so memory per request does not vanish), which is why serving systems batch.

Two practical consequences follow for you. **Output tokens cost more latency than input tokens**: a thousand-token reply is a thousand sequential memory-bound steps, while a thousand-token prompt is one parallel pass. And **time to first token** is dominated by prefill, so it grows with the length of the context.

### Speculative decoding

Since decode leaves the arithmetic units idle, we may spend extra arithmetic to cut the number of sequential steps. In **speculative decoding** (the lecture's slide, from the paper "Accelerating Large Language Model Decoding with Speculative Sampling") a small, fast **draft model** proposes $\gamma$ tokens in a row. The large **target model** then scores all $\gamma$ proposals in a *single* parallel pass (cheap, because it is like a short prefill). Proposals are accepted from the left while they agree with what the target would have done, and at the first disagreement the target supplies the correct token. The accept-or-correct rule is designed so that the final text has exactly the target model's distribution, so speculation changes speed and not the output distribution (this property is proved in the speculative sampling paper that the lecture cites, not in the lecture itself).

**How many tokens per target pass?** Suppose each proposed token is accepted independently with probability $\alpha$ (a simplifying assumption, and one that is only roughly true). The number of accepted tokens in a pass is $k$, the length of the accepted prefix, and the pass always yields one more token (the target's own correction, or a bonus token if all $\gamma$ were accepted). So a pass yields $k + 1$ tokens. We have $P(k \ge j) = \alpha^{j}$ for $j = 1, \ldots, \gamma$, so by the tail-sum formula for non-negative integer variables

$$
E[k + 1] \;=\; 1 + \sum_{j=1}^{\gamma} P(k \ge j) \;=\; \sum_{j=0}^{\gamma} \alpha^{j} \;=\; \frac{1 - \alpha^{\gamma + 1}}{1 - \alpha}.
$$

The last step is the finite geometric series. For $\alpha = 0.8$ and $\gamma = 4$: $(1 - 0.8^5)/0.2 = (1 - 0.32768)/0.2 = 3.3616$ tokens per target pass, instead of 1. If each draft token costs a fraction $c = 0.05$ of a target pass, one round costs $1 + \gamma c = 1.2$ target-pass equivalents, so the speed-up is $3.3616 / 1.2 = 2.80$. The lecture notes that "some domains are more predictable than others": code and boilerplate give higher $\alpha$, free creative text lower.

### Prefix caching, and why the order of your prompt matters

The KV cache is built from a *prefix*: the key and value of a token depend on every token before it. If a new request starts with exactly the same tokens as an earlier one, the earlier cache can be reused and prefill need only process the new suffix. Many providers expose this as prompt caching and bill cached input tokens at a lower rate. Chapter 1's loop re-sends the whole transcript each turn, so this is the main way to blunt its quadratic cost.

> **Worked example 2.9: what an insertion costs**
>
> An agent has a $50\,000$-token prefix (system prompt, tool schemas, history) already cached, and appends $500$ new tokens. Prefill processes $500$ tokens instead of $50\,500$: $101$ times less. At the $62\,500$ tokens/s of Worked example 2.8, that is $0.008$ s instead of $0.808$ s. Now suppose you insert one sentence near the *top* of the prompt. Every later token has a changed position (and a changed preceding context), so none of the cached entries is valid: all $50\,500$ tokens are prefilled again. The lecture's figure shows exactly this: an inserted word makes all the later positions, and hence the cached values, change. The lesson, which Section 2.11 turns into a rule, is to append to the end rather than edit the front.

## 2.8 Training: from pretraining to agent training

### The pipeline in one picture

A model like those you will build agents on is not trained once. The lecture lists four stages: **pretraining**, **midtraining**, **post-training** and **agent training**. Each stage uses the same machinery, gradient descent on a loss, but with different data and a different loss, and each moves the model closer to the behaviour an application needs.

<!-- visual:f2-5 -->

The figure lays the stages out left to right. Notice two things: the objective changes from "predict the next token" to "earn a reward", and the amount of data shrinks by orders of magnitude while the *selectivity* of the data grows.

### Pretraining: learn the distribution of text

Pretraining minimizes the cross-entropy loss of Section 2.2 over a very large corpus of text:

$$
\mathcal{L}(\theta) \;=\; -\frac{1}{N}\sum_{\text{positions}} \ln P_\theta(x_t \mid x_{<t}),
$$

where $\theta$ stands for all the network's parameters and $N$ is the number of token positions. No human labels are needed; the text supplies its own answers (the next token). That is why it scales: the supervision comes for free with the text.

What the model learns depends on what it reads, so the lecture spends time on **data**. The pipeline pictured in the lecture, from DataComp-LM (DCLM), has stages named on the figure: extracting text from raw web pages (HTML), identifying the language, applying rule-based filters, applying a learned quality filter, removing duplicates, and arriving at the final training data. The figure is an image and I do not rely on the exact order of its stages. The lecture also shows a sample of raw web text from the DCLM data, including forum posts and a Fortran documentation page, to make the point that pretraining data is a very mixed collection, and a slide on a math-specific pretraining set (Nemotron-CC-Math, from the cited arXiv title) to show that targeted collections are built by dedicated pipelines. A third slide shows The Pile, a dataset of diverse text for language modelling.

**Data mixing.** The corpus is a blend of sources (web, code, mathematics, books, and so on) and the blend proportions are a design choice. The lecture cites a framework for adjusting the mixture throughout model development (Olmix). The arithmetic is simple: a mixture is a vector of weights $w$ summing to 1, and a budget of $T$ training tokens gives $w_i T$ tokens from source $i$.

### Midtraining: shift the mixture towards what you need

After the main run, **midtraining** changes the data mix so that it concentrates on target domains such as mathematics and code (the lecture's wording). The loss is unchanged; only the sampling weights move.

> **Worked example 2.10: a mixture shift (illustrative numbers)**
>
> With a budget of $10^{12}$ tokens and a pretraining mix of $70\%$ web, $20\%$ code and $10\%$ mathematics, the mathematics share is $1.0 \times 10^{11}$ tokens. A midtraining mix of $40\%$, $30\%$ and $30\%$ over the same budget gives $3.0 \times 10^{11}$ mathematics tokens: three times as many. Each mixture sums to 100%, as it must. (The weights are invented; the lecture shows only charts of real mixtures.)

The lecture's evidence for why this stage exists is a set of cited findings: mixing more of your *target-domain* data into "pretraining" tends to help (the lecture cites a paper titled "The Finetuner's Fallacy: When to Pretrain with Your Finetuning Data"), and another paper title says that midtraining bridges the pretraining and post-training distributions. The figures are images, so the quantitative results are not reproduced here.

### Post-training: from predictor to assistant

A pretrained model continues text. Asked "What is the capital of France?" it may well continue with more quiz questions, because that is how such text looks on the web. **Post-training** reshapes the model into one that follows instructions. The lecture names three ingredients.

1. **Instruction fine-tuning** (supervised fine-tuning, SFT). Continue training with the same cross-entropy loss, but on examples of *instruction followed by a good response*. The lecture shows the result for the "Scaling Instruction-Finetuned Language Models" paper, whose point is that fine-tuning on many varied instructions improves a model across tasks. In practice the loss is often counted only on the response tokens, so the model learns to produce answers, not questions.
2. **Learning from human preferences.** Humans compare pairs of model replies; a model of their taste is learned, and the main model is then trained to produce replies that taste scores high. The lecture credits the InstructGPT paper ("Training language models to follow instructions with human feedback"), and the course lists RLHF and DPO among the preference-learning methods in its stack diagram.
3. **Reinforcement learning with verifiable rewards** (RLVR, below).

**Preference learning, in numbers.** *Beyond the course* (the lecture slide is a diagram of the InstructGPT recipe), the standard way to turn comparisons into a score is the Bradley–Terry model. A reward model assigns each reply $y$ a number $r(y)$. If humans preferred reply $y_w$ to reply $y_l$, the model is trained to make

$$
P(y_w \succ y_l) \;=\; \sigma\big(r(y_w) - r(y_l)\big), \qquad \sigma(u) = \frac{1}{1 + e^{-u}},
$$

large, by minimising $-\ln \sigma(r(y_w) - r(y_l))$. If the reward margin is $1.2$, then $\sigma(1.2) = 0.7685$ and the loss is $0.2633$; with margin 0 the model has no opinion, probability $0.5$ and loss $0.6931$. The reward model is then used as a training signal for the language model.

The lecture lists what goes wrong with human feedback: annotators can be unreliable; everyone has different preferences; the signal creates *bad incentives* for the model, with sycophancy (telling people what they want to hear) and an authoritative tone named explicitly; and the data itself can be sourced unethically. For an agent builder, the sycophancy item has a sharp consequence: a model trained to please may agree with a user's wrong claim, or report that a task succeeded because that is the pleasant answer. Your harness should check results rather than ask the model to vouch for them.

### RLVR: rewards you can compute

Human preferences are expensive and noisy. For some tasks the answer can be *checked by a program*. In **reinforcement learning with verifiable rewards** the reward comes from a verifier. The lecture lists unit tests, a Lean proof checker, exact match against a known answer and a check of system state; it says this is great for maths and code and that you must be careful about verifier design. Careless verifiers get exploited: if the unit tests are too weak, a model can learn to special-case them and still earn full reward. (That example is the author's, not the lecture's.)

The training problem is now: find parameters $\theta$ that maximise the expected reward $J(\theta) = E_{y \sim \pi_\theta}[r(y)]$, where $\pi_\theta$ is the model's distribution over complete outputs $y$ and $r(y)$ is the verifier's score (for example $1$ if all tests pass and $0$ otherwise). We cannot differentiate through the verifier, so we use the **log-derivative trick**. Since $\nabla_\theta \pi_\theta(y) = \pi_\theta(y)\, \nabla_\theta \ln \pi_\theta(y)$,

$$
\nabla_\theta J \;=\; \sum_{y} r(y)\, \nabla_\theta \pi_\theta(y) \;=\; \sum_{y} \pi_\theta(y)\, r(y)\, \nabla_\theta \ln \pi_\theta(y) \;=\; E_{y \sim \pi_\theta}\big[r(y)\, \nabla_\theta \ln \pi_\theta(y)\big].
$$

The right-hand side is an expectation over the model's own samples, so we can estimate it by sampling: sample outputs, score each with the verifier, and increase the log-probability of outputs in proportion to their reward. This is the basis of the policy-gradient methods used in practice (Chapter 9 covers the ones the course names, such as PPO and GRPO).

> **Worked example 2.11: the gradient in the smallest possible case**
>
> Let the model choose between two complete answers, one correct ($r = 1$) with probability $p = \sigma(z)$ and one wrong ($r = 0$), where $z$ is a single logit. Take $p = 0.25$, so $z = \ln\frac{p}{1-p} = \ln\frac13 = -1.0986$. The expected reward is $J = p$, and the derivative is $\frac{dJ}{dz} = p(1-p) = 0.1875$, because $\sigma'(z) = \sigma(z)(1 - \sigma(z))$.
>
> Via the estimator: $\frac{d \ln p}{dz} = 1 - p = 0.75$ for the correct answer. Only the correct answer has $r \ne 0$, and it occurs with probability $p$, so the expectation is $p \cdot 1 \cdot (1 - p) = 0.1875$. The two routes agree, as the identity promises. Note the shape: $p(1-p)$ is small when $p$ is near $0$ or $1$. If the model *never* succeeds, there is nothing to reinforce, which is one reason hard tasks need curricula or partial-credit rewards.

### Agent-specific training

The last stage is training the model on **agent behaviour**: multi-step trajectories of actions and observations inside an environment. The lecture's example is SWE-smith, from the paper "Scaling Data for Software Engineering Agents", which builds data for software-engineering agents at scale. The idea matches Chapter 1: if an agent is a loop of model calls, the trajectories of successful loops are themselves training data. The lecture's later sessions return to this (Chapter 9, "Optimization", and the data chapters).

## 2.9 Test-time scaling: spending compute at inference

### The problem and the idea

Pretraining makes a model better by spending more compute *before* deployment. **Inference-time scaling**, also called **test-time scaling**, asks whether we can make a fixed model better by spending more compute *when answering*. The lecture presents two families: let the model think longer (reasoning), and ask the model many times (repeated sampling).

### Thinking longer

**Chain of thought** (the lecture cites the paper "Chain-of-Thought Prompting Elicits Reasoning in Large Language Models") means writing out intermediate steps before the answer. Because the model produces one token at a time, the intermediate tokens are extra computation: each new token gets another full pass through the network, reading everything written so far. A **reasoning LLM** is a model trained to produce such an explicit working-out as a long hidden or visible segment before the final reply.

The lecture's example compares a traditional model with a reasoning model on a pricing puzzle: a jacket costs $\$80$; the store raises the price by $25\%$ and then offers a $25\%$ discount on the new price; what is the final price? The reasoning model starts by thinking that adding $25\%$ and subtracting $25\%$ appears to cancel, then says "wait": the two percentages have different bases. The raise is $25\%$ of $\$80 = \$20$, giving $\$100$; the discount is $25\%$ of $\$100 = \$25$, giving $\$75$. It checks: $80 + 20 - 25 = 75$. The final price is $\$75$, which is $\$5$ less than the original. The traditional model's response in the lecture reaches the same answer by direct steps. The point is the *behaviour* of the reasoning model: it proposes, doubts, and verifies, spending tokens to do so.

**Controlling effort.** More thinking costs more tokens, latency and money, so providers expose a dial. The lecture shows model families with levels such as low, medium and high or "max", and shows an open-weight model (GPT-OSS) whose reasoning level is set by a line in the system prompt: "Reasoning: low", "Reasoning: medium" or "Reasoning: high". It also describes two ways such control is trained. One approach uses a reward of $1$ for a correct answer, $0$ for a wrong one and $-1$ for a wrong answer that also exceeds a token budget. The other distils a student model from multiple teachers run at high, medium and low effort, with a penalty weight $\lambda$ set higher for low effort and lower for high effort. (The extracted slide text attributes these to Inkling from Thinking Machines and Kimi K3 from Moonshot respectively, as far as the layout shows.)

For an agent, the implication is a *budget decision*: a planning step may deserve high effort, a routine tool call very little. The token budget of Chapter 1's loop now has to include reasoning tokens.

### Asking many times: repeated sampling

Instead of one long answer, draw $k$ independent samples (at a nonzero temperature, so they differ) and use the best. The lecture cites "Large Language Monkeys: Scaling Inference Compute with Repeated Sampling" and shows its result in figures. The quantity of interest is **coverage**, the probability that *at least one* of $k$ samples is correct, called **pass@k**. If each sample is independently correct with probability $p$, then $P(\text{all } k \text{ fail}) = (1-p)^k$, so

$$
\text{pass@}k \;=\; 1 - (1 - p)^k .
$$

With $p = 0.3$: pass@1 is $0.3$ and pass@5 is $1 - 0.7^5 = 1 - 0.16807 = 0.83193$. Five samples take a one-in-three solver to better than four in five. This is only useful if you can *recognise* the correct sample, which is where a verifier is needed: unit tests, a proof checker, or the other checks of Section 2.8.

**Estimating pass@k from data.** If you ran $n$ samples and $c$ were correct, the plug-in estimate $1-(1-c/n)^k$ is biased. An unbiased estimate chooses $k$ of the $n$ samples uniformly at random without replacement: the probability that *all* chosen samples are wrong is $\binom{n-c}{k} / \binom{n}{k}$, so

$$
\widehat{\text{pass@}k} \;=\; 1 - \frac{\binom{n-c}{k}}{\binom{n}{k}} .
$$

For $n = 10$, $c = 3$, $k = 5$: $\binom{7}{5} = 21$, $\binom{10}{5} = 252$, so the estimate is $1 - 21/252 = 0.9167$. The lecture on tool use gives the matching reliability metric for agents: pass^k, the probability that *all* $k$ sampled trials succeed, which equals $\binom{c}{k}/\binom{n}{k}$ given $c$ of $n$ succeed, and which for an independent success rate $p$ is $p^k$. An agent with $p = 0.9$ per attempt has pass@5 close to 1 but pass^5 $= 0.9^5 = 0.5905$. Choose the metric that matches your use: pass@k when you can pick the best attempt, pass^k when every attempt must work, as for a customer-facing agent.

### Without a verifier: self-consistency

If you cannot check an answer, you can still *vote*. In **self-consistency** (the lecture cites "Self-Consistency Improves Chain of Thought Reasoning in Language Models") you sample several reasoning paths, extract each final answer and return the most common one. For intuition, suppose the answer is either correct (probability $p$) or wrong, and the $k$ samples are independent. With an odd $k$, the majority is correct when more than $k/2$ samples are correct:

$$
P(\text{majority correct}) \;=\; \sum_{j > k/2} \binom{k}{j}\, p^{j} (1-p)^{k-j}.
$$

For $p = 0.6$ and $k = 5$: $\sum_{j=3}^{5}$ gives $0.68256$; for $k = 9$ it is $0.73343$. Voting helps because errors tend to scatter while correct reasoning tends to agree. But the formula hides two conditions. In this two-outcome model, if $p < 0.5$ voting makes things *worse* ($p = 0.4$, $k = 5$ gives $0.31744$; if wrong answers instead scatter over many different values, a plurality can still win with $p < 0.5$, but you cannot count on it), and the independence assumption fails when the same misleading prompt produces the same wrong answer in every sample, which is common. Voting amplifies a model's majority belief, right or wrong.

> **Worked example 2.12: the cost side**
>
> Each of $k$ samples is a full generation. Five samples of a $1000$-token answer cost $5000$ output tokens instead of $1000$, five times as much, in exchange for the gain of $0.6 \to 0.68$ (voting) or $0.6 \to 0.99$ (pass@5 with a perfect verifier: $1 - 0.4^5 = 0.98976$). The second gain is much larger, which is the practical reason to invest in verifiers.

<!-- visual:i2-2 -->

In the interactive, raise $k$ and compare the two curves for the same $p$. Then slide $p$ below $0.5$ and watch the voting curve fall while pass@k still rises.

## 2.10 Structured input and output, and constrained decoding

### The problem

In a compound system (Chapter 1) the model is one component among retrievers, tools and validators. Components can only work together if they share a **contract**: a fixed format that one side writes and the other can parse. A tool call is the clearest case. The tool executor needs a tool name that exists and arguments of the right types. A reply that is nearly JSON, or that is JSON wrapped in chatty prose, crashes the pipeline.

### A ladder of guarantees

The lecture shows several ways to make the model respect a format. They differ in how strong a guarantee they give.

| Method | How it works | Guarantee |
|---|---|---|
| Ask in the prompt | Describe the format and examples in the instructions | None: the model usually complies |
| Typed signature (DSPy) | A library builds a prompt from declared input and output fields, then parses the reply | Parsing can fail; library can validate and retry |
| Constrained decoding | The decoder only allows tokens that keep the output valid | The output is *syntactically valid by construction* |
| Classifier head | A small trained layer maps the model's embeddings to a fixed set of labels | The output is always one of the labels |

**DSPy signatures.** The lecture shows a signature that extracts contact information: input field `message`, output fields `name` (a string), `email` (a string or none) and `intent` (one of meeting, intro, follow-up). The library turns this into a system prompt that lists the fields, tells the model to mark each field with a delimiter such as `[[ ## name ## ]]`, and states the type rules (for example, that the intent must exactly match one of the three labels, with no extra characters). The model's reply is then parsed back into typed values. Notice what this is: a *request* to the model, backed by parsing and validation, not a physical constraint. It works well when the model is capable and is cheap to adopt, but a malformed reply is possible.

**Retries.** If a single attempt is valid with probability $0.9$, then three independent attempts contain at least one valid reply with probability $1 - 0.1^3 = 0.999$. Retrying is a legitimate repair, but each retry costs tokens and latency, and the independence assumption again fails when the cause is a hard input.

### Constrained decoding: the mechanism

**Constrained decoding** forces the output into a given structure *during* generation. The lecture's picture, from the SGLang paper, uses a **finite-state machine** (FSM) for decoding. An FSM is a set of states with transitions labelled by symbols; a string is valid exactly if it traces a path from the start state to an accepting state. A JSON schema or regular expression can be compiled into such a machine. At each decoding step:

1. Look at the machine's current state and find which tokens would keep a path to an accepting state possible. Call this set $A$.
2. Set the logit of every token outside $A$ to $-\infty$.
3. Apply the usual softmax and sampling rule (Section 2.4). Since $e^{-\infty} = 0$, forbidden tokens have probability exactly 0.
4. Move the machine to its new state with the chosen token.

```
state = machine.start
while state is not accepting-and-final:
    logits = model.next_token_logits(prefix)
    allowed = machine.allowed_tokens(state)
    logits[v] = -infinity for every v not in allowed
    token = sample(softmax(logits))
    prefix.append(token)
    state = machine.step(state, token)
```

The mechanism is the same masking that implements the causal mask in attention (Section 2.5): minus infinity before the softmax makes a probability zero.

> **Worked example 2.13: masking the first token of the `intent` field**
>
> Suppose the model's next-token probabilities at the start of the `intent` value are: "meeting" $0.30$, "intro" $0.05$, "follow" $0.10$ (the first piece of "follow-up"), "Sure" $0.40$, "The" $0.15$. The schema allows only the three labels. The allowed set is {meeting, intro, follow} with total mass $0.45$; the other $0.55$ of the probability, mostly a polite opening such as "Sure", is exactly what a prompt-only approach would sometimes emit.
>
> After masking and renormalising: meeting $0.30/0.45 = 0.6667$, intro $0.1111$, follow $0.2222$. Whatever the sampler picks is a legal start of a legal value.

<!-- visual:f2-6 -->

The figure draws the machine for the `intent` field and, beside it, the bar chart before and after masking at the first state. The grey bars are the forbidden tokens.

**What constraining does not do.** Three limits matter.

1. *Syntax, not truth.* The output will be valid JSON with the right keys, but the *values* may still be wrong. A validated `{"city": "Stanford"}` can name the wrong city.
2. *Local renormalisation distorts the distribution.* Masking removes forbidden tokens at each step and renormalises, which is not the same as asking "what would the model have said, given that the *whole* output is valid?" The next example shows the gap.
3. *Cost and coverage.* Compiling a schema to a machine takes work, and a constraint can force the model to spend tokens on a form it finds unnatural. Not every provider exposes the feature.

> **Worked example 2.14: when token-level masking misleads**
>
> Suppose exactly two outputs are valid: A is the two-token string "x y" and B is "z w". The model gives $P(x) = 0.4$, $P(z) = 0.4$, and the other $0.2$ goes to tokens that begin no valid string. After "x", the model gives $P(y \mid x) = 0.05$ (it expected something else); after "z", $P(w \mid z) = 0.95$.
>
> The model's probabilities for the two valid strings are $P(A) = 0.4 \times 0.05 = 0.02$ and $P(B) = 0.4 \times 0.95 = 0.38$. Conditioned on being valid, $P(A \mid \text{valid}) = 0.02/0.40 = 0.05$ and $P(B \mid \text{valid}) = 0.95$.
>
> Token-level masking instead renormalises at the first step to $x\!: 0.5$ and $z\!: 0.5$, then at the second step only $y$ (after x) or $w$ (after z) is allowed and gets probability 1. The result is $P(A) = 0.5$, $P(B) = 0.5$. The sampler now produces A ten times as often as the conditional would. The model "wanted" B, but masking pushed half the mass onto a branch the model considered a dead end.

This effect is why constrained outputs can feel subtly worse, and why advanced systems look ahead or use grammar-aware sampling. For most agent uses (tool-call syntax) the schema is simple enough that the distortion is small, but you should know it exists.

### Tool calling is structured output

A **tool call** is a structured output: the model emits a record naming a function and its arguments, the harness validates the record against the tool's JSON schema, executes it and returns the result. Lecture 4's slide shows the pair. A tool schema: name "get_weather", a description, parameters of type object with a string property "city", with "city" required. A model output: a "tool_call" with name "get_weather" and arguments {"city": "Stanford"}. Validation is a mechanical check: is the output an object, does it contain every required key, does each value have the declared type? In the example above `{"city": "Stanford"}` passes, `{"town": "Stanford"}` fails (missing key) and `{"city": 5}` fails (wrong type).

The lecture's Toolformer example makes the deeper point that a tool call is also something a model can *learn* to write: Toolformer teaches a model to insert API calls into its own text. Chapter 4 covers tool use in depth, including how models learn it and how to evaluate it. For now keep the structure in mind: a tool call is next-token prediction, steered by training (Section 2.8) and, where available, by the constrained decoding above.

### Narrowing the model: classifiers

Sometimes the right way to constrain a model is to remove its freedom to write at all. The lecture shows two such designs: train a small head on top of embeddings that maps to class labels (a **classifier**), and "System One" models, which it describes as roughly classifiers with adaptable options for making decisions. With $C$ classes the head computes logits $\ell = W h + b$ from an embedding $h$ and applies the softmax over only $C$ entries. The output is always a valid label, with no format to violate. Use this for decisions with a fixed answer set: routing a request to the right tool, flagging a message as safe or unsafe, classifying intent.

## 2.11 Context engineering: deciding what the model reads

### The problem

By now you know that the model computes its answer *only* from the tokens in its window (plus whatever the weights memorised in training). The window is therefore the one channel through which an agent can supply information. **Context engineering** is the discipline of deciding, at every call, what goes into that window and in what order. The lecture's definition-by-example lists what an agent's context contains: the system prompt, the message history, memories, tool-call results and attached files.

### Why not put everything in?

Modern windows are long, so it is tempting to include everything. The lecture's answer is **context rot**: its figures, from the OOLONG benchmark paper ("Evaluating Long Context Reasoning and Aggregation Capabilities"), show performance on long-context tasks degrading as the context grows. The figures are images, so no numbers are quoted here. We can see several mechanisms from earlier in this chapter.

- **Attention is a budget of 1.** Each softmax row sums to 1, so every extra token takes some weight from the others. Suppose one relevant key outscores each of the $n - 1$ distractors by a margin $\Delta$ in the scaled score. Its weight is $e^{\Delta}/(e^{\Delta} + n - 1)$. For $\Delta = 5$: with $n = 100$ the weight is $148.4/(148.4 + 99) = 0.60$; with $n = 10\,000$ it is $148.4/(148.4 + 9999) = 0.0146$. The same evidence is almost drowned out. (This is an author illustration with idealised equal distractors; real attention is learned and can sharpen.)
- **Trained length.** The model has seen long inputs only up to its training length (Section 2.6), and linear-attention layers hold a bounded state, so long inputs are harder.
- **Money and time.** Prefill cost and cache memory grow with the window (Section 2.7).

> **Key idea: more context is not more information**
>
> The goal is the *smallest* set of tokens that contains what the next step needs. Everything else costs money and competes for attention.

### Practical principles

The lecture offers practical tips and says there is no single way to build the context: you will experiment with it in the first homework.

**Avoid bloat.** Sometimes a few tools are all you need: the lecture's example is the Pi harness, which has just four tools (read, write, edit and bash), and it cites a post about the "harness tax" of coding agents. Every tool schema occupies tokens on every call and presents the model with another choice. When there is a lot to draw on, **retrieve** rather than include: use retrieval to recover the most relevant memories or files, which is the subject of Chapter 3.

**Add sequentially.** Because of prefix caching (Worked example 2.9), the cheap operation is *appending* to the end of the context, and the expensive operation is changing anything earlier. Keep the system prompt and tool list stable and put changing content last. The lecture's figure of the invalidated cache (an inserted word that shifts all later positions) is the picture to remember.

> **Worked example 2.15: the price of a twenty-turn run**
>
> An agent has a $5000$-token fixed prefix and each turn adds $1000$ tokens (the model's reply plus the tool result). The input at turn $k$ is $5000 + 1000(k - 1)$ tokens. Over $20$ turns the total input is $20 \times 5000 + 1000 \times (0 + 1 + \cdots + 19) = 100\,000 + 190\,000 = 290\,000$ tokens, the quadratic growth of Chapter 1.
>
> With perfect prefix caching, only the new tokens need computing: $5000$ at turn 1 and $1000$ at each of the other $19$ turns, $24\,000$ in all. Suppose cached tokens are billed at $10\%$ of the normal input price (an illustrative ratio, so check your provider's actual one). The cost in full-price-equivalent tokens is $24\,000 + 0.1 \times (290\,000 - 24\,000) = 24\,000 + 26\,600 = 50\,600$, which is $5.73$ times less than $290\,000$. Break the cache by editing the prefix at every turn and you pay the full $290\,000$.

**Evaluate empirically.** There is no formula that gives the best context. The lecture's advice is to set up benchmarks or evals and test changes. Treat a context policy (what to include, how to order it, when to compress) as a hypothesis, not a belief.

**Compaction.** When the context nears the window, the agent must rewrite it shorter. The lecture frames the decision: by the time you compact, the context has grown very long; the new question is what to keep. Keep too much and you will have to compact again soon; drop too much and you may lose context needed to finish the task. The first half is arithmetic. Let the window be $W$, the fixed prefix $S$, each turn add $g$ tokens, and let the compacted summary have $s$ tokens. The number of turns until the *next* compaction is $\lfloor (W - S - s)/g \rfloor$. With $W = 100\,000$, $S = 5000$, $g = 1000$: a summary of $8000$ tokens buys $87$ turns, a summary of $40\,000$ tokens only $55$. The second half is not arithmetic: no formula says which facts are critical, which is why compaction needs the evaluation habit above. Chapter 6 treats compaction and the related context-management patterns in detail.

### A different philosophy: recursive language models

The lecture closes with a very different view, **recursive language models** (RLMs, from the paper "Recursive Language Models" and an accompanying blog post). Instead of compressing the context so that it fits one window, a model is allowed to process the text in pieces by calling language models recursively. The lecture presents this only through figures, and the paper is not part of our materials, so we say no more than that it treats the long input as something to be *explored by programmatic calls* rather than *read in a single pass*, and note it as a pointer for further reading.

## 2.12 Which model properties matter for an agent?

Putting the chapter together, here is a checklist an agent engineer can use when choosing a model, and the section that explains each item. The lecture itself names four concerns: handling long contexts, inference efficiency, matching the model to the application, and designing the scaffolding around the model's strengths and weaknesses. The rest of the table is the author's synthesis of the chapter.

| Property | What to ask | Mechanism | Section |
|---|---|---|---|
| Cost per task | Tokens in, out, reasoning, cached share | Quadratic re-reading, caching | 2.7, 2.11 |
| Latency | Time to first token; seconds per output token | Prefill versus decode | 2.7 |
| Instruction following | Does it obey the system prompt and format? | Instruction tuning, preferences | 2.8 |
| Long context | Does quality hold at your real context length? | Attention dilution, trained length | 2.5, 2.6, 2.11 |
| Tool and format reliability | How often is a call well-formed and correct? | Training and constrained decoding | 2.8, 2.10 |
| Reasoning effort | Can you set it per step? | Test-time scaling | 2.9 |
| Variation | How much do repeated runs differ? | Sampling | 2.4 |

Two habits follow. **Measure on your own task** with your own context sizes: a benchmark score on short prompts says little about a 100 000-token agent run. And **design the harness for the model's weaknesses**: keep the front of the prompt stable, retrieve instead of dumping, validate every structured output, and use verifiers wherever you can compute one.

## 2.13 Exercises

1. **(Concept)** Is a spam classifier that outputs "spam" or "not spam" for an email generative or discriminative? Is a language model? Explain what property of the language model lets it write text, and why the classifier cannot.
2. **(Computation)** A model assigns the conditional probabilities $P(\text{the}) = 0.05$, $P(\text{cat} \mid \text{the}) = 0.01$, $P(\text{sat} \mid \text{the cat}) = 0.2$, $P(\text{down} \mid \text{the cat sat}) = 0.1$. Compute the sequence probability, its natural logarithm, the average per-token loss in nats and the perplexity.
3. **(Computation)** The correct next token received probability $0.02$. Give the cross-entropy loss in nats, in bits and in base-10 units. What would the loss be if the probability had been $0.001$, and if it had been $1$?
4. **(Computation)** Using the four merges learned in Worked example 2.2 (in order: e+s, es+t, l+o, lo+w), tokenize "lowest", "newer" and "slow". How many tokens does each need?
5. **(Computation)** A model's logits for three tokens are $(2, 1, 0)$. Compute the sampling distribution at temperature $T = 1$, $T = 0.5$ and $T = 2$.
6. **(Proof)** Let the logits $z_1, \ldots, z_m$ have a unique maximum $z_a$. Prove that $p_a^{(T)} \to 1$ as $T \to 0^{+}$, and that every $p_v^{(T)} \to 1/m$ as $T \to \infty$.
7. **(Computation)** A distribution over six tokens is $(0.40, 0.25, 0.15, 0.10, 0.06, 0.04)$. Give the renormalised distribution under top-$k$ with $k = 3$. How many tokens does top-$p$ keep for $p = 0.5$, $0.65$, $0.7$ and $0.9$? Comment on the case $p = 0.65$.
8. **(Computation)** A toy model has first-step probabilities A $0.45$, B $0.35$, C $0.20$. After A: x $0.3$, y $0.3$, z $0.4$. After B: x $0.8$, y $0.2$. After C: x $1.0$. Find the greedy sequence, the most probable sequence, and the result of beam search with width 2. Which sequence is second best overall, and does the beam find it?
9. **(Proof and computation)** Let $q$ and $k$ be vectors in $\mathbb{R}^{d_k}$ whose entries are independent with mean 0 and variance 1. Prove that $q \cdot k$ has variance $d_k$. For $d_k = 64$, find the softmax weight of one key with score $8$ among $63$ keys with score $0$, before and after dividing by $\sqrt{d_k}$.
10. **(Computation)** One head with $d_k = d_v = 1$ has queries $(1, 2, 1)$, keys $(1, 0, 2)$ and values $(1, 2, 3)$ for three tokens. Compute the causal attention output for each token.
11. **(Computation)** For one head and one sequence, count the unmasked entries of the score matrix for $n = 1000$ and $n = 2000$ tokens, and the ratio. Then, for a decoder-only model with $d = 4096$ and $32$ blocks, use the $12 d^2$ rule to estimate the block parameters.
12. **(Proof)** Without softmax, with the causal mask, show that the output row $t$ of $(QK^{\top} \odot \text{mask})V$ equals $S_t q_t$ where $S_t = \sum_{j \le t} v_j k_j^{\top}$. Check it for $Q = \begin{bmatrix} 1 & 0\\ 1 & 1\end{bmatrix}$, $K = \begin{bmatrix} 1 & 1\\ 0 & 1\end{bmatrix}$, $V = \begin{bmatrix} 1 & 2\\ 3 & 4\end{bmatrix}$.
13. **(Computation)** A model has $48$ layers, $4$ key-value heads, head dimension $128$ and 16-bit cache entries. How large is the KV cache for a $200\,000$-token context? How many such contexts fit in $40$ GB? What if the cache is stored in 8-bit numbers?
14. **(Computation)** A $70$-billion-parameter model in 16 bits runs on an accelerator with $10^{15}$ FLOP/s and $3 \times 10^{12}$ bytes/s. Estimate the decode speed at batch size 1, the aggregate speed at batch size 32 (is it still memory-bound?), and the prefill time for a $4000$-token prompt.
15. **(Proof and computation)** In speculative decoding with independent acceptance probability $\alpha$ and $\gamma$ proposed tokens, derive the expected number of tokens per target pass. Evaluate it for $\alpha = 0.6$, $\gamma = 3$. If a draft token costs $0.1$ of a target pass, what is the speed-up? Find the limit as $\alpha \to 1$.
16. **(Application)** A solver succeeds with probability $0.2$ per sample. (a) How many samples are needed for pass@k to reach $0.9$? (b) From $n = 20$ runs with $c = 4$ correct, estimate pass@3. (c) For $p = 0.55$ and $7$ independent samples, what is the chance that a majority vote is correct?
17. **(Proof)** Show that $E_{y \sim \pi_\theta}[\nabla_\theta \ln \pi_\theta(y)] = 0$. Deduce that subtracting a constant baseline $b$ from the reward does not change the policy gradient. Verify it in the two-outcome example of Worked example 2.11 with $b = p = 0.25$.
18. **(Computation)** Two valid outputs exist: A = "a b" and B = "c d". The model has $P(a) = 0.2$, $P(b \mid a) = 0.05$, $P(c) = 0.2$, $P(d \mid c) = 0.95$, and the remaining $0.6$ goes to tokens that begin no valid string. Compute the probabilities of A and B conditioned on validity, and under token-level masking.
19. **(Application)** An agent has an $8000$-token fixed prefix, each turn adds $1500$ tokens, and a run has $12$ turns. Compute total input tokens, tokens computed with perfect prefix caching, and the full-price-equivalent cost if cached tokens cost $10\%$. Then suppose at turn $7$ a tool description in the prefix is edited, invalidating the cache for that turn only: how much extra full-price-equivalent cost does that turn add?
20. **(Application)** A context window is $128\,000$ tokens, the fixed prefix is $6000$, each turn adds $2000$. After a compaction the summary has $10\,000$ tokens, or alternatively $60\,000$. How many turns until the next compaction in each case? What does the comparison suggest about the trade-off, and what does it leave out?

### Solutions

> **Solution 2.1**
>
> A spam classifier learns a boundary between classes: it models $P(\text{label} \mid \text{email})$ and is discriminative. A language model models the probability of token sequences $P(x_1, \ldots, x_n)$, the distribution of the data itself, so it is generative. Because it defines a next-token distribution for any prefix, we can draw a token from it, append it and repeat. A classifier has only two possible outputs and no distribution over emails, so there is nothing to sample that looks like an email.

> **Solution 2.2**
>
> Product: $0.05 \times 0.01 = 0.0005$; $\times 0.2 = 0.0001$; $\times 0.1 = 10^{-5}$.
>
> Logarithms: $\ln 0.05 = -2.9957$, $\ln 0.01 = -4.6052$, $\ln 0.2 = -1.6094$, $\ln 0.1 = -2.3026$. Sum: $-11.5129$ (check: $\ln 10^{-5} = -5 \times 2.3026 = -11.5129$).
>
> Average loss: $11.5129 / 4 = 2.8782$ nats. Perplexity: $e^{2.8782} = 17.78$ (equivalently $(10^{5})^{1/4} = 10^{1.25} = 17.78$).

> **Solution 2.3**
>
> Nats: $-\ln 0.02 = 3.9120$. Bits: divide by $\ln 2 = 0.6931$: $5.6439$. Base 10: divide by $\ln 10 = 2.3026$: $1.6990$.
>
> For $0.001$: $-\ln 0.001 = 6.9078$ nats. For probability $1$: $-\ln 1 = 0$, no penalty.

> **Solution 2.4**
>
> "lowest" = l o w e s t. Merge e+s: l o w es t. Merge es+t: l o w est. Merge l+o: lo w est. Merge lo+w: low est. Two tokens: low, est.
>
> "newer" = n e w e r. The pair (e, s) does not occur, so neither does (es, t); (l, o) and (lo, w) do not occur either. No merge applies: 5 tokens.
>
> "slow" = s l o w. e+s and es+t do not apply. l+o gives s lo w; lo+w gives s low. Two tokens: s, low.

> **Solution 2.5**
>
> $T = 1$: $e^2 = 7.3891$, $e^1 = 2.7183$, $e^0 = 1$, sum $11.1073$. Probabilities $0.6652$, $0.2447$, $0.0900$.
>
> $T = 0.5$: logits$/T = (4, 2, 0)$. $e^4 = 54.598$, $e^2 = 7.389$, $1$, sum $62.987$. Probabilities $0.8668$, $0.1173$, $0.0159$.
>
> $T = 2$: logits$/T = (1, 0.5, 0)$. $e^1 = 2.7183$, $e^{0.5} = 1.6487$, $1$, sum $5.3670$. Probabilities $0.5065$, $0.3072$, $0.1863$.
>
> Each triple sums to 1. Lower temperature concentrates mass on the top token ($0.8668 > 0.6652 > 0.5065$).

> **Solution 2.6**
>
> Write $\delta = z_a - \max_{v \ne a} z_v > 0$ (this exists because the maximum is unique). Dividing numerator and denominator of $p_a^{(T)}$ by $e^{z_a/T}$ gives $p_a^{(T)} = 1 / \big(1 + \sum_{v \ne a} e^{-(z_a - z_v)/T}\big)$. Each exponent satisfies $z_a - z_v \ge \delta$, so each term is at most $e^{-\delta/T}$ and the sum is at most $(m - 1)e^{-\delta/T}$, which tends to 0 as $T \to 0^{+}$. Hence $p_a^{(T)} \ge 1/(1 + (m-1)e^{-\delta/T}) \to 1$; since probabilities sum to 1, all the others tend to 0.
>
> As $T \to \infty$, $z_v / T \to 0$ for every $v$, so $e^{z_v/T} \to 1$ and $p_v^{(T)} \to 1/\sum_u 1 = 1/m$ (a finite sum, so the limit may be taken termwise).

> **Solution 2.7**
>
> Top-3 total mass $0.40 + 0.25 + 0.15 = 0.80$. Renormalised: $0.5$, $0.3125$, $0.1875$ (that is, $1/2$, $5/16$, $3/16$).
>
> Cumulative sums: $0.40$, $0.65$, $0.80$, $0.90$, $0.96$, $1.00$. Smallest set with cumulative mass at least $p$: $p = 0.5$ gives $2$ tokens; $p = 0.65$ gives $2$; $p = 0.7$ gives $3$; $p = 0.9$ gives $4$.
>
> The case $p = 0.65$ sits exactly on the boundary: the first two tokens sum to exactly $0.65$. With the rule "at least $p$" the set has $2$ tokens; an implementation using "strictly more than $p$" would keep $3$. In floating-point arithmetic $0.40 + 0.25$ may not equal $0.65$ exactly either, so boundary cases are implementation-dependent.

> **Solution 2.8**
>
> Sequence probabilities: Ax $0.45 \times 0.3 = 0.135$; Ay $0.135$; Az $0.45 \times 0.4 = 0.18$; Bx $0.35 \times 0.8 = 0.28$; By $0.35 \times 0.2 = 0.07$; Cx $0.20 \times 1 = 0.20$. They sum to $1$.
>
> Greedy: A (largest first step), then z (largest after A): $0.18$. Most probable: Bx, $0.28$. Beam of width 2 keeps A and B after step 1, expands to Ax, Ay, Az, Bx, By and keeps the best: Bx ($0.28$) and Az ($0.18$). Its top result is Bx, the optimum.
>
> The overall second best is Cx ($0.20$). The beam does not find it, because C was discarded after the first step. Beam search is a heuristic: it can find the best sequence here, but it does not rank everything.

> **Solution 2.9**
>
> Each product $q_i k_i$ has mean $E[q_i]E[k_i] = 0$ and variance $E[q_i^2 k_i^2] - 0 = E[q_i^2]E[k_i^2] = 1 \cdot 1 = 1$, using independence. The $d_k$ products are independent, so the variances add: $\text{Var}(q \cdot k) = d_k$.
>
> For $d_k = 64$: the weight of the high key before scaling is $e^{8}/(e^{8} + 63) = 2980.96/3043.96 = 0.9793$. After dividing the scores by $\sqrt{64} = 8$ the high score is $1$: $e/(e + 63) = 2.7183/65.7183 = 0.0414$. Unscaled attention is nearly one-hot; scaled attention stays soft.

> **Solution 2.10**
>
> With $d_k = 1$ the scaling factor is $1$.
>
> Token 1: it sees only itself, so weight $1$ and output $v_1 = 1$.
>
> Token 2: scores $q_2 k_1 = 2$, $q_2 k_2 = 0$. Weights: $e^2/(e^2 + 1) = 7.3891/8.3891 = 0.8808$ and $0.1192$. Output: $0.8808 \cdot 1 + 0.1192 \cdot 2 = 1.1192$.
>
> Token 3: scores $q_3 k_1 = 1$, $q_3 k_2 = 0$, $q_3 k_3 = 2$. Exponentials $2.7183$, $1$, $7.3891$, sum $11.1073$. Weights $0.2447$, $0.0900$, $0.6652$. Output: $0.2447 \cdot 1 + 0.0900 \cdot 2 + 0.6652 \cdot 3 = 2.4205$ (using unrounded weights; rounding the weights to four places first gives $2.4203$).

> **Solution 2.11**
>
> A causal head keeps entries $(i, j)$ with $j \le i$: $1 + 2 + \cdots + n = n(n+1)/2$. For $n = 1000$: $500\,500$. For $n = 2000$: $2000 \cdot 2001/2 = 2\,001\,000$. Ratio: $2\,001\,000 / 500\,500 = 3.998$, close to $4$: doubling the context nearly quadruples the score work.
>
> Parameters: attention $4d^2 = 4 \cdot 16\,777\,216 = 67\,108\,864$; feed-forward $8d^2 = 134\,217\,728$; total $12 d^2 = 201\,326\,592$ per block. For $32$ blocks: $6\,442\,450\,944$, about $6.4$ billion (excluding embeddings).

> **Solution 2.12**
>
> Row $t$ of $(QK^{\top} \odot \text{mask})V$ is $\sum_{j} \text{mask}_{tj}\,(q_t \cdot k_j)\, v_j = \sum_{j \le t} (k_j^{\top} q_t)\, v_j$. For each $j$, $v_j (k_j^{\top} q_t) = (v_j k_j^{\top}) q_t$, since matrix multiplication is associative and $k_j^{\top} q_t$ is a scalar. Summing over $j$ and factoring $q_t$ out on the right gives $(\sum_{j \le t} v_j k_j^{\top}) q_t = S_t q_t$.
>
> Numerics: $QK^{\top} = \begin{bmatrix} 1 & 0\\ 2 & 1\end{bmatrix}$ (already lower triangular), so the outputs are row 1: $1 \cdot (1, 2) = (1, 2)$ and row 2: $2 \cdot (1, 2) + 1 \cdot (3, 4) = (5, 8)$.
>
> Recurrence: $S_1 = v_1 k_1^{\top} = \begin{bmatrix} 1\\ 2\end{bmatrix}\begin{bmatrix} 1 & 1\end{bmatrix} = \begin{bmatrix} 1 & 1\\ 2 & 2\end{bmatrix}$ and $S_1 q_1 = S_1 (1, 0) = (1, 2)$. Then $S_2 = S_1 + \begin{bmatrix} 3\\ 4\end{bmatrix}\begin{bmatrix} 0 & 1\end{bmatrix} = \begin{bmatrix} 1 & 4\\ 2 & 6\end{bmatrix}$ and $S_2 q_2 = S_2(1, 1) = (5, 8)$. Both agree.

> **Solution 2.13**
>
> Per token: $2 \cdot 48 \cdot 4 \cdot 128 \cdot 2 = 98\,304$ bytes. For $200\,000$ tokens: $98\,304 \times 200\,000 = 19\,660\,800\,000$ bytes, $19.66$ GB. In $40$ GB: $40/19.66 = 2.03$, so $2$ contexts. With 8-bit entries the cache halves to $9.83$ GB and $40/9.83 = 4.07$, so $4$ contexts.

> **Solution 2.14**
>
> Weights: $70 \times 10^9 \times 2 = 140$ GB. Decode at batch 1 reads all weights per token: $140 \times 10^9 / (3 \times 10^{12}) = 0.04667$ s per token, $21.4$ tokens/s. Compute per token is $140$ GFLOP, which takes only $0.14$ ms, so the step is memory-bound.
>
> Batch 32: each step still reads the weights once ($0.04667$ s) and produces $32$ tokens, $32/0.04667 = 685.7$ tokens/s aggregate. The intensity is $32 < 333.3$ (the ridge), so the step remains memory-bound and the time per step is unchanged (ignoring KV-cache traffic).
>
> Prefill of $4000$ tokens: $2 \cdot 70 \times 10^9 \cdot 4000 = 5.6 \times 10^{14}$ FLOP, $0.56$ s at peak, versus $0.0467$ s to read the weights. It is compute-bound; the prompt takes about $0.56$ s.

> **Solution 2.15**
>
> Let $k$ be the number of accepted proposals, $0 \le k \le \gamma$. Proposal $j$ is reached and accepted only if proposals $1, \ldots, j$ are all accepted, so $P(k \ge j) = \alpha^{j}$. The pass yields $k + 1$ tokens (accepted ones plus the target's correction or bonus). By the tail-sum formula, $E[k] = \sum_{j=1}^{\gamma} P(k \ge j)$, so $E[k + 1] = 1 + \sum_{j=1}^{\gamma} \alpha^j = \sum_{j=0}^{\gamma} \alpha^j = (1 - \alpha^{\gamma+1})/(1 - \alpha)$.
>
> For $\alpha = 0.6$, $\gamma = 3$: $(1 - 0.6^4)/0.4 = (1 - 0.1296)/0.4 = 2.176$ tokens per pass. One round costs $1 + 3 \times 0.1 = 1.3$ target passes, so the speed-up is $2.176/1.3 = 1.674$. (Check: $1 + 0.6 + 0.36 + 0.216 = 2.176$.)
>
> As $\alpha \to 1$ each term $\alpha^j \to 1$, so the sum has $\gamma + 1$ terms and tends to $\gamma + 1$: when every proposal is accepted the pass yields all $\gamma$ proposals plus the bonus token.

> **Solution 2.16**
>
> (a) We need $1 - 0.8^k \ge 0.9$, i.e. $0.8^k \le 0.1$, so $k \ge \ln 0.1/\ln 0.8 = 2.3026/0.2231 = 10.32$. So $k = 11$: $1 - 0.8^{11} = 0.9141$. For $k = 10$ the value is $0.8926 < 0.9$.
>
> (b) $\binom{16}{3} = 560$ and $\binom{20}{3} = 1140$, so $1 - 560/1140 = 1 - 0.4912 = 0.5088$.
>
> (c) Majority needs at least $4$ correct of $7$: $\sum_{j=4}^{7} \binom{7}{j} 0.55^j 0.45^{7-j} = 0.6083$.

> **Solution 2.17**
>
> $E[\nabla_\theta \ln \pi_\theta(y)] = \sum_y \pi_\theta(y) \frac{\nabla_\theta \pi_\theta(y)}{\pi_\theta(y)} = \sum_y \nabla_\theta \pi_\theta(y) = \nabla_\theta \sum_y \pi_\theta(y) = \nabla_\theta 1 = 0$ (the sum may be exchanged with the gradient for a finite set of outputs).
>
> Therefore $E[(r - b)\nabla_\theta \ln \pi_\theta] = E[r \nabla_\theta \ln \pi_\theta] - b \cdot 0$, the same gradient for any constant $b$.
>
> Check with $p = 0.25$ and the logit $z$: for the correct outcome $\partial \ln \pi/\partial z = 1 - p = 0.75$ with $r - b = 0.75$; for the wrong outcome $\partial \ln \pi / \partial z = -p = -0.25$ with $r - b = -0.25$. Expectation: $0.25 \cdot 0.75 \cdot 0.75 + 0.75 \cdot (-0.25)(-0.25) = 0.140625 + 0.046875 = 0.1875$, the same as without the baseline.

> **Solution 2.18**
>
> Model probabilities: $P(A) = 0.2 \times 0.05 = 0.01$ and $P(B) = 0.2 \times 0.95 = 0.19$. Valid mass $0.20$. Conditioned on validity: $P(A) = 0.01/0.20 = 0.05$, $P(B) = 0.95$.
>
> Token-level masking: at step 1 only a and c are allowed with probabilities $0.2$ and $0.2$, renormalised to $0.5$ and $0.5$. At step 2 only b (after a) or d (after c) is allowed, so each is chosen with probability $1$. Hence $P(A) = P(B) = 0.5$. Masking over-produces A by a factor of $10$ compared with the conditional distribution.

> **Solution 2.19**
>
> Input at turn $k$: $8000 + 1500(k - 1)$. Total over 12 turns: $12 \times 8000 + 1500 \times (0 + 1 + \cdots + 11) = 96\,000 + 1500 \times 66 = 195\,000$.
>
> With perfect caching: $8000$ at turn 1 and $1500$ for each of $11$ more turns: $8000 + 16\,500 = 24\,500$. Cached: $195\,000 - 24\,500 = 170\,500$. Cost: $24\,500 + 0.1 \times 170\,500 = 41\,550$ full-price equivalents, $4.69$ times less than $195\,000$.
>
> Turn 7 has input $8000 + 1500 \times 6 = 17\,000$. Normally it costs $1500 + 0.1 \times 15\,500 = 3050$. With the cache invalidated all $17\,000$ tokens are charged at full price, so the extra cost is $17\,000 - 3050 = 13\,950$ full-price-equivalent tokens.

> **Solution 2.20**
>
> Turns until the next compaction: $\lfloor (W - S - s)/g \rfloor$. For $s = 10\,000$: $(128\,000 - 6000 - 10\,000)/2000 = 56$. For $s = 60\,000$: $(128\,000 - 6000 - 60\,000)/2000 = 31$.
>
> The short summary gives $56$ turns before the next compaction, the long one only $31$, so compaction runs $56/31 = 1.8$ times as often with the long summary. Each compaction is itself a model call that reads the whole window. The comparison leaves out *quality*: a short summary may have dropped a fact the task needs, in which case the turns it "buys" are wasted. Which summary size is better can only be decided by evaluating on your tasks.

## 2.14 Summary

A language model is a probability distribution over the next token given everything before it. The chain rule turns that into a probability for whole sequences, logarithms keep the arithmetic stable, and the cross-entropy loss $-\ln P(\text{true token})$ trains it. Tokens, not characters, are the unit of reading, cost and limits. Text is produced by *sampling*, and the strategy (greedy, temperature, top-k, top-p, beam search) trades repeatability against diversity.

The transformer computes, for each position, a weighted average of earlier positions' values, with weights $\text{softmax}(QK^{\top}/\sqrt{d_k})$ and a causal mask; several heads, residual connections, normalisation and feed-forward networks make a block, and a stack of blocks plus a head gives the distribution. Attention costs $O(n^2)$ time and a KV cache that grows with $n$; linear attention replaces the cache by a fixed-size state at the price of weaker long-context recall; hybrids mix the two. Inference has a compute-bound prefill and a memory-bound decode, and prefix caching makes appending cheap and editing the front expensive.

Training goes from pretraining (next-token loss on a data mix), through midtraining (a shifted mix) and post-training (instruction tuning, preferences, verifiable rewards) to agent training on trajectories. Test-time scaling buys accuracy with tokens, by reasoning longer, by sampling many answers and verifying, or by voting. Structured output is secured by prompts, validation, constrained decoding, or classifier heads, each with a different guarantee. Context engineering is the discipline of putting the smallest useful, stable, append-only context in front of the model.

- A model is a next-token distribution: all randomness, cost and limits come from how that distribution is computed and sampled.
- Temperature divides logits; top-k and top-p truncate; temperature 0 is greedy and only approximately reproducible.
- Attention weights $= \text{softmax}(QK^{\top}/\sqrt{d_k} + M)$; the $\sqrt{d_k}$ keeps score variance at 1.
- KV cache bytes per token $= 2 L h_{kv} d_h b$; full attention cache grows with $n$, linear-attention state does not.
- Decode is memory-bound ($I \approx 1$ per request), prefill is compute-bound; batching and speculation exploit the gap.
- pass@k $= 1 - (1-p)^k$ needs a verifier; majority voting needs $p > 0.5$ and independent errors.
- Constrained decoding guarantees syntax, not truth, and can distort the distribution.
- Keep context small, stable at the front and append-only; evaluate every context policy.

## Sources

Primary sources (the course materials used for this chapter):

- Stanford CS 329Z, Engineering AI Agents (Fall 2026), Lecture 2: "LLMs for Builders", by Diyi Yang, Michael Ryan and John Yang (slides). Course site: https://cs329z.stanford.edu/
- CS 329Z course schedule, readings and deadlines, entry for the "LLMs for Builders" session. https://cs329z.stanford.edu/
- CS 329Z Lecture 4, "Tool Use and Function Calling" (slides), used for the tool-schema and model-output example in Section 2.10 and for the pass^k reliability metric in Section 2.9.

Works cited by the lecture slides (read only through the slide captions, not independently):

- Vaswani et al., Attention Is All You Need (2017).
- Katharopoulos et al., Transformers are RNNs: Fast Autoregressive Transformers with Linear Attention.
- Hsieh et al., RULER: What's the Real Context Size of Your Long-Context Language Models?
- Li et al., DataComp-LM: In Search of the Next Generation of Training Sets for Language Models (arXiv 2406.11794); Gao et al., The Pile (arXiv 2101.00027); Nemotron-CC-Math (arXiv 2508.15096); Olmix (arXiv 2602.12237).
- Chung et al., Scaling Instruction-Finetuned Language Models (arXiv 2210.11416); Ouyang et al., Training language models to follow instructions with human feedback (arXiv 2203.02155); Shao et al., DeepSeekMath (arXiv 2402.03300); Yang et al., SWE-smith (arXiv 2504.21798).
- Wei et al., Chain-of-Thought Prompting Elicits Reasoning in Large Language Models (arXiv 2201.11903); Brown et al., Large Language Monkeys (arXiv 2407.21787); Wang et al., Self-Consistency Improves Chain of Thought Reasoning in Language Models (arXiv 2203.11171); Chen et al., Accelerating Large Language Model Decoding with Speculative Sampling (arXiv 2302.01318).
- Zheng et al., SGLang: Efficient Execution of Structured Language Model Programs (arXiv 2312.07104); the DSPy documentation (https://dspy.ai); Schick et al., Toolformer (arXiv 2302.04761).
- OOLONG: Evaluating Long Context Reasoning and Aggregation Capabilities (arXiv 2511.02817); Recursive Language Models (arXiv 2512.24601); Anthropic, Effective context engineering for AI agents (engineering blog).

Author-created material (not from the course): the numerical examples throughout, the toy byte-pair-encoding example and Section 2.3, the variance argument for the scaling factor, the parameter-count rule, the linear-attention derivation and its numerical example, the KV-cache and roofline examples (all hardware numbers are invented), the geometric-series derivation for speculative decoding, the Bradley–Terry and log-derivative calculations, the constrained-decoding distortion example, the attention-dilution illustration, the cost and compaction arithmetic, and Exercises 2.1 to 2.20. Supplementary: Section 2.3 and the paragraphs marked "Beyond the course" go beyond the lecture and are included as background.
